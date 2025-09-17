// Inisialisasi aplikasi
document.addEventListener('DOMContentLoaded', function() {
    initApp();
});

function initApp() {
    // Inisialisasi penyimpanan data
    initStorage();
    
    // Load data ke UI
    loadTransactionsToUI;
    loadTransactionsToUI(); // Pastikan fungsi ini ada
    updateDashboard();
    setupEventListeners();
}

// Fungsi yang hilang - tambahkan ini
function loadTransactionsToUI() {
    const transactionsTable = document.querySelector('#transactions-table tbody');
    if (!transactionsTable) {
        console.error("Transactions table not found");
        return;
    }
    
    transactionsTable.innerHTML = '';
    
    const recentTransactions = document.getElementById('recent-transactions');
    if (!recentTransactions) {
        console.error("Recent transactions element not found");
        return;
    }
    
    recentTransactions.innerHTML = '';
    
    // Urutkan transaksi berdasarkan tanggal (terbaru pertama)
    const sortedTransactions = [...getAllTransactions()].sort((a, b) => new Date(b.date) - new Date(a.date));
    
    // Tampilkan 5 transaksi terbaru di dashboard
    const recentToShow = sortedTransactions.slice(0, 5);
    recentToShow.forEach(transaction => {
        const category = getAllCategories().find(c => c.id === transaction.categoryId);
        const row = document.createElement('tr');
        
        const amountClass = transaction.type === 'income' ? 'text-success' : 'text-danger';
        const amountSign = transaction.type === 'income' ? '+' : '-';
        
        row.innerHTML = `
            <td>${formatDate(transaction.date)}</td>
            <td><span class="badge ${transaction.type === 'income' ? 'bg-success' : 'bg-danger'}">${transaction.type === 'income' ? 'Pemasukan' : 'Pengeluaran'}</span></td>
            <td>${category ? category.name : 'Tidak diketahui'}</td>
            <td>${transaction.description}</td>
            <td class="text-end ${amountClass}">${amountSign} Rp ${formatNumber(transaction.amount)}</td>
        `;
        
        recentTransactions.appendChild(row);
    });
    
    // Tampilkan semua transaksi di halaman transaksi
    sortedTransactions.forEach(transaction => {
        const category = getAllCategories().find(c => c.id === transaction.categoryId);
        const row = document.createElement('tr');
        
        const amountClass = transaction.type === 'income' ? 'text-success' : 'text-danger';
        const amountSign = transaction.type === 'income' ? '+' : '-';
        
        row.innerHTML = `
            <td>${formatDate(transaction.date)}</td>
            <td><span class="badge ${transaction.type === 'income' ? 'bg-success' : 'bg-danger'}">${transaction.type === 'income' ? 'Pemasukan' : 'Pengeluaran'}</span></td>
            <td>${category ? category.name : 'Tidak diketahui'}</td>
            <td>${transaction.description}</td>
            <td class="text-end ${amountClass}">${amountSign} Rp ${formatNumber(transaction.amount)}</td>
            <td class="text-center">
                <button class="btn btn-sm btn-outline-danger delete-transaction" data-id="${transaction.id}">
                    <i class="fas fa-trash"></i>
                </button>
            </td>
        `;
        
        transactionsTable.appendChild(row);
    });
    
    // Tambahkan event listener untuk tombol hapus transaksi
    document.querySelectorAll('.delete-transaction').forEach(button => {
        button.addEventListener('click', function() {
            const transactionId = parseInt(this.dataset.id);
            deleteTransaction(transactionId);
        });
    });
}

// Tambahkan juga fungsi utilitas yang diperlukan
function formatDate(dateString) {
    const date = new Date(dateString);
    return date.toLocaleDateString('id-ID', {
        day: '2-digit',
        month: '2-digit',
        year: 'numeric'
    });
}

function formatNumber(number) {
    return new Intl.NumberFormat('id-ID').format(number);
}

// Fungsi untuk menghapus transaksi
function deleteTransaction(id) {
    if (confirm('Apakah Anda yakin ingin menghapus transaksi ini?')) {
        removeTransaction(id);
        
        // Perbarui UI
        loadTransactionsToUI();
        updateDashboard();
        
        // Tampilkan notifikasi
        alert('Transaksi berhasil dihapus!');
    }
}

// Fungsi untuk menghapus kategori
function deleteCategory(id) {
    // Periksa apakah kategori digunakan dalam transaksi
    if (isCategoryUsed(id)) {
        alert('Tidak dapat menghapus kategori ini karena sudah digunakan dalam transaksi.');
        return;
    }
    
    if (confirm('Apakah Anda yakin ingin menghapus kategori ini?')) {
        removeCategory(id);
        
        // Perbarui UI
        loadCategoriesToUI();
        
        // Tampilkan notifikasi
        alert('Kategori berhasil dihapus!');
    }
}

// ... kode lainnya yang sudah ada ...