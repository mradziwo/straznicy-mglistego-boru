// Ostoja engine. Content lives in src/content/*.js
{
'use strict';
const VERSION='__VERSION__';
const $=id=>document.getElementById(id);
const cv=$('c'),ctx=cv.getContext('2d');
const T=16;
let VW=0,VH=0;
function resize(){const w=innerWidth,h=innerHeight,s=Math.max(2,Math.min(w,h)/(T*10));VW=Math.ceil(w/s);VH=Math.ceil(h/s);cv.width=VW;cv.height=VH;ctx.imageSmoothingEnabled=false}
addEventListener('resize',resize);resize();

// ---------- pixel helpers
const rng=s=>()=>{s|=0;s=s+0x6D2B79F5|0;let t=Math.imul(s^s>>>15,1|s);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296};
const mk=(w,h,f)=>{const c=document.createElement('canvas');c.width=w;c.height=h;const g=c.getContext('2d');f(g,c);return c};
const R=(g,x,y,w,h,c)=>{g.fillStyle=c;g.fillRect(x,y,w,h)};
const circ=(g,cx,cy,r,c)=>{g.fillStyle=c;for(let y=0;y<16;y++)for(let x=0;x<16;x++){const dx=x+.5-cx,dy=y+.5-cy;if(dx*dx+dy*dy<=r*r)g.fillRect(x,y,1,1)}};
function outline(c){const g=c.getContext('2d'),w=c.width,h=c.height,d=g.getImageData(0,0,w,h),a=d.data,o=new Uint8ClampedArray(a);const op=(x,y)=>x>=0&&y>=0&&x<w&&y<h&&a[(y*w+x)*4+3]>40;for(let y=0;y<h;y++)for(let x=0;x<w;x++){const i=(y*w+x)*4;if(a[i+3]>40)continue;if(op(x-1,y)||op(x+1,y)||op(x,y-1)||op(x,y+1)){o[i]=26;o[i+1]=18;o[i+2]=14;o[i+3]=255}}d.data.set(o);g.putImageData(d,0,0);return c}
const flip=c=>mk(c.width,c.height,g=>{g.translate(c.width,0);g.scale(-1,1);g.drawImage(c,0,0)});

// ---------- tiles
const GR=['#5b9b3d','#4d8a33','#6daf48','#3f7a2b'];
function grass(g,seed){R(g,0,0,16,16,GR[0]);const r=rng(seed);for(let i=0;i<18;i++){const x=r()*16|0,y=r()*16|0,k=r();R(g,x,y,1,1,k<.45?GR[1]:k<.8?GR[2]:GR[3]);if(k<.3)R(g,x,y+1,1,1,GR[1])}}
const TILE={};
const def=(ch,n,f)=>{TILE[ch]=[...Array(n)].map((_,i)=>mk(16,16,g=>f(g,i)))};
def('.',4,(g,i)=>grass(g,i*31+7));
def(',',3,(g,i)=>{grass(g,i+50);const r=rng(i+99),cols=['#f2e35c','#f07fa6','#ffffff','#9fc8ff'];for(let k=0;k<3;k++){const x=2+r()*12|0,y=2+r()*12|0,c=cols[r()*4|0];R(g,x-1,y,3,1,c);R(g,x,y-1,1,3,c);R(g,x,y,1,1,'#f8a03a')}});
def('g',2,(g,i)=>{R(g,0,0,16,16,'#3f7f2e');const r=rng(i+200);for(let k=0;k<11;k++){const x=r()*15|0,y=4+r()*12|0;R(g,x,y-3,1,4,'#2f6a24');R(g,x+1,y-4,1,4,'#5ea13f');R(g,x+1,y-4,1,1,'#8cc65a')}});
def('=',3,(g,i)=>{R(g,0,0,16,16,'#c9a46a');const r=rng(i+300);for(let k=0;k<14;k++)R(g,r()*16|0,r()*16|0,1,1,r()<.5?'#b48f58':'#dcbb83');const x=r()*13|0,y=r()*13|0;R(g,x,y,2,1,'#9c8a78');R(g,x,y+1,2,1,'#7a6a5a')});
def('~',2,(g,i)=>{R(g,0,0,16,16,'#2f6d8f');R(g,0,0,16,1,'#245a78');for(let y=3;y<16;y+=5)for(let x=(i*3+y)%8;x<16;x+=8)R(g,x,y,3,1,'#6fb3cf')});
def('b',2,(g,i)=>{R(g,0,0,16,16,'#4b5a32');const r=rng(i+400);for(let k=0;k<14;k++)R(g,r()*16|0,r()*16|0,2,1,r()<.5?'#3c4a28':'#5e6b3c');R(g,3+i*6,6+i*3,4,2,'#2f4a44');R(g,4+i*6,6+i*3,2,1,'#5a8078')});
def('Y',2,(g,i)=>{g.drawImage(TILE.b[i],0,0);for(let k=0;k<4;k++){const x=2+k*3+i;R(g,x,4+(k%2)*2,1,11,'#6f7a3a');R(g,x,3+(k%2)*2,1,3,'#7a4a2a')}});
const tree=(g,i,fruit)=>{grass(g,i+500);R(g,7,11,3,5,'#5a3a22');R(g,7,11,1,5,'#3f2716');const cs=[['#2e6b2c','#1f4d20','#3f8a3a','#5aa64a'],['#2a5f34','#1a4226','#3a7f45','#58a05e'],['#3a6a26','#27501a','#4f8a33','#76b04a']][i%3];circ(g,8,7,6.6,cs[1]);circ(g,8,6.5,5.8,cs[0]);circ(g,7,5.5,3.6,cs[2]);R(g,5,4,2,1,cs[3]);R(g,6,3,1,1,cs[3]);if(fruit){const r=rng(i+9);for(let k=0;k<5;k++){const x=3+r()*10|0,y=3+r()*7|0;R(g,x,y,2,2,'#d23a2a');R(g,x,y,1,1,'#f08070')}}};
def('T',3,(g,i)=>tree(g,i,0));
def('a',2,(g,i)=>tree(g,i,1));
def('F',1,g=>{grass(g,600);R(g,0,5,16,2,'#8a5a30');R(g,0,10,16,2,'#8a5a30');R(g,0,5,16,1,'#b07a44');R(g,0,10,16,1,'#b07a44');for(const x of[2,12]){R(g,x,3,2,11,'#6a4224');R(g,x,3,1,11,'#9a6a3a')}});
def('R',1,g=>{R(g,0,0,16,16,'#8e3b2e');for(let y=0;y<16;y+=4){R(g,0,y,16,1,'#b4573f');R(g,0,y+3,16,1,'#5e2219');for(let x=(y/4%2)*4;x<16;x+=8)R(g,x,y+1,1,2,'#6a2a20')}});
def('H',1,g=>{R(g,0,0,16,16,'#b98a58');for(let y=3;y<16;y+=4)R(g,0,y,16,1,'#8c6238');R(g,0,0,16,2,'#4a2e1a')});
def('w',1,g=>{g.drawImage(TILE.H[0],0,0);{R(g,4,4,8,7,'#3a2617');R(g,5,5,6,5,'#8fc3d8');R(g,7,5,1,5,'#3a2617');R(g,5,7,6,1,'#3a2617');R(g,5,5,2,1,'#e0f4fa')}});
def('X',1,g=>{grass(g,1400);R(g,2,6,12,9,'#6a4224');R(g,2,6,12,3,'#8a5a30');R(g,2,9,12,1,'#3a2617');R(g,2,6,1,9,'#c8a050');R(g,13,6,1,9,'#c8a050');R(g,7,8,2,3,'#c8a050');R(g,7,10,2,1,'#1a1a1a');R(g,3,14,10,1,'#0003')});
def('D',1,g=>{g.drawImage(TILE.H[0],0,0);R(g,3,3,10,13,'#3a2617');R(g,4,4,8,12,'#6a4224');R(g,4,4,8,1,'#8a5a30');R(g,7,4,1,12,'#4a2e1a');R(g,10,10,1,1,'#e8c060')});
def('W',1,g=>{grass(g,700);R(g,3,2,1,9,'#5a3a22');R(g,12,2,1,9,'#5a3a22');R(g,2,1,12,2,'#8e3b2e');circ(g,8,11,5.5,'#7d7d84');circ(g,8,11,4,'#1a2a3a');R(g,5,10,3,1,'#4a7a9a');R(g,7,3,2,6,'#8a8a90')});
def('B',1,g=>{grass(g,800);R(g,3,8,2,8,'#5a3a22');R(g,11,8,2,8,'#5a3a22');R(g,1,2,14,9,'#7a4f2c');R(g,1,2,14,1,'#a06a3a');R(g,3,4,4,5,'#efe6cf');R(g,9,3,4,4,'#efe6cf');R(g,4,5,2,1,'#555');R(g,4,7,2,1,'#555');R(g,10,4,2,1,'#a33')});
const stone=(g,cr)=>{grass(g,900);R(g,4,14,9,2,'#0003');R(g,4,2,8,13,'#8b8f96');R(g,5,1,6,1,'#8b8f96');R(g,4,2,2,13,'#a8adb4');R(g,10,2,2,13,'#6c7076');R(g,6,4,3,1,'#3a5a6a');R(g,7,5,1,3,'#3a5a6a');R(g,6,9,3,1,'#3a5a6a');R(g,6,11,1,2,'#3a5a6a');R(g,8,11,1,2,'#3a5a6a');if(cr){R(g,7,1,2,14,'#2a1838');R(g,8,1,1,14,'#c07af0');R(g,6,6,1,3,'#2a1838');R(g,9,9,1,3,'#2a1838')}};
def('O',1,g=>stone(g,0));def('o',1,g=>stone(g,1));
def('h',2,(g,i)=>{grass(g,1000);for(let a=0;a<8;a++){const x=8+Math.cos(a/8*6.28)*5,y=10+Math.sin(a/8*6.28)*3.5;R(g,x-1|0,y-1|0,3,2,'#7d7d84');R(g,x-1|0,y-1|0,3,1,'#a0a0a8')}R(g,5,9,6,3,'#2a1a10');R(g,6,6-i,4,5+i,'#e8602a');R(g,7,4-i,2,3,'#f8b03a');R(g,7+i,8,1,2,'#ffe080')});
def('C',1,g=>{grass(g,1100);R(g,1,9,14,5,'#7a4f2c');R(g,1,9,14,1,'#a06a3a');R(g,2,14,1,2,'#5a3a22');R(g,13,14,1,2,'#5a3a22');for(let x=0;x<16;x+=4){R(g,x,1,2,5,'#d84a3a');R(g,x+2,1,2,5,'#f3ead2')}R(g,0,6,16,1,'#8a2a20');R(g,3,7,3,2,'#c33');R(g,8,7,2,2,'#eee');R(g,11,7,3,2,'#6a3')});
def('r',2,(g,i)=>{grass(g,1200+i);circ(g,8,10,5.2,'#6c7076');circ(g,7,9,4,'#8b8f96');R(g,5,7,2,1,'#b4b8be');R(g,4,14,9,1,'#0003')});
def('p',2,(g,i)=>{R(g,0,0,16,16,'#9a7048');const r=rng(i+1300);for(let k=0;k<16;k++)R(g,r()*16|0,r()*16|0,1,1,r()<.5?'#7e5a38':'#b08458');if(r()<.8){R(g,r()*12|0,r()*12|0,2,1,GR[1])}});
const TILLED=mk(16,16,g=>{R(g,0,0,16,16,'#6e4a2c');for(let y=2;y<16;y+=4){R(g,1,y,14,1,'#54371f');R(g,1,y+1,14,1,'#84603c')}});
const WET=mk(16,16,g=>{R(g,0,0,16,16,'#4a3020');for(let y=2;y<16;y+=4){R(g,1,y,14,1,'#36220f');R(g,1,y+1,14,1,'#5e4028')}});
def('v',3,(g,i)=>{R(g,0,0,16,16,'#4a4048');const r=rng(i+1500);for(let k=0;k<14;k++)R(g,r()*16|0,r()*16|0,2,1,r()<.5?'#3c343a':'#5a5058');if(i==2){R(g,5,6,3,2,'#e8e4ec');R(g,6,5,1,1,'#ffffff')}});
def('V',2,(g,i)=>{R(g,0,0,16,16,'#241e24');const r=rng(i+1600);for(let k=0;k<8;k++){const x=r()*13|0,y=r()*13|0;R(g,x,y,4,3,'#342c34');R(g,x,y,4,1,'#463c46')}R(g,0,14,16,2,'#140f14')});
def('G',2,(g,i)=>{grass(g,1700+i);R(g,4,14,9,2,'#0003');R(g,5,3,7,11,'#8b8f96');R(g,6,2,5,1,'#8b8f96');R(g,5,3,2,11,'#a8adb4');R(g,7,5,3,1,'#4a4e56');R(g,8,4,1,4,'#4a4e56');if(i)R(g,6,9,5,1,'#4a4e56')});
def('n',3,(g,i)=>{R(g,0,0,16,16,'#e6eef4');const r=rng(i+1800);for(let k=0;k<12;k++)R(g,r()*16|0,r()*16|0,1,1,r()<.5?'#cfdbe6':'#ffffff')});
def('N',2,(g,i)=>{g.drawImage(TILE.n[i],0,0);R(g,7,12,2,4,'#5a3a22');for(let k=0;k<4;k++){const x=6-Math.floor(k*1.5);R(g,x,2+k*3,4+k*3,3,'#2a5a4a');R(g,x,2+k*3,4+k*3,1,'#f4f8fc')}});
def('K',1,g=>{grass(g,1900);R(g,2,8,12,6,'#6a4224');R(g,2,8,12,2,'#8a5a30');R(g,3,9,10,2,'#c8b070');R(g,3,14,1,2,'#3a2617');R(g,12,14,1,2,'#3a2617')});
def('f',2,(g,i)=>{grass(g,2000);for(let a=0;a<6;a++)R(g,3+a*2,12,2,3,'#5a3a22');R(g,4,6-i,8,7+i,'#e8602a');R(g,6,3-i,4,6,'#f8b03a');R(g,7,1,2,4,'#ffe080')});
def('z',2,(g,i)=>{R(g,0,0,16,16,'#d8c08a');const r=rng(i+2100);for(let k=0;k<14;k++)R(g,r()*16|0,r()*16|0,1,1,r()<.5?'#c4aa74':'#ead4a0')});
def('A',1,g=>{R(g,0,0,16,16,'#3a2e3a');R(g,2,4,12,10,'#6c6070');R(g,2,4,12,2,'#8a7e90');R(g,6,7,4,4,'#c07af0');R(g,7,8,2,2,'#f0d0ff')});
const SOLID=new Set([...'TaFRHwDWBOohCrX~VGNKfA']);

// ---------- crops
const CROPS={rzodkiewka:{days:2,col:'#d8304a'},czosnek:{days:3,col:'#f2eee0'}};
function cropSpr(c,stage){const d=CROPS[c].days,ripe=stage>=d;return mk(16,16,g=>{if(!ripe){if(stage==0){R(g,7,9,1,3,'#6abf4a');R(g,8,8,1,2,'#8ad85a')}else{R(g,7,6,1,6,'#4fa53a');R(g,5,7,2,1,'#6abf4a');R(g,9,6,2,1,'#6abf4a');R(g,8,5,1,3,'#8ad85a')}}else if(c=='rzodkiewka'){R(g,5,4,2,4,'#4fa53a');R(g,9,3,2,5,'#6abf4a');R(g,7,2,2,6,'#4fa53a');circ(g,8,10.5,3.2,CROPS[c].col);R(g,6,9,1,1,'#ff8090');R(g,8,13,1,2,'#f3ead2')}else{for(let k=0;k<4;k++)R(g,5+k*2,1+k%2,1,8,k%2?'#4fa53a':'#6abf4a');circ(g,8,11,3.4,'#f2eee0');R(g,7,9,1,4,'#d8cdb4');R(g,9,9,1,4,'#d8cdb4')}})}
const CROPC={};const crop=(c,s)=>{const k=c+Math.min(s,CROPS[c].days);return CROPC[k]||(CROPC[k]=outline(cropSpr(c,s)))};

// ---------- people
const LOOKS=OSTOJA.looks;
function person(o,dir,fr){
 const c=mk(16,16,g=>{
  const d=dir==3?2:dir;
  let l1=fr==1?-1:0,l2=fr==2?-1:0;
  if(d<2){R(g,5,12+l1,2,3,o.pants);R(g,9,12+l2,2,3,o.pants);R(g,5,14+l1,2,1,o.boots);R(g,9,14+l2,2,1,o.boots)}
  else{R(g,6,12+l1,2,3,o.pants);R(g,8,12+l2,2,3,o.pants);R(g,6,14+l1,2,1,o.boots);R(g,8,14+l2,2,1,o.boots)}
  R(g,4,8,8,5,o.coat);R(g,4,11,8,1,'#3a2617');if(o.apron&&d==0)R(g,5,9,6,4,o.apron);
  if(d<2){const s=fr?1:0;R(g,3,8+(fr==1?s:0),1,4,o.coat2);R(g,12,8+(fr==2?s:0),1,4,o.coat2);R(g,3,12,1,1,o.skin);R(g,12,12,1,1,o.skin)}
  else{const s=fr==1?-1:fr==2?1:0;R(g,7+s,9,2,3,o.coat2);R(g,7+s,12,2,1,o.skin)}
  R(g,4,2,8,6,o.skin);
  const H=o.hair;
  if(o.scarf){R(g,3,1,10,3,H);if(d==0){R(g,3,4,1,4,H);R(g,12,4,1,4,H)}else if(d==1)R(g,3,1,10,7,H);else{R(g,8,1,5,7,H);R(g,12,7,2,2,H)}}
  else if(o.bald){R(g,4,2,8,1,o.skin);if(d==0){R(g,4,3,1,3,H);R(g,11,3,1,3,H)}else if(d==1)R(g,4,4,8,4,H);else R(g,9,3,3,3,H)}
  else{if(d==0){R(g,4,1,8,2,H);R(g,4,3,1,2,H);R(g,11,3,1,2,H);R(g,5,3,3,1,H)}else if(d==1)R(g,4,1,8,7,H);else{R(g,4,1,8,2,H);R(g,8,3,4,4,H)}
   if(o.long){if(d==0){R(g,3,3,1,7,H);R(g,12,3,1,7,H)}else if(d==1)R(g,4,7,8,3,H);else R(g,9,6,3,4,H);if(o.ribbon){if(d==1)R(g,7,1,2,1,o.ribbon);else if(d==2)R(g,10,2,2,1,o.ribbon);else R(g,10,1,2,1,o.ribbon)}}}
  if(o.beard){if(d==0)R(g,5,6,6,3,o.beard);else if(d==2)R(g,4,6,4,3,o.beard)}
  if(d==0){R(g,6,5,1,1,'#1a1a1a');R(g,9,5,1,1,'#1a1a1a');if(!o.beard)R(g,5,6,1,1,'#f0a0a0'),R(g,10,6,1,1,'#f0a0a0');if(o.scar){R(g,10,3,1,3,'#a04040')}}
  else if(d==2){R(g,5,5,1,1,'#1a1a1a')}
 });
 outline(c);return dir==3?flip(c):c;
}
const PSPR={};
function sprites(key,o){if(!PSPR[key])PSPR[key]=[0,1,2,3].map(d=>[0,1,2].map(f=>person(o,d,f)));return PSPR[key]}

// ---------- creatures
const CPAINT={
 zarek:(g,f)=>{circ(g,8,10.5,4.6,'#c85a1a');circ(g,8,10,4,'#f08a24');circ(g,7,9,2,'#ffc04a');R(g,6,4-f,4,3+f,'#f08a24');R(g,7,2-f,2,3,'#ffd25a');R(g,5,5,1,2,'#f08a24');R(g,10,4+f,1,2,'#ffc04a');R(g,6,10,1,2,'#1a1a1a');R(g,9,10,1,2,'#1a1a1a');R(g,6,10,1,1,'#fff');R(g,9,10,1,1,'#fff');R(g,7,13,2,1,'#8a2a10');R(g,5,14,2,1,'#8a3a10');R(g,9,14,2,1,'#8a3a10')},
 mchowik:(g,f)=>{circ(g,8,10.5,5,'#3f7a2e');circ(g,8,10,4.4,'#5a9a3c');R(g,5,8,1,1,'#8cc65a');R(g,10,12,1,1,'#8cc65a');R(g,8,13,1,1,'#8cc65a');R(g,2,6-f,3,2,'#6abf4a');R(g,11,6+f,3,2,'#6abf4a');circ(g,8,5,2.6,'#c83a2a');R(g,7,4,1,1,'#fff');R(g,9,5,1,1,'#fff');R(g,8,6,1,2,'#e8dcc0');R(g,6,10,1,1,'#f8e870');R(g,9,10,1,1,'#f8e870')},
 cieniak:(g,f)=>{circ(g,8,8,5,'#2a1d3a');circ(g,8,7.5,4.2,'#3b2a52');R(g,4,11,2,3+f,'#3b2a52');R(g,7,12,2,3-f,'#3b2a52');R(g,10,11,2,3+f,'#3b2a52');R(g,6,7,2,1,'#ff5a5a');R(g,9,7,2,1,'#ff5a5a');R(g,6,6,1,1,'#ffb0a0');R(g,3,4,1,2,'#3b2a52');R(g,12,4,1,2,'#3b2a52')},
 ognik:(g,f)=>{circ(g,8,7,5.4,'#5fd0a8');circ(g,8,7,4.4,'#b8ffe0');circ(g,8,6.5,2.6,'#ffffff');R(g,7,12,2,2+f,'#8ff0c8');R(g,6,13+f,1,2,'#5fd0a8');R(g,9,14-f,1,1,'#5fd0a8');R(g,6,6,1,2,'#1f4a4a');R(g,9,6,1,2,'#1f4a4a');R(g,7,9,2,1,'#1f4a4a')},
 rosiczka:(g,f)=>{circ(g,8,10.5,4.6,'#2a6a9a');circ(g,8,10,4,'#4aa0d8');R(g,7,3+f,2,4,'#4aa0d8');R(g,8,2+f,1,2,'#9ad8f8');R(g,6,8,1,2,'#d8f4ff');R(g,6,10,1,1,'#102030');R(g,9,10,1,1,'#102030');R(g,7,12,2,1,'#20507a')},
 topielczyk:(g,f)=>{circ(g,8,9.5,5,'#2e4a3a');circ(g,8,9,4.4,'#4a7a5a');R(g,4,13,2,2+f,'#4a7a5a');R(g,10,13,2,2-f,'#4a7a5a');R(g,5,4,6,2,'#2a3a2a');R(g,6,8,1,2,'#e8f070');R(g,9,8,1,2,'#e8f070');R(g,6,12,4,1,'#1a2a1a');R(g,3,5,1,3,'#6a9a4a')},
 kamieniuch:(g,f)=>{R(g,3,5,10,10,'#5c5a60');R(g,4,4,8,1,'#7a7880');R(g,3,5,3,9,'#7a7880');R(g,1,8+f,2,5,'#5c5a60');R(g,13,8-f,2,5,'#5c5a60');R(g,6,8,1,1,'#f0a040');R(g,9,8,1,1,'#f0a040');R(g,5,14,2,2,'#3c3a40');R(g,9,14,2,2,'#3c3a40');R(g,7,6,3,1,'#e8e4ec')},
 gnilec:(g,f)=>{circ(g,8,9,5.6,'#2a2a1a');circ(g,8,8.5,4.8,'#4a4a2a');R(g,5,7,2,2,'#c8e040');R(g,9,7,2,2,'#c8e040');R(g,5,11,6,1,'#1a1a0a');R(g,2,12+f,3,3,'#4a4a2a');R(g,11,12-f,3,3,'#4a4a2a');R(g,7,2,2,3,'#6a6a3a')},
 iskrzyk:(g,f)=>{circ(g,8,9,3,'#3a2a1a');R(g,5,6,2,2,'#c8d8f0');R(g,9,6,2,2,'#c8d8f0');circ(g,8,12,2.4+f*.4,'#f8e040');R(g,7,12,2,1,'#fff8c0');R(g,7,8,1,1,'#fff');R(g,9,8,1,1,'#fff')},
 rarog:(g,f)=>{R(g,6,5,4,8,'#d8501a');R(g,7,4,3,2,'#e87a2a');R(g,10,5,2,1,'#f8c040');R(g,8,5,1,1,'#1a1a1a');R(g,1,6-f*2,5,3,'#f08a24');R(g,10,6-f*2,5,3,'#f08a24');R(g,1,6-f*2,5,1,'#ffd25a');R(g,10,6-f*2,5,1,'#ffd25a');R(g,6,13,1,3,'#f8b03a');R(g,9,13,1,3,'#f8b03a');R(g,7,14,2,2,'#ffe080')},
 szeptucha:(g,f)=>{R(g,7,5,2,8,'#5a4a6a');R(g,2,4+f,5,6,'#b8a8d0');R(g,9,4+f,5,6,'#b8a8d0');R(g,3,5+f,2,2,'#6a5a8a');R(g,11,5+f,2,2,'#6a5a8a');R(g,6,3,1,2,'#5a4a6a');R(g,9,3,1,2,'#5a4a6a');R(g,7,6,1,1,'#f0e0ff');R(g,8,6,1,1,'#f0e0ff')},
 strzyga:(g,f)=>{circ(g,8,8,5.5,'#c8c8d0');circ(g,8,7.5,4.6,'#e8e8f0');R(g,5,6,2,3,'#1a1a2a');R(g,9,6,2,3,'#1a1a2a');R(g,6,7,1,1,'#ff4040');R(g,10,7,1,1,'#ff4040');R(g,7,11,2,2,'#8a8a90');R(g,3,12+f,3,3,'#c8c8d0');R(g,10,12-f,3,3,'#c8c8d0');R(g,4,2,2,3,'#c8c8d0');R(g,10,2,2,3,'#c8c8d0')},
 wichrak:(g,f)=>{circ(g,8,10,4.5,'#d8d0c0');circ(g,8,9.5,3.8,'#f0ece0');R(g,5,1,2,6,'#d8d0c0');R(g,9,1+f,2,6,'#d8d0c0');R(g,6,2,1,4,'#f0c0c0');R(g,6,9,1,1,'#1a1a1a');R(g,9,9,1,1,'#1a1a1a');R(g,1,7+f,3,1,'#a8d8f8');R(g,12,8-f,3,1,'#a8d8f8')},
 zmarzlak:(g,f)=>{R(g,3,7,10,6,'#a8c8e0');R(g,3,7,10,1,'#e0f0ff');R(g,11,4,4,5,'#a8c8e0');R(g,12,3,1,2,'#e0f0ff');R(g,14,3,1,2,'#e0f0ff');R(g,13,6,1,1,'#2050a0');R(g,4,13,2,3-f,'#80a8c8');R(g,10,13,2,2+f,'#80a8c8');R(g,1,6+f,2,2,'#e0f0ff')},
 bezimienny:(g,f)=>{circ(g,8,8,7,'#120a18');circ(g,8,8,6,'#24142e');R(g,4,6,2,1,'#c07af0');R(g,10,6,2,1,'#c07af0');R(g,7,9+f,2,1,'#c07af0');R(g,5,11,6,1,'#c07af0');R(g,1,12+f,2,4,'#24142e');R(g,13,12-f,2,4,'#24142e')},
 blob:(g,f,o)=>{circ(g,8,10.5,5,o.dark||'#333');circ(g,8,10,4.4,o.body||'#888');R(g,6,8,2,1,o.light||'#bbb');R(g,6,10,1,2,'#111');R(g,9,10,1,2,'#111');R(g,4,4+f,2,3,o.body||'#888');R(g,10,4-f,2,3,o.body||'#888')}
};
const CSPR={};
function cspr(id,f){const k=id+f;if(CSPR[k])return CSPR[k];const sp=C.species[id]||{};const p=CPAINT[sp.paint||id]||CPAINT.blob;return CSPR[k]=outline(mk(16,16,g=>p(g,f,sp.colors||{})))}

// ---------- icons
const ICON={
 motyka:g=>{for(let i=0;i<10;i++)R(g,3+i,13-i,2,1,'#8a5a30');R(g,11,2,4,2,'#9aa0a8');R(g,13,2,2,5,'#9aa0a8');R(g,13,6,2,1,'#6c7076')},
 konewka:g=>{R(g,3,6,8,7,'#7aa0b8');R(g,3,6,8,1,'#a8c8d8');R(g,10,8,4,1,'#7aa0b8');R(g,13,6,2,2,'#7aa0b8');R(g,4,3,6,1,'#5a7a90');R(g,4,3,1,3,'#5a7a90');R(g,9,3,1,3,'#5a7a90')},
 s_rz:g=>{R(g,3,5,10,9,'#c8a870');R(g,4,3,8,3,'#a88850');R(g,6,8,1,1,'#d8304a');R(g,9,10,1,1,'#d8304a');R(g,7,11,1,1,'#d8304a');R(g,5,4,6,1,'#7a5a30')},
 s_cz:g=>{R(g,3,5,10,9,'#c8a870');R(g,4,3,8,3,'#a88850');R(g,6,8,1,1,'#f2eee0');R(g,9,10,1,1,'#f2eee0');R(g,7,11,1,1,'#f2eee0');R(g,5,4,6,1,'#7a5a30')},
 rzodkiewka:g=>{g.drawImage(cropSpr('rzodkiewka',9),0,0)},
 czosnek:g=>{g.drawImage(cropSpr('czosnek',9),0,0)},
 napar:g=>{R(g,6,2,4,3,'#c8b090');R(g,5,5,6,9,'#cfe8ef');R(g,6,8,4,5,'#d8c040');R(g,6,6,1,2,'#fff')},
 odlamek:g=>{R(g,5,4,6,9,'#8b8f96');R(g,7,5,1,7,'#c07af0')},
 cwiek:g=>{R(g,5,5,6,3,'#6c7076');R(g,7,8,2,5,'#6c7076');R(g,5,5,6,1,'#a8adb4')}
};
// Simple icons for items that content packs add: item.icon = {t:'grzyb'|'jagody'|'ziele'|'krysztal'|'kwiat', c:'#color'}
const IPAINT={
 grzyb:(g,c)=>{R(g,4,4,8,4,c);R(g,3,6,10,2,c);R(g,5,4,2,1,'#fff8');R(g,7,8,3,5,'#efe6cf');R(g,6,12,5,1,'#cfc0a0')},
 jagody:(g,c)=>{R(g,7,2,1,4,'#3a6a2a');R(g,8,3,3,2,'#4f8a3a');for(const[x,y]of[[4,7],[8,7],[6,10],[10,10],[8,12]]){R(g,x,y,3,3,c);R(g,x,y,1,1,'#fff6')}},
 ziele:(g,c)=>{R(g,7,4,2,10,'#4f8a3a');R(g,4,6,3,2,'#5f9a44');R(g,9,8,3,2,'#5f9a44');R(g,5,2,2,2,c);R(g,9,3,2,2,c);R(g,7,1,2,2,c)},
 krysztal:(g,c)=>{R(g,6,3,4,10,c);R(g,4,6,2,6,c);R(g,10,5,2,7,c);R(g,7,4,1,6,'#fff8')},
 kepa:(g,c)=>{R(g,3,9,10,5,c);R(g,5,7,6,3,c);R(g,6,7,3,1,'#fff5');R(g,3,13,10,1,'#0003')},
 butelka:(g,c)=>{R(g,6,2,4,2,'#a07a50');R(g,5,4,6,10,'#cfe8ef');R(g,6,7,4,6,c);R(g,6,5,1,2,'#fff')},
 pioro:(g,c)=>{for(let i=0;i<9;i++){R(g,4+i,12-i,2,2,c)}R(g,5,9,3,2,c);R(g,9,5,3,2,c);R(g,3,13,2,1,'#6a4224')},
 kwiat:(g,c)=>{R(g,7,8,2,6,'#4f8a3a');R(g,5,3,6,6,c);R(g,7,5,2,2,'#f2d040')}
};
for(const[k,d]of Object.entries(OSTOJA.build().items))if(d.icon&&!ICON[k]&&IPAINT[d.icon.t])ICON[k]=g=>IPAINT[d.icon.t](g,d.icon.c||'#a05030');
const ICONCV={};function iconCv(k){return ICONCV[k]||(ICONCV[k]=ICON[k]?outline(mk(16,16,ICON[k])):null)}
const ICONURL={};for(const k in ICON)ICONURL[k]=outline(mk(16,16,ICON[k])).toDataURL();

// =====================================================================
// CONTENT: every map, character, creature, item and quest is data.
// Adventure packs from the Kreator use exactly this format.
// =====================================================================
const BASE=OSTOJA.build();

const TEMPLATE={
 id:'chata',name:'Chata Zielarki',
 patch:[{map:'forest',x:0,y:12,ch:'='},{map:'forest',x:1,y:12,ch:'='}],
 exits:[{map:'forest',x:0,y:12,to:'chata',tx:14,ty:5,dir:2}],
 maps:{chata:{name:'Polana Zielarki',dark:.2,rows:[
  "TTTTTTTTTTTTTTTT",
  "TT..,....gg..TTT",
  "T..RRRRR..ggg..T",
  "T..RRRRR...,...T",
  "T..HwDwH..h....T",
  "T....=========.=",
  "T.,..=....r....T",
  "T....=..ggg..,.T",
  "TT...........TTT",
  "TTTTTTTTTTTTTTTT"],
  exits:[{x:15,y:5,to:'forest',tx:1,ty:12,dir:2}],
  enc:{tile:'g',rate:.12,day:[['mchowik',3,4,1]],night:[['cieniak',4,5,1]]},
  signs:[{x:10,y:4,lines:[['','W kociołku bulgocze coś zielonego. Pachnie miętą i deszczem.']]},{door:1,lines:[['','Na drzwiach wisi wieniec z suszonego [[piołunu|piołun]].']]}]}},
 looks:{miroslawa:{skin:'#e8b890',hair:'#2a2a2a',coat:'#5a4a7a',coat2:'#44385e',pants:'#3a3040',boots:'#2b2220',long:1}},
 npcs:{miroslawa:{name:'Mirosława',look:'miroslawa',map:'chata',x:7,y:6,dir:0,talk:[{lines:[['Mirosława','Las szepcze, że pieczęć pękła. Las rzadko się myli.']]}]}},
 quests:{ziola:{title:'Zioła dla zielarki',auto:1,steps:[
  {text:'Odwiedź polanę na zachodnim skraju boru',on:{talk:'miroslawa'},do:[['say',[['Mirosława','Strażniczka Wiesława przysyłała mi rzodkiewki na odwar. Od miesiąca nic.'],['Mirosława','Przynieś mi dwie, a nauczę cię czegoś o naparach.']]]]},
  {text:'Przynieś Mirosławie 2 rzodkiewki',on:{talk:'miroslawa'},req:{item:['rzodkiewka',2]},fail:[['Mirosława','Dwie rzodkiewki. Nie mniej.']],do:[['take','rzodkiewka',2],['give','napar',3],['say',[['Mirosława','Dziękuję. Weź trzy napary. I posłuchaj: Wiesława nie zniknęła sama. Przyszła tu w noc przed zniknięciem z kimś wysokim, w skórzanym płaszczu.']]]]}
 ]}}
};

// live content = base + packs
let C;
function loadPacks(){try{return JSON.parse(localStorage.getItem('ostoja_packs')||'[]')}catch(e){return[]}}
function savePacks(p){try{localStorage.setItem('ostoja_packs',JSON.stringify(p))}catch(e){}}
function validatePack(p){
 const err=[];if(!p||typeof p!='object')return['Paczka musi być obiektem JSON.'];
 if(!p.id)err.push('Brak pola "id".');
 for(const [id,m] of Object.entries(p.maps||{})){if(!Array.isArray(m.rows)||!m.rows.length)err.push(`Mapa ${id}: brak "rows".`);else{const w=m.rows[0].length;m.rows.forEach((r,i)=>{if(r.length!=w)err.push(`Mapa ${id}, wiersz ${i}: długość ${r.length}, powinno być ${w}.`)})}}
 const allMaps=new Set([...Object.keys(BASE.maps),...Object.keys(p.maps||{})]);
 for(const e of p.exits||[]){if(!allMaps.has(e.map)||!allMaps.has(e.to))err.push(`Przejście ${e.map}→${e.to}: nieznana mapa.`)}
 for(const [id,n] of Object.entries(p.npcs||{}))if(!allMaps.has(n.map))err.push(`Postać ${id}: nieznana mapa ${n.map}.`);
 for(const [id,q] of Object.entries(p.quests||{}))if(!Array.isArray(q.steps)||!q.steps.length)err.push(`Zadanie ${id}: brak kroków.`);
 return err;
}
function buildContent(){
 C=JSON.parse(JSON.stringify(BASE));
 for(const p of loadPacks()){
  if(validatePack(p).length)continue;
  for(const k of['items','moves','species','looks','maps','npcs','quests','riddles','gloss','endings','jobs'])Object.assign(C[k],p[k]||{});
  for(const e of p.ents||[]){const m=C.maps[e.map];if(m)(m.ents=m.ents||[]).push(e)}
  for(const[m,l]of Object.entries(p.forage||{}))C.forage[m]=(C.forage[m]||[]).concat(l);
  for(const t of p.patch||[]){const m=C.maps[t.map];if(m&&m.rows[t.y]){const r=m.rows[t.y];m.rows[t.y]=r.slice(0,t.x)+t.ch+r.slice(t.x+1)}}
  for(const e of p.exits||[]){const m=C.maps[e.map];if(m)(m.exits=m.exits||[]).push(e)}
 }
}
buildContent();

// ---------- state
let S=null;
const G=(m,f)=>S&&S.gender=='f'?f:m;
const MARK=/\[\[([^\]|]+)(?:\|([^\]]+))?\]\]/g;
const plain=s=>s.replace(MARK,'$1');
function fmt(s){return s.replace(/\{name\}/g,S.name).replace(/\{g:([^|}]*)\|([^}]*)\}/g,(_,a,b)=>G(a,b)).replace(/\{w\}/g,wateredCount())}
function newState(name,gender){return{v:1,name,gender,day:1,t:360,money:60,energy:100,map:'farm',x:6*T+8,y:5*T+14,dir:0,
 inv:{motyka:1,konewka:1,s_rz:0,s_cz:0,rzodkiewka:0,czosnek:0,napar:0},tool:0,plots:{},party:[],box:[],flags:{},tiles:{},qs:{},qdone:{},
 threat:0,hist:[],rhist:[],lossStreak:0,stats:{wins:0,losses:0},rid:{},gloss:{},journal:[]}}
// ---- Daily life: things to gather and jobs on the village notice board, rolled every morning ----
function rollDaily(){S.forage={};const used=new Set();
 for(const[map,list]of Object.entries(C.forage||{})){if(!C.maps[map])continue;const rows=mapRows(map),spots=[];
  const blocked=new Set([...(C.maps[map].exits||[]).map(e=>e.x+','+e.y),...npcsOn(map).map(n=>n.x+','+n.y),...(C.maps[map].signs||[]).map(e=>e.x+','+e.y)]);
  for(const f of list){if(f.if&&!check(f.if))continue;let k=0;for(let t=0;t<400&&k<f.n;t++){const y=1+Math.random()*(rows.length-2)|0,x=1+Math.random()*(rows[0].length-2)|0,key=x+','+y;
   if(f.on.includes(tileAt(map,x,y))&&!blocked.has(key)&&!spots.some(s=>s.x==x&&s.y==y)){spots.push({x,y,it:f.item});k++}}}
  S.forage[map]=spots}
 const pool=Object.entries(C.jobs||{}).filter(([id,j])=>(!j.if||check(j.if))&&!(j.t=='riddle'&&S.rid[j.riddle]&&S.rid[j.riddle].solved));
 for(let i=pool.length-1;i>0;i--){const r=Math.random()*(i+1)|0;[pool[i],pool[r]]=[pool[r],pool[i]]}
 S.jobs=pool.slice(0,3).map(([id])=>({id,p:0,done:0}))}
function jobLabel(st){const j=C.jobs[st.id];if(!j)return'';const pay=`${j.pay} śr`+(j.give?` + ${C.items[j.give[0]].n}`:'');
 const prog=st.done?'':j.t=='bring'?` (${Math.min(S.inv[j.item]||0,j.n)}/${j.n})`:j.t=='hunt'?` (${Math.min(st.p,j.n)}/${j.n})`:'';return(st.done?'✓ ':'')+plain(fmt(j.text))+prog+' · '+pay}
function payJob(st){const j=C.jobs[st.id];st.done=1;S.money+=j.pay;if(j.give)S.inv[j.give[0]]=(S.inv[j.give[0]]||0)+j.give[1];toast(`Zlecenie wykonane: +${j.pay} śr`);hud();save()}
async function board(){if(!S.jobs)rollDaily();
 for(;;){const opts=S.jobs.filter(st=>C.jobs[st.id]).map((st,i)=>[jobLabel(st),i]);opts.push(['Odejdź',-1]);
  const v=await choose('Tablica ogłoszeń','Zlecenia na dziś. Jutro rano pojawią się nowe.',opts);if(v<0)return;
  const st=S.jobs[v],j=C.jobs[st.id];if(st.done){await say([['','To zlecenie już {g:wykonałeś|wykonałaś}. Ktoś dopisał kredą: „Dziękujemy”.']]);continue}
  if(j.who)await say([[j.who,j.say||plain(fmt(j.text))]]);
  if(j.t=='bring'){if((S.inv[j.item]||0)>=j.n){S.inv[j.item]-=j.n;payJob(st)}else await say([['',`Potrzebujesz: ${C.items[j.item].n} × ${j.n}. Masz ${S.inv[j.item]||0}.`+(j.where?' '+j.where:'')]])}
  else if(j.t=='hunt'){if(st.p>=j.n)payJob(st);else await say([['',`Postęp: ${st.p}/${j.n}.`+(j.where?' '+j.where:'')]])}
  else if(j.t=='riddle'){const ok=await run([['riddle',j.riddle]]);if(ok!==false&&S.rid[j.riddle]&&S.rid[j.riddle].solved)payJob(st)}}}
function jobWin(id){for(const st of S.jobs||[]){const j=C.jobs[st.id];if(j&&j.t=='hunt'&&!st.done&&(j.sp=='*'||j.sp==id))st.p++}}
const SEASONS=['Wiosna','Lato','Jesień','Zima'];
const HOT=['motyka','konewka','s_rz','s_cz','rzodkiewka','czosnek','napar'];

// ---------- map access
function mapRows(id){return C.maps[id].rows}
function tileAt(id,x,y){const k=id+':'+x+','+y;if(S&&S.tiles[k])return S.tiles[k];const r=mapRows(id)[y];if(!r||x<0||x>=r.length)return'.';return r[x]}
function npcsOn(id){return Object.entries(C.npcs).filter(([k,n])=>n.map==id&&(!n.if||check(n.if))).map(([k,n])=>({id:k,...n}))}
function solidAt(x,y){const ch=tileAt(S.map,x,y);if(SOLID.has(ch))return true;for(const n of npcsOn(S.map))if(n.x==x&&n.y==y)return true;return false}
const isNight=()=>S.t>=20*60||S.t<5*60;

// ---------- quests
function check(c){if(!c)return true;
 if(c.q){const[q,s]=c.q;if(S.qs[q]!==s)return false}
 if(c.qmin){const[q,s]=c.qmin;if(!(S.qs[q]>=s||S.qdone[q]))return false}
 if(c.qmax){const[q,s]=c.qmax;if(S.qdone[q]||!(S.qs[q]<=s))return false}
 if(c.flag&&!S.flags[c.flag])return false;if(c.noflag&&S.flags[c.noflag])return false;
 if(c.night&&!isNight())return false;if(c.day&&isNight())return false;
 if(c.item&&(S.inv[c.item[0]]||0)<c.item[1])return false;
 if(c.items&&c.items.some(([i,n])=>(S.inv[i]||0)<n))return false;
 if(c.qdone&&!S.qdone[c.qdone])return false;
 return true}
function startQuests(){let n=0;for(const[id,q]of Object.entries(C.quests))if(q.auto&&S.qs[id]==null&&!S.qdone[id]&&(!q.after||S.qdone[q.after])){S.qs[id]=0;n++;if(q.after)setTimeout(async()=>{toast(`Nowy rozdział: ${plain(q.title)}`);if(q.onStart){await sleep(400);await run(q.onStart)}},600)}return n}
function matches(on,ev){if(!on)return false;
 if(on.talk&&ev.talk==on.talk)return true;
 if(on.use&&ev.use&&on.use[0]==ev.use[0]&&on.use[1]==ev.use[1]&&on.use[2]==ev.use[2])return true;
 if(on.defeat&&ev.defeat==on.defeat)return true;
 if(on.enter&&ev.enter==on.enter)return true;
 if(on.watered&&ev.farm&&wateredCount()>=on.watered)return true;
 return false}
async function fire(ev){
 for(const[id,s]of Object.entries(S.qs)){const q=C.quests[id];if(!q||S.qdone[id])continue;const st=q.steps[s];if(!st||!matches(st.on,ev))continue;
  if(st.req&&!check(st.req)){if(st.fail)await say(st.fail);return true}
  const ok=await run(st.do||[]);if(ok===false)return true;
  S.qs[id]=s+1;if(S.qs[id]>=q.steps.length){S.qdone[id]=1;delete S.qs[id]}
  if(S.qdone[id]){toast(`Zadanie ukończone: ${plain(q.title)}`);startQuests()}hud();save();return true}
 return false}
async function run(acts){for(const a of acts){const[k,...p]=a;
 if(k=='say')await say(p[0]);
 else if(k=='give'){S.inv[p[0]]=(S.inv[p[0]]||0)+p[1];toast(`Otrzymano: ${p[1]} × ${C.items[p[0]]?.n||p[0]}`)}
 else if(k=='take')S.inv[p[0]]=Math.max(0,(S.inv[p[0]]||0)-p[1]);
 else if(k=='money'){S.money+=p[0]}
 else if(k=='flag')S.flags[p[0]]=1;
 else if(k=='join'){addCreature(p[0],p[1]);toast(`${C.species[p[0]].n} ${G('dołącza','dołącza')} do drużyny!`)}
 else if(k=='quest'){if(S.qs[p[0]]==null&&!S.qdone[p[0]])S.qs[p[0]]=0}
 else if(k=='note')toast(p[0]);
 else if(k=='tile')S.tiles[p[0]+':'+p[1]+','+p[2]]=p[3];
 else if(k=='battle'){const won=await battle(p[0],p[1]);if(!won)return false}
 else if(k=='riddle'){const ok=await riddle(p[0]);if(!ok)return false}
 else if(k=='journal'){S.journal.push(p[0]);toast('Nowy wpis w dzienniku')}
 else if(k=='end')showEnd(p[0]);
 else if(k=='lose'){const i=S.party.findIndex(c=>c.id==p[0]);if(i>=0)S.party.splice(i,1);else{const j=S.box.findIndex(c=>c.id==p[0]);if(j>=0)S.box.splice(j,1)}if(!S.party.length&&S.box.length)S.party.push(S.box.shift())}
 else if(k=='warp'){await fade();S.map=p[0];S.x=p[1]*T+8;S.y=p[2]*T+14;S.dir=p[3]??0;trail=[];toast(C.maps[S.map].name)}
 else if(k=='season'){const d=p[0]*14+1;if(S.day<d){S.day=d;S.t=360}toast(SEASONS[p[0]%4]+(p[0]>=4?', rok 2':''))}
 else if(k=='heal'){for(const c of S.party)c.hp=c.max}
 else if(k=='choice'){const v=await choose(p[0],p[1],p[2].map(([l],i)=>[l,i]));const ok=await run(p[2][v][1]);if(ok===false)return false}
 else if(k=='threat'){S.threat=Math.max(S.threat,p[0])}
 hud()}return true}

// ---------- creatures
function mkC(id,lvl){const sp=C.species[id];const max=sp.hp+(lvl-1)*4;return{id,lvl,xp:0,max,hp:max}}
function addCreature(id,lvl){const c=mkC(id,lvl);if(S.party.length<3)S.party.push(c);else S.box.push(c);return c}

// ---------- dialogue
const dlg=$('dlg');let dq=[],dres=null,dtxt='',draw_='',dshown=0,dwho='',dchoices=null;
function say(lines){return new Promise(res=>{dq=lines.map(l=>Array.isArray(l)?l:[l.who||'',l.text]);dres=res;mode='dlg';document.body.classList.add('talk');dlg.classList.remove('hide');nextLine()})}
function nextLine(){if(!dq.length){dlg.classList.add('hide');document.body.classList.remove('talk');mode='play';const r=dres;dres=null;r&&r();return}const[w,t]=dq.shift();dwho=w;draw_=fmt(t);dtxt=plain(draw_);dshown=0;dAcc=0;dchoices=null;S&&(S.log=S.log||[]).push([w,draw_]);if(S&&S.log.length>150)S.log.shift();drawDlg()}
function drawDlg(){dlg.innerHTML=(dwho?`<div class="who"></div>`:'')+`<div class="tx"></div>`+(dchoices?'<div class="ch"></div>':`<div class="more">${dshown>=dtxt.length?'▼':''}</div>`);if(dwho)dlg.querySelector('.who').textContent=dwho;const tx=dlg.querySelector('.tx');if(dshown<dtxt.length)tx.textContent=dtxt.slice(0,dshown);else richText(tx,draw_);if(dchoices){const ch=dlg.querySelector('.ch');dchoices.forEach(([l,f])=>{const b=document.createElement('button');b.textContent=l;b.onclick=e=>{e.stopPropagation();f()};ch.appendChild(b)})}}
function richText(el,s){el.textContent='';let i=0;s.replace(MARK,(m,w,key,at)=>{el.append(s.slice(i,at));const k=(key||w).toLowerCase();const b=document.createElement('span');b.className='gw';b.textContent=w;if(C.gloss[k]){S.gloss[k]=1;b.onpointerdown=e=>{e.stopPropagation();e.preventDefault();showWord(k)}}el.append(b);i=at+m.length;return m});el.append(s.slice(i))}
function showWord(k){const t=$('wordpop');t.innerHTML='<b></b><br><span></span>';t.querySelector('b').textContent=k;t.querySelector('span').textContent=C.gloss[k];t.insertAdjacentHTML('beforeend','<small style="display:block;opacity:.6;margin-top:4px">Stuknij tutaj, aby zamknąć</small>');t.classList.remove('hide')}
$('wordpop').addEventListener('pointerdown',e=>{e.stopPropagation();e.preventDefault();$('wordpop').classList.add('hide')});
function advance(){if(mode!='dlg'||dchoices)return;if(dshown<dtxt.length){dshown=dtxt.length;drawDlg()}else nextLine()}
dlg.addEventListener('pointerdown',e=>{if(!dchoices){e.preventDefault();advance()}});
function choose(who,text,opts){return new Promise(res=>{mode='dlg';document.body.classList.add('talk');dlg.classList.remove('hide');dwho=who;draw_=fmt(text);dtxt=plain(draw_);dshown=dtxt.length;dchoices=opts.map(([l,v])=>[l,()=>{dlg.classList.add('hide');document.body.classList.remove('talk');mode='play';res(v)}]);drawDlg()})}

let toastT=0;function toast(m){const t=$('toast');t.textContent=m;t.classList.remove('hide');t.style.opacity=1;clearTimeout(toastT);toastT=setTimeout(()=>{t.style.opacity=0;setTimeout(()=>t.classList.add('hide'),400)},2600)}

// ---------- riddles
const fold=s=>s.trim().toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/ł/g,'l').replace(/\s+/g,' ');
const HINTCOST=[10,25,50];
const hintCost=i=>Math.round(HINTCOST[i]*(1+.25*S.threat));
function riddle(id){return new Promise(res=>{const r=C.riddles[id];if(!r){res(true);return}
 const st=S.rid[id]||(S.rid[id]={tries:0,hints:0,solved:0});if(st.solved){res(true);return}
 const prev=mode;mode='menu';const ov=$('riddle'),c=$('ridc');ov.classList.remove('hide');
 const close=ok=>{ov.classList.add('hide');mode='play';res(ok)};
 const solve=note=>{st.solved=1;if(r.learn)S.gloss[r.learn]=1;const msg=recordRiddle(st);c.innerHTML='<h2 style="margin-top:0">Rozwiązane!</h2><p id="rn"></p><div class="row"><button id="rok" style="background:#7a3a22">Dalej</button></div>';$('rn').textContent=(note?note+' ':'')+(r.learn&&C.gloss[r.learn]?`Nowe słowo w słowniczku: „${r.learn}” — ${C.gloss[r.learn]}.`:'');$('rok').onclick=()=>{close(true);if(msg)toast(msg)};hud()};
 const tryAns=v=>{if(!v)return;const ok=r.answers.some(a=>a==v.trim().toLowerCase()||a==v);const near=!ok&&r.answers.some(a=>fold(a)==fold(v));
  if(ok)return solve('');if(near)return solve(`Dobrze! Pamiętaj tylko o polskich znakach: poprawnie piszemy „${r.answers[0]}”.`);
  st.tries++;$('rmsg').textContent=['Nic się nie dzieje.','Cisza. To nie to.','Coś zgrzyta, ale nie ustępuje.'][st.tries%3]};
 const render=()=>{c.innerHTML='<h2 style="margin-top:0"></h2><p class="rp" style="white-space:pre-line;font-size:17px;line-height:1.5"></p><div id="rin"></div><p id="rmsg" style="color:#e0a060;min-height:1.2em"></p><div id="rh"></div><div class="row"><button id="rhint"></button><button id="rlater">Później</button></div>';
  c.querySelector('h2').textContent=r.title;c.querySelector('.rp').textContent=r.prompt;
  const rin=$('rin');
  if(r.type=='order'){let seq=[];const box=document.createElement('p');box.style.cssText='font-size:18px;min-height:1.4em;color:#ffd77a';rin.appendChild(box);const row=document.createElement('div');row.className='row';rin.appendChild(row);const show=()=>{box.textContent=seq.join(' → ')||'Stukaj w kolejności…'};show();r.choices.forEach(ch=>{const b=document.createElement('button');b.textContent=ch;b.onclick=()=>{seq.push(ch);show();if(seq.length==r.answers[0].split('|').length){const v=seq.join('|');seq=[];setTimeout(show,900);tryAns(v)}};row.appendChild(b)});const cl=document.createElement('button');cl.textContent='Od nowa';cl.onclick=()=>{seq=[];show()};rin.appendChild(cl)}
  else if(r.type=='choice'){rin.className='row';r.choices.forEach(ch=>{const b=document.createElement('button');b.textContent=ch;b.style.flexBasis='100%';b.onclick=()=>tryAns(ch);rin.appendChild(b)})}
  else{rin.innerHTML='<div class="row"><input type="text" id="rans" autocomplete="off" autocapitalize="off"><button id="rgo" style="background:#7a3a22;flex:0 0 auto">Odpowiedz</button></div>';const i=$('rans');if(r.type=='code'){i.inputMode='numeric';i.maxLength=r.len||4;i.placeholder='• • • •'}else i.placeholder='odpowiedź';$('rgo').onclick=()=>tryAns(i.value);i.onkeydown=e=>{if(e.key=='Enter')tryAns(i.value)}}
  for(let k=0;k<st.hints;k++){const d=document.createElement('div');d.className='hint';d.textContent=r.hints[k];$('rh').appendChild(d)}
  const hb=$('rhint');if(st.hints<r.hints.length){const cost=hintCost(st.hints);hb.textContent=`${['Wskazówka','Mocniejsza wskazówka','Odpowiedź'][st.hints]} (${cost} śr)`;hb.disabled=S.money<cost;hb.onclick=()=>{S.money-=cost;st.hints++;hud();render()}}else hb.classList.add('hide');
  $('rlater').onclick=()=>close(false)};
 render()})}
function recordRiddle(st){S.rhist.push(st.tries==0&&st.hints==0?1:0);if(S.rhist.length>3)S.rhist.shift();
 if(S.rhist.length==3&&S.rhist.every(x=>x)&&S.threat<5){S.threat++;S.rhist=[];return`Bór dostrzega twój bystry umysł. Groza rośnie: ${THREAT_NAMES[S.threat]}. Stworzenia są groźniejsze, a wskazówki droższe.`}
 return null}

// ---------- shop
// Selling: pick a thing, then how many of it.
async function sellMenu(n){
 for(;;){const sellable=Object.entries(C.items).filter(([it,d])=>d.price&&S.inv[it]>0);if(!sellable.length)return;
  const it=await choose(n.name,'Co chcesz sprzedać?',[...sellable.map(([it,d])=>[`${d.n} × ${S.inv[it]} (${d.price} śr/szt.)`,it]),['Wróć',null]]);if(!it)return;
  const have=S.inv[it],p=C.items[it].price,amts=[...new Set([1,5,Math.floor(have/2),have-1,have])].filter(k=>k>=1&&k<=have).sort((a,b)=>a-b);
  const k=await choose(n.name,`${C.items[it].n}: masz ${have}. Ile sprzedać?`,[...amts.map(k=>[`${k==have?'Wszystko: ':''}${k} szt. → ${k*p} śr`,k]),['Wróć',0]]);if(!k)continue;
  S.inv[it]-=k;S.money+=k*p;toast(`Sprzedano: ${C.items[it].n} × ${k} za ${k*p} śr`);hud();save()}}
async function shop(n){
 for(;;){const opts=n.shop.buy.map(([it,p])=>[`Kup: ${C.items[it].n} (${p} śr)`,['b',it,p]]);
  const sellable=Object.entries(C.items).filter(([it,d])=>d.price&&S.inv[it]>0).map(([it,d])=>[it,d.price]);
  if(sellable.length)opts.push(['Sprzedaj…',['s']]);
  opts.push(['Wyjdź',['x']]);
  const c=await choose(n.name,`Masz ${S.money} srebrników. Co podać?`,opts);
  if(c[0]=='x')return;
  if(c[0]=='s')await sellMenu(n);
  else{if(S.money>=c[2]){S.money-=c[2];S.inv[c[1]]=(S.inv[c[1]]||0)+1;toast(`Kupiono: ${C.items[c[1]].n}`)}else toast('Za mało srebrników')}
  hud()}}

// ---------- difficulty watcher ("Groza")
// Every battle is scored. When recent fights are won too comfortably the forest grows more dangerous.
const THREAT_NAMES=['Spokój','Niepokój','Groza','Trwoga','Koszmar','Zatracenie'];
function recordBattle(r){
 S.hist.push(r);if(S.hist.length>6)S.hist.shift();
 if(r.win){S.lossStreak=0;r.win&&S.stats.wins++}else{S.lossStreak++;S.stats.losses++}
 const last=S.hist.slice(-4);
 if(last.length==4&&last.every(b=>b.win)){
  const hp=last.reduce((s,b)=>s+b.hpFrac,0)/4,turns=last.reduce((s,b)=>s+b.turns,0)/4,items=last.reduce((s,b)=>s+b.items,0);
  // "too easy": party kept most of its health, quick fights, barely used items
  const ease=(hp-.5)*2+(4-turns)*.25+(items==0?.3:0);
  if(ease>.6&&S.threat<5){S.threat++;S.hist=[];return`Bór wyczuwa twoją siłę. Groza rośnie: ${THREAT_NAMES[S.threat]}. Stworzenia stają się silniejsze i sprytniejsze.`}
 }
 if(S.lossStreak>=3&&S.threat>0){S.threat--;S.lossStreak=0;S.hist=[];return`Bór na chwilę cichnie. Groza słabnie: ${THREAT_NAMES[S.threat]}.`}
 return null}
function moneyPressure(){ // economy check: hoarding a lot of silver makes the market dearer at high threat
 return 1+Math.max(0,S.threat-2)*.1}

// ---------- battle
const EFF={ogien:{ziemia:1.5,woda:.67,powietrze:1.5},ziemia:{woda:1.5,ogien:.67,powietrze:.67},woda:{ogien:1.5,ziemia:.67},powietrze:{ziemia:1.5,ogien:.67},mrok:{duch:1.5},duch:{mrok:1.5}};
let B=null;
const sleep=ms=>new Promise(r=>setTimeout(r,ms));
function blog(m){$('blog').textContent=m}
function hpBox(el,c,label){const sp=C.species[c.id];el.innerHTML=`<div><b></b> <span class="tag"></span> <span style="float:right">${Math.max(0,Math.ceil(c.hp))}/${c.max}</span></div><div class="bar"><i style="width:${Math.max(0,c.hp/c.max*100)}%"></i></div>`;el.querySelector('b').textContent=(label||'')+sp.n;el.querySelector('.tag').textContent=`poz. ${c.lvl} · ${ELN[sp.el]||sp.el}`}
const ELN={ogien:'ogień',ziemia:'ziemia',woda:'woda',mrok:'mrok',duch:'duch',powietrze:'powietrze'};
function bui(){hpBox($('ehp'),B.e,'');hpBox($('ahp'),B.a(),'')}
function battle(id,lvl){return new Promise(res=>{
 const sp=C.species[id];const th=S.threat;const e=mkC(id,lvl+(sp.boss?Math.floor(th/2):th));
 if(sp.boss){e.max+=th*5;e.hp=e.max}
 B={e,ai:S.party.findIndex(c=>c.hp>0),res,turns:0,items:0,boss:!!sp.boss,healed:0,shake:0,flash:0,ef:0,af:0};
 B.a=()=>S.party[B.ai];
 mode='battle';document.body.classList.add('fight');$('battle').classList.remove('hide');$('elog').classList.remove('hide');
 bui();blog(sp.boss?`${sp.n} wyłania się z mgły!`:`Dzikie stworzenie: ${sp.n}!`);
 setTimeout(menuMain,700)})}
function btns(list){const m=$('bmenu');m.innerHTML='';for(const[l,f,dis]of list){const b=document.createElement('button');b.textContent=l;b.disabled=!!dis;b.onclick=()=>{m.innerHTML='';f()};m.appendChild(b)}}
function menuMain(){const a=B.a();blog(`Co ma zrobić ${C.species[a.id].n}?`);
 btns([['Atak',menuMoves],['Przedmiot',menuItems],['Poczęstuj',tame,B.boss||!S.inv.rzodkiewka],['Zmień',menuSwap,S.party.filter(c=>c.hp>0).length<2],['Uciekaj',flee,B.boss]])}
function menuMoves(){const a=B.a();btns([...C.species[a.id].moves.map(m=>{const mv=C.moves[m];return[`${mv.n}${mv.pow?` (${ELN[mv.el]})`:mv.heal?' (leczy)':' (osłona)'}`,()=>act({move:m})]}),['Wróć',menuMain]])}
function menuItems(){const its=Object.entries(C.items).filter(([k,d])=>(d.heal||d.ward)&&S.inv[k]>0);btns([...its.map(([k,d])=>[`${d.heal?'':'Rzuć: '}${d.n} (${S.inv[k]})`,()=>act({item:k})]),...(its.length?[]:[['Brak przedmiotów',()=>{},1]]),['Wróć',menuMain]])}
function menuSwap(){btns([...S.party.map((c,i)=>[`${C.species[c.id].n} ${Math.ceil(c.hp)}/${c.max}`,()=>{B.ai=i;bui();act({swap:1})},c.hp<=0||i==B.ai]),['Wróć',menuMain]])}
function dmg(att,def,mv,mult=1,foe=0){const e=(EFF[mv.el]||{})[C.species[def.id].el]||1;let d=mv.pow*(1+(foe?.08:.12)*(att.lvl-1))*e*(.85+Math.random()*.3)*mult;if(def.gd){d*=.4;def.gd=0}return{d:Math.max(1,Math.round(d)),e}}
async function useMove(att,def,m,isEnemy){const mv=C.moves[m],an=C.species[att.id].n;
 if(att.dz){att.dz=0;blog(`${an} jest ${isEnemy?'oszołomiony':'oszołomiony'} i traci turę!`);await sleep(900);return}
 if(mv.heal){const h=Math.round(mv.heal*(1+.1*(att.lvl-1)));att.hp=Math.min(att.max,att.hp+h);blog(`${an}: ${mv.n}. Odzyskuje ${h} PŻ.`);bui();await sleep(900);return}
 if(mv.guard){att.gd=1;blog(`${an}: ${mv.n}. Następny cios będzie słabszy.`);await sleep(900);return}
 if(mv.acc&&Math.random()>mv.acc){blog(`${an}: ${mv.n}... pudło!`);await sleep(900);return}
 const mult=isEnemy?1+.1*S.threat:1;const{d,e}=dmg(att,def,mv,mult,isEnemy);def.hp-=d;if(isEnemy){B.af=10}else{B.ef=10}B.shake=8;
 let msg=`${an}: ${mv.n}! ${d} obrażeń.`;if(e>1)msg+=' Bardzo skuteczne!';if(e<1)msg+=' Mało skuteczne.';
 if(mv.daze&&def.hp>0&&Math.random()<mv.daze){def.dz=1;msg+=` ${C.species[def.id].n} jest oszołomiony.`}
 blog(msg);bui();await sleep(1000)}
async function act(a){B.turns++;const al=B.a(),en=B.e;
 if(a.move)await useMove(al,en,a.move,false);
 else if(a.item&&C.items[a.item].heal){const it=C.items[a.item];S.inv[a.item]--;B.items++;const h=it.heal;al.hp=Math.min(al.max,al.hp+h);blog(`Podajesz: ${it.n}. ${C.species[al.id].n} odzyskuje ${h} PŻ.`);bui();await sleep(900)}
 else if(a.item){const it=C.items[a.item];S.inv[a.item]--;B.items++;const el=C.species[en.id].el,w=(it.vs||['duch','mrok']).includes(el);const d=w?it.ward:4;en.hp-=d;B.ef=10;B.shake=8;if(w)en.dz=1;blog(w?`${it.n} trafia prosto w ślepia! ${d} obrażeń. ${C.species[en.id].n} wije się i traci turę.`:`${it.n} nie robi na stworzeniu wrażenia. ${d} obrażeń.`);bui();await sleep(1100)}
 else if(a.swap){blog(`Do walki: ${C.species[al.id].n}!`);await sleep(700)}
 if(en.hp<=0)return win();
 await enemyTurn();
}
async function enemyTurn(){const en=B.e,al=B.a(),sp=C.species[en.id];
 let m=sp.moves[Math.random()*sp.moves.length|0];
 // smarter at higher threat: daze a healthy target, finish a weak one
 if(S.threat>=2){const dz=sp.moves.find(x=>C.moves[x].daze),strong=sp.moves.slice().sort((a,b)=>(C.moves[b].pow||0)-(C.moves[a].pow||0))[0];if(al.hp<al.max*.35)m=strong;else if(dz&&!al.dz&&Math.random()<.4)m=dz}
 if(sp.boss&&en.hp<en.max*.5){if(S.threat>=2&&!B.healed){B.healed=1;const h=12+S.threat*3;en.hp=Math.min(en.max,en.hp+h);blog(`${sp.n} zbiera siły z ciemności i odzyskuje ${h} PŻ!`);bui();await sleep(1100)}if(Math.random()<.45)m='topiel'}
 await useMove(en,al,m,true);
 if(al.hp<=0){al.hp=0;blog(`${C.species[al.id].n} pada!`);bui();await sleep(900);const nx=S.party.findIndex(c=>c.hp>0);if(nx<0)return lose();B.ai=nx;bui();blog(`Do walki: ${C.species[B.a().id].n}!`);await sleep(800)}
 menuMain()}
function partyFrac(){const m=S.party.reduce((s,c)=>s+c.max,0);return m?S.party.reduce((s,c)=>s+Math.max(0,c.hp),0)/m:0}
async function win(){const en=B.e,al=B.a(),sp=C.species[en.id];en.hp=0;bui();
 const xp=en.lvl*7;al.xp+=xp;let msg=`${sp.n} ${sp.boss?'gaśnie':'ucieka w gąszcz'}. ${C.species[al.id].n} zdobywa ${xp} PD.`;
 while(al.xp>=al.lvl*12){al.xp-=al.lvl*12;al.lvl++;al.max+=4;al.hp+=4;msg+=` Awans na poziom ${al.lvl}!`}
 blog(msg);bui();await sleep(1500);
 const note=recordBattle({win:1,hpFrac:partyFrac(),turns:B.turns,items:B.items});
 endBattle(true);if(note)toast(note);
 S.t+=10;if(!sp.boss)jobWin(en.id);await fire({defeat:en.id})}
async function lose(){blog('Ciemność zamyka się nad tobą...');await sleep(1400);const note=recordBattle({win:0,hpFrac:0,turns:B.turns,items:B.items});endBattle(false);await faint('Tracisz przytomność.');if(note)toast(note)}
async function flee(){if(Math.random()<.65){blog('Udaje się uciec!');await sleep(800);endBattle(true)}else{blog('Nie udało się uciec!');await sleep(800);B.turns++;await enemyTurn()}}
async function tame(){const en=B.e,sp=C.species[en.id];S.inv.rzodkiewka--;B.items++;B.turns++;
 const ch=.2+.6*(1-en.hp/en.max)+(sp.likes=='rzodkiewka'?.2:0)-S.threat*.04;
 blog(`Wyciągasz rzodkiewkę w stronę stworzenia...`);await sleep(900);
 if(Math.random()<ch){blog(`${sp.n} chrupie rzodkiewkę i ociera się o twoją nogę. Nowy przyjaciel!`);await sleep(1400);const c=addCreature(en.id,en.lvl);c.hp=Math.max(1,Math.round(c.max*.5));const inParty=S.party.includes(c);recordBattle({win:1,hpFrac:partyFrac(),turns:B.turns,items:B.items});endBattle(true);toast(inParty?`${sp.n} dołącza do drużyny`:`${sp.n} trafia do Ostoi`);S.flags['tamed_'+en.id]=1}
 else{blog(`${sp.n} prycha i odrzuca poczęstunek.`);await sleep(900);await enemyTurn()}}
function endBattle(won=true){document.body.classList.remove('fight');$('battle').classList.add('hide');$('elog').classList.add('hide');const r=B.res;B=null;mode='play';hud();r&&r(won)}

// ---------- day cycle
function wateredCount(){if(!S)return 0;return Object.values(S.plots).filter(p=>p.c&&p.w).length+(S.flags.wcount||0)}
function newDay(){
 if(S.flags.fed){S.flags.gifts=(S.flags.gifts||[]).concat([...S.party,...S.box].map(c=>C.species[c.id].yield).filter(Boolean));S.flags.fed=0}S.flags.prod=(S.flags.gifts||[]).length?1:0;
 for(const p of Object.values(S.plots)){if(p.c&&p.w)p.s++;p.w=0}
 S.flags.wcount=(S.flags.wcount||0)+0; S.day++;S.t=360;S.energy=100;
 for(const c of S.party)c.hp=c.max;for(const c of S.box)c.hp=c.max;
 S.map='farm';S.x=6*T+8;S.y=5*T+14;S.dir=0;trail=[];rollDaily();save()}
// Feeding trough: any food goes in; next morning every creature that has a `yield` leaves one item.
function troughGifts(){return[...S.party,...S.box].map(c=>C.species[c.id].yield).filter(Boolean).map(y=>C.items[y].n)}
async function trough(){
 if((S.flags.gifts||[]).length){const g=S.flags.gifts;S.flags.gifts=[];for(const y of g)S.inv[y]=(S.inv[y]||0)+1;hud();save();await say([['','Zbierasz z koryta dary od stworzeń z Ostoi: '+g.map(y=>C.items[y].n).join(', ')+'. Dodano do plecaka (Menu → Plecak).']])}
 const gifts=troughGifts(),gtxt=gifts.length?gifts.join(', '):'nic, bo nie masz jeszcze stworzeń, które coś dają';
 if(S.flags.fed)return say([['','Koryto jest pełne. Stworzenia z Ostoi przyjdą nocą. Rano zostawią: '+gtxt+'. Idź spać, żeby je zebrać.']]);
 const foods=Object.keys(S.inv).filter(k=>S.inv[k]>0&&C.items[k]&&(C.items[k].food||C.items[k].bait));
 if(!foods.length)return say([['','Koryto jest puste. Wsyp do niego coś do jedzenia: rzodkiewkę, czosnek, borowika albo jagody.'],['Żarek','Grzyby i jagody rosną w borze na zachód. Rzodkiewki wyhodujesz na grządkach.']]);
 const opts=foods.map(k=>[`${C.items[k].n} (masz ${S.inv[k]})`,k]);opts.push(['Nic nie wsypuj',null]);
 const food=await choose('Koryto','Co wsypać do koryta? Rano stworzenia zostawią w zamian: '+gtxt+'.',opts);if(!food)return;
 S.inv[food]--;S.flags.fed=1;hud();save();
 return say([['','Wsypujesz do koryta: '+C.items[food].n+'. Z cieni zaczynają wyglądać stworzenia z Ostoi.'],['','Rano przy korycie znajdziesz: '+gtxt+'. Dary trafią do plecaka (Menu → Plecak).']])}
async function morningGifts(){if(S.flags.prod){S.flags.prod=0;toast('Przy korycie czekają dary od stworzeń. Podejdź i je zbierz.')}}
async function sleepNow(){await fade();const before=wateredCount();S.flags.wcount=Math.max(S.flags.wcount||0,before);newDay();toast(`Dzień ${S.day}. Gra zapisana.`);hud();await morningGifts()}
async function faint(msg){const lost=Math.round(S.money*.25);S.money-=lost;await fade();S.flags.wcount=Math.max(S.flags.wcount||0,wateredCount());newDay();await say([['',msg],['',`Budzisz się we własnym łóżku. Nie pamiętasz, jak ${G('wróciłeś','wróciłaś')}. Brakuje ${lost} srebrników.`]]);hud();await morningGifts()}
let fadeA=0;function fade(){return new Promise(r=>{let a=0;const i=setInterval(()=>{a+=.08;fadeA=Math.min(1,a);if(a>=1.4){clearInterval(i);const j=setInterval(()=>{fadeA-=.1;if(fadeA<=0){fadeA=0;clearInterval(j)}},30);r()}},30)})}

// ---------- save
function save(){try{localStorage.setItem('ostoja_save',JSON.stringify(S))}catch(e){}}
// Autosave: every 20 s of play, after each quest step, and whenever the app is hidden or closed.
setInterval(()=>{if(S&&mode=='play')save()},20000);
document.addEventListener('visibilitychange',()=>{if(S&&document.visibilityState=='hidden')save()});
addEventListener('pagehide',()=>{if(S)save()});
// Back gesture / back button: keep the player in the game. Back opens or closes the menu instead of leaving.
let backGuard=0;function guardBack(){if(backGuard)return;backGuard=1;history.pushState({ostoja:1},'')}
addEventListener('popstate',()=>{if(!S)return;if(S)save();history.pushState({ostoja:1},'');
 if(mode=='play')openMenu();else if(mode=='menu'&&!$('menu').classList.contains('hide'))closeMenu();else toast('Gra zapisana. Aby wyjść, zamknij aplikację.')});
function loadSave(){try{const s=JSON.parse(localStorage.getItem('ostoja_save'));return s&&s.v==1?s:null}catch(e){return null}}

// ---------- interaction
function facing(){const d=[[0,1],[0,-1],[-1,0],[1,0]][S.dir];return[Math.floor((S.x+d[0]*12)/T),Math.floor((S.y-4+d[1]*12)/T)]}
function ctxAction(){const[fx,fy]=facing();const n=npcsOn(S.map).find(n=>n.x==fx&&n.y==fy);if(n)return['talk',n];const ch=tileAt(S.map,fx,fy);
 if(ch=='p'){const p=S.plots[fx+','+fy];const it=HOT[S.tool];if(p&&p.c&&p.s>=CROPS[p.c].days)return['harvest'];if(it=='motyka'&&!p)return['till'];if(it=='konewka'&&p&&!p.w)return['water'];if(C.items[it].seed&&p&&!p.c&&S.inv[it]>0)return['plant']}
 const sign=(C.maps[S.map].signs||[]).find(s=>s.x==fx&&s.y==fy)||(ch=='D'?(C.maps[S.map].signs||[]).find(s=>s.door):null);
 if(sign||'hOoBWCDXKGAf'.includes(ch))return['use',sign,fx,fy,ch];
 const it=HOT[S.tool];if(C.items[it].food&&S.inv[it]>0)return['eat'];return null}
const ALABEL={talk:'Rozmawiaj',harvest:'Zbierz',till:'Kop',water:'Podlej',plant:'Sadź',use:'Zbadaj',eat:'Zjedz'};
async function doAction(){if(mode!='play')return;const a=ctxAction();if(!a)return;const[fx,fy]=facing();
 if(a[0]=='talk'){const n=a[1];faceNpc(n);if(await fire({talk:n.id}))return;if(n.shop){const e=n.talk.find(t=>check(t.if));if(e){await say(e.lines);await run(e.do||[])}await shop(n);return}
  const e=n.talk.find(t=>check(t.if));if(e){if(e.random)await say([e.lines[Math.random()*e.lines.length|0]]);else await say(e.lines);await run(e.do||[])}return}
 if(a[0]=='harvest'){const p=S.plots[fx+','+fy];S.inv[p.c]=(S.inv[p.c]||0)+1;toast(`Zebrano: ${C.items[p.c].n}`);p.c=null;p.s=0;hud();return}
 if(a[0]=='till'){if(S.energy<3)return toast('Brak sił. Idź spać albo coś zjedz.');S.energy-=3;S.plots[fx+','+fy]={c:null,s:0,w:0};hud();return}
 if(a[0]=='water'){if(S.energy<2)return toast('Brak sił.');S.energy-=2;S.plots[fx+','+fy].w=1;hud();await fire({farm:1});return}
 if(a[0]=='plant'){const it=HOT[S.tool];S.inv[it]--;const p=S.plots[fx+','+fy];p.c=C.items[it].seed;p.s=0;S.energy-=1;hud();await fire({farm:1});return}
 if(a[0]=='eat'){const it=HOT[S.tool];S.inv[it]--;S.energy=Math.min(100,S.energy+C.items[it].food);toast(`Zjadasz: ${C.items[it].n}. +${C.items[it].food} sił`);hud();return}
 if(a[0]=='use'){if(await fire({use:[S.map,fx,fy]}))return;const s=a[1];
  if(s&&s.board){if(s.lines)await say(s.lines);await board();return}
  if(s&&s.sleep){const c=await choose('','Iść spać do rana? Gra zostanie zapisana.',[['Śpij',1],['Jeszcze nie',0]]);if(c)await sleepNow();return}
  if(a[4]=='K'){await trough();return}
  if(a[4]=='C'){const n=npcsOn(S.map).find(n=>n.shop);if(n){await shop(n);return}}
  if(s)await say(s.lines);else if(a[4]=='X')await say([['','Skrzynia Wiesławy. Zostało w niej tylko kilka suchych liści piołunu.']]);else if(a[4]=='o')await say([['','Pęknięty kamień pieczęci. Fioletowe światło pulsuje jak serce.']]);return}}
function faceNpc(n){const dx=S.x/T-(n.x+.5),dy=(S.y-8)/T-(n.y+.5);n.face=Math.abs(dx)>Math.abs(dy)?(dx>0?3:2):(dy>0?0:1)}

// ---------- input
const keys={};let joy=null;
addEventListener('keydown',e=>{if(e.target.tagName=='INPUT'||e.target.tagName=='TEXTAREA')return;keys[e.key.toLowerCase()]=1;
 if([' ','enter','e'].includes(e.key.toLowerCase())){e.preventDefault();if(mode=='dlg')advance();else doAction()}
 if(e.key>='1'&&e.key<='7'&&mode=='play'){S.tool=+e.key-1;hud()}
 if(e.key.toLowerCase()=='m'&&mode=='play')openMenu();if(e.key=='Escape'&&mode=='menu')closeMenu();
 if(e.key.startsWith('Arrow'))e.preventDefault()});
addEventListener('keyup',e=>{keys[e.key.toLowerCase()]=0});
cv.addEventListener('pointerdown',e=>{if(mode!='play')return;if(!$('hotbar').classList.contains('hide')){closeBag();return}if(e.clientX<innerWidth*.6){joy={id:e.pointerId,ox:e.clientX,oy:e.clientY,dx:0,dy:0};const j=$('joy');j.style.left=e.clientX+'px';j.style.top=e.clientY+'px';j.classList.remove('hide');$('joyhint').classList.add('hide');cv.setPointerCapture(e.pointerId)}});
cv.addEventListener('pointermove',e=>{if(!joy||e.pointerId!=joy.id)return;let dx=e.clientX-joy.ox,dy=e.clientY-joy.oy;const l=Math.hypot(dx,dy),m=46;if(l>m){dx*=m/l;dy*=m/l}joy.dx=dx/m;joy.dy=dy/m;$('joy').firstChild.style.transform=`translate(${dx}px,${dy}px)`});
const endJoy=e=>{if(joy&&e.pointerId==joy.id){joy=null;$('joy').classList.add('hide');$('joy').firstChild.style.transform=''}};
cv.addEventListener('pointerup',endJoy);cv.addEventListener('pointercancel',endJoy);
$('abtn').addEventListener('pointerdown',e=>{e.preventDefault();if(mode=='play')doAction()});
$('mbtn').onclick=()=>{if(mode=='play')openMenu()};

// ---------- HUD
function hud(){if(!S)return;const h=Math.floor(S.t/60)%24,m=Math.floor(S.t%60/10)*10;
 $('hud').innerHTML=`Dzień <b>${S.day}</b> · ${SEASONS[Math.floor((S.day-1)/14)%4]} · <b>${h}:${String(m).padStart(2,'0')}</b><br>${S.money} śr · <span id="threat">${S.threat?'Groza '+'I'.repeat(S.threat):''}</span><div class="bar"><i style="width:${S.energy}%"></i></div>`;
 const qs=Object.entries(S.qs).map(([id,s])=>{const q=C.quests[id];return q&&q.steps[s]?[plain(q.title),plain(fmt(q.steps[s].text))]:null}).filter(Boolean);
 $('quest').innerHTML=qs.length?qs.slice(0,2).map(()=>'<div><small></small><span></span></div>').join(''):'<small>Brak zadań</small>';
 $('quest').querySelectorAll('div').forEach((d,i)=>{d.querySelector('small').textContent=qs[i][0];d.querySelector('span').textContent=qs[i][1]});
 // Item bar: one button shows the chosen tool; tapping it opens tools, seeds and the whole backpack.
 const ib=$('invbtn');ib.style.backgroundImage=`url(${ICONURL[HOT[S.tool]]})`;ib.firstChild.textContent=C.items[HOT[S.tool]].tool?'':(S.inv[HOT[S.tool]]||0);
 const hb=$('hotbar');if(!hb.classList.contains('hide'))drawBag();
 $('toolname').textContent=C.items[HOT[S.tool]].n}
let lastA='';function updA(){const a=mode=='play'?ctxAction():null;const l=a?ALABEL[a[0]]:'Akcja';if(l!=lastA){lastA=l;$('abtn').textContent=l}}

// ---------- menu
function openMenu(){mode='menu';const m=$('menuc');const party=S.party.map(c=>`<li>${C.species[c.id].n}, poz. ${c.lvl}, ${Math.ceil(c.hp)}/${c.max} PŻ</li>`).join('')||'<li>Nikt jeszcze</li>';
 const inv=Object.entries(S.inv).filter(([k,v])=>v>0&&!C.items[k].tool).map(([k,v])=>`<li>${C.items[k].n} × ${v}</li>`).join('')||'<li>Pusto</li>';
 const qs=Object.entries(S.qs).map(([id,s])=>`<li><b>${esc(plain(C.quests[id].title))}</b>: ${plain(fmt(C.quests[id].steps[s].text))}</li>`).join('')+Object.keys(S.qdone).map(id=>`<li style="opacity:.6">${esc(plain(C.quests[id]?.title||id))}: ukończone</li>`).join('');
 const h=S.hist.slice(-4);
 m.innerHTML=`<h2 style="margin-top:0">${S.name} · ${C.maps[S.map].name}</h2>
 <p style="font-size:12px;opacity:.6">Wersja ${VERSION.startsWith('__')?'dev':VERSION}</p>
 <h2>Zadania</h2><ul>${qs||'<li>Brak</li>'}</ul>
 <h2>Drużyna</h2><ul>${party}</ul>${S.box.length?`<p>W Ostoi (stuknij, by przyjąć do drużyny lub zamienić z pierwszym):</p><div class="row">${S.box.map((c,i)=>`<button data-sw="${i}">${esc(C.species[c.id].n)} ${c.lvl}</button>`).join('')}</div>`:''}
 <h2>Plecak</h2><ul>${inv}</ul>
 <details><summary style="cursor:pointer;color:var(--acc);font-size:20px;margin:14px 0 6px">Rozmowy (ostatnie)</summary>${(S.log||[]).slice(-80).map(([w,t])=>`<p style="font-size:14px">${w?`<b>${esc(w)}:</b> `:''}${markEsc(t)}</p>`).join('')||'<p>Brak</p>'}</details>
 <h2>Zlecenia dnia</h2>${(S.jobs||[]).filter(st=>C.jobs[st.id]).map(st=>`<p class="hint">${esc(jobLabel(st))}</p>`).join('')||'<p class="hint">Zajrzyj na tablicę ogłoszeń we wsi.</p>'}
 <h2>Dziennik</h2>${S.journal.map(j=>`<p class="hint">${esc(j)}</p>`).join('')}
 <h2>Słowniczek (${Object.keys(S.gloss).length})</h2><ul>${Object.keys(S.gloss).sort((a,b)=>a.localeCompare(b,'pl')).map(k=>`<li><b>${esc(k)}</b>: ${esc(C.gloss[k]||'')}</li>`).join('')||'<li>Stukaj w podkreślone słowa w rozmowach.</li>'}</ul>
 <h2>Groza boru: ${THREAT_NAMES[S.threat]}</h2><p>Bór obserwuje, jak walczysz. Gdy wygrywasz zbyt łatwo albo rozwiązujesz zagadki bez pomocy, stworzenia stają się silniejsze i sprytniejsze, bossowie zyskują nowe sztuczki, a wskazówki drożeją. Ostatnie walki: ${h.map(b=>b.win?Math.round(b.hpFrac*100)+'% PŻ':'porażka').join(', ')||'brak'}. Zagadki rozwiązane bez pomocy pod rząd: ${S.rhist.filter(x=>x).length}. Wygrane ${S.stats.wins}, porażki ${S.stats.losses}.</p>
 <div class="row"><button id="msave">Zapisz grę</button><button id="minst">Zainstaluj (offline)</button><button id="mupd">Sprawdź aktualizację</button><button id="mkre">Kreator przygód</button></div>
 <div class="row"><button id="mtitle">Ekran tytułowy</button><button id="mclose" style="background:#7a3a22">Wróć do gry</button></div>`;
 $('menu').classList.remove('hide');
 m.querySelectorAll('[data-sw]').forEach(b=>b.onclick=()=>{const i=+b.dataset.sw;const c=S.box[i];if(S.party.length<3){S.party.push(c);S.box.splice(i,1)}else{S.box[i]=S.party[0];S.party[0]=c}openMenu()});
 $('msave').onclick=()=>{save();toast('Gra zapisana')};$('mupd').onclick=checkUpdate;$('minst').onclick=install;$('mclose').onclick=closeMenu;$('mkre').onclick=openKreator;$('mtitle').onclick=()=>{save();location.reload()}}
const markEsc=t=>{let o='',i=0;t.replace(MARK,(m,w,k,at)=>{o+=esc(t.slice(i,at))+`<u class="gl" title="${esc(C.gloss[(k||w).toLowerCase()]||'')}">${esc(w)}</u>`;i=at+m.length;return m});return o+esc(t.slice(i))};
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
function closeMenu(){$('menu').classList.add('hide');mode='play'}

// ---------- kreator
function openKreator(){$('menu').classList.add('hide');$('kreator').classList.remove('hide');mode='menu';const p=loadPacks();$('ktext').value=JSON.stringify(p.length?p[p.length-1]:TEMPLATE,null,1);$('kmsg').textContent=p.length?`Wczytane paczki: ${p.map(x=>x.name||x.id).join(', ')}`:'Brak paczek. Poniżej szablon do edycji.'}
$('ktpl').onclick=()=>{$('ktext').value=JSON.stringify(TEMPLATE,null,1);$('kmsg').textContent='Szablon: nowa polana na zachodnim skraju boru, zielarka i zadanie.'};
$('kcur').onclick=()=>{$('ktext').value=JSON.stringify(loadPacks(),null,1);$('kmsg').textContent='Wszystkie paczki (tylko do podglądu i kopiowania).'};
$('kapply').onclick=()=>{let p;try{p=JSON.parse($('ktext').value)}catch(e){$('kmsg').textContent='Błąd JSON: '+e.message;return}
 if(Array.isArray(p)){$('kmsg').textContent='Wklej jedną paczkę (obiekt), nie listę.';return}
 const err=validatePack(p);if(err.length){$('kmsg').textContent=err.join(' ');return}
 const all=loadPacks().filter(x=>x.id!=p.id);all.push(p);savePacks(all);buildContent();startQuests();PSPR_reset();hud();$('kmsg').textContent=`Zastosowano paczkę „${p.name||p.id}”. Nowe obszary i zadania są już w grze.`};
$('kcopy').onclick=async()=>{try{await navigator.clipboard.writeText($('ktext').value);$('kmsg').textContent='Skopiowano.'}catch(e){$('kmsg').textContent='Nie udało się skopiować. Zaznacz tekst ręcznie.'}};
$('kclear').onclick=()=>{savePacks([]);buildContent();$('kmsg').textContent='Usunięto paczki. Zacznij nową grę lub wróć do gry.'};
$('kclose').onclick=()=>{$('kreator').classList.add('hide');mode='play'};
function PSPR_reset(){for(const k in CSPR)delete CSPR[k]}

// ---------- end screen
function showEnd(key){mode='menu';const m=$('menuc');const e=(C.endings||{})[key]||{title:'Koniec',text:'Historia Ostoi trwa dalej.'};
 m.innerHTML=`<h1 style="font-size:34px"></h1><p id="etx" style="white-space:pre-line"></p><p>Dzień ${S.day} · ${S.money} srebrników · drużyna: ${S.party.map(c=>esc(C.species[c.id].n)+' '+c.lvl).join(', ')} · Groza: ${THREAT_NAMES[S.threat]} · słowa w słowniczku: ${Object.keys(S.gloss).length}</p><p>Możesz grać dalej: wykonywać zlecenia, zaprzyjaźniać stworzenia i dodawać własne przygody w Kreatorze.</p><div class="row"><button id="mclose" style="background:#7a3a22">Graj dalej</button><button id="mkre">Kreator przygód</button></div>`;
 m.querySelector('h1').textContent=e.title;$('etx').textContent=fmt(e.text);S.flags['ending_'+key]=1;
 $('menu').classList.remove('hide');$('mclose').onclick=closeMenu;$('mkre').onclick=openKreator;save()}

// ---------- update
let dAcc=0,mode='title',trail=[],stepAcc=0,tAcc=0,anim=0,last=performance.now();
function update(dt){anim+=dt;
 if(B){B.shake=Math.max(0,B.shake-dt*30);B.ef=Math.max(0,B.ef-dt*30);B.af=Math.max(0,B.af-dt*30)}
 if(mode=='dlg'&&!dchoices&&dshown<dtxt.length){dAcc+=dt*50;const n=Math.min(dtxt.length,Math.floor(dAcc));if(n!=dshown){dshown=n;drawDlg()}}
 if(mode!='play'||!S)return;
 tAcc+=dt;while(tAcc>=.5){tAcc-=.5;S.t++;if(S.t%10==0)hud();if(S.t>=26*60){faint(`Jest druga w nocy. Padasz ze zmęczenia.`);return}}
 let dx=(keys.arrowright||keys.d?1:0)-(keys.arrowleft||keys.a?1:0),dy=(keys.arrowdown||keys.s?1:0)-(keys.arrowup||keys.w?1:0);
 if(joy&&Math.hypot(joy.dx,joy.dy)>.25){dx=joy.dx;dy=joy.dy}
 const l=Math.hypot(dx,dy);S.moving=l>0;
 if(l){dx/=l;dy/=l;if(Math.abs(dx)>Math.abs(dy))S.dir=dx>0?3:2;else S.dir=dy>0?0:1;
  const sp=64*dt*(tileAt(S.map,Math.floor(S.x/T),Math.floor((S.y-2)/T))=='b'?.6:1);
  const free=(x,y)=>{for(const[cx,cy]of[[x-4,y-4],[x+4,y-4],[x-4,y],[x+4,y]])if(solidAt(Math.floor(cx/T),Math.floor(cy/T)))return false;return true};
  const ox=S.x,oy=S.y;if(free(S.x+dx*sp,S.y))S.x+=dx*sp;if(free(S.x,S.y+dy*sp))S.y+=dy*sp;
  const moved=Math.hypot(S.x-ox,S.y-oy);if(moved>0){trail.push([S.x,S.y,S.dir]);if(trail.length>40)trail.shift()}
  const tx=Math.floor(S.x/T),ty=Math.floor((S.y-2)/T);
  const ex=(C.maps[S.map].exits||[]).find(e=>e.x==tx&&e.y==ty);
  if(ex){S.map=ex.to;S.x=ex.tx*T+8;S.y=ex.ty*T+14;S.dir=ex.dir??S.dir;trail=[];hud();toast(C.maps[S.map].name);fire({enter:S.map});return}
  const fl=S.forage&&S.forage[S.map];if(fl){const i=fl.findIndex(f=>f.x==tx&&f.y==ty);if(i>=0){const f=fl.splice(i,1)[0];S.inv[f.it]=(S.inv[f.it]||0)+1;toast('Znaleziono: '+C.items[f.it].n);hud()}}
  const enc=C.maps[S.map].enc;
  if(enc&&tileAt(S.map,tx,ty)==enc.tile&&S.party.some(c=>c.hp>0)){stepAcc+=moved;if(stepAcc>=T){stepAcc=0;if(Math.random()<enc.rate*(isNight()?1.3+S.threat*.1:1)){const list=isNight()?enc.night:enc.day;const tot=list.reduce((s,x)=>s+x[3],0);let r=Math.random()*tot,pick=list[0];for(const x of list){r-=x[3];if(r<=0){pick=x;break}}battle(pick[0],pick[1]+(Math.random()*(pick[2]-pick[1]+1)|0));return}}}
  for(const e of C.maps[S.map].ents||[]){if(check(e.if)&&Math.hypot(S.x-(e.x*T+8),S.y-(e.y*T+12))<14){mode='busy';S.y-=6;run(e.touch).then(()=>{if(mode=='busy')mode='play'});return}}
 }
 updA()}

// ---------- draw
function darkness(){if(!S)return 0;const t=S.t%1440;let a=0;if(t>=18*60&&t<20*60)a=(t-18*60)/120*.72;else if(t>=20*60||t<5*60)a=.78;else if(t<6*60)a=.78*(1-(t-5*60)/60);return Math.min(.85,a+(C.maps[S.map].dark||0))}
const light=document.createElement('canvas'),lg=light.getContext('2d');
function drawWorld(){const m=C.maps[S.map],rows=m.rows,mw=rows[0].length*T,mh=rows.length*T;
 let cx=Math.round(S.x-VW/2),cy=Math.round(S.y-8-VH/2);cx=mw<VW?Math.round((mw-VW)/2):Math.max(0,Math.min(mw-VW,cx));cy=mh<VH?Math.round((mh-VH)/2):Math.max(0,Math.min(mh-VH,cy));
 ctx.fillStyle='#14201a';ctx.fillRect(0,0,VW,VH);
 const x0=Math.floor(cx/T),y0=Math.floor(cy/T),fr=Math.floor(anim*2)%2;
 for(let y=y0;y<=y0+Math.ceil(VH/T)+1;y++)for(let x=x0;x<=x0+Math.ceil(VW/T)+1;x++){if(y<0||x<0||y>=rows.length||x>=rows[0].length)continue;const ch=tileAt(S.map,x,y),v=TILE[ch]||TILE['.'];const h=((x*73856093)^(y*19349663))>>>0;const img=(ch=='~'||ch=='h'||ch=='b'||ch=='Y'||ch=='f')?v[fr%v.length]:v[h%v.length];ctx.drawImage(img,x*T-cx,y*T-cy);
  if(ch=='p'&&S.map=='farm'){const p=S.plots[x+','+y];if(p){ctx.drawImage(p.w?WET:TILLED,x*T-cx,y*T-cy);if(p.c)ctx.drawImage(crop(p.c,p.s),x*T-cx,y*T-cy-2)}}}
 // entities sorted by y
 const ents=[];const ws=Math.floor(anim*7)%4;
 ents.push({y:S.y,d:()=>{const spr=sprites(S.gender=='f'?'girl':'boy',LOOKS[S.gender=='f'?'girl':'boy'])[S.dir][S.moving?[1,0,2,0][ws]:0];shadow(S.x-cx,S.y-cy);ctx.drawImage(spr,Math.round(S.x-8-cx),Math.round(S.y-15-cy))}});
 if(S.party[0]&&trail.length>12){const[fx,fy]=trail[trail.length-13];const id=S.party[0].id;ents.push({y:fy,d:()=>{shadow(fx-cx,fy-cy);ctx.drawImage(cspr(id,fr),Math.round(fx-8-cx),Math.round(fy-15-cy+(fr?1:0)))}})}
 else if(S.party[0]){const fx=S.x-10,fy=S.y-2,id=S.party[0].id;ents.push({y:fy,d:()=>{shadow(fx-cx,fy-cy);ctx.drawImage(cspr(id,fr),Math.round(fx-8-cx),Math.round(fy-15-cy))}})}
 for(const n of npcsOn(S.map)){const look=C.looks[n.look]||LOOKS.boy;ents.push({y:n.y*T+14,d:()=>{shadow(n.x*T+8-cx,n.y*T+14-cy);ctx.drawImage(sprites(n.look,look)[n.face??n.dir][0],n.x*T-cx,n.y*T-1-cy)}})}
 const glows=[];
 if(S.map=='farm'&&(S.flags.gifts||[]).length){const rows=mapRows('farm');for(let y=0;y<rows.length;y++)for(let x=0;x<rows[y].length;x++)if(rows[y][x]=='K'){S.flags.gifts.slice(0,3).forEach((g,i)=>{const ic=iconCv(g);if(ic)ctx.drawImage(ic,x*T-5+i*6-cx,y*T-6-cy+Math.sin(anim*3+i)*1)})}}
 if(S.map=='farm'&&S.flags.fed){const rows=mapRows('farm');for(let y=0;y<rows.length;y++)for(let x=0;x<rows[y].length;x++)if(rows[y][x]=='K'){ctx.fillStyle='#d8304a';ctx.fillRect(x*T+4-cx,y*T+9-cy,3,2);ctx.fillRect(x*T+9-cx,y*T+9-cy,3,2);ctx.fillStyle='#4f8a3a';ctx.fillRect(x*T+6-cx,y*T+8-cy,4,1)}}
 for(const f of (S.forage&&S.forage[S.map])||[]){const ic=iconCv(f.it);if(ic){const tw=Math.sin(anim*4+f.x*3)>.85;ents.push({y:f.y*T+4,d:()=>{ctx.drawImage(ic,f.x*T-cx,f.y*T-cy);if(tw){ctx.fillStyle='#fff';ctx.fillRect(f.x*T+12-cx,f.y*T+2-cy,1,1)}}})}}
 for(const e of m.ents||[])if(check(e.if)){const bob=Math.sin(anim*3)*2;ents.push({y:e.y*T+12,d:()=>{ctx.drawImage(cspr(e.sprite,fr),e.x*T-cx,e.y*T-6-cy+bob)}});glows.push([e.x*T+8-cx,e.y*T+2-cy,40,'rgba(120,255,200,.35)'])}
 ents.sort((a,b)=>a.y-b.y).forEach(e=>e.d());
 // darkness + lights
 const a=darkness();if(a>0){if(light.width!=VW||light.height!=VH){light.width=VW;light.height=VH}lg.globalCompositeOperation='source-over';lg.clearRect(0,0,VW,VH);lg.fillStyle=`rgba(8,10,30,${a})`;lg.fillRect(0,0,VW,VH);lg.globalCompositeOperation='destination-out';
  const hole=(x,y,r)=>{const gr=lg.createRadialGradient(x,y,2,x,y,r);gr.addColorStop(0,'rgba(0,0,0,1)');gr.addColorStop(1,'rgba(0,0,0,0)');lg.fillStyle=gr;lg.fillRect(x-r,y-r,r*2,r*2)};
  hole(S.x-cx,S.y-8-cy,46+Math.sin(anim*9)*1.5);
  for(let y=y0;y<=y0+VH/T+1;y++)for(let x=x0;x<=x0+VW/T+1;x++){const ch=tileAt(S.map,x,y);if(ch=='h'||ch=='o'||ch=='f'||ch=='A')hole(x*T+8-cx,y*T+8-cy,ch=='f'?44:30)}
  for(const g of glows)hole(g[0],g[1],g[2]);
  ctx.drawImage(light,0,0);
  for(const g of glows){const gr=ctx.createRadialGradient(g[0],g[1],1,g[0],g[1],g[2]*.6);gr.addColorStop(0,g[3]);gr.addColorStop(1,'rgba(0,0,0,0)');ctx.fillStyle=gr;ctx.fillRect(g[0]-g[2],g[1]-g[2],g[2]*2,g[2]*2)}}
 // facing hint
 if(mode=='play'){const ac=ctxAction();if(ac&&ac[0]!='eat'){const[fx,fy]=facing();ctx.strokeStyle='rgba(255,240,200,.7)';ctx.lineWidth=1;ctx.strokeRect(fx*T-cx+.5,fy*T-cy+.5,T-1,T-1)}}
}
function shadow(x,y){ctx.fillStyle='rgba(0,0,0,.28)';ctx.beginPath();ctx.ellipse(Math.round(x),Math.round(y),5,2,0,0,7);ctx.fill()}
function drawBattle(){const night=isNight(),boss=B.boss;
 const gr=ctx.createLinearGradient(0,0,0,VH);gr.addColorStop(0,boss?'#16302a':night?'#101830':'#6a9a5a');gr.addColorStop(.55,boss?'#2a3a28':night?'#1c2a30':'#4a7a3a');gr.addColorStop(1,'#1a140e');ctx.fillStyle=gr;ctx.fillRect(0,0,VW,VH);
 const r=rng(7);for(let i=0;i<14;i++){const x=r()*VW,y=VH*.18+r()*VH*.2;ctx.drawImage(TILE.T[i%3],Math.round(x-8),Math.round(y))}
 const s=Math.max(3,Math.round(Math.min(VW,VH)/60));const sh=B.shake?Math.round(Math.sin(anim*60)*2):0;
 const ex=Math.round(VW*.68),ey=Math.round(VH*.34),ax=Math.round(VW*.3),ay=Math.round(VH*.52);
 ctx.fillStyle='rgba(0,0,0,.3)';ctx.beginPath();ctx.ellipse(ex,ey+8*s,7*s,2*s,0,0,7);ctx.fill();ctx.beginPath();ctx.ellipse(ax,ay+8*s,7*s,2*s,0,0,7);ctx.fill();
 const fr=Math.floor(anim*3)%2;
 if(!(B.ef>0&&Math.floor(B.ef)%2)&&B.e.hp>0){if(C.species[B.e.id].glow){const g2=ctx.createRadialGradient(ex,ey,2,ex,ey,14*s);g2.addColorStop(0,'rgba(140,255,210,.45)');g2.addColorStop(1,'rgba(0,0,0,0)');ctx.fillStyle=g2;ctx.fillRect(ex-14*s,ey-14*s,28*s,28*s)}ctx.drawImage(cspr(B.e.id,fr),ex-8*s+(B.ef?sh:0),ey-8*s+Math.round(Math.sin(anim*2)*s*.5),16*s,16*s)}
 const a=B.a();if(a&&!(B.af>0&&Math.floor(B.af)%2))ctx.drawImage(flip(cspr(a.id,fr)),ax-8*s+(B.af?sh:0),ay-8*s,16*s,16*s);
}
function draw(){if(!S){drawTitleBg();return}
 if(B)drawBattle();else drawWorld();
 if(fadeA>0){ctx.fillStyle=`rgba(0,0,0,${fadeA})`;ctx.fillRect(0,0,VW,VH)}}
function drawTitleBg(){const rows=C.maps.farm.rows;const ox=(anim*6)%(rows[0].length*T);ctx.fillStyle='#14201a';ctx.fillRect(0,0,VW,VH);for(let y=0;y*T<VH+T;y++)for(let x=0;x*T<VW+T*2;x++){const mx=(x+Math.floor(ox/T))%rows[0].length,my=y%rows.length;const ch=rows[my][mx];const v=TILE[ch]||TILE['.'];ctx.drawImage(v[0],x*T-ox%T,y*T)}}
function loop(n){const dt=Math.min(.05,(n-last)/1000);last=n;update(dt);draw();requestAnimationFrame(loop)}

// ---------- start
let gender='m';
$('gm').onclick=()=>{gender='m';$('gm').classList.add('sel');$('gf').classList.remove('sel');if($('pname').value=='Jagna')$('pname').value='Janek'};
$('gf').onclick=()=>{gender='f';$('gf').classList.add('sel');$('gm').classList.remove('sel');if($('pname').value=='Janek')$('pname').value='Jagna'};
function drawBag(){const hb=$('hotbar');hb.innerHTML='<h3>Narzędzia, nasiona i jedzenie</h3><div class="grid" id="hbt"></div><h3 style="margin-top:8px">Plecak</h3><div class="grid" id="hbb"></div>';
 HOT.forEach((it,i)=>{const b=document.createElement('button');b.className='slot'+(i==S.tool?' on':'');b.style.backgroundImage=`url(${ICONURL[it]})`;b.setAttribute('aria-label',C.items[it].n);b.innerHTML='<span></span>';b.firstChild.textContent=C.items[it].tool?'':(S.inv[it]||0);b.onclick=e=>{e.stopPropagation();S.tool=i;closeBag();hud();toast(C.items[it].n)};$('hbt').appendChild(b)});
 const rest=Object.entries(S.inv).filter(([k,v])=>v>0&&C.items[k]&&!HOT.includes(k));
 if(!rest.length)$('hbb').innerHTML='<small style="opacity:.7">Pusto</small>';
 for(const[k,v]of rest){const b=document.createElement('button');b.className='slot bag';if(ICONURL[k])b.style.backgroundImage=`url(${ICONURL[k]})`;else b.textContent=C.items[k].n.slice(0,2);b.setAttribute('aria-label',C.items[k].n);const sp=document.createElement('span');sp.textContent=v;b.appendChild(sp);
  b.onclick=e=>{e.stopPropagation();const d=C.items[k];toast(d.n+(d.price?` · ${d.price} śr/szt.`:'')+(d.key?' · przedmiot fabularny':''))};$('hbb').appendChild(b)}}
function openBag(){drawBag();$('hotbar').classList.remove('hide')}
function closeBag(){$('hotbar').classList.add('hide')}
$('invbtn').onclick=e=>{e.stopPropagation();if(mode!='play')return;$('hotbar').classList.contains('hide')?openBag():closeBag()};
function showPlay(){$('title').classList.add('hide');for(const id of['hud','quest','invbtn','toolname','abtn','mbtn'])$(id).classList.remove('hide');if(matchMedia('(pointer:coarse)').matches)$('joyhint').classList.remove('hide');mode='play';hud();guardBack()}
$('newg').onclick=async()=>{S=newState(($('pname').value||'Janek').trim().slice(0,14),gender);startQuests();rollDaily();S.journal.push('List od ciotki Wiesławy: '+C.intro.slice(1).map(l=>plain(fmt(l[1]))).join(' '));showPlay();await say(C.intro);hud()};
$('cont').onclick=()=>{S=loadSave();if(!S)return;startQuests();if(!S.jobs)rollDaily();showPlay()};
function boot(d){if(d&&d.S&&d.S.v==1){S=d.S;startQuests();if(!S.jobs)rollDaily();showPlay();return}if(loadSave())$('cont').classList.remove('hide')}
const hot=window.claude?.hot;
hot?.snapshot?.(()=>S&&mode!='battle'?{S}:{});
if(hot?.ready)hot.ready(boot);else boot(hot?.data??{});
$('ver').textContent='Ostoja v'+(VERSION.startsWith('__')?'dev':VERSION);
async function checkUpdate(){
 if(!location.protocol.startsWith('http')){toast('Aktualizacja działa w wersji ze strony gry.');return}
 if(!navigator.onLine){toast('Brak internetu. Połącz się, by sprawdzić aktualizację.');return}
 toast('Sprawdzam aktualizację…');
 let v;try{v=(await (await fetch('version.json?t='+Date.now(),{cache:'no-store'})).json()).version}catch(e){toast('Nie udało się połączyć z serwerem gry.');return}
 if(v===VERSION){toast('Masz najnowszą wersję: '+VERSION);return}
 if(S)save();toast('Pobieram wersję '+v+'…');
 const reg=await navigator.serviceWorker?.getRegistration();
 const reload=()=>location.reload();
 if(reg){navigator.serviceWorker.addEventListener('controllerchange',reload,{once:true});try{await reg.update()}catch(e){}setTimeout(reload,8000)}else reload()}
let installEvt=null;
addEventListener('beforeinstallprompt',e=>{e.preventDefault();installEvt=e;$('inst')?.classList.remove('hide')});
async function install(){if(!installEvt){toast('Na Androidzie: menu przeglądarki → „Zainstaluj aplikację” lub „Dodaj do ekranu głównego”.');return}installEvt.prompt();await installEvt.userChoice;installEvt=null;$('inst')?.classList.add('hide')}
$('inst').onclick=install;
try{if('serviceWorker' in navigator&&location.protocol.startsWith('http'))navigator.serviceWorker.register('sw.js').then(r=>{r.onupdatefound=()=>{const w=r.installing;w&&w.addEventListener('statechange',()=>{if(w.state=='installed'&&navigator.serviceWorker.controller)toast('Nowa wersja gotowa. Uruchom grę ponownie.')})}}).catch(()=>{})}catch(e){}
window.__game={get S(){return S},get mode(){return mode},get C(){return C},doAction,battle,fire,run,startQuests};
requestAnimationFrame(loop);
}
