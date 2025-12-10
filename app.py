from flask import Flask, render_template, request, jsonify
import pandas as pd
import numpy as np
from sklearn.feature_extraction.text import TfidfVectorizer
from sklearn.metrics.pairwise import cosine_similarity
import re

app = Flask(__name__)

# Load and prepare data
def load_data():
    df = pd.read_csv('skincare_data.csv')
    # Create a combined feature for recommendation
    df['combined_features'] = df['skin_type'] + ' ' + df['concern'] + ' ' + df['ingredients'] + ' ' + df['texture']
    return df

df = load_data()

# Initialize TF-IDF Vectorizer
tfidf = TfidfVectorizer(stop_words='english')
tfidf_matrix = tfidf.fit_transform(df['combined_features'])

def recommend_products(skin_type, concern, max_price=500, texture=None):
    try:
        # Filter products based on input criteria
        mask = (df['skin_type'] == skin_type) & (df['concern'] == concern) & (df['price'] <= max_price)
        if texture and texture != 'any':
            mask = mask & (df['texture'] == texture)
        
        filtered_df = df[mask]
        
        if len(filtered_df) == 0:
            # If no exact matches, try similar products
            user_features = f"{skin_type} {concern}"
            if texture and texture != 'any':
                user_features += f" {texture}"
            
            user_vector = tfidf.transform([user_features])
            cosine_sim = cosine_similarity(user_vector, tfidf_matrix)
            similar_indices = cosine_sim.argsort()[0][-10:][::-1]
            
            recommended_products = df.iloc[similar_indices]
            recommended_products = recommended_products[recommended_products['price'] <= max_price]
        else:
            recommended_products = filtered_df
        
        # Sort by rating and price
        recommended_products = recommended_products.sort_values(['rating', 'price'], ascending=[False, True])
        
        return recommended_products.head(8).to_dict('records')
    
    except Exception as e:
        print(f"Error in recommendation: {e}")
        return []

@app.route('/')
def home():
    return render_template('home.html')

@app.route('/services')
def services():
    return render_template('services.html')

@app.route('/about')
def about():
    return render_template('about.html')

@app.route('/contact')
def contact():
    return render_template('contact.html')

@app.route('/get_recommendations', methods=['POST'])
def get_recommendations():
    try:
        data = request.get_json()
        skin_type = data.get('skin_type', '')
        concern = data.get('concern', '')
        max_price = float(data.get('max_price', 500))
        texture = data.get('texture', 'any')
        
        recommendations = recommend_products(skin_type, concern, max_price, texture)
        
        return jsonify({
            'success': True,
            'recommendations': recommendations
        })
    
    except Exception as e:
        return jsonify({
            'success': False,
            'error': str(e)
        })

if __name__ == '__main__':
    app.run(debug=True)