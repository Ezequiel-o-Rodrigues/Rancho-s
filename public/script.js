// Medição Ranchos 2 Irmãos — contadores próprios da conta Google Ads
// 777-943-5782 (tag AW-18670066631). Não usar tags da Easy/Globo.
// - Clique em link wa.me: "Clique WhatsApp - Site".
// - Envio do configurador/modelo (openWhatsApp): só "Orçamento
//   Configurador - Site", sem disparar também o clique WhatsApp, para
//   não contar o mesmo contato duas vezes.
window.RANCHOS_ADS_CONVERSION = {
  tagId: "AW-18670066631",
  whatsappSendTo: "AW-18670066631/Fr4rCOrqotodEMe3ysZF",
  orcamentoSendTo: "AW-18670066631/7cevCO3qotodEMe3ysZF"
};

(function () {
  var cfg = window.RANCHOS_ADS_CONVERSION;
  window.dataLayer = window.dataLayer || [];
  window.gtag = window.gtag || function () { window.dataLayer.push(arguments); };
  window.gtag("js", new Date());
  window.gtag("config", cfg.tagId);
  var s = document.createElement("script");
  s.async = true;
  s.src = "https://www.googletagmanager.com/gtag/js?id=" + cfg.tagId;
  document.head.appendChild(s);
})();

function ranchosConversion(sendTo, label) {
  if (sendTo && typeof window.gtag === "function") {
    window.gtag("event", "conversion", { send_to: sendTo, event_label: label });
  }
}

window.trackOrcamentoConfigurador = function (source) {
  ranchosConversion(window.RANCHOS_ADS_CONVERSION.orcamentoSendTo, source || "configurador");
};

window.trackWhatsAppClick = function (source) {
  // O configurador/modelo chama trackWhatsAppClick("configurador-ou-modelo")
  // antes de abrir o wa.me via window.open (não é clique em link), então
  // esse caminho dispara só a conversão de orçamento.
  if (source === "configurador-ou-modelo") {
    window.trackOrcamentoConfigurador(source);
    return;
  }
  ranchosConversion(window.RANCHOS_ADS_CONVERSION.whatsappSendTo, source || "whatsapp");
};

document.addEventListener("click", function (event) {
  var link = event.target.closest ? event.target.closest('a[href*="wa.me"]') : null;
  if (link) window.trackWhatsAppClick("link-whatsapp");
});
