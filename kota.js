/* three.js (c) mrdoob, MIT */
(()=>{var Em=Object.defineProperty;var Dh=(i,t)=>{for(var e in t)Em(i,e,{get:t[e],enumerable:!0})};var Nh=7.45*Math.PI/2,hr=22+Nh,Dn=4*hr,kh=[[1,0],[0,1],[-1,0],[0,-1]];function ur(i,t){i=(i%Dn+Dn)%Dn;let e=Math.floor(i/hr)%4,n=i-e*hr,[s,r]=kh[e],a,o;if(n<=22)a=n-11,o=-(11+7.45);else{let l=(n-22)/7.45-Math.PI/2;a=11+Math.cos(l)*7.45,o=-11+Math.sin(l)*7.45}return t.x=a*s-o*r,t.z=a*r+o*s,t}function bs(i,t){let e=0;Math.abs(i)>Math.abs(t)?e=i>0?1:3:e=t>0?2:0;let[n,s]=kh[e],r=i*n+t*s,a=-i*s+t*n;return r<=11?e*hr+Math.max(0,r+11):e*hr+22+Math.max(0,Math.min(Nh,(Math.atan2(a+11,r-11)+Math.PI/2)*7.45))}var ac={x:0,z:0};function Uh(i,t,e,n){if(ur(bs(e.x,e.z),ac),Math.hypot(ac.x-e.x,ac.z-e.z)>5)return e;let s=bs(i,t);if(ur(s,n),Math.hypot(n.x-i,n.z-t)>3.5)return n;let r=bs(e.x,e.z)-s;return r<-8?r+=Dn:r>Dn-8&&(r-=Dn),Math.abs(r)<5?e:ur(s+Math.sign(r)*4,n)}var pf=0,zc=1,mf=2;var Vr=1,gf=2,Ws=3,Hi=0,ke=1,ln=2,os=0,Xs=1,Bc=2,Gc=3,Vc=4,xf=5;var ls=100,_f=101,yf=102,vf=103,Mf=104,bf=200,Sf=201,wf=202,Af=203,Hc=204,Wc=205,Tf=206,Ef=207,Rf=208,Cf=209,If=210,Pf=211,Lf=212,Df=213,Nf=214,ro=0,ao=1,oo=2,Os=3,lo=4,co=5,uo=6,ho=7,Oo=0,kf=1,Uf=2,ai=0,Xc=1,qc=2,Yc=3,jc=4,Zc=5,Jc=6,$c=7;var Kc=300,Ti=301,Wi=302,Hr=303,Wr=304,fo=1e3,ti=1001,po=1002,Ae=1003,zo=1004;var Qc=1005;var nn=1006,Ff=1007;var cs=1008;var cn=1009,tu=1010,eu=1011,qs=1012,Bo=1013,Wn=1014,mn=1015,Xn=1016,Go=1017,Vo=1018,us=1020,nu=35902,iu=35899,su=1021,ru=1022,qn=1023,ni=1026,oi=1027,Ho=1028,Wo=1029,Xi=1030,Xo=1031;var qo=1033,Xr=33776,qr=33777,Yr=33778,jr=33779,Yo=35840,jo=35841,Zo=35842,Jo=35843,$o=36196,Ko=37492,Qo=37496,tl=37488,el=37489,Zr=37490,nl=37491,il=37808,sl=37809,rl=37810,al=37811,ol=37812,ll=37813,cl=37814,ul=37815,hl=37816,fl=37817,dl=37818,pl=37819,ml=37820,gl=37821,xl=36492,_l=36494,yl=36495,vl=36283,Ml=36284,Jr=36285,bl=36286;var _r=2300,mo=2301,io=2302,Pc=2303,Lc=2400,Dc=2401,Nc=2402;var Of=3200;var Sl=0,zf=1,Ei="",He="srgb",yr="srgb-linear",vr="linear",oe="srgb";var so=7680;var Bf=519,Gf=512,Vf=513,Hf=514,au=515,Wf=516,Xf=517,ou=518,lu=519,qf=35044,An=35048;var cu="300 es",bn=2e3,zs=2001;function Rm(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}var Cm={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array!="undefined"&&(Cm.Float16Array=Float16Array);function Im(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function Mr(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Yf(){let i=Mr("canvas");return i.style.display="block",i}var Fh={},Bs=null;function uu(...i){let t="THREE."+i.shift();Bs?Bs("log",t,...i):console.log(t,...i)}function jf(i){let t=i[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=i[1];e&&e.isStackTrace?i[0]+=" "+e.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function Ot(...i){i=jf(i);let t="THREE."+i.shift();if(Bs)Bs("warn",t,...i);else{let e=i[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...i)}}function Ut(...i){i=jf(i);let t="THREE."+i.shift();if(Bs)Bs("error",t,...i);else{let e=i[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...i)}}function ei(...i){let t=i.join(" ");t in Fh||(Fh[t]=!0,Ot(...i))}function Zf(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}var Jf={[ro]:ro,[oo]:uo,[lo]:lo,[Os]:co,[ao]:ao,[uo]:oo,[ho]:ho,[co]:Os},ii=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let s=n[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}},Je=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var oc=Math.PI/180,go=180/Math.PI;function $r(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Je[i&255]+Je[i>>8&255]+Je[i>>16&255]+Je[i>>24&255]+"-"+Je[t&255]+Je[t>>8&255]+"-"+Je[t>>16&15|64]+Je[t>>24&255]+"-"+Je[e&63|128]+Je[e>>8&255]+"-"+Je[e>>16&255]+Je[e>>24&255]+Je[n&255]+Je[n>>8&255]+Je[n>>16&255]+Je[n>>24&255]).toLowerCase()}function ie(i,t,e){return Math.max(t,Math.min(e,i))}function Pm(i,t){return(i%t+t)%t}function lc(i,t,e){return(1-e)*i+e*t}function wl(i){return Math.pow(2,Math.floor(Math.log2(i)))}function hu(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Lm(i,t){if(t.constructor===Float32Array||typeof Float16Array!="undefined"&&t.constructor===Float16Array)return i;let e=hu(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/e,-1)}function Dm(i,t){if(t.constructor===Float32Array||typeof Float16Array!="undefined"&&t.constructor===Float16Array)return i;let e=hu(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*e)}var gu=class gu{constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=ie(this.x,t.x,e.x),this.y=ie(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=ie(this.x,t,e),this.y=ie(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ie(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(ie(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*n-a*s+t.x,this.y=r*s+a*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};gu.prototype.isVector2=!0;var qt=gu,wn=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,a,o){let l=n[s+0],c=n[s+1],u=n[s+2],h=n[s+3],f=r[a+0],d=r[a+1],m=r[a+2],y=r[a+3];if(h!==y||l!==f||c!==d||u!==m){let x=l*f+c*d+u*m+h*y;x<0&&(f=-f,d=-d,m=-m,y=-y,x=-x);let g=1-o;if(x<.9995){let _=Math.acos(x),R=Math.sin(_);g=Math.sin(g*_)/R,o=Math.sin(o*_)/R,l=l*g+f*o,c=c*g+d*o,u=u*g+m*o,h=h*g+y*o}else{l=l*g+f*o,c=c*g+d*o,u=u*g+m*o,h=h*g+y*o;let _=1/Math.sqrt(l*l+c*c+u*u+h*h);l*=_,c*=_,u*=_,h*=_}}t[e]=l,t[e+1]=c,t[e+2]=u,t[e+3]=h}static multiplyQuaternionsFlat(t,e,n,s,r,a){let o=n[s],l=n[s+1],c=n[s+2],u=n[s+3],h=r[a],f=r[a+1],d=r[a+2],m=r[a+3];return t[e]=o*m+u*h+l*d-c*f,t[e+1]=l*m+u*f+c*h-o*d,t[e+2]=c*m+u*d+o*f-l*h,t[e+3]=u*m-o*h-l*f-c*d,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,a=t._order,o=Math.cos,l=Math.sin,c=o(n/2),u=o(s/2),h=o(r/2),f=l(n/2),d=l(s/2),m=l(r/2);switch(a){case"XYZ":this._x=f*u*h+c*d*m,this._y=c*d*h-f*u*m,this._z=c*u*m+f*d*h,this._w=c*u*h-f*d*m;break;case"YXZ":this._x=f*u*h+c*d*m,this._y=c*d*h-f*u*m,this._z=c*u*m-f*d*h,this._w=c*u*h+f*d*m;break;case"ZXY":this._x=f*u*h-c*d*m,this._y=c*d*h+f*u*m,this._z=c*u*m+f*d*h,this._w=c*u*h-f*d*m;break;case"ZYX":this._x=f*u*h-c*d*m,this._y=c*d*h+f*u*m,this._z=c*u*m-f*d*h,this._w=c*u*h+f*d*m;break;case"YZX":this._x=f*u*h+c*d*m,this._y=c*d*h+f*u*m,this._z=c*u*m-f*d*h,this._w=c*u*h-f*d*m;break;case"XZY":this._x=f*u*h-c*d*m,this._y=c*d*h-f*u*m,this._z=c*u*m+f*d*h,this._w=c*u*h+f*d*m;break;default:Ot("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],a=e[1],o=e[5],l=e[9],c=e[2],u=e[6],h=e[10],f=n+o+h;if(f>0){let d=.5/Math.sqrt(f+1);this._w=.25/d,this._x=(u-l)*d,this._y=(r-c)*d,this._z=(a-s)*d}else if(n>o&&n>h){let d=2*Math.sqrt(1+n-o-h);this._w=(u-l)/d,this._x=.25*d,this._y=(s+a)/d,this._z=(r+c)/d}else if(o>h){let d=2*Math.sqrt(1+o-n-h);this._w=(r-c)/d,this._x=(s+a)/d,this._y=.25*d,this._z=(l+u)/d}else{let d=2*Math.sqrt(1+h-n-o);this._w=(a-s)/d,this._x=(r+c)/d,this._y=(l+u)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(ie(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,o=e._x,l=e._y,c=e._z,u=e._w;return this._x=n*u+a*o+s*c-r*l,this._y=s*u+a*l+r*o-n*c,this._z=r*u+a*c+n*l-s*o,this._w=a*u-n*o-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,o=this.dot(t);o<0&&(n=-n,s=-s,r=-r,a=-a,o=-o);let l=1-e;if(o<.9995){let c=Math.acos(o),u=Math.sin(c);l=Math.sin(l*c)/u,e=Math.sin(e*c)/u,this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this._onChangeCallback()}else this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},xu=class xu{constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Oh.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Oh.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,a=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,a=t.y,o=t.z,l=t.w,c=2*(a*s-o*n),u=2*(o*e-r*s),h=2*(r*n-a*e);return this.x=e+l*c+a*h-o*u,this.y=n+l*u+o*c-r*h,this.z=s+l*h+r*u-a*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=ie(this.x,t.x,e.x),this.y=ie(this.y,t.y,e.y),this.z=ie(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=ie(this.x,t,e),this.y=ie(this.y,t,e),this.z=ie(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ie(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,a=e.x,o=e.y,l=e.z;return this.x=s*l-r*o,this.y=r*a-n*l,this.z=n*o-s*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return cc.copy(this).projectOnVector(t),this.sub(cc)}reflect(t){return this.sub(cc.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(ie(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};xu.prototype.isVector3=!0;var H=xu,cc=new H,Oh=new wn,_u=class _u{constructor(t,e,n,s,r,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,l,c)}set(t,e,n,s,r,a,o,l,c){let u=this.elements;return u[0]=t,u[1]=s,u[2]=o,u[3]=e,u[4]=r,u[5]=l,u[6]=n,u[7]=a,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],u=n[4],h=n[7],f=n[2],d=n[5],m=n[8],y=s[0],x=s[3],g=s[6],_=s[1],R=s[4],v=s[7],M=s[2],S=s[5],p=s[8];return r[0]=a*y+o*_+l*M,r[3]=a*x+o*R+l*S,r[6]=a*g+o*v+l*p,r[1]=c*y+u*_+h*M,r[4]=c*x+u*R+h*S,r[7]=c*g+u*v+h*p,r[2]=f*y+d*_+m*M,r[5]=f*x+d*R+m*S,r[8]=f*g+d*v+m*p,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],u=t[8];return e*a*u-e*o*c-n*r*u+n*o*l+s*r*c-s*a*l}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],u=t[8],h=u*a-o*c,f=o*l-u*r,d=c*r-a*l,m=e*h+n*f+s*d;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);let y=1/m;return t[0]=h*y,t[1]=(s*c-u*n)*y,t[2]=(o*n-s*a)*y,t[3]=f*y,t[4]=(u*e-s*l)*y,t[5]=(s*r-o*e)*y,t[6]=d*y,t[7]=(n*l-c*e)*y,t[8]=(a*e-n*r)*y,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*a+c*o)+a+t,-s*c,s*l,-s*(-c*a+l*o)+o+e,0,0,1),this}scale(t,e){return ei("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(uc.makeScale(t,e)),this}rotate(t){return ei("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(uc.makeRotation(-t)),this}translate(t,e){return ei("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(uc.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}};_u.prototype.isMatrix3=!0;var zt=_u,uc=new zt,zh=new zt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Bh=new zt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Nm(){let i={enabled:!0,workingColorSpace:yr,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===oe&&(s.r=vi(s.r),s.g=vi(s.g),s.b=vi(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===oe&&(s.r=Fs(s.r),s.g=Fs(s.g),s.b=Fs(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Ei?vr:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[yr]:{primaries:t,whitePoint:n,transfer:vr,toXYZ:zh,fromXYZ:Bh,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:He},outputColorSpaceConfig:{drawingBufferColorSpace:He}},[He]:{primaries:t,whitePoint:n,transfer:oe,toXYZ:zh,fromXYZ:Bh,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:He}}}),i}var ne=Nm();function vi(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Fs(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Ss,xo=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement=="undefined")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{Ss===void 0&&(Ss=Mr("canvas")),Ss.width=t.width,Ss.height=t.height;let s=Ss.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=Ss}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement!="undefined"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement!="undefined"&&t instanceof HTMLCanvasElement||typeof ImageBitmap!="undefined"&&t instanceof ImageBitmap){let e=Mr("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=vi(r[a]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(vi(e[n]/255)*255):e[n]=vi(e[n]);return{data:e,width:t.width,height:t.height}}else return Ot("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},km=0,Gs=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:km++}),this.uuid=$r(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement!="undefined"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame!="undefined"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(hc(s[a].image)):r.push(hc(s[a]))}else r=hc(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function hc(i){return typeof HTMLImageElement!="undefined"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement!="undefined"&&i instanceof HTMLCanvasElement||typeof ImageBitmap!="undefined"&&i instanceof ImageBitmap?xo.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(Ot("Texture: Unable to serialize Texture."),{})}var Um=0,fc=new H,sn=class i extends ii{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=ti,s=ti,r=nn,a=cs,o=qn,l=cn,c=i.DEFAULT_ANISOTROPY,u=Ei){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Um++}),this.uuid=$r(),this.name="",this.source=new Gs(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new qt(0,0),this.repeat=new qt(1,1),this.center=new qt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new zt,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(fc).x}get height(){return this.source.getSize(fc).y}get depth(){return this.source.getSize(fc).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){Ot(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Ot(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Kc)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case fo:t.x=t.x-Math.floor(t.x);break;case ti:t.x=t.x<0?0:1;break;case po:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case fo:t.y=t.y-Math.floor(t.y);break;case ti:t.y=t.y<0?0:1;break;case po:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};sn.DEFAULT_IMAGE=null;sn.DEFAULT_MAPPING=Kc;sn.DEFAULT_ANISOTROPY=1;var yu=class yu{constructor(t=0,e=0,n=0,s=1){this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*e+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*e+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*e+a[7]*n+a[11]*s+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){let e=ie(t.w,-1,1);this.w=2*Math.acos(e);let n=Math.sqrt(1-e*e);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/n,this.y=t.y/n,this.z=t.z/n),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,l=t.elements,c=l[0],u=l[4],h=l[8],f=l[1],d=l[5],m=l[9],y=l[2],x=l[6],g=l[10];if(Math.abs(u-f)<.01&&Math.abs(h-y)<.01&&Math.abs(m-x)<.01){if(Math.abs(u+f)<.1&&Math.abs(h+y)<.1&&Math.abs(m+x)<.1&&Math.abs(c+d+g-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let R=(c+1)/2,v=(d+1)/2,M=(g+1)/2,S=(u+f)/4,p=(h+y)/4,E=(m+x)/4;return R>v&&R>M?R<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(R),s=S/n,r=p/n):v>M?v<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(v),n=S/s,r=E/s):M<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(M),n=p/r,s=E/r),this.set(n,s,r,e),this}let _=Math.sqrt((x-m)*(x-m)+(h-y)*(h-y)+(f-u)*(f-u));return Math.abs(_)<.001&&(_=1),this.x=(x-m)/_,this.y=(h-y)/_,this.z=(f-u)/_,this.w=Math.acos((c+d+g-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=ie(this.x,t.x,e.x),this.y=ie(this.y,t.y,e.y),this.z=ie(this.z,t.z,e.z),this.w=ie(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=ie(this.x,t,e),this.y=ie(this.y,t,e),this.z=ie(this.z,t,e),this.w=ie(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ie(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};yu.prototype.isVector4=!0;var de=yu,_o=class extends ii{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:nn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new de(0,0,t,e),this.scissorTest=!1,this.viewport=new de(0,0,t,e),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new sn({width:t,height:e,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:nn,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let r=0,a=this.textures.length;r<a;r++){let o=this.textures[r],l=o.images?o.images[0]:o.image;l.width=t,l.height=e,l.depth=n,o.isData3DTexture!==!0&&(o.isArrayTexture=l.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=t,s.image.height=e,s.image.depth=n),this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new Gs(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},dn=class extends _o{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},br=class extends sn{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Ae,this.minFilter=Ae,this.wrapR=ti,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var yo=class extends sn{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Ae,this.minFilter=Ae,this.wrapR=ti,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var Fo=class Fo{constructor(t,e,n,s,r,a,o,l,c,u,h,f,d,m,y,x){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,l,c,u,h,f,d,m,y,x)}set(t,e,n,s,r,a,o,l,c,u,h,f,d,m,y,x){let g=this.elements;return g[0]=t,g[4]=e,g[8]=n,g[12]=s,g[1]=r,g[5]=a,g[9]=o,g[13]=l,g[2]=c,g[6]=u,g[10]=h,g[14]=f,g[3]=d,g[7]=m,g[11]=y,g[15]=x,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Fo().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,n=t.elements,s=1/ws.setFromMatrixColumn(t,0).length(),r=1/ws.setFromMatrixColumn(t,1).length(),a=1/ws.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*a,e[9]=n[9]*a,e[10]=n[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(s),c=Math.sin(s),u=Math.cos(r),h=Math.sin(r);if(t.order==="XYZ"){let f=a*u,d=a*h,m=o*u,y=o*h;e[0]=l*u,e[4]=-l*h,e[8]=c,e[1]=d+m*c,e[5]=f-y*c,e[9]=-o*l,e[2]=y-f*c,e[6]=m+d*c,e[10]=a*l}else if(t.order==="YXZ"){let f=l*u,d=l*h,m=c*u,y=c*h;e[0]=f+y*o,e[4]=m*o-d,e[8]=a*c,e[1]=a*h,e[5]=a*u,e[9]=-o,e[2]=d*o-m,e[6]=y+f*o,e[10]=a*l}else if(t.order==="ZXY"){let f=l*u,d=l*h,m=c*u,y=c*h;e[0]=f-y*o,e[4]=-a*h,e[8]=m+d*o,e[1]=d+m*o,e[5]=a*u,e[9]=y-f*o,e[2]=-a*c,e[6]=o,e[10]=a*l}else if(t.order==="ZYX"){let f=a*u,d=a*h,m=o*u,y=o*h;e[0]=l*u,e[4]=m*c-d,e[8]=f*c+y,e[1]=l*h,e[5]=y*c+f,e[9]=d*c-m,e[2]=-c,e[6]=o*l,e[10]=a*l}else if(t.order==="YZX"){let f=a*l,d=a*c,m=o*l,y=o*c;e[0]=l*u,e[4]=y-f*h,e[8]=m*h+d,e[1]=h,e[5]=a*u,e[9]=-o*u,e[2]=-c*u,e[6]=d*h+m,e[10]=f-y*h}else if(t.order==="XZY"){let f=a*l,d=a*c,m=o*l,y=o*c;e[0]=l*u,e[4]=-h,e[8]=c*u,e[1]=f*h+y,e[5]=a*u,e[9]=d*h-m,e[2]=m*h-d,e[6]=o*u,e[10]=y*h+f}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Fm,t,Om)}lookAt(t,e,n){let s=this.elements;return hn.subVectors(t,e),hn.lengthSq()===0&&(hn.z=1),hn.normalize(),Di.crossVectors(n,hn),Di.lengthSq()===0&&(Math.abs(n.z)===1?hn.x+=1e-4:hn.z+=1e-4,hn.normalize(),Di.crossVectors(n,hn)),Di.normalize(),Ca.crossVectors(hn,Di),s[0]=Di.x,s[4]=Ca.x,s[8]=hn.x,s[1]=Di.y,s[5]=Ca.y,s[9]=hn.y,s[2]=Di.z,s[6]=Ca.z,s[10]=hn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],u=n[1],h=n[5],f=n[9],d=n[13],m=n[2],y=n[6],x=n[10],g=n[14],_=n[3],R=n[7],v=n[11],M=n[15],S=s[0],p=s[4],E=s[8],k=s[12],I=s[1],z=s[5],V=s[9],F=s[13],q=s[2],D=s[6],G=s[10],O=s[14],Z=s[3],J=s[7],nt=s[11],Mt=s[15];return r[0]=a*S+o*I+l*q+c*Z,r[4]=a*p+o*z+l*D+c*J,r[8]=a*E+o*V+l*G+c*nt,r[12]=a*k+o*F+l*O+c*Mt,r[1]=u*S+h*I+f*q+d*Z,r[5]=u*p+h*z+f*D+d*J,r[9]=u*E+h*V+f*G+d*nt,r[13]=u*k+h*F+f*O+d*Mt,r[2]=m*S+y*I+x*q+g*Z,r[6]=m*p+y*z+x*D+g*J,r[10]=m*E+y*V+x*G+g*nt,r[14]=m*k+y*F+x*O+g*Mt,r[3]=_*S+R*I+v*q+M*Z,r[7]=_*p+R*z+v*D+M*J,r[11]=_*E+R*V+v*G+M*nt,r[15]=_*k+R*F+v*O+M*Mt,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],a=t[1],o=t[5],l=t[9],c=t[13],u=t[2],h=t[6],f=t[10],d=t[14],m=t[3],y=t[7],x=t[11],g=t[15],_=l*d-c*f,R=o*d-c*h,v=o*f-l*h,M=a*d-c*u,S=a*f-l*u,p=a*h-o*u;return e*(y*_-x*R+g*v)-n*(m*_-x*M+g*S)+s*(m*R-y*M+g*p)-r*(m*v-y*S+x*p)}determinantAffine(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[1],a=t[5],o=t[9],l=t[2],c=t[6],u=t[10];return e*(a*u-o*c)-n*(r*u-o*l)+s*(r*c-a*l)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],u=t[8],h=t[9],f=t[10],d=t[11],m=t[12],y=t[13],x=t[14],g=t[15],_=e*o-n*a,R=e*l-s*a,v=e*c-r*a,M=n*l-s*o,S=n*c-r*o,p=s*c-r*l,E=u*y-h*m,k=u*x-f*m,I=u*g-d*m,z=h*x-f*y,V=h*g-d*y,F=f*g-d*x,q=_*F-R*V+v*z+M*I-S*k+p*E;if(q===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let D=1/q;return t[0]=(o*F-l*V+c*z)*D,t[1]=(s*V-n*F-r*z)*D,t[2]=(y*p-x*S+g*M)*D,t[3]=(f*S-h*p-d*M)*D,t[4]=(l*I-a*F-c*k)*D,t[5]=(e*F-s*I+r*k)*D,t[6]=(x*v-m*p-g*R)*D,t[7]=(u*p-f*v+d*R)*D,t[8]=(a*V-o*I+c*E)*D,t[9]=(n*I-e*V-r*E)*D,t[10]=(m*S-y*v+g*_)*D,t[11]=(h*v-u*S-d*_)*D,t[12]=(o*k-a*z-l*E)*D,t[13]=(e*z-n*k+s*E)*D,t[14]=(y*R-m*M-x*_)*D,t[15]=(u*M-h*R+f*_)*D,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,a=t.x,o=t.y,l=t.z,c=r*a,u=r*o;return this.set(c*a+n,c*o-s*l,c*l+s*o,0,c*o+s*l,u*o+n,u*l-s*a,0,c*l-s*o,u*l+s*a,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,a){return this.set(1,n,r,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,a=e._y,o=e._z,l=e._w,c=r+r,u=a+a,h=o+o,f=r*c,d=r*u,m=r*h,y=a*u,x=a*h,g=o*h,_=l*c,R=l*u,v=l*h,M=n.x,S=n.y,p=n.z;return s[0]=(1-(y+g))*M,s[1]=(d+v)*M,s[2]=(m-R)*M,s[3]=0,s[4]=(d-v)*S,s[5]=(1-(f+g))*S,s[6]=(x+_)*S,s[7]=0,s[8]=(m+R)*p,s[9]=(x-_)*p,s[10]=(1-(f+y))*p,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),e.identity(),this;let a=ws.set(s[0],s[1],s[2]).length(),o=ws.set(s[4],s[5],s[6]).length(),l=ws.set(s[8],s[9],s[10]).length();r<0&&(a=-a),Nn.copy(this);let c=1/a,u=1/o,h=1/l;return Nn.elements[0]*=c,Nn.elements[1]*=c,Nn.elements[2]*=c,Nn.elements[4]*=u,Nn.elements[5]*=u,Nn.elements[6]*=u,Nn.elements[8]*=h,Nn.elements[9]*=h,Nn.elements[10]*=h,e.setFromRotationMatrix(Nn),n.x=a,n.y=o,n.z=l,this}makePerspective(t,e,n,s,r,a,o=bn,l=!1){let c=this.elements,u=2*r/(e-t),h=2*r/(n-s),f=(e+t)/(e-t),d=(n+s)/(n-s),m,y;if(l)m=r/(a-r),y=a*r/(a-r);else if(o===bn)m=-(a+r)/(a-r),y=-2*a*r/(a-r);else if(o===zs)m=-a/(a-r),y=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=u,c[4]=0,c[8]=f,c[12]=0,c[1]=0,c[5]=h,c[9]=d,c[13]=0,c[2]=0,c[6]=0,c[10]=m,c[14]=y,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,s,r,a,o=bn,l=!1){let c=this.elements,u=2/(e-t),h=2/(n-s),f=-(e+t)/(e-t),d=-(n+s)/(n-s),m,y;if(l)m=1/(a-r),y=a/(a-r);else if(o===bn)m=-2/(a-r),y=-(a+r)/(a-r);else if(o===zs)m=-1/(a-r),y=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=u,c[4]=0,c[8]=0,c[12]=f,c[1]=0,c[5]=h,c[9]=0,c[13]=d,c[2]=0,c[6]=0,c[10]=m,c[14]=y,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}};Fo.prototype.isMatrix4=!0;var le=Fo,ws=new H,Nn=new le,Fm=new H(0,0,0),Om=new H(1,1,1),Di=new H,Ca=new H,hn=new H,Gh=new le,Vh=new wn,zn=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],u=s[9],h=s[2],f=s[6],d=s[10];switch(e){case"XYZ":this._y=Math.asin(ie(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-u,d),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-ie(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(o,d),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-h,r),this._z=0);break;case"ZXY":this._x=Math.asin(ie(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-h,d),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-ie(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(f,d),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(ie(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-h,r)):(this._x=0,this._y=Math.atan2(o,d));break;case"XZY":this._z=Math.asin(-ie(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-u,d),this._y=0);break;default:Ot("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Gh.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Gh,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Vh.setFromEuler(this),this.setFromQuaternion(Vh,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};zn.DEFAULT_ORDER="XYZ";var Sr=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},zm=0,Hh=new H,As=new wn,mi=new le,Ia=new H,fr=new H,Bm=new H,Gm=new wn,Wh=new H(1,0,0),Xh=new H(0,1,0),qh=new H(0,0,1),Yh={type:"added"},Vm={type:"removed"},Ts={type:"childadded",child:null},dc={type:"childremoved",child:null},pc=!0,mc=!0,ue=class i extends ii{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:zm++}),this.uuid=$r(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new H,e=new zn,n=new wn,s=new H(1,1,1);function r(){n.setFromEuler(e,!1)}function a(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new le},normalMatrix:{value:new zt}}),this.matrix=new le,this.matrixWorld=new le,this.matrixAutoUpdate=pc,this.matrixWorldAutoUpdate=mc,this.matrixWorldNeedsUpdate=!1,this.layers=new Sr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return As.setFromAxisAngle(t,e),this.quaternion.multiply(As),this}rotateOnWorldAxis(t,e){return As.setFromAxisAngle(t,e),this.quaternion.premultiply(As),this}rotateX(t){return this.rotateOnAxis(Wh,t)}rotateY(t){return this.rotateOnAxis(Xh,t)}rotateZ(t){return this.rotateOnAxis(qh,t)}translateOnAxis(t,e){return Hh.copy(t).applyQuaternion(this.quaternion),this.position.add(Hh.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Wh,t)}translateY(t){return this.translateOnAxis(Xh,t)}translateZ(t){return this.translateOnAxis(qh,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(mi.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Ia.copy(t):Ia.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),fr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?mi.lookAt(fr,Ia,this.up):mi.lookAt(Ia,fr,this.up),this.quaternion.setFromRotationMatrix(mi),s&&(mi.extractRotation(s.matrixWorld),As.setFromRotationMatrix(mi),this.quaternion.premultiply(As.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(Ut("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Yh),Ts.child=t,this.dispatchEvent(Ts),Ts.child=null):Ut("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Vm),dc.child=t,this.dispatchEvent(dc),dc.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),mi.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),mi.multiply(t.parent.matrixWorld)),t.applyMatrix4(mi),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Yh),Ts.child=t,this.dispatchEvent(Ts),Ts.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(fr,t,Bm),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(fr,Gm,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,n=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*n-r[8]*s,r[13]+=n-r[1]*e-r[5]*n-r[9]*s,r[14]+=s-r[2]*e-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,n)}return n}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(t))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){let h=l[c];r(t.shapes,h)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(t.materials,this.material[l]));s.material=o}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(t.animations,l))}}if(e){let o=a(t.geometries),l=a(t.materials),c=a(t.textures),u=a(t.images),h=a(t.shapes),f=a(t.skeletons),d=a(t.animations),m=a(t.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),u.length>0&&(n.images=u),h.length>0&&(n.shapes=h),f.length>0&&(n.skeletons=f),d.length>0&&(n.animations=d),m.length>0&&(n.nodes=m)}return n.object=s,n;function a(o){let l=[];for(let c in o){let u=o[c];delete u.metadata,l.push(u)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return ei('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),pc}static set DEFAULT_MATRIX_AUTO_UPDATE(t){ei('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),pc=t}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return ei('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),mc}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(t){ei('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),mc=t}};ue.DEFAULT_UP=new H(0,1,0);var ae=class extends ue{constructor(){super(),this.isGroup=!0,this.type="Group"}},Hm={type:"move"},Vs=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new ae,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new ae,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new H,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new H),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new ae,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new H,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new H,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){a=!0;for(let y of t.hand.values()){let x=e.getJointPose(y,n),g=this._getHandJoint(c,y);x!==null&&(g.matrix.fromArray(x.transform.matrix),g.matrix.decompose(g.position,g.quaternion,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=x.radius),g.visible=x!==null}let u=c.joints["index-finger-tip"],h=c.joints["thumb-tip"],f=u.position.distanceTo(h.position),d=.02,m=.005;c.inputState.pinching&&f>d+m?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&f<=d-m&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));o!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Hm)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new ae;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},$f={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},kn={h:0,s:0,l:0},Qi={h:0,s:0,l:0};function gc(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var Et=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=He){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,ne.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=ne.workingColorSpace){return this.r=t,this.g=e,this.b=n,ne.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=ne.workingColorSpace){if(t=Pm(t,1),e=ie(e,0,1),n=ie(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,a=2*n-r;this.r=gc(a,r,t+1/3),this.g=gc(a,r,t),this.b=gc(a,r,t-1/3)}return ne.colorSpaceToWorking(this,s),this}setStyle(t,e=He){function n(r){r!==void 0&&parseFloat(r)<1&&Ot("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:Ot("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);Ot("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=He){let n=$f[t.toLowerCase()];return n!==void 0?this.setHex(n,e):Ot("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=vi(t.r),this.g=vi(t.g),this.b=vi(t.b),this}copyLinearToSRGB(t){return this.r=Fs(t.r),this.g=Fs(t.g),this.b=Fs(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=He){return ne.workingToColorSpace($e.copy(this),t),Math.round(ie($e.r*255,0,255))*65536+Math.round(ie($e.g*255,0,255))*256+Math.round(ie($e.b*255,0,255))}getHexString(t=He){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=ne.workingColorSpace){ne.workingToColorSpace($e.copy(this),e);let n=$e.r,s=$e.g,r=$e.b,a=Math.max(n,s,r),o=Math.min(n,s,r),l,c,u=(o+a)/2;if(o===a)l=0,c=0;else{let h=a-o;switch(c=u<=.5?h/(a+o):h/(2-a-o),a){case n:l=(s-r)/h+(s<r?6:0);break;case s:l=(r-n)/h+2;break;case r:l=(n-s)/h+4;break}l/=6}return t.h=l,t.s=c,t.l=u,t}getRGB(t,e=ne.workingColorSpace){return ne.workingToColorSpace($e.copy(this),e),t.r=$e.r,t.g=$e.g,t.b=$e.b,t}getStyle(t=He){ne.workingToColorSpace($e.copy(this),t);let e=$e.r,n=$e.g,s=$e.b;return t!==He?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(kn),this.setHSL(kn.h+t,kn.s+e,kn.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(kn),t.getHSL(Qi),kn.s===0&&(kn.h=Qi.h),Qi.s===0&&(Qi.h=kn.h);let n=lc(kn.h,Qi.h,e),s=lc(kn.s,Qi.s,e),r=lc(kn.l,Qi.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},$e=new Et;Et.NAMES=$f;var wr=class i{constructor(t,e=1,n=1e3){this.isFog=!0,this.name="",this.color=new Et(t),this.near=e,this.far=n}clone(){return new i(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},Ar=class extends ue{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new zn,this.environmentIntensity=1,this.environmentRotation=new zn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},Un=new H,gi=new H,xc=new H,xi=new H,Es=new H,Rs=new H,jh=new H,_c=new H,yc=new H,vc=new H,Mc=new de,bc=new de,Sc=new de,Tr=class i{constructor(t=new H,e=new H,n=new H){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),Un.subVectors(t,e),s.cross(Un);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){Un.subVectors(s,e),gi.subVectors(n,e),xc.subVectors(t,e);let a=Un.dot(Un),o=Un.dot(gi),l=Un.dot(xc),c=gi.dot(gi),u=gi.dot(xc),h=a*c-o*o;if(h===0)return r.set(0,0,0),null;let f=1/h,d=(c*l-o*u)*f,m=(a*u-o*l)*f;return r.set(1-d-m,m,d)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,xi)===null?!1:xi.x>=0&&xi.y>=0&&xi.x+xi.y<=1}static getInterpolation(t,e,n,s,r,a,o,l){return this.getBarycoord(t,e,n,s,xi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,xi.x),l.addScaledVector(a,xi.y),l.addScaledVector(o,xi.z),l)}static getInterpolatedAttribute(t,e,n,s,r,a){return Mc.setScalar(0),bc.setScalar(0),Sc.setScalar(0),Mc.fromBufferAttribute(t,e),bc.fromBufferAttribute(t,n),Sc.fromBufferAttribute(t,s),a.setScalar(0),a.addScaledVector(Mc,r.x),a.addScaledVector(bc,r.y),a.addScaledVector(Sc,r.z),a}static isFrontFacing(t,e,n,s){return Un.subVectors(n,e),gi.subVectors(t,e),Un.cross(gi).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Un.subVectors(this.c,this.b),gi.subVectors(this.a,this.b),Un.cross(gi).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,a,o;Es.subVectors(s,n),Rs.subVectors(r,n),_c.subVectors(t,n);let l=Es.dot(_c),c=Rs.dot(_c);if(l<=0&&c<=0)return e.copy(n);yc.subVectors(t,s);let u=Es.dot(yc),h=Rs.dot(yc);if(u>=0&&h<=u)return e.copy(s);let f=l*h-u*c;if(f<=0&&l>=0&&u<=0&&l-u>0)return a=l/(l-u),e.copy(n).addScaledVector(Es,a);vc.subVectors(t,r);let d=Es.dot(vc),m=Rs.dot(vc);if(m>=0&&d<=m)return e.copy(r);let y=d*c-l*m;if(y<=0&&c>=0&&m<=0)return o=c/(c-m),e.copy(n).addScaledVector(Rs,o);let x=u*m-d*h;if(x<=0&&h-u>=0&&d-m>=0)return jh.subVectors(r,s),o=(h-u)/(h-u+(d-m)),e.copy(s).addScaledVector(jh,o);let g=1/(x+y+f);return a=y*g,o=f*g,e.copy(n).addScaledVector(Es,a).addScaledVector(Rs,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},si=class{constructor(t=new H(1/0,1/0,1/0),e=new H(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(Fn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(Fn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=Fn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,Fn):Fn.fromBufferAttribute(r,a),Fn.applyMatrix4(t.matrixWorld),this.expandByPoint(Fn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Pa.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Pa.copy(n.boundingBox)),Pa.applyMatrix4(t.matrixWorld),this.union(Pa)}let s=t.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return t.isEmpty()?!1:(this.clampPoint(t.center,Fn),Fn.distanceToSquared(t.center)<=t.radius*t.radius)}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty()||(this.getCenter(dr),La.subVectors(this.max,dr),Cs.subVectors(t.a,dr),Is.subVectors(t.b,dr),Ps.subVectors(t.c,dr),!wc(Wm,Cs,Is,Ps,La)))return!1;Ni.subVectors(Is,Cs),ki.subVectors(Ps,Is),ts.subVectors(Cs,Ps);let e=[0,-Ni.z,Ni.y,0,-ki.z,ki.y,0,-ts.z,ts.y,Ni.z,0,-Ni.x,ki.z,0,-ki.x,ts.z,0,-ts.x,-Ni.y,Ni.x,0,-ki.y,ki.x,0,-ts.y,ts.x,0];return wc(e,Cs,Is,Ps,La)?(Da.crossVectors(Ni,ki),e=[Da.x,Da.y,Da.z],wc(e,Cs,Is,Ps,La)):!1}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Fn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Fn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(_i[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),_i[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),_i[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),_i[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),_i[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),_i[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),_i[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),_i[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(_i),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},_i=[new H,new H,new H,new H,new H,new H,new H,new H],Fn=new H,Pa=new si,Cs=new H,Is=new H,Ps=new H,Ni=new H,ki=new H,ts=new H,dr=new H,La=new H,Da=new H,es=new H,Wm=[1,0,0,0,1,0,0,0,1];function wc(i,t,e,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){es.fromArray(i,r);let o=s.x*Math.abs(es.x)+s.y*Math.abs(es.y)+s.z*Math.abs(es.z),l=t.dot(es),c=e.dot(es),u=n.dot(es);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>o)return!1}return!0}var Ie=new H,Na=new qt,Xm=0,Sn=class extends ii{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Xm++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=qf,this.updateRanges=[],this.gpuType=mn,this.version=0,this._normalizationScale=t!==void 0?hu(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Na.fromBufferAttribute(this,e),Na.applyMatrix3(t),this.setXY(e,Na.x,Na.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Ie.fromBufferAttribute(this,e),Ie.applyMatrix3(t),this.setXYZ(e,Ie.x,Ie.y,Ie.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Ie.fromBufferAttribute(this,e),Ie.applyMatrix4(t),this.setXYZ(e,Ie.x,Ie.y,Ie.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Ie.fromBufferAttribute(this,e),Ie.applyNormalMatrix(t),this.setXYZ(e,Ie.x,Ie.y,Ie.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Ie.fromBufferAttribute(this,e),Ie.transformDirection(t),this.setXYZ(e,Ie.x,Ie.y,Ie.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):Lm(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):Dm(t,this.array)}},Er=class extends Sn{constructor(t,e,n){super(new Int8Array(t),e,n)}};var ss=class extends Sn{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var Rr=class extends Sn{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var Ht=class extends Sn{constructor(t,e,n){super(new Float32Array(t),e,n)}},qm=new si,pr=new H,Ac=new H,Mi=class{constructor(t=new H,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):qm.setFromPoints(t).getCenter(n);let s=0;for(let r=0,a=t.length;r<a;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return this.radius>=0&&t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){if(this.isEmpty()||t.isEmpty())return!1;let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;pr.subVectors(t,this.center);let e=pr.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(pr,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Ac.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(pr.copy(t.center).add(Ac)),this.expandByPoint(pr.copy(t.center).sub(Ac))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},Ym=0,Mn=new le,Tc=new ue,Ls=new H,fn=new si,mr=new si,Kn=new H,ka=new H,Ua=new H,be=class i extends ii{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Ym++}),this.uuid=$r(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Rm(t)?Rr:ss)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new zt().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return Mn.makeRotationFromQuaternion(t),this.applyMatrix4(Mn),this}rotateX(t){return Mn.makeRotationX(t),this.applyMatrix4(Mn),this}rotateY(t){return Mn.makeRotationY(t),this.applyMatrix4(Mn),this}rotateZ(t){return Mn.makeRotationZ(t),this.applyMatrix4(Mn),this}translate(t,e,n){return Mn.makeTranslation(t,e,n),this.applyMatrix4(Mn),this}scale(t,e,n){return Mn.makeScale(t,e,n),this.applyMatrix4(Mn),this}lookAt(t){return Tc.lookAt(t),Tc.updateMatrix(),this.applyMatrix4(Tc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ls).negate(),this.translate(Ls.x,Ls.y,Ls.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let a=t[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Ht(n,3))}else{let n=Math.min(t.length,e.count);for(let s=0;s<n;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&Ot("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new si);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Ut("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new H(-1/0,-1/0,-1/0),new H(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];fn.setFromBufferAttribute(r),this.morphTargetsRelative?(ka.addVectors(this.boundingBox.min,fn.min),Ua.addVectors(this.boundingBox.max,fn.max),this.boundingBox.expandByPoint(ka),this.boundingBox.expandByPoint(Ua)):(this.boundingBox.expandByPoint(fn.min),this.boundingBox.expandByPoint(fn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Ut('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Mi);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Ut("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new H,1/0);return}if(t){let n=this.boundingSphere.center;if(fn.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let o=e[r];mr.setFromBufferAttribute(o),this.morphTargetsRelative?(ka.addVectors(fn.min,mr.min),Ua.addVectors(fn.max,mr.max),fn.expandByPoint(ka),fn.expandByPoint(Ua)):(fn.expandByPoint(mr.min),fn.expandByPoint(mr.max))}fn.getCenter(n);let s=0;for(let r=0,a=t.count;r<a;r++)Kn.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(Kn));if(e)for(let r=0,a=e.length;r<a;r++){let o=e[r],l=this.morphTargetsRelative;for(let c=0,u=o.count;c<u;c++)Kn.fromBufferAttribute(o,c),l&&(Ls.fromBufferAttribute(t,c),Kn.add(Ls)),s=Math.max(s,n.distanceToSquared(Kn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&Ut('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){Ut("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new Sn(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));let o=[],l=[],c=new Uint8Array(n.count);for(let k=0;k<n.count;k++)o[k]=new H,l[k]=new H;let u=new H,h=new H,f=new H,d=new qt,m=new qt,y=new qt,x=new H,g=new H;function _(k,I,z){c[k]=c[I]=c[z]=1,u.fromBufferAttribute(n,k),h.fromBufferAttribute(n,I),f.fromBufferAttribute(n,z),d.fromBufferAttribute(r,k),m.fromBufferAttribute(r,I),y.fromBufferAttribute(r,z),h.sub(u),f.sub(u),m.sub(d),y.sub(d);let V=1/(m.x*y.y-y.x*m.y);isFinite(V)&&(x.copy(h).multiplyScalar(y.y).addScaledVector(f,-m.y).multiplyScalar(V),g.copy(f).multiplyScalar(m.x).addScaledVector(h,-y.x).multiplyScalar(V),o[k].add(x),o[I].add(x),o[z].add(x),l[k].add(g),l[I].add(g),l[z].add(g))}let R=this.groups;R.length===0&&(R=[{start:0,count:t.count}]);for(let k=0,I=R.length;k<I;++k){let z=R[k],V=z.start,F=z.count;for(let q=V,D=Math.min(t.count,V+F);q<D;q+=3)_(t.getX(q+0),t.getX(q+1),t.getX(q+2))}let v=new H,M=new H,S=new H,p=new H;function E(k){S.fromBufferAttribute(s,k),p.copy(S);let I=o[k];v.copy(I),v.sub(S.multiplyScalar(S.dot(I))).normalize(),v.lengthSq()===0&&(Math.abs(p.x)<.9?v.set(1,0,0):v.set(0,1,0),v.crossVectors(p,v).normalize()),M.crossVectors(p,I);let V=M.dot(l[k])<0?-1:1;a.setXYZW(k,v.x,v.y,v.z,V)}for(let k=0,I=n.count;k<I;++k)c[k]&&E(k);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new Sn(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let f=0,d=n.count;f<d;f++)n.setXYZ(f,0,0,0);let s=new H,r=new H,a=new H,o=new H,l=new H,c=new H,u=new H,h=new H;if(t)for(let f=0,d=t.count;f<d;f+=3){let m=t.getX(f+0),y=t.getX(f+1),x=t.getX(f+2);s.fromBufferAttribute(e,m),r.fromBufferAttribute(e,y),a.fromBufferAttribute(e,x),u.subVectors(a,r),h.subVectors(s,r),u.cross(h),o.fromBufferAttribute(n,m),l.fromBufferAttribute(n,y),c.fromBufferAttribute(n,x),o.add(u),l.add(u),c.add(u),n.setXYZ(m,o.x,o.y,o.z),n.setXYZ(y,l.x,l.y,l.z),n.setXYZ(x,c.x,c.y,c.z)}else for(let f=0,d=e.count;f<d;f+=3)s.fromBufferAttribute(e,f+0),r.fromBufferAttribute(e,f+1),a.fromBufferAttribute(e,f+2),u.subVectors(a,r),h.subVectors(s,r),u.cross(h),n.setXYZ(f+0,u.x,u.y,u.z),n.setXYZ(f+1,u.x,u.y,u.z),n.setXYZ(f+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Kn.fromBufferAttribute(t,e),Kn.normalize(),t.setXYZ(e,Kn.x,Kn.y,Kn.z)}toNonIndexed(){function t(o,l){let c=o.array,u=o.itemSize,h=o.normalized,f=new c.constructor(l.length*u),d=0,m=0;for(let y=0,x=l.length;y<x;y++){o.isInterleavedBufferAttribute?d=l[y]*o.data.stride+o.offset:d=l[y]*u;for(let g=0;g<u;g++)f[m++]=c[d++]}return new Sn(f,u,h)}if(this.index===null)return Ot("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=t(l,n);e.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let u=0,h=c.length;u<h;u++){let f=c[u],d=t(f,n);l.push(d)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let c=n[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],u=[];for(let h=0,f=c.length;h<f;h++){let d=c[h];u.push(d.toJSON(t.data))}u.length>0&&(s[l]=u,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let s=t.attributes;for(let c in s){let u=s[c];this.setAttribute(c,u.clone(e))}let r=t.morphAttributes;for(let c in r){let u=[],h=r[c];for(let f=0,d=h.length;f<d;f++)u.push(h[f].clone(e));this.morphAttributes[c]=u}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let c=0,u=a.length;c<u;c++){let h=a[c];this.addGroup(h.start,h.count,h.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var Ec=new H,jm=new H,Zm=new zt,On=class{constructor(t=new H(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=Ec.subVectors(n,e).cross(jm.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){let s=t.delta(Ec),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let a=-(t.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:e.copy(t.start).addScaledVector(s,a)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||Zm.getNormalMatrix(t),s=this.coplanarPoint(Ec).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},Jm=0,bi=class extends ii{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Jm++}),this.uuid=$r(),this.name="",this.type="Material",this.blending=Xs,this.side=Hi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Hc,this.blendDst=Wc,this.blendEquation=ls,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Et(0,0,0),this.blendAlpha=0,this.depthFunc=Os,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Bf,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=so,this.stencilZFail=so,this.stencilZPass=so,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){Ot(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Ot(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(e){let r=s(t.textures),a=s(t.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new Et().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance===null?1/0:t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n=>new On().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new qt().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new qt().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}};var yi=new H,Rc=new H,Fa=new H,Oa=new H,Cr=class{constructor(t=new H,e=new H(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,yi)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=yi.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(yi.copy(this.origin).addScaledVector(this.direction,e),yi.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){Rc.copy(t).add(e).multiplyScalar(.5),Fa.copy(e).sub(t).normalize(),Oa.copy(this.origin).sub(Rc);let r=t.distanceTo(e)*.5,a=-this.direction.dot(Fa),o=Oa.dot(this.direction),l=-Oa.dot(Fa),c=Oa.lengthSq(),u=Math.abs(1-a*a),h,f,d,m;if(u>0)if(h=a*l-o,f=a*o-l,m=r*u,h>=0)if(f>=-m)if(f<=m){let y=1/u;h*=y,f*=y,d=h*(h+a*f+2*o)+f*(a*h+f+2*l)+c}else f=r,h=Math.max(0,-(a*f+o)),d=-h*h+f*(f+2*l)+c;else f=-r,h=Math.max(0,-(a*f+o)),d=-h*h+f*(f+2*l)+c;else f<=-m?(h=Math.max(0,-(-a*r+o)),f=h>0?-r:Math.min(Math.max(-r,-l),r),d=-h*h+f*(f+2*l)+c):f<=m?(h=0,f=Math.min(Math.max(-r,-l),r),d=f*(f+2*l)+c):(h=Math.max(0,-(a*r+o)),f=h>0?r:Math.min(Math.max(-r,-l),r),d=-h*h+f*(f+2*l)+c);else f=a>0?-r:r,h=Math.max(0,-(a*f+o)),d=-h*h+f*(f+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,h),s&&s.copy(Rc).addScaledVector(Fa,f),d}intersectSphere(t,e){if(t.radius<0)return null;yi.subVectors(t.center,this.origin);let n=yi.dot(this.direction),s=yi.dot(yi)-n*n,r=t.radius*t.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,a,o,l,c=1/this.direction.x,u=1/this.direction.y,h=1/this.direction.z,f=this.origin;return c>=0?(n=(t.min.x-f.x)*c,s=(t.max.x-f.x)*c):(n=(t.max.x-f.x)*c,s=(t.min.x-f.x)*c),u>=0?(r=(t.min.y-f.y)*u,a=(t.max.y-f.y)*u):(r=(t.max.y-f.y)*u,a=(t.min.y-f.y)*u),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),h>=0?(o=(t.min.z-f.z)*h,l=(t.max.z-f.z)*h):(o=(t.max.z-f.z)*h,l=(t.min.z-f.z)*h),n>l||o>s)||((o>n||n!==n)&&(n=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,yi)!==null}intersectTriangle(t,e,n,s,r){let a=this.origin,o=this.direction,l=o.x,c=o.y,u=o.z,h=t.x-a.x,f=t.y-a.y,d=t.z-a.z,m=e.x-a.x,y=e.y-a.y,x=e.z-a.z,g=n.x-a.x,_=n.y-a.y,R=n.z-a.z,v=Math.abs(l),M=Math.abs(c),S=Math.abs(u),p,E,k,I,z,V,F,q,D,G,O,Z;if(v>=M&&v>=S?(k=l,V=h,D=m,Z=g,l>=0?(p=c,E=u,I=f,z=d,F=y,q=x,G=_,O=R):(p=u,E=c,I=d,z=f,F=x,q=y,G=R,O=_)):M>=S?(k=c,V=f,D=y,Z=_,c>=0?(p=u,E=l,I=d,z=h,F=x,q=m,G=R,O=g):(p=l,E=u,I=h,z=d,F=m,q=x,G=g,O=R)):(k=u,V=d,D=x,Z=R,u>=0?(p=l,E=c,I=h,z=f,F=m,q=y,G=g,O=_):(p=c,E=l,I=f,z=h,F=y,q=m,G=_,O=g)),k===0)return null;let J=p/k,nt=E/k,Mt=1/k,bt=I-J*V,Qt=z-nt*V,tt=F-J*D,_t=q-nt*D,wt=G-J*Z,Lt=O-nt*Z,yt=wt*_t-Lt*tt,Xt=bt*Lt-Qt*wt,Re=tt*Qt-_t*bt;if(s){if(yt<0||Xt<0||Re<0)return null}else if((yt<0||Xt<0||Re<0)&&(yt>0||Xt>0||Re>0))return null;let Dt=yt+Xt+Re;if(Dt===0)return null;let ce=Mt*(yt*V+Xt*D+Re*Z);return(Dt>0?ce<0:ce>0)?null:this.at(ce/Dt,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},pe=class extends bi{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Et(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new zn,this.combine=Oo,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},Zh=new le,ns=new Cr,za=new Mi,Jh=new H,Ba=new H,Ga=new H,Va=new H,$h=new H,Kh=new H,Qh=new H,Ha=new qt,Wa=new qt,Xa=new qt,Cc=new de,qa=new de,tf=new H,Ya=new H,Wt=class extends ue{constructor(t=new be,e=new pe){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this.count=t.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){return this.getVertexAttribute("position",t,e)}getVertexAttribute(t,e,n){let s=this.geometry,r=s.attributes[t],a=s.morphAttributes[t],o=s.morphTargetsRelative;n.fromBufferAttribute(r,e);let l=this.morphTargetInfluences;if(a&&l){qa.setScalar(0);for(let c=0,u=a.length;c<u;c++){let h=l[c];h!==0&&(Cc.fromBufferAttribute(a[c],e),o?qa.addScaledVector(Cc,h):qa.addScaledVector(Cc.sub(n),h))}n.add(qa)}return n}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),za.copy(n.boundingSphere),za.applyMatrix4(r),ns.copy(t.ray).recast(t.near),!(za.containsPoint(ns.origin)===!1&&(ns.intersectSphere(za,Jh)===null||ns.origin.distanceToSquared(Jh)>(t.far-t.near)**2))&&(Zh.copy(r).invert(),ns.copy(t.ray).applyMatrix4(Zh),!(n.boundingBox!==null&&ns.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,ns)))}_computeIntersections(t,e,n){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,u=r.attributes.uv1,h=r.attributes.normal,f=r.groups,d=r.drawRange;if(o!==null)if(Array.isArray(a))for(let m=0,y=f.length;m<y;m++){let x=f[m],g=a[x.materialIndex],_=Math.max(x.start,d.start),R=Math.min(o.count,Math.min(x.start+x.count,d.start+d.count));for(let v=_,M=R;v<M;v+=3){let S=o.getX(v),p=o.getX(v+1),E=o.getX(v+2);s=ja(this,g,t,n,c,u,h,S,p,E),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=x.materialIndex,e.push(s))}}else{let m=Math.max(0,d.start),y=Math.min(o.count,d.start+d.count);for(let x=m,g=y;x<g;x+=3){let _=o.getX(x),R=o.getX(x+1),v=o.getX(x+2);s=ja(this,a,t,n,c,u,h,_,R,v),s&&(s.faceIndex=Math.floor(x/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let m=0,y=f.length;m<y;m++){let x=f[m],g=a[x.materialIndex],_=Math.max(x.start,d.start),R=Math.min(l.count,Math.min(x.start+x.count,d.start+d.count));for(let v=_,M=R;v<M;v+=3){let S=v,p=v+1,E=v+2;s=ja(this,g,t,n,c,u,h,S,p,E),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=x.materialIndex,e.push(s))}}else{let m=Math.max(0,d.start),y=Math.min(l.count,d.start+d.count);for(let x=m,g=y;x<g;x+=3){let _=x,R=x+1,v=x+2;s=ja(this,a,t,n,c,u,h,_,R,v),s&&(s.faceIndex=Math.floor(x/3),e.push(s))}}}};function $m(i,t,e,n,s,r,a,o){let l;if(t.side===ke?l=n.intersectTriangle(a,r,s,!0,o):l=n.intersectTriangle(s,r,a,t.side===Hi,o),l===null)return null;Ya.copy(o),Ya.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(Ya);return c<e.near||c>e.far?null:{distance:c,point:Ya.clone(),object:i}}function ja(i,t,e,n,s,r,a,o,l,c){i.getVertexAttribute("position",o,Ba),i.getVertexAttribute("position",l,Ga),i.getVertexAttribute("position",c,Va);let u=$m(i,t,e,n,Ba,Ga,Va,tf);if(u){let h=new H;Tr.getBarycoord(tf,Ba,Ga,Va,h),s&&(i.getVertexAttribute("uv",o,Ha),i.getVertexAttribute("uv",l,Wa),i.getVertexAttribute("uv",c,Xa),u.uv=new qt().addScaledVector(Ha,h.x).addScaledVector(Wa,h.y).addScaledVector(Xa,h.z)),r&&(i.getVertexAttribute("uv1",o,Ha),i.getVertexAttribute("uv1",l,Wa),i.getVertexAttribute("uv1",c,Xa),u.uv1=new qt().addScaledVector(Ha,h.x).addScaledVector(Wa,h.y).addScaledVector(Xa,h.z)),a&&(i.getVertexAttribute("normal",o,$h),i.getVertexAttribute("normal",l,Kh),i.getVertexAttribute("normal",c,Qh),u.normal=new H().addScaledVector($h,h.x).addScaledVector(Kh,h.y).addScaledVector(Qh,h.z),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));let f={a:o,b:l,c,normal:new H,materialIndex:0};Tr.getNormal(Ba,Ga,Va,f.normal),u.face=f,u.barycoord=h}return u}var Ir=class extends sn{constructor(t=null,e=1,n=1,s,r,a,o,l,c=Ae,u=Ae,h,f){super(null,a,o,l,c,u,s,r,h,f),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Pr=class extends Sn{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},Ds=new le,ef=new le,Za=[],nf=new si,Km=new le,gr=new Wt,xr=new Mi,We=class extends Wt{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Pr(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,Km)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new si),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Ds),nf.copy(t.boundingBox).applyMatrix4(Ds),this.boundingBox.union(nf)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Mi),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Ds),xr.copy(t.boundingSphere).applyMatrix4(Ds),this.boundingSphere.union(xr)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,a=t*r+1;for(let o=0;o<n.length;o++)n[o]=s[a+o]}raycast(t,e){let n=this.matrixWorld,s=this.count;if(gr.geometry=this.geometry,gr.material=this.material,gr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),xr.copy(this.boundingSphere),xr.applyMatrix4(n),t.ray.intersectsSphere(xr)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Ds),ef.multiplyMatrices(n,Ds),gr.matrixWorld=ef,gr.raycast(t,Za);for(let a=0,o=Za.length;a<o;a++){let l=Za[a];l.instanceId=r,l.object=this,e.push(l)}Za.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new Pr(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new Ir(new Float32Array(s*this.count),s,this.count,Ho,mn));let r=this.morphTexture.source.data.data,a=0;for(let c=0;c<n.length;c++)a+=n[c];let o=this.geometry.morphTargetsRelative?1:1-a,l=s*t;return r[l]=o,r.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},is=new Mi,Qm=new qt(.5,.5),Ja=new H,Fi=class{constructor(t=new On,e=new On,n=new On,s=new On,r=new On,a=new On){this.planes=[t,e,n,s,r,a]}set(t,e,n,s,r,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=bn,n=!1){let s=this.planes,r=t.elements,a=r[0],o=r[1],l=r[2],c=r[3],u=r[4],h=r[5],f=r[6],d=r[7],m=r[8],y=r[9],x=r[10],g=r[11],_=r[12],R=r[13],v=r[14],M=r[15];if(s[0].setComponents(c-a,d-u,g-m,M-_).normalize(),s[1].setComponents(c+a,d+u,g+m,M+_).normalize(),s[2].setComponents(c+o,d+h,g+y,M+R).normalize(),s[3].setComponents(c-o,d-h,g-y,M-R).normalize(),n)s[4].setComponents(l,f,x,v).normalize(),s[5].setComponents(c-l,d-f,g-x,M-v).normalize();else if(s[4].setComponents(c-l,d-f,g-x,M-v).normalize(),e===bn)s[5].setComponents(c+l,d+f,g+x,M+v).normalize();else if(e===zs)s[5].setComponents(l,f,x,v).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),is.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),is.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(is)}intersectsSprite(t){is.center.set(0,0,0);let e=Qm.distanceTo(t.center);return is.radius=.7071067811865476+e,is.applyMatrix4(t.matrixWorld),this.intersectsSphere(is)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(Ja.x=s.normal.x>0?t.max.x:t.min.x,Ja.y=s.normal.y>0?t.max.y:t.min.y,Ja.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Ja)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},sf=new le,vo=class i{constructor(){this.coordinateSystem=bn,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,n=this._frustums;for(let s=0;s<e.length;s++){let r=e[s];sf.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new Fi),n[s].setFromProjectionMatrix(sf,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,n=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new Fi),e[s].copy(n[s]);return this._count=t._count,this}clone(){return new i().copy(this)}};var Oi=class extends bi{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Et(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},rf=new le,kc=new Cr,$a=new Mi,Ka=new H,rs=class extends ue{constructor(t=new be,e=new Oi){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),$a.copy(n.boundingSphere),$a.applyMatrix4(s),$a.radius+=r,t.ray.intersectsSphere($a)===!1)return;rf.copy(s).invert(),kc.copy(t.ray).applyMatrix4(rf);let o=r/s.getMaxScaleOnAxis(),l=o*o,c=n.index,h=n.attributes.position;if(c!==null){let f=Math.max(0,a.start),d=Math.min(c.count,a.start+a.count);for(let m=f,y=d;m<y;m++){let x=c.getX(m);Ka.fromBufferAttribute(h,x),af(Ka,x,l,s,t,e,this)}}else{let f=Math.max(0,a.start),d=Math.min(h.count,a.start+a.count);for(let m=f,y=d;m<y;m++)Ka.fromBufferAttribute(h,m),af(Ka,m,l,s,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function af(i,t,e,n,s,r,a){let o=kc.distanceSqToPoint(i);if(o<e){let l=new H;kc.closestPointToPoint(i,l),l.applyMatrix4(n);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:a})}}var Lr=class extends sn{constructor(t=[],e=Ti,n,s,r,a,o,l,c,u){super(t,e,n,s,r,a,o,l,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},Si=class extends sn{constructor(t,e,n,s,r,a,o,l,c){super(t,e,n,s,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var wi=class extends sn{constructor(t,e,n=Wn,s,r,a,o=Ae,l=Ae,c,u=ni,h=1){if(u!==ni&&u!==oi)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let f={width:t,height:e,depth:h};super(f,s,r,a,o,l,u,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Gs(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},Dr=class extends wi{constructor(t,e=Wn,n=Ti,s,r,a=Ae,o=Ae,l,c=ni){let u={width:t,height:t,depth:1},h=[u,u,u,u,u,u];super(t,t,e,n,s,r,a,o,l,c),this.image=h,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},Nr=class extends sn{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},Bn=class i extends be{constructor(t=1,e=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],u=[],h=[],f=0,d=0;m("z","y","x",-1,-1,n,e,t,a,r,0),m("z","y","x",1,-1,n,e,-t,a,r,1),m("x","z","y",1,1,t,n,e,s,a,2),m("x","z","y",1,-1,t,n,-e,s,a,3),m("x","y","z",1,-1,t,e,n,s,r,4),m("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new Ht(c,3)),this.setAttribute("normal",new Ht(u,3)),this.setAttribute("uv",new Ht(h,2));function m(y,x,g,_,R,v,M,S,p,E,k){let I=v/p,z=M/E,V=v/2,F=M/2,q=S/2,D=p+1,G=E+1,O=0,Z=0,J=new H;for(let nt=0;nt<G;nt++){let Mt=nt*z-F;for(let bt=0;bt<D;bt++){let Qt=bt*I-V;J[y]=Qt*_,J[x]=Mt*R,J[g]=q,c.push(J.x,J.y,J.z),J[y]=0,J[x]=0,J[g]=S>0?1:-1,u.push(J.x,J.y,J.z),h.push(bt/p),h.push(1-nt/E),O+=1}}for(let nt=0;nt<E;nt++)for(let Mt=0;Mt<p;Mt++){let bt=f+Mt+D*nt,Qt=f+Mt+D*(nt+1),tt=f+(Mt+1)+D*(nt+1),_t=f+(Mt+1)+D*nt;l.push(bt,Qt,_t),l.push(Qt,tt,_t),Z+=6}o.addGroup(d,Z,k),d+=Z,f+=O}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};var kr=class i extends be{constructor(t=1,e=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:s},e=Math.max(3,e);let r=[],a=[],o=[],l=[],c=new H,u=new qt;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let h=0,f=3;h<=e;h++,f+=3){let d=n+h/e*s;c.x=t*Math.cos(d),c.y=t*Math.sin(d),a.push(c.x,c.y,c.z),o.push(0,0,1),u.x=(a[f]/t+1)/2,u.y=(a[f+1]/t+1)/2,l.push(u.x,u.y)}for(let h=1;h<=e;h++)r.push(h,h+1,0);this.setIndex(r),this.setAttribute("position",new Ht(a,3)),this.setAttribute("normal",new Ht(o,3)),this.setAttribute("uv",new Ht(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.segments,t.thetaStart,t.thetaLength)}},zi=class i extends be{constructor(t=1,e=1,n=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let u=[],h=[],f=[],d=[],m=0,y=[],x=n/2,g=0;_(),a===!1&&(t>0&&R(!0),e>0&&R(!1)),this.setIndex(u),this.setAttribute("position",new Ht(h,3)),this.setAttribute("normal",new Ht(f,3)),this.setAttribute("uv",new Ht(d,2));function _(){let v=new H,M=new H,S=0,p=(e-t)/n;for(let E=0;E<=r;E++){let k=[],I=E/r,z=I*(e-t)+t;for(let V=0;V<=s;V++){let F=V/s,q=F*l+o,D=Math.sin(q),G=Math.cos(q);M.x=z*D,M.y=-I*n+x,M.z=z*G,h.push(M.x,M.y,M.z),v.set(D,p,G).normalize(),f.push(v.x,v.y,v.z),d.push(F,1-I),k.push(m++)}y.push(k)}for(let E=0;E<s;E++)for(let k=0;k<r;k++){let I=y[k][E],z=y[k+1][E],V=y[k+1][E+1],F=y[k][E+1];(t>0||k!==0)&&(u.push(I,z,F),S+=3),(e>0||k!==r-1)&&(u.push(z,V,F),S+=3)}c.addGroup(g,S,0),g+=S}function R(v){let M=m,S=new qt,p=new H,E=0,k=v===!0?t:e,I=v===!0?1:-1;for(let V=1;V<=s;V++)h.push(0,x*I,0),f.push(0,I,0),d.push(.5,.5),m++;let z=m;for(let V=0;V<=s;V++){let q=V/s*l+o,D=Math.cos(q),G=Math.sin(q);p.x=k*G,p.y=x*I,p.z=k*D,h.push(p.x,p.y,p.z),f.push(0,I,0),S.x=D*.5+.5,S.y=G*.5*I+.5,d.push(S.x,S.y),m++}for(let V=0;V<s;V++){let F=M+V,q=z+V;v===!0?u.push(q,q+1,F):u.push(q+1,q,F),E+=3}c.addGroup(g,E,v===!0?1:2),g+=E}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},as=class i extends zi{constructor(t=1,e=1,n=32,s=1,r=!1,a=0,o=Math.PI*2){super(0,t,e,n,s,r,a,o),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(t){return new i(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Mo=class i extends be{constructor(t=[],e=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:s};let r=[],a=[];o(s),c(n),u(),this.setAttribute("position",new Ht(r,3)),this.setAttribute("normal",new Ht(r.slice(),3)),this.setAttribute("uv",new Ht(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function o(_){let R=new H,v=new H,M=new H;for(let S=0;S<e.length;S+=3)d(e[S+0],R),d(e[S+1],v),d(e[S+2],M),l(R,v,M,_)}function l(_,R,v,M){let S=M+1,p=[];for(let E=0;E<=S;E++){p[E]=[];let k=_.clone().lerp(v,E/S),I=R.clone().lerp(v,E/S),z=S-E;for(let V=0;V<=z;V++)V===0&&E===S?p[E][V]=k:p[E][V]=k.clone().lerp(I,V/z)}for(let E=0;E<S;E++)for(let k=0;k<2*(S-E)-1;k++){let I=Math.floor(k/2);k%2===0?(f(p[E][I+1]),f(p[E+1][I]),f(p[E][I])):(f(p[E][I+1]),f(p[E+1][I+1]),f(p[E+1][I]))}}function c(_){let R=new H;for(let v=0;v<r.length;v+=3)R.x=r[v+0],R.y=r[v+1],R.z=r[v+2],R.normalize().multiplyScalar(_),r[v+0]=R.x,r[v+1]=R.y,r[v+2]=R.z}function u(){let _=new H;for(let R=0;R<r.length;R+=3){_.x=r[R+0],_.y=r[R+1],_.z=r[R+2];let v=x(_)/2/Math.PI+.5,M=g(_)/Math.PI+.5;a.push(v,1-M)}m(),h()}function h(){for(let _=0;_<a.length;_+=6){let R=a[_+0],v=a[_+2],M=a[_+4],S=Math.max(R,v,M),p=Math.min(R,v,M);S>.9&&p<.1&&(R<.2&&(a[_+0]+=1),v<.2&&(a[_+2]+=1),M<.2&&(a[_+4]+=1))}}function f(_){r.push(_.x,_.y,_.z)}function d(_,R){let v=_*3;R.x=t[v+0],R.y=t[v+1],R.z=t[v+2]}function m(){let _=new H,R=new H,v=new H,M=new H,S=new qt,p=new qt,E=new qt;for(let k=0,I=0;k<r.length;k+=9,I+=6){_.set(r[k+0],r[k+1],r[k+2]),R.set(r[k+3],r[k+4],r[k+5]),v.set(r[k+6],r[k+7],r[k+8]),S.set(a[I+0],a[I+1]),p.set(a[I+2],a[I+3]),E.set(a[I+4],a[I+5]),M.copy(_).add(R).add(v).divideScalar(3);let z=x(M);y(S,I+0,_,z),y(p,I+2,R,z),y(E,I+4,v,z)}}function y(_,R,v,M){M<0&&_.x===1&&(a[R]=_.x-1),v.x===0&&v.z===0&&(a[R]=M/2/Math.PI+.5)}function x(_){return Math.atan2(_.z,-_.x)}function g(_){return Math.atan2(-_.y,Math.sqrt(_.x*_.x+_.z*_.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.vertices,t.indices,t.radius,t.detail)}};var Gn=class i extends Mo{constructor(t=1,e=0){let n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new i(t.radius,t.detail)}};var Vn=class i extends be{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,a=e/2,o=Math.floor(n),l=Math.floor(s),c=o+1,u=l+1,h=t/o,f=e/l,d=[],m=[],y=[],x=[];for(let g=0;g<u;g++){let _=g*f-a;for(let R=0;R<c;R++){let v=R*h-r;m.push(v,-_,0),y.push(0,0,1),x.push(R/o),x.push(1-g/l)}}for(let g=0;g<l;g++)for(let _=0;_<o;_++){let R=_+c*g,v=_+c*(g+1),M=_+1+c*(g+1),S=_+1+c*g;d.push(R,v,S),d.push(v,M,S)}this.setIndex(d),this.setAttribute("position",new Ht(m,3)),this.setAttribute("normal",new Ht(y,3)),this.setAttribute("uv",new Ht(x,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}};var Ai=class i extends be{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let l=Math.min(a+o,Math.PI),c=0,u=[],h=new H,f=new H,d=[],m=[],y=[],x=[];for(let g=0;g<=n;g++){let _=[],R=g/n,v=a+R*o,M=t*Math.cos(v),S=Math.sqrt(t*t-M*M),p=0;g===0&&a===0?p=.5/e:g===n&&l===Math.PI&&(p=-.5/e);for(let E=0;E<=e;E++){let k=E/e,I=s+k*r;h.x=-S*Math.cos(I),h.y=M,h.z=S*Math.sin(I),m.push(h.x,h.y,h.z),f.copy(h).normalize(),y.push(f.x,f.y,f.z),x.push(k+p,1-R),_.push(c++)}u.push(_)}for(let g=0;g<n;g++)for(let _=0;_<e;_++){let R=u[g][_+1],v=u[g][_],M=u[g+1][_],S=u[g+1][_+1];(g!==0||a>0)&&d.push(R,v,S),(g!==n-1||l<Math.PI)&&d.push(v,M,S)}this.setIndex(d),this.setAttribute("position",new Ht(m,3)),this.setAttribute("normal",new Ht(y,3)),this.setAttribute("uv",new Ht(x,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var Hn=class i extends be{constructor(t=1,e=.4,n=12,s=48,r=Math.PI*2,a=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:s,arc:r,thetaStart:a,thetaLength:o},n=Math.floor(n),s=Math.floor(s);let l=[],c=[],u=[],h=[],f=new H,d=new H,m=new H;for(let y=0;y<=n;y++){let x=a+y/n*o;for(let g=0;g<=s;g++){let _=g/s*r;d.x=(t+e*Math.cos(x))*Math.cos(_),d.y=(t+e*Math.cos(x))*Math.sin(_),d.z=e*Math.sin(x),c.push(d.x,d.y,d.z),f.x=t*Math.cos(_),f.y=t*Math.sin(_),m.subVectors(d,f).normalize(),u.push(m.x,m.y,m.z),h.push(g/s),h.push(y/n)}}for(let y=1;y<=n;y++)for(let x=1;x<=s;x++){let g=(s+1)*y+x-1,_=(s+1)*(y-1)+x-1,R=(s+1)*(y-1)+x,v=(s+1)*y+x;l.push(g,_,v),l.push(_,R,v)}this.setIndex(l),this.setAttribute("position",new Ht(c,3)),this.setAttribute("normal",new Ht(u,3)),this.setAttribute("uv",new Ht(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}};function hs(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];if(of(s))s.isRenderTargetTexture?(Ot("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone();else if(Array.isArray(s))if(of(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();t[e][n]=r}else t[e][n]=s.slice();else t[e][n]=s}}return t}function Ke(i){let t={};for(let e=0;e<i.length;e++){let n=hs(i[e]);for(let s in n)t[s]=n[s]}return t}function of(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function tg(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function fu(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:ne.workingColorSpace}var Kf={clone:hs,merge:Ke},eg=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,ng=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,ri=class extends bi{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=eg,this.fragmentShader=ng,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=hs(t.uniforms),this.uniformsGroups=tg(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.linewidth=t.linewidth,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let n in t.uniforms){let s=t.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=e[s.value]||null;break;case"c":this.uniforms[n].value=new Et().setHex(s.value);break;case"v2":this.uniforms[n].value=new qt().fromArray(s.value);break;case"v3":this.uniforms[n].value=new H().fromArray(s.value);break;case"v4":this.uniforms[n].value=new de().fromArray(s.value);break;case"m3":this.uniforms[n].value=new zt().fromArray(s.value);break;case"m4":this.uniforms[n].value=new le().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let n in t.extensions)this.extensions[n]=t.extensions[n];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},bo=class extends ri{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}};var rn=class extends bi{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Et(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Et(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Sl,this.normalScale=new qt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new zn,this.combine=Oo,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.envMapIntensity=t.envMapIntensity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},So=class extends bi{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Of,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},wo=class extends bi{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function Ns(i,t){return!i||i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function Qa(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var Bi=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let a;e:{i:if(!(t<s)){for(let o=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=e[++n],t<s)break t}a=e.length;break e}if(!(t>=r)){let o=e[1];t<o&&(n=2,r=o);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=e[--n-1],t>=r)break t}a=n,n=0;break e}break n}for(;n<a;){let o=n+a>>>1;t<e[o]?a=o:n=o+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let a=0;a!==s;++a)e[a]=n[r+a];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Ao=class extends Bi{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Lc,endingEnd:Lc}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,a=t+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case Dc:r=t,o=2*e-n;break;case Nc:r=s.length-2,o=e+s[r]-s[r+1];break;default:r=t,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case Dc:a=t,l=2*n-e;break;case Nc:a=1,l=n+s[1]-s[0];break;default:a=t-1,l=e}let c=(n-e)*.5,u=this.valueSize;this._weightPrev=c/(e-o),this._weightNext=c/(l-n),this._offsetPrev=r*u,this._offsetNext=a*u}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,u=this._offsetPrev,h=this._offsetNext,f=this._weightPrev,d=this._weightNext,m=(n-e)/(s-e),y=m*m,x=y*m,g=-f*x+2*f*y-f*m,_=(1+f)*x+(-1.5-2*f)*y+(-.5+f)*m+1,R=(-1-d)*x+(1.5+d)*y+.5*m,v=d*x-d*y;for(let M=0;M!==o;++M)r[M]=g*a[u+M]+_*a[c+M]+R*a[l+M]+v*a[h+M];return r}},To=class extends Bi{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,u=(n-e)/(s-e),h=1-u;for(let f=0;f!==o;++f)r[f]=a[c+f]*h+a[l+f]*u;return r}},Eo=class extends Bi{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},Ro=class extends Bi{interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,u=this.inTangents,h=this.outTangents;if(!u||!h){let m=(n-e)/(s-e),y=1-m;for(let x=0;x!==o;++x)r[x]=a[c+x]*y+a[l+x]*m;return r}let f=o*2,d=t-1;for(let m=0;m!==o;++m){let y=a[c+m],x=a[l+m],g=d*f+m*2,_=h[g],R=h[g+1],v=t*f+m*2,M=u[v],S=u[v+1],p=sg(n,e,_,M,s);r[m]=Qf(p,y,R,S,x)}return r}};function Qf(i,t,e,n,s){let r=1-i;return r*r*r*t+3*r*r*i*e+3*r*i*i*n+i*i*i*s}function ig(i,t,e,n,s){let r=1-i;return 3*r*r*(e-t)+6*r*i*(n-e)+3*i*i*(s-n)}function sg(i,t,e,n,s){let r=(i-t)/(s-t);for(let a=0;a<8;a++){let o=Qf(r,t,e,n,s)-i;if(Math.abs(o)<1e-10)break;let l=ig(r,t,e,n,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-o/l))}return r}var pn=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Ns(e,this.TimeBufferType),this.values=Ns(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:Ns(t.times,Array),values:Ns(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s),Qa(t.settings)&&(n.settings={inTangents:Ns(t.settings.inTangents,Array),outTangents:Ns(t.settings.outTangents,Array)})}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new Eo(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new To(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Ao(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new Ro(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case _r:e=this.InterpolantFactoryMethodDiscrete;break;case mo:e=this.InterpolantFactoryMethodLinear;break;case io:e=this.InterpolantFactoryMethodSmooth;break;case Pc:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return Ot("KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return _r;case this.InterpolantFactoryMethodLinear:return mo;case this.InterpolantFactoryMethodSmooth:return io;case this.InterpolantFactoryMethodBezier:return Pc}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t;Qa(this.settings)&&(lf(this.settings.inTangents,t),lf(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t;Qa(this.settings)&&(cf(this.settings.inTangents,t),cf(this.settings.outTangents,t))}return this}trim(t,e){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<t;)++r;for(;a!==-1&&n[a]>e;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(Ut("KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(Ut("KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==r;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){Ut("KeyframeTrack: Time is not a valid number.",this,o,l),t=!1;break}if(a!==null&&a>l){Ut("KeyframeTrack: Out of order keys.",this,o,l,a),t=!1;break}a=l}if(s!==void 0&&Im(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){Ut("KeyframeTrack: Value is not a valid number.",this,o,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===io,r=t.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=t[o],u=t[o+1];if(c!==u&&(o!==1||c!==t[0]))if(s)l=!0;else{let h=o*n,f=h-n,d=h+n;for(let m=0;m!==n;++m){let y=e[h+m];if(y!==e[f+m]||y!==e[d+m]){l=!0;break}}}if(l){if(o!==a){t[a]=t[o];let h=o*n,f=a*n;for(let d=0;d!==n;++d)e[f+d]=e[h+d]}++a}}if(r>0){t[a]=t[r];for(let o=r*n,l=a*n,c=0;c!==n;++c)e[l+c]=e[o+c];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,Qa(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function lf(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]+=t}function cf(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]*=t}pn.prototype.ValueTypeName="";pn.prototype.TimeBufferType=Float32Array;pn.prototype.ValueBufferType=Float32Array;pn.prototype.DefaultInterpolation=mo;var Gi=class extends pn{constructor(t,e,n){super(t,e,n)}};Gi.prototype.ValueTypeName="bool";Gi.prototype.ValueBufferType=Array;Gi.prototype.DefaultInterpolation=_r;Gi.prototype.InterpolantFactoryMethodLinear=void 0;Gi.prototype.InterpolantFactoryMethodSmooth=void 0;var Co=class extends pn{constructor(t,e,n,s){super(t,e,n,s)}};Co.prototype.ValueTypeName="color";var Io=class extends pn{constructor(t,e,n,s){super(t,e,n,s)}};Io.prototype.ValueTypeName="number";var Po=class extends Bi{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-e)/(s-e),c=t*o;for(let u=c+o;c!==u;c+=4)wn.slerpFlat(r,0,a,c-o,a,c,l);return r}},Ur=class extends pn{constructor(t,e,n,s){super(t,e,n,s)}InterpolantFactoryMethodLinear(t){return new Po(this.times,this.values,this.getValueSize(),t)}};Ur.prototype.ValueTypeName="quaternion";Ur.prototype.InterpolantFactoryMethodSmooth=void 0;var Vi=class extends pn{constructor(t,e,n){super(t,e,n)}};Vi.prototype.ValueTypeName="string";Vi.prototype.ValueBufferType=Array;Vi.prototype.DefaultInterpolation=_r;Vi.prototype.InterpolantFactoryMethodLinear=void 0;Vi.prototype.InterpolantFactoryMethodSmooth=void 0;var Lo=class extends pn{constructor(t,e,n,s){super(t,e,n,s)}};Lo.prototype.ValueTypeName="vector";var Do=class{constructor(t,e,n){let s=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(u){o++,r===!1&&s.onStart!==void 0&&s.onStart(u,a,o),r=!0},this.itemEnd=function(u){a++,s.onProgress!==void 0&&s.onProgress(u,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(u){s.onError!==void 0&&s.onError(u)},this.resolveURL=function(u){return u=u.normalize("NFC"),l?l(u):u},this.setURLModifier=function(u){return l=u,this},this.addHandler=function(u,h){return c.push(u,h),this},this.removeHandler=function(u){let h=c.indexOf(u);return h!==-1&&c.splice(h,2),this},this.getHandler=function(u){for(let h=0,f=c.length;h<f;h+=2){let d=c[h],m=c[h+1];if(d.global&&(d.lastIndex=0),d.test(u))return m}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},td=new Do,No=class{constructor(t){this.manager=t!==void 0?t:td,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};No.DEFAULT_MATERIAL_NAME="__DEFAULT";var Fr=class extends ue{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Et(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}},Or=class extends Fr{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(ue.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Et(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){let e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}},Ic=new le,uf=new H,hf=new H,ko=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new qt(512,512),this.mapType=cn,this.map=null,this.mapPass=null,this.matrix=new le,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Fi,this._frameExtents=new qt(1,1),this._viewportCount=1,this._viewports=[new de(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;uf.setFromMatrixPosition(t.matrixWorld),e.position.copy(uf),hf.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(hf),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,n,s){Ic.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),n.setFromProjectionMatrix(Ic,t.coordinateSystem,t.reversedDepth);let r=this._frameExtents,a=s?s.z/r.x:1,o=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;t.coordinateSystem===zs||t.reversedDepth?e.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):e.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),e.multiply(Ic)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this.filterNode=t.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.autoUpdate=this.autoUpdate,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},to=new H,eo=new wn,Qn=new H,zr=class extends ue{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new le,this.projectionMatrix=new le,this.projectionMatrixInverse=new le,this.coordinateSystem=bn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(to,eo,Qn),Qn.x===1&&Qn.y===1&&Qn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(to,eo,Qn.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){let s=super.updateWorldMatrix(t,e,n);return this.matrixWorld.decompose(to,eo,Qn),Qn.x===1&&Qn.y===1&&Qn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(to,eo,Qn.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},Ui=new H,ff=new qt,df=new qt,en=class extends zr{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=go*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(oc*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return go*2*Math.atan(Math.tan(oc*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Ui.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Ui.x,Ui.y).multiplyScalar(-t/Ui.z),Ui.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Ui.x,Ui.y).multiplyScalar(-t/Ui.z)}getViewSize(t,e){return this.getViewBounds(t,ff,df),e.subVectors(df,ff)}setViewOffset(t,e,n,s,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(oc*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,e-=a.offsetY*n/c,s*=a.width/l,n*=a.height/c}let o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var Br=class extends zr{constructor(t=-1,e=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,a=n+t,o=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=u*this.view.offsetY,l=o-u*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},Uc=class extends ko{constructor(){super(new Br(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Gr=class extends Fr{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(ue.DEFAULT_UP),this.updateMatrix(),this.target=new ue,this.shadow=new Uc}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}};var ks=-90,Us=1,Hs=class extends ue{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new en(ks,Us,t,e);s.layers=this.layers,this.add(s);let r=new en(ks,Us,t,e);r.layers=this.layers,this.add(r);let a=new en(ks,Us,t,e);a.layers=this.layers,this.add(a);let o=new en(ks,Us,t,e);o.layers=this.layers,this.add(o);let l=new en(ks,Us,t,e);l.layers=this.layers,this.add(l);let c=new en(ks,Us,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,a,o,l]=e;for(let c of e)this.remove(c);if(t===bn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===zs)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,u]=this.children,h=t.getRenderTarget(),f=t.getActiveCubeFace(),d=t.getActiveMipmapLevel(),m=t.xr.enabled;t.xr.enabled=!1;let y=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let x=!1;t.isWebGLRenderer===!0?x=t.state.buffers.depth.getReversed():x=t.reversedDepthBuffer,t.setRenderTarget(n,0,s),x&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(n,1,s),x&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(n,2,s),x&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(n,3,s),x&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(n,4,s),x&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),n.texture.mipmapsAutoUpdate=y,t.setRenderTarget(n,5,s),x&&t.autoClear===!1&&t.clearDepth(),t.render(e,u),t.setRenderTarget(h,f,d),t.xr.enabled=m,n.texture.needsPMREMUpdate=!0}},Uo=class extends en{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}};var du="\\[\\]\\.:\\/",rg=new RegExp("["+du+"]","g"),pu="[^"+du+"]",ag="[^"+du.replace("\\.","")+"]",og=/((?:WC+[\/:])*)/.source.replace("WC",pu),lg=/(WCOD+)?/.source.replace("WCOD",ag),cg=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",pu),ug=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",pu),hg=new RegExp("^"+og+lg+cg+ug+"$"),fg=["material","materials","bones","map"],no=["__proto__","constructor","prototype"],Fc=class{constructor(t,e,n){let s=n||xe.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},xe=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(rg,"")}static parseTrackName(t){let e=hg.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);fg.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===e||o.uuid===e)return o;let l=n(o.children);if(l)return l}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){Ot("PropertyBinding: No target node found for track: "+this.path+".");return}if(no.includes(n)||no.includes(e.objectIndex)||no.includes(s)||no.includes(r)){Ut("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){Ut("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){Ut("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){Ut("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let u=0;u<t.length;u++)if(t[u].name===c){c=u;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){Ut("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){Ut("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){Ut("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){Ut("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let a=t[s];if(a===void 0){let c=e.nodeName;Ut("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?o=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){Ut("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){Ut("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}if(a[r]===void 0){Ut("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",t);return}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};xe.Composite=Fc;xe.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};xe.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};xe.prototype.GetterByBindingType=[xe.prototype._getValue_direct,xe.prototype._getValue_array,xe.prototype._getValue_arrayElement,xe.prototype._getValue_toArray];xe.prototype.SetterByBindingTypeAndVersioning=[[xe.prototype._setValue_direct,xe.prototype._setValue_direct_setNeedsUpdate,xe.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[xe.prototype._setValue_array,xe.prototype._setValue_array_setNeedsUpdate,xe.prototype._setValue_array_setMatrixWorldNeedsUpdate],[xe.prototype._setValue_arrayElement,xe.prototype._setValue_arrayElement_setNeedsUpdate,xe.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[xe.prototype._setValue_fromArray,xe.prototype._setValue_fromArray_setNeedsUpdate,xe.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var NM=new Float32Array(1);var vu=class vu{constructor(t,e,n,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let n=0;n<4;n++)this.elements[n]=t[n+e];return this}set(t,e,n,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=n,r[3]=s,this}};vu.prototype.isMatrix2=!0;var Oc=vu;function mu(i,t,e,n){let s=dg(n);switch(e){case su:return i*t;case Ho:return i*t/s.components*s.byteLength;case Wo:return i*t/s.components*s.byteLength;case Xi:return i*t*2/s.components*s.byteLength;case Xo:return i*t*2/s.components*s.byteLength;case ru:return i*t*3/s.components*s.byteLength;case qn:return i*t*4/s.components*s.byteLength;case qo:return i*t*4/s.components*s.byteLength;case Xr:case qr:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Yr:case jr:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case jo:case Jo:return Math.max(i,16)*Math.max(t,8)/4;case Yo:case Zo:return Math.max(i,8)*Math.max(t,8)/2;case $o:case Ko:case tl:case el:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Qo:case Zr:case nl:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case il:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case sl:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case rl:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case al:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case ol:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case ll:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case cl:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case ul:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case hl:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case fl:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case dl:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case pl:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case ml:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case gl:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case xl:case _l:case yl:return Math.ceil(i/4)*Math.ceil(t/4)*16;case vl:case Ml:return Math.ceil(i/4)*Math.ceil(t/4)*8;case Jr:case bl:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function dg(i){switch(i){case cn:case tu:return{byteLength:1,components:1};case qs:case eu:case Xn:return{byteLength:2,components:1};case Go:case Vo:return{byteLength:2,components:4};case Wn:case Bo:case mn:return{byteLength:4,components:1};case nu:case iu:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window!="undefined"&&(window.__THREE__?Ot("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function bd(){let i=null,t=!1,e=null,n=null;function s(r,a){n=i.requestAnimationFrame(s),e(r,a)}return{start:function(){t!==!0&&e!==null&&i!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function mg(i){let t=new WeakMap;function e(l,c){let u=l.array,h=l.usage,f=u.byteLength,d=i.createBuffer();i.bindBuffer(c,d),i.bufferData(c,u,h),l.onUploadCallback();let m;if(u instanceof Float32Array)m=i.FLOAT;else if(typeof Float16Array!="undefined"&&u instanceof Float16Array)m=i.HALF_FLOAT;else if(u instanceof Uint16Array)m=i.UNSIGNED_SHORT;else if(u instanceof Int16Array)m=i.SHORT;else if(u instanceof Uint32Array)m=i.UNSIGNED_INT;else if(u instanceof Int32Array)m=i.INT;else if(u instanceof Int8Array)m=i.BYTE;else if(u instanceof Uint8Array)m=i.UNSIGNED_BYTE;else if(u instanceof Uint8ClampedArray)m=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+u);return{buffer:d,type:m,bytesPerElement:u.BYTES_PER_ELEMENT,version:l.version,size:f}}function n(l,c,u){let h=c.array,f=c.updateRanges;if(i.bindBuffer(u,l),f.length===0)i.bufferSubData(u,0,h);else{f.sort(s);let d=0;for(let m=1;m<f.length;m++){let y=f[d],x=f[m];x.start<=y.start+y.count+1?y.count=Math.max(y.count,x.start+x.count-y.start):(++d,f[d]=x)}f.length=d+1;for(let m=0,y=f.length;m<y;m++){let x=f[m];i.bufferSubData(u,x.start*h.BYTES_PER_ELEMENT,h,x.start,x.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(l,c){return l.start-c.start}function r(l){return l.isInterleavedBufferAttribute&&(l=l.data),t.get(l)}function a(l){l.isInterleavedBufferAttribute&&(l=l.data);let c=t.get(l);c&&(i.deleteBuffer(c.buffer),t.delete(l))}function o(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let h=t.get(l);(!h||h.version<l.version)&&t.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let u=t.get(l);if(u===void 0)t.set(l,e(l,c));else if(u.version<l.version){if(u.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(u.buffer,l,c),u.version=l.version}}return{get:r,remove:a,update:o}}var gg=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,xg=`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,_g=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,yg=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,vg=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Mg=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,bg=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	#if defined( STANDARD )
		reflectedLight.indirectDiffuse *= computeMultiBounceOcclusion( ambientOcclusion, material.diffuseContribution );
	#else
		reflectedLight.indirectDiffuse *= ambientOcclusion;
	#endif
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= computeSpecularOcclusion( saturate( dot( geometryClearcoatNormal, geometryViewDir ) ), ambientOcclusion, material.clearcoatRoughness );
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		float specularOcclusion = computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
		reflectedLight.indirectSpecular *= computeMultiBounceOcclusion( specularOcclusion, material.specularColorBlended );
	#endif
#endif`,Sg=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,wg=`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec4 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 );
	}
#endif`,Ag=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Tg=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Eg=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Rg=`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,Cg=`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,Ig=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,Pg=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,Lg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Dg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Ng=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,kg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Ug=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Fg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Og=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec4( 1.0 );
#endif
#ifdef USE_COLOR_ALPHA
	vColor *= color;
#elif defined( USE_COLOR )
	vColor.rgb *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.rgb *= instanceColor.rgb;
#endif
#ifdef USE_BATCHING_COLOR
	vColor *= getBatchingColor( getIndirectIndex( gl_DrawID ) );
#endif`,zg=`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
#define inverseTransformDirection transformDirectionByInverseViewMatrix
vec3 transformNormalByInverseViewMatrix( in vec3 normal, in mat4 viewMatrix ) {
	return normalize( ( vec4( normal, 0.0 ) * viewMatrix ).xyz );
}
vec3 transformDirectionByInverseViewMatrix( in vec3 dir, in mat4 viewMatrix ) {
	return normalize( ( vec4( dir, 0.0 ) * viewMatrix ).xyz );
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,Bg=`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
#endif`,Gg=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Vg=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Hg=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Wg=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Xg="gl_FragColor = linearToOutputTexel( gl_FragColor );",qg=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Yg=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * reflectVec );
		#ifdef ENVMAP_BLENDING_MULTIPLY
			outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_MIX )
			outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_ADD )
			outgoingLight += envColor.xyz * specularStrength * reflectivity;
		#endif
	#endif
#endif`,jg=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Zg=`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,Jg=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,$g=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,Kg=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Qg=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,t0=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,e0=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,n0=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( textureLod( gradientMap, coord, 0.0 ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,i0=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,s0=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,r0=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,a0=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_SUN_LIGHTS > 0
	struct SunLight {
		vec3 direction;
		vec3 color;
	};
	uniform SunLight sunLights[ NUM_SUN_LIGHTS ];
	void getSunLightInfo( const in SunLight sunLight, out IncidentLight light ) {
		light.color = sunLight.color;
		light.direction = sunLight.direction;
		light.visible = true;
	}
#endif
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
	vec3 getHemisphereLightRadiance( const in HemisphereLight hemiLight, const in vec3 radianceVec, const in float roughness ) {
		float alpha = pow2( roughness );
		float t = 2.0 * alpha / ( 1.0 + alpha );
		float dotRL = dot( radianceVec, hemiLight.direction );
		float pixelHalfWidth = 0.5 * length( vec2( dFdx( dotRL ), dFdy( dotRL ) ) );
		float lobeWidth2 = pow2( t ) * ( 1.0 - pow2( dotRL ) );
		float upper = sqrt( pow2( dotRL + pixelHalfWidth ) + lobeWidth2 );
		float lower = sqrt( pow2( dotRL - pixelHalfWidth ) + lobeWidth2 );
		float hemiSpecularWeight = saturate( dotRL / max( upper + lower, 2e-4 ) + 0.5 );
		return mix( hemiLight.groundColor, hemiLight.skyColor, hemiSpecularWeight ) * RECIPROCAL_PI;
	}
#endif
vec3 getIndirectLightRadiance( const in vec3 lookupVec, const in vec3 lookupNormal, const in float roughness ) {
	vec3 radiance = getAmbientLightIrradiance( ambientLightColor ) * RECIPROCAL_PI;
	#if ( NUM_HEMI_LIGHTS > 0 )
		vec3 radianceVec = normalize( mix( lookupVec, lookupNormal, pow4( roughness ) ) );
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			radiance += getHemisphereLightRadiance( hemisphereLights[ i ], radianceVec, roughness );
		}
		#pragma unroll_loop_end
	#endif
	return radiance;
}
#include <lightprobes_pars_fragment>`,o0=`#ifdef USE_ANISOTROPY
	vec3 getAnisotropyBentNormal( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
		vec3 bentNormal = cross( bitangent, viewDir );
		bentNormal = normalize( cross( bentNormal, bitangent ) );
		return normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
	}
#endif
#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * worldNormal, ENVMAP_MAX_LOD );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * reflectVec, roughnessToMip( roughness ) );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_RETROREFLECTION
		vec3 getIBLRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 retroVec = normalize( mix( viewDir, normal, pow4( roughness ) ) );
				retroVec = transformDirectionByInverseViewMatrix( retroVec, viewMatrix );
				vec4 envMapColor = textureLod( envMap, envMapRotation * retroVec, roughnessToMip( roughness ) );
				return envMapColor.rgb * envMapIntensity;
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_PMREM
				return getIBLRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					return getIBLRetroRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,l0=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,c0=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,u0=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,h0=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,f0=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.045 );
material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef USE_DIFFUSE_ROUGHNESS
	float diffuseRoughnessFactor = diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		diffuseRoughnessFactor *= texture2D( diffuseRoughnessMap, vDiffuseRoughnessMapUv ).r;
	#endif
	material.diffuseRoughness = saturate( diffuseRoughnessFactor );
#endif
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor;
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = vec3( 0.04 );
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.045 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_RETROREFLECTION
	material.retroreflectivity = retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.0001, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,d0=`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
	float specularF90;
	float dispersion;
	vec2 dfg;
	vec3 multiScatteringCompensation;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float diffuseRoughness;
	#endif
	#ifdef USE_RETROREFLECTION
		float retroreflectivity;
	#endif
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0Dielectric;
		vec3 iridescenceF0Metallic;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
#ifdef USE_DIFFUSE_ROUGHNESS
	const float EON_EPSILON = 1e-7;
	float FON_DirectionalAlbedo( const in float mu, const in float roughness, const in float A ) {
		float muComp = 1.0 - mu;
		float gOverPi = muComp * ( 0.0571085289 + muComp * ( 0.491881867 + muComp * ( - 0.332181442 + muComp * 0.0714429953 ) ) );
		return A * ( 1.0 + roughness * gOverPi );
	}
	vec3 BRDF_EON( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 diffuseColor, const in float roughness ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return BRDF_Lambert( rho );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float s = dot( lightDir, viewDir ) - dotNL * dotNV;
		float sOverT = ( s > 0.0 ) ? s / max( max( dotNL, dotNV ), EON_EPSILON ) : s;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		vec3 singleScatter = rho * RECIPROCAL_PI * A * ( 1.0 + roughness * sOverT );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		float albedoV = FON_DirectionalAlbedo( dotNV, roughness, A );
		float albedoL = FON_DirectionalAlbedo( dotNL, roughness, A );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		vec3 multiScatter = rhoMultiScatter * RECIPROCAL_PI
			* max( EON_EPSILON, 1.0 - albedoV )
			* max( EON_EPSILON, 1.0 - albedoL )
			/ max( EON_EPSILON, 1.0 - averageAlbedo );
		return singleScatter + multiScatter;
	}
	vec3 EON_DirectionalAlbedo( const in vec3 diffuseColor, const in float roughness, const in float dotNV ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return rho;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		float directionalAlbedo = FON_DirectionalAlbedo( dotNV, roughness, A );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		return rho * directionalAlbedo + rhoMultiScatter * ( 1.0 - directionalAlbedo );
	}
#endif
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		return 0.5 / max( gv + gl, EPSILON );
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = max( material.clearcoatRoughness, 0.045 );
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColorBlended;
	float f90 = material.specularF90;
	float roughness = max( material.roughness, 0.045 );
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float alphaT = max( material.alphaT, alpha );
		float V = V_GGX_SmithCorrelated_Anisotropic( alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transpose( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float rInv = 1.0 / ( roughness + 0.1 );
	float a = -1.9362 + 1.0678 * roughness + 0.4573 * r2 - 0.8469 * rInv;
	float b = -0.6014 + 0.5538 * roughness - 0.4670 * r2 - 0.1255 * rInv;
	float DG = exp( a * dotNV + b );
	return saturate( DG );
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = textureLod( dfgLUT, vec2( roughness, dotNV ), 0.0 ).rg;
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec2 fab, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec2 fab, const in vec3 specularColor, const in float specularF90, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = textureLod( ltc_1, uv, 0.0 );
		vec4 t2 = textureLod( ltc_2, uv, 0.0 );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColorBlended * t2.x + ( material.specularF90 - material.specularColorBlended ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseContribution * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
		#ifdef USE_CLEARCOAT
			vec3 Ncc = geometryClearcoatNormal;
			vec2 uvClearcoat = LTC_Uv( Ncc, viewDir, material.clearcoatRoughness );
			vec4 t1Clearcoat = textureLod( ltc_1, uvClearcoat, 0.0 );
			vec4 t2Clearcoat = textureLod( ltc_2, uvClearcoat, 0.0 );
			mat3 mInvClearcoat = mat3(
				vec3( t1Clearcoat.x, 0, t1Clearcoat.y ),
				vec3(             0, 1,             0 ),
				vec3( t1Clearcoat.z, 0, t1Clearcoat.w )
			);
			vec3 fresnelClearcoat = material.clearcoatF0 * t2Clearcoat.x + ( material.clearcoatF90 - material.clearcoatF0 ) * t2Clearcoat.y;
			clearcoatSpecularDirect += lightColor * fresnelClearcoat * LTC_Evaluate( Ncc, viewDir, position, mInvClearcoat, rectCoords );
		#endif
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
 
 		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
 
 		float sheenAlbedoV = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
 		float sheenAlbedoL = IBLSheenBRDF( geometryNormal, directLight.direction, material.sheenRoughness );
 
 		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * max( sheenAlbedoV, sheenAlbedoL );
 
 		irradiance *= sheenEnergyComp;
 
 	#endif
	vec3 specularBRDF = BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	#ifdef USE_RETROREFLECTION
		vec3 retroViewDir = reflect( - geometryViewDir, geometryNormal );
		vec3 retroSpecularBRDF = BRDF_GGX( directLight.direction, retroViewDir, geometryNormal, material );
		specularBRDF = mix( specularBRDF, retroSpecularBRDF, saturate( material.retroreflectivity ) );
	#endif
	reflectedLight.directSpecular += irradiance * specularBRDF * material.multiScatteringCompensation;
	vec3 halfDir = normalize( directLight.direction + geometryViewDir );
	float dotVH = saturate( dot( geometryViewDir, halfDir ) );
	vec3 F = F_Schlick( material.specularColor, material.specularF90, dotVH );
	#ifdef USE_RETROREFLECTION
		vec3 retroHalfDir = normalize( directLight.direction + retroViewDir );
		float dotRetroVH = saturate( dot( retroViewDir, retroHalfDir ) );
		vec3 retroF = F_Schlick( material.specularColor, material.specularF90, dotRetroVH );
		F = mix( F, retroF, saturate( material.retroreflectivity ) );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		vec3 diffuseBRDF = BRDF_EON( directLight.direction, geometryViewDir, geometryNormal, material.diffuseColor, material.diffuseRoughness ) * ( 1.0 - material.metalness );
	#else
		vec3 diffuseBRDF = BRDF_Lambert( material.diffuseContribution );
	#endif
	reflectedLight.directDiffuse += irradiance * diffuseBRDF * ( 1.0 - F );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScattering, multiScattering );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScattering, multiScattering );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuseAlbedo = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness );
		vec3 diffuse = irradiance * RECIPROCAL_PI * diffuseAlbedo * ( 1.0 - singleScattering - multiScattering );
	#else
		vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - singleScattering - multiScattering );
	#endif
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		sheenSpecularIndirect += irradiance * material.sheenColor * sheenAlbedo * RECIPROCAL_PI;
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		diffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectDiffuse += diffuse;
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	vec3 singleScatteringDielectric = vec3( 0.0 );
	vec3 multiScatteringDielectric = vec3( 0.0 );
	vec3 singleScatteringMetallic = vec3( 0.0 );
	vec3 multiScatteringMetallic = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( material.dfg, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceF0Metallic, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( material.dfg, material.diffuseColor, material.specularF90, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 indirectSpecular = radiance * ( singleScattering + multiScattering );
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}
vec3 computeMultiBounceOcclusion( const in float visibility, const in vec3 albedo ) {
	vec3 a = 2.0404 * albedo - 0.3324;
	vec3 b = - 4.7951 * albedo + 0.6417;
	vec3 c = 2.7552 * albedo + 0.6903;
	return max( vec3( visibility ), ( ( visibility * a + b ) * visibility + c ) * visibility );
}`,p0=`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		vec3 iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		vec3 iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( iridescenceFresnelDielectric, iridescenceFresnelMetallic, material.metalness );
		material.iridescenceF0Dielectric = Schlick_to_F0( iridescenceFresnelDielectric, 1.0, dotNVi );
		material.iridescenceF0Metallic = Schlick_to_F0( iridescenceFresnelMetallic, 1.0, dotNVi );
	}
#endif
#ifdef STANDARD
	float dotNVms = saturate( dot( geometryNormal, geometryViewDir ) );
	material.dfg = textureLod( dfgLUT, vec2( material.roughness, dotNVms ), 0.0 ).rg;
	#if ( NUM_SUN_LIGHTS > 0 || NUM_DIR_LIGHTS > 0 || NUM_POINT_LIGHTS > 0 || NUM_SPOT_LIGHTS > 0 )
		float EssMs = material.dfg.x + material.dfg.y;
		material.multiScatteringCompensation = 1.0 + material.specularColorBlended * ( 1.0 / EssMs - 1.0 );
	#endif
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS ) && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SUN_LIGHTS > 0 ) && defined( RE_Direct )
	SunLight sunLight;
	#if defined( USE_SHADOWMAP ) && NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHTS; i ++ ) {
		sunLight = sunLights[ i ];
		getSunLightInfo( sunLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SUN_LIGHT_SHADOWS )
		sunLightShadow = sunLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getSunShadow( sunShadowMap[ i ], sunLightShadow, UNROLLED_LOOP_INDEX ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_LIGHT_PROBE_GRIDS > 0
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		int probeGrid = - 1;
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( isInsideLightProbeGrid( probeWorldPos, probeWorldNormal, probesMin[ i ], probesMax[ i ], probesResolution[ i ] ) ) probeGrid = UNROLLED_LOOP_INDEX;
		}
		#pragma unroll_loop_end
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal ) * probesIntensity[ i ];
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 radianceNormal = getAnisotropyBentNormal( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 radianceNormal = geometryNormal;
	#endif
	vec3 radiance = getIndirectLightRadiance( reflect( - geometryViewDir, radianceNormal ), radianceNormal, material.roughness );
	#ifdef USE_RETROREFLECTION
		radiance = mix( radiance, getIndirectLightRadiance( geometryViewDir, radianceNormal, material.roughness ), saturate( material.retroreflectivity ) );
	#endif
	vec3 clearcoatRadiance = vec3( 0.0 );
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIndirectLightRadiance( reflect( - geometryViewDir, geometryClearcoatNormal ), geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,m0=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			irradiance += getIBLIrradiance( geometryNormal );
		#endif
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 iblRadiance = getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 iblRadiance = getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_RETROREFLECTION
		#ifdef USE_ANISOTROPY
			vec3 retroIBLRadiance = getIBLAnisotropyRetroRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
		#else
			vec3 retroIBLRadiance = getIBLRetroRadiance( geometryViewDir, geometryNormal, material.roughness );
		#endif
		iblRadiance = mix( iblRadiance, retroIBLRadiance, saturate( material.retroreflectivity ) );
	#endif
	radiance += iblRadiance;
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,g0=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,x0=`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
uniform float probesIntensity[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5 * step( 1.5, probesResolution );
	vec3 margin = spacing * 0.01;
	return all( greaterThanEqual( samplePos, probesMin - margin ) ) && all( lessThanEqual( samplePos, probesMax + margin ) );
}
vec3 getLightProbeGridIrradiance( highp sampler3D probesSH, vec3 probesMin, vec3 probesMax, vec3 probesResolution, vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 probeSpacing = gridRange / res;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.5 / res, 1.0 - 0.5 / res );
	float nz          = res.z;
	float paddedSlices = nz + 2.0;
	float atlasDepth  = 7.0 * paddedSlices;
	float uvZBase     = uvw.z * nz + 1.0;
	vec4 s0 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ), 0.0 );
	vec4 s1 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s2 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s3 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s4 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s5 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s6 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec3 c0 = s0.xyz;
	vec3 c1 = vec3( s0.w, s1.xy );
	vec3 c2 = vec3( s1.zw, s2.x );
	vec3 c3 = s2.yzw;
	vec3 c4 = s3.xyz;
	vec3 c5 = vec3( s3.w, s4.xy );
	vec3 c6 = vec3( s4.zw, s5.x );
	vec3 c7 = s5.yzw;
	vec3 c8 = s6.xyz;
	float x = worldNormal.x, y = worldNormal.y, z = worldNormal.z;
	vec3 result = c0 * 0.886227;
	result += c1 * 2.0 * 0.511664 * y;
	result += c2 * 2.0 * 0.511664 * z;
	result += c3 * 2.0 * 0.511664 * x;
	result += c4 * 2.0 * 0.429043 * x * y;
	result += c5 * 2.0 * 0.429043 * y * z;
	result += c6 * ( 0.743125 * z * z - 0.247708 );
	result += c7 * 2.0 * 0.429043 * x * z;
	result += c8 * 0.429043 * ( x * x - y * y );
	return max( result, vec3( 0.0 ) );
}
#endif`,_0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,y0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,v0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,M0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,b0=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,S0=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,w0=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,A0=`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,T0=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,E0=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,R0=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,C0=`#if defined( USE_MORPHCOLORS )
	#if defined( USE_COLOR_ALPHA )
		vColor *= morphTargetBaseInfluence;
	#elif defined( USE_COLOR )
		vColor.rgb *= morphTargetBaseInfluence;
	#endif
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor.rgb += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,I0=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,P0=`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,L0=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,D0=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#ifdef DOUBLE_SIDED
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#ifdef DOUBLE_SIDED
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,N0=`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#if defined( USE_PACKED_NORMALMAP )
		mapN = vec3( mapN.xy, sqrt( saturate( 1.0 - dot( mapN.xy, mapN.xy ) ) ) );
	#endif
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,k0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,U0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,F0=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,O0=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,z0=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,B0=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,G0=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,V0=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,H0=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,W0=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	#ifdef USE_REVERSED_DEPTH_BUFFER
	
		return depth * ( far - near ) - far;
	#else
		return depth * ( near - far ) - near;
	#endif
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	
	#ifdef USE_REVERSED_DEPTH_BUFFER
		return ( near * far ) / ( ( near - far ) * depth - near );
	#else
		return ( near * far ) / ( ( far - near ) * depth - far );
	#endif
}`,X0=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,q0=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Y0=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,j0=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Z0=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,J0=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,$0=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		#define SUN_LIGHT_CASCADES 2
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#else
			uniform sampler2D sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#endif
		uniform mat4 sunShadowMatrix[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		uniform vec4 sunShadowCascade[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
		struct SunLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SunLightShadow sunLightShadows[ NUM_SUN_LIGHT_SHADOWS ];
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#else
			uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#endif
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#else
			uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#endif
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform samplerCubeShadow pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#elif defined( SHADOWMAP_TYPE_BASIC )
			uniform samplerCube pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#endif
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float interleavedGradientNoise( vec2 position ) {
			return fract( 52.9829189 * fract( dot( position, vec2( 0.06711056, 0.00583715 ) ) ) );
		}
		vec2 vogelDiskSample( int sampleIndex, int samplesCount, float phi ) {
			const float goldenAngle = 2.399963229728653;
			float r = sqrt( ( float( sampleIndex ) + 0.5 ) / float( samplesCount ) );
			float theta = float( sampleIndex ) * goldenAngle + phi;
			return vec2( cos( theta ), sin( theta ) ) * r;
		}
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float getShadow( sampler2DShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				vec2 radius = shadowRadius * texelSize;
				float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
				shadow = (
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 0, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 1, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 2, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 3, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 4, 5, phi ) * radius, shadowCoord.z ) )
				) * 0.2;
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#elif defined( SHADOWMAP_TYPE_VSM )
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 distribution = textureLod( shadowMap, shadowCoord.xy, 0.0 ).rg;
				float mean = distribution.x;
				float variance = distribution.y * distribution.y;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					float hard_shadow = step( mean, shadowCoord.z );
				#else
					float hard_shadow = step( shadowCoord.z, mean );
				#endif
				
				if ( hard_shadow == 1.0 ) {
					shadow = 1.0;
				} else {
					variance = max( variance, 0.0000001 );
					float d = shadowCoord.z - mean;
					float p_max = variance / ( variance + d * d );
					p_max = clamp( ( p_max - 0.3 ) / 0.65, 0.0, 1.0 );
					shadow = max( hard_shadow, p_max );
				}
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#else
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				float depth = textureLod( shadowMap, shadowCoord.xy, 0.0 ).r;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					shadow = step( depth, shadowCoord.z );
				#else
					shadow = step( shadowCoord.z, depth );
				#endif
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#endif
	#if NUM_SUN_LIGHT_SHADOWS > 0
		float getSunShadow(
			#if defined( SHADOWMAP_TYPE_PCF )
				sampler2DShadow shadowMap,
			#else
				sampler2D shadowMap,
			#endif
			SunLightShadow sunLightShadow,
			int shadowIndex
		) {
			vec4 shadowWorldPosition = vec4( vSunShadowWorldPosition.xyz + vSunShadowWorldNormal * sunLightShadow.shadowNormalBias, 1.0 );
			float viewDepth = vSunShadowWorldPosition.w;
			int cascadeOffset = shadowIndex * SUN_LIGHT_CASCADES;
			float shadow = 1.0;
			for ( int i = SUN_LIGHT_CASCADES - 1; i >= 0; i -- ) {
				vec4 cascade = sunShadowCascade[ cascadeOffset + i ];
				if ( viewDepth >= cascade.x && viewDepth < cascade.y ) {
					float cascadeShadow = getShadow(
						shadowMap,
						sunLightShadow.shadowMapSize,
						sunLightShadow.shadowIntensity,
						sunLightShadow.shadowBias,
						sunLightShadow.shadowRadius,
						sunShadowMatrix[ cascadeOffset + i ] * shadowWorldPosition
					);
					shadow = mix( cascadeShadow, shadow, smoothstep( cascade.z, cascade.y, viewDepth ) );
				}
			}
			return shadow;
		}
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	#if defined( SHADOWMAP_TYPE_PCF )
	float getPointShadow( samplerCubeShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 bd3D = normalize( lightToPosition );
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float lightDistance = length( lightToPosition );
			float depthRange = shadowCameraFar - shadowCameraNear;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float depthA = - shadowCameraNear / depthRange - shadowBias;
				float depthB = shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#else
				float depthA = shadowCameraFar / depthRange + shadowBias;
				float depthB = - shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			shadow = 0.0;
			for ( int i = 0; i < 5; i ++ ) {
				vec2 offset = vogelDiskSample( i, 5, phi );
				vec3 direction = bd3D + ( tangent * offset.x + bitangent * offset.y ) * texelSize;
				vec3 absDirection = abs( direction );
				float dp = depthA + depthB / max( max( absDirection.x, absDirection.y ), absDirection.z );
				shadow += texture( shadowMap, vec4( direction, dp ) );
			}
			shadow *= 0.2;
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#elif defined( SHADOWMAP_TYPE_BASIC )
	float getPointShadow( samplerCube shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			float depth = textureLod( shadowMap, bd3D, 0.0 ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,K0=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,Q0=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	#ifdef HAS_NORMAL
		vec3 shadowWorldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
	#else
		vec3 shadowWorldNormal = vec3( 0.0 );
	#endif
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_SUN_LIGHT_SHADOWS > 0
		vSunShadowWorldPosition = vec4( worldPosition.xyz, - mvPosition.z );
		vSunShadowWorldNormal = shadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,tx=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHT_SHADOWS; i ++ ) {
		sunLight = sunLightShadows[ i ];
		shadow *= receiveShadow ? getSunShadow( sunShadowMap[ i ], sunLight, UNROLLED_LOOP_INDEX ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0 && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,ex=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,nx=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,ix=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,sx=`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,rx=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,ax=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,ox=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,lx=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,cx=`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,ux=`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,hx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,fx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	uniform mat3 diffuseRoughnessMapTransform;
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,dx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	vDiffuseRoughnessMapUv = ( diffuseRoughnessMapTransform * vec3( DIFFUSE_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,px=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,mx=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,gx=`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,xx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,_x=`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
#ifndef ENVMAP_TYPE_PMREM
vec3 cubeDirection( int axis, float side, vec2 uv ) {
	vec3 d = vec3( 2.0 * uv - 1.0, side );
	return axis == 0 ? d.zxy : axis == 1 ? d.yzx : d;
}
vec4 sampleBlurred( vec3 direction ) {
	vec3 a = abs( direction );
	int axis = a.x > a.z && a.x > a.y ? 0 : a.z > a.y ? 2 : 1;
	vec3 d = direction / max( max( a.x, a.y ), a.z );
	float side = d[ axis ];
	vec2 uv = 0.5 * ( axis == 0 ? d.yz : axis == 1 ? d.zx : d.xy ) + 0.5;
	float size = float( textureSize( envMap, 0 ).x );
	vec2 p = uv * size - 0.5;
	vec2 i = floor( p );
	vec2 f = p - i;
	vec2 s1 = ( 1.0 + f * ( 3.0 + f * ( 3.0 - 2.0 * f ) ) ) / 6.0;
	vec2 s0 = 1.0 - s1;
	vec2 q = 1.0 - f;
	vec2 t0 = ( i + 0.5 - q * q * q / ( 6.0 * s0 ) ) / size;
	vec2 t1 = ( i + 1.5 + f * f * f / ( 6.0 * s1 ) ) / size;
	return mix(
		mix( textureCube( envMap, cubeDirection( axis, side, t0 ) ), textureCube( envMap, cubeDirection( axis, side, vec2( t1.x, t0.y ) ) ), s1.x ),
		mix( textureCube( envMap, cubeDirection( axis, side, vec2( t0.x, t1.y ) ) ), textureCube( envMap, cubeDirection( axis, side, t1 ) ), s1.x ),
		s1.y
	);
}
#endif
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec3 direction = backgroundRotation * vWorldDirection;
		vec4 texColor;
		if ( backgroundBlurriness > 0.0 ) {
			texColor = sampleBlurred( direction );
		} else {
			texColor = textureCube( envMap, direction );
		}
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,yx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,vx=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Mx=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,bx=`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,Sx=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,wx=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = vec4( dist, 0.0, 0.0, 1.0 );
}`,Ax=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Tx=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Ex=`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,Rx=`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,Cx=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,Ix=`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Px=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Lx=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Dx=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,Nx=`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,kx=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,Ux=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( normalize( normal ) * 0.5 + 0.5, diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,Fx=`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Ox=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,zx=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,Bx=`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DIFFUSE_ROUGHNESS
	uniform float diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		uniform sampler2D diffuseRoughnessMap;
	#endif
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_RETROREFLECTION
	uniform float retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
 
		outgoingLight = outgoingLight + sheenSpecularDirect + sheenSpecularIndirect;
 
 	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Gx=`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Vx=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Hx=`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,Wx=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,Xx=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,qx=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,Yx=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,jx=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,Jt={alphahash_fragment:gg,alphahash_pars_fragment:xg,alphamap_fragment:_g,alphamap_pars_fragment:yg,alphatest_fragment:vg,alphatest_pars_fragment:Mg,aomap_fragment:bg,aomap_pars_fragment:Sg,batching_pars_vertex:wg,batching_vertex:Ag,begin_vertex:Tg,beginnormal_vertex:Eg,bsdfs:Rg,iridescence_fragment:Cg,bumpmap_pars_fragment:Ig,clipping_planes_fragment:Pg,clipping_planes_pars_fragment:Lg,clipping_planes_pars_vertex:Dg,clipping_planes_vertex:Ng,color_fragment:kg,color_pars_fragment:Ug,color_pars_vertex:Fg,color_vertex:Og,common:zg,defaultnormal_vertex:Bg,displacementmap_pars_vertex:Gg,displacementmap_vertex:Vg,emissivemap_fragment:Hg,emissivemap_pars_fragment:Wg,colorspace_fragment:Xg,colorspace_pars_fragment:qg,envmap_fragment:Yg,envmap_common_pars_fragment:jg,envmap_pars_fragment:Zg,envmap_pars_vertex:Jg,envmap_physical_pars_fragment:o0,envmap_vertex:$g,fog_vertex:Kg,fog_pars_vertex:Qg,fog_fragment:t0,fog_pars_fragment:e0,gradientmap_pars_fragment:n0,lightmap_pars_fragment:i0,lights_lambert_fragment:s0,lights_lambert_pars_fragment:r0,lights_pars_begin:a0,lights_toon_fragment:l0,lights_toon_pars_fragment:c0,lights_phong_fragment:u0,lights_phong_pars_fragment:h0,lights_physical_fragment:f0,lights_physical_pars_fragment:d0,lights_fragment_begin:p0,lights_fragment_maps:m0,lights_fragment_end:g0,lightprobes_pars_fragment:x0,logdepthbuf_fragment:_0,logdepthbuf_pars_fragment:y0,logdepthbuf_pars_vertex:v0,logdepthbuf_vertex:M0,map_fragment:b0,map_pars_fragment:S0,map_particle_fragment:w0,map_particle_pars_fragment:A0,metalnessmap_fragment:T0,metalnessmap_pars_fragment:E0,morphinstance_vertex:R0,morphcolor_vertex:C0,morphnormal_vertex:I0,morphtarget_pars_vertex:P0,morphtarget_vertex:L0,normal_fragment_begin:D0,normal_fragment_maps:N0,normal_pars_fragment:k0,normal_pars_vertex:U0,normal_vertex:F0,normalmap_pars_fragment:O0,clearcoat_normal_fragment_begin:z0,clearcoat_normal_fragment_maps:B0,clearcoat_pars_fragment:G0,iridescence_pars_fragment:V0,opaque_fragment:H0,packing:W0,premultiplied_alpha_fragment:X0,project_vertex:q0,dithering_fragment:Y0,dithering_pars_fragment:j0,roughnessmap_fragment:Z0,roughnessmap_pars_fragment:J0,shadowmap_pars_fragment:$0,shadowmap_pars_vertex:K0,shadowmap_vertex:Q0,shadowmask_pars_fragment:tx,skinbase_vertex:ex,skinning_pars_vertex:nx,skinning_vertex:ix,skinnormal_vertex:sx,specularmap_fragment:rx,specularmap_pars_fragment:ax,tonemapping_fragment:ox,tonemapping_pars_fragment:lx,transmission_fragment:cx,transmission_pars_fragment:ux,uv_pars_fragment:hx,uv_pars_vertex:fx,uv_vertex:dx,worldpos_vertex:px,background_vert:mx,background_frag:gx,backgroundCube_vert:xx,backgroundCube_frag:_x,cube_vert:yx,cube_frag:vx,depth_vert:Mx,depth_frag:bx,distance_vert:Sx,distance_frag:wx,equirect_vert:Ax,equirect_frag:Tx,linedashed_vert:Ex,linedashed_frag:Rx,meshbasic_vert:Cx,meshbasic_frag:Ix,meshlambert_vert:Px,meshlambert_frag:Lx,meshmatcap_vert:Dx,meshmatcap_frag:Nx,meshnormal_vert:kx,meshnormal_frag:Ux,meshphong_vert:Fx,meshphong_frag:Ox,meshphysical_vert:zx,meshphysical_frag:Bx,meshtoon_vert:Gx,meshtoon_frag:Vx,points_vert:Hx,points_frag:Wx,shadow_vert:Xx,shadow_frag:qx,sprite_vert:Yx,sprite_frag:jx},ta=class extends dn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new Lr(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},s=new Bn(5,5,5),r=new ri({name:"CubemapFromEquirect",uniforms:hs(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:ke,blending:os});r.uniforms.tEquirect.value=e;let a=new Wt(s,r),o=e.minFilter;return e.minFilter===cs&&(e.minFilter=nn),new Hs(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,n,s);t.setRenderTarget(r)}},El=class{constructor(t,e){this._renderer=t,this._name=e,this._cubeCamera=new Hs(1,10,null),this._boxMesh=new Wt(new Bn(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(t,e){let n;return t.mapping===Ti||t.mapping===Wi?(this._cubemapMaterial===null&&(this._cubemapMaterial=nd(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=ed(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=t,this.render(e,0,n),e}render(t,e,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=t,r.activeMipmapLevel=e;let a=t.width>>e;t.viewport.set(0,0,a,a),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=nd(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=ed(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function Rl(i,t,e){return new ta(i,{minFilter:cs,generateMipmaps:t,type:Xn,colorSpace:yr,depthBuffer:e})}function js(i,t,e){return new ri({name:i,uniforms:t,vertexShader:Jt.cube_vert,fragmentShader:e,side:ke,blending:os,depthTest:!1,depthWrite:!1})}function ed(i){return js(i+"EquirectangularToCubemap",{envMap:{value:null}},`

		varying vec3 vWorldDirection;

		uniform sampler2D envMap;

		#include <common>

		void main() {

			// Average four subpixel samples to preserve small, bright features.
			vec3 direction = normalize( vWorldDirection );
			vec3 dx = dFdx( direction ) * 0.25;
			vec3 dy = dFdy( direction ) * 0.25;

			vec3 color = textureLod( envMap, equirectUv( normalize( direction - dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction - dx + dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx + dy ) ), 0.0 ).rgb;
			gl_FragColor = vec4( color * 0.25, 1.0 );

		}
	`)}function nd(i){return js(i+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var Zx=256,id=256,Jx=512,Su=class{constructor(t){this._cubeMapGenerator=new El(t,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(t,e,n=null){let s=e*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,a=Math.min(Math.max(wl(6/r),16),Zx),o=Math.min(2*a,id),l=2/o,c=2/a,u=Math.max(Math.sqrt(Math.max(r*r-c*c/3-l*l/6,0)),.25*c);n!==null&&n.width!==a&&(n.dispose(),n=null),n===null&&(n=Rl(a,!1,!1),n.texture.minFilter=nn);let h=this._getSourceTarget(t);this._blurMaterial===null&&(this._blurMaterial=$x());let f=this._blurMaterial.uniforms;return f.envMap.value=h.texture,f.falloff.value=-.5/(u*u),f.level.value=Math.log2(h.width/o),f.sourceSize.value=o,f.radius.value=a>16?Math.ceil(4*u/l):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(t){let e=t.image,s=t.mapping===Ti||t.mapping===Wi?e[0].width||e[0].image.width:e.width/8,r=Math.min(Math.max(wl(s),id),Jx);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=Rl(r,!0,!1)),this._cubeMapGenerator.fromTexture(t,this._sourceTarget),this._sourceTarget}};function $x(){return js("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

		#include <common>

		uniform samplerCube envMap;
		uniform float falloff;
		uniform float level;
		uniform int sourceSize;
		uniform int radius;

		varying vec3 vWorldDirection;

		// The texels of a cube map get smaller towards the edges of a face.
		// Taps read a coarser level there, so that they do not skip texels.
		vec3 sampleSource( vec3 tap ) {

			vec3 a = abs( tap );

			float m = max( a.x, max( a.y, a.z ) );

			return textureLod( envMap, tap, m < 1.0 ? level - 2.0 * log2( m ) : level ).rgb;

		}

		void main() {

			vec3 direction = normalize( vWorldDirection );
			float spacing = 2.0 / float( sourceSize );
			vec3 color = vec3( 0.0 );
			float weightSum = 0.0;

			if ( radius > 0 ) {

				vec3 up = abs( direction.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
				vec3 tangent = normalize( cross( up, direction ) );
				vec3 bitangent = cross( direction, tangent );

				// Weight tangent-plane taps by angular Gaussian and solid angle.
				// Uniform bounds prevent loop unrolling.
				int radius2 = radius * radius;

				for ( int i = - radius; i <= radius; i ++ ) {

					int jMax = int( sqrt( float( radius2 - i * i ) + 0.5 ) );
					float ox = float( i ) * spacing;
					vec3 row = direction + ox * tangent;

					for ( int j = 0; j <= jMax; j ++ ) {

						float oy = float( j ) * spacing;
						float r2 = ox * ox + oy * oy;
						float theta = atan( sqrt( r2 ) );
						float invR = inversesqrt( 1.0 + r2 );
						float weight = exp( falloff * theta * theta ) * invR * invR * invR;
						vec3 dy = oy * bitangent;

						color += weight * sampleSource( row + dy );
						weightSum += weight;

						// Mirrored taps share Gaussian and solid angle weights.
						if ( j > 0 ) {

							color += weight * sampleSource( row - dy );
							weightSum += weight;

						}

					}

				}

			} else {

				// Wide blurs pair every texel of the source with its antipode.
				for ( int axis = 0; axis < 3; axis ++ ) {

					for ( int y = 0; y < sourceSize; y ++ ) {

						for ( int x = 0; x < sourceSize; x ++ ) {

							vec2 st = ( vec2( float( x ), float( y ) ) + 0.5 ) * spacing - 1.0;

							vec3 d = axis == 0 ? vec3( 1.0, st ) : axis == 1 ? vec3( st.x, 1.0, st.y ) : vec3( st, 1.0 );
							float r2 = dot( d, d );
							float solidAngle = inversesqrt( r2 * r2 * r2 );
							float theta = acos( clamp( dot( direction, d * inversesqrt( r2 ) ), - 1.0, 1.0 ) );
							float weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, d, level ).rgb;
							weightSum += weight;

							theta = PI - theta;
							weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, - d, level ).rgb;
							weightSum += weight;

						}

					}

				}

			}

			gl_FragColor = vec4( color / weightSum, 1.0 );

		}
	`)}var xt={common:{diffuse:{value:new Et(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new zt},alphaMap:{value:null},alphaMapTransform:{value:new zt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new zt}},envmap:{envMap:{value:null},envMapRotation:{value:new zt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new zt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new zt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new zt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new zt},normalScale:{value:new qt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new zt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new zt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new zt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new zt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Et(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new Et(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new zt},alphaTest:{value:0},uvTransform:{value:new zt}},sprite:{diffuse:{value:new Et(16777215)},opacity:{value:1},center:{value:new qt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new zt},alphaMap:{value:null},alphaMapTransform:{value:new zt},alphaTest:{value:0}}},ci={basic:{uniforms:Ke([xt.common,xt.specularmap,xt.envmap,xt.aomap,xt.lightmap,xt.fog]),vertexShader:Jt.meshbasic_vert,fragmentShader:Jt.meshbasic_frag},lambert:{uniforms:Ke([xt.common,xt.specularmap,xt.envmap,xt.aomap,xt.lightmap,xt.emissivemap,xt.bumpmap,xt.normalmap,xt.displacementmap,xt.fog,xt.lights,{emissive:{value:new Et(0)},envMapIntensity:{value:1}}]),vertexShader:Jt.meshlambert_vert,fragmentShader:Jt.meshlambert_frag},phong:{uniforms:Ke([xt.common,xt.specularmap,xt.envmap,xt.aomap,xt.lightmap,xt.emissivemap,xt.bumpmap,xt.normalmap,xt.displacementmap,xt.fog,xt.lights,{emissive:{value:new Et(0)},specular:{value:new Et(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Jt.meshphong_vert,fragmentShader:Jt.meshphong_frag},standard:{uniforms:Ke([xt.common,xt.envmap,xt.aomap,xt.lightmap,xt.emissivemap,xt.bumpmap,xt.normalmap,xt.displacementmap,xt.roughnessmap,xt.metalnessmap,xt.fog,xt.lights,{emissive:{value:new Et(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Jt.meshphysical_vert,fragmentShader:Jt.meshphysical_frag},toon:{uniforms:Ke([xt.common,xt.aomap,xt.lightmap,xt.emissivemap,xt.bumpmap,xt.normalmap,xt.displacementmap,xt.gradientmap,xt.fog,xt.lights,{emissive:{value:new Et(0)}}]),vertexShader:Jt.meshtoon_vert,fragmentShader:Jt.meshtoon_frag},matcap:{uniforms:Ke([xt.common,xt.bumpmap,xt.normalmap,xt.displacementmap,xt.fog,{matcap:{value:null}}]),vertexShader:Jt.meshmatcap_vert,fragmentShader:Jt.meshmatcap_frag},points:{uniforms:Ke([xt.points,xt.fog]),vertexShader:Jt.points_vert,fragmentShader:Jt.points_frag},dashed:{uniforms:Ke([xt.common,xt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Jt.linedashed_vert,fragmentShader:Jt.linedashed_frag},depth:{uniforms:Ke([xt.common,xt.displacementmap]),vertexShader:Jt.depth_vert,fragmentShader:Jt.depth_frag},normal:{uniforms:Ke([xt.common,xt.bumpmap,xt.normalmap,xt.displacementmap,{opacity:{value:1}}]),vertexShader:Jt.meshnormal_vert,fragmentShader:Jt.meshnormal_frag},sprite:{uniforms:Ke([xt.sprite,xt.fog]),vertexShader:Jt.sprite_vert,fragmentShader:Jt.sprite_frag},background:{uniforms:{uvTransform:{value:new zt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Jt.background_vert,fragmentShader:Jt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new zt}},vertexShader:Jt.backgroundCube_vert,fragmentShader:Jt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Jt.cube_vert,fragmentShader:Jt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Jt.equirect_vert,fragmentShader:Jt.equirect_frag},distance:{uniforms:Ke([xt.common,xt.displacementmap,{referencePosition:{value:new H},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Jt.distance_vert,fragmentShader:Jt.distance_frag},shadow:{uniforms:Ke([xt.lights,xt.fog,{color:{value:new Et(0)},opacity:{value:1}}]),vertexShader:Jt.shadow_vert,fragmentShader:Jt.shadow_frag}};ci.physical={uniforms:Ke([ci.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new zt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new zt},clearcoatNormalScale:{value:new qt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new zt},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new zt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new zt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new zt},sheen:{value:0},sheenColor:{value:new Et(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new zt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new zt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new zt},transmissionSamplerSize:{value:new qt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new zt},attenuationDistance:{value:0},attenuationColor:{value:new Et(0)},specularColor:{value:new Et(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new zt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new zt},anisotropyVector:{value:new qt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new zt}}]),vertexShader:Jt.meshphysical_vert,fragmentShader:Jt.meshphysical_frag};var Al={r:0,b:0,g:0},Kx=new le,Sd=new zt;Sd.set(-1,0,0,0,1,0,0,0,1);function Qx(i,t,e,n,s,r){let a=new Et(0),o=s===!0?0:1,l,c,u=null,h=0,f=null,d=new WeakMap,m=null;function y(M){let S=M.isScene===!0?M.background:null;if(S&&S.isTexture){let p=S.mapping;(p===Ti||p===Wi||p===Hr||p===Wr)&&M.backgroundBlurriness>0&&S.isPMREMTexture===!1?S=x(M):S=t.get(S)}return S}function x(M){let S=M.background,p=d.get(M);p===void 0&&(p={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){p.texture.removeEventListener("dispose",p.onTextureDispose),p.texture=null,p.renderTarget.dispose(),p.renderTarget=null}},d.set(M,p));let E=M.backgroundBlurriness;if(p.texture!==S||p.version!==S.pmremVersion||p.blurriness!==E){let k=S.image;if(!(k&&(S.isCubeTexture===!0?k.length===6&&k.includes(void 0)===!1:k.height>0)))return null;m===null&&(m=new Su(i)),p.renderTarget=m.fromTexture(S,E,p.renderTarget),p.texture!==S&&(p.texture!==null&&p.texture.removeEventListener("dispose",p.onTextureDispose),S.addEventListener("dispose",p.onTextureDispose),p.texture=S),p.version=S.pmremVersion,p.blurriness=E}return p.renderTarget.texture}function g(M){let S=!1,p=y(M);p===null?R(a,o):p&&p.isColor&&(R(p,1),S=!0);let E=i.xr.getEnvironmentBlendMode();E==="additive"?e.buffers.color.setClear(0,0,0,1,r):E==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(i.autoClear||S)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function _(M,S){let p=y(S);p&&p.isCubeTexture?(c===void 0&&(c=new Wt(new Bn(1,1,1),new ri({name:"BackgroundCubeMaterial",uniforms:hs(ci.backgroundCube.uniforms),vertexShader:ci.backgroundCube.vertexShader,fragmentShader:ci.backgroundCube.fragmentShader,side:ke,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(E,k,I){this.matrixWorld.copyPosition(I.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=p,c.material.uniforms.backgroundBlurriness.value=S.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(Kx.makeRotationFromEuler(S.backgroundRotation)).transpose(),p.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(Sd),c.material.toneMapped=ne.getTransfer(p.colorSpace)!==oe,(u!==p||h!==p.version||f!==i.toneMapping)&&(c.material.needsUpdate=!0,u=p,h=p.version,f=i.toneMapping),c.layers.enableAll(),M.unshift(c,c.geometry,c.material,0,0,null)):p&&p.isTexture&&(l===void 0&&(l=new Wt(new Vn(2,2),new ri({name:"BackgroundMaterial",uniforms:hs(ci.background.uniforms),vertexShader:ci.background.vertexShader,fragmentShader:ci.background.fragmentShader,side:Hi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=p,l.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,l.material.toneMapped=ne.getTransfer(p.colorSpace)!==oe,p.matrixAutoUpdate===!0&&p.updateMatrix(),l.material.uniforms.uvTransform.value.copy(p.matrix),(u!==p||h!==p.version||f!==i.toneMapping)&&(l.material.needsUpdate=!0,u=p,h=p.version,f=i.toneMapping),l.layers.enableAll(),M.unshift(l,l.geometry,l.material,0,0,null))}function R(M,S){M.getRGB(Al,fu(i)),e.buffers.color.setClear(Al.r,Al.g,Al.b,S,r)}function v(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),d=new WeakMap,m!==null&&(m.dispose(),m=null)}return{getClearColor:function(){return a},setClearColor:function(M,S=1){a.set(M),o=S,R(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(M){o=M,R(a,o)},render:g,addToRenderList:_,dispose:v}}function t_(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=f(null),r=s,a=!1;function o(z,V,F,q,D){let G=!1,O=h(z,q,F,V);r!==O&&(r=O,c(r.object)),G=d(z,q,F,D),G&&m(z,q,F,D),D!==null&&t.update(D,i.ELEMENT_ARRAY_BUFFER),(G||a)&&(a=!1,v(z,V,F,q),D!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(D).buffer))}function l(){return i.createVertexArray()}function c(z){return i.bindVertexArray(z)}function u(z){return i.deleteVertexArray(z)}function h(z,V,F,q){let D=q.wireframe===!0,G=n[V.id];G===void 0&&(G={},n[V.id]=G);let O=z.isInstancedMesh===!0?z.id:0,Z=G[O];Z===void 0&&(Z={},G[O]=Z);let J=Z[F.id];J===void 0&&(J={},Z[F.id]=J);let nt=J[D];return nt===void 0&&(nt=f(l()),J[D]=nt),nt}function f(z){let V=[],F=[],q=[];for(let D=0;D<e;D++)V[D]=0,F[D]=0,q[D]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:V,enabledAttributes:F,attributeDivisors:q,object:z,attributes:{},index:null}}function d(z,V,F,q){let D=r.attributes,G=V.attributes,O=0,Z=F.getAttributes();for(let J in Z)if(Z[J].location>=0){let Mt=D[J],bt=G[J];if(bt===void 0&&(J==="instanceMatrix"&&z.instanceMatrix&&(bt=z.instanceMatrix),J==="instanceColor"&&z.instanceColor&&(bt=z.instanceColor)),Mt===void 0||Mt.attribute!==bt||bt&&Mt.data!==bt.data)return!0;O++}return r.attributesNum!==O||r.index!==q}function m(z,V,F,q){let D={},G=V.attributes,O=0,Z=F.getAttributes();for(let J in Z)if(Z[J].location>=0){let Mt=G[J];Mt===void 0&&(J==="instanceMatrix"&&z.instanceMatrix&&(Mt=z.instanceMatrix),J==="instanceColor"&&z.instanceColor&&(Mt=z.instanceColor));let bt={};bt.attribute=Mt,Mt&&Mt.data&&(bt.data=Mt.data),D[J]=bt,O++}r.attributes=D,r.attributesNum=O,r.index=q}function y(){let z=r.newAttributes;for(let V=0,F=z.length;V<F;V++)z[V]=0}function x(z){g(z,0)}function g(z,V){let F=r.newAttributes,q=r.enabledAttributes,D=r.attributeDivisors;F[z]=1,q[z]===0&&(i.enableVertexAttribArray(z),q[z]=1),D[z]!==V&&(i.vertexAttribDivisor(z,V),D[z]=V)}function _(){let z=r.newAttributes,V=r.enabledAttributes;for(let F=0,q=V.length;F<q;F++)V[F]!==z[F]&&(i.disableVertexAttribArray(F),V[F]=0)}function R(z,V,F,q,D,G,O){O===!0?i.vertexAttribIPointer(z,V,F,D,G):i.vertexAttribPointer(z,V,F,q,D,G)}function v(z,V,F,q){y();let D=q.attributes,G=F.getAttributes(),O=V.defaultAttributeValues;for(let Z in G){let J=G[Z];if(J.location>=0){let nt=D[Z];if(nt===void 0&&(Z==="instanceMatrix"&&z.instanceMatrix&&(nt=z.instanceMatrix),Z==="instanceColor"&&z.instanceColor&&(nt=z.instanceColor)),nt!==void 0){let Mt=nt.normalized,bt=nt.itemSize,Qt=t.get(nt);if(Qt===void 0)continue;let tt=Qt.buffer,_t=Qt.type,wt=Qt.bytesPerElement,Lt=_t===i.INT||_t===i.UNSIGNED_INT||nt.gpuType===Bo;if(nt.isInterleavedBufferAttribute){let yt=nt.data,Xt=yt.isInterleavedBuffer===!0?yt.stride:yt.itemSize,Re=nt.offset;if(yt.isInstancedInterleavedBuffer||yt.isInstancedBufferAttribute){for(let Dt=0;Dt<J.locationSize;Dt++)g(J.location+Dt,yt.meshPerAttribute);z.isInstancedMesh!==!0&&q._maxInstanceCount===void 0&&(q._maxInstanceCount=yt.meshPerAttribute*yt.count)}else for(let Dt=0;Dt<J.locationSize;Dt++)x(J.location+Dt);i.bindBuffer(i.ARRAY_BUFFER,tt);for(let Dt=0;Dt<J.locationSize;Dt++)R(J.location+Dt,bt/J.locationSize,_t,Mt,Xt*wt,(Re+bt/J.locationSize*Dt)*wt,Lt)}else{if(nt.isInstancedBufferAttribute){for(let yt=0;yt<J.locationSize;yt++)g(J.location+yt,nt.meshPerAttribute);z.isInstancedMesh!==!0&&q._maxInstanceCount===void 0&&(q._maxInstanceCount=nt.meshPerAttribute*nt.count)}else for(let yt=0;yt<J.locationSize;yt++)x(J.location+yt);i.bindBuffer(i.ARRAY_BUFFER,tt);for(let yt=0;yt<J.locationSize;yt++)R(J.location+yt,bt/J.locationSize,_t,Mt,bt*wt,bt/J.locationSize*yt*wt,Lt)}}else if(O!==void 0){let Mt=O[Z];if(Mt!==void 0)switch(Mt.length){case 2:i.vertexAttrib2fv(J.location,Mt);break;case 3:i.vertexAttrib3fv(J.location,Mt);break;case 4:i.vertexAttrib4fv(J.location,Mt);break;default:i.vertexAttrib1fv(J.location,Mt)}}}}_()}function M(){k();for(let z in n){let V=n[z];for(let F in V){let q=V[F];for(let D in q){let G=q[D];for(let O in G)u(G[O].object),delete G[O];delete q[D]}}delete n[z]}}function S(z){if(n[z.id]===void 0)return;let V=n[z.id];for(let F in V){let q=V[F];for(let D in q){let G=q[D];for(let O in G)u(G[O].object),delete G[O];delete q[D]}}delete n[z.id]}function p(z){for(let V in n){let F=n[V];for(let q in F){let D=F[q];if(D[z.id]===void 0)continue;let G=D[z.id];for(let O in G)u(G[O].object),delete G[O];delete D[z.id]}}}function E(z){for(let V in n){let F=n[V],q=z.isInstancedMesh===!0?z.id:0,D=F[q];if(D!==void 0){for(let G in D){let O=D[G];for(let Z in O)u(O[Z].object),delete O[Z];delete D[G]}delete F[q],Object.keys(F).length===0&&delete n[V]}}}function k(){I(),a=!0,r!==s&&(r=s,c(r.object))}function I(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:k,resetDefaultState:I,dispose:M,releaseStatesOfGeometry:S,releaseStatesOfObject:E,releaseStatesOfProgram:p,initAttributes:y,enableAttribute:x,disableUnusedAttributes:_}}function e_(i,t,e){let n;function s(l){n=l}function r(l,c){i.drawArrays(n,l,c),e.update(c,n,1)}function a(l,c,u){u!==0&&(i.drawArraysInstanced(n,l,c,u),e.update(c,n,u))}function o(l,c,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,u);let f=0;for(let d=0;d<u;d++)f+=c[d];e.update(f,n,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function n_(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let p=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(p.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(p){return!(p!==qn&&n.convert(p)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(p){let E=p===Xn&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(p!==cn&&p!==mn&&!E&&n.convert(p)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(p){if(p==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";p="mediump"}return p==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",u=l(c);u!==c&&(Ot("WebGLRenderer:",c,"not supported, using",u,"instead."),c=u);let h=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),f=e.logarithmicDepthBuffer===!0&&h===!1;e.reversedDepthBuffer===!0&&h===!1&&Ot("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&h===!0&&Ot("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let d=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),m=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),y=i.getParameter(i.MAX_TEXTURE_SIZE),x=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),g=i.getParameter(i.MAX_VERTEX_ATTRIBS),_=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),R=i.getParameter(i.MAX_VARYING_VECTORS),v=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),M=i.getParameter(i.MAX_SAMPLES),S=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:f,reversedDepthBuffer:h,maxTextures:d,maxVertexTextures:m,maxTextureSize:y,maxCubemapSize:x,maxAttributes:g,maxVertexUniforms:_,maxVaryings:R,maxFragmentUniforms:v,maxSamples:M,samples:S}}function i_(i){let t=this,e=null,n=0,s=!1,r=!1,a=new On,o=new zt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(h,f){let d=h.length!==0||f||n!==0||s;return s=f,n=h.length,d},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(h,f){e=u(h,f,0)},this.setState=function(h,f,d){let m=h.clippingPlanes,y=h.clipIntersection,x=h.clipShadows,g=i.get(h);if(!s||m===null||m.length===0||r&&!x)r?u(null):c();else{let _=r?0:n,R=_*4,v=g.clippingState||null;l.value=v,v=u(m,f,R,d);for(let M=0;M!==R;++M)v[M]=e[M];g.clippingState=v,this.numIntersection=y?this.numPlanes:0,this.numPlanes+=_}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function u(h,f,d,m){let y=h!==null?h.length:0,x=null;if(y!==0){if(x=l.value,m!==!0||x===null){let g=d+y*4,_=f.matrixWorldInverse;o.getNormalMatrix(_),(x===null||x.length<g)&&(x=new Float32Array(g));for(let R=0,v=d;R!==y;++R,v+=4)a.copy(h[R]).applyMatrix4(_,o),a.normal.toArray(x,v),x[v+3]=a.constant}l.value=x,l.needsUpdate=!0}return t.numPlanes=y,t.numIntersection=0,x}}var sd=256,s_=3,r_=20,wd=256,Ad=16,a_=3,o_=new H,l_=new Et,Cl=class i{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new El(t,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,n=.1,s=100,r={}){let{size:a=256,position:o=o_}=r,l=this._renderer;this._setSize(a);let c=this._allocateTarget(),u=this._getSourceTarget(!0);e>0&&(u.texture.mipmapsAutoUpdate=!1);let h=l.autoClear,f=l.autoClearColor,d=l.autoClearDepth,m=l.autoClearStencil,y=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,y===null&&(t.background=l.getClearColor(l_));let x=new Hs(n,s,u);return x.position.copy(o),x.update(l,t),l.autoClear=h,l.autoClearColor=f,l.autoClearDepth=d,l.autoClearStencil=m,t.background=y,e>0&&(u.texture.mipmapsAutoUpdate=!0,this._blur(c,e)),this._applyPMREM(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(sd,wl(t))}_fromTexture(t,e){t.mapping===Ti||t.mapping===Wi?this._setSize(t.image.length===0?sd:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let n=e||this._allocateTarget();return this._cubeMapGenerator.fromTexture(t,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let t=this._cubeSize,e=Rl(t,!1,!1),n=Math.log2(t)-s_;for(let s=0;s<=n;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==e||t&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=Rl(e,!0,t)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=c_(),this._integrationMaterial=u_());let e=this._cubeSize,n=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/Ad);for(let a=0;a<=n;a++){let o=i.lodToRoughness(a,n);if(a>n-a_)r.roughness.value=o,this._cubeMapGenerator.render(t,a,this._integrationMaterial);else{let l=o>0?Math.log2(e)+.5*Math.log2(6/(wd*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=l,this._cubeMapGenerator.render(t,a,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=h_());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(t,0,n),s.envMap.value=t.texture,this._cubeMapGenerator.render(r,0,n)}};function c_(){return js("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${wd}u

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float lodBias;

		#include <common>

		// Van der Corput radical inverse
		float radicalInverse_VdC( uint bits ) {

			bits = ( bits << 16u ) | ( bits >> 16u );
			bits = ( ( bits & 0x55555555u ) << 1u ) | ( ( bits & 0xAAAAAAAAu ) >> 1u );
			bits = ( ( bits & 0x33333333u ) << 2u ) | ( ( bits & 0xCCCCCCCCu ) >> 2u );
			bits = ( ( bits & 0x0F0F0F0Fu ) << 4u ) | ( ( bits & 0xF0F0F0F0u ) >> 4u );
			bits = ( ( bits & 0x00FF00FFu ) << 8u ) | ( ( bits & 0xFF00FF00u ) >> 8u );
			return float( bits ) * 2.3283064365386963e-10; // / 0x100000000

		}

		// Hammersley sequence
		vec2 hammersley( uint i, uint N ) {

			return vec2( float( i ) / float( N ), radicalInverse_VdC( i ) );

		}

		void main() {

			vec3 N = normalize( vWorldDirection );

			// For very low roughness, just sample the environment directly
			if ( roughness < 0.001 ) {

				gl_FragColor = vec4( textureLod( envMap, N, 0.0 ).rgb, 1.0 );
				return;

			}

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			// Tangent space basis for VNDF sampling
			vec3 up = abs( N.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, N ) );
			vec3 bitangent = cross( N, tangent );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			for ( uint i = 0u; i < GGX_SAMPLES; i ++ ) {

				vec2 Xi = hammersley( i, GGX_SAMPLES );

				// With V = N, sample the reflected direction directly.
				float invQ = 1.0 / ( 1.0 - Xi.x + alpha2 * Xi.x );
				float NdotL = ( 1.0 - Xi.x - alpha2 * Xi.x ) * invQ;

				if ( NdotL > 0.0 ) {

					float phi = 2.0 * PI * Xi.y;
					float sinTheta = 2.0 * alpha * sqrt( Xi.x * ( 1.0 - Xi.x ) ) * invQ;
					vec3 L = N * NdotL + ( tangent * cos( phi ) + bitangent * sin( phi ) ) * sinTheta;

					// Match the source mip to the sample's solid angle. The terms
					// independent of the sample are precomputed in lodBias.
					float d = alpha2 * invQ;
					float lod = max( log2( d ) + lodBias, 0.0 );

					// Weight by NdotL for the split-sum approximation
					prefilteredColor += textureLod( envMap, L, lod ).rgb * NdotL;
					totalWeight += NdotL;

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function u_(){return js("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Ad}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float sourceLod;
		uniform int sourceSize;

		void main() {

			vec3 N = normalize( vWorldDirection );

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			float texelSize = 2.0 / float( sourceSize );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			// Pair opposite texels: only the one in N's hemisphere contributes.
			for ( int face = 0; face < 3; face ++ ) {

				for ( int y = 0; y < sourceSize; y ++ ) {

					for ( int x = 0; x < sourceSize; x ++ ) {

						vec2 uv = ( vec2( x, y ) + 0.5 ) * texelSize - 1.0;
						vec3 texelDirection = face == 0 ? vec3( 1.0, uv ) : ( face == 1 ? vec3( uv.x, 1.0, uv.y ) : vec3( uv, 1.0 ) );

						float invDistance = inversesqrt( 1.0 + dot( uv, uv ) );
						float NdotL = dot( N, texelDirection );
						texelDirection *= NdotL < 0.0 ? - 1.0 : 1.0;
						NdotL = abs( NdotL ) * invDistance;

						// With V = N, NdotH squared is ( 1 + NdotL ) / 2. Common factors
						// in the GGX distribution and texel solid angle cancel when normalized.
						float d = 1.0 + alpha2 + ( alpha2 - 1.0 ) * NdotL;
						float weight = NdotL * invDistance * invDistance * invDistance / ( d * d );

						prefilteredColor += textureLod( envMap, texelDirection, sourceLod ).rgb * weight;
						totalWeight += weight;

					}

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function h_(){return js("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${r_}
		#define GOLDEN_ANGLE 2.39996322973

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float sigma;

		#include <common>

		void main() {

			vec3 outputDirection = normalize( vWorldDirection );

			vec3 up = abs( outputDirection.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, outputDirection ) );
			vec3 bitangent = cross( outputDirection, tangent );

			// Truncate the kernel at three standard deviations or at the antipode.
			float thetaMax = min( 3.0 * sigma, PI );
			float truncation = 1.0 - exp( - 0.5 * thetaMax * thetaMax / ( sigma * sigma ) );

			vec3 accumColor = vec3( 0.0 );
			float accumWeight = 0.0;

			for ( int i = 0; i < SAMPLES; i ++ ) {

				// Stratified inverse-CDF sampling of the Gaussian, placed on a golden-angle spiral.
				float stratum = ( float( i ) + 0.5 ) / float( SAMPLES );
				float theta = sigma * sqrt( - 2.0 * log( 1.0 - stratum * truncation ) );
				float phi = float( i ) * GOLDEN_ANGLE;

				vec3 offset = cos( phi ) * tangent + sin( phi ) * bitangent;
				vec3 sampleDirection = cos( theta ) * outputDirection + sin( theta ) * offset;

				// Correct the planar sample density to solid angle.
				float weight = sin( theta ) / theta;

				accumColor += weight * textureLod( envMap, sampleDirection, 0.0 ).rgb;
				accumWeight += weight;

			}

			gl_FragColor = vec4( accumColor / accumWeight, 1.0 );

		}
	`)}function f_(i){let t=new WeakMap,e=new WeakMap,n=null;function s(f,d=!1){return f==null?null:d?a(f):r(f)}function r(f){if(f&&f.isTexture){let d=f.mapping;if(d===Hr||d===Wr)if(t.has(f)){let m=t.get(f).texture;return o(m,f.mapping)}else{let m=f.image;if(m&&m.height>0){let y=new ta(m.height);return y.fromEquirectangularTexture(i,f),t.set(f,y),f.addEventListener("dispose",c),o(y.texture,f.mapping)}else return null}}return f}function a(f){if(f&&f.isTexture&&f.isPMREMTexture!==!0){let d=f.mapping,m=d===Hr||d===Wr,y=d===Ti||d===Wi;if(m||y){let x=e.get(f),g=x!==void 0?x.texture.pmremVersion:0;if(f.isRenderTargetTexture&&f.pmremVersion!==g)return n===null&&(n=new Cl(i)),x=m?n.fromEquirectangular(f,x):n.fromCubemap(f,x),x.texture.pmremVersion=f.pmremVersion,e.set(f,x),x.texture;if(x!==void 0)return x.texture;{let _=f.image;return m&&_&&_.height>0||y&&_&&l(_)?(n===null&&(n=new Cl(i)),x=m?n.fromEquirectangular(f):n.fromCubemap(f),x.texture.pmremVersion=f.pmremVersion,e.set(f,x),f.addEventListener("dispose",u),x.texture):null}}}return f}function o(f,d){return d===Hr?f.mapping=Ti:d===Wr&&(f.mapping=Wi),f}function l(f){let d=0,m=6;for(let y=0;y<m;y++)f[y]!==void 0&&d++;return d===m}function c(f){let d=f.target;d.removeEventListener("dispose",c);let m=t.get(d);m!==void 0&&(t.delete(d),m.dispose())}function u(f){let d=f.target;d.removeEventListener("dispose",u);let m=e.get(d);m!==void 0&&(e.delete(d),m.dispose())}function h(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:h}}function d_(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s=i.getExtension(n);return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&ei("WebGLRenderer: "+n+" extension not supported."),s}}}function p_(i,t,e,n){let s={},r=new WeakMap,a=new FinalizationRegistry(m=>delete s[m]);function o(m){l(m.target)}function l(m){m.index!==null&&t.remove(m.index);for(let x in m.attributes)t.remove(m.attributes[x]);m.removeEventListener("dispose",o),delete s[m.id],a.unregister(m);let y=r.get(m);y&&(t.remove(y),r.delete(m)),n.releaseStatesOfGeometry(m),m.isInstancedBufferGeometry===!0&&delete m._maxInstanceCount,e.memory.geometries--}function c(m,y){return s[y.id]!==void 0||(y.addEventListener("dispose",o),s[y.id]=new WeakRef(y),a.register(y,y.id,y),e.memory.geometries++),y}function u(m){let y=m.attributes;for(let x in y)t.update(y[x],i.ARRAY_BUFFER)}function h(m){let y=m.index,x=m.attributes.position,g=0;if(x===void 0)return;let _=y!==null?y.count:x.count-1,R=x.count>=65535?Rr:ss,v=new R(Math.ceil(_/3)*6,1),M=v.array;if(y!==null){let p=y.array;g=y.version;for(let E=0,k=0;E<_;E+=3){let I=p[E+0],z=p[E+1],V=p[E+2];M[k++]=I,M[k++]=z,M[k++]=z,M[k++]=V,M[k++]=V,M[k++]=I}}else{g=x.version;for(let p=0,E=0;p<_;p+=3){let k=p+0,I=p+1,z=p+2;M[E++]=k,M[E++]=I,M[E++]=I,M[E++]=z,M[E++]=z,M[E++]=k}}v.version=g;let S=r.get(m);S&&t.remove(S),r.set(m,v)}function f(m){let y=r.get(m);if(y){let x=m.index;x!==null&&y.version<x.version&&h(m)}else h(m);return r.get(m)}function d(){for(let m in s){let y=s[m].deref();y!==void 0&&l(y)}}return{get:c,update:u,getWireframeAttribute:f,dispose:d}}function m_(i,t,e){let n;function s(h){n=h}let r,a;function o(h){r=h.type,a=h.bytesPerElement}function l(h,f){i.drawElements(n,f,r,h*a),e.update(f,n,1)}function c(h,f,d){d!==0&&(i.drawElementsInstanced(n,f,r,h*a,d),e.update(f,n,d))}function u(h,f,d){if(d===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,r,h,0,d);let y=0;for(let x=0;x<d;x++)y+=f[x];e.update(y,n,1)}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=u}function g_(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(e.calls++,a){case i.TRIANGLES:e.triangles+=o*(r/3);break;case i.LINES:e.lines+=o*(r/2);break;case i.LINE_STRIP:e.lines+=o*(r-1);break;case i.LINE_LOOP:e.lines+=o*r;break;case i.POINTS:e.points+=o*r;break;default:Ut("WebGLInfo: Unknown draw mode:",a);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function x_(i,t,e){let n=new WeakMap,s=new de;function r(a,o,l){let c=a.morphTargetInfluences,u=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,h=u!==void 0?u.length:0,f=n.get(o);if(f===void 0||f.count!==h){let k=function(){p.dispose(),n.delete(o),o.removeEventListener("dispose",k)};f!==void 0&&f.texture.dispose();let d=o.morphAttributes.position!==void 0,m=o.morphAttributes.normal!==void 0,y=o.morphAttributes.color!==void 0,x=o.morphAttributes.position||[],g=o.morphAttributes.normal||[],_=o.morphAttributes.color||[],R=0;d===!0&&(R=1),m===!0&&(R=2),y===!0&&(R=3);let v=o.attributes.position.count*R,M=1;v>t.maxTextureSize&&(M=Math.ceil(v/t.maxTextureSize),v=t.maxTextureSize);let S=new Float32Array(v*M*4*h),p=new br(S,v,M,h);p.type=mn,p.needsUpdate=!0;let E=R*4;for(let I=0;I<h;I++){let z=x[I],V=g[I],F=_[I],q=v*M*4*I;for(let D=0;D<z.count;D++){let G=D*E;d===!0&&(s.fromBufferAttribute(z,D),S[q+G+0]=s.x,S[q+G+1]=s.y,S[q+G+2]=s.z,S[q+G+3]=0),m===!0&&(s.fromBufferAttribute(V,D),S[q+G+4]=s.x,S[q+G+5]=s.y,S[q+G+6]=s.z,S[q+G+7]=0),y===!0&&(s.fromBufferAttribute(F,D),S[q+G+8]=s.x,S[q+G+9]=s.y,S[q+G+10]=s.z,S[q+G+11]=F.itemSize===4?s.w:1)}}f={count:h,texture:p,size:new qt(v,M)},n.set(o,f),o.addEventListener("dispose",k)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",a.morphTexture,e);else{let d=0;for(let y=0;y<c.length;y++)d+=c[y];let m=o.morphTargetsRelative?1:1-d;l.getUniforms().setValue(i,"morphTargetBaseInfluence",m),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",f.texture,e),l.getUniforms().setValue(i,"morphTargetsTextureSize",f.size)}return{update:r}}function __(i,t,e,n,s){let r=new WeakMap;function a(c){let u=s.render.frame,h=c.geometry,f=t.get(c,h);if(r.get(f)!==u&&(t.update(f),r.set(f,u)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==u&&(e.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,u))),c.isSkinnedMesh){let d=c.skeleton;r.get(d)!==u&&(d.update(),r.set(d,u))}return f}function o(){r=new WeakMap}function l(c){let u=c.target;u.removeEventListener("dispose",l),n.releaseStatesOfObject(u),e.remove(u.instanceMatrix),u.instanceColor!==null&&e.remove(u.instanceColor)}return{update:a,dispose:o}}var y_={[Xc]:"LINEAR_TONE_MAPPING",[qc]:"REINHARD_TONE_MAPPING",[Yc]:"CINEON_TONE_MAPPING",[jc]:"ACES_FILMIC_TONE_MAPPING",[Jc]:"AGX_TONE_MAPPING",[$c]:"NEUTRAL_TONE_MAPPING",[Zc]:"CUSTOM_TONE_MAPPING"};function v_(i,t,e,n,s,r){let a=new dn(t,e,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=null,u=new be;u.setAttribute("position",new Ht([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute("uv",new Ht([0,2,0,0,2,0],2));let h=new bo({uniforms:{tDiffuse:{value:null}},vertexShader:`
			precision highp float;

			uniform mat4 modelViewMatrix;
			uniform mat4 projectionMatrix;

			attribute vec3 position;
			attribute vec2 uv;

			varying vec2 vUv;

			void main() {
				vUv = uv;
				gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
			}`,fragmentShader:`
			precision highp float;

			uniform sampler2D tDiffuse;

			varying vec2 vUv;

			#include <tonemapping_pars_fragment>
			#include <colorspace_pars_fragment>

			void main() {
				gl_FragColor = texture2D( tDiffuse, vUv );

				#ifdef LINEAR_TONE_MAPPING
					gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );
				#elif defined( REINHARD_TONE_MAPPING )
					gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );
				#elif defined( CINEON_TONE_MAPPING )
					gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );
				#elif defined( ACES_FILMIC_TONE_MAPPING )
					gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );
				#elif defined( AGX_TONE_MAPPING )
					gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );
				#elif defined( NEUTRAL_TONE_MAPPING )
					gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );
				#elif defined( CUSTOM_TONE_MAPPING )
					gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );
				#endif

				#ifdef SRGB_TRANSFER
					gl_FragColor = sRGBTransferOETF( gl_FragColor );
				#endif
			}`,depthTest:!1,depthWrite:!1}),f=new Wt(u,h),d=new Br(-1,1,1,-1,0,1),m=null,y=null,x=!1,g,_=null,R=[],v=!1,M=performance.now();this.setSize=function(S,p){a.setSize(S,p),o!==null&&o.setSize(S,p),l!==null&&l.setSize(S,p);for(let E=0;E<R.length;E++){let k=R[E];k.setSize&&k.setSize(S,p)}},this.setEffects=function(S){R=S,v=R.length>0&&R[0].isRenderPass===!0;let p=a.width,E=a.height;R.length>0&&o===null&&(o=new dn(p,E,{type:Xn,depthBuffer:!1,stencilBuffer:!1}),l=new dn(p,E,{type:Xn,depthBuffer:!1,stencilBuffer:!1}));let k=s===!0&&R.some(I=>I.needsDepthTexture===!0);k!==(a.depthTexture!==null)&&(k===!0&&c===null&&(c=new wi(p,E),r===!0&&(c.format=oi,c.type=us)),a.dispose(),a.depthTexture=k?c:null,a.resolveDepthBuffer=k,a.storeMultisampledDepthBuffer=k);for(let I=0;I<R.length;I++){let z=R[I];z.setSize&&z.setSize(p,E),k&&z.needsDepthTexture===!0&&z.setDepthTexture&&z.setDepthTexture(c)}},this.begin=function(S,p){if(x||S.toneMapping===ai&&R.length===0)return!1;if(_=p,p!==null){let E=p.width,k=p.height;(a.width!==E||a.height!==k)&&this.setSize(E,k)}return v===!1&&S.setRenderTarget(a),g=S.toneMapping,S.toneMapping=ai,!0},this.hasRenderPass=function(){return v},this.end=function(S){S.toneMapping=g,x=!0;let p=performance.now(),E=(p-M)/1e3;M=p;let k=a,I=o;for(let z=0;z<R.length;z++){let V=R[z];V.enabled!==!1&&(V.render(S,I,k,E),V.needsSwap!==!1&&(k=I,I=I===o?l:o))}if(m!==S.outputColorSpace||y!==S.toneMapping){m=S.outputColorSpace,y=S.toneMapping,h.defines={},ne.getTransfer(m)===oe&&(h.defines.SRGB_TRANSFER="");let z=y_[y];z&&(h.defines[z]=""),h.needsUpdate=!0}h.uniforms.tDiffuse.value=k.texture,S.setRenderTarget(_),S.render(f,d),_=null,x=!1},this.isCompositing=function(){return x},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),u.dispose(),h.dispose()}}var Td=new sn,Ed=new wi(1,1),Rd=new Dr(1),Cd=new br,Id=new yo,Pd=new Lr,rd=[],ad=[],od=new Float32Array(16),ld=new Float32Array(9),cd=new Float32Array(4);function Zs(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=rd[s];if(r===void 0&&(r=new Float32Array(s),rd[s]=r),t!==0){n.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,i[a].toArray(r,o)}return r}function Ue(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function Fe(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function Pl(i,t){let e=ad[t];e===void 0&&(e=new Int32Array(t),ad[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function M_(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function b_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ue(e,t))return;i.uniform2fv(this.addr,t),Fe(e,t)}}function S_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Ue(e,t))return;i.uniform3fv(this.addr,t),Fe(e,t)}}function w_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ue(e,t))return;i.uniform4fv(this.addr,t),Fe(e,t)}}function A_(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Ue(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),Fe(e,t)}else{if(Ue(e,n))return;cd.set(n),i.uniformMatrix2fv(this.addr,!1,cd),Fe(e,n)}}function T_(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Ue(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),Fe(e,t)}else{if(Ue(e,n))return;ld.set(n),i.uniformMatrix3fv(this.addr,!1,ld),Fe(e,n)}}function E_(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Ue(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),Fe(e,t)}else{if(Ue(e,n))return;od.set(n),i.uniformMatrix4fv(this.addr,!1,od),Fe(e,n)}}function R_(i,t){let e=this.cache;t=Number(t),e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function C_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ue(e,t))return;i.uniform2iv(this.addr,t),Fe(e,t)}}function I_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ue(e,t))return;i.uniform3iv(this.addr,t),Fe(e,t)}}function P_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ue(e,t))return;i.uniform4iv(this.addr,t),Fe(e,t)}}function L_(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function D_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ue(e,t))return;i.uniform2uiv(this.addr,t),Fe(e,t)}}function N_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ue(e,t))return;i.uniform3uiv(this.addr,t),Fe(e,t)}}function k_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ue(e,t))return;i.uniform4uiv(this.addr,t),Fe(e,t)}}function Ll(i){return i.version===0&&(i.compareFunction=lu,i.needsUpdate=!0),i}function U_(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=Ll(Ed):r=Td,e.setTexture2D(t||r,s)}function F_(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||Id,s)}function O_(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=Ll(Rd):r=Pd,e.setTextureCube(t||r,s)}function z_(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||Cd,s)}function B_(i){switch(i){case 5126:return M_;case 35664:return b_;case 35665:return S_;case 35666:return w_;case 35674:return A_;case 35675:return T_;case 35676:return E_;case 5124:case 35670:return R_;case 35667:case 35671:return C_;case 35668:case 35672:return I_;case 35669:case 35673:return P_;case 5125:return L_;case 36294:return D_;case 36295:return N_;case 36296:return k_;case 35678:case 36198:case 36298:case 36306:case 35682:return U_;case 35679:case 36299:case 36307:return F_;case 35680:case 36300:case 36308:case 36293:return O_;case 36289:case 36303:case 36311:case 36292:return z_}}function G_(i,t){i.uniform1fv(this.addr,t)}function V_(i,t){let e=Zs(t,this.size,2);i.uniform2fv(this.addr,e)}function H_(i,t){let e=Zs(t,this.size,3);i.uniform3fv(this.addr,e)}function W_(i,t){let e=Zs(t,this.size,4);i.uniform4fv(this.addr,e)}function X_(i,t){let e=Zs(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function q_(i,t){let e=Zs(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function Y_(i,t){let e=Zs(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function j_(i,t){i.uniform1iv(this.addr,t)}function Z_(i,t){i.uniform2iv(this.addr,t)}function J_(i,t){i.uniform3iv(this.addr,t)}function $_(i,t){i.uniform4iv(this.addr,t)}function K_(i,t){i.uniform1uiv(this.addr,t)}function Q_(i,t){i.uniform2uiv(this.addr,t)}function ty(i,t){i.uniform3uiv(this.addr,t)}function ey(i,t){i.uniform4uiv(this.addr,t)}function ny(i,t,e){let n=this.cache,s=t.length,r=Pl(e,s);Ue(n,r)||(i.uniform1iv(this.addr,r),Fe(n,r));let a;this.type===i.SAMPLER_2D_SHADOW?a=Ll(Ed):a=Td;for(let o=0;o!==s;++o)e.setTexture2D(t[o]||a,r[o])}function iy(i,t,e){let n=this.cache,s=t.length,r=Pl(e,s);Ue(n,r)||(i.uniform1iv(this.addr,r),Fe(n,r));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||Id,r[a])}function sy(i,t,e){let n=this.cache,s=t.length,r=Pl(e,s);Ue(n,r)||(i.uniform1iv(this.addr,r),Fe(n,r));let a;this.type===i.SAMPLER_CUBE_SHADOW?a=Ll(Rd):a=Pd;for(let o=0;o!==s;++o)e.setTextureCube(t[o]||a,r[o])}function ry(i,t,e){let n=this.cache,s=t.length,r=Pl(e,s);Ue(n,r)||(i.uniform1iv(this.addr,r),Fe(n,r));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||Cd,r[a])}function ay(i){switch(i){case 5126:return G_;case 35664:return V_;case 35665:return H_;case 35666:return W_;case 35674:return X_;case 35675:return q_;case 35676:return Y_;case 5124:case 35670:return j_;case 35667:case 35671:return Z_;case 35668:case 35672:return J_;case 35669:case 35673:return $_;case 5125:return K_;case 36294:return Q_;case 36295:return ty;case 36296:return ey;case 35678:case 36198:case 36298:case 36306:case 35682:return ny;case 35679:case 36299:case 36307:return iy;case 35680:case 36300:case 36308:case 36293:return sy;case 36289:case 36303:case 36311:case 36292:return ry}}var wu=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=B_(e.type)}},Au=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=ay(e.type)}},Tu=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(t,e[o.id],n)}}},Mu=/(\w+)(\])?(\[|\.)?/g;function ud(i,t){i.seq.push(t),i.map[t.id]=t}function oy(i,t,e){let n=i.name,s=n.length;for(Mu.lastIndex=0;;){let r=Mu.exec(n),a=Mu.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){ud(e,c===void 0?new wu(o,i,t):new Au(o,i,t));break}else{let h=e.map[o];h===void 0&&(h=new Tu(o),ud(e,h)),e=h}}}var Ys=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let o=t.getActiveUniform(e,a),l=t.getUniformLocation(e,o.name);oy(o,l,this)}let s=[],r=[];for(let a of this.seq)a.type===t.SAMPLER_2D_SHADOW||a.type===t.SAMPLER_CUBE_SHADOW||a.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,a=e.length;r!==a;++r){let o=e[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let a=t[s];a.id in e&&n.push(a)}return n}};function hd(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var ly=37297,cy=0;function uy(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return n.join(`
`)}var fd=new zt;function hy(i){ne._getMatrix(fd,ne.workingColorSpace,i);let t=`mat3( ${fd.elements.map(e=>e.toFixed(4))} )`;switch(ne.getTransfer(i)){case vr:return[t,"LinearTransferOETF"];case oe:return[t,"sRGBTransferOETF"];default:return Ot("WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function dd(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),r=(i.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return e.toUpperCase()+`

`+r+`

`+uy(i.getShaderSource(t),o)}else return r}function fy(i,t){let e=hy(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var dy={[Xc]:"Linear",[qc]:"Reinhard",[Yc]:"Cineon",[jc]:"ACESFilmic",[Jc]:"AgX",[$c]:"Neutral",[Zc]:"Custom"};function py(i,t){let e=dy[t];return e===void 0?(Ot("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var Tl=new H;function my(){ne.getLuminanceCoefficients(Tl);let i=Tl.x.toFixed(4),t=Tl.y.toFixed(4),e=Tl.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function gy(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Qr).join(`
`)}function xy(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function _y(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:i.getAttribLocation(t,a),locationSize:o}}return e}function Qr(i){return i!==""}function pd(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function md(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var yy=/^[ \t]*#include +<([\w\d./]+)>/gm;function Eu(i){return i.replace(yy,vy)}function vy(i,t){let e=Jt[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return Eu(e)}var My=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function gd(i){return i.replace(My,by)}function by(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function xd(i){let t=`precision ${i.precision} float;
	precision ${i.precision} int;
	precision ${i.precision} sampler2D;
	precision ${i.precision} samplerCube;
	precision ${i.precision} sampler3D;
	precision ${i.precision} sampler2DArray;
	precision ${i.precision} sampler2DShadow;
	precision ${i.precision} samplerCubeShadow;
	precision ${i.precision} sampler2DArrayShadow;
	precision ${i.precision} isampler2D;
	precision ${i.precision} isampler3D;
	precision ${i.precision} isamplerCube;
	precision ${i.precision} isampler2DArray;
	precision ${i.precision} usampler2D;
	precision ${i.precision} usampler3D;
	precision ${i.precision} usamplerCube;
	precision ${i.precision} usampler2DArray;
	`;return i.precision==="highp"?t+=`
#define HIGH_PRECISION`:i.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}var Sy={[Vr]:"SHADOWMAP_TYPE_PCF",[Ws]:"SHADOWMAP_TYPE_VSM"};function wy(i){return Sy[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var Ay={[Wi]:"ENVMAP_MODE_REFRACTION"};function Ty(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":Ay[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var Ey={[Oo]:"ENVMAP_BLENDING_MULTIPLY",[kf]:"ENVMAP_BLENDING_MIX",[Uf]:"ENVMAP_BLENDING_ADD"};function Ry(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":Ey[i.combine]||"ENVMAP_BLENDING_NONE"}function Cy(i,t,e,n){let s=i.getContext(),r=e.defines,a=e.vertexShader,o=e.fragmentShader,l=wy(e),c=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",u=Ty(e),h=Ry(e),f=gy(e),d=xy(r),m=s.createProgram(),y,x,g=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(y=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d].filter(Qr).join(`
`),y.length>0&&(y+=`
`),x=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d].filter(Qr).join(`
`),x.length>0&&(x+=`
`)):(y=[xd(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+u:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Qr).join(`
`),x=[xd(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+u:"",e.envMap?"#define "+h:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==ai?"#define TONE_MAPPING":"",e.toneMapping!==ai?Jt.tonemapping_pars_fragment:"",e.toneMapping!==ai?py("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Jt.colorspace_pars_fragment,fy("linearToOutputTexel",e.outputColorSpace),my(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Qr).join(`
`)),a=Eu(a),a=pd(a,e),a=md(a,e),o=Eu(o),o=pd(o,e),o=md(o,e),a=gd(a),o=gd(o),e.isRawShaderMaterial!==!0&&(g=`#version 300 es
`,y=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+y,x=["#define varying in",e.glslVersion===cu?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===cu?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+x);let _=g+y+a,R=g+x+o,v=hd(s,s.VERTEX_SHADER,_),M=hd(s,s.FRAGMENT_SHADER,R);s.attachShader(m,v),s.attachShader(m,M),e.index0AttributeName!==void 0?s.bindAttribLocation(m,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(m,0,"position"),s.linkProgram(m);function S(I){if(i.debug.checkShaderErrors){let z=s.getProgramInfoLog(m)||"",V=s.getShaderInfoLog(v)||"",F=s.getShaderInfoLog(M)||"",q=z.trim(),D=V.trim(),G=F.trim(),O=!0,Z=!0;if(s.getProgramParameter(m,s.LINK_STATUS)===!1)if(O=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,m,v,M);else{let J=dd(s,v,"vertex"),nt=dd(s,M,"fragment");Ut("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(m,s.VALIDATE_STATUS)+`

Material Name: `+I.name+`
Material Type: `+I.type+`

Program Info Log: `+q+`
`+J+`
`+nt)}else q!==""?Ot("WebGLProgram: Program Info Log:",q):(D===""||G==="")&&(Z=!1);Z&&(I.diagnostics={runnable:O,programLog:q,vertexShader:{log:D,prefix:y},fragmentShader:{log:G,prefix:x}})}s.deleteShader(v),s.deleteShader(M),p=new Ys(s,m),E=_y(s,m)}let p;this.getUniforms=function(){return p===void 0&&S(this),p};let E;this.getAttributes=function(){return E===void 0&&S(this),E};let k=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return k===!1&&(k=s.getProgramParameter(m,ly)),k},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(m),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=cy++,this.cacheKey=t,this.usedTimes=1,this.program=m,this.vertexShader=v,this.fragmentShader=M,this}var Iy=0,Ru=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new Cu(t),e.set(t,n)),n}},Cu=class{constructor(t){this.id=Iy++,this.code=t,this.usedTimes=0}};function Py(i){return i===Xi||i===Zr||i===Jr}function Ly(i,t,e,n,s,r){let a=new Sr,o=new Ru,l=new Set,c=[],u=new Map,h=n.logarithmicDepthBuffer,f={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function d(p){return l.add(p),p===0?"uv":`uv${p}`}function m(p,E,k,I,z,V){let F=I.fog,q=z.geometry,D=p.isMeshStandardMaterial||p.isMeshLambertMaterial||p.isMeshPhongMaterial?I.environment:null,G=p.isMeshStandardMaterial||p.isMeshLambertMaterial&&!p.envMap||p.isMeshPhongMaterial&&!p.envMap,O=t.get(p.envMap||D,G),Z=f[p.type],J=n.precision;p.precision!==null&&(J=n.getMaxPrecision(p.precision),J!==p.precision&&Ot("WebGLProgram.getParameters:",p.precision,"not supported, using",J,"instead."));let nt=q.morphAttributes.position||q.morphAttributes.normal||q.morphAttributes.color,Mt=nt!==void 0?nt.length:0,bt=0;q.morphAttributes.position!==void 0&&(bt=1),q.morphAttributes.normal!==void 0&&(bt=2),q.morphAttributes.color!==void 0&&(bt=3);let Qt,tt,_t,wt;if(Z){let gt=ci[Z];Qt=gt.vertexShader,tt=gt.fragmentShader}else{Qt=p.vertexShader,tt=p.fragmentShader;let gt=o.getVertexShaderStage(p),Zt=o.getFragmentShaderStage(p);o.update(p,gt,Zt),_t=gt.id,wt=Zt.id}let Lt=i.getRenderTarget(),yt=i.state.buffers.depth.getReversed(),Xt=z.isInstancedMesh===!0,Re=z.isBatchedMesh===!0,Dt=!!p.map,ce=!!p.matcap,_e=!!O,te=_e&&O.isPMREMTexture===!0,Ge=!!p.aoMap,Te=!!p.lightMap,xn=!!p.bumpMap&&p.wireframe===!1,ye=!!p.normalMap,In=!!p.displacementMap,Ve=!!p.emissiveMap,un=!!p.metalnessMap,_n=!!p.roughnessMap,yn=p.anisotropy>0,B=p.clearcoat>0,vn=p.diffuseRoughness>0,ve=p.dispersion>0,Me=p.retroreflectivity>0,ut=p.iridescence>0,De=p.sheen>0,Nt=p.transmission>0,Vt=yn&&!!p.anisotropyMap,C=B&&!!p.clearcoatMap,w=B&&!!p.clearcoatNormalMap,W=B&&!!p.clearcoatRoughnessMap,it=vn&&!!p.diffuseRoughnessMap,et=ut&&!!p.iridescenceMap,lt=ut&&!!p.iridescenceThicknessMap,ht=De&&!!p.sheenColorMap,K=De&&!!p.sheenRoughnessMap,Q=!!p.specularMap,ct=!!p.specularColorMap,St=!!p.specularIntensityMap,N=Nt&&!!p.transmissionMap,$=Nt&&!!p.thicknessMap,st=!!p.gradientMap,ot=!!p.alphaMap,pt=p.alphaTest>0,mt=!!p.alphaHash,kt=!!p.extensions,rt=ai;p.toneMapped&&(Lt===null||Lt.isXRRenderTarget===!0)&&(rt=i.toneMapping);let Yt=te?O.isCompressedCubeTexture?O.image[0].mipmaps:O.mipmaps:null,Ct={shaderID:Z,shaderType:p.type,shaderName:p.name,vertexShader:Qt,fragmentShader:tt,defines:p.defines,customVertexShaderID:_t,customFragmentShaderID:wt,isRawShaderMaterial:p.isRawShaderMaterial===!0,glslVersion:p.glslVersion,precision:J,batching:Re,batchingColor:Re&&z._colorsTexture!==null,instancing:Xt,instancingColor:Xt&&z.instanceColor!==null,instancingMorph:Xt&&z.morphTexture!==null,outputColorSpace:Lt===null?i.outputColorSpace:Lt.isXRRenderTarget===!0?Lt.texture.colorSpace:ne.workingColorSpace,alphaToCoverage:!!p.alphaToCoverage,map:Dt,matcap:ce,envMap:_e,envMapMode:_e&&O.mapping,envMapPMREM:te,envMapMaxLod:te?Yt.length-1:null,envMapSize:te?Yt[0].width:null,aoMap:Ge,lightMap:Te,bumpMap:xn,normalMap:ye,displacementMap:In,emissiveMap:Ve,normalMapObjectSpace:ye&&p.normalMapType===zf,normalMapTangentSpace:ye&&p.normalMapType===Sl,packedNormalMap:ye&&p.normalMapType===Sl&&Py(p.normalMap.format),metalnessMap:un,roughnessMap:_n,anisotropy:yn,anisotropyMap:Vt,clearcoat:B,clearcoatMap:C,clearcoatNormalMap:w,clearcoatRoughnessMap:W,diffuseRoughness:vn,diffuseRoughnessMap:it,dispersion:ve,retroreflection:Me,iridescence:ut,iridescenceMap:et,iridescenceThicknessMap:lt,sheen:De,sheenColorMap:ht,sheenRoughnessMap:K,specularMap:Q,specularColorMap:ct,specularIntensityMap:St,transmission:Nt,transmissionMap:N,thicknessMap:$,gradientMap:st,opaque:p.transparent===!1&&p.blending===Xs&&p.alphaToCoverage===!1,alphaMap:ot,alphaTest:pt,alphaHash:mt,combine:p.combine,mapUv:Dt&&d(p.map.channel),aoMapUv:Ge&&d(p.aoMap.channel),lightMapUv:Te&&d(p.lightMap.channel),bumpMapUv:xn&&d(p.bumpMap.channel),normalMapUv:ye&&d(p.normalMap.channel),displacementMapUv:In&&d(p.displacementMap.channel),emissiveMapUv:Ve&&d(p.emissiveMap.channel),metalnessMapUv:un&&d(p.metalnessMap.channel),roughnessMapUv:_n&&d(p.roughnessMap.channel),anisotropyMapUv:Vt&&d(p.anisotropyMap.channel),clearcoatMapUv:C&&d(p.clearcoatMap.channel),clearcoatNormalMapUv:w&&d(p.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:W&&d(p.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:it&&d(p.diffuseRoughnessMap.channel),iridescenceMapUv:et&&d(p.iridescenceMap.channel),iridescenceThicknessMapUv:lt&&d(p.iridescenceThicknessMap.channel),sheenColorMapUv:ht&&d(p.sheenColorMap.channel),sheenRoughnessMapUv:K&&d(p.sheenRoughnessMap.channel),specularMapUv:Q&&d(p.specularMap.channel),specularColorMapUv:ct&&d(p.specularColorMap.channel),specularIntensityMapUv:St&&d(p.specularIntensityMap.channel),transmissionMapUv:N&&d(p.transmissionMap.channel),thicknessMapUv:$&&d(p.thicknessMap.channel),alphaMapUv:ot&&d(p.alphaMap.channel),vertexTangents:!!q.attributes.tangent&&(ye||yn),vertexNormals:!!q.attributes.normal,vertexColors:p.vertexColors,vertexAlphas:p.vertexColors===!0&&!!q.attributes.color&&q.attributes.color.itemSize===4,pointsUvs:z.isPoints===!0&&!!q.attributes.uv&&(Dt||ot),fog:!!F,useFog:p.fog===!0,fogExp2:!!F&&F.isFogExp2,flatShading:p.wireframe===!1&&(p.flatShading===!0||q.attributes.normal===void 0&&ye===!1&&(p.isMeshLambertMaterial||p.isMeshPhongMaterial||p.isMeshStandardMaterial||p.isMeshPhysicalMaterial)),sizeAttenuation:p.sizeAttenuation===!0,logarithmicDepthBuffer:h,reversedDepthBuffer:yt,skinning:z.isSkinnedMesh===!0,hasPositionAttribute:q.attributes.position!==void 0,morphTargets:q.morphAttributes.position!==void 0,morphNormals:q.morphAttributes.normal!==void 0,morphColors:q.morphAttributes.color!==void 0,morphTargetsCount:Mt,morphTextureStride:bt,numSunLights:E.sun.length,numDirLights:E.directional.length,numPointLights:E.point.length,numSpotLights:E.spot.length,numSpotLightMaps:E.spotLightMap.length,numRectAreaLights:E.rectArea.length,numHemiLights:E.hemi.length,numSunLightShadows:E.sunShadowMap.length,numDirLightShadows:E.directionalShadowMap.length,numPointLightShadows:E.pointShadowMap.length,numSpotLightShadows:E.spotShadowMap.length,numSpotLightShadowsWithMaps:E.numSpotLightShadowsWithMaps,numLightProbeGrids:V.filter(gt=>gt.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:p.dithering,shadowMapEnabled:i.shadowMap.enabled&&k.length>0,shadowMapType:i.shadowMap.type,toneMapping:rt,decodeVideoTexture:Dt&&p.map.isVideoTexture===!0&&ne.getTransfer(p.map.colorSpace)===oe,decodeVideoTextureEmissive:Ve&&p.emissiveMap.isVideoTexture===!0&&ne.getTransfer(p.emissiveMap.colorSpace)===oe,premultipliedAlpha:p.premultipliedAlpha,doubleSided:p.side===ln,flipSided:p.side===ke,useDepthPacking:p.depthPacking>=0,depthPacking:p.depthPacking||0,index0AttributeName:p.index0AttributeName,extensionClipCullDistance:kt&&p.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(kt&&p.extensions.multiDraw===!0||Re)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:p.customProgramCacheKey()};return Ct.vertexUv1s=l.has(1),Ct.vertexUv2s=l.has(2),Ct.vertexUv3s=l.has(3),l.clear(),Ct}function y(p){let E=[];if(p.shaderID?E.push(p.shaderID):(E.push(p.customVertexShaderID),E.push(p.customFragmentShaderID)),p.defines!==void 0)for(let k in p.defines)E.push(k),E.push(p.defines[k]);return p.isRawShaderMaterial===!1&&(x(E,p),g(E,p)),E.push(p.customProgramCacheKey),E.join()}function x(p,E){p.push(E.precision),p.push(E.outputColorSpace),p.push(E.envMapMode),p.push(E.envMapPMREM),p.push(E.envMapMaxLod),p.push(E.envMapSize),p.push(E.mapUv),p.push(E.alphaMapUv),p.push(E.lightMapUv),p.push(E.aoMapUv),p.push(E.bumpMapUv),p.push(E.normalMapUv),p.push(E.displacementMapUv),p.push(E.emissiveMapUv),p.push(E.metalnessMapUv),p.push(E.roughnessMapUv),p.push(E.anisotropyMapUv),p.push(E.clearcoatMapUv),p.push(E.clearcoatNormalMapUv),p.push(E.clearcoatRoughnessMapUv),p.push(E.diffuseRoughnessMapUv),p.push(E.iridescenceMapUv),p.push(E.iridescenceThicknessMapUv),p.push(E.sheenColorMapUv),p.push(E.sheenRoughnessMapUv),p.push(E.specularMapUv),p.push(E.specularColorMapUv),p.push(E.specularIntensityMapUv),p.push(E.transmissionMapUv),p.push(E.thicknessMapUv),p.push(E.combine),p.push(E.fogExp2),p.push(E.sizeAttenuation),p.push(E.morphTargetsCount),p.push(E.numSunLights),p.push(E.numDirLights),p.push(E.numPointLights),p.push(E.numSpotLights),p.push(E.numSpotLightMaps),p.push(E.numHemiLights),p.push(E.numRectAreaLights),p.push(E.numSunLightShadows),p.push(E.numDirLightShadows),p.push(E.numPointLightShadows),p.push(E.numSpotLightShadows),p.push(E.numSpotLightShadowsWithMaps),p.push(E.numLightProbeGrids),p.push(E.shadowMapType),p.push(E.toneMapping),p.push(E.numClippingPlanes),p.push(E.numClipIntersection),p.push(E.depthPacking)}function g(p,E){a.disableAll(),E.instancing&&a.enable(0),E.instancingColor&&a.enable(1),E.instancingMorph&&a.enable(2),E.matcap&&a.enable(3),E.envMap&&a.enable(4),E.normalMapObjectSpace&&a.enable(5),E.normalMapTangentSpace&&a.enable(6),E.clearcoat&&a.enable(7),E.iridescence&&a.enable(8),E.alphaTest&&a.enable(9),E.vertexColors&&a.enable(10),E.vertexAlphas&&a.enable(11),E.vertexUv1s&&a.enable(12),E.vertexUv2s&&a.enable(13),E.vertexUv3s&&a.enable(14),E.vertexTangents&&a.enable(15),E.anisotropy&&a.enable(16),E.alphaHash&&a.enable(17),E.batching&&a.enable(18),E.dispersion&&a.enable(19),E.retroreflection&&a.enable(24),E.diffuseRoughness&&a.enable(25),E.batchingColor&&a.enable(20),E.gradientMap&&a.enable(21),E.packedNormalMap&&a.enable(22),E.vertexNormals&&a.enable(23),p.push(a.mask),a.disableAll(),E.fog&&a.enable(0),E.useFog&&a.enable(1),E.flatShading&&a.enable(2),E.logarithmicDepthBuffer&&a.enable(3),E.reversedDepthBuffer&&a.enable(4),E.skinning&&a.enable(5),E.morphTargets&&a.enable(6),E.morphNormals&&a.enable(7),E.morphColors&&a.enable(8),E.premultipliedAlpha&&a.enable(9),E.shadowMapEnabled&&a.enable(10),E.doubleSided&&a.enable(11),E.flipSided&&a.enable(12),E.useDepthPacking&&a.enable(13),E.dithering&&a.enable(14),E.transmission&&a.enable(15),E.sheen&&a.enable(16),E.opaque&&a.enable(17),E.pointsUvs&&a.enable(18),E.decodeVideoTexture&&a.enable(19),E.decodeVideoTextureEmissive&&a.enable(20),E.alphaToCoverage&&a.enable(21),E.numLightProbeGrids>0&&a.enable(22),E.hasPositionAttribute&&a.enable(23),p.push(a.mask)}function _(p){let E=f[p.type],k;if(E){let I=ci[E];k=Kf.clone(I.uniforms)}else k=p.uniforms;return k}function R(p,E){let k=u.get(E);return k!==void 0?++k.usedTimes:(k=new Cy(i,E,p,s),c.push(k),u.set(E,k)),k}function v(p){if(--p.usedTimes===0){let E=c.indexOf(p);c[E]=c[c.length-1],c.pop(),u.delete(p.cacheKey),p.destroy()}}function M(p){o.remove(p)}function S(){o.dispose()}return{getParameters:m,getProgramCacheKey:y,getUniforms:_,acquireProgram:R,releaseProgram:v,releaseShaderCache:M,programs:c,dispose:S}}function Dy(){let i=new WeakMap;function t(a){return i.has(a)}function e(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,l){i.get(a)[o]=l}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function Ny(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.materialVariant!==t.materialVariant?i.materialVariant-t.materialVariant:i.z!==t.z?i.z-t.z:i.id-t.id}function _d(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function yd(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function a(f){let d=0;return f.isInstancedMesh&&(d+=2),f.isSkinnedMesh&&(d+=1),d}function o(f,d,m,y,x,g){let _=i[t];return _===void 0?(_={id:f.id,object:f,geometry:d,material:m,materialVariant:a(f),groupOrder:y,renderOrder:f.renderOrder,z:x,group:g},i[t]=_):(_.id=f.id,_.object=f,_.geometry=d,_.material=m,_.materialVariant=a(f),_.groupOrder=y,_.renderOrder=f.renderOrder,_.z=x,_.group=g),t++,_}function l(f,d,m,y,x,g,_){_.reversedDepth===!0&&(x=-x);let R=o(f,d,m,y,x,g);m.transmission>0?n.push(R):m.transparent===!0?s.push(R):e.push(R)}function c(f,d,m,y,x,g){let _=o(f,d,m,y,x,g);m.transmission>0?n.unshift(_):m.transparent===!0?s.unshift(_):e.unshift(_)}function u(f,d){e.length>1&&e.sort(f||Ny),n.length>1&&n.sort(d||_d),s.length>1&&s.sort(d||_d)}function h(){for(let f=t,d=i.length;f<d;f++){let m=i[f];if(m.id===null)break;m.id=null,m.object=null,m.geometry=null,m.material=null,m.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:l,unshift:c,finish:h,sort:u}}function ky(){let i=new WeakMap;function t(n,s){let r=i.get(n),a;return r===void 0?(a=new yd,i.set(n,[a])):s>=r.length?(a=new yd,r.push(a)):a=r[s],a}function e(){i=new WeakMap}return{get:t,dispose:e}}function Uy(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new H,color:new Et};break;case"SpotLight":e={position:new H,direction:new H,color:new Et,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new H,color:new Et,distance:0,decay:0};break;case"HemisphereLight":e={direction:new H,skyColor:new Et,groundColor:new Et};break;case"RectAreaLight":e={color:new Et,position:new H,halfWidth:new H,halfHeight:new H};break}return i[t.id]=e,e}}}function Fy(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new qt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new qt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new qt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var Oy=0;function zy(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function By(i){let t=new Uy,e=Fy(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new H,r=new le,a=new le;function o(c){let u=0,h=0,f=0,d=0,m=0,y=0,x=0,g=0,_=0,R=0,v=0,M=0,S=0,p=0,E=0,k=0;c.sort(zy);for(let z=0,V=c.length;z<V;z++){let F=c[z],q=F.color,D=F.intensity,G=F.distance,O=null;if(F.shadow&&F.shadow.map&&(F.shadow.map.texture.format===Xi?O=F.shadow.map.texture:O=F.shadow.map.depthTexture||F.shadow.map.texture),F.isAmbientLight)u+=q.r*D,h+=q.g*D,f+=q.b*D;else if(F.isSunLight){let Z=t.get(F);if(Z.color.copy(F.color).multiplyScalar(F.intensity),F.castShadow){let J=F.shadow,nt=e.get(F);nt.shadowIntensity=J.intensity,nt.shadowBias=J.bias,nt.shadowNormalBias=J.normalBias,nt.shadowRadius=J.radius,nt.shadowMapSize.copy(J.mapSize).multiply(J.getFrameExtents()),n.sunShadow[m]=nt,n.sunShadowMap[m]=O;let Mt=J.getViewportCount();for(let bt=0;bt<Mt;bt++)n.sunShadowMatrix[y+bt]=J.getMatrix(bt),n.sunShadowCascade[y+bt]=J._cascadeData[bt];y+=Mt,m++}n.sun[d]=Z,d++}else if(F.isDirectionalLight){let Z=t.get(F);if(Z.color.copy(F.color).multiplyScalar(F.intensity),F.castShadow){let J=F.shadow,nt=e.get(F);nt.shadowIntensity=J.intensity,nt.shadowBias=J.bias,nt.shadowNormalBias=J.normalBias,nt.shadowRadius=J.radius,nt.shadowMapSize=J.mapSize,n.directionalShadow[x]=nt,n.directionalShadowMap[x]=O,n.directionalShadowMatrix[x]=F.shadow.matrix,M++}n.directional[x]=Z,x++}else if(F.isSpotLight){let Z=t.get(F);Z.position.setFromMatrixPosition(F.matrixWorld),Z.color.copy(q).multiplyScalar(D),Z.distance=G,Z.coneCos=Math.cos(F.angle),Z.penumbraCos=Math.cos(F.angle*(1-F.penumbra)),Z.decay=F.decay,n.spot[_]=Z;let J=F.shadow;if(F.map&&(n.spotLightMap[E]=F.map,E++,J.updateMatrices(F),F.castShadow&&k++),n.spotLightMatrix[_]=J.matrix,F.castShadow){let nt=e.get(F);nt.shadowIntensity=J.intensity,nt.shadowBias=J.bias,nt.shadowNormalBias=J.normalBias,nt.shadowRadius=J.radius,nt.shadowMapSize=J.mapSize,n.spotShadow[_]=nt,n.spotShadowMap[_]=O,p++}_++}else if(F.isRectAreaLight){let Z=t.get(F);Z.color.copy(q).multiplyScalar(D),Z.halfWidth.set(F.width*.5,0,0),Z.halfHeight.set(0,F.height*.5,0),n.rectArea[R]=Z,R++}else if(F.isPointLight){let Z=t.get(F);if(Z.color.copy(F.color).multiplyScalar(F.intensity),Z.distance=F.distance,Z.decay=F.decay,F.castShadow){let J=F.shadow,nt=e.get(F);nt.shadowIntensity=J.intensity,nt.shadowBias=J.bias,nt.shadowNormalBias=J.normalBias,nt.shadowRadius=J.radius,nt.shadowMapSize=J.mapSize,nt.shadowCameraNear=J.camera.near,nt.shadowCameraFar=J.camera.far,n.pointShadow[g]=nt,n.pointShadowMap[g]=O,n.pointShadowMatrix[g]=F.shadow.matrix,S++}n.point[g]=Z,g++}else if(F.isHemisphereLight){let Z=t.get(F);Z.skyColor.copy(F.color).multiplyScalar(D),Z.groundColor.copy(F.groundColor).multiplyScalar(D),n.hemi[v]=Z,v++}}R>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=xt.LTC_FLOAT_1,n.rectAreaLTC2=xt.LTC_FLOAT_2):(n.rectAreaLTC1=xt.LTC_HALF_1,n.rectAreaLTC2=xt.LTC_HALF_2)),n.ambient[0]=u,n.ambient[1]=h,n.ambient[2]=f;let I=n.hash;(I.sunLength!==d||I.directionalLength!==x||I.pointLength!==g||I.spotLength!==_||I.rectAreaLength!==R||I.hemiLength!==v||I.numSunShadows!==m||I.numDirectionalShadows!==M||I.numPointShadows!==S||I.numSpotShadows!==p||I.numSpotMaps!==E)&&(n.sun.length=d,n.directional.length=x,n.spot.length=_,n.rectArea.length=R,n.point.length=g,n.hemi.length=v,n.sunShadow.length=m,n.sunShadowMap.length=m,n.sunShadowMatrix.length=y,n.sunShadowCascade.length=y,n.directionalShadow.length=M,n.directionalShadowMap.length=M,n.directionalShadowMatrix.length=M,n.pointShadow.length=S,n.pointShadowMap.length=S,n.pointShadowMatrix.length=S,n.spotShadow.length=p,n.spotShadowMap.length=p,n.spotLightMatrix.length=p+E-k,n.spotLightMap.length=E,n.numSpotLightShadowsWithMaps=k,I.sunLength=d,I.directionalLength=x,I.pointLength=g,I.spotLength=_,I.rectAreaLength=R,I.hemiLength=v,I.numSunShadows=m,I.numDirectionalShadows=M,I.numPointShadows=S,I.numSpotShadows=p,I.numSpotMaps=E,n.version=Oy++)}function l(c,u){let h=0,f=0,d=0,m=0,y=0,x=0,g=u.matrixWorldInverse;for(let _=0,R=c.length;_<R;_++){let v=c[_];if(v.isSunLight){let M=n.sun[h];M.direction.setFromMatrixPosition(v.matrixWorld),M.direction.transformDirection(g),h++}else if(v.isDirectionalLight){let M=n.directional[f];M.direction.setFromMatrixPosition(v.matrixWorld),s.setFromMatrixPosition(v.target.matrixWorld),M.direction.sub(s),M.direction.transformDirection(g),f++}else if(v.isSpotLight){let M=n.spot[m];M.position.setFromMatrixPosition(v.matrixWorld),M.position.applyMatrix4(g),M.direction.setFromMatrixPosition(v.matrixWorld),s.setFromMatrixPosition(v.target.matrixWorld),M.direction.sub(s),M.direction.transformDirection(g),m++}else if(v.isRectAreaLight){let M=n.rectArea[y];M.position.setFromMatrixPosition(v.matrixWorld),M.position.applyMatrix4(g),a.identity(),r.copy(v.matrixWorld),r.premultiply(g),a.extractRotation(r),M.halfWidth.set(v.width*.5,0,0),M.halfHeight.set(0,v.height*.5,0),M.halfWidth.applyMatrix4(a),M.halfHeight.applyMatrix4(a),y++}else if(v.isPointLight){let M=n.point[d];M.position.setFromMatrixPosition(v.matrixWorld),M.position.applyMatrix4(g),d++}else if(v.isHemisphereLight){let M=n.hemi[x];M.direction.setFromMatrixPosition(v.matrixWorld),M.direction.transformDirection(g),x++}}}return{setup:o,setupView:l,state:n}}function vd(i){let t=new By(i),e=[],n=[],s=[];function r(h){u.camera=h,e.length=0,n.length=0,s.length=0}function a(h){h.isLightProbeGrid?s.push(h):e.push(h)}function o(h){n.push(h)}function l(){t.setup(e),s.sort((h,f)=>h.priority-f.priority||h.id-f.id)}function c(h){t.setupView(e,h)}let u={lightsArray:e,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:u,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function Gy(i){let t=new WeakMap;function e(s,r=0){let a=t.get(s),o;return a===void 0?(o=new vd(i),t.set(s,[o])):r>=a.length?(o=new vd(i),a.push(o)):o=a[r],o}function n(){t=new WeakMap}return{get:e,dispose:n}}var Vy=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Hy=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution, 0.0 ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution, 0.0 ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,Wy=[new H(1,0,0),new H(-1,0,0),new H(0,1,0),new H(0,-1,0),new H(0,0,1),new H(0,0,-1)],Xy=[new H(0,-1,0),new H(0,-1,0),new H(0,0,1),new H(0,0,-1),new H(0,-1,0),new H(0,-1,0)],Md=new le,Kr=new H,bu=new H;function qy(i,t,e){let n=new Fi,s=new qt,r=new qt,a=new de,o=new So,l=new wo,c={},u=e.maxTextureSize,h={[Hi]:ke,[ke]:Hi,[ln]:ln},f=new ri({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new qt},radius:{value:4}},vertexShader:Vy,fragmentShader:Hy}),d=f.clone();d.defines.HORIZONTAL_PASS=1;let m=new be;m.setAttribute("position",new Sn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let y=new Wt(m,f),x=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Vr;let g=this.type;this.render=function(S,p,E){if(x.enabled===!1||x.autoUpdate===!1&&x.needsUpdate===!1||S.length===0)return;this.type===gf&&(Ot("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Vr);let k=i.getRenderTarget(),I=i.getActiveCubeFace(),z=i.getActiveMipmapLevel(),V=i.state;V.setBlending(os),V.buffers.depth.getReversed()===!0?V.buffers.color.setClear(0,0,0,0):V.buffers.color.setClear(1,1,1,1),V.buffers.depth.setTest(!0),V.setScissorTest(!1);let F=g!==this.type;F&&p.traverse(function(q){q.material&&(Array.isArray(q.material)?q.material.forEach(D=>D.needsUpdate=!0):q.material.needsUpdate=!0)});for(let q=0,D=S.length;q<D;q++){let G=S[q],O=G.shadow;if(O===void 0){Ot("WebGLShadowMap:",G,"has no shadow.");continue}if(O.autoUpdate===!1&&O.needsUpdate===!1)continue;s.copy(O.mapSize);let Z=O.getFrameExtents();s.multiply(Z),r.copy(O.mapSize),(s.x>u||s.y>u)&&(s.x>u&&(r.x=Math.floor(u/Z.x),s.x=r.x*Z.x,O.mapSize.x=r.x),s.y>u&&(r.y=Math.floor(u/Z.y),s.y=r.y*Z.y,O.mapSize.y=r.y));let J=i.state.buffers.depth.getReversed();if(O.camera._reversedDepth=J,O.map===null||F===!0){if(O.map!==null&&(O.map.depthTexture!==null&&(O.map.depthTexture.dispose(),O.map.depthTexture=null),O.map.dispose()),this.type===Ws){if(G.isPointLight){Ot("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}O.map=new dn(s.x,s.y,{format:Xi,type:Xn,minFilter:nn,magFilter:nn,generateMipmaps:!1}),O.map.texture.name=G.name+".shadowMap",O.map.depthTexture=new wi(s.x,s.y,mn),O.map.depthTexture.name=G.name+".shadowMapDepth",O.map.depthTexture.format=ni,O.map.depthTexture.compareFunction=null,O.map.depthTexture.minFilter=Ae,O.map.depthTexture.magFilter=Ae}else G.isPointLight?(O.map=new ta(s.x),O.map.depthTexture=new Dr(s.x,Wn)):(O.map=new dn(s.x,s.y),O.map.depthTexture=new wi(s.x,s.y,Wn)),O.map.depthTexture.name=G.name+".shadowMap",O.map.depthTexture.format=ni,this.type===Vr?(O.map.depthTexture.compareFunction=J?ou:au,O.map.depthTexture.minFilter=nn,O.map.depthTexture.magFilter=nn):(O.map.depthTexture.compareFunction=null,O.map.depthTexture.minFilter=Ae,O.map.depthTexture.magFilter=Ae);O.camera.updateProjectionMatrix()}O.map.isWebGLCubeRenderTarget!==!0&&(O.map.width!==s.x||O.map.height!==s.y)&&O.map.setSize(s.x,s.y);let nt=O.map.isWebGLCubeRenderTarget?6:O.getViewportCount();G.isPointLight!==!0&&O.updateMatrices(G,E);let Mt=(O.camera.layers.mask&4294967294)!==0?O.camera.layers:E.layers;for(let bt=0;bt<nt;bt++){let Qt=O.getCamera(bt);if(G.isPointLight){let tt=O.camera,_t=O.matrix,wt=G.distance||tt.far;wt!==tt.far&&(tt.far=wt,tt.updateProjectionMatrix()),Kr.setFromMatrixPosition(G.matrixWorld),tt.position.copy(Kr),bu.copy(tt.position),bu.add(Wy[bt]),tt.up.copy(Xy[bt]),tt.lookAt(bu),tt.updateMatrixWorld(),_t.makeTranslation(-Kr.x,-Kr.y,-Kr.z),Md.multiplyMatrices(tt.projectionMatrix,tt.matrixWorldInverse),O._frustum.setFromProjectionMatrix(Md,tt.coordinateSystem,tt.reversedDepth)}if(O.map.isWebGLCubeRenderTarget)i.setRenderTarget(O.map,bt),i.clear();else{bt===0&&(i.setRenderTarget(O.map),i.clear());let tt=O.getViewport(bt);a.set(r.x*tt.x,r.y*tt.y,r.x*tt.z,r.y*tt.w),V.viewport(a)}n=O.getFrustum(bt),v(p,E,Qt,G,Mt,this.type)}O.isPointLightShadow!==!0&&this.type===Ws&&_(O,E),O.needsUpdate=!1}g=this.type,x.needsUpdate=!1,i.setRenderTarget(k,I,z)};function _(S,p){let E=t.update(y);f.defines.VSM_SAMPLES!==S.blurSamples&&(f.defines.VSM_SAMPLES=S.blurSamples,d.defines.VSM_SAMPLES=S.blurSamples,f.needsUpdate=!0,d.needsUpdate=!0),S.mapPass===null?S.mapPass=new dn(s.x,s.y,{format:Xi,type:Xn}):(S.mapPass.width!==S.map.width||S.mapPass.height!==S.map.height)&&S.mapPass.setSize(S.map.width,S.map.height),f.uniforms.shadow_pass.value=S.map.depthTexture,f.uniforms.resolution.value.set(S.map.width,S.map.height),f.uniforms.radius.value=S.radius,i.setRenderTarget(S.mapPass),i.clear(),i.renderBufferDirect(p,null,E,f,y,null),d.uniforms.shadow_pass.value=S.mapPass.texture,d.uniforms.resolution.value.set(S.map.width,S.map.height),d.uniforms.radius.value=S.radius,i.setRenderTarget(S.map),i.clear(),i.renderBufferDirect(p,null,E,d,y,null)}function R(S,p,E,k){let I=null,z=E.isPointLight===!0?S.customDistanceMaterial:S.customDepthMaterial;if(z!==void 0)I=z;else if(I=E.isPointLight===!0?l:o,i.localClippingEnabled&&p.clipShadows===!0&&Array.isArray(p.clippingPlanes)&&p.clippingPlanes.length!==0||p.displacementMap&&p.displacementScale!==0||p.alphaMap&&p.alphaTest>0||p.map&&p.alphaTest>0||p.alphaToCoverage===!0){let V=I.uuid,F=p.uuid,q=c[V];q===void 0&&(q={},c[V]=q);let D=q[F];D===void 0&&(D=I.clone(),q[F]=D,p.addEventListener("dispose",M)),I=D}if(I.visible=p.visible,I.wireframe=p.wireframe,k===Ws?I.side=p.shadowSide!==null?p.shadowSide:p.side:I.side=p.shadowSide!==null?p.shadowSide:h[p.side],I.alphaMap=p.alphaMap,I.alphaTest=p.alphaToCoverage===!0?.5:p.alphaTest,I.map=p.map,I.clipShadows=p.clipShadows,I.clippingPlanes=p.clippingPlanes,I.clipIntersection=p.clipIntersection,I.displacementMap=p.displacementMap,I.displacementScale=p.displacementScale,I.displacementBias=p.displacementBias,I.wireframeLinewidth=p.wireframeLinewidth,I.linewidth=p.linewidth,E.isPointLight===!0&&I.isMeshDistanceMaterial===!0){let V=i.properties.get(I);V.light=E}return I}function v(S,p,E,k,I,z){if(S.visible===!1)return;if(S.layers.test(I)&&(S.isMesh||S.isLine||S.isPoints)&&(S.castShadow||S.receiveShadow&&z===Ws)&&(!S.frustumCulled||S.intersectsFrustum(n))){S.modelViewMatrix.multiplyMatrices(E.matrixWorldInverse,S.matrixWorld);let q=t.update(S),D=S.material;if(Array.isArray(D)){let G=q.groups;for(let O=0,Z=G.length;O<Z;O++){let J=G[O],nt=D[J.materialIndex];if(nt&&nt.visible){let Mt=R(S,nt,k,z);S.onBeforeShadow(i,S,p,E,q,Mt,J),i.renderBufferDirect(E,null,q,Mt,S,J),S.onAfterShadow(i,S,p,E,q,Mt,J)}}}else if(D.visible){let G=R(S,D,k,z);S.onBeforeShadow(i,S,p,E,q,G,null),i.renderBufferDirect(E,null,q,G,S,null),S.onAfterShadow(i,S,p,E,q,G,null)}}let F=S.children;for(let q=0,D=F.length;q<D;q++)v(F[q],p,E,k,I,z)}function M(S){S.target.removeEventListener("dispose",M);for(let E in c){let k=c[E],I=S.target.uuid;I in k&&(k[I].dispose(),delete k[I])}}}function Yy(i,t){function e(){let N=!1,$=new de,st=null,ot=new de(0,0,0,0);return{setMask:function(pt){st!==pt&&!N&&(i.colorMask(pt,pt,pt,pt),st=pt)},setLocked:function(pt){N=pt},setClear:function(pt,mt,kt,rt,Yt){Yt===!0&&(pt*=rt,mt*=rt,kt*=rt),$.set(pt,mt,kt,rt),ot.equals($)===!1&&(i.clearColor(pt,mt,kt,rt),ot.copy($))},reset:function(){N=!1,st=null,ot.set(-1,0,0,0)}}}function n(){let N=!1,$=!1,st=null,ot=null,pt=null;return{setReversed:function(mt){if($!==mt){let kt=t.get("EXT_clip_control");mt?kt.clipControlEXT(kt.LOWER_LEFT_EXT,kt.ZERO_TO_ONE_EXT):kt.clipControlEXT(kt.LOWER_LEFT_EXT,kt.NEGATIVE_ONE_TO_ONE_EXT),$=mt;let rt=pt;pt=null,this.setClear(rt)}},getReversed:function(){return $},setTest:function(mt){mt?yt(i.DEPTH_TEST):Xt(i.DEPTH_TEST)},setMask:function(mt){st!==mt&&!N&&(i.depthMask(mt),st=mt)},setFunc:function(mt){if($&&(mt=Jf[mt]),ot!==mt){switch(mt){case ro:i.depthFunc(i.NEVER);break;case ao:i.depthFunc(i.ALWAYS);break;case oo:i.depthFunc(i.LESS);break;case Os:i.depthFunc(i.LEQUAL);break;case lo:i.depthFunc(i.EQUAL);break;case co:i.depthFunc(i.GEQUAL);break;case uo:i.depthFunc(i.GREATER);break;case ho:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}ot=mt}},setLocked:function(mt){N=mt},setClear:function(mt){pt!==mt&&(pt=mt,$&&(mt=1-mt),i.clearDepth(mt))},reset:function(){N=!1,st=null,ot=null,pt=null,$=!1}}}function s(){let N=!1,$=null,st=null,ot=null,pt=null,mt=null,kt=null,rt=null,Yt=null;return{setTest:function(Ct){N||(Ct?yt(i.STENCIL_TEST):Xt(i.STENCIL_TEST))},setMask:function(Ct){$!==Ct&&!N&&(i.stencilMask(Ct),$=Ct)},setFunc:function(Ct,gt,Zt){(st!==Ct||ot!==gt||pt!==Zt)&&(i.stencilFunc(Ct,gt,Zt),st=Ct,ot=gt,pt=Zt)},setOp:function(Ct,gt,Zt){(mt!==Ct||kt!==gt||rt!==Zt)&&(i.stencilOp(Ct,gt,Zt),mt=Ct,kt=gt,rt=Zt)},setLocked:function(Ct){N=Ct},setClear:function(Ct){Yt!==Ct&&(i.clearStencil(Ct),Yt=Ct)},reset:function(){N=!1,$=null,st=null,ot=null,pt=null,mt=null,kt=null,rt=null,Yt=null}}}let r=new e,a=new n,o=new s,l={},c=new WeakMap,u={},h={},f={},d=new WeakMap,m=[],y=null,x=!1,g=null,_=null,R=null,v=null,M=null,S=null,p=null,E=new Et(0,0,0),k=0,I=!1,z=null,V=null,F=null,q=null,D=null,G=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),O=!1,Z=0,J=i.getParameter(i.VERSION);J.indexOf("WebGL")!==-1?(Z=parseFloat(/^WebGL (\d)/.exec(J)[1]),O=Z>=1):J.indexOf("OpenGL ES")!==-1&&(Z=parseFloat(/^OpenGL ES (\d)/.exec(J)[1]),O=Z>=2);let nt=null,Mt={},bt=i.getParameter(i.SCISSOR_BOX),Qt=i.getParameter(i.VIEWPORT),tt=new de().fromArray(bt),_t=new de().fromArray(Qt);function wt(N,$,st,ot){let pt=new Uint8Array(4),mt=i.createTexture();i.bindTexture(N,mt),i.texParameteri(N,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(N,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let kt=0;kt<st;kt++)N===i.TEXTURE_3D||N===i.TEXTURE_2D_ARRAY?i.texImage3D($,0,i.RGBA,1,1,ot,0,i.RGBA,i.UNSIGNED_BYTE,pt):i.texImage2D($+kt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,pt);return mt}let Lt={};Lt[i.TEXTURE_2D]=wt(i.TEXTURE_2D,i.TEXTURE_2D,1),Lt[i.TEXTURE_CUBE_MAP]=wt(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Lt[i.TEXTURE_2D_ARRAY]=wt(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Lt[i.TEXTURE_3D]=wt(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),yt(i.DEPTH_TEST),a.setFunc(Os),ye(!1),In(zc),yt(i.CULL_FACE),Te(os);function yt(N){u[N]!==!0&&(i.enable(N),u[N]=!0)}function Xt(N){u[N]!==!1&&(i.disable(N),u[N]=!1)}function Re(N,$){return N===i.FRAMEBUFFER?f[i.DRAW_FRAMEBUFFER]===$&&f[i.READ_FRAMEBUFFER]===$?!1:(i.bindFramebuffer(i.FRAMEBUFFER,$),f[i.DRAW_FRAMEBUFFER]=$,f[i.READ_FRAMEBUFFER]=$,!0):f[N]===$?!1:(i.bindFramebuffer(N,$),f[N]=$,!0)}function Dt(N){return N===i.FRAMEBUFFER&&(N=i.DRAW_FRAMEBUFFER),f[N]||null}function ce(N,$){let st=m,ot=!1;if(N){st=d.get($),st===void 0&&(st=[],d.set($,st));let pt=N.textures;if(st.length!==pt.length||st[0]!==i.COLOR_ATTACHMENT0){for(let mt=0,kt=pt.length;mt<kt;mt++)st[mt]=i.COLOR_ATTACHMENT0+mt;st.length=pt.length,ot=!0}}else st[0]!==i.BACK&&(st[0]=i.BACK,ot=!0);ot&&i.drawBuffers(st)}function _e(N){return y!==N?(i.useProgram(N),y=N,!0):!1}let te={[ls]:i.FUNC_ADD,[_f]:i.FUNC_SUBTRACT,[yf]:i.FUNC_REVERSE_SUBTRACT};te[vf]=i.MIN,te[Mf]=i.MAX;let Ge={[bf]:i.ZERO,[Sf]:i.ONE,[wf]:i.SRC_COLOR,[Hc]:i.SRC_ALPHA,[If]:i.SRC_ALPHA_SATURATE,[Rf]:i.DST_COLOR,[Tf]:i.DST_ALPHA,[Af]:i.ONE_MINUS_SRC_COLOR,[Wc]:i.ONE_MINUS_SRC_ALPHA,[Cf]:i.ONE_MINUS_DST_COLOR,[Ef]:i.ONE_MINUS_DST_ALPHA,[Pf]:i.CONSTANT_COLOR,[Lf]:i.ONE_MINUS_CONSTANT_COLOR,[Df]:i.CONSTANT_ALPHA,[Nf]:i.ONE_MINUS_CONSTANT_ALPHA};function Te(N,$,st,ot,pt,mt,kt,rt,Yt,Ct){if(N===os){x===!0&&(Xt(i.BLEND),x=!1);return}if(x===!1&&(yt(i.BLEND),x=!0),N!==xf){if(N!==g||Ct!==I){if((_!==ls||M!==ls)&&(i.blendEquation(i.FUNC_ADD),_=ls,M=ls),Ct)switch(N){case Xs:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Bc:i.blendFunc(i.ONE,i.ONE);break;case Gc:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Vc:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:Ut("WebGLState: Invalid blending: ",N);break}else switch(N){case Xs:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Bc:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Gc:Ut("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Vc:Ut("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Ut("WebGLState: Invalid blending: ",N);break}R=null,v=null,S=null,p=null,E.set(0,0,0),k=0,g=N,I=Ct}return}pt=pt||$,mt=mt||st,kt=kt||ot,($!==_||pt!==M)&&(i.blendEquationSeparate(te[$],te[pt]),_=$,M=pt),(st!==R||ot!==v||mt!==S||kt!==p)&&(i.blendFuncSeparate(Ge[st],Ge[ot],Ge[mt],Ge[kt]),R=st,v=ot,S=mt,p=kt),(rt.equals(E)===!1||Yt!==k)&&(i.blendColor(rt.r,rt.g,rt.b,Yt),E.copy(rt),k=Yt),g=N,I=!1}function xn(N,$){N.side===ln?Xt(i.CULL_FACE):yt(i.CULL_FACE);let st=N.side===ke;$&&(st=!st),ye(st),N.blending===Xs&&N.transparent===!1?Te(os):Te(N.blending,N.blendEquation,N.blendSrc,N.blendDst,N.blendEquationAlpha,N.blendSrcAlpha,N.blendDstAlpha,N.blendColor,N.blendAlpha,N.premultipliedAlpha),a.setFunc(N.depthFunc),a.setTest(N.depthTest),a.setMask(N.depthWrite),r.setMask(N.colorWrite);let ot=N.stencilWrite;o.setTest(ot),ot&&(o.setMask(N.stencilWriteMask),o.setFunc(N.stencilFunc,N.stencilRef,N.stencilFuncMask),o.setOp(N.stencilFail,N.stencilZFail,N.stencilZPass)),un(N.polygonOffset,N.polygonOffsetFactor,N.polygonOffsetUnits),N.alphaToCoverage===!0?yt(i.SAMPLE_ALPHA_TO_COVERAGE):Xt(i.SAMPLE_ALPHA_TO_COVERAGE)}function ye(N){z!==N&&(N?i.frontFace(i.CW):i.frontFace(i.CCW),z=N)}function In(N){N!==pf?(yt(i.CULL_FACE),N!==V&&(N===zc?i.cullFace(i.BACK):N===mf?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Xt(i.CULL_FACE),V=N}function Ve(N){N!==F&&(O&&i.lineWidth(N),F=N)}function un(N,$,st){N?(yt(i.POLYGON_OFFSET_FILL),(q!==$||D!==st)&&(q=$,D=st,a.getReversed()&&($=-$,st=-st),i.polygonOffset($,st))):Xt(i.POLYGON_OFFSET_FILL)}function _n(N){N?yt(i.SCISSOR_TEST):Xt(i.SCISSOR_TEST)}function yn(N){N===void 0&&(N=i.TEXTURE0+G-1),nt!==N&&(i.activeTexture(N),nt=N)}function B(N,$,st){st===void 0&&(nt===null?st=i.TEXTURE0+G-1:st=nt);let ot=Mt[st];ot===void 0&&(ot={type:void 0,texture:void 0},Mt[st]=ot),(ot.type!==N||ot.texture!==$)&&(nt!==st&&(i.activeTexture(st),nt=st),i.bindTexture(N,$||Lt[N]),ot.type=N,ot.texture=$)}function vn(){let N=Mt[nt];N!==void 0&&N.type!==void 0&&(i.bindTexture(N.type,null),N.type=void 0,N.texture=void 0)}function ve(){try{i.compressedTexImage2D(...arguments)}catch(N){Ut("WebGLState:",N)}}function Me(){try{i.compressedTexImage3D(...arguments)}catch(N){Ut("WebGLState:",N)}}function ut(){try{i.texSubImage2D(...arguments)}catch(N){Ut("WebGLState:",N)}}function De(){try{i.texSubImage3D(...arguments)}catch(N){Ut("WebGLState:",N)}}function Nt(){try{i.compressedTexSubImage2D(...arguments)}catch(N){Ut("WebGLState:",N)}}function Vt(){try{i.compressedTexSubImage3D(...arguments)}catch(N){Ut("WebGLState:",N)}}function C(){try{i.texStorage2D(...arguments)}catch(N){Ut("WebGLState:",N)}}function w(){try{i.texStorage3D(...arguments)}catch(N){Ut("WebGLState:",N)}}function W(){try{i.texImage2D(...arguments)}catch(N){Ut("WebGLState:",N)}}function it(){try{i.texImage3D(...arguments)}catch(N){Ut("WebGLState:",N)}}function et(N){return h[N]!==void 0?h[N]:i.getParameter(N)}function lt(N,$){h[N]!==$&&(i.pixelStorei(N,$),h[N]=$)}function ht(N){tt.equals(N)===!1&&(i.scissor(N.x,N.y,N.z,N.w),tt.copy(N))}function K(N){_t.equals(N)===!1&&(i.viewport(N.x,N.y,N.z,N.w),_t.copy(N))}function Q(N,$){let st=c.get($);st===void 0&&(st=new WeakMap,c.set($,st));let ot=st.get(N);ot===void 0&&(ot=i.getUniformBlockIndex($,N.name),i.uniformBlockBinding($,ot,ot),st.set(N,ot))}function ct(N,$,st){let pt=c.get($).get(N);l[pt]!==st&&(i.bindBufferBase(i.UNIFORM_BUFFER,pt,st),l[pt]=st)}function St(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),u={},h={},nt=null,Mt={},f={},l={},d=new WeakMap,m=[],y=null,x=!1,g=null,_=null,R=null,v=null,M=null,S=null,p=null,E=new Et(0,0,0),k=0,I=!1,z=null,V=null,F=null,q=null,D=null,tt.set(0,0,i.canvas.width,i.canvas.height),_t.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:yt,disable:Xt,bindFramebuffer:Re,getBoundFramebuffer:Dt,drawBuffers:ce,useProgram:_e,setBlending:Te,setMaterial:xn,setFlipSided:ye,setCullFace:In,setLineWidth:Ve,setPolygonOffset:un,setScissorTest:_n,activeTexture:yn,bindTexture:B,unbindTexture:vn,compressedTexImage2D:ve,compressedTexImage3D:Me,texImage2D:W,texImage3D:it,pixelStorei:lt,getParameter:et,updateUBOMapping:Q,uniformBlockBinding:ct,texStorage2D:C,texStorage3D:w,texSubImage2D:ut,texSubImage3D:De,compressedTexSubImage2D:Nt,compressedTexSubImage3D:Vt,scissor:ht,viewport:K,reset:St}}function jy(i,t,e,n,s,r,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator=="undefined"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new qt,u=new WeakMap,h=new Set,f,d=new WeakMap,m=new Set,y=new FinalizationRegistry(C=>m.delete(C)),x=!1;try{x=typeof OffscreenCanvas!="undefined"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(C,w){return x?new OffscreenCanvas(C,w):Mr("canvas")}function _(C,w,W){let it=1,et=Vt(C);if((et.width>W||et.height>W)&&(it=W/Math.max(et.width,et.height)),it<1)if(typeof HTMLImageElement!="undefined"&&C instanceof HTMLImageElement||typeof HTMLCanvasElement!="undefined"&&C instanceof HTMLCanvasElement||typeof ImageBitmap!="undefined"&&C instanceof ImageBitmap||typeof VideoFrame!="undefined"&&C instanceof VideoFrame){let lt=Math.floor(it*et.width),ht=Math.floor(it*et.height);f===void 0&&(f=g(lt,ht));let K=w?g(lt,ht):f;return K.width=lt,K.height=ht,K.getContext("2d").drawImage(C,0,0,lt,ht),Ot("WebGLRenderer: Texture has been resized from ("+et.width+"x"+et.height+") to ("+lt+"x"+ht+")."),K}else return"data"in C&&Ot("WebGLRenderer: Image in DataTexture is too big ("+et.width+"x"+et.height+")."),C;return C}function R(C){return C.type===mn&&(t.has("OES_texture_float_linear")===!1||t.has("EXT_color_buffer_float")===!1)?!1:C.generateMipmaps}function v(C){i.generateMipmap(C)}function M(C){return C.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:C.isWebGL3DRenderTarget?i.TEXTURE_3D:C.isWebGLArrayRenderTarget||C.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function S(C,w,W,it,et,lt=!1){if(C!==null){if(i[C]!==void 0)return i[C];Ot("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+C+"'")}let ht;it&&(ht=t.get("EXT_texture_norm16"),ht||Ot("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let K=w;if(w===i.RED&&(W===i.FLOAT&&(K=i.R32F),W===i.HALF_FLOAT&&(K=i.R16F),W===i.UNSIGNED_BYTE&&(K=i.R8),W===i.UNSIGNED_SHORT&&ht&&(K=ht.R16_EXT),W===i.SHORT&&ht&&(K=ht.R16_SNORM_EXT)),w===i.RED_INTEGER&&(W===i.UNSIGNED_BYTE&&(K=i.R8UI),W===i.UNSIGNED_SHORT&&(K=i.R16UI),W===i.UNSIGNED_INT&&(K=i.R32UI),W===i.BYTE&&(K=i.R8I),W===i.SHORT&&(K=i.R16I),W===i.INT&&(K=i.R32I)),w===i.RG&&(W===i.FLOAT&&(K=i.RG32F),W===i.HALF_FLOAT&&(K=i.RG16F),W===i.UNSIGNED_BYTE&&(K=i.RG8),W===i.UNSIGNED_SHORT&&ht&&(K=ht.RG16_EXT),W===i.SHORT&&ht&&(K=ht.RG16_SNORM_EXT)),w===i.RG_INTEGER&&(W===i.UNSIGNED_BYTE&&(K=i.RG8UI),W===i.UNSIGNED_SHORT&&(K=i.RG16UI),W===i.UNSIGNED_INT&&(K=i.RG32UI),W===i.BYTE&&(K=i.RG8I),W===i.SHORT&&(K=i.RG16I),W===i.INT&&(K=i.RG32I)),w===i.RGB_INTEGER&&(W===i.UNSIGNED_BYTE&&(K=i.RGB8UI),W===i.UNSIGNED_SHORT&&(K=i.RGB16UI),W===i.UNSIGNED_INT&&(K=i.RGB32UI),W===i.BYTE&&(K=i.RGB8I),W===i.SHORT&&(K=i.RGB16I),W===i.INT&&(K=i.RGB32I)),w===i.RGBA_INTEGER&&(W===i.UNSIGNED_BYTE&&(K=i.RGBA8UI),W===i.UNSIGNED_SHORT&&(K=i.RGBA16UI),W===i.UNSIGNED_INT&&(K=i.RGBA32UI),W===i.BYTE&&(K=i.RGBA8I),W===i.SHORT&&(K=i.RGBA16I),W===i.INT&&(K=i.RGBA32I)),w===i.RGB&&(W===i.UNSIGNED_SHORT&&ht&&(K=ht.RGB16_EXT),W===i.SHORT&&ht&&(K=ht.RGB16_SNORM_EXT),W===i.UNSIGNED_INT_5_9_9_9_REV&&(K=i.RGB9_E5),W===i.UNSIGNED_INT_10F_11F_11F_REV&&(K=i.R11F_G11F_B10F)),w===i.RGBA){let Q=lt?vr:ne.getTransfer(et);W===i.FLOAT&&(K=i.RGBA32F),W===i.HALF_FLOAT&&(K=i.RGBA16F),W===i.UNSIGNED_BYTE&&(K=Q===oe?i.SRGB8_ALPHA8:i.RGBA8),W===i.UNSIGNED_SHORT&&ht&&(K=ht.RGBA16_EXT),W===i.SHORT&&ht&&(K=ht.RGBA16_SNORM_EXT),W===i.UNSIGNED_SHORT_4_4_4_4&&(K=i.RGBA4),W===i.UNSIGNED_SHORT_5_5_5_1&&(K=i.RGB5_A1)}return(K===i.R16F||K===i.R32F||K===i.RG16F||K===i.RG32F||K===i.RGBA16F||K===i.RGBA32F)&&t.get("EXT_color_buffer_float"),K}function p(C,w){let W;return C?w===null||w===Wn||w===us?W=i.DEPTH24_STENCIL8:w===mn?W=i.DEPTH32F_STENCIL8:w===qs&&(W=i.DEPTH24_STENCIL8,Ot("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):w===null||w===Wn||w===us?W=i.DEPTH_COMPONENT24:w===mn?W=i.DEPTH_COMPONENT32F:w===qs&&(W=i.DEPTH_COMPONENT16),W}function E(C,w){return R(C)===!0||C.isFramebufferTexture&&C.minFilter!==Ae&&C.minFilter!==nn?Math.log2(Math.max(w.width,w.height))+1:C.mipmaps.length>0?C.mipmaps.length:C.isCompressedTexture&&Array.isArray(C.image)?w.mipmaps.length:1}function k(C){let w=new WeakRef(C);n.get(C).__ref=w,m.add(w),y.register(C,w,w)}function I(C){let w=n.get(C).__ref;w!==void 0&&(m.delete(w),y.unregister(w))}function z(C){F(C.target)}function V(C){q(C.target)}function F(C){C.removeEventListener("dispose",z),I(C),G(C),C.isVideoTexture&&u.delete(C),C.isHTMLTexture&&h.delete(C)}function q(C){C.removeEventListener("dispose",V),I(C),Z(C)}function D(){for(let C of m){let w=C.deref();w!==void 0&&(w.isRenderTarget===!0?q(w):F(w))}m.clear(),h.clear()}function G(C){let w=n.get(C);if(w.__webglInit===void 0)return;let W=C.source,it=d.get(W);if(it){let et=it[w.__cacheKey];et.usedTimes--,et.usedTimes===0&&O(C),Object.keys(it).length===0&&d.delete(W)}n.remove(C)}function O(C){let w=n.get(C);i.deleteTexture(w.__webglTexture);let W=C.source,it=d.get(W);delete it[w.__cacheKey],a.memory.textures--}function Z(C){let w=n.get(C);w.__depthDisposeCallback&&w.__depthDisposeCallback();let W=C.depthTexture;if(W&&W.renderTarget===C&&F(W),C.isWebGLCubeRenderTarget)for(let et=0;et<6;et++){if(Array.isArray(w.__webglFramebuffer[et]))for(let lt=0;lt<w.__webglFramebuffer[et].length;lt++)i.deleteFramebuffer(w.__webglFramebuffer[et][lt]);else i.deleteFramebuffer(w.__webglFramebuffer[et]);w.__webglDepthbuffer&&i.deleteRenderbuffer(w.__webglDepthbuffer[et])}else{if(Array.isArray(w.__webglFramebuffer))for(let et=0;et<w.__webglFramebuffer.length;et++)i.deleteFramebuffer(w.__webglFramebuffer[et]);else i.deleteFramebuffer(w.__webglFramebuffer);if(w.__webglDepthbuffer&&i.deleteRenderbuffer(w.__webglDepthbuffer),w.__webglMultisampledFramebuffer&&i.deleteFramebuffer(w.__webglMultisampledFramebuffer),w.__webglColorRenderbuffer)for(let et=0;et<w.__webglColorRenderbuffer.length;et++)w.__webglColorRenderbuffer[et]&&i.deleteRenderbuffer(w.__webglColorRenderbuffer[et]);w.__webglDepthRenderbuffer&&i.deleteRenderbuffer(w.__webglDepthRenderbuffer)}let it=C.textures;for(let et=0,lt=it.length;et<lt;et++){let ht=n.get(it[et]);ht.__webglTexture&&(i.deleteTexture(ht.__webglTexture),a.memory.textures--),n.remove(it[et])}n.remove(C)}let J=0;function nt(){J=0}function Mt(){return J}function bt(C){J=C}function Qt(){let C=J;return C>=s.maxTextures&&Ot("WebGLTextures: Trying to use "+(C+1)+" texture units while this GPU supports only "+s.maxTextures),J+=1,C}function tt(C){let w=[];return w.push(C.wrapS),w.push(C.wrapT),w.push(C.wrapR||0),w.push(C.magFilter),w.push(C.minFilter),w.push(C.anisotropy),w.push(C.internalFormat),w.push(C.format),w.push(C.type),w.push(C.generateMipmaps),w.push(C.mipmapsAutoUpdate),w.push(C.premultiplyAlpha),w.push(C.flipY),w.push(C.unpackAlignment),w.push(C.colorSpace),w.join()}function _t(C,w){let W=n.get(C);if(C.isVideoTexture&&De(C),C.isRenderTargetTexture===!1&&C.isExternalTexture!==!0&&C.version>0&&W.__version!==C.version){let it=C.image;if(it===null)Ot("WebGLRenderer: Texture marked for update but no image data found.");else if(it.complete===!1)Ot("WebGLRenderer: Texture marked for update but image is incomplete");else{Te(W,C,w);return}}else C.isExternalTexture&&(W.__webglTexture=C.sourceTexture?C.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,W.__webglTexture,i.TEXTURE0+w)}function wt(C,w){let W=n.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&W.__version!==C.version){Te(W,C,w);return}else C.isExternalTexture&&(W.__webglTexture=C.sourceTexture?C.sourceTexture:null);e.bindTexture(i.TEXTURE_2D_ARRAY,W.__webglTexture,i.TEXTURE0+w)}function Lt(C,w){let W=n.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&W.__version!==C.version){Te(W,C,w);return}e.bindTexture(i.TEXTURE_3D,W.__webglTexture,i.TEXTURE0+w)}function yt(C,w){let W=n.get(C);if(C.version>0&&W.__version!==C.version){xn(W,C,w);return}e.bindTexture(i.TEXTURE_CUBE_MAP,W.__webglTexture,i.TEXTURE0+w)}let Xt={[fo]:i.REPEAT,[ti]:i.CLAMP_TO_EDGE,[po]:i.MIRRORED_REPEAT},Re={[Ae]:i.NEAREST,[zo]:i.NEAREST_MIPMAP_NEAREST,[Qc]:i.NEAREST_MIPMAP_LINEAR,[nn]:i.LINEAR,[Ff]:i.LINEAR_MIPMAP_NEAREST,[cs]:i.LINEAR_MIPMAP_LINEAR},Dt={[Gf]:i.NEVER,[lu]:i.ALWAYS,[Vf]:i.LESS,[au]:i.LEQUAL,[Hf]:i.EQUAL,[ou]:i.GEQUAL,[Wf]:i.GREATER,[Xf]:i.NOTEQUAL};function ce(C,w){let W=w.magFilter,it=w.minFilter;if(w.type===mn&&w.format!==ni&&w.format!==oi&&t.has("OES_texture_float_linear")===!1&&((W!==Ae||it!==Ae&&it!==zo)&&ei("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),W=Ae,it=it!==Ae&&it!==nn&&w.mipmaps.length>0?zo:Ae),i.texParameteri(C,i.TEXTURE_WRAP_S,Xt[w.wrapS]),i.texParameteri(C,i.TEXTURE_WRAP_T,Xt[w.wrapT]),(C===i.TEXTURE_3D||C===i.TEXTURE_2D_ARRAY)&&i.texParameteri(C,i.TEXTURE_WRAP_R,Xt[w.wrapR]),i.texParameteri(C,i.TEXTURE_MAG_FILTER,Re[W]),i.texParameteri(C,i.TEXTURE_MIN_FILTER,Re[it]),w.compareFunction&&(i.texParameteri(C,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(C,i.TEXTURE_COMPARE_FUNC,Dt[w.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(w.magFilter===Ae||w.minFilter!==Qc&&w.minFilter!==cs||w.type===mn&&t.has("OES_texture_float_linear")===!1)return;if(w.anisotropy>1||n.get(w).__currentAnisotropy){let et=t.get("EXT_texture_filter_anisotropic");i.texParameterf(C,et.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(w.anisotropy,s.getMaxAnisotropy())),n.get(w).__currentAnisotropy=w.anisotropy}}}function _e(C,w){let W=!1;C.__webglInit===void 0&&(C.__webglInit=!0,w.addEventListener("dispose",z),k(w));let it=w.source,et=d.get(it);et===void 0&&(et={},d.set(it,et));let lt=tt(w);if(lt!==C.__cacheKey){et[lt]===void 0&&(et[lt]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,W=!0),et[lt].usedTimes++;let ht=et[C.__cacheKey];ht!==void 0&&(et[C.__cacheKey].usedTimes--,ht.usedTimes===0&&O(w)),C.__cacheKey=lt,C.__webglTexture=et[lt].texture}return W}function te(C,w,W){return Math.floor(Math.floor(C/W)/w)}function Ge(C,w,W,it){let lt=C.updateRanges;if(lt.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,w.width,w.height,W,it,w.data);else{lt.sort((St,N)=>St.start-N.start);let ht=0;for(let St=1;St<lt.length;St++){let N=lt[ht],$=lt[St],st=N.start+N.count,ot=te($.start,w.width,4),pt=te(N.start,w.width,4);$.start<=st+1&&ot===pt&&te($.start+$.count-1,w.width,4)===ot?N.count=Math.max(N.count,$.start+$.count-N.start):(++ht,lt[ht]=$)}lt.length=ht+1;let K=e.getParameter(i.UNPACK_ROW_LENGTH),Q=e.getParameter(i.UNPACK_SKIP_PIXELS),ct=e.getParameter(i.UNPACK_SKIP_ROWS);e.pixelStorei(i.UNPACK_ROW_LENGTH,w.width);for(let St=0,N=lt.length;St<N;St++){let $=lt[St],st=Math.floor($.start/4),ot=Math.ceil($.count/4),pt=st%w.width,mt=Math.floor(st/w.width),kt=ot,rt=1;e.pixelStorei(i.UNPACK_SKIP_PIXELS,pt),e.pixelStorei(i.UNPACK_SKIP_ROWS,mt),e.texSubImage2D(i.TEXTURE_2D,0,pt,mt,kt,rt,W,it,w.data)}C.clearUpdateRanges(),e.pixelStorei(i.UNPACK_ROW_LENGTH,K),e.pixelStorei(i.UNPACK_SKIP_PIXELS,Q),e.pixelStorei(i.UNPACK_SKIP_ROWS,ct)}}function Te(C,w,W){let it=i.TEXTURE_2D;(w.isDataArrayTexture||w.isCompressedArrayTexture)&&(it=i.TEXTURE_2D_ARRAY),w.isData3DTexture&&(it=i.TEXTURE_3D);let et=_e(C,w),lt=w.source;e.bindTexture(it,C.__webglTexture,i.TEXTURE0+W);let ht=n.get(lt);if(lt.version!==ht.__version||et===!0){if(e.activeTexture(i.TEXTURE0+W),(typeof ImageBitmap!="undefined"&&w.image instanceof ImageBitmap)===!1){let rt=ne.getPrimaries(ne.workingColorSpace),Yt=w.colorSpace===Ei?null:ne.getPrimaries(w.colorSpace),Ct=w.colorSpace===Ei||rt===Yt?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,w.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ct)}e.pixelStorei(i.UNPACK_ALIGNMENT,w.unpackAlignment);let Q=_(w.image,!1,s.maxTextureSize);Q=Nt(w,Q);let ct=r.convert(w.format,w.colorSpace),St=r.convert(w.type),N=S(w.internalFormat,ct,St,w.normalized,w.colorSpace,w.isVideoTexture);ce(it,w);let $,st=w.mipmaps,ot=w.isVideoTexture!==!0,pt=ht.__version===void 0||et===!0,mt=lt.dataReady,kt=E(w,Q);if(w.isDepthTexture)N=p(w.format===oi,w.type),pt&&(ot?e.texStorage2D(i.TEXTURE_2D,1,N,Q.width,Q.height):e.texImage2D(i.TEXTURE_2D,0,N,Q.width,Q.height,0,ct,St,null));else if(w.isDataTexture)if(st.length>0){ot&&pt&&e.texStorage2D(i.TEXTURE_2D,kt,N,st[0].width,st[0].height);for(let rt=0,Yt=st.length;rt<Yt;rt++)$=st[rt],ot?mt&&e.texSubImage2D(i.TEXTURE_2D,rt,0,0,$.width,$.height,ct,St,$.data):e.texImage2D(i.TEXTURE_2D,rt,N,$.width,$.height,0,ct,St,$.data);w.generateMipmaps=!1}else ot?(pt&&e.texStorage2D(i.TEXTURE_2D,kt,N,Q.width,Q.height),mt&&Ge(w,Q,ct,St)):e.texImage2D(i.TEXTURE_2D,0,N,Q.width,Q.height,0,ct,St,Q.data);else if(w.isCompressedTexture)if(w.isCompressedArrayTexture){ot&&pt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,kt,N,st[0].width,st[0].height,Q.depth);for(let rt=0,Yt=st.length;rt<Yt;rt++)if($=st[rt],w.format!==qn)if(ct!==null)if(ot){if(mt)if(w.layerUpdates.size>0){let Ct=mu($.width,$.height,w.format,w.type);for(let gt of w.layerUpdates){let Zt=$.data.subarray(gt*Ct/$.data.BYTES_PER_ELEMENT,(gt+1)*Ct/$.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,rt,0,0,gt,$.width,$.height,1,ct,Zt)}}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,rt,0,0,0,$.width,$.height,Q.depth,ct,$.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,rt,N,$.width,$.height,Q.depth,0,$.data,0,0);else Ot("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ot?mt&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,rt,0,0,0,$.width,$.height,Q.depth,ct,St,$.data):e.texImage3D(i.TEXTURE_2D_ARRAY,rt,N,$.width,$.height,Q.depth,0,ct,St,$.data);w.layerUpdates.size>0&&w.clearLayerUpdates()}else{ot&&pt&&e.texStorage2D(i.TEXTURE_2D,kt,N,st[0].width,st[0].height);for(let rt=0,Yt=st.length;rt<Yt;rt++)$=st[rt],w.format!==qn?ct!==null?ot?mt&&e.compressedTexSubImage2D(i.TEXTURE_2D,rt,0,0,$.width,$.height,ct,$.data):e.compressedTexImage2D(i.TEXTURE_2D,rt,N,$.width,$.height,0,$.data):Ot("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ot?mt&&e.texSubImage2D(i.TEXTURE_2D,rt,0,0,$.width,$.height,ct,St,$.data):e.texImage2D(i.TEXTURE_2D,rt,N,$.width,$.height,0,ct,St,$.data)}else if(w.isDataArrayTexture)if(ot){if(pt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,kt,N,Q.width,Q.height,Q.depth),mt)if(w.layerUpdates.size>0){let rt=mu(Q.width,Q.height,w.format,w.type);for(let Yt of w.layerUpdates){let Ct=Q.data.subarray(Yt*rt/Q.data.BYTES_PER_ELEMENT,(Yt+1)*rt/Q.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,Yt,Q.width,Q.height,1,ct,St,Ct)}w.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,Q.width,Q.height,Q.depth,ct,St,Q.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,N,Q.width,Q.height,Q.depth,0,ct,St,Q.data);else if(w.isData3DTexture)ot?(pt&&e.texStorage3D(i.TEXTURE_3D,kt,N,Q.width,Q.height,Q.depth),mt&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,Q.width,Q.height,Q.depth,ct,St,Q.data)):e.texImage3D(i.TEXTURE_3D,0,N,Q.width,Q.height,Q.depth,0,ct,St,Q.data);else if(w.isFramebufferTexture){if(pt)if(ot)e.texStorage2D(i.TEXTURE_2D,kt,N,Q.width,Q.height);else{let rt=Q.width,Yt=Q.height;for(let Ct=0;Ct<kt;Ct++)e.texImage2D(i.TEXTURE_2D,Ct,N,rt,Yt,0,ct,St,null),rt>>=1,Yt>>=1}}else if(w.isHTMLTexture){if(typeof i.texElementSubImage2D=="function"){let rt=i.canvas;if(rt.getAttribute("content")!=="drawable"&&rt.setAttribute("content","drawable"),Q.hasAttribute("drawable")||Q.setAttribute("drawable",""),Q.parentNode!==rt){rt.appendChild(Q),h.add(w),rt.onpaint=Zt=>{let Ce=Zt.changedElements;for(let Pn of h)Ce.includes(Pn.image)&&(Pn.needsUpdate=!0)},rt.requestPaint();return}let Yt;try{Yt=rt.getElementImageDefaultSize(Q)}catch(Zt){if(Zt.name!=="InvalidStateError")throw Zt;rt.requestPaint();return}let Ct=Math.ceil(Yt.width),gt=Math.ceil(Yt.height);if(Ct===0||gt===0)return;(pt||C.__width!==Ct||C.__height!==gt)&&(e.texImage2D(i.TEXTURE_2D,0,i.RGBA8,Ct,gt,0,i.RGBA,i.UNSIGNED_BYTE,null),C.__width=Ct,C.__height=gt),i.texElementSubImage2D(i.TEXTURE_2D,0,0,0,Q,{width:Ct,height:gt}),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(st.length>0){if(ot&&pt){let rt=Vt(st[0]);e.texStorage2D(i.TEXTURE_2D,kt,N,rt.width,rt.height)}for(let rt=0,Yt=st.length;rt<Yt;rt++)$=st[rt],ot?mt&&e.texSubImage2D(i.TEXTURE_2D,rt,0,0,ct,St,$):e.texImage2D(i.TEXTURE_2D,rt,N,ct,St,$);w.generateMipmaps=!1}else if(ot){if(pt){let rt=Vt(Q);e.texStorage2D(i.TEXTURE_2D,kt,N,rt.width,rt.height)}mt&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,ct,St,Q)}else e.texImage2D(i.TEXTURE_2D,0,N,ct,St,Q);R(w)&&w.mipmapsAutoUpdate===!0&&v(it),ht.__version=lt.version,w.onUpdate&&w.onUpdate(w)}C.__version=w.version}function xn(C,w,W){if(w.image.length!==6)return;let it=_e(C,w),et=w.source;e.bindTexture(i.TEXTURE_CUBE_MAP,C.__webglTexture,i.TEXTURE0+W);let lt=n.get(et);if(et.version!==lt.__version||it===!0){e.activeTexture(i.TEXTURE0+W);let ht=ne.getPrimaries(ne.workingColorSpace),K=w.colorSpace===Ei?null:ne.getPrimaries(w.colorSpace),Q=w.colorSpace===Ei||ht===K?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,w.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),e.pixelStorei(i.UNPACK_ALIGNMENT,w.unpackAlignment),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Q);let ct=w.isCompressedTexture||w.image[0].isCompressedTexture,St=w.image[0]&&w.image[0].isDataTexture,N=[];for(let gt=0;gt<6;gt++)!ct&&!St?N[gt]=_(w.image[gt],!0,s.maxCubemapSize):N[gt]=St?w.image[gt].image:w.image[gt],N[gt]=Nt(w,N[gt]);let $=N[0],st=r.convert(w.format,w.colorSpace),ot=r.convert(w.type),pt=S(w.internalFormat,st,ot,w.normalized,w.colorSpace),mt=w.isVideoTexture!==!0,kt=lt.__version===void 0||it===!0,rt=et.dataReady,Yt=E(w,$);ce(i.TEXTURE_CUBE_MAP,w);let Ct;if(w.isDepthTexture){if(pt=p(w.format===oi,w.type),kt)if(mt)e.texStorage2D(i.TEXTURE_CUBE_MAP,1,pt,$.width,$.height);else for(let gt=0;gt<6;gt++)e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+gt,0,pt,$.width,$.height,0,st,ot,null)}else if(ct){mt&&kt&&e.texStorage2D(i.TEXTURE_CUBE_MAP,Yt,pt,$.width,$.height);for(let gt=0;gt<6;gt++){Ct=N[gt].mipmaps;for(let Zt=0;Zt<Ct.length;Zt++){let Ce=Ct[Zt];w.format!==qn?st!==null?mt?rt&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+gt,Zt,0,0,Ce.width,Ce.height,st,Ce.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+gt,Zt,pt,Ce.width,Ce.height,0,Ce.data):Ot("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):mt?rt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+gt,Zt,0,0,Ce.width,Ce.height,st,ot,Ce.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+gt,Zt,pt,Ce.width,Ce.height,0,st,ot,Ce.data)}}}else{if(Ct=w.mipmaps,mt&&kt){Ct.length>0&&Yt++;let gt=Vt(N[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,Yt,pt,gt.width,gt.height)}for(let gt=0;gt<6;gt++)if(St){mt?rt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+gt,0,0,0,N[gt].width,N[gt].height,st,ot,N[gt].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+gt,0,pt,N[gt].width,N[gt].height,0,st,ot,N[gt].data);for(let Zt=0;Zt<Ct.length;Zt++){let Pn=Ct[Zt].image[gt].image;mt?rt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+gt,Zt+1,0,0,Pn.width,Pn.height,st,ot,Pn.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+gt,Zt+1,pt,Pn.width,Pn.height,0,st,ot,Pn.data)}}else{mt?rt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+gt,0,0,0,st,ot,N[gt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+gt,0,pt,st,ot,N[gt]);for(let Zt=0;Zt<Ct.length;Zt++){let Ce=Ct[Zt];mt?rt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+gt,Zt+1,0,0,st,ot,Ce.image[gt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+gt,Zt+1,pt,st,ot,Ce.image[gt])}}}R(w)&&w.mipmapsAutoUpdate===!0&&v(i.TEXTURE_CUBE_MAP),lt.__version=et.version,w.onUpdate&&w.onUpdate(w)}C.__version=w.version}function ye(C,w,W,it,et,lt){let ht=r.convert(W.format,W.colorSpace),K=r.convert(W.type),Q=S(W.internalFormat,ht,K,W.normalized,W.colorSpace),ct=n.get(w),St=n.get(W);if(St.__renderTarget=w,!ct.__hasExternalTextures){let N=Math.max(1,w.width>>lt),$=Math.max(1,w.height>>lt);et===i.TEXTURE_3D||et===i.TEXTURE_2D_ARRAY?e.texImage3D(et,lt,Q,N,$,w.depth,0,ht,K,null):e.texImage2D(et,lt,Q,N,$,0,ht,K,null)}e.bindFramebuffer(i.FRAMEBUFFER,C),ut(w)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,it,et,St.__webglTexture,0,Me(w)):(et===i.TEXTURE_2D||et>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&et<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,it,et,St.__webglTexture,lt),e.bindFramebuffer(i.FRAMEBUFFER,null)}function In(C,w,W){if(i.bindRenderbuffer(i.RENDERBUFFER,C),w.depthBuffer){let it=w.depthTexture,et=it&&it.isDepthTexture?it.type:null,lt=p(w.stencilBuffer,et),ht=w.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;ut(w)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Me(w),lt,w.width,w.height):W?i.renderbufferStorageMultisample(i.RENDERBUFFER,Me(w),lt,w.width,w.height):i.renderbufferStorage(i.RENDERBUFFER,lt,w.width,w.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,ht,i.RENDERBUFFER,C)}else{let it=w.textures;for(let et=0;et<it.length;et++){let lt=it[et],ht=r.convert(lt.format,lt.colorSpace),K=r.convert(lt.type),Q=S(lt.internalFormat,ht,K,lt.normalized,lt.colorSpace);ut(w)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Me(w),Q,w.width,w.height):W?i.renderbufferStorageMultisample(i.RENDERBUFFER,Me(w),Q,w.width,w.height):i.renderbufferStorage(i.RENDERBUFFER,Q,w.width,w.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Ve(C,w,W){let it=w.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(i.FRAMEBUFFER,C),!(w.depthTexture&&w.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let et=n.get(w.depthTexture);et.__renderTarget=w;let lt=it?w.depthTexture.image[0]:w.depthTexture.image;(!et.__webglTexture||lt.width!==w.width||lt.height!==w.height)&&(lt.width=w.width,lt.height=w.height,w.depthTexture.needsUpdate=!0),it?yt(w.depthTexture,0):_t(w.depthTexture,0);let ht=et.__webglTexture,K=Me(w),Q=it?i.TEXTURE_CUBE_MAP_POSITIVE_X+W:i.TEXTURE_2D,ct=w.depthTexture.format===oi?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(w.depthTexture.format===ni)ut(w)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ct,Q,ht,0,K):i.framebufferTexture2D(i.FRAMEBUFFER,ct,Q,ht,0);else if(w.depthTexture.format===oi)ut(w)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ct,Q,ht,0,K):i.framebufferTexture2D(i.FRAMEBUFFER,ct,Q,ht,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function un(C){let w=n.get(C),W=C.isWebGLCubeRenderTarget===!0;if(w.__boundDepthTexture!==C.depthTexture){let it=C.depthTexture;if(w.__depthDisposeCallback&&w.__depthDisposeCallback(),it){let et=()=>{delete w.__boundDepthTexture,delete w.__depthDisposeCallback,it.removeEventListener("dispose",et)};it.addEventListener("dispose",et),w.__depthDisposeCallback=et}w.__boundDepthTexture=it}if(C.depthTexture&&!w.__autoAllocateDepthBuffer)if(W)for(let it=0;it<6;it++)Ve(w.__webglFramebuffer[it],C,it);else C.texture.mipmaps.length>0?Ve(w.__webglFramebuffer[0],C,0):Ve(w.__webglFramebuffer,C,0);else if(W){w.__webglDepthbuffer=[];for(let it=0;it<6;it++)if(e.bindFramebuffer(i.FRAMEBUFFER,w.__webglFramebuffer[it]),w.__webglDepthbuffer[it]===void 0)w.__webglDepthbuffer[it]=i.createRenderbuffer(),In(w.__webglDepthbuffer[it],C,!1);else{let et=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,lt=w.__webglDepthbuffer[it];i.bindRenderbuffer(i.RENDERBUFFER,lt),i.framebufferRenderbuffer(i.FRAMEBUFFER,et,i.RENDERBUFFER,lt)}}else if(C.texture.mipmaps.length>0?e.bindFramebuffer(i.FRAMEBUFFER,w.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,w.__webglFramebuffer),w.__webglDepthbuffer===void 0)w.__webglDepthbuffer=i.createRenderbuffer(),In(w.__webglDepthbuffer,C,!1);else{let et=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,lt=w.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,lt),i.framebufferRenderbuffer(i.FRAMEBUFFER,et,i.RENDERBUFFER,lt)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function _n(C,w,W){let it=n.get(C);w!==void 0&&ye(it.__webglFramebuffer,C,C.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),W!==void 0&&un(C)}function yn(C){let w=C.texture,W=n.get(C),it=n.get(w);C.addEventListener("dispose",V),k(C);let et=C.textures,lt=C.isWebGLCubeRenderTarget===!0,ht=et.length>1;if(ht||(it.__webglTexture===void 0&&(it.__webglTexture=i.createTexture()),it.__version=w.version,a.memory.textures++),lt){W.__webglFramebuffer=[];for(let K=0;K<6;K++)if(w.mipmaps.length>0){W.__webglFramebuffer[K]=[];for(let Q=0;Q<w.mipmaps.length;Q++)W.__webglFramebuffer[K][Q]=i.createFramebuffer()}else W.__webglFramebuffer[K]=i.createFramebuffer()}else{if(w.mipmaps.length>0){W.__webglFramebuffer=[];for(let K=0;K<w.mipmaps.length;K++)W.__webglFramebuffer[K]=i.createFramebuffer()}else W.__webglFramebuffer=i.createFramebuffer();if(ht)for(let K=0,Q=et.length;K<Q;K++){let ct=n.get(et[K]);ct.__webglTexture===void 0&&(ct.__webglTexture=i.createTexture(),a.memory.textures++)}if(C.samples>0&&ut(C)===!1){W.__webglMultisampledFramebuffer=i.createFramebuffer(),W.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,W.__webglMultisampledFramebuffer);for(let K=0;K<et.length;K++){let Q=et[K];W.__webglColorRenderbuffer[K]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,W.__webglColorRenderbuffer[K]);let ct=r.convert(Q.format,Q.colorSpace),St=r.convert(Q.type),N=S(Q.internalFormat,ct,St,Q.normalized,Q.colorSpace,C.isXRRenderTarget===!0),$=Me(C);i.renderbufferStorageMultisample(i.RENDERBUFFER,$,N,C.width,C.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+K,i.RENDERBUFFER,W.__webglColorRenderbuffer[K])}i.bindRenderbuffer(i.RENDERBUFFER,null),C.depthBuffer&&(W.__webglDepthRenderbuffer=i.createRenderbuffer(),In(W.__webglDepthRenderbuffer,C,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(lt){e.bindTexture(i.TEXTURE_CUBE_MAP,it.__webglTexture),ce(i.TEXTURE_CUBE_MAP,w);for(let K=0;K<6;K++)if(w.mipmaps.length>0)for(let Q=0;Q<w.mipmaps.length;Q++)ye(W.__webglFramebuffer[K][Q],C,w,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+K,Q);else ye(W.__webglFramebuffer[K],C,w,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+K,0);R(w)?v(i.TEXTURE_CUBE_MAP):w.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,w.mipmaps.length-1),e.unbindTexture()}else if(ht){for(let K=0,Q=et.length;K<Q;K++){let ct=et[K],St=n.get(ct),N=i.TEXTURE_2D;(C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(N=C.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(N,St.__webglTexture),ce(N,ct),ye(W.__webglFramebuffer,C,ct,i.COLOR_ATTACHMENT0+K,N,0),R(ct)&&v(N)}e.unbindTexture()}else{let K=i.TEXTURE_2D;if((C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(K=C.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(K,it.__webglTexture),ce(K,w),w.mipmaps.length>0)for(let Q=0;Q<w.mipmaps.length;Q++)ye(W.__webglFramebuffer[Q],C,w,i.COLOR_ATTACHMENT0,K,Q);else ye(W.__webglFramebuffer,C,w,i.COLOR_ATTACHMENT0,K,0);R(w)?v(K):w.mipmaps.length>0&&i.texParameteri(K,i.TEXTURE_MAX_LEVEL,w.mipmaps.length-1),e.unbindTexture()}C.depthBuffer&&un(C)}function B(C){let w=C.textures;for(let W=0,it=w.length;W<it;W++){let et=w[W];if(R(et)&&et.mipmapsAutoUpdate===!0){let lt=M(C),ht=n.get(et).__webglTexture;e.bindTexture(lt,ht),v(lt),e.unbindTexture()}}}let vn=[];function ve(C){if(C.samples>0){if(ut(C)===!1){let w=C.textures,W=C.width,it=C.height,et=i.COLOR_BUFFER_BIT,lt=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ht=n.get(C),K=w.length>1;if(K)for(let ct=0;ct<w.length;ct++)e.bindFramebuffer(i.FRAMEBUFFER,ht.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ct,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,ht.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+ct,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,ht.__webglMultisampledFramebuffer),C.texture.mipmaps.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,ht.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,ht.__webglFramebuffer);for(let ct=0;ct<w.length;ct++){if(C.resolveDepthBuffer&&(C.depthBuffer&&(et|=i.DEPTH_BUFFER_BIT),C.stencilBuffer&&C.resolveStencilBuffer&&(et|=i.STENCIL_BUFFER_BIT)),K){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,ht.__webglColorRenderbuffer[ct]);let St=n.get(w[ct]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,St,0)}i.blitFramebuffer(0,0,W,it,0,0,W,it,et,i.NEAREST),l===!0&&(vn.length=0,vn.push(i.COLOR_ATTACHMENT0+ct),C.depthBuffer&&C.storeMultisampledDepthBuffer===!1&&vn.push(lt),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,vn))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),K)for(let ct=0;ct<w.length;ct++){e.bindFramebuffer(i.FRAMEBUFFER,ht.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ct,i.RENDERBUFFER,ht.__webglColorRenderbuffer[ct]);let St=n.get(w[ct]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,ht.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+ct,i.TEXTURE_2D,St,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,ht.__webglMultisampledFramebuffer)}else if(C.depthBuffer&&C.storeMultisampledDepthBuffer===!1&&l){let w=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[w])}}}function Me(C){return Math.min(s.maxSamples,C.samples)}function ut(C){let w=n.get(C);return C.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&w.__useRenderToTexture!==!1}function De(C){let w=a.render.frame;u.get(C)!==w&&(u.set(C,w),C.update())}function Nt(C,w){let W=C.colorSpace,it=C.format,et=C.type;return C.isCompressedTexture===!0||C.isVideoTexture===!0||W!==yr&&W!==Ei&&(ne.getTransfer(W)===oe?(it!==qn||et!==cn)&&Ot("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Ut("WebGLTextures: Unsupported texture color space:",W)),w}function Vt(C){return typeof HTMLImageElement!="undefined"&&C instanceof HTMLImageElement?(c.width=C.naturalWidth||C.width,c.height=C.naturalHeight||C.height):typeof VideoFrame!="undefined"&&C instanceof VideoFrame?(c.width=C.displayWidth,c.height=C.displayHeight):(c.width=C.width,c.height=C.height),c}this.allocateTextureUnit=Qt,this.resetTextureUnits=nt,this.getTextureUnits=Mt,this.setTextureUnits=bt,this.setTexture2D=_t,this.setTexture2DArray=wt,this.setTexture3D=Lt,this.setTextureCube=yt,this.rebindTextures=_n,this.setupRenderTarget=yn,this.updateRenderTargetMipmap=B,this.updateMultisampleRenderTarget=ve,this.setupDepthRenderbuffer=un,this.setupFrameBufferTexture=ye,this.useMultisampledRTT=ut,this.dispose=D}function Zy(i,t){function e(n,s=Ei){let r,a=ne.getTransfer(s);if(n===cn)return i.UNSIGNED_BYTE;if(n===Go)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Vo)return i.UNSIGNED_SHORT_5_5_5_1;if(n===nu)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===iu)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===tu)return i.BYTE;if(n===eu)return i.SHORT;if(n===qs)return i.UNSIGNED_SHORT;if(n===Bo)return i.INT;if(n===Wn)return i.UNSIGNED_INT;if(n===mn)return i.FLOAT;if(n===Xn)return i.HALF_FLOAT;if(n===su)return i.ALPHA;if(n===ru)return i.RGB;if(n===qn)return i.RGBA;if(n===ni)return i.DEPTH_COMPONENT;if(n===oi)return i.DEPTH_STENCIL;if(n===Ho)return i.RED;if(n===Wo)return i.RED_INTEGER;if(n===Xi)return i.RG;if(n===Xo)return i.RG_INTEGER;if(n===qo)return i.RGBA_INTEGER;if(n===Xr||n===qr||n===Yr||n===jr)if(a===oe)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Xr)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===qr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Yr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===jr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Xr)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===qr)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Yr)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===jr)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Yo||n===jo||n===Zo||n===Jo)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Yo)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===jo)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Zo)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Jo)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===$o||n===Ko||n===Qo||n===tl||n===el||n===Zr||n===nl)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===$o||n===Ko)return a===oe?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Qo)return a===oe?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===tl)return r.COMPRESSED_R11_EAC;if(n===el)return r.COMPRESSED_SIGNED_R11_EAC;if(n===Zr)return r.COMPRESSED_RG11_EAC;if(n===nl)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===il||n===sl||n===rl||n===al||n===ol||n===ll||n===cl||n===ul||n===hl||n===fl||n===dl||n===pl||n===ml||n===gl)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===il)return a===oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===sl)return a===oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===rl)return a===oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===al)return a===oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===ol)return a===oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===ll)return a===oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===cl)return a===oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===ul)return a===oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===hl)return a===oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===fl)return a===oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===dl)return a===oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===pl)return a===oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===ml)return a===oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===gl)return a===oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===xl||n===_l||n===yl)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===xl)return a===oe?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===_l)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===yl)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===vl||n===Ml||n===Jr||n===bl)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===vl)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Ml)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Jr)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===bl)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===us?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var Jy=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,$y=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`,Iu=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new Nr(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new ri({vertexShader:Jy,fragmentShader:$y,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Wt(new Vn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Pu=class extends ii{constructor(t,e){super();let n=this,s=null,r=1,a=null,o="local-floor",l=1,c=null,u=null,h=null,f=null,d=null,m=null,y=typeof XRWebGLBinding!="undefined",x=new Iu,g={},_=e.getContextAttributes(),R=null,v=null,M=[],S=[],p=new qt,E=null,k=null,I=new en;I.viewport=new de;let z=new en;z.viewport=new de;let V=[I,z],F=new Uo,q=null,D=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(tt){let _t=M[tt];return _t===void 0&&(_t=new Vs,M[tt]=_t),_t.getTargetRaySpace()},this.getControllerGrip=function(tt){let _t=M[tt];return _t===void 0&&(_t=new Vs,M[tt]=_t),_t.getGripSpace()},this.getHand=function(tt){let _t=M[tt];return _t===void 0&&(_t=new Vs,M[tt]=_t),_t.getHandSpace()};function G(tt){let _t=S.indexOf(tt.inputSource);if(_t===-1)return;let wt=M[_t];wt!==void 0&&(wt.update(tt.inputSource,tt.frame,c||a),wt.dispatchEvent({type:tt.type,data:tt.inputSource}))}function O(){s.removeEventListener("select",G),s.removeEventListener("selectstart",G),s.removeEventListener("selectend",G),s.removeEventListener("squeeze",G),s.removeEventListener("squeezestart",G),s.removeEventListener("squeezeend",G),s.removeEventListener("end",O),s.removeEventListener("inputsourceschange",Z);for(let tt=0;tt<M.length;tt++){let _t=S[tt];_t!==null&&(S[tt]=null,M[tt].disconnect(_t))}q=null,D=null,x.reset();for(let tt in g)delete g[tt];if(t.setRenderTarget(R),d=null,f=null,h=null,s=null,v=null,Qt.stop(),n.isPresenting=!1,t.setPixelRatio(E),t.setSize(p.width,p.height,!1),k!==null){let tt=k.camera;tt.fov=k.fov,tt.zoom=k.zoom,tt.updateProjectionMatrix(),k=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(tt){r=tt,n.isPresenting===!0&&Ot("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(tt){o=tt,n.isPresenting===!0&&Ot("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(tt){c=tt},this.getBaseLayer=function(){return f!==null?f:d},this.getBinding=function(){return h===null&&y&&(h=new XRWebGLBinding(s,e)),h},this.getFrame=function(){return m},this.getSession=function(){return s},this.setSession=async function(tt){if(s=tt,s!==null){if(R=t.getRenderTarget(),s.addEventListener("select",G),s.addEventListener("selectstart",G),s.addEventListener("selectend",G),s.addEventListener("squeeze",G),s.addEventListener("squeezestart",G),s.addEventListener("squeezeend",G),s.addEventListener("end",O),s.addEventListener("inputsourceschange",Z),_.xrCompatible!==!0&&await e.makeXRCompatible(),E=t.getPixelRatio(),t.getSize(p),y&&"createProjectionLayer"in XRWebGLBinding.prototype){let wt=null,Lt=null,yt=null;_.depth&&(yt=_.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,wt=_.stencil?oi:ni,Lt=_.stencil?us:Wn);let Xt={colorFormat:e.RGBA8,depthFormat:yt,scaleFactor:r};h=this.getBinding(),f=h.createProjectionLayer(Xt),s.updateRenderState({layers:[f]}),t.setPixelRatio(1),t.setSize(f.textureWidth,f.textureHeight,!1),v=new dn(f.textureWidth,f.textureHeight,{format:qn,type:cn,depthTexture:new wi(f.textureWidth,f.textureHeight,Lt,void 0,void 0,void 0,void 0,void 0,void 0,wt),stencilBuffer:_.stencil,colorSpace:t.outputColorSpace,samples:_.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}else{let wt={antialias:_.antialias,alpha:!0,depth:_.depth,stencil:_.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,e,wt),s.updateRenderState({baseLayer:d}),t.setPixelRatio(1),t.setSize(d.framebufferWidth,d.framebufferHeight,!1),v=new dn(d.framebufferWidth,d.framebufferHeight,{format:qn,type:cn,colorSpace:t.outputColorSpace,stencilBuffer:_.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}v.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),Qt.setContext(s),Qt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return x.getDepthTexture()};function Z(tt){for(let _t=0;_t<tt.removed.length;_t++){let wt=tt.removed[_t],Lt=S.indexOf(wt);Lt>=0&&(S[Lt]=null,M[Lt].disconnect(wt))}for(let _t=0;_t<tt.added.length;_t++){let wt=tt.added[_t],Lt=S.indexOf(wt);if(Lt===-1){for(let Xt=0;Xt<M.length;Xt++)if(Xt>=S.length){S.push(wt),Lt=Xt;break}else if(S[Xt]===null){S[Xt]=wt,Lt=Xt;break}if(Lt===-1)break}let yt=M[Lt];yt&&yt.connect(wt)}}function J(tt,_t){_t===null?tt.matrixWorld.copy(tt.matrix):tt.matrixWorld.multiplyMatrices(_t.matrixWorld,tt.matrix),tt.matrixWorldInverse.copy(tt.matrixWorld).invert()}this.updateCamera=function(tt){if(s===null)return;let _t=tt.near,wt=tt.far;x.texture!==null&&(x.depthNear>0&&(_t=x.depthNear),x.depthFar>0&&(wt=x.depthFar)),F.near=z.near=I.near=_t,F.far=z.far=I.far=wt,(q!==F.near||D!==F.far)&&(s.updateRenderState({depthNear:F.near,depthFar:F.far}),q=F.near,D=F.far),F.layers.mask=tt.layers.mask|6,I.layers.mask=F.layers.mask&-5,z.layers.mask=F.layers.mask&-3;let Lt=tt.parent,yt=F.cameras;J(F,Lt);for(let Xt=0;Xt<yt.length;Xt++)J(yt[Xt],Lt);F.projectionMatrix.copy(I.projectionMatrix),F.projectionMatrixInverse.copy(I.projectionMatrixInverse),k===null&&tt.isPerspectiveCamera&&(k={camera:tt,fov:tt.fov,zoom:tt.zoom}),nt(tt,F,Lt)};function nt(tt,_t,wt){wt===null?tt.matrix.copy(_t.matrixWorld):(tt.matrix.copy(wt.matrixWorld),tt.matrix.invert(),tt.matrix.multiply(_t.matrixWorld)),tt.matrix.decompose(tt.position,tt.quaternion,tt.scale),tt.updateMatrixWorld(!0),tt.projectionMatrix.copy(_t.projectionMatrix),tt.projectionMatrixInverse.copy(_t.projectionMatrixInverse),tt.isPerspectiveCamera&&(tt.fov=go*2*Math.atan(1/tt.projectionMatrix.elements[5]),tt.zoom=1)}this.getCamera=function(){return F},this.getFoveation=function(){if(!(f===null&&d===null))return l},this.setFoveation=function(tt){l=tt,f!==null&&(f.fixedFoveation=tt),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=tt)},this.hasDepthSensing=function(){return x.texture!==null},this.getDepthSensingMesh=function(){return x.getMesh(F)},this.getCameraTexture=function(tt){return g[tt]};let Mt=null;function bt(tt,_t){if(u=_t.getViewerPose(c||a),m=_t,u!==null){let wt=u.views;d!==null&&(t.setRenderTargetFramebuffer(v,d.framebuffer),t.setRenderTarget(v));let Lt=!1;wt.length!==F.cameras.length&&(F.cameras.length=0,Lt=!0);for(let Dt=0;Dt<wt.length;Dt++){let ce=wt[Dt],_e=null;if(d!==null)_e=d.getViewport(ce);else{let Ge=h.getViewSubImage(f,ce);_e=Ge.viewport,Dt===0&&(t.setRenderTargetTextures(v,Ge.colorTexture,Ge.depthStencilTexture),t.setRenderTarget(v))}let te=V[Dt];te===void 0&&(te=new en,te.layers.enable(Dt),te.viewport=new de,V[Dt]=te),te.matrix.fromArray(ce.transform.matrix),te.matrix.decompose(te.position,te.quaternion,te.scale),te.projectionMatrix.fromArray(ce.projectionMatrix),te.projectionMatrixInverse.copy(te.projectionMatrix).invert(),te.viewport.set(_e.x,_e.y,_e.width,_e.height),Dt===0&&(F.matrix.copy(te.matrix),F.matrix.decompose(F.position,F.quaternion,F.scale)),Lt===!0&&F.cameras.push(te)}let yt=s.enabledFeatures;if(yt&&yt.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&y){h=n.getBinding();let Dt=h.getDepthInformation(wt[0]);Dt&&Dt.isValid&&Dt.texture&&x.init(Dt,s.renderState)}if(yt&&yt.includes("camera-access")&&y){t.state.unbindTexture(),h=n.getBinding();for(let Dt=0;Dt<wt.length;Dt++){let ce=wt[Dt].camera;if(ce){let _e=g[ce];_e||(_e=new Nr,g[ce]=_e);let te=h.getCameraImage(ce);_e.sourceTexture=te}}}}for(let wt=0;wt<M.length;wt++){let Lt=S[wt],yt=M[wt];Lt!==null&&yt!==void 0&&yt.update(Lt,_t,c||a)}Mt&&Mt(tt,_t),_t.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:_t}),m=null}let Qt=new bd;Qt.setAnimationLoop(bt),this.setAnimationLoop=function(tt){Mt=tt},this.dispose=function(){}}},Ky=new le,Ld=new zt;Ld.set(-1,0,0,0,1,0,0,0,1);function Qy(i,t){function e(x,g){x.matrixAutoUpdate===!0&&x.updateMatrix(),g.value.copy(x.matrix)}function n(x,g){g.color.getRGB(x.fogColor.value,fu(i)),g.isFog?(x.fogNear.value=g.near,x.fogFar.value=g.far):g.isFogExp2&&(x.fogDensity.value=g.density)}function s(x,g,_,R,v){g.isNodeMaterial?g.uniformsNeedUpdate=!1:g.isMeshBasicMaterial?r(x,g):g.isMeshLambertMaterial?(r(x,g),g.envMap&&(x.envMapIntensity.value=g.envMapIntensity)):g.isMeshToonMaterial?(r(x,g),h(x,g)):g.isMeshPhongMaterial?(r(x,g),u(x,g),g.envMap&&(x.envMapIntensity.value=g.envMapIntensity)):g.isMeshStandardMaterial?(r(x,g),f(x,g),g.isMeshPhysicalMaterial&&d(x,g,v)):g.isMeshMatcapMaterial?(r(x,g),m(x,g)):g.isMeshDepthMaterial?r(x,g):g.isMeshDistanceMaterial?(r(x,g),y(x,g)):g.isMeshNormalMaterial?r(x,g):g.isLineBasicMaterial?(a(x,g),g.isLineDashedMaterial&&o(x,g)):g.isPointsMaterial?l(x,g,_,R):g.isSpriteMaterial?c(x,g):g.isShadowMaterial?(x.color.value.copy(g.color),x.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function r(x,g){x.opacity.value=g.opacity,g.color&&x.diffuse.value.copy(g.color),g.emissive&&x.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(x.map.value=g.map,e(g.map,x.mapTransform)),g.alphaMap&&(x.alphaMap.value=g.alphaMap,e(g.alphaMap,x.alphaMapTransform)),g.bumpMap&&(x.bumpMap.value=g.bumpMap,e(g.bumpMap,x.bumpMapTransform),x.bumpScale.value=g.bumpScale,g.side===ke&&(x.bumpScale.value*=-1)),g.normalMap&&(x.normalMap.value=g.normalMap,e(g.normalMap,x.normalMapTransform),x.normalScale.value.copy(g.normalScale),g.side===ke&&x.normalScale.value.negate()),g.displacementMap&&(x.displacementMap.value=g.displacementMap,e(g.displacementMap,x.displacementMapTransform),x.displacementScale.value=g.displacementScale,x.displacementBias.value=g.displacementBias),g.emissiveMap&&(x.emissiveMap.value=g.emissiveMap,e(g.emissiveMap,x.emissiveMapTransform)),g.specularMap&&(x.specularMap.value=g.specularMap,e(g.specularMap,x.specularMapTransform)),g.alphaTest>0&&(x.alphaTest.value=g.alphaTest);let _=t.get(g),R=_.envMap,v=_.envMapRotation;R&&(x.envMap.value=R,x.envMapRotation.value.setFromMatrix4(Ky.makeRotationFromEuler(v)).transpose(),R.isCubeTexture&&R.isRenderTargetTexture===!1&&x.envMapRotation.value.premultiply(Ld),x.reflectivity.value=g.reflectivity,x.ior.value=g.ior,x.refractionRatio.value=g.refractionRatio),g.lightMap&&(x.lightMap.value=g.lightMap,x.lightMapIntensity.value=g.lightMapIntensity,e(g.lightMap,x.lightMapTransform)),g.aoMap&&(x.aoMap.value=g.aoMap,x.aoMapIntensity.value=g.aoMapIntensity,e(g.aoMap,x.aoMapTransform))}function a(x,g){x.diffuse.value.copy(g.color),x.opacity.value=g.opacity,g.map&&(x.map.value=g.map,e(g.map,x.mapTransform))}function o(x,g){x.dashSize.value=g.dashSize,x.totalSize.value=g.dashSize+g.gapSize,x.scale.value=g.scale}function l(x,g,_,R){x.diffuse.value.copy(g.color),x.opacity.value=g.opacity,x.size.value=g.size*_,x.scale.value=R*.5,g.map&&(x.map.value=g.map,e(g.map,x.uvTransform)),g.alphaMap&&(x.alphaMap.value=g.alphaMap,e(g.alphaMap,x.alphaMapTransform)),g.alphaTest>0&&(x.alphaTest.value=g.alphaTest)}function c(x,g){x.diffuse.value.copy(g.color),x.opacity.value=g.opacity,x.rotation.value=g.rotation,g.map&&(x.map.value=g.map,e(g.map,x.mapTransform)),g.alphaMap&&(x.alphaMap.value=g.alphaMap,e(g.alphaMap,x.alphaMapTransform)),g.alphaTest>0&&(x.alphaTest.value=g.alphaTest)}function u(x,g){x.specular.value.copy(g.specular),x.shininess.value=Math.max(g.shininess,1e-4)}function h(x,g){g.gradientMap&&(x.gradientMap.value=g.gradientMap)}function f(x,g){x.metalness.value=g.metalness,g.metalnessMap&&(x.metalnessMap.value=g.metalnessMap,e(g.metalnessMap,x.metalnessMapTransform)),x.roughness.value=g.roughness,g.roughnessMap&&(x.roughnessMap.value=g.roughnessMap,e(g.roughnessMap,x.roughnessMapTransform)),g.envMap&&(x.envMapIntensity.value=g.envMapIntensity)}function d(x,g,_){x.ior.value=g.ior,g.diffuseRoughness>0&&(x.diffuseRoughness.value=g.diffuseRoughness,g.diffuseRoughnessMap&&(x.diffuseRoughnessMap.value=g.diffuseRoughnessMap,e(g.diffuseRoughnessMap,x.diffuseRoughnessMapTransform))),g.sheen>0&&(x.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),x.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(x.sheenColorMap.value=g.sheenColorMap,e(g.sheenColorMap,x.sheenColorMapTransform)),g.sheenRoughnessMap&&(x.sheenRoughnessMap.value=g.sheenRoughnessMap,e(g.sheenRoughnessMap,x.sheenRoughnessMapTransform))),g.clearcoat>0&&(x.clearcoat.value=g.clearcoat,x.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(x.clearcoatMap.value=g.clearcoatMap,e(g.clearcoatMap,x.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(x.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,e(g.clearcoatRoughnessMap,x.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(x.clearcoatNormalMap.value=g.clearcoatNormalMap,e(g.clearcoatNormalMap,x.clearcoatNormalMapTransform),x.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===ke&&x.clearcoatNormalScale.value.negate())),g.dispersion>0&&(x.dispersion.value=g.dispersion),g.retroreflectivity>0&&(x.retroreflectivity.value=g.retroreflectivity),g.iridescence>0&&(x.iridescence.value=g.iridescence,x.iridescenceIOR.value=g.iridescenceIOR,x.iridescenceThicknessMinimum.value=g.iridescenceThicknessMinimum,x.iridescenceThicknessMaximum.value=g.iridescenceThicknessMaximum,g.iridescenceMap&&(x.iridescenceMap.value=g.iridescenceMap,e(g.iridescenceMap,x.iridescenceMapTransform)),g.iridescenceThicknessMap&&(x.iridescenceThicknessMap.value=g.iridescenceThicknessMap,e(g.iridescenceThicknessMap,x.iridescenceThicknessMapTransform))),g.transmission>0&&(x.transmission.value=g.transmission,x.transmissionSamplerMap.value=_.texture,x.transmissionSamplerSize.value.set(_.width,_.height),g.transmissionMap&&(x.transmissionMap.value=g.transmissionMap,e(g.transmissionMap,x.transmissionMapTransform)),x.thickness.value=g.thickness,g.thicknessMap&&(x.thicknessMap.value=g.thicknessMap,e(g.thicknessMap,x.thicknessMapTransform)),x.attenuationDistance.value=g.attenuationDistance,x.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(x.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(x.anisotropyMap.value=g.anisotropyMap,e(g.anisotropyMap,x.anisotropyMapTransform))),x.specularIntensity.value=g.specularIntensity,x.specularColor.value.copy(g.specularColor),g.specularColorMap&&(x.specularColorMap.value=g.specularColorMap,e(g.specularColorMap,x.specularColorMapTransform)),g.specularIntensityMap&&(x.specularIntensityMap.value=g.specularIntensityMap,e(g.specularIntensityMap,x.specularIntensityMapTransform))}function m(x,g){g.matcap&&(x.matcap.value=g.matcap)}function y(x,g){let _=t.get(g).light;x.referencePosition.value.setFromMatrixPosition(_.matrixWorld),x.nearDistance.value=_.shadow.camera.near,x.farDistance.value=_.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function tv(i,t,e,n){let s={},r={};function a(_,R){let v=R.program;n.uniformBlockBinding(_,v,s[_.id])}function o(_,R){let v=s[_.id];v===void 0&&(m(_),v=l(_),s[_.id]=v,_.addEventListener("dispose",x));let M=R.program;n.updateUBOMapping(_,M);let S=t.render.frame;r[_.id]!==S&&(c(_),r[_.id]=S)}function l(_){let R=i.createBuffer(),v=_.__size,M=_.usage;return i.bindBuffer(i.UNIFORM_BUFFER,R),i.bufferData(i.UNIFORM_BUFFER,v,M),i.bindBuffer(i.UNIFORM_BUFFER,null),R}function c(_){let R=s[_.id],v=_.uniforms,M=_.__cache;i.bindBuffer(i.UNIFORM_BUFFER,R);for(let S=0,p=v.length;S<p;S++){let E=v[S];if(Array.isArray(E))for(let k=0,I=E.length;k<I;k++)u(E[k],S,k,M);else u(E,S,0,M)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function u(_,R,v,M){if(f(_,R,v,M)===!0){let S=_.__offset,p=_.value;if(Array.isArray(p)){let E=0;for(let k=0;k<p.length;k++){let I=p[k],z=y(I,!0);h(I,_.__data,E),E+=z.storage/Float32Array.BYTES_PER_ELEMENT}}else h(p,_.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,S,_.__data)}}function h(_,R,v){typeof _=="number"||typeof _=="boolean"?R[v]=_:_.isMatrix3?(R[v]=_.elements[0],R[v+1]=_.elements[1],R[v+2]=_.elements[2],R[v+3]=0,R[v+4]=_.elements[3],R[v+5]=_.elements[4],R[v+6]=_.elements[5],R[v+7]=0,R[v+8]=_.elements[6],R[v+9]=_.elements[7],R[v+10]=_.elements[8],R[v+11]=0):ArrayBuffer.isView(_)?R.set(_.subarray(0,R.length-v),v):_.toArray(R,v)}function f(_,R,v,M){let S=_.value,p=R+"_"+v;if(Array.isArray(S)){M[p]===void 0&&(M[p]=[]);let E=M[p],k=!1;for(let I=0;I<S.length;I++)d(S[I],E,I)===!0&&(k=!0);return k}return d(S,M,p)}function d(_,R,v){if(R[v]===void 0)return typeof _=="number"||typeof _=="boolean"?R[v]=_:ArrayBuffer.isView(_)?R[v]=_.slice():R[v]=_.clone(),!0;{let M=R[v];if(typeof _=="number"||typeof _=="boolean"){if(M!==_)return R[v]=_,!0}else{if(ArrayBuffer.isView(_))return!0;if(M.equals(_)===!1)return M.copy(_),!0}}return!1}function m(_){let R=_.uniforms,v=0,M=16;for(let p=0,E=R.length;p<E;p++){let k=Array.isArray(R[p])?R[p]:[R[p]];for(let I=0,z=k.length;I<z;I++){let V=k[I],F=Array.isArray(V.value)?V.value:[V.value],q=Array.isArray(R[p])||Array.isArray(V.value),D=v;for(let O=0,Z=F.length;O<Z;O++){let J=F[O],nt=y(J,q),Mt=v%M,bt=Mt%nt.boundary,Qt=Mt+bt;v+=bt,Qt!==0&&M-Qt<nt.storage&&(v+=M-Qt),O===0&&(D=v),v+=nt.storage}let G=V.type==="int"?Int32Array:V.type==="uint"?Uint32Array:Float32Array;V.__data=new G((v-D)/Float32Array.BYTES_PER_ELEMENT),V.__offset=D}}let S=v%M;return S>0&&(v+=M-S),_.__size=v,_.__cache={},this}function y(_,R){let v={boundary:0,storage:0};return typeof _=="number"||typeof _=="boolean"?(v.boundary=4,v.storage=4):_.isVector2?(v.boundary=8,v.storage=8):_.isVector3||_.isColor?(v.boundary=16,v.storage=12):_.isVector4?(v.boundary=16,v.storage=16):_.isMatrix3?(v.boundary=16,v.storage=48):_.isMatrix4?(v.boundary=16,v.storage=64):_.isTexture?Ot("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(_)?(v.boundary=16,v.storage=_.byteLength):Ot("WebGLRenderer: Unsupported uniform value type.",_),R===!0&&(v.boundary=16,v.storage=Math.ceil(v.storage/16)*16),v}function x(_){let R=_.target;R.removeEventListener("dispose",x),i.deleteBuffer(s[R.id]),delete s[R.id],delete r[R.id]}function g(){for(let _ in s)i.deleteBuffer(s[_]);s={},r={}}return{bind:a,update:o,dispose:g}}var ev=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),li=null;function nv(){return li===null&&(li=new Ir(ev,16,16,Xi,Xn),li.name="DFG_LUT",li.minFilter=nn,li.magFilter=nn,li.wrapS=ti,li.wrapT=ti,li.generateMipmaps=!1,li.needsUpdate=!0),li}var Il=class{constructor(t={}){let{canvas:e=Yf(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:h=!1,reversedDepthBuffer:f=!1,outputBufferType:d=cn}=t;this.isWebGLRenderer=!0;let m;if(n!==null){if(typeof WebGLRenderingContext!="undefined"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");m=n.getContextAttributes().alpha}else m=a;let y=d,x=new Set([qo,Xo,Wo]),g=new Set([cn,Wn,qs,us,Go,Vo]),_=new Uint32Array(4),R=new Int32Array(4),v={textures:[],min:[],max:[],resolution:[],intensity:[]},M=null,S=null,p=[],E=[],k=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=ai,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let I=this,z=!1,V=null,F=null,q=null,D=null;this._outputColorSpace=He;let G=0,O=0,Z=null,J=-1,nt=null,Mt=new de,bt=new de,Qt=null,tt=new Et(0),_t=0,wt=e.width,Lt=e.height,yt=1,Xt=null,Re=null,Dt=new de(0,0,wt,Lt),ce=new de(0,0,wt,Lt),_e=!1,te=new Fi,Ge=new vo,Te=!1,xn=!1,ye=new le,In=new H,Ve=new de,un={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},_n=!1;function yn(){return Z===null?yt:1}let B=n;function vn(A,U){return e.getContext(A,U)}let ve,Me,ut,De,Nt,Vt,C,w,W,it,et,lt,ht,K,Q,ct,St,N,$,st,ot,pt,mt;try{let A={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:h};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"188"}`),e.addEventListener("webglcontextlost",Yt,!1),e.addEventListener("webglcontextrestored",Ct,!1),e.addEventListener("webglcontextcreationerror",gt,!1),B===null){let U="webgl2";if(B=vn(U,A),B===null)throw vn(U)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}kt()}catch(A){throw e.removeEventListener("webglcontextlost",Yt,!1),e.removeEventListener("webglcontextrestored",Ct,!1),e.removeEventListener("webglcontextcreationerror",gt,!1),Ut("WebGLRenderer: "+A.message),A}function kt(){ve=new d_(B),ve.init(),ot=new Zy(B,ve),Me=new n_(B,ve,t,ot),ut=new Yy(B,ve),Me.reversedDepthBuffer&&f&&ut.buffers.depth.setReversed(!0),F=B.createFramebuffer(),q=B.createFramebuffer(),D=B.createFramebuffer(),De=new g_(B),Nt=new Dy,Vt=new jy(B,ve,ut,Nt,Me,ot,De),C=new f_(I),w=new mg(B),pt=new t_(B,w),W=new p_(B,w,De,pt),it=new __(B,W,w,pt,De),N=new x_(B,Me,Vt),Q=new i_(Nt),et=new Ly(I,C,ve,Me,pt,Q),lt=new Qy(I,Nt),ht=new ky,K=new Gy(ve),St=new Qx(I,C,ut,it,m,l),ct=new qy(I,it,Me),mt=new tv(B,De,Me,ut),$=new e_(B,ve,De),st=new m_(B,ve,De),De.programs=et.programs,I.capabilities=Me,I.extensions=ve,I.properties=Nt,I.renderLists=ht,I.shadowMap=ct,I.state=ut,I.info=De}y!==cn&&(k=new v_(y,e.width,e.height,o,s,r));let rt=new Pu(I,B);this.xr=rt,this.getContext=function(){return B},this.getContextAttributes=function(){return B.getContextAttributes()},this.forceContextLoss=function(){let A=ve.get("WEBGL_lose_context");A&&A.loseContext()},this.forceContextRestore=function(){let A=ve.get("WEBGL_lose_context");A&&A.restoreContext()},this.getPixelRatio=function(){return yt},this.setPixelRatio=function(A){A===void 0||A===yt||(yt=A,this.setSize(wt,Lt,!1))},this.getSize=function(A){return A.set(wt,Lt)},this.setSize=function(A,U,j=!0){if(rt.isPresenting){Ot("WebGLRenderer: Can't change size while VR device is presenting.");return}wt=A,Lt=U,e.width=Math.floor(A*yt),e.height=Math.floor(U*yt),j===!0&&(e.style.width=A+"px",e.style.height=U+"px"),k!==null&&k.setSize(e.width,e.height),this.setViewport(0,0,A,U)},this.getDrawingBufferSize=function(A){return A.set(wt*yt,Lt*yt).floor()},this.setDrawingBufferSize=function(A,U,j){wt=A,Lt=U,yt=j,e.width=Math.floor(A*j),e.height=Math.floor(U*j),k!==null&&k.setSize(e.width,e.height),this.setViewport(0,0,A,U)},this.setEffects=function(A){if(y===cn){Ut("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(A){for(let U=0;U<A.length;U++)if(A[U].isOutputPass===!0){Ot("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}k.setEffects(A||[])},this.getCurrentViewport=function(A){return A.copy(Mt)},this.getViewport=function(A){return A.copy(Dt)},this.setViewport=function(A,U,j,X){A.isVector4?Dt.set(A.x,A.y,A.z,A.w):Dt.set(A,U,j,X),ut.viewport(Mt.copy(Dt).multiplyScalar(yn()).round())},this.getScissor=function(A){return A.copy(ce)},this.setScissor=function(A,U,j,X){A.isVector4?ce.set(A.x,A.y,A.z,A.w):ce.set(A,U,j,X),ut.scissor(bt.copy(ce).multiplyScalar(yn()).round())},this.getScissorTest=function(){return _e},this.setScissorTest=function(A){ut.setScissorTest(_e=A)},this.setOpaqueSort=function(A){Xt=A},this.setTransparentSort=function(A){Re=A},this.getClearColor=function(A){return A.copy(St.getClearColor())},this.setClearColor=function(){St.setClearColor(...arguments)},this.getClearAlpha=function(){return St.getClearAlpha()},this.setClearAlpha=function(){St.setClearAlpha(...arguments)},this.clear=function(A=!0,U=!0,j=!0){let X=0;if(A){let Y=!1;if(Z!==null){let ft=Z.texture.format;Y=x.has(ft)}if(Y){let ft=Z.texture.type,At=g.has(ft),dt=St.getClearColor(),vt=St.getClearAlpha(),It=dt.r,Ft=dt.g,ee=dt.b;At?(_[0]=It,_[1]=Ft,_[2]=ee,_[3]=vt,B.clearBufferuiv(B.COLOR,0,_)):(R[0]=It,R[1]=Ft,R[2]=ee,R[3]=vt,B.clearBufferiv(B.COLOR,0,R))}else X|=B.COLOR_BUFFER_BIT}U&&(X|=B.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),j&&(X|=B.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),X!==0&&B.clear(X)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(A){A.setRenderer(this),V=A},this.dispose=function(){e.removeEventListener("webglcontextlost",Yt,!1),e.removeEventListener("webglcontextrestored",Ct,!1),e.removeEventListener("webglcontextcreationerror",gt,!1),k!==null&&k.dispose(),St.dispose(),ht.dispose(),K.dispose(),Vt.dispose(),Nt.dispose(),C.dispose(),it.dispose(),W.dispose(),pt.dispose(),mt.dispose(),et.dispose(),rt.dispose(),rt.removeEventListener("sessionstart",Sh),rt.removeEventListener("sessionend",wh),Ji.stop()};function Yt(A){A.preventDefault(),uu("WebGLRenderer: Context Lost."),z=!0}function Ct(){uu("WebGLRenderer: Context Restored."),z=!1;let A=De.autoReset,U=ct.enabled,j=ct.autoUpdate,X=ct.needsUpdate,Y=ct.type;kt(),De.autoReset=A,ct.enabled=U,ct.autoUpdate=j,ct.needsUpdate=X,ct.type=Y}function gt(A){Ut("WebGLRenderer: A WebGL context could not be created. Reason: ",A.statusMessage)}function Zt(A){let U=A.target;U.removeEventListener("dispose",Zt),Ce(U)}function Ce(A){Pn(A),Nt.remove(A)}function Pn(A){let U=Nt.get(A).programs;U!==void 0&&(U.forEach(function(j){et.releaseProgram(j)}),(A.isShaderMaterial||A.isNodeMaterial)&&et.releaseShaderCache(A))}this.renderBufferDirect=function(A,U,j,X,Y,ft){U===null&&(U=un);let At=Y.isMesh&&Y.matrixWorld.determinantAffine()<0,dt=wm(A,U,j,X,Y);ut.setMaterial(X,At);let vt=j.index,It=1;if(X.wireframe===!0){if(vt=W.getWireframeAttribute(j),vt===void 0)return;It=2}let Ft=j.drawRange,ee=j.attributes.position,Rt=Ft.start*It,Kt=(Ft.start+Ft.count)*It;ft!==null&&(Rt=Math.max(Rt,ft.start*It),Kt=Math.min(Kt,(ft.start+ft.count)*It)),vt!==null?(Rt=Math.max(Rt,0),Kt=Math.min(Kt,vt.count)):ee!=null&&(Rt=Math.max(Rt,0),Kt=Math.min(Kt,ee.count));let Ee=Kt-Rt;if(Ee<0||Ee===1/0)return;pt.setup(Y,X,dt,j,vt);let fe,he=$;if(vt!==null&&(fe=w.get(vt),he=st,he.setIndex(fe)),Y.isMesh)X.wireframe===!0?(ut.setLineWidth(X.wireframeLinewidth*yn()),he.setMode(B.LINES)):he.setMode(B.TRIANGLES);else if(Y.isLine){let je=X.linewidth;je===void 0&&(je=1),ut.setLineWidth(je*yn()),Y.isLineSegments?he.setMode(B.LINES):Y.isLineLoop?he.setMode(B.LINE_LOOP):he.setMode(B.LINE_STRIP)}else Y.isPoints?he.setMode(B.POINTS):Y.isSprite&&he.setMode(B.TRIANGLES);if(Y.isBatchedMesh)if(ve.get("WEBGL_multi_draw"))he.renderMultiDraw(Y._multiDrawStarts,Y._multiDrawCounts,Y._multiDrawCount);else{let je=Y._multiDrawStarts,Tt=Y._multiDrawCounts,tn=Y._multiDrawCount,re=vt?w.get(vt).bytesPerElement:1,$i=Nt.get(X).currentProgram.getUniforms();for(let Ze=0;Ze<tn;Ze++)$i.setValue(B,"_gl_DrawID",Ze),he.render(je[Ze]/re,Tt[Ze])}else if(Y.isInstancedMesh)he.renderInstances(Rt,Ee,Y.count);else if(j.isInstancedBufferGeometry){let je=j._maxInstanceCount!==void 0?j._maxInstanceCount:1/0,Tt=Math.min(j.instanceCount,je);he.renderInstances(Rt,Ee,Tt)}else he.render(Rt,Ee)};function bh(A,U,j,X){V!==null&&A.isNodeMaterial&&V.setObject(X,A),Te===!0&&Q.setState(A,j,!1),A.transparent===!0&&A.side===ln&&A.forceSinglePass===!1?(A.side=ke,A.needsUpdate=!0,cr(A,U,X),A.side=Hi,A.needsUpdate=!0,cr(A,U,X),A.side=ln):cr(A,U,X)}this.compile=function(A,U,j=null){j===null&&(j=A),V!==null&&V.renderStart(A,U,j),S=K.get(j),S.init(U),E.push(S),j.traverseVisible(function(Y){Y.isLight&&Y.layers.test(U.layers)&&(S.pushLight(Y),Y.castShadow&&S.pushShadow(Y))}),A!==j&&A.traverseVisible(function(Y){Y.isLight&&Y.layers.test(U.layers)&&(S.pushLight(Y),Y.castShadow&&S.pushShadow(Y))}),S.setupLights(),V!==null&&V.updateLights(S.state.lightsArray),xn=this.localClippingEnabled,Te=Q.init(this.clippingPlanes,xn),Te===!0&&Q.setGlobalState(this.clippingPlanes,U),V!==null&&ct.render(S.state.shadowsArray,j,U);let X=new Set;return A.traverse(function(Y){if(!(Y.isMesh||Y.isPoints||Y.isLine||Y.isSprite))return;let ft=Y.material;if(ft)if(Array.isArray(ft))for(let At=0;At<ft.length;At++){let dt=ft[At];bh(dt,j,U,Y),X.add(dt)}else bh(ft,j,U,Y),X.add(ft)}),S=E.pop(),V!==null&&V.renderEnd(),X},this.compileAsync=function(A,U,j=null){let X=this.compile(A,U,j);return new Promise(Y=>{function ft(){if(X.forEach(function(At){let vt=Nt.get(At).currentProgram;(vt===void 0||vt.isReady())&&X.delete(At)}),X.size===0){Y(A);return}setTimeout(ft,10)}ve.get("KHR_parallel_shader_compile")!==null?ft():setTimeout(ft,10)})};let sc=null;function bm(A){sc&&sc(A)}function Sh(){Ji.stop()}function wh(){Ji.start()}let Ji=new bd;Ji.setAnimationLoop(bm),typeof self!="undefined"&&Ji.setContext(self),this.setAnimationLoop=function(A){sc=A,rt.setAnimationLoop(A),A===null?Ji.stop():Ji.start()},rt.addEventListener("sessionstart",Sh),rt.addEventListener("sessionend",wh),this.render=function(A,U){if(U!==void 0&&U.isCamera!==!0){Ut("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(z===!0)return;V!==null&&V.renderStart(A,U);let j=rt.enabled===!0&&rt.isPresenting===!0,X=k!==null&&(Z===null||j)&&k.begin(I,Z);if(A.matrixWorldAutoUpdate===!0&&A.updateMatrixWorld(),U.parent===null&&U.matrixWorldAutoUpdate===!0&&U.updateMatrixWorld(),rt.enabled===!0&&rt.isPresenting===!0&&(k===null||k.isCompositing()===!1)&&(rt.cameraAutoUpdate===!0&&rt.updateCamera(U),U=rt.getCamera()),A.isScene===!0&&A.onBeforeRender(I,A,U,Z),S=K.get(A,E.length),S.init(U),S.state.textureUnits=Vt.getTextureUnits(),E.push(S),ye.multiplyMatrices(U.projectionMatrix,U.matrixWorldInverse),U.isArrayCamera?Ge.setFromArrayCamera(U):te.setFromProjectionMatrix(ye,bn,U.reversedDepth),xn=this.localClippingEnabled,Te=Q.init(this.clippingPlanes,xn),M=ht.get(A,p.length),M.init(),p.push(M),this.info.render.frame++,rt.enabled===!0&&rt.isPresenting===!0){let At=I.xr.getDepthSensingMesh();At!==null&&rc(At,U,-1/0,I.sortObjects)}rc(A,U,0,I.sortObjects),M.finish(),V!==null&&V.updateLights(S.state.lightsArray),I.sortObjects===!0&&M.sort(Xt,Re),_n=rt.enabled===!1||rt.isPresenting===!1||rt.hasDepthSensing()===!1,_n&&St.addToRenderList(M,A),this.info.autoReset===!0&&this.info.reset(),Te===!0&&Q.beginShadows();let Y=S.state.shadowsArray;if(ct.render(Y,A,U),Te===!0&&Q.endShadows(),(X&&k.hasRenderPass())===!1){let At=M.opaque,dt=M.transmissive;if(S.setupLights(),U.isArrayCamera){let vt=U.cameras;if(dt.length>0)for(let It=0,Ft=vt.length;It<Ft;It++){let ee=vt[It];Th(At,dt,A,ee)}_n&&St.render(A);for(let It=0,Ft=vt.length;It<Ft;It++){let ee=vt[It];Ah(M,A,ee,ee.viewport)}}else dt.length>0&&Th(At,dt,A,U),_n&&St.render(A),Ah(M,A,U)}Z!==null&&O===0&&(Vt.updateMultisampleRenderTarget(Z),Vt.updateRenderTargetMipmap(Z)),X&&k.end(I),A.isScene===!0&&A.onAfterRender(I,A,U),pt.resetDefaultState(),J=-1,nt=null,E.pop(),E.length>0?(S=E[E.length-1],Vt.setTextureUnits(S.state.textureUnits),Te===!0&&Q.setGlobalState(I.clippingPlanes,S.state.camera)):S=null,p.pop(),p.length>0?M=p[p.length-1]:M=null,V!==null&&V.renderEnd()};function rc(A,U,j,X){if(A.visible===!1)return;if(A.layers.test(U.layers)){if(A.isGroup)j=A.renderOrder;else if(A.isLOD)A.autoUpdate===!0&&A.update(U);else if(A.isLight)S.pushLight(A),A.castShadow&&S.pushShadow(A);else if(A.isSprite){let At=U.isArrayCamera?Ge:te;if(!A.frustumCulled||A.intersectsFrustum(At)){X&&Ve.setFromMatrixPosition(A.matrixWorld).applyMatrix4(ye);let dt=it.update(A),vt=A.material;vt.visible&&M.push(A,dt,vt,j,Ve.z,null,U)}}else if(A.isMesh||A.isLine||A.isPoints){let At=U.isArrayCamera?Ge:te;if(!A.frustumCulled||A.intersectsFrustum(At)){let dt=it.update(A),vt=A.material;if(X&&(A.boundingSphere!==void 0?(A.boundingSphere===null&&A.computeBoundingSphere(),Ve.copy(A.boundingSphere.center)):(dt.boundingSphere===null&&dt.computeBoundingSphere(),Ve.copy(dt.boundingSphere.center)),Ve.applyMatrix4(A.matrixWorld).applyMatrix4(ye)),Array.isArray(vt)){let It=dt.groups;for(let Ft=0,ee=It.length;Ft<ee;Ft++){let Rt=It[Ft],Kt=vt[Rt.materialIndex];Kt&&Kt.visible&&M.push(A,dt,Kt,j,Ve.z,Rt,U)}}else vt.visible&&M.push(A,dt,vt,j,Ve.z,null,U)}}}let ft=A.children;for(let At=0,dt=ft.length;At<dt;At++)rc(ft[At],U,j,X)}function Ah(A,U,j,X){let{opaque:Y,transmissive:ft,transparent:At}=A;S.setupLightsView(j),Te===!0&&Q.setGlobalState(I.clippingPlanes,j),X&&ut.viewport(Mt.copy(X)),Y.length>0&&Ea(Y,U,j),ft.length>0&&Ea(ft,U,j),At.length>0&&Ea(At,U,j),ut.buffers.depth.setTest(!0),ut.buffers.depth.setMask(!0),ut.buffers.color.setMask(!0),ut.setPolygonOffset(!1)}function Th(A,U,j,X){if((j.isScene===!0?j.overrideMaterial:null)!==null)return;if(S.state.transmissionRenderTarget[X.id]===void 0){let Rt=ve.has("EXT_color_buffer_half_float")||ve.has("EXT_color_buffer_float");S.state.transmissionRenderTarget[X.id]=new dn(1,1,{generateMipmaps:!0,type:Rt?Xn:cn,minFilter:cs,samples:Math.max(4,Me.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:ne.workingColorSpace})}let ft=S.state.transmissionRenderTarget[X.id],At=X.viewport||Mt;ft.setSize(At.z*I.transmissionResolutionScale,At.w*I.transmissionResolutionScale);let dt=I.getRenderTarget(),vt=I.getActiveCubeFace(),It=I.getActiveMipmapLevel();I.setRenderTarget(ft),I.getClearColor(tt),_t=I.getClearAlpha(),_t<1&&I.setClearColor(16777215,.5),I.clear(),_n&&St.render(j);let Ft=I.toneMapping;I.toneMapping=ai;let ee=X.viewport;if(X.viewport!==void 0&&(X.viewport=void 0),S.setupLightsView(X),Te===!0&&Q.setGlobalState(I.clippingPlanes,X),Ea(A,j,X),Vt.updateMultisampleRenderTarget(ft),Vt.updateRenderTargetMipmap(ft),ve.has("WEBGL_multisampled_render_to_texture")===!1){let Rt=!1;for(let Kt=0,Ee=U.length;Kt<Ee;Kt++){let fe=U[Kt],{object:he,geometry:je,material:Tt,group:tn}=fe;if(Tt.side===ln&&he.layers.test(X.layers)){let re=Tt.side;Tt.side=ke,Tt.needsUpdate=!0,Eh(he,j,X,je,Tt,tn),Tt.side=re,Tt.needsUpdate=!0,Rt=!0}}Rt===!0&&(Vt.updateMultisampleRenderTarget(ft),Vt.updateRenderTargetMipmap(ft))}I.setRenderTarget(dt,vt,It),I.setClearColor(tt,_t),ee!==void 0&&(X.viewport=ee),I.toneMapping=Ft}function Ea(A,U,j){let X=U.isScene===!0?U.overrideMaterial:null;for(let Y=0,ft=A.length;Y<ft;Y++){let At=A[Y],{object:dt,geometry:vt,group:It}=At,Ft=At.material;Ft.allowOverride===!0&&X!==null&&(Ft=X),dt.layers.test(j.layers)&&Eh(dt,U,j,vt,Ft,It)}}function Eh(A,U,j,X,Y,ft){V!==null&&Y.isNodeMaterial&&V.setObject(A,Y),A.onBeforeRender(I,U,j,X,Y,ft),A.modelViewMatrix.multiplyMatrices(j.matrixWorldInverse,A.matrixWorld),A.normalMatrix.getNormalMatrix(A.modelViewMatrix),Y.onBeforeRender(I,U,j,X,A,ft),Y.transparent===!0&&Y.side===ln&&Y.forceSinglePass===!1?(Y.side=ke,Y.needsUpdate=!0,I.renderBufferDirect(j,U,X,Y,A,ft),Y.side=Hi,Y.needsUpdate=!0,I.renderBufferDirect(j,U,X,Y,A,ft),Y.side=ln):I.renderBufferDirect(j,U,X,Y,A,ft),A.onAfterRender(I,U,j,X,Y,ft)}function Rh(A){let U=0;for(let j of A)j.texture!==null&&U++;return U}function cr(A,U,j){U.isScene!==!0&&(U=un);let X=Nt.get(A),Y=S.state.lights,ft=S.state.shadowsArray,At=Y.state.version,dt=et.getParameters(A,Y.state,ft,U,j,S.state.lightProbeGridArray),vt=et.getProgramCacheKey(dt),It=X.programs;X.environment=A.isMeshStandardMaterial||A.isMeshLambertMaterial||A.isMeshPhongMaterial?U.environment:null,X.fog=U.fog;let Ft=A.isMeshStandardMaterial||A.isMeshLambertMaterial&&!A.envMap||A.isMeshPhongMaterial&&!A.envMap;X.envMap=C.get(A.envMap||X.environment,Ft),X.envMapRotation=X.environment!==null&&A.envMap===null?U.environmentRotation:A.envMapRotation,It===void 0&&(A.addEventListener("dispose",Zt),It=new Map,X.programs=It,X.programVariants=new Map);let ee=It.get(vt);if(ee!==void 0){if(X.currentProgram===ee&&X.lightsStateVersion===At)return Ih(A,dt),ee}else dt.uniforms=et.getUniforms(A),V!==null&&A.isNodeMaterial&&V.build(A,j,dt),A.onBeforeCompile(dt,I),ee=et.acquireProgram(dt,vt),It.set(vt,ee),X.uniforms=dt.uniforms;let Rt=X.uniforms;return(!A.isShaderMaterial&&!A.isRawShaderMaterial||A.clipping===!0)&&(Rt.clippingPlanes=Q.uniform),Ih(A,dt),X.needsLights=Tm(A),X.lightsStateVersion=At,X.needsLights&&(Rt.ambientLightColor.value=Y.state.ambient,Rt.sunLights.value=Y.state.sun,Rt.sunLightShadows.value=Y.state.sunShadow,Rt.directionalLights.value=Y.state.directional,Rt.directionalLightShadows.value=Y.state.directionalShadow,Rt.spotLights.value=Y.state.spot,Rt.spotLightShadows.value=Y.state.spotShadow,Rt.rectAreaLights.value=Y.state.rectArea,Rt.ltc_1.value=Y.state.rectAreaLTC1,Rt.ltc_2.value=Y.state.rectAreaLTC2,Rt.pointLights.value=Y.state.point,Rt.pointLightShadows.value=Y.state.pointShadow,Rt.hemisphereLights.value=Y.state.hemi,Rt.sunShadowMatrix.value=Y.state.sunShadowMatrix,Rt.sunShadowCascade.value=Y.state.sunShadowCascade,Rt.directionalShadowMatrix.value=Y.state.directionalShadowMatrix,Rt.spotLightMatrix.value=Y.state.spotLightMatrix,Rt.spotLightMap.value=Y.state.spotLightMap,Rt.pointShadowMatrix.value=Y.state.pointShadowMatrix),X.numLightProbeGrids=Rh(S.state.lightProbeGridArray),X.currentProgram=ee,X.uniformsList=null,ee}function Sm(A,U,j,X,Y){let ft=Nt.get(A),At=ft.currentProgram.id+","+X+","+Y,dt=ft.programVariants.get(At);return dt===void 0?(dt=cr(A,U,j),ft.programVariants.set(At,dt)):(ft.currentProgram=dt,ft.uniformsList=null,ft.outputColorSpace=X,ft.toneMapping=Y),dt}function Ch(A){if(A.uniformsList===null){let U=A.currentProgram.getUniforms();A.uniformsList=Ys.seqWithValue(U.seq,A.uniforms)}return A.uniformsList}function Ih(A,U){let j=Nt.get(A);j.outputColorSpace=U.outputColorSpace,j.batching=U.batching,j.batchingColor=U.batchingColor,j.instancing=U.instancing,j.instancingColor=U.instancingColor,j.instancingMorph=U.instancingMorph,j.skinning=U.skinning,j.morphTargets=U.morphTargets,j.morphNormals=U.morphNormals,j.morphColors=U.morphColors,j.morphTargetsCount=U.morphTargetsCount,j.numClippingPlanes=U.numClippingPlanes,j.numIntersection=U.numClipIntersection,j.vertexAlphas=U.vertexAlphas,j.vertexTangents=U.vertexTangents,j.toneMapping=U.toneMapping}function wm(A,U,j,X,Y){U.isScene!==!0&&(U=un),Vt.resetTextureUnits();let ft=U.fog,At=X.isMeshStandardMaterial||X.isMeshLambertMaterial||X.isMeshPhongMaterial?U.environment:null,dt=Z===null?I.outputColorSpace:Z.isXRRenderTarget===!0?Z.texture.colorSpace:ne.workingColorSpace,vt=X.isMeshStandardMaterial||X.isMeshLambertMaterial&&!X.envMap||X.isMeshPhongMaterial&&!X.envMap,It=C.get(X.envMap||At,vt),Ft=X.vertexColors===!0&&!!j.attributes.color&&j.attributes.color.itemSize===4,ee=!!j.attributes.tangent&&(!!X.normalMap||X.anisotropy>0),Rt=!!j.morphAttributes.position,Kt=!!j.morphAttributes.normal,Ee=!!j.morphAttributes.color,fe=ai;X.toneMapped&&(Z===null||Z.isXRRenderTarget===!0)&&(fe=I.toneMapping);let he=j.morphAttributes.position||j.morphAttributes.normal||j.morphAttributes.color,je=he!==void 0?he.length:0,Tt=Nt.get(X),tn=S.state.lights;if(Te===!0&&(xn===!0||A!==nt)){let ge=A===nt&&X.id===J;Q.setState(X,A,ge)}let re=!1,$i=!1;X.version===Tt.__version?Tt.needsLights&&Tt.lightsStateVersion!==tn.state.version||Y.isBatchedMesh&&Tt.batching===!1||!Y.isBatchedMesh&&Tt.batching===!0||Y.isBatchedMesh&&Tt.batchingColor===!0&&Y._colorsTexture===null||Y.isBatchedMesh&&Tt.batchingColor===!1&&Y._colorsTexture!==null||Y.isInstancedMesh&&Tt.instancing===!1||!Y.isInstancedMesh&&Tt.instancing===!0||Y.isSkinnedMesh&&Tt.skinning===!1||!Y.isSkinnedMesh&&Tt.skinning===!0||Y.isInstancedMesh&&Tt.instancingColor===!0&&Y.instanceColor===null||Y.isInstancedMesh&&Tt.instancingColor===!1&&Y.instanceColor!==null||Y.isInstancedMesh&&Tt.instancingMorph===!0&&Y.morphTexture===null||Y.isInstancedMesh&&Tt.instancingMorph===!1&&Y.morphTexture!==null||Tt.envMap!==It||X.fog===!0&&Tt.fog!==ft||Tt.numClippingPlanes!==void 0&&(Tt.numClippingPlanes!==Q.numPlanes||Tt.numIntersection!==Q.numIntersection)||Tt.vertexAlphas!==Ft||Tt.vertexTangents!==ee||Tt.morphTargets!==Rt||Tt.morphNormals!==Kt||Tt.morphColors!==Ee||Tt.morphTargetsCount!==je||Tt.numLightProbeGrids!==Rh(S.state.lightProbeGridArray)?re=!0:(Tt.outputColorSpace!==dt||Tt.toneMapping!==fe)&&($i=!0):(re=!0,Tt.__version=X.version);let Ze=Tt.currentProgram;(re===!0||$i===!0)&&(Ze=$i===!0?Sm(X,U,Y,dt,fe):cr(X,U,Y),V&&X.isNodeMaterial&&V.onUpdateProgram(X,Ze,Tt));let Ra=!1,Li=!1,Ki=!1,se=Ze.getUniforms(),Be=Tt.uniforms;if(ut.useProgram(Ze.program)&&(Ra=!0,Li=!0,Ki=!0),X.id!==J&&(J=X.id,Li=!0),Ra||nt!==A){ut.buffers.depth.getReversed()&&A.reversedDepth!==!0&&(A._reversedDepth=!0,A.updateProjectionMatrix()),se.setValue(B,"projectionMatrix",A.projectionMatrix),se.setValue(B,"viewMatrix",A.matrixWorldInverse);let Ne=se.map.cameraPosition;Ne!==void 0&&Ne.setValue(B,In.setFromMatrixPosition(A.matrixWorld)),Me.logarithmicDepthBuffer&&se.setValue(B,"logDepthBufFC",2/(Math.log(A.far+1)/Math.LN2)),(X.isMeshPhongMaterial||X.isMeshToonMaterial||X.isMeshLambertMaterial||X.isMeshBasicMaterial||X.isMeshStandardMaterial||X.isShaderMaterial)&&se.setValue(B,"isOrthographic",A.isOrthographicCamera===!0),nt!==A&&(nt=A,Li=!0,Ki=!0)}if(Tt.needsLights&&(tn.state.sunShadowMap.length>0&&se.setValue(B,"sunShadowMap",tn.state.sunShadowMap,Vt),tn.state.directionalShadowMap.length>0&&se.setValue(B,"directionalShadowMap",tn.state.directionalShadowMap,Vt),tn.state.spotShadowMap.length>0&&se.setValue(B,"spotShadowMap",tn.state.spotShadowMap,Vt),tn.state.pointShadowMap.length>0&&se.setValue(B,"pointShadowMap",tn.state.pointShadowMap,Vt)),Y.isSkinnedMesh){se.setOptional(B,Y,"bindMatrix"),se.setOptional(B,Y,"bindMatrixInverse");let ge=Y.skeleton;ge&&(ge.boneTexture===null&&ge.computeBoneTexture(),se.setValue(B,"boneTexture",ge.boneTexture,Vt))}Y.isBatchedMesh&&(se.setOptional(B,Y,"batchingTexture"),se.setValue(B,"batchingTexture",Y._matricesTexture,Vt),se.setOptional(B,Y,"batchingIdTexture"),se.setValue(B,"batchingIdTexture",Y._indirectTexture,Vt),se.setOptional(B,Y,"batchingColorTexture"),Y._colorsTexture!==null&&se.setValue(B,"batchingColorTexture",Y._colorsTexture,Vt));let Ln=j.morphAttributes;if((Ln.position!==void 0||Ln.normal!==void 0||Ln.color!==void 0)&&N.update(Y,j,Ze),(Li||Tt.receiveShadow!==Y.receiveShadow)&&(Tt.receiveShadow=Y.receiveShadow,se.setValue(B,"receiveShadow",Y.receiveShadow)),(X.isMeshStandardMaterial||X.isMeshLambertMaterial||X.isMeshPhongMaterial)&&X.envMap===null&&U.environment!==null&&(Be.envMapIntensity.value=U.environmentIntensity),Be.dfgLUT!==void 0&&(Be.dfgLUT.value=nv()),Li){if(se.setValue(B,"toneMappingExposure",I.toneMappingExposure),Tt.needsLights&&Am(Be,Ki),ft&&X.fog===!0&&lt.refreshFogUniforms(Be,ft),lt.refreshMaterialUniforms(Be,X,yt,Lt,S.state.transmissionRenderTarget[A.id]),Tt.needsLights&&Tt.numLightProbeGrids>0){let ge=v,Ne=0;for(let $n of S.state.lightProbeGridArray)$n.texture!==null&&(ge.textures[Ne]=$n.texture,ge.min[Ne]=$n.boundingBox.min,ge.max[Ne]=$n.boundingBox.max,ge.resolution[Ne]=$n.resolution,ge.intensity[Ne]=$n.intensity,Ne++);for(let $n in ge)ge[$n].length=Ne;Be.probesSH.value=ge.textures,Be.probesMin.value=ge.min,Be.probesMax.value=ge.max,Be.probesResolution.value=ge.resolution,Be.probesIntensity.value=ge.intensity}Ys.upload(B,Ch(Tt),Be,Vt)}if(X.isShaderMaterial&&X.uniformsNeedUpdate===!0&&(Ys.upload(B,Ch(Tt),Be,Vt),X.uniformsNeedUpdate=!1),X.isSpriteMaterial&&se.setValue(B,"center",Y.center),se.setValue(B,"modelViewMatrix",Y.modelViewMatrix),se.setValue(B,"normalMatrix",Y.normalMatrix),se.setValue(B,"modelMatrix",Y.matrixWorld),X.uniformsGroups!==void 0){let ge=X.uniformsGroups;for(let Ne=0,$n=ge.length;Ne<$n;Ne++){let Lh=ge[Ne];mt.update(Lh,Ze),mt.bind(Lh,Ze)}}return Ze}function Am(A,U){A.ambientLightColor.needsUpdate=U,A.sunLights.needsUpdate=U,A.sunLightShadows.needsUpdate=U,A.directionalLights.needsUpdate=U,A.directionalLightShadows.needsUpdate=U,A.pointLights.needsUpdate=U,A.pointLightShadows.needsUpdate=U,A.spotLights.needsUpdate=U,A.spotLightShadows.needsUpdate=U,A.rectAreaLights.needsUpdate=U,A.hemisphereLights.needsUpdate=U}function Tm(A){return A.isMeshLambertMaterial||A.isMeshToonMaterial||A.isMeshPhongMaterial||A.isMeshStandardMaterial||A.isShadowMaterial||A.isShaderMaterial&&A.lights===!0}this.getActiveCubeFace=function(){return G},this.getActiveMipmapLevel=function(){return O},this.getRenderTarget=function(){return Z},this.setRenderTargetTextures=function(A,U,j){let X=Nt.get(A);X.__autoAllocateDepthBuffer=A.resolveDepthBuffer===!1,X.__autoAllocateDepthBuffer===!1&&(X.__useRenderToTexture=!1),Nt.get(A.texture).__webglTexture=U,Nt.get(A.depthTexture).__webglTexture=X.__autoAllocateDepthBuffer?void 0:j,X.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(A,U){let j=Nt.get(A);j.__webglFramebuffer=U,j.__useDefaultFramebuffer=U===void 0},this.setRenderTarget=function(A,U=0,j=0){Z=A,G=U,O=j;let X=null,Y=!1,ft=!1;if(A){let dt=Nt.get(A);if(dt.__useDefaultFramebuffer!==void 0){ut.bindFramebuffer(B.FRAMEBUFFER,dt.__webglFramebuffer),Mt.copy(A.viewport),bt.copy(A.scissor),Qt=A.scissorTest,ut.viewport(Mt),ut.scissor(bt),ut.setScissorTest(Qt),J=-1;return}else if(dt.__webglFramebuffer===void 0)Vt.setupRenderTarget(A);else if(dt.__hasExternalTextures)Vt.rebindTextures(A,Nt.get(A.texture).__webglTexture,Nt.get(A.depthTexture).__webglTexture);else if(A.depthBuffer){let Ft=A.depthTexture;if(dt.__boundDepthTexture!==Ft){if(Ft!==null&&Nt.has(Ft)&&(A.width!==Ft.image.width||A.height!==Ft.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Vt.setupDepthRenderbuffer(A)}}let vt=A.texture;(vt.isData3DTexture||vt.isDataArrayTexture||vt.isCompressedArrayTexture)&&(ft=!0);let It=Nt.get(A).__webglFramebuffer;A.isWebGLCubeRenderTarget?(Array.isArray(It[U])?X=It[U][j]:X=It[U],Y=!0):A.samples>0&&Vt.useMultisampledRTT(A)===!1?X=Nt.get(A).__webglMultisampledFramebuffer:Array.isArray(It)?X=It[j]:X=It,Mt.copy(A.viewport),bt.copy(A.scissor),Qt=A.scissorTest}else Mt.copy(Dt).multiplyScalar(yt).round(),bt.copy(ce).multiplyScalar(yt).round(),Qt=_e;if(j!==0&&(X=F),ut.bindFramebuffer(B.FRAMEBUFFER,X)&&ut.drawBuffers(A,X),ut.viewport(Mt),ut.scissor(bt),ut.setScissorTest(Qt),Y){let dt=Nt.get(A.texture);B.framebufferTexture2D(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_CUBE_MAP_POSITIVE_X+U,dt.__webglTexture,j)}else if(ft){let dt=U;for(let vt=0;vt<A.textures.length;vt++){let It=Nt.get(A.textures[vt]);B.framebufferTextureLayer(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0+vt,It.__webglTexture,j,dt)}}else if(A!==null&&j!==0){let dt=Nt.get(A.texture);B.framebufferTexture2D(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,dt.__webglTexture,j)}J=-1};function Ph(A){let U=Nt.get(A);return(U.__readFormat!==A.format||U.__readType!==A.type)&&(U.__readFormat=A.format,U.__readType=A.type,U.__formatReadable=Me.textureFormatReadable(A.format),U.__typeReadable=Me.textureTypeReadable(A.type)),U}this.readRenderTargetPixels=function(A,U,j,X,Y,ft,At,dt=0){if(!(A&&A.isWebGLRenderTarget)){Ut("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let vt=Nt.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&At!==void 0&&(vt=vt[At]),Array.isArray(vt)&&(vt=vt[0]),vt){let It=ut.getBoundFramebuffer(B.READ_FRAMEBUFFER);ut.bindFramebuffer(B.READ_FRAMEBUFFER,vt);try{let Ft=A.textures[dt],ee=Ft.format,Rt=Ft.type;A.textures.length>1&&B.readBuffer(B.COLOR_ATTACHMENT0+dt);let Kt=Ph(Ft);if(Kt.__formatReadable===!1){Ut("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Kt.__typeReadable===!1){Ut("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}U>=0&&U<=A.width-X&&j>=0&&j<=A.height-Y&&B.readPixels(U,j,X,Y,ot.convert(ee),ot.convert(Rt),ft)}finally{ut.bindFramebuffer(B.READ_FRAMEBUFFER,It)}}},this.readRenderTargetPixelsAsync=async function(A,U,j,X,Y,ft,At,dt=0){if(!(A&&A.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let vt=Nt.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&At!==void 0&&(vt=vt[At]),Array.isArray(vt)&&(vt=vt[0]),vt)if(U>=0&&U<=A.width-X&&j>=0&&j<=A.height-Y){let It=ut.getBoundFramebuffer(B.READ_FRAMEBUFFER);ut.bindFramebuffer(B.READ_FRAMEBUFFER,vt);let Ft=A.textures[dt],ee=Ft.format,Rt=Ft.type;A.textures.length>1&&B.readBuffer(B.COLOR_ATTACHMENT0+dt);let Kt=Ph(Ft);if(Kt.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Kt.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Ee=B.createBuffer();B.bindBuffer(B.PIXEL_PACK_BUFFER,Ee),B.bufferData(B.PIXEL_PACK_BUFFER,ft.byteLength,B.STREAM_READ),B.readPixels(U,j,X,Y,ot.convert(ee),ot.convert(Rt),0),B.bindBuffer(B.PIXEL_PACK_BUFFER,null),ut.bindFramebuffer(B.READ_FRAMEBUFFER,It);let fe=B.fenceSync(B.SYNC_GPU_COMMANDS_COMPLETE,0);return B.flush(),await Zf(B,fe,4),B.bindBuffer(B.PIXEL_PACK_BUFFER,Ee),B.getBufferSubData(B.PIXEL_PACK_BUFFER,0,ft),B.bindBuffer(B.PIXEL_PACK_BUFFER,null),B.deleteBuffer(Ee),B.deleteSync(fe),ft}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(A,U=null,j=0){let X=Math.pow(2,-j),Y=Math.floor(A.image.width*X),ft=Math.floor(A.image.height*X),At=U!==null?U.x:0,dt=U!==null?U.y:0;Vt.setTexture2D(A,0),ut.activeTexture(B.TEXTURE0),B.copyTexSubImage2D(B.TEXTURE_2D,j,0,0,At,dt,Y,ft),ut.unbindTexture()},this.copyTextureToTexture=function(A,U,j=null,X=null,Y=0,ft=0){let At,dt,vt,It,Ft,ee,Rt,Kt,Ee,fe=A.isCompressedTexture?A.mipmaps[ft]:A.image;if(j!==null)At=j.max.x-j.min.x,dt=j.max.y-j.min.y,vt=j.isBox3?j.max.z-j.min.z:1,It=j.min.x,Ft=j.min.y,ee=j.isBox3?j.min.z:0;else{let se=Math.pow(2,-Y);At=Math.floor(A.width*se),dt=Math.floor(A.height*se),A.isDataArrayTexture?vt=fe.depth:A.isData3DTexture?vt=Math.floor(fe.depth*se):vt=1,It=0,Ft=0,ee=0}X!==null?(Rt=X.x,Kt=X.y,Ee=X.z):(Rt=0,Kt=0,Ee=0);let he=ot.convert(U.format),je=ot.convert(U.type),Tt;U.isData3DTexture?(Vt.setTexture3D(U,0),Tt=B.TEXTURE_3D):U.isDataArrayTexture||U.isCompressedArrayTexture?(Vt.setTexture2DArray(U,0),Tt=B.TEXTURE_2D_ARRAY):(Vt.setTexture2D(U,0),Tt=B.TEXTURE_2D),ut.activeTexture(B.TEXTURE0),ut.pixelStorei(B.UNPACK_FLIP_Y_WEBGL,U.flipY),ut.pixelStorei(B.UNPACK_PREMULTIPLY_ALPHA_WEBGL,U.premultiplyAlpha),ut.pixelStorei(B.UNPACK_ALIGNMENT,U.unpackAlignment);let tn=ut.getParameter(B.UNPACK_ROW_LENGTH),re=ut.getParameter(B.UNPACK_IMAGE_HEIGHT),$i=ut.getParameter(B.UNPACK_SKIP_PIXELS),Ze=ut.getParameter(B.UNPACK_SKIP_ROWS),Ra=ut.getParameter(B.UNPACK_SKIP_IMAGES);ut.pixelStorei(B.UNPACK_ROW_LENGTH,fe.width),ut.pixelStorei(B.UNPACK_IMAGE_HEIGHT,fe.height),ut.pixelStorei(B.UNPACK_SKIP_PIXELS,It),ut.pixelStorei(B.UNPACK_SKIP_ROWS,Ft),ut.pixelStorei(B.UNPACK_SKIP_IMAGES,ee);let Li=A.isDataArrayTexture||A.isData3DTexture,Ki=U.isDataArrayTexture||U.isData3DTexture;if(A.isDepthTexture){let se=Nt.get(A),Be=Nt.get(U),Ln=Nt.get(se.__renderTarget),ge=Nt.get(Be.__renderTarget);ut.bindFramebuffer(B.READ_FRAMEBUFFER,Ln.__webglFramebuffer),ut.bindFramebuffer(B.DRAW_FRAMEBUFFER,ge.__webglFramebuffer);for(let Ne=0;Ne<vt;Ne++)Li&&(B.framebufferTextureLayer(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,Nt.get(A).__webglTexture,Y,ee+Ne),B.framebufferTextureLayer(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,Nt.get(U).__webglTexture,ft,Ee+Ne)),B.blitFramebuffer(It,Ft,It+At,Ft+dt,Rt,Kt,Rt+At,Kt+dt,B.DEPTH_BUFFER_BIT,B.NEAREST);ut.bindFramebuffer(B.READ_FRAMEBUFFER,null),ut.bindFramebuffer(B.DRAW_FRAMEBUFFER,null)}else if(Y!==0||A.isRenderTargetTexture||Nt.has(A)){let se=Nt.get(A),Be=Nt.get(U);ut.bindFramebuffer(B.READ_FRAMEBUFFER,q),ut.bindFramebuffer(B.DRAW_FRAMEBUFFER,D);for(let Ln=0;Ln<vt;Ln++)Li?B.framebufferTextureLayer(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,se.__webglTexture,Y,ee+Ln):B.framebufferTexture2D(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,se.__webglTexture,Y),Ki?B.framebufferTextureLayer(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,Be.__webglTexture,ft,Ee+Ln):B.framebufferTexture2D(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,Be.__webglTexture,ft),Y!==0?B.blitFramebuffer(It,Ft,It+At,Ft+dt,Rt,Kt,Rt+At,Kt+dt,B.COLOR_BUFFER_BIT,B.NEAREST):Ki?B.copyTexSubImage3D(Tt,ft,Rt,Kt,Ee+Ln,It,Ft,At,dt):B.copyTexSubImage2D(Tt,ft,Rt,Kt,It,Ft,At,dt);ut.bindFramebuffer(B.READ_FRAMEBUFFER,null),ut.bindFramebuffer(B.DRAW_FRAMEBUFFER,null)}else Ki?A.isDataTexture||A.isData3DTexture?B.texSubImage3D(Tt,ft,Rt,Kt,Ee,At,dt,vt,he,je,fe.data):U.isCompressedArrayTexture?B.compressedTexSubImage3D(Tt,ft,Rt,Kt,Ee,fe.width,fe.height,vt,he,fe.data):B.texSubImage3D(Tt,ft,Rt,Kt,Ee,At,dt,vt,he,je,fe):A.isDataTexture?B.texSubImage2D(B.TEXTURE_2D,ft,Rt,Kt,At,dt,he,je,fe.data):A.isCompressedTexture?B.compressedTexSubImage2D(B.TEXTURE_2D,ft,Rt,Kt,fe.width,fe.height,he,fe.data):B.texSubImage2D(B.TEXTURE_2D,ft,Rt,Kt,At,dt,he,je,fe);ut.pixelStorei(B.UNPACK_ROW_LENGTH,tn),ut.pixelStorei(B.UNPACK_IMAGE_HEIGHT,re),ut.pixelStorei(B.UNPACK_SKIP_PIXELS,$i),ut.pixelStorei(B.UNPACK_SKIP_ROWS,Ze),ut.pixelStorei(B.UNPACK_SKIP_IMAGES,Ra),ft===0&&U.generateMipmaps===!0&&U.mipmapsAutoUpdate===!0&&B.generateMipmap(Tt),ut.unbindTexture()},this.initRenderTarget=function(A){Nt.get(A).__webglFramebuffer===void 0&&Vt.setupRenderTarget(A)},this.initTexture=function(A){A.isCubeTexture?Vt.setTextureCube(A,0):A.isData3DTexture?Vt.setTexture3D(A,0):A.isDataArrayTexture||A.isCompressedArrayTexture?Vt.setTexture2DArray(A,0):Vt.setTexture2D(A,0),ut.unbindTexture()},this.resetState=function(){G=0,O=0,Z=null,ut.reset(),pt.reset()},typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return bn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=ne._getDrawingBufferColorSpace(t),e.unpackColorSpace=ne._getUnpackColorSpace()}};var Du=new Map,kd=()=>Du.clear(),fs=(i,t)=>{let e=Du.get(i);return e||(e=t(),e.index&&(e=e.toNonIndexed()),Du.set(i,e)),e};function Dd(i,t,e,n){let s=i/2,r=t/2,a=e/2,o=[],l=[];n=Math.min(n,s*.9,r*.9,a*.9);let c=(d,m,y,x)=>[m*(d===0?s:s-n),y*(d===1?r:r-n),x*(d===2?a:a-n)],u=(d,m,y)=>{let x=[m[0]-d[0],m[1]-d[1],m[2]-d[2]],g=[y[0]-d[0],y[1]-d[1],y[2]-d[2]],_=[x[1]*g[2]-x[2]*g[1],x[2]*g[0]-x[0]*g[2],x[0]*g[1]-x[1]*g[0]],R=Math.hypot(..._)||1;if(_=_.map(v=>v/R),_[0]*(d[0]+m[0]+y[0])+_[1]*(d[1]+m[1]+y[1])+_[2]*(d[2]+m[2]+y[2])<0){let v=m;m=y,y=v,_=_.map(M=>-M)}o.push(...d,...m,...y),l.push(..._,..._,..._)},h=(d,m,y,x)=>{u(d,m,y),u(d,y,x)};for(let d of[-1,1])h(c(0,d,-1,-1),c(0,d,1,-1),c(0,d,1,1),c(0,d,-1,1)),h(c(1,-1,d,-1),c(1,1,d,-1),c(1,1,d,1),c(1,-1,d,1)),h(c(2,-1,-1,d),c(2,1,-1,d),c(2,1,1,d),c(2,-1,1,d));for(let d of[-1,1])for(let m of[-1,1]){h(c(0,d,m,-1),c(0,d,m,1),c(1,d,m,1),c(1,d,m,-1)),h(c(0,d,-1,m),c(0,d,1,m),c(2,d,1,m),c(2,d,-1,m)),h(c(1,-1,d,m),c(1,1,d,m),c(2,1,d,m),c(2,-1,d,m));for(let y of[-1,1])u(c(0,d,m,y),c(1,d,m,y),c(2,d,m,y))}let f=new be;return f.setAttribute("position",new Ht(o,3)),f.setAttribute("normal",new Ht(l,3)),f}var Lu=new le,Nd=new zt,Oe=new H,iv=new H,sv=new wn,rv=new zn,qi=new Et,av=new H(1,1,1),Pt=class{constructor(){this.p=[],this.n=[],this.c=[]}add(t,e,n=0,s=0,r=0,a=0,o=0,l=0,c=0,u=av){Lu.compose(Oe.set(n,s,r),sv.setFromEuler(rv.set(a,o,l)),iv.copy(u)),Nd.getNormalMatrix(Lu);let h=t.attributes.position,f=t.attributes.normal;qi.set(e);let d=1e9,m=-1e9;if(c)for(let y=0;y<h.count;y++){let x=h.getY(y);x<d&&(d=x),x>m&&(m=x)}for(let y=0;y<h.count;y++){let x=c?1-c*(1-(h.getY(y)-d)/(m-d||1)):1;Oe.fromBufferAttribute(h,y).applyMatrix4(Lu),this.p.push(Oe.x,Oe.y,Oe.z),Oe.fromBufferAttribute(f,y).applyMatrix3(Nd).normalize(),this.n.push(Oe.x,Oe.y,Oe.z),this.c.push(qi.r*x,qi.g*x,qi.b*x)}return this}box(t,e,n,s,r,a,o,l=.15,c=0,u=0){return this.add(fs(`c${r},${a},${o},${l}`,()=>l?Dd(r,a,o,l):new Bn(r,a,o)),t,e,n,s,0,c,0,u)}rbox(t,e,n,s,r,a,o,l,c,u,h){return this.add(fs(`c${r},${a},${o},${l}`,()=>l?Dd(r,a,o,l):new Bn(r,a,o)),t,e,n,s,c,u,h)}cyl(t,e,n,s,r,a,o,l=10,c=0,u=0,h=0){return this.add(fs(`y${r},${a},${o},${l}`,()=>new zi(r,a,o,l)),t,e,n,s,c,u,h)}cone(t,e,n,s,r,a,o=8,l=0){return this.add(fs(`k${r},${a},${o}`,()=>new as(r,a,o)),t,e,n,s,0,l,0)}ball(t,e,n,s,r,a=1,o=1){return this.add(fs(`i${r},${a}`,()=>new Gn(r,a)),t,e,n,s,0,0,0,0,ov.set(1,o,1))}dome(t,e,n,s,r,a=12){return this.add(fs(`d${r},${a}`,()=>new Ai(r,a,4,0,Math.PI*2,0,Math.PI/2)),t,e,n,s)}torus(t,e,n,s,r,a,o=0,l=0,c=Math.PI*2,u=12){return this.add(fs(`t${r},${a},${c},${u}`,()=>new Hn(r,a,5,u,c)),t,e,n,s,o,l,0)}tri(t,e,n,s){let r=n[0]-e[0],a=n[1]-e[1],o=n[2]-e[2],l=s[0]-e[0],c=s[1]-e[1],u=s[2]-e[2];Oe.set(a*u-o*c,o*l-r*u,r*c-a*l).normalize(),this.p.push(...e,...n,...s),this.n.push(Oe.x,Oe.y,Oe.z,Oe.x,Oe.y,Oe.z,Oe.x,Oe.y,Oe.z),qi.set(t);for(let h=0;h<3;h++)this.c.push(qi.r,qi.g,qi.b);return this}quad(t,e,n,s,r){return this.tri(t,e,n,s).tri(t,e,s,r)}geometry(t){let e=new be;if(e.setAttribute("position",new Ht(this.p,3)),t)e.setAttribute("normal",new Ht(this.n,3)),e.setAttribute("color",new Ht(this.c,3));else{let n=this.p.length/3,s=new Int8Array(n*4),r=new Uint16Array(n*3);for(let a=0;a<n;a++)for(let o=0;o<3;o++)s[a*4+o]=Math.round(this.n[a*3+o]*127),r[a*3+o]=Math.round(Math.min(1,this.c[a*3+o])*65535);e.setAttribute("normal",new Er(s,4,!0)),e.setAttribute("color",new ss(r,3,!0))}return e.computeBoundingSphere(),e}},ov=new H;function Dl(i=.62,t=.3,e=.24){let n=new Pt,s=[];for(let r=0;r<10;r++){let a=r*Math.PI/5,o=r%2?t:i;s.push([Math.sin(a)*o,Math.cos(a)*o])}for(let r=0;r<10;r++){let[a,o]=s[r],[l,c]=s[(r+1)%10],u=r%2?"#ffd21f":"#ffe566";n.tri(u,[0,0,e],[l,c,0],[a,o,0]),n.tri(u,[0,0,-e],[a,o,0],[l,c,0])}return n.geometry()}var ds=17,Yi=6;var Js=33,Od=32.55,ui={x:0,z:-27},ia={x:ds,z:2,half:3.2},Yn,Nu,kl,ea=i=>new rn({transparent:!0,vertexColors:!0,...i});function na(i,t,e,n,s,r,a){kl.push({x0:t-n/2,x1:t+n/2,z0:e-s/2,z1:e+s/2,y0:r,y1:a,o:1,parts:i})}var Xe=(i,t,e,n,s,r=0,a=!0)=>{Yn.push({x0:i-e/2,x1:i+e/2,z0:t-n/2,z1:t+n/2,y0:r,y1:s,cam:a})},zd=[{x:-13,z:-27.6,r:6.5,say:"Itu bus wisata!",text:"\u{1F68C} Bus!"},{x:13.2,z:-27.6,r:6.5,say:"Itu mobil pemadam kebakaran!",text:"\u{1F692} Pemadam!"},{x:-26.5,z:26.5,r:7,say:"Itu ekskavator! Tukang keruk tanah.",text:"\u{1F69C} Ekskavator!"}],Ul=[[0,4,0],[-5,-1,0],[8,-9.4,1.35],[0,-12,0],[11,-17,0],[-17,-2,0],[-8,8,.45],[9,17,0],[17,-9,0],[-5.5,-22,0]];function lv(i=12){let t=[],e=ds-Yi,n=[[e,e,0],[-e,e,1],[-e,-e,2],[e,-e,3]];for(let[s,r,a]of n)for(let o=0;o<=i;o++){let l=(a+o/i)*Math.PI/2;t.push([s+Math.cos(l)*Yi,r+Math.sin(l)*Yi,Math.cos(l),Math.sin(l)])}return t}function Nl(i,t,e,n,s,r){for(let a=0;a<e.length;a++){let[o,l,c,u]=e[a],[h,f,d,m]=e[(a+1)%e.length];i.quad(t,[o+c*n,r,l+u*n],[h+d*n,r,f+m*n],[h+d*s,r,f+m*s],[o+c*s,r,l+u*s])}}function Ud(i,t,e,n,s,r,a){let o=[],l=e-n;[[l,l,0],[-l,l,1],[-l,-l,2],[l,-l,3]].forEach(([c,u,h])=>{for(let f=0;f<=4;f++){let d=(h+f/4)*Math.PI/2;o.push([c+Math.cos(d)*n,u+Math.sin(d)*n])}});for(let c=0;c<o.length;c++){let[u,h]=o[c],[f,d]=o[(c+1)%o.length];i.tri(t,[0,r,0],[f,r,d],[u,r,h]),i.quad(a,[u,s,h],[u,r,h],[f,r,d],[f,s,d])}}function cv(){let i=[],t=[];return{add(e,n,s,r,a=.07){let o=e-s/2,l=e+s/2,c=n-r/2,u=n+r/2;i.push(o,a,c,o,a,u,l,a,u,o,a,c,l,a,u,l,a,c),t.push(0,1,0,0,1,0,0,1,1,0,1,1)},mesh(e){let n=new be;n.setAttribute("position",new Ht(i,3)),n.setAttribute("uv",new Ht(t,2));let s=new Wt(n,new pe({map:e,transparent:!0,depthWrite:!1,opacity:.34}));return s.renderOrder=1,s}}}function uv(){let i=document.createElement("canvas");i.width=512,i.height=256;let t=i.getContext("2d"),e=(a,o)=>{t.save(),t.translate(a%4*128,Math.floor(a/4)*128),t.fillStyle="#fff",t.beginPath(),t.arc(64,64,62,0,7),t.fill(),t.fillStyle=o,t.beginPath(),t.arc(64,64,54,0,7),t.fill()},n=(a,o,l,c)=>{t.fillStyle=a,t.beginPath(),t.arc(o,l,c,0,7),t.fill()},s=(a,...o)=>{t.fillStyle=a,t.beginPath();for(let l=0;l<o.length;l+=2)t.lineTo(o[l],o[l+1]);t.fill()};e(0,"#ffb347"),n("#c9762c",46,70,22),n("#c9762c",82,70,22),n("#e59a45",64,60,27),t.fillStyle="#c9762c",t.fillRect(44,70,40,22),t.restore(),e(1,"#7fd8f0"),s("#d9923b",44,66,84,66,64,108),n("#ff7aa8",64,52,23),n("#fff3a8",64,33,16),n("#e8364f",64,17,7),t.restore(),e(2,"#7ed957"),n("#fff",64,64,34),s("#24486b",64,48,80,60,74,79,54,79,48,60),t.restore(),e(3,"#c99cf5");for(let a=0;a<6;a++)n("#fff",64+Math.cos(a)*24,64+Math.sin(a)*24,17);n("#ffd21f",64,64,17),t.restore(),e(4,"#2f9bff"),s("#fff",64,20,88,70,40,70),n("#fff",64,74,25),n("#bfe6ff",55,74,8),t.restore(),e(5,"#8c7ae6"),t.fillStyle="#e8364f",t.fillRect(24,62,80,24),s("#e8364f",40,62,50,40,80,40,92,62),n("#223",44,88,11),n("#223",86,88,11),t.fillStyle="#cfeeff",t.fillRect(52,46,26,16),t.restore(),e(6,"#1f2a6b"),s("#fff",64,14,82,46,82,86,46,86,46,46),n("#35b4ff",64,52,11),s("#ff5a4f",46,66,28,96,46,88),s("#ff5a4f",82,66,100,96,82,88),s("#ffb400",52,90,76,90,64,118),t.restore(),e(7,"#ff8fab"),n("#fff",48,52,19),n("#fff",80,52,19),s("#fff",31,61,97,61,64,100),t.restore();let r=new Si(i);return r.colorSpace=He,r.anisotropy=4,r}function Bd(){let i=[],t=[];return{add(e,n,s,r,a,o){let l=Math.cos(o)*a/2,c=-Math.sin(o)*a/2,u=e%4/4,h=1-Math.floor(e/4)/2,f=h-.5,d=u+.25;i.push(n-l,s-a/2,r-c,n+l,s-a/2,r+c,n+l,s+a/2,r+c,n-l,s-a/2,r-c,n+l,s+a/2,r+c,n-l,s+a/2,r-c),t.push(u,f,d,f,d,h,u,f,d,h,u,h)},mesh(e){let n=new be;return n.setAttribute("position",new Ht(i,3)),n.setAttribute("uv",new Ht(t,2)),new Wt(n,new pe({map:e,alphaTest:.5,side:ln}))}}}function hv(i,t,e,n,s,r,a,o,l,c){let u=r*Math.PI/2,h=Math.sin(u),f=Math.cos(u),d=(_,R)=>[n+_*f+R*h,s-_*h+R*f],m=(_,R,v,M,S,p,E,k=.08,I=0)=>{let[z,V]=d(R,M);i.box(_,z,v,V,S,p,E,k,u,I)};Xe(n,s,6,6,l+1.6);let y=c!=null&&c!==7;Nu.push({x0:n-3.4,x1:n+3.4,z0:s-3.4,z1:s+3.4,y0:l,y1:l+(y?1.7:2.3),cam:!0}),t.add(n+.7,s+.7,9.4,9.4),m("#c9b9a6",0,.2,0,6.2,.4,6.2,.1),m(a,0,l/2+.2,0,5.8,l,5.8,.28,.22);let x=c==null||c===7;if(x){let _=l+.2,R=_+2,v=3.35,M=(S,p,E)=>{let[k,I]=d(S,E);return[k,p,I]};i.quad(o,M(-v,_,v),M(v,_,v),M(v,R,0),M(-v,R,0)),i.quad(o,M(v,_,-v),M(-v,_,-v),M(-v,R,0),M(v,R,0)),i.tri(a,M(v-.45,_,v-.2),M(v-.45,_,-v+.2),M(v-.45,R-.12,0)),i.tri(a,M(-v+.45,_,-v+.2),M(-v+.45,_,v-.2),M(-v+.45,R-.12,0)),m("#fff",0,R,0,6.8,.22,.35,.08),m("#fff",0,_+.02,v-.05,6.8,.2,.2,0),m("#fff",0,_+.02,-v+.05,6.8,.2,.2,0),m("#b5654a",1.8,l+1.5,-1.3,.7,1.4,.7,.1)}else{m(o,0,l+.4,0,6.4,.45,6.4,.18),m("#fff",0,l+.8,0,4.6,.4,4.6,.15),m(o,-1,l+1.25,-1,1.5,.6,1.5,.15);let _=new Pt;for(let p=0;p<6;p++){let[E,k]=d(-2.25+p*.9,3.3);_.rbox(p%2?"#fff":o,E,2.45,k,.9,.14,1.3,0,.34,u,0)}let[R,v]=d(0,3.3);na([new Wt(_.geometry(),ea())],R,v,r%2?1.4:5.4,r%2?5.4:1.4,2.1,2.8);let[M,S]=d(0,3.08);e.add(c,M,l-.25,S,1.7,u)}m("#fff",0,1.15,2.9,1.5,2.1,.14,.06),m(o,0,1.08,2.97,1.2,1.9,.12,.1),m("#ffd84d",.35,1.05,3.06,.16,.16,.1,.04);let g=(_,R,v,M)=>{let S=M?.14:1.25,p=M?1.25:.14,E=M?Math.sign(_)*.04:0,k=M?0:Math.sign(v)*.04;m("#fff",_,R,v,S,1.2,p,0),m("#8fd4f5",_+E,R,v+k,M?.12:.98,.94,M?.98:.12,0),m("#fff",_+E*1.6,R,v+k*1.6,M?.1:.08,.94,M?.08:.1,0),m(o,_+E*2,R-.7,v+k*2,M?.3:1.4,.16,M?1.4:.3,0)};for(let _ of[-1.85,1.85])g(_,1.5,2.9,!1);if(l>3.6)for(let _ of[-1.6,1.6])x&&g(_,3.3,2.9,!1),g(_,3.3,-2.9,!1);for(let _ of[-1.4,1.4])g(2.9,1.7,_,!0),g(-2.9,1.7,_,!0);g(-1.4,1.6,-2.9,!1),g(1.4,1.6,-2.9,!1);for(let _ of[-2.45,2.45]){let[R,v]=d(_,3.3);i.box("#c9693f",R,.3,v,.55,.5,.55,.1),i.ball("#3fb65a",R,.72,v,.36,0),i.ball(_<0?"#ff6b9d":"#ffd21f",R,1,v,.16,0)}}function Fd(i,t,e,n,s=1){let r=new Pt;if(r.cyl("#9a6236",t,.9*s,e,.22*s,.3*s,1.8*s,7),n===1)r.cone("#2e9e57",t,2.3*s,e,1.3*s,1.7*s,8),r.cone("#3fbb66",t,3.15*s,e,1*s,1.5*s,8,.4),r.cone("#57cf74",t,3.9*s,e,.66*s,1.1*s,8);else{let a=n===2?["#ff8fb6","#ffa9c8","#ff77a4"]:["#46b64f","#62c95a","#36a548"];r.ball(a[0],t,2.4*s,e,1.15*s,1),r.ball(a[1],t+.5*s,3.05*s,e+.2*s,.75*s,0),r.ball(a[2],t-.6*s,2.75*s,e-.3*s,.68*s,0)}Xe(t,e,.7,.7,3.8*s,0,!1),na([new Wt(r.geometry(),ea())],t,e,2.5*s,2.5*s,0,4.4*s),i.add(t+.4,e+.4,3.6*s,3.6*s)}function fv(i,t){let e={};Xe(-13,-27.6,7,3,3.2),e.bus=Yn[Yn.length-1],Xe(13.2,-27.6,6.9,3,3.3),e.pemadam=Yn[Yn.length-1];let n=-26.5,s=26.5;return Xe(n+.2,s,5.2,3.2,3.4),e.ekskavator=Yn[Yn.length-1],i.cone("#c98d52",n+1.2,.7,s-3,1.5,1.4,9),Xe(n+1.2,s-3,2.2,2.2,1.3),e}function dv(i,t){let e=(n,s,r,a,o)=>{i.box(o,n,a/2,s,r,a,2.4,.12,0,.18),i.box("#fff",n,a+.015,s,r-.7,.03,1.7,0),Xe(n,s,r,2.4,a,0,!1),t.add(n+.3,s+.3,r+1.4,3.8)};e(3.6,-9.4,2.2,.45,"#35b4ff"),e(5.8,-9.4,2.2,.9,"#7ed957"),e(8.2,-9.4,2.6,1.35,"#ff7aa8"),e(-8,8,2.4,.45,"#ffb347"),[[-9.6,5.4,"#c99cf5"],[3,-6.4,"#ffd23f"]].forEach(([n,s,r])=>{i.cyl(r,n,.18,s,.9,1,.36,12),Xe(n,s,1.5,1.5,.36,0,!1)})}function pv(i,t){i.cyl("#e9eef7",-8,.35,-7.5,2.3,2.5,.7,16),i.cyl("#5ecbf5",-8,.72,-7.5,1.95,1.95,.06,16),i.torus("#fff",-8,.72,-7.5,2.15,.16,Math.PI/2,0,Math.PI*2,16),i.cyl("#e9eef7",-8,1.3,-7.5,.3,.45,1.2,8),i.cyl("#e9eef7",-8,1.95,-7.5,.95,.55,.3,12),i.ball("#9fe3ff",-8,2.4,-7.5,.42,1,1.4),Xe(-8,-7.5,4.4,4.4,.8,0,!1),t.add(-8,-7.5,6.4,6.4)}function mv(i){let{x:t,z:e,half:n}=ia,s=new Pt,r={"-3.5":new Pt,"3.5":new Pt},a=Bd();for(let l of[-3.5,3.5]){let c=r[l];c.box("#2f9bff",t+l,1.9,e,.8,3.8,n*2,.2,0,.2);for(let u=-2;u<=2;u+=2)c.box("#fff",t+l,2.2,e+u*1.2,.9,1.3,.6,.15);Xe(t+l,e,.8,n*2,3.8,0,!1);for(let u=0;u<4;u++)c.cyl(u%2?"#ff6b9d":"#ffd23f",t+l*.84,.6+u*.55,e,.32,.32,.5,9)}s.box("#fff",t,4.15,e,8,.7,n*2+.4,.28),s.box("#2f9bff",t,4.55,e,7,.25,n*2-.6,.1);for(let l=0;l<7;l++)s.ball(l%2?"#fff":"#cdeeff",t-2.8+l*.93,4.95,e+(l%3-1)*.7,.5+l%3*.16,0);for(let l=0;l<9;l++)s.box(l%2?"#35b4ff":"#bfe9ff",t-2.8+l*.7,3.45,e,.3,.7,.12,0);for(let l=-2;l<=2;l+=2)s.box("#fffbe0",t,3.77,e+l*1.1,5.6,.08,.7,0);a.add(4,t,5.2,e+n+.25,2,0),a.add(4,t,5.2,e-n-.25,2,Math.PI);let o=a.mesh(i);o.material.transparent=!0,na([new Wt(s.geometry(),ea()),o],t,e,8,n*2+.6,3.3,6.2);for(let l of[-3.5,3.5])na([new Wt(r[l].geometry(),ea())],t+l,e,1.3,n*2,0,3.4)}function gv(i,t,e){i.box("#8c7ae6",26.6,1.8,26.6,5.6,3.6,5.6,.3,0,.2),i.box("#5b48bd",26.6,3.8,26.6,6.2,.45,6.2,.18),i.box("#fff",26.6-2.85,1.45,26.6,.12,2.9,3.9,0);for(let r=0;r<6;r++)i.box("#c9d3e6",26.6-2.93,.35+r*.43,26.6,.06,.36,3.5,0);e.add(5,26.6-2.98,3.5,26.6,1.4,-Math.PI/2),Xe(26.6,26.6,5.8,5.8,4.1),t.add(26.6+.6,26.6+.6,9,9);for(let r=0;r<3;r++)i.torus("#2b3346",21.8,.24+r*.36,28.6,.5,.2,Math.PI/2);Xe(21.8,28.6,1.3,1.3,1.1,0,!1)}function xv(i,t,e){let{x:n,z:s}=ui;i.cyl("#c6cfe0",n,.1,s,5.6,5.9,.2,24),i.cyl("#8b96ad",n,.21,s,4.2,4.2,.04,24),i.cyl("#ffd23f",n,.235,s,3.1,3.1,.03,24),i.cyl("#6c7791",n,.255,s,2.5,2.5,.02,24);for(let l=0;l<8;l++){let c=l*Math.PI/4;i.ball(l%2?"#ff5a4f":"#fff6a8",n+Math.cos(c)*4.9,.3,s+Math.sin(c)*4.9,.22,0)}let r=n-3.6,a=s-3,o=new Pt;for(let l=0;l<6;l++){let c=l%2?"#fff":"#ff5a4f",u=.9+l*1.7;for(let[h,f]of[[-.6,-.6],[.6,-.6],[-.6,.6],[.6,.6]])o.box(c,r+h,u,a+f,.24,1.7,.24,0);o.box(c,r,u+.85,a,1.5,.16,1.5,0),o.rbox(c,r,u,a+.62,.1,2,.1,0,0,0,l%2?.65:-.65)}o.box("#ffd23f",r,11.3,a,1.9,.4,1.9,.12),o.ball("#ff5a4f",r,11.9,a,.38,1),o.rbox("#c6cfe0",r+1.6,6,a+1.3,3,.2,.5,0,0,-.7,0),Xe(r,a,1.8,1.8,11.5,0,!1),na([new Wt(o.geometry(),ea())],r+.4,a+.3,3,2.6,0,12.3);for(let l of[6.6])i.cyl("#8a5a32",l,1,s+4.5,.15,.15,2,6),e.add(6,l,2.6,s+4.5,1.8,0),Xe(l,s+4.5,.5,.5,3,0,!1);t.add(n+1,s+.5,8,8,.29)}function Gd(i,t){let e=ku(i,t),n;do n=e.next();while(!n.done);return n.value}function*ku(i,t){Yn=[],Nu=[],kl=[];let e=new Pt,n=cv(),s=Bd(),r=new ae;Ud(e,"#ffe3a1",33.8,3,-1.6,-.05,"#e9b869"),Ud(e,"#8ed65c",32.6,2.2,-.1,0,"#6cb845"),yield;for(let D=0;D<70;D++){let G=D*37.7%60-30,O=(D*23.3+D*D*1.7)%60-30,Z=1.4+D%4*.6;e.cyl(D%2?"#9ee06a":"#82cd52",G,.002+D%5*.001,O,Z,Z,.01,7)}let a=lv();Nl(e,"#dcd6cc",a,-4.4,4.4,.02),Nl(e,"#6d7890",a,-3,3,.035),Nl(e,"#fff",a,2.68,2.86,.045),Nl(e,"#fff",a,-2.86,-2.68,.045);for(let D=-9;D<=9;D+=3)for(let G of[-ds,ds])e.box("#ffe066",D,.048,G,1.4,.012,.22,0),e.box("#ffe066",G,.048,D,.22,.012,1.4,0);for(let D=0;D<4;D++)for(let G=1;G<6;G+=2){let O=(D+G/6)*Math.PI/2,Z=ds-Yi,J=[Z,-Z,-Z,Z][D],nt=[Z,Z,-Z,-Z][D];e.box("#ffe066",J+Math.cos(O)*Yi,.048,nt+Math.sin(O)*Yi,.22,.012,1.2,0,-O)}for(let D=-2;D<=2;D++)e.box("#fff",0,.05,17+D*1.12,3.4,.014,.55,0);e.box("#f3d9a4",0,.02,0,2.6,.016,28,0),e.box("#f3d9a4",0,.025,1,28,.016,2.6,0),e.cyl("#f3d9a4",0,.03,1,3.2,3.2,.016,20),e.box("#f3d9a4",0,.02,-21.3,3.2,.016,2,0),e.box("#b9c3d8",4.2,.04,6,4.2,.016,5.6,0);for(let D of[2.3,6.1])e.box("#fff",D,.052,6,.18,.012,5,0);s.add(5,8.2,2.3,3.5,1.5,-.3),e.cyl("#8a5a32",8.2,.8,3.45,.12,.12,1.6,6),Xe(8.2,3.45,.4,.4,2,0,!1);let o=[[-26,-16,1,"#ffd36b","#e8575f",4.4,null],[-26,-5,1,"#8fd3f4","#2f80ed",3.6,0],[-26,6,1,"#ffb3c6","#a45cf0",4.6,7],[-26,16.2,1,"#b8e986","#2e9e57",3.4,2],[26,-16,3,"#c9b3ff","#6c4fd1",3.6,1],[26,-5,3,"#ffcf9e","#e2673a",4.6,null],[26,6.5,3,"#9ee8d0","#12998a",3.5,3],[26,16.4,3,"#fff1a8","#f08c2b",4.4,null],[-15.5,27,2,"#ff9d8a","#c9405a",3.6,0],[-5,27,2,"#a9dcff","#4466cc",4.4,null],[5.5,27,2,"#ffe08a","#e8364f",3.5,1],[15.5,27,2,"#d5f0a0","#c46b2e",4.5,null]];yield;for(let D of o)hv(e,n,s,...D),yield;let l=uv();yield;let c=fv(e,n);dv(e,n),pv(e,n),mv(l),gv(e,n,s),xv(e,n,s),yield,[[-11.3,-12,0],[11.6,-3.4,1],[-11.5,11.5,2],[11.5,11.5,0],[-11.5,2,1],[11.5,-13,2]].forEach(([D,G,O])=>Fd(n,D,G,O)),[[-27.5,-27.5,0],[27.5,-27.5,0],[22.5,-27.5,1],[-22,-28,1],[-31,.5,1],[31,.5,2],[28.5,-22.5,1],[-28.5,-22,2],[-31,11.2,0],[0,31,2],[-10.3,31,1],[10.5,31,0]].forEach(([D,G,O])=>Fd(n,D,G,O,.95)),yield;for(let D=0;D<90;D++){let G=D*2.39996,O=4.5+D*7.31%9,Z=Math.cos(G)*O,J=Math.sin(G)*O;Math.abs(Z)<2.2||Math.abs(J-1)<2.2||Z>1.6&&Z<7&&J>2.5&&J<10||Z>2&&Z<11&&J<-7.5||Z<-5&&J<-4||(e.cyl("#3fa34d",Z,.2,J,.03,.03,.4,4),e.ball(["#ff6b9d","#fff","#ffd21f","#c99cf5","#ff8c4b"][D%5],Z,.45,J,.17,0,.7))}for(let[D,G]of[[-3,12.6],[3,12.6],[-12.5,-3],[12.6,3.8],[-3,-13],[3.2,-13]])e.ball("#43b04f",D,.25,G,.65,0,.8),e.ball("#5cc75c",D+.55,.18,G+.15,.45,0,.8);let u=new Pt,h;for(let[D,G]of[[-12.6,-12.6],[12.6,12.6],[-12.6,12.6],[12.6,-7],[21.6,-13.4],[-21.6,8.6],[-21.6,-13.4],[21.6,9.1],[-8.2,21.6],[8.7,21.6]]){let O=D===-8.2?u:e;O.cyl("#5a6580",D,1.5,G,.1,.14,3,6),O.box("#ffcf3f",D,3.1,G,.55,.2,.55,.08),O.ball("#fff6c0",D,3.35,G,.3,0),Xe(D,G,.35,.35,3.4,0,!1),O===u&&(h=Yn[Yn.length-1]),n.add(D+.2,G+.2,1.2,1.2)}yield;for(let D=-30;D<=30;D+=2.5)for(let[G,O,Z]of[[D,-Js,0],[D,Js,0],[-Js,D,1],[Js,D,1]])e.box("#fff",G,.38,O,.26,.76,.26,0),e.box("#fff",G+(Z?0:1.25),.5,O+(Z?1.25:0),Z?.1:2.5,.14,Z?2.5:.1,0);for(let D of[-1,1])for(let G of[-1,1])e.box("#fff",D*31.9,.38,G*31.9,.3,.76,.3,0);for(let[D,G,O]of[[-52,-34,1],[50,-46,1.4],[56,26,.9]])e.cyl("#ffe3a1",D,-.6,G,6*O,7*O,1.2,10),e.cone("#5cc75c",D,2*O,G,3.4*O,4.4*O,8),e.cone("#46b64f",D+3*O,1.3*O,G+O,2*O,2.8*O,7);for(let[D,G,O]of[[-20,-46,"#e8364f"],[44,2,"#2f80ed"],[-46,18,"#ff8c2b"]])e.box(O,D,-.3,G,4,1,1.7,.45),e.box("#fff",D,.5,G,1.6,.7,1.2,.2),e.cyl("#8a5a32",D+.6,1.6,G,.08,.08,2.4,5),e.tri("#fff",[D+.65,2.8,G],[D+.65,1.1,G],[D+2,1.2,G]),e.tri("#fff",[D+.65,1.1,G],[D+.65,2.8,G],[D+2,1.2,G]);yield;let f=new Wt(e.geometry(),t);yield;let d=new Wt(u.geometry(),t);r.add(d),r.add(f,n.mesh(i),s.mesh(l));for(let D of kl)r.add(...D.parts);yield;let m=new Wt(new Vn(600,600),new rn({color:"#38bdea"}));m.rotation.x=-Math.PI/2,m.position.y=-.9,r.add(m);let y=new Pt;y.box("#fff",0,0,0,2.2,.08,.35,0);let x=new We(y.geometry(),new pe({color:"#e8fbff"}),70),g=new ue,_=[];for(let D=0;D<70;D++){let G=D%4,O=D*17.3%72-36,Z=34.6+D%3*(D%7)*1.4;_.push(G<2?[O,G?Z:-Z,0]:[G===2?Z:-Z,O,Math.PI/2])}r.add(x),x.frustumCulled=!1;let R=new Pt;R.box("#fff",0,0,0,5,1.8,3,.8),R.box("#fff",1.2,1.1,0,2.6,1.8,2.4,.8),R.box("#f4fbff",-2.4,-.1,.4,2.4,1.4,2.2,.6);let v=new We(R.geometry(),new rn({vertexColors:!0,emissive:"#6d8496",fog:!1}),11),M=[];for(let D=0;D<11;D++)M.push([D*41%130-65,20+D*5%11,-62+D*29%124,.8+D%3*.35]);r.add(v),v.frustumCulled=!1;let S=0,p=D=>{S+=D;for(let G=0;G<11;G++){let O=M[G];O[0]+=D*(.5+G%3*.2),O[0]>75&&(O[0]=-75),g.position.set(O[0],O[1],O[2]),g.scale.setScalar(O[3]),g.rotation.set(0,0,0),g.updateMatrix(),v.setMatrixAt(G,g.matrix)}v.instanceMatrix.needsUpdate=!0;for(let G=0;G<70;G++){let O=_[G],Z=.35+.65*Math.abs(Math.sin(S*.8+G*1.7));g.position.set(O[0],-.86,O[1]),g.rotation.set(0,O[2],0),g.scale.set(Z,1,Z),g.updateMatrix(),x.setMatrixAt(G,g.matrix)}x.instanceMatrix.needsUpdate=!0};p(0);let E=new Ai(260,20,12),k=E.attributes.position,I=[],z=new Et("#3f9fef"),V=new Et("#cdefff"),F=new Et;for(let D=0;D<k.count;D++)F.copy(V).lerp(z,Math.min(1,Math.max(0,k.getY(D)/150))),I.push(F.r,F.g,F.b);E.setAttribute("color",new Ht(I,3));let q=new Wt(E,new pe({vertexColors:!0,side:ke,fog:!1,transparent:!0,depthWrite:!1}));return q.renderOrder=-1,q.frustumCulled=!1,Xe(ui.x,ui.z,3.4,3.4,9),{group:r,sky:q,tick:p,solids:Yn,eaves:Nu,faders:kl,parkir:c,tiang:D=>{d.visible=D,h.mati=!D}}}var sa=(i,t,e)=>new Wt(i.geometry(e),t);function Vd(i){let t=new ae,e=new ae,n=new Pt;n.box("#f4f7ff",0,.83,0,.74,.66,.5,.2),n.box("#ff8c1f",0,.58,0,.77,.14,.53,.05),n.box("#35b4ff",0,.9,.25,.34,.24,.08,.03),n.box("#ff5a4f",-.08,.91,.3,.08,.08,.04,0),n.box("#ffd21f",.08,.91,.3,.08,.08,.04,0),n.box("#8c7ae6",0,.9,-.35,.58,.62,.28,.12),n.box("#ffd21f",0,1.02,-.51,.3,.14,.05,.02);for(let h of[-1,1])n.cyl("#c9d3e6",h*.17,.56,-.36,.09,.11,.16,8);n.box("#ff8c1f",0,1.56,-.01,.92,.84,.84,.34),n.box("#fff",0,1.53,.385,.7,.58,.09,.2),n.box("#ffd9b3",0,1.51,.43,.58,.47,.07,.14),n.box("#7a4a2a",0,1.71,.45,.54,.1,.07,.03);for(let h of[-1,1])n.ball("#2b2238",h*.13,1.55,.47,.058,1,1.25),n.ball("#fff",h*.13+.02,1.58,.52,.019,0),n.ball("#ff9b9b",h*.21,1.43,.462,.045,0,.6),n.cyl("#ffd21f",h*.49,1.55,0,.15,.15,.1,10,0,0,Math.PI/2);n.torus("#b4533c",0,1.45,.47,.075,.018,Math.PI,0,Math.PI,6),n.cyl("#c9d3e6",.2,2.04,-.05,.025,.025,.18,5),n.ball("#ff5a4f",.2,2.16,-.05,.08,0),e.add(sa(n,i));let s=h=>{let f=new Pt;return h(f),sa(f,i)},r=()=>s(h=>{h.box("#f4f7ff",0,-.22,0,.22,.5,.24,.1),h.box("#ff8c1f",0,-.5,0,.25,.2,.27,.09)}),a=()=>s(h=>{h.box("#f4f7ff",0,-.19,0,.29,.4,.3,.09),h.box("#4a63c8",0,-.42,.05,.32,.2,.44,.09)}),o=r(),l=r(),c=a(),u=a();return o.position.set(-.48,1.08,0),l.position.set(.48,1.08,0),c.position.set(-.2,.52,0),u.position.set(.2,.52,0),e.add(o,l),t.add(e,c,u),{g:t,body:e,aL:o,aR:l,lL:c,lR:u}}function Hd(i){let t=new ae,e=new ae,n=new Pt;n.box("#e8303f",0,.72,0,1.9,.62,3.2,.28),n.box("#ff4b55",0,1.06,1.02,1.7,.26,1.05,.12),n.box("#ff4b55",0,1.08,-1.2,1.7,.3,.72,.12);for(let l of[-1,1])n.box("#e8303f",l*.84,1.12,-.2,.22,.36,1.45,.09),n.box("#fff",l*.965,.76,0,.03,.13,2.6,0),n.box("#fff6b0",l*.58,.84,1.58,.42,.3,.12,.06),n.box("#ffb400",l*.62,.86,-1.59,.36,.24,.1,.04);n.box("#4a2a35",0,1.05,-.2,1.45,.04,1.4,0),n.box("#ffd21f",0,1.3,-.82,1.2,.55,.24,.1),n.rbox("#bfe9ff",0,1.48,.5,1.5,.5,.08,.03,-.28,0,0),n.box("#fff",0,1.74,.43,1.62,.1,.12,.03),n.box("#fff",0,1.205,1.02,.28,.02,.95,0),n.box("#c9d3e6",0,.52,1.66,1.7,.22,.18,.07),n.box("#c9d3e6",0,.52,-1.66,1.7,.22,.18,.07),n.torus("#39415a",-.3,1.33,.12,.22,.05,-.5,0),e.add(sa(n,i)),t.add(e);let s=new Pt;s.cyl("#2b3346",0,0,0,.46,.46,.36,14,0,0,Math.PI/2),s.cyl("#eef2fa",0,0,0,.23,.23,.4,10,0,0,Math.PI/2),s.box("#8b96ad",0,0,0,.43,.36,.09,0),s.box("#8b96ad",0,0,0,.43,.09,.36,0);let r=new We(s.geometry(),i,4);r.instanceMatrix.setUsage(An),r.frustumCulled=!1,t.add(r);let a=new ue;a.rotation.order="YXZ";let o=(l,c)=>{for(let u=0;u<4;u++)a.position.set(u%2?.99:-.99,.46,u<2?1.05:-1.05),a.rotation.set(l,u<2?c:0,0),a.updateMatrix(),r.setMatrixAt(u,a.matrix);r.instanceMatrix.needsUpdate=!0};return o(0,0),{g:t,body:e,setWheels:o}}function Wd(i){let t=new ae,e=new Pt;e.cyl("#f4f7ff",0,3.6,0,1.35,1.55,4.6,16),e.cyl("#f4f7ff",0,6.55,0,.95,1.35,1.3,16),e.cone("#ff4b55",0,8.1,0,.96,1.9,16),e.ball("#ffd21f",0,9.1,0,.18,1),e.cyl("#ff4b55",0,1.55,0,1.57,1.57,.5,16),e.cyl("#35b4ff",0,5.85,0,1.36,1.38,.3,16),e.cyl("#6c7791",0,1.05,0,1,1.25,.6,12),e.torus("#ff4b55",0,4.5,1.43,.62,.15,0,0,Math.PI*2,16),e.cyl("#8fd8ff",0,4.5,1.36,.6,.6,.18,16,Math.PI/2),e.ball("#fff",-.2,4.7,1.47,.12,0),e.box("#35b4ff",0,2.45,1.47,.95,1.25,.18,.2),e.ball("#ffd21f",.25,2.45,1.6,.08,0);for(let o=0;o<4;o++){let l=o*Math.PI/2+Math.PI/4,c=Math.sin(l),u=Math.cos(l);e.box("#ff4b55",c*1.8,1.55,u*1.8,.26,2.2,1.1,.1,l),e.box("#ff4b55",c*2.2,.75,u*2.2,.34,1.4,.7,.12,l)}t.add(sa(e,i));let n=new Pt;n.cone("#ff8c1f",0,-1.15,0,1.05,3.2,10),n.cone("#ffe34d",0,-.6,.02,.72,2.1,10);let s=sa(n,new pe({vertexColors:!0,fog:!1}),!0);s.geometry.scale(1,-1,1),s.geometry.translate(0,-1.2,0);let r=s.geometry.attributes.position,a=s.geometry.attributes.color;for(let o=0;o<r.count;o+=3)for(let l of[r,a])for(let c=0;c<3;c++){let u=l.array[(o+1)*3+c];l.array[(o+1)*3+c]=l.array[(o+2)*3+c],l.array[(o+2)*3+c]=u}return s.position.y=.9,s.visible=!1,t.add(s),{g:t,flame:s}}function Xd(i,t){let e=new Vn(1,1);e.rotateX(-Math.PI/2);let n=new We(e,new pe({map:i,transparent:!0,depthWrite:!1,opacity:.38}),t),s=new ue;return n.instanceMatrix.setUsage(An),n.frustumCulled=!1,n.renderOrder=2,{mesh:n,set(r,a,o,l,c,u=c,h=0){s.position.set(a,o,l),s.rotation.y=h,s.scale.set(c,1,u),s.updateMatrix(),n.setMatrixAt(r,s.matrix),n.instanceMatrix.needsUpdate=!0}}}function qd(i){let t=new We(Dl(),new pe({vertexColors:!0}),i);return t.instanceMatrix.setUsage(An),t.frustumCulled=!1,t}function Yd(i=170){let t=i,e=new We(new Gn(1,0),new rn({emissive:"#777"}),i),n=new ue,s=new Et("#fff");e.instanceMatrix.setUsage(An),e.frustumCulled=!1;let r=[];n.scale.setScalar(0),n.updateMatrix();for(let c=0;c<i;c++)r.push({life:0,max:1,x:0,y:0,z:0,vx:0,vy:0,vz:0,s:1,grav:0}),e.setMatrixAt(c,n.matrix),e.setColorAt(c,s);let a=0,o=new Map,l=c=>{let u=o.get(c);return u||(u=new Et(c),o.set(c,u)),u};return{mesh:e,emit(c,u,h,f,d,m,y,x,g,_=0){let R=a;a=(a+1)%t;let v=r[R];v.x=u,v.y=h,v.z=f,v.vx=d,v.vy=m,v.vz=y,v.s=x,v.life=v.max=g,v.grav=_,e.setColorAt(R,l(c)),e.instanceColor.needsUpdate=!0},step(c){for(let u=0;u<i;u++){let h=r[u];if(h.life<=0)continue;h.life-=c,h.vy-=h.grav*c,h.x+=h.vx*c,h.y+=h.vy*c,h.z+=h.vz*c;let f=Math.max(0,h.life/h.max);n.position.set(h.x,h.y,h.z),n.scale.setScalar(h.s*Math.min(1,f*2)),n.updateMatrix(),e.setMatrixAt(u,n.matrix),e.instanceMatrix.needsUpdate=!0}},batas(c){t=Math.min(i,c),a%=t,e.count=t},clear(){n.scale.setScalar(0),n.updateMatrix();for(let c=0;c<i;c++)r[c].life=0,e.setMatrixAt(c,n.matrix);e.instanceMatrix.needsUpdate=!0}}}function jd(){let i=new Wt(new Hn(.55,.11,6,20),new pe({color:"#ff8c1f",fog:!1,depthTest:!1,transparent:!0,opacity:.85}));return i.renderOrder=6,i.visible=!1,i}function Zd(){let i=new Pt,t=(a,o)=>{i.quad(o,[0,0,a+.55],[0,0,a+.1],[-.7,0,a-.45],[-.7,0,a]),i.quad(o,[0,0,a+.1],[0,0,a+.55],[.7,0,a],[.7,0,a-.45])};t(-.3,"#ffffff"),t(.45,"#ffd21f");let e=new Pt;e.box("#ffd21f",0,.65,0,.55,.9,.35,.08),e.cone("#ffd21f",0,-.15,0,.7,.8,4,Math.PI/4);let n=new Wt(e.geometry(!0),new pe({vertexColors:!0,fog:!1})),s=n.geometry.attributes.position;for(let a=0;a<s.count;a++)s.getY(a)<.26&&s.setY(a,-.3-s.getY(a));n.material.side=2;let r=new Wt(i.geometry(),new pe({vertexColors:!0,side:2,transparent:!0,opacity:.92,depthWrite:!1}));return r.renderOrder=3,{ground:r,down:n}}var b={renderer:null,lost:!1,built:!1,running:!1,paused:!1,hooks:null,el:null,ui:{},scene:null,camera:null,kid:null,rocket:null,blobs:null,parts:null,arrows:null,ghost:null,space:null,lambert:null,lembut:null,zona:null,reduced:!1},T={},P={x:0,y:0,z:0,vx:0,vy:0,vz:0,yaw:0,grounded:!0},Qe={x:0,z:0,heading:0,speed:0,spin:0,roll:0,pitch:0,steer:0},at={lihat:null,ox:0,oz:0,gx:0,gz:0,rate:0,yaw:Math.PI,pitch:.42,dist:9,tx:0,ty:1.3,tz:12},Bt={x:0,y:0,jx:0,jy:0,keys:new Set,joyId:null,ax:0,ay:0,ox:0,oy:0};function Jd(){Object.assign(T,{t:0,got:0,stars:[],drove:!1,launched:!1,goal:"",ingat:{},coyote:0,jumpBuf:0,idle:0,play:0,nextBreak:600,walk:0,wave:2.2,step:0,sayT:0,sayPri:0,queue:null,hello:null,hint:"",hintSay:"",drivenFrom:0,moved:!1,tapped:!1,demo:0,tapUntil:0,emit:0,bumpAt:0,honkAt:0,nearCarTold:!1,nearPadTold:""}),ra()}function ra(){let i=b.zona,t=i.mulai;Object.assign(T,{mode:"walk",kend:null,dalamMisi:!1,action:"jump",actLock:0,squash:0,safeX:i.fisika.aman.x,safeZ:i.fisika.aman.z,saw:i.sapaan.map(()=>!1),splashT:0,left:null,rk:null,cut:!1,dekat:null}),Object.assign(P,{x:t.x,y:0,z:t.z,vx:0,vy:0,vz:0,yaw:t.yaw,grounded:!0});for(let e of i.kendaraan)ps(e);Object.assign(at,{rate:0,yaw:Math.PI,pitch:.42,dist:9,tx:P.x,ty:1.3,tz:P.z})}function ps(i){Object.assign(i.st,{x:i.rumah.x,z:i.rumah.z,heading:i.rumah.h,speed:0,spin:0,roll:0,pitch:0,steer:0}),i.kotak&&(i.kotak.mati=!1)}var aa={mobil:{laju:11,belok:[5,3],gas:2,rem:3,r:1.3,poros:[0],roda:.46,miring:.0045,angguk:.006,kamJarak:11.5,kamTunduk:.44,jalur:0,duduk:[-.25,.5,0],keluar:2.3,bayang:[2.8,4.2]},bus:{laju:9,belok:[4,2.2],gas:1.6,rem:3,r:1.4,poros:[-2,0,2],roda:.62,miring:.002,angguk:.003,kamJarak:14,kamTunduk:.5,jalur:1.45,duduk:[2.1,.98,.5],keluar:2.6,bayang:[3.6,8]},pemadam:{laju:10,belok:[4,2.4],gas:1.8,rem:3,r:1.4,poros:[-2,0,2],roda:.62,miring:.0025,angguk:.004,kamJarak:14,kamTunduk:.5,jalur:1.45,duduk:[2.3,1.7,0],keluar:2.6,bayang:[3.6,8]},ekskavator:{laju:6,belok:[4,2],gas:2,rem:4,r:1.5,poros:[-.6,.6],roda:.5,miring:0,angguk:.002,kamJarak:13,kamTunduk:.5,jalur:1.45,duduk:[-.9,1.5,.45],keluar:2.8,bayang:[4,5.4]},rover:{laju:8,belok:[4.5,2.8],gas:1.4,rem:2.2,r:1.3,poros:[0],roda:.46,miring:.004,angguk:.008,kamJarak:11,kamTunduk:.34,jalur:0,duduk:[-.25,.5,0],keluar:2.3,bayang:[2.8,3.8],senyap:!0,kata:["Ayo jalan pakai mobil Bulan! Tunjuk arahnya.","\u{1F6DE} Mobil Bulan!"]}},Fl=()=>({x:0,z:0,heading:0,speed:0,spin:0,roll:0,pitch:0,steer:0});var an=Math.PI,jn=an*2,jt=(i,t,e)=>i<t?t:i>e?e:i,qe=i=>Math.atan2(Math.sin(i),Math.cos(i)),Pe=(i,t)=>1-Math.exp(-i*t),ms=i=>(i=jt(i,0,1),i*i*(3-2*i)),Zn=["Satu","Dua","Tiga","Empat","Lima","Enam","Tujuh","Delapan","Sembilan","Sepuluh"];function $d(i,t=.55){let e=document.createElement("canvas");e.width=e.height=64;let n=e.getContext("2d"),s=n.createRadialGradient(32,32,32*t,32,32,32);return s.addColorStop(0,"rgba(10,30,50,1)"),s.addColorStop(1,"rgba(10,30,50,0)"),n.fillStyle=s,n.fillRect(0,0,64,64),new i(e)}function Kd(i,t,e,n){let s=new Pt;s.cyl("#2b3346",0,0,0,t,t,.46,14,0,0,Math.PI/2),s.cyl("#eef2fa",0,0,0,t*.46,t*.46,.5,10,0,0,Math.PI/2),s.box("#8b96ad",0,0,0,.53,t*.7,.1,0),s.box("#8b96ad",0,0,0,.53,.1,t*.7,0);let r=new We(s.geometry(),i,4),a=new ue;r.instanceMatrix.setUsage(An),a.rotation.order="YXZ";let o=null,l=null,c=(u,h)=>{if(!(u===o&&h===l)){o=u,l=h;for(let f=0;f<4;f++)a.position.set(f%2?e:-e,t,f<2?n:-n),a.rotation.set(u,f<2?h:0,0),a.updateMatrix(),r.setMatrixAt(f,a.matrix);r.instanceMatrix.needsUpdate=!0}};return c(0,0),r.computeBoundingSphere(),{m:r,setWheels:c}}function Uu(i,t,e){let n=new ae,s=new ae;return s.add(new Wt(t.geometry(),i)),n.add(s),e&&n.add(e.m),{g:n,body:s,setWheels:e?e.setWheels:()=>{}}}var Fu=[[-.6,.65],[.6,.65],[-.6,-.65],[.6,-.65],[0,-1.95]],Ou=1.42;function Qd(i){let t=new Pt,e="#ffc928",n="#e8364f",s="#fff";t.box(e,0,.98,0,2.7,.88,6.8,.34,0,.18),t.box(n,0,.98,0,2.76,.2,6.84,0),t.box("#8a6a55",0,Ou,-.1,2.3,.06,6.1,0);for(let r of[-1,1]){t.box(e,r*1.24,1.66,-.3,.22,.5,6.1,.08),t.box(s,r*1.24,2.28,-.3,.12,.12,6,.04);for(let a=-3.2;a<=2.5;a+=1.42)t.box(s,r*1.24,2.07,a,.12,.4,.12,0);t.ball("#fff6c0",r*.85,1.05,3.4,.26,1),t.box("#ffb400",r*.9,1.05,-3.41,.42,.3,.1,.04)}t.box(e,0,1.75,-3.22,2.7,.66,.34,.14),t.box(s,0,2.14,-3.22,2.4,.14,.2,.06),t.box(e,0,1.72,2.98,2.7,.62,.84,.28),t.box("#9fdcff",0,2.3,2.8,2.2,.56,.1,.04),t.box(s,0,2.62,2.8,2.45,.12,.18,.05);for(let r of[-1,1])t.box(s,r*1.17,2.3,2.8,.13,.6,.16,.04);t.torus("#7a3d20",0,1.18,3.42,.46,.07,0,0,Math.PI,8),t.box("#c9d3e6",0,.6,3.42,2.3,.24,.2,.08),t.box("#c9d3e6",0,.6,-3.42,2.3,.24,.2,.08);for(let[r,a]of Fu)t.box("#35b4ff",r,1.55,a,.84,.2,.7,.07),t.box("#2f80ed",r,1.9,a-.42,.84,.66,.16,.07);return t.box("#4a2a35",-.5,1.55,1.95,.8,.2,.6,.06),t.torus("#39415a",-.5,2.02,2.48,.22,.05,-.5,0),Uu(i,t,Kd(i,.62,1.3,2.25))}var Tn=(i,t,e,n,s,r,a,o,l,c)=>i.box(t,-s,n,e,o,a,r,l,0,c);function tp(i){let t=new Pt,e="#e5333f";Tn(t,e,-.8,1.55,0,4.6,1.7,2.6,.25,.18),Tn(t,e,2.45,1.8,0,1.8,2.3,2.6,.4,.15),Tn(t,"#9fdcff",3.3,2.35,0,.2,.8,2.1,.06),Tn(t,"#9fdcff",2.45,2.35,0,1.2,.8,2.68,.08),Tn(t,"#fff",-.8,1.2,0,4.7,.24,2.68,0),Tn(t,"#35b4ff",2.4,3.12,0,.6,.3,1.4,.1);for(let n of[-.55,.55])Tn(t,"#dfe6f2",-.9,2.95,n,4.8,.14,.14,0);for(let n=0;n<9;n++)Tn(t,"#dfe6f2",-3+n*.52,2.95,0,.12,.1,1.1,0);for(let n of[-1,1])t.ball("#fff6c0",n*.8,1.25,3.4,.2,0);return Uu(i,t,Kd(i,.62,1.2,2.2))}function ep(i){let t=new Pt;for(let s of[-1.1,1.1]){Tn(t,"#39415a",0,.5,s,4,.9,.75,.4);for(let r of[-1.3,0,1.3])t.cyl("#aab4c8",-s,.5,r,.25,.25,.82,8,0,0,Math.PI/2)}Tn(t,"#ffb400",-.4,1.35,0,3.1,.85,2.2,.25,.15),Tn(t,"#ffb400",-.9,2.45,.45,1.6,1.4,1.2,.2),Tn(t,"#9fdcff",-.85,2.6,.45,1.68,.75,1,.08);let e=Uu(i,t,null),n=new Pt;return n.rbox("#ffc928",0,.95,.85,.45,2.9,.45,.12,.75,0,0),n.rbox("#ffc928",0,.85,2.25,.38,2.4,.38,.1,-.45,0,0),n.box("#7a8399",0,-.4,2.85,1.1,.7,1.2,.25),e.lengan=new Wt(n.geometry(),i),e.lengan.position.set(.55,1.6,.6),e.body.add(e.lengan),e}var Jn=[{x:10,z:-18.45,tx:10,tz:-20.6,dx:1.15,dz:0,h:0,atap:"#ff7aa8"},{x:18.45,z:-6,tx:20.7,tz:-6,dx:0,dz:1.15,h:-Math.PI/2,atap:"#35b4ff"},{x:3,z:18.45,tx:3,tz:20.7,dx:1.15,dz:0,h:Math.PI,atap:"#7ed957"}];function _v(i){let t=new Pt,[e,n,s]=[["#ff9f43","#fff1dc","#ff6b6b"],["#f4f4ff","#ffffff","#ff9ec4"],["#a9683c","#e8c39a","#7a4524"]][i];t.box(e,0,.34,0,.66,.6,.5,.2),t.box(n,0,.3,.24,.36,.34,.06,.1),t.box(e,0,.94,0,.8,.66,.62,.26),t.box(n,0,.82,.3,.44,.28,.1,.1);for(let r of[-1,1])t.ball("#2b2238",r*.18,1.02,.32,.075,1),t.ball("#fff",r*.18+.025,1.05,.39,.025,0),t.box(e,r*.42,.46,.04,.18,.34,.22,.08),t.box(e,r*.2,.06,.08,.24,.14,.36,.06),i===0?(t.cone(e,r*.26,1.38,0,.17,.34,4),t.cone(s,r*.26,1.34,.07,.09,.2,4)):i===1?(t.box(e,r*.2,1.55,-.02,.2,.68,.16,.08),t.box(s,r*.2,1.55,.08,.09,.48,.03,0)):(t.ball(e,r*.31,1.3,0,.18,1),t.ball(s,r*.31,1.3,.12,.09,0));return t.ball(i===2?"#4a2a1a":"#e8607a",0,.88,.37,.07,0),t.geometry()}function yv(i,t){let e=Math.sin(t.h),n=Math.cos(t.h),s=t.tx-e*.9,r=t.tz-n*.9,a=(o,l,c,u,h,f,d,m=.05)=>i.box(o,s+l*n+u*e,c,r-l*e+u*n,h,f,d,m,t.h);for(let o of[-1.9,1.9])a("#5a6580",o,1.3,-.1,.14,2.6,.14,0);a(t.atap,0,2.7,.15,4.4,.24,1.3,.1),a("#fff",0,2.54,.78,4.4,.14,.08,0),a("#d9a15b",0,.55,-.05,2.8,.14,.5);for(let o of[-1.2,1.2])a("#8a5a32",o,.28,-.05,.12,.5,.4,0);a("#5a6580",2.55,1,.5,.1,2,.1,0),a("#2457c5",2.55,2.2,.5,.7,.7,.12,.14),a("#ffc928",2.55,2.2,.58,.46,.26,.06,.04),i.box(t.atap,t.x,.052,t.z,t.dx?3.6:1.6,.012,t.dx?1.6:3.6,0)}var zu=(i,t,e)=>i+(t-i)*e;function np(i,t,e){let n=t.waktu(),s=t.kendaraan("bus").st,r=Math.sin(s.heading),a=Math.cos(s.heading);e.ulang-=i;for(let o=0;o<e.list.length;o++){let l=e.list[o],c=Jn[l.halte],u=l.x,h=0,f=l.z,d=c.h,m=0;if(l.st==="tunggu")h=Math.abs(Math.sin(n*3+o*1.7))*.14;else if(l.st==="lambai")h=Math.abs(Math.sin(n*5+o))*.3,m=Math.sin(n*8+o*2)*.22;else{let[y,x]=Fu[l.kursi],g=s.x+y*a+x*r,_=s.z-y*r+x*a,R=Ou+.2;if(l.st==="duduk"){let v=e.ulang>0&&Math.floor((2.4-e.ulang)/.48)===l.urut;u=g,f=_,h=R+(v?.5:Math.abs(Math.sin(n*2.4+o))*.04),d=s.heading}else{l.k=Math.min(1,l.k+i/.8);let v=l.st==="naik",M=v?l.k:1-l.k;u=zu(l.x,g,M),f=zu(l.z,_,M),h=zu(0,R,M)+Math.sin(M*Math.PI)*1.5,d=v?s.heading:c.h,l.k>=1&&(l.st=v?"duduk":"lambai")}}e.kolam[l.jenis].taruh(l.i,u,h,f,d,1.05,0,m)}}function ip(i,t,e){let n=Jn[t];for(let s=0;s<e;s++){let r=(i.list.length+i.geser)%3,a=s-(e-1)/2;i.list.push({jenis:r,i:i.kolam[r].ambil(),halte:t,x:n.tx+n.dx*a-Math.sin(n.h)*(s%2)*.8,z:n.tz+n.dz*a-Math.cos(n.h)*(s%2)*.8,st:"tunggu",k:0,kursi:i.list.length,urut:i.list.length})}}var sp=(i,t,e)=>n=>{let s=t.list[e+n];s.st="naik",s.k=0,i.nada(420,.25,"sine",.12,900)},rp={id:"bus",bintang:"kota_1",stiker:0,ikon:"bus",kendaraan:"bus",penanda:{x:-13,z:-23.2,bentuk(i){i.box("#ffc928",0,.05,0,1.7,.78,.7,.14),i.box("#e8364f",0,-.12,0,1.74,.1,.74,0);for(let t of[-.55,0,.55])i.box("#bfe9ff",t,.2,0,.4,.3,.76,.05);for(let t of[-.52,.52])i.cyl("#2b3346",t,-.36,0,.2,.2,.8,10,Math.PI/2)}},mulai:{x:-8,z:-18.45,h:Math.PI/2},ajakan:{say:"Mau jadi sopir bus? Tekan tombol besar!",text:"Main bus!"},selesai:{say:"Hebat! Semua penumpang sampai dengan selamat. Kamu sopir yang baik!",text:"\u{1F389} Sopir hebat!"},pasang(i,t){for(let e of Jn)yv(i,e);return{kolam:[0,1,2].map(e=>t.kolam(_v(e),t.lambert,5)),list:[],geser:0,ulang:0}},siapkan(i,t,e){let n=1+i(3),s=1+i(Math.min(2,5-n)),r=n+s;e.list.length=0,e.geser=i(3),e.ulang=0;let a=(o,l)=>({ronde:o,jenis:"pilih",opsi:t.angkaDekat(l,3),benar:l,say:"Ada berapa penumpang di bus?",text:"Ada berapa?",bantu:["Coba hitung lagi, ya. Lihat hewan yang melompat.","Kita hitung pelan-pelan. Titik di balon sama banyaknya.",`Yang ini, ${Zn[l-1].toLowerCase()}!`],saatSalah:()=>{e.ulang=2.4},puji:{say:`Betul! Ada ${Zn[l-1].toLowerCase()} penumpang.`,text:`\u{1F44D} ${l}!`},sesudah:2.4});return[{ronde:1,jenis:"pergi",x:Jn[0].x,z:Jn[0].z,say:"Ayo jemput penumpang di halte! Ikuti panah.",text:"\u{1F68C} Ke halte!",saatMulai:()=>ip(e,0,n)},{ronde:1,jenis:"hitung",n,say:"Penumpang naik. Ayo kita hitung!",text:"Ayo hitung!",awal:2.2,tiap:sp(t,e,0)},a(1,n),{ronde:2,jenis:"pergi",x:Jn[1].x,z:Jn[1].z,say:"Masih ada teman di halte berikutnya. Ayo ke sana!",text:"\u{1F68C} Halte lagi!",saatMulai:()=>ip(e,1,s)},{ronde:2,jenis:"hitung",n:s,dari:n,say:"Naik lagi. Lanjut hitung!",text:"Lanjut hitung!",awal:2,tiap:sp(t,e,n)},a(2,r),{ronde:3,jenis:"pergi",x:Jn[2].x,z:Jn[2].z,say:"Sekarang antar semuanya ke halte terakhir.",text:"\u{1F68C} Antar pulang!"},{ronde:3,jenis:"hitung",n:r,say:"Sudah sampai! Semua turun. Hitung lagi, yuk!",text:"Turun satu-satu!",awal:2.4,jeda:1,tiap:o=>{let l=e.list[r-1-o];l.halte=2,l.x=Jn[2].tx+(o-(r-1)/2)*1.15,l.z=Jn[2].tz,l.st="turun",l.k=0,t.nada(900,.25,"sine",.12,420)}},{ronde:3,jenis:"tunggu",t:2.6,say:"Dadah! Mereka melambai. Terima kasih, Pak Sopir!",text:"\u{1F44B} Dadah!"}]},langkah:np,pesta:(i,t,e,n)=>np(i,e,n),bereskan(i,t){for(let e of t.kolam)e.kosong();t.list.length=0}};function vv(i,t){let e=bs(t.x,t.z),n=bs(i.x,i.z)-e;n>Dn/2?n-=Dn:n<-Dn/2&&(n+=Dn),Math.abs(n)<=10?(i.tunjuk.x=i.x,i.tunjuk.z=i.z):ur(e+Math.sign(n)*10,i.tunjuk)}var Mv=[-21,-16].map(i=>({sx:9,sz:-18.45,api:[[21.6,i]]})),bv=[21,16].map(i=>({sx:-9,sz:18.45,api:[[-21.6,i]]})),Sv={sx:-18.45,sz:-9,api:[[-21.4,-21.6],[-15.6,-21.6]]},ap={kecil:{s:.85,lama:2.4},besar:{s:1.65,lama:4.4}},op=["tempat sampah","api unggun"];function wv(){let i=new Pt;return i.cone("#ff5a1f",0,.5,0,.34,1,7),i.cone("#ff9a1f",.07,.38,.14,.25,.76,7),i.cone("#ffe34d",-.04,.27,.26,.17,.54,6),i.ball("#ff7a1f",0,.08,0,.32,0,.6),i.geometry()}function Av(){let i=new Pt;return i.cyl("#3c8f6a",0,.55,0,.72,.6,1.1,12),i.torus("#2c6b50",0,1.1,0,.72,.09,Math.PI/2,0,Math.PI*2,12),i.torus("#2c6b50",0,.45,0,.66,.06,Math.PI/2,0,Math.PI*2,12),i.cyl("#24302b",0,1.09,0,.64,.64,.06,12),i.cyl("#4aa67c",1.05,.12,.55,.66,.66,.14,12),i.box("#2c6b50",1.05,.25,.55,.35,.14,.14,.05),i.geometry()}function Tv(){let i=new Pt;for(let t=0;t<9;t++){let e=t*Math.PI*2/9;i.ball(t%2?"#9aa3b5":"#b8c0d0",Math.cos(e)*.95,.14,Math.sin(e)*.95,.24,0,.75)}for(let t=0;t<3;t++)i.rbox("#8a5a32",0,.2+t*.06,0,1.5,.24,.24,.08,0,t*Math.PI/3,0);return i.geometry()}var lp=i=>`<svg viewBox="0 0 64 64" aria-hidden="true"><g transform="translate(32 58) scale(${i}) translate(-32 -58)"><path d="M32 4C40 18 52 26 52 40a20 18 0 0 1-40 0C12 30 18 26 20 18c4 4 6 8 6 12 6-6 8-14 6-26Z" fill="#ff5a1f"/><path d="M32 30c6 8 11 12 11 18a11 10 0 0 1-22 0c0-6 5-10 11-18Z" fill="#ffd21f"/></g></svg>`,Ev={kecil:lp(.6),besar:lp(1.1)};function Bu(i,t,e){let n=t.waktu();for(let s=0;s<e.api.length;s++){let r=e.api[s];if(r.kejut=Math.max(0,r.kejut-i),!r.tampil)continue;let a=r.sisa>0?(.3+.7*r.sisa)*r.s*(1+Math.sin(r.kejut*18)*r.kejut*.35):0;for(let o=0;o<5;o++){let l=o*1.2566,c=o?.34*r.s:0,u=1+Math.sin(n*9+s*2+o*2.1)*.16;e.lidah.taruh(s*5+o,r.x+Math.cos(l)*c,r.y,r.z+Math.sin(l)*c,n*1.5+o,a*(o?.8:1.25)*u,0,Math.sin(n*6+o)*.1)}r.asap-=i,r.asap<=0&&(r.sisa>0?(r.asap=.5,t.partikel("#8d94a3",r.x,r.y+r.s*1.3,r.z,Math.sin(n+s)*.3,1.3,0,.2*r.s,1.1,-.2)):r.uap>0?(r.uap--,r.asap=.14,t.partikel("#ffffff",r.x+(Math.random()-.5),r.y,r.z+(Math.random()-.5),0,1.4,0,.28,.9,-.3)):r.asap=1)}}function Rv(i,t,e,n,s){if(!i)return;s.kena+=t,s.sisa=Math.max(0,1-s.kena/s.perlu),s.kejut=Math.max(s.kejut,.12);let r=n.mobil.st,a=.55,o=14,l=r.x+Math.sin(r.heading)*.6,c=r.z+Math.cos(r.heading)*.6,u=3.4,h=(s.x-l)/a,f=(s.y+.3-u+.5*o*a*a)/a,d=(s.z-c)/a;for(let m=0;m<2;m++){let y=m/120;e.partikel(m?"#8fd8ff":"#2f9bff",l+h*y,u+f*y,c+d*y,h+(Math.random()-.5)*.7,f+(Math.random()-.5)*.7,d+(Math.random()-.5)*.7,.2,a,o)}n.desis-=t,n.desis<=0&&(n.desis=.22,e.nada(240+Math.random()*120,.2,"sawtooth",.025,160))}function Cv(i,t){t.tampil=!0,i.wadah[t.jenis].taruh(i.wadah[t.jenis].ambil(),t.x,0,t.z,t.putar)}var Gu=(i,t,e,n,s)=>({ronde:i,jenis:"pergi",x:t.sx,z:t.sz,say:e,text:n,tunjuk:{x:t.sx,z:t.sz,y:4.6},saatMulai(r,a){for(let o of s)Cv(a,o)},langkah(r,a,o){vv(this,o.mobil.st)},bantu:["Ikuti panah di jalan, ya.","Ayo terus. Api ada di depan.","Geser ke arah panah kuning. Kita hampir sampai."]});function Ol(i,t,e,n,s){let r=e.nama==="besar";return{ronde:i,jenis:"tahan",x:t.sx,z:t.sz,r:6,lama:e.perlu,say:n,text:s,bantu:["Tahan tombol air, ya.","Tekan tombol besar bergambar air. Jangan dilepas dulu.","Taruh jarimu di tombol air, lalu tunggu."],saatMulai(){e.kejut=.6},tiap:(a,o,l,c,u)=>Rv(o,l,c,u,e),saatSelesai(a){e.sisa=0,e.uap=14,a.nada(520,.3,"sine",.14,1040)},puji:{say:r?"Padam! Api besar sudah mati.":"Padam! Api kecil sudah mati.",text:"\u{1F4A7} Padam!"},sesudah:2.4}}var cp={id:"pemadam",bintang:"kota_2",stiker:1,ikon:"pemadam",kendaraan:"pemadam",penanda:{x:13.2,z:-23.2,bentuk(i){i.box("#e5333f",-.2,0,0,1.2,.7,.7,.12),i.box("#e5333f",.62,.05,0,.5,.8,.7,.14),i.box("#bfe9ff",.68,.2,0,.42,.28,.76,.05),i.box("#dfe6f2",-.22,.46,0,1.2,.1,.36,.03),i.box("#35b4ff",.6,.53,0,.24,.14,.36,.05);for(let t of[-.52,.52])i.cyl("#2b3346",t,-.38,0,.2,.2,.8,10,Math.PI/2)}},mulai:{x:-9,z:-18.45,h:Math.PI/2},ajakan:{say:"Mau jadi petugas pemadam? Tekan tombol besar!",text:"Main pemadam!"},selesai:{say:"Hebat! Semua api padam. Api dipadamkan petugas pemadam. Kalau lihat api, menjauh, dan panggil orang dewasa.",text:"\u{1F692} Panggil orang dewasa!"},pasang(i,t){let e=new pe({vertexColors:!0});return{lidah:t.kolam(wv(),e,20),wadah:[t.kolam(Av(),t.lambert,4),t.kolam(Tv(),t.lambert,4)],api:[],mobil:null,desis:0}},siapkan(i,t,e){let n=Mv[i(2)],s=bv[i(2)],r=Sv;e.mobil=t.kendaraan("pemadam"),e.desis=0,e.api.length=0;let a=i(2),o=i(2),l=([x,g],_)=>{let R=i(2),v=e.api.length;for(let S=0;S<5;S++)e.lidah.ambil();let M={x,z:g,putar:i(6),tampil:!1,y:R?.25:1.05,jenis:R,nama:_,s:ap[_].s,perlu:ap[_].lama,kena:0,sisa:1,uap:0,asap:v*.13,kejut:0};return e.api.push(M),M},c=l(n.api[0],a?"besar":"kecil"),u=l(s.api[0],a?"kecil":"besar"),h=l(r.api[0],o?"kecil":"besar"),f=l(r.api[1],o?"besar":"kecil"),d=o?h:f,m=o?f:h,y=x=>`Api ${x.nama}! Tahan tombol air sampai padam.`;return Bu(0,t,e),[Gu(1,n,`Ada api di ${op[c.jenis]}! Memadamkan api itu tugas petugas pemadam. Ayo ke sana, ikuti panah.`,"\u{1F692} Ke api!",[c]),Ol(1,n,c,y(c),`\u{1F525} Api ${c.nama}!`),Gu(2,s,`Ada lagi, di ${op[u.jenis]}. Ayo ke sana!`,"\u{1F692} Ayo lagi!",[u]),Ol(2,s,u,y(u),`\u{1F525} Api ${u.nama}!`),Gu(3,r,"Sekarang ada dua api. Ayo ke sana!","\u{1F692} Dua api!",[h,f]),{ronde:3,jenis:"pilih",benar:"kecil",say:"Padamkan yang kecil dulu. Yang mana api kecil?",text:"Mana yang kecil?",opsi:[h,f].map(x=>({n:x.nama,svg:Ev[x.nama],label:"Api "+x.nama})),bantu:["Kecil itu yang pendek. Coba lihat lagi.","Lihat apinya. Cari yang paling kecil.","Yang ini, api kecil!"],saatSalah:()=>{d.kejut=1.2},puji:{say:"Betul! Itu api kecil.",text:"\u{1F44D} Kecil!"},sesudah:1.8},Ol(3,r,d,"Tahan tombol air. Padamkan api kecil.","\u{1F525} Api kecil!"),Ol(3,r,m,"Sekarang api besar! Tahan lebih lama.","\u{1F525} Api besar!")]},langkah:Bu,pesta:(i,t,e,n)=>Bu(i,e,n),bereskan(i,t){t.lidah.kosong(),t.wadah[0].kosong(),t.wadah[1].kosong(),t.api.length=0,t.mobil=null}};var hi={x:-3.5,z:6.2},Vu=[{x:-9.6,z:1.6},{x:-6.2,z:-4},{x:1.8,z:0}],Iv=3.1,oa=[{warna:"merah",hex:"#e8364f",gelap:"#b81f38",bentuk:"lingkaran"},{warna:"kuning",hex:"#ffc019",gelap:"#c98d00",bentuk:"bintang"},{warna:"biru",hex:"#2f80ed",gelap:"#1d5cb4",bentuk:"kotak"},{warna:"hijau",hex:"#2fae57",gelap:"#1f8040",bentuk:"segitiga"}];function la(i,t,e,n,s,r,a,o,l){let c=t==="lingkaran"?16:t==="bintang"?10:t==="kotak"?4:3,u=f=>{let d=f*Math.PI*2/c+(t==="kotak"?Math.PI/4:0),m=t==="bintang"&&f%2?a*.48:t==="kotak"?a*1.15:t==="lingkaran"?a:a*1.2,y=Math.sin(d)*m,x=Math.cos(d)*m;return o?[n+y,s,r-x]:[n+y,s+x,r]},h=[n,s,r];for(let f=0;f<c;f++)l?i.tri(e,h,u(f),u((f+1)%c)):i.tri(e,h,u((f+1)%c),u(f))}function Pv(i){let t=new Pt;t.box(i.gelap,0,.1,0,2.3,.2,2.3,.06);for(let e of[-1,1])t.box(i.hex,e*1.08,.6,0,.22,1.1,2.35,.08),t.box(i.hex,0,.6,e*1.08,2.35,1.1,.22,.08);return t.box("#ffffff",0,.62,1.22,1,.9,.06,.02),la(t,i.bentuk,i.hex,0,.62,1.26,.34),t.box("#6c7791",0,1.8,-1.2,.16,1.6,.16,0),t.box(i.hex,0,3.15,-1.2,2.2,2.2,.2,.3),t.box("#ffffff",0,3.15,-1.07,1.86,1.86,.08,.25),la(t,i.bentuk,i.hex,0,3.15,-1.01,.7),t.box("#ffffff",0,3.15,-1.33,1.86,1.86,.08,.25),la(t,i.bentuk,i.hex,0,3.15,-1.39,.7,!1,!0),t.geometry()}function Lv(i){let t=new Pt;return t.box(i.hex,0,.6,0,1.3,1.2,1.3,.18),t.box("#ffffff",0,1.2,0,.98,.05,.98,0),la(t,i.bentuk,i.hex,0,1.24,0,.38,!0),t.box("#ffffff",0,.6,.66,.9,.86,.04,0),la(t,i.bentuk,i.hex,0,.6,.69,.32),t.geometry()}function Dv(){let i=new Pt;return i.box("#39415a",0,.06,0,.7,.12,.7,.03),i.cone("#ff8c1f",0,.62,0,.28,1.05,10),i.cyl("#ffffff",0,.58,0,.14,.18,.16,10),i.geometry()}function Nv(){let i=new Pt;return i.cone("#c98d52",0,.55,0,1.3,1.1,9),i.cone("#b87c44",.9,.35,.5,.8,.7,8),i.ball("#d9a066",-.9,.15,.6,.28,0),i.ball("#b87c44",-.5,.12,1.1,.2,0),i.geometry()}var up=[[-12.2,4.2],[-11.2,-3.6],[-8,-6],[1.2,-5.4],[4.4,-2.6],[-9.4,10.6],[1.8,11]];function kv(i,t,e){let n=1.6-.4*Math.cos(t)-2.85*Math.sin(t),s=.6-.4*Math.sin(t)+2.85*Math.cos(t),r=.55,a=Math.sin(i.heading),o=Math.cos(i.heading);e.x=i.x+r*o+s*a,e.y=n+.35,e.z=i.z-r*a+s*o}var zl={x:0,y:0,z:0},Uv=.7;function hp(i,t,e){let n=t.waktu(),s=e.kendaraan,r=e.kini;e.lengan+=((r&&r.st==="angkut"?-.4:0)-e.lengan)*Math.min(1,i*7),s.mesh.lengan.rotation.x=e.lengan;for(let a=0;a<e.kotak.length;a++){let o=e.kotak[a];o.geleng=Math.max(0,o.geleng-i),o.senang=Math.max(0,o.senang-i);let l=o.geleng>0?Math.sin(o.geleng*22)*Math.min(1,o.geleng):0,c=1+Math.sin(o.senang*16)*o.senang*.12;e.wadah[o.w].taruh(0,o.x+l*.35,0,o.z,l*.22,c,0,l*.1)}for(let a=0;a<e.benda.length;a++){let o=e.benda[a],l=o.x,c=o.y,u=o.z,h=0,f=1;o.st==="tunggu"?(c=Math.abs(Math.sin(n*3))*.22,h=Math.sin(n*1.4)*.25):o.st==="angkut"?(o.k=Math.min(1,o.k+i/.45),kv(s.st,e.lengan,zl),l=o.x+(zl.x-o.x)*o.k,c=zl.y*o.k,u=o.z+(zl.z-o.z)*o.k,h=s.st.heading*o.k,f=1-.15*o.k,o.dx=l,o.dy=c,o.dz=u):o.st==="lempar"&&(o.k=Math.min(1,o.k+i/Uv),l=o.dx+(o.x-o.dx)*o.k,c=o.dy+(o.y-o.dy)*o.k+Math.sin(o.k*Math.PI)*2.2,u=o.dz+(o.z-o.dz)*o.k,f=.85+.15*o.k,o.k>=1&&(o.st=o.akhir)),e.balok[o.w].taruh(0,l,c,u,h,f)}}function fp(i,t,e,n,s){i.st="lempar",i.k=0,i.x=t,i.y=e,i.z=n,i.akhir=s}function Fv(i,t,e){for(let n=0;n<4;n++)t.wadah[n].kosong(),t.balok[n].kosong();t.benda.length=0,t.kini=null,t.kotak.length=0;for(let n=0;n<e.length;n++){let s=Vu[e.length===2?n*2:n],r=e[n];t.wadah[r].ambil(),t.kotak.push({w:r,x:s.x,z:s.z,geleng:0,senang:.5});for(let a=0;a<8;a++){let o=a*.785;i.partikel("#efe2c4",s.x+Math.cos(o)*1.3,.3,s.z+Math.sin(o)*1.3,Math.cos(o)*1.5,1.6,Math.sin(o)*1.5,.28,.6,3)}}}function Bl(i,t,e,n){let s=t.indexOf(e),r=Vu[t.length===2?s*2:s],a=oa[e],o=a.bentuk==="kotak"?"persegi":a.bentuk,l=`${a.warna}, gambarnya ${o}`;return{ronde:i,jenis:"antar",r:Iv,tunjukBenar:i===1,benda:{x:hi.x,z:hi.z,warna:a.warna},tujuan:t.map((c,u)=>{let h=Vu[t.length===2?u*2:u];return{x:h.x,z:h.z,warna:oa[c].warna}}),say:`Ambil balok ${l}. Antar ke kotak ${a.warna}.`,text:`Ke kotak ${a.warna}!`,bantu:["Lihat warnanya. Cari kotak yang warnanya sama.",`Balokmu ${l}. Cari gambar ${o} yang besar.`,`Ikuti panah. Itu kotak ${a.warna}.`],saatMulai(c,u){n&&Fv(c,u,t),u.kini={w:e,st:"lempar",k:0,x:hi.x,y:0,z:hi.z,dx:hi.x,dy:6,dz:hi.z,akhir:"tunggu"},u.benda.push(u.kini),u.balok[e].ambil()},ambil(c,u){let h=u.kini;h.st="angkut",h.k=0,h.x=hi.x,h.z=hi.z,c.nada(220,.35,"square",.07,520)},taruh(c,u,h){fp(h.kini,r.x,.2,r.z,"masuk"),h.kotak[s].senang=1,h.kini=null,u.nada(600,.2,"triangle",.15,900),u.nada(900,.25,"triangle",.15,1200,.18);for(let f=0;f<10;f++){let d=f*.63;u.partikel(a.hex,r.x,1.5,r.z,Math.cos(d)*2.5,4,Math.sin(d)*2.5,.2,.9,8)}},kembali(c,u,h){fp(h.kini,hi.x,0,hi.z,"tunggu")},saatSalah(c,u,h){for(let f=0;f<h.kotak.length;f++)oa[h.kotak[f].w].warna===c.warna&&(h.kotak[f].geleng=1.3)},puji:{say:`Betul! Balok ${a.warna} masuk ke kotak ${a.warna}.`,text:"\u{1F44D} Cocok!"},sesudah:2.6}}var dp={id:"ekskavator",bintang:"kota_3",stiker:2,ikon:"ekskavator",kendaraan:"ekskavator",penanda:{x:-21.8,z:26.5,bentuk(i){i.box("#39415a",0,-.34,0,1.3,.32,.7,.14),i.box("#ffb400",-.15,-.02,0,.9,.36,.7,.1),i.box("#ffb400",-.35,.35,0,.5,.46,.5,.08),i.box("#bfe9ff",-.32,.39,0,.38,.24,.56,.03),i.rbox("#ffc928",.34,.36,0,.18,.86,.24,.05,0,0,-.7),i.rbox("#ffc928",.74,.36,0,.16,.7,.2,.04,0,0,.55),i.box("#7a8399",.9,0,0,.38,.3,.44,.08)}},mulai:{x:-.6,z:11.6,h:Math.PI},ajakan:{say:"Mau menjalankan ekskavator? Tekan tombol besar!",text:"Main ekskavator!"},selesai:{say:"Hebat! Semua balok sudah di kotak yang warnanya sama.",text:"\u{1F389} Pintar!"},pasang(i,t){return{wadah:oa.map(e=>t.kolam(Pv(e),t.lambert,1)),balok:oa.map(e=>t.kolam(Lv(e),t.lambert,1)),kerucut:t.kolam(Dv(),t.lambert,up.length),tanah:t.kolam(Nv(),t.lambert,1),kotak:[],benda:[],kini:null,kendaraan:null,lengan:0}},siapkan(i,t,e){e.kendaraan=t.kendaraan("ekskavator"),e.lengan=0,e.kotak.length=0,e.benda.length=0,e.kini=null;for(let[c,u]of up)e.kerucut.taruh(e.kerucut.ambil(),c,0,u);e.tanah.taruh(e.tanah.ambil(),-10.2,0,-5.6);let n=c=>{let u=[0,1,2,3];for(let h=3;h>0;h--){let f=i(h+1),d=u[h];u[h]=u[f],u[f]=d}return u.slice(0,c)},s=n(2),r=n(3),a=n(3),o=a[i(3)],l=a[(a.indexOf(o)+1+i(2))%3];return[Bl(1,s,s[i(2)],!0),Bl(2,r,r[i(3)],!0),Bl(3,a,o,!0),Bl(3,a,l,!1)]},langkah:hp,pesta(i,t,e,n){hp(i,e,n),n.kendaraan.mesh.lengan.rotation.x=-.3+Math.sin(t*6)*.3;for(let s=0;s<n.kotak.length;s++)n.kotak[s].senang<=0&&(n.kotak[s].senang=.8)},bereskan(i,t){for(let e=0;e<4;e++)t.wadah[e].kosong(),t.balok[e].kosong();t.kerucut.kosong(),t.tanah.kosong(),t.kendaraan&&(t.kendaraan.mesh.lengan.rotation.x=0),t.kotak.length=0,t.benda.length=0,t.kini=null,t.kendaraan=null,t.lengan=0}};var ze=Math.PI,Ov={kanan:[-.1,1.6,3],kiri:[ze-.1,2,-3]},Xu=7,zv=3.5,Bv=4.5,Gv=2.5,$s=[{sb:"x",garis:4,arah:1,lajur:-18.45,h:ze/2,tx:4.3,tz:-20.9,awal:"merah"},{sb:"x",garis:-7.5,arah:-1,lajur:18.45,h:-ze/2,tx:-7.8,tz:20.9,awal:"hijau"},{sb:"z",garis:2.5,arah:-1,lajur:-18.45,h:ze,tx:-20.9,tz:3.9,awal:"merah"}],Hu=(i,t)=>i.sb==="x"?{x:i.garis-i.arah*t,z:i.lajur}:{x:i.lajur,z:i.garis-i.arah*t},Vv=["merah","kuning","hijau"],qu=[5.05,3.9,2.75],fi=.5,gs=[{x:-18.45,dari:14,henti:4.2,h:ze,cat:"#4aa8ff"},{x:-15.55,dari:-11,henti:-3.6,h:0,cat:"#ffd23f"}];function Hv(i,t,e,n,s){let r=Math.sin(s),a=Math.cos(s),o=t.p,l=t.n;for(let c=0;c<o.length;c+=3)i.p.push(e+o[c]*a+o[c+2]*r,o[c+1],n-o[c]*r+o[c+2]*a),i.n.push(l[c]*a+l[c+2]*r,l[c+1],-l[c]*r+l[c+2]*a);for(let c of t.c)i.c.push(c)}var xp=(i,t,e,n,s,r=.1)=>i.cyl(t,0,e,n,s,s,r,20,ze/2);function Wv(){let i=new Pt;return i.cyl("#5a6580",0,1.1,-.1,.16,.2,2.2,8),i.box("#ffc928",0,3.9,-.14,1.66,3.72,.34,.12),i.box("#2b3346",0,3.9,.02,1.46,3.52,.3,.1),["#5c2630","#5a4a20","#1f4a30"].forEach((t,e)=>{xp(i,t,qu[e],.18,.47),i.box("#171d2b",0,qu[e]+.52,.3,.9,.09,.34,0)}),i}function Xv(i){let t=new Pt;if(xp(t,["#ff2f45","#ffd000","#19d463"][i],0,0,.5),t.torus("#fff",0,0,.06,.53,.05,0,0,ze*2,24),i===0){t.box("#fff",0,-.13,.09,.42,.3,.04,0);for(let e=0;e<4;e++)t.box("#fff",-.165+e*.11,.14+(e===1||e===2?.04:0),.09,.085,.3,.04,0);t.rbox("#fff",-.27,-.08,.09,.09,.26,.04,0,0,0,.7)}else i===1?(t.box("#2b2238",0,.08,.09,.14,.46,.04,0),t.box("#2b2238",0,-.29,.09,.14,.14,.04,0)):(t.box("#fff",0,-.12,.09,.18,.34,.04,0),t.tri("#fff",[-.32,.03,.11],[.32,.03,.11],[0,.38,.11]));return t.geometry()}function qv(){let i=new Pt;i.box("#ffffff",0,.72,0,1.9,.62,3.2,.28),i.box("#ffffff",0,1.3,-.25,1.7,.66,1.7,.25),i.box("#9fdcff",0,1.36,-.25,1.76,.38,1.4,.05),i.box("#9fdcff",0,1.36,-.25,1.4,.38,1.76,.05);for(let t of[-.9,.9])for(let e of[-1.05,1.05])i.cyl("#222838",t,.46,e,.46,.46,.36,12,0,0,ze/2);for(let t of[-.58,.58])i.box("#fff6b0",t,.82,1.6,.4,.26,.08,0);return i.geometry()}function Yv(){let i=new Pt;for(let t of[-.18,.18])i.box("#33415f",t,.48,0,.28,.96,.3,.08);i.box("#12998a",0,1.42,0,.76,.94,.46,.16),i.ball("#e8b48c",0,2.2,0,.34,1),i.ball("#3a2a22",0,2.34,-.05,.34,1,.8);for(let t of[-.13,.13])i.ball("#2b2238",t,2.22,.32,.045,0);return i.box("#12998a",-.48,1.38,0,.18,.8,.22,.07),i.rbox("#12998a",.52,1.4,0,.18,.72,.22,.07,0,0,.55),i.ball("#e8b48c",.73,1.08,0,.13,0),i.geometry()}var pp=(i,t)=>`<svg viewBox="0 0 64 64" aria-hidden="true"><path ${i?'transform="matrix(-1 0 0 1 64 0)" ':""}d="M6 16h28V4l26 20-26 20V32H6Z" fill="#2457c5"/><text x="32" y="62" text-anchor="middle" font-size="18" font-weight="900" fill="#1d3557">${t}</text></svg>`,jv='<svg viewBox="0 0 64 64" aria-hidden="true"><g stroke="#2457c5" stroke-width="6" fill="none" stroke-linecap="round"><circle cx="20" cy="12" r="7"/><path d="M20 20v22M20 42l-7 18M20 42l7 18M20 26l16 14"/><circle cx="48" cy="28" r="6"/><path d="M48 35v13M48 48l-5 12M48 48l5 12M48 38l-12 2"/></g></svg>',Zv='<svg viewBox="0 0 64 64" aria-hidden="true"><g stroke="#8b96ad" stroke-width="6" fill="none" stroke-linecap="round"><circle cx="38" cy="10" r="7"/><path d="M36 20L28 38M28 38l14 8-4 14M28 38L14 54M34 24l16 8M34 24l-18 2"/></g><path d="M8 8l48 48" stroke="#e8364f" stroke-width="7" stroke-linecap="round"/></svg>';function Yu(i,t,e){let n=$s[t],s=Vv.indexOf(e);i.fase[t]=e;for(let r=0;r<3;r++){let a=Math.sin(n.h+ze),o=Math.cos(n.h+ze);i.lampu[r].taruh(t,n.tx+a*.27,r===s?qu[r]:-9,n.tz+o*.27,n.h+ze,r===s?1:0)}}function Gl(i,t,e,n,s){i.say=e,i.text=n,i.bantu=s,t.ucap(e,n,3)}var ca=["Merah, berhenti. Lepas jarimu.","Tunggu lampu hijau di bawah.","Diam dulu, ya."],mp=["Lampu hijau artinya jalan. Geser jarimu.","Ikuti panah. Hijau, ayo jalan.","Taruh jari, lalu dorong ke atas."];function Wu(i,t){let e=$s[i],n=Hu(e,-.2),s=Hu(e,i===1?-4.5:-5),r=Hu(e,3.2),a=$s[i-1],o=(c,u)=>c.lampu(a&&Math.hypot(t.st.x-a.tx,t.st.z-a.tz)<7?"hijau":u),l=(c,u,h)=>{Yu(u,i,h),o(c,h)};return{ronde:i?2:1,jenis:"patuh",garis:{x:n.x,z:n.z,r:5},henti:r,x:s.x,z:s.z,tunjuk:{x:e.tx,z:e.tz,y:7.2},boleh:(c,u)=>u.boleh,saatMulai(c,u){u.boleh=!1,u.t=0,u.puji=!1,l(c,u,e.awal),t.par.laju=Xu},langkah(c,u,h){let f=t.st,d=(e.garis-f[e.sb])*e.arah,m=h.fase[i];if(o(u,m),h.boleh)return;let y=!u.bicara();m==="hijau"?d<13&&(y||d<7)&&Math.abs(f[e.sb==="x"?"z":"x"]-e.lajur)<3&&(l(u,h,"kuning"),h.t=0,t.par.laju=zv,Gl(this,u,"Lampu kuning! Pelan-pelan.","\u{1F7E1} Pelan!",ca)):m==="kuning"?(h.t+=c,h.t>=Gv&&y&&(l(u,h,"merah"),h.t=0,Gl(this,u,"Lampu merah. Berhenti.","\u270B Berhenti!",ca))):d<8&&Math.abs(f.speed)<1&&(!h.puji&&y&&u.dorong()<.1&&(h.puji=!0,Gl(this,u,"Bagus, kamu berhenti. Tunggu hijau.","\u270B Tunggu",ca)),h.t+=c,h.t>=Bv&&!u.bicara()&&(l(u,h,"hijau"),h.boleh=!0,t.par.laju=Xu,Gl(this,u,"Lampu hijau! Ayo jalan.","\u2B06\uFE0F Jalan!",mp),u.nada(660,.15,"triangle",.14,990)))},...[{say:"Lampu merah, berhenti. Maju sampai garis putih.",text:"\u{1F6A6} Lihat lampu!",bantu:ca},{say:"Lampu hijau. Ayo jalan.",text:"\u{1F6A6} Lihat lampu!",bantu:mp},{say:"Satu lampu lagi. Merah berhenti, hijau jalan.",text:"\u{1F6A6} Satu lagi!",bantu:ca}][i],puji:{say:["Hebat! Merah berhenti, hijau jalan.","Pintar! Kuning bersiap, merah berhenti.","Kamu pengemudi yang sabar!"][i],text:"\u{1F44D} Hebat!"},sesudah:2}}function _p(i,t,e){for(let n of i.pagar)n.mati=!t;i.gerbang.mati=!e}function gp(i,t){if(!t.gandeng)return;let e=i.posisi(),n=e.x-Math.cos(e.h)*.85,s=e.z+Math.sin(e.h)*.85,r=i.arahKamera(),a=Math.sin(r),o=Math.cos(r),l=-((n-e.x)*a+(s-e.z)*o);l>0&&(n+=a*l*2.2,s+=o*l*2.2),t.dewasa.taruh(0,n,0,s,e.h)}function Jv(i,t){if(t.jalan)for(let e=0;e<2;e++){let n=gs[e],s=n.henti-t.z[e],r=Math.abs(s);if(r>0){let a=Math.min(r,(t.jalan===1?r>5?.6:0:Math.min(5,r*1.3+.4))*i);t.z[e]+=Math.sign(s)*a,t.mobil.taruh(e,n.x,0,t.z[e],n.h)}}}function $v(i,t){t.tahap="kaki",i.naik("mobil",{x:-22.8,z:fi,h:ze/2}),i.turun(-22.8,fi,ze/2),_p(t,!0,!0),Yu(t,2,""),t.tiang3.visible=!1,t.dewasa.ambil(),t.dewasa.taruh(0,-22.4,0,fi+1.2,ze/2)}var yp={id:"lampu",bintang:"kota_4",stiker:3,ikon:"lampu",kendaraan:"mobil",par:{jalur:1.45,laju:Xu},penanda:{x:-12.6,z:6,bentuk(i){i.box("#2b3346",0,.1,0,.7,1.5,.5,.12),["#ff2f45","#ffd000","#19d463"].forEach((t,e)=>{for(let n of[-.25,.25])i.ball(t,0,.56-e*.46,n,.2,1)})}},mulai:{x:-10,z:-18.45,h:ze/2},ajakan:{say:"Mau belajar lampu lalu lintas? Tekan tombol besar!",text:"Main lampu!"},selesai:{say:"Hebat! Merah berhenti, hijau jalan. Kalau menyeberang, selalu pegang tangan orang dewasa.",text:"\u{1F389} Anak hebat!"},pasang(i,t){let e=new Pt,n=Wv(),s=new Pt;for(let u of $s){Hv(u===$s[2]?s:e,n,u.tx,u.tz,u.h+ze);let h=Math.sign(u.lajur)*18.38;u.sb==="x"?e.box("#fff",u.garis,.053,h,.45,.014,2.65,0):e.box("#fff",h,.053,u.garis,2.65,.014,.45,0)}for(let u=-2;u<=2;u++)e.box("#fff",-17+u*1.12,.056,fi,.62,.014,3.4,0);e.box("#fff",-15.62,.053,-1.8,2.65,.014,.35,0);let r=(u,h,f,d)=>{let m={x0:u,x1:h,z0:f,z1:d,y0:0,y1:3,cam:!1,mati:!0};return t.padat.push(m),m},a=new pe({vertexColors:!0}),o=t.tambah(new Wt(e.geometry(),t.lambert));o.visible=!1;let l=t.tambah(new Wt(s.geometry(),t.lambert));l.visible=!1;let c={jalanan:o,tiang3:l,pagar:[r(-23.8,-11.2,fi+1.5,fi+1.9),r(-23.8,-11.2,fi-1.9,fi-1.5),r(-24,-23.6,-1.4,2.4),r(-11.6,-11.2,-1.4,2.4)],gerbang:r(-20.3,-19.9,-1.4,2.4),lampu:[0,1,2].map(u=>t.kolam(Xv(u),a,3)),mobil:t.kolam(qv(),t.lambert,2),dewasa:t.kolam(Yv(),t.lambert,1),fase:["","",""],z:[0,0],jalan:0,tahap:"",gandeng:!1,boleh:!1,t:0,puji:!1};for(let u=0;u<2;u++)c.mobil.warna(u,gs[u].cat);return c},siapkan(i,t,e){let n=t.kendaraan("mobil");Object.assign(e,{st:n.st,tahap:"mobil",jalan:0,gandeng:!1,boleh:!1,t:0}),e.jalanan.visible=e.tiang3.visible=!0;for(let a=0;a<3;a++)for(let o of e.lampu)o.ambil();$s.forEach((a,o)=>Yu(e,o,a.awal));let s=(a,o,l,c)=>({ronde:3,jenis:"pilih",benar:a,say:o,text:a==="kanan"?"\u{1F449} Kanan?":"\u{1F448} Kiri?",opsi:[{n:"kiri",label:"Kiri",svg:pp(!0,"KIRI")},{n:"kanan",label:"Kanan",svg:pp(!1,"KANAN")}],bantu:[l,`${a==="kanan"?"Kanan":"Kiri"} itu panah yang ke ${a}.`,`Ketuk yang ini, ${a}.`],puji:{say:c,text:"\u{1F440} Lihat!"},sesudah:3.2,saatMulai:u=>u.lihat(ze/2),saatSelesai:u=>u.lihat(...Ov[a])}),r=[{n:"pegang",label:"Pegang tangan",svg:jv},{n:"lari",label:"Lari sendiri",svg:Zv}];return i(2)&&r.reverse(),[Wu(0,n),Wu(1,n),Wu(2,n),{ronde:3,jenis:"tunggu",t:2.8,say:"Sekarang kita mau menyeberang. Kita jalan kaki, ya.",text:"\u{1F6B6} Jalan kaki"},{ronde:3,jenis:"pergi",x:-20.9,z:fi,r:.7,say:"Ayo ke tepi zebra cross. Lalu berhenti.",text:"\u{1F993} Ke zebra!",saatMulai:$v},{ronde:3,jenis:"pilih",benar:"pegang",opsi:r,say:"Berhenti di tepi jalan. Menyeberang itu bagaimana?",text:"Bagaimana?",bantu:["Jangan lari sendiri. Cari tangan orang dewasa.","Pilih gambar anak yang bergandengan.","Yang ini, pegang tangan."],saatSelesai:()=>{e.gandeng=!0},puji:{say:"Betul! Selalu pegang tangan orang dewasa saat menyeberang.",text:"\u{1F91D} Gandeng!"},sesudah:3},{...s("kanan","Tengok kanan dulu. Ketuk panah kanan.","Mobil terdekat datang dari kanan. Tengok kanan.","Di kanan ada mobil."),saatMulai:a=>{a.lihat(ze/2),e.jalan=1;for(let o=0;o<2;o++)e.mobil.ambil(),e.z[o]=gs[o].dari,e.mobil.taruh(o,gs[o].x,0,e.z[o],gs[o].h)}},s("kiri","Sekarang tengok kiri.","Lihat juga sebelah kiri.","Di kiri juga ada mobil."),s("kanan","Tengok kanan sekali lagi.","Sekali lagi ke kanan.","Sudah tengok kanan dan kiri."),{ronde:3,jenis:"tunggu",say:"Tunggu sampai semua mobil berhenti. Diam dulu, ya.",text:"\u270B Tunggu",saatMulai:a=>{a.lihat(ze/2),e.jalan=2,e.t=0},langkah:a=>{e.t+=a},sampai:()=>e.t>2&&e.z[0]===gs[0].henti&&e.z[1]===gs[1].henti,puji:{say:"Mobilnya sudah berhenti. Kamu hebat, mau menunggu!",text:"\u{1F44D} Sabar!"},sesudah:2.4},{ronde:3,jenis:"pergi",x:-13.2,z:fi,r:1,rem:!1,say:"Ayo menyeberang di zebra cross. Jalan saja, jangan lari.",text:"\u{1F6B6} Menyeberang!",bantu:["Geser jarimu ke atas, pelan-pelan.","Ikuti panah sampai seberang.","Terus jalan lurus ke depan."],saatMulai:()=>{e.gerbang.mati=!0}},{ronde:3,jenis:"tunggu",t:1.5,say:"Sudah sampai di seberang dengan selamat!",text:"\u{1F389} Selamat!"}]},langkah(i,t,e){if(e.tahap==="kaki"){Jv(i,e),gp(t,e);return}let n=e.st,s=n.x-jt(n.x,-11,11),r=n.z-jt(n.z,-11,11),a=Math.hypot(s,r),o=0,l=0,c;a>.001?(o=s/a,l=r/a,c=a-6):Math.abs(n.x)>Math.abs(n.z)?(o=Math.sign(n.x),c=Math.abs(n.x)-17):(l=Math.sign(n.z),c=Math.abs(n.z)-17);let u=(jt(c,.8,2.2)-c)*Math.min(1,8*i);n.x+=o*u,n.z+=l*u;let h=qe(Math.atan2(-l,o)-n.heading);n.heading=qe(n.heading+(Math.abs(h)>.35?h-Math.sign(h)*.35:h*Math.min(1,2*i)))},pesta:(i,t,e,n)=>gp(e,n),bereskan(i,t){for(let e of t.lampu)e.kosong();t.mobil.kosong(),t.dewasa.kosong(),t.jalanan.visible=t.tiang3.visible=!1,_p(t,!1,!1),Object.assign(t,{tahap:"",jalan:0,gandeng:!1,boleh:!1})}};var vp=[rp,cp,dp,yp].filter(Boolean);var Mp=0,En=null;function Se(i,t,e="sine",n=.15,s=0,r=0){if(!b.hooks||b.hooks.muted())return;let a=b.hooks.audio();if(!a)return;let o=a.currentTime+r,l=a.createOscillator(),c=a.createGain();l.type=e,l.frequency.setValueAtTime(i,o),s&&l.frequency.exponentialRampToValueAtTime(s,o+t),c.gain.setValueAtTime(n,o),c.gain.exponentialRampToValueAtTime(.001,o+t),l.connect(c),c.connect(a.destination),l.start(o),l.stop(o+t+.02)}function bp(i,t){if(!En){if(!i||b.hooks.muted())return;let e=b.hooks.audio();if(!e)return;let n=e.createOscillator(),s=e.createBiquadFilter(),r=e.createGain();n.type="sawtooth",s.type="lowpass",s.frequency.value=320,r.gain.value=0,n.connect(s),s.connect(r),r.connect(e.destination),n.start(),En={o:n,g:r,a:e}}En.g.gain.setTargetAtTime(b.hooks.muted()?0:i,En.a.currentTime,.08),En.o.frequency.setTargetAtTime(55+t*7,En.a.currentTime,.1)}function xs(){if(En){try{En.g.gain.value=0,En.o.stop(),En.o.disconnect(),En.g.disconnect()}catch{}En=null}}function Gt(i,t,e=2,n){if(T.sayT>0&&(e<T.sayPri||e===T.sayPri&&e===2)){(!T.queue||e>=T.queue.pri)&&(T.queue={text:i,short:t,pri:e,done:n});return}di(i,t,e,n)}function di(i,t,e,n){let s=++Mp;T.sayT=b.hooks.muted()?1:Math.min(7,.7+i.length*.07),T.sayPri=e,e>=2&&(T.hintSay=i),t&&(T.hint=t,T.hintSay=i,b.ui.sayText.textContent=t,b.ui.say.classList.remove("pop"),b.ui.say.offsetWidth,b.ui.say.classList.add("pop")),b.hooks.say(i,!1,()=>{s===Mp&&(T.sayT=Math.min(T.sayT,.25),n&&n())})}var Sp=(i,t)=>{T.sayT<=0&&Gt(i,t,1)};var Ye=i=>`<svg viewBox="0 0 64 64" aria-hidden="true">${i}</svg>`,wp='<path d="M6 44v-9c0-3 2-5 5-5l6-10c1-2 3-3 5-3h18c2 0 4 1 5 3l6 10c4 0 7 2 7 6v8c0 2-1 3-3 3H9c-2 0-3-1-3-3Z" fill="#e8303f"/><path d="M19 29l5-8h15l6 8Z" fill="#cdeeff"/><g fill="#233"><circle cx="18" cy="47" r="7"/><circle cx="46" cy="47" r="7"/></g><g fill="#fff"><circle cx="18" cy="47" r="3"/><circle cx="46" cy="47" r="3"/></g>',Ap='<path d="M32 4c11 9 13 22 11 40H21C19 26 21 13 32 4Z" fill="#fff" stroke="#3b4a7a" stroke-width="3"/><circle cx="32" cy="24" r="6" fill="#35b4ff"/><path d="M21 30L10 50l12-5ZM43 30l11 20-12-5Z" fill="#e8303f"/><path d="M24 46h16l-8 16Z" fill="#ff9a1f"/>',Kv='<rect x="6" y="14" width="52" height="32" rx="8" fill="#ffc928"/><g fill="#cdeeff"><rect x="11" y="20" width="11" height="12" rx="2"/><rect x="26" y="20" width="11" height="12" rx="2"/><rect x="41" y="20" width="12" height="12" rx="2"/></g><path d="M6 37h52" stroke="#e8364f" stroke-width="4"/><g fill="#233"><circle cx="18" cy="48" r="7"/><circle cx="46" cy="48" r="7"/></g><g fill="#fff"><circle cx="18" cy="48" r="3"/><circle cx="46" cy="48" r="3"/></g>',Qv='<path d="M6 24h34v22H6Z" fill="#e5333f"/><path d="M40 20h12l7 12v14H40Z" fill="#e5333f"/><path d="M44 24h7l5 9H44Z" fill="#cdeeff"/><path d="M8 17h32M10 12h32M14 12v5M22 12v5M30 12v5" stroke="#8b96ad" stroke-width="3"/><g fill="#233"><circle cx="17" cy="47" r="7"/><circle cx="47" cy="47" r="7"/></g><g fill="#fff"><circle cx="17" cy="47" r="3"/><circle cx="47" cy="47" r="3"/></g>',tM='<rect x="8" y="44" width="40" height="13" rx="6" fill="#39415a"/><path d="M12 28h24v16H12Z" fill="#ffb400"/><path d="M14 14h16v14H14Z" fill="#ffb400"/><path d="M17 17h10v9H17Z" fill="#cdeeff"/><path d="M34 34L47 12l9 24" stroke="#ffc928" stroke-width="6" fill="none" stroke-linejoin="round"/><path d="M48 34h14l-4 12H48Z" fill="#7a8399"/>',eM='<rect x="20" y="4" width="24" height="48" rx="10" fill="#39415a"/><rect x="29" y="52" width="6" height="10" fill="#8b96ad"/><circle cx="32" cy="15" r="7" fill="#e8364f"/><circle cx="32" cy="29" r="7" fill="#ffd21f"/><circle cx="32" cy="43" r="7" fill="#3fbb66"/>',Tp=["bus","pemadam","ekskavator","lampu"],nM='<path d="M10 46l8-24 18-10 18 14 2 22-22 8Z" fill="#b9bfd4" stroke="#4a5270" stroke-width="4" stroke-linejoin="round"/><circle cx="28" cy="30" r="5" fill="#8c93ad"/><circle cx="42" cy="42" r="4" fill="#8c93ad"/>',iM='<circle cx="47" cy="15" r="10" fill="#ffd21f"/><path d="M6 24h40l10 26H16Z" fill="#2457c5" stroke="#fff" stroke-width="3"/><path d="M20 24l10 26M33 24l10 26M11 37h40" stroke="#bfe9ff" stroke-width="3"/><path d="M30 50v10M20 60h22" stroke="#39415a" stroke-width="5"/>',ju={bulan:Ye('<circle cx="32" cy="32" r="30" fill="#2a2150"/><circle cx="32" cy="32" r="22" fill="#e6e8f2"/><circle cx="24" cy="24" r="6" fill="#b5bbd0"/><circle cx="40" cy="37" r="8" fill="#b5bbd0"/><circle cx="25" cy="43" r="3.5" fill="#b5bbd0"/><circle cx="10" cy="14" r="2" fill="#fff6d0"/><circle cx="54" cy="52" r="2" fill="#fff6d0"/>'),kota:Ye('<circle cx="32" cy="32" r="30" fill="#bfeaff"/><path d="M13 31L32 13l19 18Z" fill="#e8364f"/><path d="M18 30h28v21H18Z" fill="#ffd36b"/><path d="M28 38h9v13h-9Z" fill="#2457c5"/><path d="M6 50h52c-6 8-15 12-26 12S12 58 6 50Z" fill="#7ed957"/>')},ji={batu:Ye(nM),panel:Ye(iM),bus:Ye(Kv),pemadam:Ye(Qv),ekskavator:Ye(tM),lampu:Ye(eM),main:Ye('<circle cx="32" cy="32" r="30" fill="#2457c5"/><path d="M25 18l22 14-22 14Z" fill="#fff"/>'),honk:Ye('<path d="M8 25h12l20-14v42L20 39H8Z" fill="#7a3fc0"/><path d="M47 22q8 10 0 20M53 14q15 18 0 36" stroke="#7a3fc0" stroke-width="5" fill="none" stroke-linecap="round"/>'),semprot:Ye('<path d="M32 4C22 22 14 32 14 42a18 18 0 0 0 36 0C50 32 42 22 32 4Z" fill="#2f9bff"/><path d="M23 42q1 9 9 11" stroke="#fff" stroke-width="5" fill="none" stroke-linecap="round"/>'),angkat:Ye('<rect x="16" y="30" width="32" height="28" rx="6" fill="#ffc928" stroke="#7a5300" stroke-width="3"/><path d="M32 2l13 15h-8v10H27V17h-8Z" fill="#2457c5"/>'),jump:Ye('<path d="M32 4l15 17H39v11H25V21H17Z" fill="#2457c5"/><circle cx="32" cy="42" r="7" fill="#ff8c1f"/><path d="M22 60q10-16 20 0" stroke="#2457c5" stroke-width="6" fill="none" stroke-linecap="round"/><path d="M8 58h10M46 58h10" stroke="#2457c5" stroke-width="4" stroke-linecap="round"/>'),enter:Ye(wp+'<path d="M32 16L23 6h6V0h6v6h6Z" fill="#2457c5"/>'),exit:Ye('<g transform="translate(-6 8) scale(.8)">'+wp+'</g><circle cx="49" cy="10" r="8" fill="#ff8c1f"/><path d="M49 20v16M49 36l-7 12M49 36l8 12M40 28h18" stroke="#2457c5" stroke-width="5" fill="none" stroke-linecap="round"/>'),launch:Ye(Ap),rocket:Ye(Ap)};var we={nx:0,nz:0,x:0,z:0,n:!1};function Zu(i,t,e,n){if(n.mati)return!1;let s=jt(i,n.x0,n.x1),r=jt(t,n.z0,n.z1),a=i-s,o=t-r,l=a*a+o*o;if(l>=e*e)return!1;if(l>1e-8)l=Math.sqrt(l),we.nx=a/l,we.nz=o/l,we.x=s+we.nx*e,we.z=r+we.nz*e;else{let c=i-n.x0,u=n.x1-i,h=t-n.z0,f=n.z1-t,d=Math.min(c,u,h,f);we.nx=d===c?-1:d===u?1:0,we.nz=we.nx?0:d===h?-1:1,we.x=we.nx?we.nx<0?n.x0-e:n.x1+e:i,we.z=we.nz?we.nz<0?n.z0-e:n.z1+e:t}return!0}var Ks=4,Vl=3,sM=[];function Ep(i){let t=new Map;for(let e of i)for(let n=Math.floor((e.x0-Vl)/Ks);n<=Math.floor((e.x1+Vl)/Ks);n++)for(let s=Math.floor((e.z0-Vl)/Ks);s<=Math.floor((e.z1+Vl)/Ks);s++){let r=n*4096+s,a=t.get(r);a||t.set(r,a=[]),a.push(e)}return(e,n)=>t.get(Math.floor(e/Ks)*4096+Math.floor(n/Ks))||sM}var ua=(i,t)=>b.zona.sel(i,t);function pi(i,t,e){let n=b.zona.tanah(i,t);for(let s of ua(i,t))!s.mati&&s.y1>n&&s.y0===0&&s.y1<=e+.55&&i>s.x0-.3&&i<s.x1+.3&&t>s.z0-.3&&t<s.z1+.3&&(n=s.y1);return n}function ha(i,t){let e=b.zona.fisika.lowong;if(Math.abs(i)>e||Math.abs(t)>e)return!1;for(let n of ua(i,t))if(!n.mati&&n.y0<1.5&&n.y1>.5&&i>n.x0-.55&&i<n.x1+.55&&t>n.z0-.55&&t<n.z1+.55)return!1;return!0}var Cp="zkea_kota";var Ip=i=>Number.isInteger(i)&&i>=0&&i<=9999,Qs,Ri,Ju;function Rp(i){let t={};if(i&&typeof i=="object"&&!Array.isArray(i))for(let e of Object.keys(i))Ip(i[e])&&e!=="__proto__"&&(t[e]=i[e]);return t}function Hl(){Ri={},Ju=!0;try{let i=JSON.parse(localStorage.getItem(Cp));i&&typeof i=="object"&&!Array.isArray(i)&&(Ri=i)}catch{}return typeof Ri.v=="number"&&Ri.v>1&&(Ju=!1),Qs={stiker:Array.isArray(Ri.stiker)?Ri.stiker.filter((i,t,e)=>Ip(i)&&i<4&&e.indexOf(i)===t):[],misi:Rp(Ri.misi),bulan:Rp(Ri.bulan)},Qs}var Ci=()=>Qs||Hl();function $u(){if(Ju)try{localStorage.setItem(Cp,JSON.stringify({...Ri,v:1,stiker:Qs.stiker,misi:Qs.misi,bulan:Qs.bulan}))}catch{}}function Pp(i,t){let e=Ci();e.misi[i]=Math.min(9999,(e.misi[i]||0)+1),t>=0&&t<4&&!e.stiker.includes(t)&&e.stiker.push(t),$u()}var L={fase:"sepi",def:null,bag:null,langkah:null,i:-1,st:null,t:0,n:0,wrong:0,help:0,idle:0,lama:0,jeda:0,kunci:0,diam:!1,tahan:!1,bawa:!1,umur:0,mandek:0,dekat:0,tuju:null,salah:0,antar:!1,contoh:0,tolong:0,mag:0,puji:null,lamaJeda:0,berikut:0,lolos:!1,paksa:0,dihitung:!1,bintang:0,jarak:"",par:null,ajak:null},Ii=()=>T.sayT>0||!!T.queue,Ku=i=>Math.floor(Math.random()*i),Rn=i=>Math.hypot(P.x-i.x,P.z-i.z);function Lp(i){let t={x:0,z:0,h:0,speed:0},e={...i,Bld:Pt,ucap(n,s="",r=2){Gt(n,s,r)},nada:Se,bunyi:n=>b.hooks.sound(n),partikel(n,s,r,a,o,l,c,u,h,f){b.parts.emit(n,s,r,a,o,l,c,u,h,f)},kembangApi(n,s,r){for(let a=0;a<24;a++){let o=a*jn/24,l=3+a%3;b.parts.emit(["#ffd21f","#ff6b9d","#35b4ff","#7ed957","#ff8c1f"][a%5],n,s,r,Math.cos(o)*l,2+Math.random()*4,Math.sin(o)*l,.24,1.3,8)}},acak:Ku,angkaDekat(n,s){let r=[n-1,n+1,n-2,n+2,n+3,n-3].filter(o=>o>=1&&o<=5).slice(0,s-1),a=[n,...r];for(let o=a.length-1;o>0;o--){let l=Ku(o+1),c=a[o];a[o]=a[l],a[l]=c}return a.map(o=>({n:o}))},posisi(){let n=T.kend;return t.x=P.x,t.z=P.z,t.h=n?n.st.heading:P.yaw,t.speed=n?n.st.speed:Math.hypot(P.vx,P.vz),t},kendaraan:n=>b.zona.kendaraan.find(s=>s.id===n),naik:(n,s)=>Dp(e.kendaraan(n),s),turun:(n,s,r)=>Xl(n,s,r),waktu:()=>T.t,bicara:Ii,dorong:()=>L.mag,lihat:(n,s=0,r=0)=>{at.lihat=n,at.ox=s,at.oz=r},arahKamera:()=>at.yaw,lampu:pa};return e}function Dp(i,t){i.kotak&&(i.kotak.mati=!0),t&&Object.assign(i.st,{x:t.x,z:t.z,heading:t.h,speed:0,spin:0,roll:0,pitch:0,steer:0}),T.mode="car",T.kend=i,T.actLock=.6,T.cut=!0,P.x=i.st.x,P.z=i.st.z,P.y=0,P.vx=P.vy=P.vz=0,P.yaw=at.yaw=i.st.heading,b.ui.horn.hidden=!0}function Xl(i=P.x,t=P.z,e=P.yaw){let n=T.kend;n&&ps(n),T.mode="walk",T.kend=null,T.actLock=.6;for(let s=0;s<12;s+=.7)for(let r=0;r<12;r++){let a=r*jn/12,o=i+Math.sin(a)*s,l=t+Math.cos(a)*s;if(ha(o,l)){s=99,i=o,t=l;break}}P.x=i,P.z=t,P.y=pi(i,t,.5),P.yaw=e,P.vx=P.vy=P.vz=0,P.grounded=!0,T.cut=!0,xs(),b.ui.horn.hidden=!0}function Np(i,t){let e=new Pt,n=new pe({vertexColors:!0});e.cyl("#ffffff",0,-.62,0,1.15,1.15,.14,18),e.torus("#ffc928",0,-.55,0,1.15,.16,Math.PI/2,0,jn,18),e.cone("#ffc928",0,-1.15,0,.45,.7,8),t.penanda.bentuk&&t.penanda.bentuk(e);let s=new Wt(e.geometry(!0),n),r=s.geometry.attributes.position;for(let o=0;o<r.count;o++)r.getY(o)<-.75&&r.setY(o,-2.3-r.getY(o));n.side=2,s.computeBoundingSphere&&s.computeBoundingSphere();let a=new ae;return a.add(s),a.position.set(t.penanda.x,3.4,t.penanda.z),i.tambah(a),a}function kp(){if(L.fase!=="sepi"||T.mode==="rocket"||P.y>1.5||T.mode==="car"&&Math.abs(T.kend.st.speed)>3)return null;let i=null,t=3.2;for(let e of b.zona.misi){let n=Rn(e.penanda);if(L.jarak===e.id){n>6&&(L.jarak="");continue}n<t&&(i=e,t=n)}return L.ajak=i,i}function Up(i){if(L.fase!=="sepi"||!i)return;let t=b.zona;T.mode==="car"&&Xl(T.kend.st.x,T.kend.st.z);for(let e of t.kendaraan)e.bebas&&ps(e);if(Object.assign(L,{fase:"main",def:i,bag:t.bag[i.id],i:-1,t:0,wrong:0,help:0,idle:0,lama:0,jeda:0,diam:!1,tahan:!1,par:null,tolong:0,puji:null,mag:0}),T.dalamMisi=!0,T.queue=null,T.sayT=0,T.hello=null,T.left=null,on(),t.misiMulai&&t.misiMulai(i),i.kendaraan){let e=t.kendaraan.find(n=>n.id===i.kendaraan);i.par&&(L.par=e.par,e.par={...e.par,...i.par}),Dp(e,i.mulai)}else Xl(i.mulai.x,i.mulai.z,i.mulai.h);L.langkah=i.siapkan(Ku,t.alat,L.bag),Se(520,.15,"triangle",.16,780),Se(780,.2,"triangle",.16,1040,.16),Fp()}function Fp(){let i=L.langkah[++L.i];if(L.jeda=0,!i)return cM();L.st=i,L.t=0,L.n=0,L.help=0,L.idle=0,L.lama=0,L.diam=!1,L.bawa=!1,L.lolos=!1,L.paksa=0,L.dihitung=!1,Object.assign(L,{umur:0,mandek:0,dekat:1/0,tuju:null,salah:0,antar:!1,contoh:0,berikut:i.awal!==void 0?i.awal:1.4}),at.lihat=null,at.ox=at.oz=0,pa(""),i.saatMulai&&i.saatMulai(b.zona.alat,L.bag),i.say&&(Gt(i.say,i.text,2),T.hintSay=i.say),da({ronde:i.ronde||1,dari:L.langkah.reduce((t,e)=>Math.max(t,e.ronde||1),1)}),i.jenis==="pilih"?(L.kunci=T.t+.5,Cn(i.opsi,Qu)):Cn(null)}function Zi(){let i=L.st;i.saatSelesai&&i.saatSelesai(b.zona.alat,L.bag),L.puji=i.puji||null,L.lamaJeda=0,L.antar=!1,L.contoh=0,L.puji&&i.jenis==="pilih"&&Op(),Cn(null),L.diam=!0,L.tahan=!1,Bt.tahan=!1,L.jeda=i.sesudah!==void 0?i.sesudah:i.puji?1.8:.5,L.st=null}function Op(){Gt(L.puji.say,L.puji.text,3),L.puji=null}function Wl(i){i&&(L.wrong++,L.salah++),L.help=Math.min(3,L.help+1),L.idle=0,L.st.jenis!=="tahan"&&(L.lama=0);let t=L.st,e=t.bantu&&t.bantu[L.help-1],n=i&&t.jenis==="pilih"?3:2;e?Gt(e.say||e,e.text||t.text,n):Gt(t.say,t.text,n),t.jenis==="pilih"&&L.help>=3&&ql(t.opsi.findIndex(s=>s.n===t.benar)),T.demo=4}function Qu(i){let t=L.st;L.fase!=="main"||!t||t.jenis!=="pilih"||b.paused||T.t<L.kunci||!t.opsi[i]||(L.kunci=T.t+.9,L.idle=0,T.idle=0,t.opsi[i].n===t.benar?(b.hooks.sound("correct"),Zi()):(b.hooks.sound("wrong"),Hp(i),t.saatSalah&&t.saatSalah(i,b.zona.alat,L.bag),Wl(!0)))}function _s(i){L.tahan=i,i&&(L.idle=0)}function zp(i,t){if(L.fase==="sepi")return;L.mag=t;let e=b.zona.alat,n=L.def;if(L.fase==="pesta"){L.t+=i,L.n-=i,L.n<=0&&(L.n=.6,e.kembangApi(P.x+(Math.random()-.5)*7,4+Math.random()*2,P.z+(Math.random()-.5)*7),Se(660,.28,"square",.05,880),Se(880,.28,"square",.05,660,.29)),n.pesta&&n.pesta(i,L.t,e,L.bag),L.t>=4&&Bp();return}n.langkah&&n.langkah(i,e,L.bag);let s=L.st;if(!s){L.jeda-=i,L.lamaJeda+=i;let a=!Ii()||L.lamaJeda>10;L.puji?a&&(Op(),L.lamaJeda=0):L.jeda<=0&&a&&Fp();return}if(L.t+=i,s.langkah&&s.langkah(i,e,L.bag),t&&!L.diam?L.idle=0:L.idle+=i,s.jenis!=="hitung"&&s.jenis!=="tunggu"&&aM(i,s))return;let r=e.posisi().speed;switch(s.jenis){case"pergi":{let a=Rn(s)<=(s.r||3.5);if(L.diam=a&&s.rem!==!1,a&&(s.rem===!1||Math.abs(r)<1.5))return Zi();break}case"hitung":{L.diam=!0,L.idle=0;let a=s.jeda||1.1;if(L.t<L.berikut||Ii()&&L.t<L.berikut+8)return;if(L.n<s.n){let o=L.n++;L.berikut=L.t+a,s.tiap&&s.tiap(o,e,L.bag);let l=Zn[(s.dari||0)+o];nr(String((s.dari||0)+o+1)),di(l+"!",l+"!",3),Se(520+o*80,.2,"square",.08)}else return Zi();return}case"pilih":L.diam=!0;break;case"tahan":{let a=s.x===void 0||Rn(s)<=(s.r||4);L.diam=a&&s.x!==void 0;let o=(L.tahan||L.contoh>0)&&a;if(o&&(L.lama+=i,L.idle=0),s.tiap&&s.tiap(jt(L.lama/s.lama,0,1),o,i,e,L.bag),L.lama>=s.lama)return Zi();break}case"antar":{let a=s.r||3,o=e.posisi().h;if(!L.bawa)L.lolos?Rn(s.benda)>a+1&&(L.lolos=!1):Rn(s.benda)<=a&&(L.bawa=!0,L.idle=0,s.ambil&&s.ambil(e,L.bag));else{s.bawa&&s.bawa(P.x,P.z,o,e,L.bag);let l=s.tujuan.find(c=>Rn(c)<=a);if(!l||l.warna!==s.benda.warna&&(L.antar||Rn(l)>a*.5&&Math.abs(e.posisi().speed)>.5))L.paksa=0;else{if(l.warna===s.benda.warna)return s.taruh&&s.taruh(l,e,L.bag),Zi();L.paksa||(L.paksa=1,L.bawa=!1,L.lolos=!0,b.hooks.sound("wrong"),s.kembali&&s.kembali(l,e,L.bag),s.saatSalah&&s.saatSalah(l,e,L.bag),Wl(!0))}}break}case"patuh":{let a=Rn(s.garis)<=(s.garis.r||3.5),o=s.boleh(e,L.bag);if(a?o&&(L.lolos=!0):(L.paksa=0,L.dihitung=!1,L.tunggu=!1),L.diam=a&&!L.lolos&&!o,L.diam&&t&&!L.antar&&(L.paksa+=i,L.paksa>1.5&&!L.dihitung&&(L.dihitung=!0,s.saatSalah&&s.saatSalah(e,L.bag),Wl(!0))),L.diam&&(L.idle=0),L.lolos&&Rn(s)<=(s.r||3.5))return Zi();break}case"tunggu":{if(s.diam!==!1&&(L.diam=!0),L.idle=0,(s.sampai?s.sampai(e,L.bag):L.t>=s.t)&&(!Ii()||L.t>15))return Zi();break}}L.lama+=s.jenis==="pergi"||s.jenis==="antar"?i:0,(L.idle>12||L.lama>30&&(s.jenis==="pergi"||s.jenis==="antar"))&&Wl(!1)}function rM(i){return i.jenis==="pergi"?i:i.jenis==="antar"?L.bawa?i.tujuan.find(t=>t.warna===i.benda.warna):i.benda:i.jenis==="patuh"?L.lolos?i:i.henti||i.garis:i.jenis==="tahan"&&i.x!==void 0&&Rn(i)>(i.r||4)?i:null}function aM(i,t){let e=rM(t),n=!!e;if(n){L.tuju!==e&&(L.tuju=e,L.dekat=1/0);let r=Rn(e);r<L.dekat-2&&(L.dekat=r,L.mandek=0)}t.jenis==="patuh"&&L.diam?L.mandek=0:(L.mandek+=i,L.umur+=i);let s=t.jenis==="pilih";if(L.help<3&&(L.salah>=2||L.mandek>=20||L.umur>=(n?20:25))){L.help=3;let r=t.bantu&&t.bantu[2];Gt(r?r.say||r:t.say,r&&r.text||t.text,2),s&&ql(t.opsi.findIndex(a=>a.n===t.benar))}if(n)!L.antar&&(L.salah>=3||L.mandek>=40||L.umur>=26)&&(L.antar=!0,L.tolong++,Gt("Tara bantu antar, pelan-pelan.","\u2728 Dibantu Tara",2)),L.antar&&lM(i,e);else{if(!L.contoh&&(L.salah>=3||L.umur>=(L.salah||L.lama?30:45))){L.contoh=3.5,L.tolong++;let r=t.bantu&&t.bantu[2];Gt(s?"Tara contohkan. "+(r?r.say||r:""):"Tara bantu semprot.","\u2728 Dibantu Tara",3),s&&ql(t.opsi.findIndex(a=>a.n===t.benar))}if(s&&L.contoh&&(L.contoh-=i)<=0)return Zi(),!0}return!1}var oM={x:0,z:0};function lM(i,t){let e=T.mode==="car",n=e?T.kend.st:null,s=Rn(t);if(e&&(n.speed=0,at.lihat=n.heading),s<.4)return;let r=e&&b.zona.antar?b.zona.antar(P.x,P.z,t,oM):t,a=r.x-P.x,o=r.z-P.z,l=Math.hypot(a,o)||1,c=Math.min((e?7:3.2)*i,l),u=Math.atan2(a,o),h=e?n.heading:P.yaw,f=h+jt(qe(u-h),-4*i,4*i);P.x+=a/l*c,P.z+=o/l*c,e?(n.x=P.x,n.z=P.z,n.heading=f):(P.yaw=f,P.grounded&&(P.y=pi(P.x,P.z,.5)),P.vx=P.vz=0)}function cM(){let i=L.def;Object.assign(L,{fase:"pesta",st:null,t:0,n:0,diam:!0,help:0}),L.bintang=L.wrong===0?3:L.wrong<=2?2:1,Pp(i.id,i.stiker),b.zona.stiker?b.zona.stiker(i):(er(Ci().stiker,i.stiker),b.hooks.bintang(i.bintang,L.bintang)),b.hooks.sound("win"),Cn(null),pa(""),at.lihat=null,at.ox=at.oz=0,T.queue=null,T.sayT=0,L.puji=null,L.antar=!1,i.selesai&&Gt(i.selesai.say,i.selesai.text,3),T.wave=4}function Bp(i){if(L.fase==="sepi")return;let t=L.def,e=b.zona,n=e.kendaraan.find(s=>s.id===t.kendaraan);at.lihat=null,at.ox=at.oz=0,pa(""),L.antar=!1,L.puji=null,L.fase="sepi",L.st=null,L.diam=!1,L.tahan=!1,Bt.tahan=!1,L.jarak=t.id,t.bereskan&&t.bereskan(e.alat,L.bag),T.mode==="car"&&Xl(T.kend.st.x,T.kend.st.z),n&&ps(n),L.par&&(n.par=L.par,L.par=null),T.dalamMisi=!1,e.misiUsai&&e.misiUsai(t),da(null),Cn(null),i||on(),L.def=L.bag=L.langkah=null}function fa(i){L.fase!=="sepi"&&(i||(T.queue=null,T.sayT=0),Bp(i),i||Gt("Oke, sudah dulu. Kamu bisa main lagi kapan saja.","\u{1F44B} Selesai!",3))}function tr(){L.jarak="",L.ajak=null}function Gp(i){let t=L.st;if(i.tampil=!1,L.fase!=="main"||!t)return i;let e=t.tunjuk||null;return!e&&(t.jenis==="pergi"||t.jenis==="tahan"&&t.x!==void 0||t.jenis==="patuh")&&(e=t),t.jenis==="antar"&&(e=L.bawa?L.help>=3||t.tunjukBenar?t.tujuan.find(n=>n.warna===t.benda.warna):null:t.benda),e&&(i.x=e.x,i.z=e.z,i.y=e.y||4.6,i.tampil=!(L.diam&&t.jenis!=="patuh")),i}function Vp(){if(L.fase==="sepi")return null;let i=L.st;return{id:L.def.id,fase:L.fase,step:L.i,round:i?i.ronde||1:0,wrong:L.wrong,help:L.help,jenis:i?i.jenis:"",diam:L.diam,target:i?i.jenis==="antar"?L.bawa?i.tujuan.find(t=>t.warna===i.benda.warna):i.benda:i.x!==void 0?{x:i.x,z:i.z}:null:null,benar:i&&i.jenis==="pilih"?i.opsi.findIndex(t=>t.n===i.benar):-1,bintang:L.fase==="pesta"?L.bintang:0,tolong:L.tolong,panah:i&&i.tunjuk?{x:i.tunjuk.x,z:i.tunjuk.z}:null}}var ma=()=>window.matchMedia&&matchMedia("(hover:hover) and (pointer:fine)").matches;function Xp(i){let t=e=>i.querySelector(e);b.ui={stage:i,view:t("#kotaView"),stars:t("#kotaStars"),say:t("#kotaSay"),sayText:t("#kotaSayText"),joy:t("#kotaJoy"),knob:t("#kotaJoy i"),finger:t("#kotaFinger"),act:t("#kotaAct"),skip:t("#kotaSkip"),horn:t("#kotaHorn"),fade:t("#kotaFade"),big:t("#kotaBig"),stiker:t("#kotaStiker"),keluar:t("#kotaKeluar"),ronde:t("#kotaRonde"),pilih:t("#kotaPilih"),lampu:t("#kotaLampu")},ir={misi:"",stiker:""}}function Yl(i,t){b.ui.stars.innerHTML=i,b.ui.stars.setAttribute("aria-label",t)}var Wp={jump:"Lompat",enter:"Naik mobil",exit:"Turun dari mobil",launch:"Masuk roket",rocket:"Roket terbang",misi:"Main misi",honk:"Klakson",semprot:"Semprot air, tahan",angkat:"Angkat"},ir={misi:"",stiker:""};function th(){let i=b.ui,t=!(T.mode==="rocket"&&T.rk.canSkip);i.skip.hidden!==t&&(i.skip.hidden=t);let e=T.mode==="rocket"?"rocket":T.action,n=e==="misi"?L.ajak.ikon:e==="tahan"?L.st.ikon||"semprot":e,s=e==="misi"?"misi-"+n:n;i.act.dataset.k!==s&&(i.act.dataset.k=s,i.act.innerHTML=e==="misi"?ji[n]+'<i class="kota-main" aria-hidden="true">'+ji.main+"</i>":ji[n],i.act.setAttribute("aria-label",e==="misi"?"Main misi":Wp[n]||Wp.jump))}function er(i,t){let e=i.join()+":"+t;ir.stiker!==e&&(ir.stiker=e,b.ui.stiker.innerHTML=Tp.map((n,s)=>`<span class="${i.includes(s)?"ada":""}${s===t?" baru":""}">${i.includes(s)?ji[n]:""}</span>`).join(""),b.ui.stiker.setAttribute("aria-label",`${i.length} dari 4 stiker`))}function qp(i,t){ir.stiker="",b.ui.stiker.innerHTML=i,b.ui.stiker.setAttribute("aria-label",t)}function da(i){let t=i?i.ronde+"/"+i.dari:"";ir.misi!==t&&(ir.misi=t,b.ui.stage.classList.toggle("misi",!!i),b.ui.keluar.hidden=!i,b.ui.ronde.hidden=!i,i&&(b.ui.ronde.innerHTML=Array.from({length:i.dari},(e,n)=>`<i class="${n<i.ronde?"isi":""}"></i>`).join(""),b.ui.ronde.setAttribute("aria-label",`Ronde ${i.ronde} dari ${i.dari}`)))}var hM=[[],[[2,2]],[[1,1],[3,3]],[[1,1],[2,2],[3,3]],[[1,1],[3,1],[1,3],[3,3]],[[1,1],[3,1],[2,2],[1,3],[3,3]]],fM=i=>'<svg viewBox="0 0 40 40" aria-hidden="true">'+(hM[i]||[]).map(([t,e])=>`<circle cx="${t*10}" cy="${e*10}" r="4.6" fill="#2457c5"/>`).join("")+"</svg>";function Cn(i,t,e){let n=b.ui.pilih;n.className=e||"",n.textContent="",n.hidden=!i,b.ui.stage.classList.toggle("memilih",!!i),i&&i.forEach((s,r)=>{let a=document.createElement("button"),o=!s.ikon&&!s.svg&&typeof s.n=="number";a.type="button",a.className="kota-balon",a.innerHTML=s.svg?s.svg:s.ikon?ji[s.ikon]:o?fM(s.n)+"<b></b>":"<b></b>";let l=a.querySelector("b");l&&(l.textContent=o?s.n:s.label||""),a.setAttribute("aria-label",s.label||String(s.n)),s.warna&&(a.style.borderColor=s.warna),a.addEventListener("pointerdown",c=>{c.preventDefault(),c.stopPropagation(),b.hooks.audio(),t(r)}),a.addEventListener("click",c=>{c.detail||t(r)}),n.appendChild(a)})}function pa(i){let t=b.ui.lampu;!t||t.dataset.nyala===i||(t.dataset.nyala=i,t.hidden=!i,b.ui.stage.classList.toggle("berlampu",!!i),i&&t.setAttribute("aria-label","Lampu "+i))}function Hp(i){let t=b.ui.pilih.children[i];t&&(t.classList.remove("goyang"),t.offsetWidth,t.classList.add("goyang"))}function ql(i){let t=b.ui.pilih.children[i];t&&t.classList.add("sorot")}function on(){let i=b.ui.fade;i.classList.remove("go"),i.offsetWidth,i.classList.add("go")}function nr(i){let t=b.ui.big;t.textContent=i,t.classList.remove("go"),t.offsetWidth,t.classList.add("go")}var dM={bg:"#cdefff",senja:"#6a4fb8",malam:"#0b1035"},Yp={id:"kota",siapkan:ku,buat(i,t){let e=t||Gd(i.lembut,i.lambert),n=Hd(i.lambert),s=qd(Ul.length),r=Ul.map(()=>i.bayang.ambil()),a=new ue,o=new ae,l={id:"mobil",mesh:n,st:Qe,rumah:{x:4.2,z:5.6,h:Math.PI},bebas:!0,par:aa.mobil,slot:1},c=(M,S,p,E)=>({id:M,mesh:S,st:Fl(),rumah:{x:p,z:E,h:Math.PI/2},bebas:!1,par:aa[M],kotak:e.parkir[M],slot:i.bayang.ambil()}),u=[l,c("bus",Qd(i.lambert),-13,-27.6),c("pemadam",tp(i.lambert),13.2,-27.6),c("ekskavator",ep(i.lambert),-26.5,26.5)];o.add(e.sky,e.group,s,...u.map(M=>M.mesh.g));let h=0,f=!1,d=0,m={x:0,y:0,z:0,tampil:!1};function y(){let M=ma()?"Tekan tombol panah":"Geser jarimu";switch(T.goal){case"stars":return T.got?["Cari bintang lagi! Ikuti panah.","\u2B50 Cari bintang!"]:[`Ayo cari bintang! ${M}, ikuti panah kuning.`,"\u2B50 Cari bintang!"];case"car":return["Ayo naik mobil merah! Ikuti panah.","\u{1F697} Naik mobil!"];case"rocket":return T.mode==="car"?["Jalan ke roket, yuk! Ikuti panah.","\u{1F680} Ke roket!"]:["Ayo ke roket besar! Ikuti panah.","\u{1F680} Ke roket!"];default:return["Hebat! Sekarang bebas jalan-jalan.","\u{1F389} Bebas main!"]}}function x(M){let S=T.got<5?"stars":T.drove?T.launched?T.got<10?"stars":"free":"rocket":"car";if(S!==T.goal&&(T.goal=S,M)){let[p,E]=y();Gt(p,E)}}function g(){let M=T.got>=5?T.drove?T.launched?3:2:1:0;M>d&&(d=M,b.hooks.bintang("kota_0",M))}function _(){Yl(T.got<5?"<b>"+"\u2605".repeat(T.got)+"</b>"+"\u2605".repeat(5-T.got):`<b>\u2605</b> ${T.got}`,`${T.got} bintang`)}function R(M){for(let S=0;S<T.stars.length;S++){let p=T.stars[S];if(!p.got&&T.mode!=="rocket"&&!T.dalamMisi){let k=T.mode==="car"?2.3:1.35;if((P.x-p.x)**2+(P.z-p.z)**2<k*k&&Math.abs(P.y+1-p.y)<2.2){p.got=!0,p.pop=.5,T.got++,b.hooks.sound("correct");for(let z=0;z<14;z++)b.parts.emit(z%2?"#ffd21f":"#fff",p.x,p.y,p.z,Math.cos(z*.9)*3.5,1+Math.random()*4,Math.sin(z*.9)*3.5,.2,.7,7);_();let I=Zn[T.got-1]+"!";if(T.got===5){x(!1);let[z,V]=y();Gt(`${I} Hebat! ${z}`,V)}else T.got===10?(Gt(`${I} Semua bintang sudah terkumpul! Luar biasa!`,"\u{1F31F} Semua!"),b.hooks.sound("win"),x(!1)):(Gt(I,"\u2B50 "+T.got,1),T.hintSay=y()[0]);g()}}p.pop>0&&(p.pop-=M);let E=p.got?T.dalamMisi?0:Math.max(0,p.pop)*3:1;a.position.set(p.x,p.y+Math.sin(T.t*2.4+S)*.18+(p.got?(.5-p.pop)*3:0),p.z),a.rotation.set(0,T.t*2+S,0),a.scale.setScalar(E),a.updateMatrix(),s.setMatrixAt(S,a.matrix),b.blobs.set(r[S],p.x,p.y-1.02,p.z,p.got||T.dalamMisi?0:1.2)}s.instanceMatrix.needsUpdate=!0}function v(M){let S=!T.dalamMisi&&Math.abs(P.x-ia.x)<3.1&&Math.abs(P.z-ia.z)<ia.half&&T.mode!=="rocket";if(S){f||(Gt(T.mode==="car"?"Byur byur! Mobilnya dicuci!":"Hihi, basah! Ini tempat cuci mobil.","\u{1FAE7} Cuci cuci!",1),Se(900,.5,"sine",.06,1500));for(let p=0;p<2;p++)b.parts.emit(p?"#fff":"#bfeaff",P.x+(Math.random()-.5)*4,3.4,P.z+(Math.random()-.5)*3,0,-3,0,.14+Math.random()*.2,.8,3)}else f&&(h=2.5);f=S,h>0&&(h-=M,Math.random()<M*14&&b.parts.emit(Math.random()<.5?"#fff":"#fff29a",P.x+(Math.random()-.5)*3,.6+Math.random()*1.8,P.z+(Math.random()-.5)*3,0,.8,0,.15,.5))}return{id:"kota",grup:o,padat:e.solids,lis:e.eaves,pudar:e.faders,fisika:{gravitasi:25,lompat:9.2,laju:6.4,batas:Od,tepi:35.5,pagar:Js,lowong:31.6,amanBatas:30,aman:{x:0,z:12}},tanah:(M,S)=>(M-ui.x)**2+(S-ui.z)**2<32?.22:0,langit:{...dM,dekat:60,jauh:170,kubah:e.sky},mulai:{x:0,z:11,yaw:Math.PI},landasan:{x:ui.x,z:ui.z,turun:6.4,parkir:{x:9.4,z:-21.8,h:-Math.PI/2}},jalan:{pusat:ds,sudut:Yi},antar:Uh,kendaraan:u,misi:vp,sapaan:zd,tercebur:{say:"Byur! Ayo kembali ke kota.",text:"\u{1F4A6} Byur!"},sesi(){let M=T.ingat.kota;T.stars=M?M.stars:Ul.map(([S,p,E])=>({x:S,y:E+1.1,z:p,got:!1,pop:0})),T.goal=M?M.goal:"stars",d=M?M.savedStars:0,h=0,f=!1,_(),er(Ci().stiker)},keluar(){T.ingat.kota={stars:T.stars,goal:T.goal,savedStars:d}},misiMulai(M){s.visible=!1,M.id==="pemadam"&&e.tiang(!1)},misiUsai(){s.visible=!0,e.tiang(!0),_()},halo(){return{say:ma()?"Halo! Ayo cari bintang! Tekan tombol panah. Spasi untuk lompat.":"Halo! Ayo cari bintang! Geser jarimu untuk jalan.",text:"\u2B50 Cari bintang!",boleh:()=>!T.got}},langkah(M){R(M),v(M)},gambar(M){e.tick(M)},tampil(M){o.visible=M},sudahNyetir(){x(!0),g()},meluncur(){x(!1),g()},pulang(){x(!1),g()},petunjuk(){let[M,S]=y();return{say:M,text:S}},tujuan(){let M=m;if(M.tampil=T.mode!=="rocket",T.goal==="stars"){let S=1e9;M.x=M.y=M.z=0;for(let p of T.stars)if(!p.got){let E=(p.x-P.x)**2+(p.z-P.z)**2;E<S&&(S=E,M.x=p.x,M.z=p.z,M.y=p.y+1.7)}}else T.goal==="car"?(M.x=Qe.x,M.z=Qe.z,M.y=4,M.tampil=M.tampil&&T.mode!=="car"):T.goal==="rocket"?(M.x=ui.x,M.z=ui.z,M.y=11.6):M.tampil=!1;return M},lepas(){}}}};function sr(){let i=new Set,t=e=>{if(!e.userData.inti){i.add(e);for(let n of["map","alphaMap","emissiveMap"])e[n]&&!e[n].userData.inti&&i.add(e[n])}};return{pakai(e){return i.add(e),e},pohon(e){return e.traverse(n=>{if(!n.userData.inti){if(n.geometry&&i.add(n.geometry),n.material)for(let s of[].concat(n.material))t(s);n.isInstancedMesh&&i.add(n)}}),e},lepas(){for(let e of i)e.dispose();i.clear()},get jumlah(){return i.size}}}function jl(i,t,e){let n=new We(i,t,e),s=new ue,r=new Array(e).fill(!1),a=new Et;n.instanceMatrix.setUsage(An),n.frustumCulled=!1,s.rotation.order="YXZ";let o=0,l=(c,u,h,f,d,m,y,x)=>{s.position.set(u,h,f),s.rotation.set(y,d,x),s.scale.setScalar(m),s.updateMatrix(),n.setMatrixAt(c,s.matrix),n.instanceMatrix.needsUpdate=!0};for(let c=0;c<e;c++)l(c,0,-9,0,0,0,0,0);return n.visible=!1,{mesh:n,ambil(){let c=r.indexOf(!1);return c>=0&&(r[c]=!0,o++,n.visible=!0),c},taruh(c,u,h,f,d=0,m=1,y=0,x=0){l(c,u,h,f,d,m,y,x)},warna(c,u){n.setColorAt(c,a.set(u)),n.instanceColor.needsUpdate=!0},lepas(c){r[c]&&(r[c]=!1,l(c,0,-9,0,0,0,0,0),--o||(n.visible=!1))},kosong(){for(let c=0;c<e;c++)this.lepas(c)}}}function nh(i,t,e,n,s,r){let a=b.zona.occ,o=1;for(let l=0;l<a.length;l++){if(a[l].mati)continue;let c=Jl(a[l],i,t,e,n-i,s-t,r-e,.1,o);c>0&&(o=c)}return o}function Jl(i,t,e,n,s,r,a,o,l){let c=0,u=l;if(Math.abs(s)<1e-6){if(t<i.x0-o||t>i.x1+o)return 0}else{let h=(i.x0-o-t)/s,f=(i.x1+o-t)/s;if(h>f){let d=h;h=f,f=d}h>c&&(c=h),f<u&&(u=f)}if(Math.abs(r)<1e-6){if(e<i.y0-o||e>i.y1+o)return 0}else{let h=(i.y0-o-e)/r,f=(i.y1+o-e)/r;if(h>f){let d=h;h=f,f=d}h>c&&(c=h),f<u&&(u=f)}if(Math.abs(a)<1e-6){if(n<i.z0-o||n>i.z1+o)return 0}else{let h=(i.z0-o-n)/a,f=(i.z1+o-n)/a;if(h>f){let d=h;h=f,f=d}h>c&&(c=h),f<u&&(u=f)}return c<=u?c:0}var pM=1.42,eh=[.45,-.45,.9,-.9,1.4,-1.4,2,-2,2.6,-2.6,an];function Zl(i,t,e){let n=-Math.sin(i),s=-Math.cos(i),r=e*Math.cos(t)+.4,a=b.zona.occ,o=t;for(let l=-1;l<=1;l++){let c=at.tx-s*l*.25,u=at.tz+n*l*.25;for(let h=0;h<a.length;h++){let f=a[h];if(f.mati||f.y1<=at.ty)continue;let d=0,m=r;if(Math.abs(n)<1e-6){if(c<f.x0-.2||c>f.x1+.2)continue}else{let _=(f.x0-.2-c)/n,R=(f.x1+.2-c)/n;if(_>R){let v=_;_=R,R=v}_>d&&(d=_),R<m&&(m=R)}if(Math.abs(s)<1e-6){if(u<f.z0-.2||u>f.z1+.2)continue}else{let _=(f.z0-.2-u)/s,R=(f.z1+.2-u)/s;if(_>R){let v=_;_=R,R=v}_>d&&(d=_),R<m&&(m=R)}if(d>m||f.y0>at.ty&&Math.atan((f.y0-at.ty)/Math.max(m,.1))>=t)continue;let y=Math.atan((f.y1+.35-at.ty)/Math.max(d,.35)),x=Math.acos(jt((d-.3)/e,0,1)),g=Math.min(pM,y,x);g>o&&(o=g)}}return o}function Pi(i,t,e,n){let s=b.camera,r=b.ghost,a=T.mode==="car",o=b.reduced?1:1.7,l=a?T.kend.st:null;at.gx=n?at.ox:at.gx+(at.ox-at.gx)*Pe(3,i),at.gz=n?at.oz:at.gz+(at.oz-at.gz)*Pe(3,i),at.tx+=(P.x+at.gx-at.tx)*(n?1:Pe(12,i)),at.tz+=(P.z+at.gz-at.tz)*(n?1:Pe(12,i)),at.ty+=(Math.max(0,P.y)+1.3-at.ty)*(n?1:Pe(5,i));let c=s.aspect<.8,u=(a?T.kend.par.kamJarak:8.4)*(c?1.12:1),h=a?T.kend.par.kamTunduk:b.zona.fisika.kamTunduk||.4;at.dist+=(u-at.dist)*(n?1:Pe(3,i));let f=0;if(t&&(f=-Math.sin(e)*t*(a?1.25*Math.min(1,Math.abs(l.speed)/4):.95),a&&(f+=jt(qe(l.heading-at.yaw)*2,-1.3,1.3)*Math.max(0,Math.cos(e))*Math.min(1,Math.abs(l.speed)/5))),Zl(at.yaw,h,at.dist)>h+.5){for(let S=0;S<eh.length;S++)if(Zl(at.yaw+eh[S],h,at.dist)<h+.3){f+=jt(eh[S]*1.5,-1.2,1.2);break}}at.lihat!==null&&(f=qe(at.lihat-at.yaw)*2.5),f=jt(f,-o,o),at.rate=n?0:at.rate+jt(f-at.rate,-6*i,6*i),at.yaw=qe(at.yaw+at.rate*i);let d=Math.max(Zl(at.yaw,h,at.dist),Zl(at.yaw+at.rate*.3,h,at.dist));at.pitch=n?d:at.pitch+jt((d-at.pitch)*Pe(d>at.pitch?9:1.8,i),-1.2*i,2.4*i);let m=Math.cos(at.pitch)*at.dist,y=at.tx-Math.sin(at.yaw)*m,x=at.ty+Math.sin(at.pitch)*at.dist,g=at.tz-Math.cos(at.yaw)*m;if(!n){let S=s.position,p=y-S.x,E=x-S.y,k=g-S.z,I=Math.hypot(p,E,k),z=33*i;if(I>z){let V=z/I;y=S.x+p*V,x=S.y+E*V,g=S.z+k*V}}let _=y-P.x,R=x-P.y-1.1,v=g-P.z,M=Math.hypot(_,R,v);if(M<4.5&&M>.01&&P.y>-.1){let S=4.5/M;y=P.x+_*S,x=P.y+1.1+R*S,g=P.z+v*S}s.position.set(y,x,g),s.lookAt(at.tx,at.ty+.45,at.tz),r.visible=nh(at.tx,at.ty,at.tz,y,x,g)<.9,r.visible&&(r.position.set(P.x,P.y+1.1,P.z),r.quaternion.copy(s.quaternion)),mM(i,n)}function mM(i,t){let e=b.camera.position,n=P.x,s=P.y+1,r=P.z,a=b.zona.pudar;for(let o=0;o<a.length;o++){let l=a[o],c=1;if(e.x>l.x0-1.2&&e.x<l.x1+1.2&&e.z>l.z0-1.2&&e.z<l.z1+1.2&&e.y>l.y0-1&&e.y<l.y1+1.2)c=0;else{let u=n>l.x0&&n<l.x1&&r>l.z0&&r<l.z1,h=e.x-n,f=e.y-s,d=e.z-r;(u||Jl(l,n,s,r,h,f,d,.5,1)>0||Jl(l,n,s,r,h,f,d,.25,1)>0||Jl(l,n,s,r,h,f,d,0,1)>0)&&(c=.22)}l.o=t?c:l.o+(c-l.o)*Pe(c<l.o?12:4,i);for(let u=0;u<l.parts.length;u++){let h=l.parts[u];h.visible=l.o>.04,h.material.opacity=l.o,h.material.depthWrite=l.o>.6}}}var ga=[{dpr:1.75,partikel:170,hias:1},{dpr:1.25,partikel:170,hias:2},{dpr:1,partikel:110,hias:2},{dpr:.8,partikel:70,hias:3}],$t={tingkat:0,fps:60,sum:0,n:0,cepat:0,sejak:0,larang:-1,naik:!1,buang:!1};function jp(){Object.assign($t,{tingkat:0,fps:60,sum:0,n:0,cepat:0,sejak:0,larang:-1,naik:!1,buang:!1})}function xa(){$t.sum=$t.n=0,$t.buang=!0}function Zp(i){if($t.sum+=i,$t.sejak+=i,++$t.n<60)return!1;let t=$t.sum/$t.n;return $t.sum=$t.n=0,$t.buang?($t.buang=!1,!1):($t.fps=Math.round(1e3/t),t>24?($t.cepat=0,$t.tingkat>=ga.length-1?!1:($t.naik&&($t.larang=$t.tingkat),$t.tingkat++,$t.sejak=0,$t.naik=!1,!0)):($t.cepat=t<17.5?$t.cepat+1:0,$t.cepat>=8&&$t.sejak>=2e4&&$t.tingkat>0&&$t.tingkat-1!==$t.larang?($t.tingkat--,$t.sejak=0,$t.cepat=0,$t.naik=!0,!0):!1))}var _a={};function ah(i){return i.versi!==void 0&&i.versi!=="554512da38"?!1:(_a[i.id]=i,!0)}var ih={bulan:"bulan.js",uji:"zona-uji.js"},sh={};function rr(i){return _a[i]?Promise.resolve(i):Object.prototype.hasOwnProperty.call(ih,i)?sh[i]||(sh[i]=new Promise((t,e)=>{let n=document.createElement("script"),s=!1,r=o=>{s||(s=!0,clearTimeout(a),delete sh[i],o?t(i):(n.remove(),e(new Error(ih[i]))))},a=setTimeout(()=>r(!1),15e3);n.src=ih[i]+"?v=554512da38",n.onload=()=>r(!!_a[i]),n.onerror=()=>r(!1),document.head.appendChild(n)})):Promise.reject(new Error("zona"))}var ya=40,rh=2,gM={ambil:()=>rh<ya?rh++:ya-1},va=sr();function ys(i,t){rh=2;let e=new ae,n=Lp({lambert:b.lambert,lembut:b.lembut,bayang:gM,sumber:va,kolam:(a,o,l)=>{let c=jl(a,o,l);return e.add(c.mesh),c},tambah:a=>(e.add(a),a),bayangan:(a,o,l,c,u,h,f)=>b.blobs.set(a,o,l,c,u,h,f)}),s=_a[i].buat(n,t);s.alat=n,n.zona=s,n.padat=s.padat,s.bag={},s.penanda=[];let r=new Pt;for(let a of s.misi)s.bag[a.id]=a.pasang&&a.pasang(r,n)||{},s.penanda.push({def:a,g:Np(n,a)});return r.p.length&&e.add(new Wt(r.geometry(),b.lambert)),s.grup.add(e),s.milikMisi=e,s.occ=s.padat.filter(a=>a.cam&&a.y1>1.6).concat(s.lis),s.sel=Ep(s.padat),va.pohon(s.grup),kd(),b.scene.add(s.grup),b.zona=s,s}ys.bertahap=function*(i){let t=_a[i];if(!t.siapkan)return;let e=t.siapkan(b.lembut,b.lambert);for(;;){let n=performance.now(),s;do s=e.next();while(!s.done&&performance.now()-n<6);if(s.done)return s.value;yield}};function Jp(){let i=()=>{},t={x:0,y:0,z:0,tampil:!1};b.zona={id:"angkasa",grup:new ae,kendaraan:[],penanda:[],misi:[],sapaan:[],padat:[],occ:[],pudar:[],landasan:{x:0,z:0,turun:6,parkir:{x:0,z:0,h:0}},langit:{tetap:!0,kubah:{position:{copy:i}}},tanah:()=>0,langkah:i,gambar:i,tampil:i,lepas:i,tujuan:()=>t}}function*$p(){let i=b.zona,t=[];i.grup.traverse(e=>{e.geometry&&t.push(e)});for(let e=0;e<t.length;e+=3){if(b.zona!==i)return;let n=t.map(a=>a.visible),s=t.map(a=>a.frustumCulled),r=i.grup.visible;i.grup.visible=!0,t.forEach((a,o)=>{a.visible=o>=e&&o<e+3,a.frustumCulled=!1}),b.renderer.setScissorTest(!0),b.renderer.setScissor(0,0,0,0),b.renderer.render(b.scene,b.camera),b.renderer.setScissorTest(!1),t.forEach((a,o)=>{a.visible=n[o],a.frustumCulled=s[o]}),i.grup.visible=r,yield}}function oh(){for(let i of b.renderer&&b.renderer.info.programs||[])i.ditahan||(i.ditahan=!0,i.usedTimes++)}function vs(){let i=b.zona;if(i){oh(),fa(!0),i.keluar&&i.keluar(),b.scene.remove(i.grup),i.lepas(),va.lepas();for(let t=1;t<ya;t++)b.blobs.set(t,0,-5,0,0);b.parts.clear(),b.zona=null}}function Ma(){let i=b.zona.langit;b.scene.background.set(i.bg),b.scene.fog.color.set(i.bg),b.scene.fog.near=i.dekat,b.scene.fog.far=i.jauh}function xM(i){let t=b.zona&&b.zona.id;t!==i&&(b.zona&&on(),vs(),ys(i),ra(),tr(),b.zona.sesi&&b.zona.sesi(),Ma(),b.rocket.g.position.set(b.zona.landasan.x,0,b.zona.landasan.z),b.zona.masuk&&b.zona.masuk(t),Pi(0,0,0,!0),xa())}function Kp(i){return rr(i).then(()=>{b.running&&T.mode!=="rocket"&&xM(i)})}var lh={};Dh(lh,{BackSide:()=>ke,BoxGeometry:()=>Bn,BufferGeometry:()=>be,CanvasTexture:()=>Si,CircleGeometry:()=>kr,Color:()=>Et,ConeGeometry:()=>as,CylinderGeometry:()=>zi,DoubleSide:()=>ln,DynamicDrawUsage:()=>An,Float32BufferAttribute:()=>Ht,Group:()=>ae,IcosahedronGeometry:()=>Gn,InstancedMesh:()=>We,Mesh:()=>Wt,MeshBasicMaterial:()=>pe,MeshLambertMaterial:()=>rn,Object3D:()=>ue,PlaneGeometry:()=>Vn,Points:()=>rs,PointsMaterial:()=>Oi,SRGBColorSpace:()=>He,SphereGeometry:()=>Ai,TorusGeometry:()=>Hn,Vector3:()=>H});var ch={};Dh(ch,{Bld:()=>Pt,C:()=>Qe,ICONS:()=>ji,P:()=>P,PAR:()=>aa,PI:()=>an,R:()=>b,S:()=>T,TAU:()=>jn,WORDS:()=>Zn,big:()=>nr,bintang:()=>Yl,buatSt:()=>Fl,cam:()=>at,clamp:()=>jt,ease:()=>Pe,flash:()=>on,input:()=>Bt,keyboardOnly:()=>ma,makeKolam:()=>jl,pulangkan:()=>ps,say:()=>Gt,simpanan:()=>Ci,smooth:()=>ms,starGeometry:()=>Dl,stikerZona:()=>qp,tone:()=>Se,tulisSimpanan:()=>$u,utter:()=>di,wrap:()=>qe});function uh(i,t,e){let n=new Gn(i,t),s=n.attributes.position,r=[],a=new Et;for(let o=0;o<s.count;o+=3){let l=(s.getX(o)+s.getX(o+1)+s.getX(o+2))/3/i,c=(s.getY(o)+s.getY(o+1)+s.getY(o+2))/3/i,u=(s.getZ(o)+s.getZ(o+1)+s.getZ(o+2))/3/i;a.set(e(l,c,u));for(let h=0;h<3;h++)r.push(a.r,a.g,a.b)}return n.setAttribute("color",new Ht(r,3)),new Wt(n,new rn({vertexColors:!0,emissive:"#222a44",fog:!1}))}function Qp(){let i=new ae,t=[],e=7,n=()=>(e=e*16807%2147483647)/2147483647;for(let h=0;h<500;h++){let f=n()*6.283,d=n()*2-1,m=Math.sqrt(1-d*d),y=110+n()*30;t.push(Math.cos(f)*m*y,d*y,Math.sin(f)*m*y)}let s=new be;s.setAttribute("position",new Ht(t,3));let r=new rs(s,new Oi({color:"#fff6d0",size:2.4,sizeAttenuation:!1,fog:!1,transparent:!0}));r.frustumCulled=!1;let a=uh(14,20,(h,f,d)=>{if(Math.abs(f)>.86)return"#f4fbff";let m=Math.sin(h*4.1+f*2.3)+Math.sin(f*5.3-d*3.7)+Math.sin(d*4.7+h*3.1);return m>.95?"#4fc45c":m>.75?"#e8d48a":"#2b8fe8"}),o=[[.3,.4,.86,.3],[-.5,.1,.85,.22],[.1,-.5,.86,.26],[.7,-.2,.68,.18],[-.2,.75,.63,.2],[-.8,-.4,.45,.25],[.85,.45,.28,.22]],l=uh(5,14,(h,f,d)=>{for(let[m,y,x,g]of o){let _=Math.hypot(h-m,f-y,d-x);if(_<g)return _<g*.7?"#9aa0b4":"#e4e7f0"}return"#c6cad8"}),c=new ae,u=["#f2c879","#e9a85c","#f8dca0","#d98f55"];c.add(uh(5.5,12,(h,f)=>u[Math.floor((f+1)*5.5)%4]));for(let[h,f,d]of[[8.6,.85,"#ffe6b0"],[10.4,.4,"#d9b476"]]){let m=new Wt(new Hn(h,f,3,48),new pe({color:d,fog:!1}));m.rotation.x=Math.PI/2,m.scale.z=.12,c.add(m)}return c.rotation.set(.4,0,-.3),i.add(r,a,l,c),i.visible=!1,{g:i,stars:r,earth:a,moon:l,ringed:c}}var nm=sr(),tm=new Et,hh=new Et,em=new Et;function im(){T.mode="rocket",T.kend=null,T.actLock=1,b.ghost.visible=!1,T.rk={phase:"wait",said:!1,t:0,air:0,n:4,canSkip:!1,line:0,noise:0,reduce:b.reduced},P.vx=P.vy=P.vz=0,b.kid.g.visible=!1,b.ui.horn.hidden=!0,b.ui.stage.classList.add("flying");let i=b.zona.landasan,t=i.parkir;for(let n of b.zona.kendaraan)n.bebas&&Math.hypot(n.st.x-i.x,n.st.z-i.z)<8&&(on(),Object.assign(n.st,{x:t.x,z:t.z,heading:t.h,speed:0}));let e=T.rk;e.dari=b.zona.id,e.jelajah=!!b.hooks.jelajah&&e.dari==="kota",e.jelajah&&rr("bulan").catch(()=>{}),vM(),T.sayT=0,T.queue=null,T.hello=null,Gt("Masuk roket! Siap-siap.","\u{1F680} Siap!",3,()=>{e.said=!0})}function sm(){let i=T.rk;i.phase!=="up"&&i.phase!=="space"||(i.canSkip=!1,on(),i.dari==="bulan"?(i.phase==="up"&&dh(i),i.lewati=!0):i.jelajah?(i.phase==="up"&&dh(i),am(i)):$l(i))}function $l(i){i.phase="down",i.t=0,ba()}function dh(i){i.phase="space",i.t=0,b.parts.clear(),b.zona.tampil(!1),b.space.g.visible=!0,ar(1),b.space.moon.scale.setScalar(1),i.dari==="bulan"&&(i.bangun=rm("kota"))}function*rm(i){vs(),Jp(),yield;let t=yield*ys.bertahap(i);yield,vs(),ys(i,t),_M(),b.zona.tampil(!1),yield,yield*$p()}function _M(){let i=T.rk;ra(),tr(),b.zona.sesi&&b.zona.sesi(),Object.assign(T,{mode:"rocket",rk:i,actLock:1}),P.vx=P.vy=P.vz=0,b.kid.g.visible=!1,b.rocket.g.position.set(b.zona.landasan.x,0,b.zona.landasan.z)}function am(i){i.phase="pilih",i.t=0,i.sunyi=0,i.ulang=!1;let t=[{n:"bulan",svg:ju.bulan,label:"Terbang ke Bulan"},{n:"kota",svg:ju.kota,label:"Pulang ke kota"}];Cn(t,ph,"tujuan"),Gt("Mau ke mana? Tekan gambar Bulan. Atau gambar rumah untuk pulang.","Bulan atau rumah?",3)}function ph(i){let t=T.rk;if(!(!b.running||b.paused||!t||t.phase!=="pilih"||t.t<.5||i>1)){if(Cn(null),b.hooks.sound("correct"),i===1)return Gt("Ayo pulang ke kota.","\u{1F3E0} Pulang!",3),t.line=4,$l(t);t.phase="menuju",t.t=0,t.siap=!1,t.gagal=!1,t.dirakit=!1,Gt("Ke Bulan! Pegangan, ya.","\u{1F315} Ke Bulan!",3),rr("bulan").then(()=>{t.siap=!0},()=>{t.gagal=!0})}}function yM(i){on(),b.space.g.visible=!1,b.rocket.g.rotation.set(0,0,0),Ma(),i.phase="down",i.t=0,i.line=3,b.zona.tampil(!0)}function vM(){b.space||(b.space=Qp(),nm.pohon(b.space.g),b.scene.add(b.space.g))}function Kl(){b.space&&(oh(),b.scene.remove(b.space.g),nm.lepas(),b.space=null)}function ba(){b.zona.tampil(!0),b.space&&(b.space.g.visible=!1),b.rocket.g.rotation.set(0,0,0)}function ar(i){let t=b.zona.langit,e=b.scene;t.tetap||(tm.set(t.bg),hh.set(t.senja),em.set(t.malam),i<.5?e.background.copy(tm).lerp(hh,i*2):e.background.copy(hh).lerp(em,i*2-1),t.kubah.material.opacity=jt(1-i*1.8,0,1),t.kubah.visible=i<.56,e.fog.near=t.dekat+i*300,e.fog.far=t.jauh+i*600,e.fog.color.copy(e.background))}function fh(i,t,e){let n=b.zona.landasan;if(b.zona.langit.tetap){if(t<3)for(let s=0;s<2;s++){let r=Math.random()*jn;b.parts.emit("#e4e6ee",n.x+Math.cos(r)*1.5,.25,n.z+Math.sin(r)*1.5,Math.cos(r)*5,1.5,Math.sin(r)*5,.18,.6,6)}return}for(T.emit+=i*34;T.emit>=1;){T.emit--;let s=Math.random()*jn,r=1+Math.random()*e;b.parts.emit(Math.random()<.3?"#ffd9a0":"#fff",n.x+Math.cos(s)*.7,Math.max(.4,t),n.z+Math.sin(s)*.7,Math.cos(s)*r,t<4?.4:-3,Math.sin(s)*r,.5+Math.random()*.6,1.5)}}function om(i){let t=T.rk,e=t.reduce,{rocket:n,camera:s,space:r,parts:a,hooks:o}=b,l=b.zona.landasan;t.t+=i,t.bangun&&t.bangun.next().done&&(t.bangun=null);let c=n.g,u,h,f,d,m,y;if(t.phase==="wait"&&(t.said&&t.t>1||t.t>(o.muted()?1:2.4))&&(t.phase="count",t.t=0),t.phase==="wait")c.position.set(l.x,0,l.z),u=l.x+7,h=4.5,f=l.z+17,d=l.x,m=4.8,y=l.z;else if(t.phase==="count"){let g=3-Math.floor(t.t-.5);t.t>=.5&&g<t.n&&g>=1&&(t.n=g,nr(String(g)),di(Zn[g-1],"",3),Se(520,.25,"square",.1)),c.position.set(l.x+(e||t.t<1.5?0:Math.sin(t.t*55)*.04),0,l.z),t.t>2.2&&fh(i,.5,4),u=l.x+7,h=4.5,f=l.z+17,d=l.x,m=4.8,y=l.z,t.t>=3.5&&(t.phase="up",t.t=0,T.launched=!0,di("Meluncur!","\u{1F680} Meluncur!",3),Se(90,1.6,"sawtooth",.12,260),o.sound("launch"),b.zona.meluncur()),n.flame.visible=t.t>2.6||t.phase==="up"}else if(t.phase==="up"){let g=e?2.2:3.6,_=t.t/g,R=_*_*62;c.position.set(l.x,R,l.z),n.flame.visible=!0,fh(i,R-.3,2),ar(ms((_-.25)/.75)),u=l.x+9,h=3+R*.8,f=l.z+19+_*3,d=l.x,m=R+3.5,y=l.z,t.t>=g&&(on(),dh(t))}else if(t.phase==="space"||t.phase==="pilih"||t.phase==="menuju"){let g=e?5:8.6,_=t.phase==="space"?t.t/g:1,R=Math.min(1,s.aspect*1.05),v=t.phase==="space"?t.t:g+t.t;c.position.set(Math.sin(v*.9)*.5*R,e?0:Math.sin(v*1.7)*.25,0),c.rotation.z=-.22*R+Math.sin(v*.8)*.05,n.flame.visible=!0;let M=ms(_),S=(_-.12)/.62,p=(_-.45)/.6;if(t.dari==="bulan"?(r.earth.position.set((-4+M*2)*R,-34+M*14,-50+M*36),r.earth.scale.setScalar(.6+M*.5),r.moon.position.set((7+M*5)*R,9+M*16,-9-M*30),r.ringed.position.set(-14*R,30,-60)):(r.earth.position.set((-5-M*3)*R,-17-M*4,-8-M*40),r.earth.scale.setScalar(1-M*.35),r.moon.position.set((9.5+S)*R,24-S*38,-9),r.ringed.position.set((-12+p*2)*R,34-p*32,-24)),r.earth.rotation.y=v*.15,r.moon.rotation.y=v*.2,r.ringed.rotation.y=v*.25,u=Math.sin(_*1.1-.5)*(e?2:6),h=4,f=23,d=0,m=4.2,y=0,t.phase==="space")t.dari==="bulan"?t.line<2&&_>.06&&(t.line=2,Gt("Lihat, itu Bumi! Dari Bulan, Bumi tampak biru.","\u{1F30D} Bumi biru!",3)):(t.line===0&&_>.06&&(t.line=1,Gt("Wah, luar angkasa! Itu Bumi, rumah kita.","\u{1F30D} Bumi!",3)),t.line===1&&_>.42&&(t.line=2,Gt("Itu Bulan! Besar sekali.","\u{1F315} Bulan!",3)),t.line===2&&_>.72&&(t.line=3,Gt("Planet bercincin! Indah, ya.","\u{1FA90} Planet cincin!",3))),t.jelajah?_>=1&&(!Ii()||t.t>g+8)&&am(t):!t.bangun&&(t.lewati||t.t>=g&&(t.dari!=="bulan"||!Ii()||t.t>g+8))&&(t.phase="down",t.t=0,on(),l=b.zona.landasan,ba());else if(t.phase==="pilih")r.moon.position.set(5*R,14,-12),Ii()||(t.sunyi+=i),!t.ulang&&t.sunyi>6&&(t.ulang=!0,Gt("Mau ke Bulan? Tekan gambar Bulan.","Bulan atau rumah?",3)),(t.sunyi>12||t.t>40)&&(Cn(null),$l(t));else{let E=ms(jt(t.t/2.6,0,1));r.moon.position.set((5-5*E)*R,14-11*E,-12+14*E),r.moon.scale.setScalar(1+E*1.4),t.gagal||t.t>20?(Gt("Bulan belum bisa dikunjungi sekarang. Kita pulang dulu, ya. Nanti kita coba lagi.","\u{1F3E0} Nanti lagi, ya",3),t.line=4,t.gagalPulang=!0,$l(t)):t.siap&&!t.dirakit?(t.dirakit=!0,t.bangun=rm("bulan")):t.dirakit&&!t.bangun&&t.t>=2.6&&(!Ii()||t.t>10)&&(yM(t),l=b.zona.landasan)}}else{let g=e?3:4.6,_=jt(t.t/g,0,1),R=42*(1-_)*(1-_);if(c.position.set(l.x,R,l.z),n.flame.visible=_<.96,_<.96&&fh(i*.7,R-.3,R<4?5:1.5),ar(1-ms(_*1.5)),u=l.x+6,h=7+R*.75,f=l.z+20,d=l.x,m=R*.9+3.5,y=l.z,t.line<4){t.line=4;let v=b.zona.mendarat||{say:"Sekarang kita pulang. Pelan-pelan, ya.",text:"\u{1F3E0} Pulang!"};Gt(v.say,v.text,3)}if(_>=1)return MM()}t.phase==="up"||t.phase==="space"?(t.air+=i,t.canSkip=t.air>6&&!t.lewati):t.canSkip=!1,t.noise-=i,n.flame.visible&&t.noise<=0&&(t.noise=1,o.sound("launch")),n.flame.scale.set(1,1+Math.sin(T.t*40)*(e?.03:.12),1);let x=s.aspect<.8?1.12:1;s.position.set(u*x,h,y+(f-y)*x),s.lookAt(d,m,y)}function MM(){let i=b.zona.landasan,{rocket:t,parts:e,hooks:n}=b,s=T.rk.gagalPulang?2:3;T.mode="walk",T.rk=null,T.actLock=1.2,t.g.position.set(i.x,0,i.z),t.flame.visible=!1,ar(0),ba(),Object.assign(P,{x:i.x,y:.22,z:i.z+i.turun,yaw:0,vx:0,vy:0,vz:0,grounded:!0}),at.yaw=an,Pi(0,0,0,!0),b.kid.g.visible=!0,T.wave=2.5,b.ui.stage.classList.remove("flying"),n.sound("win");let r=b.zona.sambutan||{say:"Selamat datang kembali! Kamu astronot hebat!",text:"\u{1F389} Hebat!"};Gt(r.say,r.text,s);for(let a=0;a<40;a++)e.emit(["#ffd21f","#ff6b9d","#35b4ff","#7ed957"][a%4],P.x,3,P.z,(Math.random()-.5)*8,3+Math.random()*6,(Math.random()-.5)*8,.18,1.6,9);b.zona.pulang(),Kl()}var lm=.45;function mh(){if(T.splashT>0)return"jump";if(T.mode==="rocket")return"launch";if(L.fase!=="sepi")return L.fase==="main"&&L.st&&L.st.jenis==="tahan"?"tahan":T.mode==="car"?"honk":"jump";let i=kp();if(T.mode==="car")return i?"misi":"exit";let t=b.zona.landasan,e=null,n=1e9;for(let o of b.zona.kendaraan)if(o.bebas){let l=Math.hypot(P.x-o.st.x,P.z-o.st.z);l<n&&(n=l,e=o)}let s=Math.hypot(P.x-t.x,P.z-t.z),r=s<4.6,a=n<3.1&&P.y<1.5;return T.left&&r&&Math.hypot(P.x-T.left.x,P.z-T.left.z)<1?"launch":(T.left=null,i&&(!a||Math.hypot(P.x-i.penanda.x,P.z-i.penanda.z)<n)?"misi":a&&(!r||n-1.65<s-2.2)?(T.dekat=e,"enter"):r?"launch":"jump")}function Sa(){!b.running||b.paused||(T.idle=0,T.tapped=!0,L.idle=0,!(T.mode==="rocket"||T.actLock>0)&&(T.action=mh(),T.action==="jump"?T.jumpBuf=.18:T.action==="misi"?Up(L.ajak):T.action==="honk"?or():T.action==="tahan"?_s(!0):T.action==="enter"?bM(T.dekat):T.action==="exit"?SM():im()))}function bM(i){T.mode="car",T.kend=i,T.actLock=.6,i.st.speed=0,P.vx=P.vy=P.vz=0,T.drivenFrom=0,Se(300,.16,"triangle",.18,600),i.par.kata?Gt(i.par.kata[0],i.par.kata[1],2):Gt(T.drove?"Brum brum!":"Brum brum! Tunjuk arahnya, mobilnya jalan.","\u{1F697} Brum brum!",T.drove?1:2),b.ui.horn.hidden=!!i.par.senyap}function SM(){let i=T.kend.st,t=b.zona.landasan,e=!1;if(Math.hypot(i.x-t.x,i.z-t.z)<7.5){let n=1e9;for(let s=0;s<24;s++)for(let r=1.9;r<2.9;r+=.4){let a=s*jn/24,o=i.x+Math.sin(a)*r,l=i.z+Math.cos(a)*r,c=Math.hypot(o-t.x,l-t.z);c<n&&ha(o,l)&&(n=c,P.x=o,P.z=l,P.yaw=Math.atan2(t.x-o,t.z-l),e=!0)}}for(let n=T.kend.par.keluar;n<9&&!e;n+=.7)for(let s of[an/2,-an/2,an,an*.75,-an*.75,0,an/4,-an/4]){let r=i.x+Math.sin(i.heading+s)*n,a=i.z+Math.cos(i.heading+s)*n;if(ha(r,a)){P.x=r,P.z=a,P.yaw=i.heading,e=!0;break}}e||(P.x=i.x,P.z=i.z),T.mode="walk",T.kend=null,T.actLock=.6,i.speed=0,P.vx=P.vz=0,P.vy=3.5,P.y=pi(P.x,P.z,.5)+.02,P.grounded=!1,T.left=Math.hypot(P.x-t.x,P.z-t.z)<4.6?{x:P.x,z:P.z}:null,Se(600,.16,"triangle",.18,300),T.left&&(T.nearPadTold="walk",T.sayT=0,T.queue=null,Gt("Tekan tombol besar untuk masuk roket!","\u{1F680} Masuk!")),xs(),b.ui.horn.hidden=!0}function or(){!b.running||b.paused||T.mode!=="car"||T.kend.par.senyap||T.t-T.honkAt<.35||(T.honkAt=T.t,T.idle=0,Se(392,.22,"square",.09),Se(494,.22,"square",.09),Se(392,.28,"square",.09,0,.27),Se(494,.28,"square",.09,0,.27))}function cm(){let i=Bt.keys,t=(i.has("r")?1:0)-(i.has("l")?1:0),e=(i.has("d")?1:0)-(i.has("u")?1:0);if(t||e){let n=Math.hypot(t,e);t/=n,e/=n}else t=Bt.jx,e=Bt.jy;Bt.x=t,Bt.y=e}function um(i,t,e){let n=b.zona.fisika;if(T.splashT>0){T.splashT-=i,P.y+=(-.8+Math.sin(T.t*9)*.08-P.y)*Pe(10,i),T.splashT<=0&&(P.x=T.safeX,P.z=T.safeZ,P.y=2.5,P.vy=0,P.grounded=!1,T.cut=!0,on());return}let s=at.yaw-e,r=n.laju*t,a=Pe(P.grounded?11:5,i);P.vx+=(Math.sin(s)*r-P.vx)*a,P.vz+=(Math.cos(s)*r-P.vz)*a,t&&(P.yaw+=qe(s-P.yaw)*Pe(13,i));let o=P.x,l=P.z;if(P.x+=P.vx*i,P.z+=P.vz*i,P.y<1.5&&!T.diantar){for(let u of b.zona.kendaraan)if(u.bebas){let h=u.st,f=P.x-h.x,d=P.z-h.z,m=Math.hypot(f,d),y=u.par.r+lm-.15;m<y&&m>.001&&(P.x=h.x+f/m*y,P.z=h.z+d/m*y)}}if(!T.diantar)for(let u of ua(P.x,P.z))u.y0<P.y+1.6&&u.y1>P.y+.55&&Zu(P.x,P.z,lm,u)&&(P.x=we.x,P.z=we.z);P.y<.7&&(Math.abs(o)<=n.batas&&(P.x=jt(P.x,-n.batas,n.batas)),Math.abs(l)<=n.batas&&(P.z=jt(P.z,-n.batas,n.batas))),P.x=jt(P.x,-n.tepi,n.tepi),P.z=jt(P.z,-n.tepi,n.tepi),T.coyote=P.grounded?.12:T.coyote-i,T.jumpBuf-=i,T.jumpBuf>0&&T.coyote>0&&(P.vy=n.lompat,P.grounded=!1,T.coyote=0,T.jumpBuf=0,T.squash=-.16,Se(330,.2,"sine",.16,760));let c=pi(P.x,P.z,P.y);if(!P.grounded||c<P.y-.5?(P.grounded=!1,P.vy-=n.gravitasi*i,P.y+=P.vy*i):P.y+=(c-P.y)*Pe(22,i),!P.grounded&&P.vy<=0&&P.y<=c){P.y=c,P.grounded=!0,T.squash=Math.min(.22,-P.vy*.018),P.vy=0;for(let u=0;u<6;u++)b.parts.emit("#f1e6cc",P.x,P.y+.15,P.z,Math.cos(u)*2,.6,Math.sin(u)*2,.16,.4)}P.grounded&&(n.pagar&&(Math.abs(P.x)>n.pagar+.1||Math.abs(P.z)>n.pagar+.1)?wM():Math.abs(P.x)<n.amanBatas&&Math.abs(P.z)<n.amanBatas&&P.y<.3&&(T.safeX=P.x,T.safeZ=P.z))}function wM(){for(let i=0;i<36;i++)b.parts.emit(i%3?"#8fdcff":"#fff",P.x,.2,P.z,(Math.random()-.5)*7,3+Math.random()*6,(Math.random()-.5)*7,.28,1,14);Se(700,.45,"triangle",.14,90),b.hooks.sound("boom"),Gt(b.zona.tercebur.say,b.zona.tercebur.text,3),T.splashT=1,P.vx=P.vz=P.vy=0,P.grounded=!1}function AM(i,t,e,n){let s=b.zona.jalan;if(!s||Math.abs(n)>.5)return e;let r=s.pusat,a=s.sudut,o=i.x+Math.sin(i.heading)*2.2,l=i.z+Math.cos(i.heading)*2.2,c=r-a,u=o-jt(o,-c,c),h=l-jt(l,-c,c),f=Math.hypot(u,h),d,m,y;if(f>.001?(d=u/f,m=h/f,y=f-a):Math.abs(o)>Math.abs(l)?(d=Math.sign(o),m=0,y=Math.abs(o)-r):(d=0,m=Math.sign(l),y=Math.abs(l)-r),Math.abs(y)>3.2)return e;let x=-m,g=d;x*Math.sin(i.heading)+g*Math.cos(i.heading)<0&&(x=-x,g=-g);let _=jt((y-t*(g*d-x*m))*.22,-.6,.6),R=Math.atan2(x-d*_,g-m*_);return Math.abs(qe(R-i.heading))>1?e:R+qe(e-R)*.2}function hm(i,t,e,n){let s=i.st,r=i.par,a=b.zona.fisika.batas,o=0,l=0;if(e){let _=AM(s,r.jalur,at.yaw-n,n),R=qe(_-s.heading);l=jt(R*r.belok[0],-r.belok[1],r.belok[1]),s.heading=qe(s.heading+l*t),o=r.laju*e*Math.max(.3,Math.cos(R))}let c=s.speed;s.speed+=(o-s.speed)*Pe(o>s.speed?r.gas:r.rem,t);let u=Math.sin(s.heading),h=Math.cos(s.heading),f=s.x,d=s.z;s.x+=u*s.speed*t,s.z+=h*s.speed*t;let m=0,y=r.poros,x=r.r;if(!T.diantar)for(let _=0;_<2;_++)for(let R=0;R<y.length;R++){let v=y[R],M=v?u*v:0,S=v?h*v:0;for(let p of ua(s.x+M,s.z+S))p.y0<1.5&&Zu(v?s.x+M:s.x,v?s.z+S:s.z,x,p)&&(s.x=v?we.x-M:we.x,s.z=v?we.z-S:we.z,m=Math.max(m,-(u*we.nx+h*we.nz)*s.speed))}if(!i.bebas&&!T.diantar){for(let _ of b.zona.kendaraan)if(_.bebas)for(let R=0;R<y.length;R++){let v=s.x+u*y[R]-_.st.x,M=s.z+h*y[R]-_.st.z,S=Math.hypot(v,M),p=x+_.par.r;S<p&&S>.001&&(s.x+=v/S*(p-S),s.z+=M/S*(p-S),m=Math.max(m,-(u*v+h*M)/S*s.speed))}}let g=a-x+.5-(y.length>1?Math.abs(y[0]):0);if(Math.abs(s.x)>g&&(m=Math.max(m,u*Math.sign(s.x)*s.speed),s.x=jt(s.x,-g,g)),Math.abs(s.z)>g&&(m=Math.max(m,h*Math.sign(s.z)*s.speed),s.z=jt(s.z,-g,g)),m>4.5){if(s.speed=-s.speed*.28,T.t-T.bumpAt>.5){T.bumpAt=T.t,Se(150,.2,"sine",.25,70);for(let _=0;_<6;_++)b.parts.emit("#fff",s.x+u*1.4,.9,s.z+h*1.4,Math.cos(_)*3,2,Math.sin(_)*3,.16,.4,6)}}else m>0&&(s.speed*=Math.exp(-m*.25*t));if(T.drivenFrom+=Math.hypot(s.x-f,s.z-d),!T.drove&&T.drivenFrom>8&&i.id==="mobil"&&!T.dalamMisi&&(T.drove=!0,b.zona.sudahNyetir()),s.spin+=s.speed*t/r.roda,s.steer+=(jt(l*.2,-.5,.5)-s.steer)*Pe(10,t),s.roll+=((b.reduced?0:-l*s.speed*r.miring)-s.roll)*Pe(6,t),s.pitch+=((b.reduced?0:jt((s.speed-c)/Math.max(t,.001)*-r.angguk,-.07,.07))-s.pitch)*Pe(5,t),P.x=s.x,P.z=s.z,P.y=0,P.yaw=s.heading,P.vx=u*s.speed,P.vz=h*s.speed,P.grounded=!0,Math.abs(s.speed)>4&&!r.senyap)for(T.emit+=t*Math.abs(s.speed)*1.6;T.emit>=1;){T.emit--;let _=Math.random()<.5?-.9:.9;b.parts.emit("#efe2c4",s.x-u*1.5+h*_,.2,s.z-h*1.5-u*_,-u+(Math.random()-.5),.8,-h+(Math.random()-.5),.2,.55)}r.senyap||bp(.028+Math.abs(s.speed)*.0022,Math.abs(s.speed))}function gh(){let i=b.zona,t=i.sapaan;if(T.dalamMisi)return;let e=T.action==="misi";if(e?T.ajakan!==L.ajak.id&&(T.ajakan=L.ajak.id,Gt(L.ajak.ajakan.say,L.ajak.ajakan.text)):L.ajak||(T.ajakan=""),!e)for(let s=0;s<t.length;s++){let r=t[s],a=Math.hypot(P.x-r.x,P.z-r.z);a<r.r&&!T.saw[s]&&T.sayT<=0?(T.saw[s]=!0,Sp(r.say,r.text)):a>r.r+3&&(T.saw[s]=!1)}let n=i.landasan;if(T.mode==="walk"){let s=T.action;s==="enter"&&!T.nearCarTold&&T.sayT<=0&&(T.nearCarTold=!0,Gt("Tekan tombol besar untuk naik mobil.","\u{1F697} Naik!")),s==="launch"&&T.nearPadTold!=="walk"&&T.sayT<=0&&(T.nearPadTold="walk",Gt("Tekan tombol besar untuk masuk roket!","\u{1F680} Masuk!"))}else T.mode==="car"&&Math.hypot(T.kend.st.x-n.x,T.kend.st.z-n.z)<7&&T.nearPadTold!=="car"&&T.sayT<=0&&!T.launched&&(T.nearPadTold="car",Gt("Sudah sampai roket. Turun dulu, yuk!","\u{1F680} Turun dulu!"))}function xh(i){let t=T.mode==="car",e=t?0:Math.hypot(P.vx,P.vz),n=b.kid;T.walk+=e*i*1.75,T.squash*=Math.exp(-9*i),T.wave=Math.max(0,T.wave-i),n.body.scale.set(1+T.squash*.5,1-T.squash,1+T.squash*.5);let s=0,r=0,a=0;t?(n.lL.visible=n.lR.visible=!1,n.aL.rotation.x=n.aR.rotation.x=-1):(n.lL.visible=n.lR.visible=!0,P.grounded?(s=Math.sin(T.walk)*Math.min(1,e/4)*.85,a=Math.abs(Math.cos(T.walk))*Math.min(1,e/4)*.1+Math.sin(T.t*2.2)*.012,n.aL.rotation.x=-s,n.aR.rotation.x=s,T.wave>0&&e<.4&&(r=2.5+Math.sin(T.t*11)*.35,n.aR.rotation.x=0)):(s=.5,n.aL.rotation.x=n.aR.rotation.x=-.3));let o=T.wave>0&&e<.4&&P.grounded&&!t;n.aL.rotation.z=P.grounded||t?-.08:-2.1,n.aR.rotation.z=o?r:P.grounded||t?.08:2.1,n.lL.rotation.x=!P.grounded&&!t?-.5:s,n.lR.rotation.x=!P.grounded&&!t?.35:-s,n.body.position.y=a;for(let c=0;c<b.zona.kendaraan.length;c++){let u=b.zona.kendaraan[c],h=u.st,f=u.mesh,d=t&&T.kend===u;f.g.position.set(h.x,b.zona.tanah(h.x,h.z),h.z),f.g.rotation.y=h.heading,f.body.rotation.set(h.pitch,0,h.roll),f.body.position.y=d?Math.sin(T.t*28)*.006:0,f.setWheels(h.spin,h.steer),b.blobs.set(u.slot,h.x,f.g.position.y+.08,h.z,u.par.bayang[0],u.par.bayang[1],h.heading)}if(t){let c=T.kend.st,u=T.kend.mesh,[h,f,d]=T.kend.par.duduk,m=Math.sin(c.heading),y=Math.cos(c.heading);n.g.position.set(c.x+m*h-y*d,u.g.position.y+f+u.body.position.y,c.z+y*h+m*d),n.g.rotation.set(0,c.heading,c.roll),n.g.scale.setScalar(.95)}else n.g.position.set(P.x,P.y,P.z),n.g.rotation.set(0,P.yaw,0),n.g.scale.setScalar(1.08);let l=t||T.mode==="rocket"?0:pi(P.x,P.z,P.y);t||T.mode==="rocket"?b.blobs.set(0,0,-5,0,0):b.blobs.set(0,P.x,l+.08,P.z,1.5*jt(1-(P.y-l)*.2,.4,1))}var TM={x:0,y:0,z:0,tampil:!1};function _h(i){let t=b.arrows,e=T.dalamMisi?Gp(TM):b.zona.tujuan(),n=Math.hypot(e.x-P.x,e.z-P.z),s=Math.atan2(e.x-P.x,e.z-P.z),r=T.mode==="car"?4:2.3;t.ground.visible=e.tampil&&n>r+1.6;let a=r+Math.sin(T.t*5)*.22;t.ground.position.set(P.x+Math.sin(s)*a,(T.mode==="car"?0:P.y)+.3,P.z+Math.cos(s)*a),t.ground.rotation.y=s,t.down.visible=e.tampil&&n>1.4,t.down.position.set(e.x,e.y+Math.sin(T.t*4)*.25,e.z),t.down.rotation.y=T.t*1.8,t.down.scale.setScalar(jt((b.camera.position.distanceTo(t.down.position)-4)/9,.45,1));for(let l=0;l<b.zona.penanda.length;l++){let c=b.zona.penanda[l].g;c.visible=!T.dalamMisi&&T.mode!=="rocket",c.position.y=3.4+Math.sin(T.t*2.6+l)*.18,c.rotation.y=T.t*.9,c.scale.setScalar(jt((b.camera.position.distanceTo(c.position)-3)/10,.5,1))}if(T.mode!=="rocket"&&!T.dalamMisi&&(T.idle+=i,T.idle>12)){T.idle=0;let l=b.zona.petunjuk();Gt(l.say,l.text),T.demo=4.5}T.demo>0&&(T.demo-=i);let o=T.mode==="rocket"||Bt.joyId!==null||T.dalamMisi&&L.diam?"":!T.moved||T.demo>0?"joy":!T.tapped&&T.t<T.tapUntil?"tap":"";b.ui.finger.dataset.k!==o&&(b.ui.finger.dataset.k=o)}var yh=[];function fm(){for(let i of yh)i();yh=[]}function dm(i,t){let n=i-Bt.ax,s=t-Bt.ay,r=Math.hypot(n,s);r>52&&(Bt.ax+=n/r*(r-52),Bt.ay+=s/r*(r-52),n*=52/r,s*=52/r,r=52);let a=r<9?0:Math.min(1,(r-9)/35);Bt.jx=r?n/r*a:0,Bt.jy=r?s/r*a:0,b.ui.joy.style.transform=`translate(${Bt.ax}px,${Bt.ay}px)`,b.ui.knob.style.transform=`translate(${n}px,${s}px)`}function wa(){if(Bt.joyId!==null&&b.el)try{b.el.releasePointerCapture(Bt.joyId)}catch{}Bt.joyId=null,Bt.jx=Bt.jy=0,b.ui.joy&&(b.ui.joy.hidden=!0)}function Ql(){wa(),Bt.keys.clear(),_s(!1)}function pm(i){if(!b.running||b.paused)return;let t=b.el,e=b.hooks;if(i.target.closest("button")||(i.preventDefault(),e.audio(),Bt.joyId!==null))return;let n=t.getBoundingClientRect();Bt.joyId=i.pointerId,Bt.ax=i.clientX-n.left,Bt.ay=i.clientY-n.top,Bt.ox=n.left,Bt.oy=n.top,b.ui.joy.hidden=!1,T.idle=0;try{t.setPointerCapture(i.pointerId)}catch{}dm(Bt.ax,Bt.ay)}function mm(i){i.pointerId===Bt.joyId&&dm(i.clientX-Bt.ox,i.clientY-Bt.oy)}function tc(i){i.pointerId===Bt.joyId&&wa()}var gm={ArrowUp:"u",ArrowDown:"d",ArrowLeft:"l",ArrowRight:"r",KeyW:"u",KeyS:"d",KeyA:"l",KeyD:"r"};function xm(i){if(i.altKey||i.ctrlKey||i.metaKey)return;if(i.code==="Escape"){i.preventDefault(),i.repeat||b.hooks.togglePause();return}if(b.paused)return;let t=gm[i.code];if(t)i.preventDefault(),Bt.keys.add(t);else if(i.code==="Space")i.preventDefault(),i.repeat||Sa();else if(i.code==="KeyH")i.repeat||or();else if(/^Digit[1-3]$|^Numpad[1-3]$/.test(i.code)&&!i.repeat){let e=+i.code.slice(-1)-1;T.mode==="rocket"?ph(e):Qu(e)}}function _m(i){let t=gm[i.code];t&&Bt.keys.delete(t),i.code==="Space"&&(_s(!1),b.paused||i.preventDefault())}function me(i,t,e,n){i.addEventListener(t,e,n),yh.push(()=>i.removeEventListener(t,e,n))}var Ms=0,nc=0,Aa=null;function EM(i){if(T.t+=i,T.actLock-=i,T.sayT-=i,T.play+=i,T.hello&&T.t>1.2&&(T.hello.boleh()&&T.mode==="walk"&&Gt(T.hello.say,T.hello.text,1),T.hello=null),T.queue&&T.sayT<=0){let n=T.queue;T.queue=null,di(n.text,n.short,n.pri,n.done)}cm();let t=Math.min(1,Math.hypot(Bt.x,Bt.y)),e=t?Math.atan2(Bt.x,-Bt.y):0;if(t&&(T.idle=0,T.demo=0,T.moved||(T.moved=!0,T.tapUntil=T.t+8)),T.mode==="rocket")om(i),T.mode==="rocket"&&(T.action="launch");else{let n=L.diam||L.antar?0:t;T.diantar=L.antar,T.mode==="car"?hm(T.kend,i,n,e):um(i,n,e),zp(i,t),T.action=mh(),Pi(i,n,e,T.cut),T.cut=!1}th(),RM(i),b.zona.langkah(i),gh(),xh(i),_h(i),b.parts.step(i),b.zona.langit.kubah.position.copy(b.camera.position),T.play>T.nextBreak&&T.mode!=="rocket"&&!(L.fase==="main"&&L.st)&&(T.nextBreak+=600,b.hooks.rest())}function Ta(i){for(;i>1e-4&&!b.paused;){let t=Math.min(.016666666666666666,i);EM(t),i-=t}}var Le={dpr:1,frame:0,hias:0,geser:0};function ym(){let{camera:i,ui:t}=b,e=t.view.clientWidth,n=t.view.clientHeight;Le.geser&&e&&n?i.setViewOffset(e,n,0,-Le.geser*n,e,n):i.view&&i.clearViewOffset()}function RM(i){let t=L.fase==="main"&&L.st&&L.st.jenis==="pilih"?b.camera.aspect>1.4?.2:.13:0;Le.geser!==t&&(Le.geser+=(t-Le.geser)*(b.reduced?1:1-Math.exp(-7*i)),Math.abs(t-Le.geser)<.002&&(Le.geser=t),ym())}function lr(){b.zona&&b.zona.gambar(Le.hias),Le.hias=0,b.renderer.render(b.scene,b.camera)}function CM(){let i=ga[$t.tingkat];Le.dpr=Math.min(window.devicePixelRatio||1,i.dpr),b.parts.batas(i.partikel),ec()}function vh(i){Zp(i)&&CM()}function Mh(i){Ms=requestAnimationFrame(Mh);let t=i-nc;nc=i,t>0&&t<250&&vh(t);let e=Math.min(.05,Math.max(0,t/1e3));Ta(e),Le.hias+=e,++Le.frame%ga[$t.tingkat].hias===0&&(b.zona.gambar(Le.hias),Le.hias=0),b.renderer.render(b.scene,b.camera)}function ec(){let{renderer:i,el:t,camera:e,ui:n}=b;if(!i||!t)return;let s=n.view.clientWidth,r=n.view.clientHeight;!s||!r||(i.setPixelRatio(Le.dpr),i.setSize(s,r),e.aspect=s/r,e.fov=s/r<.8?66:s/r<1.25?58:50,e.updateProjectionMatrix(),ym(),b.running&&b.paused&&lr())}function IM(){Kl(),vs();let i=sr();for(let t of[b.kid.g,b.rocket.g,b.blobs.mesh,b.parts.mesh,b.arrows.ground,b.arrows.down,b.ghost])i.pohon(t);i.lepas(),b.lambert.dispose(),b.lembut.dispose(),b.built=!1}function PM(){let i=b.scene=new Ar;i.background=new Et("#cdefff"),i.fog=new wr(new Et("#cdefff"),60,170),b.camera=new en(55,1,.5,420);let t=new Gr("#fff2d8",1.9);t.position.set(-.5,1,.45),i.add(new Or("#eaf7ff","#97a494",1.7),t),b.lambert=new rn({vertexColors:!0}),b.lembut=$d(Si),b.lambert.userData.inti=b.lembut.userData.inti=!0,b.kid=Vd(b.lambert),b.rocket=Wd(b.lambert),b.blobs=Xd(b.lembut,ya),b.parts=Yd(),b.arrows=Zd(),b.ghost=jd(),i.add(b.kid.g,b.rocket.g,b.blobs.mesh,b.parts.mesh,b.arrows.ground,b.arrows.down,b.ghost),b.built=!0}function vm(i,t){if(ic(),b.hooks=t,b.el=i,b.reduced=!!t.reduced,Xp(i),b.lost&&b.renderer){b.built&&IM(),b.renderer.domElement.remove();try{b.renderer.dispose()}catch{}b.renderer=null,b.lost=!1}b.renderer||(b.renderer=new Il({antialias:!0,powerPreference:"high-performance"}),b.renderer.domElement.setAttribute("aria-hidden","true"),b.renderer.domElement.addEventListener("webglcontextlost",c=>{c.preventDefault(),b.lost=!0,b.running&&(ic(),b.hooks.lost())})),b.built||PM(),b.zona||ys("kota");let e=b.ui;Hl(),jp(),tr(),Jd(),b.zona.sesi(),Ma(),er(Hl().stiker),da(null),Cn(null),i.classList.remove("misi","memilih"),e.keluar.hidden=e.ronde.hidden=e.pilih.hidden=!0,Kl(),b.kid.g.visible=!0,b.rocket.g.position.set(b.zona.landasan.x,0,b.zona.landasan.z),b.rocket.flame.visible=!1,ba(),ar(0),b.parts.clear(),b.ghost.visible=!1,e.view.appendChild(b.renderer.domElement),e.act.dataset.k="",e.finger.dataset.k="",e.horn.hidden=!0,e.joy.hidden=!0,e.skip.hidden=!0,i.classList.remove("flying"),e.big.textContent="",e.big.classList.remove("go"),e.fade.classList.remove("go"),Le.dpr=Math.min(window.devicePixelRatio||1,1.75),Le.hias=0,Le.geser=0,b.camera.clearViewOffset(),b.parts.batas(ga[0].partikel),b.running=!0,b.paused=!1,ec();let n=i;me(n,"pointerdown",pm),me(n,"pointermove",mm),me(n,"pointerup",tc),me(n,"pointercancel",tc),me(n,"lostpointercapture",tc),me(n,"contextmenu",c=>c.preventDefault()),me(e.act,"pointerdown",c=>{c.preventDefault(),t.audio();try{e.act.setPointerCapture(c.pointerId)}catch{}Sa()}),me(e.act,"click",c=>{c.detail||Sa()});let s=()=>_s(!1);me(e.act,"pointerup",s),me(e.act,"pointercancel",s),me(e.act,"lostpointercapture",s);let r=()=>{b.running&&!b.paused&&fa()};me(e.keluar,"pointerdown",c=>{c.preventDefault(),t.audio(),r()}),me(e.keluar,"click",c=>{c.detail||r()});let a=()=>{b.running&&!b.paused&&T.mode==="rocket"&&T.rk.canSkip&&sm()};me(e.skip,"pointerdown",c=>{c.preventDefault(),a()}),me(e.skip,"click",c=>{c.detail||a()}),me(e.horn,"pointerdown",c=>{c.preventDefault(),or()}),me(e.horn,"click",c=>{c.detail||or()}),me(e.say,"click",()=>{T.idle=0,T.hintSay&&t.say(T.hintSay,!0)}),me(document,"keydown",xm),me(document,"keyup",_m),me(window,"blur",Ql);let o=window.matchMedia&&matchMedia("(prefers-reduced-motion: reduce)");o&&o.addEventListener&&me(o,"change",()=>{b.reduced=!!t.reduced}),me(window,"orientationchange",wa),me(window,"resize",()=>{wa(),xa(),ec()}),me(document,"visibilitychange",()=>{document.hidden&&t.hidden()}),window.ResizeObserver&&(Aa=new ResizeObserver(()=>ec()),Aa.observe(e.view)),th(),Pi(0,0,0,!0),xh(0),b.zona.langkah(0),gh(),_h(0),b.zona.langit.kubah.position.copy(b.camera.position);let l=b.zona.halo();T.hello=l,T.hintSay=l.say,e.sayText.textContent=l.text,i.classList.add("ready"),lr(),nc=performance.now(),Ms=requestAnimationFrame(Mh)}function ic(){cancelAnimationFrame(Ms),Ms=0,b.running=!1,b.paused=!1,b.zona&&(fa(!0),b.zona.id!=="kota"&&vs()),fm(),Aa&&(Aa.disconnect(),Aa=null),b.el&&b.el.classList.remove("ready"),b.ui.joy&&Ql(),xs()}function Mm(i){i=!!i,!(!b.running||i===b.paused)&&(b.paused=i,Ql(),i?(cancelAnimationFrame(Ms),Ms=0,xs(),lr()):(T.idle=0,xa(),nc=performance.now(),Ms=requestAnimationFrame(Mh)))}ah(Yp);var gn=i=>Math.round(i*1e3)/1e3;window.KOTA={start:vm,stop:ic,pause:Mm,daftar:ah,muat:rr,pindah:Kp,T:lh,inti:ch,tick(i){b.running&&!b.paused&&Ta(i)},get state(){if(!T.mode)return{ready:!1};let i=b.renderer?b.renderer.info.render:{},t=b.zona?b.zona.landasan:{x:0,z:0};return{ready:b.running,paused:b.paused,mode:T.mode,player:{x:gn(P.x),y:gn(P.y),z:gn(P.z),vx:gn(P.vx),vz:gn(P.vz),grounded:P.grounded},car:{x:gn(Qe.x),z:gn(Qe.z),heading:gn(Qe.heading),speed:gn(Qe.speed)},rocketPad:{x:t.x,z:t.z},stars:T.stars.map(e=>({x:e.x,y:e.y,z:e.z,got:e.got})),got:T.got,goal:T.goal,launched:T.launched,drove:T.drove,action:T.action,phase:T.rk?T.rk.phase:"",cam:{x:gn(b.camera.position.x),y:gn(b.camera.position.y),z:gn(b.camera.position.z),yaw:gn(at.yaw)},info:{calls:i.calls,triangles:i.triangles,dpr:Le.dpr,fps:$t.fps},zone:b.zona?b.zona.id:"",mission:Vp(),quality:$t.tingkat,stiker:Ci().stiker.slice(),memory:b.renderer?{geometries:b.renderer.info.memory.geometries,textures:b.renderer.info.memory.textures,programs:b.renderer.info.programs?b.renderer.info.programs.length:0}:null}},dev:{get solids(){return b.zona.padat},render:lr,frame(i){vh(i)},sumber:()=>va.jumlah,get misi(){return b.zona.misi.map(i=>i.id)},penanda(i){let t=b.zona.misi.find(e=>e.id===i);return t&&{x:t.penanda.x,z:t.penanda.z}},warp(i,t,e){P.x=i,P.z=t,P.y=pi(i,t,0),P.vx=P.vz=P.vy=0,e!==void 0&&(at.yaw=e,P.yaw=e),Pi(0,0,0,!0),Ta(1/60),lr()},car(i,t,e){Qe.x=i,Qe.z=t,Qe.heading=e,Qe.speed=0,T.mode==="car"&&(P.x=i,P.z=t),Ta(1/60)},get internals(){return{S:T,P,C:Qe,cam:at,camera:b.camera,renderer:b.renderer,clear:()=>nh(at.tx,at.ty,at.tz,b.camera.position.x,b.camera.position.y,b.camera.position.z)}}}};})();
