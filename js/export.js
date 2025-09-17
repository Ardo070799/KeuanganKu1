// Fungsi untuk mengekspor semua transaksi ke Excel
function exportAllTransactionsToExcel() {
    // Siapkan data untuk diekspor
    const data = getAllTransactions().map(transaction => {
        const category = getAllCategories().find(c => c.id === transaction.categoryId);
        return {
            Tanggal: formatDate(transaction.date),
            Jenis: transaction.type === 'income' ? 'Pemasukan' : 'Pengeluaran',
            Kategori: category ? category.name : 'Tidak diketahui',
            Keterangan: transaction.description,
            Jumlah: transaction.type === 'income' ? transaction.amount : -transaction.amount
        };
    });
    
    // Buat worksheet
    const ws = XLSX.utils.json_to_sheet(data);
    
    // Buat workbook
    const wb = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(wb, ws, 'Transaksi');
    
    // Ekspor ke file Excel
    XLSX.writeFile(wb, 'laporan-keuangan.xlsx');
}

// Fungsi untuk mengekspor laporan berdasarkan filter
function exportReportToExcel() {
    // Implementasi ekspor laporan berdasarkan filter yang dipilih
    alert('Fitur ekspor laporan akan diimplementasikan di sini.');
}

// Fungsi untuk mengekspor data backup (transaksi + kategori)
function exportBackupData() {
    const backupData = {
        transactions: getAllTransactions(),
        categories: getAllCategories(),
        exportedAt: new Date().toISOString()
    };
    
    const dataStr = JSON.stringify(backupData, null, 2);
    const dataUri = 'data:application/json;charset=utf-8,'+ encodeURIComponent(dataStr);
    
    const exportFileDefaultName = `backup-keuangan-${formatDate(new Date().toISOString())}.json`;
    
    const linkElement = document.createElement('a');
    linkElement.setAttribute('href', dataUri);
    linkElement.setAttribute('download', exportFileDefaultName);
    linkElement.click();
}

// Fungsi untuk mengimpor data backup
function importBackupData(file) {
    const reader = new FileReader();
    
    reader.onload = function(e) {
        try {
            const backupData = JSON.parse(e.target.result);
            
            if (backupData.transactions && backupData.categories) {
                // Simpan data yang diimpor
                localStorage.setItem('transactions', JSON.stringify(backupData.transactions));
                localStorage.setItem('categories', JSON.stringify(backupData.categories));
                
                // Reload aplikasi
                alert('Data berhasil diimpor! Aplikasi akan dimuat ulang.');
                location.reload();
            } else {
                alert('File backup tidak valid.');
            }
        } catch (error) {
            alert('Terjadi kesalahan saat mengimpor data: ' + error.message);
        }
    };
    
    reader.readAsText(file);
}