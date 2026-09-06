const letterBtn = document.getElementById("letterBtn");
const screenLetter = document.getElementById("screenLetter");
const screenText = document.getElementById("screenText");
const backBtn = document.getElementById("backBtn");

const music = document.getElementById("bgMusic");
const typeText = document.getElementById("typeText");

const message = `happy 1 month, nathalie ! <3

it’s crazy that it’s already been a month. i really appreciate every little effort you make, even the things you think i don’t notice
you have such a caring heart, and i hope you know how much that matters.

please don’t ever think you’re too much or hard to love. you deserve to be cared for, understood, and reassured, especially on the days when things feel heavy. 
you never have to be perfect with me, just be you.
i’ll always be on your side and i’ll always care for you, no matter what. i’m really grateful i got to know you.
It’s you. It’s always been you HEHE.`;


/* TYPEWRITER (slow + punctuation pauses) */
function typeWriter(text, baseSpeed = 60) {
  typeText.textContent = "";
  let i = 0;

  function step() {
    if (i < text.length) {
      const char = text.charAt(i);
      typeText.textContent += char;
      i++;

      let delay = baseSpeed;

      if (char === "." || char === "," || char === "\n") {
        delay = baseSpeed * 4;
      }

      setTimeout(step, delay);
    }
  }

  step();
}


/* LETTER CLICK */
letterBtn.addEventListener("click", () => {
  screenLetter.classList.add("hidden");
  screenText.classList.remove("hidden");

  typeWriter(message);

  music.volume = 0;
  music.play();

  let v = 0;
  const fade = setInterval(() => {
    v += 0.05;
    music.volume = v;
    if (v >= 0.6) clearInterval(fade);
  }, 100);
});


/* BACK */
backBtn.addEventListener("click", () => {
  music.pause();
  music.currentTime = 0;

  screenText.classList.add("hidden");
  screenLetter.classList.remove("hidden");

  typeText.textContent = "";
});
