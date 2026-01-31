const letter = document.getElementById("letter");
const bouquet = document.getElementById("bouquet");
const flower = document.getElementById("flower");
const message = document.getElementById("message");

letter.addEventListener("click", () => {
  letter.style.display = "none";

  bouquet.classList.remove("hidden");

  setTimeout(() => {
    flower.classList.remove("hidden");
  }, 900);

  setTimeout(() => {
    message.classList.remove("hidden");
  }, 2200);
});
