// Scores and reported USD per task from OpenAI's December 11 launch table.
const models = ['GPT-6.3 Astra', 'Claude Fable 5.2', 'Claude Opus 5.5', 'Gemini 4 Neon']
const benchmarks = [
  {
    name: 'Terminal-Bench 4.1',
    scores: [67.3, 65.8, 65.8, 61.2],
    cost: [4.4, 49.98, 14.3, 5.82],
    note: 'Astra led this terminal coding test and had the lowest reported cost per task.',
  },
  {
    name: 'Vals Code Migration v1.1',
    scores: [89.6, 85.8, 80.5, 75.8],
    cost: [46.77, 68.68, 72.3, 18.09],
    note: 'Astra scored highest for code migration. Gemini 4 Neon cost less than half as much per task.',
  },
  {
    name: 'FrontierCode-AA 2.0',
    scores: [48.4, 48.8, 46.9, 44.4],
    cost: [7.78, 43.37, 13.46, 8.65],
    note: 'Claude Fable 5.2 scored 0.4 percentage points above Astra on this test, at a higher cost per task.',
  },
]
export function comparison() {
  return `<section class="comparison">
  <small>OpenAI’s published results</small>
  <h3>How did Astra compare?</h3>
  <label>Choose a coding test
    <select id="benchmark">${benchmarks.map((b, i) => '<option value="' + i + '">' + b.name + '</option>').join('')}</select>
  </label>
  <div class="chart" aria-live="polite" id="chart"></div>
  <a href="https://openai.com/index/introducing-gpt-6-3-astra/" target="_blank" rel="noopener noreferrer">OpenAI launch report ↗</a>
  </section>`
}
export function attachComparison() {
  const select = document.getElementById('benchmark')
  const draw = () => {
    const b = benchmarks[select.value]
    document.getElementById('chart').innerHTML = `
    <small><span>Model</span><span>Score</span><span>USD / task</span></small>
    ${models
      .map(
        (
          name,
          i,
        ) => `<div><span>${name}</span><b>${b.scores[i]}%</b><span>$${b.cost[i].toFixed(2)}</span>
      <i><em style="width:${b.scores[i]}%"></em></i></div>`,
      )
      .join('')}
    <p>${b.note}</p>`
  }
  select.onchange = draw
  draw()
}
