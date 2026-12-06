

// make js constants
// make constants from button classes
const Start_2013 = document.querySelector("#Button_2013"); //const Start_2013 will stay linked to HTML ID #Button_2013
const Start_2018 = document.querySelector("#Button_2018");
const Start_2026 = document.querySelector("#Button_2026");

const change = document.querySelector(".right");

// make constants from text classes
const Half_text = document.querySelectorAll(".half_table"); // js constant Half_Red will stay linked to html class .half_table
const Last_text = document.querySelectorAll(".last_table");
const Half_orange = document.querySelectorAll(".half_orange");
const Last_orange = document.querySelectorAll(".last_orange");

// make constants from audio files
const newplayer = new Audio("sounds/Ordis_New.ogg");
const returplayer = new Audio("sounds/Ordis_Return.ogg");
const oldplayer = new Audio("sounds/Ordis_Old.ogg");

// make js triggers
Start_2013.addEventListener("click", full_table); // on the constant button Start_2013 described above, watch for a click, call function button click
Start_2018.addEventListener("click", some_table);
Start_2026.addEventListener("click", no_table);
//Button functions

function full_table(){
    oldplayer.play()
    Half_text.forEach(element => {
        element.style.color = "Black";
    });
    Last_text.forEach(element => {
        element.style.color = "Black";
    });
    Half_orange.forEach(element => {
        element.style.color = "Black";
    });
    Last_orange.forEach(element => {
        element.style.color = "Black";
    })
};

function some_table(){
    returplayer.play()
    Half_text.forEach(element => { //This is a class so it needs more
        element.style.color = "Red";
    });
    Last_text.forEach(element => {
        element.style.color = "Black";
    });
    Half_orange.forEach(element => {
        element.style.color = "Orange";
    });
        Last_orange.forEach(element => {
        element.style.color = "Black";
    })
};


function no_table(){
    newplayer.play();
    Half_text.forEach(element => { //This is a class so it needs more
        element.style.color = "Red";
    });
    Last_text.forEach(element => {
        element.style.color = "Red";
    });
    Half_orange.forEach(element => {
        element.style.color = "Orange";
    });    
        Last_orange.forEach(element => {
        element.style.color = "Orange";
    })
};