/* =========================================================
   Lucas Müller — interações do site
   ========================================================= */

// Ano atual no rodapé (o elemento não existe em todas as páginas)
const anoEl = document.getElementById("year");
if (anoEl) anoEl.textContent = new Date().getFullYear();

// Textos da interface. O site é português por padrão; as páginas de /en/
// declaram lang="en" no <html> e recebem a versão em inglês sozinhas.
// Se criar uma página nova em inglês, o único requisito é o lang="en".
const IS_EN = document.documentElement.lang.toLowerCase().startsWith("en");
const T = IS_EN
  ? {
      sent: "Message sent. I will get back to you personally.",
      opening: "Opening your email app...",
      sending: "Sending...",
      sendBtn: "Send message",
      failed: "Could not send. Please try again, or write to lmuller@mullercapital.net.",
      offline: "Connection error. Please write to lmuller@mullercapital.net.",
      subject: "Website enquiry — Muller Capital",
      subjectPrefix: "Website enquiry",
      fName: "Name",
      fCompany: "Company",
      fEmail: "Email",
      fInterest: "Interest",
    }
  : {
      sent: "Mensagem enviada com sucesso! Retornarei em breve.",
      opening: "Abrindo seu aplicativo de e-mail...",
      sending: "Enviando...",
      sendBtn: "Enviar mensagem",
      failed: "Não foi possível enviar. Tente novamente ou escreva para lmuller@mullercapital.net.",
      offline: "Erro de conexão. Escreva para lmuller@mullercapital.net.",
      subject: "Contato pelo site — Muller Capital",
      subjectPrefix: "Contato pelo site",
      fName: "Nome",
      fCompany: "Empresa",
      fEmail: "E-mail",
      fInterest: "Interesse",
    };

// Menu mobile
const toggle = document.querySelector(".nav-toggle");
const menu = document.getElementById("nav-menu");

if (toggle && menu) {
  toggle.addEventListener("click", () => {
    const open = menu.classList.toggle("open");
    toggle.setAttribute("aria-expanded", String(open));
  });

  // Fecha o menu ao clicar em um link
  menu.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      menu.classList.remove("open");
      toggle.setAttribute("aria-expanded", "false");
    });
  });
}

// Envio do formulário.
// Padrão: monta um e-mail já preenchido no app do visitante (action="mailto:...").
// Se o action for trocado por um endpoint HTTP (ex.: Formspree), envia via AJAX.
const form = document.getElementById("contact-form");
const status = document.getElementById("form-status");
const submitBtn = document.getElementById("form-submit");

if (form) {
  form.addEventListener("submit", async (e) => {
    const action = form.getAttribute("action") || "";

    // Anti-spam: se o campo invisível veio preenchido, é robô.
    // Finge que deu certo para o robô não tentar de novo.
    if (form.querySelector('[name="_gotcha"]')?.value) {
      e.preventDefault();
      form.reset();
      setStatus(T.sent, "ok");
      return;
    }

    // Fallback por e-mail: monta um mailto mais legível do que o POST nativo
    if (action.startsWith("mailto:")) {
      e.preventDefault();
      const dados = new FormData(form);
      const corpo = [
        `${T.fName}: ${dados.get("nome") || ""}`,
        `${T.fCompany}: ${dados.get("empresa") || ""}`,
        `${T.fEmail}: ${dados.get("email") || ""}`,
        `${T.fInterest}: ${dados.get("interesse") || ""}`,
        "",
        `${dados.get("mensagem") || ""}`,
      ].join("\n");
      const assunto = `${T.subjectPrefix} — ${dados.get("interesse") || T.subject}`;
      const destino = action.slice("mailto:".length);
      window.location.href =
        `${destino ? "mailto:" + destino : "mailto:lmuller@mullercapital.net"}?subject=${encodeURIComponent(assunto)}&body=${encodeURIComponent(corpo)}`;
      setStatus(T.opening, "ok");
      return;
    }

    // Envio AJAX para endpoint HTTP (sem recarregar a página)
    e.preventDefault();

    // Assunto mais útil na caixa de entrada: inclui o interesse escolhido
    const assuntoCampo = document.getElementById("form-subject");
    if (assuntoCampo) {
      const interesse = form.querySelector('[name="interesse"]')?.value;
      assuntoCampo.value = interesse
        ? `${T.subjectPrefix} — ${interesse}`
        : T.subject;
    }

    setStatus(T.sending, "");
    if (submitBtn) { submitBtn.disabled = true; submitBtn.textContent = T.sending; }
    try {
      const resp = await fetch(action, {
        method: "POST",
        body: new FormData(form),
        headers: { Accept: "application/json" },
      });
      if (resp.ok) {
        form.reset();
        setStatus(T.sent, "ok");
      } else {
        // O Formspree devolve o motivo em JSON quando algo está errado
        let motivo = "";
        try {
          const j = await resp.json();
          motivo = j?.errors?.map((x) => x.message).join(" ") || "";
        } catch (_) { /* resposta sem JSON */ }
        setStatus(motivo || T.failed, "err");
      }
    } catch (err) {
      setStatus(T.offline, "err");
    } finally {
      if (submitBtn) { submitBtn.disabled = false; submitBtn.textContent = T.sendBtn; }
    }
  });
}

function setStatus(msg, type) {
  if (!status) return;
  status.textContent = msg;
  status.className = "form-status" + (type ? " " + type : "");
}

/* ===================== Anima os gráficos ao entrar na tela =====================
   Vale para o gráfico de crescimento (.growth-chart) e para a curva de
   honorários da página de Operação no Brasil (.curve). As barras nascem com
   altura zero e crescem até o --h definido no HTML. */
const charts = document.querySelectorAll(".growth-chart, .curve");
if (charts.length) {
  if ("IntersectionObserver" in window) {
    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("in-view");
            obs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.35 }
    );
    charts.forEach((c) => obs.observe(c));
  } else {
    charts.forEach((c) => c.classList.add("in-view")); // fallback: mostra direto
  }
}

/* ===================== Lightbox da galeria ===================== */
const lightbox = document.getElementById("lightbox");
const lightboxImg = document.getElementById("lightbox-img");
const lightboxCaption = document.getElementById("lightbox-caption");
const galleryItems = Array.from(document.querySelectorAll(".gallery-item"));
let currentIndex = 0;

function openLightbox(index) {
  const item = galleryItems[index];
  if (!item) return;
  const img = item.querySelector("img");
  const caption = item.querySelector("figcaption");
  currentIndex = index;
  lightboxImg.src = img.src;
  lightboxImg.alt = img.alt;
  lightboxCaption.innerHTML = caption ? caption.innerHTML : "";
  lightbox.hidden = false;
  // força reflow para a transição de opacidade funcionar
  requestAnimationFrame(() => lightbox.classList.add("open"));
  document.body.style.overflow = "hidden";
}

function closeLightbox() {
  lightbox.classList.remove("open");
  document.body.style.overflow = "";
  setTimeout(() => { lightbox.hidden = true; }, 250);
}

function showRelative(step) {
  openLightbox((currentIndex + step + galleryItems.length) % galleryItems.length);
}

galleryItems.forEach((item, i) => {
  item.addEventListener("click", () => openLightbox(i));
});

if (lightbox) {
  document.getElementById("lightbox-close").addEventListener("click", closeLightbox);
  document.getElementById("lightbox-prev").addEventListener("click", (e) => { e.stopPropagation(); showRelative(-1); });
  document.getElementById("lightbox-next").addEventListener("click", (e) => { e.stopPropagation(); showRelative(1); });
  // clicar no fundo (fora da imagem) fecha
  lightbox.addEventListener("click", (e) => { if (e.target === lightbox) closeLightbox(); });
  // teclado: Esc fecha, setas navegam
  document.addEventListener("keydown", (e) => {
    if (lightbox.hidden) return;
    if (e.key === "Escape") closeLightbox();
    else if (e.key === "ArrowLeft") showRelative(-1);
    else if (e.key === "ArrowRight") showRelative(1);
  });
}
