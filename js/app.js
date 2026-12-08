const basicForm = document.querySelector("#basic-form");
const premiumForm = document.querySelector("#premium-form");
const premiumButton = document.querySelector("#premium-submit");
const premiumStatus = document.querySelector("#premium-status");
const messageInput = document.querySelector("#your-message");
const counter = document.querySelector("#counter");

messageInput.addEventListener("input", () => {
  counter.textContent = `${messageInput.value.length} / 500`;
});

function showBasicSuccess() {
  const status = basicForm.querySelector(".basic-status");
  status.textContent = "Thanks! Your message has been sent.";
}

basicForm.addEventListener("submit", event => {
  event.preventDefault();
  if (!basicForm.reportValidity()) return;
  showBasicSuccess();
  basicForm.reset();
});

premiumForm.addEventListener("submit", event => {
  event.preventDefault();
  if (!premiumForm.reportValidity()) return;

  premiumButton.classList.add("sending");
  premiumButton.disabled = true;
  premiumStatus.className = "premium-status";
  premiumStatus.textContent = "";
  premiumButton.querySelector(".submit-copy strong").textContent = "Sending...";
  premiumButton.querySelector(".submit-orb").innerHTML = '<i class="fa-solid fa-spinner fa-spin"></i>';

  // Front-end demo submission: replace this timeout with your API request.
  window.setTimeout(() => {
    premiumButton.classList.remove("sending");
    premiumButton.disabled = false;
    premiumButton.querySelector(".submit-copy strong").textContent = "Message Sent!";
    premiumButton.querySelector(".submit-copy small").textContent = "Thank you for reaching out.";
    premiumButton.querySelector(".submit-orb").innerHTML = '<i class="fa-solid fa-check"></i>';
    premiumButton.style.background = "linear-gradient(100deg,#16a36a,#20bd80)";
    premiumStatus.className = "premium-status success";
    premiumStatus.textContent = "✓ Your message has been sent successfully!";
    premiumForm.reset();
    counter.textContent = "0 / 500";
  }, 1100);
});

premiumForm.addEventListener("input", () => {
  if (premiumStatus.classList.contains("error")) {
    premiumStatus.textContent = "";
    premiumStatus.className = "premium-status";
  }
});
