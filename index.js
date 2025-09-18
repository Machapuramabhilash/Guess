let random = Math.floor(Math.random()*100);
let input = document.getElementById("input");
let result = document.getElementById("result");
let chances = document.getElementById("chances");
let count=0
function guessBtn(){
    if(input.value==random){
        result.style.color = "green";
        result.textContent="Congratulation. you are guess is coorect!";
        chances.textContent = "Total no.of chances: "+count;
    }else if(input.value<random){
        result.style.color = "red";
        result.textContent="Oops! You are guess is too low."
        count++;
    }else{
        result.textContent="Oops! You are guess is too high."
        result.style.color = "red";
        count++;
    }
}