let pokemons = ["Pikachu","Raichu","Bulbasaur","Mewtwo","Charizard"];
let yPos;

function setup(){
    createCanvas(200, 300);
    fill("pink");
    textAlign(CENTER,CENTER)
    textSize(20)
    // Task: Align the text to the center using textAlign
    // Task: set font size to 20 using textSize
    yPos = 100;
    for (let count =0; count < pokemons.length ; count++) {
text(pokemons[count],width/2,yPos)
yPos = yPos + 25
} 

}
