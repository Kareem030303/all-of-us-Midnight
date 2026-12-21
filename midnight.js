let alive = { Oliver: true, Willson: true, Nicole: true, Sasha: true };
let protectedChars = ["Willson", "Sasha"];
let sashaPairedWith = "Willson", timer = null;

function setScene(title, text, btns, note = "") {
  document.getElementById("scene-title").innerText = title;
  document.getElementById("story-text").innerHTML = text;
  document.getElementById("choices").innerHTML = btns;
  if (note) document.getElementById("butterfly").innerText = "🦋 " + note;
}

function kill(name) {
  if (protectedChars.includes(name) || !alive[name]) return; // Willson & Sasha cannot die!
  alive[name] = false;
  let b = document.getElementById("status-" + name);
  b.className = "char-badge dead";
  b.innerText = name + ": DECEASED";
}

function stopTimer() {
  if (timer) { clearInterval(timer); timer = null; }
  document.getElementById("timer-display").innerText = "";
  document.getElementById("dont-move-zone").style.display = "none";
}

function prologue() {
  setScene("Prologue: Midnight in Santa Fe",
    "<p>18 years old and days away from leaving for college, twin brothers <strong>Oliver & Willson</strong> and twin sisters <strong>Nicole & Sasha</strong> are on a midnight double date in Santa Fe, New Mexico—when an escaped <strong>Humonger</strong> (50% human, 25% tiger, 25% monkey) corners them!</p>",
    `<button onclick="ch1()">Start Chapter 1</button>`);
}

function ch1() {
  setScene("Chapter 1: Canyon Road Blackout",
    "<p>A Humonger drops onto the adobe courtyard wall! Oliver clenches his fists ready to fight, Willson spots a table to crawl under, and tiny Sasha blends into the shadows—ready to mirror whoever she follows. Who does Sasha pair up with?</p>",
    `<button onclick="sashaPairedWith='Willson';ch2('Sasha mirrored Willson\\'s stealth!')">Follow Willson under the tables</button>
     <button onclick="sashaPairedWith='Oliver';ch2('Sasha mirrored Oliver\\'s combat!')">Back up Oliver to fight</button>`);
}

function ch2(note) {
  setScene("Chapter 2: Crawl & Distract",
    "<p>The Humonger sniffs the courtyard. Willson grabs a glass bottle to throw as a distraction—while Oliver wants to rush it head-on before it's weakened!</p>",
    `<button onclick="ch2Distract()">Willson throws bottle & crawls low</button>
     <button onclick="ch2Brawl()">Let Oliver charge in pure rage!</button>`, note);
}

function ch2Distract() {
  let bonus = sashaPairedWith === "Willson" ? " Tiny Sasha slips past even quieter than Willson, unlocking the side gate!" : "";
  setScene("Chapter 2: Ghosted", `<p>The Humonger lunges at the shattered bottle while Willson crawls safely underneath.${bonus}</p>`, `<button onclick="ch3()">Chapter 3</button>`);
}

function ch2Brawl() {
  if (sashaPairedWith === "Oliver") {
    setScene("Chapter 2: Twin Fury", "<p>Oliver swings wildly, and Sasha mirrors his strikes even faster from its blind spot—forcing the Humonger back so Oliver barely survives!</p>", `<button onclick="ch3()">Chapter 3</button>`);
  } else {
    kill("Oliver");
    setScene("Chapter 2: Outmatched Alone", "<p>Without water, fire, or backup, Oliver's pure rage leads him straight into the Humonger's tiger speed—Oliver doesn't survive!</p>", `<button onclick="ch3()">Chapter 3</button>`, "Oliver died fighting alone.");
  }
}

function ch3() {
  setScene("Chapter 3: Nicole's Tactical Call",
    "<p>Inside the dark Santa Fe gallery, the Humonger stands near an indoor fountain with its back turned. Nicole reads the moment carefully. What is the tactical move?</p>",
    `<button onclick="ch3Smart()">Splash fountain water & strike from behind</button>
     <button onclick="ch3Bad()">Make noise to lure it forward</button>`);
}

function ch3Smart() {
  setScene("Chapter 3: Tactical Knockout", "<p>Nicole splashes water to short-circuit its tri-species brain and lands a clean rear strike—dropping the Humonger cold!</p>", `<button onclick="ch4()">Chapter 4</button>`, "Nicole made the right tactical call.");
}

function ch3Bad() {
  kill("Nicole");
  setScene("Chapter 3: Fatal Misread", "<p>Calling it forward without weakening it triggers its full bite force—Nicole doesn't make it!</p>", `<button onclick="ch4()">Chapter 4</button>`, "Nicole was caught.");
}

function ch4() {
  setScene("Chapter 4: Midnight Stillness",
    "<p> sirens echo in the distance as the Humonger wakes up inches from Willson and Sasha's hiding spot! FREEZE!</p>",
    `<button onclick="dontMove4()">HOLD STILL (4s)</button>`);
}

function dontMove4() {
  document.getElementById("choices").innerHTML = "";
  let z = document.getElementById("dont-move-zone"), t = 4, failed = false;
  z.style.display = "block"; z.innerText = `🤫 DON'T MOVE! (${t}s)`;
  function fail() {
    if (failed) return; failed = true; clean();
    setScene("Chapter 4: Narrow Escape", "<p>A twitch alerts the Humonger—Willson & Sasha barely dive behind a steel door as it slams shut!</p>", `<button onclick="ch5()">Chapter 5</button>`);
  }
  function clean() { stopTimer(); window.removeEventListener("mousemove", fail); window.removeEventListener("touchstart", fail); }
  setTimeout(() => {
    if (failed) return;
    window.addEventListener("mousemove", fail); window.addEventListener("touchstart", fail);
    timer = setInterval(() => {
      if (--t > 0) z.innerText = `🤫 DON'T MOVE! (${t}s)`;
      else { clean(); setScene("Chapter 4: Invisible", "<p>Willson and tiny Sasha vanish into the dark without a sound!</p>", `<button onclick="ch5()">Chapter 5</button>`); }
    }, 1000);
  }, 600);
}

function ch5() {
  let count = Object.values(alive).filter(Boolean).length;
  setScene(`Finale: ${count}/4 Survived Santa Fe`,
    `<p>Smoke clears over Santa Fe at 1:00 AM. Willson and Sasha step out into the empty street${count === 4 ? " alongside Oliver and Nicole—all four making it out together!" : ", shaken by the twins they lost tonight."}</p>
     <p>Suddenly, a mysterious man dressed completely in black steps out of the shadows, adjusting his gloves. He looks straight at Willson and Sasha and says:</p>
     <p style="color:#4ea8de;font-size:18px;font-weight:bold;">"Let's talk about my brothers... Jonah and Michael."</p>`,
    `<button style="background:#000;border:1px solid #4ea8de;" onclick="cutToBlack()">[ CUT TO BLACK ]</button>`);
}

function cutToBlack() {
  document.body.innerHTML = `<div style="height:90vh;display:flex;flex-direction:column;justify-content:center;align-items:center;text-align:center;">
    <h1 style="color:#fff;letter-spacing:4px;">ALL OF US: MIDNIGHT</h1>
    <p style="color:#666;margin-top:10px;">To Be Continued...</p>
    <button style="margin-top:30px;background:#222;color:#aaa;border:1px solid #444;padding:10px 18px;cursor:pointer;" onclick="location.reload()">Play Again</button>
  </div>`;
}

prologue();
