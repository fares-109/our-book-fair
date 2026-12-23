/* Client-side validation with regular expressions */
const RULES = {
  name: [/^[A-Za-z\u0600-\u06FF ]{3,60}$/, "Enter your name (3 letters or more, letters only)."],
  phone: [/^01[0-9]{9}$/, "Phone must be 11 digits and start with 01."],
  email: [/^[^\s@]+@[^\s@]+\.[^\s@]+$/, "Enter a valid email, like name@example.com."],
  title: [/^.{2,100}$/, "Enter the book title (2 to 100 characters)."],
  address: [/^.{5,200}$/, "Enter your full address (5 characters or more)."],
  message: [/^[\s\S]{10,500}$/, "Message must be 10 to 500 characters."],
  quantity: [/^([1-9]|1[0-9]|20)$/, "Quantity must be from 1 to 20."]
};

function showError(field, text) {
  let box = field.parentNode.querySelector(".error");
  if (!box) {
    box = document.createElement("small");
    box.className = "error";
    field.parentNode.appendChild(box);
  }
  box.textContent = text;
  field.setAttribute("aria-invalid", text ? "true" : "false");
}

function validateForm(form) {
  let ok = true;
  Object.keys(RULES).forEach(function (key) {
    const field = form.elements[key];
    if (!field) return;
    // address is checked only when delivery needs it
    if (key === "address" && !field.required) return;
    const valid = RULES[key][0].test(field.value.trim());
    showError(field, valid ? "" : RULES[key][1]);
    if (!valid) ok = false;
  });
  return ok;
}
