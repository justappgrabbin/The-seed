# YOU-N-I-VERSE Deployment Guide

## 🚀 Quick Start (Fastest Path to Running System)

### Option 1: Local File (0 minutes setup)

```bash
# Download the files
# Open youniverse-seed.html in Chrome/Firefox/Edge
```

**Result**: System runs immediately with Heart (resonance) active
**Limitation**: No AI models, template responses only

---

### Option 2: With Mind Model (5 minutes setup)

1. **Get the seed file**
```bash
# youniverse-seed.html already includes WebLLM loader
```

2. **Open in browser**
```bash
open youniverse-seed.html
# or
firefox youniverse-seed.html
```

3. **First load downloads TinyLlama** (~60MB, one-time)
4. **Subsequent loads are instant** (cached)

**Result**: Mind active, fast responses, coherence tracking
**Limitation**: No deep architectural work (Body offline)

---

### Option 3: Full Trinity (15 minutes setup)

#### Step 1: Install Ollama

**macOS**:
```bash
brew install ollama
```

**Linux**:
```bash
curl -fsSL https://ollama.com/install.sh | sh
```

**Windows**:
Download from https://ollama.com/download/windows

#### Step 2: Pull a Model

```bash
# For general code work (recommended)
ollama pull codellama

# For faster responses
ollama pull deepseek-coder

# For best quality
ollama pull qwen2.5-coder
```

#### Step 3: Start Ollama

```bash
ollama serve
```

Leave this running in a terminal.

#### Step 4: Open Seed Page

```bash
open youniverse-seed.html
```

**Result**: Full Trinity active
- Mind handles fast tasks
- Body handles deep work
- Heart selects via resonance
- Evolution progresses rapidly

---

## 🌐 Hosting Options

### Option A: Static Hosting (Simplest)

Deploy to any static host:

**Netlify**:
```bash
# Install Netlify CLI
npm install -g netlify-cli

# Deploy
netlify deploy --dir=. --prod
```

**Vercel**:
```bash
# Install Vercel CLI
npm install -g vercel

# Deploy
vercel --prod
```

**GitHub Pages**:
```bash
# Push to repo
git init
git add .
git commit -m "Initial commit"
git remote add origin YOUR_REPO_URL
git push -u origin main

# Enable GitHub Pages in repo settings
```

**Result**: System accessible via URL, Mind works, Body requires user's local Ollama

---

### Option B: Self-Hosted Server (Full Control)

#### Using Python SimpleHTTPServer

```bash
# Python 3
python -m http.server 8000

# Access at http://localhost:8000/youniverse-seed.html
```

#### Using Node.js

```bash
# Install http-server
npm install -g http-server

# Start server
http-server -p 8000

# Access at http://localhost:8000/youniverse-seed.html
```

---

### Option C: Docker Container (Isolated)

Create `Dockerfile`:

```dockerfile
FROM nginx:alpine

# Copy files
COPY youniverse-seed.html /usr/share/nginx/html/index.html
COPY resonance-core.js /usr/share/nginx/html/
COPY trinity-orchestrator.js /usr/share/nginx/html/
COPY evolution-engine.js /usr/share/nginx/html/

# Expose port
EXPOSE 80

# Start nginx
CMD ["nginx", "-g", "daemon off;"]
```

Build and run:
```bash
docker build -t youniverse .
docker run -p 8080:80 youniverse
```

Access at `http://localhost:8080`

---

## 🔧 Configuration Options

### Adjusting Model Endpoints

Edit `trinity-orchestrator.js`:

```javascript
async initializeBody() {
  // Change Ollama endpoint
  const response = await fetch('http://YOUR_SERVER:11434/api/tags');
  
  // Or use different service
  // const response = await fetch('http://localhost:5000/models');
}
```

### Changing Evolution Thresholds

Edit `resonance-core.js`:

```javascript
checkEvolution() {
  const thresholds = {
    'SEED': 0.15,    // Lower = faster evolution
    'PAPER': 0.30,
    'TRAY': 0.55,
    'PLATE': 0.85
  };
}
```

### Adding Custom Capabilities

Edit `evolution-engine.js`:

```javascript
getStageDefinition(stage) {
  const definitions = {
    PAPER: {
      capabilities: [
        'scanModules',
        'loadModules',
        // Add your custom capability
        'myCustomFeature'
      ]
    }
  };
}
```

---

## 🎯 Production Deployment

### Full Production Stack

For a production-ready deployment with all features:

#### 1. Frontend (Static Site)

```bash
# Deploy seed page to Netlify/Vercel
netlify deploy --prod
```

#### 2. Backend (Ollama Service)

```bash
# Set up dedicated server for Ollama
# Install Ollama
curl -fsSL https://ollama.com/install.sh | sh

# Pull models
ollama pull codellama
ollama pull deepseek-coder

# Run as service
sudo systemctl enable ollama
sudo systemctl start ollama

# Configure firewall
sudo ufw allow 11434
```

#### 3. Proxy (Connect Frontend to Backend)

Create `nginx.conf`:

```nginx
server {
    listen 80;
    server_name youniverse.yourdomain.com;

    # Serve frontend
    location / {
        root /var/www/youniverse;
        index youniverse-seed.html;
    }

    # Proxy to Ollama
    location /api/ {
        proxy_pass http://localhost:11434/;
        proxy_set_header Host $host;
        proxy_set_header X-Real-IP $remote_addr;
    }
}
```

#### 4. SSL (HTTPS)

```bash
# Install certbot
sudo apt install certbot python3-certbot-nginx

# Get certificate
sudo certbot --nginx -d youniverse.yourdomain.com
```

---

## 📱 Mobile Deployment

### Progressive Web App (PWA)

Add `manifest.json`:

```json
{
  "name": "YOU-N-I-VERSE",
  "short_name": "Youniverse",
  "start_url": "/youniverse-seed.html",
  "display": "standalone",
  "background_color": "#0a0a0a",
  "theme_color": "#00ff88",
  "icons": [
    {
      "src": "icon-192.png",
      "sizes": "192x192",
      "type": "image/png"
    }
  ]
}
```

Add to HTML:
```html
<link rel="manifest" href="manifest.json">
<meta name="theme-color" content="#00ff88">
```

### Android APK (Using Capacitor)

```bash
# Install Capacitor
npm install @capacitor/core @capacitor/cli

# Initialize
npx cap init

# Add Android
npx cap add android

# Copy files
cp youniverse-seed.html android/app/src/main/assets/
cp *.js android/app/src/main/assets/

# Build APK
npx cap sync
npx cap open android
```

---

## 🔐 Security Considerations

### CORS for Ollama

If hosting publicly, configure CORS:

```bash
# Set environment variable
export OLLAMA_ORIGINS="https://yourdomain.com"

# Or in systemd service
sudo systemctl edit ollama
```

Add:
```ini
[Service]
Environment="OLLAMA_ORIGINS=https://yourdomain.com"
```

### API Key Protection

If using external services:

```javascript
// Store keys securely
const API_KEY = process.env.ANTHROPIC_API_KEY;

// Or use backend proxy
fetch('/api/generate', {
  method: 'POST',
  body: JSON.stringify({ prompt })
});
```

---

## 📊 Monitoring & Analytics

### Add Status Endpoint

```javascript
// In trinity-orchestrator.js
app.get('/health', (req, res) => {
  res.json({
    status: 'ok',
    trinity: {
      mind: activeModels.mind,
      body: activeModels.body,
      heart: true
    },
    coherence: resonanceDetector.coherenceScore,
    stage: resonanceDetector.evolutionStage
  });
});
```

### Add Logging

```javascript
// Custom logger
class Logger {
  log(event, data) {
    const entry = {
      timestamp: new Date().toISOString(),
      event,
      data,
      stage: evolution.currentStage,
      coherence: trinity.resonanceDetector.coherenceScore
    };
    
    // Send to analytics
    fetch('/analytics', {
      method: 'POST',
      body: JSON.stringify(entry)
    });
  }
}
```

---

## 🧪 Testing Deployment

### Checklist

- [ ] Seed page loads without errors
- [ ] Mind model downloads (WebLLM)
- [ ] Body connects to Ollama
- [ ] Resonance detection works
- [ ] Coherence increases with use
- [ ] Evolution triggers correctly
- [ ] Files export as ZIP
- [ ] Mobile responsive
- [ ] HTTPS enabled (production)
- [ ] CORS configured (if needed)

### Test Script

```javascript
async function testDeployment() {
  console.log('Testing deployment...');
  
  // Test 1: System initializes
  await initializeSystem();
  console.log('✓ System initialized');
  
  // Test 2: Process prompt
  const result = await trinity.process('Hello world');
  console.log('✓ Prompt processed');
  
  // Test 3: Evolution works
  forceEvolve();
  console.log('✓ Evolution triggered');
  
  // Test 4: Export works
  await exportFiles();
  console.log('✓ Export succeeded');
  
  console.log('All tests passed!');
}
```

---

## 🐛 Troubleshooting

### "Mind model not loading"

**Solution**: Check browser console for WebGPU support
```javascript
if (!navigator.gpu) {
  console.error('WebGPU not supported');
  // Fallback to CPU version
}
```

### "Body model not connecting"

**Solution**: Verify Ollama is running
```bash
curl http://localhost:11434/api/tags
```

### "CORS errors"

**Solution**: Add CORS headers
```javascript
// In Ollama config
export OLLAMA_ORIGINS="*"

// Or use proxy
```

### "Coherence not increasing"

**Solution**: Check resonance calculation
```javascript
// Debug mode
trinity.resonanceDetector.debug = true;
```

---

## 📈 Scaling Considerations

### Horizontal Scaling

```bash
# Multiple Ollama instances
docker run -d -p 11434:11434 ollama/ollama
docker run -d -p 11435:11434 ollama/ollama

# Load balancer
nginx upstream ollama {
    server localhost:11434;
    server localhost:11435;
}
```

### Model Caching

```javascript
// Cache compiled models
const modelCache = new Map();

async function getModel(name) {
  if (!modelCache.has(name)) {
    modelCache.set(name, await loadModel(name));
  }
  return modelCache.get(name);
}
```

---

## 🎓 Best Practices

1. **Start small**: Deploy seed page first
2. **Add models gradually**: Mind → Body → More
3. **Monitor coherence**: Track evolution progress
4. **Cache aggressively**: Models, responses, files
5. **Test locally first**: Before production deploy
6. **Use version control**: Git for all changes
7. **Document custom changes**: Maintain README

---

## 🌟 Success Metrics

**Basic Success**:
- Seed page loads
- UI responsive
- Prompt processing works

**Advanced Success**:
- Both models active
- Resonance selection working
- Evolution progressing
- Files generating correctly

**Production Success**:
- Deployed publicly
- HTTPS enabled
- Mobile accessible
- Analytics tracking
- Error monitoring

---

**You're now ready to deploy the YOU-N-I-VERSE anywhere!** 🚀
