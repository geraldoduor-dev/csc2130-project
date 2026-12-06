
// ==========================================
// EXPENSES PAGE JAVASCRIPT
// ==========================================

// Display current user
const user = document.getElementById("user");

if (user) {
    user.textContent = "benard grosers";
}


// ==========================================
// EXPENSES CART
// ==========================================

let expensesCart = [];


// ==========================================
// EXPENSE OBJECTS
// ==========================================

const expenses = [
    { id: 1, name: "Rent", price: 6500 },
    { id: 2, name: "Water", price: 700 },
    { id: 3, name: "Electricity", price: 2000 },
    { id: 4, name: "Garbage collection", price: 300 },
    { id: 5, name: "Labour cost", price: 4000 }
];


// ==========================================
// ADD EXPENSE TO CART
// ==========================================

function addExpenseToCart(expense) {

    let existingExpense = expensesCart.find(
        item => item.id === expense.id
    );

    if (existingExpense) {

        existingExpense.quantity++;

    } else {

        expensesCart.push({
            ...expense,
            quantity: 1
        });

    }

    displayCartExpense();
}


// ==========================================
// CALCULATE TOTAL EXPENSE
// ==========================================

function totalExpense() {

    let total = 0;

    expensesCart.forEach(expense => {

        total += expense.price * expense.quantity;

    });

    return total;
}


// ==========================================
// UPDATE TOTAL
// ==========================================

function updateTotalExpense() {

    let total = totalExpense();

    const subtotalElement = document.getElementById("subTotalExpense");
    const totalElement = document.getElementById("totalExpense");

    if (subtotalElement) {
        subtotalElement.textContent = `Subtotal: KES ${total}`;
    }

    if (totalElement) {
        totalElement.textContent = total;
    }
}


// ==========================================
// DISPLAY EXPENSES IN CART
// ==========================================

function displayCartExpense() {

    const cartItems = document.getElementById("cartItemsExpenses");

    if (!cartItems) return;

    cartItems.innerHTML = "";

    expensesCart.forEach(expense => {

        const item = document.createElement("div");

        item.innerHTML = `
            <p>${expense.name}</p>

            <button class="decrease-quantity"
                data-id="${expense.id}">-</button>

            <span>${expense.quantity}</span>

            <button class="increase-quantity"
                data-id="${expense.id}">+</button>

            <span>
                KES ${expense.price * expense.quantity}
            </span>

            <button class="remove-product"
                data-id="${expense.id}">
                Remove
            </button>
        `;

        cartItems.appendChild(item);

    });

    updateTotalExpense();
}


// ==========================================
// HANDLE EXPENSE BUTTON CLICKS
// ==========================================

document.addEventListener("click", function(event) {

    let target = event.target;

    // Add predefined expense
    if (target.classList.contains("add-to-cart")) {

        let id = Number(target.dataset.id);

        let selectedExpense = expenses.find(
            item => item.id === id
        );

        if (selectedExpense) {
            addExpenseToCart(selectedExpense);
        }
    }


    // Increase quantity
    if (target.classList.contains("increase-quantity")) {

        let id = Number(target.dataset.id);

        let expense = expensesCart.find(
            item => item.id === id
        );

        if (expense) {
            expense.quantity++;
        }

        displayCartExpense();
    }


    // Decrease quantity
    if (target.classList.contains("decrease-quantity")) {

        let id = Number(target.dataset.id);

        let expense = expensesCart.find(
            item => item.id === id
        );

        if (expense) {

            expense.quantity--;

            if (expense.quantity <= 0) {

                expensesCart = expensesCart.filter(
                    item => item.id !== id
                );

            }
        }

        displayCartExpense();
    }


    // Remove expense
    if (target.classList.contains("remove-product")) {

        let id = Number(target.dataset.id);

        expensesCart = expensesCart.filter(
            item => item.id !== id
        );

        displayCartExpense();
    }

});


// ==========================================
// CREATE NEW EXPENSE
// ==========================================

/*const newExpenseButton = document.getElementById("expenseNew");

if (newExpenseButton) {

    newExpenseButton.addEventListener("click", function() {

        // Prevent multiple popups
        if (document.getElementById("expensePopup")) return;

        const popup = document.createElement("div");

        popup.id = "expensePopup";

        popup.innerHTML = `
            <label for="expenseName">Expense name</label>

            <input type="text"
                id="expenseName"
                placeholder="e.g. Wi-Fi">

            <label for="expenseAmount">Amount (KES)</label>

            <input type="number"
                id="expenseAmount"
                min="1"
                step="1"
                placeholder="0">

            <button type="button" id="addExpenseButton">
                Add expense
            </button>

            <button type="button" id="cancelExpenseButton">
                Cancel
            </button>
        `;

        document.body.appendChild(popup);


        // Add custom expense
        document.getElementById("addExpenseButton")
            .addEventListener("click", function() {

                let name = document.getElementById("expenseName").value.trim();

                let amount = Number(
                    document.getElementById("expenseAmount").value
                );

                if (!name || !Number.isFinite(amount) || amount <= 0) {

                    alert("Enter an expense name and a valid amount.");

                    return;
                }

                const customExpense = {

                    id: Date.now(),

                    name: name,

                    price: amount

                };

                expenses.push(customExpense);

                addExpenseToCart(customExpense);

                popup.remove();

            });


        // Cancel popup
        document.getElementById("cancelExpenseButton")
            .addEventListener("click", function() {

                popup.remove();

            });

    });

}
*/

// ==========================================
// INITIALISE EXPENSES PAGE
// ==========================================

displayCartExpense();

//new expense

 // ==========================================
 // CREATE NEW EXPENSE
 // ==========================================
// CREATE NEW EXPENSE



const newExpenseButton = document.getElementById("expenseNew");

if (newExpenseButton) {

    newExpenseButton.addEventListener("click", function() {

        // Prevent multiple popups
        if (document.getElementById("expensePopup")) {
            return;
        }

        // Create popup container
        const popup = document.createElement("div");

        popup.id = "expensePopup";

        // Popup HTML
        popup.innerHTML = `
            <h3>Create New Expense</h3>

            <label for="expenseName">Expense name</label>

            <input
                type="text"
                id="expenseName"
                placeholder="e.g. Wi-Fi"
            >

            <br><br>

            <label for="expenseAmount">Amount (KES)</label>

            <input
                type="number"
                id="expenseAmount"
                min="1"
                step="1"
                placeholder="Enter amount"
            >

            <br><br>

            <button type="button" id="addExpenseButton">
                ADD
            </button>

            <button type="button" id="cancelExpenseButton">
                CANCEL
            </button>
        `;

        // Display popup on the page
        document.body.appendChild(popup);


        // ==================================
        // ADD NEW EXPENSE
        // ==================================

        const addButton = document.getElementById("addExpenseButton");

        addButton.addEventListener("click", function() {

            // Get input values
            const name = document.getElementById("expenseName").value.trim();

            const amount = Number(
                document.getElementById("expenseAmount").value
            );

            // Validate inputs
            if (
                name === "" ||
                !Number.isSafeInteger(amount) ||
                amount <= 0
            ) {

                alert("Please enter a valid expense name and amount.");

                return;
            }

            // Create expense object
            const customExpense = {
                id: Date.now(),
                name: name,
                price: amount
            };

            // Add expense to expenses array
            expenses.push(customExpense);

            // Automatically add expense to cart
            addExpenseToCart(customExpense);

            // Close popup
            popup.remove();

        });


        // ==================================
        // CANCEL POPUP
        // ==================================

        const cancelButton = document.getElementById("cancelExpenseButton");

        cancelButton.addEventListener("click", function() {

            popup.remove();

        });

    });

}
