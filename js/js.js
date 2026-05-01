
const STORAGE_KEY = "transactions_data";


function loadTransactions() {
    const data = localStorage.getItem(STORAGE_KEY);
    return data ? JSON.parse(data) : [];
}


function saveTransactions(data) {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
}

let transactions = loadTransactions();

const ctx = document.getElementById('chart').getContext('2d');

let chart = new Chart(ctx, {
    type: 'pie',
    data: {
        labels: ["Food", "Transport", "Fun"],
        datasets: [{
            data: [0, 0, 0],
            backgroundColor: ["#2ecc71", "#3498db", "#e67e22"]
        }]
    }
});


function updateUI() {
    const list = document.getElementById("transactions");
    list.innerHTML = "";

    let balance = 0;
    let categoryTotals = {
        Food: 0,
        Transport: 0,
        Fun: 0
    };

    transactions.forEach((t, index) => {
        balance += t.amount;

        if (t.amount < 0) {
            categoryTotals[t.category] += Math.abs(t.amount);
        }

        const div = document.createElement("div");
        div.className = "transaction";
        div.innerHTML = `
    <div>
        <b>${t.name}</b><br>
            <small>${t.category}</small>
    </div>
    <div>
        $${Math.abs(t.amount).toFixed(2)}
        <button class="delete" onclick="deleteTransaction(${index})">Delete</button>
    </div>
    `;
        list.appendChild(div);
    });

    document.getElementById("balance").innerText = "$" + balance.toFixed(2);


    chart.data.datasets[0].data = [
        categoryTotals.Food,
        categoryTotals.Transport,
        categoryTotals.Fun
    ];
    chart.update();
}


function addTransaction() {
    const name = document.getElementById("name").value.trim();
    const amount = parseFloat(document.getElementById("amount").value);
    const category = document.getElementById("category").value;

    if (!name || isNaN(amount)) {
        alert("Isi data dengan benar");
        return;
    }

    transactions.push({
        id: Date.now(),
        name,
        amount: -Math.abs(amount),
        category,
        date: new Date().toISOString()
    });

    saveTransactions(transactions);
    updateUI();

    document.getElementById("name").value = "";
    document.getElementById("amount").value = "";
}


function deleteTransaction(index) {
    transactions.splice(index, 1);
    saveTransactions(transactions);
    updateUI();
}


function resetData() {
    if (confirm("Hapus semua data?")) {
        transactions = [];
        saveTransactions(transactions);
        updateUI();
    }
}


updateUI();
