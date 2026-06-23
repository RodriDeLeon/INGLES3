// ===============================
// CONTENEDOR DE PRODUCTOS
// ===============================

const productsContainer =
    document.querySelector('.products-grid');

const searchInput =
    document.getElementById('searchInput');

let allProducts = [];

let currentCategory = 'Todos';


// ===============================
// CARGAR PRODUCTOS
// ===============================

async function loadProducts(){

    try{

        const response =
            await fetch('data/products.json');

        const products =
            await response.json();

        allProducts = products;

        renderProducts();

    }

    catch(error){

        console.error(
            'Error cargando productos:',
            error
        );

        if(productsContainer){

            productsContainer.innerHTML = `
                <p class="empty-state">
                    No pudimos cargar el catálogo. Intenta actualizar la página.
                </p>
            `;

        }

    }

}


// ===============================
// MOSTRAR PRODUCTOS
// ===============================

function displayProducts(products){

    if(!productsContainer) return;

    productsContainer.innerHTML = '';

    if(products.length === 0){

        productsContainer.innerHTML = `
            <p class="empty-state reveal">
                No encontramos productos con esos filtros.
            </p>
        `;

        if(typeof revealElements === 'function'){

            revealElements();

        }

        return;

    }

    products.forEach(product => {

        const productCard =
            document.createElement('div');

        productCard.classList.add(
            'product-card',
            'reveal'
        );

        productCard.innerHTML = `

            <img
                src="${product.image}"
                loading="lazy"
                alt="${product.name}">

            <h2>
                ${product.name}
            </h2>

            <p>
                Categoría:
                ${product.category}
            </p>

            <h3>
                $${product.price}
            </h3>

            <!-- BOTONES -->

            <div class="product-buttons">

                <!-- CARRITO -->

                <button
                    type="button"
                    onclick="addToCart(
                        '${product.name}',
                        ${product.price}
                    )">

                    🛒 Carrito

                </button>

                <!-- WHATSAPP -->

                <a

                    href="https://wa.me/${product.whatsapp}?text=Hola,%20me%20interesa%20el%20producto:%20${encodeURIComponent(product.name)}%20-%20Precio:%20$${product.price}"

                    target="_blank"
                    rel="noopener noreferrer"

                    class="whatsapp-btn">

                    📲 Cotizar

                </a>

            </div>

        `;

        productsContainer.appendChild(
            productCard
        );

    });

    if(typeof revealElements === 'function'){

        revealElements();

    }

}


// ===============================
// FILTRAR PRODUCTOS
// ===============================

function normalizeText(value){

    return value
        .toLowerCase()
        .normalize('NFD')
        .replace(/[\u0300-\u036f]/g, '');

}

function getFilteredProducts(){

    const text =
        normalizeText(
            searchInput ?
                searchInput.value.trim() :
                ''
        );

    return allProducts.filter(product => {

        const matchesCategory =
            currentCategory === 'Todos' ||
            product.category === currentCategory;

        const searchableText =
            normalizeText(
                `${product.name} ${product.category}`
            );

        return (
            matchesCategory &&
            searchableText.includes(text)
        );

    });

}

function renderProducts(){

    displayProducts(
        getFilteredProducts()
    );

}


// ===============================
// BUSCADOR
// ===============================

if(searchInput){

    searchInput.addEventListener('input', () => {

        renderProducts();

    });

}


// ===============================
// FILTROS
// ===============================

const filterButtons =
    document.querySelectorAll('.filter-btn');


// ===============================
// EVENTOS FILTROS
// ===============================

filterButtons.forEach(button => {

    button.addEventListener('click', () => {

        // REMOVER ACTIVE

        filterButtons.forEach(btn => {

            btn.classList.remove('active');

        });

        // AGREGAR ACTIVE

        button.classList.add('active');

        const category =
            button.dataset.category;

        currentCategory = category;

        // TODOS

        if(category === 'Todos'){

            renderProducts();

            return;

        }

        // FILTRAR

        renderProducts();

    });

});


// ===============================
// INICIAR
// ===============================

loadProducts();
