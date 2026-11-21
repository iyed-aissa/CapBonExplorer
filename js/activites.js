list = document.getElementById("activity-list");
search = document.getElementById("search");
category = document.getElementById("category");
count = document.getElementById("count");
empty = document.getElementById("empty");
modal = document.getElementById("details-modal");
order = document.getElementById("tri");

order.addEventListener("change", () => {
  selectedOrder = order.value;

  if (selectedOrder === "Croissant") {
    activities.sort((a, b) => a.price - b.price);
  } else if (selectedOrder === "Décroissant") {
    activities.sort((a, b) => b.price - a.price);
  }

  showActivities();
});

function showActivities() {
  word = search.value.toLowerCase().trim();
  selectedCategory = category.value;
  results = activities.filter(
    (item) =>
      (selectedCategory == "Toutes" || item.category === selectedCategory) &&
      (item.title.toLowerCase().includes(word) ||
        item.place.toLowerCase().includes(word)),
  );
  list.innerHTML = "";
  results.forEach((item) => {
    card = document.createElement("article");
    card.className = "card h-100";
    card.innerHTML = `<div class="card-visual"><img src="images/${item.icon}" alt="" /></div>
      <div class="card-body"><h3>${item.title}</h3>
      <p>${item.category} · ${item.place}</p><p>Durée : ${item.duration}</p>
      <p class="price">${item.price} TND / personne</p>
      <button class="btn details-btn" data-id="${item.id}">Voir les détails</button>
      <a class="btn reserve-btn" href="reservation.html?activity=${item.id}">Réserver</a></div>`;
    list.appendChild(card);
  });
  count.textContent = results.length + " activité(s) affichée(s)";
  if (results.length == 0) {
    empty.style.display = "block";
  } else {
    empty.style.display = "none";
  }
}

list.addEventListener("click", (event) => {
  button = event.target.closest(".details-btn");
  if (!button) return;
  item = activities.find((a) => a.id === button.dataset.id);
  document.getElementById("modal-body").innerHTML =
    `<h2>${item.title}</h2><p><strong>Lieu :</strong> ${item.place}</p>
    <p><strong>Catégorie :</strong> ${item.category}</p><p>${item.description}</p>
    <p class="price">${item.price} TND / personne</p>`;
  reserveLink = modal.querySelector(".modal-reserve");
  if (reserveLink)
    reserveLink.href = `reservation.html?activity=${encodeURIComponent(item.id)}`;
  modal.classList.add("show");
});

document
  .getElementById("close-modal")
  .addEventListener("click", () => modal.classList.remove("show"));
modal.addEventListener("click", (e) => {
  if (e.target === modal) modal.classList.remove("show");
});
search.addEventListener("input", showActivities);
category.addEventListener("change", showActivities);
showActivities();
