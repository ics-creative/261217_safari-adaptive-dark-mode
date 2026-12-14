/** 予約フォームと、入力チェックの対象となる必須項目を取得する。 */
const form = document.querySelector("#reservation-form");
const requiredFields = Array.from(form.querySelectorAll("[required]"));

/**
 * 未入力（空白のみを含む）とメールアドレスの形式を確認し、エラー文と入力欄の見た目を更新する。
 * @param {HTMLInputElement | HTMLSelectElement} field チェックする必須項目
 * @returns {boolean} 入力に問題がなければ true
 */
function validate(field) {
  let message = "";

  if (!field.value.trim()) {
    message = field.dataset.requiredMessage;
  } else if (field.validity.typeMismatch) {
    message = "Enter a complete email address, such as alex@example.com.";
  }

  const error = field.closest(".field").querySelector(".field-error");
  error.textContent = message;
  error.hidden = !message;

  field.classList.toggle("is-invalid", Boolean(message));

  return !message;
}

/**
 * 入力中はエラーが表示されている項目だけを再チェックし、修正できた時点でエラーを消す。
 * @param {Event} event 入力値の変更イベント
 */
form.addEventListener("input", (event) => {
  const field = event.target;
  if (field.classList.contains("is-invalid")) {
    validate(field);
  }
});

/**
 * デモのため送信を止め、必須項目をすべてチェックして最初のエラー項目にフォーカスを移す。
 * @param {SubmitEvent} event フォームの送信イベント
 */
form.addEventListener("submit", (event) => {
  event.preventDefault();

  const invalidFields = requiredFields.filter((field) => !validate(field));
  invalidFields[0]?.focus();
});

/**
 * 独自のエラー表示を使うため、ブラウザ標準の送信時チェックを無効にする。
 * イベントの登録が完了したら予約ボタンを有効にする。
 */
form.noValidate = true;
form.querySelector('button[type="submit"]').disabled = false;
