document.addEventListener("DOMContentLoaded", () => {
  const form = document.getElementById("payment-form");

  const stateCheckout = document.getElementById("state-checkout");
  const stateReveal = document.getElementById("state-reveal");

  const dbSim = document.getElementById("db-sim");
  const dbBody = document.getElementById("db-body");

  const modalBackdrop = document.getElementById("modal-backdrop");
  const modalCloseBtn = document.getElementById("modal-close-btn");

  let capturedRow = null;

  form.addEventListener("submit", (e) => {
    e.preventDefault();

    // Read values (still only in this page)
    const nameInput = document.getElementById("name");
    const cardInput = document.getElementById("card-number");
    const expiryInput = document.getElementById("expiry");
    const cvvInput = document.getElementById("cvv");
    const zipInput = document.getElementById("zip");

    const holder = nameInput.value.trim() || "(no name entered)";

    const rawCardDigits = cardInput.value.replace(/\D/g, "");
    const last4 = rawCardDigits.slice(-4) || "????";
    const maskedCard = "**** **** **** " + last4;

    const expiry = expiryInput.value.trim() || "MM/YY";
    const zip = zipInput.value.trim() || "----";

    const maskedCvv = "***";

    // Timestamp
    const now = new Date();
    const pad = (n) => String(n).padStart(2, "0");
    const timestamp =
      now.getFullYear() +
      "-" +
      pad(now.getMonth() + 1) +
      "-" +
      pad(now.getDate()) +
      " " +
      pad(now.getHours()) +
      ":" +
      pad(now.getMinutes());

    capturedRow = {
      holder,
      maskedCard,
      expiry,
      maskedCvv,
      zip,
      timestamp,
    };

    // Clear inputs
    [nameInput, cardInput, expiryInput, cvvInput, zipInput].forEach((el) => {
      el.value = "";
    });

    // Swap to reveal state
    stateCheckout.classList.add("hidden");
    stateReveal.classList.remove("hidden");

    // Show modal
    modalBackdrop.classList.remove("hidden");
  });

  modalCloseBtn.addEventListener("click", () => {
    modalBackdrop.classList.add("hidden");

    if (capturedRow) {
      const row = document.createElement("tr");
      [
        "YOU",
        capturedRow.holder,
        capturedRow.maskedCard,
        capturedRow.expiry,
        capturedRow.maskedCvv,
        capturedRow.zip,
        capturedRow.timestamp,
      ].forEach((val) => {
        const td = document.createElement("td");
        td.textContent = val;
        row.appendChild(td);
      });
      dbBody.appendChild(row);
    }

    dbSim.classList.remove("hidden");
  });
});
