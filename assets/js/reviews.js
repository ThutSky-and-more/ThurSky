(async () => {
  const section = document.querySelector("[data-reviews]");
  if (!section) return;
  try {
    const response = await fetch("/content/reviews.json");
    if (!response.ok) return;
    const { items } = await response.json();
    if (!Array.isArray(items)) return;
    const valid = items.filter(item =>
      [item?.firstName, item?.quote].every(value => typeof value === "string" && value.trim())
    );
    const list = document.createElement("div");
    list.className = "review-list";
    for (const { firstName, quote } of valid.slice(0, 3)) {
      const review = document.createElement("blockquote");
      review.textContent = "«" + quote.trim() + "»";
      const author = document.createElement("strong");
      author.textContent = firstName.trim();
      review.append(author);
      list.append(review);
    }
    section.append(list);
    section.hidden = !valid.length;
  } catch (error) {
    console.warn("Kundenstimmen konnten nicht geladen werden.", error);
  }
})();
