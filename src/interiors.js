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
 [5,'月湖侧 · 中庭、游泳馆与球场',725.835,907.8762,'sport'],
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
 const styles={paint:0,stone:1,metal:2,oak:3,lit:4,tile:5,cloth:6,image:7,text:8,glass:9,sign:10,sky:11,off:12,linoleum:13,foil:14,window:15,monitor:16,curtain:17,mesh:18,seal:19,leaves:20,enamel:21,report:22,paperInk:23,workSurface:24,netting:25,screenMatte:26,fluted:27,polymer:28}
 const shapes={b:new T.BoxGeometry(1,1,1),c:new T.CylinderGeometry(1,1,1,20),f:new T.CylinderGeometry(1,1,1,54),t:new T.CylinderGeometry(1,.717,1,14),o:new T.SphereGeometry(1,12,8),leaf:new T.SphereGeometry(1,7,5),plane:new T.PlaneGeometry(1,1),band:new T.TorusGeometry(1,.031,6,36)}
 const pads=canvas(2048,2048),g=pads.getContext('2d'),signed=new Map()
 const labRoot=new T.Group(),pivot=new T.Group()
 root.add(labRoot,pivot)
 const labX=15.352,labZ=-4.776,labY=3*tall,labWidth=13.348,labFront=5.887,labBack=-13.51
 pivot.position.set(15.195,labY,-8.034)
 let deskAtlas17=null,basis=null,groupKey='',ordinal=0,scaleDoor=0,focusLab=0,shotLab=0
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


  // A single generated atlas. The upper rows store soft contact shadows in bench and
  // floor coordinates. The other cells are anonymous screens and printed material.
  const atlas=canvas(2048,2048),pen=atlas.getContext('2d')
  const paperMap=(x,y,w,h)=>[(x+.5)/2048,(y+h-.5)/2048,(w-1)/2048,(1-h)/2048]
  const reportUV=paperMap(8,1052,1472,848),assetUV=paperMap(1504,370,530,238)
  const coverUV=paperMap(1504,648,518,732),powerUV=paperMap(1516,1416,489,281)
  pen.fillStyle='#fff';pen.fillRect(0,0,2048,2048)
  deskAtlas17=new T.CanvasTexture(atlas)
  deskAtlas17.flipY=false;deskAtlas17.anisotropy=6
  function groundShade17(x,z,w,d,opacity=.48,a=0,isFloor=false){
   let m=basis.elements,xw=m[0]*x+m[8]*z+m[12]-labX,zw=m[2]*x+m[10]*z+m[14]-labZ
   const [sx,sz,px,py,rw,rh]=isFloor?[110,110,0,372,1473,648]:[240,240,-559,-453,2048,350]
   pen.save()
   pen.beginPath();pen.rect(0,isFloor?372:0,rw,rh);pen.clip()
   pen.translate(px+xw*sx,py+zw*sz)
   pen.rotate(Math.atan2(m[2],m[0])+a*D)
   const aa=w*sx,bb=d*sz
   function halo(r,alpha){
    pen.save()
    pen.scale(aa*.5+r,bb*.5+r)
    let grd=pen.createRadialGradient(0,0,0,0,0,1)
    for(let [k,v] of [[0,1],[.49,.86],[.83,.25],[1,0]])grd.addColorStop(k,'rgba(13,9,7,'+alpha*v+')')
    pen.fillStyle=grd;pen.fillRect(-1,-1,2,2)
    pen.restore()
   }
   halo((isFloor?17:4)+.19*Math.sqrt(aa*bb),opacity*.708)
   halo(isFloor?5:2,opacity*.887)
   pen.restore()
  }
  const deskAO=(x,z,w,d,alpha,a)=>groundShade17(x,z,w,d,alpha,a)
  const floorAO=(x,z,w,d,alpha=.396,a=0)=>groundShade17(x,z,w,d,alpha,a,true)
  function memo17(uv,x,y,z,w,h,a=0,pitch=0,tag='paperInk',ink='#fff'){
   put('plane',x,y,z,w,h,1,ink,tag,a,pitch,0,null,uv)
  }
  {
   let s=70413
   const rand=()=>((s=Math.imul(s,1664525)+1013904223>>>0)/4294967296)
   function box(x,y,w,h,c){pen.fillStyle=c;pen.fillRect(x,y,w,h)}
   function rule(x,y,w,h,c='#867269'){box(x,y,w,h,c)}
   function line(t,x,y,px,c,font='Arial',weight=400,align='center'){
    pen.font=weight+' '+px+'px "'+font+'",sans-serif';pen.fillStyle=c
    pen.textAlign=align;pen.textBaseline='middle';pen.fillText(t,x,y)
   }
   // No transcribed content. Column widths, line breaks, toolbar, margins and paper tint.
   pen.save();pen.translate(8,1052)
   const glow=pen.createLinearGradient(0,70,1421,541)
   glow.addColorStop(0,'#f8d7cb');glow.addColorStop(.51,'#ffe7e6');glow.addColorStop(1,'#ffe8f5')
   box(0,0,1472,848,glow);box(0,36,1472,2,'#dbbbbf')
   for(let j=0;j<2;j++){
    let offset=j*746
    box(offset+6,6,21,20,j?'#a66d89':'#bd8567')
    for(let i=0;i<9;i++)box(offset+46+i*42,12,12+rand()*23,4,'#c9989a')
    for(let i=0;i<8;i++)box(offset+520+i*24,10,9,9,'#c6a6af')
    let yy=62
    for(let t=0;t<8&&yy<794;t++){
     let ln=3+Math.floor(rand()*8)
     if(j===1||t%3===0){rule(offset+88,yy,65+rand()*205,6,'#ae8886');yy+=21}
     for(let i=0;i<ln&&yy<811;i++){
      let end=i===ln-1?rand()*406+182:649-rand()*16
      let x=offset+88+(i===0?21:j===1&&t%2?27:0)
      while(x<offset+end-8){
       let len=rand()*9+3
       rule(x,yy,len,1.16+rand()*1.73,j?'#c29eab':'#ad8681')
       rule(x,yy+4,len*.91,1+rand()*.68,j?'#d5aebe':'#bc9999')
       x+=len+2+rand()*4
      }
      yy+=j?18:15
     }
     yy+=18
    }
    rule(offset,824,732,2,'#debbbf')
    for(let i=0;i<12;i++)box(offset+12+i*15,830,9,9,['#ac7771','#cba797','#adb096','#b68191'][i%4])
   }
   box(733,0,4,848,'#d7afb2');box(727,29,5,789,'#dcbcb8')
   box(294,5,78,17,'#835946');box(311,11,44,3,'#ffe6ba')
   pen.restore()
   pen.save();pen.translate(1504,370)
   box(0,0,530,238,'#edeeee')
   line('设备标识',153,41,28,'#4b4e56','Microsoft YaHei',600)
   rule(26,71,258,4,'#626368')
   for(let k=0;k<4;k++)rule(27,91+k*22,90+rand()*160,7,'#878a8d')
   for(let k=0;k<39;k++)rule(35+k*6,197,1+rand()*3,21,'#464951')
   // A decorative checker, without a machine-readable code or serial number.
   for(let i=0;i<21;i++)for(let j=0;j<21;j++)if(rand()>.494)box(318+8*i,32+8*j,8,8,'#23242b')
   pen.restore()
   pen.save();pen.translate(1504,648)
   box(0,0,518,732,'#f6a72c');box(0,0,9,732,'#da801d');box(10,0,4,732,'#ffbf50')
   const bronze='#5a301f'
   pen.lineWidth=2.1;pen.strokeStyle=bronze
   for(let r of [15,21,25]){pen.beginPath();pen.arc(65,53,r,0,2*pi);pen.stroke()}
   for(let j=0;j<24;j++)box(64+18*cos(j*pi/12),53+18*sin(j*pi/12),1.6,1.6,bronze)
   line('复',65,54,21,bronze,'SimSun',600)
   line('复 旦 大 学',264,147,32,bronze,'KaiTi',500)
   line('硕士研究生培养手册',264,211,29,bronze,'SimSun',500)
   for(let [k,t] of ['院　系','专　业','学　号','姓　名'].entries()){
    line(t,118,438+42*k,14,bronze,'SimSun');rule(158,447+42*k,244,1.3,bronze)
   }
   line('复旦大学研究生院',264,668,14,bronze,'SimSun')
   pen.restore()
   pen.save();pen.translate(1516,1416)
   box(0,0,489,281,'#eae9e2');box(0,0,489,78,'#28789e')
   line('ENERGY',95,41,30,'#fff','Arial',600)
   for(let i=0;i<5;i++)box(27,106+i*31,135+51*i,24,['#218361','#76ac61','#d9b852','#e89446','#b94e42'][i])
   pen.restore()
  }

  // Furniture details are in metres with the top of the bench as the local floor.
  const shell17='#303237',trim17='#17191e',graphite17='#222632',plastic17='#191b1f'
  const tableMark17=(t,x,y,z,w,h,c,bg,weight=500,face='Microsoft YaHei')=>put('plane',x,y,z,w,h,1,'#fff','text',0,-90,0,null,record(t,w,h,c,bg,weight,face))
  function softBox17(r){
   const q=new T.Shape(),k=.5-r
   q.moveTo(-k,-.5);q.lineTo(k,-.5);q.quadraticCurveTo(.5,-.5,.5,-k);q.lineTo(.5,k)
   q.quadraticCurveTo(.5,.5,k,.5);q.lineTo(-k,.5);q.quadraticCurveTo(-.5,.5,-.5,k)
   q.lineTo(-.5,-k);q.quadraticCurveTo(-.5,-.5,-k,-.5)
   return new T.ExtrudeGeometry(q,{depth:.876,bevelSegments:1,bevelThickness:.062,bevelSize:.0025,curveSegments:3}).translate(0,0,-.438)
  }
  shapes.edge17=softBox17(.022)
  shapes.flex17=softBox17(.21)
  const thin17=(x,y,z,w,h,d,c,k='paint',a=0,p=0,r=0)=>put('edge17',x,y,z,w,h,d,c,k,a,p,r)
  const pad17=(x,y,z,w,d,h,c,k='paint',a=0,p=0)=>thin17(x,y,z,w,d,h,c,k,a,-90+p)
  const lead17=(q,c='#202025',r=.00267,n=14)=>wire(q,r,c,'polymer',n)
  function monitor17(x,z,a,style={}){
   const {w=.616,h=w*.575,y=.397,brand='AOC',mode=0,base=0,u=0,tag=true,leads=true,back='#34373c'}=style
   subframe(x,u,z,a,()=>{
    if(base!==-1){
     if(base===0){
      C(0,.009,-.014,.119,.018,'#1d1e22','polymer')
      C(0,.021,-.014,.105,.008,'#313135','polymer')
      C(0,.023,-.014,.067,.006,'#1c1d21','polymer')
     }else if(base===1){
      pad17(0,.012,-.008,.235,.177,.021,'#2b2c32','polymer')
      pad17(0,.024,-.021,.199,.117,.003,ink)
     }else for(let s of [-1,1]){
      tube(0,.028,-.073,s*.184,.009,.073,.021,back,'polymer',true)
      tube(0,.028,-.073,s*.058,.012,-.116,.021,back,'polymer',true)
     }
     if(u<.014){
      deskAO(0,-.012,.283,.212,.69)
      deskAO(0,0,w*1.19,.313,.237)
     }
     B(0,y*.48,-.071,.054,y*.934,.044,base===1?'#2c2e32':'#64656a','polymer')
     pad17(0,.024,-.071,.076,.074,.036,iron,'polymer')
     B(0,y*.523,-.094,.043,.59*y,.006,'#25262b','polymer')
     slab17(0,y-.025,-.055,.107,.111,.045,'#242528','polymer')
     for(let s of [-1,1])put('small',.027*s,y-.05,-.083,.007,.006,.007,grey,'metal',0,90)
     if(leads)lead17([[.016,y-.078,-.068],[.054,.154,-.088],[.062,.055,-.082],[.129,.012,-.095],[.17,.009,-.084]],'#1f2124',.0034)
    }
    thin17(0,y,-.018,w*.934,h*.909,.035,back,'fluted')
    thin17(0,y,-.002,w,h,.027,'#16171a','polymer')
    thin17(0,y+.005,.012,w-.011,h-.02,.002,'#1a1b20')
    if(mode===1)memo17(reportUV,0,y+.005,.01362,w-.013,h-.022,0,0,'report')
    else put('plane',0,y+.005,.01362,w-.013,h-.022,1,mode===2?'#28282e':'#1a1b1c','screenMatte',0,0,0,null,[0,0,1,1])
    B(0,y-h/2+.008,.013,w-.006,.014,.0035,'#202125','polymer')
    if(brand)label(brand,0,y-h/2+.008,.0153,.009*brand.length+.008,.0083,'#a5a5a6',0,'',600,'Arial')
    B(w*.432,y-.5*h+.005,.015,.004,.0018,.002,mode===1?'#e4eedf':'#645647',mode===1?'lit':'paint')
    subframe(0,y,0,180,()=>{
     thin17(0,-h*.267,.027,w*.932,h*.321,.043,'#27292c','polymer')
     B(0,-.112*h,.048,w*.918,.002,.004,'#757579','polymer')
     if(brand)label(brand,0,h*.239,.0365,.028*brand.length+.016,.033,'#919196',0,'',700,'Arial')
     if(tag)memo17(assetUV,(brand==='AOC'?-.331:.319)*w,.294*h,.0369,.09,.044)
     for(let s of [-1,1]){
      B(.392*w*s,-.289*h,.049,.029,.007,.0024,'#111218')
      for(let i=0;i<12;i++)B(s*(.062+i*.0093),-.398*h,.05,.003,.011,.0015,'#141416')
     }
     B(.117,-.335*h,.049,.063,.025,.001,'#131519')
     for(let j=0;j<3;j++)B(.116,-.335*h+.006*j-.006,.053-j*.006,.0015,.0012,'#9d9da0')
    })
   })
  }
  // A chamfered keycap with a narrower crown and an independent number block.
  {
   const p=[],idx=[]
   for(let [s,h] of [[.5,-.5],[.444,.34],[.334,.5]])
    for(let [x,z] of [[-1,-1],[-1,1],[1,1],[1,-1]])p.push(x*s,h,z*s)
   for(let r of [0,4])for(let j=0;j<4;j++){
    let a=j+r,b=(j+1)%4+r;idx.push(a,b,b+4,a,b+4,a+4)
   }
   idx.push(8,9,10,8,10,11)
   let gk=new T.BufferGeometry()
   gk.setAttribute('position',new T.Float32BufferAttribute(p,3))
   gk.setAttribute('uv',new T.Float32BufferAttribute(Array(24).fill(0),2))
   gk.setIndex(idx);gk.computeVertexNormals();shapes.key17=gk
  }
  function keys17(x,z,a=0,white=false,rest=false,small=false,u=0){
   let w=small?.324:.445
   subframe(x,u,z,a,()=>{
    const top=white?'#d1d4d5':'#2b2b30',shell=white?'#ddddde':'#18191d'
    deskAO(0,.003,w*1.23,.188,.653)
    pad17(0,.009,0,w,.142,.018,shell,'polymer')
    pad17(0,.017,.001,w-.009,.131,.004,white?'#8a8b8e':'#101112')
    if(rest){
     slab17(0,.013,.11,w*.976,.07,.024,'#25262b','polymer',0,-86)
     deskAO(0,.101,w*1.19,.121,.57)
    }
    const pitch=.01905
    function key(i,j,count=1,dy=1){
     let y=.025-j*.00056,X=-w/2+.012+pitch*(i+count*.5),Z=-.061+.019*(j+dy*.5)+(j>0?.008:0)
     put('key17',X,y,Z,count*pitch-.0012,.013,dy*.019-.0011,top,'polymer')
     if(j!==5&&count<2)B(X-.0029,y+.0066,Z-.002,.0026+(((i+j)*7)%5)*.0005,.0006,.0012,white?'#7e8589':'#9ea2ad')
    }
    key(0,0)
    for(let c=0;c<3;c++)for(let j=0;j<4;j++)key(1.79+c*4.56+j,0)
    for(let [j,list] of [[1,[1,...Array(12).fill(1),2]],[2,[1.5,...Array(12).fill(1),1.5]],[3,[1.75,...Array(11).fill(1),2.25]],[4,[2.25,...Array(10).fill(1),2.75]],[5,[1.25,1.25,1.25,6.25,1.25,1.25,1.25,1.25]]]){
     let n=0;for(let count of list){key(n,j,count);n+=count}
    }
    if(!small){
     for(let i=0;i<3;i++)for(let j of [0,1,2,5])key(15.21+i,j)
     key(16.21,4)
     for(let i=0;i<4;i++)for(let j=1;j<6;j++){
      if((i===3&&(j===3||j===5))||(j===5&&i===1))continue
      key(18.36+i,j,i===0&&j===5?2:1,i===3&&(j===2||j===4)?2:1)
     }
     for(let j=0;j<3;j++)B(.156+j*.013,.02,-.054,.003,.002,.002,j===1?'#6d914e':grey)
    }
   })
  }
  function mouse17(x,z,a=0,c='#e2e1da',base='#adb0b3',y=.001){
   subframe(x,y,z,a,()=>{
    deskAO(0,.002,.091,.151,.716)
    O(0,.016,0,.036,.017,.058,base,'polymer')
    O(0,.023,.006,.035,.018,.05,c,'polymer')
    for(let s of [-1,1])O(s*.016,.022,-.023,.017,.013,.032,c,'polymer')
    wire([[0,.025,-.052],[0,.035,-.035],[0,.039,-.016],[0,.04,-.004]],.00073,'#333334','polymer',5)
    O(0,.036,-.021,.0046,.006,.011,'#38393b','polymer')
    for(let i of [0,1])B(-.034,.026,.007-.018*i,.002,.003,.014,base)
   })
  }
  function laptop17(x,z,a,h=.093,blue=false){
   subframe(x,0,z,a,()=>{
    deskAO(0,0,.418,.323,.671)
    if(blue){
     pad17(.013,.011,.012,.327,.248,.021,'#375299','paint',-8)
     pad17(-.014,.031,-.026,.291,.224,.021,'#173981','paint',5)
    }
    let lift=blue?.044:.002
    pad17(0,lift+.006,.009,.3,.206,.011,'#232629','polymer')
    for(let s of [-1,1])for(let other of [-1,1])tube(.124*s,lift+.014,.081*other,.124*s,h-.01,-.081*other,.013,'#292b2f','polymer',true)
    pad17(0,h+.003,0,.314,.217,.012,'#191b20','polymer',0,7)
    pad17(0,h+.016,.002,.317,.216,.011,'#34373b','polymer',0,7)
    B(-.154,h+.014,.006,.015,.007,.022,'#141417','paint',0,7)
    B(.106,h+.036,-.069,.034,.001,.005,'#636669','paint',0,7)
    lead17([[-.163,h+.015,.008],[-.185,h+.01,-.037],[-.19,.012,-.108],[-.08,.01,-.161],[.02,.017,-.129]],ink,.0025,14)
   })
  }

  // The profile of the push-on lid, inset and lip remain visible looking down.
  shapes.drink17=new T.LatheGeometry([[.003,.004],[.034,.004],[.037,.008],[.042,.124],[.046,.157],[.046,.165],[.048,.166],[.049,.171],[.049,.175],[.047,.177],[.043,.18],[.041,.188],[.039,.19],[.035,.188],[.034,.181],[.003,.181]].map(p=>new T.Vector2(...p)),32)
  function travel17(x,z,accent=false){
   subframe(x,0,z,0,()=>{
    deskAO(0,0,.128,.126,.71)
    if(!accent){
     put('drink17',0,-.003,0,1,1,1,'#f9f6ef','polymer')
     C(0,.178,0,.034,.002,'#e7e2d6','polymer')
     C(0,.161,0,.0468,.0024,'#cbc6be')
     C(0,.163,0,.0477,.0029,ivory)
     O(.002,.184,.031,.012,.002,.004,'#7e7871')
     pad17(.001,.183,-.007,.022,.049,.007,'#fff9ef','polymer',-4)
     B(.001,.188,.021,.029,.004,.007,'#dcd7cd')
     C(-.014,.18,-.016,.002,.002,ink)
    }else{
     C(0,.079,0,.047,.151,'#ece4c8','enamel')
     C(0,.022,0,.0476,.039,'#e8e4dd','polymer')
     for(let i=0;i<36;i++)peg(.047*cos(i*pi/18),.095,.047*sin(i*pi/18),.0014,.108,'#d7cda7','enamel')
     C(0,.16,0,.049,.015,'#cebe9b','enamel')
     C(0,.17,0,.047,.016,'#fff2ce','enamel')
     C(.018,.179,-.011,.017,.003,'#40362e')
     O(-.016,.181,.023,.009,.007,.009,'#cfa852','metal')
     B(-.009,.175,.001,.013,.009,.026,'#f4dfb6','enamel',8)
    }
   })
  }
  function hub17(x,z,a,plugs=2){
   subframe(x,0,z,a,()=>{
    deskAO(0,0,.276,.088,.661)
    slab17(0,.017,0,.23,.056,.033,'#ebebed','polymer',0,-90)
    for(let i=0;i<4;i++){
     let u=.076-.048*i
     if(i<plugs){
      thin17(u,.056,0,.036,.045,.036,i===1?'#f5f4ee':ink,'polymer')
      C(u,.083,0,.006,.017,i===1?dry:ink)
      lead17([[u,.081,0],[u+.007,.113,-.009],[u-.055,.085,-.023],[u-.085,.011,-.045],[u-.161,.009,.052]],i===1?ivory:ink,.00228)
     }else{
      for(let s of [-1,1])B(u+.008*s,.034,.003,.002,.001,.011,iron,'paint',17*s)
      B(u,.034,-.012,.004,.001,.01,iron)
     }
    }
    B(-.095,.034,0,.018,.008,.022,'#b04f48','enamel')
    lead17([[-.113,.013,0],[-.175,.008,-.01],[-.186,.009,.071],[-.241,.01,.054]],'#dbd7d1',.003)
   })
  }
  function dossier17(x,z,a){
   subframe(x,0,z,a,()=>{
    deskAO(0,0,.272,.352,.752)
    pad17(0,.017,0,.214,.304,.007,'#da9228')
    pad17(.001,.025,-.001,.211,.302,.012,'#ece2cc')
    pad17(0,.0313,0,.214,.304,.0011,'#e9a33c')
    memo17(coverUV,0,.0322,0,.214,.304,0,-90)
    B(-.106,.025,0,.002,.014,.304,'#e19526')
   })
  }
  function coil17(x,z,light=true){
   subframe(x,0,z,0,()=>{
    const c=light?'#e5e3de':'#26272c'
    deskAO(0,0,.233,.112,.296)
    let q=[]
    for(let j=0;j<=36;j++){
     let t=j*.439
     q.push([.076*cos(t)+.006*sin(t*.51),.0032+.0036*j/15,.046*sin(t)+.009*cos(t*1.33)])
    }
    lead17(q,c,.00187,45)
    lead17([q[0],[.092,.003,-.05],[.127,.007,-.059],[.176,.026,-.04]],c,.002,8)
    lead17([q[36],[-.098,.006,.009],[-.132,.007,.026],[-.157,.006,.018]],c,.002,7)
    B(-.16,.005,.018,.023,.008,.013,c)
    B(-.173,.006,.018,.011,.005,.009,tin,'metal')
   })
  }
  function packet17(x,y,z,w,d,a,c){
   subframe(x,y,z,a,()=>{
    pad17(0,.007,0,w,d,.012,c,'polymer')
    for(let s of [-1,1])B(s*w*.492,.004,0,.009,.002,d,c,'enamel',0,0,-46*s)
    O(-w*.085,.014,-.001,w*.221,.0021,d*.32,'#f1d8b6','enamel')
    B(w*.071,.016,0,.023,.002,.005,'#8a3c44','paint',8)
   })
  }
  function satchel17(x,z,a){
   subframe(x,0,z,a,()=>{
    const cloth='#292a2f',fold='#404147',tape='#121315'
    deskAO(0,0,.572,.468,.889)
    put('flex17',0,.077,0,.424,.403,.124,cloth,'cloth',0,-90)
    put('flex17',-.004,.149,-.018,.383,.349,.083,'#2b2d32','cloth',0,-87,-7)
    for(let s of [-1,1]){
     wire([[.183*s,.078,-.105],[.234*s,.057,-.146],[.257*s,.038,.053],[.221*s,.007,.17],[.147*s,.017,.208]],.018,fold,'cloth',12)
     wire([[.119*s,.104,.127],[.133*s,.099,.179],[.184*s,.091,.168],[.206*s,.106,.102],[.217*s,.108,-.021],[.192*s,.122,-.154],[.109*s,.147,-.178]],.0064,tape,'mesh',15)
     O(.173*s,.113,.01,.053,.05,.123,cloth,'mesh',-8*s)
    }
    slab17(.013,.086,.171,.251,.083,.062,'#2b2c2f','cloth',-6,14)
    wire([[-.117,.033,.162],[-.079,.03,.213],[.009,.021,.243],[.102,.031,.197],[.136,.062,.146]],.012,'#191a1e','mesh',13)
    for(let h of [.102,.125,.167]){
     let f=h>.15?.86:1
     wire([[-.179*f,h,-.162],[-.188*f,h-.011,-.09],[-.172*f,h-.015,.094],[-.124*f,h+.012,.153],[.016,h+.002,.167],[.137*f,h-.007,.147],[.181*f,h+.003,.119],[.193*f,h,-.026],[.161*f,h,-.154]],.0048,h===.102?'#52545e':tape,'mesh',22)
    }
    wire([[-.118,.182,.066],[-.096,.201,-.082],[.006,.201,-.129],[.107,.207,-.054],[.139,.193,.065],[.067,.191,.109],[-.061,.187,.097],[-.118,.182,.066]],.0032,tape,'mesh',18)
    for(let j of [-1,1]){
     thin17(-.16+.013*j,.151,.095,.011,.009,.026,tin,'metal',18*j)
     lead17([[-.16+.013*j,.155,.087],[-.148+.018*j,.167,.12],[-.143+.022*j,.165,.142]],'#9e3d40',.003,7)
    }
    B(.063,.195,.075,.033,.004,.006,'#842e2b','cloth',-13)
    put('rim',-.164,.122,.152,.019,.019,.018,'#8e9493','metal',-19,24)
    for(let j=0;j<4;j++)O(-.163+j*.009,.139,.146+.011*j,.01,.011,.007,['#769191','#d3ac37','#6b9359','#cecdc6'][j],'polymer')
    for(let j=0;j<2;j++)B(-.142+.014*j,.102,.179,.004,.048,.008,'#93887e','metal',21,17,-21+j*14)
   })
  }
  function detailBench17(){
   subframe(0,.75,2.613,0,()=>{
    deskAO(6.598,0,11.994,.163,.485)
    for(let [x,z] of [[2.589,.59],[3.453,.43],[6.347,.233],[9.76,.345],[10.55,.232]]){
     pad17(x,.004,z,.159,.091,.007,'#d6cec0','cloth',-3)
     thin17(x-.013,.015,z,.105,.011,.065,'#272831','polymer',9)
    }
    // The white workstation at the wall end.
    hub17(3.326,.376,7,1)
    hub17(2.684,.187,79,1)
    coil17(2.717,.541,true)
    B(2.728,.011,.599,.151,.012,.027,'#f2efec','polymer',-14)
    pad17(3.516,.012,.201,.112,.179,.022,'#4d6a9b','paint',-8)
    tube(3.441,.014,.473,3.566,.007,.53,.004,'#5fa5dc','polymer')
    for(let q of [[3.571,.096],[4.041,.161],[4.729,.173],[5.608,.119],[7.919,.354],[9.381,.318],[10.051,.147]]){
     let [x,z]=q
     lead17([[x-.115,.003,z],[x-.064,.07,z-.065],[x+.012,.067,z+.014],[x+.072,.009,z+.067],[x+.112,.028,z-.027],[x+.058,.013,z-.05]],ink,.00331,18)
    }
    // Desk mat, adapter, a pinched loop of white charge cable, power brick.
    for(let j=0;j<23;j++){
     let x=4.213+.057*cos(j)*sin(j*.31),z=.5+.141*cos(j*.77)
     O(x,.0061,z,.0023+.002*cos(j),.00049,.0024,'#ccbf92')
    }
    for(let i of [0,1])O(4.196+.401*i,.0062,.544-.149*i,.024,.00068,.022,i?'#779cbb':'#bd966a')
    for(let [x,z,a] of [[4.028,.336,9],[4.831,.164,-8],[5.316,.522,8]]){
     pad17(x,.022,z,.127,.064,.037,'#222325','polymer',a)
     deskAO(x,z,.18,.103,.65)
    }
    satchel17(4.818,.506,-11)
    pad17(4.608,.037,.686,.146,.053,.031,'#282a2f','mesh',12)
    lead17([[4.551,.111,.629],[4.52,.078,.655],[4.523,.027,.683],[4.622,-.051,.732],[4.678,-.033,.756],[4.714,.025,.629]],ink,.008,16)
    lead17([[4.91,.124,.659],[5.013,.048,.698],[5.087,.024,.733],[5.16,.008,.601]],ink,.009,13)
    for(let k=0;k<4;k++){
     let x=5.732+.036*k
     lead17([[x,.222,.225],[x-.052,.127,.154],[x-.008,.052,.163],[x+.04,.024,.316],[x-.033,.022,.353],[x-.139,.024,.334],[x-.16,.033,.284]],k===3?'#737780':ink,.00261,19)
    }
    coil17(5.14,.617)
    lead17([[5.183,.029,.552],[5.22,.047,.548],[5.25,.027,.529],[5.255,.013,.584]],'#e6e3d8',.0025,7)
    // File envelope against the spine. No personal name plates or photographed print.
    thin17(5.587,.159,.049,.223,.263,.019,'#d9c481','cloth',6,8)
    B(5.587,.259,.052,.221,.029,.004,'#c3ae78','paint',6,8)
    label('资 料 袋',5.583,.221,.074,.113,.028,'#4a3f31',6,'',600,'KaiTi')
    hub17(5.788,.122,9,2)
    pad17(6.381,.011,.243,.19,.077,.018,'#c49d6a','oak',-7)
    packet17(6.389,.021,.242,.133,.057,-9,'#e3c598')
    pad17(6.467,.012,.376,.098,.143,.014,'#223657','paint',8)
    travel17(6.442,.486,true)
    // Documents and cans, then the long wooden display riser.
    for(let j=0;j<3;j++){
     pad17(6.696+j*.017,.009+.014*j,.582-j*.006,.216,.247,.015,['#735942','#e0d5ad','#eeeedf'][j],'paint',j*6-3)
    }
    thin17(6.963,.079,.355,.091,.157,.066,'#e6a346','paint',-9)
    B(6.963,.087,.392,.083,.083,.005,'#29325d','paint',-9)
    memo17(assetUV,6.972,.091,.398,.046,.03,-9)
    pad17(6.955,.16,.352,.084,.062,.004,'#fac770','paint',-9)
    bottle(6.785,0,.365,'#d8af49')
    deskAO(7.376,.223,.975,.38,.617)
    pad17(7.367,.087,.208,.802,.286,.021,'#55372a','oak')
    for(let s of [-1,1])B(7.366+.387*s,.05,.214,.021,.091,.267,'#42271c','oak')
    for(let [x,c] of [[7.063,'#a9911a'],[7.151,'#465144']]){
     thin17(x,.038,.339,.079,.076,.068,c,'polymer',4)
     pad17(x,.078,.337,.081,.072,.009,'#bfaf60','polymer',5)
     B(x,.041,.375,.036,.023,.003,ice,'paint',4)
    }
    C(7.219,.034,.368,.02,.066,'#f8f7f1','polymer')
    C(7.219,.07,.368,.016,.012,'#f2efe9')
    C(7.219,.082,.368,.021,.015,'#faf9f3','fluted')
    for(let i=0;i<5;i++)packet17(7.285+i*.05,.002+i*.01,.331+.013*(i%3),.121,.078,24-i*12,['#b75567','#cb6a37','#ef9731','#c25894','#234399'][i])
    for(let i=0;i<8;i++)O(7.581+.011*i,.024+.008*cos(i),.353+.012*sin(i*4),.011,.007,.012,['#bc8d1d','#587aaf','#ceb7c9','#8b539a'][i%4],'metal')
    packet17(7.67,.057,.281,.116,.088,3,'#4266a7')
    thin17(7.686,.12,.293,.119,.039,.087,'#f5f0ed','paint',-6)
    pad17(7.684,.14,.299,.081,.077,.002,'#629dd0','paint',-6)
    // The top edge of the booklet overlaps the keyboard, the fore-edge lies on the desk.
    dossier17(7.164,.561,-9)
    travel17(7.469,.639)
    // A few loose slips, USB sticks and foil wrappers on the timber ledge.
    pad17(7.085,.099,.236,.181,.128,.002,'#9c7838','paint',-7)
    pad17(7.131,.102,.211,.118,.095,.003,'#e7ca76','paint',15)
    for(let j=0;j<3;j++)packet17(7.536+.039*j,.105+.009*j,.31-.013*j,.066,.043,31-j*11,['#2a56a1','#8c2d64','#b8872f'][j])
    pad17(7.632,.11,.145,.087,.064,.005,'#d0d896','paint',-11)
    pad17(7.053,.106,.201,.052,.021,.008,'#194257','polymer',-22)
    memo17(assetUV,7.671,.141,.297,.063,.042,-5,-90)
    for(let i=0;i<3;i++)O(7.614+.022*i,.133,.349,.012,.007,.009,['#284ea8','#a0842c','#6e548e'][i],'polymer')
    // Trailing cables enter the underside of the display rather than ending in space.
    lead17([[7.635,.233,.201],[7.649,.166,.111],[7.735,.119,.072],[7.806,.087,.038],[7.873,.04,.127],[7.928,.016,.301]],'#1b1d1e',.0031,16)
    lead17([[7.73,.031,.27],[7.654,.062,.302],[7.588,.042,.333],[7.516,.02,.361],[7.511,.011,.426]],'#272529',.003,14)
    for(let x of [7.197,7.26,7.441]){
     let z=.234+.097*sin(13*x)
     pad17(x,.105,z,.098,.026,.013,'#23262e','polymer',-8)
    }
    tube(8.042,.006,.343,8.184,.006,.523,.004,'#9c3d47','enamel')
    tube(8.075,.006,.385,8.173,.006,.51,.005,'#f3c7ba','enamel')
    hub17(8.146,.134,2,2)
    coil17(8.311,.373,false)
    B(8.232,.288,.027,.12,.072,.009,'#edede8')
    label('E4006',8.232,.288,.032,.084,.019,'#525659')
    for(let j=0;j<4;j++)B(9.242+.026*j,.103,.134,.023,.184,.179,['#b66063','#71928a','#ccc4a1','#9a7a58'][j],'cloth',0,0,-j*2)
    for(let j=0;j<3;j++)packet17(9.296+.021*j,.121+j*.022,.237,.113,.074,-6+j*6,['#a35962','#e2ab4a','#bb8384'][j])
    hub17(9.549,.424,13,2)
    coil17(9.517,.226,false)
    pad17(9.388,.016,.508,.172,.071,.032,'#a02d61','polymer',-4)
    cup(9.507,.002,.585,dry,1.171)
    bottle(10.442,0,.105,'#477268')
    cup(10.585,.006,.582,'#d1c5af')
    bunch(10.661,0,.219,.76)
    for(let j=0;j<8;j++){
     let x=2.761+j*1.086
     lead17([[x,.007,-.071],[x+.091,.026,-.216],[x+.018,.009,-.299],[x+.167,.008,-.351],[x+.23,.008,-.242]],j%3?ink:dry,.0025,12)
    }
   })
  }

  // Curved two-sided fabric, a floating headrest and an independent moulded frame.
  function sculpt17(name,nx,ny,at){
   let p=[],uv=[],index=[]
   for(let face=0;face<=1;face++){
    let o=p.length/3
    for(let i=0;i<=ny;i++)for(let j=0;j<=nx;j++){
     let u=j/nx,v=i/ny,P=at(u*2-1,v)
     p.push(...P);uv.push(u,v)
     if(i===ny||j===nx)continue
     let a=o+i*(nx+1)+j,b=a+1,c=a+nx+1,d=c+1
     if(face)index.push(a,c,b,b,c,d)
     else index.push(a,b,c,b,d,c)
    }
   }
   let geo=new T.BufferGeometry()
   geo.setAttribute('position',new T.Float32BufferAttribute(p,3))
   geo.setAttribute('uv',new T.Float32BufferAttribute(uv,2));geo.setIndex(index);geo.computeVertexNormals()
   shapes[name]=geo
  }
  function lumbar17(k,t){
   const q=.145+.093*Math.pow(Math.max(.0,sin(pi*t)),.37)+.027*t
   return [k*q,.513+.535*t+.019*k*k*(1.-2*t),-.25-.092*t+.064*k*k+.043*sin(t*pi*1.77)]
  }
  function neck17(k,t){
   let s=sin(t*pi)
   return [k*(.114+.068*Math.pow(max(0,s),.44)),1.089+.192*t+k*k*(.014-.033*t),-.327+.053*k*k-.028*sin(t*pi*1.19)]
  }
  function seat17(k,t){
   let u=k*(.147+.105*Math.pow(max(0,sin(pi*t)),.32))
   return [u,.477+.017*k*k+.012*cos(t*pi*2)-.023*Math.pow(t,6),.235-.488*t]
  }
  sculpt17('meshBack17',18,14,lumbar17);sculpt17('meshNeck17',14,9,neck17);sculpt17('meshSeat17',14,10,seat17)
  shapes.cast17=new T.CylinderGeometry(1,1,1,11)
  function seatEdge17(at,r,c){
   for(let k of [-1,1]){
    let q=[]
    for(let i=0;i<=9;i++)q.push(at(k,i/9))
    wire(q,r,c,'polymer',10)
   }
   for(let t of [0,1])wire([-1,-.5,0,.5,1].map(k=>at(k,t)),r,c,'polymer',6)
  }
  function taskSeat17(x,z,a,tallSeat=false,jacket=false){
   const skin='#1e2024',rim='#17191f'
   subframe(x,0,z,a,()=>{
    floorAO(0,-.041,.915,.81,.491)
    C(0,.192,0,.043,.161,skin,'polymer')
    C(0,.311,0,.025,.126,tin,'metal')
    C(0,.364,0,.043,.068,rim,'polymer')
    C(0,.141,0,.064,.058,rim,'polymer')
    for(let j=0;j<5;j++)subframe(0,0,0,14+72*j,()=>{
     tube(0,.148,0,.217,.119,0,.041,skin,'polymer',true)
     tube(.199,.118,0,.307,.074,0,.036,rim,'polymer',true)
     C(.302,.073,0,.023,.058,skin)
     for(let s of [-1,1]){
      put('cast17',.319,.032,s*.017,.032,.021,.032,'#131418','polymer',0,90)
      put('cast17',.319,.032,s*.029,.022,.005,.022,'#222326','polymer',0,90)
     }
     floorAO(.314,0,.108,.084,.856)
    })
    put('flex17',0,.416,.002,.471,.478,.057,rim,'polymer',0,-90)
    put('flex17',0,.456,0,.489,.474,.058,'#23252a','mesh',0,-90)
    put('meshSeat17',0,.008,0,1,1,1,'#292b30','netting',0,0,0,null,[0,0,1,1])
    put('meshBack17',0,0,0,1,1,1,tallSeat?'#45464b':'#34363c','netting',0,0,0,null,[0,0,1,1])
    seatEdge17(lumbar17,.0135,rim)
    thin17(0,.39,-.022,.196,.065,.253,rim,'polymer')
    tube(.079,.398,-.061,.199,.364,.082,.007,ink,'metal')
    slab17(.201,.36,.085,.057,.021,.042,skin,'polymer')
    for(let s of [-1,1]){
     wire([[.09*s,.413,-.071],[.169*s,.423,-.253],[.16*s,.535,-.278],[.192*s,.683,-.257],[.232*s,.824,-.253],[.231*s,.941,-.315],[.194*s,1.02,-.337]],.0165,skin,'polymer',14)
     wire([[.15*s,.426,-.008],[.252*s,.453,-.011],[.269*s,.51,-.019],[.269*s,.644,-.036]],.019,skin,'polymer',9)
     B(.267*s,.575,-.028,.036,.103,.057,rim,'polymer',0,-6)
     slab17(.263*s,.669,-.014,.072,.257,.035,'#292b30','polymer',0,-89)
     slab17(.264*s,.653,-.012,.055,.201,.021,rim,'polymer',0,-89)
    }
    wire([[-.181,.59,-.25],[-.096,.695,-.341],[0,.693,-.364],[.096,.695,-.341],[.181,.59,-.25]],.022,rim,'polymer',12)
    wire([[-.223,.86,-.271],[-.117,.803,-.382],[0,.789,-.401],[.117,.803,-.382],[.223,.86,-.271]],.016,skin,'polymer',13)
    if(tallSeat){
     B(0,1.018,-.394,.054,.265,.032,skin,'polymer',0,-11)
     slab17(0,.986,-.404,.072,.154,.049,rim,'polymer',0,-11)
     put('meshNeck17',0,0,0,1,1,1,'#44454b','netting',0,0,0,null,[0,0,1,1])
     seatEdge17(neck17,.012,skin)
     wire([[-.157,1.155,-.297],[-.116,1.114,-.389],[.004,1.104,-.42],[.116,1.114,-.389],[.157,1.155,-.297]],.013,skin,'polymer',11)
    }
    if(jacket)parka17()
   })
   blockAt(x,z,.517,.479)
  }
  // A quilted winter coat draped over a chair, sleeve falling past the arm.
  function parka17(){
   // The backing joins the quilted sections so the garment folds over the shoulder.
   put('flex17',-.005,.805,-.294,.555,.613,.215,'#262830','mesh',-6,-14,-3)
   wire([[-.16,1.01,-.253],[-.227,.93,-.139],[-.27,.768,-.043],[-.297,.548,-.021],[-.308,.388,.073]],.079,'#24272d','mesh',18)
   const coal=['#27282e','#20232a','#31343c','#23262d']
   for(let j=0;j<7;j++){
    let y=.537+.083*j,dy=.023*cos(j*2)
    O(.003+dy,y,-.224-.027*j,.26+.013*sin(j*2),.068,.103,coal[j%4],'polymer',3*sin(j),5*cos(j*3))
    O(.06,y,-.263-.037*j,.234,.063,.103,coal[(j+1)%4],'polymer',-2,j)
    O(-.24-.015*j,.976-.102*j,-.248+.046*j,.082,.097,.086,coal[(j+2)%4],'polymer',5,13)
   }
   O(-.323,.302,.052,.066,.094,.075,'#1a1e22','cloth',15,20)
   for(let j=0;j<4;j++)O(-.156+j*.111,.531,.017+.051*sin(j),.11,.065,.21,coal[j],'polymer',17*cos(j))
   wire([[-.042,1.074,-.236],[-.057,.917,-.226],[-.016,.72,-.156],[.043,.552,-.117],[.074,.597,.187]],.005,ink,'metal',17)
   O(.031,1.059,-.352,.211,.088,.154,'#25292e','mesh')
  }
  function labSeats17(){
   for(let p of [[3.346,3.573,202],[4.869,3.539,165],[7.579,3.523,215,true],[8.833,3.644,159],[10.386,3.648,134,false,true]])taskSeat17(...p)
   for(let p of [[3.324,1.52,-12],[4.399,1.536,21],[5.926,1.484,-5],[7.534,1.475,17],[8.594,1.581,-4],[10.211,1.542,11]]){
    chair(...p,2);floorAO(p[0],p[1],.902,.886,.625)
   }
  }

  function cabinetEnds17(){
   // Cabinet at the refrigerator end. The front is open between the cyan rails
   // so the patch leads have visible parallax when walking past the door.
   subframe(0,0,0,-90,()=>{
    subframe(-4.564,0,.389,3,()=>{
     floorAO(0,0,1.01,.931,.796)
     thin17(0,.625,-.052,.728,1.167,.56,'#191b20','polymer')
     B(0,.645,.234,.615,1.038,.019,'#0f1114')
     for(let h of [.061,1.197])B(0,h,0,.778,.079,.728,'#24262a','polymer')
     for(let s of [-1,1]){
      B(.351*s,.631,.308,.067,1.173,.12,'#171b1f','polymer')
      B(.314*s,.641,.368,.014,1.054,.008,'#548da2','enamel')
      B(.331*s,.623,.37,.014,.202,.01,s===-1?'#26272a':'#676b70','polymer')
      for(let i=0;i<27;i++)B(.302*s,.144+i*.037,.302,.009,.013,.013,'#424850')
     }
     for(let k=0;k<11;k++){
      const y=.186+k*.077
      B(0,y,.268,.581,.072,.063,k>7?'#515458':k%2?'#28292c':'#181a1e','fluted')
      B(0,y+.024,.312,.581,.006,.024,'#777779','metal')
      for(let i=0;i<13;i++){
       const x=-.244+.04*i
       B(x,y+.004,.303,.027,.017,.017,k>7?'#1a1c20':'#844221')
       if(k>0&&k<7){
        let z=.329+.009*sin(i*1.35+k*7.1),c=['#ae5e2c','#d07435','#92552b','#d58547'][i%4]
        lead17([[x,y+.002,.311],[x-.004,y-.006,z],[x-.034,y-.036,z+.008],[x-.024,y-.066,.311]],c,.0047,5)
       }else if(k>7&&i%5===0)B(x+.005,y+.014,.313,.006,.004,.002,'#89b678','lit')
      }
     }
     for(let y of [1.014,1.066])lead17([[-.248,y,.278],[-.198,y-.021,.336],[.114,y-.027,.337],[.276,y+.028,.309]],y>1.02?'#b9c8b5':'#758465',.0054,9)
     for(let j=0;j<3;j++){
      lead17([[-.346,.118,-.121],[-.469,.083,.048],[-.432,.442,.066],[-.401,.809,.019],[-.38,.974,-.052]],j%2?'#42677a':'#24272b',.007,11)
     }
     subframe(.047,1.237,0,-2,()=>{
      monitor17(.027,-.013,6,{w:.407,h:.421,y:.298,base:1,brand:'',leads:false})
      cup(-.207,.004,.057,'#356859',1.024)
      lead17([[.071,.155,-.079],[-.041,.03,-.076],[-.248,.015,-.297],[-.32,-.235,-.375]],ink,.005)
     })
    })
    // Folded tripod and cable basket.
    subframe(-5.296,0,.375,-9,()=>{
     floorAO(0,0,.817,.708,.631)
     C(0,.194,-.099,.147,.36,'#34363b','polymer')
     C(0,.379,-.099,.161,.032,'#426782','polymer')
     for(let j=0;j<3;j++){
      let a=j*pi*2/3
      tube(.171*cos(a),.037,.192+.166*sin(a),.035*cos(a),.739,.122,.018,'#8f9497','metal')
      tube(.172*cos(a),.008,.193+.165*sin(a),.14*cos(a),.158,.174+.141*sin(a),.023,ink,'polymer')
     }
     C(0,.762,.114,.05,.093,ink)
     B(-.011,.829,.12,.143,.069,.063,'#171b21','polymer')
     lead17([[.112,.63,.164],[-.076,.62,.206],[-.176,.367,.209],[.097,.271,.241],[.193,.448,.221],[.112,.63,.164]],ink,.008,19)
    })
    subframe(-3.949,0,.352,-17,()=>{
     floorAO(0,0,.65,.791,.703)
     C(0,.946,0,.026,1.841,'#884b32','oak')
     C(0,.031,0,.206,.045,'#673424','oak')
     for(let i=0;i<5;i++){
      const a=i*2.27,d=.188
      tube(0,1.512-i*.11,0,d*cos(a),1.72-i*.11,d*sin(a),.017,'#915337','oak')
      O(d*cos(a),1.72-i*.11,d*sin(a),.023,.023,.023,'#8f4c2b','oak')
     }
     O(.041,1.488,.113,.148,.119,.08,'#5f1f2d','cloth',-17,7)
     for(let j=0;j<7;j++){
      const x=.048+(j-3)*.039,z=.156+.042*cos(3*j)
      O(x,.973,z,.071,.641+.025*sin(j*4),.064,['#611f2f','#72253b','#4c1927','#802c39'][j%4],'cloth',0,-4+j*.63)
     }
     wire([[.134,1.567,.166],[.027,1.467,.238],[.061,1.133,.226],[.144,.809,.247],[.169,.488,.201]],.018,'#8a3842','cloth',16)
    })
    // Brushed satin faces with slim dark seams, small control strip and corner sticker.
    for(let [y,h] of [[1.442,.839],[.806,.382],[.306,.573]]){
     thin17(-3.272,y,.636,.676,h,.026,'#ccc2b2','enamel')
     B(-3.272,y-h/2+.011,.651,.644,.009,.004,'#bbafa2','polymer')
    }
    thin17(-3.272,1.607,.653,.036,.228,.009,'#b9b3a8','metal')
    B(-3.281,1.617,.659,.009,.166,.002,'#f4f1e9','enamel')
    memo17(powerUV,-3.032,1.777,.652,.084,.061)
    B(-3.126,1.512,.652,.111,.041,.006,'#8d9895')
    B(-3.151,1.512,.656,.044,.034,.004,'#2c637d')
    floorAO(-3.276,.349,.972,.98,.687)
    // Stationery and a dark laptop by the magnetic board.
    thin17(.249,.771,.372,.763,.044,.513,'#a89884','oak')
    B(.232,.406,.292,.459,.733,.347,'#b8ae9e','oak')
    pad17(.279,.812,.343,.368,.226,.042,'#323747','polymer',-6)
    thin17(.279,.943,.204,.362,.217,.018,'#30384c','polymer',-6,-8)
    B(.282,.932,.218,.058,.017,.014,'#dad49e')
    floorAO(.192,.249,.968,.829,.499)
   })
   for(let p of [[.392,4.669,.773,.789],[.411,5.317,.763,.51],[.326,3.934,.55,.498],[.385,-.232,.555,.823]])blockAt(...p)
   // Low multi-function printer with raised document feed and paper drawer.
   subframe(1.837,0,1.983,9,()=>{
    floorAO(0,0,.963,.989,.633)
    for(let y of [.123,.311,.499]){
     thin17(0,y,.326,.521,.172,.047,'#2e3033','polymer')
     B(0,y+.038,.352,.224,.019,.015,'#16171c')
    }
    B(0,.768,.063,.545,.082,.428,'#252628','polymer')
    B(0,.798,.28,.492,.052,.033,'#111214')
    pad17(0,.828,-.048,.603,.421,.036,'#48494b','polymer')
    thin17(.018,.876,-.065,.473,.075,.267,ink,'polymer')
    pad17(.048,.921,-.124,.291,.181,.008,'#d7d7d2','paint',-4,9)
    pad17(.047,.945,-.065,.308,.193,.018,'#202224','polymer',0,6)
    B(-.129,.836,.24,.142,.055,.027,'#25272f','polymer',0,-19)
    B(-.129,.839,.259,.094,.033,.005,'#7ea4bd','enamel',0,-19)
   })
   whiteShelf17()
  }
  function whiteShelf17(){
   // The blank return wall is lined with off-white double doors. Keep the
   // walkway between the door pulls and the chair backs free.
   for(let j=0;j<8;j++){
    const x=1.668+j*.962
    B(x,.059,5.686,.939,.112,.301,'#868681')
    B(x,.991,5.688,.958,1.784,.369,dry,'enamel')
    for(let s of [-1,1]){
     thin17(x+.238*s,.986,5.486,.472,1.743,.027,'#e7e7df','enamel')
     B(x+.041*s,.962,5.463,.016,.162,.016,'#959695','metal')
     for(let y of [.895,1.031])B(x+.041*s,y,5.479,.016,.011,.028,tin,'metal')
    }
    floorAO(x,5.64,1.468,.654,.511)
    blockAt(x,5.687,.966,.417)
   }
   // Window end. Open shelf, taped cartons, loose clothing and another screen.
   subframe(12.369,0,3.636,90,()=>{
    const white='#f2f1eb'
    for(let [k,y] of [[0,.062],[1,.636],[2,1.198]])B(0,y,0,2.051,.044,.483,white,'enamel')
    for(let u of [-1.004,0,1.004])B(u,.606,-.013,.041,1.173,.453,white,'enamel')
    B(0,.633,-.237,2.041,1.069,.024,'#bec2bf')
    for(let j=0;j<3;j++)subframe(-.617+.61*j,0,.126+(j%2)*.179,-5+9*j,()=>{
     const y=j===0?.088:.003,w=.542,h=.428-j*.023
     thin17(0,y+h*.5,.093,w,h,.411,['#ab9066','#baa077','#a68256'][j])
     B(0,y+h,.09,w*.978,.006,.388,'#c4a577')
     for(let d of [-1,1])B(.107*d,y+h+.001,.087,.129,.003,.416,'#b99b68','paint',0,0,d*1.5)
     B(0,y+h+.005,.086,.064,.003,.411,'#d4be96','enamel')
     B(0,y+h-.056,.299,.064,.113,.002,'#c9af82')
     if(j!==1)memo17(assetUV,-.131,y+.159,.301,.194,.081)
     floorAO(0,0,.766,.951,.715)
    })
    for(let i=0;i<6;i++){
     let x=-.691+.082*i,y=.716+.016*(i%3)
     O(x,y,.015,.201,.095,.147,['#60646b','#2d2f34','#303338','#4b494b','#d28f37','#efa426'][i],'mesh',18*sin(i),17*cos(i))
    }
    wire([[-.298,.838,.133],[-.412,.93,.081],[-.628,.863,.183],[-.713,.763,.228],[-.709,.682,.318]],.051,'#35393c','mesh',14)
    for(let u of [.264,.564,.777])pile(u,.667,.018,Math.round(u*10))
    subframe(0,1.221,0,0,()=>{
     monitor17(-.675,.033,-4,{w:.532,y:.34,base:1,brand:'',leads:false})
     pad17(-.11,.015,.139,.227,.036,.025,'#384da9','polymer',-13)
     put('flex17',.414,.1,.01,.514,.309,.318,'#533630','cloth',11,0,-7)
     wire([[.242,.096,.17],[.282,.256,.044],[.459,.282,.006],[.593,.093,.156],[.473,.046,.207],[.262,.014,.212]],.024,'#242428','mesh',19)
     lead17([[-.05,.031,.106],[-.073,.008,.275],[-.063,-.107,.261],[-.041,-.197,.269]],ink,.0032,12)
    })
    floorAO(0,0,2.855,1.214,.731)
   })
   blockAt(12.195,3.622,1.002,2.056)
   // Loose belongings on the cabinet top replace the simple coloured pile.
   subframe(0,Hcab,0,0,()=>{
    for(let j=0;j<3;j++)bottle(7.848+.208*j,.003,-.174,j===1?'#cc4d40':'#98b39e')
    slab17(9.104,.061,-.05,.383,.203,.112,'#52433e','cloth',2,-85)
    slab17(9.101,.121,-.079,.352,.198,.048,'#6a5750','mesh',1,-83)
    for(let s of [-1,1])wire([[9.095+s*.123,.096,-.025],[9.103+s*.167,.035,.048],[9.105+.147*s,-.164,.081],[9.098+.143*s,-.257,.064]],.009,'#423833','cloth',10)
    B(10.402,.209,-.015,.14,.413,.154,'#744031','oak')
    C(10.402,.426,-.008,.073,.04,'#826149','enamel')
    bunch(10.671,.006,-.18,.821,1)
   })
   for(let [x,c] of [[10.419,'#c4d585'],[11.14,'#afae91'],[11.409,'#f5eddb']])B(x,.916,-.091,.12,.2,.181,c,'paint',2,0,5)
  }


  function fridgeBench17(){
   const front=(x,build)=>subframe(x,.75,2.613,0,build)
   const rear=(x,build)=>subframe(x,.75,2.613,180,build)
   // White keyboard, then a dark desk mat and a soft bag.
   front(3.084,()=>{
    monitor17(-.069,.237,-9,{w:.59,y:.383,base:2,brand:'AOC'})
    keys17(-.035,.533,3,true,false,true);mouse17(.22,.509,13)
    lead17([[-.04,.019,.469],[-.05,.012,.373],[-.001,.008,.252],[.116,.01,.177],[.221,.015,.064]])
    bottle(-.514,.001,.213,'#95adc9')
   })
   front(4.478,()=>{
    monitor17(.039,.218,6,{w:.668,y:.399,base:1,brand:'DELL'})
    pad17(.073,.0029,.461,.841,.42,.005,'#343446','cloth',2)
    deskAO(0,.45,.976,.49,.318)
    keys17(-.067,.49,-3,false,false,true,.005)
    mouse17(.218,.472,3,ink,grey,.006)
    bunch(-.499,.003,.171,.647,2)
   })
   // Wide two-page display and a tilted, closed notebook to the left.
   front(5.994,()=>{
    monitor17(0,.228,-2,{w:.724,h:.412,y:.412,brand:'AOC',mode:1})
    keys17(-.003,.454,-3,false,true)
    mouse17(.363,.524,6,'#27282e','#2663a7')
    laptop17(-.525,.336,-17,.128,true)
    lead17([[-.021,.016,.415],[-.052,.019,.347],[-.019,.019,.303],[-.076,.032,.204],[-.312,.011,.206],[-.411,.019,.236]])
    lead17([[-.179,.201,.172],[-.194,.054,.176],[-.119,.029,.309],[-.201,.016,.354],[-.262,.012,.239],[-.145,.012,.106],[-.179,.014,.027]],ink,.0031,22)
    lead17([[.353,.02,.473],[.322,.007,.378],[.372,.022,.274],[.306,.014,.235],[.127,.031,.241],[.046,.026,.118]])
   })
   front(7.36,()=>{
    monitor17(.039,.263,2,{w:.712,y:.323,u:.098,brand:'AOC',base:1})
    keys17(-.029,.482,0,false,false,true)
    slab17(.489,.0022,.516,.254,.268,.004,'#1e1e24','cloth',0,-90)
    deskAO(.49,.527,.323,.36,.401)
    mouse17(.49,.491,8,ivory,grey,.005)
    laptop17(.558,.231,7,.097,false)
    lead17([[.481,.023,.443],[.442,.011,.397],[.576,.009,.368],[.623,.009,.435],[.689,.012,.405],[.668,.02,.317],[.731,.011,.193]],ink,.0022,23)
    lead17([[.013,.121,.176],[.16,.014,.118],[.403,.009,.091],[.483,.021,.017],[.754,.009,.141]])
   })
   // The next screen is angled back into its own workstation. The person at the
   // adjacent desk sees its vented back and the label on its right-hand side.
   front(8.771,()=>{
    monitor17(-.274,.345,-71,{w:.608,y:.332,brand:'MSI',base:1,mode:0})
    keys17(.098,.508,-7,false,false,true)
    mouse17(.409,.501,-15,'#35383c','#27292c')
    pile(.462,.001,.196,2)
    bunch(-.532,.001,.08,.656,2)
   })
   front(10.076,()=>{
    monitor17(-.188,.193,6,{w:.61,y:.403,base:2,brand:'PHILIPS'})
    monitor17(.257,.25,51,{w:.27,h:.464,y:.371,base:1,brand:'AOC',mode:1})
    pad17(-.048,.003,.511,.639,.286,.005,'#26242c','cloth')
    keys17(-.146,.534,1,true,false,true,.005)
    mouse17(.129,.511,-2,ice,'#929698',.006)
    pile(.475,.002,.416,3)
   })
   for(let [j,x] of [3.097,4.496,5.895,7.293,8.692,10.091].entries()){
    rear(x,()=>{
     monitor17([.144,-.091,.067,-.095,-.03,.167][j],.162,[7,-8,2,-9,3,-8][j],{w:[.63,.604,.652,.715,.596,.672][j],y:[.384,.412,.392,.419,.385,.421][j],brand:['DELL','AOC','AOC','MSI','AOC','DELL'][j],base:j%3,mode:j===1?1:0})
     keys17(.041,.505,2*j-6,j%5===0,false,true)
     mouse17(.338,.513,2-j*4,j%2?ice:shell17,grey)
     if(j%2===0)cup(-.5,.002,.43,ivory)
     if(j===5||j===3)pile(-.49,.001,.214,j)
     if(j===2)bottle(.471,0,.225)
     if(j===4)bunch(.518,0,.196,.761)
    })
    for(let s of [-1,1]){
     const dx=(.474+.029*(j%3))*s*(j===2?-1:1),v=2.613+s*.29
     if((j+s+3)%3===0){
      B(x+dx,.315,v,.311,.528,.457,'#b7b9b8','enamel')
      for(let k=0;k<3;k++){
       B(x+dx,.143+.171*k,v+.24*s,.306,.163,.025,'#d5d3cf','enamel')
       B(x+dx,.187+.171*k,v+.253*s,.081,.014,.011,'#313235')
      }
     }else {
      thin17(x+dx,.287,v,.201,.506,.42,'#23262b','polymer')
      B(x+dx,.274,v+.213*s,.182,.445,.011,'#303338','fluted')
      for(let n of [0,1])B(x+dx,.439+.032*n,v+.221*s,.141,.017,.009,plastic17)
      B(x+dx+.066,.392,v+.222*s,.006,.006,.006,'#5d97af',j===2?'lit':'enamel')
     }
     floorAO(x+dx,v,.41,.624,.62)
    }
   }
   detailBench17()
   labSeats17()
  }

  // West wall, photographed over the silver fridge, low sideboard and pin board.
  subframe(0,0,0,-90,()=>{
   // Local +Z points into the lab. X now runs towards the back.
   B(-3.272,.933,.296,.685,1.866,.588,'#a39b8e','enamel')
   for(let [y,m] of [[1.442,.843],[.806,.386],[.306,.579]]){
    B(-3.272,y,.607,.679,m,.047,'#9e9686','enamel')
    B(-3.272,y-.503*m,.598,.642,.013,.049,'#363738')
   }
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
   B(cx,.726,z,span,.048,1.389,row===0?'#faf9ef':'#e2e0d8',row===0?'workSurface':'enamel')
   B(cx,.411,z,.088,.683,1.238,grey)
   B(cx,row===0?.915:.928,z,span-.013,row===0?.341:.367,.036,row===0?'#858785':'#a7a8a6','cloth')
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
    if(row===0){
     if(i===0){
      fridgeBench17()
      // Preserve the chair locations in the other rows.
      for(let j=0;j<42;j++)rng()
     }
     continue
    }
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
  cabinetEnds17()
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
 // Two unrolled, hand-held views down the same bench. Normal walking uses the standard eye height.
 const labViews17=[
  [6.001,4.0966,-137.593,-1.462,1.625,.71505,'冰箱方向全景'],
  [.917,3.5043,-50.8275,-.303,1.625,.71505,'入口方向全景'],
  [6.945,3.754,-33.74,-30.88,1.578,.836,'面向窗边'],
  [6.826,3.875,-155.15,-25.07,1.648,.783,'面向冰箱']
 ]
 function showLab(which=1){
  clearKeys()
  shotLab=which
  const [x,z,a,p]=labViews17[which]
  player={x:labX+x,z:labZ+z,level:labY,yaw:a,pitch:p}
  focusLab=1;dirty=true
 }
 function leaveLab(){
  clearKeys();dropLens()
  player={x:11.966,z:-7.426,level:labY,yaw:1.281,pitch:.939}
  dirty=true
 }
 function labFov17(r){
   if(inLab())return focusLab?clamp(2*Math.atan(labViews17[shotLab][5]/r)/D,shotLab>=2?(shotLab===2?66.3:62.5):39.05,98):clamp(2*Math.atan(1.054/r)/D,58.592,96)
   return r<.89?92:r<1.52?77.17:67.412
 }
 function reportLab(){
  const inside=inLab(),near=nearLabDoor(),floor=onFourth()
  let what=inside?'i'+(focusLab?shotLab:''):near?'n':floor?'f':'a'
  if(labText===what)return
  labText=what
  document.body.classList.toggle('deskLens17',inside&&!!focusLab&&shotLab>=2)
  el('labBtn17').textContent=inside?'回廊':'E4006'
  el('labBtn17').title=inside?'返回四楼门外':'直达四楼 E4006 实验室'
  el('field17').title=inside?'切换四处实验室机位':'切换三处中庭实拍机位'
  const mob=touch()
  if(inside){
   el('status').querySelector('strong').textContent=mob?'拖动环顾 · 箭头行走':'WASD 行走　V 换机位　E 回到门外'
   el('lookHint').textContent=focusLab?labViews17[shotLab][6]+'　'+((shotLab+3)%4+1)+' / 4'+(!mob&&shotLab>=2?'　H 隐藏界面':''):mob?'点「照片机位」换角度':'朝深红色门走可返回四楼回廊'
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
   if(inLab())return showLab((shotLab+1)%labViews17.length)
   clearKeys();dropLens()
   const [x,z,l,yaw,pitch]=[[-1.961,16.043,0,-56.124,-1.8],[-2.868,14.791,0,-130.779,-1.74],[-10.506,-6.533,3,5.94,-25.62]][fieldPhoto]
   fieldPhoto=(fieldPhoto+1)%3
   player={x,z,level:l*tall,yaw,pitch};dirty=true
 }


 const paint=new T.CanvasTexture(pads)
 paint.colorSpace=T.SRGBColorSpace;paint.anisotropy=6
 const shadeRT=new T.WebGLRenderTarget(4,4,{generateMipmaps:true,minFilter:T.LinearMipmapLinearFilter,type:float17?T.HalfFloatType:T.UnsignedByteType})
 const maps={deskMap17:{value:deskAtlas17},material17:{value:album17},detail17:{value:patinaMap},roomLetters:{value:paint},paneReflection:{value:null},
  marble17:{value:new T.Vector4(...photoRects17.marble17)},veins17:{value:new T.Vector4(...photoRects17.veins17)},
  dims17:{value:new T.Vector2()},floorMirror:{value:0},mirrored:{value:0},night:finishNight}
 const solids=new T.ShaderMaterial({uniforms:maps,vertexShader:"attribute float style;\nattribute vec4 uvRect;\nvarying vec3 point;\nvarying vec3 normal0;\nvarying vec3 pigment;\nvarying float finish;\nvarying vec2 st;\nvoid main(){\n vec4 q=instanceMatrix*vec4(position,1.);\n point=q.xyz;\n vec3 a=instanceMatrix[0].xyz,b=instanceMatrix[1].xyz,c=instanceMatrix[2].xyz;\n normal0=normalize(a*(normal.x/dot(a,a))+b*(normal.y/dot(b,b))+c*(normal.z/dot(c,c)));\n pigment=instanceColor;\n finish=style;\n st=uvRect.xy+uv*uvRect.zw;\n gl_Position=projectionMatrix*modelViewMatrix*q;\n}\n",fragmentShader:"uniform sampler2D material17;\nuniform sampler2D detail17;\nuniform sampler2D roomLetters;\nuniform sampler2D deskMap17;\nuniform sampler2D paneReflection;\nuniform vec4 marble17;\nuniform vec4 veins17;\nuniform vec2 dims17;\nuniform float floorMirror,mirrored,night;\nvarying vec3 point,normal0,pigment;\nvarying float finish;\nvarying vec2 st;\nfloat salt(vec2 a){\n vec3 p=fract(a.xyx*.1031);p+=dot(p,p.yzx+33.33);return fract((p.x+p.y)*p.z);\n}\nfloat sq(float a){return a*a;}\nfloat band(float w,float d,float aa){return 1.-smoothstep(w-aa,w+aa,d);}\nfloat ramp(float a,float b,float d){return smoothstep(a,b,d);}\nfloat lineJoin(vec2 q,float t){\n vec2 pd=abs(fract(q+.5)-.5);\n vec2 aa=max(vec2(.0002),fwidth(q)*.55);\n vec2 m=(1.-smoothstep(vec2(t)-aa,vec2(t)+aa,pd))*min(vec2(1.),vec2(t*1.75)/aa);\n return max(m.x,m.y);\n}\nfloat vein(vec2 uv,vec4 r){\n vec3 t=textureLod(material17,r.xy+(abs(fract(uv*.5)*2.-1.)-vec2(0.,1.))*r.zw,.762).rgb;\n return dot(t,vec3(.27,.57,.16));\n}\nvec3 trimFloor(vec3 p,vec2 pos,vec3 ink,float aa){\n float x=abs(pos.x),z=pos.y;\n float stripe=max(band(.121,abs(x-4.43),aa),band(.118,abs(z-10.32),aa));\n // Marble circles around the two round column bases.\n float radius=length(vec2(x-4.43,z-10.32));\n stripe=max(stripe,band(.84,radius,aa));\n float axis=abs(x-7.72);\n float crossMarks=max(band(.076,abs(axis-.195),aa),band(.079,abs(abs(z+1.74)-.207),aa));\n float landing=band(.078,abs(abs(z-3.65)-.229),aa);\n float near=band(.079,abs(abs(z-12.83)-.204),aa);\n float entrance=band(.089,abs(abs(z-15.17)-.22),aa);\n stripe=max(stripe,max(crossMarks,max(entrance,near)));\n float frame=max(band(.071,abs(x-11.48),aa),band(.105,abs(x-13.85),aa));\n stripe=max(stripe,frame);\n if(x>10.22&&z>3.18&&z<10.67){\n   float lane=abs(fract((z-.248)/1.517+.5)-.5)*1.517;\n   stripe=max(stripe,max(band(.087,lane,aa),landing));\n }\n if(pos.y< -5.8){\n   stripe=max(stripe,band(.133,abs(z+6.22),aa));\n   stripe=max(stripe,band(.11,abs(z+15.73),aa));\n   if(point.y>7.9)stripe=max(stripe,max(band(.086,abs(abs(pos.x+3.16)-.222),aa),band(.127,abs(x-1.636),aa)));\n }\n return mix(p,ink,stripe);\n}\nvoid main(){\n vec3 p=point,n=normalize(normal0);\n if(mirrored>.5 && p.y<floorMirror+.008)discard;\n int tag=int(finish+.5);\n vec3 color=pigment;\n vec3 v=normalize(cameraPosition-p);\n float face=clamp(dot(v,n),0.,1.);\n float x=abs(p.x), z=p.z;\n float level=floor((p.y+.024)/4.2);\n float ht=p.y-4.2*level;\n float edge=1.-smoothstep(.0,.5,ht);\n float nearSide=smoothstep(7.2,11.7,x);\n float ground=1.-smoothstep(4.1,4.23,p.y);\n float lobby=smoothstep(2.4,9.17,z);\n float high=1.-ground;\n float atrium=(1.-smoothstep(7.72,10.54,x))*(1.-smoothstep(2.1,6.,z));\n float ceiling=1.-smoothstep(.0,.63,abs(ht-3.853));\n float ambient=1.-.174*edge-.12*ceiling;\n float bounce=.50+.33*(.5+.5*n.y)+.07*n.z+.027*n.x;\n vec3 light=vec3(1.149,1.003,.856)*(.976-.247*night);\n light+=vec3(.042,.058,.081)*(1.-night);\n light+=vec3(.059,.062,.063)*high;\n float portal=exp(-sq((z-12.25)*.514))*smoothstep(6.,10.,x);\n float cold=max(portal,exp(-sq((z-1.74)*.52))*nearSide);\n float outstrip=nearSide*(.318+.48*high);\n float skylight=atrium*(.16+.47*(1.-night))*(.24+.72*ramp(3.,16.51,p.y));\n light+=vec3(.72,.903,1.136)*cold*(.873-.109*night);\n light+=vec3(.69,.877,1.)*(skylight+outstrip*.79);\n light+=vec3(.441,.514,.634)*(1.-night)*exp(-sq((z-17.21)*.34));\n light*=bounce*ambient*(.942-.373*high);\n float underGrille=(1.-smoothstep(4.75,9.315,x))*lobby*ground;\n light*=1.-.141*underGrille;\n light*=1.-.142*smoothstep(.68,2.624,ht)*(1.-nearSide);\n // Separate sources along the lift sash and the recessed wall washers.\n float bay=1.-smoothstep(.0,2.26,abs(x-12.64));\n float washer=exp(-sq((ht-2.894)*1.22)-sq((fract((z-.4)/2.13+.5)-.5)*3.23));\n light+=vec3(1.08,1.017,.845)*(bay*.729*washer);\n light+=vec3(1.06,1.,.945)*.336*washer*nearSide;\n vec2 uv=abs(n.x)>abs(n.z)?vec2(p.z,p.y):p.xy;\n if(abs(n.y)>.62)uv=p.xz;\n if(tag==1){\n  float joint=lineJoin(uv/vec2(1.24,.78),.0018);\n  float mottled=vein(uv*vec2(.312,.656)+vec2(.104,.273),marble17);\n  float marbling=vein(vec2(uv.x*.43+uv.y*.18,uv.y*.86-uv.x*.29),veins17);\n  float luma=clamp(.978+.49*(mottled-.48)+.323*(marbling-.45),.739,1.195);\n  color*=luma*(1.-joint*.263)*(.997-.157*high);\n }\n if(tag==2){\n  float brushed=texture2D(detail17,uv*vec2(.61,3.77)).g;\n  color*=.86+.219*brushed+.023*sin(uv.y*310.);\n }\n if(tag==3){\n  float grain=texture2D(detail17,uv*vec2(3.041,.158)).r;\n  float fibre=.063*sin(uv.x*182.+grain*8.34+.46*sin(uv.y*4.66));\n  color*=.793+.398*grain+fibre;\n }\n if(tag==6)color*=.921+.149*texture2D(detail17,uv*3.51).r;\n if(tag==7){color*=texture2D(material17,st).rgb;light=mix(light,vec3(1.),.42);}\n if(tag==8){\n  vec4 a=texture2D(roomLetters,st);if(a.a<.306)discard;\n  color=a.rgb*pigment;light=mix(light,vec3(1.),.645);\n }\n if(tag==9){\n   float obs=pow(1.-face,3.);\n   color*=vec3(.807,.892,1.139);\n   color+=vec3(.117,.13,.149)*obs;\n }\n vec3 lit=color*light;\n if(tag==1||tag==2||tag==3||tag==9){\n  vec3 r=reflect(-v,n);\n  vec3 rj=abs(r);\n  float strip=pow(max(.0,1.-abs(r.y-.08)),12.);\n  float gleam=pow(max(.0,1.-abs(r.x*.28+r.z*.129-.07)),12.);\n  float rim=pow(1.-face,2.9);\n  float spec=(.16+.84*gleam)*strip;\n  vec3 gloss=vec3(.89,.932,1.)*(.02*spec+.175*rim*(.341+spec));\n  if(tag==2||tag==9)gloss+=vec3(.58,.75,.91)*(.22*(.079+spec)+.271*rim);\n  if(tag==2)gloss+=vec3(.073,.067,.061)*(.46+.45*cos((r.z+r.x)*25.361));\n  if(tag==3)gloss*=.615;\n  lit+=gloss;\n if(tag==1)lit+=.103*pow(max(0.,1.-abs(r.y-.247)),68.)*pow(max(.0,1.-abs(sin(11.3*r.x))),11.)*vec3(1.001,.926,.813);\n }\n if(tag==4){\n  lit=pigment*vec3(4.25,4.19,4.09);\n }else if(tag==10){\n  lit=pigment*(1.26-.397*night);\n }else if(tag==11){\n  lit=pigment*vec3(2.164,2.421,2.726)*(1.-.951*night);\n }else if(tag==12){\n   vec2 pos=p.xy*vec2(1.033,.97);\n   float grain=texture2D(detail17,pos*.45).r;\n   lit=pigment*(.826+.21*grain+.16*face+.079*sin(p.x*.746))*(1.0-.127*lineJoin(pos,.003));\n  }else if(tag==5){\n  vec2 uv=p.xz;\n  vec2 tile=uv/.8;\n  float flow=texture2D(detail17,uv*.312).g;\n  float pat=vein(tile*vec2(.135,.433),veins17);\n  vec3 body=color*(.938+.044*flow+.053*salt(floor(tile))+.062*(pat-.452));\n  vec3 ink=vec3(.059,.033,.026)*(1.+.426*(flow-.47)+1.164*(pat-.42));\n  float aa=max(max(fwidth(uv.x),fwidth(uv.y))*.43,.0006);\n  if(ground>.5||x>7.41||z> -6.5)body=trimFloor(body,uv,ink,aa);\n  else{\n   float f=max(band(.091,abs(abs(p.x+2.81)-.205),aa),band(.104,abs(z+11.214),aa));\n   f=max(f,band(.15,abs(z+6.85),aa));f=max(f,band(.076,abs(x-4.1),aa));\n   body=mix(body,ink,f);\n  }\n  float join=lineJoin(tile,.0035);\n  float edgeAO=1.-.33*(1.-smoothstep(.0,.28,abs(x-10.17)))*.6;\n  float pillarAO=smoothstep(.619,1.278,length(vec2(x-4.43,z-10.32)));\n  edgeAO*=mix(.57,1.,pillarAO)*(.793+.207*smoothstep(.0,.617,abs(z+6.4)));\n  lit=body*light*edgeAO;\n  lit*=.964+.034*cos(1.392*p.x)*cos(.652*p.z);\n  float fr=pow(1.-face,3.47);\n  if(mirrored<.5&&abs(p.y-floorMirror)<.018){\n    vec2 screen=gl_FragCoord.xy/dims17;\n    vec2 w=(texture2D(detail17,uv*.33).rg-.5)*.0034;\n    w+=.00065*(vec2(salt(floor(tile)),salt(15.+floor(tile)))-.5);\n    vec3 reflectance=textureLod(paneReflection,screen+w,1.147+fr*.746).rgb;\n    reflectance+=.171*textureLod(paneReflection,screen+w,2.07).rgb;\n    float strength=mix(.104,.49,fr);\n    lit=mix(lit,reflectance,strength);\n  }\n  lit*=1.-.376*join;\n }\n  // Cold, linear uplighting, a muted reflection on the resilient floor, and spill\n // from the windows. All lights react to the existing manual sky control.\n if(p.x>15.314 && p.y>12.541){\n  vec3 q=p-vec3(15.352,12.6,-4.776);\n  float py=clamp(q.y,.0,4.14);\n  float ux=abs(fract((q.x-1.05)*.348+.5)-.5)*2.87;\n  float uz=abs(fract((q.z-4.713)/3.291+.5)-.5)*3.291;\n  float dy=3.95-py;\n  float pool=1./(1.+2.57*(ux*ux+sq(max(.0,uz-.56))+.65*dy*dy));\n  float roomOccl=1.-.193*(1.-smoothstep(.0,.417,py));\n  roomOccl*=.89+.11*smoothstep(.0,.426,min(min(q.x,13.348-q.x),min(5.887-q.z,q.z+13.51)));\n  float df=clamp(.54+.292*n.y+.063*n.x+.028*n.z,.172,1.);\n  float lambert=(.837+.138*py+.077*cos(q.z*1.48))*(.612+.388*df);\n  float wd=exp(-sq(.248*(q.x-13.6)))*(1.-night);\n  vec3 labL=vec3(1.028,1.013,1.)*(lambert*(.667-.217*night)+.57*pool)*roomOccl;\n  labL+=wd*vec3(.315,.373,.459)*(.79-.51*n.x);\n  labL+=vec3(.201,.192,.181)*exp(-sq(q.x*.866)-sq((q.z+2.64)*.544));\n  // Diffuse ceiling fill over the first aisle, with neutral light from the window.\n  float bench=1.-smoothstep(2.91,5.38,abs(q.z-2.887));\n  labL+=bench*(.177+.183*max(0.,n.y))*(.91-.416*night)*vec3(.978,1.,1.056);\n  float dotL=smoothstep(.04,.691,py);\n  if(tag==7||tag==8)labL=mix(labL,vec3(.937),tag==7?.374:.945);\n  vec3 detail=texture2D(detail17,uv*vec2(.931,1.637)).rgb;\n  vec3 refl=reflect(-v,n);\n  float r=sqrt(max(.0001,1.-face));\n  float gl=pow(max(0.,1.-abs(refl.z*.197+refl.x*.39-.058)),17.);\n  float lightbar=pow(max(.0,1.-abs(refl.y-.424)),3.)*(.173+.827*gl);\n  float dust=detail.y-.46;\n  if(tag!=4&&tag!=12){\n   lit=color*labL*(.983+.035*dust);\n   if(tag==2||tag==9||tag==21)lit+=vec3(.8,.94,1.)*((.009+.057*lightbar)*(.723+.37*r)+.048*pow(1.-face,3.))*(tag==21?.426:1.);\n   if(tag==13){\n    float ao=1.;\n    for(int i=0;i<4;i++){\n     float off=float(i)*4.405;\n     vec2 a=abs(vec2(q.x-6.595,q.z-2.613+off))-vec2(4.23,.657);\n     float seat=length(max(a,vec2(.0)));\n     ao*=.511+.489*smoothstep(.0,.917,seat);\n     if(i!=3){\n      vec2 b=abs(vec2(q.x-7.276,q.z+.181+off))-vec2(4.937,.176);\n      ao*=.56+.44*smoothstep(.0,.28,length(max(b,vec2(.0))));\n     }\n    }\n    if(q.z>.001)ao*=texture2D(deskMap17,vec2(110.*q.x,372.+110.*q.z)/2048.).r;\n    lit*=mix(vec3(1.),vec3(.977,1.105,.932),bench)*ao*(1.+dust*.078)*(.982+.018*smoothstep(.0,.036,abs(fract(q.z*.5+.5)-.5)));\n    if(mirrored<.5 && abs(p.y-floorMirror)<.02){\n      vec2 w=gl_FragCoord.xy/dims17;\n      vec3 bounce17=textureLod(paneReflection,w,2.833).rgb;\n      lit=mix(lit,bounce17,.042+.118*pow(1.-face,3.1));\n    }\n   }\n   if(tag==14){\n    vec3 tex=st.x>0.?texture2D(material17,st).rgb:vec3(.92);\n    float hv=texture2D(detail17,uv*vec2(2.24,5.839)).r-.41;\n    float weave=(.16*sin(uv.x*321.+uv.y*159.)+.16*cos(uv.y*331.))*clamp(1.-length(v)*.1,.15,1.);\n    lit=color*(labL*.83+.108)*tex*(.974+.61*hv+.117*weave);\n    lit+=vec3(.38,.392,.41)*(.092+.549*pool+.316*lightbar+.147*hv);\n   }\n   if(tag==15){\n    vec3 look=normalize(p-cameraPosition);\n    vec2 at=p.zy+look.zy*(38./max(.18,look.x));\n    vec2 pane=at/vec2(2.92,3.816);\n    vec2 edge=abs(fract(pane)-.5);\n    float front=(1.-smoothstep(.265,.29,edge.x))*(1.-smoothstep(.272,.29,edge.y));\n    float top=smoothstep(25.,25.31,at.y);\n    float h=salt(floor(pane));\n    vec3 farWall=mix(vec3(.396,.384,.351),vec3(.14,.21,.29)*(.77+.34*h),front);\n    vec3 dayLab=mix(farWall,vec3(.51,.69,.83),top);\n    dayLab=mix(dayLab,vec3(1.47,1.37,1.32),.898*smoothstep(-1.02,.382,q.z));\n    vec3 lateLab=vec3(.012,.013,.019)+vec3(.512,.422,.334)*front*step(.91,h)*(1.-top);\n    lit=mix(dayLab,lateLab,night)+vec3(.052,.057,.065)*(.22+gl*.227+r*r*.331);\n    lit+=vec3(.133,.121,.118)*(1.-smoothstep(.026,.039,abs(refl.y-.284)))*gl;\n   }\n   if(tag==16){\n    lit=vec3(.875,.648,.531)*(.839+.128*st.x+.087*dot(n,v));\n    lit+=.084*vec3(.62,.75,.81)*cos(q.x*9.);\n   }\n   if(tag==17){\n    lit*=st.x>0.?texture2D(material17,st).rgb*1.486:vec3(.763+.073*dust);\n   }\n   if(tag==18){\n    float thread=sin(uv.x*765.)*cos(uv.y*844.);\n    lit=pigment*(.9+.16*thread+.17*dust)*labL+vec3(.004,.005,.006)*r;\n   }\n   if(tag==19){\n    lit=lit*(.766+.237*sin(uv.x*19.77))+.086*r+.24*pow(lightbar,.74)+.082*pow(.5+.5*refl.x,12.);\n   }\n   if(tag==20)lit+=color*vec3(.043,.091,.021)*.827;\n   if(tag==22||tag==23){\n    vec3 base=texture2D(deskMap17,st).rgb;\n    vec3 printed=base*base*mix(vec3(.617),vec3(1.),base);\n    lit=printed*color*(tag==22?vec3(1.065,.88,.975):labL);\n    if(tag==22)lit+=.025*(1.+r)+.064*pow(1.-face,2.);\n   }\n   if(tag==24){\n    vec2 xy=(q.xz*240.-vec2(559.,453.))/2048.;\n    float contact=texture2D(deskMap17,xy).r;\n    float part=.55+.45*smoothstep(.0,.13,abs(q.z-2.613));\n    if(n.y>.8)lit*=part*contact*(1.059+.032*lightbar+.043*dust);\n    else lit*=.92;\n   }\n   if(tag==25){\n    vec2 knit=st*vec2(97.,231.);\n    vec2 aa=fwidth(knit);\n    float rib=sin(6.283*knit.x)*(1.-smoothstep(.244,.715,aa.x));\n    float crossbar=cos(6.283*knit.y)*(1.-smoothstep(.212,.659,aa.y));\n    lit=labL*color*(1.+.33*rib+.164*crossbar+.202*dust)+vec3(.028,.03,.036)*r*r;\n   }\n   if(tag==26){\n    float b=clamp(.29+st.y*.46+.32*(refl.x*.5+.5),0.,1.);\n    float reflection=pow(max(.0,refl.x),6.)*(1.-night);\n    lit=color*(.83+.12*dust+.19*face)+vec3(.011,.013,.017)*b;\n    lit+=vec3(.06,.072,.098)*(.327*r*r+reflection*.277)*b;\n   }\n   if(tag==27){\n    float wave=sin(1398.*q.y)*(1.-smoothstep(.001,.0041,fwidth(q.y)));\n    lit*=1.+.178*wave+.044*dust;\n    lit+=vec3(.011,.012,.015)*(.27+.68*r);\n   }\n   if(tag==28)lit+=vec3(.027,.03,.037)*(.116+.348*lightbar+.729*r*r+.053*dust);\n   if(tag!=22&&tag!=23&&tag!=24&&tag!=13&&tag!=15&&tag!=8&&bench>.01){\n    float shade=1.-.195*bench*(1.-smoothstep(.0,.051,abs(py-.75)));\n    float spill=exp(-sq((q.x-5.98)*3.8)-sq((q.z-2.97)*3.)-sq((py-1.1)*3.62));\n    lit=lit*shade+vec3(.044,.027,.036)*spill*(.333+.71*max(.0,-n.z));\n   }\n  }\n }\n\n\n gl_FragColor=vec4(max(vec3(.0),lit),1.);\n}\n"})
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
   const eye=(focusLab&&inLab()?labViews17[shotLab][4]:1.625)+player.level,yaw=player.yaw*D,tilt=player.pitch*D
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
  document.body.classList.remove('deskLens17')
  root.traverse(m=>{if(m.isInstancedMesh)m.dispose()})
  Object.values(shapes).forEach(g=>g.dispose())
  deskAtlas17?.dispose();pane17.material.dispose();pane17.geometry.dispose();paint.dispose();solids.dispose();board.dispose();post.dispose();shadeRT.dispose()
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


function sportHall17(info){
 // Local +x points along the long dimension of the wing beside 月湖.
 // One module is 8.2 metres. A, B and the two ends of the concourse
 // have a common floor and common elevation datum.
 const sc=new T.Scene(),root=new T.Group()
 sc.add(root)
 const bay=8.2,L=4.72,U=L*2,soffit=13.82
 const day=finishNight
 const white='#f9f8f2',plaster='#eae9e4',liner='#bebdb9',cool='#dddedb',ink='#242733',dark='#2e3235',ash='#777779'
 const bright='#f7fbff',wood='#ba8554',horn='#986335',birch='#dab889',iron='#636365',nickel='#b7bbbe',steel='#888b8d',green='#14c299'
 let seed=7117
 const rand=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296)
  const wetPlane={value:0},reflected={value:null},duringMirror={value:0},viewport={value:new T.Vector2()},sunRay={value:new V(.41,.62,-.38)}
 const skin=new T.MeshLambertMaterial({side:T.DoubleSide})
 skin.customProgramCacheKey=()=> 'gym-in-17.3'
 skin.onBeforeCompile=s=>{
  Object.assign(s.uniforms,{nearPlane17:wetPlane,ref17:reflected,mirrored17:duringMirror,panel17:viewport,illum17:sunRay,gNight17:day,grain17:{value:stoneMap16},mark17:{value:patinaMap},shadowPlan17:{value:nearShade}})
  s.vertexShader='attribute float species; varying float typ; varying vec3 piece,normalA; varying vec2 localUV;\n'+s.vertexShader.replace('#include <project_vertex>',`
    mat3 m=mat3(instanceMatrix);
    vec3 dv=vec3(dot(m[0],m[0]),dot(m[1],m[1]),dot(m[2],m[2]));
    piece=(instanceMatrix*vec4(transformed,1.)).xyz;
    normalA=normalize(m*(normal/max(vec3(.000001),dv)));
    typ=species;
    localUV=uv;
    #include <project_vertex>`)
  s.fragmentShader=`
   varying float typ;
varying vec3 normalA,piece;
varying vec2 localUV;
uniform float nearPlane17,mirrored17,gNight17;
uniform vec3 illum17;
uniform sampler2D grain17,mark17,ref17,shadowPlan17;
uniform vec2 panel17;
float rhythm17(float d,float width){
 float q=abs(fract(d+.5)-.5);
 float aa=max(0.0001,fwidth(d)*.62);
 return (1.-smoothstep(width-aa,width+aa,q))*clamp(width*1.484/aa,0.,1.);
}
float rand17a(vec2 p){
 vec3 p3=fract(vec3(p.xyx)*.1031);p3+=dot(p3,p3.yzx+33.33);return fract((p3.x+p3.y)*p3.z);
}
vec3 venue17(vec3 dye,vec3 direct){
 int k=int(typ+.25);
 vec3 n=normalize(normalA),a=abs(n),p=piece;
 float night=gNight17,day=1.-night,y=p.y;
 vec2 uv=a.y>.6?p.xz:a.x>.6?p.zy:p.xy;
 float elevation=mod(p.y+.004,4.72),nt=rand17a(gl_FragCoord.xy)-.5;
 float side=dot(n,vec3(.063,.092,.061)),up=max(n.y,0.);
 float daylight=smoothstep(-.085,.51,illum17.y);
 vec3 light=vec3(.811,.838,.891)+vec3(side);
 light=mix(light,vec3(.746,.676,.559)+.09*n.y,night);
 bool bayA=p.x< -16.24&&p.z<8.253;
 bool bayB=p.z>16.24&&p.x> -8.253;
 bool over=bayA||bayB,atrium=!over&&p.x> -8.36&&p.z<8.36&&p.x<16.5&&p.z> -16.5;
 vec2 uvb=bayA?p.xz-vec2(-36.9,-24.6):vec2(36.9-p.z,p.x-24.6);
 float wall=over?min(20.5-abs(uvb.x),32.8-abs(uvb.y)):min(abs(p.x+16.4),abs(p.z-16.4));
 float level=over?(p.y<9.426?p.y:p.y-9.44):elevation;
 float edge=clamp(1.-.34*exp(-max(level,0.)*2.)-.16*exp(-max(0.,wall)*2.1),.59,1.);
 vec3 sunTint=vec3(1.,.868,.643)*daylight*day;
 float cone=0.;
 if(atrium){
  vec2 beam=p.xz+vec2(-illum17.z,illum17.x)*(13.85-y)*.22/max(.32,illum17.y);
  vec2 st=vec2(-beam.x-beam.y,beam.x-beam.y)*.7071068;
  vec2 slit=abs(mod(st+1.65,3.30)-1.65);
  float lens=1.-smoothstep(1.19,1.48,slit.x+slit.y);
  cone=.242*lens*(1.-smoothstep(4.3,7.9,length(st)));
  float front=(p.x-p.z)*.707+3.23*y;
  float frame=1.-smoothstep(.72,1.,abs(fract((p.x+p.z-.07)*.31)-.5)*2.);
  cone+=smoothstep(4.,16.,front)*(1.-smoothstep(1.5,4.,p.y))*(.752*frame+.104);
  edge=mix(edge,1.,smoothstep(-1.,9.,p.x-p.z)*.456);
 }
 if(over){
  vec2 q=uvb+vec2(-max(.37,abs(illum17.x)),illum17.z)*max(0.,8.41-p.y)*.83;
  float pane=(1.-smoothstep(1.21,1.439,abs(mod(q.y+2.05,4.1)-2.05)));
  pane*=1.-.667*rhythm17(q.y/1.066,.043);
  cone=(1.-smoothstep(-20.6,-18.9,q.x))*pane*smoothstep(-20.5,-19.5,uvb.x);
  if(p.y>9.31)cone=0.;
  light*=p.y<8.9?vec3(.904,.976,1.061):vec3(1.,.981,.937);
 }
 if(k==6||k==16)return dye*(k==16?3.955:1.746);
 if(k==14){
  // Light from the trees through the frosted portions of the long glazing.
  vec2 pt=uv*vec2(.028,.077);
  float f=texture2D(mark17,pt).r-.5;
  float can=1.-smoothstep(1.55,2.6,y-.57*sin(uv.x*.631)-3.69*f);
  vec3 daylightColor=mix(vec3(1.254,1.459,1.61),vec3(.337,.552,.778),smoothstep(1.3,8.9,y));
  daylightColor=mix(daylightColor,vec3(.234,.283,.139)+.267*f,can*.754);
  vec3 evening=vec3(.048,.077,.123)+max(.0,f-.144)*smoothstep(.81,1.1,y)*vec3(.72,.449,.176);
  // Nearby canopies rise above the sill in the 2F fitness room.
  vec2 look=p.xz-cameraPosition.xz;
  float depth=max(.15,length(look)),slope=(p.y-cameraPosition.y)/depth;
  if(p.x<-17.&&p.z>17.&&abs(length(p.xz-vec2(-49.2,49.2))-28.7)<.85){
   float t=atan(p.z-49.2,p.x+49.2)*28.7;
   float sweep=dot(normalize(look),vec2(-p.z+49.2,p.x+49.2)/28.7);
   float u=t+sweep*7.644;
   float h=p.y+slope*7.61;
   float branch=abs(mod(u+.177*h+1.84*sin(1.38*u*.1),6.73)-3.365);
   float crown=length(vec2(.591*branch,.894*(h-7.172-.821*cos(.729*u))));
   vec2 q=vec2(u,h);
   float leaf=texture2D(grain17,q*.165).r+texture2D(mark17,q*.042).r-.909;
   float rim=1.-smoothstep(1.78,2.84,crown+leaf*2.183);
   float trunk=(1.-smoothstep(.09,.172,branch))*step(h,6.931);
   float lawn=1.-smoothstep(1.32,1.91,h);
   vec3 fall=mix(vec3(.438,.476,.238),vec3(.594,.467,.281),.5+.5*cos(.409*u));
   daylightColor=mix(vec3(.917,1.034,1.069),vec3(.397,.582,.806),smoothstep(8.,18.,h));
   daylightColor=mix(daylightColor,fall*(1.04+leaf*.581),max(lawn,.947*rim));
   daylightColor=mix(daylightColor,vec3(.253,.245,.213),trunk);
   daylightColor+=vec3(.089,.083,.093);
  }
  return mix(daylightColor,evening,night)*dye;
 }
 float occ=1.;
 if(k==1||k==9||k==15){
  vec2 tiles=uv/(k==15?vec2(.148,.297):vec2(.61,.915));
  float seam=max(rhythm17(tiles.x,.0042),rhythm17(tiles.y,.0037));
  occ*=.976-.199*seam+.048*rand17a(floor(tiles));
 }
 if(k==2||k==5||k==12||k==20){
  vec2 t=k==5?(bayA?uv.yx:uv):k==20?uv.yx:uv;
  float grain=texture2D(grain17,t*vec2(4.21,.242)).r;
  float vein=texture2D(mark17,t*vec2(1.838,.124)).r;
  occ*=.844+.132*grain+.142*vein;
  if(k==5){
   t.x/=.127;
   t.y=t.y/1.733+rand17a(vec2(floor(t.x),.512))*2.82;
   occ*=.92+rand17a(floor(t))*.157-.223*max(rhythm17(t.x,.012),rhythm17(t.y,.0019));
  }
  if(k==12){
   vec2 seam=uv/vec2(1.024,1.013);
   occ*=.91+.156*rand17a(floor(seam))-.314*max(rhythm17(seam.x,.004),rhythm17(seam.y,.004));
   occ*=.953-.205*min(rhythm17(uv.x*25.,.094),rhythm17(uv.y*25.,.094));
  }
 }
 if(k==7){
  vec3 line=normalize(vec3(.439,.888,-.072));
  vec3 ray=normalize(cameraPosition-p);
  float shine=pow(abs(dot(reflect(-ray,n),line)),24.);
  return dye*(.246+.649*a.y+.373*a.x+.173*abs(dot(ray,n)))+vec3(shine)*.543;
 }
 if(k==8){
  edge*=.798+.18*smoothstep(.7,8.43,p.y);
  dye+=vec3(.011,.019,.03)*(.91+.46*sin(uv.y*.28+uv.x*.57));
 }
 if(k==3&&n.y>.61){
  vec2 pt=vec2((p.x+p.z)*.7071,(p.z-p.x)*.7071);
  float a1=abs(length(pt-vec2(-21.9,-8.71))-25.5);
  float a2=abs(length(pt-vec2(27.9,4.1))-30.46);
  float a3=abs(length(p.xz-vec2(-36.1,39.44))-29.712);
  float field=1.-smoothstep(1.028,1.122,min(a1,min(a2,a3)));
  dye=mix(dye,vec3(.205,.214,.232),field);
  occ*=.962+.093*nt+.128*(texture2D(grain17,p.xz*3.82).r-.5);
 }
 vec3 outp=(light*dye*.656+direct*.236+dye*sunTint*cone*.726)*occ;
 float lev=min(2.,floor((p.y+.024)/4.72));
 vec2 ps=p.xz/120.+.5;
 float nearOb=texture2D(shadowPlan17,vec2(ps.x,1.-(ps.y+lev)/3.)).r;
 float lift=exp(-max(0.,p.y-4.72*lev)*1.632);
 float lightWell=atrium?(1.-smoothstep(6.,16.8,max(abs(p.x-4.1),abs(p.z+4.1)))):.0;
 outp*=1.-(.856*up+.381*(1.-up))*nearOb*lift;
 outp*=over?vec3(.948,.955,.984):vec3(.95,.947,.924)*(.886+.236*lightWell+.126*smoothstep(1.6,8.3,p.y));
 if(!over&&y<4.66){
  float openingDist=(p.x-p.z)*.7071;
  outp*=.773+.286*smoothstep(-16.,5.,openingDist);
 }
 outp*=mix(edge,1.,up*.926);
 if(k==4){
  vec2 q=uvb*vec2(.801,1.87);
  float ds=(texture2D(grain17,q*.127).r+texture2D(mark17,q*.638).r)-1.;
  vec2 tw=vec2(.024*ds,.015*ds+.007*sin(q.x*4.+q.y*16.));
  // Project the submerged tiled guides through the water surface.
  // The second pool is rotated one quarter turn around the vertical.
  vec3 eye=normalize(p-cameraPosition);
  vec3 r=refract(eye,normalize(vec3(tw.x,1.,tw.y)),.7502);
  vec2 proj=bayA?r.xz:vec2(-r.z,r.x);
  vec2 deep=uvb+proj*(2.242/max(.2,-r.y))+tw*1.92;
  vec2 ctr=vec2(bayA?0.: -2.512,0.);
  vec2 excess=abs(deep-ctr)-vec2(12.49,24.99);
  float onWall=smoothstep(-.04,.03,max(excess.x,excess.y));
  vec2 lane=deep;
  float line=rhythm17((lane.x-(bayA?0.: -2.512))/2.5+.5,.06);
  float tee=rhythm17((lane.x-(bayA?0.: -2.512))/2.5+.5,.222)*(1.-smoothstep(.109,.176,abs(abs(lane.y)-23.015)));
  float tiles=max(rhythm17(lane.x/.2,.0089),rhythm17(lane.y/.2,.0089));
  float edge=min(25.-abs(uvb.y),12.5-abs(uvb.x-(bayA?0.: -2.512)));
  float fringe=1.-smoothstep(.0,.422,max(0.,edge));
  outp=mix(vec3(.066,.433,.541),vec3(.016,.121,.234),.923*max(line*(1.-smoothstep(22.94,23.07,abs(lane.y))),tee));
  float bends=sin(20.63*lane.x+2.41*cos(lane.y*3.97+ds)+ds*11.02);
  float shimmer=pow(max(0.,1.-abs(bends)),4.);
  outp=mix(outp,vec3(.182,.566,.641),onWall);
  outp*=(.948+.546*ds-.146*tiles+.511*fringe+.1*shimmer)*(.812+.188*day);
 }
 if((k==4||k==3||k==5||k==9||k==10)&&n.y>.7&&mirrored17<.5&&abs(y-nearPlane17)<.147){
  vec2 px=gl_FragCoord.xy/panel17;
  float blur=k==4?.98:k==3?1.357:2.196;
  if(k==4){
   vec2 waves=vec2(texture2D(mark17,p.xz*.238).r-.5,texture2D(grain17,p.xz*vec2(.314,.156)).r-.5);
   px+=waves*vec2(.0046,.0115);
  }
  vec2 delta=blur/panel17;
  vec3 env=texture2D(ref17,px).rgb*.36;
  env+=texture2D(ref17,px+delta).rgb*.16+texture2D(ref17,px-delta).rgb*.16;
  delta.x=-delta.x;
  env+=texture2D(ref17,px+delta).rgb*.16+texture2D(ref17,px-delta).rgb*.16;
  float gl=pow(1.-abs(normalize(p-cameraPosition).y),3.);
  float mirror=k==4?.161+.601*gl:k==3?.145+.26*gl:k==10?.066+.133*gl:.083+.14*gl;
  outp=mix(outp,env,mirror)+min(vec3(.275),max(env-vec3(.803),vec3(0.)))*mirror;
 }
 return outp;
}

  `+'\n'+s.fragmentShader.replace('#include <opaque_fragment>',`
    if(mirrored17>.5&&(piece.y<nearPlane17+.004||((typ==4.||typ==3.||typ==9.||typ==10.)&&piece.y<nearPlane17+.094)))discard;
    outgoingLight=venue17(diffuseColor.rgb,outgoingLight);
    #include <opaque_fragment>`)
 }
 const clear=new T.MeshStandardMaterial({color:'#c4e3eb',transparent:true,opacity:.171,depthWrite:false,side:T.DoubleSide,roughness:.246,metalness:.369})
 const form={b:new T.BoxGeometry(1,1,1),c:new T.CylinderGeometry(1,1,1,12),f:new T.CylinderGeometry(1,1,1,36),d:new T.CylinderGeometry(1,.681,1,18),o:new T.SphereGeometry(1,12,8),t:new T.TorusGeometry(1,.048,8,36),p:new T.PlaneGeometry(1,1)}
 const surfaces={m:0,tile:1,slat:2,floor:3,water:4,oak:5,lit:6,s:7,blue:8,deck:9,rb:10,glass:11,absorb:12,green:13,sky:14,pool:15,spot:16,mat:17,seam:18,veil:19,rise:20}
 const bins=new Map(),zones=[],bound=[],labels=[],models=[]
 const init=(name,predicate=()=>true)=>{
  const group=new T.Group();root.add(group);group.name='综合体育馆 · '+name
  zones.push({group,predicate,bins:new Map()});return zones.at(-1)
 }
 let section=init('连厅与回廊')
 let origin=[0,0,0,0]
 function P(x,y,z){
  const [cx,cy,cz,a]=origin
  return [cx+cos(a)*x-sin(a)*z,cy+y,cz+sin(a)*x+cos(a)*z]
 }
 function place(x,y,z,a,fn){
  const prev=origin
  origin=[...P(x,y,z),prev[3]+D*a]
  fn()
  origin=prev
 }
 function primitive(shape,x,y,z,w,h,d,color,id='m',angle=0,tilt=0,roll=0,rotation){
  const code=surfaces[id]
  if(code===undefined||!form[shape])throw Error('未知场馆材质 '+id+' / '+shape)
  const bucket=section.bins
  const key=shape+(id==='glass'?'G':id==='water'||id==='floor'||id==='deck'||id==='rb'?'R':id==='lit'||id==='spot'||id==='sky'?'L':'S')
  if(!bucket.has(key))bucket.set(key,[])
  const q=rotation||new T.Quaternion().setFromEuler(new T.Euler(tilt*D,-origin[3]-angle*D,roll*D,'YXZ'))
  const mat=new T.Matrix4().compose(new V(...P(x,y,z)),q,new V(w,h,d))
  bucket.get(key).push([mat,new T.Color(color),code])
 }
 function B(x,y,z,w,h,d,c=white,m='m',a=0,p=0,t=0){primitive('b',x,y,z,w,h,d,c,m,a,p,t)}
 function C(x,y,z,r,h,c,m='m',l=false){primitive(l?'f':'c',x,y,z,r,h,r,c,m)}
 function O(x,y,z,w,h,d,c,m='m'){primitive('o',x,y,z,w,h,d,c,m)}
 function pipe(x,y,z,u,v,k,r,c=nickel,m='s',square=false){
  const dir=new V(u-x,v-y,k-z),l=dir.length()
  dir.applyAxisAngle(new V(0,1,0),-origin[3])
  const rot=new T.Quaternion().setFromUnitVectors(new V(0,1,0),dir.normalize())
  primitive(square?'b':'c',(x+u)/2,(y+v)/2,(z+k)/2,r,l+.003,r,c,m,0,0,0,rot)
 }
 function label(str,x,y,z,w,h,c=ink,angle=0,bg=null,weight=500){
  labels.push([str,...P(x,y,z),w,h,c,origin[3]/D+angle,weight,bg])
 }
 function wall(x,z,w,d,lo=0,hi=3.79,a=0,pad=.227){
  let [u,y,v]=P(x,0,z),b=origin[3]+a*D
  bound.push([u,v,w*.5+pad,d*.5+pad,lo+y,hi+y,cos(b),sin(b)])
 }
 function between(x,z,u,v,fn){
  const a=Math.atan2(v-z,u-x)/D
  place((x+u)/2,0,(v+z)/2,a,()=>fn(hypot(u-x,v-z)))
 }
 function slab(x1,z1,x2,z2,y,t,c=plaster,m='floor'){
  B((x1+x2)*.5,y-t*.5,(z1+z2)*.5,abs(x2-x1),t,abs(z2-z1),c,m)
 }
 function meshAll(){
  for(let {group,bins} of zones)for(let [k,list] of bins){
   const type=k[1]
   const shape=form[k[0]].clone()
   const tags=new Float32Array(list.length)
   const mesh=new T.InstancedMesh(shape,type==='G'?clear:skin,list.length)
   list.forEach(([matrix,clr,id],i)=>{mesh.setMatrixAt(i,matrix);mesh.setColorAt(i,clr);tags[i]=id})
   shape.setAttribute('species',new T.InstancedBufferAttribute(tags,1))
   mesh.castShadow=type==='S';mesh.receiveShadow=type==='R'||type==='S'
   mesh.computeBoundingBox();mesh.computeBoundingSphere()
   mesh.name=group.name+' '+k;group.add(mesh);models.push(mesh)
   list.length=0
  }
  // The same glyph atlas as the campus, built only on first entry.
  const text=fixture17('体育馆 · 门牌和场地编号',0,0,0)
  for(const t of labels)text.label(...t)
  text.finish(401)
  furnishings17.splice(furnishings17.findIndex(([o])=>o===text.group),1)
  root.add(text.group)
  for(let g of Object.values(form))g.dispose()
  return text.group
 }

  let shIndex=0
 function deck(points,y,t,c,m='floor',hole){
  const shape=new T.Shape(points.map(([x,z])=>new T.Vector2(x,-z)))
  if(hole)shape.holes=[new T.Path(hole.map(([x,z])=>new T.Vector2(x,-z)))]
  const geo=new T.ExtrudeGeometry(shape,{bevelEnabled:false,depth:t,curveSegments:17})
  geo.rotateX(-pi/2)
  const code=String.fromCharCode(57600+shIndex++)
  form[code]=geo
  primitive(code,0,y-t,0,1,1,1,c,m)
 }
 function strip(x,z,p,q,y,h,w,c,m='m',block=false){
  between(x,z,p,q,l=>{
   B(0,y+h/2,0,l+.013,h,w,c,m)
   if(block)wall(0,0,l,w,y-.04,y+h-.04)
  })
 }
 function guard(x,z,u,v,y,open=false){
  between(x,z,u,v,l=>{
   const n=Math.ceil(l/1.576)
   for(let j=0;j<n;j++){
    const w=l/n,u=(j+.5)*w-l/2
    if(!open){
     B(u,y+.367,0,w-.011,.758,.138,'#ebebea')
     B(u,y+.741,0,w-.019,.034,.166,liner)
    }else B(u,y+.398,0,w-.02,.786,.017,'#cedeeb','glass')
    if(j)B(u-w/2,y+.496,0,.036,.978,.074,iron,'s')
   }
   for(let t of [-1,1])B(l/2*t,y+.526,0,.047,1.031,.089,iron,'s')
   B(0,y+.967,0,l+.095,.044,.081,iron,'s')
   B(0,y+1.022,0,l+.108,.078,.105,'#bc8f5c','oak')
   wall(0,0,l,.124,y-.061,y+.994)
  })
 }
 function grille(x,y,z,w,h){
  B(x,y,z,w,h,.092,dark)
  for(let j=0;j<Math.floor(h/.048);j++)B(x,y-.5*h+j*.048,z+.058,w,.019,.071,iron,'s',0,-13)
 }
 function smokeDoor(x,z,a,w=2.24,h=2.682,open=true,c=dark){
  place(x,0,z,a,()=>{
   for(let s of [-1,1]){
    B(s*w/2,h/2,0,.074,h,.198,dark,'s')
    place(s*w/2,0,0,open?-90*s:0,()=>{
     let cw=(w-.052)/2
     B(-s*cw*.5,h*.499,0,cw-.036,h-.062,.079,c)
     B(-s*cw*.546,h*.593,.042,cw*.261,h*.492,.011,'#526875','glass')
     B(-s*cw*.5,h*.074,.048,cw-.057,.216,.016,'#494d50','s')
     for(let e of [-1,1])pipe(-s*(cw-.159),.949,.081*e,-s*(cw-.159),1.373,.081*e,.019,nickel)
    })
   }
   B(0,h-.036,0,w+.042,.097,.193,dark,'s')
   B(0,h+.112,.104,.397,.152,.034,'#106b57','m')
   label('安 全 出 口',0,h+.115,.125,.318,.071,'#c1ffda')
   if(!open)wall(0,0,w,.132)
  })
 }
 function lineLamp(x,y,z,w,d,clr=bright){
  B(x,y,z,w+.023,.037,d+.026,ash)
  B(x,y-.021,z,w,.029,d,clr,'lit')
 }
 function downspot(x,y,z,rad=.067){
  C(x,y,z,rad*1.21,.075,ink)
  C(x,y-.041,z,rad,.016,'#fffae1','spot')
 }
 function roundLeaf(x,z,r=.267){
  C(x,.048,z,r*.829,.084,ash,'m',true)
  primitive('d',x,.396,z,r,.724,r,'#733f2d')
  C(x,.754,z,r*1.039,.082,horn)
  C(x,.796,z,r*.947,.016,'#3d3329')
  for(let i=0;i<19;i++){
   let a=2.399963*i,p=(i+.5)/19,h=1.257+p*.861+.15*sin(2.76*i)
   const u=x+.108*cos(a),v=z+.116*sin(a)
   pipe(x,.718,z,u,h,v,.009,'#406434','m')
   primitive('o',u+.128*cos(a),h-.042,v+.128*sin(a),.091,.033,.253,['#3f592f','#667d3a','#37634d','#537333'][i%4],'m',a/D-90,14+(1-p)*17,17*sin(7.5*i))
  }
  wall(x,z,.417,.417)
 }
 const width=16.4,centre=36.9
 function wing(side,fn){
  if(side)place(24.6,0,36.9,-90,fn)
  else place(-36.9,0,-24.6,0,fn)
 }
 function spotFor(side){
  return (x,z)=>side?[36.9-z,x-24.6]:[x+36.9,z+24.6]
 }
 const edgeAngles=(c,r,h,n)=>Array.from({length:n+1},(_,j)=>{
  const a=pi*.25+(2*j/n-1)*h
  return [c-r*cos(a),-c+r*sin(a)]
 })
 const front=edgeAngles(41,41,pi/4-Math.asin(.4),16)
 const back=edgeAngles(49.2,28.7,pi/4,20).map(([x,z])=>[-x,-z])
 const square=[[24.6,0],[24.6,16.4],[-8.2,16.4],[-8.2,8.2],[-16.4,8.2],[-16.4,-24.6],...front]
 const behind=[[-49.2,8.2],[-8.2,8.2],[-8.2,49.2],...back]
 const mainVoid=[[-8.2,-16.4],[8.242,-16.4],...front.slice(4,-4),[16.4,-8.241],[16.4,8.2],[-1.87,8.2],[-8.2,1.87]]
 const squareUpper=[[-16.4,-24.6],...front.slice(0,4),[8.337,-16.4],[-8.2,-16.4],[-8.2,1.87],[-1.87,8.2],[16.4,8.2],[16.4,-8.337],...front.slice(-4),[24.6,16.4],[-8.2,16.4],[-8.2,8.2],[-16.4,8.2]]
 for(let [i,y] of [0,L,U].entries()){
  deck(i?squareUpper:square,y,.315,'#e5e2d8')
  deck(behind,y,.331,'#e4e1d8')
  for(let t of [0,1])place(t?32.8:-8.2,y,t?8.2:-32.8,t?90:0,()=>{
   B(0,-.137,0,16.4,.274,16.4,cool,'floor')
   for(let s of [-1,1])B(8.178*s,L*.5,0,.185,L,16.344,cool,'tile')
   B(0,L*.5,-8.171,16.412,L,.211,cool,'tile')
   for(let s of [-1,1]){
    B(4.765*s,L*.5,8.2,6.866,L,.194,plaster,'tile')
    wall(4.765*s,8.2,6.866,.194)
   }
   B(0,3.628,8.2,2.697,2.35,.189,white)
   smokeDoor(0,8.2,0,2.68,2.493,false,wood)
  })
 }
 deck(square,14.158,.319,white,'m')
 deck(behind,14.155,.329,plaster,'m')
 for(let p of [[24.6,0,41,16.4],[-16.4,-41,0,-24.6]])slab(...p,14.163,.323,plaster,'m')
 // Outer wall along the southeast and northwest portals, tangent at the centre.
 function mouth(ps,rear){
  let hi=rear?13.831:13.843
  for(let i=0;i<ps.length-1;i++)between(...ps[i],...ps[i+1],d=>{
   const centre=abs(i+.5-(ps.length-1)*.5)
   const near=centre<2.001
   const entrance=centre<1
   let h=entrance?2.637:0
   const p=1
   B(0,.5*(h+hi),0,d+.061,hi-h,.097,'#e6f0fa','sky')
   for(let k of [-1,1])B(k*d*.5,.5*hi,.033*p,.107,hi,.174,dark)
   for(let v of [.12,.989,2.654,3.343,4.32,4.742,6.51,8.127,9.412,10.591,11.893,13.564])if(v>h)B(0,v,.08*p,d+.065,.089,.118,iron,'s')
   if(entrance){
    B(0,h/2,.012*p,d+.042,h,.041,'#e1ecf2','sky')

   }
   if(i%2===0&&centre>1)B(-d/2,hi/2,.157*p,.4,hi,.447,white,'tile')
   if(entrance)return
   if(near){
    B(0,1.073,.131*p,d,.094,.017,'#1286bb')
    for(let j of [-.241,.241])label('复 旦 大 学',j*d,1.074,.149*p,1.002,.079,white,p<0?180:0)
   }else if(i%2)B(0,.514,.098*p,d+.088,.963,.153,ash)
  })
 }
 mouth(front,false);mouth(back,true)
 // The two last frames are seen from the inside. The badge stripes are
 // printed on the glass, with a slightly recessed automatic-door head.
 function insideLobby(x,z,a,rear){
  const leaf=rear?.911:.922
  place(x-.255*sin(a*D),0,z+.255*cos(a*D),a,()=>{
   let wide=6*leaf
   for(let s of [-1,1])B(leaf*2*s,1.577,.152,leaf*2-.008,3.108,.016,'#bad4dc','glass')
   B(0,2.838,.264,wide+.278,.244,.261,'#25282b','s')
   B(0,3.135,.052,wide+.12,.381,.173,'#3a4045')
   B(0,.057,.131,wide,.101,.247,iron,'s')
   B(0,2.713,.397,.312,.099,.187,ink)
   for(let k=0;k<6;k++){
    const t=(k-2.5)*leaf,sliding=k===2||k===3,ofs=sliding?.335:.255
    for(let h of [.164,2.524])B(t,h,ofs,leaf,.084,.162,'#242a2c')
    if(!sliding)for(let s of [-1,1])B(t+s*(.5*leaf-.026),1.352,ofs,.048,2.366,.128,dark,'s')
    if(sliding)continue
    B(t,1.106,ofs+.043,leaf-.042,.116,.018,'#0c8cbd')
    for(let h of [1.054,1.157])B(t,h,ofs+.056,leaf-.046,.007,.007,bright)
    label('复  旦  大  学',t,1.105,ofs+.064,leaf*.561,.072,white)
    if(!sliding)C(t+Math.sign(-t)*leaf*.371,1.13,ofs+.135,.017,.436,nickel,'s')
   }
   for(let i=-3;i<=3;i++)B(i*leaf,2.761,.177,.071,.426,.146,dark)
   for(let s of [-1,1]){
    B((wide*.5+.063)*s,1.588,.152,.122,3.106,.747,dark,'s')
    B((wide*.5+.123)*s,1.618,.369,.224,3.223,.231,plaster)
   }
   B(0,3.053,.272,.593,.216,.064,'#056448')
   label('安 全 出 口',0,3.057,.311,.443,.097,'#d5ffdb')
   const t=rear?'#864241':'#8d9285'
   B(0,.009,1.146,wide-.293,.017,1.309,t,'rb')
   for(let j=-13;j<=13;j++)B(0,.018,1.143+j*.048,wide-.318,.003,.009,rear?'#74342d':'#74796d')
  })
 }
 const af=41*(1-Math.SQRT1_2),ab=49.2-28.7*Math.SQRT1_2
 insideLobby(af,-af,45,false)
 insideLobby(-ab,ab,225,true)


  section=init('实木格栅与菱形灯带',(x,z,y)=>x>=-27&&z<=27)
 // Deep white reveals, inset black service trays and a brushed-metal
 // skirting. The 2F turn towards the fitness room has no masonry infill.
 for(let [x,z] of [[-8.2,-16.4],[-8.2,-8.2],[-8.2,0],[-8.2,8.2],[0,8.2],[8.2,8.2],[16.4,8.2],[16.4,0],[16.4,-8.2],[0,-16.4],[8.2,-16.4]]){
  B(x,6.93,z,.748,13.87,.748,'#eceae4','seam')
  for(let y of [0,L,U]){
   B(x,y+.087,z,.762,.174,.757,iron,'s')
   for(let h of [1.53,3.062])B(x,y+h,z,.757,.014,.757,ash)
   for(let k of [-1,1]){
    B(x+.318*k,y+2.216,z,.012,4.294,.758,iron,'s')
    B(x,y+2.216,z+.318*k,.758,4.294,.012,iron,'s')
   }
   wall(x,z,.754,.754,y-.04,y+4.234)
  }
 }
 function balcony(x,z,u,v){
  between(x,z,u,v,l=>{
   for(let y of [L,U]){
    B(0,y-.344,0,l,.684,.466,white)
    for(let p of [-1,1])grille(0,y-.423,.196*p,l,.354)
    B(0,y-.642,0,l+.011,.082,.552,plaster)
    guard(-l/2,0,l/2,0,y)
   }
   B(0,13.287,0,l+.012,.671,.466,white)
   lineLamp(0,12.987,0,l,.069,'#fff6da')
  })
 }
 balcony(-8.2,-16.4,8.22,-16.4)
 balcony(16.4,-8.2,16.4,8.2)
 balcony(-8.2,-4.763,-8.2,-3.517)
 balcony(3.467,8.2,4.798,8.2)
 // Golden fins have a variable depth. A second set of partial rails
 // carries the darker ribbon across the shafts behind the first row.
 function curtain(x,z,a,w,entrance){
  place(x,0,z,a,()=>{
   const floor=entrance?2.826:0
   B(0,(13.361+floor)/2,-.221,w,13.361-floor,.206,'#574636')
   B(0,13.421,-.071,w+.157,.184,.592,wood,'oak')
   B(0,13.588,.276,w+.141,.062,.132,'#ffdf9f','lit')
   for(let s of [-1,1]){
    B(s*(w/2-.019),6.717,.056,.073,13.368,.552,horn,'slat')
    let b=(w-2.849)*.5
    if(entrance){
     B(s*(1.414+b/2),1.404,-.221,b,2.868,.203,'#624832')
     wall(s*(b/2+1.424),-.045,b,.516,-.123,13.761)
    }
   }
   const n=Math.round(w/.143),sep=w/n
   for(let i=0;i<n;i++){
    const t=(i+.5)/n,q=w*(t-.5)
    let d=.273+.087*cos(t*4.7)+.037*sin(t*9.32)
    const l=entrance&&abs(q)<1.451?2.89:0
    const y=6.887+1.134*sin(t*4.61+1.43)+.739*sin(2.024*t-.63)
    const band=1.081+.695*sin(t*4.38+.736),c=['#cd975d','#ceb080','#bd8450','#d3a366','#c89860'][i%5]
    for(let [lo,hi,m,col] of [[l,y-.5*band,1,c],[y-.5*band,y+.5*band,.548,'#ab7540'],[y+.5*band,13.341,1,c]]){
     B(q,(lo+hi)*.5,d*m*.5-.053,.076,hi-lo+.002,d*m,col,'slat')
     B(q,(lo+hi)*.5,d*m-.049,.084,hi-lo,.014,hi>10?'#edc68f':c,'slat')
    }
    let t1=7.52+2.381*cos(t*3.68-2.88),sz=.825+1.011*t
    B(q,t1,-.107,sep+.012,sz,.031,'#312b28')
   }
   if(entrance){
    B(0,1.388,-.044,2.901,2.776,.239,dark)
    smokeDoor(0,.084,0,2.277,2.504,false,ink)
   }
   wall(0,-.02,w,.483,-.086,13.548)
  })
 }
 curtain(-8.131,-10.066,-90,10.707,true)
 curtain(10.006,8.107,180,10.461,false)
 // The secondary stair, just beside the glazing, is visible through
 // the open corner. In the video the indoor route turns past a light
 // timber counter, a white column and the start of a handrail.
 function plinth(x,z,a,w,attendant=false){
  place(x,0,z,a,()=>{
   B(0,.473,0,w,.942,.882,'#d5be96','oak')
   B(0,.998,0,w+.113,.104,.973,wood,'oak')
   B(0,.451,.454,w*.712,.72,.027,'#e3d7c5')
   for(let i=0;i<16;i++)B(w*(i-7.5)/16,.91,.449,.018,.081,.021,horn)
   B(0,.063,.446,w,.079,.053,iron,'s')
   if(attendant){
    B(-.717,1.068,-.04,.274,.036,.215,dark)
    B(-.717,1.181,-.04,.047,.284,.047,ash)
    B(-.717,1.379,-.04,.53,.321,.05,dark,'m',0,-7)
    B(.313,1.066,.117,.266,.029,.337,'#f9f9f2')
    for(let bin of [-1,1]){
     let x=.826+.089*bin
     C(x,1.177,.18,.041,.251,'#86b4ca','glass')
     C(x,1.311,.18,.029,.035,'#1775ad')
    }
   }
   wall(0,0,w,.923)
  })
 }
 plinth(14.993,-5.403,-90,4.026,true)
 roundLeaf(15.008,-2.586)
 roundLeaf(-12.249,-21.93)
 roundLeaf(-12.594,6.218)
 for(let s of [-1,1]){
  place(12*s*.218+9.626,0,12*s*.218-9.56,45,()=>{
   for(let j of [0,1.663]){
    C(j,.042,.022,.162,.076,dark)
    C(j,.491,.022,.019,.954,ink)
    C(j,.963,.022,.052,.094,dark)
   }
   B(.832,.964,.022,1.666,.074,.025,'#9e2234')
   wall(.83,.02,1.65,.101)
  })
 }
 function tray(x,z,w,d,y){
  B(x,y,z,w,.097,d,ink)
  for(let s of [-1,1])for(let t of [-1,1]){
   let xx=x+s*(w*.5-.204),zz=z+t*(d*.5-.206)
   downspot(xx,y-.142,zz,.066)
   B(xx,y-.079,zz,.187,.158,.192,dark)
  }
  for(let i=-4;i<=4;i++)B(x+.061*i,y-.063,z,.041,.026,.481,iron)
 }
 for(let y of [0,L,U]){
  const t=y===U?13.282:y+4.082
  for(let i=-2;i<=4;i++){
   const x=i*4.134,z=-i*4.123
   if(i>=-1)tray(x,12.321,3.383,4.841,t)
   tray(-12.358,z,4.774,3.177,t)
   if(i>-2)tray(x,-20.531,3.182,4.471,t)
   if(i>=-1)tray(20.504,z,4.526,3.132,t)
  }
  B(3.857,t+.238,12.287,24.081,.383,8.057,plaster)
  B(-12.357,t+.238,-7.973,8.041,.382,31.917,plaster)
  B(-.122,t+.238,-20.635,16.13,.382,8.045,plaster)
  B(20.635,t+.238,.122,8.046,.382,16.072,plaster)
 }
 // Folded light ceiling and cluster of diamond skylights. The interior
 // and the roof apertures use the same orientation as the concave lobbies.
 B(3.7,13.698,-3.7,23.87,.166,23.869,'#454343')
 for(let i=0;i<134;i++){
  const z=-16.227+i*.1825,x2=z< -8.2?41-Math.sqrt(max(0,41*41-(41+z)**2)):16.392
  const x1=z>-.231?z-8.21:-8.19
  B((x1+x2)*.5,13.346,z,x2-x1,.382,.047,i%4?'#bbb9af':'#d1cec2','s')
 }
 const diamonds=[[0,0,3.055,1],[3.671,-3.671,2.743,1],[-3.67,3.67,2.635,1],[3.601,3.601,2.743,1],[-3.62,-3.62,2.7,1],[7.34,0,2.992,0],[0,7.34,2.721,0],[0,-7.34,3.116,0],[-7.34,0,3.108,0],[-7.34,-7.34,2.365,0],[7.34,7.34,2.362,0],[-7.34,7.34,2.281,0],[7.34,-7.34,2.284,0]]
 for(let [x,z,r,open] of diamonds)place(4.06+x,13.03,-4.06+z,x===0||z===0?4:-5,()=>{
  if(x-z>13.9)return
  if(open)B(0,.101,0,2.282,.171,2.282,'#bfd9f9','lit')
  for(let k=0;k<4;k++)place(0,0,0,90*k,()=>{
   if(open)B(0,-.016,1.142,2.366,.447,.084,'#d9d8cf')
   B(0,-.544,r/2,r+.107,.115,.105,'#b9babb','s')
   B(0,-.608,r/2,r+.107,.089,.104,'#fff8eb','spot')
   C(r/2,-.258,r/2,.008,.638,ash,'s')
   C(r/2,-.023,r/2,.022,.052,iron)
  })
 })
 section=zones[0]

  // Circulation spine aligned with the chamfer on the far corner.
 // The two flights use the same nosings for the geometry and for walking.
 const hw=1.118,step=.269,flightN=14,rise=L/(flightN*2),platform=1.348
 const land=step*flightN+platform/2,ax=-3.11999
 const stairY=d=>rise*(clamp((land-d)/step+.239,0,flightN)+clamp((-platform/2-d)/step+.239,0,flightN))
 const stairLocal=(x,z)=>[(x-z-ax*2)*Math.SQRT1_2,(z+x)*Math.SQRT1_2]
 const stairPoint=(u,v)=>[ax+(u+v)*Math.SQRT1_2,-ax+(v-u)*Math.SQRT1_2]
 section=init('中庭木纹阶梯',(x,z,y)=>x> -18.5&&z<19)
 place(ax,0,-ax,-45,()=>{
  for(let y of [L,U]){
   for(let s of [-1,1]){
    slab(-hw-.122,land*s,hw+.122,8.807*s,y-.007,.235,plaster)
    for(let k of [-1,1])guard(k*(hw+.043),land*s,k*(hw+.043),(k>0?8.317:5.837)*s,y,true)
   }
   slab(-2.78,-land-.1,-hw-.038,land+.113,y,.253,white)
   guard(-hw-.084,-land,-hw-.084,land,y)
  }
  for(let y of [0,L])place(0,y,0,0,()=>{
   for(let j of [0,1]){
    const f=j===0?land:-platform/2,z0=f-step*flightN,r0=j*L/2
    for(let k=1;k<=flightN;k++){
     const z=f-step*k,h=r0+rise*k
     B(0,h-.137,z+step/2,hw*2,.224,step+.014,'#bea988','rise')
     B(0,h-.022,z+step/2,hw*2+.021,.044,step+.029,'#d7c09e','rise')
     for(let r of [.005,.031,.062])B(0,h+.003,z+step-r,hw*2-.017,.006,.011,'#685b4b')
     if(k%4===2)for(let s of [-1,1]){
      const x=(.531+.077*(k%8==2?1:-1))*s,q=s<0?1:-1
      for(let [clr,dy,f] of [['#f7e4d7',.005,1.141],['#bb4942',.009,1]]){
       O(x,h+dy,z+.125-.049*q,.045*f,.004,.062*f,clr)
       O(x+.009*s,h+dy,z+.128+.066*q,.032*f,.004,.037*f,clr)
       O(x+.018*s,h+dy,z+.125,.021*f,.004,.052*f,clr)
       for(let j=0;j<4;j++)O(x+(.029-.018*j)*s,h+dy,z+.126-(.119-j*.004)*q,(.009-.0007*j)*f,.004,.008*f,clr)
      }
     }
    }
    const thick=.237,pitch=Math.atan(rise/step)/D,len=hypot(rise,step)*flightN
    B(0,r0+L*.25-.211,(f+z0)*.5,hw*2+.081,thick,len+.123,white,'m',0,pitch)
    for(let s of [-1,1]){
     const u=hw*s
     B(u,r0+L*.25-.079,(f+z0)*.5,.092,.424,len+.191,white,'m',0,pitch)
     for(let k=0;k<=4;k++){
      let v=z0+(f-z0)*k/4,h=r0+L*.5*(1-k/4)
      C(u,h+.425,v,.031,1.039,nickel,'s')
      C(u,h+.041,v,.071,.079,iron,'s')
     }
     for(let h of [.169,.472,.769,.952])pipe(u,r0+h,f,u,r0+h+L*.5,z0,h>.9?.044:.017,h>.9?wood:nickel,h>.9?'slat':'s')
    }
   }
   B(0,L/2-.136,0,hw*2+.117,.27,platform+.012,'#d2bc9e','rise')
   for(let s of [-1,1])for(let h of [.169,.472,.769,.952])pipe(hw*s,L/2+h,-platform/2,hw*s,L/2+h,platform/2,h>.9?.044:.017,h>.9?wood:nickel,h>.9?'slat':'s')
  })
 })
 // A second railing closes the floor edge without obstructing either landing.
 for(let y of [L,U]){
  guard(-8.2,1.899,-8.2,5.397,y)
  guard(-4.956,8.2,-1.862,8.2,y)
 }
 section=zones[0]

  // Both pools measure 50 by 25. The pool by 月湖 is offset towards its
 // windows to make room for the fixed upper aisle and the spectator deck.
 const mainGate=[14.866,-26.285],endGate=[14.14,12.884],ends=[1,-1]
 const gateSize=2.844
 const swimLine=side=>side?-2.512:0
 function opening(start,end,centre,w,fn){
  fn(start,centre-w/2);fn(centre+w/2,end)
 }
 function ribbon(x,z,k,v,y,r,h,clr,mat='m',solid=true){
  strip(x,z,k,v,y,h,r,clr,mat,solid)
 }
 function gate(x,z,a,w,steelDoors=false){
  place(x,0,z,a,()=>{
   B(0,2.698,0,w+.013,.214,.429,iron)
   for(let k of [-1,1]){
    B(w*.5*k,1.304,0,.085,2.677,.416,iron,'s')
    B(w*.513*k,1.122,.231,.212,.112,.042,'#609392')
    B(w*.5*k,1.37,.048,.089,2.47,.071,bright,'s')
    if(steelDoors)B(k*w*.501,1.29,-.661,.072,2.566,1.301,'#a7a5a0','s')
   }
   B(0,2.741,-.227,.401,.153,.052,'#147766')
   label('安 全 出 口',0,2.742,-.255,.336,.079,'#94f8b7',180)
   slab(-w/2,-.255,w/2,.235,.007,.031,iron,'s')
  })
 }
 for(let side of [0,1]){
  section=init(side?'一层 · 月湖侧游泳馆':'一层 · 运动场侧游泳馆',(x,z,y)=>{
   let [u,v]=spotFor(side)(x,z)
   return abs(v)<52.1&&u<57.4
  })
  wing(side,()=>{
   const dx=swimLine(side),door=mainGate[side],sgn=ends[side],across=endGate[side]
   slab(-20.545,-32.85,20.548,32.835,-2.315,.323,'#73bccc','pool')
   for(let s of [-1,1]){
    slab(dx+12.498*s,-25,20.56*s,25,0,.427,'#e6e4dc','deck')
    slab(-20.549,25*s,20.541,32.85*s,0,.429,'#ede7da','deck')
    // Long dark window jambs, flush panel joints and the continuous gutter.
    for(let j=0;j<10;j++){
     const x=(j-4.5)*2.5+dx
     B(x,-.109,s*25.012,.304,.071,.213,'#424a4e')
     B(x,.068,s*25.271,.681,.139,.543,ash,'s')
     if(side){
      B(x,.195,s*25.267,.48,.256,.447,white)
      B(x,.336,s*25.272,.584,.044,.538,'#4378a3')
      label(String((s>0?j:9-j)+1),x,.183,s*25.497,.16,.151,ink,s>0?0:180,white,800)
     }
    }
    B(dx+12.496*s,-.812,0,.078,1.655,50.05,'#aadadf','pool')
    B(dx+12.681*s,.014,0,.365,.035,50.256,'#dfd9c9','tile')
    B(dx+12.497*s,.034,0,.072,.062,50.114,'#eee8dd')
    B(dx+12.866*s,.035,0,.041,.044,50.008,ash)
    for(let j=0;j<391;j++){
     B(dx+12.688*s,.037,(j-195)*.128,.256,.006,.019,'#90887d')
    }
    B(dx,-.92,s*25.027,24.943,1.864,.074,'#bddce3','pool')
    B(dx,.033,s*25.034,25,.085,.094,white)
    for(let z0 of [-20.514,-8.78,8.78,20.514]){
     place(dx+12.558*s,0,z0,0,()=>{
      const curve=[]
      for(let i=0;i<=12;i++){
       const a=i*pi/12
       curve.push([(.229+.496*cos(a))*s,.213+.536*sin(a)])
      }
      for(let k of [-1,1]){
       let v=.313*k
       pipe(-.268*s,-.867,v,-.268*s,.214,v,.026)
       C(.724*s,.123,v,.026,.231,nickel,'s')
       C(.724*s,.053,v,.061,.04,iron,'s')
       for(let j=0;j<curve.length-1;j++)pipe(...curve[j],v,...curve[j+1],v,.028)
      }
      B(-.273*s,-.149,0,.13,.036,.649,iron,'s')
      wall(.371*s,0,.877,.613)
     })
    }
   }
   slab(dx-12.505,-25,dx+12.505,25,-.073,.059,'#7bcedf','water')
   // Recessed tall windows in the exterior wall only. Other walls take
   // the indirect light reflected across the surface of the water.
   B(-20.632,4.77,0,.122,9.645,65.685,white,'sky')
   for(let j=0;j<=16;j++){
    const z=4.1*(j-8)
    B(-20.197,4.531,z,.673,9.228,.793,'#e0e1e2','tile')
    B(-19.992,4.499,z,.454,9.012,.615,'#464b50','s')
    for(let k of [-1,1])B(-20.453,4.413,z+.512*k,.179,9.269,.061,ink)
    if(j===16)continue
    const v=z+2.05,w=3.34,door=j===2||j===13
    if(!door)B(-20.161,.564,v,.563,1.143,w+.013,'#e3e4df','tile')
    for(let p of [-.47,.47])B(-20.416,4.236,v+p,.139,8.71,.071,dark)
    for(let h of [1.126,2.413,3.612,4.676,5.032,6.462,7.916])B(-20.415,h,v,.158,h===4.676?.517:.074,w,dark)
    if(door){
     B(-20.338,2.571,v,.082,.111,w,dark)
     B(-20.33,.117,v,.087,.083,w,dark)
     for(let s of [-1,1])C(-20.211,1.299,v+s*.107,.021,.549,nickel,'s')
    }
    B(-19.942,8.51,v,.887,.992,w+.612,'#31333a')
   }
   // The action of door leaves is confined to the clear opening. Both
   // aisles meet the same floor as the central concourse.
   opening(-32.787,32.787,door,gateSize,(a,b)=>ribbon(20.493,a,20.493,b,0,.276,U-.324,white,'tile'))
   gate(20.493,door,-90,gateSize)
   B(20.493,(8.989+2.768)/2,door,.269,8.989-2.768,gateSize,white,'tile')
   for(let h of [0,L]){
    const facing=(a,b)=>{
     const m=(a+b)*.5
     B(20.701,h+2.105,m,.129,4.256,b-a+.008,white)
     B(20.779,h+.094,m,.032,.181,b-a,liner,'s')
    }
    if(h===0)opening(-32.766,32.766,door,gateSize,facing)
    else facing(-32.766,32.766)
   }
   B(20.701,3.476,door,.129,1.382,gateSize,white)
   for(let s of [-1,1])place(0,0,s*32.73,0,()=>{
    for(let j=0;j<4;j++){
     const x=(j-1.5)*3.744-.357
     B(x,4.467,0,3.641,9.014,.179,white,'sky')
     for(let q of [-1,0,1])B(x+1.18*q,4.373,-.146*s,.063,8.724,.09,dark)
     for(let y of [1.011,2.277,3.43,4.766,6.127,7.442])B(x,y,-.138*s,3.646,.071,.113,ink)
     for(let k of [-1,1])B(x+k*1.86,4.433,-.32*s,.804,9.26,.631,white,'tile')
    }
    B(-14.06,4.527,0,12.962,9.083,.223,plaster,'tile')
    if(s!==sgn)B(13.883,4.514,0,13.325,9.065,.236,plaster,'tile')
    else{
     opening(7.228,20.536,across,gateSize,(a,b)=>ribbon(a,0,b,0,0,.289,U-.321,white,'tile'))
     B(across,5.909,0,gateSize,6.326,.289,white,'tile')
     gate(across,0,s>0?0:180,gateSize)
    }
    for(let k of [-1,1]){
     C(k*6.95,1.071,-s*1.035,.133,2.123,iron,'s')
     C(k*6.95,2.194,-s*1.035,.186,.212,white)
     B(k*6.95,1.129,-s*1.035,.589,.259,.542,ash,'s')
    }
   })
   if(side){
    // Seating visible on the inside of the water hall from the first turn.
    B(18.379,1.43,0,4.274,2.886,46.914,plaster,'tile')
    wall(18.379,0,4.274,46.915)
    for(let j=0;j<5;j++){
     const x=16.246+j*.828,h=2.782+j*.376
     B(x+.327,.5*h,0,.869,h,46.406,white,'tile')
     B(x+.315,h,0,.837,.118,46.557,ash)
     for(let i=0;i<68;i++){
      if(i%17>14)continue
      let z=(i-33.5)*.677
      B(x+.196,h+.178,z,.436,.169,.571,'#6b8d9f')
      B(x+.456,h+.336,z,.053,.421,.589,'#9cafb3')
     }
    }
    for(let j=-21;j<=21;j++)C(15.943,3.336,j*1.106,.043,1.211,steel,'s')
    for(let h of [2.809,3.106,3.449,3.831])pipe(15.946,h,-23.34,15.946,h,23.34,.036)
    for(let k of [-1,1]){
     C(15.038,.307,k*12.509,.189,.472,'#812122')
     C(15.038,.605,k*12.509,.121,.198,iron,'s')
    }
   }else{
    for(let j=-7;j<=7;j++){
     let z=j*4.052
     if(abs(z-door)<2.63)continue
     B(20.277,4.583,z,.453,8.986,.647,white,'tile')
     B(20.306,1.768,z-1.935,.274,.089,3.553,liner)
    }
   }
   for(let i=-4;i<=4;i++){
    let z=i*7.048
    B(0,8.383,z,41.097,.574,.659,'#35373b')
    B(0,8.096,z,41.117,.066,.788,iron,'s')
    for(let s of [-1,1]){
     B(14.296*s,8.212,z,3.812,.302,.875,ink)
     for(let j=0;j<4;j++){
      const x=s*(13.438+.572*j)
      B(x,7.986,z,.383,.343,.36,dark,'s',0,0,-27*s)
      O(x,7.846,z,.127,.063,.138,'#fff9e4','spot')
     }
    }
   }
   for(let i=-2;i<=2;i++){
    const x=7.549*i
    B(x,8.579,0,.467,.635,65.623,'#292b2e')
    for(let j=-4;j<=4;j++){
     if(i===2)continue
     B(x+3.817,8.662,j*7.035+3.502,6.227,.131,5.62,'#dbdbd9','absorb')
    }
   }
   B(0,9.01,0,41.1,.297,65.614,'#28282f')
   for(let s of [-1,1]){
    B(15.788*s,7.827,0,.257,.217,65.664,iron,'s')
    for(let j=-8;j<=8;j++){
     const z=j*3.776
     pipe(15.789*s,7.837,z,15.789*s,8.617,z,.031,nickel)
     B(15.779*s,7.661,z,.594,.177,.388,ink)
     B(15.779*s,7.574,z,.492,.021,.274,'#ffefdb','spot')
    }
   }
  })
 }
 section=zones[0]

  // Playing courts are all on the third level. The clear span of the high
 // roof is carried by steel trusses, not posts placed on the playing lines.
 const gameDoor=[14.665,-21.265]
 function paint(x,z,x2,z2,w=.048,ink=white,y=.016){
  between(x,z,x2,z2,l=>B(0,y,0,l+.003,.008,w,ink))
 }
 function ring(x,z,r,lo,hi,c=white,w=.049,y=.016){
  let n=Math.ceil((hi-lo)*r/.427)
  for(let i=0;i<n;i++){
   let a=lo+(hi-lo)*i/n,b=a+(hi-lo)/n
   paint(x+cos(a)*r,z+sin(a)*r,x+cos(b)*r,z+sin(b)*r,w,c,y)
  }
 }
 function stripes(half,len,c=white,w=.05){
  for(let s of [-1,1]){
   paint(half*s,-len,half*s,len,w,c)
   paint(-half,len*s,half,len*s,w,c)
  }
 }
 function basket(){
  const paintBlue='#255b98',deep='#1b4673',line='#faf5e8'
  stripes(7.5,14,line)
  ring(0,0,1.809,0,2*pi)
  paint(-7.635,0,7.635,0)
  for(let s of [-1,1])place(0,0,0,s<0?180:0,()=>{
   B(0,.012,11.102,4.901,.009,5.789,paintBlue,'rb')
   paint(-2.444,8.202,2.444,8.202,.055,line,.025)
   for(let k of [-1,1]){
    paint(k*2.45,8.224,k*2.45,14,.055,line,.025)
    paint(k*6.61,11.053,k*6.61,14)
    for(let t of [9.02,9.889,10.739,11.58])paint(2.476*k,t,2.524*k,t,.221,line)
   }
   ring(0,12.431,6.75,-pi+.204,-.204)
   ring(0,8.19,1.798,-pi,0,line,.055,.026)
   ring(0,12.431,1.233,-pi,0,line,.048,.027)
   for(let i=0;i<11;i++)ring(0,8.19,1.796,(i+.141)*pi/11,(i+.582)*pi/11,line,.049,.024)
   // Padded upright, hinged outriggers, glass backboard and an open net.
   B(0,.409,14.939,.987,.809,1.235,deep)
   B(0,1.431,14.597,.681,1.654,.354,paintBlue)
   B(0,.765,14.862,.711,.063,.74,liner)
   wall(0,14.957,1.012,1.372)
   for(let k of [-1,1]){
    B(k*.368,.166,15.41,.143,.193,.177,iron,'s')
    pipe(.234*k,.674,15.171,.229*k,3.539,14.756,.097,iron,'s',true)
    pipe(.227*k,2.114,14.689,.273*k,3.361,12.965,.104,dark,'m',true)
    pipe(.216*k,3.413,14.861,.239*k,3.413,12.968,.112,dark,'m',true)
    B(.877*k,3.475,12.876,.054,1.096,.064,line)
    B(.273*k,3.263,12.837,.037,.451,.029,line)
   }
   B(0,3.469,12.877,1.794,1.049,.035,'#9cc1ce','glass')
   for(let h of [2.935,4.003])B(0,h,12.877,1.798,.051,.052,line)
   for(let h of [3.056,3.479])B(0,h,12.831,.581,.031,.029,line)
   B(0,3.015,12.747,.123,.112,.204,'#bc491b')
   primitive('t',0,3.053,12.452,.229,.229,.207,'#e25121','m',0,90)
   for(let i=0;i<13;i++){
    const a=i*pi*2/13,b=(i+1.891)*pi*2/13
    for(let j of [-1,1])pipe(.217*cos(a),3.03,12.452+.217*sin(a),.145*cos(a+(b-a)*j),2.661,12.452+.145*sin(a+(b-a)*j),.0051,white,'m')
   }
  })
 }
 function netPitch(tennis,index){
  const w=tennis?5.485:3.05,l=tennis?11.887:6.7,h=tennis?1.071:1.551
  const finish=tennis?'#4477a9':index%2?'#4a897b':'#4e8c7a'
  B(0,.006,0,2*w+.662,.011,l*2+.685,finish,'rb')
  stripes(w,l,white,.046)
  for(let k of [-1,1]){
   const x=k*(w-(tennis?1.368:.462)),z=(tennis?6.399:1.984)*k
   paint(x,-l,x,l,.042)
   paint(-w,z,w,z,.046)
   paint(0,z,0,tennis?0:l*k,.044)
   if(!tennis)paint(-w,(l-.761)*k,w,(l-.761)*k)
   B(k*(w+.146),.113,0,.254,.204,.388,'#275244')
   C(k*(w+.167),h*.5,0,.021,h,dark)
  }
  B(0,h-.035,0,w*2+.284,.073,.028,white)
  let low=h-(tennis?1.016:.741)
  for(let j=0;j<10;j++)B(0,low+(h-low)*j/10,0,(w+.145)*2,.006,.015,'#394349')
  for(let j=-33;j<=33;j++)B(j*(w+.11)/33,(h+low)/2,0,.009,h-low,.011,iron)
  wall(0,0,(w+.186)*2,.053)
 }
 function rig(){
  const swatches=['#458477','#6a9c59','#86bb42','#a3c849','#bccc37','#e0cd39','#e6bb32','#eeb733','#ffa330','#ff8f2f','#ed6539','#ea502d','#e94732']
  B(0,10.973,0,41.131,.112,65.635,'#615f5c','absorb')
  for(let j=-31;j<=31;j++)B(0,10.901,j*1.033,41.02,.116,.073,'#45494c','s')
  for(let i=-4;i<=4;i++){
   const z=i*8.05
   for(let y of [8.909,10.617]){
    B(0,y,z,40.925,.139,.324,ink,'s')
    B(0,y-.072,z,40.892,.087,.42,iron,'s')
   }
   for(let k=-10;k<10;k++){
    pipe(k*2.024,8.909,z,k*2.024+1.012,10.617,z,.085,iron,'s')
    pipe(k*2.024+1.012,10.617,z,(k+1)*2.024,8.909,z,.085,iron,'s')
   }
   if(i>=4)continue
   for(let k=0;k<21;k++){
    let x=(k-10)*1.785,p=Math.floor(k*12.99/21),tint=swatches[p]
    B(x,9.466,z+4.025,.406,.868,6.941,tint,'absorb',0,0,15)
    B(x-.269,9.468,z+4.025,.098,1.032,6.943,tint,'m',0,0,-16)
    for(let f of [1.024,7.013])pipe(x,9.527,z+f,x,10.93,z+f,.016,iron,'s')
   }
   for(let pos of [-16.521,-8.262,0,8.262,16.521]){
    B(pos,8.623,z,.544,.437,.518,'#454349')
    B(pos,8.394,z,.528,.045,.488,'#fefef9','spot')
    for(let k of [-1,1])B(pos+k*.143,8.359,z,.016,.014,.486,ink)
   }
  }
 }
 for(let side of [0,1]){
  section=init(side?'三层 · 篮球馆':'三层 · 羽毛球和网球馆',(x,z,y)=>{
   const [u,v]=spotFor(side)(x,z)
   return y>L-.216&&abs(v)<53.616&&u<57.641
  })
  wing(side,()=>place(0,U,0,0,()=>{
   const z=gameDoor[side]
   slab(-20.55,-32.885,20.529,32.824,0,.321,'#dcbb8b','oak')
   for(let s of [-1,1]){
    for(let y of [1.214,7.487])B(0,y,s*32.755,41.114,y<2?2.432:10.115,.278,y<2?'#37639d':'#c19b72',y<2?'m':'absorb')
    for(let i=-4;i<=4;i++)B(i*4.148,7.012,s*32.606,1.721,1.831,.077,'#363739','absorb')
    for(let t of [-1,1]){
     B(18.316*t,.939,31.966*s,.751,1.866,.52,'#e5e4df')
     B(18.316*t,1.488,31.683*s,.661,.44,.079,ash)
     for(let j=0;j<7;j++)B(18.311*t,.784+j*.092,31.681*s,.589,.02,.03,liner)
     wall(18.316*t,31.966*s,.751,.52)
    }
    let wallSpan=(l,r)=>{
     const length=r-l
     B(20.407*s,1.224,(l+r)/2,.211,2.448,length,'#3766a1')
     B(20.46*s,2.452,(l+r)/2,.356,.091,length,'#cdac83')
     B(20.461*s,7.048,(l+r)/2,.207,9.198,length,'#d3b087','absorb')
    }
    if(s>0)opening(-32.713,32.713,z,gateSize,wallSpan)
    else wallSpan(-32.713,32.713)
    for(let j=-7;j<=7;j++){
     B(s*20.296,7.123,j*4.103,.096,1.936,2.324,ink,'absorb')
     for(let r of [-1,1])B(s*20.199,7.123,j*4.103+.581*r,.054,1.912,.031,iron,'s')
     B(s*20.193,7.123,j*4.103,.027,.041,2.343,ash,'s')
     B(s*20.292,.13,j*4.103,.037,.113,.276,j%3?'#d9dce3':'#9ddbb6','lit')
    }
   }
   gate(20.464,z,-90,gateSize,true)
   B(20.463,7.071,z,.219,8.964,gateSize,'#cca479','absorb')
   // Keep the blue impact padding inside the hall. The gallery side is
   // a pale, uninterrupted lining with an aluminium kick strip.
   const a=ends[side]
   opening(-32.712,32.712,z,gateSize,(l,r)=>{
    B(20.667,2.136,(l+r)/2,.091,4.295,r-l+.004,plaster)
    B(20.72,.087,(l+r)/2,.038,.18,r-l+.005,ash,'s')
   })
   B(20.671,3.436,z,.092,1.429,gateSize,plaster)
   B(4.111,2.136,32.946*a,32.803,4.312,.097,white)
   B(4.116,.091,33.005*a,32.788,.177,.023,ash,'s')
   rig()
   if(side){
    for(let x of [-9.101,9.101])for(let z of [-15.884,15.884])place(x,0,z,0,basket)
   }else{
    place(0,0,-24.651,90,()=>netPitch(true,0))
    for(let j=0;j<5;j++)for(let k=0;k<3;k++)place((j-2)*7.293,0,-8.016+k*15.934,0,()=>netPitch(false,k+j))
   }
  }))
 }
 section=zones[0]

  // The track entrance faces an L-shaped pair of locker corridors.
 // The enclosed changing rooms are not part of the public walk.
 section=init('田径场门厅与更衣区外廊',(x,z,y)=>x<17&&z> -17&&y<7.465)
 for(let j=0;j<167;j++){
  let z=8.24+.244*j,cut=z<20.5?-49.2:-49.2+Math.sqrt(max(0,28.7**2-(49.2-z)**2))
  let w=-8.211-cut
  B(cut+w*.5,4.168,z,w,.164,.069,liner,'s')
  if(j%8===3)for(let i=1;i<w/4.27;i++)lineLamp(cut+i*4.128,4.113,z,2.342,.119)
 }
 B(-28.741,4.36,14.562,40.988,.208,12.468,'#27272c')
 B(-14.731,4.367,34.878,12.968,.206,28.392,ink)
 function wingSign(x,z,a,tone='M'){
  place(x,0,z,a,()=>{
   const primary=tone==='M'?'#5c9282':'#ca7e74'
   B(0,1.703,-.121,1.797,3.44,.215,white,'tile')
   wall(0,0,1.843,.217)
   B(-.543,1.627,.018,.073,3.162,.043,primary)
   label(tone,.133,1.711,.016,.773,.698,primary,0,null,700)
   for(let s of [-1,1])pipe(.119+.292*s,1.437,.012,.139,.651,.012,.087,primary,'m',true)
   C(.157,2.393,.054,.132,.341,primary,'m')
  })
 }
 function access(x,z,a,bays=3){
  place(x,0,z,a,()=>{
   for(let i=0;i<=bays;i++){
    let s=(i-bays/2)*1.332
    B(s,.456,0,.236,.912,1.176,nickel,'s')
    B(s,.094,0,.263,.184,1.221,iron,'s')
    B(s,.955,0,.217,.092,1.146,dark,'s')
    for(let t of [-1,1]){
     B(s,.947,.596*t,.141,.051,.023,green,'lit')
     B(s,.989,.399*t,.144,.034,.209,'#2c3d43')
     B(s,1.014,.397*t,.118,.019,.091,'#83bde5','lit')
     O(s,.721,.603*t,.044,.044,.016,'#171f28')
    }
    wall(s,0,.28,1.233)
   }
  })
 }
 // Keep a public crosswalk on the two outer ends of the lobby. The
 // locations and boundaries of the screened areas are approximate.
 B(-38.027,1.997,12.082,22.228,4.095,7.589,'#d7b489','slat')
 B(-12.017,1.996,37.88,7.541,4.087,22.37,'#d4ad7f','slat')
 wall(-38.027,12.082,22.237,7.589)
 wall(-12.017,37.88,7.544,22.376)
 for(let j=-9;j<=9;j++){
  B(-38.062+j*1.133,1.999,15.891,.014,3.98,.016,horn)
  B(-15.818,1.953,37.82+j*1.138,.025,3.907,.016,horn)
 }
 B(-27.301,1.68,12.158,.214,3.362,7.203,'#45725c','tile')
 B(-12.149,1.681,27.102,7.264,3.362,.367,'#af6d67','tile')
 wingSign(-27.501,16.009,0)
 wingSign(-16.004,27.353,90,'W')
 plinth(-30.665,18.103,0,4.255,true)
 roundLeaf(-32.994,18.16,.248)
 {
  B(-47.562,1.621,18.364,2.458,3.24,2.412,horn,'slat')
  B(-18.376,1.622,47.618,2.41,3.239,2.322,horn,'slat')
 }
 wall(-47.562,18.364,2.458,2.412)
 wall(-18.376,47.618,2.41,2.322)
 access(-24.041,23.984,45)
 for(let i of [0,1,2]){
  B(-41.831+i*2.291,.212,17.016,1.865,.409,.533,wood,'oak')
  wall(-41.832+i*2.291,17.016,1.865,.521)
 }
 for(let z of [31.016,37.916,44.659])roundLeaf(-16.691,z,.242)
 B(-49.127,6.813,14.35,.251,13.661,12.362,plaster,'tile')
 B(-14.276,6.828,49.113,12.317,13.688,.274,plaster,'tile')
 // Fitness room at the end of the gallery. Stepped linear ceiling lights
 // above the orange training strip are laid out separately from the floor.
 section=init('二层 · 健身房',(x,z,y)=>y>-1&&y<U+2.556&&x<17.748&&z> -17.734)
 place(0,L,0,0,()=>{
  for(let [x1,z1,x2,z2] of [[-47.748,8.449,-18.949,21.174],[-20.712,19.043,-9.423,47.361]]){
   slab(x1,z1,x2,z2,.009,.058,'#a8afb2','rb')
  }
  slab(-45.48,13.455,-20.617,15.395,.016,.041,'#e87e24','rb')
  slab(-19.475,20.228,-17.545,46.52,.016,.051,'#f08529','rb')
  deck([[-20.617,13.455],[-17.545,16.527],[-17.545,20.228],[-19.475,20.228],[-19.475,16.537],[-20.617,15.395]],.016,.058,'#e87e24','rb')
  for(let i=0;i<145;i++){
   const x=-48.95+i*.28
   if(x> -8.283)break
   const z1=x> -20.5?49.2:49.2-Math.sqrt(max(0,28.7**2-(x+49.2)**2))
   const z2=8.299,z=(z1+z2)/2,len=z1-z2
   B(x,4.167,z,.139,.213,len,liner,'s')
   if(i%8===3&&len>3.684)grille(x,4.182,z,.139,.197)
  }
  for(let [x,z] of [[-32.8,16.4],[-16.4,32.8],[-24.6,16.4],[-16.4,24.6]]){
   B(x,2.053,z,.834,4.34,.848,plaster)
   B(x,.671,z,.851,1.344,.876,'#344468','rb')
   wall(x,z,.824,.824)
  }
  for(let [x,z,w,d] of [[-33.614,8.287,31.238,.087],[-8.328,33.507,.073,31.289]]){
   B(x,2.276,z,w,4.687,d,plaster,'tile')
   wall(x,z,w,d)
  }
  place(-14.914,0,14.893,45,()=>{
   for(let s of [-1,1]){
    B(s*4.887,1.911,0,5.122,3.882,.058,'#a4b7bd','glass')
    for(let j=0;j<4;j++)B(s*(2.347+1.693*j),1.936,0,.064,3.912,.147,dark)
    wall(s*4.874,0,5.052,.097)
   }
   B(0,3.692,0,15.714,.097,.169,ink)
   B(0,3.462,0,13.108,.021,.061,iron)
   B(0,4.172,0,15.926,.766,.192,plaster)
   for(let u of [-4.363,4.363])B(u,1.03,0,3.931,.043,.023,'#375280')
   access(0,0,0)
  })
  function treadmill(){
   for(let s of [-1,1]){
    for(let t of [-1,1])C(s*.317,.103,t*.716,.067,.193,ink)
    O(s*.322,.194,.747,.068,.092,.092,dark)
   }
   B(0,.283,0,.842,.226,1.876,'#33373c','s')
   B(0,.409,0,.617,.041,1.782,'#27292d')
   for(let i=-20;i<=20;i++)B(0,.432,i*.043,.596,.003,.006,'#3e4244')
   for(let s of [-1,1]){
    B(.379*s,.47,.077,.105,.089,1.648,iron,'s')
    pipe(.353*s,.253,-.778,.376*s,1.381,-.556,.045,ink,'s',true)
    pipe(.379*s,1.294,-.566,.379*s,1.068,.026,.041,ink)
    pipe(.364*s,1.381,-.559,.314*s,1.397,-.539,.055,nickel)
   }
   B(0,1.418,-.57,.681,.348,.128,'#26292b','m',0,-22)
   B(0,1.457,-.485,.413,.183,.022,'#2c444e','m',0,-22)
   B(0,1.343,-.463,.097,.044,.027,'#c64c42')
   for(let k=-3;k<=3;k++)B(.064*k,1.342,-.468,.036,.024,.052,k===0?'#cb593a':k===3?'#336d68':'#656668','m',0,-22)
   for(let s of [-1,1])B(.377*s,1.441,-.477,.095,.156,.076,dark)
   B(0,.514,-.794,.786,.221,.295,ink)
   wall(0,0,.899,1.901)
  }
  for(let i=0;i<9;i++)place(-25.837-i*1.587,0,19.797,179,()=>treadmill())
  for(let i=0;i<6;i++)place(-20.967,0,30.511+i*1.803,90,treadmill)
  function weights(){
   B(.427,1.162,-.645,.632,2.263,.482,'#4e5356','s')
   B(.41,1.037,-.381,.404,1.429,.029,'#26262a')
   B(.393,1.919,-.361,.423,.239,.044,'#ddddd8')
   for(let i=0;i<17;i++){
    B(.428,.397+.077*i,-.356,.423,.046,.046,iron)
    O(.414,.397+.077*i,-.319,.013,.016,.022,i===10?'#e0a322':'#303335')
   }
   for(let k of [-1,1]){
    let x=.261*k-.338
    pipe(x,.062,.841,x,.078,-.861,.091,iron,'s',true)
    pipe(x,.098,-.745,x,2.114,-.748,.049,nickel)
    pipe(x,2.133,-.742,x,2.012,.575,.067,iron,'s',true)
    pipe(x,2.012,.406,x+.228*k,1.444,.387,.036,dark)
    pipe(x+.228*k,1.446,.369,x+.228*k,1.451,.774,.033,ink)
   }
   for(let h of [1.881,1.924,1.968])B(.418,h,-.334,.263,.022,.009,h<1.937?'#626460':'#b74831')
   for(let s of [-1,1]){
    let x=-.338+s*.267
    pipe(x,.24,-.817,x,2.22,-.716,.027,iron)
    pipe(x,2.062,-.709,x+.197*s,1.412,.409,.017,steel,'s')
    C(x,2.13,.46,.059,.079,'#363b3f','s')
    C(x,2.171,.46,.043,.011,'#d4ba35')
    B(x,.072,0,.112,.102,1.148,iron,'s')
   }
   pipe(-.39,.256,-.431,-.312,.483,.517,.079,iron,'s',true)
   B(.473,.111,-.517,.687,.189,.518,iron,'s')
   B(-.36,.541,.302,.463,.151,.612,'#222625')
   B(-.36,.323,.291,.074,.564,.064,ash,'s')
   B(-.36,1.014,-.082,.51,.869,.124,'#333436','m',0,-11)
   wall(0,0,1.69,1.834)
  }
  for(let j=0;j<5;j++)place(-23.588-4.13*j,0,11.377,0,weights)
  for(let j=0;j<5;j++)place(-12.114,0,23.594+4.943*j,90,weights)
  B(-10.172,.715,17.957,1.397,1.438,.817,white,'tile')
  wall(-10.172,17.957,1.393,.82)
  for(let i=0;i<4;i++){
   const a=-19.715+i*.665,b=11.05+i*.665
   B(a,1.129,b,.886,2.273,.523,i===0?'#386699':'#d6a12e','m',45)
   wall(a,b,.796,.573,0,2.274,45)
   for(let k of [-1,1]){
    B(a+.221,k*.548+1.09,b-.221,.716,.981,.031,i===0?'#437498':'#ddb746','m',45)
    B(a+.236,k*.548+1.09,b-.236,.162,.06,.023,'#444449','m',45)
   }
  }
 })
 section=init('三层 · 圆形讲堂外墙',(x,z,y)=>y>7.895&&x<8.2&&z> -8)
 place(-19.747,U,19.731,0,()=>{
  C(0,2.143,0,8.121,4.279,wood,'slat',true)
  for(let j=0;j<147;j++){
   let b=j*2*pi/147,t=j%9===0
   B(8.149*cos(b),t?2.977:2.037,8.149*sin(b),t?.151:.037,t?2.072:4.167,t?.413:.02,t?ink:horn,'m',b/D)
  }
  lineLamp(0,4.01,0,2.891,.101)
  for(let j=0;j<34;j++)downspot(9.216*cos(j*pi/17),4.008,9.216*sin(j*pi/17))
 })
 section=zones[0]

  // A powder-coated rack next to the track, separate cradles and solid
 // kettlebells. The upper rows of glazing follow the trees on the bend.
 section=init('健身区 · 小器械',(x,z,y)=>y>1&&y<U+.15&&x<18&&z> -18)
 place(0,L,0,0,()=>{
  function station(x,z,a){
   place(x,0,z,a,()=>{
    wall(0,0,1.443,.537)
    for(let s of [-1,1]){
     for(let t of [-1,1]){
      B(.662*s,.814,.223*t,.039,1.613,.045,'#444847','s')
      B(.662*s,.073,.223*t,.073,.111,.072,dark)
     }
     B(.667*s,1.597,0,.051,.042,.489,iron,'s')
    }
    let col=['#edb735','#1c5350','#cf6233','#296585','#769453','#499ab1','#bda855','#813243']
    for(let i=0;i<4;i++){
     let h=.19+.42*i
     B(0,h,0,1.397,.032,.417,iron,'s')
     for(let s of [-1,1])B(0,h+.029,.196*s,1.395,.055,.026,ink)
     for(let j=0;j<3;j++){
      let p=(j-1)*.413,r=.133+i*.01
      O(p,h+r+.012,0,r,r,r,col[(i*3+j)%8])
      if(i<2){
       O(p,h+r*1.22,.904*r,.043,.048,.015,'#2d3131')
       primitive('t',p,h+2*r,0,.095,.088,.237,'#333636')
      }else{
       primitive('t',p,h+r+.016,0,r*1.008,r*1.008,.12,'#364449','m',24,98,0)
       O(p,h+r+.012,.978*r,.031,.041,.014,liner)
      }
     }
    }
   })
  }
  station(-27.118,12.895,90)
  station(-15.521,27.461,180)
  // Low padded step and a small bench set back from the orange strip.
  function platform(x,z,a){
   place(x,0,z,a,()=>{
    for(let s of [-1,1])B(s*.31,.066,0,.158,.108,.321,'#5e6269','s')
    B(0,.158,0,.998,.121,.389,'#38373b')
    B(0,.217,0,.923,.014,.318,'#242427')
    for(let j=-14;j<=14;j++)B(.029*j,.226,0,.008,.004,.27,'#323338')
    wall(0,0,1.005,.391)
   })
  }
  platform(-26.239,13.199,1)
  platform(-15.938,28.215,82)
  // Window beams and warm-toned exercise lighting make mitred turns.
  for(let j=0;j<3;j++){
   let d=j*3.37,z=11.167+d,x=-12.821-d
   for(let [x1,z1,x2,z2] of [[-46.569,z,x-7.764,z],[x-7.764,z,x,z+7.764],[x,z+7.764,x,45.958]]){
    between(x1,z1,x2,z2,l=>{
     B(0,4.018,0,l+.096,.104,.227,iron,'s')
     lineLamp(0,3.953,0,l+.046,.124,'#fff2d9')
    })
   }
  }
  // Narrow glazed stop, card reader and the red floor triangles.
  place(-14.914,0,14.893,45,()=>{
   for(let i=0;i<3;i++)for(let e of [-1,1]){
    let x=(i-1)*1.332,z=1.128*e
    for(let j of [-1,1])B(x+j*.048,.011,z,.134,.011,.024,'#bf4a39','m',-j*42*e)
   }
   for(let s of [-1,1]){
    B(2.401*s,1.111,.427,.018,2.187,.869,'#76a2ba','glass')
    B(2.401*s,1.114,.879,.032,2.246,.035,ink)
    B(2.377*s,1.135,.769,.045,.641,.039,iron,'s')
   }
   for(let k=0;k<4;k++){
    let u=(k-1.5)*1.332
    for(let s of [-1,1]){
     O(u,.711,.612*s,.071,.068,.018,'#205d96')
     B(u,.713,.63*s,.087,.012,.005,white)
     for(let j of [-1,1])B(u-.028*s,.713+.011*j,.632*s,.035,.011,.008,white,'m',0,0,-37*j*s)
     B(u,.949,.626*s,.076,.041,.014,green,'lit')
    }
    B(u,1.004,0,.171,.032,.207,iron,'s')
    B(u,1.027,0,.124,.014,.156,dark)
    B(u,1.036,.009,.084,.009,.088,ash)
    for(let s of [-1,1])B(u+.13*s,.738,.257,.033,.309,.651,'#7daec9','glass')
   }
  })
  // The same card-sized switches and power points repeat on each pier.
  for(let [x,z] of [[-32.8,16.4],[-16.4,32.8],[-24.6,16.4],[-16.4,24.6]]){
   for(let t of [-1,1]){
    B(x+.43*t,.301,z,.037,.096,.168,'#ada490','s')
    for(let k of [-1,1])B(x+.451*t,.307,z+.053*k,.007,.032,.008,dark)
    B(x,2.056,z+.429*t,.382,.502,.017,'#b0b5b4')
    B(x,2.056,z+.441*t,.37,.479,.019,'#efede4')
    B(x,2.181,z+.453*t,.271,.147,.004,'#91b4c6')
    for(let k=0;k<6;k++)B(x,2.043-.033*k,z+.452*t,.287,.007,.008,'#a2a39c')
   }
  }
 })


  const viewpoints=[
  [10.973,-11.103,136,16.8,0],
  [-4.719,55.522,-18.428,1,0],
  [-20.997,14.383,178.3,1.6,L],
  [1.37,31.335,21.943,6.177,U],
  [-23.238,-7.841,-119.541,7.878,U],
  [-27.116,27.361,-41.573,8.027,0],
  [2.817,12.757,174.216,1.572,L],
  [-53.914,1.063,-66.173,2.714,0]
 ]
 let currentAngle=0
 function stand(id=info[2]<710?5:0){
  if(id<0)id=(currentAngle+1)%viewpoints.length
  const [x,z,yaw,pitch,level]=viewpoints[id]
  currentAngle=id
  player={x,z,yaw,pitch,level}
  dirty=true;clearKeys()
 }
 function within(walk,x,z){
  let n=walk.length,b=false
  for(let i=0,j=n-1;i<n;j=i++){
   const [a,c]=walk[i],[e,d]=walk[j]
   if((c>z)!==(d>z)&&x<(e-a)*(z-c)/(d-c)+a)b=!b
  }
  return b
 }
 function atriumSurface(x,z,level){
  if(x< -49.026||x>=24.371||z>49.032||z<= -24.391)return -1
  const pass=within(behind,x,z),court=within(square,x,z)
  if(!pass&&!court)return -1
  if(court&&x>1&&z< -1&&hypot(41-x,41+z)<41.282||pass&&hypot(x+49.2,z-49.2)<28.992)return -1
  const [u,t]=stairLocal(x,z)
  if(abs(t)<=land+.137&&abs(u)<hw+.212){
   if(abs(u)>hw-.211)return -1
   const h=stairY(t),s=abs(level-h)<abs(level-h-L)?h:h+L
   if(abs(s-level)<.183)return s
   if(level<U-.016)return -1
  }
  if(abs(u)<hw-.193&&abs(t)<=8.859&&abs(t)>=land-.163)return level
  if(level>1&&within(mainVoid,x,z))return -1
  if(pass&&level>U-.05&&hypot(x+19.747,z-19.731)<8.487)return -1
  if(level<.01)for(let {inner} of sportLinks17){
   const [u,v]=sportUV17(inner,x,z)
   if(abs(u)<3.023&&v>.16&&v<.899&&abs(u)>.772)return -1
  }
  return level
 }
 function wingSurface(x,z,y,side){
  const [u,v]=spotFor(side)(x,z)
  if(u<= -20.107||u>20.512||abs(v)>32.811)return -1
  if(y===L)return -1
  if(y===0&&abs(u-swimLine(side))<12.835&&abs(v)<25.595)return -1
  if(y===U){
   if(u>19.954&&abs(v-gameDoor[side])>gateSize*.5-.216||abs(v)>32.137)return -1
  }else{
   if(u>20.054&&abs(v-mainGate[side])>gateSize*.5-.225)return -1
   if(abs(v)>32.301&&(ends[side]*v<0||abs(u-endGate[side])>gateSize*.5-.217))return -1
  }
  return y
 }
 function floorAt(x,z){
  let y=player.level||0,f=clamp(Math.round(y/L),0,2)*L
  if(!isFinite(x+z)||max(abs(x),abs(z))>57.32)return -1
  let [u,v]=stairLocal(x,z)
  if(abs(v)<land+.121&&abs(u)<hw+.241){
   let h=stairY(v)
   if(abs(y-h)>.194&&abs(y-L-h)<.197)h+=L
   if(abs(y-h)<.194&&abs(u)<hw-.226)return h
   if(f<U||abs(y-U)>.1)return -1
  }
  if(x< -16.4&&z<=8.2)f=wingSurface(x,z,f,0)
  else if(z>=16.4&&x>= -8.2)f=wingSurface(x,z,f,1)
  else f=atriumSurface(x,z,f)
  if(f<0||abs(f-y)>.198)return -1
  for(let [a,b,w,d,lo,hi,c,s] of bound){
   if(f+.012<lo||f>hi+.023)continue
   let x0=x-a,z0=z-b
   if(abs(x0*c+z0*s)<w&&abs(z0*c-x0*s)<d)return -1
  }
  return f
 }
 function locate(){
  const {x,z,level:y}=player,number=Math.round(y/L),s=number===2
  if(abs(y-number*L)>.077)return '综合体育馆 · 中庭楼梯'
  let name='中庭'
  if(x< -16.4&&z<8.2)name=s?'羽毛球与网球馆':'训练池'
  else if(x> -8.2&&z>16.4)name=s?'篮球馆':'游泳馆'
  else if(x< -8.2&&z>8.2)name=s?'圆形讲堂外廊':number?'健身房':'游泳馆门厅'
  else if(number)name='中庭回廊'
  return '综合体育馆 · '+(number+1)+'F '+name
 }
 function plot(){
  const {x,z,yaw,level:h}=player
  mini.save();mini.fillStyle='#d2dcdf';mini.fillRect(0,0,330,330)
  mini.translate(165,165);mini.scale(4.94,4.94);mini.translate(-x,-z)
  const fill=(p,c)=>{mini.fillStyle=c;mini.beginPath();for(let pt of p)mini.lineTo(...pt);mini.closePath();mini.fill()}
  const line=(p,q,w,d,c)=>{mini.fillStyle=c;mini.fillRect(p,q,w,d)}
  fill(square,'#f3ede1');fill(behind,'#f6ecdf')
  if(h>L-.1)fill(mainVoid,'#bfcbcf')
  for(let s of [0,1]){
   mini.save()
   if(!s)mini.translate(-36.9,-24.6)
   else{mini.translate(24.6,36.9);mini.rotate(-pi/2)}
   line(-20.5,-32.8,41,65.6,abs(h-L)<1?'#bac4c9':'#e3d6c2')
   if(h<L-.08){
    line(swimLine(s)-12.5,-25,25,50,'#70c4d4')
    for(let i=1;i<=9;i++)line(swimLine(s)-12.47+2.5*i,-25,.07,50,'#e3f1eb')
   }else if(h>U-.128){
    mini.fillStyle=s?'#bd9063':'#658c7a'
    mini.strokeStyle='#fff';mini.lineWidth=.172
    const n=s?2:5,m=s?2:3
    for(let i=0;i<n;i++)for(let j=0;j<m;j++){
     let u=-18+36*i/n+.394,v=(s?-31:-16)+j*(s?31:16)+1
     mini.fillRect(u,v,36/n-1,s?28.7:13.93);mini.strokeRect(u,v,36/n-1,s?28.7:13.93)
    }
   }
   mini.restore()
  }
  for(let [u,v,w,d,l,t,c,s] of bound)if(h>=l&&h<=t+.01){
   mini.save();mini.translate(u,v);mini.rotate(Math.atan2(s,c));line(-w,-d,w*2,d*2,'#7b7872');mini.restore()
  }
  mini.save();mini.translate(ax,-ax);mini.rotate(-pi/4)
  for(let j=-13;j<=13;j++)line(-1.22,j*.317,2.43,.194,'#895524')
  mini.restore();mini.restore()
  mini.save();mini.translate(165,165);mini.rotate(yaw*D)
  mini.fillStyle='#2074bd40';mini.beginPath();mini.moveTo(0,0);mini.arc(0,0,105,-.65,.65);mini.fill()
  mini.beginPath();mini.moveTo(15,0);mini.lineTo(-9,-10);mini.lineTo(-6,0);mini.lineTo(-9,10);mini.closePath()
  mini.fillStyle='#1569b7';mini.strokeStyle='#fff';mini.lineWidth=3;mini.fill();mini.stroke();mini.restore()
 }

  // Three contact-shadow layers in the same XZ projection as the stair
 // solver. Cast the silhouettes of fixed furniture once, in floor space.
 function contactTex(){
  const w=1024,h=w*3,buf=canvas(w,h),raw=buf.getContext('2d')
  raw.fillStyle='#000';raw.fillRect(0,0,w,h)
  for(let i=0;i<3;i++){
   const y=i*L
   raw.save();raw.translate(w/2,w*(i+.5));raw.scale(w/120,w/120)
   for(let [x,z,r,d,lo,hi,c,s] of bound){
    if(y<lo-.041||y>hi+.017)continue
    raw.save();raw.translate(x,z);raw.rotate(Math.atan2(s,c))
    let margin=min(.172,r-.094,d-.094)
    raw.fillStyle=hi-lo>1.9?'#eee':'#989898'
    raw.fillRect(-r+margin,-d+margin,2*(r-margin),2*(d-margin))
    raw.restore()
   }
   raw.strokeStyle='#f6f6f6';raw.lineWidth=.391
   for(let pts of [front,back]){
    raw.beginPath()
    for(let [x,z] of pts)raw.lineTo(x,z)
    raw.stroke()
   }
   raw.lineWidth=.58
   raw.strokeRect(-57.4,-57.4,41,65.6);raw.strokeRect(-8.2,16.4,65.6,41)
   raw.translate(ax,-ax);raw.rotate(-pi/4)
   raw.fillStyle='#656565'
   raw.fillRect(-1.225,-4.397,2.45,8.794)
   raw.restore()
  }
  const out=canvas(w,h),c=out.getContext('2d')
  c.fillStyle='black';c.fillRect(0,0,w,h)
  c.globalCompositeOperation='lighter'
  for(let [blur,a] of [[1.7,.333],[4.18,.343],[9.741,.227],[19.63,.164]]){
   c.filter='blur('+blur+'px)';c.globalAlpha=a
   c.drawImage(buf,0,0)
  }
  return new T.CanvasTexture(out)
 }
 const nearShade=contactTex()

  const typeGroup=meshAll()
 for(let link of sportLinks17)link.interior=gymDisplay17(root,link,link.inner)
 const env=new T.HemisphereLight(0xeff6ff,0xffebd8,1.847)
 const keylight=new T.DirectionalLight(0xfff0dc,1.247)
 keylight.position.set(-23.877,36.19,3.982)
 sc.add(env,keylight)
 sc.background=new T.Color('#91bedd')
 const rt=new T.WebGLRenderTarget(1,1,{type:float17?T.HalfFloatType:T.UnsignedByteType})
 let time=-1,sceneMode=-1
 function lighting17(x,z,level){
  if(time!==dialMinute17){
   time=dialMinute17
   const f=day.value
   sunRay.value.copy(sunlight17.value)
   env.intensity=1.61-.334*f
   keylight.color.copy(sun.color).lerp(new T.Color('#fff6eb'),.385)
   keylight.intensity=1.753-1.182*f
   keylight.position.set(sunRay.value.z*.681,max(.414,sunRay.value.y),-sunRay.value.x*.719)
   sc.background.copy(scene.background)
  }
  for(let {group,predicate} of zones)group.visible=predicate(x,z,level)
 }
 function lookIn17(c,target){
  lighting17(c.position.x,c.position.z,0)
  wetPlane.value=-15;duringMirror.value=0
  if(c.near<6.107){
   viewport.value.set(target.width,target.height)
   reflectFloor17(c,0)
  }
  renderer.setRenderTarget(target)
  renderer.render(sc,c)
 }
 function drawHall(){
  const {x,z,level,yaw,pitch}=player,y=level+1.621
  lighting17(x,z,level)
  cam.near=.036;cam.far=176
  const threshold=level>.12?4:Math.min(...sportLinks17.map(({inner})=>hypot(x-inner.x,z-inner.z)))
  cam.fov=66+7*blend17(.985,3.97,threshold)
  cam.position.set(x,y,z)
  cam.lookAt(x+cos(yaw*D)*cos(pitch*D),y+sin(pitch*D),z+sin(yaw*D)*cos(pitch*D))
  cam.updateProjectionMatrix();cam.updateMatrixWorld(true)
  sportSight17(true)
  renderer.getDrawingBufferSize(viewport.value)
  const f=Math.round(level/L),H=L*f
  const pool=f===0&&(x< -16.11&&z<8.91||x> -8.36&&z>15.165)
  if(abs(level-H)<.145)reflectFloor17(cam,pool?-.073:H)
  else wetPlane.value=-15
  finalPass15(sc)
 }
 function reflectFloor17(c,h){
   wetPlane.value=h
   const scale=min(1,872/viewport.value.x,517/viewport.value.y)
   rt.setSize(Math.round(viewport.value.x*scale),Math.round(viewport.value.y*scale))
   duringMirror.value=1;reflected.value=null
   root.scale.y=-1;root.position.y=wetPlane.value*2
   // Mirror the soffits and floors above, clipping only this floor.
   const save=renderer.shadowMap.needsUpdate
   renderer.shadowMap.needsUpdate=false
   renderer.setRenderTarget(rt);renderer.render(sc,c);renderer.setRenderTarget(null)
   renderer.shadowMap.needsUpdate=save
   root.scale.y=1;root.position.y=0
   duringMirror.value=0;reflected.value=rt.texture
 }
 function dispose(){
  reflected.value=null
  typeGroup.traverse(o=>{
   if(o.isMesh){o.material.map?.dispose();o.material.dispose();o.geometry.dispose()}
  })
  models.forEach(m=>{m.dispose();m.geometry.dispose()})
  nearShade.dispose();clear.dispose();skin.dispose();rt.dispose();sc.clear()
 }
 return {info,stand,drawHall,lookIn17,floorAt,locate,plot,dispose,arena17:true,viewpoints,root,bound,mezz:false}

}

function modelInterior(info){
 if(info[0]===5)return readySport17(info)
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
 if(room.library17||room.arena17){room.stand();updateInstructions()}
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
 if(room!==ii17.ready&&room!==sportAperture17.hall)room.dispose();room=null;document.body.classList.remove('atrium17')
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
  player.yaw=i===5?(x<710?223.476:43.476):q?90+q.a:i===21&&x<730?125:Math.atan2(z-faces[i][1],x-faces[i][0])/D;player.pitch=1
 }
 clearKeys();dirty=true
}
function nearDoor(){
 if(hypot(player.x-692.5813,player.z-876.3461)<3.572)return [5,'田径场侧 · 游泳馆门厅',692.5813,876.3461,'sport']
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
  if(info[0]===5&&d>3.689)continue; if(info[0]===2&&d>3.97)continue; if(info[0]===15&&d>4.338)continue; if(info[0]===14&&d>4.267)continue; if(info[0]===13&&d>6.323)continue; if(info[0]===11&&d>5.244)continue; if((info[0]===21&&d>6.372)||(info[0]===20&&d>4.684)||(info[0]===6&&d>4.494))continue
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
  if(room.arena17){
   el('floor').textContent=room.locate()
   room.plot()
   el('needle').setAttribute('transform','rotate('+(1.524-player.yaw)+' 25 25)')
   btn.hidden=true
   for(let p of pins)p.b.hidden=true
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
