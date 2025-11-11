const textarea = document.getElementById("textarea");
const total = document.getElementById("total");
const remain = document.getElementById("remain");
const clearBtn = document.getElementById("clearBtn");
const downloadBtn = document.getElementById("downloadBtn");
const themeBtn = document.getElementById("themeBtn");



textarea.value = localStorage.getItem("savedText") || "";
updateCount();


textarea.addEventListener("input", () => {
    localStorage.setItem("savedText", textarea.value);
    updateCount();
});

function updateCount() {
    total.textContent = textarea.value.length;
    remain.textContent = textarea.maxLength - textarea.value.length;
}

// Clear text
clearBtn.addEventListener("click", () => {
    textarea.value = "";
    updateCount();
    localStorage.removeItem("savedText");
});

downloadBtn.addEventListener("click", () => {
    const content = textarea.value;
    const blob = new Blob([content], { type: "text/plain" });
    const link = document.createElement("a");
    link.href = URL.createObjectURL(blob);
    link.download = "textContent.txt";
    link.click();
});


themeBtn.addEventListener("click", () => {
    document.body.classList.toggle("dark");

    themeBtn.textContent =
        document.body.classList.contains("dark") ? "☀️ Light Mode" : "🌙 Dark Mode";
});