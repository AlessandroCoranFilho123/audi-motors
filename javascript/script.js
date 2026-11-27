document.addEventListener("DOMContentLoaded", () => {
  initMobileMenu();
  initBuyButtons();
  initContactForm();
});

/* ── Menu de navegação mobile ─────────────────────────────────── */
function initMobileMenu() {
  const toggle = document.querySelector(".nav-toggle");
  const menu = document.getElementById("menu-principal");

  if (!toggle || !menu) return;

  function fecharMenu() {
    menu.classList.remove("aberto");
    toggle.setAttribute("aria-expanded", "false");
    toggle.setAttribute("aria-label", "Abrir menu de navegação");
  }

  toggle.addEventListener("click", () => {
    const aberto = menu.classList.toggle("aberto");
    toggle.setAttribute("aria-expanded", String(aberto));
    toggle.setAttribute("aria-label", aberto ? "Fechar menu de navegação" : "Abrir menu de navegação");
  });

  // Fecha o menu após escolher uma seção
  menu.addEventListener("click", (event) => {
    if (event.target.closest("a")) fecharMenu();
  });

  // Padrão de disclosure (APG): Escape fecha e devolve o foco ao botão
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && menu.classList.contains("aberto")) {
      fecharMenu();
      toggle.focus();
    }
  });

  // Fecha ao clicar fora do menu
  document.addEventListener("click", (event) => {
    if (menu.classList.contains("aberto") && !event.target.closest(".navbar")) {
      fecharMenu();
    }
  });
}

/* ── Botões "Tenho Interesse" ─────────────────────────────────── */
function initBuyButtons() {
  const botoes = document.querySelectorAll(".btn-buy");
  const TEMPO_FEEDBACK = 3000;

  botoes.forEach((botao) => {
    botao.addEventListener("click", () => {
      const mensagem = botao.nextElementSibling;

      // Evita acumular temporizadores em cliques repetidos
      clearTimeout(botao._timeout);

      botao.classList.add("enviado");
      botao.textContent = "Interesse Registrado!";
      mensagem.classList.add("visivel");

      botao._timeout = setTimeout(() => {
        botao.classList.remove("enviado");
        botao.textContent = "Tenho Interesse";
        mensagem.classList.remove("visivel");
      }, TEMPO_FEEDBACK);
    });
  });
}

/* ── Formulário de contato ────────────────────────────────────── */
function initContactForm() {
  const form = document.getElementById("form-contato");
  const feedback = form?.querySelector(".form-feedback");

  if (!form || !feedback) return;

  form.addEventListener("submit", (event) => {
    // Site demonstrativo: o envio é simulado no próprio navegador
    event.preventDefault();

    if (!form.checkValidity()) {
      form.reportValidity();
      return;
    }

    feedback.classList.add("visivel");
    form.reset();

    clearTimeout(form._timeout);
    form._timeout = setTimeout(() => feedback.classList.remove("visivel"), 4000);
  });
}
