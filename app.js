const toast = document.querySelector("#toast");

function showToast(message) {
  toast.textContent = message;
  toast.classList.add("show");
  window.setTimeout(() => toast.classList.remove("show"), 2800);
}

// Use the visitor's device-local date and time zone instead of a hard-coded date.
function renderLocalDate() {
  const dateElement = document.querySelector("#currentDate");
  if (!dateElement) return;

  const now = new Date();
  const weekday = new Intl.DateTimeFormat("zh-CN", {
    weekday: "long",
    timeZone: Intl.DateTimeFormat().resolvedOptions().timeZone
  }).format(now);
  const date = new Intl.DateTimeFormat("zh-CN", {
    year: "numeric",
    month: "long",
    day: "numeric",
    timeZone: Intl.DateTimeFormat().resolvedOptions().timeZone
  }).format(now);

  dateElement.textContent = `${weekday} · ${date}`;
}

renderLocalDate();

document.querySelector("#startButton")?.addEventListener("click", () => {
  showToast("训练已开始，专注 24 分钟。");
});
document.querySelector("#reminderButton")?.addEventListener("click", () => {
  showToast("已进入脱稿讲述训练。");
});
document.querySelector("#focusButton")?.addEventListener("click", () => {
  showToast("专注模式已准备好。");
});
