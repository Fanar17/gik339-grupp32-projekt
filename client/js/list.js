
import { getArticles, deleteArticle } from "./api.js";

const articlesList = document.querySelector("#articlesList");
const searchInput = document.querySelector("#searchInput");
const categoryFilter = document.querySelector("#categoryFilter");

let articles = [];

// Visa artiklar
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

        // Redigera-knapp
        const editButton = document.createElement("button");
        editButton.type = "button";
        editButton.className = "btn btn-primary me-2";
        editButton.textContent = "Redigera";

        editButton.addEventListener("click", () => {
            editArticle(article);
        });

        // Radera-knapp
        const deleteButton = document.createElement("button");
        deleteButton.type = "button";
        deleteButton.className = "btn btn-secondary";
        deleteButton.textContent = "Radera";

        deleteButton.addEventListener("click", async () => {
            await removeArticle(article.id);
        });

        content.append(
            title,
            category,
            price,
            days,
            description,
            editButton,
            deleteButton
        );

        card.append(content);
        articlesList.append(card);
    });
}

// Fyll formuläret med artikelns information
export function editArticle(article) {
    document.querySelector("#articleId").value = article.id;
    document.querySelector("#name").value = article.name;
    document.querySelector("#category").value = article.category;
    document.querySelector("#price").value = article.price;
    document.querySelector("#days").value = article.days;
    document.querySelector("#color").value = article.color;
    document.querySelector("#image").value = article.image || "";
    document.querySelector("#description").value = article.description;

    document.querySelector("#articleForm").scrollIntoView({
        behavior: "smooth"
    });

    const message = document.querySelector("#message");
    message.textContent = "Redigera artikeln och klicka på Spara tjänst.";
}

// Radera artikel
async function removeArticle(id) {
    const confirmed = confirm("Är du säker på att du vill radera artikeln?");

    if (!confirmed) {
        return;
    }

    try {
        await deleteArticle(id);

        const message = document.querySelector("#message");
        message.textContent = "Artikeln har tagits bort.";

        await loadArticles();
    } catch (error) {
        console.error("Fel vid radering:", error);
        document.querySelector("#message").textContent =
            "Kunde inte ta bort artikeln.";
    }
}

// Hämta artiklar från API
export async function loadArticles() {
    try {
        articles = await getArticles();
        renderArticles();
    } catch (error) {
        console.error("Fel vid hämtning av artiklar:", error);
        articlesList.textContent =
            "Kunde inte hämta artiklar från servern.";
    }
}

// Sökning och kategorifilter
searchInput.addEventListener("input", renderArticles);
categoryFilter.addEventListener("change", renderArticles);

