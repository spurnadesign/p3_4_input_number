//var inputnumber = document.getElementById("input_number");
var ample = document.getElementById ("input_number");
var alt = document.getElementById ("input_number_alt");
//var color_blau = document.getElementById("colorblue")
var hue_color = document.getElementById ("color_hue");
function setup() {
  var c = createCanvas(400, 400);
  c.parent ("canvaWrapper");
  
}

function draw() {
  background(20,220,300);
  fill(hue_color.value, 200, 150);
  colorMode(HSB);
//  textSize (parseInt(inputnumber.value));
//  textAlign (CENTER);
 // for ( var posx=0; posx < inputnumber.value; posx++){
//text(inputnumber.value, random (width), random (height));
rect(width/2, height/2, ample.value, alt.value);
  }
  

