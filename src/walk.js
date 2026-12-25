const spots=[
 ['二号交叉学科楼',1138,345,27,1173,401,'北侧科研区，南面隔着草地与一号交叉学科楼相望。','二交 交叉二号楼 交叉二 2号交叉学科楼 计算机 二叉 二号楼'],
 ['一号交叉学科楼',1162,512,27,1167,559,'位于上海数学中心东北侧，东面是林太珏环境楼。','一交 交叉一号楼 交叉一 1号交叉学科楼 一叉 一号楼'],
 ['物理科研楼',1036,460,24,1063,505,'从图书馆向北过桥，科研楼群位于河的东侧。','物理楼'],
 ['生命科学学院科研楼',985,358,23,996,441,'位于物理科研楼西北侧，几栋楼围合出中央庭院。','生科楼 生命科学楼 生科院'],
 ['林太珏环境楼',1273,503,23,1264,539,'在一号交叉学科楼以东，靠近校区东侧。','环境科学楼 环境楼'],
 ['先进材料楼',1290,432,22,1284,469,'位于化学楼和林太珏环境楼之间。','材料楼'],
 ['融合创新二号楼',895,460,29,856,493,'位于河道西岸，西北侧是温室。','融创二号科研楼 融创二号楼 融创2号楼'],
 ['智华楼',761,654,20,750,689,'又称 B 教学楼，向东经连廊可到 A 教学楼。','B教学楼 教学B楼'],
 ['江湾食堂',738,737,18,714,771,'位于智华楼南面，靠近田径场。','南食堂 第一食堂'],
 ['江湾北食堂',891,347,13,865,375,'宿舍区西南角，靠近河道。','第二食堂 江湾第二食堂'],
 ['发育生物所实验动物房',1032,252,14,1018,285,'位于校区北侧，靠近四号门。','发育生物学研究所'],
 ['温室',834,425,15,808,400,'位于融合创新二号楼西北侧，临近河岸。','暖房'],
 ['1 号宿舍楼',900,298,43,922,317,'北区宿舍，靠近江湾北食堂。','一号宿舍 北一'],
 ['2 号宿舍楼',935,250,43,955,229,'北区宿舍，靠近校园北侧河道。','二号宿舍 北二'],
 ['3 号宿舍楼',944,329,43,963,347,'北区宿舍，位于北食堂东北方向。','三号宿舍 北三'],
 ['4 号宿舍楼',966,275,43,988,295,'北区宿舍，靠近四号门。','四号宿舍 北四'],
 ['综合保障楼',925,968,11,919,938,'位于校园南侧，靠近三号门。','保障楼'],
 ['数学中心专家楼',822,1075,9,824,1101,'位于月湖南岸。','专家楼'],
 ['江湾生活园区',355,868,22,384,899,'位于校园西南侧的公寓区。','公寓区 学生公寓 老生活园区'],
 ['中心广场',918,642,2,930,663,'广场居中，西北侧是法学楼，东北侧是图书馆。','圆形广场 喷泉'],
 ['韶华大道',1035,712,2,1077,737,'连接正门与中心广场的林荫大道，北侧临日湖。','主干道']
]
const starts=[[910,655],[907,655],[929,655],[1051,691],[1136,773],[713,959],[807,714],[1076,585],[732,958],[690,832],[864,781],[1280,413],[910,655]]
const faces=[[980,623],[966,627],[872,617],[1054,632],gate,[716,898],[818,676],[1074,567],[709,1013],[632,827],[896,778],[1286,388],[980,623]]
const aliases={6:'教学A楼',11:'化学高分子楼',4:'1号门 一号门'}
for(let [name,x,z,h,sx,sz,desc,other] of spots){
 aliases[sites.length]=other
 starts.push([sx,sz]);faces.push([x,z])
 sites.push([name,h>3?'tower':'map',[x,z,h],[x,z,h*.31,h>24?209:151,106,27],desc])
}
faces[13]=[1169,358];faces[14]=[1163,532];faces[16]=[980,415]
const held=new Set(),directory=el('directory'),search=el('search'),mini=el('mini').getContext('2d'),walk=el('walk')
let lockRequested=false,drag=null,walkIndex=0
const touch=()=>matchMedia('(pointer:coarse)').matches
const paceSteps16=[.25,.5,.75,1,1.25,1.5,2,3,4]
 let paceIndex16=3
 function sprint16(){return held.has('ShiftLeft')||held.has('ShiftRight')}
 function speed16(){return min(26,paceSteps16[paceIndex16]*(sprint16()?13:4.25))}
 function pace16(delta){
  paceIndex16=delta?clamp(paceIndex16+delta,0,paceSteps16.length-1):3
  const label='步速 '+paceSteps16[paceIndex16]+'×'
  el('rate16').textContent=label;el('rate16').setAttribute('aria-label',label+'，恢复默认步速')
  el('slower16').disabled=paceIndex16===0;el('faster16').disabled=paceIndex16===paceSteps16.length-1
 }
 for(let [id,n] of [['slower16',-1],['faster16',1],['rate16',0]]){
  el(id).onclick=e=>{pace16(n);e.currentTarget.blur()}
 }
 function handleStep16(e){
  let delta
  if(['Equal','NumpadAdd'].includes(e.code)||['+','='].includes(e.key))delta=1
  else if(['Minus','NumpadSubtract'].includes(e.code)||['-','−','_'].includes(e.key))delta=-1
  else if(['Digit0','Numpad0'].includes(e.code)||e.key==='0')delta=0
  else return false
  e.preventDefault();if(!e.repeat)pace16(delta);return true
 }
 function atriumHint18(){
  const i=clamp(Math.round(player.level/4.2),0,3),flat=abs(player.level-i*4.2)<.04
  const hint=flat?['大屏右侧上台阶','沿平台后廊上楼','两张球桌在回廊一侧','沿回廊俯看中庭'][i]:player.level<4.2?'沿台阶上学习平台':'沿楼梯到上一层'
  const text=hint+(touch()?'':'　V 照片机位　R 本层入口')
  if(el('lookHint').textContent!==text)el('lookHint').textContent=text
 }
 function updateInstructions(){
 if(room?.arena17){
  el('status').querySelector('strong').textContent='WASD 行走　1 中庭　2 泳池　3 健身房　4 球场'
  el('lookHint').textContent='V 下一视角　R 入口　E 返回室外'
  return
 }
 if(room?.library17){
  el('status').querySelector('strong').textContent=touch()?'拖动环顾':'WASD 行走　1–4 切换视角'
  el('lookHint').textContent=touch()?'沿石阶进入咖啡区':'V 中庭全景　E 返回室外'
  return
 }
 if(wingSpot17()){wingStatus17();return}
 if(room?.atrium){
  el('status').querySelector('strong').textContent=touch()?'拖动环顾 · 点击楼层切换':'WASD 行走　1–4 选层　E 返回室外'
  atriumHint18()
  return
 }
 if(northRoom17()){
  el('status').querySelector('strong').textContent=touch()?'方向键移动 · 拖动环顾':'WASD 行走　1 / 2 / 3 切换楼层'
  el('lookHint').textContent=touch()?'沿楼梯上下楼':'E 返回室外　R 回到本层入口　F 返回鸟瞰'
  return
 }
 const locked=document.pointerLockElement===map
 el('status').querySelector('strong').textContent=innerWidth<761&&!touch()?'WASD 移动':touch()?'方向键移动 · 拖动环顾':'WASD 行走　Shift 加速　0 复位'
 el('lookHint').textContent=innerWidth<761&&!touch()?'± 调速　F 返回':touch()?'点击「返回鸟瞰」退出':locked?'E 进出　M 地点　Esc 释放鼠标　F 返回':'拖动环顾或点击画面锁定鼠标　F 返回鸟瞰'
}
function lock(){
 if(autoVisit17||!walking||touch()||document.pointerLockElement||lockRequested||!map.requestPointerLock)return
 lockRequested=true
 try{map.requestPointerLock()?.catch(()=>{lockRequested=false;updateInstructions()})}
 catch{lockRequested=false;updateInstructions()}
}
function clearKeys(){held.clear();drag=null}
function relocate(i){
 escalator17.ride=null
 walkIndex=i
 let [x,z]=starts[i],[fx,fz]=faces[i]
 if(blocked(x,z)){
  outer:for(let r=1;r<40;r++)for(let a=0;a<360;a+=15){
   let [u,v]=polar(r,a,x,z)
   if(!blocked(u,v)){x=u;z=v;break outer}
  }
 }
 player={x,z,yaw:Math.atan2(fz-z,fx-x)/D,pitch:sites[i][1]==='gate'?(i===4?8:1):sites[i][1]==='lake'?2:i===22?2:i>=25&&i<=28?29:[7,11,16,18].includes(i)?22:i===4?14:i===13?15:i===44?1:i>=41&&i<=43?0:10}
 clearKeys();dirty=true
}
function setWalk(on){
 dropSky18()
 escalator17.ride=null
 if(room)leaveRoom()
 interrupt();ptr.clear();walking=on;card.hidden=true
 document.body.classList.toggle('walking',on);dialLabels17()
 walk.setAttribute('aria-pressed',on)
 walk.innerHTML=icon(on?'map':'walk')+(on?'返回鸟瞰':'第一人称')
 if(on){
  relocate(current)
  const spot=selectedStreet17?.[2]
  if(spot&&!blocked(spot[0],spot[1])){
   const [x,z,yaw,pitch]=spot
   Object.assign(player,{x,z,yaw,pitch})
  }
  updateInstructions();lock()
 }else{
  clearKeys()
  if(document.pointerLockElement===map)document.exitPointerLock()
  view=[player.x,player.z,2,225,player.yaw+180,42]
  current=0
  Array.from(dock.children).forEach((b,j)=>b.setAttribute('aria-pressed',j===0))
 }
 resize();dirty=true
}
function look(dx,dy){
 dropSky18()
 player.yaw+=dx*.145;player.pitch=clamp(player.pitch-dy*.145,-82,82);dirty=true
}
function advance(dt){
 if(directory.open||about.open||el("halls").open||document.hidden)return
 let f=Number(held.has('KeyW'))-Number(held.has('KeyS')),s=Number(held.has('KeyD'))-Number(held.has('KeyA'))
 let step=(room?.65:1)*min(.16,dt*.001)*speed16()
 if(held.has('ArrowRight')||held.has('ArrowLeft'))look((held.has('ArrowRight')?1:-1)*min(dt,100)*.67,0)
 el('pace16').classList.toggle('running',!!(f||s)&&sprint16());if(!f&&!s)return
 dropSky18()
 let a=player.yaw*D,l=step/hypot(f,s),n=max(1,Math.ceil(step/.19))
 let dx=l*(f*cos(a)-s*sin(a))/n,dz=l*(f*sin(a)+s*cos(a))/n
 for(let j=0;j<n;j++){
  if(room&&!room.north17){
   if(room.arena17&&walkSport17(dx,dz,true)){dirty=true;if(!room)break;continue}
   let y=room.floorAt(player.x+dx,player.z)
   if(y>=0){player.x+=dx;player.level=y}
   y=room.floorAt(player.x,player.z+dz)
   if(y>=0){player.z+=dz;player.level=y}
   if(room.atrium&&player.level<.02&&abs(player.x)<.885&&player.z>=ii17.back-.011&&dz>0){walkFromII17();return}
   if(!room.atrium&&!room.arena17&&abs(player.x)<2&&player.z>17&&dz>0){leaveRoom();return}
   continue
  }
  moveCampus17(dx,dz)
  if(room?.atrium||room?.arena17)break
 }
 dirty=true
}
function track(){
 let {x,z,yaw}=player
 mini.save();mini.fillStyle='#dae8cf';mini.fillRect(0,0,330,330)
 mini.translate(165,165);mini.scale(1.42,1.42)
 mini.drawImage(base,100-x,-65-z,1450,1450)
 mini.globalAlpha=.57;mini.drawImage(occ,-x,-z,1536,1280);mini.globalAlpha=1
 mini.rotate(yaw*D);mini.fillStyle='#1169ed4a';mini.beginPath();mini.moveTo(0,0);mini.arc(0,0,87,-.60,.60);mini.fill()
 mini.fillStyle='#145ed5';mini.strokeStyle='white';mini.lineWidth=3;mini.beginPath()
 mini.moveTo(15,0);mini.lineTo(-10,10);mini.lineTo(-6,0);mini.lineTo(-10,-10);mini.closePath();mini.fill();mini.stroke()
 mini.restore()
 mini.fillStyle='#16315a';mini.beginPath();mini.arc(165,24,19,0,pi*2);mini.fill()
 mini.font='bold 24px Arial';mini.fillStyle='white';mini.textAlign='center';mini.fillText('N',165,33)
}
function initWalk(){
 el('modes').hidden=false
 walk.innerHTML=icon('walk')+'第一人称'
 walk.onclick=()=>setWalk(!walking)
 el('places').innerHTML=icon('list')+'地点列表'
 el('places').onclick=openList
 directory.querySelector('button').innerHTML=icon('close')
 directory.querySelector('button').onclick=()=>directory.close()
 const list=directory.querySelector('section')
 const items=[]
 for(let i of [13,46,41,42,43,44,14,15,16,17,18,19,11,7,6,45,20,1,2,3,4,34,35,36,37,38,39,40,5,21,22,23,24,25,26,27,28,29,30,31,8,9,10,32,33,12]){
  let [name,ic]=sites[i]
  let btn=button(list,name,ic,()=>{
   directory.close()
   if(room)leaveRoom();if(walking&&i!==12){relocate(i);lock()}
   else{if(walking)setWalk(false);pickSite(i)}
  })
  items.push([btn,(name+' '+(aliases[i]||'')).toLowerCase().replace(/\s/g,''),name.toLowerCase().replace(/\s/g,'')])
 }
 function rankPlace(name,q){
  if(!q)return 0
  return name===q?0:name.startsWith(q)?1:name.includes(q)?2:3
 }
 search.oninput=()=>{
  let q=search.value.toLowerCase().replace(/\s/g,''),count=0
  const results=items.slice().sort((a,b)=>rankPlace(a[2],q)-rankPlace(b[2],q))
  const patch=document.createDocumentFragment()
  for(let [btn,keywords] of results){btn.hidden=!keywords.includes(q);if(!btn.hidden)count++;patch.append(btn)}
  list.append(patch)
  el('gateFilter16').setAttribute('aria-pressed',search.value==='校门');el('empty').hidden=count>0;list.scrollTop=0
 }
 el('gateFilter16').onclick=()=>{
    search.value=search.value==='校门'?'':'校门';search.oninput();search.focus()
  }
  search.addEventListener('input',()=>el('gateFilter16').setAttribute('aria-pressed',search.value==='校门'))
  search.onkeydown=e=>{if(e.key==='Enter'&&!e.isComposing){e.preventDefault();e.stopPropagation();list.querySelector('button:not([hidden])')?.click()}}
 document.addEventListener('pointerlockchange',()=>{lockRequested=false;clearKeys();updateInstructions();if(!walking&&document.pointerLockElement===map)document.exitPointerLock()})
 document.addEventListener('pointerlockerror',()=>{lockRequested=false;updateInstructions()})
 document.addEventListener('mousemove',e=>{if(walking&&document.pointerLockElement===map)look(e.movementX,e.movementY)})
 window.addEventListener('blur',clearKeys);document.addEventListener('visibilitychange',clearKeys)
 window.addEventListener('keyup',e=>held.delete(e.code))
 for(let b of el('pad').children){
  b.onpointerdown=e=>{e.preventDefault();b.setPointerCapture(e.pointerId);held.add(b.dataset.key)}
  b.onpointerup=b.onlostpointercapture=b.onpointercancel=()=>held.delete(b.dataset.key)
 }
}
function openList(){
 if(room)leaveRoom()
 stop();clearKeys()
 if(document.pointerLockElement===map)document.exitPointerLock()
 directory.querySelector('small').textContent=walking?'选择地点即可到达入口。':'选择地点查看近景，再点「第一人称」从附近出发。'
 search.value='';search.oninput();directory.showModal();search.focus()
}


const fronts15={
 0:[926,642,5,215,100,28],
 1:[966,628,9.3,105,162,5],2:[872,615,8.2,97,29,6],3:[1023,638,9,159,13,12],
 4:[gate[0],gate[1],7,69,31,2],5:[716,896,9.5,143,44,14],
 6:[818,683,9,67,112,8],7:[1074,572,9,79,101,8],8:[706,992,3,242,104,36],
 9:[632,825,2,194,123,51],10:[896,778,1,111,83,40],11:[1285,395,10,102,102,48],
 13:[1171,364,13,86,92,5],14:[1162,512,11,99,84,16],15:[1045,478,11,91,67,5],16:[983,418,10,99,60,43],
 17:[1273,508,11,90,103,22],18:[1290,434,12,98,103,23],
 19:[895,456,11,107,145,20],20:[763,655,8.6,62,110,9],
 21:[738,738,8,70,99,7],22:[891,347,6,82,165,13],
 23:[1032,252,8,76,111,12],24:[834,425,2,58,50,29],
 25:[900,298,18,109,144,17],26:[935,250,19,98,224,15],27:[944,329,18,98,33,13],28:[966,275,18,108,-38,15],
 29:[925,968,5,74,260,18],30:[822,1075,3.6,61,90,12],31:[340,828,9,203,112,30],
 32:[918,642,1,114,97,49],33:[1023,708,3,161,36,23]
}
for(let i in fronts15)sites[i][3]=fronts15[i]
for(let i of [25,26,27,28])sites[i][2][2]=44
sites[5][2][2]=21
Object.assign(starts,{3:[1040,695],5:[762,940],6:[806,715],7:[1071,585],8:[717,947],11:[1280,413],13:[1172,403],15:[1061,512],16:[996,441],17:[1266,543],21:[735,778],22:[848,350],31:[357,916]})
Object.assign(faces,{0:[966,627],1:[968,627],7:[1074,577],13:[1172,363],5:[721.2,903.7],6:[812,693],7:[1074,576],15:[1047,479],21:[739.3,749],22:[887,356]})
sites[1][4]='从中央拱门沿弧墙向两侧看，方窗下方是成组的拱窗，两端的塔楼朝向广场。'
sites[2][4]='两座花窗塔楼分列宽阶两端。沿平台环行，可以看到石砌柱廊、拱窗和侧翼。'
sites[13][4]='弧形门廊下有一排连续拱洞。楼前西侧草地上是《碳硅之舞》雕塑。'
sites[14][4]='从上方能看到两侧楼翼环抱的内院，以及面向日湖的拱廊。'
sites[6][4]='弧形门厅上方是扇形窗，两侧立面通过拱券连廊与智华楼相连。'
sites[4][4]='两座方塔之间是铁门。转到临湖一侧，可见带有石栏杆的弧形拱廊。'
sites[5][4]='凹弧形入口连接两侧的场馆。俯瞰时可以看到采光带和折转的屋面。'
sites[31][4]='国权北路一侧的生活园区。此处缺少完整外立面照片，楼群外观按现有资料近似表现。'

const details15={
 1:[...polar(46,-18.176),7.6,25.8,161.824,-11.6],
 2:[...polar(45.1,-147.892),7.24,24.45,32.108,-11.2],
 3:[991,623,8,94,16,-1.6],4:[gate[0],gate[1],7.75,40.12,33,-7.7],
 5:[721.2,903.7,5.11,28.63,46,-5.1],
 6:[811.6,692.9,4.87,18.5,108,-9.5],
 7:[1072.91,577.56,5.26,20.34,101,-8.5],11:[1284.48,395.1,5.28,20.1,101,-9],
 13:[1171.76,367.57,5.6,23.51,111,-7.9],
 14:[1164,534,5.71,21.5,82,-9.63],15:[1048.9,486.06,7.13,25.39,66,-10.74],
 16:[984.5,419,6.23,22.39,61,-10.24],17:[1271.45,509.49,6.35,24.26,104,-9.8],
 18:[1287.87,441,6.52,22.75,103,-10.95],19:[880.2,473.4,4.44,20.7,145,-6.89],
 20:[762.4,664.55,6.54,22.81,116,-11.4],
 21:[739.1,749.39,7.73,28.35,62,-10.8],22:[877,351.2,6.81,24.88,172,-10.73],
 23:[1029,261,6.11,23.34,109,-8.9],
 32:[918,642,2.52,15,163,-.87],33:[1013,699,3.44,23,31,-3.4]
}
sites[2][2]=[869,613,17.7]
sites[1][2]=[975,625,20]


const gateIds16=[4,34,35,36,37,38,39,40]
const isGate16=i=>gateIds16.includes(i)
sites[4][0]='1 号门 · 江湾正门'
sites[4][4]='淞沪路近国秀路。两座方塔之间，双扇铁门上有卷草花饰和圆章。第一人称走近时铁门会自动打开。'
starts[31]=at16(7,0,-12);aliases[4]+=' 校门 主校门 大门 淞沪路 国秀路'
details15[4]=[...at16(0,0,10.43),2.392,14.68,34,-1.15]
const gateLabels16=[
 ['2 号门 · 淞沪路','沿淞沪路，靠近地铁国帆路站。入口右侧是金字校名石，后接红褐色矮墙。岗亭的柱脚和窗框参考了校方照片。','二号门 东门 地铁 国帆路站',5.411,2.108,10.789,6],
 ['3 号门 · 学德路','近淞沪路。红砖柱、圆纹铁栏参考校方现场照片，岗亭与门扇按周边建筑风格推定。','三号门 南门 淞沪路 新江湾城站',-7.65,1.91,9.77,-18],
 ['4 号门 · 国帆路','北侧入口，靠近恒耀路。位置依据校园地图，缺少正面实拍，石柱、挑檐与门房为推测复原。','四号门 北门 恒耀路',6.803,1.865,10.63,21],
 ['5 号门 · 国权北路','国学路口，入门后就是西桥。桥栏与岗亭参考现场局部照片，门柱与门扇为推测复原。','五号门 西门 国学路 西桥',4.523,1.65,10.23,28],
 ['6 号门 · 国权北路','与生活园区隔路相望。双层挑檐、石柱和黑底门牌参考 2012 年实拍，伸缩门按收拢状态建模。','六号门 西南门 国政路',-7.061,2.235,12.18,-7],
 ['生活园区 · 国权北路门','从生活园区望向校园，路对面是 6 号门。入口位置参考校园地图，未核实门面实拍，建筑为推测复原。','生活区 宿舍 老生活园区 园区正门',-.69,2.566,12.7,16],
 ['生活园区 · 国政路门','位于生活园区南侧，靠近学生公寓。缺少可核实的门面照片，岗亭、砖柱和校名墙为推测复原。','生活区 宿舍 老生活园区 边门',4.428,1.493,8.59,22]
]
for(let j=1;j<8;j++){
 const [name,desc,alias,u,y,d,b]=gateLabels16[j-1],i=gateIds16[j]
 const [x,z,a,l,r,start,rad]=entry16[j]
 aliases[i]='校门 '+alias
 starts[i]=at16(j,j===1?-2.21:0,start);faces[i]=at16(j,j===1?-2.21:0,0)
 sites[i]=[name,'gate',[x,z,5.8],[...at16(j,(r-l)*.375,.15),j===3?2.452:2.047,rad,90+a,j===4?4:2.4],desc]
 details15[i]=[...at16(j,u,j===1?2.281:1.11),y,d,90+a+b,j===1?-2.399:j===5?-2.4:.4]
}


// Continuous walk, including the two open thresholds and a pair of counter-running escalators.
// The normal half-metre occupancy map still governs the rest of the campus.
const mealIndex17=()=>clamp(Math.round((player.level||0)/hallHeight17),0,2)
const northRoom17=()=>!!room?.north17
function canteenFloor17(x,z,y){
 const H=hallHeight17,l=clamp(Math.round(y/H),0,2)
 const main=abs(x)<1.807&&z>12.24&&z<13.69
 const side=z>.492&&z<3.533&&x>18.79&&x<19.971
 if(main&&y<.187)return 0
 if(side&&abs(y-H)<.183)return H
 // External stair: its upper and lower ends align with the landing slabs.
 if(x>19.144&&x<26.144&&z>-.719&&z<13.534){
  if(x<=19.718&&z<13.18)return -1
  if(y>H-.199&&z>.017&&z<=4.012&&x>19.71&&x<25.021){
   if(z>2.96&&x<22.691)return -1
   return H
  }
  if(x>=22.966&&x<=24.887&&z>=4&&z<=13.12){
   let v=H*(13.12-z)/9.12
   if(abs(y-v)<.144)return v
  }
  if(z<13.122)return -1
 }
 if(abs(x)<19.728&&abs(z)<13.184){
  if(abs(x)>19.07||abs(z)>12.524)return -1
  for(let k=0;k<2;k++){
   let center=13.1545+2.719*k,dx=abs(x-center)
   if(dx>1.571||z< -4.352||z>5.55||y<(k-.075)*H||y>(k+1.075)*H)continue
   if(dx>1.017)return -1
   let progress=(5.55-z)/9.902,v=H*(k+(k?1-progress:progress))
   return abs(y-v)<.154?v:-1
  }
  if(abs(y-H*l)>.15)return -1
  for(let [a,b,c,d] of tables17[l])if(x>a&&x<b&&z>c&&z<d)return -1
  return H*l
 }
 if(y>.14)return -1
 if(z>13.125&&z<15.241){
  for(let a of [19.792,22.533])if(hypot(x-a,z-14.6)<.382)return -1
  if(z<14.445&&((x>19.562&&x<20.162)||(x>20.953&&x<21.397)||(x>22.203&&x<22.719)||x>24.923&&x<26.17))return -1
 }
 return null
}
function selectHall17(open){
 if(open&&!room){
  room={north17:true,info:rooms.find(a=>a[0]===22),mezz:true,plot:northPlot17,
    floorAt(x,z){return canteenFloor17(...canteenUV17(x,z),player.level||0)??-1},
    dispose(){escalator17.ride=null}}
  walkIndex=22
  document.body.classList.add('inside')
  el('interior').innerHTML=icon('exit')+'返回室外'
  updateInstructions();dirty=true
 }else if(!open&&northRoom17()){
  room=null
  document.body.classList.remove('inside');el('interior').innerHTML=icon('door')+'室内导览'
  updateInstructions();dirty=true
 }
}
function enterNorth17(level=0){
 if(room&&!room.north17)leaveRoom()
 if(!walking)setWalk(true)
 escalator17.ride=null;clearKeys()
 let [u,v,a,p]=[[0,10.766,-101,0],[18.161,2.164,-94,-2],[15.858,7.194,-157,-3]][level],[x,z]=canteenXY17(u,v)
 player={x,z,yaw:canteenBearing17+a,pitch:p,level:level*hallHeight17}
 selectHall17(true);updateInstructions();dirty=true
}
function moveCampus17(dx,dz){
 if(walkSport17(dx,dz,false))return
 if(walkToII17(dx,dz))return
 if(moveInWing17(dx,dz))return
 if(escalator17.ride)return
 if(abs(player.x-mealX17)>37||abs(player.z-mealZ17)>37){
  if(!blocked(player.x+dx,player.z))player.x+=dx
  if(!blocked(player.x,player.z+dz))player.z+=dz
  return
 }
 let [x,z]=canteenUV17(player.x,player.z),c=cos(canteenBearing17*D),s=sin(canteenBearing17*D)
 let du=dx*c+dz*s,dv=-dx*s+dz*c
 const step=(u,v)=>{
  let y=canteenFloor17(u,v,player.level||0)
  if(y===null){
   if(blocked(...canteenXY17(u,v)))return
   y=0
  }
  if(y<0)return
  x=u;z=v;player.level=y
 }
 step(x+du,z);step(x,z+dv)
 ;[player.x,player.z]=canteenXY17(x,z)
 if(abs(x-escalator17.lane)<.414&&z<13.916&&z>13.08&&dv<-.0003&&player.level<.16)ride17(x,z)
 if(abs(x-escalator17.down)<.389&&z>2.677&&z<3.107&&dv>.0003&&abs(player.level-hallHeight17)<.16)ride17(x,z,true)
 selectHall17(abs(x)<19.382&&abs(z)<12.874)
}
function mealAnchor17(){
 if(!walking||room||abs(player.x-mealX17)>35||abs(player.z-mealZ17)>35)return ''
 let [x,z]=canteenUV17(player.x,player.z),y=player.level||0
 if(escalator17.ride)return escalator17.ride.descending?'returning':'ride'
 if(abs(y-hallHeight17)<.143&&abs(x-escalator17.down)<.596&&z>1.384&&z<3.236)return 'down'
 if(abs(y-hallHeight17)<.143&&x>19.24&&z<4.241)return 'upper'
 if(y<.1&&abs(x-escalator17.lane)<.713&&z>13.092&&z<17.944)return 'escalator'
 if(y<.1&&abs(x)<5.45&&z>12.79&&z<20.241)return 'enter'
 return ''
}
function ride17(x,z,descending=false){
 if(escalator17.ride)return
 const end=descending?15.136:2.31
 const duration=clamp(abs(z-end)*844,8143,12200)
 escalator17.ride={x,z,elapsed:0,duration,descending,end}
 clearKeys();dirty=true
}
function tickNorth17(dt){
 let m=escalator17
 if(!walking||room&&!room.north17||abs(player.x-mealX17)>45||abs(player.z-mealZ17)>45){m.ride=null;return}
 if(directory.open||about.open||el('halls').open||document.hidden)return
 let [u,v]=canteenUV17(player.x,player.z)
 const ms=clamp(dt,0,168)
 if(m.ride){
  const r=m.ride;r.elapsed+=ms
  const t=clamp(r.elapsed/r.duration,0,1),s=clamp(t*4.95,0,1),f=s*s*(3-2*s)
  u=r.x+((r.descending?m.down:m.lane)-r.x)*f
  v=r.z+(r.end-r.z)*t
  player.level=hallHeight17*clamp((13.12-v)/9.12,0,1)
  ;[player.x,player.z]=canteenXY17(u,v)
  if(t===1){m.ride=null;clearKeys()}
  dirty=true
 }
 if(hypot(u-m.lane,v-8.49)<21.68&&!room){
  m.phase=(m.phase+ms/(844*.38))%1
  positionTreads17(m.phase)
  dirty=true
 }
 for(let door of m.doors){
  let near=hypot(u-door.x,v-door.z)<4.565&&abs((player.level||0)-door.y)<.91
  let next=clamp(door.v+(near?1:-1)*ms/493,0,1)
  if(door.v!==next){
   door.v=next;let p=next*next*(3-2*next)
   for(let [leaf,s,w] of door.parts)leaf.position.x=s*(.5+1.018*p)*w
   dirty=true
  }
 }
}
function northPlot17(){
 let k=mealIndex17(),[x,z]=canteenUV17(player.x,player.z)
 mini.save();mini.fillStyle='#173248';mini.fillRect(0,0,330,330)
 mini.translate(165,165);mini.scale(7.6,7.6)
 mini.fillStyle='#f8f2e5';mini.fillRect(-19.39,-12.86,38.78,25.72)
 mini.fillStyle='#bba889'
 for(let [a,b,c,d] of tables17[k])mini.fillRect(a+.14,c+.14,b-a-.28,d-c-.28)
 mini.fillStyle='#1c9977'
 if(!k)mini.fillRect(-2.146,11.83,4.292,1.24)
 if(k===1)mini.fillRect(18.191,.186,1.348,3.636)
 mini.fillStyle='#fff';mini.font='bold 2.22px sans-serif'
 mini.textAlign='center';mini.fillText((k+1)+'F  就餐区',0,-15.217)
 mini.font='bold 2.21px sans-serif'
 for(let j=0;j<2;j++)if(k===j||k===j+1){
  let u=13.154+2.719*j
  mini.fillStyle='#c27b34';mini.fillRect(u-1.214,-4.356,2.423,9.93)
  mini.fillStyle='#fff';mini.fillText(k===j?'↑':'↓',u,1.188)
  mini.font='bold 1.73px sans-serif';mini.fillText(k===j?j+2:j+1,u,3.784)
 }
 mini.translate(x,z);mini.rotate((player.yaw-canteenBearing17)*D)
 mini.fillStyle='#0561c8';mini.strokeStyle='#fff';mini.lineWidth=.281
 mini.beginPath();mini.moveTo(1.791,0);mini.lineTo(-1.339,1.211);mini.lineTo(-.739,0);mini.lineTo(-1.339,-1.211);mini.closePath();mini.fill();mini.stroke()
 mini.restore()
}
function northKeys17(){
 if(northRoom17())return false
 const tag=mealAnchor17()
 if(!tag)return false
 if(tag==='down')ride17(...canteenUV17(player.x,player.z),true)
 if(tag==='escalator')ride17(...canteenUV17(player.x,player.z))
 if(tag==='upper'||tag==='enter')enterNorth17(tag==='upper'?1:0)
 return true
}
function promptNorth17(btn){
 if(northRoom17()){
  const y=player.level||0,h=hallHeight17
  let floor=abs(y-h*mealIndex17())<.131?(mealIndex17()+1)+'F':'楼梯'
  el('floor').textContent='江湾北食堂 · '+floor+'　室内示意'
  btn.hidden=true;northPlot17()
  el('needle').setAttribute('transform','rotate('+(-90-player.yaw+canteenBearing17)+' 25 25)')
  for(let {b} of pins)b.hidden=true
  return true
 }
 const how=mealAnchor17()
 if(!how)return null
 btn.disabled=how==='ride'||how==='returning';btn.hidden=false
 btn.textContent=({down:'E　乘扶梯下楼',returning:'下行中 · 一楼门廊',escalator:'E　乘扶梯上二楼',upper:'E　左侧进入二楼',enter:'E　进入北食堂一楼',ride:'上行中 · 二楼入口在左侧'})[how]
 return false
}


 sites[22][2][0]=mealX17;sites[22][2][1]=mealZ17
 aliases[22]+=' 北食堂 北区食堂 北餐厅 北楼 扶梯 电梯 食堂二楼'
 starts[22]=canteenXY17(4.243,24.332)
 faces[22]=canteenXY17(.085,13.294)
 sites[22][4]='登上门廊前的宽石阶进入一楼。正门右侧是两道扶梯和露天石阶。扶梯方向、台阶尺寸、侧边缓坡与室内布局根据影像推定。'
 sites[22][3]=fronts15[22]=[...canteenXY17(1,1.733),5.92,61.611,canteenBearing17+101.26,21.771]
 details15[22]=[...canteenXY17(18.625,14),1.59,14.07,canteenBearing17+71,3.21]

 sites[34][4]='从淞沪路进校，右手的深色校名石上刻有金色校徽和中英文校名。石碑左侧有两条人行闸道，走近时闸门会自动打开。'
 fronts15[34]=sites[34][3]=[...at16(1,3.801,.394),1.788,23.476,20,5.254,48.682]
 details15[34]=[...at16(1,9.715,1.486),1.401,11.483,18.583,5.193,43.762]
 starts[34]=at16(1,5.779,9.297);faces[34]=at16(1,5.779,-.986)
 aliases[34]+=' 闸机 人行闸道 校名石 2号门 二号门'

const snackSites17=[
 ['蜜雪冰城 · 江湾餐车','冰淇淋 奶茶 蜜雪 雪王 一叉 二叉 美食 餐车 小吃','从二叉出门，走到草坪东南角。面对木平台上的点单窗，左边是蜜雪冰城，右边是夸父炸串。',[...courtAt17(mixue17,0,0),3.57],[1189.977,455.247,1.691,11.991,44.134,.873,42.673],[...courtAt17(mixue17,.01,.43),1.683,8.657,mixue17[2]+93.342,1.41],courtAt17(patio17,4.116,11.413),[1189.776,455.352]],
 ['夸父炸串 · 江湾餐车','夸父 炸串 烧烤 一叉 二叉 餐车 小吃 美食','橙色折叠篷、黄底灯箱和右侧驾驶室。沿着车窗往左走是蜜雪冰城，前面是露天座位。',[...courtAt17(kuafu17,1.38,0),3.39],[1190.821,452.653,1.679,12.427,64.411,1.478,39.24],[...courtAt17(kuafu17,.07,.516),1.666,5.646,kuafu17[2]+86.056,.964],courtAt17(kuafu17,.231,4.194),courtAt17(kuafu17,.318,.01)],
 ['全家便利店','全家 familymart 便利店 江湾 交叉 餐车 便利商店','站在点单窗口向外看，全家在右前方，隔着路口，靠林太珏环境楼。沿坡道走近会自动开门。陈设按照片推定。',[...courtAt17(family17,-3.12,1.81),4.11],[...courtAt17(family17,-.97,.717),1.995,20.5,family17[2]+132.74,-1.7],[...courtAt17(family17,-3.84,2.132),1.868,10.911,family17[2]+124.711,-1.93],courtAt17(family17,-9.24,10.715),courtAt17(family17,-1,1.19)]
]
for(let [name,alias,desc,anchor,v,detail,p,look] of snackSites17){
 const i=sites.length;sites.push([name,'tower',anchor,v,desc]);aliases[i]=alias;starts[i]=p;faces[i]=look;details15[i]=detail;fronts15[i]=v
}

 sites[13][4]='七跨弧形门廊前是《碳硅之舞》。沿草坪东侧走到餐车区可以找到蜜雪冰城和夸父炸串。全家在下一个路口的斜对角。'
 sites[13][2]=[1172.24,360,27.26]
 starts[13]=[1171.844,399.55]
 faces[13]=[1171.86,367.1]
 fronts15[13]=sites[13][3]=[1171.598,363.81,12.722,79.646,93.733,1.649]
 details15[13]=[1171.835,367.338,4.284,20.511,106.201,-5.31]

 sites[13][4]='沿大草坪走到二叉。南门的玻璃在七跨拱廊后面。进门可看中庭和上层休息区。'
 sites[13][2]=[1142.45,358.41,28.6]
 starts[13]=[1145.3139,381.7348]
 faces[13]=[1143.3518,365.7548]
 fronts15[13]=sites[13][3]=[1143.22,365.216,12.469,99.363,83.025,1.364]
 details15[13]=[1143.2,365.56,7.173,31.24,83,-10.23]

 sites[6][2]=[818.002,672.021,22.263]
 sites[20][2]=[754.187,652.851,20.986]
 sites[6][4]='东门前，两排单车之间留出一条通往弧形门厅的路。沿台阶上去，进门就能看到飞鸟浮雕和中庭的玻璃拱顶。'
 aliases[6]+=' A楼东门 A教学楼东门 门厅台阶'
 sites[20][4]='智华楼也称 B 教学楼。楼顶玻璃长廊与 A 楼相接，靠运动场一侧有一座小内院。'
 starts[6]=[852.801,685.448];faces[6]=[841.652,681.146]
 starts[20]=[737.294,678.123];faces[20]=[742.979,663.391]
 fronts15[6]=sites[6][3]=[836.712,679.322,10.377,51.77,23.103,4.703]
 details15[6]=[841.652,681.146,6.223,21.78,25.218,-8.216]
 fronts15[20]=sites[20][3]=[755.231,658.824,9.114,69.854,111.099,10.476]
 details15[20]=[742.979,663.391,7.06,26.813,111.099,-9.318]

 sites[21][4]='从教学楼过来，八角塔旁的小玻璃顶下是北侧入口。球场一面，肯德基在弧形大厅旁的低层附楼，绕过店面可到高拱门。'
 sites[21][2]=[738.213,733.246,18.944]
 aliases[21]+=' 老食堂 南食堂 肯德基 KFC 肯德基南食堂店'
 starts[21]=[752.9009,704.1547];faces[21]=[746.47,717.34]
 fronts15[21]=sites[21][3]=[745.567,717.483,8.764,41.281,291.31,4.718]
 details15[21]=[746.47,717.34,5.24,22.376,295.67,-7.676]

 sites[17][4]='从全家沿经三路往东，北门的红色楼名和拱顶的英文铭文都能看到。南侧两翼围合出草坪，阳台朝向经四路。'
 sites[18][4]='经三路以北，正对林太珏环境楼。主入口上方是弧形玻璃和圆窗，屋面向内收起，东侧通往二号门。'
 starts[17]=[1277.458,482.678];faces[17]=[1274.756,494.328]
 starts[18]=[1280.863,471.527];faces[18]=[1287.258,443.876]
 fronts15[17]=sites[17][3]=[1271.211,509.195,11.318,68.371,103,-6.797,53.521]
 details15[17]=[1274.632,494.736,3.299,13.56,-77,-6.736,39]
 fronts15[18]=sites[18][3]=[1287.924,440.992,13.034,48.225,103,-12.967,59.932]
 details15[18]=[1287.342,444.34,3.393,17.172,111.708,-4.653,38.71]

 sites[11][2]=[1285.13,376.942,28.592]
 sites[11][4]='从经二路的放射纹铺地，穿过两根圆柱之间的玻璃雨棚。沿街向西能看到深色基座和方形角楼，楼顶围着三处内院。'
 starts[11]=[1271.274,402.257];faces[11]=[1282.791,386.424]
 fronts15[11]=sites[11][3]=[1282.104,388.586,10.766,30.19,115.527,-11.426,61.251]
 details15[11]=[1282.435,388.057,1.33,22.504,118.869,1.077,54.493]

 sites[9][2]=[632.228,825.462,1.34]
 sites[9][4]='校区西侧的红色跑道围着足球场。草坪上叠画了两块横向小场，北侧是六块篮球场，南侧靠近月湖。'
 aliases[9]+=' 田径场 运动场 足球场 操场 跑道 篮球场'
 fronts15[9]=sites[9][3]=[632.129,825.15,1.852,162.85,213.49,49.715]
 details15[9]=[633.478,824.811,2.985,52.465,306.297,-.866]
 starts[9]=[661.249,835.43];faces[9]=[632.228,825.462]
 sites[20][4]='隔着纬七路望向江湾食堂，门前有一列圆形花钵。拾级而上，左侧是方塔，右侧是圆形楼梯间。石阶级数与门洞尺寸按画面估算。'
 starts[20]=archProject17(-25.619,24.17);faces[20]=[764.1536,666.5958]
 fronts15[20]=sites[20][3]=[758.955,660.042,8.149,62.183,111.099,8.752]
 details15[20]=[764.154,666.596,5.914,19.364,111.099,-9.131]

 sites.push(['碳硅之舞','tower',[1200.9376,370.1658,3.16],[1200.9376,370.1658,1.562,6.821,39.621,1.21],'近看镜面环带下方的金属方块。按校方照片里的切角、后排翼楼和路口，将雕塑放在二叉东南侧草地，具体位置为推定。'])
 aliases[44]='碳硅之舞 碳硅 雕塑 二叉 草地';starts[44]=[1203.961,373.012];faces[44]=[1200.9376,370.1658]
 sites.push(['教学楼拱门','tower',[793.194,662.4,17.226],[793.194,662.402,8.773,51.97,111.099,.118],'经六路从拱下穿过。面向拱门，右手是 A 教学楼，左手是智华楼。切到俯瞰，可以顺着玻璃采光顶看两楼的连接。'])
 sites[45][4]='沿经六路穿过大拱门，拾级进入左侧智华楼或右侧 A 教学楼。智华楼有分叉楼梯，A 楼有浅拱连桥和金色飞鸟浮雕。两楼从三层天井连通，A 楼在回廊尽头向内上楼，楼梯间的折返平台和连廊内部按现有空间推定。';aliases[45]='经六路 A楼 B楼 连廊 教学楼 拱门 天井';starts[45]=[782.84,689.256];faces[45]=[793.194,662.402]
 fronts15[45]=sites[45][3];details15[45]=[792.745,663.565,5.759,25.627,111.099,-6.86]
 sites.push(['二叉草坪 · 经三路口','tower',[1213.704,471.078,.53],[1171.087,435.845,4.283,218.361,66.476,54.384,40.131],'从二叉正门望过大草坪，两辆餐车在木平台上围成转角。朝临街开口看，右前方斜对角是全家。位置按现场照片、视频和标注估算。'])
 aliases[46]='全家 夸父 蜜雪 二叉 交叉 二号 草坪 露台 商户 餐车 经三路 纬二路';starts[46]=courtAt17(patio17,4.615,8.37);faces[46]=courtAt17(family17,-3.109,2.78)
 fronts15[46]=sites[46][3];details15[46]=[1212.553,470.415,2.171,63.631,133.177,47.899,45.75]
 fronts15[44]=sites[44][3];details15[44]=[1200.9376,370.1658,1.389,4.996,17.021,2.348,43.716]

let wingOn17=false
function wingSpot17(){
 if(!walking||room||player.abY17==null)return null
 const [u,v]=archLocal17(player.x,player.z),t=abs(u),h=player.abY17
 const shaft=u>0&&v< -5.526&&t>aFlight17.x0-.129&&t<aFlight17.x1+.113&&v> -aFlight17.back
 if(h<1.68||h<2.1&&(t<6.664||abs(v)>7.13&&!shaft&&!(u<0&&abs(t-25.619)<2.481&&v<14.16)))return null
 let s=u<0?-1:1,{F,Y,T,start,end}=wingLayout17(s)
 const id=s<0?20:6,level=clamp(Math.round((h-F)/(Y-F)),0,2),land=abs(h-(F+level*(Y-F)))<.094
 let bridge=t<9.868&&level===2,inside=t>=start-.4
 const suite=!shaft&&land&&!bridge&&inside&&abs(v)>5.499&&t<end-.71&&t>start+.95&&!(s<0&&!level&&abs(t-25.619)<2&&v>5)
 return {u,v,t,s,id,h,level,land,bridge,inside,suite,shaft}
}
function wingStatus17(){
 el('status').querySelector('strong').textContent=touch()?'拖动环顾 · 轻触楼层':'WASD 行走　1–3 选层'
 el('lookHint').textContent=touch()?'沿楼梯可走到另一栋楼':document.pointerLockElement===map?'E 进出　Esc 释放鼠标　F 返回':'V 看中庭　E 进出　F 返回鸟瞰'
}
function wingStand17(i,l=0,automatic=false){
 const restore=autoVisit17,fromMap=!walking
 autoVisit17=automatic
 if(room)leaveRoom()
 if(!walking)setWalk(true)
 const s=i===6?1:-1,{start,end,F,Y,T}=wingLayout17(s)
 let [u,v,y,a,p]=i===45?[4.814,4.812,T,-148,-8]:
    i===6?(l===1?[21.572,-2.029,Y,11.75,2.45]:l===2?[21.593,-1.294,T,7.58,-18.2]:
    l===4?[21.583,-3.554,Y,21.2,2.3]:l===5?[12.787,0,Y,0,7.3]:[13.698,-.817,F,3.8,10.2]):
  l===1?[(end-.916)*s,-.98,Y,s>0?175:5,-9]:
  l===2?[(start+1.364)*s,1.193,T,s>0?-13:193,-18]:
  [(start+.939)*s,s<0?.661:-.52,F,s>0?6:173,17]
 if(i===6&&l>=6){
  const floor=clamp(l-6,0,2)
  ;[u,v,y,a,p]=[floor===2?aFlight17.right:aFlight17.left,floor===2?-5.698:-3.214,[F,Y,T][floor],-90,floor===2?-24:1.41]
 }
 let [x,z]=archProject17(u,v)
 clearKeys();walkIndex=i;player={x,z,abY17:y,yaw:a+21.099,pitch:p}
 dirty=true;if(fromMap)lock();autoVisit17=restore
}
function wingExit17(){
 if(!wingSpot17())return
 const [x,z]=archProject17(0,3.962)
 player={x,z,yaw:111.099,pitch:1};walkIndex=45
 clearKeys();dirty=true
}
function plotWing17(q){
 const {u,v,level}=q,ctx=mini,S=8.7
 ctx.save();ctx.fillStyle='#d9e4d3';ctx.fillRect(0,0,330,330)
 ctx.translate(165,165);ctx.scale(S,S);ctx.translate(-u,-v)
 function block(x,z,w,d,c){ctx.fillStyle=c;ctx.fillRect(x-w/2,z-d/2,w,d)}
 function disk(x,z,r,c){ctx.beginPath();ctx.arc(x,z,r,0,2*pi);ctx.fillStyle=c;ctx.fill()}
 function tread(x,z,w,d,vertical=false){
  block(x,z,w,d,'#bd9763')
  for(let j=0;j<8;j++)block(x+(vertical?0:w*(j-3.5)/8),z+(vertical?d*(j-3.5)/8:0),vertical?w:.072,vertical?.072:d,'#ffebbe')
 }
 const pale='#fffaf1',wall='#ae9d87'
 block(0,0,7.41,70,'#abb2b9')
 for(let s of [-1,1]){
  let {start,end,foot,landing,top,stair}=wingLayout17(s)
  block(s*.5*(start+end),0,end-start+.56,16.52,wall)
  block(s*.5*(start+end),0,end-start,15.514,pale)
  if(!level){
   block(s*8.014,0,5.97,14.211,wall);block(s*7.911,0,2.83,14.48,pale)
   block(s*8.533,0,5.281,3.138,pale);tread(s*4.87,0,3.182,5.481)
   for(let k of [-1,1])tread(s*7.896,k*9.721,2.68,3.543,true)
   if(s<0){
    block(-25.619,10.24,3.269,9.085,pale)
    tread(-25.619,17.623,5.353,4.612,true)
    for(let x of [-14.18,-18.89])for(let z of [-3,3])block(x,z,3.335,1.504,'#6f9258')
    tread(s*(foot+1.643),0,4.313,2.36)
   }else{
    const {beds,panel,row}=aCourt17
    for(let x of beds)for(let z of [-row,row])block(x,z,3.645,1.491,'#63966a')
    block(panel+.68,0,1.822,6.634,'#b58c57');block(panel-.892,0,.143,6.905,'#932b2c')
   }
  }else if(s>0){
   const {west,east,cross,half,panel}=aCourt17
   block((west+east)/2,0,east-west,9.319,'#c2d4dc')
   block(cross,0,half*2,9.41,pale)
   block(panel+.68,0,1.822,6.634,'#b58c57')
  }else{
   const a=start+(level===1?2.07:2.692),b=landing+(level===1?1.15:-1.17)
   block((a+b)*s*.5,0,b-a,9.313,'#c2d4dc')
   for(let k of [-1,1])tread(s*(stair+top)/2,k*6.715,top-stair,1.441)
  }
  if(s>0){
   const {front,knee,back,mid,x0,x1,left,right}=aFlight17
   block(mid,-(front+back)/2,x1-x0+.445,back-front+.43,wall)
   block(mid,-(front+back)/2,x1-x0,back-front+.033,pale)
   if(level<2)tread(left,-(front+knee)*.5,1.423,knee-front,true)
   else block(left,-(front+knee)/2,1.492,knee-front,wall)
   if(level>0)tread(right,-(front+knee)*.5,1.423,knee-front,true)
   else block(right,-(front+knee)/2,1.492,knee-front,wall)
  }
  if(s<0&&level<2)tread(s*landing,0,2.308,10.32,true)
 }
 if(level===2){
  block(0,0,21.774,12.124,wall);block(0,0,21.89,9.083,pale);block(0,0,12.312,11.569,pale)
  disk(0,0,3.514,'#978875');disk(0,0,3.219,'#a3b8c3')
 }
 ctx.restore()
 ctx.save();ctx.translate(165,165);ctx.rotate((player.yaw-21.099)*D)
 ctx.fillStyle='#066ada44';ctx.beginPath();ctx.moveTo(0,0);ctx.arc(0,0,77,-.55,.55);ctx.fill()
 ctx.fillStyle='#1462be';ctx.strokeStyle='white';ctx.lineWidth=3
 ctx.beginPath();ctx.moveTo(17,0);ctx.lineTo(-11,12);ctx.lineTo(-6,0);ctx.lineTo(-11,-12);ctx.closePath();ctx.fill();ctx.stroke()
 ctx.restore()
}
function wingPrompt17(btn){
 let q=wingSpot17()
 if(!!q!==wingOn17){
  wingOn17=!!q
  document.body.classList.toggle('wing17',wingOn17)
  if(!room)el('interior').innerHTML=q?icon('exit')+'返回拱门':icon('door')+'室内导览'
  updateInstructions()
 }
 if(!q)return false
 const {s,id,level,land,bridge,suite}=q
 const atStair=s>0&&(q.shaft||q.v< -3.05&&abs(q.u-aFlight17.left)<.45&&sin((player.yaw-21.099)*D)<-.93)
 walkIndex=id
 el('floor').textContent=bridge?'教学楼连廊 · 3F　环形天井':(s<0?'智华楼':'A 教学楼')+' · '+(land?['1F 中庭','2F 回廊','3F 回廊'][level]:'楼梯')
 for(let [i,b] of [...el('wingBar17').children].entries()){
  b.setAttribute('aria-pressed',i<3?!bridge&&land&&i===level:i===3?bridge:i===6&&atStair)
  if(i===6)b.hidden=s<0||bridge
  if(i===5){b.hidden=s<0||bridge;b.textContent=level===1&&q.t>15?'看连桥':'看浮雕'}
  if(i===4)b.textContent=s<0?'报告厅':'教室'
 }
 btn.hidden=!suite
 if(suite)btn.textContent='E　'+(s<0?'参观报告厅':'参观教室')
 plotWing17(q)
 for(let pin of pins)pin.b.hidden=true
 return true
}
function wingClass17(){
 const q=wingSpot17();if(!q)return
 const info=rooms.find(t=>t[0]===q.id),where={...player}
 enterRoom(info,true)
 if(room)room.wingReturn17=where
}
function wingKey17(){
 if(room)return false
 const q=wingSpot17()
 if(q){q.suite?wingClass17():wingExit17();return true}
 if(!walking&&current===45){wingStand17(45);return true}
 return false
}
function initWing17(){
 for(let [i,b] of [...el('wingBar17').children].entries()){
  b.onclick=()=>{
   const q=wingSpot17();if(!q)return
   if(i===6)wingStand17(6,6+q.level)
   else if(i===5)wingStand17(6,q.level===1&&q.t>15?5:4)
   else if(i===4)wingClass17()
   else wingStand17(i===3?45:q.id,i)
  }
 }
 const bridge=button(el('halls').querySelector('section'),'教学楼连廊','tower',()=>{el('halls').close();wingStand17(45)})
 bridge.querySelector('span').insertAdjacentHTML('beforeend','<small>三楼圆形天井 · 连接智华楼与 A 教学楼</small>')
}


 sites[22][3]=fronts15[22]=[...canteenXY17(1,5.633),5.588,54.111,12,21.843,39.214]
 details15[22]=[...canteenXY17(3.861,12.583),3.659,23.381,canteenBearing17+96.75,-2.531,48.261]
 const residenceFront17=[
  [23.663,86.46,151,21.31,49.76],
  [24.124,88.91,256,11.143,47.53],
  [23.422,86.58,20,21.31,49.793],
  [23.72,86.615,-6,21.31,49.631]]
 for(let t of residences17){
  const i=t.id,s=sites[i],{a,anchor:[x,z],w,d,door}=t
  const pos=(u,v)=>[x+u*cos(a*D)-v*sin(a*D),z+u*sin(a*D)+v*cos(a*D)]
  s[2]=[x,z,48.393];s[3]=fronts15[i]=[x,z,...residenceFront17[i-25]]
  starts[i]=pos(door,d/2+6.467);faces[i]=pos(door,d/2+.208)
  details15[i]=[...pos(door,d/2),4.212,i===25?10.855:12.783,a+(i===26?96.571:i===28?84.191:72.973),-6.935,55.63]
  s[4]=['北食堂旁的 19 层公寓。方形楼体中间留出采光井，入口面向庭院。','北侧临河的 19 层长楼，靠近 4 号门。屋面两端是成排光伏板。','面朝庭院步道，回头可以望见北食堂旁的室外楼梯和扶梯。','北区东端的 19 层公寓。主入口对着内院，侧墙朝向经一路。'][i-25]
 }


 sites[13][4]='大草坪尽头是七跨拱廊。沿中间的玻璃门走进一楼挑空大厅，沿大屏右侧台阶上二楼学习平台，三楼有两张乒乓球桌，四楼可以俯看中庭。'

fronts15[44]=sites[44][3]=[1200.9376,370.1658,1.468,7.616,47.85,3.192,39.416]

 sites[14][2]=[1153.165,493.657,19.535]
 fronts15[14]=sites[14][3]=[1155.84,514.478,10.528,122.773,262.927,15.666,36.763]
 details15[14]=[1153.322,493.884,6.443,20.339,262.927,3.659,45.773]
 starts[14]=[1151.451,478.937]
 faces[14]=[1153.511,495.681]
 sites[14][4]='双塔朝向二叉前的大草坪。穿过柱廊和内院，从南拱廊出来便是回车道，再往前是日湖。'

 sites[15][2]=[1036.333,481.593,19.921]
 fronts15[15]=sites[15][3]=[1032.97,474.644,9.265,101.4,64.2,13.174,33.445]
 details15[15]=[1039.921,489.003,6.93,19.599,60.2,-9.73,42.224]
 starts[15]=[1047.57,504.829]
 faces[15]=[1038.295,485.641]
 sites[15][4]='沿日湖北桥走到红砖广场，抬头能看见弧形雨棚上的“物理”二字。东西两院围着各自的花园，院内能看到半圆形凸窗。'

 sites[7][2]=[1065.83,570.835,18.092]
 fronts15[7]=sites[7][3]=[1066.8545,565.8196,7.929,84.861,249.195,8.715,32.144]
 details15[7]=[1065.1174,578.703,6.234,21.931,97.679,6.306,42.342]
 starts[7]=[1047.4868,516.5094]
 faces[7]=[1060.5739,556.4968]
 sites[7][4]='草坪北边看过来，两翼朝向你展开。北门是两层高的英文门廊，绕到日湖边，可以看到南门的中文楼名和宽石阶。'

 sites[16][2]=[1000.941,407.151,24.437]
 fronts15[16]=sites[16][3]=[1003.2333,411.7581,11.1765,26.167,63.773,-3.147,65.15]
 details15[16]=[1001.1754,414.8744,4.4457,20.39,41.213,-7.243,58.244]
 starts[16]=[1014.667,430.165]
 faces[16]=[1003.17,411.623]
 sites[16][4]='红枫之间的刻字石旁，一道道浅色弧线伸向南门。东侧也有一座拱窗，沿架空连廊可以走进楼群中央的椭圆花园。'

 sites[23][2]=[1031.004,270.341,18.36]
 fronts15[23]=sites[23][3]=[1023.7239,269.6231,10.119,53.409,118.614,11.14,40.172]
 details15[23]=[1032.741,275.5711,3.9881,11.64,148.754,-11.241,48.806]
 starts[23]=[1002.867,293.111]
 faces[23]=[1032.827,277.562]
 sites[23][4]='从北区宿舍往四号门走，主楼立面有两扇跨层大拱窗。实验动物中心的入口藏在右边的转角，旁边是有四扇长拱窗的低楼。'
 aliases[23]+=' 实验动物中心 实验动物楼 动物房'

 sites[19][2]=[888.654,462.12,30.918]
 fronts15[19]=sites[19][3]=[890.4924,461.3095,12.1602,94,32.976,8.416,36]
 details15[19]=[907.9213,482.781,4.8713,10.267,34.171,-17.231,60]
 starts[19]=[917.1786,485.9711]
 faces[19]=[906.6308,482.7533]
 sites[19][4]='沿河一侧有六排转角带窗，入口上方是半圆形玻璃拱。走到侧面，能看到两翼之间向内退进的玻璃幕墙和后方略低的檐口。'

 sites[24][2]=[834.822,425.4508,6.373]
 fronts15[24]=sites[24][3]=[834.6593,429.5882,4.2447,53.221,102.835,21.347,40.657]
 details15[24]=[830.393,442.2329,2.4077,7.271,83.161,-5.665,54]
 starts[24]=[833.4254,450.0484]
 faces[24]=[831.5682,438.7686]
 sites[24][4]='经一路靠河一侧，温室的两组屋面之间留有一条小路。外轮廓和屋面高差参考校园总图与航拍，近处的遮阳帘、支架和门窗为推测。'

 sites[4][2]=[...gate,10.875]
 sites[4][4]='从淞沪路穿过铺着校徽石的广场，弧廊在两边临水展开。门楼的四座八角塔冠分列韶华大道两侧，走近双扇铁门会自动开启。'
 fronts15[4]=sites[4][3]=[1089.2985,749.4886,4.012,39.063,32.108,-3.562,41.31]
 details15[4]=[1082.8218,755.2835,3.853,14.084,48.482,-9.044,47.195]
 starts[3]=[1040.4107,701.4964]
 faces[3]=[1039.3993,666.7988]
 starts[4]=[1110.0758,762.5393]
 faces[4]=[1085.1789,746.9214]

 sites[3][4]='日湖从正门一直延伸到图书馆背后。沿韶华大道下到木栈道，能看到链栏、球灯和系在岸边的三条船。'
 starts[3]=[1063.5251,713.0952]
 faces[3]=[1041.6977,689.1785]
 details15[3]=[1022.712,674.0739,1.8793,24,60.36,-1.918,59]
 sites[33][2]=[1035.3017,715.606,2.517]
 sites[33][4]='从正门向中心广场延伸。左侧的独立塔楼前有半圆花园，右侧的塔楼与图书馆相连，临湖一侧的石阶通往低处的木栈道。'
 starts[33]=[1068.6831,736.5148]
 faces[33]=[971.4483,675.4735]
 fronts15[33]=sites[33][3]=[1000.515,693.7776,7.1693,24,32.108,-1.868,53]
 details15[33]=[1058.4633,715.329,2.37,24,36.8,-1.595,63]

 sites[1][4]='从中心广场跨过石栏小桥进入图书馆。临日湖的一侧，十四扇拱窗沿草坪展开。靠桥处是覆有弧形玻璃雨棚的低附楼。'
 sites[1][3]=fronts15[1]=[965.188,627.442,9.782,70.219,163.463,.89,48.32]
 starts[1]=[937.7878,635.5033]
 faces[1]=[960.9446,627.9004]
 details15[1]=[961.1937,627.6722,6.8413,22,163.467,-12.523,51]
 sites[3][4]='沿韶华大道的石阶下到木栈道。过了伸进湖面的挑台，沿图书馆后广场往桥的方向走，可以走到半圆形观景台。'

 sites[2][2]=[872.2594,613.2981,22.924]
 sites[2][3]=fronts15[2]=[883.3278,620.2851,8.7247,73.018,32.023,2.633,46.018]
 sites[2][4]='沿中心广场走到法学楼，登三段台阶到达主门。两侧的坡道在台阶中段汇合。转到楼后，可以看到两座多边形角楼和花园。'
 starts[2]=[903.0801,632.6379]
 faces[2]=[882.424,619.6763]
 details15[2]=[882.5676,621.0394,9.1606,32,56.617,-13.486,39.89]

 sites[32][2]=[918,642,1.94]
 sites[32][3]=fronts15[32]=[896.926,628.7763,7.3187,46,32.108,-6.967,51.54]
 details15[32]=[926.7813,639.1153,1.777,14,161.824,-2.239,52.11]
 starts[32]=[932.552,651.13];faces[32]=[918,642]
 sites[32][4]='从韶华大道望去，四段弧形石沿围着下沉的喷泉。沿环阶走到池边，可以看到图书馆在水面的倒影。'

 sites[5][2]=[715.015,897.617,12.693]
 fronts15[5]=sites[5][3]=[717.27,900.251,7.854,136.461,44.159,9.321,39]
 details15[5]=[694.202,875.918,4.328,20.71,224.87,-6.214,52.221]
 starts[5]=[683.219,866.932];faces[5]=[693.992,877.29]
 sites[5][4]='两翼之间有两座弧形门厅。从田径场一侧可到游泳馆入口，另一侧朝向月湖和草坪。两翼屋顶各有两排条形采光窗。'
 aliases[5]+=' 江湾校区游泳馆 羽毛球馆 体育中心'

 sites[5][4]='面向月湖的弧形入口通往挑空中庭，田径场一侧是游泳馆门厅。沿楼梯到二层健身房，三层可走进篮球和羽毛球场。更衣区和部分走廊按图推定。'

 sites[8][2]=[746.328,1001.496,1.1]
 fronts15[8]=sites[8][3]=[747.129,978.691,2.238,173.43,59.402,25.166,37.22]
 details15[8]=[759.6636,971.051,.5319,11,50.978,1.97,57.1]
 starts[8]=moonXZ17(3.72,1.924);faces[8]=moonXZ17(-10.08,3.982)
 sites[8][4]='沿体育馆前的弧形小径走到湖边，窄木桥接到一处看台。顺着三层台阶走到下层，可以隔着浅色木栏望向体育馆。台阶、坐墩和岸线按视频与航拍估算。'
 aliases[8]='月湖 木平台 木栈道 看台 水岸 景石 太湖石 水杉'

 sites[29][2]=[919.553,954.335,9.658]
 fronts15[29]=sites[29][3]=[916.8639,953.0904,3.492,59.21,201.423,20.391,38.64]
 details15[29]=[906.6939,947.7689,1.1229,15.191,210.553,4.202,48.08]
 starts[29]=[897.0599,942.6086];faces[29]=[906.9732,947.5905]
 sites[29][4]='三号门北侧的综合保障楼，弧廊环绕小院，南侧长楼高出一层。外轮廓按总图和航拍复原，柱距、窗列和院内布置为推定。'
 aliases[29]='综合保障楼 后勤 服务楼 三号门'
 sites[30][2]=[821.447,1070.081,11.132]
 fronts15[30]=sites[30][3]=[821.447,1074.975,4.978,32.3,90,3.202,46.751]
 details15[30]=[821.447,1074.77,5.261,18.195,108.853,-6.673,52.159]
 starts[30]=[821.447,1092.865];faces[30]=[821.447,1074.985]
 sites[30][4]='隔着月湖南岸的垂柳，可以望见上海数学中心专家楼。楼前中央退进，两端凸出，背面有临水阳台。细部和院落尺度按照片与总图推定。'
 aliases[30]='上海数学中心专家楼 SCMS Guest House 学德路 专家公寓'

 sites[10][2]=[902.35,770.91,10.91]
 fronts15[10]=sites[10][3]=[892,776,1.3,77,80,19,39]
 details15[10]=[902.073,769.811,2.863,33.114,239.412,-2.279,45.213]
 starts[10]=[886.376,747.481];faces[10]=[902.153,770.418]
 sites[10][4]='从大草坪向东，穿过经三路的行道树，就是荷花池。池心小岛上长着一簇水杉，东边的小径通往大师林。'
 aliases[10]='荷花池 大师林 经三路 经五路 水杉 大草坪'
 sites[31][2]=[356.981,845.64,33.4]
fronts15[31]=sites[31][3]=[360,850,12,233,41,34,49]
details15[31]=[433.664,875.163,16.11,43.42,38.45,-18.141,51]
starts[31]=[422.839,899.873];faces[31]=[391.298,881.907]
sites[31][4]='从国权北路门进园，左手是 17 号楼，右手是 1 号楼。穿过树荫下的路口，可以走到葡萄架和晾晒草坪。'
aliases[31]='老生活园区 学生公寓 教师公寓 生活区 宿舍 光华餐厅 罗森 国权北路 国政路 葡萄架 晾晒草坪 16号楼'
sites[39][2]=[445.583,912.679,10.546]
fronts15[39]=sites[39][3]=[445.583,912.679,4.831,32.836,29.366,-1.041,32.548]
details15[39]=[445.583,912.679,4.33,17.849,21.539,-7.63,41.43]
sites[39][4]='国权北路人行横道一头是 6 号门，另一头是生活园区的三孔门楼。穿过拱门和白色雨棚，可以走到学生公寓。'
sites[40][4]='沿国政路向西，经过光华餐厅背后的小路便到南侧出入口。门楼和岗亭按总图和附近的建筑样式估建。'
