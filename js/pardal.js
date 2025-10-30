let boques =['👄','🫦','💋'];
let p =[];
//let p1;

function setup() {
  createCanvas(displayWidth,displayHeight);
  for(let i=0; i<30; i++){
    p[i]=new Pardal(random(width),random(0,200), ceil(random(-1,2)));
  }
  //p1= new Pardal (width,100, floor(random(0,3)));
}

function draw() {
  background('#5399BA');
  for(let i=0; i<p.length; i++){
    p[i].show();
    p[i].move();
  }
   //p1.show();
   //p1.move();
}

class Pardal{
  constructor(x,y,rb){
    this.x=x;
    this.y=y;
    this.rab=rb;
  }
  show(){
   scale(1);
   translate(this.x,this.y);
    push();
    fill('#ff4400');
    triangle(0,200,100,150,100,200);
    ellipseMode(CORNER);
    fill('#ffcc00');
    ellipse(100,140,150,75);
    fill('#ff4400');
    triangle(234,200,275,150,275,200);
    triangle(234,200,300,150,300,200);
    textSize(30);
    text('👀',50,180);
    text(boques [this.rab],50,205);
    pop();
  }
  move (){
    this.x=this.x-1;
    if(this.x<-250){
      this.x=width+250;
    }
  }
}