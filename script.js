let box1 = document.querySelector(".box1");
let firstInput = document.querySelector(".firstInput");
let firstBtn = document.querySelector(".firstBtn");
let firstError = document.querySelector(".firstError");

let box2 = document.querySelector(".box2");
let secondInput = document.querySelector(".secondInput");
let secondBtn = document.querySelector(".secondBtn");
let secondHeading = document.querySelector(".secondHeading");
let secondError = document.querySelector(".secondError");

let box3 = document.querySelector(".box3");
let thirdInput = document.querySelector(".thirdInput");
let thirdBtn = document.querySelector(".thirdBtn");
let thirdHeading = document.querySelector(".thirdHeading");
let thirdError = document.querySelector(".thirdError");

let box4 = document.querySelector(".box4");
let fourthInput = document.querySelector(".fourthInput");
let fourthBtn = document.querySelector(".fourthBtn");
let fourthHeading = document.querySelector(".fourthHeading");
let chances = document.querySelector(".chances");

let winner = document.querySelector(".winner");
let looser = document.querySelector(".looser");

let playerOneName;
let playerTwoName;
let chance = 5;

firstBtn.addEventListener("click",  () => {

    if (firstInput.value == "") {
        firstError.innerHTML = "Please Enter Your Name";
    }

    else {
        playerOneName = firstInput.value;

        box1.style.display = "none";
        box2.style.display = "block";

        secondHeading.innerHTML = "Welcome " + playerOneName;
    }

});



secondBtn.addEventListener("click",  () => {

    if (secondInput.value == "") {
        secondError.innerHTML = "Please Enter a Number";
    }

    else if (secondInput.value > 10 || secondInput.value < 1) {
        secondError.innerHTML = "Enter a Number Between 1 to 10";
    }

    else {
        box2.style.display = "none";
        box3.style.display = "block";
    }

});



thirdBtn.addEventListener("click",  () => {

    if (thirdInput.value == "") {
        thirdError.innerHTML = "Please Enter Your Name";
    }

    else {

        playerTwoName = thirdInput.value;

        box3.style.display = "none";
        box4.style.display = "block";

        fourthHeading.innerHTML = "Welcome " + playerTwoName;

    }

});





fourthBtn.addEventListener("click", () => {

    
    if (fourthInput.value == secondInput.value) {

        box4.style.display = "none";
        winner.style.display = "block";

    }

    else {

        chance--;

        chances.innerHTML ="Chance Remaining " + chance;

        if (chance == 0) {

            box4.style.display = "none";
            looser.style.display = "block";

        }

    }

});