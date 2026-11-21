(function(){
"use strict";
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

/* page-wide night sky (static, redrawn on resize) */
(function(){var c=document.getElementById('sky');if(!c)return;var x=c.getContext('2d');function d(){var w=innerWidth,h=innerHeight,r=Math.min(devicePixelRatio||1,2);c.width=w*r;c.height=h*r;x.setTransform(r,0,0,r,0,0);x.clearRect(0,0,w,h);var n=Math.round(w*h/5200),seed=7;function rnd(){seed=(seed*16807)%2147483647;return seed/2147483647}
for(var i=0;i<n;i++){var a=rnd()*w,b=rnd()*h,s=rnd();x.globalAlpha=.15+s*.55;x.fillStyle=s>.93?'#ffe3a8':'#fff';x.beginPath();x.arc(a,b,s>.97?1.4:s*.9+.25,0,6.283);x.fill()}}
d();var t;addEventListener('resize',function(){clearTimeout(t);t=setTimeout(d,150)})})();

/* ---------- GLOBE: Earth from orbit (orthographic) ---------- */
var LAND={"s":0.9,"b":-58,"e":"5w:5w;61:61;67:67;6c:1y,1,4d;6h:1z,3,j,1,3v;6m:20,1,1,1,4j;6r:20,1,1,1,4o;6w:21,1,1,2,7,1,4j;71:22,4,4v;76:24,5,4x;7a:25,5,50;7f:26,7,52;7k:28,7,55;7o:29,6,50,2,7;7t:2c,5,52,3,7;7x:2d,6,55,3,6;82:2f,6,59,3,5;86:2g,6,1,1,4q,2,j,2,5;8a:2h,7,4u,2,j,3,4;8e:2h,a,4u,1,1,1,k,1,1,1,3;8i:2j,a,4y,1,m,2,2;8m:2k,a,5n,3,2;8q:2l,e,4u,5,o,3,1;8u:2m,f,4u,9,m,1,3;8y:2o,f,4v,a,l,1,4;92:2q,e,4y,a,l,1,4;95:2r,d,1,3,1v,1,2f,2,i,c,q;99:2t,h,1u,8,29,8,b,f,q;9c:2u,i,1t,a,29,9,9,g,q;9g:2v,j,1u,a,2a,c,3,k,p;9j:2w,k,1t,c,29,10,p;9m:2x,k,1t,d,29,11,p;9p:2y,l,1s,f,28,12,p;9s:2z,m,1r,g,28,13,p;9v:30,m,1r,h,28,13,q;9y:31,m,1s,h,29,13,q;a1:32,m,1s,i,29,14,q;a3:33,n,1r,k,9,4,1v,13,r;a6:34,q,1o,l,9,4,1v,12,t;a8:35,t,1l,m,8,4,1w,12,t;ab:36,u,1l,l,9,5,1v,11,h,1,d;ad:36,v,1k,m,9,5,7,1,1q,z,v;af:37,v,1k,m,a,5,21,v,w;ai:38,w,1j,o,9,5,24,r,y;ak:38,x,1i,q,8,6,24,q,z;al:37,z,1h,s,7,5,25,j,1,6,x,1,1;an:37,z,1j,t,5,6,26,g,3,5,z,1;ap:35,12,1j,u,7,4,27,e,4,4,11;ar:35,13,1j,v,7,3,29,3,2,6,6,4,11;as:9,1,2u,14,1k,u,8,3,2a,1,2,7,6,2,13;au:35,14,1k,u,9,2,2f,6,6,2,13;av:34,17,1k,t,9,1,2i,2,8,1,14;aw:34,18,1k,t,2p,1,c,1,14;ay:34,1a,1i,u,2i,1,s,1,w;az:34,1b,1h,t,2g,1,4,1,o,3,x;b0:34,1c,1h,t,2b,4,1,4,3,1,f,3,3,3,9,1,o;b0:33,1d,1h,t,23,6,r,7,1,3,z;b1:33,1d,1h,t,21,4,2,1,p,1,4,a,8,1,q;b2:32,1f,1g,t,32,a,2,3,v;b3:32,1d,1i,u,20,2,f,1,j,a,6,1,u;b3:32,1c,1i,w,1x,4,a,1,7,2,a,1,1,b,13;b3:33,13,1,5,1k,x,1w,5,1,1,4,5,3,1,1,2,4,1,1,3,2,2,1,8,15;b4:33,14,1o,z,1v,4,1,1,4,7,3,3,b,3,3,2,19;b4:33,z,1,3,1p,10,1r,1,1,5,6,7,3,4,9,4,1e;b4:33,w,1,3,1s,11,1s,3,1,1,5,9,g,1,1g;b4:34,x,1u,12,1q,4,7,9,4,4,3,1,1l;b4:35,w,1u,13,1m,1,1,4,1,1,6,a,7,1,2,2,1k;b4:35,v,1v,14,1m,3,2,2,8,8,1w;b3:36,t,1w,15,1k,3,1,3,a,5,1x;b3:36,t,1v,17,1i,2,3,3,b,5,9,1,1m;b2:36,s,1c,3,4,1,8,1b,1g,3,3,3,d,4,1v;b2:36,n,1,1,1d,d,4,1d,1k,3,f,1,1x;b1:35,l,1g,1v,y,2,d,1,6,2,p,1,10,1,n;b0:31,1,2,m,1f,1w,x,2,k,1,q,3,1m;b0:2y,5,1,1,1,h,1h,1y,t,1,2,2,j,1,q,1,1,1,1n;az:2x,3,7,4,1,b,1g,1z,s,3,l,1,6,2,h,1,1q;ax:2v,3,9,a,2,1,1h,20,r,4,q,4,d,1,3,1,1,1,1n;aw:2v,2,c,1,2,2,8,1,1d,1s,5,3,r,4,l,1,4,6,e,2,1,1,1n;av:2u,3,d,1,1n,1t,z,5,j,3,2,8,d,1,1,2,1n;au:2t,4,20,1w,v,6,k,2,1,9,c,1,2,1,1o;as:2o,9,20,1q,2,5,t,6,j,c,c,4,1o;ar:2m,b,1z,1q,2,8,q,6,j,c,c,2,1q;ap:2h,1,3,a,20,1o,4,a,n,8,i,b,c,2,1q;an:2e,c,25,1n,3,c,l,a,c,3,1,a,e,2,1p;al:2c,e,24,1m,4,d,j,b,c,d,e,2,1p;aj:29,9,2,1,1,4,e,6,1,1,1h,1l,4,g,h,c,a,c,4,1,b,1,1p;ah:q,1,1g,9,6,3,g,3,1k,1k,4,h,g,d,9,d,3,2,20;af:26,9,7,3,b,3,1o,1k,3,i,g,e,7,e,24;ad:26,8,8,3,9,2,1p,1l,2,k,c,h,5,g,23;ab:l,1,1j,8,h,3,1s,1j,2,m,9,3,1,j,1,l,8,1,1o;a8:24,9,f,2,1u,1h,3,l,a,1,1,17,1,3,3,2,1n;a6:1z,1,3,9,k,1,1q,1h,2,k,a,1f,3,1,1n;a3:1x,1,3,b,j,1,1r,1e,3,e,3,2,b,1g,2,1,1m;a0:1w,1,2,c,g,1,1u,1d,2,f,4,1,1,1q,1o;9y:1v,2,2,c,f,2,1,1,1s,1b,3,d,7,1r,1n;9v:1t,2,2,d,e,3,1u,1a,2,e,3,1v,1m;9s:1t,1,1,f,e,2,1q,1,4,1n,3,1w,1l;9p:1s,1,1,h,4,2,5,2,1x,1l,2,1x,1k;9m:1q,1,2,m,4,4,1x,3h,1l;9j:1p,2,1,u,1x,p,3,8,1,2g,1j;9f:1o,y,1v,n,5,4,a,2a,8,1,19;9c:1n,z,1u,k,l,28,9,3,17;98:1l,11,1u,h,m,27,b,3,14;95:1j,13,1t,g,n,24,6,1,4,6,12;91:1i,15,1v,b,e,1,7,24,6,3,4,1,1,4,z;8y:1g,16,1q,1,6,8,h,1,1,2,2,24,4,3,7,3,z;8u:1f,16,1n,6,d,2,6,1,1,1,2,k,3,1p,3,3,6,1,1,2,y;8q:1e,14,1,1,1m,7,e,1,5,1,2,k,4,1k,6,4,9,2,x;8m:1d,16,1k,8,e,1,3,3,3,j,4,1k,2,1,2,2,b,2,w;8i:1c,17,1j,8,7,1,4,2,2,3,3,k,2,1m,1,6,9,2,w;8e:1b,16,1j,8,7,1,3,3,2,7,1,7,1,9,4,1r,9,1,w;8a:1b,18,1f,a,8,3,2,8,4,2,5,6,4,1r,8,1,w;85:1a,17,1f,9,7,2,3,9,b,5,4,1s,1,1,5,3,t;81:19,18,3,1,1f,7,2,3,2,a,9,6,3,1w,5,3,r;7x:19,18,2,2,1d,b,2,b,3,1,3,7,4,1v,4,1,3,1,p;7s:18,1d,1b,a,1,d,2,2,2,7,5,1t,x;7o:17,1a,1,1,1a,p,1,2,3,8,3,1t,3,2,r;7j:16,1,1,17,7,2,13,2y,2,1,r;7f:17,13,1,3,4,4,11,2z,1,1,r;7a:14,1,1,14,1,2,1,1,2,3,12,2w,1,2,p;75:12,17,1d,2r,1,2,p;70:11,1c,12,4,1,2p,1,1,p;6v:10,x,1,f,w,1,2,5,2,2n,9,1,f;6q:z,v,3,f,w,1,2,4,2,2j,1,1,8,2,e;6l:x,w,2,c,1,2,v,2,2,2,6,2c,1,2,a,2,d;6g:a,1,l,v,2,e,w,2,1,2,6,1,4,1,1,24,c,3,c;6b:b,1,i,u,5,b,z,2,6,4,4,21,c,4,b;66:d,1,g,r,7,9,z,2,7,1,1,2,3,21,b,4,a;61:d,2,1,1,a,1,1,o,a,9,x,3,8,3,3,1,1,1x,a,4,a;5v:e,1,1,1,9,q,9,8,y,1,6,1,2,3,4,1w,b,2,a;5q:b,5,8,p,a,5,2,1,14,2,1,4,2,1x,5,1,4,3,8;5l:9,1,1,8,3,q,a,4,e,1,r,8,5,1y,4,1,9;5f:9,9,1,s,9,4,d,2,m,1,3,6,3,20,4,5,4;5a:8,12,8,3,d,3,p,7,2,1z,2,7,3;54:8,12,a,2,9,4,p,6,1,21,1,7;4y:a,y,3,1,3,1,2,4,6,5,q,4,2,25;4t:3,1,6,12,2,1,1,4,6,6,8,4,c,5,2,5,1,1v,1;4n:0,1,1,2,3,10,1,1,3,5,1,1,5,6,8,4,c,4,2,4,2,1t;4h:0,5,2,1,1,y,5,5,4,8,m,9,2,1,2,1o;4c:0,3,5,z,4,4,4,9,l,7,1,3,3,b,1,19;46:0,2,5,l,3,2,3,5,2,5,5,9,k,a,2,1,1,a,1,17;40:0,1,6,j,1,2,2,1,1,1,1,1,2,2,3,2,7,a,i,7,a,2,1,2,2,10,1,3;3u:7,8,4,2,1,1,2,6,2,1,4,1,1,4,4,d,g,4,b,1,2,2,1,x,4,2,1;3o:8,3,c,5,3,2,1,6,8,9,1,1,g,2,9,2,3,2,1,v,7;3i:k,1,1,5,3,1,1,6,6,c,q,1,4,m,3,4,a;3c:j,4,3,2,3,4,7,b,p,1,4,2,1,h,4,2,b;36:i,3,4,5,1,2,7,9,1,1,o,1,7,8,1,3,7,1,b;30:h,1,k,b,m,1,8,7,l;2u:i,4,1,6,6,b,m,1,7,8,6,2,1,1,8;2o:g,4,1,1,8,1,1,c,l,1,9,4,6,1,a;2i:f,2,4,1,1,3,2,d,8,1,j,1,1,1,i;2c:g,1,6,1,2,b,9,1,11"};
var HUBS=[{"id":"sha","lon":121.47,"lat":31.23,"t":"o","c":"AS","en":"Shanghai","ar":"شنغهاي","l":1},{"id":"szx","lon":114.06,"lat":22.54,"t":"o","c":"AS","en":"Shenzhen","ar":"شنجن","l":1},{"id":"pus","lon":129.04,"lat":35.1,"t":"o","c":"AS","en":"Busan","ar":"بوسان","l":1},{"id":"tyo","lon":139.69,"lat":35.68,"t":"o","c":"AS","en":"Tokyo","ar":"طوكيو","l":1},{"id":"sin","lon":103.82,"lat":1.35,"t":"o","c":"AS","en":"Singapore","ar":"سنغافورة","l":1},{"id":"bom","lon":72.88,"lat":19.08,"t":"o","c":"AS","en":"Mumbai","ar":"مومباي","l":1},{"id":"ist","lon":28.98,"lat":41.01,"t":"o","c":"EU","en":"Istanbul","ar":"إسطنبول","l":1},{"id":"rtm","lon":4.48,"lat":51.92,"t":"o","c":"EU","en":"Rotterdam","ar":"روتردام","l":1},{"id":"nyc","lon":-74.0,"lat":40.71,"t":"o","c":"NA","en":"New York","ar":"نيويورك","l":1},{"id":"sts","lon":-46.33,"lat":-23.96,"t":"o","c":"SA","en":"Santos","ar":"سانتوس","l":1},{"id":"mel","lon":144.96,"lat":-37.81,"t":"o","c":"OC","en":"Melbourne","ar":"ملبورن","l":1},{"id":"ruh","lon":46.72,"lat":24.71,"t":"sa","c":"AS","en":"Riyadh","ar":"الرياض","l":1},{"id":"jed","lon":39.17,"lat":21.49,"t":"sa","c":"AS","en":"Jeddah","ar":"جدة","l":1},{"id":"dmm","lon":50.1,"lat":26.43,"t":"sa","c":"AS","en":"Dammam","ar":"الدمام","l":1},{"id":"neom","lon":35.3,"lat":28.05,"t":"sa","c":"AS","en":"NEOM","ar":"نيوم","l":0},{"id":"jzn","lon":42.55,"lat":16.89,"t":"sa","c":"AS","en":"Jazan","ar":"جازان","l":0},{"id":"dxb","lon":55.03,"lat":25.01,"t":"gcc","c":"AS","en":"Dubai","ar":"دبي","l":1},{"id":"doh","lon":51.53,"lat":25.29,"t":"gcc","c":"AS","en":"Doha","ar":"الدوحة","l":0},{"id":"kwi","lon":47.98,"lat":29.38,"t":"gcc","c":"AS","en":"Kuwait","ar":"الكويت","l":0},{"id":"mct","lon":58.41,"lat":23.59,"t":"gcc","c":"AS","en":"Muscat","ar":"مسقط","l":0},{"id":"bah","lon":50.59,"lat":26.23,"t":"gcc","c":"AS","en":"Manama","ar":"المنامة","l":0}];
var ROUTES=[{"k":"sea","from":"sha","to":"jed","p":[[121.47,31.23],[122.6,29.6],[121.8,26.5],[119.6,23.6],[118.5,21.8],[115.5,18.5],[112,14],[109.5,10],[107,6],[105,2.6],[104.3,1.25],[101.0,2.9],[97.8,5.4],[92,6.2],[85,5.9],[80.6,5.4],[74,8.6],[66,11.6],[58,13.2],[51.5,12.5],[47,12.2],[44.6,12.4],[43.4,12.7],[42.3,14.9],[41.0,17.6],[39.8,20.2],[39.17,21.49]]},{"k":"sea","from":"szx","to":"dxb","p":[[114.06,22.54],[114.3,21.6],[113,18.5],[110.5,13],[108.4,8.5],[106,4],[104.3,1.25],[101.0,2.9],[97.8,5.4],[92,6.2],[85,5.9],[80.6,5.4],[70,13],[63,18.5],[59.6,22.6],[58.9,24.2],[57.6,25.8],[56.4,26.5],[55.6,26.4],[55.03,25.01]]},{"k":"sea","from":"pus","to":"dmm","p":[[129.04,35.1],[128.4,33.6],[125.6,30.5],[123.2,27.2],[120.6,23.7],[118.5,21.8],[115.5,18.5],[112,14],[109.5,10],[107,6],[105,2.6],[104.3,1.25],[101.0,2.9],[97.8,5.4],[92,6.2],[85,5.9],[80.6,5.4],[70,13],[63,18.5],[59.6,22.6],[58.9,24.2],[57.6,25.8],[56.4,26.5],[55.6,26.4],[53.4,26.9],[51.4,27.0],[50.1,26.43]]},{"k":"sea","from":"bom","to":"dxb","p":[[72.88,19.08],[72.4,18.6],[67,21.2],[61.5,23.0],[58.9,24.2],[57.6,25.8],[56.4,26.5],[55.6,26.4],[55.03,25.01]]},{"k":"sea","from":"rtm","to":"jed","p":[[4.48,51.92],[3.4,51.8],[1.4,51.0],[-2,49.9],[-5.6,48.5],[-9.4,43.4],[-9.7,38.6],[-8.9,36.6],[-5.6,35.95],[-1,36.8],[5,37.6],[10.8,37.6],[15.5,36.2],[20,34.6],[26,33.6],[31.5,31.7],[32.3,31.4],[32.55,30.0],[33.6,28.0],[35.2,26.0],[37.4,23.6],[38.7,22.3],[39.17,21.49]]},{"k":"sea","from":"sts","to":"jed","p":[[-46.33,-23.96],[-46.1,-24.2],[-40,-27.5],[-25,-31.5],[-5,-34.5],[10,-35.6],[18.4,-35.0],[26,-35.2],[32.5,-30.5],[38,-24],[42,-13],[49,-1],[52.5,7],[52,11.6],[47,12.2],[44.6,12.4],[43.4,12.7],[42.3,14.9],[41.0,17.6],[39.8,20.2],[39.17,21.49]]},{"k":"air","from":"tyo","to":"dxb"},{"k":"air","from":"sin","to":"dmm"},{"k":"air","from":"ist","to":"ruh"},{"k":"air","from":"mel","to":"dxb"},{"k":"rail","from":"dmm","to":"ruh","p":[[50.1,26.43],[49.6,25.9],[48.4,25.2],[47.4,24.9],[46.72,24.71]]},{"k":"road","from":"jed","to":"ruh","p":[[39.17,21.49],[40.4,21.6],[42.6,22.6],[44.9,23.9],[46.72,24.71]]},{"k":"road","from":"ruh","to":"dxb","p":[[46.72,24.71],[48.6,24.4],[50.8,24.1],[52.6,24.0],[54.2,24.4],[55.03,25.01]]},{"k":"air","from":"nyc","to":"ruh"}];
(function(){
var cv=document.getElementById('globe');if(!cv)return;var STILL=/[?&]still=1/.test(location.search);if(!STILL&&(innerWidth<=900||matchMedia('(prefers-reduced-motion: reduce)').matches))return;
var ctx=cv.getContext('2d'),dpr=Math.min(devicePixelRatio||1,2),W,H,R,CX,CY,small=false;
var D2R=Math.PI/180;
function v3(lon,lat){var a=lon*D2R,b=lat*D2R,c=Math.cos(b);return[c*Math.cos(a),Math.sin(b),c*Math.sin(a)]}
/* world vectors: x toward lon 0, y up (north), z toward lon 90E */
HUBS.sort(function(a,b){function p(h){return h.t!=='o'?(h.l?0:3):(h.l?1:2)}return p(a)-p(b)});var hub={};HUBS.forEach(function(h){h.v=v3(h.lon,h.lat);hub[h.id]=h});
/* land points, equal-area rows */
var land=[];(function(){var rows=LAND.e.split(';'),lat=LAND.b;for(var r=0;r<rows.length;r++,lat+=LAND.s){var p=rows[r].split(':'),n=parseInt(p[0],36),runs=p[1].split(','),c=0,on=false;for(var k=0;k<runs.length;k++){var m=parseInt(runs[k],36);if(on)for(var j=0;j<m;j++){var lon=-180+(c+j)*360/n;var g=(lon>34&&lon<60&&lat>12&&lat<32)?1:0;land.push([v3(lon,lat),g])}c+=m;on=!on}}})();
/* path helpers */
function slerp(a,b,t){var d=Math.max(-1,Math.min(1,a[0]*b[0]+a[1]*b[1]+a[2]*b[2])),w=Math.acos(d);if(w<1e-6)return a.slice();var s=Math.sin(w),k1=Math.sin((1-t)*w)/s,k2=Math.sin(t*w)/s;return[a[0]*k1+b[0]*k2,a[1]*k1+b[1]*k2,a[2]*k1+b[2]*k2]}
function ang(a,b){return Math.acos(Math.max(-1,Math.min(1,a[0]*b[0]+a[1]*b[1]+a[2]*b[2])))}
function pt(x){return typeof x==='string'?hub[x].v:v3(x[0],x[1])}
ROUTES.forEach(function(r){var pts=[],alt=[];
 if(r.k==='air'){var a=pt(r.from),b=pt(r.to),w=ang(a,b),n=Math.max(24,Math.round(w*90)),h=Math.min(.28,.05+w*.1);for(var i=0;i<=n;i++){var t=i/n;pts.push(slerp(a,b,t));alt.push(h*Math.sin(Math.PI*t))}}
 else{var P=r.p.map(function(q){return v3(q[0],q[1])});for(var s=0;s<P.length-1;s++){var w2=ang(P[s],P[s+1]),m=Math.max(2,Math.round(w2/(1.2*D2R)));for(var j=0;j<m;j++){pts.push(slerp(P[s],P[s+1],j/m));alt.push(.004)}}pts.push(P[P.length-1]);alt.push(.004)}
 var L=[0];for(var k=1;k<pts.length;k++)L.push(L[k-1]+ang(pts[k-1],pts[k]));r.pts=pts;r.alt=alt;r.len=L;r.L=L[L.length-1];
 var sp={sea:.022,air:.09,rail:.035,road:.03}[r.k];r.dur=Math.max(5,r.L/sp);r.off=Math.random()});
/* view */
var lon0=52,lat0=18,vLon=0,drag=null,t0=performance.now(),last=t0,RM=matchMedia('(prefers-reduced-motion: reduce)').matches;
var cl,sl,cp,sp2;function setView(){var a=(lon0-90)*D2R;cl=Math.cos(a);sl=Math.sin(a);cp=Math.cos(lat0*D2R);sp2=Math.sin(lat0*D2R)}
/* rotate world vector into camera space: x right, y up, z toward viewer */
function cam(v,o){var x=v[0]*cl+v[2]*sl,z=-v[0]*sl+v[2]*cl,y=v[1];var y2=y*cp-z*sp2,z2=y*sp2+z*cp;o[0]=-x;o[1]=y2;o[2]=z2;return o}
var tmp=[0,0,0];
function proj(v,h,o){cam(v,tmp);var s=1+(h||0);o[0]=CX+R*tmp[0]*s;o[1]=CY-R*tmp[1]*s;var X=tmp[0]*s,Y=tmp[1]*s;o[2]=(tmp[2]>0||X*X+Y*Y>1)?tmp[2]+1:-1;o[3]=tmp[2];return o}
var SUN=[-.55,.45,.7];(function(){var l=Math.hypot(SUN[0],SUN[1],SUN[2]);SUN=SUN.map(function(c){return c/l})})();
var starC=null,tw=[];function mkStars(){starC=document.createElement('canvas');starC.width=W*dpr;starC.height=H*dpr;var s=starC.getContext('2d');s.setTransform(dpr,0,0,dpr,0,0);var seed=11;function rnd(){seed=(seed*16807)%2147483647;return seed/2147483647}var n=Math.round(W*H/2600);for(var i=0;i<n;i++){var x=rnd()*W,y=rnd()*H,m=rnd();s.globalAlpha=.12+m*.6;s.fillStyle=m>.94?'#ffe6b0':(m>.88?'#cfe2ff':'#fff');s.beginPath();s.arc(x,y,m>.985?1.5:.35+m*.75,0,6.283);s.fill()}
 var mw=s.createLinearGradient(0,H*.9,W,H*.05);mw.addColorStop(0,'rgba(120,150,220,0)');mw.addColorStop(.5,'rgba(120,150,220,.05)');mw.addColorStop(1,'rgba(120,150,220,0)');s.globalAlpha=1;s.fillStyle=mw;s.fillRect(0,0,W,H);tw=[];for(var k=0;k<26;k++)tw.push([rnd()*W,rnd()*H,rnd()*6.28,.6+rnd()*1.4])}
function size(){var r=cv.getBoundingClientRect();W=r.width;H=r.height;small=W<700;cv.width=W*dpr;cv.height=H*dpr;ctx.setTransform(dpr,0,0,dpr,0,0);mkStars();
 var rtl=document.documentElement.dir==='rtl';
 if(STILL){R=Math.min(W,H)*.36;CX=W/2;CY=H/2}else if(small){R=Math.min(W*.44,H*.44);CX=W/2;CY=H/2}else{R=Math.min(H*.40,W*.25);CX=rtl?W*.27:W*.73;CY=H*.52}}
/* sprites */
var ship=new Path2D('M-9 -2.8L5 -2.8L9.5 0L5 2.8L-9 2.8Z'),plane=new Path2D('M10 0L2 -1.2L-3 -7L-5 -7L-2 -1.2L-7 -1L-9 -3.4L-10.4 -3.4L-9 0L-10.4 3.4L-9 3.4L-7 1L-2 1.2L-5 7L-3 7L2 1.2Z');
var COL={sea:'244,180,63',air:'200,226,255',rail:'110,231,210',road:'255,255,255'};
var o1=[0,0,0,0],o2=[0,0,0,0];
function at(r,f){var d=f*r.L,i=1;while(i<r.len.length-1&&r.len[i]<d)i++;var s=(d-r.len[i-1])/((r.len[i]-r.len[i-1])||1);return[slerp(r.pts[i-1],r.pts[i],s),r.alt[i-1]+(r.alt[i]-r.alt[i-1])*s]}
var AR=document.documentElement.lang==='ar';
var CALL={jed:[-34,10],ruh:[-14,34],dmm:[-4,-34],dxb:[30,-18]};
var sat={i:.9,ph:0};
var nextAt=0;function frame(now){
 if(now<nextAt&&!RM){if(vis)requestAnimationFrame(frame);return}nextAt=now+1000/30;
 var dt=Math.min(.05,(now-last)/1000);last=now;var t=(now-t0)/1000;
 if(!RM&&!STILL)lon0-=3*dt;
 lat0=Math.max(-10,Math.min(40,lat0));setView();
 ctx.clearRect(0,0,W,H);if(!STILL)ctx.drawImage(starC,0,0,W,H);for(var ti=0;ti<(STILL?0:tw.length);ti++){var T=tw[ti];ctx.globalAlpha=.25+.55*(.5+.5*Math.sin(t*T[3]+T[2]));ctx.fillStyle='#fff';ctx.beginPath();ctx.arc(T[0],T[1],1.1,0,6.283);ctx.fill()}ctx.globalAlpha=1;
 /* atmosphere */
 var g=ctx.createRadialGradient(CX,CY,R*.95,CX,CY,R*1.32);g.addColorStop(0,'rgba(120,190,255,.38)');g.addColorStop(.25,'rgba(80,150,230,.16)');g.addColorStop(1,'rgba(40,90,180,0)');ctx.fillStyle=g;ctx.beginPath();ctx.arc(CX,CY,R*1.32,0,6.283);ctx.fill();
 /* ocean */
 var lx=CX+SUN[0]*-R*.55,ly=CY-SUN[1]*R*.55;var og=ctx.createRadialGradient(CX-R*.35,CY-R*.35,R*.05,CX,CY,R);og.addColorStop(0,'#1d5a86');og.addColorStop(.45,'#0d3354');og.addColorStop(1,'#04111f');ctx.fillStyle=og;ctx.beginPath();ctx.arc(CX,CY,R,0,6.283);ctx.fill();
 /* graticule */
 ctx.strokeStyle='rgba(150,200,255,.07)';ctx.lineWidth=1;for(var gl=-60;gl<=60;gl+=30){ctx.beginPath();var st=false;for(var gL=-180;gL<=180;gL+=4){proj(v3(gL,gl),0,o1);if(o1[3]>0){st?ctx.lineTo(o1[0],o1[1]):ctx.moveTo(o1[0],o1[1]);st=true}else st=false}ctx.stroke()}
 for(var gm=-180;gm<180;gm+=30){ctx.beginPath();var st2=false;for(var ga=-80;ga<=80;ga+=4){proj(v3(gm,ga),0,o1);if(o1[3]>0){st2?ctx.lineTo(o1[0],o1[1]):ctx.moveTo(o1[0],o1[1]);st2=true}else st2=false}ctx.stroke()}
 /* land */
 var ds=Math.max(1.6,R/175),step=2;
 for(var i=0;i<land.length;i+=step){var q=land[i];cam(q[0],tmp);if(tmp[2]<=0.02)continue;var x=CX+R*tmp[0],y=CY-R*tmp[1];
  var lit=Math.max(0,tmp[0]*SUN[0]+tmp[1]*SUN[1]+tmp[2]*SUN[2]);var a=.42+.58*Math.pow(lit,.7);var edge=Math.min(1,tmp[2]*3);
  ctx.globalAlpha=a*edge;ctx.fillStyle=q[1]?'#ffd27a':(lit>.2?'#bfe0ff':'#6f97c0');ctx.beginPath();ctx.arc(x,y,ds*.62,0,6.283);ctx.fill()}
 ctx.globalAlpha=1;
 /* terminator shade */
 var sx=CX-SUN[0]*-R,sy=CY-SUN[1]*R;var tg=ctx.createRadialGradient(CX+R*.55,CY+R*.45,R*.2,CX+R*.4,CY+R*.3,R*1.25);tg.addColorStop(0,'rgba(2,8,16,.55)');tg.addColorStop(1,'rgba(2,8,16,0)');ctx.fillStyle=tg;ctx.beginPath();ctx.arc(CX,CY,R,0,6.283);ctx.fill();
 /* rim light */
 ctx.strokeStyle='rgba(170,215,255,.55)';ctx.lineWidth=1.4;ctx.beginPath();ctx.arc(CX,CY,R,0,6.283);ctx.stroke();
 /* routes */
 var intro=RM?1:Math.min(1,Math.max(0,(t-.6)/2.4));
 for(var ri=0;ri<ROUTES.length;ri++){var r=ROUTES[ri],c=COL[r.k];var n=Math.max(2,Math.floor(r.pts.length*intro));
  ctx.lineWidth=r.k==='sea'?1.5:r.k==='air'?1.1:1.3;ctx.setLineDash(r.k==='air'?[3,5]:r.k==='road'?[1.5,4]:r.k==='rail'?[6,3]:[]);
  ctx.strokeStyle='rgba('+c+','+(r.k==='sea'?.5:.42)+')';ctx.beginPath();var on=false;
  for(var j=0;j<n;j++){proj(r.pts[j],r.alt[j],o1);if(o1[2]>0){on?ctx.lineTo(o1[0],o1[1]):ctx.moveTo(o1[0],o1[1]);on=true}else on=false}ctx.stroke();ctx.setLineDash([])}
 /* vehicles */
 if(intro>=1)for(var vi=0;vi<ROUTES.length;vi++){var rr=ROUTES[vi],cc=COL[rr.k],f=RM?.5:((t/rr.dur)+rr.off)%1;
  for(var k=1;k<10;k++){var tf=f-k*(rr.k==='air'?.012:.008);if(tf<0)break;var tp=at(rr,tf);proj(tp[0],tp[1],o2);if(o2[2]<=0)continue;ctx.globalAlpha=(1-k/10)*.6;ctx.fillStyle='rgb('+cc+')';ctx.beginPath();ctx.arc(o2[0],o2[1],1.6*(1-k/12),0,6.283);ctx.fill()}
  ctx.globalAlpha=1;var p=at(rr,f),pn=at(rr,Math.min(1,f+.003));proj(p[0],p[1],o1);if(o1[2]<=0)continue;proj(pn[0],pn[1],o2);
  var an=Math.atan2(o2[1]-o1[1],o2[0]-o1[0]),sc=Math.max(.6,R/420)*(.6+.4*Math.min(1,o1[3]*2+.2));
  ctx.save();ctx.translate(o1[0],o1[1]);ctx.rotate(an);ctx.scale(sc,sc);
  if(rr.k==='sea'){ctx.shadowColor='rgba(244,180,63,.9)';ctx.shadowBlur=10;ctx.fillStyle='#fff';ctx.fill(ship);ctx.shadowBlur=0;ctx.fillStyle='#f4b43f';ctx.fillRect(-6,-1.6,8,3.2)}
  else if(rr.k==='air'){ctx.shadowColor='rgba(200,226,255,.9)';ctx.shadowBlur=10;ctx.fillStyle='#fff';ctx.fill(plane)}
  else if(rr.k==='rail'){ctx.fillStyle='#6ee7d2';ctx.shadowColor='rgba(110,231,210,.9)';ctx.shadowBlur=8;for(var w=0;w<3;w++)ctx.fillRect(-12+w*7,-1.8,6,3.6)}
  else{ctx.fillStyle='#fff';ctx.fillRect(-5,-2,7,4);ctx.fillStyle='#f4b43f';ctx.fillRect(2.4,-2,2.6,4)}
  ctx.restore()}
 /* hubs + labels */
 var fs=Math.max(10.5,Math.min(13.5,R/30));ctx.textBaseline='middle';ctx.direction=AR?'rtl':'ltr';var boxes=[];for(var di=0;di<HUBS.length;di++){proj(HUBS[di].v,0,o2);if(o2[3]>0.08)boxes.push([o2[0]-4,o2[1]-4,8,8])}
 for(var hi=0;hi<HUBS.length;hi++){var h=HUBS[hi];proj(h.v,0,o1);if(o1[3]<=0.08)continue;var dest=h.t!=='o',ap=Math.min(1,(o1[3]-.08)*4)*(RM?1:Math.min(1,Math.max(0,(t-1.2)/1)));if(ap<=0)continue;
  ctx.globalAlpha=ap;if(dest&&h.l){var pu=RM?0:(t*.7+hi*.37)%1;ctx.strokeStyle='rgba(244,180,63,'+(1-pu)*.7+')';ctx.lineWidth=1;ctx.beginPath();ctx.arc(o1[0],o1[1],2.5+pu*12,0,6.283);ctx.stroke()}
  if(!h.l){ctx.fillStyle=dest?'rgba(255,210,122,.75)':'rgba(255,255,255,.6)';ctx.beginPath();ctx.arc(o1[0],o1[1],1.6,0,6.283);ctx.fill();continue}var gl2=ctx.createRadialGradient(o1[0],o1[1],0,o1[0],o1[1],dest?9:7);gl2.addColorStop(0,dest?'rgba(255,214,130,.9)':'rgba(255,255,255,.8)');gl2.addColorStop(1,'rgba(255,255,255,0)');ctx.fillStyle=gl2;ctx.beginPath();ctx.arc(o1[0],o1[1],dest?9:7,0,6.283);ctx.fill();
  ctx.fillStyle=dest?'#ffd27a':'#fff';ctx.beginPath();ctx.arc(o1[0],o1[1],dest?2.4:1.8,0,6.283);ctx.fill();
  if(h.l&&CALL[h.id]){ctx.font='500 '+fs+'px Readex, system-ui, sans-serif';var ct=AR?h.ar:h.en,cw=ctx.measureText(ct).width,co=CALL[h.id],k2=R/300,ex=o1[0]+co[0]*k2,ey=o1[1]+co[1]*k2,lx=co[0]<0?ex-cw-4:ex+4;ctx.strokeStyle='rgba(255,214,140,.55)';ctx.lineWidth=1;ctx.beginPath();ctx.moveTo(o1[0],o1[1]);ctx.lineTo(ex,ey);ctx.stroke();ctx.fillStyle='rgba(255,232,180,.97)';ctx.textAlign='left';ctx.direction='ltr';ctx.fillText(ct,lx,ey);ctx.direction=AR?'rtl':'ltr';boxes.push([lx,ey-fs*.6,cw,fs*1.2]);continue}
  if(h.l){ctx.font=(dest?'500 ':'400 ')+fs+'px Readex, system-ui, sans-serif';var txt=AR?h.ar:h.en,tw2=ctx.measureText(txt).width,lh=fs*1.25,cand=[[o1[0]+8,o1[1]-lh/2],[o1[0]-8-tw2,o1[1]-lh/2],[o1[0]-tw2/2,o1[1]-lh-7],[o1[0]-tw2/2,o1[1]+7]],placed=null;
  for(var ci=0;ci<cand.length&&!placed;ci++){var bx=cand[ci][0],by=cand[ci][1],hit=false;for(var bi=0;bi<boxes.length;bi++){var B=boxes[bi];if(bx<B[0]+B[2]+3&&bx+tw2+3>B[0]&&by<B[1]+B[3]&&by+lh>B[1]){hit=true;break}}if(!hit)placed=cand[ci]}
  if(placed){boxes.push([placed[0],placed[1],tw2,lh]);ctx.fillStyle=dest?'rgba(255,232,180,.97)':'rgba(225,236,248,.82)';ctx.textAlign='left';ctx.direction='ltr';ctx.fillText(txt,placed[0],placed[1]+lh/2);ctx.direction=AR?'rtl':'ltr'}}}
 ctx.globalAlpha=1;
 /* satellite on an inclined orbit */
 if(!RM)sat.ph+=dt*.22;var sa=sat.ph,sv=[Math.cos(sa),Math.sin(sa)*Math.sin(sat.i),Math.sin(sa)*Math.cos(sat.i)];
 var sx2=CX+R*1.18*sv[0],sy2=CY-R*1.18*sv[1]*.35-R*1.18*sv[2]*.12,front=sv[2]>-.2;
 ctx.strokeStyle='rgba(200,226,255,.12)';ctx.setLineDash([2,6]);ctx.beginPath();ctx.ellipse(CX,CY,R*1.18,R*1.18*.36,-.12,0,6.283);ctx.stroke();ctx.setLineDash([]);
 if(front||Math.hypot(sx2-CX,sy2-CY)>R){ctx.save();ctx.translate(sx2,sy2);ctx.rotate(-.12);ctx.fillStyle='#e8f0f8';ctx.fillRect(-2,-2,4,4);ctx.fillStyle='#4a80ad';ctx.fillRect(-10,-1.4,6,2.8);ctx.fillRect(4,-1.4,6,2.8);ctx.restore()}
 if(vis&&!RM)requestAnimationFrame(frame)}
var vis=true;size();setView();
addEventListener('resize',function(){size();if(RM)frame(performance.now())});
var heroEl=document.querySelector('.hero');
if('IntersectionObserver' in window){new IntersectionObserver(function(es){var was=vis;vis=es[0].isIntersecting;if(vis&&!was&&!RM){last=performance.now();requestAnimationFrame(frame)}}).observe(heroEl)}
(document.fonts&&document.fonts.ready||Promise.resolve()).then(function(){requestAnimationFrame(frame)});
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
