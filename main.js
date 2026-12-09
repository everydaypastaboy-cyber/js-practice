const btn = docment.getElementbyId("btn");
const title = document.getElementById("title");

btn.addEventListener("click", () => {
    title.textContent = "ボタンを押してくれてありがとう";
});