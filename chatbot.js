// ====== GANTI 3 NILAI INI DENGAN DATA LANGFLOW KAMU ======
const LANGFLOW_URL ="http://localhost:7860/api/v1/run/b46a6b37-6e8f-4031-9c76-d976ebe116c2";
const LANGFLOW_API_KEY = "sk-TnrKRsE83CY0a7OCuZmaPKdBcbfBg5p3yZBrQ1txuDc";
const SESSION_ID = "maison-cafe-" + Math.random().toString(36).slice(2, 9);
// =========================================================

const box = document.getElementById("chatBox");
const msgs = document.getElementById("chatMessages");

document.getElementById("chatToggle").onclick = () => {
  box.classList.toggle("active");
  if (box.classList.contains("active")) document.getElementById("question").focus();
};
document.getElementById("closeChat").onclick = () => box.classList.remove("active");

function add(text, who) {
  const div = document.createElement("div");
  div.className = who;
  div.textContent = text;
  msgs.appendChild(div);
  msgs.scrollTop = msgs.scrollHeight;
  return div;
}

document.getElementById("chatForm").onsubmit = async (e) => {
  e.preventDefault();
  const input = document.getElementById("question");
  const message = input.value.trim();
  if (!message) return;

  add(message, "user-message");
  input.value = "";
  const typing = add("Maison AI sedang mengetik...", "bot-message");

  try {
    const res = await fetch(LANGFLOW_URL, {
      method: "POST",
      headers: { "Content-Type": "application/json", "x-api-key": LANGFLOW_API_KEY },
      body: JSON.stringify({
        output_type: "chat",
        input_type: "chat",
        tweaks: {},
        session_id: SESSION_ID,
        input_value: message
      })
    });
    const data = await res.json();
    typing.remove();
    const out = data?.outputs?.[0]?.outputs?.[0];
    const reply =
      out?.results?.message?.text ||
      out?.results?.message?.data?.text ||
      out?.artifacts?.message ||
      out?.messages?.[0]?.message;
    add(reply || "Maaf, Maison AI tidak dapat menjawab sekarang.", "bot-message");
  } catch {
    typing.remove();
    add("Gagal terhubung. Cek koneksi atau konfigurasi Langflow.", "bot-message");
  }
};
