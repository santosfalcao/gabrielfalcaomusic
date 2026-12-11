/* Fundo de letras: frases do Gabriel em ondas que andam devagar, uma linha para cada lado.
   Cada letra estica até preencher a faixa entre a frase de cima e a de baixo. */
(function(){
var FR=["seja no teu céu interior","respirar paciência todo momento","reverência ao tempo que amassa","desejo de controlar as coisas","have you ever danced","with everything inside you","tempo de se render","tempo de se entregar","cair em si não é tropeço","flores no jardim, folhas de cetim","sonhos amassados","então canta do peito","a tua voz é como o mar arrebentando","como semente a germinar","corre corre a lua","como o mistério revelando"];
var COLS=["#6e1f33","#8a3a4f","#7a2a44"],FONT="'Sue Ellen Francisco'",FS=100,ASP=0.62,STEP=3,NS="http://www.w3.org/2000/svg";
var g=document.getElementById("letras-g");if(!g)return;
var still=window.matchMedia&&matchMedia("(prefers-reduced-motion: reduce)").matches;
var cv=document.createElement("canvas").getContext("2d"),cap=70,adv={};
var lines=[],W=0,H=0,lastW=0,pool=[],used=0;
function aw(ch){if(adv[ch]===undefined)adv[ch]=cv.measureText(ch).width;return adv[ch];}
function quad(p0,p1,p2,n){var a=[];for(var i=0;i<=n;i++){var t=i/n,u=1-t;a.push([u*u*p0[0]+2*u*t*p1[0]+t*t*p2[0],u*u*p0[1]+2*u*t*p1[1]+t*t*p2[1]]);}return a;}
function arcl(p){var s=[0];for(var i=1;i<p.length;i++)s.push(s[i-1]+Math.hypot(p[i][0]-p[i-1][0],p[i][1]-p[i-1][1]));return s;}
function at(c,d){var s=c.s,p=c.p,lo=0,hi=s.length-1;if(d<0)d=0;if(d>=s[hi])d=s[hi];while(hi-lo>1){var m=(lo+hi)>>1;if(s[m]<d)lo=m;else hi=m;}
 var f=(d-s[lo])/((s[hi]-s[lo])||1);return [p[lo][0]+f*(p[hi][0]-p[lo][0]),p[lo][1]+f*(p[hi][1]-p[lo][1]),Math.atan2(p[hi][1]-p[lo][1],p[hi][0]-p[lo][0])];}
function ray(x,y,dx,dy,poly){var best=Infinity;for(var i=1;i<poly.length;i++){var ax=poly[i-1][0],ay=poly[i-1][1],sx=poly[i][0]-ax,sy=poly[i][1]-ay;
 var den=dx*sy-dy*sx;if(Math.abs(den)<1e-9)continue;var qx=ax-x,qy=ay-y,t=(qx*sy-qy*sx)/den,u=(qx*dy-qy*dx)/den;if(t>0&&u>=0&&u<=1&&t<best)best=t;}return best;}
function hAt(c,d){var k=Math.round(d/STEP);if(k<0)k=0;if(k>=c.h.length)k=c.h.length-1;return c.h[k];}
function size(c,d,ch){var h0=hAt(c,d),w=aw(ch)*0.9*h0/cap*ASP;var h=Math.min(h0,hAt(c,d+w/2),hAt(c,d+w));if(h<6)h=6;var sy=0.9*h/cap;if(ch==="\u2022"){var u=sy*0.75;return [u,u,aw(ch)*u+0.03*h];}return [sy*ASP,sy,aw(ch)*sy*ASP+0.03*h];}
function setup(){
 W=innerWidth;H=innerHeight;if(W===lastW)return false;lastW=W;
 cap=cv.measureText("H").actualBoundingBoxAscent||FS*0.7;
 var mob=W<760,dR=mob?H/10:H/8,RISE=mob?1.25*H:0.95*H,A=mob?0.42:0.38,K=Math.ceil(H/dR)+3,maxH=dR*2.6,cur=[],yR=-0.5*dR;
 for(var k=0;k<=K;k++){var t=k/K;yR+=dR*(0.55+1.1*t);var yL=yR+RISE*Math.pow(t,1.15)+0.05*H;
  var p=quad([-0.15*W,yL],[A*W,yR+0.02*H*k/K],[1.12*W,yR],240);cur.push({p:p,s:arcl(p)});}
 lines=[];
 for(var i=1;i<cur.length;i++){var c=cur[i],prev=cur[i-1],L=c.s[c.s.length-1];c.h=[];
  for(var d=0;d<=L+STEP;d+=STEP){var q=at(c,d);c.h.push(Math.min(maxH,ray(q[0],q[1],Math.sin(q[2]),-Math.cos(q[2]),prev.p)));}
  var hh=c.h,G=0.3*STEP;for(var a1=1;a1<hh.length;a1++)hh[a1]=Math.min(hh[a1],hh[a1-1]+G);for(var a2=hh.length-2;a2>=0;a2--)hh[a2]=Math.min(hh[a2],hh[a2+1]+G);
  var f=(i*2)%FR.length,txt=FR[f].toUpperCase()+" \u2022 "+FR[(f+1)%FR.length].toUpperCase()+" \u2022 ";
  lines.push({c:c,L:L,txt:txt,n0:0,p0:-((i*53)%140),v:(i%2?1:-1)*(mob?9:12),col:COLS[i%3]});}
 return true;}
function ch(l,n){var m=l.txt.length;return l.txt[((n%m)+m)%m];}
function el(){if(used<pool.length)return pool[used++];var t=document.createElementNS(NS,"text");g.appendChild(t);pool.push(t);used++;return t;}
function draw(dt){
 used=0;
 for(var i=0;i<lines.length;i++){var l=lines[i],c=l.c;l.p0+=l.v*dt;
  if(l.v>0){while(l.p0>0){l.n0--;l.p0-=size(c,0,ch(l,l.n0))[2];}}
  else{for(;;){var w0=size(c,Math.max(0,l.p0),ch(l,l.n0))[2];if(l.p0+w0<0){l.p0+=w0;l.n0++;}else break;}}
  var d=l.p0,n=l.n0;
  while(d<l.L){var x=ch(l,n),z=size(c,Math.max(0,d),x);
   if(x!==" "&&d+z[2]>0){var q=at(c,d);
    if(q[0]>-z[1]*cap&&q[0]<W+z[1]*cap&&q[1]>-z[1]*cap&&q[1]<H+2*z[1]*cap){var t=el();
     if(t.textContent!==x)t.textContent=x;if(t._c!==l.col){t.setAttribute("fill",l.col);t._c=l.col;}
     t.setAttribute("transform","translate("+q[0].toFixed(1)+" "+q[1].toFixed(1)+") rotate("+(q[2]*57.2958).toFixed(2)+") scale("+z[0].toFixed(3)+" "+z[1].toFixed(3)+")");}}
   d+=z[2];n++;}}
 for(var j=used;j<pool.length;j++)if(pool[j].textContent)pool[j].textContent="";
}
var last=0,acc=0;
function frame(ts){if(!last)last=ts;var dt=Math.min(0.1,(ts-last)/1000);last=ts;acc+=dt;if(acc>=1/30){draw(acc);acc=0;}requestAnimationFrame(frame);}
function start(){cv.font=FS+"px "+FONT;adv={};g.setAttribute("font-size",FS);setup();draw(0);if(!still)requestAnimationFrame(frame);}
var tm;addEventListener("resize",function(){clearTimeout(tm);tm=setTimeout(function(){if(setup())draw(0);},150);});
(document.fonts&&document.fonts.load?document.fonts.load(FS+"px "+FONT):Promise.resolve()).then(start,start);
})();
