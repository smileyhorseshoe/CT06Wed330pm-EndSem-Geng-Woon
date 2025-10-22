
let posX, xSpeed, dia;

function setup(){
    createCanvas(600, 400);
    posX = width/ 2;
    xSpeed = 5;
    fill('limegreen');
    dia = 50
}
function draw(){
    background("skyblue")
    circle(posX,height/2, dia)
    posX = posX + xSpeed
     if (posX > 570) {
    xSpeed = xSpeed*-1 
    }
    if(posX < 30) {
        xSpeed = xSpeed*-1
    }
}