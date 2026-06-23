// =====================================
// CARRITO PROFESIONAL
// =====================================

let cart = [];

try{

    cart =
        JSON.parse(
            localStorage.getItem('cart')
        ) || [];

}
catch(error){

    console.warn(
        'Carrito inválido en localStorage:',
        error
    );

    cart = [];

}


// =====================================
// AGREGAR AL CARRITO
// =====================================

function addToCart(productName, productPrice){

    const existingProduct =
        cart.find(item =>
            item.name === productName
        );

    if(existingProduct){

        existingProduct.quantity++;

    } else {

        cart.push({

            name: productName,
            price: productPrice,
            quantity: 1

        });

    }

    saveCart();

    updateCart();

}


// =====================================
// GUARDAR LOCALSTORAGE
// =====================================

function saveCart(){

    localStorage.setItem(
        'cart',
        JSON.stringify(cart)
    );

}


// =====================================
// ACTUALIZAR CARRITO
// =====================================

function updateCart(){

    const cartItems =
        document.getElementById('cart-items');

    const cartTotal =
        document.getElementById('cart-total');

    const cartCount =
        document.getElementById('cart-count');

    const totalItems =
        cart.reduce(
            (sum, item) => sum + item.quantity,
            0
        );

    if(cartCount){

        cartCount.textContent =
            totalItems;

    }

    if(!cartItems) return;

    cartItems.innerHTML = '';

    if(cart.length === 0){

        cartItems.innerHTML = `
            <li class="empty-state">
                Tu carrito está vacío.
            </li>
        `;

        if(cartTotal){

            cartTotal.textContent =
                '0.00';

        }

        return;

    }

    let total = 0;

    cart.forEach((item, index) => {

        total += item.price * item.quantity;

        const li =
            document.createElement('li');

        li.classList.add('cart-item');

        li.innerHTML = `

            <div class="cart-info">

                <h4>${item.name}</h4>

                <p>
                    $${item.price}
                </p>

            </div>

            <div class="cart-controls">

                <button type="button" onclick="decreaseQuantity(${index})" aria-label="Disminuir cantidad de ${item.name}">
                    -
                </button>

                <span>
                    ${item.quantity}
                </span>

                <button type="button" onclick="increaseQuantity(${index})" aria-label="Aumentar cantidad de ${item.name}">
                    +
                </button>

                <button type="button" onclick="removeItem(${index})" aria-label="Eliminar ${item.name} del carrito">
                    🗑
                </button>

            </div>

        `;

        cartItems.appendChild(li);

    });

    if(cartTotal){

        cartTotal.textContent =
            total.toFixed(2);

    }

}


// =====================================
// AUMENTAR
// =====================================

function increaseQuantity(index){

    cart[index].quantity++;

    saveCart();

    updateCart();

}


// =====================================
// DISMINUIR
// =====================================

function decreaseQuantity(index){

    if(cart[index].quantity > 1){

        cart[index].quantity--;

    } else {

        cart.splice(index, 1);

    }

    saveCart();

    updateCart();

}


// =====================================
// ELIMINAR
// =====================================

function removeItem(index){

    cart.splice(index, 1);

    saveCart();

    updateCart();

}


// =====================================
// FINALIZAR COMPRA
// =====================================

const checkoutButton =
    document.querySelector('.checkout-btn');

if(checkoutButton){

    checkoutButton.addEventListener('click', () => {

        if(cart.length === 0){

            alert(
                'Tu carrito está vacío.'
            );

            return;

        }

        alert(
            'Compra realizada correctamente.'
        );

        cart = [];

        saveCart();

        updateCart();

    });

}


// =====================================
// INICIAR
// =====================================

updateCart();

// =====================================
// SIDEBAR CART
// =====================================

const cartIcon =
    document.querySelector('.cart-icon');

const sidebarCart =
    document.getElementById('sidebarCart');

const closeCart =
    document.getElementById('closeCart');

const cartOverlay =
    document.getElementById('cartOverlay');


// =====================================
// ABRIR
// =====================================

if(cartIcon && sidebarCart && cartOverlay){

    cartIcon.addEventListener('click', () => {

        sidebarCart.classList.add('active');

        cartOverlay.classList.add('active');

    });

}


// =====================================
// CERRAR
// =====================================

function closeSidebarCart(){

    if(!sidebarCart || !cartOverlay) return;

    sidebarCart.classList.remove('active');

    cartOverlay.classList.remove('active');

}


// =====================================
// BOTON CERRAR
// =====================================

if(closeCart){

    closeCart.addEventListener(
        'click',
        closeSidebarCart
    );

}


// =====================================
// OVERLAY
// =====================================

if(cartOverlay){

    cartOverlay.addEventListener(
        'click',
        closeSidebarCart
    );

}
