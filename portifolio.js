document.addEventListener("DOMContentLoaded", () => {
  const check = document.getElementById("check");
  const darkModeStatus = localStorage.getItem("dark-mode");

  if (darkModeStatus === "true") {
    document.body.classList.add("dark");
    if (check) check.checked = true;
  } else {
    document.body.classList.remove("dark");
    if (check) check.checked = false;
  }

  if (check) {
    check.addEventListener("change", () => {
      if (check.checked) {
        document.body.classList.add("dark");
        localStorage.setItem("dark-mode", "true");
      } else {
        document.body.classList.remove("dark");
        localStorage.setItem("dark-mode", "false");
      }
    });
  }
});

const openModalButtons = document.querySelectorAll('.open-modal');
const modals = document.querySelectorAll('.modal');
const closeModalButtons = document.querySelectorAll('.close');

// Abrir o modal ao clicar na imagem
openModalButtons.forEach(button => {
  button.addEventListener('click', (e) => {
    const modalId = e.target.getAttribute('data-modal');
    document.getElementById(modalId).classList.add('open');
  });
});

// Fechar o modal ao clicar no botão de fechar
closeModalButtons.forEach(button => {
  button.addEventListener('click', (e) => {
    const modalId = e.target.getAttribute('data-modal');
    document.getElementById(modalId).classList.remove('open');
  });
});

// Fechar o modal ao clicar fora dele
modals.forEach(modal => {
  modal.addEventListener('click', (e) => {
    if (e.target === modal) {
      modal.classList.remove('open');
    }
  });
});
