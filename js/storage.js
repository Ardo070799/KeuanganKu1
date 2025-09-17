// Data untuk aplikasi
let transactions = [];
let categories = [];

// Inisialisasi data
function initStorage() {
    // Load data dari localStorage
    transactions = JSON.parse(localStorage.getItem('transactions')) || [];
    categories = JSON.parse(localStorage.getItem('categories')) || [];
    
    
    if (categories.length === 0) {
        categories = [
            { id: 1, name: 'Gaji', type: 'income', description: 'Pendapatan dari gaji bulanan' },
            { id: 2, name: 'Uang Masuk Harian', type: 'income', description: 'Pendapatan harian' },
            { id: 3, name: 'Bonus/Fee', type: 'income', description: 'Bonus atau fee dari pekerjaan' },
            { id: 4, name: 'Nabung', type: 'expense', description: 'Tabungan atau investasi' },
            { id: 5, name: 'Kewajiban Bulanan', type: 'expense', description: 'Pembayaran bulanan rutin' },
            { id: 6, name: 'PayLater Shopee', type: 'expense', description: 'Pembayaran Shopee PayLater' },
            { id: 7, name: 'Kredivo', type: 'expense', description: 'Pembayaran Kredivo' },
            { id: 8, name: 'Akulaku', type: 'expense', description: 'Pembayaran Akulaku' },
            { id: 9, name: 'Tambah Pos', type: 'expense', description: 'Penambahan pos pengeluaran' }
        ];
        localStorage.setItem('categories', JSON.stringify(categories));
    }
    
    if (transactions.length === 0) {
        const sampleTransactions = [
            { id: 1, type: 'income', categoryId: 1, amount: 5000000, description: 'Gaji bulan Januari', date: '2023-06-01' },
            { id: 2, type: 'income', categoryId: 3, amount: 500000, description: 'Bonus proyek', date: '2023-06-05' },
            { id: 3, type: 'expense', categoryId: 5, amount: 1500000, description: 'Bayar listrik, air, internet', date: '2023-06-07' },
            { id: 4, type: 'expense', categoryId: 4, amount: 1000000, description: 'Tabungan investasi', date: '2023-06-10' },
            { id: 5, type: 'expense', categoryId: 6, amount: 500000, description: 'Bayar Shopee PayLater', date: '2023-06-15' }
        ];
        transactions = sampleTransactions;
        localStorage.setItem('transactions', JSON.stringify(sampleTransactions));
    }
}

// Fungsi untuk mendapatkan semua transaksi
function getAllTransactions() {
    return transactions;
}

// Fungsi untuk mendapatkan semua kategori
function getAllCategories() {
    return categories;
}

// Fungsi untuk menambah transaksi baru
function addNewTransaction(transaction) {
    // Buat ID unik untuk transaksi baru
    const newId = transactions.length > 0 ? Math.max(...transactions.map(t => t.id)) + 1 : 1;
    
    // Tambahkan transaksi baru
    const newTransaction = {
        id: newId,
        ...transaction
    };
    
    transactions.push(newTransaction);
    localStorage.setItem('transactions', JSON.stringify(transactions));
    
    return newTransaction;
}

// Fungsi untuk menghapus transaksi
function removeTransaction(id) {
    transactions = transactions.filter(transaction => transaction.id !== id);
    localStorage.setItem('transactions', JSON.stringify(transactions));
    return true;
}

// Fungsi untuk menambah kategori baru
function addNewCategory(category) {
    // Buat ID unik untuk kategori baru
    const newId = categories.length > 0 ? Math.max(...categories.map(c => c.id)) + 1 : 1;
    
    // Tambahkan kategori baru
    const newCategory = {
        id: newId,
        ...category
    };
    
    categories.push(newCategory);
    localStorage.setItem('categories', JSON.stringify(categories));
    
    return newCategory;
}

// Fungsi untuk menghapus kategori
function removeCategory(id) {
    categories = categories.filter(category => category.id !== id);
    localStorage.setItem('categories', JSON.stringify(categories));
    return true;
}

// Fungsi untuk memeriksa apakah kategori digunakan dalam transaksi
function isCategoryUsed(categoryId) {
    return transactions.some(transaction => transaction.categoryId === categoryId);
}

// Fungsi untuk mendapatkan transaksi berdasarkan filter
function getFilteredTransactions(filters = {}) {
    let filteredTransactions = [...transactions];
    
    // Terapkan filter jenis transaksi
    if (filters.type) {
        filteredTransactions = filteredTransactions.filter(t => t.type === filters.type);
    }
    
    // Terapkan filter kategori
    if (filters.categoryId) {
        filteredTransactions = filteredTransactions.filter(t => t.categoryId === filters.categoryId);
    }
    
    // Terapkan filter tanggal
    if (filters.startDate) {
        filteredTransactions = filteredTransactions.filter(t => t.date >= filters.startDate);
    }
    
    if (filters.endDate) {
        filteredTransactions = filteredTransactions.filter(t => t.date <= filters.endDate);
    }
    
    // Urutkan berdasarkan tanggal (terbaru pertama)
    return filteredTransactions.sort((a, b) => new Date(b.date) - new Date(a.date));
}

// Fungsi untuk mendapatkan ringkasan keuangan
function getFinancialSummary(month, year) {
    const currentDate = new Date();
    const targetMonth = month !== undefined ? month : currentDate.getMonth();
    const targetYear = year !== undefined ? year : currentDate.getFullYear();
    
    const monthlyTransactions = transactions.filter(transaction => {
        const transactionDate = new Date(transaction.date);
        return transactionDate.getMonth() === targetMonth && 
               transactionDate.getFullYear() === targetYear;
    });
    
    const totalIncome = monthlyTransactions
        .filter(t => t.type === 'income')
        .reduce((sum, transaction) => sum + transaction.amount, 0);
        
    const totalExpense = monthlyTransactions
        .filter(t => t.type === 'expense')
        .reduce((sum, transaction) => sum + transaction.amount, 0);
        
    const totalBalance = totalIncome - totalExpense;
    
    return {
        totalIncome,
        totalExpense,
        totalBalance
    };
}