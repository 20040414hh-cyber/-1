const fs=require('fs'),T=require('three')
const dir=require('path').resolve(process.argv[4] || 'visuals')+'/'
if(fs.existsSync(dir)) throw new Error('请选择新目录。')
if(!/^[0-6]+$/.test(process.argv[2]||'') || process.argv[3]!=='2400') throw new Error('请使用 04 或 0412356 和宽度 2400。')
for(let d of ['GLB','侧视','斜视','线稿','侧面线稿'])fs.mkdirSync(dir+d,{recursive:true})
const ids=['QBZ-95','QBZ-95-1','QBZ-95B','QBZ-95B-1','QBZ-191','QBZ-192','QBU-191']
let pos,nor,mid,paint=0
function add(g,x=0,y=0,z=0,rz=0,rx=0,ry=0){
 if(g.index)g=g.toNonIndexed()
 g.rotateX(rx);g.rotateY(ry);g.rotateZ(rz);g.translate(x,y,z)
 for(let a of g.attributes.position.array)pos.push(a);for(let j=0;j<g.attributes.position.count/3;j++)mid.push(paint)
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
function coin(x,y,r,z){let was=paint;sides(s=>{paint=7;add(new T.CylinderGeometry(r,r,2,24),x,y,z*s,0,Math.PI/2);paint=2;add(new T.CylinderGeometry(r*.64,r*.74,1.4,16),x,y,(z+1.25)*s,0,Math.PI/2)});paint=was}
function pad(x,y,l,h,z,b=.4){sides(s=>box(x,y,l,h,1,b,Math.min(2,h/2),s*z))}
function panel(p,z,b=.5){sides(s=>P(p,1,b,2,s*z))}
function magazine(x,y){paint=3
 function at(k,t){return [x+k+15*t+51*t*t,y+134*t-.72*k*t]}
 let k=Array.from({length:11},(_,i)=>i*.1)
 let profile=(l,r)=>k.map(t=>at(l,t)).concat(k.slice().reverse().map(t=>at(r,t)))
 P(profile(-28,28),20,2,1)
 sides(s=>{
  paint=4;for(let j of [-21,-9,10,21])P(profile(j-1.12,j+1.12),1.75,.4,.3,12.7*s)
  for(let t of [.18,.44,.72,.94])ridge(...at(-26,t),...at(26,t),12.65*s,1.39)
 })
 paint=1;P([at(-31,.96),at(31,.96),at(31,1.018),at(-31,1.018)],23,.85,1)
}
function grip(x,y,k=0){paint=1
 let f=(u,v)=>[x+u-v*k,y+v],p=a=>a.map(([u,v])=>f(u,v))
 P(p([[-24,-5],[22,-5],[17,21],[8,74],[10,84],[4,89],[-30,83],[-32,75],[-14,18]]),23,2.3,4)
 P(p([[-29,79],[8,84],[8,88],[4,90],[-29,85]]),26,.8,1)
 paint=5;panel(p([[-12,20],[12,22],[4,77],[-26,72]]),13.8,.45)
 paint=1;sides(s=>{for(let v=27;v<74;v+=4)ridge(...f(-10-(v-27)*.26,v),...f(9-(v-27)*.15,v+1.5),s*14.63,.82)})
}
function front(x,y,end,fat=false){
 paint=2;rod(x,end-44,y,5.8);rod(x,x+19,y,8);rod(x+16,x+21,y,9)
 paint=6;rod(end-49,end-39,y,7.2);rod(end-39,end-3,y,8.7);rod(end-3,end,y,8.7,7.6)
 for(let i=0;i<4;i++)rod(end-39+i*3,end-37.5+i*3,y,9.3)
 paint=7;for(let a=0;a<6;a++){let t=Math.PI*a/3;add(new T.BoxGeometry(15,2,1.15),end-14,y-8.35*Math.sin(t),8.35*Math.cos(t),0,t)}
 paint=2;if(fat){rod(x+21,end-42,y,13);for(let j=x+23;j<end-44;j+=10)rod(j,j+4,y,15);rod(end-45,end-26,y,12,7.5)}
}
function old(imp,short){
 let h=short?392:503
 magazine(163,51)
 grip(287,56)
 paint=0;P([[4,1],[46,1],[58,6],[210,6],[216,53],[91,55],[72,64],[56,91],[9,91],[3,80]],34,4,8)
 paint=1;P([[3,-1],[13,-1],[10,89],[3,90],[-1,81],[-1,9]],40,1,2)
 for(let y=8;y<84;y+=5)box(-2,y,3,2,39,.25,1)
 paint=0;P([[53,8],[h-3,8],[h,45],[h-12,53],[349,54],[321,61],[238,64],[214,58],[72,58],[55,46]],35,3.8,5)
 paint=1;panel([[15,36],[207,36],[221,48],[197,55],[25,54]],21,.55)
 paint=2;pad(47,41,143,5,22);paint=6;pad(136,13,50,15,22);paint=0;pad(65,9,123,3,21,.3);pad(84,49,43,3,22,.25)
 paint=7;pad(27,30,168,2,21.3,.18)
 paint=2;for(let [x,y] of [[19,49],[219,52],[303,47]])coin(x,y,x===219?6:4,23)
 box(119,56,9,14,18,1,1)
 paint=7;pad(17,33,176,1.3,22.2,.12)
 paint=0;panel([[16,17],[51,16],[61,18],[122,18],[122,28],[14,28]],22,.4)
 paint=6;panel([[201,11],[short?333:350,11],[short?328:345,15],[205,15]],22.35,.25)
 paint=0;panel([[231,22],[short?332:349,22],[short?325:340,30],[224,30]],22.26,.4)
 paint=2;pad(154,16,28,2.1,23,.2)
 coin(44,47,2.7,23);coin(240,44,2.25,23);coin(348,43,2.5,23)
 paint=0;P([[190,9],[209,-43],[219,-49],[imp?367:363,imp?-46:-43],[382,-11],[393,9]],26,2,7,0,[[[231,6],[232,-27],[244,-33],[353,-31],[375,5]]])
 box(224,-46,72,3,17,.65,1)
 paint=2;box(339,-10,13,18,13,1,1);rod(337,356,-10,5)
 paint=0;if(imp){
 P([[301,54],[370,50],[355,84],[320,87],[297,80]],10,1,4,0,[[[306,58],[362,56],[352,79],[321,82],[304,77]]])
 panel([[231,34],[348,34],[362,43],[333,53],[296,47],[244,48]],21)
 pad(247,37,32,5,22)
 }else{
 P([[301,54],[400,47],[386,62],[376,95],[379,105],[363,108],[319,87],[300,83]],18,1.3,4,0,[[[306,59],[365,55],[358,87],[343,88],[307,78]]])
 if(short)P([[358,58],[393,54],[375,113],[360,113],[354,103]],20,2,3)
 }
 paint=6;ridge(331,55,327,67,0,2.6);ridge(327,67,336,76,0,2)
 if(!short||imp){
 let l=imp?357:378
 if(short)l=355
 if(short)h=429
 paint=1;rod(l,h,31,23);rod(l,l+6,31,24);rod(h-7,h,31,24)
 paint=0;for(let j=l+10;j<h-10;j+=6)rod(j,j+2.65,31,24.65)
 box(l,5,h-l,9,33,1.4,2)
 paint=7;for(let j=l+10;j<h-9;j+=15)pad(j,8,9,3.7,22.85,.28)
 paint=2;P([[h-35,7],[h-14,-33],[h-4,-32],[h-5,7]],15,1.6,2)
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
 paint=0;P([[1,11],[152,11],[167,24],[167,49],[122,49],[54,99],[17,99]],32,2.6,4,0,[[[34,47],[97,47],[48,81],[37,81]]])
 paint=1;P([[1,9],[18,9],[31,99],[15,102]],38,1.8,2)
 for(let y=12;y<=96;y+=5)box((y-12)*.16-1,y,4,1.9,37,.35,1)
 paint=0;P([[19,14],[143,14],[150,38],[25,38]],38,2,4)
 panel([[33,46],[90,46],[84,52],[33,52]],18)
 paint=6;rod(136,177,27,21)
 paint=0;P([[149,10],[165,-6],[336,-6],[342,19],[332,57],[261,57],[247,61],[191,61],[169,54],[153,40]],33,2.4,4)
 paint=2;P([[156,5],[332,5],[340,15],[331,31],[163,31]],42,1.7,3)
 paint=0;panel([[179,36],[245,36],[263,48],[248,52],[177,48]],20,.7)
 paint=6;pad(201,31,109,4,23)
 paint=7;pad(265,9,56,13,23,.7);paint=2;pad(273,13,46,5,24.3,.4)
 for(let x of [165,186,230,254,322])coin(x,x===165?10:41,x===165?6:3.7,22)
 paint=1;P([[232,49],[276,49],[262,86],[231,90],[209,84],[210,54]],12,.9,3,0,[[[229,55],[270,55],[259,82],[231,85],[217,80]]])
 ridge(236,56,234,67,0,2.65);ridge(234,67,243,77,0,2)
 paint=0;P([[262,37],[335,37],[328,61],[273,64],[258,57]],31,1.5,3)
 panel([[270,40],[328,40],[322,55],[276,56]],18)
 paint=6;rod(334,h,21,22.5);rod(333,340,21,24);rod(h-7,h,21,24)
 paint=2;box(331,1,h-331,19,38,1.8,2)
 box(340,38,h-343,7,24,1,1)
 paint=7;for(let j=349;j<h-9;j+=long?29:19){
  if(long||j>h-69)pad(j,7,long?21:13,5.5,21,.55)
  if(long){pad(j,23,20,5,22.9,.55);pad(j,32,18,4,19,.3)}
 }
 paint=1;if(!long)for(let j=345;j<h-8;j+=7.3){rod(j,j+2,21,23.65);pad(j,21,2,10,22.5,.34)}
 paint=0;panel([[28,16],[134,16],[143,21],[141,31],[28,31]],21.3,.55)
 paint=6;pad(34,33,87,1.1,21.7,.1);pad(172,9,78,2,23.5,.15)
 paint=0;panel([[176,14],[251,14],[251,22],[185,22]],23.4,.2)
 coin(193,18,2,24);coin(246,18,2,24)
 paint=6;box(168,-8,h-174,9,18,.8,1)
 paint=2;for(let j=172;j<h-9;j+=8.2)box(j,-11,5.5,5,21,.45,.8)
 paint=6;if(!long){
 for(let x of [177,h-25]){
 P([[x-12,-7],[x-5,-16],[x-4,-36],[x+4,-36],[x+5,-17],[x+17,-6]],13,1,1)
 rod(x-5,x+6,-35,6);coin(x,-12,2.6,8)
 }}
 front(h,22,end)
 if(long){
 paint=6;box(198,-21,111,10,26,1,1)
 for(let x of [211,291]){box(x,-47,16,31,27,1);rod(x-1,x+17,-49,17)}
 paint=2;rod(151,357,-49,12);rod(140,192,-49,19);rod(122,155,-49,21,18)
 rod(319,349,-49,12,20);rod(348,383,-49,20)
 paint=1;for(let x of [148,161,185,302,352,377])rod(x,x+4,-49,x>200?20:21)
 paint=6;vert(254,-78,-49,12);coin(254,-49,11,16)
 box(h-67,42,40,16,54,1.4,3);coin(h-46,54,6,28)
 sides(s=>{ridge(h-46,54,h-13,194,s*25,5);ridge(h-46,55,h-29,126,s*25,8);rod(h-24,h-2,194,5,5,s*25)})
 }}
const zlib=require('node:zlib'),colors=[
 ['Satin',0x606973,.13,.58],['Matte',0x343d46,.04,.78],['Steel',0x727f8d,.68,.34],['Smoke',0x525d68,.19,.56],['Ribs',0x737f89,.32,.48],['Grain',0x3f4a53,.08,.82],['Graphite',0x414c59,.48,.4],['Recess',0x18212c,.2,.56]]
const pal=colors.map(([a,v])=>[(v>>16)&255,(v>>8)&255,v&255])
function glb(id){
 let chunks=[],len=0,views=[],acc=[],prim=[]
 function block(v,k,more={}){
  let slot=views.length
  chunks.push(Buffer.from(v.buffer))
  views.push({buffer:0,byteLength:v.byteLength,byteOffset:len,target:k?34963:34962});len+=v.byteLength
  acc.push({bufferView:slot,componentType:k?5125:5126,count:v.length/(k?1:3),type:k?'SCALAR':'VEC3',...more})
  return slot
 }
 let materials=[]
 for(let m=0;m<colors.length;m++){
 let pts=[],nn=[],faces=[],low=[1,1,1],high=[-1,-1,-1],map=new Map()
 for(let i=0;i<mid.length;i++)if(mid[i]===m){
  let v=j=>new T.Vector3().fromArray(pos,9*i+3*j),u=v(0)
  if(v(1).sub(u).cross(v(2).sub(u)).lengthSq()<1e-12)continue
  for(let j of [0,2,1]){
   let k=i*9+j*3
   let a=pos.slice(k,k+3).map((x,b)=>Math.fround((x-center[b])/span*(b===1?-1:1)))
   let n=nor.slice(k,k+3);n[1]*=-1
   let key=a.concat(n).join(',')
   if(!map.has(key)){
    map.set(key,pts.length/3);pts.push(...a);nn.push(...n)
    for(let c=0;c<3;c++){low[c]=Math.min(low[c],a[c]);high[c]=Math.max(high[c],a[c])}
   }
   faces.push(map.get(key))
  }
 }
 if(!faces.length)continue
 let [name,c,metallicFactor,roughnessFactor]=colors[m]
 prim.push({attributes:{POSITION:block(new Float32Array(pts),0,{min:low,max:high}),NORMAL:block(new Float32Array(nn),0)},indices:block(new Uint32Array(faces),1),material:materials.length})
 materials.push({name,pbrMetallicRoughness:{baseColorFactor:[...new T.Color(c).toArray(),1],metallicFactor,roughnessFactor}})
 }
 let doc={asset:{version:'2.0',generator:'PROJECT-0001 / Editorial clay and graphite study'},scene:0,scenes:[{nodes:[0]}],nodes:[{mesh:0,name:id}],meshes:[{name:id,primitives:prim}],materials,buffers:[{byteLength:len}],bufferViews:views,accessors:acc}
 let js=Buffer.from(JSON.stringify(doc));js=Buffer.concat([js,Buffer.alloc((4-js.length%4)%4,32)])
 let head=a=>Buffer.from(new Uint32Array(a).buffer)
 fs.writeFileSync(dir+'GLB/'+id+'.glb',Buffer.concat([head([0x46546c67,2,28+len+js.length,js.length,0x4e4f534a]),js,head([len,0x004e4942]),...chunks]))
}
function png(name,w,h,data){
 let num=n=>{let b=Buffer.alloc(4);b.writeUInt32BE(n>>>0);return b}
 let chunk=(tag,bytes)=>{let buf=Buffer.concat([Buffer.from(tag),bytes]);return Buffer.concat([num(bytes.length),buf,num(zlib.crc32(buf))])}
 fs.writeFileSync(name,Buffer.concat([Buffer.from('89504e470d0a1a0a','hex'),chunk('IHDR',Buffer.concat([num(w),num(h),Buffer.from([8,6,0,0,0])])),chunk('IDAT',zlib.deflateSync(data)),chunk('IEND',Buffer.alloc(0))]))
}
let span,center
function render(id,tilt,width){
 let aa=width>1650?2:3,W=width*aa
 let rot=new T.Matrix4().makeRotationFromEuler(new T.Euler(tilt?-.35:0,tilt?-.56:0,0,"XYZ"))
 let p=new Float32Array(pos.length),ns=new Float32Array(pos.length)
 let maxY=-1e6,minY=1e6,vec=new T.Vector3()
 const scale=W*.938/span
 for(let i=0;i<pos.length;i+=3){
  vec.fromArray(pos,i).sub(new T.Vector3(...center)).applyMatrix4(rot).multiplyScalar(scale).toArray(p,i)
  minY=Math.min(minY,p[i+1]);maxY=Math.max(maxY,p[i+1])
  vec.fromArray(nor,i).applyMatrix4(rot).toArray(ns,i)
 }
 let height=Math.ceil((maxY-minY+W*.056)/aa),H=height*aa,Y=(H-maxY-minY)*.5
 for(let i=0;i<p.length;i+=3){p[i]+=W/2;p[i+1]+=Y}
 let size=W*H,z=new Float32Array(size).fill(-99999),nm=new Int8Array(size*3),mt=new Uint8Array(size)
 for(let i=0;i<p.length;i+=9){
 let ax=p[i],ay=p[i+1],bx=p[i+3],by=p[i+4],cx=p[i+6],cy=p[i+7]
 let u=bx-ax,v=by-ay,s=cx-ax,t=cy-ay,den=u*t-s*v
 if(den<.00001)continue
 let left=Math.ceil(Math.min(ax,bx,cx)),right=Math.floor(Math.max(ax,bx,cx)),bottom=Math.floor(Math.max(ay,by,cy))
 for(let y=Math.ceil(Math.min(ay,by,cy));y<=bottom;y++)for(let x=left;x<=right;x++){
 let m=((x-ax)*t-(y-ay)*s)/den,n=((y-ay)*u-(x-ax)*v)/den,k=1-m-n
 if(k<-.00001||m<-.00001||n<-.00001)continue
 let j=y*W+x,h=p[i+2]*k+p[i+5]*m+p[i+8]*n
 if(h<=z[j])continue
 z[j]=h;mt[j]=mid[i/9]
 for(let a=0;a<3;a++)nm[j*3+a]=Math.round(126*(ns[i+a]*k+ns[i+3+a]*m+ns[i+6+a]*n))
 }}
 let pitch=1+width*4,clr=Buffer.alloc(pitch*height),line=Buffer.alloc(pitch*height)
 const clamp=v=>Math.max(0,Math.min(1,v)),rings=[]
 for(let k=0;k<32;k++){
  let theta=k*2.39996,len=(.55+Math.pow((k+.5)/32,2)*17)*scale
  let dx=Math.round(Math.cos(theta)*len),dy=Math.round(Math.sin(theta)*len)
  rings.push([dx+dy*W,dx,dy,len])
 }
 let rad=Math.max(1,Math.round(W/1820)),dirs=[rad,-rad,rad*W,-rad*W]
 let random=125668
 const noise=()=>{random=(1664525*random+1013904223)>>>0;return random/4294967296-.5}
 for(let py=0;py<height;py++){
 const grain=noise()*3.1
 for(let px=0;px<width;px++){
 let a=0,red=0,green=0,blue=0,stroke=0
 for(let dy=0;dy<aa;dy++)for(let dx=0;dx<aa;dx++){
 let x=px*aa+dx,y=py*aa+dy,j=y*W+x,h=z[j]
 if(h<-9000)continue
 let ix=j*3,nx=nm[ix]/126,ny=nm[ix+1]/126,nz=nm[ix+2]/126,m=mt[j],ink=0
 for(let dr of dirs){
  let k=j+dr,dd=h-z[k]
  if(dd>scale*.52 && (dd>scale*8 || Math.abs(dd*nz-(dr===rad?nx:dr===-rad?-nx:dr>0?ny:-ny)*rad)>scale*.45))ink=1
  else if(dd>=0&&mt[k]!==m)ink=Math.max(ink,.83)
  else if(dd>=0&&nx*nm[3*k]+ny*nm[3*k+1]+nz*nm[3*k+2]<103)ink=Math.max(ink,.77)
 }
 let ao=0,sh=0
 for(let k=0;k<32;k++){
  let r=rings[k],del=z[j+r[0]]-h
  if(del<-9000)continue
  ao+=clamp((r[1]*nx+r[2]*ny+del*nz)/Math.sqrt(r[3]*r[3]+del*del)-.04)
  if(r[2]<0&&r[1]<0&&del>r[3]*.85)sh++
 }
 let metal=colors[m][2],L=clamp(-nx*.39-ny*.80+nz*.46),spec=clamp(-nx*.21-ny*.44+nz*.875),v=(py/height)
 let bx=(x-W/2)/scale,by=(y-H/2)/scale
 let depth=h/scale
 let halo=.13*Math.exp(-Math.pow((bx+span*.19)/90,2))+.16*Math.exp(-Math.pow((bx-span*.21)/52,2))
 let grad=.14*Math.sin((by+19)*.098)+.07*Math.cos((bx-33)*.031)+halo
 let strength=(.54+L*.74+(.5-v)*.49+grad)*Math.max(.25,1-ao*.064-sh*.038)
 let shine=(Math.pow(spec,12)*28+Math.pow(spec,46)*(42+metal*92)+Math.pow(clamp(nx*.34+ny*.75+nz*.56),30)*74+Math.pow(1-Math.abs(nz),3)*55)
 let detail=(noise()*2+noise()*2)*(m===5?16:m===1?9:5)+grain*(.3+metal)
 if(m===0||m===1||m===5){
   let gap=m===5?1.75:2.95
   let g=((by/gap)%1+1)%1, f=((bx/gap+.5*Math.floor(by/gap))%1+1)%1
   let dist=(f-.5)*(f-.5)+(g-.5)*(g-.5)
   if(dist<.085)detail+=(g>.52?1:-1)*(m===5?18:6)
  }
  if(m===2||m===6)detail+=Math.sin(by*5.5)*2.4
  if(m===5)detail+=6*Math.sin((x+y)/scale*4)*Math.cos((x-y)/scale*4)
 let mult=(1-ink*.52)
 let offset=shine*(1-ao*.025)+detail
 let col=pal[m]
 red+=(col[0]*strength+offset)*mult;green+=(col[1]*strength+offset)*mult;blue+=(col[2]*strength+offset*1.02)*mult
 stroke+=Math.max(ink,.006+.075*(1-L)+.006*ao);a++
 }
 if(a===0)continue
 let o=py*pitch+1+px*4
 for(let k=0;k<3;k++){
  clr[o+k]=Math.round(255*clamp([red,green,blue][k]/(a*255)))
  line[o+k]=[28,43,56][k]
 }
 clr[o+3]=Math.round(255*a/(aa*aa));line[o+3]=Math.round(255*clamp(stroke*1.17/(aa*aa)))
 }}
 let prefix=width<1600?'work/':''
 png(prefix?prefix+id+'-'+tilt+'.png':dir+(tilt?'斜视':'侧视')+'/'+id+'.png',width,height,clr)
 png(prefix?prefix+id+'-L'+tilt+'.png':dir+(tilt?'线稿':'侧面线稿')+'/'+id+'.png',width,height,line)
}
for(let tok of process.argv[2]){
 let i=Number(tok),id=ids[i]
 pos=[];nor=[];mid=[];paint=0
 if(i<4)old(i%2===1,i>=2);else modern(i-4)
 let lo=[Infinity,Infinity,Infinity],hi=lo.map(x=>-x)
 for(let j=0;j<pos.length;j++){let k=j%3;lo[k]=Math.min(lo[k],pos[j]);hi[k]=Math.max(hi[k],pos[j])}
 center=lo.map((a,j)=>(a+hi[j])/2);span=hi[0]-lo[0]
 let width=+process.argv[3]
 if(width>=1600)glb(id)
 for(let t of [0,1])render(id,t,width)
 console.log(id,width)
}
