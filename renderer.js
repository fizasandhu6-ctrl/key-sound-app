const input = document.getElementById("box");
const volumeControl = document.getElementById("volume");

let soundOn = true;
let currentPack = "mech";

// 🔊 Sound packs
const sounds = {
  mech: [
    new Audio("faaahh/chicken-on-tree-screaming.mp3"),
    new Audio("faaahh/fart.mp3"),
    new Audio("faaahh/myinstants.mp3"),
    
  ],
  soft: [
    new Audio("faaahh/chicken-on-tree-screaming.mp3"),
    new Audio("faaahh/fart.mp3")
  ]
};

// 🔁 Set volume
function updateVolume() {
  Object.values(sounds).flat().forEach(sound => {
    sound.volume = volumeControl.value;
  });
}

volumeControl.addEventListener("input", updateVolume);

// 🎯 Change sound pack
function setPack(pack) {
  currentPack = pack;
}

// 🔇 Toggle sound
function toggleSound() {
  soundOn = !soundOn;
}

// ⌨️ Typing sound
input.addEventListener("keydown", () => {
  if (!soundOn) return;

  const soundArray = sounds[currentPack];
  const sound = soundArray[Math.floor(Math.random() * soundArray.length)];

  sound.currentTime = 0;
  sound.play();
});