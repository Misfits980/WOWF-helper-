# 탭 배경 그림 7장: 겹겹이 쌓은 그림자 풍경(SVG) → 크롬으로 그려 webp
import random,math,sys,os
W,H=1200,760
def ridge(y,amp,seed,step=12,rough=.55,peak=None):
    R=random.Random(seed);n=W//step+2
    # 중간점 나누기
    k=1
    while k<n:k*=2
    a=[0.0]*(k+1);a[0]=R.uniform(-1,1);a[k]=R.uniform(-1,1);d=k;s=1.0
    while d>1:
        h=d//2
        for i in range(h,k,d):a[i]=(a[i-h]+a[i+h])/2+R.uniform(-s,s)
        d=h;s*=rough
    p=[]
    for i in range(n):
        x=i*step;v=a[i]*amp
        if peak:
            px,pw,ph=peak;v-=max(0,1-abs(x-px)/pw)**1.3*ph
        p.append((x,y+v))
    return p
def poly(p,fill,extra=''):return '<path d="M0 %d L%s L%d %d Z" fill="%s" %s/>'%(H,' '.join('%.0f %.0f'%q for q in p),W,H,fill,extra)
def yat(p,x):
    for (a,b),(c,d) in zip(p,p[1:]):
        if a<=x<=c:return b+(d-b)*(x-a)/(c-a)
    return p[-1][1]
def pine(x,y,h,fill,R):
    o=[];w=h*.34;L=[(x,y-h)];n=5+int(h/40)
    left=[];right=[]
    for i in range(1,n+1):
        t=i/n;yy=y-h+h*.94*t;ww=w*t*(.85+R.random()*.3)/2
        left+= [(x-ww,yy),(x-ww*.55,yy-h*.012)];right+=[(x+ww,yy),(x+ww*.55,yy-h*.012)]
    pts=[(x,y-h)]+right+[(x+h*.02,y-h*.05),(x+h*.02,y+6),(x-h*.02,y+6),(x-h*.02,y-h*.05)]+left[::-1]
    return '<path d="M%s Z" fill="%s"/>'%(' L'.join('%.1f %.1f'%q for q in pts),fill)
def pines(p,seed,n,h0,h1,fill,x0=0,x1=W,gap=None):
    R=random.Random(seed);X=sorted(R.uniform(x0,x1) for _ in range(n));o=''
    for x in X:
        if gap and gap[0]<x<gap[1]:continue
        o+=pine(x,yat(p,max(0,min(W-1,x)))+4,R.uniform(h0,h1),fill,R)
    return o
def stars(seed,n,y1,c='#dfe9ff'):
    R=random.Random(seed);return ''.join('<circle cx="%.0f" cy="%.0f" r="%.1f" fill="%s" opacity="%.2f"/>'%(R.uniform(0,W),R.uniform(0,y1)**1,R.choice((.8,1,1.2,1.7)),c,R.uniform(.25,.95)) for _ in range(n))
def glow(x,y,r,c,o=1,i=[0]):
    i[0]+=1;return '<radialGradient id="g%d"><stop offset="0" stop-color="%s" stop-opacity="%s"/><stop offset=".35" stop-color="%s" stop-opacity="%.2f"/><stop offset="1" stop-color="%s" stop-opacity="0"/></radialGradient><circle cx="%s" cy="%s" r="%s" fill="url(#g%d)"/>'%(i[0],c,o,c,o*.38,c,x,y,r,i[0])
def fog(y,h,c,o,i=[0]):
    i[0]+=1;return '<linearGradient id="f%d" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="%s" stop-opacity="0"/><stop offset=".55" stop-color="%s" stop-opacity="%s"/><stop offset="1" stop-color="%s" stop-opacity="0"/></linearGradient><rect x="0" y="%s" width="%d" height="%s" fill="url(#f%d)"/>'%(i[0],c,c,o,c,y,W,h,i[0])
def sky(*st):return '<linearGradient id="sky" x1="0" y1="0" x2="0" y2="1">'+''.join('<stop offset="%s" stop-color="%s"/>'%s for s in st)+'</linearGradient><rect width="%d" height="%d" fill="url(#sky)"/>'%(W,H)
def win(x,y,w=5,h=9,c='#ffcf6b'):return glow(x,y,w*4.2,c,.55)+'<path d="M%s %s v-%s a%s %s 0 0 1 %s 0 v%s z" fill="%s"/>'%(x-w/2,y+h/2,h*.6,w/2,w/2,w,h*.6,c)
def tower(x,base,w,h,fill,edge,roof=1.5,R=None,wins=0,flag=None,crenel=False):
    t=base-h;o='<rect x="%s" y="%s" width="%s" height="%s" fill="%s"/>'%(x-w/2,t,w,h+60,fill)
    o+='<rect x="%s" y="%s" width="%s" height="%s" fill="%s" opacity=".55"/>'%(x-w/2,t,w*.16,h+60,edge)
    if crenel:
        n=max(3,int(w/11));cw=w*1.16/(2*n-1)
        o+='<rect x="%s" y="%s" width="%s" height="8" fill="%s"/>'%(x-w*.58,t-8,w*1.16,fill)+''.join('<rect x="%.1f" y="%s" width="%.1f" height="9" fill="%s"/>'%(x-w*.58+2*i*cw,t-16,cw,fill) for i in range(n))
    else:
        rh=w*roof;o+='<path d="M%s %s L%s %s L%s %s Z" fill="%s"/>'%(x-w*.64,t+3,x,t-rh,x+w*.64,t+3,fill)+'<path d="M%s %s L%s %s L%s %s Z" fill="%s" opacity=".5"/>'%(x-w*.64,t+3,x,t-rh,x-w*.22,t+3,edge)
        if flag:o+='<path d="M%s %s v-26" stroke="%s" stroke-width="2"/><path d="M%s %s q13 -7 24 0 q-8 6 0 12 q-12 -5 -24 1 z" fill="%s"/>'%(x,t-rh+2,fill,x,t-rh-24,flag)
    for i in range(wins):o+=win(x,t+26+i*34)
    return o
def castle(cx,base,s,fill,edge,flag='#e0b24a'):
    T=lambda dx,w,h,**k:tower(cx+dx*s,base,w*s,h*s,fill,edge,**k)
    o=T(-150,34,86,wins=1)+T(150,36,98,wins=1)+T(-96,40,140,wins=2,flag=flag)+T(98,38,128,wins=2)
    o+='<rect x="%s" y="%s" width="%s" height="%s" fill="%s"/>'%(cx-150*s,base-52*s,300*s,52*s+60,fill)+''.join('<rect x="%.1f" y="%.1f" width="%.1f" height="%.1f" fill="%s"/>'%(cx+(-146+i*22)*s,base-61*s,12*s,10*s,fill) for i in range(14))
    o+=T(-42,46,176,wins=3)+T(50,44,164,wins=3)+T(4,58,236,wins=4,flag=flag,roof=1.9)
    # 문
    o+=glow(cx+4*s,base-16*s,70*s,'#ffb84d',.55)+'<path d="M%s %s v%s a%s %s 0 0 1 %s 0 v%s z" fill="#ffca66"/>'%(cx-9*s,base+2,-22*s,13*s,13*s,26*s,22*s)
    return o
def wrap(b):return '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 %d %d" width="%d" height="%d">%s</svg>'%(W,H,W,H,b)

def home():
    m1=ridge(430,70,5,peak=(300,260,120));m2=ridge(480,55,9,peak=(960,300,120));hill=ridge(560,20,13,peak=(640,520,70));fg=ridge(660,26,21)
    o=sky((0,'#0a1430'),(.35,'#1a3266'),(.62,'#3d5f9c'),(.8,'#c98f63'),(1,'#e8b071'))+stars(3,150,330)
    o+=glow(330,170,230,'#cfe0ff',.55)+'<circle cx="330" cy="170" r="54" fill="#f3f6ff"/><circle cx="312" cy="158" r="9" fill="#d5def3"/><circle cx="346" cy="188" r="13" fill="#dbe3f5"/><circle cx="350" cy="150" r="6" fill="#d5def3"/>'
    o+=poly(m1,'#4c6ba3')+fog(380,170,'#e9b98a',.5)+poly(m2,'#324e86')+fog(440,150,'#d9a27c',.4)
    o+=castle(668,506,1.18,'#1b2f5c','#5b7fc4')
    o+=poly(hill,'#142449')+pines(hill,4,46,34,74,'#122041',gap=(520,820))+fog(540,120,'#7d93c4',.3)
    o+=poly(fg,'#0b1530')+pines(fg,8,30,80,190,'#0b1530',gap=(330,900))
    return wrap(o)
def quest():
    o=sky((0,'#0b1f33'),(.45,'#1d4a5e'),(.75,'#5f9a8e'),(1,'#d9c98a'))+glow(620,430,380,'#ffe9a8',.65)
    a=ridge(520,16,3);b=ridge(570,18,4);c=ridge(625,18,6);d=ridge(690,20,7)
    R=random.Random(5)
    o+=pines(a,1,60,170,300,'#3d7680')+poly(a,'#3d7680')+fog(400,220,'#cfe6c9',.45)
    o+=pines(b,2,40,230,390,'#24525f',gap=(500,740))+poly(b,'#24525f')+fog(470,190,'#a9cfc0',.35)
    o+=pines(c,3,26,330,520,'#143644',gap=(420,800))+poly(c,'#143644')
    # 길
    o+='<path d="M610 560 C640 590 560 610 600 640 C660 680 480 700 430 760 L820 760 C800 700 700 680 690 640 C690 610 640 590 628 560 Z" fill="#c9b27a" opacity=".55"/>'
    # 이정표와 등불
    o+='<path d="M842 690 V500" stroke="#0a1d28" stroke-width="12"/><path d="M790 520 h112 l22 17 l-22 17 h-112 z" fill="#0a1d28"/><path d="M900 566 h-104 l-22 16 l22 16 h104 z" fill="#0d2430"/>'
    o+=glow(336,560,150,'#ffc25a',.85)+'<path d="M330 700 V540 q0 -26 26 -26" stroke="#0a1d28" stroke-width="9" fill="none"/><path d="M344 516 h24 l5 30 h-34 z" fill="#0a1d28"/><path d="M348 522 h16 l3 19 h-22 z" fill="#ffd987"/>'
    o+=pines(d,9,12,430,660,'#08202c',gap=(230,980))+poly(d,'#08202c')
    return wrap(o)
def dungeon():
    o=sky((0,'#0a1020'),(.6,'#141f38'),(1,'#0b1322'))
    R=random.Random(2)
    # 동굴 바깥 바위
    cx=600
    o+=glow(cx,430,420,'#4fd6a0',.75)
    for i,(rx,ry,c) in enumerate(((330,400,'#1c3350'),(262,330,'#2a5a6b'),(200,262,'#49a08f'),(140,190,'#a5f0cf'))):
        pts=[]
        for k in range(0,37):
            t=math.pi*k/36;j=1+R.uniform(-.045,.045)*(3-i);pts.append((cx-math.cos(t)*rx*j,650-math.sin(t)*ry*j))
        o+='<path d="M%s Z" fill="%s" opacity="%s"/>'%(' L'.join('%.0f %.0f'%q for q in pts),c,(.95,.75,.7,.75)[i])
    # 아치
    o+='<path d="M%s 700 V420 A190 190 0 0 1 %s 420 V700 H%s V430 A130 140 0 0 0 %s 430 V700 Z" fill="#101a30"/>'%(cx-190,cx+190,cx+132,cx-132)
    for k in range(13):
        t=math.pi*(k+.5)/13;x=cx-math.cos(t)*161;y=424-math.sin(t)*166;o+='<rect x="%.0f" y="%.0f" width="40" height="52" rx="4" fill="#1d2c4c" transform="rotate(%.0f %.0f %.0f)"/>'%(x-20,y-26,-90+math.degrees(t)+0,x,y)
    o+='<path d="M%s 236 l24 40 l-24 40 l-24 -40 z" fill="#6df0be"/>'%cx+glow(cx,276,90,'#6df0be',.6)
    for sx in(-1,1):
        x=cx+sx*232;o+='<rect x="%s" y="330" width="58" height="380" fill="#0e172b"/><rect x="%s" y="312" width="78" height="26" fill="#172441"/><rect x="%s" y="690" width="82" height="30" fill="#172441"/>'%(x-29,x-39,x-41)
        o+=glow(x,276,120,'#ffb14a',.9)+'<path d="M%s 312 h40 l-8 -22 h-24 z" fill="#0e172b"/><path d="M%s 292 q-16 -22 2 -46 q2 14 10 18 q0 -20 8 -30 q14 34 -2 58 z" fill="#ffcf73"/>'%(x-20,x-6)
    for k in range(7):
        w=250+k*46;o+='<rect x="%s" y="%s" width="%s" height="18" fill="%s"/>'%(cx-w/2,640+k*18,w,('#1b3a4d','#17324a','#142b43','#11243b','#0f1f34','#0d1a2d','#0b1626')[k])
    fgL=[(0,0),(170,0),(130,120),(190,250),(120,380),(200,520),(150,640),(260,760),(0,760)]
    o+='<path d="M%s Z" fill="#070c18"/>'%' L'.join('%d %d'%q for q in fgL)+'<path d="M%s Z" fill="#070c18"/>'%' L'.join('%d %d'%(W-q[0],q[1]) for q in fgL)
    o+='<path d="M0 0 H1200 V70 L1040 110 L930 60 L800 130 L700 66 L560 104 L430 56 L300 128 L160 70 L0 120 Z" fill="#070c18"/>'
    return wrap(o)
def klass():
    o=sky((0,'#0b0f2c'),(.5,'#1f2a68'),(.8,'#5a4a9c'),(1,'#c77fa0'))+stars(11,330,560)
    for i,(c,op) in enumerate((('#6fd6ff',.20),('#8f8bff',.22),('#ff9ad0',.14))):
        o+='<path d="M-20 %d C250 %d 420 %d 640 %d S1010 %d 1230 %d" stroke="%s" stroke-width="%d" fill="none" opacity="%s"/>'%(330+i*40,190+i*46,420+i*20,250+i*50,140+i*60,300+i*30,c,70-i*12,op)
    cx,cy=600,270
    for r,dash in((225,''),(196,'3 11'),(128,''),(100,'2 9')):o+='<circle cx="%d" cy="%d" r="%d" fill="none" stroke="#ffd98a" stroke-width="%s" opacity=".55" stroke-dasharray="%s"/>'%(cx,cy,r,2 if not dash else 3,dash)
    P=[(cx+math.cos(math.radians(a))*r,cy+math.sin(math.radians(a))*r) for a,r in((-90,196),(-30,196),(30,196),(90,196),(150,196),(210,196),(-60,100),(60,100),(180,100))]
    for a,b in((0,6),(6,1),(1,7),(7,2),(3,7),(3,4),(4,8),(8,5),(5,0),(6,7),(7,8),(8,6)):o+='<path d="M%.0f %.0f L%.0f %.0f" stroke="#ffe3a6" stroke-width="2" opacity=".55"/>'%(P[a]+P[b])
    for i,(x,y) in enumerate(P):o+=glow(x,y,34 if i<6 else 44,'#ffe3a6',.85)+'<path d="M%.0f %.0f l4 9 l9 4 l-9 4 l-4 9 l-4 -9 l-9 -4 l9 -4 z" fill="#fff6dc"/>'%(x,y-13)
    m=ridge(610,50,17,peak=(600,330,40));f=ridge(690,26,18)
    return wrap(o+poly(m,'#2a2a66')+fog(560,130,'#e59ab8',.3)+poly(f,'#101335')+pines(f,3,34,50,120,'#101335'))
def forge():
    o=sky((0,'#0d1424'),(.6,'#1c2438'),(1,'#0b101c'))
    R=random.Random(4)
    for y in range(0,640,46):
        for x in range(-60,1260,96):
            xx=x+(48 if (y//46)%2 else 0);o+='<rect x="%d" y="%d" width="92" height="42" rx="5" fill="%s" opacity=".55"/>'%(xx,y,R.choice(('#18223a','#1b2742','#151e34','#1f2b47')))
    o+=glow(610,430,520,'#ff8a2b',.8)
    # 화덕
    o+='<path d="M430 640 V330 Q430 200 610 200 Q790 200 790 330 V640 Z" fill="#141b2e"/><path d="M486 640 V356 Q486 262 610 262 Q734 262 734 356 V640 Z" fill="#ff7a1f"/><path d="M516 640 V400 Q540 330 575 396 Q596 290 624 372 Q660 320 676 410 Q706 380 704 470 V640 Z" fill="#ffb53d"/><path d="M556 640 V480 Q584 400 612 470 Q640 420 664 500 V640 Z" fill="#fff0b0"/>'
    o+='<rect x="410" y="610" width="400" height="40" fill="#0f1526"/><path d="M470 200 L520 0 H700 L750 200 Z" fill="#111930"/>'
    # 걸린 연장
    o+='<path d="M60 150 H360" stroke="#0a0f1c" stroke-width="10"/><path d="M880 150 H1160" stroke="#0a0f1c" stroke-width="10"/>'
    for x,k in((100,0),(170,1),(240,2),(310,0),(920,2),(990,0),(1060,1),(1130,0)):
        if k==0:o+='<path d="M%d 152 V300" stroke="#0a0f1c" stroke-width="9"/><rect x="%d" y="290" width="58" height="34" rx="4" fill="#0a0f1c"/>'%(x,x-29)
        elif k==1:o+='<path d="M%d 152 V210 M%d 210 L%d 330 M%d 210 L%d 330" stroke="#0a0f1c" stroke-width="8" fill="none"/>'%(x,x,x-18,x,x+18)
        else:o+='<path d="M%d 152 V200 l-13 14 V322 l13 24 l13 -24 V214 z" fill="#0a0f1c"/><path d="M%d 200 h44" stroke="#0a0f1c" stroke-width="9"/>'%(x,x-22)
    # 모루
    o+=glow(300,560,150,'#ffb04a',.5)+'<path d="M190 560 H430 Q440 560 432 574 Q392 596 356 598 V636 Q372 664 400 672 V700 H220 V672 Q252 664 264 636 V600 Q214 594 190 560 Z" fill="#080c17"/><rect x="286" y="548" width="92" height="13" fill="#ffc45e"/><rect x="236" y="700" width="150" height="60" fill="#0b1120"/>'
    for _ in range(70):
        x=R.gauss(600,190);y=R.uniform(60,560);o+='<circle cx="%.0f" cy="%.0f" r="%.1f" fill="#ffd27a" opacity="%.2f"/>'%(x,y,R.uniform(1.2,3.4),R.uniform(.3,.95))
    o+='<rect y="720" width="1200" height="40" fill="#080c17"/>'
    return wrap(o)
def market():
    o=sky((0,'#0b1230'),(.5,'#28305f'),(.8,'#8a5568'),(1,'#f0a963'))+stars(6,130,300)
    far=ridge(470,12,2);o+=''.join(tower(x,480,w,h,'#2b3260','#5a62a0',wins=wn) for x,w,h,wn in((90,64,120,1),(210,80,80,1),(330,58,160,2),(470,90,96,1),(590,66,190,2),(720,84,110,1),(860,60,170,2),(980,92,90,1),(1110,66,140,2)))+fog(380,200,'#f3a96f',.45)
    o+='<rect y="478" width="1200" height="300" fill="#1a1d40"/>'
    def tent(x,w,h,c1,c2,base=690):
        t=base-h;n=6;s='<rect x="%s" y="%s" width="%s" height="%s" fill="#0f1230"/>'%(x+10,t+h*.36,w-20,h*.64)+glow(x+w/2,base-h*.24,w*.42,'#ffbe5c',.85)
        s+='<rect x="%s" y="%s" width="%s" height="%s" fill="#0b0d24"/>'%(x+6,base-h*.2,w-12,h*.2)
        for i in range(n):
            a=x-14+(w+28)/n*i;b_=a+(w+28)/n;ta=x+w*.24+w*.52/n*i;tb=ta+w*.52/n;s+='<path d="M%.0f %.0f L%.0f %.0f L%.0f %.0f Q%.0f %.0f %.0f %.0f Z" fill="%s"/>'%(ta,t,tb,t,b_,t+h*.36,(a+b_)/2,t+h*.36+22,a,t+h*.36,(c1,c2)[i%2])
        for i in range(5):
            xx=x+22+(w-44)/4*i;s+='<circle cx="%.0f" cy="%.0f" r="%d" fill="%s"/>'%(xx,base-h*.2-7,9,('#e0b24a','#6fa8ff','#e86a5c','#7ad38a','#c79bff')[i])
        return s
    o+=tent(70,250,210,'#2f5fb8','#e9dcb6',640)+tent(880,250,210,'#a8332c','#e9dcb6',640)+tent(420,360,280,'#2a56a8','#e2b04a',700)
    for (x0,y0,x1,y1) in((0,250,600,250),(600,250,1200,250),(0,330,420,360),(780,360,1200,330)):
        mx=(x0+x1)/2;my=(y0+y1)/2+90;o+='<path d="M%d %d Q%d %d %d %d" stroke="#0b0d24" stroke-width="3" fill="none"/>'%(x0,y0,mx,my,x1,y1)
        n=7
        for i in range(1,n):
            t=i/n;x=(1-t)**2*x0+2*t*(1-t)*mx+t*t*x1;y=(1-t)**2*y0+2*t*(1-t)*my+t*t*y1;o+=glow(x,y+12,46,'#ffc868',.8)+'<circle cx="%.0f" cy="%.0f" r="8" fill="#ffe3a0"/>'%(x,y+12)
    o+='<rect y="700" width="1200" height="60" fill="#0b0d24"/>'
    return wrap(o)
def armory():
    o=sky((0,'#0b1326'),(.55,'#1c2d54'),(1,'#0d1527'))
    # 창 셋과 빛줄기
    for x,s in((240,.8),(600,1.15),(960,.8)):
        w=120*s;t=90 if s>1 else 150;b_=430
        o+='<path d="M%s %s V%s A%s %s 0 0 1 %s %s V%s Z" fill="#8fb8ff"/>'%(x-w/2,b_,t+w/2,w/2,w/2,x+w/2,t+w/2,b_)+glow(x,t+130,260*s,'#a9c8ff',.55)
        o+='<path d="M%s %s V%s M%s %s H%s M%s %s H%s" stroke="#16264a" stroke-width="7"/>'%(x,t-10,b_,x-w/2,t+130,x+w/2,x-w/2,t+220,x+w/2)
        o+='<path d="M%s %s L%s 760 H%s L%s %s Z" fill="#bcd4ff" opacity=".10"/>'%(x-w/2,t+60,x-w*1.5-40,x+w*.7-40,x+w/2,t+60)
    # 기둥
    for x in(60,420,780,1140):
        o+='<rect x="%s" y="0" width="64" height="760" fill="#111c38"/><rect x="%s" y="0" width="12" height="760" fill="#2c437a" opacity=".6"/><rect x="%s" y="60" width="92" height="26" fill="#182a52"/>'%(x-32,x-32,x-46)
    # 깃발
    for x in(420,780):
        o+='<path d="M%s 110 H%s V420 L%s 380 L%s 420 Z" fill="#2458b4"/><path d="M%s 110 H%s V420 L%s 380 L%s 420 Z" fill="none" stroke="#e0b24a" stroke-width="7"/><path d="M%s 200 l26 34 l-26 34 l-26 -34 z" fill="#e0b24a"/><rect x="%s" y="102" width="116" height="12" rx="6" fill="#e0b24a"/>'%(x-46,x+46,x,x-46,x-46,x+46,x,x-46,x,x-58)
    # 갑옷걸이
    def stand(x,s,c='#0a1122'):
        return '<g transform="translate(%s 700) scale(%s)" fill="%s"><path d="M-14 -300 q14 -34 28 0 l6 34 h-40 z"/><path d="M-78 -246 q20 -34 58 -24 h40 q38 -10 58 24 l-10 44 l-26 -12 l-8 96 h-68 l-8 -96 l-26 12 z"/><path d="M-30 -118 h60 l14 90 h-88 z"/><rect x="-5" y="-40" width="10" height="44"/><rect x="-46" y="0" width="92" height="12"/></g>'%(x,s,c)
    def sword(x,y,a,L=230):return '<g transform="translate(%s %s) rotate(%s)"><path d="M-7 0 L-7 -%d L0 -%d L7 -%d L7 0 Z" fill="#c9d8f5"/><path d="M0 0 L0 -%d L7 -%d L7 0 Z" fill="#8ea6d4"/><rect x="-34" y="0" width="68" height="11" rx="4" fill="#e0b24a"/><rect x="-6" y="10" width="12" height="44" fill="#4a2f1c"/><circle cy="60" r="10" fill="#e0b24a"/></g>'%(x,y,a,L,L+26,L,L+26,L)
    o+=sword(660,560,-34)+sword(540,560,34)
    o+='<path d="M600 380 q70 34 110 22 q10 150 -110 226 q-120 -76 -110 -226 q40 12 110 -22 z" fill="#1d4796" stroke="#e8bd58" stroke-width="12"/><path d="M600 380 q70 34 110 22 q10 150 -110 226 z" fill="#17397c"/><path d="M600 430 l18 46 l48 4 l-37 32 l12 48 l-41 -26 l-41 26 l12 -48 l-37 -32 l48 -4 z" fill="#f2cd6e"/>'
    o+=stand(240,.92)+stand(960,.92)
    o+='<rect y="708" width="1200" height="52" fill="#080e1c"/>'
    return wrap(o)
S={'home':home,'gear':armory,'quest':quest,'dungeon':dungeon,'class':klass,'prof':forge,'ah':market}
if __name__=='__main__':
    from playwright.sync_api import sync_playwright
    import cv2,numpy as np
    with sync_playwright() as p:
        b=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox']);pg=b.new_page(viewport={'width':W,'height':H})
        for k,f in S.items():
            if len(sys.argv)>1 and k not in sys.argv[1:]:continue
            open(k+'.svg','w').write(f());pg.set_content('<style>body{margin:0}</style>'+open(k+'.svg').read());pg.screenshot(path=k+'.png')
            im=cv2.imread(k+'.png');rng=np.random.default_rng(1);n=cv2.GaussianBlur(rng.normal(0,9,(H,W)).astype(np.float32),(0,0),.8);im=np.clip(im.astype(np.float32)+n[...,None],0,255).astype(np.uint8)
            cv2.imwrite('sc-%s.webp'%k,im,[cv2.IMWRITE_WEBP_QUALITY,62]);print(k,os.path.getsize('sc-%s.webp'%k))
        b.close()
    I=[cv2.resize(cv2.imread(k+'.png'),(600,380),interpolation=cv2.INTER_AREA) for k in S];I.append(np.zeros_like(I[0]))
    cv2.imwrite('sheet.png',np.vstack([np.hstack(I[i:i+2]) for i in range(0,8,2)]))
