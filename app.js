const cart = document.querySelector(".cart");
const template = document.querySelector(".template");
const listitemHTML = document.querySelector(".listitems");
const carticon = document.querySelector(".cart span");
const listcartHTML = document.querySelector(".list ul");
const close = document.querySelector(".close");
const list = document.querySelector(".list");
const night = document.querySelector(".night");
const cartimg = document.querySelector(".cartimg");

let carts = [];
let listdata = [];
let isDark = false;

// Open cart panel
cart.addEventListener("click", () => {
    template.style.right = "0";
});

// Close cart panel
close.addEventListener("click", () => {
    template.style.right = "-50vw";
});

//Toggle night mode
night.addEventListener("click", () => {
    isDark = !isDark;
    const toggling = document.body.classList.toggle("black");
    localStorage.setItem("theme", JSON.stringify(toggling));
    night.src = isDark ? "/images/morning1.svg" : "/images/night.svg";
    cartimg.classList.toggle("invert");
});

// Restore saved theme
window.addEventListener("load", () => {
    const savetheme = JSON.parse(localStorage.getItem("theme"));
    if (savetheme) {
        document.body.classList.add("black");
        night.src = "/images/morning1.svg";
        cartimg.classList.add("invert");
        isDark = true;
    }
});

// Add item to cart from products
listitemHTML.addEventListener("click", (e) => {
    if (e.target.classList.contains("addtocart")) {
        const data_id = e.target.closest(".card").dataset.id;
        Addtocart(data_id);
    }
});

// Quantity changes inside cart
list.addEventListener("click", (e) => {
    const item = e.target.closest("li");
    if (!item) return;

    const data_id = item.dataset.id;
    const index = carts.findIndex((value) => value.data_id == data_id);

    if (e.target.classList.contains("addition") && index >= 0) {
        carts[index].quantity++;
        AddtocartHTML();
        SaveCart();
    }

    if (e.target.classList.contains("subtract") && index >= 0) {
        if (carts[index].quantity > 1) {
            carts[index].quantity--;
        } else {
            carts.splice(index, 1);
            template.style.right = "-50vw";
        }
        AddtocartHTML();
        SaveCart();
    }
});

// Add item logic
function Addtocart(data_id) {
    const index = carts.findIndex((item) => item.data_id == data_id);

    if (index === -1) {
        carts.push({ data_id, quantity: 1 });
    } else {
        carts[index].quantity++;
    }

    AddtocartHTML();
    SaveCart();
}

// Render cart items in the sidebar
function AddtocartHTML() {
    listcartHTML.innerHTML = "";
    let totalquantity = 0;

    if (!listdata || listdata.length === 0) return;

    if (carts.length > 0) {
        carts.forEach((cart) => {
            // ensure numeric types
            const cartId = String(cart.data_id);
            const quantity = Number(cart.quantity) || 0;

            totalquantity += quantity

            const listindex = listdata.findIndex((p) => String(p.id) === cartId);
            if (listindex === -1) return;

            const info = listdata[listindex];
            const price = Number(info.price) || 0;

            const newcart = document.createElement("li");
            newcart.dataset.id = cartId;
            newcart.innerHTML = `
                <div class="item">
                    <img id="jamoon" src="${info.image}" alt="">
                    <div class="name">${info.name}</div>
                    <div class="price">$${price * quantity}</div>
                    <div class="quantity">
                        <button class="subtract">-</button>
                        <span>${quantity}</span>
                        <button class="addition">+</button>
                    </div>
                </div>`;
            listcartHTML.appendChild(newcart);
        });
        carticon.textContent = totalquantity;
    } else {
        carticon.textContent = 0;
    }
}


// 🏪 Render all products on page
function addData() {
    if (listdata.length > 0) {
        listdata.forEach((data) => {
            const newData = document.createElement("div");
            newData.classList.add("card", "one");
            newData.dataset.id = data.id;
            newData.innerHTML = `
                <div class="image">
                    <img src="${data.image}" alt="">
                </div>
                <h3>${data.name}</h3>
                <div class="price">$${data.price}</div>
                <button class="addtocart">Add to Cart</button>`;
            listitemHTML.appendChild(newData);
        });
    }
}

// Save cart in localStorage
function SaveCart() {
    localStorage.setItem("cart", JSON.stringify(carts));
}

//  Load data from JSON
async function getjsondata() {
    try {
        const response = await fetch("product.json");
        listdata = await response.json();
        addData();

        if (localStorage.getItem("cart")) {
            carts = JSON.parse(localStorage.getItem("cart"));
            AddtocartHTML();
        }
    } catch (err) {
        console.error("Error loading product data:", err);
    }
}

getjsondata();
