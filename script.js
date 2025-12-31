var canvas = document.getElementById("fireworks");
var ctx = canvas.getContext("2d");

canvas.width = window.innerWidth;
canvas.height = window.innerHeight;

let fireworks = [];

function random(min, max){
  return Math.random() * (max - min) + min;
}

function createFirework(){
  const x = random(0, canvas.width);
  const y = random(0, canvas.height / 2);
  const radius = random(2, 4);
  const particles = [];

  for(let i=0;i<50;i++){
      particles.push({
          x:x,
          y:y,
          angle:Math.random()*360,
          speed:random(1,4),
          radius:radius,
          alpha:1
      });
  }

  fireworks.push(particles);
}

function draw(){
  ctx.clearRect(0,0,canvas.width,canvas.height);

  fireworks.forEach((particles,index)=>{
      particles.forEach(p=>{
          let rad = p.angle * Math.PI / 180;
          p.x += Math.cos(rad) * p.speed;
          p.y += Math.sin(rad) * p.speed;
          p.alpha -= 0.01;

          ctx.beginPath();
          ctx.arc(p.x,p.y,p.radius,0,Math.PI*2);
          ctx.fillStyle = `rgba(${Math.random()*255},${Math.random()*255},${Math.random()*255},${p.alpha})`;
          ctx.fill();
      });

      if(particles[0].alpha <= 0){
          fireworks.splice(index,1);
      }
  });

  requestAnimationFrame(draw);
}

function startCelebration(){
  setInterval(createFirework,500);
  document.getElementById("song").play();
}

draw();
