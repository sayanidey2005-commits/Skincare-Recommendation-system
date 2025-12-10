// Mobile menu toggle
document.addEventListener('DOMContentLoaded', function() {
    const navToggle = document.querySelector('.nav-toggle');
    const navMenu = document.querySelector('.nav-menu');
    
    if (navToggle) {
        navToggle.addEventListener('click', function() {
            navMenu.style.display = navMenu.style.display === 'flex' ? 'none' : 'flex';
        });
    }
    
    // Smooth scrolling for anchor links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });
});

// Services page specific functionality
if (window.location.pathname.includes('services')) {
    document.addEventListener('DOMContentLoaded', function() {
        const recommendBtn = document.querySelector('.recommend-btn');
        const recommendationsGrid = document.querySelector('.recommendations-grid');
        
        if (recommendBtn) {
            recommendBtn.addEventListener('click', getRecommendations);
        }
        
        // Also trigger recommendations when filters change (optional)
        const filters = document.querySelectorAll('select, input');
        filters.forEach(filter => {
            filter.addEventListener('change', function() {
                // Auto-update recommendations after a delay
                clearTimeout(window.filterTimeout);
                window.filterTimeout = setTimeout(getRecommendations, 500);
            });
        });
    });
}

async function getRecommendations() {
    const skinType = document.getElementById('skin_type').value;
    const concern = document.getElementById('concern').value;
    const maxPrice = document.getElementById('max_price').value;
    const texture = document.getElementById('texture').value;
    const recommendationsGrid = document.querySelector('.recommendations-grid');
    
    if (!skinType || !concern) {
        showNotification('Please select both skin type and concern', 'error');
        return;
    }
    
    // Show loading state
    recommendationsGrid.innerHTML = `
        <div class="loading">
            <i class="fas fa-spinner"></i>
            <p>Analyzing your skin profile...</p>
        </div>
    `;
    
    try {
        const response = await fetch('/get_recommendations', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({
                skin_type: skinType,
                concern: concern,
                max_price: maxPrice,
                texture: texture
            })
        });
        
        const data = await response.json();
        
        if (data.success) {
            displayRecommendations(data.recommendations);
        } else {
            throw new Error(data.error || 'Failed to get recommendations');
        }
    } catch (error) {
        console.error('Error:', error);
        recommendationsGrid.innerHTML = `
            <div class="error">
                <i class="fas fa-exclamation-triangle"></i>
                <p>Failed to load recommendations. Please try again.</p>
            </div>
        `;
        showNotification('Error loading recommendations', 'error');
    }
}

function displayRecommendations(products) {
    const recommendationsGrid = document.querySelector('.recommendations-grid');
    
    if (!products || products.length === 0) {
        recommendationsGrid.innerHTML = `
            <div class="no-results">
                <i class="fas fa-search"></i>
                <h3>No products found</h3>
                <p>Try adjusting your filters to see more results.</p>
            </div>
        `;
        return;
    }
    
    recommendationsGrid.innerHTML = products.map(product => `
        <div class="product-card">
            <div class="product-header">
                <div>
                    <h3 class="product-name">${product.name}</h3>
                    <p class="product-brand">${product.brand}</p>
                </div>
            </div>
            <div class="product-price">$${product.price}</div>
            <div class="product-features">
                <span class="feature-tag">${product.skin_type}</span>
                <span class="feature-tag">${product.concern}</span>
                <span class="feature-tag">${product.texture}</span>
            </div>
            <div class="product-rating">
                <i class="fas fa-star"></i>
                <span>${product.rating}/5</span>
            </div>
            <p class="product-description">${product.description}</p>
            <div class="product-ingredients">
                <small><strong>Key Ingredients:</strong> ${product.ingredients}</small>
            </div>
        </div>
    `).join('');
    
    // Add animation to cards
    const cards = recommendationsGrid.querySelectorAll('.product-card');
    cards.forEach((card, index) => {
        card.style.animationDelay = `${index * 0.1}s`;
        card.classList.add('fade-in');
    });
}

function showNotification(message, type = 'info') {
    // Create notification element
    const notification = document.createElement('div');
    notification.className = `notification ${type}`;
    notification.innerHTML = `
        <i class="fas fa-${type === 'error' ? 'exclamation-triangle' : 'check-circle'}"></i>
        <span>${message}</span>
    `;
    
    // Add styles
    notification.style.cssText = `
        position: fixed;
        top: 100px;
        right: 20px;
        background: ${type === 'error' ? '#e53e3e' : '#38a169'};
        color: white;
        padding: 1rem 1.5rem;
        border-radius: 10px;
        box-shadow: 0 10px 25px rgba(0,0,0,0.2);
        z-index: 10000;
        display: flex;
        align-items: center;
        gap: 0.5rem;
        animation: slideIn 0.3s ease;
    `;
    
    document.body.appendChild(notification);
    
    // Remove after 3 seconds
    setTimeout(() => {
        notification.style.animation = 'slideOut 0.3s ease';
        setTimeout(() => {
            if (notification.parentNode) {
                notification.parentNode.removeChild(notification);
            }
        }, 300);
    }, 3000);
}

// Add CSS for animations
const style = document.createElement('style');
style.textContent = `
    @keyframes slideIn {
        from { transform: translateX(100%); opacity: 0; }
        to { transform: translateX(0); opacity: 1; }
    }
    
    @keyframes slideOut {
        from { transform: translateX(0); opacity: 1; }
        to { transform: translateX(100%); opacity: 0; }
    }
    
    .fade-in {
        animation: fadeIn 0.5s ease forwards;
        opacity: 0;
    }
    
    @keyframes fadeIn {
        to { opacity: 1; }
    }
    
    .no-results, .error {
        text-align: center;
        padding: 3rem;
        color: var(--text-light);
        grid-column: 1 / -1;
    }
    
    .no-results i, .error i {
        font-size: 3rem;
        margin-bottom: 1rem;
        color: #cbd5e0;
    }
`;
document.head.appendChild(style);
