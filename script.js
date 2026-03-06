function compartilhar(rede) {
  const url = encodeURIComponent(window.location.href);
  const texto = encodeURIComponent("Veja este site sobre pudim!");

  let link = "";

  if (rede === "whatsapp") {
    link = `https://wa.me/?text=${texto}%20${url}`;
  } else if (rede === "facebook") {
    link = `https://www.facebook.com/sharer/sharer.php?u=${url}`;
  } else if (rede === "twitter") {
    link = `https://twitter.com/intent/tweet?text=${texto}&url=${url}`;
  }

  window.open(link, "_blank");
}