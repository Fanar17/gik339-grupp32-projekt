function validateArticle(article) {
  const errors = [];
  if (!article || typeof article !== "object" || Array.isArray(article)) {
    return ["Ogiltig artikel."];
  }

  if (!article.name || typeof article.name !== "string") {
    errors.push("Namn måste anges.");
  }

  if (!article.category || typeof article.category !== "string") {
    errors.push("Kategori måste anges.");
  }

  if (!Number.isInteger(Number(article.price)) || Number(article.price) < 0) {
    errors.push("Priset måste vara ett giltigt positivt tal.");
  }

  if (!Number.isInteger(Number(article.days)) || Number(article.days) <= 0) {
    errors.push("Leveranstiden måste vara minst 1 dag.");
  }

  if (!article.color || typeof article.color !== "string") {
    errors.push("Färg måste anges.");
  }

  return errors;
}

module.exports = { validateArticle };
