(function () {
  const btn = document.getElementById("anthro-wave-btn");
  const mood = document.getElementById("anthro-mood");
  if (!btn || !mood) return;

  const moods = ["Feeling: Curious", "Feeling: Cheerful", "Feeling: Playful"];
  let idx = 0;

  btn.addEventListener("click", () => {
    idx = (idx + 1) % moods.length;
    mood.textContent = moods[idx];
  });
})();
