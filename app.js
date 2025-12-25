const screen = document.querySelector(".screen");
const buttons = document.querySelectorAll(".button");



function appendToScreen(value) {
    screen.innerText += value;
};

buttons.forEach((button) => {
    button.addEventListener("click", (e) => {
        const buttonText = e.target.innerText;
        screen.style.fontSize = "20px";
        switch (buttonText) {
            case "C":
                screen.innerText = "";
                break;
            case "⌫":
                screen.innerText = screen.innerText.slice(0, -1);
                break;
            case "=":
                if (screen.innerText === "") {
                    return;
                } else {
                    try {
                        screen.innerText = eval(screen.innerText);
                        screen.style.fontSize = "30px";
                    } catch {
                        screen.innerText = "Error!";
                    }
                }
                break;
            default:
                appendToScreen(buttonText);
        }
    });
});