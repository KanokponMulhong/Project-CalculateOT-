function getInputValue(id) {
    let value = parseFloat(document.getElementById(id).value);
    return isNaN(value) ? 0 : value;
}

function formatMoney(number) {
    return number.toLocaleString("th-TH", {
        minimumFractionDigits: 2,
        maximumFractionDigits: 2
    });
}

function calculateOT() {
    let salary = getInputValue("salary");

    if (salary <= 0) {
        alert("กรุณากรอกเงินเดือนให้ถูกต้อง");
        return;
    }

    let ot1Hr = getInputValue("ot1");
    let ot15Hr = getInputValue("ot15");
    let ot2Hr = getInputValue("ot2");
    let ot3Hr = getInputValue("ot3");

    let hourlyRate = salary / 30 / 8;

    let ot1Amount = hourlyRate * 1 * ot1Hr;
    let ot15Amount = hourlyRate * 1.5 * ot15Hr;
    let ot2Amount = hourlyRate * 2 * ot2Hr;
    let ot3Amount = hourlyRate * 3 * ot3Hr;

    let totalOT = ot1Amount + ot15Amount + ot2Amount + ot3Amount;
    let totalIncome = salary + totalOT;

    document.getElementById("hourlyRate").textContent = formatMoney(hourlyRate);
    document.getElementById("resultOT1").textContent = formatMoney(ot1Amount);
    document.getElementById("resultOT15").textContent = formatMoney(ot15Amount);
    document.getElementById("resultOT2").textContent = formatMoney(ot2Amount);
    document.getElementById("resultOT3").textContent = formatMoney(ot3Amount);
    document.getElementById("totalOT").textContent = formatMoney(totalOT);
    document.getElementById("totalIncome").textContent = formatMoney(totalIncome);
}

function clearForm() {
    document.getElementById("salary").value = "";
    document.getElementById("ot1").value = "";
    document.getElementById("ot15").value = "";
    document.getElementById("ot2").value = "";
    document.getElementById("ot3").value = "";

    document.getElementById("hourlyRate").textContent = "0.00";
    document.getElementById("resultOT1").textContent = "0.00";
    document.getElementById("resultOT15").textContent = "0.00";
    document.getElementById("resultOT2").textContent = "0.00";
    document.getElementById("resultOT3").textContent = "0.00";
    document.getElementById("totalOT").textContent = "0.00";
    document.getElementById("totalIncome").textContent = "0.00";
}
