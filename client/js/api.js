const API_URL = "http://localhost:3000/articles";

// Hämta alla artiklar
export async function getArticles() {
  const response = await fetch(API_URL);

  if (!response.ok) {
    throw new Error("Kunde inte hämta artiklar.");
  }

  return await response.json();
}

// Hämta en artikel
export async function getArticle(id) {
  const response = await fetch(`${API_URL}/${id}`);

  if (!response.ok) {
    throw new Error("Artikeln hittades inte.");
  }

  return await response.json();
}

// Skapa en artikel
export async function createArticle(article) {
  const response = await fetch(API_URL, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(article),
  });

  if (!response.ok) {
    throw new Error("Kunde inte skapa artikeln.");
  }

  return await response.json();
}

// Uppdatera en artikel
export async function updateArticle(article) {
  const response = await fetch(API_URL, {
    method: "PUT",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(article),
  });

  if (!response.ok) {
    throw new Error("Kunde inte uppdatera artikeln.");
  }

  return await response.json();
}

// Ta bort en artikel
export async function deleteArticle(id) {
  const response = await fetch(`${API_URL}/${id}`, {
    method: "DELETE",
  });

  if (!response.ok) {
    throw new Error("Kunde inte ta bort artikeln.");
  }

  return await response.json();
}
