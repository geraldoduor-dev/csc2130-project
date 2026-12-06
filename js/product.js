
document.addEventListener("DOMContentLoaded", function () {

    // =====================================
    // 1. GET HTML ELEMENTS
    // =====================================

    const productForm = document.getElementById("newProduct");
    const productTableBody = document.getElementById("productTableBody");
    const productSearch = document.getElementById("productSearch");

    const productName = document.getElementById("purchaseDescription");
    const productCategory = document.getElementById("productCategory");
    const productQuantity = document.getElementById("quantityBought");
    const buyPrice = document.getElementById("buyPrice");
    const sellPrice = document.getElementById("sellPrice");

    const categoryButtons = document.querySelectorAll(".categories button");

    // =====================================
    // 2. PRODUCT DATA
    // =====================================

    let products = JSON.parse(localStorage.getItem("products")) || [];

    let selectedCategory = "All";
    let editingProductId = null;

    // Load sample products if storage is empty
    if (products.length === 0) {

        products = [
            {
                id: 1,
                name: "Milk 500ml",
                category: "Drinks",
                quantity: 20,
                buyingPrice: 50,
                sellingPrice: 65
            },
            {
                id: 2,
                name: "Soap",
                category: "Household",
                quantity: 30,
                buyingPrice: 40,
                sellingPrice: 55
            },
            {
                id: 3,
                name: "Maize flour",
                category: "Food",
                quantity: 40,
                buyingPrice: 120,
                sellingPrice: 150
            },
            {
                id: 4,
                name: "Pens",
                category: "Other",
                quantity: 100,
                buyingPrice: 10,
                sellingPrice: 15
            }
        ];

        saveProducts();
    }

    // =====================================
    // 3. SAVE PRODUCTS
    // =====================================

    function saveProducts() {
        localStorage.setItem("products", JSON.stringify(products));
    }

    // =====================================
    // 4. DISPLAY PRODUCTS IN TABLE
    // =====================================

    function displayProducts() {

        productTableBody.innerHTML = "";

        let filteredProducts = products.filter(function (product) {

            const matchesCategory =
                selectedCategory === "All" ||
                product.category === selectedCategory;

            const matchesSearch =
                product.name.toLowerCase().includes(
                    productSearch.value.toLowerCase()
                );

            return matchesCategory && matchesSearch;

        });

        if (filteredProducts.length === 0) {

            productTableBody.innerHTML = `
                <tr>
                    <td colspan="6">No products found.</td>
                </tr>
            `;

            return;
        }

        filteredProducts.forEach(function (product) {

            const row = document.createElement("tr");

            row.innerHTML = `
                <td>${escapeHTML(product.name)}</td>
                <td>${escapeHTML(product.category)}</td>
                <td>${product.quantity}</td>
                <td>KES ${product.buyingPrice.toFixed(2)}</td>
                <td>KES ${product.sellingPrice.toFixed(2)}</td>
                <td>
                    <button class="add-product-btn edit-btn"
                        data-id="${product.id}">
                        Edit
                    </button>
                </td>
            `;

            productTableBody.appendChild(row);

        });

    }

    // Prevent product names from being interpreted as HTML
    function escapeHTML(value) {
        return String(value).replace(/[&<>"']/g, function (char) {
            return {
                "&": "&amp;",
                "<": "&lt;",
                ">": "&gt;",
                '"': "&quot;",
                "'": "&#039;"
            }[char];
        });
    }

    // =====================================
    // 5. ADD NEW PRODUCT
    // =====================================

    productForm.addEventListener("submit", function (event) {

        event.preventDefault();

        const name = productName.value.trim();
        const category = productCategory.value;
        const quantity = Number(productQuantity.value);
        const buying = Number(buyPrice.value);
        const selling = Number(sellPrice.value);

        // Validate inputs
        if (
            !name ||
            !category ||
            !Number.isInteger(quantity) ||
            quantity < 1 ||
            !Number.isFinite(buying) ||
            buying <= 0 ||
            !Number.isFinite(selling) ||
            selling <= 0
        ) {
            alert("Please enter valid product details.");
            return;
        }

        if (editingProductId !== null) {

            // Update existing product
            const product = products.find(
                p => p.id === editingProductId
            );

            if (product) {
                product.name = name;
                product.category = category;
                product.quantity = quantity;
                product.buyingPrice = buying;
                product.sellingPrice = selling;
            }

            editingProductId = null;

        } else {

            // Create new product
            const newProduct = {
                id: Date.now(),
                name: name,
                category: category,
                quantity: quantity,
                buyingPrice: buying,
                sellingPrice: selling
            };

            products.push(newProduct);

        }

        saveProducts();

        displayProducts();

        productForm.reset();

        alert("Product saved successfully!");

    });

    // =====================================
    // 6. SEARCH PRODUCTS
    // =====================================

    productSearch.addEventListener("input", function () {

        displayProducts();

    });

    // =====================================
    // 7. FILTER PRODUCTS BY CATEGORY
    // =====================================

    categoryButtons.forEach(function (button) {

        button.addEventListener("click", function () {

            selectedCategory = button.textContent.trim();

            categoryButtons.forEach(function (btn) {
                btn.classList.remove("active");
            });

            button.classList.add("active");

            displayProducts();

        });

    });

    // =====================================
    // 8. EDIT PRODUCTS
    // =====================================

    productTableBody.addEventListener("click", function (event) {

        if (!event.target.classList.contains("edit-btn")) {
            return;
        }

        const id = Number(event.target.dataset.id);

        const product = products.find(function (p) {
            return p.id === id;
        });

        if (!product) return;

        editingProductId = product.id;

        productName.value = product.name;
        productCategory.value = product.category;
        productQuantity.value = product.quantity;
        buyPrice.value = product.buyingPrice;
        sellPrice.value = product.sellingPrice;

        // Scroll to the product form
        productForm.scrollIntoView({
            behavior: "smooth",
            block: "center"
        });

    });

    // =====================================
    // 9. INITIAL DISPLAY
    // =====================================

    displayProducts();

});
