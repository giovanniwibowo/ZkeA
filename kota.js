/* three.js (c) mrdoob, MIT */
(()=>{var rg=Object.defineProperty;var af=(n,t)=>{for(var e in t)rg(n,e,{get:t[e],enumerable:!0})};var of=7.45*Math.PI/2,vr=22+of,Un=4*vr,lf=[[1,0],[0,1],[-1,0],[0,-1]];function yr(n,t){n=(n%Un+Un)%Un;let e=Math.floor(n/vr)%4,i=n-e*vr,[s,r]=lf[e],a,o;if(i<=22)a=i-11,o=-(11+7.45);else{let l=(i-22)/7.45-Math.PI/2;a=11+Math.cos(l)*7.45,o=-11+Math.sin(l)*7.45}return t.x=a*s-o*r,t.z=a*r+o*s,t}function Ds(n,t){let e=0;Math.abs(n)>Math.abs(t)?e=n>0?1:3:e=t>0?2:0;let[i,s]=lf[e],r=n*i+t*s,a=-n*s+t*i;return r<=11?e*vr+Math.max(0,r+11):e*vr+22+Math.max(0,Math.min(of,(Math.atan2(a+11,r-11)+Math.PI/2)*7.45))}var wc={x:0,z:0};function cf(n,t,e,i){if(yr(Ds(e.x,e.z),wc),Math.hypot(wc.x-e.x,wc.z-e.z)>5)return e;let s=Ds(n,t);if(yr(s,i),Math.hypot(i.x-n,i.z-t)>3.5)return i;let r=Ds(e.x,e.z)-s;return r<-8?r+=Un:r>Un-8&&(r-=Un),Math.abs(r)<5?e:yr(s+Math.sign(r)*4,i)}var Bf=0,iu=1,Gf=2;var $r=1,Vf=2,nr=3,Ji=0,Ue=1,un=2,gs=0,ir=1,su=2,ru=3,au=4,Hf=5;var xs=100,Wf=101,Xf=102,qf=103,jf=104,Yf=200,Zf=201,Jf=202,$f=203,ou=204,lu=205,Kf=206,Qf=207,td=208,ed=209,nd=210,id=211,sd=212,rd=213,ad=214,po=0,mo=1,go=2,Js=3,xo=4,_o=5,yo=6,vo=7,qo=0,od=1,ld=2,hi=0,cu=1,uu=2,hu=3,fu=4,du=5,pu=6,mu=7;var gu=300,ki=301,$i=302,Kr=303,Qr=304,Mo=1e3,ri=1001,bo=1002,Te=1003,jo=1004;var xu=1005;var sn=1006,cd=1007;var _s=1008;var hn=1009,_u=1010,yu=1011,sr=1012,Yo=1013,jn=1014,xn=1015,Yn=1016,Zo=1017,Jo=1018,ys=1020,vu=35902,Mu=35899,bu=1021,Su=1022,Zn=1023,oi=1026,fi=1027,$o=1028,Ko=1029,Ki=1030,Qo=1031;var tl=1033,ta=33776,ea=33777,na=33778,ia=33779,el=35840,nl=35841,il=35842,sl=35843,rl=36196,al=37492,ol=37496,ll=37488,cl=37489,sa=37490,ul=37491,hl=37808,fl=37809,dl=37810,pl=37811,ml=37812,gl=37813,xl=37814,_l=37815,yl=37816,vl=37817,Ml=37818,bl=37819,Sl=37820,wl=37821,Al=36492,Tl=36494,El=36495,Rl=36283,Cl=36284,ra=36285,Il=36286;var Er=2300,So=2301,ho=2302,Zc=2303,Jc=2400,$c=2401,Kc=2402;var ud=3200;var Pl=0,hd=1,Di="",Xe="srgb",Rr="srgb-linear",Cr="linear",ce="srgb";var fo=7680;var fd=519,dd=512,pd=513,md=514,wu=515,gd=516,xd=517,Au=518,Tu=519,_d=35044,Tn=35048;var Eu="300 es",wn=2e3,$s=2001;function ag(n){for(let t=n.length-1;t>=0;--t)if(n[t]>=65535)return!0;return!1}var og={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array!="undefined"&&(og.Float16Array=Float16Array);function lg(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}function Ir(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function yd(){let n=Ir("canvas");return n.style.display="block",n}var uf={},Ks=null;function Ru(...n){let t="THREE."+n.shift();Ks?Ks("log",t,...n):console.log(t,...n)}function vd(n){let t=n[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=n[1];e&&e.isStackTrace?n[0]+=" "+e.getLocation():n[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return n}function Vt(...n){n=vd(n);let t="THREE."+n.shift();if(Ks)Ks("warn",t,...n);else{let e=n[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...n)}}function Bt(...n){n=vd(n);let t="THREE."+n.shift();if(Ks)Ks("error",t,...n);else{let e=n[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...n)}}function ai(...n){let t=n.join(" ");t in uf||(uf[t]=!0,Vt(...n))}function Md(n,t,e){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(t,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:i()}}setTimeout(r,e)})}var bd={[po]:po,[go]:yo,[xo]:xo,[Js]:_o,[mo]:mo,[yo]:go,[vo]:vo,[_o]:Js},li=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){let i=this._listeners;return i===void 0?!1:i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){let i=this._listeners;if(i===void 0)return;let s=i[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let i=e[t.type];if(i!==void 0){t.target=this;let s=i.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}},Ke=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Ac=Math.PI/180,wo=180/Math.PI;function aa(){let n=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Ke[n&255]+Ke[n>>8&255]+Ke[n>>16&255]+Ke[n>>24&255]+"-"+Ke[t&255]+Ke[t>>8&255]+"-"+Ke[t>>16&15|64]+Ke[t>>24&255]+"-"+Ke[e&63|128]+Ke[e>>8&255]+"-"+Ke[e>>16&255]+Ke[e>>24&255]+Ke[i&255]+Ke[i>>8&255]+Ke[i>>16&255]+Ke[i>>24&255]).toLowerCase()}function se(n,t,e){return Math.max(t,Math.min(e,n))}function cg(n,t){return(n%t+t)%t}function Tc(n,t,e){return(1-e)*n+e*t}function Ll(n){return Math.pow(2,Math.floor(Math.log2(n)))}function Cu(n){switch(n.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function ug(n,t){if(t.constructor===Float32Array||typeof Float16Array!="undefined"&&t.constructor===Float16Array)return n;let e=Cu(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(n/e,-1)}function hg(n,t){if(t.constructor===Float32Array||typeof Float16Array!="undefined"&&t.constructor===Float16Array)return n;let e=Cu(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(n*e)}var Du=class Du{constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,i=this.y,s=t.elements;return this.x=s[0]*e+s[3]*i+s[6],this.y=s[1]*e+s[4]*i+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=se(this.x,t.x,e.x),this.y=se(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=se(this.x,t,e),this.y=se(this.y,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(se(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(se(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let i=Math.cos(e),s=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*i-a*s+t.x,this.y=r*s+a*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};Du.prototype.isVector2=!0;var jt=Du,An=class{constructor(t=0,e=0,i=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=s}static slerpFlat(t,e,i,s,r,a,o){let l=i[s+0],c=i[s+1],u=i[s+2],h=i[s+3],f=r[a+0],d=r[a+1],p=r[a+2],v=r[a+3];if(h!==v||l!==f||c!==d||u!==p){let m=l*f+c*d+u*p+h*v;m<0&&(f=-f,d=-d,p=-p,v=-v,m=-m);let g=1-o;if(m<.9995){let _=Math.acos(m),E=Math.sin(_);g=Math.sin(g*_)/E,o=Math.sin(o*_)/E,l=l*g+f*o,c=c*g+d*o,u=u*g+p*o,h=h*g+v*o}else{l=l*g+f*o,c=c*g+d*o,u=u*g+p*o,h=h*g+v*o;let _=1/Math.sqrt(l*l+c*c+u*u+h*h);l*=_,c*=_,u*=_,h*=_}}t[e]=l,t[e+1]=c,t[e+2]=u,t[e+3]=h}static multiplyQuaternionsFlat(t,e,i,s,r,a){let o=i[s],l=i[s+1],c=i[s+2],u=i[s+3],h=r[a],f=r[a+1],d=r[a+2],p=r[a+3];return t[e]=o*p+u*h+l*d-c*f,t[e+1]=l*p+u*f+c*h-o*d,t[e+2]=c*p+u*d+o*f-l*h,t[e+3]=u*p-o*h-l*f-c*d,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,s){return this._x=t,this._y=e,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let i=t._x,s=t._y,r=t._z,a=t._order,o=Math.cos,l=Math.sin,c=o(i/2),u=o(s/2),h=o(r/2),f=l(i/2),d=l(s/2),p=l(r/2);switch(a){case"XYZ":this._x=f*u*h+c*d*p,this._y=c*d*h-f*u*p,this._z=c*u*p+f*d*h,this._w=c*u*h-f*d*p;break;case"YXZ":this._x=f*u*h+c*d*p,this._y=c*d*h-f*u*p,this._z=c*u*p-f*d*h,this._w=c*u*h+f*d*p;break;case"ZXY":this._x=f*u*h-c*d*p,this._y=c*d*h+f*u*p,this._z=c*u*p+f*d*h,this._w=c*u*h-f*d*p;break;case"ZYX":this._x=f*u*h-c*d*p,this._y=c*d*h+f*u*p,this._z=c*u*p-f*d*h,this._w=c*u*h+f*d*p;break;case"YZX":this._x=f*u*h+c*d*p,this._y=c*d*h+f*u*p,this._z=c*u*p-f*d*h,this._w=c*u*h-f*d*p;break;case"XZY":this._x=f*u*h-c*d*p,this._y=c*d*h-f*u*p,this._z=c*u*p+f*d*h,this._w=c*u*h+f*d*p;break;default:Vt("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let i=e/2,s=Math.sin(i);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,i=e[0],s=e[4],r=e[8],a=e[1],o=e[5],l=e[9],c=e[2],u=e[6],h=e[10],f=i+o+h;if(f>0){let d=.5/Math.sqrt(f+1);this._w=.25/d,this._x=(u-l)*d,this._y=(r-c)*d,this._z=(a-s)*d}else if(i>o&&i>h){let d=2*Math.sqrt(1+i-o-h);this._w=(u-l)/d,this._x=.25*d,this._y=(s+a)/d,this._z=(r+c)/d}else if(o>h){let d=2*Math.sqrt(1+o-i-h);this._w=(r-c)/d,this._x=(s+a)/d,this._y=.25*d,this._z=(l+u)/d}else{let d=2*Math.sqrt(1+h-i-o);this._w=(a-s)/d,this._x=(r+c)/d,this._y=(l+u)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<1e-8?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(se(this.dot(t),-1,1)))}rotateTowards(t,e){let i=this.angleTo(t);if(i===0)return this;let s=Math.min(1,e/i);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let i=t._x,s=t._y,r=t._z,a=t._w,o=e._x,l=e._y,c=e._z,u=e._w;return this._x=i*u+a*o+s*c-r*l,this._y=s*u+a*l+r*o-i*c,this._z=r*u+a*c+i*l-s*o,this._w=a*u-i*o-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){let i=t._x,s=t._y,r=t._z,a=t._w,o=this.dot(t);o<0&&(i=-i,s=-s,r=-r,a=-a,o=-o);let l=1-e;if(o<.9995){let c=Math.acos(o),u=Math.sin(c);l=Math.sin(l*c)/u,e=Math.sin(e*c)/u,this._x=this._x*l+i*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this._onChangeCallback()}else this._x=this._x*l+i*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this.normalize();return this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},Nu=class Nu{constructor(t=0,e=0,i=0){this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(hf.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(hf.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*i+r[6]*s,this.y=r[1]*e+r[4]*i+r[7]*s,this.z=r[2]*e+r[5]*i+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=t.elements,a=1/(r[3]*e+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*i+r[8]*s+r[12])*a,this.y=(r[1]*e+r[5]*i+r[9]*s+r[13])*a,this.z=(r[2]*e+r[6]*i+r[10]*s+r[14])*a,this}applyQuaternion(t){let e=this.x,i=this.y,s=this.z,r=t.x,a=t.y,o=t.z,l=t.w,c=2*(a*s-o*i),u=2*(o*e-r*s),h=2*(r*i-a*e);return this.x=e+l*c+a*h-o*u,this.y=i+l*u+o*c-r*h,this.z=s+l*h+r*u-a*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*i+r[8]*s,this.y=r[1]*e+r[5]*i+r[9]*s,this.z=r[2]*e+r[6]*i+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=se(this.x,t.x,e.x),this.y=se(this.y,t.y,e.y),this.z=se(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=se(this.x,t,e),this.y=se(this.y,t,e),this.z=se(this.z,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(se(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let i=t.x,s=t.y,r=t.z,a=e.x,o=e.y,l=e.z;return this.x=s*l-r*o,this.y=r*a-i*l,this.z=i*o-s*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return Ec.copy(this).projectOnVector(t),this.sub(Ec)}reflect(t){return this.sub(Ec.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(se(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y,s=this.z-t.z;return e*e+i*i+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){let s=Math.sin(e)*t;return this.x=s*Math.sin(i),this.y=Math.cos(e)*t,this.z=s*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,i=Math.sqrt(1-e*e);return this.x=i*Math.cos(t),this.y=e,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};Nu.prototype.isVector3=!0;var W=Nu,Ec=new W,hf=new An,Uu=class Uu{constructor(t,e,i,s,r,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,a,o,l,c)}set(t,e,i,s,r,a,o,l,c){let u=this.elements;return u[0]=t,u[1]=s,u[2]=o,u[3]=e,u[4]=r,u[5]=l,u[6]=i,u[7]=a,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,a=i[0],o=i[3],l=i[6],c=i[1],u=i[4],h=i[7],f=i[2],d=i[5],p=i[8],v=s[0],m=s[3],g=s[6],_=s[1],E=s[4],b=s[7],C=s[2],A=s[5],x=s[8];return r[0]=a*v+o*_+l*C,r[3]=a*m+o*E+l*A,r[6]=a*g+o*b+l*x,r[1]=c*v+u*_+h*C,r[4]=c*m+u*E+h*A,r[7]=c*g+u*b+h*x,r[2]=f*v+d*_+p*C,r[5]=f*m+d*E+p*A,r[8]=f*g+d*b+p*x,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],u=t[8];return e*a*u-e*o*c-i*r*u+i*o*l+s*r*c-s*a*l}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],u=t[8],h=u*a-o*c,f=o*l-u*r,d=c*r-a*l,p=e*h+i*f+s*d;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let v=1/p;return t[0]=h*v,t[1]=(s*c-u*i)*v,t[2]=(o*i-s*a)*v,t[3]=f*v,t[4]=(u*e-s*l)*v,t[5]=(s*r-o*e)*v,t[6]=d*v,t[7]=(i*l-c*e)*v,t[8]=(a*e-i*r)*v,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,s,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(i*l,i*c,-i*(l*a+c*o)+a+t,-s*c,s*l,-s*(-c*a+l*o)+o+e,0,0,1),this}scale(t,e){return ai("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Rc.makeScale(t,e)),this}rotate(t){return ai("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Rc.makeRotation(-t)),this}translate(t,e){return ai("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Rc.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<9;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}};Uu.prototype.isMatrix3=!0;var Ht=Uu,Rc=new Ht,ff=new Ht().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),df=new Ht().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function fg(){let n={enabled:!0,workingColorSpace:Rr,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===ce&&(s.r=Ei(s.r),s.g=Ei(s.g),s.b=Ei(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===ce&&(s.r=Zs(s.r),s.g=Zs(s.g),s.b=Zs(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Di?Cr:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[Rr]:{primaries:t,whitePoint:i,transfer:Cr,toXYZ:ff,fromXYZ:df,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Xe},outputColorSpaceConfig:{drawingBufferColorSpace:Xe}},[Xe]:{primaries:t,whitePoint:i,transfer:ce,toXYZ:ff,fromXYZ:df,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Xe}}}),n}var ie=fg();function Ei(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function Zs(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var Ns,Ao=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement=="undefined")return t.src;let i;if(t instanceof HTMLCanvasElement)i=t;else{Ns===void 0&&(Ns=Ir("canvas")),Ns.width=t.width,Ns.height=t.height;let s=Ns.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),i=Ns}return i.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement!="undefined"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement!="undefined"&&t instanceof HTMLCanvasElement||typeof ImageBitmap!="undefined"&&t instanceof ImageBitmap){let e=Ir("canvas");e.width=t.width,e.height=t.height;let i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);let s=i.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=Ei(r[a]/255)*255;return i.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(Ei(e[i]/255)*255):e[i]=Ei(e[i]);return{data:e,width:t.width,height:t.height}}else return Vt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},dg=0,Qs=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:dg++}),this.uuid=aa(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement!="undefined"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame!="undefined"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(Cc(s[a].image)):r.push(Cc(s[a]))}else r=Cc(s);i.url=r}return e||(t.images[this.uuid]=i),i}};function Cc(n){return typeof HTMLImageElement!="undefined"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement!="undefined"&&n instanceof HTMLCanvasElement||typeof ImageBitmap!="undefined"&&n instanceof ImageBitmap?Ao.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(Vt("Texture: Unable to serialize Texture."),{})}var pg=0,Ic=new W,rn=class n extends li{constructor(t=n.DEFAULT_IMAGE,e=n.DEFAULT_MAPPING,i=ri,s=ri,r=sn,a=_s,o=Zn,l=hn,c=n.DEFAULT_ANISOTROPY,u=Di){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:pg++}),this.uuid=aa(),this.name="",this.source=new Qs(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new jt(0,0),this.repeat=new jt(1,1),this.center=new jt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ht,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Ic).x}get height(){return this.source.getSize(Ic).y}get depth(){return this.source.getSize(Ic).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let i=t[e];if(i===void 0){Vt(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Vt(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==gu)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Mo:t.x=t.x-Math.floor(t.x);break;case ri:t.x=t.x<0?0:1;break;case bo:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Mo:t.y=t.y-Math.floor(t.y);break;case ri:t.y=t.y<0?0:1;break;case bo:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};rn.DEFAULT_IMAGE=null;rn.DEFAULT_MAPPING=gu;rn.DEFAULT_ANISOTROPY=1;var Fu=class Fu{constructor(t=0,e=0,i=0,s=1){this.x=t,this.y=e,this.z=i,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,s){return this.x=t,this.y=e,this.z=i,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*i+a[8]*s+a[12]*r,this.y=a[1]*e+a[5]*i+a[9]*s+a[13]*r,this.z=a[2]*e+a[6]*i+a[10]*s+a[14]*r,this.w=a[3]*e+a[7]*i+a[11]*s+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){let e=se(t.w,-1,1);this.w=2*Math.acos(e);let i=Math.sqrt(1-e*e);return i<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/i,this.y=t.y/i,this.z=t.z/i),this}setAxisAngleFromRotationMatrix(t){let e,i,s,r,l=t.elements,c=l[0],u=l[4],h=l[8],f=l[1],d=l[5],p=l[9],v=l[2],m=l[6],g=l[10];if(Math.abs(u-f)<.01&&Math.abs(h-v)<.01&&Math.abs(p-m)<.01){if(Math.abs(u+f)<.1&&Math.abs(h+v)<.1&&Math.abs(p+m)<.1&&Math.abs(c+d+g-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let E=(c+1)/2,b=(d+1)/2,C=(g+1)/2,A=(u+f)/4,x=(h+v)/4,T=(p+m)/4;return E>b&&E>C?E<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(E),s=A/i,r=x/i):b>C?b<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(b),i=A/s,r=T/s):C<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(C),i=x/r,s=T/r),this.set(i,s,r,e),this}let _=Math.sqrt((m-p)*(m-p)+(h-v)*(h-v)+(f-u)*(f-u));return Math.abs(_)<.001&&(_=1),this.x=(m-p)/_,this.y=(h-v)/_,this.z=(f-u)/_,this.w=Math.acos((c+d+g-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=se(this.x,t.x,e.x),this.y=se(this.y,t.y,e.y),this.z=se(this.z,t.z,e.z),this.w=se(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=se(this.x,t,e),this.y=se(this.y,t,e),this.z=se(this.z,t,e),this.w=se(this.w,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(se(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};Fu.prototype.isVector4=!0;var ge=Fu,To=class extends li{constructor(t=1,e=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:sn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=i.depth,this.scissor=new ge(0,0,t,e),this.scissorTest=!1,this.viewport=new ge(0,0,t,e),this.textures=[];let s=i.count;for(let r=0;r<s;r++)this.textures[r]=new rn({width:t,height:e,depth:i.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:sn,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,i=1){if(this.width!==t||this.height!==e||this.depth!==i){this.width=t,this.height=e,this.depth=i;for(let r=0,a=this.textures.length;r<a;r++){let o=this.textures[r],l=o.images?o.images[0]:o.image;l.width=t,l.height=e,l.depth=i,o.isData3DTexture!==!0&&(o.isArrayTexture=l.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=t,s.image.height=e,s.image.depth=i),this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,i=t.textures.length;e<i;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new Qs(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},mn=class extends To{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}},Pr=class extends rn{constructor(t=null,e=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=Te,this.minFilter=Te,this.wrapR=ri,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var Eo=class extends rn{constructor(t=null,e=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=Te,this.minFilter=Te,this.wrapR=ri,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var Xo=class Xo{constructor(t,e,i,s,r,a,o,l,c,u,h,f,d,p,v,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,a,o,l,c,u,h,f,d,p,v,m)}set(t,e,i,s,r,a,o,l,c,u,h,f,d,p,v,m){let g=this.elements;return g[0]=t,g[4]=e,g[8]=i,g[12]=s,g[1]=r,g[5]=a,g[9]=o,g[13]=l,g[2]=c,g[6]=u,g[10]=h,g[14]=f,g[3]=d,g[7]=p,g[11]=v,g[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Xo().fromArray(this.elements)}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){let e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),i.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,i=t.elements,s=1/Us.setFromMatrixColumn(t,0).length(),r=1/Us.setFromMatrixColumn(t,1).length(),a=1/Us.setFromMatrixColumn(t,2).length();return e[0]=i[0]*s,e[1]=i[1]*s,e[2]=i[2]*s,e[3]=0,e[4]=i[4]*r,e[5]=i[5]*r,e[6]=i[6]*r,e[7]=0,e[8]=i[8]*a,e[9]=i[9]*a,e[10]=i[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,i=t.x,s=t.y,r=t.z,a=Math.cos(i),o=Math.sin(i),l=Math.cos(s),c=Math.sin(s),u=Math.cos(r),h=Math.sin(r);if(t.order==="XYZ"){let f=a*u,d=a*h,p=o*u,v=o*h;e[0]=l*u,e[4]=-l*h,e[8]=c,e[1]=d+p*c,e[5]=f-v*c,e[9]=-o*l,e[2]=v-f*c,e[6]=p+d*c,e[10]=a*l}else if(t.order==="YXZ"){let f=l*u,d=l*h,p=c*u,v=c*h;e[0]=f+v*o,e[4]=p*o-d,e[8]=a*c,e[1]=a*h,e[5]=a*u,e[9]=-o,e[2]=d*o-p,e[6]=v+f*o,e[10]=a*l}else if(t.order==="ZXY"){let f=l*u,d=l*h,p=c*u,v=c*h;e[0]=f-v*o,e[4]=-a*h,e[8]=p+d*o,e[1]=d+p*o,e[5]=a*u,e[9]=v-f*o,e[2]=-a*c,e[6]=o,e[10]=a*l}else if(t.order==="ZYX"){let f=a*u,d=a*h,p=o*u,v=o*h;e[0]=l*u,e[4]=p*c-d,e[8]=f*c+v,e[1]=l*h,e[5]=v*c+f,e[9]=d*c-p,e[2]=-c,e[6]=o*l,e[10]=a*l}else if(t.order==="YZX"){let f=a*l,d=a*c,p=o*l,v=o*c;e[0]=l*u,e[4]=v-f*h,e[8]=p*h+d,e[1]=h,e[5]=a*u,e[9]=-o*u,e[2]=-c*u,e[6]=d*h+p,e[10]=f-v*h}else if(t.order==="XZY"){let f=a*l,d=a*c,p=o*l,v=o*c;e[0]=l*u,e[4]=-h,e[8]=c*u,e[1]=f*h+v,e[5]=a*u,e[9]=d*h-p,e[2]=p*h-d,e[6]=o*u,e[10]=v*h+f}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(mg,t,gg)}lookAt(t,e,i){let s=this.elements;return dn.subVectors(t,e),dn.lengthSq()===0&&(dn.z=1),dn.normalize(),Bi.crossVectors(i,dn),Bi.lengthSq()===0&&(Math.abs(i.z)===1?dn.x+=1e-4:dn.z+=1e-4,dn.normalize(),Bi.crossVectors(i,dn)),Bi.normalize(),Fa.crossVectors(dn,Bi),s[0]=Bi.x,s[4]=Fa.x,s[8]=dn.x,s[1]=Bi.y,s[5]=Fa.y,s[9]=dn.y,s[2]=Bi.z,s[6]=Fa.z,s[10]=dn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,a=i[0],o=i[4],l=i[8],c=i[12],u=i[1],h=i[5],f=i[9],d=i[13],p=i[2],v=i[6],m=i[10],g=i[14],_=i[3],E=i[7],b=i[11],C=i[15],A=s[0],x=s[4],T=s[8],N=s[12],R=s[1],F=s[5],L=s[9],k=s[13],O=s[2],H=s[6],Z=s[10],z=s[14],J=s[3],X=s[7],K=s[11],dt=s[15];return r[0]=a*A+o*R+l*O+c*J,r[4]=a*x+o*F+l*H+c*X,r[8]=a*T+o*L+l*Z+c*K,r[12]=a*N+o*k+l*z+c*dt,r[1]=u*A+h*R+f*O+d*J,r[5]=u*x+h*F+f*H+d*X,r[9]=u*T+h*L+f*Z+d*K,r[13]=u*N+h*k+f*z+d*dt,r[2]=p*A+v*R+m*O+g*J,r[6]=p*x+v*F+m*H+g*X,r[10]=p*T+v*L+m*Z+g*K,r[14]=p*N+v*k+m*z+g*dt,r[3]=_*A+E*R+b*O+C*J,r[7]=_*x+E*F+b*H+C*X,r[11]=_*T+E*L+b*Z+C*K,r[15]=_*N+E*k+b*z+C*dt,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[4],s=t[8],r=t[12],a=t[1],o=t[5],l=t[9],c=t[13],u=t[2],h=t[6],f=t[10],d=t[14],p=t[3],v=t[7],m=t[11],g=t[15],_=l*d-c*f,E=o*d-c*h,b=o*f-l*h,C=a*d-c*u,A=a*f-l*u,x=a*h-o*u;return e*(v*_-m*E+g*b)-i*(p*_-m*C+g*A)+s*(p*E-v*C+g*x)-r*(p*b-v*A+m*x)}determinantAffine(){let t=this.elements,e=t[0],i=t[4],s=t[8],r=t[1],a=t[5],o=t[9],l=t[2],c=t[6],u=t[10];return e*(a*u-o*c)-i*(r*u-o*l)+s*(r*c-a*l)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=i),this}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],u=t[8],h=t[9],f=t[10],d=t[11],p=t[12],v=t[13],m=t[14],g=t[15],_=e*o-i*a,E=e*l-s*a,b=e*c-r*a,C=i*l-s*o,A=i*c-r*o,x=s*c-r*l,T=u*v-h*p,N=u*m-f*p,R=u*g-d*p,F=h*m-f*v,L=h*g-d*v,k=f*g-d*m,O=_*k-E*L+b*F+C*R-A*N+x*T;if(O===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let H=1/O;return t[0]=(o*k-l*L+c*F)*H,t[1]=(s*L-i*k-r*F)*H,t[2]=(v*x-m*A+g*C)*H,t[3]=(f*A-h*x-d*C)*H,t[4]=(l*R-a*k-c*N)*H,t[5]=(e*k-s*R+r*N)*H,t[6]=(m*b-p*x-g*E)*H,t[7]=(u*x-f*b+d*E)*H,t[8]=(a*L-o*R+c*T)*H,t[9]=(i*R-e*L-r*T)*H,t[10]=(p*A-v*b+g*_)*H,t[11]=(h*b-u*A-d*_)*H,t[12]=(o*N-a*F-l*T)*H,t[13]=(e*F-i*N+s*T)*H,t[14]=(v*E-p*C-m*_)*H,t[15]=(u*C-h*E+f*_)*H,this}scale(t){let e=this.elements,i=t.x,s=t.y,r=t.z;return e[0]*=i,e[4]*=s,e[8]*=r,e[1]*=i,e[5]*=s,e[9]*=r,e[2]*=i,e[6]*=s,e[10]*=r,e[3]*=i,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,s))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let i=Math.cos(e),s=Math.sin(e),r=1-i,a=t.x,o=t.y,l=t.z,c=r*a,u=r*o;return this.set(c*a+i,c*o-s*l,c*l+s*o,0,c*o+s*l,u*o+i,u*l-s*a,0,c*l-s*o,u*l+s*a,r*l*l+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,s,r,a){return this.set(1,i,r,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,i){let s=this.elements,r=e._x,a=e._y,o=e._z,l=e._w,c=r+r,u=a+a,h=o+o,f=r*c,d=r*u,p=r*h,v=a*u,m=a*h,g=o*h,_=l*c,E=l*u,b=l*h,C=i.x,A=i.y,x=i.z;return s[0]=(1-(v+g))*C,s[1]=(d+b)*C,s[2]=(p-E)*C,s[3]=0,s[4]=(d-b)*A,s[5]=(1-(f+g))*A,s[6]=(m+_)*A,s[7]=0,s[8]=(p+E)*x,s[9]=(m-_)*x,s[10]=(1-(f+v))*x,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,i){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return i.set(1,1,1),e.identity(),this;let a=Us.set(s[0],s[1],s[2]).length(),o=Us.set(s[4],s[5],s[6]).length(),l=Us.set(s[8],s[9],s[10]).length();r<0&&(a=-a),Fn.copy(this);let c=1/a,u=1/o,h=1/l;return Fn.elements[0]*=c,Fn.elements[1]*=c,Fn.elements[2]*=c,Fn.elements[4]*=u,Fn.elements[5]*=u,Fn.elements[6]*=u,Fn.elements[8]*=h,Fn.elements[9]*=h,Fn.elements[10]*=h,e.setFromRotationMatrix(Fn),i.x=a,i.y=o,i.z=l,this}makePerspective(t,e,i,s,r,a,o=wn,l=!1){let c=this.elements,u=2*r/(e-t),h=2*r/(i-s),f=(e+t)/(e-t),d=(i+s)/(i-s),p,v;if(l)p=r/(a-r),v=a*r/(a-r);else if(o===wn)p=-(a+r)/(a-r),v=-2*a*r/(a-r);else if(o===$s)p=-a/(a-r),v=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=u,c[4]=0,c[8]=f,c[12]=0,c[1]=0,c[5]=h,c[9]=d,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=v,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,i,s,r,a,o=wn,l=!1){let c=this.elements,u=2/(e-t),h=2/(i-s),f=-(e+t)/(e-t),d=-(i+s)/(i-s),p,v;if(l)p=1/(a-r),v=a/(a-r);else if(o===wn)p=-2/(a-r),v=-(a+r)/(a-r);else if(o===$s)p=-1/(a-r),v=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=u,c[4]=0,c[8]=0,c[12]=f,c[1]=0,c[5]=h,c[9]=0,c[13]=d,c[2]=0,c[6]=0,c[10]=p,c[14]=v,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<16;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}};Xo.prototype.isMatrix4=!0;var ue=Xo,Us=new W,Fn=new ue,mg=new W(0,0,0),gg=new W(1,1,1),Bi=new W,Fa=new W,dn=new W,pf=new ue,mf=new An,Vn=class n{constructor(t=0,e=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,s=this._order){return this._x=t,this._y=e,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){let s=t.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],u=s[9],h=s[2],f=s[6],d=s[10];switch(e){case"XYZ":this._y=Math.asin(se(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-u,d),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-se(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(o,d),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-h,r),this._z=0);break;case"ZXY":this._x=Math.asin(se(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-h,d),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-se(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(f,d),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(se(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-h,r)):(this._x=0,this._y=Math.atan2(o,d));break;case"XZY":this._z=Math.asin(-se(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-u,d),this._y=0);break;default:Vt("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return pf.makeRotationFromQuaternion(t),this.setFromRotationMatrix(pf,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return mf.setFromEuler(this),this.setFromQuaternion(mf,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Vn.DEFAULT_ORDER="XYZ";var Lr=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},xg=0,gf=new W,Fs=new An,bi=new ue,Oa=new W,Mr=new W,_g=new W,yg=new An,xf=new W(1,0,0),_f=new W(0,1,0),yf=new W(0,0,1),vf={type:"added"},vg={type:"removed"},Os={type:"childadded",child:null},Pc={type:"childremoved",child:null},Lc=!0,kc=!0,he=class n extends li{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:xg++}),this.uuid=aa(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let t=new W,e=new Vn,i=new An,s=new W(1,1,1);function r(){i.setFromEuler(e,!1)}function a(){e.setFromQuaternion(i,void 0,!1)}e._onChange(r),i._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new ue},normalMatrix:{value:new Ht}}),this.matrix=new ue,this.matrixWorld=new ue,this.matrixAutoUpdate=Lc,this.matrixWorldAutoUpdate=kc,this.matrixWorldNeedsUpdate=!1,this.layers=new Lr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Fs.setFromAxisAngle(t,e),this.quaternion.multiply(Fs),this}rotateOnWorldAxis(t,e){return Fs.setFromAxisAngle(t,e),this.quaternion.premultiply(Fs),this}rotateX(t){return this.rotateOnAxis(xf,t)}rotateY(t){return this.rotateOnAxis(_f,t)}rotateZ(t){return this.rotateOnAxis(yf,t)}translateOnAxis(t,e){return gf.copy(t).applyQuaternion(this.quaternion),this.position.add(gf.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(xf,t)}translateY(t){return this.translateOnAxis(_f,t)}translateZ(t){return this.translateOnAxis(yf,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(bi.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?Oa.copy(t):Oa.set(t,e,i);let s=this.parent;this.updateWorldMatrix(!0,!1),Mr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?bi.lookAt(Mr,Oa,this.up):bi.lookAt(Oa,Mr,this.up),this.quaternion.setFromRotationMatrix(bi),s&&(bi.extractRotation(s.matrixWorld),Fs.setFromRotationMatrix(bi),this.quaternion.premultiply(Fs.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(Bt("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(vf),Os.child=t,this.dispatchEvent(Os),Os.child=null):Bt("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(vg),Pc.child=t,this.dispatchEvent(Pc),Pc.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),bi.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),bi.multiply(t.parent.matrixWorld)),t.applyMatrix4(bi),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(vf),Os.child=t,this.dispatchEvent(Os),Os.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,s=this.children.length;i<s;i++){let a=this.children[i].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Mr,t,_g),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Mr,yg,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,i=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*i-r[8]*s,r[13]+=i-r[1]*e-r[5]*i-r[9]*s,r[14]+=s-r[2]*e-r[6]*i-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].updateMatrixWorld(t)}updateWorldMatrix(t,e,i=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(i=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),e===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,i)}return i}toJSON(t){let e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(t))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){let h=l[c];r(t.shapes,h)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(t.materials,this.material[l]));s.material=o}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(t.animations,l))}}if(e){let o=a(t.geometries),l=a(t.materials),c=a(t.textures),u=a(t.images),h=a(t.shapes),f=a(t.skeletons),d=a(t.animations),p=a(t.nodes);o.length>0&&(i.geometries=o),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),u.length>0&&(i.images=u),h.length>0&&(i.shapes=h),f.length>0&&(i.skeletons=f),d.length>0&&(i.animations=d),p.length>0&&(i.nodes=p)}return i.object=s,i;function a(o){let l=[];for(let c in o){let u=o[c];delete u.metadata,l.push(u)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){let s=t.children[i];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return ai('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Lc}static set DEFAULT_MATRIX_AUTO_UPDATE(t){ai('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Lc=t}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return ai('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),kc}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(t){ai('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),kc=t}};he.DEFAULT_UP=new W(0,1,0);var oe=class extends he{constructor(){super(),this.isGroup=!0,this.type="Group"}},Mg={type:"move"},tr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new oe,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new oe,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new W,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new W),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new oe,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new W,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new W,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){a=!0;for(let v of t.hand.values()){let m=e.getJointPose(v,i),g=this._getHandJoint(c,v);m!==null&&(g.matrix.fromArray(m.transform.matrix),g.matrix.decompose(g.position,g.quaternion,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=m.radius),g.visible=m!==null}let u=c.joints["index-finger-tip"],h=c.joints["thumb-tip"],f=u.position.distanceTo(h.position),d=.02,p=.005;c.inputState.pinching&&f>d+p?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&f<=d-p&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,i),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));o!==null&&(s=e.getPose(t.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Mg)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let i=new oe;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}},Sd={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},On={h:0,s:0,l:0},ls={h:0,s:0,l:0};function Dc(n,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?n+(t-n)*6*e:e<1/2?t:e<2/3?n+(t-n)*6*(2/3-e):n}var Pt=class{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Xe){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,ie.colorSpaceToWorking(this,e),this}setRGB(t,e,i,s=ie.workingColorSpace){return this.r=t,this.g=e,this.b=i,ie.colorSpaceToWorking(this,s),this}setHSL(t,e,i,s=ie.workingColorSpace){if(t=cg(t,1),e=se(e,0,1),i=se(i,0,1),e===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+e):i+e-i*e,a=2*i-r;this.r=Dc(a,r,t+1/3),this.g=Dc(a,r,t),this.b=Dc(a,r,t-1/3)}return ie.colorSpaceToWorking(this,s),this}setStyle(t,e=Xe){function i(r){r!==void 0&&parseFloat(r)<1&&Vt("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:Vt("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);Vt("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Xe){let i=Sd[t.toLowerCase()];return i!==void 0?this.setHex(i,e):Vt("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Ei(t.r),this.g=Ei(t.g),this.b=Ei(t.b),this}copyLinearToSRGB(t){return this.r=Zs(t.r),this.g=Zs(t.g),this.b=Zs(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Xe){return ie.workingToColorSpace(Qe.copy(this),t),Math.round(se(Qe.r*255,0,255))*65536+Math.round(se(Qe.g*255,0,255))*256+Math.round(se(Qe.b*255,0,255))}getHexString(t=Xe){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=ie.workingColorSpace){ie.workingToColorSpace(Qe.copy(this),e);let i=Qe.r,s=Qe.g,r=Qe.b,a=Math.max(i,s,r),o=Math.min(i,s,r),l,c,u=(o+a)/2;if(o===a)l=0,c=0;else{let h=a-o;switch(c=u<=.5?h/(a+o):h/(2-a-o),a){case i:l=(s-r)/h+(s<r?6:0);break;case s:l=(r-i)/h+2;break;case r:l=(i-s)/h+4;break}l/=6}return t.h=l,t.s=c,t.l=u,t}getRGB(t,e=ie.workingColorSpace){return ie.workingToColorSpace(Qe.copy(this),e),t.r=Qe.r,t.g=Qe.g,t.b=Qe.b,t}getStyle(t=Xe){ie.workingToColorSpace(Qe.copy(this),t);let e=Qe.r,i=Qe.g,s=Qe.b;return t!==Xe?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(t,e,i){return this.getHSL(On),this.setHSL(On.h+t,On.s+e,On.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(On),t.getHSL(ls),On.s===0&&(On.h=ls.h),ls.s===0&&(ls.h=On.h);let i=Tc(On.h,ls.h,e),s=Tc(On.s,ls.s,e),r=Tc(On.l,ls.l,e);return this.setHSL(i,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,i=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*i+r[6]*s,this.g=r[1]*e+r[4]*i+r[7]*s,this.b=r[2]*e+r[5]*i+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Qe=new Pt;Pt.NAMES=Sd;var kr=class n{constructor(t,e=1,i=1e3){this.isFog=!0,this.name="",this.color=new Pt(t),this.near=e,this.far=i}clone(){return new n(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},Dr=class extends he{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Vn,this.environmentIntensity=1,this.environmentRotation=new Vn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},zn=new W,Si=new W,Nc=new W,wi=new W,zs=new W,Bs=new W,Mf=new W,Uc=new W,Fc=new W,Oc=new W,zc=new ge,Bc=new ge,Gc=new ge,Nr=class n{constructor(t=new W,e=new W,i=new W){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,s){s.subVectors(i,e),zn.subVectors(t,e),s.cross(zn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,i,s,r){zn.subVectors(s,e),Si.subVectors(i,e),Nc.subVectors(t,e);let a=zn.dot(zn),o=zn.dot(Si),l=zn.dot(Nc),c=Si.dot(Si),u=Si.dot(Nc),h=a*c-o*o;if(h===0)return r.set(0,0,0),null;let f=1/h,d=(c*l-o*u)*f,p=(a*u-o*l)*f;return r.set(1-d-p,p,d)}static containsPoint(t,e,i,s){return this.getBarycoord(t,e,i,s,wi)===null?!1:wi.x>=0&&wi.y>=0&&wi.x+wi.y<=1}static getInterpolation(t,e,i,s,r,a,o,l){return this.getBarycoord(t,e,i,s,wi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,wi.x),l.addScaledVector(a,wi.y),l.addScaledVector(o,wi.z),l)}static getInterpolatedAttribute(t,e,i,s,r,a){return zc.setScalar(0),Bc.setScalar(0),Gc.setScalar(0),zc.fromBufferAttribute(t,e),Bc.fromBufferAttribute(t,i),Gc.fromBufferAttribute(t,s),a.setScalar(0),a.addScaledVector(zc,r.x),a.addScaledVector(Bc,r.y),a.addScaledVector(Gc,r.z),a}static isFrontFacing(t,e,i,s){return zn.subVectors(i,e),Si.subVectors(t,e),zn.cross(Si).dot(s)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,s){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,i,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return zn.subVectors(this.c,this.b),Si.subVectors(this.a,this.b),zn.cross(Si).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return n.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return n.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,i,s,r){return n.getInterpolation(t,this.a,this.b,this.c,e,i,s,r)}containsPoint(t){return n.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return n.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let i=this.a,s=this.b,r=this.c,a,o;zs.subVectors(s,i),Bs.subVectors(r,i),Uc.subVectors(t,i);let l=zs.dot(Uc),c=Bs.dot(Uc);if(l<=0&&c<=0)return e.copy(i);Fc.subVectors(t,s);let u=zs.dot(Fc),h=Bs.dot(Fc);if(u>=0&&h<=u)return e.copy(s);let f=l*h-u*c;if(f<=0&&l>=0&&u<=0&&l-u>0)return a=l/(l-u),e.copy(i).addScaledVector(zs,a);Oc.subVectors(t,r);let d=zs.dot(Oc),p=Bs.dot(Oc);if(p>=0&&d<=p)return e.copy(r);let v=d*c-l*p;if(v<=0&&c>=0&&p<=0)return o=c/(c-p),e.copy(i).addScaledVector(Bs,o);let m=u*p-d*h;if(m<=0&&h-u>=0&&d-p>=0)return Mf.subVectors(r,s),o=(h-u)/(h-u+(d-p)),e.copy(s).addScaledVector(Mf,o);let g=1/(m+v+f);return a=v*g,o=f*g,e.copy(i).addScaledVector(zs,a).addScaledVector(Bs,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},ci=class{constructor(t=new W(1/0,1/0,1/0),e=new W(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(Bn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(Bn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let i=Bn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let i=t.geometry;if(i!==void 0){let r=i.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,Bn):Bn.fromBufferAttribute(r,a),Bn.applyMatrix4(t.matrixWorld),this.expandByPoint(Bn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),za.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),za.copy(i.boundingBox)),za.applyMatrix4(t.matrixWorld),this.union(za)}let s=t.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return t.isEmpty()?!1:(this.clampPoint(t.center,Bn),Bn.distanceToSquared(t.center)<=t.radius*t.radius)}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty()||(this.getCenter(br),Ba.subVectors(this.max,br),Gs.subVectors(t.a,br),Vs.subVectors(t.b,br),Hs.subVectors(t.c,br),!Vc(bg,Gs,Vs,Hs,Ba)))return!1;Gi.subVectors(Vs,Gs),Vi.subVectors(Hs,Vs),cs.subVectors(Gs,Hs);let e=[0,-Gi.z,Gi.y,0,-Vi.z,Vi.y,0,-cs.z,cs.y,Gi.z,0,-Gi.x,Vi.z,0,-Vi.x,cs.z,0,-cs.x,-Gi.y,Gi.x,0,-Vi.y,Vi.x,0,-cs.y,cs.x,0];return Vc(e,Gs,Vs,Hs,Ba)?(Ga.crossVectors(Gi,Vi),e=[Ga.x,Ga.y,Ga.z],Vc(e,Gs,Vs,Hs,Ba)):!1}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Bn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Bn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Ai[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Ai[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Ai[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Ai[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Ai[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Ai[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Ai[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Ai[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Ai),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},Ai=[new W,new W,new W,new W,new W,new W,new W,new W],Bn=new W,za=new ci,Gs=new W,Vs=new W,Hs=new W,Gi=new W,Vi=new W,cs=new W,br=new W,Ba=new W,Ga=new W,us=new W,bg=[1,0,0,0,1,0,0,0,1];function Vc(n,t,e,i,s){for(let r=0,a=n.length-3;r<=a;r+=3){us.fromArray(n,r);let o=s.x*Math.abs(us.x)+s.y*Math.abs(us.y)+s.z*Math.abs(us.z),l=t.dot(us),c=e.dot(us),u=i.dot(us);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>o)return!1}return!0}var Ie=new W,Va=new jt,Sg=0,cn=class extends li{constructor(t,e,i=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Sg++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=_d,this.updateRanges=[],this.gpuType=xn,this.version=0,this._normalizationScale=t!==void 0?Cu(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[i+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)Va.fromBufferAttribute(this,e),Va.applyMatrix3(t),this.setXY(e,Va.x,Va.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)Ie.fromBufferAttribute(this,e),Ie.applyMatrix3(t),this.setXYZ(e,Ie.x,Ie.y,Ie.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)Ie.fromBufferAttribute(this,e),Ie.applyMatrix4(t),this.setXYZ(e,Ie.x,Ie.y,Ie.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)Ie.fromBufferAttribute(this,e),Ie.applyNormalMatrix(t),this.setXYZ(e,Ie.x,Ie.y,Ie.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)Ie.fromBufferAttribute(this,e),Ie.transformDirection(t),this.setXYZ(e,Ie.x,Ie.y,Ie.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=this._denormalize(i)),i}setComponent(t,e,i){return this.normalized&&(i=this._normalize(i)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this}setXYZW(t,e,i,s,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):ug(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):hg(t,this.array)}},Ur=class extends cn{constructor(t,e,i){super(new Int8Array(t),e,i)}};var ds=class extends cn{constructor(t,e,i){super(new Uint16Array(t),e,i)}};var Fr=class extends cn{constructor(t,e,i){super(new Uint32Array(t),e,i)}};var Xt=class extends cn{constructor(t,e,i){super(new Float32Array(t),e,i)}},wg=new ci,Sr=new W,Hc=new W,Ri=class{constructor(t=new W,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let i=this.center;e!==void 0?i.copy(e):wg.setFromPoints(t).getCenter(i);let s=0;for(let r=0,a=t.length;r<a;r++)s=Math.max(s,i.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return this.radius>=0&&t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){if(this.isEmpty()||t.isEmpty())return!1;let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Sr.subVectors(t,this.center);let e=Sr.lengthSq();if(e>this.radius*this.radius){let i=Math.sqrt(e),s=(i-this.radius)*.5;this.center.addScaledVector(Sr,s/i),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Hc.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Sr.copy(t.center).add(Hc)),this.expandByPoint(Sr.copy(t.center).sub(Hc))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},Ag=0,Sn=new ue,Wc=new he,Ws=new W,pn=new ci,wr=new ci,ii=new W,Ha=new W,Wa=new W,ve=class n extends li{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Ag++}),this.uuid=aa(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(ag(t)?Fr:ds)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new Ht().getNormalMatrix(t);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return Sn.makeRotationFromQuaternion(t),this.applyMatrix4(Sn),this}rotateX(t){return Sn.makeRotationX(t),this.applyMatrix4(Sn),this}rotateY(t){return Sn.makeRotationY(t),this.applyMatrix4(Sn),this}rotateZ(t){return Sn.makeRotationZ(t),this.applyMatrix4(Sn),this}translate(t,e,i){return Sn.makeTranslation(t,e,i),this.applyMatrix4(Sn),this}scale(t,e,i){return Sn.makeScale(t,e,i),this.applyMatrix4(Sn),this}lookAt(t){return Wc.lookAt(t),Wc.updateMatrix(),this.applyMatrix4(Wc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ws).negate(),this.translate(Ws.x,Ws.y,Ws.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let i=[];for(let s=0,r=t.length;s<r;s++){let a=t[s];i.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Xt(i,3))}else{let i=Math.min(t.length,e.count);for(let s=0;s<i;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&Vt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ci);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Bt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new W(-1/0,-1/0,-1/0),new W(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,s=e.length;i<s;i++){let r=e[i];pn.setFromBufferAttribute(r),this.morphTargetsRelative?(Ha.addVectors(this.boundingBox.min,pn.min),Wa.addVectors(this.boundingBox.max,pn.max),this.boundingBox.expandByPoint(Ha),this.boundingBox.expandByPoint(Wa)):(this.boundingBox.expandByPoint(pn.min),this.boundingBox.expandByPoint(pn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Bt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Ri);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Bt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new W,1/0);return}if(t){let i=this.boundingSphere.center;if(pn.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let o=e[r];wr.setFromBufferAttribute(o),this.morphTargetsRelative?(Ha.addVectors(pn.min,wr.min),Wa.addVectors(pn.max,wr.max),pn.expandByPoint(Ha),pn.expandByPoint(Wa)):(pn.expandByPoint(wr.min),pn.expandByPoint(wr.max))}pn.getCenter(i);let s=0;for(let r=0,a=t.count;r<a;r++)ii.fromBufferAttribute(t,r),s=Math.max(s,i.distanceToSquared(ii));if(e)for(let r=0,a=e.length;r<a;r++){let o=e[r],l=this.morphTargetsRelative;for(let c=0,u=o.count;c<u;c++)ii.fromBufferAttribute(o,c),l&&(Ws.fromBufferAttribute(t,c),ii.add(Ws)),s=Math.max(s,i.distanceToSquared(ii))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&Bt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){Bt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=e.position,s=e.normal,r=e.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==i.count)&&(a=new cn(new Float32Array(4*i.count),4),this.setAttribute("tangent",a));let o=[],l=[],c=new Uint8Array(i.count);for(let N=0;N<i.count;N++)o[N]=new W,l[N]=new W;let u=new W,h=new W,f=new W,d=new jt,p=new jt,v=new jt,m=new W,g=new W;function _(N,R,F){c[N]=c[R]=c[F]=1,u.fromBufferAttribute(i,N),h.fromBufferAttribute(i,R),f.fromBufferAttribute(i,F),d.fromBufferAttribute(r,N),p.fromBufferAttribute(r,R),v.fromBufferAttribute(r,F),h.sub(u),f.sub(u),p.sub(d),v.sub(d);let L=1/(p.x*v.y-v.x*p.y);isFinite(L)&&(m.copy(h).multiplyScalar(v.y).addScaledVector(f,-p.y).multiplyScalar(L),g.copy(f).multiplyScalar(p.x).addScaledVector(h,-v.x).multiplyScalar(L),o[N].add(m),o[R].add(m),o[F].add(m),l[N].add(g),l[R].add(g),l[F].add(g))}let E=this.groups;E.length===0&&(E=[{start:0,count:t.count}]);for(let N=0,R=E.length;N<R;++N){let F=E[N],L=F.start,k=F.count;for(let O=L,H=Math.min(t.count,L+k);O<H;O+=3)_(t.getX(O+0),t.getX(O+1),t.getX(O+2))}let b=new W,C=new W,A=new W,x=new W;function T(N){A.fromBufferAttribute(s,N),x.copy(A);let R=o[N];b.copy(R),b.sub(A.multiplyScalar(A.dot(R))).normalize(),b.lengthSq()===0&&(Math.abs(x.x)<.9?b.set(1,0,0):b.set(0,1,0),b.crossVectors(x,b).normalize()),C.crossVectors(x,R);let L=C.dot(l[N])<0?-1:1;a.setXYZW(N,b.x,b.y,b.z,L)}for(let N=0,R=i.count;N<R;++N)c[N]&&T(N);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==e.count)i=new cn(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let f=0,d=i.count;f<d;f++)i.setXYZ(f,0,0,0);let s=new W,r=new W,a=new W,o=new W,l=new W,c=new W,u=new W,h=new W;if(t)for(let f=0,d=t.count;f<d;f+=3){let p=t.getX(f+0),v=t.getX(f+1),m=t.getX(f+2);s.fromBufferAttribute(e,p),r.fromBufferAttribute(e,v),a.fromBufferAttribute(e,m),u.subVectors(a,r),h.subVectors(s,r),u.cross(h),o.fromBufferAttribute(i,p),l.fromBufferAttribute(i,v),c.fromBufferAttribute(i,m),o.add(u),l.add(u),c.add(u),i.setXYZ(p,o.x,o.y,o.z),i.setXYZ(v,l.x,l.y,l.z),i.setXYZ(m,c.x,c.y,c.z)}else for(let f=0,d=e.count;f<d;f+=3)s.fromBufferAttribute(e,f+0),r.fromBufferAttribute(e,f+1),a.fromBufferAttribute(e,f+2),u.subVectors(a,r),h.subVectors(s,r),u.cross(h),i.setXYZ(f+0,u.x,u.y,u.z),i.setXYZ(f+1,u.x,u.y,u.z),i.setXYZ(f+2,u.x,u.y,u.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)ii.fromBufferAttribute(t,e),ii.normalize(),t.setXYZ(e,ii.x,ii.y,ii.z)}toNonIndexed(){function t(o,l){let c=o.array,u=o.itemSize,h=o.normalized,f=new c.constructor(l.length*u),d=0,p=0;for(let v=0,m=l.length;v<m;v++){o.isInterleavedBufferAttribute?d=l[v]*o.data.stride+o.offset:d=l[v]*u;for(let g=0;g<u;g++)f[p++]=c[d++]}return new cn(f,u,h)}if(this.index===null)return Vt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new n,i=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=t(l,i);e.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let u=0,h=c.length;u<h;u++){let f=c[u],d=t(f,i);l.push(d)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let i=this.attributes;for(let l in i){let c=i[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],u=[];for(let h=0,f=c.length;h<f;h++){let d=c[h];u.push(d.toJSON(t.data))}u.length>0&&(s[l]=u,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let i=t.index;i!==null&&this.setIndex(i.clone());let s=t.attributes;for(let c in s){let u=s[c];this.setAttribute(c,u.clone(e))}let r=t.morphAttributes;for(let c in r){let u=[],h=r[c];for(let f=0,d=h.length;f<d;f++)u.push(h[f].clone(e));this.morphAttributes[c]=u}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let c=0,u=a.length;c<u;c++){let h=a[c];this.addGroup(h.start,h.count,h.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var Xc=new W,Tg=new W,Eg=new Ht,Gn=class{constructor(t=new W(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,s){return this.normal.set(t,e,i),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){let s=Xc.subVectors(i,e).cross(Tg.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,i=!0){let s=t.delta(Xc),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let a=-(t.start.dot(this.normal)+this.constant)/r;return i===!0&&(a<0||a>1)?null:e.copy(t.start).addScaledVector(s,a)}intersectsLine(t){let e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let i=e||Eg.getNormalMatrix(t),s=this.coplanarPoint(Xc).applyMatrix4(t),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},Rg=0,Ci=class extends li{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Rg++}),this.uuid=aa(),this.name="",this.type="Material",this.blending=ir,this.side=Ji,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=ou,this.blendDst=lu,this.blendEquation=xs,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Pt(0,0,0),this.blendAlpha=0,this.depthFunc=Js,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=fd,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=fo,this.stencilZFail=fo,this.stencilZPass=fo,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let i=t[e];if(i===void 0){Vt(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Vt(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector2&&i&&i.isVector2||s&&s.isEuler&&i&&i.isEuler||s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(e){let r=s(t.textures),a=s(t.images);r.length>0&&(i.textures=r),a.length>0&&(i.images=a)}return i}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new Pt().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance===null?1/0:t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(i=>new Gn().fromJSON(i))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let i=t.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new jt().fromArray(i)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new jt().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,i=null;if(e!==null){let s=e.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=e[r].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}};var Ti=new W,qc=new W,Xa=new W,qa=new W,Or=class{constructor(t=new W,e=new W(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Ti)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Ti.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Ti.copy(this.origin).addScaledVector(this.direction,e),Ti.distanceToSquared(t))}distanceSqToSegment(t,e,i,s){qc.copy(t).add(e).multiplyScalar(.5),Xa.copy(e).sub(t).normalize(),qa.copy(this.origin).sub(qc);let r=t.distanceTo(e)*.5,a=-this.direction.dot(Xa),o=qa.dot(this.direction),l=-qa.dot(Xa),c=qa.lengthSq(),u=Math.abs(1-a*a),h,f,d,p;if(u>0)if(h=a*l-o,f=a*o-l,p=r*u,h>=0)if(f>=-p)if(f<=p){let v=1/u;h*=v,f*=v,d=h*(h+a*f+2*o)+f*(a*h+f+2*l)+c}else f=r,h=Math.max(0,-(a*f+o)),d=-h*h+f*(f+2*l)+c;else f=-r,h=Math.max(0,-(a*f+o)),d=-h*h+f*(f+2*l)+c;else f<=-p?(h=Math.max(0,-(-a*r+o)),f=h>0?-r:Math.min(Math.max(-r,-l),r),d=-h*h+f*(f+2*l)+c):f<=p?(h=0,f=Math.min(Math.max(-r,-l),r),d=f*(f+2*l)+c):(h=Math.max(0,-(a*r+o)),f=h>0?r:Math.min(Math.max(-r,-l),r),d=-h*h+f*(f+2*l)+c);else f=a>0?-r:r,h=Math.max(0,-(a*f+o)),d=-h*h+f*(f+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,h),s&&s.copy(qc).addScaledVector(Xa,f),d}intersectSphere(t,e){if(t.radius<0)return null;Ti.subVectors(t.center,this.origin);let i=Ti.dot(this.direction),s=Ti.dot(Ti)-i*i,r=t.radius*t.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=i-a,l=i+a;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){let i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,s,r,a,o,l,c=1/this.direction.x,u=1/this.direction.y,h=1/this.direction.z,f=this.origin;return c>=0?(i=(t.min.x-f.x)*c,s=(t.max.x-f.x)*c):(i=(t.max.x-f.x)*c,s=(t.min.x-f.x)*c),u>=0?(r=(t.min.y-f.y)*u,a=(t.max.y-f.y)*u):(r=(t.max.y-f.y)*u,a=(t.min.y-f.y)*u),i>a||r>s||((r>i||isNaN(i))&&(i=r),(a<s||isNaN(s))&&(s=a),h>=0?(o=(t.min.z-f.z)*h,l=(t.max.z-f.z)*h):(o=(t.max.z-f.z)*h,l=(t.min.z-f.z)*h),i>l||o>s)||((o>i||i!==i)&&(i=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(i>=0?i:s,e)}intersectsBox(t){return this.intersectBox(t,Ti)!==null}intersectTriangle(t,e,i,s,r){let a=this.origin,o=this.direction,l=o.x,c=o.y,u=o.z,h=t.x-a.x,f=t.y-a.y,d=t.z-a.z,p=e.x-a.x,v=e.y-a.y,m=e.z-a.z,g=i.x-a.x,_=i.y-a.y,E=i.z-a.z,b=Math.abs(l),C=Math.abs(c),A=Math.abs(u),x,T,N,R,F,L,k,O,H,Z,z,J;if(b>=C&&b>=A?(N=l,L=h,H=p,J=g,l>=0?(x=c,T=u,R=f,F=d,k=v,O=m,Z=_,z=E):(x=u,T=c,R=d,F=f,k=m,O=v,Z=E,z=_)):C>=A?(N=c,L=f,H=v,J=_,c>=0?(x=u,T=l,R=d,F=h,k=m,O=p,Z=E,z=g):(x=l,T=u,R=h,F=d,k=p,O=m,Z=g,z=E)):(N=u,L=d,H=m,J=E,u>=0?(x=l,T=c,R=h,F=f,k=p,O=v,Z=g,z=_):(x=c,T=l,R=f,F=h,k=v,O=p,Z=_,z=g)),N===0)return null;let X=x/N,K=T/N,dt=1/N,ut=R-X*L,qt=F-K*L,it=k-X*H,G=O-K*H,Q=Z-X*J,at=z-K*J,rt=Q*G-at*it,At=ut*at-qt*Q,Jt=it*qt-G*ut;if(s){if(rt<0||At<0||Jt<0)return null}else if((rt<0||At<0||Jt<0)&&(rt>0||At>0||Jt>0))return null;let It=rt+At+Jt;if(It===0)return null;let re=dt*(rt*L+At*H+Jt*J);return(It>0?re<0:re>0)?null:this.at(re/It,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},xe=class extends Ci{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Pt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Vn,this.combine=qo,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},bf=new ue,hs=new Or,ja=new Ri,Sf=new W,Ya=new W,Za=new W,Ja=new W,wf=new W,Af=new W,Tf=new W,$a=new jt,Ka=new jt,Qa=new jt,jc=new ge,to=new ge,Ef=new W,eo=new W,Nt=class extends he{constructor(t=new ve,e=new xe){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this.count=t.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){return this.getVertexAttribute("position",t,e)}getVertexAttribute(t,e,i){let s=this.geometry,r=s.attributes[t],a=s.morphAttributes[t],o=s.morphTargetsRelative;i.fromBufferAttribute(r,e);let l=this.morphTargetInfluences;if(a&&l){to.setScalar(0);for(let c=0,u=a.length;c<u;c++){let h=l[c];h!==0&&(jc.fromBufferAttribute(a[c],e),o?to.addScaledVector(jc,h):to.addScaledVector(jc.sub(i),h))}i.add(to)}return i}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),ja.copy(i.boundingSphere),ja.applyMatrix4(r),hs.copy(t.ray).recast(t.near),!(ja.containsPoint(hs.origin)===!1&&(hs.intersectSphere(ja,Sf)===null||hs.origin.distanceToSquared(Sf)>(t.far-t.near)**2))&&(bf.copy(r).invert(),hs.copy(t.ray).applyMatrix4(bf),!(i.boundingBox!==null&&hs.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,hs)))}_computeIntersections(t,e,i){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,u=r.attributes.uv1,h=r.attributes.normal,f=r.groups,d=r.drawRange;if(o!==null)if(Array.isArray(a))for(let p=0,v=f.length;p<v;p++){let m=f[p],g=a[m.materialIndex],_=Math.max(m.start,d.start),E=Math.min(o.count,Math.min(m.start+m.count,d.start+d.count));for(let b=_,C=E;b<C;b+=3){let A=o.getX(b),x=o.getX(b+1),T=o.getX(b+2);s=no(this,g,t,i,c,u,h,A,x,T),s&&(s.faceIndex=Math.floor(b/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let p=Math.max(0,d.start),v=Math.min(o.count,d.start+d.count);for(let m=p,g=v;m<g;m+=3){let _=o.getX(m),E=o.getX(m+1),b=o.getX(m+2);s=no(this,a,t,i,c,u,h,_,E,b),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let p=0,v=f.length;p<v;p++){let m=f[p],g=a[m.materialIndex],_=Math.max(m.start,d.start),E=Math.min(l.count,Math.min(m.start+m.count,d.start+d.count));for(let b=_,C=E;b<C;b+=3){let A=b,x=b+1,T=b+2;s=no(this,g,t,i,c,u,h,A,x,T),s&&(s.faceIndex=Math.floor(b/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let p=Math.max(0,d.start),v=Math.min(l.count,d.start+d.count);for(let m=p,g=v;m<g;m+=3){let _=m,E=m+1,b=m+2;s=no(this,a,t,i,c,u,h,_,E,b),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}}};function Cg(n,t,e,i,s,r,a,o){let l;if(t.side===Ue?l=i.intersectTriangle(a,r,s,!0,o):l=i.intersectTriangle(s,r,a,t.side===Ji,o),l===null)return null;eo.copy(o),eo.applyMatrix4(n.matrixWorld);let c=e.ray.origin.distanceTo(eo);return c<e.near||c>e.far?null:{distance:c,point:eo.clone(),object:n}}function no(n,t,e,i,s,r,a,o,l,c){n.getVertexAttribute("position",o,Ya),n.getVertexAttribute("position",l,Za),n.getVertexAttribute("position",c,Ja);let u=Cg(n,t,e,i,Ya,Za,Ja,Ef);if(u){let h=new W;Nr.getBarycoord(Ef,Ya,Za,Ja,h),s&&(n.getVertexAttribute("uv",o,$a),n.getVertexAttribute("uv",l,Ka),n.getVertexAttribute("uv",c,Qa),u.uv=new jt().addScaledVector($a,h.x).addScaledVector(Ka,h.y).addScaledVector(Qa,h.z)),r&&(n.getVertexAttribute("uv1",o,$a),n.getVertexAttribute("uv1",l,Ka),n.getVertexAttribute("uv1",c,Qa),u.uv1=new jt().addScaledVector($a,h.x).addScaledVector(Ka,h.y).addScaledVector(Qa,h.z)),a&&(n.getVertexAttribute("normal",o,wf),n.getVertexAttribute("normal",l,Af),n.getVertexAttribute("normal",c,Tf),u.normal=new W().addScaledVector(wf,h.x).addScaledVector(Af,h.y).addScaledVector(Tf,h.z),u.normal.dot(i.direction)>0&&u.normal.multiplyScalar(-1));let f={a:o,b:l,c,normal:new W,materialIndex:0};Nr.getNormal(Ya,Za,Ja,f.normal),u.face=f,u.barycoord=h}return u}var zr=class extends rn{constructor(t=null,e=1,i=1,s,r,a,o,l,c=Te,u=Te,h,f){super(null,a,o,l,c,u,s,r,h,f),this.isDataTexture=!0,this.image={data:t,width:e,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Br=class extends cn{constructor(t,e,i,s=1){super(t,e,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},Xs=new ue,Rf=new ue,io=[],Cf=new ci,Ig=new ue,Ar=new Nt,Tr=new Ri,qe=class extends Nt{constructor(t,e,i){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Br(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<i;s++)this.setMatrixAt(s,Ig)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new ci),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,Xs),Cf.copy(t.boundingBox).applyMatrix4(Xs),this.boundingBox.union(Cf)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Ri),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,Xs),Tr.copy(t.boundingSphere).applyMatrix4(Xs),this.boundingSphere.union(Tr)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let i=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=i.length+1,a=t*r+1;for(let o=0;o<i.length;o++)i[o]=s[a+o]}raycast(t,e){let i=this.matrixWorld,s=this.count;if(Ar.geometry=this.geometry,Ar.material=this.material,Ar.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Tr.copy(this.boundingSphere),Tr.applyMatrix4(i),t.ray.intersectsSphere(Tr)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Xs),Rf.multiplyMatrices(i,Xs),Ar.matrixWorld=Rf,Ar.raycast(t,io);for(let a=0,o=io.length;a<o;a++){let l=io[a];l.instanceId=r,l.object=this,e.push(l)}io.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new Br(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let i=e.morphTargetInfluences,s=i.length+1;this.morphTexture===null&&(this.morphTexture=new zr(new Float32Array(s*this.count),s,this.count,$o,xn));let r=this.morphTexture.source.data.data,a=0;for(let c=0;c<i.length;c++)a+=i[c];let o=this.geometry.morphTargetsRelative?1:1-a,l=s*t;return r[l]=o,r.set(i,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},fs=new Ri,Pg=new jt(.5,.5),so=new W,Wi=class{constructor(t=new Gn,e=new Gn,i=new Gn,s=new Gn,r=new Gn,a=new Gn){this.planes=[t,e,i,s,r,a]}set(t,e,i,s,r,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(i),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(t){let e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=wn,i=!1){let s=this.planes,r=t.elements,a=r[0],o=r[1],l=r[2],c=r[3],u=r[4],h=r[5],f=r[6],d=r[7],p=r[8],v=r[9],m=r[10],g=r[11],_=r[12],E=r[13],b=r[14],C=r[15];if(s[0].setComponents(c-a,d-u,g-p,C-_).normalize(),s[1].setComponents(c+a,d+u,g+p,C+_).normalize(),s[2].setComponents(c+o,d+h,g+v,C+E).normalize(),s[3].setComponents(c-o,d-h,g-v,C-E).normalize(),i)s[4].setComponents(l,f,m,b).normalize(),s[5].setComponents(c-l,d-f,g-m,C-b).normalize();else if(s[4].setComponents(c-l,d-f,g-m,C-b).normalize(),e===wn)s[5].setComponents(c+l,d+f,g+m,C+b).normalize();else if(e===$s)s[5].setComponents(l,f,m,b).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),fs.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),fs.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(fs)}intersectsSprite(t){fs.center.set(0,0,0);let e=Pg.distanceTo(t.center);return fs.radius=.7071067811865476+e,fs.applyMatrix4(t.matrixWorld),this.intersectsSphere(fs)}intersectsSphere(t){let e=this.planes,i=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let i=0;i<6;i++){let s=e[i];if(so.x=s.normal.x>0?t.max.x:t.min.x,so.y=s.normal.y>0?t.max.y:t.min.y,so.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(so)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},If=new ue,Ro=class n{constructor(){this.coordinateSystem=wn,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,i=this._frustums;for(let s=0;s<e.length;s++){let r=e[s];If.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),i[s]===void 0&&(i[s]=new Wi),i[s].setFromProjectionMatrix(If,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,i=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new Wi),e[s].copy(i[s]);return this._count=t._count,this}clone(){return new n().copy(this)}};var Xi=class extends Ci{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Pt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},Pf=new ue,Qc=new Or,ro=new Ri,ao=new W,ps=class extends he{constructor(t=new ve,e=new Xi){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let i=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,a=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),ro.copy(i.boundingSphere),ro.applyMatrix4(s),ro.radius+=r,t.ray.intersectsSphere(ro)===!1)return;Pf.copy(s).invert(),Qc.copy(t.ray).applyMatrix4(Pf);let o=r/s.getMaxScaleOnAxis(),l=o*o,c=i.index,h=i.attributes.position;if(c!==null){let f=Math.max(0,a.start),d=Math.min(c.count,a.start+a.count);for(let p=f,v=d;p<v;p++){let m=c.getX(p);ao.fromBufferAttribute(h,m),Lf(ao,m,l,s,t,e,this)}}else{let f=Math.max(0,a.start),d=Math.min(h.count,a.start+a.count);for(let p=f,v=d;p<v;p++)ao.fromBufferAttribute(h,p),Lf(ao,p,l,s,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function Lf(n,t,e,i,s,r,a){let o=Qc.distanceSqToPoint(n);if(o<e){let l=new W;Qc.closestPointToPoint(n,l),l.applyMatrix4(i);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:a})}}var Gr=class extends rn{constructor(t=[],e=ki,i,s,r,a,o,l,c,u){super(t,e,i,s,r,a,o,l,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},Ii=class extends rn{constructor(t,e,i,s,r,a,o,l,c){super(t,e,i,s,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var Pi=class extends rn{constructor(t,e,i=jn,s,r,a,o=Te,l=Te,c,u=oi,h=1){if(u!==oi&&u!==fi)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let f={width:t,height:e,depth:h};super(f,s,r,a,o,l,u,i,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Qs(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},Vr=class extends Pi{constructor(t,e=jn,i=ki,s,r,a=Te,o=Te,l,c=oi){let u={width:t,height:t,depth:1},h=[u,u,u,u,u,u];super(t,t,e,i,s,r,a,o,l,c),this.image=h,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},Hr=class extends rn{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},Hn=class n extends ve{constructor(t=1,e=1,i=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],u=[],h=[],f=0,d=0;p("z","y","x",-1,-1,i,e,t,a,r,0),p("z","y","x",1,-1,i,e,-t,a,r,1),p("x","z","y",1,1,t,i,e,s,a,2),p("x","z","y",1,-1,t,i,-e,s,a,3),p("x","y","z",1,-1,t,e,i,s,r,4),p("x","y","z",-1,-1,t,e,-i,s,r,5),this.setIndex(l),this.setAttribute("position",new Xt(c,3)),this.setAttribute("normal",new Xt(u,3)),this.setAttribute("uv",new Xt(h,2));function p(v,m,g,_,E,b,C,A,x,T,N){let R=b/x,F=C/T,L=b/2,k=C/2,O=A/2,H=x+1,Z=T+1,z=0,J=0,X=new W;for(let K=0;K<Z;K++){let dt=K*F-k;for(let ut=0;ut<H;ut++){let qt=ut*R-L;X[v]=qt*_,X[m]=dt*E,X[g]=O,c.push(X.x,X.y,X.z),X[v]=0,X[m]=0,X[g]=A>0?1:-1,u.push(X.x,X.y,X.z),h.push(ut/x),h.push(1-K/T),z+=1}}for(let K=0;K<T;K++)for(let dt=0;dt<x;dt++){let ut=f+dt+H*K,qt=f+dt+H*(K+1),it=f+(dt+1)+H*(K+1),G=f+(dt+1)+H*K;l.push(ut,qt,G),l.push(qt,it,G),J+=6}o.addGroup(d,J,N),d+=J,f+=z}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};var Wr=class n extends ve{constructor(t=1,e=32,i=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:i,thetaLength:s},e=Math.max(3,e);let r=[],a=[],o=[],l=[],c=new W,u=new jt;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let h=0,f=3;h<=e;h++,f+=3){let d=i+h/e*s;c.x=t*Math.cos(d),c.y=t*Math.sin(d),a.push(c.x,c.y,c.z),o.push(0,0,1),u.x=(a[f]/t+1)/2,u.y=(a[f+1]/t+1)/2,l.push(u.x,u.y)}for(let h=1;h<=e;h++)r.push(h,h+1,0);this.setIndex(r),this.setAttribute("position",new Xt(a,3)),this.setAttribute("normal",new Xt(o,3)),this.setAttribute("uv",new Xt(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.segments,t.thetaStart,t.thetaLength)}},qi=class n extends ve{constructor(t=1,e=1,i=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:i,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let u=[],h=[],f=[],d=[],p=0,v=[],m=i/2,g=0;_(),a===!1&&(t>0&&E(!0),e>0&&E(!1)),this.setIndex(u),this.setAttribute("position",new Xt(h,3)),this.setAttribute("normal",new Xt(f,3)),this.setAttribute("uv",new Xt(d,2));function _(){let b=new W,C=new W,A=0,x=(e-t)/i;for(let T=0;T<=r;T++){let N=[],R=T/r,F=R*(e-t)+t;for(let L=0;L<=s;L++){let k=L/s,O=k*l+o,H=Math.sin(O),Z=Math.cos(O);C.x=F*H,C.y=-R*i+m,C.z=F*Z,h.push(C.x,C.y,C.z),b.set(H,x,Z).normalize(),f.push(b.x,b.y,b.z),d.push(k,1-R),N.push(p++)}v.push(N)}for(let T=0;T<s;T++)for(let N=0;N<r;N++){let R=v[N][T],F=v[N+1][T],L=v[N+1][T+1],k=v[N][T+1];(t>0||N!==0)&&(u.push(R,F,k),A+=3),(e>0||N!==r-1)&&(u.push(F,L,k),A+=3)}c.addGroup(g,A,0),g+=A}function E(b){let C=p,A=new jt,x=new W,T=0,N=b===!0?t:e,R=b===!0?1:-1;for(let L=1;L<=s;L++)h.push(0,m*R,0),f.push(0,R,0),d.push(.5,.5),p++;let F=p;for(let L=0;L<=s;L++){let O=L/s*l+o,H=Math.cos(O),Z=Math.sin(O);x.x=N*Z,x.y=m*R,x.z=N*H,h.push(x.x,x.y,x.z),f.push(0,R,0),A.x=H*.5+.5,A.y=Z*.5*R+.5,d.push(A.x,A.y),p++}for(let L=0;L<s;L++){let k=C+L,O=F+L;b===!0?u.push(O,O+1,k):u.push(O+1,O,k),T+=3}c.addGroup(g,T,b===!0?1:2),g+=T}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},ms=class n extends qi{constructor(t=1,e=1,i=32,s=1,r=!1,a=0,o=Math.PI*2){super(0,t,e,i,s,r,a,o),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:i,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(t){return new n(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Co=class n extends ve{constructor(t=[],e=[],i=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:i,detail:s};let r=[],a=[];o(s),c(i),u(),this.setAttribute("position",new Xt(r,3)),this.setAttribute("normal",new Xt(r.slice(),3)),this.setAttribute("uv",new Xt(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function o(_){let E=new W,b=new W,C=new W;for(let A=0;A<e.length;A+=3)d(e[A+0],E),d(e[A+1],b),d(e[A+2],C),l(E,b,C,_)}function l(_,E,b,C){let A=C+1,x=[];for(let T=0;T<=A;T++){x[T]=[];let N=_.clone().lerp(b,T/A),R=E.clone().lerp(b,T/A),F=A-T;for(let L=0;L<=F;L++)L===0&&T===A?x[T][L]=N:x[T][L]=N.clone().lerp(R,L/F)}for(let T=0;T<A;T++)for(let N=0;N<2*(A-T)-1;N++){let R=Math.floor(N/2);N%2===0?(f(x[T][R+1]),f(x[T+1][R]),f(x[T][R])):(f(x[T][R+1]),f(x[T+1][R+1]),f(x[T+1][R]))}}function c(_){let E=new W;for(let b=0;b<r.length;b+=3)E.x=r[b+0],E.y=r[b+1],E.z=r[b+2],E.normalize().multiplyScalar(_),r[b+0]=E.x,r[b+1]=E.y,r[b+2]=E.z}function u(){let _=new W;for(let E=0;E<r.length;E+=3){_.x=r[E+0],_.y=r[E+1],_.z=r[E+2];let b=m(_)/2/Math.PI+.5,C=g(_)/Math.PI+.5;a.push(b,1-C)}p(),h()}function h(){for(let _=0;_<a.length;_+=6){let E=a[_+0],b=a[_+2],C=a[_+4],A=Math.max(E,b,C),x=Math.min(E,b,C);A>.9&&x<.1&&(E<.2&&(a[_+0]+=1),b<.2&&(a[_+2]+=1),C<.2&&(a[_+4]+=1))}}function f(_){r.push(_.x,_.y,_.z)}function d(_,E){let b=_*3;E.x=t[b+0],E.y=t[b+1],E.z=t[b+2]}function p(){let _=new W,E=new W,b=new W,C=new W,A=new jt,x=new jt,T=new jt;for(let N=0,R=0;N<r.length;N+=9,R+=6){_.set(r[N+0],r[N+1],r[N+2]),E.set(r[N+3],r[N+4],r[N+5]),b.set(r[N+6],r[N+7],r[N+8]),A.set(a[R+0],a[R+1]),x.set(a[R+2],a[R+3]),T.set(a[R+4],a[R+5]),C.copy(_).add(E).add(b).divideScalar(3);let F=m(C);v(A,R+0,_,F),v(x,R+2,E,F),v(T,R+4,b,F)}}function v(_,E,b,C){C<0&&_.x===1&&(a[E]=_.x-1),b.x===0&&b.z===0&&(a[E]=C/2/Math.PI+.5)}function m(_){return Math.atan2(_.z,-_.x)}function g(_){return Math.atan2(-_.y,Math.sqrt(_.x*_.x+_.z*_.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.vertices,t.indices,t.radius,t.detail)}};var Wn=class n extends Co{constructor(t=1,e=0){let i=(1+Math.sqrt(5))/2,s=[-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new n(t.radius,t.detail)}};var Xn=class n extends ve{constructor(t=1,e=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:s};let r=t/2,a=e/2,o=Math.floor(i),l=Math.floor(s),c=o+1,u=l+1,h=t/o,f=e/l,d=[],p=[],v=[],m=[];for(let g=0;g<u;g++){let _=g*f-a;for(let E=0;E<c;E++){let b=E*h-r;p.push(b,-_,0),v.push(0,0,1),m.push(E/o),m.push(1-g/l)}}for(let g=0;g<l;g++)for(let _=0;_<o;_++){let E=_+c*g,b=_+c*(g+1),C=_+1+c*(g+1),A=_+1+c*g;d.push(E,b,A),d.push(b,C,A)}this.setIndex(d),this.setAttribute("position",new Xt(p,3)),this.setAttribute("normal",new Xt(v,3)),this.setAttribute("uv",new Xt(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.widthSegments,t.heightSegments)}};var Li=class n extends ve{constructor(t=1,e=32,i=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:i,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),i=Math.max(2,Math.floor(i));let l=Math.min(a+o,Math.PI),c=0,u=[],h=new W,f=new W,d=[],p=[],v=[],m=[];for(let g=0;g<=i;g++){let _=[],E=g/i,b=a+E*o,C=t*Math.cos(b),A=Math.sqrt(t*t-C*C),x=0;g===0&&a===0?x=.5/e:g===i&&l===Math.PI&&(x=-.5/e);for(let T=0;T<=e;T++){let N=T/e,R=s+N*r;h.x=-A*Math.cos(R),h.y=C,h.z=A*Math.sin(R),p.push(h.x,h.y,h.z),f.copy(h).normalize(),v.push(f.x,f.y,f.z),m.push(N+x,1-E),_.push(c++)}u.push(_)}for(let g=0;g<i;g++)for(let _=0;_<e;_++){let E=u[g][_+1],b=u[g][_],C=u[g+1][_],A=u[g+1][_+1];(g!==0||a>0)&&d.push(E,b,A),(g!==i-1||l<Math.PI)&&d.push(b,C,A)}this.setIndex(d),this.setAttribute("position",new Xt(p,3)),this.setAttribute("normal",new Xt(v,3)),this.setAttribute("uv",new Xt(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var qn=class n extends ve{constructor(t=1,e=.4,i=12,s=48,r=Math.PI*2,a=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:i,tubularSegments:s,arc:r,thetaStart:a,thetaLength:o},i=Math.floor(i),s=Math.floor(s);let l=[],c=[],u=[],h=[],f=new W,d=new W,p=new W;for(let v=0;v<=i;v++){let m=a+v/i*o;for(let g=0;g<=s;g++){let _=g/s*r;d.x=(t+e*Math.cos(m))*Math.cos(_),d.y=(t+e*Math.cos(m))*Math.sin(_),d.z=e*Math.sin(m),c.push(d.x,d.y,d.z),f.x=t*Math.cos(_),f.y=t*Math.sin(_),p.subVectors(d,f).normalize(),u.push(p.x,p.y,p.z),h.push(g/s),h.push(v/i)}}for(let v=1;v<=i;v++)for(let m=1;m<=s;m++){let g=(s+1)*v+m-1,_=(s+1)*(v-1)+m-1,E=(s+1)*(v-1)+m,b=(s+1)*v+m;l.push(g,_,b),l.push(_,E,b)}this.setIndex(l),this.setAttribute("position",new Xt(c,3)),this.setAttribute("normal",new Xt(u,3)),this.setAttribute("uv",new Xt(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}};function vs(n){let t={};for(let e in n){t[e]={};for(let i in n[e]){let s=n[e][i];if(kf(s))s.isRenderTargetTexture?(Vt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=s.clone();else if(Array.isArray(s))if(kf(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();t[e][i]=r}else t[e][i]=s.slice();else t[e][i]=s}}return t}function tn(n){let t={};for(let e=0;e<n.length;e++){let i=vs(n[e]);for(let s in i)t[s]=i[s]}return t}function kf(n){return n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)}function Lg(n){let t=[];for(let e=0;e<n.length;e++)t.push(n[e].clone());return t}function Iu(n){let t=n.getRenderTarget();return t===null?n.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:ie.workingColorSpace}var wd={clone:vs,merge:tn},kg=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Dg=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,ui=class extends Ci{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=kg,this.fragmentShader=Dg,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=vs(t.uniforms),this.uniformsGroups=Lg(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.linewidth=t.linewidth,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let i in t.uniforms){let s=t.uniforms[i];switch(this.uniforms[i]={},s.type){case"t":this.uniforms[i].value=e[s.value]||null;break;case"c":this.uniforms[i].value=new Pt().setHex(s.value);break;case"v2":this.uniforms[i].value=new jt().fromArray(s.value);break;case"v3":this.uniforms[i].value=new W().fromArray(s.value);break;case"v4":this.uniforms[i].value=new ge().fromArray(s.value);break;case"m3":this.uniforms[i].value=new Ht().fromArray(s.value);break;case"m4":this.uniforms[i].value=new ue().fromArray(s.value);break;default:this.uniforms[i].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let i in t.extensions)this.extensions[i]=t.extensions[i];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},Io=class extends ui{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}};var je=class extends Ci{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Pt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Pt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Pl,this.normalScale=new jt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Vn,this.combine=qo,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.envMapIntensity=t.envMapIntensity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},Po=class extends Ci{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=ud,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Lo=class extends Ci{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function qs(n,t){return!n||n.constructor===t?n:typeof t.BYTES_PER_ELEMENT=="number"?new t(n):Array.prototype.slice.call(n)}function oo(n){return n!==void 0&&n.inTangents!==void 0&&n.outTangents!==void 0}var ji=class{constructor(t,e,i,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(i),this.sampleValues=e,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,i=this._cachedIndex,s=e[i],r=e[i-1];n:{t:{let a;e:{i:if(!(t<s)){for(let o=i+2;;){if(s===void 0){if(t<r)break i;return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===o)break;if(r=s,s=e[++i],t<s)break t}a=e.length;break e}if(!(t>=r)){let o=e[1];t<o&&(i=2,r=o);for(let l=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(s=r,r=e[--i-1],t>=r)break t}a=i,i=0;break e}break n}for(;i<a;){let o=i+a>>>1;t<e[o]?a=o:i=o+1}if(s=e[i],r=e[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=t*s;for(let a=0;a!==s;++a)e[a]=i[r+a];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},ko=class extends ji{constructor(t,e,i,s){super(t,e,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Jc,endingEnd:Jc}}intervalChanged_(t,e,i){let s=this.parameterPositions,r=t-2,a=t+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case $c:r=t,o=2*e-i;break;case Kc:r=s.length-2,o=e+s[r]-s[r+1];break;default:r=t,o=i}if(l===void 0)switch(this.getSettings_().endingEnd){case $c:a=t,l=2*i-e;break;case Kc:a=1,l=i+s[1]-s[0];break;default:a=t-1,l=e}let c=(i-e)*.5,u=this.valueSize;this._weightPrev=c/(e-o),this._weightNext=c/(l-i),this._offsetPrev=r*u,this._offsetNext=a*u}interpolate_(t,e,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,u=this._offsetPrev,h=this._offsetNext,f=this._weightPrev,d=this._weightNext,p=(i-e)/(s-e),v=p*p,m=v*p,g=-f*m+2*f*v-f*p,_=(1+f)*m+(-1.5-2*f)*v+(-.5+f)*p+1,E=(-1-d)*m+(1.5+d)*v+.5*p,b=d*m-d*v;for(let C=0;C!==o;++C)r[C]=g*a[u+C]+_*a[c+C]+E*a[l+C]+b*a[h+C];return r}},Do=class extends ji{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,u=(i-e)/(s-e),h=1-u;for(let f=0;f!==o;++f)r[f]=a[c+f]*h+a[l+f]*u;return r}},No=class extends ji{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t){return this.copySampleValue_(t-1)}},Uo=class extends ji{interpolate_(t,e,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,u=this.inTangents,h=this.outTangents;if(!u||!h){let p=(i-e)/(s-e),v=1-p;for(let m=0;m!==o;++m)r[m]=a[c+m]*v+a[l+m]*p;return r}let f=o*2,d=t-1;for(let p=0;p!==o;++p){let v=a[c+p],m=a[l+p],g=d*f+p*2,_=h[g],E=h[g+1],b=t*f+p*2,C=u[b],A=u[b+1],x=Ug(i,e,_,C,s);r[p]=Ad(x,v,E,A,m)}return r}};function Ad(n,t,e,i,s){let r=1-n;return r*r*r*t+3*r*r*n*e+3*r*n*n*i+n*n*n*s}function Ng(n,t,e,i,s){let r=1-n;return 3*r*r*(e-t)+6*r*n*(i-e)+3*n*n*(s-i)}function Ug(n,t,e,i,s){let r=(n-t)/(s-t);for(let a=0;a<8;a++){let o=Ad(r,t,e,i,s)-n;if(Math.abs(o)<1e-10)break;let l=Ng(r,t,e,i,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-o/l))}return r}var gn=class{constructor(t,e,i,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=qs(e,this.TimeBufferType),this.values=qs(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,i;if(e.toJSON!==this.toJSON)i=e.toJSON(t);else{i={name:t.name,times:qs(t.times,Array),values:qs(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(i.interpolation=s),oo(t.settings)&&(i.settings={inTangents:qs(t.settings.inTangents,Array),outTangents:qs(t.settings.outTangents,Array)})}return i.type=t.ValueTypeName,i}InterpolantFactoryMethodDiscrete(t){return new No(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Do(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new ko(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new Uo(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case Er:e=this.InterpolantFactoryMethodDiscrete;break;case So:e=this.InterpolantFactoryMethodLinear;break;case ho:e=this.InterpolantFactoryMethodSmooth;break;case Zc:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return Vt("KeyframeTrack:",i),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Er;case this.InterpolantFactoryMethodLinear:return So;case this.InterpolantFactoryMethodSmooth:return ho;case this.InterpolantFactoryMethodBezier:return Zc}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]+=t;oo(this.settings)&&(Df(this.settings.inTangents,t),Df(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]*=t;oo(this.settings)&&(Nf(this.settings.inTangents,t),Nf(this.settings.outTangents,t))}return this}trim(t,e){let i=this.times,s=i.length,r=0,a=s-1;for(;r!==s&&i[r]<t;)++r;for(;a!==-1&&i[a]>e;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=i.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(Bt("KeyframeTrack: Invalid value size in track.",this),t=!1);let i=this.times,s=this.values,r=i.length;r===0&&(Bt("KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==r;o++){let l=i[o];if(typeof l=="number"&&isNaN(l)){Bt("KeyframeTrack: Time is not a valid number.",this,o,l),t=!1;break}if(a!==null&&a>l){Bt("KeyframeTrack: Out of order keys.",this,o,l,a),t=!1;break}a=l}if(s!==void 0&&lg(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){Bt("KeyframeTrack: Value is not a valid number.",this,o,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===ho,r=t.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=t[o],u=t[o+1];if(c!==u&&(o!==1||c!==t[0]))if(s)l=!0;else{let h=o*i,f=h-i,d=h+i;for(let p=0;p!==i;++p){let v=e[h+p];if(v!==e[f+p]||v!==e[d+p]){l=!0;break}}}if(l){if(o!==a){t[a]=t[o];let h=o*i,f=a*i;for(let d=0;d!==i;++d)e[f+d]=e[h+d]}++a}}if(r>0){t[a]=t[r];for(let o=r*i,l=a*i,c=0;c!==i;++c)e[l+c]=e[o+c];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*i)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),i=this.constructor,s=new i(this.name,t,e);return s.createInterpolant=this.createInterpolant,oo(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function Df(n,t){for(let e=0,i=n.length;e!==i;e+=2)n[e]+=t}function Nf(n,t){for(let e=0,i=n.length;e!==i;e+=2)n[e]*=t}gn.prototype.ValueTypeName="";gn.prototype.TimeBufferType=Float32Array;gn.prototype.ValueBufferType=Float32Array;gn.prototype.DefaultInterpolation=So;var Yi=class extends gn{constructor(t,e,i){super(t,e,i)}};Yi.prototype.ValueTypeName="bool";Yi.prototype.ValueBufferType=Array;Yi.prototype.DefaultInterpolation=Er;Yi.prototype.InterpolantFactoryMethodLinear=void 0;Yi.prototype.InterpolantFactoryMethodSmooth=void 0;var Fo=class extends gn{constructor(t,e,i,s){super(t,e,i,s)}};Fo.prototype.ValueTypeName="color";var Oo=class extends gn{constructor(t,e,i,s){super(t,e,i,s)}};Oo.prototype.ValueTypeName="number";var zo=class extends ji{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(i-e)/(s-e),c=t*o;for(let u=c+o;c!==u;c+=4)An.slerpFlat(r,0,a,c-o,a,c,l);return r}},Xr=class extends gn{constructor(t,e,i,s){super(t,e,i,s)}InterpolantFactoryMethodLinear(t){return new zo(this.times,this.values,this.getValueSize(),t)}};Xr.prototype.ValueTypeName="quaternion";Xr.prototype.InterpolantFactoryMethodSmooth=void 0;var Zi=class extends gn{constructor(t,e,i){super(t,e,i)}};Zi.prototype.ValueTypeName="string";Zi.prototype.ValueBufferType=Array;Zi.prototype.DefaultInterpolation=Er;Zi.prototype.InterpolantFactoryMethodLinear=void 0;Zi.prototype.InterpolantFactoryMethodSmooth=void 0;var Bo=class extends gn{constructor(t,e,i,s){super(t,e,i,s)}};Bo.prototype.ValueTypeName="vector";var Go=class{constructor(t,e,i){let s=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=i,this._abortController=null,this.itemStart=function(u){o++,r===!1&&s.onStart!==void 0&&s.onStart(u,a,o),r=!0},this.itemEnd=function(u){a++,s.onProgress!==void 0&&s.onProgress(u,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(u){s.onError!==void 0&&s.onError(u)},this.resolveURL=function(u){return u=u.normalize("NFC"),l?l(u):u},this.setURLModifier=function(u){return l=u,this},this.addHandler=function(u,h){return c.push(u,h),this},this.removeHandler=function(u){let h=c.indexOf(u);return h!==-1&&c.splice(h,2),this},this.getHandler=function(u){for(let h=0,f=c.length;h<f;h+=2){let d=c[h],p=c[h+1];if(d.global&&(d.lastIndex=0),d.test(u))return p}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Td=new Go,Vo=class{constructor(t){this.manager=t!==void 0?t:Td,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let i=this;return new Promise(function(s,r){i.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};Vo.DEFAULT_MATERIAL_NAME="__DEFAULT";var qr=class extends he{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Pt(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}},jr=class extends qr{constructor(t,e,i){super(t,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(he.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Pt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){let e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}},Yc=new ue,Uf=new W,Ff=new W,Ho=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new jt(512,512),this.mapType=hn,this.map=null,this.mapPass=null,this.matrix=new ue,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Wi,this._frameExtents=new jt(1,1),this._viewportCount=1,this._viewports=[new ge(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;Uf.setFromMatrixPosition(t.matrixWorld),e.position.copy(Uf),Ff.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Ff),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,i,s){Yc.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),i.setFromProjectionMatrix(Yc,t.coordinateSystem,t.reversedDepth);let r=this._frameExtents,a=s?s.z/r.x:1,o=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;t.coordinateSystem===$s||t.reversedDepth?e.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):e.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),e.multiply(Yc)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this.filterNode=t.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.autoUpdate=this.autoUpdate,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},lo=new W,co=new An,si=new W,Yr=class extends he{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ue,this.projectionMatrix=new ue,this.projectionMatrixInverse=new ue,this.coordinateSystem=wn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(lo,co,si),si.x===1&&si.y===1&&si.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(lo,co,si.set(1,1,1)).invert()}updateWorldMatrix(t,e,i=!1){let s=super.updateWorldMatrix(t,e,i);return this.matrixWorld.decompose(lo,co,si),si.x===1&&si.y===1&&si.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(lo,co,si.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},Hi=new W,Of=new jt,zf=new jt,nn=class extends Yr{constructor(t=50,e=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=wo*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Ac*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return wo*2*Math.atan(Math.tan(Ac*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,i){Hi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Hi.x,Hi.y).multiplyScalar(-t/Hi.z),Hi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Hi.x,Hi.y).multiplyScalar(-t/Hi.z)}getViewSize(t,e){return this.getViewBounds(t,Of,zf),e.subVectors(zf,Of)}setViewOffset(t,e,i,s,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Ac*.5*this.fov)/this.zoom,i=2*e,s=this.aspect*i,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,e-=a.offsetY*i/c,s*=a.width/l,i*=a.height/c}let o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-i,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var Zr=class extends Yr{constructor(t=-1,e=1,i=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-t,a=i+t,o=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=u*this.view.offsetY,l=o-u*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},tu=class extends Ho{constructor(){super(new Zr(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Jr=class extends qr{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(he.DEFAULT_UP),this.updateMatrix(),this.target=new he,this.shadow=new tu}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}};var js=-90,Ys=1,er=class extends he{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new nn(js,Ys,t,e);s.layers=this.layers,this.add(s);let r=new nn(js,Ys,t,e);r.layers=this.layers,this.add(r);let a=new nn(js,Ys,t,e);a.layers=this.layers,this.add(a);let o=new nn(js,Ys,t,e);o.layers=this.layers,this.add(o);let l=new nn(js,Ys,t,e);l.layers=this.layers,this.add(l);let c=new nn(js,Ys,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[i,s,r,a,o,l]=e;for(let c of e)this.remove(c);if(t===wn)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===$s)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,u]=this.children,h=t.getRenderTarget(),f=t.getActiveCubeFace(),d=t.getActiveMipmapLevel(),p=t.xr.enabled;t.xr.enabled=!1;let v=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let m=!1;t.isWebGLRenderer===!0?m=t.state.buffers.depth.getReversed():m=t.reversedDepthBuffer,t.setRenderTarget(i,0,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(i,1,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(i,2,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(i,3,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(i,4,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),i.texture.mipmapsAutoUpdate=v,t.setRenderTarget(i,5,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,u),t.setRenderTarget(h,f,d),t.xr.enabled=p,i.texture.needsPMREMUpdate=!0}},Wo=class extends nn{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}};var Pu="\\[\\]\\.:\\/",Fg=new RegExp("["+Pu+"]","g"),Lu="[^"+Pu+"]",Og="[^"+Pu.replace("\\.","")+"]",zg=/((?:WC+[\/:])*)/.source.replace("WC",Lu),Bg=/(WCOD+)?/.source.replace("WCOD",Og),Gg=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Lu),Vg=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Lu),Hg=new RegExp("^"+zg+Bg+Gg+Vg+"$"),Wg=["material","materials","bones","map"],uo=["__proto__","constructor","prototype"],eu=class{constructor(t,e,i){let s=i||ye.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(t,e)}setValue(t,e){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].unbind()}},ye=class n{constructor(t,e,i){this.path=e,this.parsedPath=i||n.parseTrackName(e),this.node=n.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,i){return t&&t.isAnimationObjectGroup?new n.Composite(t,e,i):new n(t,e,i)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(Fg,"")}static parseTrackName(t){let e=Hg.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let i={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);Wg.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return i}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let i=t.skeleton.getBoneByName(e);if(i!==void 0)return i}if(t.children){let i=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===e||o.uuid===e)return o;let l=i(o.children);if(l)return l}return null},s=i(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)t[e++]=i[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,i=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=n.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){Vt("PropertyBinding: No target node found for track: "+this.path+".");return}if(uo.includes(i)||uo.includes(e.objectIndex)||uo.includes(s)||uo.includes(r)){Bt("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(i){let c=e.objectIndex;switch(i){case"materials":if(!t.material){Bt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){Bt("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){Bt("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let u=0;u<t.length;u++)if(t[u].name===c){c=u;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){Bt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){Bt("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[i]===void 0){Bt("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[i]}if(c!==void 0){if(t[c]===void 0){Bt("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let a=t[s];if(a===void 0){let c=e.nodeName;Bt("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?o=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){Bt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){Bt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}if(a[r]===void 0){Bt("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",t);return}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};ye.Composite=eu;ye.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};ye.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};ye.prototype.GetterByBindingType=[ye.prototype._getValue_direct,ye.prototype._getValue_array,ye.prototype._getValue_arrayElement,ye.prototype._getValue_toArray];ye.prototype.SetterByBindingTypeAndVersioning=[[ye.prototype._setValue_direct,ye.prototype._setValue_direct_setNeedsUpdate,ye.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[ye.prototype._setValue_array,ye.prototype._setValue_array_setNeedsUpdate,ye.prototype._setValue_array_setMatrixWorldNeedsUpdate],[ye.prototype._setValue_arrayElement,ye.prototype._setValue_arrayElement_setNeedsUpdate,ye.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[ye.prototype._setValue_fromArray,ye.prototype._setValue_fromArray_setNeedsUpdate,ye.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var _b=new Float32Array(1);var Ou=class Ou{constructor(t,e,i,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,i,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let i=0;i<4;i++)this.elements[i]=t[i+e];return this}set(t,e,i,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=i,r[3]=s,this}};Ou.prototype.isMatrix2=!0;var nu=Ou;function ku(n,t,e,i){let s=Xg(i);switch(e){case bu:return n*t;case $o:return n*t/s.components*s.byteLength;case Ko:return n*t/s.components*s.byteLength;case Ki:return n*t*2/s.components*s.byteLength;case Qo:return n*t*2/s.components*s.byteLength;case Su:return n*t*3/s.components*s.byteLength;case Zn:return n*t*4/s.components*s.byteLength;case tl:return n*t*4/s.components*s.byteLength;case ta:case ea:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case na:case ia:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case nl:case sl:return Math.max(n,16)*Math.max(t,8)/4;case el:case il:return Math.max(n,8)*Math.max(t,8)/2;case rl:case al:case ll:case cl:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case ol:case sa:case ul:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case hl:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case fl:return Math.floor((n+4)/5)*Math.floor((t+3)/4)*16;case dl:return Math.floor((n+4)/5)*Math.floor((t+4)/5)*16;case pl:return Math.floor((n+5)/6)*Math.floor((t+4)/5)*16;case ml:return Math.floor((n+5)/6)*Math.floor((t+5)/6)*16;case gl:return Math.floor((n+7)/8)*Math.floor((t+4)/5)*16;case xl:return Math.floor((n+7)/8)*Math.floor((t+5)/6)*16;case _l:return Math.floor((n+7)/8)*Math.floor((t+7)/8)*16;case yl:return Math.floor((n+9)/10)*Math.floor((t+4)/5)*16;case vl:return Math.floor((n+9)/10)*Math.floor((t+5)/6)*16;case Ml:return Math.floor((n+9)/10)*Math.floor((t+7)/8)*16;case bl:return Math.floor((n+9)/10)*Math.floor((t+9)/10)*16;case Sl:return Math.floor((n+11)/12)*Math.floor((t+9)/10)*16;case wl:return Math.floor((n+11)/12)*Math.floor((t+11)/12)*16;case Al:case Tl:case El:return Math.ceil(n/4)*Math.ceil(t/4)*16;case Rl:case Cl:return Math.ceil(n/4)*Math.ceil(t/4)*8;case ra:case Il:return Math.ceil(n/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Xg(n){switch(n){case hn:case _u:return{byteLength:1,components:1};case sr:case yu:case Yn:return{byteLength:2,components:1};case Zo:case Jo:return{byteLength:2,components:4};case jn:case Yo:case xn:return{byteLength:4,components:1};case vu:case Mu:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window!="undefined"&&(window.__THREE__?Vt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function Yd(){let n=null,t=!1,e=null,i=null;function s(r,a){i=n.requestAnimationFrame(s),e(r,a)}return{start:function(){t!==!0&&e!==null&&n!==null&&(i=n.requestAnimationFrame(s),t=!0)},stop:function(){n!==null&&n.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){n=r}}}function jg(n){let t=new WeakMap;function e(l,c){let u=l.array,h=l.usage,f=u.byteLength,d=n.createBuffer();n.bindBuffer(c,d),n.bufferData(c,u,h),l.onUploadCallback();let p;if(u instanceof Float32Array)p=n.FLOAT;else if(typeof Float16Array!="undefined"&&u instanceof Float16Array)p=n.HALF_FLOAT;else if(u instanceof Uint16Array)p=n.UNSIGNED_SHORT;else if(u instanceof Int16Array)p=n.SHORT;else if(u instanceof Uint32Array)p=n.UNSIGNED_INT;else if(u instanceof Int32Array)p=n.INT;else if(u instanceof Int8Array)p=n.BYTE;else if(u instanceof Uint8Array)p=n.UNSIGNED_BYTE;else if(u instanceof Uint8ClampedArray)p=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+u);return{buffer:d,type:p,bytesPerElement:u.BYTES_PER_ELEMENT,version:l.version,size:f}}function i(l,c,u){let h=c.array,f=c.updateRanges;if(n.bindBuffer(u,l),f.length===0)n.bufferSubData(u,0,h);else{f.sort(s);let d=0;for(let p=1;p<f.length;p++){let v=f[d],m=f[p];m.start<=v.start+v.count+1?v.count=Math.max(v.count,m.start+m.count-v.start):(++d,f[d]=m)}f.length=d+1;for(let p=0,v=f.length;p<v;p++){let m=f[p];n.bufferSubData(u,m.start*h.BYTES_PER_ELEMENT,h,m.start,m.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(l,c){return l.start-c.start}function r(l){return l.isInterleavedBufferAttribute&&(l=l.data),t.get(l)}function a(l){l.isInterleavedBufferAttribute&&(l=l.data);let c=t.get(l);c&&(n.deleteBuffer(c.buffer),t.delete(l))}function o(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let h=t.get(l);(!h||h.version<l.version)&&t.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let u=t.get(l);if(u===void 0)t.set(l,e(l,c));else if(u.version<l.version){if(u.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(u.buffer,l,c),u.version=l.version}}return{get:r,remove:a,update:o}}var Yg=`#ifdef USE_ALPHAHASH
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,O0=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,z0=`#ifdef USE_ANISOTROPY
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
#endif`,Ox=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,zx=`#if defined( TONE_MAPPING )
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
}`,Kt={alphahash_fragment:Yg,alphahash_pars_fragment:Zg,alphamap_fragment:Jg,alphamap_pars_fragment:$g,alphatest_fragment:Kg,alphatest_pars_fragment:Qg,aomap_fragment:t0,aomap_pars_fragment:e0,batching_pars_vertex:n0,batching_vertex:i0,begin_vertex:s0,beginnormal_vertex:r0,bsdfs:a0,iridescence_fragment:o0,bumpmap_pars_fragment:l0,clipping_planes_fragment:c0,clipping_planes_pars_fragment:u0,clipping_planes_pars_vertex:h0,clipping_planes_vertex:f0,color_fragment:d0,color_pars_fragment:p0,color_pars_vertex:m0,color_vertex:g0,common:x0,defaultnormal_vertex:_0,displacementmap_pars_vertex:y0,displacementmap_vertex:v0,emissivemap_fragment:M0,emissivemap_pars_fragment:b0,colorspace_fragment:S0,colorspace_pars_fragment:w0,envmap_fragment:A0,envmap_common_pars_fragment:T0,envmap_pars_fragment:E0,envmap_pars_vertex:R0,envmap_physical_pars_fragment:z0,envmap_vertex:C0,fog_vertex:I0,fog_pars_vertex:P0,fog_fragment:L0,fog_pars_fragment:k0,gradientmap_pars_fragment:D0,lightmap_pars_fragment:N0,lights_lambert_fragment:U0,lights_lambert_pars_fragment:F0,lights_pars_begin:O0,lights_toon_fragment:B0,lights_toon_pars_fragment:G0,lights_phong_fragment:V0,lights_phong_pars_fragment:H0,lights_physical_fragment:W0,lights_physical_pars_fragment:X0,lights_fragment_begin:q0,lights_fragment_maps:j0,lights_fragment_end:Y0,lightprobes_pars_fragment:Z0,logdepthbuf_fragment:J0,logdepthbuf_pars_fragment:$0,logdepthbuf_pars_vertex:K0,logdepthbuf_vertex:Q0,map_fragment:tx,map_pars_fragment:ex,map_particle_fragment:nx,map_particle_pars_fragment:ix,metalnessmap_fragment:sx,metalnessmap_pars_fragment:rx,morphinstance_vertex:ax,morphcolor_vertex:ox,morphnormal_vertex:lx,morphtarget_pars_vertex:cx,morphtarget_vertex:ux,normal_fragment_begin:hx,normal_fragment_maps:fx,normal_pars_fragment:dx,normal_pars_vertex:px,normal_vertex:mx,normalmap_pars_fragment:gx,clearcoat_normal_fragment_begin:xx,clearcoat_normal_fragment_maps:_x,clearcoat_pars_fragment:yx,iridescence_pars_fragment:vx,opaque_fragment:Mx,packing:bx,premultiplied_alpha_fragment:Sx,project_vertex:wx,dithering_fragment:Ax,dithering_pars_fragment:Tx,roughnessmap_fragment:Ex,roughnessmap_pars_fragment:Rx,shadowmap_pars_fragment:Cx,shadowmap_pars_vertex:Ix,shadowmap_vertex:Px,shadowmask_pars_fragment:Lx,skinbase_vertex:kx,skinning_pars_vertex:Dx,skinning_vertex:Nx,skinnormal_vertex:Ux,specularmap_fragment:Fx,specularmap_pars_fragment:Ox,tonemapping_fragment:zx,tonemapping_pars_fragment:Bx,transmission_fragment:Gx,transmission_pars_fragment:Vx,uv_pars_fragment:Hx,uv_pars_vertex:Wx,uv_vertex:Xx,worldpos_vertex:qx,background_vert:jx,background_frag:Yx,backgroundCube_vert:Zx,backgroundCube_frag:Jx,cube_vert:$x,cube_frag:Kx,depth_vert:Qx,depth_frag:t_,distance_vert:e_,distance_frag:n_,equirect_vert:i_,equirect_frag:s_,linedashed_vert:r_,linedashed_frag:a_,meshbasic_vert:o_,meshbasic_frag:l_,meshlambert_vert:c_,meshlambert_frag:u_,meshmatcap_vert:h_,meshmatcap_frag:f_,meshnormal_vert:d_,meshnormal_frag:p_,meshphong_vert:m_,meshphong_frag:g_,meshphysical_vert:x_,meshphysical_frag:__,meshtoon_vert:y_,meshtoon_frag:v_,points_vert:M_,points_frag:b_,shadow_vert:S_,shadow_frag:w_,sprite_vert:A_,sprite_frag:T_},ca=class extends mn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let i={width:t,height:t,depth:1},s=[i,i,i,i,i,i];this.texture=new Gr(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Hn(5,5,5),r=new ui({name:"CubemapFromEquirect",uniforms:vs(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Ue,blending:gs});r.uniforms.tEquirect.value=e;let a=new Nt(s,r),o=e.minFilter;return e.minFilter===_s&&(e.minFilter=sn),new er(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,i=!0,s=!0){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,i,s);t.setRenderTarget(r)}},Nl=class{constructor(t,e){this._renderer=t,this._name=e,this._cubeCamera=new er(1,10,null),this._boxMesh=new Nt(new Hn(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(t,e){let i;return t.mapping===ki||t.mapping===$i?(this._cubemapMaterial===null&&(this._cubemapMaterial=Rd(this._name)),i=this._cubemapMaterial,i.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Ed(this._name)),i=this._equirectMaterial),i.uniforms.envMap.value=t,this.render(e,0,i),e}render(t,e,i){let s=this._boxMesh,r=this._cubeCamera;s.material=i,r.renderTarget=t,r.activeMipmapLevel=e;let a=t.width>>e;t.viewport.set(0,0,a,a),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Rd(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Ed(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function Ul(n,t,e){return new ca(n,{minFilter:_s,generateMipmaps:t,type:Yn,colorSpace:Rr,depthBuffer:e})}function ar(n,t,e){return new ui({name:n,uniforms:t,vertexShader:Kt.cube_vert,fragmentShader:e,side:Ue,blending:gs,depthTest:!1,depthWrite:!1})}function Ed(n){return ar(n+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Rd(n){return ar(n+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var E_=256,Cd=256,R_=512,Gu=class{constructor(t){this._cubeMapGenerator=new Nl(t,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(t,e,i=null){let s=e*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,a=Math.min(Math.max(Ll(6/r),16),E_),o=Math.min(2*a,Cd),l=2/o,c=2/a,u=Math.max(Math.sqrt(Math.max(r*r-c*c/3-l*l/6,0)),.25*c);i!==null&&i.width!==a&&(i.dispose(),i=null),i===null&&(i=Ul(a,!1,!1),i.texture.minFilter=sn);let h=this._getSourceTarget(t);this._blurMaterial===null&&(this._blurMaterial=C_());let f=this._blurMaterial.uniforms;return f.envMap.value=h.texture,f.falloff.value=-.5/(u*u),f.level.value=Math.log2(h.width/o),f.sourceSize.value=o,f.radius.value=a>16?Math.ceil(4*u/l):0,this._cubeMapGenerator.render(i,0,this._blurMaterial),i}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(t){let e=t.image,s=t.mapping===ki||t.mapping===$i?e[0].width||e[0].image.width:e.width/8,r=Math.min(Math.max(Ll(s),Cd),R_);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=Ul(r,!0,!1)),this._cubeMapGenerator.fromTexture(t,this._sourceTarget),this._sourceTarget}};function C_(){return ar("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var St={common:{diffuse:{value:new Pt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ht},alphaMap:{value:null},alphaMapTransform:{value:new Ht},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ht}},envmap:{envMap:{value:null},envMapRotation:{value:new Ht},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ht}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ht}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ht},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ht},normalScale:{value:new jt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ht},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ht}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ht}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ht}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Pt(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new Pt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ht},alphaTest:{value:0},uvTransform:{value:new Ht}},sprite:{diffuse:{value:new Pt(16777215)},opacity:{value:1},center:{value:new jt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ht},alphaMap:{value:null},alphaMapTransform:{value:new Ht},alphaTest:{value:0}}},pi={basic:{uniforms:tn([St.common,St.specularmap,St.envmap,St.aomap,St.lightmap,St.fog]),vertexShader:Kt.meshbasic_vert,fragmentShader:Kt.meshbasic_frag},lambert:{uniforms:tn([St.common,St.specularmap,St.envmap,St.aomap,St.lightmap,St.emissivemap,St.bumpmap,St.normalmap,St.displacementmap,St.fog,St.lights,{emissive:{value:new Pt(0)},envMapIntensity:{value:1}}]),vertexShader:Kt.meshlambert_vert,fragmentShader:Kt.meshlambert_frag},phong:{uniforms:tn([St.common,St.specularmap,St.envmap,St.aomap,St.lightmap,St.emissivemap,St.bumpmap,St.normalmap,St.displacementmap,St.fog,St.lights,{emissive:{value:new Pt(0)},specular:{value:new Pt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Kt.meshphong_vert,fragmentShader:Kt.meshphong_frag},standard:{uniforms:tn([St.common,St.envmap,St.aomap,St.lightmap,St.emissivemap,St.bumpmap,St.normalmap,St.displacementmap,St.roughnessmap,St.metalnessmap,St.fog,St.lights,{emissive:{value:new Pt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Kt.meshphysical_vert,fragmentShader:Kt.meshphysical_frag},toon:{uniforms:tn([St.common,St.aomap,St.lightmap,St.emissivemap,St.bumpmap,St.normalmap,St.displacementmap,St.gradientmap,St.fog,St.lights,{emissive:{value:new Pt(0)}}]),vertexShader:Kt.meshtoon_vert,fragmentShader:Kt.meshtoon_frag},matcap:{uniforms:tn([St.common,St.bumpmap,St.normalmap,St.displacementmap,St.fog,{matcap:{value:null}}]),vertexShader:Kt.meshmatcap_vert,fragmentShader:Kt.meshmatcap_frag},points:{uniforms:tn([St.points,St.fog]),vertexShader:Kt.points_vert,fragmentShader:Kt.points_frag},dashed:{uniforms:tn([St.common,St.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Kt.linedashed_vert,fragmentShader:Kt.linedashed_frag},depth:{uniforms:tn([St.common,St.displacementmap]),vertexShader:Kt.depth_vert,fragmentShader:Kt.depth_frag},normal:{uniforms:tn([St.common,St.bumpmap,St.normalmap,St.displacementmap,{opacity:{value:1}}]),vertexShader:Kt.meshnormal_vert,fragmentShader:Kt.meshnormal_frag},sprite:{uniforms:tn([St.sprite,St.fog]),vertexShader:Kt.sprite_vert,fragmentShader:Kt.sprite_frag},background:{uniforms:{uvTransform:{value:new Ht},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Kt.background_vert,fragmentShader:Kt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ht}},vertexShader:Kt.backgroundCube_vert,fragmentShader:Kt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Kt.cube_vert,fragmentShader:Kt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Kt.equirect_vert,fragmentShader:Kt.equirect_frag},distance:{uniforms:tn([St.common,St.displacementmap,{referencePosition:{value:new W},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Kt.distance_vert,fragmentShader:Kt.distance_frag},shadow:{uniforms:tn([St.lights,St.fog,{color:{value:new Pt(0)},opacity:{value:1}}]),vertexShader:Kt.shadow_vert,fragmentShader:Kt.shadow_frag}};pi.physical={uniforms:tn([pi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ht},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ht},clearcoatNormalScale:{value:new jt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ht},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Ht},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ht},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ht},sheen:{value:0},sheenColor:{value:new Pt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ht},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ht},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ht},transmissionSamplerSize:{value:new jt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ht},attenuationDistance:{value:0},attenuationColor:{value:new Pt(0)},specularColor:{value:new Pt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ht},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ht},anisotropyVector:{value:new jt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ht}}]),vertexShader:Kt.meshphysical_vert,fragmentShader:Kt.meshphysical_frag};var kl={r:0,b:0,g:0},I_=new ue,Zd=new Ht;Zd.set(-1,0,0,0,1,0,0,0,1);function P_(n,t,e,i,s,r){let a=new Pt(0),o=s===!0?0:1,l,c,u=null,h=0,f=null,d=new WeakMap,p=null;function v(C){let A=C.isScene===!0?C.background:null;if(A&&A.isTexture){let x=A.mapping;(x===ki||x===$i||x===Kr||x===Qr)&&C.backgroundBlurriness>0&&A.isPMREMTexture===!1?A=m(C):A=t.get(A)}return A}function m(C){let A=C.background,x=d.get(C);x===void 0&&(x={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){x.texture.removeEventListener("dispose",x.onTextureDispose),x.texture=null,x.renderTarget.dispose(),x.renderTarget=null}},d.set(C,x));let T=C.backgroundBlurriness;if(x.texture!==A||x.version!==A.pmremVersion||x.blurriness!==T){let N=A.image;if(!(N&&(A.isCubeTexture===!0?N.length===6&&N.includes(void 0)===!1:N.height>0)))return null;p===null&&(p=new Gu(n)),x.renderTarget=p.fromTexture(A,T,x.renderTarget),x.texture!==A&&(x.texture!==null&&x.texture.removeEventListener("dispose",x.onTextureDispose),A.addEventListener("dispose",x.onTextureDispose),x.texture=A),x.version=A.pmremVersion,x.blurriness=T}return x.renderTarget.texture}function g(C){let A=!1,x=v(C);x===null?E(a,o):x&&x.isColor&&(E(x,1),A=!0);let T=n.xr.getEnvironmentBlendMode();T==="additive"?e.buffers.color.setClear(0,0,0,1,r):T==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(n.autoClear||A)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function _(C,A){let x=v(A);x&&x.isCubeTexture?(c===void 0&&(c=new Nt(new Hn(1,1,1),new ui({name:"BackgroundCubeMaterial",uniforms:vs(pi.backgroundCube.uniforms),vertexShader:pi.backgroundCube.vertexShader,fragmentShader:pi.backgroundCube.fragmentShader,side:Ue,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(T,N,R){this.matrixWorld.copyPosition(R.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(c)),c.material.uniforms.envMap.value=x,c.material.uniforms.backgroundBlurriness.value=A.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=A.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(I_.makeRotationFromEuler(A.backgroundRotation)).transpose(),x.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(Zd),c.material.toneMapped=ie.getTransfer(x.colorSpace)!==ce,(u!==x||h!==x.version||f!==n.toneMapping)&&(c.material.needsUpdate=!0,u=x,h=x.version,f=n.toneMapping),c.layers.enableAll(),C.unshift(c,c.geometry,c.material,0,0,null)):x&&x.isTexture&&(l===void 0&&(l=new Nt(new Xn(2,2),new ui({name:"BackgroundMaterial",uniforms:vs(pi.background.uniforms),vertexShader:pi.background.vertexShader,fragmentShader:pi.background.fragmentShader,side:Ji,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=x,l.material.uniforms.backgroundIntensity.value=A.backgroundIntensity,l.material.toneMapped=ie.getTransfer(x.colorSpace)!==ce,x.matrixAutoUpdate===!0&&x.updateMatrix(),l.material.uniforms.uvTransform.value.copy(x.matrix),(u!==x||h!==x.version||f!==n.toneMapping)&&(l.material.needsUpdate=!0,u=x,h=x.version,f=n.toneMapping),l.layers.enableAll(),C.unshift(l,l.geometry,l.material,0,0,null))}function E(C,A){C.getRGB(kl,Iu(n)),e.buffers.color.setClear(kl.r,kl.g,kl.b,A,r)}function b(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),d=new WeakMap,p!==null&&(p.dispose(),p=null)}return{getClearColor:function(){return a},setClearColor:function(C,A=1){a.set(C),o=A,E(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(C){o=C,E(a,o)},render:g,addToRenderList:_,dispose:b}}function L_(n,t){let e=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=f(null),r=s,a=!1;function o(F,L,k,O,H){let Z=!1,z=h(F,O,k,L);r!==z&&(r=z,c(r.object)),Z=d(F,O,k,H),Z&&p(F,O,k,H),H!==null&&t.update(H,n.ELEMENT_ARRAY_BUFFER),(Z||a)&&(a=!1,b(F,L,k,O),H!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,t.get(H).buffer))}function l(){return n.createVertexArray()}function c(F){return n.bindVertexArray(F)}function u(F){return n.deleteVertexArray(F)}function h(F,L,k,O){let H=O.wireframe===!0,Z=i[L.id];Z===void 0&&(Z={},i[L.id]=Z);let z=F.isInstancedMesh===!0?F.id:0,J=Z[z];J===void 0&&(J={},Z[z]=J);let X=J[k.id];X===void 0&&(X={},J[k.id]=X);let K=X[H];return K===void 0&&(K=f(l()),X[H]=K),K}function f(F){let L=[],k=[],O=[];for(let H=0;H<e;H++)L[H]=0,k[H]=0,O[H]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:L,enabledAttributes:k,attributeDivisors:O,object:F,attributes:{},index:null}}function d(F,L,k,O){let H=r.attributes,Z=L.attributes,z=0,J=k.getAttributes();for(let X in J)if(J[X].location>=0){let dt=H[X],ut=Z[X];if(ut===void 0&&(X==="instanceMatrix"&&F.instanceMatrix&&(ut=F.instanceMatrix),X==="instanceColor"&&F.instanceColor&&(ut=F.instanceColor)),dt===void 0||dt.attribute!==ut||ut&&dt.data!==ut.data)return!0;z++}return r.attributesNum!==z||r.index!==O}function p(F,L,k,O){let H={},Z=L.attributes,z=0,J=k.getAttributes();for(let X in J)if(J[X].location>=0){let dt=Z[X];dt===void 0&&(X==="instanceMatrix"&&F.instanceMatrix&&(dt=F.instanceMatrix),X==="instanceColor"&&F.instanceColor&&(dt=F.instanceColor));let ut={};ut.attribute=dt,dt&&dt.data&&(ut.data=dt.data),H[X]=ut,z++}r.attributes=H,r.attributesNum=z,r.index=O}function v(){let F=r.newAttributes;for(let L=0,k=F.length;L<k;L++)F[L]=0}function m(F){g(F,0)}function g(F,L){let k=r.newAttributes,O=r.enabledAttributes,H=r.attributeDivisors;k[F]=1,O[F]===0&&(n.enableVertexAttribArray(F),O[F]=1),H[F]!==L&&(n.vertexAttribDivisor(F,L),H[F]=L)}function _(){let F=r.newAttributes,L=r.enabledAttributes;for(let k=0,O=L.length;k<O;k++)L[k]!==F[k]&&(n.disableVertexAttribArray(k),L[k]=0)}function E(F,L,k,O,H,Z,z){z===!0?n.vertexAttribIPointer(F,L,k,H,Z):n.vertexAttribPointer(F,L,k,O,H,Z)}function b(F,L,k,O){v();let H=O.attributes,Z=k.getAttributes(),z=L.defaultAttributeValues;for(let J in Z){let X=Z[J];if(X.location>=0){let K=H[J];if(K===void 0&&(J==="instanceMatrix"&&F.instanceMatrix&&(K=F.instanceMatrix),J==="instanceColor"&&F.instanceColor&&(K=F.instanceColor)),K!==void 0){let dt=K.normalized,ut=K.itemSize,qt=t.get(K);if(qt===void 0)continue;let it=qt.buffer,G=qt.type,Q=qt.bytesPerElement,at=G===n.INT||G===n.UNSIGNED_INT||K.gpuType===Yo;if(K.isInterleavedBufferAttribute){let rt=K.data,At=rt.isInterleavedBuffer===!0?rt.stride:rt.itemSize,Jt=K.offset;if(rt.isInstancedInterleavedBuffer||rt.isInstancedBufferAttribute){for(let It=0;It<X.locationSize;It++)g(X.location+It,rt.meshPerAttribute);F.isInstancedMesh!==!0&&O._maxInstanceCount===void 0&&(O._maxInstanceCount=rt.meshPerAttribute*rt.count)}else for(let It=0;It<X.locationSize;It++)m(X.location+It);n.bindBuffer(n.ARRAY_BUFFER,it);for(let It=0;It<X.locationSize;It++)E(X.location+It,ut/X.locationSize,G,dt,At*Q,(Jt+ut/X.locationSize*It)*Q,at)}else{if(K.isInstancedBufferAttribute){for(let rt=0;rt<X.locationSize;rt++)g(X.location+rt,K.meshPerAttribute);F.isInstancedMesh!==!0&&O._maxInstanceCount===void 0&&(O._maxInstanceCount=K.meshPerAttribute*K.count)}else for(let rt=0;rt<X.locationSize;rt++)m(X.location+rt);n.bindBuffer(n.ARRAY_BUFFER,it);for(let rt=0;rt<X.locationSize;rt++)E(X.location+rt,ut/X.locationSize,G,dt,ut*Q,ut/X.locationSize*rt*Q,at)}}else if(z!==void 0){let dt=z[J];if(dt!==void 0)switch(dt.length){case 2:n.vertexAttrib2fv(X.location,dt);break;case 3:n.vertexAttrib3fv(X.location,dt);break;case 4:n.vertexAttrib4fv(X.location,dt);break;default:n.vertexAttrib1fv(X.location,dt)}}}}_()}function C(){N();for(let F in i){let L=i[F];for(let k in L){let O=L[k];for(let H in O){let Z=O[H];for(let z in Z)u(Z[z].object),delete Z[z];delete O[H]}}delete i[F]}}function A(F){if(i[F.id]===void 0)return;let L=i[F.id];for(let k in L){let O=L[k];for(let H in O){let Z=O[H];for(let z in Z)u(Z[z].object),delete Z[z];delete O[H]}}delete i[F.id]}function x(F){for(let L in i){let k=i[L];for(let O in k){let H=k[O];if(H[F.id]===void 0)continue;let Z=H[F.id];for(let z in Z)u(Z[z].object),delete Z[z];delete H[F.id]}}}function T(F){for(let L in i){let k=i[L],O=F.isInstancedMesh===!0?F.id:0,H=k[O];if(H!==void 0){for(let Z in H){let z=H[Z];for(let J in z)u(z[J].object),delete z[J];delete H[Z]}delete k[O],Object.keys(k).length===0&&delete i[L]}}}function N(){R(),a=!0,r!==s&&(r=s,c(r.object))}function R(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:N,resetDefaultState:R,dispose:C,releaseStatesOfGeometry:A,releaseStatesOfObject:T,releaseStatesOfProgram:x,initAttributes:v,enableAttribute:m,disableUnusedAttributes:_}}function k_(n,t,e){let i;function s(l){i=l}function r(l,c){n.drawArrays(i,l,c),e.update(c,i,1)}function a(l,c,u){u!==0&&(n.drawArraysInstanced(i,l,c,u),e.update(c,i,u))}function o(l,c,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,c,0,u);let f=0;for(let d=0;d<u;d++)f+=c[d];e.update(f,i,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function D_(n,t,e,i){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let x=t.get("EXT_texture_filter_anisotropic");s=n.getParameter(x.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(x){return!(x!==Zn&&i.convert(x)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(x){let T=x===Yn&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(x!==hn&&x!==xn&&!T&&i.convert(x)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE))}function l(x){if(x==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";x="mediump"}return x==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",u=l(c);u!==c&&(Vt("WebGLRenderer:",c,"not supported, using",u,"instead."),c=u);let h=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),f=e.logarithmicDepthBuffer===!0&&h===!1;e.reversedDepthBuffer===!0&&h===!1&&Vt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&h===!0&&Vt("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let d=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),p=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=n.getParameter(n.MAX_TEXTURE_SIZE),m=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),g=n.getParameter(n.MAX_VERTEX_ATTRIBS),_=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),E=n.getParameter(n.MAX_VARYING_VECTORS),b=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),C=n.getParameter(n.MAX_SAMPLES),A=n.getParameter(n.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:f,reversedDepthBuffer:h,maxTextures:d,maxVertexTextures:p,maxTextureSize:v,maxCubemapSize:m,maxAttributes:g,maxVertexUniforms:_,maxVaryings:E,maxFragmentUniforms:b,maxSamples:C,samples:A}}function N_(n){let t=this,e=null,i=0,s=!1,r=!1,a=new Gn,o=new Ht,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(h,f){let d=h.length!==0||f||i!==0||s;return s=f,i=h.length,d},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(h,f){e=u(h,f,0)},this.setState=function(h,f,d){let p=h.clippingPlanes,v=h.clipIntersection,m=h.clipShadows,g=n.get(h);if(!s||p===null||p.length===0||r&&!m)r?u(null):c();else{let _=r?0:i,E=_*4,b=g.clippingState||null;l.value=b,b=u(p,f,E,d);for(let C=0;C!==E;++C)b[C]=e[C];g.clippingState=b,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=_}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function u(h,f,d,p){let v=h!==null?h.length:0,m=null;if(v!==0){if(m=l.value,p!==!0||m===null){let g=d+v*4,_=f.matrixWorldInverse;o.getNormalMatrix(_),(m===null||m.length<g)&&(m=new Float32Array(g));for(let E=0,b=d;E!==v;++E,b+=4)a.copy(h[E]).applyMatrix4(_,o),a.normal.toArray(m,b),m[b+3]=a.constant}l.value=m,l.needsUpdate=!0}return t.numPlanes=v,t.numIntersection=0,m}}var Id=256,U_=3,F_=20,Jd=256,$d=16,O_=3,z_=new W,B_=new Pt,Fl=class n{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new Nl(t,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,i=.1,s=100,r={}){let{size:a=256,position:o=z_}=r,l=this._renderer;this._setSize(a);let c=this._allocateTarget(),u=this._getSourceTarget(!0);e>0&&(u.texture.mipmapsAutoUpdate=!1);let h=l.autoClear,f=l.autoClearColor,d=l.autoClearDepth,p=l.autoClearStencil,v=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,v===null&&(t.background=l.getClearColor(B_));let m=new er(i,s,u);return m.position.copy(o),m.update(l,t),l.autoClear=h,l.autoClearColor=f,l.autoClearDepth=d,l.autoClearStencil=p,t.background=v,e>0&&(u.texture.mipmapsAutoUpdate=!0,this._blur(c,e)),this._applyPMREM(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(Id,Ll(t))}_fromTexture(t,e){t.mapping===ki||t.mapping===$i?this._setSize(t.image.length===0?Id:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let i=e||this._allocateTarget();return this._cubeMapGenerator.fromTexture(t,this._getSourceTarget()),this._applyPMREM(i),i}_allocateTarget(){let t=this._cubeSize,e=Ul(t,!1,!1),i=Math.log2(t)-U_;for(let s=0;s<=i;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==e||t&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=Ul(e,!0,t)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=G_(),this._integrationMaterial=V_());let e=this._cubeSize,i=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/$d);for(let a=0;a<=i;a++){let o=n.lodToRoughness(a,i);if(a>i-O_)r.roughness.value=o,this._cubeMapGenerator.render(t,a,this._integrationMaterial);else{let l=o>0?Math.log2(e)+.5*Math.log2(6/(Jd*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=l,this._cubeMapGenerator.render(t,a,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=H_());let i=this._blurMaterial,s=i.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(t,0,i),s.envMap.value=t.texture,this._cubeMapGenerator.render(r,0,i)}};function G_(){return ar("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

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
	`)}function V_(){return ar("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:$d}},`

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
	`)}function H_(){return ar("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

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
	`)}function W_(n){let t=new WeakMap,e=new WeakMap,i=null;function s(f,d=!1){return f==null?null:d?a(f):r(f)}function r(f){if(f&&f.isTexture){let d=f.mapping;if(d===Kr||d===Qr)if(t.has(f)){let p=t.get(f).texture;return o(p,f.mapping)}else{let p=f.image;if(p&&p.height>0){let v=new ca(p.height);return v.fromEquirectangularTexture(n,f),t.set(f,v),f.addEventListener("dispose",c),o(v.texture,f.mapping)}else return null}}return f}function a(f){if(f&&f.isTexture&&f.isPMREMTexture!==!0){let d=f.mapping,p=d===Kr||d===Qr,v=d===ki||d===$i;if(p||v){let m=e.get(f),g=m!==void 0?m.texture.pmremVersion:0;if(f.isRenderTargetTexture&&f.pmremVersion!==g)return i===null&&(i=new Fl(n)),m=p?i.fromEquirectangular(f,m):i.fromCubemap(f,m),m.texture.pmremVersion=f.pmremVersion,e.set(f,m),m.texture;if(m!==void 0)return m.texture;{let _=f.image;return p&&_&&_.height>0||v&&_&&l(_)?(i===null&&(i=new Fl(n)),m=p?i.fromEquirectangular(f):i.fromCubemap(f),m.texture.pmremVersion=f.pmremVersion,e.set(f,m),f.addEventListener("dispose",u),m.texture):null}}}return f}function o(f,d){return d===Kr?f.mapping=ki:d===Qr&&(f.mapping=$i),f}function l(f){let d=0,p=6;for(let v=0;v<p;v++)f[v]!==void 0&&d++;return d===p}function c(f){let d=f.target;d.removeEventListener("dispose",c);let p=t.get(d);p!==void 0&&(t.delete(d),p.dispose())}function u(f){let d=f.target;d.removeEventListener("dispose",u);let p=e.get(d);p!==void 0&&(e.delete(d),p.dispose())}function h(){t=new WeakMap,e=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:s,dispose:h}}function X_(n){let t={};function e(i){if(t[i]!==void 0)return t[i];let s=n.getExtension(i);return t[i]=s,s}return{has:function(i){return e(i)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(i){let s=e(i);return s===null&&ai("WebGLRenderer: "+i+" extension not supported."),s}}}function q_(n,t,e,i){let s={},r=new WeakMap,a=new FinalizationRegistry(p=>delete s[p]);function o(p){l(p.target)}function l(p){p.index!==null&&t.remove(p.index);for(let m in p.attributes)t.remove(p.attributes[m]);p.removeEventListener("dispose",o),delete s[p.id],a.unregister(p);let v=r.get(p);v&&(t.remove(v),r.delete(p)),i.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,e.memory.geometries--}function c(p,v){return s[v.id]!==void 0||(v.addEventListener("dispose",o),s[v.id]=new WeakRef(v),a.register(v,v.id,v),e.memory.geometries++),v}function u(p){let v=p.attributes;for(let m in v)t.update(v[m],n.ARRAY_BUFFER)}function h(p){let v=p.index,m=p.attributes.position,g=0;if(m===void 0)return;let _=v!==null?v.count:m.count-1,E=m.count>=65535?Fr:ds,b=new E(Math.ceil(_/3)*6,1),C=b.array;if(v!==null){let x=v.array;g=v.version;for(let T=0,N=0;T<_;T+=3){let R=x[T+0],F=x[T+1],L=x[T+2];C[N++]=R,C[N++]=F,C[N++]=F,C[N++]=L,C[N++]=L,C[N++]=R}}else{g=m.version;for(let x=0,T=0;x<_;x+=3){let N=x+0,R=x+1,F=x+2;C[T++]=N,C[T++]=R,C[T++]=R,C[T++]=F,C[T++]=F,C[T++]=N}}b.version=g;let A=r.get(p);A&&t.remove(A),r.set(p,b)}function f(p){let v=r.get(p);if(v){let m=p.index;m!==null&&v.version<m.version&&h(p)}else h(p);return r.get(p)}function d(){for(let p in s){let v=s[p].deref();v!==void 0&&l(v)}}return{get:c,update:u,getWireframeAttribute:f,dispose:d}}function j_(n,t,e){let i;function s(h){i=h}let r,a;function o(h){r=h.type,a=h.bytesPerElement}function l(h,f){n.drawElements(i,f,r,h*a),e.update(f,i,1)}function c(h,f,d){d!==0&&(n.drawElementsInstanced(i,f,r,h*a,d),e.update(f,i,d))}function u(h,f,d){if(d===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,f,0,r,h,0,d);let v=0;for(let m=0;m<d;m++)v+=f[m];e.update(v,i,1)}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=u}function Y_(n){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,a,o){switch(e.calls++,a){case n.TRIANGLES:e.triangles+=o*(r/3);break;case n.LINES:e.lines+=o*(r/2);break;case n.LINE_STRIP:e.lines+=o*(r-1);break;case n.LINE_LOOP:e.lines+=o*r;break;case n.POINTS:e.points+=o*r;break;default:Bt("WebGLInfo: Unknown draw mode:",a);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:i}}function Z_(n,t,e){let i=new WeakMap,s=new ge;function r(a,o,l){let c=a.morphTargetInfluences,u=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,h=u!==void 0?u.length:0,f=i.get(o);if(f===void 0||f.count!==h){let N=function(){x.dispose(),i.delete(o),o.removeEventListener("dispose",N)};f!==void 0&&f.texture.dispose();let d=o.morphAttributes.position!==void 0,p=o.morphAttributes.normal!==void 0,v=o.morphAttributes.color!==void 0,m=o.morphAttributes.position||[],g=o.morphAttributes.normal||[],_=o.morphAttributes.color||[],E=0;d===!0&&(E=1),p===!0&&(E=2),v===!0&&(E=3);let b=o.attributes.position.count*E,C=1;b>t.maxTextureSize&&(C=Math.ceil(b/t.maxTextureSize),b=t.maxTextureSize);let A=new Float32Array(b*C*4*h),x=new Pr(A,b,C,h);x.type=xn,x.needsUpdate=!0;let T=E*4;for(let R=0;R<h;R++){let F=m[R],L=g[R],k=_[R],O=b*C*4*R;for(let H=0;H<F.count;H++){let Z=H*T;d===!0&&(s.fromBufferAttribute(F,H),A[O+Z+0]=s.x,A[O+Z+1]=s.y,A[O+Z+2]=s.z,A[O+Z+3]=0),p===!0&&(s.fromBufferAttribute(L,H),A[O+Z+4]=s.x,A[O+Z+5]=s.y,A[O+Z+6]=s.z,A[O+Z+7]=0),v===!0&&(s.fromBufferAttribute(k,H),A[O+Z+8]=s.x,A[O+Z+9]=s.y,A[O+Z+10]=s.z,A[O+Z+11]=k.itemSize===4?s.w:1)}}f={count:h,texture:x,size:new jt(b,C)},i.set(o,f),o.addEventListener("dispose",N)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",a.morphTexture,e);else{let d=0;for(let v=0;v<c.length;v++)d+=c[v];let p=o.morphTargetsRelative?1:1-d;l.getUniforms().setValue(n,"morphTargetBaseInfluence",p),l.getUniforms().setValue(n,"morphTargetInfluences",c)}l.getUniforms().setValue(n,"morphTargetsTexture",f.texture,e),l.getUniforms().setValue(n,"morphTargetsTextureSize",f.size)}return{update:r}}function J_(n,t,e,i,s){let r=new WeakMap;function a(c){let u=s.render.frame,h=c.geometry,f=t.get(c,h);if(r.get(f)!==u&&(t.update(f),r.set(f,u)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==u&&(e.update(c.instanceMatrix,n.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,n.ARRAY_BUFFER),r.set(c,u))),c.isSkinnedMesh){let d=c.skeleton;r.get(d)!==u&&(d.update(),r.set(d,u))}return f}function o(){r=new WeakMap}function l(c){let u=c.target;u.removeEventListener("dispose",l),i.releaseStatesOfObject(u),e.remove(u.instanceMatrix),u.instanceColor!==null&&e.remove(u.instanceColor)}return{update:a,dispose:o}}var $_={[cu]:"LINEAR_TONE_MAPPING",[uu]:"REINHARD_TONE_MAPPING",[hu]:"CINEON_TONE_MAPPING",[fu]:"ACES_FILMIC_TONE_MAPPING",[pu]:"AGX_TONE_MAPPING",[mu]:"NEUTRAL_TONE_MAPPING",[du]:"CUSTOM_TONE_MAPPING"};function K_(n,t,e,i,s,r){let a=new mn(t,e,{type:n,depthBuffer:s,stencilBuffer:r,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=null,u=new ve;u.setAttribute("position",new Xt([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute("uv",new Xt([0,2,0,0,2,0],2));let h=new Io({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),f=new Nt(u,h),d=new Zr(-1,1,1,-1,0,1),p=null,v=null,m=!1,g,_=null,E=[],b=!1,C=performance.now();this.setSize=function(A,x){a.setSize(A,x),o!==null&&o.setSize(A,x),l!==null&&l.setSize(A,x);for(let T=0;T<E.length;T++){let N=E[T];N.setSize&&N.setSize(A,x)}},this.setEffects=function(A){E=A,b=E.length>0&&E[0].isRenderPass===!0;let x=a.width,T=a.height;E.length>0&&o===null&&(o=new mn(x,T,{type:Yn,depthBuffer:!1,stencilBuffer:!1}),l=new mn(x,T,{type:Yn,depthBuffer:!1,stencilBuffer:!1}));let N=s===!0&&E.some(R=>R.needsDepthTexture===!0);N!==(a.depthTexture!==null)&&(N===!0&&c===null&&(c=new Pi(x,T),r===!0&&(c.format=fi,c.type=ys)),a.dispose(),a.depthTexture=N?c:null,a.resolveDepthBuffer=N,a.storeMultisampledDepthBuffer=N);for(let R=0;R<E.length;R++){let F=E[R];F.setSize&&F.setSize(x,T),N&&F.needsDepthTexture===!0&&F.setDepthTexture&&F.setDepthTexture(c)}},this.begin=function(A,x){if(m||A.toneMapping===hi&&E.length===0)return!1;if(_=x,x!==null){let T=x.width,N=x.height;(a.width!==T||a.height!==N)&&this.setSize(T,N)}return b===!1&&A.setRenderTarget(a),g=A.toneMapping,A.toneMapping=hi,!0},this.hasRenderPass=function(){return b},this.end=function(A){A.toneMapping=g,m=!0;let x=performance.now(),T=(x-C)/1e3;C=x;let N=a,R=o;for(let F=0;F<E.length;F++){let L=E[F];L.enabled!==!1&&(L.render(A,R,N,T),L.needsSwap!==!1&&(N=R,R=R===o?l:o))}if(p!==A.outputColorSpace||v!==A.toneMapping){p=A.outputColorSpace,v=A.toneMapping,h.defines={},ie.getTransfer(p)===ce&&(h.defines.SRGB_TRANSFER="");let F=$_[v];F&&(h.defines[F]=""),h.needsUpdate=!0}h.uniforms.tDiffuse.value=N.texture,A.setRenderTarget(_),A.render(f,d),_=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),u.dispose(),h.dispose()}}var Kd=new rn,Qd=new Pi(1,1),tp=new Vr(1),ep=new Pr,np=new Eo,ip=new Gr,Pd=[],Ld=[],kd=new Float32Array(16),Dd=new Float32Array(9),Nd=new Float32Array(4);function or(n,t,e){let i=n[0];if(i<=0||i>0)return n;let s=t*e,r=Pd[s];if(r===void 0&&(r=new Float32Array(s),Pd[s]=r),t!==0){i.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,n[a].toArray(r,o)}return r}function Fe(n,t){if(n.length!==t.length)return!1;for(let e=0,i=n.length;e<i;e++)if(n[e]!==t[e])return!1;return!0}function Oe(n,t){for(let e=0,i=t.length;e<i;e++)n[e]=t[e]}function zl(n,t){let e=Ld[t];e===void 0&&(e=new Int32Array(t),Ld[t]=e);for(let i=0;i!==t;++i)e[i]=n.allocateTextureUnit();return e}function Q_(n,t){let e=this.cache;e[0]!==t&&(n.uniform1f(this.addr,t),e[0]=t)}function ty(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Fe(e,t))return;n.uniform2fv(this.addr,t),Oe(e,t)}}function ey(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(n.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Fe(e,t))return;n.uniform3fv(this.addr,t),Oe(e,t)}}function ny(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Fe(e,t))return;n.uniform4fv(this.addr,t),Oe(e,t)}}function iy(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(Fe(e,t))return;n.uniformMatrix2fv(this.addr,!1,t),Oe(e,t)}else{if(Fe(e,i))return;Nd.set(i),n.uniformMatrix2fv(this.addr,!1,Nd),Oe(e,i)}}function sy(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(Fe(e,t))return;n.uniformMatrix3fv(this.addr,!1,t),Oe(e,t)}else{if(Fe(e,i))return;Dd.set(i),n.uniformMatrix3fv(this.addr,!1,Dd),Oe(e,i)}}function ry(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(Fe(e,t))return;n.uniformMatrix4fv(this.addr,!1,t),Oe(e,t)}else{if(Fe(e,i))return;kd.set(i),n.uniformMatrix4fv(this.addr,!1,kd),Oe(e,i)}}function ay(n,t){let e=this.cache;t=Number(t),e[0]!==t&&(n.uniform1i(this.addr,t),e[0]=t)}function oy(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Fe(e,t))return;n.uniform2iv(this.addr,t),Oe(e,t)}}function ly(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Fe(e,t))return;n.uniform3iv(this.addr,t),Oe(e,t)}}function cy(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Fe(e,t))return;n.uniform4iv(this.addr,t),Oe(e,t)}}function uy(n,t){let e=this.cache;e[0]!==t&&(n.uniform1ui(this.addr,t),e[0]=t)}function hy(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Fe(e,t))return;n.uniform2uiv(this.addr,t),Oe(e,t)}}function fy(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Fe(e,t))return;n.uniform3uiv(this.addr,t),Oe(e,t)}}function dy(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Fe(e,t))return;n.uniform4uiv(this.addr,t),Oe(e,t)}}function Bl(n){return n.version===0&&(n.compareFunction=Tu,n.needsUpdate=!0),n}function py(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?r=Bl(Qd):r=Kd,e.setTexture2D(t||r,s)}function my(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture3D(t||np,s)}function gy(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_CUBE_SHADOW?r=Bl(tp):r=ip,e.setTextureCube(t||r,s)}function xy(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture2DArray(t||ep,s)}function _y(n){switch(n){case 5126:return Q_;case 35664:return ty;case 35665:return ey;case 35666:return ny;case 35674:return iy;case 35675:return sy;case 35676:return ry;case 5124:case 35670:return ay;case 35667:case 35671:return oy;case 35668:case 35672:return ly;case 35669:case 35673:return cy;case 5125:return uy;case 36294:return hy;case 36295:return fy;case 36296:return dy;case 35678:case 36198:case 36298:case 36306:case 35682:return py;case 35679:case 36299:case 36307:return my;case 35680:case 36300:case 36308:case 36293:return gy;case 36289:case 36303:case 36311:case 36292:return xy}}function yy(n,t){n.uniform1fv(this.addr,t)}function vy(n,t){let e=or(t,this.size,2);n.uniform2fv(this.addr,e)}function My(n,t){let e=or(t,this.size,3);n.uniform3fv(this.addr,e)}function by(n,t){let e=or(t,this.size,4);n.uniform4fv(this.addr,e)}function Sy(n,t){let e=or(t,this.size,4);n.uniformMatrix2fv(this.addr,!1,e)}function wy(n,t){let e=or(t,this.size,9);n.uniformMatrix3fv(this.addr,!1,e)}function Ay(n,t){let e=or(t,this.size,16);n.uniformMatrix4fv(this.addr,!1,e)}function Ty(n,t){n.uniform1iv(this.addr,t)}function Ey(n,t){n.uniform2iv(this.addr,t)}function Ry(n,t){n.uniform3iv(this.addr,t)}function Cy(n,t){n.uniform4iv(this.addr,t)}function Iy(n,t){n.uniform1uiv(this.addr,t)}function Py(n,t){n.uniform2uiv(this.addr,t)}function Ly(n,t){n.uniform3uiv(this.addr,t)}function ky(n,t){n.uniform4uiv(this.addr,t)}function Dy(n,t,e){let i=this.cache,s=t.length,r=zl(e,s);Fe(i,r)||(n.uniform1iv(this.addr,r),Oe(i,r));let a;this.type===n.SAMPLER_2D_SHADOW?a=Bl(Qd):a=Kd;for(let o=0;o!==s;++o)e.setTexture2D(t[o]||a,r[o])}function Ny(n,t,e){let i=this.cache,s=t.length,r=zl(e,s);Fe(i,r)||(n.uniform1iv(this.addr,r),Oe(i,r));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||np,r[a])}function Uy(n,t,e){let i=this.cache,s=t.length,r=zl(e,s);Fe(i,r)||(n.uniform1iv(this.addr,r),Oe(i,r));let a;this.type===n.SAMPLER_CUBE_SHADOW?a=Bl(tp):a=ip;for(let o=0;o!==s;++o)e.setTextureCube(t[o]||a,r[o])}function Fy(n,t,e){let i=this.cache,s=t.length,r=zl(e,s);Fe(i,r)||(n.uniform1iv(this.addr,r),Oe(i,r));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||ep,r[a])}function Oy(n){switch(n){case 5126:return yy;case 35664:return vy;case 35665:return My;case 35666:return by;case 35674:return Sy;case 35675:return wy;case 35676:return Ay;case 5124:case 35670:return Ty;case 35667:case 35671:return Ey;case 35668:case 35672:return Ry;case 35669:case 35673:return Cy;case 5125:return Iy;case 36294:return Py;case 36295:return Ly;case 36296:return ky;case 35678:case 36198:case 36298:case 36306:case 35682:return Dy;case 35679:case 36299:case 36307:return Ny;case 35680:case 36300:case 36308:case 36293:return Uy;case 36289:case 36303:case 36311:case 36292:return Fy}}var Vu=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=_y(e.type)}},Hu=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Oy(e.type)}},Wu=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(t,e[o.id],i)}}},zu=/(\w+)(\])?(\[|\.)?/g;function Ud(n,t){n.seq.push(t),n.map[t.id]=t}function zy(n,t,e){let i=n.name,s=i.length;for(zu.lastIndex=0;;){let r=zu.exec(i),a=zu.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){Ud(e,c===void 0?new Vu(o,n,t):new Hu(o,n,t));break}else{let h=e.map[o];h===void 0&&(h=new Wu(o),Ud(e,h)),e=h}}}var rr=class{constructor(t,e){this.seq=[],this.map={};let i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let a=0;a<i;++a){let o=t.getActiveUniform(e,a),l=t.getUniformLocation(e,o.name);zy(o,l,this)}let s=[],r=[];for(let a of this.seq)a.type===t.SAMPLER_2D_SHADOW||a.type===t.SAMPLER_CUBE_SHADOW||a.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,i,s){let r=this.map[e];r!==void 0&&r.setValue(t,i,s)}setOptional(t,e,i){let s=e[i];s!==void 0&&this.setValue(t,i,s)}static upload(t,e,i,s){for(let r=0,a=e.length;r!==a;++r){let o=e[r],l=i[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,s)}}static seqWithValue(t,e){let i=[];for(let s=0,r=t.length;s!==r;++s){let a=t[s];a.id in e&&i.push(a)}return i}};function Fd(n,t,e){let i=n.createShader(t);return n.shaderSource(i,e),n.compileShader(i),i}var By=37297,Gy=0;function Vy(n,t){let e=n.split(`
`),i=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=s;a<r;a++){let o=a+1;i.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return i.join(`
`)}var Od=new Ht;function Hy(n){ie._getMatrix(Od,ie.workingColorSpace,n);let t=`mat3( ${Od.elements.map(e=>e.toFixed(4))} )`;switch(ie.getTransfer(n)){case Cr:return[t,"LinearTransferOETF"];case ce:return[t,"sRGBTransferOETF"];default:return Vt("WebGLProgram: Unsupported color space: ",n),[t,"LinearTransferOETF"]}}function zd(n,t,e){let i=n.getShaderParameter(t,n.COMPILE_STATUS),r=(n.getShaderInfoLog(t)||"").trim();if(i&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return e.toUpperCase()+`

`+r+`

`+Vy(n.getShaderSource(t),o)}else return r}function Wy(n,t){let e=Hy(t);return[`vec4 ${n}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var Xy={[cu]:"Linear",[uu]:"Reinhard",[hu]:"Cineon",[fu]:"ACESFilmic",[pu]:"AgX",[mu]:"Neutral",[du]:"Custom"};function qy(n,t){let e=Xy[t];return e===void 0?(Vt("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+n+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+n+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var Dl=new W;function jy(){ie.getLuminanceCoefficients(Dl);let n=Dl.x.toFixed(4),t=Dl.y.toFixed(4),e=Dl.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Yy(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(la).join(`
`)}function Zy(n){let t=[];for(let e in n){let i=n[e];i!==!1&&t.push("#define "+e+" "+i)}return t.join(`
`)}function Jy(n,t){let e={},i=n.getProgramParameter(t,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=n.getActiveAttrib(t,s),a=r.name,o=1;r.type===n.FLOAT_MAT2&&(o=2),r.type===n.FLOAT_MAT3&&(o=3),r.type===n.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:n.getAttribLocation(t,a),locationSize:o}}return e}function la(n){return n!==""}function Bd(n,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return n.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function Gd(n,t){return n.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var $y=/^[ \t]*#include +<([\w\d./]+)>/gm;function Xu(n){return n.replace($y,Ky)}function Ky(n,t){let e=Kt[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return Xu(e)}var Qy=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Vd(n){return n.replace(Qy,tv)}function tv(n,t,e,i){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Hd(n){let t=`precision ${n.precision} float;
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
#define LOW_PRECISION`),t}var ev={[$r]:"SHADOWMAP_TYPE_PCF",[nr]:"SHADOWMAP_TYPE_VSM"};function nv(n){return ev[n.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var iv={[$i]:"ENVMAP_MODE_REFRACTION"};function sv(n){return n.envMap===!1?"ENVMAP_MODE_REFLECTION":iv[n.envMapMode]||"ENVMAP_MODE_REFLECTION"}var rv={[qo]:"ENVMAP_BLENDING_MULTIPLY",[od]:"ENVMAP_BLENDING_MIX",[ld]:"ENVMAP_BLENDING_ADD"};function av(n){return n.envMap===!1?"ENVMAP_BLENDING_NONE":rv[n.combine]||"ENVMAP_BLENDING_NONE"}function ov(n,t,e,i){let s=n.getContext(),r=e.defines,a=e.vertexShader,o=e.fragmentShader,l=nv(e),c=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",u=sv(e),h=av(e),f=Yy(e),d=Zy(r),p=s.createProgram(),v,m,g=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(v=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d].filter(la).join(`
`),v.length>0&&(v+=`
`),m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d].filter(la).join(`
`),m.length>0&&(m+=`
`)):(v=[Hd(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+u:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(la).join(`
`),m=[Hd(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+u:"",e.envMap?"#define "+h:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==hi?"#define TONE_MAPPING":"",e.toneMapping!==hi?Kt.tonemapping_pars_fragment:"",e.toneMapping!==hi?qy("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Kt.colorspace_pars_fragment,Wy("linearToOutputTexel",e.outputColorSpace),jy(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(la).join(`
`)),a=Xu(a),a=Bd(a,e),a=Gd(a,e),o=Xu(o),o=Bd(o,e),o=Gd(o,e),a=Vd(a),o=Vd(o),e.isRawShaderMaterial!==!0&&(g=`#version 300 es
`,v=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+v,m=["#define varying in",e.glslVersion===Eu?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Eu?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let _=g+v+a,E=g+m+o,b=Fd(s,s.VERTEX_SHADER,_),C=Fd(s,s.FRAGMENT_SHADER,E);s.attachShader(p,b),s.attachShader(p,C),e.index0AttributeName!==void 0?s.bindAttribLocation(p,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(p,0,"position"),s.linkProgram(p);function A(R){if(n.debug.checkShaderErrors){let F=s.getProgramInfoLog(p)||"",L=s.getShaderInfoLog(b)||"",k=s.getShaderInfoLog(C)||"",O=F.trim(),H=L.trim(),Z=k.trim(),z=!0,J=!0;if(s.getProgramParameter(p,s.LINK_STATUS)===!1)if(z=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,p,b,C);else{let X=zd(s,b,"vertex"),K=zd(s,C,"fragment");Bt("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(p,s.VALIDATE_STATUS)+`

Material Name: `+R.name+`
Material Type: `+R.type+`

Program Info Log: `+O+`
`+X+`
`+K)}else O!==""?Vt("WebGLProgram: Program Info Log:",O):(H===""||Z==="")&&(J=!1);J&&(R.diagnostics={runnable:z,programLog:O,vertexShader:{log:H,prefix:v},fragmentShader:{log:Z,prefix:m}})}s.deleteShader(b),s.deleteShader(C),x=new rr(s,p),T=Jy(s,p)}let x;this.getUniforms=function(){return x===void 0&&A(this),x};let T;this.getAttributes=function(){return T===void 0&&A(this),T};let N=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return N===!1&&(N=s.getProgramParameter(p,By)),N},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(p),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=Gy++,this.cacheKey=t,this.usedTimes=1,this.program=p,this.vertexShader=b,this.fragmentShader=C,this}var lv=0,qu=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,i){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(i)===!1&&(s.add(i),i.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){let e=this.shaderCache,i=e.get(t);return i===void 0&&(i=new ju(t),e.set(t,i)),i}},ju=class{constructor(t){this.id=lv++,this.code=t,this.usedTimes=0}};function cv(n){return n===Ki||n===sa||n===ra}function uv(n,t,e,i,s,r){let a=new Lr,o=new qu,l=new Set,c=[],u=new Map,h=i.logarithmicDepthBuffer,f={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function d(x){return l.add(x),x===0?"uv":`uv${x}`}function p(x,T,N,R,F,L){let k=R.fog,O=F.geometry,H=x.isMeshStandardMaterial||x.isMeshLambertMaterial||x.isMeshPhongMaterial?R.environment:null,Z=x.isMeshStandardMaterial||x.isMeshLambertMaterial&&!x.envMap||x.isMeshPhongMaterial&&!x.envMap,z=t.get(x.envMap||H,Z),J=f[x.type],X=i.precision;x.precision!==null&&(X=i.getMaxPrecision(x.precision),X!==x.precision&&Vt("WebGLProgram.getParameters:",x.precision,"not supported, using",X,"instead."));let K=O.morphAttributes.position||O.morphAttributes.normal||O.morphAttributes.color,dt=K!==void 0?K.length:0,ut=0;O.morphAttributes.position!==void 0&&(ut=1),O.morphAttributes.normal!==void 0&&(ut=2),O.morphAttributes.color!==void 0&&(ut=3);let qt,it,G,Q;if(J){let bt=pi[J];qt=bt.vertexShader,it=bt.fragmentShader}else{qt=x.vertexShader,it=x.fragmentShader;let bt=o.getVertexShaderStage(x),$t=o.getFragmentShaderStage(x);o.update(x,bt,$t),G=bt.id,Q=$t.id}let at=n.getRenderTarget(),rt=n.state.buffers.depth.getReversed(),At=F.isInstancedMesh===!0,Jt=F.isBatchedMesh===!0,It=!!x.map,re=!!x.matcap,fe=!!z,ee=fe&&z.isPMREMTexture===!0,He=!!x.aoMap,Ee=!!x.lightMap,yn=!!x.bumpMap&&x.wireframe===!1,Me=!!x.normalMap,kn=!!x.displacementMap,We=!!x.emissiveMap,fn=!!x.metalnessMap,vn=!!x.roughnessMap,Mn=x.anisotropy>0,V=x.clearcoat>0,bn=x.diffuseRoughness>0,be=x.dispersion>0,Se=x.retroreflectivity>0,gt=x.iridescence>0,De=x.sheen>0,Ot=x.transmission>0,Wt=Mn&&!!x.anisotropyMap,P=V&&!!x.clearcoatMap,S=V&&!!x.clearcoatNormalMap,q=V&&!!x.clearcoatRoughnessMap,ot=bn&&!!x.diffuseRoughnessMap,st=gt&&!!x.iridescenceMap,pt=gt&&!!x.iridescenceThicknessMap,xt=De&&!!x.sheenColorMap,et=De&&!!x.sheenRoughnessMap,nt=!!x.specularMap,mt=!!x.specularColorMap,Tt=!!x.specularIntensityMap,U=Ot&&!!x.transmissionMap,tt=Ot&&!!x.thicknessMap,lt=!!x.gradientMap,ft=!!x.alphaMap,vt=x.alphaTest>0,Mt=!!x.alphaHash,zt=!!x.extensions,ct=hi;x.toneMapped&&(at===null||at.isXRRenderTarget===!0)&&(ct=n.toneMapping);let Yt=ee?z.isCompressedCubeTexture?z.image[0].mipmaps:z.mipmaps:null,kt={shaderID:J,shaderType:x.type,shaderName:x.name,vertexShader:qt,fragmentShader:it,defines:x.defines,customVertexShaderID:G,customFragmentShaderID:Q,isRawShaderMaterial:x.isRawShaderMaterial===!0,glslVersion:x.glslVersion,precision:X,batching:Jt,batchingColor:Jt&&F._colorsTexture!==null,instancing:At,instancingColor:At&&F.instanceColor!==null,instancingMorph:At&&F.morphTexture!==null,outputColorSpace:at===null?n.outputColorSpace:at.isXRRenderTarget===!0?at.texture.colorSpace:ie.workingColorSpace,alphaToCoverage:!!x.alphaToCoverage,map:It,matcap:re,envMap:fe,envMapMode:fe&&z.mapping,envMapPMREM:ee,envMapMaxLod:ee?Yt.length-1:null,envMapSize:ee?Yt[0].width:null,aoMap:He,lightMap:Ee,bumpMap:yn,normalMap:Me,displacementMap:kn,emissiveMap:We,normalMapObjectSpace:Me&&x.normalMapType===hd,normalMapTangentSpace:Me&&x.normalMapType===Pl,packedNormalMap:Me&&x.normalMapType===Pl&&cv(x.normalMap.format),metalnessMap:fn,roughnessMap:vn,anisotropy:Mn,anisotropyMap:Wt,clearcoat:V,clearcoatMap:P,clearcoatNormalMap:S,clearcoatRoughnessMap:q,diffuseRoughness:bn,diffuseRoughnessMap:ot,dispersion:be,retroreflection:Se,iridescence:gt,iridescenceMap:st,iridescenceThicknessMap:pt,sheen:De,sheenColorMap:xt,sheenRoughnessMap:et,specularMap:nt,specularColorMap:mt,specularIntensityMap:Tt,transmission:Ot,transmissionMap:U,thicknessMap:tt,gradientMap:lt,opaque:x.transparent===!1&&x.blending===ir&&x.alphaToCoverage===!1,alphaMap:ft,alphaTest:vt,alphaHash:Mt,combine:x.combine,mapUv:It&&d(x.map.channel),aoMapUv:He&&d(x.aoMap.channel),lightMapUv:Ee&&d(x.lightMap.channel),bumpMapUv:yn&&d(x.bumpMap.channel),normalMapUv:Me&&d(x.normalMap.channel),displacementMapUv:kn&&d(x.displacementMap.channel),emissiveMapUv:We&&d(x.emissiveMap.channel),metalnessMapUv:fn&&d(x.metalnessMap.channel),roughnessMapUv:vn&&d(x.roughnessMap.channel),anisotropyMapUv:Wt&&d(x.anisotropyMap.channel),clearcoatMapUv:P&&d(x.clearcoatMap.channel),clearcoatNormalMapUv:S&&d(x.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:q&&d(x.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:ot&&d(x.diffuseRoughnessMap.channel),iridescenceMapUv:st&&d(x.iridescenceMap.channel),iridescenceThicknessMapUv:pt&&d(x.iridescenceThicknessMap.channel),sheenColorMapUv:xt&&d(x.sheenColorMap.channel),sheenRoughnessMapUv:et&&d(x.sheenRoughnessMap.channel),specularMapUv:nt&&d(x.specularMap.channel),specularColorMapUv:mt&&d(x.specularColorMap.channel),specularIntensityMapUv:Tt&&d(x.specularIntensityMap.channel),transmissionMapUv:U&&d(x.transmissionMap.channel),thicknessMapUv:tt&&d(x.thicknessMap.channel),alphaMapUv:ft&&d(x.alphaMap.channel),vertexTangents:!!O.attributes.tangent&&(Me||Mn),vertexNormals:!!O.attributes.normal,vertexColors:x.vertexColors,vertexAlphas:x.vertexColors===!0&&!!O.attributes.color&&O.attributes.color.itemSize===4,pointsUvs:F.isPoints===!0&&!!O.attributes.uv&&(It||ft),fog:!!k,useFog:x.fog===!0,fogExp2:!!k&&k.isFogExp2,flatShading:x.wireframe===!1&&(x.flatShading===!0||O.attributes.normal===void 0&&Me===!1&&(x.isMeshLambertMaterial||x.isMeshPhongMaterial||x.isMeshStandardMaterial||x.isMeshPhysicalMaterial)),sizeAttenuation:x.sizeAttenuation===!0,logarithmicDepthBuffer:h,reversedDepthBuffer:rt,skinning:F.isSkinnedMesh===!0,hasPositionAttribute:O.attributes.position!==void 0,morphTargets:O.morphAttributes.position!==void 0,morphNormals:O.morphAttributes.normal!==void 0,morphColors:O.morphAttributes.color!==void 0,morphTargetsCount:dt,morphTextureStride:ut,numSunLights:T.sun.length,numDirLights:T.directional.length,numPointLights:T.point.length,numSpotLights:T.spot.length,numSpotLightMaps:T.spotLightMap.length,numRectAreaLights:T.rectArea.length,numHemiLights:T.hemi.length,numSunLightShadows:T.sunShadowMap.length,numDirLightShadows:T.directionalShadowMap.length,numPointLightShadows:T.pointShadowMap.length,numSpotLightShadows:T.spotShadowMap.length,numSpotLightShadowsWithMaps:T.numSpotLightShadowsWithMaps,numLightProbeGrids:L.filter(bt=>bt.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:x.dithering,shadowMapEnabled:n.shadowMap.enabled&&N.length>0,shadowMapType:n.shadowMap.type,toneMapping:ct,decodeVideoTexture:It&&x.map.isVideoTexture===!0&&ie.getTransfer(x.map.colorSpace)===ce,decodeVideoTextureEmissive:We&&x.emissiveMap.isVideoTexture===!0&&ie.getTransfer(x.emissiveMap.colorSpace)===ce,premultipliedAlpha:x.premultipliedAlpha,doubleSided:x.side===un,flipSided:x.side===Ue,useDepthPacking:x.depthPacking>=0,depthPacking:x.depthPacking||0,index0AttributeName:x.index0AttributeName,extensionClipCullDistance:zt&&x.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(zt&&x.extensions.multiDraw===!0||Jt)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:x.customProgramCacheKey()};return kt.vertexUv1s=l.has(1),kt.vertexUv2s=l.has(2),kt.vertexUv3s=l.has(3),l.clear(),kt}function v(x){let T=[];if(x.shaderID?T.push(x.shaderID):(T.push(x.customVertexShaderID),T.push(x.customFragmentShaderID)),x.defines!==void 0)for(let N in x.defines)T.push(N),T.push(x.defines[N]);return x.isRawShaderMaterial===!1&&(m(T,x),g(T,x)),T.push(x.customProgramCacheKey),T.join()}function m(x,T){x.push(T.precision),x.push(T.outputColorSpace),x.push(T.envMapMode),x.push(T.envMapPMREM),x.push(T.envMapMaxLod),x.push(T.envMapSize),x.push(T.mapUv),x.push(T.alphaMapUv),x.push(T.lightMapUv),x.push(T.aoMapUv),x.push(T.bumpMapUv),x.push(T.normalMapUv),x.push(T.displacementMapUv),x.push(T.emissiveMapUv),x.push(T.metalnessMapUv),x.push(T.roughnessMapUv),x.push(T.anisotropyMapUv),x.push(T.clearcoatMapUv),x.push(T.clearcoatNormalMapUv),x.push(T.clearcoatRoughnessMapUv),x.push(T.diffuseRoughnessMapUv),x.push(T.iridescenceMapUv),x.push(T.iridescenceThicknessMapUv),x.push(T.sheenColorMapUv),x.push(T.sheenRoughnessMapUv),x.push(T.specularMapUv),x.push(T.specularColorMapUv),x.push(T.specularIntensityMapUv),x.push(T.transmissionMapUv),x.push(T.thicknessMapUv),x.push(T.combine),x.push(T.fogExp2),x.push(T.sizeAttenuation),x.push(T.morphTargetsCount),x.push(T.numSunLights),x.push(T.numDirLights),x.push(T.numPointLights),x.push(T.numSpotLights),x.push(T.numSpotLightMaps),x.push(T.numHemiLights),x.push(T.numRectAreaLights),x.push(T.numSunLightShadows),x.push(T.numDirLightShadows),x.push(T.numPointLightShadows),x.push(T.numSpotLightShadows),x.push(T.numSpotLightShadowsWithMaps),x.push(T.numLightProbeGrids),x.push(T.shadowMapType),x.push(T.toneMapping),x.push(T.numClippingPlanes),x.push(T.numClipIntersection),x.push(T.depthPacking)}function g(x,T){a.disableAll(),T.instancing&&a.enable(0),T.instancingColor&&a.enable(1),T.instancingMorph&&a.enable(2),T.matcap&&a.enable(3),T.envMap&&a.enable(4),T.normalMapObjectSpace&&a.enable(5),T.normalMapTangentSpace&&a.enable(6),T.clearcoat&&a.enable(7),T.iridescence&&a.enable(8),T.alphaTest&&a.enable(9),T.vertexColors&&a.enable(10),T.vertexAlphas&&a.enable(11),T.vertexUv1s&&a.enable(12),T.vertexUv2s&&a.enable(13),T.vertexUv3s&&a.enable(14),T.vertexTangents&&a.enable(15),T.anisotropy&&a.enable(16),T.alphaHash&&a.enable(17),T.batching&&a.enable(18),T.dispersion&&a.enable(19),T.retroreflection&&a.enable(24),T.diffuseRoughness&&a.enable(25),T.batchingColor&&a.enable(20),T.gradientMap&&a.enable(21),T.packedNormalMap&&a.enable(22),T.vertexNormals&&a.enable(23),x.push(a.mask),a.disableAll(),T.fog&&a.enable(0),T.useFog&&a.enable(1),T.flatShading&&a.enable(2),T.logarithmicDepthBuffer&&a.enable(3),T.reversedDepthBuffer&&a.enable(4),T.skinning&&a.enable(5),T.morphTargets&&a.enable(6),T.morphNormals&&a.enable(7),T.morphColors&&a.enable(8),T.premultipliedAlpha&&a.enable(9),T.shadowMapEnabled&&a.enable(10),T.doubleSided&&a.enable(11),T.flipSided&&a.enable(12),T.useDepthPacking&&a.enable(13),T.dithering&&a.enable(14),T.transmission&&a.enable(15),T.sheen&&a.enable(16),T.opaque&&a.enable(17),T.pointsUvs&&a.enable(18),T.decodeVideoTexture&&a.enable(19),T.decodeVideoTextureEmissive&&a.enable(20),T.alphaToCoverage&&a.enable(21),T.numLightProbeGrids>0&&a.enable(22),T.hasPositionAttribute&&a.enable(23),x.push(a.mask)}function _(x){let T=f[x.type],N;if(T){let R=pi[T];N=wd.clone(R.uniforms)}else N=x.uniforms;return N}function E(x,T){let N=u.get(T);return N!==void 0?++N.usedTimes:(N=new ov(n,T,x,s),c.push(N),u.set(T,N)),N}function b(x){if(--x.usedTimes===0){let T=c.indexOf(x);c[T]=c[c.length-1],c.pop(),u.delete(x.cacheKey),x.destroy()}}function C(x){o.remove(x)}function A(){o.dispose()}return{getParameters:p,getProgramCacheKey:v,getUniforms:_,acquireProgram:E,releaseProgram:b,releaseShaderCache:C,programs:c,dispose:A}}function hv(){let n=new WeakMap;function t(a){return n.has(a)}function e(a){let o=n.get(a);return o===void 0&&(o={},n.set(a,o)),o}function i(a){n.delete(a)}function s(a,o,l){n.get(a)[o]=l}function r(){n=new WeakMap}return{has:t,get:e,remove:i,update:s,dispose:r}}function fv(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.material.id!==t.material.id?n.material.id-t.material.id:n.materialVariant!==t.materialVariant?n.materialVariant-t.materialVariant:n.z!==t.z?n.z-t.z:n.id-t.id}function Wd(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.z!==t.z?t.z-n.z:n.id-t.id}function Xd(){let n=[],t=0,e=[],i=[],s=[];function r(){t=0,e.length=0,i.length=0,s.length=0}function a(f){let d=0;return f.isInstancedMesh&&(d+=2),f.isSkinnedMesh&&(d+=1),d}function o(f,d,p,v,m,g){let _=n[t];return _===void 0?(_={id:f.id,object:f,geometry:d,material:p,materialVariant:a(f),groupOrder:v,renderOrder:f.renderOrder,z:m,group:g},n[t]=_):(_.id=f.id,_.object=f,_.geometry=d,_.material=p,_.materialVariant=a(f),_.groupOrder=v,_.renderOrder=f.renderOrder,_.z=m,_.group=g),t++,_}function l(f,d,p,v,m,g,_){_.reversedDepth===!0&&(m=-m);let E=o(f,d,p,v,m,g);p.transmission>0?i.push(E):p.transparent===!0?s.push(E):e.push(E)}function c(f,d,p,v,m,g){let _=o(f,d,p,v,m,g);p.transmission>0?i.unshift(_):p.transparent===!0?s.unshift(_):e.unshift(_)}function u(f,d){e.length>1&&e.sort(f||fv),i.length>1&&i.sort(d||Wd),s.length>1&&s.sort(d||Wd)}function h(){for(let f=t,d=n.length;f<d;f++){let p=n[f];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:e,transmissive:i,transparent:s,init:r,push:l,unshift:c,finish:h,sort:u}}function dv(){let n=new WeakMap;function t(i,s){let r=n.get(i),a;return r===void 0?(a=new Xd,n.set(i,[a])):s>=r.length?(a=new Xd,r.push(a)):a=r[s],a}function e(){n=new WeakMap}return{get:t,dispose:e}}function pv(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new W,color:new Pt};break;case"SpotLight":e={position:new W,direction:new W,color:new Pt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new W,color:new Pt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new W,skyColor:new Pt,groundColor:new Pt};break;case"RectAreaLight":e={color:new Pt,position:new W,halfWidth:new W,halfHeight:new W};break}return n[t.id]=e,e}}}function mv(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new jt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new jt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new jt,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[t.id]=e,e}}}var gv=0;function xv(n,t){return(t.castShadow?2:0)-(n.castShadow?2:0)+(t.map?1:0)-(n.map?1:0)}function _v(n){let t=new pv,e=mv(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new W,r=new ue,a=new ue;function o(c){let u=0,h=0,f=0,d=0,p=0,v=0,m=0,g=0,_=0,E=0,b=0,C=0,A=0,x=0,T=0,N=0;c.sort(xv);for(let F=0,L=c.length;F<L;F++){let k=c[F],O=k.color,H=k.intensity,Z=k.distance,z=null;if(k.shadow&&k.shadow.map&&(k.shadow.map.texture.format===Ki?z=k.shadow.map.texture:z=k.shadow.map.depthTexture||k.shadow.map.texture),k.isAmbientLight)u+=O.r*H,h+=O.g*H,f+=O.b*H;else if(k.isSunLight){let J=t.get(k);if(J.color.copy(k.color).multiplyScalar(k.intensity),k.castShadow){let X=k.shadow,K=e.get(k);K.shadowIntensity=X.intensity,K.shadowBias=X.bias,K.shadowNormalBias=X.normalBias,K.shadowRadius=X.radius,K.shadowMapSize.copy(X.mapSize).multiply(X.getFrameExtents()),i.sunShadow[p]=K,i.sunShadowMap[p]=z;let dt=X.getViewportCount();for(let ut=0;ut<dt;ut++)i.sunShadowMatrix[v+ut]=X.getMatrix(ut),i.sunShadowCascade[v+ut]=X._cascadeData[ut];v+=dt,p++}i.sun[d]=J,d++}else if(k.isDirectionalLight){let J=t.get(k);if(J.color.copy(k.color).multiplyScalar(k.intensity),k.castShadow){let X=k.shadow,K=e.get(k);K.shadowIntensity=X.intensity,K.shadowBias=X.bias,K.shadowNormalBias=X.normalBias,K.shadowRadius=X.radius,K.shadowMapSize=X.mapSize,i.directionalShadow[m]=K,i.directionalShadowMap[m]=z,i.directionalShadowMatrix[m]=k.shadow.matrix,C++}i.directional[m]=J,m++}else if(k.isSpotLight){let J=t.get(k);J.position.setFromMatrixPosition(k.matrixWorld),J.color.copy(O).multiplyScalar(H),J.distance=Z,J.coneCos=Math.cos(k.angle),J.penumbraCos=Math.cos(k.angle*(1-k.penumbra)),J.decay=k.decay,i.spot[_]=J;let X=k.shadow;if(k.map&&(i.spotLightMap[T]=k.map,T++,X.updateMatrices(k),k.castShadow&&N++),i.spotLightMatrix[_]=X.matrix,k.castShadow){let K=e.get(k);K.shadowIntensity=X.intensity,K.shadowBias=X.bias,K.shadowNormalBias=X.normalBias,K.shadowRadius=X.radius,K.shadowMapSize=X.mapSize,i.spotShadow[_]=K,i.spotShadowMap[_]=z,x++}_++}else if(k.isRectAreaLight){let J=t.get(k);J.color.copy(O).multiplyScalar(H),J.halfWidth.set(k.width*.5,0,0),J.halfHeight.set(0,k.height*.5,0),i.rectArea[E]=J,E++}else if(k.isPointLight){let J=t.get(k);if(J.color.copy(k.color).multiplyScalar(k.intensity),J.distance=k.distance,J.decay=k.decay,k.castShadow){let X=k.shadow,K=e.get(k);K.shadowIntensity=X.intensity,K.shadowBias=X.bias,K.shadowNormalBias=X.normalBias,K.shadowRadius=X.radius,K.shadowMapSize=X.mapSize,K.shadowCameraNear=X.camera.near,K.shadowCameraFar=X.camera.far,i.pointShadow[g]=K,i.pointShadowMap[g]=z,i.pointShadowMatrix[g]=k.shadow.matrix,A++}i.point[g]=J,g++}else if(k.isHemisphereLight){let J=t.get(k);J.skyColor.copy(k.color).multiplyScalar(H),J.groundColor.copy(k.groundColor).multiplyScalar(H),i.hemi[b]=J,b++}}E>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=St.LTC_FLOAT_1,i.rectAreaLTC2=St.LTC_FLOAT_2):(i.rectAreaLTC1=St.LTC_HALF_1,i.rectAreaLTC2=St.LTC_HALF_2)),i.ambient[0]=u,i.ambient[1]=h,i.ambient[2]=f;let R=i.hash;(R.sunLength!==d||R.directionalLength!==m||R.pointLength!==g||R.spotLength!==_||R.rectAreaLength!==E||R.hemiLength!==b||R.numSunShadows!==p||R.numDirectionalShadows!==C||R.numPointShadows!==A||R.numSpotShadows!==x||R.numSpotMaps!==T)&&(i.sun.length=d,i.directional.length=m,i.spot.length=_,i.rectArea.length=E,i.point.length=g,i.hemi.length=b,i.sunShadow.length=p,i.sunShadowMap.length=p,i.sunShadowMatrix.length=v,i.sunShadowCascade.length=v,i.directionalShadow.length=C,i.directionalShadowMap.length=C,i.directionalShadowMatrix.length=C,i.pointShadow.length=A,i.pointShadowMap.length=A,i.pointShadowMatrix.length=A,i.spotShadow.length=x,i.spotShadowMap.length=x,i.spotLightMatrix.length=x+T-N,i.spotLightMap.length=T,i.numSpotLightShadowsWithMaps=N,R.sunLength=d,R.directionalLength=m,R.pointLength=g,R.spotLength=_,R.rectAreaLength=E,R.hemiLength=b,R.numSunShadows=p,R.numDirectionalShadows=C,R.numPointShadows=A,R.numSpotShadows=x,R.numSpotMaps=T,i.version=gv++)}function l(c,u){let h=0,f=0,d=0,p=0,v=0,m=0,g=u.matrixWorldInverse;for(let _=0,E=c.length;_<E;_++){let b=c[_];if(b.isSunLight){let C=i.sun[h];C.direction.setFromMatrixPosition(b.matrixWorld),C.direction.transformDirection(g),h++}else if(b.isDirectionalLight){let C=i.directional[f];C.direction.setFromMatrixPosition(b.matrixWorld),s.setFromMatrixPosition(b.target.matrixWorld),C.direction.sub(s),C.direction.transformDirection(g),f++}else if(b.isSpotLight){let C=i.spot[p];C.position.setFromMatrixPosition(b.matrixWorld),C.position.applyMatrix4(g),C.direction.setFromMatrixPosition(b.matrixWorld),s.setFromMatrixPosition(b.target.matrixWorld),C.direction.sub(s),C.direction.transformDirection(g),p++}else if(b.isRectAreaLight){let C=i.rectArea[v];C.position.setFromMatrixPosition(b.matrixWorld),C.position.applyMatrix4(g),a.identity(),r.copy(b.matrixWorld),r.premultiply(g),a.extractRotation(r),C.halfWidth.set(b.width*.5,0,0),C.halfHeight.set(0,b.height*.5,0),C.halfWidth.applyMatrix4(a),C.halfHeight.applyMatrix4(a),v++}else if(b.isPointLight){let C=i.point[d];C.position.setFromMatrixPosition(b.matrixWorld),C.position.applyMatrix4(g),d++}else if(b.isHemisphereLight){let C=i.hemi[m];C.direction.setFromMatrixPosition(b.matrixWorld),C.direction.transformDirection(g),m++}}}return{setup:o,setupView:l,state:i}}function qd(n){let t=new _v(n),e=[],i=[],s=[];function r(h){u.camera=h,e.length=0,i.length=0,s.length=0}function a(h){h.isLightProbeGrid?s.push(h):e.push(h)}function o(h){i.push(h)}function l(){t.setup(e),s.sort((h,f)=>h.priority-f.priority||h.id-f.id)}function c(h){t.setupView(e,h)}let u={lightsArray:e,shadowsArray:i,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:u,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function yv(n){let t=new WeakMap;function e(s,r=0){let a=t.get(s),o;return a===void 0?(o=new qd(n),t.set(s,[o])):r>=a.length?(o=new qd(n),a.push(o)):o=a[r],o}function i(){t=new WeakMap}return{get:e,dispose:i}}var vv=`void main() {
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
}`,bv=[new W(1,0,0),new W(-1,0,0),new W(0,1,0),new W(0,-1,0),new W(0,0,1),new W(0,0,-1)],Sv=[new W(0,-1,0),new W(0,-1,0),new W(0,0,1),new W(0,0,-1),new W(0,-1,0),new W(0,-1,0)],jd=new ue,oa=new W,Bu=new W;function wv(n,t,e){let i=new Wi,s=new jt,r=new jt,a=new ge,o=new Po,l=new Lo,c={},u=e.maxTextureSize,h={[Ji]:Ue,[Ue]:Ji,[un]:un},f=new ui({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new jt},radius:{value:4}},vertexShader:vv,fragmentShader:Mv}),d=f.clone();d.defines.HORIZONTAL_PASS=1;let p=new ve;p.setAttribute("position",new cn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let v=new Nt(p,f),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=$r;let g=this.type;this.render=function(A,x,T){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||A.length===0)return;this.type===Vf&&(Vt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=$r);let N=n.getRenderTarget(),R=n.getActiveCubeFace(),F=n.getActiveMipmapLevel(),L=n.state;L.setBlending(gs),L.buffers.depth.getReversed()===!0?L.buffers.color.setClear(0,0,0,0):L.buffers.color.setClear(1,1,1,1),L.buffers.depth.setTest(!0),L.setScissorTest(!1);let k=g!==this.type;k&&x.traverse(function(O){O.material&&(Array.isArray(O.material)?O.material.forEach(H=>H.needsUpdate=!0):O.material.needsUpdate=!0)});for(let O=0,H=A.length;O<H;O++){let Z=A[O],z=Z.shadow;if(z===void 0){Vt("WebGLShadowMap:",Z,"has no shadow.");continue}if(z.autoUpdate===!1&&z.needsUpdate===!1)continue;s.copy(z.mapSize);let J=z.getFrameExtents();s.multiply(J),r.copy(z.mapSize),(s.x>u||s.y>u)&&(s.x>u&&(r.x=Math.floor(u/J.x),s.x=r.x*J.x,z.mapSize.x=r.x),s.y>u&&(r.y=Math.floor(u/J.y),s.y=r.y*J.y,z.mapSize.y=r.y));let X=n.state.buffers.depth.getReversed();if(z.camera._reversedDepth=X,z.map===null||k===!0){if(z.map!==null&&(z.map.depthTexture!==null&&(z.map.depthTexture.dispose(),z.map.depthTexture=null),z.map.dispose()),this.type===nr){if(Z.isPointLight){Vt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}z.map=new mn(s.x,s.y,{format:Ki,type:Yn,minFilter:sn,magFilter:sn,generateMipmaps:!1}),z.map.texture.name=Z.name+".shadowMap",z.map.depthTexture=new Pi(s.x,s.y,xn),z.map.depthTexture.name=Z.name+".shadowMapDepth",z.map.depthTexture.format=oi,z.map.depthTexture.compareFunction=null,z.map.depthTexture.minFilter=Te,z.map.depthTexture.magFilter=Te}else Z.isPointLight?(z.map=new ca(s.x),z.map.depthTexture=new Vr(s.x,jn)):(z.map=new mn(s.x,s.y),z.map.depthTexture=new Pi(s.x,s.y,jn)),z.map.depthTexture.name=Z.name+".shadowMap",z.map.depthTexture.format=oi,this.type===$r?(z.map.depthTexture.compareFunction=X?Au:wu,z.map.depthTexture.minFilter=sn,z.map.depthTexture.magFilter=sn):(z.map.depthTexture.compareFunction=null,z.map.depthTexture.minFilter=Te,z.map.depthTexture.magFilter=Te);z.camera.updateProjectionMatrix()}z.map.isWebGLCubeRenderTarget!==!0&&(z.map.width!==s.x||z.map.height!==s.y)&&z.map.setSize(s.x,s.y);let K=z.map.isWebGLCubeRenderTarget?6:z.getViewportCount();Z.isPointLight!==!0&&z.updateMatrices(Z,T);let dt=(z.camera.layers.mask&4294967294)!==0?z.camera.layers:T.layers;for(let ut=0;ut<K;ut++){let qt=z.getCamera(ut);if(Z.isPointLight){let it=z.camera,G=z.matrix,Q=Z.distance||it.far;Q!==it.far&&(it.far=Q,it.updateProjectionMatrix()),oa.setFromMatrixPosition(Z.matrixWorld),it.position.copy(oa),Bu.copy(it.position),Bu.add(bv[ut]),it.up.copy(Sv[ut]),it.lookAt(Bu),it.updateMatrixWorld(),G.makeTranslation(-oa.x,-oa.y,-oa.z),jd.multiplyMatrices(it.projectionMatrix,it.matrixWorldInverse),z._frustum.setFromProjectionMatrix(jd,it.coordinateSystem,it.reversedDepth)}if(z.map.isWebGLCubeRenderTarget)n.setRenderTarget(z.map,ut),n.clear();else{ut===0&&(n.setRenderTarget(z.map),n.clear());let it=z.getViewport(ut);a.set(r.x*it.x,r.y*it.y,r.x*it.z,r.y*it.w),L.viewport(a)}i=z.getFrustum(ut),b(x,T,qt,Z,dt,this.type)}z.isPointLightShadow!==!0&&this.type===nr&&_(z,T),z.needsUpdate=!1}g=this.type,m.needsUpdate=!1,n.setRenderTarget(N,R,F)};function _(A,x){let T=t.update(v);f.defines.VSM_SAMPLES!==A.blurSamples&&(f.defines.VSM_SAMPLES=A.blurSamples,d.defines.VSM_SAMPLES=A.blurSamples,f.needsUpdate=!0,d.needsUpdate=!0),A.mapPass===null?A.mapPass=new mn(s.x,s.y,{format:Ki,type:Yn}):(A.mapPass.width!==A.map.width||A.mapPass.height!==A.map.height)&&A.mapPass.setSize(A.map.width,A.map.height),f.uniforms.shadow_pass.value=A.map.depthTexture,f.uniforms.resolution.value.set(A.map.width,A.map.height),f.uniforms.radius.value=A.radius,n.setRenderTarget(A.mapPass),n.clear(),n.renderBufferDirect(x,null,T,f,v,null),d.uniforms.shadow_pass.value=A.mapPass.texture,d.uniforms.resolution.value.set(A.map.width,A.map.height),d.uniforms.radius.value=A.radius,n.setRenderTarget(A.map),n.clear(),n.renderBufferDirect(x,null,T,d,v,null)}function E(A,x,T,N){let R=null,F=T.isPointLight===!0?A.customDistanceMaterial:A.customDepthMaterial;if(F!==void 0)R=F;else if(R=T.isPointLight===!0?l:o,n.localClippingEnabled&&x.clipShadows===!0&&Array.isArray(x.clippingPlanes)&&x.clippingPlanes.length!==0||x.displacementMap&&x.displacementScale!==0||x.alphaMap&&x.alphaTest>0||x.map&&x.alphaTest>0||x.alphaToCoverage===!0){let L=R.uuid,k=x.uuid,O=c[L];O===void 0&&(O={},c[L]=O);let H=O[k];H===void 0&&(H=R.clone(),O[k]=H,x.addEventListener("dispose",C)),R=H}if(R.visible=x.visible,R.wireframe=x.wireframe,N===nr?R.side=x.shadowSide!==null?x.shadowSide:x.side:R.side=x.shadowSide!==null?x.shadowSide:h[x.side],R.alphaMap=x.alphaMap,R.alphaTest=x.alphaToCoverage===!0?.5:x.alphaTest,R.map=x.map,R.clipShadows=x.clipShadows,R.clippingPlanes=x.clippingPlanes,R.clipIntersection=x.clipIntersection,R.displacementMap=x.displacementMap,R.displacementScale=x.displacementScale,R.displacementBias=x.displacementBias,R.wireframeLinewidth=x.wireframeLinewidth,R.linewidth=x.linewidth,T.isPointLight===!0&&R.isMeshDistanceMaterial===!0){let L=n.properties.get(R);L.light=T}return R}function b(A,x,T,N,R,F){if(A.visible===!1)return;if(A.layers.test(R)&&(A.isMesh||A.isLine||A.isPoints)&&(A.castShadow||A.receiveShadow&&F===nr)&&(!A.frustumCulled||A.intersectsFrustum(i))){A.modelViewMatrix.multiplyMatrices(T.matrixWorldInverse,A.matrixWorld);let O=t.update(A),H=A.material;if(Array.isArray(H)){let Z=O.groups;for(let z=0,J=Z.length;z<J;z++){let X=Z[z],K=H[X.materialIndex];if(K&&K.visible){let dt=E(A,K,N,F);A.onBeforeShadow(n,A,x,T,O,dt,X),n.renderBufferDirect(T,null,O,dt,A,X),A.onAfterShadow(n,A,x,T,O,dt,X)}}}else if(H.visible){let Z=E(A,H,N,F);A.onBeforeShadow(n,A,x,T,O,Z,null),n.renderBufferDirect(T,null,O,Z,A,null),A.onAfterShadow(n,A,x,T,O,Z,null)}}let k=A.children;for(let O=0,H=k.length;O<H;O++)b(k[O],x,T,N,R,F)}function C(A){A.target.removeEventListener("dispose",C);for(let T in c){let N=c[T],R=A.target.uuid;R in N&&(N[R].dispose(),delete N[R])}}}function Av(n,t){function e(){let U=!1,tt=new ge,lt=null,ft=new ge(0,0,0,0);return{setMask:function(vt){lt!==vt&&!U&&(n.colorMask(vt,vt,vt,vt),lt=vt)},setLocked:function(vt){U=vt},setClear:function(vt,Mt,zt,ct,Yt){Yt===!0&&(vt*=ct,Mt*=ct,zt*=ct),tt.set(vt,Mt,zt,ct),ft.equals(tt)===!1&&(n.clearColor(vt,Mt,zt,ct),ft.copy(tt))},reset:function(){U=!1,lt=null,ft.set(-1,0,0,0)}}}function i(){let U=!1,tt=!1,lt=null,ft=null,vt=null;return{setReversed:function(Mt){if(tt!==Mt){let zt=t.get("EXT_clip_control");Mt?zt.clipControlEXT(zt.LOWER_LEFT_EXT,zt.ZERO_TO_ONE_EXT):zt.clipControlEXT(zt.LOWER_LEFT_EXT,zt.NEGATIVE_ONE_TO_ONE_EXT),tt=Mt;let ct=vt;vt=null,this.setClear(ct)}},getReversed:function(){return tt},setTest:function(Mt){Mt?rt(n.DEPTH_TEST):At(n.DEPTH_TEST)},setMask:function(Mt){lt!==Mt&&!U&&(n.depthMask(Mt),lt=Mt)},setFunc:function(Mt){if(tt&&(Mt=bd[Mt]),ft!==Mt){switch(Mt){case po:n.depthFunc(n.NEVER);break;case mo:n.depthFunc(n.ALWAYS);break;case go:n.depthFunc(n.LESS);break;case Js:n.depthFunc(n.LEQUAL);break;case xo:n.depthFunc(n.EQUAL);break;case _o:n.depthFunc(n.GEQUAL);break;case yo:n.depthFunc(n.GREATER);break;case vo:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}ft=Mt}},setLocked:function(Mt){U=Mt},setClear:function(Mt){vt!==Mt&&(vt=Mt,tt&&(Mt=1-Mt),n.clearDepth(Mt))},reset:function(){U=!1,lt=null,ft=null,vt=null,tt=!1}}}function s(){let U=!1,tt=null,lt=null,ft=null,vt=null,Mt=null,zt=null,ct=null,Yt=null;return{setTest:function(kt){U||(kt?rt(n.STENCIL_TEST):At(n.STENCIL_TEST))},setMask:function(kt){tt!==kt&&!U&&(n.stencilMask(kt),tt=kt)},setFunc:function(kt,bt,$t){(lt!==kt||ft!==bt||vt!==$t)&&(n.stencilFunc(kt,bt,$t),lt=kt,ft=bt,vt=$t)},setOp:function(kt,bt,$t){(Mt!==kt||zt!==bt||ct!==$t)&&(n.stencilOp(kt,bt,$t),Mt=kt,zt=bt,ct=$t)},setLocked:function(kt){U=kt},setClear:function(kt){Yt!==kt&&(n.clearStencil(kt),Yt=kt)},reset:function(){U=!1,tt=null,lt=null,ft=null,vt=null,Mt=null,zt=null,ct=null,Yt=null}}}let r=new e,a=new i,o=new s,l={},c=new WeakMap,u={},h={},f={},d=new WeakMap,p=[],v=null,m=!1,g=null,_=null,E=null,b=null,C=null,A=null,x=null,T=new Pt(0,0,0),N=0,R=!1,F=null,L=null,k=null,O=null,H=null,Z=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),z=!1,J=0,X=n.getParameter(n.VERSION);X.indexOf("WebGL")!==-1?(J=parseFloat(/^WebGL (\d)/.exec(X)[1]),z=J>=1):X.indexOf("OpenGL ES")!==-1&&(J=parseFloat(/^OpenGL ES (\d)/.exec(X)[1]),z=J>=2);let K=null,dt={},ut=n.getParameter(n.SCISSOR_BOX),qt=n.getParameter(n.VIEWPORT),it=new ge().fromArray(ut),G=new ge().fromArray(qt);function Q(U,tt,lt,ft){let vt=new Uint8Array(4),Mt=n.createTexture();n.bindTexture(U,Mt),n.texParameteri(U,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(U,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let zt=0;zt<lt;zt++)U===n.TEXTURE_3D||U===n.TEXTURE_2D_ARRAY?n.texImage3D(tt,0,n.RGBA,1,1,ft,0,n.RGBA,n.UNSIGNED_BYTE,vt):n.texImage2D(tt+zt,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,vt);return Mt}let at={};at[n.TEXTURE_2D]=Q(n.TEXTURE_2D,n.TEXTURE_2D,1),at[n.TEXTURE_CUBE_MAP]=Q(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),at[n.TEXTURE_2D_ARRAY]=Q(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),at[n.TEXTURE_3D]=Q(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),rt(n.DEPTH_TEST),a.setFunc(Js),Me(!1),kn(iu),rt(n.CULL_FACE),Ee(gs);function rt(U){u[U]!==!0&&(n.enable(U),u[U]=!0)}function At(U){u[U]!==!1&&(n.disable(U),u[U]=!1)}function Jt(U,tt){return U===n.FRAMEBUFFER?f[n.DRAW_FRAMEBUFFER]===tt&&f[n.READ_FRAMEBUFFER]===tt?!1:(n.bindFramebuffer(n.FRAMEBUFFER,tt),f[n.DRAW_FRAMEBUFFER]=tt,f[n.READ_FRAMEBUFFER]=tt,!0):f[U]===tt?!1:(n.bindFramebuffer(U,tt),f[U]=tt,!0)}function It(U){return U===n.FRAMEBUFFER&&(U=n.DRAW_FRAMEBUFFER),f[U]||null}function re(U,tt){let lt=p,ft=!1;if(U){lt=d.get(tt),lt===void 0&&(lt=[],d.set(tt,lt));let vt=U.textures;if(lt.length!==vt.length||lt[0]!==n.COLOR_ATTACHMENT0){for(let Mt=0,zt=vt.length;Mt<zt;Mt++)lt[Mt]=n.COLOR_ATTACHMENT0+Mt;lt.length=vt.length,ft=!0}}else lt[0]!==n.BACK&&(lt[0]=n.BACK,ft=!0);ft&&n.drawBuffers(lt)}function fe(U){return v!==U?(n.useProgram(U),v=U,!0):!1}let ee={[xs]:n.FUNC_ADD,[Wf]:n.FUNC_SUBTRACT,[Xf]:n.FUNC_REVERSE_SUBTRACT};ee[qf]=n.MIN,ee[jf]=n.MAX;let He={[Yf]:n.ZERO,[Zf]:n.ONE,[Jf]:n.SRC_COLOR,[ou]:n.SRC_ALPHA,[nd]:n.SRC_ALPHA_SATURATE,[td]:n.DST_COLOR,[Kf]:n.DST_ALPHA,[$f]:n.ONE_MINUS_SRC_COLOR,[lu]:n.ONE_MINUS_SRC_ALPHA,[ed]:n.ONE_MINUS_DST_COLOR,[Qf]:n.ONE_MINUS_DST_ALPHA,[id]:n.CONSTANT_COLOR,[sd]:n.ONE_MINUS_CONSTANT_COLOR,[rd]:n.CONSTANT_ALPHA,[ad]:n.ONE_MINUS_CONSTANT_ALPHA};function Ee(U,tt,lt,ft,vt,Mt,zt,ct,Yt,kt){if(U===gs){m===!0&&(At(n.BLEND),m=!1);return}if(m===!1&&(rt(n.BLEND),m=!0),U!==Hf){if(U!==g||kt!==R){if((_!==xs||C!==xs)&&(n.blendEquation(n.FUNC_ADD),_=xs,C=xs),kt)switch(U){case ir:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case su:n.blendFunc(n.ONE,n.ONE);break;case ru:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case au:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:Bt("WebGLState: Invalid blending: ",U);break}else switch(U){case ir:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case su:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case ru:Bt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case au:Bt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Bt("WebGLState: Invalid blending: ",U);break}E=null,b=null,A=null,x=null,T.set(0,0,0),N=0,g=U,R=kt}return}vt=vt||tt,Mt=Mt||lt,zt=zt||ft,(tt!==_||vt!==C)&&(n.blendEquationSeparate(ee[tt],ee[vt]),_=tt,C=vt),(lt!==E||ft!==b||Mt!==A||zt!==x)&&(n.blendFuncSeparate(He[lt],He[ft],He[Mt],He[zt]),E=lt,b=ft,A=Mt,x=zt),(ct.equals(T)===!1||Yt!==N)&&(n.blendColor(ct.r,ct.g,ct.b,Yt),T.copy(ct),N=Yt),g=U,R=!1}function yn(U,tt){U.side===un?At(n.CULL_FACE):rt(n.CULL_FACE);let lt=U.side===Ue;tt&&(lt=!lt),Me(lt),U.blending===ir&&U.transparent===!1?Ee(gs):Ee(U.blending,U.blendEquation,U.blendSrc,U.blendDst,U.blendEquationAlpha,U.blendSrcAlpha,U.blendDstAlpha,U.blendColor,U.blendAlpha,U.premultipliedAlpha),a.setFunc(U.depthFunc),a.setTest(U.depthTest),a.setMask(U.depthWrite),r.setMask(U.colorWrite);let ft=U.stencilWrite;o.setTest(ft),ft&&(o.setMask(U.stencilWriteMask),o.setFunc(U.stencilFunc,U.stencilRef,U.stencilFuncMask),o.setOp(U.stencilFail,U.stencilZFail,U.stencilZPass)),fn(U.polygonOffset,U.polygonOffsetFactor,U.polygonOffsetUnits),U.alphaToCoverage===!0?rt(n.SAMPLE_ALPHA_TO_COVERAGE):At(n.SAMPLE_ALPHA_TO_COVERAGE)}function Me(U){F!==U&&(U?n.frontFace(n.CW):n.frontFace(n.CCW),F=U)}function kn(U){U!==Bf?(rt(n.CULL_FACE),U!==L&&(U===iu?n.cullFace(n.BACK):U===Gf?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):At(n.CULL_FACE),L=U}function We(U){U!==k&&(z&&n.lineWidth(U),k=U)}function fn(U,tt,lt){U?(rt(n.POLYGON_OFFSET_FILL),(O!==tt||H!==lt)&&(O=tt,H=lt,a.getReversed()&&(tt=-tt,lt=-lt),n.polygonOffset(tt,lt))):At(n.POLYGON_OFFSET_FILL)}function vn(U){U?rt(n.SCISSOR_TEST):At(n.SCISSOR_TEST)}function Mn(U){U===void 0&&(U=n.TEXTURE0+Z-1),K!==U&&(n.activeTexture(U),K=U)}function V(U,tt,lt){lt===void 0&&(K===null?lt=n.TEXTURE0+Z-1:lt=K);let ft=dt[lt];ft===void 0&&(ft={type:void 0,texture:void 0},dt[lt]=ft),(ft.type!==U||ft.texture!==tt)&&(K!==lt&&(n.activeTexture(lt),K=lt),n.bindTexture(U,tt||at[U]),ft.type=U,ft.texture=tt)}function bn(){let U=dt[K];U!==void 0&&U.type!==void 0&&(n.bindTexture(U.type,null),U.type=void 0,U.texture=void 0)}function be(){try{n.compressedTexImage2D(...arguments)}catch(U){Bt("WebGLState:",U)}}function Se(){try{n.compressedTexImage3D(...arguments)}catch(U){Bt("WebGLState:",U)}}function gt(){try{n.texSubImage2D(...arguments)}catch(U){Bt("WebGLState:",U)}}function De(){try{n.texSubImage3D(...arguments)}catch(U){Bt("WebGLState:",U)}}function Ot(){try{n.compressedTexSubImage2D(...arguments)}catch(U){Bt("WebGLState:",U)}}function Wt(){try{n.compressedTexSubImage3D(...arguments)}catch(U){Bt("WebGLState:",U)}}function P(){try{n.texStorage2D(...arguments)}catch(U){Bt("WebGLState:",U)}}function S(){try{n.texStorage3D(...arguments)}catch(U){Bt("WebGLState:",U)}}function q(){try{n.texImage2D(...arguments)}catch(U){Bt("WebGLState:",U)}}function ot(){try{n.texImage3D(...arguments)}catch(U){Bt("WebGLState:",U)}}function st(U){return h[U]!==void 0?h[U]:n.getParameter(U)}function pt(U,tt){h[U]!==tt&&(n.pixelStorei(U,tt),h[U]=tt)}function xt(U){it.equals(U)===!1&&(n.scissor(U.x,U.y,U.z,U.w),it.copy(U))}function et(U){G.equals(U)===!1&&(n.viewport(U.x,U.y,U.z,U.w),G.copy(U))}function nt(U,tt){let lt=c.get(tt);lt===void 0&&(lt=new WeakMap,c.set(tt,lt));let ft=lt.get(U);ft===void 0&&(ft=n.getUniformBlockIndex(tt,U.name),n.uniformBlockBinding(tt,ft,ft),lt.set(U,ft))}function mt(U,tt,lt){let vt=c.get(tt).get(U);l[vt]!==lt&&(n.bindBufferBase(n.UNIFORM_BUFFER,vt,lt),l[vt]=lt)}function Tt(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),a.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),n.pixelStorei(n.PACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!1),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,n.BROWSER_DEFAULT_WEBGL),n.pixelStorei(n.PACK_ROW_LENGTH,0),n.pixelStorei(n.PACK_SKIP_PIXELS,0),n.pixelStorei(n.PACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_ROW_LENGTH,0),n.pixelStorei(n.UNPACK_IMAGE_HEIGHT,0),n.pixelStorei(n.UNPACK_SKIP_PIXELS,0),n.pixelStorei(n.UNPACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_SKIP_IMAGES,0),u={},h={},K=null,dt={},f={},l={},d=new WeakMap,p=[],v=null,m=!1,g=null,_=null,E=null,b=null,C=null,A=null,x=null,T=new Pt(0,0,0),N=0,R=!1,F=null,L=null,k=null,O=null,H=null,it.set(0,0,n.canvas.width,n.canvas.height),G.set(0,0,n.canvas.width,n.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:rt,disable:At,bindFramebuffer:Jt,getBoundFramebuffer:It,drawBuffers:re,useProgram:fe,setBlending:Ee,setMaterial:yn,setFlipSided:Me,setCullFace:kn,setLineWidth:We,setPolygonOffset:fn,setScissorTest:vn,activeTexture:Mn,bindTexture:V,unbindTexture:bn,compressedTexImage2D:be,compressedTexImage3D:Se,texImage2D:q,texImage3D:ot,pixelStorei:pt,getParameter:st,updateUBOMapping:nt,uniformBlockBinding:mt,texStorage2D:P,texStorage3D:S,texSubImage2D:gt,texSubImage3D:De,compressedTexSubImage2D:Ot,compressedTexSubImage3D:Wt,scissor:xt,viewport:et,reset:Tt}}function Tv(n,t,e,i,s,r,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator=="undefined"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new jt,u=new WeakMap,h=new Set,f,d=new WeakMap,p=new Set,v=new FinalizationRegistry(P=>p.delete(P)),m=!1;try{m=typeof OffscreenCanvas!="undefined"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(P,S){return m?new OffscreenCanvas(P,S):Ir("canvas")}function _(P,S,q){let ot=1,st=Wt(P);if((st.width>q||st.height>q)&&(ot=q/Math.max(st.width,st.height)),ot<1)if(typeof HTMLImageElement!="undefined"&&P instanceof HTMLImageElement||typeof HTMLCanvasElement!="undefined"&&P instanceof HTMLCanvasElement||typeof ImageBitmap!="undefined"&&P instanceof ImageBitmap||typeof VideoFrame!="undefined"&&P instanceof VideoFrame){let pt=Math.floor(ot*st.width),xt=Math.floor(ot*st.height);f===void 0&&(f=g(pt,xt));let et=S?g(pt,xt):f;return et.width=pt,et.height=xt,et.getContext("2d").drawImage(P,0,0,pt,xt),Vt("WebGLRenderer: Texture has been resized from ("+st.width+"x"+st.height+") to ("+pt+"x"+xt+")."),et}else return"data"in P&&Vt("WebGLRenderer: Image in DataTexture is too big ("+st.width+"x"+st.height+")."),P;return P}function E(P){return P.type===xn&&(t.has("OES_texture_float_linear")===!1||t.has("EXT_color_buffer_float")===!1)?!1:P.generateMipmaps}function b(P){n.generateMipmap(P)}function C(P){return P.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:P.isWebGL3DRenderTarget?n.TEXTURE_3D:P.isWebGLArrayRenderTarget||P.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function A(P,S,q,ot,st,pt=!1){if(P!==null){if(n[P]!==void 0)return n[P];Vt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+P+"'")}let xt;ot&&(xt=t.get("EXT_texture_norm16"),xt||Vt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let et=S;if(S===n.RED&&(q===n.FLOAT&&(et=n.R32F),q===n.HALF_FLOAT&&(et=n.R16F),q===n.UNSIGNED_BYTE&&(et=n.R8),q===n.UNSIGNED_SHORT&&xt&&(et=xt.R16_EXT),q===n.SHORT&&xt&&(et=xt.R16_SNORM_EXT)),S===n.RED_INTEGER&&(q===n.UNSIGNED_BYTE&&(et=n.R8UI),q===n.UNSIGNED_SHORT&&(et=n.R16UI),q===n.UNSIGNED_INT&&(et=n.R32UI),q===n.BYTE&&(et=n.R8I),q===n.SHORT&&(et=n.R16I),q===n.INT&&(et=n.R32I)),S===n.RG&&(q===n.FLOAT&&(et=n.RG32F),q===n.HALF_FLOAT&&(et=n.RG16F),q===n.UNSIGNED_BYTE&&(et=n.RG8),q===n.UNSIGNED_SHORT&&xt&&(et=xt.RG16_EXT),q===n.SHORT&&xt&&(et=xt.RG16_SNORM_EXT)),S===n.RG_INTEGER&&(q===n.UNSIGNED_BYTE&&(et=n.RG8UI),q===n.UNSIGNED_SHORT&&(et=n.RG16UI),q===n.UNSIGNED_INT&&(et=n.RG32UI),q===n.BYTE&&(et=n.RG8I),q===n.SHORT&&(et=n.RG16I),q===n.INT&&(et=n.RG32I)),S===n.RGB_INTEGER&&(q===n.UNSIGNED_BYTE&&(et=n.RGB8UI),q===n.UNSIGNED_SHORT&&(et=n.RGB16UI),q===n.UNSIGNED_INT&&(et=n.RGB32UI),q===n.BYTE&&(et=n.RGB8I),q===n.SHORT&&(et=n.RGB16I),q===n.INT&&(et=n.RGB32I)),S===n.RGBA_INTEGER&&(q===n.UNSIGNED_BYTE&&(et=n.RGBA8UI),q===n.UNSIGNED_SHORT&&(et=n.RGBA16UI),q===n.UNSIGNED_INT&&(et=n.RGBA32UI),q===n.BYTE&&(et=n.RGBA8I),q===n.SHORT&&(et=n.RGBA16I),q===n.INT&&(et=n.RGBA32I)),S===n.RGB&&(q===n.UNSIGNED_SHORT&&xt&&(et=xt.RGB16_EXT),q===n.SHORT&&xt&&(et=xt.RGB16_SNORM_EXT),q===n.UNSIGNED_INT_5_9_9_9_REV&&(et=n.RGB9_E5),q===n.UNSIGNED_INT_10F_11F_11F_REV&&(et=n.R11F_G11F_B10F)),S===n.RGBA){let nt=pt?Cr:ie.getTransfer(st);q===n.FLOAT&&(et=n.RGBA32F),q===n.HALF_FLOAT&&(et=n.RGBA16F),q===n.UNSIGNED_BYTE&&(et=nt===ce?n.SRGB8_ALPHA8:n.RGBA8),q===n.UNSIGNED_SHORT&&xt&&(et=xt.RGBA16_EXT),q===n.SHORT&&xt&&(et=xt.RGBA16_SNORM_EXT),q===n.UNSIGNED_SHORT_4_4_4_4&&(et=n.RGBA4),q===n.UNSIGNED_SHORT_5_5_5_1&&(et=n.RGB5_A1)}return(et===n.R16F||et===n.R32F||et===n.RG16F||et===n.RG32F||et===n.RGBA16F||et===n.RGBA32F)&&t.get("EXT_color_buffer_float"),et}function x(P,S){let q;return P?S===null||S===jn||S===ys?q=n.DEPTH24_STENCIL8:S===xn?q=n.DEPTH32F_STENCIL8:S===sr&&(q=n.DEPTH24_STENCIL8,Vt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):S===null||S===jn||S===ys?q=n.DEPTH_COMPONENT24:S===xn?q=n.DEPTH_COMPONENT32F:S===sr&&(q=n.DEPTH_COMPONENT16),q}function T(P,S){return E(P)===!0||P.isFramebufferTexture&&P.minFilter!==Te&&P.minFilter!==sn?Math.log2(Math.max(S.width,S.height))+1:P.mipmaps.length>0?P.mipmaps.length:P.isCompressedTexture&&Array.isArray(P.image)?S.mipmaps.length:1}function N(P){let S=new WeakRef(P);i.get(P).__ref=S,p.add(S),v.register(P,S,S)}function R(P){let S=i.get(P).__ref;S!==void 0&&(p.delete(S),v.unregister(S))}function F(P){k(P.target)}function L(P){O(P.target)}function k(P){P.removeEventListener("dispose",F),R(P),Z(P),P.isVideoTexture&&u.delete(P),P.isHTMLTexture&&h.delete(P)}function O(P){P.removeEventListener("dispose",L),R(P),J(P)}function H(){for(let P of p){let S=P.deref();S!==void 0&&(S.isRenderTarget===!0?O(S):k(S))}p.clear(),h.clear()}function Z(P){let S=i.get(P);if(S.__webglInit===void 0)return;let q=P.source,ot=d.get(q);if(ot){let st=ot[S.__cacheKey];st.usedTimes--,st.usedTimes===0&&z(P),Object.keys(ot).length===0&&d.delete(q)}i.remove(P)}function z(P){let S=i.get(P);n.deleteTexture(S.__webglTexture);let q=P.source,ot=d.get(q);delete ot[S.__cacheKey],a.memory.textures--}function J(P){let S=i.get(P);S.__depthDisposeCallback&&S.__depthDisposeCallback();let q=P.depthTexture;if(q&&q.renderTarget===P&&k(q),P.isWebGLCubeRenderTarget)for(let st=0;st<6;st++){if(Array.isArray(S.__webglFramebuffer[st]))for(let pt=0;pt<S.__webglFramebuffer[st].length;pt++)n.deleteFramebuffer(S.__webglFramebuffer[st][pt]);else n.deleteFramebuffer(S.__webglFramebuffer[st]);S.__webglDepthbuffer&&n.deleteRenderbuffer(S.__webglDepthbuffer[st])}else{if(Array.isArray(S.__webglFramebuffer))for(let st=0;st<S.__webglFramebuffer.length;st++)n.deleteFramebuffer(S.__webglFramebuffer[st]);else n.deleteFramebuffer(S.__webglFramebuffer);if(S.__webglDepthbuffer&&n.deleteRenderbuffer(S.__webglDepthbuffer),S.__webglMultisampledFramebuffer&&n.deleteFramebuffer(S.__webglMultisampledFramebuffer),S.__webglColorRenderbuffer)for(let st=0;st<S.__webglColorRenderbuffer.length;st++)S.__webglColorRenderbuffer[st]&&n.deleteRenderbuffer(S.__webglColorRenderbuffer[st]);S.__webglDepthRenderbuffer&&n.deleteRenderbuffer(S.__webglDepthRenderbuffer)}let ot=P.textures;for(let st=0,pt=ot.length;st<pt;st++){let xt=i.get(ot[st]);xt.__webglTexture&&(n.deleteTexture(xt.__webglTexture),a.memory.textures--),i.remove(ot[st])}i.remove(P)}let X=0;function K(){X=0}function dt(){return X}function ut(P){X=P}function qt(){let P=X;return P>=s.maxTextures&&Vt("WebGLTextures: Trying to use "+(P+1)+" texture units while this GPU supports only "+s.maxTextures),X+=1,P}function it(P){let S=[];return S.push(P.wrapS),S.push(P.wrapT),S.push(P.wrapR||0),S.push(P.magFilter),S.push(P.minFilter),S.push(P.anisotropy),S.push(P.internalFormat),S.push(P.format),S.push(P.type),S.push(P.generateMipmaps),S.push(P.mipmapsAutoUpdate),S.push(P.premultiplyAlpha),S.push(P.flipY),S.push(P.unpackAlignment),S.push(P.colorSpace),S.join()}function G(P,S){let q=i.get(P);if(P.isVideoTexture&&De(P),P.isRenderTargetTexture===!1&&P.isExternalTexture!==!0&&P.version>0&&q.__version!==P.version){let ot=P.image;if(ot===null)Vt("WebGLRenderer: Texture marked for update but no image data found.");else if(ot.complete===!1)Vt("WebGLRenderer: Texture marked for update but image is incomplete");else{Ee(q,P,S);return}}else P.isExternalTexture&&(q.__webglTexture=P.sourceTexture?P.sourceTexture:null);e.bindTexture(n.TEXTURE_2D,q.__webglTexture,n.TEXTURE0+S)}function Q(P,S){let q=i.get(P);if(P.isRenderTargetTexture===!1&&P.version>0&&q.__version!==P.version){Ee(q,P,S);return}else P.isExternalTexture&&(q.__webglTexture=P.sourceTexture?P.sourceTexture:null);e.bindTexture(n.TEXTURE_2D_ARRAY,q.__webglTexture,n.TEXTURE0+S)}function at(P,S){let q=i.get(P);if(P.isRenderTargetTexture===!1&&P.version>0&&q.__version!==P.version){Ee(q,P,S);return}e.bindTexture(n.TEXTURE_3D,q.__webglTexture,n.TEXTURE0+S)}function rt(P,S){let q=i.get(P);if(P.version>0&&q.__version!==P.version){yn(q,P,S);return}e.bindTexture(n.TEXTURE_CUBE_MAP,q.__webglTexture,n.TEXTURE0+S)}let At={[Mo]:n.REPEAT,[ri]:n.CLAMP_TO_EDGE,[bo]:n.MIRRORED_REPEAT},Jt={[Te]:n.NEAREST,[jo]:n.NEAREST_MIPMAP_NEAREST,[xu]:n.NEAREST_MIPMAP_LINEAR,[sn]:n.LINEAR,[cd]:n.LINEAR_MIPMAP_NEAREST,[_s]:n.LINEAR_MIPMAP_LINEAR},It={[dd]:n.NEVER,[Tu]:n.ALWAYS,[pd]:n.LESS,[wu]:n.LEQUAL,[md]:n.EQUAL,[Au]:n.GEQUAL,[gd]:n.GREATER,[xd]:n.NOTEQUAL};function re(P,S){let q=S.magFilter,ot=S.minFilter;if(S.type===xn&&S.format!==oi&&S.format!==fi&&t.has("OES_texture_float_linear")===!1&&((q!==Te||ot!==Te&&ot!==jo)&&ai("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),q=Te,ot=ot!==Te&&ot!==sn&&S.mipmaps.length>0?jo:Te),n.texParameteri(P,n.TEXTURE_WRAP_S,At[S.wrapS]),n.texParameteri(P,n.TEXTURE_WRAP_T,At[S.wrapT]),(P===n.TEXTURE_3D||P===n.TEXTURE_2D_ARRAY)&&n.texParameteri(P,n.TEXTURE_WRAP_R,At[S.wrapR]),n.texParameteri(P,n.TEXTURE_MAG_FILTER,Jt[q]),n.texParameteri(P,n.TEXTURE_MIN_FILTER,Jt[ot]),S.compareFunction&&(n.texParameteri(P,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(P,n.TEXTURE_COMPARE_FUNC,It[S.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(S.magFilter===Te||S.minFilter!==xu&&S.minFilter!==_s||S.type===xn&&t.has("OES_texture_float_linear")===!1)return;if(S.anisotropy>1||i.get(S).__currentAnisotropy){let st=t.get("EXT_texture_filter_anisotropic");n.texParameterf(P,st.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(S.anisotropy,s.getMaxAnisotropy())),i.get(S).__currentAnisotropy=S.anisotropy}}}function fe(P,S){let q=!1;P.__webglInit===void 0&&(P.__webglInit=!0,S.addEventListener("dispose",F),N(S));let ot=S.source,st=d.get(ot);st===void 0&&(st={},d.set(ot,st));let pt=it(S);if(pt!==P.__cacheKey){st[pt]===void 0&&(st[pt]={texture:n.createTexture(),usedTimes:0},a.memory.textures++,q=!0),st[pt].usedTimes++;let xt=st[P.__cacheKey];xt!==void 0&&(st[P.__cacheKey].usedTimes--,xt.usedTimes===0&&z(S)),P.__cacheKey=pt,P.__webglTexture=st[pt].texture}return q}function ee(P,S,q){return Math.floor(Math.floor(P/q)/S)}function He(P,S,q,ot){let pt=P.updateRanges;if(pt.length===0)e.texSubImage2D(n.TEXTURE_2D,0,0,0,S.width,S.height,q,ot,S.data);else{pt.sort((Tt,U)=>Tt.start-U.start);let xt=0;for(let Tt=1;Tt<pt.length;Tt++){let U=pt[xt],tt=pt[Tt],lt=U.start+U.count,ft=ee(tt.start,S.width,4),vt=ee(U.start,S.width,4);tt.start<=lt+1&&ft===vt&&ee(tt.start+tt.count-1,S.width,4)===ft?U.count=Math.max(U.count,tt.start+tt.count-U.start):(++xt,pt[xt]=tt)}pt.length=xt+1;let et=e.getParameter(n.UNPACK_ROW_LENGTH),nt=e.getParameter(n.UNPACK_SKIP_PIXELS),mt=e.getParameter(n.UNPACK_SKIP_ROWS);e.pixelStorei(n.UNPACK_ROW_LENGTH,S.width);for(let Tt=0,U=pt.length;Tt<U;Tt++){let tt=pt[Tt],lt=Math.floor(tt.start/4),ft=Math.ceil(tt.count/4),vt=lt%S.width,Mt=Math.floor(lt/S.width),zt=ft,ct=1;e.pixelStorei(n.UNPACK_SKIP_PIXELS,vt),e.pixelStorei(n.UNPACK_SKIP_ROWS,Mt),e.texSubImage2D(n.TEXTURE_2D,0,vt,Mt,zt,ct,q,ot,S.data)}P.clearUpdateRanges(),e.pixelStorei(n.UNPACK_ROW_LENGTH,et),e.pixelStorei(n.UNPACK_SKIP_PIXELS,nt),e.pixelStorei(n.UNPACK_SKIP_ROWS,mt)}}function Ee(P,S,q){let ot=n.TEXTURE_2D;(S.isDataArrayTexture||S.isCompressedArrayTexture)&&(ot=n.TEXTURE_2D_ARRAY),S.isData3DTexture&&(ot=n.TEXTURE_3D);let st=fe(P,S),pt=S.source;e.bindTexture(ot,P.__webglTexture,n.TEXTURE0+q);let xt=i.get(pt);if(pt.version!==xt.__version||st===!0){if(e.activeTexture(n.TEXTURE0+q),(typeof ImageBitmap!="undefined"&&S.image instanceof ImageBitmap)===!1){let ct=ie.getPrimaries(ie.workingColorSpace),Yt=S.colorSpace===Di?null:ie.getPrimaries(S.colorSpace),kt=S.colorSpace===Di||ct===Yt?n.NONE:n.BROWSER_DEFAULT_WEBGL;e.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,S.flipY),e.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),e.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,kt)}e.pixelStorei(n.UNPACK_ALIGNMENT,S.unpackAlignment);let nt=_(S.image,!1,s.maxTextureSize);nt=Ot(S,nt);let mt=r.convert(S.format,S.colorSpace),Tt=r.convert(S.type),U=A(S.internalFormat,mt,Tt,S.normalized,S.colorSpace,S.isVideoTexture);re(ot,S);let tt,lt=S.mipmaps,ft=S.isVideoTexture!==!0,vt=xt.__version===void 0||st===!0,Mt=pt.dataReady,zt=T(S,nt);if(S.isDepthTexture)U=x(S.format===fi,S.type),vt&&(ft?e.texStorage2D(n.TEXTURE_2D,1,U,nt.width,nt.height):e.texImage2D(n.TEXTURE_2D,0,U,nt.width,nt.height,0,mt,Tt,null));else if(S.isDataTexture)if(lt.length>0){ft&&vt&&e.texStorage2D(n.TEXTURE_2D,zt,U,lt[0].width,lt[0].height);for(let ct=0,Yt=lt.length;ct<Yt;ct++)tt=lt[ct],ft?Mt&&e.texSubImage2D(n.TEXTURE_2D,ct,0,0,tt.width,tt.height,mt,Tt,tt.data):e.texImage2D(n.TEXTURE_2D,ct,U,tt.width,tt.height,0,mt,Tt,tt.data);S.generateMipmaps=!1}else ft?(vt&&e.texStorage2D(n.TEXTURE_2D,zt,U,nt.width,nt.height),Mt&&He(S,nt,mt,Tt)):e.texImage2D(n.TEXTURE_2D,0,U,nt.width,nt.height,0,mt,Tt,nt.data);else if(S.isCompressedTexture)if(S.isCompressedArrayTexture){ft&&vt&&e.texStorage3D(n.TEXTURE_2D_ARRAY,zt,U,lt[0].width,lt[0].height,nt.depth);for(let ct=0,Yt=lt.length;ct<Yt;ct++)if(tt=lt[ct],S.format!==Zn)if(mt!==null)if(ft){if(Mt)if(S.layerUpdates.size>0){let kt=ku(tt.width,tt.height,S.format,S.type);for(let bt of S.layerUpdates){let $t=tt.data.subarray(bt*kt/tt.data.BYTES_PER_ELEMENT,(bt+1)*kt/tt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,ct,0,0,bt,tt.width,tt.height,1,mt,$t)}}else e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,ct,0,0,0,tt.width,tt.height,nt.depth,mt,tt.data)}else e.compressedTexImage3D(n.TEXTURE_2D_ARRAY,ct,U,tt.width,tt.height,nt.depth,0,tt.data,0,0);else Vt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ft?Mt&&e.texSubImage3D(n.TEXTURE_2D_ARRAY,ct,0,0,0,tt.width,tt.height,nt.depth,mt,Tt,tt.data):e.texImage3D(n.TEXTURE_2D_ARRAY,ct,U,tt.width,tt.height,nt.depth,0,mt,Tt,tt.data);S.layerUpdates.size>0&&S.clearLayerUpdates()}else{ft&&vt&&e.texStorage2D(n.TEXTURE_2D,zt,U,lt[0].width,lt[0].height);for(let ct=0,Yt=lt.length;ct<Yt;ct++)tt=lt[ct],S.format!==Zn?mt!==null?ft?Mt&&e.compressedTexSubImage2D(n.TEXTURE_2D,ct,0,0,tt.width,tt.height,mt,tt.data):e.compressedTexImage2D(n.TEXTURE_2D,ct,U,tt.width,tt.height,0,tt.data):Vt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ft?Mt&&e.texSubImage2D(n.TEXTURE_2D,ct,0,0,tt.width,tt.height,mt,Tt,tt.data):e.texImage2D(n.TEXTURE_2D,ct,U,tt.width,tt.height,0,mt,Tt,tt.data)}else if(S.isDataArrayTexture)if(ft){if(vt&&e.texStorage3D(n.TEXTURE_2D_ARRAY,zt,U,nt.width,nt.height,nt.depth),Mt)if(S.layerUpdates.size>0){let ct=ku(nt.width,nt.height,S.format,S.type);for(let Yt of S.layerUpdates){let kt=nt.data.subarray(Yt*ct/nt.data.BYTES_PER_ELEMENT,(Yt+1)*ct/nt.data.BYTES_PER_ELEMENT);e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,Yt,nt.width,nt.height,1,mt,Tt,kt)}S.clearLayerUpdates()}else e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,nt.width,nt.height,nt.depth,mt,Tt,nt.data)}else e.texImage3D(n.TEXTURE_2D_ARRAY,0,U,nt.width,nt.height,nt.depth,0,mt,Tt,nt.data);else if(S.isData3DTexture)ft?(vt&&e.texStorage3D(n.TEXTURE_3D,zt,U,nt.width,nt.height,nt.depth),Mt&&e.texSubImage3D(n.TEXTURE_3D,0,0,0,0,nt.width,nt.height,nt.depth,mt,Tt,nt.data)):e.texImage3D(n.TEXTURE_3D,0,U,nt.width,nt.height,nt.depth,0,mt,Tt,nt.data);else if(S.isFramebufferTexture){if(vt)if(ft)e.texStorage2D(n.TEXTURE_2D,zt,U,nt.width,nt.height);else{let ct=nt.width,Yt=nt.height;for(let kt=0;kt<zt;kt++)e.texImage2D(n.TEXTURE_2D,kt,U,ct,Yt,0,mt,Tt,null),ct>>=1,Yt>>=1}}else if(S.isHTMLTexture){if(typeof n.texElementSubImage2D=="function"){let ct=n.canvas;if(ct.getAttribute("content")!=="drawable"&&ct.setAttribute("content","drawable"),nt.hasAttribute("drawable")||nt.setAttribute("drawable",""),nt.parentNode!==ct){ct.appendChild(nt),h.add(S),ct.onpaint=$t=>{let Ce=$t.changedElements;for(let Dn of h)Ce.includes(Dn.image)&&(Dn.needsUpdate=!0)},ct.requestPaint();return}let Yt;try{Yt=ct.getElementImageDefaultSize(nt)}catch($t){if($t.name!=="InvalidStateError")throw $t;ct.requestPaint();return}let kt=Math.ceil(Yt.width),bt=Math.ceil(Yt.height);if(kt===0||bt===0)return;(vt||P.__width!==kt||P.__height!==bt)&&(e.texImage2D(n.TEXTURE_2D,0,n.RGBA8,kt,bt,0,n.RGBA,n.UNSIGNED_BYTE,null),P.__width=kt,P.__height=bt),n.texElementSubImage2D(n.TEXTURE_2D,0,0,0,nt,{width:kt,height:bt}),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE)}}else if(lt.length>0){if(ft&&vt){let ct=Wt(lt[0]);e.texStorage2D(n.TEXTURE_2D,zt,U,ct.width,ct.height)}for(let ct=0,Yt=lt.length;ct<Yt;ct++)tt=lt[ct],ft?Mt&&e.texSubImage2D(n.TEXTURE_2D,ct,0,0,mt,Tt,tt):e.texImage2D(n.TEXTURE_2D,ct,U,mt,Tt,tt);S.generateMipmaps=!1}else if(ft){if(vt){let ct=Wt(nt);e.texStorage2D(n.TEXTURE_2D,zt,U,ct.width,ct.height)}Mt&&e.texSubImage2D(n.TEXTURE_2D,0,0,0,mt,Tt,nt)}else e.texImage2D(n.TEXTURE_2D,0,U,mt,Tt,nt);E(S)&&S.mipmapsAutoUpdate===!0&&b(ot),xt.__version=pt.version,S.onUpdate&&S.onUpdate(S)}P.__version=S.version}function yn(P,S,q){if(S.image.length!==6)return;let ot=fe(P,S),st=S.source;e.bindTexture(n.TEXTURE_CUBE_MAP,P.__webglTexture,n.TEXTURE0+q);let pt=i.get(st);if(st.version!==pt.__version||ot===!0){e.activeTexture(n.TEXTURE0+q);let xt=ie.getPrimaries(ie.workingColorSpace),et=S.colorSpace===Di?null:ie.getPrimaries(S.colorSpace),nt=S.colorSpace===Di||xt===et?n.NONE:n.BROWSER_DEFAULT_WEBGL;e.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,S.flipY),e.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),e.pixelStorei(n.UNPACK_ALIGNMENT,S.unpackAlignment),e.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,nt);let mt=S.isCompressedTexture||S.image[0].isCompressedTexture,Tt=S.image[0]&&S.image[0].isDataTexture,U=[];for(let bt=0;bt<6;bt++)!mt&&!Tt?U[bt]=_(S.image[bt],!0,s.maxCubemapSize):U[bt]=Tt?S.image[bt].image:S.image[bt],U[bt]=Ot(S,U[bt]);let tt=U[0],lt=r.convert(S.format,S.colorSpace),ft=r.convert(S.type),vt=A(S.internalFormat,lt,ft,S.normalized,S.colorSpace),Mt=S.isVideoTexture!==!0,zt=pt.__version===void 0||ot===!0,ct=st.dataReady,Yt=T(S,tt);re(n.TEXTURE_CUBE_MAP,S);let kt;if(S.isDepthTexture){if(vt=x(S.format===fi,S.type),zt)if(Mt)e.texStorage2D(n.TEXTURE_CUBE_MAP,1,vt,tt.width,tt.height);else for(let bt=0;bt<6;bt++)e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+bt,0,vt,tt.width,tt.height,0,lt,ft,null)}else if(mt){Mt&&zt&&e.texStorage2D(n.TEXTURE_CUBE_MAP,Yt,vt,tt.width,tt.height);for(let bt=0;bt<6;bt++){kt=U[bt].mipmaps;for(let $t=0;$t<kt.length;$t++){let Ce=kt[$t];S.format!==Zn?lt!==null?Mt?ct&&e.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+bt,$t,0,0,Ce.width,Ce.height,lt,Ce.data):e.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+bt,$t,vt,Ce.width,Ce.height,0,Ce.data):Vt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Mt?ct&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+bt,$t,0,0,Ce.width,Ce.height,lt,ft,Ce.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+bt,$t,vt,Ce.width,Ce.height,0,lt,ft,Ce.data)}}}else{if(kt=S.mipmaps,Mt&&zt){kt.length>0&&Yt++;let bt=Wt(U[0]);e.texStorage2D(n.TEXTURE_CUBE_MAP,Yt,vt,bt.width,bt.height)}for(let bt=0;bt<6;bt++)if(Tt){Mt?ct&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+bt,0,0,0,U[bt].width,U[bt].height,lt,ft,U[bt].data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+bt,0,vt,U[bt].width,U[bt].height,0,lt,ft,U[bt].data);for(let $t=0;$t<kt.length;$t++){let Dn=kt[$t].image[bt].image;Mt?ct&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+bt,$t+1,0,0,Dn.width,Dn.height,lt,ft,Dn.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+bt,$t+1,vt,Dn.width,Dn.height,0,lt,ft,Dn.data)}}else{Mt?ct&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+bt,0,0,0,lt,ft,U[bt]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+bt,0,vt,lt,ft,U[bt]);for(let $t=0;$t<kt.length;$t++){let Ce=kt[$t];Mt?ct&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+bt,$t+1,0,0,lt,ft,Ce.image[bt]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+bt,$t+1,vt,lt,ft,Ce.image[bt])}}}E(S)&&S.mipmapsAutoUpdate===!0&&b(n.TEXTURE_CUBE_MAP),pt.__version=st.version,S.onUpdate&&S.onUpdate(S)}P.__version=S.version}function Me(P,S,q,ot,st,pt){let xt=r.convert(q.format,q.colorSpace),et=r.convert(q.type),nt=A(q.internalFormat,xt,et,q.normalized,q.colorSpace),mt=i.get(S),Tt=i.get(q);if(Tt.__renderTarget=S,!mt.__hasExternalTextures){let U=Math.max(1,S.width>>pt),tt=Math.max(1,S.height>>pt);st===n.TEXTURE_3D||st===n.TEXTURE_2D_ARRAY?e.texImage3D(st,pt,nt,U,tt,S.depth,0,xt,et,null):e.texImage2D(st,pt,nt,U,tt,0,xt,et,null)}e.bindFramebuffer(n.FRAMEBUFFER,P),gt(S)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,ot,st,Tt.__webglTexture,0,Se(S)):(st===n.TEXTURE_2D||st>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&st<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,ot,st,Tt.__webglTexture,pt),e.bindFramebuffer(n.FRAMEBUFFER,null)}function kn(P,S,q){if(n.bindRenderbuffer(n.RENDERBUFFER,P),S.depthBuffer){let ot=S.depthTexture,st=ot&&ot.isDepthTexture?ot.type:null,pt=x(S.stencilBuffer,st),xt=S.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;gt(S)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Se(S),pt,S.width,S.height):q?n.renderbufferStorageMultisample(n.RENDERBUFFER,Se(S),pt,S.width,S.height):n.renderbufferStorage(n.RENDERBUFFER,pt,S.width,S.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,xt,n.RENDERBUFFER,P)}else{let ot=S.textures;for(let st=0;st<ot.length;st++){let pt=ot[st],xt=r.convert(pt.format,pt.colorSpace),et=r.convert(pt.type),nt=A(pt.internalFormat,xt,et,pt.normalized,pt.colorSpace);gt(S)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Se(S),nt,S.width,S.height):q?n.renderbufferStorageMultisample(n.RENDERBUFFER,Se(S),nt,S.width,S.height):n.renderbufferStorage(n.RENDERBUFFER,nt,S.width,S.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function We(P,S,q){let ot=S.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(n.FRAMEBUFFER,P),!(S.depthTexture&&S.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let st=i.get(S.depthTexture);st.__renderTarget=S;let pt=ot?S.depthTexture.image[0]:S.depthTexture.image;(!st.__webglTexture||pt.width!==S.width||pt.height!==S.height)&&(pt.width=S.width,pt.height=S.height,S.depthTexture.needsUpdate=!0),ot?rt(S.depthTexture,0):G(S.depthTexture,0);let xt=st.__webglTexture,et=Se(S),nt=ot?n.TEXTURE_CUBE_MAP_POSITIVE_X+q:n.TEXTURE_2D,mt=S.depthTexture.format===fi?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;if(S.depthTexture.format===oi)gt(S)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,mt,nt,xt,0,et):n.framebufferTexture2D(n.FRAMEBUFFER,mt,nt,xt,0);else if(S.depthTexture.format===fi)gt(S)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,mt,nt,xt,0,et):n.framebufferTexture2D(n.FRAMEBUFFER,mt,nt,xt,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function fn(P){let S=i.get(P),q=P.isWebGLCubeRenderTarget===!0;if(S.__boundDepthTexture!==P.depthTexture){let ot=P.depthTexture;if(S.__depthDisposeCallback&&S.__depthDisposeCallback(),ot){let st=()=>{delete S.__boundDepthTexture,delete S.__depthDisposeCallback,ot.removeEventListener("dispose",st)};ot.addEventListener("dispose",st),S.__depthDisposeCallback=st}S.__boundDepthTexture=ot}if(P.depthTexture&&!S.__autoAllocateDepthBuffer)if(q)for(let ot=0;ot<6;ot++)We(S.__webglFramebuffer[ot],P,ot);else P.texture.mipmaps.length>0?We(S.__webglFramebuffer[0],P,0):We(S.__webglFramebuffer,P,0);else if(q){S.__webglDepthbuffer=[];for(let ot=0;ot<6;ot++)if(e.bindFramebuffer(n.FRAMEBUFFER,S.__webglFramebuffer[ot]),S.__webglDepthbuffer[ot]===void 0)S.__webglDepthbuffer[ot]=n.createRenderbuffer(),kn(S.__webglDepthbuffer[ot],P,!1);else{let st=P.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,pt=S.__webglDepthbuffer[ot];n.bindRenderbuffer(n.RENDERBUFFER,pt),n.framebufferRenderbuffer(n.FRAMEBUFFER,st,n.RENDERBUFFER,pt)}}else if(P.texture.mipmaps.length>0?e.bindFramebuffer(n.FRAMEBUFFER,S.__webglFramebuffer[0]):e.bindFramebuffer(n.FRAMEBUFFER,S.__webglFramebuffer),S.__webglDepthbuffer===void 0)S.__webglDepthbuffer=n.createRenderbuffer(),kn(S.__webglDepthbuffer,P,!1);else{let st=P.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,pt=S.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,pt),n.framebufferRenderbuffer(n.FRAMEBUFFER,st,n.RENDERBUFFER,pt)}e.bindFramebuffer(n.FRAMEBUFFER,null)}function vn(P,S,q){let ot=i.get(P);S!==void 0&&Me(ot.__webglFramebuffer,P,P.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),q!==void 0&&fn(P)}function Mn(P){let S=P.texture,q=i.get(P),ot=i.get(S);P.addEventListener("dispose",L),N(P);let st=P.textures,pt=P.isWebGLCubeRenderTarget===!0,xt=st.length>1;if(xt||(ot.__webglTexture===void 0&&(ot.__webglTexture=n.createTexture()),ot.__version=S.version,a.memory.textures++),pt){q.__webglFramebuffer=[];for(let et=0;et<6;et++)if(S.mipmaps.length>0){q.__webglFramebuffer[et]=[];for(let nt=0;nt<S.mipmaps.length;nt++)q.__webglFramebuffer[et][nt]=n.createFramebuffer()}else q.__webglFramebuffer[et]=n.createFramebuffer()}else{if(S.mipmaps.length>0){q.__webglFramebuffer=[];for(let et=0;et<S.mipmaps.length;et++)q.__webglFramebuffer[et]=n.createFramebuffer()}else q.__webglFramebuffer=n.createFramebuffer();if(xt)for(let et=0,nt=st.length;et<nt;et++){let mt=i.get(st[et]);mt.__webglTexture===void 0&&(mt.__webglTexture=n.createTexture(),a.memory.textures++)}if(P.samples>0&&gt(P)===!1){q.__webglMultisampledFramebuffer=n.createFramebuffer(),q.__webglColorRenderbuffer=[],e.bindFramebuffer(n.FRAMEBUFFER,q.__webglMultisampledFramebuffer);for(let et=0;et<st.length;et++){let nt=st[et];q.__webglColorRenderbuffer[et]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,q.__webglColorRenderbuffer[et]);let mt=r.convert(nt.format,nt.colorSpace),Tt=r.convert(nt.type),U=A(nt.internalFormat,mt,Tt,nt.normalized,nt.colorSpace,P.isXRRenderTarget===!0),tt=Se(P);n.renderbufferStorageMultisample(n.RENDERBUFFER,tt,U,P.width,P.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+et,n.RENDERBUFFER,q.__webglColorRenderbuffer[et])}n.bindRenderbuffer(n.RENDERBUFFER,null),P.depthBuffer&&(q.__webglDepthRenderbuffer=n.createRenderbuffer(),kn(q.__webglDepthRenderbuffer,P,!0)),e.bindFramebuffer(n.FRAMEBUFFER,null)}}if(pt){e.bindTexture(n.TEXTURE_CUBE_MAP,ot.__webglTexture),re(n.TEXTURE_CUBE_MAP,S);for(let et=0;et<6;et++)if(S.mipmaps.length>0)for(let nt=0;nt<S.mipmaps.length;nt++)Me(q.__webglFramebuffer[et][nt],P,S,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+et,nt);else Me(q.__webglFramebuffer[et],P,S,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+et,0);E(S)?b(n.TEXTURE_CUBE_MAP):S.mipmaps.length>0&&n.texParameteri(n.TEXTURE_CUBE_MAP,n.TEXTURE_MAX_LEVEL,S.mipmaps.length-1),e.unbindTexture()}else if(xt){for(let et=0,nt=st.length;et<nt;et++){let mt=st[et],Tt=i.get(mt),U=n.TEXTURE_2D;(P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(U=P.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(U,Tt.__webglTexture),re(U,mt),Me(q.__webglFramebuffer,P,mt,n.COLOR_ATTACHMENT0+et,U,0),E(mt)&&b(U)}e.unbindTexture()}else{let et=n.TEXTURE_2D;if((P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(et=P.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(et,ot.__webglTexture),re(et,S),S.mipmaps.length>0)for(let nt=0;nt<S.mipmaps.length;nt++)Me(q.__webglFramebuffer[nt],P,S,n.COLOR_ATTACHMENT0,et,nt);else Me(q.__webglFramebuffer,P,S,n.COLOR_ATTACHMENT0,et,0);E(S)?b(et):S.mipmaps.length>0&&n.texParameteri(et,n.TEXTURE_MAX_LEVEL,S.mipmaps.length-1),e.unbindTexture()}P.depthBuffer&&fn(P)}function V(P){let S=P.textures;for(let q=0,ot=S.length;q<ot;q++){let st=S[q];if(E(st)&&st.mipmapsAutoUpdate===!0){let pt=C(P),xt=i.get(st).__webglTexture;e.bindTexture(pt,xt),b(pt),e.unbindTexture()}}}let bn=[];function be(P){if(P.samples>0){if(gt(P)===!1){let S=P.textures,q=P.width,ot=P.height,st=n.COLOR_BUFFER_BIT,pt=P.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,xt=i.get(P),et=S.length>1;if(et)for(let mt=0;mt<S.length;mt++)e.bindFramebuffer(n.FRAMEBUFFER,xt.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+mt,n.RENDERBUFFER,null),e.bindFramebuffer(n.FRAMEBUFFER,xt.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+mt,n.TEXTURE_2D,null,0);e.bindFramebuffer(n.READ_FRAMEBUFFER,xt.__webglMultisampledFramebuffer),P.texture.mipmaps.length>0?e.bindFramebuffer(n.DRAW_FRAMEBUFFER,xt.__webglFramebuffer[0]):e.bindFramebuffer(n.DRAW_FRAMEBUFFER,xt.__webglFramebuffer);for(let mt=0;mt<S.length;mt++){if(P.resolveDepthBuffer&&(P.depthBuffer&&(st|=n.DEPTH_BUFFER_BIT),P.stencilBuffer&&P.resolveStencilBuffer&&(st|=n.STENCIL_BUFFER_BIT)),et){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,xt.__webglColorRenderbuffer[mt]);let Tt=i.get(S[mt]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,Tt,0)}n.blitFramebuffer(0,0,q,ot,0,0,q,ot,st,n.NEAREST),l===!0&&(bn.length=0,bn.push(n.COLOR_ATTACHMENT0+mt),P.depthBuffer&&P.storeMultisampledDepthBuffer===!1&&bn.push(pt),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,bn))}if(e.bindFramebuffer(n.READ_FRAMEBUFFER,null),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),et)for(let mt=0;mt<S.length;mt++){e.bindFramebuffer(n.FRAMEBUFFER,xt.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+mt,n.RENDERBUFFER,xt.__webglColorRenderbuffer[mt]);let Tt=i.get(S[mt]).__webglTexture;e.bindFramebuffer(n.FRAMEBUFFER,xt.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+mt,n.TEXTURE_2D,Tt,0)}e.bindFramebuffer(n.DRAW_FRAMEBUFFER,xt.__webglMultisampledFramebuffer)}else if(P.depthBuffer&&P.storeMultisampledDepthBuffer===!1&&l){let S=P.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[S])}}}function Se(P){return Math.min(s.maxSamples,P.samples)}function gt(P){let S=i.get(P);return P.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&S.__useRenderToTexture!==!1}function De(P){let S=a.render.frame;u.get(P)!==S&&(u.set(P,S),P.update())}function Ot(P,S){let q=P.colorSpace,ot=P.format,st=P.type;return P.isCompressedTexture===!0||P.isVideoTexture===!0||q!==Rr&&q!==Di&&(ie.getTransfer(q)===ce?(ot!==Zn||st!==hn)&&Vt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Bt("WebGLTextures: Unsupported texture color space:",q)),S}function Wt(P){return typeof HTMLImageElement!="undefined"&&P instanceof HTMLImageElement?(c.width=P.naturalWidth||P.width,c.height=P.naturalHeight||P.height):typeof VideoFrame!="undefined"&&P instanceof VideoFrame?(c.width=P.displayWidth,c.height=P.displayHeight):(c.width=P.width,c.height=P.height),c}this.allocateTextureUnit=qt,this.resetTextureUnits=K,this.getTextureUnits=dt,this.setTextureUnits=ut,this.setTexture2D=G,this.setTexture2DArray=Q,this.setTexture3D=at,this.setTextureCube=rt,this.rebindTextures=vn,this.setupRenderTarget=Mn,this.updateRenderTargetMipmap=V,this.updateMultisampleRenderTarget=be,this.setupDepthRenderbuffer=fn,this.setupFrameBufferTexture=Me,this.useMultisampledRTT=gt,this.dispose=H}function Ev(n,t){function e(i,s=Di){let r,a=ie.getTransfer(s);if(i===hn)return n.UNSIGNED_BYTE;if(i===Zo)return n.UNSIGNED_SHORT_4_4_4_4;if(i===Jo)return n.UNSIGNED_SHORT_5_5_5_1;if(i===vu)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===Mu)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===_u)return n.BYTE;if(i===yu)return n.SHORT;if(i===sr)return n.UNSIGNED_SHORT;if(i===Yo)return n.INT;if(i===jn)return n.UNSIGNED_INT;if(i===xn)return n.FLOAT;if(i===Yn)return n.HALF_FLOAT;if(i===bu)return n.ALPHA;if(i===Su)return n.RGB;if(i===Zn)return n.RGBA;if(i===oi)return n.DEPTH_COMPONENT;if(i===fi)return n.DEPTH_STENCIL;if(i===$o)return n.RED;if(i===Ko)return n.RED_INTEGER;if(i===Ki)return n.RG;if(i===Qo)return n.RG_INTEGER;if(i===tl)return n.RGBA_INTEGER;if(i===ta||i===ea||i===na||i===ia)if(a===ce)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===ta)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===ea)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===na)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===ia)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===ta)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===ea)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===na)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===ia)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===el||i===nl||i===il||i===sl)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===el)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===nl)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===il)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===sl)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===rl||i===al||i===ol||i===ll||i===cl||i===sa||i===ul)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(i===rl||i===al)return a===ce?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===ol)return a===ce?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(i===ll)return r.COMPRESSED_R11_EAC;if(i===cl)return r.COMPRESSED_SIGNED_R11_EAC;if(i===sa)return r.COMPRESSED_RG11_EAC;if(i===ul)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===hl||i===fl||i===dl||i===pl||i===ml||i===gl||i===xl||i===_l||i===yl||i===vl||i===Ml||i===bl||i===Sl||i===wl)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(i===hl)return a===ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===fl)return a===ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===dl)return a===ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===pl)return a===ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===ml)return a===ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===gl)return a===ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===xl)return a===ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===_l)return a===ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===yl)return a===ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===vl)return a===ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Ml)return a===ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===bl)return a===ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Sl)return a===ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===wl)return a===ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Al||i===Tl||i===El)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(i===Al)return a===ce?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Tl)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===El)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Rl||i===Cl||i===ra||i===Il)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(i===Rl)return r.COMPRESSED_RED_RGTC1_EXT;if(i===Cl)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===ra)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Il)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===ys?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:e}}var Rv=`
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

}`,Yu=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let i=new Hr(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=i}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,i=new ui({vertexShader:Rv,fragmentShader:Cv,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Nt(new Xn(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Zu=class extends li{constructor(t,e){super();let i=this,s=null,r=1,a=null,o="local-floor",l=1,c=null,u=null,h=null,f=null,d=null,p=null,v=typeof XRWebGLBinding!="undefined",m=new Yu,g={},_=e.getContextAttributes(),E=null,b=null,C=[],A=[],x=new jt,T=null,N=null,R=new nn;R.viewport=new ge;let F=new nn;F.viewport=new ge;let L=[R,F],k=new Wo,O=null,H=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(it){let G=C[it];return G===void 0&&(G=new tr,C[it]=G),G.getTargetRaySpace()},this.getControllerGrip=function(it){let G=C[it];return G===void 0&&(G=new tr,C[it]=G),G.getGripSpace()},this.getHand=function(it){let G=C[it];return G===void 0&&(G=new tr,C[it]=G),G.getHandSpace()};function Z(it){let G=A.indexOf(it.inputSource);if(G===-1)return;let Q=C[G];Q!==void 0&&(Q.update(it.inputSource,it.frame,c||a),Q.dispatchEvent({type:it.type,data:it.inputSource}))}function z(){s.removeEventListener("select",Z),s.removeEventListener("selectstart",Z),s.removeEventListener("selectend",Z),s.removeEventListener("squeeze",Z),s.removeEventListener("squeezestart",Z),s.removeEventListener("squeezeend",Z),s.removeEventListener("end",z),s.removeEventListener("inputsourceschange",J);for(let it=0;it<C.length;it++){let G=A[it];G!==null&&(A[it]=null,C[it].disconnect(G))}O=null,H=null,m.reset();for(let it in g)delete g[it];if(t.setRenderTarget(E),d=null,f=null,h=null,s=null,b=null,qt.stop(),i.isPresenting=!1,t.setPixelRatio(T),t.setSize(x.width,x.height,!1),N!==null){let it=N.camera;it.fov=N.fov,it.zoom=N.zoom,it.updateProjectionMatrix(),N=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(it){r=it,i.isPresenting===!0&&Vt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(it){o=it,i.isPresenting===!0&&Vt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(it){c=it},this.getBaseLayer=function(){return f!==null?f:d},this.getBinding=function(){return h===null&&v&&(h=new XRWebGLBinding(s,e)),h},this.getFrame=function(){return p},this.getSession=function(){return s},this.setSession=async function(it){if(s=it,s!==null){if(E=t.getRenderTarget(),s.addEventListener("select",Z),s.addEventListener("selectstart",Z),s.addEventListener("selectend",Z),s.addEventListener("squeeze",Z),s.addEventListener("squeezestart",Z),s.addEventListener("squeezeend",Z),s.addEventListener("end",z),s.addEventListener("inputsourceschange",J),_.xrCompatible!==!0&&await e.makeXRCompatible(),T=t.getPixelRatio(),t.getSize(x),v&&"createProjectionLayer"in XRWebGLBinding.prototype){let Q=null,at=null,rt=null;_.depth&&(rt=_.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,Q=_.stencil?fi:oi,at=_.stencil?ys:jn);let At={colorFormat:e.RGBA8,depthFormat:rt,scaleFactor:r};h=this.getBinding(),f=h.createProjectionLayer(At),s.updateRenderState({layers:[f]}),t.setPixelRatio(1),t.setSize(f.textureWidth,f.textureHeight,!1),b=new mn(f.textureWidth,f.textureHeight,{format:Zn,type:hn,depthTexture:new Pi(f.textureWidth,f.textureHeight,at,void 0,void 0,void 0,void 0,void 0,void 0,Q),stencilBuffer:_.stencil,colorSpace:t.outputColorSpace,samples:_.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}else{let Q={antialias:_.antialias,alpha:!0,depth:_.depth,stencil:_.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,e,Q),s.updateRenderState({baseLayer:d}),t.setPixelRatio(1),t.setSize(d.framebufferWidth,d.framebufferHeight,!1),b=new mn(d.framebufferWidth,d.framebufferHeight,{format:Zn,type:hn,colorSpace:t.outputColorSpace,stencilBuffer:_.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}b.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),qt.setContext(s),qt.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function J(it){for(let G=0;G<it.removed.length;G++){let Q=it.removed[G],at=A.indexOf(Q);at>=0&&(A[at]=null,C[at].disconnect(Q))}for(let G=0;G<it.added.length;G++){let Q=it.added[G],at=A.indexOf(Q);if(at===-1){for(let At=0;At<C.length;At++)if(At>=A.length){A.push(Q),at=At;break}else if(A[At]===null){A[At]=Q,at=At;break}if(at===-1)break}let rt=C[at];rt&&rt.connect(Q)}}function X(it,G){G===null?it.matrixWorld.copy(it.matrix):it.matrixWorld.multiplyMatrices(G.matrixWorld,it.matrix),it.matrixWorldInverse.copy(it.matrixWorld).invert()}this.updateCamera=function(it){if(s===null)return;let G=it.near,Q=it.far;m.texture!==null&&(m.depthNear>0&&(G=m.depthNear),m.depthFar>0&&(Q=m.depthFar)),k.near=F.near=R.near=G,k.far=F.far=R.far=Q,(O!==k.near||H!==k.far)&&(s.updateRenderState({depthNear:k.near,depthFar:k.far}),O=k.near,H=k.far),k.layers.mask=it.layers.mask|6,R.layers.mask=k.layers.mask&-5,F.layers.mask=k.layers.mask&-3;let at=it.parent,rt=k.cameras;X(k,at);for(let At=0;At<rt.length;At++)X(rt[At],at);k.projectionMatrix.copy(R.projectionMatrix),k.projectionMatrixInverse.copy(R.projectionMatrixInverse),N===null&&it.isPerspectiveCamera&&(N={camera:it,fov:it.fov,zoom:it.zoom}),K(it,k,at)};function K(it,G,Q){Q===null?it.matrix.copy(G.matrixWorld):(it.matrix.copy(Q.matrixWorld),it.matrix.invert(),it.matrix.multiply(G.matrixWorld)),it.matrix.decompose(it.position,it.quaternion,it.scale),it.updateMatrixWorld(!0),it.projectionMatrix.copy(G.projectionMatrix),it.projectionMatrixInverse.copy(G.projectionMatrixInverse),it.isPerspectiveCamera&&(it.fov=wo*2*Math.atan(1/it.projectionMatrix.elements[5]),it.zoom=1)}this.getCamera=function(){return k},this.getFoveation=function(){if(!(f===null&&d===null))return l},this.setFoveation=function(it){l=it,f!==null&&(f.fixedFoveation=it),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=it)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(k)},this.getCameraTexture=function(it){return g[it]};let dt=null;function ut(it,G){if(u=G.getViewerPose(c||a),p=G,u!==null){let Q=u.views;d!==null&&(t.setRenderTargetFramebuffer(b,d.framebuffer),t.setRenderTarget(b));let at=!1;Q.length!==k.cameras.length&&(k.cameras.length=0,at=!0);for(let It=0;It<Q.length;It++){let re=Q[It],fe=null;if(d!==null)fe=d.getViewport(re);else{let He=h.getViewSubImage(f,re);fe=He.viewport,It===0&&(t.setRenderTargetTextures(b,He.colorTexture,He.depthStencilTexture),t.setRenderTarget(b))}let ee=L[It];ee===void 0&&(ee=new nn,ee.layers.enable(It),ee.viewport=new ge,L[It]=ee),ee.matrix.fromArray(re.transform.matrix),ee.matrix.decompose(ee.position,ee.quaternion,ee.scale),ee.projectionMatrix.fromArray(re.projectionMatrix),ee.projectionMatrixInverse.copy(ee.projectionMatrix).invert(),ee.viewport.set(fe.x,fe.y,fe.width,fe.height),It===0&&(k.matrix.copy(ee.matrix),k.matrix.decompose(k.position,k.quaternion,k.scale)),at===!0&&k.cameras.push(ee)}let rt=s.enabledFeatures;if(rt&&rt.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&v){h=i.getBinding();let It=h.getDepthInformation(Q[0]);It&&It.isValid&&It.texture&&m.init(It,s.renderState)}if(rt&&rt.includes("camera-access")&&v){t.state.unbindTexture(),h=i.getBinding();for(let It=0;It<Q.length;It++){let re=Q[It].camera;if(re){let fe=g[re];fe||(fe=new Hr,g[re]=fe);let ee=h.getCameraImage(re);fe.sourceTexture=ee}}}}for(let Q=0;Q<C.length;Q++){let at=A[Q],rt=C[Q];at!==null&&rt!==void 0&&rt.update(at,G,c||a)}dt&&dt(it,G),G.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:G}),p=null}let qt=new Yd;qt.setAnimationLoop(ut),this.setAnimationLoop=function(it){dt=it},this.dispose=function(){}}},Iv=new ue,sp=new Ht;sp.set(-1,0,0,0,1,0,0,0,1);function Pv(n,t){function e(m,g){m.matrixAutoUpdate===!0&&m.updateMatrix(),g.value.copy(m.matrix)}function i(m,g){g.color.getRGB(m.fogColor.value,Iu(n)),g.isFog?(m.fogNear.value=g.near,m.fogFar.value=g.far):g.isFogExp2&&(m.fogDensity.value=g.density)}function s(m,g,_,E,b){g.isNodeMaterial?g.uniformsNeedUpdate=!1:g.isMeshBasicMaterial?r(m,g):g.isMeshLambertMaterial?(r(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshToonMaterial?(r(m,g),h(m,g)):g.isMeshPhongMaterial?(r(m,g),u(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshStandardMaterial?(r(m,g),f(m,g),g.isMeshPhysicalMaterial&&d(m,g,b)):g.isMeshMatcapMaterial?(r(m,g),p(m,g)):g.isMeshDepthMaterial?r(m,g):g.isMeshDistanceMaterial?(r(m,g),v(m,g)):g.isMeshNormalMaterial?r(m,g):g.isLineBasicMaterial?(a(m,g),g.isLineDashedMaterial&&o(m,g)):g.isPointsMaterial?l(m,g,_,E):g.isSpriteMaterial?c(m,g):g.isShadowMaterial?(m.color.value.copy(g.color),m.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function r(m,g){m.opacity.value=g.opacity,g.color&&m.diffuse.value.copy(g.color),g.emissive&&m.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(m.map.value=g.map,e(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,e(g.alphaMap,m.alphaMapTransform)),g.bumpMap&&(m.bumpMap.value=g.bumpMap,e(g.bumpMap,m.bumpMapTransform),m.bumpScale.value=g.bumpScale,g.side===Ue&&(m.bumpScale.value*=-1)),g.normalMap&&(m.normalMap.value=g.normalMap,e(g.normalMap,m.normalMapTransform),m.normalScale.value.copy(g.normalScale),g.side===Ue&&m.normalScale.value.negate()),g.displacementMap&&(m.displacementMap.value=g.displacementMap,e(g.displacementMap,m.displacementMapTransform),m.displacementScale.value=g.displacementScale,m.displacementBias.value=g.displacementBias),g.emissiveMap&&(m.emissiveMap.value=g.emissiveMap,e(g.emissiveMap,m.emissiveMapTransform)),g.specularMap&&(m.specularMap.value=g.specularMap,e(g.specularMap,m.specularMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest);let _=t.get(g),E=_.envMap,b=_.envMapRotation;E&&(m.envMap.value=E,m.envMapRotation.value.setFromMatrix4(Iv.makeRotationFromEuler(b)).transpose(),E.isCubeTexture&&E.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(sp),m.reflectivity.value=g.reflectivity,m.ior.value=g.ior,m.refractionRatio.value=g.refractionRatio),g.lightMap&&(m.lightMap.value=g.lightMap,m.lightMapIntensity.value=g.lightMapIntensity,e(g.lightMap,m.lightMapTransform)),g.aoMap&&(m.aoMap.value=g.aoMap,m.aoMapIntensity.value=g.aoMapIntensity,e(g.aoMap,m.aoMapTransform))}function a(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,g.map&&(m.map.value=g.map,e(g.map,m.mapTransform))}function o(m,g){m.dashSize.value=g.dashSize,m.totalSize.value=g.dashSize+g.gapSize,m.scale.value=g.scale}function l(m,g,_,E){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.size.value=g.size*_,m.scale.value=E*.5,g.map&&(m.map.value=g.map,e(g.map,m.uvTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,e(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function c(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.rotation.value=g.rotation,g.map&&(m.map.value=g.map,e(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,e(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function u(m,g){m.specular.value.copy(g.specular),m.shininess.value=Math.max(g.shininess,1e-4)}function h(m,g){g.gradientMap&&(m.gradientMap.value=g.gradientMap)}function f(m,g){m.metalness.value=g.metalness,g.metalnessMap&&(m.metalnessMap.value=g.metalnessMap,e(g.metalnessMap,m.metalnessMapTransform)),m.roughness.value=g.roughness,g.roughnessMap&&(m.roughnessMap.value=g.roughnessMap,e(g.roughnessMap,m.roughnessMapTransform)),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)}function d(m,g,_){m.ior.value=g.ior,g.diffuseRoughness>0&&(m.diffuseRoughness.value=g.diffuseRoughness,g.diffuseRoughnessMap&&(m.diffuseRoughnessMap.value=g.diffuseRoughnessMap,e(g.diffuseRoughnessMap,m.diffuseRoughnessMapTransform))),g.sheen>0&&(m.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),m.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(m.sheenColorMap.value=g.sheenColorMap,e(g.sheenColorMap,m.sheenColorMapTransform)),g.sheenRoughnessMap&&(m.sheenRoughnessMap.value=g.sheenRoughnessMap,e(g.sheenRoughnessMap,m.sheenRoughnessMapTransform))),g.clearcoat>0&&(m.clearcoat.value=g.clearcoat,m.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(m.clearcoatMap.value=g.clearcoatMap,e(g.clearcoatMap,m.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,e(g.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(m.clearcoatNormalMap.value=g.clearcoatNormalMap,e(g.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===Ue&&m.clearcoatNormalScale.value.negate())),g.dispersion>0&&(m.dispersion.value=g.dispersion),g.retroreflectivity>0&&(m.retroreflectivity.value=g.retroreflectivity),g.iridescence>0&&(m.iridescence.value=g.iridescence,m.iridescenceIOR.value=g.iridescenceIOR,m.iridescenceThicknessMinimum.value=g.iridescenceThicknessMinimum,m.iridescenceThicknessMaximum.value=g.iridescenceThicknessMaximum,g.iridescenceMap&&(m.iridescenceMap.value=g.iridescenceMap,e(g.iridescenceMap,m.iridescenceMapTransform)),g.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=g.iridescenceThicknessMap,e(g.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),g.transmission>0&&(m.transmission.value=g.transmission,m.transmissionSamplerMap.value=_.texture,m.transmissionSamplerSize.value.set(_.width,_.height),g.transmissionMap&&(m.transmissionMap.value=g.transmissionMap,e(g.transmissionMap,m.transmissionMapTransform)),m.thickness.value=g.thickness,g.thicknessMap&&(m.thicknessMap.value=g.thicknessMap,e(g.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=g.attenuationDistance,m.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(m.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(m.anisotropyMap.value=g.anisotropyMap,e(g.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=g.specularIntensity,m.specularColor.value.copy(g.specularColor),g.specularColorMap&&(m.specularColorMap.value=g.specularColorMap,e(g.specularColorMap,m.specularColorMapTransform)),g.specularIntensityMap&&(m.specularIntensityMap.value=g.specularIntensityMap,e(g.specularIntensityMap,m.specularIntensityMapTransform))}function p(m,g){g.matcap&&(m.matcap.value=g.matcap)}function v(m,g){let _=t.get(g).light;m.referencePosition.value.setFromMatrixPosition(_.matrixWorld),m.nearDistance.value=_.shadow.camera.near,m.farDistance.value=_.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function Lv(n,t,e,i){let s={},r={};function a(_,E){let b=E.program;i.uniformBlockBinding(_,b,s[_.id])}function o(_,E){let b=s[_.id];b===void 0&&(p(_),b=l(_),s[_.id]=b,_.addEventListener("dispose",m));let C=E.program;i.updateUBOMapping(_,C);let A=t.render.frame;r[_.id]!==A&&(c(_),r[_.id]=A)}function l(_){let E=n.createBuffer(),b=_.__size,C=_.usage;return n.bindBuffer(n.UNIFORM_BUFFER,E),n.bufferData(n.UNIFORM_BUFFER,b,C),n.bindBuffer(n.UNIFORM_BUFFER,null),E}function c(_){let E=s[_.id],b=_.uniforms,C=_.__cache;n.bindBuffer(n.UNIFORM_BUFFER,E);for(let A=0,x=b.length;A<x;A++){let T=b[A];if(Array.isArray(T))for(let N=0,R=T.length;N<R;N++)u(T[N],A,N,C);else u(T,A,0,C)}n.bindBuffer(n.UNIFORM_BUFFER,null)}function u(_,E,b,C){if(f(_,E,b,C)===!0){let A=_.__offset,x=_.value;if(Array.isArray(x)){let T=0;for(let N=0;N<x.length;N++){let R=x[N],F=v(R,!0);h(R,_.__data,T),T+=F.storage/Float32Array.BYTES_PER_ELEMENT}}else h(x,_.__data,0);n.bufferSubData(n.UNIFORM_BUFFER,A,_.__data)}}function h(_,E,b){typeof _=="number"||typeof _=="boolean"?E[b]=_:_.isMatrix3?(E[b]=_.elements[0],E[b+1]=_.elements[1],E[b+2]=_.elements[2],E[b+3]=0,E[b+4]=_.elements[3],E[b+5]=_.elements[4],E[b+6]=_.elements[5],E[b+7]=0,E[b+8]=_.elements[6],E[b+9]=_.elements[7],E[b+10]=_.elements[8],E[b+11]=0):ArrayBuffer.isView(_)?E.set(_.subarray(0,E.length-b),b):_.toArray(E,b)}function f(_,E,b,C){let A=_.value,x=E+"_"+b;if(Array.isArray(A)){C[x]===void 0&&(C[x]=[]);let T=C[x],N=!1;for(let R=0;R<A.length;R++)d(A[R],T,R)===!0&&(N=!0);return N}return d(A,C,x)}function d(_,E,b){if(E[b]===void 0)return typeof _=="number"||typeof _=="boolean"?E[b]=_:ArrayBuffer.isView(_)?E[b]=_.slice():E[b]=_.clone(),!0;{let C=E[b];if(typeof _=="number"||typeof _=="boolean"){if(C!==_)return E[b]=_,!0}else{if(ArrayBuffer.isView(_))return!0;if(C.equals(_)===!1)return C.copy(_),!0}}return!1}function p(_){let E=_.uniforms,b=0,C=16;for(let x=0,T=E.length;x<T;x++){let N=Array.isArray(E[x])?E[x]:[E[x]];for(let R=0,F=N.length;R<F;R++){let L=N[R],k=Array.isArray(L.value)?L.value:[L.value],O=Array.isArray(E[x])||Array.isArray(L.value),H=b;for(let z=0,J=k.length;z<J;z++){let X=k[z],K=v(X,O),dt=b%C,ut=dt%K.boundary,qt=dt+ut;b+=ut,qt!==0&&C-qt<K.storage&&(b+=C-qt),z===0&&(H=b),b+=K.storage}let Z=L.type==="int"?Int32Array:L.type==="uint"?Uint32Array:Float32Array;L.__data=new Z((b-H)/Float32Array.BYTES_PER_ELEMENT),L.__offset=H}}let A=b%C;return A>0&&(b+=C-A),_.__size=b,_.__cache={},this}function v(_,E){let b={boundary:0,storage:0};return typeof _=="number"||typeof _=="boolean"?(b.boundary=4,b.storage=4):_.isVector2?(b.boundary=8,b.storage=8):_.isVector3||_.isColor?(b.boundary=16,b.storage=12):_.isVector4?(b.boundary=16,b.storage=16):_.isMatrix3?(b.boundary=16,b.storage=48):_.isMatrix4?(b.boundary=16,b.storage=64):_.isTexture?Vt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(_)?(b.boundary=16,b.storage=_.byteLength):Vt("WebGLRenderer: Unsupported uniform value type.",_),E===!0&&(b.boundary=16,b.storage=Math.ceil(b.storage/16)*16),b}function m(_){let E=_.target;E.removeEventListener("dispose",m),n.deleteBuffer(s[E.id]),delete s[E.id],delete r[E.id]}function g(){for(let _ in s)n.deleteBuffer(s[_]);s={},r={}}return{bind:a,update:o,dispose:g}}var kv=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),di=null;function Dv(){return di===null&&(di=new zr(kv,16,16,Ki,Yn),di.name="DFG_LUT",di.minFilter=sn,di.magFilter=sn,di.wrapS=ri,di.wrapT=ri,di.generateMipmaps=!1,di.needsUpdate=!0),di}var Ol=class{constructor(t={}){let{canvas:e=yd(),context:i=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:h=!1,reversedDepthBuffer:f=!1,outputBufferType:d=hn}=t;this.isWebGLRenderer=!0;let p;if(i!==null){if(typeof WebGLRenderingContext!="undefined"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=i.getContextAttributes().alpha}else p=a;let v=d,m=new Set([tl,Qo,Ko]),g=new Set([hn,jn,sr,ys,Zo,Jo]),_=new Uint32Array(4),E=new Int32Array(4),b={textures:[],min:[],max:[],resolution:[],intensity:[]},C=null,A=null,x=[],T=[],N=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=hi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let R=this,F=!1,L=null,k=null,O=null,H=null;this._outputColorSpace=Xe;let Z=0,z=0,J=null,X=-1,K=null,dt=new ge,ut=new ge,qt=null,it=new Pt(0),G=0,Q=e.width,at=e.height,rt=1,At=null,Jt=null,It=new ge(0,0,Q,at),re=new ge(0,0,Q,at),fe=!1,ee=new Wi,He=new Ro,Ee=!1,yn=!1,Me=new ue,kn=new W,We=new ge,fn={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},vn=!1;function Mn(){return J===null?rt:1}let V=i;function bn(w,B){return e.getContext(w,B)}let be,Se,gt,De,Ot,Wt,P,S,q,ot,st,pt,xt,et,nt,mt,Tt,U,tt,lt,ft,vt,Mt;try{let w={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:h};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"188"}`),e.addEventListener("webglcontextlost",Yt,!1),e.addEventListener("webglcontextrestored",kt,!1),e.addEventListener("webglcontextcreationerror",bt,!1),V===null){let B="webgl2";if(V=bn(B,w),V===null)throw bn(B)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}zt()}catch(w){throw e.removeEventListener("webglcontextlost",Yt,!1),e.removeEventListener("webglcontextrestored",kt,!1),e.removeEventListener("webglcontextcreationerror",bt,!1),Bt("WebGLRenderer: "+w.message),w}function zt(){be=new X_(V),be.init(),ft=new Ev(V,be),Se=new D_(V,be,t,ft),gt=new Av(V,be),Se.reversedDepthBuffer&&f&&gt.buffers.depth.setReversed(!0),k=V.createFramebuffer(),O=V.createFramebuffer(),H=V.createFramebuffer(),De=new Y_(V),Ot=new hv,Wt=new Tv(V,be,gt,Ot,Se,ft,De),P=new W_(R),S=new jg(V),vt=new L_(V,S),q=new q_(V,S,De,vt),ot=new J_(V,q,S,vt,De),U=new Z_(V,Se,Wt),nt=new N_(Ot),st=new uv(R,P,be,Se,vt,nt),pt=new Pv(R,Ot),xt=new dv,et=new yv(be),Tt=new P_(R,P,gt,ot,p,l),mt=new wv(R,ot,Se),Mt=new Lv(V,De,Se,gt),tt=new k_(V,be,De),lt=new j_(V,be,De),De.programs=st.programs,R.capabilities=Se,R.extensions=be,R.properties=Ot,R.renderLists=xt,R.shadowMap=mt,R.state=gt,R.info=De}v!==hn&&(N=new K_(v,e.width,e.height,o,s,r));let ct=new Zu(R,V);this.xr=ct,this.getContext=function(){return V},this.getContextAttributes=function(){return V.getContextAttributes()},this.forceContextLoss=function(){let w=be.get("WEBGL_lose_context");w&&w.loseContext()},this.forceContextRestore=function(){let w=be.get("WEBGL_lose_context");w&&w.restoreContext()},this.getPixelRatio=function(){return rt},this.setPixelRatio=function(w){w===void 0||w===rt||(rt=w,this.setSize(Q,at,!1))},this.getSize=function(w){return w.set(Q,at)},this.setSize=function(w,B,$=!0){if(ct.isPresenting){Vt("WebGLRenderer: Can't change size while VR device is presenting.");return}Q=w,at=B,e.width=Math.floor(w*rt),e.height=Math.floor(B*rt),$===!0&&(e.style.width=w+"px",e.style.height=B+"px"),N!==null&&N.setSize(e.width,e.height),this.setViewport(0,0,w,B)},this.getDrawingBufferSize=function(w){return w.set(Q*rt,at*rt).floor()},this.setDrawingBufferSize=function(w,B,$){Q=w,at=B,rt=$,e.width=Math.floor(w*$),e.height=Math.floor(B*$),N!==null&&N.setSize(e.width,e.height),this.setViewport(0,0,w,B)},this.setEffects=function(w){if(v===hn){Bt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(w){for(let B=0;B<w.length;B++)if(w[B].isOutputPass===!0){Vt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}N.setEffects(w||[])},this.getCurrentViewport=function(w){return w.copy(dt)},this.getViewport=function(w){return w.copy(It)},this.setViewport=function(w,B,$,j){w.isVector4?It.set(w.x,w.y,w.z,w.w):It.set(w,B,$,j),gt.viewport(dt.copy(It).multiplyScalar(Mn()).round())},this.getScissor=function(w){return w.copy(re)},this.setScissor=function(w,B,$,j){w.isVector4?re.set(w.x,w.y,w.z,w.w):re.set(w,B,$,j),gt.scissor(ut.copy(re).multiplyScalar(Mn()).round())},this.getScissorTest=function(){return fe},this.setScissorTest=function(w){gt.setScissorTest(fe=w)},this.setOpaqueSort=function(w){At=w},this.setTransparentSort=function(w){Jt=w},this.getClearColor=function(w){return w.copy(Tt.getClearColor())},this.setClearColor=function(){Tt.setClearColor(...arguments)},this.getClearAlpha=function(){return Tt.getClearAlpha()},this.setClearAlpha=function(){Tt.setClearAlpha(...arguments)},this.clear=function(w=!0,B=!0,$=!0){let j=0;if(w){let Y=!1;if(J!==null){let _t=J.texture.format;Y=m.has(_t)}if(Y){let _t=J.texture.type,Et=g.has(_t),yt=Tt.getClearColor(),wt=Tt.getClearAlpha(),Dt=yt.r,Gt=yt.g,ne=yt.b;Et?(_[0]=Dt,_[1]=Gt,_[2]=ne,_[3]=wt,V.clearBufferuiv(V.COLOR,0,_)):(E[0]=Dt,E[1]=Gt,E[2]=ne,E[3]=wt,V.clearBufferiv(V.COLOR,0,E))}else j|=V.COLOR_BUFFER_BIT}B&&(j|=V.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),$&&(j|=V.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),j!==0&&V.clear(j)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(w){w.setRenderer(this),L=w},this.dispose=function(){e.removeEventListener("webglcontextlost",Yt,!1),e.removeEventListener("webglcontextrestored",kt,!1),e.removeEventListener("webglcontextcreationerror",bt,!1),N!==null&&N.dispose(),Tt.dispose(),xt.dispose(),et.dispose(),Wt.dispose(),Ot.dispose(),P.dispose(),ot.dispose(),q.dispose(),vt.dispose(),Mt.dispose(),st.dispose(),ct.dispose(),ct.removeEventListener("sessionstart",Zh),ct.removeEventListener("sessionend",Jh),rs.stop()};function Yt(w){w.preventDefault(),Ru("WebGLRenderer: Context Lost."),F=!0}function kt(){Ru("WebGLRenderer: Context Restored."),F=!1;let w=De.autoReset,B=mt.enabled,$=mt.autoUpdate,j=mt.needsUpdate,Y=mt.type;zt(),De.autoReset=w,mt.enabled=B,mt.autoUpdate=$,mt.needsUpdate=j,mt.type=Y}function bt(w){Bt("WebGLRenderer: A WebGL context could not be created. Reason: ",w.statusMessage)}function $t(w){let B=w.target;B.removeEventListener("dispose",$t),Ce(B)}function Ce(w){Dn(w),Ot.remove(w)}function Dn(w){let B=Ot.get(w).programs;B!==void 0&&(B.forEach(function($){st.releaseProgram($)}),(w.isShaderMaterial||w.isNodeMaterial)&&st.releaseShaderCache(w))}this.renderBufferDirect=function(w,B,$,j,Y,_t){B===null&&(B=fn);let Et=Y.isMesh&&Y.matrixWorld.determinantAffine()<0,yt=ng(w,B,$,j,Y);gt.setMaterial(j,Et);let wt=$.index,Dt=1;if(j.wireframe===!0){if(wt=q.getWireframeAttribute($),wt===void 0)return;Dt=2}let Gt=$.drawRange,ne=$.attributes.position,Lt=Gt.start*Dt,te=(Gt.start+Gt.count)*Dt;_t!==null&&(Lt=Math.max(Lt,_t.start*Dt),te=Math.min(te,(_t.start+_t.count)*Dt)),wt!==null?(Lt=Math.max(Lt,0),te=Math.min(te,wt.count)):ne!=null&&(Lt=Math.max(Lt,0),te=Math.min(te,ne.count));let Re=te-Lt;if(Re<0||Re===1/0)return;vt.setup(Y,j,yt,$,wt);let me,pe=tt;if(wt!==null&&(me=S.get(wt),pe=lt,pe.setIndex(me)),Y.isMesh)j.wireframe===!0?(gt.setLineWidth(j.wireframeLinewidth*Mn()),pe.setMode(V.LINES)):pe.setMode(V.TRIANGLES);else if(Y.isLine){let Je=j.linewidth;Je===void 0&&(Je=1),gt.setLineWidth(Je*Mn()),Y.isLineSegments?pe.setMode(V.LINES):Y.isLineLoop?pe.setMode(V.LINE_LOOP):pe.setMode(V.LINE_STRIP)}else Y.isPoints?pe.setMode(V.POINTS):Y.isSprite&&pe.setMode(V.TRIANGLES);if(Y.isBatchedMesh)if(be.get("WEBGL_multi_draw"))pe.renderMultiDraw(Y._multiDrawStarts,Y._multiDrawCounts,Y._multiDrawCount);else{let Je=Y._multiDrawStarts,Rt=Y._multiDrawCounts,en=Y._multiDrawCount,le=wt?S.get(wt).bytesPerElement:1,as=Ot.get(j).currentProgram.getUniforms();for(let $e=0;$e<en;$e++)as.setValue(V,"_gl_DrawID",$e),pe.render(Je[$e]/le,Rt[$e])}else if(Y.isInstancedMesh)pe.renderInstances(Lt,Re,Y.count);else if($.isInstancedBufferGeometry){let Je=$._maxInstanceCount!==void 0?$._maxInstanceCount:1/0,Rt=Math.min($.instanceCount,Je);pe.renderInstances(Lt,Re,Rt)}else pe.render(Lt,Re)};function Yh(w,B,$,j){L!==null&&w.isNodeMaterial&&L.setObject(j,w),Ee===!0&&nt.setState(w,$,!1),w.transparent===!0&&w.side===un&&w.forceSinglePass===!1?(w.side=Ue,w.needsUpdate=!0,_r(w,B,j),w.side=Ji,w.needsUpdate=!0,_r(w,B,j),w.side=un):_r(w,B,j)}this.compile=function(w,B,$=null){$===null&&($=w),L!==null&&L.renderStart(w,B,$),A=et.get($),A.init(B),T.push(A),$.traverseVisible(function(Y){Y.isLight&&Y.layers.test(B.layers)&&(A.pushLight(Y),Y.castShadow&&A.pushShadow(Y))}),w!==$&&w.traverseVisible(function(Y){Y.isLight&&Y.layers.test(B.layers)&&(A.pushLight(Y),Y.castShadow&&A.pushShadow(Y))}),A.setupLights(),L!==null&&L.updateLights(A.state.lightsArray),yn=this.localClippingEnabled,Ee=nt.init(this.clippingPlanes,yn),Ee===!0&&nt.setGlobalState(this.clippingPlanes,B),L!==null&&mt.render(A.state.shadowsArray,$,B);let j=new Set;return w.traverse(function(Y){if(!(Y.isMesh||Y.isPoints||Y.isLine||Y.isSprite))return;let _t=Y.material;if(_t)if(Array.isArray(_t))for(let Et=0;Et<_t.length;Et++){let yt=_t[Et];Yh(yt,$,B,Y),j.add(yt)}else Yh(_t,$,B,Y),j.add(_t)}),A=T.pop(),L!==null&&L.renderEnd(),j},this.compileAsync=function(w,B,$=null){let j=this.compile(w,B,$);return new Promise(Y=>{function _t(){if(j.forEach(function(Et){let wt=Ot.get(Et).currentProgram;(wt===void 0||wt.isReady())&&j.delete(Et)}),j.size===0){Y(w);return}setTimeout(_t,10)}be.get("KHR_parallel_shader_compile")!==null?_t():setTimeout(_t,10)})};let bc=null;function tg(w){bc&&bc(w)}function Zh(){rs.stop()}function Jh(){rs.start()}let rs=new Yd;rs.setAnimationLoop(tg),typeof self!="undefined"&&rs.setContext(self),this.setAnimationLoop=function(w){bc=w,ct.setAnimationLoop(w),w===null?rs.stop():rs.start()},ct.addEventListener("sessionstart",Zh),ct.addEventListener("sessionend",Jh),this.render=function(w,B){if(B!==void 0&&B.isCamera!==!0){Bt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(F===!0)return;L!==null&&L.renderStart(w,B);let $=ct.enabled===!0&&ct.isPresenting===!0,j=N!==null&&(J===null||$)&&N.begin(R,J);if(w.matrixWorldAutoUpdate===!0&&w.updateMatrixWorld(),B.parent===null&&B.matrixWorldAutoUpdate===!0&&B.updateMatrixWorld(),ct.enabled===!0&&ct.isPresenting===!0&&(N===null||N.isCompositing()===!1)&&(ct.cameraAutoUpdate===!0&&ct.updateCamera(B),B=ct.getCamera()),w.isScene===!0&&w.onBeforeRender(R,w,B,J),A=et.get(w,T.length),A.init(B),A.state.textureUnits=Wt.getTextureUnits(),T.push(A),Me.multiplyMatrices(B.projectionMatrix,B.matrixWorldInverse),B.isArrayCamera?He.setFromArrayCamera(B):ee.setFromProjectionMatrix(Me,wn,B.reversedDepth),yn=this.localClippingEnabled,Ee=nt.init(this.clippingPlanes,yn),C=xt.get(w,x.length),C.init(),x.push(C),this.info.render.frame++,ct.enabled===!0&&ct.isPresenting===!0){let Et=R.xr.getDepthSensingMesh();Et!==null&&Sc(Et,B,-1/0,R.sortObjects)}Sc(w,B,0,R.sortObjects),C.finish(),L!==null&&L.updateLights(A.state.lightsArray),R.sortObjects===!0&&C.sort(At,Jt),vn=ct.enabled===!1||ct.isPresenting===!1||ct.hasDepthSensing()===!1,vn&&Tt.addToRenderList(C,w),this.info.autoReset===!0&&this.info.reset(),Ee===!0&&nt.beginShadows();let Y=A.state.shadowsArray;if(mt.render(Y,w,B),Ee===!0&&nt.endShadows(),(j&&N.hasRenderPass())===!1){let Et=C.opaque,yt=C.transmissive;if(A.setupLights(),B.isArrayCamera){let wt=B.cameras;if(yt.length>0)for(let Dt=0,Gt=wt.length;Dt<Gt;Dt++){let ne=wt[Dt];Kh(Et,yt,w,ne)}vn&&Tt.render(w);for(let Dt=0,Gt=wt.length;Dt<Gt;Dt++){let ne=wt[Dt];$h(C,w,ne,ne.viewport)}}else yt.length>0&&Kh(Et,yt,w,B),vn&&Tt.render(w),$h(C,w,B)}J!==null&&z===0&&(Wt.updateMultisampleRenderTarget(J),Wt.updateRenderTargetMipmap(J)),j&&N.end(R),w.isScene===!0&&w.onAfterRender(R,w,B),vt.resetDefaultState(),X=-1,K=null,T.pop(),T.length>0?(A=T[T.length-1],Wt.setTextureUnits(A.state.textureUnits),Ee===!0&&nt.setGlobalState(R.clippingPlanes,A.state.camera)):A=null,x.pop(),x.length>0?C=x[x.length-1]:C=null,L!==null&&L.renderEnd()};function Sc(w,B,$,j){if(w.visible===!1)return;if(w.layers.test(B.layers)){if(w.isGroup)$=w.renderOrder;else if(w.isLOD)w.autoUpdate===!0&&w.update(B);else if(w.isLight)A.pushLight(w),w.castShadow&&A.pushShadow(w);else if(w.isSprite){let Et=B.isArrayCamera?He:ee;if(!w.frustumCulled||w.intersectsFrustum(Et)){j&&We.setFromMatrixPosition(w.matrixWorld).applyMatrix4(Me);let yt=ot.update(w),wt=w.material;wt.visible&&C.push(w,yt,wt,$,We.z,null,B)}}else if(w.isMesh||w.isLine||w.isPoints){let Et=B.isArrayCamera?He:ee;if(!w.frustumCulled||w.intersectsFrustum(Et)){let yt=ot.update(w),wt=w.material;if(j&&(w.boundingSphere!==void 0?(w.boundingSphere===null&&w.computeBoundingSphere(),We.copy(w.boundingSphere.center)):(yt.boundingSphere===null&&yt.computeBoundingSphere(),We.copy(yt.boundingSphere.center)),We.applyMatrix4(w.matrixWorld).applyMatrix4(Me)),Array.isArray(wt)){let Dt=yt.groups;for(let Gt=0,ne=Dt.length;Gt<ne;Gt++){let Lt=Dt[Gt],te=wt[Lt.materialIndex];te&&te.visible&&C.push(w,yt,te,$,We.z,Lt,B)}}else wt.visible&&C.push(w,yt,wt,$,We.z,null,B)}}}let _t=w.children;for(let Et=0,yt=_t.length;Et<yt;Et++)Sc(_t[Et],B,$,j)}function $h(w,B,$,j){let{opaque:Y,transmissive:_t,transparent:Et}=w;A.setupLightsView($),Ee===!0&&nt.setGlobalState(R.clippingPlanes,$),j&&gt.viewport(dt.copy(j)),Y.length>0&&Na(Y,B,$),_t.length>0&&Na(_t,B,$),Et.length>0&&Na(Et,B,$),gt.buffers.depth.setTest(!0),gt.buffers.depth.setMask(!0),gt.buffers.color.setMask(!0),gt.setPolygonOffset(!1)}function Kh(w,B,$,j){if(($.isScene===!0?$.overrideMaterial:null)!==null)return;if(A.state.transmissionRenderTarget[j.id]===void 0){let Lt=be.has("EXT_color_buffer_half_float")||be.has("EXT_color_buffer_float");A.state.transmissionRenderTarget[j.id]=new mn(1,1,{generateMipmaps:!0,type:Lt?Yn:hn,minFilter:_s,samples:Math.max(4,Se.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:ie.workingColorSpace})}let _t=A.state.transmissionRenderTarget[j.id],Et=j.viewport||dt;_t.setSize(Et.z*R.transmissionResolutionScale,Et.w*R.transmissionResolutionScale);let yt=R.getRenderTarget(),wt=R.getActiveCubeFace(),Dt=R.getActiveMipmapLevel();R.setRenderTarget(_t),R.getClearColor(it),G=R.getClearAlpha(),G<1&&R.setClearColor(16777215,.5),R.clear(),vn&&Tt.render($);let Gt=R.toneMapping;R.toneMapping=hi;let ne=j.viewport;if(j.viewport!==void 0&&(j.viewport=void 0),A.setupLightsView(j),Ee===!0&&nt.setGlobalState(R.clippingPlanes,j),Na(w,$,j),Wt.updateMultisampleRenderTarget(_t),Wt.updateRenderTargetMipmap(_t),be.has("WEBGL_multisampled_render_to_texture")===!1){let Lt=!1;for(let te=0,Re=B.length;te<Re;te++){let me=B[te],{object:pe,geometry:Je,material:Rt,group:en}=me;if(Rt.side===un&&pe.layers.test(j.layers)){let le=Rt.side;Rt.side=Ue,Rt.needsUpdate=!0,Qh(pe,$,j,Je,Rt,en),Rt.side=le,Rt.needsUpdate=!0,Lt=!0}}Lt===!0&&(Wt.updateMultisampleRenderTarget(_t),Wt.updateRenderTargetMipmap(_t))}R.setRenderTarget(yt,wt,Dt),R.setClearColor(it,G),ne!==void 0&&(j.viewport=ne),R.toneMapping=Gt}function Na(w,B,$){let j=B.isScene===!0?B.overrideMaterial:null;for(let Y=0,_t=w.length;Y<_t;Y++){let Et=w[Y],{object:yt,geometry:wt,group:Dt}=Et,Gt=Et.material;Gt.allowOverride===!0&&j!==null&&(Gt=j),yt.layers.test($.layers)&&Qh(yt,B,$,wt,Gt,Dt)}}function Qh(w,B,$,j,Y,_t){L!==null&&Y.isNodeMaterial&&L.setObject(w,Y),w.onBeforeRender(R,B,$,j,Y,_t),w.modelViewMatrix.multiplyMatrices($.matrixWorldInverse,w.matrixWorld),w.normalMatrix.getNormalMatrix(w.modelViewMatrix),Y.onBeforeRender(R,B,$,j,w,_t),Y.transparent===!0&&Y.side===un&&Y.forceSinglePass===!1?(Y.side=Ue,Y.needsUpdate=!0,R.renderBufferDirect($,B,j,Y,w,_t),Y.side=Ji,Y.needsUpdate=!0,R.renderBufferDirect($,B,j,Y,w,_t),Y.side=un):R.renderBufferDirect($,B,j,Y,w,_t),w.onAfterRender(R,B,$,j,Y,_t)}function tf(w){let B=0;for(let $ of w)$.texture!==null&&B++;return B}function _r(w,B,$){B.isScene!==!0&&(B=fn);let j=Ot.get(w),Y=A.state.lights,_t=A.state.shadowsArray,Et=Y.state.version,yt=st.getParameters(w,Y.state,_t,B,$,A.state.lightProbeGridArray),wt=st.getProgramCacheKey(yt),Dt=j.programs;j.environment=w.isMeshStandardMaterial||w.isMeshLambertMaterial||w.isMeshPhongMaterial?B.environment:null,j.fog=B.fog;let Gt=w.isMeshStandardMaterial||w.isMeshLambertMaterial&&!w.envMap||w.isMeshPhongMaterial&&!w.envMap;j.envMap=P.get(w.envMap||j.environment,Gt),j.envMapRotation=j.environment!==null&&w.envMap===null?B.environmentRotation:w.envMapRotation,Dt===void 0&&(w.addEventListener("dispose",$t),Dt=new Map,j.programs=Dt,j.programVariants=new Map);let ne=Dt.get(wt);if(ne!==void 0){if(j.currentProgram===ne&&j.lightsStateVersion===Et)return nf(w,yt),ne}else yt.uniforms=st.getUniforms(w),L!==null&&w.isNodeMaterial&&L.build(w,$,yt),w.onBeforeCompile(yt,R),ne=st.acquireProgram(yt,wt),Dt.set(wt,ne),j.uniforms=yt.uniforms;let Lt=j.uniforms;return(!w.isShaderMaterial&&!w.isRawShaderMaterial||w.clipping===!0)&&(Lt.clippingPlanes=nt.uniform),nf(w,yt),j.needsLights=sg(w),j.lightsStateVersion=Et,j.needsLights&&(Lt.ambientLightColor.value=Y.state.ambient,Lt.sunLights.value=Y.state.sun,Lt.sunLightShadows.value=Y.state.sunShadow,Lt.directionalLights.value=Y.state.directional,Lt.directionalLightShadows.value=Y.state.directionalShadow,Lt.spotLights.value=Y.state.spot,Lt.spotLightShadows.value=Y.state.spotShadow,Lt.rectAreaLights.value=Y.state.rectArea,Lt.ltc_1.value=Y.state.rectAreaLTC1,Lt.ltc_2.value=Y.state.rectAreaLTC2,Lt.pointLights.value=Y.state.point,Lt.pointLightShadows.value=Y.state.pointShadow,Lt.hemisphereLights.value=Y.state.hemi,Lt.sunShadowMatrix.value=Y.state.sunShadowMatrix,Lt.sunShadowCascade.value=Y.state.sunShadowCascade,Lt.directionalShadowMatrix.value=Y.state.directionalShadowMatrix,Lt.spotLightMatrix.value=Y.state.spotLightMatrix,Lt.spotLightMap.value=Y.state.spotLightMap,Lt.pointShadowMatrix.value=Y.state.pointShadowMatrix),j.numLightProbeGrids=tf(A.state.lightProbeGridArray),j.currentProgram=ne,j.uniformsList=null,ne}function eg(w,B,$,j,Y){let _t=Ot.get(w),Et=_t.currentProgram.id+","+j+","+Y,yt=_t.programVariants.get(Et);return yt===void 0?(yt=_r(w,B,$),_t.programVariants.set(Et,yt)):(_t.currentProgram=yt,_t.uniformsList=null,_t.outputColorSpace=j,_t.toneMapping=Y),yt}function ef(w){if(w.uniformsList===null){let B=w.currentProgram.getUniforms();w.uniformsList=rr.seqWithValue(B.seq,w.uniforms)}return w.uniformsList}function nf(w,B){let $=Ot.get(w);$.outputColorSpace=B.outputColorSpace,$.batching=B.batching,$.batchingColor=B.batchingColor,$.instancing=B.instancing,$.instancingColor=B.instancingColor,$.instancingMorph=B.instancingMorph,$.skinning=B.skinning,$.morphTargets=B.morphTargets,$.morphNormals=B.morphNormals,$.morphColors=B.morphColors,$.morphTargetsCount=B.morphTargetsCount,$.numClippingPlanes=B.numClippingPlanes,$.numIntersection=B.numClipIntersection,$.vertexAlphas=B.vertexAlphas,$.vertexTangents=B.vertexTangents,$.toneMapping=B.toneMapping}function ng(w,B,$,j,Y){B.isScene!==!0&&(B=fn),Wt.resetTextureUnits();let _t=B.fog,Et=j.isMeshStandardMaterial||j.isMeshLambertMaterial||j.isMeshPhongMaterial?B.environment:null,yt=J===null?R.outputColorSpace:J.isXRRenderTarget===!0?J.texture.colorSpace:ie.workingColorSpace,wt=j.isMeshStandardMaterial||j.isMeshLambertMaterial&&!j.envMap||j.isMeshPhongMaterial&&!j.envMap,Dt=P.get(j.envMap||Et,wt),Gt=j.vertexColors===!0&&!!$.attributes.color&&$.attributes.color.itemSize===4,ne=!!$.attributes.tangent&&(!!j.normalMap||j.anisotropy>0),Lt=!!$.morphAttributes.position,te=!!$.morphAttributes.normal,Re=!!$.morphAttributes.color,me=hi;j.toneMapped&&(J===null||J.isXRRenderTarget===!0)&&(me=R.toneMapping);let pe=$.morphAttributes.position||$.morphAttributes.normal||$.morphAttributes.color,Je=pe!==void 0?pe.length:0,Rt=Ot.get(j),en=A.state.lights;if(Ee===!0&&(yn===!0||w!==K)){let _e=w===K&&j.id===X;nt.setState(j,w,_e)}let le=!1,as=!1;j.version===Rt.__version?Rt.needsLights&&Rt.lightsStateVersion!==en.state.version||Y.isBatchedMesh&&Rt.batching===!1||!Y.isBatchedMesh&&Rt.batching===!0||Y.isBatchedMesh&&Rt.batchingColor===!0&&Y._colorsTexture===null||Y.isBatchedMesh&&Rt.batchingColor===!1&&Y._colorsTexture!==null||Y.isInstancedMesh&&Rt.instancing===!1||!Y.isInstancedMesh&&Rt.instancing===!0||Y.isSkinnedMesh&&Rt.skinning===!1||!Y.isSkinnedMesh&&Rt.skinning===!0||Y.isInstancedMesh&&Rt.instancingColor===!0&&Y.instanceColor===null||Y.isInstancedMesh&&Rt.instancingColor===!1&&Y.instanceColor!==null||Y.isInstancedMesh&&Rt.instancingMorph===!0&&Y.morphTexture===null||Y.isInstancedMesh&&Rt.instancingMorph===!1&&Y.morphTexture!==null||Rt.envMap!==Dt||j.fog===!0&&Rt.fog!==_t||Rt.numClippingPlanes!==void 0&&(Rt.numClippingPlanes!==nt.numPlanes||Rt.numIntersection!==nt.numIntersection)||Rt.vertexAlphas!==Gt||Rt.vertexTangents!==ne||Rt.morphTargets!==Lt||Rt.morphNormals!==te||Rt.morphColors!==Re||Rt.morphTargetsCount!==Je||Rt.numLightProbeGrids!==tf(A.state.lightProbeGridArray)?le=!0:(Rt.outputColorSpace!==yt||Rt.toneMapping!==me)&&(as=!0):(le=!0,Rt.__version=j.version);let $e=Rt.currentProgram;(le===!0||as===!0)&&($e=as===!0?eg(j,B,Y,yt,me):_r(j,B,Y),L&&j.isNodeMaterial&&L.onUpdateProgram(j,$e,Rt));let Ua=!1,zi=!1,os=!1,ae=$e.getUniforms(),Ve=Rt.uniforms;if(gt.useProgram($e.program)&&(Ua=!0,zi=!0,os=!0),j.id!==X&&(X=j.id,zi=!0),Ua||K!==w){gt.buffers.depth.getReversed()&&w.reversedDepth!==!0&&(w._reversedDepth=!0,w.updateProjectionMatrix()),ae.setValue(V,"projectionMatrix",w.projectionMatrix),ae.setValue(V,"viewMatrix",w.matrixWorldInverse);let Ne=ae.map.cameraPosition;Ne!==void 0&&Ne.setValue(V,kn.setFromMatrixPosition(w.matrixWorld)),Se.logarithmicDepthBuffer&&ae.setValue(V,"logDepthBufFC",2/(Math.log(w.far+1)/Math.LN2)),(j.isMeshPhongMaterial||j.isMeshToonMaterial||j.isMeshLambertMaterial||j.isMeshBasicMaterial||j.isMeshStandardMaterial||j.isShaderMaterial)&&ae.setValue(V,"isOrthographic",w.isOrthographicCamera===!0),K!==w&&(K=w,zi=!0,os=!0)}if(Rt.needsLights&&(en.state.sunShadowMap.length>0&&ae.setValue(V,"sunShadowMap",en.state.sunShadowMap,Wt),en.state.directionalShadowMap.length>0&&ae.setValue(V,"directionalShadowMap",en.state.directionalShadowMap,Wt),en.state.spotShadowMap.length>0&&ae.setValue(V,"spotShadowMap",en.state.spotShadowMap,Wt),en.state.pointShadowMap.length>0&&ae.setValue(V,"pointShadowMap",en.state.pointShadowMap,Wt)),Y.isSkinnedMesh){ae.setOptional(V,Y,"bindMatrix"),ae.setOptional(V,Y,"bindMatrixInverse");let _e=Y.skeleton;_e&&(_e.boneTexture===null&&_e.computeBoneTexture(),ae.setValue(V,"boneTexture",_e.boneTexture,Wt))}Y.isBatchedMesh&&(ae.setOptional(V,Y,"batchingTexture"),ae.setValue(V,"batchingTexture",Y._matricesTexture,Wt),ae.setOptional(V,Y,"batchingIdTexture"),ae.setValue(V,"batchingIdTexture",Y._indirectTexture,Wt),ae.setOptional(V,Y,"batchingColorTexture"),Y._colorsTexture!==null&&ae.setValue(V,"batchingColorTexture",Y._colorsTexture,Wt));let Nn=$.morphAttributes;if((Nn.position!==void 0||Nn.normal!==void 0||Nn.color!==void 0)&&U.update(Y,$,$e),(zi||Rt.receiveShadow!==Y.receiveShadow)&&(Rt.receiveShadow=Y.receiveShadow,ae.setValue(V,"receiveShadow",Y.receiveShadow)),(j.isMeshStandardMaterial||j.isMeshLambertMaterial||j.isMeshPhongMaterial)&&j.envMap===null&&B.environment!==null&&(Ve.envMapIntensity.value=B.environmentIntensity),Ve.dfgLUT!==void 0&&(Ve.dfgLUT.value=Dv()),zi){if(ae.setValue(V,"toneMappingExposure",R.toneMappingExposure),Rt.needsLights&&ig(Ve,os),_t&&j.fog===!0&&pt.refreshFogUniforms(Ve,_t),pt.refreshMaterialUniforms(Ve,j,rt,at,A.state.transmissionRenderTarget[w.id]),Rt.needsLights&&Rt.numLightProbeGrids>0){let _e=b,Ne=0;for(let ni of A.state.lightProbeGridArray)ni.texture!==null&&(_e.textures[Ne]=ni.texture,_e.min[Ne]=ni.boundingBox.min,_e.max[Ne]=ni.boundingBox.max,_e.resolution[Ne]=ni.resolution,_e.intensity[Ne]=ni.intensity,Ne++);for(let ni in _e)_e[ni].length=Ne;Ve.probesSH.value=_e.textures,Ve.probesMin.value=_e.min,Ve.probesMax.value=_e.max,Ve.probesResolution.value=_e.resolution,Ve.probesIntensity.value=_e.intensity}rr.upload(V,ef(Rt),Ve,Wt)}if(j.isShaderMaterial&&j.uniformsNeedUpdate===!0&&(rr.upload(V,ef(Rt),Ve,Wt),j.uniformsNeedUpdate=!1),j.isSpriteMaterial&&ae.setValue(V,"center",Y.center),ae.setValue(V,"modelViewMatrix",Y.modelViewMatrix),ae.setValue(V,"normalMatrix",Y.normalMatrix),ae.setValue(V,"modelMatrix",Y.matrixWorld),j.uniformsGroups!==void 0){let _e=j.uniformsGroups;for(let Ne=0,ni=_e.length;Ne<ni;Ne++){let rf=_e[Ne];Mt.update(rf,$e),Mt.bind(rf,$e)}}return $e}function ig(w,B){w.ambientLightColor.needsUpdate=B,w.sunLights.needsUpdate=B,w.sunLightShadows.needsUpdate=B,w.directionalLights.needsUpdate=B,w.directionalLightShadows.needsUpdate=B,w.pointLights.needsUpdate=B,w.pointLightShadows.needsUpdate=B,w.spotLights.needsUpdate=B,w.spotLightShadows.needsUpdate=B,w.rectAreaLights.needsUpdate=B,w.hemisphereLights.needsUpdate=B}function sg(w){return w.isMeshLambertMaterial||w.isMeshToonMaterial||w.isMeshPhongMaterial||w.isMeshStandardMaterial||w.isShadowMaterial||w.isShaderMaterial&&w.lights===!0}this.getActiveCubeFace=function(){return Z},this.getActiveMipmapLevel=function(){return z},this.getRenderTarget=function(){return J},this.setRenderTargetTextures=function(w,B,$){let j=Ot.get(w);j.__autoAllocateDepthBuffer=w.resolveDepthBuffer===!1,j.__autoAllocateDepthBuffer===!1&&(j.__useRenderToTexture=!1),Ot.get(w.texture).__webglTexture=B,Ot.get(w.depthTexture).__webglTexture=j.__autoAllocateDepthBuffer?void 0:$,j.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(w,B){let $=Ot.get(w);$.__webglFramebuffer=B,$.__useDefaultFramebuffer=B===void 0},this.setRenderTarget=function(w,B=0,$=0){J=w,Z=B,z=$;let j=null,Y=!1,_t=!1;if(w){let yt=Ot.get(w);if(yt.__useDefaultFramebuffer!==void 0){gt.bindFramebuffer(V.FRAMEBUFFER,yt.__webglFramebuffer),dt.copy(w.viewport),ut.copy(w.scissor),qt=w.scissorTest,gt.viewport(dt),gt.scissor(ut),gt.setScissorTest(qt),X=-1;return}else if(yt.__webglFramebuffer===void 0)Wt.setupRenderTarget(w);else if(yt.__hasExternalTextures)Wt.rebindTextures(w,Ot.get(w.texture).__webglTexture,Ot.get(w.depthTexture).__webglTexture);else if(w.depthBuffer){let Gt=w.depthTexture;if(yt.__boundDepthTexture!==Gt){if(Gt!==null&&Ot.has(Gt)&&(w.width!==Gt.image.width||w.height!==Gt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Wt.setupDepthRenderbuffer(w)}}let wt=w.texture;(wt.isData3DTexture||wt.isDataArrayTexture||wt.isCompressedArrayTexture)&&(_t=!0);let Dt=Ot.get(w).__webglFramebuffer;w.isWebGLCubeRenderTarget?(Array.isArray(Dt[B])?j=Dt[B][$]:j=Dt[B],Y=!0):w.samples>0&&Wt.useMultisampledRTT(w)===!1?j=Ot.get(w).__webglMultisampledFramebuffer:Array.isArray(Dt)?j=Dt[$]:j=Dt,dt.copy(w.viewport),ut.copy(w.scissor),qt=w.scissorTest}else dt.copy(It).multiplyScalar(rt).round(),ut.copy(re).multiplyScalar(rt).round(),qt=fe;if($!==0&&(j=k),gt.bindFramebuffer(V.FRAMEBUFFER,j)&&gt.drawBuffers(w,j),gt.viewport(dt),gt.scissor(ut),gt.setScissorTest(qt),Y){let yt=Ot.get(w.texture);V.framebufferTexture2D(V.FRAMEBUFFER,V.COLOR_ATTACHMENT0,V.TEXTURE_CUBE_MAP_POSITIVE_X+B,yt.__webglTexture,$)}else if(_t){let yt=B;for(let wt=0;wt<w.textures.length;wt++){let Dt=Ot.get(w.textures[wt]);V.framebufferTextureLayer(V.FRAMEBUFFER,V.COLOR_ATTACHMENT0+wt,Dt.__webglTexture,$,yt)}}else if(w!==null&&$!==0){let yt=Ot.get(w.texture);V.framebufferTexture2D(V.FRAMEBUFFER,V.COLOR_ATTACHMENT0,V.TEXTURE_2D,yt.__webglTexture,$)}X=-1};function sf(w){let B=Ot.get(w);return(B.__readFormat!==w.format||B.__readType!==w.type)&&(B.__readFormat=w.format,B.__readType=w.type,B.__formatReadable=Se.textureFormatReadable(w.format),B.__typeReadable=Se.textureTypeReadable(w.type)),B}this.readRenderTargetPixels=function(w,B,$,j,Y,_t,Et,yt=0){if(!(w&&w.isWebGLRenderTarget)){Bt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let wt=Ot.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&Et!==void 0&&(wt=wt[Et]),Array.isArray(wt)&&(wt=wt[0]),wt){let Dt=gt.getBoundFramebuffer(V.READ_FRAMEBUFFER);gt.bindFramebuffer(V.READ_FRAMEBUFFER,wt);try{let Gt=w.textures[yt],ne=Gt.format,Lt=Gt.type;w.textures.length>1&&V.readBuffer(V.COLOR_ATTACHMENT0+yt);let te=sf(Gt);if(te.__formatReadable===!1){Bt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(te.__typeReadable===!1){Bt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}B>=0&&B<=w.width-j&&$>=0&&$<=w.height-Y&&V.readPixels(B,$,j,Y,ft.convert(ne),ft.convert(Lt),_t)}finally{gt.bindFramebuffer(V.READ_FRAMEBUFFER,Dt)}}},this.readRenderTargetPixelsAsync=async function(w,B,$,j,Y,_t,Et,yt=0){if(!(w&&w.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let wt=Ot.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&Et!==void 0&&(wt=wt[Et]),Array.isArray(wt)&&(wt=wt[0]),wt)if(B>=0&&B<=w.width-j&&$>=0&&$<=w.height-Y){let Dt=gt.getBoundFramebuffer(V.READ_FRAMEBUFFER);gt.bindFramebuffer(V.READ_FRAMEBUFFER,wt);let Gt=w.textures[yt],ne=Gt.format,Lt=Gt.type;w.textures.length>1&&V.readBuffer(V.COLOR_ATTACHMENT0+yt);let te=sf(Gt);if(te.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(te.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Re=V.createBuffer();V.bindBuffer(V.PIXEL_PACK_BUFFER,Re),V.bufferData(V.PIXEL_PACK_BUFFER,_t.byteLength,V.STREAM_READ),V.readPixels(B,$,j,Y,ft.convert(ne),ft.convert(Lt),0),V.bindBuffer(V.PIXEL_PACK_BUFFER,null),gt.bindFramebuffer(V.READ_FRAMEBUFFER,Dt);let me=V.fenceSync(V.SYNC_GPU_COMMANDS_COMPLETE,0);return V.flush(),await Md(V,me,4),V.bindBuffer(V.PIXEL_PACK_BUFFER,Re),V.getBufferSubData(V.PIXEL_PACK_BUFFER,0,_t),V.bindBuffer(V.PIXEL_PACK_BUFFER,null),V.deleteBuffer(Re),V.deleteSync(me),_t}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(w,B=null,$=0){let j=Math.pow(2,-$),Y=Math.floor(w.image.width*j),_t=Math.floor(w.image.height*j),Et=B!==null?B.x:0,yt=B!==null?B.y:0;Wt.setTexture2D(w,0),gt.activeTexture(V.TEXTURE0),V.copyTexSubImage2D(V.TEXTURE_2D,$,0,0,Et,yt,Y,_t),gt.unbindTexture()},this.copyTextureToTexture=function(w,B,$=null,j=null,Y=0,_t=0){let Et,yt,wt,Dt,Gt,ne,Lt,te,Re,me=w.isCompressedTexture?w.mipmaps[_t]:w.image;if($!==null)Et=$.max.x-$.min.x,yt=$.max.y-$.min.y,wt=$.isBox3?$.max.z-$.min.z:1,Dt=$.min.x,Gt=$.min.y,ne=$.isBox3?$.min.z:0;else{let ae=Math.pow(2,-Y);Et=Math.floor(w.width*ae),yt=Math.floor(w.height*ae),w.isDataArrayTexture?wt=me.depth:w.isData3DTexture?wt=Math.floor(me.depth*ae):wt=1,Dt=0,Gt=0,ne=0}j!==null?(Lt=j.x,te=j.y,Re=j.z):(Lt=0,te=0,Re=0);let pe=ft.convert(B.format),Je=ft.convert(B.type),Rt;B.isData3DTexture?(Wt.setTexture3D(B,0),Rt=V.TEXTURE_3D):B.isDataArrayTexture||B.isCompressedArrayTexture?(Wt.setTexture2DArray(B,0),Rt=V.TEXTURE_2D_ARRAY):(Wt.setTexture2D(B,0),Rt=V.TEXTURE_2D),gt.activeTexture(V.TEXTURE0),gt.pixelStorei(V.UNPACK_FLIP_Y_WEBGL,B.flipY),gt.pixelStorei(V.UNPACK_PREMULTIPLY_ALPHA_WEBGL,B.premultiplyAlpha),gt.pixelStorei(V.UNPACK_ALIGNMENT,B.unpackAlignment);let en=gt.getParameter(V.UNPACK_ROW_LENGTH),le=gt.getParameter(V.UNPACK_IMAGE_HEIGHT),as=gt.getParameter(V.UNPACK_SKIP_PIXELS),$e=gt.getParameter(V.UNPACK_SKIP_ROWS),Ua=gt.getParameter(V.UNPACK_SKIP_IMAGES);gt.pixelStorei(V.UNPACK_ROW_LENGTH,me.width),gt.pixelStorei(V.UNPACK_IMAGE_HEIGHT,me.height),gt.pixelStorei(V.UNPACK_SKIP_PIXELS,Dt),gt.pixelStorei(V.UNPACK_SKIP_ROWS,Gt),gt.pixelStorei(V.UNPACK_SKIP_IMAGES,ne);let zi=w.isDataArrayTexture||w.isData3DTexture,os=B.isDataArrayTexture||B.isData3DTexture;if(w.isDepthTexture){let ae=Ot.get(w),Ve=Ot.get(B),Nn=Ot.get(ae.__renderTarget),_e=Ot.get(Ve.__renderTarget);gt.bindFramebuffer(V.READ_FRAMEBUFFER,Nn.__webglFramebuffer),gt.bindFramebuffer(V.DRAW_FRAMEBUFFER,_e.__webglFramebuffer);for(let Ne=0;Ne<wt;Ne++)zi&&(V.framebufferTextureLayer(V.READ_FRAMEBUFFER,V.COLOR_ATTACHMENT0,Ot.get(w).__webglTexture,Y,ne+Ne),V.framebufferTextureLayer(V.DRAW_FRAMEBUFFER,V.COLOR_ATTACHMENT0,Ot.get(B).__webglTexture,_t,Re+Ne)),V.blitFramebuffer(Dt,Gt,Dt+Et,Gt+yt,Lt,te,Lt+Et,te+yt,V.DEPTH_BUFFER_BIT,V.NEAREST);gt.bindFramebuffer(V.READ_FRAMEBUFFER,null),gt.bindFramebuffer(V.DRAW_FRAMEBUFFER,null)}else if(Y!==0||w.isRenderTargetTexture||Ot.has(w)){let ae=Ot.get(w),Ve=Ot.get(B);gt.bindFramebuffer(V.READ_FRAMEBUFFER,O),gt.bindFramebuffer(V.DRAW_FRAMEBUFFER,H);for(let Nn=0;Nn<wt;Nn++)zi?V.framebufferTextureLayer(V.READ_FRAMEBUFFER,V.COLOR_ATTACHMENT0,ae.__webglTexture,Y,ne+Nn):V.framebufferTexture2D(V.READ_FRAMEBUFFER,V.COLOR_ATTACHMENT0,V.TEXTURE_2D,ae.__webglTexture,Y),os?V.framebufferTextureLayer(V.DRAW_FRAMEBUFFER,V.COLOR_ATTACHMENT0,Ve.__webglTexture,_t,Re+Nn):V.framebufferTexture2D(V.DRAW_FRAMEBUFFER,V.COLOR_ATTACHMENT0,V.TEXTURE_2D,Ve.__webglTexture,_t),Y!==0?V.blitFramebuffer(Dt,Gt,Dt+Et,Gt+yt,Lt,te,Lt+Et,te+yt,V.COLOR_BUFFER_BIT,V.NEAREST):os?V.copyTexSubImage3D(Rt,_t,Lt,te,Re+Nn,Dt,Gt,Et,yt):V.copyTexSubImage2D(Rt,_t,Lt,te,Dt,Gt,Et,yt);gt.bindFramebuffer(V.READ_FRAMEBUFFER,null),gt.bindFramebuffer(V.DRAW_FRAMEBUFFER,null)}else os?w.isDataTexture||w.isData3DTexture?V.texSubImage3D(Rt,_t,Lt,te,Re,Et,yt,wt,pe,Je,me.data):B.isCompressedArrayTexture?V.compressedTexSubImage3D(Rt,_t,Lt,te,Re,me.width,me.height,wt,pe,me.data):V.texSubImage3D(Rt,_t,Lt,te,Re,Et,yt,wt,pe,Je,me):w.isDataTexture?V.texSubImage2D(V.TEXTURE_2D,_t,Lt,te,Et,yt,pe,Je,me.data):w.isCompressedTexture?V.compressedTexSubImage2D(V.TEXTURE_2D,_t,Lt,te,me.width,me.height,pe,me.data):V.texSubImage2D(V.TEXTURE_2D,_t,Lt,te,Et,yt,pe,Je,me);gt.pixelStorei(V.UNPACK_ROW_LENGTH,en),gt.pixelStorei(V.UNPACK_IMAGE_HEIGHT,le),gt.pixelStorei(V.UNPACK_SKIP_PIXELS,as),gt.pixelStorei(V.UNPACK_SKIP_ROWS,$e),gt.pixelStorei(V.UNPACK_SKIP_IMAGES,Ua),_t===0&&B.generateMipmaps===!0&&B.mipmapsAutoUpdate===!0&&V.generateMipmap(Rt),gt.unbindTexture()},this.initRenderTarget=function(w){Ot.get(w).__webglFramebuffer===void 0&&Wt.setupRenderTarget(w)},this.initTexture=function(w){w.isCubeTexture?Wt.setTextureCube(w,0):w.isData3DTexture?Wt.setTexture3D(w,0):w.isDataArrayTexture||w.isCompressedArrayTexture?Wt.setTexture2DArray(w,0):Wt.setTexture2D(w,0),gt.unbindTexture()},this.resetState=function(){Z=0,z=0,J=null,gt.reset(),vt.reset()},typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return wn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=ie._getDrawingBufferColorSpace(t),e.unpackColorSpace=ie._getUnpackColorSpace()}};var $u=new Map,ua=()=>$u.clear(),Ms=(n,t)=>{let e=$u.get(n);return e||(e=t(),e.index&&(e=e.toNonIndexed()),$u.set(n,e)),e};function rp(n,t,e,i){let s=n/2,r=t/2,a=e/2,o=[],l=[];i=Math.min(i,s*.9,r*.9,a*.9);let c=(d,p,v,m)=>[p*(d===0?s:s-i),v*(d===1?r:r-i),m*(d===2?a:a-i)],u=(d,p,v)=>{let m=[p[0]-d[0],p[1]-d[1],p[2]-d[2]],g=[v[0]-d[0],v[1]-d[1],v[2]-d[2]],_=[m[1]*g[2]-m[2]*g[1],m[2]*g[0]-m[0]*g[2],m[0]*g[1]-m[1]*g[0]],E=Math.hypot(..._)||1;if(_=_.map(b=>b/E),_[0]*(d[0]+p[0]+v[0])+_[1]*(d[1]+p[1]+v[1])+_[2]*(d[2]+p[2]+v[2])<0){let b=p;p=v,v=b,_=_.map(C=>-C)}o.push(...d,...p,...v),l.push(..._,..._,..._)},h=(d,p,v,m)=>{u(d,p,v),u(d,v,m)};for(let d of[-1,1])h(c(0,d,-1,-1),c(0,d,1,-1),c(0,d,1,1),c(0,d,-1,1)),h(c(1,-1,d,-1),c(1,1,d,-1),c(1,1,d,1),c(1,-1,d,1)),h(c(2,-1,-1,d),c(2,1,-1,d),c(2,1,1,d),c(2,-1,1,d));for(let d of[-1,1])for(let p of[-1,1]){h(c(0,d,p,-1),c(0,d,p,1),c(1,d,p,1),c(1,d,p,-1)),h(c(0,d,-1,p),c(0,d,1,p),c(2,d,1,p),c(2,d,-1,p)),h(c(1,-1,d,p),c(1,1,d,p),c(2,1,d,p),c(2,-1,d,p));for(let v of[-1,1])u(c(0,d,p,v),c(1,d,p,v),c(2,d,p,v))}let f=new ve;return f.setAttribute("position",new Xt(o,3)),f.setAttribute("normal",new Xt(l,3)),f}var Ju=new ue,ap=new Ht,ze=new W,Nv=new W,Uv=new An,Fv=new Vn,Qi=new Pt,Ov=new W(1,1,1),Ct=class{constructor(){this.p=[],this.n=[],this.c=[]}add(t,e,i=0,s=0,r=0,a=0,o=0,l=0,c=0,u=Ov){Ju.compose(ze.set(i,s,r),Uv.setFromEuler(Fv.set(a,o,l)),Nv.copy(u)),ap.getNormalMatrix(Ju);let h=t.attributes.position,f=t.attributes.normal;Qi.set(e);let d=1e9,p=-1e9;if(c)for(let v=0;v<h.count;v++){let m=h.getY(v);m<d&&(d=m),m>p&&(p=m)}for(let v=0;v<h.count;v++){let m=c?1-c*(1-(h.getY(v)-d)/(p-d||1)):1;ze.fromBufferAttribute(h,v).applyMatrix4(Ju),this.p.push(ze.x,ze.y,ze.z),ze.fromBufferAttribute(f,v).applyMatrix3(ap).normalize(),this.n.push(ze.x,ze.y,ze.z),this.c.push(Qi.r*m,Qi.g*m,Qi.b*m)}return this}box(t,e,i,s,r,a,o,l=.15,c=0,u=0){return this.add(Ms(`c${r},${a},${o},${l}`,()=>l?rp(r,a,o,l):new Hn(r,a,o)),t,e,i,s,0,c,0,u)}rbox(t,e,i,s,r,a,o,l,c,u,h){return this.add(Ms(`c${r},${a},${o},${l}`,()=>l?rp(r,a,o,l):new Hn(r,a,o)),t,e,i,s,c,u,h)}cyl(t,e,i,s,r,a,o,l=10,c=0,u=0,h=0){return this.add(Ms(`y${r},${a},${o},${l}`,()=>new qi(r,a,o,l)),t,e,i,s,c,u,h)}cone(t,e,i,s,r,a,o=8,l=0){return this.add(Ms(`k${r},${a},${o}`,()=>new ms(r,a,o)),t,e,i,s,0,l,0)}ball(t,e,i,s,r,a=1,o=1){return this.add(Ms(`i${r},${a}`,()=>new Wn(r,a)),t,e,i,s,0,0,0,0,zv.set(1,o,1))}dome(t,e,i,s,r,a=12){return this.add(Ms(`d${r},${a}`,()=>new Li(r,a,4,0,Math.PI*2,0,Math.PI/2)),t,e,i,s)}torus(t,e,i,s,r,a,o=0,l=0,c=Math.PI*2,u=12){return this.add(Ms(`t${r},${a},${c},${u}`,()=>new qn(r,a,5,u,c)),t,e,i,s,o,l,0)}tri(t,e,i,s){let r=i[0]-e[0],a=i[1]-e[1],o=i[2]-e[2],l=s[0]-e[0],c=s[1]-e[1],u=s[2]-e[2];ze.set(a*u-o*c,o*l-r*u,r*c-a*l).normalize(),this.p.push(...e,...i,...s),this.n.push(ze.x,ze.y,ze.z,ze.x,ze.y,ze.z,ze.x,ze.y,ze.z),Qi.set(t);for(let h=0;h<3;h++)this.c.push(Qi.r,Qi.g,Qi.b);return this}quad(t,e,i,s,r){return this.tri(t,e,i,s).tri(t,e,s,r)}geometry(t){let e=new ve;if(e.setAttribute("position",new Xt(this.p,3)),t)e.setAttribute("normal",new Xt(this.n,3)),e.setAttribute("color",new Xt(this.c,3));else{let i=this.p.length/3,s=new Int8Array(i*4),r=new Uint16Array(i*3);for(let a=0;a<i;a++)for(let o=0;o<3;o++)s[a*4+o]=Math.round(this.n[a*3+o]*127),r[a*3+o]=Math.round(Math.min(1,this.c[a*3+o])*65535);e.setAttribute("normal",new Ur(s,4,!0)),e.setAttribute("color",new ds(r,3,!0))}return e.computeBoundingSphere(),e}},zv=new W;function lr(n=.62,t=.3,e=.24){let i=new Ct,s=[];for(let r=0;r<10;r++){let a=r*Math.PI/5,o=r%2?t:n;s.push([Math.sin(a)*o,Math.cos(a)*o])}for(let r=0;r<10;r++){let[a,o]=s[r],[l,c]=s[(r+1)%10],u=r%2?"#ffd21f":"#ffe566";i.tri(u,[0,0,e],[l,c,0],[a,o,0]),i.tri(u,[0,0,-e],[a,o,0],[l,c,0])}return i.geometry()}var Ss=17,ts=6;var Jn=33,Qu=32.55,gi={x:0,z:-27},da={x:Ss,z:2,half:3.2},$n,Ku,mi,bs,ha=n=>new je({transparent:!0,vertexColors:!0,...n});function fa(n,t,e,i,s,r,a){mi.push({x0:t-i/2,x1:t+i/2,z0:e-s/2,z1:e+s/2,y0:r,y1:a,o:1,parts:n})}var Ye=(n,t,e,i,s,r=0,a=!0)=>{$n.push({x0:n-e/2,x1:n+e/2,z0:t-i/2,z1:t+i/2,y0:r,y1:s,cam:a})},cp=[{x:-13,z:-27.6,r:6.5,say:"Itu bus wisata!",text:"\u{1F68C} Bus!"},{x:13.2,z:-27.6,r:6.5,say:"Itu mobil pemadam kebakaran!",text:"\u{1F692} Pemadam!"},{x:-26.5,z:26.5,r:7,say:"Itu ekskavator! Tukang keruk tanah.",text:"\u{1F69C} Ekskavator!"}],Vl=[[0,4,0],[-5,-1,0],[8,-9.4,1.35],[0,-12,0],[11,-17,0],[-17,-2,0],[-8,8,.45],[9,17,0],[17,-9,0],[-5.5,-22,0]];function Bv(n=12){let t=[],e=Ss-ts,i=[[e,e,0],[-e,e,1],[-e,-e,2],[e,-e,3]];for(let[s,r,a]of i)for(let o=0;o<=n;o++){let l=(a+o/n)*Math.PI/2;t.push([s+Math.cos(l)*ts,r+Math.sin(l)*ts,Math.cos(l),Math.sin(l)])}return t}function Gl(n,t,e,i,s,r){for(let a=0;a<e.length;a++){let[o,l,c,u]=e[a],[h,f,d,p]=e[(a+1)%e.length];n.quad(t,[o+c*i,r,l+u*i],[h+d*i,r,f+p*i],[h+d*s,r,f+p*s],[o+c*s,r,l+u*s])}}function op(n,t,e,i,s,r,a){let o=[],l=e-i;[[l,l,0],[-l,l,1],[-l,-l,2],[l,-l,3]].forEach(([c,u,h])=>{for(let f=0;f<=4;f++){let d=(h+f/4)*Math.PI/2;o.push([c+Math.cos(d)*i,u+Math.sin(d)*i])}});for(let c=0;c<o.length;c++){let[u,h]=o[c],[f,d]=o[(c+1)%o.length];n.tri(t,[0,r,0],[f,r,d],[u,r,h]),n.quad(a,[u,s,h],[u,r,h],[f,r,d],[f,s,d])}}function th(){let n=[],t=[];return{add(e,i,s,r,a=.07){let o=e-s/2,l=e+s/2,c=i-r/2,u=i+r/2;n.push(o,a,c,o,a,u,l,a,u,o,a,c,l,a,u,l,a,c),t.push(0,1,0,0,1,0,0,1,1,0,1,1)},mesh(e){let i=new ve;i.setAttribute("position",new Xt(n,3)),i.setAttribute("uv",new Xt(t,2));let s=new Nt(i,new xe({map:e,transparent:!0,depthWrite:!1,opacity:.34}));return s.renderOrder=1,s}}}function Gv(){let n=document.createElement("canvas");n.width=512,n.height=256;let t=n.getContext("2d"),e=(a,o)=>{t.save(),t.translate(a%4*128,Math.floor(a/4)*128),t.fillStyle="#fff",t.beginPath(),t.arc(64,64,62,0,7),t.fill(),t.fillStyle=o,t.beginPath(),t.arc(64,64,54,0,7),t.fill()},i=(a,o,l,c)=>{t.fillStyle=a,t.beginPath(),t.arc(o,l,c,0,7),t.fill()},s=(a,...o)=>{t.fillStyle=a,t.beginPath();for(let l=0;l<o.length;l+=2)t.lineTo(o[l],o[l+1]);t.fill()};e(0,"#ffb347"),i("#c9762c",46,70,22),i("#c9762c",82,70,22),i("#e59a45",64,60,27),t.fillStyle="#c9762c",t.fillRect(44,70,40,22),t.restore(),e(1,"#7fd8f0"),s("#d9923b",44,66,84,66,64,108),i("#ff7aa8",64,52,23),i("#fff3a8",64,33,16),i("#e8364f",64,17,7),t.restore(),e(2,"#7ed957"),i("#fff",64,64,34),s("#24486b",64,48,80,60,74,79,54,79,48,60),t.restore(),e(3,"#c99cf5");for(let a=0;a<6;a++)i("#fff",64+Math.cos(a)*24,64+Math.sin(a)*24,17);i("#ffd21f",64,64,17),t.restore(),e(4,"#2f9bff"),s("#fff",64,20,88,70,40,70),i("#fff",64,74,25),i("#bfe6ff",55,74,8),t.restore(),e(5,"#8c7ae6"),t.fillStyle="#e8364f",t.fillRect(24,62,80,24),s("#e8364f",40,62,50,40,80,40,92,62),i("#223",44,88,11),i("#223",86,88,11),t.fillStyle="#cfeeff",t.fillRect(52,46,26,16),t.restore(),e(6,"#1f2a6b"),s("#fff",64,14,82,46,82,86,46,86,46,46),i("#35b4ff",64,52,11),s("#ff5a4f",46,66,28,96,46,88),s("#ff5a4f",82,66,100,96,82,88),s("#ffb400",52,90,76,90,64,118),t.restore(),e(7,"#ff8fab"),i("#fff",48,52,19),i("#fff",80,52,19),s("#fff",31,61,97,61,64,100),t.restore();let r=new Ii(n);return r.colorSpace=Xe,r.anisotropy=4,r}function up(){let n=[],t=[];return{add(e,i,s,r,a,o){let l=Math.cos(o)*a/2,c=-Math.sin(o)*a/2,u=e%4/4,h=1-Math.floor(e/4)/2,f=h-.5,d=u+.25;n.push(i-l,s-a/2,r-c,i+l,s-a/2,r+c,i+l,s+a/2,r+c,i-l,s-a/2,r-c,i+l,s+a/2,r+c,i-l,s+a/2,r-c),t.push(u,f,d,f,d,h,u,f,d,h,u,h)},mesh(e){let i=new ve;return i.setAttribute("position",new Xt(n,3)),i.setAttribute("uv",new Xt(t,2)),new Nt(i,new xe({map:e,alphaTest:.5,side:un}))}}}function Vv(n,t,e,i,s,r,a,o,l,c){let u=r*Math.PI/2,h=Math.sin(u),f=Math.cos(u),d=(_,E)=>[i+_*f+E*h,s-_*h+E*f],p=(_,E,b,C,A,x,T,N=.08,R=0)=>{let[F,L]=d(E,C);n.box(_,F,b,L,A,x,T,N,u,R)};Ye(i,s,6,6,l+1.6);let v=c!=null&&c!==7;Ku.push({x0:i-3.4,x1:i+3.4,z0:s-3.4,z1:s+3.4,y0:l,y1:l+(v?1.7:2.3),cam:!0}),t.add(i+.7,s+.7,9.4,9.4),p("#c9b9a6",0,.2,0,6.2,.4,6.2,.1),p(a,0,l/2+.2,0,5.8,l,5.8,.28,.22);let m=c==null||c===7;if(m){let _=l+.2,E=_+2,b=3.35,C=(A,x,T)=>{let[N,R]=d(A,T);return[N,x,R]};n.quad(o,C(-b,_,b),C(b,_,b),C(b,E,0),C(-b,E,0)),n.quad(o,C(b,_,-b),C(-b,_,-b),C(-b,E,0),C(b,E,0)),n.tri(a,C(b-.45,_,b-.2),C(b-.45,_,-b+.2),C(b-.45,E-.12,0)),n.tri(a,C(-b+.45,_,-b+.2),C(-b+.45,_,b-.2),C(-b+.45,E-.12,0)),p("#fff",0,E,0,6.8,.22,.35,.08),p("#fff",0,_+.02,b-.05,6.8,.2,.2,0),p("#fff",0,_+.02,-b+.05,6.8,.2,.2,0),p("#b5654a",1.8,l+1.5,-1.3,.7,1.4,.7,.1)}else{p(o,0,l+.4,0,6.4,.45,6.4,.18),p("#fff",0,l+.8,0,4.6,.4,4.6,.15),p(o,-1,l+1.25,-1,1.5,.6,1.5,.15);let _=new Ct;for(let x=0;x<6;x++){let[T,N]=d(-2.25+x*.9,3.3);_.rbox(x%2?"#fff":o,T,2.45,N,.9,.14,1.3,0,.34,u,0)}let[E,b]=d(0,3.3);fa([new Nt(_.geometry(),ha())],E,b,r%2?1.4:5.4,r%2?5.4:1.4,2.1,2.8);let[C,A]=d(0,3.08);e.add(c,C,l-.25,A,1.7,u)}p("#fff",0,1.15,2.9,1.5,2.1,.14,.06),p(o,0,1.08,2.97,1.2,1.9,.12,.1),p("#ffd84d",.35,1.05,3.06,.16,.16,.1,.04);let g=(_,E,b,C)=>{let A=C?.14:1.25,x=C?1.25:.14,T=C?Math.sign(_)*.04:0,N=C?0:Math.sign(b)*.04;p("#fff",_,E,b,A,1.2,x,0),p("#8fd4f5",_+T,E,b+N,C?.12:.98,.94,C?.98:.12,0),p("#fff",_+T*1.6,E,b+N*1.6,C?.1:.08,.94,C?.08:.1,0),p(o,_+T*2,E-.7,b+N*2,C?.3:1.4,.16,C?1.4:.3,0)};for(let _ of[-1.85,1.85])g(_,1.5,2.9,!1);if(l>3.6)for(let _ of[-1.6,1.6])m&&g(_,3.3,2.9,!1),g(_,3.3,-2.9,!1);for(let _ of[-1.4,1.4])g(2.9,1.7,_,!0),g(-2.9,1.7,_,!0);g(-1.4,1.6,-2.9,!1),g(1.4,1.6,-2.9,!1);for(let _ of[-2.45,2.45]){let[E,b]=d(_,3.3);bs.box("#c9693f",E,.3,b,.55,.5,.55,.1),bs.ball("#3fb65a",E,.72,b,.36,0),bs.ball(_<0?"#ff6b9d":"#ffd21f",E,1,b,.16,0)}}function lp(n,t,e,i,s=1){let r=new Ct;if(r.cyl("#9a6236",t,.9*s,e,.22*s,.3*s,1.8*s,7),i===1)r.cone("#2e9e57",t,2.3*s,e,1.3*s,1.7*s,8),r.cone("#3fbb66",t,3.15*s,e,1*s,1.5*s,8,.4),r.cone("#57cf74",t,3.9*s,e,.66*s,1.1*s,8);else{let a=i===2?["#ff8fb6","#ffa9c8","#ff77a4"]:["#46b64f","#62c95a","#36a548"];r.ball(a[0],t,2.4*s,e,1.15*s,1),r.ball(a[1],t+.5*s,3.05*s,e+.2*s,.75*s,0),r.ball(a[2],t-.6*s,2.75*s,e-.3*s,.68*s,0)}Ye(t,e,.7,.7,3.8*s,0,!1),fa([new Nt(r.geometry(),ha())],t,e,2.5*s,2.5*s,0,4.4*s),n.add(t+.4,e+.4,3.6*s,3.6*s)}function Hv(n,t){let e={};Ye(-13,-27.6,7,3,3.2),e.bus=$n[$n.length-1],Ye(13.2,-27.6,6.9,3,3.3),e.pemadam=$n[$n.length-1];let i=-26.5,s=26.5;return Ye(i+.2,s,5.2,3.2,3.4),e.ekskavator=$n[$n.length-1],n.cone("#c98d52",i+1.2,.7,s-3,1.5,1.4,9),Ye(i+1.2,s-3,2.2,2.2,1.3),e}function Wv(n,t){let e=(i,s,r,a,o)=>{n.box(o,i,a/2,s,r,a,2.4,.12,0,.18),n.box("#fff",i,a+.015,s,r-.7,.03,1.7,0),Ye(i,s,r,2.4,a,0,!1),t.add(i+.3,s+.3,r+1.4,3.8)};e(3.6,-9.4,2.2,.45,"#35b4ff"),e(5.8,-9.4,2.2,.9,"#7ed957"),e(8.2,-9.4,2.6,1.35,"#ff7aa8"),e(-8,8,2.4,.45,"#ffb347"),[[-9.6,5.4,"#c99cf5"],[3,-6.4,"#ffd23f"]].forEach(([i,s,r])=>{n.cyl(r,i,.18,s,.9,1,.36,12),Ye(i,s,1.5,1.5,.36,0,!1)})}function Xv(n,t){n.cyl("#e9eef7",-8,.35,-7.5,2.3,2.5,.7,16),n.cyl("#5ecbf5",-8,.72,-7.5,1.95,1.95,.06,16),n.torus("#fff",-8,.72,-7.5,2.15,.16,Math.PI/2,0,Math.PI*2,16),n.cyl("#e9eef7",-8,1.3,-7.5,.3,.45,1.2,8),n.cyl("#e9eef7",-8,1.95,-7.5,.95,.55,.3,12),n.ball("#9fe3ff",-8,2.4,-7.5,.42,1,1.4),Ye(-8,-7.5,4.4,4.4,.8,0,!1),t.add(-8,-7.5,6.4,6.4)}function qv(n){let{x:t,z:e,half:i}=da,s=new Ct,r={"-3.5":new Ct,"3.5":new Ct},a=up();for(let l of[-3.5,3.5]){let c=r[l];c.box("#2f9bff",t+l,1.9,e,.8,3.8,i*2,.2,0,.2);for(let u=-2;u<=2;u+=2)c.box("#fff",t+l,2.2,e+u*1.2,.9,1.3,.6,.15);Ye(t+l,e,.8,i*2,3.8,0,!1);for(let u=0;u<4;u++)c.cyl(u%2?"#ff6b9d":"#ffd23f",t+l*.84,.6+u*.55,e,.32,.32,.5,9)}s.box("#fff",t,4.15,e,8,.7,i*2+.4,.28),s.box("#2f9bff",t,4.55,e,7,.25,i*2-.6,.1);for(let l=0;l<7;l++)s.ball(l%2?"#fff":"#cdeeff",t-2.8+l*.93,4.95,e+(l%3-1)*.7,.5+l%3*.16,0);for(let l=0;l<9;l++)s.box(l%2?"#35b4ff":"#bfe9ff",t-2.8+l*.7,3.45,e,.3,.7,.12,0);for(let l=-2;l<=2;l+=2)s.box("#fffbe0",t,3.77,e+l*1.1,5.6,.08,.7,0);a.add(4,t,5.2,e+i+.25,2,0),a.add(4,t,5.2,e-i-.25,2,Math.PI);let o=a.mesh(n);o.material.transparent=!0,fa([new Nt(s.geometry(),ha()),o],t,e,8,i*2+.6,3.3,6.2);for(let l of[-3.5,3.5])fa([new Nt(r[l].geometry(),ha())],t+l,e,1.3,i*2,0,3.4)}function jv(n,t,e){n.box("#8c7ae6",26.6,1.8,26.6,5.6,3.6,5.6,.3,0,.2),n.box("#5b48bd",26.6,3.8,26.6,6.2,.45,6.2,.18),n.box("#fff",26.6-2.85,1.45,26.6,.12,2.9,3.9,0);for(let r=0;r<6;r++)n.box("#c9d3e6",26.6-2.93,.35+r*.43,26.6,.06,.36,3.5,0);e.add(5,26.6-2.98,3.5,26.6,1.4,-Math.PI/2),Ye(26.6,26.6,5.8,5.8,4.1),t.add(26.6+.6,26.6+.6,9,9);for(let r=0;r<3;r++)n.torus("#2b3346",21.8,.24+r*.36,28.6,.5,.2,Math.PI/2);Ye(21.8,28.6,1.3,1.3,1.1,0,!1)}function Yv(n,t,e){let{x:i,z:s}=gi;n.cyl("#c6cfe0",i,.1,s,5.6,5.9,.2,24),n.cyl("#8b96ad",i,.21,s,4.2,4.2,.04,24),n.cyl("#ffd23f",i,.235,s,3.1,3.1,.03,24),n.cyl("#6c7791",i,.255,s,2.5,2.5,.02,24);for(let l=0;l<8;l++){let c=l*Math.PI/4;n.ball(l%2?"#ff5a4f":"#fff6a8",i+Math.cos(c)*4.9,.3,s+Math.sin(c)*4.9,.22,0)}let r=i-3.6,a=s-3,o=new Ct;for(let l=0;l<6;l++){let c=l%2?"#fff":"#ff5a4f",u=.9+l*1.7;for(let[h,f]of[[-.6,-.6],[.6,-.6],[-.6,.6],[.6,.6]])o.box(c,r+h,u,a+f,.24,1.7,.24,0);o.box(c,r,u+.85,a,1.5,.16,1.5,0),o.rbox(c,r,u,a+.62,.1,2,.1,0,0,0,l%2?.65:-.65)}o.box("#ffd23f",r,11.3,a,1.9,.4,1.9,.12),o.ball("#ff5a4f",r,11.9,a,.38,1),o.rbox("#c6cfe0",r+1.6,6,a+1.3,3,.2,.5,0,0,-.7,0),Ye(r,a,1.8,1.8,11.5,0,!1),fa([new Nt(o.geometry(),ha())],r+.4,a+.3,3,2.6,0,12.3);for(let l of[6.6])n.cyl("#8a5a32",l,1,s+4.5,.15,.15,2,6),e.add(6,l,2.6,s+4.5,1.8,0),Ye(l,s+4.5,.5,.5,3,0,!1);t.add(i+1,s+.5,8,8,.29)}function Zv(n){let t=new ve;for(let e of["position","normal","color"]){let i=n[0].attributes[e],s=new i.array.constructor(n.reduce((a,o)=>a+o.attributes[e].array.length,0)),r=0;for(let a of n)s.set(a.attributes[e].array,r),r+=a.attributes[e].array.length;t.setAttribute(e,new i.constructor(s,i.itemSize,i.normalized))}return t.computeBoundingSphere(),t}function hp(n,t){let e=eh(n,t),i;do i=e.next();while(!i.done);return i.value}function*eh(n,t){$n=[],Ku=[],mi=[],bs=new Ct;let e=new Ct,i=th(),s=up(),r=new oe;op(e,"#ffe3a1",33.8,3,-1.6,-.05,"#e9b869"),op(e,"#8ed65c",32.6,2.2,-.1,0,"#6cb845"),yield;for(let G=0;G<70;G++){let Q=G*37.7%60-30,at=(G*23.3+G*G*1.7)%60-30,rt=1.4+G%4*.6;e.cyl(G%2?"#9ee06a":"#82cd52",Q,.002+G%5*.001,at,rt,rt,.01,7)}let a=Bv();Gl(e,"#dcd6cc",a,-4.4,4.4,.02),Gl(e,"#6d7890",a,-3,3,.035),Gl(e,"#fff",a,2.68,2.86,.045),Gl(e,"#fff",a,-2.86,-2.68,.045);for(let G=-9;G<=9;G+=3)for(let Q of[-Ss,Ss])e.box("#ffe066",G,.048,Q,1.4,.012,.22,0),e.box("#ffe066",Q,.048,G,.22,.012,1.4,0);for(let G=0;G<4;G++)for(let Q=1;Q<6;Q+=2){let at=(G+Q/6)*Math.PI/2,rt=Ss-ts,At=[rt,-rt,-rt,rt][G],Jt=[rt,rt,-rt,-rt][G];e.box("#ffe066",At+Math.cos(at)*ts,.048,Jt+Math.sin(at)*ts,.22,.012,1.2,0,-at)}for(let G=-2;G<=2;G++)e.box("#fff",0,.05,17+G*1.12,3.4,.014,.55,0);e.box("#f3d9a4",0,.02,0,2.6,.016,28,0),e.box("#f3d9a4",0,.025,1,28,.016,2.6,0),e.cyl("#f3d9a4",0,.03,1,3.2,3.2,.016,20),e.box("#f3d9a4",0,.02,-21.3,3.2,.016,2,0),e.box("#b9c3d8",4.2,.04,6,4.2,.016,5.6,0);for(let G of[2.3,6.1])e.box("#fff",G,.052,6,.18,.012,5,0);s.add(5,8.2,2.3,3.5,1.5,-.3),e.cyl("#8a5a32",8.2,.8,3.45,.12,.12,1.6,6),Ye(8.2,3.45,.4,.4,2,0,!1);let o=[[-26,-16,1,"#ffd36b","#e8575f",4.4,null],[-26,-5,1,"#8fd3f4","#2f80ed",3.6,0],[-26,6,1,"#ffb3c6","#a45cf0",4.6,7],[-26,16.2,1,"#b8e986","#2e9e57",3.4,2],[26,-16,3,"#c9b3ff","#6c4fd1",3.6,1],[26,-5,3,"#ffcf9e","#e2673a",4.6,null],[26,6.5,3,"#9ee8d0","#12998a",3.5,3],[26,16.4,3,"#fff1a8","#f08c2b",4.4,null],[-15.5,27,2,"#ff9d8a","#c9405a",3.6,0],[-5,27,2,"#a9dcff","#4466cc",4.4,null],[5.5,27,2,"#ffe08a","#e8364f",3.5,1],[15.5,27,2,"#d5f0a0","#c46b2e",4.5,null]];yield;for(let G of o)Vv(e,i,s,...G),yield;let l=Gv();yield;let c=Hv(e,i);Wv(e,i),Xv(e,i),qv(l),jv(e,i,s),Yv(e,i,s),yield,[[-11.3,-12,0],[11.6,-3.4,1],[-11.5,11.5,2],[11.5,11.5,0],[-11.5,2,1],[11.5,-13,2]].forEach(([G,Q,at])=>lp(i,G,Q,at)),[[-27.5,-27.5,0],[27.5,-27.5,0],[22.5,-27.5,1],[-22,-28,1],[-31,.5,1],[31,.5,2],[28.5,-22.5,1],[-28.5,-22,2],[-31,11.2,0],[0,31,2],[-10.3,31,1],[10.5,31,0]].forEach(([G,Q,at])=>lp(i,G,Q,at,.95)),yield;for(let G=0;G<90;G++){let Q=G*2.39996,at=4.5+G*7.31%9,rt=Math.cos(Q)*at,At=Math.sin(Q)*at;Math.abs(rt)<2.2||Math.abs(At-1)<2.2||rt>1.6&&rt<7&&At>2.5&&At<10||rt>2&&rt<11&&At<-7.5||rt<-5&&At<-4||(bs.cyl("#3fa34d",rt,.2,At,.03,.03,.4,4),bs.ball(["#ff6b9d","#fff","#ffd21f","#c99cf5","#ff8c4b"][G%5],rt,.45,At,.17,0,.7))}for(let[G,Q]of[[-3,12.6],[3,12.6],[-12.5,-3],[12.6,3.8],[-3,-13],[3.2,-13]])e.ball("#43b04f",G,.25,Q,.65,0,.8),e.ball("#5cc75c",G+.55,.18,Q+.15,.45,0,.8);let u=new Ct,h;for(let[G,Q]of[[-12.6,-12.6],[12.6,12.6],[-12.6,12.6],[12.6,-7],[21.6,-13.4],[-21.6,8.6],[-21.6,-13.4],[21.6,9.1],[-8.2,21.6],[8.7,21.6]]){let at=G===-8.2?u:e;at.cyl("#5a6580",G,1.5,Q,.1,.14,3,6),at.box("#ffcf3f",G,3.1,Q,.55,.2,.55,.08),at.ball("#fff6c0",G,3.35,Q,.3,0),Ye(G,Q,.35,.35,3.4,0,!1),at===u&&(h=$n[$n.length-1]),i.add(G+.2,Q+.2,1.2,1.2)}yield;let f={UT:new Ct,UB:new Ct,B:new Ct};for(let G=-30;G<=30;G+=2.5)for(let[Q,at,rt]of[[G,-Jn,0],[G,Jn,0],[-Jn,G,1],[Jn,G,1]]){let At=at===-Jn&&!rt,Jt=Q===-Jn&&rt,It=At&&G>=15&&G<=22.5?f.UT:At&&G>=-25&&G<=-17.5?f.UB:Jt&&G>=-15&&G<=-7.5?f.B:null;(It&&G!==15&&G!==-25&&G!==-15?It:e).box("#fff",Q,.38,at,.26,.76,.26,0),(It||e).box("#fff",Q+(rt?0:1.25),.5,at+(rt?1.25:0),rt?.1:2.5,.14,rt?2.5:.1,0)}for(let[G,Q,at,rt]of[[f.UT,20,-Jn,0],[f.UB,-20,-Jn,0],[f.B,-Jn,-10,1]])for(let At=0;At<10;At++){let Jt=-2.25+At*.5;G.box(At%2?"#fff":"#ff5a4f",Q+(rt?0:Jt),1,at+(rt?Jt:0),rt?.22:.5,.34,rt?.5:.22,0)}for(let G of[-1,1])for(let Q of[-1,1])e.box("#fff",G*31.9,.38,Q*31.9,.3,.76,.3,0);for(let[G,Q,at]of[[-70,40,1],[84,-14,1.4],[56,26,.9]])e.cyl("#ffe3a1",G,-.6,Q,6*at,7*at,1.2,10),e.cone("#5cc75c",G,2*at,Q,3.4*at,4.4*at,8),e.cone("#46b64f",G+3*at,1.3*at,Q+at,2*at,2.8*at,7);for(let[G,Q,at]of[[0,-40,"#e8364f"],[44,2,"#2f80ed"],[-46,18,"#ff8c2b"]])e.box(at,G,-.3,Q,4,1,1.7,.45),e.box("#fff",G,.5,Q,1.6,.7,1.2,.2),e.cyl("#8a5a32",G+.6,1.6,Q,.08,.08,2.4,5),e.tri("#fff",[G+.65,2.8,Q],[G+.65,1.1,Q],[G+2,1.2,Q]),e.tri("#fff",[G+.65,1.1,Q],[G+.65,2.8,Q],[G+2,1.2,Q]);yield;let d=new Nt(e.geometry(),t);yield;let p=new Nt(u.geometry(),t);r.add(p),r.add(d,i.mesh(n),s.mesh(l));let v=mi.map(G=>{let Q=new oe;return Q.add(G.parts[0]),r.add(Q),G.parts.length>1&&r.add(...G.parts.slice(1)),Q}),m=new Nt(bs.geometry(),t),g={};for(let G in f)g[G]=new Nt(f[G].geometry(),t),r.add(g[G]);r.add(m),yield;let _=new Nt(Zv(mi.map(G=>G.parts[0].geometry)),t);r.add(_);let E=mi.map(G=>G.parts[0].geometry.attributes.position.count),b=E.reduce((G,Q)=>G+Q,0),C=new cn(new(b>65535?Uint32Array:Uint16Array)(b),1),A=mi.map(()=>!1);_.geometry.setIndex(C),_.geometry.setDrawRange(0,0),_.visible=!1,yield;let x=new Nt(new Xn(600,600),new je({color:"#38bdea"}));x.rotation.x=-Math.PI/2,x.position.y=-.9,r.add(x);let T=new Ct;T.box("#fff",0,0,0,2.2,.08,.35,0);let N=new qe(T.geometry(),new xe({color:"#e8fbff"}),70),R=new he,F=[];for(let G=0;G<70;G++){let Q=G%4,at=G*17.3%72-36,rt=34.6+G%3*(G%7)*1.4;F.push(Q<2?[at,Q?rt:-rt,0]:[Q===2?rt:-rt,at,Math.PI/2])}r.add(N),N.frustumCulled=!1;let L=new Ct;L.box("#fff",0,0,0,5,1.8,3,.8),L.box("#fff",1.2,1.1,0,2.6,1.8,2.4,.8),L.box("#f4fbff",-2.4,-.1,.4,2.4,1.4,2.2,.6);let k=new qe(L.geometry(),new je({vertexColors:!0,emissive:"#6d8496",fog:!1}),11),O=[];for(let G=0;G<11;G++)O.push([G*41%130-65,20+G*5%11,-62+G*29%124,.8+G%3*.35]);r.add(k),k.frustumCulled=!1;let H=0,Z=G=>{H+=G;for(let Q=0;Q<11;Q++){let at=O[Q];at[0]+=G*(.5+Q%3*.2),at[0]>75&&(at[0]=-75),R.position.set(at[0],at[1],at[2]),R.scale.setScalar(at[3]),R.rotation.set(0,0,0),R.updateMatrix(),k.setMatrixAt(Q,R.matrix)}k.instanceMatrix.needsUpdate=!0;for(let Q=0;Q<70;Q++){let at=F[Q],rt=.35+.65*Math.abs(Math.sin(H*.8+Q*1.7));R.position.set(at[0],-.86,at[1]),R.rotation.set(0,at[2],0),R.scale.set(rt,1,rt),R.updateMatrix(),N.setMatrixAt(Q,R.matrix)}N.instanceMatrix.needsUpdate=!0};Z(0);let z=new Li(260,20,12),J=z.attributes.position,X=[],K=new Pt("#3f9fef"),dt=new Pt("#cdefff"),ut=new Pt;for(let G=0;G<J.count;G++)ut.copy(dt).lerp(K,Math.min(1,Math.max(0,J.getY(G)/150))),X.push(ut.r,ut.g,ut.b);z.setAttribute("color",new Xt(X,3));let qt=new Nt(z,new xe({vertexColors:!0,side:Ue,fog:!1,transparent:!0,depthWrite:!1}));return qt.renderOrder=-1,qt.frustumCulled=!1,Ye(gi.x,gi.z,3.4,3.4,9),{group:r,sky:qt,tick:Z,solids:$n,eaves:Ku,faders:mi,parkir:c,gerbang:g,jauh:(G,Q,at)=>{m.visible=!G;let rt=!1;for(let Jt=0;Jt<mi.length;Jt++){let It=mi[Jt],re=Math.hypot(Math.max(It.x0-Q,0,Q-It.x1),Math.max(It.z0-at,0,at-It.z1)),fe=G||re>(A[Jt]?14:17);fe!==A[Jt]&&(A[Jt]=fe,v[Jt].visible=!fe,rt=!0)}if(!rt)return;let At=0;for(let Jt=0,It=0;Jt<mi.length;It+=E[Jt++])if(A[Jt])for(let re=0;re<E[Jt];re++)C.array[At++]=It+re;C.needsUpdate=!0,_.geometry.setDrawRange(0,At),_.visible=At>0},awan:G=>{k.position.y=G},tiang:G=>{p.visible=G,h.mati=!G}}}var y={renderer:null,lost:!1,built:!1,running:!1,paused:!1,hooks:null,el:null,ui:{},scene:null,camera:null,kid:null,rocket:null,blobs:null,parts:null,arrows:null,ghost:null,space:null,lambert:null,lembut:null,zona:null,reduced:!1,modus:null};function fp(n){y.modus=n}var M={},I={x:0,y:0,z:0,vx:0,vy:0,vz:0,yaw:0,grounded:!0},Be={x:0,z:0,heading:0,speed:0,spin:0,roll:0,pitch:0,steer:0},ht={lihat:null,ox:0,oz:0,gx:0,gz:0,rate:0,yaw:Math.PI,pitch:.42,dist:9,tx:0,ty:1.3,tz:12},Ut={x:0,y:0,jx:0,jy:0,keys:new Set,joyId:null,ax:0,ay:0,ox:0,oy:0};function dp(){Object.assign(M,{t:0,got:0,stars:[],drove:!1,launched:!1,goal:"",ingat:{},coyote:0,jumpBuf:0,idle:0,play:0,nextBreak:600,walk:0,wave:2.2,step:0,sayT:0,sayPri:0,queue:null,hello:null,hint:"",hintSay:"",drivenFrom:0,moved:!1,tapped:!1,demo:0,tapUntil:0,emit:0,bumpAt:0,honkAt:0,nearCarTold:!1,nearPadTold:""}),pa()}function pa(){let n=y.zona,t=n.mulai;Object.assign(M,{mode:"walk",kend:null,dalamMisi:!1,action:"jump",actLock:0,squash:0,safeX:n.fisika.aman.x,safeZ:n.fisika.aman.z,saw:n.sapaan.map(()=>!1),splashT:0,left:null,rk:null,cut:!1,dekat:null}),Object.assign(I,{x:t.x,y:0,z:t.z,vx:0,vy:0,vz:0,yaw:t.yaw,grounded:!0});for(let e of n.kendaraan)ws(e);Object.assign(ht,{rate:0,yaw:Math.PI,pitch:.42,dist:9,tx:I.x,ty:1.3,tz:I.z})}function ws(n){Object.assign(n.st,{x:n.rumah.x,z:n.rumah.z,heading:n.rumah.h,speed:0,spin:0,roll:0,pitch:0,steer:0}),n.kotak&&(n.kotak.mati=!1)}function cr(){let n=new Set,t=e=>{if(!e.userData.inti){n.add(e);for(let i of["map","alphaMap","emissiveMap"])e[i]&&!e[i].userData.inti&&n.add(e[i])}};return{pakai(e){return n.add(e),e},pohon(e){return e.traverse(i=>{if(!i.userData.inti){if(i.geometry&&n.add(i.geometry),i.material)for(let s of[].concat(i.material))t(s);i.isInstancedMesh&&n.add(i)}}),e},lepas(){for(let e of n)e.dispose();n.clear()},get jumlah(){return n.size}}}var an=Math.PI,Kn=an*2,Zt=(n,t,e)=>n<t?t:n>e?e:n,Ze=n=>Math.atan2(Math.sin(n),Math.cos(n)),Pe=(n,t)=>1-Math.exp(-n*t),As=n=>(n=Zt(n,0,1),n*n*(3-2*n)),Qn=["Satu","Dua","Tiga","Empat","Lima","Enam","Tujuh","Delapan","Sembilan","Sepuluh"];function pp(n,t=.55){let e=document.createElement("canvas");e.width=e.height=64;let i=e.getContext("2d"),s=i.createRadialGradient(32,32,32*t,32,32,32);return s.addColorStop(0,"rgba(10,30,50,1)"),s.addColorStop(1,"rgba(10,30,50,0)"),i.fillStyle=s,i.fillRect(0,0,64,64),new n(e)}var we={nx:0,nz:0,x:0,z:0,n:!1};function nh(n,t,e,i){if(i.mati)return!1;let s=Zt(n,i.x0,i.x1),r=Zt(t,i.z0,i.z1),a=n-s,o=t-r,l=a*a+o*o;if(l>=e*e)return!1;if(l>1e-8)l=Math.sqrt(l),we.nx=a/l,we.nz=o/l,we.x=s+we.nx*e,we.z=r+we.nz*e;else{let c=n-i.x0,u=i.x1-n,h=t-i.z0,f=i.z1-t,d=Math.min(c,u,h,f);we.nx=d===c?-1:d===u?1:0,we.nz=we.nx?0:d===h?-1:1,we.x=we.nx?we.nx<0?i.x0-e:i.x1+e:n,we.z=we.nz?we.nz<0?i.z0-e:i.z1+e:t}return!0}var ur=4,Hl=3,Jv=[];function Wl(n){let t=new Map;for(let e of n)for(let i=Math.floor((e.x0-Hl)/ur);i<=Math.floor((e.x1+Hl)/ur);i++)for(let s=Math.floor((e.z0-Hl)/ur);s<=Math.floor((e.z1+Hl)/ur);s++){let r=i*4096+s,a=t.get(r);a||t.set(r,a=[]),a.push(e)}return(e,i)=>t.get(Math.floor(e/ur)*4096+Math.floor(i/ur))||Jv}var ma=(n,t)=>y.zona.sel(n,t);function En(n,t,e){let i=y.zona.tanah(n,t);for(let s of ma(n,t))!s.mati&&s.y1>i&&s.y0===0&&s.y1<=e+.55&&n>s.x0-.3&&n<s.x1+.3&&t>s.z0-.3&&t<s.z1+.3&&(i=s.y1);return i}function es(n,t,e=0){let i=y.zona.darat;if(i)for(let s=0;s<i.length;s++){let r=i[s];if(n>=r.x0+e&&n<=r.x1-e&&t>=r.z0+e&&t<=r.z1-e)return!0}return!1}function ih(n,t,e,i,s){if(!es(n,t,i)&&!es(e.x,e.z,i))return!1;let a=(o,l)=>es(o,l,i)||Math.abs(o)<=s&&Math.abs(l)<=s;return a(e.x,e.z)||(a(e.x,t)?e.z=t:a(n,e.z)?e.x=n:(e.x=n,e.z=t)),!0}function mp(n,t,e,i,s){let r=y.zona.corong;if(r)for(let a=0;a<r.length;a++){let o=r[a],l=o.z1-o.z0>o.x1-o.x0,c=l?(o.x0+o.x1)/2:(o.z0+o.z1)/2,u=(l?n.x:n.z)-c,h=l?n.z:n.x,f=l?o.z0:o.x0,d=l?o.z1:o.x1,p=l?e:t;if(Math.abs(u)>6.5||h<f-9||h>d+9||Math.abs(p)<.5||h<f+4&&p<0||h>d&&p>0)continue;let v=Math.abs(u)-.8;if(v>0){let m=Math.sign(u)*Math.min(v,(2+Math.abs(i)*.8)*s);l?n.x-=m:n.z-=m}return!0}return!1}function ga(n,t){let e=y.zona.fisika.lowong;if((Math.abs(n)>e||Math.abs(t)>e)&&!es(n,t,.55))return!1;for(let i of ma(n,t))if(!i.mati&&i.y0<1.5&&i.y1>.5&&n>i.x0-.55&&n<i.x1+.55&&t>i.z0-.55&&t<i.z1+.55)return!1;return!0}function Ts(n,t,e){let i=new qe(n,t,e),s=new he,r=new Array(e).fill(!1),a=new Pt;i.instanceMatrix.setUsage(Tn),i.frustumCulled=!1,s.rotation.order="YXZ";let o=0,l=(c,u,h,f,d,p,v,m)=>{s.position.set(u,h,f),s.rotation.set(v,d,m),s.scale.setScalar(p),s.updateMatrix(),i.setMatrixAt(c,s.matrix),i.instanceMatrix.needsUpdate=!0};for(let c=0;c<e;c++)l(c,0,-9,0,0,0,0,0);return i.visible=!1,{mesh:i,ambil(){let c=r.indexOf(!1);return c>=0&&(r[c]=!0,o++,i.visible=!0),c},taruh(c,u,h,f,d=0,p=1,v=0,m=0){l(c,u,h,f,d,p,v,m)},warna(c,u){i.setColorAt(c,a.set(u)),i.instanceColor.needsUpdate=!0},lepas(c){r[c]&&(r[c]=!1,l(c,0,-9,0,0,0,0,0),--o||(i.visible=!1))},kosong(){for(let c=0;c<e;c++)this.lepas(c)}}}var gp=0,Rn=null;function Ae(n,t,e="sine",i=.15,s=0,r=0){if(!y.hooks||y.hooks.muted())return;let a=y.hooks.audio();if(!a)return;let o=a.currentTime+r,l=a.createOscillator(),c=a.createGain();l.type=e,l.frequency.setValueAtTime(n,o),s&&l.frequency.exponentialRampToValueAtTime(s,o+t),c.gain.setValueAtTime(i,o),c.gain.exponentialRampToValueAtTime(.001,o+t),l.connect(c),c.connect(a.destination),l.start(o),l.stop(o+t+.02)}function Xl(n,t){if(!Rn){if(!n||y.hooks.muted())return;let e=y.hooks.audio();if(!e)return;let i=e.createOscillator(),s=e.createBiquadFilter(),r=e.createGain();i.type="sawtooth",s.type="lowpass",s.frequency.value=320,r.gain.value=0,i.connect(s),s.connect(r),r.connect(e.destination),i.start(),Rn={o:i,g:r,a:e}}Rn.g.gain.setTargetAtTime(y.hooks.muted()?0:n,Rn.a.currentTime,.08),Rn.o.frequency.setTargetAtTime(55+t*7,Rn.a.currentTime,.1)}function Ni(){if(Rn){try{Rn.g.gain.value=0,Rn.o.stop(),Rn.o.disconnect(),Rn.g.disconnect()}catch{}Rn=null}}function Ft(n,t,e=2,i){if(M.sayT>0&&(e<M.sayPri||e===M.sayPri&&e===2)){(!M.queue||e>=M.queue.pri)&&(M.queue={text:n,short:t,pri:e,done:i});return}xi(n,t,e,i)}function xi(n,t,e,i){let s=++gp;M.sayT=y.hooks.muted()?1:Math.min(7,.7+n.length*.07),M.sayPri=e,e>=2&&(M.hintSay=n),t&&(M.hint=t,M.hintSay=n,y.ui.sayText.textContent=t,y.ui.say.classList.remove("pop"),y.ui.say.offsetWidth,y.ui.say.classList.add("pop")),y.hooks.say(n,!1,()=>{s===gp&&(M.sayT=Math.min(M.sayT,.25),i&&i())})}var ql=(n,t)=>{M.sayT<=0&&Ft(n,t,1)};var Le=n=>`<svg viewBox="0 0 64 64" aria-hidden="true">${n}</svg>`,xp='<path d="M6 44v-9c0-3 2-5 5-5l6-10c1-2 3-3 5-3h18c2 0 4 1 5 3l6 10c4 0 7 2 7 6v8c0 2-1 3-3 3H9c-2 0-3-1-3-3Z" fill="#e8303f"/><path d="M19 29l5-8h15l6 8Z" fill="#cdeeff"/><g fill="#233"><circle cx="18" cy="47" r="7"/><circle cx="46" cy="47" r="7"/></g><g fill="#fff"><circle cx="18" cy="47" r="3"/><circle cx="46" cy="47" r="3"/></g>',_p='<path d="M32 4c11 9 13 22 11 40H21C19 26 21 13 32 4Z" fill="#fff" stroke="#3b4a7a" stroke-width="3"/><circle cx="32" cy="24" r="6" fill="#35b4ff"/><path d="M21 30L10 50l12-5ZM43 30l11 20-12-5Z" fill="#e8303f"/><path d="M24 46h16l-8 16Z" fill="#ff9a1f"/>',$v='<rect x="6" y="14" width="52" height="32" rx="8" fill="#ffc928"/><g fill="#cdeeff"><rect x="11" y="20" width="11" height="12" rx="2"/><rect x="26" y="20" width="11" height="12" rx="2"/><rect x="41" y="20" width="12" height="12" rx="2"/></g><path d="M6 37h52" stroke="#e8364f" stroke-width="4"/><g fill="#233"><circle cx="18" cy="48" r="7"/><circle cx="46" cy="48" r="7"/></g><g fill="#fff"><circle cx="18" cy="48" r="3"/><circle cx="46" cy="48" r="3"/></g>',Kv='<path d="M6 24h34v22H6Z" fill="#e5333f"/><path d="M40 20h12l7 12v14H40Z" fill="#e5333f"/><path d="M44 24h7l5 9H44Z" fill="#cdeeff"/><path d="M8 17h32M10 12h32M14 12v5M22 12v5M30 12v5" stroke="#8b96ad" stroke-width="3"/><g fill="#233"><circle cx="17" cy="47" r="7"/><circle cx="47" cy="47" r="7"/></g><g fill="#fff"><circle cx="17" cy="47" r="3"/><circle cx="47" cy="47" r="3"/></g>',Qv='<rect x="8" y="44" width="40" height="13" rx="6" fill="#39415a"/><path d="M12 28h24v16H12Z" fill="#ffb400"/><path d="M14 14h16v14H14Z" fill="#ffb400"/><path d="M17 17h10v9H17Z" fill="#cdeeff"/><path d="M34 34L47 12l9 24" stroke="#ffc928" stroke-width="6" fill="none" stroke-linejoin="round"/><path d="M48 34h14l-4 12H48Z" fill="#7a8399"/>',tM='<rect x="20" y="4" width="24" height="48" rx="10" fill="#39415a"/><rect x="29" y="52" width="6" height="10" fill="#8b96ad"/><circle cx="32" cy="15" r="7" fill="#e8364f"/><circle cx="32" cy="29" r="7" fill="#ffd21f"/><circle cx="32" cy="43" r="7" fill="#3fbb66"/>',vp=["bus","pemadam","ekskavator","lampu"],eM='<path d="M10 46l8-24 18-10 18 14 2 22-22 8Z" fill="#b9bfd4" stroke="#4a5270" stroke-width="4" stroke-linejoin="round"/><circle cx="28" cy="30" r="5" fill="#8c93ad"/><circle cx="42" cy="42" r="4" fill="#8c93ad"/>',nM='<circle cx="47" cy="15" r="10" fill="#ffd21f"/><path d="M6 24h40l10 26H16Z" fill="#2457c5" stroke="#fff" stroke-width="3"/><path d="M20 24l10 26M33 24l10 26M11 37h40" stroke="#bfe9ff" stroke-width="3"/><path d="M30 50v10M20 60h22" stroke="#39415a" stroke-width="5"/>',sh={bulan:Le('<circle cx="32" cy="32" r="30" fill="#2a2150"/><circle cx="32" cy="32" r="22" fill="#e6e8f2"/><circle cx="24" cy="24" r="6" fill="#b5bbd0"/><circle cx="40" cy="37" r="8" fill="#b5bbd0"/><circle cx="25" cy="43" r="3.5" fill="#b5bbd0"/><circle cx="10" cy="14" r="2" fill="#fff6d0"/><circle cx="54" cy="52" r="2" fill="#fff6d0"/>'),kota:Le('<circle cx="32" cy="32" r="30" fill="#bfeaff"/><path d="M13 31L32 13l19 18Z" fill="#e8364f"/><path d="M18 30h28v21H18Z" fill="#ffd36b"/><path d="M28 38h9v13h-9Z" fill="#2457c5"/><path d="M6 50h52c-6 8-15 12-26 12S12 58 6 50Z" fill="#7ed957"/>')},yp='<path d="M6 36q0-10 16-10h24q12 0 12 8t-12 8H22Q6 42 6 36Z" fill="#ffcb2e" stroke="#7a5300" stroke-width="3"/><path d="M24 36l-6 22h12l14-22Z" fill="#ff4b55"/><path d="M8 30L4 12h10l10 16Z" fill="#ff4b55"/><circle cx="42" cy="32" r="4" fill="#2b2238"/><path d="M60 22v26" stroke="#39415a" stroke-width="4" stroke-linecap="round"/>',Ui={terbang:Le(yp),naik:Le('<path d="M32 3l24 26H42v18H22V29H8Z" fill="#2457c5" stroke="#fff" stroke-width="3" stroke-linejoin="round"/><path d="M16 60a7 7 0 0 1 2-13 9 9 0 0 1 16-2 8 8 0 0 1 13 5 6 6 0 0 1-1 10Z" fill="#fff"/>'),hewan:Le('<circle cx="32" cy="32" r="30" fill="#bfeaff"/><g transform="translate(2 -6) scale(.92)">'+yp+'</g><g fill="#8a5a32"><ellipse cx="32" cy="55" rx="7" ry="5"/><circle cx="23" cy="49" r="3"/><circle cx="29" cy="46" r="3"/><circle cx="35" cy="46" r="3"/><circle cx="41" cy="49" r="3"/></g>'),batu:Le(eM),panel:Le(nM),bus:Le($v),pemadam:Le(Kv),ekskavator:Le(Qv),lampu:Le(tM),main:Le('<circle cx="32" cy="32" r="30" fill="#2457c5"/><path d="M25 18l22 14-22 14Z" fill="#fff"/>'),honk:Le('<path d="M8 25h12l20-14v42L20 39H8Z" fill="#7a3fc0"/><path d="M47 22q8 10 0 20M53 14q15 18 0 36" stroke="#7a3fc0" stroke-width="5" fill="none" stroke-linecap="round"/>'),semprot:Le('<path d="M32 4C22 22 14 32 14 42a18 18 0 0 0 36 0C50 32 42 22 32 4Z" fill="#2f9bff"/><path d="M23 42q1 9 9 11" stroke="#fff" stroke-width="5" fill="none" stroke-linecap="round"/>'),angkat:Le('<rect x="16" y="30" width="32" height="28" rx="6" fill="#ffc928" stroke="#7a5300" stroke-width="3"/><path d="M32 2l13 15h-8v10H27V17h-8Z" fill="#2457c5"/>'),jump:Le('<path d="M32 4l15 17H39v11H25V21H17Z" fill="#2457c5"/><circle cx="32" cy="42" r="7" fill="#ff8c1f"/><path d="M22 60q10-16 20 0" stroke="#2457c5" stroke-width="6" fill="none" stroke-linecap="round"/><path d="M8 58h10M46 58h10" stroke="#2457c5" stroke-width="4" stroke-linecap="round"/>'),enter:Le(xp+'<path d="M32 16L23 6h6V0h6v6h6Z" fill="#2457c5"/>'),exit:Le('<g transform="translate(-6 8) scale(.8)">'+xp+'</g><circle cx="49" cy="10" r="8" fill="#ff8c1f"/><path d="M49 20v16M49 36l-7 12M49 36l8 12M40 28h18" stroke="#2457c5" stroke-width="5" fill="none" stroke-linecap="round"/>'),launch:Le(_p),rocket:Le(_p)};var Mp="zkea_kota";var bp=n=>Number.isInteger(n)&&n>=0&&n<=9999,Es,_i,ah;function rh(n){let t={};if(n&&typeof n=="object"&&!Array.isArray(n))for(let e of Object.keys(n))bp(n[e])&&e!=="__proto__"&&(t[e]=n[e]);return t}function jl(){_i={},ah=!0;try{let n=JSON.parse(localStorage.getItem(Mp));n&&typeof n=="object"&&!Array.isArray(n)&&(_i=n)}catch{}return typeof _i.v=="number"&&_i.v>1&&(ah=!1),Es={stiker:Array.isArray(_i.stiker)?_i.stiker.filter((n,t,e)=>bp(n)&&n<4&&e.indexOf(n)===t):[],misi:rh(_i.misi),bulan:rh(_i.bulan),jelajah:rh(_i.jelajah)},Es}var Cn=()=>Es||jl();function oh(){if(ah)try{localStorage.setItem(Mp,JSON.stringify({..._i,v:1,stiker:Es.stiker,misi:Es.misi,bulan:Es.bulan,jelajah:Es.jelajah}))}catch{}}function Sp(n,t){let e=Cn();e.misi[n]=Math.min(9999,(e.misi[n]||0)+1),t>=0&&t<4&&!e.stiker.includes(t)&&e.stiker.push(t),oh()}var xa=()=>window.matchMedia&&matchMedia("(hover:hover) and (pointer:fine)").matches;function Ap(n){let t=e=>n.querySelector(e);y.ui={stage:n,view:t("#kotaView"),stars:t("#kotaStars"),say:t("#kotaSay"),sayText:t("#kotaSayText"),joy:t("#kotaJoy"),knob:t("#kotaJoy i"),finger:t("#kotaFinger"),act:t("#kotaAct"),skip:t("#kotaSkip"),horn:t("#kotaHorn"),fade:t("#kotaFade"),big:t("#kotaBig"),stiker:t("#kotaStiker"),darat:t("#kotaDarat"),keluar:t("#kotaKeluar"),ronde:t("#kotaRonde"),pilih:t("#kotaPilih"),lampu:t("#kotaLampu")},Fi={misi:"",stiker:""}}function Yl(n,t){y.ui.stars.innerHTML=n,y.ui.stars.setAttribute("aria-label",t)}var wp={jump:"Lompat",enter:"Naik mobil",exit:"Turun dari mobil",launch:"Masuk roket",rocket:"Roket terbang",misi:"Main misi",honk:"Klakson",semprot:"Semprot air, tahan",angkat:"Angkat",terbang:"Naik pesawat",naik:"Tahan untuk naik"},Fi={misi:"",stiker:""},Tp=()=>{let n=Cn().jelajah;return n.terbang||n.cincin||n.hewan?2:y.modus?1:0};function lh(){y.zona.id==="kota"&&Tp()!==Fi.pesawat&&Rs(Cn().stiker);let n=y.ui,t=!(M.mode==="rocket"&&M.rk.canSkip);n.skip.hidden!==t&&(n.skip.hidden=t);let e=M.mode==="rocket"?"rocket":M.action,i=e==="misi"?D.ajak.ikon:e==="tahan"?D.st.ikon||"semprot":e,s=e==="misi"?"misi-"+i:i;n.act.dataset.k!==s&&(n.act.dataset.k=s,n.act.innerHTML=e==="misi"?Ui[i]+'<i class="kota-main" aria-hidden="true">'+Ui.main+"</i>":Ui[i],n.act.setAttribute("aria-label",e==="misi"?"Main misi":wp[i]||wp.jump))}function Rs(n,t){let e=Tp(),i=n.join()+":"+t+":"+e;if(Fi.stiker===i)return;let s=e===2&&Fi.pesawat===1;Fi.stiker=i,Fi.pesawat=e,y.ui.stiker.innerHTML=vp.map((r,a)=>`<span class="${n.includes(a)?"ada":""}${a===t?" baru":""}">${n.includes(a)?Ui[r]:""}</span>`).join("")+(e?`<span class="${e===2?"ada":""}${s?" baru":""}">${e===2?Ui.terbang:""}</span>`:""),y.ui.stiker.setAttribute("aria-label",`${n.length+(e===2)} dari ${e?5:4} stiker`)}function Ep(n,t){Fi.stiker="",y.ui.stiker.innerHTML=n,y.ui.stiker.setAttribute("aria-label",t)}function _a(n){let t=n?n.ronde+"/"+n.dari:"";Fi.misi!==t&&(Fi.misi=t,y.ui.stage.classList.toggle("misi",!!n),y.ui.keluar.hidden=!n,y.ui.ronde.hidden=!n,n&&(y.ui.ronde.innerHTML=Array.from({length:n.dari},(e,i)=>`<i class="${i<n.ronde?"isi":""}"></i>`).join(""),y.ui.ronde.setAttribute("aria-label",`Ronde ${n.ronde} dari ${n.dari}`)))}var iM=[[],[[2,2]],[[1,1],[3,3]],[[1,1],[2,2],[3,3]],[[1,1],[3,1],[1,3],[3,3]],[[1,1],[3,1],[2,2],[1,3],[3,3]]],sM=n=>'<svg viewBox="0 0 40 40" aria-hidden="true">'+(iM[n]||[]).map(([t,e])=>`<circle cx="${t*10}" cy="${e*10}" r="4.6" fill="#2457c5"/>`).join("")+"</svg>";function In(n,t,e){let i=y.ui.pilih;i.className=e||"",i.textContent="",i.hidden=!n,y.ui.stage.classList.toggle("memilih",!!n),n&&n.forEach((s,r)=>{let a=document.createElement("button"),o=!s.ikon&&!s.svg&&typeof s.n=="number";a.type="button",a.className="kota-balon",a.innerHTML=s.svg?s.svg:s.ikon?Ui[s.ikon]:o?sM(s.n)+"<b></b>":"<b></b>";let l=a.querySelector("b");l&&(l.textContent=o?s.n:s.label||""),a.setAttribute("aria-label",s.label||String(s.n)),s.warna&&(a.style.borderColor=s.warna),a.addEventListener("pointerdown",c=>{c.preventDefault(),c.stopPropagation(),y.hooks.audio(),t(r)}),a.addEventListener("click",c=>{c.detail||t(r)}),i.appendChild(a)})}function ya(n){let t=y.ui.lampu;!t||t.dataset.nyala===n||(t.dataset.nyala=n,t.hidden=!n,y.ui.stage.classList.toggle("berlampu",!!n),n&&t.setAttribute("aria-label","Lampu "+n))}function Rp(n){let t=y.ui.pilih.children[n];t&&(t.classList.remove("goyang"),t.offsetWidth,t.classList.add("goyang"))}function Zl(n){let t=y.ui.pilih.children[n];t&&t.classList.add("sorot")}function on(){let n=y.ui.fade;n.classList.remove("go"),n.offsetWidth,n.classList.add("go")}function hr(n){let t=y.ui.big;t.textContent=n,t.classList.remove("go"),t.offsetWidth,t.classList.add("go")}var D={fase:"sepi",def:null,bag:null,langkah:null,i:-1,st:null,t:0,n:0,wrong:0,help:0,idle:0,lama:0,jeda:0,kunci:0,diam:!1,tahan:!1,bawa:!1,umur:0,mandek:0,dekat:0,tuju:null,salah:0,antar:!1,contoh:0,tolong:0,mag:0,puji:null,lamaJeda:0,berikut:0,lolos:!1,paksa:0,dihitung:!1,bintang:0,jarak:"",par:null,ajak:null},Oi=()=>M.sayT>0||!!M.queue,ch=n=>Math.floor(Math.random()*n),Pn=n=>Math.hypot(I.x-n.x,I.z-n.z);function Cp(n){let t={x:0,z:0,h:0,speed:0},e={...n,Bld:Ct,ucap(i,s="",r=2){Ft(i,s,r)},nada:Ae,bunyi:i=>y.hooks.sound(i),partikel(i,s,r,a,o,l,c,u,h,f){y.parts.emit(i,s,r,a,o,l,c,u,h,f)},kembangApi(i,s,r){for(let a=0;a<24;a++){let o=a*Kn/24,l=3+a%3;y.parts.emit(["#ffd21f","#ff6b9d","#35b4ff","#7ed957","#ff8c1f"][a%5],i,s,r,Math.cos(o)*l,2+Math.random()*4,Math.sin(o)*l,.24,1.3,8)}},acak:ch,angkaDekat(i,s){let r=[i-1,i+1,i-2,i+2,i+3,i-3].filter(o=>o>=1&&o<=5).slice(0,s-1),a=[i,...r];for(let o=a.length-1;o>0;o--){let l=ch(o+1),c=a[o];a[o]=a[l],a[l]=c}return a.map(o=>({n:o}))},posisi(){let i=M.kend;return t.x=I.x,t.z=I.z,t.h=i?i.st.heading:I.yaw,t.speed=i?i.st.speed:Math.hypot(I.vx,I.vz),t},kendaraan:i=>y.zona.kendaraan.find(s=>s.id===i),naik:(i,s)=>Ip(e.kendaraan(i),s),turun:(i,s,r)=>$l(i,s,r),waktu:()=>M.t,bicara:Oi,dorong:()=>D.mag,lihat:(i,s=0,r=0)=>{ht.lihat=i,ht.ox=s,ht.oz=r},arahKamera:()=>ht.yaw,lampu:ya};return e}function Ip(n,t){n.kotak&&(n.kotak.mati=!0),t&&Object.assign(n.st,{x:t.x,z:t.z,heading:t.h,speed:0,spin:0,roll:0,pitch:0,steer:0}),M.mode="car",M.kend=n,M.actLock=.6,M.cut=!0,I.x=n.st.x,I.z=n.st.z,I.y=0,I.vx=I.vy=I.vz=0,I.yaw=ht.yaw=n.st.heading,y.ui.horn.hidden=!0}function $l(n=I.x,t=I.z,e=I.yaw){let i=M.kend;i&&ws(i),M.mode="walk",M.kend=null,M.actLock=.6;for(let s=0;s<12;s+=.7)for(let r=0;r<12;r++){let a=r*Kn/12,o=n+Math.sin(a)*s,l=t+Math.cos(a)*s;if(ga(o,l)){s=99,n=o,t=l;break}}I.x=n,I.z=t,I.y=En(n,t,.5),I.yaw=e,I.vx=I.vy=I.vz=0,I.grounded=!0,M.cut=!0,Ni(),y.ui.horn.hidden=!0}function uh(n,t){let e=new Ct,i=new xe({vertexColors:!0});e.cyl("#ffffff",0,-.62,0,1.15,1.15,.14,18),e.torus("#ffc928",0,-.55,0,1.15,.16,Math.PI/2,0,Kn,18),e.cone("#ffc928",0,-1.15,0,.45,.7,8),t.penanda.bentuk&&t.penanda.bentuk(e);let s=new Nt(e.geometry(!0),i),r=s.geometry.attributes.position;for(let o=0;o<r.count;o++)r.getY(o)<-.75&&r.setY(o,-2.3-r.getY(o));i.side=2,s.computeBoundingSphere&&s.computeBoundingSphere();let a=new oe;return a.add(s),a.position.set(t.penanda.x,3.4,t.penanda.z),n.tambah(a),a}function Pp(){if(D.fase!=="sepi"||M.mode==="rocket"||I.y>1.5||M.mode==="car"&&Math.abs(M.kend.st.speed)>3)return null;let n=null,t=3.2;for(let e of y.zona.misi){let i=Pn(e.penanda);if(D.jarak===e.id){i>6&&(D.jarak="");continue}i<t&&(n=e,t=i)}return D.ajak=n,n}function Lp(n){if(D.fase!=="sepi"||!n)return;let t=y.zona;M.mode==="car"&&$l(M.kend.st.x,M.kend.st.z);for(let e of t.kendaraan)e.bebas&&ws(e);if(Object.assign(D,{fase:"main",def:n,bag:t.bag[n.id],i:-1,t:0,wrong:0,help:0,idle:0,lama:0,jeda:0,diam:!1,tahan:!1,par:null,tolong:0,puji:null,mag:0}),M.dalamMisi=!0,M.queue=null,M.sayT=0,M.hello=null,M.left=null,on(),t.misiMulai&&t.misiMulai(n),n.kendaraan){let e=t.kendaraan.find(i=>i.id===n.kendaraan);n.par&&(D.par=e.par,e.par={...e.par,...n.par}),Ip(e,n.mulai)}else n.udara?y.modus.mulaiMisi():$l(n.mulai.x,n.mulai.z,n.mulai.h);D.langkah=n.siapkan(ch,t.alat,D.bag),Ae(520,.15,"triangle",.16,780),Ae(780,.2,"triangle",.16,1040,.16),kp()}function kp(){let n=D.langkah[++D.i];if(D.jeda=0,!n)return uM();D.st=n,D.t=0,D.n=0,D.help=0,D.idle=0,D.lama=0,D.diam=!1,D.bawa=!1,D.lolos=!1,D.paksa=0,D.dihitung=!1,Object.assign(D,{umur:0,mandek:0,dekat:1/0,tuju:null,salah:0,antar:!1,contoh:0,berikut:n.awal!==void 0?n.awal:1.4}),ht.lihat=null,ht.ox=ht.oz=0,ya(""),n.saatMulai&&n.saatMulai(y.zona.alat,D.bag),n.say&&(Ft(n.say,n.text,2),M.hintSay=n.say),_a({ronde:n.ronde||1,dari:D.langkah.reduce((t,e)=>Math.max(t,e.ronde||1),1)}),n.jenis==="pilih"?(D.kunci=M.t+.5,In(n.opsi,hh)):In(null)}function ns(){let n=D.st;n.saatSelesai&&n.saatSelesai(y.zona.alat,D.bag),D.puji=n.puji||null,D.lamaJeda=0,D.antar=!1,D.contoh=0,D.puji&&n.jenis==="pilih"&&Dp(),In(null),D.diam=!0,D.tahan=!1,Ut.tahan=!1,D.jeda=n.sesudah!==void 0?n.sesudah:n.puji?1.8:.5,D.st=null}function Dp(){Ft(D.puji.say,D.puji.text,3),D.puji=null}function Jl(n){n&&(D.wrong++,D.salah++),D.help=Math.min(3,D.help+1),D.idle=0,D.st.jenis!=="tahan"&&(D.lama=0);let t=D.st,e=t.bantu&&t.bantu[D.help-1],i=n&&t.jenis==="pilih"?3:2;e?Ft(e.say||e,e.text||t.text,i):Ft(t.say,t.text,i),t.jenis==="pilih"&&D.help>=3&&Zl(t.opsi.findIndex(s=>s.n===t.benar)),M.demo=4}function hh(n){let t=D.st;D.fase!=="main"||!t||t.jenis!=="pilih"||y.paused||M.t<D.kunci||!t.opsi[n]||(D.kunci=M.t+.9,D.idle=0,M.idle=0,t.opsi[n].n===t.benar?(y.hooks.sound("correct"),ns()):(y.hooks.sound("wrong"),Rp(n),t.saatSalah&&t.saatSalah(n,y.zona.alat,D.bag),Jl(!0)))}function is(n){D.tahan=n,n&&(D.idle=0)}function fh(n,t){if(D.fase==="sepi")return;D.mag=t;let e=y.zona.alat,i=D.def;if(D.fase==="pesta"){D.t+=n,D.n-=n,D.n<=0&&(D.n=.6,e.kembangApi(I.x+(Math.random()-.5)*7,4+Math.random()*2,I.z+(Math.random()-.5)*7),Ae(660,.28,"square",.05,880),Ae(880,.28,"square",.05,660,.29)),i.pesta&&i.pesta(n,D.t,e,D.bag),D.t>=4&&Np();return}i.langkah&&i.langkah(n,e,D.bag);let s=D.st;if(!s){D.jeda-=n,D.lamaJeda+=n;let a=!Oi()||D.lamaJeda>10;D.puji?a&&(Dp(),D.lamaJeda=0):D.jeda<=0&&a&&kp();return}if(D.t+=n,s.langkah&&s.langkah(n,e,D.bag),t&&!D.diam?D.idle=0:D.idle+=n,s.jenis!=="hitung"&&s.jenis!=="tunggu"&&oM(n,s))return;let r=e.posisi().speed;switch(s.jenis){case"pergi":{let a=Pn(s)<=(s.r||3.5);if(D.diam=a&&s.rem!==!1,a&&(s.rem===!1||Math.abs(r)<1.5))return ns();break}case"hitung":{D.diam=!0,D.idle=0;let a=s.jeda||1.1;if(D.t<D.berikut||Oi()&&D.t<D.berikut+8)return;if(D.n<s.n){let o=D.n++;D.berikut=D.t+a,s.tiap&&s.tiap(o,e,D.bag);let l=Qn[(s.dari||0)+o];hr(String((s.dari||0)+o+1)),xi(l+"!",l+"!",3),Ae(520+o*80,.2,"square",.08)}else return ns();return}case"pilih":D.diam=!0;break;case"tahan":{let a=s.x===void 0||Pn(s)<=(s.r||4);D.diam=a&&s.x!==void 0;let o=(D.tahan||D.contoh>0)&&a;if(o&&(D.lama+=n,D.idle=0),s.tiap&&s.tiap(Zt(D.lama/s.lama,0,1),o,n,e,D.bag),D.lama>=s.lama)return ns();break}case"antar":{let a=s.r||3,o=e.posisi().h;if(!D.bawa)D.lolos?Pn(s.benda)>a+1&&(D.lolos=!1):Pn(s.benda)<=a&&(D.bawa=!0,D.idle=0,s.ambil&&s.ambil(e,D.bag));else{s.bawa&&s.bawa(I.x,I.z,o,e,D.bag);let l=s.tujuan.find(c=>Pn(c)<=a);if(!l||l.warna!==s.benda.warna&&(D.antar||Pn(l)>a*.5&&Math.abs(e.posisi().speed)>.5))D.paksa=0;else{if(l.warna===s.benda.warna)return s.taruh&&s.taruh(l,e,D.bag),ns();D.paksa||(D.paksa=1,D.bawa=!1,D.lolos=!0,y.hooks.sound("wrong"),s.kembali&&s.kembali(l,e,D.bag),s.saatSalah&&s.saatSalah(l,e,D.bag),Jl(!0))}}break}case"patuh":{let a=Pn(s.garis)<=(s.garis.r||3.5),o=s.boleh(e,D.bag);if(a?o&&(D.lolos=!0):(D.paksa=0,D.dihitung=!1,D.tunggu=!1),D.diam=a&&!D.lolos&&!o,D.diam&&t&&!D.antar&&(D.paksa+=n,D.paksa>1.5&&!D.dihitung&&(D.dihitung=!0,s.saatSalah&&s.saatSalah(e,D.bag),Jl(!0))),D.diam&&(D.idle=0),D.lolos&&Pn(s)<=(s.r||3.5))return ns();break}case"tunggu":{if(s.diam!==!1&&(D.diam=!0),D.idle=0,(s.sampai?s.sampai(e,D.bag):D.t>=s.t)&&(!Oi()||D.t>15))return ns();break}}D.lama+=s.jenis==="pergi"||s.jenis==="antar"?n:0,(D.idle>12||D.lama>30&&(s.jenis==="pergi"||s.jenis==="antar"))&&Jl(!1)}function aM(n){return n.jenis==="pergi"?n:n.jenis==="antar"?D.bawa?n.tujuan.find(t=>t.warna===n.benda.warna):n.benda:n.jenis==="patuh"?D.lolos?n:n.henti||n.garis:n.jenis==="tahan"&&n.x!==void 0&&Pn(n)>(n.r||4)?n:null}function oM(n,t){let e=aM(t),i=!!e;if(i){D.tuju!==e&&(D.tuju=e,D.dekat=1/0);let r=Pn(e);r<D.dekat-2&&(D.dekat=r,D.mandek=0)}t.jenis==="patuh"&&D.diam?D.mandek=0:(D.mandek+=n,D.umur+=n);let s=t.jenis==="pilih";if(D.help<3&&(D.salah>=2||D.mandek>=20||D.umur>=(t.sabar?t.sabar-8:i?20:25))){D.help=3;let r=t.bantu&&t.bantu[2];Ft(r?r.say||r:t.say,r&&r.text||t.text,2),s&&Zl(t.opsi.findIndex(a=>a.n===t.benar))}if(i)!D.antar&&(D.salah>=3||D.mandek>=40||D.umur>=(t.sabar||26))&&(D.antar=!0,D.tolong++,Ft("Tara bantu antar, pelan-pelan.","\u2728 Dibantu Tara",2)),D.antar&&cM(n,e);else{if(!D.contoh&&(D.salah>=3||D.umur>=(t.sabar||(D.salah||D.lama?30:45)))){D.contoh=3.5,D.tolong++;let r=t.bantu&&t.bantu[2];Ft(s?"Tara contohkan. "+(r?r.say||r:""):"Tara bantu semprot.","\u2728 Dibantu Tara",3),s&&Zl(t.opsi.findIndex(a=>a.n===t.benar))}if(s&&D.contoh&&(D.contoh-=n)<=0)return ns(),!0}return!1}var lM={x:0,z:0};function cM(n,t){if(D.def.udara)return y.modus.antar(t);let e=M.mode==="car",i=e?M.kend.st:null,s=Pn(t);if(e&&(i.speed=0,ht.lihat=i.heading),s<.4)return;let r=e&&y.zona.antar?y.zona.antar(I.x,I.z,t,lM):t,a=r.x-I.x,o=r.z-I.z,l=Math.hypot(a,o)||1,c=Math.min((e?7:3.2)*n,l),u=Math.atan2(a,o),h=e?i.heading:I.yaw,f=h+Zt(Ze(u-h),-4*n,4*n);I.x+=a/l*c,I.z+=o/l*c,e?(i.x=I.x,i.z=I.z,i.heading=f):(I.yaw=f,I.grounded&&(I.y=En(I.x,I.z,.5)),I.vx=I.vz=0)}function uM(){let n=D.def;Object.assign(D,{fase:"pesta",st:null,t:0,n:0,diam:!0,help:0}),D.bintang=D.wrong===0?3:D.wrong<=2?2:1,n.rekor?n.rekor():(Sp(n.id,n.stiker),y.zona.stiker?y.zona.stiker(n):(Rs(Cn().stiker,n.stiker),y.hooks.bintang(n.bintang,D.bintang))),y.hooks.sound("win"),In(null),ya(""),ht.lihat=null,ht.ox=ht.oz=0,M.queue=null,M.sayT=0,D.puji=null,D.antar=!1,n.selesai&&Ft(n.selesai.say,n.selesai.text,3),M.wave=4}function Np(n){if(D.fase==="sepi")return;let t=D.def,e=y.zona,i=e.kendaraan.find(s=>s.id===t.kendaraan);ht.lihat=null,ht.ox=ht.oz=0,ya(""),D.antar=!1,D.puji=null,D.fase="sepi",D.st=null,D.diam=!1,D.tahan=!1,Ut.tahan=!1,D.jarak=t.id,t.bereskan&&t.bereskan(e.alat,D.bag),M.mode==="car"&&$l(M.kend.st.x,M.kend.st.z),i&&ws(i),D.par&&(i.par=D.par,D.par=null),M.dalamMisi=!1,e.misiUsai&&e.misiUsai(t),_a(null),In(null),!n&&!t.udara&&on(),D.def=D.bag=D.langkah=null}function fr(n){D.fase!=="sepi"&&(n||(M.queue=null,M.sayT=0),Np(n),n||Ft("Oke, sudah dulu. Kamu bisa main lagi kapan saja.","\u{1F44B} Selesai!",3))}function dr(){D.jarak="",D.ajak=null}function Up(n){let t=D.st;if(n.tampil=!1,D.fase!=="main"||!t)return n;let e=t.tunjuk||null;return!e&&(t.jenis==="pergi"||t.jenis==="tahan"&&t.x!==void 0||t.jenis==="patuh")&&(e=t),t.jenis==="antar"&&(e=D.bawa?D.help>=3||t.tunjukBenar?t.tujuan.find(i=>i.warna===t.benda.warna):null:t.benda),e&&(n.x=e.x,n.z=e.z,n.y=e.y||4.6,n.tampil=!(D.diam&&t.jenis!=="patuh")),n}function Fp(){if(D.fase==="sepi")return null;let n=D.st;return{id:D.def.id,fase:D.fase,step:D.i,round:n?n.ronde||1:0,wrong:D.wrong,help:D.help,jenis:n?n.jenis:"",diam:D.diam,target:n?n.jenis==="antar"?D.bawa?n.tujuan.find(t=>t.warna===n.benda.warna):n.benda:n.x!==void 0?{x:n.x,z:n.z}:null:null,benar:n&&n.jenis==="pilih"?n.opsi.findIndex(t=>t.n===n.benar):-1,bintang:D.fase==="pesta"?D.bintang:0,tolong:D.tolong,panah:n&&n.tunjuk?{x:n.tunjuk.x,z:n.tunjuk.z}:null}}function ph(n,t,e,i,s,r){let a=y.zona.occ,o=1;for(let l=0;l<a.length;l++){if(a[l].mati)continue;let c=pr(a[l],n,t,e,i-n,s-t,r-e,.1,o);c>0&&(o=c)}return o}function pr(n,t,e,i,s,r,a,o,l){let c=0,u=l;if(Math.abs(s)<1e-6){if(t<n.x0-o||t>n.x1+o)return 0}else{let h=(n.x0-o-t)/s,f=(n.x1+o-t)/s;if(h>f){let d=h;h=f,f=d}h>c&&(c=h),f<u&&(u=f)}if(Math.abs(r)<1e-6){if(e<n.y0-o||e>n.y1+o)return 0}else{let h=(n.y0-o-e)/r,f=(n.y1+o-e)/r;if(h>f){let d=h;h=f,f=d}h>c&&(c=h),f<u&&(u=f)}if(Math.abs(a)<1e-6){if(i<n.z0-o||i>n.z1+o)return 0}else{let h=(n.z0-o-i)/a,f=(n.z1+o-i)/a;if(h>f){let d=h;h=f,f=d}h>c&&(c=h),f<u&&(u=f)}return c<=u?c:0}var hM=1.42,dh=[.45,-.45,.9,-.9,1.4,-1.4,2,-2,2.6,-2.6,an];function Kl(n,t,e){let i=-Math.sin(n),s=-Math.cos(n),r=e*Math.cos(t)+.4,a=y.zona.occ,o=t;for(let l=-1;l<=1;l++){let c=ht.tx-s*l*.25,u=ht.tz+i*l*.25;for(let h=0;h<a.length;h++){let f=a[h];if(f.mati||f.y1<=ht.ty)continue;let d=0,p=r;if(Math.abs(i)<1e-6){if(c<f.x0-.2||c>f.x1+.2)continue}else{let _=(f.x0-.2-c)/i,E=(f.x1+.2-c)/i;if(_>E){let b=_;_=E,E=b}_>d&&(d=_),E<p&&(p=E)}if(Math.abs(s)<1e-6){if(u<f.z0-.2||u>f.z1+.2)continue}else{let _=(f.z0-.2-u)/s,E=(f.z1+.2-u)/s;if(_>E){let b=_;_=E,E=b}_>d&&(d=_),E<p&&(p=E)}if(d>p||f.y0>ht.ty&&Math.atan((f.y0-ht.ty)/Math.max(p,.1))>=t)continue;let v=Math.atan((f.y1+.35-ht.ty)/Math.max(d,.35)),m=Math.acos(Zt((d-.3)/e,0,1)),g=Math.min(hM,v,m);g>o&&(o=g)}}return o}function yi(n,t,e,i){let s=y.camera,r=y.ghost,a=M.mode==="car",o=y.reduced?1:1.7,l=a?M.kend.st:null;ht.gx=i?ht.ox:ht.gx+(ht.ox-ht.gx)*Pe(3,n),ht.gz=i?ht.oz:ht.gz+(ht.oz-ht.gz)*Pe(3,n),ht.tx+=(I.x+ht.gx-ht.tx)*(i?1:Pe(12,n)),ht.tz+=(I.z+ht.gz-ht.tz)*(i?1:Pe(12,n)),ht.ty+=(Math.max(0,I.y)+1.3-ht.ty)*(i?1:Pe(5,n));let c=s.aspect<.8,u=(a?M.kend.par.kamJarak:8.4)*(c?1.12:1),h=a?M.kend.par.kamTunduk:y.zona.fisika.kamTunduk||.4;ht.dist+=(u-ht.dist)*(i?1:Pe(3,n));let f=0;if(t&&(f=-Math.sin(e)*t*(a?1.25*Math.min(1,Math.abs(l.speed)/4):.95),a&&(f+=Zt(Ze(l.heading-ht.yaw)*2,-1.3,1.3)*Math.max(0,Math.cos(e))*Math.min(1,Math.abs(l.speed)/5))),Kl(ht.yaw,h,ht.dist)>h+.5){for(let A=0;A<dh.length;A++)if(Kl(ht.yaw+dh[A],h,ht.dist)<h+.3){f+=Zt(dh[A]*1.5,-1.2,1.2);break}}ht.lihat!==null&&(f=Ze(ht.lihat-ht.yaw)*2.5),f=Zt(f,-o,o),ht.rate=i?0:ht.rate+Zt(f-ht.rate,-6*n,6*n),ht.yaw=Ze(ht.yaw+ht.rate*n);let d=Math.max(Kl(ht.yaw,h,ht.dist),Kl(ht.yaw+ht.rate*.3,h,ht.dist));ht.pitch=i?d:ht.pitch+Zt((d-ht.pitch)*Pe(d>ht.pitch?9:1.8,n),-1.2*n,2.4*n);let p=Math.cos(ht.pitch)*ht.dist,v=ht.tx-Math.sin(ht.yaw)*p,m=ht.ty+Math.sin(ht.pitch)*ht.dist,g=ht.tz-Math.cos(ht.yaw)*p;if(!i){let A=s.position,x=v-A.x,T=m-A.y,N=g-A.z,R=Math.hypot(x,T,N),F=33*n;if(R>F){let L=F/R;v=A.x+x*L,m=A.y+T*L,g=A.z+N*L}}let _=v-I.x,E=m-I.y-1.1,b=g-I.z,C=Math.hypot(_,E,b);if(C<4.5&&C>.01&&I.y>-.1){let A=4.5/C;v=I.x+_*A,m=I.y+1.1+E*A,g=I.z+b*A}s.position.set(v,m,g),s.lookAt(ht.tx,ht.ty+.45,ht.tz),r.visible=ph(ht.tx,ht.ty,ht.tz,v,m,g)<.9,r.visible&&(r.position.set(I.x,I.y+1.1,I.z),r.quaternion.copy(s.quaternion)),fM(n,i)}function fM(n,t){let e=y.camera.position,i=I.x,s=I.y+1,r=I.z,a=y.zona.pudar;for(let o=0;o<a.length;o++){let l=a[o],c=1;if(e.x>l.x0-1.2&&e.x<l.x1+1.2&&e.z>l.z0-1.2&&e.z<l.z1+1.2&&e.y>l.y0-1&&e.y<l.y1+1.2)c=0;else{let u=i>l.x0&&i<l.x1&&r>l.z0&&r<l.z1,h=e.x-i,f=e.y-s,d=e.z-r;(u||pr(l,i,s,r,h,f,d,.5,1)>0||pr(l,i,s,r,h,f,d,.25,1)>0||pr(l,i,s,r,h,f,d,0,1)>0)&&(c=.22)}l.o=t?c:l.o+(c-l.o)*Pe(c<l.o?12:4,n);for(let u=0;u<l.parts.length;u++){let h=l.parts[u];h.visible=l.o>.04,h.material.opacity=l.o,h.material.depthWrite=l.o>.6}}}var va=[{dpr:1.75,partikel:170,hias:1},{dpr:1.25,partikel:170,hias:2},{dpr:1,partikel:110,hias:2},{dpr:.8,partikel:70,hias:3}],Qt={tingkat:0,fps:60,sum:0,n:0,cepat:0,sejak:0,larang:-1,naik:!1,buang:!1};function Op(){Object.assign(Qt,{tingkat:0,fps:60,sum:0,n:0,cepat:0,sejak:0,larang:-1,naik:!1,buang:!1})}function Ma(){Qt.sum=Qt.n=0,Qt.buang=!0}function zp(n){if(Qt.sum+=n,Qt.sejak+=n,++Qt.n<60)return!1;let t=Qt.sum/Qt.n;return Qt.sum=Qt.n=0,Qt.buang?(Qt.buang=!1,!1):(Qt.fps=Math.round(1e3/t),t>24?(Qt.cepat=0,Qt.tingkat>=va.length-1?!1:(Qt.naik&&(Qt.larang=Qt.tingkat),Qt.tingkat++,Qt.sejak=0,Qt.naik=!1,!0)):(Qt.cepat=t<17.5?Qt.cepat+1:0,Qt.cepat>=8&&Qt.sejak>=2e4&&Qt.tingkat>0&&Qt.tingkat-1!==Qt.larang?(Qt.tingkat--,Qt.sejak=0,Qt.cepat=0,Qt.naik=!0,!0):!1))}var Ql={};function _h(n){return n.versi!==void 0&&n.versi!=="e87015b062"?!1:(Ql[n.id]=n,!0)}var mh={bulan:"bulan.js",jelajah:"jelajah.js",uji:"zona-uji.js"},tc={};function Gp(n){return n.versi!=="e87015b062"?!1:(tc[n.id]=n,!0)}var Bp=n=>!!(Ql[n]||tc[n]),gh={};function ss(n){return Bp(n)?Promise.resolve(n):Object.prototype.hasOwnProperty.call(mh,n)?gh[n]||(gh[n]=new Promise((t,e)=>{let i=document.createElement("script"),s=!1,r=o=>{s||(s=!0,clearTimeout(a),delete gh[n],o?t(n):(i.remove(),e(new Error(mh[n]))))},a=setTimeout(()=>r(!1),15e3);i.src=mh[n]+"?v=e87015b062",i.onload=()=>r(Bp(n)),i.onerror=()=>r(!1),document.head.appendChild(i)})):Promise.reject(new Error("zona"))}var ba=40,xh=2,dM={ambil:()=>xh<ba?xh++:ba-1},ti=cr();function Cs(n,t){xh=2;let e=new oe,i=Cp({lambert:y.lambert,lembut:y.lembut,bayang:dM,sumber:ti,kolam:(a,o,l)=>{let c=Ts(a,o,l);return e.add(c.mesh),c},tambah:a=>(e.add(a),a),bayangan:(a,o,l,c,u,h,f)=>y.blobs.set(a,o,l,c,u,h,f)}),s=Ql[n].buat(i,t);s.alat=i,i.zona=s,i.padat=s.padat,s.bag={},s.penanda=[],s.darat=[],s.misi=s.misi.slice(),s.sapaan=s.sapaan.slice();let r=new Ct;for(let a of s.misi)s.bag[a.id]=a.pasang&&a.pasang(r,i)||{},s.penanda.push({def:a,g:uh(i,a)});return r.p.length&&e.add(new Nt(r.geometry(),y.lambert)),s.grup.add(e),s.milikMisi=e,s.occ=s.padat.filter(a=>a.cam&&a.y1>1.6).concat(s.lis),s.sel=Wl(s.padat),ti.pohon(s.grup),ua(),y.scene.add(s.grup),y.zona=s,s}function Vp(n){let t=y.zona,e=new Ct;t.misi.some(i=>i.id===n.id)||(t.bag[n.id]=n.pasang&&n.pasang(e,t.alat)||{},t.misi.push(n),t.penanda.push({def:n,g:uh(t.alat,n)}),e.p.length&&t.milikMisi.add(new Nt(e.geometry(),y.lambert)),ti.pohon(t.milikMisi),ua())}function Hp(n){y.zona.sapaan.push(...n)}Cs.bertahap=function*(n){let t=Ql[n];if(!t.siapkan)return;let e=t.siapkan(y.lembut,y.lambert);for(;;){let i=performance.now(),s;do s=e.next();while(!s.done&&performance.now()-i<6);if(s.done)return s.value;yield}};function Wp(){let n=()=>{},t={x:0,y:0,z:0,tampil:!1};y.zona={id:"angkasa",grup:new oe,kendaraan:[],penanda:[],misi:[],sapaan:[],padat:[],occ:[],pudar:[],landasan:{x:0,z:0,turun:6,parkir:{x:0,z:0,h:0}},langit:{tetap:!0,kubah:{position:{copy:n}}},tanah:()=>0,langkah:n,gambar:n,tampil:n,lepas:n,tujuan:()=>t}}function*Xp(){let n=y.zona,t=[];n.grup.traverse(e=>{e.geometry&&t.push(e)});for(let e=0;e<t.length;e+=3){if(y.zona!==n)return;let i=t.map(a=>a.visible),s=t.map(a=>a.frustumCulled),r=n.grup.visible;n.grup.visible=!0,t.forEach((a,o)=>{a.visible=o>=e&&o<e+3,a.frustumCulled=!1}),y.renderer.setScissorTest(!0),y.renderer.setScissor(0,0,0,0),y.renderer.render(y.scene,y.camera),y.renderer.setScissorTest(!1),t.forEach((a,o)=>{a.visible=i[o],a.frustumCulled=s[o]}),n.grup.visible=r,yield}}function yh(){for(let n of y.renderer&&y.renderer.info.programs||[])n.ditahan||(n.ditahan=!0,n.usedTimes++)}function Is(){let n=y.zona;if(n){yh(),fr(!0),y.modus&&y.modus.batal(),n.keluar&&n.keluar(),y.scene.remove(n.grup),n.lepas(),ti.lepas();for(let t=1;t<ba;t++)y.blobs.set(t,0,-5,0,0);y.parts.clear(),y.zona=null}}function Sa(){let n=y.zona.langit;y.scene.background.set(n.bg),y.scene.fog.color.set(n.bg),y.scene.fog.near=n.dekat,y.scene.fog.far=n.jauh}function pM(n){let t=y.zona&&y.zona.id;t!==n&&(y.zona&&on(),Is(),Cs(n),pa(),dr(),y.zona.sesi&&y.zona.sesi(),Sa(),y.rocket.g.position.set(y.zona.landasan.x,0,y.zona.landasan.z),y.zona.masuk&&y.zona.masuk(t),yi(0,0,0,!0),Ma())}function qp(n){return ss(n).then(()=>{y.running&&M.mode!=="rocket"&&pM(n)})}var ec={jalan:1.5,mobil:2.2,depan:.4,tanah:.45},vh={uAnak:{value:new W},uLubang:{value:0}},jp=new Map;function mM(n){let t=jp.get(n);return t||(jp.set(n,t=n.clone()),t.userData={inti:!0},t.onBeforeCompile=e=>{Object.assign(e.uniforms,vh),e.vertexShader=`varying float vTinggi;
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
      if (uLubang > 0.0 && vTinggi > ${ec.tanah} && -vLihat.z < -uAnak.z - ${ec.depan}) {
        vec2 q = vLihat.xy * (uAnak.z / vLihat.z) - uAnak.xy;
        if (length(q * vec2(1.0, .8)) < uLubang && mod(floor(gl_FragCoord.x) + 2.0 * floor(gl_FragCoord.y), 4.0) > .5) discard;
      }`)},t.customProgramCacheKey=()=>"tembus",t)}function gM(n,t,e){vh.uAnak.value.set(I.x,I.y+1,I.z).applyMatrix4(e.matrixWorldInverse),vh.uLubang.value=M.mode==="walk"?ec.jalan:M.mode==="car"?ec.mobil:0}function nc(n){n.traverse(t=>{let e=t.material;t.isMesh&&e&&!e.transparent&&!e.map&&e.customProgramCacheKey()!=="tembus"&&(t.material=mM(e),t.onBeforeRender=gM)})}var sc=-86,rc=-80,ln=153,ic=115,Yp=29,xM={jalan:{benda:.65,tepi:.5,kota:32},mobil:{benda:1.55,tepi:1.35,kota:31.6}},Mh=(n,t)=>Math.round(t-rc)*ln+Math.round(n-sc),wa=n=>sc+n%ln,Aa=n=>rc+(n/ln|0);function Zp(){let n={},t=new Map,e={x:0,z:0,sampai:!1};function i(o){if(n[o])return n[o];let l=xM[o],c=new Uint8Array(ln*ic);for(let u=0;u<c.length;u++){let h=wa(u),f=Aa(u);c[u]=Math.abs(h)<=l.kota&&Math.abs(f)<=l.kota||es(h,f,l.tepi)?1:0}for(let u of y.zona.padat.concat(y.zona.halang||[]))if(!(u.mati||u.y0>=1.5||u.y1<=.55))for(let h=Math.max(rc,Math.ceil(u.z0-l.benda));h<=Math.min(rc+ic-1,u.z1+l.benda);h++)for(let f=Math.max(sc,Math.ceil(u.x0-l.benda));f<=Math.min(sc+ln-1,u.x1+l.benda);f++)c[Mh(f,h)]=0;return n[o]=c}let s=[-1,1,-ln,ln,-ln-1,-ln+1,ln-1,ln+1];function r(o,l,c){let u=t.get(o);if(u)return u;let h=i(l),f=new Int32Array(ln*ic);u=new Uint16Array(ln*ic).fill(65535);let d=0;for(let p=0;p<h.length;p++)h[p]&&c(wa(p),Aa(p))&&(u[p]=0,f[d++]=p);for(let p=0;p<d;p++){let v=f[p];for(let m=0;m<8;m++){let g=v+s[m];g<0||g>=h.length||!h[g]||u[g]!==65535||m>3&&(!h[v+(m&1?1:-1)]||!h[v+(m>5?ln:-ln)])||(u[g]=u[v]+1,f[d++]=g)}}return t.set(o,u),u}let a=(o,l,c,u,h)=>{let f=Math.ceil(Math.hypot(u-l,h-c)*2);for(let d=1;d<=f;d++)if(!o[Mh(l+(u-l)*d/f,c+(h-c)*d/f)])return!1;return!0};return{kosongkan(){t.clear(),delete n.jalan,delete n.mobil},titik(o,l,c,u){let h=i(c),f=c==="mobil"?1.8:1.3,d=u?r(c+u.x+","+u.z,c,(g,_)=>Math.hypot(g-u.x,_-u.z)<f):r(c,c,(g,_)=>Math.abs(g)<=Yp&&Math.abs(_)<=Yp),p=-1,v=1e9;for(let g=-3;g<=3;g++)for(let _=-3;_<=3;_++){let E=Mh(o+_,l+g);if(d[E]===void 0||d[E]===65535)continue;let b=Math.hypot(wa(E)-o,Aa(E)-l)*3+d[E];b<v&&(v=b,p=E)}if(p<0)return null;let m=p;for(let g=0;g<14&&d[m]>0;g++){let _=m;for(let E=0;E<8;E++){let b=m+s[E];d[b]<d[_]&&(_=b)}if(_===m||g>1&&!a(h,o,l,wa(_),Aa(_)))break;m=_}return e.x=wa(m),e.z=Aa(m),e.sampai=d[m]===0,e}}}var Jp=20,_M=28,yM=6,$p="jelajah",ac=()=>y.zona&&y.zona.petak&&y.zona.petak.dekat?[y.zona.petak.dekat]:[];function vM(n){let t=n.darat[0];return Math.hypot(Math.max(t.x0-I.x,0,I.x-t.x1),Math.max(t.z0-I.z,0,I.z-t.z1))}function Kp(n){let t=y.renderer;if(!t||y.lost)return;let e=n.visible,i=n.frustumCulled;n.visible=!0,n.frustumCulled=!1,t.setScissorTest(!0),t.setScissor(0,0,0,0),t.render(y.scene,y.camera),t.setScissorTest(!1),n.visible=e,n.frustumCulled=i}function Qp(n,{grup:t,alat:e,gerbang:i}){let s=null,r=0,a=[],o="",l=0,c=null,u=null,h=null,f=!1,d=!1,p={fase:"tunggu",dekat:""},v=Zp(),m={x:0,z:0,t:0,bantu:0},g=()=>Math.max(Math.abs(I.x),Math.abs(I.z))>32.6;p.titik=L=>{let k=M.mode==="car"?"mobil":"jalan",O=L&&v.titik(I.x,I.z,k,L);return O?(O.sampai&&(O.x=L.x,O.z=L.z),O):v.titik(I.x,I.z,k,null)};function _(L){if(!g()||M.dalamMisi||M.mode!=="walk"&&M.mode!=="car"||!(Ut.x||Ut.y)){m.t=m.bantu=0,m.x=I.x,m.z=I.z;return}if(m.t+=L,Math.hypot(I.x-m.x,I.z-m.z)>2.5?(m.x=I.x,m.z=I.z,m.t=0):m.t>3&&(m.bantu=1.2,m.t=0),m.bantu<=0)return;m.bantu-=L;let k=p.titik(p.bintangDekat());if(!k)return;let O=k.x-I.x,H=k.z-I.z,Z=Math.hypot(O,H);if(Z<.3)return;let z=Math.min(Z,3.5*L)/Z;I.x+=O*z,I.z+=H*z,M.mode==="car"&&(Be.x=I.x,Be.z=I.z)}function E(L){let k=[],O=th(),H=new Ct,Z=new Ct,z=(X,K,dt,ut,qt,it=0,G=!1)=>{k.push({x0:X-dt/2,x1:X+dt/2,z0:K-ut/2,z1:K+ut/2,y0:it,y1:qt,cam:G})};return{k:{pokok:H,rinci:Z,padat:z,alat:e,bayang:(X,K,dt,ut)=>O.add(X,K,dt,ut),pohon(X,K,dt=0,ut=1){H.cyl("#9a6236",X,.9*ut,K,.22*ut,.3*ut,1.8*ut,5),dt===1?(H.cone("#2e9e57",X,2.5*ut,K,1.3*ut,2*ut,6),H.cone("#57cf74",X,3.6*ut,K,.9*ut,1.5*ut,6)):(H.ball(dt===2?"#ff8fb6":"#46b64f",X,2.5*ut,K,1.2*ut,0),H.ball(dt===2?"#ffa9c8":"#62c95a",X+.4*ut,3.2*ut,K,.8*ut,0)),z(X,K,.7,.7,4.2*ut,0,!0),z(X,K,2.2*ut,2.2*ut,3.8*ut),O.add(X+.4,K+.4,3.6*ut,3.6*ut)},kolam(X,K,dt=y.lambert){let ut=Ts(X,dt,K);return L.add(ut.mesh),ut},tambah(X){return L.add(X),X}},solids:k,sh:O,pokok:H,rinci:Z}}function*b(L){let k=y.zona,O=[];for(let z of L.petak){let J=new oe,X=E(J);J.visible=!1,J.name="rinci-"+z.id;let K={d:z,pokok:null,rinci:J,saw:(z.sapaan||[]).map(()=>!1)};a.push(K),yield*z.siapkan(X.k),yield,X.pokok.p.length&&(K.pokok=new Nt(X.pokok.geometry(),y.lambert),K.pokok.visible=!1,K.pokok.name="pokok-"+z.id,t.add(K.pokok)),yield,X.rinci.p.length&&J.add(new Nt(X.rinci.geometry(),y.lambert)),J.add(X.sh.mesh(y.lembut)),t.add(J),nc(J),K.pokok&&nc(K.pokok),K.pokok&&ti.pohon(K.pokok),ti.pohon(J),O.push(...X.solids),yield}u=[];for(let z of a)for(let J of z.d.bintang||[])u.push({x:J.x,z:J.z,id:z.d.id,got:!1,pop:0});if(u.length){h=Ts(lr(.85,.42,.3),new je({vertexColors:!0,emissive:"#806000"}),u.length);for(let z=0;z<u.length;z++)h.ambil();h.mesh.visible=!1,t.add(h.mesh),ti.pohon(h.mesh)}for(let z of a){z.pokok&&(Kp(z.pokok),yield);let J=z.rinci.children;z.rinci.visible=!0;for(let X=0;X<J.length;X++)Kp(J[X]),yield;z.rinci.visible=!1}ua();for(let z of O)k.padat.push(z),z.cam&&z.y1>1.6&&k.occ.push(z);k.sel=Wl(k.padat);let H=[],Z=[];for(let z of a)H.push(...z.d.darat),(k.halang||(k.halang=[])).push(...z.d.halang||[]),Z.push(...z.d.darat.slice(1)),z.pokok&&(z.pokok.visible=!0),i[z.d.gerbang]&&(i[z.d.gerbang].visible=!1);if(k.darat=H,k.corong=Z,yield,L.pesawat)try{let z=new Set;k.grup.traverse(J=>z.add(J)),c=L.pesawat,c.pasang(e),k.grup.traverse(J=>{z.has(J)||nc(J)}),ti.pohon(k.grup)}catch(z){c=null,y.modus=null,setTimeout(()=>{throw z})}}function C(L){for(let k of a)k.pokok&&t.remove(k.pokok),t.remove(k.rinci);a=[],s=null,p.fase="gagal",L&&setTimeout(()=>{throw L})}function A(){try{if(s.next().done)return s=null,p.fase="siap",!0}catch(L){return C(L),!0}return!1}function x(){let L=tc[$p];return!L||L.untuk!==n?(C(),!1):(p.fase="cicil",s=b(L),!0)}function T(){let L=null,k=1e9,O=null,H=1e9;for(let z of a){let J=vM(z.d);J<k&&(k=J,L=z),z.d.id===o&&(O=z,H=J)}O&&(H>_M||L!==O&&k<Jp&&k<=H-yM)&&(O=null),!O&&k<Jp&&(O=L);let Z=O?O.d.id:"";if(Z!==o){o=p.dekat=Z;for(let z of a)z.rinci.visible=z===O}return O}function N(L){if(h&&(h.mesh.visible=!!o&&M.mode!=="rocket",!!h.mesh.visible))for(let k=0;k<u.length;k++){let O=u[k],H=M.mode==="car"?2.5:1.6;if(!O.got&&M.mode!=="pesawat"&&!M.dalamMisi&&(I.x-O.x)**2+(I.z-O.z)**2<H*H&&I.y<2.2){O.got=!0,O.pop=.6,y.hooks.sound("correct");for(let J=0;J<16;J++)y.parts.emit(J%2?"#ffd21f":"#ff8fb6",O.x,1.4,O.z,Math.cos(J*.8)*3.5,1+Math.random()*4,Math.sin(J*.8)*3.5,.24,.8,7);let z=u.filter(J=>J.id===O.id&&!J.got).length;Ft(z?"Dapat bintang!":"Hore! Semua bintang di sini sudah dapat!","\u2B50",1)}O.pop>0&&(O.pop-=L);let Z=O.id!==o?0:O.got?Math.max(0,O.pop)*2:1;h.taruh(k,O.x,1.4+Math.sin(M.t*2.4+k)*.2+(O.got?(.6-O.pop)*3:0),O.z,M.t*2+k,Z)}}function R(L){let k=T();if(k&&M.mode!=="rocket"){k.d.langkah&&k.d.langkah(L,e);let O=k.d.sapaan||[];for(let H=0;H<O.length;H++){let Z=O[H],z=Math.hypot(I.x-Z.x,I.z-Z.z);z<Z.r&&!k.saw[H]&&M.sayT<=0&&M.mode!=="pesawat"&&!M.dalamMisi?(k.saw[H]=!0,ql(Z.say,Z.text),Z.saat&&Z.saat(e)):z>Z.r+3&&(k.saw[H]=!1)}}N(L),_(L),c&&c.langkah&&c.langkah(L)}function F(){Math.hypot(Math.abs(I.x)-19.6,I.z+32)<3.5||Math.hypot(I.x+32,I.z+10.4)<3.5?!d&&M.sayT<=0&&!M.dalamMisi&&(d=!0,Ft("Jalan ini belum dibuka.","\u{1F6A7}",1)):d=!1}return p.bintangDekat=()=>{let L=null,k=1e9;for(let O of u||[]){let H=(O.x-I.x)**2+(O.z-I.z)**2;!O.got&&O.id===o&&H<k&&(k=H,L=O)}return L},p.habiskan=()=>{for(let L of u||[])L.got=!0},p.langkah=L=>{if(!f){if(p.fase==="siap"){R(L),l&&M.sayT<=0&&!M.dalamMisi&&M.mode!=="rocket"&&(l=0,Ft("Jalan baru terbuka! Ada bandara, pantai, dan peternakan.","\u{1F389} Jalan baru!",1));return}F(),p.fase==="tunggu"?(r+=L,r>2&&(p.fase="muat",ss($p).then(()=>{!f&&p.fase==="muat"&&x()},()=>{!f&&p.fase==="muat"&&(p.fase="gagal")}))):p.fase==="cicil"&&M.mode!=="rocket"&&A()&&p.fase==="siap"&&(l=1)}},p.sekarang=()=>{if(p.fase==="siap")return!0;if(p.fase!=="cicil"&&!x())return!1;for(;!A(););return p.fase==="siap"},p.sesi=()=>{v.kosongkan(),p.fase==="gagal"&&(p.fase="tunggu",r=0);for(let L of u||[])L.got=!1;for(let L of a)L.saw.fill(!1)},p.lepas=()=>{f=!0,s=null;for(let L of a)L.d.lepas&&L.d.lepas();c&&c.lepas(),y.modus=null,a=[],o=p.dekat=""},p}var Ta=(n,t,e)=>new Nt(n.geometry(e),t);function tm(n){let t=new oe,e=new oe,i=new Ct;i.box("#f4f7ff",0,.83,0,.74,.66,.5,.2),i.box("#ff8c1f",0,.58,0,.77,.14,.53,.05),i.box("#35b4ff",0,.9,.25,.34,.24,.08,.03),i.box("#ff5a4f",-.08,.91,.3,.08,.08,.04,0),i.box("#ffd21f",.08,.91,.3,.08,.08,.04,0),i.box("#8c7ae6",0,.9,-.35,.58,.62,.28,.12),i.box("#ffd21f",0,1.02,-.51,.3,.14,.05,.02);for(let h of[-1,1])i.cyl("#c9d3e6",h*.17,.56,-.36,.09,.11,.16,8);i.box("#ff8c1f",0,1.56,-.01,.92,.84,.84,.34),i.box("#fff",0,1.53,.385,.7,.58,.09,.2),i.box("#ffd9b3",0,1.51,.43,.58,.47,.07,.14),i.box("#7a4a2a",0,1.71,.45,.54,.1,.07,.03);for(let h of[-1,1])i.ball("#2b2238",h*.13,1.55,.47,.058,1,1.25),i.ball("#fff",h*.13+.02,1.58,.52,.019,0),i.ball("#ff9b9b",h*.21,1.43,.462,.045,0,.6),i.cyl("#ffd21f",h*.49,1.55,0,.15,.15,.1,10,0,0,Math.PI/2);i.torus("#b4533c",0,1.45,.47,.075,.018,Math.PI,0,Math.PI,6),i.cyl("#c9d3e6",.2,2.04,-.05,.025,.025,.18,5),i.ball("#ff5a4f",.2,2.16,-.05,.08,0),e.add(Ta(i,n));let s=h=>{let f=new Ct;return h(f),Ta(f,n)},r=()=>s(h=>{h.box("#f4f7ff",0,-.22,0,.22,.5,.24,.1),h.box("#ff8c1f",0,-.5,0,.25,.2,.27,.09)}),a=()=>s(h=>{h.box("#f4f7ff",0,-.19,0,.29,.4,.3,.09),h.box("#4a63c8",0,-.42,.05,.32,.2,.44,.09)}),o=r(),l=r(),c=a(),u=a();return o.position.set(-.48,1.08,0),l.position.set(.48,1.08,0),c.position.set(-.2,.52,0),u.position.set(.2,.52,0),e.add(o,l),t.add(e,c,u),{g:t,body:e,aL:o,aR:l,lL:c,lR:u}}function em(n){let t=new oe,e=new oe,i=new Ct;i.box("#e8303f",0,.72,0,1.9,.62,3.2,.28),i.box("#ff4b55",0,1.06,1.02,1.7,.26,1.05,.12),i.box("#ff4b55",0,1.08,-1.2,1.7,.3,.72,.12);for(let l of[-1,1])i.box("#e8303f",l*.84,1.12,-.2,.22,.36,1.45,.09),i.box("#fff",l*.965,.76,0,.03,.13,2.6,0),i.box("#fff6b0",l*.58,.84,1.58,.42,.3,.12,.06),i.box("#ffb400",l*.62,.86,-1.59,.36,.24,.1,.04);i.box("#4a2a35",0,1.05,-.2,1.45,.04,1.4,0),i.box("#ffd21f",0,1.3,-.82,1.2,.55,.24,.1),i.rbox("#bfe9ff",0,1.48,.5,1.5,.5,.08,.03,-.28,0,0),i.box("#fff",0,1.74,.43,1.62,.1,.12,.03),i.box("#fff",0,1.205,1.02,.28,.02,.95,0),i.box("#c9d3e6",0,.52,1.66,1.7,.22,.18,.07),i.box("#c9d3e6",0,.52,-1.66,1.7,.22,.18,.07),i.torus("#39415a",-.3,1.33,.12,.22,.05,-.5,0),e.add(Ta(i,n)),t.add(e);let s=new Ct;s.cyl("#2b3346",0,0,0,.46,.46,.36,14,0,0,Math.PI/2),s.cyl("#eef2fa",0,0,0,.23,.23,.4,10,0,0,Math.PI/2),s.box("#8b96ad",0,0,0,.43,.36,.09,0),s.box("#8b96ad",0,0,0,.43,.09,.36,0);let r=new qe(s.geometry(),n,4);r.instanceMatrix.setUsage(Tn),r.frustumCulled=!1,t.add(r);let a=new he;a.rotation.order="YXZ";let o=(l,c)=>{for(let u=0;u<4;u++)a.position.set(u%2?.99:-.99,.46,u<2?1.05:-1.05),a.rotation.set(l,u<2?c:0,0),a.updateMatrix(),r.setMatrixAt(u,a.matrix);r.instanceMatrix.needsUpdate=!0};return o(0,0),{g:t,body:e,setWheels:o}}function nm(n){let t=new oe,e=new Ct;e.cyl("#f4f7ff",0,3.6,0,1.35,1.55,4.6,16),e.cyl("#f4f7ff",0,6.55,0,.95,1.35,1.3,16),e.cone("#ff4b55",0,8.1,0,.96,1.9,16),e.ball("#ffd21f",0,9.1,0,.18,1),e.cyl("#ff4b55",0,1.55,0,1.57,1.57,.5,16),e.cyl("#35b4ff",0,5.85,0,1.36,1.38,.3,16),e.cyl("#6c7791",0,1.05,0,1,1.25,.6,12),e.torus("#ff4b55",0,4.5,1.43,.62,.15,0,0,Math.PI*2,16),e.cyl("#8fd8ff",0,4.5,1.36,.6,.6,.18,16,Math.PI/2),e.ball("#fff",-.2,4.7,1.47,.12,0),e.box("#35b4ff",0,2.45,1.47,.95,1.25,.18,.2),e.ball("#ffd21f",.25,2.45,1.6,.08,0);for(let o=0;o<4;o++){let l=o*Math.PI/2+Math.PI/4,c=Math.sin(l),u=Math.cos(l);e.box("#ff4b55",c*1.8,1.55,u*1.8,.26,2.2,1.1,.1,l),e.box("#ff4b55",c*2.2,.75,u*2.2,.34,1.4,.7,.12,l)}t.add(Ta(e,n));let i=new Ct;i.cone("#ff8c1f",0,-1.15,0,1.05,3.2,10),i.cone("#ffe34d",0,-.6,.02,.72,2.1,10);let s=Ta(i,new xe({vertexColors:!0,fog:!1}),!0);s.geometry.scale(1,-1,1),s.geometry.translate(0,-1.2,0);let r=s.geometry.attributes.position,a=s.geometry.attributes.color;for(let o=0;o<r.count;o+=3)for(let l of[r,a])for(let c=0;c<3;c++){let u=l.array[(o+1)*3+c];l.array[(o+1)*3+c]=l.array[(o+2)*3+c],l.array[(o+2)*3+c]=u}return s.position.y=.9,s.visible=!1,t.add(s),{g:t,flame:s}}function im(n,t){let e=new Xn(1,1);e.rotateX(-Math.PI/2);let i=new qe(e,new xe({map:n,transparent:!0,depthWrite:!1,opacity:.38}),t),s=new he;return i.instanceMatrix.setUsage(Tn),i.frustumCulled=!1,i.renderOrder=2,{mesh:i,set(r,a,o,l,c,u=c,h=0){s.position.set(a,o,l),s.rotation.y=h,s.scale.set(c,1,u),s.updateMatrix(),i.setMatrixAt(r,s.matrix),i.instanceMatrix.needsUpdate=!0}}}function sm(n){let t=new qe(lr(),new xe({vertexColors:!0}),n);return t.instanceMatrix.setUsage(Tn),t.frustumCulled=!1,t}function rm(n=170){let t=n,e=new qe(new Wn(1,0),new je({emissive:"#777"}),n),i=new he,s=new Pt("#fff");e.instanceMatrix.setUsage(Tn),e.frustumCulled=!1;let r=[];i.scale.setScalar(0),i.updateMatrix();for(let c=0;c<n;c++)r.push({life:0,max:1,x:0,y:0,z:0,vx:0,vy:0,vz:0,s:1,grav:0}),e.setMatrixAt(c,i.matrix),e.setColorAt(c,s);let a=0,o=new Map,l=c=>{let u=o.get(c);return u||(u=new Pt(c),o.set(c,u)),u};return{mesh:e,emit(c,u,h,f,d,p,v,m,g,_=0){let E=a;a=(a+1)%t;let b=r[E];b.x=u,b.y=h,b.z=f,b.vx=d,b.vy=p,b.vz=v,b.s=m,b.life=b.max=g,b.grav=_,e.setColorAt(E,l(c)),e.instanceColor.needsUpdate=!0},step(c){for(let u=0;u<n;u++){let h=r[u];if(h.life<=0)continue;h.life-=c,h.vy-=h.grav*c,h.x+=h.vx*c,h.y+=h.vy*c,h.z+=h.vz*c;let f=Math.max(0,h.life/h.max);i.position.set(h.x,h.y,h.z),i.scale.setScalar(h.s*Math.min(1,f*2)),i.updateMatrix(),e.setMatrixAt(u,i.matrix),e.instanceMatrix.needsUpdate=!0}},batas(c){t=Math.min(n,c),a%=t,e.count=t},clear(){i.scale.setScalar(0),i.updateMatrix();for(let c=0;c<n;c++)r[c].life=0,e.setMatrixAt(c,i.matrix);e.instanceMatrix.needsUpdate=!0}}}function am(){let n=new Nt(new qn(.55,.11,6,20),new xe({color:"#ff8c1f",fog:!1,depthTest:!1,transparent:!0,opacity:.85}));return n.renderOrder=6,n.visible=!1,n}function om(){let n=new Ct,t=(a,o)=>{n.quad(o,[0,0,a+.55],[0,0,a+.1],[-.7,0,a-.45],[-.7,0,a]),n.quad(o,[0,0,a+.1],[0,0,a+.55],[.7,0,a],[.7,0,a-.45])};t(-.3,"#ffffff"),t(.45,"#ffd21f");let e=new Ct;e.box("#ffd21f",0,.65,0,.55,.9,.35,.08),e.cone("#ffd21f",0,-.15,0,.7,.8,4,Math.PI/4);let i=new Nt(e.geometry(!0),new xe({vertexColors:!0,fog:!1})),s=i.geometry.attributes.position;for(let a=0;a<s.count;a++)s.getY(a)<.26&&s.setY(a,-.3-s.getY(a));i.material.side=2;let r=new Nt(n.geometry(),new xe({vertexColors:!0,side:2,transparent:!0,opacity:.92,depthWrite:!1}));return r.renderOrder=3,{ground:r,down:i}}var Ea={mobil:{laju:11,belok:[5,3],gas:2,rem:3,r:1.3,poros:[0],roda:.46,miring:.0045,angguk:.006,kamJarak:11.5,kamTunduk:.44,jalur:0,duduk:[-.25,.5,0],keluar:2.3,bayang:[2.8,4.2]},bus:{laju:9,belok:[4,2.2],gas:1.6,rem:3,r:1.4,poros:[-2,0,2],roda:.62,miring:.002,angguk:.003,kamJarak:14,kamTunduk:.5,jalur:1.45,duduk:[2.1,.98,.5],keluar:2.6,bayang:[3.6,8]},pemadam:{laju:10,belok:[4,2.4],gas:1.8,rem:3,r:1.4,poros:[-2,0,2],roda:.62,miring:.0025,angguk:.004,kamJarak:14,kamTunduk:.5,jalur:1.45,duduk:[2.3,1.7,0],keluar:2.6,bayang:[3.6,8]},ekskavator:{laju:6,belok:[4,2],gas:2,rem:4,r:1.5,poros:[-.6,.6],roda:.5,miring:0,angguk:.002,kamJarak:13,kamTunduk:.5,jalur:1.45,duduk:[-.9,1.5,.45],keluar:2.8,bayang:[4,5.4]},rover:{laju:8,belok:[4.5,2.8],gas:1.4,rem:2.2,r:1.3,poros:[0],roda:.46,miring:.004,angguk:.008,kamJarak:11,kamTunduk:.34,jalur:0,duduk:[-.25,.5,0],keluar:2.3,bayang:[2.8,3.8],senyap:!0,kata:["Ayo jalan pakai mobil Bulan! Tunjuk arahnya.","\u{1F6DE} Mobil Bulan!"]}},oc=()=>({x:0,z:0,heading:0,speed:0,spin:0,roll:0,pitch:0,steer:0});function lm(n,t,e,i){let s=new Ct;s.cyl("#2b3346",0,0,0,t,t,.46,14,0,0,Math.PI/2),s.cyl("#eef2fa",0,0,0,t*.46,t*.46,.5,10,0,0,Math.PI/2),s.box("#8b96ad",0,0,0,.53,t*.7,.1,0),s.box("#8b96ad",0,0,0,.53,.1,t*.7,0);let r=new qe(s.geometry(),n,4),a=new he;r.instanceMatrix.setUsage(Tn),a.rotation.order="YXZ";let o=null,l=null,c=(u,h)=>{if(!(u===o&&h===l)){o=u,l=h;for(let f=0;f<4;f++)a.position.set(f%2?e:-e,t,f<2?i:-i),a.rotation.set(u,f<2?h:0,0),a.updateMatrix(),r.setMatrixAt(f,a.matrix);r.instanceMatrix.needsUpdate=!0}};return c(0,0),r.computeBoundingSphere(),{m:r,setWheels:c}}function bh(n,t,e){let i=new oe,s=new oe;return s.add(new Nt(t.geometry(),n)),i.add(s),e&&i.add(e.m),{g:i,body:s,setWheels:e?e.setWheels:()=>{}}}var Sh=[[-.6,.65],[.6,.65],[-.6,-.65],[.6,-.65],[0,-1.95]],wh=1.42;function cm(n){let t=new Ct,e="#ffc928",i="#e8364f",s="#fff";t.box(e,0,.98,0,2.7,.88,6.8,.34,0,.18),t.box(i,0,.98,0,2.76,.2,6.84,0),t.box("#8a6a55",0,wh,-.1,2.3,.06,6.1,0);for(let r of[-1,1]){t.box(e,r*1.24,1.66,-.3,.22,.5,6.1,.08),t.box(s,r*1.24,2.28,-.3,.12,.12,6,.04);for(let a=-3.2;a<=2.5;a+=1.42)t.box(s,r*1.24,2.07,a,.12,.4,.12,0);t.ball("#fff6c0",r*.85,1.05,3.4,.26,1),t.box("#ffb400",r*.9,1.05,-3.41,.42,.3,.1,.04)}t.box(e,0,1.75,-3.22,2.7,.66,.34,.14),t.box(s,0,2.14,-3.22,2.4,.14,.2,.06),t.box(e,0,1.72,2.98,2.7,.62,.84,.28),t.box("#9fdcff",0,2.3,2.8,2.2,.56,.1,.04),t.box(s,0,2.62,2.8,2.45,.12,.18,.05);for(let r of[-1,1])t.box(s,r*1.17,2.3,2.8,.13,.6,.16,.04);t.torus("#7a3d20",0,1.18,3.42,.46,.07,0,0,Math.PI,8),t.box("#c9d3e6",0,.6,3.42,2.3,.24,.2,.08),t.box("#c9d3e6",0,.6,-3.42,2.3,.24,.2,.08);for(let[r,a]of Sh)t.box("#35b4ff",r,1.55,a,.84,.2,.7,.07),t.box("#2f80ed",r,1.9,a-.42,.84,.66,.16,.07);return t.box("#4a2a35",-.5,1.55,1.95,.8,.2,.6,.06),t.torus("#39415a",-.5,2.02,2.48,.22,.05,-.5,0),bh(n,t,lm(n,.62,1.3,2.25))}var Ln=(n,t,e,i,s,r,a,o,l,c)=>n.box(t,-s,i,e,o,a,r,l,0,c);function um(n){let t=new Ct,e="#e5333f";Ln(t,e,-.8,1.55,0,4.6,1.7,2.6,.25,.18),Ln(t,e,2.45,1.8,0,1.8,2.3,2.6,.4,.15),Ln(t,"#9fdcff",3.3,2.35,0,.2,.8,2.1,.06),Ln(t,"#9fdcff",2.45,2.35,0,1.2,.8,2.68,.08),Ln(t,"#fff",-.8,1.2,0,4.7,.24,2.68,0),Ln(t,"#35b4ff",2.4,3.12,0,.6,.3,1.4,.1);for(let i of[-.55,.55])Ln(t,"#dfe6f2",-.9,2.95,i,4.8,.14,.14,0);for(let i=0;i<9;i++)Ln(t,"#dfe6f2",-3+i*.52,2.95,0,.12,.1,1.1,0);for(let i of[-1,1])t.ball("#fff6c0",i*.8,1.25,3.4,.2,0);return bh(n,t,lm(n,.62,1.2,2.2))}function hm(n){let t=new Ct;for(let s of[-1.1,1.1]){Ln(t,"#39415a",0,.5,s,4,.9,.75,.4);for(let r of[-1.3,0,1.3])t.cyl("#aab4c8",-s,.5,r,.25,.25,.82,8,0,0,Math.PI/2)}Ln(t,"#ffb400",-.4,1.35,0,3.1,.85,2.2,.25,.15),Ln(t,"#ffb400",-.9,2.45,.45,1.6,1.4,1.2,.2),Ln(t,"#9fdcff",-.85,2.6,.45,1.68,.75,1,.08);let e=bh(n,t,null),i=new Ct;return i.rbox("#ffc928",0,.95,.85,.45,2.9,.45,.12,.75,0,0),i.rbox("#ffc928",0,.85,2.25,.38,2.4,.38,.1,-.45,0,0),i.box("#7a8399",0,-.4,2.85,1.1,.7,1.2,.25),e.lengan=new Nt(i.geometry(),n),e.lengan.position.set(.55,1.6,.6),e.body.add(e.lengan),e}var ei=[{x:10,z:-18.45,tx:10,tz:-20.6,dx:1.15,dz:0,h:0,atap:"#ff7aa8"},{x:18.45,z:-6,tx:20.7,tz:-6,dx:0,dz:1.15,h:-Math.PI/2,atap:"#35b4ff"},{x:3,z:18.45,tx:3,tz:20.7,dx:1.15,dz:0,h:Math.PI,atap:"#7ed957"}];function MM(n){let t=new Ct,[e,i,s]=[["#ff9f43","#fff1dc","#ff6b6b"],["#f4f4ff","#ffffff","#ff9ec4"],["#a9683c","#e8c39a","#7a4524"]][n];t.box(e,0,.34,0,.66,.6,.5,.2),t.box(i,0,.3,.24,.36,.34,.06,.1),t.box(e,0,.94,0,.8,.66,.62,.26),t.box(i,0,.82,.3,.44,.28,.1,.1);for(let r of[-1,1])t.ball("#2b2238",r*.18,1.02,.32,.075,1),t.ball("#fff",r*.18+.025,1.05,.39,.025,0),t.box(e,r*.42,.46,.04,.18,.34,.22,.08),t.box(e,r*.2,.06,.08,.24,.14,.36,.06),n===0?(t.cone(e,r*.26,1.38,0,.17,.34,4),t.cone(s,r*.26,1.34,.07,.09,.2,4)):n===1?(t.box(e,r*.2,1.55,-.02,.2,.68,.16,.08),t.box(s,r*.2,1.55,.08,.09,.48,.03,0)):(t.ball(e,r*.31,1.3,0,.18,1),t.ball(s,r*.31,1.3,.12,.09,0));return t.ball(n===2?"#4a2a1a":"#e8607a",0,.88,.37,.07,0),t.geometry()}function bM(n,t){let e=Math.sin(t.h),i=Math.cos(t.h),s=t.tx-e*.9,r=t.tz-i*.9,a=(o,l,c,u,h,f,d,p=.05)=>n.box(o,s+l*i+u*e,c,r-l*e+u*i,h,f,d,p,t.h);for(let o of[-1.9,1.9])a("#5a6580",o,1.3,-.1,.14,2.6,.14,0);a(t.atap,0,2.7,.15,4.4,.24,1.3,.1),a("#fff",0,2.54,.78,4.4,.14,.08,0),a("#d9a15b",0,.55,-.05,2.8,.14,.5);for(let o of[-1.2,1.2])a("#8a5a32",o,.28,-.05,.12,.5,.4,0);a("#5a6580",2.55,1,.5,.1,2,.1,0),a("#2457c5",2.55,2.2,.5,.7,.7,.12,.14),a("#ffc928",2.55,2.2,.58,.46,.26,.06,.04),n.box(t.atap,t.x,.052,t.z,t.dx?3.6:1.6,.012,t.dx?1.6:3.6,0)}var Ah=(n,t,e)=>n+(t-n)*e;function fm(n,t,e){let i=t.waktu(),s=t.kendaraan("bus").st,r=Math.sin(s.heading),a=Math.cos(s.heading);e.ulang-=n;for(let o=0;o<e.list.length;o++){let l=e.list[o],c=ei[l.halte],u=l.x,h=0,f=l.z,d=c.h,p=0;if(l.st==="tunggu")h=Math.abs(Math.sin(i*3+o*1.7))*.14;else if(l.st==="lambai")h=Math.abs(Math.sin(i*5+o))*.3,p=Math.sin(i*8+o*2)*.22;else{let[v,m]=Sh[l.kursi],g=s.x+v*a+m*r,_=s.z-v*r+m*a,E=wh+.2;if(l.st==="duduk"){let b=e.ulang>0&&Math.floor((2.4-e.ulang)/.48)===l.urut;u=g,f=_,h=E+(b?.5:Math.abs(Math.sin(i*2.4+o))*.04),d=s.heading}else{l.k=Math.min(1,l.k+n/.8);let b=l.st==="naik",C=b?l.k:1-l.k;u=Ah(l.x,g,C),f=Ah(l.z,_,C),h=Ah(0,E,C)+Math.sin(C*Math.PI)*1.5,d=b?s.heading:c.h,l.k>=1&&(l.st=b?"duduk":"lambai")}}e.kolam[l.jenis].taruh(l.i,u,h,f,d,1.05,0,p)}}function dm(n,t,e){let i=ei[t];for(let s=0;s<e;s++){let r=(n.list.length+n.geser)%3,a=s-(e-1)/2;n.list.push({jenis:r,i:n.kolam[r].ambil(),halte:t,x:i.tx+i.dx*a-Math.sin(i.h)*(s%2)*.8,z:i.tz+i.dz*a-Math.cos(i.h)*(s%2)*.8,st:"tunggu",k:0,kursi:n.list.length,urut:n.list.length})}}var pm=(n,t,e)=>i=>{let s=t.list[e+i];s.st="naik",s.k=0,n.nada(420,.25,"sine",.12,900)},mm={id:"bus",bintang:"kota_1",stiker:0,ikon:"bus",kendaraan:"bus",penanda:{x:-13,z:-23.2,bentuk(n){n.box("#ffc928",0,.05,0,1.7,.78,.7,.14),n.box("#e8364f",0,-.12,0,1.74,.1,.74,0);for(let t of[-.55,0,.55])n.box("#bfe9ff",t,.2,0,.4,.3,.76,.05);for(let t of[-.52,.52])n.cyl("#2b3346",t,-.36,0,.2,.2,.8,10,Math.PI/2)}},mulai:{x:-8,z:-18.45,h:Math.PI/2},ajakan:{say:"Mau jadi sopir bus? Tekan tombol besar!",text:"Main bus!"},selesai:{say:"Hebat! Semua penumpang sampai dengan selamat. Kamu sopir yang baik!",text:"\u{1F389} Sopir hebat!"},pasang(n,t){for(let e of ei)bM(n,e);return{kolam:[0,1,2].map(e=>t.kolam(MM(e),t.lambert,5)),list:[],geser:0,ulang:0}},siapkan(n,t,e){let i=1+n(3),s=1+n(Math.min(2,5-i)),r=i+s;e.list.length=0,e.geser=n(3),e.ulang=0;let a=(o,l)=>({ronde:o,jenis:"pilih",opsi:t.angkaDekat(l,3),benar:l,say:"Ada berapa penumpang di bus?",text:"Ada berapa?",bantu:["Coba hitung lagi, ya. Lihat hewan yang melompat.","Kita hitung pelan-pelan. Titik di balon sama banyaknya.",`Yang ini, ${Qn[l-1].toLowerCase()}!`],saatSalah:()=>{e.ulang=2.4},puji:{say:`Betul! Ada ${Qn[l-1].toLowerCase()} penumpang.`,text:`\u{1F44D} ${l}!`},sesudah:2.4});return[{ronde:1,jenis:"pergi",x:ei[0].x,z:ei[0].z,say:"Ayo jemput penumpang di halte! Ikuti panah.",text:"\u{1F68C} Ke halte!",saatMulai:()=>dm(e,0,i)},{ronde:1,jenis:"hitung",n:i,say:"Penumpang naik. Ayo kita hitung!",text:"Ayo hitung!",awal:2.2,tiap:pm(t,e,0)},a(1,i),{ronde:2,jenis:"pergi",x:ei[1].x,z:ei[1].z,say:"Masih ada teman di halte berikutnya. Ayo ke sana!",text:"\u{1F68C} Halte lagi!",saatMulai:()=>dm(e,1,s)},{ronde:2,jenis:"hitung",n:s,dari:i,say:"Naik lagi. Lanjut hitung!",text:"Lanjut hitung!",awal:2,tiap:pm(t,e,i)},a(2,r),{ronde:3,jenis:"pergi",x:ei[2].x,z:ei[2].z,say:"Sekarang antar semuanya ke halte terakhir.",text:"\u{1F68C} Antar pulang!"},{ronde:3,jenis:"hitung",n:r,say:"Sudah sampai! Semua turun. Hitung lagi, yuk!",text:"Turun satu-satu!",awal:2.4,jeda:1,tiap:o=>{let l=e.list[r-1-o];l.halte=2,l.x=ei[2].tx+(o-(r-1)/2)*1.15,l.z=ei[2].tz,l.st="turun",l.k=0,t.nada(900,.25,"sine",.12,420)}},{ronde:3,jenis:"tunggu",t:2.6,say:"Dadah! Mereka melambai. Terima kasih, Pak Sopir!",text:"\u{1F44B} Dadah!"}]},langkah:fm,pesta:(n,t,e,i)=>fm(n,e,i),bereskan(n,t){for(let e of t.kolam)e.kosong();t.list.length=0}};function SM(n,t){let e=Ds(t.x,t.z),i=Ds(n.x,n.z)-e;i>Un/2?i-=Un:i<-Un/2&&(i+=Un),Math.abs(i)<=10?(n.tunjuk.x=n.x,n.tunjuk.z=n.z):yr(e+Math.sign(i)*10,n.tunjuk)}var wM=[-21,-16].map(n=>({sx:9,sz:-18.45,api:[[21.6,n]]})),AM=[21,16].map(n=>({sx:-9,sz:18.45,api:[[-21.6,n]]})),TM={sx:-18.45,sz:-9,api:[[-21.4,-21.6],[-15.6,-21.6]]},gm={kecil:{s:.85,lama:2.4},besar:{s:1.65,lama:4.4}},xm=["tempat sampah","api unggun"];function EM(){let n=new Ct;return n.cone("#ff5a1f",0,.5,0,.34,1,7),n.cone("#ff9a1f",.07,.38,.14,.25,.76,7),n.cone("#ffe34d",-.04,.27,.26,.17,.54,6),n.ball("#ff7a1f",0,.08,0,.32,0,.6),n.geometry()}function RM(){let n=new Ct;return n.cyl("#3c8f6a",0,.55,0,.72,.6,1.1,12),n.torus("#2c6b50",0,1.1,0,.72,.09,Math.PI/2,0,Math.PI*2,12),n.torus("#2c6b50",0,.45,0,.66,.06,Math.PI/2,0,Math.PI*2,12),n.cyl("#24302b",0,1.09,0,.64,.64,.06,12),n.cyl("#4aa67c",1.05,.12,.55,.66,.66,.14,12),n.box("#2c6b50",1.05,.25,.55,.35,.14,.14,.05),n.geometry()}function CM(){let n=new Ct;for(let t=0;t<9;t++){let e=t*Math.PI*2/9;n.ball(t%2?"#9aa3b5":"#b8c0d0",Math.cos(e)*.95,.14,Math.sin(e)*.95,.24,0,.75)}for(let t=0;t<3;t++)n.rbox("#8a5a32",0,.2+t*.06,0,1.5,.24,.24,.08,0,t*Math.PI/3,0);return n.geometry()}var _m=n=>`<svg viewBox="0 0 64 64" aria-hidden="true"><g transform="translate(32 58) scale(${n}) translate(-32 -58)"><path d="M32 4C40 18 52 26 52 40a20 18 0 0 1-40 0C12 30 18 26 20 18c4 4 6 8 6 12 6-6 8-14 6-26Z" fill="#ff5a1f"/><path d="M32 30c6 8 11 12 11 18a11 10 0 0 1-22 0c0-6 5-10 11-18Z" fill="#ffd21f"/></g></svg>`,IM={kecil:_m(.6),besar:_m(1.1)};function Th(n,t,e){let i=t.waktu();for(let s=0;s<e.api.length;s++){let r=e.api[s];if(r.kejut=Math.max(0,r.kejut-n),!r.tampil)continue;let a=r.sisa>0?(.3+.7*r.sisa)*r.s*(1+Math.sin(r.kejut*18)*r.kejut*.35):0;for(let o=0;o<5;o++){let l=o*1.2566,c=o?.34*r.s:0,u=1+Math.sin(i*9+s*2+o*2.1)*.16;e.lidah.taruh(s*5+o,r.x+Math.cos(l)*c,r.y,r.z+Math.sin(l)*c,i*1.5+o,a*(o?.8:1.25)*u,0,Math.sin(i*6+o)*.1)}r.asap-=n,r.asap<=0&&(r.sisa>0?(r.asap=.5,t.partikel("#8d94a3",r.x,r.y+r.s*1.3,r.z,Math.sin(i+s)*.3,1.3,0,.2*r.s,1.1,-.2)):r.uap>0?(r.uap--,r.asap=.14,t.partikel("#ffffff",r.x+(Math.random()-.5),r.y,r.z+(Math.random()-.5),0,1.4,0,.28,.9,-.3)):r.asap=1)}}function PM(n,t,e,i,s){if(!n)return;s.kena+=t,s.sisa=Math.max(0,1-s.kena/s.perlu),s.kejut=Math.max(s.kejut,.12);let r=i.mobil.st,a=.55,o=14,l=r.x+Math.sin(r.heading)*.6,c=r.z+Math.cos(r.heading)*.6,u=3.4,h=(s.x-l)/a,f=(s.y+.3-u+.5*o*a*a)/a,d=(s.z-c)/a;for(let p=0;p<2;p++){let v=p/120;e.partikel(p?"#8fd8ff":"#2f9bff",l+h*v,u+f*v,c+d*v,h+(Math.random()-.5)*.7,f+(Math.random()-.5)*.7,d+(Math.random()-.5)*.7,.2,a,o)}i.desis-=t,i.desis<=0&&(i.desis=.22,e.nada(240+Math.random()*120,.2,"sawtooth",.025,160))}function LM(n,t){t.tampil=!0,n.wadah[t.jenis].taruh(n.wadah[t.jenis].ambil(),t.x,0,t.z,t.putar)}var Eh=(n,t,e,i,s)=>({ronde:n,jenis:"pergi",x:t.sx,z:t.sz,say:e,text:i,tunjuk:{x:t.sx,z:t.sz,y:4.6},saatMulai(r,a){for(let o of s)LM(a,o)},langkah(r,a,o){SM(this,o.mobil.st)},bantu:["Ikuti panah di jalan, ya.","Ayo terus. Api ada di depan.","Geser ke arah panah kuning. Kita hampir sampai."]});function lc(n,t,e,i,s){let r=e.nama==="besar";return{ronde:n,jenis:"tahan",x:t.sx,z:t.sz,r:6,lama:e.perlu,say:i,text:s,bantu:["Tahan tombol air, ya.","Tekan tombol besar bergambar air. Jangan dilepas dulu.","Taruh jarimu di tombol air, lalu tunggu."],saatMulai(){e.kejut=.6},tiap:(a,o,l,c,u)=>PM(o,l,c,u,e),saatSelesai(a){e.sisa=0,e.uap=14,a.nada(520,.3,"sine",.14,1040)},puji:{say:r?"Padam! Api besar sudah mati.":"Padam! Api kecil sudah mati.",text:"\u{1F4A7} Padam!"},sesudah:2.4}}var ym={id:"pemadam",bintang:"kota_2",stiker:1,ikon:"pemadam",kendaraan:"pemadam",penanda:{x:13.2,z:-23.2,bentuk(n){n.box("#e5333f",-.2,0,0,1.2,.7,.7,.12),n.box("#e5333f",.62,.05,0,.5,.8,.7,.14),n.box("#bfe9ff",.68,.2,0,.42,.28,.76,.05),n.box("#dfe6f2",-.22,.46,0,1.2,.1,.36,.03),n.box("#35b4ff",.6,.53,0,.24,.14,.36,.05);for(let t of[-.52,.52])n.cyl("#2b3346",t,-.38,0,.2,.2,.8,10,Math.PI/2)}},mulai:{x:-9,z:-18.45,h:Math.PI/2},ajakan:{say:"Mau jadi petugas pemadam? Tekan tombol besar!",text:"Main pemadam!"},selesai:{say:"Hebat! Semua api padam. Api dipadamkan petugas pemadam. Kalau lihat api, menjauh, dan panggil orang dewasa.",text:"\u{1F692} Panggil orang dewasa!"},pasang(n,t){let e=new xe({vertexColors:!0});return{lidah:t.kolam(EM(),e,20),wadah:[t.kolam(RM(),t.lambert,4),t.kolam(CM(),t.lambert,4)],api:[],mobil:null,desis:0}},siapkan(n,t,e){let i=wM[n(2)],s=AM[n(2)],r=TM;e.mobil=t.kendaraan("pemadam"),e.desis=0,e.api.length=0;let a=n(2),o=n(2),l=([m,g],_)=>{let E=n(2),b=e.api.length;for(let A=0;A<5;A++)e.lidah.ambil();let C={x:m,z:g,putar:n(6),tampil:!1,y:E?.25:1.05,jenis:E,nama:_,s:gm[_].s,perlu:gm[_].lama,kena:0,sisa:1,uap:0,asap:b*.13,kejut:0};return e.api.push(C),C},c=l(i.api[0],a?"besar":"kecil"),u=l(s.api[0],a?"kecil":"besar"),h=l(r.api[0],o?"kecil":"besar"),f=l(r.api[1],o?"besar":"kecil"),d=o?h:f,p=o?f:h,v=m=>`Api ${m.nama}! Tahan tombol air sampai padam.`;return Th(0,t,e),[Eh(1,i,`Ada api di ${xm[c.jenis]}! Memadamkan api itu tugas petugas pemadam. Ayo ke sana, ikuti panah.`,"\u{1F692} Ke api!",[c]),lc(1,i,c,v(c),`\u{1F525} Api ${c.nama}!`),Eh(2,s,`Ada lagi, di ${xm[u.jenis]}. Ayo ke sana!`,"\u{1F692} Ayo lagi!",[u]),lc(2,s,u,v(u),`\u{1F525} Api ${u.nama}!`),Eh(3,r,"Sekarang ada dua api. Ayo ke sana!","\u{1F692} Dua api!",[h,f]),{ronde:3,jenis:"pilih",benar:"kecil",say:"Padamkan yang kecil dulu. Yang mana api kecil?",text:"Mana yang kecil?",opsi:[h,f].map(m=>({n:m.nama,svg:IM[m.nama],label:"Api "+m.nama})),bantu:["Kecil itu yang pendek. Coba lihat lagi.","Lihat apinya. Cari yang paling kecil.","Yang ini, api kecil!"],saatSalah:()=>{d.kejut=1.2},puji:{say:"Betul! Itu api kecil.",text:"\u{1F44D} Kecil!"},sesudah:1.8},lc(3,r,d,"Tahan tombol air. Padamkan api kecil.","\u{1F525} Api kecil!"),lc(3,r,p,"Sekarang api besar! Tahan lebih lama.","\u{1F525} Api besar!")]},langkah:Th,pesta:(n,t,e,i)=>Th(n,e,i),bereskan(n,t){t.lidah.kosong(),t.wadah[0].kosong(),t.wadah[1].kosong(),t.api.length=0,t.mobil=null}};var vi={x:-3.5,z:6.2},Rh=[{x:-9.6,z:1.6},{x:-6.2,z:-4},{x:1.8,z:0}],kM=3.1,Ra=[{warna:"merah",hex:"#e8364f",gelap:"#b81f38",bentuk:"lingkaran"},{warna:"kuning",hex:"#ffc019",gelap:"#c98d00",bentuk:"bintang"},{warna:"biru",hex:"#2f80ed",gelap:"#1d5cb4",bentuk:"kotak"},{warna:"hijau",hex:"#2fae57",gelap:"#1f8040",bentuk:"segitiga"}];function Ca(n,t,e,i,s,r,a,o,l){let c=t==="lingkaran"?16:t==="bintang"?10:t==="kotak"?4:3,u=f=>{let d=f*Math.PI*2/c+(t==="kotak"?Math.PI/4:0),p=t==="bintang"&&f%2?a*.48:t==="kotak"?a*1.15:t==="lingkaran"?a:a*1.2,v=Math.sin(d)*p,m=Math.cos(d)*p;return o?[i+v,s,r-m]:[i+v,s+m,r]},h=[i,s,r];for(let f=0;f<c;f++)l?n.tri(e,h,u(f),u((f+1)%c)):n.tri(e,h,u((f+1)%c),u(f))}function DM(n){let t=new Ct;t.box(n.gelap,0,.1,0,2.3,.2,2.3,.06);for(let e of[-1,1])t.box(n.hex,e*1.08,.6,0,.22,1.1,2.35,.08),t.box(n.hex,0,.6,e*1.08,2.35,1.1,.22,.08);return t.box("#ffffff",0,.62,1.22,1,.9,.06,.02),Ca(t,n.bentuk,n.hex,0,.62,1.26,.34),t.box("#6c7791",0,1.8,-1.2,.16,1.6,.16,0),t.box(n.hex,0,3.15,-1.2,2.2,2.2,.2,.3),t.box("#ffffff",0,3.15,-1.07,1.86,1.86,.08,.25),Ca(t,n.bentuk,n.hex,0,3.15,-1.01,.7),t.box("#ffffff",0,3.15,-1.33,1.86,1.86,.08,.25),Ca(t,n.bentuk,n.hex,0,3.15,-1.39,.7,!1,!0),t.geometry()}function NM(n){let t=new Ct;return t.box(n.hex,0,.6,0,1.3,1.2,1.3,.18),t.box("#ffffff",0,1.2,0,.98,.05,.98,0),Ca(t,n.bentuk,n.hex,0,1.24,0,.38,!0),t.box("#ffffff",0,.6,.66,.9,.86,.04,0),Ca(t,n.bentuk,n.hex,0,.6,.69,.32),t.geometry()}function UM(){let n=new Ct;return n.box("#39415a",0,.06,0,.7,.12,.7,.03),n.cone("#ff8c1f",0,.62,0,.28,1.05,10),n.cyl("#ffffff",0,.58,0,.14,.18,.16,10),n.geometry()}function FM(){let n=new Ct;return n.cone("#c98d52",0,.55,0,1.3,1.1,9),n.cone("#b87c44",.9,.35,.5,.8,.7,8),n.ball("#d9a066",-.9,.15,.6,.28,0),n.ball("#b87c44",-.5,.12,1.1,.2,0),n.geometry()}var vm=[[-12.2,4.2],[-11.2,-3.6],[-8,-6],[1.2,-5.4],[4.4,-2.6],[-9.4,10.6],[1.8,11]];function OM(n,t,e){let i=1.6-.4*Math.cos(t)-2.85*Math.sin(t),s=.6-.4*Math.sin(t)+2.85*Math.cos(t),r=.55,a=Math.sin(n.heading),o=Math.cos(n.heading);e.x=n.x+r*o+s*a,e.y=i+.35,e.z=n.z-r*a+s*o}var cc={x:0,y:0,z:0},zM=.7;function Mm(n,t,e){let i=t.waktu(),s=e.kendaraan,r=e.kini;e.lengan+=((r&&r.st==="angkut"?-.4:0)-e.lengan)*Math.min(1,n*7),s.mesh.lengan.rotation.x=e.lengan;for(let a=0;a<e.kotak.length;a++){let o=e.kotak[a];o.geleng=Math.max(0,o.geleng-n),o.senang=Math.max(0,o.senang-n);let l=o.geleng>0?Math.sin(o.geleng*22)*Math.min(1,o.geleng):0,c=1+Math.sin(o.senang*16)*o.senang*.12;e.wadah[o.w].taruh(0,o.x+l*.35,0,o.z,l*.22,c,0,l*.1)}for(let a=0;a<e.benda.length;a++){let o=e.benda[a],l=o.x,c=o.y,u=o.z,h=0,f=1;o.st==="tunggu"?(c=Math.abs(Math.sin(i*3))*.22,h=Math.sin(i*1.4)*.25):o.st==="angkut"?(o.k=Math.min(1,o.k+n/.45),OM(s.st,e.lengan,cc),l=o.x+(cc.x-o.x)*o.k,c=cc.y*o.k,u=o.z+(cc.z-o.z)*o.k,h=s.st.heading*o.k,f=1-.15*o.k,o.dx=l,o.dy=c,o.dz=u):o.st==="lempar"&&(o.k=Math.min(1,o.k+n/zM),l=o.dx+(o.x-o.dx)*o.k,c=o.dy+(o.y-o.dy)*o.k+Math.sin(o.k*Math.PI)*2.2,u=o.dz+(o.z-o.dz)*o.k,f=.85+.15*o.k,o.k>=1&&(o.st=o.akhir)),e.balok[o.w].taruh(0,l,c,u,h,f)}}function bm(n,t,e,i,s){n.st="lempar",n.k=0,n.x=t,n.y=e,n.z=i,n.akhir=s}function BM(n,t,e){for(let i=0;i<4;i++)t.wadah[i].kosong(),t.balok[i].kosong();t.benda.length=0,t.kini=null,t.kotak.length=0;for(let i=0;i<e.length;i++){let s=Rh[e.length===2?i*2:i],r=e[i];t.wadah[r].ambil(),t.kotak.push({w:r,x:s.x,z:s.z,geleng:0,senang:.5});for(let a=0;a<8;a++){let o=a*.785;n.partikel("#efe2c4",s.x+Math.cos(o)*1.3,.3,s.z+Math.sin(o)*1.3,Math.cos(o)*1.5,1.6,Math.sin(o)*1.5,.28,.6,3)}}}function uc(n,t,e,i){let s=t.indexOf(e),r=Rh[t.length===2?s*2:s],a=Ra[e],o=a.bentuk==="kotak"?"persegi":a.bentuk,l=`${a.warna}, gambarnya ${o}`;return{ronde:n,jenis:"antar",r:kM,tunjukBenar:n===1,benda:{x:vi.x,z:vi.z,warna:a.warna},tujuan:t.map((c,u)=>{let h=Rh[t.length===2?u*2:u];return{x:h.x,z:h.z,warna:Ra[c].warna}}),say:`Ambil balok ${l}. Antar ke kotak ${a.warna}.`,text:`Ke kotak ${a.warna}!`,bantu:["Lihat warnanya. Cari kotak yang warnanya sama.",`Balokmu ${l}. Cari gambar ${o} yang besar.`,`Ikuti panah. Itu kotak ${a.warna}.`],saatMulai(c,u){i&&BM(c,u,t),u.kini={w:e,st:"lempar",k:0,x:vi.x,y:0,z:vi.z,dx:vi.x,dy:6,dz:vi.z,akhir:"tunggu"},u.benda.push(u.kini),u.balok[e].ambil()},ambil(c,u){let h=u.kini;h.st="angkut",h.k=0,h.x=vi.x,h.z=vi.z,c.nada(220,.35,"square",.07,520)},taruh(c,u,h){bm(h.kini,r.x,.2,r.z,"masuk"),h.kotak[s].senang=1,h.kini=null,u.nada(600,.2,"triangle",.15,900),u.nada(900,.25,"triangle",.15,1200,.18);for(let f=0;f<10;f++){let d=f*.63;u.partikel(a.hex,r.x,1.5,r.z,Math.cos(d)*2.5,4,Math.sin(d)*2.5,.2,.9,8)}},kembali(c,u,h){bm(h.kini,vi.x,0,vi.z,"tunggu")},saatSalah(c,u,h){for(let f=0;f<h.kotak.length;f++)Ra[h.kotak[f].w].warna===c.warna&&(h.kotak[f].geleng=1.3)},puji:{say:`Betul! Balok ${a.warna} masuk ke kotak ${a.warna}.`,text:"\u{1F44D} Cocok!"},sesudah:2.6}}var Sm={id:"ekskavator",bintang:"kota_3",stiker:2,ikon:"ekskavator",kendaraan:"ekskavator",penanda:{x:-21.8,z:26.5,bentuk(n){n.box("#39415a",0,-.34,0,1.3,.32,.7,.14),n.box("#ffb400",-.15,-.02,0,.9,.36,.7,.1),n.box("#ffb400",-.35,.35,0,.5,.46,.5,.08),n.box("#bfe9ff",-.32,.39,0,.38,.24,.56,.03),n.rbox("#ffc928",.34,.36,0,.18,.86,.24,.05,0,0,-.7),n.rbox("#ffc928",.74,.36,0,.16,.7,.2,.04,0,0,.55),n.box("#7a8399",.9,0,0,.38,.3,.44,.08)}},mulai:{x:-.6,z:11.6,h:Math.PI},ajakan:{say:"Mau menjalankan ekskavator? Tekan tombol besar!",text:"Main ekskavator!"},selesai:{say:"Hebat! Semua balok sudah di kotak yang warnanya sama.",text:"\u{1F389} Pintar!"},pasang(n,t){return{wadah:Ra.map(e=>t.kolam(DM(e),t.lambert,1)),balok:Ra.map(e=>t.kolam(NM(e),t.lambert,1)),kerucut:t.kolam(UM(),t.lambert,vm.length),tanah:t.kolam(FM(),t.lambert,1),kotak:[],benda:[],kini:null,kendaraan:null,lengan:0}},siapkan(n,t,e){e.kendaraan=t.kendaraan("ekskavator"),e.lengan=0,e.kotak.length=0,e.benda.length=0,e.kini=null;for(let[c,u]of vm)e.kerucut.taruh(e.kerucut.ambil(),c,0,u);e.tanah.taruh(e.tanah.ambil(),-10.2,0,-5.6);let i=c=>{let u=[0,1,2,3];for(let h=3;h>0;h--){let f=n(h+1),d=u[h];u[h]=u[f],u[f]=d}return u.slice(0,c)},s=i(2),r=i(3),a=i(3),o=a[n(3)],l=a[(a.indexOf(o)+1+n(2))%3];return[uc(1,s,s[n(2)],!0),uc(2,r,r[n(3)],!0),uc(3,a,o,!0),uc(3,a,l,!1)]},langkah:Mm,pesta(n,t,e,i){Mm(n,e,i),i.kendaraan.mesh.lengan.rotation.x=-.3+Math.sin(t*6)*.3;for(let s=0;s<i.kotak.length;s++)i.kotak[s].senang<=0&&(i.kotak[s].senang=.8)},bereskan(n,t){for(let e=0;e<4;e++)t.wadah[e].kosong(),t.balok[e].kosong();t.kerucut.kosong(),t.tanah.kosong(),t.kendaraan&&(t.kendaraan.mesh.lengan.rotation.x=0),t.kotak.length=0,t.benda.length=0,t.kini=null,t.kendaraan=null,t.lengan=0}};var Ge=Math.PI,GM={kanan:[-.1,1.6,3],kiri:[Ge-.1,2,-3]},Ph=7,VM=3.5,HM=4.5,WM=2.5,mr=[{sb:"x",garis:4,arah:1,lajur:-18.45,h:Ge/2,tx:4.3,tz:-20.9,awal:"merah"},{sb:"x",garis:-7.5,arah:-1,lajur:18.45,h:-Ge/2,tx:-7.8,tz:20.9,awal:"hijau"},{sb:"z",garis:2.5,arah:-1,lajur:-18.45,h:Ge,tx:-20.9,tz:3.9,awal:"merah"}],Ch=(n,t)=>n.sb==="x"?{x:n.garis-n.arah*t,z:n.lajur}:{x:n.lajur,z:n.garis-n.arah*t},XM=["merah","kuning","hijau"],Lh=[5.05,3.9,2.75],Mi=.5,Ps=[{x:-18.45,dari:14,henti:4.2,h:Ge,cat:"#4aa8ff"},{x:-15.55,dari:-11,henti:-3.6,h:0,cat:"#ffd23f"}];function qM(n,t,e,i,s){let r=Math.sin(s),a=Math.cos(s),o=t.p,l=t.n;for(let c=0;c<o.length;c+=3)n.p.push(e+o[c]*a+o[c+2]*r,o[c+1],i-o[c]*r+o[c+2]*a),n.n.push(l[c]*a+l[c+2]*r,l[c+1],-l[c]*r+l[c+2]*a);for(let c of t.c)n.c.push(c)}var Em=(n,t,e,i,s,r=.1)=>n.cyl(t,0,e,i,s,s,r,20,Ge/2);function jM(){let n=new Ct;return n.cyl("#5a6580",0,1.1,-.1,.16,.2,2.2,8),n.box("#ffc928",0,3.9,-.14,1.66,3.72,.34,.12),n.box("#2b3346",0,3.9,.02,1.46,3.52,.3,.1),["#5c2630","#5a4a20","#1f4a30"].forEach((t,e)=>{Em(n,t,Lh[e],.18,.47),n.box("#171d2b",0,Lh[e]+.52,.3,.9,.09,.34,0)}),n}function YM(n){let t=new Ct;if(Em(t,["#ff2f45","#ffd000","#19d463"][n],0,0,.5),t.torus("#fff",0,0,.06,.53,.05,0,0,Ge*2,24),n===0){t.box("#fff",0,-.13,.09,.42,.3,.04,0);for(let e=0;e<4;e++)t.box("#fff",-.165+e*.11,.14+(e===1||e===2?.04:0),.09,.085,.3,.04,0);t.rbox("#fff",-.27,-.08,.09,.09,.26,.04,0,0,0,.7)}else n===1?(t.box("#2b2238",0,.08,.09,.14,.46,.04,0),t.box("#2b2238",0,-.29,.09,.14,.14,.04,0)):(t.box("#fff",0,-.12,.09,.18,.34,.04,0),t.tri("#fff",[-.32,.03,.11],[.32,.03,.11],[0,.38,.11]));return t.geometry()}function ZM(){let n=new Ct;n.box("#ffffff",0,.72,0,1.9,.62,3.2,.28),n.box("#ffffff",0,1.3,-.25,1.7,.66,1.7,.25),n.box("#9fdcff",0,1.36,-.25,1.76,.38,1.4,.05),n.box("#9fdcff",0,1.36,-.25,1.4,.38,1.76,.05);for(let t of[-.9,.9])for(let e of[-1.05,1.05])n.cyl("#222838",t,.46,e,.46,.46,.36,12,0,0,Ge/2);for(let t of[-.58,.58])n.box("#fff6b0",t,.82,1.6,.4,.26,.08,0);return n.geometry()}function JM(){let n=new Ct;for(let t of[-.18,.18])n.box("#33415f",t,.48,0,.28,.96,.3,.08);n.box("#12998a",0,1.42,0,.76,.94,.46,.16),n.ball("#e8b48c",0,2.2,0,.34,1),n.ball("#3a2a22",0,2.34,-.05,.34,1,.8);for(let t of[-.13,.13])n.ball("#2b2238",t,2.22,.32,.045,0);return n.box("#12998a",-.48,1.38,0,.18,.8,.22,.07),n.rbox("#12998a",.52,1.4,0,.18,.72,.22,.07,0,0,.55),n.ball("#e8b48c",.73,1.08,0,.13,0),n.geometry()}var wm=(n,t)=>`<svg viewBox="0 0 64 64" aria-hidden="true"><path ${n?'transform="matrix(-1 0 0 1 64 0)" ':""}d="M6 16h28V4l26 20-26 20V32H6Z" fill="#2457c5"/><text x="32" y="62" text-anchor="middle" font-size="18" font-weight="900" fill="#1d3557">${t}</text></svg>`,$M='<svg viewBox="0 0 64 64" aria-hidden="true"><g stroke="#2457c5" stroke-width="6" fill="none" stroke-linecap="round"><circle cx="20" cy="12" r="7"/><path d="M20 20v22M20 42l-7 18M20 42l7 18M20 26l16 14"/><circle cx="48" cy="28" r="6"/><path d="M48 35v13M48 48l-5 12M48 48l5 12M48 38l-12 2"/></g></svg>',KM='<svg viewBox="0 0 64 64" aria-hidden="true"><g stroke="#8b96ad" stroke-width="6" fill="none" stroke-linecap="round"><circle cx="38" cy="10" r="7"/><path d="M36 20L28 38M28 38l14 8-4 14M28 38L14 54M34 24l16 8M34 24l-18 2"/></g><path d="M8 8l48 48" stroke="#e8364f" stroke-width="7" stroke-linecap="round"/></svg>';function kh(n,t,e){let i=mr[t],s=XM.indexOf(e);n.fase[t]=e;for(let r=0;r<3;r++){let a=Math.sin(i.h+Ge),o=Math.cos(i.h+Ge);n.lampu[r].taruh(t,i.tx+a*.27,r===s?Lh[r]:-9,i.tz+o*.27,i.h+Ge,r===s?1:0)}}function hc(n,t,e,i,s){n.say=e,n.text=i,n.bantu=s,t.ucap(e,i,3)}var Ia=["Merah, berhenti. Lepas jarimu.","Tunggu lampu hijau di bawah.","Diam dulu, ya."],Am=["Lampu hijau artinya jalan. Geser jarimu.","Ikuti panah. Hijau, ayo jalan.","Taruh jari, lalu dorong ke atas."];function Ih(n,t){let e=mr[n],i=Ch(e,-.2),s=Ch(e,n===1?-4.5:-5),r=Ch(e,3.2),a=mr[n-1],o=(c,u)=>c.lampu(a&&Math.hypot(t.st.x-a.tx,t.st.z-a.tz)<7?"hijau":u),l=(c,u,h)=>{kh(u,n,h),o(c,h)};return{ronde:n?2:1,jenis:"patuh",garis:{x:i.x,z:i.z,r:5},henti:r,x:s.x,z:s.z,tunjuk:{x:e.tx,z:e.tz,y:7.2},boleh:(c,u)=>u.boleh,saatMulai(c,u){u.boleh=!1,u.t=0,u.puji=!1,l(c,u,e.awal),t.par.laju=Ph},langkah(c,u,h){let f=t.st,d=(e.garis-f[e.sb])*e.arah,p=h.fase[n];if(o(u,p),h.boleh)return;let v=!u.bicara();p==="hijau"?d<13&&(v||d<7)&&Math.abs(f[e.sb==="x"?"z":"x"]-e.lajur)<3&&(l(u,h,"kuning"),h.t=0,t.par.laju=VM,hc(this,u,"Lampu kuning! Pelan-pelan.","\u{1F7E1} Pelan!",Ia)):p==="kuning"?(h.t+=c,h.t>=WM&&v&&(l(u,h,"merah"),h.t=0,hc(this,u,"Lampu merah. Berhenti.","\u270B Berhenti!",Ia))):d<8&&Math.abs(f.speed)<1&&(!h.puji&&v&&u.dorong()<.1&&(h.puji=!0,hc(this,u,"Bagus, kamu berhenti. Tunggu hijau.","\u270B Tunggu",Ia)),h.t+=c,h.t>=HM&&!u.bicara()&&(l(u,h,"hijau"),h.boleh=!0,t.par.laju=Ph,hc(this,u,"Lampu hijau! Ayo jalan.","\u2B06\uFE0F Jalan!",Am),u.nada(660,.15,"triangle",.14,990)))},...[{say:"Lampu merah, berhenti. Maju sampai garis putih.",text:"\u{1F6A6} Lihat lampu!",bantu:Ia},{say:"Lampu hijau. Ayo jalan.",text:"\u{1F6A6} Lihat lampu!",bantu:Am},{say:"Satu lampu lagi. Merah berhenti, hijau jalan.",text:"\u{1F6A6} Satu lagi!",bantu:Ia}][n],puji:{say:["Hebat! Merah berhenti, hijau jalan.","Pintar! Kuning bersiap, merah berhenti.","Kamu pengemudi yang sabar!"][n],text:"\u{1F44D} Hebat!"},sesudah:2}}function Rm(n,t,e){for(let i of n.pagar)i.mati=!t;n.gerbang.mati=!e}function Tm(n,t){if(!t.gandeng)return;let e=n.posisi(),i=e.x-Math.cos(e.h)*.85,s=e.z+Math.sin(e.h)*.85,r=n.arahKamera(),a=Math.sin(r),o=Math.cos(r),l=-((i-e.x)*a+(s-e.z)*o);l>0&&(i+=a*l*2.2,s+=o*l*2.2),t.dewasa.taruh(0,i,0,s,e.h)}function QM(n,t){if(t.jalan)for(let e=0;e<2;e++){let i=Ps[e],s=i.henti-t.z[e],r=Math.abs(s);if(r>0){let a=Math.min(r,(t.jalan===1?r>5?.6:0:Math.min(5,r*1.3+.4))*n);t.z[e]+=Math.sign(s)*a,t.mobil.taruh(e,i.x,0,t.z[e],i.h)}}}function tb(n,t){t.tahap="kaki",n.naik("mobil",{x:-22.8,z:Mi,h:Ge/2}),n.turun(-22.8,Mi,Ge/2),Rm(t,!0,!0),kh(t,2,""),t.tiang3.visible=!1,t.dewasa.ambil(),t.dewasa.taruh(0,-22.4,0,Mi+1.2,Ge/2)}var Cm={id:"lampu",bintang:"kota_4",stiker:3,ikon:"lampu",kendaraan:"mobil",par:{jalur:1.45,laju:Ph},penanda:{x:-12.6,z:6,bentuk(n){n.box("#2b3346",0,.1,0,.7,1.5,.5,.12),["#ff2f45","#ffd000","#19d463"].forEach((t,e)=>{for(let i of[-.25,.25])n.ball(t,0,.56-e*.46,i,.2,1)})}},mulai:{x:-10,z:-18.45,h:Ge/2},ajakan:{say:"Mau belajar lampu lalu lintas? Tekan tombol besar!",text:"Main lampu!"},selesai:{say:"Hebat! Merah berhenti, hijau jalan. Kalau menyeberang, selalu pegang tangan orang dewasa.",text:"\u{1F389} Anak hebat!"},pasang(n,t){let e=new Ct,i=jM(),s=new Ct;for(let u of mr){qM(u===mr[2]?s:e,i,u.tx,u.tz,u.h+Ge);let h=Math.sign(u.lajur)*18.38;u.sb==="x"?e.box("#fff",u.garis,.053,h,.45,.014,2.65,0):e.box("#fff",h,.053,u.garis,2.65,.014,.45,0)}for(let u=-2;u<=2;u++)e.box("#fff",-17+u*1.12,.056,Mi,.62,.014,3.4,0);e.box("#fff",-15.62,.053,-1.8,2.65,.014,.35,0);let r=(u,h,f,d)=>{let p={x0:u,x1:h,z0:f,z1:d,y0:0,y1:3,cam:!1,mati:!0};return t.padat.push(p),p},a=new xe({vertexColors:!0}),o=t.tambah(new Nt(e.geometry(),t.lambert));o.visible=!1;let l=t.tambah(new Nt(s.geometry(),t.lambert));l.visible=!1;let c={jalanan:o,tiang3:l,pagar:[r(-23.8,-11.2,Mi+1.5,Mi+1.9),r(-23.8,-11.2,Mi-1.9,Mi-1.5),r(-24,-23.6,-1.4,2.4),r(-11.6,-11.2,-1.4,2.4)],gerbang:r(-20.3,-19.9,-1.4,2.4),lampu:[0,1,2].map(u=>t.kolam(YM(u),a,3)),mobil:t.kolam(ZM(),t.lambert,2),dewasa:t.kolam(JM(),t.lambert,1),fase:["","",""],z:[0,0],jalan:0,tahap:"",gandeng:!1,boleh:!1,t:0,puji:!1};for(let u=0;u<2;u++)c.mobil.warna(u,Ps[u].cat);return c},siapkan(n,t,e){let i=t.kendaraan("mobil");Object.assign(e,{st:i.st,tahap:"mobil",jalan:0,gandeng:!1,boleh:!1,t:0}),e.jalanan.visible=e.tiang3.visible=!0;for(let a=0;a<3;a++)for(let o of e.lampu)o.ambil();mr.forEach((a,o)=>kh(e,o,a.awal));let s=(a,o,l,c)=>({ronde:3,jenis:"pilih",benar:a,say:o,text:a==="kanan"?"\u{1F449} Kanan?":"\u{1F448} Kiri?",opsi:[{n:"kiri",label:"Kiri",svg:wm(!0,"KIRI")},{n:"kanan",label:"Kanan",svg:wm(!1,"KANAN")}],bantu:[l,`${a==="kanan"?"Kanan":"Kiri"} itu panah yang ke ${a}.`,`Ketuk yang ini, ${a}.`],puji:{say:c,text:"\u{1F440} Lihat!"},sesudah:3.2,saatMulai:u=>u.lihat(Ge/2),saatSelesai:u=>u.lihat(...GM[a])}),r=[{n:"pegang",label:"Pegang tangan",svg:$M},{n:"lari",label:"Lari sendiri",svg:KM}];return n(2)&&r.reverse(),[Ih(0,i),Ih(1,i),Ih(2,i),{ronde:3,jenis:"tunggu",t:2.8,say:"Sekarang kita mau menyeberang. Kita jalan kaki, ya.",text:"\u{1F6B6} Jalan kaki"},{ronde:3,jenis:"pergi",x:-20.9,z:Mi,r:.7,say:"Ayo ke tepi zebra cross. Lalu berhenti.",text:"\u{1F993} Ke zebra!",saatMulai:tb},{ronde:3,jenis:"pilih",benar:"pegang",opsi:r,say:"Berhenti di tepi jalan. Menyeberang itu bagaimana?",text:"Bagaimana?",bantu:["Jangan lari sendiri. Cari tangan orang dewasa.","Pilih gambar anak yang bergandengan.","Yang ini, pegang tangan."],saatSelesai:()=>{e.gandeng=!0},puji:{say:"Betul! Selalu pegang tangan orang dewasa saat menyeberang.",text:"\u{1F91D} Gandeng!"},sesudah:3},{...s("kanan","Tengok kanan dulu. Ketuk panah kanan.","Mobil terdekat datang dari kanan. Tengok kanan.","Di kanan ada mobil."),saatMulai:a=>{a.lihat(Ge/2),e.jalan=1;for(let o=0;o<2;o++)e.mobil.ambil(),e.z[o]=Ps[o].dari,e.mobil.taruh(o,Ps[o].x,0,e.z[o],Ps[o].h)}},s("kiri","Sekarang tengok kiri.","Lihat juga sebelah kiri.","Di kiri juga ada mobil."),s("kanan","Tengok kanan sekali lagi.","Sekali lagi ke kanan.","Sudah tengok kanan dan kiri."),{ronde:3,jenis:"tunggu",say:"Tunggu sampai semua mobil berhenti. Diam dulu, ya.",text:"\u270B Tunggu",saatMulai:a=>{a.lihat(Ge/2),e.jalan=2,e.t=0},langkah:a=>{e.t+=a},sampai:()=>e.t>2&&e.z[0]===Ps[0].henti&&e.z[1]===Ps[1].henti,puji:{say:"Mobilnya sudah berhenti. Kamu hebat, mau menunggu!",text:"\u{1F44D} Sabar!"},sesudah:2.4},{ronde:3,jenis:"pergi",x:-13.2,z:Mi,r:1,rem:!1,say:"Ayo menyeberang di zebra cross. Jalan saja, jangan lari.",text:"\u{1F6B6} Menyeberang!",bantu:["Geser jarimu ke atas, pelan-pelan.","Ikuti panah sampai seberang.","Terus jalan lurus ke depan."],saatMulai:()=>{e.gerbang.mati=!0}},{ronde:3,jenis:"tunggu",t:1.5,say:"Sudah sampai di seberang dengan selamat!",text:"\u{1F389} Selamat!"}]},langkah(n,t,e){if(e.tahap==="kaki"){QM(n,e),Tm(t,e);return}let i=e.st,s=i.x-Zt(i.x,-11,11),r=i.z-Zt(i.z,-11,11),a=Math.hypot(s,r),o=0,l=0,c;a>.001?(o=s/a,l=r/a,c=a-6):Math.abs(i.x)>Math.abs(i.z)?(o=Math.sign(i.x),c=Math.abs(i.x)-17):(l=Math.sign(i.z),c=Math.abs(i.z)-17);let u=(Zt(c,.8,2.2)-c)*Math.min(1,8*n);i.x+=o*u,i.z+=l*u;let h=Ze(Math.atan2(-l,o)-i.heading);i.heading=Ze(i.heading+(Math.abs(h)>.35?h-Math.sign(h)*.35:h*Math.min(1,2*n)))},pesta:(n,t,e,i)=>Tm(e,i),bereskan(n,t){for(let e of t.lampu)e.kosong();t.mobil.kosong(),t.dewasa.kosong(),t.jalanan.visible=t.tiang3.visible=!1,Rm(t,!1,!1),Object.assign(t,{tahap:"",jalan:0,gandeng:!1,boleh:!1})}};var Im=[mm,ym,Sm,Cm].filter(Boolean);var eb={bg:"#cdefff",senja:"#6a4fb8",malam:"#0b1035"},Pm={id:"kota",siapkan:eh,buat(n,t){let e=t||hp(n.lembut,n.lambert),i=em(n.lambert),s=sm(Vl.length),r=Vl.map(()=>n.bayang.ambil()),a=new he,o=new oe,l={id:"mobil",mesh:i,st:Be,rumah:{x:4.2,z:5.6,h:Math.PI},bebas:!0,par:Ea.mobil,slot:1},c=(R,F,L,k)=>({id:R,mesh:F,st:oc(),rumah:{x:L,z:k,h:Math.PI/2},bebas:!1,par:Ea[R],kotak:e.parkir[R],slot:n.bayang.ambil()}),u=[l,c("bus",cm(n.lambert),-13,-27.6),c("pemadam",um(n.lambert),13.2,-27.6),c("ekskavator",hm(n.lambert),-26.5,26.5)];o.add(e.sky,e.group,s,...u.map(R=>R.mesh.g));let h=0,f=!1,d=0,p={x:0,y:0,z:0,tampil:!1},v=Qp("kota",{grup:o,alat:n,gerbang:e.gerbang}),m=!1,g=0;function _(R,F){let L=m?1:0;g!==L&&(g=F?L:L>g?Math.min(1,g+R/2):Math.max(0,g-R/2),y.scene.fog.near=60+30*g,y.scene.fog.far=170+60*g,e.awan(16*g)),e.jauh(m,I.x,I.z)}function E(){let R=xa()?"Tekan tombol panah":"Geser jarimu";switch(M.goal){case"stars":return M.got?["Cari bintang lagi! Ikuti panah.","\u2B50 Cari bintang!"]:[`Ayo cari bintang! ${R}, ikuti panah kuning.`,"\u2B50 Cari bintang!"];case"car":return["Ayo naik mobil merah! Ikuti panah.","\u{1F697} Naik mobil!"];case"rocket":return M.mode==="car"?["Jalan ke roket, yuk! Ikuti panah.","\u{1F680} Ke roket!"]:["Ayo ke roket besar! Ikuti panah.","\u{1F680} Ke roket!"];default:return["Hebat! Sekarang bebas jalan-jalan.","\u{1F389} Bebas main!"]}}function b(R){let F=M.got<5?"stars":M.drove?M.launched?M.got<10?"stars":"free":"rocket":"car";if(F!==M.goal&&(M.goal=F,R)){let[L,k]=E();Ft(L,k)}}function C(){let R=M.got>=5?M.drove?M.launched?3:2:1:0;R>d&&(d=R,y.hooks.bintang("kota_0",R))}function A(){Yl(M.got<5?"<b>"+"\u2605".repeat(M.got)+"</b>"+"\u2605".repeat(5-M.got):`<b>\u2605</b> ${M.got}`,`${M.got} bintang`)}function x(R){for(let F=0;F<M.stars.length;F++){let L=M.stars[F];if(!L.got&&M.mode!=="rocket"&&M.mode!=="pesawat"&&!M.dalamMisi){let O=M.mode==="car"?2.3:1.35;if((I.x-L.x)**2+(I.z-L.z)**2<O*O&&Math.abs(I.y+1-L.y)<2.2){L.got=!0,L.pop=.5,M.got++,y.hooks.sound("correct");for(let Z=0;Z<14;Z++)y.parts.emit(Z%2?"#ffd21f":"#fff",L.x,L.y,L.z,Math.cos(Z*.9)*3.5,1+Math.random()*4,Math.sin(Z*.9)*3.5,.2,.7,7);A();let H=Qn[M.got-1]+"!";if(M.got===5){b(!1);let[Z,z]=E();Ft(`${H} Hebat! ${Z}`,z)}else M.got===10?(Ft(`${H} Semua bintang sudah terkumpul! Luar biasa!`,"\u{1F31F} Semua!"),y.hooks.sound("win"),b(!1)):(Ft(H,"\u2B50 "+M.got,1),M.hintSay=E()[0]);C()}}L.pop>0&&(L.pop-=R);let k=L.got?M.dalamMisi?0:Math.max(0,L.pop)*3:1;a.position.set(L.x,L.y+Math.sin(M.t*2.4+F)*.18+(L.got?(.5-L.pop)*3:0),L.z),a.rotation.set(0,M.t*2+F,0),a.scale.setScalar(k),a.updateMatrix(),s.setMatrixAt(F,a.matrix),y.blobs.set(r[F],L.x,L.y-1.02,L.z,L.got||M.dalamMisi?0:1.2)}s.instanceMatrix.needsUpdate=!0}function T(R){let F=!M.dalamMisi&&Math.abs(I.x-da.x)<3.1&&Math.abs(I.z-da.z)<da.half&&M.mode!=="rocket"&&M.mode!=="pesawat";if(F){f||(Ft(M.mode==="car"?"Byur byur! Mobilnya dicuci!":"Hihi, basah! Ini tempat cuci mobil.","\u{1FAE7} Cuci cuci!",1),Ae(900,.5,"sine",.06,1500));for(let L=0;L<2;L++)y.parts.emit(L?"#fff":"#bfeaff",I.x+(Math.random()-.5)*4,3.4,I.z+(Math.random()-.5)*3,0,-3,0,.14+Math.random()*.2,.8,3)}else f&&(h=2.5);f=F,h>0&&(h-=R,Math.random()<R*14&&y.parts.emit(Math.random()<.5?"#fff":"#fff29a",I.x+(Math.random()-.5)*3,.6+Math.random()*1.8,I.z+(Math.random()-.5)*3,0,.8,0,.15,.5))}function N(R){let F=v.bintangDekat(),L=v.titik(F);return L?(R.x=L.x,R.z=L.z,R.y=F&&L.x===F.x&&L.z===F.z?3.4:3,R):(R.x=0,R.z=0,R.y=3,R)}return{id:"kota",grup:o,padat:e.solids,lis:e.eaves,pudar:e.faders,fisika:{gravitasi:25,lompat:9.2,laju:6.4,batas:Qu,tepi:35.5,pagar:Jn,lowong:31.6,amanBatas:30,aman:{x:0,z:12}},tanah:(R,F)=>(R-gi.x)**2+(F-gi.z)**2<32?.22:0,langit:{...eb,dekat:60,jauh:170,kubah:e.sky},mulai:{x:0,z:11,yaw:Math.PI},landasan:{x:gi.x,z:gi.z,turun:6.4,parkir:{x:9.4,z:-21.8,h:-Math.PI/2}},jalan:{pusat:Ss,sudut:ts},antar:cf,kendaraan:u,misi:Im,sapaan:cp,tercebur:{say:"Byur! Ayo kembali ke kota.",text:"\u{1F4A6} Byur!"},sesi(){let R=M.ingat.kota;v.sesi(),m=!1,g=0,e.awan(0),M.stars=R?R.stars:Vl.map(([F,L,k])=>({x:F,y:k+1.1,z:L,got:!1,pop:0})),M.goal=R?R.goal:"stars",d=R?R.savedStars:0,h=0,f=!1,A(),Rs(Cn().stiker)},keluar(){M.ingat.kota={stars:M.stars,goal:M.goal,savedStars:d}},misiMulai(R){s.visible=!1,R.id==="pemadam"&&e.tiang(!1)},misiUsai(){s.visible=!0,e.tiang(!0),A()},halo(){return{say:xa()?"Halo! Ayo cari bintang! Tekan tombol panah. Spasi untuk lompat.":"Halo! Ayo cari bintang! Geser jarimu untuk jalan.",text:"\u2B50 Cari bintang!",boleh:()=>!M.got}},langkah(R){x(R),T(R),v.langkah(R),_(R)},petak:v,terbang(R,F){m=!!R,_(0,F)},gambar(R){e.tick(R)},tampil(R){o.visible=R},sudahNyetir(){b(!0),C()},meluncur(){b(!1),C()},pulang(){b(!1),C()},petunjuk(){let[R,F]=E();return{say:R,text:F}},tujuan(){let R=p;if(R.tampil=M.mode!=="rocket",Math.max(Math.abs(I.x),Math.abs(I.z))>Qu+.5)return N(R);if(M.goal==="stars"){let F=1e9;R.x=R.y=R.z=0;for(let L of M.stars)if(!L.got){let k=(L.x-I.x)**2+(L.z-I.z)**2;k<F&&(F=k,R.x=L.x,R.z=L.z,R.y=L.y+1.7)}}else M.goal==="car"?(R.x=Be.x,R.z=Be.z,R.y=4,R.tampil=R.tampil&&M.mode!=="car"):M.goal==="rocket"?(R.x=gi.x,R.z=gi.z,R.y=11.6):R.tampil=!1;return R},lepas(){v.lepas()}}}};var Dh={};af(Dh,{BackSide:()=>Ue,BoxGeometry:()=>Hn,BufferGeometry:()=>ve,CanvasTexture:()=>Ii,CircleGeometry:()=>Wr,Color:()=>Pt,ConeGeometry:()=>ms,CylinderGeometry:()=>qi,DoubleSide:()=>un,DynamicDrawUsage:()=>Tn,Float32BufferAttribute:()=>Xt,Group:()=>oe,IcosahedronGeometry:()=>Wn,InstancedMesh:()=>qe,Mesh:()=>Nt,MeshBasicMaterial:()=>xe,MeshLambertMaterial:()=>je,Object3D:()=>he,PlaneGeometry:()=>Xn,Points:()=>ps,PointsMaterial:()=>Xi,SRGBColorSpace:()=>Xe,SphereGeometry:()=>Li,TorusGeometry:()=>qn,Vector3:()=>W});var Nh={};af(Nh,{Bld:()=>Ct,C:()=>Be,ICONS:()=>Ui,P:()=>I,PAR:()=>Ea,PI:()=>an,R:()=>y,S:()=>M,TAU:()=>Kn,WORDS:()=>Qn,big:()=>hr,bintang:()=>Yl,buatSt:()=>oc,cam:()=>ht,clamp:()=>Zt,ease:()=>Pe,engineOff:()=>Ni,engineSet:()=>Xl,entry:()=>pr,flash:()=>on,groundAt:()=>En,input:()=>Ut,keyboardOnly:()=>xa,makeKolam:()=>Ts,pasangModus:()=>fp,petakDekat:()=>ac,pulangkan:()=>ws,say:()=>Ft,simpanan:()=>Cn,smooth:()=>As,starGeometry:()=>lr,stikerZona:()=>Ep,tambahMisi:()=>Vp,tambahSapaan:()=>Hp,tone:()=>Ae,tulisSimpanan:()=>oh,utter:()=>xi,wrap:()=>Ze});function Uh(n,t,e){let i=new Wn(n,t),s=i.attributes.position,r=[],a=new Pt;for(let o=0;o<s.count;o+=3){let l=(s.getX(o)+s.getX(o+1)+s.getX(o+2))/3/n,c=(s.getY(o)+s.getY(o+1)+s.getY(o+2))/3/n,u=(s.getZ(o)+s.getZ(o+1)+s.getZ(o+2))/3/n;a.set(e(l,c,u));for(let h=0;h<3;h++)r.push(a.r,a.g,a.b)}return i.setAttribute("color",new Xt(r,3)),new Nt(i,new je({vertexColors:!0,emissive:"#222a44",fog:!1}))}function Lm(){let n=new oe,t=[],e=7,i=()=>(e=e*16807%2147483647)/2147483647;for(let h=0;h<500;h++){let f=i()*6.283,d=i()*2-1,p=Math.sqrt(1-d*d),v=110+i()*30;t.push(Math.cos(f)*p*v,d*v,Math.sin(f)*p*v)}let s=new ve;s.setAttribute("position",new Xt(t,3));let r=new ps(s,new Xi({color:"#fff6d0",size:2.4,sizeAttenuation:!1,fog:!1,transparent:!0}));r.frustumCulled=!1;let a=Uh(14,20,(h,f,d)=>{if(Math.abs(f)>.86)return"#f4fbff";let p=Math.sin(h*4.1+f*2.3)+Math.sin(f*5.3-d*3.7)+Math.sin(d*4.7+h*3.1);return p>.95?"#4fc45c":p>.75?"#e8d48a":"#2b8fe8"}),o=[[.3,.4,.86,.3],[-.5,.1,.85,.22],[.1,-.5,.86,.26],[.7,-.2,.68,.18],[-.2,.75,.63,.2],[-.8,-.4,.45,.25],[.85,.45,.28,.22]],l=Uh(5,14,(h,f,d)=>{for(let[p,v,m,g]of o){let _=Math.hypot(h-p,f-v,d-m);if(_<g)return _<g*.7?"#9aa0b4":"#e4e7f0"}return"#c6cad8"}),c=new oe,u=["#f2c879","#e9a85c","#f8dca0","#d98f55"];c.add(Uh(5.5,12,(h,f)=>u[Math.floor((f+1)*5.5)%4]));for(let[h,f,d]of[[8.6,.85,"#ffe6b0"],[10.4,.4,"#d9b476"]]){let p=new Nt(new qn(h,f,3,48),new xe({color:d,fog:!1}));p.rotation.x=Math.PI/2,p.scale.z=.12,c.add(p)}return c.rotation.set(.4,0,-.3),n.add(r,a,l,c),n.visible=!1,{g:n,stars:r,earth:a,moon:l,ringed:c}}var Nm=cr(),km=new Pt,Fh=new Pt,Dm=new Pt;function Um(){M.mode="rocket",M.kend=null,M.actLock=1,y.ghost.visible=!1,M.rk={phase:"wait",said:!1,t:0,air:0,n:4,canSkip:!1,line:0,noise:0,reduce:y.reduced},I.vx=I.vy=I.vz=0,y.kid.g.visible=!1,y.ui.horn.hidden=!0,y.ui.stage.classList.add("flying");let n=y.zona.landasan,t=n.parkir;for(let i of y.zona.kendaraan)i.bebas&&Math.hypot(i.st.x-n.x,i.st.z-n.z)<8&&(on(),Object.assign(i.st,{x:t.x,z:t.z,heading:t.h,speed:0}));let e=M.rk;e.dari=y.zona.id,e.jelajah=!!y.hooks.jelajah&&e.dari==="kota",e.jelajah&&ss("bulan").catch(()=>{}),sb(),M.sayT=0,M.queue=null,M.hello=null,Ft("Masuk roket! Siap-siap.","\u{1F680} Siap!",3,()=>{e.said=!0})}function Fm(){let n=M.rk;n.phase!=="up"&&n.phase!=="space"||(n.canSkip=!1,on(),n.dari==="bulan"?(n.phase==="up"&&zh(n),n.lewati=!0):n.jelajah?(n.phase==="up"&&zh(n),zm(n)):fc(n))}function fc(n){n.phase="down",n.t=0,Pa()}function zh(n){n.phase="space",n.t=0,y.parts.clear(),y.zona.tampil(!1),y.space.g.visible=!0,gr(1),y.space.moon.scale.setScalar(1),n.dari==="bulan"&&(n.bangun=Om("kota"))}function*Om(n){Is(),Wp(),yield;let t=yield*Cs.bertahap(n);yield,Is(),Cs(n,t),nb(),y.zona.tampil(!1),yield,yield*Xp()}function nb(){let n=M.rk;pa(),dr(),y.zona.sesi&&y.zona.sesi(),Object.assign(M,{mode:"rocket",rk:n,actLock:1}),I.vx=I.vy=I.vz=0,y.kid.g.visible=!1,y.rocket.g.position.set(y.zona.landasan.x,0,y.zona.landasan.z)}function zm(n){n.phase="pilih",n.t=0,n.sunyi=0,n.ulang=!1;let t=[{n:"bulan",svg:sh.bulan,label:"Terbang ke Bulan"},{n:"kota",svg:sh.kota,label:"Pulang ke kota"}];In(t,Bh,"tujuan"),Ft("Mau ke mana? Tekan gambar Bulan. Atau gambar rumah untuk pulang.","Bulan atau rumah?",3)}function Bh(n){let t=M.rk;if(!(!y.running||y.paused||!t||t.phase!=="pilih"||t.t<.5||n>1)){if(In(null),y.hooks.sound("correct"),n===1)return Ft("Ayo pulang ke kota.","\u{1F3E0} Pulang!",3),t.line=4,fc(t);t.phase="menuju",t.t=0,t.siap=!1,t.gagal=!1,t.dirakit=!1,Ft("Ke Bulan! Pegangan, ya.","\u{1F315} Ke Bulan!",3),ss("bulan").then(()=>{t.siap=!0},()=>{t.gagal=!0})}}function ib(n){on(),y.space.g.visible=!1,y.rocket.g.rotation.set(0,0,0),Sa(),n.phase="down",n.t=0,n.line=3,y.zona.tampil(!0)}function sb(){y.space||(y.space=Lm(),Nm.pohon(y.space.g),y.scene.add(y.space.g))}function dc(){y.space&&(yh(),y.scene.remove(y.space.g),Nm.lepas(),y.space=null)}function Pa(){y.zona.tampil(!0),y.space&&(y.space.g.visible=!1),y.rocket.g.rotation.set(0,0,0)}function gr(n){let t=y.zona.langit,e=y.scene;t.tetap||(km.set(t.bg),Fh.set(t.senja),Dm.set(t.malam),n<.5?e.background.copy(km).lerp(Fh,n*2):e.background.copy(Fh).lerp(Dm,n*2-1),t.kubah.material.opacity=Zt(1-n*1.8,0,1),t.kubah.visible=n<.56,e.fog.near=t.dekat+n*300,e.fog.far=t.jauh+n*600,e.fog.color.copy(e.background))}function Oh(n,t,e){let i=y.zona.landasan;if(y.zona.langit.tetap){if(t<3)for(let s=0;s<2;s++){let r=Math.random()*Kn;y.parts.emit("#e4e6ee",i.x+Math.cos(r)*1.5,.25,i.z+Math.sin(r)*1.5,Math.cos(r)*5,1.5,Math.sin(r)*5,.18,.6,6)}return}for(M.emit+=n*34;M.emit>=1;){M.emit--;let s=Math.random()*Kn,r=1+Math.random()*e;y.parts.emit(Math.random()<.3?"#ffd9a0":"#fff",i.x+Math.cos(s)*.7,Math.max(.4,t),i.z+Math.sin(s)*.7,Math.cos(s)*r,t<4?.4:-3,Math.sin(s)*r,.5+Math.random()*.6,1.5)}}function Bm(n){let t=M.rk,e=t.reduce,{rocket:i,camera:s,space:r,parts:a,hooks:o}=y,l=y.zona.landasan;t.t+=n,t.bangun&&t.bangun.next().done&&(t.bangun=null);let c=i.g,u,h,f,d,p,v;if(t.phase==="wait"&&(t.said&&t.t>1||t.t>(o.muted()?1:2.4))&&(t.phase="count",t.t=0),t.phase==="wait")c.position.set(l.x,0,l.z),u=l.x+7,h=4.5,f=l.z+17,d=l.x,p=4.8,v=l.z;else if(t.phase==="count"){let g=3-Math.floor(t.t-.5);t.t>=.5&&g<t.n&&g>=1&&(t.n=g,hr(String(g)),xi(Qn[g-1],"",3),Ae(520,.25,"square",.1)),c.position.set(l.x+(e||t.t<1.5?0:Math.sin(t.t*55)*.04),0,l.z),t.t>2.2&&Oh(n,.5,4),u=l.x+7,h=4.5,f=l.z+17,d=l.x,p=4.8,v=l.z,t.t>=3.5&&(t.phase="up",t.t=0,M.launched=!0,xi("Meluncur!","\u{1F680} Meluncur!",3),Ae(90,1.6,"sawtooth",.12,260),o.sound("launch"),y.zona.meluncur()),i.flame.visible=t.t>2.6||t.phase==="up"}else if(t.phase==="up"){let g=e?2.2:3.6,_=t.t/g,E=_*_*62;c.position.set(l.x,E,l.z),i.flame.visible=!0,Oh(n,E-.3,2),gr(As((_-.25)/.75)),u=l.x+9,h=3+E*.8,f=l.z+19+_*3,d=l.x,p=E+3.5,v=l.z,t.t>=g&&(on(),zh(t))}else if(t.phase==="space"||t.phase==="pilih"||t.phase==="menuju"){let g=e?5:8.6,_=t.phase==="space"?t.t/g:1,E=Math.min(1,s.aspect*1.05),b=t.phase==="space"?t.t:g+t.t;c.position.set(Math.sin(b*.9)*.5*E,e?0:Math.sin(b*1.7)*.25,0),c.rotation.z=-.22*E+Math.sin(b*.8)*.05,i.flame.visible=!0;let C=As(_),A=(_-.12)/.62,x=(_-.45)/.6;if(t.dari==="bulan"?(r.earth.position.set((-4+C*2)*E,-34+C*14,-50+C*36),r.earth.scale.setScalar(.6+C*.5),r.moon.position.set((7+C*5)*E,9+C*16,-9-C*30),r.ringed.position.set(-14*E,30,-60)):(r.earth.position.set((-5-C*3)*E,-17-C*4,-8-C*40),r.earth.scale.setScalar(1-C*.35),r.moon.position.set((9.5+A)*E,24-A*38,-9),r.ringed.position.set((-12+x*2)*E,34-x*32,-24)),r.earth.rotation.y=b*.15,r.moon.rotation.y=b*.2,r.ringed.rotation.y=b*.25,u=Math.sin(_*1.1-.5)*(e?2:6),h=4,f=23,d=0,p=4.2,v=0,t.phase==="space")t.dari==="bulan"?t.line<2&&_>.06&&(t.line=2,Ft("Lihat, itu Bumi! Dari Bulan, Bumi tampak biru.","\u{1F30D} Bumi biru!",3)):(t.line===0&&_>.06&&(t.line=1,Ft("Wah, luar angkasa! Itu Bumi, rumah kita.","\u{1F30D} Bumi!",3)),t.line===1&&_>.42&&(t.line=2,Ft("Itu Bulan! Besar sekali.","\u{1F315} Bulan!",3)),t.line===2&&_>.72&&(t.line=3,Ft("Planet bercincin! Indah, ya.","\u{1FA90} Planet cincin!",3))),t.jelajah?_>=1&&(!Oi()||t.t>g+8)&&zm(t):!t.bangun&&(t.lewati||t.t>=g&&(t.dari!=="bulan"||!Oi()||t.t>g+8))&&(t.phase="down",t.t=0,on(),l=y.zona.landasan,Pa());else if(t.phase==="pilih")r.moon.position.set(5*E,14,-12),Oi()||(t.sunyi+=n),!t.ulang&&t.sunyi>6&&(t.ulang=!0,Ft("Mau ke Bulan? Tekan gambar Bulan.","Bulan atau rumah?",3)),(t.sunyi>12||t.t>40)&&(In(null),fc(t));else{let T=As(Zt(t.t/2.6,0,1));r.moon.position.set((5-5*T)*E,14-11*T,-12+14*T),r.moon.scale.setScalar(1+T*1.4),t.gagal||t.t>20?(Ft("Bulan belum bisa dikunjungi sekarang. Kita pulang dulu, ya. Nanti kita coba lagi.","\u{1F3E0} Nanti lagi, ya",3),t.line=4,t.gagalPulang=!0,fc(t)):t.siap&&!t.dirakit?(t.dirakit=!0,t.bangun=Om("bulan")):t.dirakit&&!t.bangun&&t.t>=2.6&&(!Oi()||t.t>10)&&(ib(t),l=y.zona.landasan)}}else{let g=e?3:4.6,_=Zt(t.t/g,0,1),E=42*(1-_)*(1-_);if(c.position.set(l.x,E,l.z),i.flame.visible=_<.96,_<.96&&Oh(n*.7,E-.3,E<4?5:1.5),gr(1-As(_*1.5)),u=l.x+6,h=7+E*.75,f=l.z+20,d=l.x,p=E*.9+3.5,v=l.z,t.line<4){t.line=4;let b=y.zona.mendarat||{say:"Sekarang kita pulang. Pelan-pelan, ya.",text:"\u{1F3E0} Pulang!"};Ft(b.say,b.text,3)}if(_>=1)return rb()}t.phase==="up"||t.phase==="space"?(t.air+=n,t.canSkip=t.air>6&&!t.lewati):t.canSkip=!1,t.noise-=n,i.flame.visible&&t.noise<=0&&(t.noise=1,o.sound("launch")),i.flame.scale.set(1,1+Math.sin(M.t*40)*(e?.03:.12),1);let m=s.aspect<.8?1.12:1;s.position.set(u*m,h,v+(f-v)*m),s.lookAt(d,p,v)}function rb(){let n=y.zona.landasan,{rocket:t,parts:e,hooks:i}=y,s=M.rk.gagalPulang?2:3;M.mode="walk",M.rk=null,M.actLock=1.2,t.g.position.set(n.x,0,n.z),t.flame.visible=!1,gr(0),Pa(),Object.assign(I,{x:n.x,y:.22,z:n.z+n.turun,yaw:0,vx:0,vy:0,vz:0,grounded:!0}),ht.yaw=an,yi(0,0,0,!0),y.kid.g.visible=!0,M.wave=2.5,y.ui.stage.classList.remove("flying"),i.sound("win");let r=y.zona.sambutan||{say:"Selamat datang kembali! Kamu astronot hebat!",text:"\u{1F389} Hebat!"};Ft(r.say,r.text,s);for(let a=0;a<40;a++)e.emit(["#ffd21f","#ff6b9d","#35b4ff","#7ed957"][a%4],I.x,3,I.z,(Math.random()-.5)*8,3+Math.random()*6,(Math.random()-.5)*8,.18,1.6,9);y.zona.pulang(),dc()}var pc=.45;function mc(){if(M.splashT>0)return"jump";if(M.mode==="rocket")return"launch";if(M.mode==="pesawat")return y.modus.aksi()||"jump";if(D.fase!=="sepi")return D.fase==="main"&&D.st&&D.st.jenis==="tahan"?"tahan":M.mode==="car"?"honk":"jump";let n=Pp();if(!n&&y.modus&&M.mode==="walk"){let o=y.modus.aksi();if(o)return o}if(M.mode==="car")return n?"misi":"exit";let t=y.zona.landasan,e=null,i=1e9;for(let o of y.zona.kendaraan)if(o.bebas){let l=Math.hypot(I.x-o.st.x,I.z-o.st.z);l<i&&(i=l,e=o)}let s=Math.hypot(I.x-t.x,I.z-t.z),r=s<4.6,a=i<3.1&&I.y<1.5;return M.left&&r&&Math.hypot(I.x-M.left.x,I.z-M.left.z)<1?"launch":(M.left=null,n&&(!a||Math.hypot(I.x-n.penanda.x,I.z-n.penanda.z)<i)?"misi":a&&(!r||i-1.65<s-2.2)?(M.dekat=e,"enter"):r?"launch":"jump")}function gc(){!y.running||y.paused||(M.idle=0,M.tapped=!0,D.idle=0,!(M.mode==="rocket"||M.actLock>0)&&(M.action=mc(),M.mode==="pesawat"||M.action==="terbang"?y.modus.act():M.action==="jump"?M.jumpBuf=.18:M.action==="misi"?Lp(D.ajak):M.action==="honk"?xr():M.action==="tahan"?is(!0):M.action==="enter"?ab(M.dekat):M.action==="exit"?ob():Um()))}function ab(n){M.mode="car",M.kend=n,M.actLock=.6,n.st.speed=0,I.vx=I.vy=I.vz=0,M.drivenFrom=0,Ae(300,.16,"triangle",.18,600),n.par.kata?Ft(n.par.kata[0],n.par.kata[1],2):Ft(M.drove?"Brum brum!":"Brum brum! Tunjuk arahnya, mobilnya jalan.","\u{1F697} Brum brum!",M.drove?1:2),y.ui.horn.hidden=!!n.par.senyap}function ob(){let n=M.kend.st,t=y.zona.landasan,e=!1;if(Math.hypot(n.x-t.x,n.z-t.z)<7.5){let i=1e9;for(let s=0;s<24;s++)for(let r=1.9;r<2.9;r+=.4){let a=s*Kn/24,o=n.x+Math.sin(a)*r,l=n.z+Math.cos(a)*r,c=Math.hypot(o-t.x,l-t.z);c<i&&ga(o,l)&&(i=c,I.x=o,I.z=l,I.yaw=Math.atan2(t.x-o,t.z-l),e=!0)}}for(let i=M.kend.par.keluar;i<9&&!e;i+=.7)for(let s of[an/2,-an/2,an,an*.75,-an*.75,0,an/4,-an/4]){let r=n.x+Math.sin(n.heading+s)*i,a=n.z+Math.cos(n.heading+s)*i;if(ga(r,a)){I.x=r,I.z=a,I.yaw=n.heading,e=!0;break}}e||(I.x=n.x,I.z=n.z),M.mode="walk",M.kend=null,M.actLock=.6,n.speed=0,I.vx=I.vz=0,I.vy=3.5,I.y=En(I.x,I.z,.5)+.02,I.grounded=!1,M.left=Math.hypot(I.x-t.x,I.z-t.z)<4.6?{x:I.x,z:I.z}:null,Ae(600,.16,"triangle",.18,300),M.left&&(M.nearPadTold="walk",M.sayT=0,M.queue=null,Ft("Tekan tombol besar untuk masuk roket!","\u{1F680} Masuk!")),Ni(),y.ui.horn.hidden=!0}function xr(){!y.running||y.paused||M.mode!=="car"||M.kend.par.senyap||M.t-M.honkAt<.35||(M.honkAt=M.t,M.idle=0,Ae(392,.22,"square",.09),Ae(494,.22,"square",.09),Ae(392,.28,"square",.09,0,.27),Ae(494,.28,"square",.09,0,.27))}function Gm(){let n=Ut.keys,t=(n.has("r")?1:0)-(n.has("l")?1:0),e=(n.has("d")?1:0)-(n.has("u")?1:0);if(t||e){let i=Math.hypot(t,e);t/=i,e/=i}else t=Ut.jx,e=Ut.jy;Ut.x=t,Ut.y=e}function Vm(n,t,e){let i=y.zona.fisika;if(M.splashT>0){M.splashT-=n,I.y+=(-.8+Math.sin(M.t*9)*.08-I.y)*Pe(10,n),M.splashT<=0&&(I.x=M.safeX,I.z=M.safeZ,I.y=2.5,I.vy=0,I.grounded=!1,M.cut=!0,on());return}let s=ht.yaw-e,r=i.laju*t,a=Pe(I.grounded?11:5,n);I.vx+=(Math.sin(s)*r-I.vx)*a,I.vz+=(Math.cos(s)*r-I.vz)*a,t&&(I.yaw+=Ze(s-I.yaw)*Pe(13,n));let o=I.x,l=I.z;if(I.x+=I.vx*n,I.z+=I.vz*n,I.y<1.5&&!M.diantar){for(let h of y.zona.kendaraan)if(h.bebas){let f=h.st,d=I.x-f.x,p=I.z-f.z,v=Math.hypot(d,p),m=h.par.r+pc-.15;v<m&&v>.001&&(I.x=f.x+d/v*m,I.z=f.z+p/v*m)}}if(!M.diantar)for(let h of ma(I.x,I.z))h.y0<I.y+1.6&&h.y1>I.y+.55&&nh(I.x,I.z,pc,h)&&(I.x=we.x,I.z=we.z);let c=ih(o,l,I,pc,i.batas);c||I.y<.7&&(Math.abs(o)<=i.batas&&(I.x=Zt(I.x,-i.batas,i.batas)),Math.abs(l)<=i.batas&&(I.z=Zt(I.z,-i.batas,i.batas))),c||(I.x=Zt(I.x,-i.tepi,i.tepi),I.z=Zt(I.z,-i.tepi,i.tepi)),M.coyote=I.grounded?.12:M.coyote-n,M.jumpBuf-=n,M.jumpBuf>0&&M.coyote>0&&(I.vy=i.lompat,I.grounded=!1,M.coyote=0,M.jumpBuf=0,M.squash=-.16,Ae(330,.2,"sine",.16,760));let u=En(I.x,I.z,I.y);if(!I.grounded||u<I.y-.5?(I.grounded=!1,I.vy-=i.gravitasi*n,I.y+=I.vy*n):I.y+=(u-I.y)*Pe(22,n),!I.grounded&&I.vy<=0&&I.y<=u){I.y=u,I.grounded=!0,M.squash=Math.min(.22,-I.vy*.018),I.vy=0;for(let h=0;h<6;h++)y.parts.emit("#f1e6cc",I.x,I.y+.15,I.z,Math.cos(h)*2,.6,Math.sin(h)*2,.16,.4)}I.grounded&&(c&&es(I.x,I.z,pc)?I.y<.3&&(M.safeX=I.x,M.safeZ=I.z):i.pagar&&(Math.abs(I.x)>i.pagar+.1||Math.abs(I.z)>i.pagar+.1)?lb():Math.abs(I.x)<i.amanBatas&&Math.abs(I.z)<i.amanBatas&&I.y<.3&&(M.safeX=I.x,M.safeZ=I.z))}function lb(){for(let n=0;n<36;n++)y.parts.emit(n%3?"#8fdcff":"#fff",I.x,.2,I.z,(Math.random()-.5)*7,3+Math.random()*6,(Math.random()-.5)*7,.28,1,14);Ae(700,.45,"triangle",.14,90),y.hooks.sound("boom"),Ft(y.zona.tercebur.say,y.zona.tercebur.text,3),M.splashT=1,I.vx=I.vz=I.vy=0,I.grounded=!1}function cb(n,t,e,i){let s=y.zona.jalan;if(!s||Math.abs(i)>.5)return e;let r=s.pusat,a=s.sudut,o=n.x+Math.sin(n.heading)*2.2,l=n.z+Math.cos(n.heading)*2.2,c=r-a,u=o-Zt(o,-c,c),h=l-Zt(l,-c,c),f=Math.hypot(u,h),d,p,v;if(f>.001?(d=u/f,p=h/f,v=f-a):Math.abs(o)>Math.abs(l)?(d=Math.sign(o),p=0,v=Math.abs(o)-r):(d=0,p=Math.sign(l),v=Math.abs(l)-r),Math.abs(v)>3.2)return e;let m=-p,g=d;m*Math.sin(n.heading)+g*Math.cos(n.heading)<0&&(m=-m,g=-g);let _=Zt((v-t*(g*d-m*p))*.22,-.6,.6),E=Math.atan2(m-d*_,g-p*_);return Math.abs(Ze(E-n.heading))>1?e:E+Ze(e-E)*.2}function Hm(n,t,e,i){let s=n.st,r=n.par,a=y.zona.fisika.batas,o=0,l=0;if(e){let C=cb(s,r.jalur,ht.yaw-i,i),A=Ze(C-s.heading);l=Zt(A*r.belok[0],-r.belok[1],r.belok[1]),s.heading=Ze(s.heading+l*t),o=r.laju*e*Math.max(.3,Math.cos(A))}let c=s.speed;s.speed+=(o-s.speed)*Pe(o>s.speed?r.gas:r.rem,t);let u=Math.sin(s.heading),h=Math.cos(s.heading),f=s.x,d=s.z;s.x+=u*s.speed*t,s.z+=h*s.speed*t;let p=0,v=r.poros,m=r.r;if(!M.diantar)for(let C=0;C<2;C++)for(let A=0;A<v.length;A++){let x=v[A],T=x?u*x:0,N=x?h*x:0;for(let R of ma(s.x+T,s.z+N))R.y0<1.5&&nh(x?s.x+T:s.x,x?s.z+N:s.z,m,R)&&(s.x=x?we.x-T:we.x,s.z=x?we.z-N:we.z,p=Math.max(p,-(u*we.nx+h*we.nz)*s.speed))}if(!n.bebas&&!M.diantar){for(let C of y.zona.kendaraan)if(C.bebas)for(let A=0;A<v.length;A++){let x=s.x+u*v[A]-C.st.x,T=s.z+h*v[A]-C.st.z,N=Math.hypot(x,T),R=m+C.par.r;N<R&&N>.001&&(s.x+=x/N*(R-N),s.z+=T/N*(R-N),p=Math.max(p,-(u*x+h*T)/N*s.speed))}}let g=a-m+.5-(v.length>1?Math.abs(v[0]):0),_=e&&!M.diantar&&mp(s,u,h,s.speed,t),E=s.x,b=s.z;if(ih(f,d,s,m,g)?(s.x!==E&&(p=Math.max(p,Math.abs(u*s.speed))),s.z!==b&&(p=Math.max(p,Math.abs(h*s.speed)))):(Math.abs(s.x)>g&&(p=Math.max(p,u*Math.sign(s.x)*s.speed),s.x=Zt(s.x,-g,g)),Math.abs(s.z)>g&&(p=Math.max(p,h*Math.sign(s.z)*s.speed),s.z=Zt(s.z,-g,g))),_&&(p=0),p>4.5){if(s.speed=-s.speed*.28,M.t-M.bumpAt>.5){M.bumpAt=M.t,Ae(150,.2,"sine",.25,70);for(let C=0;C<6;C++)y.parts.emit("#fff",s.x+u*1.4,.9,s.z+h*1.4,Math.cos(C)*3,2,Math.sin(C)*3,.16,.4,6)}}else p>0&&(s.speed*=Math.exp(-p*.25*t));if(M.drivenFrom+=Math.hypot(s.x-f,s.z-d),!M.drove&&M.drivenFrom>8&&n.id==="mobil"&&!M.dalamMisi&&(M.drove=!0,y.zona.sudahNyetir()),s.spin+=s.speed*t/r.roda,s.steer+=(Zt(l*.2,-.5,.5)-s.steer)*Pe(10,t),s.roll+=((y.reduced?0:-l*s.speed*r.miring)-s.roll)*Pe(6,t),s.pitch+=((y.reduced?0:Zt((s.speed-c)/Math.max(t,.001)*-r.angguk,-.07,.07))-s.pitch)*Pe(5,t),I.x=s.x,I.z=s.z,I.y=0,I.yaw=s.heading,I.vx=u*s.speed,I.vz=h*s.speed,I.grounded=!0,Math.abs(s.speed)>4&&!r.senyap)for(M.emit+=t*Math.abs(s.speed)*1.6;M.emit>=1;){M.emit--;let C=Math.random()<.5?-.9:.9;y.parts.emit("#efe2c4",s.x-u*1.5+h*C,.2,s.z-h*1.5-u*C,-u+(Math.random()-.5),.8,-h+(Math.random()-.5),.2,.55)}r.senyap||Xl(.028+Math.abs(s.speed)*.0022,Math.abs(s.speed))}function Gh(){let n=y.zona,t=n.sapaan;if(M.dalamMisi||M.mode==="pesawat")return;let e=M.action==="misi";if(e?M.ajakan!==D.ajak.id&&(M.ajakan=D.ajak.id,Ft(D.ajak.ajakan.say,D.ajak.ajakan.text)):D.ajak||(M.ajakan=""),!e)for(let s=0;s<t.length;s++){let r=t[s],a=Math.hypot(I.x-r.x,I.z-r.z);a<r.r&&!M.saw[s]&&M.sayT<=0?(M.saw[s]=!0,ql(r.say,r.text)):a>r.r+3&&(M.saw[s]=!1)}let i=n.landasan;if(M.mode==="walk"){let s=M.action;s==="enter"&&!M.nearCarTold&&M.sayT<=0&&(M.nearCarTold=!0,Ft("Tekan tombol besar untuk naik mobil.","\u{1F697} Naik!")),s==="launch"&&M.nearPadTold!=="walk"&&M.sayT<=0&&(M.nearPadTold="walk",Ft("Tekan tombol besar untuk masuk roket!","\u{1F680} Masuk!"))}else M.mode==="car"&&Math.hypot(M.kend.st.x-i.x,M.kend.st.z-i.z)<7&&M.nearPadTold!=="car"&&M.sayT<=0&&!M.launched&&(M.nearPadTold="car",Ft("Sudah sampai roket. Turun dulu, yuk!","\u{1F680} Turun dulu!"))}function Vh(n){let t=M.mode==="car",e=M.mode==="pesawat",i=t||e?0:Math.hypot(I.vx,I.vz),s=y.kid;M.walk+=i*n*1.75,M.squash*=Math.exp(-9*n),M.wave=Math.max(0,M.wave-n),s.body.scale.set(1+M.squash*.5,1-M.squash,1+M.squash*.5);let r=0,a=0,o=0;t?(s.lL.visible=s.lR.visible=!1,s.aL.rotation.x=s.aR.rotation.x=-1):(s.lL.visible=s.lR.visible=!0,I.grounded?(r=Math.sin(M.walk)*Math.min(1,i/4)*.85,o=Math.abs(Math.cos(M.walk))*Math.min(1,i/4)*.1+Math.sin(M.t*2.2)*.012,s.aL.rotation.x=-r,s.aR.rotation.x=r,M.wave>0&&i<.4&&(a=2.5+Math.sin(M.t*11)*.35,s.aR.rotation.x=0)):(r=.5,s.aL.rotation.x=s.aR.rotation.x=-.3));let l=M.wave>0&&i<.4&&I.grounded&&!t;s.aL.rotation.z=I.grounded||t?-.08:-2.1,s.aR.rotation.z=l?a:I.grounded||t?.08:2.1,s.lL.rotation.x=!I.grounded&&!t?-.5:r,s.lR.rotation.x=!I.grounded&&!t?.35:-r,s.body.position.y=o;for(let u=0;u<y.zona.kendaraan.length;u++){let h=y.zona.kendaraan[u],f=h.st,d=h.mesh,p=t&&M.kend===h;d.g.position.set(f.x,y.zona.tanah(f.x,f.z),f.z),d.g.rotation.y=f.heading,d.body.rotation.set(f.pitch,0,f.roll),d.body.position.y=p?Math.sin(M.t*28)*.006:0,d.setWheels(f.spin,f.steer),y.blobs.set(h.slot,f.x,d.g.position.y+.08,f.z,h.par.bayang[0],h.par.bayang[1],f.heading)}if(t){let u=M.kend.st,h=M.kend.mesh,[f,d,p]=M.kend.par.duduk,v=Math.sin(u.heading),m=Math.cos(u.heading);s.g.position.set(u.x+v*f-m*p,h.g.position.y+d+h.body.position.y,u.z+m*f+v*p),s.g.rotation.set(0,u.heading,u.roll),s.g.scale.setScalar(.95)}else s.g.position.set(I.x,I.y,I.z),s.g.rotation.set(0,I.yaw,0),s.g.scale.setScalar(1.08);let c=t||e||M.mode==="rocket"?0:En(I.x,I.z,I.y);t||e||M.mode==="rocket"?y.blobs.set(0,0,-5,0,0):y.blobs.set(0,I.x,c+.08,I.z,1.5*Zt(1-(I.y-c)*.2,.4,1))}var ub={x:0,y:0,z:0,tampil:!1};function Hh(n){let t=M.mode==="pesawat",e=y.arrows,i=M.dalamMisi?Up(ub):y.zona.tujuan(),s=Math.hypot(i.x-I.x,i.z-I.z),r=Math.atan2(i.x-I.x,i.z-I.z),a=M.mode==="car"?4:2.3;e.ground.visible=i.tampil&&s>a+1.6;let o=a+Math.sin(M.t*5)*.22;e.ground.position.set(I.x+Math.sin(r)*o,(M.mode==="car"?0:I.y)+.3,I.z+Math.cos(r)*o),e.ground.rotation.y=r,e.down.visible=i.tampil&&s>1.4,e.down.position.set(i.x,i.y+Math.sin(M.t*4)*.25,i.z),e.down.rotation.y=M.t*1.8,e.down.scale.setScalar(Zt((y.camera.position.distanceTo(e.down.position)-4)/9,.45,1)),t&&y.modus.panah(M.dalamMisi?i:null);for(let c=0;c<y.zona.penanda.length;c++){let u=y.zona.penanda[c].g;u.visible=!M.dalamMisi&&M.mode!=="rocket"&&!t,u.position.y=3.4+Math.sin(M.t*2.6+c)*.18,u.rotation.y=M.t*.9,u.scale.setScalar(Zt((y.camera.position.distanceTo(u.position)-3)/10,.5,1))}if(M.mode!=="rocket"&&!t&&!M.dalamMisi&&(M.idle+=n,M.idle>12)){M.idle=0;let c=y.zona.petunjuk();Ft(c.say,c.text),M.demo=4.5}M.demo>0&&(M.demo-=n);let l=M.mode==="rocket"||t&&!y.modus.manual()||Ut.joyId!==null||M.dalamMisi&&D.diam?"":!M.moved||M.demo>0?"joy":!M.tapped&&M.t<M.tapUntil?"tap":"";y.ui.finger.dataset.k!==l&&(y.ui.finger.dataset.k=l)}var Wh=[];function Wm(){for(let n of Wh)n();Wh=[]}function Xm(n,t){let i=n-Ut.ax,s=t-Ut.ay,r=Math.hypot(i,s);r>52&&(Ut.ax+=i/r*(r-52),Ut.ay+=s/r*(r-52),i*=52/r,s*=52/r,r=52);let a=r<9?0:Math.min(1,(r-9)/35);Ut.jx=r?i/r*a:0,Ut.jy=r?s/r*a:0,y.ui.joy.style.transform=`translate(${Ut.ax}px,${Ut.ay}px)`,y.ui.knob.style.transform=`translate(${i}px,${s}px)`}function La(){if(Ut.joyId!==null&&y.el)try{y.el.releasePointerCapture(Ut.joyId)}catch{}Ut.joyId=null,Ut.jx=Ut.jy=0,y.ui.joy&&(y.ui.joy.hidden=!0)}function xc(){La(),Ut.keys.clear(),is(!1)}function qm(n){if(!y.running||y.paused)return;let t=y.el,e=y.hooks;if(n.target.closest("button")||(n.preventDefault(),e.audio(),Ut.joyId!==null))return;let i=t.getBoundingClientRect();Ut.joyId=n.pointerId,Ut.ax=n.clientX-i.left,Ut.ay=n.clientY-i.top,Ut.ox=i.left,Ut.oy=i.top,y.ui.joy.hidden=!1,M.idle=0;try{t.setPointerCapture(n.pointerId)}catch{}Xm(Ut.ax,Ut.ay)}function jm(n){n.pointerId===Ut.joyId&&Xm(n.clientX-Ut.ox,n.clientY-Ut.oy)}function _c(n){n.pointerId===Ut.joyId&&La()}function Xh(){gc(),y.running&&!y.paused&&M.mode==="pesawat"&&is(!0)}var Ym={ArrowUp:"u",ArrowDown:"d",ArrowLeft:"l",ArrowRight:"r",KeyW:"u",KeyS:"d",KeyA:"l",KeyD:"r"};function Zm(n){if(n.altKey||n.ctrlKey||n.metaKey)return;if(n.code==="Escape"){n.preventDefault(),n.repeat||y.hooks.togglePause();return}if(y.paused)return;let t=Ym[n.code];if(t)n.preventDefault(),Ut.keys.add(t);else if(n.code==="Space")n.preventDefault(),n.repeat||Xh();else if(n.code==="KeyM")n.repeat||y.ui.darat.dispatchEvent(new MouseEvent("click"));else if(n.code==="KeyH")n.repeat||xr();else if(/^Digit[1-3]$|^Numpad[1-3]$/.test(n.code)&&!n.repeat){let e=+n.code.slice(-1)-1;M.mode==="rocket"?Bh(e):hh(e)}}function Jm(n){let t=Ym[n.code];t&&Ut.keys.delete(t),n.code==="Space"&&(is(!1),y.paused||n.preventDefault())}function de(n,t,e,i){n.addEventListener(t,e,i),Wh.push(()=>n.removeEventListener(t,e,i))}var Ls=0,vc=0,ka=null;function hb(n){if(M.t+=n,M.actLock-=n,M.sayT-=n,M.play+=n,M.hello&&M.t>1.2&&(M.hello.boleh()&&M.mode==="walk"&&Ft(M.hello.say,M.hello.text,1),M.hello=null),M.queue&&M.sayT<=0){let i=M.queue;M.queue=null,xi(i.text,i.short,i.pri,i.done)}Gm();let t=Math.min(1,Math.hypot(Ut.x,Ut.y)),e=t?Math.atan2(Ut.x,-Ut.y):0;if(t&&(M.idle=0,M.demo=0,M.moved||(M.moved=!0,M.tapUntil=M.t+8)),M.mode==="rocket")Bm(n),M.mode==="rocket"&&(M.action="launch");else if(M.mode==="pesawat"){y.modus.langkah(n,t,e,D.tahan);let i=M.mode==="pesawat";i&&fh(n,t),M.action=mc(),i?y.modus.kamera(n,M.cut):yi(n,0,0,!0),M.cut=!1}else{let i=D.diam||D.antar?0:t;M.diantar=D.antar,M.mode==="car"?Hm(M.kend,n,i,e):Vm(n,i,e),fh(n,t),M.action=mc(),yi(n,i,e,M.cut),M.cut=!1}lh(),fb(n),y.zona.langkah(n),Gh(),Vh(n),M.mode==="pesawat"&&y.modus.pose(n),Hh(n),y.parts.step(n),y.zona.langit.kubah.position.copy(y.camera.position),M.play>M.nextBreak&&M.mode!=="rocket"&&!(D.fase==="main"&&D.st)&&(M.nextBreak+=600,y.hooks.rest())}function Da(n){for(;n>1e-4&&!y.paused;){let t=Math.min(.016666666666666666,n);hb(t),n-=t}}var ke={dpr:1,frame:0,hias:0,geser:0};function $m(){let{camera:n,ui:t}=y,e=t.view.clientWidth,i=t.view.clientHeight;ke.geser&&e&&i?n.setViewOffset(e,i,0,-ke.geser*i,e,i):n.view&&n.clearViewOffset()}function fb(n){let t=D.fase==="main"&&D.st&&D.st.jenis==="pilih"?y.camera.aspect>1.4?.2:.13:0;ke.geser!==t&&(ke.geser+=(t-ke.geser)*(y.reduced?1:1-Math.exp(-7*n)),Math.abs(t-ke.geser)<.002&&(ke.geser=t),$m())}function ks(){y.zona&&y.zona.gambar(ke.hias),ke.hias=0,y.renderer.render(y.scene,y.camera)}function db(){let n=va[Qt.tingkat];ke.dpr=Math.min(window.devicePixelRatio||1,n.dpr),y.parts.batas(n.partikel),yc()}function qh(n){zp(n)&&db()}function jh(n){Ls=requestAnimationFrame(jh);let t=n-vc;vc=n,t>0&&t<250&&qh(t);let e=Math.min(.05,Math.max(0,t/1e3));Da(e),ke.hias+=e,++ke.frame%va[Qt.tingkat].hias===0&&(y.zona.gambar(ke.hias),ke.hias=0),y.renderer.render(y.scene,y.camera)}function yc(){let{renderer:n,el:t,camera:e,ui:i}=y;if(!n||!t)return;let s=i.view.clientWidth,r=i.view.clientHeight;!s||!r||(n.setPixelRatio(ke.dpr),n.setSize(s,r),e.aspect=s/r,e.fov=s/r<.8?66:s/r<1.25?58:50,e.updateProjectionMatrix(),$m(),y.running&&y.paused&&ks())}function pb(){dc(),Is();let n=cr();for(let t of[y.kid.g,y.rocket.g,y.blobs.mesh,y.parts.mesh,y.arrows.ground,y.arrows.down,y.ghost])n.pohon(t);n.lepas(),y.lambert.dispose(),y.lembut.dispose(),y.built=!1}function mb(){let n=y.scene=new Dr;n.background=new Pt("#cdefff"),n.fog=new kr(new Pt("#cdefff"),60,170),y.camera=new nn(55,1,.5,420);let t=new Jr("#fff2d8",1.9);t.position.set(-.5,1,.45),n.add(new jr("#eaf7ff","#97a494",1.7),t),y.lambert=new je({vertexColors:!0}),y.lembut=pp(Ii),y.lambert.userData.inti=y.lembut.userData.inti=!0,y.kid=tm(y.lambert),y.rocket=nm(y.lambert),y.blobs=im(y.lembut,ba),y.parts=rm(),y.arrows=om(),y.ghost=am(),n.add(y.kid.g,y.rocket.g,y.blobs.mesh,y.parts.mesh,y.arrows.ground,y.arrows.down,y.ghost),y.built=!0}function Km(n,t){if(Mc(),y.hooks=t,y.el=n,y.reduced=!!t.reduced,Ap(n),y.lost&&y.renderer){y.built&&pb(),y.renderer.domElement.remove();try{y.renderer.dispose()}catch{}y.renderer=null,y.lost=!1}y.renderer||(y.renderer=new Ol({antialias:!0,powerPreference:"high-performance"}),y.renderer.domElement.setAttribute("aria-hidden","true"),y.renderer.domElement.addEventListener("webglcontextlost",u=>{u.preventDefault(),y.lost=!0,y.running&&(Mc(),y.hooks.lost())})),y.built||mb(),y.zona||Cs("kota");let e=y.ui;jl(),Op(),dr(),dp(),y.zona.sesi(),Sa(),Rs(jl().stiker),_a(null),In(null),n.classList.remove("misi","memilih"),e.keluar.hidden=e.ronde.hidden=e.pilih.hidden=!0,dc(),y.kid.g.visible=!0,y.rocket.g.position.set(y.zona.landasan.x,0,y.zona.landasan.z),y.rocket.flame.visible=!1,Pa(),gr(0),y.parts.clear(),y.ghost.visible=!1,e.view.appendChild(y.renderer.domElement),e.act.dataset.k="",e.finger.dataset.k="",e.horn.hidden=!0,e.joy.hidden=!0,e.skip.hidden=!0,e.darat.hidden=!0,n.classList.remove("flying"),e.big.textContent="",e.big.classList.remove("go"),e.fade.classList.remove("go"),ke.dpr=Math.min(window.devicePixelRatio||1,1.75),ke.hias=0,ke.geser=0,y.camera.clearViewOffset(),y.parts.batas(va[0].partikel),y.running=!0,y.paused=!1,yc();let i=n;de(i,"pointerdown",qm),de(i,"pointermove",jm),de(i,"pointerup",_c),de(i,"pointercancel",_c),de(i,"lostpointercapture",_c),de(i,"contextmenu",u=>u.preventDefault()),de(e.act,"pointerdown",u=>{u.preventDefault(),t.audio();try{e.act.setPointerCapture(u.pointerId)}catch{}Xh()}),de(e.act,"click",u=>{u.detail||gc()});let s=()=>is(!1);de(e.act,"pointerup",s),de(e.act,"pointercancel",s),de(e.act,"lostpointercapture",s);let r=()=>{y.running&&!y.paused&&fr()};de(e.keluar,"pointerdown",u=>{u.preventDefault(),t.audio(),r()}),de(e.keluar,"click",u=>{u.detail||r()});let a=()=>{y.running&&!y.paused&&M.mode==="rocket"&&M.rk.canSkip&&Fm()};de(e.skip,"pointerdown",u=>{u.preventDefault(),a()}),de(e.skip,"click",u=>{u.detail||a()});let o=()=>{!y.running||y.paused||M.mode!=="pesawat"||(D.fase!=="sepi"&&fr(),y.modus.darat())};de(e.darat,"pointerdown",u=>{u.preventDefault(),t.audio(),o()}),de(e.darat,"click",u=>{u.detail||o()}),de(e.horn,"pointerdown",u=>{u.preventDefault(),xr()}),de(e.horn,"click",u=>{u.detail||xr()}),de(e.say,"click",()=>{M.idle=0,M.hintSay&&t.say(M.hintSay,!0)}),de(document,"keydown",Zm),de(document,"keyup",Jm),de(window,"blur",xc);let l=window.matchMedia&&matchMedia("(prefers-reduced-motion: reduce)");l&&l.addEventListener&&de(l,"change",()=>{y.reduced=!!t.reduced}),de(window,"orientationchange",La),de(window,"resize",()=>{La(),Ma(),yc()}),de(document,"visibilitychange",()=>{document.hidden&&t.hidden()}),window.ResizeObserver&&(ka=new ResizeObserver(()=>yc()),ka.observe(e.view)),lh(),yi(0,0,0,!0),Vh(0),y.zona.langkah(0),Gh(),Hh(0),y.zona.langit.kubah.position.copy(y.camera.position);let c=y.zona.halo();M.hello=c,M.hintSay=c.say,e.sayText.textContent=c.text,n.classList.add("ready"),ks(),vc=performance.now(),Ls=requestAnimationFrame(jh)}function Mc(){cancelAnimationFrame(Ls),Ls=0,y.running=!1,y.paused=!1,y.modus&&y.modus.batal(),y.zona&&(fr(!0),y.zona.id!=="kota"&&Is()),Wm(),ka&&(ka.disconnect(),ka=null),y.el&&y.el.classList.remove("ready"),y.ui.joy&&xc(),Ni()}function Qm(n){n=!!n,!(!y.running||n===y.paused)&&(y.paused=n,xc(),n?(cancelAnimationFrame(Ls),Ls=0,Ni(),ks()):(M.idle=0,Ma(),vc=performance.now(),Ls=requestAnimationFrame(jh)))}_h(Pm);var _n=n=>Math.round(n*1e3)/1e3;window.KOTA={start:Km,stop:Mc,pause:Qm,daftar:_h,daftarPaket:Gp,muat:ss,pindah:qp,T:Dh,inti:Nh,tick(n){y.running&&!y.paused&&Da(n)},get state(){if(!M.mode)return{ready:!1};let n=y.renderer?y.renderer.info.render:{},t=y.zona?y.zona.landasan:{x:0,z:0};return{ready:y.running,paused:y.paused,mode:M.mode,player:{x:_n(I.x),y:_n(I.y),z:_n(I.z),vx:_n(I.vx),vz:_n(I.vz),grounded:I.grounded},car:{x:_n(Be.x),z:_n(Be.z),heading:_n(Be.heading),speed:_n(Be.speed)},rocketPad:{x:t.x,z:t.z},stars:M.stars.map(e=>({x:e.x,y:e.y,z:e.z,got:e.got})),got:M.got,goal:M.goal,launched:M.launched,drove:M.drove,action:M.action,phase:M.rk?M.rk.phase:"",cam:{x:_n(y.camera.position.x),y:_n(y.camera.position.y),z:_n(y.camera.position.z),yaw:_n(ht.yaw)},info:{calls:n.calls,triangles:n.triangles,dpr:ke.dpr,fps:Qt.fps},petak:ac(),jelajah:y.zona&&y.zona.petak?y.zona.petak.fase:"",pesawat:y.modus&&y.modus.status?y.modus.status():null,zone:y.zona?y.zona.id:"",mission:Fp(),quality:Qt.tingkat,stiker:Cn().stiker.slice(),memory:y.renderer?{geometries:y.renderer.info.memory.geometries,textures:y.renderer.info.memory.textures,programs:y.renderer.info.programs?y.renderer.info.programs.length:0}:null}},dev:{get solids(){return y.zona.padat},render:ks,frame(n){qh(n)},jelajah(){return y.zona.petak.sekarang()},udara(n,t,e,i,s=.5){y.zona.terbang(!0,!0);let r=y.camera;r.position.set(n,t,e),r.lookAt(n+Math.sin(i)*Math.cos(s)*10,t-Math.sin(s)*10,e+Math.cos(i)*Math.cos(s)*10),y.zona.langit.kubah.position.copy(r.position),ks();let a=y.renderer.info.render,o=[a.calls,a.triangles];return y.zona.terbang(!1,!0),o},sumber:()=>ti.jumlah,get misi(){return y.zona.misi.map(n=>n.id)},penanda(n){let t=y.zona.misi.find(e=>e.id===n);return t&&{x:t.penanda.x,z:t.penanda.z}},warp(n,t,e){I.x=n,I.z=t,I.y=En(n,t,0),I.vx=I.vz=I.vy=0,e!==void 0&&(ht.yaw=e,I.yaw=e),yi(0,0,0,!0),Da(1/60),ks()},car(n,t,e){Be.x=n,Be.z=t,Be.heading=e,Be.speed=0,M.mode==="car"&&(I.x=n,I.z=t),Da(1/60)},get internals(){return{S:M,P:I,C:Be,cam:ht,camera:y.camera,renderer:y.renderer,clear:()=>ph(ht.tx,ht.ty,ht.tz,y.camera.position.x,y.camera.position.y,y.camera.position.z)}}}};})();
