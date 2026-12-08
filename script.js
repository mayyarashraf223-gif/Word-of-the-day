const words = [
  {
    word: "Serendipity",
    phonetic: "/ˌserənˈdipədē/",
    definition: "The occurrence of happy or beneficial discoveries by chance.",
    part: "noun",
    example: "Finding that tiny bookshop on our rainy walk was pure serendipity.",
    etymology: "Coined in 1754 by Horace Walpole, inspired by a Persian fairy tale called The Three Princes of Serendip.",
  },
  {
    word: "Petrichor",
    phonetic: "/ˈpetrīˌkôr/",
    definition: "A pleasant, earthy smell that follows rain falling on dry soil.",
    part: "noun",
    example: "The petrichor drifting through the open window made the whole room feel alive.",
    etymology: "Coined in 1964 from Greek petra, meaning ‘stone,’ and ichor, the fluid in Greek mythology that flowed through the gods.",
  },
  {
    word: "Luminous",
    phonetic: "/ˈloōmənəs/",
    definition: "Full of or shedding light; bright or shining, especially in the dark.",
    part: "adjective",
    example: "Fireflies made the garden look luminous beneath the summer stars.",
    etymology: "From Latin luminosus, meaning ‘full of light,’ based on lumen, ‘light.’",
  }
];

const dayIndex = Math.floor(Date.now() / 86400000) % words.length;
const current = words[dayIndex];

const elements = {
  word: document.querySelector("#wordName"),
  phonetic: document.querySelector("#phonetic"),
  definition: document.querySelector("#definition"),
  part: document.querySelector("#partOfSpeech"),
  example: document.querySelector("#example"),
  etymology: document.querySelector("#etymology"),
  date: document.querySelector("#todayDate"),
  toast: document.querySelector("#toast")
};

elements.word.textContent = current.word;
elements.phonetic.textContent = current.phonetic;
elements.definition.textContent = current.definition;
elements.part.textContent = current.part;
elements.example.textContent = `“${current.example}”`;
elements.etymology.textContent = current.etymology;

elements.date.textContent = new Intl.DateTimeFormat("en-US", {
  weekday: "long",
  month: "long",
  day: "numeric",
  year: "numeric"
}).format(new Date());

function showToast(message) {
  elements.toast.textContent = message;
  elements.toast.classList.add("show");
  clearTimeout(showToast.timer);
  showToast.timer = setTimeout(() => elements.toast.classList.remove("show"), 2200);
}

const savedKey = `saved-${current.word}`;
const saveButton = document.querySelector("#saveButton");

function setSaved(saved) {
  saveButton.classList.toggle("saved", saved);
  saveButton.querySelector("span").textContent = saved ? "Word saved" : "Save word";
}

setSaved(localStorage.getItem(savedKey) === "true");

saveButton.addEventListener("click", () => {
  const saved = localStorage.getItem(savedKey) !== "true";
  localStorage.setItem(savedKey, String(saved));
  setSaved(saved);
  showToast(saved ? "Added to your saved words" : "Removed from your saved words");
});

document.querySelector("#shareButton").addEventListener("click", async () => {
  const text = `Today's word: ${current.word} — ${current.definition}`;
  try {
    if (navigator.share) {
      await navigator.share({ title: "Word of the Day", text });
    } else {
      await navigator.clipboard.writeText(text);
      showToast("Copied to clipboard");
    }
  } catch (error) {
    if (error.name !== "AbortError") showToast("Could not share this word");
  }
});

document.querySelector("#soundButton").addEventListener("click", () => {
  if (!("speechSynthesis" in window)) {
    showToast("Pronunciation is not available in this browser");
    return;
  }
  speechSynthesis.cancel();
  const utterance = new SpeechSynthesisUtterance(current.word);
  utterance.rate = 0.82;
  speechSynthesis.speak(utterance);
});

document.querySelector("#themeButton").addEventListener("click", () => {
  document.body.classList.toggle("dark");
  localStorage.setItem("theme", document.body.classList.contains("dark") ? "dark" : "light");
});

if (localStorage.getItem("theme") === "dark") document.body.classList.add("dark");

document.querySelector("#calendarButton").addEventListener("click", () => {
  showToast("You’re reading today’s edition");
});
