function updateClock() {
  const now = new Date();

  let hours = String(now.getHours()).padStart(2, "0");
  let minutes = String(now.getMinutes()).padStart(2, "0");
  let seconds = String(now.getSeconds()).padStart(2, "0");

  const timeString = `${hours}:${minutes}:${seconds}`;

  // Animate digits
  const timeEl = document.getElementById("time");
  timeEl.innerHTML = timeString
    .split("")
    .map((char) => `<span>${char}</span>`)
    .join("");

  const options = {
    weekday: "long",
    year: "numeric",
    month: "long",
    day: "numeric",
  };

  document.getElementById("date").textContent = now.toLocaleDateString(
    undefined,
    options,
  );
}

setInterval(updateClock, 1000);
updateClock();
