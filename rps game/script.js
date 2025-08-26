let container = document.querySelector('.container');
let weaponBox=container.querySelector('.weapon-box');
let playerChoices=container.querySelector('.player-choices');
let weapons= weaponBox.querySelectorAll('.weapons div');

let player=playerChoices.querySelector('.player-choice img');
let computer=document.querySelector('.computer-choice img');
let resultBox=container.querySelector('.result-box');
let resultText=resultBox.querySelector('h3');
let playAgainButton=resultBox.querySelector('.play-again');

let won=0;
let lost=0;
let draw=0;
let wonText=container.querySelector('.score-box .won h3 span');
let lostText=container.querySelector('.score-box .lost h3 span');
let drawText=container.querySelector('.score-box .draw h3 span');

let computerChoices = ['rock', 'paper', 'scissors'];
let Outcomes={
    rockrock:"Draw",
    rockpaper:"Computer Wins",
    rockscissors:"Player Wins",
    paperrock:"Player Wins",
    paperpaper:"Draw",
    paperscissors:"Computer Wins",
    scissorsrock:"Computer Wins",
    scissorspaper:"Player Wins",
    scissorsscissors:"Draw"

}
for(let i=0;i<weapons.length;i++)
{
    weapons[i].addEventListener('click',(e)=>
        {
            player.src=`images/rock.png`;
            computer.src=`images/rock.png`;
            weaponBox.style.display='none';
            playerChoices.style.display="block";
            setTimeout(() => {
              playerChoices.classList.add('active');
            }
            ,500);
            setTimeout(() => {
                let playerChoice = playerChoices.querySelectorAll("div");
                for(let i=0;i<playerChoice.length;i++)
                {
                    playerChoice[i].style.animationPlayState="paused";

                }
                player.src=e.target.src;

                let randomIndex = computerChoices[Math.floor(Math.random() * computerChoices.length)];

                // console.log(randomIndex);
                computer.src=`images/${randomIndex}.png`;
                let playerChoiceName = e.target.parentElement.className;
                console.log(playerChoiceName);
                let computerChoiceName = randomIndex;
                let outcome = Outcomes[playerChoiceName + computerChoiceName];

                showResult(outcome);
               
            },3000);

        })
}
let showResult=(outcome)=>{
  
    container.style.height="650px";
    resultBox.style.display="block";

    if(outcome=="Player Wins")
    {
        resultText.innerHTML=`Congrats, You Won &#x1F389`;
        won++;
        wonText.innerHTML=won;
    }
    else if(outcome=="Computer Wins")
    {
        resultText.innerHTML=`Sorry, You Lost &#x1F622`;
        lost++;
        lostText.innerHTML=lost;
    }
    else if(outcome=="Draw")
    {
        resultText.innerHTML=`It's a Draw &#x1F610`;
        draw++;
        drawText.innerHTML=draw;
    }
    playAgainButton.addEventListener('click',()=>{
        playerChoices.classList.remove('active');
        container.style.height="550px";
        resultBox.style.display="none";
        weaponBox.style.display='block';
        playerChoices.style.display="none";
        let playerChoice = playerChoices.querySelectorAll("div");
                for(let i=0;i<playerChoice.length;i++)
                {
                    playerChoice[i].style.animationPlayState="running";

                }
        // computer.src="images/question.png";
        // player.src="images/question.png";
        // resultBox.style.display="none";
        // container.style.height="380px";

        
       
    })
  
    
}