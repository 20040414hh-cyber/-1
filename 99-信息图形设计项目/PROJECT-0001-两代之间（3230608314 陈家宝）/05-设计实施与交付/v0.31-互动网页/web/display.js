'use strict';
const $=s=>document.querySelector(s), all=s=>[...document.querySelectorAll(s)];
const {records,uses,models,years}=archive;
const ids=new Set(uses.map(a=>a.记录)),byId=Object.fromEntries(records.map(a=>[a.编号,a]));
const ready=()=>matchMedia('(max-width:530px)').matches;
const dateOf=a=>a.日期.split('　')[0]+(a.日期性质==='事件'?'':' · '+a.日期性质)+(['E39','E30'].includes(a.编号)?' *':'');
const tone=a=>a.图中位置==='蓝线'?'blue':a.图中位置==='红线'?'red':'';
const byModel=Object.fromEntries(models.map(m=>[m.型号,m]));
const val=m=>m['全长（毫米）']+' 毫米';
const mid=m=>m['侧视示意取值（毫米）'];
const modelNames=years[0].slice(3,11);
function press(selector,num){all(selector+' button').forEach((b,i)=>b.setAttribute('aria-pressed',String(num===i)))}
const popup=$('#popup');
function show(title,body,top=''){
 $('#popContent').innerHTML=top+'<h2 id="popTitle">'+title+'</h2>'+body;
 popup.showModal();popup.scrollTop=0;
}
$('#close').onclick=()=>popup.close();
popup.onclick=e=>{if(e.target===popup)popup.close()};
$('#save').onclick=()=>show('下载图册','<p>印刷版为 600 × 1500 毫米单页，含可点击的来源链接。</p><a download="两代之间_七型同尺.pdf" href="length.pdf">七型同尺版　PDF · 12.6 MB</a><a download="两代之间_家族分支.pdf" href="family.pdf">家族分支版　PDF · 12.5 MB</a><a download href="全长对照.csv">七款步枪全长表　CSV</a><a download href="使用实例与来源.csv">11 条使用实例　CSV</a><a download href="年份型号矩阵.csv">年份型号矩阵　CSV</a><a download href="记录与出处.csv">36 条记录与出处　CSV</a>');
function openRecord(r){
 const link=r.原文链接.split(' | ').map((url,i)=>'<a target="_blank" rel="noopener noreferrer" href="'+url+'">'+r.依据.split(' / ')[i]+'　'+new URL(url).hostname+'</a>').join('');
 show(r.标题,'<p>'+r.图面文字+'</p><p class="note">'+r.证据与限制+'</p>'+link,'<strong class="'+tone(r)+'">'+dateOf(r)+'</strong>');
}
const lens=m=>m.数据出处.startsWith('https://')?'<a href="'+m.数据出处+'" target="_blank" rel="noopener">'+m.来源属性+'</a>':'项目 v3 估算，枪托位置待核';
function openModel(m){
 const id=m.型号,desc=mid(m)>746?'按估算中点 '+mid(m)+' 毫米绘图。该区间不能用来推断枪托的伸缩行程。':'同尺图采用资料所列的全长。';
 show(id+' · '+m.类型,'<img src="'+id+'.png" alt="'+id+' 侧视示意"><h3 class="'+(mid(m)>746?'red':'blue')+'">全长 '+val(m)+'</h3><p>'+desc+'</p>'+lens(m));
}
document.addEventListener('click',e=>{
 const rec=e.target.closest('[data-id]'),model=e.target.closest('[data-model]');
 if(rec)openRecord(byId[rec.dataset.id]);
 if(model)openModel(byModel[model.dataset.model]);
 if(!e.target.closest('#menu'))menu(false);
});
function menu(on){$('nav').classList.toggle('open',on);$('#menu').setAttribute('aria-expanded',String(on))}
$('#menu').onclick=()=>menu(!$('nav').classList.contains('open'));
document.addEventListener('keydown',e=>{if(e.key==='Escape')menu(false)});
function spy(){
 const sections=all('main>section');
 const i=window.innerHeight+scrollY>=document.documentElement.scrollHeight-8?3:sections.filter(s=>s.getBoundingClientRect().top<innerHeight*.28).length-1;
 all('nav a').forEach((a,k)=>{a.classList.toggle('active',k===i);if(i===k)a.setAttribute('aria-current','location');else a.removeAttribute('aria-current')});
}
window.addEventListener('scroll',spy,{passive:true});spy();
function eventHTML(r){
 return '<button class="event '+tone(r)+'" data-id="'+r.编号+'"><time>'+dateOf(r)+'</time><small>出处 '+r.依据+'</small><h4>'+r.标题+'</h4><p>'+r.图面文字+'</p></button>';
}
let mode=0,era=0,hit=null;
const eras=[[1991,2013],[2014,2020],[2021,2026]],year=r=>Number(r.日期.slice(0,4));
function timeline(){
 press('#view',mode);press('#era',era);
 $('#era').hidden=mode!==0;$('#timeline').hidden=mode===2;$('#matrix').hidden=mode!==2;
 if(mode===2){renderMatrix();return}
 const rows=records.filter(r=>mode===1?ids.has(r.编号):year(r)>=eras[era][0]&&year(r)<=eras[era][1]);
 let content='';
 if(mode===0&&era===0){
  content='<div class="origin"><div class="events blue">'+rows.map(eventHTML).join('')+'</div><aside class="feature"><h3>从 95 式到 95-1 式</h3><img src="QBZ-95.png" alt="95 式标准型"><p>1991 年 7 月，95 式枪族开始研制。1995 年 10 月，自动步枪与班用轻机枪定型。2004 年 6 月，研制团队启动改进工作。</p><div class="period"><b style="width:40%">4 年 3 个月</b>1991.07 – 1995.10</div><div class="period"><b style="width:57%">6 年 1 个月</b>2004.06 – 2010.07</div><p class="note">从研制或改进启动算至设计定型，按月份计。</p></aside></div>';
 }else{
  const blurb=mode===1?'公开报道里的 11 个现场，涵盖维和交接、竞赛、教学、授枪、列装、联训试用与训练。':era===1?'2016 年，95-1 式获奖，新型步枪系统同年立项。三年后，短型 QBZ-192 率先在阅兵中亮相。':'2023 年的授枪报道记录了两个场景。第74集团军某旅新兵领到 191 式精准步枪，第73集团军某旅新兵手持 95 式。';
  content='<p class="lead">'+blurb+'</p><div class="twins"><b class="blue">95 式及其改进型</b><b class="red">191 系列</b></div>';
  for(const yr of new Set(rows.map(year))){
   const group=rows.filter(r=>year(r)===yr);
   content+='<div class="dual">'+['blue','red'].map(c=>'<div class="events '+c+'">'+group.filter(r=>tone(r)===c).map(eventHTML).join('')+'</div>').join('')+'</div>';
   for(const r of group.filter(r=>!tone(r)))content+='<div class="shared">'+eventHTML(r)+'</div>';
  }
 }
 if(mode===0)content+='<div class="end">'+(era>0?'<button data-era="'+(era-1)+'">上一时期</button>':'')+(era<2?'<button data-era="'+(era+1)+'">继续阅读　'+eras[era+1].join(' – ')+'</button>':'<button data-use>查看 11 条使用实例</button>')+'</div>';
 $('#timeline').innerHTML=content;
}
$('#timeline').onclick=e=>{if(e.target.hasAttribute('data-era')||e.target.hasAttribute('data-use')){if(e.target.hasAttribute('data-use'))mode=1;else era=Number(e.target.dataset.era);timeline();$('#story').scrollIntoView()}};
all('#view button').forEach((b,i)=>b.onclick=()=>{mode=i;timeline()});
all('#era button').forEach((b,i)=>b.onclick=()=>{era=i;timeline()});
function renderMatrix(){
 const short=ready(),yrs=Array.from({length:13},(_,i)=>2014+i);
 let out='<div class="heat '+(short?'compact':'')+'"><b></b>';
 const label=(m,i)=>'<b class="'+(i<4?'blue':'red')+'">'+(i===7?'研制项目':m)+'</b>';
 const cell=(y,m,i)=>{
  let list=years.slice(1).filter(r=>r[1].startsWith(y)&&r[3+i]).map(r=>r[0]);
  return '<button class="'+(i<4?'blue':'red')+'" aria-pressed="'+(hit===y+'-'+i)+'" aria-label="'+y+'年 '+m+' '+list.length+'条" '+(list.length?'data-hits="'+list.join(',')+'" data-cell="'+y+'-'+i+'"':'disabled')+'>'+(list.length||'')+'</button>';
 };
 if(!short){
  out+=yrs.map(y=>'<span>'+y+'</span>').join('');
  modelNames.forEach((m,i)=>{out+=label(m,i)+yrs.map(y=>cell(y,m,i)).join('')});
 }else{
  out+=modelNames.map(label).join('');
  yrs.forEach(y=>{out+='<b>'+y+'</b>'+modelNames.map((m,i)=>cell(y,m,i)).join('')});
 }
 $('#matrix').innerHTML='<p class="lead">2014 年至 2026 年 6 月，各型步枪与研制项目在公开记录中出现的年份。数字表示本图收录的记录条数，空白表示本图未收录。</p>'+out+'</div><div class="heatresult" aria-live="polite"></div>';
 function select(b){hit=b.dataset.cell;all('[data-cell]').forEach(v=>v.setAttribute('aria-pressed',String(v===b)));$('.heatresult').innerHTML='<b>'+b.getAttribute('aria-label')+'</b>'+b.dataset.hits.split(',').map(id=>eventHTML(byId[id])).join('')}
 all('[data-cell]').forEach(b=>b.onclick=()=>select(b));select($('[data-cell="'+(hit||'2023-4')+'"]'));
}
matchMedia('(max-width:530px)').addEventListener('change',()=>{if(mode===2)renderMatrix()});
timeline();
const sorted=[...models].sort((a,b)=>mid(a)-mid(b));
$('#scale').innerHTML='<div class="ruler" aria-label="毫米">'+Array.from({length:7},(_,i)=>'<i style="bottom:'+i*6+'cqw"><span>'+i*200+(i===6?' mm':'')+'</span></i>').join('')+'</div>'+sorted.map(m=>{
 let [l,h=l]=m['全长（毫米）'].match(/\d+/g);
 return '<button data-model="'+m.型号+'" class="spec '+(h>746?'red':'blue')+'" style="--len:'+mid(m)+';--hi:'+h+';--lo:'+l+'"><span class="visual"><img src="'+m.型号+'.png" alt=""><i class="measure"></i><strong>'+val(m)+'</strong></span><b>'+m.型号+'</b><small>'+m.类型+'</small></button>'
}).join('');
const leaf=i=>{let m=models[i];return '<button data-model="'+m.型号+'" class="leaf" style="--len:'+mid(m)+'"><img src="'+m.型号+'.png" alt=""><span><b>'+m.型号+'</b><br>'+m.类型+'<br>'+val(m)+'</span></button>'};
$('#branch').innerHTML='<div class="families"><div class="blue"><h3>95 式及其改进型</h3><div class="family"><div class="pair">'+leaf(0)+'<em>短 3 毫米</em>'+leaf(1)+'</div><div class="pair">'+leaf(2)+'<em>等长</em>'+leaf(3)+'</div></div></div><div class="red"><h3>191 系列</h3><div class="family">'+[4,5,6].map(i=>'<div class="pair">'+leaf(i)+'</div>').join('')+'</div></div></div><p class="note">95 系列的标准型与短型分别对应右侧的改进型。191 系列的三款并列展示，全长为估算区间。</p>';
all('#mode button').forEach((b,i)=>b.onclick=()=>{press('#mode',i);$('#branch').hidden=!i;$('#scaleView').hidden=!!i});
function search(){
 const q=$('#search').value.trim().toLowerCase();
 const result=records.filter(r=>Object.values(r).join(' ').toLowerCase().includes(q));
 $('#count').textContent=result.length+' 条';
 $('#results').innerHTML=result.map(r=>'<button class="source" data-id="'+r.编号+'"><time>'+dateOf(r)+'</time><span>'+r.标题+'</span><small>'+r.依据+'</small></button>').join('')||'<p class="note">没有匹配记录，请换一个关键词。</p>';
 $('#results').scrollTop=0;
}
$('#search').oninput=search;search();
$('#refs').innerHTML=models.map(m=>'<div class="source"><b>'+m.型号+'</b><span>'+val(m)+'</span>'+lens(m)+'</div>').join('');
