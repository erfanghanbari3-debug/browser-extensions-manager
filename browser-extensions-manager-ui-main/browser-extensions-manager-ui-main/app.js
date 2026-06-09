const themeBtn = document.querySelector(".theme-btn");
const themeIcon = document.querySelector(".theme-btn img");

themeBtn.addEventListener("click", () => {
  document.body.classList.toggle("dark");

  if (document.body.classList.contains("dark")) {
    themeIcon.src = "./assets/images/icon-sun.svg";
  } else {
    themeIcon.src = "./assets/images/icon-moon.svg";
  }
});

const allBtn = document.querySelector(".filter-all");
const activeBtn = document.querySelector(".filter-active");
const inactiveBtn = document.querySelector(".filter-inactive");

const cards = document.querySelectorAll(".extension-card");

activeBtn.addEventListener("click", () => {
  cards.forEach(card => {
    if (card.dataset.status === "active") {
      card.style.display = "flex";
    } else {
      card.style.display = "none";
    }
  });
});

inactiveBtn.addEventListener("click", () => {
  cards.forEach(card => {
    if (card.dataset.status === "inactive") {
      card.style.display = "flex";
    } else {
      card.style.display = "none";
    }
  });
});

allBtn.addEventListener("click", () => {
  cards.forEach(card => {
    card.style.display = "flex";
  });
});

const switches = document.querySelectorAll(".switch input");

switches.forEach((toggle) => {
  toggle.addEventListener("change", () => {
    const card = toggle.closest(".extension-card");

    if (toggle.checked) {
      card.dataset.status = "active";
    } else {
      card.dataset.status = "inactive";
    }
  });
});

const removeButtons = document.querySelectorAll(".remove-btn");

removeButtons.forEach((button) => {
  button.addEventListener("click", () => {
    if (confirm("Are you sure?")) {
      button.closest(".extension-card").remove();
    }
  });
});