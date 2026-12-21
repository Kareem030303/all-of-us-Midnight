// --- ALL OF US: MIDNIGHT ACT II (CHAPTERS 5–10 + HORROR AUDIO) ---
let audioCtx = null, mQueue = [], mNotes = [], mNext = null;

function playTone(freq, type, dur, vol = 0.2) {
  try {
    if (!audioCtx) audioCtx = new (window.AudioContext || window.webkitAudioContext)();
    if (audioCtx.state === "suspended") audioCtx.resume();
    let o = audioCtx.createOscillator(), g = audioCtx.createGain();
    o.type = type; o.frequency.setValueAtTime(freq, audioCtx.currentTime);
    g.gain.setValueAtTime(vol, audioCtx.currentTime);
    g.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + dur);
    o.connect(g); g.connect(audioCtx.destination); o.start(); o.stop(audioCtx.currentTime + dur);
  } catch (e) {}
}

const _origKillM = kill;
kill = function(name) {
  if (!protectedChars.includes(name) && alive[name]) {
    playTone(105, "sawtooth", 0.7, 0.35);
    setTimeout(() => playTone(70, "square", 0.6, 0.3), 80);
  }
  _origKillM(name);
};

document.addEventListener("click", (e) => { if (e.target.tagName === "BUTTON") playTone(230, "sine", 0.08, 0.12); });
setInterval(() => { if (timer) { playTone(65, "sine", 0.15, 0.3); setTimeout(() => playTone(55, "sine", 0.2, 0.25), 160); } }, 900);

function runTwinsTurn(title, intro, actions, nextFn) {
  mNotes = []; mNext = nextFn;
  mQueue = Object.keys(actions).filter(n => alive[n]);
  if (!mQueue.length) { nextFn(); return; }
  nextTwin(title, intro, actions);
}

function nextTwin(title, intro, actions) {
  if (!mQueue.length) {
    setScene(title + " — Recap", `<p>${mNotes.join("<br>")}</p>`, `<button onclick="mNext()">Continue</button>`);
    return;
  }
  let name = mQueue.shift(), opts = actions[name];
  window._mOpts = opts; window._mTitle = title; window._mIntro = intro; window._mActions = actions; window._mName = name;
  let btns = opts.map((o, i) => `<button onclick="pickTwin(${i})">${o.label}</button>`).join("");
  setScene(`${title} — ${name}'s Turn`, `<p>${intro}</p><p><strong>What does ${name} do?</strong></p>`, btns);
}

function pickTwin(i) {
  let o = window._mOpts[i];
  if (o.die) kill(window._mName);
  mNotes.push(`<strong>${window._mName}:</strong> ${o.result}`);
  nextTwin(window._mTitle, window._mIntro, window._mActions);
}

// CHAPTER 5
function ch5Midnight() {
  runTwinsTurn("Chapter 5: Santa Fe Plaza Clocktower",
    "Midnight bells chime across Santa Fe Plaza as two Humongers stalk the historic adobe arches!",
    {
      Oliver: [
        { label: "Wait for Nicole's signal before swinging", result: "Held his rage until the Humonger turned its back!" },
        { label: "Charge blindly at both Humongers", result: "Overwhelmed by tiger speed from two sides!", die: true }
      ],
      Willson: [{ label: "Crawl under the vendor tables & toss a coin", result: "Lured one Humonger completely across the plaza!" }],
      Nicole: [
        { label: "Turn on the plaza irrigation sprinklers", result: "Soaked the Humonger—stripping its smarts & bite force!" },
        { label: "Run across the open courtyard", result: "Caught in the open before reaching cover!", die: true }
      ],
      Sasha: [{ label: "Mirror Willson's crawl—even quieter", result: "Slipped past unseen and unlocked the church cellar!" }]
    }, ch6Midnight);
}

// CHAPTER 6
function ch6Midnight() {
  runTwinsTurn("Chapter 6: The Spiral Staircase",
    "Beneath an old Santa Fe chapel, the twins find a hidden tunnel leading toward the canyon highway—guarded by a prowling Humonger!",
    {
      Oliver: [
        { label: "Sneak behind its back & deliver a knockout punch", result: "Dropped it cold with one clean rear blow!" },
        { label: "Challenge it face-to-face", result: "Caught by its full bite force!", die: true }
      ],
      Willson: [{ label: "Roll a metal candlestick down the steps", result: "Sent it sprinting down the wrong tunnel!" }],
      Nicole: [{ label: "Grab an emergency road flare for the canyon", result: "Packed firelight for the final stretch!" }],
      Sasha: [{ label: "Follow Nicole's lead & bar the iron gate", result: "Locked the tunnel behind them with zero noise!" }]
    }, ch7Midnight);
}

// CHAPTER 7 (5-SECOND DON'T MOVE)
function ch7Midnight() {
  setScene("Chapter 7: Midnight Rail Yard",
    "<p>Passing freight cars rattle the tracks as a Humonger drops onto the railcar roof inches above them! FREEZE COMPLETELY STILL!</p>",
    `<button onclick="dontMove7()">HOLD BREATH (5s)</button>`);
}

function dontMove7() {
  document.getElementById("choices").innerHTML = "";
  let z = document.getElementById("dont-move-zone"), t = 5, failed = false;
  z.style.display = "block"; z.innerText = `🤫 DON'T MOVE! (${t}s)`;
  function fail() {
    if (failed) return; failed = true; clean();
    if (alive.Nicole) { kill("Nicole"); setScene("Chapter 7: Spotted!", "<p>A twitch drew its lunge—Nicole pushed Sasha out of the way and took the hit!</p>", `<button onclick="ch8Midnight()">Chapter 8</button>`); }
    else if (alive.Oliver) { kill("Oliver"); setScene("Chapter 7: Spotted!", "<p>A twitch drew its lunge—Oliver swung back to protect Willson and fell!</p>", `<button onclick="ch8Midnight()">Chapter 8</button>`); }
    else setScene("Chapter 7: Close Call", "<p>Willson and Sasha narrowly roll beneath the train car as it leaps away!</p>", `<button onclick="ch8Midnight()">Chapter 8</button>`);
  }
  function clean() { stopTimer(); window.removeEventListener("mousemove", fail); window.removeEventListener("touchstart", fail); }
  setTimeout(() => {
    if (failed) return;
    window.addEventListener("mousemove", fail); window.addEventListener("touchstart", fail);
    timer = setInterval(() => {
      if (--t > 0) z.innerText = `🤫 DON'T MOVE! (${t}s)`;
      else { clean(); setScene("Chapter 7: Silent as Midnight", "<p>Not a muscle moved—the Humonger vanishes over the boxcars!</p>", `<button onclick="ch8Midnight()">Chapter 8</button>`); }
    }, 1000);
  }, 600);
}

// CHAPTER 8
function ch8Midnight() {
  runTwinsTurn("Chapter 8: Sangre de Cristo Canyon",
    "One mile from the main highway, rain begins falling over Santa Fe—weakening the Humonger's tri-species instincts as it makes one last ambush!",
    {
      Oliver: [
        { label: "Beat the rain-weakened Humonger down from behind", result: "Unleashed his pent-up rage and knocked it out cold!" },
        { label: "Rush into its jaws before the rain hits", result: "Struck down moments before the storm broke!", die: true }
      ],
      Willson: [{ label: "Throw a flare into the brush to blind it", result: "Disoriented its tiger vision completely!" }],
      Nicole: [{ label: "Guide the group to the highway guardrail", result: "Kept everyone together through the storm!" }],
      Sasha: [{ label: "Mirror whoever is injured & help them out", result: "Got everyone onto the main road safely!" }]
    }, ch9Midnight);
}

// CHAPTER 9 & CHAPTER 10 FINALE
function ch9Midnight() {
  setScene("Chapter 9: 1:00 AM — The Highway",
    "<p>Rain washes over the empty Santa Fe road. Siren lights glow miles away—you survived the Humongers, whether all four twins made it or only Willson and Sasha walked out...</p>",
    `<button onclick="ch10Finale()">Continue to Chapter 10 (Finale)</button>`);
}

function ch10Finale() {
  let count = Object.values(alive).filter(Boolean).length;
  setScene(`Chapter 10: ${count}/4 Survived Santa Fe`,
    `<p>Willson and Sasha stand beneath the flickering streetlight${count === 4 ? " alongside Oliver and Nicole—all four surviving their last night before college!" : ", haunted by the twin they couldn't save."}</p>
     <p>Suddenly, a mysterious man dressed completely in black steps out of the shadows, adjusting his gloves. He looks straight at Willson and Sasha and says:</p>
     <p style="color:#4ea8de;font-size:18px;font-weight:bold;">"Let's talk about my brothers... Jonah and Michael."</p>`,
    `<button style="background:#000;border:1px solid #4ea8de;" onclick="cutToBlack()">[ CUT TO BLACK ]</button>`);
}

// Hook automatically after Chapter 4 without touching midnight.js!
const _origCh4M = ch4;
ch4 = function() {
  setScene("Chapter 4: Midnight Stillness",
    "<p>Sirens echo across Santa Fe as the Humonger wakes up inches away! FREEZE—and prepare to push deeper into Chapters 5–10!</p>",
    `<button onclick="dontMove4New()">HOLD STILL (4s)</button>`);
};

function dontMove4New() {
  document.getElementById("choices").innerHTML = "";
  let z = document.getElementById("dont-move-zone"), t = 4, failed = false;
  z.style.display = "block"; z.innerText = `🤫 DON'T MOVE! (${t}s)`;
  function fail() {
    if (failed) return; failed = true; clean();
    setScene("Chapter 4: Narrow Escape", "<p>A twitch alerts the Humonger—Willson & Sasha dive through the plaza gate into Chapter 5!</p>", `<button onclick="ch5Midnight()">Chapter 5</button>`);
  }
  function clean() { stopTimer(); window.removeEventListener("mousemove", fail); window.removeEventListener("touchstart", fail); }
  setTimeout(() => {
    if (failed) return;
    window.addEventListener("mousemove", fail); window.addEventListener("touchstart", fail);
    timer = setInterval(() => {
      if (--t > 0) z.innerText = `🤫 DON'T MOVE! (${t}s)`;
      else { clean(); setScene("Chapter 4: Invisible", "<p>Willson and tiny Sasha vanish into Santa Fe Plaza without a sound!</p>", `<button onclick="ch5Midnight()">Chapter 5</button>`); }
    }, 1000);
  }, 600);
}
