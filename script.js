const imgBox = document.getElementById("imgBox");
const qrImage = document.getElementById("qrImage");
const qrText = document.getElementById("qrText");
const errorMsg = document.getElementById("errorMsg");
const generateBtn = document.getElementById("generateBtn");

let errorTimerId = null;

function clearError() {
    errorMsg.textContent = "";
    qrText.classList.remove("error");
}

function showError(message) {
    errorMsg.textContent = message;
    qrText.classList.remove("error");
    void qrText.offsetWidth;
    qrText.classList.add("error");

    if (errorTimerId !== null) {
        clearTimeout(errorTimerId);
    }
    errorTimerId = setTimeout(() => {
        qrText.classList.remove("error");
        errorTimerId = null;
    }, 1000);
}

function resetQrPreview() {
    imgBox.classList.remove("show-Img");
    qrImage.removeAttribute("src");
    qrImage.hidden = true;
}

function generateQR() {
    const value = qrText.value.trim();

    if (value.length === 0) {
        resetQrPreview();
        showError("Please enter text or a URL.");
        qrText.focus();
        return;
    }

    clearError();
    qrImage.hidden = false;
    qrImage.src = `https://api.qrserver.com/v1/create-qr-code/?size=200x200&data=${encodeURIComponent(value)}`;
    imgBox.classList.add("show-Img");
}

qrImage.addEventListener("error", () => {
    if (!qrImage.getAttribute("src")) {
        return;
    }
    resetQrPreview();
    showError("Unable to generate QR code. Please check your connection and try again.");
});

generateBtn.addEventListener("click", generateQR);

qrText.addEventListener("keydown", (event) => {
    if (event.key === "Enter") {
        generateQR();
    }
});

qrText.addEventListener("input", () => {
    if (errorMsg.textContent) {
        clearError();
    }
});
