const billInput = document.getElementById('bill');
const tipSelect = document.getElementById('tip');
const peopleInput = document.getElementById('people');
const totalDisplay = document.getElementById('totalPerPerson');

function calculateTip() {
    const bill = parseFloat(billInput.value) || 0;
    const tipPercentage = parseFloat(tipSelect.value);
    const numberOfPeople = parseInt(peopleInput.value) || 1;

    // The logic formulas
    const tipAmount = bill * tipPercentage;
    const totalBill = bill + tipAmount;
    const sharePerPerson = totalBill / numberOfPeople;

    // Display the computed value limited to 2 decimal points
    totalDisplay.innerText = `$${sharePerPerson.toFixed(2)}`;
}git