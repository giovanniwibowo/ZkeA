/* three.js (c) mrdoob, MIT */
(()=>{var rg=Object.defineProperty;var af=(n,t)=>{for(var e in t)rg(n,e,{get:t[e],enumerable:!0})};var of=7.45*Math.PI/2,wr=22+of,Un=4*wr,lf=[[1,0],[0,1],[-1,0],[0,-1]];function Sr(n,t){n=(n%Un+Un)%Un;let e=Math.floor(n/wr)%4,i=n-e*wr,[s,r]=lf[e],a,o;if(i<=22)a=i-11,o=-(11+7.45);else{let l=(i-22)/7.45-Math.PI/2;a=11+Math.cos(l)*7.45,o=-11+Math.sin(l)*7.45}return t.x=a*s-o*r,t.z=a*r+o*s,t}function Fs(n,t){let e=0;Math.abs(n)>Math.abs(t)?e=n>0?1:3:e=t>0?2:0;let[i,s]=lf[e],r=n*i+t*s,a=-n*s+t*i;return r<=11?e*wr+Math.max(0,r+11):e*wr+22+Math.max(0,Math.min(of,(Math.atan2(a+11,r-11)+Math.PI/2)*7.45))}var Ec={x:0,z:0};function cf(n,t,e,i){if(Sr(Fs(e.x,e.z),Ec),Math.hypot(Ec.x-e.x,Ec.z-e.z)>5)return e;let s=Fs(n,t);if(Sr(s,i),Math.hypot(i.x-n,i.z-t)>3.5)return i;let r=Fs(e.x,e.z)-s;return r<-8?r+=Un:r>Un-8&&(r-=Un),Math.abs(r)<5?e:Sr(s+Math.sign(r)*4,i)}var Bf=0,au=1,Gf=2;var ea=1,Vf=2,rr=3,Ji=0,Fe=1,un=2,gs=0,ar=1,ou=2,lu=3,cu=4,Hf=5;var xs=100,Wf=101,Xf=102,qf=103,jf=104,Yf=200,Zf=201,Jf=202,$f=203,uu=204,hu=205,Kf=206,Qf=207,td=208,ed=209,nd=210,id=211,sd=212,rd=213,ad=214,xo=0,_o=1,yo=2,Qs=3,vo=4,Mo=5,bo=6,So=7,Zo=0,od=1,ld=2,hi=0,fu=1,du=2,pu=3,mu=4,gu=5,xu=6,_u=7;var yu=300,ki=301,$i=302,na=303,ia=304,wo=1e3,ri=1001,Ao=1002,Te=1003,Jo=1004;var vu=1005;var sn=1006,cd=1007;var _s=1008;var hn=1009,Mu=1010,bu=1011,or=1012,$o=1013,jn=1014,xn=1015,Yn=1016,Ko=1017,Qo=1018,ys=1020,Su=35902,wu=35899,Au=1021,Tu=1022,Zn=1023,oi=1026,fi=1027,tl=1028,el=1029,Ki=1030,nl=1031;var il=1033,sa=33776,ra=33777,aa=33778,oa=33779,sl=35840,rl=35841,al=35842,ol=35843,ll=36196,cl=37492,ul=37496,hl=37488,fl=37489,la=37490,dl=37491,pl=37808,ml=37809,gl=37810,xl=37811,_l=37812,yl=37813,vl=37814,Ml=37815,bl=37816,Sl=37817,wl=37818,Al=37819,Tl=37820,El=37821,Rl=36492,Cl=36494,Il=36495,Pl=36283,Ll=36284,ca=36285,kl=36286;var Pr=2300,To=2301,mo=2302,Kc=2303,Qc=2400,tu=2401,eu=2402;var ud=3200;var Dl=0,hd=1,Di="",Xe="srgb",Lr="srgb-linear",kr="linear",ce="srgb";var go=7680;var fd=519,dd=512,pd=513,md=514,Eu=515,gd=516,xd=517,Ru=518,Cu=519,_d=35044,Tn=35048;var Iu="300 es",wn=2e3,tr=2001;function ag(n){for(let t=n.length-1;t>=0;--t)if(n[t]>=65535)return!0;return!1}var og={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array!="undefined"&&(og.Float16Array=Float16Array);function lg(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}function Dr(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function yd(){let n=Dr("canvas");return n.style.display="block",n}var uf={},er=null;function Pu(...n){let t="THREE."+n.shift();er?er("log",t,...n):console.log(t,...n)}function vd(n){let t=n[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=n[1];e&&e.isStackTrace?n[0]+=" "+e.getLocation():n[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return n}function Ht(...n){n=vd(n);let t="THREE."+n.shift();if(er)er("warn",t,...n);else{let e=n[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...n)}}function Gt(...n){n=vd(n);let t="THREE."+n.shift();if(er)er("error",t,...n);else{let e=n[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...n)}}function ai(...n){let t=n.join(" ");t in uf||(uf[t]=!0,Ht(...n))}function Md(n,t,e){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(t,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:i()}}setTimeout(r,e)})}var bd={[xo]:xo,[yo]:bo,[vo]:vo,[Qs]:Mo,[_o]:_o,[bo]:yo,[So]:So,[Mo]:Qs},li=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){let i=this._listeners;return i===void 0?!1:i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){let i=this._listeners;if(i===void 0)return;let s=i[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let i=e[t.type];if(i!==void 0){t.target=this;let s=i.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}},Ke=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Rc=Math.PI/180,Eo=180/Math.PI;function ua(){let n=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Ke[n&255]+Ke[n>>8&255]+Ke[n>>16&255]+Ke[n>>24&255]+"-"+Ke[t&255]+Ke[t>>8&255]+"-"+Ke[t>>16&15|64]+Ke[t>>24&255]+"-"+Ke[e&63|128]+Ke[e>>8&255]+"-"+Ke[e>>16&255]+Ke[e>>24&255]+Ke[i&255]+Ke[i>>8&255]+Ke[i>>16&255]+Ke[i>>24&255]).toLowerCase()}function se(n,t,e){return Math.max(t,Math.min(e,n))}function cg(n,t){return(n%t+t)%t}function Cc(n,t,e){return(1-e)*n+e*t}function Nl(n){return Math.pow(2,Math.floor(Math.log2(n)))}function Lu(n){switch(n.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function ug(n,t){if(t.constructor===Float32Array||typeof Float16Array!="undefined"&&t.constructor===Float16Array)return n;let e=Lu(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(n/e,-1)}function hg(n,t){if(t.constructor===Float32Array||typeof Float16Array!="undefined"&&t.constructor===Float16Array)return n;let e=Lu(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(n*e)}var Fu=class Fu{constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,i=this.y,s=t.elements;return this.x=s[0]*e+s[3]*i+s[6],this.y=s[1]*e+s[4]*i+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=se(this.x,t.x,e.x),this.y=se(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=se(this.x,t,e),this.y=se(this.y,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(se(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(se(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let i=Math.cos(e),s=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*i-a*s+t.x,this.y=r*s+a*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};Fu.prototype.isVector2=!0;var jt=Fu,An=class{constructor(t=0,e=0,i=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=s}static slerpFlat(t,e,i,s,r,a,o){let l=i[s+0],c=i[s+1],u=i[s+2],h=i[s+3],f=r[a+0],d=r[a+1],p=r[a+2],v=r[a+3];if(h!==v||l!==f||c!==d||u!==p){let m=l*f+c*d+u*p+h*v;m<0&&(f=-f,d=-d,p=-p,v=-v,m=-m);let g=1-o;if(m<.9995){let _=Math.acos(m),T=Math.sin(_);g=Math.sin(g*_)/T,o=Math.sin(o*_)/T,l=l*g+f*o,c=c*g+d*o,u=u*g+p*o,h=h*g+v*o}else{l=l*g+f*o,c=c*g+d*o,u=u*g+p*o,h=h*g+v*o;let _=1/Math.sqrt(l*l+c*c+u*u+h*h);l*=_,c*=_,u*=_,h*=_}}t[e]=l,t[e+1]=c,t[e+2]=u,t[e+3]=h}static multiplyQuaternionsFlat(t,e,i,s,r,a){let o=i[s],l=i[s+1],c=i[s+2],u=i[s+3],h=r[a],f=r[a+1],d=r[a+2],p=r[a+3];return t[e]=o*p+u*h+l*d-c*f,t[e+1]=l*p+u*f+c*h-o*d,t[e+2]=c*p+u*d+o*f-l*h,t[e+3]=u*p-o*h-l*f-c*d,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,s){return this._x=t,this._y=e,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let i=t._x,s=t._y,r=t._z,a=t._order,o=Math.cos,l=Math.sin,c=o(i/2),u=o(s/2),h=o(r/2),f=l(i/2),d=l(s/2),p=l(r/2);switch(a){case"XYZ":this._x=f*u*h+c*d*p,this._y=c*d*h-f*u*p,this._z=c*u*p+f*d*h,this._w=c*u*h-f*d*p;break;case"YXZ":this._x=f*u*h+c*d*p,this._y=c*d*h-f*u*p,this._z=c*u*p-f*d*h,this._w=c*u*h+f*d*p;break;case"ZXY":this._x=f*u*h-c*d*p,this._y=c*d*h+f*u*p,this._z=c*u*p+f*d*h,this._w=c*u*h-f*d*p;break;case"ZYX":this._x=f*u*h-c*d*p,this._y=c*d*h+f*u*p,this._z=c*u*p-f*d*h,this._w=c*u*h+f*d*p;break;case"YZX":this._x=f*u*h+c*d*p,this._y=c*d*h+f*u*p,this._z=c*u*p-f*d*h,this._w=c*u*h-f*d*p;break;case"XZY":this._x=f*u*h-c*d*p,this._y=c*d*h-f*u*p,this._z=c*u*p+f*d*h,this._w=c*u*h+f*d*p;break;default:Ht("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let i=e/2,s=Math.sin(i);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,i=e[0],s=e[4],r=e[8],a=e[1],o=e[5],l=e[9],c=e[2],u=e[6],h=e[10],f=i+o+h;if(f>0){let d=.5/Math.sqrt(f+1);this._w=.25/d,this._x=(u-l)*d,this._y=(r-c)*d,this._z=(a-s)*d}else if(i>o&&i>h){let d=2*Math.sqrt(1+i-o-h);this._w=(u-l)/d,this._x=.25*d,this._y=(s+a)/d,this._z=(r+c)/d}else if(o>h){let d=2*Math.sqrt(1+o-i-h);this._w=(r-c)/d,this._x=(s+a)/d,this._y=.25*d,this._z=(l+u)/d}else{let d=2*Math.sqrt(1+h-i-o);this._w=(a-s)/d,this._x=(r+c)/d,this._y=(l+u)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<1e-8?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(se(this.dot(t),-1,1)))}rotateTowards(t,e){let i=this.angleTo(t);if(i===0)return this;let s=Math.min(1,e/i);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let i=t._x,s=t._y,r=t._z,a=t._w,o=e._x,l=e._y,c=e._z,u=e._w;return this._x=i*u+a*o+s*c-r*l,this._y=s*u+a*l+r*o-i*c,this._z=r*u+a*c+i*l-s*o,this._w=a*u-i*o-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){let i=t._x,s=t._y,r=t._z,a=t._w,o=this.dot(t);o<0&&(i=-i,s=-s,r=-r,a=-a,o=-o);let l=1-e;if(o<.9995){let c=Math.acos(o),u=Math.sin(c);l=Math.sin(l*c)/u,e=Math.sin(e*c)/u,this._x=this._x*l+i*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this._onChangeCallback()}else this._x=this._x*l+i*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this.normalize();return this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},zu=class zu{constructor(t=0,e=0,i=0){this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(hf.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(hf.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*i+r[6]*s,this.y=r[1]*e+r[4]*i+r[7]*s,this.z=r[2]*e+r[5]*i+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=t.elements,a=1/(r[3]*e+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*i+r[8]*s+r[12])*a,this.y=(r[1]*e+r[5]*i+r[9]*s+r[13])*a,this.z=(r[2]*e+r[6]*i+r[10]*s+r[14])*a,this}applyQuaternion(t){let e=this.x,i=this.y,s=this.z,r=t.x,a=t.y,o=t.z,l=t.w,c=2*(a*s-o*i),u=2*(o*e-r*s),h=2*(r*i-a*e);return this.x=e+l*c+a*h-o*u,this.y=i+l*u+o*c-r*h,this.z=s+l*h+r*u-a*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*i+r[8]*s,this.y=r[1]*e+r[5]*i+r[9]*s,this.z=r[2]*e+r[6]*i+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=se(this.x,t.x,e.x),this.y=se(this.y,t.y,e.y),this.z=se(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=se(this.x,t,e),this.y=se(this.y,t,e),this.z=se(this.z,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(se(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let i=t.x,s=t.y,r=t.z,a=e.x,o=e.y,l=e.z;return this.x=s*l-r*o,this.y=r*a-i*l,this.z=i*o-s*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return Ic.copy(this).projectOnVector(t),this.sub(Ic)}reflect(t){return this.sub(Ic.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(se(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y,s=this.z-t.z;return e*e+i*i+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){let s=Math.sin(e)*t;return this.x=s*Math.sin(i),this.y=Math.cos(e)*t,this.z=s*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,i=Math.sqrt(1-e*e);return this.x=i*Math.cos(t),this.y=e,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};zu.prototype.isVector3=!0;var j=zu,Ic=new j,hf=new An,Ou=class Ou{constructor(t,e,i,s,r,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,a,o,l,c)}set(t,e,i,s,r,a,o,l,c){let u=this.elements;return u[0]=t,u[1]=s,u[2]=o,u[3]=e,u[4]=r,u[5]=l,u[6]=i,u[7]=a,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,a=i[0],o=i[3],l=i[6],c=i[1],u=i[4],h=i[7],f=i[2],d=i[5],p=i[8],v=s[0],m=s[3],g=s[6],_=s[1],T=s[4],b=s[7],R=s[2],w=s[5],x=s[8];return r[0]=a*v+o*_+l*R,r[3]=a*m+o*T+l*w,r[6]=a*g+o*b+l*x,r[1]=c*v+u*_+h*R,r[4]=c*m+u*T+h*w,r[7]=c*g+u*b+h*x,r[2]=f*v+d*_+p*R,r[5]=f*m+d*T+p*w,r[8]=f*g+d*b+p*x,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],u=t[8];return e*a*u-e*o*c-i*r*u+i*o*l+s*r*c-s*a*l}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],u=t[8],h=u*a-o*c,f=o*l-u*r,d=c*r-a*l,p=e*h+i*f+s*d;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let v=1/p;return t[0]=h*v,t[1]=(s*c-u*i)*v,t[2]=(o*i-s*a)*v,t[3]=f*v,t[4]=(u*e-s*l)*v,t[5]=(s*r-o*e)*v,t[6]=d*v,t[7]=(i*l-c*e)*v,t[8]=(a*e-i*r)*v,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,s,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(i*l,i*c,-i*(l*a+c*o)+a+t,-s*c,s*l,-s*(-c*a+l*o)+o+e,0,0,1),this}scale(t,e){return ai("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Pc.makeScale(t,e)),this}rotate(t){return ai("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Pc.makeRotation(-t)),this}translate(t,e){return ai("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Pc.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<9;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}};Ou.prototype.isMatrix3=!0;var Wt=Ou,Pc=new Wt,ff=new Wt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),df=new Wt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function fg(){let n={enabled:!0,workingColorSpace:Lr,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===ce&&(s.r=Ei(s.r),s.g=Ei(s.g),s.b=Ei(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===ce&&(s.r=Ks(s.r),s.g=Ks(s.g),s.b=Ks(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Di?kr:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[Lr]:{primaries:t,whitePoint:i,transfer:kr,toXYZ:ff,fromXYZ:df,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Xe},outputColorSpaceConfig:{drawingBufferColorSpace:Xe}},[Xe]:{primaries:t,whitePoint:i,transfer:ce,toXYZ:ff,fromXYZ:df,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Xe}}}),n}var ie=fg();function Ei(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function Ks(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var zs,Ro=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement=="undefined")return t.src;let i;if(t instanceof HTMLCanvasElement)i=t;else{zs===void 0&&(zs=Dr("canvas")),zs.width=t.width,zs.height=t.height;let s=zs.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),i=zs}return i.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement!="undefined"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement!="undefined"&&t instanceof HTMLCanvasElement||typeof ImageBitmap!="undefined"&&t instanceof ImageBitmap){let e=Dr("canvas");e.width=t.width,e.height=t.height;let i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);let s=i.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=Ei(r[a]/255)*255;return i.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(Ei(e[i]/255)*255):e[i]=Ei(e[i]);return{data:e,width:t.width,height:t.height}}else return Ht("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},dg=0,nr=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:dg++}),this.uuid=ua(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement!="undefined"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame!="undefined"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(Lc(s[a].image)):r.push(Lc(s[a]))}else r=Lc(s);i.url=r}return e||(t.images[this.uuid]=i),i}};function Lc(n){return typeof HTMLImageElement!="undefined"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement!="undefined"&&n instanceof HTMLCanvasElement||typeof ImageBitmap!="undefined"&&n instanceof ImageBitmap?Ro.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(Ht("Texture: Unable to serialize Texture."),{})}var pg=0,kc=new j,rn=class n extends li{constructor(t=n.DEFAULT_IMAGE,e=n.DEFAULT_MAPPING,i=ri,s=ri,r=sn,a=_s,o=Zn,l=hn,c=n.DEFAULT_ANISOTROPY,u=Di){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:pg++}),this.uuid=ua(),this.name="",this.source=new nr(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new jt(0,0),this.repeat=new jt(1,1),this.center=new jt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Wt,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(kc).x}get height(){return this.source.getSize(kc).y}get depth(){return this.source.getSize(kc).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let i=t[e];if(i===void 0){Ht(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Ht(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==yu)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case wo:t.x=t.x-Math.floor(t.x);break;case ri:t.x=t.x<0?0:1;break;case Ao:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case wo:t.y=t.y-Math.floor(t.y);break;case ri:t.y=t.y<0?0:1;break;case Ao:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};rn.DEFAULT_IMAGE=null;rn.DEFAULT_MAPPING=yu;rn.DEFAULT_ANISOTROPY=1;var Bu=class Bu{constructor(t=0,e=0,i=0,s=1){this.x=t,this.y=e,this.z=i,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,s){return this.x=t,this.y=e,this.z=i,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*i+a[8]*s+a[12]*r,this.y=a[1]*e+a[5]*i+a[9]*s+a[13]*r,this.z=a[2]*e+a[6]*i+a[10]*s+a[14]*r,this.w=a[3]*e+a[7]*i+a[11]*s+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){let e=se(t.w,-1,1);this.w=2*Math.acos(e);let i=Math.sqrt(1-e*e);return i<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/i,this.y=t.y/i,this.z=t.z/i),this}setAxisAngleFromRotationMatrix(t){let e,i,s,r,l=t.elements,c=l[0],u=l[4],h=l[8],f=l[1],d=l[5],p=l[9],v=l[2],m=l[6],g=l[10];if(Math.abs(u-f)<.01&&Math.abs(h-v)<.01&&Math.abs(p-m)<.01){if(Math.abs(u+f)<.1&&Math.abs(h+v)<.1&&Math.abs(p+m)<.1&&Math.abs(c+d+g-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let T=(c+1)/2,b=(d+1)/2,R=(g+1)/2,w=(u+f)/4,x=(h+v)/4,E=(p+m)/4;return T>b&&T>R?T<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(T),s=w/i,r=x/i):b>R?b<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(b),i=w/s,r=E/s):R<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(R),i=x/r,s=E/r),this.set(i,s,r,e),this}let _=Math.sqrt((m-p)*(m-p)+(h-v)*(h-v)+(f-u)*(f-u));return Math.abs(_)<.001&&(_=1),this.x=(m-p)/_,this.y=(h-v)/_,this.z=(f-u)/_,this.w=Math.acos((c+d+g-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=se(this.x,t.x,e.x),this.y=se(this.y,t.y,e.y),this.z=se(this.z,t.z,e.z),this.w=se(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=se(this.x,t,e),this.y=se(this.y,t,e),this.z=se(this.z,t,e),this.w=se(this.w,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(se(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};Bu.prototype.isVector4=!0;var xe=Bu,Co=class extends li{constructor(t=1,e=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:sn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=i.depth,this.scissor=new xe(0,0,t,e),this.scissorTest=!1,this.viewport=new xe(0,0,t,e),this.textures=[];let s=i.count;for(let r=0;r<s;r++)this.textures[r]=new rn({width:t,height:e,depth:i.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:sn,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,i=1){if(this.width!==t||this.height!==e||this.depth!==i){this.width=t,this.height=e,this.depth=i;for(let r=0,a=this.textures.length;r<a;r++){let o=this.textures[r],l=o.images?o.images[0]:o.image;l.width=t,l.height=e,l.depth=i,o.isData3DTexture!==!0&&(o.isArrayTexture=l.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=t,s.image.height=e,s.image.depth=i),this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,i=t.textures.length;e<i;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new nr(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},mn=class extends Co{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}},Nr=class extends rn{constructor(t=null,e=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=Te,this.minFilter=Te,this.wrapR=ri,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var Io=class extends rn{constructor(t=null,e=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=Te,this.minFilter=Te,this.wrapR=ri,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var Yo=class Yo{constructor(t,e,i,s,r,a,o,l,c,u,h,f,d,p,v,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,a,o,l,c,u,h,f,d,p,v,m)}set(t,e,i,s,r,a,o,l,c,u,h,f,d,p,v,m){let g=this.elements;return g[0]=t,g[4]=e,g[8]=i,g[12]=s,g[1]=r,g[5]=a,g[9]=o,g[13]=l,g[2]=c,g[6]=u,g[10]=h,g[14]=f,g[3]=d,g[7]=p,g[11]=v,g[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Yo().fromArray(this.elements)}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){let e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),i.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,i=t.elements,s=1/Os.setFromMatrixColumn(t,0).length(),r=1/Os.setFromMatrixColumn(t,1).length(),a=1/Os.setFromMatrixColumn(t,2).length();return e[0]=i[0]*s,e[1]=i[1]*s,e[2]=i[2]*s,e[3]=0,e[4]=i[4]*r,e[5]=i[5]*r,e[6]=i[6]*r,e[7]=0,e[8]=i[8]*a,e[9]=i[9]*a,e[10]=i[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,i=t.x,s=t.y,r=t.z,a=Math.cos(i),o=Math.sin(i),l=Math.cos(s),c=Math.sin(s),u=Math.cos(r),h=Math.sin(r);if(t.order==="XYZ"){let f=a*u,d=a*h,p=o*u,v=o*h;e[0]=l*u,e[4]=-l*h,e[8]=c,e[1]=d+p*c,e[5]=f-v*c,e[9]=-o*l,e[2]=v-f*c,e[6]=p+d*c,e[10]=a*l}else if(t.order==="YXZ"){let f=l*u,d=l*h,p=c*u,v=c*h;e[0]=f+v*o,e[4]=p*o-d,e[8]=a*c,e[1]=a*h,e[5]=a*u,e[9]=-o,e[2]=d*o-p,e[6]=v+f*o,e[10]=a*l}else if(t.order==="ZXY"){let f=l*u,d=l*h,p=c*u,v=c*h;e[0]=f-v*o,e[4]=-a*h,e[8]=p+d*o,e[1]=d+p*o,e[5]=a*u,e[9]=v-f*o,e[2]=-a*c,e[6]=o,e[10]=a*l}else if(t.order==="ZYX"){let f=a*u,d=a*h,p=o*u,v=o*h;e[0]=l*u,e[4]=p*c-d,e[8]=f*c+v,e[1]=l*h,e[5]=v*c+f,e[9]=d*c-p,e[2]=-c,e[6]=o*l,e[10]=a*l}else if(t.order==="YZX"){let f=a*l,d=a*c,p=o*l,v=o*c;e[0]=l*u,e[4]=v-f*h,e[8]=p*h+d,e[1]=h,e[5]=a*u,e[9]=-o*u,e[2]=-c*u,e[6]=d*h+p,e[10]=f-v*h}else if(t.order==="XZY"){let f=a*l,d=a*c,p=o*l,v=o*c;e[0]=l*u,e[4]=-h,e[8]=c*u,e[1]=f*h+v,e[5]=a*u,e[9]=d*h-p,e[2]=p*h-d,e[6]=o*u,e[10]=v*h+f}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(mg,t,gg)}lookAt(t,e,i){let s=this.elements;return dn.subVectors(t,e),dn.lengthSq()===0&&(dn.z=1),dn.normalize(),Bi.crossVectors(i,dn),Bi.lengthSq()===0&&(Math.abs(i.z)===1?dn.x+=1e-4:dn.z+=1e-4,dn.normalize(),Bi.crossVectors(i,dn)),Bi.normalize(),Ba.crossVectors(dn,Bi),s[0]=Bi.x,s[4]=Ba.x,s[8]=dn.x,s[1]=Bi.y,s[5]=Ba.y,s[9]=dn.y,s[2]=Bi.z,s[6]=Ba.z,s[10]=dn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,a=i[0],o=i[4],l=i[8],c=i[12],u=i[1],h=i[5],f=i[9],d=i[13],p=i[2],v=i[6],m=i[10],g=i[14],_=i[3],T=i[7],b=i[11],R=i[15],w=s[0],x=s[4],E=s[8],D=s[12],C=s[1],F=s[5],U=s[9],L=s[13],z=s[2],O=s[6],W=s[10],X=s[14],q=s[3],H=s[7],$=s[11],at=s[15];return r[0]=a*w+o*C+l*z+c*q,r[4]=a*x+o*F+l*O+c*H,r[8]=a*E+o*U+l*W+c*$,r[12]=a*D+o*L+l*X+c*at,r[1]=u*w+h*C+f*z+d*q,r[5]=u*x+h*F+f*O+d*H,r[9]=u*E+h*U+f*W+d*$,r[13]=u*D+h*L+f*X+d*at,r[2]=p*w+v*C+m*z+g*q,r[6]=p*x+v*F+m*O+g*H,r[10]=p*E+v*U+m*W+g*$,r[14]=p*D+v*L+m*X+g*at,r[3]=_*w+T*C+b*z+R*q,r[7]=_*x+T*F+b*O+R*H,r[11]=_*E+T*U+b*W+R*$,r[15]=_*D+T*L+b*X+R*at,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[4],s=t[8],r=t[12],a=t[1],o=t[5],l=t[9],c=t[13],u=t[2],h=t[6],f=t[10],d=t[14],p=t[3],v=t[7],m=t[11],g=t[15],_=l*d-c*f,T=o*d-c*h,b=o*f-l*h,R=a*d-c*u,w=a*f-l*u,x=a*h-o*u;return e*(v*_-m*T+g*b)-i*(p*_-m*R+g*w)+s*(p*T-v*R+g*x)-r*(p*b-v*w+m*x)}determinantAffine(){let t=this.elements,e=t[0],i=t[4],s=t[8],r=t[1],a=t[5],o=t[9],l=t[2],c=t[6],u=t[10];return e*(a*u-o*c)-i*(r*u-o*l)+s*(r*c-a*l)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=i),this}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],u=t[8],h=t[9],f=t[10],d=t[11],p=t[12],v=t[13],m=t[14],g=t[15],_=e*o-i*a,T=e*l-s*a,b=e*c-r*a,R=i*l-s*o,w=i*c-r*o,x=s*c-r*l,E=u*v-h*p,D=u*m-f*p,C=u*g-d*p,F=h*m-f*v,U=h*g-d*v,L=f*g-d*m,z=_*L-T*U+b*F+R*C-w*D+x*E;if(z===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let O=1/z;return t[0]=(o*L-l*U+c*F)*O,t[1]=(s*U-i*L-r*F)*O,t[2]=(v*x-m*w+g*R)*O,t[3]=(f*w-h*x-d*R)*O,t[4]=(l*C-a*L-c*D)*O,t[5]=(e*L-s*C+r*D)*O,t[6]=(m*b-p*x-g*T)*O,t[7]=(u*x-f*b+d*T)*O,t[8]=(a*U-o*C+c*E)*O,t[9]=(i*C-e*U-r*E)*O,t[10]=(p*w-v*b+g*_)*O,t[11]=(h*b-u*w-d*_)*O,t[12]=(o*D-a*F-l*E)*O,t[13]=(e*F-i*D+s*E)*O,t[14]=(v*T-p*R-m*_)*O,t[15]=(u*R-h*T+f*_)*O,this}scale(t){let e=this.elements,i=t.x,s=t.y,r=t.z;return e[0]*=i,e[4]*=s,e[8]*=r,e[1]*=i,e[5]*=s,e[9]*=r,e[2]*=i,e[6]*=s,e[10]*=r,e[3]*=i,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,s))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let i=Math.cos(e),s=Math.sin(e),r=1-i,a=t.x,o=t.y,l=t.z,c=r*a,u=r*o;return this.set(c*a+i,c*o-s*l,c*l+s*o,0,c*o+s*l,u*o+i,u*l-s*a,0,c*l-s*o,u*l+s*a,r*l*l+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,s,r,a){return this.set(1,i,r,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,i){let s=this.elements,r=e._x,a=e._y,o=e._z,l=e._w,c=r+r,u=a+a,h=o+o,f=r*c,d=r*u,p=r*h,v=a*u,m=a*h,g=o*h,_=l*c,T=l*u,b=l*h,R=i.x,w=i.y,x=i.z;return s[0]=(1-(v+g))*R,s[1]=(d+b)*R,s[2]=(p-T)*R,s[3]=0,s[4]=(d-b)*w,s[5]=(1-(f+g))*w,s[6]=(m+_)*w,s[7]=0,s[8]=(p+T)*x,s[9]=(m-_)*x,s[10]=(1-(f+v))*x,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,i){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return i.set(1,1,1),e.identity(),this;let a=Os.set(s[0],s[1],s[2]).length(),o=Os.set(s[4],s[5],s[6]).length(),l=Os.set(s[8],s[9],s[10]).length();r<0&&(a=-a),Fn.copy(this);let c=1/a,u=1/o,h=1/l;return Fn.elements[0]*=c,Fn.elements[1]*=c,Fn.elements[2]*=c,Fn.elements[4]*=u,Fn.elements[5]*=u,Fn.elements[6]*=u,Fn.elements[8]*=h,Fn.elements[9]*=h,Fn.elements[10]*=h,e.setFromRotationMatrix(Fn),i.x=a,i.y=o,i.z=l,this}makePerspective(t,e,i,s,r,a,o=wn,l=!1){let c=this.elements,u=2*r/(e-t),h=2*r/(i-s),f=(e+t)/(e-t),d=(i+s)/(i-s),p,v;if(l)p=r/(a-r),v=a*r/(a-r);else if(o===wn)p=-(a+r)/(a-r),v=-2*a*r/(a-r);else if(o===tr)p=-a/(a-r),v=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=u,c[4]=0,c[8]=f,c[12]=0,c[1]=0,c[5]=h,c[9]=d,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=v,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,i,s,r,a,o=wn,l=!1){let c=this.elements,u=2/(e-t),h=2/(i-s),f=-(e+t)/(e-t),d=-(i+s)/(i-s),p,v;if(l)p=1/(a-r),v=a/(a-r);else if(o===wn)p=-2/(a-r),v=-(a+r)/(a-r);else if(o===tr)p=-1/(a-r),v=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=u,c[4]=0,c[8]=0,c[12]=f,c[1]=0,c[5]=h,c[9]=0,c[13]=d,c[2]=0,c[6]=0,c[10]=p,c[14]=v,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<16;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}};Yo.prototype.isMatrix4=!0;var ue=Yo,Os=new j,Fn=new ue,mg=new j(0,0,0),gg=new j(1,1,1),Bi=new j,Ba=new j,dn=new j,pf=new ue,mf=new An,Vn=class n{constructor(t=0,e=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,s=this._order){return this._x=t,this._y=e,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){let s=t.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],u=s[9],h=s[2],f=s[6],d=s[10];switch(e){case"XYZ":this._y=Math.asin(se(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-u,d),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-se(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(o,d),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-h,r),this._z=0);break;case"ZXY":this._x=Math.asin(se(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-h,d),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-se(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(f,d),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(se(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-h,r)):(this._x=0,this._y=Math.atan2(o,d));break;case"XZY":this._z=Math.asin(-se(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-u,d),this._y=0);break;default:Ht("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return pf.makeRotationFromQuaternion(t),this.setFromRotationMatrix(pf,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return mf.setFromEuler(this),this.setFromQuaternion(mf,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Vn.DEFAULT_ORDER="XYZ";var Ur=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},xg=0,gf=new j,Bs=new An,bi=new ue,Ga=new j,Ar=new j,_g=new j,yg=new An,xf=new j(1,0,0),_f=new j(0,1,0),yf=new j(0,0,1),vf={type:"added"},vg={type:"removed"},Gs={type:"childadded",child:null},Dc={type:"childremoved",child:null},Nc=!0,Uc=!0,he=class n extends li{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:xg++}),this.uuid=ua(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let t=new j,e=new Vn,i=new An,s=new j(1,1,1);function r(){i.setFromEuler(e,!1)}function a(){e.setFromQuaternion(i,void 0,!1)}e._onChange(r),i._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new ue},normalMatrix:{value:new Wt}}),this.matrix=new ue,this.matrixWorld=new ue,this.matrixAutoUpdate=Nc,this.matrixWorldAutoUpdate=Uc,this.matrixWorldNeedsUpdate=!1,this.layers=new Ur,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Bs.setFromAxisAngle(t,e),this.quaternion.multiply(Bs),this}rotateOnWorldAxis(t,e){return Bs.setFromAxisAngle(t,e),this.quaternion.premultiply(Bs),this}rotateX(t){return this.rotateOnAxis(xf,t)}rotateY(t){return this.rotateOnAxis(_f,t)}rotateZ(t){return this.rotateOnAxis(yf,t)}translateOnAxis(t,e){return gf.copy(t).applyQuaternion(this.quaternion),this.position.add(gf.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(xf,t)}translateY(t){return this.translateOnAxis(_f,t)}translateZ(t){return this.translateOnAxis(yf,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(bi.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?Ga.copy(t):Ga.set(t,e,i);let s=this.parent;this.updateWorldMatrix(!0,!1),Ar.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?bi.lookAt(Ar,Ga,this.up):bi.lookAt(Ga,Ar,this.up),this.quaternion.setFromRotationMatrix(bi),s&&(bi.extractRotation(s.matrixWorld),Bs.setFromRotationMatrix(bi),this.quaternion.premultiply(Bs.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(Gt("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(vf),Gs.child=t,this.dispatchEvent(Gs),Gs.child=null):Gt("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(vg),Dc.child=t,this.dispatchEvent(Dc),Dc.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),bi.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),bi.multiply(t.parent.matrixWorld)),t.applyMatrix4(bi),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(vf),Gs.child=t,this.dispatchEvent(Gs),Gs.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,s=this.children.length;i<s;i++){let a=this.children[i].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ar,t,_g),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ar,yg,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,i=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*i-r[8]*s,r[13]+=i-r[1]*e-r[5]*i-r[9]*s,r[14]+=s-r[2]*e-r[6]*i-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].updateMatrixWorld(t)}updateWorldMatrix(t,e,i=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(i=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),e===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,i)}return i}toJSON(t){let e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(t))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){let h=l[c];r(t.shapes,h)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(t.materials,this.material[l]));s.material=o}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(t.animations,l))}}if(e){let o=a(t.geometries),l=a(t.materials),c=a(t.textures),u=a(t.images),h=a(t.shapes),f=a(t.skeletons),d=a(t.animations),p=a(t.nodes);o.length>0&&(i.geometries=o),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),u.length>0&&(i.images=u),h.length>0&&(i.shapes=h),f.length>0&&(i.skeletons=f),d.length>0&&(i.animations=d),p.length>0&&(i.nodes=p)}return i.object=s,i;function a(o){let l=[];for(let c in o){let u=o[c];delete u.metadata,l.push(u)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){let s=t.children[i];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return ai('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Nc}static set DEFAULT_MATRIX_AUTO_UPDATE(t){ai('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Nc=t}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return ai('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Uc}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(t){ai('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Uc=t}};he.DEFAULT_UP=new j(0,1,0);var oe=class extends he{constructor(){super(),this.isGroup=!0,this.type="Group"}},Mg={type:"move"},ir=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new oe,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new oe,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new j,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new j),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new oe,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new j,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new j,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){a=!0;for(let v of t.hand.values()){let m=e.getJointPose(v,i),g=this._getHandJoint(c,v);m!==null&&(g.matrix.fromArray(m.transform.matrix),g.matrix.decompose(g.position,g.quaternion,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=m.radius),g.visible=m!==null}let u=c.joints["index-finger-tip"],h=c.joints["thumb-tip"],f=u.position.distanceTo(h.position),d=.02,p=.005;c.inputState.pinching&&f>d+p?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&f<=d-p&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,i),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));o!==null&&(s=e.getPose(t.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Mg)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let i=new oe;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}},Sd={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},zn={h:0,s:0,l:0},ls={h:0,s:0,l:0};function Fc(n,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?n+(t-n)*6*e:e<1/2?t:e<2/3?n+(t-n)*6*(2/3-e):n}var Lt=class{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Xe){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,ie.colorSpaceToWorking(this,e),this}setRGB(t,e,i,s=ie.workingColorSpace){return this.r=t,this.g=e,this.b=i,ie.colorSpaceToWorking(this,s),this}setHSL(t,e,i,s=ie.workingColorSpace){if(t=cg(t,1),e=se(e,0,1),i=se(i,0,1),e===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+e):i+e-i*e,a=2*i-r;this.r=Fc(a,r,t+1/3),this.g=Fc(a,r,t),this.b=Fc(a,r,t-1/3)}return ie.colorSpaceToWorking(this,s),this}setStyle(t,e=Xe){function i(r){r!==void 0&&parseFloat(r)<1&&Ht("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:Ht("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);Ht("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Xe){let i=Sd[t.toLowerCase()];return i!==void 0?this.setHex(i,e):Ht("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Ei(t.r),this.g=Ei(t.g),this.b=Ei(t.b),this}copyLinearToSRGB(t){return this.r=Ks(t.r),this.g=Ks(t.g),this.b=Ks(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Xe){return ie.workingToColorSpace(Qe.copy(this),t),Math.round(se(Qe.r*255,0,255))*65536+Math.round(se(Qe.g*255,0,255))*256+Math.round(se(Qe.b*255,0,255))}getHexString(t=Xe){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=ie.workingColorSpace){ie.workingToColorSpace(Qe.copy(this),e);let i=Qe.r,s=Qe.g,r=Qe.b,a=Math.max(i,s,r),o=Math.min(i,s,r),l,c,u=(o+a)/2;if(o===a)l=0,c=0;else{let h=a-o;switch(c=u<=.5?h/(a+o):h/(2-a-o),a){case i:l=(s-r)/h+(s<r?6:0);break;case s:l=(r-i)/h+2;break;case r:l=(i-s)/h+4;break}l/=6}return t.h=l,t.s=c,t.l=u,t}getRGB(t,e=ie.workingColorSpace){return ie.workingToColorSpace(Qe.copy(this),e),t.r=Qe.r,t.g=Qe.g,t.b=Qe.b,t}getStyle(t=Xe){ie.workingToColorSpace(Qe.copy(this),t);let e=Qe.r,i=Qe.g,s=Qe.b;return t!==Xe?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(t,e,i){return this.getHSL(zn),this.setHSL(zn.h+t,zn.s+e,zn.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(zn),t.getHSL(ls),zn.s===0&&(zn.h=ls.h),ls.s===0&&(ls.h=zn.h);let i=Cc(zn.h,ls.h,e),s=Cc(zn.s,ls.s,e),r=Cc(zn.l,ls.l,e);return this.setHSL(i,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,i=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*i+r[6]*s,this.g=r[1]*e+r[4]*i+r[7]*s,this.b=r[2]*e+r[5]*i+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Qe=new Lt;Lt.NAMES=Sd;var Fr=class n{constructor(t,e=1,i=1e3){this.isFog=!0,this.name="",this.color=new Lt(t),this.near=e,this.far=i}clone(){return new n(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},zr=class extends he{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Vn,this.environmentIntensity=1,this.environmentRotation=new Vn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},On=new j,Si=new j,zc=new j,wi=new j,Vs=new j,Hs=new j,Mf=new j,Oc=new j,Bc=new j,Gc=new j,Vc=new xe,Hc=new xe,Wc=new xe,Or=class n{constructor(t=new j,e=new j,i=new j){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,s){s.subVectors(i,e),On.subVectors(t,e),s.cross(On);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,i,s,r){On.subVectors(s,e),Si.subVectors(i,e),zc.subVectors(t,e);let a=On.dot(On),o=On.dot(Si),l=On.dot(zc),c=Si.dot(Si),u=Si.dot(zc),h=a*c-o*o;if(h===0)return r.set(0,0,0),null;let f=1/h,d=(c*l-o*u)*f,p=(a*u-o*l)*f;return r.set(1-d-p,p,d)}static containsPoint(t,e,i,s){return this.getBarycoord(t,e,i,s,wi)===null?!1:wi.x>=0&&wi.y>=0&&wi.x+wi.y<=1}static getInterpolation(t,e,i,s,r,a,o,l){return this.getBarycoord(t,e,i,s,wi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,wi.x),l.addScaledVector(a,wi.y),l.addScaledVector(o,wi.z),l)}static getInterpolatedAttribute(t,e,i,s,r,a){return Vc.setScalar(0),Hc.setScalar(0),Wc.setScalar(0),Vc.fromBufferAttribute(t,e),Hc.fromBufferAttribute(t,i),Wc.fromBufferAttribute(t,s),a.setScalar(0),a.addScaledVector(Vc,r.x),a.addScaledVector(Hc,r.y),a.addScaledVector(Wc,r.z),a}static isFrontFacing(t,e,i,s){return On.subVectors(i,e),Si.subVectors(t,e),On.cross(Si).dot(s)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,s){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,i,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return On.subVectors(this.c,this.b),Si.subVectors(this.a,this.b),On.cross(Si).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return n.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return n.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,i,s,r){return n.getInterpolation(t,this.a,this.b,this.c,e,i,s,r)}containsPoint(t){return n.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return n.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let i=this.a,s=this.b,r=this.c,a,o;Vs.subVectors(s,i),Hs.subVectors(r,i),Oc.subVectors(t,i);let l=Vs.dot(Oc),c=Hs.dot(Oc);if(l<=0&&c<=0)return e.copy(i);Bc.subVectors(t,s);let u=Vs.dot(Bc),h=Hs.dot(Bc);if(u>=0&&h<=u)return e.copy(s);let f=l*h-u*c;if(f<=0&&l>=0&&u<=0&&l-u>0)return a=l/(l-u),e.copy(i).addScaledVector(Vs,a);Gc.subVectors(t,r);let d=Vs.dot(Gc),p=Hs.dot(Gc);if(p>=0&&d<=p)return e.copy(r);let v=d*c-l*p;if(v<=0&&c>=0&&p<=0)return o=c/(c-p),e.copy(i).addScaledVector(Hs,o);let m=u*p-d*h;if(m<=0&&h-u>=0&&d-p>=0)return Mf.subVectors(r,s),o=(h-u)/(h-u+(d-p)),e.copy(s).addScaledVector(Mf,o);let g=1/(m+v+f);return a=v*g,o=f*g,e.copy(i).addScaledVector(Vs,a).addScaledVector(Hs,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},ci=class{constructor(t=new j(1/0,1/0,1/0),e=new j(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(Bn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(Bn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let i=Bn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let i=t.geometry;if(i!==void 0){let r=i.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,Bn):Bn.fromBufferAttribute(r,a),Bn.applyMatrix4(t.matrixWorld),this.expandByPoint(Bn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Va.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Va.copy(i.boundingBox)),Va.applyMatrix4(t.matrixWorld),this.union(Va)}let s=t.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return t.isEmpty()?!1:(this.clampPoint(t.center,Bn),Bn.distanceToSquared(t.center)<=t.radius*t.radius)}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty()||(this.getCenter(Tr),Ha.subVectors(this.max,Tr),Ws.subVectors(t.a,Tr),Xs.subVectors(t.b,Tr),qs.subVectors(t.c,Tr),!Xc(bg,Ws,Xs,qs,Ha)))return!1;Gi.subVectors(Xs,Ws),Vi.subVectors(qs,Xs),cs.subVectors(Ws,qs);let e=[0,-Gi.z,Gi.y,0,-Vi.z,Vi.y,0,-cs.z,cs.y,Gi.z,0,-Gi.x,Vi.z,0,-Vi.x,cs.z,0,-cs.x,-Gi.y,Gi.x,0,-Vi.y,Vi.x,0,-cs.y,cs.x,0];return Xc(e,Ws,Xs,qs,Ha)?(Wa.crossVectors(Gi,Vi),e=[Wa.x,Wa.y,Wa.z],Xc(e,Ws,Xs,qs,Ha)):!1}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Bn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Bn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Ai[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Ai[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Ai[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Ai[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Ai[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Ai[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Ai[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Ai[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Ai),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},Ai=[new j,new j,new j,new j,new j,new j,new j,new j],Bn=new j,Va=new ci,Ws=new j,Xs=new j,qs=new j,Gi=new j,Vi=new j,cs=new j,Tr=new j,Ha=new j,Wa=new j,us=new j,bg=[1,0,0,0,1,0,0,0,1];function Xc(n,t,e,i,s){for(let r=0,a=n.length-3;r<=a;r+=3){us.fromArray(n,r);let o=s.x*Math.abs(us.x)+s.y*Math.abs(us.y)+s.z*Math.abs(us.z),l=t.dot(us),c=e.dot(us),u=i.dot(us);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>o)return!1}return!0}var Pe=new j,Xa=new jt,Sg=0,cn=class extends li{constructor(t,e,i=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Sg++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=_d,this.updateRanges=[],this.gpuType=xn,this.version=0,this._normalizationScale=t!==void 0?Lu(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[i+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)Xa.fromBufferAttribute(this,e),Xa.applyMatrix3(t),this.setXY(e,Xa.x,Xa.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)Pe.fromBufferAttribute(this,e),Pe.applyMatrix3(t),this.setXYZ(e,Pe.x,Pe.y,Pe.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)Pe.fromBufferAttribute(this,e),Pe.applyMatrix4(t),this.setXYZ(e,Pe.x,Pe.y,Pe.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)Pe.fromBufferAttribute(this,e),Pe.applyNormalMatrix(t),this.setXYZ(e,Pe.x,Pe.y,Pe.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)Pe.fromBufferAttribute(this,e),Pe.transformDirection(t),this.setXYZ(e,Pe.x,Pe.y,Pe.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=this._denormalize(i)),i}setComponent(t,e,i){return this.normalized&&(i=this._normalize(i)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this}setXYZW(t,e,i,s,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):ug(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):hg(t,this.array)}},Br=class extends cn{constructor(t,e,i){super(new Int8Array(t),e,i)}};var ds=class extends cn{constructor(t,e,i){super(new Uint16Array(t),e,i)}};var Gr=class extends cn{constructor(t,e,i){super(new Uint32Array(t),e,i)}};var qt=class extends cn{constructor(t,e,i){super(new Float32Array(t),e,i)}},wg=new ci,Er=new j,qc=new j,Ri=class{constructor(t=new j,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let i=this.center;e!==void 0?i.copy(e):wg.setFromPoints(t).getCenter(i);let s=0;for(let r=0,a=t.length;r<a;r++)s=Math.max(s,i.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return this.radius>=0&&t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){if(this.isEmpty()||t.isEmpty())return!1;let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Er.subVectors(t,this.center);let e=Er.lengthSq();if(e>this.radius*this.radius){let i=Math.sqrt(e),s=(i-this.radius)*.5;this.center.addScaledVector(Er,s/i),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(qc.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Er.copy(t.center).add(qc)),this.expandByPoint(Er.copy(t.center).sub(qc))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},Ag=0,Sn=new ue,jc=new he,js=new j,pn=new ci,Rr=new ci,ii=new j,qa=new j,ja=new j,Me=class n extends li{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Ag++}),this.uuid=ua(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(ag(t)?Gr:ds)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new Wt().getNormalMatrix(t);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return Sn.makeRotationFromQuaternion(t),this.applyMatrix4(Sn),this}rotateX(t){return Sn.makeRotationX(t),this.applyMatrix4(Sn),this}rotateY(t){return Sn.makeRotationY(t),this.applyMatrix4(Sn),this}rotateZ(t){return Sn.makeRotationZ(t),this.applyMatrix4(Sn),this}translate(t,e,i){return Sn.makeTranslation(t,e,i),this.applyMatrix4(Sn),this}scale(t,e,i){return Sn.makeScale(t,e,i),this.applyMatrix4(Sn),this}lookAt(t){return jc.lookAt(t),jc.updateMatrix(),this.applyMatrix4(jc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(js).negate(),this.translate(js.x,js.y,js.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let i=[];for(let s=0,r=t.length;s<r;s++){let a=t[s];i.push(a.x,a.y,a.z||0)}this.setAttribute("position",new qt(i,3))}else{let i=Math.min(t.length,e.count);for(let s=0;s<i;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&Ht("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ci);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Gt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new j(-1/0,-1/0,-1/0),new j(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,s=e.length;i<s;i++){let r=e[i];pn.setFromBufferAttribute(r),this.morphTargetsRelative?(qa.addVectors(this.boundingBox.min,pn.min),ja.addVectors(this.boundingBox.max,pn.max),this.boundingBox.expandByPoint(qa),this.boundingBox.expandByPoint(ja)):(this.boundingBox.expandByPoint(pn.min),this.boundingBox.expandByPoint(pn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Gt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Ri);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Gt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new j,1/0);return}if(t){let i=this.boundingSphere.center;if(pn.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let o=e[r];Rr.setFromBufferAttribute(o),this.morphTargetsRelative?(qa.addVectors(pn.min,Rr.min),ja.addVectors(pn.max,Rr.max),pn.expandByPoint(qa),pn.expandByPoint(ja)):(pn.expandByPoint(Rr.min),pn.expandByPoint(Rr.max))}pn.getCenter(i);let s=0;for(let r=0,a=t.count;r<a;r++)ii.fromBufferAttribute(t,r),s=Math.max(s,i.distanceToSquared(ii));if(e)for(let r=0,a=e.length;r<a;r++){let o=e[r],l=this.morphTargetsRelative;for(let c=0,u=o.count;c<u;c++)ii.fromBufferAttribute(o,c),l&&(js.fromBufferAttribute(t,c),ii.add(js)),s=Math.max(s,i.distanceToSquared(ii))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&Gt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){Gt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=e.position,s=e.normal,r=e.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==i.count)&&(a=new cn(new Float32Array(4*i.count),4),this.setAttribute("tangent",a));let o=[],l=[],c=new Uint8Array(i.count);for(let D=0;D<i.count;D++)o[D]=new j,l[D]=new j;let u=new j,h=new j,f=new j,d=new jt,p=new jt,v=new jt,m=new j,g=new j;function _(D,C,F){c[D]=c[C]=c[F]=1,u.fromBufferAttribute(i,D),h.fromBufferAttribute(i,C),f.fromBufferAttribute(i,F),d.fromBufferAttribute(r,D),p.fromBufferAttribute(r,C),v.fromBufferAttribute(r,F),h.sub(u),f.sub(u),p.sub(d),v.sub(d);let U=1/(p.x*v.y-v.x*p.y);isFinite(U)&&(m.copy(h).multiplyScalar(v.y).addScaledVector(f,-p.y).multiplyScalar(U),g.copy(f).multiplyScalar(p.x).addScaledVector(h,-v.x).multiplyScalar(U),o[D].add(m),o[C].add(m),o[F].add(m),l[D].add(g),l[C].add(g),l[F].add(g))}let T=this.groups;T.length===0&&(T=[{start:0,count:t.count}]);for(let D=0,C=T.length;D<C;++D){let F=T[D],U=F.start,L=F.count;for(let z=U,O=Math.min(t.count,U+L);z<O;z+=3)_(t.getX(z+0),t.getX(z+1),t.getX(z+2))}let b=new j,R=new j,w=new j,x=new j;function E(D){w.fromBufferAttribute(s,D),x.copy(w);let C=o[D];b.copy(C),b.sub(w.multiplyScalar(w.dot(C))).normalize(),b.lengthSq()===0&&(Math.abs(x.x)<.9?b.set(1,0,0):b.set(0,1,0),b.crossVectors(x,b).normalize()),R.crossVectors(x,C);let U=R.dot(l[D])<0?-1:1;a.setXYZW(D,b.x,b.y,b.z,U)}for(let D=0,C=i.count;D<C;++D)c[D]&&E(D);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==e.count)i=new cn(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let f=0,d=i.count;f<d;f++)i.setXYZ(f,0,0,0);let s=new j,r=new j,a=new j,o=new j,l=new j,c=new j,u=new j,h=new j;if(t)for(let f=0,d=t.count;f<d;f+=3){let p=t.getX(f+0),v=t.getX(f+1),m=t.getX(f+2);s.fromBufferAttribute(e,p),r.fromBufferAttribute(e,v),a.fromBufferAttribute(e,m),u.subVectors(a,r),h.subVectors(s,r),u.cross(h),o.fromBufferAttribute(i,p),l.fromBufferAttribute(i,v),c.fromBufferAttribute(i,m),o.add(u),l.add(u),c.add(u),i.setXYZ(p,o.x,o.y,o.z),i.setXYZ(v,l.x,l.y,l.z),i.setXYZ(m,c.x,c.y,c.z)}else for(let f=0,d=e.count;f<d;f+=3)s.fromBufferAttribute(e,f+0),r.fromBufferAttribute(e,f+1),a.fromBufferAttribute(e,f+2),u.subVectors(a,r),h.subVectors(s,r),u.cross(h),i.setXYZ(f+0,u.x,u.y,u.z),i.setXYZ(f+1,u.x,u.y,u.z),i.setXYZ(f+2,u.x,u.y,u.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)ii.fromBufferAttribute(t,e),ii.normalize(),t.setXYZ(e,ii.x,ii.y,ii.z)}toNonIndexed(){function t(o,l){let c=o.array,u=o.itemSize,h=o.normalized,f=new c.constructor(l.length*u),d=0,p=0;for(let v=0,m=l.length;v<m;v++){o.isInterleavedBufferAttribute?d=l[v]*o.data.stride+o.offset:d=l[v]*u;for(let g=0;g<u;g++)f[p++]=c[d++]}return new cn(f,u,h)}if(this.index===null)return Ht("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new n,i=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=t(l,i);e.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let u=0,h=c.length;u<h;u++){let f=c[u],d=t(f,i);l.push(d)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let i=this.attributes;for(let l in i){let c=i[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],u=[];for(let h=0,f=c.length;h<f;h++){let d=c[h];u.push(d.toJSON(t.data))}u.length>0&&(s[l]=u,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let i=t.index;i!==null&&this.setIndex(i.clone());let s=t.attributes;for(let c in s){let u=s[c];this.setAttribute(c,u.clone(e))}let r=t.morphAttributes;for(let c in r){let u=[],h=r[c];for(let f=0,d=h.length;f<d;f++)u.push(h[f].clone(e));this.morphAttributes[c]=u}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let c=0,u=a.length;c<u;c++){let h=a[c];this.addGroup(h.start,h.count,h.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var Yc=new j,Tg=new j,Eg=new Wt,Gn=class{constructor(t=new j(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,s){return this.normal.set(t,e,i),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){let s=Yc.subVectors(i,e).cross(Tg.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,i=!0){let s=t.delta(Yc),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let a=-(t.start.dot(this.normal)+this.constant)/r;return i===!0&&(a<0||a>1)?null:e.copy(t.start).addScaledVector(s,a)}intersectsLine(t){let e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let i=e||Eg.getNormalMatrix(t),s=this.coplanarPoint(Yc).applyMatrix4(t),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},Rg=0,Ci=class extends li{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Rg++}),this.uuid=ua(),this.name="",this.type="Material",this.blending=ar,this.side=Ji,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=uu,this.blendDst=hu,this.blendEquation=xs,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Lt(0,0,0),this.blendAlpha=0,this.depthFunc=Qs,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=fd,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=go,this.stencilZFail=go,this.stencilZPass=go,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let i=t[e];if(i===void 0){Ht(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Ht(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector2&&i&&i.isVector2||s&&s.isEuler&&i&&i.isEuler||s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(e){let r=s(t.textures),a=s(t.images);r.length>0&&(i.textures=r),a.length>0&&(i.images=a)}return i}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new Lt().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance===null?1/0:t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(i=>new Gn().fromJSON(i))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let i=t.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new jt().fromArray(i)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new jt().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,i=null;if(e!==null){let s=e.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=e[r].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}};var Ti=new j,Zc=new j,Ya=new j,Za=new j,Vr=class{constructor(t=new j,e=new j(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Ti)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Ti.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Ti.copy(this.origin).addScaledVector(this.direction,e),Ti.distanceToSquared(t))}distanceSqToSegment(t,e,i,s){Zc.copy(t).add(e).multiplyScalar(.5),Ya.copy(e).sub(t).normalize(),Za.copy(this.origin).sub(Zc);let r=t.distanceTo(e)*.5,a=-this.direction.dot(Ya),o=Za.dot(this.direction),l=-Za.dot(Ya),c=Za.lengthSq(),u=Math.abs(1-a*a),h,f,d,p;if(u>0)if(h=a*l-o,f=a*o-l,p=r*u,h>=0)if(f>=-p)if(f<=p){let v=1/u;h*=v,f*=v,d=h*(h+a*f+2*o)+f*(a*h+f+2*l)+c}else f=r,h=Math.max(0,-(a*f+o)),d=-h*h+f*(f+2*l)+c;else f=-r,h=Math.max(0,-(a*f+o)),d=-h*h+f*(f+2*l)+c;else f<=-p?(h=Math.max(0,-(-a*r+o)),f=h>0?-r:Math.min(Math.max(-r,-l),r),d=-h*h+f*(f+2*l)+c):f<=p?(h=0,f=Math.min(Math.max(-r,-l),r),d=f*(f+2*l)+c):(h=Math.max(0,-(a*r+o)),f=h>0?r:Math.min(Math.max(-r,-l),r),d=-h*h+f*(f+2*l)+c);else f=a>0?-r:r,h=Math.max(0,-(a*f+o)),d=-h*h+f*(f+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,h),s&&s.copy(Zc).addScaledVector(Ya,f),d}intersectSphere(t,e){if(t.radius<0)return null;Ti.subVectors(t.center,this.origin);let i=Ti.dot(this.direction),s=Ti.dot(Ti)-i*i,r=t.radius*t.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=i-a,l=i+a;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){let i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,s,r,a,o,l,c=1/this.direction.x,u=1/this.direction.y,h=1/this.direction.z,f=this.origin;return c>=0?(i=(t.min.x-f.x)*c,s=(t.max.x-f.x)*c):(i=(t.max.x-f.x)*c,s=(t.min.x-f.x)*c),u>=0?(r=(t.min.y-f.y)*u,a=(t.max.y-f.y)*u):(r=(t.max.y-f.y)*u,a=(t.min.y-f.y)*u),i>a||r>s||((r>i||isNaN(i))&&(i=r),(a<s||isNaN(s))&&(s=a),h>=0?(o=(t.min.z-f.z)*h,l=(t.max.z-f.z)*h):(o=(t.max.z-f.z)*h,l=(t.min.z-f.z)*h),i>l||o>s)||((o>i||i!==i)&&(i=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(i>=0?i:s,e)}intersectsBox(t){return this.intersectBox(t,Ti)!==null}intersectTriangle(t,e,i,s,r){let a=this.origin,o=this.direction,l=o.x,c=o.y,u=o.z,h=t.x-a.x,f=t.y-a.y,d=t.z-a.z,p=e.x-a.x,v=e.y-a.y,m=e.z-a.z,g=i.x-a.x,_=i.y-a.y,T=i.z-a.z,b=Math.abs(l),R=Math.abs(c),w=Math.abs(u),x,E,D,C,F,U,L,z,O,W,X,q;if(b>=R&&b>=w?(D=l,U=h,O=p,q=g,l>=0?(x=c,E=u,C=f,F=d,L=v,z=m,W=_,X=T):(x=u,E=c,C=d,F=f,L=m,z=v,W=T,X=_)):R>=w?(D=c,U=f,O=v,q=_,c>=0?(x=u,E=l,C=d,F=h,L=m,z=p,W=T,X=g):(x=l,E=u,C=h,F=d,L=p,z=m,W=g,X=T)):(D=u,U=d,O=m,q=T,u>=0?(x=l,E=c,C=h,F=f,L=p,z=v,W=g,X=_):(x=c,E=l,C=f,F=h,L=v,z=p,W=_,X=g)),D===0)return null;let H=x/D,$=E/D,at=1/D,dt=C-H*U,wt=F-$*U,tt=L-H*O,B=z-$*O,Q=W-H*q,ot=X-$*q,rt=Q*B-ot*tt,Tt=dt*ot-wt*Q,Jt=tt*wt-B*dt;if(s){if(rt<0||Tt<0||Jt<0)return null}else if((rt<0||Tt<0||Jt<0)&&(rt>0||Tt>0||Jt>0))return null;let Pt=rt+Tt+Jt;if(Pt===0)return null;let re=at*(rt*U+Tt*O+Jt*q);return(Pt>0?re<0:re>0)?null:this.at(re/Pt,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},_e=class extends Ci{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Lt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Vn,this.combine=Zo,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},bf=new ue,hs=new Vr,Ja=new Ri,Sf=new j,$a=new j,Ka=new j,Qa=new j,wf=new j,Af=new j,Tf=new j,to=new jt,eo=new jt,no=new jt,Jc=new xe,io=new xe,Ef=new j,so=new j,Ut=class extends he{constructor(t=new Me,e=new _e){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this.count=t.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){return this.getVertexAttribute("position",t,e)}getVertexAttribute(t,e,i){let s=this.geometry,r=s.attributes[t],a=s.morphAttributes[t],o=s.morphTargetsRelative;i.fromBufferAttribute(r,e);let l=this.morphTargetInfluences;if(a&&l){io.setScalar(0);for(let c=0,u=a.length;c<u;c++){let h=l[c];h!==0&&(Jc.fromBufferAttribute(a[c],e),o?io.addScaledVector(Jc,h):io.addScaledVector(Jc.sub(i),h))}i.add(io)}return i}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Ja.copy(i.boundingSphere),Ja.applyMatrix4(r),hs.copy(t.ray).recast(t.near),!(Ja.containsPoint(hs.origin)===!1&&(hs.intersectSphere(Ja,Sf)===null||hs.origin.distanceToSquared(Sf)>(t.far-t.near)**2))&&(bf.copy(r).invert(),hs.copy(t.ray).applyMatrix4(bf),!(i.boundingBox!==null&&hs.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,hs)))}_computeIntersections(t,e,i){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,u=r.attributes.uv1,h=r.attributes.normal,f=r.groups,d=r.drawRange;if(o!==null)if(Array.isArray(a))for(let p=0,v=f.length;p<v;p++){let m=f[p],g=a[m.materialIndex],_=Math.max(m.start,d.start),T=Math.min(o.count,Math.min(m.start+m.count,d.start+d.count));for(let b=_,R=T;b<R;b+=3){let w=o.getX(b),x=o.getX(b+1),E=o.getX(b+2);s=ro(this,g,t,i,c,u,h,w,x,E),s&&(s.faceIndex=Math.floor(b/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let p=Math.max(0,d.start),v=Math.min(o.count,d.start+d.count);for(let m=p,g=v;m<g;m+=3){let _=o.getX(m),T=o.getX(m+1),b=o.getX(m+2);s=ro(this,a,t,i,c,u,h,_,T,b),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let p=0,v=f.length;p<v;p++){let m=f[p],g=a[m.materialIndex],_=Math.max(m.start,d.start),T=Math.min(l.count,Math.min(m.start+m.count,d.start+d.count));for(let b=_,R=T;b<R;b+=3){let w=b,x=b+1,E=b+2;s=ro(this,g,t,i,c,u,h,w,x,E),s&&(s.faceIndex=Math.floor(b/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let p=Math.max(0,d.start),v=Math.min(l.count,d.start+d.count);for(let m=p,g=v;m<g;m+=3){let _=m,T=m+1,b=m+2;s=ro(this,a,t,i,c,u,h,_,T,b),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}}};function Cg(n,t,e,i,s,r,a,o){let l;if(t.side===Fe?l=i.intersectTriangle(a,r,s,!0,o):l=i.intersectTriangle(s,r,a,t.side===Ji,o),l===null)return null;so.copy(o),so.applyMatrix4(n.matrixWorld);let c=e.ray.origin.distanceTo(so);return c<e.near||c>e.far?null:{distance:c,point:so.clone(),object:n}}function ro(n,t,e,i,s,r,a,o,l,c){n.getVertexAttribute("position",o,$a),n.getVertexAttribute("position",l,Ka),n.getVertexAttribute("position",c,Qa);let u=Cg(n,t,e,i,$a,Ka,Qa,Ef);if(u){let h=new j;Or.getBarycoord(Ef,$a,Ka,Qa,h),s&&(n.getVertexAttribute("uv",o,to),n.getVertexAttribute("uv",l,eo),n.getVertexAttribute("uv",c,no),u.uv=new jt().addScaledVector(to,h.x).addScaledVector(eo,h.y).addScaledVector(no,h.z)),r&&(n.getVertexAttribute("uv1",o,to),n.getVertexAttribute("uv1",l,eo),n.getVertexAttribute("uv1",c,no),u.uv1=new jt().addScaledVector(to,h.x).addScaledVector(eo,h.y).addScaledVector(no,h.z)),a&&(n.getVertexAttribute("normal",o,wf),n.getVertexAttribute("normal",l,Af),n.getVertexAttribute("normal",c,Tf),u.normal=new j().addScaledVector(wf,h.x).addScaledVector(Af,h.y).addScaledVector(Tf,h.z),u.normal.dot(i.direction)>0&&u.normal.multiplyScalar(-1));let f={a:o,b:l,c,normal:new j,materialIndex:0};Or.getNormal($a,Ka,Qa,f.normal),u.face=f,u.barycoord=h}return u}var Hr=class extends rn{constructor(t=null,e=1,i=1,s,r,a,o,l,c=Te,u=Te,h,f){super(null,a,o,l,c,u,s,r,h,f),this.isDataTexture=!0,this.image={data:t,width:e,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Wr=class extends cn{constructor(t,e,i,s=1){super(t,e,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},Ys=new ue,Rf=new ue,ao=[],Cf=new ci,Ig=new ue,Cr=new Ut,Ir=new Ri,qe=class extends Ut{constructor(t,e,i){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Wr(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<i;s++)this.setMatrixAt(s,Ig)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new ci),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,Ys),Cf.copy(t.boundingBox).applyMatrix4(Ys),this.boundingBox.union(Cf)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Ri),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,Ys),Ir.copy(t.boundingSphere).applyMatrix4(Ys),this.boundingSphere.union(Ir)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let i=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=i.length+1,a=t*r+1;for(let o=0;o<i.length;o++)i[o]=s[a+o]}raycast(t,e){let i=this.matrixWorld,s=this.count;if(Cr.geometry=this.geometry,Cr.material=this.material,Cr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Ir.copy(this.boundingSphere),Ir.applyMatrix4(i),t.ray.intersectsSphere(Ir)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Ys),Rf.multiplyMatrices(i,Ys),Cr.matrixWorld=Rf,Cr.raycast(t,ao);for(let a=0,o=ao.length;a<o;a++){let l=ao[a];l.instanceId=r,l.object=this,e.push(l)}ao.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new Wr(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let i=e.morphTargetInfluences,s=i.length+1;this.morphTexture===null&&(this.morphTexture=new Hr(new Float32Array(s*this.count),s,this.count,tl,xn));let r=this.morphTexture.source.data.data,a=0;for(let c=0;c<i.length;c++)a+=i[c];let o=this.geometry.morphTargetsRelative?1:1-a,l=s*t;return r[l]=o,r.set(i,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},fs=new Ri,Pg=new jt(.5,.5),oo=new j,Wi=class{constructor(t=new Gn,e=new Gn,i=new Gn,s=new Gn,r=new Gn,a=new Gn){this.planes=[t,e,i,s,r,a]}set(t,e,i,s,r,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(i),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(t){let e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=wn,i=!1){let s=this.planes,r=t.elements,a=r[0],o=r[1],l=r[2],c=r[3],u=r[4],h=r[5],f=r[6],d=r[7],p=r[8],v=r[9],m=r[10],g=r[11],_=r[12],T=r[13],b=r[14],R=r[15];if(s[0].setComponents(c-a,d-u,g-p,R-_).normalize(),s[1].setComponents(c+a,d+u,g+p,R+_).normalize(),s[2].setComponents(c+o,d+h,g+v,R+T).normalize(),s[3].setComponents(c-o,d-h,g-v,R-T).normalize(),i)s[4].setComponents(l,f,m,b).normalize(),s[5].setComponents(c-l,d-f,g-m,R-b).normalize();else if(s[4].setComponents(c-l,d-f,g-m,R-b).normalize(),e===wn)s[5].setComponents(c+l,d+f,g+m,R+b).normalize();else if(e===tr)s[5].setComponents(l,f,m,b).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),fs.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),fs.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(fs)}intersectsSprite(t){fs.center.set(0,0,0);let e=Pg.distanceTo(t.center);return fs.radius=.7071067811865476+e,fs.applyMatrix4(t.matrixWorld),this.intersectsSphere(fs)}intersectsSphere(t){let e=this.planes,i=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let i=0;i<6;i++){let s=e[i];if(oo.x=s.normal.x>0?t.max.x:t.min.x,oo.y=s.normal.y>0?t.max.y:t.min.y,oo.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(oo)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},If=new ue,Po=class n{constructor(){this.coordinateSystem=wn,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,i=this._frustums;for(let s=0;s<e.length;s++){let r=e[s];If.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),i[s]===void 0&&(i[s]=new Wi),i[s].setFromProjectionMatrix(If,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,i=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new Wi),e[s].copy(i[s]);return this._count=t._count,this}clone(){return new n().copy(this)}};var Xi=class extends Ci{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Lt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},Pf=new ue,nu=new Vr,lo=new Ri,co=new j,ps=class extends he{constructor(t=new Me,e=new Xi){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let i=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,a=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),lo.copy(i.boundingSphere),lo.applyMatrix4(s),lo.radius+=r,t.ray.intersectsSphere(lo)===!1)return;Pf.copy(s).invert(),nu.copy(t.ray).applyMatrix4(Pf);let o=r/s.getMaxScaleOnAxis(),l=o*o,c=i.index,h=i.attributes.position;if(c!==null){let f=Math.max(0,a.start),d=Math.min(c.count,a.start+a.count);for(let p=f,v=d;p<v;p++){let m=c.getX(p);co.fromBufferAttribute(h,m),Lf(co,m,l,s,t,e,this)}}else{let f=Math.max(0,a.start),d=Math.min(h.count,a.start+a.count);for(let p=f,v=d;p<v;p++)co.fromBufferAttribute(h,p),Lf(co,p,l,s,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function Lf(n,t,e,i,s,r,a){let o=nu.distanceSqToPoint(n);if(o<e){let l=new j;nu.closestPointToPoint(n,l),l.applyMatrix4(i);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:a})}}var Xr=class extends rn{constructor(t=[],e=ki,i,s,r,a,o,l,c,u){super(t,e,i,s,r,a,o,l,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},Ii=class extends rn{constructor(t,e,i,s,r,a,o,l,c){super(t,e,i,s,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var Pi=class extends rn{constructor(t,e,i=jn,s,r,a,o=Te,l=Te,c,u=oi,h=1){if(u!==oi&&u!==fi)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let f={width:t,height:e,depth:h};super(f,s,r,a,o,l,u,i,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new nr(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},qr=class extends Pi{constructor(t,e=jn,i=ki,s,r,a=Te,o=Te,l,c=oi){let u={width:t,height:t,depth:1},h=[u,u,u,u,u,u];super(t,t,e,i,s,r,a,o,l,c),this.image=h,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},jr=class extends rn{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},Hn=class n extends Me{constructor(t=1,e=1,i=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],u=[],h=[],f=0,d=0;p("z","y","x",-1,-1,i,e,t,a,r,0),p("z","y","x",1,-1,i,e,-t,a,r,1),p("x","z","y",1,1,t,i,e,s,a,2),p("x","z","y",1,-1,t,i,-e,s,a,3),p("x","y","z",1,-1,t,e,i,s,r,4),p("x","y","z",-1,-1,t,e,-i,s,r,5),this.setIndex(l),this.setAttribute("position",new qt(c,3)),this.setAttribute("normal",new qt(u,3)),this.setAttribute("uv",new qt(h,2));function p(v,m,g,_,T,b,R,w,x,E,D){let C=b/x,F=R/E,U=b/2,L=R/2,z=w/2,O=x+1,W=E+1,X=0,q=0,H=new j;for(let $=0;$<W;$++){let at=$*F-L;for(let dt=0;dt<O;dt++){let wt=dt*C-U;H[v]=wt*_,H[m]=at*T,H[g]=z,c.push(H.x,H.y,H.z),H[v]=0,H[m]=0,H[g]=w>0?1:-1,u.push(H.x,H.y,H.z),h.push(dt/x),h.push(1-$/E),X+=1}}for(let $=0;$<E;$++)for(let at=0;at<x;at++){let dt=f+at+O*$,wt=f+at+O*($+1),tt=f+(at+1)+O*($+1),B=f+(at+1)+O*$;l.push(dt,wt,B),l.push(wt,tt,B),q+=6}o.addGroup(d,q,D),d+=q,f+=X}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};var Yr=class n extends Me{constructor(t=1,e=32,i=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:i,thetaLength:s},e=Math.max(3,e);let r=[],a=[],o=[],l=[],c=new j,u=new jt;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let h=0,f=3;h<=e;h++,f+=3){let d=i+h/e*s;c.x=t*Math.cos(d),c.y=t*Math.sin(d),a.push(c.x,c.y,c.z),o.push(0,0,1),u.x=(a[f]/t+1)/2,u.y=(a[f+1]/t+1)/2,l.push(u.x,u.y)}for(let h=1;h<=e;h++)r.push(h,h+1,0);this.setIndex(r),this.setAttribute("position",new qt(a,3)),this.setAttribute("normal",new qt(o,3)),this.setAttribute("uv",new qt(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.segments,t.thetaStart,t.thetaLength)}},qi=class n extends Me{constructor(t=1,e=1,i=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:i,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let u=[],h=[],f=[],d=[],p=0,v=[],m=i/2,g=0;_(),a===!1&&(t>0&&T(!0),e>0&&T(!1)),this.setIndex(u),this.setAttribute("position",new qt(h,3)),this.setAttribute("normal",new qt(f,3)),this.setAttribute("uv",new qt(d,2));function _(){let b=new j,R=new j,w=0,x=(e-t)/i;for(let E=0;E<=r;E++){let D=[],C=E/r,F=C*(e-t)+t;for(let U=0;U<=s;U++){let L=U/s,z=L*l+o,O=Math.sin(z),W=Math.cos(z);R.x=F*O,R.y=-C*i+m,R.z=F*W,h.push(R.x,R.y,R.z),b.set(O,x,W).normalize(),f.push(b.x,b.y,b.z),d.push(L,1-C),D.push(p++)}v.push(D)}for(let E=0;E<s;E++)for(let D=0;D<r;D++){let C=v[D][E],F=v[D+1][E],U=v[D+1][E+1],L=v[D][E+1];(t>0||D!==0)&&(u.push(C,F,L),w+=3),(e>0||D!==r-1)&&(u.push(F,U,L),w+=3)}c.addGroup(g,w,0),g+=w}function T(b){let R=p,w=new jt,x=new j,E=0,D=b===!0?t:e,C=b===!0?1:-1;for(let U=1;U<=s;U++)h.push(0,m*C,0),f.push(0,C,0),d.push(.5,.5),p++;let F=p;for(let U=0;U<=s;U++){let z=U/s*l+o,O=Math.cos(z),W=Math.sin(z);x.x=D*W,x.y=m*C,x.z=D*O,h.push(x.x,x.y,x.z),f.push(0,C,0),w.x=O*.5+.5,w.y=W*.5*C+.5,d.push(w.x,w.y),p++}for(let U=0;U<s;U++){let L=R+U,z=F+U;b===!0?u.push(z,z+1,L):u.push(z+1,z,L),E+=3}c.addGroup(g,E,b===!0?1:2),g+=E}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},ms=class n extends qi{constructor(t=1,e=1,i=32,s=1,r=!1,a=0,o=Math.PI*2){super(0,t,e,i,s,r,a,o),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:i,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(t){return new n(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Lo=class n extends Me{constructor(t=[],e=[],i=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:i,detail:s};let r=[],a=[];o(s),c(i),u(),this.setAttribute("position",new qt(r,3)),this.setAttribute("normal",new qt(r.slice(),3)),this.setAttribute("uv",new qt(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function o(_){let T=new j,b=new j,R=new j;for(let w=0;w<e.length;w+=3)d(e[w+0],T),d(e[w+1],b),d(e[w+2],R),l(T,b,R,_)}function l(_,T,b,R){let w=R+1,x=[];for(let E=0;E<=w;E++){x[E]=[];let D=_.clone().lerp(b,E/w),C=T.clone().lerp(b,E/w),F=w-E;for(let U=0;U<=F;U++)U===0&&E===w?x[E][U]=D:x[E][U]=D.clone().lerp(C,U/F)}for(let E=0;E<w;E++)for(let D=0;D<2*(w-E)-1;D++){let C=Math.floor(D/2);D%2===0?(f(x[E][C+1]),f(x[E+1][C]),f(x[E][C])):(f(x[E][C+1]),f(x[E+1][C+1]),f(x[E+1][C]))}}function c(_){let T=new j;for(let b=0;b<r.length;b+=3)T.x=r[b+0],T.y=r[b+1],T.z=r[b+2],T.normalize().multiplyScalar(_),r[b+0]=T.x,r[b+1]=T.y,r[b+2]=T.z}function u(){let _=new j;for(let T=0;T<r.length;T+=3){_.x=r[T+0],_.y=r[T+1],_.z=r[T+2];let b=m(_)/2/Math.PI+.5,R=g(_)/Math.PI+.5;a.push(b,1-R)}p(),h()}function h(){for(let _=0;_<a.length;_+=6){let T=a[_+0],b=a[_+2],R=a[_+4],w=Math.max(T,b,R),x=Math.min(T,b,R);w>.9&&x<.1&&(T<.2&&(a[_+0]+=1),b<.2&&(a[_+2]+=1),R<.2&&(a[_+4]+=1))}}function f(_){r.push(_.x,_.y,_.z)}function d(_,T){let b=_*3;T.x=t[b+0],T.y=t[b+1],T.z=t[b+2]}function p(){let _=new j,T=new j,b=new j,R=new j,w=new jt,x=new jt,E=new jt;for(let D=0,C=0;D<r.length;D+=9,C+=6){_.set(r[D+0],r[D+1],r[D+2]),T.set(r[D+3],r[D+4],r[D+5]),b.set(r[D+6],r[D+7],r[D+8]),w.set(a[C+0],a[C+1]),x.set(a[C+2],a[C+3]),E.set(a[C+4],a[C+5]),R.copy(_).add(T).add(b).divideScalar(3);let F=m(R);v(w,C+0,_,F),v(x,C+2,T,F),v(E,C+4,b,F)}}function v(_,T,b,R){R<0&&_.x===1&&(a[T]=_.x-1),b.x===0&&b.z===0&&(a[T]=R/2/Math.PI+.5)}function m(_){return Math.atan2(_.z,-_.x)}function g(_){return Math.atan2(-_.y,Math.sqrt(_.x*_.x+_.z*_.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.vertices,t.indices,t.radius,t.detail)}};var Wn=class n extends Lo{constructor(t=1,e=0){let i=(1+Math.sqrt(5))/2,s=[-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new n(t.radius,t.detail)}};var Xn=class n extends Me{constructor(t=1,e=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:s};let r=t/2,a=e/2,o=Math.floor(i),l=Math.floor(s),c=o+1,u=l+1,h=t/o,f=e/l,d=[],p=[],v=[],m=[];for(let g=0;g<u;g++){let _=g*f-a;for(let T=0;T<c;T++){let b=T*h-r;p.push(b,-_,0),v.push(0,0,1),m.push(T/o),m.push(1-g/l)}}for(let g=0;g<l;g++)for(let _=0;_<o;_++){let T=_+c*g,b=_+c*(g+1),R=_+1+c*(g+1),w=_+1+c*g;d.push(T,b,w),d.push(b,R,w)}this.setIndex(d),this.setAttribute("position",new qt(p,3)),this.setAttribute("normal",new qt(v,3)),this.setAttribute("uv",new qt(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.widthSegments,t.heightSegments)}};var Li=class n extends Me{constructor(t=1,e=32,i=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:i,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),i=Math.max(2,Math.floor(i));let l=Math.min(a+o,Math.PI),c=0,u=[],h=new j,f=new j,d=[],p=[],v=[],m=[];for(let g=0;g<=i;g++){let _=[],T=g/i,b=a+T*o,R=t*Math.cos(b),w=Math.sqrt(t*t-R*R),x=0;g===0&&a===0?x=.5/e:g===i&&l===Math.PI&&(x=-.5/e);for(let E=0;E<=e;E++){let D=E/e,C=s+D*r;h.x=-w*Math.cos(C),h.y=R,h.z=w*Math.sin(C),p.push(h.x,h.y,h.z),f.copy(h).normalize(),v.push(f.x,f.y,f.z),m.push(D+x,1-T),_.push(c++)}u.push(_)}for(let g=0;g<i;g++)for(let _=0;_<e;_++){let T=u[g][_+1],b=u[g][_],R=u[g+1][_],w=u[g+1][_+1];(g!==0||a>0)&&d.push(T,b,w),(g!==i-1||l<Math.PI)&&d.push(b,R,w)}this.setIndex(d),this.setAttribute("position",new qt(p,3)),this.setAttribute("normal",new qt(v,3)),this.setAttribute("uv",new qt(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var qn=class n extends Me{constructor(t=1,e=.4,i=12,s=48,r=Math.PI*2,a=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:i,tubularSegments:s,arc:r,thetaStart:a,thetaLength:o},i=Math.floor(i),s=Math.floor(s);let l=[],c=[],u=[],h=[],f=new j,d=new j,p=new j;for(let v=0;v<=i;v++){let m=a+v/i*o;for(let g=0;g<=s;g++){let _=g/s*r;d.x=(t+e*Math.cos(m))*Math.cos(_),d.y=(t+e*Math.cos(m))*Math.sin(_),d.z=e*Math.sin(m),c.push(d.x,d.y,d.z),f.x=t*Math.cos(_),f.y=t*Math.sin(_),p.subVectors(d,f).normalize(),u.push(p.x,p.y,p.z),h.push(g/s),h.push(v/i)}}for(let v=1;v<=i;v++)for(let m=1;m<=s;m++){let g=(s+1)*v+m-1,_=(s+1)*(v-1)+m-1,T=(s+1)*(v-1)+m,b=(s+1)*v+m;l.push(g,_,b),l.push(_,T,b)}this.setIndex(l),this.setAttribute("position",new qt(c,3)),this.setAttribute("normal",new qt(u,3)),this.setAttribute("uv",new qt(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}};function vs(n){let t={};for(let e in n){t[e]={};for(let i in n[e]){let s=n[e][i];if(kf(s))s.isRenderTargetTexture?(Ht("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=s.clone();else if(Array.isArray(s))if(kf(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();t[e][i]=r}else t[e][i]=s.slice();else t[e][i]=s}}return t}function tn(n){let t={};for(let e=0;e<n.length;e++){let i=vs(n[e]);for(let s in i)t[s]=i[s]}return t}function kf(n){return n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)}function Lg(n){let t=[];for(let e=0;e<n.length;e++)t.push(n[e].clone());return t}function ku(n){let t=n.getRenderTarget();return t===null?n.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:ie.workingColorSpace}var wd={clone:vs,merge:tn},kg=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Dg=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,ui=class extends Ci{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=kg,this.fragmentShader=Dg,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=vs(t.uniforms),this.uniformsGroups=Lg(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.linewidth=t.linewidth,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let i in t.uniforms){let s=t.uniforms[i];switch(this.uniforms[i]={},s.type){case"t":this.uniforms[i].value=e[s.value]||null;break;case"c":this.uniforms[i].value=new Lt().setHex(s.value);break;case"v2":this.uniforms[i].value=new jt().fromArray(s.value);break;case"v3":this.uniforms[i].value=new j().fromArray(s.value);break;case"v4":this.uniforms[i].value=new xe().fromArray(s.value);break;case"m3":this.uniforms[i].value=new Wt().fromArray(s.value);break;case"m4":this.uniforms[i].value=new ue().fromArray(s.value);break;default:this.uniforms[i].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let i in t.extensions)this.extensions[i]=t.extensions[i];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},ko=class extends ui{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}};var je=class extends Ci{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Lt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Lt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Dl,this.normalScale=new jt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Vn,this.combine=Zo,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.envMapIntensity=t.envMapIntensity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},Do=class extends Ci{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=ud,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},No=class extends Ci{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function Zs(n,t){return!n||n.constructor===t?n:typeof t.BYTES_PER_ELEMENT=="number"?new t(n):Array.prototype.slice.call(n)}function uo(n){return n!==void 0&&n.inTangents!==void 0&&n.outTangents!==void 0}var ji=class{constructor(t,e,i,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(i),this.sampleValues=e,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,i=this._cachedIndex,s=e[i],r=e[i-1];n:{t:{let a;e:{i:if(!(t<s)){for(let o=i+2;;){if(s===void 0){if(t<r)break i;return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===o)break;if(r=s,s=e[++i],t<s)break t}a=e.length;break e}if(!(t>=r)){let o=e[1];t<o&&(i=2,r=o);for(let l=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(s=r,r=e[--i-1],t>=r)break t}a=i,i=0;break e}break n}for(;i<a;){let o=i+a>>>1;t<e[o]?a=o:i=o+1}if(s=e[i],r=e[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=t*s;for(let a=0;a!==s;++a)e[a]=i[r+a];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Uo=class extends ji{constructor(t,e,i,s){super(t,e,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Qc,endingEnd:Qc}}intervalChanged_(t,e,i){let s=this.parameterPositions,r=t-2,a=t+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case tu:r=t,o=2*e-i;break;case eu:r=s.length-2,o=e+s[r]-s[r+1];break;default:r=t,o=i}if(l===void 0)switch(this.getSettings_().endingEnd){case tu:a=t,l=2*i-e;break;case eu:a=1,l=i+s[1]-s[0];break;default:a=t-1,l=e}let c=(i-e)*.5,u=this.valueSize;this._weightPrev=c/(e-o),this._weightNext=c/(l-i),this._offsetPrev=r*u,this._offsetNext=a*u}interpolate_(t,e,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,u=this._offsetPrev,h=this._offsetNext,f=this._weightPrev,d=this._weightNext,p=(i-e)/(s-e),v=p*p,m=v*p,g=-f*m+2*f*v-f*p,_=(1+f)*m+(-1.5-2*f)*v+(-.5+f)*p+1,T=(-1-d)*m+(1.5+d)*v+.5*p,b=d*m-d*v;for(let R=0;R!==o;++R)r[R]=g*a[u+R]+_*a[c+R]+T*a[l+R]+b*a[h+R];return r}},Fo=class extends ji{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,u=(i-e)/(s-e),h=1-u;for(let f=0;f!==o;++f)r[f]=a[c+f]*h+a[l+f]*u;return r}},zo=class extends ji{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t){return this.copySampleValue_(t-1)}},Oo=class extends ji{interpolate_(t,e,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,u=this.inTangents,h=this.outTangents;if(!u||!h){let p=(i-e)/(s-e),v=1-p;for(let m=0;m!==o;++m)r[m]=a[c+m]*v+a[l+m]*p;return r}let f=o*2,d=t-1;for(let p=0;p!==o;++p){let v=a[c+p],m=a[l+p],g=d*f+p*2,_=h[g],T=h[g+1],b=t*f+p*2,R=u[b],w=u[b+1],x=Ug(i,e,_,R,s);r[p]=Ad(x,v,T,w,m)}return r}};function Ad(n,t,e,i,s){let r=1-n;return r*r*r*t+3*r*r*n*e+3*r*n*n*i+n*n*n*s}function Ng(n,t,e,i,s){let r=1-n;return 3*r*r*(e-t)+6*r*n*(i-e)+3*n*n*(s-i)}function Ug(n,t,e,i,s){let r=(n-t)/(s-t);for(let a=0;a<8;a++){let o=Ad(r,t,e,i,s)-n;if(Math.abs(o)<1e-10)break;let l=Ng(r,t,e,i,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-o/l))}return r}var gn=class{constructor(t,e,i,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Zs(e,this.TimeBufferType),this.values=Zs(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,i;if(e.toJSON!==this.toJSON)i=e.toJSON(t);else{i={name:t.name,times:Zs(t.times,Array),values:Zs(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(i.interpolation=s),uo(t.settings)&&(i.settings={inTangents:Zs(t.settings.inTangents,Array),outTangents:Zs(t.settings.outTangents,Array)})}return i.type=t.ValueTypeName,i}InterpolantFactoryMethodDiscrete(t){return new zo(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Fo(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Uo(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new Oo(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case Pr:e=this.InterpolantFactoryMethodDiscrete;break;case To:e=this.InterpolantFactoryMethodLinear;break;case mo:e=this.InterpolantFactoryMethodSmooth;break;case Kc:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return Ht("KeyframeTrack:",i),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Pr;case this.InterpolantFactoryMethodLinear:return To;case this.InterpolantFactoryMethodSmooth:return mo;case this.InterpolantFactoryMethodBezier:return Kc}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]+=t;uo(this.settings)&&(Df(this.settings.inTangents,t),Df(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]*=t;uo(this.settings)&&(Nf(this.settings.inTangents,t),Nf(this.settings.outTangents,t))}return this}trim(t,e){let i=this.times,s=i.length,r=0,a=s-1;for(;r!==s&&i[r]<t;)++r;for(;a!==-1&&i[a]>e;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=i.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(Gt("KeyframeTrack: Invalid value size in track.",this),t=!1);let i=this.times,s=this.values,r=i.length;r===0&&(Gt("KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==r;o++){let l=i[o];if(typeof l=="number"&&isNaN(l)){Gt("KeyframeTrack: Time is not a valid number.",this,o,l),t=!1;break}if(a!==null&&a>l){Gt("KeyframeTrack: Out of order keys.",this,o,l,a),t=!1;break}a=l}if(s!==void 0&&lg(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){Gt("KeyframeTrack: Value is not a valid number.",this,o,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===mo,r=t.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=t[o],u=t[o+1];if(c!==u&&(o!==1||c!==t[0]))if(s)l=!0;else{let h=o*i,f=h-i,d=h+i;for(let p=0;p!==i;++p){let v=e[h+p];if(v!==e[f+p]||v!==e[d+p]){l=!0;break}}}if(l){if(o!==a){t[a]=t[o];let h=o*i,f=a*i;for(let d=0;d!==i;++d)e[f+d]=e[h+d]}++a}}if(r>0){t[a]=t[r];for(let o=r*i,l=a*i,c=0;c!==i;++c)e[l+c]=e[o+c];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*i)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),i=this.constructor,s=new i(this.name,t,e);return s.createInterpolant=this.createInterpolant,uo(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function Df(n,t){for(let e=0,i=n.length;e!==i;e+=2)n[e]+=t}function Nf(n,t){for(let e=0,i=n.length;e!==i;e+=2)n[e]*=t}gn.prototype.ValueTypeName="";gn.prototype.TimeBufferType=Float32Array;gn.prototype.ValueBufferType=Float32Array;gn.prototype.DefaultInterpolation=To;var Yi=class extends gn{constructor(t,e,i){super(t,e,i)}};Yi.prototype.ValueTypeName="bool";Yi.prototype.ValueBufferType=Array;Yi.prototype.DefaultInterpolation=Pr;Yi.prototype.InterpolantFactoryMethodLinear=void 0;Yi.prototype.InterpolantFactoryMethodSmooth=void 0;var Bo=class extends gn{constructor(t,e,i,s){super(t,e,i,s)}};Bo.prototype.ValueTypeName="color";var Go=class extends gn{constructor(t,e,i,s){super(t,e,i,s)}};Go.prototype.ValueTypeName="number";var Vo=class extends ji{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(i-e)/(s-e),c=t*o;for(let u=c+o;c!==u;c+=4)An.slerpFlat(r,0,a,c-o,a,c,l);return r}},Zr=class extends gn{constructor(t,e,i,s){super(t,e,i,s)}InterpolantFactoryMethodLinear(t){return new Vo(this.times,this.values,this.getValueSize(),t)}};Zr.prototype.ValueTypeName="quaternion";Zr.prototype.InterpolantFactoryMethodSmooth=void 0;var Zi=class extends gn{constructor(t,e,i){super(t,e,i)}};Zi.prototype.ValueTypeName="string";Zi.prototype.ValueBufferType=Array;Zi.prototype.DefaultInterpolation=Pr;Zi.prototype.InterpolantFactoryMethodLinear=void 0;Zi.prototype.InterpolantFactoryMethodSmooth=void 0;var Ho=class extends gn{constructor(t,e,i,s){super(t,e,i,s)}};Ho.prototype.ValueTypeName="vector";var Wo=class{constructor(t,e,i){let s=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=i,this._abortController=null,this.itemStart=function(u){o++,r===!1&&s.onStart!==void 0&&s.onStart(u,a,o),r=!0},this.itemEnd=function(u){a++,s.onProgress!==void 0&&s.onProgress(u,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(u){s.onError!==void 0&&s.onError(u)},this.resolveURL=function(u){return u=u.normalize("NFC"),l?l(u):u},this.setURLModifier=function(u){return l=u,this},this.addHandler=function(u,h){return c.push(u,h),this},this.removeHandler=function(u){let h=c.indexOf(u);return h!==-1&&c.splice(h,2),this},this.getHandler=function(u){for(let h=0,f=c.length;h<f;h+=2){let d=c[h],p=c[h+1];if(d.global&&(d.lastIndex=0),d.test(u))return p}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Td=new Wo,Xo=class{constructor(t){this.manager=t!==void 0?t:Td,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let i=this;return new Promise(function(s,r){i.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};Xo.DEFAULT_MATERIAL_NAME="__DEFAULT";var Jr=class extends he{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Lt(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}},$r=class extends Jr{constructor(t,e,i){super(t,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(he.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Lt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){let e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}},$c=new ue,Uf=new j,Ff=new j,qo=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new jt(512,512),this.mapType=hn,this.map=null,this.mapPass=null,this.matrix=new ue,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Wi,this._frameExtents=new jt(1,1),this._viewportCount=1,this._viewports=[new xe(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;Uf.setFromMatrixPosition(t.matrixWorld),e.position.copy(Uf),Ff.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Ff),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,i,s){$c.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),i.setFromProjectionMatrix($c,t.coordinateSystem,t.reversedDepth);let r=this._frameExtents,a=s?s.z/r.x:1,o=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;t.coordinateSystem===tr||t.reversedDepth?e.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):e.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),e.multiply($c)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this.filterNode=t.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.autoUpdate=this.autoUpdate,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},ho=new j,fo=new An,si=new j,Kr=class extends he{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ue,this.projectionMatrix=new ue,this.projectionMatrixInverse=new ue,this.coordinateSystem=wn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(ho,fo,si),si.x===1&&si.y===1&&si.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(ho,fo,si.set(1,1,1)).invert()}updateWorldMatrix(t,e,i=!1){let s=super.updateWorldMatrix(t,e,i);return this.matrixWorld.decompose(ho,fo,si),si.x===1&&si.y===1&&si.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(ho,fo,si.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},Hi=new j,zf=new jt,Of=new jt,nn=class extends Kr{constructor(t=50,e=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Eo*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Rc*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Eo*2*Math.atan(Math.tan(Rc*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,i){Hi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Hi.x,Hi.y).multiplyScalar(-t/Hi.z),Hi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Hi.x,Hi.y).multiplyScalar(-t/Hi.z)}getViewSize(t,e){return this.getViewBounds(t,zf,Of),e.subVectors(Of,zf)}setViewOffset(t,e,i,s,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Rc*.5*this.fov)/this.zoom,i=2*e,s=this.aspect*i,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,e-=a.offsetY*i/c,s*=a.width/l,i*=a.height/c}let o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-i,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var Qr=class extends Kr{constructor(t=-1,e=1,i=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-t,a=i+t,o=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=u*this.view.offsetY,l=o-u*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},iu=class extends qo{constructor(){super(new Qr(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},ta=class extends Jr{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(he.DEFAULT_UP),this.updateMatrix(),this.target=new he,this.shadow=new iu}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}};var Js=-90,$s=1,sr=class extends he{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new nn(Js,$s,t,e);s.layers=this.layers,this.add(s);let r=new nn(Js,$s,t,e);r.layers=this.layers,this.add(r);let a=new nn(Js,$s,t,e);a.layers=this.layers,this.add(a);let o=new nn(Js,$s,t,e);o.layers=this.layers,this.add(o);let l=new nn(Js,$s,t,e);l.layers=this.layers,this.add(l);let c=new nn(Js,$s,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[i,s,r,a,o,l]=e;for(let c of e)this.remove(c);if(t===wn)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===tr)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,u]=this.children,h=t.getRenderTarget(),f=t.getActiveCubeFace(),d=t.getActiveMipmapLevel(),p=t.xr.enabled;t.xr.enabled=!1;let v=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let m=!1;t.isWebGLRenderer===!0?m=t.state.buffers.depth.getReversed():m=t.reversedDepthBuffer,t.setRenderTarget(i,0,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(i,1,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(i,2,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(i,3,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(i,4,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),i.texture.mipmapsAutoUpdate=v,t.setRenderTarget(i,5,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,u),t.setRenderTarget(h,f,d),t.xr.enabled=p,i.texture.needsPMREMUpdate=!0}},jo=class extends nn{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}};var Du="\\[\\]\\.:\\/",Fg=new RegExp("["+Du+"]","g"),Nu="[^"+Du+"]",zg="[^"+Du.replace("\\.","")+"]",Og=/((?:WC+[\/:])*)/.source.replace("WC",Nu),Bg=/(WCOD+)?/.source.replace("WCOD",zg),Gg=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Nu),Vg=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Nu),Hg=new RegExp("^"+Og+Bg+Gg+Vg+"$"),Wg=["material","materials","bones","map"],po=["__proto__","constructor","prototype"],su=class{constructor(t,e,i){let s=i||ve.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(t,e)}setValue(t,e){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].unbind()}},ve=class n{constructor(t,e,i){this.path=e,this.parsedPath=i||n.parseTrackName(e),this.node=n.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,i){return t&&t.isAnimationObjectGroup?new n.Composite(t,e,i):new n(t,e,i)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(Fg,"")}static parseTrackName(t){let e=Hg.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let i={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);Wg.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return i}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let i=t.skeleton.getBoneByName(e);if(i!==void 0)return i}if(t.children){let i=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===e||o.uuid===e)return o;let l=i(o.children);if(l)return l}return null},s=i(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)t[e++]=i[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,i=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=n.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){Ht("PropertyBinding: No target node found for track: "+this.path+".");return}if(po.includes(i)||po.includes(e.objectIndex)||po.includes(s)||po.includes(r)){Gt("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(i){let c=e.objectIndex;switch(i){case"materials":if(!t.material){Gt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){Gt("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){Gt("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let u=0;u<t.length;u++)if(t[u].name===c){c=u;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){Gt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){Gt("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[i]===void 0){Gt("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[i]}if(c!==void 0){if(t[c]===void 0){Gt("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let a=t[s];if(a===void 0){let c=e.nodeName;Gt("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?o=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){Gt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){Gt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}if(a[r]===void 0){Gt("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",t);return}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};ve.Composite=su;ve.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};ve.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};ve.prototype.GetterByBindingType=[ve.prototype._getValue_direct,ve.prototype._getValue_array,ve.prototype._getValue_arrayElement,ve.prototype._getValue_toArray];ve.prototype.SetterByBindingTypeAndVersioning=[[ve.prototype._setValue_direct,ve.prototype._setValue_direct_setNeedsUpdate,ve.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[ve.prototype._setValue_array,ve.prototype._setValue_array_setNeedsUpdate,ve.prototype._setValue_array_setMatrixWorldNeedsUpdate],[ve.prototype._setValue_arrayElement,ve.prototype._setValue_arrayElement_setNeedsUpdate,ve.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[ve.prototype._setValue_fromArray,ve.prototype._setValue_fromArray_setNeedsUpdate,ve.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var yb=new Float32Array(1);var Gu=class Gu{constructor(t,e,i,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,i,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let i=0;i<4;i++)this.elements[i]=t[i+e];return this}set(t,e,i,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=i,r[3]=s,this}};Gu.prototype.isMatrix2=!0;var ru=Gu;function Uu(n,t,e,i){let s=Xg(i);switch(e){case Au:return n*t;case tl:return n*t/s.components*s.byteLength;case el:return n*t/s.components*s.byteLength;case Ki:return n*t*2/s.components*s.byteLength;case nl:return n*t*2/s.components*s.byteLength;case Tu:return n*t*3/s.components*s.byteLength;case Zn:return n*t*4/s.components*s.byteLength;case il:return n*t*4/s.components*s.byteLength;case sa:case ra:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case aa:case oa:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case rl:case ol:return Math.max(n,16)*Math.max(t,8)/4;case sl:case al:return Math.max(n,8)*Math.max(t,8)/2;case ll:case cl:case hl:case fl:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case ul:case la:case dl:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case pl:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case ml:return Math.floor((n+4)/5)*Math.floor((t+3)/4)*16;case gl:return Math.floor((n+4)/5)*Math.floor((t+4)/5)*16;case xl:return Math.floor((n+5)/6)*Math.floor((t+4)/5)*16;case _l:return Math.floor((n+5)/6)*Math.floor((t+5)/6)*16;case yl:return Math.floor((n+7)/8)*Math.floor((t+4)/5)*16;case vl:return Math.floor((n+7)/8)*Math.floor((t+5)/6)*16;case Ml:return Math.floor((n+7)/8)*Math.floor((t+7)/8)*16;case bl:return Math.floor((n+9)/10)*Math.floor((t+4)/5)*16;case Sl:return Math.floor((n+9)/10)*Math.floor((t+5)/6)*16;case wl:return Math.floor((n+9)/10)*Math.floor((t+7)/8)*16;case Al:return Math.floor((n+9)/10)*Math.floor((t+9)/10)*16;case Tl:return Math.floor((n+11)/12)*Math.floor((t+9)/10)*16;case El:return Math.floor((n+11)/12)*Math.floor((t+11)/12)*16;case Rl:case Cl:case Il:return Math.ceil(n/4)*Math.ceil(t/4)*16;case Pl:case Ll:return Math.ceil(n/4)*Math.ceil(t/4)*8;case ca:case kl:return Math.ceil(n/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Xg(n){switch(n){case hn:case Mu:return{byteLength:1,components:1};case or:case bu:case Yn:return{byteLength:2,components:1};case Ko:case Qo:return{byteLength:2,components:4};case jn:case $o:case xn:return{byteLength:4,components:1};case Su:case wu:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window!="undefined"&&(window.__THREE__?Ht("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function Yd(){let n=null,t=!1,e=null,i=null;function s(r,a){i=n.requestAnimationFrame(s),e(r,a)}return{start:function(){t!==!0&&e!==null&&n!==null&&(i=n.requestAnimationFrame(s),t=!0)},stop:function(){n!==null&&n.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){n=r}}}function jg(n){let t=new WeakMap;function e(l,c){let u=l.array,h=l.usage,f=u.byteLength,d=n.createBuffer();n.bindBuffer(c,d),n.bufferData(c,u,h),l.onUploadCallback();let p;if(u instanceof Float32Array)p=n.FLOAT;else if(typeof Float16Array!="undefined"&&u instanceof Float16Array)p=n.HALF_FLOAT;else if(u instanceof Uint16Array)p=n.UNSIGNED_SHORT;else if(u instanceof Int16Array)p=n.SHORT;else if(u instanceof Uint32Array)p=n.UNSIGNED_INT;else if(u instanceof Int32Array)p=n.INT;else if(u instanceof Int8Array)p=n.BYTE;else if(u instanceof Uint8Array)p=n.UNSIGNED_BYTE;else if(u instanceof Uint8ClampedArray)p=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+u);return{buffer:d,type:p,bytesPerElement:u.BYTES_PER_ELEMENT,version:l.version,size:f}}function i(l,c,u){let h=c.array,f=c.updateRanges;if(n.bindBuffer(u,l),f.length===0)n.bufferSubData(u,0,h);else{f.sort(s);let d=0;for(let p=1;p<f.length;p++){let v=f[d],m=f[p];m.start<=v.start+v.count+1?v.count=Math.max(v.count,m.start+m.count-v.start):(++d,f[d]=m)}f.length=d+1;for(let p=0,v=f.length;p<v;p++){let m=f[p];n.bufferSubData(u,m.start*h.BYTES_PER_ELEMENT,h,m.start,m.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(l,c){return l.start-c.start}function r(l){return l.isInterleavedBufferAttribute&&(l=l.data),t.get(l)}function a(l){l.isInterleavedBufferAttribute&&(l=l.data);let c=t.get(l);c&&(n.deleteBuffer(c.buffer),t.delete(l))}function o(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let h=t.get(l);(!h||h.version<l.version)&&t.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let u=t.get(l);if(u===void 0)t.set(l,e(l,c));else if(u.version<l.version){if(u.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(u.buffer,l,c),u.version=l.version}}return{get:r,remove:a,update:o}}var Yg=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Zg=`#ifdef USE_ALPHAHASH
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
#endif`,Jg=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,$g=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Kg=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Qg=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,t0=`#ifdef USE_AOMAP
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
#endif`,e0=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,n0=`#ifdef USE_BATCHING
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
#endif`,i0=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,s0=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,r0=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,a0=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,o0=`#ifdef USE_IRIDESCENCE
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
#endif`,l0=`#ifdef USE_BUMPMAP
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
#endif`,c0=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,u0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,h0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,f0=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,d0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,p0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,m0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,g0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,x0=`#define PI 3.141592653589793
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
} // validated`,_0=`vec3 transformedNormal = objectNormal;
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
#endif`,y0=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,v0=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,M0=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,b0=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,S0="gl_FragColor = linearToOutputTexel( gl_FragColor );",w0=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,A0=`#ifdef USE_ENVMAP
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
#endif`,T0=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,E0=`#ifdef USE_ENVMAP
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
#endif`,R0=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,C0=`#ifdef USE_ENVMAP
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
#endif`,I0=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,P0=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,L0=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,k0=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,D0=`#ifdef USE_GRADIENTMAP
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
}`,N0=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,U0=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,F0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,z0=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,O0=`#ifdef USE_ANISOTROPY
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
#endif`,B0=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,G0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,V0=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,H0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,W0=`PhysicalMaterial material;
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
#endif`,X0=`uniform sampler2D dfgLUT;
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
}`,q0=`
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
#endif`,j0=`#if defined( RE_IndirectDiffuse )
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
#endif`,Y0=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Z0=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,J0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,$0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,K0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Q0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,tx=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,ex=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,nx=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,ix=`#if defined( USE_POINTS_UV )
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
#endif`,sx=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,rx=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,ax=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,ox=`#if defined( USE_MORPHCOLORS )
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
#endif`,lx=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,cx=`#ifdef USE_MORPHTARGETS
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
#endif`,ux=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,hx=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,fx=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,dx=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,px=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,mx=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,gx=`#ifdef USE_NORMALMAP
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
#endif`,xx=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,_x=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,yx=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,vx=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Mx=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,bx=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Sx=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,wx=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Ax=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Tx=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Ex=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Rx=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Cx=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Ix=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Px=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Lx=`float getShadowMask() {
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
}`,kx=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Dx=`#ifdef USE_SKINNING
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
#endif`,Nx=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Ux=`#ifdef USE_SKINNING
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
#endif`,Fx=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,zx=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Ox=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Bx=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Gx=`#ifdef USE_TRANSMISSION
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
#endif`,Vx=`#ifdef USE_TRANSMISSION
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
#endif`,Hx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Wx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Xx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,qx=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,jx=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Yx=`uniform sampler2D t2D;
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
}`,Zx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Jx=`uniform float backgroundBlurriness;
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
}`,$x=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Kx=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Qx=`#include <common>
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
}`,t_=`#if DEPTH_PACKING == 3200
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
}`,e_=`#define DISTANCE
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
}`,n_=`#define DISTANCE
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
}`,i_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,s_=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,r_=`uniform float scale;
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
}`,a_=`uniform vec3 diffuse;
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
}`,o_=`#include <common>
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
}`,l_=`uniform vec3 diffuse;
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
}`,c_=`#define LAMBERT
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
}`,u_=`#define LAMBERT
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
}`,h_=`#define MATCAP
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
}`,f_=`#define MATCAP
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
}`,d_=`#define NORMAL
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
}`,p_=`#define NORMAL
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
}`,m_=`#define PHONG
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
}`,g_=`#define PHONG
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
}`,x_=`#define STANDARD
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
}`,__=`#define STANDARD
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
}`,y_=`#define TOON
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
}`,v_=`#define TOON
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
}`,M_=`uniform float size;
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
}`,b_=`uniform vec3 diffuse;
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
}`,S_=`#include <common>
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
}`,w_=`uniform vec3 color;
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
}`,A_=`uniform float rotation;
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
}`,T_=`uniform vec3 diffuse;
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
}`,Kt={alphahash_fragment:Yg,alphahash_pars_fragment:Zg,alphamap_fragment:Jg,alphamap_pars_fragment:$g,alphatest_fragment:Kg,alphatest_pars_fragment:Qg,aomap_fragment:t0,aomap_pars_fragment:e0,batching_pars_vertex:n0,batching_vertex:i0,begin_vertex:s0,beginnormal_vertex:r0,bsdfs:a0,iridescence_fragment:o0,bumpmap_pars_fragment:l0,clipping_planes_fragment:c0,clipping_planes_pars_fragment:u0,clipping_planes_pars_vertex:h0,clipping_planes_vertex:f0,color_fragment:d0,color_pars_fragment:p0,color_pars_vertex:m0,color_vertex:g0,common:x0,defaultnormal_vertex:_0,displacementmap_pars_vertex:y0,displacementmap_vertex:v0,emissivemap_fragment:M0,emissivemap_pars_fragment:b0,colorspace_fragment:S0,colorspace_pars_fragment:w0,envmap_fragment:A0,envmap_common_pars_fragment:T0,envmap_pars_fragment:E0,envmap_pars_vertex:R0,envmap_physical_pars_fragment:O0,envmap_vertex:C0,fog_vertex:I0,fog_pars_vertex:P0,fog_fragment:L0,fog_pars_fragment:k0,gradientmap_pars_fragment:D0,lightmap_pars_fragment:N0,lights_lambert_fragment:U0,lights_lambert_pars_fragment:F0,lights_pars_begin:z0,lights_toon_fragment:B0,lights_toon_pars_fragment:G0,lights_phong_fragment:V0,lights_phong_pars_fragment:H0,lights_physical_fragment:W0,lights_physical_pars_fragment:X0,lights_fragment_begin:q0,lights_fragment_maps:j0,lights_fragment_end:Y0,lightprobes_pars_fragment:Z0,logdepthbuf_fragment:J0,logdepthbuf_pars_fragment:$0,logdepthbuf_pars_vertex:K0,logdepthbuf_vertex:Q0,map_fragment:tx,map_pars_fragment:ex,map_particle_fragment:nx,map_particle_pars_fragment:ix,metalnessmap_fragment:sx,metalnessmap_pars_fragment:rx,morphinstance_vertex:ax,morphcolor_vertex:ox,morphnormal_vertex:lx,morphtarget_pars_vertex:cx,morphtarget_vertex:ux,normal_fragment_begin:hx,normal_fragment_maps:fx,normal_pars_fragment:dx,normal_pars_vertex:px,normal_vertex:mx,normalmap_pars_fragment:gx,clearcoat_normal_fragment_begin:xx,clearcoat_normal_fragment_maps:_x,clearcoat_pars_fragment:yx,iridescence_pars_fragment:vx,opaque_fragment:Mx,packing:bx,premultiplied_alpha_fragment:Sx,project_vertex:wx,dithering_fragment:Ax,dithering_pars_fragment:Tx,roughnessmap_fragment:Ex,roughnessmap_pars_fragment:Rx,shadowmap_pars_fragment:Cx,shadowmap_pars_vertex:Ix,shadowmap_vertex:Px,shadowmask_pars_fragment:Lx,skinbase_vertex:kx,skinning_pars_vertex:Dx,skinning_vertex:Nx,skinnormal_vertex:Ux,specularmap_fragment:Fx,specularmap_pars_fragment:zx,tonemapping_fragment:Ox,tonemapping_pars_fragment:Bx,transmission_fragment:Gx,transmission_pars_fragment:Vx,uv_pars_fragment:Hx,uv_pars_vertex:Wx,uv_vertex:Xx,worldpos_vertex:qx,background_vert:jx,background_frag:Yx,backgroundCube_vert:Zx,backgroundCube_frag:Jx,cube_vert:$x,cube_frag:Kx,depth_vert:Qx,depth_frag:t_,distance_vert:e_,distance_frag:n_,equirect_vert:i_,equirect_frag:s_,linedashed_vert:r_,linedashed_frag:a_,meshbasic_vert:o_,meshbasic_frag:l_,meshlambert_vert:c_,meshlambert_frag:u_,meshmatcap_vert:h_,meshmatcap_frag:f_,meshnormal_vert:d_,meshnormal_frag:p_,meshphong_vert:m_,meshphong_frag:g_,meshphysical_vert:x_,meshphysical_frag:__,meshtoon_vert:y_,meshtoon_frag:v_,points_vert:M_,points_frag:b_,shadow_vert:S_,shadow_frag:w_,sprite_vert:A_,sprite_frag:T_},da=class extends mn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let i={width:t,height:t,depth:1},s=[i,i,i,i,i,i];this.texture=new Xr(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Hn(5,5,5),r=new ui({name:"CubemapFromEquirect",uniforms:vs(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Fe,blending:gs});r.uniforms.tEquirect.value=e;let a=new Ut(s,r),o=e.minFilter;return e.minFilter===_s&&(e.minFilter=sn),new sr(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,i=!0,s=!0){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,i,s);t.setRenderTarget(r)}},zl=class{constructor(t,e){this._renderer=t,this._name=e,this._cubeCamera=new sr(1,10,null),this._boxMesh=new Ut(new Hn(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(t,e){let i;return t.mapping===ki||t.mapping===$i?(this._cubemapMaterial===null&&(this._cubemapMaterial=Rd(this._name)),i=this._cubemapMaterial,i.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Ed(this._name)),i=this._equirectMaterial),i.uniforms.envMap.value=t,this.render(e,0,i),e}render(t,e,i){let s=this._boxMesh,r=this._cubeCamera;s.material=i,r.renderTarget=t,r.activeMipmapLevel=e;let a=t.width>>e;t.viewport.set(0,0,a,a),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Rd(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Ed(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function Ol(n,t,e){return new da(n,{minFilter:_s,generateMipmaps:t,type:Yn,colorSpace:Lr,depthBuffer:e})}function cr(n,t,e){return new ui({name:n,uniforms:t,vertexShader:Kt.cube_vert,fragmentShader:e,side:Fe,blending:gs,depthTest:!1,depthWrite:!1})}function Ed(n){return cr(n+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Rd(n){return cr(n+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var E_=256,Cd=256,R_=512,Wu=class{constructor(t){this._cubeMapGenerator=new zl(t,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(t,e,i=null){let s=e*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,a=Math.min(Math.max(Nl(6/r),16),E_),o=Math.min(2*a,Cd),l=2/o,c=2/a,u=Math.max(Math.sqrt(Math.max(r*r-c*c/3-l*l/6,0)),.25*c);i!==null&&i.width!==a&&(i.dispose(),i=null),i===null&&(i=Ol(a,!1,!1),i.texture.minFilter=sn);let h=this._getSourceTarget(t);this._blurMaterial===null&&(this._blurMaterial=C_());let f=this._blurMaterial.uniforms;return f.envMap.value=h.texture,f.falloff.value=-.5/(u*u),f.level.value=Math.log2(h.width/o),f.sourceSize.value=o,f.radius.value=a>16?Math.ceil(4*u/l):0,this._cubeMapGenerator.render(i,0,this._blurMaterial),i}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(t){let e=t.image,s=t.mapping===ki||t.mapping===$i?e[0].width||e[0].image.width:e.width/8,r=Math.min(Math.max(Nl(s),Cd),R_);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=Ol(r,!0,!1)),this._cubeMapGenerator.fromTexture(t,this._sourceTarget),this._sourceTarget}};function C_(){return cr("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var St={common:{diffuse:{value:new Lt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Wt},alphaMap:{value:null},alphaMapTransform:{value:new Wt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Wt}},envmap:{envMap:{value:null},envMapRotation:{value:new Wt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Wt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Wt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Wt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Wt},normalScale:{value:new jt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Wt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Wt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Wt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Wt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Lt(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new Lt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Wt},alphaTest:{value:0},uvTransform:{value:new Wt}},sprite:{diffuse:{value:new Lt(16777215)},opacity:{value:1},center:{value:new jt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Wt},alphaMap:{value:null},alphaMapTransform:{value:new Wt},alphaTest:{value:0}}},pi={basic:{uniforms:tn([St.common,St.specularmap,St.envmap,St.aomap,St.lightmap,St.fog]),vertexShader:Kt.meshbasic_vert,fragmentShader:Kt.meshbasic_frag},lambert:{uniforms:tn([St.common,St.specularmap,St.envmap,St.aomap,St.lightmap,St.emissivemap,St.bumpmap,St.normalmap,St.displacementmap,St.fog,St.lights,{emissive:{value:new Lt(0)},envMapIntensity:{value:1}}]),vertexShader:Kt.meshlambert_vert,fragmentShader:Kt.meshlambert_frag},phong:{uniforms:tn([St.common,St.specularmap,St.envmap,St.aomap,St.lightmap,St.emissivemap,St.bumpmap,St.normalmap,St.displacementmap,St.fog,St.lights,{emissive:{value:new Lt(0)},specular:{value:new Lt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Kt.meshphong_vert,fragmentShader:Kt.meshphong_frag},standard:{uniforms:tn([St.common,St.envmap,St.aomap,St.lightmap,St.emissivemap,St.bumpmap,St.normalmap,St.displacementmap,St.roughnessmap,St.metalnessmap,St.fog,St.lights,{emissive:{value:new Lt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Kt.meshphysical_vert,fragmentShader:Kt.meshphysical_frag},toon:{uniforms:tn([St.common,St.aomap,St.lightmap,St.emissivemap,St.bumpmap,St.normalmap,St.displacementmap,St.gradientmap,St.fog,St.lights,{emissive:{value:new Lt(0)}}]),vertexShader:Kt.meshtoon_vert,fragmentShader:Kt.meshtoon_frag},matcap:{uniforms:tn([St.common,St.bumpmap,St.normalmap,St.displacementmap,St.fog,{matcap:{value:null}}]),vertexShader:Kt.meshmatcap_vert,fragmentShader:Kt.meshmatcap_frag},points:{uniforms:tn([St.points,St.fog]),vertexShader:Kt.points_vert,fragmentShader:Kt.points_frag},dashed:{uniforms:tn([St.common,St.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Kt.linedashed_vert,fragmentShader:Kt.linedashed_frag},depth:{uniforms:tn([St.common,St.displacementmap]),vertexShader:Kt.depth_vert,fragmentShader:Kt.depth_frag},normal:{uniforms:tn([St.common,St.bumpmap,St.normalmap,St.displacementmap,{opacity:{value:1}}]),vertexShader:Kt.meshnormal_vert,fragmentShader:Kt.meshnormal_frag},sprite:{uniforms:tn([St.sprite,St.fog]),vertexShader:Kt.sprite_vert,fragmentShader:Kt.sprite_frag},background:{uniforms:{uvTransform:{value:new Wt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Kt.background_vert,fragmentShader:Kt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Wt}},vertexShader:Kt.backgroundCube_vert,fragmentShader:Kt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Kt.cube_vert,fragmentShader:Kt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Kt.equirect_vert,fragmentShader:Kt.equirect_frag},distance:{uniforms:tn([St.common,St.displacementmap,{referencePosition:{value:new j},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Kt.distance_vert,fragmentShader:Kt.distance_frag},shadow:{uniforms:tn([St.lights,St.fog,{color:{value:new Lt(0)},opacity:{value:1}}]),vertexShader:Kt.shadow_vert,fragmentShader:Kt.shadow_frag}};pi.physical={uniforms:tn([pi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Wt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Wt},clearcoatNormalScale:{value:new jt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Wt},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Wt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Wt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Wt},sheen:{value:0},sheenColor:{value:new Lt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Wt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Wt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Wt},transmissionSamplerSize:{value:new jt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Wt},attenuationDistance:{value:0},attenuationColor:{value:new Lt(0)},specularColor:{value:new Lt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Wt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Wt},anisotropyVector:{value:new jt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Wt}}]),vertexShader:Kt.meshphysical_vert,fragmentShader:Kt.meshphysical_frag};var Ul={r:0,b:0,g:0},I_=new ue,Zd=new Wt;Zd.set(-1,0,0,0,1,0,0,0,1);function P_(n,t,e,i,s,r){let a=new Lt(0),o=s===!0?0:1,l,c,u=null,h=0,f=null,d=new WeakMap,p=null;function v(R){let w=R.isScene===!0?R.background:null;if(w&&w.isTexture){let x=w.mapping;(x===ki||x===$i||x===na||x===ia)&&R.backgroundBlurriness>0&&w.isPMREMTexture===!1?w=m(R):w=t.get(w)}return w}function m(R){let w=R.background,x=d.get(R);x===void 0&&(x={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){x.texture.removeEventListener("dispose",x.onTextureDispose),x.texture=null,x.renderTarget.dispose(),x.renderTarget=null}},d.set(R,x));let E=R.backgroundBlurriness;if(x.texture!==w||x.version!==w.pmremVersion||x.blurriness!==E){let D=w.image;if(!(D&&(w.isCubeTexture===!0?D.length===6&&D.includes(void 0)===!1:D.height>0)))return null;p===null&&(p=new Wu(n)),x.renderTarget=p.fromTexture(w,E,x.renderTarget),x.texture!==w&&(x.texture!==null&&x.texture.removeEventListener("dispose",x.onTextureDispose),w.addEventListener("dispose",x.onTextureDispose),x.texture=w),x.version=w.pmremVersion,x.blurriness=E}return x.renderTarget.texture}function g(R){let w=!1,x=v(R);x===null?T(a,o):x&&x.isColor&&(T(x,1),w=!0);let E=n.xr.getEnvironmentBlendMode();E==="additive"?e.buffers.color.setClear(0,0,0,1,r):E==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(n.autoClear||w)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function _(R,w){let x=v(w);x&&x.isCubeTexture?(c===void 0&&(c=new Ut(new Hn(1,1,1),new ui({name:"BackgroundCubeMaterial",uniforms:vs(pi.backgroundCube.uniforms),vertexShader:pi.backgroundCube.vertexShader,fragmentShader:pi.backgroundCube.fragmentShader,side:Fe,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(E,D,C){this.matrixWorld.copyPosition(C.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(c)),c.material.uniforms.envMap.value=x,c.material.uniforms.backgroundBlurriness.value=w.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=w.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(I_.makeRotationFromEuler(w.backgroundRotation)).transpose(),x.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(Zd),c.material.toneMapped=ie.getTransfer(x.colorSpace)!==ce,(u!==x||h!==x.version||f!==n.toneMapping)&&(c.material.needsUpdate=!0,u=x,h=x.version,f=n.toneMapping),c.layers.enableAll(),R.unshift(c,c.geometry,c.material,0,0,null)):x&&x.isTexture&&(l===void 0&&(l=new Ut(new Xn(2,2),new ui({name:"BackgroundMaterial",uniforms:vs(pi.background.uniforms),vertexShader:pi.background.vertexShader,fragmentShader:pi.background.fragmentShader,side:Ji,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=x,l.material.uniforms.backgroundIntensity.value=w.backgroundIntensity,l.material.toneMapped=ie.getTransfer(x.colorSpace)!==ce,x.matrixAutoUpdate===!0&&x.updateMatrix(),l.material.uniforms.uvTransform.value.copy(x.matrix),(u!==x||h!==x.version||f!==n.toneMapping)&&(l.material.needsUpdate=!0,u=x,h=x.version,f=n.toneMapping),l.layers.enableAll(),R.unshift(l,l.geometry,l.material,0,0,null))}function T(R,w){R.getRGB(Ul,ku(n)),e.buffers.color.setClear(Ul.r,Ul.g,Ul.b,w,r)}function b(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),d=new WeakMap,p!==null&&(p.dispose(),p=null)}return{getClearColor:function(){return a},setClearColor:function(R,w=1){a.set(R),o=w,T(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(R){o=R,T(a,o)},render:g,addToRenderList:_,dispose:b}}function L_(n,t){let e=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=f(null),r=s,a=!1;function o(F,U,L,z,O){let W=!1,X=h(F,z,L,U);r!==X&&(r=X,c(r.object)),W=d(F,z,L,O),W&&p(F,z,L,O),O!==null&&t.update(O,n.ELEMENT_ARRAY_BUFFER),(W||a)&&(a=!1,b(F,U,L,z),O!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,t.get(O).buffer))}function l(){return n.createVertexArray()}function c(F){return n.bindVertexArray(F)}function u(F){return n.deleteVertexArray(F)}function h(F,U,L,z){let O=z.wireframe===!0,W=i[U.id];W===void 0&&(W={},i[U.id]=W);let X=F.isInstancedMesh===!0?F.id:0,q=W[X];q===void 0&&(q={},W[X]=q);let H=q[L.id];H===void 0&&(H={},q[L.id]=H);let $=H[O];return $===void 0&&($=f(l()),H[O]=$),$}function f(F){let U=[],L=[],z=[];for(let O=0;O<e;O++)U[O]=0,L[O]=0,z[O]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:U,enabledAttributes:L,attributeDivisors:z,object:F,attributes:{},index:null}}function d(F,U,L,z){let O=r.attributes,W=U.attributes,X=0,q=L.getAttributes();for(let H in q)if(q[H].location>=0){let at=O[H],dt=W[H];if(dt===void 0&&(H==="instanceMatrix"&&F.instanceMatrix&&(dt=F.instanceMatrix),H==="instanceColor"&&F.instanceColor&&(dt=F.instanceColor)),at===void 0||at.attribute!==dt||dt&&at.data!==dt.data)return!0;X++}return r.attributesNum!==X||r.index!==z}function p(F,U,L,z){let O={},W=U.attributes,X=0,q=L.getAttributes();for(let H in q)if(q[H].location>=0){let at=W[H];at===void 0&&(H==="instanceMatrix"&&F.instanceMatrix&&(at=F.instanceMatrix),H==="instanceColor"&&F.instanceColor&&(at=F.instanceColor));let dt={};dt.attribute=at,at&&at.data&&(dt.data=at.data),O[H]=dt,X++}r.attributes=O,r.attributesNum=X,r.index=z}function v(){let F=r.newAttributes;for(let U=0,L=F.length;U<L;U++)F[U]=0}function m(F){g(F,0)}function g(F,U){let L=r.newAttributes,z=r.enabledAttributes,O=r.attributeDivisors;L[F]=1,z[F]===0&&(n.enableVertexAttribArray(F),z[F]=1),O[F]!==U&&(n.vertexAttribDivisor(F,U),O[F]=U)}function _(){let F=r.newAttributes,U=r.enabledAttributes;for(let L=0,z=U.length;L<z;L++)U[L]!==F[L]&&(n.disableVertexAttribArray(L),U[L]=0)}function T(F,U,L,z,O,W,X){X===!0?n.vertexAttribIPointer(F,U,L,O,W):n.vertexAttribPointer(F,U,L,z,O,W)}function b(F,U,L,z){v();let O=z.attributes,W=L.getAttributes(),X=U.defaultAttributeValues;for(let q in W){let H=W[q];if(H.location>=0){let $=O[q];if($===void 0&&(q==="instanceMatrix"&&F.instanceMatrix&&($=F.instanceMatrix),q==="instanceColor"&&F.instanceColor&&($=F.instanceColor)),$!==void 0){let at=$.normalized,dt=$.itemSize,wt=t.get($);if(wt===void 0)continue;let tt=wt.buffer,B=wt.type,Q=wt.bytesPerElement,ot=B===n.INT||B===n.UNSIGNED_INT||$.gpuType===$o;if($.isInterleavedBufferAttribute){let rt=$.data,Tt=rt.isInterleavedBuffer===!0?rt.stride:rt.itemSize,Jt=$.offset;if(rt.isInstancedInterleavedBuffer||rt.isInstancedBufferAttribute){for(let Pt=0;Pt<H.locationSize;Pt++)g(H.location+Pt,rt.meshPerAttribute);F.isInstancedMesh!==!0&&z._maxInstanceCount===void 0&&(z._maxInstanceCount=rt.meshPerAttribute*rt.count)}else for(let Pt=0;Pt<H.locationSize;Pt++)m(H.location+Pt);n.bindBuffer(n.ARRAY_BUFFER,tt);for(let Pt=0;Pt<H.locationSize;Pt++)T(H.location+Pt,dt/H.locationSize,B,at,Tt*Q,(Jt+dt/H.locationSize*Pt)*Q,ot)}else{if($.isInstancedBufferAttribute){for(let rt=0;rt<H.locationSize;rt++)g(H.location+rt,$.meshPerAttribute);F.isInstancedMesh!==!0&&z._maxInstanceCount===void 0&&(z._maxInstanceCount=$.meshPerAttribute*$.count)}else for(let rt=0;rt<H.locationSize;rt++)m(H.location+rt);n.bindBuffer(n.ARRAY_BUFFER,tt);for(let rt=0;rt<H.locationSize;rt++)T(H.location+rt,dt/H.locationSize,B,at,dt*Q,dt/H.locationSize*rt*Q,ot)}}else if(X!==void 0){let at=X[q];if(at!==void 0)switch(at.length){case 2:n.vertexAttrib2fv(H.location,at);break;case 3:n.vertexAttrib3fv(H.location,at);break;case 4:n.vertexAttrib4fv(H.location,at);break;default:n.vertexAttrib1fv(H.location,at)}}}}_()}function R(){D();for(let F in i){let U=i[F];for(let L in U){let z=U[L];for(let O in z){let W=z[O];for(let X in W)u(W[X].object),delete W[X];delete z[O]}}delete i[F]}}function w(F){if(i[F.id]===void 0)return;let U=i[F.id];for(let L in U){let z=U[L];for(let O in z){let W=z[O];for(let X in W)u(W[X].object),delete W[X];delete z[O]}}delete i[F.id]}function x(F){for(let U in i){let L=i[U];for(let z in L){let O=L[z];if(O[F.id]===void 0)continue;let W=O[F.id];for(let X in W)u(W[X].object),delete W[X];delete O[F.id]}}}function E(F){for(let U in i){let L=i[U],z=F.isInstancedMesh===!0?F.id:0,O=L[z];if(O!==void 0){for(let W in O){let X=O[W];for(let q in X)u(X[q].object),delete X[q];delete O[W]}delete L[z],Object.keys(L).length===0&&delete i[U]}}}function D(){C(),a=!0,r!==s&&(r=s,c(r.object))}function C(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:D,resetDefaultState:C,dispose:R,releaseStatesOfGeometry:w,releaseStatesOfObject:E,releaseStatesOfProgram:x,initAttributes:v,enableAttribute:m,disableUnusedAttributes:_}}function k_(n,t,e){let i;function s(l){i=l}function r(l,c){n.drawArrays(i,l,c),e.update(c,i,1)}function a(l,c,u){u!==0&&(n.drawArraysInstanced(i,l,c,u),e.update(c,i,u))}function o(l,c,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,c,0,u);let f=0;for(let d=0;d<u;d++)f+=c[d];e.update(f,i,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function D_(n,t,e,i){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let x=t.get("EXT_texture_filter_anisotropic");s=n.getParameter(x.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(x){return!(x!==Zn&&i.convert(x)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(x){let E=x===Yn&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(x!==hn&&x!==xn&&!E&&i.convert(x)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE))}function l(x){if(x==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";x="mediump"}return x==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",u=l(c);u!==c&&(Ht("WebGLRenderer:",c,"not supported, using",u,"instead."),c=u);let h=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),f=e.logarithmicDepthBuffer===!0&&h===!1;e.reversedDepthBuffer===!0&&h===!1&&Ht("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&h===!0&&Ht("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let d=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),p=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=n.getParameter(n.MAX_TEXTURE_SIZE),m=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),g=n.getParameter(n.MAX_VERTEX_ATTRIBS),_=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),T=n.getParameter(n.MAX_VARYING_VECTORS),b=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),R=n.getParameter(n.MAX_SAMPLES),w=n.getParameter(n.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:f,reversedDepthBuffer:h,maxTextures:d,maxVertexTextures:p,maxTextureSize:v,maxCubemapSize:m,maxAttributes:g,maxVertexUniforms:_,maxVaryings:T,maxFragmentUniforms:b,maxSamples:R,samples:w}}function N_(n){let t=this,e=null,i=0,s=!1,r=!1,a=new Gn,o=new Wt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(h,f){let d=h.length!==0||f||i!==0||s;return s=f,i=h.length,d},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(h,f){e=u(h,f,0)},this.setState=function(h,f,d){let p=h.clippingPlanes,v=h.clipIntersection,m=h.clipShadows,g=n.get(h);if(!s||p===null||p.length===0||r&&!m)r?u(null):c();else{let _=r?0:i,T=_*4,b=g.clippingState||null;l.value=b,b=u(p,f,T,d);for(let R=0;R!==T;++R)b[R]=e[R];g.clippingState=b,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=_}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function u(h,f,d,p){let v=h!==null?h.length:0,m=null;if(v!==0){if(m=l.value,p!==!0||m===null){let g=d+v*4,_=f.matrixWorldInverse;o.getNormalMatrix(_),(m===null||m.length<g)&&(m=new Float32Array(g));for(let T=0,b=d;T!==v;++T,b+=4)a.copy(h[T]).applyMatrix4(_,o),a.normal.toArray(m,b),m[b+3]=a.constant}l.value=m,l.needsUpdate=!0}return t.numPlanes=v,t.numIntersection=0,m}}var Id=256,U_=3,F_=20,Jd=256,$d=16,z_=3,O_=new j,B_=new Lt,Bl=class n{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new zl(t,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,i=.1,s=100,r={}){let{size:a=256,position:o=O_}=r,l=this._renderer;this._setSize(a);let c=this._allocateTarget(),u=this._getSourceTarget(!0);e>0&&(u.texture.mipmapsAutoUpdate=!1);let h=l.autoClear,f=l.autoClearColor,d=l.autoClearDepth,p=l.autoClearStencil,v=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,v===null&&(t.background=l.getClearColor(B_));let m=new sr(i,s,u);return m.position.copy(o),m.update(l,t),l.autoClear=h,l.autoClearColor=f,l.autoClearDepth=d,l.autoClearStencil=p,t.background=v,e>0&&(u.texture.mipmapsAutoUpdate=!0,this._blur(c,e)),this._applyPMREM(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(Id,Nl(t))}_fromTexture(t,e){t.mapping===ki||t.mapping===$i?this._setSize(t.image.length===0?Id:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let i=e||this._allocateTarget();return this._cubeMapGenerator.fromTexture(t,this._getSourceTarget()),this._applyPMREM(i),i}_allocateTarget(){let t=this._cubeSize,e=Ol(t,!1,!1),i=Math.log2(t)-U_;for(let s=0;s<=i;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==e||t&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=Ol(e,!0,t)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=G_(),this._integrationMaterial=V_());let e=this._cubeSize,i=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/$d);for(let a=0;a<=i;a++){let o=n.lodToRoughness(a,i);if(a>i-z_)r.roughness.value=o,this._cubeMapGenerator.render(t,a,this._integrationMaterial);else{let l=o>0?Math.log2(e)+.5*Math.log2(6/(Jd*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=l,this._cubeMapGenerator.render(t,a,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=H_());let i=this._blurMaterial,s=i.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(t,0,i),s.envMap.value=t.texture,this._cubeMapGenerator.render(r,0,i)}};function G_(){return cr("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Jd}u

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
	`)}function V_(){return cr("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:$d}},`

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
	`)}function H_(){return cr("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${F_}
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
	`)}function W_(n){let t=new WeakMap,e=new WeakMap,i=null;function s(f,d=!1){return f==null?null:d?a(f):r(f)}function r(f){if(f&&f.isTexture){let d=f.mapping;if(d===na||d===ia)if(t.has(f)){let p=t.get(f).texture;return o(p,f.mapping)}else{let p=f.image;if(p&&p.height>0){let v=new da(p.height);return v.fromEquirectangularTexture(n,f),t.set(f,v),f.addEventListener("dispose",c),o(v.texture,f.mapping)}else return null}}return f}function a(f){if(f&&f.isTexture&&f.isPMREMTexture!==!0){let d=f.mapping,p=d===na||d===ia,v=d===ki||d===$i;if(p||v){let m=e.get(f),g=m!==void 0?m.texture.pmremVersion:0;if(f.isRenderTargetTexture&&f.pmremVersion!==g)return i===null&&(i=new Bl(n)),m=p?i.fromEquirectangular(f,m):i.fromCubemap(f,m),m.texture.pmremVersion=f.pmremVersion,e.set(f,m),m.texture;if(m!==void 0)return m.texture;{let _=f.image;return p&&_&&_.height>0||v&&_&&l(_)?(i===null&&(i=new Bl(n)),m=p?i.fromEquirectangular(f):i.fromCubemap(f),m.texture.pmremVersion=f.pmremVersion,e.set(f,m),f.addEventListener("dispose",u),m.texture):null}}}return f}function o(f,d){return d===na?f.mapping=ki:d===ia&&(f.mapping=$i),f}function l(f){let d=0,p=6;for(let v=0;v<p;v++)f[v]!==void 0&&d++;return d===p}function c(f){let d=f.target;d.removeEventListener("dispose",c);let p=t.get(d);p!==void 0&&(t.delete(d),p.dispose())}function u(f){let d=f.target;d.removeEventListener("dispose",u);let p=e.get(d);p!==void 0&&(e.delete(d),p.dispose())}function h(){t=new WeakMap,e=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:s,dispose:h}}function X_(n){let t={};function e(i){if(t[i]!==void 0)return t[i];let s=n.getExtension(i);return t[i]=s,s}return{has:function(i){return e(i)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(i){let s=e(i);return s===null&&ai("WebGLRenderer: "+i+" extension not supported."),s}}}function q_(n,t,e,i){let s={},r=new WeakMap,a=new FinalizationRegistry(p=>delete s[p]);function o(p){l(p.target)}function l(p){p.index!==null&&t.remove(p.index);for(let m in p.attributes)t.remove(p.attributes[m]);p.removeEventListener("dispose",o),delete s[p.id],a.unregister(p);let v=r.get(p);v&&(t.remove(v),r.delete(p)),i.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,e.memory.geometries--}function c(p,v){return s[v.id]!==void 0||(v.addEventListener("dispose",o),s[v.id]=new WeakRef(v),a.register(v,v.id,v),e.memory.geometries++),v}function u(p){let v=p.attributes;for(let m in v)t.update(v[m],n.ARRAY_BUFFER)}function h(p){let v=p.index,m=p.attributes.position,g=0;if(m===void 0)return;let _=v!==null?v.count:m.count-1,T=m.count>=65535?Gr:ds,b=new T(Math.ceil(_/3)*6,1),R=b.array;if(v!==null){let x=v.array;g=v.version;for(let E=0,D=0;E<_;E+=3){let C=x[E+0],F=x[E+1],U=x[E+2];R[D++]=C,R[D++]=F,R[D++]=F,R[D++]=U,R[D++]=U,R[D++]=C}}else{g=m.version;for(let x=0,E=0;x<_;x+=3){let D=x+0,C=x+1,F=x+2;R[E++]=D,R[E++]=C,R[E++]=C,R[E++]=F,R[E++]=F,R[E++]=D}}b.version=g;let w=r.get(p);w&&t.remove(w),r.set(p,b)}function f(p){let v=r.get(p);if(v){let m=p.index;m!==null&&v.version<m.version&&h(p)}else h(p);return r.get(p)}function d(){for(let p in s){let v=s[p].deref();v!==void 0&&l(v)}}return{get:c,update:u,getWireframeAttribute:f,dispose:d}}function j_(n,t,e){let i;function s(h){i=h}let r,a;function o(h){r=h.type,a=h.bytesPerElement}function l(h,f){n.drawElements(i,f,r,h*a),e.update(f,i,1)}function c(h,f,d){d!==0&&(n.drawElementsInstanced(i,f,r,h*a,d),e.update(f,i,d))}function u(h,f,d){if(d===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,f,0,r,h,0,d);let v=0;for(let m=0;m<d;m++)v+=f[m];e.update(v,i,1)}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=u}function Y_(n){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,a,o){switch(e.calls++,a){case n.TRIANGLES:e.triangles+=o*(r/3);break;case n.LINES:e.lines+=o*(r/2);break;case n.LINE_STRIP:e.lines+=o*(r-1);break;case n.LINE_LOOP:e.lines+=o*r;break;case n.POINTS:e.points+=o*r;break;default:Gt("WebGLInfo: Unknown draw mode:",a);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:i}}function Z_(n,t,e){let i=new WeakMap,s=new xe;function r(a,o,l){let c=a.morphTargetInfluences,u=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,h=u!==void 0?u.length:0,f=i.get(o);if(f===void 0||f.count!==h){let D=function(){x.dispose(),i.delete(o),o.removeEventListener("dispose",D)};f!==void 0&&f.texture.dispose();let d=o.morphAttributes.position!==void 0,p=o.morphAttributes.normal!==void 0,v=o.morphAttributes.color!==void 0,m=o.morphAttributes.position||[],g=o.morphAttributes.normal||[],_=o.morphAttributes.color||[],T=0;d===!0&&(T=1),p===!0&&(T=2),v===!0&&(T=3);let b=o.attributes.position.count*T,R=1;b>t.maxTextureSize&&(R=Math.ceil(b/t.maxTextureSize),b=t.maxTextureSize);let w=new Float32Array(b*R*4*h),x=new Nr(w,b,R,h);x.type=xn,x.needsUpdate=!0;let E=T*4;for(let C=0;C<h;C++){let F=m[C],U=g[C],L=_[C],z=b*R*4*C;for(let O=0;O<F.count;O++){let W=O*E;d===!0&&(s.fromBufferAttribute(F,O),w[z+W+0]=s.x,w[z+W+1]=s.y,w[z+W+2]=s.z,w[z+W+3]=0),p===!0&&(s.fromBufferAttribute(U,O),w[z+W+4]=s.x,w[z+W+5]=s.y,w[z+W+6]=s.z,w[z+W+7]=0),v===!0&&(s.fromBufferAttribute(L,O),w[z+W+8]=s.x,w[z+W+9]=s.y,w[z+W+10]=s.z,w[z+W+11]=L.itemSize===4?s.w:1)}}f={count:h,texture:x,size:new jt(b,R)},i.set(o,f),o.addEventListener("dispose",D)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",a.morphTexture,e);else{let d=0;for(let v=0;v<c.length;v++)d+=c[v];let p=o.morphTargetsRelative?1:1-d;l.getUniforms().setValue(n,"morphTargetBaseInfluence",p),l.getUniforms().setValue(n,"morphTargetInfluences",c)}l.getUniforms().setValue(n,"morphTargetsTexture",f.texture,e),l.getUniforms().setValue(n,"morphTargetsTextureSize",f.size)}return{update:r}}function J_(n,t,e,i,s){let r=new WeakMap;function a(c){let u=s.render.frame,h=c.geometry,f=t.get(c,h);if(r.get(f)!==u&&(t.update(f),r.set(f,u)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==u&&(e.update(c.instanceMatrix,n.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,n.ARRAY_BUFFER),r.set(c,u))),c.isSkinnedMesh){let d=c.skeleton;r.get(d)!==u&&(d.update(),r.set(d,u))}return f}function o(){r=new WeakMap}function l(c){let u=c.target;u.removeEventListener("dispose",l),i.releaseStatesOfObject(u),e.remove(u.instanceMatrix),u.instanceColor!==null&&e.remove(u.instanceColor)}return{update:a,dispose:o}}var $_={[fu]:"LINEAR_TONE_MAPPING",[du]:"REINHARD_TONE_MAPPING",[pu]:"CINEON_TONE_MAPPING",[mu]:"ACES_FILMIC_TONE_MAPPING",[xu]:"AGX_TONE_MAPPING",[_u]:"NEUTRAL_TONE_MAPPING",[gu]:"CUSTOM_TONE_MAPPING"};function K_(n,t,e,i,s,r){let a=new mn(t,e,{type:n,depthBuffer:s,stencilBuffer:r,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=null,u=new Me;u.setAttribute("position",new qt([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute("uv",new qt([0,2,0,0,2,0],2));let h=new ko({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),f=new Ut(u,h),d=new Qr(-1,1,1,-1,0,1),p=null,v=null,m=!1,g,_=null,T=[],b=!1,R=performance.now();this.setSize=function(w,x){a.setSize(w,x),o!==null&&o.setSize(w,x),l!==null&&l.setSize(w,x);for(let E=0;E<T.length;E++){let D=T[E];D.setSize&&D.setSize(w,x)}},this.setEffects=function(w){T=w,b=T.length>0&&T[0].isRenderPass===!0;let x=a.width,E=a.height;T.length>0&&o===null&&(o=new mn(x,E,{type:Yn,depthBuffer:!1,stencilBuffer:!1}),l=new mn(x,E,{type:Yn,depthBuffer:!1,stencilBuffer:!1}));let D=s===!0&&T.some(C=>C.needsDepthTexture===!0);D!==(a.depthTexture!==null)&&(D===!0&&c===null&&(c=new Pi(x,E),r===!0&&(c.format=fi,c.type=ys)),a.dispose(),a.depthTexture=D?c:null,a.resolveDepthBuffer=D,a.storeMultisampledDepthBuffer=D);for(let C=0;C<T.length;C++){let F=T[C];F.setSize&&F.setSize(x,E),D&&F.needsDepthTexture===!0&&F.setDepthTexture&&F.setDepthTexture(c)}},this.begin=function(w,x){if(m||w.toneMapping===hi&&T.length===0)return!1;if(_=x,x!==null){let E=x.width,D=x.height;(a.width!==E||a.height!==D)&&this.setSize(E,D)}return b===!1&&w.setRenderTarget(a),g=w.toneMapping,w.toneMapping=hi,!0},this.hasRenderPass=function(){return b},this.end=function(w){w.toneMapping=g,m=!0;let x=performance.now(),E=(x-R)/1e3;R=x;let D=a,C=o;for(let F=0;F<T.length;F++){let U=T[F];U.enabled!==!1&&(U.render(w,C,D,E),U.needsSwap!==!1&&(D=C,C=C===o?l:o))}if(p!==w.outputColorSpace||v!==w.toneMapping){p=w.outputColorSpace,v=w.toneMapping,h.defines={},ie.getTransfer(p)===ce&&(h.defines.SRGB_TRANSFER="");let F=$_[v];F&&(h.defines[F]=""),h.needsUpdate=!0}h.uniforms.tDiffuse.value=D.texture,w.setRenderTarget(_),w.render(f,d),_=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),u.dispose(),h.dispose()}}var Kd=new rn,Qd=new Pi(1,1),tp=new qr(1),ep=new Nr,np=new Io,ip=new Xr,Pd=[],Ld=[],kd=new Float32Array(16),Dd=new Float32Array(9),Nd=new Float32Array(4);function ur(n,t,e){let i=n[0];if(i<=0||i>0)return n;let s=t*e,r=Pd[s];if(r===void 0&&(r=new Float32Array(s),Pd[s]=r),t!==0){i.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,n[a].toArray(r,o)}return r}function ze(n,t){if(n.length!==t.length)return!1;for(let e=0,i=n.length;e<i;e++)if(n[e]!==t[e])return!1;return!0}function Oe(n,t){for(let e=0,i=t.length;e<i;e++)n[e]=t[e]}function Vl(n,t){let e=Ld[t];e===void 0&&(e=new Int32Array(t),Ld[t]=e);for(let i=0;i!==t;++i)e[i]=n.allocateTextureUnit();return e}function Q_(n,t){let e=this.cache;e[0]!==t&&(n.uniform1f(this.addr,t),e[0]=t)}function ty(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(ze(e,t))return;n.uniform2fv(this.addr,t),Oe(e,t)}}function ey(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(n.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(ze(e,t))return;n.uniform3fv(this.addr,t),Oe(e,t)}}function ny(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(ze(e,t))return;n.uniform4fv(this.addr,t),Oe(e,t)}}function iy(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(ze(e,t))return;n.uniformMatrix2fv(this.addr,!1,t),Oe(e,t)}else{if(ze(e,i))return;Nd.set(i),n.uniformMatrix2fv(this.addr,!1,Nd),Oe(e,i)}}function sy(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(ze(e,t))return;n.uniformMatrix3fv(this.addr,!1,t),Oe(e,t)}else{if(ze(e,i))return;Dd.set(i),n.uniformMatrix3fv(this.addr,!1,Dd),Oe(e,i)}}function ry(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(ze(e,t))return;n.uniformMatrix4fv(this.addr,!1,t),Oe(e,t)}else{if(ze(e,i))return;kd.set(i),n.uniformMatrix4fv(this.addr,!1,kd),Oe(e,i)}}function ay(n,t){let e=this.cache;t=Number(t),e[0]!==t&&(n.uniform1i(this.addr,t),e[0]=t)}function oy(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(ze(e,t))return;n.uniform2iv(this.addr,t),Oe(e,t)}}function ly(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(ze(e,t))return;n.uniform3iv(this.addr,t),Oe(e,t)}}function cy(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(ze(e,t))return;n.uniform4iv(this.addr,t),Oe(e,t)}}function uy(n,t){let e=this.cache;e[0]!==t&&(n.uniform1ui(this.addr,t),e[0]=t)}function hy(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(ze(e,t))return;n.uniform2uiv(this.addr,t),Oe(e,t)}}function fy(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(ze(e,t))return;n.uniform3uiv(this.addr,t),Oe(e,t)}}function dy(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(ze(e,t))return;n.uniform4uiv(this.addr,t),Oe(e,t)}}function Hl(n){return n.version===0&&(n.compareFunction=Cu,n.needsUpdate=!0),n}function py(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?r=Hl(Qd):r=Kd,e.setTexture2D(t||r,s)}function my(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture3D(t||np,s)}function gy(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_CUBE_SHADOW?r=Hl(tp):r=ip,e.setTextureCube(t||r,s)}function xy(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture2DArray(t||ep,s)}function _y(n){switch(n){case 5126:return Q_;case 35664:return ty;case 35665:return ey;case 35666:return ny;case 35674:return iy;case 35675:return sy;case 35676:return ry;case 5124:case 35670:return ay;case 35667:case 35671:return oy;case 35668:case 35672:return ly;case 35669:case 35673:return cy;case 5125:return uy;case 36294:return hy;case 36295:return fy;case 36296:return dy;case 35678:case 36198:case 36298:case 36306:case 35682:return py;case 35679:case 36299:case 36307:return my;case 35680:case 36300:case 36308:case 36293:return gy;case 36289:case 36303:case 36311:case 36292:return xy}}function yy(n,t){n.uniform1fv(this.addr,t)}function vy(n,t){let e=ur(t,this.size,2);n.uniform2fv(this.addr,e)}function My(n,t){let e=ur(t,this.size,3);n.uniform3fv(this.addr,e)}function by(n,t){let e=ur(t,this.size,4);n.uniform4fv(this.addr,e)}function Sy(n,t){let e=ur(t,this.size,4);n.uniformMatrix2fv(this.addr,!1,e)}function wy(n,t){let e=ur(t,this.size,9);n.uniformMatrix3fv(this.addr,!1,e)}function Ay(n,t){let e=ur(t,this.size,16);n.uniformMatrix4fv(this.addr,!1,e)}function Ty(n,t){n.uniform1iv(this.addr,t)}function Ey(n,t){n.uniform2iv(this.addr,t)}function Ry(n,t){n.uniform3iv(this.addr,t)}function Cy(n,t){n.uniform4iv(this.addr,t)}function Iy(n,t){n.uniform1uiv(this.addr,t)}function Py(n,t){n.uniform2uiv(this.addr,t)}function Ly(n,t){n.uniform3uiv(this.addr,t)}function ky(n,t){n.uniform4uiv(this.addr,t)}function Dy(n,t,e){let i=this.cache,s=t.length,r=Vl(e,s);ze(i,r)||(n.uniform1iv(this.addr,r),Oe(i,r));let a;this.type===n.SAMPLER_2D_SHADOW?a=Hl(Qd):a=Kd;for(let o=0;o!==s;++o)e.setTexture2D(t[o]||a,r[o])}function Ny(n,t,e){let i=this.cache,s=t.length,r=Vl(e,s);ze(i,r)||(n.uniform1iv(this.addr,r),Oe(i,r));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||np,r[a])}function Uy(n,t,e){let i=this.cache,s=t.length,r=Vl(e,s);ze(i,r)||(n.uniform1iv(this.addr,r),Oe(i,r));let a;this.type===n.SAMPLER_CUBE_SHADOW?a=Hl(tp):a=ip;for(let o=0;o!==s;++o)e.setTextureCube(t[o]||a,r[o])}function Fy(n,t,e){let i=this.cache,s=t.length,r=Vl(e,s);ze(i,r)||(n.uniform1iv(this.addr,r),Oe(i,r));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||ep,r[a])}function zy(n){switch(n){case 5126:return yy;case 35664:return vy;case 35665:return My;case 35666:return by;case 35674:return Sy;case 35675:return wy;case 35676:return Ay;case 5124:case 35670:return Ty;case 35667:case 35671:return Ey;case 35668:case 35672:return Ry;case 35669:case 35673:return Cy;case 5125:return Iy;case 36294:return Py;case 36295:return Ly;case 36296:return ky;case 35678:case 36198:case 36298:case 36306:case 35682:return Dy;case 35679:case 36299:case 36307:return Ny;case 35680:case 36300:case 36308:case 36293:return Uy;case 36289:case 36303:case 36311:case 36292:return Fy}}var Xu=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=_y(e.type)}},qu=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=zy(e.type)}},ju=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(t,e[o.id],i)}}},Vu=/(\w+)(\])?(\[|\.)?/g;function Ud(n,t){n.seq.push(t),n.map[t.id]=t}function Oy(n,t,e){let i=n.name,s=i.length;for(Vu.lastIndex=0;;){let r=Vu.exec(i),a=Vu.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){Ud(e,c===void 0?new Xu(o,n,t):new qu(o,n,t));break}else{let h=e.map[o];h===void 0&&(h=new ju(o),Ud(e,h)),e=h}}}var lr=class{constructor(t,e){this.seq=[],this.map={};let i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let a=0;a<i;++a){let o=t.getActiveUniform(e,a),l=t.getUniformLocation(e,o.name);Oy(o,l,this)}let s=[],r=[];for(let a of this.seq)a.type===t.SAMPLER_2D_SHADOW||a.type===t.SAMPLER_CUBE_SHADOW||a.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,i,s){let r=this.map[e];r!==void 0&&r.setValue(t,i,s)}setOptional(t,e,i){let s=e[i];s!==void 0&&this.setValue(t,i,s)}static upload(t,e,i,s){for(let r=0,a=e.length;r!==a;++r){let o=e[r],l=i[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,s)}}static seqWithValue(t,e){let i=[];for(let s=0,r=t.length;s!==r;++s){let a=t[s];a.id in e&&i.push(a)}return i}};function Fd(n,t,e){let i=n.createShader(t);return n.shaderSource(i,e),n.compileShader(i),i}var By=37297,Gy=0;function Vy(n,t){let e=n.split(`
`),i=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=s;a<r;a++){let o=a+1;i.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return i.join(`
`)}var zd=new Wt;function Hy(n){ie._getMatrix(zd,ie.workingColorSpace,n);let t=`mat3( ${zd.elements.map(e=>e.toFixed(4))} )`;switch(ie.getTransfer(n)){case kr:return[t,"LinearTransferOETF"];case ce:return[t,"sRGBTransferOETF"];default:return Ht("WebGLProgram: Unsupported color space: ",n),[t,"LinearTransferOETF"]}}function Od(n,t,e){let i=n.getShaderParameter(t,n.COMPILE_STATUS),r=(n.getShaderInfoLog(t)||"").trim();if(i&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return e.toUpperCase()+`

`+r+`

`+Vy(n.getShaderSource(t),o)}else return r}function Wy(n,t){let e=Hy(t);return[`vec4 ${n}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var Xy={[fu]:"Linear",[du]:"Reinhard",[pu]:"Cineon",[mu]:"ACESFilmic",[xu]:"AgX",[_u]:"Neutral",[gu]:"Custom"};function qy(n,t){let e=Xy[t];return e===void 0?(Ht("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+n+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+n+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var Fl=new j;function jy(){ie.getLuminanceCoefficients(Fl);let n=Fl.x.toFixed(4),t=Fl.y.toFixed(4),e=Fl.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Yy(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(fa).join(`
`)}function Zy(n){let t=[];for(let e in n){let i=n[e];i!==!1&&t.push("#define "+e+" "+i)}return t.join(`
`)}function Jy(n,t){let e={},i=n.getProgramParameter(t,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=n.getActiveAttrib(t,s),a=r.name,o=1;r.type===n.FLOAT_MAT2&&(o=2),r.type===n.FLOAT_MAT3&&(o=3),r.type===n.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:n.getAttribLocation(t,a),locationSize:o}}return e}function fa(n){return n!==""}function Bd(n,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return n.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function Gd(n,t){return n.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var $y=/^[ \t]*#include +<([\w\d./]+)>/gm;function Yu(n){return n.replace($y,Ky)}function Ky(n,t){let e=Kt[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return Yu(e)}var Qy=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Vd(n){return n.replace(Qy,tv)}function tv(n,t,e,i){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Hd(n){let t=`precision ${n.precision} float;
	precision ${n.precision} int;
	precision ${n.precision} sampler2D;
	precision ${n.precision} samplerCube;
	precision ${n.precision} sampler3D;
	precision ${n.precision} sampler2DArray;
	precision ${n.precision} sampler2DShadow;
	precision ${n.precision} samplerCubeShadow;
	precision ${n.precision} sampler2DArrayShadow;
	precision ${n.precision} isampler2D;
	precision ${n.precision} isampler3D;
	precision ${n.precision} isamplerCube;
	precision ${n.precision} isampler2DArray;
	precision ${n.precision} usampler2D;
	precision ${n.precision} usampler3D;
	precision ${n.precision} usamplerCube;
	precision ${n.precision} usampler2DArray;
	`;return n.precision==="highp"?t+=`
#define HIGH_PRECISION`:n.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:n.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}var ev={[ea]:"SHADOWMAP_TYPE_PCF",[rr]:"SHADOWMAP_TYPE_VSM"};function nv(n){return ev[n.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var iv={[$i]:"ENVMAP_MODE_REFRACTION"};function sv(n){return n.envMap===!1?"ENVMAP_MODE_REFLECTION":iv[n.envMapMode]||"ENVMAP_MODE_REFLECTION"}var rv={[Zo]:"ENVMAP_BLENDING_MULTIPLY",[od]:"ENVMAP_BLENDING_MIX",[ld]:"ENVMAP_BLENDING_ADD"};function av(n){return n.envMap===!1?"ENVMAP_BLENDING_NONE":rv[n.combine]||"ENVMAP_BLENDING_NONE"}function ov(n,t,e,i){let s=n.getContext(),r=e.defines,a=e.vertexShader,o=e.fragmentShader,l=nv(e),c=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",u=sv(e),h=av(e),f=Yy(e),d=Zy(r),p=s.createProgram(),v,m,g=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(v=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d].filter(fa).join(`
`),v.length>0&&(v+=`
`),m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d].filter(fa).join(`
`),m.length>0&&(m+=`
`)):(v=[Hd(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+u:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(fa).join(`
`),m=[Hd(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+u:"",e.envMap?"#define "+h:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==hi?"#define TONE_MAPPING":"",e.toneMapping!==hi?Kt.tonemapping_pars_fragment:"",e.toneMapping!==hi?qy("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Kt.colorspace_pars_fragment,Wy("linearToOutputTexel",e.outputColorSpace),jy(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(fa).join(`
`)),a=Yu(a),a=Bd(a,e),a=Gd(a,e),o=Yu(o),o=Bd(o,e),o=Gd(o,e),a=Vd(a),o=Vd(o),e.isRawShaderMaterial!==!0&&(g=`#version 300 es
`,v=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+v,m=["#define varying in",e.glslVersion===Iu?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Iu?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let _=g+v+a,T=g+m+o,b=Fd(s,s.VERTEX_SHADER,_),R=Fd(s,s.FRAGMENT_SHADER,T);s.attachShader(p,b),s.attachShader(p,R),e.index0AttributeName!==void 0?s.bindAttribLocation(p,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(p,0,"position"),s.linkProgram(p);function w(C){if(n.debug.checkShaderErrors){let F=s.getProgramInfoLog(p)||"",U=s.getShaderInfoLog(b)||"",L=s.getShaderInfoLog(R)||"",z=F.trim(),O=U.trim(),W=L.trim(),X=!0,q=!0;if(s.getProgramParameter(p,s.LINK_STATUS)===!1)if(X=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,p,b,R);else{let H=Od(s,b,"vertex"),$=Od(s,R,"fragment");Gt("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(p,s.VALIDATE_STATUS)+`

Material Name: `+C.name+`
Material Type: `+C.type+`

Program Info Log: `+z+`
`+H+`
`+$)}else z!==""?Ht("WebGLProgram: Program Info Log:",z):(O===""||W==="")&&(q=!1);q&&(C.diagnostics={runnable:X,programLog:z,vertexShader:{log:O,prefix:v},fragmentShader:{log:W,prefix:m}})}s.deleteShader(b),s.deleteShader(R),x=new lr(s,p),E=Jy(s,p)}let x;this.getUniforms=function(){return x===void 0&&w(this),x};let E;this.getAttributes=function(){return E===void 0&&w(this),E};let D=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return D===!1&&(D=s.getProgramParameter(p,By)),D},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(p),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=Gy++,this.cacheKey=t,this.usedTimes=1,this.program=p,this.vertexShader=b,this.fragmentShader=R,this}var lv=0,Zu=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,i){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(i)===!1&&(s.add(i),i.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){let e=this.shaderCache,i=e.get(t);return i===void 0&&(i=new Ju(t),e.set(t,i)),i}},Ju=class{constructor(t){this.id=lv++,this.code=t,this.usedTimes=0}};function cv(n){return n===Ki||n===la||n===ca}function uv(n,t,e,i,s,r){let a=new Ur,o=new Zu,l=new Set,c=[],u=new Map,h=i.logarithmicDepthBuffer,f={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function d(x){return l.add(x),x===0?"uv":`uv${x}`}function p(x,E,D,C,F,U){let L=C.fog,z=F.geometry,O=x.isMeshStandardMaterial||x.isMeshLambertMaterial||x.isMeshPhongMaterial?C.environment:null,W=x.isMeshStandardMaterial||x.isMeshLambertMaterial&&!x.envMap||x.isMeshPhongMaterial&&!x.envMap,X=t.get(x.envMap||O,W),q=f[x.type],H=i.precision;x.precision!==null&&(H=i.getMaxPrecision(x.precision),H!==x.precision&&Ht("WebGLProgram.getParameters:",x.precision,"not supported, using",H,"instead."));let $=z.morphAttributes.position||z.morphAttributes.normal||z.morphAttributes.color,at=$!==void 0?$.length:0,dt=0;z.morphAttributes.position!==void 0&&(dt=1),z.morphAttributes.normal!==void 0&&(dt=2),z.morphAttributes.color!==void 0&&(dt=3);let wt,tt,B,Q;if(q){let bt=pi[q];wt=bt.vertexShader,tt=bt.fragmentShader}else{wt=x.vertexShader,tt=x.fragmentShader;let bt=o.getVertexShaderStage(x),$t=o.getFragmentShaderStage(x);o.update(x,bt,$t),B=bt.id,Q=$t.id}let ot=n.getRenderTarget(),rt=n.state.buffers.depth.getReversed(),Tt=F.isInstancedMesh===!0,Jt=F.isBatchedMesh===!0,Pt=!!x.map,re=!!x.matcap,fe=!!X,ee=fe&&X.isPMREMTexture===!0,He=!!x.aoMap,Ee=!!x.lightMap,yn=!!x.bumpMap&&x.wireframe===!1,be=!!x.normalMap,kn=!!x.displacementMap,We=!!x.emissiveMap,fn=!!x.metalnessMap,vn=!!x.roughnessMap,Mn=x.anisotropy>0,V=x.clearcoat>0,bn=x.diffuseRoughness>0,Se=x.dispersion>0,we=x.retroreflectivity>0,gt=x.iridescence>0,Ne=x.sheen>0,Ot=x.transmission>0,Xt=Mn&&!!x.anisotropyMap,P=V&&!!x.clearcoatMap,S=V&&!!x.clearcoatNormalMap,Y=V&&!!x.clearcoatRoughnessMap,lt=bn&&!!x.diffuseRoughnessMap,st=gt&&!!x.iridescenceMap,pt=gt&&!!x.iridescenceThicknessMap,xt=Ne&&!!x.sheenColorMap,nt=Ne&&!!x.sheenRoughnessMap,it=!!x.specularMap,mt=!!x.specularColorMap,Et=!!x.specularIntensityMap,N=Ot&&!!x.transmissionMap,et=Ot&&!!x.thicknessMap,ct=!!x.gradientMap,ft=!!x.alphaMap,vt=x.alphaTest>0,Mt=!!x.alphaHash,Bt=!!x.extensions,ut=hi;x.toneMapped&&(ot===null||ot.isXRRenderTarget===!0)&&(ut=n.toneMapping);let Zt=ee?X.isCompressedCubeTexture?X.image[0].mipmaps:X.mipmaps:null,Dt={shaderID:q,shaderType:x.type,shaderName:x.name,vertexShader:wt,fragmentShader:tt,defines:x.defines,customVertexShaderID:B,customFragmentShaderID:Q,isRawShaderMaterial:x.isRawShaderMaterial===!0,glslVersion:x.glslVersion,precision:H,batching:Jt,batchingColor:Jt&&F._colorsTexture!==null,instancing:Tt,instancingColor:Tt&&F.instanceColor!==null,instancingMorph:Tt&&F.morphTexture!==null,outputColorSpace:ot===null?n.outputColorSpace:ot.isXRRenderTarget===!0?ot.texture.colorSpace:ie.workingColorSpace,alphaToCoverage:!!x.alphaToCoverage,map:Pt,matcap:re,envMap:fe,envMapMode:fe&&X.mapping,envMapPMREM:ee,envMapMaxLod:ee?Zt.length-1:null,envMapSize:ee?Zt[0].width:null,aoMap:He,lightMap:Ee,bumpMap:yn,normalMap:be,displacementMap:kn,emissiveMap:We,normalMapObjectSpace:be&&x.normalMapType===hd,normalMapTangentSpace:be&&x.normalMapType===Dl,packedNormalMap:be&&x.normalMapType===Dl&&cv(x.normalMap.format),metalnessMap:fn,roughnessMap:vn,anisotropy:Mn,anisotropyMap:Xt,clearcoat:V,clearcoatMap:P,clearcoatNormalMap:S,clearcoatRoughnessMap:Y,diffuseRoughness:bn,diffuseRoughnessMap:lt,dispersion:Se,retroreflection:we,iridescence:gt,iridescenceMap:st,iridescenceThicknessMap:pt,sheen:Ne,sheenColorMap:xt,sheenRoughnessMap:nt,specularMap:it,specularColorMap:mt,specularIntensityMap:Et,transmission:Ot,transmissionMap:N,thicknessMap:et,gradientMap:ct,opaque:x.transparent===!1&&x.blending===ar&&x.alphaToCoverage===!1,alphaMap:ft,alphaTest:vt,alphaHash:Mt,combine:x.combine,mapUv:Pt&&d(x.map.channel),aoMapUv:He&&d(x.aoMap.channel),lightMapUv:Ee&&d(x.lightMap.channel),bumpMapUv:yn&&d(x.bumpMap.channel),normalMapUv:be&&d(x.normalMap.channel),displacementMapUv:kn&&d(x.displacementMap.channel),emissiveMapUv:We&&d(x.emissiveMap.channel),metalnessMapUv:fn&&d(x.metalnessMap.channel),roughnessMapUv:vn&&d(x.roughnessMap.channel),anisotropyMapUv:Xt&&d(x.anisotropyMap.channel),clearcoatMapUv:P&&d(x.clearcoatMap.channel),clearcoatNormalMapUv:S&&d(x.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Y&&d(x.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:lt&&d(x.diffuseRoughnessMap.channel),iridescenceMapUv:st&&d(x.iridescenceMap.channel),iridescenceThicknessMapUv:pt&&d(x.iridescenceThicknessMap.channel),sheenColorMapUv:xt&&d(x.sheenColorMap.channel),sheenRoughnessMapUv:nt&&d(x.sheenRoughnessMap.channel),specularMapUv:it&&d(x.specularMap.channel),specularColorMapUv:mt&&d(x.specularColorMap.channel),specularIntensityMapUv:Et&&d(x.specularIntensityMap.channel),transmissionMapUv:N&&d(x.transmissionMap.channel),thicknessMapUv:et&&d(x.thicknessMap.channel),alphaMapUv:ft&&d(x.alphaMap.channel),vertexTangents:!!z.attributes.tangent&&(be||Mn),vertexNormals:!!z.attributes.normal,vertexColors:x.vertexColors,vertexAlphas:x.vertexColors===!0&&!!z.attributes.color&&z.attributes.color.itemSize===4,pointsUvs:F.isPoints===!0&&!!z.attributes.uv&&(Pt||ft),fog:!!L,useFog:x.fog===!0,fogExp2:!!L&&L.isFogExp2,flatShading:x.wireframe===!1&&(x.flatShading===!0||z.attributes.normal===void 0&&be===!1&&(x.isMeshLambertMaterial||x.isMeshPhongMaterial||x.isMeshStandardMaterial||x.isMeshPhysicalMaterial)),sizeAttenuation:x.sizeAttenuation===!0,logarithmicDepthBuffer:h,reversedDepthBuffer:rt,skinning:F.isSkinnedMesh===!0,hasPositionAttribute:z.attributes.position!==void 0,morphTargets:z.morphAttributes.position!==void 0,morphNormals:z.morphAttributes.normal!==void 0,morphColors:z.morphAttributes.color!==void 0,morphTargetsCount:at,morphTextureStride:dt,numSunLights:E.sun.length,numDirLights:E.directional.length,numPointLights:E.point.length,numSpotLights:E.spot.length,numSpotLightMaps:E.spotLightMap.length,numRectAreaLights:E.rectArea.length,numHemiLights:E.hemi.length,numSunLightShadows:E.sunShadowMap.length,numDirLightShadows:E.directionalShadowMap.length,numPointLightShadows:E.pointShadowMap.length,numSpotLightShadows:E.spotShadowMap.length,numSpotLightShadowsWithMaps:E.numSpotLightShadowsWithMaps,numLightProbeGrids:U.filter(bt=>bt.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:x.dithering,shadowMapEnabled:n.shadowMap.enabled&&D.length>0,shadowMapType:n.shadowMap.type,toneMapping:ut,decodeVideoTexture:Pt&&x.map.isVideoTexture===!0&&ie.getTransfer(x.map.colorSpace)===ce,decodeVideoTextureEmissive:We&&x.emissiveMap.isVideoTexture===!0&&ie.getTransfer(x.emissiveMap.colorSpace)===ce,premultipliedAlpha:x.premultipliedAlpha,doubleSided:x.side===un,flipSided:x.side===Fe,useDepthPacking:x.depthPacking>=0,depthPacking:x.depthPacking||0,index0AttributeName:x.index0AttributeName,extensionClipCullDistance:Bt&&x.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Bt&&x.extensions.multiDraw===!0||Jt)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:x.customProgramCacheKey()};return Dt.vertexUv1s=l.has(1),Dt.vertexUv2s=l.has(2),Dt.vertexUv3s=l.has(3),l.clear(),Dt}function v(x){let E=[];if(x.shaderID?E.push(x.shaderID):(E.push(x.customVertexShaderID),E.push(x.customFragmentShaderID)),x.defines!==void 0)for(let D in x.defines)E.push(D),E.push(x.defines[D]);return x.isRawShaderMaterial===!1&&(m(E,x),g(E,x)),E.push(x.customProgramCacheKey),E.join()}function m(x,E){x.push(E.precision),x.push(E.outputColorSpace),x.push(E.envMapMode),x.push(E.envMapPMREM),x.push(E.envMapMaxLod),x.push(E.envMapSize),x.push(E.mapUv),x.push(E.alphaMapUv),x.push(E.lightMapUv),x.push(E.aoMapUv),x.push(E.bumpMapUv),x.push(E.normalMapUv),x.push(E.displacementMapUv),x.push(E.emissiveMapUv),x.push(E.metalnessMapUv),x.push(E.roughnessMapUv),x.push(E.anisotropyMapUv),x.push(E.clearcoatMapUv),x.push(E.clearcoatNormalMapUv),x.push(E.clearcoatRoughnessMapUv),x.push(E.diffuseRoughnessMapUv),x.push(E.iridescenceMapUv),x.push(E.iridescenceThicknessMapUv),x.push(E.sheenColorMapUv),x.push(E.sheenRoughnessMapUv),x.push(E.specularMapUv),x.push(E.specularColorMapUv),x.push(E.specularIntensityMapUv),x.push(E.transmissionMapUv),x.push(E.thicknessMapUv),x.push(E.combine),x.push(E.fogExp2),x.push(E.sizeAttenuation),x.push(E.morphTargetsCount),x.push(E.numSunLights),x.push(E.numDirLights),x.push(E.numPointLights),x.push(E.numSpotLights),x.push(E.numSpotLightMaps),x.push(E.numHemiLights),x.push(E.numRectAreaLights),x.push(E.numSunLightShadows),x.push(E.numDirLightShadows),x.push(E.numPointLightShadows),x.push(E.numSpotLightShadows),x.push(E.numSpotLightShadowsWithMaps),x.push(E.numLightProbeGrids),x.push(E.shadowMapType),x.push(E.toneMapping),x.push(E.numClippingPlanes),x.push(E.numClipIntersection),x.push(E.depthPacking)}function g(x,E){a.disableAll(),E.instancing&&a.enable(0),E.instancingColor&&a.enable(1),E.instancingMorph&&a.enable(2),E.matcap&&a.enable(3),E.envMap&&a.enable(4),E.normalMapObjectSpace&&a.enable(5),E.normalMapTangentSpace&&a.enable(6),E.clearcoat&&a.enable(7),E.iridescence&&a.enable(8),E.alphaTest&&a.enable(9),E.vertexColors&&a.enable(10),E.vertexAlphas&&a.enable(11),E.vertexUv1s&&a.enable(12),E.vertexUv2s&&a.enable(13),E.vertexUv3s&&a.enable(14),E.vertexTangents&&a.enable(15),E.anisotropy&&a.enable(16),E.alphaHash&&a.enable(17),E.batching&&a.enable(18),E.dispersion&&a.enable(19),E.retroreflection&&a.enable(24),E.diffuseRoughness&&a.enable(25),E.batchingColor&&a.enable(20),E.gradientMap&&a.enable(21),E.packedNormalMap&&a.enable(22),E.vertexNormals&&a.enable(23),x.push(a.mask),a.disableAll(),E.fog&&a.enable(0),E.useFog&&a.enable(1),E.flatShading&&a.enable(2),E.logarithmicDepthBuffer&&a.enable(3),E.reversedDepthBuffer&&a.enable(4),E.skinning&&a.enable(5),E.morphTargets&&a.enable(6),E.morphNormals&&a.enable(7),E.morphColors&&a.enable(8),E.premultipliedAlpha&&a.enable(9),E.shadowMapEnabled&&a.enable(10),E.doubleSided&&a.enable(11),E.flipSided&&a.enable(12),E.useDepthPacking&&a.enable(13),E.dithering&&a.enable(14),E.transmission&&a.enable(15),E.sheen&&a.enable(16),E.opaque&&a.enable(17),E.pointsUvs&&a.enable(18),E.decodeVideoTexture&&a.enable(19),E.decodeVideoTextureEmissive&&a.enable(20),E.alphaToCoverage&&a.enable(21),E.numLightProbeGrids>0&&a.enable(22),E.hasPositionAttribute&&a.enable(23),x.push(a.mask)}function _(x){let E=f[x.type],D;if(E){let C=pi[E];D=wd.clone(C.uniforms)}else D=x.uniforms;return D}function T(x,E){let D=u.get(E);return D!==void 0?++D.usedTimes:(D=new ov(n,E,x,s),c.push(D),u.set(E,D)),D}function b(x){if(--x.usedTimes===0){let E=c.indexOf(x);c[E]=c[c.length-1],c.pop(),u.delete(x.cacheKey),x.destroy()}}function R(x){o.remove(x)}function w(){o.dispose()}return{getParameters:p,getProgramCacheKey:v,getUniforms:_,acquireProgram:T,releaseProgram:b,releaseShaderCache:R,programs:c,dispose:w}}function hv(){let n=new WeakMap;function t(a){return n.has(a)}function e(a){let o=n.get(a);return o===void 0&&(o={},n.set(a,o)),o}function i(a){n.delete(a)}function s(a,o,l){n.get(a)[o]=l}function r(){n=new WeakMap}return{has:t,get:e,remove:i,update:s,dispose:r}}function fv(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.material.id!==t.material.id?n.material.id-t.material.id:n.materialVariant!==t.materialVariant?n.materialVariant-t.materialVariant:n.z!==t.z?n.z-t.z:n.id-t.id}function Wd(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.z!==t.z?t.z-n.z:n.id-t.id}function Xd(){let n=[],t=0,e=[],i=[],s=[];function r(){t=0,e.length=0,i.length=0,s.length=0}function a(f){let d=0;return f.isInstancedMesh&&(d+=2),f.isSkinnedMesh&&(d+=1),d}function o(f,d,p,v,m,g){let _=n[t];return _===void 0?(_={id:f.id,object:f,geometry:d,material:p,materialVariant:a(f),groupOrder:v,renderOrder:f.renderOrder,z:m,group:g},n[t]=_):(_.id=f.id,_.object=f,_.geometry=d,_.material=p,_.materialVariant=a(f),_.groupOrder=v,_.renderOrder=f.renderOrder,_.z=m,_.group=g),t++,_}function l(f,d,p,v,m,g,_){_.reversedDepth===!0&&(m=-m);let T=o(f,d,p,v,m,g);p.transmission>0?i.push(T):p.transparent===!0?s.push(T):e.push(T)}function c(f,d,p,v,m,g){let _=o(f,d,p,v,m,g);p.transmission>0?i.unshift(_):p.transparent===!0?s.unshift(_):e.unshift(_)}function u(f,d){e.length>1&&e.sort(f||fv),i.length>1&&i.sort(d||Wd),s.length>1&&s.sort(d||Wd)}function h(){for(let f=t,d=n.length;f<d;f++){let p=n[f];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:e,transmissive:i,transparent:s,init:r,push:l,unshift:c,finish:h,sort:u}}function dv(){let n=new WeakMap;function t(i,s){let r=n.get(i),a;return r===void 0?(a=new Xd,n.set(i,[a])):s>=r.length?(a=new Xd,r.push(a)):a=r[s],a}function e(){n=new WeakMap}return{get:t,dispose:e}}function pv(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new j,color:new Lt};break;case"SpotLight":e={position:new j,direction:new j,color:new Lt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new j,color:new Lt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new j,skyColor:new Lt,groundColor:new Lt};break;case"RectAreaLight":e={color:new Lt,position:new j,halfWidth:new j,halfHeight:new j};break}return n[t.id]=e,e}}}function mv(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new jt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new jt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new jt,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[t.id]=e,e}}}var gv=0;function xv(n,t){return(t.castShadow?2:0)-(n.castShadow?2:0)+(t.map?1:0)-(n.map?1:0)}function _v(n){let t=new pv,e=mv(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new j,r=new ue,a=new ue;function o(c){let u=0,h=0,f=0,d=0,p=0,v=0,m=0,g=0,_=0,T=0,b=0,R=0,w=0,x=0,E=0,D=0;c.sort(xv);for(let F=0,U=c.length;F<U;F++){let L=c[F],z=L.color,O=L.intensity,W=L.distance,X=null;if(L.shadow&&L.shadow.map&&(L.shadow.map.texture.format===Ki?X=L.shadow.map.texture:X=L.shadow.map.depthTexture||L.shadow.map.texture),L.isAmbientLight)u+=z.r*O,h+=z.g*O,f+=z.b*O;else if(L.isSunLight){let q=t.get(L);if(q.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){let H=L.shadow,$=e.get(L);$.shadowIntensity=H.intensity,$.shadowBias=H.bias,$.shadowNormalBias=H.normalBias,$.shadowRadius=H.radius,$.shadowMapSize.copy(H.mapSize).multiply(H.getFrameExtents()),i.sunShadow[p]=$,i.sunShadowMap[p]=X;let at=H.getViewportCount();for(let dt=0;dt<at;dt++)i.sunShadowMatrix[v+dt]=H.getMatrix(dt),i.sunShadowCascade[v+dt]=H._cascadeData[dt];v+=at,p++}i.sun[d]=q,d++}else if(L.isDirectionalLight){let q=t.get(L);if(q.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){let H=L.shadow,$=e.get(L);$.shadowIntensity=H.intensity,$.shadowBias=H.bias,$.shadowNormalBias=H.normalBias,$.shadowRadius=H.radius,$.shadowMapSize=H.mapSize,i.directionalShadow[m]=$,i.directionalShadowMap[m]=X,i.directionalShadowMatrix[m]=L.shadow.matrix,R++}i.directional[m]=q,m++}else if(L.isSpotLight){let q=t.get(L);q.position.setFromMatrixPosition(L.matrixWorld),q.color.copy(z).multiplyScalar(O),q.distance=W,q.coneCos=Math.cos(L.angle),q.penumbraCos=Math.cos(L.angle*(1-L.penumbra)),q.decay=L.decay,i.spot[_]=q;let H=L.shadow;if(L.map&&(i.spotLightMap[E]=L.map,E++,H.updateMatrices(L),L.castShadow&&D++),i.spotLightMatrix[_]=H.matrix,L.castShadow){let $=e.get(L);$.shadowIntensity=H.intensity,$.shadowBias=H.bias,$.shadowNormalBias=H.normalBias,$.shadowRadius=H.radius,$.shadowMapSize=H.mapSize,i.spotShadow[_]=$,i.spotShadowMap[_]=X,x++}_++}else if(L.isRectAreaLight){let q=t.get(L);q.color.copy(z).multiplyScalar(O),q.halfWidth.set(L.width*.5,0,0),q.halfHeight.set(0,L.height*.5,0),i.rectArea[T]=q,T++}else if(L.isPointLight){let q=t.get(L);if(q.color.copy(L.color).multiplyScalar(L.intensity),q.distance=L.distance,q.decay=L.decay,L.castShadow){let H=L.shadow,$=e.get(L);$.shadowIntensity=H.intensity,$.shadowBias=H.bias,$.shadowNormalBias=H.normalBias,$.shadowRadius=H.radius,$.shadowMapSize=H.mapSize,$.shadowCameraNear=H.camera.near,$.shadowCameraFar=H.camera.far,i.pointShadow[g]=$,i.pointShadowMap[g]=X,i.pointShadowMatrix[g]=L.shadow.matrix,w++}i.point[g]=q,g++}else if(L.isHemisphereLight){let q=t.get(L);q.skyColor.copy(L.color).multiplyScalar(O),q.groundColor.copy(L.groundColor).multiplyScalar(O),i.hemi[b]=q,b++}}T>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=St.LTC_FLOAT_1,i.rectAreaLTC2=St.LTC_FLOAT_2):(i.rectAreaLTC1=St.LTC_HALF_1,i.rectAreaLTC2=St.LTC_HALF_2)),i.ambient[0]=u,i.ambient[1]=h,i.ambient[2]=f;let C=i.hash;(C.sunLength!==d||C.directionalLength!==m||C.pointLength!==g||C.spotLength!==_||C.rectAreaLength!==T||C.hemiLength!==b||C.numSunShadows!==p||C.numDirectionalShadows!==R||C.numPointShadows!==w||C.numSpotShadows!==x||C.numSpotMaps!==E)&&(i.sun.length=d,i.directional.length=m,i.spot.length=_,i.rectArea.length=T,i.point.length=g,i.hemi.length=b,i.sunShadow.length=p,i.sunShadowMap.length=p,i.sunShadowMatrix.length=v,i.sunShadowCascade.length=v,i.directionalShadow.length=R,i.directionalShadowMap.length=R,i.directionalShadowMatrix.length=R,i.pointShadow.length=w,i.pointShadowMap.length=w,i.pointShadowMatrix.length=w,i.spotShadow.length=x,i.spotShadowMap.length=x,i.spotLightMatrix.length=x+E-D,i.spotLightMap.length=E,i.numSpotLightShadowsWithMaps=D,C.sunLength=d,C.directionalLength=m,C.pointLength=g,C.spotLength=_,C.rectAreaLength=T,C.hemiLength=b,C.numSunShadows=p,C.numDirectionalShadows=R,C.numPointShadows=w,C.numSpotShadows=x,C.numSpotMaps=E,i.version=gv++)}function l(c,u){let h=0,f=0,d=0,p=0,v=0,m=0,g=u.matrixWorldInverse;for(let _=0,T=c.length;_<T;_++){let b=c[_];if(b.isSunLight){let R=i.sun[h];R.direction.setFromMatrixPosition(b.matrixWorld),R.direction.transformDirection(g),h++}else if(b.isDirectionalLight){let R=i.directional[f];R.direction.setFromMatrixPosition(b.matrixWorld),s.setFromMatrixPosition(b.target.matrixWorld),R.direction.sub(s),R.direction.transformDirection(g),f++}else if(b.isSpotLight){let R=i.spot[p];R.position.setFromMatrixPosition(b.matrixWorld),R.position.applyMatrix4(g),R.direction.setFromMatrixPosition(b.matrixWorld),s.setFromMatrixPosition(b.target.matrixWorld),R.direction.sub(s),R.direction.transformDirection(g),p++}else if(b.isRectAreaLight){let R=i.rectArea[v];R.position.setFromMatrixPosition(b.matrixWorld),R.position.applyMatrix4(g),a.identity(),r.copy(b.matrixWorld),r.premultiply(g),a.extractRotation(r),R.halfWidth.set(b.width*.5,0,0),R.halfHeight.set(0,b.height*.5,0),R.halfWidth.applyMatrix4(a),R.halfHeight.applyMatrix4(a),v++}else if(b.isPointLight){let R=i.point[d];R.position.setFromMatrixPosition(b.matrixWorld),R.position.applyMatrix4(g),d++}else if(b.isHemisphereLight){let R=i.hemi[m];R.direction.setFromMatrixPosition(b.matrixWorld),R.direction.transformDirection(g),m++}}}return{setup:o,setupView:l,state:i}}function qd(n){let t=new _v(n),e=[],i=[],s=[];function r(h){u.camera=h,e.length=0,i.length=0,s.length=0}function a(h){h.isLightProbeGrid?s.push(h):e.push(h)}function o(h){i.push(h)}function l(){t.setup(e),s.sort((h,f)=>h.priority-f.priority||h.id-f.id)}function c(h){t.setupView(e,h)}let u={lightsArray:e,shadowsArray:i,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:u,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function yv(n){let t=new WeakMap;function e(s,r=0){let a=t.get(s),o;return a===void 0?(o=new qd(n),t.set(s,[o])):r>=a.length?(o=new qd(n),a.push(o)):o=a[r],o}function i(){t=new WeakMap}return{get:e,dispose:i}}var vv=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Mv=`uniform sampler2D shadow_pass;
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
}`,bv=[new j(1,0,0),new j(-1,0,0),new j(0,1,0),new j(0,-1,0),new j(0,0,1),new j(0,0,-1)],Sv=[new j(0,-1,0),new j(0,-1,0),new j(0,0,1),new j(0,0,-1),new j(0,-1,0),new j(0,-1,0)],jd=new ue,ha=new j,Hu=new j;function wv(n,t,e){let i=new Wi,s=new jt,r=new jt,a=new xe,o=new Do,l=new No,c={},u=e.maxTextureSize,h={[Ji]:Fe,[Fe]:Ji,[un]:un},f=new ui({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new jt},radius:{value:4}},vertexShader:vv,fragmentShader:Mv}),d=f.clone();d.defines.HORIZONTAL_PASS=1;let p=new Me;p.setAttribute("position",new cn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let v=new Ut(p,f),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=ea;let g=this.type;this.render=function(w,x,E){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||w.length===0)return;this.type===Vf&&(Ht("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=ea);let D=n.getRenderTarget(),C=n.getActiveCubeFace(),F=n.getActiveMipmapLevel(),U=n.state;U.setBlending(gs),U.buffers.depth.getReversed()===!0?U.buffers.color.setClear(0,0,0,0):U.buffers.color.setClear(1,1,1,1),U.buffers.depth.setTest(!0),U.setScissorTest(!1);let L=g!==this.type;L&&x.traverse(function(z){z.material&&(Array.isArray(z.material)?z.material.forEach(O=>O.needsUpdate=!0):z.material.needsUpdate=!0)});for(let z=0,O=w.length;z<O;z++){let W=w[z],X=W.shadow;if(X===void 0){Ht("WebGLShadowMap:",W,"has no shadow.");continue}if(X.autoUpdate===!1&&X.needsUpdate===!1)continue;s.copy(X.mapSize);let q=X.getFrameExtents();s.multiply(q),r.copy(X.mapSize),(s.x>u||s.y>u)&&(s.x>u&&(r.x=Math.floor(u/q.x),s.x=r.x*q.x,X.mapSize.x=r.x),s.y>u&&(r.y=Math.floor(u/q.y),s.y=r.y*q.y,X.mapSize.y=r.y));let H=n.state.buffers.depth.getReversed();if(X.camera._reversedDepth=H,X.map===null||L===!0){if(X.map!==null&&(X.map.depthTexture!==null&&(X.map.depthTexture.dispose(),X.map.depthTexture=null),X.map.dispose()),this.type===rr){if(W.isPointLight){Ht("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}X.map=new mn(s.x,s.y,{format:Ki,type:Yn,minFilter:sn,magFilter:sn,generateMipmaps:!1}),X.map.texture.name=W.name+".shadowMap",X.map.depthTexture=new Pi(s.x,s.y,xn),X.map.depthTexture.name=W.name+".shadowMapDepth",X.map.depthTexture.format=oi,X.map.depthTexture.compareFunction=null,X.map.depthTexture.minFilter=Te,X.map.depthTexture.magFilter=Te}else W.isPointLight?(X.map=new da(s.x),X.map.depthTexture=new qr(s.x,jn)):(X.map=new mn(s.x,s.y),X.map.depthTexture=new Pi(s.x,s.y,jn)),X.map.depthTexture.name=W.name+".shadowMap",X.map.depthTexture.format=oi,this.type===ea?(X.map.depthTexture.compareFunction=H?Ru:Eu,X.map.depthTexture.minFilter=sn,X.map.depthTexture.magFilter=sn):(X.map.depthTexture.compareFunction=null,X.map.depthTexture.minFilter=Te,X.map.depthTexture.magFilter=Te);X.camera.updateProjectionMatrix()}X.map.isWebGLCubeRenderTarget!==!0&&(X.map.width!==s.x||X.map.height!==s.y)&&X.map.setSize(s.x,s.y);let $=X.map.isWebGLCubeRenderTarget?6:X.getViewportCount();W.isPointLight!==!0&&X.updateMatrices(W,E);let at=(X.camera.layers.mask&4294967294)!==0?X.camera.layers:E.layers;for(let dt=0;dt<$;dt++){let wt=X.getCamera(dt);if(W.isPointLight){let tt=X.camera,B=X.matrix,Q=W.distance||tt.far;Q!==tt.far&&(tt.far=Q,tt.updateProjectionMatrix()),ha.setFromMatrixPosition(W.matrixWorld),tt.position.copy(ha),Hu.copy(tt.position),Hu.add(bv[dt]),tt.up.copy(Sv[dt]),tt.lookAt(Hu),tt.updateMatrixWorld(),B.makeTranslation(-ha.x,-ha.y,-ha.z),jd.multiplyMatrices(tt.projectionMatrix,tt.matrixWorldInverse),X._frustum.setFromProjectionMatrix(jd,tt.coordinateSystem,tt.reversedDepth)}if(X.map.isWebGLCubeRenderTarget)n.setRenderTarget(X.map,dt),n.clear();else{dt===0&&(n.setRenderTarget(X.map),n.clear());let tt=X.getViewport(dt);a.set(r.x*tt.x,r.y*tt.y,r.x*tt.z,r.y*tt.w),U.viewport(a)}i=X.getFrustum(dt),b(x,E,wt,W,at,this.type)}X.isPointLightShadow!==!0&&this.type===rr&&_(X,E),X.needsUpdate=!1}g=this.type,m.needsUpdate=!1,n.setRenderTarget(D,C,F)};function _(w,x){let E=t.update(v);f.defines.VSM_SAMPLES!==w.blurSamples&&(f.defines.VSM_SAMPLES=w.blurSamples,d.defines.VSM_SAMPLES=w.blurSamples,f.needsUpdate=!0,d.needsUpdate=!0),w.mapPass===null?w.mapPass=new mn(s.x,s.y,{format:Ki,type:Yn}):(w.mapPass.width!==w.map.width||w.mapPass.height!==w.map.height)&&w.mapPass.setSize(w.map.width,w.map.height),f.uniforms.shadow_pass.value=w.map.depthTexture,f.uniforms.resolution.value.set(w.map.width,w.map.height),f.uniforms.radius.value=w.radius,n.setRenderTarget(w.mapPass),n.clear(),n.renderBufferDirect(x,null,E,f,v,null),d.uniforms.shadow_pass.value=w.mapPass.texture,d.uniforms.resolution.value.set(w.map.width,w.map.height),d.uniforms.radius.value=w.radius,n.setRenderTarget(w.map),n.clear(),n.renderBufferDirect(x,null,E,d,v,null)}function T(w,x,E,D){let C=null,F=E.isPointLight===!0?w.customDistanceMaterial:w.customDepthMaterial;if(F!==void 0)C=F;else if(C=E.isPointLight===!0?l:o,n.localClippingEnabled&&x.clipShadows===!0&&Array.isArray(x.clippingPlanes)&&x.clippingPlanes.length!==0||x.displacementMap&&x.displacementScale!==0||x.alphaMap&&x.alphaTest>0||x.map&&x.alphaTest>0||x.alphaToCoverage===!0){let U=C.uuid,L=x.uuid,z=c[U];z===void 0&&(z={},c[U]=z);let O=z[L];O===void 0&&(O=C.clone(),z[L]=O,x.addEventListener("dispose",R)),C=O}if(C.visible=x.visible,C.wireframe=x.wireframe,D===rr?C.side=x.shadowSide!==null?x.shadowSide:x.side:C.side=x.shadowSide!==null?x.shadowSide:h[x.side],C.alphaMap=x.alphaMap,C.alphaTest=x.alphaToCoverage===!0?.5:x.alphaTest,C.map=x.map,C.clipShadows=x.clipShadows,C.clippingPlanes=x.clippingPlanes,C.clipIntersection=x.clipIntersection,C.displacementMap=x.displacementMap,C.displacementScale=x.displacementScale,C.displacementBias=x.displacementBias,C.wireframeLinewidth=x.wireframeLinewidth,C.linewidth=x.linewidth,E.isPointLight===!0&&C.isMeshDistanceMaterial===!0){let U=n.properties.get(C);U.light=E}return C}function b(w,x,E,D,C,F){if(w.visible===!1)return;if(w.layers.test(C)&&(w.isMesh||w.isLine||w.isPoints)&&(w.castShadow||w.receiveShadow&&F===rr)&&(!w.frustumCulled||w.intersectsFrustum(i))){w.modelViewMatrix.multiplyMatrices(E.matrixWorldInverse,w.matrixWorld);let z=t.update(w),O=w.material;if(Array.isArray(O)){let W=z.groups;for(let X=0,q=W.length;X<q;X++){let H=W[X],$=O[H.materialIndex];if($&&$.visible){let at=T(w,$,D,F);w.onBeforeShadow(n,w,x,E,z,at,H),n.renderBufferDirect(E,null,z,at,w,H),w.onAfterShadow(n,w,x,E,z,at,H)}}}else if(O.visible){let W=T(w,O,D,F);w.onBeforeShadow(n,w,x,E,z,W,null),n.renderBufferDirect(E,null,z,W,w,null),w.onAfterShadow(n,w,x,E,z,W,null)}}let L=w.children;for(let z=0,O=L.length;z<O;z++)b(L[z],x,E,D,C,F)}function R(w){w.target.removeEventListener("dispose",R);for(let E in c){let D=c[E],C=w.target.uuid;C in D&&(D[C].dispose(),delete D[C])}}}function Av(n,t){function e(){let N=!1,et=new xe,ct=null,ft=new xe(0,0,0,0);return{setMask:function(vt){ct!==vt&&!N&&(n.colorMask(vt,vt,vt,vt),ct=vt)},setLocked:function(vt){N=vt},setClear:function(vt,Mt,Bt,ut,Zt){Zt===!0&&(vt*=ut,Mt*=ut,Bt*=ut),et.set(vt,Mt,Bt,ut),ft.equals(et)===!1&&(n.clearColor(vt,Mt,Bt,ut),ft.copy(et))},reset:function(){N=!1,ct=null,ft.set(-1,0,0,0)}}}function i(){let N=!1,et=!1,ct=null,ft=null,vt=null;return{setReversed:function(Mt){if(et!==Mt){let Bt=t.get("EXT_clip_control");Mt?Bt.clipControlEXT(Bt.LOWER_LEFT_EXT,Bt.ZERO_TO_ONE_EXT):Bt.clipControlEXT(Bt.LOWER_LEFT_EXT,Bt.NEGATIVE_ONE_TO_ONE_EXT),et=Mt;let ut=vt;vt=null,this.setClear(ut)}},getReversed:function(){return et},setTest:function(Mt){Mt?rt(n.DEPTH_TEST):Tt(n.DEPTH_TEST)},setMask:function(Mt){ct!==Mt&&!N&&(n.depthMask(Mt),ct=Mt)},setFunc:function(Mt){if(et&&(Mt=bd[Mt]),ft!==Mt){switch(Mt){case xo:n.depthFunc(n.NEVER);break;case _o:n.depthFunc(n.ALWAYS);break;case yo:n.depthFunc(n.LESS);break;case Qs:n.depthFunc(n.LEQUAL);break;case vo:n.depthFunc(n.EQUAL);break;case Mo:n.depthFunc(n.GEQUAL);break;case bo:n.depthFunc(n.GREATER);break;case So:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}ft=Mt}},setLocked:function(Mt){N=Mt},setClear:function(Mt){vt!==Mt&&(vt=Mt,et&&(Mt=1-Mt),n.clearDepth(Mt))},reset:function(){N=!1,ct=null,ft=null,vt=null,et=!1}}}function s(){let N=!1,et=null,ct=null,ft=null,vt=null,Mt=null,Bt=null,ut=null,Zt=null;return{setTest:function(Dt){N||(Dt?rt(n.STENCIL_TEST):Tt(n.STENCIL_TEST))},setMask:function(Dt){et!==Dt&&!N&&(n.stencilMask(Dt),et=Dt)},setFunc:function(Dt,bt,$t){(ct!==Dt||ft!==bt||vt!==$t)&&(n.stencilFunc(Dt,bt,$t),ct=Dt,ft=bt,vt=$t)},setOp:function(Dt,bt,$t){(Mt!==Dt||Bt!==bt||ut!==$t)&&(n.stencilOp(Dt,bt,$t),Mt=Dt,Bt=bt,ut=$t)},setLocked:function(Dt){N=Dt},setClear:function(Dt){Zt!==Dt&&(n.clearStencil(Dt),Zt=Dt)},reset:function(){N=!1,et=null,ct=null,ft=null,vt=null,Mt=null,Bt=null,ut=null,Zt=null}}}let r=new e,a=new i,o=new s,l={},c=new WeakMap,u={},h={},f={},d=new WeakMap,p=[],v=null,m=!1,g=null,_=null,T=null,b=null,R=null,w=null,x=null,E=new Lt(0,0,0),D=0,C=!1,F=null,U=null,L=null,z=null,O=null,W=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),X=!1,q=0,H=n.getParameter(n.VERSION);H.indexOf("WebGL")!==-1?(q=parseFloat(/^WebGL (\d)/.exec(H)[1]),X=q>=1):H.indexOf("OpenGL ES")!==-1&&(q=parseFloat(/^OpenGL ES (\d)/.exec(H)[1]),X=q>=2);let $=null,at={},dt=n.getParameter(n.SCISSOR_BOX),wt=n.getParameter(n.VIEWPORT),tt=new xe().fromArray(dt),B=new xe().fromArray(wt);function Q(N,et,ct,ft){let vt=new Uint8Array(4),Mt=n.createTexture();n.bindTexture(N,Mt),n.texParameteri(N,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(N,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let Bt=0;Bt<ct;Bt++)N===n.TEXTURE_3D||N===n.TEXTURE_2D_ARRAY?n.texImage3D(et,0,n.RGBA,1,1,ft,0,n.RGBA,n.UNSIGNED_BYTE,vt):n.texImage2D(et+Bt,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,vt);return Mt}let ot={};ot[n.TEXTURE_2D]=Q(n.TEXTURE_2D,n.TEXTURE_2D,1),ot[n.TEXTURE_CUBE_MAP]=Q(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),ot[n.TEXTURE_2D_ARRAY]=Q(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),ot[n.TEXTURE_3D]=Q(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),rt(n.DEPTH_TEST),a.setFunc(Qs),be(!1),kn(au),rt(n.CULL_FACE),Ee(gs);function rt(N){u[N]!==!0&&(n.enable(N),u[N]=!0)}function Tt(N){u[N]!==!1&&(n.disable(N),u[N]=!1)}function Jt(N,et){return N===n.FRAMEBUFFER?f[n.DRAW_FRAMEBUFFER]===et&&f[n.READ_FRAMEBUFFER]===et?!1:(n.bindFramebuffer(n.FRAMEBUFFER,et),f[n.DRAW_FRAMEBUFFER]=et,f[n.READ_FRAMEBUFFER]=et,!0):f[N]===et?!1:(n.bindFramebuffer(N,et),f[N]=et,!0)}function Pt(N){return N===n.FRAMEBUFFER&&(N=n.DRAW_FRAMEBUFFER),f[N]||null}function re(N,et){let ct=p,ft=!1;if(N){ct=d.get(et),ct===void 0&&(ct=[],d.set(et,ct));let vt=N.textures;if(ct.length!==vt.length||ct[0]!==n.COLOR_ATTACHMENT0){for(let Mt=0,Bt=vt.length;Mt<Bt;Mt++)ct[Mt]=n.COLOR_ATTACHMENT0+Mt;ct.length=vt.length,ft=!0}}else ct[0]!==n.BACK&&(ct[0]=n.BACK,ft=!0);ft&&n.drawBuffers(ct)}function fe(N){return v!==N?(n.useProgram(N),v=N,!0):!1}let ee={[xs]:n.FUNC_ADD,[Wf]:n.FUNC_SUBTRACT,[Xf]:n.FUNC_REVERSE_SUBTRACT};ee[qf]=n.MIN,ee[jf]=n.MAX;let He={[Yf]:n.ZERO,[Zf]:n.ONE,[Jf]:n.SRC_COLOR,[uu]:n.SRC_ALPHA,[nd]:n.SRC_ALPHA_SATURATE,[td]:n.DST_COLOR,[Kf]:n.DST_ALPHA,[$f]:n.ONE_MINUS_SRC_COLOR,[hu]:n.ONE_MINUS_SRC_ALPHA,[ed]:n.ONE_MINUS_DST_COLOR,[Qf]:n.ONE_MINUS_DST_ALPHA,[id]:n.CONSTANT_COLOR,[sd]:n.ONE_MINUS_CONSTANT_COLOR,[rd]:n.CONSTANT_ALPHA,[ad]:n.ONE_MINUS_CONSTANT_ALPHA};function Ee(N,et,ct,ft,vt,Mt,Bt,ut,Zt,Dt){if(N===gs){m===!0&&(Tt(n.BLEND),m=!1);return}if(m===!1&&(rt(n.BLEND),m=!0),N!==Hf){if(N!==g||Dt!==C){if((_!==xs||R!==xs)&&(n.blendEquation(n.FUNC_ADD),_=xs,R=xs),Dt)switch(N){case ar:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case ou:n.blendFunc(n.ONE,n.ONE);break;case lu:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case cu:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:Gt("WebGLState: Invalid blending: ",N);break}else switch(N){case ar:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case ou:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case lu:Gt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case cu:Gt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Gt("WebGLState: Invalid blending: ",N);break}T=null,b=null,w=null,x=null,E.set(0,0,0),D=0,g=N,C=Dt}return}vt=vt||et,Mt=Mt||ct,Bt=Bt||ft,(et!==_||vt!==R)&&(n.blendEquationSeparate(ee[et],ee[vt]),_=et,R=vt),(ct!==T||ft!==b||Mt!==w||Bt!==x)&&(n.blendFuncSeparate(He[ct],He[ft],He[Mt],He[Bt]),T=ct,b=ft,w=Mt,x=Bt),(ut.equals(E)===!1||Zt!==D)&&(n.blendColor(ut.r,ut.g,ut.b,Zt),E.copy(ut),D=Zt),g=N,C=!1}function yn(N,et){N.side===un?Tt(n.CULL_FACE):rt(n.CULL_FACE);let ct=N.side===Fe;et&&(ct=!ct),be(ct),N.blending===ar&&N.transparent===!1?Ee(gs):Ee(N.blending,N.blendEquation,N.blendSrc,N.blendDst,N.blendEquationAlpha,N.blendSrcAlpha,N.blendDstAlpha,N.blendColor,N.blendAlpha,N.premultipliedAlpha),a.setFunc(N.depthFunc),a.setTest(N.depthTest),a.setMask(N.depthWrite),r.setMask(N.colorWrite);let ft=N.stencilWrite;o.setTest(ft),ft&&(o.setMask(N.stencilWriteMask),o.setFunc(N.stencilFunc,N.stencilRef,N.stencilFuncMask),o.setOp(N.stencilFail,N.stencilZFail,N.stencilZPass)),fn(N.polygonOffset,N.polygonOffsetFactor,N.polygonOffsetUnits),N.alphaToCoverage===!0?rt(n.SAMPLE_ALPHA_TO_COVERAGE):Tt(n.SAMPLE_ALPHA_TO_COVERAGE)}function be(N){F!==N&&(N?n.frontFace(n.CW):n.frontFace(n.CCW),F=N)}function kn(N){N!==Bf?(rt(n.CULL_FACE),N!==U&&(N===au?n.cullFace(n.BACK):N===Gf?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):Tt(n.CULL_FACE),U=N}function We(N){N!==L&&(X&&n.lineWidth(N),L=N)}function fn(N,et,ct){N?(rt(n.POLYGON_OFFSET_FILL),(z!==et||O!==ct)&&(z=et,O=ct,a.getReversed()&&(et=-et,ct=-ct),n.polygonOffset(et,ct))):Tt(n.POLYGON_OFFSET_FILL)}function vn(N){N?rt(n.SCISSOR_TEST):Tt(n.SCISSOR_TEST)}function Mn(N){N===void 0&&(N=n.TEXTURE0+W-1),$!==N&&(n.activeTexture(N),$=N)}function V(N,et,ct){ct===void 0&&($===null?ct=n.TEXTURE0+W-1:ct=$);let ft=at[ct];ft===void 0&&(ft={type:void 0,texture:void 0},at[ct]=ft),(ft.type!==N||ft.texture!==et)&&($!==ct&&(n.activeTexture(ct),$=ct),n.bindTexture(N,et||ot[N]),ft.type=N,ft.texture=et)}function bn(){let N=at[$];N!==void 0&&N.type!==void 0&&(n.bindTexture(N.type,null),N.type=void 0,N.texture=void 0)}function Se(){try{n.compressedTexImage2D(...arguments)}catch(N){Gt("WebGLState:",N)}}function we(){try{n.compressedTexImage3D(...arguments)}catch(N){Gt("WebGLState:",N)}}function gt(){try{n.texSubImage2D(...arguments)}catch(N){Gt("WebGLState:",N)}}function Ne(){try{n.texSubImage3D(...arguments)}catch(N){Gt("WebGLState:",N)}}function Ot(){try{n.compressedTexSubImage2D(...arguments)}catch(N){Gt("WebGLState:",N)}}function Xt(){try{n.compressedTexSubImage3D(...arguments)}catch(N){Gt("WebGLState:",N)}}function P(){try{n.texStorage2D(...arguments)}catch(N){Gt("WebGLState:",N)}}function S(){try{n.texStorage3D(...arguments)}catch(N){Gt("WebGLState:",N)}}function Y(){try{n.texImage2D(...arguments)}catch(N){Gt("WebGLState:",N)}}function lt(){try{n.texImage3D(...arguments)}catch(N){Gt("WebGLState:",N)}}function st(N){return h[N]!==void 0?h[N]:n.getParameter(N)}function pt(N,et){h[N]!==et&&(n.pixelStorei(N,et),h[N]=et)}function xt(N){tt.equals(N)===!1&&(n.scissor(N.x,N.y,N.z,N.w),tt.copy(N))}function nt(N){B.equals(N)===!1&&(n.viewport(N.x,N.y,N.z,N.w),B.copy(N))}function it(N,et){let ct=c.get(et);ct===void 0&&(ct=new WeakMap,c.set(et,ct));let ft=ct.get(N);ft===void 0&&(ft=n.getUniformBlockIndex(et,N.name),n.uniformBlockBinding(et,ft,ft),ct.set(N,ft))}function mt(N,et,ct){let vt=c.get(et).get(N);l[vt]!==ct&&(n.bindBufferBase(n.UNIFORM_BUFFER,vt,ct),l[vt]=ct)}function Et(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),a.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),n.pixelStorei(n.PACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!1),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,n.BROWSER_DEFAULT_WEBGL),n.pixelStorei(n.PACK_ROW_LENGTH,0),n.pixelStorei(n.PACK_SKIP_PIXELS,0),n.pixelStorei(n.PACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_ROW_LENGTH,0),n.pixelStorei(n.UNPACK_IMAGE_HEIGHT,0),n.pixelStorei(n.UNPACK_SKIP_PIXELS,0),n.pixelStorei(n.UNPACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_SKIP_IMAGES,0),u={},h={},$=null,at={},f={},l={},d=new WeakMap,p=[],v=null,m=!1,g=null,_=null,T=null,b=null,R=null,w=null,x=null,E=new Lt(0,0,0),D=0,C=!1,F=null,U=null,L=null,z=null,O=null,tt.set(0,0,n.canvas.width,n.canvas.height),B.set(0,0,n.canvas.width,n.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:rt,disable:Tt,bindFramebuffer:Jt,getBoundFramebuffer:Pt,drawBuffers:re,useProgram:fe,setBlending:Ee,setMaterial:yn,setFlipSided:be,setCullFace:kn,setLineWidth:We,setPolygonOffset:fn,setScissorTest:vn,activeTexture:Mn,bindTexture:V,unbindTexture:bn,compressedTexImage2D:Se,compressedTexImage3D:we,texImage2D:Y,texImage3D:lt,pixelStorei:pt,getParameter:st,updateUBOMapping:it,uniformBlockBinding:mt,texStorage2D:P,texStorage3D:S,texSubImage2D:gt,texSubImage3D:Ne,compressedTexSubImage2D:Ot,compressedTexSubImage3D:Xt,scissor:xt,viewport:nt,reset:Et}}function Tv(n,t,e,i,s,r,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator=="undefined"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new jt,u=new WeakMap,h=new Set,f,d=new WeakMap,p=new Set,v=new FinalizationRegistry(P=>p.delete(P)),m=!1;try{m=typeof OffscreenCanvas!="undefined"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(P,S){return m?new OffscreenCanvas(P,S):Dr("canvas")}function _(P,S,Y){let lt=1,st=Xt(P);if((st.width>Y||st.height>Y)&&(lt=Y/Math.max(st.width,st.height)),lt<1)if(typeof HTMLImageElement!="undefined"&&P instanceof HTMLImageElement||typeof HTMLCanvasElement!="undefined"&&P instanceof HTMLCanvasElement||typeof ImageBitmap!="undefined"&&P instanceof ImageBitmap||typeof VideoFrame!="undefined"&&P instanceof VideoFrame){let pt=Math.floor(lt*st.width),xt=Math.floor(lt*st.height);f===void 0&&(f=g(pt,xt));let nt=S?g(pt,xt):f;return nt.width=pt,nt.height=xt,nt.getContext("2d").drawImage(P,0,0,pt,xt),Ht("WebGLRenderer: Texture has been resized from ("+st.width+"x"+st.height+") to ("+pt+"x"+xt+")."),nt}else return"data"in P&&Ht("WebGLRenderer: Image in DataTexture is too big ("+st.width+"x"+st.height+")."),P;return P}function T(P){return P.type===xn&&(t.has("OES_texture_float_linear")===!1||t.has("EXT_color_buffer_float")===!1)?!1:P.generateMipmaps}function b(P){n.generateMipmap(P)}function R(P){return P.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:P.isWebGL3DRenderTarget?n.TEXTURE_3D:P.isWebGLArrayRenderTarget||P.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function w(P,S,Y,lt,st,pt=!1){if(P!==null){if(n[P]!==void 0)return n[P];Ht("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+P+"'")}let xt;lt&&(xt=t.get("EXT_texture_norm16"),xt||Ht("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let nt=S;if(S===n.RED&&(Y===n.FLOAT&&(nt=n.R32F),Y===n.HALF_FLOAT&&(nt=n.R16F),Y===n.UNSIGNED_BYTE&&(nt=n.R8),Y===n.UNSIGNED_SHORT&&xt&&(nt=xt.R16_EXT),Y===n.SHORT&&xt&&(nt=xt.R16_SNORM_EXT)),S===n.RED_INTEGER&&(Y===n.UNSIGNED_BYTE&&(nt=n.R8UI),Y===n.UNSIGNED_SHORT&&(nt=n.R16UI),Y===n.UNSIGNED_INT&&(nt=n.R32UI),Y===n.BYTE&&(nt=n.R8I),Y===n.SHORT&&(nt=n.R16I),Y===n.INT&&(nt=n.R32I)),S===n.RG&&(Y===n.FLOAT&&(nt=n.RG32F),Y===n.HALF_FLOAT&&(nt=n.RG16F),Y===n.UNSIGNED_BYTE&&(nt=n.RG8),Y===n.UNSIGNED_SHORT&&xt&&(nt=xt.RG16_EXT),Y===n.SHORT&&xt&&(nt=xt.RG16_SNORM_EXT)),S===n.RG_INTEGER&&(Y===n.UNSIGNED_BYTE&&(nt=n.RG8UI),Y===n.UNSIGNED_SHORT&&(nt=n.RG16UI),Y===n.UNSIGNED_INT&&(nt=n.RG32UI),Y===n.BYTE&&(nt=n.RG8I),Y===n.SHORT&&(nt=n.RG16I),Y===n.INT&&(nt=n.RG32I)),S===n.RGB_INTEGER&&(Y===n.UNSIGNED_BYTE&&(nt=n.RGB8UI),Y===n.UNSIGNED_SHORT&&(nt=n.RGB16UI),Y===n.UNSIGNED_INT&&(nt=n.RGB32UI),Y===n.BYTE&&(nt=n.RGB8I),Y===n.SHORT&&(nt=n.RGB16I),Y===n.INT&&(nt=n.RGB32I)),S===n.RGBA_INTEGER&&(Y===n.UNSIGNED_BYTE&&(nt=n.RGBA8UI),Y===n.UNSIGNED_SHORT&&(nt=n.RGBA16UI),Y===n.UNSIGNED_INT&&(nt=n.RGBA32UI),Y===n.BYTE&&(nt=n.RGBA8I),Y===n.SHORT&&(nt=n.RGBA16I),Y===n.INT&&(nt=n.RGBA32I)),S===n.RGB&&(Y===n.UNSIGNED_SHORT&&xt&&(nt=xt.RGB16_EXT),Y===n.SHORT&&xt&&(nt=xt.RGB16_SNORM_EXT),Y===n.UNSIGNED_INT_5_9_9_9_REV&&(nt=n.RGB9_E5),Y===n.UNSIGNED_INT_10F_11F_11F_REV&&(nt=n.R11F_G11F_B10F)),S===n.RGBA){let it=pt?kr:ie.getTransfer(st);Y===n.FLOAT&&(nt=n.RGBA32F),Y===n.HALF_FLOAT&&(nt=n.RGBA16F),Y===n.UNSIGNED_BYTE&&(nt=it===ce?n.SRGB8_ALPHA8:n.RGBA8),Y===n.UNSIGNED_SHORT&&xt&&(nt=xt.RGBA16_EXT),Y===n.SHORT&&xt&&(nt=xt.RGBA16_SNORM_EXT),Y===n.UNSIGNED_SHORT_4_4_4_4&&(nt=n.RGBA4),Y===n.UNSIGNED_SHORT_5_5_5_1&&(nt=n.RGB5_A1)}return(nt===n.R16F||nt===n.R32F||nt===n.RG16F||nt===n.RG32F||nt===n.RGBA16F||nt===n.RGBA32F)&&t.get("EXT_color_buffer_float"),nt}function x(P,S){let Y;return P?S===null||S===jn||S===ys?Y=n.DEPTH24_STENCIL8:S===xn?Y=n.DEPTH32F_STENCIL8:S===or&&(Y=n.DEPTH24_STENCIL8,Ht("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):S===null||S===jn||S===ys?Y=n.DEPTH_COMPONENT24:S===xn?Y=n.DEPTH_COMPONENT32F:S===or&&(Y=n.DEPTH_COMPONENT16),Y}function E(P,S){return T(P)===!0||P.isFramebufferTexture&&P.minFilter!==Te&&P.minFilter!==sn?Math.log2(Math.max(S.width,S.height))+1:P.mipmaps.length>0?P.mipmaps.length:P.isCompressedTexture&&Array.isArray(P.image)?S.mipmaps.length:1}function D(P){let S=new WeakRef(P);i.get(P).__ref=S,p.add(S),v.register(P,S,S)}function C(P){let S=i.get(P).__ref;S!==void 0&&(p.delete(S),v.unregister(S))}function F(P){L(P.target)}function U(P){z(P.target)}function L(P){P.removeEventListener("dispose",F),C(P),W(P),P.isVideoTexture&&u.delete(P),P.isHTMLTexture&&h.delete(P)}function z(P){P.removeEventListener("dispose",U),C(P),q(P)}function O(){for(let P of p){let S=P.deref();S!==void 0&&(S.isRenderTarget===!0?z(S):L(S))}p.clear(),h.clear()}function W(P){let S=i.get(P);if(S.__webglInit===void 0)return;let Y=P.source,lt=d.get(Y);if(lt){let st=lt[S.__cacheKey];st.usedTimes--,st.usedTimes===0&&X(P),Object.keys(lt).length===0&&d.delete(Y)}i.remove(P)}function X(P){let S=i.get(P);n.deleteTexture(S.__webglTexture);let Y=P.source,lt=d.get(Y);delete lt[S.__cacheKey],a.memory.textures--}function q(P){let S=i.get(P);S.__depthDisposeCallback&&S.__depthDisposeCallback();let Y=P.depthTexture;if(Y&&Y.renderTarget===P&&L(Y),P.isWebGLCubeRenderTarget)for(let st=0;st<6;st++){if(Array.isArray(S.__webglFramebuffer[st]))for(let pt=0;pt<S.__webglFramebuffer[st].length;pt++)n.deleteFramebuffer(S.__webglFramebuffer[st][pt]);else n.deleteFramebuffer(S.__webglFramebuffer[st]);S.__webglDepthbuffer&&n.deleteRenderbuffer(S.__webglDepthbuffer[st])}else{if(Array.isArray(S.__webglFramebuffer))for(let st=0;st<S.__webglFramebuffer.length;st++)n.deleteFramebuffer(S.__webglFramebuffer[st]);else n.deleteFramebuffer(S.__webglFramebuffer);if(S.__webglDepthbuffer&&n.deleteRenderbuffer(S.__webglDepthbuffer),S.__webglMultisampledFramebuffer&&n.deleteFramebuffer(S.__webglMultisampledFramebuffer),S.__webglColorRenderbuffer)for(let st=0;st<S.__webglColorRenderbuffer.length;st++)S.__webglColorRenderbuffer[st]&&n.deleteRenderbuffer(S.__webglColorRenderbuffer[st]);S.__webglDepthRenderbuffer&&n.deleteRenderbuffer(S.__webglDepthRenderbuffer)}let lt=P.textures;for(let st=0,pt=lt.length;st<pt;st++){let xt=i.get(lt[st]);xt.__webglTexture&&(n.deleteTexture(xt.__webglTexture),a.memory.textures--),i.remove(lt[st])}i.remove(P)}let H=0;function $(){H=0}function at(){return H}function dt(P){H=P}function wt(){let P=H;return P>=s.maxTextures&&Ht("WebGLTextures: Trying to use "+(P+1)+" texture units while this GPU supports only "+s.maxTextures),H+=1,P}function tt(P){let S=[];return S.push(P.wrapS),S.push(P.wrapT),S.push(P.wrapR||0),S.push(P.magFilter),S.push(P.minFilter),S.push(P.anisotropy),S.push(P.internalFormat),S.push(P.format),S.push(P.type),S.push(P.generateMipmaps),S.push(P.mipmapsAutoUpdate),S.push(P.premultiplyAlpha),S.push(P.flipY),S.push(P.unpackAlignment),S.push(P.colorSpace),S.join()}function B(P,S){let Y=i.get(P);if(P.isVideoTexture&&Ne(P),P.isRenderTargetTexture===!1&&P.isExternalTexture!==!0&&P.version>0&&Y.__version!==P.version){let lt=P.image;if(lt===null)Ht("WebGLRenderer: Texture marked for update but no image data found.");else if(lt.complete===!1)Ht("WebGLRenderer: Texture marked for update but image is incomplete");else{Ee(Y,P,S);return}}else P.isExternalTexture&&(Y.__webglTexture=P.sourceTexture?P.sourceTexture:null);e.bindTexture(n.TEXTURE_2D,Y.__webglTexture,n.TEXTURE0+S)}function Q(P,S){let Y=i.get(P);if(P.isRenderTargetTexture===!1&&P.version>0&&Y.__version!==P.version){Ee(Y,P,S);return}else P.isExternalTexture&&(Y.__webglTexture=P.sourceTexture?P.sourceTexture:null);e.bindTexture(n.TEXTURE_2D_ARRAY,Y.__webglTexture,n.TEXTURE0+S)}function ot(P,S){let Y=i.get(P);if(P.isRenderTargetTexture===!1&&P.version>0&&Y.__version!==P.version){Ee(Y,P,S);return}e.bindTexture(n.TEXTURE_3D,Y.__webglTexture,n.TEXTURE0+S)}function rt(P,S){let Y=i.get(P);if(P.version>0&&Y.__version!==P.version){yn(Y,P,S);return}e.bindTexture(n.TEXTURE_CUBE_MAP,Y.__webglTexture,n.TEXTURE0+S)}let Tt={[wo]:n.REPEAT,[ri]:n.CLAMP_TO_EDGE,[Ao]:n.MIRRORED_REPEAT},Jt={[Te]:n.NEAREST,[Jo]:n.NEAREST_MIPMAP_NEAREST,[vu]:n.NEAREST_MIPMAP_LINEAR,[sn]:n.LINEAR,[cd]:n.LINEAR_MIPMAP_NEAREST,[_s]:n.LINEAR_MIPMAP_LINEAR},Pt={[dd]:n.NEVER,[Cu]:n.ALWAYS,[pd]:n.LESS,[Eu]:n.LEQUAL,[md]:n.EQUAL,[Ru]:n.GEQUAL,[gd]:n.GREATER,[xd]:n.NOTEQUAL};function re(P,S){let Y=S.magFilter,lt=S.minFilter;if(S.type===xn&&S.format!==oi&&S.format!==fi&&t.has("OES_texture_float_linear")===!1&&((Y!==Te||lt!==Te&&lt!==Jo)&&ai("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),Y=Te,lt=lt!==Te&&lt!==sn&&S.mipmaps.length>0?Jo:Te),n.texParameteri(P,n.TEXTURE_WRAP_S,Tt[S.wrapS]),n.texParameteri(P,n.TEXTURE_WRAP_T,Tt[S.wrapT]),(P===n.TEXTURE_3D||P===n.TEXTURE_2D_ARRAY)&&n.texParameteri(P,n.TEXTURE_WRAP_R,Tt[S.wrapR]),n.texParameteri(P,n.TEXTURE_MAG_FILTER,Jt[Y]),n.texParameteri(P,n.TEXTURE_MIN_FILTER,Jt[lt]),S.compareFunction&&(n.texParameteri(P,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(P,n.TEXTURE_COMPARE_FUNC,Pt[S.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(S.magFilter===Te||S.minFilter!==vu&&S.minFilter!==_s||S.type===xn&&t.has("OES_texture_float_linear")===!1)return;if(S.anisotropy>1||i.get(S).__currentAnisotropy){let st=t.get("EXT_texture_filter_anisotropic");n.texParameterf(P,st.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(S.anisotropy,s.getMaxAnisotropy())),i.get(S).__currentAnisotropy=S.anisotropy}}}function fe(P,S){let Y=!1;P.__webglInit===void 0&&(P.__webglInit=!0,S.addEventListener("dispose",F),D(S));let lt=S.source,st=d.get(lt);st===void 0&&(st={},d.set(lt,st));let pt=tt(S);if(pt!==P.__cacheKey){st[pt]===void 0&&(st[pt]={texture:n.createTexture(),usedTimes:0},a.memory.textures++,Y=!0),st[pt].usedTimes++;let xt=st[P.__cacheKey];xt!==void 0&&(st[P.__cacheKey].usedTimes--,xt.usedTimes===0&&X(S)),P.__cacheKey=pt,P.__webglTexture=st[pt].texture}return Y}function ee(P,S,Y){return Math.floor(Math.floor(P/Y)/S)}function He(P,S,Y,lt){let pt=P.updateRanges;if(pt.length===0)e.texSubImage2D(n.TEXTURE_2D,0,0,0,S.width,S.height,Y,lt,S.data);else{pt.sort((Et,N)=>Et.start-N.start);let xt=0;for(let Et=1;Et<pt.length;Et++){let N=pt[xt],et=pt[Et],ct=N.start+N.count,ft=ee(et.start,S.width,4),vt=ee(N.start,S.width,4);et.start<=ct+1&&ft===vt&&ee(et.start+et.count-1,S.width,4)===ft?N.count=Math.max(N.count,et.start+et.count-N.start):(++xt,pt[xt]=et)}pt.length=xt+1;let nt=e.getParameter(n.UNPACK_ROW_LENGTH),it=e.getParameter(n.UNPACK_SKIP_PIXELS),mt=e.getParameter(n.UNPACK_SKIP_ROWS);e.pixelStorei(n.UNPACK_ROW_LENGTH,S.width);for(let Et=0,N=pt.length;Et<N;Et++){let et=pt[Et],ct=Math.floor(et.start/4),ft=Math.ceil(et.count/4),vt=ct%S.width,Mt=Math.floor(ct/S.width),Bt=ft,ut=1;e.pixelStorei(n.UNPACK_SKIP_PIXELS,vt),e.pixelStorei(n.UNPACK_SKIP_ROWS,Mt),e.texSubImage2D(n.TEXTURE_2D,0,vt,Mt,Bt,ut,Y,lt,S.data)}P.clearUpdateRanges(),e.pixelStorei(n.UNPACK_ROW_LENGTH,nt),e.pixelStorei(n.UNPACK_SKIP_PIXELS,it),e.pixelStorei(n.UNPACK_SKIP_ROWS,mt)}}function Ee(P,S,Y){let lt=n.TEXTURE_2D;(S.isDataArrayTexture||S.isCompressedArrayTexture)&&(lt=n.TEXTURE_2D_ARRAY),S.isData3DTexture&&(lt=n.TEXTURE_3D);let st=fe(P,S),pt=S.source;e.bindTexture(lt,P.__webglTexture,n.TEXTURE0+Y);let xt=i.get(pt);if(pt.version!==xt.__version||st===!0){if(e.activeTexture(n.TEXTURE0+Y),(typeof ImageBitmap!="undefined"&&S.image instanceof ImageBitmap)===!1){let ut=ie.getPrimaries(ie.workingColorSpace),Zt=S.colorSpace===Di?null:ie.getPrimaries(S.colorSpace),Dt=S.colorSpace===Di||ut===Zt?n.NONE:n.BROWSER_DEFAULT_WEBGL;e.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,S.flipY),e.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),e.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Dt)}e.pixelStorei(n.UNPACK_ALIGNMENT,S.unpackAlignment);let it=_(S.image,!1,s.maxTextureSize);it=Ot(S,it);let mt=r.convert(S.format,S.colorSpace),Et=r.convert(S.type),N=w(S.internalFormat,mt,Et,S.normalized,S.colorSpace,S.isVideoTexture);re(lt,S);let et,ct=S.mipmaps,ft=S.isVideoTexture!==!0,vt=xt.__version===void 0||st===!0,Mt=pt.dataReady,Bt=E(S,it);if(S.isDepthTexture)N=x(S.format===fi,S.type),vt&&(ft?e.texStorage2D(n.TEXTURE_2D,1,N,it.width,it.height):e.texImage2D(n.TEXTURE_2D,0,N,it.width,it.height,0,mt,Et,null));else if(S.isDataTexture)if(ct.length>0){ft&&vt&&e.texStorage2D(n.TEXTURE_2D,Bt,N,ct[0].width,ct[0].height);for(let ut=0,Zt=ct.length;ut<Zt;ut++)et=ct[ut],ft?Mt&&e.texSubImage2D(n.TEXTURE_2D,ut,0,0,et.width,et.height,mt,Et,et.data):e.texImage2D(n.TEXTURE_2D,ut,N,et.width,et.height,0,mt,Et,et.data);S.generateMipmaps=!1}else ft?(vt&&e.texStorage2D(n.TEXTURE_2D,Bt,N,it.width,it.height),Mt&&He(S,it,mt,Et)):e.texImage2D(n.TEXTURE_2D,0,N,it.width,it.height,0,mt,Et,it.data);else if(S.isCompressedTexture)if(S.isCompressedArrayTexture){ft&&vt&&e.texStorage3D(n.TEXTURE_2D_ARRAY,Bt,N,ct[0].width,ct[0].height,it.depth);for(let ut=0,Zt=ct.length;ut<Zt;ut++)if(et=ct[ut],S.format!==Zn)if(mt!==null)if(ft){if(Mt)if(S.layerUpdates.size>0){let Dt=Uu(et.width,et.height,S.format,S.type);for(let bt of S.layerUpdates){let $t=et.data.subarray(bt*Dt/et.data.BYTES_PER_ELEMENT,(bt+1)*Dt/et.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,ut,0,0,bt,et.width,et.height,1,mt,$t)}}else e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,ut,0,0,0,et.width,et.height,it.depth,mt,et.data)}else e.compressedTexImage3D(n.TEXTURE_2D_ARRAY,ut,N,et.width,et.height,it.depth,0,et.data,0,0);else Ht("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ft?Mt&&e.texSubImage3D(n.TEXTURE_2D_ARRAY,ut,0,0,0,et.width,et.height,it.depth,mt,Et,et.data):e.texImage3D(n.TEXTURE_2D_ARRAY,ut,N,et.width,et.height,it.depth,0,mt,Et,et.data);S.layerUpdates.size>0&&S.clearLayerUpdates()}else{ft&&vt&&e.texStorage2D(n.TEXTURE_2D,Bt,N,ct[0].width,ct[0].height);for(let ut=0,Zt=ct.length;ut<Zt;ut++)et=ct[ut],S.format!==Zn?mt!==null?ft?Mt&&e.compressedTexSubImage2D(n.TEXTURE_2D,ut,0,0,et.width,et.height,mt,et.data):e.compressedTexImage2D(n.TEXTURE_2D,ut,N,et.width,et.height,0,et.data):Ht("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ft?Mt&&e.texSubImage2D(n.TEXTURE_2D,ut,0,0,et.width,et.height,mt,Et,et.data):e.texImage2D(n.TEXTURE_2D,ut,N,et.width,et.height,0,mt,Et,et.data)}else if(S.isDataArrayTexture)if(ft){if(vt&&e.texStorage3D(n.TEXTURE_2D_ARRAY,Bt,N,it.width,it.height,it.depth),Mt)if(S.layerUpdates.size>0){let ut=Uu(it.width,it.height,S.format,S.type);for(let Zt of S.layerUpdates){let Dt=it.data.subarray(Zt*ut/it.data.BYTES_PER_ELEMENT,(Zt+1)*ut/it.data.BYTES_PER_ELEMENT);e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,Zt,it.width,it.height,1,mt,Et,Dt)}S.clearLayerUpdates()}else e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,it.width,it.height,it.depth,mt,Et,it.data)}else e.texImage3D(n.TEXTURE_2D_ARRAY,0,N,it.width,it.height,it.depth,0,mt,Et,it.data);else if(S.isData3DTexture)ft?(vt&&e.texStorage3D(n.TEXTURE_3D,Bt,N,it.width,it.height,it.depth),Mt&&e.texSubImage3D(n.TEXTURE_3D,0,0,0,0,it.width,it.height,it.depth,mt,Et,it.data)):e.texImage3D(n.TEXTURE_3D,0,N,it.width,it.height,it.depth,0,mt,Et,it.data);else if(S.isFramebufferTexture){if(vt)if(ft)e.texStorage2D(n.TEXTURE_2D,Bt,N,it.width,it.height);else{let ut=it.width,Zt=it.height;for(let Dt=0;Dt<Bt;Dt++)e.texImage2D(n.TEXTURE_2D,Dt,N,ut,Zt,0,mt,Et,null),ut>>=1,Zt>>=1}}else if(S.isHTMLTexture){if(typeof n.texElementSubImage2D=="function"){let ut=n.canvas;if(ut.getAttribute("content")!=="drawable"&&ut.setAttribute("content","drawable"),it.hasAttribute("drawable")||it.setAttribute("drawable",""),it.parentNode!==ut){ut.appendChild(it),h.add(S),ut.onpaint=$t=>{let Ie=$t.changedElements;for(let Dn of h)Ie.includes(Dn.image)&&(Dn.needsUpdate=!0)},ut.requestPaint();return}let Zt;try{Zt=ut.getElementImageDefaultSize(it)}catch($t){if($t.name!=="InvalidStateError")throw $t;ut.requestPaint();return}let Dt=Math.ceil(Zt.width),bt=Math.ceil(Zt.height);if(Dt===0||bt===0)return;(vt||P.__width!==Dt||P.__height!==bt)&&(e.texImage2D(n.TEXTURE_2D,0,n.RGBA8,Dt,bt,0,n.RGBA,n.UNSIGNED_BYTE,null),P.__width=Dt,P.__height=bt),n.texElementSubImage2D(n.TEXTURE_2D,0,0,0,it,{width:Dt,height:bt}),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE)}}else if(ct.length>0){if(ft&&vt){let ut=Xt(ct[0]);e.texStorage2D(n.TEXTURE_2D,Bt,N,ut.width,ut.height)}for(let ut=0,Zt=ct.length;ut<Zt;ut++)et=ct[ut],ft?Mt&&e.texSubImage2D(n.TEXTURE_2D,ut,0,0,mt,Et,et):e.texImage2D(n.TEXTURE_2D,ut,N,mt,Et,et);S.generateMipmaps=!1}else if(ft){if(vt){let ut=Xt(it);e.texStorage2D(n.TEXTURE_2D,Bt,N,ut.width,ut.height)}Mt&&e.texSubImage2D(n.TEXTURE_2D,0,0,0,mt,Et,it)}else e.texImage2D(n.TEXTURE_2D,0,N,mt,Et,it);T(S)&&S.mipmapsAutoUpdate===!0&&b(lt),xt.__version=pt.version,S.onUpdate&&S.onUpdate(S)}P.__version=S.version}function yn(P,S,Y){if(S.image.length!==6)return;let lt=fe(P,S),st=S.source;e.bindTexture(n.TEXTURE_CUBE_MAP,P.__webglTexture,n.TEXTURE0+Y);let pt=i.get(st);if(st.version!==pt.__version||lt===!0){e.activeTexture(n.TEXTURE0+Y);let xt=ie.getPrimaries(ie.workingColorSpace),nt=S.colorSpace===Di?null:ie.getPrimaries(S.colorSpace),it=S.colorSpace===Di||xt===nt?n.NONE:n.BROWSER_DEFAULT_WEBGL;e.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,S.flipY),e.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),e.pixelStorei(n.UNPACK_ALIGNMENT,S.unpackAlignment),e.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,it);let mt=S.isCompressedTexture||S.image[0].isCompressedTexture,Et=S.image[0]&&S.image[0].isDataTexture,N=[];for(let bt=0;bt<6;bt++)!mt&&!Et?N[bt]=_(S.image[bt],!0,s.maxCubemapSize):N[bt]=Et?S.image[bt].image:S.image[bt],N[bt]=Ot(S,N[bt]);let et=N[0],ct=r.convert(S.format,S.colorSpace),ft=r.convert(S.type),vt=w(S.internalFormat,ct,ft,S.normalized,S.colorSpace),Mt=S.isVideoTexture!==!0,Bt=pt.__version===void 0||lt===!0,ut=st.dataReady,Zt=E(S,et);re(n.TEXTURE_CUBE_MAP,S);let Dt;if(S.isDepthTexture){if(vt=x(S.format===fi,S.type),Bt)if(Mt)e.texStorage2D(n.TEXTURE_CUBE_MAP,1,vt,et.width,et.height);else for(let bt=0;bt<6;bt++)e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+bt,0,vt,et.width,et.height,0,ct,ft,null)}else if(mt){Mt&&Bt&&e.texStorage2D(n.TEXTURE_CUBE_MAP,Zt,vt,et.width,et.height);for(let bt=0;bt<6;bt++){Dt=N[bt].mipmaps;for(let $t=0;$t<Dt.length;$t++){let Ie=Dt[$t];S.format!==Zn?ct!==null?Mt?ut&&e.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+bt,$t,0,0,Ie.width,Ie.height,ct,Ie.data):e.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+bt,$t,vt,Ie.width,Ie.height,0,Ie.data):Ht("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Mt?ut&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+bt,$t,0,0,Ie.width,Ie.height,ct,ft,Ie.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+bt,$t,vt,Ie.width,Ie.height,0,ct,ft,Ie.data)}}}else{if(Dt=S.mipmaps,Mt&&Bt){Dt.length>0&&Zt++;let bt=Xt(N[0]);e.texStorage2D(n.TEXTURE_CUBE_MAP,Zt,vt,bt.width,bt.height)}for(let bt=0;bt<6;bt++)if(Et){Mt?ut&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+bt,0,0,0,N[bt].width,N[bt].height,ct,ft,N[bt].data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+bt,0,vt,N[bt].width,N[bt].height,0,ct,ft,N[bt].data);for(let $t=0;$t<Dt.length;$t++){let Dn=Dt[$t].image[bt].image;Mt?ut&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+bt,$t+1,0,0,Dn.width,Dn.height,ct,ft,Dn.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+bt,$t+1,vt,Dn.width,Dn.height,0,ct,ft,Dn.data)}}else{Mt?ut&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+bt,0,0,0,ct,ft,N[bt]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+bt,0,vt,ct,ft,N[bt]);for(let $t=0;$t<Dt.length;$t++){let Ie=Dt[$t];Mt?ut&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+bt,$t+1,0,0,ct,ft,Ie.image[bt]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+bt,$t+1,vt,ct,ft,Ie.image[bt])}}}T(S)&&S.mipmapsAutoUpdate===!0&&b(n.TEXTURE_CUBE_MAP),pt.__version=st.version,S.onUpdate&&S.onUpdate(S)}P.__version=S.version}function be(P,S,Y,lt,st,pt){let xt=r.convert(Y.format,Y.colorSpace),nt=r.convert(Y.type),it=w(Y.internalFormat,xt,nt,Y.normalized,Y.colorSpace),mt=i.get(S),Et=i.get(Y);if(Et.__renderTarget=S,!mt.__hasExternalTextures){let N=Math.max(1,S.width>>pt),et=Math.max(1,S.height>>pt);st===n.TEXTURE_3D||st===n.TEXTURE_2D_ARRAY?e.texImage3D(st,pt,it,N,et,S.depth,0,xt,nt,null):e.texImage2D(st,pt,it,N,et,0,xt,nt,null)}e.bindFramebuffer(n.FRAMEBUFFER,P),gt(S)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,lt,st,Et.__webglTexture,0,we(S)):(st===n.TEXTURE_2D||st>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&st<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,lt,st,Et.__webglTexture,pt),e.bindFramebuffer(n.FRAMEBUFFER,null)}function kn(P,S,Y){if(n.bindRenderbuffer(n.RENDERBUFFER,P),S.depthBuffer){let lt=S.depthTexture,st=lt&&lt.isDepthTexture?lt.type:null,pt=x(S.stencilBuffer,st),xt=S.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;gt(S)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,we(S),pt,S.width,S.height):Y?n.renderbufferStorageMultisample(n.RENDERBUFFER,we(S),pt,S.width,S.height):n.renderbufferStorage(n.RENDERBUFFER,pt,S.width,S.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,xt,n.RENDERBUFFER,P)}else{let lt=S.textures;for(let st=0;st<lt.length;st++){let pt=lt[st],xt=r.convert(pt.format,pt.colorSpace),nt=r.convert(pt.type),it=w(pt.internalFormat,xt,nt,pt.normalized,pt.colorSpace);gt(S)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,we(S),it,S.width,S.height):Y?n.renderbufferStorageMultisample(n.RENDERBUFFER,we(S),it,S.width,S.height):n.renderbufferStorage(n.RENDERBUFFER,it,S.width,S.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function We(P,S,Y){let lt=S.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(n.FRAMEBUFFER,P),!(S.depthTexture&&S.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let st=i.get(S.depthTexture);st.__renderTarget=S;let pt=lt?S.depthTexture.image[0]:S.depthTexture.image;(!st.__webglTexture||pt.width!==S.width||pt.height!==S.height)&&(pt.width=S.width,pt.height=S.height,S.depthTexture.needsUpdate=!0),lt?rt(S.depthTexture,0):B(S.depthTexture,0);let xt=st.__webglTexture,nt=we(S),it=lt?n.TEXTURE_CUBE_MAP_POSITIVE_X+Y:n.TEXTURE_2D,mt=S.depthTexture.format===fi?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;if(S.depthTexture.format===oi)gt(S)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,mt,it,xt,0,nt):n.framebufferTexture2D(n.FRAMEBUFFER,mt,it,xt,0);else if(S.depthTexture.format===fi)gt(S)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,mt,it,xt,0,nt):n.framebufferTexture2D(n.FRAMEBUFFER,mt,it,xt,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function fn(P){let S=i.get(P),Y=P.isWebGLCubeRenderTarget===!0;if(S.__boundDepthTexture!==P.depthTexture){let lt=P.depthTexture;if(S.__depthDisposeCallback&&S.__depthDisposeCallback(),lt){let st=()=>{delete S.__boundDepthTexture,delete S.__depthDisposeCallback,lt.removeEventListener("dispose",st)};lt.addEventListener("dispose",st),S.__depthDisposeCallback=st}S.__boundDepthTexture=lt}if(P.depthTexture&&!S.__autoAllocateDepthBuffer)if(Y)for(let lt=0;lt<6;lt++)We(S.__webglFramebuffer[lt],P,lt);else P.texture.mipmaps.length>0?We(S.__webglFramebuffer[0],P,0):We(S.__webglFramebuffer,P,0);else if(Y){S.__webglDepthbuffer=[];for(let lt=0;lt<6;lt++)if(e.bindFramebuffer(n.FRAMEBUFFER,S.__webglFramebuffer[lt]),S.__webglDepthbuffer[lt]===void 0)S.__webglDepthbuffer[lt]=n.createRenderbuffer(),kn(S.__webglDepthbuffer[lt],P,!1);else{let st=P.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,pt=S.__webglDepthbuffer[lt];n.bindRenderbuffer(n.RENDERBUFFER,pt),n.framebufferRenderbuffer(n.FRAMEBUFFER,st,n.RENDERBUFFER,pt)}}else if(P.texture.mipmaps.length>0?e.bindFramebuffer(n.FRAMEBUFFER,S.__webglFramebuffer[0]):e.bindFramebuffer(n.FRAMEBUFFER,S.__webglFramebuffer),S.__webglDepthbuffer===void 0)S.__webglDepthbuffer=n.createRenderbuffer(),kn(S.__webglDepthbuffer,P,!1);else{let st=P.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,pt=S.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,pt),n.framebufferRenderbuffer(n.FRAMEBUFFER,st,n.RENDERBUFFER,pt)}e.bindFramebuffer(n.FRAMEBUFFER,null)}function vn(P,S,Y){let lt=i.get(P);S!==void 0&&be(lt.__webglFramebuffer,P,P.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),Y!==void 0&&fn(P)}function Mn(P){let S=P.texture,Y=i.get(P),lt=i.get(S);P.addEventListener("dispose",U),D(P);let st=P.textures,pt=P.isWebGLCubeRenderTarget===!0,xt=st.length>1;if(xt||(lt.__webglTexture===void 0&&(lt.__webglTexture=n.createTexture()),lt.__version=S.version,a.memory.textures++),pt){Y.__webglFramebuffer=[];for(let nt=0;nt<6;nt++)if(S.mipmaps.length>0){Y.__webglFramebuffer[nt]=[];for(let it=0;it<S.mipmaps.length;it++)Y.__webglFramebuffer[nt][it]=n.createFramebuffer()}else Y.__webglFramebuffer[nt]=n.createFramebuffer()}else{if(S.mipmaps.length>0){Y.__webglFramebuffer=[];for(let nt=0;nt<S.mipmaps.length;nt++)Y.__webglFramebuffer[nt]=n.createFramebuffer()}else Y.__webglFramebuffer=n.createFramebuffer();if(xt)for(let nt=0,it=st.length;nt<it;nt++){let mt=i.get(st[nt]);mt.__webglTexture===void 0&&(mt.__webglTexture=n.createTexture(),a.memory.textures++)}if(P.samples>0&&gt(P)===!1){Y.__webglMultisampledFramebuffer=n.createFramebuffer(),Y.__webglColorRenderbuffer=[],e.bindFramebuffer(n.FRAMEBUFFER,Y.__webglMultisampledFramebuffer);for(let nt=0;nt<st.length;nt++){let it=st[nt];Y.__webglColorRenderbuffer[nt]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,Y.__webglColorRenderbuffer[nt]);let mt=r.convert(it.format,it.colorSpace),Et=r.convert(it.type),N=w(it.internalFormat,mt,Et,it.normalized,it.colorSpace,P.isXRRenderTarget===!0),et=we(P);n.renderbufferStorageMultisample(n.RENDERBUFFER,et,N,P.width,P.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+nt,n.RENDERBUFFER,Y.__webglColorRenderbuffer[nt])}n.bindRenderbuffer(n.RENDERBUFFER,null),P.depthBuffer&&(Y.__webglDepthRenderbuffer=n.createRenderbuffer(),kn(Y.__webglDepthRenderbuffer,P,!0)),e.bindFramebuffer(n.FRAMEBUFFER,null)}}if(pt){e.bindTexture(n.TEXTURE_CUBE_MAP,lt.__webglTexture),re(n.TEXTURE_CUBE_MAP,S);for(let nt=0;nt<6;nt++)if(S.mipmaps.length>0)for(let it=0;it<S.mipmaps.length;it++)be(Y.__webglFramebuffer[nt][it],P,S,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+nt,it);else be(Y.__webglFramebuffer[nt],P,S,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+nt,0);T(S)?b(n.TEXTURE_CUBE_MAP):S.mipmaps.length>0&&n.texParameteri(n.TEXTURE_CUBE_MAP,n.TEXTURE_MAX_LEVEL,S.mipmaps.length-1),e.unbindTexture()}else if(xt){for(let nt=0,it=st.length;nt<it;nt++){let mt=st[nt],Et=i.get(mt),N=n.TEXTURE_2D;(P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(N=P.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(N,Et.__webglTexture),re(N,mt),be(Y.__webglFramebuffer,P,mt,n.COLOR_ATTACHMENT0+nt,N,0),T(mt)&&b(N)}e.unbindTexture()}else{let nt=n.TEXTURE_2D;if((P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(nt=P.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(nt,lt.__webglTexture),re(nt,S),S.mipmaps.length>0)for(let it=0;it<S.mipmaps.length;it++)be(Y.__webglFramebuffer[it],P,S,n.COLOR_ATTACHMENT0,nt,it);else be(Y.__webglFramebuffer,P,S,n.COLOR_ATTACHMENT0,nt,0);T(S)?b(nt):S.mipmaps.length>0&&n.texParameteri(nt,n.TEXTURE_MAX_LEVEL,S.mipmaps.length-1),e.unbindTexture()}P.depthBuffer&&fn(P)}function V(P){let S=P.textures;for(let Y=0,lt=S.length;Y<lt;Y++){let st=S[Y];if(T(st)&&st.mipmapsAutoUpdate===!0){let pt=R(P),xt=i.get(st).__webglTexture;e.bindTexture(pt,xt),b(pt),e.unbindTexture()}}}let bn=[];function Se(P){if(P.samples>0){if(gt(P)===!1){let S=P.textures,Y=P.width,lt=P.height,st=n.COLOR_BUFFER_BIT,pt=P.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,xt=i.get(P),nt=S.length>1;if(nt)for(let mt=0;mt<S.length;mt++)e.bindFramebuffer(n.FRAMEBUFFER,xt.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+mt,n.RENDERBUFFER,null),e.bindFramebuffer(n.FRAMEBUFFER,xt.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+mt,n.TEXTURE_2D,null,0);e.bindFramebuffer(n.READ_FRAMEBUFFER,xt.__webglMultisampledFramebuffer),P.texture.mipmaps.length>0?e.bindFramebuffer(n.DRAW_FRAMEBUFFER,xt.__webglFramebuffer[0]):e.bindFramebuffer(n.DRAW_FRAMEBUFFER,xt.__webglFramebuffer);for(let mt=0;mt<S.length;mt++){if(P.resolveDepthBuffer&&(P.depthBuffer&&(st|=n.DEPTH_BUFFER_BIT),P.stencilBuffer&&P.resolveStencilBuffer&&(st|=n.STENCIL_BUFFER_BIT)),nt){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,xt.__webglColorRenderbuffer[mt]);let Et=i.get(S[mt]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,Et,0)}n.blitFramebuffer(0,0,Y,lt,0,0,Y,lt,st,n.NEAREST),l===!0&&(bn.length=0,bn.push(n.COLOR_ATTACHMENT0+mt),P.depthBuffer&&P.storeMultisampledDepthBuffer===!1&&bn.push(pt),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,bn))}if(e.bindFramebuffer(n.READ_FRAMEBUFFER,null),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),nt)for(let mt=0;mt<S.length;mt++){e.bindFramebuffer(n.FRAMEBUFFER,xt.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+mt,n.RENDERBUFFER,xt.__webglColorRenderbuffer[mt]);let Et=i.get(S[mt]).__webglTexture;e.bindFramebuffer(n.FRAMEBUFFER,xt.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+mt,n.TEXTURE_2D,Et,0)}e.bindFramebuffer(n.DRAW_FRAMEBUFFER,xt.__webglMultisampledFramebuffer)}else if(P.depthBuffer&&P.storeMultisampledDepthBuffer===!1&&l){let S=P.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[S])}}}function we(P){return Math.min(s.maxSamples,P.samples)}function gt(P){let S=i.get(P);return P.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&S.__useRenderToTexture!==!1}function Ne(P){let S=a.render.frame;u.get(P)!==S&&(u.set(P,S),P.update())}function Ot(P,S){let Y=P.colorSpace,lt=P.format,st=P.type;return P.isCompressedTexture===!0||P.isVideoTexture===!0||Y!==Lr&&Y!==Di&&(ie.getTransfer(Y)===ce?(lt!==Zn||st!==hn)&&Ht("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Gt("WebGLTextures: Unsupported texture color space:",Y)),S}function Xt(P){return typeof HTMLImageElement!="undefined"&&P instanceof HTMLImageElement?(c.width=P.naturalWidth||P.width,c.height=P.naturalHeight||P.height):typeof VideoFrame!="undefined"&&P instanceof VideoFrame?(c.width=P.displayWidth,c.height=P.displayHeight):(c.width=P.width,c.height=P.height),c}this.allocateTextureUnit=wt,this.resetTextureUnits=$,this.getTextureUnits=at,this.setTextureUnits=dt,this.setTexture2D=B,this.setTexture2DArray=Q,this.setTexture3D=ot,this.setTextureCube=rt,this.rebindTextures=vn,this.setupRenderTarget=Mn,this.updateRenderTargetMipmap=V,this.updateMultisampleRenderTarget=Se,this.setupDepthRenderbuffer=fn,this.setupFrameBufferTexture=be,this.useMultisampledRTT=gt,this.dispose=O}function Ev(n,t){function e(i,s=Di){let r,a=ie.getTransfer(s);if(i===hn)return n.UNSIGNED_BYTE;if(i===Ko)return n.UNSIGNED_SHORT_4_4_4_4;if(i===Qo)return n.UNSIGNED_SHORT_5_5_5_1;if(i===Su)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===wu)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===Mu)return n.BYTE;if(i===bu)return n.SHORT;if(i===or)return n.UNSIGNED_SHORT;if(i===$o)return n.INT;if(i===jn)return n.UNSIGNED_INT;if(i===xn)return n.FLOAT;if(i===Yn)return n.HALF_FLOAT;if(i===Au)return n.ALPHA;if(i===Tu)return n.RGB;if(i===Zn)return n.RGBA;if(i===oi)return n.DEPTH_COMPONENT;if(i===fi)return n.DEPTH_STENCIL;if(i===tl)return n.RED;if(i===el)return n.RED_INTEGER;if(i===Ki)return n.RG;if(i===nl)return n.RG_INTEGER;if(i===il)return n.RGBA_INTEGER;if(i===sa||i===ra||i===aa||i===oa)if(a===ce)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===sa)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===ra)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===aa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===oa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===sa)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===ra)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===aa)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===oa)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===sl||i===rl||i===al||i===ol)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===sl)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===rl)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===al)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===ol)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===ll||i===cl||i===ul||i===hl||i===fl||i===la||i===dl)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(i===ll||i===cl)return a===ce?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===ul)return a===ce?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(i===hl)return r.COMPRESSED_R11_EAC;if(i===fl)return r.COMPRESSED_SIGNED_R11_EAC;if(i===la)return r.COMPRESSED_RG11_EAC;if(i===dl)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===pl||i===ml||i===gl||i===xl||i===_l||i===yl||i===vl||i===Ml||i===bl||i===Sl||i===wl||i===Al||i===Tl||i===El)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(i===pl)return a===ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===ml)return a===ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===gl)return a===ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===xl)return a===ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===_l)return a===ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===yl)return a===ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===vl)return a===ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Ml)return a===ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===bl)return a===ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Sl)return a===ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===wl)return a===ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Al)return a===ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Tl)return a===ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===El)return a===ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Rl||i===Cl||i===Il)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(i===Rl)return a===ce?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Cl)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Il)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Pl||i===Ll||i===ca||i===kl)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(i===Pl)return r.COMPRESSED_RED_RGTC1_EXT;if(i===Ll)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===ca)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===kl)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===ys?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:e}}var Rv=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Cv=`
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

}`,$u=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let i=new jr(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=i}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,i=new ui({vertexShader:Rv,fragmentShader:Cv,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Ut(new Xn(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Ku=class extends li{constructor(t,e){super();let i=this,s=null,r=1,a=null,o="local-floor",l=1,c=null,u=null,h=null,f=null,d=null,p=null,v=typeof XRWebGLBinding!="undefined",m=new $u,g={},_=e.getContextAttributes(),T=null,b=null,R=[],w=[],x=new jt,E=null,D=null,C=new nn;C.viewport=new xe;let F=new nn;F.viewport=new xe;let U=[C,F],L=new jo,z=null,O=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(tt){let B=R[tt];return B===void 0&&(B=new ir,R[tt]=B),B.getTargetRaySpace()},this.getControllerGrip=function(tt){let B=R[tt];return B===void 0&&(B=new ir,R[tt]=B),B.getGripSpace()},this.getHand=function(tt){let B=R[tt];return B===void 0&&(B=new ir,R[tt]=B),B.getHandSpace()};function W(tt){let B=w.indexOf(tt.inputSource);if(B===-1)return;let Q=R[B];Q!==void 0&&(Q.update(tt.inputSource,tt.frame,c||a),Q.dispatchEvent({type:tt.type,data:tt.inputSource}))}function X(){s.removeEventListener("select",W),s.removeEventListener("selectstart",W),s.removeEventListener("selectend",W),s.removeEventListener("squeeze",W),s.removeEventListener("squeezestart",W),s.removeEventListener("squeezeend",W),s.removeEventListener("end",X),s.removeEventListener("inputsourceschange",q);for(let tt=0;tt<R.length;tt++){let B=w[tt];B!==null&&(w[tt]=null,R[tt].disconnect(B))}z=null,O=null,m.reset();for(let tt in g)delete g[tt];if(t.setRenderTarget(T),d=null,f=null,h=null,s=null,b=null,wt.stop(),i.isPresenting=!1,t.setPixelRatio(E),t.setSize(x.width,x.height,!1),D!==null){let tt=D.camera;tt.fov=D.fov,tt.zoom=D.zoom,tt.updateProjectionMatrix(),D=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(tt){r=tt,i.isPresenting===!0&&Ht("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(tt){o=tt,i.isPresenting===!0&&Ht("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(tt){c=tt},this.getBaseLayer=function(){return f!==null?f:d},this.getBinding=function(){return h===null&&v&&(h=new XRWebGLBinding(s,e)),h},this.getFrame=function(){return p},this.getSession=function(){return s},this.setSession=async function(tt){if(s=tt,s!==null){if(T=t.getRenderTarget(),s.addEventListener("select",W),s.addEventListener("selectstart",W),s.addEventListener("selectend",W),s.addEventListener("squeeze",W),s.addEventListener("squeezestart",W),s.addEventListener("squeezeend",W),s.addEventListener("end",X),s.addEventListener("inputsourceschange",q),_.xrCompatible!==!0&&await e.makeXRCompatible(),E=t.getPixelRatio(),t.getSize(x),v&&"createProjectionLayer"in XRWebGLBinding.prototype){let Q=null,ot=null,rt=null;_.depth&&(rt=_.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,Q=_.stencil?fi:oi,ot=_.stencil?ys:jn);let Tt={colorFormat:e.RGBA8,depthFormat:rt,scaleFactor:r};h=this.getBinding(),f=h.createProjectionLayer(Tt),s.updateRenderState({layers:[f]}),t.setPixelRatio(1),t.setSize(f.textureWidth,f.textureHeight,!1),b=new mn(f.textureWidth,f.textureHeight,{format:Zn,type:hn,depthTexture:new Pi(f.textureWidth,f.textureHeight,ot,void 0,void 0,void 0,void 0,void 0,void 0,Q),stencilBuffer:_.stencil,colorSpace:t.outputColorSpace,samples:_.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}else{let Q={antialias:_.antialias,alpha:!0,depth:_.depth,stencil:_.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,e,Q),s.updateRenderState({baseLayer:d}),t.setPixelRatio(1),t.setSize(d.framebufferWidth,d.framebufferHeight,!1),b=new mn(d.framebufferWidth,d.framebufferHeight,{format:Zn,type:hn,colorSpace:t.outputColorSpace,stencilBuffer:_.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}b.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),wt.setContext(s),wt.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function q(tt){for(let B=0;B<tt.removed.length;B++){let Q=tt.removed[B],ot=w.indexOf(Q);ot>=0&&(w[ot]=null,R[ot].disconnect(Q))}for(let B=0;B<tt.added.length;B++){let Q=tt.added[B],ot=w.indexOf(Q);if(ot===-1){for(let Tt=0;Tt<R.length;Tt++)if(Tt>=w.length){w.push(Q),ot=Tt;break}else if(w[Tt]===null){w[Tt]=Q,ot=Tt;break}if(ot===-1)break}let rt=R[ot];rt&&rt.connect(Q)}}function H(tt,B){B===null?tt.matrixWorld.copy(tt.matrix):tt.matrixWorld.multiplyMatrices(B.matrixWorld,tt.matrix),tt.matrixWorldInverse.copy(tt.matrixWorld).invert()}this.updateCamera=function(tt){if(s===null)return;let B=tt.near,Q=tt.far;m.texture!==null&&(m.depthNear>0&&(B=m.depthNear),m.depthFar>0&&(Q=m.depthFar)),L.near=F.near=C.near=B,L.far=F.far=C.far=Q,(z!==L.near||O!==L.far)&&(s.updateRenderState({depthNear:L.near,depthFar:L.far}),z=L.near,O=L.far),L.layers.mask=tt.layers.mask|6,C.layers.mask=L.layers.mask&-5,F.layers.mask=L.layers.mask&-3;let ot=tt.parent,rt=L.cameras;H(L,ot);for(let Tt=0;Tt<rt.length;Tt++)H(rt[Tt],ot);L.projectionMatrix.copy(C.projectionMatrix),L.projectionMatrixInverse.copy(C.projectionMatrixInverse),D===null&&tt.isPerspectiveCamera&&(D={camera:tt,fov:tt.fov,zoom:tt.zoom}),$(tt,L,ot)};function $(tt,B,Q){Q===null?tt.matrix.copy(B.matrixWorld):(tt.matrix.copy(Q.matrixWorld),tt.matrix.invert(),tt.matrix.multiply(B.matrixWorld)),tt.matrix.decompose(tt.position,tt.quaternion,tt.scale),tt.updateMatrixWorld(!0),tt.projectionMatrix.copy(B.projectionMatrix),tt.projectionMatrixInverse.copy(B.projectionMatrixInverse),tt.isPerspectiveCamera&&(tt.fov=Eo*2*Math.atan(1/tt.projectionMatrix.elements[5]),tt.zoom=1)}this.getCamera=function(){return L},this.getFoveation=function(){if(!(f===null&&d===null))return l},this.setFoveation=function(tt){l=tt,f!==null&&(f.fixedFoveation=tt),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=tt)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(L)},this.getCameraTexture=function(tt){return g[tt]};let at=null;function dt(tt,B){if(u=B.getViewerPose(c||a),p=B,u!==null){let Q=u.views;d!==null&&(t.setRenderTargetFramebuffer(b,d.framebuffer),t.setRenderTarget(b));let ot=!1;Q.length!==L.cameras.length&&(L.cameras.length=0,ot=!0);for(let Pt=0;Pt<Q.length;Pt++){let re=Q[Pt],fe=null;if(d!==null)fe=d.getViewport(re);else{let He=h.getViewSubImage(f,re);fe=He.viewport,Pt===0&&(t.setRenderTargetTextures(b,He.colorTexture,He.depthStencilTexture),t.setRenderTarget(b))}let ee=U[Pt];ee===void 0&&(ee=new nn,ee.layers.enable(Pt),ee.viewport=new xe,U[Pt]=ee),ee.matrix.fromArray(re.transform.matrix),ee.matrix.decompose(ee.position,ee.quaternion,ee.scale),ee.projectionMatrix.fromArray(re.projectionMatrix),ee.projectionMatrixInverse.copy(ee.projectionMatrix).invert(),ee.viewport.set(fe.x,fe.y,fe.width,fe.height),Pt===0&&(L.matrix.copy(ee.matrix),L.matrix.decompose(L.position,L.quaternion,L.scale)),ot===!0&&L.cameras.push(ee)}let rt=s.enabledFeatures;if(rt&&rt.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&v){h=i.getBinding();let Pt=h.getDepthInformation(Q[0]);Pt&&Pt.isValid&&Pt.texture&&m.init(Pt,s.renderState)}if(rt&&rt.includes("camera-access")&&v){t.state.unbindTexture(),h=i.getBinding();for(let Pt=0;Pt<Q.length;Pt++){let re=Q[Pt].camera;if(re){let fe=g[re];fe||(fe=new jr,g[re]=fe);let ee=h.getCameraImage(re);fe.sourceTexture=ee}}}}for(let Q=0;Q<R.length;Q++){let ot=w[Q],rt=R[Q];ot!==null&&rt!==void 0&&rt.update(ot,B,c||a)}at&&at(tt,B),B.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:B}),p=null}let wt=new Yd;wt.setAnimationLoop(dt),this.setAnimationLoop=function(tt){at=tt},this.dispose=function(){}}},Iv=new ue,sp=new Wt;sp.set(-1,0,0,0,1,0,0,0,1);function Pv(n,t){function e(m,g){m.matrixAutoUpdate===!0&&m.updateMatrix(),g.value.copy(m.matrix)}function i(m,g){g.color.getRGB(m.fogColor.value,ku(n)),g.isFog?(m.fogNear.value=g.near,m.fogFar.value=g.far):g.isFogExp2&&(m.fogDensity.value=g.density)}function s(m,g,_,T,b){g.isNodeMaterial?g.uniformsNeedUpdate=!1:g.isMeshBasicMaterial?r(m,g):g.isMeshLambertMaterial?(r(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshToonMaterial?(r(m,g),h(m,g)):g.isMeshPhongMaterial?(r(m,g),u(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshStandardMaterial?(r(m,g),f(m,g),g.isMeshPhysicalMaterial&&d(m,g,b)):g.isMeshMatcapMaterial?(r(m,g),p(m,g)):g.isMeshDepthMaterial?r(m,g):g.isMeshDistanceMaterial?(r(m,g),v(m,g)):g.isMeshNormalMaterial?r(m,g):g.isLineBasicMaterial?(a(m,g),g.isLineDashedMaterial&&o(m,g)):g.isPointsMaterial?l(m,g,_,T):g.isSpriteMaterial?c(m,g):g.isShadowMaterial?(m.color.value.copy(g.color),m.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function r(m,g){m.opacity.value=g.opacity,g.color&&m.diffuse.value.copy(g.color),g.emissive&&m.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(m.map.value=g.map,e(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,e(g.alphaMap,m.alphaMapTransform)),g.bumpMap&&(m.bumpMap.value=g.bumpMap,e(g.bumpMap,m.bumpMapTransform),m.bumpScale.value=g.bumpScale,g.side===Fe&&(m.bumpScale.value*=-1)),g.normalMap&&(m.normalMap.value=g.normalMap,e(g.normalMap,m.normalMapTransform),m.normalScale.value.copy(g.normalScale),g.side===Fe&&m.normalScale.value.negate()),g.displacementMap&&(m.displacementMap.value=g.displacementMap,e(g.displacementMap,m.displacementMapTransform),m.displacementScale.value=g.displacementScale,m.displacementBias.value=g.displacementBias),g.emissiveMap&&(m.emissiveMap.value=g.emissiveMap,e(g.emissiveMap,m.emissiveMapTransform)),g.specularMap&&(m.specularMap.value=g.specularMap,e(g.specularMap,m.specularMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest);let _=t.get(g),T=_.envMap,b=_.envMapRotation;T&&(m.envMap.value=T,m.envMapRotation.value.setFromMatrix4(Iv.makeRotationFromEuler(b)).transpose(),T.isCubeTexture&&T.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(sp),m.reflectivity.value=g.reflectivity,m.ior.value=g.ior,m.refractionRatio.value=g.refractionRatio),g.lightMap&&(m.lightMap.value=g.lightMap,m.lightMapIntensity.value=g.lightMapIntensity,e(g.lightMap,m.lightMapTransform)),g.aoMap&&(m.aoMap.value=g.aoMap,m.aoMapIntensity.value=g.aoMapIntensity,e(g.aoMap,m.aoMapTransform))}function a(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,g.map&&(m.map.value=g.map,e(g.map,m.mapTransform))}function o(m,g){m.dashSize.value=g.dashSize,m.totalSize.value=g.dashSize+g.gapSize,m.scale.value=g.scale}function l(m,g,_,T){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.size.value=g.size*_,m.scale.value=T*.5,g.map&&(m.map.value=g.map,e(g.map,m.uvTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,e(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function c(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.rotation.value=g.rotation,g.map&&(m.map.value=g.map,e(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,e(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function u(m,g){m.specular.value.copy(g.specular),m.shininess.value=Math.max(g.shininess,1e-4)}function h(m,g){g.gradientMap&&(m.gradientMap.value=g.gradientMap)}function f(m,g){m.metalness.value=g.metalness,g.metalnessMap&&(m.metalnessMap.value=g.metalnessMap,e(g.metalnessMap,m.metalnessMapTransform)),m.roughness.value=g.roughness,g.roughnessMap&&(m.roughnessMap.value=g.roughnessMap,e(g.roughnessMap,m.roughnessMapTransform)),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)}function d(m,g,_){m.ior.value=g.ior,g.diffuseRoughness>0&&(m.diffuseRoughness.value=g.diffuseRoughness,g.diffuseRoughnessMap&&(m.diffuseRoughnessMap.value=g.diffuseRoughnessMap,e(g.diffuseRoughnessMap,m.diffuseRoughnessMapTransform))),g.sheen>0&&(m.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),m.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(m.sheenColorMap.value=g.sheenColorMap,e(g.sheenColorMap,m.sheenColorMapTransform)),g.sheenRoughnessMap&&(m.sheenRoughnessMap.value=g.sheenRoughnessMap,e(g.sheenRoughnessMap,m.sheenRoughnessMapTransform))),g.clearcoat>0&&(m.clearcoat.value=g.clearcoat,m.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(m.clearcoatMap.value=g.clearcoatMap,e(g.clearcoatMap,m.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,e(g.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(m.clearcoatNormalMap.value=g.clearcoatNormalMap,e(g.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===Fe&&m.clearcoatNormalScale.value.negate())),g.dispersion>0&&(m.dispersion.value=g.dispersion),g.retroreflectivity>0&&(m.retroreflectivity.value=g.retroreflectivity),g.iridescence>0&&(m.iridescence.value=g.iridescence,m.iridescenceIOR.value=g.iridescenceIOR,m.iridescenceThicknessMinimum.value=g.iridescenceThicknessMinimum,m.iridescenceThicknessMaximum.value=g.iridescenceThicknessMaximum,g.iridescenceMap&&(m.iridescenceMap.value=g.iridescenceMap,e(g.iridescenceMap,m.iridescenceMapTransform)),g.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=g.iridescenceThicknessMap,e(g.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),g.transmission>0&&(m.transmission.value=g.transmission,m.transmissionSamplerMap.value=_.texture,m.transmissionSamplerSize.value.set(_.width,_.height),g.transmissionMap&&(m.transmissionMap.value=g.transmissionMap,e(g.transmissionMap,m.transmissionMapTransform)),m.thickness.value=g.thickness,g.thicknessMap&&(m.thicknessMap.value=g.thicknessMap,e(g.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=g.attenuationDistance,m.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(m.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(m.anisotropyMap.value=g.anisotropyMap,e(g.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=g.specularIntensity,m.specularColor.value.copy(g.specularColor),g.specularColorMap&&(m.specularColorMap.value=g.specularColorMap,e(g.specularColorMap,m.specularColorMapTransform)),g.specularIntensityMap&&(m.specularIntensityMap.value=g.specularIntensityMap,e(g.specularIntensityMap,m.specularIntensityMapTransform))}function p(m,g){g.matcap&&(m.matcap.value=g.matcap)}function v(m,g){let _=t.get(g).light;m.referencePosition.value.setFromMatrixPosition(_.matrixWorld),m.nearDistance.value=_.shadow.camera.near,m.farDistance.value=_.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function Lv(n,t,e,i){let s={},r={};function a(_,T){let b=T.program;i.uniformBlockBinding(_,b,s[_.id])}function o(_,T){let b=s[_.id];b===void 0&&(p(_),b=l(_),s[_.id]=b,_.addEventListener("dispose",m));let R=T.program;i.updateUBOMapping(_,R);let w=t.render.frame;r[_.id]!==w&&(c(_),r[_.id]=w)}function l(_){let T=n.createBuffer(),b=_.__size,R=_.usage;return n.bindBuffer(n.UNIFORM_BUFFER,T),n.bufferData(n.UNIFORM_BUFFER,b,R),n.bindBuffer(n.UNIFORM_BUFFER,null),T}function c(_){let T=s[_.id],b=_.uniforms,R=_.__cache;n.bindBuffer(n.UNIFORM_BUFFER,T);for(let w=0,x=b.length;w<x;w++){let E=b[w];if(Array.isArray(E))for(let D=0,C=E.length;D<C;D++)u(E[D],w,D,R);else u(E,w,0,R)}n.bindBuffer(n.UNIFORM_BUFFER,null)}function u(_,T,b,R){if(f(_,T,b,R)===!0){let w=_.__offset,x=_.value;if(Array.isArray(x)){let E=0;for(let D=0;D<x.length;D++){let C=x[D],F=v(C,!0);h(C,_.__data,E),E+=F.storage/Float32Array.BYTES_PER_ELEMENT}}else h(x,_.__data,0);n.bufferSubData(n.UNIFORM_BUFFER,w,_.__data)}}function h(_,T,b){typeof _=="number"||typeof _=="boolean"?T[b]=_:_.isMatrix3?(T[b]=_.elements[0],T[b+1]=_.elements[1],T[b+2]=_.elements[2],T[b+3]=0,T[b+4]=_.elements[3],T[b+5]=_.elements[4],T[b+6]=_.elements[5],T[b+7]=0,T[b+8]=_.elements[6],T[b+9]=_.elements[7],T[b+10]=_.elements[8],T[b+11]=0):ArrayBuffer.isView(_)?T.set(_.subarray(0,T.length-b),b):_.toArray(T,b)}function f(_,T,b,R){let w=_.value,x=T+"_"+b;if(Array.isArray(w)){R[x]===void 0&&(R[x]=[]);let E=R[x],D=!1;for(let C=0;C<w.length;C++)d(w[C],E,C)===!0&&(D=!0);return D}return d(w,R,x)}function d(_,T,b){if(T[b]===void 0)return typeof _=="number"||typeof _=="boolean"?T[b]=_:ArrayBuffer.isView(_)?T[b]=_.slice():T[b]=_.clone(),!0;{let R=T[b];if(typeof _=="number"||typeof _=="boolean"){if(R!==_)return T[b]=_,!0}else{if(ArrayBuffer.isView(_))return!0;if(R.equals(_)===!1)return R.copy(_),!0}}return!1}function p(_){let T=_.uniforms,b=0,R=16;for(let x=0,E=T.length;x<E;x++){let D=Array.isArray(T[x])?T[x]:[T[x]];for(let C=0,F=D.length;C<F;C++){let U=D[C],L=Array.isArray(U.value)?U.value:[U.value],z=Array.isArray(T[x])||Array.isArray(U.value),O=b;for(let X=0,q=L.length;X<q;X++){let H=L[X],$=v(H,z),at=b%R,dt=at%$.boundary,wt=at+dt;b+=dt,wt!==0&&R-wt<$.storage&&(b+=R-wt),X===0&&(O=b),b+=$.storage}let W=U.type==="int"?Int32Array:U.type==="uint"?Uint32Array:Float32Array;U.__data=new W((b-O)/Float32Array.BYTES_PER_ELEMENT),U.__offset=O}}let w=b%R;return w>0&&(b+=R-w),_.__size=b,_.__cache={},this}function v(_,T){let b={boundary:0,storage:0};return typeof _=="number"||typeof _=="boolean"?(b.boundary=4,b.storage=4):_.isVector2?(b.boundary=8,b.storage=8):_.isVector3||_.isColor?(b.boundary=16,b.storage=12):_.isVector4?(b.boundary=16,b.storage=16):_.isMatrix3?(b.boundary=16,b.storage=48):_.isMatrix4?(b.boundary=16,b.storage=64):_.isTexture?Ht("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(_)?(b.boundary=16,b.storage=_.byteLength):Ht("WebGLRenderer: Unsupported uniform value type.",_),T===!0&&(b.boundary=16,b.storage=Math.ceil(b.storage/16)*16),b}function m(_){let T=_.target;T.removeEventListener("dispose",m),n.deleteBuffer(s[T.id]),delete s[T.id],delete r[T.id]}function g(){for(let _ in s)n.deleteBuffer(s[_]);s={},r={}}return{bind:a,update:o,dispose:g}}var kv=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),di=null;function Dv(){return di===null&&(di=new Hr(kv,16,16,Ki,Yn),di.name="DFG_LUT",di.minFilter=sn,di.magFilter=sn,di.wrapS=ri,di.wrapT=ri,di.generateMipmaps=!1,di.needsUpdate=!0),di}var Gl=class{constructor(t={}){let{canvas:e=yd(),context:i=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:h=!1,reversedDepthBuffer:f=!1,outputBufferType:d=hn}=t;this.isWebGLRenderer=!0;let p;if(i!==null){if(typeof WebGLRenderingContext!="undefined"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=i.getContextAttributes().alpha}else p=a;let v=d,m=new Set([il,nl,el]),g=new Set([hn,jn,or,ys,Ko,Qo]),_=new Uint32Array(4),T=new Int32Array(4),b={textures:[],min:[],max:[],resolution:[],intensity:[]},R=null,w=null,x=[],E=[],D=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=hi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let C=this,F=!1,U=null,L=null,z=null,O=null;this._outputColorSpace=Xe;let W=0,X=0,q=null,H=-1,$=null,at=new xe,dt=new xe,wt=null,tt=new Lt(0),B=0,Q=e.width,ot=e.height,rt=1,Tt=null,Jt=null,Pt=new xe(0,0,Q,ot),re=new xe(0,0,Q,ot),fe=!1,ee=new Wi,He=new Po,Ee=!1,yn=!1,be=new ue,kn=new j,We=new xe,fn={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},vn=!1;function Mn(){return q===null?rt:1}let V=i;function bn(A,G){return e.getContext(A,G)}let Se,we,gt,Ne,Ot,Xt,P,S,Y,lt,st,pt,xt,nt,it,mt,Et,N,et,ct,ft,vt,Mt;try{let A={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:h};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"188"}`),e.addEventListener("webglcontextlost",Zt,!1),e.addEventListener("webglcontextrestored",Dt,!1),e.addEventListener("webglcontextcreationerror",bt,!1),V===null){let G="webgl2";if(V=bn(G,A),V===null)throw bn(G)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Bt()}catch(A){throw e.removeEventListener("webglcontextlost",Zt,!1),e.removeEventListener("webglcontextrestored",Dt,!1),e.removeEventListener("webglcontextcreationerror",bt,!1),Gt("WebGLRenderer: "+A.message),A}function Bt(){Se=new X_(V),Se.init(),ft=new Ev(V,Se),we=new D_(V,Se,t,ft),gt=new Av(V,Se),we.reversedDepthBuffer&&f&&gt.buffers.depth.setReversed(!0),L=V.createFramebuffer(),z=V.createFramebuffer(),O=V.createFramebuffer(),Ne=new Y_(V),Ot=new hv,Xt=new Tv(V,Se,gt,Ot,we,ft,Ne),P=new W_(C),S=new jg(V),vt=new L_(V,S),Y=new q_(V,S,Ne,vt),lt=new J_(V,Y,S,vt,Ne),N=new Z_(V,we,Xt),it=new N_(Ot),st=new uv(C,P,Se,we,vt,it),pt=new Pv(C,Ot),xt=new dv,nt=new yv(Se),Et=new P_(C,P,gt,lt,p,l),mt=new wv(C,lt,we),Mt=new Lv(V,Ne,we,gt),et=new k_(V,Se,Ne),ct=new j_(V,Se,Ne),Ne.programs=st.programs,C.capabilities=we,C.extensions=Se,C.properties=Ot,C.renderLists=xt,C.shadowMap=mt,C.state=gt,C.info=Ne}v!==hn&&(D=new K_(v,e.width,e.height,o,s,r));let ut=new Ku(C,V);this.xr=ut,this.getContext=function(){return V},this.getContextAttributes=function(){return V.getContextAttributes()},this.forceContextLoss=function(){let A=Se.get("WEBGL_lose_context");A&&A.loseContext()},this.forceContextRestore=function(){let A=Se.get("WEBGL_lose_context");A&&A.restoreContext()},this.getPixelRatio=function(){return rt},this.setPixelRatio=function(A){A===void 0||A===rt||(rt=A,this.setSize(Q,ot,!1))},this.getSize=function(A){return A.set(Q,ot)},this.setSize=function(A,G,K=!0){if(ut.isPresenting){Ht("WebGLRenderer: Can't change size while VR device is presenting.");return}Q=A,ot=G,e.width=Math.floor(A*rt),e.height=Math.floor(G*rt),K===!0&&(e.style.width=A+"px",e.style.height=G+"px"),D!==null&&D.setSize(e.width,e.height),this.setViewport(0,0,A,G)},this.getDrawingBufferSize=function(A){return A.set(Q*rt,ot*rt).floor()},this.setDrawingBufferSize=function(A,G,K){Q=A,ot=G,rt=K,e.width=Math.floor(A*K),e.height=Math.floor(G*K),D!==null&&D.setSize(e.width,e.height),this.setViewport(0,0,A,G)},this.setEffects=function(A){if(v===hn){Gt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(A){for(let G=0;G<A.length;G++)if(A[G].isOutputPass===!0){Ht("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}D.setEffects(A||[])},this.getCurrentViewport=function(A){return A.copy(at)},this.getViewport=function(A){return A.copy(Pt)},this.setViewport=function(A,G,K,Z){A.isVector4?Pt.set(A.x,A.y,A.z,A.w):Pt.set(A,G,K,Z),gt.viewport(at.copy(Pt).multiplyScalar(Mn()).round())},this.getScissor=function(A){return A.copy(re)},this.setScissor=function(A,G,K,Z){A.isVector4?re.set(A.x,A.y,A.z,A.w):re.set(A,G,K,Z),gt.scissor(dt.copy(re).multiplyScalar(Mn()).round())},this.getScissorTest=function(){return fe},this.setScissorTest=function(A){gt.setScissorTest(fe=A)},this.setOpaqueSort=function(A){Tt=A},this.setTransparentSort=function(A){Jt=A},this.getClearColor=function(A){return A.copy(Et.getClearColor())},this.setClearColor=function(){Et.setClearColor(...arguments)},this.getClearAlpha=function(){return Et.getClearAlpha()},this.setClearAlpha=function(){Et.setClearAlpha(...arguments)},this.clear=function(A=!0,G=!0,K=!0){let Z=0;if(A){let J=!1;if(q!==null){let _t=q.texture.format;J=m.has(_t)}if(J){let _t=q.texture.type,Rt=g.has(_t),yt=Et.getClearColor(),At=Et.getClearAlpha(),Nt=yt.r,Vt=yt.g,ne=yt.b;Rt?(_[0]=Nt,_[1]=Vt,_[2]=ne,_[3]=At,V.clearBufferuiv(V.COLOR,0,_)):(T[0]=Nt,T[1]=Vt,T[2]=ne,T[3]=At,V.clearBufferiv(V.COLOR,0,T))}else Z|=V.COLOR_BUFFER_BIT}G&&(Z|=V.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),K&&(Z|=V.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),Z!==0&&V.clear(Z)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(A){A.setRenderer(this),U=A},this.dispose=function(){e.removeEventListener("webglcontextlost",Zt,!1),e.removeEventListener("webglcontextrestored",Dt,!1),e.removeEventListener("webglcontextcreationerror",bt,!1),D!==null&&D.dispose(),Et.dispose(),xt.dispose(),nt.dispose(),Xt.dispose(),Ot.dispose(),P.dispose(),lt.dispose(),Y.dispose(),vt.dispose(),Mt.dispose(),st.dispose(),ut.dispose(),ut.removeEventListener("sessionstart",Zh),ut.removeEventListener("sessionend",Jh),rs.stop()};function Zt(A){A.preventDefault(),Pu("WebGLRenderer: Context Lost."),F=!0}function Dt(){Pu("WebGLRenderer: Context Restored."),F=!1;let A=Ne.autoReset,G=mt.enabled,K=mt.autoUpdate,Z=mt.needsUpdate,J=mt.type;Bt(),Ne.autoReset=A,mt.enabled=G,mt.autoUpdate=K,mt.needsUpdate=Z,mt.type=J}function bt(A){Gt("WebGLRenderer: A WebGL context could not be created. Reason: ",A.statusMessage)}function $t(A){let G=A.target;G.removeEventListener("dispose",$t),Ie(G)}function Ie(A){Dn(A),Ot.remove(A)}function Dn(A){let G=Ot.get(A).programs;G!==void 0&&(G.forEach(function(K){st.releaseProgram(K)}),(A.isShaderMaterial||A.isNodeMaterial)&&st.releaseShaderCache(A))}this.renderBufferDirect=function(A,G,K,Z,J,_t){G===null&&(G=fn);let Rt=J.isMesh&&J.matrixWorld.determinantAffine()<0,yt=ng(A,G,K,Z,J);gt.setMaterial(Z,Rt);let At=K.index,Nt=1;if(Z.wireframe===!0){if(At=Y.getWireframeAttribute(K),At===void 0)return;Nt=2}let Vt=K.drawRange,ne=K.attributes.position,kt=Vt.start*Nt,te=(Vt.start+Vt.count)*Nt;_t!==null&&(kt=Math.max(kt,_t.start*Nt),te=Math.min(te,(_t.start+_t.count)*Nt)),At!==null?(kt=Math.max(kt,0),te=Math.min(te,At.count)):ne!=null&&(kt=Math.max(kt,0),te=Math.min(te,ne.count));let Re=te-kt;if(Re<0||Re===1/0)return;vt.setup(J,Z,yt,K,At);let ge,pe=et;if(At!==null&&(ge=S.get(At),pe=ct,pe.setIndex(ge)),J.isMesh)Z.wireframe===!0?(gt.setLineWidth(Z.wireframeLinewidth*Mn()),pe.setMode(V.LINES)):pe.setMode(V.TRIANGLES);else if(J.isLine){let Je=Z.linewidth;Je===void 0&&(Je=1),gt.setLineWidth(Je*Mn()),J.isLineSegments?pe.setMode(V.LINES):J.isLineLoop?pe.setMode(V.LINE_LOOP):pe.setMode(V.LINE_STRIP)}else J.isPoints?pe.setMode(V.POINTS):J.isSprite&&pe.setMode(V.TRIANGLES);if(J.isBatchedMesh)if(Se.get("WEBGL_multi_draw"))pe.renderMultiDraw(J._multiDrawStarts,J._multiDrawCounts,J._multiDrawCount);else{let Je=J._multiDrawStarts,Ct=J._multiDrawCounts,en=J._multiDrawCount,le=At?S.get(At).bytesPerElement:1,as=Ot.get(Z).currentProgram.getUniforms();for(let $e=0;$e<en;$e++)as.setValue(V,"_gl_DrawID",$e),pe.render(Je[$e]/le,Ct[$e])}else if(J.isInstancedMesh)pe.renderInstances(kt,Re,J.count);else if(K.isInstancedBufferGeometry){let Je=K._maxInstanceCount!==void 0?K._maxInstanceCount:1/0,Ct=Math.min(K.instanceCount,Je);pe.renderInstances(kt,Re,Ct)}else pe.render(kt,Re)};function Yh(A,G,K,Z){U!==null&&A.isNodeMaterial&&U.setObject(Z,A),Ee===!0&&it.setState(A,K,!1),A.transparent===!0&&A.side===un&&A.forceSinglePass===!1?(A.side=Fe,A.needsUpdate=!0,br(A,G,Z),A.side=Ji,A.needsUpdate=!0,br(A,G,Z),A.side=un):br(A,G,Z)}this.compile=function(A,G,K=null){K===null&&(K=A),U!==null&&U.renderStart(A,G,K),w=nt.get(K),w.init(G),E.push(w),K.traverseVisible(function(J){J.isLight&&J.layers.test(G.layers)&&(w.pushLight(J),J.castShadow&&w.pushShadow(J))}),A!==K&&A.traverseVisible(function(J){J.isLight&&J.layers.test(G.layers)&&(w.pushLight(J),J.castShadow&&w.pushShadow(J))}),w.setupLights(),U!==null&&U.updateLights(w.state.lightsArray),yn=this.localClippingEnabled,Ee=it.init(this.clippingPlanes,yn),Ee===!0&&it.setGlobalState(this.clippingPlanes,G),U!==null&&mt.render(w.state.shadowsArray,K,G);let Z=new Set;return A.traverse(function(J){if(!(J.isMesh||J.isPoints||J.isLine||J.isSprite))return;let _t=J.material;if(_t)if(Array.isArray(_t))for(let Rt=0;Rt<_t.length;Rt++){let yt=_t[Rt];Yh(yt,K,G,J),Z.add(yt)}else Yh(_t,K,G,J),Z.add(_t)}),w=E.pop(),U!==null&&U.renderEnd(),Z},this.compileAsync=function(A,G,K=null){let Z=this.compile(A,G,K);return new Promise(J=>{function _t(){if(Z.forEach(function(Rt){let At=Ot.get(Rt).currentProgram;(At===void 0||At.isReady())&&Z.delete(Rt)}),Z.size===0){J(A);return}setTimeout(_t,10)}Se.get("KHR_parallel_shader_compile")!==null?_t():setTimeout(_t,10)})};let Ac=null;function tg(A){Ac&&Ac(A)}function Zh(){rs.stop()}function Jh(){rs.start()}let rs=new Yd;rs.setAnimationLoop(tg),typeof self!="undefined"&&rs.setContext(self),this.setAnimationLoop=function(A){Ac=A,ut.setAnimationLoop(A),A===null?rs.stop():rs.start()},ut.addEventListener("sessionstart",Zh),ut.addEventListener("sessionend",Jh),this.render=function(A,G){if(G!==void 0&&G.isCamera!==!0){Gt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(F===!0)return;U!==null&&U.renderStart(A,G);let K=ut.enabled===!0&&ut.isPresenting===!0,Z=D!==null&&(q===null||K)&&D.begin(C,q);if(A.matrixWorldAutoUpdate===!0&&A.updateMatrixWorld(),G.parent===null&&G.matrixWorldAutoUpdate===!0&&G.updateMatrixWorld(),ut.enabled===!0&&ut.isPresenting===!0&&(D===null||D.isCompositing()===!1)&&(ut.cameraAutoUpdate===!0&&ut.updateCamera(G),G=ut.getCamera()),A.isScene===!0&&A.onBeforeRender(C,A,G,q),w=nt.get(A,E.length),w.init(G),w.state.textureUnits=Xt.getTextureUnits(),E.push(w),be.multiplyMatrices(G.projectionMatrix,G.matrixWorldInverse),G.isArrayCamera?He.setFromArrayCamera(G):ee.setFromProjectionMatrix(be,wn,G.reversedDepth),yn=this.localClippingEnabled,Ee=it.init(this.clippingPlanes,yn),R=xt.get(A,x.length),R.init(),x.push(R),this.info.render.frame++,ut.enabled===!0&&ut.isPresenting===!0){let Rt=C.xr.getDepthSensingMesh();Rt!==null&&Tc(Rt,G,-1/0,C.sortObjects)}Tc(A,G,0,C.sortObjects),R.finish(),U!==null&&U.updateLights(w.state.lightsArray),C.sortObjects===!0&&R.sort(Tt,Jt),vn=ut.enabled===!1||ut.isPresenting===!1||ut.hasDepthSensing()===!1,vn&&Et.addToRenderList(R,A),this.info.autoReset===!0&&this.info.reset(),Ee===!0&&it.beginShadows();let J=w.state.shadowsArray;if(mt.render(J,A,G),Ee===!0&&it.endShadows(),(Z&&D.hasRenderPass())===!1){let Rt=R.opaque,yt=R.transmissive;if(w.setupLights(),G.isArrayCamera){let At=G.cameras;if(yt.length>0)for(let Nt=0,Vt=At.length;Nt<Vt;Nt++){let ne=At[Nt];Kh(Rt,yt,A,ne)}vn&&Et.render(A);for(let Nt=0,Vt=At.length;Nt<Vt;Nt++){let ne=At[Nt];$h(R,A,ne,ne.viewport)}}else yt.length>0&&Kh(Rt,yt,A,G),vn&&Et.render(A),$h(R,A,G)}q!==null&&X===0&&(Xt.updateMultisampleRenderTarget(q),Xt.updateRenderTargetMipmap(q)),Z&&D.end(C),A.isScene===!0&&A.onAfterRender(C,A,G),vt.resetDefaultState(),H=-1,$=null,E.pop(),E.length>0?(w=E[E.length-1],Xt.setTextureUnits(w.state.textureUnits),Ee===!0&&it.setGlobalState(C.clippingPlanes,w.state.camera)):w=null,x.pop(),x.length>0?R=x[x.length-1]:R=null,U!==null&&U.renderEnd()};function Tc(A,G,K,Z){if(A.visible===!1)return;if(A.layers.test(G.layers)){if(A.isGroup)K=A.renderOrder;else if(A.isLOD)A.autoUpdate===!0&&A.update(G);else if(A.isLight)w.pushLight(A),A.castShadow&&w.pushShadow(A);else if(A.isSprite){let Rt=G.isArrayCamera?He:ee;if(!A.frustumCulled||A.intersectsFrustum(Rt)){Z&&We.setFromMatrixPosition(A.matrixWorld).applyMatrix4(be);let yt=lt.update(A),At=A.material;At.visible&&R.push(A,yt,At,K,We.z,null,G)}}else if(A.isMesh||A.isLine||A.isPoints){let Rt=G.isArrayCamera?He:ee;if(!A.frustumCulled||A.intersectsFrustum(Rt)){let yt=lt.update(A),At=A.material;if(Z&&(A.boundingSphere!==void 0?(A.boundingSphere===null&&A.computeBoundingSphere(),We.copy(A.boundingSphere.center)):(yt.boundingSphere===null&&yt.computeBoundingSphere(),We.copy(yt.boundingSphere.center)),We.applyMatrix4(A.matrixWorld).applyMatrix4(be)),Array.isArray(At)){let Nt=yt.groups;for(let Vt=0,ne=Nt.length;Vt<ne;Vt++){let kt=Nt[Vt],te=At[kt.materialIndex];te&&te.visible&&R.push(A,yt,te,K,We.z,kt,G)}}else At.visible&&R.push(A,yt,At,K,We.z,null,G)}}}let _t=A.children;for(let Rt=0,yt=_t.length;Rt<yt;Rt++)Tc(_t[Rt],G,K,Z)}function $h(A,G,K,Z){let{opaque:J,transmissive:_t,transparent:Rt}=A;w.setupLightsView(K),Ee===!0&&it.setGlobalState(C.clippingPlanes,K),Z&&gt.viewport(at.copy(Z)),J.length>0&&za(J,G,K),_t.length>0&&za(_t,G,K),Rt.length>0&&za(Rt,G,K),gt.buffers.depth.setTest(!0),gt.buffers.depth.setMask(!0),gt.buffers.color.setMask(!0),gt.setPolygonOffset(!1)}function Kh(A,G,K,Z){if((K.isScene===!0?K.overrideMaterial:null)!==null)return;if(w.state.transmissionRenderTarget[Z.id]===void 0){let kt=Se.has("EXT_color_buffer_half_float")||Se.has("EXT_color_buffer_float");w.state.transmissionRenderTarget[Z.id]=new mn(1,1,{generateMipmaps:!0,type:kt?Yn:hn,minFilter:_s,samples:Math.max(4,we.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:ie.workingColorSpace})}let _t=w.state.transmissionRenderTarget[Z.id],Rt=Z.viewport||at;_t.setSize(Rt.z*C.transmissionResolutionScale,Rt.w*C.transmissionResolutionScale);let yt=C.getRenderTarget(),At=C.getActiveCubeFace(),Nt=C.getActiveMipmapLevel();C.setRenderTarget(_t),C.getClearColor(tt),B=C.getClearAlpha(),B<1&&C.setClearColor(16777215,.5),C.clear(),vn&&Et.render(K);let Vt=C.toneMapping;C.toneMapping=hi;let ne=Z.viewport;if(Z.viewport!==void 0&&(Z.viewport=void 0),w.setupLightsView(Z),Ee===!0&&it.setGlobalState(C.clippingPlanes,Z),za(A,K,Z),Xt.updateMultisampleRenderTarget(_t),Xt.updateRenderTargetMipmap(_t),Se.has("WEBGL_multisampled_render_to_texture")===!1){let kt=!1;for(let te=0,Re=G.length;te<Re;te++){let ge=G[te],{object:pe,geometry:Je,material:Ct,group:en}=ge;if(Ct.side===un&&pe.layers.test(Z.layers)){let le=Ct.side;Ct.side=Fe,Ct.needsUpdate=!0,Qh(pe,K,Z,Je,Ct,en),Ct.side=le,Ct.needsUpdate=!0,kt=!0}}kt===!0&&(Xt.updateMultisampleRenderTarget(_t),Xt.updateRenderTargetMipmap(_t))}C.setRenderTarget(yt,At,Nt),C.setClearColor(tt,B),ne!==void 0&&(Z.viewport=ne),C.toneMapping=Vt}function za(A,G,K){let Z=G.isScene===!0?G.overrideMaterial:null;for(let J=0,_t=A.length;J<_t;J++){let Rt=A[J],{object:yt,geometry:At,group:Nt}=Rt,Vt=Rt.material;Vt.allowOverride===!0&&Z!==null&&(Vt=Z),yt.layers.test(K.layers)&&Qh(yt,G,K,At,Vt,Nt)}}function Qh(A,G,K,Z,J,_t){U!==null&&J.isNodeMaterial&&U.setObject(A,J),A.onBeforeRender(C,G,K,Z,J,_t),A.modelViewMatrix.multiplyMatrices(K.matrixWorldInverse,A.matrixWorld),A.normalMatrix.getNormalMatrix(A.modelViewMatrix),J.onBeforeRender(C,G,K,Z,A,_t),J.transparent===!0&&J.side===un&&J.forceSinglePass===!1?(J.side=Fe,J.needsUpdate=!0,C.renderBufferDirect(K,G,Z,J,A,_t),J.side=Ji,J.needsUpdate=!0,C.renderBufferDirect(K,G,Z,J,A,_t),J.side=un):C.renderBufferDirect(K,G,Z,J,A,_t),A.onAfterRender(C,G,K,Z,J,_t)}function tf(A){let G=0;for(let K of A)K.texture!==null&&G++;return G}function br(A,G,K){G.isScene!==!0&&(G=fn);let Z=Ot.get(A),J=w.state.lights,_t=w.state.shadowsArray,Rt=J.state.version,yt=st.getParameters(A,J.state,_t,G,K,w.state.lightProbeGridArray),At=st.getProgramCacheKey(yt),Nt=Z.programs;Z.environment=A.isMeshStandardMaterial||A.isMeshLambertMaterial||A.isMeshPhongMaterial?G.environment:null,Z.fog=G.fog;let Vt=A.isMeshStandardMaterial||A.isMeshLambertMaterial&&!A.envMap||A.isMeshPhongMaterial&&!A.envMap;Z.envMap=P.get(A.envMap||Z.environment,Vt),Z.envMapRotation=Z.environment!==null&&A.envMap===null?G.environmentRotation:A.envMapRotation,Nt===void 0&&(A.addEventListener("dispose",$t),Nt=new Map,Z.programs=Nt,Z.programVariants=new Map);let ne=Nt.get(At);if(ne!==void 0){if(Z.currentProgram===ne&&Z.lightsStateVersion===Rt)return nf(A,yt),ne}else yt.uniforms=st.getUniforms(A),U!==null&&A.isNodeMaterial&&U.build(A,K,yt),A.onBeforeCompile(yt,C),ne=st.acquireProgram(yt,At),Nt.set(At,ne),Z.uniforms=yt.uniforms;let kt=Z.uniforms;return(!A.isShaderMaterial&&!A.isRawShaderMaterial||A.clipping===!0)&&(kt.clippingPlanes=it.uniform),nf(A,yt),Z.needsLights=sg(A),Z.lightsStateVersion=Rt,Z.needsLights&&(kt.ambientLightColor.value=J.state.ambient,kt.sunLights.value=J.state.sun,kt.sunLightShadows.value=J.state.sunShadow,kt.directionalLights.value=J.state.directional,kt.directionalLightShadows.value=J.state.directionalShadow,kt.spotLights.value=J.state.spot,kt.spotLightShadows.value=J.state.spotShadow,kt.rectAreaLights.value=J.state.rectArea,kt.ltc_1.value=J.state.rectAreaLTC1,kt.ltc_2.value=J.state.rectAreaLTC2,kt.pointLights.value=J.state.point,kt.pointLightShadows.value=J.state.pointShadow,kt.hemisphereLights.value=J.state.hemi,kt.sunShadowMatrix.value=J.state.sunShadowMatrix,kt.sunShadowCascade.value=J.state.sunShadowCascade,kt.directionalShadowMatrix.value=J.state.directionalShadowMatrix,kt.spotLightMatrix.value=J.state.spotLightMatrix,kt.spotLightMap.value=J.state.spotLightMap,kt.pointShadowMatrix.value=J.state.pointShadowMatrix),Z.numLightProbeGrids=tf(w.state.lightProbeGridArray),Z.currentProgram=ne,Z.uniformsList=null,ne}function eg(A,G,K,Z,J){let _t=Ot.get(A),Rt=_t.currentProgram.id+","+Z+","+J,yt=_t.programVariants.get(Rt);return yt===void 0?(yt=br(A,G,K),_t.programVariants.set(Rt,yt)):(_t.currentProgram=yt,_t.uniformsList=null,_t.outputColorSpace=Z,_t.toneMapping=J),yt}function ef(A){if(A.uniformsList===null){let G=A.currentProgram.getUniforms();A.uniformsList=lr.seqWithValue(G.seq,A.uniforms)}return A.uniformsList}function nf(A,G){let K=Ot.get(A);K.outputColorSpace=G.outputColorSpace,K.batching=G.batching,K.batchingColor=G.batchingColor,K.instancing=G.instancing,K.instancingColor=G.instancingColor,K.instancingMorph=G.instancingMorph,K.skinning=G.skinning,K.morphTargets=G.morphTargets,K.morphNormals=G.morphNormals,K.morphColors=G.morphColors,K.morphTargetsCount=G.morphTargetsCount,K.numClippingPlanes=G.numClippingPlanes,K.numIntersection=G.numClipIntersection,K.vertexAlphas=G.vertexAlphas,K.vertexTangents=G.vertexTangents,K.toneMapping=G.toneMapping}function ng(A,G,K,Z,J){G.isScene!==!0&&(G=fn),Xt.resetTextureUnits();let _t=G.fog,Rt=Z.isMeshStandardMaterial||Z.isMeshLambertMaterial||Z.isMeshPhongMaterial?G.environment:null,yt=q===null?C.outputColorSpace:q.isXRRenderTarget===!0?q.texture.colorSpace:ie.workingColorSpace,At=Z.isMeshStandardMaterial||Z.isMeshLambertMaterial&&!Z.envMap||Z.isMeshPhongMaterial&&!Z.envMap,Nt=P.get(Z.envMap||Rt,At),Vt=Z.vertexColors===!0&&!!K.attributes.color&&K.attributes.color.itemSize===4,ne=!!K.attributes.tangent&&(!!Z.normalMap||Z.anisotropy>0),kt=!!K.morphAttributes.position,te=!!K.morphAttributes.normal,Re=!!K.morphAttributes.color,ge=hi;Z.toneMapped&&(q===null||q.isXRRenderTarget===!0)&&(ge=C.toneMapping);let pe=K.morphAttributes.position||K.morphAttributes.normal||K.morphAttributes.color,Je=pe!==void 0?pe.length:0,Ct=Ot.get(Z),en=w.state.lights;if(Ee===!0&&(yn===!0||A!==$)){let ye=A===$&&Z.id===H;it.setState(Z,A,ye)}let le=!1,as=!1;Z.version===Ct.__version?Ct.needsLights&&Ct.lightsStateVersion!==en.state.version||J.isBatchedMesh&&Ct.batching===!1||!J.isBatchedMesh&&Ct.batching===!0||J.isBatchedMesh&&Ct.batchingColor===!0&&J._colorsTexture===null||J.isBatchedMesh&&Ct.batchingColor===!1&&J._colorsTexture!==null||J.isInstancedMesh&&Ct.instancing===!1||!J.isInstancedMesh&&Ct.instancing===!0||J.isSkinnedMesh&&Ct.skinning===!1||!J.isSkinnedMesh&&Ct.skinning===!0||J.isInstancedMesh&&Ct.instancingColor===!0&&J.instanceColor===null||J.isInstancedMesh&&Ct.instancingColor===!1&&J.instanceColor!==null||J.isInstancedMesh&&Ct.instancingMorph===!0&&J.morphTexture===null||J.isInstancedMesh&&Ct.instancingMorph===!1&&J.morphTexture!==null||Ct.envMap!==Nt||Z.fog===!0&&Ct.fog!==_t||Ct.numClippingPlanes!==void 0&&(Ct.numClippingPlanes!==it.numPlanes||Ct.numIntersection!==it.numIntersection)||Ct.vertexAlphas!==Vt||Ct.vertexTangents!==ne||Ct.morphTargets!==kt||Ct.morphNormals!==te||Ct.morphColors!==Re||Ct.morphTargetsCount!==Je||Ct.numLightProbeGrids!==tf(w.state.lightProbeGridArray)?le=!0:(Ct.outputColorSpace!==yt||Ct.toneMapping!==ge)&&(as=!0):(le=!0,Ct.__version=Z.version);let $e=Ct.currentProgram;(le===!0||as===!0)&&($e=as===!0?eg(Z,G,J,yt,ge):br(Z,G,J),U&&Z.isNodeMaterial&&U.onUpdateProgram(Z,$e,Ct));let Oa=!1,Oi=!1,os=!1,ae=$e.getUniforms(),Ve=Ct.uniforms;if(gt.useProgram($e.program)&&(Oa=!0,Oi=!0,os=!0),Z.id!==H&&(H=Z.id,Oi=!0),Oa||$!==A){gt.buffers.depth.getReversed()&&A.reversedDepth!==!0&&(A._reversedDepth=!0,A.updateProjectionMatrix()),ae.setValue(V,"projectionMatrix",A.projectionMatrix),ae.setValue(V,"viewMatrix",A.matrixWorldInverse);let Ue=ae.map.cameraPosition;Ue!==void 0&&Ue.setValue(V,kn.setFromMatrixPosition(A.matrixWorld)),we.logarithmicDepthBuffer&&ae.setValue(V,"logDepthBufFC",2/(Math.log(A.far+1)/Math.LN2)),(Z.isMeshPhongMaterial||Z.isMeshToonMaterial||Z.isMeshLambertMaterial||Z.isMeshBasicMaterial||Z.isMeshStandardMaterial||Z.isShaderMaterial)&&ae.setValue(V,"isOrthographic",A.isOrthographicCamera===!0),$!==A&&($=A,Oi=!0,os=!0)}if(Ct.needsLights&&(en.state.sunShadowMap.length>0&&ae.setValue(V,"sunShadowMap",en.state.sunShadowMap,Xt),en.state.directionalShadowMap.length>0&&ae.setValue(V,"directionalShadowMap",en.state.directionalShadowMap,Xt),en.state.spotShadowMap.length>0&&ae.setValue(V,"spotShadowMap",en.state.spotShadowMap,Xt),en.state.pointShadowMap.length>0&&ae.setValue(V,"pointShadowMap",en.state.pointShadowMap,Xt)),J.isSkinnedMesh){ae.setOptional(V,J,"bindMatrix"),ae.setOptional(V,J,"bindMatrixInverse");let ye=J.skeleton;ye&&(ye.boneTexture===null&&ye.computeBoneTexture(),ae.setValue(V,"boneTexture",ye.boneTexture,Xt))}J.isBatchedMesh&&(ae.setOptional(V,J,"batchingTexture"),ae.setValue(V,"batchingTexture",J._matricesTexture,Xt),ae.setOptional(V,J,"batchingIdTexture"),ae.setValue(V,"batchingIdTexture",J._indirectTexture,Xt),ae.setOptional(V,J,"batchingColorTexture"),J._colorsTexture!==null&&ae.setValue(V,"batchingColorTexture",J._colorsTexture,Xt));let Nn=K.morphAttributes;if((Nn.position!==void 0||Nn.normal!==void 0||Nn.color!==void 0)&&N.update(J,K,$e),(Oi||Ct.receiveShadow!==J.receiveShadow)&&(Ct.receiveShadow=J.receiveShadow,ae.setValue(V,"receiveShadow",J.receiveShadow)),(Z.isMeshStandardMaterial||Z.isMeshLambertMaterial||Z.isMeshPhongMaterial)&&Z.envMap===null&&G.environment!==null&&(Ve.envMapIntensity.value=G.environmentIntensity),Ve.dfgLUT!==void 0&&(Ve.dfgLUT.value=Dv()),Oi){if(ae.setValue(V,"toneMappingExposure",C.toneMappingExposure),Ct.needsLights&&ig(Ve,os),_t&&Z.fog===!0&&pt.refreshFogUniforms(Ve,_t),pt.refreshMaterialUniforms(Ve,Z,rt,ot,w.state.transmissionRenderTarget[A.id]),Ct.needsLights&&Ct.numLightProbeGrids>0){let ye=b,Ue=0;for(let ni of w.state.lightProbeGridArray)ni.texture!==null&&(ye.textures[Ue]=ni.texture,ye.min[Ue]=ni.boundingBox.min,ye.max[Ue]=ni.boundingBox.max,ye.resolution[Ue]=ni.resolution,ye.intensity[Ue]=ni.intensity,Ue++);for(let ni in ye)ye[ni].length=Ue;Ve.probesSH.value=ye.textures,Ve.probesMin.value=ye.min,Ve.probesMax.value=ye.max,Ve.probesResolution.value=ye.resolution,Ve.probesIntensity.value=ye.intensity}lr.upload(V,ef(Ct),Ve,Xt)}if(Z.isShaderMaterial&&Z.uniformsNeedUpdate===!0&&(lr.upload(V,ef(Ct),Ve,Xt),Z.uniformsNeedUpdate=!1),Z.isSpriteMaterial&&ae.setValue(V,"center",J.center),ae.setValue(V,"modelViewMatrix",J.modelViewMatrix),ae.setValue(V,"normalMatrix",J.normalMatrix),ae.setValue(V,"modelMatrix",J.matrixWorld),Z.uniformsGroups!==void 0){let ye=Z.uniformsGroups;for(let Ue=0,ni=ye.length;Ue<ni;Ue++){let rf=ye[Ue];Mt.update(rf,$e),Mt.bind(rf,$e)}}return $e}function ig(A,G){A.ambientLightColor.needsUpdate=G,A.sunLights.needsUpdate=G,A.sunLightShadows.needsUpdate=G,A.directionalLights.needsUpdate=G,A.directionalLightShadows.needsUpdate=G,A.pointLights.needsUpdate=G,A.pointLightShadows.needsUpdate=G,A.spotLights.needsUpdate=G,A.spotLightShadows.needsUpdate=G,A.rectAreaLights.needsUpdate=G,A.hemisphereLights.needsUpdate=G}function sg(A){return A.isMeshLambertMaterial||A.isMeshToonMaterial||A.isMeshPhongMaterial||A.isMeshStandardMaterial||A.isShadowMaterial||A.isShaderMaterial&&A.lights===!0}this.getActiveCubeFace=function(){return W},this.getActiveMipmapLevel=function(){return X},this.getRenderTarget=function(){return q},this.setRenderTargetTextures=function(A,G,K){let Z=Ot.get(A);Z.__autoAllocateDepthBuffer=A.resolveDepthBuffer===!1,Z.__autoAllocateDepthBuffer===!1&&(Z.__useRenderToTexture=!1),Ot.get(A.texture).__webglTexture=G,Ot.get(A.depthTexture).__webglTexture=Z.__autoAllocateDepthBuffer?void 0:K,Z.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(A,G){let K=Ot.get(A);K.__webglFramebuffer=G,K.__useDefaultFramebuffer=G===void 0},this.setRenderTarget=function(A,G=0,K=0){q=A,W=G,X=K;let Z=null,J=!1,_t=!1;if(A){let yt=Ot.get(A);if(yt.__useDefaultFramebuffer!==void 0){gt.bindFramebuffer(V.FRAMEBUFFER,yt.__webglFramebuffer),at.copy(A.viewport),dt.copy(A.scissor),wt=A.scissorTest,gt.viewport(at),gt.scissor(dt),gt.setScissorTest(wt),H=-1;return}else if(yt.__webglFramebuffer===void 0)Xt.setupRenderTarget(A);else if(yt.__hasExternalTextures)Xt.rebindTextures(A,Ot.get(A.texture).__webglTexture,Ot.get(A.depthTexture).__webglTexture);else if(A.depthBuffer){let Vt=A.depthTexture;if(yt.__boundDepthTexture!==Vt){if(Vt!==null&&Ot.has(Vt)&&(A.width!==Vt.image.width||A.height!==Vt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Xt.setupDepthRenderbuffer(A)}}let At=A.texture;(At.isData3DTexture||At.isDataArrayTexture||At.isCompressedArrayTexture)&&(_t=!0);let Nt=Ot.get(A).__webglFramebuffer;A.isWebGLCubeRenderTarget?(Array.isArray(Nt[G])?Z=Nt[G][K]:Z=Nt[G],J=!0):A.samples>0&&Xt.useMultisampledRTT(A)===!1?Z=Ot.get(A).__webglMultisampledFramebuffer:Array.isArray(Nt)?Z=Nt[K]:Z=Nt,at.copy(A.viewport),dt.copy(A.scissor),wt=A.scissorTest}else at.copy(Pt).multiplyScalar(rt).round(),dt.copy(re).multiplyScalar(rt).round(),wt=fe;if(K!==0&&(Z=L),gt.bindFramebuffer(V.FRAMEBUFFER,Z)&&gt.drawBuffers(A,Z),gt.viewport(at),gt.scissor(dt),gt.setScissorTest(wt),J){let yt=Ot.get(A.texture);V.framebufferTexture2D(V.FRAMEBUFFER,V.COLOR_ATTACHMENT0,V.TEXTURE_CUBE_MAP_POSITIVE_X+G,yt.__webglTexture,K)}else if(_t){let yt=G;for(let At=0;At<A.textures.length;At++){let Nt=Ot.get(A.textures[At]);V.framebufferTextureLayer(V.FRAMEBUFFER,V.COLOR_ATTACHMENT0+At,Nt.__webglTexture,K,yt)}}else if(A!==null&&K!==0){let yt=Ot.get(A.texture);V.framebufferTexture2D(V.FRAMEBUFFER,V.COLOR_ATTACHMENT0,V.TEXTURE_2D,yt.__webglTexture,K)}H=-1};function sf(A){let G=Ot.get(A);return(G.__readFormat!==A.format||G.__readType!==A.type)&&(G.__readFormat=A.format,G.__readType=A.type,G.__formatReadable=we.textureFormatReadable(A.format),G.__typeReadable=we.textureTypeReadable(A.type)),G}this.readRenderTargetPixels=function(A,G,K,Z,J,_t,Rt,yt=0){if(!(A&&A.isWebGLRenderTarget)){Gt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let At=Ot.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&Rt!==void 0&&(At=At[Rt]),Array.isArray(At)&&(At=At[0]),At){let Nt=gt.getBoundFramebuffer(V.READ_FRAMEBUFFER);gt.bindFramebuffer(V.READ_FRAMEBUFFER,At);try{let Vt=A.textures[yt],ne=Vt.format,kt=Vt.type;A.textures.length>1&&V.readBuffer(V.COLOR_ATTACHMENT0+yt);let te=sf(Vt);if(te.__formatReadable===!1){Gt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(te.__typeReadable===!1){Gt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}G>=0&&G<=A.width-Z&&K>=0&&K<=A.height-J&&V.readPixels(G,K,Z,J,ft.convert(ne),ft.convert(kt),_t)}finally{gt.bindFramebuffer(V.READ_FRAMEBUFFER,Nt)}}},this.readRenderTargetPixelsAsync=async function(A,G,K,Z,J,_t,Rt,yt=0){if(!(A&&A.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let At=Ot.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&Rt!==void 0&&(At=At[Rt]),Array.isArray(At)&&(At=At[0]),At)if(G>=0&&G<=A.width-Z&&K>=0&&K<=A.height-J){let Nt=gt.getBoundFramebuffer(V.READ_FRAMEBUFFER);gt.bindFramebuffer(V.READ_FRAMEBUFFER,At);let Vt=A.textures[yt],ne=Vt.format,kt=Vt.type;A.textures.length>1&&V.readBuffer(V.COLOR_ATTACHMENT0+yt);let te=sf(Vt);if(te.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(te.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Re=V.createBuffer();V.bindBuffer(V.PIXEL_PACK_BUFFER,Re),V.bufferData(V.PIXEL_PACK_BUFFER,_t.byteLength,V.STREAM_READ),V.readPixels(G,K,Z,J,ft.convert(ne),ft.convert(kt),0),V.bindBuffer(V.PIXEL_PACK_BUFFER,null),gt.bindFramebuffer(V.READ_FRAMEBUFFER,Nt);let ge=V.fenceSync(V.SYNC_GPU_COMMANDS_COMPLETE,0);return V.flush(),await Md(V,ge,4),V.bindBuffer(V.PIXEL_PACK_BUFFER,Re),V.getBufferSubData(V.PIXEL_PACK_BUFFER,0,_t),V.bindBuffer(V.PIXEL_PACK_BUFFER,null),V.deleteBuffer(Re),V.deleteSync(ge),_t}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(A,G=null,K=0){let Z=Math.pow(2,-K),J=Math.floor(A.image.width*Z),_t=Math.floor(A.image.height*Z),Rt=G!==null?G.x:0,yt=G!==null?G.y:0;Xt.setTexture2D(A,0),gt.activeTexture(V.TEXTURE0),V.copyTexSubImage2D(V.TEXTURE_2D,K,0,0,Rt,yt,J,_t),gt.unbindTexture()},this.copyTextureToTexture=function(A,G,K=null,Z=null,J=0,_t=0){let Rt,yt,At,Nt,Vt,ne,kt,te,Re,ge=A.isCompressedTexture?A.mipmaps[_t]:A.image;if(K!==null)Rt=K.max.x-K.min.x,yt=K.max.y-K.min.y,At=K.isBox3?K.max.z-K.min.z:1,Nt=K.min.x,Vt=K.min.y,ne=K.isBox3?K.min.z:0;else{let ae=Math.pow(2,-J);Rt=Math.floor(A.width*ae),yt=Math.floor(A.height*ae),A.isDataArrayTexture?At=ge.depth:A.isData3DTexture?At=Math.floor(ge.depth*ae):At=1,Nt=0,Vt=0,ne=0}Z!==null?(kt=Z.x,te=Z.y,Re=Z.z):(kt=0,te=0,Re=0);let pe=ft.convert(G.format),Je=ft.convert(G.type),Ct;G.isData3DTexture?(Xt.setTexture3D(G,0),Ct=V.TEXTURE_3D):G.isDataArrayTexture||G.isCompressedArrayTexture?(Xt.setTexture2DArray(G,0),Ct=V.TEXTURE_2D_ARRAY):(Xt.setTexture2D(G,0),Ct=V.TEXTURE_2D),gt.activeTexture(V.TEXTURE0),gt.pixelStorei(V.UNPACK_FLIP_Y_WEBGL,G.flipY),gt.pixelStorei(V.UNPACK_PREMULTIPLY_ALPHA_WEBGL,G.premultiplyAlpha),gt.pixelStorei(V.UNPACK_ALIGNMENT,G.unpackAlignment);let en=gt.getParameter(V.UNPACK_ROW_LENGTH),le=gt.getParameter(V.UNPACK_IMAGE_HEIGHT),as=gt.getParameter(V.UNPACK_SKIP_PIXELS),$e=gt.getParameter(V.UNPACK_SKIP_ROWS),Oa=gt.getParameter(V.UNPACK_SKIP_IMAGES);gt.pixelStorei(V.UNPACK_ROW_LENGTH,ge.width),gt.pixelStorei(V.UNPACK_IMAGE_HEIGHT,ge.height),gt.pixelStorei(V.UNPACK_SKIP_PIXELS,Nt),gt.pixelStorei(V.UNPACK_SKIP_ROWS,Vt),gt.pixelStorei(V.UNPACK_SKIP_IMAGES,ne);let Oi=A.isDataArrayTexture||A.isData3DTexture,os=G.isDataArrayTexture||G.isData3DTexture;if(A.isDepthTexture){let ae=Ot.get(A),Ve=Ot.get(G),Nn=Ot.get(ae.__renderTarget),ye=Ot.get(Ve.__renderTarget);gt.bindFramebuffer(V.READ_FRAMEBUFFER,Nn.__webglFramebuffer),gt.bindFramebuffer(V.DRAW_FRAMEBUFFER,ye.__webglFramebuffer);for(let Ue=0;Ue<At;Ue++)Oi&&(V.framebufferTextureLayer(V.READ_FRAMEBUFFER,V.COLOR_ATTACHMENT0,Ot.get(A).__webglTexture,J,ne+Ue),V.framebufferTextureLayer(V.DRAW_FRAMEBUFFER,V.COLOR_ATTACHMENT0,Ot.get(G).__webglTexture,_t,Re+Ue)),V.blitFramebuffer(Nt,Vt,Nt+Rt,Vt+yt,kt,te,kt+Rt,te+yt,V.DEPTH_BUFFER_BIT,V.NEAREST);gt.bindFramebuffer(V.READ_FRAMEBUFFER,null),gt.bindFramebuffer(V.DRAW_FRAMEBUFFER,null)}else if(J!==0||A.isRenderTargetTexture||Ot.has(A)){let ae=Ot.get(A),Ve=Ot.get(G);gt.bindFramebuffer(V.READ_FRAMEBUFFER,z),gt.bindFramebuffer(V.DRAW_FRAMEBUFFER,O);for(let Nn=0;Nn<At;Nn++)Oi?V.framebufferTextureLayer(V.READ_FRAMEBUFFER,V.COLOR_ATTACHMENT0,ae.__webglTexture,J,ne+Nn):V.framebufferTexture2D(V.READ_FRAMEBUFFER,V.COLOR_ATTACHMENT0,V.TEXTURE_2D,ae.__webglTexture,J),os?V.framebufferTextureLayer(V.DRAW_FRAMEBUFFER,V.COLOR_ATTACHMENT0,Ve.__webglTexture,_t,Re+Nn):V.framebufferTexture2D(V.DRAW_FRAMEBUFFER,V.COLOR_ATTACHMENT0,V.TEXTURE_2D,Ve.__webglTexture,_t),J!==0?V.blitFramebuffer(Nt,Vt,Nt+Rt,Vt+yt,kt,te,kt+Rt,te+yt,V.COLOR_BUFFER_BIT,V.NEAREST):os?V.copyTexSubImage3D(Ct,_t,kt,te,Re+Nn,Nt,Vt,Rt,yt):V.copyTexSubImage2D(Ct,_t,kt,te,Nt,Vt,Rt,yt);gt.bindFramebuffer(V.READ_FRAMEBUFFER,null),gt.bindFramebuffer(V.DRAW_FRAMEBUFFER,null)}else os?A.isDataTexture||A.isData3DTexture?V.texSubImage3D(Ct,_t,kt,te,Re,Rt,yt,At,pe,Je,ge.data):G.isCompressedArrayTexture?V.compressedTexSubImage3D(Ct,_t,kt,te,Re,ge.width,ge.height,At,pe,ge.data):V.texSubImage3D(Ct,_t,kt,te,Re,Rt,yt,At,pe,Je,ge):A.isDataTexture?V.texSubImage2D(V.TEXTURE_2D,_t,kt,te,Rt,yt,pe,Je,ge.data):A.isCompressedTexture?V.compressedTexSubImage2D(V.TEXTURE_2D,_t,kt,te,ge.width,ge.height,pe,ge.data):V.texSubImage2D(V.TEXTURE_2D,_t,kt,te,Rt,yt,pe,Je,ge);gt.pixelStorei(V.UNPACK_ROW_LENGTH,en),gt.pixelStorei(V.UNPACK_IMAGE_HEIGHT,le),gt.pixelStorei(V.UNPACK_SKIP_PIXELS,as),gt.pixelStorei(V.UNPACK_SKIP_ROWS,$e),gt.pixelStorei(V.UNPACK_SKIP_IMAGES,Oa),_t===0&&G.generateMipmaps===!0&&G.mipmapsAutoUpdate===!0&&V.generateMipmap(Ct),gt.unbindTexture()},this.initRenderTarget=function(A){Ot.get(A).__webglFramebuffer===void 0&&Xt.setupRenderTarget(A)},this.initTexture=function(A){A.isCubeTexture?Xt.setTextureCube(A,0):A.isData3DTexture?Xt.setTexture3D(A,0):A.isDataArrayTexture||A.isCompressedArrayTexture?Xt.setTexture2DArray(A,0):Xt.setTexture2D(A,0),gt.unbindTexture()},this.resetState=function(){W=0,X=0,q=null,gt.reset(),vt.reset()},typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return wn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=ie._getDrawingBufferColorSpace(t),e.unpackColorSpace=ie._getUnpackColorSpace()}};var th=new Map,pa=()=>th.clear(),Ms=(n,t)=>{let e=th.get(n);return e||(e=t(),e.index&&(e=e.toNonIndexed()),th.set(n,e)),e};function rp(n,t,e,i){let s=n/2,r=t/2,a=e/2,o=[],l=[];i=Math.min(i,s*.9,r*.9,a*.9);let c=(d,p,v,m)=>[p*(d===0?s:s-i),v*(d===1?r:r-i),m*(d===2?a:a-i)],u=(d,p,v)=>{let m=[p[0]-d[0],p[1]-d[1],p[2]-d[2]],g=[v[0]-d[0],v[1]-d[1],v[2]-d[2]],_=[m[1]*g[2]-m[2]*g[1],m[2]*g[0]-m[0]*g[2],m[0]*g[1]-m[1]*g[0]],T=Math.hypot(..._)||1;if(_=_.map(b=>b/T),_[0]*(d[0]+p[0]+v[0])+_[1]*(d[1]+p[1]+v[1])+_[2]*(d[2]+p[2]+v[2])<0){let b=p;p=v,v=b,_=_.map(R=>-R)}o.push(...d,...p,...v),l.push(..._,..._,..._)},h=(d,p,v,m)=>{u(d,p,v),u(d,v,m)};for(let d of[-1,1])h(c(0,d,-1,-1),c(0,d,1,-1),c(0,d,1,1),c(0,d,-1,1)),h(c(1,-1,d,-1),c(1,1,d,-1),c(1,1,d,1),c(1,-1,d,1)),h(c(2,-1,-1,d),c(2,1,-1,d),c(2,1,1,d),c(2,-1,1,d));for(let d of[-1,1])for(let p of[-1,1]){h(c(0,d,p,-1),c(0,d,p,1),c(1,d,p,1),c(1,d,p,-1)),h(c(0,d,-1,p),c(0,d,1,p),c(2,d,1,p),c(2,d,-1,p)),h(c(1,-1,d,p),c(1,1,d,p),c(2,1,d,p),c(2,-1,d,p));for(let v of[-1,1])u(c(0,d,p,v),c(1,d,p,v),c(2,d,p,v))}let f=new Me;return f.setAttribute("position",new qt(o,3)),f.setAttribute("normal",new qt(l,3)),f}var Qu=new ue,ap=new Wt,Be=new j,Nv=new j,Uv=new An,Fv=new Vn,Qi=new Lt,zv=new j(1,1,1),It=class{constructor(){this.p=[],this.n=[],this.c=[]}add(t,e,i=0,s=0,r=0,a=0,o=0,l=0,c=0,u=zv){Qu.compose(Be.set(i,s,r),Uv.setFromEuler(Fv.set(a,o,l)),Nv.copy(u)),ap.getNormalMatrix(Qu);let h=t.attributes.position,f=t.attributes.normal;Qi.set(e);let d=1e9,p=-1e9;if(c)for(let v=0;v<h.count;v++){let m=h.getY(v);m<d&&(d=m),m>p&&(p=m)}for(let v=0;v<h.count;v++){let m=c?1-c*(1-(h.getY(v)-d)/(p-d||1)):1;Be.fromBufferAttribute(h,v).applyMatrix4(Qu),this.p.push(Be.x,Be.y,Be.z),Be.fromBufferAttribute(f,v).applyMatrix3(ap).normalize(),this.n.push(Be.x,Be.y,Be.z),this.c.push(Qi.r*m,Qi.g*m,Qi.b*m)}return this}box(t,e,i,s,r,a,o,l=.15,c=0,u=0){return this.add(Ms(`c${r},${a},${o},${l}`,()=>l?rp(r,a,o,l):new Hn(r,a,o)),t,e,i,s,0,c,0,u)}rbox(t,e,i,s,r,a,o,l,c,u,h){return this.add(Ms(`c${r},${a},${o},${l}`,()=>l?rp(r,a,o,l):new Hn(r,a,o)),t,e,i,s,c,u,h)}cyl(t,e,i,s,r,a,o,l=10,c=0,u=0,h=0){return this.add(Ms(`y${r},${a},${o},${l}`,()=>new qi(r,a,o,l)),t,e,i,s,c,u,h)}cone(t,e,i,s,r,a,o=8,l=0){return this.add(Ms(`k${r},${a},${o}`,()=>new ms(r,a,o)),t,e,i,s,0,l,0)}ball(t,e,i,s,r,a=1,o=1){return this.add(Ms(`i${r},${a}`,()=>new Wn(r,a)),t,e,i,s,0,0,0,0,Ov.set(1,o,1))}dome(t,e,i,s,r,a=12){return this.add(Ms(`d${r},${a}`,()=>new Li(r,a,4,0,Math.PI*2,0,Math.PI/2)),t,e,i,s)}torus(t,e,i,s,r,a,o=0,l=0,c=Math.PI*2,u=12){return this.add(Ms(`t${r},${a},${c},${u}`,()=>new qn(r,a,5,u,c)),t,e,i,s,o,l,0)}tri(t,e,i,s){let r=i[0]-e[0],a=i[1]-e[1],o=i[2]-e[2],l=s[0]-e[0],c=s[1]-e[1],u=s[2]-e[2];Be.set(a*u-o*c,o*l-r*u,r*c-a*l).normalize(),this.p.push(...e,...i,...s),this.n.push(Be.x,Be.y,Be.z,Be.x,Be.y,Be.z,Be.x,Be.y,Be.z),Qi.set(t);for(let h=0;h<3;h++)this.c.push(Qi.r,Qi.g,Qi.b);return this}quad(t,e,i,s,r){return this.tri(t,e,i,s).tri(t,e,s,r)}geometry(t){let e=new Me;if(e.setAttribute("position",new qt(this.p,3)),t)e.setAttribute("normal",new qt(this.n,3)),e.setAttribute("color",new qt(this.c,3));else{let i=this.p.length/3,s=new Int8Array(i*4),r=new Uint16Array(i*3);for(let a=0;a<i;a++)for(let o=0;o<3;o++)s[a*4+o]=Math.round(this.n[a*3+o]*127),r[a*3+o]=Math.round(Math.min(1,this.c[a*3+o])*65535);e.setAttribute("normal",new Br(s,4,!0)),e.setAttribute("color",new ds(r,3,!0))}return e.computeBoundingSphere(),e}},Ov=new j;function hr(n=.62,t=.3,e=.24){let i=new It,s=[];for(let r=0;r<10;r++){let a=r*Math.PI/5,o=r%2?t:n;s.push([Math.sin(a)*o,Math.cos(a)*o])}for(let r=0;r<10;r++){let[a,o]=s[r],[l,c]=s[(r+1)%10],u=r%2?"#ffd21f":"#ffe566";i.tri(u,[0,0,e],[l,c,0],[a,o,0]),i.tri(u,[0,0,-e],[a,o,0],[l,c,0])}return i.geometry()}var Ss=17,ts=6;var Jn=33,nh=32.55,gi={x:0,z:-27},xa={x:Ss,z:2,half:3.2},$n,eh,mi,bs,ma=n=>new je({transparent:!0,vertexColors:!0,...n});function ga(n,t,e,i,s,r,a){mi.push({x0:t-i/2,x1:t+i/2,z0:e-s/2,z1:e+s/2,y0:r,y1:a,o:1,parts:n})}var Ye=(n,t,e,i,s,r=0,a=!0)=>{$n.push({x0:n-e/2,x1:n+e/2,z0:t-i/2,z1:t+i/2,y0:r,y1:s,cam:a})},cp=[{x:-13,z:-27.6,r:6.5,say:"Itu bus wisata!",text:"\u{1F68C} Bus!"},{x:13.2,z:-27.6,r:6.5,say:"Itu mobil pemadam kebakaran!",text:"\u{1F692} Pemadam!"},{x:-26.5,z:26.5,r:7,say:"Itu ekskavator! Tukang keruk tanah.",text:"\u{1F69C} Ekskavator!"}],Xl=[[0,4,0],[-5,-1,0],[8,-9.4,1.35],[0,-12,0],[11,-17,0],[-17,-2,0],[-8,8,.45],[9,17,0],[17,-9,0],[-5.5,-22,0]];function Bv(n=12){let t=[],e=Ss-ts,i=[[e,e,0],[-e,e,1],[-e,-e,2],[e,-e,3]];for(let[s,r,a]of i)for(let o=0;o<=n;o++){let l=(a+o/n)*Math.PI/2;t.push([s+Math.cos(l)*ts,r+Math.sin(l)*ts,Math.cos(l),Math.sin(l)])}return t}function Wl(n,t,e,i,s,r){for(let a=0;a<e.length;a++){let[o,l,c,u]=e[a],[h,f,d,p]=e[(a+1)%e.length];n.quad(t,[o+c*i,r,l+u*i],[h+d*i,r,f+p*i],[h+d*s,r,f+p*s],[o+c*s,r,l+u*s])}}function op(n,t,e,i,s,r,a){let o=[],l=e-i;[[l,l,0],[-l,l,1],[-l,-l,2],[l,-l,3]].forEach(([c,u,h])=>{for(let f=0;f<=4;f++){let d=(h+f/4)*Math.PI/2;o.push([c+Math.cos(d)*i,u+Math.sin(d)*i])}});for(let c=0;c<o.length;c++){let[u,h]=o[c],[f,d]=o[(c+1)%o.length];n.tri(t,[0,r,0],[f,r,d],[u,r,h]),n.quad(a,[u,s,h],[u,r,h],[f,r,d],[f,s,d])}}function ih(){let n=[],t=[];return{add(e,i,s,r,a=.07){let o=e-s/2,l=e+s/2,c=i-r/2,u=i+r/2;n.push(o,a,c,o,a,u,l,a,u,o,a,c,l,a,u,l,a,c),t.push(0,1,0,0,1,0,0,1,1,0,1,1)},mesh(e){let i=new Me;i.setAttribute("position",new qt(n,3)),i.setAttribute("uv",new qt(t,2));let s=new Ut(i,new _e({map:e,transparent:!0,depthWrite:!1,opacity:.34}));return s.renderOrder=1,s}}}function Gv(){let n=document.createElement("canvas");n.width=512,n.height=256;let t=n.getContext("2d"),e=(a,o)=>{t.save(),t.translate(a%4*128,Math.floor(a/4)*128),t.fillStyle="#fff",t.beginPath(),t.arc(64,64,62,0,7),t.fill(),t.fillStyle=o,t.beginPath(),t.arc(64,64,54,0,7),t.fill()},i=(a,o,l,c)=>{t.fillStyle=a,t.beginPath(),t.arc(o,l,c,0,7),t.fill()},s=(a,...o)=>{t.fillStyle=a,t.beginPath();for(let l=0;l<o.length;l+=2)t.lineTo(o[l],o[l+1]);t.fill()};e(0,"#ffb347"),i("#c9762c",46,70,22),i("#c9762c",82,70,22),i("#e59a45",64,60,27),t.fillStyle="#c9762c",t.fillRect(44,70,40,22),t.restore(),e(1,"#7fd8f0"),s("#d9923b",44,66,84,66,64,108),i("#ff7aa8",64,52,23),i("#fff3a8",64,33,16),i("#e8364f",64,17,7),t.restore(),e(2,"#7ed957"),i("#fff",64,64,34),s("#24486b",64,48,80,60,74,79,54,79,48,60),t.restore(),e(3,"#c99cf5");for(let a=0;a<6;a++)i("#fff",64+Math.cos(a)*24,64+Math.sin(a)*24,17);i("#ffd21f",64,64,17),t.restore(),e(4,"#2f9bff"),s("#fff",64,20,88,70,40,70),i("#fff",64,74,25),i("#bfe6ff",55,74,8),t.restore(),e(5,"#8c7ae6"),t.fillStyle="#e8364f",t.fillRect(24,62,80,24),s("#e8364f",40,62,50,40,80,40,92,62),i("#223",44,88,11),i("#223",86,88,11),t.fillStyle="#cfeeff",t.fillRect(52,46,26,16),t.restore(),e(6,"#1f2a6b"),s("#fff",64,14,82,46,82,86,46,86,46,46),i("#35b4ff",64,52,11),s("#ff5a4f",46,66,28,96,46,88),s("#ff5a4f",82,66,100,96,82,88),s("#ffb400",52,90,76,90,64,118),t.restore(),e(7,"#ff8fab"),i("#fff",48,52,19),i("#fff",80,52,19),s("#fff",31,61,97,61,64,100),t.restore();let r=new Ii(n);return r.colorSpace=Xe,r.anisotropy=4,r}function up(){let n=[],t=[];return{add(e,i,s,r,a,o){let l=Math.cos(o)*a/2,c=-Math.sin(o)*a/2,u=e%4/4,h=1-Math.floor(e/4)/2,f=h-.5,d=u+.25;n.push(i-l,s-a/2,r-c,i+l,s-a/2,r+c,i+l,s+a/2,r+c,i-l,s-a/2,r-c,i+l,s+a/2,r+c,i-l,s+a/2,r-c),t.push(u,f,d,f,d,h,u,f,d,h,u,h)},mesh(e){let i=new Me;return i.setAttribute("position",new qt(n,3)),i.setAttribute("uv",new qt(t,2)),new Ut(i,new _e({map:e,alphaTest:.5,side:un}))}}}function Vv(n,t,e,i,s,r,a,o,l,c){let u=r*Math.PI/2,h=Math.sin(u),f=Math.cos(u),d=(_,T)=>[i+_*f+T*h,s-_*h+T*f],p=(_,T,b,R,w,x,E,D=.08,C=0)=>{let[F,U]=d(T,R);n.box(_,F,b,U,w,x,E,D,u,C)};Ye(i,s,6,6,l+1.6);let v=c!=null&&c!==7;eh.push({x0:i-3.4,x1:i+3.4,z0:s-3.4,z1:s+3.4,y0:l,y1:l+(v?1.7:2.3),cam:!0}),t.add(i+.7,s+.7,9.4,9.4),p("#c9b9a6",0,.2,0,6.2,.4,6.2,.1),p(a,0,l/2+.2,0,5.8,l,5.8,.28,.22);let m=c==null||c===7;if(m){let _=l+.2,T=_+2,b=3.35,R=(w,x,E)=>{let[D,C]=d(w,E);return[D,x,C]};n.quad(o,R(-b,_,b),R(b,_,b),R(b,T,0),R(-b,T,0)),n.quad(o,R(b,_,-b),R(-b,_,-b),R(-b,T,0),R(b,T,0)),n.tri(a,R(b-.45,_,b-.2),R(b-.45,_,-b+.2),R(b-.45,T-.12,0)),n.tri(a,R(-b+.45,_,-b+.2),R(-b+.45,_,b-.2),R(-b+.45,T-.12,0)),p("#fff",0,T,0,6.8,.22,.35,.08),p("#fff",0,_+.02,b-.05,6.8,.2,.2,0),p("#fff",0,_+.02,-b+.05,6.8,.2,.2,0),p("#b5654a",1.8,l+1.5,-1.3,.7,1.4,.7,.1)}else{p(o,0,l+.4,0,6.4,.45,6.4,.18),p("#fff",0,l+.8,0,4.6,.4,4.6,.15),p(o,-1,l+1.25,-1,1.5,.6,1.5,.15);let _=new It;for(let x=0;x<6;x++){let[E,D]=d(-2.25+x*.9,3.3);_.rbox(x%2?"#fff":o,E,2.45,D,.9,.14,1.3,0,.34,u,0)}let[T,b]=d(0,3.3);ga([new Ut(_.geometry(),ma())],T,b,r%2?1.4:5.4,r%2?5.4:1.4,2.1,2.8);let[R,w]=d(0,3.08);e.add(c,R,l-.25,w,1.7,u)}p("#fff",0,1.15,2.9,1.5,2.1,.14,.06),p(o,0,1.08,2.97,1.2,1.9,.12,.1),p("#ffd84d",.35,1.05,3.06,.16,.16,.1,.04);let g=(_,T,b,R)=>{let w=R?.14:1.25,x=R?1.25:.14,E=R?Math.sign(_)*.04:0,D=R?0:Math.sign(b)*.04;p("#fff",_,T,b,w,1.2,x,0),p("#8fd4f5",_+E,T,b+D,R?.12:.98,.94,R?.98:.12,0),p("#fff",_+E*1.6,T,b+D*1.6,R?.1:.08,.94,R?.08:.1,0),p(o,_+E*2,T-.7,b+D*2,R?.3:1.4,.16,R?1.4:.3,0)};for(let _ of[-1.85,1.85])g(_,1.5,2.9,!1);if(l>3.6)for(let _ of[-1.6,1.6])m&&g(_,3.3,2.9,!1),g(_,3.3,-2.9,!1);for(let _ of[-1.4,1.4])g(2.9,1.7,_,!0),g(-2.9,1.7,_,!0);g(-1.4,1.6,-2.9,!1),g(1.4,1.6,-2.9,!1);for(let _ of[-2.45,2.45]){let[T,b]=d(_,3.3);bs.box("#c9693f",T,.3,b,.55,.5,.55,.1),bs.ball("#3fb65a",T,.72,b,.36,0),bs.ball(_<0?"#ff6b9d":"#ffd21f",T,1,b,.16,0)}}function lp(n,t,e,i,s=1){let r=new It;if(r.cyl("#9a6236",t,.9*s,e,.22*s,.3*s,1.8*s,7),i===1)r.cone("#2e9e57",t,2.3*s,e,1.3*s,1.7*s,8),r.cone("#3fbb66",t,3.15*s,e,1*s,1.5*s,8,.4),r.cone("#57cf74",t,3.9*s,e,.66*s,1.1*s,8);else{let a=i===2?["#ff8fb6","#ffa9c8","#ff77a4"]:["#46b64f","#62c95a","#36a548"];r.ball(a[0],t,2.4*s,e,1.15*s,1),r.ball(a[1],t+.5*s,3.05*s,e+.2*s,.75*s,0),r.ball(a[2],t-.6*s,2.75*s,e-.3*s,.68*s,0)}Ye(t,e,.7,.7,3.8*s,0,!1),ga([new Ut(r.geometry(),ma())],t,e,2.5*s,2.5*s,0,4.4*s),n.add(t+.4,e+.4,3.6*s,3.6*s)}function Hv(n,t){let e={};Ye(-13,-27.6,7,3,3.2),e.bus=$n[$n.length-1],Ye(13.2,-27.6,6.9,3,3.3),e.pemadam=$n[$n.length-1];let i=-26.5,s=26.5;return Ye(i+.2,s,5.2,3.2,3.4),e.ekskavator=$n[$n.length-1],n.cone("#c98d52",i+1.2,.7,s-3,1.5,1.4,9),Ye(i+1.2,s-3,2.2,2.2,1.3),e}function Wv(n,t){let e=(i,s,r,a,o)=>{n.box(o,i,a/2,s,r,a,2.4,.12,0,.18),n.box("#fff",i,a+.015,s,r-.7,.03,1.7,0),Ye(i,s,r,2.4,a,0,!1),t.add(i+.3,s+.3,r+1.4,3.8)};e(3.6,-9.4,2.2,.45,"#35b4ff"),e(5.8,-9.4,2.2,.9,"#7ed957"),e(8.2,-9.4,2.6,1.35,"#ff7aa8"),e(-8,8,2.4,.45,"#ffb347"),[[-9.6,5.4,"#c99cf5"],[3,-6.4,"#ffd23f"]].forEach(([i,s,r])=>{n.cyl(r,i,.18,s,.9,1,.36,12),Ye(i,s,1.5,1.5,.36,0,!1)})}function Xv(n,t){n.cyl("#e9eef7",-8,.35,-7.5,2.3,2.5,.7,16),n.cyl("#5ecbf5",-8,.72,-7.5,1.95,1.95,.06,16),n.torus("#fff",-8,.72,-7.5,2.15,.16,Math.PI/2,0,Math.PI*2,16),n.cyl("#e9eef7",-8,1.3,-7.5,.3,.45,1.2,8),n.cyl("#e9eef7",-8,1.95,-7.5,.95,.55,.3,12),n.ball("#9fe3ff",-8,2.4,-7.5,.42,1,1.4),Ye(-8,-7.5,4.4,4.4,.8,0,!1),t.add(-8,-7.5,6.4,6.4)}function qv(n){let{x:t,z:e,half:i}=xa,s=new It,r={"-3.5":new It,"3.5":new It},a=up();for(let l of[-3.5,3.5]){let c=r[l];c.box("#2f9bff",t+l,1.9,e,.8,3.8,i*2,.2,0,.2);for(let u=-2;u<=2;u+=2)c.box("#fff",t+l,2.2,e+u*1.2,.9,1.3,.6,.15);Ye(t+l,e,.8,i*2,3.8,0,!1);for(let u=0;u<4;u++)c.cyl(u%2?"#ff6b9d":"#ffd23f",t+l*.84,.6+u*.55,e,.32,.32,.5,9)}s.box("#fff",t,4.15,e,8,.7,i*2+.4,.28),s.box("#2f9bff",t,4.55,e,7,.25,i*2-.6,.1);for(let l=0;l<7;l++)s.ball(l%2?"#fff":"#cdeeff",t-2.8+l*.93,4.95,e+(l%3-1)*.7,.5+l%3*.16,0);for(let l=0;l<9;l++)s.box(l%2?"#35b4ff":"#bfe9ff",t-2.8+l*.7,3.45,e,.3,.7,.12,0);for(let l=-2;l<=2;l+=2)s.box("#fffbe0",t,3.77,e+l*1.1,5.6,.08,.7,0);a.add(4,t,5.2,e+i+.25,2,0),a.add(4,t,5.2,e-i-.25,2,Math.PI);let o=a.mesh(n);o.material.transparent=!0,ga([new Ut(s.geometry(),ma()),o],t,e,8,i*2+.6,3.3,6.2);for(let l of[-3.5,3.5])ga([new Ut(r[l].geometry(),ma())],t+l,e,1.3,i*2,0,3.4)}function jv(n,t,e){n.box("#8c7ae6",26.6,1.8,26.6,5.6,3.6,5.6,.3,0,.2),n.box("#5b48bd",26.6,3.8,26.6,6.2,.45,6.2,.18),n.box("#fff",26.6-2.85,1.45,26.6,.12,2.9,3.9,0);for(let r=0;r<6;r++)n.box("#c9d3e6",26.6-2.93,.35+r*.43,26.6,.06,.36,3.5,0);e.add(5,26.6-2.98,3.5,26.6,1.4,-Math.PI/2),Ye(26.6,26.6,5.8,5.8,4.1),t.add(26.6+.6,26.6+.6,9,9);for(let r=0;r<3;r++)n.torus("#2b3346",21.8,.24+r*.36,28.6,.5,.2,Math.PI/2);Ye(21.8,28.6,1.3,1.3,1.1,0,!1)}function Yv(n,t,e){let{x:i,z:s}=gi;n.cyl("#c6cfe0",i,.1,s,5.6,5.9,.2,24),n.cyl("#8b96ad",i,.21,s,4.2,4.2,.04,24),n.cyl("#ffd23f",i,.235,s,3.1,3.1,.03,24),n.cyl("#6c7791",i,.255,s,2.5,2.5,.02,24);for(let l=0;l<8;l++){let c=l*Math.PI/4;n.ball(l%2?"#ff5a4f":"#fff6a8",i+Math.cos(c)*4.9,.3,s+Math.sin(c)*4.9,.22,0)}let r=i-3.6,a=s-3,o=new It;for(let l=0;l<6;l++){let c=l%2?"#fff":"#ff5a4f",u=.9+l*1.7;for(let[h,f]of[[-.6,-.6],[.6,-.6],[-.6,.6],[.6,.6]])o.box(c,r+h,u,a+f,.24,1.7,.24,0);o.box(c,r,u+.85,a,1.5,.16,1.5,0),o.rbox(c,r,u,a+.62,.1,2,.1,0,0,0,l%2?.65:-.65)}o.box("#ffd23f",r,11.3,a,1.9,.4,1.9,.12),o.ball("#ff5a4f",r,11.9,a,.38,1),o.rbox("#c6cfe0",r+1.6,6,a+1.3,3,.2,.5,0,0,-.7,0),Ye(r,a,1.8,1.8,11.5,0,!1),ga([new Ut(o.geometry(),ma())],r+.4,a+.3,3,2.6,0,12.3);for(let l of[6.6])n.cyl("#8a5a32",l,1,s+4.5,.15,.15,2,6),e.add(6,l,2.6,s+4.5,1.8,0),Ye(l,s+4.5,.5,.5,3,0,!1);t.add(i+1,s+.5,8,8,.29)}function Zv(n){let t=new Me;for(let e of["position","normal","color"]){let i=n[0].attributes[e],s=new i.array.constructor(n.reduce((a,o)=>a+o.attributes[e].array.length,0)),r=0;for(let a of n)s.set(a.attributes[e].array,r),r+=a.attributes[e].array.length;t.setAttribute(e,new i.constructor(s,i.itemSize,i.normalized))}return t.computeBoundingSphere(),t}function hp(n,t){let e=sh(n,t),i;do i=e.next();while(!i.done);return i.value}function*sh(n,t){$n=[],eh=[],mi=[],bs=new It;let e=new It,i=ih(),s=up(),r=new oe;op(e,"#ffe3a1",33.8,3,-1.6,-.05,"#e9b869"),op(e,"#8ed65c",32.6,2.2,-.1,0,"#6cb845"),yield;for(let B=0;B<70;B++){let Q=B*37.7%60-30,ot=(B*23.3+B*B*1.7)%60-30,rt=1.4+B%4*.6;e.cyl(B%2?"#9ee06a":"#82cd52",Q,.002+B%5*.001,ot,rt,rt,.01,7)}let a=Bv();Wl(e,"#dcd6cc",a,-4.4,4.4,.02),Wl(e,"#6d7890",a,-3,3,.035),Wl(e,"#fff",a,2.68,2.86,.045),Wl(e,"#fff",a,-2.86,-2.68,.045);for(let B=-9;B<=9;B+=3)for(let Q of[-Ss,Ss])e.box("#ffe066",B,.048,Q,1.4,.012,.22,0),e.box("#ffe066",Q,.048,B,.22,.012,1.4,0);for(let B=0;B<4;B++)for(let Q=1;Q<6;Q+=2){let ot=(B+Q/6)*Math.PI/2,rt=Ss-ts,Tt=[rt,-rt,-rt,rt][B],Jt=[rt,rt,-rt,-rt][B];e.box("#ffe066",Tt+Math.cos(ot)*ts,.048,Jt+Math.sin(ot)*ts,.22,.012,1.2,0,-ot)}for(let B=-2;B<=2;B++)e.box("#fff",0,.05,17+B*1.12,3.4,.014,.55,0);e.box("#f3d9a4",0,.02,0,2.6,.016,28,0),e.box("#f3d9a4",0,.025,1,28,.016,2.6,0),e.cyl("#f3d9a4",0,.03,1,3.2,3.2,.016,20),e.box("#f3d9a4",0,.02,-21.3,3.2,.016,2,0),e.box("#b9c3d8",4.2,.04,6,4.2,.016,5.6,0);for(let B of[2.3,6.1])e.box("#fff",B,.052,6,.18,.012,5,0);s.add(5,8.2,2.3,3.5,1.5,-.3),e.cyl("#8a5a32",8.2,.8,3.45,.12,.12,1.6,6),Ye(8.2,3.45,.4,.4,2,0,!1);let o=[[-26,-16,1,"#ffd36b","#e8575f",4.4,null],[-26,-5,1,"#8fd3f4","#2f80ed",3.6,0],[-26,6,1,"#ffb3c6","#a45cf0",4.6,7],[-26,16.2,1,"#b8e986","#2e9e57",3.4,2],[26,-16,3,"#c9b3ff","#6c4fd1",3.6,1],[26,-5,3,"#ffcf9e","#e2673a",4.6,null],[26,6.5,3,"#9ee8d0","#12998a",3.5,3],[26,16.4,3,"#fff1a8","#f08c2b",4.4,null],[-15.5,27,2,"#ff9d8a","#c9405a",3.6,0],[-5,27,2,"#a9dcff","#4466cc",4.4,null],[5.5,27,2,"#ffe08a","#e8364f",3.5,1],[15.5,27,2,"#d5f0a0","#c46b2e",4.5,null]];yield;for(let B of o)Vv(e,i,s,...B),yield;let l=Gv();yield;let c=Hv(e,i);Wv(e,i),Xv(e,i),qv(l),jv(e,i,s),Yv(e,i,s),yield,[[-11.3,-12,0],[11.6,-3.4,1],[-11.5,11.5,2],[11.5,11.5,0],[-11.5,2,1],[11.5,-13,2]].forEach(([B,Q,ot])=>lp(i,B,Q,ot)),[[-27.5,-27.5,0],[27.5,-27.5,0],[22.5,-27.5,1],[-22,-28,1],[-31,.5,1],[31,.5,2],[28.5,-22.5,1],[-28.5,-22,2],[-31,11.2,0],[0,31,2],[-10.3,31,1],[10.5,31,0]].forEach(([B,Q,ot])=>lp(i,B,Q,ot,.95)),yield;for(let B=0;B<90;B++){let Q=B*2.39996,ot=4.5+B*7.31%9,rt=Math.cos(Q)*ot,Tt=Math.sin(Q)*ot;Math.abs(rt)<2.2||Math.abs(Tt-1)<2.2||rt>1.6&&rt<7&&Tt>2.5&&Tt<10||rt>2&&rt<11&&Tt<-7.5||rt<-5&&Tt<-4||(bs.cyl("#3fa34d",rt,.2,Tt,.03,.03,.4,4),bs.ball(["#ff6b9d","#fff","#ffd21f","#c99cf5","#ff8c4b"][B%5],rt,.45,Tt,.17,0,.7))}for(let[B,Q]of[[-3,12.6],[3,12.6],[-12.5,-3],[12.6,3.8],[-3,-13],[3.2,-13]])e.ball("#43b04f",B,.25,Q,.65,0,.8),e.ball("#5cc75c",B+.55,.18,Q+.15,.45,0,.8);let u=new It,h;for(let[B,Q]of[[-12.6,-12.6],[12.6,12.6],[-12.6,12.6],[12.6,-7],[21.6,-13.4],[-21.6,8.6],[-21.6,-13.4],[21.6,9.1],[-8.2,21.6],[8.7,21.6]]){let ot=B===-8.2?u:e;ot.cyl("#5a6580",B,1.5,Q,.1,.14,3,6),ot.box("#ffcf3f",B,3.1,Q,.55,.2,.55,.08),ot.ball("#fff6c0",B,3.35,Q,.3,0),Ye(B,Q,.35,.35,3.4,0,!1),ot===u&&(h=$n[$n.length-1]),i.add(B+.2,Q+.2,1.2,1.2)}yield;let f={UT:new It,UB:new It,B:new It};for(let B=-30;B<=30;B+=2.5)for(let[Q,ot,rt]of[[B,-Jn,0],[B,Jn,0],[-Jn,B,1],[Jn,B,1]]){let Tt=ot===-Jn&&!rt,Jt=Q===-Jn&&rt,Pt=Tt&&B>=15&&B<=22.5?f.UT:Tt&&B>=-25&&B<=-17.5?f.UB:Jt&&B>=-15&&B<=-7.5?f.B:null;(Pt&&B!==15&&B!==-25&&B!==-15?Pt:e).box("#fff",Q,.38,ot,.26,.76,.26,0),(Pt||e).box("#fff",Q+(rt?0:1.25),.5,ot+(rt?1.25:0),rt?.1:2.5,.14,rt?2.5:.1,0)}for(let[B,Q,ot,rt]of[[f.UT,20,-Jn,0],[f.UB,-20,-Jn,0],[f.B,-Jn,-10,1]])for(let Tt=0;Tt<10;Tt++){let Jt=-2.25+Tt*.5;B.box(Tt%2?"#fff":"#ff5a4f",Q+(rt?0:Jt),1,ot+(rt?Jt:0),rt?.22:.5,.34,rt?.5:.22,0)}for(let B of[-1,1])for(let Q of[-1,1])e.box("#fff",B*31.9,.38,Q*31.9,.3,.76,.3,0);for(let[B,Q,ot]of[[-70,40,1],[84,-14,1.4],[56,26,.9]])e.cyl("#ffe3a1",B,-.6,Q,6*ot,7*ot,1.2,10),e.cone("#5cc75c",B,2*ot,Q,3.4*ot,4.4*ot,8),e.cone("#46b64f",B+3*ot,1.3*ot,Q+ot,2*ot,2.8*ot,7);for(let[B,Q,ot]of[[0,-40,"#e8364f"],[44,2,"#2f80ed"],[-46,18,"#ff8c2b"]])e.box(ot,B,-.3,Q,4,1,1.7,.45),e.box("#fff",B,.5,Q,1.6,.7,1.2,.2),e.cyl("#8a5a32",B+.6,1.6,Q,.08,.08,2.4,5),e.tri("#fff",[B+.65,2.8,Q],[B+.65,1.1,Q],[B+2,1.2,Q]),e.tri("#fff",[B+.65,1.1,Q],[B+.65,2.8,Q],[B+2,1.2,Q]);yield;let d=new Ut(e.geometry(),t);yield;let p=new Ut(u.geometry(),t);r.add(p),r.add(d,i.mesh(n),s.mesh(l));let v=mi.map(B=>{let Q=new oe;return Q.add(B.parts[0]),r.add(Q),B.parts.length>1&&r.add(...B.parts.slice(1)),Q}),m=new Ut(bs.geometry(),t),g={};for(let B in f)g[B]=new Ut(f[B].geometry(),t),r.add(g[B]);r.add(m),yield;let _=new Ut(Zv(mi.map(B=>B.parts[0].geometry)),t);r.add(_);let T=mi.map(B=>B.parts[0].geometry.attributes.position.count),b=T.reduce((B,Q)=>B+Q,0),R=new cn(new(b>65535?Uint32Array:Uint16Array)(b),1),w=mi.map(()=>!1);_.geometry.setIndex(R),_.geometry.setDrawRange(0,0),_.visible=!1,yield;let x=new Ut(new Xn(600,600),new je({color:"#38bdea"}));x.rotation.x=-Math.PI/2,x.position.y=-.9,r.add(x);let E=new It;E.box("#fff",0,0,0,2.2,.08,.35,0);let D=new qe(E.geometry(),new _e({color:"#e8fbff"}),70),C=new he,F=[];for(let B=0;B<70;B++){let Q=B%4,ot=B*17.3%72-36,rt=34.6+B%3*(B%7)*1.4;F.push(Q<2?[ot,Q?rt:-rt,0]:[Q===2?rt:-rt,ot,Math.PI/2])}r.add(D),D.frustumCulled=!1;let U=new It;U.box("#fff",0,0,0,5,1.8,3,.8),U.box("#fff",1.2,1.1,0,2.6,1.8,2.4,.8),U.box("#f4fbff",-2.4,-.1,.4,2.4,1.4,2.2,.6);let L=new qe(U.geometry(),new je({vertexColors:!0,emissive:"#6d8496",fog:!1}),11),z=[];for(let B=0;B<11;B++)z.push([B*41%130-65,20+B*5%11,-62+B*29%124,.8+B%3*.35]);r.add(L),L.frustumCulled=!1;let O=0,W=B=>{O+=B;for(let Q=0;Q<11;Q++){let ot=z[Q];ot[0]+=B*(.5+Q%3*.2),ot[0]>75&&(ot[0]=-75),C.position.set(ot[0],ot[1],ot[2]),C.scale.setScalar(ot[3]),C.rotation.set(0,0,0),C.updateMatrix(),L.setMatrixAt(Q,C.matrix)}L.instanceMatrix.needsUpdate=!0;for(let Q=0;Q<70;Q++){let ot=F[Q],rt=.35+.65*Math.abs(Math.sin(O*.8+Q*1.7));C.position.set(ot[0],-.86,ot[1]),C.rotation.set(0,ot[2],0),C.scale.set(rt,1,rt),C.updateMatrix(),D.setMatrixAt(Q,C.matrix)}D.instanceMatrix.needsUpdate=!0};W(0);let X=new Li(260,20,12),q=X.attributes.position,H=[],$=new Lt("#3f9fef"),at=new Lt("#cdefff"),dt=new Lt;for(let B=0;B<q.count;B++)dt.copy(at).lerp($,Math.min(1,Math.max(0,q.getY(B)/150))),H.push(dt.r,dt.g,dt.b);X.setAttribute("color",new qt(H,3));let wt=new Ut(X,new _e({vertexColors:!0,side:Fe,fog:!1,transparent:!0,depthWrite:!1}));return wt.renderOrder=-1,wt.frustumCulled=!1,Ye(gi.x,gi.z,3.4,3.4,9),{group:r,sky:wt,tick:W,solids:$n,eaves:eh,faders:mi,parkir:c,gerbang:g,jauh:(B,Q,ot)=>{m.visible=!B;let rt=!1;for(let Jt=0;Jt<mi.length;Jt++){let Pt=mi[Jt],re=Math.hypot(Math.max(Pt.x0-Q,0,Q-Pt.x1),Math.max(Pt.z0-ot,0,ot-Pt.z1)),fe=B||re>(w[Jt]?14:17);fe!==w[Jt]&&(w[Jt]=fe,v[Jt].visible=!fe,rt=!0)}if(!rt)return;let Tt=0;for(let Jt=0,Pt=0;Jt<mi.length;Pt+=T[Jt++])if(w[Jt])for(let re=0;re<T[Jt];re++)R.array[Tt++]=Pt+re;R.needsUpdate=!0,_.geometry.setDrawRange(0,Tt),_.visible=Tt>0},awan:B=>{L.position.y=B},tiang:B=>{p.visible=B,h.mati=!B}}}var y={renderer:null,lost:!1,built:!1,running:!1,paused:!1,hooks:null,el:null,ui:{},scene:null,camera:null,kid:null,rocket:null,blobs:null,parts:null,arrows:null,ghost:null,space:null,lambert:null,lembut:null,zona:null,reduced:!1,modus:null};function fp(n){y.modus=n}var M={},I={x:0,y:0,z:0,vx:0,vy:0,vz:0,yaw:0,grounded:!0},Ce={x:0,z:0,heading:0,speed:0,spin:0,roll:0,pitch:0,steer:0},ht={lihat:null,ox:0,oz:0,gx:0,gz:0,rate:0,yaw:Math.PI,pitch:.42,dist:9,tx:0,ty:1.3,tz:12},Ft={x:0,y:0,jx:0,jy:0,keys:new Set,joyId:null,ax:0,ay:0,ox:0,oy:0};function dp(){Object.assign(M,{t:0,got:0,stars:[],drove:!1,launched:!1,goal:"",ingat:{},coyote:0,jumpBuf:0,idle:0,play:0,nextBreak:600,walk:0,wave:2.2,step:0,sayT:0,sayPri:0,queue:null,hello:null,hint:"",hintSay:"",drivenFrom:0,moved:!1,tapped:!1,demo:0,tapUntil:0,emit:0,bumpAt:0,honkAt:0,nearCarTold:!1,nearPadTold:""}),_a()}function _a(){let n=y.zona,t=n.mulai;Object.assign(M,{mode:"walk",kend:null,dalamMisi:!1,action:"jump",actLock:0,squash:0,safeX:n.fisika.aman.x,safeZ:n.fisika.aman.z,saw:n.sapaan.map(()=>!1),splashT:0,left:null,rk:null,cut:!1,dekat:null}),Object.assign(I,{x:t.x,y:0,z:t.z,vx:0,vy:0,vz:0,yaw:t.yaw,grounded:!0});for(let e of n.kendaraan)ws(e);Object.assign(ht,{rate:0,yaw:Math.PI,pitch:.42,dist:9,tx:I.x,ty:1.3,tz:I.z})}function ws(n){Object.assign(n.st,{x:n.rumah.x,z:n.rumah.z,heading:n.rumah.h,speed:0,spin:0,roll:0,pitch:0,steer:0}),n.kotak&&(n.kotak.mati=!1)}function fr(){let n=new Set,t=e=>{if(!e.userData.inti){n.add(e);for(let i of["map","alphaMap","emissiveMap"])e[i]&&!e[i].userData.inti&&n.add(e[i])}};return{pakai(e){return n.add(e),e},pohon(e){return e.traverse(i=>{if(!i.userData.inti){if(i.geometry&&n.add(i.geometry),i.material)for(let s of[].concat(i.material))t(s);i.isInstancedMesh&&n.add(i)}}),e},lepas(){for(let e of n)e.dispose();n.clear()},get jumlah(){return n.size}}}var an=Math.PI,Kn=an*2,Yt=(n,t,e)=>n<t?t:n>e?e:n,Ze=n=>Math.atan2(Math.sin(n),Math.cos(n)),Le=(n,t)=>1-Math.exp(-n*t),As=n=>(n=Yt(n,0,1),n*n*(3-2*n)),Qn=["Satu","Dua","Tiga","Empat","Lima","Enam","Tujuh","Delapan","Sembilan","Sepuluh"];function pp(n,t=.55){let e=document.createElement("canvas");e.width=e.height=64;let i=e.getContext("2d"),s=i.createRadialGradient(32,32,32*t,32,32,32);return s.addColorStop(0,"rgba(10,30,50,1)"),s.addColorStop(1,"rgba(10,30,50,0)"),i.fillStyle=s,i.fillRect(0,0,64,64),new n(e)}var me={nx:0,nz:0,x:0,z:0,n:!1};function ya(n,t,e,i){if(i.mati)return!1;let s=Yt(n,i.x0,i.x1),r=Yt(t,i.z0,i.z1),a=n-s,o=t-r,l=a*a+o*o;if(l>=e*e)return!1;if(l>1e-8)l=Math.sqrt(l),me.nx=a/l,me.nz=o/l,me.x=s+me.nx*e,me.z=r+me.nz*e;else{let c=n-i.x0,u=i.x1-n,h=t-i.z0,f=i.z1-t,d=Math.min(c,u,h,f);me.nx=d===c?-1:d===u?1:0,me.nz=me.nx?0:d===h?-1:1,me.x=me.nx?me.nx<0?i.x0-e:i.x1+e:n,me.z=me.nz?me.nz<0?i.z0-e:i.z1+e:t}return!0}var dr=4,ql=3,Jv=[];function jl(n){let t=new Map;for(let e of n)for(let i=Math.floor((e.x0-ql)/dr);i<=Math.floor((e.x1+ql)/dr);i++)for(let s=Math.floor((e.z0-ql)/dr);s<=Math.floor((e.z1+ql)/dr);s++){let r=i*4096+s,a=t.get(r);a||t.set(r,a=[]),a.push(e)}return(e,i)=>t.get(Math.floor(e/dr)*4096+Math.floor(i/dr))||Jv}var Ts=(n,t)=>y.zona.sel(n,t);function En(n,t,e){let i=y.zona.tanah(n,t);for(let s of Ts(n,t))!s.mati&&s.y1>i&&s.y0===0&&s.y1<=e+.55&&n>s.x0-.3&&n<s.x1+.3&&t>s.z0-.3&&t<s.z1+.3&&(i=s.y1);return i}function es(n,t,e=0){let i=y.zona.darat;if(i)for(let s=0;s<i.length;s++){let r=i[s];if(n>=r.x0+e&&n<=r.x1-e&&t>=r.z0+e&&t<=r.z1-e)return!0}return!1}function va(n,t,e,i,s){if(!es(n,t,i)&&!es(e.x,e.z,i))return $v(e,i);let a=(o,l)=>es(o,l,i)||Math.abs(o)<=s&&Math.abs(l)<=s;return a(e.x,e.z)||(a(e.x,t)?e.z=t:a(n,e.z)?e.x=n:(e.x=n,e.z=t)),!0}function $v(n,t){let e=y.zona.darat,i=y.zona.fisika.tepi;if(!e||Math.max(Math.abs(n.x),Math.abs(n.z))<=i)return!1;let s=0,r=0,a=4;for(let o of e){let l=Yt(n.x,o.x0+t,o.x1-t),c=Yt(n.z,o.z0+t,o.z1-t),u=Math.hypot(l-n.x,c-n.z);u<a&&(a=u,s=l,r=c)}return a>=4?!1:(n.x=s,n.z=r,!0)}function mp(n,t,e,i,s){let r=y.zona.corong;if(r)for(let a=0;a<r.length;a++){let o=r[a],l=o.z1-o.z0>o.x1-o.x0,c=l?(o.x0+o.x1)/2:(o.z0+o.z1)/2,u=(l?n.x:n.z)-c,h=l?n.z:n.x,f=l?o.z0:o.x0,d=l?o.z1:o.x1,p=l?e:t;if(Math.abs(u)>6.5||h<f-9||h>d+9||Math.abs(p)<.5||h<f+4&&p<0||h>d&&p>0)continue;let v=Math.abs(u)-.8;if(v>0){let m=Math.sign(u)*Math.min(v,(2+Math.abs(i)*.8)*s);l?n.x-=m:n.z-=m}return!0}return!1}function Ma(n,t){let e=y.zona.fisika.lowong;if((Math.abs(n)>e||Math.abs(t)>e)&&!es(n,t,.55))return!1;for(let i of Ts(n,t))if(!i.mati&&i.y0<1.5&&i.y1>.5&&n>i.x0-.55&&n<i.x1+.55&&t>i.z0-.55&&t<i.z1+.55)return!1;return!0}function Es(n,t,e){let i=new qe(n,t,e),s=new he,r=new Array(e).fill(!1),a=new Lt;i.instanceMatrix.setUsage(Tn),i.frustumCulled=!1,s.rotation.order="YXZ";let o=0,l=(c,u,h,f,d,p,v,m)=>{s.position.set(u,h,f),s.rotation.set(v,d,m),s.scale.setScalar(p),s.updateMatrix(),i.setMatrixAt(c,s.matrix),i.instanceMatrix.needsUpdate=!0};for(let c=0;c<e;c++)l(c,0,-9,0,0,0,0,0);return i.visible=!1,{mesh:i,ambil(){let c=r.indexOf(!1);return c>=0&&(r[c]=!0,o++,i.visible=!0),c},taruh(c,u,h,f,d=0,p=1,v=0,m=0){l(c,u,h,f,d,p,v,m)},warna(c,u){i.setColorAt(c,a.set(u)),i.instanceColor.needsUpdate=!0},lepas(c){r[c]&&(r[c]=!1,l(c,0,-9,0,0,0,0,0),--o||(i.visible=!1))},kosong(){for(let c=0;c<e;c++)this.lepas(c)}}}var gp=0,Rn=null;function Ae(n,t,e="sine",i=.15,s=0,r=0){if(!y.hooks||y.hooks.muted())return;let a=y.hooks.audio();if(!a)return;let o=a.currentTime+r,l=a.createOscillator(),c=a.createGain();l.type=e,l.frequency.setValueAtTime(n,o),s&&l.frequency.exponentialRampToValueAtTime(s,o+t),c.gain.setValueAtTime(i,o),c.gain.exponentialRampToValueAtTime(.001,o+t),l.connect(c),c.connect(a.destination),l.start(o),l.stop(o+t+.02)}function Yl(n,t){if(!Rn){if(!n||y.hooks.muted())return;let e=y.hooks.audio();if(!e)return;let i=e.createOscillator(),s=e.createBiquadFilter(),r=e.createGain();i.type="sawtooth",s.type="lowpass",s.frequency.value=320,r.gain.value=0,i.connect(s),s.connect(r),r.connect(e.destination),i.start(),Rn={o:i,g:r,a:e}}Rn.g.gain.setTargetAtTime(y.hooks.muted()?0:n,Rn.a.currentTime,.08),Rn.o.frequency.setTargetAtTime(55+t*7,Rn.a.currentTime,.1)}function Ni(){if(Rn){try{Rn.g.gain.value=0,Rn.o.stop(),Rn.o.disconnect(),Rn.g.disconnect()}catch{}Rn=null}}function zt(n,t,e=2,i){if(M.sayT>0&&(e<M.sayPri||e===M.sayPri&&e===2)){(!M.queue||e>=M.queue.pri)&&(M.queue={text:n,short:t,pri:e,done:i});return}xi(n,t,e,i)}function xi(n,t,e,i){let s=++gp;M.sayT=y.hooks.muted()?1:Math.min(7,.7+n.length*.07),M.sayPri=e,e>=2&&(M.hintSay=n),t&&(M.hint=t,M.hintSay=n,y.ui.sayText.textContent=t,y.ui.say.classList.remove("pop"),y.ui.say.offsetWidth,y.ui.say.classList.add("pop")),y.hooks.say(n,!1,()=>{s===gp&&(M.sayT=Math.min(M.sayT,.25),i&&i())})}var Zl=(n,t)=>{M.sayT<=0&&zt(n,t,1)};var ke=n=>`<svg viewBox="0 0 64 64" aria-hidden="true">${n}</svg>`,xp='<path d="M6 44v-9c0-3 2-5 5-5l6-10c1-2 3-3 5-3h18c2 0 4 1 5 3l6 10c4 0 7 2 7 6v8c0 2-1 3-3 3H9c-2 0-3-1-3-3Z" fill="#e8303f"/><path d="M19 29l5-8h15l6 8Z" fill="#cdeeff"/><g fill="#233"><circle cx="18" cy="47" r="7"/><circle cx="46" cy="47" r="7"/></g><g fill="#fff"><circle cx="18" cy="47" r="3"/><circle cx="46" cy="47" r="3"/></g>',_p='<path d="M32 4c11 9 13 22 11 40H21C19 26 21 13 32 4Z" fill="#fff" stroke="#3b4a7a" stroke-width="3"/><circle cx="32" cy="24" r="6" fill="#35b4ff"/><path d="M21 30L10 50l12-5ZM43 30l11 20-12-5Z" fill="#e8303f"/><path d="M24 46h16l-8 16Z" fill="#ff9a1f"/>',Kv='<rect x="6" y="14" width="52" height="32" rx="8" fill="#ffc928"/><g fill="#cdeeff"><rect x="11" y="20" width="11" height="12" rx="2"/><rect x="26" y="20" width="11" height="12" rx="2"/><rect x="41" y="20" width="12" height="12" rx="2"/></g><path d="M6 37h52" stroke="#e8364f" stroke-width="4"/><g fill="#233"><circle cx="18" cy="48" r="7"/><circle cx="46" cy="48" r="7"/></g><g fill="#fff"><circle cx="18" cy="48" r="3"/><circle cx="46" cy="48" r="3"/></g>',Qv='<path d="M6 24h34v22H6Z" fill="#e5333f"/><path d="M40 20h12l7 12v14H40Z" fill="#e5333f"/><path d="M44 24h7l5 9H44Z" fill="#cdeeff"/><path d="M8 17h32M10 12h32M14 12v5M22 12v5M30 12v5" stroke="#8b96ad" stroke-width="3"/><g fill="#233"><circle cx="17" cy="47" r="7"/><circle cx="47" cy="47" r="7"/></g><g fill="#fff"><circle cx="17" cy="47" r="3"/><circle cx="47" cy="47" r="3"/></g>',tM='<rect x="8" y="44" width="40" height="13" rx="6" fill="#39415a"/><path d="M12 28h24v16H12Z" fill="#ffb400"/><path d="M14 14h16v14H14Z" fill="#ffb400"/><path d="M17 17h10v9H17Z" fill="#cdeeff"/><path d="M34 34L47 12l9 24" stroke="#ffc928" stroke-width="6" fill="none" stroke-linejoin="round"/><path d="M48 34h14l-4 12H48Z" fill="#7a8399"/>',eM='<rect x="20" y="4" width="24" height="48" rx="10" fill="#39415a"/><rect x="29" y="52" width="6" height="10" fill="#8b96ad"/><circle cx="32" cy="15" r="7" fill="#e8364f"/><circle cx="32" cy="29" r="7" fill="#ffd21f"/><circle cx="32" cy="43" r="7" fill="#3fbb66"/>',vp=["bus","pemadam","ekskavator","lampu"],nM='<path d="M10 46l8-24 18-10 18 14 2 22-22 8Z" fill="#b9bfd4" stroke="#4a5270" stroke-width="4" stroke-linejoin="round"/><circle cx="28" cy="30" r="5" fill="#8c93ad"/><circle cx="42" cy="42" r="4" fill="#8c93ad"/>',iM='<circle cx="47" cy="15" r="10" fill="#ffd21f"/><path d="M6 24h40l10 26H16Z" fill="#2457c5" stroke="#fff" stroke-width="3"/><path d="M20 24l10 26M33 24l10 26M11 37h40" stroke="#bfe9ff" stroke-width="3"/><path d="M30 50v10M20 60h22" stroke="#39415a" stroke-width="5"/>',rh={bulan:ke('<circle cx="32" cy="32" r="30" fill="#2a2150"/><circle cx="32" cy="32" r="22" fill="#e6e8f2"/><circle cx="24" cy="24" r="6" fill="#b5bbd0"/><circle cx="40" cy="37" r="8" fill="#b5bbd0"/><circle cx="25" cy="43" r="3.5" fill="#b5bbd0"/><circle cx="10" cy="14" r="2" fill="#fff6d0"/><circle cx="54" cy="52" r="2" fill="#fff6d0"/>'),kota:ke('<circle cx="32" cy="32" r="30" fill="#bfeaff"/><path d="M13 31L32 13l19 18Z" fill="#e8364f"/><path d="M18 30h28v21H18Z" fill="#ffd36b"/><path d="M28 38h9v13h-9Z" fill="#2457c5"/><path d="M6 50h52c-6 8-15 12-26 12S12 58 6 50Z" fill="#7ed957"/>')},yp='<path d="M6 36q0-10 16-10h24q12 0 12 8t-12 8H22Q6 42 6 36Z" fill="#ffcb2e" stroke="#7a5300" stroke-width="3"/><path d="M24 36l-6 22h12l14-22Z" fill="#ff4b55"/><path d="M8 30L4 12h10l10 16Z" fill="#ff4b55"/><circle cx="42" cy="32" r="4" fill="#2b2238"/><path d="M60 22v26" stroke="#39415a" stroke-width="4" stroke-linecap="round"/>',Ui={terbang:ke(yp),naik:ke('<path d="M32 3l24 26H42v18H22V29H8Z" fill="#2457c5" stroke="#fff" stroke-width="3" stroke-linejoin="round"/><path d="M16 60a7 7 0 0 1 2-13 9 9 0 0 1 16-2 8 8 0 0 1 13 5 6 6 0 0 1-1 10Z" fill="#fff"/>'),hewan:ke('<circle cx="32" cy="32" r="30" fill="#bfeaff"/><g transform="translate(2 -6) scale(.92)">'+yp+'</g><g fill="#8a5a32"><ellipse cx="32" cy="55" rx="7" ry="5"/><circle cx="23" cy="49" r="3"/><circle cx="29" cy="46" r="3"/><circle cx="35" cy="46" r="3"/><circle cx="41" cy="49" r="3"/></g>'),batu:ke(nM),panel:ke(iM),bus:ke(Kv),pemadam:ke(Qv),ekskavator:ke(tM),lampu:ke(eM),main:ke('<circle cx="32" cy="32" r="30" fill="#2457c5"/><path d="M25 18l22 14-22 14Z" fill="#fff"/>'),honk:ke('<path d="M8 25h12l20-14v42L20 39H8Z" fill="#7a3fc0"/><path d="M47 22q8 10 0 20M53 14q15 18 0 36" stroke="#7a3fc0" stroke-width="5" fill="none" stroke-linecap="round"/>'),semprot:ke('<path d="M32 4C22 22 14 32 14 42a18 18 0 0 0 36 0C50 32 42 22 32 4Z" fill="#2f9bff"/><path d="M23 42q1 9 9 11" stroke="#fff" stroke-width="5" fill="none" stroke-linecap="round"/>'),angkat:ke('<rect x="16" y="30" width="32" height="28" rx="6" fill="#ffc928" stroke="#7a5300" stroke-width="3"/><path d="M32 2l13 15h-8v10H27V17h-8Z" fill="#2457c5"/>'),jump:ke('<path d="M32 4l15 17H39v11H25V21H17Z" fill="#2457c5"/><circle cx="32" cy="42" r="7" fill="#ff8c1f"/><path d="M22 60q10-16 20 0" stroke="#2457c5" stroke-width="6" fill="none" stroke-linecap="round"/><path d="M8 58h10M46 58h10" stroke="#2457c5" stroke-width="4" stroke-linecap="round"/>'),enter:ke(xp+'<path d="M32 16L23 6h6V0h6v6h6Z" fill="#2457c5"/>'),exit:ke('<g transform="translate(-6 8) scale(.8)">'+xp+'</g><circle cx="49" cy="10" r="8" fill="#ff8c1f"/><path d="M49 20v16M49 36l-7 12M49 36l8 12M40 28h18" stroke="#2457c5" stroke-width="5" fill="none" stroke-linecap="round"/>'),launch:ke(_p),rocket:ke(_p)};var Mp="zkea_kota";var bp=n=>Number.isInteger(n)&&n>=0&&n<=9999,Rs,_i,oh;function ah(n){let t={};if(n&&typeof n=="object"&&!Array.isArray(n))for(let e of Object.keys(n))bp(n[e])&&e!=="__proto__"&&(t[e]=n[e]);return t}function Jl(){_i={},oh=!0;try{let n=JSON.parse(localStorage.getItem(Mp));n&&typeof n=="object"&&!Array.isArray(n)&&(_i=n)}catch{}return typeof _i.v=="number"&&_i.v>1&&(oh=!1),Rs={stiker:Array.isArray(_i.stiker)?_i.stiker.filter((n,t,e)=>bp(n)&&n<4&&e.indexOf(n)===t):[],misi:ah(_i.misi),bulan:ah(_i.bulan),jelajah:ah(_i.jelajah)},Rs}var Cn=()=>Rs||Jl();function lh(){if(oh)try{localStorage.setItem(Mp,JSON.stringify({..._i,v:1,stiker:Rs.stiker,misi:Rs.misi,bulan:Rs.bulan,jelajah:Rs.jelajah}))}catch{}}function Sp(n,t){let e=Cn();e.misi[n]=Math.min(9999,(e.misi[n]||0)+1),t>=0&&t<4&&!e.stiker.includes(t)&&e.stiker.push(t),lh()}var ba=()=>window.matchMedia&&matchMedia("(hover:hover) and (pointer:fine)").matches;function Ap(n){let t=e=>n.querySelector(e);y.ui={stage:n,view:t("#kotaView"),stars:t("#kotaStars"),say:t("#kotaSay"),sayText:t("#kotaSayText"),joy:t("#kotaJoy"),knob:t("#kotaJoy i"),finger:t("#kotaFinger"),act:t("#kotaAct"),skip:t("#kotaSkip"),horn:t("#kotaHorn"),fade:t("#kotaFade"),big:t("#kotaBig"),stiker:t("#kotaStiker"),darat:t("#kotaDarat"),keluar:t("#kotaKeluar"),ronde:t("#kotaRonde"),pilih:t("#kotaPilih"),lampu:t("#kotaLampu")},Fi={misi:"",stiker:""}}function $l(n,t){y.ui.stars.innerHTML=n,y.ui.stars.setAttribute("aria-label",t)}var wp={jump:"Lompat",enter:"Naik mobil",exit:"Turun dari mobil",launch:"Masuk roket",rocket:"Roket terbang",misi:"Main misi",honk:"Klakson",semprot:"Semprot air, tahan",angkat:"Angkat",terbang:"Naik pesawat",naik:"Tahan untuk naik"},Fi={misi:"",stiker:""},Tp=()=>{let n=Cn().jelajah;return n.terbang||n.cincin||n.hewan?2:y.modus?1:0};function ch(){y.zona.id==="kota"&&Tp()!==Fi.pesawat&&Cs(Cn().stiker);let n=y.ui,t=!(M.mode==="rocket"&&M.rk.canSkip);n.skip.hidden!==t&&(n.skip.hidden=t);let e=M.mode==="rocket"?"rocket":M.action,i=e==="misi"?k.ajak.ikon:e==="tahan"?k.st.ikon||"semprot":e,s=e==="misi"?"misi-"+i:i;n.act.dataset.k!==s&&(n.act.dataset.k=s,n.act.innerHTML=e==="misi"?Ui[i]+'<i class="kota-main" aria-hidden="true">'+Ui.main+"</i>":Ui[i],n.act.setAttribute("aria-label",e==="misi"?"Main misi":wp[i]||wp.jump))}function Cs(n,t){let e=Tp(),i=n.join()+":"+t+":"+e;if(Fi.stiker===i)return;let s=e===2&&Fi.pesawat===1;Fi.stiker=i,Fi.pesawat=e,y.ui.stiker.innerHTML=vp.map((r,a)=>`<span class="${n.includes(a)?"ada":""}${a===t?" baru":""}">${n.includes(a)?Ui[r]:""}</span>`).join("")+(e?`<span class="${e===2?"ada":""}${s?" baru":""}">${e===2?Ui.terbang:""}</span>`:""),y.ui.stiker.setAttribute("aria-label",`${n.length+(e===2)} dari ${e?5:4} stiker`)}function Ep(n,t){Fi.stiker="",y.ui.stiker.innerHTML=n,y.ui.stiker.setAttribute("aria-label",t)}function Sa(n){let t=n?n.ronde+"/"+n.dari:"";Fi.misi!==t&&(Fi.misi=t,y.ui.stage.classList.toggle("misi",!!n),y.ui.keluar.hidden=!n,y.ui.ronde.hidden=!n,n&&(y.ui.ronde.innerHTML=Array.from({length:n.dari},(e,i)=>`<i class="${i<n.ronde?"isi":""}"></i>`).join(""),y.ui.ronde.setAttribute("aria-label",`Ronde ${n.ronde} dari ${n.dari}`)))}var sM=[[],[[2,2]],[[1,1],[3,3]],[[1,1],[2,2],[3,3]],[[1,1],[3,1],[1,3],[3,3]],[[1,1],[3,1],[2,2],[1,3],[3,3]]],rM=n=>'<svg viewBox="0 0 40 40" aria-hidden="true">'+(sM[n]||[]).map(([t,e])=>`<circle cx="${t*10}" cy="${e*10}" r="4.6" fill="#2457c5"/>`).join("")+"</svg>";function In(n,t,e){let i=y.ui.pilih;i.className=e||"",i.textContent="",i.hidden=!n,y.ui.stage.classList.toggle("memilih",!!n),n&&n.forEach((s,r)=>{let a=document.createElement("button"),o=!s.ikon&&!s.svg&&typeof s.n=="number";a.type="button",a.className="kota-balon",a.innerHTML=s.svg?s.svg:s.ikon?Ui[s.ikon]:o?rM(s.n)+"<b></b>":"<b></b>";let l=a.querySelector("b");l&&(l.textContent=o?s.n:s.label||""),a.setAttribute("aria-label",s.label||String(s.n)),s.warna&&(a.style.borderColor=s.warna),a.addEventListener("pointerdown",c=>{c.preventDefault(),c.stopPropagation(),y.hooks.audio(),t(r)}),a.addEventListener("click",c=>{c.detail||t(r)}),i.appendChild(a)})}function wa(n){let t=y.ui.lampu;!t||t.dataset.nyala===n||(t.dataset.nyala=n,t.hidden=!n,y.ui.stage.classList.toggle("berlampu",!!n),n&&t.setAttribute("aria-label","Lampu "+n))}function Rp(n){let t=y.ui.pilih.children[n];t&&(t.classList.remove("goyang"),t.offsetWidth,t.classList.add("goyang"))}function Kl(n){let t=y.ui.pilih.children[n];t&&t.classList.add("sorot")}function on(){let n=y.ui.fade;n.classList.remove("go"),n.offsetWidth,n.classList.add("go")}function pr(n){let t=y.ui.big;t.textContent=n,t.classList.remove("go"),t.offsetWidth,t.classList.add("go")}var k={fase:"sepi",def:null,bag:null,langkah:null,i:-1,st:null,t:0,n:0,wrong:0,help:0,idle:0,lama:0,jeda:0,kunci:0,diam:!1,tahan:!1,bawa:!1,umur:0,mandek:0,dekat:0,tuju:null,salah:0,antar:!1,contoh:0,tolong:0,mag:0,puji:null,lamaJeda:0,berikut:0,lolos:!1,paksa:0,dihitung:!1,bintang:0,jarak:"",par:null,ajak:null},zi=()=>M.sayT>0||!!M.queue,uh=n=>Math.floor(Math.random()*n),Pn=n=>Math.hypot(I.x-n.x,I.z-n.z);function Cp(n){let t={x:0,z:0,h:0,speed:0},e={...n,Bld:It,ucap(i,s="",r=2){zt(i,s,r)},nada:Ae,bunyi:i=>y.hooks.sound(i),partikel(i,s,r,a,o,l,c,u,h,f){y.parts.emit(i,s,r,a,o,l,c,u,h,f)},kembangApi(i,s,r){for(let a=0;a<24;a++){let o=a*Kn/24,l=3+a%3;y.parts.emit(["#ffd21f","#ff6b9d","#35b4ff","#7ed957","#ff8c1f"][a%5],i,s,r,Math.cos(o)*l,2+Math.random()*4,Math.sin(o)*l,.24,1.3,8)}},acak:uh,angkaDekat(i,s){let r=[i-1,i+1,i-2,i+2,i+3,i-3].filter(o=>o>=1&&o<=5).slice(0,s-1),a=[i,...r];for(let o=a.length-1;o>0;o--){let l=uh(o+1),c=a[o];a[o]=a[l],a[l]=c}return a.map(o=>({n:o}))},posisi(){let i=M.kend;return t.x=I.x,t.z=I.z,t.h=i?i.st.heading:I.yaw,t.speed=i?i.st.speed:Math.hypot(I.vx,I.vz),t},kendaraan:i=>y.zona.kendaraan.find(s=>s.id===i),naik:(i,s)=>Ip(e.kendaraan(i),s),turun:(i,s,r)=>tc(i,s,r),waktu:()=>M.t,bicara:zi,dorong:()=>k.mag,lihat:(i,s=0,r=0)=>{ht.lihat=i,ht.ox=s,ht.oz=r},arahKamera:()=>ht.yaw,lampu:wa};return e}function Ip(n,t){n.kotak&&(n.kotak.mati=!0),t&&Object.assign(n.st,{x:t.x,z:t.z,heading:t.h,speed:0,spin:0,roll:0,pitch:0,steer:0}),M.mode="car",M.kend=n,M.actLock=.6,M.cut=!0,I.x=n.st.x,I.z=n.st.z,I.y=0,I.vx=I.vy=I.vz=0,I.yaw=ht.yaw=n.st.heading,y.ui.horn.hidden=!0}function tc(n=I.x,t=I.z,e=I.yaw){let i=M.kend;i&&ws(i),M.mode="walk",M.kend=null,M.actLock=.6;for(let s=0;s<12;s+=.7)for(let r=0;r<12;r++){let a=r*Kn/12,o=n+Math.sin(a)*s,l=t+Math.cos(a)*s;if(Ma(o,l)){s=99,n=o,t=l;break}}I.x=n,I.z=t,I.y=En(n,t,.5),I.yaw=e,I.vx=I.vy=I.vz=0,I.grounded=!0,M.cut=!0,Ni(),y.ui.horn.hidden=!0}function hh(n,t){let e=new It,i=new _e({vertexColors:!0});e.cyl("#ffffff",0,-.62,0,1.15,1.15,.14,18),e.torus("#ffc928",0,-.55,0,1.15,.16,Math.PI/2,0,Kn,18),e.cone("#ffc928",0,-1.15,0,.45,.7,8),t.penanda.bentuk&&t.penanda.bentuk(e);let s=new Ut(e.geometry(!0),i),r=s.geometry.attributes.position;for(let o=0;o<r.count;o++)r.getY(o)<-.75&&r.setY(o,-2.3-r.getY(o));i.side=2,s.computeBoundingSphere&&s.computeBoundingSphere();let a=new oe;return a.add(s),a.position.set(t.penanda.x,3.4,t.penanda.z),n.tambah(a),a}function Pp(){if(k.fase!=="sepi"||M.mode==="rocket"||I.y>1.5||M.mode==="car"&&Math.abs(M.kend.st.speed)>3)return null;let n=null,t=3.2;for(let e of y.zona.misi){let i=Pn(e.penanda);if(k.jarak===e.id){i>6&&(k.jarak="");continue}i<t&&(n=e,t=i)}return k.ajak=n,n}function Lp(n){if(k.fase!=="sepi"||!n)return;let t=y.zona;M.mode==="car"&&tc(M.kend.st.x,M.kend.st.z);for(let e of t.kendaraan)e.bebas&&ws(e);if(Object.assign(k,{fase:"main",def:n,bag:t.bag[n.id],i:-1,t:0,wrong:0,help:0,idle:0,lama:0,jeda:0,diam:!1,tahan:!1,par:null,tolong:0,puji:null,mag:0}),M.dalamMisi=!0,M.queue=null,M.sayT=0,M.hello=null,M.left=null,on(),t.misiMulai&&t.misiMulai(n),n.kendaraan){let e=t.kendaraan.find(i=>i.id===n.kendaraan);n.par&&(k.par=e.par,e.par={...e.par,...n.par}),Ip(e,n.mulai)}else n.udara?y.modus.mulaiMisi():tc(n.mulai.x,n.mulai.z,n.mulai.h);k.langkah=n.siapkan(uh,t.alat,k.bag),Ae(520,.15,"triangle",.16,780),Ae(780,.2,"triangle",.16,1040,.16),kp()}function kp(){let n=k.langkah[++k.i];if(k.jeda=0,!n)return hM();k.st=n,k.t=0,k.n=0,k.help=0,k.idle=0,k.lama=0,k.diam=!1,k.bawa=!1,k.lolos=!1,k.paksa=0,k.dihitung=!1,Object.assign(k,{umur:0,mandek:0,dekat:1/0,tuju:null,salah:0,antar:!1,contoh:0,berikut:n.awal!==void 0?n.awal:1.4}),ht.lihat=null,ht.ox=ht.oz=0,wa(""),n.saatMulai&&n.saatMulai(y.zona.alat,k.bag),n.say&&(zt(n.say,n.text,2),M.hintSay=n.say),Sa({ronde:n.ronde||1,dari:k.langkah.reduce((t,e)=>Math.max(t,e.ronde||1),1)}),n.jenis==="pilih"?(k.kunci=M.t+.5,In(n.opsi,fh)):In(null)}function ns(){let n=k.st;n.saatSelesai&&n.saatSelesai(y.zona.alat,k.bag),k.puji=n.puji||null,k.lamaJeda=0,k.antar=!1,k.contoh=0,k.puji&&n.jenis==="pilih"&&Dp(),In(null),k.diam=!0,k.tahan=!1,Ft.tahan=!1,k.jeda=n.sesudah!==void 0?n.sesudah:n.puji?1.8:.5,k.st=null}function Dp(){zt(k.puji.say,k.puji.text,3),k.puji=null}function Ql(n){n&&(k.wrong++,k.salah++),k.help=Math.min(3,k.help+1),k.idle=0,k.st.jenis!=="tahan"&&(k.lama=0);let t=k.st,e=t.bantu&&t.bantu[k.help-1],i=n&&t.jenis==="pilih"?3:2;e?zt(e.say||e,e.text||t.text,i):zt(t.say,t.text,i),t.jenis==="pilih"&&k.help>=3&&Kl(t.opsi.findIndex(s=>s.n===t.benar)),M.demo=4}function fh(n){let t=k.st;k.fase!=="main"||!t||t.jenis!=="pilih"||y.paused||M.t<k.kunci||!t.opsi[n]||(k.kunci=M.t+.9,k.idle=0,M.idle=0,t.opsi[n].n===t.benar?(y.hooks.sound("correct"),ns()):(y.hooks.sound("wrong"),Rp(n),t.saatSalah&&t.saatSalah(n,y.zona.alat,k.bag),Ql(!0)))}function is(n){k.tahan=n,n&&(k.idle=0)}function dh(n,t){if(k.fase==="sepi")return;k.mag=t;let e=y.zona.alat,i=k.def;if(k.fase==="pesta"){k.t+=n,k.n-=n,k.n<=0&&(k.n=.6,e.kembangApi(I.x+(Math.random()-.5)*7,4+Math.random()*2,I.z+(Math.random()-.5)*7),Ae(660,.28,"square",.05,880),Ae(880,.28,"square",.05,660,.29)),i.pesta&&i.pesta(n,k.t,e,k.bag),k.t>=4&&Np();return}i.langkah&&i.langkah(n,e,k.bag);let s=k.st;if(!s){k.jeda-=n,k.lamaJeda+=n;let a=!zi()||k.lamaJeda>10;k.puji?a&&(Dp(),k.lamaJeda=0):k.jeda<=0&&a&&kp();return}if(k.t+=n,s.langkah&&s.langkah(n,e,k.bag),t&&!k.diam?k.idle=0:k.idle+=n,s.jenis!=="hitung"&&s.jenis!=="tunggu"&&lM(n,s))return;let r=e.posisi().speed;switch(s.jenis){case"pergi":{let a=Pn(s)<=(s.r||3.5);if(k.diam=a&&s.rem!==!1,a&&(s.rem===!1||Math.abs(r)<1.5))return ns();break}case"hitung":{k.diam=!0,k.idle=0;let a=s.jeda||1.1;if(k.t<k.berikut||zi()&&k.t<k.berikut+8)return;if(k.n<s.n){let o=k.n++;k.berikut=k.t+a,s.tiap&&s.tiap(o,e,k.bag);let l=Qn[(s.dari||0)+o];pr(String((s.dari||0)+o+1)),xi(l+"!",l+"!",3),Ae(520+o*80,.2,"square",.08)}else return ns();return}case"pilih":k.diam=!0;break;case"tahan":{let a=s.x===void 0||Pn(s)<=(s.r||4);k.diam=a&&s.x!==void 0;let o=(k.tahan||k.contoh>0)&&a;if(o&&(k.lama+=n,k.idle=0),s.tiap&&s.tiap(Yt(k.lama/s.lama,0,1),o,n,e,k.bag),k.lama>=s.lama)return ns();break}case"antar":{let a=s.r||3,o=e.posisi().h;if(!k.bawa)k.lolos?Pn(s.benda)>a+1&&(k.lolos=!1):Pn(s.benda)<=a&&(k.bawa=!0,k.idle=0,s.ambil&&s.ambil(e,k.bag));else{s.bawa&&s.bawa(I.x,I.z,o,e,k.bag);let l=s.tujuan.find(c=>Pn(c)<=a);if(!l||l.warna!==s.benda.warna&&(k.antar||Pn(l)>a*.5&&Math.abs(e.posisi().speed)>.5))k.paksa=0;else{if(l.warna===s.benda.warna)return s.taruh&&s.taruh(l,e,k.bag),ns();k.paksa||(k.paksa=1,k.bawa=!1,k.lolos=!0,y.hooks.sound("wrong"),s.kembali&&s.kembali(l,e,k.bag),s.saatSalah&&s.saatSalah(l,e,k.bag),Ql(!0))}}break}case"patuh":{let a=Pn(s.garis)<=(s.garis.r||3.5),o=s.boleh(e,k.bag);if(a?o&&(k.lolos=!0):(k.paksa=0,k.dihitung=!1,k.tunggu=!1),k.diam=a&&!k.lolos&&!o,k.diam&&t&&!k.antar&&(k.paksa+=n,k.paksa>1.5&&!k.dihitung&&(k.dihitung=!0,s.saatSalah&&s.saatSalah(e,k.bag),Ql(!0))),k.diam&&(k.idle=0),k.lolos&&Pn(s)<=(s.r||3.5))return ns();break}case"tunggu":{if(s.diam!==!1&&(k.diam=!0),k.idle=0,(s.sampai?s.sampai(e,k.bag):k.t>=s.t)&&(!zi()||k.t>15))return ns();break}}k.lama+=s.jenis==="pergi"||s.jenis==="antar"?n:0,(k.idle>12||k.lama>30&&(s.jenis==="pergi"||s.jenis==="antar"))&&Ql(!1)}function oM(n){return n.jenis==="pergi"?n:n.jenis==="antar"?k.bawa?n.tujuan.find(t=>t.warna===n.benda.warna):n.benda:n.jenis==="patuh"?k.lolos?n:n.henti||n.garis:n.jenis==="tahan"&&n.x!==void 0&&Pn(n)>(n.r||4)?n:null}function lM(n,t){let e=oM(t),i=!!e;if(i){k.tuju!==e&&(k.tuju=e,k.dekat=1/0);let r=Pn(e);r<k.dekat-2&&(k.dekat=r,k.mandek=0)}t.jenis==="patuh"&&k.diam?k.mandek=0:(k.mandek+=n,k.umur+=n);let s=t.jenis==="pilih";if(k.help<3&&(k.salah>=2||k.mandek>=20||k.umur>=(t.sabar?t.sabar-8:i?20:25))){k.help=3;let r=t.bantu&&t.bantu[2];zt(r?r.say||r:t.say,r&&r.text||t.text,2),s&&Kl(t.opsi.findIndex(a=>a.n===t.benar))}if(i)!k.antar&&(k.salah>=3||k.mandek>=40||k.umur>=(t.sabar||26))&&(k.antar=!0,k.tolong++,zt("Tara bantu antar, pelan-pelan.","\u2728 Dibantu Tara",2)),k.antar&&uM(n,e);else{if(!k.contoh&&(k.salah>=3||k.umur>=(t.sabar||(k.salah||k.lama?30:45)))){k.contoh=3.5,k.tolong++;let r=t.bantu&&t.bantu[2];zt(s?"Tara contohkan. "+(r?r.say||r:""):"Tara bantu semprot.","\u2728 Dibantu Tara",3),s&&Kl(t.opsi.findIndex(a=>a.n===t.benar))}if(s&&k.contoh&&(k.contoh-=n)<=0)return ns(),!0}return!1}var cM={x:0,z:0};function uM(n,t){if(k.def.udara)return y.modus.antar(t);let e=M.mode==="car",i=e?M.kend.st:null,s=Pn(t);if(e&&(i.speed=0,ht.lihat=i.heading),s<.4)return;let r=e&&y.zona.antar?y.zona.antar(I.x,I.z,t,cM):t,a=r.x-I.x,o=r.z-I.z,l=Math.hypot(a,o)||1,c=Math.min((e?7:3.2)*n,l),u=Math.atan2(a,o),h=e?i.heading:I.yaw,f=h+Yt(Ze(u-h),-4*n,4*n);I.x+=a/l*c,I.z+=o/l*c,e?(i.x=I.x,i.z=I.z,i.heading=f):(I.yaw=f,I.grounded&&(I.y=En(I.x,I.z,.5)),I.vx=I.vz=0)}function hM(){let n=k.def;Object.assign(k,{fase:"pesta",st:null,t:0,n:0,diam:!0,help:0}),k.bintang=k.wrong===0?3:k.wrong<=2?2:1,n.rekor?n.rekor():(Sp(n.id,n.stiker),y.zona.stiker?y.zona.stiker(n):(Cs(Cn().stiker,n.stiker),y.hooks.bintang(n.bintang,k.bintang))),y.hooks.sound("win"),In(null),wa(""),ht.lihat=null,ht.ox=ht.oz=0,M.queue=null,M.sayT=0,k.puji=null,k.antar=!1,n.selesai&&zt(n.selesai.say,n.selesai.text,3),M.wave=4}function Np(n){if(k.fase==="sepi")return;let t=k.def,e=y.zona,i=e.kendaraan.find(s=>s.id===t.kendaraan);ht.lihat=null,ht.ox=ht.oz=0,wa(""),k.antar=!1,k.puji=null,k.fase="sepi",k.st=null,k.diam=!1,k.tahan=!1,Ft.tahan=!1,k.jarak=t.id,t.bereskan&&t.bereskan(e.alat,k.bag),M.mode==="car"&&tc(M.kend.st.x,M.kend.st.z),i&&ws(i),k.par&&(i.par=k.par,k.par=null),M.dalamMisi=!1,e.misiUsai&&e.misiUsai(t),Sa(null),In(null),!n&&!t.udara&&on(),k.def=k.bag=k.langkah=null}function mr(n){k.fase!=="sepi"&&(n||(M.queue=null,M.sayT=0),Np(n),n||zt("Oke, sudah dulu. Kamu bisa main lagi kapan saja.","\u{1F44B} Selesai!",3))}function gr(){k.jarak="",k.ajak=null}function Up(n){let t=k.st;if(n.tampil=!1,k.fase!=="main"||!t)return n;let e=t.tunjuk||null;return!e&&(t.jenis==="pergi"||t.jenis==="tahan"&&t.x!==void 0||t.jenis==="patuh")&&(e=t),t.jenis==="antar"&&(e=k.bawa?k.help>=3||t.tunjukBenar?t.tujuan.find(i=>i.warna===t.benda.warna):null:t.benda),e&&(n.x=e.x,n.z=e.z,n.y=e.y||4.6,n.tampil=!(k.diam&&t.jenis!=="patuh")),n}function Fp(){if(k.fase==="sepi")return null;let n=k.st;return{id:k.def.id,fase:k.fase,step:k.i,round:n?n.ronde||1:0,wrong:k.wrong,help:k.help,jenis:n?n.jenis:"",diam:k.diam,target:n?n.jenis==="antar"?k.bawa?n.tujuan.find(t=>t.warna===n.benda.warna):n.benda:n.x!==void 0?{x:n.x,z:n.z}:null:null,benar:n&&n.jenis==="pilih"?n.opsi.findIndex(t=>t.n===n.benar):-1,bintang:k.fase==="pesta"?k.bintang:0,tolong:k.tolong,panah:n&&n.tunjuk?{x:n.tunjuk.x,z:n.tunjuk.z}:null}}function mh(n,t,e,i,s,r){let a=y.zona.occ,o=1;for(let l=0;l<a.length;l++){if(a[l].mati)continue;let c=xr(a[l],n,t,e,i-n,s-t,r-e,.1,o);c>0&&(o=c)}return o}function xr(n,t,e,i,s,r,a,o,l){let c=0,u=l;if(Math.abs(s)<1e-6){if(t<n.x0-o||t>n.x1+o)return 0}else{let h=(n.x0-o-t)/s,f=(n.x1+o-t)/s;if(h>f){let d=h;h=f,f=d}h>c&&(c=h),f<u&&(u=f)}if(Math.abs(r)<1e-6){if(e<n.y0-o||e>n.y1+o)return 0}else{let h=(n.y0-o-e)/r,f=(n.y1+o-e)/r;if(h>f){let d=h;h=f,f=d}h>c&&(c=h),f<u&&(u=f)}if(Math.abs(a)<1e-6){if(i<n.z0-o||i>n.z1+o)return 0}else{let h=(n.z0-o-i)/a,f=(n.z1+o-i)/a;if(h>f){let d=h;h=f,f=d}h>c&&(c=h),f<u&&(u=f)}return c<=u?c:0}var fM=1.42,ph=[.45,-.45,.9,-.9,1.4,-1.4,2,-2,2.6,-2.6,an];function ec(n,t,e){let i=-Math.sin(n),s=-Math.cos(n),r=e*Math.cos(t)+.4,a=y.zona.occ,o=t;for(let l=-1;l<=1;l++){let c=ht.tx-s*l*.25,u=ht.tz+i*l*.25;for(let h=0;h<a.length;h++){let f=a[h];if(f.mati||f.y1<=ht.ty)continue;let d=0,p=r;if(Math.abs(i)<1e-6){if(c<f.x0-.2||c>f.x1+.2)continue}else{let _=(f.x0-.2-c)/i,T=(f.x1+.2-c)/i;if(_>T){let b=_;_=T,T=b}_>d&&(d=_),T<p&&(p=T)}if(Math.abs(s)<1e-6){if(u<f.z0-.2||u>f.z1+.2)continue}else{let _=(f.z0-.2-u)/s,T=(f.z1+.2-u)/s;if(_>T){let b=_;_=T,T=b}_>d&&(d=_),T<p&&(p=T)}if(d>p||f.y0>ht.ty&&Math.atan((f.y0-ht.ty)/Math.max(p,.1))>=t)continue;let v=Math.atan((f.y1+.35-ht.ty)/Math.max(d,.35)),m=Math.acos(Yt((d-.3)/e,0,1)),g=Math.min(fM,v,m);g>o&&(o=g)}}return o}function yi(n,t,e,i){let s=y.camera,r=y.ghost,a=M.mode==="car",o=y.reduced?1:1.7,l=a?M.kend.st:null;ht.gx=i?ht.ox:ht.gx+(ht.ox-ht.gx)*Le(3,n),ht.gz=i?ht.oz:ht.gz+(ht.oz-ht.gz)*Le(3,n),ht.tx+=(I.x+ht.gx-ht.tx)*(i?1:Le(12,n)),ht.tz+=(I.z+ht.gz-ht.tz)*(i?1:Le(12,n)),ht.ty+=(Math.max(0,I.y)+1.3-ht.ty)*(i?1:Le(5,n));let c=s.aspect<.8,u=(a?M.kend.par.kamJarak:8.4)*(c?1.12:1),h=a?M.kend.par.kamTunduk:y.zona.fisika.kamTunduk||.4;ht.dist+=(u-ht.dist)*(i?1:Le(3,n));let f=0;if(t&&(f=-Math.sin(e)*t*(a?1.25*Math.min(1,Math.abs(l.speed)/4):.95),a&&(f+=Yt(Ze(l.heading-ht.yaw)*2,-1.3,1.3)*Math.max(0,Math.cos(e))*Math.min(1,Math.abs(l.speed)/5))),ec(ht.yaw,h,ht.dist)>h+.5){for(let w=0;w<ph.length;w++)if(ec(ht.yaw+ph[w],h,ht.dist)<h+.3){f+=Yt(ph[w]*1.5,-1.2,1.2);break}}ht.lihat!==null&&(f=Ze(ht.lihat-ht.yaw)*2.5),f=Yt(f,-o,o),ht.rate=i?0:ht.rate+Yt(f-ht.rate,-6*n,6*n),ht.yaw=Ze(ht.yaw+ht.rate*n);let d=Math.max(ec(ht.yaw,h,ht.dist),ec(ht.yaw+ht.rate*.3,h,ht.dist));ht.pitch=i?d:ht.pitch+Yt((d-ht.pitch)*Le(d>ht.pitch?9:1.8,n),-1.2*n,2.4*n);let p=Math.cos(ht.pitch)*ht.dist,v=ht.tx-Math.sin(ht.yaw)*p,m=ht.ty+Math.sin(ht.pitch)*ht.dist,g=ht.tz-Math.cos(ht.yaw)*p;if(!i){let w=s.position,x=v-w.x,E=m-w.y,D=g-w.z,C=Math.hypot(x,E,D),F=33*n;if(C>F){let U=F/C;v=w.x+x*U,m=w.y+E*U,g=w.z+D*U}}let _=v-I.x,T=m-I.y-1.1,b=g-I.z,R=Math.hypot(_,T,b);if(R<4.5&&R>.01&&I.y>-.1){let w=4.5/R;v=I.x+_*w,m=I.y+1.1+T*w,g=I.z+b*w}s.position.set(v,m,g),s.lookAt(ht.tx,ht.ty+.45,ht.tz),r.visible=mh(ht.tx,ht.ty,ht.tz,v,m,g)<.9,r.visible&&(r.position.set(I.x,I.y+1.1,I.z),r.quaternion.copy(s.quaternion)),dM(n,i)}function dM(n,t){let e=y.camera.position,i=I.x,s=I.y+1,r=I.z,a=y.zona.pudar;for(let o=0;o<a.length;o++){let l=a[o],c=1;if(e.x>l.x0-1.2&&e.x<l.x1+1.2&&e.z>l.z0-1.2&&e.z<l.z1+1.2&&e.y>l.y0-1&&e.y<l.y1+1.2)c=0;else{let u=i>l.x0&&i<l.x1&&r>l.z0&&r<l.z1,h=e.x-i,f=e.y-s,d=e.z-r;(u||xr(l,i,s,r,h,f,d,.5,1)>0||xr(l,i,s,r,h,f,d,.25,1)>0||xr(l,i,s,r,h,f,d,0,1)>0)&&(c=.22)}l.o=t?c:l.o+(c-l.o)*Le(c<l.o?12:4,n);for(let u=0;u<l.parts.length;u++){let h=l.parts[u];h.visible=l.o>.04,h.material.opacity=l.o,h.material.depthWrite=l.o>.6}}}var Aa=[{dpr:1.75,partikel:170,hias:1},{dpr:1.25,partikel:170,hias:2},{dpr:1,partikel:110,hias:2},{dpr:.8,partikel:70,hias:3}],Qt={tingkat:0,fps:60,sum:0,n:0,cepat:0,sejak:0,larang:-1,naik:!1,buang:!1};function zp(){Object.assign(Qt,{tingkat:0,fps:60,sum:0,n:0,cepat:0,sejak:0,larang:-1,naik:!1,buang:!1})}function Ta(){Qt.sum=Qt.n=0,Qt.buang=!0}function Op(n){if(Qt.sum+=n,Qt.sejak+=n,++Qt.n<60)return!1;let t=Qt.sum/Qt.n;return Qt.sum=Qt.n=0,Qt.buang?(Qt.buang=!1,!1):(Qt.fps=Math.round(1e3/t),t>24?(Qt.cepat=0,Qt.tingkat>=Aa.length-1?!1:(Qt.naik&&(Qt.larang=Qt.tingkat),Qt.tingkat++,Qt.sejak=0,Qt.naik=!1,!0)):(Qt.cepat=t<17.5?Qt.cepat+1:0,Qt.cepat>=8&&Qt.sejak>=2e4&&Qt.tingkat>0&&Qt.tingkat-1!==Qt.larang?(Qt.tingkat--,Qt.sejak=0,Qt.cepat=0,Qt.naik=!0,!0):!1))}var nc={};function yh(n){return n.versi!==void 0&&n.versi!=="bd19b11734"?!1:(nc[n.id]=n,!0)}var gh={bulan:"bulan.js",jelajah:"jelajah.js",uji:"zona-uji.js"},ic={};function Gp(n){return n.versi!=="bd19b11734"?!1:(ic[n.id]=n,!0)}var Bp=n=>!!(nc[n]||ic[n]),xh={};function ss(n){return Bp(n)?Promise.resolve(n):Object.prototype.hasOwnProperty.call(gh,n)?xh[n]||(xh[n]=new Promise((t,e)=>{let i=document.createElement("script"),s=!1,r=o=>{s||(s=!0,clearTimeout(a),delete xh[n],o?t(n):(i.remove(),e(new Error(gh[n]))))},a=setTimeout(()=>r(!1),15e3);i.src=gh[n]+"?v=bd19b11734",i.onload=()=>r(Bp(n)),i.onerror=()=>r(!1),document.head.appendChild(i)})):Promise.reject(new Error("zona"))}var Ea=40,_h=2,pM={ambil:()=>_h<Ea?_h++:Ea-1},ti=fr();function Is(n,t){_h=2;let e=new oe,i=Cp({lambert:y.lambert,lembut:y.lembut,bayang:pM,sumber:ti,kolam:(a,o,l)=>{let c=Es(a,o,l);return e.add(c.mesh),c},tambah:a=>(e.add(a),a),bayangan:(a,o,l,c,u,h,f)=>y.blobs.set(a,o,l,c,u,h,f)}),s=nc[n].buat(i,t);s.alat=i,i.zona=s,i.padat=s.padat,s.bag={},s.penanda=[],s.darat=[],s.misi=s.misi.slice(),s.sapaan=s.sapaan.slice();let r=new It;for(let a of s.misi)s.bag[a.id]=a.pasang&&a.pasang(r,i)||{},s.penanda.push({def:a,g:hh(i,a)});return r.p.length&&e.add(new Ut(r.geometry(),y.lambert)),s.grup.add(e),s.milikMisi=e,s.occ=s.padat.filter(a=>a.cam&&a.y1>1.6).concat(s.lis),s.sel=jl(s.padat),ti.pohon(s.grup),pa(),y.scene.add(s.grup),y.zona=s,s}function Vp(n){let t=y.zona,e=new It;t.misi.some(i=>i.id===n.id)||(t.bag[n.id]=n.pasang&&n.pasang(e,t.alat)||{},t.misi.push(n),t.penanda.push({def:n,g:hh(t.alat,n)}),e.p.length&&t.milikMisi.add(new Ut(e.geometry(),y.lambert)),ti.pohon(t.milikMisi),pa())}function Hp(n){y.zona.sapaan.push(...n)}Is.bertahap=function*(n){let t=nc[n];if(!t.siapkan)return;let e=t.siapkan(y.lembut,y.lambert);for(;;){let i=performance.now(),s;do s=e.next();while(!s.done&&performance.now()-i<6);if(s.done)return s.value;yield}};function Wp(){let n=()=>{},t={x:0,y:0,z:0,tampil:!1};y.zona={id:"angkasa",grup:new oe,kendaraan:[],penanda:[],misi:[],sapaan:[],padat:[],occ:[],pudar:[],landasan:{x:0,z:0,turun:6,parkir:{x:0,z:0,h:0}},langit:{tetap:!0,kubah:{position:{copy:n}}},tanah:()=>0,langkah:n,gambar:n,tampil:n,lepas:n,tujuan:()=>t}}function*Xp(){let n=y.zona,t=[];n.grup.traverse(e=>{e.geometry&&t.push(e)});for(let e=0;e<t.length;e+=3){if(y.zona!==n)return;let i=t.map(a=>a.visible),s=t.map(a=>a.frustumCulled),r=n.grup.visible;n.grup.visible=!0,t.forEach((a,o)=>{a.visible=o>=e&&o<e+3,a.frustumCulled=!1}),y.renderer.setScissorTest(!0),y.renderer.setScissor(0,0,0,0),y.renderer.render(y.scene,y.camera),y.renderer.setScissorTest(!1),t.forEach((a,o)=>{a.visible=i[o],a.frustumCulled=s[o]}),n.grup.visible=r,yield}}function vh(){for(let n of y.renderer&&y.renderer.info.programs||[])n.ditahan||(n.ditahan=!0,n.usedTimes++)}function Ps(){let n=y.zona;if(n){vh(),mr(!0),y.modus&&y.modus.batal(),n.keluar&&n.keluar(),y.scene.remove(n.grup),n.lepas(),ti.lepas();for(let t=1;t<Ea;t++)y.blobs.set(t,0,-5,0,0);y.parts.clear(),y.zona=null}}function Ra(){let n=y.zona.langit;y.scene.background.set(n.bg),y.scene.fog.color.set(n.bg),y.scene.fog.near=n.dekat,y.scene.fog.far=n.jauh}function mM(n){let t=y.zona&&y.zona.id;t!==n&&(y.zona&&on(),Ps(),Is(n),_a(),gr(),y.zona.sesi&&y.zona.sesi(),Ra(),y.rocket.g.position.set(y.zona.landasan.x,0,y.zona.landasan.z),y.zona.masuk&&y.zona.masuk(t),yi(0,0,0,!0),Ta())}function qp(n){return ss(n).then(()=>{y.running&&M.mode!=="rocket"&&mM(n)})}function Mh(n,t,e){let i=new Wn(n,t),s=i.attributes.position,r=[],a=new Lt;for(let o=0;o<s.count;o+=3){let l=(s.getX(o)+s.getX(o+1)+s.getX(o+2))/3/n,c=(s.getY(o)+s.getY(o+1)+s.getY(o+2))/3/n,u=(s.getZ(o)+s.getZ(o+1)+s.getZ(o+2))/3/n;a.set(e(l,c,u));for(let h=0;h<3;h++)r.push(a.r,a.g,a.b)}return i.setAttribute("color",new qt(r,3)),new Ut(i,new je({vertexColors:!0,emissive:"#222a44",fog:!1}))}function jp(){let n=new oe,t=[],e=7,i=()=>(e=e*16807%2147483647)/2147483647;for(let h=0;h<500;h++){let f=i()*6.283,d=i()*2-1,p=Math.sqrt(1-d*d),v=110+i()*30;t.push(Math.cos(f)*p*v,d*v,Math.sin(f)*p*v)}let s=new Me;s.setAttribute("position",new qt(t,3));let r=new ps(s,new Xi({color:"#fff6d0",size:2.4,sizeAttenuation:!1,fog:!1,transparent:!0}));r.frustumCulled=!1;let a=Mh(14,20,(h,f,d)=>{if(Math.abs(f)>.86)return"#f4fbff";let p=Math.sin(h*4.1+f*2.3)+Math.sin(f*5.3-d*3.7)+Math.sin(d*4.7+h*3.1);return p>.95?"#4fc45c":p>.75?"#e8d48a":"#2b8fe8"}),o=[[.3,.4,.86,.3],[-.5,.1,.85,.22],[.1,-.5,.86,.26],[.7,-.2,.68,.18],[-.2,.75,.63,.2],[-.8,-.4,.45,.25],[.85,.45,.28,.22]],l=Mh(5,14,(h,f,d)=>{for(let[p,v,m,g]of o){let _=Math.hypot(h-p,f-v,d-m);if(_<g)return _<g*.7?"#9aa0b4":"#e4e7f0"}return"#c6cad8"}),c=new oe,u=["#f2c879","#e9a85c","#f8dca0","#d98f55"];c.add(Mh(5.5,12,(h,f)=>u[Math.floor((f+1)*5.5)%4]));for(let[h,f,d]of[[8.6,.85,"#ffe6b0"],[10.4,.4,"#d9b476"]]){let p=new Ut(new qn(h,f,3,48),new _e({color:d,fog:!1}));p.rotation.x=Math.PI/2,p.scale.z=.12,c.add(p)}return c.rotation.set(.4,0,-.3),n.add(r,a,l,c),n.visible=!1,{g:n,stars:r,earth:a,moon:l,ringed:c}}var Jp=fr(),Yp=new Lt,bh=new Lt,Zp=new Lt;function $p(){M.mode="rocket",M.kend=null,M.actLock=1,y.ghost.visible=!1,M.rk={phase:"wait",said:!1,t:0,air:0,n:4,canSkip:!1,line:0,noise:0,reduce:y.reduced},I.vx=I.vy=I.vz=0,y.kid.g.visible=!1,y.ui.horn.hidden=!0,y.ui.stage.classList.add("flying");let n=y.zona.landasan,t=n.parkir;for(let i of y.zona.kendaraan)i.bebas&&Math.hypot(i.st.x-n.x,i.st.z-n.z)<8&&(on(),Object.assign(i.st,{x:t.x,z:t.z,heading:t.h,speed:0}));let e=M.rk;e.dari=y.zona.id,e.jelajah=!!y.hooks.jelajah&&e.dari==="kota",e.jelajah&&ss("bulan").catch(()=>{}),_M(),M.sayT=0,M.queue=null,M.hello=null,zt("Masuk roket! Siap-siap.","\u{1F680} Siap!",3,()=>{e.said=!0})}function Kp(){let n=M.rk;n.phase!=="up"&&n.phase!=="space"||(n.canSkip=!1,on(),n.dari==="bulan"?(n.phase==="up"&&wh(n),n.lewati=!0):n.jelajah?(n.phase==="up"&&wh(n),tm(n)):sc(n))}function sc(n){n.phase="down",n.t=0,Ca()}function wh(n){n.phase="space",n.t=0,y.parts.clear(),y.zona.tampil(!1),y.space.g.visible=!0,_r(1),y.space.moon.scale.setScalar(1),n.dari==="bulan"&&(n.bangun=Qp("kota"))}function*Qp(n){Ps(),Wp(),yield;let t=yield*Is.bertahap(n);yield,Ps(),Is(n,t),gM(),y.zona.tampil(!1),yield,yield*Xp()}function gM(){let n=M.rk;_a(),gr(),y.zona.sesi&&y.zona.sesi(),Object.assign(M,{mode:"rocket",rk:n,actLock:1}),I.vx=I.vy=I.vz=0,y.kid.g.visible=!1,y.rocket.g.position.set(y.zona.landasan.x,0,y.zona.landasan.z)}function tm(n){n.phase="pilih",n.t=0,n.sunyi=0,n.ulang=!1;let t=[{n:"bulan",svg:rh.bulan,label:"Terbang ke Bulan"},{n:"kota",svg:rh.kota,label:"Pulang ke kota"}];In(t,Ah,"tujuan"),zt("Mau ke mana? Tekan gambar Bulan. Atau gambar rumah untuk pulang.","Bulan atau rumah?",3)}function Ah(n){let t=M.rk;if(!(!y.running||y.paused||!t||t.phase!=="pilih"||t.t<.5||n>1)){if(In(null),y.hooks.sound("correct"),n===1)return zt("Ayo pulang ke kota.","\u{1F3E0} Pulang!",3),t.line=4,sc(t);t.phase="menuju",t.t=0,t.siap=!1,t.gagal=!1,t.dirakit=!1,zt("Ke Bulan! Pegangan, ya.","\u{1F315} Ke Bulan!",3),ss("bulan").then(()=>{t.siap=!0},()=>{t.gagal=!0})}}function xM(n){on(),y.space.g.visible=!1,y.rocket.g.rotation.set(0,0,0),Ra(),n.phase="down",n.t=0,n.line=3,y.zona.tampil(!0)}function _M(){y.space||(y.space=jp(),Jp.pohon(y.space.g),y.scene.add(y.space.g))}function rc(){y.space&&(vh(),y.scene.remove(y.space.g),Jp.lepas(),y.space=null)}function Ca(){y.zona.tampil(!0),y.space&&(y.space.g.visible=!1),y.rocket.g.rotation.set(0,0,0)}function _r(n){let t=y.zona.langit,e=y.scene;t.tetap||(Yp.set(t.bg),bh.set(t.senja),Zp.set(t.malam),n<.5?e.background.copy(Yp).lerp(bh,n*2):e.background.copy(bh).lerp(Zp,n*2-1),t.kubah.material.opacity=Yt(1-n*1.8,0,1),t.kubah.visible=n<.56,e.fog.near=t.dekat+n*300,e.fog.far=t.jauh+n*600,e.fog.color.copy(e.background))}function Sh(n,t,e){let i=y.zona.landasan;if(y.zona.langit.tetap){if(t<3)for(let s=0;s<2;s++){let r=Math.random()*Kn;y.parts.emit("#e4e6ee",i.x+Math.cos(r)*1.5,.25,i.z+Math.sin(r)*1.5,Math.cos(r)*5,1.5,Math.sin(r)*5,.18,.6,6)}return}for(M.emit+=n*34;M.emit>=1;){M.emit--;let s=Math.random()*Kn,r=1+Math.random()*e;y.parts.emit(Math.random()<.3?"#ffd9a0":"#fff",i.x+Math.cos(s)*.7,Math.max(.4,t),i.z+Math.sin(s)*.7,Math.cos(s)*r,t<4?.4:-3,Math.sin(s)*r,.5+Math.random()*.6,1.5)}}function em(n){let t=M.rk,e=t.reduce,{rocket:i,camera:s,space:r,parts:a,hooks:o}=y,l=y.zona.landasan;t.t+=n,t.bangun&&t.bangun.next().done&&(t.bangun=null);let c=i.g,u,h,f,d,p,v;if(t.phase==="wait"&&(t.said&&t.t>1||t.t>(o.muted()?1:2.4))&&(t.phase="count",t.t=0),t.phase==="wait")c.position.set(l.x,0,l.z),u=l.x+7,h=4.5,f=l.z+17,d=l.x,p=4.8,v=l.z;else if(t.phase==="count"){let g=3-Math.floor(t.t-.5);t.t>=.5&&g<t.n&&g>=1&&(t.n=g,pr(String(g)),xi(Qn[g-1],"",3),Ae(520,.25,"square",.1)),c.position.set(l.x+(e||t.t<1.5?0:Math.sin(t.t*55)*.04),0,l.z),t.t>2.2&&Sh(n,.5,4),u=l.x+7,h=4.5,f=l.z+17,d=l.x,p=4.8,v=l.z,t.t>=3.5&&(t.phase="up",t.t=0,M.launched=!0,xi("Meluncur!","\u{1F680} Meluncur!",3),Ae(90,1.6,"sawtooth",.12,260),o.sound("launch"),y.zona.meluncur()),i.flame.visible=t.t>2.6||t.phase==="up"}else if(t.phase==="up"){let g=e?2.2:3.6,_=t.t/g,T=_*_*62;c.position.set(l.x,T,l.z),i.flame.visible=!0,Sh(n,T-.3,2),_r(As((_-.25)/.75)),u=l.x+9,h=3+T*.8,f=l.z+19+_*3,d=l.x,p=T+3.5,v=l.z,t.t>=g&&(on(),wh(t))}else if(t.phase==="space"||t.phase==="pilih"||t.phase==="menuju"){let g=e?5:8.6,_=t.phase==="space"?t.t/g:1,T=Math.min(1,s.aspect*1.05),b=t.phase==="space"?t.t:g+t.t;c.position.set(Math.sin(b*.9)*.5*T,e?0:Math.sin(b*1.7)*.25,0),c.rotation.z=-.22*T+Math.sin(b*.8)*.05,i.flame.visible=!0;let R=As(_),w=(_-.12)/.62,x=(_-.45)/.6;if(t.dari==="bulan"?(r.earth.position.set((-4+R*2)*T,-34+R*14,-50+R*36),r.earth.scale.setScalar(.6+R*.5),r.moon.position.set((7+R*5)*T,9+R*16,-9-R*30),r.ringed.position.set(-14*T,30,-60)):(r.earth.position.set((-5-R*3)*T,-17-R*4,-8-R*40),r.earth.scale.setScalar(1-R*.35),r.moon.position.set((9.5+w)*T,24-w*38,-9),r.ringed.position.set((-12+x*2)*T,34-x*32,-24)),r.earth.rotation.y=b*.15,r.moon.rotation.y=b*.2,r.ringed.rotation.y=b*.25,u=Math.sin(_*1.1-.5)*(e?2:6),h=4,f=23,d=0,p=4.2,v=0,t.phase==="space")t.dari==="bulan"?t.line<2&&_>.06&&(t.line=2,zt("Lihat, itu Bumi! Dari Bulan, Bumi tampak biru.","\u{1F30D} Bumi biru!",3)):(t.line===0&&_>.06&&(t.line=1,zt("Wah, luar angkasa! Itu Bumi, rumah kita.","\u{1F30D} Bumi!",3)),t.line===1&&_>.42&&(t.line=2,zt("Itu Bulan! Besar sekali.","\u{1F315} Bulan!",3)),t.line===2&&_>.72&&(t.line=3,zt("Planet bercincin! Indah, ya.","\u{1FA90} Planet cincin!",3))),t.jelajah?_>=1&&(!zi()||t.t>g+8)&&tm(t):!t.bangun&&(t.lewati||t.t>=g&&(t.dari!=="bulan"||!zi()||t.t>g+8))&&(t.phase="down",t.t=0,on(),l=y.zona.landasan,Ca());else if(t.phase==="pilih")r.moon.position.set(5*T,14,-12),zi()||(t.sunyi+=n),!t.ulang&&t.sunyi>6&&(t.ulang=!0,zt("Mau ke Bulan? Tekan gambar Bulan.","Bulan atau rumah?",3)),(t.sunyi>12||t.t>40)&&(In(null),sc(t));else{let E=As(Yt(t.t/2.6,0,1));r.moon.position.set((5-5*E)*T,14-11*E,-12+14*E),r.moon.scale.setScalar(1+E*1.4),t.gagal||t.t>20?(zt("Bulan belum bisa dikunjungi sekarang. Kita pulang dulu, ya. Nanti kita coba lagi.","\u{1F3E0} Nanti lagi, ya",3),t.line=4,t.gagalPulang=!0,sc(t)):t.siap&&!t.dirakit?(t.dirakit=!0,t.bangun=Qp("bulan")):t.dirakit&&!t.bangun&&t.t>=2.6&&(!zi()||t.t>10)&&(xM(t),l=y.zona.landasan)}}else{let g=e?3:4.6,_=Yt(t.t/g,0,1),T=42*(1-_)*(1-_);if(c.position.set(l.x,T,l.z),i.flame.visible=_<.96,_<.96&&Sh(n*.7,T-.3,T<4?5:1.5),_r(1-As(_*1.5)),u=l.x+6,h=7+T*.75,f=l.z+20,d=l.x,p=T*.9+3.5,v=l.z,t.line<4){t.line=4;let b=y.zona.mendarat||{say:"Sekarang kita pulang. Pelan-pelan, ya.",text:"\u{1F3E0} Pulang!"};zt(b.say,b.text,3)}if(_>=1)return yM()}t.phase==="up"||t.phase==="space"?(t.air+=n,t.canSkip=t.air>6&&!t.lewati):t.canSkip=!1,t.noise-=n,i.flame.visible&&t.noise<=0&&(t.noise=1,o.sound("launch")),i.flame.scale.set(1,1+Math.sin(M.t*40)*(e?.03:.12),1);let m=s.aspect<.8?1.12:1;s.position.set(u*m,h,v+(f-v)*m),s.lookAt(d,p,v)}function yM(){let n=y.zona.landasan,{rocket:t,parts:e,hooks:i}=y,s=M.rk.gagalPulang?2:3;M.mode="walk",M.rk=null,M.actLock=1.2,t.g.position.set(n.x,0,n.z),t.flame.visible=!1,_r(0),Ca(),Object.assign(I,{x:n.x,y:.22,z:n.z+n.turun,yaw:0,vx:0,vy:0,vz:0,grounded:!0}),ht.yaw=an,yi(0,0,0,!0),y.kid.g.visible=!0,M.wave=2.5,y.ui.stage.classList.remove("flying"),i.sound("win");let r=y.zona.sambutan||{say:"Selamat datang kembali! Kamu astronot hebat!",text:"\u{1F389} Hebat!"};zt(r.say,r.text,s);for(let a=0;a<40;a++)e.emit(["#ffd21f","#ff6b9d","#35b4ff","#7ed957"][a%4],I.x,3,I.z,(Math.random()-.5)*8,3+Math.random()*6,(Math.random()-.5)*8,.18,1.6,9);y.zona.pulang(),rc()}var yr=.45;function ac(){if(M.splashT>0)return"jump";if(M.mode==="rocket")return"launch";if(M.mode==="pesawat")return y.modus.aksi()||"jump";if(k.fase!=="sepi")return k.fase==="main"&&k.st&&k.st.jenis==="tahan"?"tahan":M.mode==="car"?"honk":"jump";let n=Pp();if(!n&&y.modus&&M.mode==="walk"){let o=y.modus.aksi();if(o)return o}if(M.mode==="car")return n?"misi":"exit";let t=y.zona.landasan,e=null,i=1e9;for(let o of y.zona.kendaraan)if(o.bebas){let l=Math.hypot(I.x-o.st.x,I.z-o.st.z);l<i&&(i=l,e=o)}let s=Math.hypot(I.x-t.x,I.z-t.z),r=s<4.6,a=i<3.1&&I.y<1.5;return M.left&&r&&Math.hypot(I.x-M.left.x,I.z-M.left.z)<1?"launch":(M.left=null,n&&(!a||Math.hypot(I.x-n.penanda.x,I.z-n.penanda.z)<i)?"misi":a&&(!r||i-1.65<s-2.2)?(M.dekat=e,"enter"):r?"launch":"jump")}function oc(){!y.running||y.paused||(M.idle=0,M.tapped=!0,k.idle=0,!(M.mode==="rocket"||M.actLock>0)&&(M.action=ac(),M.mode==="pesawat"||M.action==="terbang"?y.modus.act():M.action==="jump"?M.jumpBuf=.18:M.action==="misi"?Lp(k.ajak):M.action==="honk"?vr():M.action==="tahan"?is(!0):M.action==="enter"?vM(M.dekat):M.action==="exit"?MM():$p()))}function vM(n){M.mode="car",M.kend=n,M.actLock=.6,n.st.speed=0,I.vx=I.vy=I.vz=0,M.drivenFrom=0,Ae(300,.16,"triangle",.18,600),n.par.kata?zt(n.par.kata[0],n.par.kata[1],2):zt(M.drove?"Brum brum!":"Brum brum! Tunjuk arahnya, mobilnya jalan.","\u{1F697} Brum brum!",M.drove?1:2),y.ui.horn.hidden=!!n.par.senyap}function MM(){let n=M.kend.st,t=y.zona.landasan,e=!1;if(Math.hypot(n.x-t.x,n.z-t.z)<7.5){let i=1e9;for(let s=0;s<24;s++)for(let r=1.9;r<2.9;r+=.4){let a=s*Kn/24,o=n.x+Math.sin(a)*r,l=n.z+Math.cos(a)*r,c=Math.hypot(o-t.x,l-t.z);c<i&&Ma(o,l)&&(i=c,I.x=o,I.z=l,I.yaw=Math.atan2(t.x-o,t.z-l),e=!0)}}for(let i=M.kend.par.keluar;i<9&&!e;i+=.7)for(let s of[an/2,-an/2,an,an*.75,-an*.75,0,an/4,-an/4]){let r=n.x+Math.sin(n.heading+s)*i,a=n.z+Math.cos(n.heading+s)*i;if(Ma(r,a)){I.x=r,I.z=a,I.yaw=n.heading,e=!0;break}}e||(I.x=n.x,I.z=n.z),M.mode="walk",M.kend=null,M.actLock=.6,n.speed=0,I.vx=I.vz=0,I.vy=3.5,I.y=En(I.x,I.z,.5)+.02,I.grounded=!1,M.left=Math.hypot(I.x-t.x,I.z-t.z)<4.6?{x:I.x,z:I.z}:null,Ae(600,.16,"triangle",.18,300),M.left&&(M.nearPadTold="walk",M.sayT=0,M.queue=null,zt("Tekan tombol besar untuk masuk roket!","\u{1F680} Masuk!")),Ni(),y.ui.horn.hidden=!0}function vr(){!y.running||y.paused||M.mode!=="car"||M.kend.par.senyap||M.t-M.honkAt<.35||(M.honkAt=M.t,M.idle=0,Ae(392,.22,"square",.09),Ae(494,.22,"square",.09),Ae(392,.28,"square",.09,0,.27),Ae(494,.28,"square",.09,0,.27))}function nm(){let n=Ft.keys,t=(n.has("r")?1:0)-(n.has("l")?1:0),e=(n.has("d")?1:0)-(n.has("u")?1:0);if(t||e){let i=Math.hypot(t,e);t/=i,e/=i}else t=Ft.jx,e=Ft.jy;Ft.x=t,Ft.y=e}function im(n,t,e){let i=y.zona.fisika;if(M.splashT>0){M.splashT-=n,I.y+=(-.8+Math.sin(M.t*9)*.08-I.y)*Le(10,n),M.splashT<=0&&(I.x=M.safeX,I.z=M.safeZ,I.y=2.5,I.vy=0,I.grounded=!1,M.cut=!0,on());return}let s=ht.yaw-e,r=i.laju*t,a=Le(I.grounded?11:5,n);I.vx+=(Math.sin(s)*r-I.vx)*a,I.vz+=(Math.cos(s)*r-I.vz)*a,t&&(I.yaw+=Ze(s-I.yaw)*Le(13,n));let o=I.x,l=I.z;if(I.x+=I.vx*n,I.z+=I.vz*n,I.y<1.5&&!M.diantar){for(let h of y.zona.kendaraan)if(h.bebas){let f=h.st,d=I.x-f.x,p=I.z-f.z,v=Math.hypot(d,p),m=h.par.r+yr-.15;v<m&&v>.001&&(I.x=f.x+d/v*m,I.z=f.z+p/v*m)}}if(!M.diantar)for(let h of Ts(I.x,I.z))h.y0<I.y+1.6&&h.y1>I.y+.55&&ya(I.x,I.z,yr,h)&&(I.x=me.x,I.z=me.z);let c=va(o,l,I,yr,i.batas);c||I.y<.7&&(Math.abs(o)<=i.batas&&(I.x=Yt(I.x,-i.batas,i.batas)),Math.abs(l)<=i.batas&&(I.z=Yt(I.z,-i.batas,i.batas))),c||(I.x=Yt(I.x,-i.tepi,i.tepi),I.z=Yt(I.z,-i.tepi,i.tepi)),M.coyote=I.grounded?.12:M.coyote-n,M.jumpBuf-=n,M.jumpBuf>0&&M.coyote>0&&(I.vy=i.lompat,I.grounded=!1,M.coyote=0,M.jumpBuf=0,M.squash=-.16,Ae(330,.2,"sine",.16,760));let u=En(I.x,I.z,I.y);if(!I.grounded||u<I.y-.5?(I.grounded=!1,I.vy-=i.gravitasi*n,I.y+=I.vy*n):I.y+=(u-I.y)*Le(22,n),!I.grounded&&I.vy<=0&&I.y<=u){I.y=u,I.grounded=!0,M.squash=Math.min(.22,-I.vy*.018),I.vy=0;for(let h=0;h<6;h++)y.parts.emit("#f1e6cc",I.x,I.y+.15,I.z,Math.cos(h)*2,.6,Math.sin(h)*2,.16,.4)}I.grounded&&(c&&es(I.x,I.z,yr)?I.y<.3&&(M.safeX=I.x,M.safeZ=I.z):i.pagar&&(Math.abs(I.x)>i.pagar+.1||Math.abs(I.z)>i.pagar+.1)?bM():Math.abs(I.x)<i.amanBatas&&Math.abs(I.z)<i.amanBatas&&I.y<.3&&(M.safeX=I.x,M.safeZ=I.z))}function bM(){for(let n=0;n<36;n++)y.parts.emit(n%3?"#8fdcff":"#fff",I.x,.2,I.z,(Math.random()-.5)*7,3+Math.random()*6,(Math.random()-.5)*7,.28,1,14);Ae(700,.45,"triangle",.14,90),y.hooks.sound("boom"),zt(y.zona.tercebur.say,y.zona.tercebur.text,3),M.splashT=1,I.vx=I.vz=I.vy=0,I.grounded=!1}function SM(n,t,e,i){let s=y.zona.jalan;if(!s||Math.abs(i)>.5)return e;let r=s.pusat,a=s.sudut,o=n.x+Math.sin(n.heading)*2.2,l=n.z+Math.cos(n.heading)*2.2,c=r-a,u=o-Yt(o,-c,c),h=l-Yt(l,-c,c),f=Math.hypot(u,h),d,p,v;if(f>.001?(d=u/f,p=h/f,v=f-a):Math.abs(o)>Math.abs(l)?(d=Math.sign(o),p=0,v=Math.abs(o)-r):(d=0,p=Math.sign(l),v=Math.abs(l)-r),Math.abs(v)>3.2)return e;let m=-p,g=d;m*Math.sin(n.heading)+g*Math.cos(n.heading)<0&&(m=-m,g=-g);let _=Yt((v-t*(g*d-m*p))*.22,-.6,.6),T=Math.atan2(m-d*_,g-p*_);return Math.abs(Ze(T-n.heading))>1?e:T+Ze(e-T)*.2}function sm(n,t,e,i){let s=n.st,r=n.par,a=y.zona.fisika.batas,o=0,l=0;if(e){let R=SM(s,r.jalur,ht.yaw-i,i),w=Ze(R-s.heading);l=Yt(w*r.belok[0],-r.belok[1],r.belok[1]),s.heading=Ze(s.heading+l*t),o=r.laju*e*Math.max(.3,Math.cos(w))}let c=s.speed;s.speed+=(o-s.speed)*Le(o>s.speed?r.gas:r.rem,t);let u=Math.sin(s.heading),h=Math.cos(s.heading),f=s.x,d=s.z;s.x+=u*s.speed*t,s.z+=h*s.speed*t;let p=0,v=r.poros,m=r.r;if(!M.diantar)for(let R=0;R<2;R++)for(let w=0;w<v.length;w++){let x=v[w],E=x?u*x:0,D=x?h*x:0;for(let C of Ts(s.x+E,s.z+D))C.y0<1.5&&ya(x?s.x+E:s.x,x?s.z+D:s.z,m,C)&&(s.x=x?me.x-E:me.x,s.z=x?me.z-D:me.z,p=Math.max(p,-(u*me.nx+h*me.nz)*s.speed))}if(!n.bebas&&!M.diantar){for(let R of y.zona.kendaraan)if(R.bebas)for(let w=0;w<v.length;w++){let x=s.x+u*v[w]-R.st.x,E=s.z+h*v[w]-R.st.z,D=Math.hypot(x,E),C=m+R.par.r;D<C&&D>.001&&(s.x+=x/D*(C-D),s.z+=E/D*(C-D),p=Math.max(p,-(u*x+h*E)/D*s.speed))}}let g=a-m+.5-(v.length>1?Math.abs(v[0]):0),_=e&&!M.diantar&&mp(s,u,h,s.speed,t),T=s.x,b=s.z;if(va(f,d,s,m,g)?(s.x!==T&&(p=Math.max(p,Math.abs(u*s.speed))),s.z!==b&&(p=Math.max(p,Math.abs(h*s.speed)))):(Math.abs(s.x)>g&&(p=Math.max(p,u*Math.sign(s.x)*s.speed),s.x=Yt(s.x,-g,g)),Math.abs(s.z)>g&&(p=Math.max(p,h*Math.sign(s.z)*s.speed),s.z=Yt(s.z,-g,g))),_&&(p=0),p>4.5){if(s.speed=-s.speed*.28,M.t-M.bumpAt>.5){M.bumpAt=M.t,Ae(150,.2,"sine",.25,70);for(let R=0;R<6;R++)y.parts.emit("#fff",s.x+u*1.4,.9,s.z+h*1.4,Math.cos(R)*3,2,Math.sin(R)*3,.16,.4,6)}}else p>0&&(s.speed*=Math.exp(-p*.25*t));if(M.drivenFrom+=Math.hypot(s.x-f,s.z-d),!M.drove&&M.drivenFrom>8&&n.id==="mobil"&&!M.dalamMisi&&(M.drove=!0,y.zona.sudahNyetir()),s.spin+=s.speed*t/r.roda,s.steer+=(Yt(l*.2,-.5,.5)-s.steer)*Le(10,t),s.roll+=((y.reduced?0:-l*s.speed*r.miring)-s.roll)*Le(6,t),s.pitch+=((y.reduced?0:Yt((s.speed-c)/Math.max(t,.001)*-r.angguk,-.07,.07))-s.pitch)*Le(5,t),I.x=s.x,I.z=s.z,I.y=0,I.yaw=s.heading,I.vx=u*s.speed,I.vz=h*s.speed,I.grounded=!0,Math.abs(s.speed)>4&&!r.senyap)for(M.emit+=t*Math.abs(s.speed)*1.6;M.emit>=1;){M.emit--;let R=Math.random()<.5?-.9:.9;y.parts.emit("#efe2c4",s.x-u*1.5+h*R,.2,s.z-h*1.5-u*R,-u+(Math.random()-.5),.8,-h+(Math.random()-.5),.2,.55)}r.senyap||Yl(.028+Math.abs(s.speed)*.0022,Math.abs(s.speed))}var lc={jalan:1.5,mobil:2.2,depan:.4,tanah:.45},Th={uAnak:{value:new j},uLubang:{value:0}},rm=new Map;function wM(n){let t=rm.get(n);return t||(rm.set(n,t=n.clone()),t.userData={inti:!0},t.onBeforeCompile=e=>{Object.assign(e.uniforms,Th),e.vertexShader=`varying float vTinggi;
varying vec3 vLihat;
`+e.vertexShader.replace("#include <project_vertex>",`#include <project_vertex>
      vec4 dunia = vec4(transformed, 1.0);
      #ifdef USE_INSTANCING
      dunia = instanceMatrix * dunia;
      #endif
      vTinggi = (modelMatrix * dunia).y; vLihat = mvPosition.xyz;`),e.fragmentShader=`uniform vec3 uAnak;
uniform float uLubang;
varying float vTinggi;
varying vec3 vLihat;
`+e.fragmentShader.replace("void main() {",`void main() {
      if (uLubang > 0.0 && vTinggi > ${lc.tanah} && -vLihat.z < -uAnak.z - ${lc.depan}) {
        vec2 q = vLihat.xy * (uAnak.z / vLihat.z) - uAnak.xy;
        if (length(q * vec2(1.0, .8)) < uLubang && mod(floor(gl_FragCoord.x) + 2.0 * floor(gl_FragCoord.y), 4.0) > .5) discard;
      }`)},t.customProgramCacheKey=()=>"tembus",t)}function AM(n,t,e){Th.uAnak.value.set(I.x,I.y+1,I.z).applyMatrix4(e.matrixWorldInverse),Th.uLubang.value=M.mode==="walk"?lc.jalan:M.mode==="car"?lc.mobil:0}function cc(n){n.traverse(t=>{let e=t.material;t.isMesh&&e&&!e.transparent&&!e.map&&e.customProgramCacheKey()!=="tembus"&&(t.material=wM(e),t.onBeforeRender=AM)})}var fc=-86,dc=-80,ln=153,uc=115,am=29,TM={jalan:{benda:.65,tepi:.5,kota:32},mobil:{benda:1.55,tepi:1.35,kota:31.6}},hc=(n,t)=>Math.round(t-dc)*ln+Math.round(n-fc),Ls=n=>fc+n%ln,ks=n=>dc+(n/ln|0);function om(){let n={},t=new Map,e={x:0,z:0,sampai:!1};function i(o){if(n[o])return n[o];let l=TM[o],c=new Uint8Array(ln*uc);for(let u=0;u<c.length;u++){let h=Ls(u),f=ks(u);c[u]=Math.abs(h)<=l.kota&&Math.abs(f)<=l.kota||es(h,f,l.tepi)?1:0}for(let u of y.zona.padat.concat(y.zona.halang||[]))if(!(u.mati||u.y0>=1.5||u.y1<=.55))for(let h=Math.max(dc,Math.ceil(u.z0-l.benda));h<=Math.min(dc+uc-1,u.z1+l.benda);h++)for(let f=Math.max(fc,Math.ceil(u.x0-l.benda));f<=Math.min(fc+ln-1,u.x1+l.benda);f++)c[hc(f,h)]=0;return n[o]=c}let s=[-1,1,-ln,ln,-ln-1,-ln+1,ln-1,ln+1];function r(o,l,c){let u=t.get(o);if(u)return u;let h=i(l),f=new Int32Array(ln*uc);u=new Uint16Array(ln*uc).fill(65535);let d=0;for(let p=0;p<h.length;p++)h[p]&&c(Ls(p),ks(p))&&(u[p]=0,f[d++]=p);for(let p=0;p<d;p++){let v=f[p];for(let m=0;m<8;m++){let g=v+s[m];g<0||g>=h.length||!h[g]||u[g]!==65535||m>3&&(!h[v+(m&1?1:-1)]||!h[v+(m>5?ln:-ln)])||(u[g]=u[v]+1,f[d++]=g)}}return t.set(o,u),u}let a=(o,l,c,u,h)=>{let f=Math.ceil(Math.hypot(u-l,h-c)*2);for(let d=1;d<=f;d++)if(!o[hc(l+(u-l)*d/f,c+(h-c)*d/f)])return!1;return!0};return{kosongkan(){t.clear(),delete n.jalan,delete n.mobil},titik(o,l,c,u,h){let f=i(c),d=c==="mobil"?1.8:1.3,p=u?r(c+u.x+","+u.z,c,(_,T)=>Math.hypot(_-u.x,T-u.z)<d):r(c,c,(_,T)=>Math.abs(_)<=am&&Math.abs(T)<=am),v=-1,m=1e9;for(let _=-3;_<=3;_++)for(let T=-3;T<=3;T++){let b=hc(o+T,l+_);if(p[b]===void 0||p[b]===65535)continue;let R=Math.hypot(Ls(b)-o,ks(b)-l)*3+p[b];R<m&&(m=R,v=b)}if(v<0)return null;let g=v;for(let _=0;_<14&&p[g]>0;_++){let T=g;for(let b=0;b<8;b++){let R=g+s[b];p[R]<p[T]&&(T=R)}if(T===g||_>1&&!a(f,o,l,Ls(T),ks(T)))break;g=T}if(h&&!a(f,o,l,Ls(g),ks(g))){let _=1e9;for(let T=-3;T<=3;T++)for(let b=-3;b<=3;b++){let R=hc(o+b,l+T),w=Math.hypot(Ls(R)-o,ks(R)-l);p[R]!==void 0&&p[R]!==65535&&w>.6&&w<_&&(_=w,g=R)}}return e.x=Ls(g),e.z=ks(g),e.sampai=p[g]===0,e}}}var lm=20,EM=28,RM=6,cm="jelajah",pc=()=>y.zona&&y.zona.petak&&y.zona.petak.dekat?[y.zona.petak.dekat]:[];function CM(n){let t=n.darat[0];return Math.hypot(Math.max(t.x0-I.x,0,I.x-t.x1),Math.max(t.z0-I.z,0,I.z-t.z1))}function um(n){let t=y.renderer;if(!t||y.lost)return;let e=n.visible,i=n.frustumCulled;n.visible=!0,n.frustumCulled=!1,t.setScissorTest(!0),t.setScissor(0,0,0,0),t.render(y.scene,y.camera),t.setScissorTest(!1),n.visible=e,n.frustumCulled=i}function hm(n,{grup:t,alat:e,gerbang:i}){let s=null,r=0,a=[],o="",l=0,c=null,u=null,h=null,f=!1,d=!1,p={fase:"tunggu",dekat:"",bantu:0},v=om(),m={x:0,z:0,t:0,macet:0,lx:0,lz:0,bantu:0,pandu:0},g=()=>Math.max(Math.abs(I.x),Math.abs(I.z))>32.6;p.titik=L=>{let z=M.mode==="car"?"mobil":"jalan",O=L&&v.titik(I.x,I.z,z,L,m.pandu>0);return O?(O.sampai&&(O.x=L.x,O.z=L.z),O):v.titik(I.x,I.z,z,null,m.pandu>0)};function _(L,z){let O=M.mode==="car",W=O?Ce:I,X=y.zona.fisika,q=O?M.kend.par.r:yr,H=O?M.kend.par.poros:[0],$=Math.sin(Ce.heading),at=Math.cos(Ce.heading),dt=W.x,wt=W.z;W.x+=L,W.z+=z;for(let tt of H)for(let B of Ts(W.x+$*tt,W.z+at*tt))(O?B.y0<1.5:B.y0<I.y+1.6&&B.y1>I.y+.55)&&ya(W.x+$*tt,W.z+at*tt,q,B)&&(W.x=me.x-$*tt,W.z=me.z-at*tt);va(dt,wt,W,q,O?X.batas-q+.5-(H.length>1?Math.abs(H[0]):0):X.batas),O&&(I.x=Ce.x,I.z=Ce.z)}function T(L){let z=Math.hypot(I.x-m.lx,I.z-m.lz),O=Math.min(1,Math.hypot(Ft.x,Ft.y)),W=()=>{m.x=I.x,m.z=I.z,m.t=m.macet=0};if(m.lx=I.x,m.lz=I.z,m.pandu-=L,!g()||M.dalamMisi||M.splashT>0||M.mode!=="walk"&&M.mode!=="car"||!O){W(),m.bantu=0;return}let X=M.mode==="car"?M.kend.par.laju:y.zona.fisika.laju;if(m.t+=L,z<.4*X*O*L&&(m.macet+=L),Math.hypot(I.x-m.x,I.z-m.z)>2.5?W():m.t>3&&(m.macet>.4*m.t&&(m.bantu=1.2,m.pandu=4,p.bantu++),W()),m.bantu<=0)return;m.bantu-=L;let q=p.titik(p.bintangDekat());if(!q)return;let H=q.x-I.x,$=q.z-I.z,at=Math.hypot(H,$);if(at<.3)return;let dt=Math.min(at,3.5*L)/at;_(H*dt,$*dt),m.lx=I.x,m.lz=I.z}function b(L){let z=[],O=ih(),W=new It,X=new It,q=($,at,dt,wt,tt,B=0,Q=!1)=>{z.push({x0:$-dt/2,x1:$+dt/2,z0:at-wt/2,z1:at+wt/2,y0:B,y1:tt,cam:Q})};return{k:{pokok:W,rinci:X,padat:q,alat:e,bayang:($,at,dt,wt)=>O.add($,at,dt,wt),pohon($,at,dt=0,wt=1){W.cyl("#9a6236",$,.9*wt,at,.22*wt,.3*wt,1.8*wt,5),dt===1?(W.cone("#2e9e57",$,2.5*wt,at,1.3*wt,2*wt,6),W.cone("#57cf74",$,3.6*wt,at,.9*wt,1.5*wt,6)):(W.ball(dt===2?"#ff8fb6":"#46b64f",$,2.5*wt,at,1.2*wt,0),W.ball(dt===2?"#ffa9c8":"#62c95a",$+.4*wt,3.2*wt,at,.8*wt,0)),q($,at,.7,.7,4.2*wt,0,!0),q($,at,2.2*wt,2.2*wt,3.8*wt),O.add($+.4,at+.4,3.6*wt,3.6*wt)},kolam($,at,dt=y.lambert){let wt=Es($,dt,at);return L.add(wt.mesh),wt},tambah($){return L.add($),$}},solids:z,sh:O,pokok:W,rinci:X}}function*R(L){let z=y.zona,O=[];for(let q of L.petak){let H=new oe,$=b(H);H.visible=!1,H.name="rinci-"+q.id;let at={d:q,pokok:null,rinci:H,saw:(q.sapaan||[]).map(()=>!1)};a.push(at),yield*q.siapkan($.k),yield,$.pokok.p.length&&(at.pokok=new Ut($.pokok.geometry(),y.lambert),at.pokok.visible=!1,at.pokok.name="pokok-"+q.id,t.add(at.pokok)),yield,$.rinci.p.length&&H.add(new Ut($.rinci.geometry(),y.lambert)),H.add($.sh.mesh(y.lembut)),t.add(H),cc(H),at.pokok&&cc(at.pokok),at.pokok&&ti.pohon(at.pokok),ti.pohon(H),O.push(...$.solids),yield}u=[];for(let q of a)for(let H of q.d.bintang||[])u.push({x:H.x,z:H.z,id:q.d.id,got:!1,pop:0});if(u.length){h=Es(hr(.85,.42,.3),new je({vertexColors:!0,emissive:"#806000"}),u.length);for(let q=0;q<u.length;q++)h.ambil();h.mesh.visible=!1,t.add(h.mesh),ti.pohon(h.mesh)}for(let q of a){q.pokok&&(um(q.pokok),yield);let H=q.rinci.children;q.rinci.visible=!0;for(let $=0;$<H.length;$++)um(H[$]),yield;q.rinci.visible=!1}pa();for(let q of O)z.padat.push(q),q.cam&&q.y1>1.6&&z.occ.push(q);z.sel=jl(z.padat);let W=[],X=[];for(let q of a)W.push(...q.d.darat),(z.halang||(z.halang=[])).push(...q.d.halang||[]),X.push(...q.d.darat.slice(1)),q.pokok&&(q.pokok.visible=!0),i[q.d.gerbang]&&(i[q.d.gerbang].visible=!1);if(z.darat=W,z.corong=X,yield,L.pesawat)try{let q=new Set;z.grup.traverse(H=>q.add(H)),c=L.pesawat,c.pasang(e),z.grup.traverse(H=>{q.has(H)||cc(H)}),ti.pohon(z.grup)}catch(q){c=null,y.modus=null,setTimeout(()=>{throw q})}}function w(L){for(let z of a)z.pokok&&t.remove(z.pokok),t.remove(z.rinci);a=[],s=null,p.fase="gagal",L&&setTimeout(()=>{throw L})}function x(){try{if(s.next().done)return s=null,p.fase="siap",!0}catch(L){return w(L),!0}return!1}function E(){let L=ic[cm];return!L||L.untuk!==n?(w(),!1):(p.fase="cicil",s=R(L),!0)}function D(){let L=null,z=1e9,O=null,W=1e9;for(let q of a){let H=CM(q.d);H<z&&(z=H,L=q),q.d.id===o&&(O=q,W=H)}O&&(W>EM||L!==O&&z<lm&&z<=W-RM)&&(O=null),!O&&z<lm&&(O=L);let X=O?O.d.id:"";if(X!==o){o=p.dekat=X;for(let q of a)q.rinci.visible=q===O}return O}function C(L){if(h&&(h.mesh.visible=!!o&&M.mode!=="rocket",!!h.mesh.visible))for(let z=0;z<u.length;z++){let O=u[z],W=M.mode==="car"?2.5:1.6;if(!O.got&&M.mode!=="pesawat"&&!M.dalamMisi&&(I.x-O.x)**2+(I.z-O.z)**2<W*W&&I.y<2.2){O.got=!0,O.pop=.6,y.hooks.sound("correct");for(let H=0;H<16;H++)y.parts.emit(H%2?"#ffd21f":"#ff8fb6",O.x,1.4,O.z,Math.cos(H*.8)*3.5,1+Math.random()*4,Math.sin(H*.8)*3.5,.24,.8,7);let q=u.filter(H=>H.id===O.id&&!H.got).length;zt(q?"Dapat bintang!":"Hore! Semua bintang di sini sudah dapat!","\u2B50",1)}O.pop>0&&(O.pop-=L);let X=O.id!==o?0:O.got?Math.max(0,O.pop)*2:1;h.taruh(z,O.x,1.4+Math.sin(M.t*2.4+z)*.2+(O.got?(.6-O.pop)*3:0),O.z,M.t*2+z,X)}}function F(L){let z=D();if(z&&M.mode!=="rocket"){z.d.langkah&&z.d.langkah(L,e);let O=z.d.sapaan||[];for(let W=0;W<O.length;W++){let X=O[W],q=Math.hypot(I.x-X.x,I.z-X.z);q<X.r&&!z.saw[W]&&M.sayT<=0&&M.mode!=="pesawat"&&!M.dalamMisi?(z.saw[W]=!0,Zl(X.say,X.text),X.saat&&X.saat(e)):q>X.r+3&&(z.saw[W]=!1)}}C(L),T(L),c&&c.langkah&&c.langkah(L)}function U(){Math.hypot(Math.abs(I.x)-19.6,I.z+32)<3.5||Math.hypot(I.x+32,I.z+10.4)<3.5?!d&&M.sayT<=0&&!M.dalamMisi&&(d=!0,zt("Jalan ini belum dibuka.","\u{1F6A7}",1)):d=!1}return p.bintangDekat=()=>{let L=null,z=1e9;for(let O of u||[]){let W=(O.x-I.x)**2+(O.z-I.z)**2;!O.got&&O.id===o&&W<z&&(z=W,L=O)}return L},p.habiskan=()=>{for(let L of u||[])L.got=!0},p.langkah=L=>{if(!f){if(p.fase==="siap"){F(L),l&&M.sayT<=0&&!M.dalamMisi&&M.mode!=="rocket"&&(l=0,zt("Jalan baru terbuka! Ada bandara, pantai, dan peternakan.","\u{1F389} Jalan baru!",1));return}U(),p.fase==="tunggu"?(r+=L,r>2&&(p.fase="muat",ss(cm).then(()=>{!f&&p.fase==="muat"&&E()},()=>{!f&&p.fase==="muat"&&(p.fase="gagal")}))):p.fase==="cicil"&&M.mode!=="rocket"&&x()&&p.fase==="siap"&&(l=1)}},p.sekarang=()=>{if(p.fase==="siap")return!0;if(p.fase!=="cicil"&&!E())return!1;for(;!x(););return p.fase==="siap"},p.sesi=()=>{v.kosongkan(),p.fase==="gagal"&&(p.fase="tunggu",r=0);for(let L of u||[])L.got=!1;for(let L of a)L.saw.fill(!1)},p.lepas=()=>{f=!0,s=null;for(let L of a)L.d.lepas&&L.d.lepas();c&&c.lepas(),y.modus=null,a=[],o=p.dekat=""},p}var Ia=(n,t,e)=>new Ut(n.geometry(e),t);function fm(n){let t=new oe,e=new oe,i=new It;i.box("#f4f7ff",0,.83,0,.74,.66,.5,.2),i.box("#ff8c1f",0,.58,0,.77,.14,.53,.05),i.box("#35b4ff",0,.9,.25,.34,.24,.08,.03),i.box("#ff5a4f",-.08,.91,.3,.08,.08,.04,0),i.box("#ffd21f",.08,.91,.3,.08,.08,.04,0),i.box("#8c7ae6",0,.9,-.35,.58,.62,.28,.12),i.box("#ffd21f",0,1.02,-.51,.3,.14,.05,.02);for(let h of[-1,1])i.cyl("#c9d3e6",h*.17,.56,-.36,.09,.11,.16,8);i.box("#ff8c1f",0,1.56,-.01,.92,.84,.84,.34),i.box("#fff",0,1.53,.385,.7,.58,.09,.2),i.box("#ffd9b3",0,1.51,.43,.58,.47,.07,.14),i.box("#7a4a2a",0,1.71,.45,.54,.1,.07,.03);for(let h of[-1,1])i.ball("#2b2238",h*.13,1.55,.47,.058,1,1.25),i.ball("#fff",h*.13+.02,1.58,.52,.019,0),i.ball("#ff9b9b",h*.21,1.43,.462,.045,0,.6),i.cyl("#ffd21f",h*.49,1.55,0,.15,.15,.1,10,0,0,Math.PI/2);i.torus("#b4533c",0,1.45,.47,.075,.018,Math.PI,0,Math.PI,6),i.cyl("#c9d3e6",.2,2.04,-.05,.025,.025,.18,5),i.ball("#ff5a4f",.2,2.16,-.05,.08,0),e.add(Ia(i,n));let s=h=>{let f=new It;return h(f),Ia(f,n)},r=()=>s(h=>{h.box("#f4f7ff",0,-.22,0,.22,.5,.24,.1),h.box("#ff8c1f",0,-.5,0,.25,.2,.27,.09)}),a=()=>s(h=>{h.box("#f4f7ff",0,-.19,0,.29,.4,.3,.09),h.box("#4a63c8",0,-.42,.05,.32,.2,.44,.09)}),o=r(),l=r(),c=a(),u=a();return o.position.set(-.48,1.08,0),l.position.set(.48,1.08,0),c.position.set(-.2,.52,0),u.position.set(.2,.52,0),e.add(o,l),t.add(e,c,u),{g:t,body:e,aL:o,aR:l,lL:c,lR:u}}function dm(n){let t=new oe,e=new oe,i=new It;i.box("#e8303f",0,.72,0,1.9,.62,3.2,.28),i.box("#ff4b55",0,1.06,1.02,1.7,.26,1.05,.12),i.box("#ff4b55",0,1.08,-1.2,1.7,.3,.72,.12);for(let l of[-1,1])i.box("#e8303f",l*.84,1.12,-.2,.22,.36,1.45,.09),i.box("#fff",l*.965,.76,0,.03,.13,2.6,0),i.box("#fff6b0",l*.58,.84,1.58,.42,.3,.12,.06),i.box("#ffb400",l*.62,.86,-1.59,.36,.24,.1,.04);i.box("#4a2a35",0,1.05,-.2,1.45,.04,1.4,0),i.box("#ffd21f",0,1.3,-.82,1.2,.55,.24,.1),i.rbox("#bfe9ff",0,1.48,.5,1.5,.5,.08,.03,-.28,0,0),i.box("#fff",0,1.74,.43,1.62,.1,.12,.03),i.box("#fff",0,1.205,1.02,.28,.02,.95,0),i.box("#c9d3e6",0,.52,1.66,1.7,.22,.18,.07),i.box("#c9d3e6",0,.52,-1.66,1.7,.22,.18,.07),i.torus("#39415a",-.3,1.33,.12,.22,.05,-.5,0),e.add(Ia(i,n)),t.add(e);let s=new It;s.cyl("#2b3346",0,0,0,.46,.46,.36,14,0,0,Math.PI/2),s.cyl("#eef2fa",0,0,0,.23,.23,.4,10,0,0,Math.PI/2),s.box("#8b96ad",0,0,0,.43,.36,.09,0),s.box("#8b96ad",0,0,0,.43,.09,.36,0);let r=new qe(s.geometry(),n,4);r.instanceMatrix.setUsage(Tn),r.frustumCulled=!1,t.add(r);let a=new he;a.rotation.order="YXZ";let o=(l,c)=>{for(let u=0;u<4;u++)a.position.set(u%2?.99:-.99,.46,u<2?1.05:-1.05),a.rotation.set(l,u<2?c:0,0),a.updateMatrix(),r.setMatrixAt(u,a.matrix);r.instanceMatrix.needsUpdate=!0};return o(0,0),{g:t,body:e,setWheels:o}}function pm(n){let t=new oe,e=new It;e.cyl("#f4f7ff",0,3.6,0,1.35,1.55,4.6,16),e.cyl("#f4f7ff",0,6.55,0,.95,1.35,1.3,16),e.cone("#ff4b55",0,8.1,0,.96,1.9,16),e.ball("#ffd21f",0,9.1,0,.18,1),e.cyl("#ff4b55",0,1.55,0,1.57,1.57,.5,16),e.cyl("#35b4ff",0,5.85,0,1.36,1.38,.3,16),e.cyl("#6c7791",0,1.05,0,1,1.25,.6,12),e.torus("#ff4b55",0,4.5,1.43,.62,.15,0,0,Math.PI*2,16),e.cyl("#8fd8ff",0,4.5,1.36,.6,.6,.18,16,Math.PI/2),e.ball("#fff",-.2,4.7,1.47,.12,0),e.box("#35b4ff",0,2.45,1.47,.95,1.25,.18,.2),e.ball("#ffd21f",.25,2.45,1.6,.08,0);for(let o=0;o<4;o++){let l=o*Math.PI/2+Math.PI/4,c=Math.sin(l),u=Math.cos(l);e.box("#ff4b55",c*1.8,1.55,u*1.8,.26,2.2,1.1,.1,l),e.box("#ff4b55",c*2.2,.75,u*2.2,.34,1.4,.7,.12,l)}t.add(Ia(e,n));let i=new It;i.cone("#ff8c1f",0,-1.15,0,1.05,3.2,10),i.cone("#ffe34d",0,-.6,.02,.72,2.1,10);let s=Ia(i,new _e({vertexColors:!0,fog:!1}),!0);s.geometry.scale(1,-1,1),s.geometry.translate(0,-1.2,0);let r=s.geometry.attributes.position,a=s.geometry.attributes.color;for(let o=0;o<r.count;o+=3)for(let l of[r,a])for(let c=0;c<3;c++){let u=l.array[(o+1)*3+c];l.array[(o+1)*3+c]=l.array[(o+2)*3+c],l.array[(o+2)*3+c]=u}return s.position.y=.9,s.visible=!1,t.add(s),{g:t,flame:s}}function mm(n,t){let e=new Xn(1,1);e.rotateX(-Math.PI/2);let i=new qe(e,new _e({map:n,transparent:!0,depthWrite:!1,opacity:.38}),t),s=new he;return i.instanceMatrix.setUsage(Tn),i.frustumCulled=!1,i.renderOrder=2,{mesh:i,set(r,a,o,l,c,u=c,h=0){s.position.set(a,o,l),s.rotation.y=h,s.scale.set(c,1,u),s.updateMatrix(),i.setMatrixAt(r,s.matrix),i.instanceMatrix.needsUpdate=!0}}}function gm(n){let t=new qe(hr(),new _e({vertexColors:!0}),n);return t.instanceMatrix.setUsage(Tn),t.frustumCulled=!1,t}function xm(n=170){let t=n,e=new qe(new Wn(1,0),new je({emissive:"#777"}),n),i=new he,s=new Lt("#fff");e.instanceMatrix.setUsage(Tn),e.frustumCulled=!1;let r=[];i.scale.setScalar(0),i.updateMatrix();for(let c=0;c<n;c++)r.push({life:0,max:1,x:0,y:0,z:0,vx:0,vy:0,vz:0,s:1,grav:0}),e.setMatrixAt(c,i.matrix),e.setColorAt(c,s);let a=0,o=new Map,l=c=>{let u=o.get(c);return u||(u=new Lt(c),o.set(c,u)),u};return{mesh:e,emit(c,u,h,f,d,p,v,m,g,_=0){let T=a;a=(a+1)%t;let b=r[T];b.x=u,b.y=h,b.z=f,b.vx=d,b.vy=p,b.vz=v,b.s=m,b.life=b.max=g,b.grav=_,e.setColorAt(T,l(c)),e.instanceColor.needsUpdate=!0},step(c){for(let u=0;u<n;u++){let h=r[u];if(h.life<=0)continue;h.life-=c,h.vy-=h.grav*c,h.x+=h.vx*c,h.y+=h.vy*c,h.z+=h.vz*c;let f=Math.max(0,h.life/h.max);i.position.set(h.x,h.y,h.z),i.scale.setScalar(h.s*Math.min(1,f*2)),i.updateMatrix(),e.setMatrixAt(u,i.matrix),e.instanceMatrix.needsUpdate=!0}},batas(c){t=Math.min(n,c),a%=t,e.count=t},clear(){i.scale.setScalar(0),i.updateMatrix();for(let c=0;c<n;c++)r[c].life=0,e.setMatrixAt(c,i.matrix);e.instanceMatrix.needsUpdate=!0}}}function _m(){let n=new Ut(new qn(.55,.11,6,20),new _e({color:"#ff8c1f",fog:!1,depthTest:!1,transparent:!0,opacity:.85}));return n.renderOrder=6,n.visible=!1,n}function ym(){let n=new It,t=(a,o)=>{n.quad(o,[0,0,a+.55],[0,0,a+.1],[-.7,0,a-.45],[-.7,0,a]),n.quad(o,[0,0,a+.1],[0,0,a+.55],[.7,0,a],[.7,0,a-.45])};t(-.3,"#ffffff"),t(.45,"#ffd21f");let e=new It;e.box("#ffd21f",0,.65,0,.55,.9,.35,.08),e.cone("#ffd21f",0,-.15,0,.7,.8,4,Math.PI/4);let i=new Ut(e.geometry(!0),new _e({vertexColors:!0,fog:!1})),s=i.geometry.attributes.position;for(let a=0;a<s.count;a++)s.getY(a)<.26&&s.setY(a,-.3-s.getY(a));i.material.side=2;let r=new Ut(n.geometry(),new _e({vertexColors:!0,side:2,transparent:!0,opacity:.92,depthWrite:!1}));return r.renderOrder=3,{ground:r,down:i}}var Pa={mobil:{laju:11,belok:[5,3],gas:2,rem:3,r:1.3,poros:[0],roda:.46,miring:.0045,angguk:.006,kamJarak:11.5,kamTunduk:.44,jalur:0,duduk:[-.25,.5,0],keluar:2.3,bayang:[2.8,4.2]},bus:{laju:9,belok:[4,2.2],gas:1.6,rem:3,r:1.4,poros:[-2,0,2],roda:.62,miring:.002,angguk:.003,kamJarak:14,kamTunduk:.5,jalur:1.45,duduk:[2.1,.98,.5],keluar:2.6,bayang:[3.6,8]},pemadam:{laju:10,belok:[4,2.4],gas:1.8,rem:3,r:1.4,poros:[-2,0,2],roda:.62,miring:.0025,angguk:.004,kamJarak:14,kamTunduk:.5,jalur:1.45,duduk:[2.3,1.7,0],keluar:2.6,bayang:[3.6,8]},ekskavator:{laju:6,belok:[4,2],gas:2,rem:4,r:1.5,poros:[-.6,.6],roda:.5,miring:0,angguk:.002,kamJarak:13,kamTunduk:.5,jalur:1.45,duduk:[-.9,1.5,.45],keluar:2.8,bayang:[4,5.4]},rover:{laju:8,belok:[4.5,2.8],gas:1.4,rem:2.2,r:1.3,poros:[0],roda:.46,miring:.004,angguk:.008,kamJarak:11,kamTunduk:.34,jalur:0,duduk:[-.25,.5,0],keluar:2.3,bayang:[2.8,3.8],senyap:!0,kata:["Ayo jalan pakai mobil Bulan! Tunjuk arahnya.","\u{1F6DE} Mobil Bulan!"]}},mc=()=>({x:0,z:0,heading:0,speed:0,spin:0,roll:0,pitch:0,steer:0});function vm(n,t,e,i){let s=new It;s.cyl("#2b3346",0,0,0,t,t,.46,14,0,0,Math.PI/2),s.cyl("#eef2fa",0,0,0,t*.46,t*.46,.5,10,0,0,Math.PI/2),s.box("#8b96ad",0,0,0,.53,t*.7,.1,0),s.box("#8b96ad",0,0,0,.53,.1,t*.7,0);let r=new qe(s.geometry(),n,4),a=new he;r.instanceMatrix.setUsage(Tn),a.rotation.order="YXZ";let o=null,l=null,c=(u,h)=>{if(!(u===o&&h===l)){o=u,l=h;for(let f=0;f<4;f++)a.position.set(f%2?e:-e,t,f<2?i:-i),a.rotation.set(u,f<2?h:0,0),a.updateMatrix(),r.setMatrixAt(f,a.matrix);r.instanceMatrix.needsUpdate=!0}};return c(0,0),r.computeBoundingSphere(),{m:r,setWheels:c}}function Eh(n,t,e){let i=new oe,s=new oe;return s.add(new Ut(t.geometry(),n)),i.add(s),e&&i.add(e.m),{g:i,body:s,setWheels:e?e.setWheels:()=>{}}}var Rh=[[-.6,.65],[.6,.65],[-.6,-.65],[.6,-.65],[0,-1.95]],Ch=1.42;function Mm(n){let t=new It,e="#ffc928",i="#e8364f",s="#fff";t.box(e,0,.98,0,2.7,.88,6.8,.34,0,.18),t.box(i,0,.98,0,2.76,.2,6.84,0),t.box("#8a6a55",0,Ch,-.1,2.3,.06,6.1,0);for(let r of[-1,1]){t.box(e,r*1.24,1.66,-.3,.22,.5,6.1,.08),t.box(s,r*1.24,2.28,-.3,.12,.12,6,.04);for(let a=-3.2;a<=2.5;a+=1.42)t.box(s,r*1.24,2.07,a,.12,.4,.12,0);t.ball("#fff6c0",r*.85,1.05,3.4,.26,1),t.box("#ffb400",r*.9,1.05,-3.41,.42,.3,.1,.04)}t.box(e,0,1.75,-3.22,2.7,.66,.34,.14),t.box(s,0,2.14,-3.22,2.4,.14,.2,.06),t.box(e,0,1.72,2.98,2.7,.62,.84,.28),t.box("#9fdcff",0,2.3,2.8,2.2,.56,.1,.04),t.box(s,0,2.62,2.8,2.45,.12,.18,.05);for(let r of[-1,1])t.box(s,r*1.17,2.3,2.8,.13,.6,.16,.04);t.torus("#7a3d20",0,1.18,3.42,.46,.07,0,0,Math.PI,8),t.box("#c9d3e6",0,.6,3.42,2.3,.24,.2,.08),t.box("#c9d3e6",0,.6,-3.42,2.3,.24,.2,.08);for(let[r,a]of Rh)t.box("#35b4ff",r,1.55,a,.84,.2,.7,.07),t.box("#2f80ed",r,1.9,a-.42,.84,.66,.16,.07);return t.box("#4a2a35",-.5,1.55,1.95,.8,.2,.6,.06),t.torus("#39415a",-.5,2.02,2.48,.22,.05,-.5,0),Eh(n,t,vm(n,.62,1.3,2.25))}var Ln=(n,t,e,i,s,r,a,o,l,c)=>n.box(t,-s,i,e,o,a,r,l,0,c);function bm(n){let t=new It,e="#e5333f";Ln(t,e,-.8,1.55,0,4.6,1.7,2.6,.25,.18),Ln(t,e,2.45,1.8,0,1.8,2.3,2.6,.4,.15),Ln(t,"#9fdcff",3.3,2.35,0,.2,.8,2.1,.06),Ln(t,"#9fdcff",2.45,2.35,0,1.2,.8,2.68,.08),Ln(t,"#fff",-.8,1.2,0,4.7,.24,2.68,0),Ln(t,"#35b4ff",2.4,3.12,0,.6,.3,1.4,.1);for(let i of[-.55,.55])Ln(t,"#dfe6f2",-.9,2.95,i,4.8,.14,.14,0);for(let i=0;i<9;i++)Ln(t,"#dfe6f2",-3+i*.52,2.95,0,.12,.1,1.1,0);for(let i of[-1,1])t.ball("#fff6c0",i*.8,1.25,3.4,.2,0);return Eh(n,t,vm(n,.62,1.2,2.2))}function Sm(n){let t=new It;for(let s of[-1.1,1.1]){Ln(t,"#39415a",0,.5,s,4,.9,.75,.4);for(let r of[-1.3,0,1.3])t.cyl("#aab4c8",-s,.5,r,.25,.25,.82,8,0,0,Math.PI/2)}Ln(t,"#ffb400",-.4,1.35,0,3.1,.85,2.2,.25,.15),Ln(t,"#ffb400",-.9,2.45,.45,1.6,1.4,1.2,.2),Ln(t,"#9fdcff",-.85,2.6,.45,1.68,.75,1,.08);let e=Eh(n,t,null),i=new It;return i.rbox("#ffc928",0,.95,.85,.45,2.9,.45,.12,.75,0,0),i.rbox("#ffc928",0,.85,2.25,.38,2.4,.38,.1,-.45,0,0),i.box("#7a8399",0,-.4,2.85,1.1,.7,1.2,.25),e.lengan=new Ut(i.geometry(),n),e.lengan.position.set(.55,1.6,.6),e.body.add(e.lengan),e}var ei=[{x:10,z:-18.45,tx:10,tz:-20.6,dx:1.15,dz:0,h:0,atap:"#ff7aa8"},{x:18.45,z:-6,tx:20.7,tz:-6,dx:0,dz:1.15,h:-Math.PI/2,atap:"#35b4ff"},{x:3,z:18.45,tx:3,tz:20.7,dx:1.15,dz:0,h:Math.PI,atap:"#7ed957"}];function IM(n){let t=new It,[e,i,s]=[["#ff9f43","#fff1dc","#ff6b6b"],["#f4f4ff","#ffffff","#ff9ec4"],["#a9683c","#e8c39a","#7a4524"]][n];t.box(e,0,.34,0,.66,.6,.5,.2),t.box(i,0,.3,.24,.36,.34,.06,.1),t.box(e,0,.94,0,.8,.66,.62,.26),t.box(i,0,.82,.3,.44,.28,.1,.1);for(let r of[-1,1])t.ball("#2b2238",r*.18,1.02,.32,.075,1),t.ball("#fff",r*.18+.025,1.05,.39,.025,0),t.box(e,r*.42,.46,.04,.18,.34,.22,.08),t.box(e,r*.2,.06,.08,.24,.14,.36,.06),n===0?(t.cone(e,r*.26,1.38,0,.17,.34,4),t.cone(s,r*.26,1.34,.07,.09,.2,4)):n===1?(t.box(e,r*.2,1.55,-.02,.2,.68,.16,.08),t.box(s,r*.2,1.55,.08,.09,.48,.03,0)):(t.ball(e,r*.31,1.3,0,.18,1),t.ball(s,r*.31,1.3,.12,.09,0));return t.ball(n===2?"#4a2a1a":"#e8607a",0,.88,.37,.07,0),t.geometry()}function PM(n,t){let e=Math.sin(t.h),i=Math.cos(t.h),s=t.tx-e*.9,r=t.tz-i*.9,a=(o,l,c,u,h,f,d,p=.05)=>n.box(o,s+l*i+u*e,c,r-l*e+u*i,h,f,d,p,t.h);for(let o of[-1.9,1.9])a("#5a6580",o,1.3,-.1,.14,2.6,.14,0);a(t.atap,0,2.7,.15,4.4,.24,1.3,.1),a("#fff",0,2.54,.78,4.4,.14,.08,0),a("#d9a15b",0,.55,-.05,2.8,.14,.5);for(let o of[-1.2,1.2])a("#8a5a32",o,.28,-.05,.12,.5,.4,0);a("#5a6580",2.55,1,.5,.1,2,.1,0),a("#2457c5",2.55,2.2,.5,.7,.7,.12,.14),a("#ffc928",2.55,2.2,.58,.46,.26,.06,.04),n.box(t.atap,t.x,.052,t.z,t.dx?3.6:1.6,.012,t.dx?1.6:3.6,0)}var Ih=(n,t,e)=>n+(t-n)*e;function wm(n,t,e){let i=t.waktu(),s=t.kendaraan("bus").st,r=Math.sin(s.heading),a=Math.cos(s.heading);e.ulang-=n;for(let o=0;o<e.list.length;o++){let l=e.list[o],c=ei[l.halte],u=l.x,h=0,f=l.z,d=c.h,p=0;if(l.st==="tunggu")h=Math.abs(Math.sin(i*3+o*1.7))*.14;else if(l.st==="lambai")h=Math.abs(Math.sin(i*5+o))*.3,p=Math.sin(i*8+o*2)*.22;else{let[v,m]=Rh[l.kursi],g=s.x+v*a+m*r,_=s.z-v*r+m*a,T=Ch+.2;if(l.st==="duduk"){let b=e.ulang>0&&Math.floor((2.4-e.ulang)/.48)===l.urut;u=g,f=_,h=T+(b?.5:Math.abs(Math.sin(i*2.4+o))*.04),d=s.heading}else{l.k=Math.min(1,l.k+n/.8);let b=l.st==="naik",R=b?l.k:1-l.k;u=Ih(l.x,g,R),f=Ih(l.z,_,R),h=Ih(0,T,R)+Math.sin(R*Math.PI)*1.5,d=b?s.heading:c.h,l.k>=1&&(l.st=b?"duduk":"lambai")}}e.kolam[l.jenis].taruh(l.i,u,h,f,d,1.05,0,p)}}function Am(n,t,e){let i=ei[t];for(let s=0;s<e;s++){let r=(n.list.length+n.geser)%3,a=s-(e-1)/2;n.list.push({jenis:r,i:n.kolam[r].ambil(),halte:t,x:i.tx+i.dx*a-Math.sin(i.h)*(s%2)*.8,z:i.tz+i.dz*a-Math.cos(i.h)*(s%2)*.8,st:"tunggu",k:0,kursi:n.list.length,urut:n.list.length})}}var Tm=(n,t,e)=>i=>{let s=t.list[e+i];s.st="naik",s.k=0,n.nada(420,.25,"sine",.12,900)},Em={id:"bus",bintang:"kota_1",stiker:0,ikon:"bus",kendaraan:"bus",penanda:{x:-13,z:-23.2,bentuk(n){n.box("#ffc928",0,.05,0,1.7,.78,.7,.14),n.box("#e8364f",0,-.12,0,1.74,.1,.74,0);for(let t of[-.55,0,.55])n.box("#bfe9ff",t,.2,0,.4,.3,.76,.05);for(let t of[-.52,.52])n.cyl("#2b3346",t,-.36,0,.2,.2,.8,10,Math.PI/2)}},mulai:{x:-8,z:-18.45,h:Math.PI/2},ajakan:{say:"Mau jadi sopir bus? Tekan tombol besar!",text:"Main bus!"},selesai:{say:"Hebat! Semua penumpang sampai dengan selamat. Kamu sopir yang baik!",text:"\u{1F389} Sopir hebat!"},pasang(n,t){for(let e of ei)PM(n,e);return{kolam:[0,1,2].map(e=>t.kolam(IM(e),t.lambert,5)),list:[],geser:0,ulang:0}},siapkan(n,t,e){let i=1+n(3),s=1+n(Math.min(2,5-i)),r=i+s;e.list.length=0,e.geser=n(3),e.ulang=0;let a=(o,l)=>({ronde:o,jenis:"pilih",opsi:t.angkaDekat(l,3),benar:l,say:"Ada berapa penumpang di bus?",text:"Ada berapa?",bantu:["Coba hitung lagi, ya. Lihat hewan yang melompat.","Kita hitung pelan-pelan. Titik di balon sama banyaknya.",`Yang ini, ${Qn[l-1].toLowerCase()}!`],saatSalah:()=>{e.ulang=2.4},puji:{say:`Betul! Ada ${Qn[l-1].toLowerCase()} penumpang.`,text:`\u{1F44D} ${l}!`},sesudah:2.4});return[{ronde:1,jenis:"pergi",x:ei[0].x,z:ei[0].z,say:"Ayo jemput penumpang di halte! Ikuti panah.",text:"\u{1F68C} Ke halte!",saatMulai:()=>Am(e,0,i)},{ronde:1,jenis:"hitung",n:i,say:"Penumpang naik. Ayo kita hitung!",text:"Ayo hitung!",awal:2.2,tiap:Tm(t,e,0)},a(1,i),{ronde:2,jenis:"pergi",x:ei[1].x,z:ei[1].z,say:"Masih ada teman di halte berikutnya. Ayo ke sana!",text:"\u{1F68C} Halte lagi!",saatMulai:()=>Am(e,1,s)},{ronde:2,jenis:"hitung",n:s,dari:i,say:"Naik lagi. Lanjut hitung!",text:"Lanjut hitung!",awal:2,tiap:Tm(t,e,i)},a(2,r),{ronde:3,jenis:"pergi",x:ei[2].x,z:ei[2].z,say:"Sekarang antar semuanya ke halte terakhir.",text:"\u{1F68C} Antar pulang!"},{ronde:3,jenis:"hitung",n:r,say:"Sudah sampai! Semua turun. Hitung lagi, yuk!",text:"Turun satu-satu!",awal:2.4,jeda:1,tiap:o=>{let l=e.list[r-1-o];l.halte=2,l.x=ei[2].tx+(o-(r-1)/2)*1.15,l.z=ei[2].tz,l.st="turun",l.k=0,t.nada(900,.25,"sine",.12,420)}},{ronde:3,jenis:"tunggu",t:2.6,say:"Dadah! Mereka melambai. Terima kasih, Pak Sopir!",text:"\u{1F44B} Dadah!"}]},langkah:wm,pesta:(n,t,e,i)=>wm(n,e,i),bereskan(n,t){for(let e of t.kolam)e.kosong();t.list.length=0}};function LM(n,t){let e=Fs(t.x,t.z),i=Fs(n.x,n.z)-e;i>Un/2?i-=Un:i<-Un/2&&(i+=Un),Math.abs(i)<=10?(n.tunjuk.x=n.x,n.tunjuk.z=n.z):Sr(e+Math.sign(i)*10,n.tunjuk)}var kM=[-21,-16].map(n=>({sx:9,sz:-18.45,api:[[21.6,n]]})),DM=[21,16].map(n=>({sx:-9,sz:18.45,api:[[-21.6,n]]})),NM={sx:-18.45,sz:-9,api:[[-21.4,-21.6],[-15.6,-21.6]]},Rm={kecil:{s:.85,lama:2.4},besar:{s:1.65,lama:4.4}},Cm=["tempat sampah","api unggun"];function UM(){let n=new It;return n.cone("#ff5a1f",0,.5,0,.34,1,7),n.cone("#ff9a1f",.07,.38,.14,.25,.76,7),n.cone("#ffe34d",-.04,.27,.26,.17,.54,6),n.ball("#ff7a1f",0,.08,0,.32,0,.6),n.geometry()}function FM(){let n=new It;return n.cyl("#3c8f6a",0,.55,0,.72,.6,1.1,12),n.torus("#2c6b50",0,1.1,0,.72,.09,Math.PI/2,0,Math.PI*2,12),n.torus("#2c6b50",0,.45,0,.66,.06,Math.PI/2,0,Math.PI*2,12),n.cyl("#24302b",0,1.09,0,.64,.64,.06,12),n.cyl("#4aa67c",1.05,.12,.55,.66,.66,.14,12),n.box("#2c6b50",1.05,.25,.55,.35,.14,.14,.05),n.geometry()}function zM(){let n=new It;for(let t=0;t<9;t++){let e=t*Math.PI*2/9;n.ball(t%2?"#9aa3b5":"#b8c0d0",Math.cos(e)*.95,.14,Math.sin(e)*.95,.24,0,.75)}for(let t=0;t<3;t++)n.rbox("#8a5a32",0,.2+t*.06,0,1.5,.24,.24,.08,0,t*Math.PI/3,0);return n.geometry()}var Im=n=>`<svg viewBox="0 0 64 64" aria-hidden="true"><g transform="translate(32 58) scale(${n}) translate(-32 -58)"><path d="M32 4C40 18 52 26 52 40a20 18 0 0 1-40 0C12 30 18 26 20 18c4 4 6 8 6 12 6-6 8-14 6-26Z" fill="#ff5a1f"/><path d="M32 30c6 8 11 12 11 18a11 10 0 0 1-22 0c0-6 5-10 11-18Z" fill="#ffd21f"/></g></svg>`,OM={kecil:Im(.6),besar:Im(1.1)};function Ph(n,t,e){let i=t.waktu();for(let s=0;s<e.api.length;s++){let r=e.api[s];if(r.kejut=Math.max(0,r.kejut-n),!r.tampil)continue;let a=r.sisa>0?(.3+.7*r.sisa)*r.s*(1+Math.sin(r.kejut*18)*r.kejut*.35):0;for(let o=0;o<5;o++){let l=o*1.2566,c=o?.34*r.s:0,u=1+Math.sin(i*9+s*2+o*2.1)*.16;e.lidah.taruh(s*5+o,r.x+Math.cos(l)*c,r.y,r.z+Math.sin(l)*c,i*1.5+o,a*(o?.8:1.25)*u,0,Math.sin(i*6+o)*.1)}r.asap-=n,r.asap<=0&&(r.sisa>0?(r.asap=.5,t.partikel("#8d94a3",r.x,r.y+r.s*1.3,r.z,Math.sin(i+s)*.3,1.3,0,.2*r.s,1.1,-.2)):r.uap>0?(r.uap--,r.asap=.14,t.partikel("#ffffff",r.x+(Math.random()-.5),r.y,r.z+(Math.random()-.5),0,1.4,0,.28,.9,-.3)):r.asap=1)}}function BM(n,t,e,i,s){if(!n)return;s.kena+=t,s.sisa=Math.max(0,1-s.kena/s.perlu),s.kejut=Math.max(s.kejut,.12);let r=i.mobil.st,a=.55,o=14,l=r.x+Math.sin(r.heading)*.6,c=r.z+Math.cos(r.heading)*.6,u=3.4,h=(s.x-l)/a,f=(s.y+.3-u+.5*o*a*a)/a,d=(s.z-c)/a;for(let p=0;p<2;p++){let v=p/120;e.partikel(p?"#8fd8ff":"#2f9bff",l+h*v,u+f*v,c+d*v,h+(Math.random()-.5)*.7,f+(Math.random()-.5)*.7,d+(Math.random()-.5)*.7,.2,a,o)}i.desis-=t,i.desis<=0&&(i.desis=.22,e.nada(240+Math.random()*120,.2,"sawtooth",.025,160))}function GM(n,t){t.tampil=!0,n.wadah[t.jenis].taruh(n.wadah[t.jenis].ambil(),t.x,0,t.z,t.putar)}var Lh=(n,t,e,i,s)=>({ronde:n,jenis:"pergi",x:t.sx,z:t.sz,say:e,text:i,tunjuk:{x:t.sx,z:t.sz,y:4.6},saatMulai(r,a){for(let o of s)GM(a,o)},langkah(r,a,o){LM(this,o.mobil.st)},bantu:["Ikuti panah di jalan, ya.","Ayo terus. Api ada di depan.","Geser ke arah panah kuning. Kita hampir sampai."]});function gc(n,t,e,i,s){let r=e.nama==="besar";return{ronde:n,jenis:"tahan",x:t.sx,z:t.sz,r:6,lama:e.perlu,say:i,text:s,bantu:["Tahan tombol air, ya.","Tekan tombol besar bergambar air. Jangan dilepas dulu.","Taruh jarimu di tombol air, lalu tunggu."],saatMulai(){e.kejut=.6},tiap:(a,o,l,c,u)=>BM(o,l,c,u,e),saatSelesai(a){e.sisa=0,e.uap=14,a.nada(520,.3,"sine",.14,1040)},puji:{say:r?"Padam! Api besar sudah mati.":"Padam! Api kecil sudah mati.",text:"\u{1F4A7} Padam!"},sesudah:2.4}}var Pm={id:"pemadam",bintang:"kota_2",stiker:1,ikon:"pemadam",kendaraan:"pemadam",penanda:{x:13.2,z:-23.2,bentuk(n){n.box("#e5333f",-.2,0,0,1.2,.7,.7,.12),n.box("#e5333f",.62,.05,0,.5,.8,.7,.14),n.box("#bfe9ff",.68,.2,0,.42,.28,.76,.05),n.box("#dfe6f2",-.22,.46,0,1.2,.1,.36,.03),n.box("#35b4ff",.6,.53,0,.24,.14,.36,.05);for(let t of[-.52,.52])n.cyl("#2b3346",t,-.38,0,.2,.2,.8,10,Math.PI/2)}},mulai:{x:-9,z:-18.45,h:Math.PI/2},ajakan:{say:"Mau jadi petugas pemadam? Tekan tombol besar!",text:"Main pemadam!"},selesai:{say:"Hebat! Semua api padam. Api dipadamkan petugas pemadam. Kalau lihat api, menjauh, dan panggil orang dewasa.",text:"\u{1F692} Panggil orang dewasa!"},pasang(n,t){let e=new _e({vertexColors:!0});return{lidah:t.kolam(UM(),e,20),wadah:[t.kolam(FM(),t.lambert,4),t.kolam(zM(),t.lambert,4)],api:[],mobil:null,desis:0}},siapkan(n,t,e){let i=kM[n(2)],s=DM[n(2)],r=NM;e.mobil=t.kendaraan("pemadam"),e.desis=0,e.api.length=0;let a=n(2),o=n(2),l=([m,g],_)=>{let T=n(2),b=e.api.length;for(let w=0;w<5;w++)e.lidah.ambil();let R={x:m,z:g,putar:n(6),tampil:!1,y:T?.25:1.05,jenis:T,nama:_,s:Rm[_].s,perlu:Rm[_].lama,kena:0,sisa:1,uap:0,asap:b*.13,kejut:0};return e.api.push(R),R},c=l(i.api[0],a?"besar":"kecil"),u=l(s.api[0],a?"kecil":"besar"),h=l(r.api[0],o?"kecil":"besar"),f=l(r.api[1],o?"besar":"kecil"),d=o?h:f,p=o?f:h,v=m=>`Api ${m.nama}! Tahan tombol air sampai padam.`;return Ph(0,t,e),[Lh(1,i,`Ada api di ${Cm[c.jenis]}! Memadamkan api itu tugas petugas pemadam. Ayo ke sana, ikuti panah.`,"\u{1F692} Ke api!",[c]),gc(1,i,c,v(c),`\u{1F525} Api ${c.nama}!`),Lh(2,s,`Ada lagi, di ${Cm[u.jenis]}. Ayo ke sana!`,"\u{1F692} Ayo lagi!",[u]),gc(2,s,u,v(u),`\u{1F525} Api ${u.nama}!`),Lh(3,r,"Sekarang ada dua api. Ayo ke sana!","\u{1F692} Dua api!",[h,f]),{ronde:3,jenis:"pilih",benar:"kecil",say:"Padamkan yang kecil dulu. Yang mana api kecil?",text:"Mana yang kecil?",opsi:[h,f].map(m=>({n:m.nama,svg:OM[m.nama],label:"Api "+m.nama})),bantu:["Kecil itu yang pendek. Coba lihat lagi.","Lihat apinya. Cari yang paling kecil.","Yang ini, api kecil!"],saatSalah:()=>{d.kejut=1.2},puji:{say:"Betul! Itu api kecil.",text:"\u{1F44D} Kecil!"},sesudah:1.8},gc(3,r,d,"Tahan tombol air. Padamkan api kecil.","\u{1F525} Api kecil!"),gc(3,r,p,"Sekarang api besar! Tahan lebih lama.","\u{1F525} Api besar!")]},langkah:Ph,pesta:(n,t,e,i)=>Ph(n,e,i),bereskan(n,t){t.lidah.kosong(),t.wadah[0].kosong(),t.wadah[1].kosong(),t.api.length=0,t.mobil=null}};var vi={x:-3.5,z:6.2},kh=[{x:-9.6,z:1.6},{x:-6.2,z:-4},{x:1.8,z:0}],VM=3.1,La=[{warna:"merah",hex:"#e8364f",gelap:"#b81f38",bentuk:"lingkaran"},{warna:"kuning",hex:"#ffc019",gelap:"#c98d00",bentuk:"bintang"},{warna:"biru",hex:"#2f80ed",gelap:"#1d5cb4",bentuk:"kotak"},{warna:"hijau",hex:"#2fae57",gelap:"#1f8040",bentuk:"segitiga"}];function ka(n,t,e,i,s,r,a,o,l){let c=t==="lingkaran"?16:t==="bintang"?10:t==="kotak"?4:3,u=f=>{let d=f*Math.PI*2/c+(t==="kotak"?Math.PI/4:0),p=t==="bintang"&&f%2?a*.48:t==="kotak"?a*1.15:t==="lingkaran"?a:a*1.2,v=Math.sin(d)*p,m=Math.cos(d)*p;return o?[i+v,s,r-m]:[i+v,s+m,r]},h=[i,s,r];for(let f=0;f<c;f++)l?n.tri(e,h,u(f),u((f+1)%c)):n.tri(e,h,u((f+1)%c),u(f))}function HM(n){let t=new It;t.box(n.gelap,0,.1,0,2.3,.2,2.3,.06);for(let e of[-1,1])t.box(n.hex,e*1.08,.6,0,.22,1.1,2.35,.08),t.box(n.hex,0,.6,e*1.08,2.35,1.1,.22,.08);return t.box("#ffffff",0,.62,1.22,1,.9,.06,.02),ka(t,n.bentuk,n.hex,0,.62,1.26,.34),t.box("#6c7791",0,1.8,-1.2,.16,1.6,.16,0),t.box(n.hex,0,3.15,-1.2,2.2,2.2,.2,.3),t.box("#ffffff",0,3.15,-1.07,1.86,1.86,.08,.25),ka(t,n.bentuk,n.hex,0,3.15,-1.01,.7),t.box("#ffffff",0,3.15,-1.33,1.86,1.86,.08,.25),ka(t,n.bentuk,n.hex,0,3.15,-1.39,.7,!1,!0),t.geometry()}function WM(n){let t=new It;return t.box(n.hex,0,.6,0,1.3,1.2,1.3,.18),t.box("#ffffff",0,1.2,0,.98,.05,.98,0),ka(t,n.bentuk,n.hex,0,1.24,0,.38,!0),t.box("#ffffff",0,.6,.66,.9,.86,.04,0),ka(t,n.bentuk,n.hex,0,.6,.69,.32),t.geometry()}function XM(){let n=new It;return n.box("#39415a",0,.06,0,.7,.12,.7,.03),n.cone("#ff8c1f",0,.62,0,.28,1.05,10),n.cyl("#ffffff",0,.58,0,.14,.18,.16,10),n.geometry()}function qM(){let n=new It;return n.cone("#c98d52",0,.55,0,1.3,1.1,9),n.cone("#b87c44",.9,.35,.5,.8,.7,8),n.ball("#d9a066",-.9,.15,.6,.28,0),n.ball("#b87c44",-.5,.12,1.1,.2,0),n.geometry()}var Lm=[[-12.2,4.2],[-11.2,-3.6],[-8,-6],[1.2,-5.4],[4.4,-2.6],[-9.4,10.6],[1.8,11]];function jM(n,t,e){let i=1.6-.4*Math.cos(t)-2.85*Math.sin(t),s=.6-.4*Math.sin(t)+2.85*Math.cos(t),r=.55,a=Math.sin(n.heading),o=Math.cos(n.heading);e.x=n.x+r*o+s*a,e.y=i+.35,e.z=n.z-r*a+s*o}var xc={x:0,y:0,z:0},YM=.7;function km(n,t,e){let i=t.waktu(),s=e.kendaraan,r=e.kini;e.lengan+=((r&&r.st==="angkut"?-.4:0)-e.lengan)*Math.min(1,n*7),s.mesh.lengan.rotation.x=e.lengan;for(let a=0;a<e.kotak.length;a++){let o=e.kotak[a];o.geleng=Math.max(0,o.geleng-n),o.senang=Math.max(0,o.senang-n);let l=o.geleng>0?Math.sin(o.geleng*22)*Math.min(1,o.geleng):0,c=1+Math.sin(o.senang*16)*o.senang*.12;e.wadah[o.w].taruh(0,o.x+l*.35,0,o.z,l*.22,c,0,l*.1)}for(let a=0;a<e.benda.length;a++){let o=e.benda[a],l=o.x,c=o.y,u=o.z,h=0,f=1;o.st==="tunggu"?(c=Math.abs(Math.sin(i*3))*.22,h=Math.sin(i*1.4)*.25):o.st==="angkut"?(o.k=Math.min(1,o.k+n/.45),jM(s.st,e.lengan,xc),l=o.x+(xc.x-o.x)*o.k,c=xc.y*o.k,u=o.z+(xc.z-o.z)*o.k,h=s.st.heading*o.k,f=1-.15*o.k,o.dx=l,o.dy=c,o.dz=u):o.st==="lempar"&&(o.k=Math.min(1,o.k+n/YM),l=o.dx+(o.x-o.dx)*o.k,c=o.dy+(o.y-o.dy)*o.k+Math.sin(o.k*Math.PI)*2.2,u=o.dz+(o.z-o.dz)*o.k,f=.85+.15*o.k,o.k>=1&&(o.st=o.akhir)),e.balok[o.w].taruh(0,l,c,u,h,f)}}function Dm(n,t,e,i,s){n.st="lempar",n.k=0,n.x=t,n.y=e,n.z=i,n.akhir=s}function ZM(n,t,e){for(let i=0;i<4;i++)t.wadah[i].kosong(),t.balok[i].kosong();t.benda.length=0,t.kini=null,t.kotak.length=0;for(let i=0;i<e.length;i++){let s=kh[e.length===2?i*2:i],r=e[i];t.wadah[r].ambil(),t.kotak.push({w:r,x:s.x,z:s.z,geleng:0,senang:.5});for(let a=0;a<8;a++){let o=a*.785;n.partikel("#efe2c4",s.x+Math.cos(o)*1.3,.3,s.z+Math.sin(o)*1.3,Math.cos(o)*1.5,1.6,Math.sin(o)*1.5,.28,.6,3)}}}function _c(n,t,e,i){let s=t.indexOf(e),r=kh[t.length===2?s*2:s],a=La[e],o=a.bentuk==="kotak"?"persegi":a.bentuk,l=`${a.warna}, gambarnya ${o}`;return{ronde:n,jenis:"antar",r:VM,tunjukBenar:n===1,benda:{x:vi.x,z:vi.z,warna:a.warna},tujuan:t.map((c,u)=>{let h=kh[t.length===2?u*2:u];return{x:h.x,z:h.z,warna:La[c].warna}}),say:`Ambil balok ${l}. Antar ke kotak ${a.warna}.`,text:`Ke kotak ${a.warna}!`,bantu:["Lihat warnanya. Cari kotak yang warnanya sama.",`Balokmu ${l}. Cari gambar ${o} yang besar.`,`Ikuti panah. Itu kotak ${a.warna}.`],saatMulai(c,u){i&&ZM(c,u,t),u.kini={w:e,st:"lempar",k:0,x:vi.x,y:0,z:vi.z,dx:vi.x,dy:6,dz:vi.z,akhir:"tunggu"},u.benda.push(u.kini),u.balok[e].ambil()},ambil(c,u){let h=u.kini;h.st="angkut",h.k=0,h.x=vi.x,h.z=vi.z,c.nada(220,.35,"square",.07,520)},taruh(c,u,h){Dm(h.kini,r.x,.2,r.z,"masuk"),h.kotak[s].senang=1,h.kini=null,u.nada(600,.2,"triangle",.15,900),u.nada(900,.25,"triangle",.15,1200,.18);for(let f=0;f<10;f++){let d=f*.63;u.partikel(a.hex,r.x,1.5,r.z,Math.cos(d)*2.5,4,Math.sin(d)*2.5,.2,.9,8)}},kembali(c,u,h){Dm(h.kini,vi.x,0,vi.z,"tunggu")},saatSalah(c,u,h){for(let f=0;f<h.kotak.length;f++)La[h.kotak[f].w].warna===c.warna&&(h.kotak[f].geleng=1.3)},puji:{say:`Betul! Balok ${a.warna} masuk ke kotak ${a.warna}.`,text:"\u{1F44D} Cocok!"},sesudah:2.6}}var Nm={id:"ekskavator",bintang:"kota_3",stiker:2,ikon:"ekskavator",kendaraan:"ekskavator",penanda:{x:-21.8,z:26.5,bentuk(n){n.box("#39415a",0,-.34,0,1.3,.32,.7,.14),n.box("#ffb400",-.15,-.02,0,.9,.36,.7,.1),n.box("#ffb400",-.35,.35,0,.5,.46,.5,.08),n.box("#bfe9ff",-.32,.39,0,.38,.24,.56,.03),n.rbox("#ffc928",.34,.36,0,.18,.86,.24,.05,0,0,-.7),n.rbox("#ffc928",.74,.36,0,.16,.7,.2,.04,0,0,.55),n.box("#7a8399",.9,0,0,.38,.3,.44,.08)}},mulai:{x:-.6,z:11.6,h:Math.PI},ajakan:{say:"Mau menjalankan ekskavator? Tekan tombol besar!",text:"Main ekskavator!"},selesai:{say:"Hebat! Semua balok sudah di kotak yang warnanya sama.",text:"\u{1F389} Pintar!"},pasang(n,t){return{wadah:La.map(e=>t.kolam(HM(e),t.lambert,1)),balok:La.map(e=>t.kolam(WM(e),t.lambert,1)),kerucut:t.kolam(XM(),t.lambert,Lm.length),tanah:t.kolam(qM(),t.lambert,1),kotak:[],benda:[],kini:null,kendaraan:null,lengan:0}},siapkan(n,t,e){e.kendaraan=t.kendaraan("ekskavator"),e.lengan=0,e.kotak.length=0,e.benda.length=0,e.kini=null;for(let[c,u]of Lm)e.kerucut.taruh(e.kerucut.ambil(),c,0,u);e.tanah.taruh(e.tanah.ambil(),-10.2,0,-5.6);let i=c=>{let u=[0,1,2,3];for(let h=3;h>0;h--){let f=n(h+1),d=u[h];u[h]=u[f],u[f]=d}return u.slice(0,c)},s=i(2),r=i(3),a=i(3),o=a[n(3)],l=a[(a.indexOf(o)+1+n(2))%3];return[_c(1,s,s[n(2)],!0),_c(2,r,r[n(3)],!0),_c(3,a,o,!0),_c(3,a,l,!1)]},langkah:km,pesta(n,t,e,i){km(n,e,i),i.kendaraan.mesh.lengan.rotation.x=-.3+Math.sin(t*6)*.3;for(let s=0;s<i.kotak.length;s++)i.kotak[s].senang<=0&&(i.kotak[s].senang=.8)},bereskan(n,t){for(let e=0;e<4;e++)t.wadah[e].kosong(),t.balok[e].kosong();t.kerucut.kosong(),t.tanah.kosong(),t.kendaraan&&(t.kendaraan.mesh.lengan.rotation.x=0),t.kotak.length=0,t.benda.length=0,t.kini=null,t.kendaraan=null,t.lengan=0}};var Ge=Math.PI,JM={kanan:[-.1,1.6,3],kiri:[Ge-.1,2,-3]},Uh=7,$M=3.5,KM=4.5,QM=2.5,Mr=[{sb:"x",garis:4,arah:1,lajur:-18.45,h:Ge/2,tx:4.3,tz:-20.9,awal:"merah"},{sb:"x",garis:-7.5,arah:-1,lajur:18.45,h:-Ge/2,tx:-7.8,tz:20.9,awal:"hijau"},{sb:"z",garis:2.5,arah:-1,lajur:-18.45,h:Ge,tx:-20.9,tz:3.9,awal:"merah"}],Dh=(n,t)=>n.sb==="x"?{x:n.garis-n.arah*t,z:n.lajur}:{x:n.lajur,z:n.garis-n.arah*t},tb=["merah","kuning","hijau"],Fh=[5.05,3.9,2.75],Mi=.5,Ds=[{x:-18.45,dari:14,henti:4.2,h:Ge,cat:"#4aa8ff"},{x:-15.55,dari:-11,henti:-3.6,h:0,cat:"#ffd23f"}];function eb(n,t,e,i,s){let r=Math.sin(s),a=Math.cos(s),o=t.p,l=t.n;for(let c=0;c<o.length;c+=3)n.p.push(e+o[c]*a+o[c+2]*r,o[c+1],i-o[c]*r+o[c+2]*a),n.n.push(l[c]*a+l[c+2]*r,l[c+1],-l[c]*r+l[c+2]*a);for(let c of t.c)n.c.push(c)}var Om=(n,t,e,i,s,r=.1)=>n.cyl(t,0,e,i,s,s,r,20,Ge/2);function nb(){let n=new It;return n.cyl("#5a6580",0,1.1,-.1,.16,.2,2.2,8),n.box("#ffc928",0,3.9,-.14,1.66,3.72,.34,.12),n.box("#2b3346",0,3.9,.02,1.46,3.52,.3,.1),["#5c2630","#5a4a20","#1f4a30"].forEach((t,e)=>{Om(n,t,Fh[e],.18,.47),n.box("#171d2b",0,Fh[e]+.52,.3,.9,.09,.34,0)}),n}function ib(n){let t=new It;if(Om(t,["#ff2f45","#ffd000","#19d463"][n],0,0,.5),t.torus("#fff",0,0,.06,.53,.05,0,0,Ge*2,24),n===0){t.box("#fff",0,-.13,.09,.42,.3,.04,0);for(let e=0;e<4;e++)t.box("#fff",-.165+e*.11,.14+(e===1||e===2?.04:0),.09,.085,.3,.04,0);t.rbox("#fff",-.27,-.08,.09,.09,.26,.04,0,0,0,.7)}else n===1?(t.box("#2b2238",0,.08,.09,.14,.46,.04,0),t.box("#2b2238",0,-.29,.09,.14,.14,.04,0)):(t.box("#fff",0,-.12,.09,.18,.34,.04,0),t.tri("#fff",[-.32,.03,.11],[.32,.03,.11],[0,.38,.11]));return t.geometry()}function sb(){let n=new It;n.box("#ffffff",0,.72,0,1.9,.62,3.2,.28),n.box("#ffffff",0,1.3,-.25,1.7,.66,1.7,.25),n.box("#9fdcff",0,1.36,-.25,1.76,.38,1.4,.05),n.box("#9fdcff",0,1.36,-.25,1.4,.38,1.76,.05);for(let t of[-.9,.9])for(let e of[-1.05,1.05])n.cyl("#222838",t,.46,e,.46,.46,.36,12,0,0,Ge/2);for(let t of[-.58,.58])n.box("#fff6b0",t,.82,1.6,.4,.26,.08,0);return n.geometry()}function rb(){let n=new It;for(let t of[-.18,.18])n.box("#33415f",t,.48,0,.28,.96,.3,.08);n.box("#12998a",0,1.42,0,.76,.94,.46,.16),n.ball("#e8b48c",0,2.2,0,.34,1),n.ball("#3a2a22",0,2.34,-.05,.34,1,.8);for(let t of[-.13,.13])n.ball("#2b2238",t,2.22,.32,.045,0);return n.box("#12998a",-.48,1.38,0,.18,.8,.22,.07),n.rbox("#12998a",.52,1.4,0,.18,.72,.22,.07,0,0,.55),n.ball("#e8b48c",.73,1.08,0,.13,0),n.geometry()}var Um=(n,t)=>`<svg viewBox="0 0 64 64" aria-hidden="true"><path ${n?'transform="matrix(-1 0 0 1 64 0)" ':""}d="M6 16h28V4l26 20-26 20V32H6Z" fill="#2457c5"/><text x="32" y="62" text-anchor="middle" font-size="18" font-weight="900" fill="#1d3557">${t}</text></svg>`,ab='<svg viewBox="0 0 64 64" aria-hidden="true"><g stroke="#2457c5" stroke-width="6" fill="none" stroke-linecap="round"><circle cx="20" cy="12" r="7"/><path d="M20 20v22M20 42l-7 18M20 42l7 18M20 26l16 14"/><circle cx="48" cy="28" r="6"/><path d="M48 35v13M48 48l-5 12M48 48l5 12M48 38l-12 2"/></g></svg>',ob='<svg viewBox="0 0 64 64" aria-hidden="true"><g stroke="#8b96ad" stroke-width="6" fill="none" stroke-linecap="round"><circle cx="38" cy="10" r="7"/><path d="M36 20L28 38M28 38l14 8-4 14M28 38L14 54M34 24l16 8M34 24l-18 2"/></g><path d="M8 8l48 48" stroke="#e8364f" stroke-width="7" stroke-linecap="round"/></svg>';function zh(n,t,e){let i=Mr[t],s=tb.indexOf(e);n.fase[t]=e;for(let r=0;r<3;r++){let a=Math.sin(i.h+Ge),o=Math.cos(i.h+Ge);n.lampu[r].taruh(t,i.tx+a*.27,r===s?Fh[r]:-9,i.tz+o*.27,i.h+Ge,r===s?1:0)}}function yc(n,t,e,i,s){n.say=e,n.text=i,n.bantu=s,t.ucap(e,i,3)}var Da=["Merah, berhenti. Lepas jarimu.","Tunggu lampu hijau di bawah.","Diam dulu, ya."],Fm=["Lampu hijau artinya jalan. Geser jarimu.","Ikuti panah. Hijau, ayo jalan.","Taruh jari, lalu dorong ke atas."];function Nh(n,t){let e=Mr[n],i=Dh(e,-.2),s=Dh(e,n===1?-4.5:-5),r=Dh(e,3.2),a=Mr[n-1],o=(c,u)=>c.lampu(a&&Math.hypot(t.st.x-a.tx,t.st.z-a.tz)<7?"hijau":u),l=(c,u,h)=>{zh(u,n,h),o(c,h)};return{ronde:n?2:1,jenis:"patuh",garis:{x:i.x,z:i.z,r:5},henti:r,x:s.x,z:s.z,tunjuk:{x:e.tx,z:e.tz,y:7.2},boleh:(c,u)=>u.boleh,saatMulai(c,u){u.boleh=!1,u.t=0,u.puji=!1,l(c,u,e.awal),t.par.laju=Uh},langkah(c,u,h){let f=t.st,d=(e.garis-f[e.sb])*e.arah,p=h.fase[n];if(o(u,p),h.boleh)return;let v=!u.bicara();p==="hijau"?d<13&&(v||d<7)&&Math.abs(f[e.sb==="x"?"z":"x"]-e.lajur)<3&&(l(u,h,"kuning"),h.t=0,t.par.laju=$M,yc(this,u,"Lampu kuning! Pelan-pelan.","\u{1F7E1} Pelan!",Da)):p==="kuning"?(h.t+=c,h.t>=QM&&v&&(l(u,h,"merah"),h.t=0,yc(this,u,"Lampu merah. Berhenti.","\u270B Berhenti!",Da))):d<8&&Math.abs(f.speed)<1&&(!h.puji&&v&&u.dorong()<.1&&(h.puji=!0,yc(this,u,"Bagus, kamu berhenti. Tunggu hijau.","\u270B Tunggu",Da)),h.t+=c,h.t>=KM&&!u.bicara()&&(l(u,h,"hijau"),h.boleh=!0,t.par.laju=Uh,yc(this,u,"Lampu hijau! Ayo jalan.","\u2B06\uFE0F Jalan!",Fm),u.nada(660,.15,"triangle",.14,990)))},...[{say:"Lampu merah, berhenti. Maju sampai garis putih.",text:"\u{1F6A6} Lihat lampu!",bantu:Da},{say:"Lampu hijau. Ayo jalan.",text:"\u{1F6A6} Lihat lampu!",bantu:Fm},{say:"Satu lampu lagi. Merah berhenti, hijau jalan.",text:"\u{1F6A6} Satu lagi!",bantu:Da}][n],puji:{say:["Hebat! Merah berhenti, hijau jalan.","Pintar! Kuning bersiap, merah berhenti.","Kamu pengemudi yang sabar!"][n],text:"\u{1F44D} Hebat!"},sesudah:2}}function Bm(n,t,e){for(let i of n.pagar)i.mati=!t;n.gerbang.mati=!e}function zm(n,t){if(!t.gandeng)return;let e=n.posisi(),i=e.x-Math.cos(e.h)*.85,s=e.z+Math.sin(e.h)*.85,r=n.arahKamera(),a=Math.sin(r),o=Math.cos(r),l=-((i-e.x)*a+(s-e.z)*o);l>0&&(i+=a*l*2.2,s+=o*l*2.2),t.dewasa.taruh(0,i,0,s,e.h)}function lb(n,t){if(t.jalan)for(let e=0;e<2;e++){let i=Ds[e],s=i.henti-t.z[e],r=Math.abs(s);if(r>0){let a=Math.min(r,(t.jalan===1?r>5?.6:0:Math.min(5,r*1.3+.4))*n);t.z[e]+=Math.sign(s)*a,t.mobil.taruh(e,i.x,0,t.z[e],i.h)}}}function cb(n,t){t.tahap="kaki",n.naik("mobil",{x:-22.8,z:Mi,h:Ge/2}),n.turun(-22.8,Mi,Ge/2),Bm(t,!0,!0),zh(t,2,""),t.tiang3.visible=!1,t.dewasa.ambil(),t.dewasa.taruh(0,-22.4,0,Mi+1.2,Ge/2)}var Gm={id:"lampu",bintang:"kota_4",stiker:3,ikon:"lampu",kendaraan:"mobil",par:{jalur:1.45,laju:Uh},penanda:{x:-12.6,z:6,bentuk(n){n.box("#2b3346",0,.1,0,.7,1.5,.5,.12),["#ff2f45","#ffd000","#19d463"].forEach((t,e)=>{for(let i of[-.25,.25])n.ball(t,0,.56-e*.46,i,.2,1)})}},mulai:{x:-10,z:-18.45,h:Ge/2},ajakan:{say:"Mau belajar lampu lalu lintas? Tekan tombol besar!",text:"Main lampu!"},selesai:{say:"Hebat! Merah berhenti, hijau jalan. Kalau menyeberang, selalu pegang tangan orang dewasa.",text:"\u{1F389} Anak hebat!"},pasang(n,t){let e=new It,i=nb(),s=new It;for(let u of Mr){eb(u===Mr[2]?s:e,i,u.tx,u.tz,u.h+Ge);let h=Math.sign(u.lajur)*18.38;u.sb==="x"?e.box("#fff",u.garis,.053,h,.45,.014,2.65,0):e.box("#fff",h,.053,u.garis,2.65,.014,.45,0)}for(let u=-2;u<=2;u++)e.box("#fff",-17+u*1.12,.056,Mi,.62,.014,3.4,0);e.box("#fff",-15.62,.053,-1.8,2.65,.014,.35,0);let r=(u,h,f,d)=>{let p={x0:u,x1:h,z0:f,z1:d,y0:0,y1:3,cam:!1,mati:!0};return t.padat.push(p),p},a=new _e({vertexColors:!0}),o=t.tambah(new Ut(e.geometry(),t.lambert));o.visible=!1;let l=t.tambah(new Ut(s.geometry(),t.lambert));l.visible=!1;let c={jalanan:o,tiang3:l,pagar:[r(-23.8,-11.2,Mi+1.5,Mi+1.9),r(-23.8,-11.2,Mi-1.9,Mi-1.5),r(-24,-23.6,-1.4,2.4),r(-11.6,-11.2,-1.4,2.4)],gerbang:r(-20.3,-19.9,-1.4,2.4),lampu:[0,1,2].map(u=>t.kolam(ib(u),a,3)),mobil:t.kolam(sb(),t.lambert,2),dewasa:t.kolam(rb(),t.lambert,1),fase:["","",""],z:[0,0],jalan:0,tahap:"",gandeng:!1,boleh:!1,t:0,puji:!1};for(let u=0;u<2;u++)c.mobil.warna(u,Ds[u].cat);return c},siapkan(n,t,e){let i=t.kendaraan("mobil");Object.assign(e,{st:i.st,tahap:"mobil",jalan:0,gandeng:!1,boleh:!1,t:0}),e.jalanan.visible=e.tiang3.visible=!0;for(let a=0;a<3;a++)for(let o of e.lampu)o.ambil();Mr.forEach((a,o)=>zh(e,o,a.awal));let s=(a,o,l,c)=>({ronde:3,jenis:"pilih",benar:a,say:o,text:a==="kanan"?"\u{1F449} Kanan?":"\u{1F448} Kiri?",opsi:[{n:"kiri",label:"Kiri",svg:Um(!0,"KIRI")},{n:"kanan",label:"Kanan",svg:Um(!1,"KANAN")}],bantu:[l,`${a==="kanan"?"Kanan":"Kiri"} itu panah yang ke ${a}.`,`Ketuk yang ini, ${a}.`],puji:{say:c,text:"\u{1F440} Lihat!"},sesudah:3.2,saatMulai:u=>u.lihat(Ge/2),saatSelesai:u=>u.lihat(...JM[a])}),r=[{n:"pegang",label:"Pegang tangan",svg:ab},{n:"lari",label:"Lari sendiri",svg:ob}];return n(2)&&r.reverse(),[Nh(0,i),Nh(1,i),Nh(2,i),{ronde:3,jenis:"tunggu",t:2.8,say:"Sekarang kita mau menyeberang. Kita jalan kaki, ya.",text:"\u{1F6B6} Jalan kaki"},{ronde:3,jenis:"pergi",x:-20.9,z:Mi,r:.7,say:"Ayo ke tepi zebra cross. Lalu berhenti.",text:"\u{1F993} Ke zebra!",saatMulai:cb},{ronde:3,jenis:"pilih",benar:"pegang",opsi:r,say:"Berhenti di tepi jalan. Menyeberang itu bagaimana?",text:"Bagaimana?",bantu:["Jangan lari sendiri. Cari tangan orang dewasa.","Pilih gambar anak yang bergandengan.","Yang ini, pegang tangan."],saatSelesai:()=>{e.gandeng=!0},puji:{say:"Betul! Selalu pegang tangan orang dewasa saat menyeberang.",text:"\u{1F91D} Gandeng!"},sesudah:3},{...s("kanan","Tengok kanan dulu. Ketuk panah kanan.","Mobil terdekat datang dari kanan. Tengok kanan.","Di kanan ada mobil."),saatMulai:a=>{a.lihat(Ge/2),e.jalan=1;for(let o=0;o<2;o++)e.mobil.ambil(),e.z[o]=Ds[o].dari,e.mobil.taruh(o,Ds[o].x,0,e.z[o],Ds[o].h)}},s("kiri","Sekarang tengok kiri.","Lihat juga sebelah kiri.","Di kiri juga ada mobil."),s("kanan","Tengok kanan sekali lagi.","Sekali lagi ke kanan.","Sudah tengok kanan dan kiri."),{ronde:3,jenis:"tunggu",say:"Tunggu sampai semua mobil berhenti. Diam dulu, ya.",text:"\u270B Tunggu",saatMulai:a=>{a.lihat(Ge/2),e.jalan=2,e.t=0},langkah:a=>{e.t+=a},sampai:()=>e.t>2&&e.z[0]===Ds[0].henti&&e.z[1]===Ds[1].henti,puji:{say:"Mobilnya sudah berhenti. Kamu hebat, mau menunggu!",text:"\u{1F44D} Sabar!"},sesudah:2.4},{ronde:3,jenis:"pergi",x:-13.2,z:Mi,r:1,rem:!1,say:"Ayo menyeberang di zebra cross. Jalan saja, jangan lari.",text:"\u{1F6B6} Menyeberang!",bantu:["Geser jarimu ke atas, pelan-pelan.","Ikuti panah sampai seberang.","Terus jalan lurus ke depan."],saatMulai:()=>{e.gerbang.mati=!0}},{ronde:3,jenis:"tunggu",t:1.5,say:"Sudah sampai di seberang dengan selamat!",text:"\u{1F389} Selamat!"}]},langkah(n,t,e){if(e.tahap==="kaki"){lb(n,e),zm(t,e);return}let i=e.st,s=i.x-Yt(i.x,-11,11),r=i.z-Yt(i.z,-11,11),a=Math.hypot(s,r),o=0,l=0,c;a>.001?(o=s/a,l=r/a,c=a-6):Math.abs(i.x)>Math.abs(i.z)?(o=Math.sign(i.x),c=Math.abs(i.x)-17):(l=Math.sign(i.z),c=Math.abs(i.z)-17);let u=(Yt(c,.8,2.2)-c)*Math.min(1,8*n);i.x+=o*u,i.z+=l*u;let h=Ze(Math.atan2(-l,o)-i.heading);i.heading=Ze(i.heading+(Math.abs(h)>.35?h-Math.sign(h)*.35:h*Math.min(1,2*n)))},pesta:(n,t,e,i)=>zm(e,i),bereskan(n,t){for(let e of t.lampu)e.kosong();t.mobil.kosong(),t.dewasa.kosong(),t.jalanan.visible=t.tiang3.visible=!1,Bm(t,!1,!1),Object.assign(t,{tahap:"",jalan:0,gandeng:!1,boleh:!1})}};var Vm=[Em,Pm,Nm,Gm].filter(Boolean);var ub={bg:"#cdefff",senja:"#6a4fb8",malam:"#0b1035"},Hm={id:"kota",siapkan:sh,buat(n,t){let e=t||hp(n.lembut,n.lambert),i=dm(n.lambert),s=gm(Xl.length),r=Xl.map(()=>n.bayang.ambil()),a=new he,o=new oe,l={id:"mobil",mesh:i,st:Ce,rumah:{x:4.2,z:5.6,h:Math.PI},bebas:!0,par:Pa.mobil,slot:1},c=(C,F,U,L)=>({id:C,mesh:F,st:mc(),rumah:{x:U,z:L,h:Math.PI/2},bebas:!1,par:Pa[C],kotak:e.parkir[C],slot:n.bayang.ambil()}),u=[l,c("bus",Mm(n.lambert),-13,-27.6),c("pemadam",bm(n.lambert),13.2,-27.6),c("ekskavator",Sm(n.lambert),-26.5,26.5)];o.add(e.sky,e.group,s,...u.map(C=>C.mesh.g));let h=0,f=!1,d=0,p={x:0,y:0,z:0,tampil:!1},v=hm("kota",{grup:o,alat:n,gerbang:e.gerbang}),m=!1,g=0;function _(C,F){let U=m?1:0;g!==U&&(g=F?U:U>g?Math.min(1,g+C/2):Math.max(0,g-C/2),y.scene.fog.near=60+30*g,y.scene.fog.far=170+60*g,e.awan(16*g)),e.jauh(m,I.x,I.z)}function T(){let C=ba()?"Tekan tombol panah":"Geser jarimu";switch(M.goal){case"stars":return M.got?["Cari bintang lagi! Ikuti panah.","\u2B50 Cari bintang!"]:[`Ayo cari bintang! ${C}, ikuti panah kuning.`,"\u2B50 Cari bintang!"];case"car":return["Ayo naik mobil merah! Ikuti panah.","\u{1F697} Naik mobil!"];case"rocket":return M.mode==="car"?["Jalan ke roket, yuk! Ikuti panah.","\u{1F680} Ke roket!"]:["Ayo ke roket besar! Ikuti panah.","\u{1F680} Ke roket!"];default:return["Hebat! Sekarang bebas jalan-jalan.","\u{1F389} Bebas main!"]}}function b(C){let F=M.got<5?"stars":M.drove?M.launched?M.got<10?"stars":"free":"rocket":"car";if(F!==M.goal&&(M.goal=F,C)){let[U,L]=T();zt(U,L)}}function R(){let C=M.got>=5?M.drove?M.launched?3:2:1:0;C>d&&(d=C,y.hooks.bintang("kota_0",C))}function w(){$l(M.got<5?"<b>"+"\u2605".repeat(M.got)+"</b>"+"\u2605".repeat(5-M.got):`<b>\u2605</b> ${M.got}`,`${M.got} bintang`)}function x(C){for(let F=0;F<M.stars.length;F++){let U=M.stars[F];if(!U.got&&M.mode!=="rocket"&&M.mode!=="pesawat"&&!M.dalamMisi){let z=M.mode==="car"?2.3:1.35;if((I.x-U.x)**2+(I.z-U.z)**2<z*z&&Math.abs(I.y+1-U.y)<2.2){U.got=!0,U.pop=.5,M.got++,y.hooks.sound("correct");for(let W=0;W<14;W++)y.parts.emit(W%2?"#ffd21f":"#fff",U.x,U.y,U.z,Math.cos(W*.9)*3.5,1+Math.random()*4,Math.sin(W*.9)*3.5,.2,.7,7);w();let O=Qn[M.got-1]+"!";if(M.got===5){b(!1);let[W,X]=T();zt(`${O} Hebat! ${W}`,X)}else M.got===10?(zt(`${O} Semua bintang sudah terkumpul! Luar biasa!`,"\u{1F31F} Semua!"),y.hooks.sound("win"),b(!1)):(zt(O,"\u2B50 "+M.got,1),M.hintSay=T()[0]);R()}}U.pop>0&&(U.pop-=C);let L=U.got?M.dalamMisi?0:Math.max(0,U.pop)*3:1;a.position.set(U.x,U.y+Math.sin(M.t*2.4+F)*.18+(U.got?(.5-U.pop)*3:0),U.z),a.rotation.set(0,M.t*2+F,0),a.scale.setScalar(L),a.updateMatrix(),s.setMatrixAt(F,a.matrix),y.blobs.set(r[F],U.x,U.y-1.02,U.z,U.got||M.dalamMisi?0:1.2)}s.instanceMatrix.needsUpdate=!0}function E(C){let F=!M.dalamMisi&&Math.abs(I.x-xa.x)<3.1&&Math.abs(I.z-xa.z)<xa.half&&M.mode!=="rocket"&&M.mode!=="pesawat";if(F){f||(zt(M.mode==="car"?"Byur byur! Mobilnya dicuci!":"Hihi, basah! Ini tempat cuci mobil.","\u{1FAE7} Cuci cuci!",1),Ae(900,.5,"sine",.06,1500));for(let U=0;U<2;U++)y.parts.emit(U?"#fff":"#bfeaff",I.x+(Math.random()-.5)*4,3.4,I.z+(Math.random()-.5)*3,0,-3,0,.14+Math.random()*.2,.8,3)}else f&&(h=2.5);f=F,h>0&&(h-=C,Math.random()<C*14&&y.parts.emit(Math.random()<.5?"#fff":"#fff29a",I.x+(Math.random()-.5)*3,.6+Math.random()*1.8,I.z+(Math.random()-.5)*3,0,.8,0,.15,.5))}function D(C){let F=v.bintangDekat(),U=v.titik(F);return U?(C.x=U.x,C.z=U.z,C.y=F&&U.x===F.x&&U.z===F.z?3.4:3,C):(C.x=0,C.z=0,C.y=3,C)}return{id:"kota",grup:o,padat:e.solids,lis:e.eaves,pudar:e.faders,fisika:{gravitasi:25,lompat:9.2,laju:6.4,batas:nh,tepi:35.5,pagar:Jn,lowong:31.6,amanBatas:30,aman:{x:0,z:12}},tanah:(C,F)=>(C-gi.x)**2+(F-gi.z)**2<32?.22:0,langit:{...ub,dekat:60,jauh:170,kubah:e.sky},mulai:{x:0,z:11,yaw:Math.PI},landasan:{x:gi.x,z:gi.z,turun:6.4,parkir:{x:9.4,z:-21.8,h:-Math.PI/2}},jalan:{pusat:Ss,sudut:ts},antar:cf,kendaraan:u,misi:Vm,sapaan:cp,tercebur:{say:"Byur! Ayo kembali ke kota.",text:"\u{1F4A6} Byur!"},sesi(){let C=M.ingat.kota;v.sesi(),m=!1,g=0,e.awan(0),M.stars=C?C.stars:Xl.map(([F,U,L])=>({x:F,y:L+1.1,z:U,got:!1,pop:0})),M.goal=C?C.goal:"stars",d=C?C.savedStars:0,h=0,f=!1,w(),Cs(Cn().stiker)},keluar(){M.ingat.kota={stars:M.stars,goal:M.goal,savedStars:d}},misiMulai(C){s.visible=!1,C.id==="pemadam"&&e.tiang(!1)},misiUsai(){s.visible=!0,e.tiang(!0),w()},halo(){return{say:ba()?"Halo! Ayo cari bintang! Tekan tombol panah. Spasi untuk lompat.":"Halo! Ayo cari bintang! Geser jarimu untuk jalan.",text:"\u2B50 Cari bintang!",boleh:()=>!M.got}},langkah(C){x(C),E(C),v.langkah(C),_(C)},petak:v,terbang(C,F){m=!!C,_(0,F)},gambar(C){e.tick(C)},tampil(C){o.visible=C},sudahNyetir(){b(!0),R()},meluncur(){b(!1),R()},pulang(){b(!1),R()},petunjuk(){let[C,F]=T();return{say:C,text:F}},tujuan(){let C=p;if(C.tampil=M.mode!=="rocket",Math.max(Math.abs(I.x),Math.abs(I.z))>nh+.5)return D(C);if(M.goal==="stars"){let F=1e9;C.x=C.y=C.z=0;for(let U of M.stars)if(!U.got){let L=(U.x-I.x)**2+(U.z-I.z)**2;L<F&&(F=L,C.x=U.x,C.z=U.z,C.y=U.y+1.7)}}else M.goal==="car"?(C.x=Ce.x,C.z=Ce.z,C.y=4,C.tampil=C.tampil&&M.mode!=="car"):M.goal==="rocket"?(C.x=gi.x,C.z=gi.z,C.y=11.6):C.tampil=!1;return C},lepas(){v.lepas()}}}};var Oh={};af(Oh,{BackSide:()=>Fe,BoxGeometry:()=>Hn,BufferGeometry:()=>Me,CanvasTexture:()=>Ii,CircleGeometry:()=>Yr,Color:()=>Lt,ConeGeometry:()=>ms,CylinderGeometry:()=>qi,DoubleSide:()=>un,DynamicDrawUsage:()=>Tn,Float32BufferAttribute:()=>qt,Group:()=>oe,IcosahedronGeometry:()=>Wn,InstancedMesh:()=>qe,Mesh:()=>Ut,MeshBasicMaterial:()=>_e,MeshLambertMaterial:()=>je,Object3D:()=>he,PlaneGeometry:()=>Xn,Points:()=>ps,PointsMaterial:()=>Xi,SRGBColorSpace:()=>Xe,SphereGeometry:()=>Li,TorusGeometry:()=>qn,Vector3:()=>j});var Bh={};af(Bh,{Bld:()=>It,C:()=>Ce,ICONS:()=>Ui,P:()=>I,PAR:()=>Pa,PI:()=>an,R:()=>y,S:()=>M,TAU:()=>Kn,WORDS:()=>Qn,big:()=>pr,bintang:()=>$l,buatSt:()=>mc,cam:()=>ht,clamp:()=>Yt,ease:()=>Le,engineOff:()=>Ni,engineSet:()=>Yl,entry:()=>xr,flash:()=>on,groundAt:()=>En,input:()=>Ft,keyboardOnly:()=>ba,makeKolam:()=>Es,pasangModus:()=>fp,petakDekat:()=>pc,pulangkan:()=>ws,say:()=>zt,simpanan:()=>Cn,smooth:()=>As,starGeometry:()=>hr,stikerZona:()=>Ep,tambahMisi:()=>Vp,tambahSapaan:()=>Hp,tone:()=>Ae,tulisSimpanan:()=>lh,utter:()=>xi,wrap:()=>Ze});function Gh(){let n=y.zona,t=n.sapaan;if(M.dalamMisi||M.mode==="pesawat")return;let e=M.action==="misi";if(e?M.ajakan!==k.ajak.id&&(M.ajakan=k.ajak.id,zt(k.ajak.ajakan.say,k.ajak.ajakan.text)):k.ajak||(M.ajakan=""),!e)for(let s=0;s<t.length;s++){let r=t[s],a=Math.hypot(I.x-r.x,I.z-r.z);a<r.r&&!M.saw[s]&&M.sayT<=0?(M.saw[s]=!0,Zl(r.say,r.text)):a>r.r+3&&(M.saw[s]=!1)}let i=n.landasan;if(M.mode==="walk"){let s=M.action;s==="enter"&&!M.nearCarTold&&M.sayT<=0&&(M.nearCarTold=!0,zt("Tekan tombol besar untuk naik mobil.","\u{1F697} Naik!")),s==="launch"&&M.nearPadTold!=="walk"&&M.sayT<=0&&(M.nearPadTold="walk",zt("Tekan tombol besar untuk masuk roket!","\u{1F680} Masuk!"))}else M.mode==="car"&&Math.hypot(M.kend.st.x-i.x,M.kend.st.z-i.z)<7&&M.nearPadTold!=="car"&&M.sayT<=0&&!M.launched&&(M.nearPadTold="car",zt("Sudah sampai roket. Turun dulu, yuk!","\u{1F680} Turun dulu!"))}function Vh(n){let t=M.mode==="car",e=M.mode==="pesawat",i=t||e?0:Math.hypot(I.vx,I.vz),s=y.kid;M.walk+=i*n*1.75,M.squash*=Math.exp(-9*n),M.wave=Math.max(0,M.wave-n),s.body.scale.set(1+M.squash*.5,1-M.squash,1+M.squash*.5);let r=0,a=0,o=0;t?(s.lL.visible=s.lR.visible=!1,s.aL.rotation.x=s.aR.rotation.x=-1):(s.lL.visible=s.lR.visible=!0,I.grounded?(r=Math.sin(M.walk)*Math.min(1,i/4)*.85,o=Math.abs(Math.cos(M.walk))*Math.min(1,i/4)*.1+Math.sin(M.t*2.2)*.012,s.aL.rotation.x=-r,s.aR.rotation.x=r,M.wave>0&&i<.4&&(a=2.5+Math.sin(M.t*11)*.35,s.aR.rotation.x=0)):(r=.5,s.aL.rotation.x=s.aR.rotation.x=-.3));let l=M.wave>0&&i<.4&&I.grounded&&!t;s.aL.rotation.z=I.grounded||t?-.08:-2.1,s.aR.rotation.z=l?a:I.grounded||t?.08:2.1,s.lL.rotation.x=!I.grounded&&!t?-.5:r,s.lR.rotation.x=!I.grounded&&!t?.35:-r,s.body.position.y=o;for(let u=0;u<y.zona.kendaraan.length;u++){let h=y.zona.kendaraan[u],f=h.st,d=h.mesh,p=t&&M.kend===h;d.g.position.set(f.x,y.zona.tanah(f.x,f.z),f.z),d.g.rotation.y=f.heading,d.body.rotation.set(f.pitch,0,f.roll),d.body.position.y=p?Math.sin(M.t*28)*.006:0,d.setWheels(f.spin,f.steer),y.blobs.set(h.slot,f.x,d.g.position.y+.08,f.z,h.par.bayang[0],h.par.bayang[1],f.heading)}if(t){let u=M.kend.st,h=M.kend.mesh,[f,d,p]=M.kend.par.duduk,v=Math.sin(u.heading),m=Math.cos(u.heading);s.g.position.set(u.x+v*f-m*p,h.g.position.y+d+h.body.position.y,u.z+m*f+v*p),s.g.rotation.set(0,u.heading,u.roll),s.g.scale.setScalar(.95)}else s.g.position.set(I.x,I.y,I.z),s.g.rotation.set(0,I.yaw,0),s.g.scale.setScalar(1.08);let c=t||e||M.mode==="rocket"?0:En(I.x,I.z,I.y);t||e||M.mode==="rocket"?y.blobs.set(0,0,-5,0,0):y.blobs.set(0,I.x,c+.08,I.z,1.5*Yt(1-(I.y-c)*.2,.4,1))}var hb={x:0,y:0,z:0,tampil:!1};function Hh(n){let t=M.mode==="pesawat",e=y.arrows,i=M.dalamMisi?Up(hb):y.zona.tujuan(),s=Math.hypot(i.x-I.x,i.z-I.z),r=Math.atan2(i.x-I.x,i.z-I.z),a=M.mode==="car"?4:2.3;e.ground.visible=i.tampil&&s>a+1.6;let o=a+Math.sin(M.t*5)*.22;e.ground.position.set(I.x+Math.sin(r)*o,(M.mode==="car"?0:I.y)+.3,I.z+Math.cos(r)*o),e.ground.rotation.y=r,e.down.visible=i.tampil&&s>1.4,e.down.position.set(i.x,i.y+Math.sin(M.t*4)*.25,i.z),e.down.rotation.y=M.t*1.8,e.down.scale.setScalar(Yt((y.camera.position.distanceTo(e.down.position)-4)/9,.45,1)),t&&y.modus.panah(M.dalamMisi?i:null);for(let c=0;c<y.zona.penanda.length;c++){let u=y.zona.penanda[c].g;u.visible=!M.dalamMisi&&M.mode!=="rocket"&&!t,u.position.y=3.4+Math.sin(M.t*2.6+c)*.18,u.rotation.y=M.t*.9,u.scale.setScalar(Yt((y.camera.position.distanceTo(u.position)-3)/10,.5,1))}if(M.mode!=="rocket"&&!t&&!M.dalamMisi&&(M.idle+=n,M.idle>12)){M.idle=0;let c=y.zona.petunjuk();zt(c.say,c.text),M.demo=4.5}M.demo>0&&(M.demo-=n);let l=M.mode==="rocket"||t&&!y.modus.manual()||Ft.joyId!==null||M.dalamMisi&&k.diam?"":!M.moved||M.demo>0?"joy":!M.tapped&&M.t<M.tapUntil?"tap":"";y.ui.finger.dataset.k!==l&&(y.ui.finger.dataset.k=l)}var Wh=[];function Wm(){for(let n of Wh)n();Wh=[]}function Xm(n,t){let i=n-Ft.ax,s=t-Ft.ay,r=Math.hypot(i,s);r>52&&(Ft.ax+=i/r*(r-52),Ft.ay+=s/r*(r-52),i*=52/r,s*=52/r,r=52);let a=r<9?0:Math.min(1,(r-9)/35);Ft.jx=r?i/r*a:0,Ft.jy=r?s/r*a:0,y.ui.joy.style.transform=`translate(${Ft.ax}px,${Ft.ay}px)`,y.ui.knob.style.transform=`translate(${i}px,${s}px)`}function Na(){if(Ft.joyId!==null&&y.el)try{y.el.releasePointerCapture(Ft.joyId)}catch{}Ft.joyId=null,Ft.jx=Ft.jy=0,y.ui.joy&&(y.ui.joy.hidden=!0)}function vc(){Na(),Ft.keys.clear(),is(!1)}function qm(n){if(!y.running||y.paused)return;let t=y.el,e=y.hooks;if(n.target.closest("button")||(n.preventDefault(),e.audio(),Ft.joyId!==null))return;let i=t.getBoundingClientRect();Ft.joyId=n.pointerId,Ft.ax=n.clientX-i.left,Ft.ay=n.clientY-i.top,Ft.ox=i.left,Ft.oy=i.top,y.ui.joy.hidden=!1,M.idle=0;try{t.setPointerCapture(n.pointerId)}catch{}Xm(Ft.ax,Ft.ay)}function jm(n){n.pointerId===Ft.joyId&&Xm(n.clientX-Ft.ox,n.clientY-Ft.oy)}function Mc(n){n.pointerId===Ft.joyId&&Na()}function Xh(){oc(),y.running&&!y.paused&&M.mode==="pesawat"&&is(!0)}var Ym={ArrowUp:"u",ArrowDown:"d",ArrowLeft:"l",ArrowRight:"r",KeyW:"u",KeyS:"d",KeyA:"l",KeyD:"r"};function Zm(n){if(n.altKey||n.ctrlKey||n.metaKey)return;if(n.code==="Escape"){n.preventDefault(),n.repeat||y.hooks.togglePause();return}if(y.paused)return;let t=Ym[n.code];if(t)n.preventDefault(),Ft.keys.add(t);else if(n.code==="Space")n.preventDefault(),n.repeat||Xh();else if(n.code==="KeyM")n.repeat||y.ui.darat.dispatchEvent(new MouseEvent("click"));else if(n.code==="KeyH")n.repeat||vr();else if(/^Digit[1-3]$|^Numpad[1-3]$/.test(n.code)&&!n.repeat){let e=+n.code.slice(-1)-1;M.mode==="rocket"?Ah(e):fh(e)}}function Jm(n){let t=Ym[n.code];t&&Ft.keys.delete(t),n.code==="Space"&&(is(!1),y.paused||n.preventDefault())}function de(n,t,e,i){n.addEventListener(t,e,i),Wh.push(()=>n.removeEventListener(t,e,i))}var Ns=0,Sc=0,Ua=null;function fb(n){if(M.t+=n,M.actLock-=n,M.sayT-=n,M.play+=n,M.hello&&M.t>1.2&&(M.hello.boleh()&&M.mode==="walk"&&zt(M.hello.say,M.hello.text,1),M.hello=null),M.queue&&M.sayT<=0){let i=M.queue;M.queue=null,xi(i.text,i.short,i.pri,i.done)}nm();let t=Math.min(1,Math.hypot(Ft.x,Ft.y)),e=t?Math.atan2(Ft.x,-Ft.y):0;if(t&&(M.idle=0,M.demo=0,M.moved||(M.moved=!0,M.tapUntil=M.t+8)),M.mode==="rocket")em(n),M.mode==="rocket"&&(M.action="launch");else if(M.mode==="pesawat"){y.modus.langkah(n,t,e,k.tahan);let i=M.mode==="pesawat";i&&dh(n,t),M.action=ac(),i?y.modus.kamera(n,M.cut):yi(n,0,0,!0),M.cut=!1}else{let i=k.diam||k.antar?0:t;M.diantar=k.antar,M.mode==="car"?sm(M.kend,n,i,e):im(n,i,e),dh(n,t),M.action=ac(),yi(n,i,e,M.cut),M.cut=!1}ch(),db(n),y.zona.langkah(n),Gh(),Vh(n),M.mode==="pesawat"&&y.modus.pose(n),Hh(n),y.parts.step(n),y.zona.langit.kubah.position.copy(y.camera.position),M.play>M.nextBreak&&M.mode!=="rocket"&&!(k.fase==="main"&&k.st)&&(M.nextBreak+=600,y.hooks.rest())}function Fa(n){for(;n>1e-4&&!y.paused;){let t=Math.min(.016666666666666666,n);fb(t),n-=t}}var De={dpr:1,frame:0,hias:0,geser:0};function $m(){let{camera:n,ui:t}=y,e=t.view.clientWidth,i=t.view.clientHeight;De.geser&&e&&i?n.setViewOffset(e,i,0,-De.geser*i,e,i):n.view&&n.clearViewOffset()}function db(n){let t=k.fase==="main"&&k.st&&k.st.jenis==="pilih"?y.camera.aspect>1.4?.2:.13:0;De.geser!==t&&(De.geser+=(t-De.geser)*(y.reduced?1:1-Math.exp(-7*n)),Math.abs(t-De.geser)<.002&&(De.geser=t),$m())}function Us(){y.zona&&y.zona.gambar(De.hias),De.hias=0,y.renderer.render(y.scene,y.camera)}function pb(){let n=Aa[Qt.tingkat];De.dpr=Math.min(window.devicePixelRatio||1,n.dpr),y.parts.batas(n.partikel),bc()}function qh(n){Op(n)&&pb()}function jh(n){Ns=requestAnimationFrame(jh);let t=n-Sc;Sc=n,t>0&&t<250&&qh(t);let e=Math.min(.05,Math.max(0,t/1e3));Fa(e),De.hias+=e,++De.frame%Aa[Qt.tingkat].hias===0&&(y.zona.gambar(De.hias),De.hias=0),y.renderer.render(y.scene,y.camera)}function bc(){let{renderer:n,el:t,camera:e,ui:i}=y;if(!n||!t)return;let s=i.view.clientWidth,r=i.view.clientHeight;!s||!r||(n.setPixelRatio(De.dpr),n.setSize(s,r),e.aspect=s/r,e.fov=s/r<.8?66:s/r<1.25?58:50,e.updateProjectionMatrix(),$m(),y.running&&y.paused&&Us())}function mb(){rc(),Ps();let n=fr();for(let t of[y.kid.g,y.rocket.g,y.blobs.mesh,y.parts.mesh,y.arrows.ground,y.arrows.down,y.ghost])n.pohon(t);n.lepas(),y.lambert.dispose(),y.lembut.dispose(),y.built=!1}function gb(){let n=y.scene=new zr;n.background=new Lt("#cdefff"),n.fog=new Fr(new Lt("#cdefff"),60,170),y.camera=new nn(55,1,.5,420);let t=new ta("#fff2d8",1.9);t.position.set(-.5,1,.45),n.add(new $r("#eaf7ff","#97a494",1.7),t),y.lambert=new je({vertexColors:!0}),y.lembut=pp(Ii),y.lambert.userData.inti=y.lembut.userData.inti=!0,y.kid=fm(y.lambert),y.rocket=pm(y.lambert),y.blobs=mm(y.lembut,Ea),y.parts=xm(),y.arrows=ym(),y.ghost=_m(),n.add(y.kid.g,y.rocket.g,y.blobs.mesh,y.parts.mesh,y.arrows.ground,y.arrows.down,y.ghost),y.built=!0}function Km(n,t){if(wc(),y.hooks=t,y.el=n,y.reduced=!!t.reduced,Ap(n),y.lost&&y.renderer){y.built&&mb(),y.renderer.domElement.remove();try{y.renderer.dispose()}catch{}y.renderer=null,y.lost=!1}y.renderer||(y.renderer=new Gl({antialias:!0,powerPreference:"high-performance"}),y.renderer.domElement.setAttribute("aria-hidden","true"),y.renderer.domElement.addEventListener("webglcontextlost",u=>{u.preventDefault(),y.lost=!0,y.running&&(wc(),y.hooks.lost())})),y.built||gb(),y.zona||Is("kota");let e=y.ui;Jl(),zp(),gr(),dp(),y.zona.sesi(),Ra(),Cs(Jl().stiker),Sa(null),In(null),n.classList.remove("misi","memilih"),e.keluar.hidden=e.ronde.hidden=e.pilih.hidden=!0,rc(),y.kid.g.visible=!0,y.rocket.g.position.set(y.zona.landasan.x,0,y.zona.landasan.z),y.rocket.flame.visible=!1,Ca(),_r(0),y.parts.clear(),y.ghost.visible=!1,e.view.appendChild(y.renderer.domElement),e.act.dataset.k="",e.finger.dataset.k="",e.horn.hidden=!0,e.joy.hidden=!0,e.skip.hidden=!0,e.darat.hidden=!0,n.classList.remove("flying"),e.big.textContent="",e.big.classList.remove("go"),e.fade.classList.remove("go"),De.dpr=Math.min(window.devicePixelRatio||1,1.75),De.hias=0,De.geser=0,y.camera.clearViewOffset(),y.parts.batas(Aa[0].partikel),y.running=!0,y.paused=!1,bc();let i=n;de(i,"pointerdown",qm),de(i,"pointermove",jm),de(i,"pointerup",Mc),de(i,"pointercancel",Mc),de(i,"lostpointercapture",Mc),de(i,"contextmenu",u=>u.preventDefault()),de(e.act,"pointerdown",u=>{u.preventDefault(),t.audio();try{e.act.setPointerCapture(u.pointerId)}catch{}Xh()}),de(e.act,"click",u=>{u.detail||oc()});let s=()=>is(!1);de(e.act,"pointerup",s),de(e.act,"pointercancel",s),de(e.act,"lostpointercapture",s);let r=()=>{y.running&&!y.paused&&mr()};de(e.keluar,"pointerdown",u=>{u.preventDefault(),t.audio(),r()}),de(e.keluar,"click",u=>{u.detail||r()});let a=()=>{y.running&&!y.paused&&M.mode==="rocket"&&M.rk.canSkip&&Kp()};de(e.skip,"pointerdown",u=>{u.preventDefault(),a()}),de(e.skip,"click",u=>{u.detail||a()});let o=()=>{!y.running||y.paused||M.mode!=="pesawat"||(k.fase!=="sepi"&&mr(),y.modus.darat())};de(e.darat,"pointerdown",u=>{u.preventDefault(),t.audio(),o()}),de(e.darat,"click",u=>{u.detail||o()}),de(e.horn,"pointerdown",u=>{u.preventDefault(),vr()}),de(e.horn,"click",u=>{u.detail||vr()}),de(e.say,"click",()=>{M.idle=0,M.hintSay&&t.say(M.hintSay,!0)}),de(document,"keydown",Zm),de(document,"keyup",Jm),de(window,"blur",vc);let l=window.matchMedia&&matchMedia("(prefers-reduced-motion: reduce)");l&&l.addEventListener&&de(l,"change",()=>{y.reduced=!!t.reduced}),de(window,"orientationchange",Na),de(window,"resize",()=>{Na(),Ta(),bc()}),de(document,"visibilitychange",()=>{document.hidden&&t.hidden()}),window.ResizeObserver&&(Ua=new ResizeObserver(()=>bc()),Ua.observe(e.view)),ch(),yi(0,0,0,!0),Vh(0),y.zona.langkah(0),Gh(),Hh(0),y.zona.langit.kubah.position.copy(y.camera.position);let c=y.zona.halo();M.hello=c,M.hintSay=c.say,e.sayText.textContent=c.text,n.classList.add("ready"),Us(),Sc=performance.now(),Ns=requestAnimationFrame(jh)}function wc(){cancelAnimationFrame(Ns),Ns=0,y.running=!1,y.paused=!1,y.modus&&y.modus.batal(),y.zona&&(mr(!0),y.zona.id!=="kota"&&Ps()),Wm(),Ua&&(Ua.disconnect(),Ua=null),y.el&&y.el.classList.remove("ready"),y.ui.joy&&vc(),Ni()}function Qm(n){n=!!n,!(!y.running||n===y.paused)&&(y.paused=n,vc(),n?(cancelAnimationFrame(Ns),Ns=0,Ni(),Us()):(M.idle=0,Ta(),Sc=performance.now(),Ns=requestAnimationFrame(jh)))}yh(Hm);var _n=n=>Math.round(n*1e3)/1e3;window.KOTA={start:Km,stop:wc,pause:Qm,daftar:yh,daftarPaket:Gp,muat:ss,pindah:qp,T:Oh,inti:Bh,tick(n){y.running&&!y.paused&&Fa(n)},get state(){if(!M.mode)return{ready:!1};let n=y.renderer?y.renderer.info.render:{},t=y.zona?y.zona.landasan:{x:0,z:0};return{ready:y.running,paused:y.paused,mode:M.mode,player:{x:_n(I.x),y:_n(I.y),z:_n(I.z),vx:_n(I.vx),vz:_n(I.vz),grounded:I.grounded},car:{x:_n(Ce.x),z:_n(Ce.z),heading:_n(Ce.heading),speed:_n(Ce.speed)},rocketPad:{x:t.x,z:t.z},stars:M.stars.map(e=>({x:e.x,y:e.y,z:e.z,got:e.got})),got:M.got,goal:M.goal,launched:M.launched,drove:M.drove,action:M.action,phase:M.rk?M.rk.phase:"",cam:{x:_n(y.camera.position.x),y:_n(y.camera.position.y),z:_n(y.camera.position.z),yaw:_n(ht.yaw)},info:{calls:n.calls,triangles:n.triangles,dpr:De.dpr,fps:Qt.fps},petak:pc(),jelajah:y.zona&&y.zona.petak?y.zona.petak.fase:"",pesawat:y.modus&&y.modus.status?y.modus.status():null,zone:y.zona?y.zona.id:"",mission:Fp(),quality:Qt.tingkat,stiker:Cn().stiker.slice(),memory:y.renderer?{geometries:y.renderer.info.memory.geometries,textures:y.renderer.info.memory.textures,programs:y.renderer.info.programs?y.renderer.info.programs.length:0}:null}},dev:{get solids(){return y.zona.padat},render:Us,frame(n){qh(n)},jelajah(){return y.zona.petak.sekarang()},udara(n,t,e,i,s=.5){y.zona.terbang(!0,!0);let r=y.camera;r.position.set(n,t,e),r.lookAt(n+Math.sin(i)*Math.cos(s)*10,t-Math.sin(s)*10,e+Math.cos(i)*Math.cos(s)*10),y.zona.langit.kubah.position.copy(r.position),Us();let a=y.renderer.info.render,o=[a.calls,a.triangles];return y.zona.terbang(!1,!0),o},sumber:()=>ti.jumlah,get misi(){return y.zona.misi.map(n=>n.id)},penanda(n){let t=y.zona.misi.find(e=>e.id===n);return t&&{x:t.penanda.x,z:t.penanda.z}},warp(n,t,e){I.x=n,I.z=t,I.y=En(n,t,0),I.vx=I.vz=I.vy=0,e!==void 0&&(ht.yaw=e,I.yaw=e),yi(0,0,0,!0),Fa(1/60),Us()},car(n,t,e){Ce.x=n,Ce.z=t,Ce.heading=e,Ce.speed=0,M.mode==="car"&&(I.x=n,I.z=t),Fa(1/60)},get internals(){return{S:M,P:I,C:Ce,cam:ht,camera:y.camera,renderer:y.renderer,clear:()=>mh(ht.tx,ht.ty,ht.tz,y.camera.position.x,y.camera.position.y,y.camera.position.z)}}}};})();
