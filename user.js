// Global variables
let currentUser = null;
let userData = {
    balance: 0,
    todayInterest: 0,
    yesterdayInterest: 0,
    totalInvested: 0,
    totalEarnings: 0,
    activeInvestments: 0,
    monthlyReturn: 0,
    username: '',
    firstName: '',
    lastName: '',
    email: '',
    transactions: []
};

const interestHistory = [
    { day: 'Mon', amount: 0 },
    { day: 'Tue', amount: 0 },
    { day: 'Wed', amount: 0 },
    { day: 'Thu', amount: 0 },
    { day: 'Fri', amount: 0 },
    { day: 'Sat', amount: 0 },
    { day: 'Sun', amount: 0 }
];

// Initialize dashboard
function initDashboard() {
    loadUserData(); // Load data from local storage
    updateBalance();
    createInterestChart();
    setupFormHandlers();
    updateAllStats();
    updateUserDisplay();
    renderTransactions(); // Render transactions on load
}

// Load user data from local storage
function loadUserData() {
    if (typeof(Storage) !== "undefined") {
        const savedData = localStorage.getItem('userData');
        if (savedData) {
            const parsedData = JSON.parse(savedData);
            userData = {...userData, ...parsedData};
        }
    }
}

// Save user data to local storage
function saveUserData() {
    if (typeof(Storage) !== "undefined") {
        localStorage.setItem('userData', JSON.stringify(userData));
    }
}

// Update user display information
function updateUserDisplay() {
    const usernameElements = document.querySelectorAll('.username, #username, [data-username]');
    usernameElements.forEach(element => {
        element.textContent = userData.username || 'User';
    });
    
    const fullNameElements = document.querySelectorAll('.fullname, #fullname, [data-fullname]');
    const fullName = `${userData.firstName} ${userData.lastName}`.trim();
    fullNameElements.forEach(element => {
        element.textContent = fullName || userData.username || 'User';
    });
    
    const emailElements = document.querySelectorAll('.user-email, #userEmail, [data-email]');
    emailElements.forEach(element => {
        element.textContent = userData.email || '';
    });
}

// Update balance display
function updateBalance() {
    const balanceElement = document.getElementById('balance');
    const interestElement = document.getElementById('todayInterest');
    
    if (balanceElement) {
        balanceElement.textContent = '$' + userData.balance.toFixed(2);
    }
    if (interestElement) {
        interestElement.textContent = '$' + userData.todayInterest.toFixed(2);
    }
}

// Update all stats on the dashboard
function updateAllStats() {
    const elements = {
        'totalInvested': userData.totalInvested,
        'totalEarnings': userData.totalEarnings,
        'activeInvestments': userData.activeInvestments,
        'monthlyReturn': userData.monthlyReturn
    };
    
    Object.entries(elements).forEach(([id, value]) => {
        const element = document.getElementById(id);
        if (element) {
            element.textContent = id === 'activeInvestments' ? value.toString() : '$' + value.toFixed(2);
        }
    });
}

// Create interest chart
function createInterestChart() {
    const chartContainer = document.getElementById('interestChart');
    if (!chartContainer) return;

    chartContainer.innerHTML = '';
    const maxValue = Math.max(...interestHistory.map(item => item.amount), 1);
    
    interestHistory.forEach((item, index) => {
        const bar = document.createElement('div');
        bar.className = 'chart-bar';
        bar.style.left = `${(index / (interestHistory.length - 1)) * 90 + 5}%`;
        bar.style.width = '10%';
        bar.style.height = `${(item.amount / maxValue) * 150}px`;

        const label = document.createElement('div');
        label.className = 'chart-label';
        label.textContent = item.day;

        const value = document.createElement('div');
        value.className = 'chart-value';
        value.textContent = `$${item.amount.toFixed(0)}`;

        bar.appendChild(label);
        bar.appendChild(value);
        chartContainer.appendChild(bar);
    });
}

// Show payment form
function showPaymentForm(type) {
    const form = document.getElementById('paymentForm');
    const title = document.getElementById('formTitle');
    const investmentPlanGroup = document.getElementById('investmentPlanGroup');

    if (!form || !title) return;

    title.textContent = type === 'deposit' ? 'Deposit Funds' : 'Withdraw Funds';
    
    investmentPlanGroup.style.display = type === 'deposit' ? 'block' : 'none';
    form.style.display = 'block';
    form.scrollIntoView({ behavior: 'smooth' });
}

// Select investment plan
function selectPlan(element) {
    document.querySelectorAll('.plan-option').forEach(option => {
        option.classList.remove('selected');
    });

    element.classList.add('selected');

    const selectedPlanInput = document.getElementById('selectedPlan');
    if (selectedPlanInput) {
        selectedPlanInput.value = element.dataset.plan;
    }

    const amountInput = document.getElementById('amount');
    if (amountInput) {
        amountInput.min = element.dataset.min;
        amountInput.placeholder = `Minimum: $${parseInt(element.dataset.min).toLocaleString()}`;
    }
}

// Toggle crypto wallets based on selection
function toggleCryptoWallets() {
    const paymentMethod = document.getElementById('paymentMethod');
    const cryptoWallets = document.getElementById('cryptoWallets');

    if (!paymentMethod || !cryptoWallets) return;

    const paymentMethodValue = paymentMethod.value;
    
    if (paymentMethodValue) {
        cryptoWallets.style.display = 'block';
        document.querySelectorAll('.crypto-option').forEach(option => {
            option.style.display = 'none';
        });
        const selectedWallet = document.getElementById(`${paymentMethodValue}-wallet`);
        if (selectedWallet) {
            selectedWallet.style.display = 'block';
        }
    } else {
        cryptoWallets.style.display = 'none';
    }
}

// Display selected file name
function displayFileName(input) {
    const fileNameElement = document.getElementById('fileName');
    if (fileNameElement) {
        fileNameElement.textContent = input.files.length > 0 ? input.files[0].name : '';
    }
}

// Copy to clipboard function
function copyToClipboard(text) {
    navigator.clipboard.writeText(text).then(() => {
        showNotification('Address copied to clipboard!', 'success');
    }).catch(err => {
        showNotification('Failed to copy address', 'error');
        console.error('Failed to copy: ', err);
    });
}

// Setup form handlers
function setupFormHandlers() {
    const form = document.getElementById('transactionForm');
    if (!form) return;

    form.addEventListener('submit', function(e) {
        e.preventDefault();
        processTransaction();
    });
}

// Process transaction
function processTransaction() {
    const amount = parseFloat(document.getElementById('amount').value);
    const paymentMethod = document.getElementById('paymentMethod').value;
    const selectedPlan = document.getElementById('selectedPlan').value;
    const screenshot = document.getElementById('screenshotUpload').files[0];
    const transactionHash = document.getElementById('transactionHash').value;

    if (!amount || !paymentMethod) {
        showNotification('Please fill in all required fields', 'error');
        return;
    }

    const isDeposit = document.getElementById('formTitle').textContent === 'Deposit Funds';

    if (isDeposit) {
        if (!selectedPlan) {
            showNotification('Please select an investment plan', 'error');
            return;
        }
        
        const selectedPlanElement = document.querySelector('.plan-option.selected');
        if (selectedPlanElement) {
            const minAmount = parseFloat(selectedPlanElement.dataset.min);
            if (amount < minAmount) {
                showNotification(`Amount must be at least $${minAmount.toLocaleString()} for the selected plan`, 'error');
                return;
            }
        }

        if (!screenshot) {
            showNotification('Please upload a screenshot of your transaction', 'error');
            return;
        }
    } else {
        if (amount > userData.balance) {
            showNotification('Insufficient balance for withdrawal', 'error');
            return;
        }
    }

    showNotification('Processing transaction...', 'info');

    // Create transaction record
    const transaction = {
        id: Date.now(),
        type: isDeposit ? 'deposit' : 'withdrawal',
        amount: amount,
        date: new Date().toISOString(),
        status: 'completed',
        paymentMethod: paymentMethod,
        plan: isDeposit ? selectedPlan : null,
        transactionHash: transactionHash || null
    };

    if (isDeposit) {
        userData.balance += amount;
        userData.totalInvested += amount;
        userData.activeInvestments += 1;
    } else {
        userData.balance -= amount;
    }

    // Add transaction to history
    userData.transactions.unshift(transaction);
    
    // Save to local storage
    saveUserData();
    
    // Update UI
    document.getElementById('transactionForm').reset();
    document.getElementById('paymentForm').style.display = 'none';
    document.getElementById('cryptoWallets').style.display = 'none';
    const fileNameElement = document.getElementById('fileName');
    if (fileNameElement) {
        fileNameElement.textContent = '';
    }
    document.querySelectorAll('.plan-option').forEach(option => {
        option.classList.remove('selected');
    });
    
    updateBalance();
    updateAllStats();
    renderTransactions();
    
    showNotification('Transaction completed successfully!', 'success');
}

// Render transactions in the UI
function renderTransactions(filter = 'all') {
    const transactionList = document.getElementById('transactionList');
    const emptyTransactions = document.getElementById('emptyTransactions');
    
    if (!transactionList || !emptyTransactions) return;
    
    // Filter transactions
    let filteredTransactions = userData.transactions;
    if (filter !== 'all') {
        filteredTransactions = userData.transactions.filter(t => 
            filter === 'pending' ? t.status === 'pending' : t.type === filter
        );
    }
    
    if (filteredTransactions.length === 0) {
        emptyTransactions.style.display = 'flex';
        transactionList.innerHTML = '';
        return;
    }
    
    emptyTransactions.style.display = 'none';
    transactionList.innerHTML = '';
    
    filteredTransactions.forEach(transaction => {
        const transactionElement = document.createElement('div');
        transactionElement.className = `transaction-item ${transaction.type} ${transaction.status}`;
        
        const typeIcon = transaction.type === 'deposit' ? 
            '<svg fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 6v6m0 0v6m0-6h6m-6 0H6"></path></svg>' :
            '<svg fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M20 12H4"></path></svg>';
        
        const statusClass = transaction.status === 'pending' ? 'pending' : 'completed';
        const statusText = transaction.status === 'pending' ? 'Pending' : 'Completed';
        
        transactionElement.innerHTML = `
            <div class="transaction-icon">${typeIcon}</div>
            <div class="transaction-details">
                <div class="transaction-type">${transaction.type === 'deposit' ? 'Deposit' : 'Withdrawal'}</div>
                <div class="transaction-date">${new Date(transaction.date).toLocaleString()}</div>
            </div>
            <div class="transaction-amount ${transaction.type}">${transaction.type === 'deposit' ? '+' : '-'}$${transaction.amount.toFixed(2)}</div>
            <div class="transaction-status ${statusClass}">${statusText}</div>
        `;
        
        transactionList.appendChild(transactionElement);
    });
}

// Filter transactions
function filterTransactions(type) {
    // Update active tab
    document.querySelectorAll('.filter-tab').forEach(tab => {
        tab.classList.remove('active');
    });
    document.querySelector(`.filter-tab[onclick="filterTransactions('${type}')"]`).classList.add('active');
    
    // Render filtered transactions
    renderTransactions(type);
}

// Show notification
function showNotification(message, type) {
    const notification = document.createElement('div');
    notification.className = `notification ${type}`;
    notification.textContent = message;
    notification.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        padding: 15px 20px;
        border-radius: 5px;
        color: white;
        font-weight: bold;
        z-index: 1000;
        transform: translateX(100%);
        transition: transform 0.3s ease;
        ${type === 'success' ? 'background-color: #4CAF50;' : 
          type === 'error' ? 'background-color: #f44336;' : 'background-color: #2196F3;'}
    `;
    
    document.body.appendChild(notification);
    
    setTimeout(() => {
        notification.style.transform = 'translateX(0)';
    }, 100);
    
    setTimeout(() => {
        notification.style.transform = 'translateX(100%)';
        setTimeout(() => {
            if (document.body.contains(notification)) {
                document.body.removeChild(notification);
            }
        }, 300);
    }, 3000);
}

// Handle logout
function handleLogout() {
    if (confirm('Are you sure you want to log out?')) {
        showNotification('Logging out...', 'info');
        currentUser = null;
        setTimeout(() => {
            window.location.href = 'log.html';
        }, 1000);
    }
}

// Initialize on page load
document.addEventListener('DOMContentLoaded', function() {
    console.log('Dashboard script loaded');
    setupLogoutHandlers();
    initDashboard();
});

// Setup logout handlers
function setupLogoutHandlers() {
    const logoutSelectors = [
        '.logout-btn', 
        '#logout', 
        '[data-logout]', 
        '.logout-link',
        '.sign-out',
        '.logout'
    ];
    
    logoutSelectors.forEach(selector => {
        const elements = document.querySelectorAll(selector);
        elements.forEach(element => {
            element.addEventListener('click', function(e) {
                e.preventDefault();
                handleLogout();
            });
        });
    });
}

// Add global logout function to window
window.logOut = handleLogout;
// Add to your global variables
let lastLoginTime = localStorage.getItem('lastLogin') || new Date().toISOString();

// Add this function to update the existing profile elements
function updateProfileElements() {
    // Get user initials
    const initials = (userData.firstName && userData.lastName) 
        ? `${userData.firstName.charAt(0)}${userData.lastName.charAt(0)}`.toUpperCase()
        : 'US';

    // Format last login time
    const lastLoginDate = new Date(lastLoginTime);
    const isToday = new Date().toDateString() === lastLoginDate.toDateString();
    const timeString = lastLoginDate.toLocaleTimeString('en-US', { 
        hour: '2-digit', 
        minute: '2-digit' 
    });
    const lastLoginText = isToday 
        ? `Today, ${timeString}` 
        : lastLoginDate.toLocaleDateString('en-US', { 
            weekday: 'long', 
            month: 'short', 
            day: 'numeric',
            hour: '2-digit',
            minute: '2-digit'
          });

    // Update the existing elements
    const welcomeMessage = document.getElementById('welcomeMessage');
    const lastLoginElement = document.getElementById('lastLogin');
    const userAvatar = document.getElementById('userAvatar');

    if (welcomeMessage) {
        welcomeMessage.textContent = `Welcome back, ${userData.firstName || userData.username || 'User'}!`;
    }
    
    if (lastLoginElement) {
        lastLoginElement.textContent = `Last login: ${lastLoginText}`;
    }
    
    if (userAvatar) {
        userAvatar.textContent = initials;
    }

    // Update last login time
    lastLoginTime = new Date().toISOString();
    localStorage.setItem('lastLogin', lastLoginTime);
}

// Modify your initDashboard function
function initDashboard() {
    loadUserData();
    updateBalance();
    createInterestChart();
    setupFormHandlers();
    updateAllStats();
    updateUserDisplay();
    renderTransactions();
    updateProfileElements(); // Add this line
}

// Update your updateUserDisplay function
function updateUserDisplay() {
    const usernameElements = document.querySelectorAll('.username, #username, [data-username]');
    usernameElements.forEach(element => {
        element.textContent = userData.username || 'User';
    });
    
    const fullNameElements = document.querySelectorAll('.fullname, #fullname, [data-fullname]');
    const fullName = `${userData.firstName} ${userData.lastName}`.trim();
    fullNameElements.forEach(element => {
        element.textContent = fullName || userData.username || 'User';
    });
    
    const emailElements = document.querySelectorAll('.user-email, #userEmail, [data-email]');
    emailElements.forEach(element => {
        element.textContent = userData.email || '';
    });
    
    // Update profile elements
    updateProfileElements();
}