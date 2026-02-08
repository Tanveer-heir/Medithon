# Medithon - Drug Recommendation System

A comprehensive medical drug recommendation and safety analysis platform built for healthcare professionals and patients. This system provides intelligent drug search, interaction analysis, safety recommendations, and administrative query capabilities.

## Features

### Core Functionality
- **Drug Search & Recommendations**: Advanced search with natural language processing for drug queries
- **Multi-Drug Analysis**: Upload .txt files with multiple drug queries for batch processing
- **Safety Engine**: Comprehensive safety analysis including contraindications, side effects, and interactions
- **Drug-Drug Interaction Detection**: Automated analysis of potential interactions between medications
- **Patient Profile Integration**: Personalized recommendations based on patient conditions and history

### Administrative Features
- **Administrative Drug Queries**: Specialized interface for healthcare administrators to query drug databases
- **Bulk Data Processing**: Handles large-scale drug data imports and processing
- **Audit Trail**: Track all drug queries and recommendations for compliance

### Technical Features
- **RESTful API**: FastAPI backend with comprehensive endpoints
- **React Frontend**: Modern, responsive user interface
- **LLM Integration**: AI-powered query parsing and recommendation engine (Ollama)
- **Vector Search**: FAISS-based semantic search for drug information
- **Real-time Processing**: Asynchronous processing for multiple drug queries

## Architecture

```
├── src/
│   ├── api/                # FastAPI backend
│   ├── data/               # Data processing and analysis
│   ├── server/             # React frontend
│   └── administrative/     # Administrative tools and scripts
├── requirements.txt        # Python dependencies
└── README.md
```

## Installation

### Prerequisites
- Python 3.9.6+
- Node.js 16+
- npm or yarn

### Backend Setup
```bash
# Install Python dependencies
pip install -r requirements.txt

# Start the API server
python -m uvicorn src.api.main:app --host 0.0.0.0 --port 8000 --reload
```

### Frontend Setup
```bash
cd src/server
npm install
npm run dev
```

## Usage

### API Endpoints

#### Drug Search
```http
POST /drug/search
Content-Type: application/json

{
  "drug_name": "aspirin",
  "other_drugs": []
}
```

#### LLM Search
```http
POST /llm/search
Content-Type: application/json

{
  "query": "side effects of metformin",
  "session_id": "user123"
}
```

#### Administrative Queries
```http
POST /admin/drug-query
Content-Type: application/json

{
  "query": "all drugs with contraindications for pregnancy",
  "admin_token": "your_admin_token"
}
```

### Frontend Usage
1. Start the frontend server (`npm run dev`)
2. Open browser to `http://localhost:5173`
3. Use the search interface for drug queries
4. Upload .txt files for multi-drug analysis
5. Access administrative features through dedicated admin panel

## Data Sources

- DrugBank database integration
- SIDER (Side Effect Resource)
- Custom curated drug interaction data
- Real-time safety updates

## Development

### Running Tests
```bash
# Backend tests
python -m pytest

# Frontend tests
cd src/server
npm test
```

### Building for Production
```bash
# Backend
python -m uvicorn src.api.main:app --host 0.0.0.0 --port 8000

# Frontend
cd src/server
npm run build
npm run preview
```

## Security & Compliance

- HIPAA-compliant data handling
- Encrypted data transmission
- Admin authentication for sensitive operations
- Audit logging for all drug queries
- Regular security updates

## Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## License

This project is licensed under the MIT License - see the LICENSE file for details.

## Acknowledgments

- DrugBank, OpenFDA, and other datasets for comprehensive drug data
- Open-source community for various libraries and tools
- Medical professionals for domain expertise validation