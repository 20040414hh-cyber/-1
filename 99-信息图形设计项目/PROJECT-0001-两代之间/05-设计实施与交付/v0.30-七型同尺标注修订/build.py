# 由完整网页和全长对照表重建两种版面，保留本版的七幅原始插图。
from pathlib import Path
import csv,re
import sys
base=Path(__file__).resolve().parent
src=base/'交付文件'
d=Path(sys.argv[1]) if len(sys.argv)>1 else base/'预览输出'
d.mkdir(exist_ok=True,parents=True)
read=lambda p:p.read_text(encoding='utf-8-sig')
s=read(src/'两代之间_七型同尺版_标注修订.html')
start=s.index('<section class="compare25"')
end=s.index('<footer>')
images=dict(re.findall(r'<title>([A-Z0-9-]+) · [^<]+</title><image [^>]*?href="([^"]+)"',s[start:end]))
rows=list(csv.reader(read(src/'全长对照.csv').splitlines()))[1:]
assert [r[0] for r in rows]==['QBZ-95','QBZ-95-1','QBZ-95B','QBZ-95B-1','QBZ-191','QBZ-192','QBU-191']
imgs=[images[r[0]] for r in rows]
hs=[1037,1038,1307,1346,974,1161,961]
muzzle=[350,350,434,447,278,324,354]
B='#245d91';R='#b23f31';T='#192d39';G='#50616a';P='#fdfcf8';faint='#b0bec2'
def co(i):return B if i<4 else R
def text(x,y,t,n=22,c=T,b=600,a='middle',ser=False):
 return f'<text x="{x}" y="{y}" fill="{c}" font-size="{n}" font-weight="{b}" text-anchor="{a}" font-family="{"Noto Serif SC" if ser else "Noto Sans SC"}">{t}</text>'
def line(x,y,x1,y1,c=faint,n=1,dash=''):
 return f'<path d="M{x} {y}L{x1} {y1}" stroke="{c}" stroke-width="{n}" stroke-dasharray="{dash or "none"}" fill="none"/>'
def dot(x,y,c,r=5):
 return f'<circle cx="{x}" cy="{y}" r="{r}" fill="{c}"/>'
def gun(i,x,y,k,rotation=0):
 ln=int(rows[i][4]);scale=k*ln/2252
 return f'<g class="rifle" data-mm="{ln}" transform="translate({x} {y}) rotate({rotation}) scale({scale})"><title>{rows[i][0]} · {rows[i][2]} 毫米</title><image x="-74" y="{-hs[i]/2}" width="2400" height="{hs[i]}" href="{imgs[i]}"/></g>'
def graphA():
 z=line(0,3,1488,3,T,2)
 z+=text(5,67,'两代步枪的全长',42,T,900,'start',True)
 z+=text(100,127,'按现有估算，191 式标准型比 95 式长约 134–204 毫米。',24,T,550,'start',True)
 z+=text(100,168,'即使是 191 系列的短型，也比 95 式标准型长约 34–104 毫米。',24,T,550,'start',True)
 y0=665;k=.43
 z+=text(6,111,'毫米',19,G,600,'start')
 for mm in range(0,1201,20):
  y=y0-mm*k
  if mm%200==0:
   if mm<=1200:z+=text(51,y+6,str(mm),18,G,600,'end')
   spans={1200:[(65,78)],1000:[(65,1043),(1259,1486)],800:[(65,467),(821,1486)]}
   for a,b in spans.get(mm,[(65,1486)]):
    z+=line(a,y,b,y,T if not mm else '#c9d2d4',2 if not mm else 1,'' if not mm else '3 5')
  else:z+=line(64,y,77 if mm%100==0 else 71,y,'#859498',1)
 z+=line(65,149,65,y0,G)
 z+=line(980,62,1022,62,B,4)+dot(1001,62,B)+text(1037,69,'95 系列 · 资料值',19,G,550,'start')
 z+=line(1244,62,1286,62,R,3)+line(1244,53,1244,71,R,3)+line(1286,53,1286,71,R,3)+text(1302,69,'191 系列 · 估算区间',19,G,550,'start')
 for j,i in enumerate([2,3,1,0,5,4,6]):
  x=[170,355,549,740,949,1151,1362][j]
  name,typ,num,_,mid,_=rows[i];C=co(i);Y=y0-int(mid)*k
  xm=x+(muzzle[i]-hs[i]*.5)*int(mid)*k/2252
  z+=gun(i,x,y0,k,-90)
  if i<4:
   z+=line(x-69,Y,x+68,Y,C,2)+dot(xm,Y,C,4)
   yt=Y-18
  else:
   lo,hi=map(int,re.findall(r'\d+',num));top=y0-k*hi;bottom=y0-k*lo
   xx=xm+29
   z+=line(xx,top,xx,bottom,C,3)+line(xx-10,top,xx+10,top,C,3)+line(xx-10,bottom,xx+10,bottom,C,3)+line(xm+8,Y,xx,Y,C,1.4,'2 2')
   yt=top-13
  z+=text(x,yt,num+' 毫米',24 if i<4 else 21,C,800)
  z+=text(x,704,name,25,C,850)+text(x,738,typ,21,T,500)
 z+=line(85,761,832,761,B,4)+line(849,761,1477,761,R,4)
 z+=text(5,813,'全长从枪尾量到枪口。95 式改进后短了 3 毫米，两款短型同为 609 毫米。',20,G,500,'start')
 z+=text(1480,813,'七款按同一比例绘制。191 系列取估算中点，枪托位置待核。',20,G,500,'end')
 return z
def branch(x,y,ends,c):
 z=line(x,y,x,ends[-1],c,3)
 for end in ends:z+=line(x,end,x+32,end,c,3)+dot(x,end,c,6)
 return z
def graphB():
 z=line(0,3,1488,3,T,2)
 z+=text(4,66,'两代枪族的七个型号',42,T,900,'start',True)
 z+=text(1478,63,'同为标准型，191 式比 95 式约长 134–204 毫米。',23,T,600,'end',True)
 z+=text(6,146,'95 式及其改进型',32,B,850,'start',True)+text(774,146,'191 系列',32,R,850,'start',True)
 z+=text(6,194,'标准型和短型各有一款改进型。',22,T,500,'start')+text(774,194,'标准型、短型与精准型并列。',22,T,500,'start')
 z+=branch(18,222,[317,581],B)+branch(785,222,[276,464,643],R)
 for idx,(a,b) in enumerate([(0,1),(2,3)]):
  y=[330,595][idx]
  for i,x in [(a,68),(b,450)]:
   z+=gun(i,x,y+6,.34)
   z+=text(x,y+111,rows[i][0],24,B,800,'start')+text(x,y+144,rows[i][1]+'   '+rows[i][2]+' 毫米',21,T,530,'start')
  z+=line(338,y,420,y,B,2)+f'<path d="M410 {y-7}l11 7 -11 7" fill="none" stroke="{B}" stroke-width="2"/>'
  z+=text(379,y-19,'短 3 毫米' if idx==0 else '等长',18,B,700)
 for i,y in [(4,267),(5,447),(6,627)]:
  z+=gun(i,840,y+37,.34)
  z+=text(1255,y+7,rows[i][0],25,R,800,'start')+text(1255,y+43,rows[i][1],20,T,500,'start')+text(1255,y+81,rows[i][2]+' 毫米',22,R,750,'start')
 z+=line(0,776,1488,776)
 z+=text(5,817,'七款按同一比例绘制。分支表示系列归属，箭头表示改进关系。',19,G,500,'start')
 z+=text(1480,817,'全长从枪尾量到枪口。191 系列取估算中点绘图，枪托位置待核。',19,G,500,'end')
 return z
def section(z,title):
 return f'<section class="compare25" aria-label="{title}"><svg viewBox="0 0 1488 846" style="display:block" width="1488" height="846" role="img"><title>{title}</title>{z}</svg></section>'
head=s[:start]
tail=s[end:]
a=section(graphA(),'两代步枪的全长')
b=section(graphB(),'两代枪族的七个型号')
(d/'A.html').write_text(head+a+tail,encoding='utf8')
btail=tail.replace('按现有估算，191 系列的短型比 95 式标准型长约 34–104 毫米。两款标准型相差约 134–204 毫米。','同为标准型，191 式比 95 式约长 134–204 毫米。')
(d/'B.html').write_text(head+b+btail,encoding='utf8')
