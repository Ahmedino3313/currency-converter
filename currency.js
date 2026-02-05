console.log("Java Script is Working!");

const amountInput = document.getElementById("amount");
const fromCurrency = document.getElementById("fromCurrency");
const toCurrency = document.getElementById("toCurrency");
const swapBtn = document.getElementById("swapBtn");
const result = document.getElementById("result");
const fromFlag = document.getElementById("fromFlag");
const toFlag = document.getElementById("toFlag");

// Example Rates 
const rates = {
    "USD": {"EUR": 0.92, "NGN": 1500, "GBP": 0.81, "USD": 1 },
    "EUR": {"USD": 1.08, "NGN": 168.8, "GBP": 0.88, "EUR": 1 },
    "NGN": {"USD": 0.0064, "EUR": 0.0059, "GBP": 0.0053, "NGN": 1 },
    "GBP": {"USD": 1.24, "EUR": 1.14, "NGN": 191.7, "GBP": 1 }
};

// Flag URLS 
const flags = {
    USD: "https://flagcdn.com/w40/us.png",
    EUR: "https://flagcdn.com/w40/eu.png",
    NGN: "https://flagcdn.com/w40/ng.png",
    GBP: "https://flagcdn.com/w40/gb.png"
};

// Populate Currency Dropdown 
Object.keys(rates).forEach(currency => {
    fromCurrency.innerHTML += `<option value ="${currency}">${currency}</option>`; 
    toCurrency.innerHTML += `<option value ="${currency}">${currency}</option>`;
});

// Convert automatically 
function convert () {
    const amount = amountInput.value;
    if (!amount) {
        result.innerHTML = "";
        return;
    }

    const rate = rates[fromCurrency.value][toCurrency.value];
    const total = (amount * rate).toFixed(2);

    result.innerText = `${amount} ${fromCurrency.value} = ${total}  ${toCurrency.value}`; 
}

// Update Flag 
function updateFlags () {
    fromFlag.src = flags[fromCurrency.value];
    toFlag.src = flags[toCurrency.value];
}

// Swap currency 
swapBtn.addEventListener("click", () => {
    let temp = fromCurrency.value;
    fromCurrency.value = toCurrency.value;
    toCurrency.value = temp;
    updateFlags();
    convert();
});

// Auto convert while typing or changing currency 
amountInput.addEventListener("input", convert);
fromCurrency.addEventListener("change", () => {
    updateFlags();
    convert();
});
toCurrency.addEventListener("change", () => {
    updateFlags ();
    convert ();
});

// Initial flags 
updateFlags ();