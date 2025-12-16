const msgInput = document.getElementById("msgInput");
const messagesDiv = document.getElementById("messages");

function sendMessage() {
  if (!msgInput.value.trim()) return;

  const msgDiv = document.createElement("div");
  msgDiv.classList.add("message");
  msgDiv.textContent = msgInput.value;
  messagesDiv.appendChild(msgDiv);

  msgInput.value = "";
  messagesDiv.scrollTop = messagesDiv.scrollHeight;
}

function addEmoji(emoji) {
  msgInput.value += emoji;
  msgInput.focus();
}

function toggleTheme() {
  document.body.classList.toggle("dark");
}
