# Quick Start Guide 🚀

## Get Started in 3 Steps

### 1. Install Dependencies
```bash
npm install
```

### 2. Run the Development Server
```bash
npm run dev
```

### 3. Open Your Browser
Navigate to [http://localhost:3000](http://localhost:3000)

## Using the Application

1. **Enter LinkedIn URL**: Paste any LinkedIn profile URL (e.g., `https://www.linkedin.com/in/johndoe`)
2. **Choose Template**: Select from Professional, Modern, Minimal, or Creative
3. **Toggle AI Enhancement**: Enable/disable AI-powered content optimization
4. **Generate Resume**: Click the button and wait for processing
5. **Download PDF**: Click "Download PDF" to save your resume

## Optional: Enable AI Enhancement

To use AI features, add your OpenAI API key:

```bash
# Create .env.local file
cp .env.example .env.local

# Edit .env.local and add your key
OPENAI_API_KEY=your_api_key_here
```

Get your API key from: https://platform.openai.com/api-keys

**Note**: The app works without an API key, but AI enhancement will be disabled.

## Features

✅ **Working Features:**
- LinkedIn URL input and validation
- 4 professional resume templates
- Real-time resume preview
- PDF download functionality
- AI-powered content enhancement (with API key)
- Responsive design
- Error handling

## Demo Data

The application currently uses mock LinkedIn data for demonstration purposes. In production, you would integrate:
- LinkedIn Official API (requires OAuth)
- Third-party scraping services (ProxyCurl, ScraperAPI)
- Manual profile input form

## Build for Production

```bash
npm run build
npm start
```

## Troubleshooting

**Issue**: Port 3000 already in use
```bash
# Kill the process using port 3000
lsof -ti:3000 | xargs kill -9
```

**Issue**: Module not found errors
```bash
# Clear cache and reinstall
rm -rf node_modules package-lock.json .next
npm install
```

## Tech Stack

- **Framework**: Next.js 14+ with App Router
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **AI**: OpenAI GPT-4
- **PDF**: jsPDF
- **Deployment**: Vercel-ready

## Next Steps

1. Add LinkedIn OAuth integration
2. Implement user authentication
3. Add resume editing capabilities
4. Create more template designs
5. Add export to Word format
6. Implement resume storage/history

---

Need help? Check the [README.md](README.md) for detailed documentation.
