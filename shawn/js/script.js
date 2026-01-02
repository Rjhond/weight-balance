function calculateMoment(row) {
  const weight = parseFloat(row.querySelector(".weight").value) || 0;
  const tare = parseFloat(row.querySelector(".tare").value) || 0;
  const arm = parseFloat(row.querySelector(".arm").value) || 0;
  const netWeight = weight - tare;
  const moment = netWeight * arm;
  row.querySelector(".moment").textContent = moment.toFixed(2);
  return { weight: netWeight, moment };
}

function updateTotals() {
  let totalWeight = 0;
  let totalMoment = 0;
  document.querySelectorAll("#wb-table-body tr").forEach((row) => {
    const { weight, moment } = calculateMoment(row);
    totalWeight += weight;
    totalMoment += moment;
  });
  document.getElementById("totalWeight").textContent =
    totalWeight.toFixed(2) + " lbs.";
  document.getElementById("totalMoment").textContent =
    totalMoment.toFixed(2) + " in-lbs.";
  document.getElementById("cog").textContent =
    totalWeight > 0
      ? (totalMoment / totalWeight).toFixed(2) + " in"
      : "0.00 in";
}

document
  .querySelectorAll("input")
  .forEach((input) => input.addEventListener("change", updateTotals));

document.getElementById("resetBtn").addEventListener("click", () => {
  document.querySelectorAll("input").forEach((input) => (input.value = ""));
  updateTotals();
});

document.getElementById("fillDemo").addEventListener("click", () => {
  const demoData = {
    right_ldg: [200, 0, 20],
    left_ldg: [200, 0, 20],
    nose_ldg: [100, 0, 5],
    fuel: [300, 0, 10],
    pilot: [350, 0, 10],
    baggage1: [100, 0, 30],
    baggage2: [50, 0, 35],
    passenger: [150, 0, 25],
  };
  Object.entries(demoData).forEach(([key, [w, t, a]]) => {
    const row = document.querySelector(`[data-key="${key}"]`);
    row.querySelector(".weight").value = w;
    row.querySelector(".tare").value = t;
    row.querySelector(".arm").value = a;
  });
  updateTotals();
});

document
  .getElementById("printBtn")
  .addEventListener("click", () => window.print());
