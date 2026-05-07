let wordCloud = ["Hello", "hii", "how", "what", "you", "yourself", "name", "victory", "food", "lovely", "beautiful", "written", "where", "who", "awesome"];

let wordsContainerEl = document.getElementById("wordsContainer");

let addBtnEl = document.getElementById("addBtn");

let errorMsgEl = document.getElementById("errorMsg");

for (let eachWord of wordCloud) {
    let spanEl = document.createElement("span");
    let size = Math.ceil(60 * Math.random()) + "px";
    spanEl.style.fontSize = size;
    spanEl.textContent = eachWord;
    spanEl.style.margin = 10 + "px";
    wordsContainerEl.appendChild(spanEl);
}

addBtnEl.onclick = function() {
    let userInputEl = document.getElementById("userInput");
    if (userInputEl.value === "") {
        errorMsgEl.textContent = "Please enter a word";
    } else {
        let spanEl = document.createElement("span");
        let size = Math.ceil(60 * Math.random()) + "px";
        spanEl.style.fontSize = size;
        spanEl.textContent = userInputEl.value;
        spanEl.style.margin = 10 + "px";
        wordsContainerEl.appendChild(spanEl);
        userInputEl.value = "";
    }
}