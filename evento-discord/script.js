function gerarEvento() {
  const titulo = document.getElementById("titulo").value;
  const descricao = document.getElementById("descricao").value;
  const data = document.getElementById("data").value;
  const hora = document.getElementById("hora").value;

  const dateTime = new Date(`${data}T${hora}`);
  const unix = Math.floor(dateTime.getTime() / 1000);

  const timestamp = `<t:${unix}:F>`;
  const relative = `<t:${unix}:R>`;

  const mensagem = `
📢 **${titulo}**
📝 ${descricao}

📅 ${timestamp}
⏳ ${relative}

@everyone
  `;

  document.getElementById("mensagem").value = mensagem;

  document.getElementById("cardTitulo").innerText = titulo;
  document.getElementById("cardDescricao").innerText = descricao;
  document.getElementById("cardData").innerText = dateTime.toLocaleString();
}

function copiarMensagem() {
  const textarea = document.getElementById("mensagem");
  textarea.select();
  document.execCommand("copy");
  alert("Mensagem copiada!");
}

function baixarCard() {
  const card = document.getElementById("cardEvento");

  html2canvas(card).then(canvas => {
    const link = document.createElement("a");
    link.download = "evento.png";
    link.href = canvas.toDataURL();
    link.click();
  });
}
