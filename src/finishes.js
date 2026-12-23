// Architectural finishes, with world-space coursing and a view-dependent glazing tint.
let finishSeed=1998
function randomFinish(){finishSeed=(Math.imul(finishSeed,1664525)+1013904223)>>>0;return finishSeed/4294967296}
// Layered mineral staining and fractures. Packed texture channels use a separate seed.
let exteriorSeed=4088,archDecor=false
function weatherRand(){exteriorSeed=(Math.imul(exteriorSeed,1664525)+1013904223)>>>0;return exteriorSeed/4294967296}
function ageTexture(){
 const sz=512,cv=canvas(sz),g=cv.getContext('2d',{willReadFrequently:true})
 g.fillStyle='#808080';g.fillRect(0,0,sz,sz)
 for(let f of [4,8,16,32,64,128,256,512]){
  const c=canvas(f),k=c.getContext('2d'),p=k.createImageData(f,f)
  for(let i=0;i<p.data.length;i+=4){
   const a=weatherRand()*255
   p.data[i]=a;p.data[i+1]=a;p.data[i+2]=a;p.data[i+3]=255
  }
  k.putImageData(p,0,0);g.globalAlpha=f==4?.86:f<32?.38:f<256?.22:.32
  g.drawImage(c,0,0,sz,sz)
 }
 g.globalAlpha=1
 const pixels=g.getImageData(0,0,sz,sz)
 g.fillStyle='black';g.fillRect(0,0,sz,sz)
 function crack(x,y,n,angle){
  g.beginPath();g.moveTo(x,y)
  for(let j=0;j<n;j++){
   let a=angle+(weatherRand()-.5)*1.85,dx=3+weatherRand()*6
   x+=dx*cos(a);y+=dx*sin(a)
   if(x<3||x>sz-3||y<3||y>sz-3)break
   g.lineTo(x,y)
  }
  g.strokeStyle='#f7f7f7';g.lineWidth=.4+weatherRand()*.96;g.stroke()
 }
 for(let j=0;j<15;j++){
  let x=sz*weatherRand(),y=sz*weatherRand()
  for(let k=0;k<4;k++)crack(x,y,2+weatherRand()*14,k*pi/2+weatherRand())
 }
 const mask=g.getImageData(0,0,sz,sz).data
 for(let i=0;i<mask.length;i+=4){pixels.data[i+1]=mask[i];pixels.data[i+2]=255*weatherRand()}
 g.putImageData(pixels,0,0)
 const tx=new T.CanvasTexture(cv)
 tx.wrapS=tx.wrapT=T.RepeatWrapping
 return tx
}
const patinaMap=ageTexture()
const finishNight={value:0}
function finish(mat,kind){
 mat.customProgramCacheKey=()=>kind
 mat.onBeforeCompile=s=>{
 probeShader16(s);s.uniforms.night=finishNight;s.uniforms.agMap={value:patinaMap}
 s.vertexShader='varying float vFacade;varying vec3 vBuilding;\n'+s.vertexShader.replace('#include <project_vertex>',`
 #include <project_vertex>
 vec4 localPoint=vec4(transformed,1.);
 #ifdef USE_INSTANCING
 localPoint=instanceMatrix*localPoint;
 #endif
 vBuilding=(modelMatrix*localPoint).xyz;
 vec3 wnormal=objectNormal;
 #ifdef USE_INSTANCING
 wnormal=normalize(mat3(instanceMatrix)*normal);
 #endif
 vec2 tangent=vec2(wnormal.z,-wnormal.x);
 vFacade=dot(vBuilding.xz,tangent);
 #ifndef USE_INSTANCING
 vec2 rel=vBuilding.xz-vec2(918.,642.);
 vFacade=atan(rel.y,rel.x)*length(rel);
 #endif
if(dot(tangent,tangent)<.5)vFacade=vBuilding.x+vBuilding.z;
 `)
 s.fragmentShader='uniform sampler2D agMap;varying float vFacade;varying vec3 vBuilding;uniform float night;float hs(vec2 p){return fract(sin(dot(p,vec2(34.73,87.15)))*43758.141);}\n'+s.fragmentShader.replace('#include <opaque_fragment>',(kind==='glass'?`
 vec3 delta15=normalize(vViewPosition);
 vec3 wd=inverseTransformDirection(reflect(-delta15,normal),viewMatrix);
 vec2 paneUv=vec2(vFacade,vBuilding.y);
 vec2 panel=floor((paneUv+vec2(.2,.42))/vec2(2.92,3.69));
 float choice15=hs(panel),offset15=hs(panel+5.5);
 vec3 grain15=texture2D(agMap,paneUv*.072).rgb;
 float grazing=pow(1.-abs(dot(normal,delta15)),3.);
 vec2 dir15=wd.xz/(abs(wd.y)+.13);
 float cloud15=texture2D(agMap,dir15*.155).r;
 float row15=wd.x+wd.z*1.42;
 float rough15=texture2D(agMap,vec2(row15*.91,wd.y*1.2)).r;
 float treeLine=(.106+.175*(rough15-.5)+.012*(grain15.b-.5))-vBuilding.y*.012;
 float vertical15=wd.y+(offset15-.5)*.022;
 vec3 sky15=mix(vec3(.298,.443,.586),vec3(.056,.177,.342),smoothstep(-.065,.66,vertical15));
 sky15+=vec3(.26,.23,.19)*smoothstep(.46,.79,cloud15);
 float silhouette=smoothstep(-.048,.062,vertical15-treeLine);
 vec3 ground15=mix(vec3(.121,.112,.085),vec3(.014,.041,.031)*(.25+1.31*rough15),smoothstep(-.29,-.051,vertical15));
 vec3 ref15=mix(ground15,sky15,silhouette);
vec4 local16=environment16(wd,2.1+(choice15-.5)*.7);
ref15=mix(ref15,local16.rgb*.896,local16.a*.97);
 float dist15=length(vViewPosition);
 float blind15=step(.78,choice15)*step(offset15,fract((vBuilding.y+.31)/3.72));
 float slat15=mix(.5,smoothstep(.38,.51,fract((vBuilding.y+.2)*8.65)),1.-smoothstep(9.,48.,dist15));
 vec3 inside15=mix(vec3(.009,.018,.023),vec3(.065,.083,.089),choice15);
 inside15+=blind15*vec3(.107,.088,.065)*(.54+.73*slat15);
 float bright15=smoothstep(.078,.29,outgoingLight.r-outgoingLight.b);
 vec3 day15=mix(inside15,ref15,clamp(.255+.115*choice15+.48*grazing,.0,.91))*.9+.18*outgoingLight;
 vec3 night15=mix(inside15*.29+ref15*.073,mix(vec3(.791,.501,.236),vec3(.557,.611,.571),offset15)*(.21+choice15*.69),max(bright15,step(.814,choice15)));
 outgoingLight=mix(day15,night15,night)*(.98+.11*(grain15.r-.5));


 `:kind==='wall'?`
 vec2 uv=vec2(vFacade,vBuilding.y);
 vec3 wn15=inverseTransformDirection(normal,viewMatrix);
 uv=mix(uv,vBuilding.xz,step(.65,abs(wn15.y)));
 vec3 marks=texture2D(agMap,uv*.19).rgb;
 vec3 fine=texture2D(agMap,uv*.61).rgb;
 float streak=texture2D(agMap,uv*vec2(.32,.041)).r;
 float dist=length(vViewPosition),detail=1.-smoothstep(19.,106.,dist);
 vec2 tile=uv*vec2(.927,1.81);
 vec2 size=max(fwidth(tile),vec2(.00012));
 vec2 seams=abs(fract(tile+.5)-.5)/size;
 float joint=1.-smoothstep(.05,max(.85,.009/size.y),min(seams.x,seams.y));
 float bevel=1.-smoothstep(.06,1.,abs(fract(tile.y-.021+.5)-.5)/size.y);
 float slab15=hs(floor(tile))-.5;
 outgoingLight*=1.+.091*slab15*detail+detail*(-.31*joint+.12*bevel+(fine.b-.5)*.126);
 float mineral16=texture2D(chip16,uv*vec2(.309,.281)).g;
outgoingLight*=max(.51,1.+(mineral16-.397)*1.5*detail);
outgoingLight*=.972+.385*(marks.r-.5)+.197*(streak-.5)+.09*(fine.r-.5);
 outgoingLight*=mix(.68,1.,smoothstep(.0,1.78+marks.r,uv.y));


 `:`
 float leafNoise=hs(floor(vBuilding.xz*12.+vBuilding.y*7.));
 vec2 arbor=vBuilding.xz+vBuilding.y*vec2(.37,.721);
 float tuft=texture2D(agMap,arbor*.56).r;
 float canopy=texture2D(agMap,arbor*.13).r;
 float luma=.48*tuft+.52*canopy;
 outgoingLight*=vec3(.74,.76,.6)*(.19+smoothstep(.32,.667,luma)*1.52);
 outgoingLight*=.87+(leafNoise-.5)*.68*(1.-smoothstep(10.,75.,length(vViewPosition)));
 `)+'\n#include <opaque_fragment>')
  if(kind==='glass'||kind==='wall')applyAlbum17(s,kind)
 }
 return mat
}
const masonry=finish(new T.MeshLambertMaterial(),'wall'),pane=finish(new T.MeshLambertMaterial(),'glass')
finish(windows,'glass')
const branches=new T.CylinderGeometry(.45,1,1,7)
const crown=new T.IcosahedronGeometry(1,1)
for(let i=0;i<crown.attributes.position.count;i++){
 let p=new V().fromBufferAttribute(crown.attributes.position,i)
 p.multiplyScalar(.88+.18*sin(p.x*28+p.y*18+p.z*48));crown.attributes.position.setXYZ(i,p.x,p.y,p.z)
}
const cluster=new T.IcosahedronGeometry(1,0)
const leaves=finish(new T.MeshLambertMaterial(),'leaf')
const needleGeo=new T.ConeGeometry(1,1,10,3)
const clockGlass='#375565'
function dressing(g,c,h,w,d){
 if(g===cluster||g===needleGeo||g===crown)return leaves
 if(c===lit)return windows
 if(c===lamp)return lights
 if([glass,'#345666',dark,clockGlass,'#4b6573','#324858'].includes(c)&&h>.37)return pane
 if((g===boxGeo||g===fineGeo)&&h>.6&&(w>1.35||d>1.35)&&typeof c==='string')return masonry
 return standard
}
function frontDoors(w,depth,y){
 let z=depth
 for(let k=-2;k<=2;k++){
  box(k*w/5,y+1.29,z,w/5-.06,2.56,.09,clockGlass)
  box(k*w/5-w/10,y+1.29,z+.07,.072,2.68,.15,'#432f24')
  for(let dh of [.14,1.03,2.45])box(k*w/5,y+dh,z+.07,w/5,.074,.16,'#af9970')
  if(abs(k)<2)for(let s of [-1,1])box(k*w/5+s*w/13,y+1.2,z+.17,.038,.71,.068,'#edc179')
 }
 box(0,y+2.59,z,w+.15,.14,.28,'#443326')
}
function exteriorExtras(){
 const metal='#384344',wood='#a9683a'
 function bench(x,z,a){
  frame(x,z,a,()=>{
   for(let k=0;k<6;k++)box(0,.47,.095*k-.24,2.55,.06,.081,wood)
   for(let k=0;k<4;k++)box(0,.61+k*.103,-.263,2.55,.084,.058,wood)
   for(let s of [-1,1]){
    for(let u of [-1,1])box(s*.97,.214,.195*u,.074,.428,.083,metal)
    box(.97*s,.65,-.272,.068,.67,.081,metal)
    box(.97*s,.44,0,.085,.079,.58,metal)
   }
  })
 }
 const tyre=new T.TorusGeometry(.324,.023,6,24)
 for(let a of [14,46,62,78,94,110,126,161,177,225,245,262]){
  let [x,z]=polar(30.3,a)
  bench(x,z,a+90)
  frame(x,z,a+90,()=>{
   for(let s of [-1,1]){
    cyl(1.95*s,.27,0,.35,.53,'#beaa8f')
    cyl(1.95*s,.52,0,.42,.11,trim)
    for(let k=0;k<12;k++){
     let sub=2.4*k
     part(cluster,1.95*s+.28*cos(sub),.67+.13*randomFinish(),.28*sin(sub),.19,.22,.19,'#4f7638')
     part(leafGeo,1.95*s+.31*cos(sub),.91+.12*randomFinish(),.25*sin(sub),.079,.074,.084,k%2?'#fff1d8':'#d97865')
    }
   }
  })
 }
 for(let [x,z,a] of [[1166,548,-5],[920,407,48],[1105,737,31]]){
  frame(x,z,a,()=>{
   for(let s of [-1,1])bench(6*s,0,-s*90)
   for(let j=0;j<6;j++)frame(10+j*.89,1,62+j%2*6,()=>{
    const frameColor=['#efa931','#498eb7','#3f6572'][j%3]
    for(let s of [-1,1]){
     part(tyre,s*.55,.36,0,1,1,1,'#242f36')
     box(s*.55,.36,0,.07,.07,.09,metal)
     for(let i=0;i<6;i++)box(s*.55,.36,0,.62,.009,.009,'#9b9e99',0,i*30)
    }
    box(.02,.72,0,.71,.054,.055,frameColor)
    box(.04,.55,0,.68,.05,.05,frameColor,0,32)
    box(-.27,.55,0,.39,.049,.05,frameColor,0,107)
    box(-.38,.53,0,.53,.049,.05,frameColor,0,45)
    box(.418,.664,0,.675,.047,.053,frameColor,0,111)
    box(.29,1.001,0,.06,.049,.46,metal);box(-.34,.82,0,.26,.064,.15,metal)
   })
  })
 }
 for(let [i,x,z,a] of [[1,-6.65,-8.2,-90],[1,6.16,-16.63,-90],[2,-5.879,-7,-90],[3,6.66,-5.2,-90],[5,6.6,-3.3,-90],[6,4.86,-7,-90],[7,-5.13,-4.9,-90]]){
   frame(...at16(i,x,z),entry16[i][2]+a,()=>finishDetail(()=>{for(let j=0;j<5;j++)frame(.68*j,.097*(j%2),64+j%2*7,()=>{
    const frameColor=['#efa931','#498eb7','#3f6572'][j%3]
    for(let s of [-1,1]){
     part(tyre,s*.55,.36,0,1,1,1,'#242f36')
     box(s*.55,.36,0,.07,.07,.09,metal)
     for(let i=0;i<6;i++)box(s*.55,.36,0,.62,.009,.009,'#9b9e99',0,i*30)
    }
    box(.02,.72,0,.71,.054,.055,frameColor)
    box(.04,.55,0,.68,.05,.05,frameColor,0,32)
    box(-.27,.55,0,.39,.049,.05,frameColor,0,107)
    box(-.38,.53,0,.53,.049,.05,frameColor,0,45)
    box(.418,.664,0,.675,.047,.053,frameColor,0,111)
    box(.29,1.001,0,.06,.049,.46,metal);box(-.34,.82,0,.26,.064,.15,metal)
   })}))
  }
  // Compact planted borders and flowering shrubs along the avenue.
 for(let s of [-1,1])for(let j=0;j<6;j++)frame(...center,31,()=>{
  let x=51+27*j,z=13*s
  box(x,.17,z-s*2.88,23.6,.34,.38,'#dfd9c6')
  for(let k=0;k<118;k++){
   let u=x+(randomFinish()-.5)*22.9,v=z-s*(1.5+randomFinish()*1.04),y=.78+randomFinish()*.37
   part(cluster,u,y,v,.48,.46,.55,['#669548','#86a740','#507d39'][k%3])
   if(k%2===0)part(leafGeo,u,y+.38,v,.128,.139,.128,['#de7e79','#ffe4b0','#fffbe7'][k%3])
  }
 })
}

// Set dressing never changes the navigation raster. All solid trim shares
// the existing per-cell instanced batches and all light is baked into albedo.
function finishDetail(fn){let prev=archDecor;archDecor=true;fn();archDecor=prev}
const brass='#9f8051',iron='#293536',shadowStone='#54493d',copper='#526661',faded='#ddc8a7'
function lantern(x,y,z){
 box(x,y,z,.33,.87,.24,iron)
 box(x,y,z+.135,.205,.626,.168,lamp)
 for(let t of [-1,1])box(x+t*.083,y,z+.24,.024,.65,.035,brass)
 for(let dy of [-.38,0,.38])box(x,y+dy,z+.19,.31,.054,.16,iron)
}
function rubblePlank(){}
function classicalArch(x,b,z,w,hh){
 let r=w*.5,y=b+hh-r,grand=w>6
 let reveal=grand?.42:.22,archThick=grand?.192:.082
 let dz=z+.295
 for(let t of [-1,1]){
  let xx=x+t*(r+.095)
  box(xx,(b+y)/2,z+.222,.14,y-b,.19,shadowStone)
  box(xx+t*.128,(b+y)/2,dz,.092,y-b,.118,faded)
  for(let yy of [b+.12,y-.16,y+.01])box(xx,yy,dz,.5,.137,.29,yy===y+.01?rim:trim)
 }
 let count=grand?23:13
 for(let j=0;j<count;j++){
  let ang=(j+.5)*pi/count,rr=r-.025
  box(x+rr*cos(ang),y+rr*sin(ang),dz,archThick,pi*rr/count+.032,reveal,iron,0,ang/D)
  rr=r+(grand?.43:.32)
  box(x+rr*cos(ang),y+rr*sin(ang),dz,grand?.37:.147,pi*rr/count-.019,reveal,j%2===0?faded:'#c2a987',0,ang/D)
 }
 box(x,y,dz,w,.182,reveal,iron)
 box(x,y+.103,dz,w,.043,reveal+.033,brass)
 if(grand){
  for(let k=0;k<20;k++){
   let ang=(k+.5)*pi/20,rr=r*.48
   box(x+rr*cos(ang),y+rr*sin(ang),dz,.13,pi*rr/20+.018,.16,brass,0,ang/D)
  }
  for(let k=-3;k<=3;k++)box(x+k*w*.125,(b+y)/2,dz,.125,y-b,.19,iron)
  for(let k=1;k<=4;k++)box(x,b+k*(y-b)/4,dz,w,.147,.16,iron)
  for(let t of [-1,1])for(let yy of [7.8,9.24])rubblePlank(3.35*t,yy,2.39,2.64,(yy===7.8?1:-1)*21*t)
 }else if(weatherRand()<.22){
  for(let i=0;i<3;i++)rubblePlank(x,b+.57+i*.73,dz+.154+i*.077,w+.18,weatherRand()*33-16)
 }
}
function clockFinish(h,w,clock){
 const z=w/2
 for(let [dy,dep,t,col] of [[-8.53,.43,.29,shadowStone],[-7.56,.46,.13,faded],[-1.29,.26,.5,shadowStone],[-1.08,.59,.125,brass],[1.1,.43,.19,copper]]){
  box(0,h+dy,z,w+.56,t,dep+.19,col)
 }
 for(let m=-5;m<=5;m++)box(m*w*.084,h-.96,z+.28,.27,.42,.5,trim)
 for(let side of [-1,1]){
  let xx=side*(z-.45)
  for(let i=0;i<h-1.87;i+=1.09)box(xx,i+.55,z+.23,.87,.098,.18,rim)
  box(xx,h+1.41,z-.26,.79,1.35,.77,rim)
  box(xx,h+2.13,z-.26,1.05,.18,.98,trim)
  cyl(xx,h+2.4,z-.26,.21,.47,brass)
  if(clock){
   for(let k of [-1,1])box(w*side*.139+k*w*.082,(h-6)/2,z+.18,.16,h-12,.24,shadowStone)
  }
 }
 if(clock){
  const cy=h-4
  for(let k=0;k<40;k++){
   let a=k*pi/20
   box(1.68*cos(a),cy+1.68*sin(a),z+.24,.43,.257,.37,k%5?iron:brass,0,k*9)
   box(1.43*cos(a),cy+1.43*sin(a),z+.38,.071,.245,.119,k%2?brass:faded,0,k*9)
  }
  for(let k of [-1,1])lantern(k*(z-1.06),cy,z+.125)
  for(let k=0;k<5;k++){
   let yy=h-4.9-k*3.93
   if(yy<5||yy>h-9)continue
   box(0,yy,z+.25,w*.68,.13,.46,iron)
  }
 }
 for(let j=0;j<4;j++)box(0,1.23+j*.37,z+.4,w-.77,.074,.16,shadowStone)
}
function centrePiece(lib){
 for(let side of [-1,1]){
  for(let pos of [5.5,6.63]){
   let xx=pos*side
   for(let n=-2;n<=2;n++){
    let a=n*.55
    cyl(xx+.413*sin(a),9.8,1.95+.413*cos(a),.043,12.98,'#cfb28a')
   }
   for(let [r,y,t,c] of [[.55,3.44,.18,brass],[.51,3.67,.22,rim],[.51,16.12,.19,rim],[.59,16.33,.21,brass],[.66,16.49,.13,trim],[.69,17.08,.27,rim]])cyl(xx,y,1.95,r,t,c)
   box(xx,17.29,1.95,1.39,.19,1.39,trim)
  }
  lantern(side*5.45,5.23,2.51)
  lantern(side*6.62,5.23,2.51)
  for(let j=0;j<9;j++)box(side*7.89,2.42-j*.23,4.04+j*.51,.64,.114,.63,rim)
 }
 box(0,18.12,1.747,13.89,1.81,.095,iron)
 for(let yy of [17.23,19.01])box(0,yy,1.89,14.09,.128,.4,brass)
 for(let yy of [17.02,19.17,20.54])box(0,yy,1.82,15.33,.126,.81,faded)
 for(let j=-13;j<=13;j++)box(j*.549,19.04,2.04,.266,.254,.47,trim)
 for(let k=-5;k<=5;k++){
  box(k*.91,5.78,3.02,.09,.79,.096,iron)
  box(k*.91,5.12,3.07,.24,.3,.72,shadowStone)
 }
 box(0,6.15,3.02,9.32,.105,.129,brass)
 box(0,5.4,3.44,11.1,.198,.21,shadowStone)
 box(0,5.57,3.44,11.14,.094,.21,brass)
}
function bayFinish(i,h,lib){
 let w=3.91
 for(let [y,th,d,c] of [[h-2.53,.19,.45,shadowStone],[h-1.91,.14,.5,trim],[h-1.03,.19,.86,shadowStone],[h-.87,.13,.83,brass],[4.28,.18,.7,shadowStone],[2.55,.12,.59,shadowStone],[.22,.45,.45,iron]]){
  box(0,y,d*.5,w,th,d,c)
 }
 for(let j=-3;j<=3;j++)box(j*.52,h-.91,.61,.23,.31,.53,trim)
 for(let j=-2;j<=2;j++)box(j*.44,2.98,.605,.093,1.19,.127,iron)
 if(abs(i)%2===0)lantern(-1.73,4.79,.69)
 for(let side of [-1,1]){
  box(side*1.63,10.07,.33,.112,10.78,.36,shadowStone)
  for(let y of [4.86,14.89])box(side*1.76,y,.41,.5,.27,.71,trim)
 }
 if(abs(i)===4){
  for(let t=0;t<4;t++)rubblePlank(0,2.51+.315*t,.758+t*.051,2.98,(t%2?9:-13))
 }
 for(let u=0;u<6;u++){
  let xx=-1.6+u*.61
  box(xx,h+.84,.015,.17,.89,.241,'#cdb994')
 }
 box(0,h+1.32,.026,w,.17,.45,trim)
 if(i%2===0)box(1.84,h+.89,0,.54,1.22,.61,trim)
}


function serviceCanopy(z,accent){
 // Recessed vestibule, cantilevered steel ribs, enamel kick plates and paired sconces.
 box(0,4.58,z+1.48,7.23,.18,2.94,iron)
 box(0,4.82,z+2.88,7.34,.42,.16,accent)
 box(0,5.06,z+1.55,7.46,.085,2.87,copper)
 for(let k=-3;k<=3;k++)box(k*1.07,4.39,z+1.69,.11,.28,2.43,shadowStone)
 for(let k of [-1,1]){
  box(k*2.84,.49,z+1.65,.58,.98,.6,iron)
  box(k*2.84,1.02,z+1.65,.64,.083,.66,brass)
  box(k*2.84,4.09,z+1.65,.62,.68,.65,accent)
  lantern(k*2.84,3.17,z+1.85)
  box(k*2.68,1.45,z+.55,.113,2.87,.21,brass)
  box(k*2.09,.37,z+.583,1.01,.48,.055,iron)
  box(k*1.62,2.98,z+.54,2.12,.126,.13,iron)
  box(k*1.17,3.43,z+.677,1.84,.055,.082,lamp)
  if(weatherRand()<.58)rubblePlank(k*2.01,1.54,z+.72,1.35,weatherRand()*35-17)
 }
}
function climateUnit(x,y,z){
 box(x,y,z+.37,1.42,.81,.77,'#aaa899')
 box(x,y-.44,z+.44,1.64,.1,.87,iron)
 box(x-.19,y,z+.781,.86,.59,.08,iron)
 for(let i=-2;i<=2;i++)box(x-.19,y+i*.123,z+.84,.86,.039,.05,'#8b948a')
 box(x+.464,y,z+.769,.135,.55,.052,'#76786b')
}
function facadeBlock(x,z,ww,dd,h,s,n,type){
 const dorm=(x<480||(x>895&&x<970&&z<=329)),canteen=(x===891||x===741||x===750),north=x>=1100&&x<1200&&z<380,greenhouse=x===834
 const a=dd*.5,span=(ww-1.2)/n,main=s%180===0
 const detailColor=dorm?'#9d624c':type===1?'#82462b':canteen?'#9d3c32':north?'#554843':type===2?'#516773':'#556661'
 const downpipeOffset=ww/2-.47
 box(0,.28,a+.28,ww+.49,.52,.18,'#46423e')
 box(0,1.42,a+.28,ww+.57,.097,.22,'#786954')
 box(0,h-.92,a+.32,ww+.9,.205,.72,iron)
 box(0,h+.42,a+.095,ww+.25,.197,.55,detailColor)
 box(0,h-1.3,a+.17,ww+.48,.55,.244,detailColor)
 for(let side of [-1,1]){
  let u=side*downpipeOffset
  box(u,h*.5,a+.252,.63,h,.49,type===1?rim:'#c7b8a3')
  box(u-side*.36,h*.49,a+.407,.122,h-.35,.152,copper)
  for(let k=1.12;k<h;k+=4.76)box(u-side*.36,k,a+.444,.193,.103,.235,iron)
  if(ww>16&&main&&type!==1&&!greenhouse){
   let j=side*(Math.floor(n/2)-1)*span
   box(j,2.46,a+.34,.93,1.49,.33,'#544e47')
   box(j,2.46,a+.55,.77,1.35,.13,'#8d8371')
   for(let k=0;k<4;k++)box(j,2.09+k*.115,a+.634,.56,.049,.05,iron)
  }
 }
 if(main)serviceCanopy(a,detailColor)
 if(type===1){
  for(let j=0;j<n;j++){
   let u=(j-(n-1)/2)*(ww-1)/n
   if(main&&abs(u)<3.5)continue
   box(u,1.93,a+.334,2.26,1.45,.204,clockGlass)
   for(let k of [-1,0,1])box(u+k*.56,1.93,a+.461,.077,1.46,.13,iron)
   box(u,1.17,a+.34,2.64,.192,.53,trim)
  }
  for(let j=0;j<ww;j+=.78)box(j-ww*.5,h-.948,a+.47,.45,.48,.38,trim)
  return
 }
 let floorCount=Math.ceil((h-4)/3.6)
 for(let j=0;j<floorCount;j++){
  let y=3+j*3.6
  box(0,y+.69,a+.181,ww-1.05,.115,.124,iron)
  box(0,y+1.164,a+.202,ww-.89,.153,.264,detailColor)
  box(0,y-1.48,a+.136,ww-.59,.19,.31,shadowStone)
  if(north||type===2){
   let dep=north?.65:.44
   box(0,y-1.21,a+dep*.55,ww-.16,.139,dep+.26,faded)
   box(0,y+1.27,a+dep*.55,ww-.16,.124,dep+.18,'#96978f')
  }
  if(main&&dorm&&j>0){
   for(let side of [-1,1]){
    let bw=ww*.5-3.59,cx=side*(ww*.25+1.2)
    if(bw<4.1)continue
    box(cx,y-1.25,a+.767,bw,.21,1.51,'#a89380')
    box(cx,y-.74,a+1.47,bw,.91,.14,'#a89e8a')
    box(cx,y-.91,a+1.56,bw,.098,.115,detailColor)
    box(cx,y-.083,a+1.49,bw,.074,.1,iron)
    for(let k=-bw*.5+.05;k<bw*.5;k+=1.56)box(cx+k,y-.68,a+1.53,.069,1.22,.085,iron)
    if(weatherRand()>.45)box(cx+(weatherRand()-.5)*(bw-3),y-.48,a+1.666,1.15,.96,.065,weatherRand()>.5?'#68413f':'#374a5e',0,2)
   }
  }
 }
 for(let i=0;i<n;i++){
  let u=(i+.5-n/2)*span,odd=i%2
  if(main&&abs(u)<3.27)continue
  if(north||type===2){
   if(i!==0&&i!==n-1&&(north?i%3!==0:odd)){
    box(u-span*.5,h*.51,a+.358,.126,h-1.6,.76,detailColor)
    box(u-span*.5,h*.51,a+.749,.151,h-1.55,.082,'#c7c6b7')
   }
   if(north&&i%3===0){
    box(u-1.51,h*.51,a+.688,.19,h-2.3,.193,shadowStone)
    for(let k of [1.64,h-2.13])box(u-1.51,k,a+.591,.87,.136,.58,brass)
   }
  }else{
   box(u-span*.318,h*.53,a+.116,.074,h-2.57,.137,'#564c42')
   box(u+span*.318,h*.53,a+.116,.074,h-2.57,.137,'#564c42')
  }
  if(!canteen&&weatherRand()<.29){
   let level=weatherRand()>.48?5.01:1.24
   if(north)level=4.81
   climateUnit(u,level,a+.126)
  }else if(weatherRand()>.67){
   let count=2+Math.floor(weatherRand()*2)
   for(let k=0;k<count;k++)rubblePlank(u,2.27+k*.451,a+.385+k*.079,span*.94,weatherRand()*39-19)
  }
 }
 if(canteen&&main){
  for(let side of [-1,1]){
   let aw=ww*.5-5.32
   if(aw<=1.8)continue
   let u=side*(ww*.25+1.55)
   for(let k=0;k<aw;k+=.68){
    let xx=u-aw*.5+k+.33,col=Math.round(k/.68)%2?'#bd9f7c':'#8e4334'
    box(xx,4.52,a+1.1,.681,.114,2.21,col)
    box(xx,4.29,a+2.22,.68,.43,.079,col)
   }
  }
 }
 if(s===0&&ww>24&&!dorm){
  for(let side of [-1,1]){
   let u=side*(ww*.5-5)
   box(u,h+1.33,0,5.84,2.32,min(7,dd-.9),detailColor)
   box(u,h+2.55,0,6.4,.207,min(7.56,dd-.28),faded)
   for(let k=0;k<3;k++){
    let xx=u-1.75+k*1.7
    box(xx,h+1.35,min(3.5,a-.45)+.055,1.28,1.63,.163,iron)
    for(let t=-2;t<=2;t++)box(xx,h+1.35+t*.246,min(3.5,a-.45)+.17,1.35,.125,.13,'#74807c')
   }
  }
 }
}
function gymFinish(a,b,h,i){
 let zz=b/2
 box(0,.36,zz+.19,a+.36,.72,.42,iron)
 for(let yy of [2.54,3.1,h*.445,h-.88])box(0,yy,zz+.432,a+.89,.177,.859,iron)
 for(let j=1;j<a;j+=1.8)box(j-a*.5,h*.24,zz+.169,.093,h*.48,.231,'#b0aa92')
 for(let x=3;x<a-1;x+=7.2){
  let u=x-a*.5
  for(let s of [-1,1])box(u+s*1.7,h*.663,zz+.928,.246,h*.481,.19,'#66473b',0,s*28)
  box(u,h*.69,zz+.834,.29,h*.49,.246,'#c69f77')
  box(u,h*.24,zz+.569,.21,h*.48,.23,iron)
  if(weatherRand()<.52&&abs(u)>5)for(let k=0;k<3;k++)rubblePlank(u,1.3+k*.62,zz+.95+k*.078,3.56,weatherRand()*33-16)
 }
 if(i%2===0){
  box(0,4.26,zz+1.172,min(16,a-.8),.47,2.97,'#a67351')
  for(let side of [-1,1]){
   frontGym(side*3.34)
   lantern(side*6.2,3.57,zz+1.5)
  }
 }
 function frontGym(x){
  frame(x,zz+1.157,0,()=>{frontDoors(6.42,0,.11);box(0,2.81,.12,6.64,.17,.18,iron)})
 }
}

