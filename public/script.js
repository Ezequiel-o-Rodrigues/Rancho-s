// Medição Ranchos 2 Irmãos — contador próprio de clique no WhatsApp.
// Quando a conta do Google Ads do Rancho existir, preencha sendTo com
// "AW-XXXXXXXXX/rotulo" da ação "Clique WhatsApp - Site" dessa conta e
// carregue a gtag correspondente. Sem sendTo, nada é enviado.
window.RANCHOS_ADS_CONVERSION = { sendTo: "" };

window.trackWhatsAppClick = function (source) {
  var cfg = window.RANCHOS_ADS_CONVERSION;
  if (cfg && cfg.sendTo && typeof window.gtag === "function") {
    window.gtag("event", "conversion", { send_to: cfg.sendTo, event_label: source || "whatsapp" });
  }
};

document.addEventListener("click", function (event) {
  var link = event.target.closest ? event.target.closest('a[href*="wa.me"]') : null;
  if (link) window.trackWhatsAppClick("link-whatsapp");
});
