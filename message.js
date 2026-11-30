const darkBtn = document.getElementById("darkBtn");
darkBtn.onclick = function () {
    document.body.classList.toggle("dark");
    if (document.body.classList.contains("dark")) {
        darkBtn.innerText = "切换浅色模式";
    } else {
        darkBtn.innerText = "切换深色模式";
    }
}
const submitBtn = document.getElementById("submitBtn");
const msgList = document.getElementById("msgList");
submitBtn.onclick = function(){
    let name = document.getElementById("username").value.trim();
    let content = document.getElementById("msg").value.trim();
    if(name=="" || content==""){
        alert("昵称和留言不能为空！");
        return;
    }
    let div = document.createElement("div");
    div.className = "msg-item";
    div.innerHTML = `<div class="name">${name}</div><div>${content}</div>`;
    msgList.appendChild(div);
    document.getElementById("username").value = "";
    document.getElementById("msg").value = "";
}
