# 🚀 Step-by-Step Guide to Run CuraCheck Backend

## Prerequisites Check

Before starting, make sure you have:
- ✅ Python 3.8 or higher installed
- ✅ pip (Python package manager)
- ✅ Internet connection (for downloading models)

Check Python version:
```bash
python --version
# or
python3 --version
```

---

## Step 1: Navigate to Backend Directory

Open your terminal/command prompt and navigate to the backend folder:

```bash
cd backend
```

**Windows PowerShell:**
```powershell
cd backend
```

**Windows CMD:**
```cmd
cd backend
```

**macOS/Linux:**
```bash
cd backend
```

---

## Step 2: Create Virtual Environment (Recommended)

This keeps your project dependencies isolated:

**Windows:**
```bash
python -m venv venv
venv\Scripts\activate
```

**macOS/Linux:**
```bash
python3 -m venv venv
source venv/bin/activate
```

You should see `(venv)` in your terminal prompt after activation.

---

## Step 3: Install Dependencies

Install all required packages:

```bash
pip install -r requirements.txt
```

**⚠️ Important:** This will take **10-20 minutes** the first time because it downloads:
- PyTorch (~1-2 GB)
- Transformers models (~500 MB - 1 GB)
- Other ML libraries

You'll see progress bars downloading packages. Be patient!

**If you encounter errors:**
- Make sure you have internet connection
- Try: `pip install --upgrade pip` first
- Then: `pip install -r requirements.txt --upgrade`

---

## Step 4: Verify Installation

Check if FastAPI installed correctly:

```bash
python -c "import fastapi; print('✅ FastAPI installed!')"
```

If you see the checkmark, you're good to go!

---

## Step 5: Start the Server

### Option A: Using app.py (Recommended)

```bash
python app.py
```

### Option B: Using uvicorn directly

```bash
uvicorn app:app --reload --host 0.0.0.0 --port 8000
```

**What you should see:**
```
INFO:     Uvicorn running on http://0.0.0.0:8000 (Press CTRL+C to quit)
INFO:     Started reloader process
INFO:     Started server process
INFO:     Waiting for application startup.
INFO:     Application startup complete.
```

**⚠️ First Run Note:** On first startup, you may see messages about downloading models. This is normal and will take a few minutes.

---

## Step 6: Test the Server

### Test 1: Health Check

Open your browser and go to:
```
http://localhost:8000/api/health
```

Or use curl:
```bash
curl http://localhost:8000/api/health
```

**Expected Response:**
```json
{
  "status": "healthy",
  "timestamp": "2024-11-28T...",
  "system": {...},
  "services": {...}
}
```

### Test 2: Interactive API Documentation

Open in browser:
```
http://localhost:8000/docs
```

This shows all available endpoints with a UI to test them!

### Test 3: Test Claim Analysis

**Using Browser (via /docs):**
1. Go to `http://localhost:8000/docs`
2. Click on `POST /api/analyze`
3. Click "Try it out"
4. Enter:
   ```json
   {
     "claim": "Garlic cures cancer",
     "language": "en"
   }
   ```
5. Click "Execute"

**Using curl:**
```bash
curl -X POST "http://localhost:8000/api/analyze" \
  -H "Content-Type: application/json" \
  -d "{\"claim\": \"Garlic cures cancer\", \"language\": \"en\"}"
```

**Using PowerShell (Windows):**
```powershell
Invoke-RestMethod -Uri "http://localhost:8000/api/analyze" `
  -Method POST `
  -ContentType "application/json" `
  -Body '{"claim": "Garlic cures cancer", "language": "en"}'
```

---

## Step 7: Connect Your Frontend

Update your frontend code to point to the backend:

**In your Next.js frontend:**
```javascript
// Example: components/claim-checker.tsx
const response = await fetch('http://localhost:8000/api/analyze', {
  method: 'POST',
  headers: {
    'Content-Type': 'application/json',
  },
  body: JSON.stringify({
    claim: claimText,
    language: 'en'
  })
});

const data = await response.json();
```

---

## 🛠️ Troubleshooting

### Problem: "Module not found" errors

**Solution:**
```bash
pip install --upgrade -r requirements.txt
```

### Problem: Port 8000 already in use

**Solution:** Use a different port:
```bash
uvicorn app:app --reload --port 8001
```

Then update frontend to use `http://localhost:8001`

### Problem: Models not loading / Slow performance

**Solution:**
- First run downloads models automatically (this is normal)
- Models are cached, so subsequent runs are faster
- If on CPU, processing will be slower (this is expected)

### Problem: "CUDA out of memory" (if using GPU)

**Solution:** The code automatically falls back to CPU. If you want to force CPU:
```bash
# Windows PowerShell
$env:CUDA_VISIBLE_DEVICES=""
python app.py

# macOS/Linux
CUDA_VISIBLE_DEVICES="" python app.py
```

### Problem: Import errors

**Solution:** Make sure you're in the backend directory and virtual environment is activated:
```bash
cd backend
# Activate venv (see Step 2)
pip install -r requirements.txt
```

### Problem: "pymed" or other package errors

**Solution:** Some packages are optional. The backend will use fallback methods if they fail. You can ignore warnings about optional packages.

---

## 📋 Quick Command Reference

```bash
# Navigate to backend
cd backend

# Activate virtual environment
# Windows:
venv\Scripts\activate
# macOS/Linux:
source venv/bin/activate

# Install dependencies
pip install -r requirements.txt

# Run server
python app.py

# Stop server
Press CTRL+C
```

---

## ✅ Success Checklist

- [ ] Python 3.8+ installed
- [ ] Virtual environment created and activated
- [ ] Dependencies installed (no errors)
- [ ] Server starts without errors
- [ ] Health check returns "healthy"
- [ ] Can access `/docs` page
- [ ] Can test `/api/analyze` endpoint
- [ ] Frontend can connect to backend

---

## 🎉 You're All Set!

Your backend is now running! The API is available at:
- **API Base**: `http://localhost:8000`
- **Docs**: `http://localhost:8000/docs`
- **Health**: `http://localhost:8000/api/health`

**Next Steps:**
1. Test the API using the `/docs` interface
2. Update your frontend to connect to the backend
3. Start verifying medical claims!

---

## 💡 Tips

- Keep the terminal window open while the server is running
- Use `--reload` flag for automatic restarts during development
- Check the terminal for any error messages
- The first API call may be slow (models loading), subsequent calls are faster

