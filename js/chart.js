// Fungsi untuk memperbarui chart cashflow
function updateCashflowChart() {
    const cashflowCanvas = document.getElementById('cashflowChart');
    if (!cashflowCanvas) {
        console.error("Cashflow chart canvas not found");
        return;
    }
    
    const cashflowCtx = cashflowCanvas.getContext('2d');
    const monthlyData = getMonthlyData();
    
    // Hancurkan chart lama jika ada
    if (cashflowChart) {
        cashflowChart.destroy();
    }
    
    // Buat chart baru
    cashflowChart = new Chart(cashflowCtx, {
        // ... konfigurasi chart ...
    });
}

// Fungsi untuk memperbarui chart rasio pengeluaran
function updateExpenseRatioChart() {
    const expenseRatioCanvas = document.getElementById('expenseRatioChart');
    if (!expenseRatioCanvas) {
        console.error("Expense ratio chart canvas not found");
        return;
    }
    
    const expenseRatioCtx = expenseRatioCanvas.getContext('2d');
    const expenseByCategory = getExpenseByCategory();
    
    // Hancurkan chart lama jika ada
    if (expenseRatioChart) {
        expenseRatioChart.destroy();
    }
    
    // Buat chart baru
    expenseRatioChart = new Chart(expenseRatioCtx, {
        // ... konfigurasi chart ...
    });
}