#!/usr/bin/env python3
"""
Train a machine learning model for news authenticity classification
"""

import pandas as pd
import numpy as np
from sklearn.model_selection import train_test_split
from sklearn.feature_extraction.text import TfidfVectorizer
from sklearn.ensemble import RandomForestClassifier
from sklearn.linear_model import LogisticRegression
from sklearn.svm import SVC
from sklearn.metrics import classification_report, accuracy_score, confusion_matrix
from sklearn.pipeline import Pipeline
import joblib
import re
import os

def load_and_preprocess_data():
    """Load and preprocess the news datasets"""
    print("Loading datasets...")
    
    # Load the datasets
    true_df = pd.read_csv('data/True.csv')
    fake_df = pd.read_csv('data/Fake.csv')
    
    # Add labels
    true_df['label'] = 1  # 1 for genuine
    fake_df['label'] = 0  # 0 for fake
    
    # Combine datasets
    df = pd.concat([true_df, fake_df], ignore_index=True)
    
    print(f"Total samples: {len(df)}")
    print(f"Genuine news: {len(true_df)}")
    print(f"Fake news: {len(fake_df)}")
    
    # Combine title and text for better features
    df['combined_text'] = df['title'].fillna('') + ' ' + df['text'].fillna('')
    
    # Clean text
    df['combined_text'] = df['combined_text'].apply(clean_text)
    
    return df

def clean_text(text):
    """Clean and normalize text"""
    if pd.isna(text):
        return ""
    
    # Convert to string
    text = str(text)
    
    # Remove special characters and extra whitespace
    text = re.sub(r'[^\w\s]', ' ', text)
    text = re.sub(r'\s+', ' ', text)
    
    # Convert to lowercase
    text = text.lower().strip()
    
    return text

def train_models(X_train, X_test, y_train, y_test):
    """Train multiple models and select the best one"""
    print("\nTraining models...")
    
    models = {
        'logistic_regression': LogisticRegression(random_state=42, max_iter=1000),
        'random_forest': RandomForestClassifier(n_estimators=100, random_state=42),
        'svm': SVC(kernel='linear', random_state=42, probability=True)
    }
    
    best_model = None
    best_score = 0
    results = {}
    
    for name, model in models.items():
        print(f"\nTraining {name}...")
        
        # Create pipeline with TF-IDF vectorizer
        pipeline = Pipeline([
            ('tfidf', TfidfVectorizer(max_features=10000, ngram_range=(1, 2))),
            ('classifier', model)
        ])
        
        # Train the model
        pipeline.fit(X_train, y_train)
        
        # Make predictions
        y_pred = pipeline.predict(X_test)
        
        # Calculate accuracy
        accuracy = accuracy_score(y_test, y_pred)
        results[name] = {
            'model': pipeline,
            'accuracy': accuracy,
            'predictions': y_pred
        }
        
        print(f"{name} accuracy: {accuracy:.4f}")
        
        # Update best model
        if accuracy > best_score:
            best_score = accuracy
            best_model = pipeline
    
    print(f"\nBest model: {best_score:.4f}")
    
    # Print detailed results for best model
    best_predictions = results[list(results.keys())[np.argmax([r['accuracy'] for r in results.values()])]]['predictions']
    print("\nClassification Report:")
    print(classification_report(y_test, best_predictions, target_names=['FAKE', 'GENUINE']))
    
    return best_model, results

def save_model(model, filename='news_classifier_model.joblib'):
    """Save the trained model"""
    print(f"\nSaving model to {filename}...")
    
    # Create model directory if it doesn't exist
    os.makedirs('model', exist_ok=True)
    
    # Save the model
    model_path = os.path.join('model', filename)
    joblib.dump(model, model_path)
    print(f"Model saved to {model_path}")
    
    return model_path

def main():
    """Main training function"""
    print("=== News Authenticity Classifier Model Training ===\n")
    
    # Load and preprocess data
    df = load_and_preprocess_data()
    
    # Split the data
    X = df['combined_text']
    y = df['label']
    
    X_train, X_test, y_train, y_test = train_test_split(
        X, y, test_size=0.2, random_state=42, stratify=y
    )
    
    print(f"Training set size: {len(X_train)}")
    print(f"Test set size: {len(X_test)}")
    
    # Train models
    best_model, all_results = train_models(X_train, X_test, y_train, y_test)
    
    # Save the best model
    model_path = save_model(best_model)
    
    print(f"\n=== Training Complete ===")
    print(f"Best model saved to: {model_path}")
    print(f"Best accuracy: {max([r['accuracy'] for r in all_results.values()]):.4f}")
    
    # Save results summary
    results_summary = {
        'best_model': 'logistic_regression' if 'logistic_regression' in all_results else 'random_forest',
        'best_accuracy': max([r['accuracy'] for r in all_results.values()]),
        'all_results': {name: {'accuracy': r['accuracy']} for name, r in all_results.items()}
    }
    
    summary_path = os.path.join('model', 'training_results.json')
    import json
    with open(summary_path, 'w') as f:
        json.dump(results_summary, f, indent=2)
    
    print(f"Results summary saved to: {summary_path}")

if __name__ == "__main__":
    main() 