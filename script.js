const tree = document.getElementById('tree');
const btnNo = document.getElementById('btnNo');
const btnYes = document.getElementById('btnYes');
const text = document.getElementById('questionText');
/* ÁRBOL PERFECTO */
function createTree(){
   for(let i=0;i<90;i++){
       const h=document.createElement('div');
       h.className='tree-heart';
       const y=Math.random()*200;
       const spread=(200-y)/2;
       const x=(Math.random()*spread*2)-spread+150;
       h.style.left=`${x}px`;
       h.style.top=`${y}px`;
       tree.appendChild(h);
   }
}
createTree();
/* BOTÓN QUE HUYE */
btnNo.addEventListener('mouseover',()=>{
   btnNo.style.position='absolute';
   btnNo.style.left=Math.random()*80+"vw";
   btnNo.style.top=Math.random()*80+"vh";
});
/* LLUVIA */
const rain=document.getElementById('rain');
setInterval(()=>{
   const s=document.createElement('span');
   s.innerHTML="❤️";
   s.style.left=Math.random()*100+"vw";
   s.style.fontSize=(20+Math.random()*30)+"px";
   s.style.animationDuration=(3+Math.random()*2)+"s";
   rain.appendChild(s);
   setTimeout(()=>s.remove(),5000);
},300);
/* AL PRESIONAR SÍ */
btnYes.onclick=()=>{
   text.innerHTML="Que alegría,  Nos vemos el día de hoy paso por ti mi amor 💖🥰";
   document.getElementById('buttonGroup').style.display="none";
   setInterval(()=>{
       const f=document.createElement('div');
       f.className='firework';
       f.style.background=`hsl(${Math.random()*360},100%,60%)`;
       f.style.left=Math.random()*100+"vw";
       f.style.top=Math.random()*100+"vh";
       document.body.appendChild(f);
       setTimeout(()=>f.remove(),1200);
   },400);
};