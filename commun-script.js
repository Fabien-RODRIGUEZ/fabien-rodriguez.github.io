const switchMode = document.getElementById("switch-mode");
const root = document.documentElement;

const switchTheme = () => {
    if (root.getAttribute("data-theme") === "night") {
        root.setAttribute("data-theme", "day");
        switchMode.setAttribute("aria-pressed", "false");
        localStorage.setItem("memoryTheme", "day");
    } else {
        root.setAttribute("data-theme", "night");
        switchMode.setAttribute("aria-pressed", "true");
        localStorage.setItem("memoryTheme", "night");
    }
};

switchMode.addEventListener("click", switchTheme);
const memoryTheme = localStorage.getItem("memoryTheme");

if (memoryTheme === "day") {
    root.setAttribute("data-theme", "day");
    switchMode.setAttribute("aria-pressed", "false");
}