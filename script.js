
// ==========================================
// CONFIGURACIÓN DE WHATSAPP
// ==========================================
// Número de Colombia: indicativo 57 + número.
const WHATSAPP_NUMBER = "3113377313";


// ==========================================
// APERTURA DE LA INVITACIÓN
// ==========================================

const openButton = document.getElementById("openInvite");

openButton.addEventListener("click", () => {
  openButton.classList.add("opened");
  openButton.disabled = true;

  // Iniciar música después de la interacción.
  document.dispatchEvent(new Event("start-background-music"));

  setTimeout(() => {
    document.getElementById("welcome").classList.add("hidden");
    document.getElementById("page").classList.remove("hidden");
    document.getElementById("page").classList.add("is-revealed");

    window.scrollTo({
      top: 0,
      behavior: "smooth"
    });
  }, 850);
});


// ==========================================
// CUENTA REGRESIVA
// ==========================================

const eventDate = new Date("2026-12-12T17:00:00-05:00").getTime();

function updateCountdown() {
  const distance = eventDate - Date.now();

  if (distance <= 0) {
    ["days", "hours", "minutes", "seconds"].forEach(id => {
      document.getElementById(id).textContent = "0";
    });
    return;
  }

  document.getElementById("days").textContent =
    Math.floor(distance / 86400000);

  document.getElementById("hours").textContent =
    String(Math.floor(distance % 86400000 / 3600000)).padStart(2, "0");

  document.getElementById("minutes").textContent =
    String(Math.floor(distance % 3600000 / 60000)).padStart(2, "0");

  document.getElementById("seconds").textContent =
    String(Math.floor(distance % 60000 / 1000)).padStart(2, "0");
}

updateCountdown();
setInterval(updateCountdown, 1000);


// ==========================================
// CONTADOR DE PERSONAS
// ==========================================

let guests = 1;

const output = document.getElementById("guestCount");

document.getElementById("minus").addEventListener("click", () => {
  guests = Math.max(1, guests - 1);
  output.textContent = guests;
});

document.getElementById("plus").addEventListener("click", () => {
  guests = Math.min(20, guests + 1);
  output.textContent = guests;
});


// ==========================================
// OPCIONES DE ASISTENCIA
// ==========================================

document.querySelectorAll('input[name="attendance"]').forEach(radio => {

  radio.addEventListener("change", () => {

    const yes = document.querySelector(
      'input[name="attendance"]:checked'
    ).value.startsWith("Sí");

    document.getElementById("minus").disabled = !yes;
    document.getElementById("plus").disabled = !yes;

    if (!yes) {
      guests = 0;
      output.textContent = "0";
    } else if (guests === 0) {
      guests = 1;
      output.textContent = "1";
    }

  });

});


// ==========================================
// CONFIRMACIÓN DE ASISTENCIA POR WHATSAPP
// ==========================================

document.getElementById("rsvpForm").addEventListener("submit", e => {

  e.preventDefault();

  const name = document.getElementById("guestName").value.trim();

  const attendance = document.querySelector(
    'input[name="attendance"]:checked'
  ).value;

  const message = document.getElementById("message").value.trim();

  const people = attendance.startsWith("Sí") ? guests : 0;

  // Mensaje organizado para WhatsApp.
  const lines = [
    "CONFIRMACIÓN DE ASISTENCIA ",
    "",
    "",
    " NOMBRE DEL INVITADO",
    name,
    "",
    " CONFIRMACIÓN DE ASISTENCIA",
    attendance,
    "",
    " NÚMERO DE PERSONAS",
    `${people} ${people === 1 ? "persona" : "personas"}`,
    ...(message ? ["", " MENSAJE", message] : []),
    "",
    "¡Gracias por acompañarnos en este día tan especial! "
  ];

  // Mostrar confirmación en la página.
  document.getElementById("success").classList.remove("hidden");

  // Validar número de WhatsApp.
  if (!/^\d{10,15}$/.test(WHATSAPP_NUMBER)) {
    alert("Configura correctamente el número de WhatsApp en script.js.");
    return;
  }

  // Abrir WhatsApp con el mensaje organizado.
  const whatsappURL =
    `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(lines.join("\n"))}`;

  window.open(whatsappURL, "_blank", "noopener");

});


// ==========================================
// AUDIO DE FONDO: archivo MP3 incluido
// ==========================================

(() => {
  const button = document.getElementById("musicToggle");
  const audio = document.getElementById("backgroundAudio");

  if (!button || !audio) return;

  const label = button.querySelector(".music-label");

  async function startMusic() {
    try {
      await audio.play();
      button.classList.add("is-playing");
      button.setAttribute("aria-pressed", "true");
      button.setAttribute("aria-label", "Pausar música de fondo");
      label.textContent = "Pausar música";
    } catch (error) {
      // El navegador puede bloquear la reproducción hasta una interacción.
      button.classList.remove("is-playing");
      button.setAttribute("aria-pressed", "false");
      button.setAttribute("aria-label", "Activar música de fondo");
      label.textContent = "Activar música";
    }
  }

  function stopMusic() {
    audio.pause();
    button.classList.remove("is-playing");
    button.setAttribute("aria-pressed", "false");
    button.setAttribute("aria-label", "Activar música de fondo");
    label.textContent = "Activar música";
  }

  // Reproducir el MP3 al abrir el sobre (gesto del usuario).
  document.addEventListener("start-background-music", startMusic);

  // Control manual de reproducción/pausa.
  button.addEventListener("click", () => {
    if (audio.paused) {
      startMusic();
    } else {
      stopMusic();
    }
  });

  // Mantener el botón sincronizado si el audio termina o falla.
  audio.addEventListener("pause", () => {
    if (!audio.ended) {
      button.classList.remove("is-playing");
      button.setAttribute("aria-pressed", "false");
      button.setAttribute("aria-label", "Activar música de fondo");
      label.textContent = "Activar música";
    }
  });
})();
