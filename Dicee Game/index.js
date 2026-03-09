// change the font size of h1 to fit with the text for anouncing the winner 
document.querySelector("h1").style.fontSize="2rem"
// for the left side of the image 

let randomNumber1 = Math.floor(Math.random()*6)+1;
let randomImage1 = "dice"+ randomNumber1;
document.querySelector(".img1").setAttribute("src","./images/"+randomImage1+".png")

// for the right side image 

let randomNumber2 = Math.floor(Math.random()*6)+1;
let randomImage2 = "dice"+ randomNumber2;
document.querySelector(".img2").setAttribute("src","./images/"+randomImage2+".png")

// Logic to get the winner 

// if player one wins 
if (randomNumber1>randomNumber2){
    document.querySelector("h1").innerHTML="Player One is the winner of the game !"
}
// if player two wins 
else if(randomNumber2>randomNumber1){
    document.querySelector("h1").innerHTML= "Player Two is the winner of the game !"
}else{
    document.querySelector("h1").innerHTML= " Draw !"
}
