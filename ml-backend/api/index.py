"""
Vercel serverless function entry point
This file exports the FastAPI app for Vercel's Python runtime
"""
from app.app import app

# Vercel will use this app instance
# No need to call uvicorn.run() - Vercel handles the server
