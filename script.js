const trialData = [
  { trial: 1, start: 3.5, stopSerial: 2.07, horizCm: 76, outcome: "Stop" },
  { trial: 2, start: 3.5, stopSerial: 2.07, horizCm: 70, outcome: "Stop" },
  { trial: 3, start: 3.5, stopSerial: 2.07, horizCm: 71, outcome: "Stop" },
  { trial: 4, start: 3.5, stopSerial: 2.07, horizCm: 74, outcome: "Stop" },
  { trial: 5, start: 3.5, stopSerial: 2.07, horizCm: 76, outcome: "Stop" },
  { trial: 6, start: 3.5, stopSerial: 2.07, horizCm: 72, outcome: "Stop" },
  { trial: 7, start: 3.5, stopSerial: 2.07, horizCm: 74, outcome: "Stop" },
  { trial: 8, start: 3.5, stopSerial: 2.07, horizCm: 73, outcome: "Stop" },
  { trial: 9, start: 3.5, stopSerial: 2.07, horizCm: 72, outcome: "Stop" },
  { trial: 10, start: 3.5, stopSerial: 2.07, horizCm: 74, outcome: "Stop" },
];

function renderTrialTable() {
  const tbody = document.getElementById("trialBody");
  if (!tbody) return;

  let html = "";
  trialData.forEach((t) => {
    html += `<tr>
            <td>${t.trial}</td>
            <td>${t.start.toFixed(1)}m</td>
            <td>${t.stopSerial.toFixed(2)}m</td>
            <td style="font-weight:600;">${t.horizCm}cm</td>
            <td style="font-style:italic;">${t.outcome}</td>
        </tr>`;
  });

  const meanHoriz =
    trialData.reduce((sum, t) => sum + t.horizCm, 0) / trialData.length;

  html += `<tr style="border-top: 2px solid #2c2c2c;">
        <td colspan="3" style="text-align:right; font-family:'Cormorant Garamond', serif; font-size:1.2rem;">Mean Result</td>
        <td style="font-weight:600; font-size:1.1rem;">${meanHoriz.toFixed(1)}cm</td>
        <td style="font-size:0.7rem; opacity:0.5;">SD: 1.9cm</td>
    </tr>`;

  tbody.innerHTML = html;
}

document.addEventListener("DOMContentLoaded", renderTrialTable);
