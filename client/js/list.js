import { getArticles } from "./api.js";

const articlesList = document.querySelector("#articlesList");
const searchInput = document.querySelector("#searchInput");
const categoryFilter = document.querySelector("#categoryFilter");

let articles = [];

export function renderArticles() {
    articlesList.replaceChildren();

    const searchText = searchInput.value.toLowerCase();
    const selectedCategory = categoryFilter.value;

    const filteredArticles = articles.filter((article) => {
        const matchesSearch =
            article.name.toLowerCase().includes(searchText) ||
            article.description.toLowerCase().includes(searchText);

        const matchesCategory =
            selectedCategory === "" ||
            article.category === selectedCategory;

        return matchesSearch && matchesCategory;
    });

    if (filteredArticles.length === 0) {
        const message = document.createElement("p");
        message.textContent = "Inga artiklar hittades.";
        articlesList.append(message);
        return;
    }

    filteredArticles.forEach((article) => {
        const card = document.createElement("article");
        card.className = `article-card color-${article.color}`;

        if (article.image) {
            const image = document.createElement("img");
            image.src = article.image;
            image.alt = article.name;
            card.append(image);
        }

        const content = document.createElement("div");
        content.className = "article-content";

        const title = document.createElement("h3");
        title.textContent = article.name;

        const category = document.createElement("p");
        category.textContent = `Kategori: ${article.category}`;

        const price = document.createElement("p");
        price.textContent = `Pris: ${article.price} kr`;

        const days = document.createElement("p");
        days.textContent = `Leveranstid: ${article.days} dagar`;

        const description = document.createElement("p");
        description.textContent = article.description;

        content.append(title, category, price, days, description);
        card.append(content);
        articlesList.append(card);
    });
}

export async function loadArticles() {
    try {
        articles = await getArticles();
        renderArticles();
    } catch (error) {
        console.error("Fel vid hämtning av artiklar:", error);
        articlesList.textContent = "Kunde inte hämta artiklar från servern.";
    }
}

searchInput.addEventListener("input", renderArticles);
categoryFilter.addEventListener("change", renderArticles);
