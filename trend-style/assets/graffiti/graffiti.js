(function () {
  const playBtn = document.getElementById("graf-play-btn");
  const nextBtn = document.getElementById("graf-next-btn");
  const trackName = document.getElementById("graf-track-name");
  const progress = document.getElementById("graf-progress");
  if (!playBtn || !nextBtn || !trackName || !progress) return;

  const tracks = [
    { name: "Block Party Break — 94 BPM", width: "48%" },
    { name: "Subway Echo — 88 BPM", width: "72%" },
    { name: "Rooftop Cypher — 98 BPM", width: "28%" },
  ];
  let idx = 0;
  let playing = false;

  playBtn.addEventListener("click", () => {
    playing = !playing;
    playBtn.textContent = playing ? "Pause" : "Play / Pause";
  });

  nextBtn.addEventListener("click", () => {
    idx = (idx + 1) % tracks.length;
    trackName.textContent = tracks[idx].name;
    progress.style.width = tracks[idx].width;
  });
})();
