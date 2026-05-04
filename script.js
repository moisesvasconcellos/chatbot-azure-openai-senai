const secaoConversa = document.getElementById("div_conversa");
const pergunta = document.getElementById("pergunta");

function addMessageToChat(className, messageContent) {
  secaoConversa.innerHTML += `
    <div class="div_card_conversa ${className}">
      <p>${messageContent}</p>
    </div>
  `;
  secaoConversa.scrollTop = secaoConversa.scrollHeight;
}

function callAzureOpenAI(perguntaUsuario) {
  fetch("http://localhost:3000/chat", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ pergunta: perguntaUsuario }),
  })
    .then((res) => res.json())
    .then((data) => {
      if (data.error) {
        // ✅ MOSTRA ERRO DO BACKEND
        addMessageToChat("div_card_conversa_chat", data.error);
      } else if (data.choices) {
        addMessageToChat(
          "div_card_conversa_chat",
          data.choices[0].message.content
        );
      } else {
        addMessageToChat("div_card_conversa_chat", "Erro na resposta da IA");
        console.log(data);
      }
    })
    .catch((err) => {
      addMessageToChat("div_card_conversa_chat", "Erro: " + err.message);
    });
}

document.querySelector("form").addEventListener("submit", (event) => {
  event.preventDefault();

  const userMessage = pergunta.value.trim();
  if (!userMessage) return;

  addMessageToChat("div_card_conversa_usuario", userMessage);

  callAzureOpenAI(userMessage);

  pergunta.value = "";
});