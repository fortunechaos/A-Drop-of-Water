//sea green: #0a3d27
//sea blue: #098278

//I should start commenting my code better
new p5();

//arguably unnesescary to create my own variables here but could be useful if I want to toggle fullscreen in the future
let canvasWidth = windowWidth;
let canvasHeight = windowHeight;

//I'm calculating some things (like starting x position of the title) in terms of percentage of canvas space should I be doing that for these numbers as well?
let fontHeight = 20;
// currently this covers all potential buffer spaces on the page but I might need to make more variables for different spaces as this gets more complex
let bufferSpace = 5;
// space between the river + the ocean
let shoreline = 10;
//amount of distance the ocean words can change?
let fluxSpace = 20;


//for tracking the size of the paragraph
let wordsWidth = 1;
let wordsHeight = 1;

//for animating the water
let animationCount = 1;
let waterLevel;
let rising = true;

//the actual text of the poem, and splitting it into the requisite pieces for animating
let saltWater = "The moon moves the tides; urging an element it has never met. The water cycle sounds so simple on the page, a perfect carousel into the sky, water goes up then comes down again. Water changes rock, cuts through it. Slowly it moves too, as surely as anything it changes in a cycle so vast we cannot see it with our eyes. You and I are the water cycle. Water flows in caves the light of our eyes has never touched. The water comes into our body and the water carries out of our body the poisons we cannot keep. Rain clouds just waiting to sink into the ground. And yet it is there shifting the stone beneath our feet. Water pours from our eyes. River is not an object it is an action.";

let ocean = splitTokens(saltWater);
let oceanComplex = [];

class Coordinate {
  constructor(x, y){
    this.x = x;
    this.y = y;
  }
}

class oceanDrop {
  constructor(word, x, y, xOfArray, yOfArray){
    this.word = word;
    this.x = x;
    this.y = y;
    this.width = fontWidth(word);
    this.furthestLeft = x - fluxSpace;
    this.furthestRight = x + fluxSpace + this.width;
    if (this.furthestLeft < shoreline + bufferSpace){
      this.furthestLeft = shoreline + bufferSpace;
    }
    if (this.furthestRight > canvasWidth){
      this.furthestRight = canvasWidth - bufferSpace - this.width;
    }
    this.xOfArray = xOfArray;
    this.yOfArray = yOfArray;
  }
}

function fillOcean() {
  let baseOfWord = shoreline;
  let rowHeight = (canvasHeight*0.1);
  let horizontalCount = 0;
  let verticalCount = 1;
  for(let m = 0; m < ocean.length; m = m + 1){
    if (canvasWidth < baseOfWord + fontWidth(ocean[m]) + (fluxSpace*2)){
      baseOfWord = shoreline;
      horizontalCount = 0
      rowHeight = rowHeight + bufferSpace + fontHeight;
      verticalCount = verticalCount + 1;
      wordsHeight = verticalCount;
    }
    horizontalCount = horizontalCount + 1;
    if (horizontalCount > wordsWidth){
      wordsWidth = horizontalCount;
    }
    oceanComplex.push(new oceanDrop(ocean[m], baseOfWord, rowHeight, horizontalCount, verticalCount));
    baseOfWord = baseOfWord + fontWidth(ocean[m]) + (fluxSpace*2);
  }
  waterLevel = verticalCount;
}

function setup() {
  createCanvas(canvasWidth, canvasHeight);
  background('white');
  frameRate(5);
  availableWidth = canvasWidth - (fluxSpace * 2) - (bufferSpace * 2);
  fillOcean();
}

function draw() {
  textSize(fontHeight);
  background('white');
  fill('#098278');
  
  //text printed to the scene
  
  for (let n = 0; n < oceanComplex.length; n = n + 1){
    if(oceanComplex[n].yOfArray <= waterLevel){
      fill('#0a3d27');
    }
    else {
      fill('#098278');
    }
    text(oceanComplex[n].word, oceanComplex[n].x, oceanComplex[n].y);
  }
  if (frameCount%4 == 0){
    animationCount = animationCount + 1;
    if (animationCount > wordsHeight * 2){
      animationCount = 1;
    }
    if (rising == true){
      waterLevel = waterLevel - 1;
      if (waterLevel == 0){
        rising = false;
      }
    }
    else {
      waterLevel = waterLevel + 1
      if (waterLevel == wordsHeight){
        rising = true;
      }
    }
  }
}