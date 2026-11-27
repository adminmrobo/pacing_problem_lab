/* 페이싱 문제 연구실 실험 모듈 (설명용 장난감 모형, 숫자는 예시값) */
function initDash(){}
var CC={garam:'#2563c9',narae:'#a8329f',dasom:'#138a52'};
var CN={garam:'가람국',narae:'나래국',dasom:'다솜국'};
function km(v){return Math.round(v)+'km'}
function pp(v,d){return f1(v*100,d==null?1:d)+'%p'}
function pc1(v,d){return f1(v*100,d==null?1:d)+'%'}
function reduceM(){return window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches}
function sayBox(parent,who,mood,name){var d=h('div',{class:'say','data-who':who});d.innerHTML='<img class="who" data-who="'+who+'" data-mood="'+mood+'" alt="" aria-hidden="true"><div><b class="name">'+name+'</b><p aria-live="polite"></p></div>';parent.appendChild(d);var im=d.querySelector('img');setTimeout(function(){Cast.fill()},0);return {p:d.querySelector('p'),img:im}}
function series(P,arr,col,w,dash){var ctx=P.ctx;ctx.save();ctx.strokeStyle=col;ctx.lineWidth=w||2.2;if(dash)ctx.setLineDash(dash);ctx.beginPath();arr.forEach(function(p,i){var x=P.X(p[0]),y=P.Y(clamp(p[1],P.o.ylo,P.o.yhi));i?ctx.lineTo(x,y):ctx.moveTo(x,y)});ctx.stroke();ctx.restore()}

/* ===== 단계 ① 솔로우 모형: 기술 속도가 장기 성장률을 정한다 ===== */
SIMS.solow=function(el,cfg){var c=S0(el,cfg,270,'솔로우 모형: 저축으로 쌓이는 자본과 닳아 없어지는 자본이 만나는 정상상태'),row=rows(el),c2=S0(el,cfg,220,'50년 동안 1인당 소득 지수'),K=kpis(el,4),E=eqline(el),I=insight(el);
  var vT=200,s=.25;
  S(row,'기술 속도 (km)',50,400,10,vT,km,function(v){vT=v;draw()});S(row,'저축률 s',.1,.4,.01,s,fx(2),function(v){s=v;draw()});
  function draw(){var g=kmG(vT),g0=kmG(100),dep=PM.n+g+PM.d,k=solowK(s,g),y=Math.pow(k,PM.a);
    var P=plot(c,270,{xlo:0,xhi:10,ylo:0,yhi:1,xl:'기술 단위로 잰 1인당 자본 k',yl:'1년에 늘고 줄어드는 양',title:'초록 = 저축으로 새로 쌓는 자본 · 빨강 = 닳고 나눠지는 자본',fy:fx(1)});
    P.fn(function(x){return s*Math.pow(x,PM.a)},COL.g,2.6);P.fn(function(x){return dep*x},COL.r,2.4);P.fn(function(x){return (PM.n+g0+PM.d)*x},COL.muted,1.2,[4,4]);
    if(k<10)P.dot(k,dep*k,COL.a,6,'정상상태 k* = '+f1(k,2));P.lab('점선 = 기술 100km',8.2,(PM.n+g0+PM.d)*8.2+.05,COL.muted,'right');stamp(P.ctx,P.W,'설명용 모형');
    var yrs=50,top=100*Math.exp(Math.max(g,g0)*yrs)*1.08,Q=plot(c2,220,{xlo:0,xhi:yrs,ylo:0,yhi:top,xl:'해',yl:'1인당 소득 지수 (처음 = 100)',title:'정상상태에서 1인당 소득은 기술 성장률만큼 자란다'});
    Q.fn(function(t){return 100*Math.exp(g0*t)},COL.muted,1.6,[5,4]);Q.fn(function(t){return 100*Math.exp(g*t)},COL.i,2.6);Q.dot(yrs,100*Math.exp(g*yrs),COL.i,5,'지금 설정',-8,-10);Q.key([['지금 설정',COL.i],['기술 100km(연 2%)',COL.muted]]);
    K([[f1(k,2),'정상상태 자본 k*','a'],[f1(y,2),'정상상태 생산 y* = k*^⅓','m'],[pc1(g,1),'1인당 소득 성장률 = 기술 성장률 g','g'],[f1(70/(g*100),1)+'년','1인당 소득이 2배 되는 시간(70 ÷ 성장률%)','i']]);
    E('k* = (s ÷ (n + g + δ))<sup>1.5</sup> = ('+f1(s,2)+' ÷ ('+f1(PM.n,2)+' + '+f1(g,3)+' + '+f1(PM.d,2)+'))<sup>1.5</sup> = <b>'+f1(k,2)+'</b>');
    I([[vT>=200?'g':'i','기술 속도 '+km(vT)+'는 연 '+pc1(g,1)+' 성장률이에요. 저축률을 바꿔 보세요. k*는 움직이지만 1인당 소득의 장기 성장률은 '+pc1(g,1)+' 그대로예요.'],['a','기술이 빨라지면 k*는 오히려 작아져요('+f1(solowK(s,g0),2)+' → '+f1(k,2)+'). 기술 단위로 잰 값이라 그래요. 사람 1명이 버는 소득은 더 빨리 자라요.'],['m','이 모형은 새 기술을 모든 사람이 그해 바로 쓴다고 가정해요. 사회 속도가 무한대인 셈이에요.']])}
  addMod(c,function(dt){if(!dt)draw()});draw()};

/* ===== 단계 ② 흡수 속도: 사회가 기술을 따라잡는 속도 ===== */
SIMS.absorb=function(el,cfg){var c=S0(el,cfg,250,'최첨단 기술과 실제로 쓰는 기술의 차이'),row=rows(el),c2=S0(el,cfg,210,'기술 전환으로 생긴 실직 비율'),K=kpis(el,4),E=eqline(el),I=insight(el);
  var vT=200,vS=50,sh=.5;
  S(row,'기술 속도 (km)',100,400,10,vT,km,function(v){vT=v;draw()});S(row,'사회 속도 (km)',20,180,5,vS,km,function(v){vS=v;draw()});S(row,'2년째 AI 도약 크기',0,1,.1,sh,fx(1),function(v){sh=v;draw()});
  function draw(){var g=kmG(vT),lam=kmR(vS),R=country({vT0:vT,vS0:vS,vP0:20,carry:0,acc:0,auto:true,shock:sh}),N=20;
    var top=Math.max.apply(null,R.slice(0,N+1).map(function(r){return 100*Math.exp(r.lnAf)}))*1.08;
    var P=plot(c,250,{xlo:0,xhi:N,ylo:80,yhi:top,xl:'해',yl:'기술 수준 지수',title:'파랑 = 최첨단 기술 · 분홍 = 우리 사회가 실제로 쓰는 기술'});
    series(P,R.slice(0,N+1).map(function(r){return [r.t,100*Math.exp(r.lnAf)]}),COL.i,2.6);series(P,R.slice(0,N+1).map(function(r){return [r.t,100*Math.exp(r.lnAu)]}),COL.m,2.6);stamp(P.ctx,P.W,'설명용 모형');
    var umax=Math.max.apply(null,R.map(function(r){return r.u})),Q=plot(c2,210,{xlo:0,xhi:N,ylo:0,yhi:Math.max(.12,umax*1.2),xl:'해',yl:'실직 비율',fy:function(v){return Math.round(v*100)+'%'},title:'새 기술을 받아들이는 만큼 일자리가 바뀐다'});
    series(Q,R.slice(0,N+1).map(function(r){return [r.t,r.u]}),COL.r,2.6);var pk=R.reduce(function(a,b){return b.u>a.u?b:a});Q.dot(pk.t,pk.u,COL.r,5,'최고 '+pc1(pk.u,1));
    var D=g/lam,hl=Math.log(.5)/Math.log(1-lam),jump=PM.th*lam*sh;
    K([[pc1(Math.exp(-D),1),'정상상태에서 쓰는 기술 비율 e<sup>−g÷λ</sup>','m'],[f1(hl,1)+'년','기술 격차가 절반으로 줄어드는 시간','i'],[pp(jump,1),'도약 다음 해 실직 비율이 뛰는 폭','r'],[pc1(PM.th*g/PM.h,1),'장기 실직 비율 θg ÷ h','a']]);
    E('정상상태 격차 g ÷ λ = '+f1(g,3)+' ÷ '+f1(lam,2)+' = <b>'+f1(D,3)+'</b> → 쓰는 기술 비율 e<sup>−'+f1(D,3)+'</sup> = <i>'+pc1(Math.exp(-D),1)+'</i>');
    I([[lam>=.4?'a':'i','사회 속도 '+km(vS)+'는 해마다 격차의 '+pc1(lam,0)+'를 메운다는 뜻이에요. 사회가 빠를수록 놓치는 생산성이 줄어요.'],['r','대신 도약을 빨리 받아들이면 일자리도 빨리 바뀌어요. 도약 다음 해 실직 비율이 '+pp(jump,1)+' 뛰어요. 사회 속도를 50km와 90km로 바꿔 비교해 보세요.'],['m','이 단계에는 아직 정책이 없어요. 실직한 사람을 누가 얼마나 빨리 받쳐 주는지는 다음 단계에서 봐요.']])}
  addMod(c,function(dt){if(!dt)draw()});draw()};

/* ===== 단계 ③ 정책 시차: 틈 = 사회 변화 속도 ÷ 정책 속도 ===== */
function lagRun(mode,v,mu,N){var u0=.05,u=u0,T=u0,out=[];for(var t=0;t<=N;t++){if(mode==='ramp')u=u0+v*t;else u=t>=2?u0+.05:u0;var e=u-T;T=T+mu*e;out.push({t:t,u:u,T:T,G:u-T})}return out}
SIMS.lag=function(el,cfg){var c=S0(el,cfg,250,'실직 비율과 소득 보전 비율'),row=rows(el),row2=rows(el),c2=S0(el,cfg,200,'보전 공백(틈)과 불안 문턱'),K=kpis(el,4),E=eqline(el),I=insight(el);
  var mode='ramp',v=.01,vP=20,Gh=.03,N=25;
  buttons(row,'실직이 늘어나는 모양',[['ramp','해마다 꾸준히'],['jump','한꺼번에 (도약)']],mode,function(m){mode=m;draw()});
  S(row2,'사회 변화 속도 v (%p/년)',.2,3,.1,v*100,fx(1),function(x){v=x/100;draw()});S(row2,'정책 속도 (km)',10,200,5,vP,km,function(x){vP=x;draw()});S(row2,'불안 문턱 (%p)',2,8,.5,Gh*100,fx(1),function(x){Gh=x/100;draw()});
  function draw(){var mu=kmR(vP),R=lagRun(mode,v,mu,N),umax=Math.max.apply(null,R.map(function(r){return r.u}));
    var P=plot(c,250,{xlo:0,xhi:N,ylo:0,yhi:umax*1.12,xl:'해',yl:'인구 대비 비율',fy:function(x){return Math.round(x*100)+'%'},title:'빨강 = 실직 비율 · 초록 = 정책이 보전하는 비율'});
    P.poly(R.map(function(r){return [r.t,r.u]}).concat(R.slice().reverse().map(function(r){return [r.t,r.T]})),COL.r,.12);
    series(P,R.map(function(r){return [r.t,r.u]}),COL.r,2.6);series(P,R.map(function(r){return [r.t,r.T]}),COL.g,2.6);stamp(P.ctx,P.W,'설명용 모형');
    var gm=Math.max(Gh*1.6,Math.max.apply(null,R.map(function(r){return r.G}))*1.15),Q=plot(c2,200,{xlo:0,xhi:N,ylo:0,yhi:gm,xl:'해',T:40,fy:function(x){return f1(x*100,0)+'%p'}});
    var ctx=Q.ctx;R.forEach(function(r){ctx.fillStyle=r.G>Gh?'rgba(210,63,44,.75)':'rgba(63,95,168,.75)';var bw=Q.pw/(N+1)*.7;ctx.fillRect(Q.X(r.t)-bw/2,Q.Y(Math.max(0,r.G)),bw,Q.Y(0)-Q.Y(Math.max(0,r.G)))});
    Q.seg(0,Gh,N,Gh,COL.a,1.8,[5,4]);Q.key([['문턱을 넘은 해','#d23f2c'],['문턱 아래','#3f5fa8'],['불안 문턱 '+pp(Gh,1),COL.a]]);
    var over=R.filter(function(r){return r.G>Gh}),first=over.length?over[0].t:null,Gs=(1-mu)*v/mu,G2=R[2].G;
    K([[pc1(mu,0),'정책 속도 μ (해마다 메우는 틈의 몫)','g'],[mode==='ramp'?pp(Gs,1):pp(G2,1),mode==='ramp'?'오래 지나 남는 틈 (1 − μ)v ÷ μ':'도약한 해의 틈','r'],[over.length+'해',N+'년 중 문턱을 넘은 해','a'],[first==null?'없음':first+'년째','처음 문턱을 넘은 해','i']]);
    if(mode==='ramp')E('남는 틈 = (1 − μ) × v ÷ μ = (1 − '+f1(mu,2)+') × '+f1(v*100,1)+'%p ÷ '+f1(mu,2)+' = <b>'+f1(Gs*100,1)+'%p</b>');
    else E('도약한 해의 틈 = (1 − μ) × 5%p = (1 − '+f1(mu,2)+') × 5%p = <b>'+f1(G2*100,2)+'%p</b>, 그 뒤 해마다 (1 − μ)배로 줄어요');
    I([[over.length?'r':'g',over.length?'틈이 문턱을 넘은 해가 '+over.length+'해예요. 이 모형에서는 이 해들을 "불안이 커지는 해"로 셉니다.':'틈이 문턱 아래에 머물러요. 정책이 사회를 따라잡고 있어요.'],['i','정책 속도를 20km에서 50km로 올려 보세요. 사회 변화 속도가 같아도 남는 틈이 9%p → 3%p로 줄어요(v = 1%p일 때).'],['a','사회 변화 속도를 올려도 같은 일이 생겨요. 틈을 정하는 건 두 속도의 비율이에요. 이것이 페이싱 문제의 핵심이에요.']])}
  addMod(c,function(dt){if(!dt)draw()});draw()};

/* ===== 단계 ④ 해밀토니안: 정책 속도를 언제 얼마나 낼까 ===== */
SIMS.ham=function(el,cfg){var c=S0(el,cfg,250,'해마다 필요한 정책 속도: 해밀토니안으로 찾은 길과 20km 고정'),row=rows(el),row2=rows(el),c2=S0(el,cfg,200,'두 길의 보전 공백'),K=kpis(el,4),E=eqline(el),I=insight(el);
  var phi=50,kap=.02,soc=50;
  buttons(row,'사회 속도',[[50,'50km (가람국)'],[90,'90km (나래국)']],soc,function(v){soc=v;draw()});
  S(row2,'불안 비용 무게 φ',5,100,5,phi,null,function(v){phi=v;draw()});S(row2,'정책 비용 κ',.005,.1,.005,kap,fx(3),function(v){kap=v;draw()});
  function draw(){var U=upathOf({vS0:soc,carry:soc===90?.35:.1}),H=hamSolve(U,phi,kap),N=15;
    var m20=U.map(function(){return .1}),F20=H.fwd(m20),J20=obj(m20,F20.G,phi,kap,PM.beta),best=[-1e9,0];
    for(var k=0;k<=95;k++){var mc=U.map(function(){return k/100}),Fc=H.fwd(mc),Jc=obj(mc,Fc.G,phi,kap,PM.beta);if(Jc>best[0])best=[Jc,k/100]}
    var mx=Math.max.apply(null,H.mu),tmx=H.mu.indexOf(mx);
    var P=plot(c,250,{xlo:-.5,xhi:N+.5,ylo:0,yhi:200,xl:'해',yl:'정책 속도 (km)',title:'막대 = 해밀토니안이 고른 정책 속도 · 점선 = 사회를 보고 따라가는 20km'});
    var ctx=P.ctx,bw=P.pw/(N+1)*.62;for(var t=0;t<=N;t++){var vv=H.mu[t]*200;ctx.fillStyle=t===tmx?COL.doc:'rgba(122,69,214,.45)';ctx.fillRect(P.X(t)-bw/2,P.Y(vv),bw,P.Y(0)-P.Y(vv))}
    P.seg(-.5,20,N+.5,20,COL.muted,1.6,[5,4]);P.dot(tmx,mx*200,COL.doc,5,'필요한 속도 '+km(mx*200));stamp(P.ctx,P.W,'설명용 모형');
    var gm=Math.max(.04,Math.max.apply(null,F20.G.slice(0,N+1))*1.15),Q=plot(c2,200,{xlo:0,xhi:N,ylo:Math.min(0,Math.min.apply(null,H.G.slice(0,N+1))*1.2),yhi:gm,xl:'해',yl:'보전 공백',fy:function(x){return f1(x*100,0)+'%p'},title:'보라 = 해밀토니안의 길 · 회색 = 20km 고정'});
    series(Q,F20.G.slice(0,N+1).map(function(g,t){return [t,g]}),COL.muted,2.2,[5,4]);series(Q,H.G.slice(0,N+1).map(function(g,t){return [t,g]}),COL.doc,2.6);Q.seg(0,PM.Gh,N,PM.Gh,COL.a,1.2,[3,3]);Q.lab('불안 문턱 3%p',N*.98,PM.Gh+gm*.05,COL.a,'right');
    var save=(1-H.J/J20);
    K([[km(mx*200),tmx+'년째에 필요한 정책 속도(가장 빠른 해)','m'],[pc1(save,0),'20km 고정보다 줄인 손실','g'],[km(best[1]*200),'한 속도로 고정한다면 가장 나은 값','i'],[f1(H.q[tmx+1]||0,2),'그 해 보전 1단위의 그림자 가격 q','a']]);
    E('μ* = (2φe² + βq·e) ÷ (2κ + 2φe²) · 그 해: e = '+f1(H.fwd(H.mu).E[tmx]*100,1)+'%p, q = '+f1(H.q[tmx+1]||0,2)+' → μ* = <b>'+f1(mx,2)+'</b> ('+km(mx*200)+')');
    I([['m','도약한 해에 해밀토니안이 고른 정책 속도는 '+km(mx*200)+'예요. 사회를 보고 따라가는 20km의 '+f1(mx*10,1)+'배예요.'],['r','그 속도는 그해 갑자기 만들 수 없어요. 그래서 "미리 깔아 둔 장치"가 필요하다는 결론이 나와요. 3D 실험실의 다솜국이 이 생각을 따른 나라예요.'],['a','φ(불안 비용 무게)를 5로 낮춰 보세요. 필요한 속도가 줄어요. φ를 얼마로 둘지는 모형이 아니라 사회가 정할 몫이에요.']])}
  addMod(c,function(dt){if(!dt)draw()});draw()};

/* ===== 하루의 3D 속도 공간: 세 나라의 30년 ===== */
var COUNTRIES={garam:{vS0:50,vP0:20,carry:.1,reform:true},narae:{vS0:90,vP0:20,carry:.35,reform:true},dasom:{vS0:50,vP0:120,carry:.1,auto:true}};
SIMS.space3d=function(el,cfg){var wrap=h('div',{class:'cwrap'}),c=h('canvas',{class:'sim s3d','aria-label':'3D 속도 공간: 가로 기술 속도, 깊이 사회 속도, 높이 정책 속도. 세 나라가 30년 동안 움직인 길. 끌어서 돌릴 수 있어요',role:'img'});wrap.appendChild(c);el.appendChild(wrap);c.style.touchAction='pan-y';
  var row=rows(el),row2=rows(el),haru=sayBox(el,'asst','report','하루'),K=kpis(el,3);el.appendChild(h('h4',{class:'cap'},'세 나라의 보전 공백 = 실직 비율 − 보전 비율 (점선 = 불안 문턱)'));var c2=S0(el,cfg,200,'세 나라의 보전 공백');el.appendChild(h('h4',{class:'cap'},'세 나라의 1인당 소득 지수 (처음 = 100)'));var c3=S0(el,cfg,180,'세 나라의 1인당 소득 지수'),I=insight(el);
  var acc=.02,carry=.35,reform=true,Gh=.03,year=30,play=false,yaw=-.75,pitch=.42,drag=null,R={},SM={};
  var pb=action(row,'▶ 30년 재생',function(){if(play){play=false;pb.textContent='▶ 30년 재생';return}if(year>=30)year=0;play=true;pb.textContent='❚❚ 멈춤';if(reduceM()){year=30;play=false;pb.textContent='▶ 30년 재생';draw()}},true);
  action(row,'처음으로',function(){play=false;pb.textContent='▶ 30년 재생';year=0;ys.set(0)});
  var ys=S(row,'해',0,30,1,year,function(v){return v+'년'},function(v){year=v;draw()});
  S(row2,'기술 가속률 (연)',0,.04,.005,acc,function(v){return pc1(v,1)},function(v){acc=v;calc();draw()});
  S(row2,'나래국 캐리 계수',0,.6,.05,carry,fx(2),function(v){carry=v;calc();draw()});
  S(row2,'불안 문턱 (%p)',2,6,.5,Gh*100,fx(1),function(v){Gh=v/100;calc();draw()});
  buttons(row2,'불안 뒤 정책 반응',[[1,'켜기 (가정)'],[0,'끄기']],1,function(v){reform=!!v;calc();draw()});
  function calc(){for(var k in COUNTRIES){var o=Object.assign({},COUNTRIES[k],{acc:acc,Gh:Gh});if(k==='narae')o.carry=carry;if(!o.auto)o.reform=reform;R[k]=country(o);SM[k]=summary(R[k],30,.02)}}
  var B={x:[150,500],y:[0,200],z:[0,200]};
  function nrm(p){return [(p[0]-B.x[0])/(B.x[1]-B.x[0])*2-1,(p[1]-B.y[0])/(B.y[1]-B.y[0])*2-1,(p[2]-B.z[0])/(B.z[1]-B.z[0])*2-1]}
  function proj(p,W,H){var q=nrm(p),x=q[0],y=q[1],z=q[2],cy=Math.cos(yaw),sy=Math.sin(yaw),x1=x*cy-y*sy,y1=x*sy+y*cy,cp=Math.cos(pitch),sp=Math.sin(pitch),z1=z*cp-y1*sp,d=y1*cp+z*sp,sc=Math.min(W*.27,H*.34),f=1/(1+d*.18);return [W/2+x1*sc*f,H*.56-z1*sc*f,d]}
  function draw(){var H=420,W=fit(c,H),ctx=c.getContext('2d');ctx.clearRect(0,0,W,H);grid(ctx,W,H);c.__bx=[];
    var corners=[];[0,1].forEach(function(i){[0,1].forEach(function(j){[0,1].forEach(function(k){corners.push([B.x[i],B.y[j],B.z[k]])})})});
    ctx.strokeStyle='rgba(93,98,120,.28)';ctx.lineWidth=1;[[0,1],[0,2],[0,4],[1,3],[1,5],[2,3],[2,6],[3,7],[4,5],[4,6],[5,7],[6,7]].forEach(function(e){var a=proj(corners[e[0]],W,H),b=proj(corners[e[1]],W,H);ctx.beginPath();ctx.moveTo(a[0],a[1]);ctx.lineTo(b[0],b[1]);ctx.stroke()});
    ctx.strokeStyle='rgba(93,98,120,.10)';for(var v=50;v<200;v+=50){var a1=proj([B.x[0],v,0],W,H),b1=proj([B.x[1],v,0],W,H);ctx.beginPath();ctx.moveTo(a1[0],a1[1]);ctx.lineTo(b1[0],b1[1]);ctx.stroke();var a2=proj([150+v*1.75,0,0],W,H),b2=proj([150+v*1.75,200,0],W,H);ctx.beginPath();ctx.moveTo(a2[0],a2[1]);ctx.lineTo(b2[0],b2[1]);ctx.stroke()}
    function al(s,p,col,dx,dy){var q=proj(p,W,H),w=tw_(ctx,s,11,true),x=clamp(q[0]+(dx||0),w/2+4,W-w/2-4);txt(ctx,s,x,q[1]+(dy||0),col||COL.muted,11,'center',true)}
    al('기술 속도 →',[325,0,0],COL.i,0,18);al('150km',[150,0,0],COL.muted,0,16);al('500km',[500,0,0],COL.muted,14,16);
    al('사회 속도 →',[500,100,0],COL.m,26,12);al('200km',[500,200,0],COL.muted,18,4);
    al('정책 속도 ↑',[150,0,200],COL.g,0,-8);al('100km',[150,0,100],COL.muted,-24,4);
    var y=Math.round(year),dots=[];
    Object.keys(R).forEach(function(k){var rs=R[k],col=CC[k];ctx.save();ctx.strokeStyle=col;ctx.lineWidth=2.4;ctx.beginPath();for(var t=0;t<=y;t++){var p=proj([rs[t].vT,rs[t].vS,rs[t].vP],W,H);t?ctx.lineTo(p[0],p[1]):ctx.moveTo(p[0],p[1])}ctx.stroke();
      for(var t2=0;t2<=y;t2++){var r=rs[t2],p2=proj([r.vT,r.vS,r.vP],W,H);if(r.unrest){ctx.strokeStyle=COL.r;ctx.lineWidth=2;ctx.beginPath();ctx.arc(p2[0],p2[1],6,0,7);ctx.stroke()}}
      var fl=proj([rs[y].vT,rs[y].vS,0],W,H),pt=proj([rs[y].vT,rs[y].vS,rs[y].vP],W,H);ctx.strokeStyle=col;ctx.globalAlpha=.35;ctx.setLineDash([3,3]);ctx.beginPath();ctx.moveTo(fl[0],fl[1]);ctx.lineTo(pt[0],pt[1]);ctx.stroke();ctx.restore();dots.push([pt,k])});
    dots.sort(function(a,b){return b[0][2]-a[0][2]}).forEach(function(d){var p=d[0],k=d[1];ctx.fillStyle=CC[k];ctx.beginPath();ctx.arc(p[0],p[1],8,0,7);ctx.fill();ctx.strokeStyle='#fff';ctx.lineWidth=2;ctx.stroke();place(ctx,CN[k],p[0]+11,p[1]-8,CC[k],12,'left',true,W)});
    txt(ctx,y+'년째',14,24,COL.text,15,'left',true);txt(ctx,'빨간 고리 = 보전 공백이 불안 문턱을 넘은 해',14,42,COL.r,11,'left');txt(ctx,'끌어서 돌려 보세요',W-14,H-10,COL.muted,11,'right');stamp(ctx,W,'설명용 모형');
    var gmax=Math.max(Gh*1.6,Math.max.apply(null,Object.keys(R).map(function(k){return Math.max.apply(null,R[k].map(function(r){return r.G}))}))*1.15),P=plot(c2,200,{xlo:0,xhi:30,ylo:0,yhi:gmax,xl:'해',fy:function(x){return f1(x*100,0)+'%p'},T:40});
    P.seg(0,Gh,30,Gh,COL.a,1.4,[5,4]);Object.keys(R).forEach(function(k){series(P,R[k].slice(0,y+1).map(function(r){return [r.t,Math.max(0,r.G)]}),CC[k],2.4)});P.key(Object.keys(R).map(function(k){return [CN[k],CC[k]]}));
    var imax=Math.max.apply(null,Object.keys(R).map(function(k){return R[k][30].inc}))*1.08,Q=plot(c3,180,{xlo:0,xhi:30,ylo:0,yhi:imax,xl:'해',T:40});
    Object.keys(R).forEach(function(k){series(Q,R[k].slice(0,y+1).map(function(r){return [r.t,r.inc]}),CC[k],2.4)});Q.key(Object.keys(R).map(function(k){return [CN[k],CC[k]]}));
    K(Object.keys(R).map(function(k){var rs=R[k].slice(0,y+1),un=rs.filter(function(r){return r.unrest}).length,r=rs[y];return [CN[k]+' · 불안 '+un+'해','기술 '+km(r.vT)+' · 사회 '+km(r.vS)+' · 정책 '+km(r.vP)+' · 소득 '+f1(r.inc,0),un?'r':'g']}));
    var worst=Object.keys(R).reduce(function(a,b){return R[b][y].G>R[a][y].G?b:a});
    var line=y<2?'지금은 '+y+'년째예요. 2년째에 AI 도약이 와요. ▶를 눌러 세 나라가 어떻게 갈리는지 같이 봐요.':R[worst][y].G>Gh?y+'년째, '+CN[worst]+'의 보전 공백이 '+pp(R[worst][y].G,1)+'로 문턱을 넘었어요. 정책 속도가 사회 속도를 못 따라가는 중이에요.':y+'년째, 세 나라 모두 보전 공백이 문턱 아래예요. 가장 큰 곳은 '+CN[worst]+'('+pp(Math.max(0,R[worst][y].G),1)+')예요.';
    haru.p.textContent=line;
    I([['i','가람국: 기술 200km · 사회 50km · 정책 20km로 출발해요. 정책은 사회를 보고 천천히 따라가요.'],['m','나래국: 사회가 90km로 빠르고, 기술이 빨라질수록 사회도 끌려가요(캐리). 소득은 가장 빨리 늘지만 틈도 가장 커요.'],['g','다솜국: 정책 속도 120km의 자동 장치를 미리 깔았어요. 실직이 늘면 법을 새로 만들지 않아도 보전이 바로 따라붙어요.'],['a','"불안 뒤 정책 반응"은 가정이에요. 켜면 불안이 생긴 해마다 정책 속도가 20km씩 빨라져요. 역사에서는 불안 뒤에 개혁이 온 경우도, 억압이나 혼란이 온 경우도 있어요.']])}
  c.addEventListener('pointerdown',function(e){drag=[e.clientX,e.clientY,yaw,pitch];c.setPointerCapture&&c.setPointerCapture(e.pointerId)});
  c.addEventListener('pointermove',function(e){if(!drag)return;yaw=drag[2]+(e.clientX-drag[0])*.01;pitch=clamp(drag[3]+(e.clientY-drag[1])*.006,-.2,1.2);draw()});
  ['pointerup','pointercancel','pointerleave'].forEach(function(n){c.addEventListener(n,function(){drag=null})});
  var acc_t=0;addMod(c,function(dt){if(!dt){draw();return}if(play){acc_t+=dt;if(acc_t>.18){acc_t=0;year++;if(year>=30){year=30;play=false;pb.textContent='▶ 30년 재생'}ys.el.value=year;ys.el.nextSibling.textContent=year+'년';draw()}}});
  calc();draw()};

/* ===== 대결: 정책 먼저(초파리) vs 사회 먼저(주판봇) — 조건부 ===== */
DUELS.pacing=function(){var base=country({vS0:50,vP0:20,carry:.1,reform:false}),fly=country({vS0:50,vP0:120,carry:.1,auto:true}),robo=country({vS0:90,vP0:20,carry:.35,reform:false});
  function sc(phi){var b=summary(base,phi,.02).W;return {fly:(summary(fly,phi,.02).W-b)*100,robo:(summary(robo,phi,.02).W-b)*100}}
  var A=sc(10),Bc=sc(60),sf=summary(fly,10,.02),sr=summary(robo,10,.02);
  return {cond:true,fly:Math.max(A.fly,Bc.fly),robo:Math.max(A.robo,Bc.robo),condA:{label:'가정 A — 불안 비용 무게 φ = 10 (불안을 가볍게 봄)',fly:A.fly,robo:A.robo},condB:{label:'가정 B — 불안 비용 무게 φ = 60 (불안을 무겁게 봄)',fly:Bc.fly,robo:Bc.robo},
    say:'가정 A(φ = 10)에서는 초파리 연구원 '+f1(A.fly,1)+'점, 주판봇 '+f1(A.robo,1)+'점이에요. 가정 B(φ = 60)에서는 초파리 연구원 '+f1(Bc.fly,1)+'점, 주판봇 '+f1(Bc.robo,1)+'점이에요. 정책 먼저는 불안 '+sf.unrest+'해(30년 소득 지수 '+f1(sf.inc,0)+'), 사회 먼저는 불안 '+sr.unrest+'해(30년 소득 지수 '+f1(sr.inc,0)+')예요.'}};
