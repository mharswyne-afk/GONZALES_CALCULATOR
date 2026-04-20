let input = "";
let result = "";
let lives = 5;
let score = 0;

/* 🔊 */
function play(id){
  let s = document.getElementById(id);
  if(s) s.play();
}

/* 🪙 START GAME (BOOT SEQUENCE) */
function startGame() {
  play("bootSound");

  document.getElementById("bootScreen").classList.add("hidden");
  document.getElementById("bootAnim").classList.remove("hidden");

  setTimeout(() => {
    document.getElementById("bootAnim").classList.add("hidden");
    document.getElementById("game").classList.remove("hidden");
  }, 1500);
}

/* 🎮 INPUT */
function press(v) {
  play("clickSound");
  input += v;
  update();
}

/* CLEAR */
function clearAll() {
  input = "";
  result = "";
  update();
}

/* 🧮 CALCULATE */
function calc() {
  try {
    if (!/^[0-9+\-*/.() ]+$/.test(input)) {
      loseLife();
      result = "ERR";
    } else {
      result = eval(input);
      score++;
      checkWin();
    }
  } catch {
    loseLife();
    result = "ERR";
  }
  update();
}

/* 💔 LIFE SYSTEM */
function loseLife(){
  lives--;
  play("loseSound");

  if(lives <= 0){
    alert("GAME OVER 💀");
    location.reload();
  }
}

/* 🏆 WIN */
function checkWin(){
  if(score >= 5){
    document.getElementById("trophy").innerText = "🏆 UNLOCKED";
    play("winSound");
  }
}

/* 📺 UPDATE */
function update(){
  document.getElementById("input").innerText = input || "0";
  document.getElementById("result").innerText = result;
  document.getElementById("lives").innerText = lives;
  document.getElementById("score").innerText = score;
}