const darkBtn = document.getElementById("darkBtn");
darkBtn.onclick = function () {
    document.body.classList.toggle("dark");
    if (document.body.classList.contains("dark")) {
        darkBtn.innerText = "切换浅色模式";
    } else {
        darkBtn.innerText = "切换深色模式";
    }
}
const filterBtn = document.getElementById("filterBtn");
const bookList = document.querySelectorAll(".book-box");
let isShowAll = true;

filterBtn.onclick = function(){
    bookList[1].classList.toggle("hide");
    if(isShowAll){
        filterBtn.innerText = "显示《平凡的世界》和《活着》";
        isShowAll = false;
    }else{
        filterBtn.innerText = "只显示《平凡的世界》";
        isShowAll = true;
    }
}
