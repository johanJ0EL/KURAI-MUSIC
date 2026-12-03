
document.getElementById("accessMusic")
  .addEventListener("click", () => {
    alert("KURAI MUSIC: Próximamente conectaremos el acceso automático a tu biblioteca musical.");
  });


const playerScreen = document.getElementById("playerScreen");

document.getElementById("expandPlayer").onclick = () => {
  playerScreen.classList.add("open");
};

document.getElementById("closePlayer").onclick = () => {
  playerScreen.classList.remove("open");
};

document.getElementById("miniPlay").onclick = () => {
  toggleDemoPlay();
};

document.getElementById("fullPlay").onclick = () => {
  toggleDemoPlay();
};

let demoPlaying = false;

function toggleDemoPlay() {
  demoPlaying = !demoPlaying;

  document.getElementById("miniPlay").textContent =
    demoPlaying ? "Ⅱ" : "▶";

  document.getElementById("fullPlay").textContent =
    demoPlaying ? "Ⅱ" : "▶";
}

document.getElementById("favorite").onclick = function() {
  this.textContent =
    this.textContent === "♡" ? "♥" : "♡";
};
