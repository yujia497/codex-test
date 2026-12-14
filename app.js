const toast = document.querySelector("#toast");
function showToast(message){toast.textContent=message;toast.classList.add("show");setTimeout(()=>toast.classList.remove("show"),2800)}
document.querySelector("#startButton").addEventListener("click",()=>showToast("训练已开始，专注 24 分钟。"));
document.querySelector("#reminderButton").addEventListener("click",()=>showToast("已进入脱稿讲述训练。"));
document.querySelector("#focusButton").addEventListener("click",()=>showToast("专注模式已准备好。"));
