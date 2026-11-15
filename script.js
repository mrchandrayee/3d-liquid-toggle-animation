const toggle = document.querySelector("#liquidToggle");
const statusText = document.querySelector("#statusText");

function syncToggleState() {
  const isOn = toggle.checked;
  statusText.textContent = isOn ? "ON" : "OFF";
  statusText.style.color = isOn ? "#66f0a7" : "#79cfff";
}

toggle.addEventListener("change", syncToggleState);
syncToggleState();
