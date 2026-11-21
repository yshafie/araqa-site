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
var HUBS=[{"id":"sha","lon":121.47,"lat":31.23,"t":"o","c":"AS","en":"Shanghai","ar":"شنغهاي","l":0},{"id":"szx","lon":114.06,"lat":22.54,"t":"o","c":"AS","en":"Shenzhen","ar":"شنجن","l":0},{"id":"ngb","lon":121.55,"lat":29.87,"t":"o","c":"AS","en":"Ningbo","ar":"نينغبو","l":0},{"id":"pus","lon":129.04,"lat":35.1,"t":"o","c":"AS","en":"Busan","ar":"بوسان","l":0},{"id":"tyo","lon":139.69,"lat":35.68,"t":"o","c":"AS","en":"Tokyo","ar":"طوكيو","l":0},{"id":"sin","lon":103.82,"lat":1.35,"t":"o","c":"AS","en":"Singapore","ar":"سنغافورة","l":0},{"id":"bom","lon":72.88,"lat":19.08,"t":"o","c":"AS","en":"Mumbai","ar":"مومباي","l":0},{"id":"ist","lon":28.98,"lat":41.01,"t":"o","c":"EU","en":"Istanbul","ar":"إسطنبول","l":0},{"id":"rtm","lon":4.48,"lat":51.92,"t":"o","c":"EU","en":"Rotterdam","ar":"روتردام","l":0},{"id":"ham","lon":9.99,"lat":53.55,"t":"o","c":"EU","en":"Hamburg","ar":"هامبورغ","l":0},{"id":"mil","lon":9.19,"lat":45.46,"t":"o","c":"EU","en":"Milan","ar":"ميلانو","l":0},{"id":"nyc","lon":-74.0,"lat":40.71,"t":"o","c":"NA","en":"New York","ar":"نيويورك","l":0},{"id":"hou","lon":-95.37,"lat":29.76,"t":"o","c":"NA","en":"Houston","ar":"هيوستن","l":0},{"id":"sts","lon":-46.33,"lat":-23.96,"t":"o","c":"SA","en":"Santos","ar":"سانتوس","l":0},{"id":"dur","lon":31.02,"lat":-29.86,"t":"o","c":"AF","en":"Durban","ar":"دربان","l":0},{"id":"mel","lon":144.96,"lat":-37.81,"t":"o","c":"OC","en":"Melbourne","ar":"ملبورن","l":0},{"id":"ruh","lon":46.72,"lat":24.71,"t":"sa","c":"AS","en":"Riyadh","ar":"الرياض","l":1},{"id":"jed","lon":39.17,"lat":21.49,"t":"sa","c":"AS","en":"Jeddah","ar":"جدة","l":1},{"id":"dmm","lon":50.1,"lat":26.43,"t":"sa","c":"AS","en":"Dammam","ar":"الدمام","l":1},{"id":"neom","lon":35.3,"lat":28.05,"t":"sa","c":"AS","en":"NEOM","ar":"نيوم","l":0},{"id":"jzn","lon":42.55,"lat":16.89,"t":"sa","c":"AS","en":"Jazan","ar":"جازان","l":0},{"id":"hal","lon":41.69,"lat":27.52,"t":"sa","c":"AS","en":"Hail","ar":"حائل","l":0},{"id":"dxb","lon":55.03,"lat":25.01,"t":"gcc","c":"AS","en":"Dubai","ar":"دبي","l":1},{"id":"auh","lon":54.37,"lat":24.45,"t":"gcc","c":"AS","en":"Abu Dhabi","ar":"أبوظبي","l":0},{"id":"doh","lon":51.53,"lat":25.29,"t":"gcc","c":"AS","en":"Doha","ar":"الدوحة","l":0},{"id":"kwi","lon":47.98,"lat":29.38,"t":"gcc","c":"AS","en":"Kuwait","ar":"الكويت","l":0},{"id":"mct","lon":58.41,"lat":23.59,"t":"gcc","c":"AS","en":"Muscat","ar":"مسقط","l":0},{"id":"bah","lon":50.59,"lat":26.23,"t":"gcc","c":"AS","en":"Manama","ar":"المنامة","l":0}],ROUTES=[{"k":"sea","from":"sha","to":"jed","p":[[121.47,31.23],[122.6,29.6],[121.8,26.5],[119.6,23.6],[118.5,21.8],[115.5,18.5],[112,14],[109.5,10],[107,6],[105,2.6],[104.3,1.25],[101.0,2.9],[97.8,5.4],[92,6.2],[85,5.9],[80.6,5.4],[74,8.6],[66,11.6],[58,13.2],[51.5,12.5],[47,12.2],[44.6,12.4],[43.4,12.7],[42.3,14.9],[41.0,17.6],[39.8,20.2],[39.17,21.49]]},{"k":"sea","from":"ngb","to":"dmm","p":[[121.55,29.87],[122.4,28.6],[120.8,25.5],[119,22.8],[118.5,21.8],[115.5,18.5],[112,14],[109.5,10],[107,6],[105,2.6],[104.3,1.25],[101.0,2.9],[97.8,5.4],[92,6.2],[85,5.9],[80.6,5.4],[70,13],[63,18.5],[59.6,22.6],[58.9,24.2],[57.6,25.8],[56.4,26.5],[55.6,26.4],[53.4,26.9],[51.4,27.0],[50.1,26.43]]},{"k":"sea","from":"szx","to":"dxb","p":[[114.06,22.54],[114.3,21.6],[113,18.5],[110.5,13],[108.4,8.5],[106,4],[104.3,1.25],[101.0,2.9],[97.8,5.4],[92,6.2],[85,5.9],[80.6,5.4],[70,13],[63,18.5],[59.6,22.6],[58.9,24.2],[57.6,25.8],[56.4,26.5],[55.6,26.4],[55.03,25.01]]},{"k":"sea","from":"pus","to":"dmm","p":[[129.04,35.1],[128.4,33.6],[125.6,30.5],[123.2,27.2],[120.6,23.7],[118.5,21.8],[115.5,18.5],[112,14],[109.5,10],[107,6],[105,2.6],[104.3,1.25],[101.0,2.9],[97.8,5.4],[92,6.2],[85,5.9],[80.6,5.4],[70,13],[63,18.5],[59.6,22.6],[58.9,24.2],[57.6,25.8],[56.4,26.5],[55.6,26.4],[53.4,26.9],[51.4,27.0],[50.1,26.43]]},{"k":"sea","from":"bom","to":"dxb","p":[[72.88,19.08],[72.4,18.6],[67,21.2],[61.5,23.0],[58.9,24.2],[57.6,25.8],[56.4,26.5],[55.6,26.4],[55.03,25.01]]},{"k":"sea","from":"rtm","to":"jed","p":[[4.48,51.92],[3.4,51.8],[1.4,51.0],[-2,49.9],[-5.6,48.5],[-9.4,43.4],[-9.7,38.6],[-8.9,36.6],[-5.6,35.95],[-1,36.8],[5,37.6],[10.8,37.6],[15.5,36.2],[20,34.6],[26,33.6],[31.5,31.7],[32.3,31.4],[32.55,30.0],[33.6,28.0],[35.2,26.0],[37.4,23.6],[38.7,22.3],[39.17,21.49]]},{"k":"sea","from":"ham","to":"dmm","p":[[9.99,53.55],[8.4,54.2],[6,53.8],[1.4,51.0],[-2,49.9],[-5.6,48.5],[-9.4,43.4],[-9.7,38.6],[-8.9,36.6],[-5.6,35.95],[-1,36.8],[5,37.6],[10.8,37.6],[15.5,36.2],[20,34.6],[26,33.6],[31.5,31.7],[32.3,31.4],[32.55,30.0],[33.6,28.0],[35.2,26.0],[37.4,23.6],[39.4,20.6],[41.2,17],[42.6,14.4],[43.4,12.7],[44.6,12.4],[47,12.2],[51.5,12.5],[57,15],[60.4,21.8],[58.9,24.2],[57.6,25.8],[56.4,26.5],[53.4,26.9],[51.4,27.0],[50.1,26.43]]},{"k":"sea","from":"hou","to":"dmm","p":[[-95.37,29.76],[-94.7,29.1],[-89.5,27],[-83.5,24.2],[-80.2,25.0],[-78,27.8],[-70,32],[-50,35.8],[-30,36.8],[-15,36.4],[-9.2,36.2],[-5.6,35.95],[-1,36.8],[5,37.6],[10.8,37.6],[15.5,36.2],[20,34.6],[26,33.6],[31.5,31.7],[32.3,31.4],[32.55,30.0],[33.6,28.0],[35.2,26.0],[37.4,23.6],[39.4,20.6],[41.2,17],[42.6,14.4],[43.4,12.7],[44.6,12.4],[47,12.2],[51.5,12.5],[57,15],[60.4,21.8],[58.9,24.2],[57.6,25.8],[56.4,26.5],[53.4,26.9],[51.4,27.0],[50.1,26.43]]},{"k":"sea","from":"sts","to":"jed","p":[[-46.33,-23.96],[-46.1,-24.2],[-40,-27.5],[-25,-31.5],[-5,-34.5],[10,-35.6],[18.4,-35.0],[26,-35.2],[32.5,-30.5],[38,-24],[42,-13],[49,-1],[52.5,7],[52,11.6],[47,12.2],[44.6,12.4],[43.4,12.7],[42.3,14.9],[41.0,17.6],[39.8,20.2],[39.17,21.49]]},{"k":"sea","from":"dur","to":"dmm","p":[[31.02,-29.86],[31.4,-30.2],[36,-25.5],[41.6,-15],[48,-4],[53,6],[57,13],[60.4,21.8],[58.9,24.2],[57.6,25.8],[56.4,26.5],[53.4,26.9],[51.4,27.0],[50.1,26.43]]},{"k":"air","from":"tyo","to":"dxb"},{"k":"air","from":"sin","to":"dmm"},{"k":"air","from":"ist","to":"ruh"},{"k":"air","from":"mil","to":"jed"},{"k":"air","from":"nyc","to":"doh"},{"k":"air","from":"sts","to":"ruh"},{"k":"air","from":"mel","to":"dxb"},{"k":"rail","from":"dmm","to":"ruh","p":[[50.1,26.43],[49.6,25.9],[48.4,25.2],[47.4,24.9],[46.72,24.71]]},{"k":"rail","from":"ruh","to":"hal","p":[[46.72,24.71],[46.0,25.6],[45.0,26.0],[43.97,26.33],[42.8,27.0],[41.69,27.52]]},{"k":"rail","from":"auh","to":"dxb","p":[[54.37,24.45],[54.6,24.6],[55.03,25.01]]},{"k":"road","from":"jed","to":"ruh","p":[[39.17,21.49],[40.4,21.6],[42.6,22.6],[44.9,23.9],[46.72,24.71]]},{"k":"road","from":"dmm","to":"kwi","p":[[50.1,26.43],[49.2,27.6],[48.4,28.6],[47.98,29.38]]},{"k":"road","from":"ruh","to":"dxb","p":[[46.72,24.71],[48.6,24.4],[50.8,24.1],[52.6,24.0],[54.2,24.4],[55.03,25.01]]},{"k":"road","from":"ist","to":"ruh","p":[[28.98,41.01],[32.9,39.9],[36.6,37.0],[36.3,33.5],[35.9,31.9],[37.9,31.5],[41.0,29.8],[43.97,26.33],[46.72,24.71]]}];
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
var W=0,H=0,DPR=1,DPR0=0,CX=0,CY=0,R=0,phone=false;
function size(){var b=hero.getBoundingClientRect();W=Math.round(b.width);H=Math.round(b.height);phone=W<=900;
 DPR=DPR0||Math.min(window.devicePixelRatio||1,phone?1.6:1.75);
 if(STILL){R=Math.min(W,H)*.42;CX=W/2;CY=H/2}
 else if(phone){var c=hero.querySelector('.hero-copy').getBoundingClientRect();R=Math.min(W*.43,330);CX=W/2;CY=c.bottom-b.top+34+R*1.06}
 else{R=Math.min(H*.41,W*.245);CX=rtl?W*.265:W*.735;CY=H*.53}
 ov.width=Math.round(W*DPR);ov.height=Math.round(H*DPR);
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
var HB={};HUBS.forEach(function(h){HB[h.id]=h});
var COL={sea:'94,200,255',air:'255,201,100',rail:'110,231,210',road:'235,242,255'};
/* resample each route to evenly spaced points so trails move at a steady speed */
function even(pts,alt,step){var o=[pts[0]],oa=[alt[0]],acc=0;
 for(var i=1;i<pts.length;i++){var a=pts[i-1],b=pts[i],seg=Math.hypot((b[0]-a[0])*Math.cos((a[1]+b[1])*D2R/2),b[1]-a[1]);if(!seg)continue;var pos=step-acc;
  while(pos<=seg){var t=pos/seg;o.push([a[0]+(b[0]-a[0])*t,a[1]+(b[1]-a[1])*t]);oa.push(alt[i-1]+(alt[i]-alt[i-1])*t);pos+=step}acc=seg-(pos-step)}
 o.push(pts[pts.length-1]);oa.push(alt[alt.length-1]);return[o,oa]}
var RT=ROUTES.map(function(r,i){var pts=[],alt=[];
 if(r.k==='air'){var a=HB[r.from],b=HB[r.to],s=slerp([a.lon,a.lat],[b.lon,b.lat],80);
  var L=Math.acos(Math.max(-1,Math.min(1,Math.sin(a.lat*D2R)*Math.sin(b.lat*D2R)+Math.cos(a.lat*D2R)*Math.cos(b.lat*D2R)*Math.cos((a.lon-b.lon)*D2R))));
  s.forEach(function(p,j){pts.push(p);alt.push(Math.sin(Math.PI*j/80)*Math.min(.2,.05+L*.08))})}
 else{for(var j=0;j<r.p.length-1;j++){var a2=r.p[j],b2=r.p[j+1],dd=Math.hypot(a2[0]-b2[0],a2[1]-b2[1]),s2=slerp(a2,b2,Math.max(2,Math.ceil(dd/1.5)));if(j)s2.shift();s2.forEach(function(p){pts.push(p);alt.push(.004)})}}
 var e=even(pts,alt,.8),n=e[0].length;
 var dur=Math.max(3.5,Math.min(11,n*.8/(r.k==='air'?14:r.k==='sea'?9:6))); /* seconds for one pass */
 return{k:r.k,pts:e[0],alt:e[1],n:n,dur:dur,ph:(i*.618)%1,P:new Array(n)}});
var DEST={ruh:1,jed:1,dmm:1,dxb:1},NAME={};HUBS.forEach(function(h){NAME[h.id]=AR?h.ar:h.en});

function lerpP(P,f){var i=Math.floor(f),t=f-i,a=P[i],b=P[Math.min(P.length-1,i+1)];return{x:a.x+(b.x-a.x)*t,y:a.y+(b.y-a.y)*t,v:a.v&&b.v}}
function overlay(t){cx.setTransform(DPR,0,0,DPR,0,0);cx.clearRect(0,0,W,H);var k=Math.max(.75,R/260);cx.lineCap='round';cx.lineJoin='round';
 RT.forEach(function(r){var P=r.P,c=COL[r.k],j,on;for(j=0;j<r.n;j++)P[j]=proj(r.pts[j][0],r.pts[j][1],r.alt[j]);
  /* steady, solid base line */
  cx.strokeStyle='rgba('+c+','+(r.k==='road'?.2:.22)+')';cx.lineWidth=(r.k==='air'?.9:1.1)*k;cx.beginPath();on=false;
  for(j=0;j<r.n;j++){var q=P[j];if(q.v){on?cx.lineTo(q.x,q.y):cx.moveTo(q.x,q.y);on=true}else on=false}cx.stroke();
  /* comet: continuous position along the route, drawn as one gradient stroke */
  var head=((t/r.dur+r.ph)%1.35)*(r.n-1);if(head>r.n-1)return;var tl=Math.min(head,Math.max(10,(r.n-1)*.2)),s0=head-tl;if(tl<1)return;
  var A=lerpP(P,s0),B=lerpP(P,head);if(!B.v)return;
  var gr=cx.createLinearGradient(A.x,A.y,B.x,B.y);gr.addColorStop(0,'rgba('+c+',0)');gr.addColorStop(.75,'rgba('+c+',.7)');gr.addColorStop(1,'rgba(255,255,255,.95)');
  cx.strokeStyle=gr;cx.lineWidth=(r.k==='air'?1.7:2)*k;cx.beginPath();on=false;
  var seq=[A];for(j=Math.ceil(s0);j<=Math.floor(head);j++)seq.push(P[j]);seq.push(B);
  seq.forEach(function(q){if(q.v){on?cx.lineTo(q.x,q.y):cx.moveTo(q.x,q.y);on=true}else on=false});cx.stroke();
  var fade=Math.min(1,(r.n-1-head)/4),gg=cx.createRadialGradient(B.x,B.y,0,B.x,B.y,6*k);gg.addColorStop(0,'rgba(255,255,255,'+(.9*fade)+')');gg.addColorStop(.35,'rgba('+c+','+(.55*fade)+')');gg.addColorStop(1,'rgba('+c+',0)');
  cx.fillStyle=gg;cx.beginPath();cx.arc(B.x,B.y,6*k,0,TAU);cx.fill()});
 HUBS.forEach(function(h){var q=proj(h.lon,h.lat,.004);if(!q.v||q.z<.05)return;var fade=Math.min(1,q.z*4);
  if(DEST[h.id]){var pu=(t*.6+h.lon*.01)%1;cx.strokeStyle='rgba(255,201,100,'+((1-pu)*.75*fade).toFixed(3)+')';cx.lineWidth=1.3*k;cx.beginPath();cx.arc(q.x,q.y,(3+pu*11)*k,0,TAU);cx.stroke();
   cx.fillStyle='rgba(255,214,130,'+fade+')';cx.beginPath();cx.arc(q.x,q.y,2.5*k,0,TAU);cx.fill()}
  else{cx.fillStyle='rgba(255,255,255,'+(.75*fade).toFixed(3)+')';cx.beginPath();cx.arc(q.x,q.y,1.4*k,0,TAU);cx.fill()}});
 var off={jed:[-.85,.55],ruh:[-.15,-1],dmm:[.55,-.9],dxb:[1,.45]},fs=Math.round(Math.max(11,Math.min(14,R/26)));
 cx.font='500 '+fs+'px "Readex Pro",system-ui,sans-serif';cx.textBaseline='middle';
 Object.keys(off).forEach(function(id){var h=HB[id];if(!h)return;var q=proj(h.lon,h.lat,.004);if(!q.v||q.z<.25)return;var al=Math.min(1,(q.z-.25)*3);
  var o=off[id],L=Math.max(20,R*.095),ex=q.x+o[0]*L,ey=q.y+o[1]*L,tw=cx.measureText(NAME[id]).width,left=o[0]<0;
  var bx=left?ex-tw-14:ex,by=ey-fs*.85,bw=tw+14,bh=fs*1.7,m=Math.min(bx-6,W-6-(bx+bw));if(m<0)al*=Math.max(0,1+m/24);if(al<=.02)return;
  cx.strokeStyle='rgba(255,214,130,'+(.55*al)+')';cx.lineWidth=1;cx.beginPath();cx.moveTo(q.x,q.y);cx.lineTo(ex,ey);cx.stroke();
  cx.fillStyle='rgba(6,18,31,'+(.62*al)+')';cx.beginPath();if(cx.roundRect)cx.roundRect(bx,by,bw,bh,bh/2);else cx.rect(bx,by,bw,bh);cx.fill();
  cx.fillStyle='rgba(255,255,255,'+al+')';if(AR){cx.direction='rtl';cx.textAlign='right';cx.fillText(NAME[id],bx+bw-7,ey+.5)}else{cx.direction='ltr';cx.textAlign='left';cx.fillText(NAME[id],bx+7,ey+.5)}})}

/* ---------- loop ---------- */
var t0=performance.now(),last=t0,ready=0,want=0,running=false,vis=true,fN=0,fS=0,nextAt=0;
function frame(now){running=false;if(!vis&&!STILL)return;
 if(MODE==='cpu'&&now<nextAt){loop();return}nextAt=now+(MODE==='cpu'?31:0);
 var raw=(now-last)/1000,dt=Math.min(.05,raw);last=now;var t=(now-t0)/1000;
 if(!RM&&raw<.5){fN++;fS+=raw;if(fN===90){if(fS/fN>(MODE==='cpu'?1/24:1/38)&&DPR>1){DPR0=Math.max(1,DPR*.72);size()}fN=0;fS=0}}
 if(!RM)lon0-=dt*4*D2R;
 ready+=(want-ready)*Math.min(1,dt*3);if(Math.abs(want-ready)<.005)ready=want;
 if(MODE==='gl'){gl.uniform3f(U.uG,CX*DPR,(H-CY)*DPR,R*DPR);gl.uniform1f(U.uLon,lon0);gl.uniform1f(U.uTilt,TILT);gl.uniform3f(U.uSun,SUN[0],SUN[1],SUN[2]);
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
