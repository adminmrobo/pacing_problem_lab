/* 미시경제학 실험 모듈 (설명용 모형, 숫자는 가상 단위) */
function S0(el,cfg,hgt,label){return mkCanvas(el,hgt,label,cfg&&cfg.wide)}
function nt(lo,hi,n){var span=hi-lo||1,step=Math.pow(10,Math.floor(Math.log10(span/n))),e=span/n/step;step*=e>=5?10:e>=2?5:e>=1?2:1;var t=[],s=Math.ceil(lo/step-1e-9)*step;for(var v=s;v<=hi+step*1e-6;v+=step)t.push(+v.toFixed(10));return t}
function f1(v,d){d=d==null?1:d;return (Math.abs(v)<1e-9?0:v).toFixed(d)}
/* 좌표 상자: o={xlo,xhi,ylo,yhi,xl,yl,title,fx,fy} */
function plot(c,H,o){var W=fit(c,H),ctx=c.getContext('2d');ctx.clearRect(0,0,W,H);c.__bx=[{x:W-150,y:6,w:146,h:24}];grid(ctx,W,H);
  var L=o.L||54,R=o.R||16,B=o.B||36,TL=[],ty0=18;if(o.title){var av=W-L-R;if(tw_(ctx,o.title,13,true)+140<=av)TL=[o.title];else{TL=wrapT(ctx,o.title,W-L-8,13,true);ty0=44}}
  var ext=TL.length?ty0-18+(TL.length-1)*16:0,T=(o.T||(o.title?30:16))+ext,pw=W-L-R,ph=H-T-B;
  function X(v){return L+(v-o.xlo)/(o.xhi-o.xlo)*pw}function Y(v){return T+ph-(v-o.ylo)/(o.yhi-o.ylo)*ph}
  ctx.save();ctx.strokeStyle=COL.rule;ctx.lineWidth=1;nt(o.ylo,o.yhi,4).forEach(function(t){var y=Y(t);ctx.beginPath();ctx.moveTo(L,y+.5);ctx.lineTo(L+pw,y+.5);ctx.stroke();var ys=(o.fy||String)(t),yw=tw_(ctx,ys,11);txt(ctx,ys,L-6,y+4,COL.muted,11,'right');c.__bx.push({x:L-6-yw,y:y-8,w:yw,h:13})});
  nt(o.xlo,o.xhi,5).forEach(function(t){var xs=(o.fx||String)(t),xw=tw_(ctx,xs,11);txt(ctx,xs,X(t),T+ph+15,COL.muted,11,'center');c.__bx.push({x:X(t)-xw/2,y:T+ph+4,w:xw,h:13})});
  ctx.strokeStyle=COL.muted;ctx.beginPath();ctx.moveTo(L,T);ctx.lineTo(L,T+ph);ctx.lineTo(L+pw,T+ph);ctx.stroke();ctx.restore();
  TL.forEach(function(t,i){txt(ctx,t,L,ty0+i*16,COL.text,13,'left',true);c.__bx.push({x:L,y:ty0+i*16-12,w:tw_(ctx,t,13,true),h:16})});if(o.xl){txt(ctx,o.xl,L+pw,H-4,COL.muted,11,'right');var xw=tw_(ctx,o.xl,11);c.__bx.push({x:L+pw-xw,y:H-15,w:xw,h:14})}if(o.yl){txt(ctx,o.yl,L+4,T+12,COL.muted,11,'left');c.__bx.push({x:L+3,y:T,w:tw_(ctx,o.yl,11)+2,h:15})}
  var P={ctx:ctx,W:W,H:H,X:X,Y:Y,L:L,T:T,pw:pw,ph:ph,o:o};
  P.fn=function(f,col,w,dash,a,b){a=a==null?o.xlo:a;b=b==null?o.xhi:b;ctx.save();ctx.strokeStyle=col;ctx.lineWidth=w||2.2;if(dash)ctx.setLineDash(dash);ctx.beginPath();var st=false;for(var i=0;i<=160;i++){var x=a+(b-a)*i/160,y=f(x);if(!isFinite(y)||y<o.ylo-(o.yhi-o.ylo)*.01||y>o.yhi+(o.yhi-o.ylo)*.01){st=false;continue}var px=X(x),py=Y(clamp(y,o.ylo-(o.yhi-o.ylo)*.02,o.yhi+(o.yhi-o.ylo)*.02));if(!st){ctx.moveTo(px,py);st=true}else ctx.lineTo(px,py)}ctx.stroke();ctx.restore()};
  P.seg=function(x0,y0,x1,y1,col,w,dash){ctx.save();ctx.strokeStyle=col;ctx.lineWidth=w||2;if(dash)ctx.setLineDash(dash);ctx.beginPath();ctx.moveTo(X(x0),Y(y0));ctx.lineTo(X(x1),Y(y1));ctx.stroke();ctx.restore()};
  P.dot=function(x,y,col,r,lab,dx,dy){ctx.fillStyle=col;ctx.beginPath();ctx.arc(X(x),Y(y),r||5,0,7);ctx.fill();ctx.strokeStyle='#fff';ctx.lineWidth=1.5;ctx.stroke();c.__bx.push({x:X(x)-(r||5),y:Y(y)-(r||5),w:2*(r||5),h:2*(r||5)});if(lab)place(ctx,lab,X(x)+(dx==null?8:dx),Y(y)+(dy==null?-8:dy),col,12,(dx||8)<0?'right':'left',true,W)};
  P.poly=function(pts,col,alpha){ctx.save();ctx.globalAlpha=alpha==null?.18:alpha;ctx.fillStyle=col;ctx.beginPath();pts.forEach(function(p,i){i?ctx.lineTo(X(p[0]),Y(p[1])):ctx.moveTo(X(p[0]),Y(p[1]))});ctx.closePath();ctx.fill();ctx.restore()};
  P.lab=function(s,x,y,col,al,b){place(ctx,s,X(x),Y(y),col||COL.text,11,al||'left',b,W)};
  P.key=function(items){var x=L+8,ky=T>40?T-10:T+12;items.forEach(function(it){var w=tw_(ctx,'● '+it[0],11,true);if(x+w>W-4){x=L+8;ky+=14}txt(ctx,'● '+it[0],x,ky,it[1],11,'left',true);c.__bx.push({x:x,y:ky-11,w:w,h:14});x+=w+14})};
  return P}
function rows(el){return ctrlRow(el)}
function S(row,l,a,b,st,v,fmt,on){return slider(row,l,a,b,st,v,fmt||function(x){return String(x)},on)}
function fx(d){return function(v){return Number(v).toFixed(d)}}

/* ===== CH00 모형을 읽는 방법 ===== */
