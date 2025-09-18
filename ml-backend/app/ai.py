from google import genai

def validate_news(news_snippet):
    client = genai.Client(api_key="AIzaSyAl5xgz0bwc6t7rK_pO0O5Pq0e9hX7zcvs")
    
    prompt = f"""
    Analyze this news snippet and determine:
    1. Credibility (factual vs opinion)
    2. Potential misinformation flags
    3. Suggested fact-checking sources
    
    News snippet: {news_snippet}
    """
    
    try:
        response = client.models.generate_content(
            model="gemini-2.5-flash",
            contents=prompt
        )
        return response.text
    except Exception as e:
        return f"Error analyzing news: {str(e)}"
