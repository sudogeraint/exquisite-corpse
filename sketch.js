function setup() {
    createCanvas(400, 400);
}

function draw() {
    background(0);
    ellipse(mouseX, mouseY, 25);
    
    fill (random(255), random(255), random(255));

    saveButton = createButton('Save to JSON');
    saveButton.position(10, 10);
}
