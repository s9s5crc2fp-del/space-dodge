
const c=document.getElementById('game'),x=c.getContext('2d');
let p={x:180,y:560,w:40,h:20},obs=[],score=0,left=false,right=false;
onkeydown=e=>{if(e.key==='ArrowLeft')left=true;if(e.key==='ArrowRight')right=true;}
onkeyup=e=>{if(e.key==='ArrowLeft')left=false;if(e.key==='ArrowRight')right=false;}
setInterval(()=>obs.push({x:Math.random()*360,y:-20,w:20,h:20}),700);
function loop(){
 if(left)p.x-=5;if(right)p.x+=5;p.x=Math.max(0,Math.min(360,p.x));
 x.clearRect(0,0,400,600);
 x.fillStyle='cyan';x.fillRect(p.x,p.y,p.w,p.h);
 x.fillStyle='red';
 for(let i=obs.length-1;i>=0;i--){
  let o=obs[i];o.y+=4;x.fillRect(o.x,o.y,o.w,o.h);
  if(o.y>620){obs.splice(i,1);score++;continue;}
  if(o.x<p.x+p.w&&o.x+o.w>p.x&&o.y<p.y+p.h&&o.y+o.h>p.y){alert('Game Over! Score:'+score);location.reload();}
 }
 x.fillStyle='white';x.font='20px sans-serif';x.fillText('Score:'+score,10,25);
 requestAnimationFrame(loop);
}
loop();
