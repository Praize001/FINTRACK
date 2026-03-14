let transactions = [];

function showSection(id){
    document.querySelectorAll("section").forEach(s => s.classList.remove("active"));
    document.getElementById(id).classList.add("active");
}

function addTransaction(){
    let desc = document.getElementById("desc").value;
    let amount = Number(document.getElementById("amount").value);
    if(desc === "" || amount === 0){ alert("Enter description & amount"); return; }
    transactions.push(amount);
    let li = document.createElement("li");
    li.textContent = desc + " : ₦" + amount;
    document.getElementById("transactionList").appendChild(li);
    updateBalance();
    updateCharts();
    document.getElementById("desc").value="";
    document.getElementById("amount").value="";
}

function updateBalance(){
    let total = transactions.reduce((a,b)=>a+b,0);
    document.getElementById("balance").textContent = total;
}

function calculateBudget(){
    let income = Number(document.getElementById("income").value);
    let expenses = Number(document.getElementById("expenses").value);
    if(income === 0){ alert("Enter income"); return; }
    let savings = income - expenses;
    let percent = (savings/income)*100;
    let message = "";
    if(percent >= 60){ message="Excellent! You are managing your finances very well."; }
    else if(percent >= 40){ message="Good job! You are on point with your budget."; }
    else if(percent >= 20){ message="You can do better with your savings."; }
    else{ message="Warning: You are lagging behind financially."; }
    document.getElementById("budgetResult").innerText =
        "Savings: ₦"+savings+" — "+message;
}

function checkGoal(){
    let goal = Number(document.getElementById("goal").value);
    let saved = Number(document.getElementById("saved").value);
    if(goal === 0){ alert("Enter savings goal"); return; }
    let progress = (saved/goal)*100;
    let message = "";
    if(progress >= 60){ message="Excellent! You are very close to reaching your savings goal."; }
    else if(progress >= 40){ message="Good progress! You are on track with your savings."; }
    else if(progress >= 20){ message="You can do better. Try increasing your savings."; }
    else{ message="You are lagging behind your savings goal."; }
    document.getElementById("goalResult").innerText =
        "Progress: "+progress.toFixed(1)+"% — "+message;
    updateCharts();
}

// CHARTS
let expenseChart = new Chart(document.getElementById('expenseChart').getContext('2d'), {
    type: 'bar',
    data: { labels: [], datasets: [{ label: 'Expense Amount (₦)', data: [], backgroundColor: 'rgba(30,136,229,0.7)' }] },
    options: { responsive:true, plugins:{ legend:{display:false} } }
});

let savingsChart = new Chart(document.getElementById('savingsChart').getContext('2d'), {
    type: 'doughnut',
    data: { labels: ['Saved','Remaining'], datasets:[{ data:[0,100], backgroundColor:['rgba(30,136,229,0.7)','rgba(200,200,200,0.3)'] }] },
    options:{
        responsive:true,
        plugins:{
            legend:{ position:'bottom' },
            tooltip:{
                callbacks:{
                    label:function(context){
                        let total = context.dataset.data.reduce((a,b)=>a+b,0);
                        let value = context.raw;
                        let percent = ((value/total)*100).toFixed(1);
                        return context.label+": ₦"+value+" ("+percent+"%)";
                    }
                }
            }
        }
    }
});

function updateCharts(){
    expenseChart.data.labels = transactions.map((t,i)=> "Txn "+(i+1));
    expenseChart.data.datasets[0].data = transactions;
    expenseChart.update();

    let saved = Number(document.getElementById("saved").value) || 0;
    let goal = Number(document.getElementById("goal").value) || 100;
    let remaining = Math.max(goal-saved,0);
    savingsChart.data.datasets[0].data = [saved,remaining];
    savingsChart.update();
}