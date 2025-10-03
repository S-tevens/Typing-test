const typingText = document.querySelector(".typing-text p");
const input = document.querySelector(".wrapper .input-field");
const time = document.querySelector(".time span p");
const mistakes = document.querySelector(".mistake span");
const wpm = document.querySelector(".wpm span");
const cpm = document.querySelector(".cpm span");
const button = document.querySelector("button");

//set values
let timer;
let maxTime = 60;
let timeLeft = maxTime;
let charIndex = 0;
let mistake = 0;
let isTyping = false;

function loadParagraph() {
  const paragraph = [
    "The quick brown fox jumps over lazy dogs",
    "Typing fast requires focus and consistent daily practice",
    "Programming teaches patience and problem solving skills",
    "Books open doors to worlds we cannot visit",
    "Clear thoughts come from a calm and rested mind",
    "Small habits eventually build extraordinary lasting achievements",
    "Curiosity often leads to unexpected and amazing discoveries",
    "Every problem hides an opportunity waiting for action",
    "Technology changes faster than we usually anticipate",
    "Strong friendships grow slowly but last through time",
    "A bright morning always starts with positive thoughts",
    "Discipline shapes destiny more than sudden random luck",
    "Great leaders listen before they choose their path",
    "A gentle word can calm a stormy heart",
    "New ideas often sound strange before becoming normal",
    "Happiness grows when gratitude is practiced every day",
    "Knowledge is endless and curiosity keeps it alive",
    "Dreamers push the boundaries of what seems possible",
    "Hard work beats talent when talent avoids effort",
    "Time spent learning is never wasted or lost",
    "The river flows endlessly shaping rocks into sand",
    "Courage is acting even while fear still exists",
    "Success usually follows persistence through repeated small steps",
    "A good story can live for a thousand years",
    "Practice makes progress even if perfection feels unreachable",
    "Wise people learn more from failure than success",
    "The night sky inspires countless questions about existence",
    "Simple living often leads to a more peaceful life",
    "Silence sometimes speaks louder than a thousand words",
    "Effort today plants seeds for tomorrow’s strong harvest",
    "The mind is sharper when the body rests",
    "An honest mistake can still become a good lesson",
    "Great journeys always begin with a single step",
    "Listening carefully is often harder than speaking loudly",
    "Imagination creates bridges where logic finds no road",
    "The best teachers ignite curiosity instead of giving answers",
    "Laughter brings lightness to even the heaviest of days",
    "Nature quietly heals the restless heart of humanity",
    "Consistency is boring but builds extraordinary lasting results",
    "The strongest walls are broken by patient steady drops",
  ];

  const randomIndex = Math.floor(Math.random() * paragraph.length);
  typingText.innerHTML = "";

  for (const char of paragraph[randomIndex]) {
    console.log(char);
    typingText.innerHTML += `<span>${char}</span>`;
  }
  typingText.querySelectorAll("span")[0].classList.add("active");
  document.addEventListener("keydown", () => input.focus());
  typingText.addEventListener("click", () => input.focus());
  typingText.addEventListener("click", () => {
    input.focus();
  });
}

//handle user input
function initTyping() {
  const char = typingText.querySelectorAll("span");
  const typedChar = input.value.charAt(charIndex);

  if (charIndex < char.length && timeLeft > 0) {
    if (!isTyping) {
      timer = setInterval(initTime, 1000);
      isTyping = true;
    }

    if (char[charIndex].innerText === typedChar) {
      char[charIndex].classList.add("correct");
    } else {
      mistake++;
      char[charIndex].classList.add("incorrect");
    }
    charIndex++;
    char[charIndex].classList.add("active");
    mistakes.innerText = mistake;
    cpm.innerText = charIndex - mistake;
  } else {
    clearInterval(timer);
    input.vale = "";
  }
}

function initTime() {
  if (timeLeft > 0) {
    timeLeft--;
    time.innerText = timeLeft;
    let wpmvalue = Math.round(
      ((charIndex - mistake) / 5 / (maxTime - timeLeft)) * 60
    );
    wpm.innerText = wpmvalue;
  } else {
    clearInterval(timer);
  }
}

function reset() {
  loadParagraph();
  clearInterval(timer);
  timeLeft = maxTime;
  time.innerText = timeLeft;
  input.value = "";
  charIndex = 0;
  mistake = 0;
  isTyping = false;
  wpm.innerText = 0;
  cpm.innerText = 0;
  mistakes.innerText = 0;
}

input.addEventListener("input", initTyping);
button.addEventListener("click", reset);
loadParagraph();
