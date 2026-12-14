const form = document.querySelector("#reservation-form");
let notice;

/** 名前の入力有無に応じて、ボタンの下に結果を表示する。 */
form.addEventListener("submit", (event) => {
  event.preventDefault();

  const isEmpty = form.elements.fullName.validity.valueMissing;
  if (!notice) {
    notice = document.createElement("p");
    notice.className = "booking-notice";
    notice.role = "status";
    form.append(notice);
  }

  notice.classList.toggle("is-error", isEmpty);
  notice.textContent = isEmpty
    ? "Please enter your full name and try again."
    : "Thank you! This is a demo, so no reservation has been made.";
  notice.scrollIntoView({ block: "nearest" });
});
