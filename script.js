// Grab UI elements
const currencySelect = document.getElementById('currency');
const billInput = document.getElementById('bill');
const tipSelect = document.getElementById('tip');
const customTipInput = document.getElementById('customTip');
const peopleInput = document.getElementById('people');
const totalDisplay = document.getElementById('totalPerPerson');
const resetBtn = document.getElementById('resetBtn');

// Core Calculation Function
function calculateTip() {
    const bill = parseFloat(billInput.value) || 0;
    
    // Safety Guard: Force people count to default to 1 if empty or less than 1
    let numberOfPeople = parseInt(peopleInput.value);
    if (isNaN(numberOfPeople) || numberOfPeople < 1) {
        numberOfPeople = 1;
    }

    // Custom Tip Priority Logic
    let tipPercentage;
    if (customTipInput.value !== "") {
        tipPercentage = parseFloat(customTipInput.value) / 100;
    } else {
        tipPercentage = parseFloat(tipSelect.value);
    }

    // Math Formulas
    const tipAmount = bill * tipPercentage;
    const totalBill = bill + tipAmount;
    const sharePerPerson = totalBill / numberOfPeople;

    // Multi-Currency Dynamic Display
    const currencySymbol = currencySelect.value;
    totalDisplay.innerText = `${currencySymbol}${sharePerPerson.toFixed(2)}`;
}

// Reset Function
function resetAll() {
    billInput.value = '';
    tipSelect.value = '0.15';
    customTipInput.value = '';
    peopleInput.value = '1';
    currencySelect.value = '$';
    totalDisplay.innerText = '$0.00';
}

// Event Listeners for Instant Live Updates
billInput.addEventListener('input', calculateTip);
tipSelect.addEventListener('change', calculateTip);
peopleInput.addEventListener('input', calculateTip);
currencySelect.addEventListener('change', calculateTip);

// Clear dropdown if user types a custom tip amount
customTipInput.addEventListener('input', () => {
    if (customTipInput.value !== "") {
        tipSelect.value = "0.0";
    }
    calculateTip();
});

// Listen for Clear Button Click
resetBtn.addEventListener('click', resetAll);