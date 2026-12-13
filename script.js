const form = document.querySelector("#clip-form");
const input = document.querySelector("#youtube-url");
const note = document.querySelector("#form-note");

form.addEventListener("submit", (event) => {
  event.preventDefault();

  const value = input.value.trim();
  const button = form.querySelector("button");
  const isYouTube = /^(https?:\/\/)?(www\.)?(youtube\.com|youtu\.be)\//i.test(value);

  if (!isYouTube) {
    note.textContent = "Please paste a valid YouTube video link";
    note.style.color = "#c94f35";
    input.focus();
    return;
  }

  button.disabled = true;
  button.innerHTML = "Generating <span>•••</span>";
  note.textContent = "Analyzing your video...";
  note.style.color = "#77776f";

  window.setTimeout(() => {
    button.disabled = false;
    button.innerHTML = "Generate clips <span>→</span>";
    note.textContent = "Your clip workspace is ready";
    note.style.color = "#6f8912";
  }, 1800);
});
