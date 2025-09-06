# Haawww - News Authenticity Classifier

A comprehensive AI-powered platform for verifying news articles and detecting misinformation. Built with Next.js frontend and Python FastAPI backend.

## 🚀 Features

- **Instant News Verification**: Analyze news snippets in seconds
- **Multi-Factor Analysis**: Source credibility, content analysis, fact-checking, and writing quality assessment
- **Confidence Scoring**: Get percentage-based confidence scores for classifications
- **Detailed Reasoning**: Understand why a news item was classified as FAKE or GENUINE
- **Source Input**: Optional news source field for enhanced accuracy
- **Modern UI**: Beautiful, responsive interface with dark mode support
- **Real-time API**: Fast backend processing with comprehensive analysis

## 🏗️ Architecture

```
haawww/
├── frontend/          # Next.js React application
│   ├── app/          # App router components
│   ├── public/       # Static assets
│   └── package.json  # Frontend dependencies
├── ml-backend/       # Python FastAPI backend
│   ├── app/          # API application code
│   ├── requirements.txt # Python dependencies
│   └── run.py        # Startup script
└── README.md         # Project documentation
```

## 🛠️ Technology Stack

### Frontend
- **Next.js 14** - React framework with App Router
- **TypeScript** - Type-safe development
- **Tailwind CSS** - Utility-first CSS framework
- **Lucide React** - Beautiful icons
- **Responsive Design** - Mobile-first approach

### Backend
- **FastAPI** - Modern Python web framework
- **Pydantic** - Data validation
- **Rule-based Classification** - Fast and explainable AI
- **CORS Support** - Cross-origin resource sharing

## 🚀 Quick Start

### Prerequisites
- Node.js 18+ and npm
- Python 3.8+
- Git

### 1. Clone the Repository
```bash
git clone <repository-url>
cd haawww
```

### 2. Start the Backend
```bash
cd ml-backend
python -m venv venv
source venv/bin/activate  # On Windows: venv\Scripts\activate
pip install -r requirements.txt
python run.py
```

The backend will be available at `http://localhost:8000`

### 3. Start the Frontend
```bash
cd frontend
npm install
npm run dev
```

The frontend will be available at `http://localhost:3000`

## 📱 Usage

1. **Enter News Text**: Paste any news snippet you want to verify
2. **Add Source (Optional)**: Include the news source for better accuracy
3. **Click Verify**: Get instant classification results
4. **Review Analysis**: See detailed breakdown of the classification

## 🔍 Classification Algorithm

The system uses a multi-factor analysis approach:

1. **Source Credibility (30%)**: Evaluates known reliable vs. questionable sources
2. **Content Analysis (25%)**: Detects sensationalist language and exaggeration
3. **Fact Checking (30%)**: Identifies suspicious claims and common fake news patterns
4. **Writing Quality (15%)**: Assesses grammar and professional writing standards

## 📊 Example Results

### Fake News Example
```
Input: "Scientists discovered a cure for aging, and it will be available next year worldwide for free!"

Classification: FAKE
Confidence Score: 25%
Reasoning: Source credibility is questionable. Content contains sensationalist language. Claims appear suspicious or unverified.
```

### Genuine News Example
```
Input: "The Federal Reserve announced today that it will maintain current interest rates following its monthly policy meeting."

Classification: GENUINE
Confidence Score: 85%
Reasoning: Content appears to be from reliable sources with balanced language and reasonable claims.
```

## 🧪 Testing

### Test the API Directly
```bash
# Test fake news
curl -X POST "http://localhost:8000/classify" \
  -H "Content-Type: application/json" \
  -d '{
    "text": "Scientists discovered a cure for aging, and it will be available next year worldwide for free!",
    "source": "Natural News"
  }'

# Test genuine news
curl -X POST "http://localhost:8000/classify" \
  -H "Content-Type: application/json" \
  -d '{
    "text": "The Federal Reserve announced today that it will maintain current interest rates following its monthly policy meeting.",
    "source": "Reuters"
  }'
```

### API Documentation
Visit `http://localhost:8000/docs` for interactive API documentation.

## 🔧 Customization

### Adding New Sources
Edit `ml-backend/app/app.py` to add trusted or questionable sources:
```python
trusted_sources = [
    "bbc", "cnn", "reuters", "your-new-source"
]

questionable_sources = [
    "infowars", "your-questionable-source"
]
```

### Adjusting Classification Weights
Modify the confidence calculation in the `classify_news` function:
```python
confidence_score = (
    source_score * 0.3 +      # Source credibility
    content_score * 0.25 +    # Content analysis
    fact_score * 0.3 +        # Fact checking
    style_score * 0.15        # Writing quality
) * 100
```

## 🚀 Deployment

### Backend Deployment
1. Install dependencies: `pip install -r requirements.txt`
2. Set environment variables if needed
3. Run with production server: `uvicorn app.app:app --host 0.0.0.0 --port 8000`

### Frontend Deployment
1. Build the application: `npm run build`
2. Deploy the `out` directory to your hosting service
3. Update API endpoint URLs for production

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch: `git checkout -b feature/amazing-feature`
3. Commit your changes: `git commit -m 'Add amazing feature'`
4. Push to the branch: `git push origin feature/amazing-feature`
5. Open a Pull Request

## 📝 License

This project is licensed under the MIT License - see the LICENSE file for details.

## 🙏 Acknowledgments

- Built with modern web technologies for optimal performance
- Rule-based AI approach for explainable and fast results
- Designed for accessibility and user experience
- Open-source architecture for community contributions

## 📞 Support

For questions or support:
- Open an issue on GitHub
- Check the API documentation at `/docs`
- Review the backend README in `ml-backend/README.md`

---

**Haawww** - Empowering informed decisions through reliable news verification 🛡️