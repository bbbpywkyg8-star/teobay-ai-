const form = document.getElementById("chat-form");
const input = document.getElementById("message");
const messages = document.getElementById("messages");

function addMessage(text, type) {
  const div = document.createElement("div");
  div.className = "message " + type;
  div.textContent = text;
  messages.appendChild(div);
}

form.addEventListener("submit", async (e) => {
  e.preventDefault();

  const message = input.value.trim();
  if (!message) return;

  addMessage("Sen: " + message, "user");
  input.value = "";

  addMessage("Chatgtt düşünüyor...", "bot");

  try {
    const response = await fetch("/api/chat", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ message })
    });

    const data = await response.json();

    messages.lastChild.remove();

    if (!response.ok) throw new Error(data.error);

    addMessage("Chatgtt: " + data.reply, "bot");
  } catch (error) {
    messages.lastChild.remove();
    addMessage("Bir hata oluştu. API ayarlarını kontrol et.", "bot");
  }
});
