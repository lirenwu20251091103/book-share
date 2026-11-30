const darkBtn = document.getElementById("darkBtn");
darkBtn.onclick = function () {
    document.body.classList.toggle("dark");
    if (document.body.classList.contains("dark")) {
        darkBtn.innerText = "切换浅色模式";
    } else {
        darkBtn.innerText = "切换深色模式";
    }
}
