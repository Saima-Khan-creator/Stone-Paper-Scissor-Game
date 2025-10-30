let userScore = 0;
let compScore = 0;

const choices = document.querySelectorAll(".choice");
const msg= document.querySelector("#msg");
const userScorePara = document.querySelector("#user-score");
const compScorepara = document.querySelector("#computer-score");

const genCompChoice = () =>{
    const options =["rock", "paper", "scissors"];
    const randIdx = Math.floor(Math.random() *3);
    return options[randIdx];
}
const drawGame = () =>{
    console.log("game is drawn");
    msg.innerText ="Drawn";
     msg.style.background="#081b31";

}

const showWinner = (userWin, userChoice , compChoice) =>{
    if(userWin){
        console.log("you win");
        msg.innerText = "you Win";
        userScore++;
        userScorePara.innerText = userScore;
         msg.innerText = `You win! Your ${userChoice} beats ${compChoice}`;
        msg.style.background="green";
    }else {
        console.log("you lose");
        msg.innerText = "You lose";
        compScore++;
        compScorepara.innerText = compScore;
      msg.innerText = `You lost. ${compChoice} beats your ${userChoice}`;

        msg.style.background="red";
    }
    
}
const playGame =(userChoice) => {
    console.log("user choice is", userChoice);
    const compChoice = genCompChoice();
    console.log("compchoise is ", compChoice);

    if (userChoice === compChoice){
    drawGame();
   
}else {
    let userWin = true;
    if(userChoice==="rock"){
        //paper, scissors
       userWin = compChoice==="paper" ? false : true;
    } else if( userChoice ==="paper"){
        userWin = compChoice==="scissors" ? false : true;
    } else {
        userWin = compChoice ==="rock" ? false : true;
    }
    showWinner(userWin , userChoice, compChoice);
}
};

choices.forEach((choice) => {
    choice.addEventListener( "click", () =>{
        const userChoice = choice.getAttribute("id");
        console.log("Clicked element:", choice);
        console.log("User choice ID:", userChoice);
        playGame(userChoice);
        
    })
})