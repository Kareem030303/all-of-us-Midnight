// --- ALL OF US: MIDNIGHT EXTRAS (CHAPTER SELECT + TROPHIES) ---
const M_TROPHIES = [
  { id: "all4", name: "🏆 Double Date Done Right (Platinum)", desc: "All 4 twins survived midnight in Santa Fe!" },
  { id: "only2", name: "💔 Two Left Standing (Gold)", desc: "Only Willson and Sasha survived until the end (2/4)." },
  { id: "quiet", name: "🤫 Shadow Twin (Silver)", desc: "Passed a Don't Move challenge without flinching." },
  { id: "cliff", name: "🖤 Blood Brothers (Gold)", desc: "Unlocked the Man in All Black cut-to-black cliffhanger." }
];

let mUnlocked = JSON.parse(localStorage.getItem("aou_midnight_trophies") || "[]");

const mToast = document.createElement("div");
mToast.style.cssText = "position:fixed;top:20px;right:20px;background:#0f141f;color:#fff;border:2px solid #4ea8de;padding:12px 18px;border-radius:8px;font-weight:bold;display:none;z-index:999;box-shadow:0 4px 15px rgba(0,0,0,0.8);";
document.body.appendChild(mToast);

function unlockMTrophy(id) {
  if (mUnlocked.includes(id)) return;
  let t = M_TROPHIES.find(x => x.id === id);
  if (!t) return;
  mUnlocked.push(id);
  localStorage.setItem("aou_midnight_trophies", JSON.stringify(mUnlocked));
  if (typeof playTone === "function") { playTone(523, "triangle", 0.15, 0.25); setTimeout(() => playTone(659, "triangle", 0.25, 0.25), 140); }
  mToast.innerHTML = `<div style="color:#4ea8de;font-size:11px;">TROPHY UNLOCKED!</div><div>${t.name}</div>`;
  mToast.style.display = "block";
  setTimeout(() => { mToast.style.display = "none"; }, 4000);
  renderMShelf();
}

// Auto-detect trophies from scenes & cliffhanger
const _mHookScene = setScene;
setScene = function(title, text, btns, note = "") {
  let count = Object.values(alive).filter(Boolean).length;
  if (title.includes("4/4 Survived")) unlockMTrophy("all4");
  if (title.includes("2/4 Survived")) unlockMTrophy("only2");
  if (title.includes("Invisible") || title.includes("Silent as Midnight")) unlockMTrophy("quiet");
  _mHookScene(title, text, btns, note);
};

const _mHookBlack = cutToBlack;
cutToBlack = function() {
  unlockMTrophy("cliff");
  _mHookBlack();
};

// Episodes Chapter Select Bar
const mEpBar = document.createElement("div");
mEpBar.style.cssText = "margin-top:22px;padding:14px;background:#0f141f;border:1px solid #222c42;border-radius:8px;";
mEpBar.innerHTML = `<div style="color:#8d99ae;font-size:12px;text-transform:uppercase;letter-spacing:1px;margin-bottom:8px;">Episodes — Chapter Select</div>`;

[
  { l: "Prologue", f: () => prologue() }, { l: "Ch 1", f: () => ch1() },
  { l: "Ch 2", f: () => ch2("Jumped via Chapter Select.") }, { l: "Ch 3", f: () => ch3() },
  { l: "Ch 4 (Don't Move)", f: () => ch4() }, { l: "Ch 5", f: () => ch5Midnight() },
  { l: "Ch 6", f: () => ch6Midnight() }, { l: "Ch 7 (Don't Move)", f: () => ch7Midnight() },
  { l: "Ch 8", f: () => ch8Midnight() }, { l: "Ch 9", f: () => ch9Midnight() },
  { l: "Ch 10 (Finale)", f: () => ch10Finale() }
].forEach(ep => {
  let b = document.createElement("button");
  b.innerText = ep.l;
  b.style.cssText = "background:#182030;color:#eef2f7;border:1px solid #2b3a55;padding:6px 10px;margin:4px 4px 0 0;font-size:12px;border-radius:4px;cursor:pointer;";
  b.onclick = () => { stopTimer(); ep.f(); };
  mEpBar.appendChild(b);
});
document.body.appendChild(mEpBar);

// Trophy Case Box
const mShelf = document.createElement("div");
mShelf.style.cssText = "margin-top:14px;padding:14px;background:#0f141f;border:1px solid #222c42;border-radius:8px;";
document.body.appendChild(mShelf);

function renderMShelf() {
  let rows = M_TROPHIES.map(t => {
    let got = mUnlocked.includes(t.id);
    return `<div style="margin:5px 0;color:${got ? "#a8dadc" : "#4a5568"};font-size:13px;">
      <strong>${got ? t.name : "🔒 Locked Trophy"}</strong> — ${got ? t.desc : "Keep playing to unlock"}
    </div>`;
  }).join("");
  mShelf.innerHTML = `<div style="color:#8d99ae;font-size:12px;text-transform:uppercase;letter-spacing:1px;margin-bottom:6px;">Midnight Trophies (${mUnlocked.length}/${M_TROPHIES.length})</div>` + rows;
}
renderMShelf();
