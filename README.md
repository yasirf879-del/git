# 💰 Personal Expense Tracker

A professional, feature-rich web application for managing personal finances with beautiful charts, comprehensive reporting, and intuitive user interface built with HTML, CSS (Tailwind), JavaScript, and Chart.js.

## ✨ Features

- ✅ **Add Transactions**: Record income and expense transactions with details
- ✅ **Categorization**: Pre-defined categories for both income and expenses
- ✅ **Real-time Dashboard**: Summary cards showing total income, expenses, and net balance
- ✅ **Visual Charts**: 
  - Expense breakdown pie/doughnut chart
  - Monthly income vs expense bar chart
- ✅ **Advanced Filtering**: Filter by category, type (income/expense), and description search
- ✅ **Transaction History**: Complete table view of all transactions with sorting
- ✅ **Monthly Summary**: Overview of income, expenses, and net balance by month
- ✅ **Export Data**: Download all transactions as CSV for analysis in Excel/Google Sheets
- ✅ **Data Persistence**: All data saved locally using browser localStorage
- ✅ **Responsive Design**: Works perfectly on desktop, tablet, and mobile devices
- ✅ **Professional UI**: Modern gradient design with smooth animations and hover effects

## 🚀 Getting Started

### Prerequisites
- A modern web browser (Chrome, Firefox, Safari, Edge)
- No server or backend required!

### Installation & Running

1. **Open the Application**
   - Simply open `index.html` in your web browser
   - Or drag and drop the file into your browser window
   - Or use a local server:
     ```bash
     # Using Python 3
     python -m http.server 8000
     
     # Using Python 2
     python -m SimpleHTTPServer 8000
     
     # Using Node.js (with http-server)
     npx http-server
     ```
     Then navigate to `http://localhost:8000`

2. **Start Using**
   - Fill in transaction details (description, amount, category, type, date)
   - Click "Add Transaction"
   - View charts and summaries in real-time
   - Use filters to analyze specific transactions
   - Export data for detailed analysis

## 📁 Folder Structure

```
expense-tracker/
├── index.html          # Main HTML file with structure and charts
├── app.js              # JavaScript logic and data management
└── README.md           # Documentation (this file)
```

## 🎯 How to Use

### Adding a Transaction

1. **Fill in the Form** (left side):
   - **Description**: What is this transaction for? (e.g., "Grocery shopping", "Monthly salary")
   - **Amount**: How much? (e.g., 150.00)
   - **Category**: Choose from pre-defined categories:
     - **Income**: Salary, Freelance, Investment, Bonus, Other Income
     - **Expense**: Food, Transportation, Utilities, Entertainment, Shopping, Healthcare, Education, Other Expense
   - **Type**: Select "Income" or "Expense" (radio button)
   - **Date**: When did this happen? (defaults to today)

2. **Click "Add Transaction"**
3. Transaction appears immediately in the history table and charts update

### Understanding the Dashboard

**Balance Summary Cards** (Top section):
- **Total Income**: Sum of all income transactions
- **Total Expenses**: Sum of all expense transactions
- **Net Balance**: Income minus expenses (shows as green if positive, red if negative)

### Charts

1. **Expense Breakdown (Pie Chart)**
   - Shows percentage distribution of expenses by category
   - Helps identify where money is being spent

2. **Income vs Expense (Bar Chart)**
   - Compares monthly income and expenses side-by-side
   - Shows financial trends over time

### Filtering Transactions

Use the filter section to analyze specific transactions:

1. **Filter by Category**: Select a specific category (e.g., "Food", "Salary")
2. **Filter by Type**: Show only income or only expenses
3. **Search Description**: Type keywords to find transactions (case-insensitive)
4. **Clear Filters**: Remove all filters to see all transactions

### Transaction History Table

Shows all transactions with:
- Date (formatted as MM/DD/YYYY)
- Description
- Category
- Amount (color-coded: green for income, red for expense)
- Type badge
- Delete button

### Monthly Summary

Provides a high-level overview:
- **Month**: Year and month
- **Income**: Total income for that month
- **Expenses**: Total expenses for that month
- **Net**: Balance (income - expenses) with color coding

### Exporting Data

1. Click **"📥 Export CSV"** button
2. A CSV file downloads with filename: `expense_tracker_YYYY-MM-DD.csv`
3. Open in Excel, Google Sheets, or any spreadsheet application
4. Useful for detailed analysis, tax purposes, or record keeping

## 💾 Data Storage

- All data is stored locally in your browser using **localStorage**
- Data persists even after closing the browser
- Data is device-specific (won't sync across devices)
- Clearing browser cache will delete all data
- **Backup**: Export to CSV regularly for backup purposes

## 🎨 Technology Stack

- **HTML5**: Semantic structure and forms
- **CSS3 + Tailwind CSS**: Beautiful, responsive styling (via CDN)
- **JavaScript (ES6+)**: Pure vanilla JavaScript, no frameworks
- **Chart.js**: Professional charts library (via CDN)
- **LocalStorage API**: Client-side data persistence

## 💡 Example Use Cases

- ✅ Personal monthly budget tracking
- ✅ Freelancer income/expense management
- ✅ Household budget management
- ✅ Student expense tracking
- ✅ Small business basic accounting
- ✅ Financial goal tracking
- ✅ Tax preparation assistance

## 📊 Sample Data Entry

To test the app, try entering these transactions:

**Income Transactions:**
- Description: "Monthly Salary", Category: "Salary", Amount: $3000, Date: 2024-02-01
- Description: "Freelance Project", Category: "Freelance", Amount: $500, Date: 2024-02-10

**Expense Transactions:**
- Description: "Grocery Shopping", Category: "Food", Amount: $150, Date: 2024-02-05
- Description: "Gas", Category: "Transportation", Amount: $50, Date: 2024-02-08
- Description: "Netflix Subscription", Category: "Entertainment", Amount: $15.99, Date: 2024-02-01

Then watch the charts update in real-time!

## 🔧 Customization

You can easily customize:

1. **Colors**: Edit Tailwind classes in `index.html`
2. **Categories**: Modify the `<optgroup>` sections in the category select
3. **Chart Colors**: Edit the `colors` array in `updateExpensePieChart()` function
4. **Currency Symbol**: Change `$` to your currency (€, £, ¥, etc.)

## 🐛 Troubleshooting

### Data not saving?
- Check if localStorage is enabled in your browser
- Clear browser cache and try again
- Check browser console (F12) for errors

### Charts not showing?
- Ensure JavaScript is enabled
- Check that you have at least one transaction
- Try a different browser
- Clear browser cache

### Export not working?
- Ensure you have at least one transaction
- Check your download folder
- Try a different browser

### Calculations wrong?
- Click "Clear Filters" to ensure all transactions are counted
- Check the monthly summary for detailed breakdown

## 📝 Code Comments

All code files include detailed comments explaining:
- Function purpose and parameters
- Data structure formats
- Event handling logic
- Chart configuration
- LocalStorage operations

## 🎓 Educational Value

This project demonstrates:
- DOM manipulation and event handling
- Form handling and validation
- LocalStorage API usage
- Array methods (filter, reduce, map)
- Object manipulation
- Chart.js integration
- CSV file generation
- Responsive web design
- Professional UI/UX design patterns
- Data visualization
- Real-time calculations

## 🔐 Privacy & Security

- **All data stays on your device** - No server uploads
- **No internet required** (except CDN for Tailwind and Chart.js)
- **Complete privacy** - Your financial data never leaves your browser
- **Recommended**: Export and backup your data regularly

## 📄 License

Free to use for educational and personal projects.

## 👨‍💻 Author

Created as a professional university project demonstrating full-stack web development skills.

---

**Tips for Best Results:**
- Regularly export your data as CSV for backup
- Keep descriptions clear and consistent for easier filtering
- Review the monthly summary regularly to track financial trends
- Use the charts to identify spending patterns and adjust budget accordingly

**Need Help?** Check the comments in the code or refer to the HTML and JavaScript files for detailed explanations!
