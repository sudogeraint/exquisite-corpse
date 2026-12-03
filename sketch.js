function setup() {
    createCanvas(800, 600);
}

function draw() {
    background(220);
    ellipse(mouseY, mouseX, 50);
    
    fill (random(10,200));
    stroke(90);

    saveButton = createButton('Save to JSON');
    saveButton.position(10, 10);
}
