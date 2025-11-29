# CuraCheck Backend - Project Structure

## 📁 Complete File Structure

```
backend/
├── app.py                          # Main FastAPI application entry point
├── requirements.txt                # Python dependencies
├── README.md                       # Full documentation
├── QUICKSTART.md                   # Quick start guide
├── PROJECT_STRUCTURE.md            # This file
├── .gitignore                      # Git ignore rules
│
├── routers/                        # API Route Handlers
│   ├── __init__.py
│   ├── analyze.py                  # POST /api/analyze - Main claim verification
│   ├── auth.py                     # POST /api/auth/login, /register - Mock auth
│   ├── stats.py                    # GET /api/stats, /usage - Analytics
│   └── health.py                   # GET /api/health, /status - Health checks
│
├── services/                       # Business Logic Services
│   ├── __init__.py
│   ├── nlp_extractor.py           # Medical entity extraction (BERT-based)
│   ├── claim_classifier.py        # Claim classification (BART-MNLI)
│   ├── fact_checker.py            # Fact verification (PubMed, WHO, NIH)
│   └── explanation_generator.py   # Explanation generation (BART-CNN)
│
├── utils/                          # Utility Functions
│   ├── __init__.py
│   ├── text_cleaner.py            # Text preprocessing and validation
│   └── score.py                   # Confidence scoring algorithms
│
└── data/                           # Reference Data
    ├── who_data.json              # WHO medical information
    └── nih_data.json               # NIH medical information
```

## 🔄 Request Flow

```
Client Request
    ↓
app.py (FastAPI)
    ↓
routers/analyze.py
    ↓
┌─────────────────────────────────────┐
│ 1. services/nlp_extractor.py       │ → Extract entities
│ 2. services/claim_classifier.py    │ → Classify claim
│ 3. services/fact_checker.py        │ → Verify sources
│ 4. utils/score.py                  │ → Calculate confidence
│ 5. services/explanation_generator.py│ → Generate explanation
└─────────────────────────────────────┘
    ↓
Response to Client
```

## 🎯 Key Components

### 1. Main Application (`app.py`)
- FastAPI app initialization
- CORS configuration
- Router registration
- Global exception handling

### 2. Analysis Router (`routers/analyze.py`)
- **POST /api/analyze**: Main claim verification endpoint
- Validates input
- Orchestrates all services
- Returns structured response

### 3. NLP Services

#### Entity Extractor (`services/nlp_extractor.py`)
- Uses: `dslim/bert-base-NER`
- Extracts: diseases, treatments, remedies, symptoms
- Fallback: Keyword-based extraction

#### Claim Classifier (`services/claim_classifier.py`)
- Uses: `facebook/bart-large-mnli`
- Classifies: true/false/partly-true/unverified
- Fallback: Keyword-based classification

#### Fact Checker (`services/fact_checker.py`)
- PubMed search (via pymed)
- WHO data lookup
- NIH data lookup
- Google Fact Check (stub)

#### Explanation Generator (`services/explanation_generator.py`)
- Uses: `facebook/bart-large-cnn`
- Generates human-readable explanations
- Template-based fallback

### 4. Utilities

#### Text Cleaner (`utils/text_cleaner.py`)
- Text normalization
- Sentence splitting
- Medical term normalization
- Claim validation

#### Score Calculator (`utils/score.py`)
- Confidence calculation
- Source relevance scoring
- Verdict aggregation

## 📊 API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/api/analyze` | Verify medical claim |
| POST | `/api/verify` | Alias for /analyze |
| GET | `/api/health` | System health check |
| GET | `/api/status` | Simple status |
| GET | `/api/stats` | Analytics data |
| GET | `/api/usage` | API usage stats |
| POST | `/api/auth/login` | Mock login |
| POST | `/api/auth/register` | Mock registration |
| GET | `/api/auth/me` | Current user (mock) |
| GET | `/` | Root endpoint |
| GET | `/docs` | Interactive API docs |
| GET | `/redoc` | ReDoc documentation |

## 🔧 Configuration

### CORS Origins
Configured in `app.py`:
- `http://localhost:3000` (Next.js)
- `http://localhost:5173` (Vite)

### Model Configuration
Models are configured in respective service files:
- NER: `dslim/bert-base-NER`
- NLI: `facebook/bart-large-mnli`
- Summarization: `facebook/bart-large-cnn`

### Port
Default: `8000`
Change in `app.py` or via uvicorn: `--port 8001`

## 🚀 Deployment Checklist

- [ ] Install dependencies: `pip install -r requirements.txt`
- [ ] Test locally: `python app.py`
- [ ] Verify health endpoint: `curl http://localhost:8000/api/health`
- [ ] Test claim analysis: `curl -X POST http://localhost:8000/api/analyze ...`
- [ ] Configure CORS for production domains
- [ ] Set up environment variables
- [ ] Configure reverse proxy (nginx/Caddy)
- [ ] Enable HTTPS
- [ ] Set up monitoring/logging
- [ ] Configure database (if needed)
- [ ] Set up authentication (replace mock)

## 📝 Notes

- Models download automatically on first run (~2-3 GB)
- Services have fallback methods if models fail to load
- Mock data used for some features (PubMed, Fact Check)
- All services are singleton instances (loaded once)
- Response format matches frontend expectations

