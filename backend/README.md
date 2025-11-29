# CuraCheck Backend API

AI-Powered Medical Misinformation Detection System built with FastAPI and Python.

## Features

- 🧠 **NLP Entity Extraction** - Extracts medical entities (diseases, treatments, remedies, symptoms)
- 🔍 **Claim Classification** - Classifies claims as True/False/Partially True/Unverified using NLI models
- ✅ **Fact Verification** - Verifies claims against PubMed, WHO, NIH, and other trusted sources
- 📝 **Explanation Generation** - Generates human-readable explanations for verification results
- 🚀 **REST API** - Clean, documented API endpoints
- 🔒 **CORS Enabled** - Ready for frontend integration

## Installation

### Prerequisites

- Python 3.8 or higher
- pip or conda

### Setup

1. **Navigate to backend directory:**
   ```bash
   cd backend
   ```

2. **Create virtual environment (recommended):**
   ```bash
   python -m venv venv
   
   # On Windows
   venv\Scripts\activate
   
   # On macOS/Linux
   source venv/bin/activate
   ```

3. **Install dependencies:**
   ```bash
   pip install -r requirements.txt
   ```

   **Note:** The first installation may take several minutes as it downloads large ML models (BERT, BART, etc.)

4. **Verify installation:**
   ```bash
   python -c "import fastapi; print('FastAPI installed successfully')"
   ```

## Running the Server

### Development Mode

```bash
python app.py
```

Or using uvicorn directly:

```bash
uvicorn app:app --reload --host 0.0.0.0 --port 8000
```

The API will be available at:
- **API**: http://localhost:8000
- **Interactive Docs**: http://localhost:8000/docs
- **ReDoc**: http://localhost:8000/redoc

## API Endpoints

### Main Endpoints

#### `POST /api/analyze`
Analyze and verify a medical claim.

**Request:**
```json
{
  "claim": "Garlic cures cancer",
  "language": "en"
}
```

**Response:**
```json
{
  "id": "ck_abc123",
  "claim": "Garlic cures cancer",
  "verdict": "partly-true",
  "confidence": 0.87,
  "explanation": "...",
  "entities": {
    "disease": ["cancer"],
    "treatment": [],
    "remedy": ["garlic"],
    "symptom": [],
    "medical_entities": []
  },
  "sources": [
    {
      "name": "PubMed - Medical Research",
      "url": "https://pubmed.ncbi.nlm.nih.gov",
      "relevance": 0.85
    }
  ],
  "processing_time_ms": 1234.56,
  "timestamp": "2024-11-28T10:00:00"
}
```

#### `GET /api/health`
System health check.

#### `GET /api/stats`
Get analytics and statistics.

#### `GET /api/usage`
Get API usage statistics.

### Authentication Endpoints (Mock)

#### `POST /api/auth/login`
Mock login endpoint.

#### `POST /api/auth/register`
Mock registration endpoint.

## Project Structure

```
backend/
├── app.py                      # Main FastAPI application
├── requirements.txt            # Python dependencies
├── routers/                    # API route handlers
│   ├── analyze.py             # Claim analysis endpoint
│   ├── auth.py                # Authentication endpoints
│   ├── stats.py               # Statistics endpoints
│   └── health.py              # Health check endpoints
├── services/                   # Business logic services
│   ├── nlp_extractor.py       # Entity extraction
│   ├── claim_classifier.py    # Claim classification
│   ├── fact_checker.py        # Fact verification
│   └── explanation_generator.py # Explanation generation
├── utils/                      # Utility functions
│   ├── score.py               # Confidence scoring
│   └── text_cleaner.py        # Text preprocessing
└── data/                       # Data files
    ├── who_data.json          # WHO reference data
    └── nih_data.json          # NIH reference data
```

## Configuration

### CORS Origins

The API is configured to accept requests from:
- `http://localhost:3000` (Next.js default)
- `http://localhost:5173` (Vite default)

To add more origins, edit `app.py`:

```python
origins = [
    "http://localhost:3000",
    "http://localhost:5173",
    "https://yourdomain.com"  # Add your domain
]
```

### Model Configuration

The services use the following models by default:
- **NER**: `dslim/bert-base-NER` (entity extraction)
- **NLI**: `facebook/bart-large-mnli` (claim classification)
- **Summarization**: `facebook/bart-large-cnn` (explanation generation)

To change models, edit the respective service files in `services/`.

## Development Notes

### Model Loading

On first run, HuggingFace models will be downloaded (several GB). This happens automatically but may take time depending on your internet connection.

### Fallback Behavior

If models fail to load, the services will use fallback keyword-based methods. This ensures the API remains functional even without ML models.

### Mock Data

Some features use mock data:
- PubMed search (if pymed fails)
- Google Fact Check API (stub implementation)
- Authentication (mock tokens)

## Troubleshooting

### Import Errors

If you encounter import errors:
```bash
pip install --upgrade -r requirements.txt
```

### CUDA/GPU Issues

The services will automatically use CPU if CUDA is not available. To force CPU:
- Set environment variable: `CUDA_VISIBLE_DEVICES=""`

### Port Already in Use

If port 8000 is in use:
```bash
uvicorn app:app --reload --port 8001
```

## Production Deployment

For production:

1. **Set environment variables:**
   ```bash
   export ENVIRONMENT=production
   export API_KEY=your_secret_key
   ```

2. **Use production server:**
   ```bash
   uvicorn app:app --host 0.0.0.0 --port 8000 --workers 4
   ```

3. **Add reverse proxy** (nginx, Caddy, etc.)

4. **Enable HTTPS** with SSL certificates

5. **Set up monitoring** and logging

## License

This project is part of CuraCheck - Medical Misinformation Detection System.

## Support

For issues or questions, please check the main project repository.

