// import { sleep,colors } from "./utils";

var WIDTH = 400;
var HEIGHT = 400;

const colors = [
    "#ff0077", "green", "blue", "red","yellow"
];
var LINE_COLOR = colors[0];

const CANVAS = document.getElementById("canvas");
WIDTH = CANVAS.width * 2;
HEIGHT = CANVAS.height * 2;
CANVAS.width = WIDTH;
CANVAS.height = HEIGHT;
const CTX = CANVAS.getContext("2d");

CTX.fillStyle = LINE_COLOR;

function intersectRect(r1, r2) {
  return !(r2.left > r1.right ||
    r2.right < r1.left ||
    r2.top > r1.bottom ||
    r2.bottom < r1.top);
}
function distanceBetween(p1, p2){
    return Math.sqrt((p2.x - p1.x) * (p2.x - p1.x) + (p2.y-p1.y)*(p2.y-p1.y));

}

var tiles;

var map = [
    [1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],
    [1,0,0,0,0,0,1,0,0,1,0,0,1,0,0,1,0,0,0,1],
    [1,0,0,1,0,0,1,0,0,1,0,0,1,0,0,1,0,0,0,1],
    [1,0,0,1,0,0,1,0,0,1,0,0,1,0,0,1,0,0,0,1],
    [1,0,0,1,0,0,1,0,0,0,0,0,0,0,0,0,0,0,0,1],
    [1,0,0,1,0,0,1,0,0,0,0,0,0,0,0,0,0,0,0,1],
    [1,0,0,1,0,0,1,0,0,0,0,0,0,0,0,0,0,0,0,1],
    [1,0,0,1,0,1,1,0,0,0,0,0,0,0,0,0,0,0,0,1],
    [1,0,0,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1],
    [1,0,0,1,0,0,0,0,0,1,0,0,0,0,0,0,0,0,0,1],
    [1,0,0,1,0,0,0,0,0,1,0,0,0,0,0,0,0,0,0,1],
    [1,0,0,1,1,1,1,0,0,1,1,1,0,0,0,0,0,0,0,1],
    [1,0,0,1,0,0,1,0,0,0,0,1,0,0,0,0,0,0,0,1],
    [1,0,0,1,0,0,1,0,0,0,0,0,0,0,0,0,0,0,0,1],
    [1,0,0,1,0,0,1,0,0,0,0,0,0,0,0,0,0,0,0,1],
    [1,0,0,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1],
    [1,0,0,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1],
    [1,0,0,1,0,0,1,0,0,0,0,0,0,0,0,0,0,0,0,1],
    [1,0,0,1,0,0,1,0,0,0,0,0,0,0,0,0,0,0,0,1],
    [1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],
];

var entityMap = [
    {pos: [2,2]}
];

const TILE_SIZE = 32;

var posX = 85;
var posY = 85;

var movingDirection = 0; //1f, -1b
var rotatingDirection = 0 //1d, -1e 

var angle = 0;
const PLAYER_SPEED = 2;
const PLAYER_ROTATE_SPEED = 2 * (Math.PI / 180);
const PLAYER_SIZE = 6;

function movePlayer(){
    var newX = posX + (Math.cos(angle) * PLAYER_SPEED * movingDirection);
    var newY = posY + (Math.sin(angle) * PLAYER_SPEED * movingDirection);

    var tileX = parseInt(newX / TILE_SIZE);
    var tileY = parseInt(newY / TILE_SIZE);

    if((newX != posX || newY != posY) && map[tileY][tileX] != 1){
        posX = newX;
        posY = newY;
        moved = true;
    }

    var newAngle = angle + rotatingDirection * PLAYER_ROTATE_SPEED;
    newAngle = newAngle % (2 * Math.PI);
    if(newAngle < 0){ newAngle = newAngle + (2 * Math.PI);}

    if(newAngle != angle) rotated = true;

    angle = newAngle;
}

const RAY_AMOUNT = 300;
const ANGLE = 60;
const MIDDLEANGLE = 30;

var increments = ANGLE/RAY_AMOUNT;

const MIDDLE = Math.ceil(RAY_AMOUNT/2);
const DPC = (WIDTH/2) / Math.tan(MIDDLE);
const SCALE = (WIDTH/RAY_AMOUNT) ;

var ray;
var tiles;
var imgTeste;

var sprites = [];
var zBuffer = [];


function castRays(){
    for (let r = 0; r < RAY_AMOUNT; r++) {
        var ry = posY;
        var rx = posX;

        var rAngle = ( (angle * (180 / Math.PI)) - (r - RAY_AMOUNT/2) * increments) * ( Math.PI/180);

        var interceptX = rx + (200 * Math.cos(rAngle));
        var interceptY = ry + (200 * Math.sin(rAngle));

        var breakout = 0;

        var foundWall = false;

        var destTileX=0;
        var destTileY=0;

        for (let i = 0; i < 200; i++) {
            destTileX = parseInt((rx + (i * Math.cos(rAngle)))/TILE_SIZE);
            destTileY = parseInt((ry + (i * Math.sin(rAngle)))/TILE_SIZE);

            if(!foundWall && map[destTileY][destTileX] == 1){
                interceptX = rx + (i * Math.cos(rAngle));
                interceptY = ry + (i * Math.sin(rAngle));
                breakout = i;
                foundWall = true;
                break;
            }

            // if(entityMap.find(e => e.pos == [destTileX, destTileY])){
            //     CTX2.fillRect((middlePosX ) + (destTileX*TILE_SIZE - posX), (middlePosY) + (destTileY*TILE_SIZE - posY), 3, 3);
            // }
            
        }
       
        var isVertical = interceptY % TILE_SIZE < 1 || (interceptY +1) % TILE_SIZE < 1;
        var pixelX = interceptX - (destTileX * TILE_SIZE);
        var pixelY = interceptY - (destTileY * TILE_SIZE);
        
        var pixel = isVertical? pixelX : pixelY;
        
        var distance = 2* Math.round(distanceBetween({x: interceptX, y: interceptY}, {x: posX, y:posY}));     
        var wallHeight = 800;
        var dPc = (WIDTH/2) / Math.tan(MIDDLEANGLE);
        var height = (wallHeight/distance) * dPc;

        CTX.fillStyle = LINE_COLOR;
        CTX.globalAlpha = (400 - distance) / 400;        

        // CTX.fillRect((r*SCALE), HEIGHT/2 - height - 140 , SCALE, height);    
        CTX.imageSmothingEnabled = false;
        CTX.drawImage(
            tiles, 
            pixel, 
            0, 
            1, 
            64, 
            (r*SCALE), 
            HEIGHT/2 - height - 140, 
            SCALE, 
            height)
        
      

    }
}

const hand = new Image(); 
hand.src = "game/assets/images/hand.png";
const handCutout = new Image(); 
handCutout.src = "game/assets/images/hand_cutout.png";

function drawHands() {
    CTX.globalAlpha = 1;

    //mascara
    // CTX.globalCompositeOperation = 'destination-out';
    // CTX.drawImage(handCutout, CANVAS.width - 160, CANVAS.height - 120, 165,138); 
    
    // CTX.globalCompositeOperation = 'source-over';
    // CTX.drawImage(hand, CANVAS.width - 161, CANVAS.height - 120, 165,138); 
    // CTX.drawImage(hand, CANVAS.width - 160, CANVAS.height - 120, 165,138); 
    // CTX.drawImage(hand, CANVAS.width - 159, CANVAS.height - 120, 165,138); 

    //diferença
    // CTX.globalCompositeOperation = 'difference';
    // CTX.drawImage(hand, CANVAS.width - 161, CANVAS.height - 120, 165,138); 
    // CTX.drawImage(hand, CANVAS.width - 160, CANVAS.height - 120, 165,138); 
    // CTX.drawImage(hand, CANVAS.width - 159, CANVAS.height - 120, 165,138); 
    // CTX.globalCompositeOperation = 'source-over';

    //padrao
    CTX.drawImage(hand, CANVAS.width - 161, CANVAS.height - 120, 165,138); 
    CTX.drawImage(hand, CANVAS.width - 160, CANVAS.height - 120, 165,138); 
    CTX.drawImage(hand, CANVAS.width - 159, CANVAS.height - 120, 165,138);

        // CTX.save();
        // CTX.scale(-1, 1);
        // CTX.drawImage(hand, 0, CANVAS.height - 120, -150,143); 
        // CTX.drawImage(hand, 0, CANVAS.height - 120, -150,143); 
        // CTX.drawImage(hand, 0, CANVAS.height - 120, -150,143); 
        // CTX.restore();

}


function update(deltaTime){
    movePlayer(); 
}

function render(interpolate){
    CTX.clearRect(0, 0, WIDTH, HEIGHT);  
    castRays();
    drawHands();
}


document.addEventListener('keydown', function(event) {    
    switch(event.key){
        case "w":
            movingDirection = 1;
            break;
        case "a":
            rotatingDirection = 1;
            break;
        case "s":
            movingDirection = -1;
            break;
        case "d":
            rotatingDirection = -1;
            break;
    }
});

document.addEventListener('keyup', function(event) {    
    switch(event.key){
        case "w":
            case "s":
            movingDirection = 0;
            break;
        case "d":
            case "a":
            rotatingDirection = 0;
            break;
    }
});

tiles = new Image();
tiles.src = "game/assets/images/walls.png";

