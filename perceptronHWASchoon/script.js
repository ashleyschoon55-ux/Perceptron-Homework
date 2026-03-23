let weights = [], bias = 0, lr = 0.1;

const grid = document.getElementById("grid");

for (let i = 0; i < 9; i++) {
  let c = document.createElement("div");
  c.className = "cell";
  c.onclick = () => c.classList.toggle("active");
  grid.appendChild(c);
}

const getInput = () =>
  [...document.querySelectorAll(".cell")]
    .map(c => c.classList.contains("active") ? 1 : 0);

const init = () => {
  weights = Array.from({ length: 9 }, () => Math.random() - 0.5);
  bias = 0;
};

const predictValue = (x) =>
  (x.reduce((s, v, i) => s + v * weights[i], bias) >= 0) ? 1 : 0;

const baseL = [1,0,0,1,0,0,1,1,1];
const baseT = [1,1,1,0,1,0,0,1,0];

const noise = p => p.map(v => Math.random() < 0.2 ? 1 - v : v);

let trainingData = [];

for (let i = 0; i < 50; i++) {
  trainingData.push({ input: noise(baseL), label: 0 });
  trainingData.push({ input: noise(baseT), label: 1 });
}

trainingData.push({ input: baseL, label: 0 });
trainingData.push({ input: baseT, label: 1 });

function trainModel() {
  init();

  for (let e = 0; e < 20; e++) {
    trainingData.forEach(({ input, label }) => {
      let err = label - predictValue(input);

      weights = weights.map((w, i) => w + lr * err * input[i]);
      bias += lr * err;
    });
  }

  alert("Training complete!");
}
function predict() {
  let result = predictValue(getInput());
  document.getElementById("output").innerText =
    "Result: " + (result ? "T" : "L");
}
function clearGrid() {
  document.querySelectorAll(".cell")
    .forEach(c => c.classList.remove("active"));
}