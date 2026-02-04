
gameSeq = [];
userSeq = [];

let started = false;
let level = 0;
let head = document.querySelector("h3");
document.addEventListener("keypress",function(){
    if(started==false){
        console.log("game is started ");
        started = true;
        levelUp();
    }
});
function userFlash(btn){
    btn.classList.add("userflash");
    setTimeout(function(){
       btn.classList.remove("userflash");
    },250);
}
function gameFlash(btn){
    btn.classList.add("flash");
    setTimeout(function(){
       btn.classList.remove("flash");
    },250);    
}
function levelUp(){
    level++;
    userSeq = [];
    head.innerText = `level ${level}`;   
    let btn = ["pink","cyan","orange","purple"];
    ranIdx = Math.floor(Math.random()*4);
    randColor = btn[ranIdx];
    randBtn = document.querySelector(`.${randColor}`);
    gameSeq.push(randColor);

    gameFlash(randBtn);
}
function checkAns(idx){
    if(userSeq[idx]==gameSeq[idx]){
        if(userSeq.length==gameSeq.length){
            setTimeout(levelUp,1000);
        }
    }
    else{
        head.innerHTML = `Game Over! Your score was ${level}<br>Press any key to start again!`;
        document.querySelector("body").style.backgroundColor = "red";
        setTimeout(function(){
            document.querySelector("body").style.backgroundColor = "white";
        },150);
        reset();
    }
}
function btnPress(){
    let btn = this;
    userFlash(btn);
    color = btn.getAttribute("id");
    userSeq.push(color);
    idx = userSeq.length-1;
    checkAns(idx);
}
let btns = document.querySelectorAll(".btn")
for(btn of btns){
    btn.addEventListener("click",btnPress);
}
function reset(){
    started = false;
    level = 0;
    gameSeq = [];
    userSeq = [];
}