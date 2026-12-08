
let startScreen;
let scannerScreen;
let beginButton;
let cameraFeed;
let teamASmiley;
let teamBSmiley;

function setup() {
    startScreen = document.getElementById("start-screen");
    scannerScreen = document.getElementById("scanner-screen");
    beginButton = document.getElementById("begin-button");

    let canvas = createCanvas(640, 480);
    canvas.parent("canvas-container");

    // Hide the canvas until the scanner starts.
    canvas.hide();

    beginButton.addEventListener("click", function() {
    console.log("BEGIN BUTTON CLICKED!");
    startScanner();
	});
}



function startScanner() {
    if (cameraStarted) return;

    cameraStarted = true;

    startScreen.classList.add("hidden");
    scannerScreen.classList.remove("hidden");

    scannerStatus.textContent = "Requesting camera access...";

    cameraFeed = createCapture({
        video: {
            facingMode: "environment"
        },
        audio: false
    }, function() {
        scannerStatus.textContent = "CAMERA CONNECTED - SEARCHING...";
    });

    cameraFeed.size(640, 480);
    cameraFeed.hide();

    scannerCanvas.show();
}



function draw() {
    background(15, 25, 25);

    if (cameraFeed && cameraFeed.elt.readyState >= 2) {
        image(cameraFeed, 0, 0, width, height);

        scannerStatus.textContent = "SCANNER ACTIVE - SEARCHING...";
    } else {
        fill(101, 255, 181);
        textAlign(CENTER, CENTER);
        textSize(20);
        text("WAITING FOR CAMERA...", width / 2, height / 2);
    }
}
