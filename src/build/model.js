/* 페이싱 문제 연구실 — 공통 모형 (설명용 장난감 모형, 1년 단위)
   속도 환산: 기술 v_T km → 기술 성장률 g = v_T ÷ 5000 (200km = 연 4%)
              사회 v_S km → 흡수 속도 λ = v_S ÷ 200 (50km = 해마다 격차의 25%를 메움)
              정책 v_P km → 정책 속도 μ = v_P ÷ 200 (20km = 해마다 보전 공백의 10%를 메움) */
var PM={a:1/3,s:.25,d:.05,n:.01,th:.4,h:.3,Gh:.03,eta:.15,psi:.4,J:20,N:30,vT0:200,acc:.02,shock:.5,ts:1,beta:.97};
function kmG(v){return v/5000}
function kmR(v){return Math.min(.95,v/200)}
function solowK(s,g,o){o=o||PM;return Math.pow(s/(o.n+g+o.d),1/(1-o.a))}
/* 한 나라의 30년: c={vS0,vP0,carry,auto,reform,acc,shock,Gh} */
function country(c){var o=Object.assign({},PM,c),g0=kmG(o.vT0),lam0=kmR(o.vS0),lnAf=0,lnAu=-g0/lam0,base=lnAu,u0=o.th*g0/o.h,u=u0,T=u0,vP=o.vP0,R=0,out=[];
  for(var t=0;t<=o.N;t++){var vT=o.vT0*Math.pow(1+o.acc,t),g=kmG(vT),vS=o.vS0+o.carry*(vT-o.vT0),lam=kmR(vS),mu=kmR(vP);
    var e=u-T;T=T+mu*e;var G=u-T,U=G>o.Gh;
    var inc=100*Math.exp(lnAu-base)*(1-u)/(1-u0)*(1-2*Math.max(0,G-o.Gh));
    out.push({t:t,vT:vT,vS:vS,vP:vP,g:g,lam:lam,mu:mu,u:u,T:T,G:G,unrest:U,inc:inc,lnAf:lnAf,lnAu:lnAu});
    if(t===o.ts)lnAf+=o.shock;
    var dAu=lam*(lnAf-lnAu);lnAu+=dAu;lnAf+=g;u=u+o.th*dAu-o.h*u;
    if(!o.auto){if(o.reform&&U){R+=o.J;vP+=o.J}else vP=vP+o.eta*(o.psi*vS+R-vP)}}
  return out}
function summary(rows,phi,kap,beta){beta=beta||PM.beta;var un=0,mx=0,W=0;rows.forEach(function(r){if(r.unrest)un++;mx=Math.max(mx,r.G);W+=Math.pow(beta,r.t)*(Math.log(r.inc/100)-phi*Math.pow(Math.max(0,r.G),2)-kap*r.mu*r.mu)});return {unrest:un,maxG:mx,inc:rows[rows.length-1].inc,W:W}}
/* 해밀토니안(1년 단위): 실직 비율 경로 U가 주어질 때 정책 속도 μ_t를 골라
   Σβ^t[−κμ² − φG²] 를 최대로. G_t=(1−μ_t)e_t, e_t=u_t−x_t, x_{t+1}=x_t+μ_t e_t */
function hamSolve(U,phi,kap,beta,it){beta=beta||PM.beta;it=it||1500;var N=U.length-1,mu=U.map(function(){return .1});
  function fwd(m){var x=[U[0]],G=[],E=[];for(var t=0;t<=N;t++){var e=U[t]-x[t];E.push(e);G.push((1-m[t])*e);x.push(x[t]+m[t]*e)}return {x:x,G:G,E:E}}
  var q;for(var k=0;k<it;k++){var F=fwd(mu);q=new Array(N+2).fill(0);for(var t=N;t>=0;t--){var e=F.E[t];q[t]=2*phi*Math.pow(1-mu[t],2)*e+beta*q[t+1]*(1-mu[t])}
    for(var t2=0;t2<=N;t2++){var e2=F.E[t2],nm=(2*phi*e2*e2+beta*q[t2+1]*e2)/(2*kap+2*phi*e2*e2);mu[t2]=.8*mu[t2]+.2*clampM(nm)}}
  var F2=fwd(mu);return {mu:mu,G:F2.G,q:q,J:obj(mu,F2.G,phi,kap,beta),fwd:fwd}}
function clampM(v){return Math.max(0,Math.min(.95,v))}
function obj(mu,G,phi,kap,beta){var s=0;for(var t=0;t<mu.length;t++)s+=Math.pow(beta,t)*(-kap*mu[t]*mu[t]-phi*G[t]*G[t]);return s}
function upathOf(c){return country(Object.assign({vP0:20,auto:true},c)).map(function(r){return r.u})}
if(typeof module!=='undefined')module.exports={PM:PM,country:country,summary:summary,hamSolve:hamSolve,upathOf:upathOf,solowK:solowK,kmG:kmG,kmR:kmR,obj:obj};
