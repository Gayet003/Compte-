const requestForm = document.getElementById("requestForm");
const formResult = document.getElementById("formResult");

requestForm.addEventListener("submit", event => {
  event.preventDefault();
  formResult.classList.add("visible");
});
