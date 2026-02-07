import os
from typing import Dict, List, Optional

import requests
from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel

from src.server.llm_retriever import RetrievedItem, load_retriever, retrieve
from src.server.safety_engine_csv import evaluate_safety, get_drug_index, get_interaction_index

OLLAMA_URL = os.getenv("OLLAMA_URL", "http://localhost:11434/api/chat")
OLLAMA_MODEL = os.getenv("OLLAMA_MODEL", "llama3.1:8b")

app = FastAPI(title="Medithon LLM Chatbot")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

_index = None
_meta = None
_model = None
_drugs_index = None
_interactions_index = None

BASE_DIR = os.path.join("src", "data", "main")


class ChatRequest(BaseModel):
    query: str
    top_k: int = 5
    current_meds: List[str] = []
    patient_flags: Dict[str, bool] = {}
    safety_filter: str = "include_all"


class ChatResponse(BaseModel):
    answer: str
    citations: List[dict]


def _ollama_chat(messages: List[dict]) -> str:
    payload = {
        "model": OLLAMA_MODEL,
        "messages": messages,
        "stream": False,
    }
    resp = requests.post(OLLAMA_URL, json=payload, timeout=120)
    resp.raise_for_status()
    data = resp.json()
    return data.get("message", {}).get("content", "")


def _format_context(results: List[RetrievedItem]) -> str:
    blocks = []
    for item in results:
        rec = item.record
        title = rec.get("drug_name") or rec.get("brand_name") or "unknown"
        safety = rec.get("safety")
        findings = rec.get("safety_findings") or []
        finding_text = []
        for f in findings:
            try:
                finding_text.append(f"{f.kind}: {f.message}")
            except AttributeError:
                continue
        safety_block = ""
        if safety:
            safety_block = f"\nSafety: {safety}"
            if finding_text:
                safety_block += f"\nSafety findings: {'; '.join(finding_text)}"
        blocks.append(
            f"Drug: {title}\nDrugBank ID: {rec.get('drugbank_id')}\n{rec.get('text')}{safety_block}"
        )
    return "\n\n".join(blocks)


def _apply_safety_filter(results: List[RetrievedItem], req: ChatRequest) -> List[RetrievedItem]:
    filtered: List[RetrievedItem] = []
    for item in results:
        rec = item.record
        name = rec.get("brand_name") or rec.get("drug_name") or rec.get("drugbank_name") or ""
        if not name:
            continue
        safety = evaluate_safety(
            target_drug=str(name),
            current_meds=req.current_meds,
            patient_flags=req.patient_flags,
            drugs_csv=os.path.join(BASE_DIR, "drugs.csv"),
            interactions_csv=os.path.join(BASE_DIR, "d-d_filled.csv"),
            drugs_index=_drugs_index,
            interactions_index=_interactions_index,
        )
        item.record = {**rec, "safety": safety.clinical_conclusion, "safety_findings": safety.reasoning}

        if req.safety_filter == "exclude_avoid" and safety.clinical_conclusion == "avoid":
            continue
        if req.safety_filter == "exclude_non_safe" and safety.clinical_conclusion != "safe":
            continue
        filtered.append(item)
    return filtered


@app.on_event("startup")
def _startup() -> None:
    global _index, _meta, _model, _drugs_index, _interactions_index
    _index, _meta, _model = load_retriever()
    _drugs_index = get_drug_index(os.path.join(BASE_DIR, "drugs.csv"))
    _interactions_index = get_interaction_index(os.path.join(BASE_DIR, "d-d_filled.csv"))


@app.post("/chat", response_model=ChatResponse)
def chat(req: ChatRequest) -> ChatResponse:
    results = retrieve(req.query, _index, _meta, _model, top_k=req.top_k)
    results = _apply_safety_filter(results, req)
    context = _format_context(results)

    system_prompt = (
        "You are a medical information assistant. Use only the provided context. "
        "If the answer is not in the context, say you do not have that data. "
        "Do not provide medical advice or diagnosis. "
        "When citing DrugBank facts, include the exact DrugBank field name in parentheses."
    )

    user_prompt = (
        f"Question: {req.query}\n"
        f"Current medications: {', '.join(req.current_meds) or 'none'}\n"
        f"Patient flags: {req.patient_flags or {}}\n\n"
        f"Context:\n{context}\n\n"
        "Answer concisely. If you mention any DrugBank facts, cite the exact DrugBank field name in parentheses."
    )

    answer = _ollama_chat(
        [
            {"role": "system", "content": system_prompt},
            {"role": "user", "content": user_prompt},
        ]
    )

    citations = [
        {
            "drug_id": r.record.get("drug_id"),
            "drugbank_id": r.record.get("drugbank_id"),
            "drug_name": r.record.get("drug_name"),
            "brand_name": r.record.get("brand_name"),
            "safety": r.record.get("safety"),
            "drugbank_fields": r.record.get("drugbank_fields", []),
            "score": r.score,
        }
        for r in results
    ]

    return ChatResponse(answer=answer, citations=citations)
