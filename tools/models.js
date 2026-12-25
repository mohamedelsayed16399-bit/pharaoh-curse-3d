/* ---------- articulated models with drawn atlas ---------- */
const GEO={sph:new THREE.SphereGeometry(1,14,11),cone:new THREE.ConeGeometry(1,1,9),cyl:new THREE.CylinderGeometry(1,1,1,10),
 box:new THREE.BoxGeometry(1,1,1),oct:new THREE.OctahedronGeometry(1),ring:new THREE.RingGeometry(.92,1,40),
 disc:new THREE.CircleGeometry(1,28),tor:new THREE.TorusGeometry(1,.16,7,18)};
const flashMat=new THREE.MeshBasicMaterial({color:0xffffff});
const MC={};const mat=(c,e)=>{const k=c+'_'+(e||0);return MC[k]||(MC[k]=new THREE.MeshLambertMaterial({color:c,emissive:e||0}))};
const shadowMat=new THREE.MeshBasicMaterial({color:0,transparent:true,opacity:.38,depthWrite:false});
function part(g,geo,m,sx,sy,sz,x,y,z,rx){const o=new THREE.Mesh(geo,m);o.scale.set(sx,sy,sz);o.position.set(x,y,z);
 if(rx)o.rotation.x=rx;o.userData.base=m;g.add(o);return o}
function shadow(g,r){const s=new THREE.Mesh(GEO.disc,shadowMat);s.rotation.x=-Math.PI/2;s.scale.set(r,r,r);s.position.y=.04;g.add(s)}
function pivot(parent,x,y,z){const g=new THREE.Group();g.position.set(x,y,z);parent.add(g);return g}
/* atlas materials */
function atlasMat(tex,em){return new THREE.MeshLambertMaterial({map:tex,emissive:em||0x000000})}
const bandageTex=ctex(256,256,(x,w,h)=>{x.fillStyle='#e3d0a2';x.fillRect(0,0,w,h);
 for(let y=0;y<h;y+=26){x.fillStyle=(y/26)%2?'#d8c28e':'#ecdcb2';x.fillRect(0,y,w,24);
  x.fillStyle='rgba(120,92,48,.75)';x.fillRect(0,y+23,w,3);
  x.fillStyle='rgba(255,246,214,.5)';x.fillRect(0,y,w,4)}
 for(let i=0;i<30;i++){x.fillStyle=`rgba(122,92,44,${rr(.08,.26)})`;x.beginPath();
  x.ellipse(R()*w,R()*h,rr(8,34),rr(4,12),rr(-.4,.4),0,TAU);x.fill()}
 for(let i=0;i<1600;i++){x.fillStyle=`rgba(110,84,40,${rr(.05,.2)})`;x.fillRect(R()*w,R()*h,2,2)}});
const nemesTex=ctex(256,256,(x,w,h)=>{for(let y=0,i=0;y<h;y+=24,i++){
  x.fillStyle=i%2?'#1c4a9e':'#e6b43a';x.fillRect(0,y,w,24);
  x.fillStyle='rgba(0,0,0,.22)';x.fillRect(0,y+20,w,4)}});
function robeTexFn(base,trim,gly){return ctex(256,256,(x,w,h)=>{x.fillStyle=base;x.fillRect(0,0,w,h);
 const g=x.createLinearGradient(0,0,w,0);g.addColorStop(0,'rgba(0,0,0,.34)');g.addColorStop(.5,'rgba(255,255,255,.10)');g.addColorStop(1,'rgba(0,0,0,.34)');
 x.fillStyle=g;x.fillRect(0,0,w,h);
 x.fillStyle=trim;x.fillRect(w/2-26,0,52,h);x.fillStyle='rgba(0,0,0,.25)';x.fillRect(w/2-26,0,5,h);x.fillRect(w/2+21,0,5,h);
 for(let j=0;j<5;j++)glyph(x,w/2,32+j*50,30,gly,j%6);
 x.fillStyle=trim;x.fillRect(0,h-22,w,22);
 for(let i=0;i<900;i++){x.fillStyle=`rgba(0,0,0,${rr(.04,.14)})`;x.fillRect(R()*w,R()*h,2,2)}})}
const skinTex=ctex(128,128,(x,w,h)=>{x.fillStyle='#c98a54';x.fillRect(0,0,w,h);
 for(let i=0;i<700;i++){x.fillStyle=`rgba(${R()<.5?'140,84,40':'240,190,130'},${rr(.06,.18)})`;x.fillRect(R()*w,R()*h,2,2)}});
const darkFurTex=ctex(128,128,(x,w,h)=>{x.fillStyle='#241830';x.fillRect(0,0,w,h);
 for(let i=0;i<260;i++){x.strokeStyle=`rgba(${R()<.4?'96,70,140':'8,4,18'},${rr(.2,.5)})`;x.lineWidth=1.6;
  const px=R()*w,py=R()*h;x.beginPath();x.moveTo(px,py);x.lineTo(px+rr(-4,4),py+rr(8,20));x.stroke()}});
const scaleTex=ctex(256,256,(x,w,h)=>{x.fillStyle='#2e6a34';x.fillRect(0,0,w,h);
 for(let r2=0;r2<8;r2++)for(let c2=0;c2<8;c2++){const px=c2*32+(r2%2)*16,py=r2*32;
  x.fillStyle=(r2+c2)%2?'#3a7f40':'#2a5f2e';x.beginPath();x.arc(px,py+16,17,0,Math.PI);x.fill();
  x.strokeStyle='rgba(10,36,14,.8)';x.lineWidth=2.4;x.beginPath();x.arc(px,py+16,17,0,Math.PI);x.stroke();
  x.fillStyle='rgba(190,255,170,.20)';x.beginPath();x.arc(px-5,py+9,6,0,TAU);x.fill()}});
const shellTex=ctex(256,256,(x,w,h)=>{const g=x.createRadialGradient(128,90,10,128,128,170);
 g.addColorStop(0,'#3fd8c0');g.addColorStop(.55,'#128a76');g.addColorStop(1,'#063a30');x.fillStyle=g;x.fillRect(0,0,w,h);
 x.strokeStyle='rgba(4,40,34,.75)';x.lineWidth=5;
 for(let i=-3;i<4;i++){x.beginPath();x.moveTo(128+i*8,8);x.quadraticCurveTo(128+i*42,128,128+i*30,248);x.stroke()}
 x.strokeStyle='rgba(255,210,74,.85)';x.lineWidth=4;x.beginPath();x.moveTo(128,4);x.lineTo(128,252);x.stroke();
 for(let i=0;i<400;i++){x.fillStyle=`rgba(180,255,240,${rr(.08,.3)})`;x.fillRect(R()*w,R()*h,2,2)}});
const golemTex=ctex(256,256,(x,w,h)=>{x.fillStyle='#8a7a5c';x.fillRect(0,0,w,h);
 for(let i=0;i<2400;i++){x.fillStyle=`rgba(${R()<.5?'70,58,38':'205,188,148'},${rr(.08,.24)})`;x.fillRect(R()*w,R()*h,3,3)}
 x.strokeStyle='rgba(255,122,26,.95)';x.lineWidth=4;x.shadowColor='#ff7a1a';x.shadowBlur=9;
 for(let i=0;i<7;i++){x.beginPath();let px=R()*w,py=R()*h;x.moveTo(px,py);
  for(let k=0;k<4;k++){px+=rr(-46,46);py+=rr(10,52);x.lineTo(px,py)}x.stroke()}
 x.shadowBlur=0;for(let i=0;i<5;i++)glyph(x,36+i*48,220,26,'rgba(60,46,26,.6)',i%6)});
const M={
 bandage:atlasMat(bandageTex),nemes:atlasMat(nemesTex),skin:atlasMat(skinTex),
 priestRobe:atlasMat(robeTexFn('#5a1e8e','#e6b43a','rgba(58,26,4,.9)')),
 bossRobe:atlasMat(robeTexFn('#1a1030','#e6b43a','rgba(255,210,74,.95)'),0x140a2c),
 playerSkirt:atlasMat(robeTexFn('#e8e0cc','#1c4a9e','rgba(20,44,96,.9)')),
 fur:atlasMat(darkFurTex),scales:atlasMat(scaleTex),shell:atlasMat(shellTex),
 golem:atlasMat(golemTex,0x38160a),stone:glyphStone,gold,
 eyeRed:new THREE.MeshBasicMaterial({color:0xff3020}),eyeGold:new THREE.MeshBasicMaterial({color:0xffcc33}),
 wraith:new THREE.MeshBasicMaterial({color:0x9fd4ff,transparent:true,opacity:.62}),
 wraithSoft:new THREE.MeshBasicMaterial({color:0xccf0ff,transparent:true,opacity:.3})};
function facePlane(parent,y,z,s,eyeCol,browCol){const c=document.createElement('canvas');c.width=c.height=128;
 const x=c.getContext('2d');x.clearRect(0,0,128,128);
 x.fillStyle='#fff';x.beginPath();x.ellipse(42,52,15,9,0,0,TAU);x.ellipse(86,52,15,9,0,0,TAU);x.fill();
 x.fillStyle=eyeCol;x.beginPath();x.arc(42,52,6,0,TAU);x.arc(86,52,6,0,TAU);x.fill();
 x.strokeStyle=browCol;x.lineWidth=7;x.lineCap='round';
 x.beginPath();x.moveTo(24,34);x.quadraticCurveTo(42,26,60,34);x.stroke();
 x.beginPath();x.moveTo(68,34);x.quadraticCurveTo(86,26,104,34);x.stroke();
 x.strokeStyle='rgba(70,34,16,.9)';x.lineWidth=5;
 x.beginPath();x.moveTo(48,92);x.quadraticCurveTo(64,99,80,92);x.stroke();
 const m=new THREE.Mesh(new THREE.PlaneGeometry(s,s),
  new THREE.MeshBasicMaterial({map:new THREE.CanvasTexture(c),transparent:true}));
 m.position.set(0,y,z);m.userData.detail=true;parent.add(m);return m}
/* humanoid rig: torso/head/arms(upper+fore)/legs(thigh+shin), pivots at joints */
function humanoid(o){const g=new THREE.Group();shadow(g,o.shadowR||.9);
 const s=o.s||1,bulk=o.bulk||1,body=pivot(g,0,0,0);
 const hips=pivot(body,0,.98*s,0);
 part(hips,GEO.sph,o.legMat,.34*bulk*s,.26*s,.28*s,0,0,0);
 if(o.skirt){const sk=part(hips,new THREE.CylinderGeometry(.4*bulk*s,.66*bulk*s,.95*s,12,1,true),o.skirt,1,1,1,0,-.32*s,0);
  sk.material.side=THREE.DoubleSide}
 const torso=pivot(hips,0,.08*s,0);
 part(torso,GEO.sph,o.torsoMat,.46*bulk*s,.55*s,.34*bulk*s,0,.42*s,0);
 part(torso,GEO.sph,o.torsoMat,.4*bulk*s,.34*s,.3*bulk*s,0,.12*s,0);
 if(o.collar!==false){const col=part(torso,GEO.tor,M.gold,.34*bulk*s,.34*s,.34*bulk*s,0,.82*s,0);col.rotation.x=Math.PI/2.25}
 if(o.sash)part(torso,GEO.box,o.sash,.16*s,.95*s,.06*s,0,.42*s,.34*bulk*s).rotation.z=.6;
 const head=pivot(torso,0,.98*s,0);
 part(head,GEO.sph,o.headMat,.34*s,.38*s,.34*s,0,.24*s,0);
 if(o.face!==false)facePlane(head,.26*s,.325*s,.56*s,o.eyeCol||'#201408',o.browCol||'#2a1808');
 if(o.headdress==='nemes'){
  part(head,GEO.sph,M.nemes,.42*s,.4*s,.42*s,0,.38*s,-.05*s);
  for(const sd of[-1,1]){const flap=part(head,GEO.box,M.nemes,.13*s,.72*s,.44*s,sd*.4*s,.02*s,-.02*s);
   flap.rotation.z=sd*.1;flap.userData.detail=true}
  part(head,GEO.cone,M.gold,.09*s,.3*s,.09*s,0,.66*s,.3*s).userData.detail=true;
  const band=part(head,GEO.tor,M.gold,.37*s,.37*s,.37*s,0,.44*s,0);band.rotation.x=Math.PI/2.1}
 else if(o.headdress==='hood'){
  part(head,GEO.cone,o.hoodMat||o.torsoMat,.5*s,1.05*s,.5*s,0,.62*s,-.08*s);
  const brim=part(head,GEO.tor,M.gold,.4*s,.4*s,.4*s,0,.34*s,0);brim.rotation.x=Math.PI/2.15}
 else if(o.headdress==='crown'){
  for(let i=0;i<5;i++)part(head,GEO.cone,M.gold,.09*s,.55*s,.09*s,(-.32+i*.16)*s,.78*s,0).userData.detail=true;
  const band=part(head,GEO.tor,M.gold,.38*s,.38*s,.38*s,0,.5*s,0);band.rotation.x=Math.PI/2.1}
 else if(o.headdress==='jackal'){
  part(head,GEO.sph,M.fur,.36*s,.38*s,.4*s,0,.26*s,.02*s);
  const snout=part(head,GEO.box,M.fur,.3*s,.26*s,.72*s,0,.14*s,.5*s);snout.rotation.x=.06;
  part(head,GEO.sph,mat(0x0a0612),.13*s,.1*s,.13*s,0,.2*s,.88*s);
  for(let i=0;i<4;i++)part(head,GEO.cone,mat(0xf4ecd8),.045*s,.16*s,.045*s,(-.1+(i%2)*.2)*s,.0,.62*s+((i/2)|0)*.18*s)
   .rotation.x=Math.PI;
  for(const sd of[-1,1]){const ear=part(head,GEO.cone,M.fur,.15*s,.95*s,.2*s,sd*.22*s,.92*s,-.04*s);
   ear.rotation.z=-sd*.13;part(head,GEO.sph,M.eyeRed,.07*s,.07*s,.07*s,sd*.17*s,.36*s,.34*s)}}
 function arm(sd){const sh=pivot(torso,sd*.5*bulk*s,.72*s,0);
  part(sh,GEO.sph,o.armMat,.17*bulk*s,.34*s,.17*bulk*s,sd*.04*s,-.3*s,0);
  part(sh,GEO.sph,M.gold,.2*bulk*s,.13*s,.2*bulk*s,sd*.02*s,-.06*s,0).userData.detail=true;
  const el=pivot(sh,sd*.07*s,-.58*s,0);
  part(el,GEO.sph,o.armMat,.14*bulk*s,.32*s,.14*bulk*s,0,-.26*s,0);
  part(el,GEO.sph,o.handMat||o.armMat,.15*s,.17*s,.15*s,0,-.56*s,.02*s).userData.detail=true;
  return{sh,el}}
 function leg(sd){const hip=pivot(hips,sd*.22*bulk*s,-.06*s,0);
  part(hip,GEO.sph,o.legMat,.19*bulk*s,.36*s,.19*bulk*s,0,-.32*s,0);
  const knee=pivot(hip,0,-.62*s,0);
  part(knee,GEO.sph,o.legMat,.15*bulk*s,.34*s,.15*bulk*s,0,-.3*s,0);
  part(knee,GEO.box,o.footMat||o.legMat,.17*s,.1*s,.36*s,0,-.6*s,.09*s).userData.detail=true;
  return{hip,knee}}
 const rig={body,hips,torso,head,armL:arm(-1),armR:arm(1),legL:leg(-1),legR:leg(1),s,style:o.style||'walk'};
 if(o.staff){const st=pivot(rig.armR.el,0,-.56*s,.06*s);
  part(st,GEO.cyl,mat(0x5a3410),.045*s,2.5*s,.045*s,0,.35*s,0);
  part(st,GEO.oct,o.staffOrb||M.gold,.2*s,.3*s,.2*s,0,1.75*s,0);
  const ring=part(st,GEO.tor,M.gold,.24*s,.24*s,.24*s,0,1.72*s,0);ring.userData.detail=true;
  rig.staff=st}
 if(o.wings){rig.wings=[];
  for(const sd of[-1,1]){const w=pivot(torso,sd*.42*s,.78*s,-.26*s);
   for(let i=0;i<3;i++){const f=part(w,GEO.cone,o.wingMat||M.fur,.2*s,(1.9-i*.42)*s,.07*s,
     sd*(.55+i*.42)*s,(-.35-i*.3)*s,-.05*s);f.rotation.z=sd*(1.85-i*.28)}
   rig.wings.push(w)}}
 g.userData.rig=rig;return g}
function quad(o){const g=new THREE.Group();shadow(g,o.shadowR||.95);
 const s=o.s||1,body=pivot(g,0,.88*s,0);
 part(body,GEO.sph,o.bodyMat,.44*s,.46*s,.86*s,0,0,0);
 part(body,GEO.sph,o.bodyMat,.4*s,.42*s,.42*s,0,.06*s,.68*s);
 const head=pivot(body,0,.3*s,.92*s);
 part(head,GEO.sph,o.bodyMat,.32*s,.34*s,.38*s,0,.08*s,.1*s);
 const snout=part(head,GEO.box,o.bodyMat,.3*s,.26*s,.62*s,0,-.02*s,.48*s);snout.rotation.x=.05;
 part(head,GEO.sph,mat(0x0a0612),.12*s,.09*s,.12*s,0,.04*s,.8*s);
 for(const sd of[-1,1]){const ear=part(head,GEO.cone,o.bodyMat,.13*s,.72*s,.17*s,sd*.19*s,.62*s,-.02*s);
  ear.rotation.z=-sd*.14;part(head,GEO.sph,o.eyeMat||M.eyeGold,.065*s,.065*s,.065*s,sd*.17*s,.18*s,.4*s);
  part(head,GEO.cone,mat(0xf4ecd8),.04*s,.15*s,.04*s,sd*.1*s,-.2*s,.66*s).rotation.x=Math.PI}
 const collar=part(body,GEO.tor,M.gold,.42*s,.42*s,.42*s,0,.22*s,.72*s);collar.rotation.x=Math.PI/2.4;
 const legs=[];
 for(const sx of[-1,1])for(const sz of[-1,1]){const hip=pivot(body,sx*.3*s,-.3*s,sz*.55*s);
  part(hip,GEO.sph,o.bodyMat,.15*s,.36*s,.17*s,0,-.3*s,0);
  const knee=pivot(hip,0,-.56*s,0);
  part(knee,GEO.sph,o.bodyMat,.11*s,.3*s,.11*s,0,-.24*s,0);
  part(knee,GEO.box,o.bodyMat,.15*s,.09*s,.3*s,0,-.46*s,.07*s).userData.detail=true;
  legs.push({hip,knee,front:sz>0,side:sx})}
 const tail=pivot(body,0,.24*s,-.86*s);
 part(tail,GEO.cone,o.bodyMat,.13*s,.95*s,.13*s,0,-.2*s,-.34*s).rotation.x=-2.2;
 g.userData.rig={body,head,legs,tail,s,style:o.style||'quad'};return g}
/* walk/run/shamble/cast/lumber/hover/trot/scuttle animation */
function animRig(g,t,spd){const r=g.userData.rig;if(!r)return;
 const ph=t*(r.freq||7)+(g.userData.ph||0),sw=Math.sin(ph),cw=Math.cos(ph),amp=r.amp===undefined?.75:r.amp;
 if(r.style==='quad'||r.style==='croc'){const a=r.style==='croc'?.4:.85;
  for(const l of r.legs){const p=ph+((l.front===(l.side>0))?0:Math.PI);
   l.hip.rotation.x=Math.sin(p)*a;l.knee.rotation.x=Math.max(0,-Math.cos(p))*.8}
  r.body.position.y=(r.style==='croc'?.52:.88)*r.s+Math.abs(Math.sin(ph))*.07*r.s;
  r.body.rotation.z=Math.sin(ph)*.05;r.head.rotation.x=Math.sin(ph*2)*.06;
  if(r.tail)r.tail.rotation.y=Math.sin(ph*.7)*.45;return}
 if(r.style==='scarab'){for(let i=0;i<r.legs.length;i++){const l=r.legs[i];
   l.rotation.y=Math.sin(ph*1.7+(i%3)*2.1+(i>2?Math.PI:0))*.55}
  r.body.position.y=Math.abs(Math.sin(ph*1.7))*.05;
  if(r.wingL){r.wingL.rotation.z=.32+Math.sin(ph*3.4)*.14;r.wingR.rotation.z=-.32-Math.sin(ph*3.4)*.14}
  return}
 if(r.style==='falcon'){const f=Math.sin(t*9+(g.userData.ph||0));
  if(r.wingL){r.wingL.rotation.z=f*.75;r.wingR.rotation.z=-f*.75}return}
 /* humanoid styles */
 const run=r.style==='run',sham=r.style==='shamble',cast=r.style==='cast',
       lumber=r.style==='lumber',hover=r.style==='hover',boss=r.style==='boss';
 const legAmp=hover?0:(lumber?.42:boss?.5:sham?.34:run?.95:.7)*amp;
 r.legL.hip.rotation.x=sw*legAmp;r.legR.hip.rotation.x=-sw*legAmp;
 r.legL.knee.rotation.x=Math.max(0,-cw)*(run?1.15:.75)*amp;
 r.legR.knee.rotation.x=Math.max(0,cw)*(run?1.15:.75)*amp;
 if(hover){r.legL.hip.rotation.x=.25+Math.sin(ph*.6)*.14;r.legR.hip.rotation.x=.1+Math.cos(ph*.6)*.14;
  r.legL.knee.rotation.x=.5;r.legR.knee.rotation.x=.35}
 const armAmp=(lumber?.5:boss?.34:run?.85:.6)*amp;
 if(sham||hover){const reach=hover?-1.25:-1.42;
  r.armL.sh.rotation.x=reach+Math.sin(ph*.8)*.16;r.armR.sh.rotation.x=reach+Math.cos(ph*.8)*.16;
  r.armL.sh.rotation.z=.28;r.armR.sh.rotation.z=-.28;
  r.armL.el.rotation.x=-.18+Math.sin(ph)*.12;r.armR.el.rotation.x=-.18+Math.cos(ph)*.12}
 else if(cast){r.armR.sh.rotation.x=-.85+Math.sin(ph*.55)*.34;r.armR.el.rotation.x=-.35;
  r.armL.sh.rotation.x=sw*armAmp*.7;r.armL.el.rotation.x=-.5-Math.max(0,cw)*.4}
 else{r.armL.sh.rotation.x=-sw*armAmp;r.armR.sh.rotation.x=sw*armAmp;
  r.armL.el.rotation.x=-.45-Math.max(0,-cw)*.55;r.armR.el.rotation.x=-.45-Math.max(0,cw)*.55;
  r.armL.sh.rotation.z=.1;r.armR.sh.rotation.z=-.1}
 if(r.staff&&run){r.armR.sh.rotation.x=-.35+sw*.25;r.armR.el.rotation.x=-.7}
 r.torso.rotation.x=(sham?.3:lumber?.16:boss?.1:run?.17:.07)+Math.sin(ph*2)*.03;
 r.torso.rotation.y=sw*(sham?.14:.11);
 r.head.rotation.z=sham?Math.sin(ph*.5)*.17:Math.sin(ph)*.035;
 r.head.rotation.x=sham?.22:0;
 r.body.position.y=Math.abs(cw)*(run?.13:lumber?.05:.07)*r.s+(hover?.34+Math.sin(t*2.4)*.13:0);
 r.body.rotation.z=sham?Math.sin(ph)*.09:Math.sin(ph)*.03;
 if(r.wings){const f=Math.sin(t*2.1+(g.userData.ph||0))*.24;
  r.wings[0].rotation.z=.25+f;r.wings[1].rotation.z=-.25-f}}
function mkPlayer(){const g=humanoid({s:1.04,style:'run',torsoMat:M.skin,armMat:M.skin,headMat:M.skin,
  legMat:M.skin,skirt:M.playerSkirt,headdress:'nemes',staff:true,
  staffOrb:new THREE.MeshBasicMaterial({color:0x7de0ff}),sash:M.nemes,shadowR:.95});
 g.userData.rig.freq=10.5;
 const aura=new THREE.Mesh(GEO.ring,new THREE.MeshBasicMaterial({color:0x66ccff,transparent:true,opacity:.5,side:2,depthWrite:false}));
 aura.rotation.x=-Math.PI/2;aura.position.y=.1;aura.scale.setScalar(1.15);g.add(aura);g.userData.aura=aura;
 const orb=part(g,GEO.sph,new THREE.MeshBasicMaterial({color:0x7de0ff}),.19,.19,.19,.8,2.55,.2);
 g.userData.orb=orb;return g}
const ET={
 scarab:{hp:9,sp:5.6,dmg:5,r:.55,xp:1,mk(){const g=new THREE.Group();shadow(g,.62);
  const body=pivot(g,0,.4,0);
  part(body,GEO.sph,M.shell,.56,.36,.72,0,0,0);
  const wingL=pivot(body,-.08,.22,-.42),wingR=pivot(body,.08,.22,-.42);
  part(wingL,GEO.sph,M.shell,.3,.09,.62,-.24,0,.3);part(wingR,GEO.sph,M.shell,.3,.09,.62,.24,0,.3);
  part(body,GEO.sph,mat(0x0a3a30,0x063a30),.27,.22,.27,0,-.04,.66);
  part(body,GEO.cone,M.gold,.07,.42,.07,0,.2,.82).rotation.x=1.15;
  part(body,GEO.sph,M.eyeRed,.06,.06,.06,.12,.06,.86);part(body,GEO.sph,M.eyeRed,.06,.06,.06,-.12,.06,.86);
  const disc=part(body,GEO.sph,new THREE.MeshBasicMaterial({color:0xffd24a}),.2,.2,.07,0,.52,.55);
  disc.userData.detail=true;
  const legs=[];
  for(let i=0;i<3;i++)for(const sd of[-1,1]){const hip=pivot(body,sd*.42,-.18,.42-i*.4);
   const l=part(hip,GEO.cyl,mat(0x0a3a30),.045,.62,.045,sd*.26,-.14,0);l.rotation.z=sd*1.05;
   const foot=part(hip,GEO.cyl,mat(0x0a3a30),.035,.4,.035,sd*.52,-.34,.05);foot.rotation.z=sd*.35;
   foot.userData.detail=true;legs.push(hip)}
  g.userData.rig={body,legs,wingL,wingR,s:1,style:'scarab',freq:9};return g}},
 mummy:{hp:34,sp:2.7,dmg:9,r:.8,xp:2,mk(){const g=humanoid({s:1.02,style:'shamble',bulk:1.06,
   torsoMat:M.bandage,armMat:M.bandage,headMat:M.bandage,legMat:M.bandage,collar:false,
   eyeCol:'#ff2010',browCol:'#6a5426',shadowR:.9});
  g.userData.rig.freq=4.6;
  const strip=part(g,GEO.box,M.bandage,.1,.8,.04,.34,.62,-.28);strip.rotation.z=.35;strip.userData.detail=true;
  return g}},
 jackal:{hp:30,sp:3.6,dmg:11,r:.75,xp:3,mk(){const g=quad({s:1.02,bodyMat:M.fur,shadowR:.95});
  g.userData.rig.freq=8.2;return g}},
 priest:{hp:26,sp:2.2,dmg:8,r:.7,xp:4,mk(){const g=humanoid({s:1.05,style:'cast',
   torsoMat:M.priestRobe,armMat:M.skin,headMat:M.skin,legMat:M.priestRobe,skirt:M.priestRobe,
   headdress:'hood',hoodMat:M.priestRobe,staff:true,
   staffOrb:new THREE.MeshBasicMaterial({color:0xff6bff}),shadowR:.85});
  g.userData.rig.freq=5.4;return g}},
 golem:{hp:150,sp:1.7,dmg:16,r:1.4,xp:12,mk(){const g=humanoid({s:1.5,style:'lumber',bulk:1.55,
   torsoMat:M.golem,armMat:M.golem,headMat:M.golem,legMat:M.golem,handMat:M.golem,
   collar:false,eyeCol:'#ff7a1a',browCol:'#3a2c16',shadowR:1.7});
  g.userData.rig.freq=3.4;
  for(const sd of[-1,1])part(g,GEO.sph,M.golem,.42,.36,.42,sd*1.02,2.42,0);
  part(g,GEO.cone,M.golem,.3,.7,.3,0,3.05,-.1).userData.detail=true;return g}},
 sobek:{hp:75,sp:3.3,dmg:14,r:1.05,xp:6,mk(){const g=new THREE.Group();shadow(g,1.35);
  const body=pivot(g,0,.58,0);
  part(body,GEO.sph,M.scales,.62,.44,1.15,0,0,0);
  part(body,GEO.box,M.scales,.52,.3,1.05,0,-.08,1.35);
  part(body,GEO.box,mat(0x8a6a4a),.44,.14,.95,0,-.3,1.32);
  for(let i=0;i<6;i++)for(const sd of[-1,1])
   part(body,GEO.cone,mat(0xf4ecd8),.045,.17,.045,sd*.2,-.3,.95+i*.16).rotation.x=Math.PI;
  for(const sd of[-1,1]){part(body,GEO.sph,M.scales,.16,.16,.16,sd*.28,.34,.72);
   part(body,GEO.sph,new THREE.MeshBasicMaterial({color:0xffe03a}),.075,.075,.075,sd*.28,.42,.8)}
  const collar=part(body,GEO.tor,M.gold,.56,.56,.56,0,.12,.55);collar.rotation.x=Math.PI/2.3;
  for(let i=0;i<7;i++)part(body,GEO.cone,mat(0x1e4a22),.13,.34,.13,0,.46,-1+i*.34).userData.detail=true;
  const tail=pivot(body,0,-.02,-1.1);
  part(tail,GEO.cone,M.scales,.34,1.7,.34,0,-.06,-.8).rotation.x=-Math.PI/2.15;
  const legs=[];
  for(const sx of[-1,1])for(const sz of[-1,1]){const hip=pivot(body,sx*.52,-.28,sz*.62);
   part(hip,GEO.sph,M.scales,.17,.34,.19,0,-.22,0);
   const knee=pivot(hip,0,-.42,0);
   part(knee,GEO.sph,M.scales,.13,.26,.13,0,-.14,0);
   legs.push({hip,knee,front:sz>0,side:sx})}
  g.userData.rig={body,head:body,legs,tail,s:1,style:'croc',freq:6.4};return g}},
 wraith:{hp:46,sp:2.6,dmg:12,r:.75,xp:5,mk(){const g=humanoid({s:1.06,style:'hover',
   torsoMat:M.wraith,armMat:M.wraith,headMat:M.wraithSoft,legMat:M.wraith,collar:false,
   eyeCol:'#0a2a4a',browCol:'rgba(20,60,110,.8)',shadowR:.7});
  g.userData.rig.freq=3.2;
  for(let i=0;i<4;i++){const w=part(g,GEO.cone,M.wraithSoft,.24,1.35,.24,-.45+i*.3,.42,-.08);
   w.rotation.x=Math.PI;w.userData.detail=true}
  return g}},
 boss:{hp:1300,sp:2.4,dmg:20,r:2.2,xp:0,mk(){const g=humanoid({s:2.25,style:'boss',bulk:1.18,
   torsoMat:M.bossRobe,armMat:M.fur,headMat:M.fur,legMat:M.bossRobe,skirt:M.bossRobe,
   headdress:'jackal',face:false,staff:true,wings:true,wingMat:M.fur,shadowR:2.7});
  g.userData.rig.freq=3.6;
  g.traverse(o=>{if(o.isMesh&&o.userData.base===M.bossRobe)o.userData.bossBody=true});
  const halo=part(g,GEO.ring,new THREE.MeshBasicMaterial({color:0xffd24a,side:2,transparent:true,opacity:.75}),
   1.7,1.7,1.7,0,5.6,-.9);halo.userData.detail=true;
  return g}}};
