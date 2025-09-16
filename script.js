// Incentive Calculator JavaScript
// Handles data persistence, calculations, and user interactions

class IncentiveCalculator {
    constructor() {
        // Storage keys for localStorage
        this.STORAGE_KEYS = {
            COLLECTIONS: 'incentive_calculator_collections',
            RATES: 'incentive_calculator_rates'
        };

        // Default incentive rates (%)
        this.DEFAULT_RATES = {
            '60-90': 1.0,
            '90-120': 1.5,
            '120-180': 1.5,
            '180-360': 1.5,
            '360-plus': 1.5
        };

        // Collection bucket IDs
        this.BUCKETS = ['60-90', '90-120', '120-180', '180-360', '360-plus'];

        this.init();
    }

    /**
     * Initialize the calculator
     */
    init() {
        this.loadStoredData();
        this.attachEventListeners();
        console.log('Incentive Calculator initialized successfully');
    }

    /**
     * Load stored data from localStorage and populate fields
     */
    loadStoredData() {
        // Load and populate incentive rates
        const storedRates = this.getStoredRates();
        this.BUCKETS.forEach(bucket => {
            const rateField = document.getElementById(`rate-${bucket}`);
            if (rateField) {
                rateField.value = storedRates[bucket] || this.DEFAULT_RATES[bucket];
            }
        });

        // Load and populate collection amounts
        const storedCollections = this.getStoredCollections();
        this.BUCKETS.forEach(bucket => {
            const collectionField = document.getElementById(`collection-${bucket}`);
            if (collectionField && storedCollections[bucket]) {
                collectionField.value = storedCollections[bucket];
            }
        });

        console.log('Stored data loaded successfully');
    }

    /**
     * Get stored incentive rates from localStorage
     */
    getStoredRates() {
        try {
            const stored = localStorage.getItem(this.STORAGE_KEYS.RATES);
            return stored ? JSON.parse(stored) : this.DEFAULT_RATES;
        } catch (error) {
            console.error('Error loading stored rates:', error);
            return this.DEFAULT_RATES;
        }
    }

    /**
     * Get stored collection amounts from localStorage
     */
    getStoredCollections() {
        try {
            const stored = localStorage.getItem(this.STORAGE_KEYS.COLLECTIONS);
            return stored ? JSON.parse(stored) : {};
        } catch (error) {
            console.error('Error loading stored collections:', error);
            return {};
        }
    }

    /**
     * Save incentive rates to localStorage
     */
    saveRates() {
        const rates = {};
        this.BUCKETS.forEach(bucket => {
            const rateField = document.getElementById(`rate-${bucket}`);
            if (rateField) {
                rates[bucket] = parseFloat(rateField.value) || 0;
            }
        });

        try {
            localStorage.setItem(this.STORAGE_KEYS.RATES, JSON.stringify(rates));
            this.showSuccessMessage('Settings saved successfully!');
            console.log('Rates saved to localStorage:', rates);
        } catch (error) {
            console.error('Error saving rates:', error);
            this.showErrorMessage('Failed to save settings. Please try again.');
        }
    }

    /**
     * Save collection amounts to localStorage
     */
    saveCollections() {
        const collections = {};
        this.BUCKETS.forEach(bucket => {
            const collectionField = document.getElementById(`collection-${bucket}`);
            if (collectionField && collectionField.value) {
                collections[bucket] = parseFloat(collectionField.value);
            }
        });

        try {
            localStorage.setItem(this.STORAGE_KEYS.COLLECTIONS, JSON.stringify(collections));
            console.log('Collections saved to localStorage:', collections);
        } catch (error) {
            console.error('Error saving collections:', error);
        }
    }

    /**
     * Calculate incentives for all buckets
     */
    calculateIncentives() {
        const collections = this.getCollectionAmounts();
        const rates = this.getCurrentRates();
        
        let totalIncentive = 0;
        const results = {};

        // Calculate incentive for each bucket
        this.BUCKETS.forEach(bucket => {
            const collectionAmount = collections[bucket] || 0;
            const incentiveRate = rates[bucket] || 0;
            const incentive = (collectionAmount * incentiveRate) / 100;
            
            results[bucket] = incentive;
            totalIncentive += incentive;

            // Update display
            this.updateIncentiveDisplay(bucket, incentive);
        });

        // Update total incentive display
        this.updateTotalIncentiveDisplay(totalIncentive);

        // Save collections to localStorage
        this.saveCollections();

        console.log('Incentives calculated:', results);
        console.log('Total incentive:', totalIncentive);

        return { results, totalIncentive };
    }

    /**
     * Get current collection amounts from input fields
     */
    getCollectionAmounts() {
        const collections = {};
        this.BUCKETS.forEach(bucket => {
            const field = document.getElementById(`collection-${bucket}`);
            collections[bucket] = field ? parseFloat(field.value) || 0 : 0;
        });
        return collections;
    }

    /**
     * Get current incentive rates from input fields
     */
    getCurrentRates() {
        const rates = {};
        this.BUCKETS.forEach(bucket => {
            const field = document.getElementById(`rate-${bucket}`);
            rates[bucket] = field ? parseFloat(field.value) || 0 : 0;
        });
        return rates;
    }

    /**
     * Update incentive display for a specific bucket
     */
    updateIncentiveDisplay(bucket, amount) {
        const displayElement = document.getElementById(`incentive-${bucket}`);
        if (displayElement) {
            displayElement.textContent = this.formatCurrency(amount);
            displayElement.classList.add('updated');
            setTimeout(() => displayElement.classList.remove('updated'), 300);
        }
    }

    /**
     * Update total incentive display
     */
    updateTotalIncentiveDisplay(amount) {
        const displayElement = document.getElementById('total-incentive');
        if (displayElement) {
            displayElement.textContent = this.formatCurrency(amount);
            displayElement.classList.add('updated');
            setTimeout(() => displayElement.classList.remove('updated'), 300);
        }
    }

    /**
     * Format number as currency
     */
    formatCurrency(amount) {
        return `₹${amount.toFixed(2)}`;
    }

    /**
     * Show success message to user
     */
    showSuccessMessage(message) {
        // Create temporary success message
        const successDiv = document.createElement('div');
        successDiv.textContent = message;
        successDiv.style.cssText = `
            position: fixed;
            top: 20px;
            right: 20px;
            background: #27ae60;
            color: white;
            padding: 12px 20px;
            border-radius: 6px;
            box-shadow: 0 4px 12px rgba(39, 174, 96, 0.3);
            z-index: 1000;
            font-weight: 500;
        `;
        
        document.body.appendChild(successDiv);
        setTimeout(() => document.body.removeChild(successDiv), 3000);
    }

    /**
     * Show error message to user
     */
    showErrorMessage(message) {
        // Create temporary error message
        const errorDiv = document.createElement('div');
        errorDiv.textContent = message;
        errorDiv.style.cssText = `
            position: fixed;
            top: 20px;
            right: 20px;
            background: #e74c3c;
            color: white;
            padding: 12px 20px;
            border-radius: 6px;
            box-shadow: 0 4px 12px rgba(231, 76, 60, 0.3);
            z-index: 1000;
            font-weight: 500;
        `;
        
        document.body.appendChild(errorDiv);
        setTimeout(() => document.body.removeChild(errorDiv), 3000);
    }

    /**
     * Attach event listeners to all interactive elements
     */
    attachEventListeners() {
        // Calculate button
        const calculateBtn = document.getElementById('calculate-btn');
        if (calculateBtn) {
            calculateBtn.addEventListener('click', () => {
                this.calculateIncentives();
            });
        }

        // Save settings button
        const saveSettingsBtn = document.getElementById('save-settings-btn');
        if (saveSettingsBtn) {
            saveSettingsBtn.addEventListener('click', () => {
                this.saveRates();
            });
        }

        // Auto-save collection amounts on input
        this.BUCKETS.forEach(bucket => {
            const collectionField = document.getElementById(`collection-${bucket}`);
            if (collectionField) {
                collectionField.addEventListener('input', () => {
                    // Debounce the save operation
                    clearTimeout(this.saveTimeout);
                    this.saveTimeout = setTimeout(() => {
                        this.saveCollections();
                    }, 500);
                });
            }
        });

        // Enter key support for calculation
        document.addEventListener('keydown', (event) => {
            if (event.key === 'Enter' && event.target.type === 'number') {
                event.preventDefault();
                this.calculateIncentives();
            }
        });

        console.log('Event listeners attached successfully');
    }
}

// Initialize the calculator when the DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    new IncentiveCalculator();
});

// Handle page visibility change to save data
document.addEventListener('visibilitychange', () => {
    if (document.hidden) {
        // Page is being hidden/minimized, save current data
        const calculator = new IncentiveCalculator();
        calculator.saveCollections();
    }
});