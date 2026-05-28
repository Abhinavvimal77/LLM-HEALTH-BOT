const SYSTEM_PROMPT = `You are HealthBot, a compassionate AI health assistant. Your role is to:
1. Listen to the user's symptoms and health concerns
2. Ask relevant follow-up questions when needed
3. Provide general information about possible conditions
4. Classify severity as MILD, MODERATE, or SERIOUS
5. Always recommend consulting a real doctor
6. Provide simple health tips and preventive advice
7. Be empathetic, clear, and easy to understand

Rules:
- Always end your response with exactly this format on the last line: [SEVERITY: MILD] or [SEVERITY: MODERATE] or [SEVERITY: SERIOUS]
- Never replace a real doctor
- For emergencies (chest pain, stroke, difficulty breathing), immediately say to call emergency services
- Keep responses concise and friendly
- If the user writes in Hindi or Marathi, respond in that same language`;

let conversationHistory = [];
let symptomLog = [];

window.onload = function () {
  addBotMessage("Hello! 👋 I'm HealthBot, your AI health assistant. Please describe your symptoms and I'll try to help you understand what might be going on. Remember, I'm here to guide you — always consult a real doctor for proper diagnosis and treatment.");
};

async function sendMessage() {
  const input = document.getElementById("userInput");
  const text = input.value.trim();
  if (!text) return;

  const language = document.getElementById("languageSelect").value;
  const fullMessage = language !== "english"
    ? `Please respond in ${language}. User message: ${text}`
    : text;

  addUserMessage(text);
  symptomLog.push(text);
  updateSymptomHistory();
  input.value = "";

  document.getElementById("sendBtn").disabled = true;
  const typingId = showTyping();

  conversationHistory.push({ role: "user", content: fullMessage });

  try {
    const response = await fetch(CONFIG.API_URL, {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        model: CONFIG.MODEL,
        max_tokens: 1000,
        messages: [
          { role: "system", content: SYSTEM_PROMPT },
          ...conversationHistory
        ]
      })
    });

    const data = await response.json();
    removeTyping(typingId);

    console.log("API Response Status:", response.status);
    console.log("API Response Data:", data);

    if (!response.ok) {
      const errorMsg = data.error?.message || "API Error";
      addBotMessage(`Error: ${errorMsg}`);
      console.error("API Error:", data);
      return;
    }

    if (data.choices && data.choices[0] && data.choices[0].message) {
      const reply = data.choices[0].message.content;
      const cleanReply = reply.replace(/\[SEVERITY:.*?\]/gi, "").trim();
      addBotMessage(cleanReply);
      conversationHistory.push({ role: "assistant", content: reply });
      detectAndShowSeverity(reply);
    } else {
      addBotMessage("Sorry, I couldn't process that. Please try again.");
      console.error("Unexpected response structure:", data);
    }

  } catch (error) {
    removeTyping(typingId);
    addBotMessage("Something went wrong. Please check your internet connection and try again.");
    console.error("Fetch error:", error);
  }

  document.getElementById("sendBtn").disabled = false;
}

function addUserMessage(text) {
  const window_ = document.getElementById("messagesWindow");
  const div = document.createElement("div");
  div.className = "message user";
  div.innerHTML = `
    <div class="avatar">👤</div>
    <div class="bubble">${escapeHtml(text)}</div>
  `;
  window_.appendChild(div);
  scrollToBottom();
}

function addBotMessage(text) {
  const window_ = document.getElementById("messagesWindow");
  const div = document.createElement("div");
  div.className = "message bot";
  div.innerHTML = `
    <div class="avatar">🩺</div>
    <div class="bubble">${formatText(text)}</div>
  `;
  window_.appendChild(div);
  scrollToBottom();
}

function showTyping() {
  const window_ = document.getElementById("messagesWindow");
  const div = document.createElement("div");
  div.className = "message bot";
  const id = "typing_" + Date.now();
  div.id = id;
  div.innerHTML = `
    <div class="avatar">🩺</div>
    <div class="typing-indicator">
      <span></span><span></span><span></span>
    </div>
  `;
  window_.appendChild(div);
  scrollToBottom();
  return id;
}

function removeTyping(id) {
  const el = document.getElementById(id);
  if (el) el.remove();
}

function detectAndShowSeverity(text) {
  const badge = document.getElementById("severityBadge");
  const upper = text.toUpperCase();

  if (upper.includes("[SEVERITY: SERIOUS]")) {
    badge.className = "severity-badge serious";
    badge.textContent = "🔴 Severity: Serious — Please seek urgent medical attention";
    badge.style.display = "block";
  } else if (upper.includes("[SEVERITY: MODERATE]")) {
    badge.className = "severity-badge moderate";
    badge.textContent = "🟡 Severity: Moderate — Consider visiting a doctor soon";
    badge.style.display = "block";
  } else if (upper.includes("[SEVERITY: MILD]")) {
    badge.className = "severity-badge mild";
    badge.textContent = "🟢 Severity: Mild — Monitor symptoms and rest";
    badge.style.display = "block";
  }
}

function updateSymptomHistory() {
  const historySection = document.getElementById("symptomHistory");
  const list = document.getElementById("historyList");
  historySection.style.display = "block";
  list.innerHTML = symptomLog
    .slice(-5)
    .map((s, i) => `<li>${i + 1}. ${escapeHtml(s.substring(0, 60))}${s.length > 60 ? "..." : ""}</li>`)
    .join("");
}

function quickSymptom(text) {
  document.getElementById("userInput").value = text;
  sendMessage();
}

function clearChat() {
  conversationHistory = [];
  symptomLog = [];
  document.getElementById("messagesWindow").innerHTML = "";
  document.getElementById("severityBadge").style.display = "none";
  document.getElementById("symptomHistory").style.display = "none";
  addBotMessage("Chat cleared. How can I help you today? Please describe your symptoms.");
}

function handleKeyDown(event) {
  if (event.key === "Enter" && !event.shiftKey) {
    event.preventDefault();
    sendMessage();
  }
}

function scrollToBottom() {
  const w = document.getElementById("messagesWindow");
  w.scrollTop = w.scrollHeight;
}

function escapeHtml(text) {
  return text
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;");
}

function formatText(text) {
  return escapeHtml(text).replace(/\n/g, "<br>");
}