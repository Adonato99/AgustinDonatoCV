const revealItems = document.querySelectorAll(".reveal");

const revealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) {
        return;
      }

      entry.target.classList.add("is-visible");
      revealObserver.unobserve(entry.target);
    });
  },
  {
    threshold: 0.16,
  }
);

revealItems.forEach((item, index) => {
  item.style.transitionDelay = `${index * 60}ms`;
  revealObserver.observe(item);
});

const modal = document.querySelector(".modal");
const modalImage = document.querySelector(".modal-image");
const modalClose = document.querySelector(".modal-close");
const certButtons = document.querySelectorAll(".cert-card");

function closeModal() {
  modal.hidden = true;
  modalImage.src = "";
  modalImage.alt = "";
  document.body.style.overflow = "";
}

certButtons.forEach((button) => {
  button.addEventListener("click", () => {
    modalImage.src = button.dataset.image;
    modalImage.alt = button.dataset.alt;
    modal.hidden = false;
    document.body.style.overflow = "hidden";
  });
});

modalClose.addEventListener("click", closeModal);

modal.addEventListener("click", (event) => {
  if (event.target === modal) {
    closeModal();
  }
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && !modal.hidden) {
    closeModal();
  }
});
