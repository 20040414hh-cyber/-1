const fs=require('fs'),T=require('three')
const dir=require('path').resolve(process.argv[2] || 'white-models')+'/'
if(fs.existsSync(dir)) throw new Error('请选择新的输出目录，以免覆盖旧稿。')
for(let d of ['GLB','OBJ'])fs.mkdirSync(dir+d,{recursive:true})
const ids=['QBZ-95','QBZ-95-1','QBZ-95B','QBZ-95B-1','QBZ-191','QBZ-192','QBU-191']
let pos,nor
function add(g,x=0,y=0,z=0,rz=0,rx=0,ry=0){
 if(g.index)g=g.toNonIndexed()
 g.rotateX(rx);g.rotateY(ry);g.rotateZ(rz);g.translate(x,y,z)
 for(let a of g.attributes.position.array)pos.push(a)
 for(let a of g.attributes.normal.array)nor.push(a)
}
function path(points,r){
 let p=new T.Shape(),vs=points.map(([x,y])=>new T.Vector2(x,y)),n=vs.length
 for(let i=0;i<n;i++){
  let q=vs[i],a=vs[(i+n-1)%n],b=vs[(i+1)%n]
  let v=Math.min(r,q.distanceTo(a)*.4,q.distanceTo(b)*.4)
  let u=q.clone().lerp(a,v/q.distanceTo(a)),w=q.clone().lerp(b,v/q.distanceTo(b))
  if(i)p.lineTo(u.x,u.y);else p.moveTo(u.x,u.y)
  if(r)p.quadraticCurveTo(q.x,q.y,w.x,w.y);else p.lineTo(q.x,q.y)
 }
 p.closePath();return p
}
function P(pts,d,b=1,r=2,z=0,holes=[]){
 let p=path(pts,r);for(let h of holes)p.holes.push(path(h,r))
 add(new T.ExtrudeGeometry(p,{depth:d,bevelEnabled:b>0,bevelSize:b,bevelThickness:b*1.2,bevelSegments:3,curveSegments:4,steps:1}),0,0,z-d/2)
}
function box(x,y,l,h,d,b=1,r=2,z=0){P([[x,y],[x+l,y],[x+l,y+h],[x,y+h]],d,b,r,z)}
const sides=f=>[-1,1].forEach(f)
function rod(a,b,y,r,s=r,z=0){add(new T.CylinderGeometry(r,s,b-a,32),.5*(a+b),y,z,Math.PI/2)}
function vert(x,a,b,r,z=0){add(new T.CylinderGeometry(r,r,b-a,20),x,(a+b)*.5,z)}
function ridge(x,y,u,v,z,r){let l=Math.hypot(u-x,v-y);add(new T.CylinderGeometry(r,r,l,10),(x+u)/2,(y+v)/2,z,Math.atan2(v-y,u-x)-Math.PI/2)}
function coin(x,y,r,z){sides(s=>{add(new T.CylinderGeometry(r,r,2,24),x,y,z*s,0,Math.PI/2);add(new T.CylinderGeometry(r*.64,r*.74,1.4,16),x,y,(z+1.25)*s,0,Math.PI/2)})}
function pad(x,y,l,h,z,b=.4){sides(s=>box(x,y,l,h,1,b,Math.min(2,h/2),s*z))}
function panel(p,z,b=.5){sides(s=>P(p,1,b,2,s*z))}
function magazine(x,y){
 function at(k,t){return [x+k+15*t+51*t*t,y+134*t-.72*k*t]}
 let k=Array.from({length:11},(_,i)=>i*.1)
 let profile=(l,r)=>k.map(t=>at(l,t)).concat(k.slice().reverse().map(t=>at(r,t)))
 P(profile(-28,28),20,2,1)
 sides(s=>{
  for(let j of [-21,-9,10,21])P(profile(j-1.12,j+1.12),1.75,.4,.3,12.7*s)
  for(let t of [.18,.44,.72,.94])ridge(...at(-26,t),...at(26,t),12.65*s,1.39)
 })
 P([at(-31,.96),at(31,.96),at(31,1.018),at(-31,1.018)],23,.85,1)
}
function grip(x,y,k=0){
 let f=(u,v)=>[x+u-v*k,y+v],p=a=>a.map(([u,v])=>f(u,v))
 P(p([[-24,-5],[22,-5],[17,21],[8,74],[10,84],[4,89],[-30,83],[-32,75],[-14,18]]),23,2.3,4)
 P(p([[-29,79],[8,84],[8,88],[4,90],[-29,85]]),26,.8,1)
 panel(p([[-12,20],[12,22],[4,77],[-26,72]]),13.8,.45)
 sides(s=>{for(let v=27;v<74;v+=4)ridge(...f(-10-(v-27)*.26,v),...f(9-(v-27)*.15,v+1.5),s*14.63,.82)})
}
function front(x,y,end,fat=false){
 rod(x,end-44,y,5.8);rod(x,x+19,y,8);rod(x+16,x+21,y,9)
 rod(end-49,end-39,y,7.2);rod(end-39,end-3,y,8.7);rod(end-3,end,y,8.7,7.6)
 for(let i=0;i<4;i++)rod(end-39+i*3,end-37.5+i*3,y,9.3)
 for(let a=0;a<6;a++){let t=Math.PI*a/3;add(new T.BoxGeometry(15,2,1.15),end-14,y-8.35*Math.sin(t),8.35*Math.cos(t),0,t)}
 if(fat){rod(x+21,end-42,y,13);for(let j=x+23;j<end-44;j+=10)rod(j,j+4,y,15);rod(end-45,end-26,y,12,7.5)}
}
function old(imp,short){
 let h=short?392:503
 magazine(163,51)
 grip(287,56)
 P([[4,1],[46,1],[58,6],[210,6],[216,53],[91,55],[72,64],[56,91],[9,91],[3,80]],34,4,8)
 P([[3,-1],[13,-1],[10,89],[3,90],[-1,81],[-1,9]],40,1,2)
 for(let y=8;y<84;y+=5)box(-2,y,3,2,39,.25,1)
 P([[53,8],[h-3,8],[h,45],[h-12,53],[349,54],[321,61],[238,64],[214,58],[72,58],[55,46]],35,3.8,5)
 panel([[15,36],[207,36],[221,48],[197,55],[25,54]],21,.55)
 pad(47,41,143,5,22);pad(136,13,50,15,22);pad(65,9,123,3,21,.3);pad(84,49,43,3,22,.25)
 pad(27,30,168,2,21.3,.18)
 for(let [x,y] of [[19,49],[219,52],[303,47]])coin(x,y,x===219?6:4,23)
 box(119,56,9,14,18,1,1)
 P([[190,9],[209,-43],[219,-49],[imp?367:363,imp?-46:-43],[382,-11],[393,9]],26,2,7,0,[[[231,6],[232,-27],[244,-33],[353,-31],[375,5]]])
 box(224,-46,72,3,17,.65,1)
 box(339,-10,13,18,13,1,1);rod(337,356,-10,5)
 if(imp){
 P([[301,54],[370,50],[355,84],[320,87],[297,80]],10,1,4,0,[[[306,58],[362,56],[352,79],[321,82],[304,77]]])
 panel([[231,34],[348,34],[362,43],[333,53],[296,47],[244,48]],21)
 pad(247,37,32,5,22)
 }else{
 P([[301,54],[400,47],[386,62],[376,95],[379,105],[363,108],[319,87],[300,83]],18,1.3,4,0,[[[306,59],[365,55],[358,87],[343,88],[307,78]]])
 if(short)P([[358,58],[393,54],[375,113],[360,113],[354,103]],20,2,3)
 }
 ridge(331,55,327,67,0,2.6);ridge(327,67,336,76,0,2)
 if(!short||imp){
 let l=imp?357:378
 if(short)l=355
 if(short)h=429
 rod(l,h,31,23);rod(l,l+6,31,24);rod(h-7,h,31,24)
 for(let j=l+10;j<h-10;j+=6)rod(j,j+2.3,31,24.3)
 box(l,5,h-l,9,33,1.4,2)
 for(let j=l+10;j<h-9;j+=15)pad(j,9,9,3.5,18.5,.45)
 P([[h-35,7],[h-14,-33],[h-4,-32],[h-5,7]],15,1.6,2)
 rod(h-17,h-2,-35,8.2);coin(h-13,-7,3,9.6)
 }else{
 rod(h-9,h+7,30,18);pad(h-45,32,36,13,22)
 }
 coin(h-9,42,3,24)
 front(h,31,short?(imp?484:500):650,short&&!imp)
}
function modern(kind){
 let long=kind===2,short=kind===1,h=long?610:short?478:511,end=long?785:short?551:674
 magazine(304,51);grip(207,56,.33)
 P([[1,11],[152,11],[167,24],[167,49],[122,49],[54,99],[17,99]],32,2.6,4,0,[[[34,47],[97,47],[48,81],[37,81]]])
 P([[1,9],[18,9],[31,99],[15,102]],38,1.8,2)
 for(let y=12;y<=96;y+=5)box((y-12)*.16-1,y,4,1.9,37,.35,1)
 P([[19,14],[143,14],[150,38],[25,38]],38,2,4)
 panel([[33,46],[90,46],[84,52],[33,52]],18)
 rod(136,177,27,21)
 P([[149,10],[165,-6],[336,-6],[342,19],[332,57],[261,57],[247,61],[191,61],[169,54],[153,40]],33,2.4,4)
 P([[156,5],[332,5],[340,15],[331,31],[163,31]],42,1.7,3)
 panel([[179,36],[245,36],[263,48],[248,52],[177,48]],20,.7)
 pad(201,31,109,4,23)
 pad(265,9,56,13,23,.7);pad(273,13,46,5,24.3,.4)
 for(let x of [165,186,230,254,322])coin(x,x===165?10:41,x===165?6:3.7,22)
 P([[232,49],[276,49],[262,86],[231,90],[209,84],[210,54]],12,.9,3,0,[[[229,55],[270,55],[259,82],[231,85],[217,80]]])
 ridge(236,56,234,67,0,2.65);ridge(234,67,243,77,0,2)
 P([[262,37],[335,37],[328,61],[273,64],[258,57]],31,1.5,3)
 panel([[270,40],[328,40],[322,55],[276,56]],18)
 rod(334,h,21,22.5);rod(333,340,21,24);rod(h-7,h,21,24)
 box(331,1,h-331,19,38,1.8,2)
 box(340,38,h-343,7,24,1,1)
 for(let j=349;j<h-9;j+=long?29:19){
  if(long||j>h-69)pad(j,7,long?21:13,5.5,21,.55)
  if(long){pad(j,23,20,5,22.9,.55);pad(j,32,18,4,19,.3)}
 }
 if(!long)for(let j=345;j<h-8;j+=7.3){rod(j,j+2,21,23.65);pad(j,21,2,10,22.5,.34)}
 box(168,-8,h-174,9,18,.8,1)
 for(let j=172;j<h-9;j+=8.2)box(j,-11,5.5,5,21,.45,.8)
 if(!long){
 for(let x of [177,h-25]){
 P([[x-12,-7],[x-5,-16],[x-4,-36],[x+4,-36],[x+5,-17],[x+17,-6]],13,1,1)
 rod(x-5,x+6,-35,6);coin(x,-12,2.6,8)
 }}
 front(h,22,end)
 if(long){
 box(198,-21,111,10,26,1,1)
 for(let x of [211,291]){box(x,-47,16,31,27,1);rod(x-1,x+17,-49,17)}
 rod(151,357,-49,12);rod(140,192,-49,19);rod(122,155,-49,21,18)
 rod(319,349,-49,12,20);rod(348,383,-49,20)
 for(let x of [148,161,185,302,352,377])rod(x,x+4,-49,x>200?20:21)
 vert(254,-78,-49,12);coin(254,-49,11,16)
 box(h-67,42,40,16,54,1.4,3);coin(h-46,54,6,28)
 sides(s=>{ridge(h-46,54,h-13,194,s*25,5);ridge(h-46,55,h-29,126,s*25,8);rod(h-24,h-2,194,5,5,s*25)})
 }}
function write(id){
 let lo=[Infinity,Infinity,Infinity],hi=lo.map(x=>-x)
 for(let i=0;i<pos.length;i++){let j=i%3;lo[j]=Math.min(lo[j],pos[i]);hi[j]=Math.max(hi[j],pos[i])}
 let center=lo.map((v,i)=>(v+hi[i])*.5),scale=1/(hi[0]-lo[0]),verts=[],ns=[],idx=[],map=new Map()
 for(let i=0;i<pos.length;i+=3){
 let pt=pos.slice(i,i+3).map((v,k)=>(v-center[k])*scale*(k===1?-1:1)),n=nor.slice(i,i+3).map((v,k)=>v*(k===1?-1:1))
 let key=pt.concat(n).map(v=>Math.round(v*1e6)).join(',')
 if(!map.has(key)){map.set(key,verts.length/3);verts.push(...pt);ns.push(...n)}
 idx.push(map.get(key))
 }
 let faces=[]
 for(let i=0;i<idx.length;i+=3){
 let [a,b,c]=[idx[i],idx[i+2],idx[i+1]]
 let v=j=>new T.Vector3().fromArray(verts,j*3),u=v(a)
 if(v(b).sub(u).cross(v(c).sub(u)).lengthSq()>1e-22)faces.push(a,b,c)
 }
 let arr=[new Float32Array(verts),new Float32Array(ns),new Uint32Array(faces)],bin=Buffer.concat(arr.map(q=>Buffer.from(q.buffer)))
 let mx=hi.map((v,i)=>Math.fround((v-lo[i])*scale/2))
 let gl={asset:{version:'2.0',generator:'PROJECT-0001 | illustration study 01',copyright:'PROJECT-0001 exterior study. See accompanying credits for reference sources.'},scene:0,scenes:[{nodes:[0]}],nodes:[{mesh:0,name:id+' / display'}],meshes:[{name:id,primitives:[{attributes:{POSITION:0,NORMAL:1},indices:2,material:0}]}],materials:[{name:'Porcelain',pbrMetallicRoughness:{baseColorFactor:[.84,.865,.87,1],roughnessFactor:.78,metallicFactor:0}}],buffers:[{byteLength:bin.length}],bufferViews:arr.map((q,i)=>({buffer:0,byteLength:q.byteLength,byteOffset:i*arr[0].byteLength,target:i===2?34963:34962})),accessors:[{bufferView:0,componentType:5126,count:verts.length/3,type:'VEC3',min:mx.map(x=>-x),max:mx},{bufferView:1,componentType:5126,count:verts.length/3,type:'VEC3'},{bufferView:2,componentType:5125,count:faces.length,type:'SCALAR'}]}
 let txt=Buffer.from(JSON.stringify(gl));txt=Buffer.concat([txt,Buffer.alloc((4-txt.length%4)%4,32)])
 let header=a=>Buffer.from(new Uint32Array(a).buffer)
 fs.writeFileSync(dir+'GLB/'+id+'.glb',Buffer.concat([header([0x46546c67,2,28+bin.length+txt.length,txt.length,0x4e4f534a]),txt,header([bin.length,0x004e4942]),bin]))
 let out=['# Visual proxy | no real dimensions','o '+id]
 for(let [tag,a] of [['v',verts],['vn',ns]])for(let i=0;i<a.length;i+=3)out.push(tag+' '+a.slice(i,i+3).map(v=>v.toFixed(7)).join(' '))
 for(let i=0;i<faces.length;i+=3)out.push('f '+faces.slice(i,i+3).map(j=>(j+1)+'//'+(j+1)).join(' '))
 fs.writeFileSync(dir+'OBJ/'+id+'.obj',out.join('\n')+'\n');console.log(id,faces.length/3,mx)
}
ids.forEach((id,i)=>{pos=[];nor=[];if(i<4)old(i%2===1,i>=2);else modern(i-4);write(id)})
