const simulator = document.getElementById("loanSimulator");

if (simulator) {
  const amountInput = document.getElementById("loanAmount");
  const durationInput = document.getElementById("loanDuration");
  const rateInput = document.getElementById("loanRate");
  const monthlyPayment = document.getElementById("monthlyPayment");
  const totalPayment = document.getElementById("totalPayment");
  const totalInterest = document.getElementById("totalInterest");
  const currency = new Intl.NumberFormat("fr-FR", {
    style: "currency",
    currency: "EUR"
  });

  const updateEstimate = () => {
    if (!simulator.checkValidity()) {
      monthlyPayment.textContent = "—";
      totalPayment.textContent = "—";
      totalInterest.textContent = "—";
      return;
    }

    const amount = Number(amountInput.value);
    const months = Number(durationInput.value);
    const monthlyRate = Number(rateInput.value) / 100 / 12;
    const payment = monthlyRate === 0
      ? amount / months
      : amount * monthlyRate / (1 - Math.pow(1 + monthlyRate, -months));
    const total = payment * months;

    monthlyPayment.textContent = currency.format(payment);
    totalPayment.textContent = currency.format(total);
    totalInterest.textContent = currency.format(total - amount);
  };

  simulator.addEventListener("input", updateEstimate);
  simulator.addEventListener("submit", event => event.preventDefault());
  updateEstimate();
}
