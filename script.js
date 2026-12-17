const switchMode = document.getElementById("switch-mode");
const root = document.documentElement;

const switchTheme = () => {
    if (root.getAttribute("data-theme") === "night") {
        root.setAttribute("data-theme", "day");
        switchMode.setAttribute("aria-pressed", "false");
    } else {
        root.setAttribute("data-theme", "night");
        switchMode.setAttribute("aria-pressed", "true");
    }
};


switchMode.addEventListener("click", switchTheme);