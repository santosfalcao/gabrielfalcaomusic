/* Fundo de letras: frases do Gabriel em ondas, cada letra esticada até preencher a faixa entre a frase de cima e a de baixo. */
(function(){
var FR=["seja no teu céu interior","respirar paciência todo momento","reverência ao tempo que amassa","desejo de controlar as coisas","have you ever danced","with everything inside you","tempo de se render","tempo de se entregar","cair em si não é tropeço","flores no jardim, folhas de cetim","sonhos amassados","então canta do peito","a tua voz é como o mar arrebentando","como semente a germinar","corre corre a lua","como o mistério revelando"];
var COLS=["#6e1f33","#8a3a4f","#7a2a44"],FONT="'Sue Ellen Francisco'",FS=100,ASP=0.62,lastW=0;
var g=document.getElementById("letras-g");if(!g)return;
var cv=document.createElement("canvas").getContext("2d");cv.font=FS+"px "+FONT;
function quad(p0,p1,p2,n){var a=[];for(var i=0;i<=n;i++){var t=i/n,u=1-t;a.push([u*u*p0[0]+2*u*t*p1[0]+t*t*p2[0],u*u*p0[1]+2*u*t*p1[1]+t*t*p2[1]]);}return a;}
function arcl(p){var s=[0];for(var i=1;i<p.length;i++)s.push(s[i-1]+Math.hypot(p[i][0]-p[i-1][0],p[i][1]-p[i-1][1]));return s;}
function at(c,d){var s=c.s,p=c.p,lo=0,hi=s.length-1;if(d>=s[hi])d=s[hi];while(hi-lo>1){var m=(lo+hi)>>1;if(s[m]<d)lo=m;else hi=m;}
 var f=(d-s[lo])/((s[hi]-s[lo])||1);return [p[lo][0]+f*(p[hi][0]-p[lo][0]),p[lo][1]+f*(p[hi][1]-p[lo][1]),Math.atan2(p[hi][1]-p[lo][1],p[hi][0]-p[lo][0])];}
function ray(x,y,dx,dy,poly){var best=Infinity;for(var i=1;i<poly.length;i++){var ax=poly[i-1][0],ay=poly[i-1][1],sx=poly[i][0]-ax,sy=poly[i][1]-ay;
 var den=dx*sy-dy*sx;if(Math.abs(den)<1e-9)continue;var qx=ax-x,qy=ay-y,t=(qx*sy-qy*sx)/den,u=(qx*dy-qy*dx)/den;if(t>0&&u>=0&&u<=1&&t<best)best=t;}return best;}
function thick(c,prev,d,maxH){var q=at(c,d),nx=Math.sin(q[2]),ny=-Math.cos(q[2]);return Math.min(maxH,ray(q[0],q[1],nx,ny,prev.p));}
function layout(){
 var W=innerWidth,H=innerHeight;if(W===lastW)return;lastW=W;
 var mob=W<760,dR=mob?H/10:H/8,RISE=mob?1.25*H:0.95*H,A=mob?0.42:0.38;
 var cap=cv.measureText("H").actualBoundingBoxAscent||FS*0.7;
 var K=Math.ceil(H/dR)+3,curves=[];
 var yR=-0.5*dR;for(var k=0;k<=K;k++){var t=k/K;yR+=dR*(0.55+1.1*t);var yL=yR+RISE*Math.pow(t,1.15)+0.05*H;
  var p=quad([-0.15*W,yL],[A*W,yR+0.02*H*k/K],[1.12*W,yR],240);curves.push({p:p,s:arcl(p)});}
 var out=[],maxH=dR*2.6;
 for(var i=1;i<curves.length;i++){
  var c=curves[i],prev=curves[i-1],L=c.s[c.s.length-1],d=(i*53)%140,f=(i*5)%FR.length,col=COLS[i%3];
  while(d<L){
   var txt=FR[f%FR.length].toUpperCase()+" ";f+=3;
   for(var j=0;j<txt.length&&d<L;j++){
    var ch=txt[j],h0=thick(c,prev,d,maxH),sy=0.9*h0/cap,w=cv.measureText(ch).width*sy*ASP;
    var h=Math.min(h0,thick(c,prev,d+w/2,maxH),thick(c,prev,d+w,maxH));
    if(!isFinite(h)||h<6)h=6;sy=0.9*h/cap;var sx=sy*ASP;w=cv.measureText(ch).width*sx;
    if(ch!==" "){var q=at(c,d);
     if(q[0]>-h&&q[0]<W+h&&q[1]>-h&&q[1]<H+2*h)
      out.push('<text fill="'+col+'" transform="translate('+q[0].toFixed(1)+' '+q[1].toFixed(1)+') rotate('+(q[2]*57.2958).toFixed(1)+') scale('+(sx).toFixed(3)+' '+(sy).toFixed(3)+')">'+ch.replace("&","&amp;")+'</text>');}
    d+=w+0.03*h;}
  }}
 g.setAttribute("font-size",FS);g.innerHTML=out.join("");
}
var tm;addEventListener("resize",function(){clearTimeout(tm);tm=setTimeout(layout,150);});
(document.fonts&&document.fonts.load?document.fonts.load(FS+"px "+FONT):Promise.resolve()).then(function(){cv.font=FS+"px "+FONT;layout();},layout);
})();
