# News Authenticity Classifier Backend

This is a FastAPI-based backend service that analyzes news articles and classifies them as either FAKE or GENUINE based on multiple factors including source credibility, content analysis, and fact-checking.

## Features

- **Source Credibility Analysis**: Evaluates the reliability of news sources
- **Content Analysis**: Detects sensationalist language and exaggeration
- **Fact Checking**: Identifies common fake news patterns and suspicious claims
- **Writing Quality Assessment**: Analyzes grammar and writing style
- **Confidence Scoring**: Provides a percentage-based confidence score
- **Detailed Reasoning**: Explains why a classification was made

## Datasets to train the ai model 
[Dataset](https://www.kaggle.com/datasets/clmentbisaillon/fake-and-real-news-dataset)

## Installation

1. Create a virtual environment (recommended):
```bash
python -m venv venv
source venv/bin/activate  # On Windows: venv\Scripts\activate
```

2. Install dependencies:
```bash
pip install -r requirements.txt
```

## Running the Service

1. Start the FastAPI server:
```bash
cd app
uvicorn app:app --reload --host 0.0.0.0 --port 8000
```

2. The API will be available at `http://localhost:8000`

3. API documentation will be available at `http://localhost:8000/docs`

## API Endpoints

### POST /classify
Classify news text for authenticity.

**Request Body:**
```json
{
  "text": "Your news text here",
  "headline": "Optional headline",
  "source": "Optional news source"
}
```

**Response:**
```json
{
  "classification": "FAKE|GENUINE",
  "confidence_score": 85.5,
  "reasoning": "Explanation of the classification",
  "source_credibility": "Reliable source",
  "content_analysis": "Balanced and factual language",
  "fact_checking": "Claims appear reasonable"
}
```

### GET /health
Health check endpoint.

### GET /
Root endpoint with API information.

## Testing Examples

### Example 1: Fake News
```bash
curl -X POST "http://localhost:8000/classify" \
  -H "Content-Type: application/json" \
  -d '{
    "text": "Scientists discovered a cure for aging, and it will be available next year worldwide for free!",
    "source": "Natural News"
  }'
```

**Expected Result:** FAKE with low confidence score

### Example 2: Genuine News
```bash
curl -X POST "http://localhost:8000/classify" \
  -H "Content-Type: application/json" \
  -d '{
    "text": "The Federal Reserve announced today that it will maintain current interest rates following its monthly policy meeting.",
    "source": "Reuters"
  }'
```

**Expected Result:** GENUINE with high confidence score

## Classification Algorithm

The classifier uses a rule-based approach that evaluates:

1. **Source Credibility (30% weight)**: Checks against known reliable/questionable sources
2. **Content Analysis (25% weight)**: Detects sensationalist language and exaggeration
3. **Fact Checking (30% weight)**: Identifies suspicious claims and patterns
4. **Writing Quality (15% weight)**: Assesses grammar and professional writing standards

## Customization

You can modify the classification logic by:
- Adding new trusted/questionable sources in `analyze_source_credibility()`
- Updating sensationalist word lists in `analyze_content()`
- Adding new fake news patterns in `fact_check_claims()`
- Adjusting confidence thresholds in `classify_news()`

## Frontend Integration

This backend is designed to work with the Next.js frontend. The frontend sends news text and optional source information, and displays the classification results with detailed analysis.

## Development

To add new features:
1. Modify the appropriate analysis function
2. Update the `NewsResponse` model if adding new fields
3. Test with various news examples
4. Update this README with new features

## Troubleshooting

- **Port already in use**: Change the port in the uvicorn command
- **CORS issues**: Ensure the frontend origin is in the allowed origins list
- **Import errors**: Verify all dependencies are installed in your virtual environment