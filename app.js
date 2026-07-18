const year = document.querySelector("#year");
year.textContent = new Date().getFullYear();

const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add("is-visible");
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.14 });

document.querySelectorAll(".reveal").forEach((element) => {
  revealObserver.observe(element);
});

const formatCounter = (value) => {
  return value >= 1000 ? `${Math.round(value / 1000)}.000+` : `${value}+`;
};

const counterObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (!entry.isIntersecting) return;

    const element = entry.target;
    const target = Number(element.dataset.counter);
    const duration = 1200;
    const start = performance.now();

    const animate = (now) => {
      const progress = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      const current = Math.round(target * eased);
      element.textContent = formatCounter(current);

      if (progress < 1) requestAnimationFrame(animate);
    };

    requestAnimationFrame(animate);
    counterObserver.unobserve(element);
  });
}, { threshold: 0.5 });

document.querySelectorAll("[data-counter]").forEach((element) => {
  counterObserver.observe(element);
});

/*
  Rastreamento preparado:
  - Google Tag Manager: os cliques disparam o evento "safe_link_click".
  - Caso o GTM ainda não esteja instalado, o código não gera erro.
*/
document.querySelectorAll("[data-track]").forEach((link) => {
  link.addEventListener("click", () => {
    window.dataLayer = window.dataLayer || [];
    window.dataLayer.push({
      event: "safe_link_click",
      link_name: link.dataset.track,
      link_url: link.href
    });
  });
});

/*
  Personalização simples por UTM.
  Exemplo:
  links.voesafe.com/?utm_source=katoosh

  Você pode criar novas regras conforme as campanhas.
*/
const params = new URLSearchParams(window.location.search);
const source = (params.get("utm_source") || "").toLowerCase();

if (source === "katoosh") {
  // O botão de destaque (campanha Teórico Custo ZERO) tem data-track="teorico_zero".
  const campaignButton = document.querySelector('[data-track="teorico_zero"]');
  if (campaignButton) {
    const sub = campaignButton.querySelector(".link__sub");
    if (sub) sub.textContent = "Condição especial dos Irmãos Katoosh";
    campaignButton.href = "https://wa.me/5519996007430?text=Ol%C3%A1%2C%20vim%20pelos%20Irm%C3%A3os%20Katoosh%20e%20quero%20o%20Te%C3%B3rico%20com%20Custo%20ZERO%20da%20SAFE.";
  }
}
