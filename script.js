// Settings page interactions. This file is loaded only on settings.html.
const settingsForm = document.getElementById("settingsForm");
const formMessage = document.getElementById("formMessage");

if (settingsForm && formMessage) {
  settingsForm.addEventListener("submit", (event) => {
    event.preventDefault();
    if (!settingsForm.checkValidity()) {
      settingsForm.reportValidity();
      return;
    }
    formMessage.textContent = "Profile details saved for this demo.";
  });
}

const preferencesForm = document.getElementById("preferencesForm");
const preferenceMessage = document.getElementById("preferenceMessage");

if (preferencesForm && preferenceMessage) {
  preferencesForm.addEventListener("submit", (event) => {
    event.preventDefault();
    preferenceMessage.textContent = "Notification preferences saved for this demo.";
  });
}

const helpDialog = document.getElementById("helpDialog");
const openModalButton = document.getElementById("openModal");
const closeModalButton = document.getElementById("closeModal");

if (helpDialog && openModalButton && closeModalButton) {
  openModalButton.addEventListener("click", () => helpDialog.showModal());
  closeModalButton.addEventListener("click", () => helpDialog.close());
}
