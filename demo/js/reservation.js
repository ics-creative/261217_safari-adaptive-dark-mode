const form = document.querySelector("#reservation-form");
const review = document.querySelector("#reservation-review");
const requiredFields = Array.from(form.querySelectorAll("[required]"));

function validate(field) {
  let message = "";

  if (!field.value.trim()) {
    message = field.dataset.requiredMessage;
  } else if (field.validity.typeMismatch) {
    message = "Enter a complete email address, such as alex@example.com.";
  }

  const error = document.getElementById(field.getAttribute("aria-describedby"));
  error.textContent = message;
  error.hidden = !message;

  if (message) {
    field.setAttribute("aria-invalid", "true");
  } else {
    field.removeAttribute("aria-invalid");
  }

  return !message;
}

form.addEventListener("input", (event) => {
  const field = event.target;
  if (field.getAttribute("aria-invalid") === "true") {
    validate(field);
  }
});

form.addEventListener("submit", (event) => {
  event.preventDefault();

  const invalidFields = requiredFields.filter((field) => !validate(field));
  if (invalidFields.length) {
    invalidFields[0].focus();
    return;
  }

  for (const output of review.querySelectorAll("[data-review]")) {
    const field = form.elements.namedItem(output.dataset.review);
    output.textContent = field instanceof HTMLSelectElement
      ? field.selectedOptions[0].label
      : field.value.trim();
  }

  form.hidden = true;
  review.hidden = false;
  document.querySelector("#review-title").focus();
});

document.querySelector("#edit-details").addEventListener("click", () => {
  review.hidden = true;
  form.hidden = false;
  form.elements.namedItem("menu").focus();
});

form.noValidate = true;
form.querySelector('button[type="submit"]').disabled = false;
