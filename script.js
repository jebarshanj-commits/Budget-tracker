



window.onload = function () {

    budget = JSON.parse(localStorage.getItem("budgetData")) || [];

    budget.forEach(item => {
        addFood(item);
    })

}

var description = document.getElementById('description')
const amount = document.getElementById('amount')
var categories = document.getElementById('categories')
var total = document.getElementById('total')
var table = document.getElementById('foodregister')
var totalamount = 0;

var button = document.getElementById('addbutton');

var budget = [];



button.addEventListener('click', () => {

    let data = {
        description: description.value,
        amount: amount.value,
        category: categories.value
    }
    budget.push(data);

    console.log(budget);
    addFood(data);


});

function addFood(item) {


    var row = document.createElement('tr')


    row.innerHTML = `
                     <td>${item.description}</td>
                     <td>${item.amount}</td>
                     <td>${item.category}</td>
                      <td>
                         <button style="background-color: red; color: white;" onclick = "deleteFood(event)">Delete
                         </button>
                     </td>`;


    table.insertBefore(row, table.querySelector("tfoot"));

    totalamount = totalamount + Number(item.amount);
    total.value = totalamount;
    localStorage.setItem("budgetData", JSON.stringify(budget));

}


function checkExpense() {

    var amount = document.getElementById("amount");
    var categories = document.getElementById("categories");


    categories.style.backgroundColor = "";

    if (categories.value == "Entertainment" && Number(amount.value) > 1000) {
        categories.style.backgroundColor = "red";
    }
}

function deleteFood(event) {

    var row = event.target.parentElement.parentElement;

    var amount = row.cells[1].innerHTML;

    var rowIndex = row.rowIndex - 1;

    budget.splice(rowIndex, 1);

    totalamount = totalamount - Number(amount);
    total.value = totalamount;

    localStorage.setItem("budgetData", JSON.stringify(budget));

    row.remove();



}

