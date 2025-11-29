# Quick Start Guide

## 🚀 Get Started in 3 Steps

### 1. Install Dependencies

```bash
cd backend
pip install -r requirements.txt
```

**Note:** First-time installation downloads ML models (~2-3 GB). This may take 10-20 minutes.

### 2. Start the Server

```bash
python app.py
```

Or:
```bash
uvicorn app:app --reload
```

### 3. Test the API

Open your browser to:
- **API Docs**: http://localhost:8000/docs
- **Health Check**: http://localhost:8000/api/health

## 📝 Test with cURL

```bash
# Health check
curl http://localhost:8000/api/health

# Analyze a claim
curl -X POST "http://localhost:8000/api/analyze" \
  -H "Content-Type: application/json" \
  -d '{"claim": "Garlic cures cancer", "language": "en"}'
```

## 🔗 Connect Frontend

The backend is configured to accept requests from:
- `http://localhost:3000` (Next.js)
- `http://localhost:5173` (Vite)

Update your frontend API calls to point to:
```javascript
const response = await fetch('http://localhost:8000/api/analyze', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({ claim: 'Your claim here' })
});
```

## ⚠️ Troubleshooting

### Models Not Loading?
- Check internet connection (models download on first run)
- Verify transformers library: `pip install transformers --upgrade`
- Models will use CPU if GPU unavailable (slower but works)

### Port Already in Use?
```bash
uvicorn app:app --reload --port 8001
```

### Import Errors?
```bash
pip install --upgrade -r requirements.txt
```

## 📚 Next Steps

- Read the full [README.md](README.md) for detailed documentation
- Explore API endpoints at http://localhost:8000/docs
- Check service implementations in `services/` directory

