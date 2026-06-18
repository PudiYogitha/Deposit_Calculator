const interest = document.getElementById("interest");
const amount = document.getElementById("amount");
const duration = document.getElementById("duration");

const interestValue = document.getElementById("interestValue");
const amountValue = document.getElementById("amountValue");
const durationValue = document.getElementById("durationValue");

interest.oninput = () => {
    interestValue.textContent = interest.value;
};

amount.oninput = () => {
    amountValue.textContent = Number(amount.value).toLocaleString();
};

duration.oninput = () => {
    durationValue.textContent = duration.value;
};

function calculateDeposit() {
    const p = parseFloat(amount.value);
    const r = parseFloat(interest.value);
    const t = parseFloat(duration.value);

    // Simple Interest Formula
    const interestEarned = (p * r * t) / 100;
    const maturityAmount = p + interestEarned;

    document.getElementById("result").innerHTML = `
        <strong>Deposit Summary</strong><br>
        Principal Amount: ₹${p.toLocaleString()}<br>
        Interest Earned: ₹${interestEarned.toLocaleString()}<br>
        Maturity Amount: ₹${maturityAmount.toLocaleString()}
    `;
}