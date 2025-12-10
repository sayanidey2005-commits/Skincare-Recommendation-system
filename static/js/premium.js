// Premium Skincare AI Assistant
class SkincareAI {
    constructor() {
        this.isActive = false;
        this.theme = 'light';
        this.init();
    }

    init() {
        this.createAIAssistant();
        this.initThemeToggle();
        this.initParticles();
        this.initAdvancedFilters();
        this.initSkinQuiz();
        this.initScrollEffects();
    }

    // AI Chat Assistant
    createAIAssistant() {
        const aiHTML = `
            <div class="ai-assistant">
                <div class="ai-toggle" id="aiToggle">
                    <i class="fas fa-robot"></i>
                </div>
                <div class="ai-chat" id="aiChat">
                    <div class="ai-header" style="padding: 1rem; border-bottom: 1px solid var(--border);">
                        <h4 style="margin: 0; color: var(--primary);">Skincare AI Assistant</h4>
                    </div>
                    <div class="ai-messages" id="aiMessages" style="height: 300px; overflow-y: auto; padding: 1rem;">
                        <div class="ai-message" style="background: var(--background); padding: 0.8rem; border-radius: 15px; margin-bottom: 1rem;">
                            <p style="margin: 0; font-size: 0.9rem;">Hello! I'm your skincare AI assistant. How can I help you today?</p>
                        </div>
                    </div>
                    <div class="ai-input" style="padding: 1rem; border-top: 1px solid var(--border);">
                        <input type="text" id="aiInput" placeholder="Ask about skincare..." 
                               style="width: 100%; padding: 0.8rem; border: 1px solid var(--border); border-radius: 25px; background: var(--background);">
                    </div>
                </div>
            </div>
        `;
        
        document.body.insertAdjacentHTML('beforeend', aiHTML);
        
        document.getElementById('aiToggle').addEventListener('click', () => {
            this.toggleAIChat();
        });

        document.getElementById('aiInput').addEventListener('keypress', (e) => {
            if (e.key === 'Enter') {
                this.handleAIQuery(e.target.value);
                e.target.value = '';
            }
        });
    }

    toggleAIChat() {
        const chat = document.getElementById('aiChat');
        chat.classList.toggle('active');
    }

    handleAIQuery(query) {
        const messages = document.getElementById('aiMessages');
        const userMsg = `<div class="ai-message" style="background: var(--gradient); color: white; padding: 0.8rem; border-radius: 15px; margin-bottom: 1rem; margin-left: 2rem;">
            <p style="margin: 0; font-size: 0.9rem;">${query}</p>
        </div>`;
        
        messages.insertAdjacentHTML('beforeend', userMsg);
        messages.scrollTop = messages.scrollHeight;

        // Simulate AI response
        setTimeout(() => {
            const responses = [
                "Based on your skin type, I recommend looking for products with hyaluronic acid and ceramides.",
                "That's a great question! For your concern, vitamin C serums work wonders in the morning.",
                "I suggest checking our recommendations for products specifically formulated for your skin needs.",
                "Remember to always patch test new products and introduce them gradually into your routine."
            ];
            const response = responses[Math.floor(Math.random() * responses.length)];
            
            const aiMsg = `<div class="ai-message" style="background: var(--background); padding: 0.8rem; border-radius: 15px; margin-bottom: 1rem;">
                <p style="margin: 0; font-size: 0.9rem;">${response}</p>
            </div>`;
            
            messages.insertAdjacentHTML('beforeend', aiMsg);
            messages.scrollTop = messages.scrollHeight;
        }, 1000);
    }

    // Theme Toggle
    initThemeToggle() {
        const themeToggle = document.createElement('button');
        themeToggle.className = 'theme-toggle';
        themeToggle.innerHTML = '<i class="fas fa-moon"></i>';
        themeToggle.style.marginLeft = '1rem';
        
        document.querySelector('.nav-menu').appendChild(themeToggle);
        
        themeToggle.addEventListener('click', () => {
            this.toggleTheme();
        });
    }

    toggleTheme() {
        this.theme = this.theme === 'light' ? 'dark' : 'light';
        document.documentElement.setAttribute('data-theme', this.theme);
        
        const icon = document.querySelector('.theme-toggle i');
        icon.className = this.theme === 'light' ? 'fas fa-moon' : 'fas fa-sun';
    }

    // Particle Background
    initParticles() {
        const container = document.createElement('div');
        container.className = 'particles-container';
        document.querySelector('.hero').appendChild(container);

        for (let i = 0; i < 50; i++) {
            const particle = document.createElement('div');
            particle.className = 'particle';
            particle.style.width = Math.random() * 6 + 2 + 'px';
            particle.style.height = particle.style.width;
            particle.style.left = Math.random() * 100 + '%';
            particle.style.top = Math.random() * 100 + '%';
            particle.style.animationDelay = Math.random() * 6 + 's';
            particle.style.opacity = Math.random() * 0.5 + 0.2;
            container.appendChild(particle);
        }
    }

    // Advanced Filter System
    initAdvancedFilters() {
        const filterData = {
            skinType: ['oily', 'dry', 'combination', 'normal', 'sensitive'],
            concerns: ['hydration', 'acne', 'anti-aging', 'brightening', 'sensitivity', 'exfoliation'],
            texture: ['gel', 'cream', 'serum', 'lotion', 'oil', 'foam'],
            ingredients: ['hyaluronic acid', 'vitamin c', 'retinol', 'niacinamide', 'salicylic acid']
        };

        let selectedFilters = {
            skinType: [],
            concerns: [],
            texture: [],
            ingredients: []
        };

        // Create filter chips
        Object.keys(filterData).forEach(category => {
            const container = document.createElement('div');
            container.className = 'filter-category';
            
            const title = document.createElement('h3');
            title.innerHTML = `<i class="fas fa-${this.getCategoryIcon(category)}"></i> ${this.formatCategoryName(category)}`;
            container.appendChild(title);

            const chipsContainer = document.createElement('div');
            chipsContainer.className = 'filter-chips';
            
            filterData[category].forEach(item => {
                const chip = document.createElement('div');
                chip.className = 'filter-chip';
                chip.textContent = this.formatFilterName(item);
                chip.dataset.category = category;
                chip.dataset.value = item;
                
                chip.addEventListener('click', () => {
                    chip.classList.toggle('active');
                    this.updateFilters(category, item, chip.classList.contains('active'));
                });
                
                chipsContainer.appendChild(chip);
            });
            
            container.appendChild(chipsContainer);
            document.querySelector('.advanced-filters').appendChild(container);
        });
    }

    getCategoryIcon(category) {
        const icons = {
            skinType: 'user',
            concerns: 'crosshairs',
            texture: 'tint',
            ingredients: 'flask'
        };
        return icons[category] || 'tag';
    }

    formatCategoryName(category) {
        return category.split(/(?=[A-Z])/).join(' ').toLowerCase().replace(/\b\w/g, l => l.toUpperCase());
    }

    formatFilterName(filter) {
        return filter.split('-').map(word => word.charAt(0).toUpperCase() + word.slice(1)).join(' ');
    }

    updateFilters(category, value, isActive) {
        // Implementation for advanced filtering
        console.log(`Filter updated: ${category} - ${value} - ${isActive}`);
        // You can integrate this with your existing recommendation system
    }

    // Skin Analysis Quiz
    initSkinQuiz() {
        const quizData = [
            {
                question: "What best describes your skin type?",
                options: ["Oily & Shiny", "Dry & Flaky", "Combination", "Normal", "Sensitive"]
            },
            {
                question: "What are your main skin concerns?",
                options: ["Acne & Breakouts", "Aging & Wrinkles", "Dark Spots", "Redness", "Dullness"]
            },
            {
                question: "What's your skincare budget?",
                options: ["Budget-friendly (<$30)", "Mid-range ($30-$80)", "Premium ($80-$150)", "Luxury ($150+)"]
            }
        ];

        let currentQuestion = 0;
        let quizAnswers = {};

        this.renderQuizQuestion(quizData, currentQuestion, quizAnswers);
    }

    renderQuizQuestion(quizData, currentIndex, answers) {
        // Quiz rendering logic
        // This would create an interactive quiz component
    }

    // Scroll Effects
    initScrollEffects() {
        window.addEventListener('scroll', () => {
            const navbar = document.querySelector('.navbar');
            if (window.scrollY > 100) {
                navbar.classList.add('scrolled');
            } else {
                navbar.classList.remove('scrolled');
            }
        });
    }
}

// Initialize Premium Features
document.addEventListener('DOMContentLoaded', () => {
    new SkincareAI();
});

// Enhanced Recommendation System
class AdvancedRecommendationEngine {
    constructor() {
        this.userProfile = {};
        this.recommendationHistory = [];
    }

    analyzeSkinCompatibility(product, userProfile) {
        // Advanced compatibility scoring
        let score = 0;
        
        // Skin type match
        if (product.skin_type === userProfile.skinType) score += 30;
        else if (product.skin_type === 'all') score += 20;
        
        // Concern match
        if (product.concern === userProfile.primaryConcern) score += 25;
        
        // Budget consideration
        const budgetScore = this.calculateBudgetScore(product.price, userProfile.budget);
        score += budgetScore;
        
        // Rating consideration
        score += (product.rating - 4) * 5; // Boost for high ratings
        
        return Math.min(score, 100);
    }

    calculateBudgetScore(price, budget) {
        const ranges = {
            'budget': [0, 30],
            'mid-range': [30, 80],
            'premium': [80, 150],
            'luxury': [150, Infinity]
        };
        
        const [min, max] = ranges[budget] || [0, Infinity];
        if (price >= min && price <= max) return 20;
        if (price < min) return 15;
        return 10;
    }

    generatePersonalizedInsights(products, userProfile) {
        return products.map(product => ({
            ...product,
            compatibilityScore: this.analyzeSkinCompatibility(product, userProfile),
            bestFor: this.generateBestForText(product, userProfile),
            usageTips: this.generateUsageTips(product)
        })).sort((a, b) => b.compatibilityScore - a.compatibilityScore);
    }

    generateBestForText(product, userProfile) {
        const templates = {
            'hydration': `Perfect for quenching your ${userProfile.skinType} skin's thirst`,
            'acne': `Targeted solution for your acne concerns on ${userProfile.skinType} skin`,
            'anti-aging': `Age-defying formula ideal for ${userProfile.skinType} skin types`,
            'brightening': `Brightening power for your ${userProfile.skinType} complexion`
        };
        return templates[product.concern] || `Great choice for ${userProfile.skinType} skin`;
    }

    generateUsageTips(product) {
        const tips = {
            'serum': "Apply after cleansing and before moisturizer",
            'cream': "Use as the final step in your routine to lock in moisture",
            'gel': "Perfect for daytime use under makeup",
            'oil': "Warm between palms before pressing into skin"
        };
        return tips[product.texture] || "Use as directed for best results";
    }
}