
const foods = [
  "Chè 🍧",
  "Nem nướng 🍢",
  "Ốc 🐚",
  "Kem 🍦",
  "Sữa chua dẻo 🍨",
  "Thịt xiên 🍖",
  "Bánh đúc 🍮",
  "Bánh rán 🍩",
  "Trứng vịt lộn 🥚",
  "Bánh cuốn 🥢",
  "Xôi 🍚",
  "Xiên bẩn 🍡"
];

let currentFood = -1;
let isFinished = false;

const GOOGLE_SCRIPT_URL =
  "https://script.google.com/macros/s/AKfycbxNALQR61VDQ4WVTeg93wkPvRsGbRmMXicPhkMw47lNLtweEAETBw6q_TmbbXBCnqiFSQ/exec";

function sendResult(answer, type) {
  const data = {
    answer: answer,
    type: type
  };

  return fetch(GOOGLE_SCRIPT_URL, {
    method: "POST",
    mode: "no-cors",
    headers: {
      "Content-Type": "text/plain;charset=utf-8"
    },
    body: JSON.stringify(data)
  });
}


const mainContainer = document.getElementById("mainContainer");
const floatingDecor = document.getElementById("floatingDecor");

function nextQuestion() {
  if (isFinished) return;

  // Hai lựa chọn ở màn hình mở đầu đều đi đến món đầu tiên
  if (currentFood === -1) {
    currentFood = 0;
    showFood();
  }
}

function acceptFood() {
  if (isFinished) return;
  showFoodThanks();
}

function rejectFood() {
  if (isFinished) return;

  currentFood++;

  if (currentFood < foods.length) {
    showFood();
  } else {
    showFinalQuestion();
  }
}

function showFood() {
  const food = foods[currentFood];

  document.getElementById("mascot").textContent = "🐱";
  document.getElementById("heading").textContent = "Chọn món hôm nay hầy!";
  document.getElementById("question").textContent =
    `Tối nay mình đi ăn ${food} hấy?`;
  document.getElementById("description").textContent =
    "Người đẹp thấy món ni như lào? 💗";

  document.getElementById("answers").innerHTML = `
    <button class="choice-btn primary" onclick="acceptFood()">
      Đồng ý, chốt món này 💗
    </button>
    <button class="choice-btn secondary" onclick="rejectFood()">
      Để xem món khác nè 🥺
    </button>
  `;

  document.getElementById("progress").innerHTML = `
    Món ${currentFood + 1}/${foods.length}
    <div class="progress-track">
      <div class="progress-fill"
        style="width:${((currentFood + 1) / foods.length) * 100}%">
      </div>
    </div>
  `;

  animateQuestion();
}


function showFoodThanks() {
  if (isFinished) return;
  isFinished = true;

  sendResult(foods[currentFood], "Chọn món");

  mainContainer.innerHTML = `
    <div class="top-label">YAY! IT'S A DATE ♡</div>
    <div class="mascot">🐰</div>
    <div class="sticker-row"><span>🎀</span><span>💗</span><span>🌸</span></div>
    <p class="small-title">MISSION COMPLETED</p>
    <h1 class="thanks-message">Cảm ơn người đẹp đã đồng ý!</h1>
    <div class="selected-food">${foods[currentFood]}</div>
    <h2>Tối nay chúng ta đi ăn món này nhé! 🥰</h2>
    <p id="description">Hẹn gặp người đẹp vào tối nay nha 🩵</p>
    <div class="progress">A little plan, a lovely evening ♡</div>
  `;

  heartBurst();
}


function showFinalQuestion() {
  document.getElementById("mascot").textContent = "🐰";
  document.getElementById("heading").textContent = "Hết món mất rồi...";
  document.getElementById("question").textContent =
    "Thế tối ni đồng ý đi ăn nhá?";
  document.getElementById("description").textContent =
    "Ăn chi để người đẹp chọn nhá! ";

  document.getElementById("answers").innerHTML = `
    <button class="choice-btn primary" onclick="showFinalThanks('Đồng ý đi 🥺')">
      Đồng ý đi 🥺
    </button>
    <button class="choice-btn secondary" onclick="showFinalThanks('Đồng ý và ngon luôn 💗')">
      Đồng ý và ngon luôn 💗
    </button>
  `;

  document.getElementById("progress").textContent =
    "Đây là câu hỏi cuối cùng đó ♡";

  animateQuestion();
}

function showFinalThanks(buttonText) {
  if (isFinished) return;
  isFinished = true;

  sendResult(buttonText, "Đồng ý sau khi từ chối 12 món");

  mainContainer.innerHTML = `
    <div class="top-label">A SWEET LITTLE PLAN ♡</div>
    <div class="mascot">🐻‍❄️</div>
    <div class="sticker-row"><span>🎀</span><span>☁️</span><span>🩵</span></div>
    <p class="small-title">THANK YOU</p>
    <h1 class="thanks-message">Cảm ơn người đẹp đã đồng ý!</h1>
    <h2>Tối ni ta đi ăn thoai!</h2>
    <p id="description">
      Còn ăn món chi thì để người đẹp quyết 🥰
    </p>
    <div class="progress">Hẹn gặp tối nay nhá ♡</div>
  `;

  heartBurst();
}

function animateQuestion() {
  const heading = document.getElementById("heading");
  const question = document.getElementById("question");

  [heading, question].forEach(element => {
    element.style.animation = "none";
    void element.offsetWidth;
    element.style.animation = "textPop .6s ease both";
  });
}

function createHeart() {
  const heart = document.createElement("span");
  heart.className = "floating-heart";
  heart.textContent = ["♡", "♥", "💗"][Math.floor(Math.random() * 3)];
  heart.style.left = Math.random() * 100 + "vw";
  heart.style.fontSize = (12 + Math.random() * 13) + "px";
  heart.style.animationDuration = (7 + Math.random() * 5) + "s";

  floatingDecor.appendChild(heart);
  setTimeout(() => heart.remove(), 12000);
}

function createPetal() {
  const petal = document.createElement("span");
  petal.className = "floating-petal";
  petal.style.left = Math.random() * 100 + "vw";
  petal.style.animationDuration = (9 + Math.random() * 5) + "s";

  floatingDecor.appendChild(petal);
  setTimeout(() => petal.remove(), 15000);
}

function heartBurst() {
  for (let i = 0; i < 18; i++) {
    setTimeout(createHeart, i * 100);
  }
}

setInterval(createHeart, 1300);
setInterval(createPetal, 3200);
