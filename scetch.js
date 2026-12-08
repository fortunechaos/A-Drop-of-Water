new p5();

let waterMap = document.getElementById("mapCanvas");
let mapImage;
let mapPNG;
let pinD = 10;

let canvasWidth = (windowWidth/2) - windowWidth*0.01;
let canvasHeight = 2548/(3602/canvasWidth);

let flowing;
let stagnant;

let easel;

class Pin {
    constructor(x, y, link, color) {
        this.x = x;
        this.y = y;
        this.link = link;
        this.color = color;
        this.boundingX = x - (pinD/2);
        this.boundingY = y - (pinD/2);
        this.boundingW = x + (pinD/2);
        this.boundingH = y + (pinD/2);
    }

    pinRender() {
        fill(this.color);
        circle(this.x, this.y, pinD);
    }

    mouseTrack() {
        if (mouseX >= this.boundingX && mouseX <= this.boundingW && mouseY >= this.boundingY && mouseY <= this.boundingH){
            return true;
        } else {
            return false;
        }
    }
}

async function setup() {
    mapImage = createCanvas(canvasWidth, canvasHeight);
    mapImage.parent(waterMap);
    mapImage.id("waterCycle");
    mapPNG = await loadImage('https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a0/The_water_cycle%2C_blank_with_no_text%2C_cropped_correctly.jpg/1920px-The_water_cycle%2C_blank_with_no_text%2C_cropped_correctly.jpg?utm_source=commons.wikimedia.org&utm_campaign=index&utm_content=thumbnail&_=20261114123020');
    background(mapPNG);
    stagnant = new Pin((canvasWidth*0.4), (canvasHeight*0.8), 'stagnant.html', 'red');
    flowing = new Pin((canvasWidth*0.5), (canvasHeight*0.6), 'flowing.html', 'yellow');
    waves = new Pin(canvasWidth*0.9, canvasHeight*0.8, 'waves.html', 'green');
    trench = new Pin(canvasWidth*0.77, canvasHeight*0.77, 'mosquitos.html', 'red');
    stagnant.pinRender();
    flowing.pinRender();
    waves.pinRender();
    trench.pinRender();
    easel = document.getElementById("waterCycle");
}

function draw() {
    if (flowing.mouseTrack() == true){
        easel.style.cursor = "pointer";
    } else if (stagnant.mouseTrack() == true){
        easel.style.cursor = "pointer";
    } else if (waves.mouseTrack() == true){
        easel.style.cursor = "pointer";
    } else if (trench.mouseTrack() == true){
        easel.style.cursor = "pointer";
    } else {
        easel.style.cursor = "auto";
    }
}

function mouseClicked() {
    if (flowing.mouseTrack() == true){
        window.open(flowing.link);
    }
    if (stagnant.mouseTrack() == true){
        window.open(stagnant.link);
    }
    if (waves.mouseTrack() == true){
        window.open(waves.link);
    }
    if (trench.mouseTrack() == true){
        window.open(trench.link);
    }
}