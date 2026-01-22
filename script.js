"use strict";

const modal = document.querySelector(".modal");
const overlay = document.querySelector(".overlay");
const closeModalBtn = document.querySelector(".close-modal");
const showModal = document.querySelectorAll(".show-modal");
const modalNumber = document.querySelector(".modalNumber");

// Function To close Modal
const closeModal = function () {
  modal.classList.add("hidden");
  overlay.classList.add("hidden");
};

// Function To open Modal
const openModal = function (i) {
  modal.classList.remove("hidden");
  overlay.classList.remove("hidden");
  modalNumber.textContent = `Modal ${i + 1}`;
};

for (let i = 0; i < showModal.length; i++) {
  showModal[i].addEventListener("click", function () {
    openModal(i);
  });
}

closeModalBtn.addEventListener("click", closeModal);

// Escape Key on click function
document.addEventListener("keydown", function (e) {
  if (e.key === "Escape" && !modal.classList.contains("hidden")) {
    closeModal();
  }
});
