 let totalamount = 0;
        window.onload = function () {

            let savedData = JSON.parse(localStorage.getItem("budgetData")) || [];

            if (savedData.length > 0) {
                document.getElementById('foodregister').style.display = 'table';
            }

            savedData.forEach(item => {
                createRow(item.description, item.amount, item.category);
                totalamount += Number(item.amount);
            });

            document.getElementById("total").value = totalamount;
        };



        function saveToLocalStorage() {

            let rows = document.querySelectorAll("#foodregister tr");
            let data = [];

            rows.forEach((row, index) => {
                if (index !== 0 && !row.closest("tfoot")) {
                    let cells = row.cells;
                    data.push({
                        description: cells[0].innerText,
                        amount: cells[1].innerText,
                        category: cells[2].innerText
                    });
                }
            });

            localStorage.setItem("budgetData", JSON.stringify(data));
        }



        function createRow(desc, amt, cat) {

            var table = document.getElementById('foodregister');

            var row = document.createElement('tr');
            row.innerHTML = `
        <td>${desc}</td>
        <td>${amt}</td>
        <td>${cat}</td>
        <td>
            <button onclick="deleteFood(event)" 
            style="background-color: red; color: white;">
            Delete
            </button>
        </td>
    `;

            // Insert before Total row
            table.insertBefore(row, table.querySelector("tfoot"));
        }



        function addFood(event) {

            document.getElementById('foodregister').style.display = 'table'
            var description = document.getElementById('description')
            const amount = document.getElementById('amount')
            var categories = document.getElementById('categories')
            var total = document.getElementById('total')

            var table = document.getElementById('foodregister')
            if (description.value == "" || amount.value == "" || categories.value == "") {
                alert("Please fill all the fields")
                return
            }

            var row = document.createElement('tr')
            row.innerHTML = `<td>${description.value}</td><td>${amount.value}</td><td>${categories.value}</td><td><button onclick="deleteFood(event)" style="background-color: red; color: white;">Delete</button></td>`

            table.insertBefore(row, table.querySelector("tfoot"));

            totalamount += Number(amount.value);
            total.value = totalamount;

            saveToLocalStorage();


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


            var amountValue = row.cells[1].innerText;


            totalamount = totalamount - Number(amountValue);


            document.getElementById("total").value = totalamount;


            row.remove();
            saveToLocalStorage();
        }
