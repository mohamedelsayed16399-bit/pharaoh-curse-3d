const AR=58;
/* ---------- drawn atlas textures (procedural, offline) ---------- */
function ctex(w,h,fn,rep){const c=document.createElement('canvas');c.width=w;c.height=h;fn(c.getContext('2d'),w,h);
 const t=new THREE.CanvasTexture(c);t.wrapS=t.wrapT=THREE.RepeatWrapping;if(rep)t.repeat.set(rep,rep);t.anisotropy=4;return t}
function glyph(x,cx,cy,s,col,k){x.strokeStyle=col;x.fillStyle=col;x.lineWidth=Math.max(1.4,s*.12);x.beginPath();
 if(k===0){x.ellipse(cx,cy,s*.5,s*.28,0,0,TAU);x.stroke();x.beginPath();x.arc(cx,cy,s*.16,0,TAU);x.fill();
  x.beginPath();x.moveTo(cx-s*.5,cy+s*.15);x.quadraticCurveTo(cx,cy+s*.65,cx+s*.5,cy+s*.15);x.stroke()}
 else if(k===1){x.arc(cx,cy-s*.22,s*.2,0,TAU);x.stroke();x.beginPath();x.moveTo(cx,cy);x.lineTo(cx,cy+s*.55);
  x.moveTo(cx-s*.32,cy+s*.12);x.lineTo(cx+s*.32,cy+s*.12);x.stroke()}
 else if(k===2){x.arc(cx,cy,s*.34,0,TAU);x.stroke();x.beginPath();x.arc(cx,cy,s*.1,0,TAU);x.fill()}
 else if(k===3){for(let i=-1;i<2;i++){x.beginPath();for(let j=0;j<=4;j++)x.lineTo(cx-s*.45+j*s*.22,cy+i*s*.24+((j%2)?-s*.1:s*.1));x.stroke()}}
 else if(k===4){x.moveTo(cx,cy-s*.5);x.quadraticCurveTo(cx+s*.5,cy-s*.1,cx+s*.18,cy+s*.5);
  x.quadraticCurveTo(cx,cy+s*.1,cx-s*.18,cy+s*.5);x.quadraticCurveTo(cx-s*.5,cy-s*.1,cx,cy-s*.5);x.stroke()}
 else{x.moveTo(cx-s*.4,cy+s*.4);x.lineTo(cx,cy-s*.45);x.lineTo(cx+s*.4,cy+s*.4);x.closePath();x.stroke();
  x.beginPath();x.moveTo(cx-s*.18,cy+s*.12);x.lineTo(cx+s*.18,cy+s*.12);x.stroke()}}
const groundTex=ctex(512,512,(x,w,h)=>{
 x.fillStyle='#8a6234';x.fillRect(0,0,w,h);
 const T=128;
 for(let i=0;i<4;i++)for(let j=0;j<4;j++){const px=i*T,py=j*T,v=((i*7+j*13)%5-2)*7;
  x.fillStyle=`rgb(${168+v},${122+v*.7|0},${72+v*.4|0})`;x.fillRect(px+3,py+3,T-6,T-6);
  const gr=x.createLinearGradient(px,py,px+T,py+T);gr.addColorStop(0,'rgba(255,230,170,.16)');gr.addColorStop(1,'rgba(60,35,10,.22)');
  x.fillStyle=gr;x.fillRect(px+3,py+3,T-6,T-6);
  x.strokeStyle='rgba(70,45,18,.85)';x.lineWidth=5;x.strokeRect(px+2,py+2,T-4,T-4);
  x.strokeStyle='rgba(255,220,150,.28)';x.lineWidth=2;x.strokeRect(px+9,py+9,T-18,T-18);
  if((i+j)%2===0)glyph(x,px+T/2,py+T/2,44,'rgba(96,58,20,.5)',(i*4+j)%6);
  x.strokeStyle='rgba(80,50,20,.45)';x.lineWidth=1.6;x.beginPath();let cx=px+14+R()*(T-28),cy=py+8;x.moveTo(cx,cy);
  for(let k=0;k<4;k++){cx+=rr(-16,16);cy+=T/4.5;x.lineTo(cx,cy)}x.stroke()}
 for(let i=0;i<9000;i++){x.fillStyle=`rgba(${R()<.5?'90,58,24':'255,226,160'},${rr(.05,.22)})`;x.fillRect(R()*w,R()*h,rr(1,3),rr(1,3))}
 for(let i=0;i<26;i++){x.fillStyle=`rgba(70,44,16,${rr(.05,.14)})`;x.beginPath();x.ellipse(R()*w,R()*h,rr(14,54),rr(6,18),R()*3,0,TAU);x.fill()}
},16);
const stoneTex=ctex(256,256,(x,w,h)=>{
 x.fillStyle='#a8895c';x.fillRect(0,0,w,h);
 for(let r2=0;r2<4;r2++)for(let c2=0;c2<2;c2++){const px=c2*128+(r2%2)*64-64,py=r2*64,v=((r2*3+c2)%5-2)*8;
  x.fillStyle=`rgb(${172+v},${138+v*.7|0},${92+v*.4|0})`;x.fillRect(px+3,py+3,122,58);
  x.strokeStyle='rgba(72,50,24,.8)';x.lineWidth=4;x.strokeRect(px+2,py+2,124,60)}
 for(let i=0;i<8;i++)glyph(x,32+(i%4)*64,42+((i/4)|0)*128,30,'rgba(90,56,20,.55)',i%6);
 for(let i=0;i<2600;i++){x.fillStyle=`rgba(${R()<.5?'80,55,25':'240,214,160'},${rr(.06,.2)})`;x.fillRect(R()*w,R()*h,2,2)}
});
const glyphBandTex=ctex(256,256,(x,w,h)=>{
 x.fillStyle='#9c7c4c';x.fillRect(0,0,w,h);
 x.fillStyle='#7c5c30';x.fillRect(0,0,w,26);x.fillRect(0,h-26,w,26);
 x.fillStyle='#e6b43a';x.fillRect(0,26,w,6);x.fillRect(0,h-32,w,6);
 for(let i=0;i<4;i++){x.strokeStyle='rgba(70,45,18,.6)';x.lineWidth=3;x.strokeRect(10+i*62,44,52,h-88);
  for(let j=0;j<3;j++)glyph(x,36+i*62,86+j*52,30,'rgba(66,40,14,.75)',(i+j*2)%6)}
 for(let i=0;i<1800;i++){x.fillStyle=`rgba(${R()<.5?'70,45,18':'245,220,165'},${rr(.05,.18)})`;x.fillRect(R()*w,R()*h,2,2)}
});
const ground=new THREE.Mesh(new THREE.CircleGeometry(110,64),new THREE.MeshLambertMaterial({map:groundTex}));
ground.receiveShadow=true;ground.rotation.x=-Math.PI/2;scene.add(ground);
/* ritual ring with glyphs */
{const c=document.createElement('canvas');c.width=c.height=1024;const x=c.getContext('2d');
 x.strokeStyle='rgba(255,205,95,.75)';x.lineWidth=7;x.beginPath();x.arc(512,512,496,0,TAU);x.stroke();
 x.lineWidth=3;x.beginPath();x.arc(512,512,452,0,TAU);x.stroke();x.beginPath();x.arc(512,512,150,0,TAU);x.stroke();
 for(let i=0;i<36;i++){const a=i/36*TAU;x.save();x.translate(512+Math.cos(a)*474,512+Math.sin(a)*474);x.rotate(a+Math.PI/2);
  glyph(x,0,0,26,'rgba(255,210,110,.8)',i%6);x.restore()}
 x.strokeStyle='rgba(255,205,95,.5)';x.lineWidth=4;
 for(let i=0;i<8;i++){const a=i/8*TAU;x.beginPath();x.moveTo(512+Math.cos(a)*150,512+Math.sin(a)*150);
  x.lineTo(512+Math.cos(a)*452,512+Math.sin(a)*452);x.stroke()}
 const m=new THREE.Mesh(new THREE.PlaneGeometry(AR*2.06,AR*2.06),
  new THREE.MeshBasicMaterial({map:new THREE.CanvasTexture(c),transparent:true,depthWrite:false}));
 m.rotation.x=-Math.PI/2;m.position.y=.03;scene.add(m)}
/* gradient night sky dome */
{const skyTex=ctex(64,256,(x,w,h)=>{const g=x.createLinearGradient(0,0,0,h);
  g.addColorStop(0,'#120826');g.addColorStop(.45,'#2c1544');g.addColorStop(.72,'#5c2a3c');g.addColorStop(.88,'#a85a2c');g.addColorStop(1,'#3a2010');
  x.fillStyle=g;x.fillRect(0,0,w,h)});
 const dome=new THREE.Mesh(new THREE.SphereGeometry(240,24,14),
  new THREE.MeshBasicMaterial({map:skyTex,side:THREE.BackSide,fog:false}));
 dome.position.y=-8;scene.add(dome)}
const stone=new THREE.MeshLambertMaterial({map:stoneTex});
const glyphStone=new THREE.MeshLambertMaterial({map:glyphBandTex});
const gold=new THREE.MeshLambertMaterial({color:0xe6b43a,emissive:0x5a3a00});
const torches=[];
/* ring of carved pillars, some broken */
for(let i=0;i<26;i++){const a=i/26*TAU,r=AR+rr(1.5,3.5);const g=new THREE.Group();
 const broken=i%5===3,h=broken?rr(2.6,4):rr(7.5,12.5);
 const base=new THREE.Mesh(new THREE.BoxGeometry(3,.9,3),stone);base.position.y=.45;g.add(base);
 const p=new THREE.Mesh(new THREE.CylinderGeometry(1.05,1.35,h,10),glyphStone);p.position.y=h/2+.9;g.add(p);
 const collar=new THREE.Mesh(new THREE.TorusGeometry(1.18,.17,6,16),gold);
 collar.rotation.x=Math.PI/2;collar.position.y=h*.55+.9;g.add(collar);
 if(!broken){const cap=new THREE.Mesh(new THREE.CylinderGeometry(1.75,1.1,1.1,10),stone);cap.position.y=h+1.45;g.add(cap);
  const slab=new THREE.Mesh(new THREE.BoxGeometry(3.4,.7,3.4),gold);slab.position.y=h+2.3;g.add(slab)}
 else{const chunk=new THREE.Mesh(new THREE.CylinderGeometry(1,1,2.4,9),glyphStone);
  chunk.rotation.z=Math.PI/2.15;chunk.rotation.y=R()*3;chunk.position.set(rr(-2.4,2.4),1,rr(-1,2.6));g.add(chunk)}
 g.position.set(Math.cos(a)*r,0,Math.sin(a)*r);g.rotation.y=-a;scene.add(g)}
/* braziers with layered flames */
for(let i=0;i<10;i++){const a=i/10*TAU+.31,r=AR-3.5;const g=new THREE.Group();
 const b=new THREE.Mesh(new THREE.CylinderGeometry(.34,.62,2.7,8),glyphStone);b.position.y=1.35;g.add(b);
 const bowl=new THREE.Mesh(new THREE.CylinderGeometry(1.05,.5,.55,10),gold);bowl.position.y=2.95;g.add(bowl);
 const f=new THREE.Mesh(new THREE.ConeGeometry(.72,2,8),new THREE.MeshBasicMaterial({color:0xff8a2a,transparent:true,opacity:.9}));
 f.position.y=4.15;g.add(f);
 const f2=new THREE.Mesh(new THREE.ConeGeometry(.4,1.4,8),new THREE.MeshBasicMaterial({color:0xffd24a}));
 f2.position.y=4;g.add(f2);g.userData.flame2=f2;
 const glow=new THREE.Mesh(new THREE.SphereGeometry(1.7,10,8),
  new THREE.MeshBasicMaterial({color:0xff9a30,transparent:true,opacity:.13,depthWrite:false}));
 glow.position.y=4.1;g.add(glow);
 g.position.set(Math.cos(a)*r,0,Math.sin(a)*r);scene.add(g);torches.push(f)}
/* pyramids + sphinx silhouettes on horizon */
for(let i=0;i<5;i++){const a=i/5*TAU+.75,r=AR+34+rr(0,16);
 const p=new THREE.Mesh(new THREE.ConeGeometry(rr(19,30),rr(22,34),4),
  new THREE.MeshLambertMaterial({map:stoneTex,color:0x9a7a68}));
 p.position.set(Math.cos(a)*r,10,Math.sin(a)*r);p.rotation.y=Math.PI/4;scene.add(p)}
for(const sd of[-1,1]){const g=new THREE.Group();
 const body=new THREE.Mesh(new THREE.SphereGeometry(1,12,9),stone);body.scale.set(2.6,1.7,5.2);body.position.y=1.9;g.add(body);
 const head=new THREE.Mesh(new THREE.SphereGeometry(1,12,10),glyphStone);head.scale.set(1.5,1.8,1.5);head.position.set(0,4.6,4.4);g.add(head);
 const nem=new THREE.Mesh(new THREE.ConeGeometry(2,2.6,4),gold);nem.position.set(0,6.2,4.2);nem.rotation.y=Math.PI/4;g.add(nem);
 for(const sx of[-1,1]){const paw=new THREE.Mesh(new THREE.BoxGeometry(1.1,1.1,4.6),stone);
  paw.position.set(sx*1.7,.55,4.6);g.add(paw)}
 g.position.set(sd*(AR+13),0,-AR*.42);g.rotation.y=sd*.5;scene.add(g)}
/* sarcophagi, statues, pots, treasure just outside the ring + low rubble inside */
function sarcophagus(x,z,ry){const g=new THREE.Group();
 const box=new THREE.Mesh(new THREE.BoxGeometry(1.7,1,3.4),glyphStone);box.position.y=.55;g.add(box);
 const lid=new THREE.Mesh(new THREE.CylinderGeometry(.85,.85,3.2,10,1,false,0,Math.PI),gold);
 lid.rotation.z=Math.PI/2;lid.rotation.y=Math.PI/2;lid.position.y=1.05;lid.scale.set(1,1,.75);g.add(lid);
 const face=new THREE.Mesh(new THREE.SphereGeometry(.5,10,8),gold);face.scale.set(.85,1,.6);face.position.set(0,1.35,1.45);g.add(face);
 g.position.set(x,0,z);g.rotation.y=ry;scene.add(g);return g}
for(let i=0;i<7;i++){const a=i/7*TAU+.5,r=AR+rr(5,8);
 sarcophagus(Math.cos(a)*r,Math.sin(a)*r,-a+rr(-.4,.4))}
for(let i=0;i<8;i++){const a=i/8*TAU+.9,r=AR+rr(6,10);const g=new THREE.Group();
 const plinth=new THREE.Mesh(new THREE.BoxGeometry(1.8,1,1.8),stone);plinth.position.y=.5;g.add(plinth);
 const body=new THREE.Mesh(new THREE.CylinderGeometry(.55,.95,2.6,8),glyphStone);body.position.y=2.3;g.add(body);
 const head=new THREE.Mesh(new THREE.SphereGeometry(.55,10,8),stone);head.position.y=4;g.add(head);
 const ears=new THREE.Mesh(new THREE.ConeGeometry(.5,1.3,4),stone);ears.position.y=4.85;ears.rotation.y=Math.PI/4;g.add(ears);
 g.position.set(Math.cos(a)*r,0,Math.sin(a)*r);g.rotation.y=-a+Math.PI/2;scene.add(g)}
for(let i=0;i<16;i++){const a=R()*TAU,r=AR+rr(3.5,9);const g=new THREE.Group();
 const pot=new THREE.Mesh(new THREE.SphereGeometry(rr(.5,.85),10,8),
  new THREE.MeshLambertMaterial({color:[0x9a5a30,0x7a4a6a,0x2a6a7a][i%3]}));
 pot.scale.y=1.25;pot.position.y=.62;g.add(pot);
 const rim=new THREE.Mesh(new THREE.TorusGeometry(.34,.1,6,12),gold);
 rim.rotation.x=Math.PI/2;rim.position.y=1.32;g.add(rim);
 if(i%3===0){const coins=new THREE.Mesh(new THREE.ConeGeometry(.85,.5,10),gold);coins.position.set(1.1,.24,.4);g.add(coins)}
 g.position.set(Math.cos(a)*r,0,Math.sin(a)*r);scene.add(g)}
for(let i=0;i<42;i++){const a=R()*TAU,r=8+Math.sqrt(R())*(AR-13);
 const m=new THREE.Mesh(new THREE.DodecahedronGeometry(rr(.22,.62)),stone);
 m.position.set(Math.cos(a)*r,.16,Math.sin(a)*r);m.rotation.set(R()*3,R()*3,0);m.scale.y=.6;scene.add(m)}
for(let i=0;i<12;i++){const a=R()*TAU,r=rr(14,AR-8);const g=new THREE.Group();
 const seg=new THREE.Mesh(new THREE.CylinderGeometry(.55,.55,rr(1.6,3),9),glyphStone);
 seg.rotation.z=Math.PI/2;seg.rotation.y=R()*3;seg.position.y=.52;g.add(seg);
 g.position.set(Math.cos(a)*r,0,Math.sin(a)*r);scene.add(g)}
