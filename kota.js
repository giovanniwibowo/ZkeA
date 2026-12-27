/* three.js (c) mrdoob, MIT */
(()=>{var dm=Object.defineProperty;var Sh=(i,t)=>{for(var e in t)dm(i,e,{get:t[e],enumerable:!0})};var tf=0,Lc=1,ef=2;var Nr=1,nf=2,zs=3,Oi=0,Ne=1,an=2,is=0,Bs=1,Dc=2,Nc=3,kc=4,sf=5;var ss=100,rf=101,af=102,of=103,lf=104,cf=200,uf=201,hf=202,ff=203,Uc=204,Fc=205,df=206,pf=207,mf=208,gf=209,xf=210,_f=211,yf=212,vf=213,Mf=214,Za=0,Ja=1,$a=2,Ds=3,Ka=4,Qa=5,to=6,eo=7,Ro=0,bf=1,Sf=2,ei=0,Oc=1,zc=2,Bc=3,Gc=4,Vc=5,Hc=6,Wc=7;var Xc=300,Mi=301,zi=302,kr=303,Ur=304,no=1e3,Zn=1001,io=1002,Ae=1003,Co=1004;var qc=1005;var Qe=1006,wf=1007;var rs=1008;var on=1009,Yc=1010,jc=1011,Gs=1012,Io=1013,Gn=1014,pn=1015,Vn=1016,Po=1017,Lo=1018,as=1020,Zc=35902,Jc=35899,$c=1021,Kc=1022,Hn=1023,$n=1026,ni=1027,Do=1028,No=1029,Bi=1030,ko=1031;var Uo=1033,Fr=33776,Or=33777,zr=33778,Br=33779,Fo=35840,Oo=35841,zo=35842,Bo=35843,Go=36196,Vo=37492,Ho=37496,Wo=37488,Xo=37489,Gr=37490,qo=37491,Yo=37808,jo=37809,Zo=37810,Jo=37811,$o=37812,Ko=37813,Qo=37814,tl=37815,el=37816,nl=37817,il=37818,sl=37819,rl=37820,al=37821,ol=36492,ll=36494,cl=36495,ul=36283,hl=36284,Vr=36285,fl=36286;var ur=2300,so=2301,Ya=2302,wc=2303,Ac=2400,Tc=2401,Ec=2402;var Af=3200;var dl=0,Tf=1,bi="",Ve="srgb",hr="srgb-linear",fr="linear",ae="srgb";var ja=7680;var Ef=519,Rf=512,Cf=513,If=514,Qc=515,Pf=516,Lf=517,tu=518,eu=519,Df=35044,An=35048;var nu="300 es",bn=2e3,Ns=2001;function pm(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}var mm={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array!="undefined"&&(mm.Float16Array=Float16Array);function gm(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function dr(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Nf(){let i=dr("canvas");return i.style.display="block",i}var wh={},ks=null;function iu(...i){let t="THREE."+i.shift();ks?ks("log",t,...i):console.log(t,...i)}function kf(i){let t=i[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=i[1];e&&e.isStackTrace?i[0]+=" "+e.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function Ot(...i){i=kf(i);let t="THREE."+i.shift();if(ks)ks("warn",t,...i);else{let e=i[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...i)}}function Ut(...i){i=kf(i);let t="THREE."+i.shift();if(ks)ks("error",t,...i);else{let e=i[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...i)}}function Jn(...i){let t=i.join(" ");t in wh||(wh[t]=!0,Ot(...i))}function Uf(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}var Ff={[Za]:Za,[$a]:to,[Ka]:Ka,[Ds]:Qa,[Ja]:Ja,[to]:$a,[eo]:eo,[Qa]:Ds},Kn=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let s=n[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}},Ye=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var tc=Math.PI/180,ro=180/Math.PI;function Hr(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Ye[i&255]+Ye[i>>8&255]+Ye[i>>16&255]+Ye[i>>24&255]+"-"+Ye[t&255]+Ye[t>>8&255]+"-"+Ye[t>>16&15|64]+Ye[t>>24&255]+"-"+Ye[e&63|128]+Ye[e>>8&255]+"-"+Ye[e>>16&255]+Ye[e>>24&255]+Ye[n&255]+Ye[n>>8&255]+Ye[n>>16&255]+Ye[n>>24&255]).toLowerCase()}function ie(i,t,e){return Math.max(t,Math.min(e,i))}function xm(i,t){return(i%t+t)%t}function ec(i,t,e){return(1-e)*i+e*t}function pl(i){return Math.pow(2,Math.floor(Math.log2(i)))}function su(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function _m(i,t){if(t.constructor===Float32Array||typeof Float16Array!="undefined"&&t.constructor===Float16Array)return i;let e=su(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/e,-1)}function ym(i,t){if(t.constructor===Float32Array||typeof Float16Array!="undefined"&&t.constructor===Float16Array)return i;let e=su(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*e)}var cu=class cu{constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=ie(this.x,t.x,e.x),this.y=ie(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=ie(this.x,t,e),this.y=ie(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ie(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(ie(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*n-a*s+t.x,this.y=r*s+a*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};cu.prototype.isVector2=!0;var Wt=cu,wn=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,a,o){let l=n[s+0],c=n[s+1],u=n[s+2],h=n[s+3],f=r[a+0],d=r[a+1],p=r[a+2],v=r[a+3];if(h!==v||l!==f||c!==d||u!==p){let m=l*f+c*d+u*p+h*v;m<0&&(f=-f,d=-d,p=-p,v=-v,m=-m);let g=1-o;if(m<.9995){let _=Math.acos(m),E=Math.sin(_);g=Math.sin(g*_)/E,o=Math.sin(o*_)/E,l=l*g+f*o,c=c*g+d*o,u=u*g+p*o,h=h*g+v*o}else{l=l*g+f*o,c=c*g+d*o,u=u*g+p*o,h=h*g+v*o;let _=1/Math.sqrt(l*l+c*c+u*u+h*h);l*=_,c*=_,u*=_,h*=_}}t[e]=l,t[e+1]=c,t[e+2]=u,t[e+3]=h}static multiplyQuaternionsFlat(t,e,n,s,r,a){let o=n[s],l=n[s+1],c=n[s+2],u=n[s+3],h=r[a],f=r[a+1],d=r[a+2],p=r[a+3];return t[e]=o*p+u*h+l*d-c*f,t[e+1]=l*p+u*f+c*h-o*d,t[e+2]=c*p+u*d+o*f-l*h,t[e+3]=u*p-o*h-l*f-c*d,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,a=t._order,o=Math.cos,l=Math.sin,c=o(n/2),u=o(s/2),h=o(r/2),f=l(n/2),d=l(s/2),p=l(r/2);switch(a){case"XYZ":this._x=f*u*h+c*d*p,this._y=c*d*h-f*u*p,this._z=c*u*p+f*d*h,this._w=c*u*h-f*d*p;break;case"YXZ":this._x=f*u*h+c*d*p,this._y=c*d*h-f*u*p,this._z=c*u*p-f*d*h,this._w=c*u*h+f*d*p;break;case"ZXY":this._x=f*u*h-c*d*p,this._y=c*d*h+f*u*p,this._z=c*u*p+f*d*h,this._w=c*u*h-f*d*p;break;case"ZYX":this._x=f*u*h-c*d*p,this._y=c*d*h+f*u*p,this._z=c*u*p-f*d*h,this._w=c*u*h+f*d*p;break;case"YZX":this._x=f*u*h+c*d*p,this._y=c*d*h+f*u*p,this._z=c*u*p-f*d*h,this._w=c*u*h-f*d*p;break;case"XZY":this._x=f*u*h-c*d*p,this._y=c*d*h-f*u*p,this._z=c*u*p+f*d*h,this._w=c*u*h+f*d*p;break;default:Ot("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],a=e[1],o=e[5],l=e[9],c=e[2],u=e[6],h=e[10],f=n+o+h;if(f>0){let d=.5/Math.sqrt(f+1);this._w=.25/d,this._x=(u-l)*d,this._y=(r-c)*d,this._z=(a-s)*d}else if(n>o&&n>h){let d=2*Math.sqrt(1+n-o-h);this._w=(u-l)/d,this._x=.25*d,this._y=(s+a)/d,this._z=(r+c)/d}else if(o>h){let d=2*Math.sqrt(1+o-n-h);this._w=(r-c)/d,this._x=(s+a)/d,this._y=.25*d,this._z=(l+u)/d}else{let d=2*Math.sqrt(1+h-n-o);this._w=(a-s)/d,this._x=(r+c)/d,this._y=(l+u)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(ie(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,o=e._x,l=e._y,c=e._z,u=e._w;return this._x=n*u+a*o+s*c-r*l,this._y=s*u+a*l+r*o-n*c,this._z=r*u+a*c+n*l-s*o,this._w=a*u-n*o-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,o=this.dot(t);o<0&&(n=-n,s=-s,r=-r,a=-a,o=-o);let l=1-e;if(o<.9995){let c=Math.acos(o),u=Math.sin(c);l=Math.sin(l*c)/u,e=Math.sin(e*c)/u,this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this._onChangeCallback()}else this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},uu=class uu{constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Ah.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Ah.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,a=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,a=t.y,o=t.z,l=t.w,c=2*(a*s-o*n),u=2*(o*e-r*s),h=2*(r*n-a*e);return this.x=e+l*c+a*h-o*u,this.y=n+l*u+o*c-r*h,this.z=s+l*h+r*u-a*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=ie(this.x,t.x,e.x),this.y=ie(this.y,t.y,e.y),this.z=ie(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=ie(this.x,t,e),this.y=ie(this.y,t,e),this.z=ie(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ie(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,a=e.x,o=e.y,l=e.z;return this.x=s*l-r*o,this.y=r*a-n*l,this.z=n*o-s*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return nc.copy(this).projectOnVector(t),this.sub(nc)}reflect(t){return this.sub(nc.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(ie(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};uu.prototype.isVector3=!0;var V=uu,nc=new V,Ah=new wn,hu=class hu{constructor(t,e,n,s,r,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,l,c)}set(t,e,n,s,r,a,o,l,c){let u=this.elements;return u[0]=t,u[1]=s,u[2]=o,u[3]=e,u[4]=r,u[5]=l,u[6]=n,u[7]=a,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],u=n[4],h=n[7],f=n[2],d=n[5],p=n[8],v=s[0],m=s[3],g=s[6],_=s[1],E=s[4],y=s[7],T=s[2],M=s[5],x=s[8];return r[0]=a*v+o*_+l*T,r[3]=a*m+o*E+l*M,r[6]=a*g+o*y+l*x,r[1]=c*v+u*_+h*T,r[4]=c*m+u*E+h*M,r[7]=c*g+u*y+h*x,r[2]=f*v+d*_+p*T,r[5]=f*m+d*E+p*M,r[8]=f*g+d*y+p*x,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],u=t[8];return e*a*u-e*o*c-n*r*u+n*o*l+s*r*c-s*a*l}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],u=t[8],h=u*a-o*c,f=o*l-u*r,d=c*r-a*l,p=e*h+n*f+s*d;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let v=1/p;return t[0]=h*v,t[1]=(s*c-u*n)*v,t[2]=(o*n-s*a)*v,t[3]=f*v,t[4]=(u*e-s*l)*v,t[5]=(s*r-o*e)*v,t[6]=d*v,t[7]=(n*l-c*e)*v,t[8]=(a*e-n*r)*v,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*a+c*o)+a+t,-s*c,s*l,-s*(-c*a+l*o)+o+e,0,0,1),this}scale(t,e){return Jn("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(ic.makeScale(t,e)),this}rotate(t){return Jn("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(ic.makeRotation(-t)),this}translate(t,e){return Jn("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(ic.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}};hu.prototype.isMatrix3=!0;var zt=hu,ic=new zt,Th=new zt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Eh=new zt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function vm(){let i={enabled:!0,workingColorSpace:hr,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===ae&&(s.r=mi(s.r),s.g=mi(s.g),s.b=mi(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===ae&&(s.r=Ls(s.r),s.g=Ls(s.g),s.b=Ls(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===bi?fr:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[hr]:{primaries:t,whitePoint:n,transfer:fr,toXYZ:Th,fromXYZ:Eh,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Ve},outputColorSpaceConfig:{drawingBufferColorSpace:Ve}},[Ve]:{primaries:t,whitePoint:n,transfer:ae,toXYZ:Th,fromXYZ:Eh,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Ve}}}),i}var ne=vm();function mi(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Ls(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var _s,ao=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement=="undefined")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{_s===void 0&&(_s=dr("canvas")),_s.width=t.width,_s.height=t.height;let s=_s.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=_s}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement!="undefined"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement!="undefined"&&t instanceof HTMLCanvasElement||typeof ImageBitmap!="undefined"&&t instanceof ImageBitmap){let e=dr("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=mi(r[a]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(mi(e[n]/255)*255):e[n]=mi(e[n]);return{data:e,width:t.width,height:t.height}}else return Ot("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},Mm=0,Us=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Mm++}),this.uuid=Hr(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement!="undefined"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame!="undefined"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(sc(s[a].image)):r.push(sc(s[a]))}else r=sc(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function sc(i){return typeof HTMLImageElement!="undefined"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement!="undefined"&&i instanceof HTMLCanvasElement||typeof ImageBitmap!="undefined"&&i instanceof ImageBitmap?ao.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(Ot("Texture: Unable to serialize Texture."),{})}var bm=0,rc=new V,tn=class i extends Kn{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=Zn,s=Zn,r=Qe,a=rs,o=Hn,l=on,c=i.DEFAULT_ANISOTROPY,u=bi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:bm++}),this.uuid=Hr(),this.name="",this.source=new Us(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new Wt(0,0),this.repeat=new Wt(1,1),this.center=new Wt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new zt,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(rc).x}get height(){return this.source.getSize(rc).y}get depth(){return this.source.getSize(rc).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){Ot(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Ot(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Xc)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case no:t.x=t.x-Math.floor(t.x);break;case Zn:t.x=t.x<0?0:1;break;case io:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case no:t.y=t.y-Math.floor(t.y);break;case Zn:t.y=t.y<0?0:1;break;case io:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};tn.DEFAULT_IMAGE=null;tn.DEFAULT_MAPPING=Xc;tn.DEFAULT_ANISOTROPY=1;var fu=class fu{constructor(t=0,e=0,n=0,s=1){this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*e+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*e+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*e+a[7]*n+a[11]*s+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){let e=ie(t.w,-1,1);this.w=2*Math.acos(e);let n=Math.sqrt(1-e*e);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/n,this.y=t.y/n,this.z=t.z/n),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,l=t.elements,c=l[0],u=l[4],h=l[8],f=l[1],d=l[5],p=l[9],v=l[2],m=l[6],g=l[10];if(Math.abs(u-f)<.01&&Math.abs(h-v)<.01&&Math.abs(p-m)<.01){if(Math.abs(u+f)<.1&&Math.abs(h+v)<.1&&Math.abs(p+m)<.1&&Math.abs(c+d+g-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let E=(c+1)/2,y=(d+1)/2,T=(g+1)/2,M=(u+f)/4,x=(h+v)/4,A=(p+m)/4;return E>y&&E>T?E<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(E),s=M/n,r=x/n):y>T?y<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(y),n=M/s,r=A/s):T<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(T),n=x/r,s=A/r),this.set(n,s,r,e),this}let _=Math.sqrt((m-p)*(m-p)+(h-v)*(h-v)+(f-u)*(f-u));return Math.abs(_)<.001&&(_=1),this.x=(m-p)/_,this.y=(h-v)/_,this.z=(f-u)/_,this.w=Math.acos((c+d+g-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=ie(this.x,t.x,e.x),this.y=ie(this.y,t.y,e.y),this.z=ie(this.z,t.z,e.z),this.w=ie(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=ie(this.x,t,e),this.y=ie(this.y,t,e),this.z=ie(this.z,t,e),this.w=ie(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ie(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};fu.prototype.isVector4=!0;var de=fu,oo=class extends Kn{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Qe,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new de(0,0,t,e),this.scissorTest=!1,this.viewport=new de(0,0,t,e),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new tn({width:t,height:e,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:Qe,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let r=0,a=this.textures.length;r<a;r++){let o=this.textures[r],l=o.images?o.images[0]:o.image;l.width=t,l.height=e,l.depth=n,o.isData3DTexture!==!0&&(o.isArrayTexture=l.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=t,s.image.height=e,s.image.depth=n),this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new Us(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},fn=class extends oo{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},pr=class extends tn{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Ae,this.minFilter=Ae,this.wrapR=Zn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var lo=class extends tn{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Ae,this.minFilter=Ae,this.wrapR=Zn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var Eo=class Eo{constructor(t,e,n,s,r,a,o,l,c,u,h,f,d,p,v,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,l,c,u,h,f,d,p,v,m)}set(t,e,n,s,r,a,o,l,c,u,h,f,d,p,v,m){let g=this.elements;return g[0]=t,g[4]=e,g[8]=n,g[12]=s,g[1]=r,g[5]=a,g[9]=o,g[13]=l,g[2]=c,g[6]=u,g[10]=h,g[14]=f,g[3]=d,g[7]=p,g[11]=v,g[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Eo().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,n=t.elements,s=1/ys.setFromMatrixColumn(t,0).length(),r=1/ys.setFromMatrixColumn(t,1).length(),a=1/ys.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*a,e[9]=n[9]*a,e[10]=n[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(s),c=Math.sin(s),u=Math.cos(r),h=Math.sin(r);if(t.order==="XYZ"){let f=a*u,d=a*h,p=o*u,v=o*h;e[0]=l*u,e[4]=-l*h,e[8]=c,e[1]=d+p*c,e[5]=f-v*c,e[9]=-o*l,e[2]=v-f*c,e[6]=p+d*c,e[10]=a*l}else if(t.order==="YXZ"){let f=l*u,d=l*h,p=c*u,v=c*h;e[0]=f+v*o,e[4]=p*o-d,e[8]=a*c,e[1]=a*h,e[5]=a*u,e[9]=-o,e[2]=d*o-p,e[6]=v+f*o,e[10]=a*l}else if(t.order==="ZXY"){let f=l*u,d=l*h,p=c*u,v=c*h;e[0]=f-v*o,e[4]=-a*h,e[8]=p+d*o,e[1]=d+p*o,e[5]=a*u,e[9]=v-f*o,e[2]=-a*c,e[6]=o,e[10]=a*l}else if(t.order==="ZYX"){let f=a*u,d=a*h,p=o*u,v=o*h;e[0]=l*u,e[4]=p*c-d,e[8]=f*c+v,e[1]=l*h,e[5]=v*c+f,e[9]=d*c-p,e[2]=-c,e[6]=o*l,e[10]=a*l}else if(t.order==="YZX"){let f=a*l,d=a*c,p=o*l,v=o*c;e[0]=l*u,e[4]=v-f*h,e[8]=p*h+d,e[1]=h,e[5]=a*u,e[9]=-o*u,e[2]=-c*u,e[6]=d*h+p,e[10]=f-v*h}else if(t.order==="XZY"){let f=a*l,d=a*c,p=o*l,v=o*c;e[0]=l*u,e[4]=-h,e[8]=c*u,e[1]=f*h+v,e[5]=a*u,e[9]=d*h-p,e[2]=p*h-d,e[6]=o*u,e[10]=v*h+f}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Sm,t,wm)}lookAt(t,e,n){let s=this.elements;return un.subVectors(t,e),un.lengthSq()===0&&(un.z=1),un.normalize(),Ri.crossVectors(n,un),Ri.lengthSq()===0&&(Math.abs(n.z)===1?un.x+=1e-4:un.z+=1e-4,un.normalize(),Ri.crossVectors(n,un)),Ri.normalize(),ya.crossVectors(un,Ri),s[0]=Ri.x,s[4]=ya.x,s[8]=un.x,s[1]=Ri.y,s[5]=ya.y,s[9]=un.y,s[2]=Ri.z,s[6]=ya.z,s[10]=un.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],u=n[1],h=n[5],f=n[9],d=n[13],p=n[2],v=n[6],m=n[10],g=n[14],_=n[3],E=n[7],y=n[11],T=n[15],M=s[0],x=s[4],A=s[8],k=s[12],P=s[1],B=s[5],I=s[9],L=s[13],O=s[2],G=s[6],J=s[10],q=s[14],et=s[3],j=s[7],nt=s[11],vt=s[15];return r[0]=a*M+o*P+l*O+c*et,r[4]=a*x+o*B+l*G+c*j,r[8]=a*A+o*I+l*J+c*nt,r[12]=a*k+o*L+l*q+c*vt,r[1]=u*M+h*P+f*O+d*et,r[5]=u*x+h*B+f*G+d*j,r[9]=u*A+h*I+f*J+d*nt,r[13]=u*k+h*L+f*q+d*vt,r[2]=p*M+v*P+m*O+g*et,r[6]=p*x+v*B+m*G+g*j,r[10]=p*A+v*I+m*J+g*nt,r[14]=p*k+v*L+m*q+g*vt,r[3]=_*M+E*P+y*O+T*et,r[7]=_*x+E*B+y*G+T*j,r[11]=_*A+E*I+y*J+T*nt,r[15]=_*k+E*L+y*q+T*vt,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],a=t[1],o=t[5],l=t[9],c=t[13],u=t[2],h=t[6],f=t[10],d=t[14],p=t[3],v=t[7],m=t[11],g=t[15],_=l*d-c*f,E=o*d-c*h,y=o*f-l*h,T=a*d-c*u,M=a*f-l*u,x=a*h-o*u;return e*(v*_-m*E+g*y)-n*(p*_-m*T+g*M)+s*(p*E-v*T+g*x)-r*(p*y-v*M+m*x)}determinantAffine(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[1],a=t[5],o=t[9],l=t[2],c=t[6],u=t[10];return e*(a*u-o*c)-n*(r*u-o*l)+s*(r*c-a*l)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],u=t[8],h=t[9],f=t[10],d=t[11],p=t[12],v=t[13],m=t[14],g=t[15],_=e*o-n*a,E=e*l-s*a,y=e*c-r*a,T=n*l-s*o,M=n*c-r*o,x=s*c-r*l,A=u*v-h*p,k=u*m-f*p,P=u*g-d*p,B=h*m-f*v,I=h*g-d*v,L=f*g-d*m,O=_*L-E*I+y*B+T*P-M*k+x*A;if(O===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let G=1/O;return t[0]=(o*L-l*I+c*B)*G,t[1]=(s*I-n*L-r*B)*G,t[2]=(v*x-m*M+g*T)*G,t[3]=(f*M-h*x-d*T)*G,t[4]=(l*P-a*L-c*k)*G,t[5]=(e*L-s*P+r*k)*G,t[6]=(m*y-p*x-g*E)*G,t[7]=(u*x-f*y+d*E)*G,t[8]=(a*I-o*P+c*A)*G,t[9]=(n*P-e*I-r*A)*G,t[10]=(p*M-v*y+g*_)*G,t[11]=(h*y-u*M-d*_)*G,t[12]=(o*k-a*B-l*A)*G,t[13]=(e*B-n*k+s*A)*G,t[14]=(v*E-p*T-m*_)*G,t[15]=(u*T-h*E+f*_)*G,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,a=t.x,o=t.y,l=t.z,c=r*a,u=r*o;return this.set(c*a+n,c*o-s*l,c*l+s*o,0,c*o+s*l,u*o+n,u*l-s*a,0,c*l-s*o,u*l+s*a,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,a){return this.set(1,n,r,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,a=e._y,o=e._z,l=e._w,c=r+r,u=a+a,h=o+o,f=r*c,d=r*u,p=r*h,v=a*u,m=a*h,g=o*h,_=l*c,E=l*u,y=l*h,T=n.x,M=n.y,x=n.z;return s[0]=(1-(v+g))*T,s[1]=(d+y)*T,s[2]=(p-E)*T,s[3]=0,s[4]=(d-y)*M,s[5]=(1-(f+g))*M,s[6]=(m+_)*M,s[7]=0,s[8]=(p+E)*x,s[9]=(m-_)*x,s[10]=(1-(f+v))*x,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),e.identity(),this;let a=ys.set(s[0],s[1],s[2]).length(),o=ys.set(s[4],s[5],s[6]).length(),l=ys.set(s[8],s[9],s[10]).length();r<0&&(a=-a),Pn.copy(this);let c=1/a,u=1/o,h=1/l;return Pn.elements[0]*=c,Pn.elements[1]*=c,Pn.elements[2]*=c,Pn.elements[4]*=u,Pn.elements[5]*=u,Pn.elements[6]*=u,Pn.elements[8]*=h,Pn.elements[9]*=h,Pn.elements[10]*=h,e.setFromRotationMatrix(Pn),n.x=a,n.y=o,n.z=l,this}makePerspective(t,e,n,s,r,a,o=bn,l=!1){let c=this.elements,u=2*r/(e-t),h=2*r/(n-s),f=(e+t)/(e-t),d=(n+s)/(n-s),p,v;if(l)p=r/(a-r),v=a*r/(a-r);else if(o===bn)p=-(a+r)/(a-r),v=-2*a*r/(a-r);else if(o===Ns)p=-a/(a-r),v=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=u,c[4]=0,c[8]=f,c[12]=0,c[1]=0,c[5]=h,c[9]=d,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=v,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,s,r,a,o=bn,l=!1){let c=this.elements,u=2/(e-t),h=2/(n-s),f=-(e+t)/(e-t),d=-(n+s)/(n-s),p,v;if(l)p=1/(a-r),v=a/(a-r);else if(o===bn)p=-2/(a-r),v=-(a+r)/(a-r);else if(o===Ns)p=-1/(a-r),v=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=u,c[4]=0,c[8]=0,c[12]=f,c[1]=0,c[5]=h,c[9]=0,c[13]=d,c[2]=0,c[6]=0,c[10]=p,c[14]=v,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}};Eo.prototype.isMatrix4=!0;var oe=Eo,ys=new V,Pn=new oe,Sm=new V(0,0,0),wm=new V(1,1,1),Ri=new V,ya=new V,un=new V,Rh=new oe,Ch=new wn,Un=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],u=s[9],h=s[2],f=s[6],d=s[10];switch(e){case"XYZ":this._y=Math.asin(ie(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-u,d),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-ie(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(o,d),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-h,r),this._z=0);break;case"ZXY":this._x=Math.asin(ie(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-h,d),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-ie(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(f,d),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(ie(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-h,r)):(this._x=0,this._y=Math.atan2(o,d));break;case"XZY":this._z=Math.asin(-ie(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-u,d),this._y=0);break;default:Ot("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Rh.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Rh,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Ch.setFromEuler(this),this.setFromQuaternion(Ch,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Un.DEFAULT_ORDER="XYZ";var mr=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},Am=0,Ih=new V,vs=new wn,ui=new oe,va=new V,sr=new V,Tm=new V,Em=new wn,Ph=new V(1,0,0),Lh=new V(0,1,0),Dh=new V(0,0,1),Nh={type:"added"},Rm={type:"removed"},Ms={type:"childadded",child:null},ac={type:"childremoved",child:null},oc=!0,lc=!0,ue=class i extends Kn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Am++}),this.uuid=Hr(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new V,e=new Un,n=new wn,s=new V(1,1,1);function r(){n.setFromEuler(e,!1)}function a(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new oe},normalMatrix:{value:new zt}}),this.matrix=new oe,this.matrixWorld=new oe,this.matrixAutoUpdate=oc,this.matrixWorldAutoUpdate=lc,this.matrixWorldNeedsUpdate=!1,this.layers=new mr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return vs.setFromAxisAngle(t,e),this.quaternion.multiply(vs),this}rotateOnWorldAxis(t,e){return vs.setFromAxisAngle(t,e),this.quaternion.premultiply(vs),this}rotateX(t){return this.rotateOnAxis(Ph,t)}rotateY(t){return this.rotateOnAxis(Lh,t)}rotateZ(t){return this.rotateOnAxis(Dh,t)}translateOnAxis(t,e){return Ih.copy(t).applyQuaternion(this.quaternion),this.position.add(Ih.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Ph,t)}translateY(t){return this.translateOnAxis(Lh,t)}translateZ(t){return this.translateOnAxis(Dh,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(ui.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?va.copy(t):va.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),sr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ui.lookAt(sr,va,this.up):ui.lookAt(va,sr,this.up),this.quaternion.setFromRotationMatrix(ui),s&&(ui.extractRotation(s.matrixWorld),vs.setFromRotationMatrix(ui),this.quaternion.premultiply(vs.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(Ut("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Nh),Ms.child=t,this.dispatchEvent(Ms),Ms.child=null):Ut("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Rm),ac.child=t,this.dispatchEvent(ac),ac.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),ui.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),ui.multiply(t.parent.matrixWorld)),t.applyMatrix4(ui),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Nh),Ms.child=t,this.dispatchEvent(Ms),Ms.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(sr,t,Tm),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(sr,Em,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,n=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*n-r[8]*s,r[13]+=n-r[1]*e-r[5]*n-r[9]*s,r[14]+=s-r[2]*e-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,n)}return n}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(t))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){let h=l[c];r(t.shapes,h)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(t.materials,this.material[l]));s.material=o}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(t.animations,l))}}if(e){let o=a(t.geometries),l=a(t.materials),c=a(t.textures),u=a(t.images),h=a(t.shapes),f=a(t.skeletons),d=a(t.animations),p=a(t.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),u.length>0&&(n.images=u),h.length>0&&(n.shapes=h),f.length>0&&(n.skeletons=f),d.length>0&&(n.animations=d),p.length>0&&(n.nodes=p)}return n.object=s,n;function a(o){let l=[];for(let c in o){let u=o[c];delete u.metadata,l.push(u)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return Jn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),oc}static set DEFAULT_MATRIX_AUTO_UPDATE(t){Jn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),oc=t}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return Jn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),lc}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(t){Jn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),lc=t}};ue.DEFAULT_UP=new V(0,1,0);var ce=class extends ue{constructor(){super(),this.isGroup=!0,this.type="Group"}},Cm={type:"move"},Fs=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new ce,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new ce,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new V,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new V),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new ce,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new V,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new V,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){a=!0;for(let v of t.hand.values()){let m=e.getJointPose(v,n),g=this._getHandJoint(c,v);m!==null&&(g.matrix.fromArray(m.transform.matrix),g.matrix.decompose(g.position,g.quaternion,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=m.radius),g.visible=m!==null}let u=c.joints["index-finger-tip"],h=c.joints["thumb-tip"],f=u.position.distanceTo(h.position),d=.02,p=.005;c.inputState.pinching&&f>d+p?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&f<=d-p&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));o!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Cm)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new ce;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},Of={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Ln={h:0,s:0,l:0},Zi={h:0,s:0,l:0};function cc(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var Et=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Ve){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,ne.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=ne.workingColorSpace){return this.r=t,this.g=e,this.b=n,ne.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=ne.workingColorSpace){if(t=xm(t,1),e=ie(e,0,1),n=ie(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,a=2*n-r;this.r=cc(a,r,t+1/3),this.g=cc(a,r,t),this.b=cc(a,r,t-1/3)}return ne.colorSpaceToWorking(this,s),this}setStyle(t,e=Ve){function n(r){r!==void 0&&parseFloat(r)<1&&Ot("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:Ot("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);Ot("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Ve){let n=Of[t.toLowerCase()];return n!==void 0?this.setHex(n,e):Ot("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=mi(t.r),this.g=mi(t.g),this.b=mi(t.b),this}copyLinearToSRGB(t){return this.r=Ls(t.r),this.g=Ls(t.g),this.b=Ls(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Ve){return ne.workingToColorSpace(je.copy(this),t),Math.round(ie(je.r*255,0,255))*65536+Math.round(ie(je.g*255,0,255))*256+Math.round(ie(je.b*255,0,255))}getHexString(t=Ve){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=ne.workingColorSpace){ne.workingToColorSpace(je.copy(this),e);let n=je.r,s=je.g,r=je.b,a=Math.max(n,s,r),o=Math.min(n,s,r),l,c,u=(o+a)/2;if(o===a)l=0,c=0;else{let h=a-o;switch(c=u<=.5?h/(a+o):h/(2-a-o),a){case n:l=(s-r)/h+(s<r?6:0);break;case s:l=(r-n)/h+2;break;case r:l=(n-s)/h+4;break}l/=6}return t.h=l,t.s=c,t.l=u,t}getRGB(t,e=ne.workingColorSpace){return ne.workingToColorSpace(je.copy(this),e),t.r=je.r,t.g=je.g,t.b=je.b,t}getStyle(t=Ve){ne.workingToColorSpace(je.copy(this),t);let e=je.r,n=je.g,s=je.b;return t!==Ve?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(Ln),this.setHSL(Ln.h+t,Ln.s+e,Ln.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Ln),t.getHSL(Zi),Ln.s===0&&(Ln.h=Zi.h),Zi.s===0&&(Zi.h=Ln.h);let n=ec(Ln.h,Zi.h,e),s=ec(Ln.s,Zi.s,e),r=ec(Ln.l,Zi.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},je=new Et;Et.NAMES=Of;var gr=class i{constructor(t,e=1,n=1e3){this.isFog=!0,this.name="",this.color=new Et(t),this.near=e,this.far=n}clone(){return new i(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},xr=class extends ue{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Un,this.environmentIntensity=1,this.environmentRotation=new Un,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},Dn=new V,hi=new V,uc=new V,fi=new V,bs=new V,Ss=new V,kh=new V,hc=new V,fc=new V,dc=new V,pc=new de,mc=new de,gc=new de,_r=class i{constructor(t=new V,e=new V,n=new V){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),Dn.subVectors(t,e),s.cross(Dn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){Dn.subVectors(s,e),hi.subVectors(n,e),uc.subVectors(t,e);let a=Dn.dot(Dn),o=Dn.dot(hi),l=Dn.dot(uc),c=hi.dot(hi),u=hi.dot(uc),h=a*c-o*o;if(h===0)return r.set(0,0,0),null;let f=1/h,d=(c*l-o*u)*f,p=(a*u-o*l)*f;return r.set(1-d-p,p,d)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,fi)===null?!1:fi.x>=0&&fi.y>=0&&fi.x+fi.y<=1}static getInterpolation(t,e,n,s,r,a,o,l){return this.getBarycoord(t,e,n,s,fi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,fi.x),l.addScaledVector(a,fi.y),l.addScaledVector(o,fi.z),l)}static getInterpolatedAttribute(t,e,n,s,r,a){return pc.setScalar(0),mc.setScalar(0),gc.setScalar(0),pc.fromBufferAttribute(t,e),mc.fromBufferAttribute(t,n),gc.fromBufferAttribute(t,s),a.setScalar(0),a.addScaledVector(pc,r.x),a.addScaledVector(mc,r.y),a.addScaledVector(gc,r.z),a}static isFrontFacing(t,e,n,s){return Dn.subVectors(n,e),hi.subVectors(t,e),Dn.cross(hi).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Dn.subVectors(this.c,this.b),hi.subVectors(this.a,this.b),Dn.cross(hi).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,a,o;bs.subVectors(s,n),Ss.subVectors(r,n),hc.subVectors(t,n);let l=bs.dot(hc),c=Ss.dot(hc);if(l<=0&&c<=0)return e.copy(n);fc.subVectors(t,s);let u=bs.dot(fc),h=Ss.dot(fc);if(u>=0&&h<=u)return e.copy(s);let f=l*h-u*c;if(f<=0&&l>=0&&u<=0&&l-u>0)return a=l/(l-u),e.copy(n).addScaledVector(bs,a);dc.subVectors(t,r);let d=bs.dot(dc),p=Ss.dot(dc);if(p>=0&&d<=p)return e.copy(r);let v=d*c-l*p;if(v<=0&&c>=0&&p<=0)return o=c/(c-p),e.copy(n).addScaledVector(Ss,o);let m=u*p-d*h;if(m<=0&&h-u>=0&&d-p>=0)return kh.subVectors(r,s),o=(h-u)/(h-u+(d-p)),e.copy(s).addScaledVector(kh,o);let g=1/(m+v+f);return a=v*g,o=f*g,e.copy(n).addScaledVector(bs,a).addScaledVector(Ss,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Qn=class{constructor(t=new V(1/0,1/0,1/0),e=new V(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(Nn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(Nn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=Nn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,Nn):Nn.fromBufferAttribute(r,a),Nn.applyMatrix4(t.matrixWorld),this.expandByPoint(Nn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Ma.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Ma.copy(n.boundingBox)),Ma.applyMatrix4(t.matrixWorld),this.union(Ma)}let s=t.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return t.isEmpty()?!1:(this.clampPoint(t.center,Nn),Nn.distanceToSquared(t.center)<=t.radius*t.radius)}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty()||(this.getCenter(rr),ba.subVectors(this.max,rr),ws.subVectors(t.a,rr),As.subVectors(t.b,rr),Ts.subVectors(t.c,rr),!xc(Im,ws,As,Ts,ba)))return!1;Ci.subVectors(As,ws),Ii.subVectors(Ts,As),Ji.subVectors(ws,Ts);let e=[0,-Ci.z,Ci.y,0,-Ii.z,Ii.y,0,-Ji.z,Ji.y,Ci.z,0,-Ci.x,Ii.z,0,-Ii.x,Ji.z,0,-Ji.x,-Ci.y,Ci.x,0,-Ii.y,Ii.x,0,-Ji.y,Ji.x,0];return xc(e,ws,As,Ts,ba)?(Sa.crossVectors(Ci,Ii),e=[Sa.x,Sa.y,Sa.z],xc(e,ws,As,Ts,ba)):!1}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Nn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Nn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(di[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),di[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),di[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),di[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),di[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),di[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),di[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),di[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(di),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},di=[new V,new V,new V,new V,new V,new V,new V,new V],Nn=new V,Ma=new Qn,ws=new V,As=new V,Ts=new V,Ci=new V,Ii=new V,Ji=new V,rr=new V,ba=new V,Sa=new V,$i=new V,Im=[1,0,0,0,1,0,0,0,1];function xc(i,t,e,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){$i.fromArray(i,r);let o=s.x*Math.abs($i.x)+s.y*Math.abs($i.y)+s.z*Math.abs($i.z),l=t.dot($i),c=e.dot($i),u=n.dot($i);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>o)return!1}return!0}var Ie=new V,wa=new Wt,Pm=0,Sn=class extends Kn{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Pm++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Df,this.updateRanges=[],this.gpuType=pn,this.version=0,this._normalizationScale=t!==void 0?su(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)wa.fromBufferAttribute(this,e),wa.applyMatrix3(t),this.setXY(e,wa.x,wa.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Ie.fromBufferAttribute(this,e),Ie.applyMatrix3(t),this.setXYZ(e,Ie.x,Ie.y,Ie.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Ie.fromBufferAttribute(this,e),Ie.applyMatrix4(t),this.setXYZ(e,Ie.x,Ie.y,Ie.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Ie.fromBufferAttribute(this,e),Ie.applyNormalMatrix(t),this.setXYZ(e,Ie.x,Ie.y,Ie.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Ie.fromBufferAttribute(this,e),Ie.transformDirection(t),this.setXYZ(e,Ie.x,Ie.y,Ie.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):_m(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):ym(t,this.array)}},yr=class extends Sn{constructor(t,e,n){super(new Int8Array(t),e,n)}};var ts=class extends Sn{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var vr=class extends Sn{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var Vt=class extends Sn{constructor(t,e,n){super(new Float32Array(t),e,n)}},Lm=new Qn,ar=new V,_c=new V,gi=class{constructor(t=new V,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):Lm.setFromPoints(t).getCenter(n);let s=0;for(let r=0,a=t.length;r<a;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return this.radius>=0&&t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){if(this.isEmpty()||t.isEmpty())return!1;let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;ar.subVectors(t,this.center);let e=ar.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(ar,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(_c.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(ar.copy(t.center).add(_c)),this.expandByPoint(ar.copy(t.center).sub(_c))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},Dm=0,Mn=new oe,yc=new ue,Es=new V,hn=new Qn,or=new Qn,Yn=new V,Aa=new V,Ta=new V,be=class i extends Kn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Dm++}),this.uuid=Hr(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(pm(t)?vr:ts)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new zt().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return Mn.makeRotationFromQuaternion(t),this.applyMatrix4(Mn),this}rotateX(t){return Mn.makeRotationX(t),this.applyMatrix4(Mn),this}rotateY(t){return Mn.makeRotationY(t),this.applyMatrix4(Mn),this}rotateZ(t){return Mn.makeRotationZ(t),this.applyMatrix4(Mn),this}translate(t,e,n){return Mn.makeTranslation(t,e,n),this.applyMatrix4(Mn),this}scale(t,e,n){return Mn.makeScale(t,e,n),this.applyMatrix4(Mn),this}lookAt(t){return yc.lookAt(t),yc.updateMatrix(),this.applyMatrix4(yc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Es).negate(),this.translate(Es.x,Es.y,Es.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let a=t[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Vt(n,3))}else{let n=Math.min(t.length,e.count);for(let s=0;s<n;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&Ot("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Qn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Ut("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new V(-1/0,-1/0,-1/0),new V(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];hn.setFromBufferAttribute(r),this.morphTargetsRelative?(Aa.addVectors(this.boundingBox.min,hn.min),Ta.addVectors(this.boundingBox.max,hn.max),this.boundingBox.expandByPoint(Aa),this.boundingBox.expandByPoint(Ta)):(this.boundingBox.expandByPoint(hn.min),this.boundingBox.expandByPoint(hn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Ut('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new gi);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Ut("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new V,1/0);return}if(t){let n=this.boundingSphere.center;if(hn.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let o=e[r];or.setFromBufferAttribute(o),this.morphTargetsRelative?(Aa.addVectors(hn.min,or.min),Ta.addVectors(hn.max,or.max),hn.expandByPoint(Aa),hn.expandByPoint(Ta)):(hn.expandByPoint(or.min),hn.expandByPoint(or.max))}hn.getCenter(n);let s=0;for(let r=0,a=t.count;r<a;r++)Yn.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(Yn));if(e)for(let r=0,a=e.length;r<a;r++){let o=e[r],l=this.morphTargetsRelative;for(let c=0,u=o.count;c<u;c++)Yn.fromBufferAttribute(o,c),l&&(Es.fromBufferAttribute(t,c),Yn.add(Es)),s=Math.max(s,n.distanceToSquared(Yn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&Ut('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){Ut("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new Sn(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));let o=[],l=[],c=new Uint8Array(n.count);for(let k=0;k<n.count;k++)o[k]=new V,l[k]=new V;let u=new V,h=new V,f=new V,d=new Wt,p=new Wt,v=new Wt,m=new V,g=new V;function _(k,P,B){c[k]=c[P]=c[B]=1,u.fromBufferAttribute(n,k),h.fromBufferAttribute(n,P),f.fromBufferAttribute(n,B),d.fromBufferAttribute(r,k),p.fromBufferAttribute(r,P),v.fromBufferAttribute(r,B),h.sub(u),f.sub(u),p.sub(d),v.sub(d);let I=1/(p.x*v.y-v.x*p.y);isFinite(I)&&(m.copy(h).multiplyScalar(v.y).addScaledVector(f,-p.y).multiplyScalar(I),g.copy(f).multiplyScalar(p.x).addScaledVector(h,-v.x).multiplyScalar(I),o[k].add(m),o[P].add(m),o[B].add(m),l[k].add(g),l[P].add(g),l[B].add(g))}let E=this.groups;E.length===0&&(E=[{start:0,count:t.count}]);for(let k=0,P=E.length;k<P;++k){let B=E[k],I=B.start,L=B.count;for(let O=I,G=Math.min(t.count,I+L);O<G;O+=3)_(t.getX(O+0),t.getX(O+1),t.getX(O+2))}let y=new V,T=new V,M=new V,x=new V;function A(k){M.fromBufferAttribute(s,k),x.copy(M);let P=o[k];y.copy(P),y.sub(M.multiplyScalar(M.dot(P))).normalize(),y.lengthSq()===0&&(Math.abs(x.x)<.9?y.set(1,0,0):y.set(0,1,0),y.crossVectors(x,y).normalize()),T.crossVectors(x,P);let I=T.dot(l[k])<0?-1:1;a.setXYZW(k,y.x,y.y,y.z,I)}for(let k=0,P=n.count;k<P;++k)c[k]&&A(k);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new Sn(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let f=0,d=n.count;f<d;f++)n.setXYZ(f,0,0,0);let s=new V,r=new V,a=new V,o=new V,l=new V,c=new V,u=new V,h=new V;if(t)for(let f=0,d=t.count;f<d;f+=3){let p=t.getX(f+0),v=t.getX(f+1),m=t.getX(f+2);s.fromBufferAttribute(e,p),r.fromBufferAttribute(e,v),a.fromBufferAttribute(e,m),u.subVectors(a,r),h.subVectors(s,r),u.cross(h),o.fromBufferAttribute(n,p),l.fromBufferAttribute(n,v),c.fromBufferAttribute(n,m),o.add(u),l.add(u),c.add(u),n.setXYZ(p,o.x,o.y,o.z),n.setXYZ(v,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let f=0,d=e.count;f<d;f+=3)s.fromBufferAttribute(e,f+0),r.fromBufferAttribute(e,f+1),a.fromBufferAttribute(e,f+2),u.subVectors(a,r),h.subVectors(s,r),u.cross(h),n.setXYZ(f+0,u.x,u.y,u.z),n.setXYZ(f+1,u.x,u.y,u.z),n.setXYZ(f+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Yn.fromBufferAttribute(t,e),Yn.normalize(),t.setXYZ(e,Yn.x,Yn.y,Yn.z)}toNonIndexed(){function t(o,l){let c=o.array,u=o.itemSize,h=o.normalized,f=new c.constructor(l.length*u),d=0,p=0;for(let v=0,m=l.length;v<m;v++){o.isInterleavedBufferAttribute?d=l[v]*o.data.stride+o.offset:d=l[v]*u;for(let g=0;g<u;g++)f[p++]=c[d++]}return new Sn(f,u,h)}if(this.index===null)return Ot("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=t(l,n);e.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let u=0,h=c.length;u<h;u++){let f=c[u],d=t(f,n);l.push(d)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let c=n[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],u=[];for(let h=0,f=c.length;h<f;h++){let d=c[h];u.push(d.toJSON(t.data))}u.length>0&&(s[l]=u,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let s=t.attributes;for(let c in s){let u=s[c];this.setAttribute(c,u.clone(e))}let r=t.morphAttributes;for(let c in r){let u=[],h=r[c];for(let f=0,d=h.length;f<d;f++)u.push(h[f].clone(e));this.morphAttributes[c]=u}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let c=0,u=a.length;c<u;c++){let h=a[c];this.addGroup(h.start,h.count,h.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var vc=new V,Nm=new V,km=new zt,kn=class{constructor(t=new V(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=vc.subVectors(n,e).cross(Nm.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){let s=t.delta(vc),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let a=-(t.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:e.copy(t.start).addScaledVector(s,a)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||km.getNormalMatrix(t),s=this.coplanarPoint(vc).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},Um=0,xi=class extends Kn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Um++}),this.uuid=Hr(),this.name="",this.type="Material",this.blending=Bs,this.side=Oi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Uc,this.blendDst=Fc,this.blendEquation=ss,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Et(0,0,0),this.blendAlpha=0,this.depthFunc=Ds,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Ef,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=ja,this.stencilZFail=ja,this.stencilZPass=ja,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){Ot(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Ot(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(e){let r=s(t.textures),a=s(t.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new Et().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance===null?1/0:t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n=>new kn().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new Wt().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Wt().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}};var pi=new V,Mc=new V,Ea=new V,Ra=new V,Mr=class{constructor(t=new V,e=new V(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,pi)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=pi.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(pi.copy(this.origin).addScaledVector(this.direction,e),pi.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){Mc.copy(t).add(e).multiplyScalar(.5),Ea.copy(e).sub(t).normalize(),Ra.copy(this.origin).sub(Mc);let r=t.distanceTo(e)*.5,a=-this.direction.dot(Ea),o=Ra.dot(this.direction),l=-Ra.dot(Ea),c=Ra.lengthSq(),u=Math.abs(1-a*a),h,f,d,p;if(u>0)if(h=a*l-o,f=a*o-l,p=r*u,h>=0)if(f>=-p)if(f<=p){let v=1/u;h*=v,f*=v,d=h*(h+a*f+2*o)+f*(a*h+f+2*l)+c}else f=r,h=Math.max(0,-(a*f+o)),d=-h*h+f*(f+2*l)+c;else f=-r,h=Math.max(0,-(a*f+o)),d=-h*h+f*(f+2*l)+c;else f<=-p?(h=Math.max(0,-(-a*r+o)),f=h>0?-r:Math.min(Math.max(-r,-l),r),d=-h*h+f*(f+2*l)+c):f<=p?(h=0,f=Math.min(Math.max(-r,-l),r),d=f*(f+2*l)+c):(h=Math.max(0,-(a*r+o)),f=h>0?r:Math.min(Math.max(-r,-l),r),d=-h*h+f*(f+2*l)+c);else f=a>0?-r:r,h=Math.max(0,-(a*f+o)),d=-h*h+f*(f+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,h),s&&s.copy(Mc).addScaledVector(Ea,f),d}intersectSphere(t,e){if(t.radius<0)return null;pi.subVectors(t.center,this.origin);let n=pi.dot(this.direction),s=pi.dot(pi)-n*n,r=t.radius*t.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,a,o,l,c=1/this.direction.x,u=1/this.direction.y,h=1/this.direction.z,f=this.origin;return c>=0?(n=(t.min.x-f.x)*c,s=(t.max.x-f.x)*c):(n=(t.max.x-f.x)*c,s=(t.min.x-f.x)*c),u>=0?(r=(t.min.y-f.y)*u,a=(t.max.y-f.y)*u):(r=(t.max.y-f.y)*u,a=(t.min.y-f.y)*u),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),h>=0?(o=(t.min.z-f.z)*h,l=(t.max.z-f.z)*h):(o=(t.max.z-f.z)*h,l=(t.min.z-f.z)*h),n>l||o>s)||((o>n||n!==n)&&(n=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,pi)!==null}intersectTriangle(t,e,n,s,r){let a=this.origin,o=this.direction,l=o.x,c=o.y,u=o.z,h=t.x-a.x,f=t.y-a.y,d=t.z-a.z,p=e.x-a.x,v=e.y-a.y,m=e.z-a.z,g=n.x-a.x,_=n.y-a.y,E=n.z-a.z,y=Math.abs(l),T=Math.abs(c),M=Math.abs(u),x,A,k,P,B,I,L,O,G,J,q,et;if(y>=T&&y>=M?(k=l,I=h,G=p,et=g,l>=0?(x=c,A=u,P=f,B=d,L=v,O=m,J=_,q=E):(x=u,A=c,P=d,B=f,L=m,O=v,J=E,q=_)):T>=M?(k=c,I=f,G=v,et=_,c>=0?(x=u,A=l,P=d,B=h,L=m,O=p,J=E,q=g):(x=l,A=u,P=h,B=d,L=p,O=m,J=g,q=E)):(k=u,I=d,G=m,et=E,u>=0?(x=l,A=c,P=h,B=f,L=p,O=v,J=g,q=_):(x=c,A=l,P=f,B=h,L=v,O=p,J=_,q=g)),k===0)return null;let j=x/k,nt=A/k,vt=1/k,bt=P-j*I,Kt=B-nt*I,Q=L-j*G,xt=O-nt*G,wt=J-j*et,Lt=q-nt*et,_t=wt*xt-Lt*Q,Ht=bt*Lt-Kt*wt,Re=Q*Kt-xt*bt;if(s){if(_t<0||Ht<0||Re<0)return null}else if((_t<0||Ht<0||Re<0)&&(_t>0||Ht>0||Re>0))return null;let Dt=_t+Ht+Re;if(Dt===0)return null;let le=vt*(_t*I+Ht*G+Re*et);return(Dt>0?le<0:le>0)?null:this.at(le/Dt,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},pe=class extends xi{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Et(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Un,this.combine=Ro,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},Uh=new oe,Ki=new Mr,Ca=new gi,Fh=new V,Ia=new V,Pa=new V,La=new V,Oh=new V,zh=new V,Bh=new V,Da=new Wt,Na=new Wt,ka=new Wt,bc=new de,Ua=new de,Gh=new V,Fa=new V,Xt=class extends ue{constructor(t=new be,e=new pe){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this.count=t.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){return this.getVertexAttribute("position",t,e)}getVertexAttribute(t,e,n){let s=this.geometry,r=s.attributes[t],a=s.morphAttributes[t],o=s.morphTargetsRelative;n.fromBufferAttribute(r,e);let l=this.morphTargetInfluences;if(a&&l){Ua.setScalar(0);for(let c=0,u=a.length;c<u;c++){let h=l[c];h!==0&&(bc.fromBufferAttribute(a[c],e),o?Ua.addScaledVector(bc,h):Ua.addScaledVector(bc.sub(n),h))}n.add(Ua)}return n}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Ca.copy(n.boundingSphere),Ca.applyMatrix4(r),Ki.copy(t.ray).recast(t.near),!(Ca.containsPoint(Ki.origin)===!1&&(Ki.intersectSphere(Ca,Fh)===null||Ki.origin.distanceToSquared(Fh)>(t.far-t.near)**2))&&(Uh.copy(r).invert(),Ki.copy(t.ray).applyMatrix4(Uh),!(n.boundingBox!==null&&Ki.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,Ki)))}_computeIntersections(t,e,n){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,u=r.attributes.uv1,h=r.attributes.normal,f=r.groups,d=r.drawRange;if(o!==null)if(Array.isArray(a))for(let p=0,v=f.length;p<v;p++){let m=f[p],g=a[m.materialIndex],_=Math.max(m.start,d.start),E=Math.min(o.count,Math.min(m.start+m.count,d.start+d.count));for(let y=_,T=E;y<T;y+=3){let M=o.getX(y),x=o.getX(y+1),A=o.getX(y+2);s=Oa(this,g,t,n,c,u,h,M,x,A),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let p=Math.max(0,d.start),v=Math.min(o.count,d.start+d.count);for(let m=p,g=v;m<g;m+=3){let _=o.getX(m),E=o.getX(m+1),y=o.getX(m+2);s=Oa(this,a,t,n,c,u,h,_,E,y),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let p=0,v=f.length;p<v;p++){let m=f[p],g=a[m.materialIndex],_=Math.max(m.start,d.start),E=Math.min(l.count,Math.min(m.start+m.count,d.start+d.count));for(let y=_,T=E;y<T;y+=3){let M=y,x=y+1,A=y+2;s=Oa(this,g,t,n,c,u,h,M,x,A),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let p=Math.max(0,d.start),v=Math.min(l.count,d.start+d.count);for(let m=p,g=v;m<g;m+=3){let _=m,E=m+1,y=m+2;s=Oa(this,a,t,n,c,u,h,_,E,y),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}}};function Fm(i,t,e,n,s,r,a,o){let l;if(t.side===Ne?l=n.intersectTriangle(a,r,s,!0,o):l=n.intersectTriangle(s,r,a,t.side===Oi,o),l===null)return null;Fa.copy(o),Fa.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(Fa);return c<e.near||c>e.far?null:{distance:c,point:Fa.clone(),object:i}}function Oa(i,t,e,n,s,r,a,o,l,c){i.getVertexAttribute("position",o,Ia),i.getVertexAttribute("position",l,Pa),i.getVertexAttribute("position",c,La);let u=Fm(i,t,e,n,Ia,Pa,La,Gh);if(u){let h=new V;_r.getBarycoord(Gh,Ia,Pa,La,h),s&&(i.getVertexAttribute("uv",o,Da),i.getVertexAttribute("uv",l,Na),i.getVertexAttribute("uv",c,ka),u.uv=new Wt().addScaledVector(Da,h.x).addScaledVector(Na,h.y).addScaledVector(ka,h.z)),r&&(i.getVertexAttribute("uv1",o,Da),i.getVertexAttribute("uv1",l,Na),i.getVertexAttribute("uv1",c,ka),u.uv1=new Wt().addScaledVector(Da,h.x).addScaledVector(Na,h.y).addScaledVector(ka,h.z)),a&&(i.getVertexAttribute("normal",o,Oh),i.getVertexAttribute("normal",l,zh),i.getVertexAttribute("normal",c,Bh),u.normal=new V().addScaledVector(Oh,h.x).addScaledVector(zh,h.y).addScaledVector(Bh,h.z),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));let f={a:o,b:l,c,normal:new V,materialIndex:0};_r.getNormal(Ia,Pa,La,f.normal),u.face=f,u.barycoord=h}return u}var br=class extends tn{constructor(t=null,e=1,n=1,s,r,a,o,l,c=Ae,u=Ae,h,f){super(null,a,o,l,c,u,s,r,h,f),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Sr=class extends Sn{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},Rs=new oe,Vh=new oe,za=[],Hh=new Qn,Om=new oe,lr=new Xt,cr=new gi,He=class extends Xt{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Sr(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,Om)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Qn),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Rs),Hh.copy(t.boundingBox).applyMatrix4(Rs),this.boundingBox.union(Hh)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new gi),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Rs),cr.copy(t.boundingSphere).applyMatrix4(Rs),this.boundingSphere.union(cr)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,a=t*r+1;for(let o=0;o<n.length;o++)n[o]=s[a+o]}raycast(t,e){let n=this.matrixWorld,s=this.count;if(lr.geometry=this.geometry,lr.material=this.material,lr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),cr.copy(this.boundingSphere),cr.applyMatrix4(n),t.ray.intersectsSphere(cr)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Rs),Vh.multiplyMatrices(n,Rs),lr.matrixWorld=Vh,lr.raycast(t,za);for(let a=0,o=za.length;a<o;a++){let l=za[a];l.instanceId=r,l.object=this,e.push(l)}za.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new Sr(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new br(new Float32Array(s*this.count),s,this.count,Do,pn));let r=this.morphTexture.source.data.data,a=0;for(let c=0;c<n.length;c++)a+=n[c];let o=this.geometry.morphTargetsRelative?1:1-a,l=s*t;return r[l]=o,r.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},Qi=new gi,zm=new Wt(.5,.5),Ba=new V,Li=class{constructor(t=new kn,e=new kn,n=new kn,s=new kn,r=new kn,a=new kn){this.planes=[t,e,n,s,r,a]}set(t,e,n,s,r,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=bn,n=!1){let s=this.planes,r=t.elements,a=r[0],o=r[1],l=r[2],c=r[3],u=r[4],h=r[5],f=r[6],d=r[7],p=r[8],v=r[9],m=r[10],g=r[11],_=r[12],E=r[13],y=r[14],T=r[15];if(s[0].setComponents(c-a,d-u,g-p,T-_).normalize(),s[1].setComponents(c+a,d+u,g+p,T+_).normalize(),s[2].setComponents(c+o,d+h,g+v,T+E).normalize(),s[3].setComponents(c-o,d-h,g-v,T-E).normalize(),n)s[4].setComponents(l,f,m,y).normalize(),s[5].setComponents(c-l,d-f,g-m,T-y).normalize();else if(s[4].setComponents(c-l,d-f,g-m,T-y).normalize(),e===bn)s[5].setComponents(c+l,d+f,g+m,T+y).normalize();else if(e===Ns)s[5].setComponents(l,f,m,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Qi.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Qi.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Qi)}intersectsSprite(t){Qi.center.set(0,0,0);let e=zm.distanceTo(t.center);return Qi.radius=.7071067811865476+e,Qi.applyMatrix4(t.matrixWorld),this.intersectsSphere(Qi)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(Ba.x=s.normal.x>0?t.max.x:t.min.x,Ba.y=s.normal.y>0?t.max.y:t.min.y,Ba.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Ba)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Wh=new oe,co=class i{constructor(){this.coordinateSystem=bn,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,n=this._frustums;for(let s=0;s<e.length;s++){let r=e[s];Wh.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new Li),n[s].setFromProjectionMatrix(Wh,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,n=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new Li),e[s].copy(n[s]);return this._count=t._count,this}clone(){return new i().copy(this)}};var Di=class extends xi{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Et(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},Xh=new oe,Rc=new Mr,Ga=new gi,Va=new V,es=class extends ue{constructor(t=new be,e=new Di){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Ga.copy(n.boundingSphere),Ga.applyMatrix4(s),Ga.radius+=r,t.ray.intersectsSphere(Ga)===!1)return;Xh.copy(s).invert(),Rc.copy(t.ray).applyMatrix4(Xh);let o=r/s.getMaxScaleOnAxis(),l=o*o,c=n.index,h=n.attributes.position;if(c!==null){let f=Math.max(0,a.start),d=Math.min(c.count,a.start+a.count);for(let p=f,v=d;p<v;p++){let m=c.getX(p);Va.fromBufferAttribute(h,m),qh(Va,m,l,s,t,e,this)}}else{let f=Math.max(0,a.start),d=Math.min(h.count,a.start+a.count);for(let p=f,v=d;p<v;p++)Va.fromBufferAttribute(h,p),qh(Va,p,l,s,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function qh(i,t,e,n,s,r,a){let o=Rc.distanceSqToPoint(i);if(o<e){let l=new V;Rc.closestPointToPoint(i,l),l.applyMatrix4(n);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:a})}}var wr=class extends tn{constructor(t=[],e=Mi,n,s,r,a,o,l,c,u){super(t,e,n,s,r,a,o,l,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},_i=class extends tn{constructor(t,e,n,s,r,a,o,l,c){super(t,e,n,s,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var yi=class extends tn{constructor(t,e,n=Gn,s,r,a,o=Ae,l=Ae,c,u=$n,h=1){if(u!==$n&&u!==ni)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let f={width:t,height:e,depth:h};super(f,s,r,a,o,l,u,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Us(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},Ar=class extends yi{constructor(t,e=Gn,n=Mi,s,r,a=Ae,o=Ae,l,c=$n){let u={width:t,height:t,depth:1},h=[u,u,u,u,u,u];super(t,t,e,n,s,r,a,o,l,c),this.image=h,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},Tr=class extends tn{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},Fn=class i extends be{constructor(t=1,e=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],u=[],h=[],f=0,d=0;p("z","y","x",-1,-1,n,e,t,a,r,0),p("z","y","x",1,-1,n,e,-t,a,r,1),p("x","z","y",1,1,t,n,e,s,a,2),p("x","z","y",1,-1,t,n,-e,s,a,3),p("x","y","z",1,-1,t,e,n,s,r,4),p("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new Vt(c,3)),this.setAttribute("normal",new Vt(u,3)),this.setAttribute("uv",new Vt(h,2));function p(v,m,g,_,E,y,T,M,x,A,k){let P=y/x,B=T/A,I=y/2,L=T/2,O=M/2,G=x+1,J=A+1,q=0,et=0,j=new V;for(let nt=0;nt<J;nt++){let vt=nt*B-L;for(let bt=0;bt<G;bt++){let Kt=bt*P-I;j[v]=Kt*_,j[m]=vt*E,j[g]=O,c.push(j.x,j.y,j.z),j[v]=0,j[m]=0,j[g]=M>0?1:-1,u.push(j.x,j.y,j.z),h.push(bt/x),h.push(1-nt/A),q+=1}}for(let nt=0;nt<A;nt++)for(let vt=0;vt<x;vt++){let bt=f+vt+G*nt,Kt=f+vt+G*(nt+1),Q=f+(vt+1)+G*(nt+1),xt=f+(vt+1)+G*nt;l.push(bt,Kt,xt),l.push(Kt,Q,xt),et+=6}o.addGroup(d,et,k),d+=et,f+=q}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};var Er=class i extends be{constructor(t=1,e=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:s},e=Math.max(3,e);let r=[],a=[],o=[],l=[],c=new V,u=new Wt;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let h=0,f=3;h<=e;h++,f+=3){let d=n+h/e*s;c.x=t*Math.cos(d),c.y=t*Math.sin(d),a.push(c.x,c.y,c.z),o.push(0,0,1),u.x=(a[f]/t+1)/2,u.y=(a[f+1]/t+1)/2,l.push(u.x,u.y)}for(let h=1;h<=e;h++)r.push(h,h+1,0);this.setIndex(r),this.setAttribute("position",new Vt(a,3)),this.setAttribute("normal",new Vt(o,3)),this.setAttribute("uv",new Vt(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.segments,t.thetaStart,t.thetaLength)}},Ni=class i extends be{constructor(t=1,e=1,n=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let u=[],h=[],f=[],d=[],p=0,v=[],m=n/2,g=0;_(),a===!1&&(t>0&&E(!0),e>0&&E(!1)),this.setIndex(u),this.setAttribute("position",new Vt(h,3)),this.setAttribute("normal",new Vt(f,3)),this.setAttribute("uv",new Vt(d,2));function _(){let y=new V,T=new V,M=0,x=(e-t)/n;for(let A=0;A<=r;A++){let k=[],P=A/r,B=P*(e-t)+t;for(let I=0;I<=s;I++){let L=I/s,O=L*l+o,G=Math.sin(O),J=Math.cos(O);T.x=B*G,T.y=-P*n+m,T.z=B*J,h.push(T.x,T.y,T.z),y.set(G,x,J).normalize(),f.push(y.x,y.y,y.z),d.push(L,1-P),k.push(p++)}v.push(k)}for(let A=0;A<s;A++)for(let k=0;k<r;k++){let P=v[k][A],B=v[k+1][A],I=v[k+1][A+1],L=v[k][A+1];(t>0||k!==0)&&(u.push(P,B,L),M+=3),(e>0||k!==r-1)&&(u.push(B,I,L),M+=3)}c.addGroup(g,M,0),g+=M}function E(y){let T=p,M=new Wt,x=new V,A=0,k=y===!0?t:e,P=y===!0?1:-1;for(let I=1;I<=s;I++)h.push(0,m*P,0),f.push(0,P,0),d.push(.5,.5),p++;let B=p;for(let I=0;I<=s;I++){let O=I/s*l+o,G=Math.cos(O),J=Math.sin(O);x.x=k*J,x.y=m*P,x.z=k*G,h.push(x.x,x.y,x.z),f.push(0,P,0),M.x=G*.5+.5,M.y=J*.5*P+.5,d.push(M.x,M.y),p++}for(let I=0;I<s;I++){let L=T+I,O=B+I;y===!0?u.push(O,O+1,L):u.push(O+1,O,L),A+=3}c.addGroup(g,A,y===!0?1:2),g+=A}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},ns=class i extends Ni{constructor(t=1,e=1,n=32,s=1,r=!1,a=0,o=Math.PI*2){super(0,t,e,n,s,r,a,o),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(t){return new i(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},uo=class i extends be{constructor(t=[],e=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:s};let r=[],a=[];o(s),c(n),u(),this.setAttribute("position",new Vt(r,3)),this.setAttribute("normal",new Vt(r.slice(),3)),this.setAttribute("uv",new Vt(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function o(_){let E=new V,y=new V,T=new V;for(let M=0;M<e.length;M+=3)d(e[M+0],E),d(e[M+1],y),d(e[M+2],T),l(E,y,T,_)}function l(_,E,y,T){let M=T+1,x=[];for(let A=0;A<=M;A++){x[A]=[];let k=_.clone().lerp(y,A/M),P=E.clone().lerp(y,A/M),B=M-A;for(let I=0;I<=B;I++)I===0&&A===M?x[A][I]=k:x[A][I]=k.clone().lerp(P,I/B)}for(let A=0;A<M;A++)for(let k=0;k<2*(M-A)-1;k++){let P=Math.floor(k/2);k%2===0?(f(x[A][P+1]),f(x[A+1][P]),f(x[A][P])):(f(x[A][P+1]),f(x[A+1][P+1]),f(x[A+1][P]))}}function c(_){let E=new V;for(let y=0;y<r.length;y+=3)E.x=r[y+0],E.y=r[y+1],E.z=r[y+2],E.normalize().multiplyScalar(_),r[y+0]=E.x,r[y+1]=E.y,r[y+2]=E.z}function u(){let _=new V;for(let E=0;E<r.length;E+=3){_.x=r[E+0],_.y=r[E+1],_.z=r[E+2];let y=m(_)/2/Math.PI+.5,T=g(_)/Math.PI+.5;a.push(y,1-T)}p(),h()}function h(){for(let _=0;_<a.length;_+=6){let E=a[_+0],y=a[_+2],T=a[_+4],M=Math.max(E,y,T),x=Math.min(E,y,T);M>.9&&x<.1&&(E<.2&&(a[_+0]+=1),y<.2&&(a[_+2]+=1),T<.2&&(a[_+4]+=1))}}function f(_){r.push(_.x,_.y,_.z)}function d(_,E){let y=_*3;E.x=t[y+0],E.y=t[y+1],E.z=t[y+2]}function p(){let _=new V,E=new V,y=new V,T=new V,M=new Wt,x=new Wt,A=new Wt;for(let k=0,P=0;k<r.length;k+=9,P+=6){_.set(r[k+0],r[k+1],r[k+2]),E.set(r[k+3],r[k+4],r[k+5]),y.set(r[k+6],r[k+7],r[k+8]),M.set(a[P+0],a[P+1]),x.set(a[P+2],a[P+3]),A.set(a[P+4],a[P+5]),T.copy(_).add(E).add(y).divideScalar(3);let B=m(T);v(M,P+0,_,B),v(x,P+2,E,B),v(A,P+4,y,B)}}function v(_,E,y,T){T<0&&_.x===1&&(a[E]=_.x-1),y.x===0&&y.z===0&&(a[E]=T/2/Math.PI+.5)}function m(_){return Math.atan2(_.z,-_.x)}function g(_){return Math.atan2(-_.y,Math.sqrt(_.x*_.x+_.z*_.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.vertices,t.indices,t.radius,t.detail)}};var On=class i extends uo{constructor(t=1,e=0){let n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new i(t.radius,t.detail)}};var zn=class i extends be{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,a=e/2,o=Math.floor(n),l=Math.floor(s),c=o+1,u=l+1,h=t/o,f=e/l,d=[],p=[],v=[],m=[];for(let g=0;g<u;g++){let _=g*f-a;for(let E=0;E<c;E++){let y=E*h-r;p.push(y,-_,0),v.push(0,0,1),m.push(E/o),m.push(1-g/l)}}for(let g=0;g<l;g++)for(let _=0;_<o;_++){let E=_+c*g,y=_+c*(g+1),T=_+1+c*(g+1),M=_+1+c*g;d.push(E,y,M),d.push(y,T,M)}this.setIndex(d),this.setAttribute("position",new Vt(p,3)),this.setAttribute("normal",new Vt(v,3)),this.setAttribute("uv",new Vt(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}};var vi=class i extends be{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let l=Math.min(a+o,Math.PI),c=0,u=[],h=new V,f=new V,d=[],p=[],v=[],m=[];for(let g=0;g<=n;g++){let _=[],E=g/n,y=a+E*o,T=t*Math.cos(y),M=Math.sqrt(t*t-T*T),x=0;g===0&&a===0?x=.5/e:g===n&&l===Math.PI&&(x=-.5/e);for(let A=0;A<=e;A++){let k=A/e,P=s+k*r;h.x=-M*Math.cos(P),h.y=T,h.z=M*Math.sin(P),p.push(h.x,h.y,h.z),f.copy(h).normalize(),v.push(f.x,f.y,f.z),m.push(k+x,1-E),_.push(c++)}u.push(_)}for(let g=0;g<n;g++)for(let _=0;_<e;_++){let E=u[g][_+1],y=u[g][_],T=u[g+1][_],M=u[g+1][_+1];(g!==0||a>0)&&d.push(E,y,M),(g!==n-1||l<Math.PI)&&d.push(y,T,M)}this.setIndex(d),this.setAttribute("position",new Vt(p,3)),this.setAttribute("normal",new Vt(v,3)),this.setAttribute("uv",new Vt(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var Bn=class i extends be{constructor(t=1,e=.4,n=12,s=48,r=Math.PI*2,a=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:s,arc:r,thetaStart:a,thetaLength:o},n=Math.floor(n),s=Math.floor(s);let l=[],c=[],u=[],h=[],f=new V,d=new V,p=new V;for(let v=0;v<=n;v++){let m=a+v/n*o;for(let g=0;g<=s;g++){let _=g/s*r;d.x=(t+e*Math.cos(m))*Math.cos(_),d.y=(t+e*Math.cos(m))*Math.sin(_),d.z=e*Math.sin(m),c.push(d.x,d.y,d.z),f.x=t*Math.cos(_),f.y=t*Math.sin(_),p.subVectors(d,f).normalize(),u.push(p.x,p.y,p.z),h.push(g/s),h.push(v/n)}}for(let v=1;v<=n;v++)for(let m=1;m<=s;m++){let g=(s+1)*v+m-1,_=(s+1)*(v-1)+m-1,E=(s+1)*(v-1)+m,y=(s+1)*v+m;l.push(g,_,y),l.push(_,E,y)}this.setIndex(l),this.setAttribute("position",new Vt(c,3)),this.setAttribute("normal",new Vt(u,3)),this.setAttribute("uv",new Vt(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}};function os(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];if(Yh(s))s.isRenderTargetTexture?(Ot("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone();else if(Array.isArray(s))if(Yh(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();t[e][n]=r}else t[e][n]=s.slice();else t[e][n]=s}}return t}function Ze(i){let t={};for(let e=0;e<i.length;e++){let n=os(i[e]);for(let s in n)t[s]=n[s]}return t}function Yh(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function Bm(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function ru(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:ne.workingColorSpace}var zf={clone:os,merge:Ze},Gm=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Vm=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,ti=class extends xi{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Gm,this.fragmentShader=Vm,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=os(t.uniforms),this.uniformsGroups=Bm(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.linewidth=t.linewidth,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let n in t.uniforms){let s=t.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=e[s.value]||null;break;case"c":this.uniforms[n].value=new Et().setHex(s.value);break;case"v2":this.uniforms[n].value=new Wt().fromArray(s.value);break;case"v3":this.uniforms[n].value=new V().fromArray(s.value);break;case"v4":this.uniforms[n].value=new de().fromArray(s.value);break;case"m3":this.uniforms[n].value=new zt().fromArray(s.value);break;case"m4":this.uniforms[n].value=new oe().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let n in t.extensions)this.extensions[n]=t.extensions[n];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},ho=class extends ti{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}};var en=class extends xi{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Et(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Et(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=dl,this.normalScale=new Wt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Un,this.combine=Ro,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.envMapIntensity=t.envMapIntensity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},fo=class extends xi{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Af,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},po=class extends xi{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function Cs(i,t){return!i||i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function Ha(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var ki=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let a;e:{i:if(!(t<s)){for(let o=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=e[++n],t<s)break t}a=e.length;break e}if(!(t>=r)){let o=e[1];t<o&&(n=2,r=o);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=e[--n-1],t>=r)break t}a=n,n=0;break e}break n}for(;n<a;){let o=n+a>>>1;t<e[o]?a=o:n=o+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let a=0;a!==s;++a)e[a]=n[r+a];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},mo=class extends ki{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Ac,endingEnd:Ac}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,a=t+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case Tc:r=t,o=2*e-n;break;case Ec:r=s.length-2,o=e+s[r]-s[r+1];break;default:r=t,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case Tc:a=t,l=2*n-e;break;case Ec:a=1,l=n+s[1]-s[0];break;default:a=t-1,l=e}let c=(n-e)*.5,u=this.valueSize;this._weightPrev=c/(e-o),this._weightNext=c/(l-n),this._offsetPrev=r*u,this._offsetNext=a*u}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,u=this._offsetPrev,h=this._offsetNext,f=this._weightPrev,d=this._weightNext,p=(n-e)/(s-e),v=p*p,m=v*p,g=-f*m+2*f*v-f*p,_=(1+f)*m+(-1.5-2*f)*v+(-.5+f)*p+1,E=(-1-d)*m+(1.5+d)*v+.5*p,y=d*m-d*v;for(let T=0;T!==o;++T)r[T]=g*a[u+T]+_*a[c+T]+E*a[l+T]+y*a[h+T];return r}},go=class extends ki{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,u=(n-e)/(s-e),h=1-u;for(let f=0;f!==o;++f)r[f]=a[c+f]*h+a[l+f]*u;return r}},xo=class extends ki{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},_o=class extends ki{interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,u=this.inTangents,h=this.outTangents;if(!u||!h){let p=(n-e)/(s-e),v=1-p;for(let m=0;m!==o;++m)r[m]=a[c+m]*v+a[l+m]*p;return r}let f=o*2,d=t-1;for(let p=0;p!==o;++p){let v=a[c+p],m=a[l+p],g=d*f+p*2,_=h[g],E=h[g+1],y=t*f+p*2,T=u[y],M=u[y+1],x=Wm(n,e,_,T,s);r[p]=Bf(x,v,E,M,m)}return r}};function Bf(i,t,e,n,s){let r=1-i;return r*r*r*t+3*r*r*i*e+3*r*i*i*n+i*i*i*s}function Hm(i,t,e,n,s){let r=1-i;return 3*r*r*(e-t)+6*r*i*(n-e)+3*i*i*(s-n)}function Wm(i,t,e,n,s){let r=(i-t)/(s-t);for(let a=0;a<8;a++){let o=Bf(r,t,e,n,s)-i;if(Math.abs(o)<1e-10)break;let l=Hm(r,t,e,n,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-o/l))}return r}var dn=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Cs(e,this.TimeBufferType),this.values=Cs(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:Cs(t.times,Array),values:Cs(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s),Ha(t.settings)&&(n.settings={inTangents:Cs(t.settings.inTangents,Array),outTangents:Cs(t.settings.outTangents,Array)})}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new xo(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new go(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new mo(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new _o(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case ur:e=this.InterpolantFactoryMethodDiscrete;break;case so:e=this.InterpolantFactoryMethodLinear;break;case Ya:e=this.InterpolantFactoryMethodSmooth;break;case wc:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return Ot("KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return ur;case this.InterpolantFactoryMethodLinear:return so;case this.InterpolantFactoryMethodSmooth:return Ya;case this.InterpolantFactoryMethodBezier:return wc}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t;Ha(this.settings)&&(jh(this.settings.inTangents,t),jh(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t;Ha(this.settings)&&(Zh(this.settings.inTangents,t),Zh(this.settings.outTangents,t))}return this}trim(t,e){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<t;)++r;for(;a!==-1&&n[a]>e;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(Ut("KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(Ut("KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==r;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){Ut("KeyframeTrack: Time is not a valid number.",this,o,l),t=!1;break}if(a!==null&&a>l){Ut("KeyframeTrack: Out of order keys.",this,o,l,a),t=!1;break}a=l}if(s!==void 0&&gm(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){Ut("KeyframeTrack: Value is not a valid number.",this,o,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Ya,r=t.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=t[o],u=t[o+1];if(c!==u&&(o!==1||c!==t[0]))if(s)l=!0;else{let h=o*n,f=h-n,d=h+n;for(let p=0;p!==n;++p){let v=e[h+p];if(v!==e[f+p]||v!==e[d+p]){l=!0;break}}}if(l){if(o!==a){t[a]=t[o];let h=o*n,f=a*n;for(let d=0;d!==n;++d)e[f+d]=e[h+d]}++a}}if(r>0){t[a]=t[r];for(let o=r*n,l=a*n,c=0;c!==n;++c)e[l+c]=e[o+c];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,Ha(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function jh(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]+=t}function Zh(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]*=t}dn.prototype.ValueTypeName="";dn.prototype.TimeBufferType=Float32Array;dn.prototype.ValueBufferType=Float32Array;dn.prototype.DefaultInterpolation=so;var Ui=class extends dn{constructor(t,e,n){super(t,e,n)}};Ui.prototype.ValueTypeName="bool";Ui.prototype.ValueBufferType=Array;Ui.prototype.DefaultInterpolation=ur;Ui.prototype.InterpolantFactoryMethodLinear=void 0;Ui.prototype.InterpolantFactoryMethodSmooth=void 0;var yo=class extends dn{constructor(t,e,n,s){super(t,e,n,s)}};yo.prototype.ValueTypeName="color";var vo=class extends dn{constructor(t,e,n,s){super(t,e,n,s)}};vo.prototype.ValueTypeName="number";var Mo=class extends ki{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-e)/(s-e),c=t*o;for(let u=c+o;c!==u;c+=4)wn.slerpFlat(r,0,a,c-o,a,c,l);return r}},Rr=class extends dn{constructor(t,e,n,s){super(t,e,n,s)}InterpolantFactoryMethodLinear(t){return new Mo(this.times,this.values,this.getValueSize(),t)}};Rr.prototype.ValueTypeName="quaternion";Rr.prototype.InterpolantFactoryMethodSmooth=void 0;var Fi=class extends dn{constructor(t,e,n){super(t,e,n)}};Fi.prototype.ValueTypeName="string";Fi.prototype.ValueBufferType=Array;Fi.prototype.DefaultInterpolation=ur;Fi.prototype.InterpolantFactoryMethodLinear=void 0;Fi.prototype.InterpolantFactoryMethodSmooth=void 0;var bo=class extends dn{constructor(t,e,n,s){super(t,e,n,s)}};bo.prototype.ValueTypeName="vector";var So=class{constructor(t,e,n){let s=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(u){o++,r===!1&&s.onStart!==void 0&&s.onStart(u,a,o),r=!0},this.itemEnd=function(u){a++,s.onProgress!==void 0&&s.onProgress(u,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(u){s.onError!==void 0&&s.onError(u)},this.resolveURL=function(u){return u=u.normalize("NFC"),l?l(u):u},this.setURLModifier=function(u){return l=u,this},this.addHandler=function(u,h){return c.push(u,h),this},this.removeHandler=function(u){let h=c.indexOf(u);return h!==-1&&c.splice(h,2),this},this.getHandler=function(u){for(let h=0,f=c.length;h<f;h+=2){let d=c[h],p=c[h+1];if(d.global&&(d.lastIndex=0),d.test(u))return p}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Gf=new So,wo=class{constructor(t){this.manager=t!==void 0?t:Gf,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};wo.DEFAULT_MATERIAL_NAME="__DEFAULT";var Cr=class extends ue{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Et(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}},Ir=class extends Cr{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(ue.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Et(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){let e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}},Sc=new oe,Jh=new V,$h=new V,Ao=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Wt(512,512),this.mapType=on,this.map=null,this.mapPass=null,this.matrix=new oe,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Li,this._frameExtents=new Wt(1,1),this._viewportCount=1,this._viewports=[new de(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;Jh.setFromMatrixPosition(t.matrixWorld),e.position.copy(Jh),$h.setFromMatrixPosition(t.target.matrixWorld),e.lookAt($h),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,n,s){Sc.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),n.setFromProjectionMatrix(Sc,t.coordinateSystem,t.reversedDepth);let r=this._frameExtents,a=s?s.z/r.x:1,o=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;t.coordinateSystem===Ns||t.reversedDepth?e.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):e.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),e.multiply(Sc)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this.filterNode=t.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.autoUpdate=this.autoUpdate,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},Wa=new V,Xa=new wn,jn=new V,Pr=class extends ue{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new oe,this.projectionMatrix=new oe,this.projectionMatrixInverse=new oe,this.coordinateSystem=bn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(Wa,Xa,jn),jn.x===1&&jn.y===1&&jn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Wa,Xa,jn.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){let s=super.updateWorldMatrix(t,e,n);return this.matrixWorld.decompose(Wa,Xa,jn),jn.x===1&&jn.y===1&&jn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Wa,Xa,jn.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},Pi=new V,Kh=new Wt,Qh=new Wt,Ke=class extends Pr{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=ro*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(tc*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return ro*2*Math.atan(Math.tan(tc*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Pi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Pi.x,Pi.y).multiplyScalar(-t/Pi.z),Pi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Pi.x,Pi.y).multiplyScalar(-t/Pi.z)}getViewSize(t,e){return this.getViewBounds(t,Kh,Qh),e.subVectors(Qh,Kh)}setViewOffset(t,e,n,s,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(tc*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,e-=a.offsetY*n/c,s*=a.width/l,n*=a.height/c}let o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var Lr=class extends Pr{constructor(t=-1,e=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,a=n+t,o=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=u*this.view.offsetY,l=o-u*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},Cc=class extends Ao{constructor(){super(new Lr(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Dr=class extends Cr{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(ue.DEFAULT_UP),this.updateMatrix(),this.target=new ue,this.shadow=new Cc}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}};var Is=-90,Ps=1,Os=class extends ue{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Ke(Is,Ps,t,e);s.layers=this.layers,this.add(s);let r=new Ke(Is,Ps,t,e);r.layers=this.layers,this.add(r);let a=new Ke(Is,Ps,t,e);a.layers=this.layers,this.add(a);let o=new Ke(Is,Ps,t,e);o.layers=this.layers,this.add(o);let l=new Ke(Is,Ps,t,e);l.layers=this.layers,this.add(l);let c=new Ke(Is,Ps,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,a,o,l]=e;for(let c of e)this.remove(c);if(t===bn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Ns)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,u]=this.children,h=t.getRenderTarget(),f=t.getActiveCubeFace(),d=t.getActiveMipmapLevel(),p=t.xr.enabled;t.xr.enabled=!1;let v=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let m=!1;t.isWebGLRenderer===!0?m=t.state.buffers.depth.getReversed():m=t.reversedDepthBuffer,t.setRenderTarget(n,0,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(n,1,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(n,2,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(n,3,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(n,4,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),n.texture.mipmapsAutoUpdate=v,t.setRenderTarget(n,5,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,u),t.setRenderTarget(h,f,d),t.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},To=class extends Ke{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}};var au="\\[\\]\\.:\\/",Xm=new RegExp("["+au+"]","g"),ou="[^"+au+"]",qm="[^"+au.replace("\\.","")+"]",Ym=/((?:WC+[\/:])*)/.source.replace("WC",ou),jm=/(WCOD+)?/.source.replace("WCOD",qm),Zm=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",ou),Jm=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",ou),$m=new RegExp("^"+Ym+jm+Zm+Jm+"$"),Km=["material","materials","bones","map"],qa=["__proto__","constructor","prototype"],Ic=class{constructor(t,e,n){let s=n||xe.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},xe=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(Xm,"")}static parseTrackName(t){let e=$m.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);Km.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===e||o.uuid===e)return o;let l=n(o.children);if(l)return l}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){Ot("PropertyBinding: No target node found for track: "+this.path+".");return}if(qa.includes(n)||qa.includes(e.objectIndex)||qa.includes(s)||qa.includes(r)){Ut("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){Ut("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){Ut("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){Ut("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let u=0;u<t.length;u++)if(t[u].name===c){c=u;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){Ut("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){Ut("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){Ut("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){Ut("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let a=t[s];if(a===void 0){let c=e.nodeName;Ut("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?o=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){Ut("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){Ut("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}if(a[r]===void 0){Ut("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",t);return}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};xe.Composite=Ic;xe.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};xe.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};xe.prototype.GetterByBindingType=[xe.prototype._getValue_direct,xe.prototype._getValue_array,xe.prototype._getValue_arrayElement,xe.prototype._getValue_toArray];xe.prototype.SetterByBindingTypeAndVersioning=[[xe.prototype._setValue_direct,xe.prototype._setValue_direct_setNeedsUpdate,xe.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[xe.prototype._setValue_array,xe.prototype._setValue_array_setNeedsUpdate,xe.prototype._setValue_array_setMatrixWorldNeedsUpdate],[xe.prototype._setValue_arrayElement,xe.prototype._setValue_arrayElement_setNeedsUpdate,xe.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[xe.prototype._setValue_fromArray,xe.prototype._setValue_fromArray_setNeedsUpdate,xe.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var fM=new Float32Array(1);var du=class du{constructor(t,e,n,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let n=0;n<4;n++)this.elements[n]=t[n+e];return this}set(t,e,n,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=n,r[3]=s,this}};du.prototype.isMatrix2=!0;var Pc=du;function lu(i,t,e,n){let s=Qm(n);switch(e){case $c:return i*t;case Do:return i*t/s.components*s.byteLength;case No:return i*t/s.components*s.byteLength;case Bi:return i*t*2/s.components*s.byteLength;case ko:return i*t*2/s.components*s.byteLength;case Kc:return i*t*3/s.components*s.byteLength;case Hn:return i*t*4/s.components*s.byteLength;case Uo:return i*t*4/s.components*s.byteLength;case Fr:case Or:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case zr:case Br:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Oo:case Bo:return Math.max(i,16)*Math.max(t,8)/4;case Fo:case zo:return Math.max(i,8)*Math.max(t,8)/2;case Go:case Vo:case Wo:case Xo:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Ho:case Gr:case qo:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Yo:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case jo:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case Zo:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case Jo:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case $o:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case Ko:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case Qo:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case tl:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case el:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case nl:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case il:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case sl:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case rl:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case al:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case ol:case ll:case cl:return Math.ceil(i/4)*Math.ceil(t/4)*16;case ul:case hl:return Math.ceil(i/4)*Math.ceil(t/4)*8;case Vr:case fl:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Qm(i){switch(i){case on:case Yc:return{byteLength:1,components:1};case Gs:case jc:case Vn:return{byteLength:2,components:1};case Po:case Lo:return{byteLength:2,components:4};case Gn:case Io:case pn:return{byteLength:4,components:1};case Zc:case Jc:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window!="undefined"&&(window.__THREE__?Ot("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function cd(){let i=null,t=!1,e=null,n=null;function s(r,a){n=i.requestAnimationFrame(s),e(r,a)}return{start:function(){t!==!0&&e!==null&&i!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function eg(i){let t=new WeakMap;function e(l,c){let u=l.array,h=l.usage,f=u.byteLength,d=i.createBuffer();i.bindBuffer(c,d),i.bufferData(c,u,h),l.onUploadCallback();let p;if(u instanceof Float32Array)p=i.FLOAT;else if(typeof Float16Array!="undefined"&&u instanceof Float16Array)p=i.HALF_FLOAT;else if(u instanceof Uint16Array)p=i.UNSIGNED_SHORT;else if(u instanceof Int16Array)p=i.SHORT;else if(u instanceof Uint32Array)p=i.UNSIGNED_INT;else if(u instanceof Int32Array)p=i.INT;else if(u instanceof Int8Array)p=i.BYTE;else if(u instanceof Uint8Array)p=i.UNSIGNED_BYTE;else if(u instanceof Uint8ClampedArray)p=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+u);return{buffer:d,type:p,bytesPerElement:u.BYTES_PER_ELEMENT,version:l.version,size:f}}function n(l,c,u){let h=c.array,f=c.updateRanges;if(i.bindBuffer(u,l),f.length===0)i.bufferSubData(u,0,h);else{f.sort(s);let d=0;for(let p=1;p<f.length;p++){let v=f[d],m=f[p];m.start<=v.start+v.count+1?v.count=Math.max(v.count,m.start+m.count-v.start):(++d,f[d]=m)}f.length=d+1;for(let p=0,v=f.length;p<v;p++){let m=f[p];i.bufferSubData(u,m.start*h.BYTES_PER_ELEMENT,h,m.start,m.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(l,c){return l.start-c.start}function r(l){return l.isInterleavedBufferAttribute&&(l=l.data),t.get(l)}function a(l){l.isInterleavedBufferAttribute&&(l=l.data);let c=t.get(l);c&&(i.deleteBuffer(c.buffer),t.delete(l))}function o(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let h=t.get(l);(!h||h.version<l.version)&&t.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let u=t.get(l);if(u===void 0)t.set(l,e(l,c));else if(u.version<l.version){if(u.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(u.buffer,l,c),u.version=l.version}}return{get:r,remove:a,update:o}}var ng=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,ig=`#ifdef USE_ALPHAHASH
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
#endif`,sg=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,rg=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,ag=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,og=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,lg=`#ifdef USE_AOMAP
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
#endif`,cg=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,ug=`#ifdef USE_BATCHING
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
#endif`,hg=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,fg=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,dg=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,pg=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,mg=`#ifdef USE_IRIDESCENCE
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
#endif`,gg=`#ifdef USE_BUMPMAP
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
#endif`,xg=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,_g=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,yg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,vg=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Mg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,bg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Sg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,wg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,Ag=`#define PI 3.141592653589793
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
} // validated`,Tg=`vec3 transformedNormal = objectNormal;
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
#endif`,Eg=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Rg=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Cg=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Ig=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Pg="gl_FragColor = linearToOutputTexel( gl_FragColor );",Lg=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Dg=`#ifdef USE_ENVMAP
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
#endif`,Ng=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,kg=`#ifdef USE_ENVMAP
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
#endif`,Ug=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Fg=`#ifdef USE_ENVMAP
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
#endif`,Og=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,zg=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Bg=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Gg=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Vg=`#ifdef USE_GRADIENTMAP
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
}`,Hg=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Wg=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Xg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,qg=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,Yg=`#ifdef USE_ANISOTROPY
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
#endif`,jg=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Zg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Jg=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,$g=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Kg=`PhysicalMaterial material;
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
#endif`,Qg=`uniform sampler2D dfgLUT;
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
}`,t0=`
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
#endif`,e0=`#if defined( RE_IndirectDiffuse )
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
#endif`,n0=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,i0=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,s0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,r0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,a0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,o0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,l0=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,c0=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,u0=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,h0=`#if defined( USE_POINTS_UV )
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
#endif`,f0=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,d0=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,p0=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,m0=`#if defined( USE_MORPHCOLORS )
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
#endif`,g0=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,x0=`#ifdef USE_MORPHTARGETS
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
#endif`,_0=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,y0=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,v0=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,M0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,b0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,S0=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,w0=`#ifdef USE_NORMALMAP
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
#endif`,A0=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,T0=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,E0=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,R0=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,C0=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,I0=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,P0=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,L0=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,D0=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,N0=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,k0=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,U0=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,F0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,O0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,z0=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,B0=`float getShadowMask() {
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
}`,G0=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,V0=`#ifdef USE_SKINNING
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
#endif`,H0=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,W0=`#ifdef USE_SKINNING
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
#endif`,X0=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,q0=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Y0=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,j0=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Z0=`#ifdef USE_TRANSMISSION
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
#endif`,J0=`#ifdef USE_TRANSMISSION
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
#endif`,$0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,K0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Q0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,tx=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,ex=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,nx=`uniform sampler2D t2D;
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
}`,ix=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,sx=`uniform float backgroundBlurriness;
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
}`,rx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,ax=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,ox=`#include <common>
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
}`,lx=`#if DEPTH_PACKING == 3200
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
}`,cx=`#define DISTANCE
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
}`,ux=`#define DISTANCE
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
}`,hx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,fx=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,dx=`uniform float scale;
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
}`,px=`uniform vec3 diffuse;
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
}`,mx=`#include <common>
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
}`,gx=`uniform vec3 diffuse;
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
}`,xx=`#define LAMBERT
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
}`,_x=`#define LAMBERT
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
}`,yx=`#define MATCAP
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
}`,vx=`#define MATCAP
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
}`,Mx=`#define NORMAL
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
}`,bx=`#define NORMAL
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
}`,Sx=`#define PHONG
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
}`,wx=`#define PHONG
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
}`,Ax=`#define STANDARD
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
}`,Tx=`#define STANDARD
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
}`,Ex=`#define TOON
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
}`,Rx=`#define TOON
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
}`,Cx=`uniform float size;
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
}`,Ix=`uniform vec3 diffuse;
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
}`,Px=`#include <common>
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
}`,Lx=`uniform vec3 color;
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
}`,Dx=`uniform float rotation;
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
}`,Nx=`uniform vec3 diffuse;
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
}`,jt={alphahash_fragment:ng,alphahash_pars_fragment:ig,alphamap_fragment:sg,alphamap_pars_fragment:rg,alphatest_fragment:ag,alphatest_pars_fragment:og,aomap_fragment:lg,aomap_pars_fragment:cg,batching_pars_vertex:ug,batching_vertex:hg,begin_vertex:fg,beginnormal_vertex:dg,bsdfs:pg,iridescence_fragment:mg,bumpmap_pars_fragment:gg,clipping_planes_fragment:xg,clipping_planes_pars_fragment:_g,clipping_planes_pars_vertex:yg,clipping_planes_vertex:vg,color_fragment:Mg,color_pars_fragment:bg,color_pars_vertex:Sg,color_vertex:wg,common:Ag,defaultnormal_vertex:Tg,displacementmap_pars_vertex:Eg,displacementmap_vertex:Rg,emissivemap_fragment:Cg,emissivemap_pars_fragment:Ig,colorspace_fragment:Pg,colorspace_pars_fragment:Lg,envmap_fragment:Dg,envmap_common_pars_fragment:Ng,envmap_pars_fragment:kg,envmap_pars_vertex:Ug,envmap_physical_pars_fragment:Yg,envmap_vertex:Fg,fog_vertex:Og,fog_pars_vertex:zg,fog_fragment:Bg,fog_pars_fragment:Gg,gradientmap_pars_fragment:Vg,lightmap_pars_fragment:Hg,lights_lambert_fragment:Wg,lights_lambert_pars_fragment:Xg,lights_pars_begin:qg,lights_toon_fragment:jg,lights_toon_pars_fragment:Zg,lights_phong_fragment:Jg,lights_phong_pars_fragment:$g,lights_physical_fragment:Kg,lights_physical_pars_fragment:Qg,lights_fragment_begin:t0,lights_fragment_maps:e0,lights_fragment_end:n0,lightprobes_pars_fragment:i0,logdepthbuf_fragment:s0,logdepthbuf_pars_fragment:r0,logdepthbuf_pars_vertex:a0,logdepthbuf_vertex:o0,map_fragment:l0,map_pars_fragment:c0,map_particle_fragment:u0,map_particle_pars_fragment:h0,metalnessmap_fragment:f0,metalnessmap_pars_fragment:d0,morphinstance_vertex:p0,morphcolor_vertex:m0,morphnormal_vertex:g0,morphtarget_pars_vertex:x0,morphtarget_vertex:_0,normal_fragment_begin:y0,normal_fragment_maps:v0,normal_pars_fragment:M0,normal_pars_vertex:b0,normal_vertex:S0,normalmap_pars_fragment:w0,clearcoat_normal_fragment_begin:A0,clearcoat_normal_fragment_maps:T0,clearcoat_pars_fragment:E0,iridescence_pars_fragment:R0,opaque_fragment:C0,packing:I0,premultiplied_alpha_fragment:P0,project_vertex:L0,dithering_fragment:D0,dithering_pars_fragment:N0,roughnessmap_fragment:k0,roughnessmap_pars_fragment:U0,shadowmap_pars_fragment:F0,shadowmap_pars_vertex:O0,shadowmap_vertex:z0,shadowmask_pars_fragment:B0,skinbase_vertex:G0,skinning_pars_vertex:V0,skinning_vertex:H0,skinnormal_vertex:W0,specularmap_fragment:X0,specularmap_pars_fragment:q0,tonemapping_fragment:Y0,tonemapping_pars_fragment:j0,transmission_fragment:Z0,transmission_pars_fragment:J0,uv_pars_fragment:$0,uv_pars_vertex:K0,uv_vertex:Q0,worldpos_vertex:tx,background_vert:ex,background_frag:nx,backgroundCube_vert:ix,backgroundCube_frag:sx,cube_vert:rx,cube_frag:ax,depth_vert:ox,depth_frag:lx,distance_vert:cx,distance_frag:ux,equirect_vert:hx,equirect_frag:fx,linedashed_vert:dx,linedashed_frag:px,meshbasic_vert:mx,meshbasic_frag:gx,meshlambert_vert:xx,meshlambert_frag:_x,meshmatcap_vert:yx,meshmatcap_frag:vx,meshnormal_vert:Mx,meshnormal_frag:bx,meshphong_vert:Sx,meshphong_frag:wx,meshphysical_vert:Ax,meshphysical_frag:Tx,meshtoon_vert:Ex,meshtoon_frag:Rx,points_vert:Cx,points_frag:Ix,shadow_vert:Px,shadow_frag:Lx,sprite_vert:Dx,sprite_frag:Nx},qr=class extends fn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new wr(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Fn(5,5,5),r=new ti({name:"CubemapFromEquirect",uniforms:os(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Ne,blending:is});r.uniforms.tEquirect.value=e;let a=new Xt(s,r),o=e.minFilter;return e.minFilter===rs&&(e.minFilter=Qe),new Os(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,n,s);t.setRenderTarget(r)}},xl=class{constructor(t,e){this._renderer=t,this._name=e,this._cubeCamera=new Os(1,10,null),this._boxMesh=new Xt(new Fn(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(t,e){let n;return t.mapping===Mi||t.mapping===zi?(this._cubemapMaterial===null&&(this._cubemapMaterial=Hf(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Vf(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=t,this.render(e,0,n),e}render(t,e,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=t,r.activeMipmapLevel=e;let a=t.width>>e;t.viewport.set(0,0,a,a),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Hf(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Vf(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function _l(i,t,e){return new qr(i,{minFilter:rs,generateMipmaps:t,type:Vn,colorSpace:hr,depthBuffer:e})}function Hs(i,t,e){return new ti({name:i,uniforms:t,vertexShader:jt.cube_vert,fragmentShader:e,side:Ne,blending:is,depthTest:!1,depthWrite:!1})}function Vf(i){return Hs(i+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Hf(i){return Hs(i+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var kx=256,Wf=256,Ux=512,gu=class{constructor(t){this._cubeMapGenerator=new xl(t,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(t,e,n=null){let s=e*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,a=Math.min(Math.max(pl(6/r),16),kx),o=Math.min(2*a,Wf),l=2/o,c=2/a,u=Math.max(Math.sqrt(Math.max(r*r-c*c/3-l*l/6,0)),.25*c);n!==null&&n.width!==a&&(n.dispose(),n=null),n===null&&(n=_l(a,!1,!1),n.texture.minFilter=Qe);let h=this._getSourceTarget(t);this._blurMaterial===null&&(this._blurMaterial=Fx());let f=this._blurMaterial.uniforms;return f.envMap.value=h.texture,f.falloff.value=-.5/(u*u),f.level.value=Math.log2(h.width/o),f.sourceSize.value=o,f.radius.value=a>16?Math.ceil(4*u/l):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(t){let e=t.image,s=t.mapping===Mi||t.mapping===zi?e[0].width||e[0].image.width:e.width/8,r=Math.min(Math.max(pl(s),Wf),Ux);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=_l(r,!0,!1)),this._cubeMapGenerator.fromTexture(t,this._sourceTarget),this._sourceTarget}};function Fx(){return Hs("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var gt={common:{diffuse:{value:new Et(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new zt},alphaMap:{value:null},alphaMapTransform:{value:new zt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new zt}},envmap:{envMap:{value:null},envMapRotation:{value:new zt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new zt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new zt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new zt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new zt},normalScale:{value:new Wt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new zt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new zt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new zt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new zt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Et(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new Et(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new zt},alphaTest:{value:0},uvTransform:{value:new zt}},sprite:{diffuse:{value:new Et(16777215)},opacity:{value:1},center:{value:new Wt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new zt},alphaMap:{value:null},alphaMapTransform:{value:new zt},alphaTest:{value:0}}},si={basic:{uniforms:Ze([gt.common,gt.specularmap,gt.envmap,gt.aomap,gt.lightmap,gt.fog]),vertexShader:jt.meshbasic_vert,fragmentShader:jt.meshbasic_frag},lambert:{uniforms:Ze([gt.common,gt.specularmap,gt.envmap,gt.aomap,gt.lightmap,gt.emissivemap,gt.bumpmap,gt.normalmap,gt.displacementmap,gt.fog,gt.lights,{emissive:{value:new Et(0)},envMapIntensity:{value:1}}]),vertexShader:jt.meshlambert_vert,fragmentShader:jt.meshlambert_frag},phong:{uniforms:Ze([gt.common,gt.specularmap,gt.envmap,gt.aomap,gt.lightmap,gt.emissivemap,gt.bumpmap,gt.normalmap,gt.displacementmap,gt.fog,gt.lights,{emissive:{value:new Et(0)},specular:{value:new Et(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:jt.meshphong_vert,fragmentShader:jt.meshphong_frag},standard:{uniforms:Ze([gt.common,gt.envmap,gt.aomap,gt.lightmap,gt.emissivemap,gt.bumpmap,gt.normalmap,gt.displacementmap,gt.roughnessmap,gt.metalnessmap,gt.fog,gt.lights,{emissive:{value:new Et(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:jt.meshphysical_vert,fragmentShader:jt.meshphysical_frag},toon:{uniforms:Ze([gt.common,gt.aomap,gt.lightmap,gt.emissivemap,gt.bumpmap,gt.normalmap,gt.displacementmap,gt.gradientmap,gt.fog,gt.lights,{emissive:{value:new Et(0)}}]),vertexShader:jt.meshtoon_vert,fragmentShader:jt.meshtoon_frag},matcap:{uniforms:Ze([gt.common,gt.bumpmap,gt.normalmap,gt.displacementmap,gt.fog,{matcap:{value:null}}]),vertexShader:jt.meshmatcap_vert,fragmentShader:jt.meshmatcap_frag},points:{uniforms:Ze([gt.points,gt.fog]),vertexShader:jt.points_vert,fragmentShader:jt.points_frag},dashed:{uniforms:Ze([gt.common,gt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:jt.linedashed_vert,fragmentShader:jt.linedashed_frag},depth:{uniforms:Ze([gt.common,gt.displacementmap]),vertexShader:jt.depth_vert,fragmentShader:jt.depth_frag},normal:{uniforms:Ze([gt.common,gt.bumpmap,gt.normalmap,gt.displacementmap,{opacity:{value:1}}]),vertexShader:jt.meshnormal_vert,fragmentShader:jt.meshnormal_frag},sprite:{uniforms:Ze([gt.sprite,gt.fog]),vertexShader:jt.sprite_vert,fragmentShader:jt.sprite_frag},background:{uniforms:{uvTransform:{value:new zt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:jt.background_vert,fragmentShader:jt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new zt}},vertexShader:jt.backgroundCube_vert,fragmentShader:jt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:jt.cube_vert,fragmentShader:jt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:jt.equirect_vert,fragmentShader:jt.equirect_frag},distance:{uniforms:Ze([gt.common,gt.displacementmap,{referencePosition:{value:new V},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:jt.distance_vert,fragmentShader:jt.distance_frag},shadow:{uniforms:Ze([gt.lights,gt.fog,{color:{value:new Et(0)},opacity:{value:1}}]),vertexShader:jt.shadow_vert,fragmentShader:jt.shadow_frag}};si.physical={uniforms:Ze([si.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new zt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new zt},clearcoatNormalScale:{value:new Wt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new zt},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new zt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new zt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new zt},sheen:{value:0},sheenColor:{value:new Et(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new zt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new zt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new zt},transmissionSamplerSize:{value:new Wt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new zt},attenuationDistance:{value:0},attenuationColor:{value:new Et(0)},specularColor:{value:new Et(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new zt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new zt},anisotropyVector:{value:new Wt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new zt}}]),vertexShader:jt.meshphysical_vert,fragmentShader:jt.meshphysical_frag};var ml={r:0,b:0,g:0},Ox=new oe,ud=new zt;ud.set(-1,0,0,0,1,0,0,0,1);function zx(i,t,e,n,s,r){let a=new Et(0),o=s===!0?0:1,l,c,u=null,h=0,f=null,d=new WeakMap,p=null;function v(T){let M=T.isScene===!0?T.background:null;if(M&&M.isTexture){let x=M.mapping;(x===Mi||x===zi||x===kr||x===Ur)&&T.backgroundBlurriness>0&&M.isPMREMTexture===!1?M=m(T):M=t.get(M)}return M}function m(T){let M=T.background,x=d.get(T);x===void 0&&(x={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){x.texture.removeEventListener("dispose",x.onTextureDispose),x.texture=null,x.renderTarget.dispose(),x.renderTarget=null}},d.set(T,x));let A=T.backgroundBlurriness;if(x.texture!==M||x.version!==M.pmremVersion||x.blurriness!==A){let k=M.image;if(!(k&&(M.isCubeTexture===!0?k.length===6&&k.includes(void 0)===!1:k.height>0)))return null;p===null&&(p=new gu(i)),x.renderTarget=p.fromTexture(M,A,x.renderTarget),x.texture!==M&&(x.texture!==null&&x.texture.removeEventListener("dispose",x.onTextureDispose),M.addEventListener("dispose",x.onTextureDispose),x.texture=M),x.version=M.pmremVersion,x.blurriness=A}return x.renderTarget.texture}function g(T){let M=!1,x=v(T);x===null?E(a,o):x&&x.isColor&&(E(x,1),M=!0);let A=i.xr.getEnvironmentBlendMode();A==="additive"?e.buffers.color.setClear(0,0,0,1,r):A==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(i.autoClear||M)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function _(T,M){let x=v(M);x&&x.isCubeTexture?(c===void 0&&(c=new Xt(new Fn(1,1,1),new ti({name:"BackgroundCubeMaterial",uniforms:os(si.backgroundCube.uniforms),vertexShader:si.backgroundCube.vertexShader,fragmentShader:si.backgroundCube.fragmentShader,side:Ne,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(A,k,P){this.matrixWorld.copyPosition(P.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=x,c.material.uniforms.backgroundBlurriness.value=M.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(Ox.makeRotationFromEuler(M.backgroundRotation)).transpose(),x.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(ud),c.material.toneMapped=ne.getTransfer(x.colorSpace)!==ae,(u!==x||h!==x.version||f!==i.toneMapping)&&(c.material.needsUpdate=!0,u=x,h=x.version,f=i.toneMapping),c.layers.enableAll(),T.unshift(c,c.geometry,c.material,0,0,null)):x&&x.isTexture&&(l===void 0&&(l=new Xt(new zn(2,2),new ti({name:"BackgroundMaterial",uniforms:os(si.background.uniforms),vertexShader:si.background.vertexShader,fragmentShader:si.background.fragmentShader,side:Oi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=x,l.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,l.material.toneMapped=ne.getTransfer(x.colorSpace)!==ae,x.matrixAutoUpdate===!0&&x.updateMatrix(),l.material.uniforms.uvTransform.value.copy(x.matrix),(u!==x||h!==x.version||f!==i.toneMapping)&&(l.material.needsUpdate=!0,u=x,h=x.version,f=i.toneMapping),l.layers.enableAll(),T.unshift(l,l.geometry,l.material,0,0,null))}function E(T,M){T.getRGB(ml,ru(i)),e.buffers.color.setClear(ml.r,ml.g,ml.b,M,r)}function y(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),d=new WeakMap,p!==null&&(p.dispose(),p=null)}return{getClearColor:function(){return a},setClearColor:function(T,M=1){a.set(T),o=M,E(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(T){o=T,E(a,o)},render:g,addToRenderList:_,dispose:y}}function Bx(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=f(null),r=s,a=!1;function o(B,I,L,O,G){let J=!1,q=h(B,O,L,I);r!==q&&(r=q,c(r.object)),J=d(B,O,L,G),J&&p(B,O,L,G),G!==null&&t.update(G,i.ELEMENT_ARRAY_BUFFER),(J||a)&&(a=!1,y(B,I,L,O),G!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(G).buffer))}function l(){return i.createVertexArray()}function c(B){return i.bindVertexArray(B)}function u(B){return i.deleteVertexArray(B)}function h(B,I,L,O){let G=O.wireframe===!0,J=n[I.id];J===void 0&&(J={},n[I.id]=J);let q=B.isInstancedMesh===!0?B.id:0,et=J[q];et===void 0&&(et={},J[q]=et);let j=et[L.id];j===void 0&&(j={},et[L.id]=j);let nt=j[G];return nt===void 0&&(nt=f(l()),j[G]=nt),nt}function f(B){let I=[],L=[],O=[];for(let G=0;G<e;G++)I[G]=0,L[G]=0,O[G]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:I,enabledAttributes:L,attributeDivisors:O,object:B,attributes:{},index:null}}function d(B,I,L,O){let G=r.attributes,J=I.attributes,q=0,et=L.getAttributes();for(let j in et)if(et[j].location>=0){let vt=G[j],bt=J[j];if(bt===void 0&&(j==="instanceMatrix"&&B.instanceMatrix&&(bt=B.instanceMatrix),j==="instanceColor"&&B.instanceColor&&(bt=B.instanceColor)),vt===void 0||vt.attribute!==bt||bt&&vt.data!==bt.data)return!0;q++}return r.attributesNum!==q||r.index!==O}function p(B,I,L,O){let G={},J=I.attributes,q=0,et=L.getAttributes();for(let j in et)if(et[j].location>=0){let vt=J[j];vt===void 0&&(j==="instanceMatrix"&&B.instanceMatrix&&(vt=B.instanceMatrix),j==="instanceColor"&&B.instanceColor&&(vt=B.instanceColor));let bt={};bt.attribute=vt,vt&&vt.data&&(bt.data=vt.data),G[j]=bt,q++}r.attributes=G,r.attributesNum=q,r.index=O}function v(){let B=r.newAttributes;for(let I=0,L=B.length;I<L;I++)B[I]=0}function m(B){g(B,0)}function g(B,I){let L=r.newAttributes,O=r.enabledAttributes,G=r.attributeDivisors;L[B]=1,O[B]===0&&(i.enableVertexAttribArray(B),O[B]=1),G[B]!==I&&(i.vertexAttribDivisor(B,I),G[B]=I)}function _(){let B=r.newAttributes,I=r.enabledAttributes;for(let L=0,O=I.length;L<O;L++)I[L]!==B[L]&&(i.disableVertexAttribArray(L),I[L]=0)}function E(B,I,L,O,G,J,q){q===!0?i.vertexAttribIPointer(B,I,L,G,J):i.vertexAttribPointer(B,I,L,O,G,J)}function y(B,I,L,O){v();let G=O.attributes,J=L.getAttributes(),q=I.defaultAttributeValues;for(let et in J){let j=J[et];if(j.location>=0){let nt=G[et];if(nt===void 0&&(et==="instanceMatrix"&&B.instanceMatrix&&(nt=B.instanceMatrix),et==="instanceColor"&&B.instanceColor&&(nt=B.instanceColor)),nt!==void 0){let vt=nt.normalized,bt=nt.itemSize,Kt=t.get(nt);if(Kt===void 0)continue;let Q=Kt.buffer,xt=Kt.type,wt=Kt.bytesPerElement,Lt=xt===i.INT||xt===i.UNSIGNED_INT||nt.gpuType===Io;if(nt.isInterleavedBufferAttribute){let _t=nt.data,Ht=_t.isInterleavedBuffer===!0?_t.stride:_t.itemSize,Re=nt.offset;if(_t.isInstancedInterleavedBuffer||_t.isInstancedBufferAttribute){for(let Dt=0;Dt<j.locationSize;Dt++)g(j.location+Dt,_t.meshPerAttribute);B.isInstancedMesh!==!0&&O._maxInstanceCount===void 0&&(O._maxInstanceCount=_t.meshPerAttribute*_t.count)}else for(let Dt=0;Dt<j.locationSize;Dt++)m(j.location+Dt);i.bindBuffer(i.ARRAY_BUFFER,Q);for(let Dt=0;Dt<j.locationSize;Dt++)E(j.location+Dt,bt/j.locationSize,xt,vt,Ht*wt,(Re+bt/j.locationSize*Dt)*wt,Lt)}else{if(nt.isInstancedBufferAttribute){for(let _t=0;_t<j.locationSize;_t++)g(j.location+_t,nt.meshPerAttribute);B.isInstancedMesh!==!0&&O._maxInstanceCount===void 0&&(O._maxInstanceCount=nt.meshPerAttribute*nt.count)}else for(let _t=0;_t<j.locationSize;_t++)m(j.location+_t);i.bindBuffer(i.ARRAY_BUFFER,Q);for(let _t=0;_t<j.locationSize;_t++)E(j.location+_t,bt/j.locationSize,xt,vt,bt*wt,bt/j.locationSize*_t*wt,Lt)}}else if(q!==void 0){let vt=q[et];if(vt!==void 0)switch(vt.length){case 2:i.vertexAttrib2fv(j.location,vt);break;case 3:i.vertexAttrib3fv(j.location,vt);break;case 4:i.vertexAttrib4fv(j.location,vt);break;default:i.vertexAttrib1fv(j.location,vt)}}}}_()}function T(){k();for(let B in n){let I=n[B];for(let L in I){let O=I[L];for(let G in O){let J=O[G];for(let q in J)u(J[q].object),delete J[q];delete O[G]}}delete n[B]}}function M(B){if(n[B.id]===void 0)return;let I=n[B.id];for(let L in I){let O=I[L];for(let G in O){let J=O[G];for(let q in J)u(J[q].object),delete J[q];delete O[G]}}delete n[B.id]}function x(B){for(let I in n){let L=n[I];for(let O in L){let G=L[O];if(G[B.id]===void 0)continue;let J=G[B.id];for(let q in J)u(J[q].object),delete J[q];delete G[B.id]}}}function A(B){for(let I in n){let L=n[I],O=B.isInstancedMesh===!0?B.id:0,G=L[O];if(G!==void 0){for(let J in G){let q=G[J];for(let et in q)u(q[et].object),delete q[et];delete G[J]}delete L[O],Object.keys(L).length===0&&delete n[I]}}}function k(){P(),a=!0,r!==s&&(r=s,c(r.object))}function P(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:k,resetDefaultState:P,dispose:T,releaseStatesOfGeometry:M,releaseStatesOfObject:A,releaseStatesOfProgram:x,initAttributes:v,enableAttribute:m,disableUnusedAttributes:_}}function Gx(i,t,e){let n;function s(l){n=l}function r(l,c){i.drawArrays(n,l,c),e.update(c,n,1)}function a(l,c,u){u!==0&&(i.drawArraysInstanced(n,l,c,u),e.update(c,n,u))}function o(l,c,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,u);let f=0;for(let d=0;d<u;d++)f+=c[d];e.update(f,n,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function Vx(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let x=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(x.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(x){return!(x!==Hn&&n.convert(x)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(x){let A=x===Vn&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(x!==on&&x!==pn&&!A&&n.convert(x)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(x){if(x==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";x="mediump"}return x==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",u=l(c);u!==c&&(Ot("WebGLRenderer:",c,"not supported, using",u,"instead."),c=u);let h=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),f=e.logarithmicDepthBuffer===!0&&h===!1;e.reversedDepthBuffer===!0&&h===!1&&Ot("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&h===!0&&Ot("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let d=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),p=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),g=i.getParameter(i.MAX_VERTEX_ATTRIBS),_=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),E=i.getParameter(i.MAX_VARYING_VECTORS),y=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),T=i.getParameter(i.MAX_SAMPLES),M=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:f,reversedDepthBuffer:h,maxTextures:d,maxVertexTextures:p,maxTextureSize:v,maxCubemapSize:m,maxAttributes:g,maxVertexUniforms:_,maxVaryings:E,maxFragmentUniforms:y,maxSamples:T,samples:M}}function Hx(i){let t=this,e=null,n=0,s=!1,r=!1,a=new kn,o=new zt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(h,f){let d=h.length!==0||f||n!==0||s;return s=f,n=h.length,d},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(h,f){e=u(h,f,0)},this.setState=function(h,f,d){let p=h.clippingPlanes,v=h.clipIntersection,m=h.clipShadows,g=i.get(h);if(!s||p===null||p.length===0||r&&!m)r?u(null):c();else{let _=r?0:n,E=_*4,y=g.clippingState||null;l.value=y,y=u(p,f,E,d);for(let T=0;T!==E;++T)y[T]=e[T];g.clippingState=y,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=_}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function u(h,f,d,p){let v=h!==null?h.length:0,m=null;if(v!==0){if(m=l.value,p!==!0||m===null){let g=d+v*4,_=f.matrixWorldInverse;o.getNormalMatrix(_),(m===null||m.length<g)&&(m=new Float32Array(g));for(let E=0,y=d;E!==v;++E,y+=4)a.copy(h[E]).applyMatrix4(_,o),a.normal.toArray(m,y),m[y+3]=a.constant}l.value=m,l.needsUpdate=!0}return t.numPlanes=v,t.numIntersection=0,m}}var Xf=256,Wx=3,Xx=20,hd=256,fd=16,qx=3,Yx=new V,jx=new Et,yl=class i{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new xl(t,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,n=.1,s=100,r={}){let{size:a=256,position:o=Yx}=r,l=this._renderer;this._setSize(a);let c=this._allocateTarget(),u=this._getSourceTarget(!0);e>0&&(u.texture.mipmapsAutoUpdate=!1);let h=l.autoClear,f=l.autoClearColor,d=l.autoClearDepth,p=l.autoClearStencil,v=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,v===null&&(t.background=l.getClearColor(jx));let m=new Os(n,s,u);return m.position.copy(o),m.update(l,t),l.autoClear=h,l.autoClearColor=f,l.autoClearDepth=d,l.autoClearStencil=p,t.background=v,e>0&&(u.texture.mipmapsAutoUpdate=!0,this._blur(c,e)),this._applyPMREM(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(Xf,pl(t))}_fromTexture(t,e){t.mapping===Mi||t.mapping===zi?this._setSize(t.image.length===0?Xf:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let n=e||this._allocateTarget();return this._cubeMapGenerator.fromTexture(t,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let t=this._cubeSize,e=_l(t,!1,!1),n=Math.log2(t)-Wx;for(let s=0;s<=n;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==e||t&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=_l(e,!0,t)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=Zx(),this._integrationMaterial=Jx());let e=this._cubeSize,n=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/fd);for(let a=0;a<=n;a++){let o=i.lodToRoughness(a,n);if(a>n-qx)r.roughness.value=o,this._cubeMapGenerator.render(t,a,this._integrationMaterial);else{let l=o>0?Math.log2(e)+.5*Math.log2(6/(hd*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=l,this._cubeMapGenerator.render(t,a,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=$x());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(t,0,n),s.envMap.value=t.texture,this._cubeMapGenerator.render(r,0,n)}};function Zx(){return Hs("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${hd}u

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
	`)}function Jx(){return Hs("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:fd}},`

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
	`)}function $x(){return Hs("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${Xx}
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
	`)}function Kx(i){let t=new WeakMap,e=new WeakMap,n=null;function s(f,d=!1){return f==null?null:d?a(f):r(f)}function r(f){if(f&&f.isTexture){let d=f.mapping;if(d===kr||d===Ur)if(t.has(f)){let p=t.get(f).texture;return o(p,f.mapping)}else{let p=f.image;if(p&&p.height>0){let v=new qr(p.height);return v.fromEquirectangularTexture(i,f),t.set(f,v),f.addEventListener("dispose",c),o(v.texture,f.mapping)}else return null}}return f}function a(f){if(f&&f.isTexture&&f.isPMREMTexture!==!0){let d=f.mapping,p=d===kr||d===Ur,v=d===Mi||d===zi;if(p||v){let m=e.get(f),g=m!==void 0?m.texture.pmremVersion:0;if(f.isRenderTargetTexture&&f.pmremVersion!==g)return n===null&&(n=new yl(i)),m=p?n.fromEquirectangular(f,m):n.fromCubemap(f,m),m.texture.pmremVersion=f.pmremVersion,e.set(f,m),m.texture;if(m!==void 0)return m.texture;{let _=f.image;return p&&_&&_.height>0||v&&_&&l(_)?(n===null&&(n=new yl(i)),m=p?n.fromEquirectangular(f):n.fromCubemap(f),m.texture.pmremVersion=f.pmremVersion,e.set(f,m),f.addEventListener("dispose",u),m.texture):null}}}return f}function o(f,d){return d===kr?f.mapping=Mi:d===Ur&&(f.mapping=zi),f}function l(f){let d=0,p=6;for(let v=0;v<p;v++)f[v]!==void 0&&d++;return d===p}function c(f){let d=f.target;d.removeEventListener("dispose",c);let p=t.get(d);p!==void 0&&(t.delete(d),p.dispose())}function u(f){let d=f.target;d.removeEventListener("dispose",u);let p=e.get(d);p!==void 0&&(e.delete(d),p.dispose())}function h(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:h}}function Qx(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s=i.getExtension(n);return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&Jn("WebGLRenderer: "+n+" extension not supported."),s}}}function t_(i,t,e,n){let s={},r=new WeakMap,a=new FinalizationRegistry(p=>delete s[p]);function o(p){l(p.target)}function l(p){p.index!==null&&t.remove(p.index);for(let m in p.attributes)t.remove(p.attributes[m]);p.removeEventListener("dispose",o),delete s[p.id],a.unregister(p);let v=r.get(p);v&&(t.remove(v),r.delete(p)),n.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,e.memory.geometries--}function c(p,v){return s[v.id]!==void 0||(v.addEventListener("dispose",o),s[v.id]=new WeakRef(v),a.register(v,v.id,v),e.memory.geometries++),v}function u(p){let v=p.attributes;for(let m in v)t.update(v[m],i.ARRAY_BUFFER)}function h(p){let v=p.index,m=p.attributes.position,g=0;if(m===void 0)return;let _=v!==null?v.count:m.count-1,E=m.count>=65535?vr:ts,y=new E(Math.ceil(_/3)*6,1),T=y.array;if(v!==null){let x=v.array;g=v.version;for(let A=0,k=0;A<_;A+=3){let P=x[A+0],B=x[A+1],I=x[A+2];T[k++]=P,T[k++]=B,T[k++]=B,T[k++]=I,T[k++]=I,T[k++]=P}}else{g=m.version;for(let x=0,A=0;x<_;x+=3){let k=x+0,P=x+1,B=x+2;T[A++]=k,T[A++]=P,T[A++]=P,T[A++]=B,T[A++]=B,T[A++]=k}}y.version=g;let M=r.get(p);M&&t.remove(M),r.set(p,y)}function f(p){let v=r.get(p);if(v){let m=p.index;m!==null&&v.version<m.version&&h(p)}else h(p);return r.get(p)}function d(){for(let p in s){let v=s[p].deref();v!==void 0&&l(v)}}return{get:c,update:u,getWireframeAttribute:f,dispose:d}}function e_(i,t,e){let n;function s(h){n=h}let r,a;function o(h){r=h.type,a=h.bytesPerElement}function l(h,f){i.drawElements(n,f,r,h*a),e.update(f,n,1)}function c(h,f,d){d!==0&&(i.drawElementsInstanced(n,f,r,h*a,d),e.update(f,n,d))}function u(h,f,d){if(d===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,r,h,0,d);let v=0;for(let m=0;m<d;m++)v+=f[m];e.update(v,n,1)}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=u}function n_(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(e.calls++,a){case i.TRIANGLES:e.triangles+=o*(r/3);break;case i.LINES:e.lines+=o*(r/2);break;case i.LINE_STRIP:e.lines+=o*(r-1);break;case i.LINE_LOOP:e.lines+=o*r;break;case i.POINTS:e.points+=o*r;break;default:Ut("WebGLInfo: Unknown draw mode:",a);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function i_(i,t,e){let n=new WeakMap,s=new de;function r(a,o,l){let c=a.morphTargetInfluences,u=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,h=u!==void 0?u.length:0,f=n.get(o);if(f===void 0||f.count!==h){let k=function(){x.dispose(),n.delete(o),o.removeEventListener("dispose",k)};f!==void 0&&f.texture.dispose();let d=o.morphAttributes.position!==void 0,p=o.morphAttributes.normal!==void 0,v=o.morphAttributes.color!==void 0,m=o.morphAttributes.position||[],g=o.morphAttributes.normal||[],_=o.morphAttributes.color||[],E=0;d===!0&&(E=1),p===!0&&(E=2),v===!0&&(E=3);let y=o.attributes.position.count*E,T=1;y>t.maxTextureSize&&(T=Math.ceil(y/t.maxTextureSize),y=t.maxTextureSize);let M=new Float32Array(y*T*4*h),x=new pr(M,y,T,h);x.type=pn,x.needsUpdate=!0;let A=E*4;for(let P=0;P<h;P++){let B=m[P],I=g[P],L=_[P],O=y*T*4*P;for(let G=0;G<B.count;G++){let J=G*A;d===!0&&(s.fromBufferAttribute(B,G),M[O+J+0]=s.x,M[O+J+1]=s.y,M[O+J+2]=s.z,M[O+J+3]=0),p===!0&&(s.fromBufferAttribute(I,G),M[O+J+4]=s.x,M[O+J+5]=s.y,M[O+J+6]=s.z,M[O+J+7]=0),v===!0&&(s.fromBufferAttribute(L,G),M[O+J+8]=s.x,M[O+J+9]=s.y,M[O+J+10]=s.z,M[O+J+11]=L.itemSize===4?s.w:1)}}f={count:h,texture:x,size:new Wt(y,T)},n.set(o,f),o.addEventListener("dispose",k)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",a.morphTexture,e);else{let d=0;for(let v=0;v<c.length;v++)d+=c[v];let p=o.morphTargetsRelative?1:1-d;l.getUniforms().setValue(i,"morphTargetBaseInfluence",p),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",f.texture,e),l.getUniforms().setValue(i,"morphTargetsTextureSize",f.size)}return{update:r}}function s_(i,t,e,n,s){let r=new WeakMap;function a(c){let u=s.render.frame,h=c.geometry,f=t.get(c,h);if(r.get(f)!==u&&(t.update(f),r.set(f,u)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==u&&(e.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,u))),c.isSkinnedMesh){let d=c.skeleton;r.get(d)!==u&&(d.update(),r.set(d,u))}return f}function o(){r=new WeakMap}function l(c){let u=c.target;u.removeEventListener("dispose",l),n.releaseStatesOfObject(u),e.remove(u.instanceMatrix),u.instanceColor!==null&&e.remove(u.instanceColor)}return{update:a,dispose:o}}var r_={[Oc]:"LINEAR_TONE_MAPPING",[zc]:"REINHARD_TONE_MAPPING",[Bc]:"CINEON_TONE_MAPPING",[Gc]:"ACES_FILMIC_TONE_MAPPING",[Hc]:"AGX_TONE_MAPPING",[Wc]:"NEUTRAL_TONE_MAPPING",[Vc]:"CUSTOM_TONE_MAPPING"};function a_(i,t,e,n,s,r){let a=new fn(t,e,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=null,u=new be;u.setAttribute("position",new Vt([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute("uv",new Vt([0,2,0,0,2,0],2));let h=new ho({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),f=new Xt(u,h),d=new Lr(-1,1,1,-1,0,1),p=null,v=null,m=!1,g,_=null,E=[],y=!1,T=performance.now();this.setSize=function(M,x){a.setSize(M,x),o!==null&&o.setSize(M,x),l!==null&&l.setSize(M,x);for(let A=0;A<E.length;A++){let k=E[A];k.setSize&&k.setSize(M,x)}},this.setEffects=function(M){E=M,y=E.length>0&&E[0].isRenderPass===!0;let x=a.width,A=a.height;E.length>0&&o===null&&(o=new fn(x,A,{type:Vn,depthBuffer:!1,stencilBuffer:!1}),l=new fn(x,A,{type:Vn,depthBuffer:!1,stencilBuffer:!1}));let k=s===!0&&E.some(P=>P.needsDepthTexture===!0);k!==(a.depthTexture!==null)&&(k===!0&&c===null&&(c=new yi(x,A),r===!0&&(c.format=ni,c.type=as)),a.dispose(),a.depthTexture=k?c:null,a.resolveDepthBuffer=k,a.storeMultisampledDepthBuffer=k);for(let P=0;P<E.length;P++){let B=E[P];B.setSize&&B.setSize(x,A),k&&B.needsDepthTexture===!0&&B.setDepthTexture&&B.setDepthTexture(c)}},this.begin=function(M,x){if(m||M.toneMapping===ei&&E.length===0)return!1;if(_=x,x!==null){let A=x.width,k=x.height;(a.width!==A||a.height!==k)&&this.setSize(A,k)}return y===!1&&M.setRenderTarget(a),g=M.toneMapping,M.toneMapping=ei,!0},this.hasRenderPass=function(){return y},this.end=function(M){M.toneMapping=g,m=!0;let x=performance.now(),A=(x-T)/1e3;T=x;let k=a,P=o;for(let B=0;B<E.length;B++){let I=E[B];I.enabled!==!1&&(I.render(M,P,k,A),I.needsSwap!==!1&&(k=P,P=P===o?l:o))}if(p!==M.outputColorSpace||v!==M.toneMapping){p=M.outputColorSpace,v=M.toneMapping,h.defines={},ne.getTransfer(p)===ae&&(h.defines.SRGB_TRANSFER="");let B=r_[v];B&&(h.defines[B]=""),h.needsUpdate=!0}h.uniforms.tDiffuse.value=k.texture,M.setRenderTarget(_),M.render(f,d),_=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),u.dispose(),h.dispose()}}var dd=new tn,pd=new yi(1,1),md=new Ar(1),gd=new pr,xd=new lo,_d=new wr,qf=[],Yf=[],jf=new Float32Array(16),Zf=new Float32Array(9),Jf=new Float32Array(4);function Ws(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=qf[s];if(r===void 0&&(r=new Float32Array(s),qf[s]=r),t!==0){n.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,i[a].toArray(r,o)}return r}function ke(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function Ue(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function Ml(i,t){let e=Yf[t];e===void 0&&(e=new Int32Array(t),Yf[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function o_(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function l_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(ke(e,t))return;i.uniform2fv(this.addr,t),Ue(e,t)}}function c_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(ke(e,t))return;i.uniform3fv(this.addr,t),Ue(e,t)}}function u_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(ke(e,t))return;i.uniform4fv(this.addr,t),Ue(e,t)}}function h_(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(ke(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),Ue(e,t)}else{if(ke(e,n))return;Jf.set(n),i.uniformMatrix2fv(this.addr,!1,Jf),Ue(e,n)}}function f_(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(ke(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),Ue(e,t)}else{if(ke(e,n))return;Zf.set(n),i.uniformMatrix3fv(this.addr,!1,Zf),Ue(e,n)}}function d_(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(ke(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),Ue(e,t)}else{if(ke(e,n))return;jf.set(n),i.uniformMatrix4fv(this.addr,!1,jf),Ue(e,n)}}function p_(i,t){let e=this.cache;t=Number(t),e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function m_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(ke(e,t))return;i.uniform2iv(this.addr,t),Ue(e,t)}}function g_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(ke(e,t))return;i.uniform3iv(this.addr,t),Ue(e,t)}}function x_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(ke(e,t))return;i.uniform4iv(this.addr,t),Ue(e,t)}}function __(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function y_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(ke(e,t))return;i.uniform2uiv(this.addr,t),Ue(e,t)}}function v_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(ke(e,t))return;i.uniform3uiv(this.addr,t),Ue(e,t)}}function M_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(ke(e,t))return;i.uniform4uiv(this.addr,t),Ue(e,t)}}function bl(i){return i.version===0&&(i.compareFunction=eu,i.needsUpdate=!0),i}function b_(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=bl(pd):r=dd,e.setTexture2D(t||r,s)}function S_(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||xd,s)}function w_(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=bl(md):r=_d,e.setTextureCube(t||r,s)}function A_(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||gd,s)}function T_(i){switch(i){case 5126:return o_;case 35664:return l_;case 35665:return c_;case 35666:return u_;case 35674:return h_;case 35675:return f_;case 35676:return d_;case 5124:case 35670:return p_;case 35667:case 35671:return m_;case 35668:case 35672:return g_;case 35669:case 35673:return x_;case 5125:return __;case 36294:return y_;case 36295:return v_;case 36296:return M_;case 35678:case 36198:case 36298:case 36306:case 35682:return b_;case 35679:case 36299:case 36307:return S_;case 35680:case 36300:case 36308:case 36293:return w_;case 36289:case 36303:case 36311:case 36292:return A_}}function E_(i,t){i.uniform1fv(this.addr,t)}function R_(i,t){let e=Ws(t,this.size,2);i.uniform2fv(this.addr,e)}function C_(i,t){let e=Ws(t,this.size,3);i.uniform3fv(this.addr,e)}function I_(i,t){let e=Ws(t,this.size,4);i.uniform4fv(this.addr,e)}function P_(i,t){let e=Ws(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function L_(i,t){let e=Ws(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function D_(i,t){let e=Ws(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function N_(i,t){i.uniform1iv(this.addr,t)}function k_(i,t){i.uniform2iv(this.addr,t)}function U_(i,t){i.uniform3iv(this.addr,t)}function F_(i,t){i.uniform4iv(this.addr,t)}function O_(i,t){i.uniform1uiv(this.addr,t)}function z_(i,t){i.uniform2uiv(this.addr,t)}function B_(i,t){i.uniform3uiv(this.addr,t)}function G_(i,t){i.uniform4uiv(this.addr,t)}function V_(i,t,e){let n=this.cache,s=t.length,r=Ml(e,s);ke(n,r)||(i.uniform1iv(this.addr,r),Ue(n,r));let a;this.type===i.SAMPLER_2D_SHADOW?a=bl(pd):a=dd;for(let o=0;o!==s;++o)e.setTexture2D(t[o]||a,r[o])}function H_(i,t,e){let n=this.cache,s=t.length,r=Ml(e,s);ke(n,r)||(i.uniform1iv(this.addr,r),Ue(n,r));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||xd,r[a])}function W_(i,t,e){let n=this.cache,s=t.length,r=Ml(e,s);ke(n,r)||(i.uniform1iv(this.addr,r),Ue(n,r));let a;this.type===i.SAMPLER_CUBE_SHADOW?a=bl(md):a=_d;for(let o=0;o!==s;++o)e.setTextureCube(t[o]||a,r[o])}function X_(i,t,e){let n=this.cache,s=t.length,r=Ml(e,s);ke(n,r)||(i.uniform1iv(this.addr,r),Ue(n,r));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||gd,r[a])}function q_(i){switch(i){case 5126:return E_;case 35664:return R_;case 35665:return C_;case 35666:return I_;case 35674:return P_;case 35675:return L_;case 35676:return D_;case 5124:case 35670:return N_;case 35667:case 35671:return k_;case 35668:case 35672:return U_;case 35669:case 35673:return F_;case 5125:return O_;case 36294:return z_;case 36295:return B_;case 36296:return G_;case 35678:case 36198:case 36298:case 36306:case 35682:return V_;case 35679:case 36299:case 36307:return H_;case 35680:case 36300:case 36308:case 36293:return W_;case 36289:case 36303:case 36311:case 36292:return X_}}var xu=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=T_(e.type)}},_u=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=q_(e.type)}},yu=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(t,e[o.id],n)}}},pu=/(\w+)(\])?(\[|\.)?/g;function $f(i,t){i.seq.push(t),i.map[t.id]=t}function Y_(i,t,e){let n=i.name,s=n.length;for(pu.lastIndex=0;;){let r=pu.exec(n),a=pu.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){$f(e,c===void 0?new xu(o,i,t):new _u(o,i,t));break}else{let h=e.map[o];h===void 0&&(h=new yu(o),$f(e,h)),e=h}}}var Vs=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let o=t.getActiveUniform(e,a),l=t.getUniformLocation(e,o.name);Y_(o,l,this)}let s=[],r=[];for(let a of this.seq)a.type===t.SAMPLER_2D_SHADOW||a.type===t.SAMPLER_CUBE_SHADOW||a.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,a=e.length;r!==a;++r){let o=e[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let a=t[s];a.id in e&&n.push(a)}return n}};function Kf(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var j_=37297,Z_=0;function J_(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return n.join(`
`)}var Qf=new zt;function $_(i){ne._getMatrix(Qf,ne.workingColorSpace,i);let t=`mat3( ${Qf.elements.map(e=>e.toFixed(4))} )`;switch(ne.getTransfer(i)){case fr:return[t,"LinearTransferOETF"];case ae:return[t,"sRGBTransferOETF"];default:return Ot("WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function td(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),r=(i.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return e.toUpperCase()+`

`+r+`

`+J_(i.getShaderSource(t),o)}else return r}function K_(i,t){let e=$_(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var Q_={[Oc]:"Linear",[zc]:"Reinhard",[Bc]:"Cineon",[Gc]:"ACESFilmic",[Hc]:"AgX",[Wc]:"Neutral",[Vc]:"Custom"};function ty(i,t){let e=Q_[t];return e===void 0?(Ot("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var gl=new V;function ey(){ne.getLuminanceCoefficients(gl);let i=gl.x.toFixed(4),t=gl.y.toFixed(4),e=gl.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function ny(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Xr).join(`
`)}function iy(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function sy(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:i.getAttribLocation(t,a),locationSize:o}}return e}function Xr(i){return i!==""}function ed(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function nd(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var ry=/^[ \t]*#include +<([\w\d./]+)>/gm;function vu(i){return i.replace(ry,ay)}function ay(i,t){let e=jt[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return vu(e)}var oy=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function id(i){return i.replace(oy,ly)}function ly(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function sd(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}var cy={[Nr]:"SHADOWMAP_TYPE_PCF",[zs]:"SHADOWMAP_TYPE_VSM"};function uy(i){return cy[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var hy={[zi]:"ENVMAP_MODE_REFRACTION"};function fy(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":hy[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var dy={[Ro]:"ENVMAP_BLENDING_MULTIPLY",[bf]:"ENVMAP_BLENDING_MIX",[Sf]:"ENVMAP_BLENDING_ADD"};function py(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":dy[i.combine]||"ENVMAP_BLENDING_NONE"}function my(i,t,e,n){let s=i.getContext(),r=e.defines,a=e.vertexShader,o=e.fragmentShader,l=uy(e),c=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",u=fy(e),h=py(e),f=ny(e),d=iy(r),p=s.createProgram(),v,m,g=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(v=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d].filter(Xr).join(`
`),v.length>0&&(v+=`
`),m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d].filter(Xr).join(`
`),m.length>0&&(m+=`
`)):(v=[sd(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+u:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Xr).join(`
`),m=[sd(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+u:"",e.envMap?"#define "+h:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==ei?"#define TONE_MAPPING":"",e.toneMapping!==ei?jt.tonemapping_pars_fragment:"",e.toneMapping!==ei?ty("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",jt.colorspace_pars_fragment,K_("linearToOutputTexel",e.outputColorSpace),ey(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Xr).join(`
`)),a=vu(a),a=ed(a,e),a=nd(a,e),o=vu(o),o=ed(o,e),o=nd(o,e),a=id(a),o=id(o),e.isRawShaderMaterial!==!0&&(g=`#version 300 es
`,v=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+v,m=["#define varying in",e.glslVersion===nu?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===nu?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let _=g+v+a,E=g+m+o,y=Kf(s,s.VERTEX_SHADER,_),T=Kf(s,s.FRAGMENT_SHADER,E);s.attachShader(p,y),s.attachShader(p,T),e.index0AttributeName!==void 0?s.bindAttribLocation(p,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(p,0,"position"),s.linkProgram(p);function M(P){if(i.debug.checkShaderErrors){let B=s.getProgramInfoLog(p)||"",I=s.getShaderInfoLog(y)||"",L=s.getShaderInfoLog(T)||"",O=B.trim(),G=I.trim(),J=L.trim(),q=!0,et=!0;if(s.getProgramParameter(p,s.LINK_STATUS)===!1)if(q=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,p,y,T);else{let j=td(s,y,"vertex"),nt=td(s,T,"fragment");Ut("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(p,s.VALIDATE_STATUS)+`

Material Name: `+P.name+`
Material Type: `+P.type+`

Program Info Log: `+O+`
`+j+`
`+nt)}else O!==""?Ot("WebGLProgram: Program Info Log:",O):(G===""||J==="")&&(et=!1);et&&(P.diagnostics={runnable:q,programLog:O,vertexShader:{log:G,prefix:v},fragmentShader:{log:J,prefix:m}})}s.deleteShader(y),s.deleteShader(T),x=new Vs(s,p),A=sy(s,p)}let x;this.getUniforms=function(){return x===void 0&&M(this),x};let A;this.getAttributes=function(){return A===void 0&&M(this),A};let k=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return k===!1&&(k=s.getProgramParameter(p,j_)),k},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(p),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=Z_++,this.cacheKey=t,this.usedTimes=1,this.program=p,this.vertexShader=y,this.fragmentShader=T,this}var gy=0,Mu=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new bu(t),e.set(t,n)),n}},bu=class{constructor(t){this.id=gy++,this.code=t,this.usedTimes=0}};function xy(i){return i===Bi||i===Gr||i===Vr}function _y(i,t,e,n,s,r){let a=new mr,o=new Mu,l=new Set,c=[],u=new Map,h=n.logarithmicDepthBuffer,f={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function d(x){return l.add(x),x===0?"uv":`uv${x}`}function p(x,A,k,P,B,I){let L=P.fog,O=B.geometry,G=x.isMeshStandardMaterial||x.isMeshLambertMaterial||x.isMeshPhongMaterial?P.environment:null,J=x.isMeshStandardMaterial||x.isMeshLambertMaterial&&!x.envMap||x.isMeshPhongMaterial&&!x.envMap,q=t.get(x.envMap||G,J),et=f[x.type],j=n.precision;x.precision!==null&&(j=n.getMaxPrecision(x.precision),j!==x.precision&&Ot("WebGLProgram.getParameters:",x.precision,"not supported, using",j,"instead."));let nt=O.morphAttributes.position||O.morphAttributes.normal||O.morphAttributes.color,vt=nt!==void 0?nt.length:0,bt=0;O.morphAttributes.position!==void 0&&(bt=1),O.morphAttributes.normal!==void 0&&(bt=2),O.morphAttributes.color!==void 0&&(bt=3);let Kt,Q,xt,wt;if(et){let mt=si[et];Kt=mt.vertexShader,Q=mt.fragmentShader}else{Kt=x.vertexShader,Q=x.fragmentShader;let mt=o.getVertexShaderStage(x),Yt=o.getFragmentShaderStage(x);o.update(x,mt,Yt),xt=mt.id,wt=Yt.id}let Lt=i.getRenderTarget(),_t=i.state.buffers.depth.getReversed(),Ht=B.isInstancedMesh===!0,Re=B.isBatchedMesh===!0,Dt=!!x.map,le=!!x.matcap,_e=!!q,te=_e&&q.isPMREMTexture===!0,Be=!!x.aoMap,Te=!!x.lightMap,xn=!!x.bumpMap&&x.wireframe===!1,ye=!!x.normalMap,Rn=!!x.displacementMap,Ge=!!x.emissiveMap,cn=!!x.metalnessMap,_n=!!x.roughnessMap,yn=x.anisotropy>0,z=x.clearcoat>0,vn=x.diffuseRoughness>0,ve=x.dispersion>0,Me=x.retroreflectivity>0,ct=x.iridescence>0,Le=x.sheen>0,Nt=x.transmission>0,Gt=yn&&!!x.anisotropyMap,C=z&&!!x.clearcoatMap,b=z&&!!x.clearcoatNormalMap,H=z&&!!x.clearcoatRoughnessMap,it=vn&&!!x.diffuseRoughnessMap,tt=ct&&!!x.iridescenceMap,ot=ct&&!!x.iridescenceThicknessMap,ut=Le&&!!x.sheenColorMap,$=Le&&!!x.sheenRoughnessMap,K=!!x.specularMap,lt=!!x.specularColorMap,St=!!x.specularIntensityMap,N=Nt&&!!x.transmissionMap,Z=Nt&&!!x.thicknessMap,st=!!x.gradientMap,at=!!x.alphaMap,dt=x.alphaTest>0,pt=!!x.alphaHash,kt=!!x.extensions,rt=ei;x.toneMapped&&(Lt===null||Lt.isXRRenderTarget===!0)&&(rt=i.toneMapping);let qt=te?q.isCompressedCubeTexture?q.image[0].mipmaps:q.mipmaps:null,Ct={shaderID:et,shaderType:x.type,shaderName:x.name,vertexShader:Kt,fragmentShader:Q,defines:x.defines,customVertexShaderID:xt,customFragmentShaderID:wt,isRawShaderMaterial:x.isRawShaderMaterial===!0,glslVersion:x.glslVersion,precision:j,batching:Re,batchingColor:Re&&B._colorsTexture!==null,instancing:Ht,instancingColor:Ht&&B.instanceColor!==null,instancingMorph:Ht&&B.morphTexture!==null,outputColorSpace:Lt===null?i.outputColorSpace:Lt.isXRRenderTarget===!0?Lt.texture.colorSpace:ne.workingColorSpace,alphaToCoverage:!!x.alphaToCoverage,map:Dt,matcap:le,envMap:_e,envMapMode:_e&&q.mapping,envMapPMREM:te,envMapMaxLod:te?qt.length-1:null,envMapSize:te?qt[0].width:null,aoMap:Be,lightMap:Te,bumpMap:xn,normalMap:ye,displacementMap:Rn,emissiveMap:Ge,normalMapObjectSpace:ye&&x.normalMapType===Tf,normalMapTangentSpace:ye&&x.normalMapType===dl,packedNormalMap:ye&&x.normalMapType===dl&&xy(x.normalMap.format),metalnessMap:cn,roughnessMap:_n,anisotropy:yn,anisotropyMap:Gt,clearcoat:z,clearcoatMap:C,clearcoatNormalMap:b,clearcoatRoughnessMap:H,diffuseRoughness:vn,diffuseRoughnessMap:it,dispersion:ve,retroreflection:Me,iridescence:ct,iridescenceMap:tt,iridescenceThicknessMap:ot,sheen:Le,sheenColorMap:ut,sheenRoughnessMap:$,specularMap:K,specularColorMap:lt,specularIntensityMap:St,transmission:Nt,transmissionMap:N,thicknessMap:Z,gradientMap:st,opaque:x.transparent===!1&&x.blending===Bs&&x.alphaToCoverage===!1,alphaMap:at,alphaTest:dt,alphaHash:pt,combine:x.combine,mapUv:Dt&&d(x.map.channel),aoMapUv:Be&&d(x.aoMap.channel),lightMapUv:Te&&d(x.lightMap.channel),bumpMapUv:xn&&d(x.bumpMap.channel),normalMapUv:ye&&d(x.normalMap.channel),displacementMapUv:Rn&&d(x.displacementMap.channel),emissiveMapUv:Ge&&d(x.emissiveMap.channel),metalnessMapUv:cn&&d(x.metalnessMap.channel),roughnessMapUv:_n&&d(x.roughnessMap.channel),anisotropyMapUv:Gt&&d(x.anisotropyMap.channel),clearcoatMapUv:C&&d(x.clearcoatMap.channel),clearcoatNormalMapUv:b&&d(x.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:H&&d(x.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:it&&d(x.diffuseRoughnessMap.channel),iridescenceMapUv:tt&&d(x.iridescenceMap.channel),iridescenceThicknessMapUv:ot&&d(x.iridescenceThicknessMap.channel),sheenColorMapUv:ut&&d(x.sheenColorMap.channel),sheenRoughnessMapUv:$&&d(x.sheenRoughnessMap.channel),specularMapUv:K&&d(x.specularMap.channel),specularColorMapUv:lt&&d(x.specularColorMap.channel),specularIntensityMapUv:St&&d(x.specularIntensityMap.channel),transmissionMapUv:N&&d(x.transmissionMap.channel),thicknessMapUv:Z&&d(x.thicknessMap.channel),alphaMapUv:at&&d(x.alphaMap.channel),vertexTangents:!!O.attributes.tangent&&(ye||yn),vertexNormals:!!O.attributes.normal,vertexColors:x.vertexColors,vertexAlphas:x.vertexColors===!0&&!!O.attributes.color&&O.attributes.color.itemSize===4,pointsUvs:B.isPoints===!0&&!!O.attributes.uv&&(Dt||at),fog:!!L,useFog:x.fog===!0,fogExp2:!!L&&L.isFogExp2,flatShading:x.wireframe===!1&&(x.flatShading===!0||O.attributes.normal===void 0&&ye===!1&&(x.isMeshLambertMaterial||x.isMeshPhongMaterial||x.isMeshStandardMaterial||x.isMeshPhysicalMaterial)),sizeAttenuation:x.sizeAttenuation===!0,logarithmicDepthBuffer:h,reversedDepthBuffer:_t,skinning:B.isSkinnedMesh===!0,hasPositionAttribute:O.attributes.position!==void 0,morphTargets:O.morphAttributes.position!==void 0,morphNormals:O.morphAttributes.normal!==void 0,morphColors:O.morphAttributes.color!==void 0,morphTargetsCount:vt,morphTextureStride:bt,numSunLights:A.sun.length,numDirLights:A.directional.length,numPointLights:A.point.length,numSpotLights:A.spot.length,numSpotLightMaps:A.spotLightMap.length,numRectAreaLights:A.rectArea.length,numHemiLights:A.hemi.length,numSunLightShadows:A.sunShadowMap.length,numDirLightShadows:A.directionalShadowMap.length,numPointLightShadows:A.pointShadowMap.length,numSpotLightShadows:A.spotShadowMap.length,numSpotLightShadowsWithMaps:A.numSpotLightShadowsWithMaps,numLightProbeGrids:I.filter(mt=>mt.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:x.dithering,shadowMapEnabled:i.shadowMap.enabled&&k.length>0,shadowMapType:i.shadowMap.type,toneMapping:rt,decodeVideoTexture:Dt&&x.map.isVideoTexture===!0&&ne.getTransfer(x.map.colorSpace)===ae,decodeVideoTextureEmissive:Ge&&x.emissiveMap.isVideoTexture===!0&&ne.getTransfer(x.emissiveMap.colorSpace)===ae,premultipliedAlpha:x.premultipliedAlpha,doubleSided:x.side===an,flipSided:x.side===Ne,useDepthPacking:x.depthPacking>=0,depthPacking:x.depthPacking||0,index0AttributeName:x.index0AttributeName,extensionClipCullDistance:kt&&x.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(kt&&x.extensions.multiDraw===!0||Re)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:x.customProgramCacheKey()};return Ct.vertexUv1s=l.has(1),Ct.vertexUv2s=l.has(2),Ct.vertexUv3s=l.has(3),l.clear(),Ct}function v(x){let A=[];if(x.shaderID?A.push(x.shaderID):(A.push(x.customVertexShaderID),A.push(x.customFragmentShaderID)),x.defines!==void 0)for(let k in x.defines)A.push(k),A.push(x.defines[k]);return x.isRawShaderMaterial===!1&&(m(A,x),g(A,x)),A.push(x.customProgramCacheKey),A.join()}function m(x,A){x.push(A.precision),x.push(A.outputColorSpace),x.push(A.envMapMode),x.push(A.envMapPMREM),x.push(A.envMapMaxLod),x.push(A.envMapSize),x.push(A.mapUv),x.push(A.alphaMapUv),x.push(A.lightMapUv),x.push(A.aoMapUv),x.push(A.bumpMapUv),x.push(A.normalMapUv),x.push(A.displacementMapUv),x.push(A.emissiveMapUv),x.push(A.metalnessMapUv),x.push(A.roughnessMapUv),x.push(A.anisotropyMapUv),x.push(A.clearcoatMapUv),x.push(A.clearcoatNormalMapUv),x.push(A.clearcoatRoughnessMapUv),x.push(A.diffuseRoughnessMapUv),x.push(A.iridescenceMapUv),x.push(A.iridescenceThicknessMapUv),x.push(A.sheenColorMapUv),x.push(A.sheenRoughnessMapUv),x.push(A.specularMapUv),x.push(A.specularColorMapUv),x.push(A.specularIntensityMapUv),x.push(A.transmissionMapUv),x.push(A.thicknessMapUv),x.push(A.combine),x.push(A.fogExp2),x.push(A.sizeAttenuation),x.push(A.morphTargetsCount),x.push(A.numSunLights),x.push(A.numDirLights),x.push(A.numPointLights),x.push(A.numSpotLights),x.push(A.numSpotLightMaps),x.push(A.numHemiLights),x.push(A.numRectAreaLights),x.push(A.numSunLightShadows),x.push(A.numDirLightShadows),x.push(A.numPointLightShadows),x.push(A.numSpotLightShadows),x.push(A.numSpotLightShadowsWithMaps),x.push(A.numLightProbeGrids),x.push(A.shadowMapType),x.push(A.toneMapping),x.push(A.numClippingPlanes),x.push(A.numClipIntersection),x.push(A.depthPacking)}function g(x,A){a.disableAll(),A.instancing&&a.enable(0),A.instancingColor&&a.enable(1),A.instancingMorph&&a.enable(2),A.matcap&&a.enable(3),A.envMap&&a.enable(4),A.normalMapObjectSpace&&a.enable(5),A.normalMapTangentSpace&&a.enable(6),A.clearcoat&&a.enable(7),A.iridescence&&a.enable(8),A.alphaTest&&a.enable(9),A.vertexColors&&a.enable(10),A.vertexAlphas&&a.enable(11),A.vertexUv1s&&a.enable(12),A.vertexUv2s&&a.enable(13),A.vertexUv3s&&a.enable(14),A.vertexTangents&&a.enable(15),A.anisotropy&&a.enable(16),A.alphaHash&&a.enable(17),A.batching&&a.enable(18),A.dispersion&&a.enable(19),A.retroreflection&&a.enable(24),A.diffuseRoughness&&a.enable(25),A.batchingColor&&a.enable(20),A.gradientMap&&a.enable(21),A.packedNormalMap&&a.enable(22),A.vertexNormals&&a.enable(23),x.push(a.mask),a.disableAll(),A.fog&&a.enable(0),A.useFog&&a.enable(1),A.flatShading&&a.enable(2),A.logarithmicDepthBuffer&&a.enable(3),A.reversedDepthBuffer&&a.enable(4),A.skinning&&a.enable(5),A.morphTargets&&a.enable(6),A.morphNormals&&a.enable(7),A.morphColors&&a.enable(8),A.premultipliedAlpha&&a.enable(9),A.shadowMapEnabled&&a.enable(10),A.doubleSided&&a.enable(11),A.flipSided&&a.enable(12),A.useDepthPacking&&a.enable(13),A.dithering&&a.enable(14),A.transmission&&a.enable(15),A.sheen&&a.enable(16),A.opaque&&a.enable(17),A.pointsUvs&&a.enable(18),A.decodeVideoTexture&&a.enable(19),A.decodeVideoTextureEmissive&&a.enable(20),A.alphaToCoverage&&a.enable(21),A.numLightProbeGrids>0&&a.enable(22),A.hasPositionAttribute&&a.enable(23),x.push(a.mask)}function _(x){let A=f[x.type],k;if(A){let P=si[A];k=zf.clone(P.uniforms)}else k=x.uniforms;return k}function E(x,A){let k=u.get(A);return k!==void 0?++k.usedTimes:(k=new my(i,A,x,s),c.push(k),u.set(A,k)),k}function y(x){if(--x.usedTimes===0){let A=c.indexOf(x);c[A]=c[c.length-1],c.pop(),u.delete(x.cacheKey),x.destroy()}}function T(x){o.remove(x)}function M(){o.dispose()}return{getParameters:p,getProgramCacheKey:v,getUniforms:_,acquireProgram:E,releaseProgram:y,releaseShaderCache:T,programs:c,dispose:M}}function yy(){let i=new WeakMap;function t(a){return i.has(a)}function e(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,l){i.get(a)[o]=l}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function vy(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.materialVariant!==t.materialVariant?i.materialVariant-t.materialVariant:i.z!==t.z?i.z-t.z:i.id-t.id}function rd(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function ad(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function a(f){let d=0;return f.isInstancedMesh&&(d+=2),f.isSkinnedMesh&&(d+=1),d}function o(f,d,p,v,m,g){let _=i[t];return _===void 0?(_={id:f.id,object:f,geometry:d,material:p,materialVariant:a(f),groupOrder:v,renderOrder:f.renderOrder,z:m,group:g},i[t]=_):(_.id=f.id,_.object=f,_.geometry=d,_.material=p,_.materialVariant=a(f),_.groupOrder=v,_.renderOrder=f.renderOrder,_.z=m,_.group=g),t++,_}function l(f,d,p,v,m,g,_){_.reversedDepth===!0&&(m=-m);let E=o(f,d,p,v,m,g);p.transmission>0?n.push(E):p.transparent===!0?s.push(E):e.push(E)}function c(f,d,p,v,m,g){let _=o(f,d,p,v,m,g);p.transmission>0?n.unshift(_):p.transparent===!0?s.unshift(_):e.unshift(_)}function u(f,d){e.length>1&&e.sort(f||vy),n.length>1&&n.sort(d||rd),s.length>1&&s.sort(d||rd)}function h(){for(let f=t,d=i.length;f<d;f++){let p=i[f];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:l,unshift:c,finish:h,sort:u}}function My(){let i=new WeakMap;function t(n,s){let r=i.get(n),a;return r===void 0?(a=new ad,i.set(n,[a])):s>=r.length?(a=new ad,r.push(a)):a=r[s],a}function e(){i=new WeakMap}return{get:t,dispose:e}}function by(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new V,color:new Et};break;case"SpotLight":e={position:new V,direction:new V,color:new Et,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new V,color:new Et,distance:0,decay:0};break;case"HemisphereLight":e={direction:new V,skyColor:new Et,groundColor:new Et};break;case"RectAreaLight":e={color:new Et,position:new V,halfWidth:new V,halfHeight:new V};break}return i[t.id]=e,e}}}function Sy(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Wt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Wt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Wt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var wy=0;function Ay(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function Ty(i){let t=new by,e=Sy(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new V,r=new oe,a=new oe;function o(c){let u=0,h=0,f=0,d=0,p=0,v=0,m=0,g=0,_=0,E=0,y=0,T=0,M=0,x=0,A=0,k=0;c.sort(Ay);for(let B=0,I=c.length;B<I;B++){let L=c[B],O=L.color,G=L.intensity,J=L.distance,q=null;if(L.shadow&&L.shadow.map&&(L.shadow.map.texture.format===Bi?q=L.shadow.map.texture:q=L.shadow.map.depthTexture||L.shadow.map.texture),L.isAmbientLight)u+=O.r*G,h+=O.g*G,f+=O.b*G;else if(L.isSunLight){let et=t.get(L);if(et.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){let j=L.shadow,nt=e.get(L);nt.shadowIntensity=j.intensity,nt.shadowBias=j.bias,nt.shadowNormalBias=j.normalBias,nt.shadowRadius=j.radius,nt.shadowMapSize.copy(j.mapSize).multiply(j.getFrameExtents()),n.sunShadow[p]=nt,n.sunShadowMap[p]=q;let vt=j.getViewportCount();for(let bt=0;bt<vt;bt++)n.sunShadowMatrix[v+bt]=j.getMatrix(bt),n.sunShadowCascade[v+bt]=j._cascadeData[bt];v+=vt,p++}n.sun[d]=et,d++}else if(L.isDirectionalLight){let et=t.get(L);if(et.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){let j=L.shadow,nt=e.get(L);nt.shadowIntensity=j.intensity,nt.shadowBias=j.bias,nt.shadowNormalBias=j.normalBias,nt.shadowRadius=j.radius,nt.shadowMapSize=j.mapSize,n.directionalShadow[m]=nt,n.directionalShadowMap[m]=q,n.directionalShadowMatrix[m]=L.shadow.matrix,T++}n.directional[m]=et,m++}else if(L.isSpotLight){let et=t.get(L);et.position.setFromMatrixPosition(L.matrixWorld),et.color.copy(O).multiplyScalar(G),et.distance=J,et.coneCos=Math.cos(L.angle),et.penumbraCos=Math.cos(L.angle*(1-L.penumbra)),et.decay=L.decay,n.spot[_]=et;let j=L.shadow;if(L.map&&(n.spotLightMap[A]=L.map,A++,j.updateMatrices(L),L.castShadow&&k++),n.spotLightMatrix[_]=j.matrix,L.castShadow){let nt=e.get(L);nt.shadowIntensity=j.intensity,nt.shadowBias=j.bias,nt.shadowNormalBias=j.normalBias,nt.shadowRadius=j.radius,nt.shadowMapSize=j.mapSize,n.spotShadow[_]=nt,n.spotShadowMap[_]=q,x++}_++}else if(L.isRectAreaLight){let et=t.get(L);et.color.copy(O).multiplyScalar(G),et.halfWidth.set(L.width*.5,0,0),et.halfHeight.set(0,L.height*.5,0),n.rectArea[E]=et,E++}else if(L.isPointLight){let et=t.get(L);if(et.color.copy(L.color).multiplyScalar(L.intensity),et.distance=L.distance,et.decay=L.decay,L.castShadow){let j=L.shadow,nt=e.get(L);nt.shadowIntensity=j.intensity,nt.shadowBias=j.bias,nt.shadowNormalBias=j.normalBias,nt.shadowRadius=j.radius,nt.shadowMapSize=j.mapSize,nt.shadowCameraNear=j.camera.near,nt.shadowCameraFar=j.camera.far,n.pointShadow[g]=nt,n.pointShadowMap[g]=q,n.pointShadowMatrix[g]=L.shadow.matrix,M++}n.point[g]=et,g++}else if(L.isHemisphereLight){let et=t.get(L);et.skyColor.copy(L.color).multiplyScalar(G),et.groundColor.copy(L.groundColor).multiplyScalar(G),n.hemi[y]=et,y++}}E>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=gt.LTC_FLOAT_1,n.rectAreaLTC2=gt.LTC_FLOAT_2):(n.rectAreaLTC1=gt.LTC_HALF_1,n.rectAreaLTC2=gt.LTC_HALF_2)),n.ambient[0]=u,n.ambient[1]=h,n.ambient[2]=f;let P=n.hash;(P.sunLength!==d||P.directionalLength!==m||P.pointLength!==g||P.spotLength!==_||P.rectAreaLength!==E||P.hemiLength!==y||P.numSunShadows!==p||P.numDirectionalShadows!==T||P.numPointShadows!==M||P.numSpotShadows!==x||P.numSpotMaps!==A)&&(n.sun.length=d,n.directional.length=m,n.spot.length=_,n.rectArea.length=E,n.point.length=g,n.hemi.length=y,n.sunShadow.length=p,n.sunShadowMap.length=p,n.sunShadowMatrix.length=v,n.sunShadowCascade.length=v,n.directionalShadow.length=T,n.directionalShadowMap.length=T,n.directionalShadowMatrix.length=T,n.pointShadow.length=M,n.pointShadowMap.length=M,n.pointShadowMatrix.length=M,n.spotShadow.length=x,n.spotShadowMap.length=x,n.spotLightMatrix.length=x+A-k,n.spotLightMap.length=A,n.numSpotLightShadowsWithMaps=k,P.sunLength=d,P.directionalLength=m,P.pointLength=g,P.spotLength=_,P.rectAreaLength=E,P.hemiLength=y,P.numSunShadows=p,P.numDirectionalShadows=T,P.numPointShadows=M,P.numSpotShadows=x,P.numSpotMaps=A,n.version=wy++)}function l(c,u){let h=0,f=0,d=0,p=0,v=0,m=0,g=u.matrixWorldInverse;for(let _=0,E=c.length;_<E;_++){let y=c[_];if(y.isSunLight){let T=n.sun[h];T.direction.setFromMatrixPosition(y.matrixWorld),T.direction.transformDirection(g),h++}else if(y.isDirectionalLight){let T=n.directional[f];T.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),T.direction.sub(s),T.direction.transformDirection(g),f++}else if(y.isSpotLight){let T=n.spot[p];T.position.setFromMatrixPosition(y.matrixWorld),T.position.applyMatrix4(g),T.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),T.direction.sub(s),T.direction.transformDirection(g),p++}else if(y.isRectAreaLight){let T=n.rectArea[v];T.position.setFromMatrixPosition(y.matrixWorld),T.position.applyMatrix4(g),a.identity(),r.copy(y.matrixWorld),r.premultiply(g),a.extractRotation(r),T.halfWidth.set(y.width*.5,0,0),T.halfHeight.set(0,y.height*.5,0),T.halfWidth.applyMatrix4(a),T.halfHeight.applyMatrix4(a),v++}else if(y.isPointLight){let T=n.point[d];T.position.setFromMatrixPosition(y.matrixWorld),T.position.applyMatrix4(g),d++}else if(y.isHemisphereLight){let T=n.hemi[m];T.direction.setFromMatrixPosition(y.matrixWorld),T.direction.transformDirection(g),m++}}}return{setup:o,setupView:l,state:n}}function od(i){let t=new Ty(i),e=[],n=[],s=[];function r(h){u.camera=h,e.length=0,n.length=0,s.length=0}function a(h){h.isLightProbeGrid?s.push(h):e.push(h)}function o(h){n.push(h)}function l(){t.setup(e),s.sort((h,f)=>h.priority-f.priority||h.id-f.id)}function c(h){t.setupView(e,h)}let u={lightsArray:e,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:u,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function Ey(i){let t=new WeakMap;function e(s,r=0){let a=t.get(s),o;return a===void 0?(o=new od(i),t.set(s,[o])):r>=a.length?(o=new od(i),a.push(o)):o=a[r],o}function n(){t=new WeakMap}return{get:e,dispose:n}}var Ry=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Cy=`uniform sampler2D shadow_pass;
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
}`,Iy=[new V(1,0,0),new V(-1,0,0),new V(0,1,0),new V(0,-1,0),new V(0,0,1),new V(0,0,-1)],Py=[new V(0,-1,0),new V(0,-1,0),new V(0,0,1),new V(0,0,-1),new V(0,-1,0),new V(0,-1,0)],ld=new oe,Wr=new V,mu=new V;function Ly(i,t,e){let n=new Li,s=new Wt,r=new Wt,a=new de,o=new fo,l=new po,c={},u=e.maxTextureSize,h={[Oi]:Ne,[Ne]:Oi,[an]:an},f=new ti({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Wt},radius:{value:4}},vertexShader:Ry,fragmentShader:Cy}),d=f.clone();d.defines.HORIZONTAL_PASS=1;let p=new be;p.setAttribute("position",new Sn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let v=new Xt(p,f),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Nr;let g=this.type;this.render=function(M,x,A){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||M.length===0)return;this.type===nf&&(Ot("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Nr);let k=i.getRenderTarget(),P=i.getActiveCubeFace(),B=i.getActiveMipmapLevel(),I=i.state;I.setBlending(is),I.buffers.depth.getReversed()===!0?I.buffers.color.setClear(0,0,0,0):I.buffers.color.setClear(1,1,1,1),I.buffers.depth.setTest(!0),I.setScissorTest(!1);let L=g!==this.type;L&&x.traverse(function(O){O.material&&(Array.isArray(O.material)?O.material.forEach(G=>G.needsUpdate=!0):O.material.needsUpdate=!0)});for(let O=0,G=M.length;O<G;O++){let J=M[O],q=J.shadow;if(q===void 0){Ot("WebGLShadowMap:",J,"has no shadow.");continue}if(q.autoUpdate===!1&&q.needsUpdate===!1)continue;s.copy(q.mapSize);let et=q.getFrameExtents();s.multiply(et),r.copy(q.mapSize),(s.x>u||s.y>u)&&(s.x>u&&(r.x=Math.floor(u/et.x),s.x=r.x*et.x,q.mapSize.x=r.x),s.y>u&&(r.y=Math.floor(u/et.y),s.y=r.y*et.y,q.mapSize.y=r.y));let j=i.state.buffers.depth.getReversed();if(q.camera._reversedDepth=j,q.map===null||L===!0){if(q.map!==null&&(q.map.depthTexture!==null&&(q.map.depthTexture.dispose(),q.map.depthTexture=null),q.map.dispose()),this.type===zs){if(J.isPointLight){Ot("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}q.map=new fn(s.x,s.y,{format:Bi,type:Vn,minFilter:Qe,magFilter:Qe,generateMipmaps:!1}),q.map.texture.name=J.name+".shadowMap",q.map.depthTexture=new yi(s.x,s.y,pn),q.map.depthTexture.name=J.name+".shadowMapDepth",q.map.depthTexture.format=$n,q.map.depthTexture.compareFunction=null,q.map.depthTexture.minFilter=Ae,q.map.depthTexture.magFilter=Ae}else J.isPointLight?(q.map=new qr(s.x),q.map.depthTexture=new Ar(s.x,Gn)):(q.map=new fn(s.x,s.y),q.map.depthTexture=new yi(s.x,s.y,Gn)),q.map.depthTexture.name=J.name+".shadowMap",q.map.depthTexture.format=$n,this.type===Nr?(q.map.depthTexture.compareFunction=j?tu:Qc,q.map.depthTexture.minFilter=Qe,q.map.depthTexture.magFilter=Qe):(q.map.depthTexture.compareFunction=null,q.map.depthTexture.minFilter=Ae,q.map.depthTexture.magFilter=Ae);q.camera.updateProjectionMatrix()}q.map.isWebGLCubeRenderTarget!==!0&&(q.map.width!==s.x||q.map.height!==s.y)&&q.map.setSize(s.x,s.y);let nt=q.map.isWebGLCubeRenderTarget?6:q.getViewportCount();J.isPointLight!==!0&&q.updateMatrices(J,A);let vt=(q.camera.layers.mask&4294967294)!==0?q.camera.layers:A.layers;for(let bt=0;bt<nt;bt++){let Kt=q.getCamera(bt);if(J.isPointLight){let Q=q.camera,xt=q.matrix,wt=J.distance||Q.far;wt!==Q.far&&(Q.far=wt,Q.updateProjectionMatrix()),Wr.setFromMatrixPosition(J.matrixWorld),Q.position.copy(Wr),mu.copy(Q.position),mu.add(Iy[bt]),Q.up.copy(Py[bt]),Q.lookAt(mu),Q.updateMatrixWorld(),xt.makeTranslation(-Wr.x,-Wr.y,-Wr.z),ld.multiplyMatrices(Q.projectionMatrix,Q.matrixWorldInverse),q._frustum.setFromProjectionMatrix(ld,Q.coordinateSystem,Q.reversedDepth)}if(q.map.isWebGLCubeRenderTarget)i.setRenderTarget(q.map,bt),i.clear();else{bt===0&&(i.setRenderTarget(q.map),i.clear());let Q=q.getViewport(bt);a.set(r.x*Q.x,r.y*Q.y,r.x*Q.z,r.y*Q.w),I.viewport(a)}n=q.getFrustum(bt),y(x,A,Kt,J,vt,this.type)}q.isPointLightShadow!==!0&&this.type===zs&&_(q,A),q.needsUpdate=!1}g=this.type,m.needsUpdate=!1,i.setRenderTarget(k,P,B)};function _(M,x){let A=t.update(v);f.defines.VSM_SAMPLES!==M.blurSamples&&(f.defines.VSM_SAMPLES=M.blurSamples,d.defines.VSM_SAMPLES=M.blurSamples,f.needsUpdate=!0,d.needsUpdate=!0),M.mapPass===null?M.mapPass=new fn(s.x,s.y,{format:Bi,type:Vn}):(M.mapPass.width!==M.map.width||M.mapPass.height!==M.map.height)&&M.mapPass.setSize(M.map.width,M.map.height),f.uniforms.shadow_pass.value=M.map.depthTexture,f.uniforms.resolution.value.set(M.map.width,M.map.height),f.uniforms.radius.value=M.radius,i.setRenderTarget(M.mapPass),i.clear(),i.renderBufferDirect(x,null,A,f,v,null),d.uniforms.shadow_pass.value=M.mapPass.texture,d.uniforms.resolution.value.set(M.map.width,M.map.height),d.uniforms.radius.value=M.radius,i.setRenderTarget(M.map),i.clear(),i.renderBufferDirect(x,null,A,d,v,null)}function E(M,x,A,k){let P=null,B=A.isPointLight===!0?M.customDistanceMaterial:M.customDepthMaterial;if(B!==void 0)P=B;else if(P=A.isPointLight===!0?l:o,i.localClippingEnabled&&x.clipShadows===!0&&Array.isArray(x.clippingPlanes)&&x.clippingPlanes.length!==0||x.displacementMap&&x.displacementScale!==0||x.alphaMap&&x.alphaTest>0||x.map&&x.alphaTest>0||x.alphaToCoverage===!0){let I=P.uuid,L=x.uuid,O=c[I];O===void 0&&(O={},c[I]=O);let G=O[L];G===void 0&&(G=P.clone(),O[L]=G,x.addEventListener("dispose",T)),P=G}if(P.visible=x.visible,P.wireframe=x.wireframe,k===zs?P.side=x.shadowSide!==null?x.shadowSide:x.side:P.side=x.shadowSide!==null?x.shadowSide:h[x.side],P.alphaMap=x.alphaMap,P.alphaTest=x.alphaToCoverage===!0?.5:x.alphaTest,P.map=x.map,P.clipShadows=x.clipShadows,P.clippingPlanes=x.clippingPlanes,P.clipIntersection=x.clipIntersection,P.displacementMap=x.displacementMap,P.displacementScale=x.displacementScale,P.displacementBias=x.displacementBias,P.wireframeLinewidth=x.wireframeLinewidth,P.linewidth=x.linewidth,A.isPointLight===!0&&P.isMeshDistanceMaterial===!0){let I=i.properties.get(P);I.light=A}return P}function y(M,x,A,k,P,B){if(M.visible===!1)return;if(M.layers.test(P)&&(M.isMesh||M.isLine||M.isPoints)&&(M.castShadow||M.receiveShadow&&B===zs)&&(!M.frustumCulled||M.intersectsFrustum(n))){M.modelViewMatrix.multiplyMatrices(A.matrixWorldInverse,M.matrixWorld);let O=t.update(M),G=M.material;if(Array.isArray(G)){let J=O.groups;for(let q=0,et=J.length;q<et;q++){let j=J[q],nt=G[j.materialIndex];if(nt&&nt.visible){let vt=E(M,nt,k,B);M.onBeforeShadow(i,M,x,A,O,vt,j),i.renderBufferDirect(A,null,O,vt,M,j),M.onAfterShadow(i,M,x,A,O,vt,j)}}}else if(G.visible){let J=E(M,G,k,B);M.onBeforeShadow(i,M,x,A,O,J,null),i.renderBufferDirect(A,null,O,J,M,null),M.onAfterShadow(i,M,x,A,O,J,null)}}let L=M.children;for(let O=0,G=L.length;O<G;O++)y(L[O],x,A,k,P,B)}function T(M){M.target.removeEventListener("dispose",T);for(let A in c){let k=c[A],P=M.target.uuid;P in k&&(k[P].dispose(),delete k[P])}}}function Dy(i,t){function e(){let N=!1,Z=new de,st=null,at=new de(0,0,0,0);return{setMask:function(dt){st!==dt&&!N&&(i.colorMask(dt,dt,dt,dt),st=dt)},setLocked:function(dt){N=dt},setClear:function(dt,pt,kt,rt,qt){qt===!0&&(dt*=rt,pt*=rt,kt*=rt),Z.set(dt,pt,kt,rt),at.equals(Z)===!1&&(i.clearColor(dt,pt,kt,rt),at.copy(Z))},reset:function(){N=!1,st=null,at.set(-1,0,0,0)}}}function n(){let N=!1,Z=!1,st=null,at=null,dt=null;return{setReversed:function(pt){if(Z!==pt){let kt=t.get("EXT_clip_control");pt?kt.clipControlEXT(kt.LOWER_LEFT_EXT,kt.ZERO_TO_ONE_EXT):kt.clipControlEXT(kt.LOWER_LEFT_EXT,kt.NEGATIVE_ONE_TO_ONE_EXT),Z=pt;let rt=dt;dt=null,this.setClear(rt)}},getReversed:function(){return Z},setTest:function(pt){pt?_t(i.DEPTH_TEST):Ht(i.DEPTH_TEST)},setMask:function(pt){st!==pt&&!N&&(i.depthMask(pt),st=pt)},setFunc:function(pt){if(Z&&(pt=Ff[pt]),at!==pt){switch(pt){case Za:i.depthFunc(i.NEVER);break;case Ja:i.depthFunc(i.ALWAYS);break;case $a:i.depthFunc(i.LESS);break;case Ds:i.depthFunc(i.LEQUAL);break;case Ka:i.depthFunc(i.EQUAL);break;case Qa:i.depthFunc(i.GEQUAL);break;case to:i.depthFunc(i.GREATER);break;case eo:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}at=pt}},setLocked:function(pt){N=pt},setClear:function(pt){dt!==pt&&(dt=pt,Z&&(pt=1-pt),i.clearDepth(pt))},reset:function(){N=!1,st=null,at=null,dt=null,Z=!1}}}function s(){let N=!1,Z=null,st=null,at=null,dt=null,pt=null,kt=null,rt=null,qt=null;return{setTest:function(Ct){N||(Ct?_t(i.STENCIL_TEST):Ht(i.STENCIL_TEST))},setMask:function(Ct){Z!==Ct&&!N&&(i.stencilMask(Ct),Z=Ct)},setFunc:function(Ct,mt,Yt){(st!==Ct||at!==mt||dt!==Yt)&&(i.stencilFunc(Ct,mt,Yt),st=Ct,at=mt,dt=Yt)},setOp:function(Ct,mt,Yt){(pt!==Ct||kt!==mt||rt!==Yt)&&(i.stencilOp(Ct,mt,Yt),pt=Ct,kt=mt,rt=Yt)},setLocked:function(Ct){N=Ct},setClear:function(Ct){qt!==Ct&&(i.clearStencil(Ct),qt=Ct)},reset:function(){N=!1,Z=null,st=null,at=null,dt=null,pt=null,kt=null,rt=null,qt=null}}}let r=new e,a=new n,o=new s,l={},c=new WeakMap,u={},h={},f={},d=new WeakMap,p=[],v=null,m=!1,g=null,_=null,E=null,y=null,T=null,M=null,x=null,A=new Et(0,0,0),k=0,P=!1,B=null,I=null,L=null,O=null,G=null,J=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),q=!1,et=0,j=i.getParameter(i.VERSION);j.indexOf("WebGL")!==-1?(et=parseFloat(/^WebGL (\d)/.exec(j)[1]),q=et>=1):j.indexOf("OpenGL ES")!==-1&&(et=parseFloat(/^OpenGL ES (\d)/.exec(j)[1]),q=et>=2);let nt=null,vt={},bt=i.getParameter(i.SCISSOR_BOX),Kt=i.getParameter(i.VIEWPORT),Q=new de().fromArray(bt),xt=new de().fromArray(Kt);function wt(N,Z,st,at){let dt=new Uint8Array(4),pt=i.createTexture();i.bindTexture(N,pt),i.texParameteri(N,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(N,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let kt=0;kt<st;kt++)N===i.TEXTURE_3D||N===i.TEXTURE_2D_ARRAY?i.texImage3D(Z,0,i.RGBA,1,1,at,0,i.RGBA,i.UNSIGNED_BYTE,dt):i.texImage2D(Z+kt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,dt);return pt}let Lt={};Lt[i.TEXTURE_2D]=wt(i.TEXTURE_2D,i.TEXTURE_2D,1),Lt[i.TEXTURE_CUBE_MAP]=wt(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Lt[i.TEXTURE_2D_ARRAY]=wt(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Lt[i.TEXTURE_3D]=wt(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),_t(i.DEPTH_TEST),a.setFunc(Ds),ye(!1),Rn(Lc),_t(i.CULL_FACE),Te(is);function _t(N){u[N]!==!0&&(i.enable(N),u[N]=!0)}function Ht(N){u[N]!==!1&&(i.disable(N),u[N]=!1)}function Re(N,Z){return N===i.FRAMEBUFFER?f[i.DRAW_FRAMEBUFFER]===Z&&f[i.READ_FRAMEBUFFER]===Z?!1:(i.bindFramebuffer(i.FRAMEBUFFER,Z),f[i.DRAW_FRAMEBUFFER]=Z,f[i.READ_FRAMEBUFFER]=Z,!0):f[N]===Z?!1:(i.bindFramebuffer(N,Z),f[N]=Z,!0)}function Dt(N){return N===i.FRAMEBUFFER&&(N=i.DRAW_FRAMEBUFFER),f[N]||null}function le(N,Z){let st=p,at=!1;if(N){st=d.get(Z),st===void 0&&(st=[],d.set(Z,st));let dt=N.textures;if(st.length!==dt.length||st[0]!==i.COLOR_ATTACHMENT0){for(let pt=0,kt=dt.length;pt<kt;pt++)st[pt]=i.COLOR_ATTACHMENT0+pt;st.length=dt.length,at=!0}}else st[0]!==i.BACK&&(st[0]=i.BACK,at=!0);at&&i.drawBuffers(st)}function _e(N){return v!==N?(i.useProgram(N),v=N,!0):!1}let te={[ss]:i.FUNC_ADD,[rf]:i.FUNC_SUBTRACT,[af]:i.FUNC_REVERSE_SUBTRACT};te[of]=i.MIN,te[lf]=i.MAX;let Be={[cf]:i.ZERO,[uf]:i.ONE,[hf]:i.SRC_COLOR,[Uc]:i.SRC_ALPHA,[xf]:i.SRC_ALPHA_SATURATE,[mf]:i.DST_COLOR,[df]:i.DST_ALPHA,[ff]:i.ONE_MINUS_SRC_COLOR,[Fc]:i.ONE_MINUS_SRC_ALPHA,[gf]:i.ONE_MINUS_DST_COLOR,[pf]:i.ONE_MINUS_DST_ALPHA,[_f]:i.CONSTANT_COLOR,[yf]:i.ONE_MINUS_CONSTANT_COLOR,[vf]:i.CONSTANT_ALPHA,[Mf]:i.ONE_MINUS_CONSTANT_ALPHA};function Te(N,Z,st,at,dt,pt,kt,rt,qt,Ct){if(N===is){m===!0&&(Ht(i.BLEND),m=!1);return}if(m===!1&&(_t(i.BLEND),m=!0),N!==sf){if(N!==g||Ct!==P){if((_!==ss||T!==ss)&&(i.blendEquation(i.FUNC_ADD),_=ss,T=ss),Ct)switch(N){case Bs:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Dc:i.blendFunc(i.ONE,i.ONE);break;case Nc:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case kc:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:Ut("WebGLState: Invalid blending: ",N);break}else switch(N){case Bs:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Dc:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Nc:Ut("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case kc:Ut("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Ut("WebGLState: Invalid blending: ",N);break}E=null,y=null,M=null,x=null,A.set(0,0,0),k=0,g=N,P=Ct}return}dt=dt||Z,pt=pt||st,kt=kt||at,(Z!==_||dt!==T)&&(i.blendEquationSeparate(te[Z],te[dt]),_=Z,T=dt),(st!==E||at!==y||pt!==M||kt!==x)&&(i.blendFuncSeparate(Be[st],Be[at],Be[pt],Be[kt]),E=st,y=at,M=pt,x=kt),(rt.equals(A)===!1||qt!==k)&&(i.blendColor(rt.r,rt.g,rt.b,qt),A.copy(rt),k=qt),g=N,P=!1}function xn(N,Z){N.side===an?Ht(i.CULL_FACE):_t(i.CULL_FACE);let st=N.side===Ne;Z&&(st=!st),ye(st),N.blending===Bs&&N.transparent===!1?Te(is):Te(N.blending,N.blendEquation,N.blendSrc,N.blendDst,N.blendEquationAlpha,N.blendSrcAlpha,N.blendDstAlpha,N.blendColor,N.blendAlpha,N.premultipliedAlpha),a.setFunc(N.depthFunc),a.setTest(N.depthTest),a.setMask(N.depthWrite),r.setMask(N.colorWrite);let at=N.stencilWrite;o.setTest(at),at&&(o.setMask(N.stencilWriteMask),o.setFunc(N.stencilFunc,N.stencilRef,N.stencilFuncMask),o.setOp(N.stencilFail,N.stencilZFail,N.stencilZPass)),cn(N.polygonOffset,N.polygonOffsetFactor,N.polygonOffsetUnits),N.alphaToCoverage===!0?_t(i.SAMPLE_ALPHA_TO_COVERAGE):Ht(i.SAMPLE_ALPHA_TO_COVERAGE)}function ye(N){B!==N&&(N?i.frontFace(i.CW):i.frontFace(i.CCW),B=N)}function Rn(N){N!==tf?(_t(i.CULL_FACE),N!==I&&(N===Lc?i.cullFace(i.BACK):N===ef?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Ht(i.CULL_FACE),I=N}function Ge(N){N!==L&&(q&&i.lineWidth(N),L=N)}function cn(N,Z,st){N?(_t(i.POLYGON_OFFSET_FILL),(O!==Z||G!==st)&&(O=Z,G=st,a.getReversed()&&(Z=-Z,st=-st),i.polygonOffset(Z,st))):Ht(i.POLYGON_OFFSET_FILL)}function _n(N){N?_t(i.SCISSOR_TEST):Ht(i.SCISSOR_TEST)}function yn(N){N===void 0&&(N=i.TEXTURE0+J-1),nt!==N&&(i.activeTexture(N),nt=N)}function z(N,Z,st){st===void 0&&(nt===null?st=i.TEXTURE0+J-1:st=nt);let at=vt[st];at===void 0&&(at={type:void 0,texture:void 0},vt[st]=at),(at.type!==N||at.texture!==Z)&&(nt!==st&&(i.activeTexture(st),nt=st),i.bindTexture(N,Z||Lt[N]),at.type=N,at.texture=Z)}function vn(){let N=vt[nt];N!==void 0&&N.type!==void 0&&(i.bindTexture(N.type,null),N.type=void 0,N.texture=void 0)}function ve(){try{i.compressedTexImage2D(...arguments)}catch(N){Ut("WebGLState:",N)}}function Me(){try{i.compressedTexImage3D(...arguments)}catch(N){Ut("WebGLState:",N)}}function ct(){try{i.texSubImage2D(...arguments)}catch(N){Ut("WebGLState:",N)}}function Le(){try{i.texSubImage3D(...arguments)}catch(N){Ut("WebGLState:",N)}}function Nt(){try{i.compressedTexSubImage2D(...arguments)}catch(N){Ut("WebGLState:",N)}}function Gt(){try{i.compressedTexSubImage3D(...arguments)}catch(N){Ut("WebGLState:",N)}}function C(){try{i.texStorage2D(...arguments)}catch(N){Ut("WebGLState:",N)}}function b(){try{i.texStorage3D(...arguments)}catch(N){Ut("WebGLState:",N)}}function H(){try{i.texImage2D(...arguments)}catch(N){Ut("WebGLState:",N)}}function it(){try{i.texImage3D(...arguments)}catch(N){Ut("WebGLState:",N)}}function tt(N){return h[N]!==void 0?h[N]:i.getParameter(N)}function ot(N,Z){h[N]!==Z&&(i.pixelStorei(N,Z),h[N]=Z)}function ut(N){Q.equals(N)===!1&&(i.scissor(N.x,N.y,N.z,N.w),Q.copy(N))}function $(N){xt.equals(N)===!1&&(i.viewport(N.x,N.y,N.z,N.w),xt.copy(N))}function K(N,Z){let st=c.get(Z);st===void 0&&(st=new WeakMap,c.set(Z,st));let at=st.get(N);at===void 0&&(at=i.getUniformBlockIndex(Z,N.name),i.uniformBlockBinding(Z,at,at),st.set(N,at))}function lt(N,Z,st){let dt=c.get(Z).get(N);l[dt]!==st&&(i.bindBufferBase(i.UNIFORM_BUFFER,dt,st),l[dt]=st)}function St(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),u={},h={},nt=null,vt={},f={},l={},d=new WeakMap,p=[],v=null,m=!1,g=null,_=null,E=null,y=null,T=null,M=null,x=null,A=new Et(0,0,0),k=0,P=!1,B=null,I=null,L=null,O=null,G=null,Q.set(0,0,i.canvas.width,i.canvas.height),xt.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:_t,disable:Ht,bindFramebuffer:Re,getBoundFramebuffer:Dt,drawBuffers:le,useProgram:_e,setBlending:Te,setMaterial:xn,setFlipSided:ye,setCullFace:Rn,setLineWidth:Ge,setPolygonOffset:cn,setScissorTest:_n,activeTexture:yn,bindTexture:z,unbindTexture:vn,compressedTexImage2D:ve,compressedTexImage3D:Me,texImage2D:H,texImage3D:it,pixelStorei:ot,getParameter:tt,updateUBOMapping:K,uniformBlockBinding:lt,texStorage2D:C,texStorage3D:b,texSubImage2D:ct,texSubImage3D:Le,compressedTexSubImage2D:Nt,compressedTexSubImage3D:Gt,scissor:ut,viewport:$,reset:St}}function Ny(i,t,e,n,s,r,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator=="undefined"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Wt,u=new WeakMap,h=new Set,f,d=new WeakMap,p=new Set,v=new FinalizationRegistry(C=>p.delete(C)),m=!1;try{m=typeof OffscreenCanvas!="undefined"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(C,b){return m?new OffscreenCanvas(C,b):dr("canvas")}function _(C,b,H){let it=1,tt=Gt(C);if((tt.width>H||tt.height>H)&&(it=H/Math.max(tt.width,tt.height)),it<1)if(typeof HTMLImageElement!="undefined"&&C instanceof HTMLImageElement||typeof HTMLCanvasElement!="undefined"&&C instanceof HTMLCanvasElement||typeof ImageBitmap!="undefined"&&C instanceof ImageBitmap||typeof VideoFrame!="undefined"&&C instanceof VideoFrame){let ot=Math.floor(it*tt.width),ut=Math.floor(it*tt.height);f===void 0&&(f=g(ot,ut));let $=b?g(ot,ut):f;return $.width=ot,$.height=ut,$.getContext("2d").drawImage(C,0,0,ot,ut),Ot("WebGLRenderer: Texture has been resized from ("+tt.width+"x"+tt.height+") to ("+ot+"x"+ut+")."),$}else return"data"in C&&Ot("WebGLRenderer: Image in DataTexture is too big ("+tt.width+"x"+tt.height+")."),C;return C}function E(C){return C.type===pn&&(t.has("OES_texture_float_linear")===!1||t.has("EXT_color_buffer_float")===!1)?!1:C.generateMipmaps}function y(C){i.generateMipmap(C)}function T(C){return C.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:C.isWebGL3DRenderTarget?i.TEXTURE_3D:C.isWebGLArrayRenderTarget||C.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function M(C,b,H,it,tt,ot=!1){if(C!==null){if(i[C]!==void 0)return i[C];Ot("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+C+"'")}let ut;it&&(ut=t.get("EXT_texture_norm16"),ut||Ot("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let $=b;if(b===i.RED&&(H===i.FLOAT&&($=i.R32F),H===i.HALF_FLOAT&&($=i.R16F),H===i.UNSIGNED_BYTE&&($=i.R8),H===i.UNSIGNED_SHORT&&ut&&($=ut.R16_EXT),H===i.SHORT&&ut&&($=ut.R16_SNORM_EXT)),b===i.RED_INTEGER&&(H===i.UNSIGNED_BYTE&&($=i.R8UI),H===i.UNSIGNED_SHORT&&($=i.R16UI),H===i.UNSIGNED_INT&&($=i.R32UI),H===i.BYTE&&($=i.R8I),H===i.SHORT&&($=i.R16I),H===i.INT&&($=i.R32I)),b===i.RG&&(H===i.FLOAT&&($=i.RG32F),H===i.HALF_FLOAT&&($=i.RG16F),H===i.UNSIGNED_BYTE&&($=i.RG8),H===i.UNSIGNED_SHORT&&ut&&($=ut.RG16_EXT),H===i.SHORT&&ut&&($=ut.RG16_SNORM_EXT)),b===i.RG_INTEGER&&(H===i.UNSIGNED_BYTE&&($=i.RG8UI),H===i.UNSIGNED_SHORT&&($=i.RG16UI),H===i.UNSIGNED_INT&&($=i.RG32UI),H===i.BYTE&&($=i.RG8I),H===i.SHORT&&($=i.RG16I),H===i.INT&&($=i.RG32I)),b===i.RGB_INTEGER&&(H===i.UNSIGNED_BYTE&&($=i.RGB8UI),H===i.UNSIGNED_SHORT&&($=i.RGB16UI),H===i.UNSIGNED_INT&&($=i.RGB32UI),H===i.BYTE&&($=i.RGB8I),H===i.SHORT&&($=i.RGB16I),H===i.INT&&($=i.RGB32I)),b===i.RGBA_INTEGER&&(H===i.UNSIGNED_BYTE&&($=i.RGBA8UI),H===i.UNSIGNED_SHORT&&($=i.RGBA16UI),H===i.UNSIGNED_INT&&($=i.RGBA32UI),H===i.BYTE&&($=i.RGBA8I),H===i.SHORT&&($=i.RGBA16I),H===i.INT&&($=i.RGBA32I)),b===i.RGB&&(H===i.UNSIGNED_SHORT&&ut&&($=ut.RGB16_EXT),H===i.SHORT&&ut&&($=ut.RGB16_SNORM_EXT),H===i.UNSIGNED_INT_5_9_9_9_REV&&($=i.RGB9_E5),H===i.UNSIGNED_INT_10F_11F_11F_REV&&($=i.R11F_G11F_B10F)),b===i.RGBA){let K=ot?fr:ne.getTransfer(tt);H===i.FLOAT&&($=i.RGBA32F),H===i.HALF_FLOAT&&($=i.RGBA16F),H===i.UNSIGNED_BYTE&&($=K===ae?i.SRGB8_ALPHA8:i.RGBA8),H===i.UNSIGNED_SHORT&&ut&&($=ut.RGBA16_EXT),H===i.SHORT&&ut&&($=ut.RGBA16_SNORM_EXT),H===i.UNSIGNED_SHORT_4_4_4_4&&($=i.RGBA4),H===i.UNSIGNED_SHORT_5_5_5_1&&($=i.RGB5_A1)}return($===i.R16F||$===i.R32F||$===i.RG16F||$===i.RG32F||$===i.RGBA16F||$===i.RGBA32F)&&t.get("EXT_color_buffer_float"),$}function x(C,b){let H;return C?b===null||b===Gn||b===as?H=i.DEPTH24_STENCIL8:b===pn?H=i.DEPTH32F_STENCIL8:b===Gs&&(H=i.DEPTH24_STENCIL8,Ot("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):b===null||b===Gn||b===as?H=i.DEPTH_COMPONENT24:b===pn?H=i.DEPTH_COMPONENT32F:b===Gs&&(H=i.DEPTH_COMPONENT16),H}function A(C,b){return E(C)===!0||C.isFramebufferTexture&&C.minFilter!==Ae&&C.minFilter!==Qe?Math.log2(Math.max(b.width,b.height))+1:C.mipmaps.length>0?C.mipmaps.length:C.isCompressedTexture&&Array.isArray(C.image)?b.mipmaps.length:1}function k(C){let b=new WeakRef(C);n.get(C).__ref=b,p.add(b),v.register(C,b,b)}function P(C){let b=n.get(C).__ref;b!==void 0&&(p.delete(b),v.unregister(b))}function B(C){L(C.target)}function I(C){O(C.target)}function L(C){C.removeEventListener("dispose",B),P(C),J(C),C.isVideoTexture&&u.delete(C),C.isHTMLTexture&&h.delete(C)}function O(C){C.removeEventListener("dispose",I),P(C),et(C)}function G(){for(let C of p){let b=C.deref();b!==void 0&&(b.isRenderTarget===!0?O(b):L(b))}p.clear(),h.clear()}function J(C){let b=n.get(C);if(b.__webglInit===void 0)return;let H=C.source,it=d.get(H);if(it){let tt=it[b.__cacheKey];tt.usedTimes--,tt.usedTimes===0&&q(C),Object.keys(it).length===0&&d.delete(H)}n.remove(C)}function q(C){let b=n.get(C);i.deleteTexture(b.__webglTexture);let H=C.source,it=d.get(H);delete it[b.__cacheKey],a.memory.textures--}function et(C){let b=n.get(C);b.__depthDisposeCallback&&b.__depthDisposeCallback();let H=C.depthTexture;if(H&&H.renderTarget===C&&L(H),C.isWebGLCubeRenderTarget)for(let tt=0;tt<6;tt++){if(Array.isArray(b.__webglFramebuffer[tt]))for(let ot=0;ot<b.__webglFramebuffer[tt].length;ot++)i.deleteFramebuffer(b.__webglFramebuffer[tt][ot]);else i.deleteFramebuffer(b.__webglFramebuffer[tt]);b.__webglDepthbuffer&&i.deleteRenderbuffer(b.__webglDepthbuffer[tt])}else{if(Array.isArray(b.__webglFramebuffer))for(let tt=0;tt<b.__webglFramebuffer.length;tt++)i.deleteFramebuffer(b.__webglFramebuffer[tt]);else i.deleteFramebuffer(b.__webglFramebuffer);if(b.__webglDepthbuffer&&i.deleteRenderbuffer(b.__webglDepthbuffer),b.__webglMultisampledFramebuffer&&i.deleteFramebuffer(b.__webglMultisampledFramebuffer),b.__webglColorRenderbuffer)for(let tt=0;tt<b.__webglColorRenderbuffer.length;tt++)b.__webglColorRenderbuffer[tt]&&i.deleteRenderbuffer(b.__webglColorRenderbuffer[tt]);b.__webglDepthRenderbuffer&&i.deleteRenderbuffer(b.__webglDepthRenderbuffer)}let it=C.textures;for(let tt=0,ot=it.length;tt<ot;tt++){let ut=n.get(it[tt]);ut.__webglTexture&&(i.deleteTexture(ut.__webglTexture),a.memory.textures--),n.remove(it[tt])}n.remove(C)}let j=0;function nt(){j=0}function vt(){return j}function bt(C){j=C}function Kt(){let C=j;return C>=s.maxTextures&&Ot("WebGLTextures: Trying to use "+(C+1)+" texture units while this GPU supports only "+s.maxTextures),j+=1,C}function Q(C){let b=[];return b.push(C.wrapS),b.push(C.wrapT),b.push(C.wrapR||0),b.push(C.magFilter),b.push(C.minFilter),b.push(C.anisotropy),b.push(C.internalFormat),b.push(C.format),b.push(C.type),b.push(C.generateMipmaps),b.push(C.mipmapsAutoUpdate),b.push(C.premultiplyAlpha),b.push(C.flipY),b.push(C.unpackAlignment),b.push(C.colorSpace),b.join()}function xt(C,b){let H=n.get(C);if(C.isVideoTexture&&Le(C),C.isRenderTargetTexture===!1&&C.isExternalTexture!==!0&&C.version>0&&H.__version!==C.version){let it=C.image;if(it===null)Ot("WebGLRenderer: Texture marked for update but no image data found.");else if(it.complete===!1)Ot("WebGLRenderer: Texture marked for update but image is incomplete");else{Te(H,C,b);return}}else C.isExternalTexture&&(H.__webglTexture=C.sourceTexture?C.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,H.__webglTexture,i.TEXTURE0+b)}function wt(C,b){let H=n.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&H.__version!==C.version){Te(H,C,b);return}else C.isExternalTexture&&(H.__webglTexture=C.sourceTexture?C.sourceTexture:null);e.bindTexture(i.TEXTURE_2D_ARRAY,H.__webglTexture,i.TEXTURE0+b)}function Lt(C,b){let H=n.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&H.__version!==C.version){Te(H,C,b);return}e.bindTexture(i.TEXTURE_3D,H.__webglTexture,i.TEXTURE0+b)}function _t(C,b){let H=n.get(C);if(C.version>0&&H.__version!==C.version){xn(H,C,b);return}e.bindTexture(i.TEXTURE_CUBE_MAP,H.__webglTexture,i.TEXTURE0+b)}let Ht={[no]:i.REPEAT,[Zn]:i.CLAMP_TO_EDGE,[io]:i.MIRRORED_REPEAT},Re={[Ae]:i.NEAREST,[Co]:i.NEAREST_MIPMAP_NEAREST,[qc]:i.NEAREST_MIPMAP_LINEAR,[Qe]:i.LINEAR,[wf]:i.LINEAR_MIPMAP_NEAREST,[rs]:i.LINEAR_MIPMAP_LINEAR},Dt={[Rf]:i.NEVER,[eu]:i.ALWAYS,[Cf]:i.LESS,[Qc]:i.LEQUAL,[If]:i.EQUAL,[tu]:i.GEQUAL,[Pf]:i.GREATER,[Lf]:i.NOTEQUAL};function le(C,b){let H=b.magFilter,it=b.minFilter;if(b.type===pn&&b.format!==$n&&b.format!==ni&&t.has("OES_texture_float_linear")===!1&&((H!==Ae||it!==Ae&&it!==Co)&&Jn("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),H=Ae,it=it!==Ae&&it!==Qe&&b.mipmaps.length>0?Co:Ae),i.texParameteri(C,i.TEXTURE_WRAP_S,Ht[b.wrapS]),i.texParameteri(C,i.TEXTURE_WRAP_T,Ht[b.wrapT]),(C===i.TEXTURE_3D||C===i.TEXTURE_2D_ARRAY)&&i.texParameteri(C,i.TEXTURE_WRAP_R,Ht[b.wrapR]),i.texParameteri(C,i.TEXTURE_MAG_FILTER,Re[H]),i.texParameteri(C,i.TEXTURE_MIN_FILTER,Re[it]),b.compareFunction&&(i.texParameteri(C,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(C,i.TEXTURE_COMPARE_FUNC,Dt[b.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(b.magFilter===Ae||b.minFilter!==qc&&b.minFilter!==rs||b.type===pn&&t.has("OES_texture_float_linear")===!1)return;if(b.anisotropy>1||n.get(b).__currentAnisotropy){let tt=t.get("EXT_texture_filter_anisotropic");i.texParameterf(C,tt.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(b.anisotropy,s.getMaxAnisotropy())),n.get(b).__currentAnisotropy=b.anisotropy}}}function _e(C,b){let H=!1;C.__webglInit===void 0&&(C.__webglInit=!0,b.addEventListener("dispose",B),k(b));let it=b.source,tt=d.get(it);tt===void 0&&(tt={},d.set(it,tt));let ot=Q(b);if(ot!==C.__cacheKey){tt[ot]===void 0&&(tt[ot]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,H=!0),tt[ot].usedTimes++;let ut=tt[C.__cacheKey];ut!==void 0&&(tt[C.__cacheKey].usedTimes--,ut.usedTimes===0&&q(b)),C.__cacheKey=ot,C.__webglTexture=tt[ot].texture}return H}function te(C,b,H){return Math.floor(Math.floor(C/H)/b)}function Be(C,b,H,it){let ot=C.updateRanges;if(ot.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,b.width,b.height,H,it,b.data);else{ot.sort((St,N)=>St.start-N.start);let ut=0;for(let St=1;St<ot.length;St++){let N=ot[ut],Z=ot[St],st=N.start+N.count,at=te(Z.start,b.width,4),dt=te(N.start,b.width,4);Z.start<=st+1&&at===dt&&te(Z.start+Z.count-1,b.width,4)===at?N.count=Math.max(N.count,Z.start+Z.count-N.start):(++ut,ot[ut]=Z)}ot.length=ut+1;let $=e.getParameter(i.UNPACK_ROW_LENGTH),K=e.getParameter(i.UNPACK_SKIP_PIXELS),lt=e.getParameter(i.UNPACK_SKIP_ROWS);e.pixelStorei(i.UNPACK_ROW_LENGTH,b.width);for(let St=0,N=ot.length;St<N;St++){let Z=ot[St],st=Math.floor(Z.start/4),at=Math.ceil(Z.count/4),dt=st%b.width,pt=Math.floor(st/b.width),kt=at,rt=1;e.pixelStorei(i.UNPACK_SKIP_PIXELS,dt),e.pixelStorei(i.UNPACK_SKIP_ROWS,pt),e.texSubImage2D(i.TEXTURE_2D,0,dt,pt,kt,rt,H,it,b.data)}C.clearUpdateRanges(),e.pixelStorei(i.UNPACK_ROW_LENGTH,$),e.pixelStorei(i.UNPACK_SKIP_PIXELS,K),e.pixelStorei(i.UNPACK_SKIP_ROWS,lt)}}function Te(C,b,H){let it=i.TEXTURE_2D;(b.isDataArrayTexture||b.isCompressedArrayTexture)&&(it=i.TEXTURE_2D_ARRAY),b.isData3DTexture&&(it=i.TEXTURE_3D);let tt=_e(C,b),ot=b.source;e.bindTexture(it,C.__webglTexture,i.TEXTURE0+H);let ut=n.get(ot);if(ot.version!==ut.__version||tt===!0){if(e.activeTexture(i.TEXTURE0+H),(typeof ImageBitmap!="undefined"&&b.image instanceof ImageBitmap)===!1){let rt=ne.getPrimaries(ne.workingColorSpace),qt=b.colorSpace===bi?null:ne.getPrimaries(b.colorSpace),Ct=b.colorSpace===bi||rt===qt?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,b.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ct)}e.pixelStorei(i.UNPACK_ALIGNMENT,b.unpackAlignment);let K=_(b.image,!1,s.maxTextureSize);K=Nt(b,K);let lt=r.convert(b.format,b.colorSpace),St=r.convert(b.type),N=M(b.internalFormat,lt,St,b.normalized,b.colorSpace,b.isVideoTexture);le(it,b);let Z,st=b.mipmaps,at=b.isVideoTexture!==!0,dt=ut.__version===void 0||tt===!0,pt=ot.dataReady,kt=A(b,K);if(b.isDepthTexture)N=x(b.format===ni,b.type),dt&&(at?e.texStorage2D(i.TEXTURE_2D,1,N,K.width,K.height):e.texImage2D(i.TEXTURE_2D,0,N,K.width,K.height,0,lt,St,null));else if(b.isDataTexture)if(st.length>0){at&&dt&&e.texStorage2D(i.TEXTURE_2D,kt,N,st[0].width,st[0].height);for(let rt=0,qt=st.length;rt<qt;rt++)Z=st[rt],at?pt&&e.texSubImage2D(i.TEXTURE_2D,rt,0,0,Z.width,Z.height,lt,St,Z.data):e.texImage2D(i.TEXTURE_2D,rt,N,Z.width,Z.height,0,lt,St,Z.data);b.generateMipmaps=!1}else at?(dt&&e.texStorage2D(i.TEXTURE_2D,kt,N,K.width,K.height),pt&&Be(b,K,lt,St)):e.texImage2D(i.TEXTURE_2D,0,N,K.width,K.height,0,lt,St,K.data);else if(b.isCompressedTexture)if(b.isCompressedArrayTexture){at&&dt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,kt,N,st[0].width,st[0].height,K.depth);for(let rt=0,qt=st.length;rt<qt;rt++)if(Z=st[rt],b.format!==Hn)if(lt!==null)if(at){if(pt)if(b.layerUpdates.size>0){let Ct=lu(Z.width,Z.height,b.format,b.type);for(let mt of b.layerUpdates){let Yt=Z.data.subarray(mt*Ct/Z.data.BYTES_PER_ELEMENT,(mt+1)*Ct/Z.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,rt,0,0,mt,Z.width,Z.height,1,lt,Yt)}}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,rt,0,0,0,Z.width,Z.height,K.depth,lt,Z.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,rt,N,Z.width,Z.height,K.depth,0,Z.data,0,0);else Ot("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else at?pt&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,rt,0,0,0,Z.width,Z.height,K.depth,lt,St,Z.data):e.texImage3D(i.TEXTURE_2D_ARRAY,rt,N,Z.width,Z.height,K.depth,0,lt,St,Z.data);b.layerUpdates.size>0&&b.clearLayerUpdates()}else{at&&dt&&e.texStorage2D(i.TEXTURE_2D,kt,N,st[0].width,st[0].height);for(let rt=0,qt=st.length;rt<qt;rt++)Z=st[rt],b.format!==Hn?lt!==null?at?pt&&e.compressedTexSubImage2D(i.TEXTURE_2D,rt,0,0,Z.width,Z.height,lt,Z.data):e.compressedTexImage2D(i.TEXTURE_2D,rt,N,Z.width,Z.height,0,Z.data):Ot("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):at?pt&&e.texSubImage2D(i.TEXTURE_2D,rt,0,0,Z.width,Z.height,lt,St,Z.data):e.texImage2D(i.TEXTURE_2D,rt,N,Z.width,Z.height,0,lt,St,Z.data)}else if(b.isDataArrayTexture)if(at){if(dt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,kt,N,K.width,K.height,K.depth),pt)if(b.layerUpdates.size>0){let rt=lu(K.width,K.height,b.format,b.type);for(let qt of b.layerUpdates){let Ct=K.data.subarray(qt*rt/K.data.BYTES_PER_ELEMENT,(qt+1)*rt/K.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,qt,K.width,K.height,1,lt,St,Ct)}b.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,K.width,K.height,K.depth,lt,St,K.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,N,K.width,K.height,K.depth,0,lt,St,K.data);else if(b.isData3DTexture)at?(dt&&e.texStorage3D(i.TEXTURE_3D,kt,N,K.width,K.height,K.depth),pt&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,K.width,K.height,K.depth,lt,St,K.data)):e.texImage3D(i.TEXTURE_3D,0,N,K.width,K.height,K.depth,0,lt,St,K.data);else if(b.isFramebufferTexture){if(dt)if(at)e.texStorage2D(i.TEXTURE_2D,kt,N,K.width,K.height);else{let rt=K.width,qt=K.height;for(let Ct=0;Ct<kt;Ct++)e.texImage2D(i.TEXTURE_2D,Ct,N,rt,qt,0,lt,St,null),rt>>=1,qt>>=1}}else if(b.isHTMLTexture){if(typeof i.texElementSubImage2D=="function"){let rt=i.canvas;if(rt.getAttribute("content")!=="drawable"&&rt.setAttribute("content","drawable"),K.hasAttribute("drawable")||K.setAttribute("drawable",""),K.parentNode!==rt){rt.appendChild(K),h.add(b),rt.onpaint=Yt=>{let Ce=Yt.changedElements;for(let Cn of h)Ce.includes(Cn.image)&&(Cn.needsUpdate=!0)},rt.requestPaint();return}let qt;try{qt=rt.getElementImageDefaultSize(K)}catch(Yt){if(Yt.name!=="InvalidStateError")throw Yt;rt.requestPaint();return}let Ct=Math.ceil(qt.width),mt=Math.ceil(qt.height);if(Ct===0||mt===0)return;(dt||C.__width!==Ct||C.__height!==mt)&&(e.texImage2D(i.TEXTURE_2D,0,i.RGBA8,Ct,mt,0,i.RGBA,i.UNSIGNED_BYTE,null),C.__width=Ct,C.__height=mt),i.texElementSubImage2D(i.TEXTURE_2D,0,0,0,K,{width:Ct,height:mt}),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(st.length>0){if(at&&dt){let rt=Gt(st[0]);e.texStorage2D(i.TEXTURE_2D,kt,N,rt.width,rt.height)}for(let rt=0,qt=st.length;rt<qt;rt++)Z=st[rt],at?pt&&e.texSubImage2D(i.TEXTURE_2D,rt,0,0,lt,St,Z):e.texImage2D(i.TEXTURE_2D,rt,N,lt,St,Z);b.generateMipmaps=!1}else if(at){if(dt){let rt=Gt(K);e.texStorage2D(i.TEXTURE_2D,kt,N,rt.width,rt.height)}pt&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,lt,St,K)}else e.texImage2D(i.TEXTURE_2D,0,N,lt,St,K);E(b)&&b.mipmapsAutoUpdate===!0&&y(it),ut.__version=ot.version,b.onUpdate&&b.onUpdate(b)}C.__version=b.version}function xn(C,b,H){if(b.image.length!==6)return;let it=_e(C,b),tt=b.source;e.bindTexture(i.TEXTURE_CUBE_MAP,C.__webglTexture,i.TEXTURE0+H);let ot=n.get(tt);if(tt.version!==ot.__version||it===!0){e.activeTexture(i.TEXTURE0+H);let ut=ne.getPrimaries(ne.workingColorSpace),$=b.colorSpace===bi?null:ne.getPrimaries(b.colorSpace),K=b.colorSpace===bi||ut===$?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,b.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),e.pixelStorei(i.UNPACK_ALIGNMENT,b.unpackAlignment),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,K);let lt=b.isCompressedTexture||b.image[0].isCompressedTexture,St=b.image[0]&&b.image[0].isDataTexture,N=[];for(let mt=0;mt<6;mt++)!lt&&!St?N[mt]=_(b.image[mt],!0,s.maxCubemapSize):N[mt]=St?b.image[mt].image:b.image[mt],N[mt]=Nt(b,N[mt]);let Z=N[0],st=r.convert(b.format,b.colorSpace),at=r.convert(b.type),dt=M(b.internalFormat,st,at,b.normalized,b.colorSpace),pt=b.isVideoTexture!==!0,kt=ot.__version===void 0||it===!0,rt=tt.dataReady,qt=A(b,Z);le(i.TEXTURE_CUBE_MAP,b);let Ct;if(b.isDepthTexture){if(dt=x(b.format===ni,b.type),kt)if(pt)e.texStorage2D(i.TEXTURE_CUBE_MAP,1,dt,Z.width,Z.height);else for(let mt=0;mt<6;mt++)e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+mt,0,dt,Z.width,Z.height,0,st,at,null)}else if(lt){pt&&kt&&e.texStorage2D(i.TEXTURE_CUBE_MAP,qt,dt,Z.width,Z.height);for(let mt=0;mt<6;mt++){Ct=N[mt].mipmaps;for(let Yt=0;Yt<Ct.length;Yt++){let Ce=Ct[Yt];b.format!==Hn?st!==null?pt?rt&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+mt,Yt,0,0,Ce.width,Ce.height,st,Ce.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+mt,Yt,dt,Ce.width,Ce.height,0,Ce.data):Ot("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):pt?rt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+mt,Yt,0,0,Ce.width,Ce.height,st,at,Ce.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+mt,Yt,dt,Ce.width,Ce.height,0,st,at,Ce.data)}}}else{if(Ct=b.mipmaps,pt&&kt){Ct.length>0&&qt++;let mt=Gt(N[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,qt,dt,mt.width,mt.height)}for(let mt=0;mt<6;mt++)if(St){pt?rt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+mt,0,0,0,N[mt].width,N[mt].height,st,at,N[mt].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+mt,0,dt,N[mt].width,N[mt].height,0,st,at,N[mt].data);for(let Yt=0;Yt<Ct.length;Yt++){let Cn=Ct[Yt].image[mt].image;pt?rt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+mt,Yt+1,0,0,Cn.width,Cn.height,st,at,Cn.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+mt,Yt+1,dt,Cn.width,Cn.height,0,st,at,Cn.data)}}else{pt?rt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+mt,0,0,0,st,at,N[mt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+mt,0,dt,st,at,N[mt]);for(let Yt=0;Yt<Ct.length;Yt++){let Ce=Ct[Yt];pt?rt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+mt,Yt+1,0,0,st,at,Ce.image[mt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+mt,Yt+1,dt,st,at,Ce.image[mt])}}}E(b)&&b.mipmapsAutoUpdate===!0&&y(i.TEXTURE_CUBE_MAP),ot.__version=tt.version,b.onUpdate&&b.onUpdate(b)}C.__version=b.version}function ye(C,b,H,it,tt,ot){let ut=r.convert(H.format,H.colorSpace),$=r.convert(H.type),K=M(H.internalFormat,ut,$,H.normalized,H.colorSpace),lt=n.get(b),St=n.get(H);if(St.__renderTarget=b,!lt.__hasExternalTextures){let N=Math.max(1,b.width>>ot),Z=Math.max(1,b.height>>ot);tt===i.TEXTURE_3D||tt===i.TEXTURE_2D_ARRAY?e.texImage3D(tt,ot,K,N,Z,b.depth,0,ut,$,null):e.texImage2D(tt,ot,K,N,Z,0,ut,$,null)}e.bindFramebuffer(i.FRAMEBUFFER,C),ct(b)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,it,tt,St.__webglTexture,0,Me(b)):(tt===i.TEXTURE_2D||tt>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&tt<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,it,tt,St.__webglTexture,ot),e.bindFramebuffer(i.FRAMEBUFFER,null)}function Rn(C,b,H){if(i.bindRenderbuffer(i.RENDERBUFFER,C),b.depthBuffer){let it=b.depthTexture,tt=it&&it.isDepthTexture?it.type:null,ot=x(b.stencilBuffer,tt),ut=b.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;ct(b)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Me(b),ot,b.width,b.height):H?i.renderbufferStorageMultisample(i.RENDERBUFFER,Me(b),ot,b.width,b.height):i.renderbufferStorage(i.RENDERBUFFER,ot,b.width,b.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,ut,i.RENDERBUFFER,C)}else{let it=b.textures;for(let tt=0;tt<it.length;tt++){let ot=it[tt],ut=r.convert(ot.format,ot.colorSpace),$=r.convert(ot.type),K=M(ot.internalFormat,ut,$,ot.normalized,ot.colorSpace);ct(b)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Me(b),K,b.width,b.height):H?i.renderbufferStorageMultisample(i.RENDERBUFFER,Me(b),K,b.width,b.height):i.renderbufferStorage(i.RENDERBUFFER,K,b.width,b.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Ge(C,b,H){let it=b.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(i.FRAMEBUFFER,C),!(b.depthTexture&&b.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let tt=n.get(b.depthTexture);tt.__renderTarget=b;let ot=it?b.depthTexture.image[0]:b.depthTexture.image;(!tt.__webglTexture||ot.width!==b.width||ot.height!==b.height)&&(ot.width=b.width,ot.height=b.height,b.depthTexture.needsUpdate=!0),it?_t(b.depthTexture,0):xt(b.depthTexture,0);let ut=tt.__webglTexture,$=Me(b),K=it?i.TEXTURE_CUBE_MAP_POSITIVE_X+H:i.TEXTURE_2D,lt=b.depthTexture.format===ni?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(b.depthTexture.format===$n)ct(b)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,lt,K,ut,0,$):i.framebufferTexture2D(i.FRAMEBUFFER,lt,K,ut,0);else if(b.depthTexture.format===ni)ct(b)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,lt,K,ut,0,$):i.framebufferTexture2D(i.FRAMEBUFFER,lt,K,ut,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function cn(C){let b=n.get(C),H=C.isWebGLCubeRenderTarget===!0;if(b.__boundDepthTexture!==C.depthTexture){let it=C.depthTexture;if(b.__depthDisposeCallback&&b.__depthDisposeCallback(),it){let tt=()=>{delete b.__boundDepthTexture,delete b.__depthDisposeCallback,it.removeEventListener("dispose",tt)};it.addEventListener("dispose",tt),b.__depthDisposeCallback=tt}b.__boundDepthTexture=it}if(C.depthTexture&&!b.__autoAllocateDepthBuffer)if(H)for(let it=0;it<6;it++)Ge(b.__webglFramebuffer[it],C,it);else C.texture.mipmaps.length>0?Ge(b.__webglFramebuffer[0],C,0):Ge(b.__webglFramebuffer,C,0);else if(H){b.__webglDepthbuffer=[];for(let it=0;it<6;it++)if(e.bindFramebuffer(i.FRAMEBUFFER,b.__webglFramebuffer[it]),b.__webglDepthbuffer[it]===void 0)b.__webglDepthbuffer[it]=i.createRenderbuffer(),Rn(b.__webglDepthbuffer[it],C,!1);else{let tt=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ot=b.__webglDepthbuffer[it];i.bindRenderbuffer(i.RENDERBUFFER,ot),i.framebufferRenderbuffer(i.FRAMEBUFFER,tt,i.RENDERBUFFER,ot)}}else if(C.texture.mipmaps.length>0?e.bindFramebuffer(i.FRAMEBUFFER,b.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,b.__webglFramebuffer),b.__webglDepthbuffer===void 0)b.__webglDepthbuffer=i.createRenderbuffer(),Rn(b.__webglDepthbuffer,C,!1);else{let tt=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ot=b.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,ot),i.framebufferRenderbuffer(i.FRAMEBUFFER,tt,i.RENDERBUFFER,ot)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function _n(C,b,H){let it=n.get(C);b!==void 0&&ye(it.__webglFramebuffer,C,C.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),H!==void 0&&cn(C)}function yn(C){let b=C.texture,H=n.get(C),it=n.get(b);C.addEventListener("dispose",I),k(C);let tt=C.textures,ot=C.isWebGLCubeRenderTarget===!0,ut=tt.length>1;if(ut||(it.__webglTexture===void 0&&(it.__webglTexture=i.createTexture()),it.__version=b.version,a.memory.textures++),ot){H.__webglFramebuffer=[];for(let $=0;$<6;$++)if(b.mipmaps.length>0){H.__webglFramebuffer[$]=[];for(let K=0;K<b.mipmaps.length;K++)H.__webglFramebuffer[$][K]=i.createFramebuffer()}else H.__webglFramebuffer[$]=i.createFramebuffer()}else{if(b.mipmaps.length>0){H.__webglFramebuffer=[];for(let $=0;$<b.mipmaps.length;$++)H.__webglFramebuffer[$]=i.createFramebuffer()}else H.__webglFramebuffer=i.createFramebuffer();if(ut)for(let $=0,K=tt.length;$<K;$++){let lt=n.get(tt[$]);lt.__webglTexture===void 0&&(lt.__webglTexture=i.createTexture(),a.memory.textures++)}if(C.samples>0&&ct(C)===!1){H.__webglMultisampledFramebuffer=i.createFramebuffer(),H.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,H.__webglMultisampledFramebuffer);for(let $=0;$<tt.length;$++){let K=tt[$];H.__webglColorRenderbuffer[$]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,H.__webglColorRenderbuffer[$]);let lt=r.convert(K.format,K.colorSpace),St=r.convert(K.type),N=M(K.internalFormat,lt,St,K.normalized,K.colorSpace,C.isXRRenderTarget===!0),Z=Me(C);i.renderbufferStorageMultisample(i.RENDERBUFFER,Z,N,C.width,C.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+$,i.RENDERBUFFER,H.__webglColorRenderbuffer[$])}i.bindRenderbuffer(i.RENDERBUFFER,null),C.depthBuffer&&(H.__webglDepthRenderbuffer=i.createRenderbuffer(),Rn(H.__webglDepthRenderbuffer,C,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(ot){e.bindTexture(i.TEXTURE_CUBE_MAP,it.__webglTexture),le(i.TEXTURE_CUBE_MAP,b);for(let $=0;$<6;$++)if(b.mipmaps.length>0)for(let K=0;K<b.mipmaps.length;K++)ye(H.__webglFramebuffer[$][K],C,b,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+$,K);else ye(H.__webglFramebuffer[$],C,b,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+$,0);E(b)?y(i.TEXTURE_CUBE_MAP):b.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,b.mipmaps.length-1),e.unbindTexture()}else if(ut){for(let $=0,K=tt.length;$<K;$++){let lt=tt[$],St=n.get(lt),N=i.TEXTURE_2D;(C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(N=C.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(N,St.__webglTexture),le(N,lt),ye(H.__webglFramebuffer,C,lt,i.COLOR_ATTACHMENT0+$,N,0),E(lt)&&y(N)}e.unbindTexture()}else{let $=i.TEXTURE_2D;if((C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&($=C.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture($,it.__webglTexture),le($,b),b.mipmaps.length>0)for(let K=0;K<b.mipmaps.length;K++)ye(H.__webglFramebuffer[K],C,b,i.COLOR_ATTACHMENT0,$,K);else ye(H.__webglFramebuffer,C,b,i.COLOR_ATTACHMENT0,$,0);E(b)?y($):b.mipmaps.length>0&&i.texParameteri($,i.TEXTURE_MAX_LEVEL,b.mipmaps.length-1),e.unbindTexture()}C.depthBuffer&&cn(C)}function z(C){let b=C.textures;for(let H=0,it=b.length;H<it;H++){let tt=b[H];if(E(tt)&&tt.mipmapsAutoUpdate===!0){let ot=T(C),ut=n.get(tt).__webglTexture;e.bindTexture(ot,ut),y(ot),e.unbindTexture()}}}let vn=[];function ve(C){if(C.samples>0){if(ct(C)===!1){let b=C.textures,H=C.width,it=C.height,tt=i.COLOR_BUFFER_BIT,ot=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ut=n.get(C),$=b.length>1;if($)for(let lt=0;lt<b.length;lt++)e.bindFramebuffer(i.FRAMEBUFFER,ut.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+lt,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,ut.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+lt,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,ut.__webglMultisampledFramebuffer),C.texture.mipmaps.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,ut.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,ut.__webglFramebuffer);for(let lt=0;lt<b.length;lt++){if(C.resolveDepthBuffer&&(C.depthBuffer&&(tt|=i.DEPTH_BUFFER_BIT),C.stencilBuffer&&C.resolveStencilBuffer&&(tt|=i.STENCIL_BUFFER_BIT)),$){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,ut.__webglColorRenderbuffer[lt]);let St=n.get(b[lt]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,St,0)}i.blitFramebuffer(0,0,H,it,0,0,H,it,tt,i.NEAREST),l===!0&&(vn.length=0,vn.push(i.COLOR_ATTACHMENT0+lt),C.depthBuffer&&C.storeMultisampledDepthBuffer===!1&&vn.push(ot),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,vn))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),$)for(let lt=0;lt<b.length;lt++){e.bindFramebuffer(i.FRAMEBUFFER,ut.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+lt,i.RENDERBUFFER,ut.__webglColorRenderbuffer[lt]);let St=n.get(b[lt]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,ut.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+lt,i.TEXTURE_2D,St,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,ut.__webglMultisampledFramebuffer)}else if(C.depthBuffer&&C.storeMultisampledDepthBuffer===!1&&l){let b=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[b])}}}function Me(C){return Math.min(s.maxSamples,C.samples)}function ct(C){let b=n.get(C);return C.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&b.__useRenderToTexture!==!1}function Le(C){let b=a.render.frame;u.get(C)!==b&&(u.set(C,b),C.update())}function Nt(C,b){let H=C.colorSpace,it=C.format,tt=C.type;return C.isCompressedTexture===!0||C.isVideoTexture===!0||H!==hr&&H!==bi&&(ne.getTransfer(H)===ae?(it!==Hn||tt!==on)&&Ot("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Ut("WebGLTextures: Unsupported texture color space:",H)),b}function Gt(C){return typeof HTMLImageElement!="undefined"&&C instanceof HTMLImageElement?(c.width=C.naturalWidth||C.width,c.height=C.naturalHeight||C.height):typeof VideoFrame!="undefined"&&C instanceof VideoFrame?(c.width=C.displayWidth,c.height=C.displayHeight):(c.width=C.width,c.height=C.height),c}this.allocateTextureUnit=Kt,this.resetTextureUnits=nt,this.getTextureUnits=vt,this.setTextureUnits=bt,this.setTexture2D=xt,this.setTexture2DArray=wt,this.setTexture3D=Lt,this.setTextureCube=_t,this.rebindTextures=_n,this.setupRenderTarget=yn,this.updateRenderTargetMipmap=z,this.updateMultisampleRenderTarget=ve,this.setupDepthRenderbuffer=cn,this.setupFrameBufferTexture=ye,this.useMultisampledRTT=ct,this.dispose=G}function ky(i,t){function e(n,s=bi){let r,a=ne.getTransfer(s);if(n===on)return i.UNSIGNED_BYTE;if(n===Po)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Lo)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Zc)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Jc)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Yc)return i.BYTE;if(n===jc)return i.SHORT;if(n===Gs)return i.UNSIGNED_SHORT;if(n===Io)return i.INT;if(n===Gn)return i.UNSIGNED_INT;if(n===pn)return i.FLOAT;if(n===Vn)return i.HALF_FLOAT;if(n===$c)return i.ALPHA;if(n===Kc)return i.RGB;if(n===Hn)return i.RGBA;if(n===$n)return i.DEPTH_COMPONENT;if(n===ni)return i.DEPTH_STENCIL;if(n===Do)return i.RED;if(n===No)return i.RED_INTEGER;if(n===Bi)return i.RG;if(n===ko)return i.RG_INTEGER;if(n===Uo)return i.RGBA_INTEGER;if(n===Fr||n===Or||n===zr||n===Br)if(a===ae)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Fr)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Or)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===zr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Br)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Fr)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Or)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===zr)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Br)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Fo||n===Oo||n===zo||n===Bo)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Fo)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Oo)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===zo)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Bo)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Go||n===Vo||n===Ho||n===Wo||n===Xo||n===Gr||n===qo)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Go||n===Vo)return a===ae?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Ho)return a===ae?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===Wo)return r.COMPRESSED_R11_EAC;if(n===Xo)return r.COMPRESSED_SIGNED_R11_EAC;if(n===Gr)return r.COMPRESSED_RG11_EAC;if(n===qo)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===Yo||n===jo||n===Zo||n===Jo||n===$o||n===Ko||n===Qo||n===tl||n===el||n===nl||n===il||n===sl||n===rl||n===al)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Yo)return a===ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===jo)return a===ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Zo)return a===ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Jo)return a===ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===$o)return a===ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Ko)return a===ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Qo)return a===ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===tl)return a===ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===el)return a===ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===nl)return a===ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===il)return a===ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===sl)return a===ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===rl)return a===ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===al)return a===ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===ol||n===ll||n===cl)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===ol)return a===ae?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===ll)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===cl)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===ul||n===hl||n===Vr||n===fl)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===ul)return r.COMPRESSED_RED_RGTC1_EXT;if(n===hl)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Vr)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===fl)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===as?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var Uy=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Fy=`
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

}`,Su=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new Tr(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new ti({vertexShader:Uy,fragmentShader:Fy,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Xt(new zn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},wu=class extends Kn{constructor(t,e){super();let n=this,s=null,r=1,a=null,o="local-floor",l=1,c=null,u=null,h=null,f=null,d=null,p=null,v=typeof XRWebGLBinding!="undefined",m=new Su,g={},_=e.getContextAttributes(),E=null,y=null,T=[],M=[],x=new Wt,A=null,k=null,P=new Ke;P.viewport=new de;let B=new Ke;B.viewport=new de;let I=[P,B],L=new To,O=null,G=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Q){let xt=T[Q];return xt===void 0&&(xt=new Fs,T[Q]=xt),xt.getTargetRaySpace()},this.getControllerGrip=function(Q){let xt=T[Q];return xt===void 0&&(xt=new Fs,T[Q]=xt),xt.getGripSpace()},this.getHand=function(Q){let xt=T[Q];return xt===void 0&&(xt=new Fs,T[Q]=xt),xt.getHandSpace()};function J(Q){let xt=M.indexOf(Q.inputSource);if(xt===-1)return;let wt=T[xt];wt!==void 0&&(wt.update(Q.inputSource,Q.frame,c||a),wt.dispatchEvent({type:Q.type,data:Q.inputSource}))}function q(){s.removeEventListener("select",J),s.removeEventListener("selectstart",J),s.removeEventListener("selectend",J),s.removeEventListener("squeeze",J),s.removeEventListener("squeezestart",J),s.removeEventListener("squeezeend",J),s.removeEventListener("end",q),s.removeEventListener("inputsourceschange",et);for(let Q=0;Q<T.length;Q++){let xt=M[Q];xt!==null&&(M[Q]=null,T[Q].disconnect(xt))}O=null,G=null,m.reset();for(let Q in g)delete g[Q];if(t.setRenderTarget(E),d=null,f=null,h=null,s=null,y=null,Kt.stop(),n.isPresenting=!1,t.setPixelRatio(A),t.setSize(x.width,x.height,!1),k!==null){let Q=k.camera;Q.fov=k.fov,Q.zoom=k.zoom,Q.updateProjectionMatrix(),k=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Q){r=Q,n.isPresenting===!0&&Ot("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Q){o=Q,n.isPresenting===!0&&Ot("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(Q){c=Q},this.getBaseLayer=function(){return f!==null?f:d},this.getBinding=function(){return h===null&&v&&(h=new XRWebGLBinding(s,e)),h},this.getFrame=function(){return p},this.getSession=function(){return s},this.setSession=async function(Q){if(s=Q,s!==null){if(E=t.getRenderTarget(),s.addEventListener("select",J),s.addEventListener("selectstart",J),s.addEventListener("selectend",J),s.addEventListener("squeeze",J),s.addEventListener("squeezestart",J),s.addEventListener("squeezeend",J),s.addEventListener("end",q),s.addEventListener("inputsourceschange",et),_.xrCompatible!==!0&&await e.makeXRCompatible(),A=t.getPixelRatio(),t.getSize(x),v&&"createProjectionLayer"in XRWebGLBinding.prototype){let wt=null,Lt=null,_t=null;_.depth&&(_t=_.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,wt=_.stencil?ni:$n,Lt=_.stencil?as:Gn);let Ht={colorFormat:e.RGBA8,depthFormat:_t,scaleFactor:r};h=this.getBinding(),f=h.createProjectionLayer(Ht),s.updateRenderState({layers:[f]}),t.setPixelRatio(1),t.setSize(f.textureWidth,f.textureHeight,!1),y=new fn(f.textureWidth,f.textureHeight,{format:Hn,type:on,depthTexture:new yi(f.textureWidth,f.textureHeight,Lt,void 0,void 0,void 0,void 0,void 0,void 0,wt),stencilBuffer:_.stencil,colorSpace:t.outputColorSpace,samples:_.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}else{let wt={antialias:_.antialias,alpha:!0,depth:_.depth,stencil:_.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,e,wt),s.updateRenderState({baseLayer:d}),t.setPixelRatio(1),t.setSize(d.framebufferWidth,d.framebufferHeight,!1),y=new fn(d.framebufferWidth,d.framebufferHeight,{format:Hn,type:on,colorSpace:t.outputColorSpace,stencilBuffer:_.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),Kt.setContext(s),Kt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function et(Q){for(let xt=0;xt<Q.removed.length;xt++){let wt=Q.removed[xt],Lt=M.indexOf(wt);Lt>=0&&(M[Lt]=null,T[Lt].disconnect(wt))}for(let xt=0;xt<Q.added.length;xt++){let wt=Q.added[xt],Lt=M.indexOf(wt);if(Lt===-1){for(let Ht=0;Ht<T.length;Ht++)if(Ht>=M.length){M.push(wt),Lt=Ht;break}else if(M[Ht]===null){M[Ht]=wt,Lt=Ht;break}if(Lt===-1)break}let _t=T[Lt];_t&&_t.connect(wt)}}function j(Q,xt){xt===null?Q.matrixWorld.copy(Q.matrix):Q.matrixWorld.multiplyMatrices(xt.matrixWorld,Q.matrix),Q.matrixWorldInverse.copy(Q.matrixWorld).invert()}this.updateCamera=function(Q){if(s===null)return;let xt=Q.near,wt=Q.far;m.texture!==null&&(m.depthNear>0&&(xt=m.depthNear),m.depthFar>0&&(wt=m.depthFar)),L.near=B.near=P.near=xt,L.far=B.far=P.far=wt,(O!==L.near||G!==L.far)&&(s.updateRenderState({depthNear:L.near,depthFar:L.far}),O=L.near,G=L.far),L.layers.mask=Q.layers.mask|6,P.layers.mask=L.layers.mask&-5,B.layers.mask=L.layers.mask&-3;let Lt=Q.parent,_t=L.cameras;j(L,Lt);for(let Ht=0;Ht<_t.length;Ht++)j(_t[Ht],Lt);L.projectionMatrix.copy(P.projectionMatrix),L.projectionMatrixInverse.copy(P.projectionMatrixInverse),k===null&&Q.isPerspectiveCamera&&(k={camera:Q,fov:Q.fov,zoom:Q.zoom}),nt(Q,L,Lt)};function nt(Q,xt,wt){wt===null?Q.matrix.copy(xt.matrixWorld):(Q.matrix.copy(wt.matrixWorld),Q.matrix.invert(),Q.matrix.multiply(xt.matrixWorld)),Q.matrix.decompose(Q.position,Q.quaternion,Q.scale),Q.updateMatrixWorld(!0),Q.projectionMatrix.copy(xt.projectionMatrix),Q.projectionMatrixInverse.copy(xt.projectionMatrixInverse),Q.isPerspectiveCamera&&(Q.fov=ro*2*Math.atan(1/Q.projectionMatrix.elements[5]),Q.zoom=1)}this.getCamera=function(){return L},this.getFoveation=function(){if(!(f===null&&d===null))return l},this.setFoveation=function(Q){l=Q,f!==null&&(f.fixedFoveation=Q),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=Q)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(L)},this.getCameraTexture=function(Q){return g[Q]};let vt=null;function bt(Q,xt){if(u=xt.getViewerPose(c||a),p=xt,u!==null){let wt=u.views;d!==null&&(t.setRenderTargetFramebuffer(y,d.framebuffer),t.setRenderTarget(y));let Lt=!1;wt.length!==L.cameras.length&&(L.cameras.length=0,Lt=!0);for(let Dt=0;Dt<wt.length;Dt++){let le=wt[Dt],_e=null;if(d!==null)_e=d.getViewport(le);else{let Be=h.getViewSubImage(f,le);_e=Be.viewport,Dt===0&&(t.setRenderTargetTextures(y,Be.colorTexture,Be.depthStencilTexture),t.setRenderTarget(y))}let te=I[Dt];te===void 0&&(te=new Ke,te.layers.enable(Dt),te.viewport=new de,I[Dt]=te),te.matrix.fromArray(le.transform.matrix),te.matrix.decompose(te.position,te.quaternion,te.scale),te.projectionMatrix.fromArray(le.projectionMatrix),te.projectionMatrixInverse.copy(te.projectionMatrix).invert(),te.viewport.set(_e.x,_e.y,_e.width,_e.height),Dt===0&&(L.matrix.copy(te.matrix),L.matrix.decompose(L.position,L.quaternion,L.scale)),Lt===!0&&L.cameras.push(te)}let _t=s.enabledFeatures;if(_t&&_t.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&v){h=n.getBinding();let Dt=h.getDepthInformation(wt[0]);Dt&&Dt.isValid&&Dt.texture&&m.init(Dt,s.renderState)}if(_t&&_t.includes("camera-access")&&v){t.state.unbindTexture(),h=n.getBinding();for(let Dt=0;Dt<wt.length;Dt++){let le=wt[Dt].camera;if(le){let _e=g[le];_e||(_e=new Tr,g[le]=_e);let te=h.getCameraImage(le);_e.sourceTexture=te}}}}for(let wt=0;wt<T.length;wt++){let Lt=M[wt],_t=T[wt];Lt!==null&&_t!==void 0&&_t.update(Lt,xt,c||a)}vt&&vt(Q,xt),xt.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:xt}),p=null}let Kt=new cd;Kt.setAnimationLoop(bt),this.setAnimationLoop=function(Q){vt=Q},this.dispose=function(){}}},Oy=new oe,yd=new zt;yd.set(-1,0,0,0,1,0,0,0,1);function zy(i,t){function e(m,g){m.matrixAutoUpdate===!0&&m.updateMatrix(),g.value.copy(m.matrix)}function n(m,g){g.color.getRGB(m.fogColor.value,ru(i)),g.isFog?(m.fogNear.value=g.near,m.fogFar.value=g.far):g.isFogExp2&&(m.fogDensity.value=g.density)}function s(m,g,_,E,y){g.isNodeMaterial?g.uniformsNeedUpdate=!1:g.isMeshBasicMaterial?r(m,g):g.isMeshLambertMaterial?(r(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshToonMaterial?(r(m,g),h(m,g)):g.isMeshPhongMaterial?(r(m,g),u(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshStandardMaterial?(r(m,g),f(m,g),g.isMeshPhysicalMaterial&&d(m,g,y)):g.isMeshMatcapMaterial?(r(m,g),p(m,g)):g.isMeshDepthMaterial?r(m,g):g.isMeshDistanceMaterial?(r(m,g),v(m,g)):g.isMeshNormalMaterial?r(m,g):g.isLineBasicMaterial?(a(m,g),g.isLineDashedMaterial&&o(m,g)):g.isPointsMaterial?l(m,g,_,E):g.isSpriteMaterial?c(m,g):g.isShadowMaterial?(m.color.value.copy(g.color),m.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function r(m,g){m.opacity.value=g.opacity,g.color&&m.diffuse.value.copy(g.color),g.emissive&&m.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(m.map.value=g.map,e(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,e(g.alphaMap,m.alphaMapTransform)),g.bumpMap&&(m.bumpMap.value=g.bumpMap,e(g.bumpMap,m.bumpMapTransform),m.bumpScale.value=g.bumpScale,g.side===Ne&&(m.bumpScale.value*=-1)),g.normalMap&&(m.normalMap.value=g.normalMap,e(g.normalMap,m.normalMapTransform),m.normalScale.value.copy(g.normalScale),g.side===Ne&&m.normalScale.value.negate()),g.displacementMap&&(m.displacementMap.value=g.displacementMap,e(g.displacementMap,m.displacementMapTransform),m.displacementScale.value=g.displacementScale,m.displacementBias.value=g.displacementBias),g.emissiveMap&&(m.emissiveMap.value=g.emissiveMap,e(g.emissiveMap,m.emissiveMapTransform)),g.specularMap&&(m.specularMap.value=g.specularMap,e(g.specularMap,m.specularMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest);let _=t.get(g),E=_.envMap,y=_.envMapRotation;E&&(m.envMap.value=E,m.envMapRotation.value.setFromMatrix4(Oy.makeRotationFromEuler(y)).transpose(),E.isCubeTexture&&E.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(yd),m.reflectivity.value=g.reflectivity,m.ior.value=g.ior,m.refractionRatio.value=g.refractionRatio),g.lightMap&&(m.lightMap.value=g.lightMap,m.lightMapIntensity.value=g.lightMapIntensity,e(g.lightMap,m.lightMapTransform)),g.aoMap&&(m.aoMap.value=g.aoMap,m.aoMapIntensity.value=g.aoMapIntensity,e(g.aoMap,m.aoMapTransform))}function a(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,g.map&&(m.map.value=g.map,e(g.map,m.mapTransform))}function o(m,g){m.dashSize.value=g.dashSize,m.totalSize.value=g.dashSize+g.gapSize,m.scale.value=g.scale}function l(m,g,_,E){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.size.value=g.size*_,m.scale.value=E*.5,g.map&&(m.map.value=g.map,e(g.map,m.uvTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,e(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function c(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.rotation.value=g.rotation,g.map&&(m.map.value=g.map,e(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,e(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function u(m,g){m.specular.value.copy(g.specular),m.shininess.value=Math.max(g.shininess,1e-4)}function h(m,g){g.gradientMap&&(m.gradientMap.value=g.gradientMap)}function f(m,g){m.metalness.value=g.metalness,g.metalnessMap&&(m.metalnessMap.value=g.metalnessMap,e(g.metalnessMap,m.metalnessMapTransform)),m.roughness.value=g.roughness,g.roughnessMap&&(m.roughnessMap.value=g.roughnessMap,e(g.roughnessMap,m.roughnessMapTransform)),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)}function d(m,g,_){m.ior.value=g.ior,g.diffuseRoughness>0&&(m.diffuseRoughness.value=g.diffuseRoughness,g.diffuseRoughnessMap&&(m.diffuseRoughnessMap.value=g.diffuseRoughnessMap,e(g.diffuseRoughnessMap,m.diffuseRoughnessMapTransform))),g.sheen>0&&(m.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),m.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(m.sheenColorMap.value=g.sheenColorMap,e(g.sheenColorMap,m.sheenColorMapTransform)),g.sheenRoughnessMap&&(m.sheenRoughnessMap.value=g.sheenRoughnessMap,e(g.sheenRoughnessMap,m.sheenRoughnessMapTransform))),g.clearcoat>0&&(m.clearcoat.value=g.clearcoat,m.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(m.clearcoatMap.value=g.clearcoatMap,e(g.clearcoatMap,m.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,e(g.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(m.clearcoatNormalMap.value=g.clearcoatNormalMap,e(g.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===Ne&&m.clearcoatNormalScale.value.negate())),g.dispersion>0&&(m.dispersion.value=g.dispersion),g.retroreflectivity>0&&(m.retroreflectivity.value=g.retroreflectivity),g.iridescence>0&&(m.iridescence.value=g.iridescence,m.iridescenceIOR.value=g.iridescenceIOR,m.iridescenceThicknessMinimum.value=g.iridescenceThicknessMinimum,m.iridescenceThicknessMaximum.value=g.iridescenceThicknessMaximum,g.iridescenceMap&&(m.iridescenceMap.value=g.iridescenceMap,e(g.iridescenceMap,m.iridescenceMapTransform)),g.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=g.iridescenceThicknessMap,e(g.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),g.transmission>0&&(m.transmission.value=g.transmission,m.transmissionSamplerMap.value=_.texture,m.transmissionSamplerSize.value.set(_.width,_.height),g.transmissionMap&&(m.transmissionMap.value=g.transmissionMap,e(g.transmissionMap,m.transmissionMapTransform)),m.thickness.value=g.thickness,g.thicknessMap&&(m.thicknessMap.value=g.thicknessMap,e(g.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=g.attenuationDistance,m.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(m.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(m.anisotropyMap.value=g.anisotropyMap,e(g.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=g.specularIntensity,m.specularColor.value.copy(g.specularColor),g.specularColorMap&&(m.specularColorMap.value=g.specularColorMap,e(g.specularColorMap,m.specularColorMapTransform)),g.specularIntensityMap&&(m.specularIntensityMap.value=g.specularIntensityMap,e(g.specularIntensityMap,m.specularIntensityMapTransform))}function p(m,g){g.matcap&&(m.matcap.value=g.matcap)}function v(m,g){let _=t.get(g).light;m.referencePosition.value.setFromMatrixPosition(_.matrixWorld),m.nearDistance.value=_.shadow.camera.near,m.farDistance.value=_.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function By(i,t,e,n){let s={},r={};function a(_,E){let y=E.program;n.uniformBlockBinding(_,y,s[_.id])}function o(_,E){let y=s[_.id];y===void 0&&(p(_),y=l(_),s[_.id]=y,_.addEventListener("dispose",m));let T=E.program;n.updateUBOMapping(_,T);let M=t.render.frame;r[_.id]!==M&&(c(_),r[_.id]=M)}function l(_){let E=i.createBuffer(),y=_.__size,T=_.usage;return i.bindBuffer(i.UNIFORM_BUFFER,E),i.bufferData(i.UNIFORM_BUFFER,y,T),i.bindBuffer(i.UNIFORM_BUFFER,null),E}function c(_){let E=s[_.id],y=_.uniforms,T=_.__cache;i.bindBuffer(i.UNIFORM_BUFFER,E);for(let M=0,x=y.length;M<x;M++){let A=y[M];if(Array.isArray(A))for(let k=0,P=A.length;k<P;k++)u(A[k],M,k,T);else u(A,M,0,T)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function u(_,E,y,T){if(f(_,E,y,T)===!0){let M=_.__offset,x=_.value;if(Array.isArray(x)){let A=0;for(let k=0;k<x.length;k++){let P=x[k],B=v(P,!0);h(P,_.__data,A),A+=B.storage/Float32Array.BYTES_PER_ELEMENT}}else h(x,_.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,M,_.__data)}}function h(_,E,y){typeof _=="number"||typeof _=="boolean"?E[y]=_:_.isMatrix3?(E[y]=_.elements[0],E[y+1]=_.elements[1],E[y+2]=_.elements[2],E[y+3]=0,E[y+4]=_.elements[3],E[y+5]=_.elements[4],E[y+6]=_.elements[5],E[y+7]=0,E[y+8]=_.elements[6],E[y+9]=_.elements[7],E[y+10]=_.elements[8],E[y+11]=0):ArrayBuffer.isView(_)?E.set(_.subarray(0,E.length-y),y):_.toArray(E,y)}function f(_,E,y,T){let M=_.value,x=E+"_"+y;if(Array.isArray(M)){T[x]===void 0&&(T[x]=[]);let A=T[x],k=!1;for(let P=0;P<M.length;P++)d(M[P],A,P)===!0&&(k=!0);return k}return d(M,T,x)}function d(_,E,y){if(E[y]===void 0)return typeof _=="number"||typeof _=="boolean"?E[y]=_:ArrayBuffer.isView(_)?E[y]=_.slice():E[y]=_.clone(),!0;{let T=E[y];if(typeof _=="number"||typeof _=="boolean"){if(T!==_)return E[y]=_,!0}else{if(ArrayBuffer.isView(_))return!0;if(T.equals(_)===!1)return T.copy(_),!0}}return!1}function p(_){let E=_.uniforms,y=0,T=16;for(let x=0,A=E.length;x<A;x++){let k=Array.isArray(E[x])?E[x]:[E[x]];for(let P=0,B=k.length;P<B;P++){let I=k[P],L=Array.isArray(I.value)?I.value:[I.value],O=Array.isArray(E[x])||Array.isArray(I.value),G=y;for(let q=0,et=L.length;q<et;q++){let j=L[q],nt=v(j,O),vt=y%T,bt=vt%nt.boundary,Kt=vt+bt;y+=bt,Kt!==0&&T-Kt<nt.storage&&(y+=T-Kt),q===0&&(G=y),y+=nt.storage}let J=I.type==="int"?Int32Array:I.type==="uint"?Uint32Array:Float32Array;I.__data=new J((y-G)/Float32Array.BYTES_PER_ELEMENT),I.__offset=G}}let M=y%T;return M>0&&(y+=T-M),_.__size=y,_.__cache={},this}function v(_,E){let y={boundary:0,storage:0};return typeof _=="number"||typeof _=="boolean"?(y.boundary=4,y.storage=4):_.isVector2?(y.boundary=8,y.storage=8):_.isVector3||_.isColor?(y.boundary=16,y.storage=12):_.isVector4?(y.boundary=16,y.storage=16):_.isMatrix3?(y.boundary=16,y.storage=48):_.isMatrix4?(y.boundary=16,y.storage=64):_.isTexture?Ot("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(_)?(y.boundary=16,y.storage=_.byteLength):Ot("WebGLRenderer: Unsupported uniform value type.",_),E===!0&&(y.boundary=16,y.storage=Math.ceil(y.storage/16)*16),y}function m(_){let E=_.target;E.removeEventListener("dispose",m),i.deleteBuffer(s[E.id]),delete s[E.id],delete r[E.id]}function g(){for(let _ in s)i.deleteBuffer(s[_]);s={},r={}}return{bind:a,update:o,dispose:g}}var Gy=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),ii=null;function Vy(){return ii===null&&(ii=new br(Gy,16,16,Bi,Vn),ii.name="DFG_LUT",ii.minFilter=Qe,ii.magFilter=Qe,ii.wrapS=Zn,ii.wrapT=Zn,ii.generateMipmaps=!1,ii.needsUpdate=!0),ii}var vl=class{constructor(t={}){let{canvas:e=Nf(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:h=!1,reversedDepthBuffer:f=!1,outputBufferType:d=on}=t;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext!="undefined"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=n.getContextAttributes().alpha}else p=a;let v=d,m=new Set([Uo,ko,No]),g=new Set([on,Gn,Gs,as,Po,Lo]),_=new Uint32Array(4),E=new Int32Array(4),y={textures:[],min:[],max:[],resolution:[],intensity:[]},T=null,M=null,x=[],A=[],k=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=ei,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let P=this,B=!1,I=null,L=null,O=null,G=null;this._outputColorSpace=Ve;let J=0,q=0,et=null,j=-1,nt=null,vt=new de,bt=new de,Kt=null,Q=new Et(0),xt=0,wt=e.width,Lt=e.height,_t=1,Ht=null,Re=null,Dt=new de(0,0,wt,Lt),le=new de(0,0,wt,Lt),_e=!1,te=new Li,Be=new co,Te=!1,xn=!1,ye=new oe,Rn=new V,Ge=new de,cn={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},_n=!1;function yn(){return et===null?_t:1}let z=n;function vn(S,F){return e.getContext(S,F)}let ve,Me,ct,Le,Nt,Gt,C,b,H,it,tt,ot,ut,$,K,lt,St,N,Z,st,at,dt,pt;try{let S={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:h};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"188"}`),e.addEventListener("webglcontextlost",qt,!1),e.addEventListener("webglcontextrestored",Ct,!1),e.addEventListener("webglcontextcreationerror",mt,!1),z===null){let F="webgl2";if(z=vn(F,S),z===null)throw vn(F)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}kt()}catch(S){throw e.removeEventListener("webglcontextlost",qt,!1),e.removeEventListener("webglcontextrestored",Ct,!1),e.removeEventListener("webglcontextcreationerror",mt,!1),Ut("WebGLRenderer: "+S.message),S}function kt(){ve=new Qx(z),ve.init(),at=new ky(z,ve),Me=new Vx(z,ve,t,at),ct=new Dy(z,ve),Me.reversedDepthBuffer&&f&&ct.buffers.depth.setReversed(!0),L=z.createFramebuffer(),O=z.createFramebuffer(),G=z.createFramebuffer(),Le=new n_(z),Nt=new yy,Gt=new Ny(z,ve,ct,Nt,Me,at,Le),C=new Kx(P),b=new eg(z),dt=new Bx(z,b),H=new t_(z,b,Le,dt),it=new s_(z,H,b,dt,Le),N=new i_(z,Me,Gt),K=new Hx(Nt),tt=new _y(P,C,ve,Me,dt,K),ot=new zy(P,Nt),ut=new My,$=new Ey(ve),St=new zx(P,C,ct,it,p,l),lt=new Ly(P,it,Me),pt=new By(z,Le,Me,ct),Z=new Gx(z,ve,Le),st=new e_(z,ve,Le),Le.programs=tt.programs,P.capabilities=Me,P.extensions=ve,P.properties=Nt,P.renderLists=ut,P.shadowMap=lt,P.state=ct,P.info=Le}v!==on&&(k=new a_(v,e.width,e.height,o,s,r));let rt=new wu(P,z);this.xr=rt,this.getContext=function(){return z},this.getContextAttributes=function(){return z.getContextAttributes()},this.forceContextLoss=function(){let S=ve.get("WEBGL_lose_context");S&&S.loseContext()},this.forceContextRestore=function(){let S=ve.get("WEBGL_lose_context");S&&S.restoreContext()},this.getPixelRatio=function(){return _t},this.setPixelRatio=function(S){S===void 0||S===_t||(_t=S,this.setSize(wt,Lt,!1))},this.getSize=function(S){return S.set(wt,Lt)},this.setSize=function(S,F,Y=!0){if(rt.isPresenting){Ot("WebGLRenderer: Can't change size while VR device is presenting.");return}wt=S,Lt=F,e.width=Math.floor(S*_t),e.height=Math.floor(F*_t),Y===!0&&(e.style.width=S+"px",e.style.height=F+"px"),k!==null&&k.setSize(e.width,e.height),this.setViewport(0,0,S,F)},this.getDrawingBufferSize=function(S){return S.set(wt*_t,Lt*_t).floor()},this.setDrawingBufferSize=function(S,F,Y){wt=S,Lt=F,_t=Y,e.width=Math.floor(S*Y),e.height=Math.floor(F*Y),k!==null&&k.setSize(e.width,e.height),this.setViewport(0,0,S,F)},this.setEffects=function(S){if(v===on){Ut("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(S){for(let F=0;F<S.length;F++)if(S[F].isOutputPass===!0){Ot("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}k.setEffects(S||[])},this.getCurrentViewport=function(S){return S.copy(vt)},this.getViewport=function(S){return S.copy(Dt)},this.setViewport=function(S,F,Y,W){S.isVector4?Dt.set(S.x,S.y,S.z,S.w):Dt.set(S,F,Y,W),ct.viewport(vt.copy(Dt).multiplyScalar(yn()).round())},this.getScissor=function(S){return S.copy(le)},this.setScissor=function(S,F,Y,W){S.isVector4?le.set(S.x,S.y,S.z,S.w):le.set(S,F,Y,W),ct.scissor(bt.copy(le).multiplyScalar(yn()).round())},this.getScissorTest=function(){return _e},this.setScissorTest=function(S){ct.setScissorTest(_e=S)},this.setOpaqueSort=function(S){Ht=S},this.setTransparentSort=function(S){Re=S},this.getClearColor=function(S){return S.copy(St.getClearColor())},this.setClearColor=function(){St.setClearColor(...arguments)},this.getClearAlpha=function(){return St.getClearAlpha()},this.setClearAlpha=function(){St.setClearAlpha(...arguments)},this.clear=function(S=!0,F=!0,Y=!0){let W=0;if(S){let X=!1;if(et!==null){let ht=et.texture.format;X=m.has(ht)}if(X){let ht=et.texture.type,At=g.has(ht),ft=St.getClearColor(),yt=St.getClearAlpha(),It=ft.r,Ft=ft.g,ee=ft.b;At?(_[0]=It,_[1]=Ft,_[2]=ee,_[3]=yt,z.clearBufferuiv(z.COLOR,0,_)):(E[0]=It,E[1]=Ft,E[2]=ee,E[3]=yt,z.clearBufferiv(z.COLOR,0,E))}else W|=z.COLOR_BUFFER_BIT}F&&(W|=z.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),Y&&(W|=z.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),W!==0&&z.clear(W)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(S){S.setRenderer(this),I=S},this.dispose=function(){e.removeEventListener("webglcontextlost",qt,!1),e.removeEventListener("webglcontextrestored",Ct,!1),e.removeEventListener("webglcontextcreationerror",mt,!1),k!==null&&k.dispose(),St.dispose(),ut.dispose(),$.dispose(),Gt.dispose(),Nt.dispose(),C.dispose(),it.dispose(),H.dispose(),dt.dispose(),pt.dispose(),tt.dispose(),rt.dispose(),rt.removeEventListener("sessionstart",dh),rt.removeEventListener("sessionend",ph),qi.stop()};function qt(S){S.preventDefault(),iu("WebGLRenderer: Context Lost."),B=!0}function Ct(){iu("WebGLRenderer: Context Restored."),B=!1;let S=Le.autoReset,F=lt.enabled,Y=lt.autoUpdate,W=lt.needsUpdate,X=lt.type;kt(),Le.autoReset=S,lt.enabled=F,lt.autoUpdate=Y,lt.needsUpdate=W,lt.type=X}function mt(S){Ut("WebGLRenderer: A WebGL context could not be created. Reason: ",S.statusMessage)}function Yt(S){let F=S.target;F.removeEventListener("dispose",Yt),Ce(F)}function Ce(S){Cn(S),Nt.remove(S)}function Cn(S){let F=Nt.get(S).programs;F!==void 0&&(F.forEach(function(Y){tt.releaseProgram(Y)}),(S.isShaderMaterial||S.isNodeMaterial)&&tt.releaseShaderCache(S))}this.renderBufferDirect=function(S,F,Y,W,X,ht){F===null&&(F=cn);let At=X.isMesh&&X.matrixWorld.determinantAffine()<0,ft=um(S,F,Y,W,X);ct.setMaterial(W,At);let yt=Y.index,It=1;if(W.wireframe===!0){if(yt=H.getWireframeAttribute(Y),yt===void 0)return;It=2}let Ft=Y.drawRange,ee=Y.attributes.position,Rt=Ft.start*It,$t=(Ft.start+Ft.count)*It;ht!==null&&(Rt=Math.max(Rt,ht.start*It),$t=Math.min($t,(ht.start+ht.count)*It)),yt!==null?(Rt=Math.max(Rt,0),$t=Math.min($t,yt.count)):ee!=null&&(Rt=Math.max(Rt,0),$t=Math.min($t,ee.count));let Ee=$t-Rt;if(Ee<0||Ee===1/0)return;dt.setup(X,W,ft,Y,yt);let fe,he=Z;if(yt!==null&&(fe=b.get(yt),he=st,he.setIndex(fe)),X.isMesh)W.wireframe===!0?(ct.setLineWidth(W.wireframeLinewidth*yn()),he.setMode(z.LINES)):he.setMode(z.TRIANGLES);else if(X.isLine){let Xe=W.linewidth;Xe===void 0&&(Xe=1),ct.setLineWidth(Xe*yn()),X.isLineSegments?he.setMode(z.LINES):X.isLineLoop?he.setMode(z.LINE_LOOP):he.setMode(z.LINE_STRIP)}else X.isPoints?he.setMode(z.POINTS):X.isSprite&&he.setMode(z.TRIANGLES);if(X.isBatchedMesh)if(ve.get("WEBGL_multi_draw"))he.renderMultiDraw(X._multiDrawStarts,X._multiDrawCounts,X._multiDrawCount);else{let Xe=X._multiDrawStarts,Tt=X._multiDrawCounts,$e=X._multiDrawCount,re=yt?b.get(yt).bytesPerElement:1,Yi=Nt.get(W).currentProgram.getUniforms();for(let qe=0;qe<$e;qe++)Yi.setValue(z,"_gl_DrawID",qe),he.render(Xe[qe]/re,Tt[qe])}else if(X.isInstancedMesh)he.renderInstances(Rt,Ee,X.count);else if(Y.isInstancedBufferGeometry){let Xe=Y._maxInstanceCount!==void 0?Y._maxInstanceCount:1/0,Tt=Math.min(Y.instanceCount,Xe);he.renderInstances(Rt,Ee,Tt)}else he.render(Rt,Ee)};function fh(S,F,Y,W){I!==null&&S.isNodeMaterial&&I.setObject(W,S),Te===!0&&K.setState(S,Y,!1),S.transparent===!0&&S.side===an&&S.forceSinglePass===!1?(S.side=Ne,S.needsUpdate=!0,ir(S,F,W),S.side=Oi,S.needsUpdate=!0,ir(S,F,W),S.side=an):ir(S,F,W)}this.compile=function(S,F,Y=null){Y===null&&(Y=S),I!==null&&I.renderStart(S,F,Y),M=$.get(Y),M.init(F),A.push(M),Y.traverseVisible(function(X){X.isLight&&X.layers.test(F.layers)&&(M.pushLight(X),X.castShadow&&M.pushShadow(X))}),S!==Y&&S.traverseVisible(function(X){X.isLight&&X.layers.test(F.layers)&&(M.pushLight(X),X.castShadow&&M.pushShadow(X))}),M.setupLights(),I!==null&&I.updateLights(M.state.lightsArray),xn=this.localClippingEnabled,Te=K.init(this.clippingPlanes,xn),Te===!0&&K.setGlobalState(this.clippingPlanes,F),I!==null&&lt.render(M.state.shadowsArray,Y,F);let W=new Set;return S.traverse(function(X){if(!(X.isMesh||X.isPoints||X.isLine||X.isSprite))return;let ht=X.material;if(ht)if(Array.isArray(ht))for(let At=0;At<ht.length;At++){let ft=ht[At];fh(ft,Y,F,X),W.add(ft)}else fh(ht,Y,F,X),W.add(ht)}),M=A.pop(),I!==null&&I.renderEnd(),W},this.compileAsync=function(S,F,Y=null){let W=this.compile(S,F,Y);return new Promise(X=>{function ht(){if(W.forEach(function(At){let yt=Nt.get(At).currentProgram;(yt===void 0||yt.isReady())&&W.delete(At)}),W.size===0){X(S);return}setTimeout(ht,10)}ve.get("KHR_parallel_shader_compile")!==null?ht():setTimeout(ht,10)})};let Kl=null;function lm(S){Kl&&Kl(S)}function dh(){qi.stop()}function ph(){qi.start()}let qi=new cd;qi.setAnimationLoop(lm),typeof self!="undefined"&&qi.setContext(self),this.setAnimationLoop=function(S){Kl=S,rt.setAnimationLoop(S),S===null?qi.stop():qi.start()},rt.addEventListener("sessionstart",dh),rt.addEventListener("sessionend",ph),this.render=function(S,F){if(F!==void 0&&F.isCamera!==!0){Ut("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(B===!0)return;I!==null&&I.renderStart(S,F);let Y=rt.enabled===!0&&rt.isPresenting===!0,W=k!==null&&(et===null||Y)&&k.begin(P,et);if(S.matrixWorldAutoUpdate===!0&&S.updateMatrixWorld(),F.parent===null&&F.matrixWorldAutoUpdate===!0&&F.updateMatrixWorld(),rt.enabled===!0&&rt.isPresenting===!0&&(k===null||k.isCompositing()===!1)&&(rt.cameraAutoUpdate===!0&&rt.updateCamera(F),F=rt.getCamera()),S.isScene===!0&&S.onBeforeRender(P,S,F,et),M=$.get(S,A.length),M.init(F),M.state.textureUnits=Gt.getTextureUnits(),A.push(M),ye.multiplyMatrices(F.projectionMatrix,F.matrixWorldInverse),F.isArrayCamera?Be.setFromArrayCamera(F):te.setFromProjectionMatrix(ye,bn,F.reversedDepth),xn=this.localClippingEnabled,Te=K.init(this.clippingPlanes,xn),T=ut.get(S,x.length),T.init(),x.push(T),this.info.render.frame++,rt.enabled===!0&&rt.isPresenting===!0){let At=P.xr.getDepthSensingMesh();At!==null&&Ql(At,F,-1/0,P.sortObjects)}Ql(S,F,0,P.sortObjects),T.finish(),I!==null&&I.updateLights(M.state.lightsArray),P.sortObjects===!0&&T.sort(Ht,Re),_n=rt.enabled===!1||rt.isPresenting===!1||rt.hasDepthSensing()===!1,_n&&St.addToRenderList(T,S),this.info.autoReset===!0&&this.info.reset(),Te===!0&&K.beginShadows();let X=M.state.shadowsArray;if(lt.render(X,S,F),Te===!0&&K.endShadows(),(W&&k.hasRenderPass())===!1){let At=T.opaque,ft=T.transmissive;if(M.setupLights(),F.isArrayCamera){let yt=F.cameras;if(ft.length>0)for(let It=0,Ft=yt.length;It<Ft;It++){let ee=yt[It];gh(At,ft,S,ee)}_n&&St.render(S);for(let It=0,Ft=yt.length;It<Ft;It++){let ee=yt[It];mh(T,S,ee,ee.viewport)}}else ft.length>0&&gh(At,ft,S,F),_n&&St.render(S),mh(T,S,F)}et!==null&&q===0&&(Gt.updateMultisampleRenderTarget(et),Gt.updateRenderTargetMipmap(et)),W&&k.end(P),S.isScene===!0&&S.onAfterRender(P,S,F),dt.resetDefaultState(),j=-1,nt=null,A.pop(),A.length>0?(M=A[A.length-1],Gt.setTextureUnits(M.state.textureUnits),Te===!0&&K.setGlobalState(P.clippingPlanes,M.state.camera)):M=null,x.pop(),x.length>0?T=x[x.length-1]:T=null,I!==null&&I.renderEnd()};function Ql(S,F,Y,W){if(S.visible===!1)return;if(S.layers.test(F.layers)){if(S.isGroup)Y=S.renderOrder;else if(S.isLOD)S.autoUpdate===!0&&S.update(F);else if(S.isLight)M.pushLight(S),S.castShadow&&M.pushShadow(S);else if(S.isSprite){let At=F.isArrayCamera?Be:te;if(!S.frustumCulled||S.intersectsFrustum(At)){W&&Ge.setFromMatrixPosition(S.matrixWorld).applyMatrix4(ye);let ft=it.update(S),yt=S.material;yt.visible&&T.push(S,ft,yt,Y,Ge.z,null,F)}}else if(S.isMesh||S.isLine||S.isPoints){let At=F.isArrayCamera?Be:te;if(!S.frustumCulled||S.intersectsFrustum(At)){let ft=it.update(S),yt=S.material;if(W&&(S.boundingSphere!==void 0?(S.boundingSphere===null&&S.computeBoundingSphere(),Ge.copy(S.boundingSphere.center)):(ft.boundingSphere===null&&ft.computeBoundingSphere(),Ge.copy(ft.boundingSphere.center)),Ge.applyMatrix4(S.matrixWorld).applyMatrix4(ye)),Array.isArray(yt)){let It=ft.groups;for(let Ft=0,ee=It.length;Ft<ee;Ft++){let Rt=It[Ft],$t=yt[Rt.materialIndex];$t&&$t.visible&&T.push(S,ft,$t,Y,Ge.z,Rt,F)}}else yt.visible&&T.push(S,ft,yt,Y,Ge.z,null,F)}}}let ht=S.children;for(let At=0,ft=ht.length;At<ft;At++)Ql(ht[At],F,Y,W)}function mh(S,F,Y,W){let{opaque:X,transmissive:ht,transparent:At}=S;M.setupLightsView(Y),Te===!0&&K.setGlobalState(P.clippingPlanes,Y),W&&ct.viewport(vt.copy(W)),X.length>0&&xa(X,F,Y),ht.length>0&&xa(ht,F,Y),At.length>0&&xa(At,F,Y),ct.buffers.depth.setTest(!0),ct.buffers.depth.setMask(!0),ct.buffers.color.setMask(!0),ct.setPolygonOffset(!1)}function gh(S,F,Y,W){if((Y.isScene===!0?Y.overrideMaterial:null)!==null)return;if(M.state.transmissionRenderTarget[W.id]===void 0){let Rt=ve.has("EXT_color_buffer_half_float")||ve.has("EXT_color_buffer_float");M.state.transmissionRenderTarget[W.id]=new fn(1,1,{generateMipmaps:!0,type:Rt?Vn:on,minFilter:rs,samples:Math.max(4,Me.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:ne.workingColorSpace})}let ht=M.state.transmissionRenderTarget[W.id],At=W.viewport||vt;ht.setSize(At.z*P.transmissionResolutionScale,At.w*P.transmissionResolutionScale);let ft=P.getRenderTarget(),yt=P.getActiveCubeFace(),It=P.getActiveMipmapLevel();P.setRenderTarget(ht),P.getClearColor(Q),xt=P.getClearAlpha(),xt<1&&P.setClearColor(16777215,.5),P.clear(),_n&&St.render(Y);let Ft=P.toneMapping;P.toneMapping=ei;let ee=W.viewport;if(W.viewport!==void 0&&(W.viewport=void 0),M.setupLightsView(W),Te===!0&&K.setGlobalState(P.clippingPlanes,W),xa(S,Y,W),Gt.updateMultisampleRenderTarget(ht),Gt.updateRenderTargetMipmap(ht),ve.has("WEBGL_multisampled_render_to_texture")===!1){let Rt=!1;for(let $t=0,Ee=F.length;$t<Ee;$t++){let fe=F[$t],{object:he,geometry:Xe,material:Tt,group:$e}=fe;if(Tt.side===an&&he.layers.test(W.layers)){let re=Tt.side;Tt.side=Ne,Tt.needsUpdate=!0,xh(he,Y,W,Xe,Tt,$e),Tt.side=re,Tt.needsUpdate=!0,Rt=!0}}Rt===!0&&(Gt.updateMultisampleRenderTarget(ht),Gt.updateRenderTargetMipmap(ht))}P.setRenderTarget(ft,yt,It),P.setClearColor(Q,xt),ee!==void 0&&(W.viewport=ee),P.toneMapping=Ft}function xa(S,F,Y){let W=F.isScene===!0?F.overrideMaterial:null;for(let X=0,ht=S.length;X<ht;X++){let At=S[X],{object:ft,geometry:yt,group:It}=At,Ft=At.material;Ft.allowOverride===!0&&W!==null&&(Ft=W),ft.layers.test(Y.layers)&&xh(ft,F,Y,yt,Ft,It)}}function xh(S,F,Y,W,X,ht){I!==null&&X.isNodeMaterial&&I.setObject(S,X),S.onBeforeRender(P,F,Y,W,X,ht),S.modelViewMatrix.multiplyMatrices(Y.matrixWorldInverse,S.matrixWorld),S.normalMatrix.getNormalMatrix(S.modelViewMatrix),X.onBeforeRender(P,F,Y,W,S,ht),X.transparent===!0&&X.side===an&&X.forceSinglePass===!1?(X.side=Ne,X.needsUpdate=!0,P.renderBufferDirect(Y,F,W,X,S,ht),X.side=Oi,X.needsUpdate=!0,P.renderBufferDirect(Y,F,W,X,S,ht),X.side=an):P.renderBufferDirect(Y,F,W,X,S,ht),S.onAfterRender(P,F,Y,W,X,ht)}function _h(S){let F=0;for(let Y of S)Y.texture!==null&&F++;return F}function ir(S,F,Y){F.isScene!==!0&&(F=cn);let W=Nt.get(S),X=M.state.lights,ht=M.state.shadowsArray,At=X.state.version,ft=tt.getParameters(S,X.state,ht,F,Y,M.state.lightProbeGridArray),yt=tt.getProgramCacheKey(ft),It=W.programs;W.environment=S.isMeshStandardMaterial||S.isMeshLambertMaterial||S.isMeshPhongMaterial?F.environment:null,W.fog=F.fog;let Ft=S.isMeshStandardMaterial||S.isMeshLambertMaterial&&!S.envMap||S.isMeshPhongMaterial&&!S.envMap;W.envMap=C.get(S.envMap||W.environment,Ft),W.envMapRotation=W.environment!==null&&S.envMap===null?F.environmentRotation:S.envMapRotation,It===void 0&&(S.addEventListener("dispose",Yt),It=new Map,W.programs=It,W.programVariants=new Map);let ee=It.get(yt);if(ee!==void 0){if(W.currentProgram===ee&&W.lightsStateVersion===At)return vh(S,ft),ee}else ft.uniforms=tt.getUniforms(S),I!==null&&S.isNodeMaterial&&I.build(S,Y,ft),S.onBeforeCompile(ft,P),ee=tt.acquireProgram(ft,yt),It.set(yt,ee),W.uniforms=ft.uniforms;let Rt=W.uniforms;return(!S.isShaderMaterial&&!S.isRawShaderMaterial||S.clipping===!0)&&(Rt.clippingPlanes=K.uniform),vh(S,ft),W.needsLights=fm(S),W.lightsStateVersion=At,W.needsLights&&(Rt.ambientLightColor.value=X.state.ambient,Rt.sunLights.value=X.state.sun,Rt.sunLightShadows.value=X.state.sunShadow,Rt.directionalLights.value=X.state.directional,Rt.directionalLightShadows.value=X.state.directionalShadow,Rt.spotLights.value=X.state.spot,Rt.spotLightShadows.value=X.state.spotShadow,Rt.rectAreaLights.value=X.state.rectArea,Rt.ltc_1.value=X.state.rectAreaLTC1,Rt.ltc_2.value=X.state.rectAreaLTC2,Rt.pointLights.value=X.state.point,Rt.pointLightShadows.value=X.state.pointShadow,Rt.hemisphereLights.value=X.state.hemi,Rt.sunShadowMatrix.value=X.state.sunShadowMatrix,Rt.sunShadowCascade.value=X.state.sunShadowCascade,Rt.directionalShadowMatrix.value=X.state.directionalShadowMatrix,Rt.spotLightMatrix.value=X.state.spotLightMatrix,Rt.spotLightMap.value=X.state.spotLightMap,Rt.pointShadowMatrix.value=X.state.pointShadowMatrix),W.numLightProbeGrids=_h(M.state.lightProbeGridArray),W.currentProgram=ee,W.uniformsList=null,ee}function cm(S,F,Y,W,X){let ht=Nt.get(S),At=ht.currentProgram.id+","+W+","+X,ft=ht.programVariants.get(At);return ft===void 0?(ft=ir(S,F,Y),ht.programVariants.set(At,ft)):(ht.currentProgram=ft,ht.uniformsList=null,ht.outputColorSpace=W,ht.toneMapping=X),ft}function yh(S){if(S.uniformsList===null){let F=S.currentProgram.getUniforms();S.uniformsList=Vs.seqWithValue(F.seq,S.uniforms)}return S.uniformsList}function vh(S,F){let Y=Nt.get(S);Y.outputColorSpace=F.outputColorSpace,Y.batching=F.batching,Y.batchingColor=F.batchingColor,Y.instancing=F.instancing,Y.instancingColor=F.instancingColor,Y.instancingMorph=F.instancingMorph,Y.skinning=F.skinning,Y.morphTargets=F.morphTargets,Y.morphNormals=F.morphNormals,Y.morphColors=F.morphColors,Y.morphTargetsCount=F.morphTargetsCount,Y.numClippingPlanes=F.numClippingPlanes,Y.numIntersection=F.numClipIntersection,Y.vertexAlphas=F.vertexAlphas,Y.vertexTangents=F.vertexTangents,Y.toneMapping=F.toneMapping}function um(S,F,Y,W,X){F.isScene!==!0&&(F=cn),Gt.resetTextureUnits();let ht=F.fog,At=W.isMeshStandardMaterial||W.isMeshLambertMaterial||W.isMeshPhongMaterial?F.environment:null,ft=et===null?P.outputColorSpace:et.isXRRenderTarget===!0?et.texture.colorSpace:ne.workingColorSpace,yt=W.isMeshStandardMaterial||W.isMeshLambertMaterial&&!W.envMap||W.isMeshPhongMaterial&&!W.envMap,It=C.get(W.envMap||At,yt),Ft=W.vertexColors===!0&&!!Y.attributes.color&&Y.attributes.color.itemSize===4,ee=!!Y.attributes.tangent&&(!!W.normalMap||W.anisotropy>0),Rt=!!Y.morphAttributes.position,$t=!!Y.morphAttributes.normal,Ee=!!Y.morphAttributes.color,fe=ei;W.toneMapped&&(et===null||et.isXRRenderTarget===!0)&&(fe=P.toneMapping);let he=Y.morphAttributes.position||Y.morphAttributes.normal||Y.morphAttributes.color,Xe=he!==void 0?he.length:0,Tt=Nt.get(W),$e=M.state.lights;if(Te===!0&&(xn===!0||S!==nt)){let ge=S===nt&&W.id===j;K.setState(W,S,ge)}let re=!1,Yi=!1;W.version===Tt.__version?Tt.needsLights&&Tt.lightsStateVersion!==$e.state.version||X.isBatchedMesh&&Tt.batching===!1||!X.isBatchedMesh&&Tt.batching===!0||X.isBatchedMesh&&Tt.batchingColor===!0&&X._colorsTexture===null||X.isBatchedMesh&&Tt.batchingColor===!1&&X._colorsTexture!==null||X.isInstancedMesh&&Tt.instancing===!1||!X.isInstancedMesh&&Tt.instancing===!0||X.isSkinnedMesh&&Tt.skinning===!1||!X.isSkinnedMesh&&Tt.skinning===!0||X.isInstancedMesh&&Tt.instancingColor===!0&&X.instanceColor===null||X.isInstancedMesh&&Tt.instancingColor===!1&&X.instanceColor!==null||X.isInstancedMesh&&Tt.instancingMorph===!0&&X.morphTexture===null||X.isInstancedMesh&&Tt.instancingMorph===!1&&X.morphTexture!==null||Tt.envMap!==It||W.fog===!0&&Tt.fog!==ht||Tt.numClippingPlanes!==void 0&&(Tt.numClippingPlanes!==K.numPlanes||Tt.numIntersection!==K.numIntersection)||Tt.vertexAlphas!==Ft||Tt.vertexTangents!==ee||Tt.morphTargets!==Rt||Tt.morphNormals!==$t||Tt.morphColors!==Ee||Tt.morphTargetsCount!==Xe||Tt.numLightProbeGrids!==_h(M.state.lightProbeGridArray)?re=!0:(Tt.outputColorSpace!==ft||Tt.toneMapping!==fe)&&(Yi=!0):(re=!0,Tt.__version=W.version);let qe=Tt.currentProgram;(re===!0||Yi===!0)&&(qe=Yi===!0?cm(W,F,X,ft,fe):ir(W,F,X),I&&W.isNodeMaterial&&I.onUpdateProgram(W,qe,Tt));let _a=!1,Ei=!1,ji=!1,se=qe.getUniforms(),Oe=Tt.uniforms;if(ct.useProgram(qe.program)&&(_a=!0,Ei=!0,ji=!0),W.id!==j&&(j=W.id,Ei=!0),_a||nt!==S){ct.buffers.depth.getReversed()&&S.reversedDepth!==!0&&(S._reversedDepth=!0,S.updateProjectionMatrix()),se.setValue(z,"projectionMatrix",S.projectionMatrix),se.setValue(z,"viewMatrix",S.matrixWorldInverse);let De=se.map.cameraPosition;De!==void 0&&De.setValue(z,Rn.setFromMatrixPosition(S.matrixWorld)),Me.logarithmicDepthBuffer&&se.setValue(z,"logDepthBufFC",2/(Math.log(S.far+1)/Math.LN2)),(W.isMeshPhongMaterial||W.isMeshToonMaterial||W.isMeshLambertMaterial||W.isMeshBasicMaterial||W.isMeshStandardMaterial||W.isShaderMaterial)&&se.setValue(z,"isOrthographic",S.isOrthographicCamera===!0),nt!==S&&(nt=S,Ei=!0,ji=!0)}if(Tt.needsLights&&($e.state.sunShadowMap.length>0&&se.setValue(z,"sunShadowMap",$e.state.sunShadowMap,Gt),$e.state.directionalShadowMap.length>0&&se.setValue(z,"directionalShadowMap",$e.state.directionalShadowMap,Gt),$e.state.spotShadowMap.length>0&&se.setValue(z,"spotShadowMap",$e.state.spotShadowMap,Gt),$e.state.pointShadowMap.length>0&&se.setValue(z,"pointShadowMap",$e.state.pointShadowMap,Gt)),X.isSkinnedMesh){se.setOptional(z,X,"bindMatrix"),se.setOptional(z,X,"bindMatrixInverse");let ge=X.skeleton;ge&&(ge.boneTexture===null&&ge.computeBoneTexture(),se.setValue(z,"boneTexture",ge.boneTexture,Gt))}X.isBatchedMesh&&(se.setOptional(z,X,"batchingTexture"),se.setValue(z,"batchingTexture",X._matricesTexture,Gt),se.setOptional(z,X,"batchingIdTexture"),se.setValue(z,"batchingIdTexture",X._indirectTexture,Gt),se.setOptional(z,X,"batchingColorTexture"),X._colorsTexture!==null&&se.setValue(z,"batchingColorTexture",X._colorsTexture,Gt));let In=Y.morphAttributes;if((In.position!==void 0||In.normal!==void 0||In.color!==void 0)&&N.update(X,Y,qe),(Ei||Tt.receiveShadow!==X.receiveShadow)&&(Tt.receiveShadow=X.receiveShadow,se.setValue(z,"receiveShadow",X.receiveShadow)),(W.isMeshStandardMaterial||W.isMeshLambertMaterial||W.isMeshPhongMaterial)&&W.envMap===null&&F.environment!==null&&(Oe.envMapIntensity.value=F.environmentIntensity),Oe.dfgLUT!==void 0&&(Oe.dfgLUT.value=Vy()),Ei){if(se.setValue(z,"toneMappingExposure",P.toneMappingExposure),Tt.needsLights&&hm(Oe,ji),ht&&W.fog===!0&&ot.refreshFogUniforms(Oe,ht),ot.refreshMaterialUniforms(Oe,W,_t,Lt,M.state.transmissionRenderTarget[S.id]),Tt.needsLights&&Tt.numLightProbeGrids>0){let ge=y,De=0;for(let qn of M.state.lightProbeGridArray)qn.texture!==null&&(ge.textures[De]=qn.texture,ge.min[De]=qn.boundingBox.min,ge.max[De]=qn.boundingBox.max,ge.resolution[De]=qn.resolution,ge.intensity[De]=qn.intensity,De++);for(let qn in ge)ge[qn].length=De;Oe.probesSH.value=ge.textures,Oe.probesMin.value=ge.min,Oe.probesMax.value=ge.max,Oe.probesResolution.value=ge.resolution,Oe.probesIntensity.value=ge.intensity}Vs.upload(z,yh(Tt),Oe,Gt)}if(W.isShaderMaterial&&W.uniformsNeedUpdate===!0&&(Vs.upload(z,yh(Tt),Oe,Gt),W.uniformsNeedUpdate=!1),W.isSpriteMaterial&&se.setValue(z,"center",X.center),se.setValue(z,"modelViewMatrix",X.modelViewMatrix),se.setValue(z,"normalMatrix",X.normalMatrix),se.setValue(z,"modelMatrix",X.matrixWorld),W.uniformsGroups!==void 0){let ge=W.uniformsGroups;for(let De=0,qn=ge.length;De<qn;De++){let bh=ge[De];pt.update(bh,qe),pt.bind(bh,qe)}}return qe}function hm(S,F){S.ambientLightColor.needsUpdate=F,S.sunLights.needsUpdate=F,S.sunLightShadows.needsUpdate=F,S.directionalLights.needsUpdate=F,S.directionalLightShadows.needsUpdate=F,S.pointLights.needsUpdate=F,S.pointLightShadows.needsUpdate=F,S.spotLights.needsUpdate=F,S.spotLightShadows.needsUpdate=F,S.rectAreaLights.needsUpdate=F,S.hemisphereLights.needsUpdate=F}function fm(S){return S.isMeshLambertMaterial||S.isMeshToonMaterial||S.isMeshPhongMaterial||S.isMeshStandardMaterial||S.isShadowMaterial||S.isShaderMaterial&&S.lights===!0}this.getActiveCubeFace=function(){return J},this.getActiveMipmapLevel=function(){return q},this.getRenderTarget=function(){return et},this.setRenderTargetTextures=function(S,F,Y){let W=Nt.get(S);W.__autoAllocateDepthBuffer=S.resolveDepthBuffer===!1,W.__autoAllocateDepthBuffer===!1&&(W.__useRenderToTexture=!1),Nt.get(S.texture).__webglTexture=F,Nt.get(S.depthTexture).__webglTexture=W.__autoAllocateDepthBuffer?void 0:Y,W.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(S,F){let Y=Nt.get(S);Y.__webglFramebuffer=F,Y.__useDefaultFramebuffer=F===void 0},this.setRenderTarget=function(S,F=0,Y=0){et=S,J=F,q=Y;let W=null,X=!1,ht=!1;if(S){let ft=Nt.get(S);if(ft.__useDefaultFramebuffer!==void 0){ct.bindFramebuffer(z.FRAMEBUFFER,ft.__webglFramebuffer),vt.copy(S.viewport),bt.copy(S.scissor),Kt=S.scissorTest,ct.viewport(vt),ct.scissor(bt),ct.setScissorTest(Kt),j=-1;return}else if(ft.__webglFramebuffer===void 0)Gt.setupRenderTarget(S);else if(ft.__hasExternalTextures)Gt.rebindTextures(S,Nt.get(S.texture).__webglTexture,Nt.get(S.depthTexture).__webglTexture);else if(S.depthBuffer){let Ft=S.depthTexture;if(ft.__boundDepthTexture!==Ft){if(Ft!==null&&Nt.has(Ft)&&(S.width!==Ft.image.width||S.height!==Ft.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Gt.setupDepthRenderbuffer(S)}}let yt=S.texture;(yt.isData3DTexture||yt.isDataArrayTexture||yt.isCompressedArrayTexture)&&(ht=!0);let It=Nt.get(S).__webglFramebuffer;S.isWebGLCubeRenderTarget?(Array.isArray(It[F])?W=It[F][Y]:W=It[F],X=!0):S.samples>0&&Gt.useMultisampledRTT(S)===!1?W=Nt.get(S).__webglMultisampledFramebuffer:Array.isArray(It)?W=It[Y]:W=It,vt.copy(S.viewport),bt.copy(S.scissor),Kt=S.scissorTest}else vt.copy(Dt).multiplyScalar(_t).round(),bt.copy(le).multiplyScalar(_t).round(),Kt=_e;if(Y!==0&&(W=L),ct.bindFramebuffer(z.FRAMEBUFFER,W)&&ct.drawBuffers(S,W),ct.viewport(vt),ct.scissor(bt),ct.setScissorTest(Kt),X){let ft=Nt.get(S.texture);z.framebufferTexture2D(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_CUBE_MAP_POSITIVE_X+F,ft.__webglTexture,Y)}else if(ht){let ft=F;for(let yt=0;yt<S.textures.length;yt++){let It=Nt.get(S.textures[yt]);z.framebufferTextureLayer(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0+yt,It.__webglTexture,Y,ft)}}else if(S!==null&&Y!==0){let ft=Nt.get(S.texture);z.framebufferTexture2D(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,ft.__webglTexture,Y)}j=-1};function Mh(S){let F=Nt.get(S);return(F.__readFormat!==S.format||F.__readType!==S.type)&&(F.__readFormat=S.format,F.__readType=S.type,F.__formatReadable=Me.textureFormatReadable(S.format),F.__typeReadable=Me.textureTypeReadable(S.type)),F}this.readRenderTargetPixels=function(S,F,Y,W,X,ht,At,ft=0){if(!(S&&S.isWebGLRenderTarget)){Ut("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let yt=Nt.get(S).__webglFramebuffer;if(S.isWebGLCubeRenderTarget&&At!==void 0&&(yt=yt[At]),Array.isArray(yt)&&(yt=yt[0]),yt){let It=ct.getBoundFramebuffer(z.READ_FRAMEBUFFER);ct.bindFramebuffer(z.READ_FRAMEBUFFER,yt);try{let Ft=S.textures[ft],ee=Ft.format,Rt=Ft.type;S.textures.length>1&&z.readBuffer(z.COLOR_ATTACHMENT0+ft);let $t=Mh(Ft);if($t.__formatReadable===!1){Ut("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if($t.__typeReadable===!1){Ut("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}F>=0&&F<=S.width-W&&Y>=0&&Y<=S.height-X&&z.readPixels(F,Y,W,X,at.convert(ee),at.convert(Rt),ht)}finally{ct.bindFramebuffer(z.READ_FRAMEBUFFER,It)}}},this.readRenderTargetPixelsAsync=async function(S,F,Y,W,X,ht,At,ft=0){if(!(S&&S.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let yt=Nt.get(S).__webglFramebuffer;if(S.isWebGLCubeRenderTarget&&At!==void 0&&(yt=yt[At]),Array.isArray(yt)&&(yt=yt[0]),yt)if(F>=0&&F<=S.width-W&&Y>=0&&Y<=S.height-X){let It=ct.getBoundFramebuffer(z.READ_FRAMEBUFFER);ct.bindFramebuffer(z.READ_FRAMEBUFFER,yt);let Ft=S.textures[ft],ee=Ft.format,Rt=Ft.type;S.textures.length>1&&z.readBuffer(z.COLOR_ATTACHMENT0+ft);let $t=Mh(Ft);if($t.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if($t.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Ee=z.createBuffer();z.bindBuffer(z.PIXEL_PACK_BUFFER,Ee),z.bufferData(z.PIXEL_PACK_BUFFER,ht.byteLength,z.STREAM_READ),z.readPixels(F,Y,W,X,at.convert(ee),at.convert(Rt),0),z.bindBuffer(z.PIXEL_PACK_BUFFER,null),ct.bindFramebuffer(z.READ_FRAMEBUFFER,It);let fe=z.fenceSync(z.SYNC_GPU_COMMANDS_COMPLETE,0);return z.flush(),await Uf(z,fe,4),z.bindBuffer(z.PIXEL_PACK_BUFFER,Ee),z.getBufferSubData(z.PIXEL_PACK_BUFFER,0,ht),z.bindBuffer(z.PIXEL_PACK_BUFFER,null),z.deleteBuffer(Ee),z.deleteSync(fe),ht}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(S,F=null,Y=0){let W=Math.pow(2,-Y),X=Math.floor(S.image.width*W),ht=Math.floor(S.image.height*W),At=F!==null?F.x:0,ft=F!==null?F.y:0;Gt.setTexture2D(S,0),ct.activeTexture(z.TEXTURE0),z.copyTexSubImage2D(z.TEXTURE_2D,Y,0,0,At,ft,X,ht),ct.unbindTexture()},this.copyTextureToTexture=function(S,F,Y=null,W=null,X=0,ht=0){let At,ft,yt,It,Ft,ee,Rt,$t,Ee,fe=S.isCompressedTexture?S.mipmaps[ht]:S.image;if(Y!==null)At=Y.max.x-Y.min.x,ft=Y.max.y-Y.min.y,yt=Y.isBox3?Y.max.z-Y.min.z:1,It=Y.min.x,Ft=Y.min.y,ee=Y.isBox3?Y.min.z:0;else{let se=Math.pow(2,-X);At=Math.floor(S.width*se),ft=Math.floor(S.height*se),S.isDataArrayTexture?yt=fe.depth:S.isData3DTexture?yt=Math.floor(fe.depth*se):yt=1,It=0,Ft=0,ee=0}W!==null?(Rt=W.x,$t=W.y,Ee=W.z):(Rt=0,$t=0,Ee=0);let he=at.convert(F.format),Xe=at.convert(F.type),Tt;F.isData3DTexture?(Gt.setTexture3D(F,0),Tt=z.TEXTURE_3D):F.isDataArrayTexture||F.isCompressedArrayTexture?(Gt.setTexture2DArray(F,0),Tt=z.TEXTURE_2D_ARRAY):(Gt.setTexture2D(F,0),Tt=z.TEXTURE_2D),ct.activeTexture(z.TEXTURE0),ct.pixelStorei(z.UNPACK_FLIP_Y_WEBGL,F.flipY),ct.pixelStorei(z.UNPACK_PREMULTIPLY_ALPHA_WEBGL,F.premultiplyAlpha),ct.pixelStorei(z.UNPACK_ALIGNMENT,F.unpackAlignment);let $e=ct.getParameter(z.UNPACK_ROW_LENGTH),re=ct.getParameter(z.UNPACK_IMAGE_HEIGHT),Yi=ct.getParameter(z.UNPACK_SKIP_PIXELS),qe=ct.getParameter(z.UNPACK_SKIP_ROWS),_a=ct.getParameter(z.UNPACK_SKIP_IMAGES);ct.pixelStorei(z.UNPACK_ROW_LENGTH,fe.width),ct.pixelStorei(z.UNPACK_IMAGE_HEIGHT,fe.height),ct.pixelStorei(z.UNPACK_SKIP_PIXELS,It),ct.pixelStorei(z.UNPACK_SKIP_ROWS,Ft),ct.pixelStorei(z.UNPACK_SKIP_IMAGES,ee);let Ei=S.isDataArrayTexture||S.isData3DTexture,ji=F.isDataArrayTexture||F.isData3DTexture;if(S.isDepthTexture){let se=Nt.get(S),Oe=Nt.get(F),In=Nt.get(se.__renderTarget),ge=Nt.get(Oe.__renderTarget);ct.bindFramebuffer(z.READ_FRAMEBUFFER,In.__webglFramebuffer),ct.bindFramebuffer(z.DRAW_FRAMEBUFFER,ge.__webglFramebuffer);for(let De=0;De<yt;De++)Ei&&(z.framebufferTextureLayer(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,Nt.get(S).__webglTexture,X,ee+De),z.framebufferTextureLayer(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,Nt.get(F).__webglTexture,ht,Ee+De)),z.blitFramebuffer(It,Ft,It+At,Ft+ft,Rt,$t,Rt+At,$t+ft,z.DEPTH_BUFFER_BIT,z.NEAREST);ct.bindFramebuffer(z.READ_FRAMEBUFFER,null),ct.bindFramebuffer(z.DRAW_FRAMEBUFFER,null)}else if(X!==0||S.isRenderTargetTexture||Nt.has(S)){let se=Nt.get(S),Oe=Nt.get(F);ct.bindFramebuffer(z.READ_FRAMEBUFFER,O),ct.bindFramebuffer(z.DRAW_FRAMEBUFFER,G);for(let In=0;In<yt;In++)Ei?z.framebufferTextureLayer(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,se.__webglTexture,X,ee+In):z.framebufferTexture2D(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,se.__webglTexture,X),ji?z.framebufferTextureLayer(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,Oe.__webglTexture,ht,Ee+In):z.framebufferTexture2D(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,Oe.__webglTexture,ht),X!==0?z.blitFramebuffer(It,Ft,It+At,Ft+ft,Rt,$t,Rt+At,$t+ft,z.COLOR_BUFFER_BIT,z.NEAREST):ji?z.copyTexSubImage3D(Tt,ht,Rt,$t,Ee+In,It,Ft,At,ft):z.copyTexSubImage2D(Tt,ht,Rt,$t,It,Ft,At,ft);ct.bindFramebuffer(z.READ_FRAMEBUFFER,null),ct.bindFramebuffer(z.DRAW_FRAMEBUFFER,null)}else ji?S.isDataTexture||S.isData3DTexture?z.texSubImage3D(Tt,ht,Rt,$t,Ee,At,ft,yt,he,Xe,fe.data):F.isCompressedArrayTexture?z.compressedTexSubImage3D(Tt,ht,Rt,$t,Ee,fe.width,fe.height,yt,he,fe.data):z.texSubImage3D(Tt,ht,Rt,$t,Ee,At,ft,yt,he,Xe,fe):S.isDataTexture?z.texSubImage2D(z.TEXTURE_2D,ht,Rt,$t,At,ft,he,Xe,fe.data):S.isCompressedTexture?z.compressedTexSubImage2D(z.TEXTURE_2D,ht,Rt,$t,fe.width,fe.height,he,fe.data):z.texSubImage2D(z.TEXTURE_2D,ht,Rt,$t,At,ft,he,Xe,fe);ct.pixelStorei(z.UNPACK_ROW_LENGTH,$e),ct.pixelStorei(z.UNPACK_IMAGE_HEIGHT,re),ct.pixelStorei(z.UNPACK_SKIP_PIXELS,Yi),ct.pixelStorei(z.UNPACK_SKIP_ROWS,qe),ct.pixelStorei(z.UNPACK_SKIP_IMAGES,_a),ht===0&&F.generateMipmaps===!0&&F.mipmapsAutoUpdate===!0&&z.generateMipmap(Tt),ct.unbindTexture()},this.initRenderTarget=function(S){Nt.get(S).__webglFramebuffer===void 0&&Gt.setupRenderTarget(S)},this.initTexture=function(S){S.isCubeTexture?Gt.setTextureCube(S,0):S.isData3DTexture?Gt.setTexture3D(S,0):S.isDataArrayTexture||S.isCompressedArrayTexture?Gt.setTexture2DArray(S,0):Gt.setTexture2D(S,0),ct.unbindTexture()},this.resetState=function(){J=0,q=0,et=null,ct.reset(),dt.reset()},typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return bn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=ne._getDrawingBufferColorSpace(t),e.unpackColorSpace=ne._getUnpackColorSpace()}};var Tu=new Map,bd=()=>Tu.clear(),ls=(i,t)=>{let e=Tu.get(i);return e||(e=t(),e.index&&(e=e.toNonIndexed()),Tu.set(i,e)),e};function vd(i,t,e,n){let s=i/2,r=t/2,a=e/2,o=[],l=[];n=Math.min(n,s*.9,r*.9,a*.9);let c=(d,p,v,m)=>[p*(d===0?s:s-n),v*(d===1?r:r-n),m*(d===2?a:a-n)],u=(d,p,v)=>{let m=[p[0]-d[0],p[1]-d[1],p[2]-d[2]],g=[v[0]-d[0],v[1]-d[1],v[2]-d[2]],_=[m[1]*g[2]-m[2]*g[1],m[2]*g[0]-m[0]*g[2],m[0]*g[1]-m[1]*g[0]],E=Math.hypot(..._)||1;if(_=_.map(y=>y/E),_[0]*(d[0]+p[0]+v[0])+_[1]*(d[1]+p[1]+v[1])+_[2]*(d[2]+p[2]+v[2])<0){let y=p;p=v,v=y,_=_.map(T=>-T)}o.push(...d,...p,...v),l.push(..._,..._,..._)},h=(d,p,v,m)=>{u(d,p,v),u(d,v,m)};for(let d of[-1,1])h(c(0,d,-1,-1),c(0,d,1,-1),c(0,d,1,1),c(0,d,-1,1)),h(c(1,-1,d,-1),c(1,1,d,-1),c(1,1,d,1),c(1,-1,d,1)),h(c(2,-1,-1,d),c(2,1,-1,d),c(2,1,1,d),c(2,-1,1,d));for(let d of[-1,1])for(let p of[-1,1]){h(c(0,d,p,-1),c(0,d,p,1),c(1,d,p,1),c(1,d,p,-1)),h(c(0,d,-1,p),c(0,d,1,p),c(2,d,1,p),c(2,d,-1,p)),h(c(1,-1,d,p),c(1,1,d,p),c(2,1,d,p),c(2,-1,d,p));for(let v of[-1,1])u(c(0,d,p,v),c(1,d,p,v),c(2,d,p,v))}let f=new be;return f.setAttribute("position",new Vt(o,3)),f.setAttribute("normal",new Vt(l,3)),f}var Au=new oe,Md=new zt,Fe=new V,Hy=new V,Wy=new wn,Xy=new Un,Gi=new Et,qy=new V(1,1,1),Pt=class{constructor(){this.p=[],this.n=[],this.c=[]}add(t,e,n=0,s=0,r=0,a=0,o=0,l=0,c=0,u=qy){Au.compose(Fe.set(n,s,r),Wy.setFromEuler(Xy.set(a,o,l)),Hy.copy(u)),Md.getNormalMatrix(Au);let h=t.attributes.position,f=t.attributes.normal;Gi.set(e);let d=1e9,p=-1e9;if(c)for(let v=0;v<h.count;v++){let m=h.getY(v);m<d&&(d=m),m>p&&(p=m)}for(let v=0;v<h.count;v++){let m=c?1-c*(1-(h.getY(v)-d)/(p-d||1)):1;Fe.fromBufferAttribute(h,v).applyMatrix4(Au),this.p.push(Fe.x,Fe.y,Fe.z),Fe.fromBufferAttribute(f,v).applyMatrix3(Md).normalize(),this.n.push(Fe.x,Fe.y,Fe.z),this.c.push(Gi.r*m,Gi.g*m,Gi.b*m)}return this}box(t,e,n,s,r,a,o,l=.15,c=0,u=0){return this.add(ls(`c${r},${a},${o},${l}`,()=>l?vd(r,a,o,l):new Fn(r,a,o)),t,e,n,s,0,c,0,u)}rbox(t,e,n,s,r,a,o,l,c,u,h){return this.add(ls(`c${r},${a},${o},${l}`,()=>l?vd(r,a,o,l):new Fn(r,a,o)),t,e,n,s,c,u,h)}cyl(t,e,n,s,r,a,o,l=10,c=0,u=0,h=0){return this.add(ls(`y${r},${a},${o},${l}`,()=>new Ni(r,a,o,l)),t,e,n,s,c,u,h)}cone(t,e,n,s,r,a,o=8,l=0){return this.add(ls(`k${r},${a},${o}`,()=>new ns(r,a,o)),t,e,n,s,0,l,0)}ball(t,e,n,s,r,a=1,o=1){return this.add(ls(`i${r},${a}`,()=>new On(r,a)),t,e,n,s,0,0,0,0,Yy.set(1,o,1))}dome(t,e,n,s,r,a=12){return this.add(ls(`d${r},${a}`,()=>new vi(r,a,4,0,Math.PI*2,0,Math.PI/2)),t,e,n,s)}torus(t,e,n,s,r,a,o=0,l=0,c=Math.PI*2,u=12){return this.add(ls(`t${r},${a},${c},${u}`,()=>new Bn(r,a,5,u,c)),t,e,n,s,o,l,0)}tri(t,e,n,s){let r=n[0]-e[0],a=n[1]-e[1],o=n[2]-e[2],l=s[0]-e[0],c=s[1]-e[1],u=s[2]-e[2];Fe.set(a*u-o*c,o*l-r*u,r*c-a*l).normalize(),this.p.push(...e,...n,...s),this.n.push(Fe.x,Fe.y,Fe.z,Fe.x,Fe.y,Fe.z,Fe.x,Fe.y,Fe.z),Gi.set(t);for(let h=0;h<3;h++)this.c.push(Gi.r,Gi.g,Gi.b);return this}quad(t,e,n,s,r){return this.tri(t,e,n,s).tri(t,e,s,r)}geometry(t){let e=new be;if(e.setAttribute("position",new Vt(this.p,3)),t)e.setAttribute("normal",new Vt(this.n,3)),e.setAttribute("color",new Vt(this.c,3));else{let n=this.p.length/3,s=new Int8Array(n*4),r=new Uint16Array(n*3);for(let a=0;a<n;a++)for(let o=0;o<3;o++)s[a*4+o]=Math.round(this.n[a*3+o]*127),r[a*3+o]=Math.round(Math.min(1,this.c[a*3+o])*65535);e.setAttribute("normal",new yr(s,4,!0)),e.setAttribute("color",new ts(r,3,!0))}return e.computeBoundingSphere(),e}},Yy=new V;function Sl(i=.62,t=.3,e=.24){let n=new Pt,s=[];for(let r=0;r<10;r++){let a=r*Math.PI/5,o=r%2?t:i;s.push([Math.sin(a)*o,Math.cos(a)*o])}for(let r=0;r<10;r++){let[a,o]=s[r],[l,c]=s[(r+1)%10],u=r%2?"#ffd21f":"#ffe566";n.tri(u,[0,0,e],[l,c,0],[a,o,0]),n.tri(u,[0,0,-e],[a,o,0],[l,c,0])}return n.geometry()}var cs=17,Vi=6;var Xs=33,Ad=32.55,ri={x:0,z:-27},Zr={x:cs,z:2,half:3.2},Si,Eu,Al,Yr=i=>new en({transparent:!0,vertexColors:!0,...i});function jr(i,t,e,n,s,r,a){Al.push({x0:t-n/2,x1:t+n/2,z0:e-s/2,z1:e+s/2,y0:r,y1:a,o:1,parts:i})}var We=(i,t,e,n,s,r=0,a=!0)=>{Si.push({x0:i-e/2,x1:i+e/2,z0:t-n/2,z1:t+n/2,y0:r,y1:s,cam:a})},Td=[{x:-13,z:-27.6,r:6.5,say:"Itu bus wisata!",text:"\u{1F68C} Bus!"},{x:13.2,z:-27.6,r:6.5,say:"Itu mobil pemadam kebakaran!",text:"\u{1F692} Pemadam!"},{x:-26.5,z:26.5,r:7,say:"Itu ekskavator! Tukang keruk tanah.",text:"\u{1F69C} Ekskavator!"}],Tl=[[0,4,0],[-5,-1,0],[8,-9.4,1.35],[0,-12,0],[11,-17,0],[-17,-2,0],[-8,8,.45],[9,17,0],[17,-9,0],[-5.5,-22,0]];function jy(i=12){let t=[],e=cs-Vi,n=[[e,e,0],[-e,e,1],[-e,-e,2],[e,-e,3]];for(let[s,r,a]of n)for(let o=0;o<=i;o++){let l=(a+o/i)*Math.PI/2;t.push([s+Math.cos(l)*Vi,r+Math.sin(l)*Vi,Math.cos(l),Math.sin(l)])}return t}function wl(i,t,e,n,s,r){for(let a=0;a<e.length;a++){let[o,l,c,u]=e[a],[h,f,d,p]=e[(a+1)%e.length];i.quad(t,[o+c*n,r,l+u*n],[h+d*n,r,f+p*n],[h+d*s,r,f+p*s],[o+c*s,r,l+u*s])}}function Sd(i,t,e,n,s,r,a){let o=[],l=e-n;[[l,l,0],[-l,l,1],[-l,-l,2],[l,-l,3]].forEach(([c,u,h])=>{for(let f=0;f<=4;f++){let d=(h+f/4)*Math.PI/2;o.push([c+Math.cos(d)*n,u+Math.sin(d)*n])}});for(let c=0;c<o.length;c++){let[u,h]=o[c],[f,d]=o[(c+1)%o.length];i.tri(t,[0,r,0],[f,r,d],[u,r,h]),i.quad(a,[u,s,h],[u,r,h],[f,r,d],[f,s,d])}}function Zy(){let i=[],t=[];return{add(e,n,s,r,a=.07){let o=e-s/2,l=e+s/2,c=n-r/2,u=n+r/2;i.push(o,a,c,o,a,u,l,a,u,o,a,c,l,a,u,l,a,c),t.push(0,1,0,0,1,0,0,1,1,0,1,1)},mesh(e){let n=new be;n.setAttribute("position",new Vt(i,3)),n.setAttribute("uv",new Vt(t,2));let s=new Xt(n,new pe({map:e,transparent:!0,depthWrite:!1,opacity:.34}));return s.renderOrder=1,s}}}function Jy(){let i=document.createElement("canvas");i.width=512,i.height=256;let t=i.getContext("2d"),e=(a,o)=>{t.save(),t.translate(a%4*128,Math.floor(a/4)*128),t.fillStyle="#fff",t.beginPath(),t.arc(64,64,62,0,7),t.fill(),t.fillStyle=o,t.beginPath(),t.arc(64,64,54,0,7),t.fill()},n=(a,o,l,c)=>{t.fillStyle=a,t.beginPath(),t.arc(o,l,c,0,7),t.fill()},s=(a,...o)=>{t.fillStyle=a,t.beginPath();for(let l=0;l<o.length;l+=2)t.lineTo(o[l],o[l+1]);t.fill()};e(0,"#ffb347"),n("#c9762c",46,70,22),n("#c9762c",82,70,22),n("#e59a45",64,60,27),t.fillStyle="#c9762c",t.fillRect(44,70,40,22),t.restore(),e(1,"#7fd8f0"),s("#d9923b",44,66,84,66,64,108),n("#ff7aa8",64,52,23),n("#fff3a8",64,33,16),n("#e8364f",64,17,7),t.restore(),e(2,"#7ed957"),n("#fff",64,64,34),s("#24486b",64,48,80,60,74,79,54,79,48,60),t.restore(),e(3,"#c99cf5");for(let a=0;a<6;a++)n("#fff",64+Math.cos(a)*24,64+Math.sin(a)*24,17);n("#ffd21f",64,64,17),t.restore(),e(4,"#2f9bff"),s("#fff",64,20,88,70,40,70),n("#fff",64,74,25),n("#bfe6ff",55,74,8),t.restore(),e(5,"#8c7ae6"),t.fillStyle="#e8364f",t.fillRect(24,62,80,24),s("#e8364f",40,62,50,40,80,40,92,62),n("#223",44,88,11),n("#223",86,88,11),t.fillStyle="#cfeeff",t.fillRect(52,46,26,16),t.restore(),e(6,"#1f2a6b"),s("#fff",64,14,82,46,82,86,46,86,46,46),n("#35b4ff",64,52,11),s("#ff5a4f",46,66,28,96,46,88),s("#ff5a4f",82,66,100,96,82,88),s("#ffb400",52,90,76,90,64,118),t.restore(),e(7,"#ff8fab"),n("#fff",48,52,19),n("#fff",80,52,19),s("#fff",31,61,97,61,64,100),t.restore();let r=new _i(i);return r.colorSpace=Ve,r.anisotropy=4,r}function Ed(){let i=[],t=[];return{add(e,n,s,r,a,o){let l=Math.cos(o)*a/2,c=-Math.sin(o)*a/2,u=e%4/4,h=1-Math.floor(e/4)/2,f=h-.5,d=u+.25;i.push(n-l,s-a/2,r-c,n+l,s-a/2,r+c,n+l,s+a/2,r+c,n-l,s-a/2,r-c,n+l,s+a/2,r+c,n-l,s+a/2,r-c),t.push(u,f,d,f,d,h,u,f,d,h,u,h)},mesh(e){let n=new be;return n.setAttribute("position",new Vt(i,3)),n.setAttribute("uv",new Vt(t,2)),new Xt(n,new pe({map:e,alphaTest:.5,side:an}))}}}function $y(i,t,e,n,s,r,a,o,l,c){let u=r*Math.PI/2,h=Math.sin(u),f=Math.cos(u),d=(_,E)=>[n+_*f+E*h,s-_*h+E*f],p=(_,E,y,T,M,x,A,k=.08,P=0)=>{let[B,I]=d(E,T);i.box(_,B,y,I,M,x,A,k,u,P)};We(n,s,6,6,l+1.6);let v=c!=null&&c!==7;Eu.push({x0:n-3.4,x1:n+3.4,z0:s-3.4,z1:s+3.4,y0:l,y1:l+(v?1.7:2.3),cam:!0}),t.add(n+.7,s+.7,9.4,9.4),p("#c9b9a6",0,.2,0,6.2,.4,6.2,.1),p(a,0,l/2+.2,0,5.8,l,5.8,.28,.22);let m=c==null||c===7;if(m){let _=l+.2,E=_+2,y=3.35,T=(M,x,A)=>{let[k,P]=d(M,A);return[k,x,P]};i.quad(o,T(-y,_,y),T(y,_,y),T(y,E,0),T(-y,E,0)),i.quad(o,T(y,_,-y),T(-y,_,-y),T(-y,E,0),T(y,E,0)),i.tri(a,T(y-.45,_,y-.2),T(y-.45,_,-y+.2),T(y-.45,E-.12,0)),i.tri(a,T(-y+.45,_,-y+.2),T(-y+.45,_,y-.2),T(-y+.45,E-.12,0)),p("#fff",0,E,0,6.8,.22,.35,.08),p("#fff",0,_+.02,y-.05,6.8,.2,.2,0),p("#fff",0,_+.02,-y+.05,6.8,.2,.2,0),p("#b5654a",1.8,l+1.5,-1.3,.7,1.4,.7,.1)}else{p(o,0,l+.4,0,6.4,.45,6.4,.18),p("#fff",0,l+.8,0,4.6,.4,4.6,.15),p(o,-1,l+1.25,-1,1.5,.6,1.5,.15);let _=new Pt;for(let x=0;x<6;x++){let[A,k]=d(-2.25+x*.9,3.3);_.rbox(x%2?"#fff":o,A,2.45,k,.9,.14,1.3,0,.34,u,0)}let[E,y]=d(0,3.3);jr([new Xt(_.geometry(),Yr())],E,y,r%2?1.4:5.4,r%2?5.4:1.4,2.1,2.8);let[T,M]=d(0,3.08);e.add(c,T,l-.25,M,1.7,u)}p("#fff",0,1.15,2.9,1.5,2.1,.14,.06),p(o,0,1.08,2.97,1.2,1.9,.12,.1),p("#ffd84d",.35,1.05,3.06,.16,.16,.1,.04);let g=(_,E,y,T)=>{let M=T?.14:1.25,x=T?1.25:.14,A=T?Math.sign(_)*.04:0,k=T?0:Math.sign(y)*.04;p("#fff",_,E,y,M,1.2,x,0),p("#8fd4f5",_+A,E,y+k,T?.12:.98,.94,T?.98:.12,0),p("#fff",_+A*1.6,E,y+k*1.6,T?.1:.08,.94,T?.08:.1,0),p(o,_+A*2,E-.7,y+k*2,T?.3:1.4,.16,T?1.4:.3,0)};for(let _ of[-1.85,1.85])g(_,1.5,2.9,!1);if(l>3.6)for(let _ of[-1.6,1.6])m&&g(_,3.3,2.9,!1),g(_,3.3,-2.9,!1);for(let _ of[-1.4,1.4])g(2.9,1.7,_,!0),g(-2.9,1.7,_,!0);g(-1.4,1.6,-2.9,!1),g(1.4,1.6,-2.9,!1);for(let _ of[-2.45,2.45]){let[E,y]=d(_,3.3);i.box("#c9693f",E,.3,y,.55,.5,.55,.1),i.ball("#3fb65a",E,.72,y,.36,0),i.ball(_<0?"#ff6b9d":"#ffd21f",E,1,y,.16,0)}}function wd(i,t,e,n,s=1){let r=new Pt;if(r.cyl("#9a6236",t,.9*s,e,.22*s,.3*s,1.8*s,7),n===1)r.cone("#2e9e57",t,2.3*s,e,1.3*s,1.7*s,8),r.cone("#3fbb66",t,3.15*s,e,1*s,1.5*s,8,.4),r.cone("#57cf74",t,3.9*s,e,.66*s,1.1*s,8);else{let a=n===2?["#ff8fb6","#ffa9c8","#ff77a4"]:["#46b64f","#62c95a","#36a548"];r.ball(a[0],t,2.4*s,e,1.15*s,1),r.ball(a[1],t+.5*s,3.05*s,e+.2*s,.75*s,0),r.ball(a[2],t-.6*s,2.75*s,e-.3*s,.68*s,0)}We(t,e,.7,.7,3.8*s,0,!1),jr([new Xt(r.geometry(),Yr())],t,e,2.5*s,2.5*s,0,4.4*s),i.add(t+.4,e+.4,3.6*s,3.6*s)}function Ky(i,t){let e={};We(-13,-27.6,7,3,3.2),e.bus=Si[Si.length-1],We(13.2,-27.6,6.9,3,3.3),e.pemadam=Si[Si.length-1];let n=-26.5,s=26.5;return We(n+.2,s,5.2,3.2,3.4),e.ekskavator=Si[Si.length-1],i.cone("#c98d52",n+1.2,.7,s-3,1.5,1.4,9),We(n+1.2,s-3,2.2,2.2,1.3),e}function Qy(i,t){let e=(n,s,r,a,o)=>{i.box(o,n,a/2,s,r,a,2.4,.12,0,.18),i.box("#fff",n,a+.015,s,r-.7,.03,1.7,0),We(n,s,r,2.4,a,0,!1),t.add(n+.3,s+.3,r+1.4,3.8)};e(3.6,-9.4,2.2,.45,"#35b4ff"),e(5.8,-9.4,2.2,.9,"#7ed957"),e(8.2,-9.4,2.6,1.35,"#ff7aa8"),e(-8,8,2.4,.45,"#ffb347"),[[-9.6,5.4,"#c99cf5"],[3,-6.4,"#ffd23f"]].forEach(([n,s,r])=>{i.cyl(r,n,.18,s,.9,1,.36,12),We(n,s,1.5,1.5,.36,0,!1)})}function tv(i,t){i.cyl("#e9eef7",-8,.35,-7.5,2.3,2.5,.7,16),i.cyl("#5ecbf5",-8,.72,-7.5,1.95,1.95,.06,16),i.torus("#fff",-8,.72,-7.5,2.15,.16,Math.PI/2,0,Math.PI*2,16),i.cyl("#e9eef7",-8,1.3,-7.5,.3,.45,1.2,8),i.cyl("#e9eef7",-8,1.95,-7.5,.95,.55,.3,12),i.ball("#9fe3ff",-8,2.4,-7.5,.42,1,1.4),We(-8,-7.5,4.4,4.4,.8,0,!1),t.add(-8,-7.5,6.4,6.4)}function ev(i){let{x:t,z:e,half:n}=Zr,s=new Pt,r={"-3.5":new Pt,"3.5":new Pt},a=Ed();for(let l of[-3.5,3.5]){let c=r[l];c.box("#2f9bff",t+l,1.9,e,.8,3.8,n*2,.2,0,.2);for(let u=-2;u<=2;u+=2)c.box("#fff",t+l,2.2,e+u*1.2,.9,1.3,.6,.15);We(t+l,e,.8,n*2,3.8,0,!1);for(let u=0;u<4;u++)c.cyl(u%2?"#ff6b9d":"#ffd23f",t+l*.84,.6+u*.55,e,.32,.32,.5,9)}s.box("#fff",t,4.15,e,8,.7,n*2+.4,.28),s.box("#2f9bff",t,4.55,e,7,.25,n*2-.6,.1);for(let l=0;l<7;l++)s.ball(l%2?"#fff":"#cdeeff",t-2.8+l*.93,4.95,e+(l%3-1)*.7,.5+l%3*.16,0);for(let l=0;l<9;l++)s.box(l%2?"#35b4ff":"#bfe9ff",t-2.8+l*.7,3.45,e,.3,.7,.12,0);for(let l=-2;l<=2;l+=2)s.box("#fffbe0",t,3.77,e+l*1.1,5.6,.08,.7,0);a.add(4,t,5.2,e+n+.25,2,0),a.add(4,t,5.2,e-n-.25,2,Math.PI);let o=a.mesh(i);o.material.transparent=!0,jr([new Xt(s.geometry(),Yr()),o],t,e,8,n*2+.6,3.3,6.2);for(let l of[-3.5,3.5])jr([new Xt(r[l].geometry(),Yr())],t+l,e,1.3,n*2,0,3.4)}function nv(i,t,e){i.box("#8c7ae6",26.6,1.8,26.6,5.6,3.6,5.6,.3,0,.2),i.box("#5b48bd",26.6,3.8,26.6,6.2,.45,6.2,.18),i.box("#fff",26.6-2.85,1.45,26.6,.12,2.9,3.9,0);for(let r=0;r<6;r++)i.box("#c9d3e6",26.6-2.93,.35+r*.43,26.6,.06,.36,3.5,0);e.add(5,26.6-2.98,3.5,26.6,1.4,-Math.PI/2),We(26.6,26.6,5.8,5.8,4.1),t.add(26.6+.6,26.6+.6,9,9);for(let r=0;r<3;r++)i.torus("#2b3346",21.8,.24+r*.36,28.6,.5,.2,Math.PI/2);We(21.8,28.6,1.3,1.3,1.1,0,!1)}function iv(i,t,e){let{x:n,z:s}=ri;i.cyl("#c6cfe0",n,.1,s,5.6,5.9,.2,24),i.cyl("#8b96ad",n,.21,s,4.2,4.2,.04,24),i.cyl("#ffd23f",n,.235,s,3.1,3.1,.03,24),i.cyl("#6c7791",n,.255,s,2.5,2.5,.02,24);for(let l=0;l<8;l++){let c=l*Math.PI/4;i.ball(l%2?"#ff5a4f":"#fff6a8",n+Math.cos(c)*4.9,.3,s+Math.sin(c)*4.9,.22,0)}let r=n-3.6,a=s-3,o=new Pt;for(let l=0;l<6;l++){let c=l%2?"#fff":"#ff5a4f",u=.9+l*1.7;for(let[h,f]of[[-.6,-.6],[.6,-.6],[-.6,.6],[.6,.6]])o.box(c,r+h,u,a+f,.24,1.7,.24,0);o.box(c,r,u+.85,a,1.5,.16,1.5,0),o.rbox(c,r,u,a+.62,.1,2,.1,0,0,0,l%2?.65:-.65)}o.box("#ffd23f",r,11.3,a,1.9,.4,1.9,.12),o.ball("#ff5a4f",r,11.9,a,.38,1),o.rbox("#c6cfe0",r+1.6,6,a+1.3,3,.2,.5,0,0,-.7,0),We(r,a,1.8,1.8,11.5,0,!1),jr([new Xt(o.geometry(),Yr())],r+.4,a+.3,3,2.6,0,12.3);for(let l of[6.6])i.cyl("#8a5a32",l,1,s+4.5,.15,.15,2,6),e.add(6,l,2.6,s+4.5,1.8,0),We(l,s+4.5,.5,.5,3,0,!1);t.add(n+1,s+.5,8,8,.29)}function Rd(i,t){Si=[],Eu=[],Al=[];let e=new Pt,n=Zy(),s=Ed(),r=new ce;Sd(e,"#ffe3a1",33.8,3,-1.6,-.05,"#e9b869"),Sd(e,"#8ed65c",32.6,2.2,-.1,0,"#6cb845");for(let I=0;I<70;I++){let L=I*37.7%60-30,O=(I*23.3+I*I*1.7)%60-30,G=1.4+I%4*.6;e.cyl(I%2?"#9ee06a":"#82cd52",L,.002+I%5*.001,O,G,G,.01,7)}let a=jy();wl(e,"#dcd6cc",a,-4.4,4.4,.02),wl(e,"#6d7890",a,-3,3,.035),wl(e,"#fff",a,2.68,2.86,.045),wl(e,"#fff",a,-2.86,-2.68,.045);for(let I=-9;I<=9;I+=3)for(let L of[-cs,cs])e.box("#ffe066",I,.048,L,1.4,.012,.22,0),e.box("#ffe066",L,.048,I,.22,.012,1.4,0);for(let I=0;I<4;I++)for(let L=1;L<6;L+=2){let O=(I+L/6)*Math.PI/2,G=cs-Vi,J=[G,-G,-G,G][I],q=[G,G,-G,-G][I];e.box("#ffe066",J+Math.cos(O)*Vi,.048,q+Math.sin(O)*Vi,.22,.012,1.2,0,-O)}for(let I=-2;I<=2;I++)e.box("#fff",0,.05,17+I*1.12,3.4,.014,.55,0);e.box("#f3d9a4",0,.02,0,2.6,.016,28,0),e.box("#f3d9a4",0,.025,1,28,.016,2.6,0),e.cyl("#f3d9a4",0,.03,1,3.2,3.2,.016,20),e.box("#f3d9a4",0,.02,-21.3,3.2,.016,2,0),e.box("#b9c3d8",4.2,.04,6,4.2,.016,5.6,0);for(let I of[2.3,6.1])e.box("#fff",I,.052,6,.18,.012,5,0);s.add(5,8.2,2.3,3.5,1.5,-.3),e.cyl("#8a5a32",8.2,.8,3.45,.12,.12,1.6,6),We(8.2,3.45,.4,.4,2,0,!1),[[-26,-16,1,"#ffd36b","#e8575f",4.4,null],[-26,-5,1,"#8fd3f4","#2f80ed",3.6,0],[-26,6,1,"#ffb3c6","#a45cf0",4.6,7],[-26,16.2,1,"#b8e986","#2e9e57",3.4,2],[26,-16,3,"#c9b3ff","#6c4fd1",3.6,1],[26,-5,3,"#ffcf9e","#e2673a",4.6,null],[26,6.5,3,"#9ee8d0","#12998a",3.5,3],[26,16.4,3,"#fff1a8","#f08c2b",4.4,null],[-15.5,27,2,"#ff9d8a","#c9405a",3.6,0],[-5,27,2,"#a9dcff","#4466cc",4.4,null],[5.5,27,2,"#ffe08a","#e8364f",3.5,1],[15.5,27,2,"#d5f0a0","#c46b2e",4.5,null]].forEach(I=>$y(e,n,s,...I));let l=Jy(),c=Ky(e,n);Qy(e,n),tv(e,n),ev(l),nv(e,n,s),iv(e,n,s),[[-11.3,-12,0],[11.6,-3.4,1],[-11.5,11.5,2],[11.5,11.5,0],[-11.5,2,1],[11.5,-13,2]].forEach(([I,L,O])=>wd(n,I,L,O)),[[-27.5,-27.5,0],[27.5,-27.5,0],[22.5,-27.5,1],[-22,-28,1],[-31,.5,1],[31,.5,2],[28.5,-22.5,1],[-28.5,-22,2],[-31,11.2,0],[0,31,2],[-10.3,31,1],[10.5,31,0]].forEach(([I,L,O])=>wd(n,I,L,O,.95));for(let I=0;I<90;I++){let L=I*2.39996,O=4.5+I*7.31%9,G=Math.cos(L)*O,J=Math.sin(L)*O;Math.abs(G)<2.2||Math.abs(J-1)<2.2||G>1.6&&G<7&&J>2.5&&J<10||G>2&&G<11&&J<-7.5||G<-5&&J<-4||(e.cyl("#3fa34d",G,.2,J,.03,.03,.4,4),e.ball(["#ff6b9d","#fff","#ffd21f","#c99cf5","#ff8c4b"][I%5],G,.45,J,.17,0,.7))}for(let[I,L]of[[-3,12.6],[3,12.6],[-12.5,-3],[12.6,3.8],[-3,-13],[3.2,-13]])e.ball("#43b04f",I,.25,L,.65,0,.8),e.ball("#5cc75c",I+.55,.18,L+.15,.45,0,.8);for(let[I,L]of[[-12.6,-12.6],[12.6,12.6],[-12.6,12.6],[12.6,-7],[21.6,-13.4],[-21.6,8.6],[-21.6,-13.4],[21.6,9.1],[-8.2,21.6],[8.7,21.6]])e.cyl("#5a6580",I,1.5,L,.1,.14,3,6),e.box("#ffcf3f",I,3.1,L,.55,.2,.55,.08),e.ball("#fff6c0",I,3.35,L,.3,0),We(I,L,.35,.35,3.4,0,!1),n.add(I+.2,L+.2,1.2,1.2);for(let I=-30;I<=30;I+=2.5)for(let[L,O,G]of[[I,-Xs,0],[I,Xs,0],[-Xs,I,1],[Xs,I,1]])e.box("#fff",L,.38,O,.26,.76,.26,0),e.box("#fff",L+(G?0:1.25),.5,O+(G?1.25:0),G?.1:2.5,.14,G?2.5:.1,0);for(let I of[-1,1])for(let L of[-1,1])e.box("#fff",I*31.9,.38,L*31.9,.3,.76,.3,0);for(let[I,L,O]of[[-52,-34,1],[50,-46,1.4],[56,26,.9]])e.cyl("#ffe3a1",I,-.6,L,6*O,7*O,1.2,10),e.cone("#5cc75c",I,2*O,L,3.4*O,4.4*O,8),e.cone("#46b64f",I+3*O,1.3*O,L+O,2*O,2.8*O,7);for(let[I,L,O]of[[-20,-46,"#e8364f"],[44,2,"#2f80ed"],[-46,18,"#ff8c2b"]])e.box(O,I,-.3,L,4,1,1.7,.45),e.box("#fff",I,.5,L,1.6,.7,1.2,.2),e.cyl("#8a5a32",I+.6,1.6,L,.08,.08,2.4,5),e.tri("#fff",[I+.65,2.8,L],[I+.65,1.1,L],[I+2,1.2,L]),e.tri("#fff",[I+.65,1.1,L],[I+.65,2.8,L],[I+2,1.2,L]);let u=new Xt(e.geometry(),t);r.add(u,n.mesh(i),s.mesh(l));for(let I of Al)r.add(...I.parts);let h=new Xt(new zn(600,600),new en({color:"#38bdea"}));h.rotation.x=-Math.PI/2,h.position.y=-.9,r.add(h);let f=new Pt;f.box("#fff",0,0,0,2.2,.08,.35,0);let d=new He(f.geometry(),new pe({color:"#e8fbff"}),70),p=new ue,v=[];for(let I=0;I<70;I++){let L=I%4,O=I*17.3%72-36,G=34.6+I%3*(I%7)*1.4;v.push(L<2?[O,L?G:-G,0]:[L===2?G:-G,O,Math.PI/2])}r.add(d),d.frustumCulled=!1;let m=new Pt;m.box("#fff",0,0,0,5,1.8,3,.8),m.box("#fff",1.2,1.1,0,2.6,1.8,2.4,.8),m.box("#f4fbff",-2.4,-.1,.4,2.4,1.4,2.2,.6);let g=new He(m.geometry(),new en({vertexColors:!0,emissive:"#6d8496",fog:!1}),11),_=[];for(let I=0;I<11;I++)_.push([I*41%130-65,20+I*5%11,-62+I*29%124,.8+I%3*.35]);r.add(g),g.frustumCulled=!1;let E=0,y=I=>{E+=I;for(let L=0;L<11;L++){let O=_[L];O[0]+=I*(.5+L%3*.2),O[0]>75&&(O[0]=-75),p.position.set(O[0],O[1],O[2]),p.scale.setScalar(O[3]),p.rotation.set(0,0,0),p.updateMatrix(),g.setMatrixAt(L,p.matrix)}g.instanceMatrix.needsUpdate=!0;for(let L=0;L<70;L++){let O=v[L],G=.35+.65*Math.abs(Math.sin(E*.8+L*1.7));p.position.set(O[0],-.86,O[1]),p.rotation.set(0,O[2],0),p.scale.set(G,1,G),p.updateMatrix(),d.setMatrixAt(L,p.matrix)}d.instanceMatrix.needsUpdate=!0};y(0);let T=new vi(260,20,12),M=T.attributes.position,x=[],A=new Et("#3f9fef"),k=new Et("#cdefff"),P=new Et;for(let I=0;I<M.count;I++)P.copy(k).lerp(A,Math.min(1,Math.max(0,M.getY(I)/150))),x.push(P.r,P.g,P.b);T.setAttribute("color",new Vt(x,3));let B=new Xt(T,new pe({vertexColors:!0,side:Ne,fog:!1,transparent:!0,depthWrite:!1}));return B.renderOrder=-1,B.frustumCulled=!1,We(ri.x,ri.z,3.4,3.4,9),{group:r,sky:B,tick:y,solids:Si,eaves:Eu,faders:Al,parkir:c}}var Jr=(i,t,e)=>new Xt(i.geometry(e),t);function Cd(i){let t=new ce,e=new ce,n=new Pt;n.box("#f4f7ff",0,.83,0,.74,.66,.5,.2),n.box("#ff8c1f",0,.58,0,.77,.14,.53,.05),n.box("#35b4ff",0,.9,.25,.34,.24,.08,.03),n.box("#ff5a4f",-.08,.91,.3,.08,.08,.04,0),n.box("#ffd21f",.08,.91,.3,.08,.08,.04,0),n.box("#8c7ae6",0,.9,-.35,.58,.62,.28,.12),n.box("#ffd21f",0,1.02,-.51,.3,.14,.05,.02);for(let h of[-1,1])n.cyl("#c9d3e6",h*.17,.56,-.36,.09,.11,.16,8);n.box("#ff8c1f",0,1.56,-.01,.92,.84,.84,.34),n.box("#fff",0,1.53,.385,.7,.58,.09,.2),n.box("#ffd9b3",0,1.51,.43,.58,.47,.07,.14),n.box("#7a4a2a",0,1.71,.45,.54,.1,.07,.03);for(let h of[-1,1])n.ball("#2b2238",h*.13,1.55,.47,.058,1,1.25),n.ball("#fff",h*.13+.02,1.58,.52,.019,0),n.ball("#ff9b9b",h*.21,1.43,.462,.045,0,.6),n.cyl("#ffd21f",h*.49,1.55,0,.15,.15,.1,10,0,0,Math.PI/2);n.torus("#b4533c",0,1.45,.47,.075,.018,Math.PI,0,Math.PI,6),n.cyl("#c9d3e6",.2,2.04,-.05,.025,.025,.18,5),n.ball("#ff5a4f",.2,2.16,-.05,.08,0),e.add(Jr(n,i));let s=h=>{let f=new Pt;return h(f),Jr(f,i)},r=()=>s(h=>{h.box("#f4f7ff",0,-.22,0,.22,.5,.24,.1),h.box("#ff8c1f",0,-.5,0,.25,.2,.27,.09)}),a=()=>s(h=>{h.box("#f4f7ff",0,-.19,0,.29,.4,.3,.09),h.box("#4a63c8",0,-.42,.05,.32,.2,.44,.09)}),o=r(),l=r(),c=a(),u=a();return o.position.set(-.48,1.08,0),l.position.set(.48,1.08,0),c.position.set(-.2,.52,0),u.position.set(.2,.52,0),e.add(o,l),t.add(e,c,u),{g:t,body:e,aL:o,aR:l,lL:c,lR:u}}function Id(i){let t=new ce,e=new ce,n=new Pt;n.box("#e8303f",0,.72,0,1.9,.62,3.2,.28),n.box("#ff4b55",0,1.06,1.02,1.7,.26,1.05,.12),n.box("#ff4b55",0,1.08,-1.2,1.7,.3,.72,.12);for(let l of[-1,1])n.box("#e8303f",l*.84,1.12,-.2,.22,.36,1.45,.09),n.box("#fff",l*.965,.76,0,.03,.13,2.6,0),n.box("#fff6b0",l*.58,.84,1.58,.42,.3,.12,.06),n.box("#ffb400",l*.62,.86,-1.59,.36,.24,.1,.04);n.box("#4a2a35",0,1.05,-.2,1.45,.04,1.4,0),n.box("#ffd21f",0,1.3,-.82,1.2,.55,.24,.1),n.rbox("#bfe9ff",0,1.48,.5,1.5,.5,.08,.03,-.28,0,0),n.box("#fff",0,1.74,.43,1.62,.1,.12,.03),n.box("#fff",0,1.205,1.02,.28,.02,.95,0),n.box("#c9d3e6",0,.52,1.66,1.7,.22,.18,.07),n.box("#c9d3e6",0,.52,-1.66,1.7,.22,.18,.07),n.torus("#39415a",-.3,1.33,.12,.22,.05,-.5,0),e.add(Jr(n,i)),t.add(e);let s=new Pt;s.cyl("#2b3346",0,0,0,.46,.46,.36,14,0,0,Math.PI/2),s.cyl("#eef2fa",0,0,0,.23,.23,.4,10,0,0,Math.PI/2),s.box("#8b96ad",0,0,0,.43,.36,.09,0),s.box("#8b96ad",0,0,0,.43,.09,.36,0);let r=new He(s.geometry(),i,4);r.instanceMatrix.setUsage(An),r.frustumCulled=!1,t.add(r);let a=new ue;a.rotation.order="YXZ";let o=(l,c)=>{for(let u=0;u<4;u++)a.position.set(u%2?.99:-.99,.46,u<2?1.05:-1.05),a.rotation.set(l,u<2?c:0,0),a.updateMatrix(),r.setMatrixAt(u,a.matrix);r.instanceMatrix.needsUpdate=!0};return o(0,0),{g:t,body:e,setWheels:o}}function Pd(i){let t=new ce,e=new Pt;e.cyl("#f4f7ff",0,3.6,0,1.35,1.55,4.6,16),e.cyl("#f4f7ff",0,6.55,0,.95,1.35,1.3,16),e.cone("#ff4b55",0,8.1,0,.96,1.9,16),e.ball("#ffd21f",0,9.1,0,.18,1),e.cyl("#ff4b55",0,1.55,0,1.57,1.57,.5,16),e.cyl("#35b4ff",0,5.85,0,1.36,1.38,.3,16),e.cyl("#6c7791",0,1.05,0,1,1.25,.6,12),e.torus("#ff4b55",0,4.5,1.43,.62,.15,0,0,Math.PI*2,16),e.cyl("#8fd8ff",0,4.5,1.36,.6,.6,.18,16,Math.PI/2),e.ball("#fff",-.2,4.7,1.47,.12,0),e.box("#35b4ff",0,2.45,1.47,.95,1.25,.18,.2),e.ball("#ffd21f",.25,2.45,1.6,.08,0);for(let o=0;o<4;o++){let l=o*Math.PI/2+Math.PI/4,c=Math.sin(l),u=Math.cos(l);e.box("#ff4b55",c*1.8,1.55,u*1.8,.26,2.2,1.1,.1,l),e.box("#ff4b55",c*2.2,.75,u*2.2,.34,1.4,.7,.12,l)}t.add(Jr(e,i));let n=new Pt;n.cone("#ff8c1f",0,-1.15,0,1.05,3.2,10),n.cone("#ffe34d",0,-.6,.02,.72,2.1,10);let s=Jr(n,new pe({vertexColors:!0,fog:!1}),!0);s.geometry.scale(1,-1,1),s.geometry.translate(0,-1.2,0);let r=s.geometry.attributes.position,a=s.geometry.attributes.color;for(let o=0;o<r.count;o+=3)for(let l of[r,a])for(let c=0;c<3;c++){let u=l.array[(o+1)*3+c];l.array[(o+1)*3+c]=l.array[(o+2)*3+c],l.array[(o+2)*3+c]=u}return s.position.y=.9,s.visible=!1,t.add(s),{g:t,flame:s}}function Ld(i,t){let e=new zn(1,1);e.rotateX(-Math.PI/2);let n=new He(e,new pe({map:i,transparent:!0,depthWrite:!1,opacity:.38}),t),s=new ue;return n.instanceMatrix.setUsage(An),n.frustumCulled=!1,n.renderOrder=2,{mesh:n,set(r,a,o,l,c,u=c,h=0){s.position.set(a,o,l),s.rotation.y=h,s.scale.set(c,1,u),s.updateMatrix(),n.setMatrixAt(r,s.matrix),n.instanceMatrix.needsUpdate=!0}}}function Dd(i){let t=new He(Sl(),new pe({vertexColors:!0}),i);return t.instanceMatrix.setUsage(An),t.frustumCulled=!1,t}function Nd(i=170){let t=i,e=new He(new On(1,0),new en({emissive:"#777"}),i),n=new ue,s=new Et("#fff");e.instanceMatrix.setUsage(An),e.frustumCulled=!1;let r=[];n.scale.setScalar(0),n.updateMatrix();for(let c=0;c<i;c++)r.push({life:0,max:1,x:0,y:0,z:0,vx:0,vy:0,vz:0,s:1,grav:0}),e.setMatrixAt(c,n.matrix),e.setColorAt(c,s);let a=0,o=new Map,l=c=>{let u=o.get(c);return u||(u=new Et(c),o.set(c,u)),u};return{mesh:e,emit(c,u,h,f,d,p,v,m,g,_=0){let E=a;a=(a+1)%t;let y=r[E];y.x=u,y.y=h,y.z=f,y.vx=d,y.vy=p,y.vz=v,y.s=m,y.life=y.max=g,y.grav=_,e.setColorAt(E,l(c)),e.instanceColor.needsUpdate=!0},step(c){for(let u=0;u<i;u++){let h=r[u];if(h.life<=0)continue;h.life-=c,h.vy-=h.grav*c,h.x+=h.vx*c,h.y+=h.vy*c,h.z+=h.vz*c;let f=Math.max(0,h.life/h.max);n.position.set(h.x,h.y,h.z),n.scale.setScalar(h.s*Math.min(1,f*2)),n.updateMatrix(),e.setMatrixAt(u,n.matrix),e.instanceMatrix.needsUpdate=!0}},batas(c){t=Math.min(i,c),a%=t,e.count=t},clear(){n.scale.setScalar(0),n.updateMatrix();for(let c=0;c<i;c++)r[c].life=0,e.setMatrixAt(c,n.matrix);e.instanceMatrix.needsUpdate=!0}}}function kd(){let i=new Xt(new Bn(.55,.11,6,20),new pe({color:"#ff8c1f",fog:!1,depthTest:!1,transparent:!0,opacity:.85}));return i.renderOrder=6,i.visible=!1,i}function Ud(){let i=new Pt,t=(a,o)=>{i.quad(o,[0,0,a+.55],[0,0,a+.1],[-.7,0,a-.45],[-.7,0,a]),i.quad(o,[0,0,a+.1],[0,0,a+.55],[.7,0,a],[.7,0,a-.45])};t(-.3,"#ffffff"),t(.45,"#ffd21f");let e=new Pt;e.box("#ffd21f",0,.65,0,.55,.9,.35,.08),e.cone("#ffd21f",0,-.15,0,.7,.8,4,Math.PI/4);let n=new Xt(e.geometry(!0),new pe({vertexColors:!0,fog:!1})),s=n.geometry.attributes.position;for(let a=0;a<s.count;a++)s.getY(a)<.26&&s.setY(a,-.3-s.getY(a));n.material.side=2;let r=new Xt(i.geometry(),new pe({vertexColors:!0,side:2,transparent:!0,opacity:.92,depthWrite:!1}));return r.renderOrder=3,{ground:r,down:n}}var R={renderer:null,lost:!1,built:!1,running:!1,paused:!1,hooks:null,el:null,ui:{},scene:null,camera:null,kid:null,rocket:null,blobs:null,parts:null,arrows:null,ghost:null,space:null,lambert:null,lembut:null,zona:null,reduced:!1},w={},D={x:0,y:0,z:0,vx:0,vy:0,vz:0,yaw:0,grounded:!0},Je={x:0,z:0,heading:0,speed:0,spin:0,roll:0,pitch:0,steer:0},Mt={rate:0,yaw:Math.PI,pitch:.42,dist:9,tx:0,ty:1.3,tz:12},Bt={x:0,y:0,jx:0,jy:0,keys:new Set,joyId:null,ax:0,ay:0,ox:0,oy:0};function Fd(){Object.assign(w,{t:0,got:0,stars:[],drove:!1,launched:!1,goal:"",ingat:{},coyote:0,jumpBuf:0,idle:0,play:0,nextBreak:600,walk:0,wave:2.2,step:0,sayT:0,sayPri:0,queue:null,hello:null,hint:"",hintSay:"",drivenFrom:0,moved:!1,tapped:!1,demo:0,tapUntil:0,emit:0,bumpAt:0,honkAt:0,nearCarTold:!1,nearPadTold:""}),Ru()}function Ru(){let i=R.zona,t=i.mulai;Object.assign(w,{mode:"walk",kend:null,dalamMisi:!1,action:"jump",actLock:0,squash:0,safeX:i.fisika.aman.x,safeZ:i.fisika.aman.z,saw:i.sapaan.map(()=>!1),splashT:0,left:null,rk:null,cut:!1,dekat:null}),Object.assign(D,{x:t.x,y:0,z:t.z,vx:0,vy:0,vz:0,yaw:t.yaw,grounded:!0});for(let e of i.kendaraan)us(e);Object.assign(Mt,{rate:0,yaw:Math.PI,pitch:.42,dist:9,tx:D.x,ty:1.3,tz:D.z})}function us(i){Object.assign(i.st,{x:i.rumah.x,z:i.rumah.z,heading:i.rumah.h,speed:0,spin:0,roll:0,pitch:0,steer:0}),i.kotak&&(i.kotak.mati=!1)}var $r={mobil:{laju:11,belok:[5,3],gas:2,rem:3,r:1.3,poros:[0],roda:.46,miring:.0045,angguk:.006,kamJarak:11.5,kamTunduk:.44,jalur:0,duduk:[-.25,.5,0],keluar:2.3,bayang:[2.8,4.2]},bus:{laju:9,belok:[4,2.2],gas:1.6,rem:3,r:1.4,poros:[-2,0,2],roda:.62,miring:.002,angguk:.003,kamJarak:14,kamTunduk:.5,jalur:1.45,duduk:[2.1,.98,.5],keluar:2.6,bayang:[3.6,8]},pemadam:{laju:10,belok:[4,2.4],gas:1.8,rem:3,r:1.4,poros:[-2,0,2],roda:.62,miring:.0025,angguk:.004,kamJarak:14,kamTunduk:.5,jalur:1.45,duduk:[2.3,1.7,0],keluar:2.6,bayang:[3.6,8]},ekskavator:{laju:6,belok:[4,2],gas:2,rem:4,r:1.5,poros:[-.6,.6],roda:.5,miring:0,angguk:.002,kamJarak:13,kamTunduk:.5,jalur:1.45,duduk:[-.9,1.5,.45],keluar:2.8,bayang:[4,5.4]}},El=()=>({x:0,z:0,heading:0,speed:0,spin:0,roll:0,pitch:0,steer:0});var nn=Math.PI,ai=nn*2,Zt=(i,t,e)=>i<t?t:i>e?e:i,ln=i=>Math.atan2(Math.sin(i),Math.cos(i)),ze=(i,t)=>1-Math.exp(-i*t),qs=i=>(i=Zt(i,0,1),i*i*(3-2*i)),Wn=["Satu","Dua","Tiga","Empat","Lima","Enam","Tujuh","Delapan","Sembilan","Sepuluh"];function Od(i,t=.55){let e=document.createElement("canvas");e.width=e.height=64;let n=e.getContext("2d"),s=n.createRadialGradient(32,32,32*t,32,32,32);return s.addColorStop(0,"rgba(10,30,50,1)"),s.addColorStop(1,"rgba(10,30,50,0)"),n.fillStyle=s,n.fillRect(0,0,64,64),new i(e)}function zd(i,t,e,n){let s=new Pt;s.cyl("#2b3346",0,0,0,t,t,.46,14,0,0,Math.PI/2),s.cyl("#eef2fa",0,0,0,t*.46,t*.46,.5,10,0,0,Math.PI/2),s.box("#8b96ad",0,0,0,.53,t*.7,.1,0),s.box("#8b96ad",0,0,0,.53,.1,t*.7,0);let r=new He(s.geometry(),i,4),a=new ue;r.instanceMatrix.setUsage(An),a.rotation.order="YXZ";let o=null,l=null,c=(u,h)=>{if(!(u===o&&h===l)){o=u,l=h;for(let f=0;f<4;f++)a.position.set(f%2?e:-e,t,f<2?n:-n),a.rotation.set(u,f<2?h:0,0),a.updateMatrix(),r.setMatrixAt(f,a.matrix);r.instanceMatrix.needsUpdate=!0}};return c(0,0),r.computeBoundingSphere(),{m:r,setWheels:c}}function Cu(i,t,e){let n=new ce,s=new ce;return s.add(new Xt(t.geometry(),i)),n.add(s),e&&n.add(e.m),{g:n,body:s,setWheels:e?e.setWheels:()=>{}}}var Iu=[[-.6,.65],[.6,.65],[-.6,-.65],[.6,-.65],[0,-1.95]],Pu=1.42;function Bd(i){let t=new Pt,e="#ffc928",n="#e8364f",s="#fff";t.box(e,0,.98,0,2.7,.88,6.8,.34,0,.18),t.box(n,0,.98,0,2.76,.2,6.84,0),t.box("#8a6a55",0,Pu,-.1,2.3,.06,6.1,0);for(let r of[-1,1]){t.box(e,r*1.24,1.66,-.3,.22,.5,6.1,.08),t.box(s,r*1.24,2.28,-.3,.12,.12,6,.04);for(let a=-3.2;a<=2.5;a+=1.42)t.box(s,r*1.24,2.07,a,.12,.4,.12,0);t.ball("#fff6c0",r*.85,1.05,3.4,.26,1),t.box("#ffb400",r*.9,1.05,-3.41,.42,.3,.1,.04)}t.box(e,0,1.75,-3.22,2.7,.66,.34,.14),t.box(s,0,2.14,-3.22,2.4,.14,.2,.06),t.box(e,0,1.72,2.98,2.7,.62,.84,.28),t.box("#9fdcff",0,2.3,2.8,2.2,.56,.1,.04),t.box(s,0,2.62,2.8,2.45,.12,.18,.05);for(let r of[-1,1])t.box(s,r*1.17,2.3,2.8,.13,.6,.16,.04);t.torus("#7a3d20",0,1.18,3.42,.46,.07,0,0,Math.PI,8),t.box("#c9d3e6",0,.6,3.42,2.3,.24,.2,.08),t.box("#c9d3e6",0,.6,-3.42,2.3,.24,.2,.08);for(let[r,a]of Iu)t.box("#35b4ff",r,1.55,a,.84,.2,.7,.07),t.box("#2f80ed",r,1.9,a-.42,.84,.66,.16,.07);return t.box("#4a2a35",-.5,1.55,1.95,.8,.2,.6,.06),t.torus("#39415a",-.5,2.02,2.48,.22,.05,-.5,0),Cu(i,t,zd(i,.62,1.3,2.25))}var Tn=(i,t,e,n,s,r,a,o,l,c)=>i.box(t,-s,n,e,o,a,r,l,0,c);function Gd(i){let t=new Pt,e="#e5333f";Tn(t,e,-.8,1.55,0,4.6,1.7,2.6,.25,.18),Tn(t,e,2.45,1.8,0,1.8,2.3,2.6,.4,.15),Tn(t,"#9fdcff",3.3,2.35,0,.2,.8,2.1,.06),Tn(t,"#9fdcff",2.45,2.35,0,1.2,.8,2.68,.08),Tn(t,"#fff",-.8,1.2,0,4.7,.24,2.68,0),Tn(t,"#35b4ff",2.4,3.12,0,.6,.3,1.4,.1);for(let n of[-.55,.55])Tn(t,"#dfe6f2",-.9,2.95,n,4.8,.14,.14,0);for(let n=0;n<9;n++)Tn(t,"#dfe6f2",-3+n*.52,2.95,0,.12,.1,1.1,0);for(let n of[-1,1])t.ball("#fff6c0",n*.8,1.25,3.4,.2,0);return Cu(i,t,zd(i,.62,1.2,2.2))}function Vd(i){let t=new Pt;for(let s of[-1.1,1.1]){Tn(t,"#39415a",0,.5,s,4,.9,.75,.4);for(let r of[-1.3,0,1.3])t.cyl("#aab4c8",-s,.5,r,.25,.25,.82,8,0,0,Math.PI/2)}Tn(t,"#ffb400",-.4,1.35,0,3.1,.85,2.2,.25,.15),Tn(t,"#ffb400",-.9,2.45,.45,1.6,1.4,1.2,.2),Tn(t,"#9fdcff",-.85,2.6,.45,1.68,.75,1,.08);let e=Cu(i,t,null),n=new Pt;return n.rbox("#ffc928",0,.95,.85,.45,2.9,.45,.12,.75,0,0),n.rbox("#ffc928",0,.85,2.25,.38,2.4,.38,.1,-.45,0,0),n.box("#7a8399",0,-.4,2.85,1.1,.7,1.2,.25),e.lengan=new Xt(n.geometry(),i),e.lengan.position.set(.55,1.6,.6),e.body.add(e.lengan),e}var Xn=[{x:10,z:-18.45,tx:10,tz:-20.6,dx:1.15,dz:0,h:0,atap:"#ff7aa8"},{x:18.45,z:-6,tx:20.7,tz:-6,dx:0,dz:1.15,h:-Math.PI/2,atap:"#35b4ff"},{x:3,z:18.45,tx:3,tz:20.7,dx:1.15,dz:0,h:Math.PI,atap:"#7ed957"}];function sv(i){let t=new Pt,[e,n,s]=[["#ff9f43","#fff1dc","#ff6b6b"],["#f4f4ff","#ffffff","#ff9ec4"],["#a9683c","#e8c39a","#7a4524"]][i];t.box(e,0,.34,0,.66,.6,.5,.2),t.box(n,0,.3,.24,.36,.34,.06,.1),t.box(e,0,.94,0,.8,.66,.62,.26),t.box(n,0,.82,.3,.44,.28,.1,.1);for(let r of[-1,1])t.ball("#2b2238",r*.18,1.02,.32,.075,1),t.ball("#fff",r*.18+.025,1.05,.39,.025,0),t.box(e,r*.42,.46,.04,.18,.34,.22,.08),t.box(e,r*.2,.06,.08,.24,.14,.36,.06),i===0?(t.cone(e,r*.26,1.38,0,.17,.34,4),t.cone(s,r*.26,1.34,.07,.09,.2,4)):i===1?(t.box(e,r*.2,1.55,-.02,.2,.68,.16,.08),t.box(s,r*.2,1.55,.08,.09,.48,.03,0)):(t.ball(e,r*.31,1.3,0,.18,1),t.ball(s,r*.31,1.3,.12,.09,0));return t.ball(i===2?"#4a2a1a":"#e8607a",0,.88,.37,.07,0),t.geometry()}function rv(i,t){let e=Math.sin(t.h),n=Math.cos(t.h),s=t.tx-e*.9,r=t.tz-n*.9,a=(o,l,c,u,h,f,d,p=.05)=>i.box(o,s+l*n+u*e,c,r-l*e+u*n,h,f,d,p,t.h);for(let o of[-1.9,1.9])a("#5a6580",o,1.3,-.1,.14,2.6,.14,0);a(t.atap,0,2.7,.15,4.4,.24,1.3,.1),a("#fff",0,2.54,.78,4.4,.14,.08,0),a("#d9a15b",0,.55,-.05,2.8,.14,.5);for(let o of[-1.2,1.2])a("#8a5a32",o,.28,-.05,.12,.5,.4,0);a("#5a6580",2.55,1,.5,.1,2,.1,0),a("#2457c5",2.55,2.2,.5,.7,.7,.12,.14),a("#ffc928",2.55,2.2,.58,.46,.26,.06,.04),i.box(t.atap,t.x,.052,t.z,t.dx?3.6:1.6,.012,t.dx?1.6:3.6,0)}var Lu=(i,t,e)=>i+(t-i)*e;function Hd(i,t,e){let n=t.waktu(),s=t.kendaraan("bus").st,r=Math.sin(s.heading),a=Math.cos(s.heading);e.ulang-=i;for(let o=0;o<e.list.length;o++){let l=e.list[o],c=Xn[l.halte],u=l.x,h=0,f=l.z,d=c.h,p=0;if(l.st==="tunggu")h=Math.abs(Math.sin(n*3+o*1.7))*.14;else if(l.st==="lambai")h=Math.abs(Math.sin(n*5+o))*.3,p=Math.sin(n*8+o*2)*.22;else{let[v,m]=Iu[l.kursi],g=s.x+v*a+m*r,_=s.z-v*r+m*a,E=Pu+.2;if(l.st==="duduk"){let y=e.ulang>0&&Math.floor((2.4-e.ulang)/.48)===l.urut;u=g,f=_,h=E+(y?.5:Math.abs(Math.sin(n*2.4+o))*.04),d=s.heading}else{l.k=Math.min(1,l.k+i/.8);let y=l.st==="naik",T=y?l.k:1-l.k;u=Lu(l.x,g,T),f=Lu(l.z,_,T),h=Lu(0,E,T)+Math.sin(T*Math.PI)*1.5,d=y?s.heading:c.h,l.k>=1&&(l.st=y?"duduk":"lambai")}}e.kolam[l.jenis].taruh(l.i,u,h,f,d,1.05,0,p)}}function Wd(i,t,e){let n=Xn[t];for(let s=0;s<e;s++){let r=(i.list.length+i.geser)%3,a=s-(e-1)/2;i.list.push({jenis:r,i:i.kolam[r].ambil(),halte:t,x:n.tx+n.dx*a-Math.sin(n.h)*(s%2)*.8,z:n.tz+n.dz*a-Math.cos(n.h)*(s%2)*.8,st:"tunggu",k:0,kursi:i.list.length,urut:i.list.length})}}var Xd=(i,t,e)=>n=>{let s=t.list[e+n];s.st="naik",s.k=0,i.nada(420,.25,"sine",.12,900)},qd={id:"bus",bintang:"kota_1",stiker:0,ikon:"bus",kendaraan:"bus",penanda:{x:-13,z:-23.2,bentuk(i){i.box("#ffc928",0,.05,0,1.7,.78,.7,.14),i.box("#e8364f",0,-.12,0,1.74,.1,.74,0);for(let t of[-.55,0,.55])i.box("#bfe9ff",t,.2,0,.4,.3,.76,.05);for(let t of[-.52,.52])i.cyl("#2b3346",t,-.36,0,.2,.2,.8,10,Math.PI/2)}},mulai:{x:-8,z:-18.45,h:Math.PI/2},ajakan:{say:"Mau jadi sopir bus? Tekan tombol besar!",text:"Main bus!"},selesai:{say:"Hebat! Semua penumpang sampai dengan selamat. Kamu sopir yang baik!",text:"\u{1F389} Sopir hebat!"},pasang(i,t){for(let e of Xn)rv(i,e);return{kolam:[0,1,2].map(e=>t.kolam(sv(e),t.lambert,5)),list:[],geser:0,ulang:0}},siapkan(i,t,e){let n=1+i(3),s=1+i(Math.min(2,5-n)),r=n+s;e.list.length=0,e.geser=i(3),e.ulang=0;let a=(o,l)=>({ronde:o,jenis:"pilih",opsi:t.angkaDekat(l,3),benar:l,say:"Ada berapa penumpang di bus?",text:"Ada berapa?",bantu:["Coba hitung lagi, ya. Lihat hewan yang melompat.","Kita hitung pelan-pelan. Titik di balon sama banyaknya.",`Yang ini, ${Wn[l-1].toLowerCase()}!`],saatSalah:()=>{e.ulang=2.4},puji:{say:`Betul! Ada ${Wn[l-1].toLowerCase()} penumpang.`,text:`\u{1F44D} ${l}!`},sesudah:2.4});return[{ronde:1,jenis:"pergi",x:Xn[0].x,z:Xn[0].z,say:"Ayo jemput penumpang di halte! Ikuti panah.",text:"\u{1F68C} Ke halte!",saatMulai:()=>Wd(e,0,n)},{ronde:1,jenis:"hitung",n,say:"Penumpang naik. Ayo kita hitung!",text:"Ayo hitung!",awal:2.2,tiap:Xd(t,e,0)},a(1,n),{ronde:2,jenis:"pergi",x:Xn[1].x,z:Xn[1].z,say:"Masih ada teman di halte berikutnya. Ayo ke sana!",text:"\u{1F68C} Halte lagi!",saatMulai:()=>Wd(e,1,s)},{ronde:2,jenis:"hitung",n:s,dari:n,say:"Naik lagi. Lanjut hitung!",text:"Lanjut hitung!",awal:2,tiap:Xd(t,e,n)},a(2,r),{ronde:3,jenis:"pergi",x:Xn[2].x,z:Xn[2].z,say:"Sekarang antar semuanya ke halte terakhir.",text:"\u{1F68C} Antar pulang!"},{ronde:3,jenis:"hitung",n:r,say:"Sudah sampai! Semua turun. Hitung lagi, yuk!",text:"Turun satu-satu!",awal:2.4,jeda:1,tiap:o=>{let l=e.list[r-1-o];l.halte=2,l.x=Xn[2].tx+(o-(r-1)/2)*1.15,l.z=Xn[2].tz,l.st="turun",l.k=0,t.nada(900,.25,"sine",.12,420)}},{ronde:3,jenis:"tunggu",t:2.6,say:"Dadah! Mereka melambai. Terima kasih, Pak Sopir!",text:"\u{1F44B} Dadah!"}]},langkah:Hd,pesta:(i,t,e,n)=>Hd(i,e,n),bereskan(i,t){for(let e of t.kolam)e.kosong();t.list.length=0}};var wi=11,Ys=7.45,Cl=2*wi,$d=Ys*Math.PI/2,Kr=Cl+$d,hs=4*Kr,Kd=[[1,0],[0,1],[-1,0],[0,-1]];function av(i,t){i=(i%hs+hs)%hs;let e=Math.floor(i/Kr)%4,n=i-e*Kr,[s,r]=Kd[e],a,o;if(n<=Cl)a=n-wi,o=-(wi+Ys);else{let l=(n-Cl)/Ys-Math.PI/2;a=wi+Math.cos(l)*Ys,o=-wi+Math.sin(l)*Ys}return t.x=a*s-o*r,t.z=a*r+o*s,t}function Yd(i,t){let e=0;Math.abs(i)>Math.abs(t)?e=i>0?1:3:e=t>0?2:0;let[n,s]=Kd[e],r=i*n+t*s,a=-i*s+t*n;return r<=wi?e*Kr+Math.max(0,r+wi):e*Kr+Cl+Math.max(0,Math.min($d,(Math.atan2(a+wi,r-wi)+Math.PI/2)*Ys))}function ov(i,t){let e=Yd(t.x,t.z),n=Yd(i.x,i.z)-e;n>hs/2?n-=hs:n<-hs/2&&(n+=hs),Math.abs(n)<=10?(i.tunjuk.x=i.x,i.tunjuk.z=i.z):av(e+Math.sign(n)*10,i.tunjuk)}var lv=[-21,-16].map(i=>({sx:9,sz:-18.45,api:[[21.6,i]]})),cv=[21,16].map(i=>({sx:-9,sz:18.45,api:[[-21.6,i]]})),uv={sx:-18.45,sz:-9,api:[[-21.4,-21.6],[-15.6,-21.6]]},jd={kecil:{s:.85,lama:2.4},besar:{s:1.65,lama:4.4}},Zd=["tempat sampah","api unggun"];function hv(){let i=new Pt;return i.cone("#ff5a1f",0,.5,0,.34,1,7),i.cone("#ff9a1f",.07,.38,.14,.25,.76,7),i.cone("#ffe34d",-.04,.27,.26,.17,.54,6),i.ball("#ff7a1f",0,.08,0,.32,0,.6),i.geometry()}function fv(){let i=new Pt;return i.cyl("#3c8f6a",0,.55,0,.72,.6,1.1,12),i.torus("#2c6b50",0,1.1,0,.72,.09,Math.PI/2,0,Math.PI*2,12),i.torus("#2c6b50",0,.45,0,.66,.06,Math.PI/2,0,Math.PI*2,12),i.cyl("#24302b",0,1.09,0,.64,.64,.06,12),i.cyl("#4aa67c",1.05,.12,.55,.66,.66,.14,12),i.box("#2c6b50",1.05,.25,.55,.35,.14,.14,.05),i.geometry()}function dv(){let i=new Pt;for(let t=0;t<9;t++){let e=t*Math.PI*2/9;i.ball(t%2?"#9aa3b5":"#b8c0d0",Math.cos(e)*.95,.14,Math.sin(e)*.95,.24,0,.75)}for(let t=0;t<3;t++)i.rbox("#8a5a32",0,.2+t*.06,0,1.5,.24,.24,.08,0,t*Math.PI/3,0);return i.geometry()}var Jd=i=>`<svg viewBox="0 0 64 64" aria-hidden="true"><g transform="translate(32 58) scale(${i}) translate(-32 -58)"><path d="M32 4C40 18 52 26 52 40a20 18 0 0 1-40 0C12 30 18 26 20 18c4 4 6 8 6 12 6-6 8-14 6-26Z" fill="#ff5a1f"/><path d="M32 30c6 8 11 12 11 18a11 10 0 0 1-22 0c0-6 5-10 11-18Z" fill="#ffd21f"/></g></svg>`,pv={kecil:Jd(.6),besar:Jd(1.1)};function Du(i,t,e){let n=t.waktu();for(let s=0;s<e.api.length;s++){let r=e.api[s];if(r.kejut=Math.max(0,r.kejut-i),!r.tampil)continue;let a=r.sisa>0?(.3+.7*r.sisa)*r.s*(1+Math.sin(r.kejut*18)*r.kejut*.35):0;for(let o=0;o<5;o++){let l=o*1.2566,c=o?.34*r.s:0,u=1+Math.sin(n*9+s*2+o*2.1)*.16;e.lidah.taruh(s*5+o,r.x+Math.cos(l)*c,r.y,r.z+Math.sin(l)*c,n*1.5+o,a*(o?.8:1.25)*u,0,Math.sin(n*6+o)*.1)}r.asap-=i,r.asap<=0&&(r.sisa>0?(r.asap=.5,t.partikel("#8d94a3",r.x,r.y+r.s*1.3,r.z,Math.sin(n+s)*.3,1.3,0,.2*r.s,1.1,-.2)):r.uap>0?(r.uap--,r.asap=.14,t.partikel("#ffffff",r.x+(Math.random()-.5),r.y,r.z+(Math.random()-.5),0,1.4,0,.28,.9,-.3)):r.asap=1)}}function mv(i,t,e,n,s){if(!i)return;s.kena+=t,s.sisa=Math.max(0,1-s.kena/s.perlu),s.kejut=Math.max(s.kejut,.12);let r=n.mobil.st,a=.55,o=14,l=r.x+Math.sin(r.heading)*.6,c=r.z+Math.cos(r.heading)*.6,u=3.4,h=(s.x-l)/a,f=(s.y+.3-u+.5*o*a*a)/a,d=(s.z-c)/a;for(let p=0;p<2;p++){let v=p/120;e.partikel(p?"#8fd8ff":"#2f9bff",l+h*v,u+f*v,c+d*v,h+(Math.random()-.5)*.7,f+(Math.random()-.5)*.7,d+(Math.random()-.5)*.7,.2,a,o)}n.desis-=t,n.desis<=0&&(n.desis=.22,e.nada(240+Math.random()*120,.2,"sawtooth",.025,160))}function gv(i,t){t.tampil=!0,i.wadah[t.jenis].taruh(i.wadah[t.jenis].ambil(),t.x,0,t.z,t.putar)}var Nu=(i,t,e,n,s)=>({ronde:i,jenis:"pergi",x:t.sx,z:t.sz,say:e,text:n,tunjuk:{x:t.sx,z:t.sz,y:4.6},saatMulai(r,a){for(let o of s)gv(a,o)},langkah(r,a,o){ov(this,o.mobil.st)},bantu:["Ikuti panah di jalan, ya.","Ayo terus. Api ada di depan.","Geser ke arah panah kuning. Kita hampir sampai."]});function Rl(i,t,e,n,s){let r=e.nama==="besar";return{ronde:i,jenis:"tahan",x:t.sx,z:t.sz,r:6,lama:e.perlu,say:n,text:s,bantu:["Tahan tombol air, ya.","Tekan tombol besar bergambar air. Jangan dilepas dulu.","Taruh jarimu di tombol air, lalu tunggu."],saatMulai(){e.kejut=.6},tiap:(a,o,l,c,u)=>mv(o,l,c,u,e),saatSelesai(a){e.sisa=0,e.uap=14,a.nada(520,.3,"sine",.14,1040)},puji:{say:r?"Padam! Api besar sudah mati.":"Padam! Api kecil sudah mati.",text:"\u{1F4A7} Padam!"},sesudah:2.4}}var Qd={id:"pemadam",bintang:"kota_2",stiker:1,ikon:"pemadam",kendaraan:"pemadam",penanda:{x:13.2,z:-23.2,bentuk(i){i.box("#e5333f",-.2,0,0,1.2,.7,.7,.12),i.box("#e5333f",.62,.05,0,.5,.8,.7,.14),i.box("#bfe9ff",.68,.2,0,.42,.28,.76,.05),i.box("#dfe6f2",-.22,.46,0,1.2,.1,.36,.03),i.box("#35b4ff",.6,.53,0,.24,.14,.36,.05);for(let t of[-.52,.52])i.cyl("#2b3346",t,-.38,0,.2,.2,.8,10,Math.PI/2)}},mulai:{x:-9,z:-18.45,h:Math.PI/2},ajakan:{say:"Mau jadi petugas pemadam? Tekan tombol besar!",text:"Main pemadam!"},selesai:{say:"Hebat! Semua api padam. Api dipadamkan petugas pemadam. Kalau lihat api, menjauh, dan panggil orang dewasa.",text:"\u{1F692} Panggil orang dewasa!"},pasang(i,t){let e=new pe({vertexColors:!0});return{lidah:t.kolam(hv(),e,20),wadah:[t.kolam(fv(),t.lambert,4),t.kolam(dv(),t.lambert,4)],api:[],mobil:null,desis:0}},siapkan(i,t,e){let n=lv[i(2)],s=cv[i(2)],r=uv;e.mobil=t.kendaraan("pemadam"),e.desis=0,e.api.length=0;let a=i(2),o=i(2),l=([m,g],_)=>{let E=i(2),y=e.api.length;for(let M=0;M<5;M++)e.lidah.ambil();let T={x:m,z:g,putar:i(6),tampil:!1,y:E?.25:1.05,jenis:E,nama:_,s:jd[_].s,perlu:jd[_].lama,kena:0,sisa:1,uap:0,asap:y*.13,kejut:0};return e.api.push(T),T},c=l(n.api[0],a?"besar":"kecil"),u=l(s.api[0],a?"kecil":"besar"),h=l(r.api[0],o?"kecil":"besar"),f=l(r.api[1],o?"besar":"kecil"),d=o?h:f,p=o?f:h,v=m=>`Api ${m.nama}! Tahan tombol air sampai padam.`;return Du(0,t,e),[Nu(1,n,`Ada api di ${Zd[c.jenis]}! Memadamkan api itu tugas petugas pemadam. Ayo ke sana, ikuti panah.`,"\u{1F692} Ke api!",[c]),Rl(1,n,c,v(c),`\u{1F525} Api ${c.nama}!`),Nu(2,s,`Ada lagi, di ${Zd[u.jenis]}. Ayo ke sana!`,"\u{1F692} Ayo lagi!",[u]),Rl(2,s,u,v(u),`\u{1F525} Api ${u.nama}!`),Nu(3,r,"Sekarang ada dua api. Ayo ke sana!","\u{1F692} Dua api!",[h,f]),{ronde:3,jenis:"pilih",benar:"kecil",say:"Padamkan yang kecil dulu. Yang mana api kecil?",text:"Mana yang kecil?",opsi:[h,f].map(m=>({n:m.nama,svg:pv[m.nama],label:"Api "+m.nama})),bantu:["Kecil itu yang pendek. Coba lihat lagi.","Lihat apinya. Cari yang paling kecil.","Yang ini, api kecil!"],saatSalah:()=>{d.kejut=1.2},puji:{say:"Betul! Itu api kecil.",text:"\u{1F44D} Kecil!"},sesudah:1.8},Rl(3,r,d,"Tahan tombol air. Padamkan api kecil.","\u{1F525} Api kecil!"),Rl(3,r,p,"Sekarang api besar! Tahan lebih lama.","\u{1F525} Api besar!")]},langkah:Du,pesta:(i,t,e,n)=>Du(i,e,n),bereskan(i,t){t.lidah.kosong(),t.wadah[0].kosong(),t.wadah[1].kosong(),t.api.length=0,t.mobil=null}};var oi={x:-3.5,z:6.2},ku=[{x:-8.4,z:-.8},{x:-3.5,z:-3.6},{x:1.4,z:-.8}],xv=3.1,Qr=[{warna:"merah",hex:"#e8364f",gelap:"#b81f38",bentuk:"lingkaran"},{warna:"kuning",hex:"#ffc019",gelap:"#c98d00",bentuk:"bintang"},{warna:"biru",hex:"#2f80ed",gelap:"#1d5cb4",bentuk:"kotak"},{warna:"hijau",hex:"#2fae57",gelap:"#1f8040",bentuk:"segitiga"}];function ta(i,t,e,n,s,r,a,o,l){let c=t==="lingkaran"?16:t==="bintang"?10:t==="kotak"?4:3,u=f=>{let d=f*Math.PI*2/c+(t==="kotak"?Math.PI/4:0),p=t==="bintang"&&f%2?a*.48:t==="kotak"?a*1.15:t==="lingkaran"?a:a*1.2,v=Math.sin(d)*p,m=Math.cos(d)*p;return o?[n+v,s,r-m]:[n+v,s+m,r]},h=[n,s,r];for(let f=0;f<c;f++)l?i.tri(e,h,u(f),u((f+1)%c)):i.tri(e,h,u((f+1)%c),u(f))}function _v(i){let t=new Pt;t.box(i.gelap,0,.1,0,2.3,.2,2.3,.06);for(let e of[-1,1])t.box(i.hex,e*1.08,.6,0,.22,1.1,2.35,.08),t.box(i.hex,0,.6,e*1.08,2.35,1.1,.22,.08);return t.box("#ffffff",0,.62,1.22,1,.9,.06,.02),ta(t,i.bentuk,i.hex,0,.62,1.26,.34),t.box("#6c7791",0,1.8,-1.2,.16,1.6,.16,0),t.box(i.hex,0,3.15,-1.2,2.2,2.2,.2,.3),t.box("#ffffff",0,3.15,-1.07,1.86,1.86,.08,.25),ta(t,i.bentuk,i.hex,0,3.15,-1.01,.7),t.box("#ffffff",0,3.15,-1.33,1.86,1.86,.08,.25),ta(t,i.bentuk,i.hex,0,3.15,-1.39,.7,!1,!0),t.geometry()}function yv(i){let t=new Pt;return t.box(i.hex,0,.6,0,1.3,1.2,1.3,.18),t.box("#ffffff",0,1.2,0,.98,.05,.98,0),ta(t,i.bentuk,i.hex,0,1.24,0,.38,!0),t.box("#ffffff",0,.6,.66,.9,.86,.04,0),ta(t,i.bentuk,i.hex,0,.6,.69,.32),t.geometry()}function vv(){let i=new Pt;return i.box("#39415a",0,.06,0,.7,.12,.7,.03),i.cone("#ff8c1f",0,.62,0,.28,1.05,10),i.cyl("#ffffff",0,.58,0,.14,.18,.16,10),i.geometry()}function Mv(){let i=new Pt;return i.cone("#c98d52",0,.55,0,1.3,1.1,9),i.cone("#b87c44",.9,.35,.5,.8,.7,8),i.ball("#d9a066",-.9,.15,.6,.28,0),i.ball("#b87c44",-.5,.12,1.1,.2,0),i.geometry()}var tp=[[-11,3.4],[-11.2,-3.6],[-8,-6],[1.2,-5.4],[4.4,-2.6],[-9.4,10.6],[1.8,11]];function bv(i,t,e){let n=1.6-.4*Math.cos(t)-2.85*Math.sin(t),s=.6-.4*Math.sin(t)+2.85*Math.cos(t),r=.55,a=Math.sin(i.heading),o=Math.cos(i.heading);e.x=i.x+r*o+s*a,e.y=n+.35,e.z=i.z-r*a+s*o}var Il={x:0,y:0,z:0},Sv=.7;function ep(i,t,e){let n=t.waktu(),s=e.kendaraan,r=e.kini;e.lengan+=((r&&r.st==="angkut"?-.4:0)-e.lengan)*Math.min(1,i*7),s.mesh.lengan.rotation.x=e.lengan;for(let a=0;a<e.kotak.length;a++){let o=e.kotak[a];o.geleng=Math.max(0,o.geleng-i),o.senang=Math.max(0,o.senang-i);let l=o.geleng>0?Math.sin(o.geleng*22)*Math.min(1,o.geleng):0,c=1+Math.sin(o.senang*16)*o.senang*.12;e.wadah[o.w].taruh(0,o.x+l*.35,0,o.z,l*.22,c,0,l*.1)}for(let a=0;a<e.benda.length;a++){let o=e.benda[a],l=o.x,c=o.y,u=o.z,h=0,f=1;o.st==="tunggu"?(c=Math.abs(Math.sin(n*3))*.22,h=Math.sin(n*1.4)*.25):o.st==="angkut"?(o.k=Math.min(1,o.k+i/.45),bv(s.st,e.lengan,Il),l=o.x+(Il.x-o.x)*o.k,c=Il.y*o.k,u=o.z+(Il.z-o.z)*o.k,h=s.st.heading*o.k,f=1-.15*o.k,o.dx=l,o.dy=c,o.dz=u):o.st==="lempar"&&(o.k=Math.min(1,o.k+i/Sv),l=o.dx+(o.x-o.dx)*o.k,c=o.dy+(o.y-o.dy)*o.k+Math.sin(o.k*Math.PI)*2.2,u=o.dz+(o.z-o.dz)*o.k,f=.85+.15*o.k,o.k>=1&&(o.st=o.akhir)),e.balok[o.w].taruh(0,l,c,u,h,f)}}function np(i,t,e,n,s){i.st="lempar",i.k=0,i.x=t,i.y=e,i.z=n,i.akhir=s}function wv(i,t,e){for(let n=0;n<4;n++)t.wadah[n].kosong(),t.balok[n].kosong();t.benda.length=0,t.kini=null,t.kotak.length=0;for(let n=0;n<e.length;n++){let s=ku[e.length===2?n*2:n],r=e[n];t.wadah[r].ambil(),t.kotak.push({w:r,x:s.x,z:s.z,geleng:0,senang:.5});for(let a=0;a<8;a++){let o=a*.785;i.partikel("#efe2c4",s.x+Math.cos(o)*1.3,.3,s.z+Math.sin(o)*1.3,Math.cos(o)*1.5,1.6,Math.sin(o)*1.5,.28,.6,3)}}}function Pl(i,t,e,n){let s=t.indexOf(e),r=ku[t.length===2?s*2:s],a=Qr[e],o=`${a.warna}, gambarnya ${a.bentuk}`;return{ronde:i,jenis:"antar",r:xv,benda:{x:oi.x,z:oi.z,warna:a.warna},tujuan:t.map((l,c)=>{let u=ku[t.length===2?c*2:c];return{x:u.x,z:u.z,warna:Qr[l].warna}}),say:`Ambil balok ${o}. Antar ke kotak ${a.warna}.`,text:`Ke kotak ${a.warna}!`,bantu:["Lihat warnanya. Cari kotak yang warnanya sama.",`Balokmu ${o}. Cari gambar ${a.bentuk} yang besar.`,`Ikuti panah. Itu kotak ${a.warna}.`],saatMulai(l,c){n&&wv(l,c,t),c.kini={w:e,st:"lempar",k:0,x:oi.x,y:0,z:oi.z,dx:oi.x,dy:6,dz:oi.z,akhir:"tunggu"},c.benda.push(c.kini),c.balok[e].ambil()},ambil(l,c){let u=c.kini;u.st="angkut",u.k=0,u.x=oi.x,u.z=oi.z,l.nada(220,.35,"square",.07,520)},taruh(l,c,u){np(u.kini,r.x,.2,r.z,"masuk"),u.kotak[s].senang=1,u.kini=null,c.nada(600,.2,"triangle",.15,900),c.nada(900,.25,"triangle",.15,1200,.18);for(let h=0;h<10;h++){let f=h*.63;c.partikel(a.hex,r.x,1.5,r.z,Math.cos(f)*2.5,4,Math.sin(f)*2.5,.2,.9,8)}},kembali(l,c,u){np(u.kini,oi.x,0,oi.z,"tunggu")},saatSalah(l,c,u){for(let h=0;h<u.kotak.length;h++)Qr[u.kotak[h].w].warna===l.warna&&(u.kotak[h].geleng=1.3)},puji:{say:`Betul! Balok ${a.warna} masuk ke kotak ${a.warna}.`,text:"\u{1F44D} Cocok!"},sesudah:2.6}}var ip={id:"ekskavator",bintang:"kota_3",stiker:2,ikon:"ekskavator",kendaraan:"ekskavator",penanda:{x:-21.8,z:26.5,bentuk(i){i.box("#39415a",0,-.34,0,1.3,.32,.7,.14),i.box("#ffb400",-.15,-.02,0,.9,.36,.7,.1),i.box("#ffb400",-.35,.35,0,.5,.46,.5,.08),i.box("#bfe9ff",-.32,.39,0,.38,.24,.56,.03),i.rbox("#ffc928",.34,.36,0,.18,.86,.24,.05,0,0,-.7),i.rbox("#ffc928",.74,.36,0,.16,.7,.2,.04,0,0,.55),i.box("#7a8399",.9,0,0,.38,.3,.44,.08)}},mulai:{x:-.6,z:11.6,h:Math.PI},ajakan:{say:"Mau menjalankan ekskavator? Tekan tombol besar!",text:"Main ekskavator!"},selesai:{say:"Hebat! Semua balok sudah di kotak yang warnanya sama.",text:"\u{1F389} Pintar!"},pasang(i,t){return{wadah:Qr.map(e=>t.kolam(_v(e),t.lambert,1)),balok:Qr.map(e=>t.kolam(yv(e),t.lambert,1)),kerucut:t.kolam(vv(),t.lambert,tp.length),tanah:t.kolam(Mv(),t.lambert,1),kotak:[],benda:[],kini:null,kendaraan:null,lengan:0}},siapkan(i,t,e){e.kendaraan=t.kendaraan("ekskavator"),e.lengan=0,e.kotak.length=0,e.benda.length=0,e.kini=null;for(let[c,u]of tp)e.kerucut.taruh(e.kerucut.ambil(),c,0,u);e.tanah.taruh(e.tanah.ambil(),-10.2,0,-5.6);let n=c=>{let u=[0,1,2,3];for(let h=3;h>0;h--){let f=i(h+1),d=u[h];u[h]=u[f],u[f]=d}return u.slice(0,c)},s=n(2),r=n(3),a=n(3),o=a[i(3)],l=a[(a.indexOf(o)+1+i(2))%3];return[Pl(1,s,s[i(2)],!0),Pl(2,r,r[i(3)],!0),Pl(3,a,o,!0),Pl(3,a,l,!1)]},langkah:ep,pesta(i,t,e,n){ep(i,e,n),n.kendaraan.mesh.lengan.rotation.x=-.3+Math.sin(t*6)*.3;for(let s=0;s<n.kotak.length;s++)n.kotak[s].senang<=0&&(n.kotak[s].senang=.8)},bereskan(i,t){for(let e=0;e<4;e++)t.wadah[e].kosong(),t.balok[e].kosong();t.kerucut.kosong(),t.tanah.kosong(),t.kendaraan&&(t.kendaraan.mesh.lengan.rotation.x=0),t.kotak.length=0,t.benda.length=0,t.kini=null,t.kendaraan=null,t.lengan=0}};var sn=Math.PI,Fu=7,Av=3.5,Tv=4.5,Ev=2.5,Dl=[{sb:"x",garis:4,arah:1,lajur:-18.45,h:sn/2,tx:4.3,tz:-20.9,awal:"merah"},{sb:"x",garis:-7.5,arah:-1,lajur:18.45,h:-sn/2,tx:-7.8,tz:20.9,awal:"hijau"},{sb:"z",garis:2.5,arah:-1,lajur:-18.45,h:sn,tx:-20.9,tz:3.9,awal:"merah"}],sp=(i,t)=>i.sb==="x"?{x:i.garis-i.arah*t,z:i.lajur}:{x:i.lajur,z:i.garis-i.arah*t},Rv=["merah","kuning","hijau"],Ou=[5.05,3.9,2.75],li=.5,fs=[{x:-18.45,dari:14,henti:4.2,h:sn,cat:"#4aa8ff"},{x:-15.55,dari:-11,henti:-3.6,h:0,cat:"#ffd23f"}];function Cv(i,t,e,n,s){let r=Math.sin(s),a=Math.cos(s),o=t.p,l=t.n;for(let c=0;c<o.length;c+=3)i.p.push(e+o[c]*a+o[c+2]*r,o[c+1],n-o[c]*r+o[c+2]*a),i.n.push(l[c]*a+l[c+2]*r,l[c+1],-l[c]*r+l[c+2]*a);for(let c of t.c)i.c.push(c)}var lp=(i,t,e,n,s,r=.1)=>i.cyl(t,0,e,n,s,s,r,20,sn/2);function Iv(){let i=new Pt;return i.cyl("#5a6580",0,1.1,-.1,.16,.2,2.2,8),i.box("#ffc928",0,3.9,-.14,1.66,3.72,.34,.12),i.box("#2b3346",0,3.9,.02,1.46,3.52,.3,.1),["#5c2630","#5a4a20","#1f4a30"].forEach((t,e)=>{lp(i,t,Ou[e],.18,.47),i.box("#171d2b",0,Ou[e]+.52,.3,.9,.09,.34,0)}),i}function Pv(i){let t=new Pt;if(lp(t,["#ff2f45","#ffd000","#19d463"][i],0,0,.5),t.torus("#fff",0,0,.06,.53,.05,0,0,sn*2,24),i===0){t.box("#fff",0,-.13,.09,.42,.3,.04,0);for(let e=0;e<4;e++)t.box("#fff",-.165+e*.11,.14+(e===1||e===2?.04:0),.09,.085,.3,.04,0);t.rbox("#fff",-.27,-.08,.09,.09,.26,.04,0,0,0,.7)}else i===1?(t.box("#2b2238",0,.08,.09,.14,.46,.04,0),t.box("#2b2238",0,-.29,.09,.14,.14,.04,0)):(t.box("#fff",0,-.12,.09,.18,.34,.04,0),t.tri("#fff",[-.32,.03,.11],[.32,.03,.11],[0,.38,.11]));return t.geometry()}function Lv(){let i=new Pt;i.box("#ffffff",0,.72,0,1.9,.62,3.2,.28),i.box("#ffffff",0,1.3,-.25,1.7,.66,1.7,.25),i.box("#9fdcff",0,1.36,-.25,1.76,.38,1.4,.05),i.box("#9fdcff",0,1.36,-.25,1.4,.38,1.76,.05);for(let t of[-.9,.9])for(let e of[-1.05,1.05])i.cyl("#222838",t,.46,e,.46,.46,.36,12,0,0,sn/2);for(let t of[-.58,.58])i.box("#fff6b0",t,.82,1.6,.4,.26,.08,0);return i.geometry()}function Dv(){let i=new Pt;for(let t of[-.18,.18])i.box("#33415f",t,.48,0,.28,.96,.3,.08);i.box("#12998a",0,1.42,0,.76,.94,.46,.16),i.ball("#e8b48c",0,2.2,0,.34,1),i.ball("#3a2a22",0,2.34,-.05,.34,1,.8);for(let t of[-.13,.13])i.ball("#2b2238",t,2.22,.32,.045,0);return i.box("#12998a",-.48,1.38,0,.18,.8,.22,.07),i.rbox("#12998a",.52,1.4,0,.18,.72,.22,.07,0,0,.55),i.ball("#e8b48c",.73,1.08,0,.13,0),i.geometry()}var rp=(i,t)=>`<svg viewBox="0 0 64 64" aria-hidden="true"><path ${i?'transform="matrix(-1 0 0 1 64 0)" ':""}d="M6 16h28V4l26 20-26 20V32H6Z" fill="#2457c5"/><text x="32" y="62" text-anchor="middle" font-size="18" font-weight="900" fill="#1d3557">${t}</text></svg>`,Nv='<svg viewBox="0 0 64 64" aria-hidden="true"><g stroke="#2457c5" stroke-width="6" fill="none" stroke-linecap="round"><circle cx="20" cy="12" r="7"/><path d="M20 20v22M20 42l-7 18M20 42l7 18M20 26l16 14"/><circle cx="48" cy="28" r="6"/><path d="M48 35v13M48 48l-5 12M48 48l5 12M48 38l-12 2"/></g></svg>',kv='<svg viewBox="0 0 64 64" aria-hidden="true"><g stroke="#8b96ad" stroke-width="6" fill="none" stroke-linecap="round"><circle cx="38" cy="10" r="7"/><path d="M36 20L28 38M28 38l14 8-4 14M28 38L14 54M34 24l16 8M34 24l-18 2"/></g><path d="M8 8l48 48" stroke="#e8364f" stroke-width="7" stroke-linecap="round"/></svg>';function js(i,t,e){let n=Dl[t],s=Rv.indexOf(e);i.fase[t]=e;for(let r=0;r<3;r++){let a=Math.sin(n.h+sn),o=Math.cos(n.h+sn);i.lampu[r].taruh(t,n.tx+a*.27,r===s?Ou[r]:-9,n.tz+o*.27,n.h+sn,r===s?1:0)}}function Ll(i,t,e,n,s){i.say=e,i.text=n,i.bantu=s,t.ucap(e,n,3)}var ea=["Lampu merah artinya berhenti. Lepas jarimu dan tunggu.","Tunggu ya. Nanti lampu di bawah menyala hijau.","Diam dulu. Lampu merah, mobil berhenti."],ap=["Lampu hijau artinya jalan. Geser jarimu.","Ikuti panah. Hijau, ayo jalan.","Taruh jari, lalu dorong ke atas."];function Uu(i,t){let e=Dl[i],n=sp(e,-.2),s=sp(e,i===1?-4.5:-5);return{ronde:i?2:1,jenis:"patuh",garis:{x:n.x,z:n.z,r:5},x:s.x,z:s.z,tunjuk:{x:e.tx,z:e.tz,y:7.2},boleh:(r,a)=>a.boleh,saatMulai(r,a){a.boleh=!1,a.t=0,a.puji=!1,js(a,i,e.awal),t.par.laju=Fu},langkah(r,a,o){let l=t.st,c=(e.garis-l[e.sb])*e.arah,u=o.fase[i];o.boleh||(u==="hijau"?c<13&&Math.abs(l[e.sb==="x"?"z":"x"]-e.lajur)<3&&(js(o,i,"kuning"),o.t=0,t.par.laju=Av,Ll(this,a,"Lampu kuning! Pelan-pelan, bersiap berhenti.","\u{1F7E1} Pelan!",ea)):u==="kuning"?(o.t+=r,o.t>=Ev&&(js(o,i,"merah"),o.t=0,Ll(this,a,"Lampu merah. Berhenti.","\u270B Berhenti!",ea))):c<8&&Math.abs(l.speed)<1&&(o.puji||(o.puji=!0,Ll(this,a,"Bagus! Kamu berhenti di lampu merah. Tunggu lampu hijau, ya.","\u270B Tunggu",ea)),o.t+=r,o.t>=Tv&&(js(o,i,"hijau"),o.boleh=!0,t.par.laju=Fu,Ll(this,a,"Lampu hijau! Sekarang boleh jalan.","\u2B06\uFE0F Jalan!",ap),a.nada(660,.15,"triangle",.14,990))))},...[{say:"Ada lampu lalu lintas. Lampu di atas merah, artinya berhenti. Maju sampai garis putih.",text:"\u{1F6A6} Lihat lampu!",bantu:ea},{say:"Lampunya hijau. Jalan, sambil lihat lampunya.",text:"\u{1F6A6} Lihat lampu!",bantu:ap},{say:"Satu lampu lagi. Merah berhenti, hijau jalan.",text:"\u{1F6A6} Satu lagi!",bantu:ea}][i],puji:{say:["Hebat! Merah berhenti, hijau jalan.","Pintar! Kuning bersiap, merah berhenti.","Kamu pengemudi yang sabar!"][i],text:"\u{1F44D} Hebat!"},sesudah:2}}function cp(i,t,e){for(let n of i.pagar)n.mati=!t;i.gerbang.mati=!e}function op(i,t){if(!t.gandeng)return;let e=i.posisi();t.dewasa.taruh(0,e.x-Math.cos(e.h)*.85,0,e.z+Math.sin(e.h)*.85,e.h)}function Uv(i,t){if(t.jalan)for(let e=0;e<2;e++){let n=fs[e],s=n.henti-t.z[e],r=Math.abs(s);if(r>0){let a=Math.min(r,(t.jalan===1?r>5?.6:0:Math.min(5,r*1.3+.4))*i);t.z[e]+=Math.sign(s)*a,t.mobil.taruh(e,n.x,0,t.z[e],n.h)}}}function Fv(i,t){t.tahap="kaki",i.naik("mobil",{x:-22.8,z:li,h:sn/2}),i.turun(-22.8,li,sn/2),cp(t,!0,!0),js(t,2,"merah"),t.dewasa.ambil(),t.dewasa.taruh(0,-22.4,0,li+1.2,sn/2)}var up={id:"lampu",bintang:"kota_4",stiker:3,ikon:"lampu",kendaraan:"mobil",par:{jalur:1.45,laju:Fu},penanda:{x:-12.6,z:6,bentuk(i){i.box("#2b3346",0,.1,0,.7,1.5,.5,.12),["#ff2f45","#ffd000","#19d463"].forEach((t,e)=>{for(let n of[-.25,.25])i.ball(t,0,.56-e*.46,n,.2,1)})}},mulai:{x:-10,z:-18.45,h:sn/2},ajakan:{say:"Mau belajar lampu lalu lintas? Tekan tombol besar!",text:"Main lampu!"},selesai:{say:"Hebat! Merah berhenti, hijau jalan. Kalau menyeberang, selalu pegang tangan orang dewasa.",text:"\u{1F389} Anak hebat!"},pasang(i,t){let e=new Pt,n=Iv();for(let l of Dl){Cv(e,n,l.tx,l.tz,l.h+sn);let c=Math.sign(l.lajur)*18.38;l.sb==="x"?e.box("#fff",l.garis,.053,c,.45,.014,2.65,0):e.box("#fff",c,.053,l.garis,2.65,.014,.45,0)}for(let l=-2;l<=2;l++)e.box("#fff",-17+l*1.12,.056,li,.62,.014,3.4,0);e.box("#fff",-15.62,.053,-1.8,2.65,.014,.35,0);let s=(l,c,u,h)=>{let f={x0:l,x1:c,z0:u,z1:h,y0:0,y1:3,cam:!1,mati:!0};return t.padat.push(f),f},r=new pe({vertexColors:!0}),a=t.tambah(new Xt(e.geometry(),t.lambert));a.visible=!1;let o={jalanan:a,pagar:[s(-23.8,-11.2,li+1.5,li+1.9),s(-23.8,-11.2,li-1.9,li-1.5),s(-24,-23.6,-1.4,2.4),s(-11.6,-11.2,-1.4,2.4)],gerbang:s(-20.3,-19.9,-1.4,2.4),lampu:[0,1,2].map(l=>t.kolam(Pv(l),r,3)),mobil:t.kolam(Lv(),t.lambert,2),dewasa:t.kolam(Dv(),t.lambert,1),fase:["","",""],z:[0,0],jalan:0,tahap:"",gandeng:!1,boleh:!1,t:0,puji:!1};for(let l=0;l<2;l++)o.mobil.warna(l,fs[l].cat);return o},siapkan(i,t,e){let n=t.kendaraan("mobil");Object.assign(e,{st:n.st,tahap:"mobil",jalan:0,gandeng:!1,boleh:!1,t:0}),e.jalanan.visible=!0;for(let a=0;a<3;a++)for(let o of e.lampu)o.ambil();Dl.forEach((a,o)=>js(e,o,a.awal));let s=(a,o,l,c)=>({ronde:3,jenis:"pilih",benar:a,say:o,text:a==="kanan"?"\u{1F449} Kanan?":"\u{1F448} Kiri?",opsi:[{n:"kiri",label:"Kiri",svg:rp(!0,"KIRI")},{n:"kanan",label:"Kanan",svg:rp(!1,"KANAN")}],bantu:[l,`${a==="kanan"?"Kanan":"Kiri"} itu panah yang ke ${a}.`,`Ketuk yang ini, ${a}.`],puji:{say:c,text:"\u{1F440} Lihat!"},sesudah:2}),r=[{n:"pegang",label:"Pegang tangan",svg:Nv},{n:"lari",label:"Lari sendiri",svg:kv}];return i(2)&&r.reverse(),[Uu(0,n),Uu(1,n),Uu(2,n),{ronde:3,jenis:"tunggu",t:2.8,say:"Sekarang kita mau menyeberang. Kita jalan kaki, ya.",text:"\u{1F6B6} Jalan kaki"},{ronde:3,jenis:"pergi",x:-20.9,z:li,r:.7,say:"Ayo ke tepi zebra cross. Lalu berhenti.",text:"\u{1F993} Ke zebra!",saatMulai:Fv},{ronde:3,jenis:"pilih",benar:"pegang",opsi:r,say:"Berhenti di tepi jalan. Menyeberang itu bagaimana?",text:"Bagaimana?",bantu:["Jangan lari sendiri. Cari tangan orang dewasa.","Pilih gambar anak yang bergandengan.","Yang ini, pegang tangan."],saatSelesai:()=>{e.gandeng=!0},puji:{say:"Betul! Selalu pegang tangan orang dewasa saat menyeberang.",text:"\u{1F91D} Gandeng!"},sesudah:3},{...s("kanan","Tengok kanan dulu. Ketuk panah kanan.","Mobil terdekat datang dari kanan. Tengok kanan.","Di kanan ada mobil."),saatMulai:()=>{e.jalan=1;for(let a=0;a<2;a++)e.mobil.ambil(),e.z[a]=fs[a].dari,e.mobil.taruh(a,fs[a].x,0,e.z[a],fs[a].h)}},s("kiri","Sekarang tengok kiri.","Lihat juga sebelah kiri.","Di kiri juga ada mobil."),s("kanan","Tengok kanan sekali lagi.","Sekali lagi ke kanan.","Sudah tengok kanan dan kiri."),{ronde:3,jenis:"tunggu",say:"Tunggu sampai semua mobil berhenti. Diam dulu, ya.",text:"\u270B Tunggu",saatMulai:()=>{e.jalan=2,e.t=0},langkah:a=>{e.t+=a},sampai:()=>e.t>2&&e.z[0]===fs[0].henti&&e.z[1]===fs[1].henti,puji:{say:"Mobilnya sudah berhenti. Kamu hebat, mau menunggu!",text:"\u{1F44D} Sabar!"},sesudah:2.4},{ronde:3,jenis:"pergi",x:-13.2,z:li,r:1,rem:!1,say:"Ayo menyeberang di zebra cross. Jalan saja, jangan lari.",text:"\u{1F6B6} Menyeberang!",bantu:["Geser jarimu ke atas, pelan-pelan.","Ikuti panah sampai seberang.","Terus jalan lurus ke depan."],saatMulai:()=>{e.gerbang.mati=!0}},{ronde:3,jenis:"tunggu",t:1.5,say:"Sudah sampai di seberang dengan selamat!",text:"\u{1F389} Selamat!"}]},langkah(i,t,e){if(e.tahap==="kaki"){Uv(i,e),op(t,e);return}let n=e.st,s=n.x-Zt(n.x,-11,11),r=n.z-Zt(n.z,-11,11),a=Math.hypot(s,r),o=0,l=0,c;a>.001?(o=s/a,l=r/a,c=a-6):Math.abs(n.x)>Math.abs(n.z)?(o=Math.sign(n.x),c=Math.abs(n.x)-17):(l=Math.sign(n.z),c=Math.abs(n.z)-17);let u=(Zt(c,.8,2.2)-c)*Math.min(1,8*i);n.x+=o*u,n.z+=l*u;let h=ln(Math.atan2(-l,o)-n.heading);n.heading=ln(n.heading+(Math.abs(h)>.35?h-Math.sign(h)*.35:h*Math.min(1,2*i)))},pesta:(i,t,e,n)=>op(e,n),bereskan(i,t){for(let e of t.lampu)e.kosong();t.mobil.kosong(),t.dewasa.kosong(),t.jalanan.visible=!1,cp(t,!1,!1),Object.assign(t,{tahap:"",jalan:0,gandeng:!1,boleh:!1})}};var hp=[qd,Qd,ip,up].filter(Boolean);var fp=0,En=null;function Se(i,t,e="sine",n=.15,s=0,r=0){if(!R.hooks||R.hooks.muted())return;let a=R.hooks.audio();if(!a)return;let o=a.currentTime+r,l=a.createOscillator(),c=a.createGain();l.type=e,l.frequency.setValueAtTime(i,o),s&&l.frequency.exponentialRampToValueAtTime(s,o+t),c.gain.setValueAtTime(n,o),c.gain.exponentialRampToValueAtTime(.001,o+t),l.connect(c),c.connect(a.destination),l.start(o),l.stop(o+t+.02)}function dp(i,t){if(!En){if(!i||R.hooks.muted())return;let e=R.hooks.audio();if(!e)return;let n=e.createOscillator(),s=e.createBiquadFilter(),r=e.createGain();n.type="sawtooth",s.type="lowpass",s.frequency.value=320,r.gain.value=0,n.connect(s),s.connect(r),r.connect(e.destination),n.start(),En={o:n,g:r,a:e}}En.g.gain.setTargetAtTime(R.hooks.muted()?0:i,En.a.currentTime,.08),En.o.frequency.setTargetAtTime(55+t*7,En.a.currentTime,.1)}function ds(){if(En){try{En.g.gain.value=0,En.o.stop(),En.o.disconnect(),En.g.disconnect()}catch{}En=null}}function Qt(i,t,e=2,n){if(w.sayT>0&&(e<w.sayPri||e===w.sayPri&&e===2)){(!w.queue||e>=w.queue.pri)&&(w.queue={text:i,short:t,pri:e,done:n});return}Hi(i,t,e,n)}function Hi(i,t,e,n){let s=++fp;w.sayT=R.hooks.muted()?1:Math.min(7,.7+i.length*.07),w.sayPri=e,e>=2&&(w.hintSay=i),t&&(w.hint=t,w.hintSay=i,R.ui.sayText.textContent=t,R.ui.say.classList.remove("pop"),R.ui.say.offsetWidth,R.ui.say.classList.add("pop")),R.hooks.say(i,!1,()=>{s===fp&&(w.sayT=Math.min(w.sayT,.25),n&&n())})}var pp=(i,t)=>{w.sayT<=0&&Qt(i,t,1)};var mn=i=>`<svg viewBox="0 0 64 64" aria-hidden="true">${i}</svg>`,mp='<path d="M6 44v-9c0-3 2-5 5-5l6-10c1-2 3-3 5-3h18c2 0 4 1 5 3l6 10c4 0 7 2 7 6v8c0 2-1 3-3 3H9c-2 0-3-1-3-3Z" fill="#e8303f"/><path d="M19 29l5-8h15l6 8Z" fill="#cdeeff"/><g fill="#233"><circle cx="18" cy="47" r="7"/><circle cx="46" cy="47" r="7"/></g><g fill="#fff"><circle cx="18" cy="47" r="3"/><circle cx="46" cy="47" r="3"/></g>',gp='<path d="M32 4c11 9 13 22 11 40H21C19 26 21 13 32 4Z" fill="#fff" stroke="#3b4a7a" stroke-width="3"/><circle cx="32" cy="24" r="6" fill="#35b4ff"/><path d="M21 30L10 50l12-5ZM43 30l11 20-12-5Z" fill="#e8303f"/><path d="M24 46h16l-8 16Z" fill="#ff9a1f"/>',Ov='<rect x="6" y="14" width="52" height="32" rx="8" fill="#ffc928"/><g fill="#cdeeff"><rect x="11" y="20" width="11" height="12" rx="2"/><rect x="26" y="20" width="11" height="12" rx="2"/><rect x="41" y="20" width="12" height="12" rx="2"/></g><path d="M6 37h52" stroke="#e8364f" stroke-width="4"/><g fill="#233"><circle cx="18" cy="48" r="7"/><circle cx="46" cy="48" r="7"/></g><g fill="#fff"><circle cx="18" cy="48" r="3"/><circle cx="46" cy="48" r="3"/></g>',zv='<path d="M6 24h34v22H6Z" fill="#e5333f"/><path d="M40 20h12l7 12v14H40Z" fill="#e5333f"/><path d="M44 24h7l5 9H44Z" fill="#cdeeff"/><path d="M8 17h32M10 12h32M14 12v5M22 12v5M30 12v5" stroke="#8b96ad" stroke-width="3"/><g fill="#233"><circle cx="17" cy="47" r="7"/><circle cx="47" cy="47" r="7"/></g><g fill="#fff"><circle cx="17" cy="47" r="3"/><circle cx="47" cy="47" r="3"/></g>',Bv='<rect x="8" y="44" width="40" height="13" rx="6" fill="#39415a"/><path d="M12 28h24v16H12Z" fill="#ffb400"/><path d="M14 14h16v14H14Z" fill="#ffb400"/><path d="M17 17h10v9H17Z" fill="#cdeeff"/><path d="M34 34L47 12l9 24" stroke="#ffc928" stroke-width="6" fill="none" stroke-linejoin="round"/><path d="M48 34h14l-4 12H48Z" fill="#7a8399"/>',Gv='<rect x="20" y="4" width="24" height="48" rx="10" fill="#39415a"/><rect x="29" y="52" width="6" height="10" fill="#8b96ad"/><circle cx="32" cy="15" r="7" fill="#e8364f"/><circle cx="32" cy="29" r="7" fill="#ffd21f"/><circle cx="32" cy="43" r="7" fill="#3fbb66"/>',xp=["bus","pemadam","ekskavator","lampu"],Zs={bus:mn(Ov),pemadam:mn(zv),ekskavator:mn(Bv),lampu:mn(Gv),main:mn('<circle cx="32" cy="32" r="30" fill="#2457c5"/><path d="M25 18l22 14-22 14Z" fill="#fff"/>'),honk:mn('<path d="M8 25h12l20-14v42L20 39H8Z" fill="#7a3fc0"/><path d="M47 22q8 10 0 20M53 14q15 18 0 36" stroke="#7a3fc0" stroke-width="5" fill="none" stroke-linecap="round"/>'),semprot:mn('<path d="M32 4C22 22 14 32 14 42a18 18 0 0 0 36 0C50 32 42 22 32 4Z" fill="#2f9bff"/><path d="M23 42q1 9 9 11" stroke="#fff" stroke-width="5" fill="none" stroke-linecap="round"/>'),angkat:mn('<rect x="16" y="30" width="32" height="28" rx="6" fill="#ffc928" stroke="#7a5300" stroke-width="3"/><path d="M32 2l13 15h-8v10H27V17h-8Z" fill="#2457c5"/>'),jump:mn('<path d="M32 4l15 17H39v11H25V21H17Z" fill="#2457c5"/><circle cx="32" cy="42" r="7" fill="#ff8c1f"/><path d="M22 60q10-16 20 0" stroke="#2457c5" stroke-width="6" fill="none" stroke-linecap="round"/><path d="M8 58h10M46 58h10" stroke="#2457c5" stroke-width="4" stroke-linecap="round"/>'),enter:mn(mp+'<path d="M32 16L23 6h6V0h6v6h6Z" fill="#2457c5"/>'),exit:mn('<g transform="translate(-6 8) scale(.8)">'+mp+'</g><circle cx="49" cy="10" r="8" fill="#ff8c1f"/><path d="M49 20v16M49 36l-7 12M49 36l8 12M40 28h18" stroke="#2457c5" stroke-width="5" fill="none" stroke-linecap="round"/>'),launch:mn(gp),rocket:mn(gp)};var we={nx:0,nz:0,x:0,z:0,n:!1};function zu(i,t,e,n){if(n.mati)return!1;let s=Zt(i,n.x0,n.x1),r=Zt(t,n.z0,n.z1),a=i-s,o=t-r,l=a*a+o*o;if(l>=e*e)return!1;if(l>1e-8)l=Math.sqrt(l),we.nx=a/l,we.nz=o/l,we.x=s+we.nx*e,we.z=r+we.nz*e;else{let c=i-n.x0,u=n.x1-i,h=t-n.z0,f=n.z1-t,d=Math.min(c,u,h,f);we.nx=d===c?-1:d===u?1:0,we.nz=we.nx?0:d===h?-1:1,we.x=we.nx?we.nx<0?n.x0-e:n.x1+e:i,we.z=we.nz?we.nz<0?n.z0-e:n.z1+e:t}return!0}var Js=4,Nl=3,Vv=[];function _p(i){let t=new Map;for(let e of i)for(let n=Math.floor((e.x0-Nl)/Js);n<=Math.floor((e.x1+Nl)/Js);n++)for(let s=Math.floor((e.z0-Nl)/Js);s<=Math.floor((e.z1+Nl)/Js);s++){let r=n*4096+s,a=t.get(r);a||t.set(r,a=[]),a.push(e)}return(e,n)=>t.get(Math.floor(e/Js)*4096+Math.floor(n/Js))||Vv}var na=(i,t)=>R.zona.sel(i,t);function ci(i,t,e){let n=R.zona.tanah(i,t);for(let s of na(i,t))!s.mati&&s.y1>n&&s.y0===0&&s.y1<=e+.55&&i>s.x0-.3&&i<s.x1+.3&&t>s.z0-.3&&t<s.z1+.3&&(n=s.y1);return n}function ia(i,t){let e=R.zona.fisika.lowong;if(Math.abs(i)>e||Math.abs(t)>e)return!1;for(let n of na(i,t))if(!n.mati&&n.y0<1.5&&n.y1>.5&&i>n.x0-.55&&i<n.x1+.55&&t>n.z0-.55&&t<n.z1+.55)return!1;return!0}var vp="zkea_kota";var Mp=i=>Number.isInteger(i)&&i>=0&&i<=9999,$s,Ai,Bu;function yp(i){let t={};if(i&&typeof i=="object"&&!Array.isArray(i))for(let e of Object.keys(i))Mp(i[e])&&e!=="__proto__"&&(t[e]=i[e]);return t}function kl(){Ai={},Bu=!0;try{let i=JSON.parse(localStorage.getItem(vp));i&&typeof i=="object"&&!Array.isArray(i)&&(Ai=i)}catch{}return typeof Ai.v=="number"&&Ai.v>1&&(Bu=!1),$s={stiker:Array.isArray(Ai.stiker)?Ai.stiker.filter((i,t,e)=>Mp(i)&&i<4&&e.indexOf(i)===t):[],misi:yp(Ai.misi),bulan:yp(Ai.bulan)},$s}var ps=()=>$s||kl();function Gu(){if(Bu)try{localStorage.setItem(vp,JSON.stringify({...Ai,v:1,stiker:$s.stiker,misi:$s.misi,bulan:$s.bulan}))}catch{}}function bp(i,t){let e=ps();e.misi[i]=Math.min(9999,(e.misi[i]||0)+1),t>=0&&t<4&&!e.stiker.includes(t)&&e.stiker.push(t),Gu()}var U={fase:"sepi",def:null,bag:null,langkah:null,i:-1,st:null,t:0,n:0,wrong:0,help:0,idle:0,lama:0,jeda:0,kunci:0,diam:!1,tahan:!1,bawa:!1,umur:0,cekT:0,cekX:0,cekZ:0,dorong:0,tolong:0,lolos:!1,paksa:0,dihitung:!1,bintang:0,jarak:"",par:null,ajak:null},Vu=i=>Math.floor(Math.random()*i),Wi=i=>Math.hypot(D.x-i.x,D.z-i.z);function Sp(i){let t={x:0,z:0,h:0,speed:0},e={...i,Bld:Pt,ucap(n,s="",r=2){Qt(n,s,r)},nada:Se,bunyi:n=>R.hooks.sound(n),partikel(n,s,r,a,o,l,c,u,h,f){R.parts.emit(n,s,r,a,o,l,c,u,h,f)},kembangApi(n,s,r){for(let a=0;a<24;a++){let o=a*ai/24,l=3+a%3;R.parts.emit(["#ffd21f","#ff6b9d","#35b4ff","#7ed957","#ff8c1f"][a%5],n,s,r,Math.cos(o)*l,2+Math.random()*4,Math.sin(o)*l,.24,1.3,8)}},acak:Vu,angkaDekat(n,s){let r=[n-1,n+1,n-2,n+2,n+3,n-3].filter(o=>o>=1&&o<=5).slice(0,s-1),a=[n,...r];for(let o=a.length-1;o>0;o--){let l=Vu(o+1),c=a[o];a[o]=a[l],a[l]=c}return a.map(o=>({n:o}))},posisi(){let n=w.kend;return t.x=D.x,t.z=D.z,t.h=n?n.st.heading:D.yaw,t.speed=n?n.st.speed:Math.hypot(D.vx,D.vz),t},kendaraan:n=>R.zona.kendaraan.find(s=>s.id===n),naik:(n,s)=>wp(e.kendaraan(n),s),turun:(n,s,r)=>Fl(n,s,r),waktu:()=>w.t};return e}function wp(i,t){i.kotak&&(i.kotak.mati=!0),t&&Object.assign(i.st,{x:t.x,z:t.z,heading:t.h,speed:0,spin:0,roll:0,pitch:0,steer:0}),w.mode="car",w.kend=i,w.actLock=.6,w.cut=!0,D.x=i.st.x,D.z=i.st.z,D.y=0,D.vx=D.vy=D.vz=0,D.yaw=Mt.yaw=i.st.heading,R.ui.horn.hidden=!0}function Fl(i=D.x,t=D.z,e=D.yaw){let n=w.kend;n&&us(n),w.mode="walk",w.kend=null,w.actLock=.6;for(let s=0;s<12;s+=.7)for(let r=0;r<12;r++){let a=r*ai/12,o=i+Math.sin(a)*s,l=t+Math.cos(a)*s;if(ia(o,l)){s=99,i=o,t=l;break}}D.x=i,D.z=t,D.y=ci(i,t,.5),D.yaw=e,D.vx=D.vy=D.vz=0,D.grounded=!0,w.cut=!0,ds(),R.ui.horn.hidden=!0}function Ap(i,t){let e=new Pt,n=new pe({vertexColors:!0});e.cyl("#ffffff",0,-.62,0,1.15,1.15,.14,18),e.torus("#ffc928",0,-.55,0,1.15,.16,Math.PI/2,0,ai,18),e.cone("#ffc928",0,-1.15,0,.45,.7,8),t.penanda.bentuk&&t.penanda.bentuk(e);let s=new Xt(e.geometry(!0),n),r=s.geometry.attributes.position;for(let o=0;o<r.count;o++)r.getY(o)<-.75&&r.setY(o,-2.3-r.getY(o));n.side=2,s.computeBoundingSphere&&s.computeBoundingSphere();let a=new ce;return a.add(s),a.position.set(t.penanda.x,3.4,t.penanda.z),i.tambah(a),a}function Tp(){if(U.fase!=="sepi"||w.mode==="rocket"||D.y>1.5||w.mode==="car"&&Math.abs(w.kend.st.speed)>3)return null;let i=null,t=3.2;for(let e of R.zona.misi){let n=Wi(e.penanda);if(U.jarak===e.id){n>6&&(U.jarak="");continue}n<t&&(i=e,t=n)}return U.ajak=i,i}function Ep(i){if(U.fase!=="sepi"||!i)return;let t=R.zona;w.mode==="car"&&Fl(w.kend.st.x,w.kend.st.z);for(let e of t.kendaraan)e.bebas&&us(e);if(Object.assign(U,{fase:"main",def:i,bag:t.bag[i.id],i:-1,t:0,wrong:0,help:0,idle:0,lama:0,jeda:0,diam:!1,tahan:!1,par:null,tolong:0}),w.dalamMisi=!0,w.queue=null,w.sayT=0,w.hello=null,w.left=null,rn(),t.misiMulai&&t.misiMulai(i),i.kendaraan){let e=t.kendaraan.find(n=>n.id===i.kendaraan);i.par&&(U.par=e.par,e.par={...e.par,...i.par}),wp(e,i.mulai)}else Fl(i.mulai.x,i.mulai.z,i.mulai.h);U.langkah=i.siapkan(Vu,t.alat,U.bag),Se(520,.15,"triangle",.16,780),Se(780,.2,"triangle",.16,1040,.16),Rp()}function Rp(){let i=U.langkah[++U.i];if(U.jeda=0,!i)return Wv();U.st=i,U.t=0,U.n=0,U.help=0,U.idle=0,U.lama=0,U.diam=!1,U.bawa=!1,U.lolos=!1,U.paksa=0,U.dihitung=!1,U.umur=0,U.cekT=0,U.cekX=D.x,U.cekZ=D.z,U.dorong=0,i.saatMulai&&i.saatMulai(R.zona.alat,U.bag),i.say&&(Qt(i.say,i.text,2),w.hintSay=i.say),ra({ronde:i.ronde||1,dari:U.langkah.reduce((t,e)=>Math.max(t,e.ronde||1),1)}),i.jenis==="pilih"?(U.kunci=w.t+.5,Xi(i.opsi,Hu)):Xi(null)}function ms(){let i=U.st;i.saatSelesai&&i.saatSelesai(R.zona.alat,U.bag),i.puji&&Qt(i.puji.say,i.puji.text,3),Xi(null),U.diam=!0,U.tahan=!1,Bt.tahan=!1,U.jeda=i.sesudah!==void 0?i.sesudah:i.puji?1.8:.5,U.st=null}function Ul(i){i&&U.wrong++,U.help=Math.min(3,U.help+1),U.idle=0,U.st.jenis!=="tahan"&&(U.lama=0);let t=U.st,e=t.bantu&&t.bantu[U.help-1];e?Qt(e.say||e,e.text||t.text,3):Qt(t.say,t.text,2),t.jenis==="pilih"&&U.help>=3&&Np(t.opsi.findIndex(n=>n.n===t.benar)),w.demo=4}function Hu(i){let t=U.st;U.fase!=="main"||!t||t.jenis!=="pilih"||R.paused||w.t<U.kunci||!t.opsi[i]||(U.kunci=w.t+.9,U.idle=0,w.idle=0,t.opsi[i].n===t.benar?(R.hooks.sound("correct"),ms()):(R.hooks.sound("wrong"),Dp(i),t.saatSalah&&t.saatSalah(i,R.zona.alat,U.bag),Ul(!0)))}function gs(i){U.tahan=i,i&&(U.idle=0)}function Cp(i,t){if(U.fase==="sepi")return;let e=R.zona.alat,n=U.def;if(U.fase==="pesta"){U.t+=i,U.n-=i,U.n<=0&&(U.n=.6,e.kembangApi(D.x+(Math.random()-.5)*7,4+Math.random()*2,D.z+(Math.random()-.5)*7),Se(660,.28,"square",.05,880),Se(880,.28,"square",.05,660,.29)),n.pesta&&n.pesta(i,U.t,e,U.bag),U.t>=4&&Ip();return}n.langkah&&n.langkah(i,e,U.bag);let s=U.st;if(!s){U.jeda-=i,U.jeda<=0&&Rp();return}U.t+=i,s.langkah&&s.langkah(i,e,U.bag),t&&!U.diam?U.idle=0:U.idle+=i,!U.diam&&(s.jenis==="pergi"||s.jenis==="antar"||s.jenis==="patuh"||s.jenis==="tahan"&&s.x!==void 0)&&Hv(i,t,s);let r=e.posisi().speed;switch(s.jenis){case"pergi":{let a=Wi(s)<=(s.r||3.5);if(U.diam=a&&s.rem!==!1,a&&(s.rem===!1||Math.abs(r)<1.5))return ms();break}case"hitung":{U.diam=!0,U.idle=0;let a=s.jeda||1.1,o=s.awal!==void 0?s.awal:1.4;if(U.n<s.n&&U.t>=o+U.n*a){let l=U.n++;s.tiap&&s.tiap(l,e,U.bag);let c=Wn[(s.dari||0)+l];Ks(String((s.dari||0)+l+1)),Hi(c+"!",c+"!",3),Se(520+l*80,.2,"square",.08)}else if(U.n>=s.n&&U.t>=o+s.n*a)return ms();return}case"pilih":U.diam=!0;break;case"tahan":{let a=s.x===void 0||Wi(s)<=(s.r||4);U.diam=a&&s.x!==void 0;let o=U.tahan&&a;if(o&&(U.lama+=i,U.idle=0),s.tiap&&s.tiap(Zt(U.lama/s.lama,0,1),o,i,e,U.bag),U.lama>=s.lama)return ms();break}case"antar":{let a=s.r||3,o=e.posisi().h;if(!U.bawa)U.lolos?Wi(s.benda)>a+1&&(U.lolos=!1):Wi(s.benda)<=a&&(U.bawa=!0,U.idle=0,s.ambil&&s.ambil(e,U.bag));else{s.bawa&&s.bawa(D.x,D.z,o,e,U.bag);let l=s.tujuan.find(c=>Wi(c)<=a);if(!l)U.paksa=0;else{if(l.warna===s.benda.warna)return s.taruh&&s.taruh(l,e,U.bag),ms();U.paksa||(U.paksa=1,U.bawa=!1,U.lolos=!0,R.hooks.sound("wrong"),s.kembali&&s.kembali(l,e,U.bag),s.saatSalah&&s.saatSalah(l,e,U.bag),Ul(!0))}}break}case"patuh":{let a=Wi(s.garis)<=(s.garis.r||3.5),o=s.boleh(e,U.bag);if(a?o&&(U.lolos=!0):(U.paksa=0,U.dihitung=!1,U.tunggu=!1),U.diam=a&&!U.lolos&&!o,U.diam&&t&&(U.paksa+=i,U.paksa>1.5&&!U.dihitung&&(U.dihitung=!0,s.saatSalah&&s.saatSalah(e,U.bag),Ul(!0))),U.diam&&(U.idle=0),U.lolos&&Wi(s)<=(s.r||3.5))return ms();break}case"tunggu":{if(s.diam!==!1&&(U.diam=!0),U.idle=0,s.sampai?s.sampai(e,U.bag):U.t>=s.t)return ms();break}}U.lama+=s.jenis==="pergi"||s.jenis==="antar"?i:0,(U.idle>12||U.lama>30&&(s.jenis==="pergi"||s.jenis==="antar"))&&Ul(!1)}function Hv(i,t,e){U.umur+=i,U.cekT+=i,t>.3&&(U.dorong+=i);let n=!1;if(U.cekT>=4&&(n=w.mode==="car"&&U.dorong>3&&Math.hypot(D.x-U.cekX,D.z-U.cekZ)<1.2,U.cekT=U.dorong=0,U.cekX=D.x,U.cekZ=D.z),!n&&U.umur<90)return;let s=e.jenis==="antar"?U.bawa?e.tujuan.find(r=>r.warna===e.benda.warna):e.benda:e.jenis==="patuh"&&!U.lolos?e.garis:e;if(U.umur=U.cekT=U.dorong=0,U.tolong++,e.jenis==="antar"&&(U.lolos=!1),w.mode==="car"){let r=w.kend.st;r.x=D.x=s.x,r.z=D.z=s.z,r.speed=0}else D.x=s.x,D.z=s.z,D.y=ci(s.x,s.z,.5),D.vx=D.vz=0;w.cut=!0,rn(),Qt("Tara bantu, ya. Sudah dekat!","\u2728 Dibantu Tara",3)}function Wv(){let i=U.def;Object.assign(U,{fase:"pesta",st:null,t:0,n:0,diam:!0,help:0}),U.bintang=U.wrong===0?3:U.wrong<=2?2:1,bp(i.id,i.stiker),zl(ps().stiker,i.stiker),R.hooks.bintang(i.bintang,U.bintang),R.hooks.sound("win"),Xi(null),i.selesai&&Qt(i.selesai.say,i.selesai.text,3),w.wave=4}function Ip(i){if(U.fase==="sepi")return;let t=U.def,e=R.zona,n=e.kendaraan.find(s=>s.id===t.kendaraan);U.fase="sepi",U.st=null,U.diam=!1,U.tahan=!1,Bt.tahan=!1,U.jarak=t.id,t.bereskan&&t.bereskan(e.alat,U.bag),w.mode==="car"&&Fl(w.kend.st.x,w.kend.st.z),n&&us(n),U.par&&(n.par=U.par,U.par=null),w.dalamMisi=!1,e.misiUsai&&e.misiUsai(t),ra(null),Xi(null),i||rn(),U.def=U.bag=U.langkah=null}function sa(i){U.fase!=="sepi"&&(i||(w.queue=null,w.sayT=0),Ip(i),i||Qt("Oke, sudah dulu. Kamu bisa main lagi kapan saja.","\u{1F44B} Selesai!",3))}function Ol(){U.jarak="",U.ajak=null}function Pp(i){let t=U.st;if(i.tampil=!1,U.fase!=="main"||!t)return i;let e=t.tunjuk||null;return!e&&(t.jenis==="pergi"||t.jenis==="tahan"&&t.x!==void 0||t.jenis==="patuh")&&(e=t),t.jenis==="antar"&&(e=U.bawa?U.help>=3?t.tujuan.find(n=>n.warna===t.benda.warna):null:t.benda),e&&(i.x=e.x,i.z=e.z,i.y=e.y||4.6,i.tampil=!(U.diam&&t.jenis!=="patuh")),i}function Lp(){if(U.fase==="sepi")return null;let i=U.st;return{id:U.def.id,fase:U.fase,step:U.i,round:i?i.ronde||1:0,wrong:U.wrong,help:U.help,jenis:i?i.jenis:"",diam:U.diam,target:i?i.jenis==="antar"?U.bawa?i.tujuan.find(t=>t.warna===i.benda.warna):i.benda:i.x!==void 0?{x:i.x,z:i.z}:null:null,benar:i&&i.jenis==="pilih"?i.opsi.findIndex(t=>t.n===i.benar):-1,bintang:U.fase==="pesta"?U.bintang:0,tolong:U.tolong,panah:i&&i.tunjuk?{x:i.tunjuk.x,z:i.tunjuk.z}:null}}var oa=()=>window.matchMedia&&matchMedia("(hover:hover) and (pointer:fine)").matches;function Up(i){let t=e=>i.querySelector(e);R.ui={stage:i,view:t("#kotaView"),stars:t("#kotaStars"),say:t("#kotaSay"),sayText:t("#kotaSayText"),joy:t("#kotaJoy"),knob:t("#kotaJoy i"),finger:t("#kotaFinger"),act:t("#kotaAct"),skip:t("#kotaSkip"),horn:t("#kotaHorn"),fade:t("#kotaFade"),big:t("#kotaBig"),stiker:t("#kotaStiker"),keluar:t("#kotaKeluar"),ronde:t("#kotaRonde"),pilih:t("#kotaPilih")},aa={misi:"",stiker:""}}function Bl(i,t){R.ui.stars.innerHTML=i,R.ui.stars.setAttribute("aria-label",t)}var kp={jump:"Lompat",enter:"Naik mobil",exit:"Turun dari mobil",launch:"Masuk roket",rocket:"Roket terbang",misi:"Main misi",honk:"Klakson",semprot:"Semprot air, tahan",angkat:"Angkat"},aa={misi:"",stiker:""};function Wu(){let i=R.ui,t=!(w.mode==="rocket"&&w.rk.canSkip);i.skip.hidden!==t&&(i.skip.hidden=t);let e=w.mode==="rocket"?"rocket":w.action,n=e==="misi"?U.ajak.ikon:e==="tahan"?U.st.ikon||"semprot":e,s=e==="misi"?"misi-"+n:n;i.act.dataset.k!==s&&(i.act.dataset.k=s,i.act.innerHTML=e==="misi"?Zs[n]+'<i class="kota-main" aria-hidden="true">'+Zs.main+"</i>":Zs[n],i.act.setAttribute("aria-label",e==="misi"?"Main misi":kp[n]||kp.jump))}function zl(i,t){let e=i.join()+":"+t;aa.stiker!==e&&(aa.stiker=e,R.ui.stiker.innerHTML=xp.map((n,s)=>`<span class="${i.includes(s)?"ada":""}${s===t?" baru":""}">${i.includes(s)?Zs[n]:""}</span>`).join(""),R.ui.stiker.setAttribute("aria-label",`${i.length} dari 4 stiker`))}function ra(i){let t=i?i.ronde+"/"+i.dari:"";aa.misi!==t&&(aa.misi=t,R.ui.stage.classList.toggle("misi",!!i),R.ui.keluar.hidden=!i,R.ui.ronde.hidden=!i,i&&(R.ui.ronde.innerHTML=Array.from({length:i.dari},(e,n)=>`<i class="${n<i.ronde?"isi":""}"></i>`).join(""),R.ui.ronde.setAttribute("aria-label",`Ronde ${i.ronde} dari ${i.dari}`)))}var qv=[[],[[2,2]],[[1,1],[3,3]],[[1,1],[2,2],[3,3]],[[1,1],[3,1],[1,3],[3,3]],[[1,1],[3,1],[2,2],[1,3],[3,3]]],Yv=i=>'<svg viewBox="0 0 40 40" aria-hidden="true">'+(qv[i]||[]).map(([t,e])=>`<circle cx="${t*10}" cy="${e*10}" r="4.6" fill="#2457c5"/>`).join("")+"</svg>";function Xi(i,t){let e=R.ui.pilih;e.textContent="",e.hidden=!i,R.ui.stage.classList.toggle("memilih",!!i),i&&i.forEach((n,s)=>{let r=document.createElement("button"),a=!n.ikon&&!n.svg&&typeof n.n=="number";r.type="button",r.className="kota-balon",r.innerHTML=n.svg?n.svg:n.ikon?Zs[n.ikon]:a?Yv(n.n)+"<b></b>":"<b></b>";let o=r.querySelector("b");o&&(o.textContent=a?n.n:n.label||""),r.setAttribute("aria-label",n.label||String(n.n)),n.warna&&(r.style.borderColor=n.warna),r.addEventListener("pointerdown",l=>{l.preventDefault(),l.stopPropagation(),R.hooks.audio(),t(s)}),r.addEventListener("click",l=>{l.detail||t(s)}),e.appendChild(r)})}function Dp(i){let t=R.ui.pilih.children[i];t&&(t.classList.remove("goyang"),t.offsetWidth,t.classList.add("goyang"))}function Np(i){let t=R.ui.pilih.children[i];t&&t.classList.add("sorot")}function rn(){let i=R.ui.fade;i.classList.remove("go"),i.offsetWidth,i.classList.add("go")}function Ks(i){let t=R.ui.big;t.textContent=i,t.classList.remove("go"),t.offsetWidth,t.classList.add("go")}var jv={bg:"#cdefff",senja:"#6a4fb8",malam:"#0b1035"},Fp={id:"kota",buat(i){let t=Rd(i.lembut,i.lambert),e=Id(i.lambert),n=Dd(Tl.length),s=Tl.map(()=>i.bayang.ambil()),r=new ue,a=new ce,o={id:"mobil",mesh:e,st:Je,rumah:{x:4.2,z:5.6,h:Math.PI},bebas:!0,par:$r.mobil,slot:1},l=(y,T,M,x)=>({id:y,mesh:T,st:El(),rumah:{x:M,z:x,h:Math.PI/2},bebas:!1,par:$r[y],kotak:t.parkir[y],slot:i.bayang.ambil()}),c=[o,l("bus",Bd(i.lambert),-13,-27.6),l("pemadam",Gd(i.lambert),13.2,-27.6),l("ekskavator",Vd(i.lambert),-26.5,26.5)];a.add(t.sky,t.group,n,...c.map(y=>y.mesh.g));let u=0,h=!1,f=0,d={x:0,y:0,z:0,tampil:!1};function p(){let y=oa()?"Tekan tombol panah":"Geser jarimu";switch(w.goal){case"stars":return w.got?["Cari bintang lagi! Ikuti panah.","\u2B50 Cari bintang!"]:[`Ayo cari bintang! ${y}, ikuti panah kuning.`,"\u2B50 Cari bintang!"];case"car":return["Ayo naik mobil merah! Ikuti panah.","\u{1F697} Naik mobil!"];case"rocket":return w.mode==="car"?["Jalan ke roket, yuk! Ikuti panah.","\u{1F680} Ke roket!"]:["Ayo ke roket besar! Ikuti panah.","\u{1F680} Ke roket!"];default:return["Hebat! Sekarang bebas jalan-jalan.","\u{1F389} Bebas main!"]}}function v(y){let T=w.got<5?"stars":w.drove?w.launched?w.got<10?"stars":"free":"rocket":"car";if(T!==w.goal&&(w.goal=T,y)){let[M,x]=p();Qt(M,x)}}function m(){let y=w.got>=5?w.drove?w.launched?3:2:1:0;y>f&&(f=y,R.hooks.bintang("kota_0",y))}function g(){Bl(w.got<5?"<b>"+"\u2605".repeat(w.got)+"</b>"+"\u2605".repeat(5-w.got):`<b>\u2605</b> ${w.got}`,`${w.got} bintang`)}function _(y){for(let T=0;T<w.stars.length;T++){let M=w.stars[T];if(!M.got&&w.mode!=="rocket"&&!w.dalamMisi){let A=w.mode==="car"?2.3:1.35;if((D.x-M.x)**2+(D.z-M.z)**2<A*A&&Math.abs(D.y+1-M.y)<2.2){M.got=!0,M.pop=.5,w.got++,R.hooks.sound("correct");for(let P=0;P<14;P++)R.parts.emit(P%2?"#ffd21f":"#fff",M.x,M.y,M.z,Math.cos(P*.9)*3.5,1+Math.random()*4,Math.sin(P*.9)*3.5,.2,.7,7);g();let k=Wn[w.got-1]+"!";if(w.got===5){v(!1);let[P,B]=p();Qt(`${k} Hebat! ${P}`,B)}else w.got===10?(Qt(`${k} Semua bintang sudah terkumpul! Luar biasa!`,"\u{1F31F} Semua!"),R.hooks.sound("win"),v(!1)):(Qt(k,"\u2B50 "+w.got,1),w.hintSay=p()[0]);m()}}M.pop>0&&(M.pop-=y);let x=M.got?w.dalamMisi?0:Math.max(0,M.pop)*3:1;r.position.set(M.x,M.y+Math.sin(w.t*2.4+T)*.18+(M.got?(.5-M.pop)*3:0),M.z),r.rotation.set(0,w.t*2+T,0),r.scale.setScalar(x),r.updateMatrix(),n.setMatrixAt(T,r.matrix),R.blobs.set(s[T],M.x,M.y-1.02,M.z,M.got||w.dalamMisi?0:1.2)}n.instanceMatrix.needsUpdate=!0}function E(y){let T=!w.dalamMisi&&Math.abs(D.x-Zr.x)<3.1&&Math.abs(D.z-Zr.z)<Zr.half&&w.mode!=="rocket";if(T){h||(Qt(w.mode==="car"?"Byur byur! Mobilnya dicuci!":"Hihi, basah! Ini tempat cuci mobil.","\u{1FAE7} Cuci cuci!",1),Se(900,.5,"sine",.06,1500));for(let M=0;M<2;M++)R.parts.emit(M?"#fff":"#bfeaff",D.x+(Math.random()-.5)*4,3.4,D.z+(Math.random()-.5)*3,0,-3,0,.14+Math.random()*.2,.8,3)}else h&&(u=2.5);h=T,u>0&&(u-=y,Math.random()<y*14&&R.parts.emit(Math.random()<.5?"#fff":"#fff29a",D.x+(Math.random()-.5)*3,.6+Math.random()*1.8,D.z+(Math.random()-.5)*3,0,.8,0,.15,.5))}return{id:"kota",grup:a,padat:t.solids,lis:t.eaves,pudar:t.faders,fisika:{gravitasi:25,lompat:9.2,laju:6.4,batas:Ad,tepi:35.5,pagar:Xs,lowong:31.6,amanBatas:30,aman:{x:0,z:12}},tanah:(y,T)=>(y-ri.x)**2+(T-ri.z)**2<32?.22:0,langit:{...jv,dekat:60,jauh:170,kubah:t.sky},mulai:{x:0,z:11,yaw:Math.PI},landasan:{x:ri.x,z:ri.z,turun:6.4,parkir:{x:9.4,z:-21.8,h:-Math.PI/2}},jalan:{pusat:cs,sudut:Vi},kendaraan:c,misi:hp,sapaan:Td,tercebur:{say:"Byur! Ayo kembali ke kota.",text:"\u{1F4A6} Byur!"},sesi(){let y=w.ingat.kota;w.stars=y?y.stars:Tl.map(([T,M,x])=>({x:T,y:x+1.1,z:M,got:!1,pop:0})),w.goal=y?y.goal:"stars",f=y?y.savedStars:0,u=0,h=!1,g()},keluar(){w.ingat.kota={stars:w.stars,goal:w.goal,savedStars:f}},misiMulai(){n.visible=!1},misiUsai(){n.visible=!0,g()},halo(){return{say:oa()?"Halo! Ayo cari bintang! Tekan tombol panah. Spasi untuk lompat.":"Halo! Ayo cari bintang! Geser jarimu untuk jalan.",text:"\u2B50 Cari bintang!",boleh:()=>!w.got}},langkah(y){_(y),E(y)},gambar(y){t.tick(y)},tampil(y){a.visible=y},sudahNyetir(){v(!0),m()},meluncur(){v(!1),m()},pulang(){v(!1),m()},petunjuk(){let[y,T]=p();return{say:y,text:T}},tujuan(){let y=d;if(y.tampil=w.mode!=="rocket",w.goal==="stars"){let T=1e9;y.x=y.y=y.z=0;for(let M of w.stars)if(!M.got){let x=(M.x-D.x)**2+(M.z-D.z)**2;x<T&&(T=x,y.x=M.x,y.z=M.z,y.y=M.y+1.7)}}else w.goal==="car"?(y.x=Je.x,y.z=Je.z,y.y=4,y.tampil=y.tampil&&w.mode!=="car"):w.goal==="rocket"?(y.x=ri.x,y.z=ri.z,y.y=11.6):y.tampil=!1;return y},lepas(){}}}};function Qs(){let i=new Set,t=e=>{if(!e.userData.inti){i.add(e);for(let n of["map","alphaMap","emissiveMap"])e[n]&&!e[n].userData.inti&&i.add(e[n])}};return{pakai(e){return i.add(e),e},pohon(e){return e.traverse(n=>{if(!n.userData.inti){if(n.geometry&&i.add(n.geometry),n.material)for(let s of[].concat(n.material))t(s);n.isInstancedMesh&&i.add(n)}}),e},lepas(){for(let e of i)e.dispose();i.clear()},get jumlah(){return i.size}}}function Gl(i,t,e){let n=new He(i,t,e),s=new ue,r=new Array(e).fill(!1),a=new Et;n.instanceMatrix.setUsage(An),n.frustumCulled=!1,s.rotation.order="YXZ";let o=0,l=(c,u,h,f,d,p,v,m)=>{s.position.set(u,h,f),s.rotation.set(v,d,m),s.scale.setScalar(p),s.updateMatrix(),n.setMatrixAt(c,s.matrix),n.instanceMatrix.needsUpdate=!0};for(let c=0;c<e;c++)l(c,0,-9,0,0,0,0,0);return n.visible=!1,{mesh:n,ambil(){let c=r.indexOf(!1);return c>=0&&(r[c]=!0,o++,n.visible=!0),c},taruh(c,u,h,f,d=0,p=1,v=0,m=0){l(c,u,h,f,d,p,v,m)},warna(c,u){n.setColorAt(c,a.set(u)),n.instanceColor.needsUpdate=!0},lepas(c){r[c]&&(r[c]=!1,l(c,0,-9,0,0,0,0,0),--o||(n.visible=!1))},kosong(){for(let c=0;c<e;c++)this.lepas(c)}}}function qu(i,t,e,n,s,r){let a=R.zona.occ,o=1;for(let l=0;l<a.length;l++){if(a[l].mati)continue;let c=Hl(a[l],i,t,e,n-i,s-t,r-e,.1,o);c>0&&(o=c)}return o}function Hl(i,t,e,n,s,r,a,o,l){let c=0,u=l;if(Math.abs(s)<1e-6){if(t<i.x0-o||t>i.x1+o)return 0}else{let h=(i.x0-o-t)/s,f=(i.x1+o-t)/s;if(h>f){let d=h;h=f,f=d}h>c&&(c=h),f<u&&(u=f)}if(Math.abs(r)<1e-6){if(e<i.y0-o||e>i.y1+o)return 0}else{let h=(i.y0-o-e)/r,f=(i.y1+o-e)/r;if(h>f){let d=h;h=f,f=d}h>c&&(c=h),f<u&&(u=f)}if(Math.abs(a)<1e-6){if(n<i.z0-o||n>i.z1+o)return 0}else{let h=(i.z0-o-n)/a,f=(i.z1+o-n)/a;if(h>f){let d=h;h=f,f=d}h>c&&(c=h),f<u&&(u=f)}return c<=u?c:0}var Zv=1.42,Xu=[.45,-.45,.9,-.9,1.4,-1.4,2,-2,2.6,-2.6,nn];function Vl(i,t,e){let n=-Math.sin(i),s=-Math.cos(i),r=e*Math.cos(t)+.4,a=R.zona.occ,o=t;for(let l=-1;l<=1;l++){let c=Mt.tx-s*l*.25,u=Mt.tz+n*l*.25;for(let h=0;h<a.length;h++){let f=a[h];if(f.mati||f.y1<=Mt.ty)continue;let d=0,p=r;if(Math.abs(n)<1e-6){if(c<f.x0-.2||c>f.x1+.2)continue}else{let _=(f.x0-.2-c)/n,E=(f.x1+.2-c)/n;if(_>E){let y=_;_=E,E=y}_>d&&(d=_),E<p&&(p=E)}if(Math.abs(s)<1e-6){if(u<f.z0-.2||u>f.z1+.2)continue}else{let _=(f.z0-.2-u)/s,E=(f.z1+.2-u)/s;if(_>E){let y=_;_=E,E=y}_>d&&(d=_),E<p&&(p=E)}if(d>p||f.y0>Mt.ty&&Math.atan((f.y0-Mt.ty)/Math.max(p,.1))>=t)continue;let v=Math.atan((f.y1+.35-Mt.ty)/Math.max(d,.35)),m=Math.acos(Zt((d-.3)/e,0,1)),g=Math.min(Zv,v,m);g>o&&(o=g)}}return o}function Ti(i,t,e,n){let s=R.camera,r=R.ghost,a=w.mode==="car",o=R.reduced?1:1.7,l=a?w.kend.st:null;Mt.tx+=(D.x-Mt.tx)*(n?1:ze(12,i)),Mt.tz+=(D.z-Mt.tz)*(n?1:ze(12,i)),Mt.ty+=(Math.max(0,D.y)+1.3-Mt.ty)*(n?1:ze(5,i));let c=s.aspect<.8,u=(a?w.kend.par.kamJarak:8.4)*(c?1.12:1),h=a?w.kend.par.kamTunduk:.4;Mt.dist+=(u-Mt.dist)*(n?1:ze(3,i));let f=0;if(t&&(f=-Math.sin(e)*t*(a?1.25*Math.min(1,Math.abs(l.speed)/4):.95),a&&(f+=Zt(ln(l.heading-Mt.yaw)*2,-1.3,1.3)*Math.max(0,Math.cos(e))*Math.min(1,Math.abs(l.speed)/5))),Vl(Mt.yaw,h,Mt.dist)>h+.5){for(let M=0;M<Xu.length;M++)if(Vl(Mt.yaw+Xu[M],h,Mt.dist)<h+.3){f+=Zt(Xu[M]*1.5,-1.2,1.2);break}}f=Zt(f,-o,o),Mt.rate=n?0:Mt.rate+Zt(f-Mt.rate,-6*i,6*i),Mt.yaw=ln(Mt.yaw+Mt.rate*i);let d=Math.max(Vl(Mt.yaw,h,Mt.dist),Vl(Mt.yaw+Mt.rate*.3,h,Mt.dist));Mt.pitch=n?d:Mt.pitch+Zt((d-Mt.pitch)*ze(d>Mt.pitch?9:1.8,i),-1.2*i,2.4*i);let p=Math.cos(Mt.pitch)*Mt.dist,v=Mt.tx-Math.sin(Mt.yaw)*p,m=Mt.ty+Math.sin(Mt.pitch)*Mt.dist,g=Mt.tz-Math.cos(Mt.yaw)*p;if(!n){let M=s.position,x=v-M.x,A=m-M.y,k=g-M.z,P=Math.hypot(x,A,k),B=33*i;if(P>B){let I=B/P;v=M.x+x*I,m=M.y+A*I,g=M.z+k*I}}let _=v-D.x,E=m-D.y-1.1,y=g-D.z,T=Math.hypot(_,E,y);if(T<4.5&&T>.01&&D.y>-.1){let M=4.5/T;v=D.x+_*M,m=D.y+1.1+E*M,g=D.z+y*M}s.position.set(v,m,g),s.lookAt(Mt.tx,Mt.ty+.45,Mt.tz),r.visible=qu(Mt.tx,Mt.ty,Mt.tz,v,m,g)<.9,r.visible&&(r.position.set(D.x,D.y+1.1,D.z),r.quaternion.copy(s.quaternion)),Jv(i,n)}function Jv(i,t){let e=R.camera.position,n=D.x,s=D.y+1,r=D.z,a=R.zona.pudar;for(let o=0;o<a.length;o++){let l=a[o],c=1;if(e.x>l.x0-1.2&&e.x<l.x1+1.2&&e.z>l.z0-1.2&&e.z<l.z1+1.2&&e.y>l.y0-1&&e.y<l.y1+1.2)c=0;else{let u=n>l.x0&&n<l.x1&&r>l.z0&&r<l.z1,h=e.x-n,f=e.y-s,d=e.z-r;(u||Hl(l,n,s,r,h,f,d,.5,1)>0||Hl(l,n,s,r,h,f,d,.25,1)>0||Hl(l,n,s,r,h,f,d,0,1)>0)&&(c=.22)}l.o=t?c:l.o+(c-l.o)*ze(c<l.o?12:4,i);for(let u=0;u<l.parts.length;u++){let h=l.parts[u];h.visible=l.o>.04,h.material.opacity=l.o,h.material.depthWrite=l.o>.6}}}var la=[{dpr:1.75,partikel:170,hias:1},{dpr:1.25,partikel:170,hias:2},{dpr:1,partikel:110,hias:2},{dpr:.8,partikel:70,hias:3}],Jt={tingkat:0,fps:60,sum:0,n:0,cepat:0,sejak:0,larang:-1,naik:!1,buang:!1};function Op(){Object.assign(Jt,{tingkat:0,fps:60,sum:0,n:0,cepat:0,sejak:0,larang:-1,naik:!1,buang:!1})}function ca(){Jt.sum=Jt.n=0,Jt.buang=!0}function zp(i){if(Jt.sum+=i,Jt.sejak+=i,++Jt.n<60)return!1;let t=Jt.sum/Jt.n;return Jt.sum=Jt.n=0,Jt.buang?(Jt.buang=!1,!1):(Jt.fps=Math.round(1e3/t),t>24?(Jt.cepat=0,Jt.tingkat>=la.length-1?!1:(Jt.naik&&(Jt.larang=Jt.tingkat),Jt.tingkat++,Jt.sejak=0,Jt.naik=!1,!0)):(Jt.cepat=t<17.5?Jt.cepat+1:0,Jt.cepat>=8&&Jt.sejak>=2e4&&Jt.tingkat>0&&Jt.tingkat-1!==Jt.larang?(Jt.tingkat--,Jt.sejak=0,Jt.cepat=0,Jt.naik=!0,!0):!1))}var Wl={};function Ju(i){return i.versi!==void 0&&i.versi!=="8098db67ca"?!1:(Wl[i.id]=i,!0)}var Yu={bulan:"bulan.js",uji:"zona-uji.js"},ju={};function $u(i){return Wl[i]?Promise.resolve(i):Object.prototype.hasOwnProperty.call(Yu,i)?ju[i]||(ju[i]=new Promise((t,e)=>{let n=document.createElement("script"),s=!1,r=o=>{s||(s=!0,clearTimeout(a),delete ju[i],o?t(i):(n.remove(),e(new Error(Yu[i]))))},a=setTimeout(()=>r(!1),15e3);n.src=Yu[i]+"?v=8098db67ca",n.onload=()=>r(!!Wl[i]),n.onerror=()=>r(!1),document.head.appendChild(n)})):Promise.reject(new Error("zona"))}var ua=40,Zu=2,$v={ambil:()=>Zu<ua?Zu++:ua-1},ha=Qs();function Ku(i){Zu=2;let t=new ce,e=Sp({lambert:R.lambert,lembut:R.lembut,bayang:$v,sumber:ha,kolam:(r,a,o)=>{let l=Gl(r,a,o);return t.add(l.mesh),l},tambah:r=>(t.add(r),r),bayangan:(r,a,o,l,c,u,h)=>R.blobs.set(r,a,o,l,c,u,h)}),n=Wl[i].buat(e);n.alat=e,e.zona=n,e.padat=n.padat,n.bag={},n.penanda=[];let s=new Pt;for(let r of n.misi)n.bag[r.id]=r.pasang&&r.pasang(s,e)||{},n.penanda.push({def:r,g:Ap(e,r)});return s.p.length&&t.add(new Xt(s.geometry(),R.lambert)),n.grup.add(t),n.milikMisi=t,n.occ=n.padat.filter(r=>r.cam&&r.y1>1.6).concat(n.lis),n.sel=_p(n.padat),ha.pohon(n.grup),bd(),R.scene.add(n.grup),R.zona=n,n}function Xl(){let i=R.zona;if(i){sa(!0),i.keluar&&i.keluar(),R.scene.remove(i.grup),i.lepas(),ha.lepas();for(let t=1;t<ua;t++)R.blobs.set(t,0,-5,0,0);R.parts.clear(),R.zona=null}}function Qu(){let i=R.zona.langit;R.scene.background.set(i.bg),R.scene.fog.color.set(i.bg),R.scene.fog.near=i.dekat,R.scene.fog.far=i.jauh}function Kv(i){let t=R.zona&&R.zona.id;t!==i&&(R.zona&&rn(),Xl(),Ku(i),Ru(),Ol(),R.zona.sesi&&R.zona.sesi(),Qu(),R.rocket.g.position.set(R.zona.landasan.x,0,R.zona.landasan.z),R.zona.masuk&&R.zona.masuk(t),Ti(0,0,0,!0),ca())}function Bp(i){return $u(i).then(()=>{R.running&&w.mode!=="rocket"&&Kv(i)})}var th={};Sh(th,{BackSide:()=>Ne,BoxGeometry:()=>Fn,BufferGeometry:()=>be,CanvasTexture:()=>_i,CircleGeometry:()=>Er,Color:()=>Et,ConeGeometry:()=>ns,CylinderGeometry:()=>Ni,DoubleSide:()=>an,DynamicDrawUsage:()=>An,Float32BufferAttribute:()=>Vt,Group:()=>ce,IcosahedronGeometry:()=>On,InstancedMesh:()=>He,Mesh:()=>Xt,MeshBasicMaterial:()=>pe,MeshLambertMaterial:()=>en,Object3D:()=>ue,PlaneGeometry:()=>zn,Points:()=>es,PointsMaterial:()=>Di,SRGBColorSpace:()=>Ve,SphereGeometry:()=>vi,TorusGeometry:()=>Bn,Vector3:()=>V});var eh={};Sh(eh,{Bld:()=>Pt,C:()=>Je,P:()=>D,PAR:()=>$r,PI:()=>nn,R:()=>R,S:()=>w,TAU:()=>ai,WORDS:()=>Wn,big:()=>Ks,bintang:()=>Bl,buatSt:()=>El,cam:()=>Mt,clamp:()=>Zt,ease:()=>ze,flash:()=>rn,input:()=>Bt,keyboardOnly:()=>oa,makeKolam:()=>Gl,pulangkan:()=>us,say:()=>Qt,simpanan:()=>ps,smooth:()=>qs,starGeometry:()=>Sl,tone:()=>Se,tulisSimpanan:()=>Gu,wrap:()=>ln});function nh(i,t,e){let n=new On(i,t),s=n.attributes.position,r=[],a=new Et;for(let o=0;o<s.count;o+=3){let l=(s.getX(o)+s.getX(o+1)+s.getX(o+2))/3/i,c=(s.getY(o)+s.getY(o+1)+s.getY(o+2))/3/i,u=(s.getZ(o)+s.getZ(o+1)+s.getZ(o+2))/3/i;a.set(e(l,c,u));for(let h=0;h<3;h++)r.push(a.r,a.g,a.b)}return n.setAttribute("color",new Vt(r,3)),new Xt(n,new en({vertexColors:!0,emissive:"#222a44",fog:!1}))}function Gp(){let i=new ce,t=[],e=7,n=()=>(e=e*16807%2147483647)/2147483647;for(let h=0;h<500;h++){let f=n()*6.283,d=n()*2-1,p=Math.sqrt(1-d*d),v=110+n()*30;t.push(Math.cos(f)*p*v,d*v,Math.sin(f)*p*v)}let s=new be;s.setAttribute("position",new Vt(t,3));let r=new es(s,new Di({color:"#fff6d0",size:2.4,sizeAttenuation:!1,fog:!1,transparent:!0}));r.frustumCulled=!1;let a=nh(14,20,(h,f,d)=>{if(Math.abs(f)>.86)return"#f4fbff";let p=Math.sin(h*4.1+f*2.3)+Math.sin(f*5.3-d*3.7)+Math.sin(d*4.7+h*3.1);return p>.95?"#4fc45c":p>.75?"#e8d48a":"#2b8fe8"}),o=[[.3,.4,.86,.3],[-.5,.1,.85,.22],[.1,-.5,.86,.26],[.7,-.2,.68,.18],[-.2,.75,.63,.2],[-.8,-.4,.45,.25],[.85,.45,.28,.22]],l=nh(5,14,(h,f,d)=>{for(let[p,v,m,g]of o){let _=Math.hypot(h-p,f-v,d-m);if(_<g)return _<g*.7?"#9aa0b4":"#e4e7f0"}return"#c6cad8"}),c=new ce,u=["#f2c879","#e9a85c","#f8dca0","#d98f55"];c.add(nh(5.5,12,(h,f)=>u[Math.floor((f+1)*5.5)%4]));for(let[h,f,d]of[[8.6,.85,"#ffe6b0"],[10.4,.4,"#d9b476"]]){let p=new Xt(new Bn(h,f,3,48),new pe({color:d,fog:!1}));p.rotation.x=Math.PI/2,p.scale.z=.12,c.add(p)}return c.rotation.set(.4,0,-.3),i.add(r,a,l,c),i.visible=!1,{g:i,stars:r,earth:a,moon:l,ringed:c}}var Wp=Qs(),Vp=new Et,ih=new Et,Hp=new Et;function Xp(){w.mode="rocket",w.kend=null,w.actLock=1,R.ghost.visible=!1,w.rk={phase:"wait",said:!1,t:0,air:0,n:4,canSkip:!1,line:0,noise:0,reduce:R.reduced},D.vx=D.vy=D.vz=0,R.kid.g.visible=!1,R.ui.horn.hidden=!0,R.ui.stage.classList.add("flying");let i=R.zona.landasan,t=i.parkir;for(let n of R.zona.kendaraan)n.bebas&&Math.hypot(n.st.x-i.x,n.st.z-i.z)<8&&(rn(),Object.assign(n.st,{x:t.x,z:t.z,heading:t.h,speed:0}));let e=w.rk;Qv(),w.sayT=0,w.queue=null,w.hello=null,Qt("Masuk roket! Siap-siap.","\u{1F680} Siap!",3,()=>{e.said=!0})}function qp(){let i=w.rk;(i.phase==="up"||i.phase==="space")&&(i.phase="down",i.t=0,i.canSkip=!1,rn(),fa())}function Qv(){R.space||(R.space=Gp(),Wp.pohon(R.space.g),R.scene.add(R.space.g))}function ql(){R.space&&(R.scene.remove(R.space.g),Wp.lepas(),R.space=null)}function fa(){R.zona.tampil(!0),R.space&&(R.space.g.visible=!1),R.rocket.g.rotation.set(0,0,0)}function tr(i){let t=R.zona.langit,e=R.scene;Vp.set(t.bg),ih.set(t.senja),Hp.set(t.malam),i<.5?e.background.copy(Vp).lerp(ih,i*2):e.background.copy(ih).lerp(Hp,i*2-1),t.kubah.material.opacity=Zt(1-i*1.8,0,1),t.kubah.visible=i<.56,e.fog.near=t.dekat+i*300,e.fog.far=t.jauh+i*600,e.fog.color.copy(e.background)}function sh(i,t,e){let n=R.zona.landasan;for(w.emit+=i*34;w.emit>=1;){w.emit--;let s=Math.random()*ai,r=1+Math.random()*e;R.parts.emit(Math.random()<.3?"#ffd9a0":"#fff",n.x+Math.cos(s)*.7,Math.max(.4,t),n.z+Math.sin(s)*.7,Math.cos(s)*r,t<4?.4:-3,Math.sin(s)*r,.5+Math.random()*.6,1.5)}}function Yp(i){let t=w.rk,e=t.reduce,n=R.zona.landasan,{rocket:s,camera:r,space:a,parts:o,hooks:l}=R;t.t+=i;let c=s.g,u,h,f,d,p,v;if(t.phase==="wait"&&(t.said&&t.t>1||t.t>(l.muted()?1:2.4))&&(t.phase="count",t.t=0),t.phase==="wait")c.position.set(n.x,0,n.z),u=n.x+7,h=4.5,f=n.z+17,d=n.x,p=4.8,v=n.z;else if(t.phase==="count"){let g=3-Math.floor(t.t-.5);t.t>=.5&&g<t.n&&g>=1&&(t.n=g,Ks(String(g)),Hi(Wn[g-1],"",3),Se(520,.25,"square",.1)),c.position.set(n.x+(e||t.t<1.5?0:Math.sin(t.t*55)*.04),0,n.z),t.t>2.2&&sh(i,.5,4),u=n.x+7,h=4.5,f=n.z+17,d=n.x,p=4.8,v=n.z,t.t>=3.5&&(t.phase="up",t.t=0,w.launched=!0,Hi("Meluncur!","\u{1F680} Meluncur!",3),Se(90,1.6,"sawtooth",.12,260),l.sound("launch"),R.zona.meluncur()),s.flame.visible=t.t>2.6||t.phase==="up"}else if(t.phase==="up"){let g=e?2.2:3.6,_=t.t/g,E=_*_*62;c.position.set(n.x,E,n.z),s.flame.visible=!0,sh(i,E-.3,2),tr(qs((_-.25)/.75)),u=n.x+9,h=3+E*.8,f=n.z+19+_*3,d=n.x,p=E+3.5,v=n.z,t.t>=g&&(t.phase="space",t.t=0,rn(),o.clear(),R.zona.tampil(!1),a.g.visible=!0,tr(1))}else if(t.phase==="space"){let g=e?5:8.6,_=t.t/g,E=Math.min(1,r.aspect*1.05);c.position.set(Math.sin(t.t*.9)*.5*E,e?0:Math.sin(t.t*1.7)*.25,0),c.rotation.z=-.22*E+Math.sin(t.t*.8)*.05,s.flame.visible=!0;let y=qs(_);a.earth.position.set((-5-y*3)*E,-17-y*4,-8-y*40),a.earth.rotation.y=t.t*.15,a.earth.scale.setScalar(1-y*.35);let T=(_-.12)/.62;a.moon.position.set((9.5+T)*E,24-T*38,-9),a.moon.rotation.y=t.t*.2;let M=(_-.45)/.6;a.ringed.position.set((-12+M*2)*E,34-M*32,-24),a.ringed.rotation.y=t.t*.25,u=Math.sin(_*1.1-.5)*(e?2:6),h=4,f=23,d=0,p=4.2,v=0,t.line===0&&_>.06&&(t.line=1,Qt("Wah, luar angkasa! Itu Bumi, rumah kita.","\u{1F30D} Bumi!",3)),t.line===1&&_>.42&&(t.line=2,Qt("Itu Bulan! Besar sekali.","\u{1F315} Bulan!",3)),t.line===2&&_>.72&&(t.line=3,Qt("Planet bercincin! Indah, ya.","\u{1FA90} Planet cincin!",3)),t.t>=g&&(t.phase="down",t.t=0,rn(),fa())}else{let g=e?3:4.6,_=Zt(t.t/g,0,1),E=42*(1-_)*(1-_);if(c.position.set(n.x,E,n.z),s.flame.visible=_<.96,_<.96&&sh(i*.7,E-.3,E<4?5:1.5),tr(1-qs(_*1.5)),u=n.x+6,h=7+E*.75,f=n.z+20,d=n.x,p=E*.9+3.5,v=n.z,t.line<4&&(t.line=4,Qt("Sekarang kita pulang. Pelan-pelan, ya.","\u{1F3E0} Pulang!",3)),_>=1)return tM()}t.phase==="up"||t.phase==="space"?(t.air+=i,t.canSkip=t.air>6):t.canSkip=!1,t.noise-=i,s.flame.visible&&t.noise<=0&&(t.noise=1,l.sound("launch")),s.flame.scale.set(1,1+Math.sin(w.t*40)*(e?.03:.12),1);let m=r.aspect<.8?1.12:1;r.position.set(u*m,h,v+(f-v)*m),r.lookAt(d,p,v)}function tM(){let i=R.zona.landasan,{rocket:t,parts:e,hooks:n}=R;w.mode="walk",w.rk=null,w.actLock=1.2,t.g.position.set(i.x,0,i.z),t.flame.visible=!1,tr(0),fa(),Object.assign(D,{x:i.x,y:.22,z:i.z+i.turun,yaw:0,vx:0,vy:0,vz:0,grounded:!0}),Mt.yaw=nn,Ti(0,0,0,!0),R.kid.g.visible=!0,w.wave=2.5,R.ui.stage.classList.remove("flying"),n.sound("win"),Qt("Selamat datang kembali! Kamu astronot hebat!","\u{1F389} Hebat!",3);for(let s=0;s<40;s++)e.emit(["#ffd21f","#ff6b9d","#35b4ff","#7ed957"][s%4],D.x,3,D.z,(Math.random()-.5)*8,3+Math.random()*6,(Math.random()-.5)*8,.18,1.6,9);R.zona.pulang(),ql()}var jp=.45;function rh(){if(w.splashT>0)return"jump";if(w.mode==="rocket")return"launch";if(U.fase!=="sepi")return U.fase==="main"&&U.st&&U.st.jenis==="tahan"?"tahan":w.mode==="car"?"honk":"jump";let i=Tp();if(w.mode==="car")return i?"misi":"exit";let t=R.zona.landasan,e=null,n=1e9;for(let o of R.zona.kendaraan)if(o.bebas){let l=Math.hypot(D.x-o.st.x,D.z-o.st.z);l<n&&(n=l,e=o)}let s=Math.hypot(D.x-t.x,D.z-t.z),r=s<4.6,a=n<3.1&&D.y<1.5;return w.left&&r&&Math.hypot(D.x-w.left.x,D.z-w.left.z)<1?"launch":(w.left=null,i&&(!a||Math.hypot(D.x-i.penanda.x,D.z-i.penanda.z)<n)?"misi":a&&(!r||n-1.65<s-2.2)?(w.dekat=e,"enter"):r?"launch":"jump")}function da(){!R.running||R.paused||(w.idle=0,w.tapped=!0,U.idle=0,!(w.mode==="rocket"||w.actLock>0)&&(w.action=rh(),w.action==="jump"?w.jumpBuf=.18:w.action==="misi"?Ep(U.ajak):w.action==="honk"?er():w.action==="tahan"?gs(!0):w.action==="enter"?eM(w.dekat):w.action==="exit"?nM():Xp()))}function eM(i){w.mode="car",w.kend=i,w.actLock=.6,i.st.speed=0,D.vx=D.vy=D.vz=0,w.drivenFrom=0,Se(300,.16,"triangle",.18,600),Qt(w.drove?"Brum brum!":"Brum brum! Tunjuk arahnya, mobilnya jalan.","\u{1F697} Brum brum!",w.drove?1:2),R.ui.horn.hidden=!1}function nM(){let i=w.kend.st,t=R.zona.landasan,e=!1;if(Math.hypot(i.x-t.x,i.z-t.z)<7.5){let n=1e9;for(let s=0;s<24;s++)for(let r=1.9;r<2.9;r+=.4){let a=s*ai/24,o=i.x+Math.sin(a)*r,l=i.z+Math.cos(a)*r,c=Math.hypot(o-t.x,l-t.z);c<n&&ia(o,l)&&(n=c,D.x=o,D.z=l,D.yaw=Math.atan2(t.x-o,t.z-l),e=!0)}}for(let n=w.kend.par.keluar;n<9&&!e;n+=.7)for(let s of[nn/2,-nn/2,nn,nn*.75,-nn*.75,0,nn/4,-nn/4]){let r=i.x+Math.sin(i.heading+s)*n,a=i.z+Math.cos(i.heading+s)*n;if(ia(r,a)){D.x=r,D.z=a,D.yaw=i.heading,e=!0;break}}e||(D.x=i.x,D.z=i.z),w.mode="walk",w.kend=null,w.actLock=.6,i.speed=0,D.vx=D.vz=0,D.vy=3.5,D.y=ci(D.x,D.z,.5)+.02,D.grounded=!1,w.left=Math.hypot(D.x-t.x,D.z-t.z)<4.6?{x:D.x,z:D.z}:null,Se(600,.16,"triangle",.18,300),w.left&&(w.nearPadTold="walk",w.sayT=0,w.queue=null,Qt("Tekan tombol besar untuk masuk roket!","\u{1F680} Masuk!")),ds(),R.ui.horn.hidden=!0}function er(){!R.running||R.paused||w.mode!=="car"||w.t-w.honkAt<.35||(w.honkAt=w.t,w.idle=0,Se(392,.22,"square",.09),Se(494,.22,"square",.09),Se(392,.28,"square",.09,0,.27),Se(494,.28,"square",.09,0,.27))}function Zp(){let i=Bt.keys,t=(i.has("r")?1:0)-(i.has("l")?1:0),e=(i.has("d")?1:0)-(i.has("u")?1:0);if(t||e){let n=Math.hypot(t,e);t/=n,e/=n}else t=Bt.jx,e=Bt.jy;Bt.x=t,Bt.y=e}function Jp(i,t,e){let n=R.zona.fisika;if(w.splashT>0){w.splashT-=i,D.y+=(-.8+Math.sin(w.t*9)*.08-D.y)*ze(10,i),w.splashT<=0&&(D.x=w.safeX,D.z=w.safeZ,D.y=2.5,D.vy=0,D.grounded=!1,w.cut=!0,rn());return}let s=Mt.yaw-e,r=n.laju*t,a=ze(D.grounded?11:5,i);D.vx+=(Math.sin(s)*r-D.vx)*a,D.vz+=(Math.cos(s)*r-D.vz)*a,t&&(D.yaw+=ln(s-D.yaw)*ze(13,i));let o=D.x,l=D.z;if(D.x+=D.vx*i,D.z+=D.vz*i,D.y<1.5){for(let u of R.zona.kendaraan)if(u.bebas){let h=u.st,f=D.x-h.x,d=D.z-h.z,p=Math.hypot(f,d),v=u.par.r+jp-.15;p<v&&p>.001&&(D.x=h.x+f/p*v,D.z=h.z+d/p*v)}}for(let u of na(D.x,D.z))u.y0<D.y+1.6&&u.y1>D.y+.55&&zu(D.x,D.z,jp,u)&&(D.x=we.x,D.z=we.z);D.y<.7&&(Math.abs(o)<=n.batas&&(D.x=Zt(D.x,-n.batas,n.batas)),Math.abs(l)<=n.batas&&(D.z=Zt(D.z,-n.batas,n.batas))),D.x=Zt(D.x,-n.tepi,n.tepi),D.z=Zt(D.z,-n.tepi,n.tepi),w.coyote=D.grounded?.12:w.coyote-i,w.jumpBuf-=i,w.jumpBuf>0&&w.coyote>0&&(D.vy=n.lompat,D.grounded=!1,w.coyote=0,w.jumpBuf=0,w.squash=-.16,Se(330,.2,"sine",.16,760));let c=ci(D.x,D.z,D.y);if(!D.grounded||c<D.y-.5?(D.grounded=!1,D.vy-=n.gravitasi*i,D.y+=D.vy*i):D.y+=(c-D.y)*ze(22,i),!D.grounded&&D.vy<=0&&D.y<=c){D.y=c,D.grounded=!0,w.squash=Math.min(.22,-D.vy*.018),D.vy=0;for(let u=0;u<6;u++)R.parts.emit("#f1e6cc",D.x,D.y+.15,D.z,Math.cos(u)*2,.6,Math.sin(u)*2,.16,.4)}D.grounded&&(n.pagar&&(Math.abs(D.x)>n.pagar+.1||Math.abs(D.z)>n.pagar+.1)?iM():Math.abs(D.x)<n.amanBatas&&Math.abs(D.z)<n.amanBatas&&D.y<.3&&(w.safeX=D.x,w.safeZ=D.z))}function iM(){for(let i=0;i<36;i++)R.parts.emit(i%3?"#8fdcff":"#fff",D.x,.2,D.z,(Math.random()-.5)*7,3+Math.random()*6,(Math.random()-.5)*7,.28,1,14);Se(700,.45,"triangle",.14,90),R.hooks.sound("boom"),Qt(R.zona.tercebur.say,R.zona.tercebur.text,3),w.splashT=1,D.vx=D.vz=D.vy=0,D.grounded=!1}function sM(i,t,e,n){let s=R.zona.jalan;if(!s||Math.abs(n)>.5)return e;let r=s.pusat,a=s.sudut,o=i.x+Math.sin(i.heading)*2.2,l=i.z+Math.cos(i.heading)*2.2,c=r-a,u=o-Zt(o,-c,c),h=l-Zt(l,-c,c),f=Math.hypot(u,h),d,p,v;if(f>.001?(d=u/f,p=h/f,v=f-a):Math.abs(o)>Math.abs(l)?(d=Math.sign(o),p=0,v=Math.abs(o)-r):(d=0,p=Math.sign(l),v=Math.abs(l)-r),Math.abs(v)>3.2)return e;let m=-p,g=d;m*Math.sin(i.heading)+g*Math.cos(i.heading)<0&&(m=-m,g=-g);let _=Zt((v-t*(g*d-m*p))*.22,-.6,.6),E=Math.atan2(m-d*_,g-p*_);return Math.abs(ln(E-i.heading))>1?e:E+ln(e-E)*.2}function $p(i,t,e,n){let s=i.st,r=i.par,a=R.zona.fisika.batas,o=0,l=0;if(e){let _=sM(s,r.jalur,Mt.yaw-n,n),E=ln(_-s.heading);l=Zt(E*r.belok[0],-r.belok[1],r.belok[1]),s.heading=ln(s.heading+l*t),o=r.laju*e*Math.max(.3,Math.cos(E))}let c=s.speed;s.speed+=(o-s.speed)*ze(o>s.speed?r.gas:r.rem,t);let u=Math.sin(s.heading),h=Math.cos(s.heading),f=s.x,d=s.z;s.x+=u*s.speed*t,s.z+=h*s.speed*t;let p=0,v=r.poros,m=r.r;for(let _=0;_<2;_++)for(let E=0;E<v.length;E++){let y=v[E],T=y?u*y:0,M=y?h*y:0;for(let x of na(s.x+T,s.z+M))x.y0<1.5&&zu(y?s.x+T:s.x,y?s.z+M:s.z,m,x)&&(s.x=y?we.x-T:we.x,s.z=y?we.z-M:we.z,p=Math.max(p,-(u*we.nx+h*we.nz)*s.speed))}if(!i.bebas){for(let _ of R.zona.kendaraan)if(_.bebas)for(let E=0;E<v.length;E++){let y=s.x+u*v[E]-_.st.x,T=s.z+h*v[E]-_.st.z,M=Math.hypot(y,T),x=m+_.par.r;M<x&&M>.001&&(s.x+=y/M*(x-M),s.z+=T/M*(x-M),p=Math.max(p,-(u*y+h*T)/M*s.speed))}}let g=a-m+.5-(v.length>1?Math.abs(v[0]):0);if(Math.abs(s.x)>g&&(p=Math.max(p,u*Math.sign(s.x)*s.speed),s.x=Zt(s.x,-g,g)),Math.abs(s.z)>g&&(p=Math.max(p,h*Math.sign(s.z)*s.speed),s.z=Zt(s.z,-g,g)),p>4.5){if(s.speed=-s.speed*.28,w.t-w.bumpAt>.5){w.bumpAt=w.t,Se(150,.2,"sine",.25,70);for(let _=0;_<6;_++)R.parts.emit("#fff",s.x+u*1.4,.9,s.z+h*1.4,Math.cos(_)*3,2,Math.sin(_)*3,.16,.4,6)}}else p>0&&(s.speed*=Math.exp(-p*.25*t));if(w.drivenFrom+=Math.hypot(s.x-f,s.z-d),!w.drove&&w.drivenFrom>8&&i.bebas&&!w.dalamMisi&&(w.drove=!0,R.zona.sudahNyetir()),s.spin+=s.speed*t/r.roda,s.steer+=(Zt(l*.2,-.5,.5)-s.steer)*ze(10,t),s.roll+=((R.reduced?0:-l*s.speed*r.miring)-s.roll)*ze(6,t),s.pitch+=((R.reduced?0:Zt((s.speed-c)/Math.max(t,.001)*-r.angguk,-.07,.07))-s.pitch)*ze(5,t),D.x=s.x,D.z=s.z,D.y=0,D.yaw=s.heading,D.vx=u*s.speed,D.vz=h*s.speed,D.grounded=!0,Math.abs(s.speed)>4)for(w.emit+=t*Math.abs(s.speed)*1.6;w.emit>=1;){w.emit--;let _=Math.random()<.5?-.9:.9;R.parts.emit("#efe2c4",s.x-u*1.5+h*_,.2,s.z-h*1.5-u*_,-u+(Math.random()-.5),.8,-h+(Math.random()-.5),.2,.55)}dp(.028+Math.abs(s.speed)*.0022,Math.abs(s.speed))}function ah(){let i=R.zona,t=i.sapaan;if(w.dalamMisi)return;let e=w.action==="misi";if(e?w.ajakan!==U.ajak.id&&(w.ajakan=U.ajak.id,Qt(U.ajak.ajakan.say,U.ajak.ajakan.text)):U.ajak||(w.ajakan=""),!e)for(let s=0;s<t.length;s++){let r=t[s],a=Math.hypot(D.x-r.x,D.z-r.z);a<r.r&&!w.saw[s]&&w.sayT<=0?(w.saw[s]=!0,pp(r.say,r.text)):a>r.r+3&&(w.saw[s]=!1)}let n=i.landasan;if(w.mode==="walk"){let s=w.action;s==="enter"&&!w.nearCarTold&&w.sayT<=0&&(w.nearCarTold=!0,Qt("Tekan tombol besar untuk naik mobil.","\u{1F697} Naik!")),s==="launch"&&w.nearPadTold!=="walk"&&w.sayT<=0&&(w.nearPadTold="walk",Qt("Tekan tombol besar untuk masuk roket!","\u{1F680} Masuk!"))}else w.mode==="car"&&Math.hypot(w.kend.st.x-n.x,w.kend.st.z-n.z)<7&&w.nearPadTold!=="car"&&w.sayT<=0&&!w.launched&&(w.nearPadTold="car",Qt("Sudah sampai roket. Turun dulu, yuk!","\u{1F680} Turun dulu!"))}function oh(i){let t=w.mode==="car",e=t?0:Math.hypot(D.vx,D.vz),n=R.kid;w.walk+=e*i*1.75,w.squash*=Math.exp(-9*i),w.wave=Math.max(0,w.wave-i),n.body.scale.set(1+w.squash*.5,1-w.squash,1+w.squash*.5);let s=0,r=0,a=0;t?(n.lL.visible=n.lR.visible=!1,n.aL.rotation.x=n.aR.rotation.x=-1):(n.lL.visible=n.lR.visible=!0,D.grounded?(s=Math.sin(w.walk)*Math.min(1,e/4)*.85,a=Math.abs(Math.cos(w.walk))*Math.min(1,e/4)*.1+Math.sin(w.t*2.2)*.012,n.aL.rotation.x=-s,n.aR.rotation.x=s,w.wave>0&&e<.4&&(r=2.5+Math.sin(w.t*11)*.35,n.aR.rotation.x=0)):(s=.5,n.aL.rotation.x=n.aR.rotation.x=-.3));let o=w.wave>0&&e<.4&&D.grounded&&!t;n.aL.rotation.z=D.grounded||t?-.08:-2.1,n.aR.rotation.z=o?r:D.grounded||t?.08:2.1,n.lL.rotation.x=!D.grounded&&!t?-.5:s,n.lR.rotation.x=!D.grounded&&!t?.35:-s,n.body.position.y=a;for(let c=0;c<R.zona.kendaraan.length;c++){let u=R.zona.kendaraan[c],h=u.st,f=u.mesh,d=t&&w.kend===u;f.g.position.set(h.x,R.zona.tanah(h.x,h.z),h.z),f.g.rotation.y=h.heading,f.body.rotation.set(h.pitch,0,h.roll),f.body.position.y=d?Math.sin(w.t*28)*.006:0,f.setWheels(h.spin,h.steer),R.blobs.set(u.slot,h.x,f.g.position.y+.08,h.z,u.par.bayang[0],u.par.bayang[1],h.heading)}if(t){let c=w.kend.st,u=w.kend.mesh,[h,f,d]=w.kend.par.duduk,p=Math.sin(c.heading),v=Math.cos(c.heading);n.g.position.set(c.x+p*h-v*d,u.g.position.y+f+u.body.position.y,c.z+v*h+p*d),n.g.rotation.set(0,c.heading,c.roll),n.g.scale.setScalar(.95)}else n.g.position.set(D.x,D.y,D.z),n.g.rotation.set(0,D.yaw,0),n.g.scale.setScalar(1.08);let l=t||w.mode==="rocket"?0:ci(D.x,D.z,D.y);t||w.mode==="rocket"?R.blobs.set(0,0,-5,0,0):R.blobs.set(0,D.x,l+.08,D.z,1.5*Zt(1-(D.y-l)*.2,.4,1))}var rM={x:0,y:0,z:0,tampil:!1};function lh(i){let t=R.arrows,e=w.dalamMisi?Pp(rM):R.zona.tujuan(),n=Math.hypot(e.x-D.x,e.z-D.z),s=Math.atan2(e.x-D.x,e.z-D.z),r=w.mode==="car"?4:2.3;t.ground.visible=e.tampil&&n>r+1.6;let a=r+Math.sin(w.t*5)*.22;t.ground.position.set(D.x+Math.sin(s)*a,(w.mode==="car"?0:D.y)+.3,D.z+Math.cos(s)*a),t.ground.rotation.y=s,t.down.visible=e.tampil&&n>1.4,t.down.position.set(e.x,e.y+Math.sin(w.t*4)*.25,e.z),t.down.rotation.y=w.t*1.8,t.down.scale.setScalar(Zt((R.camera.position.distanceTo(t.down.position)-4)/9,.45,1));for(let l=0;l<R.zona.penanda.length;l++){let c=R.zona.penanda[l].g;c.visible=!w.dalamMisi&&w.mode!=="rocket",c.position.y=3.4+Math.sin(w.t*2.6+l)*.18,c.rotation.y=w.t*.9,c.scale.setScalar(Zt((R.camera.position.distanceTo(c.position)-3)/10,.5,1))}if(w.mode!=="rocket"&&!w.dalamMisi&&(w.idle+=i,w.idle>12)){w.idle=0;let l=R.zona.petunjuk();Qt(l.say,l.text),w.demo=4.5}w.demo>0&&(w.demo-=i);let o=w.mode==="rocket"||Bt.joyId!==null||w.dalamMisi&&U.diam?"":!w.moved||w.demo>0?"joy":!w.tapped&&w.t<w.tapUntil?"tap":"";R.ui.finger.dataset.k!==o&&(R.ui.finger.dataset.k=o)}var ch=[];function Kp(){for(let i of ch)i();ch=[]}function Qp(i,t){let n=i-Bt.ax,s=t-Bt.ay,r=Math.hypot(n,s);r>52&&(Bt.ax+=n/r*(r-52),Bt.ay+=s/r*(r-52),n*=52/r,s*=52/r,r=52);let a=r<9?0:Math.min(1,(r-9)/35);Bt.jx=r?n/r*a:0,Bt.jy=r?s/r*a:0,R.ui.joy.style.transform=`translate(${Bt.ax}px,${Bt.ay}px)`,R.ui.knob.style.transform=`translate(${n}px,${s}px)`}function pa(){if(Bt.joyId!==null&&R.el)try{R.el.releasePointerCapture(Bt.joyId)}catch{}Bt.joyId=null,Bt.jx=Bt.jy=0,R.ui.joy&&(R.ui.joy.hidden=!0)}function Yl(){pa(),Bt.keys.clear(),gs(!1)}function tm(i){if(!R.running||R.paused)return;let t=R.el,e=R.hooks;if(i.target.closest("button")||(i.preventDefault(),e.audio(),Bt.joyId!==null))return;let n=t.getBoundingClientRect();Bt.joyId=i.pointerId,Bt.ax=i.clientX-n.left,Bt.ay=i.clientY-n.top,Bt.ox=n.left,Bt.oy=n.top,R.ui.joy.hidden=!1,w.idle=0;try{t.setPointerCapture(i.pointerId)}catch{}Qp(Bt.ax,Bt.ay)}function em(i){i.pointerId===Bt.joyId&&Qp(i.clientX-Bt.ox,i.clientY-Bt.oy)}function jl(i){i.pointerId===Bt.joyId&&pa()}var nm={ArrowUp:"u",ArrowDown:"d",ArrowLeft:"l",ArrowRight:"r",KeyW:"u",KeyS:"d",KeyA:"l",KeyD:"r"};function im(i){if(i.altKey||i.ctrlKey||i.metaKey)return;if(i.code==="Escape"){i.preventDefault(),i.repeat||R.hooks.togglePause();return}if(R.paused)return;let t=nm[i.code];t?(i.preventDefault(),Bt.keys.add(t)):i.code==="Space"?(i.preventDefault(),i.repeat||da()):i.code==="KeyH"?i.repeat||er():/^Digit[1-3]$|^Numpad[1-3]$/.test(i.code)&&(i.repeat||Hu(+i.code.slice(-1)-1))}function sm(i){let t=nm[i.code];t&&Bt.keys.delete(t),i.code==="Space"&&(gs(!1),R.paused||i.preventDefault())}function me(i,t,e,n){i.addEventListener(t,e,n),ch.push(()=>i.removeEventListener(t,e,n))}var xs=0,Jl=0,ma=null;function aM(i){if(w.t+=i,w.actLock-=i,w.sayT-=i,w.play+=i,w.hello&&w.t>1.2&&(w.hello.boleh()&&w.mode==="walk"&&Qt(w.hello.say,w.hello.text,1),w.hello=null),w.queue&&w.sayT<=0){let n=w.queue;w.queue=null,Hi(n.text,n.short,n.pri,n.done)}Zp();let t=Math.min(1,Math.hypot(Bt.x,Bt.y)),e=t?Math.atan2(Bt.x,-Bt.y):0;if(t&&(w.idle=0,w.demo=0,w.moved||(w.moved=!0,w.tapUntil=w.t+8)),w.mode==="rocket")Yp(i),w.mode==="rocket"&&(w.action="launch");else{let n=U.diam?0:t;w.mode==="car"?$p(w.kend,i,n,e):Jp(i,n,e),Cp(i,t),w.action=rh(),Ti(i,n,e,w.cut),w.cut=!1}Wu(),oM(i),R.zona.langkah(i),ah(),oh(i),lh(i),R.parts.step(i),R.zona.langit.kubah.position.copy(R.camera.position),w.play>w.nextBreak&&w.mode!=="rocket"&&!(U.fase==="main"&&U.st)&&(w.nextBreak+=600,R.hooks.rest())}function ga(i){for(;i>1e-4&&!R.paused;){let t=Math.min(.016666666666666666,i);aM(t),i-=t}}var Pe={dpr:1,frame:0,hias:0,geser:0};function rm(){let{camera:i,ui:t}=R,e=t.view.clientWidth,n=t.view.clientHeight;Pe.geser&&e&&n?i.setViewOffset(e,n,0,-Pe.geser*n,e,n):i.view&&i.clearViewOffset()}function oM(i){let t=U.fase==="main"&&U.st&&U.st.jenis==="pilih"?R.camera.aspect>1.4?.2:.13:0;Pe.geser!==t&&(Pe.geser+=(t-Pe.geser)*(R.reduced?1:1-Math.exp(-7*i)),Math.abs(t-Pe.geser)<.002&&(Pe.geser=t),rm())}function nr(){R.zona&&R.zona.gambar(Pe.hias),Pe.hias=0,R.renderer.render(R.scene,R.camera)}function lM(){let i=la[Jt.tingkat];Pe.dpr=Math.min(window.devicePixelRatio||1,i.dpr),R.parts.batas(i.partikel),Zl()}function uh(i){zp(i)&&lM()}function hh(i){xs=requestAnimationFrame(hh);let t=i-Jl;Jl=i,t>0&&t<250&&uh(t);let e=Math.min(.05,Math.max(0,t/1e3));ga(e),Pe.hias+=e,++Pe.frame%la[Jt.tingkat].hias===0&&(R.zona.gambar(Pe.hias),Pe.hias=0),R.renderer.render(R.scene,R.camera)}function Zl(){let{renderer:i,el:t,camera:e,ui:n}=R;if(!i||!t)return;let s=n.view.clientWidth,r=n.view.clientHeight;!s||!r||(i.setPixelRatio(Pe.dpr),i.setSize(s,r),e.aspect=s/r,e.fov=s/r<.8?66:s/r<1.25?58:50,e.updateProjectionMatrix(),rm(),R.running&&R.paused&&nr())}function cM(){ql(),Xl();let i=Qs();for(let t of[R.kid.g,R.rocket.g,R.blobs.mesh,R.parts.mesh,R.arrows.ground,R.arrows.down,R.ghost])i.pohon(t);i.lepas(),R.lambert.dispose(),R.lembut.dispose(),R.built=!1}function uM(){let i=R.scene=new xr;i.background=new Et("#cdefff"),i.fog=new gr(new Et("#cdefff"),60,170),R.camera=new Ke(55,1,.5,420);let t=new Dr("#fff2d8",1.9);t.position.set(-.5,1,.45),i.add(new Ir("#eaf7ff","#97a494",1.7),t),R.lambert=new en({vertexColors:!0}),R.lembut=Od(_i),R.lambert.userData.inti=R.lembut.userData.inti=!0,R.kid=Cd(R.lambert),R.rocket=Pd(R.lambert),R.blobs=Ld(R.lembut,ua),R.parts=Nd(),R.arrows=Ud(),R.ghost=kd(),i.add(R.kid.g,R.rocket.g,R.blobs.mesh,R.parts.mesh,R.arrows.ground,R.arrows.down,R.ghost),R.built=!0}function am(i,t){if($l(),R.hooks=t,R.el=i,R.reduced=!!t.reduced,Up(i),R.lost&&R.renderer){R.built&&cM(),R.renderer.domElement.remove();try{R.renderer.dispose()}catch{}R.renderer=null,R.lost=!1}R.renderer||(R.renderer=new vl({antialias:!0,powerPreference:"high-performance"}),R.renderer.domElement.setAttribute("aria-hidden","true"),R.renderer.domElement.addEventListener("webglcontextlost",c=>{c.preventDefault(),R.lost=!0,R.running&&($l(),R.hooks.lost())})),R.built||uM(),R.zona||Ku("kota");let e=R.ui;kl(),Op(),Ol(),Fd(),R.zona.sesi(),Qu(),zl(kl().stiker),ra(null),Xi(null),i.classList.remove("misi","memilih"),e.keluar.hidden=e.ronde.hidden=e.pilih.hidden=!0,ql(),R.kid.g.visible=!0,R.rocket.g.position.set(R.zona.landasan.x,0,R.zona.landasan.z),R.rocket.flame.visible=!1,fa(),tr(0),R.parts.clear(),R.ghost.visible=!1,e.view.appendChild(R.renderer.domElement),e.act.dataset.k="",e.finger.dataset.k="",e.horn.hidden=!0,e.joy.hidden=!0,e.skip.hidden=!0,i.classList.remove("flying"),e.big.textContent="",e.big.classList.remove("go"),e.fade.classList.remove("go"),Pe.dpr=Math.min(window.devicePixelRatio||1,1.75),Pe.hias=0,Pe.geser=0,R.camera.clearViewOffset(),R.parts.batas(la[0].partikel),R.running=!0,R.paused=!1,Zl();let n=i;me(n,"pointerdown",tm),me(n,"pointermove",em),me(n,"pointerup",jl),me(n,"pointercancel",jl),me(n,"lostpointercapture",jl),me(n,"contextmenu",c=>c.preventDefault()),me(e.act,"pointerdown",c=>{c.preventDefault(),t.audio();try{e.act.setPointerCapture(c.pointerId)}catch{}da()}),me(e.act,"click",c=>{c.detail||da()});let s=()=>gs(!1);me(e.act,"pointerup",s),me(e.act,"pointercancel",s),me(e.act,"lostpointercapture",s);let r=()=>{R.running&&!R.paused&&sa()};me(e.keluar,"pointerdown",c=>{c.preventDefault(),t.audio(),r()}),me(e.keluar,"click",c=>{c.detail||r()});let a=()=>{R.running&&!R.paused&&w.mode==="rocket"&&w.rk.canSkip&&qp()};me(e.skip,"pointerdown",c=>{c.preventDefault(),a()}),me(e.skip,"click",c=>{c.detail||a()}),me(e.horn,"pointerdown",c=>{c.preventDefault(),er()}),me(e.horn,"click",c=>{c.detail||er()}),me(e.say,"click",()=>{w.idle=0,w.hintSay&&t.say(w.hintSay,!0)}),me(document,"keydown",im),me(document,"keyup",sm),me(window,"blur",Yl);let o=window.matchMedia&&matchMedia("(prefers-reduced-motion: reduce)");o&&o.addEventListener&&me(o,"change",()=>{R.reduced=!!t.reduced}),me(window,"orientationchange",pa),me(window,"resize",()=>{pa(),ca(),Zl()}),me(document,"visibilitychange",()=>{document.hidden&&t.hidden()}),window.ResizeObserver&&(ma=new ResizeObserver(()=>Zl()),ma.observe(e.view)),Wu(),Ti(0,0,0,!0),oh(0),R.zona.langkah(0),ah(),lh(0),R.zona.langit.kubah.position.copy(R.camera.position);let l=R.zona.halo();w.hello=l,w.hintSay=l.say,e.sayText.textContent=l.text,i.classList.add("ready"),nr(),Jl=performance.now(),xs=requestAnimationFrame(hh)}function $l(){cancelAnimationFrame(xs),xs=0,R.running=!1,R.paused=!1,R.zona&&(sa(!0),R.zona.id!=="kota"&&Xl()),Kp(),ma&&(ma.disconnect(),ma=null),R.el&&R.el.classList.remove("ready"),R.ui.joy&&Yl(),ds()}function om(i){i=!!i,!(!R.running||i===R.paused)&&(R.paused=i,Yl(),i?(cancelAnimationFrame(xs),xs=0,ds(),nr()):(w.idle=0,ca(),Jl=performance.now(),xs=requestAnimationFrame(hh)))}Ju(Fp);var gn=i=>Math.round(i*1e3)/1e3;window.KOTA={start:am,stop:$l,pause:om,daftar:Ju,muat:$u,pindah:Bp,T:th,inti:eh,tick(i){R.running&&!R.paused&&ga(i)},get state(){if(!w.mode)return{ready:!1};let i=R.renderer?R.renderer.info.render:{},t=R.zona?R.zona.landasan:{x:0,z:0};return{ready:R.running,paused:R.paused,mode:w.mode,player:{x:gn(D.x),y:gn(D.y),z:gn(D.z),vx:gn(D.vx),vz:gn(D.vz),grounded:D.grounded},car:{x:gn(Je.x),z:gn(Je.z),heading:gn(Je.heading),speed:gn(Je.speed)},rocketPad:{x:t.x,z:t.z},stars:w.stars.map(e=>({x:e.x,y:e.y,z:e.z,got:e.got})),got:w.got,goal:w.goal,launched:w.launched,drove:w.drove,action:w.action,phase:w.rk?w.rk.phase:"",cam:{x:gn(R.camera.position.x),y:gn(R.camera.position.y),z:gn(R.camera.position.z),yaw:gn(Mt.yaw)},info:{calls:i.calls,triangles:i.triangles,dpr:Pe.dpr,fps:Jt.fps},zone:R.zona?R.zona.id:"",mission:Lp(),quality:Jt.tingkat,stiker:ps().stiker.slice(),memory:R.renderer?{geometries:R.renderer.info.memory.geometries,textures:R.renderer.info.memory.textures,programs:R.renderer.info.programs?R.renderer.info.programs.length:0}:null}},dev:{get solids(){return R.zona.padat},render:nr,frame(i){uh(i)},sumber:()=>ha.jumlah,get misi(){return R.zona.misi.map(i=>i.id)},penanda(i){let t=R.zona.misi.find(e=>e.id===i);return t&&{x:t.penanda.x,z:t.penanda.z}},warp(i,t,e){D.x=i,D.z=t,D.y=ci(i,t,0),D.vx=D.vz=D.vy=0,e!==void 0&&(Mt.yaw=e,D.yaw=e),Ti(0,0,0,!0),ga(1/60),nr()},car(i,t,e){Je.x=i,Je.z=t,Je.heading=e,Je.speed=0,w.mode==="car"&&(D.x=i,D.z=t),ga(1/60)},get internals(){return{S:w,P:D,C:Je,cam:Mt,camera:R.camera,renderer:R.renderer,clear:()=>qu(Mt.tx,Mt.ty,Mt.tz,R.camera.position.x,R.camera.position.y,R.camera.position.z)}}}};})();
