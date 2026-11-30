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
{"id":"mak","lon":39.83,"lat":21.42,"k":"c","en":"Makkah","ar":"مكة"},
{"id":"med","lon":39.61,"lat":24.47,"k":"c","en":"Madinah","ar":"المدينة"},
{"id":"dmm","lon":50.10,"lat":26.43,"k":"c","en":"Dammam","ar":"الدمام"},
{"id":"tuu","lon":36.57,"lat":28.38,"k":"c","en":"Tabuk","ar":"تبوك"},
{"id":"ahb","lon":42.51,"lat":18.22,"k":"c","en":"Abha","ar":"أبها"},
{"id":"giz","lon":42.55,"lat":16.89,"k":"c","en":"Jazan","ar":"جازان"},
{"id":"bur","lon":43.98,"lat":26.33,"k":"c","en":"Buraydah","ar":"بريدة"},
{"id":"hai","lon":41.69,"lat":27.52,"k":"c","en":"Hail","ar":"حائل"},
{"id":"eam","lon":44.13,"lat":17.49,"k":"c","en":"Najran","ar":"نجران"},
{"id":"hof","lon":49.59,"lat":25.38,"k":"c","en":"Al-Ahsa","ar":"الأحساء"},
{"id":"jub","lon":49.66,"lat":27.01,"k":"c","en":"Jubail","ar":"الجبيل"},
{"id":"neo","lon":35.15,"lat":28.05,"k":"g","en":"NEOM","ar":"نيوم"},
{"id":"rsg","lon":36.75,"lat":25.55,"k":"g","en":"Red Sea Global","ar":"البحر الأحمر"},
{"id":"ula","lon":37.92,"lat":26.61,"k":"g","en":"AlUla","ar":"العلا"},
{"id":"jdc","lon":39.11,"lat":21.55,"k":"g","en":"Jeddah Central","ar":"وسط جدة"},
{"id":"sdh","lon":42.36,"lat":18.27,"k":"g","en":"Soudah Peaks","ar":"قمم السودة"},
{"id":"dir","lon":46.57,"lat":24.74,"k":"g","en":"Diriyah","ar":"الدرعية"},
{"id":"qid","lon":46.30,"lat":24.58,"k":"g","en":"Qiddiya","ar":"القدية"},
{"id":"ksp","lon":46.74,"lat":24.72,"k":"g","en":"King Salman Park","ar":"حديقة الملك سلمان"},
{"id":"kia","lon":46.70,"lat":24.96,"k":"g","en":"King Salman Airport","ar":"مطار الملك سلمان الدولي"}];
var D2R=Math.PI/180,TAU=Math.PI*2,Q=location.search,STILL=/[?&]still=1/.test(Q);
var RM=matchMedia('(prefers-reduced-motion: reduce)').matches||STILL;
var AR=document.documentElement.lang==='ar',rtl=document.documentElement.dir==='rtl';
var SUN=[-.34,.36,.87];(function(){var l=Math.hypot(SUN[0],SUN[1],SUN[2]);SUN=SUN.map(function(v){return v/l})})();
var TILT=-23.5*D2R,ct=Math.cos(TILT),st=Math.sin(TILT),lon0=44.5*D2R;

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
'uniform vec3 uG;uniform float uLon,uTilt,uReady,uLod;uniform vec3 uSun;uniform sampler2D uDay,uAux,uDet;uniform float uDetOn;',
'#ifdef LOD','#define TX(s,u) texture2DLodEXT(s,u,uLod)','#else','#define TX(s,u) texture2D(s,u)','#endif',
'void main(){vec2 p=(gl_FragCoord.xy-uG.xy)/uG.z;float d2=dot(p,p);float d=sqrt(d2);vec3 col=vec3(0.);float a=0.;',
' if(d<1.){float z=sqrt(1.-d2);vec3 n=vec3(p,z);float ct=cos(uTilt),st=sin(uTilt);vec3 w=vec3(n.x,n.y*ct-n.z*st,n.y*st+n.z*ct);',
'  float lat=asin(clamp(w.y,-1.,1.));float lo=atan(w.x,w.z)+uLon;vec2 uv=vec2(lo/6.2831853+.5,.5-lat/3.1415927);',
'  vec3 day=TX(uDay,uv).rgb;vec2 du=vec2((fract(uv.x)-.5)*4.,(uv.y-.13888889)*2.);vec3 dd=texture2D(uDet,clamp(du,0.,1.)).rgb;float dm=smoothstep(0.,.03,min(min(du.x,1.-du.x),min(du.y,1.-du.y)))*uDetOn;day=mix(day,dd,dm);vec3 ax=TX(uAux,uv).rgb;float l=dot(n,uSun);float dl=smoothstep(-.18,.35,l);',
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
  ['uG','uLon','uTilt','uSun','uDay','uAux','uReady','uLod','uDet','uDetOn'].forEach(function(k){U[k]=gl.getUniformLocation(pr,k)});
  gl.uniform1i(U.uDay,0);gl.uniform1i(U.uAux,1);gl.uniform1i(U.uDet,2);gl.uniform1f(U.uDetOn,0);gl.enable(gl.BLEND);gl.blendFunc(gl.ONE,gl.ONE_MINUS_SRC_ALPHA);return true}catch(e){}}
 return false}
if(MODE==='gl'){try{if(!buildGL())MODE='cpu'}catch(e){MODE='cpu'}}
if(MODE==='cpu'){gl=null;var nc=document.createElement('canvas');nc.className='globe globe-cpu';nc.setAttribute('aria-hidden','true');cv.replaceWith(nc);cv=nc;cpu=cv.getContext('2d');if(!cpu){hero.classList.add('no-gl');ov.remove();return}}
hero.classList.add('has-gl');hero.dataset.mode=MODE;

/* ---------- layout ---------- */
var RB=0,CXB=0,CYB=0,W=0,H=0,HH=0,DPR=1,DPR0=0,CX=0,CY=0,R=0,phone=false;
function size(){var b=hero.getBoundingClientRect();W=Math.round(b.width);HH=Math.round(b.height);H=Math.round(cv.getBoundingClientRect().height)||HH;phone=W<=900;
 DPR=DPR0||Math.min(window.devicePixelRatio||1,2);
 if(STILL){R=Math.min(W,H)*.42;CX=W/2;CY=H/2}
 else if(phone){var c=hero.querySelector('.hero-copy').getBoundingClientRect(),gh=c.top-b.top;R=Math.min(W*1.6,720);CX=W/2+(rtl?1:-1)*W*.03;CY=gh*.54+6}
 else{R=Math.min(HH*.88,W*.52);CX=rtl?W*.3:W*.7;CY=HH*.55}
 glKey='';labC=null;RB=R;CXB=CX;CYB=CY;ov.width=Math.round(W*DPR);ov.height=Math.round(H*DPR);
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
var pinT0=-1,labC=null;
function pill(x,y,txt,fs,al,dot){var tw=cx.measureText(txt).width,pd=fs*.75,bw=tw+pd*2+(dot?fs*.9:0),bh=fs*2,bx=x-bw/2,by=y-bh/2;
 cx.save();cx.globalAlpha*=al;cx.shadowColor='rgba(0,0,0,.45)';cx.shadowBlur=14;cx.shadowOffsetY=4;
 var g=cx.createLinearGradient(0,by,0,by+bh);g.addColorStop(0,'rgba(30,48,70,.82)');g.addColorStop(1,'rgba(8,20,34,.86)');cx.fillStyle=g;
 cx.beginPath();if(cx.roundRect)cx.roundRect(bx,by,bw,bh,bh/2);else cx.rect(bx,by,bw,bh);cx.fill();cx.shadowColor='transparent';
 cx.strokeStyle='rgba(255,255,255,.16)';cx.lineWidth=1;cx.stroke();
 var hl=cx.createLinearGradient(0,by,0,by+bh*.5);hl.addColorStop(0,'rgba(255,255,255,.14)');hl.addColorStop(1,'rgba(255,255,255,0)');cx.fillStyle=hl;cx.beginPath();if(cx.roundRect)cx.roundRect(bx+1,by+1,bw-2,bh*.5,[bh/2,bh/2,0,0]);cx.fill();
 var tx=bx+pd;if(dot){var dx=AR?bx+bw-pd-fs*.25:bx+pd+fs*.25;cx.fillStyle='rgb('+dot+')';cx.beginPath();cx.arc(dx,y,fs*.26,0,TAU);cx.fill();if(!AR)tx+=fs*.9}
 cx.fillStyle='#fff';cx.textBaseline='middle';if(AR){cx.direction='rtl';cx.textAlign='right';cx.fillText(txt,bx+bw-pd-(dot?fs*.9:0),y+.5)}else{cx.direction='ltr';cx.textAlign='left';cx.fillText(txt,tx,y+.5)}
 cx.restore();return{x:bx,y:by,w:bw,h:bh}}
function pin(q,c,big,a,t,i){var PK=Math.max(.85,Math.min(1.25,R/620)),k=(big?1:.72)*PK,z=Math.max(.3,q.z),h=(big?17*PK:0)*a;
 /* ground ripple, squashed by the view angle */
 for(var r=0;r<2;r++){var pu=((t*.32+i*.29+r*.5)%1);cx.strokeStyle='rgba('+c+','+((1-pu)*.55*a).toFixed(3)+')';cx.lineWidth=1.2;cx.beginPath();cx.ellipse(q.x,q.y,(4+pu*20)*k,(4+pu*20)*k*z,0,0,TAU);cx.stroke()}
 var gl0=cx.createRadialGradient(q.x,q.y,0,q.x,q.y,10*k);gl0.addColorStop(0,'rgba('+c+','+(.75*a)+')');gl0.addColorStop(1,'rgba('+c+',0)');cx.fillStyle=gl0;cx.beginPath();cx.ellipse(q.x,q.y,10*k,10*k*z,0,0,TAU);cx.fill();
 if(big){var sg=cx.createLinearGradient(0,q.y-h,0,q.y);sg.addColorStop(0,'rgba(255,255,255,'+(.9*a)+')');sg.addColorStop(1,'rgba('+c+','+(.2*a)+')');cx.strokeStyle=sg;cx.lineWidth=1.6;cx.beginPath();cx.moveTo(q.x,q.y);cx.lineTo(q.x,q.y-h);cx.stroke()}
 var hy=q.y-h,rr=(big?5.2:3.4)*PK*(.6+.4*a);cx.save();var hg=cx.createRadialGradient(q.x,hy,0,q.x,hy,rr*2.6);hg.addColorStop(0,'rgba('+c+','+(.55*a)+')');hg.addColorStop(1,'rgba('+c+',0)');cx.fillStyle=hg;cx.beginPath();cx.arc(q.x,hy,rr*2.6,0,TAU);cx.fill();
 var bg=cx.createRadialGradient(q.x-rr*.38,hy-rr*.42,rr*.1,q.x,hy,rr);bg.addColorStop(0,'rgba(255,255,255,'+a+')');bg.addColorStop(.45,'rgba('+c+','+a+')');bg.addColorStop(1,'rgba('+c.split(',').map(function(v){return Math.round(v*.45)}).join(',')+','+a+')');
 cx.fillStyle=bg;cx.beginPath();cx.arc(q.x,hy,rr,0,TAU);cx.fill();cx.restore();return{x:q.x,y:hy}}
var GOLD='255,196,92',TEAL='94,234,212';
var LAB={desk:{neo:[-1,-1.15],rsg:[-1.25,.35],ula:[.15,-1.5],jdc:[-1.2,.9],sdh:[-1.3,.9],dmm:[1.1,-.9]},phone:{neo:[-.4,-1.4],rsg:[-1.1,.6],ula:[.55,-1.5],jdc:[-.6,1.4]}};
var RIY=['dir','qid','ksp','kia'];
function overlay(t){cx.setTransform(DPR,0,0,DPR,0,0);cx.clearRect(0,0,W,H);if(pinT0<0)return;var pt=t-pinT0;
 var P={};PINS.forEach(function(h){P[h.id]=h});
 /* cities first, giga-projects on top */
 var order=PINS.filter(function(h){return h.k==='c'}).concat(PINS.filter(function(h){return h.k==='g'})),tips={};
 order.forEach(function(h,i){var q=proj(h.lon,h.lat,.002);if(!q.v||q.z<.08)return;var a=Math.max(0,Math.min(1,(pt-.15-i*.06)/.5));a=1-Math.pow(1-a,3);if(a<=.01)return;
  tips[h.id]=pin(q,h.k==='g'?TEAL:GOLD,h.k==='g',a*Math.min(1,q.z*3),t,i)});
 if(labC&&labC.ok){cx.setTransform(1,0,0,1,0,0);cx.drawImage(labC,0,0);return}
 var la=Math.max(0,Math.min(1,(pt-1.5)/.8));
 if(la>=1&&pt>4.5){labC=document.createElement('canvas');labC.width=ov.width;labC.height=ov.height;var keep=cx;cx=labC.getContext('2d');cx.setTransform(DPR,0,0,DPR,0,0);labels(tips,P,1);cx=keep;labC.ok=true;cx.setTransform(1,0,0,1,0,0);cx.drawImage(labC,0,0);return}
 labels(tips,P,la)}
function keepOut(){var hb=hero.getBoundingClientRect(),K=[{x:0,y:0,w:W,h:70}];
 hero.querySelectorAll('.hero-copy>*,.legend-map').forEach(function(e){var r=e.getBoundingClientRect();if(r.width&&r.height)K.push({x:r.left-hb.left-14,y:r.top-hb.top-10,w:r.width+28,h:r.height+20})});return K}
function hit(a,L){for(var i=0;i<L.length;i++){var b=L[i];if(a.x<b.x+b.w&&a.x+a.w>b.x&&a.y<b.y+b.h&&a.y+a.h>b.y)return true}return a.x<4||a.y<4||a.x+a.w>W-4||a.y+a.h>H-4}
function labels(tips,P,la){
 var fs=phone?11.5:Math.round(Math.max(12,Math.min(14,R/42)));
 var L=phone?Math.max(30,R*.09):Math.max(34,R*.062),lab=phone?LAB.phone:LAB.desk,used=keepOut();
 /* Riyadh card first: try below, then the other sides, and keep it clear of the copy */
 var rq=tips.ruh;if(rq){var al=Math.max(0,Math.min(1,la*1.6-.5));if(al>.01){var list=phone?RIY.slice(0,3):RIY,lh=fs*1.75,pd=fs*.9,tw=0;
  cx.font='600 '+(fs+1)+'px "Readex",system-ui,sans-serif';var head=NAME.ruh;tw=cx.measureText(head).width;cx.font='400 '+fs+'px "Readex",system-ui,sans-serif';
  list.forEach(function(id){tw=Math.max(tw,cx.measureText(NAME[id]).width+fs*1.1)});
  var bw=tw+pd*2,bh=pd*1.6+lh*(list.length+1),C=[[-.2,1],[-.6,1],[-.85,1],[.1,1],[-1.05,-.4],[.12,-.4]],box=null;
  for(var c=0;c<C.length&&!box;c++){var bx=rq.x+C[c][0]*bw,by=C[c][1]>0?rq.y+L*.8:rq.y-L*.8-bh;if(C[c][1]<0){by=rq.y-bh*.5;bx=C[c][0]<0?rq.x-L*.8-bw:rq.x+L*.8}var r={x:bx,y:by,w:bw,h:bh};if(!hit(r,used))box=r}
  if(box){var bx=box.x,by=box.y;used.push({x:bx-6,y:by-6,w:bw+12,h:bh+12});
  cx.strokeStyle='rgba(255,255,255,'+(.4*al)+')';cx.lineWidth=1;cx.beginPath();cx.moveTo(rq.x,rq.y);cx.lineTo(Math.max(bx+10,Math.min(bx+bw-10,rq.x)),by>rq.y?by:Math.min(by+bh,Math.max(by,rq.y)));cx.stroke();
  cx.save();cx.globalAlpha=al;cx.shadowColor='rgba(0,0,0,.5)';cx.shadowBlur=24;cx.shadowOffsetY=8;
  var g=cx.createLinearGradient(0,by,0,by+bh);g.addColorStop(0,'rgba(28,46,68,.86)');g.addColorStop(1,'rgba(7,18,31,.9)');cx.fillStyle=g;cx.beginPath();if(cx.roundRect)cx.roundRect(bx,by,bw,bh,14);else cx.rect(bx,by,bw,bh);cx.fill();
  cx.shadowColor='transparent';cx.strokeStyle='rgba(255,255,255,.16)';cx.lineWidth=1;cx.stroke();
  var ax=AR?bx+bw-pd:bx+pd;cx.direction=AR?'rtl':'ltr';cx.textAlign=AR?'right':'left';cx.textBaseline='middle';
  cx.font='600 '+(fs+1)+'px "Readex",system-ui,sans-serif';cx.fillStyle='rgb('+GOLD+')';cx.fillText(head,ax,by+pd*.8+lh*.5);
  cx.font='400 '+fs+'px "Readex",system-ui,sans-serif';list.forEach(function(id,n){var yy=by+pd*.8+lh*(n+1.5),dx=AR?ax-fs*.3:ax+fs*.3;
   cx.fillStyle='rgb('+TEAL+')';cx.beginPath();cx.arc(dx,yy,fs*.24,0,TAU);cx.fill();cx.fillStyle='rgba(255,255,255,.92)';cx.fillText(NAME[id],AR?ax-fs*1.1:ax+fs*1.1,yy+.5)});
  cx.restore()}}}
 /* name tags: try the preferred spot, then further out, then mirrored; skip a tag rather than overlap */
 cx.font='500 '+fs+'px "Readex",system-ui,sans-serif';
 Object.keys(lab).forEach(function(id,n){var tp=tips[id];if(!tp)return;var al=Math.max(0,Math.min(1,la*1.6-n*.1));if(al<=.01)return;var o=lab[id],tw=cx.measureText(NAME[id]).width,bw=tw+fs*1.5+fs*.9,bh=fs*2,pos=null;
  var tries=[[o[0],o[1]],[o[0]*1.5,o[1]*1.5],[o[0],o[1]*2],[-o[0],o[1]],[o[0]*2,o[1]],[o[0],-o[1]]];
  for(var k=0;k<tries.length&&!pos;k++){var ex=tp.x+tries[k][0]*L,ey=tp.y+tries[k][1]*L,r={x:ex-bw/2,y:ey-bh/2,w:bw,h:bh};if(!hit(r,used))pos=[ex,ey,r]}
  if(!pos)return;used.push({x:pos[2].x-4,y:pos[2].y-4,w:bw+8,h:bh+8});
  cx.strokeStyle='rgba(255,255,255,'+(.35*al)+')';cx.lineWidth=1;cx.beginPath();cx.moveTo(tp.x,tp.y);cx.lineTo(pos[0],pos[1]);cx.stroke();
  pill(pos[0],pos[1],NAME[id],fs,al,P[id].k==='g'?TEAL:GOLD)})}

/* ---------- loop: the globe is still; it is drawn only when something changes, the pins animate on the 2D layer ---------- */
var fc=0,zoomed=false,t0=performance.now(),last=t0,ready=0,want=0,running=false,vis=true,detOn=0,detWant=0,glKey='',fN=0,fS=0,nextAt=0,i0=0;
function frame(now){running=false;if(!vis&&!STILL)return;
 if(MODE==='cpu'&&now<nextAt){loop();return}nextAt=now+(MODE==='cpu'?31:0);
 var raw=(now-last)/1000,dt=Math.min(.05,raw);last=now;var t=(now-t0)/1000;
 ready+=(want-ready)*Math.min(1,dt*2.6);if(Math.abs(want-ready)<.004)ready=want;
 detOn+=(detWant-detOn)*Math.min(1,dt*3);if(Math.abs(detWant-detOn)<.004)detOn=detWant;
 if(want>0&&pinT0<0)pinT0=t+.5;
 if(!zoomed&&ready>.2){zoomed=true;hero.classList.add('zoomed')}
 var ease=RM?1:1-Math.pow(1-ready,3),sc=.965+.035*ease;
 if(MODE==='gl'){var k=[CX,CY,R,ready,detOn,DPR].join(',');if(k!==glKey){glKey=k;
  gl.uniform3f(U.uG,CX*DPR,(H-CY)*DPR,R*sc*DPR);gl.uniform1f(U.uLon,lon0);gl.uniform1f(U.uTilt,Math.atan2(st,ct));gl.uniform3f(U.uSun,SUN[0],SUN[1],SUN[2]);
  gl.uniform1f(U.uReady,ready);gl.uniform1f(U.uDetOn,detOn);if(EXT)gl.uniform1f(U.uLod,Math.max(0,Math.log2(2048/TAU/(R*DPR))+.2));gl.clearColor(0,0,0,0);gl.clear(gl.COLOR_BUFFER_BIT);gl.drawArrays(gl.TRIANGLES,0,3)}}
 else cpuDraw(ready);
 var settled=ready===want&&detOn===detWant&&want>0;fc++;if(!settled||!(fc&1)){var R0=R;R=R*sc;cx.globalAlpha=ready;overlay(RM?(pinT0<0?0:pinT0+9):t);cx.globalAlpha=1;R=R0}
 if(!RM||ready!==want||detOn!==detWant)loop()}
function loop(){if(!running){running=true;requestAnimationFrame(frame)}}
size();if(document.fonts&&document.fonts.ready)document.fonts.ready.then(function(){size();loop()});
var got=0;function done(){if(++got===2){want=1;hero.classList.add('gl-ready');if(still)still.remove();if(MODE==='gl')setTimeout(det,150);loop()}}
function fail(){hero.classList.remove('has-gl');hero.classList.add('no-gl');cv.remove();ov.remove()}
function texGL(unit,src){var t=gl.createTexture();gl.activeTexture(gl.TEXTURE0+unit);gl.bindTexture(gl.TEXTURE_2D,t);
 gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,1,1,0,gl.RGBA,gl.UNSIGNED_BYTE,new Uint8Array([8,20,36,255]));
 var im=new Image();im.decoding='async';im.onerror=fail;im.onload=function(){gl.activeTexture(gl.TEXTURE0+unit);gl.bindTexture(gl.TEXTURE_2D,t);
  gl.texImage2D(gl.TEXTURE_2D,0,gl.RGB,gl.RGB,gl.UNSIGNED_BYTE,im);gl.generateMipmap(gl.TEXTURE_2D);
  gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR_MIPMAP_LINEAR);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MAG_FILTER,gl.LINEAR);
  gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_S,gl.REPEAT);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE);done()};im.src=src}
function texCPU(src,set){var im=new Image();im.decoding='async';im.onerror=fail;im.onload=function(){try{var c=document.createElement('canvas');c.width=TW;c.height=TH;var x=c.getContext('2d');x.drawImage(im,0,0,TW,TH);set(x.getImageData(0,0,TW,TH).data);done()}catch(e){fail()}};im.src=src}
function det(){var t=gl.createTexture(),im=new Image();im.decoding='async';im.onload=function(){gl.activeTexture(gl.TEXTURE2);gl.bindTexture(gl.TEXTURE_2D,t);gl.texImage2D(gl.TEXTURE_2D,0,gl.RGB,gl.RGB,gl.UNSIGNED_BYTE,im);gl.generateMipmap(gl.TEXTURE_2D);
  gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR_MIPMAP_LINEAR);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MAG_FILTER,gl.LINEAR);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE);
  var af=gl.getExtension('EXT_texture_filter_anisotropic');if(af)gl.texParameterf(gl.TEXTURE_2D,af.TEXTURE_MAX_ANISOTROPY_EXT,4);detWant=1;loop()};im.src=IMG+'earth-arabia.webp'}
function go(){if(MODE==='gl'){texGL(0,IMG+'earth-day.jpg');texGL(1,IMG+'earth-aux.jpg');gl.activeTexture(gl.TEXTURE2);gl.bindTexture(gl.TEXTURE_2D,gl.createTexture());gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,1,1,0,gl.RGBA,gl.UNSIGNED_BYTE,new Uint8Array([0,0,0,255]))}else{texCPU(IMG+'earth-day.jpg',function(d){DAY=d});texCPU(IMG+'earth-aux.jpg',function(d){AUX=d})}}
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
