from fastapi import FastAPI, HTTPException, Request
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from typing import Optional
import re
import json
import requests

app = FastAPI(title="News Authenticity Classifier", version="1.0.0")

# Add CORS middleware
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:3000", "http://localhost:3001"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

class NewsRequest(BaseModel):
    text: str
    headline: Optional[str] = None
    source: Optional[str] = None

class NewsResponse(BaseModel):
    classification: str  # "FAKE" or "GENUINE"
    confidence_score: float  # 0-100
    reasoning: str
    source_credibility: str
    content_analysis: str
    fact_checking: str

def analyze_source_credibility(source: str) -> tuple[str, float]:
    """Analyze the credibility of the news source"""
    if not source:
        return "Unknown source", 0.5
    
    # List of trusted news sources
    trusted_sources = [
        "bbc", "cnn", "reuters", "ap", "npr", "pbs", "abc", "cbs", "nbc",
        "washington post", "new york times", "wall street journal", "usa today",
        "time", "newsweek", "the economist", "forbes", "bloomberg", "associated press",
        "national public radio", "public broadcasting service"
    ]
    
    # List of questionable sources
    questionable_sources = [
        "infowars", "breitbart", "daily stormer", "natural news", "health impact news",
        "conspiracy", "truth", "real news", "alternative media"
    ]
    
    source_lower = source.lower()
    
    for trusted in trusted_sources:
        if trusted in source_lower:
            return "Reliable source", 0.9
    
    for questionable in questionable_sources:
        if questionable in source_lower:
            return "Questionable source", 0.2
    
    return "Unknown source", 0.5

def analyze_content(text: str) -> tuple[str, float]:
    """Analyze the content for sensationalism and exaggeration"""
    sensational_words = [
        "shocking", "amazing", "incredible", "unbelievable", "miracle", "cure",
        "breakthrough", "revolutionary", "game-changing", "mind-blowing",
        "earth-shattering", "world-changing", "secret", "conspiracy", "cover-up",
        "exposed", "revealed", "hidden truth", "they don't want you to know",
        "doctors hate this", "one weird trick", "miracle pill", "instant results"
    ]
    
    sensational_count = 0
    text_lower = text.lower()
    
    for word in sensational_words:
        sensational_count += text_lower.count(word)
    
    # Check for excessive punctuation
    exclamation_count = text.count('!')
    caps_count = sum(1 for c in text if c.isupper())
    
    # Check for urgency indicators
    urgency_words = ["urgent", "breaking", "just in", "developing", "exclusive"]
    urgency_count = sum(text_lower.count(word) for word in urgency_words)
    
    sensational_score = min(1.0, (
        sensational_count * 0.15 + 
        exclamation_count * 0.08 + 
        (caps_count / max(len(text), 1)) * 15 +
        urgency_count * 0.1
    ))
    
    if sensational_score > 0.7:
        return "Highly sensationalist language detected", 0.2
    elif sensational_score > 0.4:
        return "Some sensationalist elements present", 0.5
    else:
        return "Balanced and factual language", 0.8

def fact_check_claims(text: str) -> tuple[str, float]:
    """Basic fact-checking of common claims"""
    # Common fake news patterns
    fake_patterns = [
        r"cure.*cancer.*available.*next.*month",
        r"government.*hiding.*truth",
        r"scientists.*shocked.*discovery",
        r"doctors.*hate.*this.*trick",
        r"miracle.*weight.*loss.*pill",
        r"one.*weird.*trick",
        r"they.*don.*t.*want.*you.*to.*know",
        r"secret.*cure.*big.*pharma",
        r"instant.*results.*guaranteed",
        r"natural.*remedy.*cures.*everything",
        r"ancient.*wisdom.*modern.*science.*hates",
        r"free.*energy.*device.*suppressed"
    ]
    
    text_lower = text.lower()
    fake_score = 0
    
    for pattern in fake_patterns:
        if re.search(pattern, text_lower):
            fake_score += 0.25
    
    # Check for specific fake news indicators
    fake_indicators = [
        "clickbait", "viral", "trending", "share this", "forward this",
        "everyone is talking about", "you won't believe", "this will shock you"
    ]
    
    for indicator in fake_indicators:
        if indicator in text_lower:
            fake_score += 0.2
    
    if fake_score > 0.6:
        return "Multiple suspicious claims detected", 0.2
    elif fake_score > 0.3:
        return "Some questionable claims present", 0.5
    else:
        return "Claims appear reasonable", 0.8

def check_grammar_and_style(text: str) -> tuple[str, float]:
    """Check for poor grammar and writing style that might indicate fake news"""
    # Count spelling/grammar issues (simplified)
    common_errors = [
        "loose" in text.lower() and "lose" not in text.lower(),
        "your" in text.lower() and "you're" not in text.lower(),
        "there" in text.lower() and "their" not in text.lower(),
        "its" in text.lower() and "it's" not in text.lower()
    ]
    
    error_count = sum(common_errors)
    
    # Check for excessive capitalization
    caps_ratio = sum(1 for c in text if c.isupper()) / max(len(text), 1)
    
    style_score = max(0.3, 1.0 - (error_count * 0.1 + caps_ratio * 0.3))
    
    if style_score < 0.5:
        return "Poor writing quality detected", 0.4
    elif style_score < 0.7:
        return "Some writing quality issues", 0.6
    else:
        return "Good writing quality", 0.8

def classify_news(text: str, headline: str = "", source: str = "") -> NewsResponse:
    """Main classification function"""
    
    # Analyze different aspects
    source_cred, source_score = analyze_source_credibility(source)
    content_analysis, content_score = analyze_content(text + " " + headline)
    fact_check, fact_score = fact_check_claims(text + " " + headline)
    style_check, style_score = check_grammar_and_style(text + " " + headline)
    
    # Calculate overall confidence (weighted average)
    confidence_score = (
        source_score * 0.3 +      # Source credibility is important
        content_score * 0.25 +    # Content analysis
        fact_score * 0.3 +        # Fact checking is crucial
        style_score * 0.15        # Writing quality
    ) * 100
    
    # Determine classification
    if confidence_score > 75:
        classification = "GENUINE"
    elif confidence_score > 50:
        classification = "GENUINE"  # Give benefit of doubt for moderate scores
    else:
        classification = "FAKE"
    
    # Generate reasoning
    reasoning_parts = []
    
    if source_score < 0.5:
        reasoning_parts.append("Source credibility is questionable")
    if content_score < 0.5:
        reasoning_parts.append("Content contains sensationalist language")
    if fact_score < 0.5:
        reasoning_parts.append("Claims appear suspicious or unverified")
    if style_score < 0.5:
        reasoning_parts.append("Writing quality suggests unprofessional content")
    
    if not reasoning_parts:
        reasoning_parts.append("Content appears to be from reliable sources with balanced language and reasonable claims")
    
    reasoning = ". ".join(reasoning_parts) + "."
    
    return NewsResponse(
        classification=classification,
        confidence_score=round(confidence_score, 1),
        reasoning=reasoning,
        source_credibility=source_cred,
        content_analysis=content_analysis,
        fact_checking=fact_check
    )

@app.get("/")
async def root():
    return {"message": "News Authenticity Classifier API"}

@app.post("/classify", response_model=NewsResponse)
async def classify_news_endpoint(request: NewsRequest):
    """Classify news text for authenticity"""
    try:
        if not request.text.strip():
            raise HTTPException(status_code=400, detail="News text cannot be empty")
        
        result = classify_news(
            text=request.text,
            headline=request.headline or "",
            source=request.source or ""
        )
        
        return result
    
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"Classification failed: {str(e)}")

@app.get("/health")
async def health_check():
    """Health check endpoint"""
    return {"status": "healthy", "classifier": "rule-based"}

@app.post("/validate-news")
async def validate_news(news: NewsRequest):
    # Replace with your AI model inference logic
    result = {
        "is_real": True,
        "confidence": 0.92,
        "explanation": "The article matches credible sources."
    }
    return result

if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="0.0.0.0", port=8000)

