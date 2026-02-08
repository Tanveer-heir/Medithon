const API_BASE = "http://127.0.0.1:8000";

async function request(path, options = {}) {
  const response = await fetch(`${API_BASE}${path}`, {
    headers: {
      "Content-Type": "application/json",
      ...options.headers,
    },
    ...options,
  });

  const data = await response.json().catch(() => ({}));

  if (!response.ok) {
    const detail = data && data.detail ? data.detail : "Unexpected error";
    const message =
      typeof detail === "string" ? detail : JSON.stringify(detail);
    throw new Error(message);
  }

  return data;
}

export async function checkHealth() {
  return request("/health", { method: "GET" });
}

export async function enrichDrugs(drugNames) {
  return request("/enrich", {
    method: "POST",
    body: JSON.stringify({ drug_names: drugNames }),
  });
}

export async function fetchDrug(drugName) {
  return request(`/drug/${encodeURIComponent(drugName)}`, { method: "GET" });
}
