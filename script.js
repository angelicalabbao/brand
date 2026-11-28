
const brands = [
    {
        name: "Nike",
        logo: "NIKE",
        category: "Sportswear",
        description: "A popular brand known for shoes, clothing, and sports equipment."
    },
    {
        name: "Adidas",
        logo: "adidas",
        category: "Sportswear",
        description: "A global brand famous for sports shoes and athletic clothing."
    },
    {
        name: "Apple",
        logo: "APPLE",
        category: "Technology",
        description: "A technology company known for iPhone, iPad, and Mac."
    },
    {
        name: "Samsung",
        logo: "SAMSUNG",
        category: "Technology",
        description: "A brand that produces smartphones, televisions, and electronics."
    },
    {
        name: "Coca-Cola",
        logo: "COKE",
        category: "Beverages",
        description: "A globally recognized beverage brand."
    },
    {
        name: "McDonald's",
        logo: "MCD",
        category: "Food",
        description: "An international fast-food restaurant brand."
    }
];

// Display all brands
function displayBrands(data) {

    const brandList = document.getElementById("brandList");

    brandList.innerHTML = "";

    if (data.length === 0) {
        brandList.innerHTML =
            '<p class="no-result">Brand not found!</p>';
        return;
    }

    data.forEach(brand => {

        const card = document.createElement("div");
        card.className = "brand-card";

        card.innerHTML = `
            <div class="brand-logo">${brand.logo}</div>
            <h2>${brand.name}</h2>
            <p><strong>${brand.category}</strong></p>
            <p>${brand.description}</p>
        `;

        brandList.appendChild(card);

    });
}

// Search brand
function searchBrand() {

    const searchValue = document
        .getElementById("searchInput")
        .value.toLowerCase();

    const filteredBrands = brands.filter(brand =>
        brand.name.toLowerCase().includes(searchValue) ||
        brand.category.toLowerCase().includes(searchValue)
    );

    displayBrands(filteredBrands);
}

// Show brands when page loads
displayBrands(brands);

// Search when pressing Enter
document.getElementById("searchInput")
    .addEventListener("keypress", function(event) {
        if (event.key === "Enter") {
            searchBrand();
        }
    });
