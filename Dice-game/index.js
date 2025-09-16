var diceImages= document.querySelectorAll("img");
var results = [];

for(var i=0;i<4;i++)
{
    var randomNumber= Math.floor(Math.random()*6)+1;
    var randomImageSource = "./images/dice" + randomNumber + ".png";

    diceImages[i].setAttribute("src", randomImageSource);
    results.push(randomNumber);
}

var maxScore= Math.max(...results);

var winners=[];
for(var j=0;j< results.length;j++)
{
    if(results[j]=== maxScore)
    {
        winners.push("Player " + (j+1));
    }
}

if(winners.length===1)
{
    document.querySelector("h1").innerHTML = "🏆 " + winners[0] + " Wins!";
}
else{
    document.querySelector("h1").innerHTML = "🤝 It's a tie between " + winners.join(" & ");
}