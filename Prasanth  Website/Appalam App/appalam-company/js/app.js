const products = [
{
    name: "Traditional Appalam",
    category: "Papad",
    image: "assets/images/appalam.jpg",
    description: "Traditional crispy appalam."
},
{
    name: "White Ring Papad",
    category: "Fryums",
    image: "assets/images/ring-papad-white.jpg",
    description: "Crunchy white ring papad."
},
{
    name: "Masala Ring Papad",
    category: "Fryums",
    image: "assets/images/ring-papad-masala.jpg",
    description: "Spicy masala ring papad."
},
{
    name: "Wheel Fryums",
    category: "Fryums",
    image: "assets/images/wheel-fryums.jpg",
    description: "Crispy wheel-shaped fryums."
},
{
    name: "Premium Round Appalam",
    category: "Papad",
    image: "assets/images/premium-appalam.jpg",
    description: "Premium quality round appalam."
}
];

const productsContainer = document.getElementById("products");
const searchInput = document.getElementById("searchInput");
const categoryFilter = document.getElementById("categoryFilter");

function renderProducts(items){
    productsContainer.innerHTML = "";

    items.forEach(product => {

        const card = document.createElement("div");
        card.classList.add("card");

        card.innerHTML = `
            <img src="${product.image}" alt="${product.name}">
            <div class="card-content">
                <h3>${product.name}</h3>
                <div class="category">${product.category}</div>
                <p>${product.description}</p>
                <button class="btn view-btn">View Image</button>
            </div>
        `;

        const image = card.querySelector("img");
        const btn = card.querySelector(".view-btn");

        image.addEventListener("click", () => openModal(product.image));
        btn.addEventListener("click", () => openModal(product.image));

        productsContainer.appendChild(card);
    });
}

function filterProducts(){
    const search = searchInput.value.toLowerCase();
    const category = categoryFilter.value;

    const filtered = products.filter(product => {

        const matchesSearch =
            product.name.toLowerCase().includes(search);

        const matchesCategory =
            category === "All" ||
            product.category === category;

        return matchesSearch && matchesCategory;
    });

    renderProducts(filtered);
}

searchInput.addEventListener("input", filterProducts);
categoryFilter.addEventListener("change", filterProducts);

const modal = document.getElementById("modal");
const modalImage = document.getElementById("modalImage");
const closeModal = document.getElementById("closeModal");

function openModal(image){
    modal.style.display = "flex";
    modalImage.src = image;
}

closeModal.addEventListener("click", () => {
    modal.style.display = "none";
});

modal.addEventListener("click", (e) => {
    if(e.target === modal){
        modal.style.display = "none";
    }
});

renderProducts(products);