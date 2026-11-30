(function(){
"use strict";
var SCRIPT_SRC=document.currentScript&&document.currentScript.src;
var RM=matchMedia('(prefers-reduced-motion: reduce)').matches;
var rtl=document.documentElement.dir==='rtl';
var AR=document.documentElement.lang==='ar';

/* header */
var top=document.querySelector('.top'),hero=document.querySelector('.hero');
var darks=document.querySelectorAll('.freight .f-pin');function hdr(){var y=window.scrollY,dk=false;darks.forEach(function(d){var r=d.getBoundingClientRect();if(r.top<=32&&r.bottom>32)dk=true});top.classList.toggle('solid',y>10&&!dk);top.classList.toggle('glass',y>10&&dk)}
addEventListener('scroll',hdr,{passive:true});hdr();

/* reveal */
var rv=document.querySelectorAll('.rv');
if(!('IntersectionObserver' in window)||RM){rv.forEach(function(e){e.classList.add('in')})}
else{var io=new IntersectionObserver(function(es){es.forEach(function(x){if(x.isIntersecting){x.target.classList.add('in');io.unobserve(x.target)}})},{rootMargin:'0px 0px -10% 0px'});rv.forEach(function(e){io.observe(e)})}

/* page-wide night sky: two static layers, the second twinkles with CSS opacity (GPU only, no per-frame JS) */
(function(){var c=document.getElementById('sky');if(!c)return;var c2=document.createElement('canvas');c2.className='sky sky2';c2.setAttribute('aria-hidden','true');c.after(c2);
function d(){var w=innerWidth,h=Math.max(innerHeight,screen.height||0),r=Math.min(devicePixelRatio||1,2),seed=7;function rnd(){seed=(seed*16807)%2147483647;return seed/2147483647}
[c,c2].forEach(function(cv,L){var x=cv.getContext('2d');cv.width=w*r;cv.height=h*r;x.setTransform(r,0,0,r,0,0);x.clearRect(0,0,w,h);
 var n=Math.round(w*h/(L?9000:2600));for(var i=0;i<n;i++){var a=rnd()*w,b=rnd()*h,s=rnd();var big=L?s>.55:s>.985;
  x.globalAlpha=L?.55+s*.45:.22+s*.6;x.fillStyle=s>.9?'#ffe3a8':(s<.12?'#bcd6ff':'#fff');x.beginPath();x.arc(a,b,big?1.5:(L?1.1:.45+s*.75),0,6.283);x.fill();
  if(big){var g=x.createRadialGradient(a,b,0,a,b,6);g.addColorStop(0,'rgba(255,255,255,.35)');g.addColorStop(1,'rgba(255,255,255,0)');x.globalAlpha=1;x.fillStyle=g;x.beginPath();x.arc(a,b,6,0,6.283);x.fill()}}})}
d();var t,lw=innerWidth;addEventListener('resize',function(){if(innerWidth===lw)return;lw=innerWidth;clearTimeout(t);t=setTimeout(d,150)})})();

/* ---------- satellite globe v7: WebGL Earth, CPU canvas fallback, 2D route layer ---------- */
(function(){
var cv=document.getElementById('globe');if(!cv)return;
var IMG=(SCRIPT_SRC||'').replace(/site-[a-z]+\.js.*$/,'img/');
var hero=cv.parentNode,still=hero.querySelector('.globe-still');
var PINS=[
{"id":"ruh","lon":46.72,"lat":24.71,"k":"c","en":"Riyadh","ar":"الرياض"},
{"id":"jed","lon":39.17,"lat":21.49,"k":"c","en":"Jeddah","ar":"جدة"},
{"id":"dmm","lon":50.10,"lat":26.43,"k":"c","en":"Dammam","ar":"الدمام"},
{"id":"mak","lon":39.83,"lat":21.42,"k":"c","en":"Makkah","ar":"مكة"},
{"id":"med","lon":39.61,"lat":24.47,"k":"c","en":"Madinah","ar":"المدينة"},
{"id":"tuu","lon":36.57,"lat":28.38,"k":"c","en":"Tabuk","ar":"تبوك"},
{"id":"ahb","lon":42.51,"lat":18.22,"k":"c","en":"Abha","ar":"أبها"},
{"id":"giz","lon":42.55,"lat":16.89,"k":"c","en":"Jazan","ar":"جازان"},
{"id":"bur","lon":43.98,"lat":26.33,"k":"c","en":"Buraydah","ar":"بريدة"},
{"id":"hai","lon":41.69,"lat":27.52,"k":"c","en":"Hail","ar":"حائل"},
{"id":"jub","lon":49.66,"lat":27.01,"k":"c","en":"Jubail","ar":"الجبيل"},
{"id":"ynb","lon":38.06,"lat":24.09,"k":"c","en":"Yanbu","ar":"ينبع"},
{"id":"eam","lon":44.13,"lat":17.49,"k":"c","en":"Najran","ar":"نجران"},
{"id":"hof","lon":49.59,"lat":25.38,"k":"c","en":"Al-Ahsa","ar":"الأحساء"},
{"id":"skk","lon":40.21,"lat":29.97,"k":"c","en":"Sakaka","ar":"سكاكا"},
{"id":"neo","lon":35.30,"lat":27.95,"k":"g","en":"NEOM","ar":"نيوم"},
{"id":"rsp","lon":37.10,"lat":25.30,"k":"g","en":"Red Sea","ar":"البحر الأحمر"},
{"id":"ula","lon":37.92,"lat":26.61,"k":"g","en":"AlUla","ar":"العلا"},
{"id":"qid","lon":46.25,"lat":24.55,"k":"g","en":"Qiddiya","ar":"القدية"}];
var D2R=Math.PI/180,TAU=Math.PI*2,Q=location.search,STILL=/[?&]still=1/.test(Q);
var RM=matchMedia('(prefers-reduced-motion: reduce)').matches||STILL;
var AR=document.documentElement.lang==='ar',rtl=document.documentElement.dir==='rtl';
var SUN=[-.5,.42,.76];(function(){var l=Math.hypot(SUN[0],SUN[1],SUN[2]);SUN=SUN.map(function(v){return v/l})})();
var TILT=-17*D2R,ct=Math.cos(TILT),st=Math.sin(TILT),lon0=60*D2R;

/* ---------- pick a renderer: GPU first, then a CPU canvas sphere, then the still image ---------- */
var MODE='',gl=null,cpu=null;
function tryGL(){var o={alpha:true,premultipliedAlpha:true,antialias:false};var g=null;
 try{g=cv.getContext('webgl',o)||cv.getContext('experimental-webgl',o)}catch(e){}
 if(!g)return null;
 if(!/[?&]gl=force/.test(Q)){var d=g.getExtension('WEBGL_debug_renderer_info'),r=d?String(g.getParameter(d.UNMASKED_RENDERER_WEBGL)):'';
  if(/swiftshader|llvmpipe|softpipe|software|basic render/i.test(r)){hero.dataset.renderer='soft';return 'soft'}}
 return g}
if(/[?&]gl=cpu/.test(Q))MODE='cpu';else{var g0=tryGL();if(g0&&g0!=='soft'){gl=g0;MODE='gl'}else MODE='cpu'}

/* overlay canvas for routes, dots and labels (both modes) */
var ov=document.createElement('canvas');ov.className='globe-ov';ov.setAttribute('aria-hidden','true');cv.after(ov);
var cx=ov.getContext('2d');if(!cx){hero.classList.add('no-gl');return}

/* ---------- WebGL setup ---------- */
var U={},EXT=null;
var FS_BODY=[
'uniform vec3 uG;uniform float uLon,uTilt,uReady,uLod;uniform vec3 uSun;uniform sampler2D uDay,uAux;',
'#ifdef LOD','#define TX(s,u) texture2DLodEXT(s,u,uLod)','#else','#define TX(s,u) texture2D(s,u)','#endif',
'void main(){vec2 p=(gl_FragCoord.xy-uG.xy)/uG.z;float d2=dot(p,p);float d=sqrt(d2);vec3 col=vec3(0.);float a=0.;',
' if(d<1.){float z=sqrt(1.-d2);vec3 n=vec3(p,z);float ct=cos(uTilt),st=sin(uTilt);vec3 w=vec3(n.x,n.y*ct-n.z*st,n.y*st+n.z*ct);',
'  float lat=asin(clamp(w.y,-1.,1.));float lo=atan(w.x,w.z)+uLon;vec2 uv=vec2(lo/6.2831853+.5,.5-lat/3.1415927);',
'  vec3 day=TX(uDay,uv).rgb;vec3 ax=TX(uAux,uv).rgb;float l=dot(n,uSun);float dl=smoothstep(-.18,.35,l);',
'  vec3 c=day*(.04+1.15*dl);float night=1.-smoothstep(-.22,.12,l);c+=vec3(1.,.72,.38)*pow(ax.r,1.6)*night*1.7;',
'  vec3 h=normalize(uSun+vec3(0.,0.,1.));c+=vec3(1.,.93,.8)*pow(max(dot(n,h),0.),90.)*ax.g*dl*.28;',
'  float fr=pow(1.-z,3.2);c=mix(c,vec3(.33,.6,1.)*(.12+.6*dl),fr*.6);',
'  float e=smoothstep(1.,.992,d)*uReady;col=c*e;a=e;}',
' float fe=max(0.,1.-max(d-1.,0.)/.11);float g=exp(-max(d-1.,0.)*9.)*smoothstep(.97,1.,d)*fe*fe;vec2 sd=normalize(p+1e-5);float sun=.45+.55*max(dot(vec3(sd,0.),uSun),0.);',
' vec3 atm=vec3(.3,.56,1.)*g*sun*.55*uReady;col+=atm;a=max(a,max(max(atm.r,atm.g),atm.b));gl_FragColor=vec4(col,clamp(a,0.,1.));}'].join('\n');
function buildGL(){
 function sh(t,s){var o=gl.createShader(t);gl.shaderSource(o,s);gl.compileShader(o);if(!gl.getShaderParameter(o,gl.COMPILE_STATUS))throw new Error(gl.getShaderInfoLog(o)||'compile');return o}
 EXT=gl.getExtension('EXT_shader_texture_lod');
 var heads=[];if(EXT)heads.push('#extension GL_EXT_shader_texture_lod : enable\n#define LOD 1\nprecision highp float;');
 heads.push('precision highp float;','precision mediump float;');
 var vs=sh(gl.VERTEX_SHADER,'attribute vec2 a;void main(){gl_Position=vec4(a,0.,1.);}');
 for(var i=0;i<heads.length;i++){try{var pr=gl.createProgram();gl.attachShader(pr,vs);gl.attachShader(pr,sh(gl.FRAGMENT_SHADER,heads[i]+'\n'+FS_BODY));gl.linkProgram(pr);
  if(!gl.getProgramParameter(pr,gl.LINK_STATUS))throw new Error('link');if(heads[i].indexOf('LOD')<0)EXT=null;
  gl.useProgram(pr);var bf=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,bf);gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),gl.STATIC_DRAW);
  var aL=gl.getAttribLocation(pr,'a');gl.enableVertexAttribArray(aL);gl.vertexAttribPointer(aL,2,gl.FLOAT,false,0,0);
  ['uG','uLon','uTilt','uSun','uDay','uAux','uReady','uLod'].forEach(function(k){U[k]=gl.getUniformLocation(pr,k)});
  gl.uniform1i(U.uDay,0);gl.uniform1i(U.uAux,1);gl.enable(gl.BLEND);gl.blendFunc(gl.ONE,gl.ONE_MINUS_SRC_ALPHA);return true}catch(e){}}
 return false}
if(MODE==='gl'){try{if(!buildGL())MODE='cpu'}catch(e){MODE='cpu'}}
if(MODE==='cpu'){gl=null;var nc=document.createElement('canvas');nc.className='globe globe-cpu';nc.setAttribute('aria-hidden','true');cv.replaceWith(nc);cv=nc;cpu=cv.getContext('2d');if(!cpu){hero.classList.add('no-gl');ov.remove();return}}
hero.classList.add('has-gl');hero.dataset.mode=MODE;

/* ---------- layout ---------- */
var RB=0,CXB=0,CYB=0,W=0,H=0,DPR=1,DPR0=0,CX=0,CY=0,R=0,phone=false;
function size(){var b=hero.getBoundingClientRect();W=Math.round(b.width);H=Math.round(b.height);phone=W<=900;
 DPR=DPR0||Math.min(window.devicePixelRatio||1,phone?1.6:1.75);
 if(STILL){R=Math.min(W,H)*.42;CX=W/2;CY=H/2}
 else if(phone){var c=hero.querySelector('.hero-copy').getBoundingClientRect();R=Math.min(W*.43,330);CX=W/2;CY=c.bottom-b.top+34+R*1.06}
 else{R=Math.min(H*.41,W*.245);CX=rtl?W*.265:W*.735;CY=H*.53}
 RB=R;CXB=CX;CYB=CY;ov.width=Math.round(W*DPR);ov.height=Math.round(H*DPR);
 if(MODE==='gl'){cv.width=ov.width;cv.height=ov.height;gl.viewport(0,0,cv.width,cv.height)}
 else cpuLayout()}

/* ---------- CPU sphere: lookup tables built once per size, one pass over the pixels per frame ---------- */
var TW=1024,TH=512,DAY=null,AUX=null,cS=0,cImg=null,cIdx,cRow,cLon,cK,cN,cF,cE,cSp;
var cJob=0,cBuilt=false;
function cpuLayout(){var M=1.12,css=Math.round(R*2*M);cS=Math.min(Math.round(css*Math.min(DPR,1.5)),phone?440:560);
 cv.width=cS;cv.height=cS;cv.style.width=css+'px';cv.style.height=css+'px';cv.style.left='0';cv.style.top='0';cv.style.transform='translate('+(CX-css/2)+'px,'+(CY-css/2)+'px)';
 cImg=cpu.createImageData(cS,cS);var D=cImg.data,N=cS*cS,c=0,job=++cJob;cBuilt=false;
 cIdx=new Int32Array(N);cRow=new Int32Array(N);cLon=new Float32Array(N);cK=new Float32Array(N);cN=new Float32Array(N);cF=new Float32Array(N);cE=new Float32Array(N);cSp=new Float32Array(N);
 var hx=SUN[0],hy=SUN[1],hz=SUN[2]+1,hl=Math.hypot(hx,hy,hz);hx/=hl;hy/=hl;hz/=hl;var j=0;
 /* built in small slices so the page never freezes */
 (function slice(){if(job!==cJob)return;var end=Math.min(cS,j+28);for(;j<end;j++)for(var i=0;i<cS;i++){var px=((i+.5)/cS*2-1)*M,py=-((j+.5)/cS*2-1)*M,d2=px*px+py*py,d=Math.sqrt(d2),o=(j*cS+i)*4;
  if(d<1){var z=Math.sqrt(1-d2),wy=py*ct-z*st,wz=py*st+z*ct,lat=Math.asin(Math.max(-1,Math.min(1,wy)));
   var l=px*SUN[0]+py*SUN[1]+z*SUN[2],dl=Math.max(0,Math.min(1,(l+.18)/.53));dl=dl*dl*(3-2*dl);var ni=1-Math.max(0,Math.min(1,(l+.22)/.34));ni=ni*ni*(3-2*ni);
   cIdx[c]=o;cRow[c]=Math.min(TH-1,Math.max(0,Math.floor((.5-lat/Math.PI)*TH)));cLon[c]=Math.atan2(px,wz);cK[c]=.04+1.15*dl;cN[c]=ni*1.7;cF[c]=Math.pow(1-z,3.2)*.6;
   cE[c]=Math.max(0,Math.min(1,(1-d)/.012));cSp[c]=Math.pow(Math.max(0,px*hx+py*hy+z*hz),90)*dl*.28*255;c++}
  else{var fe=Math.max(0,1-(d-1)/(M-1.01)),g=Math.exp(-(d-1)*9)*fe*fe,s=.45+.55*Math.max(0,(px*SUN[0]+py*SUN[1])/d),a=g*s*.55;D[o]=77;D[o+1]=143;D[o+2]=255;D[o+3]=Math.min(255,a*255)}}
  if(j<cS)setTimeout(slice,0);else{cCount=c;cBuilt=true;loop()}})()}
var cCount=0;
function cpuDraw(alpha){if(!DAY||!AUX||!cBuilt)return;var D=cImg.data,n=cCount,s=TW/TAU,off=(lon0/TAU+.5)*TW;
 for(var q=0;q<n;q++){var u=(cLon[q]*s+off)%TW;if(u<0)u+=TW;var t=(cRow[q]*TW+(u|0))*4,o=cIdx[q],k=cK[q],nt=cN[q]*Math.pow(AUX[t]/255,1.6)*255,f=cF[q],sp=cSp[q]*AUX[t+1]/255;
  var r=DAY[t]*k+nt+sp,g=DAY[t+1]*k+nt*.72+sp*.93,b=DAY[t+2]*k+nt*.38+sp*.8;
  r+=(84-r)*f;g+=(153-g)*f;b+=(255-b)*f;D[o]=r;D[o+1]=g;D[o+2]=b;D[o+3]=255*cE[q]}
 cpu.putImageData(cImg,0,0);cv.style.opacity=alpha}

/* ---------- projection identical to the shader ---------- */
function proj(lon,lat,alt){var lv=lon*D2R-lon0,la=lat*D2R,r=1+(alt||0);
 var wx=Math.cos(la)*Math.sin(lv),wy=Math.sin(la),wz=Math.cos(la)*Math.cos(lv),y=wy*ct+wz*st,z=-wy*st+wz*ct;
 return{x:CX+wx*r*R,y:CY-y*r*R,z:z,v:z>0||(wx*wx+y*y)*r*r>1}}
function slerp(a,b,n){var A=[a[0]*D2R,a[1]*D2R],B=[b[0]*D2R,b[1]*D2R];
 var p=[Math.cos(A[1])*Math.cos(A[0]),Math.cos(A[1])*Math.sin(A[0]),Math.sin(A[1])],q=[Math.cos(B[1])*Math.cos(B[0]),Math.cos(B[1])*Math.sin(B[0]),Math.sin(B[1])];
 var om=Math.acos(Math.max(-1,Math.min(1,p[0]*q[0]+p[1]*q[1]+p[2]*q[2]))),o=[];
 for(var i=0;i<=n;i++){var t=i/n,s1=om<1e-6?1-t:Math.sin((1-t)*om)/Math.sin(om),s2=om<1e-6?t:Math.sin(t*om)/Math.sin(om);
  var x=s1*p[0]+s2*q[0],y=s1*p[1]+s2*q[1],z=s1*p[2]+s2*q[2];o.push([Math.atan2(y,x)/D2R,Math.atan2(z,Math.hypot(x,y))/D2R])}return o}
var NAME={};PINS.forEach(function(h){NAME[h.id]=AR?h.ar:h.en});
function lerpP(P,f){var i=Math.floor(f),t=f-i,a=P[i],b=P[Math.min(P.length-1,i+1)];return{x:a.x+(b.x-a.x)*t,y:a.y+(b.y-a.y)*t,v:a.v&&b.v}}
var pinA=0;
function overlay(t){cx.setTransform(DPR,0,0,DPR,0,0);cx.clearRect(0,0,W,H);if(pinA<=.01)return;var k=Math.max(.8,R/300);
 PINS.forEach(function(h,i){var q=proj(h.lon,h.lat,.004);if(!q.v||q.z<.05)return;var a=Math.max(0,Math.min(1,pinA*1.6-i*.04))*Math.min(1,q.z*4);if(a<=.01)return;
  var c=h.k==='g'?'110,231,210':'255,201,100',pu=(t*.42+i*.377)%1;
  cx.strokeStyle='rgba('+c+','+((1-pu)*.8*a).toFixed(3)+')';cx.lineWidth=1.3*k;cx.beginPath();cx.arc(q.x,q.y,(3+pu*15)*k,0,TAU);cx.stroke();
  var g=cx.createRadialGradient(q.x,q.y,0,q.x,q.y,7*k);g.addColorStop(0,'rgba(255,255,255,'+(.95*a)+')');g.addColorStop(.35,'rgba('+c+','+(.7*a)+')');g.addColorStop(1,'rgba('+c+',0)');
  cx.fillStyle=g;cx.beginPath();cx.arc(q.x,q.y,7*k,0,TAU);cx.fill()});
 var off=phone?{ruh:[.5,-1.2],jed:[-1.1,.6],neo:[-1,-.9],dmm:[1,.6]}:{ruh:[-.2,1.3],jed:[-1.2,.6],dmm:[1.2,-.9],neo:[-1,-.9],ula:[.3,-1.3],ahb:[.9,.9]},fs=Math.round(Math.max(11,Math.min(14,R/30)));
 cx.font='500 '+fs+'px "Readex",system-ui,sans-serif';cx.textBaseline='middle';
 Object.keys(off).forEach(function(id,n){var h=null;PINS.forEach(function(p){if(p.id===id)h=p});if(!h)return;var q=proj(h.lon,h.lat,.004);if(!q.v||q.z<.25)return;
  var al=Math.min(1,(q.z-.25)*3)*Math.max(0,Math.min(1,pinA*2-1-n*.08));
  var o=off[id],L=Math.max(22,R*.07),ex=q.x+o[0]*L,ey=q.y+o[1]*L,tw=cx.measureText(NAME[id]).width,left=o[0]<0;
  var bx=left?ex-tw-14:ex,by=ey-fs*.85,bw=tw+14,bh=fs*1.7,m=Math.min(bx-6,W-6-(bx+bw));if(m<0)al*=Math.max(0,1+m/24);if(al<=.02)return;
  cx.strokeStyle='rgba(255,214,130,'+(.55*al)+')';cx.lineWidth=1;cx.beginPath();cx.moveTo(q.x,q.y);cx.lineTo(ex,ey);cx.stroke();
  cx.fillStyle='rgba(6,18,31,'+(.66*al)+')';cx.beginPath();if(cx.roundRect)cx.roundRect(bx,by,bw,bh,bh/2);else cx.rect(bx,by,bw,bh);cx.fill();
  cx.fillStyle='rgba(255,255,255,'+al+')';if(AR){cx.direction='rtl';cx.textAlign='right';cx.fillText(NAME[id],bx+bw-7,ey+.5)}else{cx.direction='ltr';cx.textAlign='left';cx.fillText(NAME[id],bx+7,ey+.5)}})}

/* ---------- loop ---------- */
var zoomed=false,KSA=44*D2R,TILT2=-23*D2R,ZD=2.4,ZP=1.55,tz=-1,zS=null,zT=0,zE=0;var t0=performance.now(),last=t0,ready=0,want=0,running=false,vis=true,fN=0,fS=0,nextAt=0;
function frame(now){running=false;if(!vis&&!STILL)return;
 if(MODE==='cpu'&&now<nextAt){loop();return}nextAt=now+(MODE==='cpu'?31:0);
 var raw=(now-last)/1000,dt=Math.min(.05,raw);last=now;var t=(now-t0)/1000;
 if(!RM&&raw<.5){fN++;fS+=raw;if(fN===90){if(fS/fN>(MODE==='cpu'?1/24:1/38)&&DPR>1){DPR0=Math.max(1,DPR*.72);size()}fN=0;fS=0}}
 if(ready>.5&&tz<0)tz=now;var tr=tz<0?0:(now-tz)/1000;
 if(RM){zE=1}else if(tr<2.2){lon0-=dt*7*D2R}else{if(zS===null){zS=lon0;var d=((zS-KSA)%TAU+TAU)%TAU;if(d<.6)d+=TAU;zT=zS-d}zE=Math.min(1,(tr-2.2)/3.6)}
 var e=zE<.5?4*zE*zE*zE:1-Math.pow(-2*zE+2,3)/2;if(zS!==null)lon0=zS+(zT-zS)*e;else if(RM)lon0=KSA;
 if(MODE==='gl'){var tl=TILT+(TILT2-TILT)*e;ct=Math.cos(tl);st=Math.sin(tl);var Z=1+((phone?ZP:ZD)-1)*e;R=phone?RB*(1+(Z-1)*.45):RB*Z;
  CX=phone?CXB:CXB+(rtl?-1:1)*(Z-1)*RB*.12;CY=phone?CYB+(Z-1)*RB*.3:CYB+(Z-1)*RB*.1}
 if(!zoomed&&e>.25){zoomed=true;hero.classList.add('zoomed')}
 pinA=Math.min(1,Math.max(pinA,RM?1:(e-.55)/.45));
 ready+=(want-ready)*Math.min(1,dt*3);if(Math.abs(want-ready)<.005)ready=want;
 if(MODE==='gl'){gl.uniform3f(U.uG,CX*DPR,(H-CY)*DPR,R*DPR);gl.uniform1f(U.uLon,lon0);gl.uniform1f(U.uTilt,Math.atan2(st,ct));gl.uniform3f(U.uSun,SUN[0],SUN[1],SUN[2]);
  gl.uniform1f(U.uReady,ready);if(EXT)gl.uniform1f(U.uLod,Math.max(0,Math.log2(2048/TAU/(R*DPR))+.35));gl.clearColor(0,0,0,0);gl.clear(gl.COLOR_BUFFER_BIT);gl.drawArrays(gl.TRIANGLES,0,3)}
 else cpuDraw(ready);
 cx.globalAlpha=ready;overlay(RM?6:t);cx.globalAlpha=1;
 if(!RM||ready!==want)loop()}
function loop(){if(!running){running=true;requestAnimationFrame(frame)}}
size();if(document.fonts&&document.fonts.ready)document.fonts.ready.then(function(){size();loop()});
var got=0;function done(){if(++got===2){want=1;hero.classList.add('gl-ready');if(still)still.remove();loop()}}
function fail(){hero.classList.remove('has-gl');hero.classList.add('no-gl');cv.remove();ov.remove()}
function texGL(unit,src){var t=gl.createTexture();gl.activeTexture(gl.TEXTURE0+unit);gl.bindTexture(gl.TEXTURE_2D,t);
 gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,1,1,0,gl.RGBA,gl.UNSIGNED_BYTE,new Uint8Array([8,20,36,255]));
 var im=new Image();im.decoding='async';im.onerror=fail;im.onload=function(){gl.activeTexture(gl.TEXTURE0+unit);gl.bindTexture(gl.TEXTURE_2D,t);
  gl.texImage2D(gl.TEXTURE_2D,0,gl.RGB,gl.RGB,gl.UNSIGNED_BYTE,im);gl.generateMipmap(gl.TEXTURE_2D);
  gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR_MIPMAP_LINEAR);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MAG_FILTER,gl.LINEAR);
  gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_S,gl.REPEAT);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE);done()};im.src=src}
function texCPU(src,set){var im=new Image();im.decoding='async';im.onerror=fail;im.onload=function(){try{var c=document.createElement('canvas');c.width=TW;c.height=TH;var x=c.getContext('2d');x.drawImage(im,0,0,TW,TH);set(x.getImageData(0,0,TW,TH).data);done()}catch(e){fail()}};im.src=src}
function go(){if(MODE==='gl'){texGL(0,IMG+'earth-day.jpg');texGL(1,IMG+'earth-aux.jpg')}else{texCPU(IMG+'earth-day.jpg',function(d){DAY=d});texCPU(IMG+'earth-aux.jpg',function(d){AUX=d})}}
if(document.readyState==='complete')setTimeout(go,60);else addEventListener('load',function(){setTimeout(go,60)});
if(gl)cv.addEventListener('webglcontextlost',function(e){e.preventDefault();fail()});
var rt,lw=innerWidth;addEventListener('resize',function(){if(phone&&innerWidth===lw)return;lw=innerWidth;clearTimeout(rt);rt=setTimeout(function(){size();loop()},150)});
if('IntersectionObserver' in window)new IntersectionObserver(function(e){vis=e[0].isIntersecting;if(vis){last=performance.now();loop()}}).observe(hero);
document.addEventListener('visibilitychange',function(){if(!document.hidden){last=performance.now();loop()}});
})();

/* ---------- pinned journey + freight ---------- */
var J=document.querySelector('.journey'),F=document.querySelector('.freight');
var steps=J?J.querySelectorAll('.j-steps li'):[],scenes=J?J.querySelectorAll('.scene'):[];
var fst=F?F.querySelectorAll('.f-stats span'):[];
function prog(el){var r=el.getBoundingClientRect(),h=el.offsetHeight-innerHeight;return Math.max(0,Math.min(1,-r.top/(h||1)))}
var last=-1;
function setStep(i){if(i===last)return;last=i;steps.forEach(function(s,k){s.classList.toggle('on',k===i)});scenes.forEach(function(s,k){s.classList.toggle('on',k===i)})}
var wide=matchMedia('(min-width:901px)');
function onScroll(){
 if(J){if(wide.matches&&!RM){var p=prog(J);J.style.setProperty('--jp',p.toFixed(3));setStep(Math.min(2,Math.floor(p*3.0001)))}}
 if(F&&!RM){var q=prog(F);F.style.setProperty('--fp',q.toFixed(3));fst.forEach(function(s,k){s.classList.toggle('on',q>=k/fst.length)})}
}
addEventListener('scroll',onScroll,{passive:true});addEventListener('resize',onScroll);
if(J&&(!wide.matches||RM)){setStep(0);var cyc=0,timer=null;steps.forEach(function(s,k){s.style.cursor='pointer';s.addEventListener('click',function(){cyc=k;setStep(k)})});
 if(!RM&&'IntersectionObserver' in window){new IntersectionObserver(function(es){if(es[0].isIntersecting){if(!timer)timer=setInterval(function(){cyc=(last+1)%3;setStep(cyc)},5200)}else{clearInterval(timer);timer=null}}).observe(J.querySelector('.device'))}}
if(F&&RM){F.style.setProperty('--fp','.55');fst.forEach(function(s){s.classList.add('on')})}
onScroll();
})();
/* sample request: build a ready email (static site, no backend) */
(function(){var f=document.getElementById('req');if(!f)return;var T;try{T=JSON.parse(f.getAttribute('data-t'))}catch(e){return}
f.addEventListener('submit',function(e){e.preventDefault();if(f.reportValidity&&!f.reportValidity())return;var b='';
 Object.keys(T.l).forEach(function(k){var el=f.elements[k];b+=T.l[k]+': '+(el?el.value.trim():'')+'\n'});
 location.href='mailto:yousif@araqa.co?subject='+encodeURIComponent(T.s+' '+f.elements.tender.value.trim())+'&body='+encodeURIComponent(b)})})();
