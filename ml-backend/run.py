#!/usr/bin/env python3
"""
Startup script for the News Authenticity Classifier Backend
"""

import uvicorn

if __name__ == "__main__":
    print("Starting News Authenticity Classifier Backend...")
    print("API will be available at: http://localhost:8000")
    print("API docs will be available at: http://localhost:8000/docs")
    print("Press Ctrl+C to stop the server")
    
    uvicorn.run(
        "app.app:app",
        host="127.0.0.1", 
        port=8000,
        reload=True,
        log_level="info",
        workers=1 
        
    ) 