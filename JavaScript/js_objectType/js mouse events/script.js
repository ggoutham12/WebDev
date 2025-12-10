let box = document.getElementById("box");

box.addEventListener("mousedown", () => {
    box.style.backgroundColor = "red";
});

box.addEventListener("mouseup", () => {
    box.style.backgroundColor = "blue";
});
