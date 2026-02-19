/**
 * Personal Expense Tracker
 * Features: Track income/expenses, categorize transactions, view charts, export data
 * Data Storage: LocalStorage (browser-based)
 * Charts: Chart.js library (CDN)
 */

// ============================================
// DATA MANAGEMENT
// ============================================

// Initialize data from localStorage or create empty array
let transactions = JSON.parse(localStorage.getItem('transactions')) || [];

// Save transactions to localStorage
function saveData() {
    localStorage.setItem('transactions', JSON.stringify(transactions));
}

// ============================================
// DOM ELEMENT REFERENCES
// ============================================

const transactionForm = document.getElementById('transactionForm');
const descriptionInput = document.getElementById('description');
const amountInput = document.getElementById('amount');
const categorySelect = document.getElementById('category');
const typeInputs = document.querySelectorAll('input[name="type"]');
const dateInput = document.getElementById('date');
const transactionTable = document.getElementById('transactionTable');
const filterCategorySelect = document.getElementById('filterCategory');
const filterTypeSelect = document.getElementById('filterType');
const searchInput = document.getElementById('searchDescription');
const clearFiltersBtn = document.getElementById('clearFiltersBtn');
const exportBtn = document.getElementById('exportBtn');
const clearDataBtn = document.getElementById('clearDataBtn');
const monthlySummary = document.getElementById('monthlySummary');

// Chart instances
let expensePieChart = null;
let balanceBarChart = null;

// ============================================
// EVENT LISTENERS
// ============================================

// Set today's date as default
dateInput.valueAsDate = new Date();

// Add transaction form submission
transactionForm.addEventListener('submit', function(e) {
    e.preventDefault();
    
    const description = descriptionInput.value.trim();
    const amount = parseFloat(amountInput.value);
    const category = categorySelect.value;
    const type = document.querySelector('input[name="type"]:checked').value;
    const date = dateInput.value;
    
    // Validation
    if (!description || isNaN(amount) || amount <= 0 || !date) {
        alert('Please fill in all fields correctly');
        return;
    }
    
    // Create transaction object
    const transaction = {
        id: Date.now(),
        description: description,
        amount: amount,
        category: category,
        type: type, // 'income' or 'expense'
        date: date,
        createdAt: new Date().toLocaleString()
    };
    
    // Add to transactions array
    transactions.unshift(transaction);
    saveData();
    
    // Clear form
    transactionForm.reset();
    dateInput.valueAsDate = new Date();
    
    // Update UI
    populateFilterCategories();
    filterTransactions();
    updateDashboard();
    updateCharts();
    updateMonthlySummary();
});

// Filter transactions on input change
filterCategorySelect.addEventListener('change', filterTransactions);
filterTypeSelect.addEventListener('change', filterTransactions);
searchInput.addEventListener('input', filterTransactions);

// Clear filters
clearFiltersBtn.addEventListener('click', function() {
    filterCategorySelect.value = '';
    filterTypeSelect.value = '';
    searchInput.value = '';
    filterTransactions();
});

// Export to CSV
exportBtn.addEventListener('click', function() {
    if (transactions.length === 0) {
        alert('No transactions to export');
        return;
    }
    
    let csv = 'Date,Description,Category,Amount,Type\n';
    
    transactions.forEach(t => {
        csv += `${t.date},"${t.description}","${t.category}",${t.amount},${t.type}\n`;
    });
    
    // Create and download file
    const element = document.createElement('a');
    element.setAttribute('href', 'data:text/csv;charset=utf-8,' + encodeURIComponent(csv));
    element.setAttribute('download', `expense_tracker_${new Date().toISOString().split('T')[0]}.csv`);
    element.style.display = 'none';
    document.body.appendChild(element);
    element.click();
    document.body.removeChild(element);
});

// Clear all data
clearDataBtn.addEventListener('click', function() {
    if (confirm('Are you sure? This will delete all transaction records permanently.')) {
        transactions = [];
        saveData();
        filterTransactions();
        updateDashboard();
        updateCharts();
        updateMonthlySummary();
        alert('All data cleared!');
    }
});

// ============================================
// FILTER AND DISPLAY FUNCTIONS
// ============================================

// Populate category filter options
function populateFilterCategories() {
    const categories = new Set();
    transactions.forEach(t => categories.add(t.category));
    
    const currentValue = filterCategorySelect.value;
    filterCategorySelect.innerHTML = '<option value="">All Categories</option>';
    
    Array.from(categories).sort().forEach(cat => {
        const option = document.createElement('option');
        option.value = cat;
        option.textContent = cat;
        filterCategorySelect.appendChild(option);
    });
    
    filterCategorySelect.value = currentValue;
}

// Filter transactions based on selected filters
function filterTransactions() {
    const category = filterCategorySelect.value;
    const type = filterTypeSelect.value;
    const search = searchInput.value.toLowerCase();
    
    const filtered = transactions.filter(t => {
        const categoryMatch = !category || t.category === category;
        const typeMatch = !type || t.type === type;
        const searchMatch = !search || t.description.toLowerCase().includes(search);
        
        return categoryMatch && typeMatch && searchMatch;
    });
    
    renderTransactionTable(filtered);
}

// Render transaction table
function renderTransactionTable(filtered = transactions) {
    if (filtered.length === 0) {
        transactionTable.innerHTML = '<tr><td colspan="6" class="text-center text-gray-500 py-8">No transactions found</td></tr>';
        return;
    }
    
    let html = '';
    filtered.forEach(t => {
        const isIncome = t.type === 'income';
        const amountClass = isIncome ? 'text-green-600' : 'text-red-600';
        const typeTag = isIncome ? '<span class="bg-green-100 text-green-800 px-3 py-1 rounded-full text-sm font-semibold">Income</span>' 
                                  : '<span class="bg-red-100 text-red-800 px-3 py-1 rounded-full text-sm font-semibold">Expense</span>';
        
        html += `
            <tr class="border-b hover:bg-gray-50 transition">
                <td class="px-4 py-3 text-gray-700">${new Date(t.date).toLocaleDateString()}</td>
                <td class="px-4 py-3 text-gray-700 font-semibold">${t.description}</td>
                <td class="px-4 py-3 text-gray-600">${t.category}</td>
                <td class="px-4 py-3 text-right font-bold ${amountClass}">$${t.amount.toFixed(2)}</td>
                <td class="px-4 py-3 text-center">${typeTag}</td>
                <td class="px-4 py-3 text-center">
                    <button onclick="deleteTransaction(${t.id})" class="bg-red-500 text-white px-3 py-1 rounded hover:bg-red-600 transition text-sm">Delete</button>
                </td>
            </tr>
        `;
    });
    
    transactionTable.innerHTML = html;
}

// ============================================
// DASHBOARD AND CHART FUNCTIONS
// ============================================

// Update dashboard summary cards
function updateDashboard() {
    const income = transactions
        .filter(t => t.type === 'income')
        .reduce((sum, t) => sum + t.amount, 0);
    
    const expenses = transactions
        .filter(t => t.type === 'expense')
        .reduce((sum, t) => sum + t.amount, 0);
    
    const balance = income - expenses;
    
    document.getElementById('totalIncome').textContent = '$' + income.toFixed(2);
    document.getElementById('totalExpenses').textContent = '$' + expenses.toFixed(2);
    document.getElementById('netBalance').textContent = '$' + balance.toFixed(2);
    
    // Color code balance based on positive/negative
    const balanceElement = document.getElementById('netBalance');
    if (balance < 0) {
        balanceElement.classList.remove('text-blue-600');
        balanceElement.classList.add('text-red-600');
    } else {
        balanceElement.classList.remove('text-red-600');
        balanceElement.classList.add('text-blue-600');
    }
}

// Update charts
function updateCharts() {
    updateExpensePieChart();
    updateBalanceBarChart();
}

// Expense pie chart (breakdown by category for expenses only)
function updateExpensePieChart() {
    const expenses = transactions.filter(t => t.type === 'expense');
    
    if (expenses.length === 0) {
        const ctx = document.getElementById('expensePieChart');
        ctx.innerHTML = '<p class="text-center text-gray-500 py-8">No expense data yet</p>';
        return;
    }
    
    const categoryTotals = {};
    expenses.forEach(t => {
        categoryTotals[t.category] = (categoryTotals[t.category] || 0) + t.amount;
    });
    
    const ctx = document.getElementById('expensePieChart').getContext('2d');
    
    // Destroy previous chart if it exists
    if (expensePieChart) {
        expensePieChart.destroy();
    }
    
    const colors = ['#EF4444', '#F97316', '#EAB308', '#84CC16', '#22C55E', '#10B981', '#14B8A6', '#06B6D4'];
    
    expensePieChart = new Chart(ctx, {
        type: 'doughnut',
        data: {
            labels: Object.keys(categoryTotals),
            datasets: [{
                data: Object.values(categoryTotals),
                backgroundColor: colors.slice(0, Object.keys(categoryTotals).length),
                borderColor: '#fff',
                borderWidth: 2
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: true,
            plugins: {
                legend: {
                    position: 'bottom'
                }
            }
        }
    });
}

// Income vs Expense bar chart by month
function updateBalanceBarChart() {
    const monthlyData = {};
    
    transactions.forEach(t => {
        const [year, month] = t.date.split('-');
        const monthKey = `${year}-${month}`;
        
        if (!monthlyData[monthKey]) {
            monthlyData[monthKey] = { income: 0, expense: 0 };
        }
        
        if (t.type === 'income') {
            monthlyData[monthKey].income += t.amount;
        } else {
            monthlyData[monthKey].expense += t.amount;
        }
    });
    
    const months = Object.keys(monthlyData).sort();
    
    if (months.length === 0) {
        const ctx = document.getElementById('balanceBarChart');
        ctx.innerHTML = '<p class="text-center text-gray-500 py-8">No data yet</p>';
        return;
    }
    
    const incomeData = months.map(m => monthlyData[m].income);
    const expenseData = months.map(m => monthlyData[m].expense);
    
    const ctx = document.getElementById('balanceBarChart').getContext('2d');
    
    // Destroy previous chart if it exists
    if (balanceBarChart) {
        balanceBarChart.destroy();
    }
    
    balanceBarChart = new Chart(ctx, {
        type: 'bar',
        data: {
            labels: months.map(m => {
                const [year, month] = m.split('-');
                return new Date(year, month - 1).toLocaleDateString('en-US', { month: 'short', year: 'numeric' });
            }),
            datasets: [
                {
                    label: 'Income',
                    data: incomeData,
                    backgroundColor: '#10B981'
                },
                {
                    label: 'Expense',
                    data: expenseData,
                    backgroundColor: '#EF4444'
                }
            ]
        },
        options: {
            responsive: true,
            maintainAspectRatio: true,
            scales: {
                y: {
                    beginAtZero: true
                }
            }
        }
    });
}

// Update monthly summary table
function updateMonthlySummary() {
    const monthlyData = {};
    
    transactions.forEach(t => {
        const [year, month] = t.date.split('-');
        const monthKey = `${year}-${month}`;
        
        if (!monthlyData[monthKey]) {
            monthlyData[monthKey] = { income: 0, expense: 0 };
        }
        
        if (t.type === 'income') {
            monthlyData[monthKey].income += t.amount;
        } else {
            monthlyData[monthKey].expense += t.amount;
        }
    });
    
    const months = Object.keys(monthlyData).sort();
    
    if (months.length === 0) {
        monthlySummary.innerHTML = '<tr><td colspan="4" class="text-center text-gray-500 py-8">No data available</td></tr>';
        return;
    }
    
    let html = '';
    months.forEach(monthKey => {
        const [year, month] = monthKey.split('-');
        const date = new Date(year, month - 1);
        const monthName = date.toLocaleDateString('en-US', { month: 'long', year: 'numeric' });
        const income = monthlyData[monthKey].income;
        const expense = monthlyData[monthKey].expense;
        const net = income - expense;
        
        const netColor = net >= 0 ? 'text-green-600' : 'text-red-600';
        
        html += `
            <tr class="border-b hover:bg-gray-50 transition">
                <td class="px-4 py-3 font-semibold text-gray-700">${monthName}</td>
                <td class="px-4 py-3 text-right font-bold text-green-600">$${income.toFixed(2)}</td>
                <td class="px-4 py-3 text-right font-bold text-red-600">$${expense.toFixed(2)}</td>
                <td class="px-4 py-3 text-right font-bold ${netColor}">$${net.toFixed(2)}</td>
            </tr>
        `;
    });
    
    monthlySummary.innerHTML = html;
}

// ============================================
// UTILITY FUNCTIONS
// ============================================

// Delete a transaction
function deleteTransaction(transactionId) {
    if (confirm('Delete this transaction?')) {
        transactions = transactions.filter(t => t.id !== transactionId);
        saveData();
        populateFilterCategories();
        filterTransactions();
        updateDashboard();
        updateCharts();
        updateMonthlySummary();
    }
}

// ============================================
// INITIALIZATION
// ============================================

// Initialize the page
function init() {
    populateFilterCategories();
    filterTransactions();
    updateDashboard();
    updateCharts();
    updateMonthlySummary();
}

// Run on page load
document.addEventListener('DOMContentLoaded', init);
