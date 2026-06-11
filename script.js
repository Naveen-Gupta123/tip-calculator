// ... keeping the math calculations from commit 4 above ...

function calculateTip() {
    const bill = parseFloat(billInput.value) || 0;
    const tipPercentage = parseFloat(tipSelect.value);
    const numberOfPeople = parseInt(peopleInput.value) || 1;

    const tipAmount = bill * tipPercentage;
    const totalBill = bill + tipAmount;
    const sharePerPerson = totalBill / numberOfPeople;

    totalDisplay.innerText = `$${sharePerPerson.toFixed(2)}`;
}

// Commit 5 Additions: Listen for dynamic user inputs instantly
billInput.addEventListener('input', calculateTip);
tipSelect.addEventListener('change', calculateTip);
peopleInput.addEventListener('input', calculateTip);