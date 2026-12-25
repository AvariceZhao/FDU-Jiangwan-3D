const paths={
 list:'M4 5h1m4 0h12M4 12h1m4 0h12M4 19h1m4 0h12',
 walk:'M15 4a2 2 0 1 1-4 0 2 2 0 1 1 4 0M5 13l2-4 5-2 4 5 4 1M12 7l-2 7 5 3 1 5M10 14l-2 4-4 3',
 sun:'M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1.6 1.6m10.8 10.8L19 19M5 19l1.6-1.6M17.4 6.6 19 5M17 12a5 5 0 1 0-10 0 5 5 0 1 0 10 0',
 dusk:'M2 16h20M6 20h12M7 16a5 5 0 0 1 10 0M2 11l2 1M20 12l2-1M12 2v6M9 5l3 3 3-3',
 moon:'M21 13A9 9 0 1 1 11 3a7.8 7.8 0 0 0 10 10Z',
 expand:'M4 9V4h5m6 0h5v5M4 15v5h5m6 0h5v-5',
 small:'M9 4v5H4m16 0h-5V4M4 15h5v5m6 0v-5h5',
 plus:'M4 12h16M12 4v16',minus:'M4 12h16',
 reset:'M2 12h4m12 0h4M12 2v4m0 12v4M20 12a8 8 0 1 1-16 0 8 8 0 1 1 16 0M14 12a2 2 0 1 1-4 0 2 2 0 1 1 4 0',
 label:'M4 3h9l9 9-10 10-9-9V3zM10 8a1.6 1.6 0 1 1-3.2 0 1.6 1.6 0 0 1 3.2 0',
 close:'M6 6l12 12M6 18 18 6',help:'M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0M9 9a3 3 0 1 1 5 2.2c-1.5 1.2-2 1.2-2 3M12 17.4v.2',
 map:'M2 6l7-3 6 3 7-3v15l-7 3-6-3-7 3zM9 3v15M15 6v15',
 book:'M12 6C9 3 6 3 2 4v15c4-1 7-1 10 2 3-3 6-3 10-2V4c-4-1-7-1-10 2v15',
 law:'M2 8l10-6 10 6v1H2zM5 12v6M10 12v6M14 12v6M19 12v6M2 21h20',
 lake:'M2 8q2.5-3 5 0t5 0 5 0 5 0M2 13q2.5-3 5 0t5 0 5 0 5 0M2 18q2.5-3 5 0t5 0 5 0 5 0',
 gate:'M2 21h20M3 21V4h5v17m8 0V4h5v17M8 7h8M8 15a4 4 0 0 1 8 0M2 3h7m6 0h7',
 gym:'M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0M12 2v20M2 12h20M5 5q7 7 0 14M19 5q-7 7 0 14',
 tower:'M2 21h20M4 21V7h8v14m0-10h8v10M7 10h2m-2 4h2m-2 4h2m6-4h2m-2 4h2',
 play:'M6 4v16l14-8Z',pause:'M6 4h4v16H6zM14 4h4v16h-4z'
}
function icon(id){return '<svg aria-hidden="true" viewBox="0 0 24 24" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" fill="'+(['play','pause'].includes(id)?'currentColor':'none')+'"><path d="'+paths[id]+'"/></svg>'}
const sites=[
 ['校园概览','map',null,[936,647,5,325,99,32],'','全景'],
 ['李兆基图书馆','book',[980,624,24],[976,624,10,132,151,16],'沿广场弯曲的拱窗、对称的双塔和门前的倒影池，构成了图书馆面向广场的一侧。背后就是日湖。','图书馆'],
 ['廖凯原法学楼','law',[863,608,24],[866,611,10,137,43,19],'与图书馆隔广场相望。沿长弧形的正立面转到楼后，可以看到屋顶和庭院的围合关系。','法学楼'],
 ['日湖','lake',[1066,643,0],[1057,630,4,264,12,23],'从湖面望向西岸，可以看到图书馆沿湖展开的长排拱窗。沿南岸的韶华大道可通往校门。'],
 ['江湾正门','gate',[gate[0],gate[1],21],[gate[0],gate[1],8,96,32,13],'淞沪路一侧的 1 号门。穿过两座方塔之间的铁门，沿韶华大道向前就是中心广场。','正门'],
 ['综合体育馆','gym',[716,898,19],[685,892,1,330,118,36],'场馆靠近月湖，西侧是田径场和球场。从这里向北可望见校园中心的双塔。','体育馆'],
 ['A 教学楼','tower',[818,678,20],[813,675,7,161,111,22],'位于中心广场西南侧，与西面的智华楼相连。'],
 ['上海数学中心','tower',[1074,567,14],[1070,561,5,165,91,26],'临近日湖北岸，楼体沿水岸转折展开。'],
 ['月湖','lake',[709,1013,0],[699,992,2,316,91,38],'校园南部的水面，弯曲的北岸紧邻体育馆。'],
 ['田径场','gym',[632,827,1],[632,827,2,235,124,53],'田径场位于校园西侧，南北两端分布着球场。'],
 ['荷花池','lake',[896,778,0],[898,779,1,186,79,42],'校园南部林荫道间的一方小池，池心有一座小岛。'],
 ['化学楼','tower',[1290,367,25],[1290,369,9,223,118,30],'位于校区东北角，楼体环绕三座内院展开。'],
 ['全校鸟瞰','map',null,[874,647,4,1990,90,81],'从北侧的科研楼群到南侧的月湖，可以在这里查看校区的整体布局。']
]
/*WALK*/
let current=0,flight=null,touring=false,tourAt=0,last=0,labels=true,tourStep=0
const pins=[],markers=[],dock=el('dock'),times=el('times'),card=el('card'),about=el('about')
function button(host,name,ic,fn){
 let b=document.createElement('button');b.innerHTML=icon(ic)+'<span>'+name+'</span>';b.title=name;b.setAttribute('aria-label',name);b.onclick=fn;host.append(b);return b
}
let which15=0
function inset15(){
 if(card.hidden||document.body.classList.contains('hide15')||current===12)return
 let horizontal=innerWidth>=950&&innerHeight>510?min(118,innerWidth*.077):0
 let vertical=innerWidth<740&&innerHeight>610?innerHeight*.123:0
 // In landscape, keep the school seal and the fanlight clear of both
 // the location card and the time selector. No inset in first person.
 if(selectedStreet17&&innerHeight<=510&&innerWidth>innerHeight&&(current===6||current===34)){
  horizontal=min(99,innerWidth*.109)
  vertical=-innerHeight*(current===34?.039:.136)
  const f=(current===34?1.033:1.352)*max(1,1.94*innerHeight/innerWidth)
  const w=innerWidth*f,h=innerHeight*f
  cam.setViewOffset(innerWidth,innerHeight,(innerWidth-w)*.5-horizontal,(innerHeight-h)*.5+vertical,w,h)
  return
 }
 cam.setViewOffset(innerWidth,innerHeight,-horizontal,vertical,innerWidth,innerHeight)
}
function choose15(ix){
 selectedStreet17=null
 for(let tile of document.querySelectorAll('#detail15 button[data-place]'))tile.setAttribute('aria-pressed','false')
 which15=ix
 for(let b of el('angles15').querySelectorAll('button[data-angle]'))b.setAttribute('aria-pressed',+b.dataset.angle===ix)
}

const lakeAngles17={
 stone:['草坪景石',[735.9257,964.7806,1.186,5.097,276.3,3.92,42.98]],
 seats:['弧形看台',[765.3333,973.2203,.0052,7,75.362,7.79,59.43]],
 water:['望向南岸',[745.8735,1065.4244,4.8509,91,282.476,-2.15,51.4]]
}

const pondAngles17={
 south:['南岸',[896,776,1.9,39,96,1.4,41]],
 road:['经三路',[882.7058,704.833,2.0076,13,171.192,-1.4,43]],
 grove:['大师林',[971,807,1.67,102,71,37,44]],
 lawn:['大草坪',[853,771,1.478,96,133.476,26.847,47.324]]
}
const streetViews17={"15-plaza":["红砖前庭",[1040.9302,489.5345,6.2242,26,64.8,-10.2,52]],"15-garden":["两侧庭院",[1027,462,4,146,348,58,45]],"15-both":["两楼俯瞰",[1020,458,2,219,244,75.3,40]],"16-stone":["题名石",[1010.4863,424.4973,3.2169,11,18.773,-8,61]],"16-court":["弧纹铺地",[1009.4429,419.9813,0.7441,29,6.773,25,52]],"16-both":["两楼俯瞰",[1020,458,2,219,244,75.3,40]],"45-street":["拱门前",[790.6831,669.5761,5.9241,19,111.099,-13,59]],"45-west":["智华楼梯",[789.2517,660.686,3.7311,6,23.099,-20,69]],"45-east":["A 楼梯",[797.3262,664.0769,3.3701,5,191.099,-20,71]],"45-sky":["看天井",[792.515,665.6564,6.8044,10,291.099,-31,66]],"15-lake":["日湖方向",[1041.18,559.7,1,610,302.1,56.8,30.65]],"16-lake":["日湖方向",[1041.18,559.7,1,610,302.1,56.8,30.65]],"13-arcade":["七跨拱廊",[1144.3012,367.2764,4.4559,30.7,84.277,-4.725,31.97]],"13-columns":["柱廊侧面",[1147.7933,365.1396,3.2817,13,58.418,-6.731,46.53]],"13-glass":["玻璃门",[1143.7165,365.999,2.2168,7.32,87.529,-4.543,48.218]],"13-crown":["弧形檐口",[1145.0817,367.2532,21.936,31.7,86.532,-38.783,28.464]],"13-yard":["西院俯瞰",[1099.17014,348.52748,1.47,82.56,164.982,87.5,45.53]],"13-yard-door":["侧门走道",[1123.70684,353.11374,1.36,6.98413,218.61137,2.64253,52],[1120.95052,351.42361,15.6767,-6.42736]],"13-yard1":["① 玻璃棚",[1116.565,350.0327,0.47308,4.758,377.597,14.769,81.4],[1120.95052,351.42361,197.597,-14.769]],"13-yard2":["② 外机",[1113.92268,341.36874,0.80097,4.758,312.792,10.72,65.64],[1117.09856,337.93813,132.792,-10.72]],"13-yard3":["③ 草坪",[1101.45156,345.56327,0.65942,4.758,295.322,12.46,81.63],[1103.43865,341.36373,115.322,-12.46]],"13-yard4":["④ 车道",[1081.46018,350.79997,0.44548,4.758,277.74,15.113,74.26],[1082.07881,346.24838,97.74,-15.113]],"13-yard-corner":["转角门口",[1121.85141,352.42505,1.34717,4.8,229.982,4,56],[1118.77239,348.75796,49.982,-4]],"13-yard-apron":["停车区",[1117.24087,345.36578,-0.11611,4.8,213.982,22,55],[1113.55047,342.87826,33.982,-22]],"13-yard-threshold":["门口看猫",[1126.60181,352.14874,0.917,3.56755,175.05656,12.48093,53],[1123.13153,352.4489,-4.94344,-12.48093]],"13-yard-feed":["左侧食碗",[1120.05394,353.02151,0.357,1.48406,280.17535,37.52725,50],[1120.95052,351.42361,120.83834,-33.08867]],"13-yard-pipes":["右侧银管",[1122.05546,348.07078,0.905,3.61557,468.23993,12.47479,59],[1120.95052,351.42361,288.23993,-12.47479]],"13-yard-cat":["屋顶黑白猫",[1116.40729,354.41986,0.61732,2.04287,297.22632,6.76601,13.61],[1116.87708,352.7577,110.62876,-30.99986]],"13-yard-beds":["门内猫窝",[1126.11551,351.84776,0.389,1.34245,510.40287,29.93953,47],[1124.86804,352.43718,340.89702,-44.63574]],"22-bikes":["单车停放区",[920.38408,356.562806,0.692,8.701962,261.922733,6.718136,50],[919.169777,348.00633,81.922733,-6.718136]],"22-row":["车排正面",[919.51972,357.541896,0.594,7.250491,218.3292,8.662307,68],[913.896876,353.096587,38.3292,-8.662307]],"21-kfc":["南食堂 · 肯德基",[709.34823,734.18693,2.1407,13,217.755,-1.978,67],[698.93027,726.19089,37.755,1.978]],"21-shop":["店面近景",[705.72617,742.38462,2.91205,6.65,260.83633,-10.58926,64],[704.68516,735.93129,80.83633,10.58926]],"6-east":["东门前广场",[845.06603,683.21121,4.52325,24.72,17.789,-6.67,65.529],[868.44481,690.71236,-160.438,3.7]],"6-letter":["弧墙门额",[846.183569,685.337765,5.545039,13,49.953193,-17.285543,12.098222],[854.17017,694.84005,-130.046807,17.285543]],"6-entry":["门厅台阶",[843.14214,682.0319,3.3358,10.5,25.693,-9.25,62],[852.48097,686.52497,-154.307,9.25]],"34-stone":["校名石",[1337.3104,478.81978,1.20987,5.58,35.9,4.215,42.6],[1341.81821,482.08289,-144.1,-4.215]],"34-entry":["闸机入口",[1335.01474,482.19724,1.4845,8.1,34.2,1.1,56.9],[1341.71286,486.74928,-160,-1.1]]}
 Object.assign(streetViews17,{"13-yard-pipes":["右侧银管",[1122.48237,346.58728,0.8607,3.4,486.982,12.3,46],[1120.484004176848,349.2409432887134,306.98199999999997,-12.3]]});
 for(const [key,angle] of Object.entries({"13-yard1":[1116.166731,349.524585,0.421342,4.758,379.019,14.38,75.680145],"13-yard2":[1113.881517,341.290259,0.762342,4.758,312.069,9.48,53.480354],"13-yard-cat":[1116.4724603,354.4410352,0.5452586,2.04287,295.30632,8.80601,13.61],"13-yard3":[1101.739419,345.75923,0.567328,4.758,299.042,12.19,72.85489],"13-yard4":[1082.431186,350.675452,0.038252,4.758,272.785,19.2,55.920485],"13-yard-beds":[1126.113159,351.844107,0.678,1.14,166.477076,36.48776,46.073983],"13-yard-feed":[1119.979071,353.204952,0.167286,1.59,218.05,43.313,49.555951],"13-yard-door":[1122.035371,353.414866,2.127485,5.708,234.982,-5,57.788376],"13-yard-pipes":[1121.647156,347.051709,0.95093,2.78,488.166,10.3,40.876708]}))streetViews17[key][1]=angle;
 const seasonScenes18={"10-peony":["校友林牡丹",[978.7586672,740.6109538,0.2553748,6.5,212,8,60],[973.3,737.2,32,-8]],"10-lotus":["荷花池夏荷",[881.9774566,798.4987105,-0.5277179,5.9,73,6,55],[882.1,811.66,271,-19]],"33-ginkgo":["韶华大道银杏",[1003.3558601,695.1832851,5.8902702,33,392.108,-7.33,63],[1031.08,712.58,212.108,7.33]],"8-winter":["月湖水杉",[745.9626758,1018.093737,6.6089818,62,326,-3.8,53],[797.25,983.5,146,3.8]]}
 Object.assign(streetViews17,seasonScenes18)
 let selectedStreet17=null
 // A portrait or a doorway can start closer than the usual map zoom limit.
 // Use the same floor for pinch, wheel and keyboard zoom.
 function streetMin17(){
  return selectedStreet17?.[2]?clamp(selectedStreet17[1][3]*.336,.57,12):12
 }
 function streetFocus17(key,direct=false){
  revealScene18=false
  let aim=streetViews17[key]?.[1]
  if(!aim)return
  const previousCourt=!!selectedStreet17
  stop();choose15(0)
  if(streetViews17[key][2])selectedStreet17=streetViews17[key]
  for(let el of document.querySelectorAll('#detail15 button[data-place]'))el.setAttribute('aria-pressed',String(key===el.dataset.place))
  for(let op of el('angles15').querySelectorAll('button[data-angle]'))op.setAttribute('aria-pressed','false')
  if(direct||selectedStreet17||previousCourt){
   flight=null;view=aim.slice();dirty=true
  }
  else move(aim.slice(),879)
 }
 Object.assign(streetViews17,{"31-entry16":["16 号楼门口",[357.30126,885.65317,0.775,12.35,311.994,4.314,43.513],[365.540648,876.500476,131.994,-4.314]],"31-avenue":["园内主路",[412.15551,893.86299,3.20909,12.35,389.36,-7,62],[422.839,899.873,209.36,7]],"31-hall16":["16 号楼",[362.56242,879.63375,5.10812,12.35,299.36,-16,68],[368.383,869.287,119.36,16]],"31-vines":["葡萄架",[353.51262,839.69313,2.56549,12.35,190.5,-4,54],[341.399,837.448,10.5,4]],"31-street":["沿街店铺",[431.23655,937.67123,3.63597,12.35,334,-9,61],[442.2,932.324,154,9]]})
function localCard17(i){

  const porchBar=el('porticoViews17')
  if(porchBar)porchBar.remove()
  el('related17').setAttribute('aria-label','附近地点')
  card.classList.toggle('front17',i===6||i===34)
  if([6,13,15,16,21,22,31,34,45].includes(i)){
   const hasStops=[6,13,21,22,31,34].includes(i)
   const bar=hasStops?document.createElement('nav'):el('related17')
   if(hasStops){bar.id='porticoViews17';el('related17').before(bar)}
   bar.setAttribute('aria-label','建筑细节')
   bar.replaceChildren();bar.hidden=false
   for(let [key,[label]] of Object.entries(streetViews17)){
    if(!key.startsWith(i+'-'))continue
    const b=document.createElement('button')
    b.dataset.place=key;b.textContent=label
    if(key==='13-yard'||key==='13-yard-door'||hasStops&&i!==13)b.setAttribute('class','yardTop17')
    if(streetViews17[key][2])b.title=(i===13?'西院 · ':'')+label+'，按 F 从这里步行'
    b.onclick=()=>streetFocus17(key)
    bar.append(b)
   }
   if(i===15||i===16){
    const alt=i===15?16:15
    const b=document.createElement('button')
    b.textContent=i===15?'生科楼':'物理楼';b.title=sites[alt][0];b.onclick=()=>pickSite(alt);bar.append(b)
   }
   if(!hasStops){card.scrollTop=0;return}
  }
 if(i===10){
  const bar=el('related17');bar.replaceChildren();bar.hidden=false
  for(let [name,q] of Object.values(pondAngles17)){
   const b=document.createElement('button')
   b.textContent=name;b.onclick=()=>{stop();move(q.slice(),860)}
   bar.append(b)
  }
  card.scrollTop=0;return
 }
 if(i===8){
  const bar=el('related17');bar.replaceChildren();bar.hidden=false
  for(let [name,q] of [...Object.values(lakeAngles17),['体育馆',null]]){
   const b=document.createElement('button')
   b.textContent=name;b.onclick=()=>{if(!q)return pickSite(5);stop();move(q.slice(),853)}
   bar.append(b)
  }
  card.scrollTop=0;return
 }
 const related=el('related17')
 const names={17:'环境楼',18:'材料楼',11:'化学楼',34:'二号门',46:'路口位置',6:'A 教学楼',20:'智华楼',21:'江湾食堂',45:'大拱门',2:'法学楼',13:'二叉',14:'一叉',41:'蜜雪冰城',42:'夸父炸串',43:'全家',44:'碳硅之舞',22:'北食堂',16:'生命学院'}
 let ids=({11:[18,17,13,34],18:[17,11,43,34],17:[18,43,14,34],34:[17,18,11,43],6:[45,20,21,2],20:[6,45,21,2],21:[6,45,20,22],45:[6,20,21,2],2:[6,45,20,21],13:[44,46,41,43],46:[13,41,42,43],41:[13,42,43,46],42:[13,41,43,46],43:[13,41,42,46],44:[13,41,42,43],22:[13,46,41,43],14:[13,41,42,43]})[i]||[]
 related.replaceChildren();related.hidden=!ids.length
 for(let j of ids){
  let b=document.createElement('button')
  b.textContent=names[j];b.onclick=()=>pickSite(j);b.title='前往'+sites[j][0]
  b.setAttribute('aria-label',b.title);related.append(b)
 }
 card.scrollTop=0
}
function selectFacade15(i){
 localCard17(i)
 choose15(0)
 el('near15').hidden=!details15[i];el('detail15').hidden=i===12
 el('angles15').querySelector('[data-angle="1"]').textContent=isGate16(i)?'内侧':'斜侧'

 el('near15').textContent=i===11?'门前':i===17?'门厅':i===18?'石阶':i===46?'看全家':i===22?'扶梯':'近景'
 if([46,43,21,22,20,17,18,11].includes(i))el('angles15').querySelector('[data-angle="1"]').textContent=i===11?'路口':i===17?'北门':i===18?'斜上方':i===46?'看餐车':i===43?'经三路':i===22?'石阶':i===20?'食堂侧':'西南门'
 el('angles15').querySelector('[data-angle="2"]').textContent=i===46?'路口':'俯瞰'
 el('angles15').firstElementChild.textContent=i===17?'南庭':i===46?'楼群':isGate16(i)?'外侧':[3,8,9,10,11,16,17,31,32,33].includes(i)?'主视角':'正面'
}
function angleView15(i,ix){
 if(i===10&&ix===1)return [886.566,761.099,1.249,121.744,145.284,16.328,46.807]
 if(i===10&&ix===2)return [898,777,1,148.484,92.528,71.391,42.315]
 if(i===29&&ix===1)return [923.398,957.3458,4.066,53.492,37.833,15.816,43.007]
 if(i===29&&ix===2)return [918.2252,951.6259,2.876,61.275,107.741,66.581,41.173]
 if(i===30&&ix===1)return [819.39,1067.431,5.739,43.423,304.861,11.27,39.826]
 if(i===30&&ix===2)return [821.447,1073.967,3.837,56.202,73.138,62.329,44.737]
 if(i===41&&ix===1)return [1187.971,457.179,2.14,12.773,27,10,41]
 if(i===42&&ix===1)return [1189.62,455.245,1.879,11.675,68,15.73,46.922]
 if(i===8&&ix===1)return [714.15,944.771,6.09,119,91.228,3.867,26.33]
 if(i===8&&ix===2)return [721.195,996.705,1.072,197,88.238,89.933,53.65]
 if(i===5&&ix===1)return [699.75,881.1411,7.1325,72,227.102,21.722,48.51]
 if(i===5&&ix===2)return [715.015,897.617,1.634,142.9,88.476,89.96,44.71]
 if(i===32&&ix===1)return [925.2879,632.7593,7.5973,31,114.798,-3.17,54.61]
 if(i===32&&ix===2)return [918.3322,642.2085,0.4154,77.51,32.108,86.74,48.91]
 if(i===2&&ix===1)return [865.4727,592.9639,10.5125,66,235.108,19,48]
 if(i===2&&ix===2)return [873.7746,614.2488,-1.6091,129,32.108,87.971,46.539]
 if(i===1&&ix===1)return [995.0902,589.7213,9.7931,67,292.505,14.625,42]
 if(i===1&&ix===2)return [974.98,622.6488,25.1135,113,298.426,87.432,47]
 if(i===3&&ix===1)return [1006.4492,670.6918,4.702,45,39.153,-5.161,38.841]
 if(i===33&&ix===1)return [1005.8566,717.3809,5.3767,24,90.638,9.314,64]
 if(i===33&&ix===2)return [982.2534,708.5922,19.4971,84,34.108,61.362,49.531]

 if(i===3&&ix===2)return [1044.2849,650.4087,28.629,109,32.108,64.152,52.616]
 if(i===4&&ix===1)return [1088.6905,748.864,4.13,42.393,212.267,7.641,42.17]
 if(i===4&&ix===2)return [1090.7566,750.3765,.547,74.978,32.108,72.127,42.686]
 if(i===24&&ix===1)return [826.3878,442.4751,2.7566,18,104.855,-3.413,46]
 if(i===24&&ix===2)return [827.517,422.4022,0.9769,62.2,45.858,83.283,41]
 if(i===19&&ix===1)return [891.5529,466.0855,12.9288,54.605,128.666,-3.537,42.9]
 if(i===19&&ix===2)return [888.645,462.137,10.466,123.228,34.934,66.821,42.976]
 if(i===23&&ix===1)return [1032.6347,285.9917,4.559,28.461,167.492,-5.743,40.534]
 if(i===23&&ix===2)return [1026.082,264.835,4.532,103.63,112.416,75.04,33.689]
 if(i===16&&ix===1)return [1037.0497,370.4613,10.8189,40,-18.227,6,42]
 if(i===16&&ix===2)return [988.2721,386.3912,2.7606,143,80.773,81,41]
 if(i===6&&ix===1)return [830.474,676.261,10.526,56.9,52.47,12]
 if(i===6&&ix===2)return [814.798,671.389,9.774,86.577,111.099,67.31]
 if(i===20&&ix===2)return [757.781,680.453,1.71,129.116,111.099,70.768]
 if(i===20&&ix===1)return [763.512,668.578,3.508,21.126,105.583,3.773]
 if(i===45&&ix===1)return [792.671,662.503,9.661,76.907,307.072,23.679]
 if(i===45&&ix===2)return [782.992,661.251,7.642,153.291,111.099,60.271]
 if(i===13&&ix===1)return [1140.362,342.26,11.61,112.943,29.91,19.7]
 if(i===13&&ix===2)return [1141.313,344.934,4.782,139.57,83,66.01]
 if(i===22&&ix===1)return [...canteenXY17(18.407,9.623),5.91,22.916,14,5.61,58.611]
 if(i>=25&&i<=28&&ix===1){
  const a=[[52.15,72.72],[48.125,99],[52.15,-95],[48.125,149]][i-25]
  return [...sites[i][2].slice(0,2),23.645,...a,-8,74.95]
 }
 if(i>=25&&i<=28&&ix===2)return [...sites[i][2].slice(0,2),20.11,144.81,canteenBearing17+95.14,71.98]
 if(i===22&&ix===2)return [mealX17,mealZ17,3.14,137,41,69]
 if(i>=41&&i<=43&&ix===2)return [1205.373,469.917,1.1,112,90,74.87]
 if(i===43&&ix===1)return [1246.91,477.354,1.53,21.807,175.24,.587]
 if(i===46&&ix===2)return [1205.373,469.917,1.1,cam.aspect<.84?87:112,90,74.87]
 if(i===46&&ix===1)return [1194.831,454.533,2.35,39.707,45.211,-.94]
 if(i===11&&ix===1)return [1227.673,386.731,7.71,30.611,192.273,-11.267,61.64]
 if(i===11&&ix===2)return [1284.9,369.297,10.673,131.455,122.766,58.89,43.944]
 if(i===17&&ix===1)return [1274.581,494.512,11.94,42.768,-80.779,-10.964,59.542]
 if(i===17&&ix===2)return [1271.532,510.941,7.8,126.278,94.85,67.6]
 if(i===18&&ix===1)return [1289.439,434.114,14.756,84.546,141.443,22.726]
 if(i===18&&ix===2)return [1288.535,437.868,9.133,104.826,102.711,64.876]
 if(i===21&&ix===1)return [720.251,747.01,8.332,49.727,142,7.9]
 if(i===21&&ix===2)return [736.252,734.11,8.69,84.512,308.683,37.723]
 if(ix===3&&details15[i])return details15[i].slice()
 let q=home(i)
 if(ix===1&&isGate16(i)){q[4]+=180;q[3]=i===4?55:q[3]*.93;q[5]=i===4?4:5;return q}
 if(ix===1){
  q[4]+=[14,1,13,15,4,6,21,23].includes(i)?-31:29
  q[5]=[11,16,18,25,26,27,28].includes(i)?37:17
  if([13,2,1,20,21,5,7,23].includes(i))q[3]*=.93
 }
 if(ix===2){q[4]+=11;q[5]=66;q[3]*=1.32
  if([13,11,18,16,14,17].includes(i)){
   q[0]=sites[i][2][0];q[1]=sites[i][2][1];q[3]*=1.29
  }
 }
 return q
}
el('angles15').onclick=e=>{
 if(!e.target.hasAttribute('data-angle'))return
 stop();choose15(+e.target.dataset.angle);move(angleView15(current,which15),855)
}
for(let i of [19,24])sites[i][4]+=' 缺少完整外景实拍，外观为近似示意。'


function home(i){
 let p=sites[i][3].slice()
 if(i===46&&cam.aspect<1.24){p[3]=cam.aspect<.97?239:286;p[0]=1181;p[1]=437}else if(i===0||i===12)p[3]*=max(1,(i===12?.98:1.24)/cam.aspect);else if(i!==22)p[3]*=max(1,min(1.065,1.54/cam.aspect))
 return p
}
function move(to,ms=1050){
 const from=view.slice(),delta=to[4]-from[4]
 to[4]=from[4]+((delta%360)+540)%360-180
 flight={from,to,start:performance.now(),ms:matchMedia('(prefers-reduced-motion: reduce)').matches?0:ms}
}
function stop(){touring=false;el('tour').innerHTML=icon('play')+'自动漫游';el('tour').setAttribute('aria-pressed','false')}
function pickSite(i,auto=false){leaveLookout17();document.body.classList.remove('hide15');
 if(!auto)stop()
 current=i;selectFacade15(i)
 move(home(i),auto?1750:1080)
 card.hidden=!i
 card.querySelector('h2').textContent=sites[i][0];card.querySelector('p').textContent=sites[i][4]
 Array.from(dock.children).forEach((b,j)=>b.setAttribute('aria-pressed',j===(i===12?0:i)))
 el('hint').hidden=true
 dirty=true
}
sites.forEach(([name,ic,p,v,desc,short],i)=>{
 if(i<6)button(dock,short||name,ic,()=>pickSite(i))
 if(i&&i<=12)button(about.querySelector('section'),name,ic,()=>{about.close();pickSite(i)})
 if(p){
  let b=button(el('pins'),name,ic,()=>pickSite(i));b.className='pin'
  pins.push({b,i,pos:new V(p[0],p[2],p[1])})
 }
})
const captions17=[
  [1142.46,433.651,'二 叉 前 草 坪',true],
  [1157.97,474.508,'经三路',false],
  [1216.844,410.42,'纬二路',false],
  [1135.19,385.15,'经二路',false],
 ].map(([x,z,t,isGrass])=>{
  const c=document.createElement('div');c.className=isGrass?'grassLabel17':'wayLabel17';c.hidden=true;c.innerText=t
  el('pins').append(c);return [c,new V(x,.19,z),isGrass]
 })
 let revealScene18=false
 function scenic18(){
  return !walking&&!revealScene18&&!!selectedStreet17&&Object.values(seasonScenes18).includes(selectedStreet17)&&
   selectedStreet17[1].every((v,i)=>view[i]===v)
 }
 function project(){
  const composed18=scenic18()
  el('label').setAttribute('aria-pressed',labels&&!composed18)
 const explain17=!walking&&labels&&current===46&&which15===0&&view[5]>51&&view[3]>180&&!card.hidden
 for(const [c,pos,g] of captions17){
  if(g&&c.dataset.short!==String(innerWidth<770)){c.dataset.short=String(innerWidth<770);c.textContent=innerWidth<770?"大草坪":"二 叉 前 草 坪"}
  const p=pos.clone().project(cam),px=(1+p.x)*innerWidth*.5,py=(1-p.y)*innerHeight*.5
  c.hidden=!(explain17&&p.z>0&&p.z<1&&px>75&&px<innerWidth-75&&py>170&&py<innerHeight-123&&(innerWidth>970||g)&&!(px<390&&py>innerHeight-354))
  if(!c.hidden){c.style.left=px+'px';c.style.top=py+'px'}
 }
 if(updateDoor())return
 el('needle').setAttribute('transform','rotate('+(walking?-90-player.yaw:90-view[4])+' 25 25)')
 if(walking)track()
 const w=innerWidth,h=innerHeight,seen=[],d=view[3]
 const order=walking?pins.slice().sort((a,b)=>a.pos.distanceToSquared(cam.position)-b.pos.distanceToSquared(cam.position)):pins
 for(let {b,i,pos} of order){
  let anchor=pos.clone(),distance=hypot(pos.x-player.x,pos.z-player.z)
  if(b._corner17&&(walking||!current||card.hidden)){
    b._corner17=false;b.classList.remove('anchorA17','anchorB17');b.innerHTML=icon(sites[i][1])+sites[i][0]
  }
  if(walking)anchor.y=min(max(3.8,pos.y*1.21),distance*.55)
  let v=anchor.project(cam),x=Math.round((1+v.x)*w/2),y=Math.round((1-v.y)*h/2)
  let show=labels&&v.z<1&&v.z>0&&x>(w<600?58:76)&&x<w-(w<600?58:76)&&y>105&&y<h-78&&!(y<162&&(x<360||x>w-350))&&!(x>w-152&&y>h-418)&&!(x<355&&y>h-238&&!card.hidden)
  if(walking){
   show=labels&&distance>5&&distance<131&&v.z<1&&v.z>0&&x>82&&x<w-82&&y>93&&y<h-80&&!(y<187&&x<327)&&!(y<145&&x>w-337)&&!(x<202&&y>h-190)
  }else{
   if(y<211&&x<467)show=false
   if(current===i&&current<13&&!card.hidden)show=false
   if(current&&current!==12&&!card.hidden){
   const court=labels&&!walking&&view[5]>45&&(current===46&&which15===0||which15===2&&(current===46||current>=41&&current<=43))
   const key=i===41||i===43
   b.classList.toggle('anchorA17',court&&i===41)
   b.classList.toggle('anchorB17',court&&i===43)
   if(key&&b._corner17!==court){
    b._corner17=court
    b.innerHTML=court?(i===41?'<strong>A</strong>蜜雪 · 夸父':'<strong>B</strong>全家'):icon(sites[i][1])+sites[i][0]
   }
   show=!!(court&&(key||[13,14,17,18,11].includes(i)&&which15===0&&w>790)&&v.z>0&&v.z<1&&y>(key?99:112)&&y<h-92&&x>91&&x<w-83&&!(x<383&&y>h-326))
  }if(!current&&!isGate16(i)&&![1,2,3,4,6,13,14,15,19,20].includes(i))show=false
   if(w<680&&i>=13&&y<250)show=false
  }
  if(composed18||y<181&&(x>w-369||w<=760))show=false
  if(show&&!b._corner17&&seen.some(p=>abs(p[0]-x)<153&&abs(p[1]-y)<62))show=false
  b.hidden=!show
  if(show){b.style.left=x+'px';b.style.top=y+'px';b.classList.toggle('active',current===i);seen.push([x,y])}
 }
}
function toggle(){
 if(touring){stop();flight=null;return}
 touring=true;tourStep=0;tourAt=0
 el('tour').innerHTML=icon('pause')+'暂停漫游';el('tour').setAttribute('aria-pressed','true')
}
// Allow up to two frames in flight. If the GPU is behind, input
// and the flight clock still advance. The pending draw stays dirty, so the
// final pose is presented even if the pointer or motion stops here.
const present181=(()=>{
 const gl=renderer.getContext(),pending=[]
 let supported=typeof gl.fenceSync==='function'
 function clear(){
  while(pending.length)gl.deleteSync(pending.shift().fence)
 }
 renderer.domElement.addEventListener('webglcontextlost',()=>{pending.length=0})
 return ()=>{
  if(supported){
   while(pending.length){
    const {fence,at}=pending[0]
    const state=gl.clientWaitSync(fence,0,0)
    if(state===gl.TIMEOUT_EXPIRED&&performance.now()-at<250)break
    if(state===gl.WAIT_FAILED){clear();supported=false;break}
    gl.deleteSync(fence)
    pending.shift()
   }
   if(pending.length>=2)return
  }
  draw()
  if(supported){
   const fence=gl.fenceSync(gl.SYNC_GPU_COMMANDS_COMPLETE,0)
   if(fence)pending.push({fence,at:performance.now()})
  }
  project()
 }
})()

function tick(now){
 if(!room&&!document.hidden)fieldTick17(now)
 if(walking){advance(now-last);tickNorth17(now-last);tickShop17(now-last);apertureTick17(now-last)};animateOne16(now-last)
 if(touring&&!about.open){
  if(now>=tourAt){
   let route=[4,1,2,6,7,14,13,15,11,21,22,25,5,3,0]
   if(tourStep===route.length)stop()
   else{pickSite(route[tourStep++],true);tourAt=now+7400}
  }else if(!flight){view[4]+=min(64,now-last)*.004;dirty=true}
 }
 last=now
 if(flight){
  let {start,from,to,ms}=flight,t=ms?clamp((now-start)/ms,0,1):1,u=t*t*(3-2*t)
  view=from.slice(0,6).map((x,i)=>x+(to[i]-x)*u);if(from[6]||to[6]){view[6]=(from[6]||36)*(1-u)+(to[6]||36)*u;if(t===1&&!to[6])view.length=6}
  let travel=hypot(to[0]-from[0],to[1]-from[1])
  view[3]+=sin(pi*u)*travel*.45
  view[5]+=sin(pi*u)*min(13,travel*.055)
  if(t===1)flight=null
  dirty=true
 }
 weatherPass18.tick(now)
 if(dirty)present181()
 requestAnimationFrame(tick)
}
function interrupt(){
 dropSky18()
 leaveLookout17()
 stop();flight=null;dirty=true;el('hint').hidden=true
}
function zoom(f){
 interrupt()
 let to=view.slice();to[3]=clamp(to[3]*f,streetMin17(),max(2200,1950/cam.aspect));move(to,245)
}
function pan(dx,dy){
 const a=view[4]*D,k=.592*view[3]/innerHeight
 dy/=max(.31,sin(view[5]*D))
 view[0]=clamp(view[0]-k*(dx*sin(a)+dy*cos(a)),310,1400)
 view[1]=clamp(view[1]-k*(-dx*cos(a)+dy*sin(a)),160,1120)
}
let ptr=new Map(),map=el('map')
map.oncontextmenu=e=>e.preventDefault()
map.onpointerdown=e=>{
 if(document.activeElement===dial17)dial17.blur()
 if(walking){
  if(document.pointerLockElement!==map){
   drag={id:e.pointerId,x:e.clientX,y:e.clientY,moved:false};map.setPointerCapture(e.pointerId)
  }
  return
 }
 interrupt();map.setPointerCapture(e.pointerId);ptr.set(e.pointerId,e)
}
map.onpointermove=e=>{
 if(walking){
  if(drag&&drag.id===e.pointerId&&document.pointerLockElement!==map){
   let dx=e.clientX-drag.x,dy=e.clientY-drag.y
   if(abs(dx)+abs(dy)>1)drag.moved=true
   look(dx*1.7,dy*1.7);drag.x=e.clientX;drag.y=e.clientY
  }
  return
 }
 if(!ptr.has(e.pointerId))return
 let old=ptr.get(e.pointerId),dx=e.clientX-old.clientX,dy=e.clientY-old.clientY
 ptr.set(e.pointerId,e)
 if(ptr.size>1){
  let q=Array.from(ptr.values()).find(a=>a!==e)
  const dist=v=>max(10,hypot(q.clientX-v.clientX,q.clientY-v.clientY))
  view[3]=clamp(view[3]*dist(old)/dist(e),streetMin17(),max(2200,1950/cam.aspect));pan(dx*.5,dy*.5)
 }else if(e.buttons===2||e.shiftKey||e.buttons===4)pan(dx,dy)
 else{view[4]+=dx*.29;view[5]=clamp(view[5]+dy*.21,-18,87)}
 dirty=true
}
map.onlostpointercapture=map.onpointercancel=map.onpointerup=e=>{
 if(drag?.id===e.pointerId){
  if(e.type==='pointerup'&&!drag.moved&&e.pointerType==='mouse')lock()
  drag=null
 }
 ptr.delete(e.pointerId)
}
map.onwheel=e=>{e.preventDefault();if(walking)return;interrupt();view[3]=clamp(view[3]*Math.exp(clamp(e.deltaY*(e.deltaMode?.028:.0011),-.45,.45)),streetMin17(),max(2200,1950/cam.aspect))}
map.ondblclick=()=>!walking&&zoom(.68)
for(let id of ['expand','plus','minus','reset','label','help','close'])el(id).innerHTML=icon(id)
about.querySelector('.close').innerHTML=icon('close')
about.querySelector('.close').onclick=()=>about.close()
el('help').onclick=()=>{stop();about.showModal()}
el('close').onclick=()=>{card.hidden=true;dirty=true}
el('label').onclick=()=>{if(scenic18()&&labels)revealScene18=true;else labels=!labels;el('label').setAttribute('aria-pressed',labels);project()}
el('compass').onclick=()=>{if(walking){player.yaw=-90;dirty=true;return}interrupt();let p=view.slice();p[4]=90;move(p,600)}
el('expand').hidden=!document.fullscreenEnabled
el('expand').onclick=()=>document.fullscreenElement?document.exitFullscreen():document.documentElement.requestFullscreen()
document.onfullscreenchange=()=>{el('expand').innerHTML=icon(document.fullscreenElement?'small':'expand');el('expand').title=document.fullscreenElement?'退出全屏':'全屏显示'}
el('plus').onclick=()=>zoom(.78);el('minus').onclick=()=>zoom(1.28)
el('reset').onclick=()=>pickSite(0)
el('tour').onclick=toggle
const dial17=el('sunTime17'),jump17=el('lookSun17'),dialReading17=el('sunText17')
let atSky18=null
function seekSky18(){
 const sunlit=sunlight17.value.y>-.008,ray=sunlit?sunlight17.value:celestial17.value
 player.yaw=Math.atan2(ray.z,ray.x)/D
 player.pitch=clamp(Math.asin(ray.y)/D-7.8,-2,79)
 dirty=true
}
function dropSky18(restore=false){
 if(!atSky18)return
 if(restore){[player.yaw,player.pitch]=atSky18;dirty=true}
 atSky18=null;dialLabels17()
}
const skyToggle177=el('sky177'),panel18=el('climatePanel18'),strength18=el('intensity18')
const viewKeys18=Object.keys(seasonScenes18)
el('seasonView18').addEventListener('click',()=>{
 if(room||walking)return
 const key=viewKeys18[climate18.season]
 panelOpen18(false)
 pickSite(parseInt(key,10))
 streetFocus17(key,true)
 card.hidden=true
})
const seasonArt18=[
 ['#bb5076','M12 9C5-1 19-1 12 9 M15 11C20 0 25 13 15 11 M14 14C25 16 14 25 14 14 M10 14C10 25-1 16 10 14 M9 11C-1 13 4 0 9 11 M13.5 12a1.5 1.5 0 1 1-3 0 1.5 1.5 0 1 1 3 0'],
 ['#278054','M12 18C6 14 6 9 12 3q8 8 0 15Z M8 11 3 8q-1 10 9 10 10 0 9-10l-5 3 M5 21h14'],
 ['#b86c11','M12 21Q10 14 2 12 0 5 11 3l1 5 1-5q11 2 9 9-8 2-10 9Z M12 19 7 7m5 12 5-12'],
 ['#53728f','M12 22V4m0 10L4 8V4m0 4H1m11 9 8-8V5m0 4h3M12 8l4-5m-4 6L8 4']
]
const weatherArt18=[
 ['#c98010',paths.sun],['#63768b','M7 19a5 5 0 1 1 .3-10 6.45 6.45 0 0 1 12.4 2A4 4 0 1 1 19 19H7Z M2 6l3-2 2 1'],
 ['#246ab1','M5 14a4 4 0 0 1 .7-8 6 6 0 0 1 11.5 1A4 4 0 0 1 19 15M9 12l-2 5m8-5-2 5m-2 1-1 3m7-3-1 3'],
 ['#5d7683','M5 9a4 4 0 0 1 3-4 5 5 0 0 1 9 2q3-1 4 2 M2 12h14m3 0h3M4 16h17M1 20h6m3 0h9'],
 ['#2576a8','M12 2v20M3.34 7l17.32 10M3.34 17 20.66 7M9 4l3 3 3-3M9 20l3-3 3 3M3.5 10 7.6 9.5 7 5.6M20.5 14l-4.1.5.6 3.9M7 18.4l.6-3.9-4.1-.5M17 5.6l-.6 3.9 4.1.5']
]
function dialIcon18([col,path]){
 return '<svg viewBox="0 0 24 24" fill="none" aria-hidden="true" stroke="'+col+'" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="'+path+'"/></svg>'
}
for(const [target,items,labels,art] of [['seasons18',seasons18,seasonNames18,seasonArt18],['skies18',skies18,skyNames18,weatherArt18]]){
 items.forEach((value,i)=>{
  const b=document.createElement('button'),isSeason=target==='seasons18'
  b.type='button';b.dataset[isSeason?'season':'sky']=value
  b.innerHTML=dialIcon18(art[i])+labels[i][0]
  b.setAttribute('aria-label',labels[i]+(isSeason?'季':''))
  b.addEventListener('click',()=>setClimate18(isSeason?i:climate18.season,isSeason?climate18.sky:i))
  el(target).append(b)
 })
}
document.body.append(panel18)
function panelPosition18(){
 if(panel18.hidden)return
 const r=el('timeRow17').getBoundingClientRect(),box=panel18.style
 box.maxHeight=max(139,innerHeight-r.bottom-20)+'px'
 const right=innerWidth<761?r.right:r.right+10
 box.left=clamp(right-panel18.offsetWidth,8,innerWidth-panel18.offsetWidth-8)+'px'
 box.top=clamp(r.bottom+(innerHeight<=493?5:14),8,innerHeight-panel18.offsetHeight-9)+'px'
}
function panelOpen18(on,focus=true){
 panel18.hidden=!on
 skyToggle177.setAttribute('aria-expanded',String(on))
 if(on){
  if(document.pointerLockElement===map)document.exitPointerLock()
  clearKeys();panelPosition18()
  if(focus)panel18.querySelector('[aria-pressed=true]').focus({preventScroll:true})
 }else if(focus)skyToggle177.focus({preventScroll:true})
}
function indicateSky177(){
 const {sky:j,season:k,dawn,dusk,power}=climate18
 document.body.dataset.sky=skies18[j]
 document.body.dataset.season=seasons18[k]
 el('seasonHint18').textContent=seasonNames18[k]
 el('seasonPlace18').textContent='去看'+seasonScenes18[viewKeys18[k]][0]
 el('skyHint18').innerHTML=dialIcon18(weatherArt18[j])+skyNames18[j][0]
 skyToggle177.title='切换季节和天气 · '+seasonNames18[k]+'季 · '+skyNames18[j]
 skyToggle177.setAttribute('aria-label',skyToggle177.title)
 el('almanac18').textContent='日出 '+clock17(dawn)+'　日落 '+clock17(dusk)
 el('weatherHint18').textContent=['','漫射光','雨丝与湖面涟漪','远处的景物隐入雾中','飘雪与薄薄积雪'][j]
 el('strength18').hidden=j<2
 el('strength18').querySelector('label').textContent=['','','雨量','雾浓度','雪量'][j]
 strength18.value=power;el('scale18').textContent=power+'%'
 for(const b of panel18.querySelectorAll('button[data-season]'))b.setAttribute('aria-pressed',String(b.dataset.season===seasons18[k]))
 for(const b of panel18.querySelectorAll('button[data-sky]'))b.setAttribute('aria-pressed',String(b.dataset.sky===skies18[j]))
 panelPosition18()
}
function setClimate18(k,j,power=climate18.power){
 if(k===climate18.season&&j===climate18.sky&&power===climate18.power)return
 const newYear=k!==climate18.season,minute=dialMinute17
 Object.assign(climate18,{season:k,sky:j,power})
 prepareClimate18()
 weather177.value.w=j>0?1:0
 sunPresets17[1]=climate18.dusk-31
 if(newYear)turnLeaves18()
 prev16='';dialMinute17=-1
 indicateSky177();setMinute17(minute)
}
skyToggle177.addEventListener('click',()=>panelOpen18(panel18.hidden))
el('foldClimate18').addEventListener('click',()=>panelOpen18(false))
strength18.addEventListener('input',()=>setClimate18(climate18.season,climate18.sky,strength18.valueAsNumber))
addEventListener('resize',panelPosition18)
for(const evt of ['pointerdown','focusin'])document.addEventListener(evt,e=>{
 if(!panel18.hidden&&!panel18.contains(e.target)&&!skyToggle177.contains(e.target))panelOpen18(false,false)
},true)
panel18.addEventListener('keydown',e=>{
 if(e.code==='Escape'){e.preventDefault();panelOpen18(false)}
 e.stopPropagation()
})
indicateSky177()


function dialLabels17(){
 const value=clock17(dialMinute17)
 const daylight=sunlight17.value.y>=-.01
 dialReading17.textContent=value
 const cloudy=weather177.value.w>0
 const title=skySeat17?'回原位':daylight?(cloudy?'看云层':'看太阳'):'看夜景'
 jump17.textContent=atSky18?'回原位':walking&&!room?(daylight?(weather177.value.w?'看云层':'看太阳'):(cloudy?'看夜空':'看月亮')):title
 jump17.title=skySeat17?'返回刚才的视角':daylight?'从日湖上空'+title:'从日湖上空看夜景'
 if(walking&&!room)jump17.title=atSky18?'恢复原来的朝向':'保持脚下位置，抬头'+jump17.textContent
 jump17.setAttribute('aria-pressed',String(!!skySeat17||!!atSky18))
 dial17.value=dialMinute17
 dial17.setAttribute('aria-valuetext',value)
 dial17.title='拖动调整时间 · '+value
 dial17.style.setProperty('--orb',daylight?'#f8ae2c':'#5a75ac')
}
function setLookout17(){
 const s=sunlight17.value
 let t=dialMinute17
 const altitude=Math.asin(s.y)/D
 let yaw=Math.atan2(s.z,s.x)/D
 const body18=altitude<-.5?celestial17.value:s
 yaw=Math.atan2(body18.z,body18.x)/D
 const elev18=Math.asin(body18.y)/D
 const cap=cam.aspect<1?.123:.047
 const look=yaw+min(11,10*cam.aspect)*(1.-.62*blend17(31,72,elev18))
 const rise=1.69+Math.max(0,elev18-5)*(.649+cap)
 const R=96,flat=R*cos(rise*D)
 const xx=1088.13,zz=646.89,eye=11.87
 view=[xx+flat*cos(look*D),zz+flat*sin(look*D),eye+R*sin(rise*D),R,look+180,-rise]
 flight=null;dirty=true
}
function leaveLookout17(){
 if(!skySeat17)return
 const prev=skySeat17
 skySeat17=null;document.body.classList.remove('skywatch17')
 view=prev.view.slice();card.hidden=prev.hidden
 flight=null;dirty=true;dialLabels17()
}
jump17.addEventListener('click',()=>{
 if(skySeat17){leaveLookout17();return}
 if(room)return
 if(walking){
  if(atSky18){dropSky18(true);return}
  atSky18=[player.yaw,player.pitch];seekSky18();dialLabels17();return
 }
 stop()
 skySeat17={view:(flight?.to||view).slice(),hidden:card.hidden}
 card.hidden=true;el('hint').hidden=true;document.body.classList.add('skywatch17')
 setLookout17();dialLabels17()
})
function releaseDial17(){
 if(!dragSun17)return
 dragSun17=false;prev16='';dirty=true
}
dial17.addEventListener('input',()=>setMinute17(dial17.valueAsNumber))
dial17.addEventListener('pointerdown',()=>{dragSun17=true})
dial17.addEventListener('change',releaseDial17)
for(const evt of ['pointerup','pointercancel','blur'])addEventListener(evt,releaseDial17,true)
dial17.addEventListener('keydown',e=>{
 if(e.key==='PageUp'||e.key==='PageDown'){
  e.preventDefault();setMinute17(dialMinute17+(e.key==='PageUp'?30:-30))
 }
 if(e.key==='Escape'){e.preventDefault();dial17.blur()}
})
function keyDial17(e){
 if(e.code==='BracketLeft'||e.code==='BracketRight'){
  e.preventDefault()
  const delta=(e.code==='BracketRight'?1:-1)*(e.shiftKey?1:10)
  setMinute17((dialMinute17+1440+delta)%1440);return true
 }
 if(e.target===dial17&&/^(ArrowLeft|ArrowRight|ArrowUp|ArrowDown|Home|End|PageUp|PageDown|Space|Escape|Enter)$/.test(e.code))return true
 if(atSky18&&e.code==='Escape'){dropSky18(true);return true}
 if(skySeat17&&e.code==='Escape'){leaveLookout17();return true}
 return false
}


;['日间','黄昏','夜晚'].forEach((t,i)=>button(times,t,['sun','dusk','moon'][i],()=>lighting(i)))
addEventListener('keydown',e=>{
 if(about.open||directory.open||el("halls").open||e.ctrlKey||e.altKey||e.metaKey||e.isComposing)return
 if(keyDial17(e))return
 if(e.code==='KeyH'){if(!e.repeat){document.body.classList.toggle('hide15');dirty=true}return}
 if(e.code==='KeyE'){e.preventDefault();if(!e.repeat)doorKey();return}
 if(e.code==='KeyF'){e.preventDefault();if(!e.repeat)setWalk(!walking);return}
 if(e.code==='KeyM'){if(!e.repeat)openList();return}
 if(walking){
  if(handleStep16(e))return
  if(wingSpot17()&&/^(Digit[123]|Numpad[123]|KeyR|KeyV)$/.test(e.code)){
   const q=wingSpot17()
   if(!e.repeat)wingStand17(e.code==='KeyR'&&q.bridge?45:q.id,e.code==='KeyV'?0:e.code==='KeyR'?q.level:Number(e.code.slice(-1))-1)
   e.preventDefault();return
  }
  if(room?.atrium&&e.code==='KeyV'){if(!e.repeat)room.framePhoto();e.preventDefault();return}
  if(room?.atrium&&/^(Digit|Numpad)[1234]$/.test(e.code)){
   if(!e.repeat)room.stand(Number(e.code.slice(-1))-1)
   e.preventDefault();return
  }
  if(northRoom17()&&/^(Digit|Numpad)[123]$/.test(e.code)){
   if(!e.repeat)enterNorth17(Number(e.code.slice(-1))-1);e.preventDefault();return
  }
  if(room?.arena17&&/^(Digit[1-8]|Numpad[1-8]|KeyR|KeyV)$/.test(e.code)){
   if(!e.repeat)room.stand(e.code==='KeyR'?undefined:e.code==='KeyV'?-1:Number(e.code.slice(-1))-1)
   e.preventDefault();return
  }
  if(room?.library17&&/^(Digit[1234]|Numpad[1234]|KeyR|KeyV)$/.test(e.code)){
   if(!e.repeat)room.stand(e.code==='KeyR'||e.code==='KeyV'?0:Number(e.code.slice(-1))-1)
   e.preventDefault();return
  }
  if(e.code==='KeyR'){if(room?.atrium){room.stand(Math.round(player.level/4.2));return}if(northRoom17()){enterNorth17(mealIndex17());return}if(room){player={x:0,z:15.62,level:0,yaw:-90,pitch:8};dirty=true}else relocate(walkIndex);return}
  if(e.code==='KeyL'&&!e.repeat){el('label').click();return}
  if(e.code==='Escape'){clearKeys();if(document.pointerLockElement===map)document.exitPointerLock();return}
  if(['KeyW','KeyA','KeyS','KeyD','ShiftLeft','ShiftRight','ArrowLeft','ArrowRight'].includes(e.code)){
   e.preventDefault();held.add(e.code)
  }
  return
 }
 if(e.key==='Escape'){interrupt();card.hidden=true;document.body.classList.remove('hide15')}
 if(e.key==='r'||e.key==='R')pickSite(0)
 if(e.key===' '&&e.target.tagName!=='BUTTON'){e.preventDefault();toggle()}
 if(e.key==='+'||e.key==='=')zoom(.78)
 if(e.key==='-')zoom(1.28)
 if(e.key.startsWith('Arrow')){e.preventDefault();interrupt();pan((e.key==='ArrowLeft')*40-(e.key==='ArrowRight')*40,(e.key==='ArrowUp')*40-(e.key==='ArrowDown')*40)}
})
addEventListener('resize',()=>{
 let old=cam.aspect;resize()
 if(skySeat17){setLookout17();return}
 if(!walking&&!selectedStreet17&&abs(old-cam.aspect)>.1){
 if(flight)flight.to=angleView15(current,which15)
 else view=angleView15(current,which15)
 }
})
for(let [i,b] of [...el('level17').children].entries()){
 b.onclick=()=>{if(room?.atrium)i===4?room.framePhoto():room.stand(i)}
}
initWalk();initRooms();resize();view=home(0);lighting(0);prepare181();stop();dock.firstChild.setAttribute('aria-pressed',true)
let [first15,focus16]=location.hash.slice(1).split("-").map(Number);if(first15>0&&sites[first15]){pickSite(first15);flight=null;view=home(first15);if([1,2,3].includes(focus16)){choose15(focus16);view=angleView15(first15,focus16)}}
if(/^#(20|6|45)-hall$|^#6-(relief|gallery|vault|arches|stairs)$/i.test(location.hash)){
  flight=null;wingStand17(Number(location.hash.slice(1).split('-')[0]),({relief:4,gallery:1,vault:2,arches:5,stairs:7})[location.hash.split('-')[1]]||0,true)
 }
 if(/^#\d+-hall$/i.test(location.hash)&&![6,20,45].includes(first15)&&rooms.some(t=>t[0]===first15)){
  flight=null;autoVisit17=true;try{enterRoom(rooms.find(t=>t[0]===first15))}finally{autoVisit17=false}
 }
 if(/^#5-(hall|pool|fitness|court|badminton|track|gallery|training)$/.test(location.hash)){
  flight=null;autoVisit17=true
  const spot=['hall','pool','fitness','court','badminton','track','gallery','training'].indexOf(location.hash.split('-')[1])
  enterRoom(spot===1||spot===5||spot===7?[5,'田径场侧 · 游泳馆门厅',692.5813,876.3461,'sport']:rooms.find(q=>q[0]===5))
  room.stand(spot);autoVisit17=false
 }

 if(/^#8-(stone|seats|water)$/.test(location.hash)){
  flight=null;view=lakeAngles17[location.hash.split('-')[1]][1].slice()
 }

 if(/^#10-(south|road|grove|lawn)$/.test(location.hash)){
  flight=null;view=pondAngles17[location.hash.split('-')[1]][1].slice()
 }

 const referenceClock17=new URLSearchParams(location.search).get('time')
 if(referenceClock17&&/^(?:[01][0-9]|2[0-3]):[0-5][0-9]$/.test(referenceClock17)){
  const [h,m]=referenceClock17.split(':').map(Number)
  setMinute17(h*60+m)
 }
 if(Object.hasOwn(streetViews17,location.hash.slice(1)))streetFocus17(location.hash.slice(1),true)
 if(Object.hasOwn(seasonScenes18,location.hash.slice(1)))card.hidden=true
 const hallViews18={'#13-atrium':3,'#13-pingpong':2,'#13-platform':1}
 if(Object.hasOwn(hallViews18,location.hash)){
   flight=null;autoVisit17=true
   try{enterRoom(rooms.find(t=>t[0]===13));room.stand(hallViews18[location.hash]);card.hidden=true}
   finally{autoVisit17=false}
 }


 draw();project();el('load').hidden=true;requestAnimationFrame(tick)
setTimeout(()=>el('hint').style.opacity='0',6300)
