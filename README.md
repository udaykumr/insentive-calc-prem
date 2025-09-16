# Incentive Calculator

A simple, self-contained web application for microfinance collection managers to calculate incentives based on collection amounts across different aging buckets.

## 🌟 Features

- **Offline Functionality**: Works completely offline using browser localStorage
- **Data Persistence**: All data automatically saved and restored on page reload
- **Mobile-Friendly**: Responsive design that works on all devices
- **Real-time Calculations**: Instant incentive calculations across 5 aging buckets
- **Customizable Rates**: Easy-to-update incentive percentage rates
- **Professional UI**: Clean, modern interface with smooth animations

## 📱 Usage

### Collection Buckets
The calculator supports 5 aging buckets:
- 60-90 days
- 90-120 days  
- 120-180 days
- 180-360 days
- 360+ days

### How to Use

1. **Enter Collections**: Input collection amounts for each aging bucket
2. **Calculate Incentives**: Click "Calculate Incentives" or press Enter
3. **View Results**: See individual and total incentives in the breakdown section
4. **Update Rates**: Modify incentive percentages in the Settings section
5. **Save Settings**: Click "Save Settings" to persist rate changes

### Default Incentive Rates
- 60-90 days: 1.0%
- 90-120 days: 1.5%
- 120-180 days: 1.5%
- 180-360 days: 1.5%
- 360+ days: 1.5%

## 🚀 Getting Started

1. Download or clone this repository
2. Open `index.html` in any modern web browser
3. Start entering your collection data!

No server setup or internet connection required - everything runs locally in your browser.

## 📁 Project Structure

```
├── index.html      # Main HTML structure
├── style.css       # Styling and responsive design
├── script.js       # JavaScript functionality and localStorage
└── README.md       # This file
```

## 💾 Data Storage

- All data is stored locally in your browser using `localStorage`
- Collection amounts are auto-saved as you type
- Incentive rates are saved when you click "Save Settings"
- Data persists across browser sessions and page refreshes

## 🔧 Technical Details

- **Pure HTML/CSS/JavaScript** - No frameworks or dependencies
- **Responsive Design** - Works on desktop, tablet, and mobile
- **Local Storage** - Persistent data without requiring a database
- **Error Handling** - Graceful handling of data storage errors
- **Accessibility** - Keyboard navigation and focus management

## 🌐 Browser Compatibility

Compatible with all modern browsers:
- Chrome 60+
- Firefox 55+
- Safari 12+
- Edge 79+

## 📝 License

This project is open source and available under the [MIT License](LICENSE).

## 🤝 Contributing

Feel free to submit issues, feature requests, or pull requests to improve the calculator!

---

**Built for microfinance collection managers** 💼