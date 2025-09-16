//var Jarabe;
noseX = 0
noseY = 0

hansRigthX = 0
hansRightY = 0

function preload(){
  Bandera_Mexico = loadImage('banddera.png');
  marco_Mexico = loadImage('Macro.png');
  cato = loadImage ('cat-cat-meme.gif');

 //Jarabe = loadSound('jarabe_tapatio.mp3'   );
}

function setup() {
canvas = createCanvas(500, 500);
  canvas.center();
  video = createCapture(VIDEO);
  video.size(500, 500);
  video.hide();

  poseNet = ml5.poseNet(video, modelLoader)
  poseNet.on('pose',gotPoses)
    //Jarabe.play()
    //Jarabe.setVolume(0.5);
}

function modelLoader(){
console.log("se esta ejecutando")
}

function gotPoses(results){
if(results.length > 0){
  //console.log(results)
  noseX = (results[0].pose.nose.x+50)
  noseY = (results[0].pose.nose.y-55)

  hansRigthX = (results[0].pose.rightWrist.x)
  hansRightY = (results[0].pose.rightWrist.y-300)
}

}

function draw() {
    image(video ,0, 0, 580, 500)
    image(Bandera_Mexico,noseX,noseY-95, 110,110)
    image(marco_Mexico, -10, -10,520, 520)
    image(cato,hansRigthX,hansRightY, 100,100)


}
