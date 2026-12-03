function setup() {
    createCanvas(800, 600);
}

function draw() {
    background(220);
    ellipse(mouseX, mouseY, 25);
    
    fill (random(255), random(255), random(255));
    stroke(90);

    saveButton = createButton('Save to JSON');
    saveButton.position(10, 10);
}
