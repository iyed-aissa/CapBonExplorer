form = document.getElementById("booking-form");
activitySelect = document.getElementById("activity");

function individuel() {
  const type = document.querySelector('input[name="type"]:checked').value;

  if (type === "Individuel") {
    participants.value = 1;
    participants.disabled = true;
  } else {
    participants.disabled = false;
  }

  calculate();
}
document.querySelectorAll('input[name="type"]').forEach((radio) => {
  radio.addEventListener("change", function () {
    individuel();
  });
});

activities.forEach((a) => {
  option = document.createElement("option");
  option.value = a.id;
  option.textContent = `${a.title} — ${a.price} TND`;
  activitySelect.appendChild(option);
});

requestedActivity = new URLSearchParams(window.location.search).get("activity");
if (requestedActivity && activities.some((a) => a.id === requestedActivity)) {
  activitySelect.value = requestedActivity;
}
participants = document.getElementById("participants");
dateInput = document.getElementById("date");
dateInput.min = new Date().toISOString().split("T")[0];

function calculate() {
  activity = activities.find((a) => a.id === activitySelect.value);
  number = Number(participants.value) || 0;
  subtotal = activity ? activity.price * number : 0;
  discount = number >= 4 ? subtotal * 0.1 : 0;
  document.getElementById("unit-price").textContent = activity
    ? activity.price + " TND"
    : "—";
  document.getElementById("subtotal").textContent =
    subtotal.toFixed(2) + " TND";
  document.getElementById("discount").textContent =
    discount.toFixed(2) + " TND";
  document.getElementById("total").textContent =
    (subtotal - discount).toFixed(2) + " TND";
  return { activity, number, subtotal, discount, total: subtotal - discount };
}

activitySelect.addEventListener("change", calculate);
participants.addEventListener("input", calculate);
form.addEventListener("reset", () => {
  setTimeout(() => {
    document.getElementById("form-error").textContent = "";
    document.getElementById("confirmation").innerHTML = "";
    calculate();
  }, 0);
});

form.addEventListener("submit", (event) => {
  event.preventDefault();
  result = calculate();
  error = document.getElementById("form-error");
  confirmation = document.getElementById("confirmation");
  error.textContent = "";
  confirmation.innerHTML = "";

  if (!form.checkValidity()) {
    error.textContent =
      "Veuillez remplir correctement tous les champs obligatoires.";
    form.reportValidity();
    return;
  }

  if (!result.activity) {
    error.textContent = "Veuillez choisir une activité.";
    return;
  }

  if (result.number < 1 || result.number > 6) {
    error.textContent = "Le nombre de participants doit être entre 1 et 6.";
    return;
  }

  if (dateInput.value < dateInput.min) {
    error.textContent = "La date ne peut pas être passée.";
    return;
  }

  confirmation.innerHTML = `<div class="notice"><h2>Récapitulatif</h2>
    <p>Activité : ${result.activity.title}</p><p>Date : ${dateInput.value}</p>
    <p>Participants : ${result.number}</p><p>Total : ${result.total.toFixed(2)} TND</p>`;
});
calculate();
individuel();
