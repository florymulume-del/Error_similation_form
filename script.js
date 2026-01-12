
document.getElementById("procurementForm").addEventListener("submit", function (e) {
  e.preventDefault(); // STOP form submission

  // Clear old errors
  document.querySelectorAll(".error").forEach(err => err.textContent = "");
  document.querySelectorAll("input").forEach(inp => inp.classList.remove("error-input"));

  let hasError = false;

  // Get inputs
  const produceName = document.getElementById("produceName");
  const produceType = document.getElementById("produceType");
  const tonnage = document.getElementById("tonnage");
  const costPerTon = document.getElementById("costPerTon");
  const salePrice = document.getElementById("salePrice");
  const dealerName = document.getElementById("dealerName");
  const dealerContact = document.getElementById("dealerContact");

  // ===== PRE-EXECUTION CHECK (EMPTY FIELDS) =====
  if (produceName.value.trim().length < 2) {
    showError(produceName, "Produce name must be at least 2 characters");
  }

  if (produceType.value.trim().length < 2) {
    showError(produceType, "Produce type must be at least 2 characters");
  }

  if (tonnage.value <= 0 || tonnage.value === "") {
    showError(tonnage, "Tonnage must be greater than 0");
  }

  if (costPerTon.value <= 0 || costPerTon.value === "") {
    showError(costPerTon, "Cost must be greater than 0");
  }

  if (salePrice.value <= 0 || salePrice.value === "") {
    showError(salePrice, "Sale price must be greater than 0");
  }
if (costPerTon.value < salePrice.value){
  showError(salePrice,"Sale proce must be greater that cost per ton")
}
  if (dealerName.value.trim().length < 3) {
    showError(dealerName, "Dealer name must be at least 3 characters");
  }

  const phoneRegex = /^\+256\d{9}$/;
  if (!phoneRegex.test(dealerContact.value)) {
    showError(dealerContact, "Invalid phone number format");
  }

  // ===== STOP EXECUTION IF ERRORS EXIST =====
  if (hasError) {
    return; // ❌ NOTHING ELSE RUNS
  }

  // ===== MAIN CODE STARTS ONLY IF VALID =====
  const totalCost = tonnage.value * costPerTon.value;
  const profit = (salePrice.value - costPerTon.value) * tonnage.value;

  document.getElementById("totalCost").textContent = totalCost.toLocaleString();
  document.getElementById("profit").textContent = profit.toLocaleString();

  alert("✔ Procurement recorded successfully!");
  this.reset();

  // Helper function
  function showError(input, message) {
    hasError = true;
    input.classList.add("error-input");
    document.getElementById(input.id + "Error").textContent = message;
  }
});




