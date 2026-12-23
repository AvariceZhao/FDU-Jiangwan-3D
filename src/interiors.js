// A doorway is a fixed off-axis frustum: the four corners of the opening
// are the near plane. This remains aligned when a visitor looks sideways.
function apertureCamera17(localX,eye,depth,reverse){
 const t=ii17,c=t.lens||(t.lens=new T.PerspectiveCamera()),camX=reverse?-localX:localX
 let n=max(.006,depth),far=reverse?508:89,h=t.height,w=t.width*.5
 if(reverse){
  const [x,z]=iiPoint17(localX,t.v-n),[u,v]=iiPoint17(localX,t.v-n+1)
  c.position.set(x,t.y+eye,z);c.lookAt(u,t.y+eye,v)
 }else{
  c.position.set(localX,eye,t.back+n);c.lookAt(localX,eye,t.back+n-1)
 }
 c.near=n;c.far=far;c.updateMatrixWorld()
 // Tight crop around the eye frustum. If the whole doorway is sampled
 // while the eye is only a few centimetres away, the opening turns pixelated.
 let l=-w-camX,r=w-camX,up=h-eye,dn=-eye
 const value=ii17.buffer.texture,inv=c.quaternion.clone().invert(),p=[]
 for(let u of [-1,1])for(let v of [-1,1]){
  const q=new V(u,v,.3).applyMatrix4(cam.projectionMatrixInverse).applyQuaternion(cam.quaternion).applyAxisAngle(new V(0,1,0),(reverse?-1:1)*t.ang*D).applyQuaternion(inv)
  if(q.z<-.000001)p.push(q.multiplyScalar(-n/q.z))
 }
 if(p.length===4){
  const a=p.map(v=>v.x),b=p.map(v=>v.y)
  const lo=max(l,Math.min(...a)-n*.03),hi=min(r,Math.max(...a)+n*.03)
  const bot=max(dn,Math.min(...b)-n*.03),top=min(up,Math.max(...b)+n*.03)
  if(hi>lo&&top>bot){l=lo;r=hi;up=top;dn=bot}
 }
 value.repeat.set(t.width/(r-l),t.height/(up-dn))
 value.offset.set((-w-camX-l)/(r-l),(-eye-dn)/(up-dn))
 value.updateMatrix()
 c.projectionMatrix.makePerspective(l,r,up,dn,n,far)
 c.projectionMatrixInverse.copy(c.projectionMatrix).invert()
 return c
}
function apertureBuffer17(depth){
 const t=ii17
 const w=depth<3.74?1280:depth<8?896:depth<16?544:304
 if(!t.buffer)t.buffer=new T.WebGLRenderTarget(w,Math.round(w*t.height/t.width),{type:float17?T.HalfFloatType:T.UnsignedByteType,minFilter:T.LinearFilter,magFilter:T.LinearFilter})
 t.buffer.setSize(w,Math.round(w*t.height/t.width))
 return t.buffer
}
function apertureTick17(dt){
 const t=ii17
 let target=0
 if(walking&&room?.atrium){
  target=player.level<.14&&abs(player.x)<2.419&&player.z>13.987?1:0
 }else if(walking&&!room&&abs(player.x-t.x)<15&&abs(player.z-t.z)<18){
  let [x,z]=iiLocal17(player.x,player.z)
  if(abs(x)<2.538&&z>t.v-.101&&z<t.v+4.606)target=1
 }
 if(t.turn===target)return
 t.turn=clamp(t.turn+clamp(dt,1,137)*(target?1/551:-1/928),0,1)
 const phase=t.turn*t.turn*(3-2*t.turn)
 for(let [s,hinge] of t.pivots)hinge.rotation.y=s*1.519*phase
 dirty=true
}
function iiOutlook17(){
 const t=ii17,p=t.surface.material
 if(room&&!room.north17)return
 const [x,z]=iiLocal17(cam.position.x,cam.position.z)
 let d=z-t.v,eye=cam.position.y-t.y
 const near=d>0&&d<25.44&&abs(x)<min(21.5,6.7+d)&&eye<7.01
 if(!near){
  if(t.on){p.map=null;p.color.set('#1c2729');p.needsUpdate=true;t.on=false}
  return
 }
 if(d<.189&&walking){cam.near=clamp(d*.381,.003,.064);cam.updateProjectionMatrix()}
 if(!t.ready)t.ready=carrel17(rooms.find(r=>r[0]===13))
 const target=apertureBuffer17(d)
 t.ready.lookIn17(apertureCamera17(x,eye,d,false),target)
 if(!t.on){
  p.map=target.texture;p.color.setRGB(.85,.895,.918);p.needsUpdate=true;t.on=true
 }
}
function seeQuad17(pane){
 const t=ii17
 const d=t.back-player.z
 // Render only the outside half-space and prevent the portal texture
 // from sampling itself through any reflection or glint pass.
 if(player.level>.16||d>25.25||d<-.03||abs(player.x)>12.894){
  pane.visible=false
  return
 }
 pane.visible=true
 const target=apertureBuffer17(d),c=apertureCamera17(player.x,1.625+player.level,d,true)
 const saved=renderer.getRenderTarget(),sw=renderer.shadowMap.needsUpdate
 let oldFog=[scene.fog.near,scene.fog.far]
 t.surface.visible=false
 const temp=cam.position.clone()
 cam.position.copy(c.position);scene.fog.near=108;scene.fog.far=482
 skyDome.position.copy(c.position);skyDome.scale.setScalar(1)
 cullScenery()
 cam.position.copy(temp)
 renderer.shadowMap.needsUpdate=false
 renderer.setRenderTarget(target);renderer.render(scene,c);renderer.setRenderTarget(saved)
 renderer.shadowMap.needsUpdate=sw;t.surface.visible=true
 ;[scene.fog.near,scene.fog.far]=oldFog
 if(!pane.material.map){pane.material.map=target.texture;pane.material.needsUpdate=true}
}
function walkToII17(dx,dz){
 const t=ii17
 if(abs(player.x-t.x)>7||abs(player.z-t.z)>16)return false
 const [u,v]=iiLocal17(player.x+dx,player.z+dz)
 if(abs(u)>2.316||v>t.v+2.491||v<t.v-.307)return false
 if(abs(u)>.878&&v<t.v+1.447)return true
 if(v<t.v+1.433&&t.turn<.831)return true
 if(v>=t.v+.012){
  player.x+=dx;player.z+=dz
  return true
 }
 room=t.ready||(t.ready=carrel17(rooms.find(r=>r[0]===13)))
 player={x:u,z:t.back+min(-.013,v-t.v),yaw:player.yaw-t.ang,pitch:player.pitch,level:0}
 walkIndex=13;room.dropLens()
 document.body.classList.add('inside','atrium17')
 el('interior').innerHTML=icon('exit')+'返回室外'
 updateInstructions();dirty=true
 return true
}
function walkFromII17(){
 const t=ii17
 if(t.turn<.83){player.z=t.back-.055;return}
 const [x,z]=iiPoint17(player.x,t.v+max(.018,player.z-t.back))
 player={x,z,yaw:player.yaw+t.ang,pitch:player.pitch,level:0}
 room=null;shadowX=undefined;renderer.shadowMap.needsUpdate=true
 document.body.classList.remove('inside','atrium17')
 el('interior').innerHTML=icon('door')+'室内导览'
 updateInstructions();dirty=true
}


// Interior studies. Local coordinates are in metres, facing the rear wall along -Z.
let room=null
const rooms=[
 [1,'天窗中庭与咖啡区 · 侧廊书架区按空间推定',...polar(35,-18.176),'library'],
 [13,'挑高中庭、三楼休息区、四楼 E4006 实验室',1143.9246,370.4198,'tech'],
 [2,'模拟法庭与旁听席',...polar(41.53,-147.892),'court'],
 [6,'中庭、自习长廊与教室 · 推定布局',844.3578,682.1902,'class'],
 [21,'餐台与就餐区',747.0916,716.0655,'food'],
 [5,'篮球场与看台',725,907.1,'sport'],
 [14,'科研展厅与研讨区',1159.2792,496.701,'science'],
 [20,'玻璃天顶、分叉楼梯与三层连廊',763.6389,667.8324,'lecture'],
 [22,'外侧扶梯与三层就餐区',...canteenXY17(0,16.811),'food'],
 [15,'物理展厅与讨论区',1040.186,489.532,'science'],
 [11,'分子模型展厅',1282.346,388.512,'chem']
]
// The lobby is a real, independently navigable volume. Nothing here is a skybox.
// Coordinates are metres, +X on the visitor's right, -Z into the building.
function carrel17(info){
 const sceneHall=new T.Scene(),root=new T.Group(),bins=new Map(),bound=[],shade=[]
 const tall=4.2,bay=10.24
 const nums=(...a)=>a,zero=[0,0,0,0]
 const styles={paint:0,stone:1,metal:2,oak:3,lit:4,tile:5,cloth:6,image:7,text:8,glass:9,sign:10,sky:11,off:12,linoleum:13,foil:14,window:15,monitor:16,curtain:17,mesh:18,seal:19,leaves:20,enamel:21}
 const shapes={b:new T.BoxGeometry(1,1,1),c:new T.CylinderGeometry(1,1,1,20),f:new T.CylinderGeometry(1,1,1,54),t:new T.CylinderGeometry(1,.717,1,14),o:new T.SphereGeometry(1,12,8),leaf:new T.SphereGeometry(1,7,5),plane:new T.PlaneGeometry(1,1),band:new T.TorusGeometry(1,.031,6,36)}
 const pads=canvas(2048,2048),g=pads.getContext('2d'),signed=new Map()
 const labRoot=new T.Group(),pivot=new T.Group()
 root.add(labRoot,pivot)
 const labX=15.352,labZ=-4.776,labY=3*tall,labWidth=13.348,labFront=5.887,labBack=-13.51
 pivot.position.set(15.195,labY,-8.034)
 let basis=null,groupKey='',ordinal=0,scaleDoor=0,focusLab=0,shotLab=0
 let labText=''
 sceneHall.add(root);sceneHall.background=new T.Color(0xf0e5d7)
 let left=8,top=8,rowH=0
 function record(str,w,h,col,bg,weight=600,face='Microsoft YaHei'){
  let id=[str,col,bg,weight,face,w/h].join('@');if(signed.has(id))return signed.get(id)
  const W=Math.min(802,Math.max(64,Math.round(str.length*44.2))),H=Math.min(144,Math.max(31,Math.round(h*W/w)))
  if(left+W>2040){left=8;top+=rowH+10;rowH=0}
  if(top+H>2040)throw Error('lobby letter atlas overflow')
  if(bg){g.fillStyle=bg;g.fillRect(left,top,W,H)}
  g.fillStyle=col;g.textAlign='center';g.textBaseline='middle';g.font=weight+' '+Math.floor(H*.843)+'px "'+face+'",Arial,sans-serif'
  g.fillText(str,left+W/2,top+H*.525,W*.98)
  const rec=[left/2048,1-(top+H)/2048,W/2048,H/2048]
  left+=W+10;rowH=max(rowH,H);signed.set(id,rec);return rec
 }
 function put(k,x,y,z,w,h,d,c,kind='paint',a=0,rx=0,rz=0,quat=null,ref=zero){
  k=groupKey+k
  const items=bins.get(k)||[]
  const orient=quat||new T.Quaternion().setFromEuler(new T.Euler(rx*D,-a*D,rz*D,'YXZ'))
  let m=new T.Matrix4().compose(new V(x,y,z),orient,new V(w,h,d))
  if(basis)m.premultiply(basis)
  items.push([m,new T.Color(c),styles[kind],ref])
  if(!bins.has(k))bins.set(k,items)
 }
 const B=(x,y,z,w,h,d,c,kind,a,p,r)=>put('b',x,y,z,w,h,d,c,kind,a,p,r)
 const C=(x,y,z,r,h,c,kind='paint')=>put(r>.241?'f':'c',x,y,z,r,h,r,c,kind)
 const O=(x,y,z,w,h,d,c,kind='paint',a=0,r=0)=>put('o',x,y,z,w,h,d,c,kind,a,0,r)
 function tube(x,y,z,u,v,t,r=.017,c='#928e85',k='metal',square=false){
   let delta=new V(u-x,v-y,t-z),h=delta.length()
   if(h<.0001)return
   put(square?'b':'c',(x+u)*.5,(y+v)*.5,(z+t)*.5,r,h,r,c,k,0,0,0,new T.Quaternion().setFromUnitVectors(new V(0,1,0),delta.normalize()))
 }
 function label(str,x,y,z,w,h,col='#fff',a=0,bg='',weight=600,style='Microsoft YaHei'){
   put('plane',x,y,z,w,h,1,'#ffffff','text',a,0,0,null,record(str,w,h,col,bg,weight,style))
 }
 function print(id,x,y,z,w,h,a=0,tint='#ffffff'){
  let [l,v,s,t]=photoRects17[id]
  put('plane',x,y,z,w,h,1,tint,'image',a,0,0,null,[l,v-t,s,t])
 }
 function hit(x,z,w,d,l=0){bound.push([x-w/2-.246,x+w/2+.246,z-d/2-.246,z+d/2+.246,l])}
 const tones=['#c6b7a6','#d6c9b8','#c8b8a7','#e0d5c5','#cbbbaf']
 const wax='#f3ede3', stone='#d8cbbb',plinth='#433831',silver='#958d82',black='#211e20',chalk='#faf7f3',soft='#646261'
 function slab(x,z,w,d,l=0,drop=.218){
   let h=l*tall
   B(x,h-drop*.5-.007,z,w,drop,d,'#dfd8cb')
   put('plane',x,h,z,w,d,1,'#eee1ce','tile',0,-90)
 }
 function spot(x,y,z,r=.073){
  C(x,y,z,r+.017,.014,'#988675','metal')
  C(x,y-.011,z,r,.016,'#fffbfa','lit')
 }
 function slats(x,h,z,w,d,across=false,gap=.165,deep=.163){
   B(x,h+.146,z,w,.097,d,'#19181b')
   let n=Math.ceil((across?d:w)/gap),step=(across?d:w)/n
   for(let i=0;i<n;i++){
    const t=(i+.5-n*.5)*step
    B(x+(across?0:t),h,z+(across?t:0),across?w:.035,deep,across?.035:d,'#5d5854','metal')
   }
   B(x,h,z+d*.5,w,.165,.073,stone,'stone')
   B(x,h,z-d*.5,w,.165,.073,stone,'stone')
 }
 function grill(x,y,z,w,h,a){
  B(x,y,z,w,h,.049,'#635c53','paint',a)
  for(let i=0;i<6;i++){
   let t=(i-2.5)*h/5.23
   B(x-.027*sin(a*D),y+t,z+.027*cos(a*D),w,.019,.03,stone,'metal',a)
  }
 }
 function ledge(x,z,u,v,y,h=.922,high=true){
  const w=hypot(x-u,z-v),a=Math.atan2(v-z,u-x)/D
  if(high){
   B((x+u)/2,y+h*.5,(z+v)/2,w,h,.218,stone,'stone',a)
   B((x+u)/2,y+h,(z+v)/2,w+.002,.054,.256,'#c4b098','stone',a)
  }
  let m=Math.ceil(w/1.17)
  for(let i=0;i<=m;i++)C(x+(u-x)*i/m,y+h+.094,z+(v-z)*i/m,.013,.174,silver,'metal')
  tube(x,y+h+.18,z,u,y+h+.18,v,.025,'#9c958a')
 }
  // Lobby shell. The rear platform sits on the deep volume behind the LED wall.
 slab(0,-.98,30.54,36.96)
 B(0,8.478,-19.398,30.62,17,.317,wax)
 B(0,8.478,17.61,30.62,17,.24,'#d5cabf','stone')
 for(let s of [-1,1]){
  if(s===-1)B(15.212*s,8.456,-.94,.271,16.9,37.1,wax)
  else{
   // Keep an actual opening in the outer wall of the fourth-floor corridor.
   B(15.212,6.294,-.94,.271,12.588,37.1,wax)
   B(15.212,16.299,-.94,.271,1.274,37.1,wax)
   for(let [a,b] of [[-19.49,-8.112],[-6.728,17.61]])B(15.212,14.126,(a+b)/2,.271,3.104,b-a,wax)
  }
  for(let l=0;l<4;l++){
   let y=l*tall
   if(l!==3||s<0)B(s*15.016,y+.071,-.94,.143,.141,36.62,'#473632','metal')
   else for(let [a,b] of [[-19.19,-8.112],[-6.728,17.37]])B(15.016,y+.071,(a+b)/2,.143,.141,b-a,'#473632','metal')
   B(s*12.77,y+3.853,-.92,5.017,.292,36.857,chalk)
   for(let z of [-17.7,-13.51,-9.32,-5.13,-1.1,3.27,7.51,11.65,15.78]){
    B(s*12.181,y+3.672,z,.476,.027,2.163,'#e2edf9','lit')
    B(s*12.181,y+3.706,z,.585,.041,2.263,soft,'metal')
    for(let w of [12.802,11.561])C(s*w,y+3.694,z+1.435,.055,.024,'#afa794')
   }
   if(l){
    slab(s*12.649,-.87,5.225,36.731,l)
    B(10.22*s,y-.528,-6.081,.215,.912,18.341,stone,'stone')
   }
   // Perimeter openings, limestone spandrels, and a thin stainless steel rail.
   for(let z of [-15.016,-9.112,-3.208,2.696]){
    B(s*10.154,y+2.1,z,.531,4.22,.648,stone,'stone')
    B(s*9.877,y+2.1,z,.029,4.22,.041,'#746451','metal')
    for(let q of [-1,1])B(s*9.88,y+2.1,z+.244*q,.034,4.2,.019,'#ad9c87','metal')
    if(l===0)hit(10.14*s,z,.571,.666,l)
   }
   if(l){
    const gaps=l===2?(s===1?[[-15.092,-6.43],[-4.711,2.841]]:[[-6.495,2.841]]):[[-15.092,2.841]]
    for(let [a,b] of gaps)ledge(10.11*s,a,10.11*s,b,y,1.021)
    B(s*10.184,y+3.532,-6.141,.473,1.288,18.11,stone,'stone')
   }else{
    B(s*10.184,3.56,-6.157,.405,1.28,18.592,stone,'stone')
    for(let z of [-12.1,-6.17,-.274])grill(9.969*s,3.259,z,5.17,.312,90*s)
   }
   for(let z of [-13.14,-7.42,-1.738,4.717,10.791,15.54]){
    if(l===3&&s>0&&z===-7.42)continue
    let k=Math.round(z+18)*2+1+(s>0?1:0),dst=String(l+1)+'0'+String(k).padStart(2,'0')
    let X=15.021*s
    B(X,y+1.234,z,.141,2.482,1.342,'#6c382e','oak')
    B(X-.073*s,y+1.268,z,.033,2.525,.018,'#251b18')
    for(let a of [-.654,.654])B(X-.052*s,y+1.24,z+a,.102,2.49,.067,'#50261c','oak')
    B(X-.064*s,y+2.457,z,.044,.119,1.411,'#482c1f')
    B(X-.074*s,y+1.605,z+.343,.027,.907,.192,'#343841','glass')
    B(X-.116*s,y+1.033,z-.083,.067,.163,.127,silver,'metal')
    B(X-.152*s,y+1.081,z-.18,.072,.044,.201,silver,'metal')
    B(X-.029*s,y+1.712,z+1.156,.122,.221,.441,'#232d43')
    label(dst,X-.097*s,y+1.712,z+1.156,.416,.159,'#fff',90*s)
    B(X-.039*s,y+1.73,z-1.811,.123,.677,1.333,'#c8c8c6','metal')
    print((k+l)%2?'lowerHall17':'floorPlan17',X-.105*s,y+1.742,z-1.811,1.316,.668,90*s)
   }
  }
  // Symmetric pairs of lift doors. Entrances to the wings remain open.
  for(let l=0;l<4;l++){
   let y=l*tall
   B(14.026*s,y+1.983,6.92,2.194,3.968,7.998,'#bbaf9e','stone')
   B(12.947*s,y+1.912,6.887,.212,3.825,8.096,stone,'stone')
   hit(13.995*s,6.89,2.328,8.083,l)
   for(let end of [3.142,10.537]){
    B(11.625*s,y+1.81,end,2.742,3.651,.49,stone,'stone')
    hit(s*11.611,end,2.706,.445,l)
    B(10.303*s,y+1.808,end,.207,3.628,.613,'#e0d6c9','stone')
    B(10.279*s,y+.086,end,.298,.157,.672,black)
   }
   for(let z of [5.011,8.543]){
    B(12.738*s,y+1.191,z,.256,2.39,1.918,'#4c4c4b','metal')
    for(let u of [-1,1]){
     B(12.581*s,y+1.153,z+.412*u,.107,2.288,.813,'#827e79','metal')
     B(12.507*s,y+1.191,z+.886*u,.159,2.385,.139,'#6e6c69','metal')
    }
    B(12.488*s,y+2.329,z,.171,.092,1.877,'#726862','metal')
    B(12.723*s,y+2.564,z,.35,.199,.335,'#665443','metal')
    B(12.523*s,y+2.564,z,.123,.142,.262,'#1d2022','glass')
    label('▲ '+(l+1),12.455*s,y+2.561,z,.224,.084,'#ff8742',90*s)
    B(12.695*s,y+1.112,z+1.092,.33,.49,.141,'#797876','metal')
    for(let dy of [-.09,.056])B(12.503*s,y+1.104+dy,z+1.091,.073,.069,.071,'#cff5ff','lit')
    spot(s*11.689,y+3.489,z,.077);spot(s*12.184,y+3.489,z+.725,.053)
   }
   B(s*12.682,y+1.562,6.918,.334,1.171,1.262,'#8e8a85','metal')
   print('poster17',s*12.507,y+1.561,6.926,1.203,1.071,s*90)
   label('Poster',s*12.806,y+2.463,6.928,1.163,.328,'#4d4542',s*90)
   label('海 报 展 示 栏',s*12.806,y+2.201,6.928,1.136,.143,'#574c47',s*90)
   slats(s*11.541,y+3.589,6.777,2.665,7.336,false,.128,.11)
   for(let z of [3.862,5.739,6.825,8.811,9.784])spot(12.214*s,y+3.523,z,.073)
   // Return pier at the front, blue wayfinding plaque and a recessed black monitor.
   print('elev17',10.182*s,y+1.585,10.538,.595,.816,s*90)
   B(10.736*s,y+1.73,10.851,.774,.131,.018,'#d6e1ee','metal')
   label('电 梯 厅',10.744*s,y+1.737,10.866,.571,.115,'#27558a')
   B(s*11.498,y+1.596,3.417,2.23,1.185,.089,'#1d1d22','metal')
   B(s*11.498,y+1.609,3.468,2.153,1.11,.046,'#141519','glass')
   for(let [x,c] of [[10.267,'#77959e'],[11.523,'#556575']])B(x*s,y+.091,3.465,1.224,.119,.074,c)
   for(let zz of [1.159,-4.19]){
    B(s*10.514,y+.141,zz,.294,.28,.459,'#263634')
    label('← 安全出口',s*10.356,y+.23,zz,.423,.13,'#9cffe1',s*90,'#124632')
   }
  }
  for(let z of [2.71]){
   print('hallTwin17',9.842*s,1.616,z,.523,.59,s*90)
  }
  print('hallBlue17',s*10.806,1.545,10.801,.537,.842)
 }
 // The bridge above the front of the hall is deliberately open on its inner edge.
 for(let l=1;l<4;l++){
  let y=l*tall
  slab(0,10.142,20.124,14.473,l)
  slab(0,-17.264,20.126,4.055,l)
  ledge(-10.159,2.99,10.159,2.99,y,.988)
  if(l!==2)ledge(-10.159,-15.269,l===3?7.174:4.639,-15.269,y,1.008)
  if(l===2)ledge(4.69,-15.286,9.917,-15.286,y,1.023)
  B(0,y-.456,2.976,20.572,.934,.206,stone,'stone')
  if(l!==1)B(0,y-.412,-15.197,20.571,.862,.213,stone,'stone')
  B(0,y+3.86,10.15,20.248,.226,14.482,wax)
  B(0,y+3.87,-17.347,20.228,.232,4.112,chalk)
  for(let side of [-1,1]){
   for(let k=0;k<3;k++){
    let x=(k*3.111+1.045)*side
    B(x,y+1.195,-19.142,1.341,2.419,.152,k%2?'#744434':'#7e3b30','oak')
    B(x+.387,y+1.586,-19.031,.204,.816,.062,'#26343c','glass')
    B(x-.424,y+1.077,-19.037,.294,.048,.14,soft,'metal')
    if(k===1)print('lowerHall17',x+1.515*side,y+1.735,-19.044,1.523,.806)
    B(x,y+3.711,-17.136,.634,.129,1.515,'#daeaf8','lit')
   }
   for(let j=0;j<4;j++)for(let k=0;k<3;k++)spot(side*(1.361+j*2.511),y+3.732,4.889+4.81*k)
  }
 }
 // Reflective foyer, sliding glass doors and the ceiling grille.
 slats(0,3.833,11.442,15.212,12.161,false,.162,.184)
 B(0,3.765,5.418,15.317,.171,.193,stone,'stone')
 for(let x of [-6.967,-4.109,-1.463,1.463,4.109,6.967])for(let z of [6.75,9.171,11.738,14.255,16.32])spot(x,3.729,z,.077)
 for(let s of [-1,1]){
  B(8.188*s,3.88,10.291,4.03,.15,14.339,wax)
  B(8.333*s,1.784,6.44,.511,3.62,.692,stone,'stone')
  B(8.333*s,.074,6.44,.523,.143,.698,plinth)
  for(let dx of [-.165,.162])B((8.333+dx)*s,1.838,6.793,.024,3.632,.019,'#58493e','metal')
  hit(8.334*s,6.44,.541,.722,0)
  for(let j=0;j<3;j++)spot(s*8.991,3.782,8.113+3.081*j,.102)
  // Limestone columns, round bronze skirting, a camera and warning placard.
  C(s*4.43,1.924,10.32,.669,3.848,'#dfd2be','stone')
  C(s*4.43,.043,10.32,.688,.086,plinth,'metal')
  for(let j=1;j<=4;j++)C(s*4.43,.779*j,10.32,.67,.006,'#b8a996')
  C(s*4.43,3.822,10.32,.71,.073,stone,'stone')
  C(s*4.43,3.623,11.171,.076,.11,'#b3b3b1')
  O(s*4.43,3.556,11.171,.099,.073,.099,'#34363b','glass')
  const tx=5.48*s,tz=10.286
  for(let j of [-1,1]){
   B(tx,.279,tz+.154*j,.365,.566,.021,'#efb11d','paint',0,-j*31)
   B(tx,.051,tz+.287*j,.421,.079,.063,'#be8819')
  }
  B(tx,.535,tz,.402,.067,.112,'#ebae23')
  label('⚠',tx,.356,tz+.153,.207,.172,'#3e2c18')
  label('小心地滑',tx,.19,tz+.239,.324,.07,'#201c14')
  label('CAUTION',tx,.129,tz+.277,.271,.039,'#201c14',0,'',700,'Arial')
  hit(tx,tz,.399,.568)
  // Short off-white reception counters flanking the vestibule.
  B(s*9.43,.567,14.472,1.095,1.139,3.095,'#eee9dc')
  B(s*9.43,.058,14.472,1.178,.112,3.132,'#504035')
  B(s*9.43,1.124,14.472,1.179,.066,3.131,'#fcf7e6','stone')
  hit(s*9.43,14.472,1.174,3.142)
  for(let j=0;j<4;j++){
   B(s*9.33,1.178+j*.016,14.408,.34,.012,.481,j%2?'#303641':'#ede5db','paint',j*4)
  }
  B(s*9.47,1.348,14.929,.074,.356,.511,'#212124','metal')
  for(let j=0;j<4;j++){
   if(j===0)continue
   B(s*(.901+1.862*j),1.985,17.372,1.835,3.769,.045,'#aec8cf','sky')
   B(s*(1.791+1.862*j),1.954,17.272,.095,3.861,.166,'#463f3b','metal')
   B(s*(.901+1.862*j),1.227,17.286,1.842,.094,.018,'#facb76')
  }
  for(let y of [.123,2.539,3.79])B(4.954*s,y,17.25,4.823,.128,.143,'#463f3b','metal')
  B(s*2.491,1.446,17.088,.089,2.923,.126,'#54483b','metal')
  B(s*1.24,3.352,17.24,2.499,.895,.152,'#aac1c3','sky')
  B(s*1.284,2.959,17.088,2.556,.149,.144,'#4c453e','metal')

 }
 B(0,3.027,17.036,1.21,.354,.23,'#304235')
 label('←  安全出口  EXIT',0,3.031,16.907,1.091,.19,'#c9ffe4',180,'#156043')
 B(0,.008,16.205,5.417,.016,1.576,'#625b52','cloth')
 // Open central lightwell. A recessed skylight is framed by rows of downlights.
 slats(0,16.457,-6.189,20.528,18.167,true,.193,.174)
 for(let s of [-1,1])slats(s*11.926,16.146,-6.193,6.098,18.056,true,.182,.127)
 B(0,16.282,-6.041,5.026,.289,4.073,'#514f4d','metal')
 B(0,16.116,-6.041,4.729,.079,3.789,'#fffffe','sky')
 for(let j=-2;j<=2;j++)B(.817*j,16.048,-6.041,.044,.092,3.87,silver,'metal')
 for(let j=-1;j<=1;j++)B(0,16.061,-6.041+.927*j,4.755,.069,.041,'#9e9e9d','metal')
 for(let j=-4;j<=4;j++)for(let k=-3;k<=3;k++)if(abs(j)>1||abs(k)>1)spot(j*2.026,16.351,-6.186+k*2.449,.098)


 // The projection wall and the atrium stairs are deliberately off-centre.
 B(-2.759,4.122,-6.603,14.912,8.246,.418,'#d6c7b3','stone')
 B(-2.756,7.876,-6.458,14.842,.046,.205,'#b3a38f','metal')
 B(-2.756,.049,-6.359,14.889,.089,.142,plinth,'metal')
 B(-2.756,4.204,-6.298,9.294,5.167,.171,'#1a191d','metal')
 B(-2.756,4.204,-6.182,9.134,5.029,.066,'#201e20','off')

 for(let s of [-1,1]){
  let x=-2.756+s*4.959
  B(x,3.718,-6.337,.164,.977,.103,'#84807d','metal')
  for(let n=-4;n<=4;n++)B(x+.0145*n,3.72,-6.281,.004,.88,.011,'#343430')
  B(x,3.003,-6.341,.165,.281,.115,'#bfb2a3','metal')
  B(x,3.004,-6.275,.058,.076,.031,'#656562')
 }
 // College lettering printed on independently built freestanding display plinths.
 function boardWord(x,z,w,text,caption,color,h=.627){
   B(x,.146,z,w,.285,.382,color)
   B(x,.018,z,w+.064,.037,.434,'#363131','metal')
   B(x,.288,z,w+.021,.034,.397,color)
   label(caption,x,.153,z+.196,w-.136,.196,'#f7eae4')
   for(let j=0;j<5;j++)label(text,x,.297+h*.491,z-.032+.031*j,w-.142,h,j===4?'#f1ece4':'#ab998d',0,'',900,'Arial')
   hit(x,z,w,.399)
 }
 boardWord(-6.42,-5.883,5.692,'FITI HUB','复旦大学　信息与通信工程','#9d1d29',.774)
 boardWord(.965,-5.929,5.042,'Hello World','复旦大学计算与智能创新学院','#1e3161',.713)
 B(-2.395,.17,-5.308,2.696,.341,.446,'#1a254a')
 label('生 物 医 学 工 程',-2.396,.169,-5.077,2.243,.158,'#f9eee1')
 B(-2.395,.568,-5.319,2.409,.509,.136,'#ededde')
 print('bme17',-2.395,.536,-5.246,2.42,.552)
 hit(-2.395,-5.316,2.727,.59)
 for(let [x,y,z,c] of [[-9.397,.593,-5.797,'#aa2336'],[3.749,.598,-5.847,'#a02129'],[-8.553,.654,-5.721,'#bd2334']]){
  O(x-.141,y+.183,z,.24,.233,.118,c);O(x+.141,y+.183,z,.24,.233,.118,c)
  B(x,y,z,.542,.541,.156,c,'paint',0,0,45)
 }
 // Lower run and return run beside the screen. All landings are walkable.
 const steps17=[[8.514,0,-6.4,-15.24],[5.934,1,-15.24,-6.4],[8.514,2,-6.4,-15.24]]
 function riseAt(s){
  return clamp(s/3.69,0,1)*2.1+clamp((s-5.15)/3.69,0,1)*2.1
 }
 for(let [x,l,a,b] of steps17){
  const direction=Math.sign(b-a)
  const Y=l*tall
  for(let j=0;j<2;j++){
   const s=j*5.15
   for(let i=0;i<13;i++){
    let len=3.69/13,h=(i+1)*2.1/13,n=a+direction*(s+(i+.5)*len)
    B(x,Y+2.1*j+h-.129,n,2.505,.255,len+.002,'#d9cbbb','stone')
    B(x,Y+2.1*j+h+.002,n-direction*.095,2.48,.008,.026,'#91816c','metal')
    B(x,Y+2.1*j+h+.004,n-direction*.036,2.48,.009,.013,'#9d8a77')
   }
   B(x,Y+2.1*j+.766,a+direction*(s+1.845),2.49,.267,4.268,'#c7b7a0','stone',0,-direction*29.643)
  }
  B(x,Y+2.1-.138,(a+b)/2,2.489,.281,1.51,'#d9cdbc','stone')
  for(let e of [-1,1]){
   let X=x+e*1.189
   for(let j=0;j<=10;j++){
    let s=j*.87
    C(X,Y+riseAt(s)+.464,a+direction*s,.018,.932,'#a49988','metal')
   }
   for(let [h,r] of [[.891,.031],[.477,.014],[.29,.013]]){
    for(let [q,v] of [[0,3.69],[3.69,5.15],[5.15,8.84]])tube(X,Y+riseAt(q)+h,a+direction*q,X,Y+riseAt(v)+h,a+direction*v,r)
   }
  }
 }
 B(5.957,1.069,-6.722,2.464,2.152,.313,'#cfbea8','stone')
 B(5.951,3.102,-10.548,2.471,2.161,.241,stone,'stone')
 B(5.891,1.847,-6.52,.678,.536,.116,'#c4362e')
 print('fire17',5.891,1.849,-6.454,.624,.48)
 B(5.965,.183,-6.529,2.513,.368,.117,'#897765')
 // Platform at the head of the return stair. The third level is furnished.
 slab(-2.726,-10.827,14.861,8.859,2)
 B(-2.733,8.14,-6.466,14.852,.569,.249,stone,'stone')
 ledge(-10.085,-6.324,4.733,-6.324,8.4,.956)
 ledge(4.692,-15.34,4.692,-8.012,8.4,.889)
 slab(7.391,-5.541,5.544,1.762,2)
 ledge(4.69,-6.36,4.69,-4.766,8.4,.899)
 ledge(4.69,-4.763,10.276,-4.763,8.4,.964)
 B(-2.736,1.971,-14.867,14.87,4.06,.237,'#e6dbca','stone')
 B(4.572,4.193,-10.832,.216,8.391,8.622,'#d9cfc0','stone')
 // A continuous barrier protects each upper edge; the cut-outs follow the stair entrances.
 for(let l=1;l<=3;l++){
  for(let s of [-1,1]){
   if(l===2)continue
   B(s*10.104,4.2*l+.615,-6.033,.109,.807,17.798,stone,'stone')
  }
 }


 // Reading lounge overlooking the main hall, with timber work tables, fabric seats
 // and planter screens. There is a clear aisle along the back wall and stairs.
 const teal='#275861',rose='#884640',rust='#bb5135',cafe='#895642',smoke='#647574',pale='#a68f7c'
 const hues=[teal,rose,rust,smoke,cafe],oak='#ce9664',oakEdge='#b88155'
 const Y=tall*2
 function pot(x,y,z,r,seed=1){
   put('t',x,y+r*.756,z,r,1.51*r,r,'#efe6da')
   C(x,y+r*1.546,z,r*.935,.018,'#53382b')
   for(let k=0;k<15;k++){
    let a=k*2.39961+1.756*seed,d=r*(.34+.886*(k%9/9)),h=r*(.87+.557*sin(2.34*k)+1.72*(1-d/(1.42*r)))
    let X=x+cos(a)*d,Z=z+sin(a)*d,top=y+1.46*r+h
    tube(x,y+1.46*r,z,X,top,Z,.0059,'#52623b','paint')
    put('leaf',X,top,Z,r*.51,r*.794,r*.138,['#365438','#678351','#284630','#427043','#597633'][k%5],'paint',a/D,0,55*sin(a))
   }
 }
 function seat(x,z,a,c,wood=false,y=Y){
   const u=cos(a*D),v=sin(a*D),p=(xx,zz)=>[x+xx*u-zz*v,z+xx*v+zz*u]
   let leg=wood?'#935e40':'#33353a'
   for(let s of [-1,1])for(let t of [-1,1]){
    const [x1,z1]=p(.231*s,t*.226),[x2,z2]=p(.172*s,t*.173)
    tube(x1,y+.004,z1,x2,y+.422,z2,wood?.033:.016,leg,wood?'oak':'metal')
   }
   B(x,y+.423,z,.523,.08,.501,c,'cloth',a)
   O(x,y+.457,z,.287,.065,.267,c,'cloth',a)
   for(let j=-4;j<=4;j++){
    let t=j*.347
    let [X,Z]=p(.294*sin(t),-.244*cos(t))
    let b=wood?.797:.664
    if(wood){
     B(X,y+.747,Z,.111,.141,.049,'#b17d51','oak',a+t/D)
     if(j%3===0)B(X,y+.562,Z,.033,.278,.041,'#985638','oak',a+t/D)
    }else{
     const h=.351+.105*cos(t)
     B(X,y+.416+h*.5,Z,.127,h,.055,c,'cloth',a+t/D)
     O(X,y+.399+h,Z,.074,.039,.051,c,'cloth',a+t/D)
    }
   }
   hit(x,z,.424,.431,Math.round(y/tall))
 }
 function little(x,z,r=.403){
  C(x,Y+.026,z,.251,.045,black,'metal')
  C(x,Y+.343,z,.033,.666,silver,'metal')
  C(x,Y+.686,z,r,.054,wax,'stone')
  hit(x,z,r*1.79,r*1.79,2)
 }
 function desk(x,z,w,d,h=.748){
  B(x,Y+h-.031,z,w,.061,d,oak,'oak')
  for(let s of [-1,1])for(let t of [-1,1]){
   B(x+s*(w*.5-.106),Y+(h-.067)*.5,z+t*(d*.5-.088),.061,h-.067,.056,oakEdge,'oak')
  }
  for(let s of [-1,1])B(x,Y+h-.106,z+s*(.5*d-.107),w-.134,.105,.051,oakEdge,'oak')
  B(x+.22,Y+h+.006,z,.162,.012,.078,soft,'metal')
  B(x-.207,Y+h+.006,z,.162,.012,.078,soft,'metal')
  hit(x,z,w,d,2)
 }
 for(let i=0;i<4;i++){
  let x=-8.974+1.948*i
  little(x,-7.781,.341)
  seat(x-.511,-7.103,-127,hues[(i+1)%5])
  seat(x+.49,-7.104,130,hues[(i+3)%5])
  seat(x-.014,-8.372,1,hues[(i+2)%5])
 }
 desk(2.203,-8.671,1.226,3.071)
 for(let j=-1;j<=1;j++){
  seat(1.324,-8.612+j*1.007,-89,hues[1+j])
  seat(3.126,-8.687+j*1.007,92,hues[3-j])
 }
 seat(2.187,-10.48,0,teal)
 // The centre aisle stays clear for passing people.
 for(let k=0;k<6;k++){
   let x=-9.336+1.293*k
   pot(x,Y,-9.674,.144,k);hit(x,-9.674,.198,.192,2)
 }
 for(let j=0;j<=2;j++){
   let x=-7.764+3.164*j
   desk(x,-12.414,2.259,.938)
   for(let s of [-1,1])for(let i of [-1,0,1])seat(x+i*.682,-12.436+.701*s,s>0?180:0,'#a87348',true)
   B(x,Y+.963,-12.414,.037,.401,.792,'#efede1','metal')
   B(x-.281,Y+.758,-12.459,.213,.019,.267,wax,'paint',8)
   B(x+.351,Y+.759,-12.428,.152,.023,.201,'#406278','paint',-7)
 }
 for(let x of [-9.221,-6.175,-3.057,.171,3.797]){
   B(x,Y+.305,-12.368,.352,.548,2.523,wax,'metal')
   B(x,Y+.605,-12.368,.379,.054,2.534,'#ededdf','metal')
   B(x,Y+.124,-12.368,.359,.152,2.552,'#cc854c','oak')
   for(let k=0;k<5;k++)pot(x,Y+.612,-13.394+k*.509,.131,k)
   hit(x,-12.369,.362,2.486,2)
 }
 desk(1.848,-12.26,1.511,.79)
 for(let s of [-1,1])for(let n of [-1,1])seat(1.848+.382*n,-12.26+s*.692,s>0?179:1,hues[2+s-n])
 for(let l of [1,2,3]){
  for(let s of [-1,1]){
   let x=s*8.51,z=8.264
   B(x,tall*l+.446,z,1.084,.888,.534,'#efeae4')
   for(let n=0;n<3;n++)pot(x-.363+n*.371,tall*l+.883,z,.138,n)
   hit(x,z,1.091,.583,l)
  }
  for(let k=0;k<2;k++){
   let x=k?6.193:-5.86
   B(x,tall*l+1.86,17.325,3.991,1.523,.093,'#bdc7c8','metal')
   print(k?'floorPlan17':'lowerHall17',x,tall*l+1.872,17.273,3.927,1.461,180)
   B(x*.32,tall*l+1.244,17.36,1.523,2.461,.161,'#783220','oak')
  }
 }
 // A small recreation area at the level across from the lounge.
 function pingPong(x,z,l){
   let y=l*tall
   B(x,y+.741,z,2.745,.048,1.517,'#2c578b','paint')
   B(x,y+.772,z,2.735,.006,.012,'#ffffff')
   for(let s of [-1,1]){
    B(x,y+.772,z+s*.752,2.749,.009,.018,'#ffffff')
    B(x+s*1.357,y+.772,z,.022,.009,1.51,'#ffffff')
    for(let t of [-1,1])B(x+s*.972,y+.349,z+t*.588,.069,.711,.067,black,'metal')
   }
   B(x,y+.847,z,.026,.153,1.716,black,'cloth')
   B(x,y+.921,z,.028,.019,1.731,'#f4f5ed')
   hit(x,z,2.74,1.536,l)
 }
 pingPong(4.941,5.683,2)
 B(-2.021,Y+.155,3.487,4.172,.296,.446,'#343434','metal')
 label('DataSalon',-2.037,Y+.708,3.225,4.16,.882,'#81243a',180,'',900,'Arial')
 hit(-2.021,3.488,4.197,.461,2)


 // E4006. X is measured from the door wall, Z from the front of the first cabinet.
 // The dimensions and two lenses come from corresponding corners in both images.
 function assembleLab17(){
  const W=labWidth,F=labFront,R=labBack,depth=F-R,M=(R+F)/2
  const ivory='#e9e8e5',lock='#464749',ice='#e5e7e6',tin='#999c9c',trim='#b7b8b8',ash='#b5b2a9',iron='#414244',ink='#242425',rubber='#18191c',grey='#62676a',walnut='#582f2d',edge='#392529',red='#97534f',wood='#b3a288',corn='#d8cfb8'
  const home=new T.Matrix4().makeTranslation(labX,labY,labZ)
  function blockAt(x,z,w,d){hit(x+labX,z+labZ,w,d,3)}
  function subframe(x,y,z,a,fn){
   const old=basis
   let m=new T.Matrix4().makeRotationY(-a*D);m.setPosition(x,y,z)
   basis=old?old.clone().multiply(m):m
   fn();basis=old
  }
  function imageLab(id,x,y,z,w,h,kind='image',a=0,tint='#ffffff'){
   const [l,v,s,t]=photoRects17[id]
   put('plane',x,y,z,w,h,1,tint,kind,a,0,0,null,[l,v-t,s,t])
  }
  function wire(q,r=.006,c='#29292c',mat='paint',n=15){
   const s=new T.CatmullRomCurve3(q.map(p=>new V(...p))).getPoints(n)
   for(let j=1;j<s.length;j++)tube(...s[j-1].toArray(),...s[j].toArray(),r,c,mat)
  }
  function softPanel(){
   const s=new T.Shape(),r=.135,t=.5-r
   s.moveTo(-t,-.5);s.lineTo(t,-.5);s.quadraticCurveTo(.5,-.5,.5,-t);s.lineTo(.5,t);s.quadraticCurveTo(.5,.5,t,.5)
   s.lineTo(-t,.5);s.quadraticCurveTo(-.5,.5,-.5,t);s.lineTo(-.5,-t);s.quadraticCurveTo(-.5,-.5,-t,-.5)
   return new T.ExtrudeGeometry(s,{depth:.844,curveSegments:4,bevelThickness:.078,bevelSize:.02,bevelSegments:2}).translate(0,0,-.422)
  }
  shapes.round=softPanel()
  shapes.peb=new T.IcosahedronGeometry(1,0)
  shapes.cup=new T.CylinderGeometry(1,.817,1,17,1,true)
  shapes.rim=new T.TorusGeometry(1,.133,6,18)
  shapes.small=new T.CylinderGeometry(1,1,1,8)
  const slab17=(x,y,z,w,h,d,c,mat='paint',a=0,p=0,t=0)=>put('round',x,y,z,w,h,d,c,mat,a,p,t)
  const peg=(x,y,z,r,h,c,mat='paint')=>put('small',x,y,z,r,h,r,c,mat)
  groupKey='@';basis=home
  // Walls and skirting. Opening in the east gallery is a real portal with a threshold.
  B(W/2,-.117,M,W+.075,.223,depth+.1,'#c2bfb7')
  put('plane',W/2,.001,M,W+.015,depth+.025,1,'#b8b4a9','linoleum',0,-90)
  B(W/2,4.199,M,W+.08,.134,depth+.11,'#e2dfd9')
  for(let v of [R-.057,F+.057]){
   B(W/2,2.08,v,W+.24,4.18,.135,ivory)
   B(W/2,.055,v,W,.102,.168,grey,'enamel')
  }
  for(let x of [0,W])for(let z of [-4.644,2.722,-12.369]){
   B(x+(x===0?.158:-.158),2.056,z,.337,4.127,.572,ivory)
   B(x+(x===0?.163:-.163),.063,z,.373,.126,.605,grey)
   blockAt(x+(x===0?.158:-.158),z,.374,.594)
  }
  for(let z of [-2.644,-10.02]){
   B(-.122,2.817,z,.186,.53,1.253,'#383638','glass')
   for(let j of [-1,1]){
    B(-.115,1.531,z+.687*j,.36,3.073,.075,walnut,'oak')
    B(-.283,1.526,z+.682*j,.09,3.076,.131,edge,'oak')
    B(.009,1.53,z+.689*j,.131,3.071,.086,edge,'oak')
   }
   for(let h of [2.469,3.036])B(-.109,h,z,.369,.086,1.445,edge,'oak')
   for(let k of [0,1,2])B(-.196,2.814+k*.047,z,.086,.013,1.334,grey)
  }
  B(-.039,1.232,-10.02,.1,2.471,1.282,walnut,'oak')
  B(.027,1.539,-10.226,.046,.842,.222,'#474546','glass')
  B(.042,1.371,-9.813,.02,.302,.159,'#ceccc2')
  B(.073,1.042,-9.51,.069,.137,.158,tin,'metal')
  B(.126,1.031,-9.592,.066,.031,.175,iron,'metal')
  B(-.168,.006,-2.644,.482,.02,1.348,'#8d8d87','metal')
  // Hall-side plaque. Only the room number and its function, without any personal notices.
  B(-.421,1.711,-1.47,.069,.338,.684,'#183859','enamel')
  B(-.455,1.71,-1.787,.035,.33,.034,'#84abcc','metal')
  label('E4006',-.466,1.763,-1.456,.555,.176,'#fff',90)
  label('实 验 室',-.466,1.622,-1.456,.388,.094,'#c6e3f4',90)
  label('E4006',.056,2.333,-1.669,.469,.14,'#ffffff',-90,'#294368')
  B(-.418,1.124,-1.799,.091,.217,.104,iron,'metal')
  B(-.468,1.167,-1.799,.016,.018,.074,'#99e2c4','lit')
  B(-.441,2.813,-2.644,.211,.115,1.472,'#812f30','enamel')
  label('E4006   /   LAB',-.559,2.812,-2.641,1.281,.107,'#fff',90)
  // A small projecting blade is legible on the approach from the stair landing.
  B(-.789,2.539,-3.664,.832,.291,.037,'#1f405f','enamel')
  B(-.786,2.683,-3.664,.846,.027,.046,'#ccd2d2','metal')
  for(let side of [-1,1])label('E4006',-.778,2.536,-3.664+side*.024,.712,.225,'#ffffff',side<0?180:0)
  groupKey='!';basis=null
  B(0,1.219,.614,.061,2.415,1.22,walnut,'oak')
  for(let s of [-1,1]){
   B(.034*s,1.571,.324,.023,1.146,.266,edge,'oak')
   B(.049*s,1.571,.324,.013,1.07,.214,'#3b4146','glass')
   B(.037*s,1.045,1.137,.024,.212,.094,tin,'metal')
   B(.071*s,1.082,1.137,.069,.049,.05,grey,'metal')
   B(.116*s,1.084,1.066,.038,.033,.176,tin,'metal')
   B(.037*s,2.328,.341,.041,.121,.358,'#7e7c79','metal')
  }
  groupKey='@';basis=home
  B(-.044,.062,.467,.122,.109,4.702,'#615d5c')
  B(-.046,.062,-8.325,.126,.109,9.833,'#615d5c')
  // Tall black-framed windows, paired sashes and gathered curtains on the outer wall.
  B(W+.191,.359,M,.381,.719,depth,'#e3e2de')
  B(W+.185,3.742,M,.369,.91,depth,ice)
  B(W-.071,.736,M,.362,.066,depth,'#c9c8c0','enamel')
  B(W-.012,.058,M,.079,.109,depth,grey)
  for(let [a,b] of [[R,-11.608],[-11.608,-5.116],[-5.116,1.278],[1.278,F]]){
   let n=b-a,u=(b+a)/2,span=n-.527
   B(W+.355,2.018,u,.076,2.691,n,'#2e3439','window')
   for(let v of [a,b]){
    B(W+.004,2.013,v,.541,2.611,.543,ivory)
    B(W-.108,3.313,v,.279,.439,.652,'#e8e5df')
   }
   let count=n<2?1:n<5?3:4
   for(let j=0;j<=count;j++){
    let z=u+span*(j/count-.5)
    B(W+.165,2.062,z,.179,2.603,.13,'#252529','enamel')
    if(j===count)continue
    B(W+.161,2.956,z+span/count/2,.15,.117,span/count,rubber,'enamel')
    B(W+.163,2.718,z+span/count/2,.114,.046,span/count,ink,'enamel')
    let v=z+.279
    for(let k=0;k<11;k++){
     let dz=(k-5)*.051
     B(W-.36-.043*cos(k*2.651),1.976,v+dz,.09,2.5,.079,k%2?'#49454a':'#5d5c5f','curtain',k%2?25:-26)
    }
    imageLab('labCurtain',W-.459,1.986,v,.51,2.507,'curtain',90,'#989394')
    if(j%2===1)imageLab('labTrack',W+.032,2.953,z+span/count/2,.928*span/count,.487,'curtain',90,'#6f727a')
   }
   B(W-.392,3.341,u,.091,.103,n,grey,'metal')
  }


  // Exposed slab beams, hanging cleats, foil-jacketed trunk and the side take-offs.
  for(let v of [-12.381,-4.644,2.627,F-.19]){
   B(W/2,3.868,v,W,.493,.411,'#deddd8')
   B(W/2,3.619,v,W,.023,.402,'#d3d1cf')
  }
  for(let x of [.124,4.6,8.965,W-.18]){
   B(x,3.979,M,.379,.323,depth,'#e5e4e0')
   B(x,3.804,M,.408,.065,depth,'#deddd9')
  }
  const chrome='#b7b9ba',bar='#7f8283',foil='#cbc9c5'
  function trunk(x,z,l,a=0,h=3.49,size=.754){
   subframe(x,h,z,a,()=>{
    let n=Math.ceil(l/1.32),p=l/n
    for(let k=0;k<n;k++){
     let t=(k+.5-n*.5)*p
     B(t,0,0,p-.006,.393,size,foil,'foil')
     for(let side of [-1,1]){
      imageLab(k%2?'labFoilR':'labFoil',t,0,(size*.5+.004)*side,p-.019,.384,'foil',side===1?0:180,'#e4e4e3')
      for(let q of [-1,1])tube(t+q*p*.482,.155*q,side*(size/2+.011),t,-.018,side*(size/2+.014),.004,'#b8bac0','metal')
     }
     B(t-.5*p,0,0,.026,.425,size+.024,k%2?bar:tin,'metal')
     if(k%2===0){
      B(t,-.227,0,.057,.044,size+.213,bar,'metal')
      for(let s of [-1,1]){
       peg(t,.281,s*(size/2+.057),.009,1.038,bar,'metal')
       peg(t,-.256,s*(size/2+.057),.021,.023,iron,'metal')
      }
     }
    }
   })
  }
  trunk(W*.5,-5.593,W,0,3.532)
  trunk(5.432,-.008,10.529,90,3.522,.765)
  trunk(5.432,-9.601,7.348,90,3.524,.678)
  trunk(9.329,-10.012,7.61,0,3.533,.577)
  trunk(2.727,2.485,5.218,0,3.53,.604)
  for(let z of [-11.018,-3.099,4.48]){
   tube(.06,3.827,z,W-.981,3.827,z,.032,red)
   for(let x of [.86,2.917,4.644,6.67,8.926,11.142]){
    peg(x,3.978,z,.014,.306,'#954843')
    peg(x,3.75,z,.041,.077,'#8c4b3f','enamel')
    peg(x,3.704,z,.023,.034,'#9b9990','metal')
   }
  }
  for(let x of [2.173,8.039,11.71]){
   tube(x,3.724,R+.121,x,3.724,F-.134,.034,'#934447')
   for(let j=-6;j<=2;j++){
    let v=2.153*j+.279
    tube(x,3.698,v-.045,x,3.698,v+.045,.048,red,'enamel')
    peg(x,3.91,v,.009,.409,chrome,'metal')
   }
  }
  for(let x of [1.66,6.158,10.784,11.18]){
   const r=x===11.18?.033:.052,z0=R+.561,z1=F-.553,h=x===1.66?3.161:3.207
   tube(x,h,z0,x,h,z1,r,'#454747','metal')
   for(let v of [-12.149,-9.099,-6.762,-4.123,-2.251,.188,1.924,4.297]){
    tube(x,h,v-.026,x,h,v+.026,r+.013,'#85867c','metal')
    peg(x,(4.112+h)*.5,v,.006,4.112-h,'#6e716f','metal')
   }
  }
  for(let v of [-12.782,-4.914,-.41,5.29]){
   for(let k=0;k<2;k++){
    let z=v+k*.168,h=3.213+k*.041
    tube(1.661,h,z,W-.385,h,z,.039,iron,'metal')
    for(let j=0;j<6;j++){
     let x=2.166+j*2.001
     tube(x,h,z,x+.079,h,z,.052,bar,'metal')
     if(!k)peg(x,3.683,z,.007,.955,grey,'metal')
    }
    wire([[.038,3.743,z],[.219,3.613,z],[.966,h+.052,z],[1.37,h,z],[1.672,h,z]],.041,lock,'metal',10)
   }
  }
  for(let x of [1.045,3.53,7.249,9.724,12.618]){
   for(let j=0;j<6;j++){
    const z=4.713-3.291*j
    B(x,3.984,z,.178,.085,1.333,trim,'enamel')
    B(x,3.924,z,.138,.053,1.263,'#fffdf4','lit')
    for(let k of [-1,1])peg(x,4.039,z+.526*k,.014,.191,trim,'metal')
   }
  }
  // Fan-coil units with intake louvers, condensate lines and a suspended cable tray.
  for(let [x,z,a] of [[2.778,-9.002,0],[11.885,-6.049,90],[11.768,.645,90],[3.122,3.463,0],[7.326,-11.991,0],[7.773,1.818,0]]){
   subframe(x,3.256,z,a,()=>{
    B(0,0,0,1.431,.46,1.108,'#cacac3','enamel')
    B(0,-.222,0,1.512,.067,1.172,'#c4c3b7','enamel')
    B(0,-.267,0,1.209,.036,.963,'#555756')
    for(let k=-8;k<=8;k++)B(0,-.299,k*.052,1.196,.019,.028,'#aaa99c','enamel',0,-22)
    for(let s of [-1,1]){
     B(0,-.309,s*.511,1.333,.028,.107,'#a8a79f','enamel',0,s*22)
     B(s*.653,-.125,.56,.068,.067,.036,'#8c8885','metal')
     B(s*.48,.02,.559,.334,.164,.011,'#b0b0a8')
     for(let q of [-1,1])peg(s*.681,.392,q*.501,.014,.98,tin,'metal')
    }
    wire([[-.711,.071,.36],[-.828,.063,.387],[-.936,-.081,.303],[-1.271,-.069,.303]],.023,'#dddcd4','enamel',9)
    wire([[.699,.016,.445],[.785,-.03,.36],[.952,-.171,.36],[1.072,.067,.35]],.013,ivory,'enamel',9)
   })
  }
  for(let z of [-8.062,.907]){
   B(6.61,3.163,z,12.791,.047,.318,'#90928f','metal')
   for(let s of [-1,1])B(6.61,3.232,z+.145*s,12.811,.117,.025,'#858886','metal')
   for(let j=0;j<8;j++){
    let x=.559+1.708*j
    B(x,3.119,z,.046,.058,.406,tin,'metal')
    for(let s of [-1,1])peg(x,3.62,z+s*.186,.007,1.033,bar,'metal')
   }
  }


  // Shared storage. The first bay is open, the second closed. The lower doors
  // are set forward and carry dark recessed pulls. All 11 bays have backs.
  const xStart=2.378,bayW=.891,rowWidth=bayW*11,Hcab=1.257
  const dry='#dcdbd7',dim='#bfc0bf',foot='#575958'
  const labRows=[0,-4.405,-8.81]
  function storage(z,j){
   const x=xStart+rowWidth/2
   B(x,.033,z-.191,rowWidth-.056,.065,.314,foot)
   B(x,.648,z-.359,rowWidth,1.162,.022,dim)
   B(x,Hcab-.019,z-.179,rowWidth+.055,.038,.416,ivory,'enamel')
   for(let i=0;i<11;i++){
    let u=xStart+bayW*(.5+i),open=(i+j)%2===0
    B(u-.5*bayW,.649,z-.176,.02,1.185,.363,dry)
    if(i===10)B(u+.5*bayW,.649,z-.176,.02,1.185,.363,dry)
    B(u,.681,z-.158,bayW-.015,.024,.348,'#d5d6d4')
    for(let s of [-1,1]){
     const isOpen=(s>0)===open
     let v=z+(s===1?.012:-.372),lo=isOpen?.356:.642
     B(u,lo+.023,v,bayW-.01,lo*2-.073,.023,isOpen?'#d9dbd8':'#dadbd9','enamel')
     if(isOpen){
      B(u+.318,.537,v+s*.013,.133,.044,.019,'#373737')
      B(u+.318,.534,v+s*.021,.113,.015,.014,'#272725')
     }
    }
    if(open){
     B(u,1.013,z-.303,bayW-.047,.472,.021,'#a5a7a8')
     B(u,.746,z-.177,bayW-.053,.101,.295,'#bcbdba')
     if(i===0&&j===0){
      B(u,.812,z-.162,.692,.096,.254,'#626261','enamel')
      imageLab('labDrawer',u,.809,z-.029,.682,.094)
     }else if(i===2&&j===0){
      O(u-.107,.935,z-.136,.262,.211,.161,'#292729','cloth')
      O(u-.191,.834,z-.047,.193,.103,.084,ink,'cloth')
      wire([[u-.147,.945,z-.061],[u-.188,.807,z+.103],[u-.236,.525,z+.136],[u-.244,.293,z+.146]],.015,ink,'cloth')
      B(u+.169,.837,z-.046,.335,.062,.169,grey,'cloth')
      B(u+.169,.822,z+.033,.316,.017,.021,'#477877')
     }else if(i===6||j===1&&i===3){
      B(u+.177,.934,z-.141,.335,.292,.231,'#c8c6c3')
      imageLab('labPaper',u+.177,.939,z-.022,.33,.291)
     }else if((i+j)%3){
      for(let d=0;d<3+(i+j)%5;d++)B(u-.072+.03*sin(i+d),.799+.019*d,z-.143,.277+.03*cos(d),.017,.219,['#aba7a7','#dbdad3','#ecede8','#586d7b'][(i+d)%4],'paint',d*1.35-4.8)
     }
    }
   }
   blockAt(x,z-.173,rowWidth+.04,.403)
  }
  function bunch(x,y,z,u=1,shade=0){
   const c=['#e7d4b0','#dcdddd','#e9d5cd','#b6b090'][shade%4],u0=.068*u
   put('t',x,y+.069*u,z,.092*u,.137*u,.092*u,c,'enamel')
   C(x,y+.137*u,z,.086*u,.008,'#62513d')
   for(let i=0;i<10;i++){
    let angle=i*2.4211+shade,d=.105+.037*cos(i*1.39),dx=u*d*cos(angle),dz=u*d*sin(angle)
    let h=y+u*(.256+.104*sin(i*.813)+.056*cos(i*2.18))
    tube(x,y+.133*u,z,x+dx,h,z+dz,.0031*u,'#50612f','paint')
    put('leaf',x+dx*1.166,h+.012*u,z+dz*1.166,.084*u,.017*u,.039*u,['#608046','#53733e','#7f9546','#4b6537'][i%4],'leaves',angle/D,0,11+39*sin(i*2.3))
   }
  }
  function cup(x,y,z,c,sz=1){
   put('cup',x,y+.054*sz,z,.049*sz,.109*sz,.049*sz,c,'enamel')
   C(x,y+.096*sz,z,.043*sz,.007,'#514235')
   put('rim',x+.054*sz,y+.062*sz,z,.023*sz,.031*sz,.026*sz,c,'enamel')
  }
  function flask(x,y,z,scale=1,c='#a4c367'){
   const s=scale
   put('t',x,y+.142*s,z,.081*s,.283*s,.081*s,c,'seal',0,180)
   O(x,y+.274*s,z,.061*s,.059*s,.063*s,c,'seal')
   C(x,y+.343*s,z,.038*s,.063*s,c,'seal')
   C(x,y+.391*s,z,.042*s,.038*s,'#889f53','enamel')
   B(x+.031*s,y+.403*s,z,.114*s,.029*s,.058*s,'#a8b979','enamel')
   wire([[x+.029*s,y+.357*s,z],[x+.086*s,y+.329*s,z],[x+.119*s,y+.205*s,z],[x+.047*s,y+.177*s,z]],.012*s,'#91a55c','seal',12)
  }
  function bottle(x,y,z,c='#688690'){
   C(x,y+.085,z,.036,.157,'#b4c2c1','seal')
   O(x,y+.162,z,.035,.034,.035,'#c4c8c7','seal')
   C(x,y+.192,z,.016,.025,'#bcc1c7','seal')
   C(x,y+.214,z,.019,.021,'#e3e7e8')
   C(x,y+.099,z,.037,.058,'#efeeee')
   C(x,y+.111,z,.038,.015,c)
   for(let i of [.017,.027,.037,.147])C(x,y+i,z,.037,.007,'#94aba8','seal')
  }
  function pile(x,y,z,a=0){
   for(let k=0;k<5;k++)B(x+.021*sin(k+.4),y+.012+.024*k,z+.019*cos(k*.92),.239+.024*(k%3),.022,.184,['#ded7c3','#a9936e','#bdc6c7','#535261','#b1b2a7'][(k+a)%5],'paint',k*3-7+a)
  }
  for(let [j,z] of labRows.entries())storage(z,j)
  // Fixed points shared by the two photos. The cable sags over the edge in front of the pink cup.
  let h=Hcab
  flask(4.31,h,-.204)
  cup(3.61,h,-.139,'#da9eb2',1.099)
  B(3.841,h+.009,-.201,.692,.017,.322,'#3e403d','cloth')
  for(let j=0;j<5;j++)B(3.858+.033*j,h+.032+.009*j,-.143,.187,.019,.106,'#dcc88e','cloth',j*4)
  B(3.519,h+.023,-.082,.154,.033,.079,'#323332','enamel')
  wire([[3.538,h+.033,-.092],[3.29,h+.009,-.054],[3.224,h-.058,.082],[3.301,h-.364,.127],[3.411,h-.402,.153],[3.524,h-.287,.081],[3.48,h-.014,.045],[3.418,h+.013,-.023]],.005,ink,'paint',34)
  B(3.87,h+.114,-.276,.283,.215,.131,'#576164','glass')
  for(let x of [3.733,4.007])B(x,h+.114,-.197,.012,.221,.016,ice,'metal')
  for(let y of [h+.009,h+.214])B(3.87,y,-.196,.289,.014,.017,ash,'metal')
  for(let j=0;j<12;j++)O(3.736+.022*j,h+.034+.016*sin(j),-.173,.023,.031,.019,j%3?'#355425':'#688139','leaves')
  bunch(4.888,h,-.177,.807)
  O(4.703,h+.072,-.147,.101,.076,.081,'#57734a','seal')
  for(let k=0;k<2;k++)B(5.723,h+.008+k*.013,-.162,.299,.013,.192,k?'#e6d8bc':'#cdbe9d','paint',-3+k*9)
  bunch(6.994,h,-.141,.752);bunch(9.31,h,-.179,1.207,1);bunch(11.658,h,-.127,1.056,1)
  for(let k=0;k<6;k++)O(7.32+k*.121,h+.083+.02*sin(k*1.17),-.171,.168,.106,.155,k<3?'#c8909e':'#71689c','cloth')
  imageLab('labScarves',7.632,h+.097,-.021,.687,.184)
  B(10.314,h+.175,-.201,.499,.348,.289,'#d7c49a')
  B(10.314,h+.18,-.048,.473,.242,.027,'#e1d9c0')
  label('易 碎 品',10.314,h+.18,-.031,.329,.088,'#986335')
  for(let j of [1,2]){
   let z=labRows[j]-.184
   for(let i=0;i<4;i++)bunch(4.413+j*.448+i*1.855,h,z,.721+.352*sin(j*i+3.511),i+j)
   pile(9.69,h,z,j);pile(10.03,h,z,j+1)
   O(10.931,h+.108,z,.263,.159,.12,j===1?'#824951':'#354959','cloth')
   flask(8.203,h,z,.818,'#9db1af')
  }
  // Hanging bag with long webbing and a side pocket.
  subframe(8.67,0,.087,0,()=>{
   slab17(0,.761,0,.474,.477,.219,'#2a292d','cloth')
   slab17(.006,.699,.117,.333,.197,.075,'#39353d','cloth')
   B(.008,.75,.167,.065,.019,.017,tin,'metal')
   for(let s of [-1,1]){
    wire([[s*.157,.934,.027],[s*.104,1.186,.041],[s*.037,1.257,-.084]],.016,ink,'cloth')
    tube(.115*s,.557,.057,.228*s,.279,-.004,.019,ink,'cloth')
   }
  })


  // West wall, photographed over the silver fridge, low sideboard and pin board.
  subframe(0,0,0,-90,()=>{
   // Local +Z points into the lab. X now runs towards the back.
   B(-3.272,.933,.296,.685,1.866,.588,'#a39b8e','enamel')
   for(let [y,m] of [[1.442,.843],[.806,.386],[.306,.579]]){
    B(-3.272,y,.607,.679,m,.047,'#9e9686','enamel')
    B(-3.272,y-.503*m,.598,.642,.013,.049,'#363738')
   }
   imageLab('labSteel',-3.272,1.447,.637,.657,.816)
   B(-3.398,1.577,.645,.061,.207,.011,'#363b3c','glass')
   B(-3.213,1.523,.644,.131,.047,.009,'#53676c')
   B(-1.728,.434,.218,2.29,.822,.44,'#b9ad95','oak')
   B(-1.728,.862,.224,2.32,.036,.492,'#e0d6ba','oak')
   for(let j=0;j<4;j++){
    let x=-2.582+j*.567
    B(x,.447,.452,.559,.781,.032,'#cabda4','enamel')
    B(x+(j%2?-.216:.216),.667,.489,.017,.157,.046,'#46403e','metal')
   }
   cup(-2.357,.882,.263,'#6a726e',.853)
   B(-1.926,.897,.211,.14,.027,.061,'#4e4241')
   B(-1.208,.951,.191,.248,.149,.166,'#83817e')
   imageLab('labFolder',-1.208,.973,.279,.269,.189)
   for(let k=-3;k<=3;k++)B(-1.229+.032*k,.994,.179,.013,.157+abs(k)*.019,.142,k%2?ivory:ash,'paint',0,0,k*3)
   B(-.882,.928,.275,.171,.094,.085,'#648588')
   // Glass writing board with magnets arranged at the centre.
   B(.172,1.682,.03,1.456,1.076,.035,'#a4b4b1','glass')
   imageLab('labCork',.172,1.682,.053,1.436,1.056,'image',0,'#e3e9e6')
   for(let i=0;i<23;i++){
    let a=i*2.429,d=Math.sqrt(i)*.051
    const colors=['#6181aa','#a64b44','#d0c165','#416a3c','#52a455','#e1e0d1']
    O(.272+d*cos(a)*1.29,1.723+d*sin(a),.072,.019,.019,.013,colors[i%6],'enamel')
   }
   for(let s of [-1,1])for(let t of [-1,1])O(.169+.682*s,1.68+.488*t,.073,.011,.011,.013,'#696c6e','metal')
   B(.136,1.306,.078,.304,.281,.009,'#dfd6b4')
   for(let j=0;j<5;j++)B(.128,1.372-.029*j,.084,.215,.009,.004,j===0?'#707c90':'#bcb5a4')
   for(let u of [1.399,5.737]){
    B(u,1.832,.033,.947,.727,.052,'#d8b789','oak')
    imageLab('labGrain',u,1.826,.065,.89,.674)
    for(let x of [-.192,.347])O(u+x,1.904+.241*x,.069,.011,.011,.015,iron,'metal')
   }
   B(1.525,1.414,.04,.291,.097,.036,ink)
   imageLab('labSwitch',1.525,1.414,.062,.287,.091)
   for(let x of [1.088,8.88]){
    B(x,2.624,.046,.18,.241,.081,'#e1e0d5','enamel')
    B(x,3.366,.036,.017,1.291,.018,trim)
   }
   B(1.325,.568,.279,.899,1.105,.554,wood,'oak')
   B(1.325,.912,.562,.871,.314,.029,corn,'oak')
   B(1.325,.921,.601,.16,.025,.061,'#544337','metal')
   for(let j of [-1,1]){
    const u=1.321+.158*j
    B(u,1.268,.235,.302,.251,.271,j>0?'#b54e38':'#954230')
    B(u,1.413,.235,.313,.052,.303,ink)
    B(u,1.279,.376,.157,.041,.013,'#4a2922')
   }
   B(6.929,1.672,.041,1.163,1.017,.036,'#b4c1b7','glass')
   B(7.964,.956,.22,.723,1.891,.455,'#9a805f','oak')
   imageLab('labBooks',7.964,1.568,.46,.621,.597)
   for(let i=0;i<4;i++)B(7.952,.712+.309*i,.463,.727,.023,.048,'#6f5b41')
   pile(7.992,1.931,.274)
   B(11.848,1.825,.048,.633,.616,.148,tin,'enamel')
  })
  for(let [x,z,w,d] of [[.325,3.271,.633,.692],[.265,1.739,.467,2.307],[.306,-1.335,.611,.911],[.239,-7.938,.474,.739]])blockAt(x,z,w,d)
  // A narrow rolling chest and compact extra storage at the head of a bench.
  function drawers(x,z,depth=.59){
   B(x,.377,z,.423,.679,depth,ice,'enamel')
   for(let i=0;i<5;i++){
    B(x,.126+i*.126,z+depth/2,.375,.103,.033,i===4?'#403d38':'#373637')
    B(x,.173+i*.126,z+depth/2+.021,.397,.014,.026,trim,'enamel')
   }
   for(let s of [-1,1])for(let t of [-1,1])O(x+.145*s,.03,z+.212*t,.028,.031,.026,rubber)
   blockAt(x,z,.43,depth+.034)
  }
  drawers(1.967,-.963,.47)
  pile(1.956,.718,-.972,1)
  for(let t=0;t<3;t++)O(1.956+t*.018,.852+t*.029,-.912,.161,.062,.173,t%2?'#b2b2ae':ink,'cloth')
  // The display against the remote wall, worktop and storage on the perimeter.
  B(2.159,1.386,R+.153,1.952,1.099,.109,ink,'enamel')
  B(2.159,1.404,R+.211,1.901,1.027,.019,'#17191f','off')
  B(W*.476,.778,R+.394,W-.977,.059,.743,ice)
  blockAt(W*.476,R+.393,W-.966,.779)
  for(let i=0;i<7;i++){
   const x=1.216+i*1.758
   B(x,.381,R+.349,.787,.734,.599,'#cbcdcb','enamel')
   for(let j=0;j<3;j++)B(x,.176+j*.248,R+.661,.757,.236,.047,dry)
   if(i<2)continue
   if(i%2) pile(x-.204,.802,R+.415,i)
   B(x+.172,.961,R+.325,.592,.297,.398,i%3?corn:'#a9a7a1')
   B(x+.178,1.108,R+.335,.618,.009,.411,'#716658')
  }
  function chair(x,z,a,k,full=true){
   const spun=k%3===1?'#29282c':'#222123'
   subframe(x,0,z,a,()=>{
    C(0,.286,0,.041,.319,iron,'enamel')
    C(0,.353,0,.021,.204,tin,'metal')
    C(0,.177,0,.059,.175,ink)
    for(let j=0;j<5;j++){
     const c=cos(j*pi*.4+a*D),s=sin(j*pi*.4+a*D)
     tube(0,.139,0,.297*c,.071,.297*s,.039,spun,'enamel',true)
     O(.297*c,.041,.297*s,.037,.043,.036,rubber)
    }
    slab17(0,.458,0,.491,.477,.079,spun,'cloth',0,-90)
    slab17(0,.423,.011,.463,.427,.047,'#1d1c1f','paint',0,-90)
    slab17(0,.757,-.246,.488,.601,.071,spun,'mesh',0,-8)
    for(let s of [-1,1]){
     tube(.179*s,.39,.009,.191*s,.496,-.264,.014,rubber,'paint')
     tube(.195*s,.488,-.282,.201*s,1.011,-.326,.018,rubber,'paint')
     tube(.211*s,.438,-.04,.256*s,.646,-.059,.018,'#212020','paint')
     slab17(.253*s,.66,-.013,.074,.257,.042,'#302f31','enamel',0,90)
    }
    if(k%5===1){
     B(0,1.048,-.351,.047,.22,.053,ink)
     slab17(0,1.181,-.342,.32,.137,.082,'#29282c','mesh',0,11)
    }
   })
   if(full)blockAt(x,z,.483,.462)
  }
  function screen(x,z,a,k,lit=false){
   subframe(x,.757,z,a,()=>{
    B(0,.014,0,.249,.022,.182,'#313237','enamel')
    B(0,.141,-.033,.062,.264,.042,'#424447','enamel')
    const w=k%4===3?.787:.651,h=w*(k%4===3?.456:.577)
    B(0,.357,-.031,w*.576,h*.685,.069,'#2e2d30')
    slab17(0,.362,.001,w,h,.033,'#161618','paint',0,-3)
    B(0,.367,.021,w-.019,h-.027,.008,lit?'#ead2bf':'#1f2023',lit?'monitor':'off',0,-3)
    B(w*.445,.366-h*.5,.033,.007,.003,.002,k%4===1?'#99d1f8':'#5a3936',k%4===1?'lit':'enamel')
    if(k%3===0){
     B(-.19,.451,-.016,.088,.034,.006,'#a5a5a5','paint',0,-3)
     label('MONITOR',0,.459,-.018,.106,.015,'#767676',180)
    }
    wire([[.057,.277,-.071],[.082,.091,-.102],[.211,.021,-.096],[.256,.007,-.297]],.004,'#242326','paint',7)
    if(k%7===2){
     tube(.259,.017,.015,.239,.577,.018,.011,ink,'paint')
     B(.169,.567,.019,.182,.034,.046,ink)
     B(.169,.548,.022,.163,.008,.041,'#e4e4d5','lit')
    }
   })
  }

  function keycaps(x,z,s,k){
   subframe(x,.755,z,s>0?0:180,()=>{
    let c=k%4===0?'#adaeb1':'#303134'
    B(0,.014,0,.424,.02,.145,c)
    if(k<16){
     for(let n=0;n<5;n++){
      B(-.002,.023,(n-2)*.026,.396,.013,.022,c)
      for(let j=-3;j<=3;j++)B(j*.046,.031,(n-2)*.026,.029,.003,.015,k%4===0?'#a4a4a1':'#424141')
     }
    }else for(let j=0;j<5;j++)B(-.001,.026,-.057+j*.028,.402,.003,.008,'#222327')
    B(.343,.006,.001,.203,.009,.219,'#383536','cloth')
    O(.322,.026,-.013,.036,.023,.056,k%6===2?'#adabab':'#262527','enamel')
    if(k%2)wire([[.32,.017,-.067],[.311,.015,-.187],[.224,.008,-.226],[.107,.014,-.267]],.003,grey,'paint',7)
   })
  }
  let seed=51
  function rng(){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed/4294967296}
  for(let [row,z] of [2.613,-1.944,-6.354,-10.764].entries()){
   let stretch=1.399,x0=xStart+.02
   const span=6*stretch,cx=x0+span/2
   B(cx,.726,z,span,.048,1.389,'#e2e0d8','enamel')
   B(cx,.411,z,.088,.683,1.238,grey)
   B(cx,row===0?.915:.928,z,span-.013,row===0?.341:.367,.036,'#a7a8a6','cloth')
   B(cx,row===0?1.098:1.123,z,span,.022,.047,trim,'metal')
   blockAt(cx,z,span,1.391)
   for(let i=0;i<=6;i++){
    let x=x0+stretch*i
    for(let s of [-1,1]){
     B(x,.369,z+.572*s,.047,.708,.047,grey,'enamel')
     B(x,.052,z+.394*s,.049,.049,.461,grey,'enamel')
     if(i===0||i===6)B(x,.743,z+s*.349,.011,.021,.687,trim)
     // Open worktop between neighbouring seats. No upright dividers across the row.
    }
    if(i===6)continue
    for(let s of [1,-1]){
     let k=12*row+2*i+(s===-1?1:0),u=x+stretch*.5
     let paired=k%3===0||k===13||k===4||k===2
     let a=s>0?0:180
     let at=k===12
     screen(u+(paired?s*.241:.073*(rng()-.5)),z+.224*s,a+(paired?6:rng()*9-4),k,at)
     if(paired)screen(u-s*.32,z+.241*s,a-12,k+14,false)
     keycaps(u-.051*s,z+.511*s,s,k)
     if(k%4!==1)B(u-.512*s,.283,z+.228*s,.206,.511,.438,'#393a3d','enamel')
     if(k%4===1||k%4===3){
      B(u-.494*s,.311,z+.224*s,.319,.566,.466,'#b4b6b6')
      for(let n=0;n<3;n++){
       B(u-.495*s,.139+n*.173,z+.476*s,.311,.163,.033,'#c8c9c8')
       B(u-.495*s,.194+n*.173,z+.498*s,.098,.014,.013,iron)
      }
     }
     let q=u-.517*s
     if(k%6===2||k===4)bottle(q,.758,z+.493*s,k%3?'#a66061':'#587885')
     if(k%5===0||k===12||k===2)cup(u+.527*s,.757,z+.451*s,k%3?'#d6d4ce':'#c8bda9')
     if(k%3===0||k%7===4)pile(q,.753,z+.252*s,k%5)
     if(k%7===1){
      B(q,.774,z+.419*s,.227,.035,.143,'#627079','cloth',4)
      B(q,.801,z+.445*s,.076,.007,.149,'#202428','glass',-9)
     }
     if(k%4===2){
      B(u-.259*s,.754,z+.449*s,.322,.006,.213,'#f0efea','paint',-5)
      B(u-.367*s,.759,z+.449*s,.012,.009,.182,'#547088','paint',-7)
     }
     if(k===4||k===3||k===14||k===15)continue
     const px=u+.31*(rng()-.5),pz=z+s*(1.002+rng()*.263)
     chair(px,pz,a+180+42*(rng()-.5),k)
    }
   }
  }
  // One aisle remains continuous on each side, with clear transverse aisles.
  B(1.837,.37,1.98,.578,.688,.617,'#333234','enamel')
  B(1.837,.726,1.981,.61,.034,.657,ink)
  B(1.811,.765,1.939,.541,.048,.454,iron)
  B(1.824,.795,1.931,.459,.013,.393,'#242326')
  blockAt(1.836,1.979,.603,.648)
  chair(.716,.024,48,4)
  chair(11.829,1.964,129,3)
  for(let j=0;j<3;j++){
   const z=labRows[j]-.801
   B(11.697,.731,z,.973,.043,.744,ivory)
   B(11.715,.353,z,.55,.686,.549,'#bdbdb7')
   pile(11.512,.756,z,2*j)
   bunch(11.921,.752,z,.655)
   blockAt(11.696,z,.944,.73)
  }
  groupKey='';basis=null
 }
 assembleLab17()


 const onFourth=()=>player.level>=labY-.04
 const inLab=()=>onFourth()&&player.x>15.23
 const nearLabDoor=()=>onFourth()&&hypot(player.x-15.179,player.z+7.42)<3.438
 const gateNear=()=>onFourth()&&hypot(player.x-15.179,player.z+7.42)<3.87
 function labAt(x,z){
  if(x<15.652)return abs(z+7.42)<.409
  if(x>labX+labWidth-.729||z<labZ+labBack+.339||z>labZ+labFront-.309)return false
  if(x<16.668&&abs(z+8.036)<.29)return false
  return true
 }
 function doorTick(dt){
  const t=gateNear()?1:0
  if(abs(scaleDoor-t)<.0001)return
  scaleDoor=t===1?min(1,scaleDoor+dt/489):max(0,scaleDoor-dt/773)
  pivot.rotation.y=1.57*scaleDoor*scaleDoor*(3-2*scaleDoor)
  dirty=true
 }
 function dropLens(){focusLab=0}
 function showLab(which=1){
  clearKeys()
  shotLab=which
  const [x,z,a,p]=which===0?[6.001,4.0966,-137.593,-1.462]:[.917,3.5043,-50.8275,-.303]
  player={x:labX+x,z:labZ+z,level:labY,yaw:a,pitch:p}
  focusLab=1;dirty=true
 }
 function leaveLab(){
  clearKeys();dropLens()
  player={x:11.966,z:-7.426,level:labY,yaw:1.281,pitch:.939}
  dirty=true
 }
 function labFov17(r){
   if(inLab())return focusLab?clamp(2*Math.atan(.71505/r)/D,39.05,98):clamp(2*Math.atan(1.054/r)/D,58.592,96)
   return r<.89?92:r<1.52?77.17:67.412
 }
 function reportLab(){
  const inside=inLab(),near=nearLabDoor(),floor=onFourth()
  let what=inside?'i':near?'n':floor?'f':'a'
  if(labText===what)return
  labText=what
  el('labBtn17').textContent=inside?'回廊':'E4006'
  el('labBtn17').title=inside?'返回四楼门外':'直达四楼 E4006 实验室'
  el('field17').title=inside?'切换两处实验室实拍机位':'切换三处中庭实拍机位'
  const mob=touch()
  if(inside){
   el('status').querySelector('strong').textContent=mob?'拖动环顾 · 箭头行走':'WASD 行走　V 换机位　E 回到门外'
   el('lookHint').textContent=mob?'点「照片机位」换角度':'朝深红色门走可返回四楼回廊'
  }else if(floor){
   el('status').querySelector('strong').textContent=mob?'拖动环顾 · 点击快速前往':'WASD 行走　5 直达 E4006'
   el('lookHint').textContent=near?'靠近自动开门，向前走进实验室':'沿东侧回廊寻找蓝色 E4006 门牌'
  }else{
   el('status').querySelector('strong').textContent=mob?'拖动环顾 · 点击楼层切换':'WASD 行走　1–4 选层　E 返回室外'
   el('lookHint').textContent=mob?'点 E4006 进入实验室':'5 去 E4006　V 照片机位　R 本层入口'
  }
 }
 function labPlan(Q){
   // Visible together with the gallery so the user can walk back through the same opening.
   Q.save();Q.translate(labX,labZ)
   Q.fillStyle='#d5dedf';Q.fillRect(-.06,labBack,labWidth+.06,labFront-labBack)
   Q.fillStyle='#197e83';Q.fillRect(-.642,-3.437,.92,1.582)
   for(let [a,b,c,d,k] of bound)if(k===3&&a>14.98){
    Q.fillStyle=d-c<.86?'#95a9aa':'#85919b'
    Q.fillRect(a-labX+.22,c-labZ+.22,b-a-.44,d-c-.44)
   }
   Q.fillStyle='#f0b237';Q.fillRect(-1.31,-3.493,1.47,1.65)
   Q.fillStyle='#ffffff';Q.font='bold 2.06px Arial';Q.fillText('E4006',6.49,labBack-1.367)
   Q.restore()
 }


function usable(x,z,l){
  if(l===3&&x>14.687)return labAt(x,z)
  if(abs(x)>14.687||z< -18.85||z>17.351)return false
  if(z>16.811&&l===0&&abs(x)>.878)return false
  if(l===0){
    if(x<7.238&&z< -6.018&&x> -10.421)return false
    if(x>7.132&&x<9.972&&z< -6.4)return false
    if(x>9.738&&x<10.203&&z< -6.101&&z> -15.256)return false
    for(let s of [-1,1])if(hypot(x-4.43*s,z-10.32)<.895)return false
  }else{
    let wing=abs(x)>10.493||z>=3.344||z<=-15.647
    if(l===2){
      if(x>=-10.586&&x<4.349&&z< -6.718)wing=true
      if(x>4.102&&x<7.103&&z< -5.11&&z> -6.405)wing=true
      if(x>=6.99&&z< -5.026&&z> -6.405&&x<10.789)wing=true
    }
    if(!wing)return false

  }
  return true
 }
 function floorAt(x,z){
  const height=player.level||0
  let best=-1
  for(let [x0,l,start,end] of steps17){
   if(abs(x-x0)>1.017)continue
   const travel=(z-start)*Math.sign(end-start)
   if(travel<-.599||travel>9.431)continue
   let y=l*tall+riseAt(travel)
   if(abs(height-y)<.269){best=y;break}
  }
  let l=clamp(Math.round(height/tall),0,3)
  if(best<0&&abs(height-tall*l)<.204&&usable(x,z,l))best=l*tall
  if(best<0)return -1
  for(let [a,b,c,d,k] of bound)if(abs(best-k*tall)<.304&&x>a&&x<b&&z>c&&z<d)return -1
  return best
 }
 function stand(i){
  clearKeys();dropLens()
  let [x,z,yaw,pitch]=[[-1.257,15.737,-89.881,.988],[1.738,3.391,-105.13,-14.956],[3.655,-15.917,121.459,-13.572],[11.683,-10.576,37.86,.31]][i]
  player={x,z,level:i*tall,yaw,pitch};dirty=true
 }
 function plot(){
   let l=clamp(Math.round(player.level/tall),0,3)
   const Q=mini
   Q.save();Q.fillStyle='#142a41';Q.fillRect(0,0,330,330)
   if(l===3){Q.translate(127,179);Q.scale(5.827,5.827)}
   else{Q.translate(165,172);Q.scale(7.061,7.061)}
   Q.fillStyle='#e8dfd1';Q.fillRect(-14.91,-19.17,29.82,36.419)
   if(l>0){
    Q.fillStyle='#425668';Q.fillRect(-10.181,-15.269,20.362,18.27)
    if(l===2){Q.fillStyle='#eaddca';Q.fillRect(-10.181,-15.269,14.885,8.842);Q.fillRect(4.71,-6.421,5.471,1.755)}
   }else{
    Q.fillStyle='#b6a190';Q.fillRect(-10.14,-15.101,17.553,8.714)
    Q.fillStyle='#242a3b';Q.fillRect(-7.341,-6.404,9.28,.547)
    for(let s of [-1,1]){Q.beginPath();Q.arc(s*4.43,10.32,.66,0,2*pi);Q.fill()}
   }
   for(let [a,b,c,d,k] of bound)if(k===l&&a<14.98){
    Q.fillStyle='#967e6c';Q.fillRect(a+.13,c+.13,b-a-.26,d-c-.26)
   }
   Q.textAlign='center';Q.font='bold 1.47px Arial'
   for(let [x,k,a,b] of steps17)if(k===l||k+1===l){
    Q.fillStyle='#b57538';Q.fillRect(x-1.19,-15.24,2.38,8.85)
    Q.fillStyle='white';Q.fillText((l===k)===(a>b)?'↑':'↓',x,-11.1);Q.fillText(l===k?k+2:k+1,x,-9.387)
   }
   if(l===0) {Q.fillStyle='#207f64';Q.fillRect(-2.2,16.05,4.4,1.251)}
   Q.fillStyle='white';Q.font='bold 1.882px Arial';Q.fillText((l+1)+'F',0,-20.582)
   if(l===3)labPlan(Q)
   Q.translate(player.x,player.z);Q.rotate(player.yaw*D)
   Q.fillStyle='#0762c9';Q.strokeStyle='#fff';Q.lineWidth=.231
   Q.beginPath();Q.moveTo(1.758,0);Q.lineTo(-1.177,1.117);Q.lineTo(-.663,0);Q.lineTo(-1.177,-1.117);Q.closePath();Q.fill();Q.stroke()
   Q.restore()
 }

 let fieldPhoto=0
 function framePhoto(){
   if(inLab())return showLab(1-shotLab)
   clearKeys();dropLens()
   const [x,z,l,yaw,pitch]=[[-1.961,16.043,0,-56.124,-1.8],[-2.868,14.791,0,-130.779,-1.74],[-10.506,-6.533,3,5.94,-25.62]][fieldPhoto]
   fieldPhoto=(fieldPhoto+1)%3
   player={x,z,level:l*tall,yaw,pitch};dirty=true
 }


 const paint=new T.CanvasTexture(pads)
 paint.colorSpace=T.SRGBColorSpace;paint.anisotropy=6
 const shadeRT=new T.WebGLRenderTarget(4,4,{generateMipmaps:true,minFilter:T.LinearMipmapLinearFilter,type:float17?T.HalfFloatType:T.UnsignedByteType})
 const maps={material17:{value:album17},detail17:{value:patinaMap},roomLetters:{value:paint},paneReflection:{value:null},
  marble17:{value:new T.Vector4(...photoRects17.marble17)},veins17:{value:new T.Vector4(...photoRects17.veins17)},
  dims17:{value:new T.Vector2()},floorMirror:{value:0},mirrored:{value:0},night:finishNight}
 const solids=new T.ShaderMaterial({uniforms:maps,vertexShader:"attribute float style;\nattribute vec4 uvRect;\nvarying vec3 point;\nvarying vec3 normal0;\nvarying vec3 pigment;\nvarying float finish;\nvarying vec2 st;\nvoid main(){\n vec4 q=instanceMatrix*vec4(position,1.);\n point=q.xyz;\n vec3 a=instanceMatrix[0].xyz,b=instanceMatrix[1].xyz,c=instanceMatrix[2].xyz;\n normal0=normalize(a*(normal.x/dot(a,a))+b*(normal.y/dot(b,b))+c*(normal.z/dot(c,c)));\n pigment=instanceColor;\n finish=style;\n st=uvRect.xy+uv*uvRect.zw;\n gl_Position=projectionMatrix*modelViewMatrix*q;\n}\n",fragmentShader:"uniform sampler2D material17;\nuniform sampler2D detail17;\nuniform sampler2D roomLetters;\nuniform sampler2D paneReflection;\nuniform vec4 marble17;\nuniform vec4 veins17;\nuniform vec2 dims17;\nuniform float floorMirror,mirrored,night;\nvarying vec3 point,normal0,pigment;\nvarying float finish;\nvarying vec2 st;\nfloat salt(vec2 a){\n vec3 p=fract(a.xyx*.1031);p+=dot(p,p.yzx+33.33);return fract((p.x+p.y)*p.z);\n}\nfloat sq(float a){return a*a;}\nfloat band(float w,float d,float aa){return 1.-smoothstep(w-aa,w+aa,d);}\nfloat ramp(float a,float b,float d){return smoothstep(a,b,d);}\nfloat lineJoin(vec2 q,float t){\n vec2 pd=abs(fract(q+.5)-.5);\n vec2 aa=max(vec2(.0002),fwidth(q)*.55);\n vec2 m=(1.-smoothstep(vec2(t)-aa,vec2(t)+aa,pd))*min(vec2(1.),vec2(t*1.75)/aa);\n return max(m.x,m.y);\n}\nfloat vein(vec2 uv,vec4 r){\n vec3 t=textureLod(material17,r.xy+(abs(fract(uv*.5)*2.-1.)-vec2(0.,1.))*r.zw,.762).rgb;\n return dot(t,vec3(.27,.57,.16));\n}\nvec3 trimFloor(vec3 p,vec2 pos,vec3 ink,float aa){\n float x=abs(pos.x),z=pos.y;\n float stripe=max(band(.121,abs(x-4.43),aa),band(.118,abs(z-10.32),aa));\n // Marble circles around the two round column bases.\n float radius=length(vec2(x-4.43,z-10.32));\n stripe=max(stripe,band(.84,radius,aa));\n float axis=abs(x-7.72);\n float crossMarks=max(band(.076,abs(axis-.195),aa),band(.079,abs(abs(z+1.74)-.207),aa));\n float landing=band(.078,abs(abs(z-3.65)-.229),aa);\n float near=band(.079,abs(abs(z-12.83)-.204),aa);\n float entrance=band(.089,abs(abs(z-15.17)-.22),aa);\n stripe=max(stripe,max(crossMarks,max(entrance,near)));\n float frame=max(band(.071,abs(x-11.48),aa),band(.105,abs(x-13.85),aa));\n stripe=max(stripe,frame);\n if(x>10.22&&z>3.18&&z<10.67){\n   float lane=abs(fract((z-.248)/1.517+.5)-.5)*1.517;\n   stripe=max(stripe,max(band(.087,lane,aa),landing));\n }\n if(pos.y< -5.8){\n   stripe=max(stripe,band(.133,abs(z+6.22),aa));\n   stripe=max(stripe,band(.11,abs(z+15.73),aa));\n   if(point.y>7.9)stripe=max(stripe,max(band(.086,abs(abs(pos.x+3.16)-.222),aa),band(.127,abs(x-1.636),aa)));\n }\n return mix(p,ink,stripe);\n}\nvoid main(){\n vec3 p=point,n=normalize(normal0);\n if(mirrored>.5 && p.y<floorMirror+.008)discard;\n int tag=int(finish+.5);\n vec3 color=pigment;\n vec3 v=normalize(cameraPosition-p);\n float face=clamp(dot(v,n),0.,1.);\n float x=abs(p.x), z=p.z;\n float level=floor((p.y+.024)/4.2);\n float ht=p.y-4.2*level;\n float edge=1.-smoothstep(.0,.5,ht);\n float nearSide=smoothstep(7.2,11.7,x);\n float ground=1.-smoothstep(4.1,4.23,p.y);\n float lobby=smoothstep(2.4,9.17,z);\n float high=1.-ground;\n float atrium=(1.-smoothstep(7.72,10.54,x))*(1.-smoothstep(2.1,6.,z));\n float ceiling=1.-smoothstep(.0,.63,abs(ht-3.853));\n float ambient=1.-.174*edge-.12*ceiling;\n float bounce=.50+.33*(.5+.5*n.y)+.07*n.z+.027*n.x;\n vec3 light=vec3(1.149,1.003,.856)*(.976-.247*night);\n light+=vec3(.042,.058,.081)*(1.-night);\n light+=vec3(.059,.062,.063)*high;\n float portal=exp(-sq((z-12.25)*.514))*smoothstep(6.,10.,x);\n float cold=max(portal,exp(-sq((z-1.74)*.52))*nearSide);\n float outstrip=nearSide*(.318+.48*high);\n float skylight=atrium*(.16+.47*(1.-night))*(.24+.72*ramp(3.,16.51,p.y));\n light+=vec3(.72,.903,1.136)*cold*(.873-.109*night);\n light+=vec3(.69,.877,1.)*(skylight+outstrip*.79);\n light+=vec3(.441,.514,.634)*(1.-night)*exp(-sq((z-17.21)*.34));\n light*=bounce*ambient*(.942-.373*high);\n float underGrille=(1.-smoothstep(4.75,9.315,x))*lobby*ground;\n light*=1.-.141*underGrille;\n light*=1.-.142*smoothstep(.68,2.624,ht)*(1.-nearSide);\n // Separate sources along the lift sash and the recessed wall washers.\n float bay=1.-smoothstep(.0,2.26,abs(x-12.64));\n float washer=exp(-sq((ht-2.894)*1.22)-sq((fract((z-.4)/2.13+.5)-.5)*3.23));\n light+=vec3(1.08,1.017,.845)*(bay*.729*washer);\n light+=vec3(1.06,1.,.945)*.336*washer*nearSide;\n vec2 uv=abs(n.x)>abs(n.z)?vec2(p.z,p.y):p.xy;\n if(abs(n.y)>.62)uv=p.xz;\n if(tag==1){\n  float joint=lineJoin(uv/vec2(1.24,.78),.0018);\n  float mottled=vein(uv*vec2(.312,.656)+vec2(.104,.273),marble17);\n  float marbling=vein(vec2(uv.x*.43+uv.y*.18,uv.y*.86-uv.x*.29),veins17);\n  float luma=clamp(.978+.49*(mottled-.48)+.323*(marbling-.45),.739,1.195);\n  color*=luma*(1.-joint*.263)*(.997-.157*high);\n }\n if(tag==2){\n  float brushed=texture2D(detail17,uv*vec2(.61,3.77)).g;\n  color*=.86+.219*brushed+.023*sin(uv.y*310.);\n }\n if(tag==3){\n  float grain=texture2D(detail17,uv*vec2(3.041,.158)).r;\n  float fibre=.063*sin(uv.x*182.+grain*8.34+.46*sin(uv.y*4.66));\n  color*=.793+.398*grain+fibre;\n }\n if(tag==6)color*=.921+.149*texture2D(detail17,uv*3.51).r;\n if(tag==7){color*=texture2D(material17,st).rgb;light=mix(light,vec3(1.),.42);}\n if(tag==8){\n  vec4 a=texture2D(roomLetters,st);if(a.a<.306)discard;\n  color=a.rgb*pigment;light=mix(light,vec3(1.),.645);\n }\n if(tag==9){\n   float obs=pow(1.-face,3.);\n   color*=vec3(.807,.892,1.139);\n   color+=vec3(.117,.13,.149)*obs;\n }\n vec3 lit=color*light;\n if(tag==1||tag==2||tag==3||tag==9){\n  vec3 r=reflect(-v,n);\n  vec3 rj=abs(r);\n  float strip=pow(max(.0,1.-abs(r.y-.08)),12.);\n  float gleam=pow(max(.0,1.-abs(r.x*.28+r.z*.129-.07)),12.);\n  float rim=pow(1.-face,2.9);\n  float spec=(.16+.84*gleam)*strip;\n  vec3 gloss=vec3(.89,.932,1.)*(.02*spec+.175*rim*(.341+spec));\n  if(tag==2||tag==9)gloss+=vec3(.58,.75,.91)*(.22*(.079+spec)+.271*rim);\n  if(tag==2)gloss+=vec3(.073,.067,.061)*(.46+.45*cos((r.z+r.x)*25.361));\n  if(tag==3)gloss*=.615;\n  lit+=gloss;\n if(tag==1)lit+=.103*pow(max(0.,1.-abs(r.y-.247)),68.)*pow(max(.0,1.-abs(sin(11.3*r.x))),11.)*vec3(1.001,.926,.813);\n }\n if(tag==4){\n  lit=pigment*vec3(4.25,4.19,4.09);\n }else if(tag==10){\n  lit=pigment*(1.26-.397*night);\n }else if(tag==11){\n  lit=pigment*vec3(2.164,2.421,2.726)*(1.-.951*night);\n }else if(tag==12){\n   vec2 pos=p.xy*vec2(1.033,.97);\n   float grain=texture2D(detail17,pos*.45).r;\n   lit=pigment*(.826+.21*grain+.16*face+.079*sin(p.x*.746))*(1.0-.127*lineJoin(pos,.003));\n  }else if(tag==5){\n  vec2 uv=p.xz;\n  vec2 tile=uv/.8;\n  float flow=texture2D(detail17,uv*.312).g;\n  float pat=vein(tile*vec2(.135,.433),veins17);\n  vec3 body=color*(.938+.044*flow+.053*salt(floor(tile))+.062*(pat-.452));\n  vec3 ink=vec3(.059,.033,.026)*(1.+.426*(flow-.47)+1.164*(pat-.42));\n  float aa=max(max(fwidth(uv.x),fwidth(uv.y))*.43,.0006);\n  if(ground>.5||x>7.41||z> -6.5)body=trimFloor(body,uv,ink,aa);\n  else{\n   float f=max(band(.091,abs(abs(p.x+2.81)-.205),aa),band(.104,abs(z+11.214),aa));\n   f=max(f,band(.15,abs(z+6.85),aa));f=max(f,band(.076,abs(x-4.1),aa));\n   body=mix(body,ink,f);\n  }\n  float join=lineJoin(tile,.0035);\n  float edgeAO=1.-.33*(1.-smoothstep(.0,.28,abs(x-10.17)))*.6;\n  float pillarAO=smoothstep(.619,1.278,length(vec2(x-4.43,z-10.32)));\n  edgeAO*=mix(.57,1.,pillarAO)*(.793+.207*smoothstep(.0,.617,abs(z+6.4)));\n  lit=body*light*edgeAO;\n  lit*=.964+.034*cos(1.392*p.x)*cos(.652*p.z);\n  float fr=pow(1.-face,3.47);\n  if(mirrored<.5&&abs(p.y-floorMirror)<.018){\n    vec2 screen=gl_FragCoord.xy/dims17;\n    vec2 w=(texture2D(detail17,uv*.33).rg-.5)*.0034;\n    w+=.00065*(vec2(salt(floor(tile)),salt(15.+floor(tile)))-.5);\n    vec3 reflectance=textureLod(paneReflection,screen+w,1.147+fr*.746).rgb;\n    reflectance+=.171*textureLod(paneReflection,screen+w,2.07).rgb;\n    float strength=mix(.104,.49,fr);\n    lit=mix(lit,reflectance,strength);\n  }\n  lit*=1.-.376*join;\n }\n  // Cold, linear uplighting, a muted reflection on the resilient floor, and spill\n // from the windows. All lights react to the existing manual sky control.\n if(p.x>15.314 && p.y>12.541){\n  vec3 q=p-vec3(15.352,12.6,-4.776);\n  float py=clamp(q.y,.0,4.14);\n  float ux=abs(fract((q.x-1.05)*.348+.5)-.5)*2.87;\n  float uz=abs(fract((q.z-4.713)/3.291+.5)-.5)*3.291;\n  float dy=3.95-py;\n  float pool=1./(1.+2.57*(ux*ux+sq(max(.0,uz-.56))+.65*dy*dy));\n  float roomOccl=1.-.193*(1.-smoothstep(.0,.417,py));\n  roomOccl*=.89+.11*smoothstep(.0,.426,min(min(q.x,13.348-q.x),min(5.887-q.z,q.z+13.51)));\n  float df=clamp(.54+.292*n.y+.063*n.x+.028*n.z,.172,1.);\n  float lambert=(.837+.138*py+.077*cos(q.z*1.48))*(.612+.388*df);\n  float wd=exp(-sq(.248*(q.x-13.6)))*(1.-night);\n  vec3 labL=vec3(1.028,1.013,1.)*(lambert*(.667-.217*night)+.57*pool)*roomOccl;\n  labL+=wd*vec3(.315,.373,.459)*(.79-.51*n.x);\n  labL+=vec3(.201,.192,.181)*exp(-sq(q.x*.866)-sq((q.z+2.64)*.544));\n  float dotL=smoothstep(.04,.691,py);\n  if(tag==7||tag==8)labL=mix(labL,vec3(.937),tag==7?.374:.945);\n  vec3 detail=texture2D(detail17,uv*vec2(.931,1.637)).rgb;\n  vec3 refl=reflect(-v,n);\n  float r=sqrt(max(.0001,1.-face));\n  float gl=pow(max(0.,1.-abs(refl.z*.197+refl.x*.39-.058)),17.);\n  float lightbar=pow(max(.0,1.-abs(refl.y-.424)),3.)*(.173+.827*gl);\n  float dust=detail.y-.46;\n  if(tag!=4&&tag!=12){\n   lit=color*labL*(.983+.035*dust);\n   if(tag==2||tag==9||tag==21)lit+=vec3(.8,.94,1.)*((.009+.057*lightbar)*(.723+.37*r)+.048*pow(1.-face,3.))*(tag==21?.426:1.);\n   if(tag==13){\n    float ao=1.;\n    for(int i=0;i<4;i++){\n     float off=float(i)*4.405;\n     vec2 a=abs(vec2(q.x-6.595,q.z-2.613+off))-vec2(4.23,.657);\n     float seat=length(max(a,vec2(.0)));\n     ao*=.511+.489*smoothstep(.0,.917,seat);\n     if(i!=3){\n      vec2 b=abs(vec2(q.x-7.276,q.z+.181+off))-vec2(4.937,.176);\n      ao*=.56+.44*smoothstep(.0,.28,length(max(b,vec2(.0))));\n     }\n    }\n    lit*=ao*(1.+dust*.078)*(.982+.018*smoothstep(.0,.036,abs(fract(q.z*.5+.5)-.5)));\n    if(mirrored<.5 && abs(p.y-floorMirror)<.02){\n      vec2 w=gl_FragCoord.xy/dims17;\n      vec3 bounce17=textureLod(paneReflection,w,2.833).rgb;\n      lit=mix(lit,bounce17,.042+.118*pow(1.-face,3.1));\n    }\n   }\n   if(tag==14){\n    vec3 tex=st.x>0.?texture2D(material17,st).rgb:vec3(.92);\n    float hv=texture2D(detail17,uv*vec2(2.24,5.839)).r-.41;\n    float weave=(.16*sin(uv.x*321.+uv.y*159.)+.16*cos(uv.y*331.))*clamp(1.-length(v)*.1,.15,1.);\n    lit=color*(labL*.83+.108)*tex*(.974+.61*hv+.117*weave);\n    lit+=vec3(.38,.392,.41)*(.092+.549*pool+.316*lightbar+.147*hv);\n   }\n   if(tag==15){\n    vec3 look=normalize(p-cameraPosition);\n    vec2 at=p.zy+look.zy*(38./max(.18,look.x));\n    vec2 pane=at/vec2(2.92,3.816);\n    vec2 edge=abs(fract(pane)-.5);\n    float front=(1.-smoothstep(.265,.29,edge.x))*(1.-smoothstep(.272,.29,edge.y));\n    float top=smoothstep(25.,25.31,at.y);\n    float h=salt(floor(pane));\n    vec3 farWall=mix(vec3(.396,.384,.351),vec3(.14,.21,.29)*(.77+.34*h),front);\n    vec3 dayLab=mix(farWall,vec3(.51,.69,.83),top);\n    vec3 lateLab=vec3(.012,.013,.019)+vec3(.512,.422,.334)*front*step(.91,h)*(1.-top);\n    lit=mix(dayLab,lateLab,night)+vec3(.052,.057,.065)*(.22+gl*.227+r*r*.331);\n    lit+=vec3(.133,.121,.118)*(1.-smoothstep(.026,.039,abs(refl.y-.284)))*gl;\n   }\n   if(tag==16){\n    lit=vec3(.875,.648,.531)*(.839+.128*st.x+.087*dot(n,v));\n    lit+=.084*vec3(.62,.75,.81)*cos(q.x*9.);\n   }\n   if(tag==17){\n    lit*=st.x>0.?texture2D(material17,st).rgb*1.486:vec3(.763+.073*dust);\n   }\n   if(tag==18){\n    float thread=sin(uv.x*765.)*cos(uv.y*844.);\n    lit=pigment*(.9+.16*thread+.17*dust)*labL+vec3(.004,.005,.006)*r;\n   }\n   if(tag==19){\n    lit=lit*(.766+.237*sin(uv.x*19.77))+.086*r+.24*pow(lightbar,.74)+.082*pow(.5+.5*refl.x,12.);\n   }\n   if(tag==20)lit+=color*vec3(.043,.091,.021)*.827;\n  }\n }\n\n\n gl_FragColor=vec4(max(vec3(.0),lit),1.);\n}\n"})
 for(let [k,list] of bins){
   let parent=root
   if(k[0]==='@'||k[0]==='!'){
    parent=k[0]==='@'?labRoot:pivot
    shapes[k]=shapes[k.slice(1)].clone()
   }
   const geo=shapes[k],m=new T.InstancedMesh(geo,solids,list.length)
   const mat=new Float32Array(list.length),uvs=new Float32Array(list.length*4)
   list.forEach(([mx,c,tag,rect],i)=>{m.setMatrixAt(i,mx);m.setColorAt(i,c);mat[i]=tag;uvs.set(rect,i*4)})
   geo.setAttribute('style',new T.InstancedBufferAttribute(mat,1))
   geo.setAttribute('uvRect',new T.InstancedBufferAttribute(uvs,4))
   parent.add(m)
 }
 bins.clear()
 const flat=new T.Scene(),params=new T.Vector4()
 const post=new T.ShaderMaterial({
  depthTest:false,depthWrite:false,
  uniforms:{colorMap:{value:beauty15.texture},depthMap:{value:beauty15.depthTexture},blush17:{value:glow17.texture},params:{value:params},offset17:{value:new T.Vector2()},size:maps.dims17},
  vertexShader:finish15.vertexShader,fragmentShader:finish15.fragmentShader.split('// Apply local pools')[0]+"  col*=1.-min(.69,occlusion*1.14);\n  vec3 soft=textureLod(blush17,fuv,.94).rgb*.118+textureLod(blush17,fuv,2.62).rgb*.368+textureLod(blush17,fuv,4.35).rgb*.293;\n  col+=soft*.057;\n  vec2 edge=fuv-.5;\n  col*=1.022-.238*dot(edge,edge);\n  col=max(vec3(.0001),col);\n  col=col*(1.34*col+.472)/(1.191*col*col+.122*col+.686);\n  col=mix(vec3(dot(col,vec3(.2126,.7152,.0722))),col,1.013);\n  col+=.00262*(fract(52.982*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715))))-.5);\n  gl_FragColor=vec4(col,1.);\n  #include <colorspace_fragment>\n }\n"
 })
 const board=new T.PlaneGeometry(2,2)
 flat.add(new T.Mesh(board,post))
 // At the south entrance, show the real courtyard through the same opening.
 const pane17=new T.Mesh(new T.PlaneGeometry(ii17.width,ii17.height),new T.MeshBasicMaterial({color:0xe3eaff}))
 pane17.position.set(0,.5*ii17.height,ii17.back);pane17.rotation.y=pi
 pane17.name='二叉门厅 · 向外看';root.add(pane17)
 function lookIn17(eye17,target){
  const saved=renderer.getRenderTarget()
  labRoot.visible=false;pivot.visible=false;pane17.visible=false
  maps.dims17.value.set(target.width,target.height)
  maps.floorMirror.value=0;maps.mirrored.value=1;maps.paneReflection.value=null
  root.scale.y=-1;root.position.y=0
  shadeRT.setSize(max(132,Math.round(target.width*.583)),max(92,Math.round(target.height*.583)))
  renderer.setRenderTarget(shadeRT);renderer.render(sceneHall,eye17)
  root.scale.y=1;maps.mirrored.value=0
  maps.paneReflection.value=shadeRT.texture
  renderer.setRenderTarget(target);renderer.render(sceneHall,eye17)
  renderer.setRenderTarget(saved)
 }


 function drawHall(){
   const nearLab=onFourth()&&player.x>9.471&&player.z<5.716
   labRoot.visible=nearLab;pivot.visible=true
   cam.fov=player.z>12.1&&player.level<.08?66:labFov17(cam.aspect)
   cam.near=.032;cam.far=88;cam.updateProjectionMatrix()
   const eye=1.625+player.level,yaw=player.yaw*D,tilt=player.pitch*D
   cam.position.set(player.x,eye,player.z)
   cam.lookAt(player.x+cos(yaw)*cos(tilt),eye+sin(tilt),player.z+sin(yaw)*cos(tilt))
   cam.updateMatrixWorld()
   if(player.level<.1&&player.z>16.971){cam.near=clamp((ii17.back-player.z)*.35,.003,.032);cam.updateProjectionMatrix()}
   seeQuad17(pane17)
   const sz=maps.dims17.value
   renderer.getDrawingBufferSize(sz)
   beauty15.setSize(sz.x,sz.y)
   let fov=Math.tan(cam.fov*D*.5)
   params.set(cam.near,cam.far,cam.aspect*fov,fov)
   const k=min(1,1220/sz.x,914/sz.y)
   shadeRT.setSize(Math.round(sz.x*k),Math.round(sz.y*k))
   const y=Math.round(player.level/tall)*tall
   maps.floorMirror.value=y
   maps.mirrored.value=1
   maps.paneReflection.value=null
   root.scale.y=-1;root.position.y=2*y
   renderer.setRenderTarget(shadeRT)
   renderer.render(sceneHall,cam)
   root.scale.y=1;root.position.y=0
   maps.mirrored.value=0
   maps.paneReflection.value=shadeRT.texture
   renderer.setRenderTarget(beauty15);renderer.render(sceneHall,cam)
   renderer.setRenderTarget(null)
   downGlow17(sz,true);renderer.render(flat,flatCam15)
 }
 function dispose(){
  root.traverse(m=>{if(m.isInstancedMesh)m.dispose()})
  Object.values(shapes).forEach(g=>g.dispose())
  pane17.material.dispose();pane17.geometry.dispose();paint.dispose();solids.dispose();board.dispose();post.dispose();shadeRT.dispose()
  sceneHall.clear();flat.clear()
 }
 return {info,drawHall,floorAt,plot,dispose,mezz:true,atrium:true,lookIn17,stand,framePhoto,onFourth,inLab,labAt,gateNear,doorTick,showLab,leaveLab,nearLabDoor,reportLab,dropLens}
}

// Lee Shau Kee Library. The two views of the reading court at 04:24–04:51
// and 06:49–07:01 fix the unequal elevations on the two sides of the hall.
function libraryCourt17(info){
 const sc=new T.Scene(),q=atriumFinish17(fixture17('李兆基图书馆 · 阅读中庭',0,0,0,.79),1)
 const {B,C,O,Q,put,label,rail,group:root,mats}=q
 const W=9.18,Z=14.42,H=19.176,Y=5.417,step=.155,patio=.31
 const sand='#e1d2b6',milk='#f3e8cd',quiet='#b2a588',wash='#ece1c6',rim='#c3b59b'
 const metal='#3a3834',oak='#9f633b',brass='#a37a48',coal='#312f2b',ink='#44433e',porcelain='#ede8dc'
 const bound=[],rays=[],tints=['#314651','#617776','#956042','#ac8040','#994b41','#e1c493','#aa7355','#7b7b72','#775245','#d0cebc']
 let seed=6174
 const rand=()=>((seed=Math.imul(seed,1103515245)+12345>>>0)/4294967296)
 const addWall=(x,z,w,d,lo=-.05,hi=2.1)=>bound.push([x,z,w/2+.228,d/2+.228,lo,hi])
 const box=(x,y,z,w,h,d,c=sand,m='limestone',a=0,p=0,r=0)=>B(x,y,z,w,h,d,c,m,a,p,r)
 function panel(g,c,m='limestone',shadows=true){
  if(!g.getAttribute('color')){
   const a=g.getAttribute('position').count,col=new T.Color(c),vs=new Float32Array(3*a)
   for(let i=0;i<a;i++)col.toArray(vs,i*3)
   g.setAttribute('color',new T.BufferAttribute(vs,3))
  }
  const mat=typeof m==='string'?mats[m]:m
  let obj=new T.Mesh(g,mat);obj.castShadow=shadows;obj.receiveShadow=shadows;root.add(obj)
  return obj
 }
 const facet=(pts,idx,c,m='limestone',s=true)=>{
  const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(pts.flat(),3))
  g.setIndex(idx);g.computeVertexNormals();return panel(g,c,m,s)
 }
 const plate=(p,idx,c,m)=>facet(p,idx,c,m,false)
 function mould(sh,x,y,z,d,a,c,m='limestone'){
  const g=new T.ExtrudeGeometry(sh,{bevelEnabled:false,curveSegments:34,depth:d})
  g.rotateY(-a*D);g.translate(x,y,z);return panel(g,c,m)
 }
 function band(cx,cy,cz,r,thick,deep,a,c,low=0,high=pi,m='ledge'){
  let sh=new T.Shape()
  sh.absarc(0,0,r,low,high,false)
  sh.absarc(0,0,r-thick,high,low,true);sh.closePath()
  mould(sh,cx,cy,cz,deep,a,c,m)
 }
 function tube(x,y,z,r,h,col,m='bronze'){put('f',x,y,z,r,h,r,col,m)}
 function post(x,y,z,h,span){
  box(x,y+h*.5,z,span,h,span,sand)
  for(let t of [0,1]){
   const dir=t?-1:1
   for(let [d,w,v,c] of [[.131,.167,.262,rim],[.299,.144,.083,milk],[.357,.078,.058,quiet]]){
    box(x,y+h*t+d*dir,z,span+w,v,span+w,c,'ledge')
   }
  }
 }
 function floorShape(points,h,thick,c,m='pave'){
  const sh=new T.Shape(points.map(([x,z])=>new T.Vector2(x,-z)))
  const geo=new T.ExtrudeGeometry(sh,{depth:thick,bevelEnabled:false});geo.rotateX(-pi/2);geo.translate(0,h-thick,0)
  return panel(geo,c,m)
 }
 function inlay(x,z,u,v,y,w=.08,col=coal,m='bronze'){
  const a=Math.atan2(v-z,u-x)/D
  box((x+u)*.5,y,(z+v)*.5,hypot(u-x,v-z)+.004,.009,w,col,m,a)
 }
 const plain=new T.MeshLambertMaterial({vertexColors:true,side:T.DoubleSide})
 for(let mat of Object.values(mats))mat.vertexColors=true
 mats.g.opacity=.181
 mats.g.roughness=.137
 const crestMat=new T.MeshLambertMaterial({alphaMap:atlas16[1],color:'#552d28',transparent:true,depthWrite:false})
 crestMat.onBeforeCompile=sh=>{sh.fragmentShader=sh.fragmentShader.replace('#include <alphamap_fragment>','diffuseColor.a *= 1.-smoothstep(.37,.96,texture2D(alphaMap,vAlphaMapUv).g);')}
 function seal(x,y,z,r){
  const obj=new T.Mesh(new T.PlaneGeometry(2*r,2*r),crestMat)
  obj.position.set(x,y,z);root.add(obj)
 }
 // Merge the handmade surfaces once per material. All arches, the umbrella
 // cloth and individual palm leaflets use the same local coordinate system.
 function noInstColor17(){
  for(let m of Object.values(mats))m.vertexColors=false
  const variants=new Map()
  for(let o of root.children.slice()){
   if(!o.isMesh||o.isInstancedMesh||!o.geometry.attributes.color)continue
   const old=o.material
   if(!variants.has(old)){
    const mat=old.clone();mat.vertexColors=true;mat.onBeforeCompile=old.onBeforeCompile
    mat.customProgramCacheKey=()=>old.customProgramCacheKey()+'_individual'
    variants.set(old,{mat,p:[],n:[],c:[],cast:o.castShadow})
   }
   const {p,n,c}=variants.get(old)
   const g=o.geometry,a=g.attributes,ind=g.index
   for(let i=0;i<(ind?ind.count:a.position.count);i++){
    let k=ind?ind.getX(i):i
    for(let [out,attr] of [[p,a.position],[n,a.normal],[c,a.color]])out.push(attr.getX(k),attr.getY(k),attr.getZ(k))
   }
   root.remove(o);g.dispose()
  }
  for(let {mat,p,n,c,cast} of variants.values()){
   let g=new T.BufferGeometry()
   for(let [k,a] of [['position',p],['normal',n],['color',c]])g.setAttribute(k,new T.Float32BufferAttribute(a,3))
   const mesh=new T.Mesh(g,mat)
   mesh.castShadow=mesh.receiveShadow=cast;root.add(mesh)
  }
 }
  // The rectangular lantern has a stepped reveal, fine glazing bars and deep
 // transverse girders. The upper opening is left clear, with sky behind it.
 mats.dome=new T.MeshBasicMaterial({transparent:true,depthWrite:false,opacity:.378,side:T.DoubleSide,toneMapped:false})
 function roof(){
  const steel='#435459',r=5.913,b=12.64,y=20.67
  for(let s of [-1,1]){
   box((r+W)*.5*s,H,0,W-r+.08,.54,2*Z+.965,wash)
   box(0,H,s*(Z+b)*.5,r*2+.17,.54,Z-b+.285,milk)
   for(let [inset,h,ht,wide,col] of [[.15,19.2,.342,.32,rim],[.123,19.414,.152,.335,milk],[.25,19.61,.238,.461,quiet],[.16,19.764,.073,.354,milk],[.176,20.081,.536,.343,'#afb9b4'],[.099,20.385,.086,.286,'#d7ded9'],[.068,20.528,.212,.185,steel]]){
    box(s*(r+inset),h,0,wide,ht,2*b+.433,col,'ledge')
    box(0,h,s*(b+inset),2*r+.475,ht,wide,col,'ledge')
   }
   for(let i=-7;i<=7;i++){
    box(s*(r-.013),19.92,i*1.58,.056,1.142,.042,'#8c978e','enamel')
    C(s*7.659,H-.269,i*1.672,.063,.027,'#e5dabd','tungsten')
   }
   for(let i=-4;i<=4;i++){
    box(i*1.314,19.915,s*(b-.033),.044,1.087,.088,'#8d9a96','enamel')
    C(i*1.222,H-.279,s*13.512,.076,.033,'#e9dcb9','tungsten')
   }
  }
  for(let i=0;i<=9;i++)box(i*1.314-r,y,0,.059,.127,2*b,steel,'bronze')
  for(let j=-8;j<=8;j++){
   const z=j*1.58
   box(0,y,z,2*r,.107,.058,steel,'bronze')
   if(j%4===0){
    box(0,y-.249,z,2*r+.226,.484,.138,steel,'bronze')
    for(let h of [y-.028,y-.496])box(0,h,z,2*r+.246,.052,.263,'#32454b','bronze')
    for(let i=-2;i<=2;i++){
     C(i*2.467,y-.612,z,.078,.218,steel,'bronze')
     C(i*2.467,y-.731,z,.061,.043,'#fff7d4','tungsten')
    }
   }
   if(j===8)continue
   for(let i=0;i<9;i++)box((.5+i)*1.314-r,y+.058,z+.79,1.309,.017,1.579,(i+j)%4?'#d1edf4':'#e7fbff','dome')
  }
 }
 roof()
 // The large round opening is a cutout. The bridge and the stacks are set
 // behind it, so a person moving under the glazed roof sees true parallax.
 function moon(){
  const z=-Z,r=3.863,y=10.243,lo=3.226
  const sh=new T.Shape()
  sh.moveTo(-W,0);sh.lineTo(-W,H);sh.lineTo(W,H);sh.lineTo(W,0);sh.lineTo(7.884,0)
  sh.lineTo(7.884,lo);sh.bezierCurveTo(4.437,5.084,-4.437,5.084,-7.884,lo)
  sh.lineTo(-7.884,0);sh.closePath()
  let ring=new T.Path()
  ring.absarc(0,y,r,0,pi*2,false)
  sh.holes.push(ring)
  mould(sh,0,0,z-.578,.578,0,sand)
  for(let [radius,w,d,c] of [[r+.045,.133,.181,quiet],[r+.197,.138,.253,milk],[r+.283,.074,.086,rim],[r+.38,.051,.057,milk]]){
   band(0,y,z-.016,radius,w,d,0,c,0,pi*2-.0001)
  }
  box(0,10.238,z-1.773,11.129,2.48,2.292,sand)
  for(let h of [8.919,11.557]){
   box(0,h,z-1.708,10.981,.159,2.29,rim,'ledge')
   box(0,h,z-.545,10.858,.083,.168,milk,'ledge')
  }
  for(let [a,b,h,c] of [[-.607,2.848,.299,quiet],[-.445,2.692,.177,rim],[-.338,2.476,.149,porcelain]]){
   box(0,y,z+a,b,b,h,c,'ledge')
  }
  seal(0,y,z-.248,.975)
  for(let h of [7.499,12.819,17.168]){
   box(0,h,z-4.812,22.512,5.126,.378,'#847962')
   for(let i=-5;i<=5;i++){
    box(i*1.494,h,z-4.4,1.082,3.704,.232,coal,'bronze')
    box(i*1.494,h,z-4.242,.871,3.53,.144,'#52636b','insert')
    for(let a of [-.944,.438,.867])box(i*1.494,h+a,z-4.125,1.036,.061,.119,metal,'s')
   }
   box(0,h-1.977,z-2.879,22.212,.249,4.216,'#a09174')
  }
  for(let [h,d,c,w] of [[4.551,.14,rim,.123],[4.74,.164,milk,.191],[4.867,.063,quiet,.131],[5.912,.061,rim,.184],[6.031,.103,milk,.123],[14.769,.129,rim,.155],[15.034,.28,milk,.372],[15.237,.129,quiet,.424]]){
   box(0,h,z+.07,18.161,d,w,c,'ledge')
  }
  // Narrow strip at roof height and the octagonal window to the right.
  box(0,16.489,z+.039,18.123,2.476,.109,'#e2d7c0')
  for(let i=-1;i<=1;i++){
   box(i*1.168,16.346,z+.117,.883,1.765,.094,ink,'bronze')
   box(i*1.168,16.346,z+.169,.695,1.593,.039,'#566570','insert')
  }
  function octWindow(x,h,R){
   for(let j=0;j<8;j++){
    const a=(j+1)*pi/4
    const radial=(r,d,w,c)=>box(x+r*cos(a),h+r*sin(a),z+.128,w,2.002*(r+w*.5)*Math.tan(pi/8),d,c,'ledge',0,0,a/D)
    radial(R+.085,.172,.164,rim);radial(R,.194,.096,milk);radial(R-.091,.158,.133,quiet)
    radial(R-.181,.195,.149,metal)
   }
   const p=new T.Shape()
   for(let i=0;i<8;i++){
    let a=(i+.5)*pi/4
    p[i?'lineTo':'moveTo']((R-.164)*cos(a),(R-.164)*sin(a))
   }
   p.closePath();mould(p,x,h,z+.048,.064,0,'#3d4f54','insert')
   box(x,h,z+.148,2*R-.428,.05,.053,coal,'bronze')
   for(let t of [-1,1])box(x+t*.253,h,z+.147,.057,R*1.328,.056,coal,'bronze')
  }
  octWindow(7.212,13.292,.794)
  for(let t of [-1,1])octWindow(t*8.565,1.972,.642)
  box(0,5.297,z+.033,2.31,1.328,.268,rim,'ledge')
  box(0,5.301,z+.154,2.165,1.238,.166,milk,'ledge')
  for(let [r,d,c] of [[.556,.213,rim],[.414,.261,'#c69877']])put('f',0,5.304,z+.221,r,d,r,c,'ledge',0,90)
  // Inner reveals of the shallow arch run down to the side columns.
  for(let i=0;i<54;i++){
   let x=-7.884+i*15.768/54,X=x+15.768/54
   let y=t=>4.617-.02238*t*t
   rail(x,y(x),z+.012,X,y(X),z+.012,.118,rim,'ledge',true)
   rail(x,y(x)-.042,z-.687,X,y(X)-.042,z-.687,.086,quiet,'ledge',true)
  }
  for(let x of [-7.994,7.994])box(x,1.626,z,.18,3.263,.224,rim,'ledge')
  for(let a of [-1,1]){
   box(a*8.062,2.148,z-3.715,.378,4.429,7.42,sand)
   box(a*6.274,1.851,z-7.414,4.602,3.998,.37,wash)
   for(let j=0;j<3;j++)C(a*4.658,4.581,z-.258-j*2.887,.096,.107,'#ffeecc','tungsten')
  }
  box(0,4.845,z-4.1,16.452,.471,7.346,wash)
  box(0,.13,z-3.617,16.86,.354,7.933,porcelain,'pave')
  for(let i=-2;i<=2;i++){
   let x=i*1.558
   box(x,1.865,z-7.435,1.54,3.294,.033,'#8da8b0','g')
   for(let y of [.358,1.367,2.876,3.625])box(x,y,z-7.41,1.557,.069,.087,metal,'bronze')
   for(let a of [-1,1])box(x+a*.754,1.979,z-7.41,.061,3.432,.103,metal,'bronze')
  }
  for(let x of [-5.52,-2.541,4.113,5.91]){
   C(x,2.467,z-12,.175,5.478,'#694e33','wood')
   for(let j=0;j<8;j++)O(x+sin(j*19)*1.37,5.431+.511*sin(j*12),z-11.714+1.37*cos(j*19),1.243,1.828,1.26,j%3===0?'#6b803f':'#809856','leaf')
  }
  box(0,-.07,z-17,40,.615,21,rim,'pave')
 }
 moon()


  const bay=2*Z/5
 // Left-hand archivolts reveal real balconies and second floor recesses.
 // Across the court, the lower openings have shallow segmental heads.
 function wallBays(s){
  const left=s<0,x=s*W,heading=90*s
  const at=(u,h,z,dx,dy,dz,c,m)=>box(x-u*s,h,z,dx,dy,dz,c,m)
  const moulding=(r,h,z,w,t,u,c,m='ledge')=>band(x-u*s,h,z,r,w,t,heading,c,0,pi,m)
  function sideglass(v,base,w,h,arched=true){
   let a=base+h,rr=w/2
   at(-.018,base+h*.5,v,.062,h,w,'#637980','insert')
   if(arched){
    let sh=new T.Shape()
    sh.absarc(0,0,rr,0,pi,false);sh.closePath()
    mould(sh,x+.055*s,a,v,.077,heading,'#657679','insert')
    moulding(rr+.043,a,v,.14,.091,.024,metal,'bronze')
    moulding(rr-.215,a,v,.061,.074,.031,ink,'s')
    for(let dir of [-1,1])rail(x-.079*s,a+.216,v+dir*.465,x-.079*s,a+.676,v+dir*.873,.046,coal,'bronze',true)
    at(.056,a+.253,v,.077,.081,w-.124,coal,'bronze')
    at(.033,a+.113,v,.109,.143,.148,metal,'s')
   }
   for(let dir of [-1,1]){
    for(let edge of [rr,rr-.318])at(.06,base+h*.5,v+dir*edge,.129,h,edge===rr?.131:.064,metal,'bronze')
    at(.098,a*.5+base*.5,v+dir*(rr-.128),.034,h*.967,.026,'#a2a491','enamel')
   }
   for(let h0 of [0,.288,h-.332,h])at(.07,base+h0,v,.13,.086,w,metal,'bronze')
   at(.132,base-.058,v,.241,.162,w+.293,rim,'ledge')
   at(.121,base-.219,v,.169,.096,w+.196,milk,'ledge')
  }
  function talisman(v,h){
   at(.246,h,v,.143,1.433,.435,coal,'bronze')
   at(.351,h,v,.22,1.284,.283,'#ece3cc','tungsten')
   for(let k of [-1,1])at(.482,h,v+k*.133,.049,1.36,.034,metal,'bronze')
   for(let t of [-.67,-.532,-.177,.177,.532,.67])at(.412,h+t,v,.199,.045,.384,ink,'bronze')
  }
  for(let i=0;i<=5;i++){
   let v=(i-2.5)*bay
   if(i>0&&i<5){
    at(.018,9.467,v,.746,18.942,1.007,wash)
    at(.228,9.595,v,.361,18.796,.772,sand)
    for(let t of [-.471,.471])at(.412,9.84,v+t,.084,10.51,.077,rim,'ledge')
    at(.213,4.129,v,.449,.968,1.111,rim,'ledge')
    at(.39,4.158,v,.123,.919,1.04,sand,'ledge')
    for(let [d,r,c] of [[.517,.369,quiet],[.541,.307,milk]])put('f',x-s*d,4.141,v,r,.133,r,c,'ledge',0,0,90)
    if(!left)talisman(v,2.28)
    at(.274,.281,v,.493,.541,1.18,rim,'ledge')
    at(.334,.576,v,.538,.096,1.214,milk,'ledge')
    for(let h of [6.592,10.442,14.847])at(.392,h,v,.072,.039,.821,quiet,'ledge')
   }
   if(i===5)break
   v+=bay/2
   for(let [h,H,w,col] of [[3.925,.814,bay,rim],[4.62,.131,bay+ .037,quiet],[4.77,.234,bay,wash],[4.938,.069,bay,rim],[5.046,.117,bay,milk]]){
    at(.02,h,v,.612,H,w,col,'ledge')
   }
   at(.31,4.123,v,.057,.421,2.669,'#38362b','bronze')
   for(let k=-13;k<=13;k++)at(.341,4.123,v+.096*k,.028,.414,.014,'#aca18c','enamel')
   if(left){
    for(let [u,d,w,h0,c] of [[-.64,.491,5.087,.439,quiet],[-.416,.315,4.868,.344,wash],[-.188,.197,4.729,.235,rim],[.071,.194,4.572,.106,milk]]){
     at(u,3.609+h0*.5,v,d,h0+.014,w,c,'ledge')
     for(let a of [-1,1])at(u,1.986,v+a*w*.5,d,3.411,.147,c,'ledge')
    }
    at(-.871,4.632,v,1.223,1.575,5.247,sand)
    // A pierced wall above the cafe. Each opening has three stone rings.
    const R=2.206,S=12.365
    const sh=new T.Shape()
    sh.moveTo(-bay/2,5.037);sh.lineTo(-bay/2,15.285);sh.lineTo(bay/2,15.285);sh.lineTo(bay/2,5.037);sh.lineTo(R,5.037);sh.lineTo(R,S)
    sh.absarc(0,S,R,0,pi,false);sh.lineTo(-R,5.037);sh.closePath()
    mould(sh,x-.876,0,v,1.014,-90,sand)
    for(let [r,w,d,c] of [[.297,.083,.065,quiet],[.208,.147,.106,milk],[.036,.091,.157,rim],[-.058,.067,.043,wash]]){
     moulding(R+r,S,v,w,d,.124,c)
     for(let t of [-1,1])at(.121+d*.5,(S+5.06)*.5,v+t*(R+r-w/2),d,S-5.05,w,c,'ledge')
    }
    for(let t of [-1,1])for(let j=0;j<12;j++){
     at(-.375,5.22+j*.611,v+t*R,.869,.019,.019,rim,'ledge')
    }
    // A curved solid balcony projects in front of the recessed gallery.
    const k=9.787,cc=x-3.109
    const edgePts=[]
    for(let n=0;n<=32;n++){
     const ang=(n/32-.5)*1.384
     edgePts.push([cc+3.291*cos(ang),v+3.291*sin(ang)])
    }
    floorShape([[x-1.791,v-2.107],...edgePts,[x-1.791,v+2.107]],k,.357,rim,'limestone')
    for(let j=0;j<32;j++){
     let [ax,az]=edgePts[j],[bx,bz]=edgePts[j+1]
     const len=hypot(ax-bx,az-bz),angle=Math.atan2(bz-az,bx-ax)/D
     for(let [u,h,t,c] of [[-.222,.109,.234,rim],[.262,.854,.161,sand],[.773,.17,.222,wash],[.877,.068,.26,quiet]]){
      box((ax+bx)*.5,k+u,(az+bz)*.5,len+.012,h,t,c,u===.262?'limestone':'ledge',angle)
     }
    }
    at(-2.341,k-.236,v,2.318,.377,bay,wash)
    at(-.233,Y+.48,v,.357,1.027,4.395,sand)
    at(-.227,Y+1.053,v,.492,.124,4.511,rim,'ledge')
    for(let ht of [Y+3.137,k+3.352]){
     C(x-1.536,ht,v,.189,.424,'#382c24','bronze')
     C(x-1.536,ht+.525,v,.023,1.197,metal,'s')
     C(x-1.536,ht-.228,v,.143,.052,'#ffdfab','tungsten')
    }
    at(-4.76,13.384,v,7.697,.287,bay,milk)
    at(-2.104,14.269,v,.235,2.527,bay,'#86775c')
   }else{
    // Pair of stone casements above a wide, low arched window.
    at(-.336,9.244,v,.642,12.174,bay,sand)
    at(.012,2.223,v,.11,3.811,bay,rim)
    for(let j=0;j<4;j++){
     let d=j*.176,L=4.953-j*.326
     at(.07+d*.29,3.555-d,v,.214,.138,L,j%2?quiet:wash,'ledge')
     for(let dir of [-1,1])at(.064+d*.29,2.014,v+dir*L/2,.214,3.262-2*d,.135,j%2?quiet:wash,'ledge')
    }
    let r=3.31,cy=.217,head=new T.Shape(),angle=Math.acos(1.917/r)
    head.absarc(0,0,r,angle,pi-angle,false);head.lineTo(-1.917,.39);head.lineTo(1.917,.39);head.closePath()
    mould(head,x-.295,cy,v,.076,90,'#6c8881','insert')
    band(x-.367,cy,v,r,.104,.055,90,coal,angle,pi-angle)
    for(let j=-2;j<=2;j++){
     const t=j*.906,top=cy+Math.sqrt(r*r-t*t)
     at(.401,(top+.597)/2,v+t,.091,top-.597,.088,metal,'bronze')
    }
    at(.398,2.726,v,.088,.08,3.78,metal,'bronze')
    at(.104,9.967,v,.113,.051,bay,rim,'ledge')
    sideglass(v,6.031,2.121,2.861,false)
    sideglass(v,10.519,2.157,2.341)
    for(let [r,w,h,c] of [[1.453,.113,.154,rim],[1.331,.071,.223,milk],[1.227,.091,.136,quiet]]){
     moulding(r,12.86,v,w,h,.092,c)
     for(let k of [-1,1])at(.174,11.61,v+(r-.5*w)*k,.159,2.461,w,c,'ledge')
    }
    for(let t of [-1.891,1.891])at(.14,9.88,v+t,.282,9.477,.261,wash)
   }
   at(-.232,17.067,v,.533,4.107,bay,sand)
   for(let [y,ht,d,c] of [[14.943,.129,.579,rim],[15.156,.324,.788,wash],[15.389,.119,.981,rim],[15.511,.134,1.152,milk]]){
    at(.118,y,v,d,ht,bay+.01,c,'ledge')
   }
   if(!left)sideglass(v,16.137,2.192,1.986,false)
   else{
    for(let j=-3;j<=3;j++)at(.091,17.255,v+.688*j,.165,2.864,.055,rim,'ledge')
   }
  }
 }
 wallBays(-1);wallBays(1)


  // The cafe curves round the lower polished floor. Its edge is eased in
 // plan while the treads keep a constant rise. The walking solver below
 // samples this same curve to support diagonal approaches.
 const curve=x=>3.59+9.782/(1+Math.exp((x+2.21)*.823))
 const profile=(x,z)=>{
  const tread=curve(x)
  if(z<tread)return patio
  if(z<=tread+.414)return step
  return 0
 }
 function makeFloor(){
  box(0,-.11,2.357,W*2+.52,.22,34.286,'#e4e2d5','mirror')
  for(let i=0;i<2;i++){
   let path=[]
   for(let j=0;j<=129;j++){
    let x=-W+2*W*j/129
    path.push([x,curve(x)+i*.414])
   }
   floorShape([[-W,-Z-.073],...path,[W,-Z-.073]],patio-step*i-.011,.145,coal,'bronze')
   if(!i)floorShape([[-W,-Z-.079],...path.map(([x,z])=>[x,z-.281]),[W,-Z-.079]],patio,.072,'#a4a094','pavers')
   for(let j=0;j<129;j++){
    const [x,z]=path[j],[u,v]=path[j+1]
    inlay(x,z,u,v,patio-step*i-.004,.045,'#5c5450','ledge')
    if(!i)inlay(x,z-.216,u,v-.216,patio+.001,.044,metal,'bronze')
   }
  }
  const mark=(x,h)=>{
   const z=curve(x)+.016+(h<.14?.414:0),j=Math.atan2(curve(x+.046)-curve(x-.046),.092)/D
   label('当 心 台 阶',x,h,z,.783,.108,'#252119',j,700,'#d6b841')
  }
  for(let x of [-6.421,-2.988,-.652,1.731,5.182])mark(x,.224)
  for(let z of [-11.408,-6.683,-1.957,2.769,7.493,12.215]){
   let last=z<3?W:z<10?-2.906:-5.317
   box((-W+last)/2,.314,z,W+last,.007,.096,'#464136','bronze')
  }
  for(let x of [-8.374,-3.518,2.469,7.967]){
   const z=curve(x)-.338
   box(x,.314,(z-Z)/2,.069,.007,z+Z,coal,'bronze')
  }
  for(let z of [-8.923,.391]){
   tube(-1.232,.317,z,1.079,.011,coal,'bronze')
   tube(-1.232,.323,z,.934,.008,'#ece3cd','pave')
   for(let i=0;i<48;i++){
    const a=i*pi/24
    box(-1.232+.753*cos(a),.331,z+.753*sin(a),.187,.005,.033,rim,'bronze',a/D+28)
   }
  }
  for(let q of [0,1]){
   let x=3.069+q*6.812
   inlay(x,3.89,x+3.976,10.635,.005,.091,'#383739')
   inlay(x+3.976,10.635,x+4.69,16.57,.005,.091,'#383739')
  }
  for(let i=0;i<41;i++){
   let h=t=>17.166-.0251*(t-.982)**2
   let a=-9.19+i*.452,b=a+.452
   inlay(a,h(a),b,h(b),.006,.233,'#3d3530')
  }
  // Right-hand reading terrace and the five dark stone risers.
  box(6.012,.518,-6.042,6.214,.451,16.939,'#837f70','ledge')
  box(6.012,.772,-6.042,6.213,.065,16.939,'#867d69','pavers')
  for(let j=0;j<5;j++){
   const y=.161*(j+1),z=3.973-.349*j
   box(6.143,y*.5,z,4.192,y,.362,'#352f2b','bronze')
   box(6.143,y-.024,z+.016,4.188,.042,.381,'#514842','ledge')
   box(6.142,y+.001,z+.145,4.167,.006,.033,'#938976','enamel')
  }
  label('小心台阶',6.14,.391,3.457,.774,.119,'#252119',0,700,'#c8ab33')
  // The elevated part of the room has its own approach from the coffee bar.
  for(let j=0;j<3;j++){
   let h=patio+.165*(j+1)
   box(2.136+j*.298,h-.154,-7.143,.319,.3,3.009,coal,'bronze')
   box(2.136+j*.298,h-.027,-7.143,.33,.049,3.025,'#61554e','ledge')
  }
 }
 makeFloor()
 function courtSurface(x,z){
  if(x>=4.094&&x<8.217&&z>2.263&&z<=4.155)return .805*clamp((4.201-z)/1.751,0,1)
  if(x>2.905&&z<2.434&&z>=-Z)return .805
  if(z>-8.603&&z< -5.698&&x>=1.972&&x<=2.914)return patio+.495*clamp((x-1.963)/.9,0,1)
  if(z< -Z)return patio
  if(x< -W)return patio
  return profile(x,z)
 }


  // Cafe furniture. The articulated ribs keep the cream cloth clear of the
 // tables. In the oblique approach, the undersides catch light from the court.
 function parasol(x,z){
  const h=patio
  tube(x,h+.102,z,.336,.204,'#514a3e')
  tube(x,h+1.369,z,.034,2.758,'#d6ccaa','enamel')
  tube(x,h+1.851,z,.064,.244,quiet,'bronze')
  tube(x,h+2.848,z,.081,.133,'#d6c489','ledge')
  O(x,h+2.921,z,.081,.071,.081,'#dbc9a0','enamel')
  const N=8,R=1.948
  const point=(j,t)=>[x+R*t*cos(2*pi*j/N+.38),h+2.857-.491*t,z+R*t*sin(2*pi*j/N+.38)]
  for(let j=0;j<N;j++){
   const base=point(j,0),edge=point(j,1)
   rail(...base,...edge,.027,wash,'enamel')
   rail(x,h+1.946,z,...point(j,.534),.023,'#d4c9a9','enamel')
   O(...edge,.031,.026,.029,'#a69061','bronze')
   for(let i=0;i<5;i++){
    const t=i/5,u=t+.2
    const pt=(d,r)=>{
     let a=point(j,r),b=point(j+1,r)
     return [a[0]+d*(b[0]-a[0]),a[1]+.04-4*d*(1-d)*r*.058,a[2]+d*(b[2]-a[2])]
    }
    const pieces=[pt(t,.156),pt(t,1),pt(u,1),pt(u,.156)]
    facet(pieces,[0,2,1,0,3,2],'#ffffdc','cloth')
    rail(...pt(t,1),...pt(u,1),.018,'#ddcaa2','ledge')
    facet([[x,h+2.909,z],pt(t,.164),pt(u,.164)],[0,2,1],'#f5edcc','cloth')
   }
  }
 }
 mats.cloth=new T.MeshStandardMaterial({side:T.DoubleSide,roughness:.876,emissive:new T.Color('#ffe3a3'),emissiveIntensity:.41})
 mats.cloth.onBeforeCompile=s=>{
  s.uniforms.golden=finishNight
  s.fragmentShader='uniform float golden;\n'+s.fragmentShader.replace('#include <opaque_fragment>',`
    float light=gl_FrontFacing?1.0:.63;
    outgoingLight*=1.-golden*.37;
    outgoingLight+=diffuseColor.rgb*light*vec3(.35,.249,.071)*(1.-golden*.72);
    #include <opaque_fragment>`)
 }
 function chair(x,y,z,yaw,tone='#9d714e',colour='#d0b998',chairW=.469){
  let a=yaw*D
  const at=(u,h,v)=>[x+u*cos(a)-v*sin(a),y+h,z+u*sin(a)+v*cos(a)]
  const timber='#8e5d37'
  box(...at(0,.427,0),chairW,.043,.46,tone,'wood',yaw)
  box(...at(0,.474,0),chairW+.016,.071,.452,colour,'enamel',yaw)
  for(let s of [-1,1]){
   for(let i of [-1,1])rail(...at(s*(chairW/2-.031),.022,i*.22),...at(s*(chairW/2-.071),.424,i*.171),.034,timber,'wood',true)
   rail(...at(s*chairW*.414,.23,.197),...at(s*chairW*.476,.806,.249),.026,timber,'wood',true)
   rail(...at(s*chairW*.394,.262,-.19),...at(s*chairW*.394,.256,.201),.026,timber,'wood',true)
  }
  for(let j=-3;j<=3;j++){
   const p=j/3.49
   box(...at(chairW*p*.509,.788,.273-.068*p*p),chairW*.171,.222,.035,colour,'enamel',yaw-p*24,-6)
  }

 }
 function books(x,h,z,n=2,w=.231){
  let y=h
  for(let j=0;j<n;j++){
   let a=rand()*32-16,d=.023+rand()*.025,c=tints[Math.floor(rand()*tints.length)]
   box(x,y+d*.5,z,w+.012,d+.007,w*1.234,c,'enamel',a)
   box(x-.002,y+d*.5,z+.004,w+.009,d-.004,w*1.244,'#ede4d0','writing',a)
   y+=d+.008
  }
 }
 function beaker(x,y,z){
  Q(x,y+.081,z,.052,.157,'#e8d7b5','enamel')
  tube(x,y+.153,z,.055,.023,'#544639','bronze')
  tube(x,y+.172,z,.051,.011,'#483f39','bronze')
  tube(x,y+.092,z,.049,.032,'#8d6d4a','wood')
 }
 function table(x,h,z,r=.69,round=true){
  if(round){
   tube(x,h+.04,z,.317,.059,metal)
   tube(x,h+.357,z,.055,.693,ink)
   tube(x,h+.696,z,r,.043,'#80532f','wood')
   tube(x,h+.733,z,r+.007,.038,'#b98a57','wood')
  }else{
   box(x,h+.724,z,1.432,.068,.734,'#bd8e5e','wood')
   for(let side of [-1,1]){
    box(x+.585*side,h+.355,z,.051,.699,.068,metal,'s')
    box(x+.585*side,h+.036,z,.063,.058,.602,metal,'bronze')
   }
  }
  let u=x-.244+rand()*.449
  if(rand()<.852)books(u,h+.758,z+.178,1+Math.floor(rand()*3),.217)
  if(rand()<.783)beaker(x-.38,h+.752,z-.205)
  if(rand()<.475){
   box(x+.266,h+.769,z-.091,.354,.019,.239,'#77716d','enamel')
   box(x+.266,h+.886,z-.231,.347,.228,.016,'#353539','bronze',0,-14)
   box(x+.266,h+.889,z-.222,.324,.199,.009,'#608495','insert',0,-14)
  }
 }

 function alongTables(){
  for(let i=0;i<6;i++){
   let z=10.697-4.143*i,x=-6.389-.192*sin(17*i)
   table(x,patio,z)
   parasol(x,z)
   for(let j=0;j<4;j++){
    let a=pi*j*.5+.11+.194*rand()
    chair(x-.914*sin(a),patio,z+.924*cos(a),a/D+(rand()-.5)*8,'#9e6845',j===1&&i%2?'#826c53':'#d9c8a3')
   }
   addWall(x,z,2.37,2.374)
   // Shorter independent cafe tables in alternate bays.
   if(i===2||i===4){
    table(-3.428,patio,z,.55,false)
    chair(-3.523,patio,z+.749,-8);chair(-3.548,patio,z-.741,182)
    addWall(-3.419,z,1.782,1.943)
   }
  }
 }
 alongTables()

 // Planters, frosted bollard lights, and the dark granite stair cheeks.
 function lantern(x,z,h){
  box(x,h+.065,z,.342,.113,.323,coal,'bronze')
  box(x,h+.326,z,.241,.449,.232,'#fbf0cd','tungsten')
  for(let i of [-1,1])for(let j of [-1,1])box(x+.129*i,h+.302,z+.123*j,.029,.489,.033,metal,'bronze')
  for(let j=0;j<7;j++)box(x,h+.118+.074*j,z,.278,.024,.269,metal,'s')
  box(x,h+.614,z,.344,.111,.32,coal,'bronze')
  box(x,h+.704,z,.212,.063,.195,ink,'ledge')
 }
 function shrub(x,h,z,r,size,n=24){
  for(let i=0;i<n;i++){
   let a=i*2.406,b=Math.sqrt((i+.5)/n),dy=size*(.579+.283*rand()),c=['#536641','#849953','#304f29','#9b9b58'][i%4]
   put('p',x+cos(a)*b*r,h+dy*.392,z+sin(a)*b*r,.038+size*.051,dy,.024+size*.024,c,'leaf',-a/D,21+31*b,14*sin(a))
  }
 }
 function planter(x,z,w,d,lo,hi){
  box(x,(hi+lo)*.5,z,w,hi-lo,d,'#8d8b78','ledge')
  box(x,hi-.052,z,w+.058,.124,d+.058,'#777264','ledge')
  box(x,hi+.016,z,w-.14,.04,d-.14,'#463929','wood')
  for(let i=-w*.5+.223;i<w*.5-.052;i+=.342)for(let j=-d*.5+.223;j<d*.5-.073;j+=.379){
   shrub(x+i,hi+.009,z+j,.227,.246+rand()*.148,13)
  }
  addWall(x,z,w,d)
 }
 for(let [x,z,h] of [[3.634,3.864,.936],[8.575,3.864,.936],[1.57,4.733,.683],[-8.188,13.504,.715],[2.859,-5.287,1.097],[2.859,-9.047,1.097]]){
  box(x,h/2,z,.699,h,.706,'#382f26','bronze')
  box(x,h-.032,z,.754,.094,.77,'#554a39','ledge')
  lantern(x,z,h)
  addWall(x,z,.727,.738)
 }
 planter(2.622,4.187,1.637,.708,.01,.584)
 planter(3.189,-1.259,.662,7.211,.323,.966)
 planter(3.189,-11.866,.661,4.624,.323,1.107)
 planter(8.396,-.367,.773,3.794,.795,1.253)
 // Reading lamps and armchairs on the raised right side.
 function armchair(x,z,a,c,y=.804){
  const tr=(u,v)=>[x+u*cos(a*D)-v*sin(a*D),z+v*cos(a*D)+u*sin(a*D)]
  const seat=(u,h,v,w,H,d,col)=>{let [x,z]=tr(u,v);box(x,y+h,z,w,H,d,col,'enamel',a)}
  seat(0,.227,0,.784,.311,.669,metal)
  seat(0,.482,0,.817,.184,.796,c)
  seat(0,.782,.305,.784,.512,.173,c)
  for(let t of [-1,1])seat(.422*t,.532,0,.107,.324,.792,c)
  addWall(x,z,.884,.817)
 }
 for(let j=0;j<3;j++){
  const z=.824-4.663*j
  for(let k of [-1,1])armchair(5.866+1.131*k,z,-k*88,j%2?'#6c6658':'#747454')
  tube(5.866,1.32,z,.482,.057,'#b59567','wood');tube(5.866,1.09,z,.081,.485,metal)
  beaker(5.985,1.351,z-.087)
  addWall(5.866,z,.884,.824)
  tube(4.156,1.242,z-.923,.163,.891,metal)
  Q(4.156,1.808,z-.923,.179,.24,'#f5e5c1','tungsten')
 }
 // Slender ruffled palm fronds made of paired tapered leaflets.
 function palm(x,z,y,h,r){
  for(let i=0;i<18;i++){
   let t=i/18
   tube(x+.071*t,y+t*h,z,r*(1.33-.459*t),h/17.9,i%2?'#685437':'#584628','wood')
  }
  for(let j=0;j<17;j++){
   const a=j*2.399,e=j/16,f=.554+.595*rand()
   let length=f*(1.034+e*1.528),up=2.361-e*1.074
   const p=(t,v=0,drop=0)=>[x+.06+t*length*cos(a)-v*sin(a),y+h-.322+t*up-2.064*t*t*e-drop,z+t*length*sin(a)+v*cos(a)]
   for(let i=0;i<9;i++)rail(...p(i/9),...p((i+1)/9),.017,'#4e643c','leaf')
   for(let i=1;i<24;i++)for(let s of [-1,1]){
    let t=i/24,w=s*(.146+.271*sin(t*pi))
    facet([p(t),p(t+.176,w*.531,.087),p(t+.233,w,.467+.184*e),p(t+.038)],[0,1,3,1,2,3],i%4?'#284b25':'#4b6e36','leaf')
   }
  }
 }
 mats.leaf.side=T.DoubleSide
 planter(7.201,-12.078,2.752,2.25,.807,1.337)
 palm(7.097,-12.631,1.423,4.195,.16)
 palm(6.671,-11.227,1.419,3.241,.101)
 for(let z of [-8.651,-2.884,2.884,8.651]){
  let x=-8.421
  Q(x,.742,z,.264,.804,'#b1a68e','ledge')
  shrub(x,1.08,z,.117,1.091)
  addWall(x,z,.614,.575)
 }
 // Counter below the far arch, with a planter screen and illuminated case.
 function counter(){
  let x=1.117,z=-10.932,l=3.096
  box(x,.835,z,l,1.121,1.174,'#644936','wood')
  for(let i=0;i<31;i++)box(x-1.49+.099*i,.855,z+.612,.047,.946,.077,'#a27c55','wood')
  box(x,1.384,z,l+.187,.126,1.241,'#c8bda4','ledge')
  for(let a of [-1,1])for(let k of [-1,1])box(x+1.474*a,1.794,z+.489*k,.057,2.87,.057,ink,'bronze')
  box(x,3.138,z,3.196,.223,1.284,'#423d33','bronze')
  for(let i=0;i<10;i++)shrub(x-1.451+.322*i,3.258,z+.227,.18,.477,13)
  for(let a of [-1,1]){
   box(x+.756*a,2.749,z+.524,1.283,.585,.049,'#363e37','bronze')
   for(let i=0;i<4;i++)box(x+.76*a,2.938-.115*i,z+.554,1.078-.094*(i%3),.021,.017,'#e9c88c','writing')
  }
  for(let i=0;i<5;i++)beaker(x-.336+i*.131,1.465,z+.362)
  box(x-.944,1.805,z,.725,.691,.635,'#938575','enamel')
  box(x-.937,1.716,z+.331,.585,.432,.087,coal,'bronze')
  for(let h of [1.559,1.818,2.127]){
   box(x+.916,h,z+.089,.937,.041,.81,'#635337','bronze')
   for(let i=0;i<4;i++)O(x+.634+i*.192,h+.048,z+.367,.108,.064,.082,i%3?'#c58537':'#eac483','wood')
  }
  box(x+.916,1.829,z+.478,.91,.576,.035,'#9bc1c6','g')
  addWall(x,z,l+.16,1.357)
 }
 counter()


  // Furniture and exits beyond the photographed court are indicative.
 // An open staircase links the reading aisle with the balcony behind the arches.
 const rackWood='#735339',rackTop='#b48758'
 function shelf(x,h,z,w,angle=0,bookCount=26){
  const a=angle*D
  function block(u,y,v,dx,dy,dz,c,m='wood'){
   box(x+u*cos(a)-v*sin(a),h+y,z+v*cos(a)+u*sin(a),dx,dy,dz,c,m,angle)
  }
  block(0,1.103,0,w,2.212,.14,rackWood)
  for(let d of [-1,1])block(d*w*.5,1.096,.103,.065,2.222,.432,rackWood)
  for(let i=0;i<=6;i++){
   let y=.137+.342*i
   block(0,y,.132,w+.112,.045,.421,rackTop)
   if(i===6)continue
   for(let j=0;j<bookCount;j++){
    const bw=(w-.117)/bookCount,ht=.189+.105*rand(),u=-(w-.117)*.5+(j+.5)*bw
    if(rand()<.062)continue
    const d=.235+rand()*.053
    block(u,y+.023+ht*.5,d*.5+.026,bw*.961,ht,d,tints[Math.floor(rand()*tints.length)],'writing')
    if(rand()<.64)block(u,y+.047+.063*rand(),d+.027,.885*bw,.027,.006,'#d5ceb7','writing')
   }
  }
  block(0,2.224,.14,w+.128,.067,.501,rackWood)
 }
 function booksWing(){
  box(-12.896,.087,0,7.867,.442,29.205,'#cdbb9d','pave')
  box(-16.773,7.273,0,.476,14.525,29.6,rim)
  for(let s of [-1,1])box(-13.262,6.871,s*14.441,8.596,13.694,.518,'#99876e')
  box(-11.909,Y-.159,0,5.373,.318,29.054,'#d9c6aa','pave')
  for(let [a,b] of [[-14.415,-3.991],[6.092,14.415]])box(-15.584,Y-.159,(a+b)/2,2.071,.318,b-a,milk,'pave')
  box(-14.246,9.541,0,4.817,.511,29.083,'#b8ac92','ledge')
  box(-14.333,13.298,0,6.154,.392,29.243,rim,'ledge')
  for(let [y,i] of [[patio,0],[Y,1],[9.787,2]]){
   for(let j=-3;j<=3;j++){
    if(i!==0||Math.abs(j)>1)shelf(-16.279,y,j*3.824,3.687,-90,i===2?14:37)
    if(!i&&Math.abs(j)>1)addWall(-16.166,j*3.824,.604,3.718)
    if(i===1&&Math.abs(j)>1)addWall(-16.166,j*3.824,.604,3.718,4.19,6)
    if(i<2){
     box(-12.228,y+3.886,j*3.832,.242,.079,2.139,'#f9e7cb','tungsten')
     box(-12.228,y+3.946,j*3.832,.319,.079,2.214,rim,'ledge')
     if(!i)for(let k of [-.5,.5])C(-12.228,y+4.319,j*3.832+k*1.876,.018,.692,metal,'s')
    }
   }
   for(let j of [-1,1]){
    shelf(-12.483,y,j*13.717,3.434,j===1?180:0,29)
    if(i<2)addWall(-12.483,j*13.623,3.499,.71,y-.177,y+1.497)
   }
   if(i===2)continue
   for(let j of [-1,1]){
    let z=j*8.871
    table(-12.046,y,z,.68,false)
    chair(-12.046,y,z+.751,4);chair(-12.046,y,z-.741,183)
    addWall(-12.046,z,1.476,1.971,y-.177,y+1.229)
   }
  }
  for(let s of [-1,1])for(let z of [4.772,1.515,-2.48,-6.429]){
   let x=s<0?-10.322:-12.94
   if(s===1&&z<-4)continue
   box(x,Y+.318,z,.62,.64,1.272,'#98856b','ledge')
   shrub(x,Y+.651,z,.311,.617)
   addWall(x,z,.671,1.297,Y-.011,Y+1)
  }
  const lo=.31,w=1.867,v0=6.088,run=.31,n=30,rise=(Y-lo)/n,pause=.78
  for(let i=0;i<n;i++){
   const z=v0-run*(i+.5)-(i>=15?pause:0),y=lo+(i+1)*rise
   box(-15.544,y-.136,z,w,.243,run+.009,rim)
   box(-15.544,y-.026,z+.017,w+.021,.063,run+.044,milk,'ledge')
   box(-15.544,y+.004,z+.117,w-.117,.009,.021,coal,'bronze')
  }
  box(-15.544,(Y+lo)*.5-.147,1.052,w,.294,.813,sand,'pave')
  for(let i of [0,1]){
   const a=v0-(15*run+pause)*i,b=a-15*run,h=lo+15*rise*i,u=h+15*rise
   box(-15.544,(h+u)/2-.279,(a+b)/2,w,.242,hypot(u-h,a-b)+.062,rim,'ledge',0,Math.atan((u-h)/(a-b))/D)
   for(let x of [-16.411,-14.683]){
    for(let y0 of [.437,.962])rail(x,h+y0,a,x,u+y0,b,.041,metal,'bronze')
    for(let j=0;j<=5;j++)C(x,h+.499+(u-h)*j/5,a+(b-a)*j/5,.023,.982,metal,'s')
    rail(x,lo+15*rise+.976,1.438,x,lo+15*rise+.976,.658,.039,metal,'s')
   }
  }
  for(let z of [6.122,-4.007]){
   box(-15.583,Y-.11,z,1.897,.222,.116,quiet,'ledge')
   for(let x of [-16.343,-14.774])C(x,Y+.527,z,.037,1.074,metal,'bronze')
  }
  for(let h of [.112,.426,.747,1.08])rail(-14.577,Y+h,6.162,-14.577,Y+h,-4.085,.048,'#604b31','bronze')
  for(let i=0;i<=9;i++)C(-14.577,Y+.566,6.162-i*1.139,.025,1.082,ink,'bronze')
 }
 booksWing()

 // Glazed entrance screen, a pair of stone columns and the low rotunda
 // visible when looking back from the reading court.
 function entranceSide(){
  const z=Z+.251
  for(let x of [-8.214,-4.39,4.39,8.214]){
   tube(x,2.379,z,.562,4.855,'#e0d0b5','limestone')
   tube(x,.555,z,.591,1.109,'#443830','bronze')
   for(let [h,r,d] of [[.103,.694,.141],[1.08,.626,.083],[4.276,.611,.111],[4.39,.683,.146],[4.538,.729,.151]])tube(x,h,z,r,d,h<2?'#493f38':milk,'ledge')
   addWall(x,z,1.081,1.148)
  }
  box(0,11.95,z,19.276,14.69,.66,sand)
  for(let [y,h,w,c] of [[4.77,.491,.816,wash],[5.162,.193,.972,rim],[9.931,.277,.78,quiet],[10.173,.169,.906,milk],[14.873,.183,.928,rim],[15.087,.343,1.023,milk]]){
   box(0,y,z-.159,19.286,h,w,c,'ledge')
  }
  for(let i=-2;i<=2;i++){
   let x=i*3.729
   for(let j=0;j<3;j++){
    let h=j===2?17.269:7.411+j*4.841
    let d=j===2?1.917:3.287
    box(x,h,z-.368,2.168,d,.19,rim,'ledge')
    box(x,h,z-.489,1.942,d-.237,.097,metal,'bronze')
    box(x,h,z-.571,1.699,d-.412,.081,'#627073','insert')
    box(x,h,z-.629,.074,d-.462,.054,coal,'bronze')
    for(let t of [-1,1])box(x,h+t*d*.313,z-.61,1.882,.068,.09,metal,'s')
   }
  }
  box(0,4.759,17.778,20.1,.497,6.552,wash,'ledge')
  box(0,-.139,18.619,22.144,.278,5.731,milk,'mirror')
  box(0,2.241,20.81,23.022,4.605,.298,sand)
  for(let i=-4;i<=4;i++){
   let x=i*1.306
   box(x,2.082,20.488,1.309,4.182,.157,'#373939','bronze')
   box(x,2.087,20.371,1.179,3.977,.077,'#98aab1','insert')
   for(let y of [.263,1.265,3.076,3.73])box(x,y,20.319,1.227,.081,.067,ink,'bronze')
   if(abs(i)<3){
    box(x,.532,17.941,.407,1.127,1.377,'#928574','enamel')
    box(x,1.143,17.941,.422,.099,1.401,metal,'bronze')
    box(x,1.203,17.61,.19,.02,.23,'#587b79','insert')
   }
  }
  for(let s of [-1,1]){
   box(s*9.235,2.251,17.693,.364,4.647,6.539,wash)
   box(s*7.899,2.121,18.95,2.732,4.289,.442,sand)
   for(let j=0;j<3;j++){
    let x=s*(1.448+2.551*j)
    for(let t of [15.682,18.934])C(x,4.489,t,.129,.057,'#fff0d0','tungsten')
   }
   tube(6.127*s,2.177,z+2.023,.856,4.521,rim,'limestone')
   for(let i=0;i<3;i++)tube(6.127*s,4.439-i*.062,z+2.023,1.127-i*.096,.086,milk,'ledge')
   tube(6.127*s,1.203,z+2.023,1.48,.087,oak,'wood')
   for(let i=0;i<12;i++){
    let a=i*pi/6
    C(6.127*s+1.357*cos(a),.606,z+2.023+1.357*sin(a),.037,1.208,ink,'bronze')
   }
   addWall(6.127*s,z+2.023,2.773,2.773)
  }
 }
 entranceSide()


  // Isolate the reading court from the outdoor world so its sunlight,
 // parapet shadows and the reflection on the lower floor stay local.
 noInstColor17()
 q.finish(100)
 furnishings17.splice(furnishings17.findIndex(([m])=>m===root),1)
 sc.add(root)
 const mirrors=[],materials=new Set(),geos=new Set()
 root.traverse(o=>{
  if(!o.isMesh)return
  if(o.material===mats.mirror){mirrors.push(o);o.castShadow=false}
  if(o.material===mats.g||o.material===mats.tungsten||o.material===mats.dome)o.castShadow=false
  materials.add(o.material)
  if(o.geometry!==boxGeo)geos.add(o.geometry)
 })
 const canopy=skyDome.clone()
 canopy.visible=true;canopy.scale.setScalar(.245)
 sc.add(canopy)
 const daylight=new T.DirectionalLight(0xfff1d4,2.2)
 daylight.castShadow=true;daylight.shadow.mapSize.setScalar(2048)
 daylight.shadow.bias=-.000275;daylight.shadow.normalBias=.018
 Object.assign(daylight.shadow.camera,{left:-25,right:25,bottom:-24,top:24,near:.4,far:96})
 daylight.shadow.camera.updateProjectionMatrix()
 const ambient=new T.HemisphereLight(0xfbfaff,0xf1dfc5,2.129)
 sc.add(daylight,ambient,daylight.target)
 let minute=-1
 const rt=new T.WebGLRenderTarget(1,1,{type:float17?T.HalfFloatType:T.UnsignedByteType})
 function drawHall(){
  const {x,z,yaw,pitch,level}=player,y=1.577+level
  const h=finishNight.value
  if(minute!==dialMinute17){
   minute=dialMinute17
   mats.dome.opacity=.458-.423*h
   sc.background=scene.background.clone()
   canopy.material.uniforms.horizon.value.copy(sc.background)
   daylight.intensity=(1-h)*2.245+.223
   daylight.position.copy(sunlight17.value)
   daylight.position.set(daylight.position.x*.34-.13,max(daylight.position.y,.54),daylight.position.z*.38)
   daylight.position.setLength(55)
   daylight.color.copy(sun.color);ambient.intensity=1.621-.71*h
   ambient.color.set(0xe9f7ff).lerp(new T.Color(0xffd697),h)
   renderer.shadowMap.needsUpdate=true
  }
  cam.fov=72;cam.near=.04;cam.far=180
  cam.position.set(x,y,z);canopy.position.copy(cam.position)
  cam.lookAt(x+cos(yaw*D)*cos(pitch*D),y+sin(pitch*D),z+sin(yaw*D)*cos(pitch*D))
  cam.updateProjectionMatrix();cam.updateMatrixWorld()
  const sz=glassSize17.value
  renderer.getDrawingBufferSize(sz)
  hallMirrorOn17.value=0;hallReflection17.value=null
  if(level<1.031&&z> -3){
   const k=min(1,1097/sz.x,716/sz.y)
   rt.setSize(Math.round(sz.x*k),Math.round(sz.y*k))
   mirrors.forEach(o=>o.visible=false)
   root.scale.y=-1
   let save=renderer.shadowMap.needsUpdate
   renderer.shadowMap.needsUpdate=false
   renderer.setRenderTarget(rt);renderer.render(sc,cam);renderer.setRenderTarget(null)
   renderer.shadowMap.needsUpdate=save
   root.scale.y=1
   mirrors.forEach(o=>o.visible=true)
   hallMirrorOn17.value=1;hallReflection17.value=rt.texture
  }
  finalPass15(sc)
 }
 function floorAt(x,z){
  if(abs(x)>16.229||z>17.4||z< -21.31||z< -14.04&&abs(x)>7.331||z>14.09&&abs(x)>8.62||x>8.33&&z<14.257)return -1
  let y=courtSurface(x,z)
  if(x< -8.41){
   if(z< -13.897||z>13.87)return -1
   if(x< -14.259&&z<6.32&&z> -4.157){
    if(x> -14.957)return -1
    const run=6.09-z
    y=patio+(Y-patio)*(clamp(run/.31,0,15)+clamp((run-5.43)/.31,0,15))/30
   }else if(player.level>Y-.208){
    if(x> -9.671)return -1
    y=Y
   }
  }
  if(x< -8.47&&x>-10.373){
   let opening=z-bay*Math.round(z/bay)
   if(y<Y-.18&&abs(opening)>1.992)return -1
  }
  if(z>4.161&&z<4.691&&x>4&&x<8.286)y=0
  for(let [u,v,r,d,lo,hi] of bound)if(y>=lo&&y<=hi&&abs(u-x)<r&&abs(v-z)<d)return -1
  return abs(y-player.level)>.197?-1:y
 }
 function stand(i=0){
  const [x,z,yaw,pitch]=[[.499,13.06,-94,17],[-2.691,4.394,-76,15],[5.81,2.096,-126,17],[-4.533,-7.61,84,6]][i]
  player={x,z,yaw,pitch,level:courtSurface(x,z)}
  clearKeys();dirty=true
 }
 function plot(){
  mini.save();mini.fillStyle='#dfcfb4';mini.fillRect(0,0,330,330)
  mini.translate(165,165);mini.scale(7.68,7.68);mini.translate(-player.x,-player.z)
  const rect=(x,z,w,d,ink)=>{mini.fillStyle=ink;mini.fillRect(x,z,w,d)}
  rect(-16.554,-14.426,25.724,28.85,'#f8f3e5')
  rect(-8,-21.65,16,39.131,'#f2ede1')
  for(let x=-9.18;x<9.16;x+=.062)rect(x,-Z,.085,curve(x)+Z,'#e4ddca')
  rect(2.9,-14.42,6.312,16.881,'#a99a86')
  for(let i=0;i<5;i++)rect(4.01,2.54+.349*i,4.24,.221,'#9d7243')
  for(let i=0;i<=5;i++)rect(-9.46,bay*(i-2.5)-.48,1.099,.906,'#897553')
  for(let [x,z,r,d,lo,hi] of bound)if(player.level>=lo&&player.level<=hi)rect(x-r+.18,z-d+.18,r*2-.36,d*2-.36,'#857e68')
  for(let j=0;j<14;j++)rect(-16.51,6.009-j*.732,1.903,.445,'#af8455')
  if(player.level>2)rect(-9.15,-Z,18.41,Z*2,'#c2d3dc')
  mini.restore()
  mini.save();mini.translate(165,165);mini.rotate(player.yaw*D)
  mini.fillStyle='#1e79bb44';mini.beginPath();mini.moveTo(0,0);mini.arc(0,0,86,-.62,.62);mini.fill()
  mini.beginPath();mini.moveTo(16,0);mini.lineTo(-9,-11);mini.lineTo(-6,0);mini.lineTo(-9,11);mini.closePath()
  mini.fillStyle='#1962b3';mini.strokeStyle='#fff';mini.lineWidth=3;mini.fill();mini.stroke();mini.restore()
 }
 function dispose(){
  hallMirrorOn17.value=0;hallReflection17.value=null
  root.traverse(o=>{if(o.isInstancedMesh)o.dispose()})
  materials.forEach(m=>{if(m.map?.isCanvasTexture)m.map.dispose();m.dispose()})
  geos.forEach(g=>g.dispose());rt.dispose();daylight.shadow.dispose()
  sc.clear()
 }
 return {info,drawHall,dispose,stand,floorAt,plot,library17:true,mezz:false,surface:courtSurface}


}


function modelInterior(info){
 if(info[0]===1)return libraryCourt17(info)
 if(info[0]===13)return ii17.ready||(ii17.ready=carrel17(info))
 const [id,description,gx,gz,kind]=info
 const lib=kind==='library',lab=kind==='tech',court=kind==='court',classroom=kind==='class'||kind==='lecture',sport=kind==='sport',food=kind==='food',exhibit=kind==='chem'||kind==='science'
 const mezz=lib||lab||exhibit,sc=new T.Scene(),banks=new Map(),walls=[],materials=new Set(),geos=new Set()
 const width=sport?15:13,length=18,H=sport?11:mezz?9.7:food?5.7:7.2
 let rng=5616
 const rand=()=>((rng=Math.imul(1664525,rng)+1013904223>>>0)/4294967296)
 const ink='#263943',white='#f6f2e9',oak=lib?'#d39a60':court?'#87472c':'#c49769',mid=lib?'#97592f':'#916443',gold='#cf9651',accent=lib?'#146e6e':food?'#9c492f':court?'#8a3029':'#195896'
 const concrete='#e2dbd0',edge='#ae8e6b',light='#fff1c7'
 function mat(m){materials.add(m);return m}
 const common=mat(new T.MeshLambertMaterial()),litPanel=mat(new T.MeshBasicMaterial()),glassM=mat(new T.MeshPhongMaterial({color:0x86bfd1,transparent:true,opacity:.19,depthWrite:false,side:T.DoubleSide})),metal=mat(new T.MeshPhongMaterial({shininess:46}))
 const v3=(x,y,z)=>new V(x,y,z)
 common.onBeforeCompile=s=>{
  s.vertexShader='varying vec3 actual;\n'+s.vertexShader.replace('#include <project_vertex>',`
   #include <project_vertex>
   actual=(modelMatrix*instanceMatrix*vec4(transformed,1.)).xyz;`)
  s.fragmentShader='varying vec3 actual;\n'+s.fragmentShader.replace('#include <opaque_fragment>',`
   vec2 pt=vec2(actual.x+actual.z,actual.y+.19*actual.z);
   float grain=sin(pt.y*193.0+1.42*sin(pt.x*5.2+pt.y*11.0)+sin(pt.y*191.0));
   float woodlike=smoothstep(.13,.34,diffuseColor.r-diffuseColor.b);
   outgoingLight*=1.+grain*woodlike*.06*(1.-smoothstep(3.,13.,length(vViewPosition)));
   outgoingLight*=.81+.19*smoothstep(0.,1.1,actual.y);
   #include <opaque_fragment>`)
 }
 const cylinder=new T.CylinderGeometry(1,1,1,24),sphere=new T.SphereGeometry(1,16,12),leaf=new T.SphereGeometry(1,8,6),torus=new T.TorusGeometry(1,.035,8,64)
 for(let g of [sphere,cylinder,leaf,torus])geos.add(g)
 let level=0
 function obj(g,x,y,z,w,h,d,c,rx=0,ry=0,rz=0,m=common){
  let key=g.id+'-'+m.id
  if(!banks.has(key))banks.set(key,{g,m,matrices:[],colors:[]})
  let b=banks.get(key),a=new T.Matrix4().makeRotationFromEuler(new T.Euler(rx,ry,rz,'YXZ'))
  a.scale(v3(w,h,d));a.setPosition(x,y+level,z)
  b.matrices.push(a);b.colors.push(new T.Color(c))
 }
 function box(x,y,z,w,h,d,c,m=common,ry=0){obj(boxGeo,x,y,z,w,h,d,c,0,ry,0,m)}
 function cyl(x,y,z,r,h,c,m=common){obj(cylinder,x,y,z,r,h,r,c,0,0,0,m)}
 function ring(x,y,z,r,c,m=common){obj(torus,x,y,z,r,r,r,c,pi/2,0,0,m)}
 function hit(x,z,w,d,floor=level){walls.push([x-w/2-.24,x+w/2+.24,z-d/2-.24,z+d/2+.24,floor])}
 function label(str,x,y,z,w,h,fg='#ffffff',bg='',angle=0){
  let cv=canvas(1024,Math.max(64,Math.round(1024*h/w))),g=cv.getContext('2d')
  if(bg){g.fillStyle=bg;g.fillRect(0,0,cv.width,cv.height)}
  g.textAlign='center';g.textBaseline='middle';g.fillStyle=fg
  g.font='600 '+Math.min(cv.height*.68,1000/str.length)+'px "Microsoft YaHei",sans-serif'
  g.fillText(str,512,cv.height*.515,978)
  let tx=new T.CanvasTexture(cv);tx.colorSpace=T.SRGBColorSpace;tx.anisotropy=4
  let mesh=new T.Mesh(new T.PlaneGeometry(w,h),mat(new T.MeshBasicMaterial({map:tx,transparent:!bg,depthWrite:!!bg})))
  geos.add(mesh.geometry);mesh.position.set(x,y+level,z);mesh.rotation.y=angle;sc.add(mesh)
 }
 let floorCanvas=canvas(1536,2048),fc=floorCanvas.getContext('2d')
 fc.scale(1536/(width*2),2048/(length*2));fc.translate(width,length)
 const wood=sport||court||lib
 for(let row=0;row<=(wood?145:36);row++){
  let dh=wood?.25:1
  for(let x=-width-2+rand()*(wood?2:0);x<width;x+=wood?2.3:1){
   let y=-length+row*dh,l=wood?2.3:1
   fc.fillStyle=wood?'hsl('+(court?28:34)+',48%,'+((court?45:66)+rand()*7)+'%)':'hsl(37,18%,'+(76+rand()*4)+'%)'
   fc.fillRect(x,y,l+.02,dh+.02)
   fc.strokeStyle=wood?'#71553e42':'#68676254';fc.lineWidth=.014;fc.strokeRect(x,y,l,dh)
   if(wood)for(let i=0;i<9;i++){fc.fillStyle=rand()<.5?'#ffffff0a':'#541e0009';fc.fillRect(x,y+rand()*dh,l*rand(),.019)}
  }
 }
 function shade(x,z,w,d,a=.45){
  if(level>0)return
  fc.save();fc.translate(x,z);fc.scale(w,d)
  const g=fc.createRadialGradient(0,0,.05,0,0,1)
  g.addColorStop(0,'rgba(42,25,12,'+a+')');g.addColorStop(1,'#30201000')
  fc.fillStyle=g;fc.fillRect(-1,-1,2,2);fc.restore()
 }
 function floorLine(x,z,w,d,color){fc.fillStyle=color;fc.fillRect(x-w/2,z-d/2,w,d)}
 function plant(x,z,r=.48){
  shade(x,z,r*2.35,r*2.35);hit(x,z,r*1.55,r*1.55)
  cyl(x,r*.72,z,r,r*1.44,white);cyl(x,r*1.44,z,r*.95,.05,'#624131')
  for(let i=0;i<21;i++){
   let a=i*2.39,h=r*(1.6+rand()*1.8),q=rand()*r*1.24
   let dx=q*cos(a),dz=q*sin(a)
   obj(leaf,x+dx,r*1.5+h*.53,z+dz,r*.32,h*.50,r*.13,['#38694a','#426f40','#6f963f','#265346'][i%4],0,-a,-q/h*1.66)
   cyl(x+dx*.5,r*1.54+h*.19,z+dz*.5,r*.032,h*.46,'#39532d')
  }
 }
 function column(x,z){
  hit(x,z,.65,.65,-1);shade(x,z,1.3,1.3)
  box(x,H/2,z,.68,H,.68,white)
  for(let y of [.44,H-.44])box(x,y,z,.77,.88,.77,lib?oak:ink)
  for(let y of [.96,H-.96])box(x,y,z,.8,.065,.8,gold)
 }
 function pendant(x,z,y,r){
  cyl(x,(H+y)/2,z,.022,H-y,ink)
  cyl(x,y+.06,z,r,.19,ink)
  cyl(x,y-.056,z,r*.967,.067,light,litPanel)
  ring(x,y-.07,z,r,gold,metal)
 }
 function chair(x,z,dir=1,c=accent){
  for(let s of [-1,1])for(let k of [-1,1])box(x+.19*s,.22,z+.185*k,.042,.44,.042,ink)
  box(x,.456,z,.52,.085,.49,c)
  box(x,.7,z+.216*dir,.515,.486,.069,c)
  box(x,.918,z+.218*dir,.524,.035,.08,oak)
  shade(x,z,.57,.55,.47)
 }
 function screen(x,z,y=.82){
  box(x,y+.206,z,.065,.41,.07,ink)
  box(x,y+.028,z,.43,.047,.29,ink)
  box(x,y+.435,z,.84,.502,.05,ink)
  box(x,y+.433,z+.026,.79,.447,.01,'#102b4b',litPanel)
  for(let k=0;k<10;k++){
   let w=.15+rand()*.44
   box(x-.335+w/2,y+.591-k*.034,z+.038,w,.013,.008,['#7ce5d4','#6eabcb','#b08ac9'][k%3],litPanel)
  }
  box(x,y+.029,z+.34,.59,.029,.192,'#33404b')
 }
 function desk(x,z,w,seats,type='read'){
  const both=type==='read'||type==='food'
  hit(x,z,w,1.86);shade(x,z,w*.8,1.65)
  box(x,.78,z,w,.108,both?1.38:1.12,oak)
  for(let i of [-1,1])for(let k of [-1,1])box(x+i*(w/2-.14),.38,z+k*.428,.08,.76,.08,ink)
  for(let i=0;i<seats;i++){
   let u=x+w*((i+.5)/seats-.5)
   chair(u,z+.88,1,food&&i%2?'#c79d57':accent)
   if(both)chair(u,z-.88,-1,accent)
   if(type==='pc')screen(u,z-.16,.834)
   if(type==='read'){
    cyl(u,.99,z,.024,.32,ink);box(u,1.18,z,.72,.09,.11,ink);box(u,1.13,z,.65,.03,.1,light,litPanel)
    for(let j=0;j<=i%3;j++)box(u-.17,.869+j*.061,z+.30,.29,.057,.39,[accent,white,'#b8623b'][j],common,rand()*.3)
   }
   if(type==='food'&&i%2===0){cyl(u,.864,z,.16,.06,white);box(u,.93,z-.29,.2,.18,.12,'#e3c6a2')}
  }
 }
 function shelf(x,z,w=4,h=2.38){
  shade(x,z,w*.78,.76);hit(x,z,w,.66)
  box(x,h/2,z,w,h,.16,mid)
  const colors=['#7e2f27','#496b76','#ccb187','#ecdbbb','#25434a','#465584','#c5824e','#787341','#693b2f','#c4b299']
  for(let j=0;j<=6;j++){
   box(x,j*h/6+.035,z,w+.08,.069,.64,oak)
   if(j===6)continue
   for(let k=-w/2+.11;k<w/2-.11;){
    let bw=.049+rand()*.076,bh=h/6*(.52+.27*rand())
    let color=colors[Math.floor(rand()*colors.length)]
    box(x+k,j*h/6+.07+bh/2,z,bw,bh,.54,color)
    if(j%2===0)box(x+k,j*h/6+.114,z+.275,bw*.84,.019,.01,'#efdeb9')
    k+=bw+.009
   }
  }
  for(let k=-1;k<=1;k++)box(x+w/2*k,h*.51,z,.072,h*1.025,.67,oak)
 }
 function sofa(x,z,c,dir=1){
  shade(x,z,2.38,1.24);hit(x,z,3.3,1.13)
  box(x,.24,z,3.27,.37,1.03,c)
  for(let j of [-1,0,1])box(x+j*.95,.446,z,.92,.14,.91,c)
  box(x,.79,z+dir*.446,3.23,.76,.23,c)
  for(let j of [-1,1])box(x+j*1.51,.57,z,.25,.48,.93,c)
  for(let j of [-1,1])box(x+j*.93,.765,z+dir*.19,.56,.47,.23,j===1?'#e9b767':'#e7dfca',common,.23*j)
 }
 // Front and rear walls, roof lantern, glazed facades and gardens.
 box(0,H/2,-length,2*width+.4,H,.32,white)
 box(0,H/2,length,2*width+.4,H,.32,concrete)
 for(let s of [-1,1]){
  box(s*1.12,1.6,17.78,2.12,3.2,.15,'#385264')
  for(let k of [.25,1.99])box(s*k,1.48,17.67,.067,2.86,.123,edge)
  box(s*.35,1.32,17.58,.06,.78,.11,gold)
  for(let j=0;j<20;j++)box(s*(2.6+.51*j),H*.5,17.76,.23,H,.21,oak)
 }
 label('出口    EXIT',0,3.64,17.65,2.71,.6,'white','#15705e',pi)
 for(let s of [-1,1]){
  let x=s*width
  box(x,.45,0,.34,.9,36,concrete);box(x,H-.34,0,.45,.68,36,white)
  box(x,H/2,0,.043,H-1,36,white,glassM)
  for(let i=-18;i<=18;i+=1.5)box(x,H/2,i,.28,H,.096,ink)
  for(let j=1;j<H;j+=2.32)box(x,j,0,.3,.096,36,ink)
  for(let z of [-15,-9,-3,3,9,15]){
   column(x-s*.46,z)
   if(lib||lab||exhibit)for(let j=-3;j<=3;j++)box(x-s*.95,H*.5,z+j*.118,.09,H,.063,lib?oak:'#849ca9')
  }
  for(let i=0;i<55;i++){
   let xx=x+s*(4+rand()*9),zz=rand()*50-25,y=2+rand()*4.7
   cyl(xx,y*.38,zz,.134,y*.76,'#6a5034')
   for(let j=0;j<6;j++)obj(crown,xx+rand()*2,y+rand()*1.8-1,zz+rand()*2,1.97,2.15,1.9,['#528252','#779e49','#99bd52'][j%3])
  }
  box(x+s*13,0,0,25,.12,65,'#88a766')
 }
 for(let i=-16;i<=16;i+=4)box(0,H-.18,i,width*2,.34,.27,white)
 for(let s of [-1,1]){
  box(s*(width+4)/2,H,0,width-4,.25,36,white)
  for(let i=0;i<36;i++)box(s*(4+i*.242),H-.3,0,.103,.31,36,lib||court?oak:'#d2d3d3')
  for(let z of [-13,-7,-1,5,11,16])box(s*8,H-.5,z,6.7,.094,.153,light,litPanel)
 }
 for(let x=-4;x<=4;x+=1)box(x,H,0,.09,.33,36,ink)
 for(let z=-18;z<=18;z+=1.6)box(0,H,z,8,.15,.09,ink)
 box(0,H+.24,0,8.3,.053,36,white,glassM)
 if(court||classroom||food)box(0,H-.29,0,8.1,.18,36,white)

const stairX=7.6,up=4.32
 if(mezz){
  // Upper gallery with a stair opening on the right.
  box(0,up-.16,-12.7,25.95,.32,10.6,oak)
  box(0,up-.33,-12.7,25.95,.07,10.6,white)
  for(let s of [-1,1])for(let x of [2.9,9.7])column(s*x,-8.2)
  for(let k=0;k<24;k++){
   let z=2-(k+.5)*9.4/24,h=up*(k+1)/24
   box(stairX,h/2,z,3.21,h,.4,concrete)
   box(stairX,h,z,3.26,.061,.4,oak)
   for(let s of [-1,1])if(k%2===0)box(stairX+s*1.618,h+.54,z,.048,1.08,.049,ink)
  }
  for(let s of [-1,1]){
   obj(boxGeo,stairX+s*1.618,up/2+1.128,-2.7,.083,.092,10.45,ink,.43)
   obj(boxGeo,stairX+s*1.618,up/2+.58,-2.7,.04,1.02,10.27,white,.43,0,0,glassM)
  }
  for(let [x,w] of [[-3.45,18.9],[11.05,3.7]]){
   box(x,up+.544,-7.43,w,1.05,.053,white,glassM)
   box(x,up+1.1,-7.43,w,.089,.09,ink)
   for(let j=0;j<w;j+=1.48)box(x-w/2+j,up+.54,-7.43,.054,1.1,.054,ink)
  }
  for(let i=-3;i<=3;i++)box(i*3.35,3.915,-12.4,.112,.081,8,light,litPanel)
  for(let x of [-4.7,0,4.7])for(let z of [4.4,10.5]){
   let y=6.19+rand()*1.24
   for(let s of [-1,1])cyl(x+s*.98,(H+y)/2,z,.015,H-y,ink)
   ring(x,y,z,1.03,light,litPanel)
   ring(x,y+.079,z,1.03,ink)
  }
  level=up
  for(let s of [-1,1]){
   if(lib){shelf(7.7*s,-16.6,6.36,2.65);desk(6.7*s,-12.6,5,3)}
   else{desk(6.5*s,-14.5,6.6,4,'pc');desk(6.5*s,-11.2,6.6,4,'pc')}
   plant(11.18*s,-9.27,.49)
  }
  for(let z of [-11,-14.6])sofa(0,z,accent,z===-11?1:-1)
  label(lib?'静 阅 区':lab?'计 算 机 房':'研 讨 室',0,2.66,-17.78,5.8,1.02,'#183a54')
  level=0
  box(-4.37,3.79,-7.1,5.65,.68,.15,ink)
  label(lib?'阅览区    2F   ↗':lab?'计算机房    2F   ↗':'研讨区    2F   ↗',-4.37,3.8,-7.012,5.52,.62,white)
  label('2F   ↑',stairX,5.65,-16.7,2.1,.7,white,accent)
  for(let i=-2;i<=2;i++)box(i*1.21,1.94,-17.7,1.05,3.87,.13,oak)
  for(let i=-1;i<=1;i++)screen(i*1.31,-13.99,1.08)
  box(0,.535,-13.8,5.4,1.07,1.08,mid)
  box(0,1.065,-13.8,5.5,.093,1.18,white)
  label('咨询服务    INFORMATION',0,.61,-13.244,4.3,.43)
  label(sites[id][0],0,2.47,-17.5,5.45,1.14,'#fff7df')
  hit(0,-13.8,5.4,1.1);shade(0,-13.8,4,1.14)
  for(let s of [-1,1]){plant(3.5*s,-14,.55);plant(10.9*s,14,.74)}
 }
 if(lib){
  for(let z of [-5.3,-1.88,1.38]){shelf(-7.56,z,7);pendant(-7.56,z,3.66,.51)}
  for(let z of [4.84,8.53,12.03])for(let s of [-1,1]){
   desk(7.1*s,z,6.89,4)
   pendant(7.1*s,z,3.51,.65)
  }
  for(let s of [-1,1])shelf(7.6*s,-16.59,6.77)
  sofa(1.1,-5.7,'#407e78',-1);sofa(1.1,-1.85,'#ba6845')
  cyl(1.1,.306,-3.78,.94,.56,oak);hit(1.1,-3.78,1.9,1.9)
  shade(1.1,-3.78,2,2)
  cyl(1.1,1.76,-3.78,.056,3.38,ink)
  const umbrella=new T.ConeGeometry(2.49,.79,12)
  geos.add(umbrella);obj(umbrella,1.1,3.135,-3.78,1,1,1,'#f5dca5')
  plant(3.95,-4.45,.48);plant(-2.37,2,.58)
  label('开 架 阅 读',-7.56,2.89,1.52,3.25,.63,white,accent)
  for(let s of [-1,1]){cyl(-7.56+s*1.51,2.62,1.44,.025,.59,ink)}
 }else if(lab||exhibit){
  let x=-2.95,z=1.65
  hit(x,z,3.38,3.38);shade(x,z,3.3,3.15)
  cyl(x,.19,z,1.78,.38,ink);cyl(x,.42,z,1.68,.13,white);ring(x,.406,z,1.72,'#69d9f4',litPanel)
  if(kind==='chem'){
   for(let j=0;j<9;j++){let a=j*pi/4.5
    obj(sphere,x+cos(a),2.62+sin(a*2),z+sin(a),.36,.36,.36,j%2?accent:'#ae4632')
    obj(cylinder,x+cos(a)*.5,2.62+sin(a*2)*.5,z+sin(a)*.5,.049,hypot(1,sin(a*2)),.049,ink,0,-a,-Math.atan2(1,sin(a*2)))
   }
   obj(sphere,x,2.62,z,.59,.59,.59,gold)
  }else if(id===15){
   obj(sphere,x,3.2,z,.39,.39,.39,gold,0,0,0,metal)
   for(let j=0;j<4;j++){
    obj(torus,x,3.2,z,2.12,1.03,1.1,accent,0,j*.8,j*1.22,metal)
    obj(sphere,x+1.5*cos(j*1.22),3.2+1.5*sin(j*1.22),z,.14,.14,.14,'#e7b32e')
   }
  }else for(let j=0;j<60;j++){
   let a=j*.179,y=.69+j*.084
   obj(boxGeo,x,y,z,2.63,.052,.051,j%3?accent:'#4b98b4',0,-a)
   for(let s of [-1,1])obj(sphere,x+1.32*s*cos(a),y,z+1.32*s*sin(a),.087,.087,.087,s===1?'#d78440':'#0b6682',0,0,0,metal)
  }
  for(let j=0;j<3;j++)obj(torus,x,6.31+j*.28,z,1.94-j*.37,1.94-j*.37,1.94-j*.37,'#91edff',pi/2,0,0,litPanel)
  for(let i=0;i<3;i++){
   let xx=-8.4,zz=-5.11+3.7*i
   desk(xx,zz,5,3,'pc')
   box(-5.46,1.6,zz,.036,3.2,3.67,white,glassM)
   box(-5.46,1.6,zz-1.82,.078,3.2,.08,ink);hit(-5.46,zz,.05,3.65)
  }
  box(-8.5,3.24,.35,6.3,.27,14.8,ink)
  for(let j=0;j<9;j++)box(-10.94+j*.606,3.079,.38,.13,.08,12.78,light,litPanel)
  for(let s of [-1,1])box(-8.48+s*2.95,1.6,7.44,.16,3.2,.16,ink)
  label(lab?'共享计算空间':'学术交流区',-8.18,2.95,7.56,4.7,.67,white,accent)
  for(let s of [-1,1]){
   sofa(6.24*s,11.91,accent);sofa(6.24*s,7.87,'#788a98',-1)
   cyl(6.24*s,.345,9.89,.87,.64,oak);hit(6.24*s,9.89,1.7,1.7)
   plant(9.16*s,10,.46)
   desk(7.73*s,-12.55,5.95,3,lab?'pc':'read')
  }
  for(let s of [-1,1])for(let i=0;i<22;i++)box(s*(3.18+i*.39),2,-17.72,.17,4,.23,'#576878')
  label(sites[id][0],0,6.42,-7.38,7.88,1.34,white,accent)
 }else if(court||classroom){
  let cc=court?'#744026':'#315c7b'
  for(let i=-35;i<=35;i++)box(i*.36,H/2,-17.68,.287,H,.33,court?mid:oak)
  box(0,1.98,-16.56,16,3.78,.27,court?'#8f5033':'#29453d')
  label(court?'模拟法庭':kind==='lecture'?'学术报告厅':'博学而笃志　切问而近思',0,5.51,-17.4,9.87,1.31,white)
  if(court){
   // Brass balance on the walnut wall.
   box(0,2.39,-16.355,.074,2.48,.12,gold,litPanel)
   box(0,3.17,-16.35,3.55,.072,.11,gold,litPanel)
   box(0,1.39,-16.35,1.32,.135,.09,gold,litPanel)
   for(let u of [-1,1]){
    box(u*1.52,2.21,-16.35,1.17,.092,.126,gold,litPanel)
    for(let k of [-1,1])obj(boxGeo,u*1.52+k*.26,2.69,-16.35,.03,1.11,.06,gold,0,0,k*.5,litPanel)
   }
   for(let k of [-1,0,1]){
    box(k*2.1,1.62,-14.25,1.13,1.54,.26,'#531d17')
    box(k*2.1,2.39,-14.25,1.19,.087,.31,gold)
    cyl(k*2.1,1.57,-12.63,.03,.42,ink);obj(sphere,k*2.1,1.83,-12.63,.055,.083,.05,ink)
   }
   for(let i of [-1,0,1])chair(i*2.12,-14.39,-1,cc)
   box(0,.68,-12.94,9.83,1.36,1.39,cc);hit(0,-12.94,9.83,1.46)
   box(0,1.36,-12.94,10,.15,1.49,oak)
   label('审　判　席',0,.87,-12.23,2.69,.55,'#ffe5ac')
   for(let s of [-1,1]){desk(4.5*s,-6.86,5.3,3,'law');label(s===1?'被告席':'原告席',4.5*s,1.03,-6.62,1.29,.41,'white',cc)}
   box(0,.893,-3,17.6,.093,.15,mid);hit(0,-3,17.6,.16)
   for(let i=-22;i<=22;i++)cyl(i*.4,.43,-3,.044,.86,mid)
  }else{
   box(0,3.07,-16.31,7.08,3.95,.071,white)
   label('FUDAN   |   江湾校区',0,3.06,-16.25,6.94,3.81,'#f5faff',accent)
   box(-4.37,.61,-13.36,2.09,1.2,1.29,mid);hit(-4.37,-13.36,2.12,1.32)
   screen(-4.37,-13.34,1.24)
   label('复旦大学',-4.37,.74,-12.69,1.45,.46)
  }
  for(let j=0;j<(court?5:8);j++)for(let s of [-1,1]){
   let z=(court?-.27:-9.4)+3.06*j
   if(court){box(s*5.7,.48,z,7.58,.18,.61,cc);box(s*5.7,.79,z+.335,7.58,.69,.17,mid)
    for(let k of [-1,0,1])box(s*5.7+k*3,.23,z,.13,.46,.55,ink)
    hit(s*5.7,z,7.58,.89);shade(s*5.7,z,5.5,.99)
   }else desk(5.63*s,z,7.32,6,'lesson')
  }
  for(let s of [-1,1]){plant(9.5*s,-14,.61);plant(10.89*s,13,.65)}
  for(let j=0;j<6;j++)for(let s of [-1,1])box(5*s,5.87,j*5.34-13,7.46,.095,.21,light,litPanel)
 }else if(food){
  const meals=id===22?['特色炖品','米 线','江南小炒','饮 品']:['江南小炒','面 食','本帮菜','轻 食']
  for(let i=0;i<4;i++){
   let x=i*5.7-8.52
   box(x,2.11,-14.77,5.43,4.16,.14,accent)
   box(x,.577,-12.87,5.51,1.16,1.36,oak)
   box(x,1.19,-12.87,5.55,.08,1.48,white)
   hit(x,-12.87,5.51,1.36);label(meals[i],x,3.44,-12.69,5.5,.91,'white',i%2?accent:'#215e62')
   for(let k=0;k<7;k++){box(x+(k-3)*.71,1.268,-12.77,.61,.13,.74,'#c7d0d0');cyl(x+(k-3)*.71,1.35,-12.77,.28,.071,['#90a955','#c36c2c','#ecce7a'][k%3])}
   pendant(x,-12,2.573,.48)
  }
  for(let z of (id===22?[-7,-2,3,8,13]:[-8,-4,0,4,8,12]))for(let s of [-1,1])for(let j of [1,2]){
   let x=s*(j*5-.89);desk(x,z,3.75,3,'food');pendant(x,z,3.31,.41)
  }
  for(let s of [-1,1])plant(10.4*s,-10,.56)
 }else if(sport){
  floorLine(0,0,15.24,28.24,'#fff7dc');floorLine(0,0,15,28,'#dba765');floorLine(0,0,15,.12,'#fff')
  fc.strokeStyle='white';fc.lineWidth=.12
  fc.beginPath();fc.arc(0,0,1.85,0,pi*2);fc.stroke()
  for(let s of [-1,1]){
   floorLine(0,11.18*s,4.9,5.64,'#437e98')
   fc.beginPath();fc.arc(0,s*8.39,1.87,0,pi*2);fc.stroke()
   fc.beginPath();fc.arc(0,s*12.6,6.66,s===1?pi:0,s===1?2*pi:pi);fc.stroke()
   box(0,1.94,s*14.7,.34,3.88,.37,ink);hit(0,s*14.7,.43,.42)
   box(0,3.87,s*13.76,.23,.22,2.2,ink)
   box(0,3.57,s*12.9,1.91,1.18,.081,white);ring(0,3.05,s*12.56,.31,'#d74b1a')
   for(let j=0;j<14;j++)cyl(.243*cos(j*.45),2.88,s*12.56+.243*sin(j*.45),.009,.35,white)
   for(let j=0;j<5;j++){
    box(s*(10.1+j*.8),.21*(j+1),0,.83,.42*(j+1),25,concrete)
    for(let k=-17;k<=17;k++){box(s*(10.1+j*.8),.42*(j+1)+.08,k*.709,.52,.143,.58,accent);box(s*(10.36+j*.8),.42*(j+1)+.32,k*.709,.09,.56,.59,accent)}
   }
   hit(s*11.7,0,4,25)
  }
  label('江湾综合体育馆',0,6.6,-17.79,11.7,1.93,white,accent)
 }

 const floorTex=new T.CanvasTexture(floorCanvas);floorTex.colorSpace=T.SRGBColorSpace;floorTex.anisotropy=8
 const tile=new T.Mesh(new T.PlaneGeometry(width*2,length*2),mat(new T.MeshPhongMaterial({map:floorTex,shininess:31,specular:0x26201d})))
 tile.rotation.x=-pi/2;tile.receiveShadow=true;geos.add(tile.geometry);sc.add(tile)
 for(let {m,g,matrices,colors} of banks.values()){
  let o=new T.InstancedMesh(g,m,matrices.length)
  matrices.forEach((a,i)=>{o.setMatrixAt(i,a);o.setColorAt(i,colors[i])})
  o.receiveShadow=o.castShadow=m!==glassM&&m!==litPanel;sc.add(o)
 }
 const sunroom=new T.DirectionalLight(0xffe2b2,2.09),ambient=new T.HemisphereLight(0xfff9ea,0xf9e3c8,2.05)
 sunroom.position.set(21,28,-8);sunroom.castShadow=true;sunroom.shadow.mapSize.setScalar(2048)
 Object.assign(sunroom.shadow.camera,{left:-23,right:23,top:23,bottom:-23,near:.1,far:80});sunroom.shadow.camera.updateProjectionMatrix()
 sunroom.shadow.bias=-.00014;sunroom.shadow.normalBias=.018
 sc.add(sunroom,ambient,sunroom.target)
 let state=-1
 function drawHall(){
  if(state!==dialMinute17){
   state=dialMinute17
   const n17=finishNight.value
   sc.background=scene.background.clone()
   sunroom.intensity=1.97*sun.intensity/2.82+.084
   ambient.intensity=2.23-.42*n17
   sunroom.position.copy(sun.position).sub(sun.target.position).setLength(38)
   sunroom.color.copy(sun.color);ambient.color.set(0xf7faff).lerp(new T.Color(0xffebc6),n17)

renderer.shadowMap.needsUpdate=true
  }
  let a=player.yaw*D,b=player.pitch*D
  cam.fov=74;cam.near=.046;cam.far=90;cam.updateProjectionMatrix()
  let y=1.615+player.level
  cam.position.set(player.x,y,player.z);cam.lookAt(player.x+cos(a)*cos(b),y+sin(b),player.z+sin(a)*cos(b))
  renderer.render(sc,cam)
 }
 function floorAt(x,z){
  if(abs(x)>width-.69||abs(z)>17.18)return -1
  let onSteps=mezz&&abs(x-stairX)<1.43&&z<=2&&z>=-7.43
  let y=onSteps?clamp((2-z)*up/9.4,0,up):mezz&&z< -7.4&&player.level>3.85?up:0
  if(abs(y-player.level)>.26)return -1
  if(mezz&&z<=2&&z> -7.41&&abs(x-stairX)<1.87&&!onSteps)return -1
  for(let [l,r,t,b,f] of walls)if((f===-1||abs(y-f)<.3)&&x>l&&x<r&&z>t&&z<b)return -1
  return y
 }
 function plot(){
  let {x,z,yaw,level}=player
  mini.save();mini.fillStyle='#142b45';mini.fillRect(0,0,330,330)
  mini.translate(165,165);mini.scale(7,7)
  mini.fillStyle='#f3e3ce';mini.fillRect(-width,-18,2*width,36)
  if(mezz){mini.fillStyle='#b49870';mini.fillRect(6,-7.4,3.2,9.4)
   if(level>4){mini.fillStyle='#706355';mini.fillRect(-width,-7.4,width*2,25.4);mini.fillStyle='#b49870';mini.fillRect(6,-7.4,3.2,9.4)}
   mini.fillStyle='#fff';mini.font='2px sans-serif';mini.fillText('↑',6.5,-1)
  }
  mini.fillStyle='#8d7153'
  for(let [l,r,t,b,f] of walls)if(f===-1||f===(level>3?up:0))mini.fillRect(l,t,r-l,b-t)
  mini.fillStyle='#22b27c';mini.fillRect(-2,16,4,2)
  mini.translate(x,z);mini.rotate(yaw*D);mini.fillStyle='#084da3';mini.strokeStyle='#fff';mini.lineWidth=.28
  mini.beginPath();mini.moveTo(2.35,0);mini.lineTo(-1.33,1.42);mini.lineTo(-.75,0);mini.lineTo(-1.33,-1.42);mini.closePath();mini.fill();mini.stroke()
  mini.restore()
 }
 function dispose(){
  sc.traverse(o=>{if(o.isInstancedMesh)o.dispose()})
  for(let m of materials){m.map?.dispose();m.dispose()}
  for(let g of geos)g.dispose()
  sunroom.shadow.dispose()
  sc.clear()
 }
 return {info,drawHall,plot,floorAt,dispose,mezz}
}
function enterRoom(info,lecture=false){
 if(!lecture&&(info?.[0]===20||info?.[0]===6)){wingStand17(info[0]);return}
 if(info?.[0]===22){enterNorth17();lock();return}
 if(!info)return
 if(room)leaveRoom()
 if(!walking){setWalk(true)}
 clearKeys();room=modelInterior(info);walkIndex=info[0]
 player={x:0,z:15.62,level:0,yaw:-90,pitch:8}
 if(room.library17){room.stand();updateInstructions()}
 if(room.atrium){
  room.stand(0);document.body.classList.add('atrium17')
  updateInstructions()
 }
 document.body.classList.add('inside')
 el('interior').innerHTML=icon('exit')+'返回室外'
 dirty=true;lock()
}
function leaveRoom(){
 if(!room)return
 const savedWing17=room.wingReturn17
 let i=room.info[0],x=room.info[2],z=room.info[3]
 if(room!==ii17.ready)room.dispose();room=null;document.body.classList.remove('atrium17')
 shadowX=undefined;renderer.shadowMap.needsUpdate=true
 document.body.classList.remove('inside')
 el('interior').innerHTML=icon('door')+'室内导览'
 if(savedWing17){player=savedWing17;walkIndex=i;clearKeys();updateInstructions();dirty=true;return}
 relocate(i);updateInstructions()
 if(blocked(x,z)){
  findFree:for(let r=.5;r<12;r+=.5)for(let a=0;a<360;a+=15){
   let [xx,zz]=polar(r,a,x,z)
   if(!blocked(xx,zz)){x=xx;z=zz;break findFree}
  }
 }
 if(!blocked(x,z)){
  player.x=x;player.z=z
  const q=stoops17.find(t=>hypot(x-t.x,z-t.z)<3.151)
  player.yaw=q?90+q.a:i===21&&x<730?125:Math.atan2(z-faces[i][1],x-faces[i][0])/D;player.pitch=1
 }
 clearKeys();dirty=true
}
function nearDoor(){
 if(hypot(player.x-717.5557,player.z-751.2023)<9.8)return [21,'西南门 · 餐台与就餐区',717.5557,751.2023,'food']
 const extra17=stoops17.find(t=>t.label.includes('拱下')||t.label.includes('智华楼 · 西')?hypot(player.x-(t.x-t.s*(t.back+.67)),player.z-(t.z+t.c*(t.back+.67)))<3.272:false)
 if(extra17){
  const t=extra17,k=t.x>793.194?6:20
  return [k,t.label,t.x-t.s*(t.back+.74),t.z+t.c*(t.back+.74),k===6?'class':'lecture']
 }
 let nearest=null,r=15
 for(let info of rooms){
  if(info[0]===22)continue
  let d=hypot(info[2]-player.x,info[3]-player.z)
  if(info[0]===2&&d>3.97)continue; if(info[0]===15&&d>4.338)continue; if(info[0]===14&&d>4.267)continue; if(info[0]===13&&d>6.323)continue; if(info[0]===11&&d>5.244)continue; if((info[0]===21&&d>6.372)||(info[0]===20&&d>4.684)||(info[0]===6&&d>4.494))continue
  if(d<r){nearest=info;r=d}
 }
 return nearest
}
function doorKey(){
 if(wingKey17())return
 if(room?.atrium&&room.inLab()){room.leaveLab();return}
 if(northKeys17())return
 if(room)leaveRoom()
 else if(walking&&nearDoor())enterRoom(nearDoor())
 else if(!walking&&rooms.some(t=>t[0]===current))enterRoom(rooms.find(t=>t[0]===current))
 else showRooms()
}
function showRooms(){
 clearKeys();stop()
 if(document.pointerLockElement)document.exitPointerLock()
 el('halls').showModal()
}
let autoVisit17=false
 function visitLab17(automatic=false){
  autoVisit17=automatic
  if(!room?.atrium)enterRoom(rooms.find(q=>q[0]===13))
  room.showLab()
  autoVisit17=false
 }
 function initRooms(){
 paths.door='M4 21V4h14v17M4 4l10-2v20L4 20m7-8h.1M2 21h20'
 paths.exit='M10 4H4v16h6m-1-8h13m-5-5 5 5-5 5'
 el('interior').innerHTML=icon('door')+'室内导览'
 el('interior').onclick=()=>room?leaveRoom():wingSpot17()?wingExit17():showRooms()
 el('halls').querySelector('.close').innerHTML=icon('close')
 el('halls').querySelector('.close').onclick=()=>el('halls').close()
 for(let info of rooms){
  let [i,desc]=info,b=button(el('halls').querySelector('section'),sites[i][0],sites[i][1],()=>{el('halls').close();enterRoom(info)})
  b.querySelector('span').insertAdjacentHTML('beforeend','<small>'+desc+'</small>')
 }
 const direct=button(el('halls').querySelector('section'),'E4006 实验室',sites[13][1],()=>{el('halls').close();visitLab17()})
 direct.querySelector('span').insertAdjacentHTML('beforeend','<small>二号交叉学科楼 · 四楼</small>')
 initWing17()
 el('portal').onclick=doorKey
 el('inCard').onclick=doorKey
}
function updateDoor(){
 if(wingPrompt17(el('portal')))return true
 let btn=el('portal');btn.disabled=false
 const nc17=promptNorth17(btn);if(nc17!==null)return nc17
 if(room){
  if(room.atrium){
   const at=Math.round(player.level/4.2),can=abs(player.level-at*4.2)<.065
   room.reportLab()
   el('floor').textContent=room.inLab()?'二叉 · 4F　E4006 实验室':room.nearLabDoor()?'二叉 · 4F　E4006 门外':'二叉 · '+(can?['1F 大厅','2F 回廊','3F 休息区','4F 回廊'][at]:'中庭楼梯')+'　布局依照实拍推定'
   for(let [j,b] of [...el('level17').children].entries())b.setAttribute('aria-pressed',room.inLab()?j===4:can&&at===j)
   btn.hidden=true;room.plot();el('needle').setAttribute('transform','rotate('+(-90-player.yaw)+' 25 25)');for(let p of pins)p.b.hidden=true
   return true
  }
  if(room.library17){
   el('floor').textContent='李兆基图书馆 · '+(player.level>3.9?'二层回廊':player.x< -9.17?'书架区':player.level>.54?'阅读区':player.level>.272?'咖啡区':'天窗中庭')
   btn.hidden=true;room.plot()
   for(let p of pins)p.b.hidden=true
   return true
  }
  let floor=player.level>4?'2F':player.level>.1?'楼梯':'1F'
  el('floor').textContent=sites[room.info[0]][0]+' · '+floor+'　室内示意'
  btn.hidden=true;room.plot();el('needle').setAttribute('transform','rotate('+(-90-player.yaw)+' 25 25)')
  for(let {b} of pins)b.hidden=true
  return true
 }
 const info=walking?nearDoor():null
 btn.hidden=!info
 if(info)btn.textContent='E　进入'+sites[info[0]][0]
 el('inCard').textContent=current===45?'走上连廊　E':[20,6].includes(current)?'进入中庭　E':'进入室内　E'
 el('inCard').hidden=current!==45&&!rooms.some(r=>r[0]===current)
 return false
}
