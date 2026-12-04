
import './style.css'

document.querySelector('#app').innerHTML = `
  <h1>🛡️ CyberShield</h1>
  <h2>CyberShield Security Dashboard</h2>

  <div class="card">
    <h3>System Status</h3>
    <p>All systems are running normally.</p>
  </div>

  <div class="card">
    <h3>Active Threats</h3>
    <p id="threats">3</p>
    <button id="resolve">Resolve Threat</button>
  </div>

  <div class="card">
    <h3>Security Score</h3>
    <p>85 / 100</p>
  </div>
`

let threats = 3

document.querySelector('#resolve').addEventListener('click', () => {
  if (threats > 0) {
    threats--
    document.querySelector('#threats').textContent = threats
  }
})
