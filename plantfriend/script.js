// Define color constants
const GREEN = "#00FF00";
const YELLOW = "#FFFF00";
const RED = "#FF0000";


var redLowMark = 10;
var pureYellowLowMark = 30;
var greenLowMark = 40;
var greenHighCutoff = 60;
var pureYellowHighMark = 70;
var redHighMark = 90;

function numberToHexColor(value) {
    if (value <= redLowMark || value >= redHighMark) return RED;
    if (value >= greenLowMark && value <= greenHighCutoff) return GREEN;
    
    let ratio;
    if (value > greenHighCutoff && value <= pureYellowHighMark) {
        ratio = (value - greenHighCutoff) / (pureYellowHighMark - greenHighCutoff);
        return interpolateColor(GREEN, YELLOW, ratio);
    }
    if (value > pureYellowHighMark && value <= redHighMark) {
        ratio = (value - pureYellowHighMark) / (redHighMark - pureYellowHighMark);
        return interpolateColor(YELLOW, RED, ratio);
    }
    if (value >= pureYellowLowMark && value < greenLowMark) {
        ratio = (greenLowMark - value) / (greenLowMark - pureYellowLowMark);
        return interpolateColor(GREEN, YELLOW, ratio);
    }
    if (value >= redLowMark && value < pureYellowLowMark) {
        ratio = (pureYellowLowMark - value) / (pureYellowLowMark - redLowMark);
        return interpolateColor(YELLOW, RED, ratio);
    }
    
    return RED; // Fallback
}


function interpolateColor(color1, color2, ratio) {
    const hex = (color) => parseInt(color.slice(1), 16);
    const r1 = (hex(color1) >> 16) & 0xff;
    const g1 = (hex(color1) >> 8) & 0xff;
    const b1 = hex(color1) & 0xff;
    
    const r2 = (hex(color2) >> 16) & 0xff;
    const g2 = (hex(color2) >> 8) & 0xff;
    const b2 = hex(color2) & 0xff;
    
    const r = Math.round(r1 + (r2 - r1) * ratio).toString(16).padStart(2, '0');
    const g = Math.round(g1 + (g2 - g1) * ratio).toString(16).padStart(2, '0');
    const b = Math.round(b1 + (b2 - b1) * ratio).toString(16).padStart(2, '0');
    
    return `#${r}${g}${b}`;
}



function shuffle(array) {
  let currentIndex = array.length;

  // While there remain elements to shuffle...
  while (currentIndex != 0) {

    // Pick a remaining element...
    let randomIndex = Math.floor(Math.random() * currentIndex);
    currentIndex--;

    // And swap it with the current element.
    [array[currentIndex], array[randomIndex]] = [
      array[randomIndex], array[currentIndex]];
  }
}

var drone = new Pizzicato.Sound('./audio/drone.mp3', function() {
    // Sound loaded!
    drone.volume = 0.1
    drone.loop = true
});

var clickSound = new Pizzicato.Sound('./audio/click.m4a', function() {
    // Sound loaded!
    clickSound.volume = 1.5
});

var waterSound = new Pizzicato.Sound('./audio/coloradoFall1.mp3', function() {
    // Sound loaded!
    waterSound.volume = 0.4
    waterSound.loop = true
});

var sunSound = new Pizzicato.Sound('./audio/sun3.mp3', function() {
    // Sound loaded!
    sunSound.volume = 0.3
    sunSound.attack = 1
    sunSound.release = 3
    sunSound.loop = true
});

var cloudSound = new Pizzicato.Sound('./audio/wind.mp3', function() {
    // Sound loaded!
    cloudSound.volume = 1
    cloudSound.attack = 1
    cloudSound.release = 3
    cloudSound.loop = true
});

var rainSoundLoud = new Pizzicato.Sound('./audio/rain.mp3', function() {
    // Sound loaded!
    rainSoundLoud.volume = 0.3
    rainSoundLoud.attack = 0.5
    rainSoundLoud.release = 2
    rainSoundLoud.loop = true
});

var rainSoundSoft = new Pizzicato.Sound('./audio/rainsoft.mp3', function() {
    // Sound loaded!
    rainSoundSoft.volume = 0.3
    rainSoundSoft.attack = 0.5
    rainSoundSoft.release = 2
    rainSoundSoft.loop = true
});


var radiatorSound = new Pizzicato.Sound('./audio/radiator2.mp3', function() {
    // Sound loaded!
    radiatorSound.volume = 1
    radiatorSound.attack = 0.5
    radiatorSound.release = 0.5
    radiatorSound.loop = true
});
var lightSound = new Pizzicato.Sound('./audio/areverbed.mp3', function() {
    // Sound loaded!
    lightSound.volume = 0.3
    lightSound.attack = 0.5
    lightSound.release = 2
    lightSound.loop = true
});

var fanSound1 = new Pizzicato.Sound('./audio/fan3.mp3', function() {
    // Sound loaded!
    fanSound1.volume = 0.1
});
var fanSound2 = new Pizzicato.Sound('./audio/fan3.mp3', function() {
    // Sound loaded!
    fanSound2.volume = 0.13
});
var fanSound3 = new Pizzicato.Sound('./audio/fan3.mp3', function() {
    // Sound loaded!
    fanSound3.volume = 0.1
});
var fanSound4 = new Pizzicato.Sound('./audio/fan3.mp3', function() {
    // Sound loaded!
    fanSound4.volume = 0.08
});

allMelodies = []
for(var i = 1; i <=12;i++){
    var pianoMelody = new Pizzicato.Sound('./audio/mel'+i+'_edited.mp3', function() {
    });
    pianoMelody.volume = 0.3 + Math.random()*0.2
    allMelodies.push(pianoMelody)
}
shuffle(allMelodies)

var fanSounds = [fanSound1, fanSound2, fanSound3, fanSound4]

drone.attack = 4


const canvas = document.getElementById("roomCanvas");
const ctx = canvas.getContext("2d");

// Offscreen canvas for caching composited background
const bgCanvas = document.createElement("canvas");
const bgCtx = bgCanvas.getContext("2d");
var bgDirty = true;
var needsRedraw = true;

// Original aspect ratio
const originalWidth = 2500;
const originalHeight = 1400;
const aspectRatio = originalWidth / originalHeight;

// Debug mode (set to true for now)
let debug = false;

// Image paths

icons = ["water.png","light.png","heat.png"]
loadedIcons = []
icons.forEach(src => {
    const img = new Image();
    img.src = "icons/"+src;
    loadedIcons[src] = img;
});




const imagePaths = {
    bgWithSkyHole: "room/bgWithSkyHole.png",
    sky: "room/sky.png",
    sun: "room/sun.png",
    cloud: "room/cloud.png",
    darkcloud: "room/darkcloud.png",
    desk: "room/desk.png",
    radiator: "room/radiator.png",
    fixture: "room/fixture.png",
    switch1: "room/switch1.png",
    switchOff1: "room/switchOff1.png",
    switchOn1: "room/switchOn1.png",
    switch2: "room/switch2.png",
    switchOff2: "room/switchOff2.png",
    switchOn2: "room/switchOn2.png",
    windowClosed: "room/windowClosed.png",
    windowOpen: "room/windowOpen.png",
    // outsideCloudy: "room/outsideCloudy.png",
    // outsideSunny: "room/outsideSunny.png",
    fan1: "room/fan1.png",
    fan2: "room/fan2.png",
    fan3: "room/fan3.png",
    fan4: "room/fan4.png",
    fan5: "room/fan5.png",
    fan6: "room/fan6.png",
    fan7: "room/fan7.png",
    rain1: "room/rain1.png",
    rain2: "room/rain2.png",
    rain3: "room/rain3.png",
    rain4: "room/rain4.png",
    rain5: "room/rain5.png",
    outsiderain1: "room/outsiderain1.png",
    outsiderain2: "room/outsiderain2.png",
    outsiderain3: "room/outsiderain3.png",
    outsiderain4: "room/outsiderain4.png",
    outsiderain5: "room/outsiderain5.png",
    outsiderain6: "room/outsiderain6.png",
    outsiderain7: "room/outsiderain7.png",
    outsiderain8: "room/outsiderain8.png",
    radiator1: "room/radiator1.png",
    radiator2: "room/radiator2.png",
    radiator3: "room/radiator3.png",
    radiator4: "room/radiator4.png",
    radiator5: "room/radiator5.png",
    w1: "room/w1.png",
    w2: "room/w2.png",
    w3: "room/w3.png",
    w4: "room/w4.png",
    w5: "room/w5.png",
    w6: "room/w6.png",
    w7: "room/w7.png",
    w8: "room/w8.png",
    w9: "room/w9.png",
    w10: "room/w10.png",
    w11: "room/w11.png",
    w12: "room/w12.png",
    w13: "room/w13.png",
    sink: "room/sink.png",
    lightOn: "room/lightOn.png",
    startButton: "room/start.png",
};

var isSinkOn = false

fanSoundIndex = 0
function nextFan(){
    for(var i = 1; i<=7;i++){
        if(imageState["fan"+i]){
            var nextFan = i-1
            if(nextFan == 0){
                nextFan = 7
            }
            imageState["fan"+i] = false
            imageState["fan"+(nextFan)] = true
            if(imageState["fan3"]){
                fanSoundIndex+=1
                fanSounds[fanSoundIndex%fanSounds.length].stop()
                fanSounds[fanSoundIndex%fanSounds.length].play()
            }
        }
    }
}

var nextRainIndex = 0

function nextRain(){
    console.log("raining?")
    clearAllRain()
    imageState["rain"+(nextRainIndex)] = true
    nextRainIndex+=1
    if(nextRainIndex == 6){
        nextRainIndex = 1
    }
}

function clearAllRain(){
    for(var i = 1; i<=5;i++){
        imageState["rain"+i] = false
    }
}

var nextRainInterval = null

var nextOutsideRainIndex = 0

function nextOutsideRain(){
    console.log("raining?")
    clearAllOutsideRain()
    imageState["outsiderain"+(nextOutsideRainIndex)] = true
    nextOutsideRainIndex+=1
    if(nextOutsideRainIndex == 9){
        nextOutsideRainIndex = 1
    }
}

function clearAllOutsideRain(){
    for(var i = 1; i<=8;i++){
        imageState["outsiderain"+i] = false
    }
}

var nextOutsideRainInterval = null





function nextWater(){
    var whichToDo = Math.round(Math.random()*13) + 1
    for(var i = 1; i<=13;i++){
        imageState["w"+i] = (whichToDo == i)
    }
}

radiatorShaking = false

function nextRadiator(){
    var whichToDo = Math.round(Math.random()*5) + 1
    for(var i = 1; i<=5;i++){
        imageState["radiator"+i] = (whichToDo == i)
    }

    if(radiatorShaking){
        iMGxOffsets["radiator"] = 10 * Math.random() - 5
        iMGyOffsets["radiator"] = 10 * Math.random()
    }else{
        iMGxOffsets["radiator"] = 0
        iMGyOffsets["radiator"] = 0
    }
    bgDirty = true;
    needsRedraw = true;
}

// Object to track which images should be drawn
const imageState = new Proxy({
    sky: true,
    sun: true,
    cloud: true,
    darkcloud: true,
    outsiderain1:false,
    outsiderain2:false,
    outsiderain3:false,
    outsiderain4:false,
    outsiderain5:false,
    outsiderain6:false,
    outsiderain7:false,
    outsiderain8:false,
    bgWithSkyHole: true,
    lightOn: false,
    fixture: true,
    fan1: true,
    radiator: true,
    desk: true,
    switch1: true,
    switchOff1: true,
    switch2: true,
    switchOff2: true,
    // outsideSunny: true,
    windowClosed: true,
    windowOpen: false,
    w1:false,
    w2:false,
    w3:false,
    w4:false,
    w5:false,
    w6:false,
    w7:false,
    w8:false,
    w9:false,
    w10:false,
    w11:false,
    w12:false,
    w13:false,
    sink: true,
    radiator1:false,
    radiator2:false,
    radiator3:false,
    radiator4:false,
    radiator5:false,
    rain1:false,
    rain2:false,
    rain3:false,
    rain4:false,
    rain5:false,

    startButton: false
}, {
    set(target, prop, value) {
        if (target[prop] !== value) {
            target[prop] = value;
            bgDirty = true;
            needsRedraw = true;
        }
        return true;
    }
});

let radiatorInterval = null

setTimeout(function(){
    imageState["startButton"] = true
},1000)

function activateRadiator(){
    radiatorOnEffectArea.setActive(true)
    radiatorSound.play()
    radiatorInterval = setInterval(nextRadiator,80)
    radiatorShaking = true
    setTimeout(function(){
        radiatorShaking = false
    },5000)
    setTimeout(function() {
        clearInterval(radiatorInterval)
        for(var i = 1; i<=5;i++){
            imageState["radiator"+i] = false
        }
        radiatorOnEffectArea.setActive(false)
        radiatorSound.stop()
        setTimeout(activateRadiator, 50000 + (Math.random() *30000))
    },30000 + (Math.random() *15000))
}


const images = {};

// Load images
let loadedImages = 0;
Object.keys(imagePaths).forEach(key => {
    const img = new Image();
    img.src = imagePaths[key];
    img.onload = () => {
        loadedImages++;
        if (loadedImages === Object.keys(imagePaths).length) {
            resizeCanvas();
            requestAnimationFrame(draw);
        }
    };
    images[key] = img;
});

class Plant {
    constructor(x, y, size, images) {
        this.x = x;
        this.y = y;
        this.size = size;
        this.isDragging = false;
        this.offsetX = 0;
        this.offsetY = 0;
        this.images = images; // Array of image sources
        this.loadedImages = {};
        this.status = {
            heat:50,
            light:50,
            water: 50,
            growth: 0,
        }
        this.needs = {
            heat:0,
            light:-2,
            water: -0.2,
            growth: 0.1,
        }

        // Load images
        this.images.forEach(src => {
            const img = new Image();
            img.src = src;
            this.loadedImages[src] = img;
        });
    }

    // Check if mouse is inside the plant bounds
    isClicked(mouseX, mouseY) {
        return (
            mouseX >= this.x &&
            mouseX <= this.x + this.size &&
            mouseY >= this.y &&
            mouseY <= this.y + this.size
        );
    }

    // Start dragging
    startDrag(mouseX, mouseY) {
        this.isDragging = true;
        this.offsetX = mouseX - this.x;
        this.offsetY = mouseY - this.y;
    }

    // Move plant while dragging
    drag(mouseX, mouseY) {
        if (this.isDragging) {
            this.x = mouseX - this.offsetX;
            this.y = mouseY - this.offsetY;
        }
    }

    // Stop dragging
    stopDrag() {
        this.isDragging = false;
    }

    // Draw the plant on canvas
    draw(ctx, scaleX, scaleY) {
        if(!this.isDragging && this.y <800){
            this.y+=5;
        }
        this.images.forEach(src => {
            if (this.loadedImages[src]) {
                var offset = 0
                if(src.includes("plant")){
                    offset = 0.56 * this.size
                }
                ctx.drawImage(this.loadedImages[src], this.x * scaleX, (this.y - offset)  * scaleY, this.size * scaleX, this.size * scaleY);
            }
        });
        var keysInDisplayOrder = ["light","water", "heat"]
        for(var i = 0; i < 3; i++){
            ctx.beginPath();
            ctx.roundRect((this.x + 100)*scaleX, (this.y - 175 + (50*i))*scaleY, this.status[keysInDisplayOrder[i]]*this.size * scaleX * (0.01 * 0.6), 20 * scaleY, 10 * scaleY); // x, y, width, height, radius
            ctx.fillStyle = numberToHexColor(this.status[keysInDisplayOrder[i]]);
            ctx.lineWidth = 5;
            ctx.globalAlpha = 1;
            ctx.strokeStyle = "grey"
            ctx.stroke();
            ctx.fill(); 
            var iconSize = 60
        
            ctx.drawImage(loadedIcons[keysInDisplayOrder[i]+".png"], (this.x + 100 - (iconSize/2))*scaleX, (this.y - 195 + (50*i))*scaleY, iconSize*scaleX,iconSize*scaleY);

            // var fontHeight = 40*scaleY
            // ctx.font = Math.round(fontHeight)+"px sans-serif";
            // ctx.fillStyle = "black"
            // ctx.fillText(keysInDisplayOrder[i], (this.x + 105)*scaleX, (this.y - 150 + (50*i) + 30)*scaleY)
        }
    }
    runStatus(ctx,scaleX,scaleY){
        if(!isStarted){
            return
        }
        for (let key in this.needs) {
            if (this.status.hasOwnProperty(key)) {
                this.status[key] += this.needs[key] * frameDurrInSeconds;
                if(this.status[key] < 0){
                    this.status[key] = 0
                }
                if(key !="growth"){
                    if(this.status[key] > 100 ){
                        this.status[key] = 100
                    }
                }
            }
        }
        var howManyPoints = 50;
        for(var z = 0; z < effectAreas.length; z++){
            var countInside = 0
            var effect = effectAreas[z]
            for(var i = 0; i < howManyPoints;i++){
                var randX = this.x + (Math.random()*this.size)
                var randY = this.y + (Math.random()*this.size)

                if(debug){
                    ctx.fillStyle = "white"
                    ctx.globalAlpha = 1
                    ctx.beginPath(); // Start a new path
                    ctx.arc(randX*scaleX, randY*scaleX, 1, 0, 2 * Math.PI); // Draw a circle (x=50, y=50, radius=20, start angle=0, end angle=2π)
                    ctx.fill(); // Or ctx.fill() to fill the circle                    
                    
                }

                if(!effect.isActive){
                    continue
                }
                if(effect.isInside(randX,randY)){
                    countInside+=1
                }
            }          
            var applicationRatio = countInside / howManyPoints
            // Apply effect based on ratio
            for (let key in effect.status) {
                // console.log({key,applicationRatio,frameDurrInSeconds,effect})
                if (this.status.hasOwnProperty(key)) {
                    this.status[key] += applicationRatio * effect.status[key] * frameDurrInSeconds;
                }
            }
        }
        this.updateStatusDisplay();
    }



    updateStatusDisplay() {
        function updateElement(id, value) {
            let element = document.getElementById(id);
            let roundedValue = Math.round(Math.min(100, Math.max(0, value))); // Round & keep between 0-100
            if(id.includes("growth")){
                roundedValue = Math.round(Math.min(100000000000, Math.max(0, value))); // Round & keep between 0-100
            }
            element.textContent = roundedValue;

            // Apply color coding
            if (roundedValue >= 40 && roundedValue <= 60) {
                element.style.color = "green";
            } else if ((roundedValue >= 15 && roundedValue < 40) || (roundedValue > 60 && roundedValue <= 85)) {
                element.style.color = "orange";
            } else {
                element.style.color = "red"; 
            }
            if(id.includes("growth")){
                element.style.color = "green";
            }
        }
        updateElement("lightArea", this.status.light);
        updateElement("tempArea", this.status.heat);
        updateElement("waterArea", this.status.water !== undefined ? this.status.water : "N/A");
        updateElement("growthArea", this.status.growth);
    }
}




// Create plant instances (you can add more!)
const plants = [
    new Plant(800, 400, 400, ["pot/orange.png","pot/dirt.png", "pot/Background.png", "plant/baby.png"]),
];



class EffectArea {
    constructor(color,active, vertices, containsPointFunc, status) {
        this.color = color;
        this.vertices = vertices; // List of {x, y} points
        this.containsPointFunc = containsPointFunc; // Function to determine if a point is inside
        this.isActive = active
        this.activationTime = 0
        this.status = status
        if(active){
            this.activationTime = Date.now()
        }
    }

    getActive(){
        return this.isActive;
    }

    setActive(isActive){
        this.isActive = isActive
        this.activationTime = Date.now()
    }

    shouldDrawEffect(){
        if(!isStarted){
            return false
        }
        if(!this.isActive){
            return false
        }
        if(Date.now() - this.activationTime < 2000){
            return true;
        }
        for (const plant of plants) {
            if(plant.isDragging){
                return true
            }
        }
        return false;
    }

    // Draw the effect area (for debug purposes)
    draw(ctx, scaleX, scaleY) {
        if(!this.shouldDrawEffect()){
            return
        }
        ctx.fillStyle = this.color;
        ctx.strokeStyle = this.color;
        ctx.lineWidth = 5;
        ctx.globalAlpha = 0.1; // 50% transparency
        ctx.beginPath();

        let firstPoint = this.vertices[0];
        ctx.moveTo(firstPoint.x * scaleX, firstPoint.y * scaleY);

        for (let i = 1; i < this.vertices.length; i++) {
            ctx.lineTo(this.vertices[i].x * scaleX, this.vertices[i].y * scaleY);
        }

        ctx.closePath();
        ctx.fill();
        ctx.globalAlpha = 1.0; // Reset transparency
        ctx.stroke();
    }

    // Check if a point is inside the shape
    isInside(mouseX, mouseY) {
        return this.containsPointFunc(mouseX, mouseY, this.vertices);
    }
}

// Example point-in-polygon function (Ray-Casting Algorithm)
function pointInPolygon(px, py, vertices) {
    let inside = false;
    let j = vertices.length - 1;

    for (let i = 0; i < vertices.length; i++) {
        let xi = vertices[i].x, yi = vertices[i].y;
        let xj = vertices[j].x, yj = vertices[j].y;

        let intersect = ((yi > py) !== (yj > py)) &&
                        (px < (xj - xi) * (py - yi) / (yj - yi) + xi);
        if (intersect) inside = !inside;

        j = i;
    }

    return inside;
}

var sunnyWindowClosedEffectArea = new EffectArea("yellow", true, 
        [{ x: 1714, y: 66 }, { x: 1327, y: 1304 }, { x: 2110, y: 1304 }, { x: 2400, y: 875 }, { x: 2340, y: 63 }], 
        pointInPolygon,
        {
            heat:0.3,
            light:3,
            water:-0.2,
            growth: 1,
        }
    );
var sunnyWindowOpenEffectArea = new EffectArea("yellow", false, 
        [{ x: 1714, y: 66 }, { x: 883, y: 1304 }, { x: 2110, y: 1304 }, { x: 2400, y: 875 }, { x: 2340, y: 63 }], 
        pointInPolygon,
        {
            heat:1,
            light:4,
            water:-0.5,
            growth: 3,
        }
    );
var cloudyWindowOpenEffectArea = new EffectArea("#ffffb3", false, 
        [{ x: 1714, y: 66 }, { x: 1514, y: 1304 }, { x: 2110, y: 1304 }, { x: 2400, y: 875 }, { x: 2340, y: 63 }], 
        pointInPolygon,
        {
            heat:-0.2,
            light:2.2,
            water:-0.5,
            growth: 1,
        }
    );
var cloudyWindowClosedEffectArea = new EffectArea("#ffffb3", false, 
        [{ x: 1714, y: 66 }, { x: 1614, y: 1304 }, { x: 2110, y: 1304 }, { x: 2400, y: 875 }, { x: 2340, y: 63 }], 
        pointInPolygon,
        {
            heat:0,
            light:1.8,
            water:-0.3,
            growth: .6,
        }
    );
var rainyWindowOpenEffectArea = new EffectArea("blue", false, 
        [{ x: 1714, y: 66 }, { x: 600, y: 1160 }, { x: 2100, y: 1160 }, { x: 2340, y: 63 }], 
        pointInPolygon,
        {
            heat:-0.2,
            light:1,
            water:1,
            growth: 2,
        }
    );
var rainyWindowClosedEffectArea = new EffectArea("grey", false, 
        [{ x: 1714, y: 66 }, { x: 1733, y: 896 }, { x: 2400, y: 875 }, { x: 2340, y: 63 }], 
        pointInPolygon,
        {
            heat:0,
            light:1.8,
            water:0,
            growth:0,
        }
    );





var lightOnEffectArea = new EffectArea("yellow",  false,
        [{ x: 875, y: 265 }, { x: 714, y: 1160 }, { x: 1340, y: 1160 }, { x: 1100, y: 265 }], 
        pointInPolygon,
        {
            heat:0,
            light:2.3,
            water:-0.1,
            growth: 0.1,
        }
    )

var fanOnEffectArea = new EffectArea("DeepSkyBlue", false,
        [{ x: 363, y: 316 }, { x: 237, y: 1307 }, { x: 1691, y: 1307 }, { x: 1564, y: 316 }],
        pointInPolygon,
        {
            heat:-1,
            light:0,
            water:-0.1,
            growth: 0,
        }
    )
var waterOnEffectArea = new EffectArea("blue", false,
        [{ x: 2150, y: 1110 }, { x: 2100, y: 1314 }, { x: 2277, y: 1314 }, { x: 2266, y: 1110 }],
        pointInPolygon,
        {
            heat:-20,
            light:0,
            water:30,
            growth: 0,
        }
    )

var radiatorOnEffectArea = new EffectArea("red", false,
        [{ x: 1331, y: 1350 }, { x: 1331, y: 998 }, { x: 1250, y: 750 }, { x: 1042, y: 521 }, { x: 798, y: 329 }, { x: 532, y: 216 }, { x: 279, y: 180 }, { x: 5, y: 180 }, { x: 5, y: 1350 }],
        pointInPolygon,
        {
            heat:2,
            light:0,
            water:-2,
            growth: 0,
        }
    )

// Create effect areas
const effectAreas = [
    lightOnEffectArea,
    sunnyWindowClosedEffectArea,
    sunnyWindowOpenEffectArea,
    cloudyWindowClosedEffectArea,
    cloudyWindowOpenEffectArea,
    rainyWindowClosedEffectArea,
    rainyWindowOpenEffectArea,
    fanOnEffectArea,
    radiatorOnEffectArea,
    waterOnEffectArea,
];

// Update draw function to render effect areas
function drawEffectAreas(scaleX, scaleY) {
    effectAreas.forEach(area => area.draw(ctx, scaleX, scaleY));
}

var currentWeather = "sun"


windowFunctions = {
    sun:{
        startOpen: function(){
            sunnyWindowOpenEffectArea.setActive(true)
            sunSound.play()
        },
        endOpen: function(){
            sunnyWindowOpenEffectArea.setActive(false)
            sunSound.stop()
        },
        startClosed: function(){
            sunnyWindowClosedEffectArea.setActive(true)
        },
        endClosed: function(){
            sunnyWindowClosedEffectArea.setActive(false)
        },
    },
    cloud:{
        startOpen: function(){
            cloudyWindowOpenEffectArea.setActive(true)
            cloudSound.play()
        },
        endOpen: function(){
            cloudyWindowOpenEffectArea.setActive(false)
            cloudSound.stop()
        },
        startClosed: function(){
            cloudyWindowClosedEffectArea.setActive(true)
        },
        endClosed: function(){
            cloudyWindowClosedEffectArea.setActive(false)
        },
    },
    darkcloud:{
        startOpen: function(){
            rainyWindowOpenEffectArea.setActive(true)
            nextRainInterval = setInterval(nextRain,100)
            nextOutsideRainInterval= setInterval(nextOutsideRain,100)

            rainSoundLoud.play()
        },
        endOpen: function(){
            clearInterval(nextRainInterval)
            clearAllRain()

            clearInterval(nextOutsideRainInterval)
            clearAllOutsideRain()

            rainyWindowOpenEffectArea.setActive(false)
            rainSoundLoud.stop()
        },
        startClosed: function(){
            nextOutsideRainInterval= setInterval(nextOutsideRain,100)
            rainyWindowClosedEffectArea.setActive(true)
            rainSoundSoft.play()
        },
        endClosed: function(){
            clearInterval(nextOutsideRainInterval)
            clearAllOutsideRain()
            rainyWindowClosedEffectArea.setActive(false)
            rainSoundSoft.stop()
        },
    }
}



function SwitchToWeather(key){
    fadeFromWeather(currentWeather, key, 2000)
    setTimeout(function(){
        if(imageState["windowOpen"]){
            windowFunctions[currentWeather].endOpen()
            currentWeather = key
            windowFunctions[currentWeather].startOpen()
        }else{
            windowFunctions[currentWeather].endClosed()
            currentWeather = key
            windowFunctions[currentWeather].startClosed()
        }
    },1000)
}



// Class for defining clickable areas
class StaticClickArea {
    constructor(x, y, width, height, callback) {
        this.x = x;
        this.y = y;
        this.width = width;
        this.height = height;
        this.callback = callback;
    }

    isClicked(mouseX, mouseY, scaleX, scaleY) {
        return (
            mouseX >= this.x &&
            mouseX <= (this.x + this.width)  &&
            mouseY >= this.y &&
            mouseY <= (this.y + this.height)
        );
    }

    drawDebug(scaleX, scaleY) {
        if (debug) {
            ctx.fillStyle = "rgba(255, 0, 0, 0.5)"; // Semi-transparent red
            ctx.fillRect(this.x * scaleX, this.y * scaleY, this.width * scaleX, this.height * scaleY);
            ctx.strokeStyle = "red";
            ctx.lineWidth = 2;
            ctx.strokeRect(this.x * scaleX, this.y * scaleY, this.width * scaleX, this.height * scaleY);
        }
    }
}

var fanInterval = null;
var waterInterval = null;


// Click areas
const clickAreas = [
    new StaticClickArea(1700, 30, 700, 880, () => {
        console.log("Clicked window! Toggling open/closed.");
        if (imageState["windowClosed"]) {
            imageState["windowClosed"] = false;
            imageState["windowOpen"] = true;
            windowFunctions[currentWeather].endClosed()
            windowFunctions[currentWeather].startOpen()
        } else {
            imageState["windowClosed"] = true;
            imageState["windowOpen"] = false;
            windowFunctions[currentWeather].endOpen()
            windowFunctions[currentWeather].startClosed()
        }
    }),
    new StaticClickArea(90, 320, 150, 230, () => {
        console.log("Clicked switch! Toggling lights.");
        if (imageState["switchOff1"]) {
            imageState["switchOff1"] = false;
            imageState["switchOn1"] = true;
            imageState["lightOn"] = true;
            lightOnEffectArea.setActive(true)
            lightSound.play()
            clickSound.play()
        } else {
            imageState["switchOff1"] = true;
            imageState["switchOn1"] = false;
            imageState["lightOn"] = false;
            lightOnEffectArea.setActive(false)
            lightSound.stop()
            clickSound.play()
        }
    }),
    new StaticClickArea(290, 320, 150, 230, () => {
        console.log("Clicked switch! Toggling FAN.");
        if (imageState["switchOff2"]) {
            imageState["switchOff2"] = false;
            imageState["switchOn2"] = true;
            fanInterval = setInterval(nextFan,100)
            fanOnEffectArea.setActive(true)
            clickSound.play()
        } else {
            imageState["switchOff2"] = true;
            imageState["switchOn2"] = false;
            clearInterval(fanInterval)
            fanOnEffectArea.setActive(false)
            clickSound.play()
        }
    }),
    new StaticClickArea(2140, 970, 350, 450, () => {
        console.log("Clicked switch! Toggling sink.");
        if (!isSinkOn) {
            waterInterval = setInterval(nextWater,60)
            isSinkOn = true
            waterOnEffectArea.setActive(true)
            waterSound.play()
        } else {
            clearInterval(waterInterval)
            isSinkOn = false
            for(var i = 1; i<=13;i++){
                imageState["w"+i] = false
            }
            waterOnEffectArea.setActive(false)
            waterSound.stop()
            // fanOnEffectArea.setActive(false)
        }
    }),
];

// Resize canvas while keeping aspect ratio
function resizeCanvas() {
    let maxWidth = window.innerWidth * 0.9;
    let maxHeight = window.innerHeight * 0.75;

    let cssWidth, cssHeight;
    if (maxWidth / aspectRatio <= maxHeight) {
        cssWidth = maxWidth;
        cssHeight = maxWidth / aspectRatio;
    } else {
        cssHeight = maxHeight;
        cssWidth = maxHeight * aspectRatio;
    }

    // Use devicePixelRatio for sharp rendering on high-DPI screens
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.style.width = cssWidth + "px";
    canvas.style.height = cssHeight + "px";
    canvas.width = cssWidth * dpr;
    canvas.height = cssHeight * dpr;
    bgCanvas.width = canvas.width;
    bgCanvas.height = canvas.height;
    bgDirty = true;
    needsRedraw = true;
}


var isStarted = false


function playNextMelody() {
    allMelodyCounter+=1
    var mel = allMelodies[allMelodyCounter % allMelodies.length]
    mel.stop()
    mel.play()
    if(Math.random() < 0.1){
        shuffle(allMelodies)
    }
    setTimeout(playNextMelody,5500 + (5000 * Math.random()))

}

var allMelodyCounter = 0
function startAudio(){
    timeAtStart = Date.now()
    // Resume AudioContext on user gesture — browsers suspend it by default
    if (Pizzicato.context.state === 'suspended') {
        Pizzicato.context.resume();
    }
    clickSound.play()
    drone.play()
    setTimeout(playNextMelody,7000)
}


// Function to get the correct event coordinates for both mouse and touch events
function getEventCoordinates(event) {
    const rect = canvas.getBoundingClientRect();

    let clientX, clientY;

    if (event.touches) {
        // Handle touch event
        clientX = event.touches[0].clientX;
        clientY = event.touches[0].clientY;
    } else {
        // Handle mouse event
        clientX = event.clientX;
        clientY = event.clientY;
    }

    // Map CSS pixel coordinates to original game coordinates
    const mouseX = (clientX - rect.left) * (originalWidth / rect.width);
    const mouseY = (clientY - rect.top) * (originalHeight / rect.height);

    return { mouseX, mouseY };
}

// Start interaction (mousedown/touchstart)
function handleStart(event) {
    event.preventDefault(); // Prevent scrolling on touch devices
    needsRedraw = true;

    if (!isStarted) {
        imageState["startButton"] = false;
        startAudio();
        isStarted = true;

        setTimeout(startNotSunnyWeather, 120000);
        setTimeout(activateRadiator, 80000);
    }
    let scaleX = canvas.width / originalWidth;
    let scaleY = canvas.height / originalHeight;

    const { mouseX, mouseY } = getEventCoordinates(event);
    console.log({ mouseX, mouseY });

    let isClickingOnPlant = false;

    // Check if any plant is clicked, take priority over click areas
    for (const plant of plants) {
        if (plant.isClicked(mouseX, mouseY)) {
            plant.startDrag(mouseX, mouseY);
            isClickingOnPlant = true;
        }
    }

    if (!isClickingOnPlant) {
        clickAreas.forEach(area => {
            if (area.isClicked(mouseX, mouseY, scaleX, scaleY)) {
                area.callback();
            }
        });
    }
}

// Drag movement (mousemove/touchmove)
function handleMove(event) {
    event.preventDefault(); // Prevent unwanted scrolling on mobile

    const { mouseX, mouseY } = getEventCoordinates(event);
    needsRedraw = true;

    // Dragging the selected plant
    for (const plant of plants) {
        plant.drag(mouseX, mouseY);
    }
}

// Stop interaction (mouseup/touchend)
function handleEnd() {
    for (const plant of plants) {
        plant.stopDrag();
    }
}

// Add event listeners for both desktop and mobile
canvas.addEventListener("mousedown", handleStart);
canvas.addEventListener("mousemove", handleMove);
canvas.addEventListener("mouseup", handleEnd);

canvas.addEventListener("touchstart", handleStart, { passive: false });
canvas.addEventListener("touchmove", handleMove, { passive: false });
canvas.addEventListener("touchend", handleEnd);

// Modify draw function to render all plants
function drawPlants(scaleX,scaleY) {
    for (const plant of plants) {
        plant.draw(ctx, scaleX, scaleY);
        plant.runStatus(ctx,scaleY,scaleY)
    }
}

var lastAnimationFrame = 0
var frameDurrInSeconds = 0

script = [
    [1000, ""],
    [2000, "hello!"],
    [1000, ""],
    [5000, "looks like your plant wants","some more light!"],
    [6000, "drag it near the window!"],
    [5000, "Mmm...","the light bar isn't", "going up very fast",],
    [5000, "click on the window to open it?"],
    [2000, "that's better!"],
    [1500, ""],
    [8000, "if your plant is thirsty,","you can use the sink"],
    [8000, "or if your plant is too warm,","use the fan to cool it down", " ", "(try the switches on the side)"],
    [3000, ""],
]

var timeAtStart = 0

var iMGyOffsets = {
    sun: -500,
    cloud: 0,
    darkcloud: 0,
}
var iMGxOffsets = {
    sun: 0,
    cloud: 0,
    darkcloud: 0
}
var iMGopacities = {
    sun: 1,
    cloud: 0,
    darkcloud: 0
}

var weatherFadeStartTime = 0;
var weatherFadeDuration = 0;
var fadingKeys = { key1: null, key2: null };

var windowEffects = {}


function fadeFromWeather(key1, key2, time) {
    console.log("called!")
    console.log({key1,key2,time})
    weatherFadeStartTime = Date.now();
    weatherFadeDuration = time;
    fadingKeys = { key1:key1, key2:key2};
}

function updateWeatherFade() {
    if (!fadingKeys.key1 || !fadingKeys.key2 || weatherFadeDuration === 0) return;

    let elapsed = Date.now() - weatherFadeStartTime;
    let progress = Math.min(elapsed / weatherFadeDuration, 1); // Ensure progress is capped at 1

    let key1 = fadingKeys.key1;
    let key2 = fadingKeys.key2;

    iMGopacities[key1] = 1 - progress; // Fading out key1
    iMGopacities[key2] = progress;     // Fading in key2
    bgDirty = true;
    needsRedraw = true;

    if (progress === 1) {
        // Reset fade state when transition is complete
        fadingKeys = { key1: null, key2: null };
        weatherFadeDuration = 0;
    }
}

function startNotSunnyWeather(){
    if(Math.random()<0.4){
        SwitchToWeather("darkcloud")  
    }else{
        SwitchToWeather("cloud")        
    }
    setTimeout(function(){
        SwitchToWeather("sun")        
    },30000 +(Math.random() * 15000))
    
    setTimeout(function(){
        startNotSunnyWeather()        
    },60000 +(Math.random() * 30000))
}

var lastScriptIndex = -1;

function draw() {
    updateWeatherFade()

    // Check if any plant is being dragged or falling (gravity)
    for (const plant of plants) {
        if (plant.isDragging || plant.y < 800) {
            needsRedraw = true;
        }
    }

    // Check if tutorial text changed
    if (isStarted) {
        var tempRunningTotal = 0
        var tempIndex = 0
        var tempElapsed = Date.now() - timeAtStart
        for (var i = 0; i < script.length; i++) {
            if (tempElapsed > tempRunningTotal) {
                tempIndex = i
            }
            tempRunningTotal += script[i][0]
        }
        if (tempIndex !== lastScriptIndex) {
            needsRedraw = true;
            lastScriptIndex = tempIndex;
        }
        // Status bars tick while game is running
        needsRedraw = true;
    }

    if (!needsRedraw) {
        requestAnimationFrame(draw);
        return;
    }

    // Compute scale factors for click areas
    let scaleX = canvas.width / originalWidth;
    let scaleY = canvas.height / originalHeight;

    // Rebuild background cache if dirty
    if (bgDirty) {
        bgCtx.clearRect(0, 0, bgCanvas.width, bgCanvas.height);
        Object.keys(imageState).forEach(key => {
            if (imageState[key] && images[key]) {
                var yOffset = 0
                var xOffset = 0
                var opacity = 1
                if(key in iMGyOffsets){
                    yOffset = iMGyOffsets[key] * scaleY
                }
                if(key in iMGxOffsets){
                    xOffset = iMGxOffsets[key] * scaleX
                }
                if(key in iMGopacities){
                    opacity = iMGopacities[key]
                }
                bgCtx.globalAlpha = opacity
                bgCtx.drawImage(images[key], 0+xOffset, 0+yOffset, bgCanvas.width, bgCanvas.height);
                bgCtx.globalAlpha = 1
            }
        });
        bgDirty = false;
    }

    ctx.clearRect(0, 0, canvas.width, canvas.height);

    // Single blit of cached background
    ctx.drawImage(bgCanvas, 0, 0);

    // Draw clickable areas if debug mode is enabled
    clickAreas.forEach(area => area.drawDebug(scaleX, scaleY));

    drawEffectAreas(scaleX, scaleY);

    // Draw all plants
    drawPlants(scaleX, scaleY);

    if(lastAnimationFrame == 0){
        frameDurrInSeconds = 0
    }else{
        frameDurrInSeconds = (Date.now() - lastAnimationFrame) / 1000
    }

    var fontHeight = 60*scaleY
    ctx.font = Math.round(fontHeight)+"px sans-serif";

    indexToSay = 0
    runningTotal = 0
    howLongHasItBeen = Date.now() - timeAtStart
    for(var i = 0; i < script.length;i++){
        if(howLongHasItBeen > runningTotal){
            indexToSay = i
        }
        runningTotal += script[i][0]
    }
    ctx.fillStyle = "black"
    for(i = 1; i <script[indexToSay].length;i++){
        ctx.fillText(script[indexToSay][i], 584 * scaleX, (353 + (90*i)) * scaleY);
    }
    lastAnimationFrame = Date.now()
    needsRedraw = false;
    requestAnimationFrame(draw);
}

// Resize canvas when window resizes
window.addEventListener("resize", resizeCanvas);