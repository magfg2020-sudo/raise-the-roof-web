(()=>{var Kd=0,eh=1,Zd=2;var rs=1,Jd=2,Zs=3,$n=0,ln=1,cn=2,as=0,Js=1,th=2,nh=3,ih=4,jd=5;var os=100,Qd=101,ef=102,tf=103,nf=104,sf=200,rf=201,af=202,of=203,sh=204,rh=205,lf=206,cf=207,hf=208,uf=209,df=210,ff=211,pf=212,mf=213,gf=214,_o=0,yo=1,vo=2,Cs=3,Mo=4,So=5,bo=6,wo=7,Zo=0,xf=1,_f=2,Tn=0,ah=1,oh=2,lh=3,ch=4,hh=5,uh=6,dh=7,Fc="attached",yf="detached",fh=300,yi=301,Li=302,ua=303,da=304,Ci=1e3,Mn=1001,zs=1002,bt=1003,js=1004;var fa=1005;var Ht=1006,Jo=1007;var Kn=1008;var dn=1009,ph=1010,mh=1011,Qs=1012,jo=1013,Nn=1014,Qt=1015,Dn=1016,Qo=1017,el=1018,ls=1020,gh=35902,xh=35899,_h=1021,yh=1022,An=1023,Hn=1026,Zn=1027,tl=1028,nl=1029,Ni=1030,il=1031;var sl=1033,pa=33776,ma=33777,ga=33778,xa=33779,rl=35840,al=35841,ol=35842,ll=35843,cl=36196,hl=37492,ul=37496,dl=37488,fl=37489,_a=37490,pl=37491,ml=37808,gl=37809,xl=37810,_l=37811,yl=37812,vl=37813,Ml=37814,Sl=37815,bl=37816,wl=37817,Tl=37818,Al=37819,El=37820,Rl=37821,Cl=36492,zl=36494,Il=36495,kl=36283,Pl=36284,ya=36285,Ll=36286;var Ki=2300,Zi=2301,go=2302,Oc=2303,Bc=2400,Gc=2401,Hc=2402,vf=2500;var vh=0,va=1,er=2,Mf=3200;var Ma=0,Sf=1,vi="",Bt="srgb",rn="srgb-linear",kr="linear",gt="srgb";var xo=7680;var bf=519,wf=512,Tf=513,Af=514,Mh=515,Ef=516,Rf=517,Sh=518,bh=519,wh=35044;var Th="300 es",Sn=2e3,Is=2001;function Jp(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}var jp={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(jp.Float16Array=Float16Array);function Qp(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function ks(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Cf(){let i=ks("canvas");return i.style.display="block",i}var ed={},Ps=null;function Pr(...i){let e="THREE."+i.shift();Ps?Ps("log",e,...i):console.log(e,...i)}function zf(i){let e=i[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=i[1];t&&t.isStackTrace?i[0]+=" "+t.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function Ie(...i){i=zf(i);let e="THREE."+i.shift();if(Ps)Ps("warn",e,...i);else{let t=i[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...i)}}function Ge(...i){i=zf(i);let e="THREE."+i.shift();if(Ps)Ps("error",e,...i);else{let t=i[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...i)}}function bn(...i){let e=i.join(" ");e in ed||(ed[e]=!0,Ie(...i))}function If(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}var kf={[_o]:_o,[vo]:bo,[Mo]:Mo,[Cs]:So,[yo]:yo,[bo]:vo,[wo]:wo,[So]:Cs},Vn=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let s=n[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,e);e.target=null}}},Jt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],td=1234567,Rr=Math.PI/180,Ji=180/Math.PI;function Un(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Jt[i&255]+Jt[i>>8&255]+Jt[i>>16&255]+Jt[i>>24&255]+"-"+Jt[e&255]+Jt[e>>8&255]+"-"+Jt[e>>16&15|64]+Jt[e>>24&255]+"-"+Jt[t&63|128]+Jt[t>>8&255]+"-"+Jt[t>>16&255]+Jt[t>>24&255]+Jt[n&255]+Jt[n>>8&255]+Jt[n>>16&255]+Jt[n>>24&255]).toLowerCase()}function et(i,e,t){return Math.max(e,Math.min(t,i))}function Ah(i,e){return(i%e+e)%e}function e0(i,e,t,n,s){return n+(i-e)*(s-n)/(t-e)}function t0(i,e,t){return i!==e?(t-i)/(e-i):0}function Cr(i,e,t){return(1-t)*i+t*e}function n0(i,e,t,n){return Cr(i,e,1-Math.exp(-t*n))}function i0(i,e=1){return e-Math.abs(Ah(i,e*2)-e)}function s0(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*(3-2*i))}function r0(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*i*(i*(i*6-15)+10))}function a0(i,e){return i+Math.floor(Math.random()*(e-i+1))}function o0(i,e){return i+Math.random()*(e-i)}function l0(i){return i*(.5-Math.random())}function c0(i){i!==void 0&&(td=i);let e=td+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function h0(i){return i*Rr}function u0(i){return i*Ji}function d0(i){return i>0&&Number.isInteger(i)&&2**Math.round(Math.log2(i))===i}function f0(i){return Math.pow(2,Math.ceil(Math.log2(i)))}function Sa(i){return Math.pow(2,Math.floor(Math.log2(i)))}function p0(i,e,t,n,s){let r=Math.cos,a=Math.sin,o=r(t/2),l=a(t/2),c=r((e+n)/2),h=a((e+n)/2),u=r((e-n)/2),d=a((e-n)/2),f=r((n-e)/2),p=a((n-e)/2);switch(s){case"XYX":i.set(o*h,l*u,l*d,o*c);break;case"YZY":i.set(l*d,o*h,l*u,o*c);break;case"ZXZ":i.set(l*u,l*d,o*h,o*c);break;case"XZX":i.set(o*h,l*p,l*f,o*c);break;case"YXY":i.set(l*f,o*h,l*p,o*c);break;case"ZYZ":i.set(l*p,l*f,o*h,o*c);break;default:Ie("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Nl(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Eh(i,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return i;let t=Nl(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/t,-1)}function Rh(i,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return i;let t=Nl(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*t)}var Dl={DEG2RAD:Rr,RAD2DEG:Ji,generateUUID:Un,clamp:et,euclideanModulo:Ah,mapLinear:e0,inverseLerp:t0,lerp:Cr,damp:n0,pingpong:i0,smoothstep:s0,smootherstep:r0,randInt:a0,randFloat:o0,randFloatSpread:l0,seededRandom:c0,degToRad:h0,radToDeg:u0,isPowerOfTwo:d0,ceilPowerOfTwo:f0,floorPowerOfTwo:Sa,setQuaternionFromProperEuler:p0,normalize:Rh,denormalize:Eh},Lh=class Lh{constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=et(this.x,e.x,t.x),this.y=et(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=et(this.x,e,t),this.y=et(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(et(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(et(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*n-a*s+e.x,this.y=r*s+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};Lh.prototype.isVector2=!0;var re=Lh,mn=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,a,o){let l=n[s+0],c=n[s+1],h=n[s+2],u=n[s+3],d=r[a+0],f=r[a+1],p=r[a+2],y=r[a+3];if(u!==y||l!==d||c!==f||h!==p){let g=l*d+c*f+h*p+u*y;g<0&&(d=-d,f=-f,p=-p,y=-y,g=-g);let x=1-o;if(g<.9995){let S=Math.acos(g),A=Math.sin(S);x=Math.sin(x*S)/A,o=Math.sin(o*S)/A,l=l*x+d*o,c=c*x+f*o,h=h*x+p*o,u=u*x+y*o}else{l=l*x+d*o,c=c*x+f*o,h=h*x+p*o,u=u*x+y*o;let S=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=S,c*=S,h*=S,u*=S}}e[t]=l,e[t+1]=c,e[t+2]=h,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,s,r,a){let o=n[s],l=n[s+1],c=n[s+2],h=n[s+3],u=r[a],d=r[a+1],f=r[a+2],p=r[a+3];return e[t]=o*p+h*u+l*f-c*d,e[t+1]=l*p+h*d+c*u-o*f,e[t+2]=c*p+h*f+o*d-l*u,e[t+3]=h*p-o*u-l*d-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,r=e._z,a=e._order,o=Math.cos,l=Math.sin,c=o(n/2),h=o(s/2),u=o(r/2),d=l(n/2),f=l(s/2),p=l(r/2);switch(a){case"XYZ":this._x=d*h*u+c*f*p,this._y=c*f*u-d*h*p,this._z=c*h*p+d*f*u,this._w=c*h*u-d*f*p;break;case"YXZ":this._x=d*h*u+c*f*p,this._y=c*f*u-d*h*p,this._z=c*h*p-d*f*u,this._w=c*h*u+d*f*p;break;case"ZXY":this._x=d*h*u-c*f*p,this._y=c*f*u+d*h*p,this._z=c*h*p+d*f*u,this._w=c*h*u-d*f*p;break;case"ZYX":this._x=d*h*u-c*f*p,this._y=c*f*u+d*h*p,this._z=c*h*p-d*f*u,this._w=c*h*u+d*f*p;break;case"YZX":this._x=d*h*u+c*f*p,this._y=c*f*u+d*h*p,this._z=c*h*p-d*f*u,this._w=c*h*u-d*f*p;break;case"XZY":this._x=d*h*u-c*f*p,this._y=c*f*u-d*h*p,this._z=c*h*p+d*f*u,this._w=c*h*u+d*f*p;break;default:Ie("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],r=t[8],a=t[1],o=t[5],l=t[9],c=t[2],h=t[6],u=t[10],d=n+o+u;if(d>0){let f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(h-l)*f,this._y=(r-c)*f,this._z=(a-s)*f}else if(n>o&&n>u){let f=2*Math.sqrt(1+n-o-u);this._w=(h-l)/f,this._x=.25*f,this._y=(s+a)/f,this._z=(r+c)/f}else if(o>u){let f=2*Math.sqrt(1+o-n-u);this._w=(r-c)/f,this._x=(s+a)/f,this._y=.25*f,this._z=(l+h)/f}else{let f=2*Math.sqrt(1+u-n-o);this._w=(a-s)/f,this._x=(r+c)/f,this._y=(l+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(et(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,r=e._z,a=e._w,o=t._x,l=t._y,c=t._z,h=t._w;return this._x=n*h+a*o+s*c-r*l,this._y=s*h+a*l+r*o-n*c,this._z=r*h+a*c+n*l-s*o,this._w=a*h-n*o-s*l-r*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,s=e._y,r=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,s=-s,r=-r,a=-a,o=-o);let l=1-t;if(o<.9995){let c=Math.acos(o),h=Math.sin(c);l=Math.sin(l*c)/h,t=Math.sin(t*c)/h,this._x=this._x*l+n*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+a*t,this._onChangeCallback()}else this._x=this._x*l+n*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},Nh=class Nh{constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(nd.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(nd.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=e.elements,a=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,r=e.x,a=e.y,o=e.z,l=e.w,c=2*(a*s-o*n),h=2*(o*t-r*s),u=2*(r*n-a*t);return this.x=t+l*c+a*u-o*h,this.y=n+l*h+o*c-r*u,this.z=s+l*u+r*h-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=et(this.x,e.x,t.x),this.y=et(this.y,e.y,t.y),this.z=et(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=et(this.x,e,t),this.y=et(this.y,e,t),this.z=et(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(et(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,r=e.z,a=t.x,o=t.y,l=t.z;return this.x=s*l-r*o,this.y=r*a-n*l,this.z=n*o-s*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return cc.copy(this).projectOnVector(e),this.sub(cc)}reflect(e){return this.sub(cc.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(et(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};Nh.prototype.isVector3=!0;var N=Nh,cc=new N,nd=new mn,Dh=class Dh{constructor(e,t,n,s,r,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,l,c)}set(e,t,n,s,r,a,o,l,c){let h=this.elements;return h[0]=e,h[1]=s,h[2]=o,h[3]=t,h[4]=r,h[5]=l,h[6]=n,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],h=n[4],u=n[7],d=n[2],f=n[5],p=n[8],y=s[0],g=s[3],x=s[6],S=s[1],A=s[4],_=s[7],T=s[2],v=s[5],m=s[8];return r[0]=a*y+o*S+l*T,r[3]=a*g+o*A+l*v,r[6]=a*x+o*_+l*m,r[1]=c*y+h*S+u*T,r[4]=c*g+h*A+u*v,r[7]=c*x+h*_+u*m,r[2]=d*y+f*S+p*T,r[5]=d*g+f*A+p*v,r[8]=d*x+f*_+p*m,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8];return t*a*h-t*o*c-n*r*h+n*o*l+s*r*c-s*a*l}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],u=h*a-o*c,d=o*l-h*r,f=c*r-a*l,p=t*u+n*d+s*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let y=1/p;return e[0]=u*y,e[1]=(s*c-h*n)*y,e[2]=(o*n-s*a)*y,e[3]=d*y,e[4]=(h*t-s*l)*y,e[5]=(s*r-o*t)*y,e[6]=f*y,e[7]=(n*l-c*t)*y,e[8]=(a*t-n*r)*y,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*a+c*o)+a+e,-s*c,s*l,-s*(-c*a+l*o)+o+t,0,0,1),this}scale(e,t){return bn("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(hc.makeScale(e,t)),this}rotate(e){return bn("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(hc.makeRotation(-e)),this}translate(e,t){return bn("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(hc.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}};Dh.prototype.isMatrix3=!0;var qe=Dh,hc=new qe,id=new qe().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),sd=new qe().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function m0(){let i={enabled:!0,workingColorSpace:rn,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===gt&&(s.r=ci(s.r),s.g=ci(s.g),s.b=ci(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===gt&&(s.r=Rs(s.r),s.g=Rs(s.g),s.b=Rs(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===vi?kr:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[rn]:{primaries:e,whitePoint:n,transfer:kr,toXYZ:id,fromXYZ:sd,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Bt},outputColorSpaceConfig:{drawingBufferColorSpace:Bt}},[Bt]:{primaries:e,whitePoint:n,transfer:gt,toXYZ:id,fromXYZ:sd,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Bt}}}),i}var it=m0();function ci(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Rs(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var ps,To=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{ps===void 0&&(ps=ks("canvas")),ps.width=e.width,ps.height=e.height;let s=ps.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),n=ps}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=ks("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=ci(r[a]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(ci(t[n]/255)*255):t[n]=ci(t[n]);return{data:t,width:e.width,height:e.height}}else return Ie("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},g0=0,Ls=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:g0++}),this.uuid=Un(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(uc(s[a].image)):r.push(uc(s[a]))}else r=uc(s);n.url=r}return t||(e.images[this.uuid]=n),n}};function uc(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?To.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(Ie("Texture: Unable to serialize Texture."),{})}var x0=0,dc=new N,Yt=class i extends Vn{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=Mn,s=Mn,r=Ht,a=Kn,o=An,l=dn,c=i.DEFAULT_ANISOTROPY,h=vi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:x0++}),this.uuid=Un(),this.name="",this.source=new Ls(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new re(0,0),this.repeat=new re(1,1),this.center=new re(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new qe,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(dc).x}get height(){return this.source.getSize(dc).y}get depth(){return this.source.getSize(dc).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){Ie(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){Ie(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==fh)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Ci:e.x=e.x-Math.floor(e.x);break;case Mn:e.x=e.x<0?0:1;break;case zs:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Ci:e.y=e.y-Math.floor(e.y);break;case Mn:e.y=e.y<0?0:1;break;case zs:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Yt.DEFAULT_IMAGE=null;Yt.DEFAULT_MAPPING=fh;Yt.DEFAULT_ANISOTROPY=1;var Uh=class Uh{constructor(e=0,t=0,n=0,s=1){this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*t+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*t+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*t+a[7]*n+a[11]*s+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){let t=et(e.w,-1,1);this.w=2*Math.acos(t);let n=Math.sqrt(1-t*t);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/n,this.y=e.y/n,this.z=e.z/n),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r,l=e.elements,c=l[0],h=l[4],u=l[8],d=l[1],f=l[5],p=l[9],y=l[2],g=l[6],x=l[10];if(Math.abs(h-d)<.01&&Math.abs(u-y)<.01&&Math.abs(p-g)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+y)<.1&&Math.abs(p+g)<.1&&Math.abs(c+f+x-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let A=(c+1)/2,_=(f+1)/2,T=(x+1)/2,v=(h+d)/4,m=(u+y)/4,w=(p+g)/4;return A>_&&A>T?A<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(A),s=v/n,r=m/n):_>T?_<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(_),n=v/s,r=w/s):T<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(T),n=m/r,s=w/r),this.set(n,s,r,t),this}let S=Math.sqrt((g-p)*(g-p)+(u-y)*(u-y)+(d-h)*(d-h));return Math.abs(S)<.001&&(S=1),this.x=(g-p)/S,this.y=(u-y)/S,this.z=(d-h)/S,this.w=Math.acos((c+f+x-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=et(this.x,e.x,t.x),this.y=et(this.y,e.y,t.y),this.z=et(this.z,e.z,t.z),this.w=et(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=et(this.x,e,t),this.y=et(this.y,e,t),this.z=et(this.z,e,t),this.w=et(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(et(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};Uh.prototype.isVector4=!0;var dt=Uh,Ao=class extends Vn{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Ht,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new dt(0,0,e,t),this.scissorTest=!1,this.viewport=new dt(0,0,e,t),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new Yt({width:e,height:t,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:Ht,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,a=this.textures.length;r<a;r++){let o=this.textures[r],l=o.images?o.images[0]:o.image;l.width=e,l.height=t,l.depth=n,o.isData3DTexture!==!0&&(o.isArrayTexture=l.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=e,s.image.height=t,s.image.depth=n),this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new Ls(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},gn=class extends Ao{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},Lr=class extends Yt{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=bt,this.minFilter=bt,this.wrapR=Mn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var Eo=class extends Yt{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=bt,this.minFilter=bt,this.wrapR=Mn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var Ko=class Ko{constructor(e,t,n,s,r,a,o,l,c,h,u,d,f,p,y,g){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,l,c,h,u,d,f,p,y,g)}set(e,t,n,s,r,a,o,l,c,h,u,d,f,p,y,g){let x=this.elements;return x[0]=e,x[4]=t,x[8]=n,x[12]=s,x[1]=r,x[5]=a,x[9]=o,x[13]=l,x[2]=c,x[6]=h,x[10]=u,x[14]=d,x[3]=f,x[7]=p,x[11]=y,x[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Ko().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,s=1/ms.setFromMatrixColumn(e,0).length(),r=1/ms.setFromMatrixColumn(e,1).length(),a=1/ms.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,r=e.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(e.order==="XYZ"){let d=a*h,f=a*u,p=o*h,y=o*u;t[0]=l*h,t[4]=-l*u,t[8]=c,t[1]=f+p*c,t[5]=d-y*c,t[9]=-o*l,t[2]=y-d*c,t[6]=p+f*c,t[10]=a*l}else if(e.order==="YXZ"){let d=l*h,f=l*u,p=c*h,y=c*u;t[0]=d+y*o,t[4]=p*o-f,t[8]=a*c,t[1]=a*u,t[5]=a*h,t[9]=-o,t[2]=f*o-p,t[6]=y+d*o,t[10]=a*l}else if(e.order==="ZXY"){let d=l*h,f=l*u,p=c*h,y=c*u;t[0]=d-y*o,t[4]=-a*u,t[8]=p+f*o,t[1]=f+p*o,t[5]=a*h,t[9]=y-d*o,t[2]=-a*c,t[6]=o,t[10]=a*l}else if(e.order==="ZYX"){let d=a*h,f=a*u,p=o*h,y=o*u;t[0]=l*h,t[4]=p*c-f,t[8]=d*c+y,t[1]=l*u,t[5]=y*c+d,t[9]=f*c-p,t[2]=-c,t[6]=o*l,t[10]=a*l}else if(e.order==="YZX"){let d=a*l,f=a*c,p=o*l,y=o*c;t[0]=l*h,t[4]=y-d*u,t[8]=p*u+f,t[1]=u,t[5]=a*h,t[9]=-o*h,t[2]=-c*h,t[6]=f*u+p,t[10]=d-y*u}else if(e.order==="XZY"){let d=a*l,f=a*c,p=o*l,y=o*c;t[0]=l*h,t[4]=-u,t[8]=c*h,t[1]=d*u+y,t[5]=a*h,t[9]=f*u-p,t[2]=p*u-f,t[6]=o*h,t[10]=y*u+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(_0,e,y0)}lookAt(e,t,n){let s=this.elements;return fn.subVectors(e,t),fn.lengthSq()===0&&(fn.z=1),fn.normalize(),wi.crossVectors(n,fn),wi.lengthSq()===0&&(Math.abs(n.z)===1?fn.x+=1e-4:fn.z+=1e-4,fn.normalize(),wi.crossVectors(n,fn)),wi.normalize(),Ua.crossVectors(fn,wi),s[0]=wi.x,s[4]=Ua.x,s[8]=fn.x,s[1]=wi.y,s[5]=Ua.y,s[9]=fn.y,s[2]=wi.z,s[6]=Ua.z,s[10]=fn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],h=n[1],u=n[5],d=n[9],f=n[13],p=n[2],y=n[6],g=n[10],x=n[14],S=n[3],A=n[7],_=n[11],T=n[15],v=s[0],m=s[4],w=s[8],E=s[12],R=s[1],I=s[5],U=s[9],k=s[13],G=s[2],V=s[6],Y=s[10],B=s[14],J=s[3],X=s[7],Q=s[11],ce=s[15];return r[0]=a*v+o*R+l*G+c*J,r[4]=a*m+o*I+l*V+c*X,r[8]=a*w+o*U+l*Y+c*Q,r[12]=a*E+o*k+l*B+c*ce,r[1]=h*v+u*R+d*G+f*J,r[5]=h*m+u*I+d*V+f*X,r[9]=h*w+u*U+d*Y+f*Q,r[13]=h*E+u*k+d*B+f*ce,r[2]=p*v+y*R+g*G+x*J,r[6]=p*m+y*I+g*V+x*X,r[10]=p*w+y*U+g*Y+x*Q,r[14]=p*E+y*k+g*B+x*ce,r[3]=S*v+A*R+_*G+T*J,r[7]=S*m+A*I+_*V+T*X,r[11]=S*w+A*U+_*Y+T*Q,r[15]=S*E+A*k+_*B+T*ce,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],a=e[1],o=e[5],l=e[9],c=e[13],h=e[2],u=e[6],d=e[10],f=e[14],p=e[3],y=e[7],g=e[11],x=e[15],S=l*f-c*d,A=o*f-c*u,_=o*d-l*u,T=a*f-c*h,v=a*d-l*h,m=a*u-o*h;return t*(y*S-g*A+x*_)-n*(p*S-g*T+x*v)+s*(p*A-y*T+x*m)-r*(p*_-y*v+g*m)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[1],a=e[5],o=e[9],l=e[2],c=e[6],h=e[10];return t*(a*h-o*c)-n*(r*h-o*l)+s*(r*c-a*l)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],u=e[9],d=e[10],f=e[11],p=e[12],y=e[13],g=e[14],x=e[15],S=t*o-n*a,A=t*l-s*a,_=t*c-r*a,T=n*l-s*o,v=n*c-r*o,m=s*c-r*l,w=h*y-u*p,E=h*g-d*p,R=h*x-f*p,I=u*g-d*y,U=u*x-f*y,k=d*x-f*g,G=S*k-A*U+_*I+T*R-v*E+m*w;if(G===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let V=1/G;return e[0]=(o*k-l*U+c*I)*V,e[1]=(s*U-n*k-r*I)*V,e[2]=(y*m-g*v+x*T)*V,e[3]=(d*v-u*m-f*T)*V,e[4]=(l*R-a*k-c*E)*V,e[5]=(t*k-s*R+r*E)*V,e[6]=(g*_-p*m-x*A)*V,e[7]=(h*m-d*_+f*A)*V,e[8]=(a*U-o*R+c*w)*V,e[9]=(n*R-t*U-r*w)*V,e[10]=(p*v-y*_+x*S)*V,e[11]=(u*_-h*v-f*S)*V,e[12]=(o*E-a*I-l*w)*V,e[13]=(t*I-n*E+s*w)*V,e[14]=(y*A-p*T-g*S)*V,e[15]=(h*T-u*A+d*S)*V,this}scale(e){let t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),r=1-n,a=e.x,o=e.y,l=e.z,c=r*a,h=r*o;return this.set(c*a+n,c*o-s*l,c*l+s*o,0,c*o+s*l,h*o+n,h*l-s*a,0,c*l-s*o,h*l+s*a,r*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,a){return this.set(1,n,r,0,e,1,a,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,r=t._x,a=t._y,o=t._z,l=t._w,c=r+r,h=a+a,u=o+o,d=r*c,f=r*h,p=r*u,y=a*h,g=a*u,x=o*u,S=l*c,A=l*h,_=l*u,T=n.x,v=n.y,m=n.z;return s[0]=(1-(y+x))*T,s[1]=(f+_)*T,s[2]=(p-A)*T,s[3]=0,s[4]=(f-_)*v,s[5]=(1-(d+x))*v,s[6]=(g+S)*v,s[7]=0,s[8]=(p+A)*m,s[9]=(g-S)*m,s[10]=(1-(d+y))*m,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),t.identity(),this;let a=ms.set(s[0],s[1],s[2]).length(),o=ms.set(s[4],s[5],s[6]).length(),l=ms.set(s[8],s[9],s[10]).length();r<0&&(a=-a),zn.copy(this);let c=1/a,h=1/o,u=1/l;return zn.elements[0]*=c,zn.elements[1]*=c,zn.elements[2]*=c,zn.elements[4]*=h,zn.elements[5]*=h,zn.elements[6]*=h,zn.elements[8]*=u,zn.elements[9]*=u,zn.elements[10]*=u,t.setFromRotationMatrix(zn),n.x=a,n.y=o,n.z=l,this}makePerspective(e,t,n,s,r,a,o=Sn,l=!1){let c=this.elements,h=2*r/(t-e),u=2*r/(n-s),d=(t+e)/(t-e),f=(n+s)/(n-s),p,y;if(l)p=r/(a-r),y=a*r/(a-r);else if(o===Sn)p=-(a+r)/(a-r),y=-2*a*r/(a-r);else if(o===Is)p=-a/(a-r),y=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=u,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=y,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,s,r,a,o=Sn,l=!1){let c=this.elements,h=2/(t-e),u=2/(n-s),d=-(t+e)/(t-e),f=-(n+s)/(n-s),p,y;if(l)p=1/(a-r),y=a/(a-r);else if(o===Sn)p=-2/(a-r),y=-(a+r)/(a-r);else if(o===Is)p=-1/(a-r),y=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=u,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=p,c[14]=y,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}};Ko.prototype.isMatrix4=!0;var Ke=Ko,ms=new N,zn=new Ke,_0=new N(0,0,0),y0=new N(1,1,1),wi=new N,Ua=new N,fn=new N,rd=new Ke,ad=new mn,Wn=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],h=s[9],u=s[2],d=s[6],f=s[10];switch(t){case"XYZ":this._y=Math.asin(et(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-et(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(et(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-et(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(et(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(o,f));break;case"XZY":this._z=Math.asin(-et(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,f),this._y=0);break;default:Ie("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return rd.makeRotationFromQuaternion(e),this.setFromRotationMatrix(rd,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return ad.setFromEuler(this),this.setFromQuaternion(ad,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Wn.DEFAULT_ORDER="XYZ";var Nr=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},v0=0,od=new N,gs=new mn,ii=new Ke,Fa=new N,xr=new N,M0=new N,S0=new mn,ld=new N(1,0,0),cd=new N(0,1,0),hd=new N(0,0,1),ud={type:"added"},b0={type:"removed"},xs={type:"childadded",child:null},fc={type:"childremoved",child:null},pc=!0,mc=!0,It=class i extends Vn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:v0++}),this.uuid=Un(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new N,t=new Wn,n=new mn,s=new N(1,1,1);function r(){n.setFromEuler(t,!1)}function a(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Ke},normalMatrix:{value:new qe}}),this.matrix=new Ke,this.matrixWorld=new Ke,this.matrixAutoUpdate=pc,this.matrixWorldAutoUpdate=mc,this.matrixWorldNeedsUpdate=!1,this.layers=new Nr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return gs.setFromAxisAngle(e,t),this.quaternion.multiply(gs),this}rotateOnWorldAxis(e,t){return gs.setFromAxisAngle(e,t),this.quaternion.premultiply(gs),this}rotateX(e){return this.rotateOnAxis(ld,e)}rotateY(e){return this.rotateOnAxis(cd,e)}rotateZ(e){return this.rotateOnAxis(hd,e)}translateOnAxis(e,t){return od.copy(e).applyQuaternion(this.quaternion),this.position.add(od.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(ld,e)}translateY(e){return this.translateOnAxis(cd,e)}translateZ(e){return this.translateOnAxis(hd,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(ii.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Fa.copy(e):Fa.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),xr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ii.lookAt(xr,Fa,this.up):ii.lookAt(Fa,xr,this.up),this.quaternion.setFromRotationMatrix(ii),s&&(ii.extractRotation(s.matrixWorld),gs.setFromRotationMatrix(ii),this.quaternion.premultiply(gs.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(Ge("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(ud),xs.child=e,this.dispatchEvent(xs),xs.child=null):Ge("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(b0),fc.child=e,this.dispatchEvent(fc),fc.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),ii.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),ii.multiply(e.parent.matrixWorld)),e.applyMatrix4(ii),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(ud),xs.child=e,this.dispatchEvent(xs),xs.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(xr,e,M0),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(xr,S0,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,s=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*n-r[8]*s,r[13]+=n-r[1]*t-r[5]*n-r[9]*s,r[14]+=s-r[2]*t-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,n)}return n}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(e))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];r(e.shapes,u)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(e.materials,this.material[l]));s.material=o}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(e.animations,l))}}if(t){let o=a(e.geometries),l=a(e.materials),c=a(e.textures),h=a(e.images),u=a(e.shapes),d=a(e.skeletons),f=a(e.animations),p=a(e.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),d.length>0&&(n.skeletons=d),f.length>0&&(n.animations=f),p.length>0&&(n.nodes=p)}return n.object=s,n;function a(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return bn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),pc}static set DEFAULT_MATRIX_AUTO_UPDATE(e){bn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),pc=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return bn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),mc}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){bn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),mc=e}};It.DEFAULT_UP=new N(0,1,0);var qt=class extends It{constructor(){super(),this.isGroup=!0,this.type="Group"}},w0={type:"move"},Ns=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new qt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new qt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new N,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new N),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new qt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new N,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new N,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){a=!0;for(let y of e.hand.values()){let g=t.getJointPose(y,n),x=this._getHandJoint(c,y);g!==null&&(x.matrix.fromArray(g.transform.matrix),x.matrix.decompose(x.position,x.quaternion,x.scale),x.matrixWorldNeedsUpdate=!0,x.jointRadius=g.radius),x.visible=g!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],d=h.position.distanceTo(u.position),f=.02,p=.005;c.inputState.pinching&&d>f+p?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&d<=f-p&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));o!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(w0)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new qt;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},Pf={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},In={h:0,s:0,l:0},Vi={h:0,s:0,l:0};function gc(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var Le=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Bt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,it.colorSpaceToWorking(this,t),this}setRGB(e,t,n,s=it.workingColorSpace){return this.r=e,this.g=t,this.b=n,it.colorSpaceToWorking(this,s),this}setHSL(e,t,n,s=it.workingColorSpace){if(e=Ah(e,1),t=et(t,0,1),n=et(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,a=2*n-r;this.r=gc(a,r,e+1/3),this.g=gc(a,r,e),this.b=gc(a,r,e-1/3)}return it.colorSpaceToWorking(this,s),this}setStyle(e,t=Bt){function n(r){r!==void 0&&parseFloat(r)<1&&Ie("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,t);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:Ie("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);Ie("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Bt){let n=Pf[e.toLowerCase()];return n!==void 0?this.setHex(n,t):Ie("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=ci(e.r),this.g=ci(e.g),this.b=ci(e.b),this}copyLinearToSRGB(e){return this.r=Rs(e.r),this.g=Rs(e.g),this.b=Rs(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Bt){return it.workingToColorSpace(jt.copy(this),e),Math.round(et(jt.r*255,0,255))*65536+Math.round(et(jt.g*255,0,255))*256+Math.round(et(jt.b*255,0,255))}getHexString(e=Bt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=it.workingColorSpace){it.workingToColorSpace(jt.copy(this),t);let n=jt.r,s=jt.g,r=jt.b,a=Math.max(n,s,r),o=Math.min(n,s,r),l,c,h=(o+a)/2;if(o===a)l=0,c=0;else{let u=a-o;switch(c=h<=.5?u/(a+o):u/(2-a-o),a){case n:l=(s-r)/u+(s<r?6:0);break;case s:l=(r-n)/u+2;break;case r:l=(n-s)/u+4;break}l/=6}return e.h=l,e.s=c,e.l=h,e}getRGB(e,t=it.workingColorSpace){return it.workingToColorSpace(jt.copy(this),t),e.r=jt.r,e.g=jt.g,e.b=jt.b,e}getStyle(e=Bt){it.workingToColorSpace(jt.copy(this),e);let t=jt.r,n=jt.g,s=jt.b;return e!==Bt?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(In),this.setHSL(In.h+e,In.s+t,In.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(In),e.getHSL(Vi),In.s===0&&(In.h=Vi.h),Vi.s===0&&(Vi.h=In.h);let n=Cr(In.h,Vi.h,t),s=Cr(In.s,Vi.s,t),r=Cr(In.l,Vi.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},jt=new Le;Le.NAMES=Pf;var Dr=class extends It{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Wn,this.environmentIntensity=1,this.environmentRotation=new Wn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},kn=new N,si=new N,xc=new N,ri=new N,_s=new N,ys=new N,dd=new N,_c=new N,yc=new N,vc=new N,Mc=new dt,Sc=new dt,bc=new dt,Ur=class i{constructor(e=new N,t=new N,n=new N){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),kn.subVectors(e,t),s.cross(kn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){kn.subVectors(s,t),si.subVectors(n,t),xc.subVectors(e,t);let a=kn.dot(kn),o=kn.dot(si),l=kn.dot(xc),c=si.dot(si),h=si.dot(xc),u=a*c-o*o;if(u===0)return r.set(0,0,0),null;let d=1/u,f=(c*l-o*h)*d,p=(a*h-o*l)*d;return r.set(1-f-p,p,f)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,ri)===null?!1:ri.x>=0&&ri.y>=0&&ri.x+ri.y<=1}static getInterpolation(e,t,n,s,r,a,o,l){return this.getBarycoord(e,t,n,s,ri)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,ri.x),l.addScaledVector(a,ri.y),l.addScaledVector(o,ri.z),l)}static getInterpolatedAttribute(e,t,n,s,r,a){return Mc.setScalar(0),Sc.setScalar(0),bc.setScalar(0),Mc.fromBufferAttribute(e,t),Sc.fromBufferAttribute(e,n),bc.fromBufferAttribute(e,s),a.setScalar(0),a.addScaledVector(Mc,r.x),a.addScaledVector(Sc,r.y),a.addScaledVector(bc,r.z),a}static isFrontFacing(e,t,n,s){return kn.subVectors(n,t),si.subVectors(e,t),kn.cross(si).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return kn.subVectors(this.c,this.b),si.subVectors(this.a,this.b),kn.cross(si).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,r=this.c,a,o;_s.subVectors(s,n),ys.subVectors(r,n),_c.subVectors(e,n);let l=_s.dot(_c),c=ys.dot(_c);if(l<=0&&c<=0)return t.copy(n);yc.subVectors(e,s);let h=_s.dot(yc),u=ys.dot(yc);if(h>=0&&u<=h)return t.copy(s);let d=l*u-h*c;if(d<=0&&l>=0&&h<=0&&l-h>0)return a=l/(l-h),t.copy(n).addScaledVector(_s,a);vc.subVectors(e,r);let f=_s.dot(vc),p=ys.dot(vc);if(p>=0&&f<=p)return t.copy(r);let y=f*c-l*p;if(y<=0&&c>=0&&p<=0)return o=c/(c-p),t.copy(n).addScaledVector(ys,o);let g=h*p-f*u;if(g<=0&&u-h>=0&&f-p>=0)return dd.subVectors(r,s),o=(u-h)/(u-h+(f-p)),t.copy(s).addScaledVector(dd,o);let x=1/(g+y+d);return a=y*x,o=d*x,t.copy(n).addScaledVector(_s,a).addScaledVector(ys,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},xn=class{constructor(e=new N(1/0,1/0,1/0),t=new N(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Pn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Pn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=Pn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,Pn):Pn.fromBufferAttribute(r,a),Pn.applyMatrix4(e.matrixWorld),this.expandByPoint(Pn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Oa.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Oa.copy(n.boundingBox)),Oa.applyMatrix4(e.matrixWorld),this.union(Oa)}let s=e.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return e.isEmpty()?!1:(this.clampPoint(e.center,Pn),Pn.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter(_r),Ba.subVectors(this.max,_r),vs.subVectors(e.a,_r),Ms.subVectors(e.b,_r),Ss.subVectors(e.c,_r),!wc(T0,vs,Ms,Ss,Ba)))return!1;Ti.subVectors(Ms,vs),Ai.subVectors(Ss,Ms),Wi.subVectors(vs,Ss);let t=[0,-Ti.z,Ti.y,0,-Ai.z,Ai.y,0,-Wi.z,Wi.y,Ti.z,0,-Ti.x,Ai.z,0,-Ai.x,Wi.z,0,-Wi.x,-Ti.y,Ti.x,0,-Ai.y,Ai.x,0,-Wi.y,Wi.x,0];return wc(t,vs,Ms,Ss,Ba)?(Ga.crossVectors(Ti,Ai),t=[Ga.x,Ga.y,Ga.z],wc(t,vs,Ms,Ss,Ba)):!1}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Pn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Pn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(ai[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),ai[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),ai[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),ai[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),ai[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),ai[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),ai[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),ai[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(ai),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},ai=[new N,new N,new N,new N,new N,new N,new N,new N],Pn=new N,Oa=new xn,vs=new N,Ms=new N,Ss=new N,Ti=new N,Ai=new N,Wi=new N,_r=new N,Ba=new N,Ga=new N,Xi=new N,T0=[1,0,0,0,1,0,0,0,1];function wc(i,e,t,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){Xi.fromArray(i,r);let o=s.x*Math.abs(Xi.x)+s.y*Math.abs(Xi.y)+s.z*Math.abs(Xi.z),l=e.dot(Xi),c=t.dot(Xi),h=n.dot(Xi);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}var Ut=new N,Ha=new re,A0=0,Ft=class extends Vn{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:A0++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=wh,this.updateRanges=[],this.gpuType=Qt,this.version=0,this._normalizationScale=e!==void 0?Nl(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Ha.fromBufferAttribute(this,t),Ha.applyMatrix3(e),this.setXY(t,Ha.x,Ha.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Ut.fromBufferAttribute(this,t),Ut.applyMatrix3(e),this.setXYZ(t,Ut.x,Ut.y,Ut.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Ut.fromBufferAttribute(this,t),Ut.applyMatrix4(e),this.setXYZ(t,Ut.x,Ut.y,Ut.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Ut.fromBufferAttribute(this,t),Ut.applyNormalMatrix(e),this.setXYZ(t,Ut.x,Ut.y,Ut.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Ut.fromBufferAttribute(this,t),Ut.transformDirection(e),this.setXYZ(t,Ut.x,Ut.y,Ut.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):Eh(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):Rh(e,this.array)}};var Ds=class extends Ft{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var Us=class extends Ft{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var Mt=class extends Ft{constructor(e,t,n){super(new Float32Array(e),t,n)}},E0=new xn,yr=new N,Tc=new N,hn=class{constructor(e=new N,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):E0.setFromPoints(e).getCenter(n);let s=0;for(let r=0,a=e.length;r<a;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;yr.subVectors(e,this.center);let t=yr.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(yr,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Tc.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(yr.copy(e.center).add(Tc)),this.expandByPoint(yr.copy(e.center).sub(Tc))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},R0=0,vn=new Ke,Ac=new It,bs=new N,pn=new xn,vr=new xn,On=new N,Va=new N,Wa=new N,kt=class i extends Vn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:R0++}),this.uuid=Un(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Jp(e)?Us:Ds)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new qe().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return vn.makeRotationFromQuaternion(e),this.applyMatrix4(vn),this}rotateX(e){return vn.makeRotationX(e),this.applyMatrix4(vn),this}rotateY(e){return vn.makeRotationY(e),this.applyMatrix4(vn),this}rotateZ(e){return vn.makeRotationZ(e),this.applyMatrix4(vn),this}translate(e,t,n){return vn.makeTranslation(e,t,n),this.applyMatrix4(vn),this}scale(e,t,n){return vn.makeScale(e,t,n),this.applyMatrix4(vn),this}lookAt(e){return Ac.lookAt(e),Ac.updateMatrix(),this.applyMatrix4(Ac.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(bs).negate(),this.translate(bs.x,bs.y,bs.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let s=0,r=e.length;s<r;s++){let a=e[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Mt(n,3))}else{let n=Math.min(e.length,t.count);for(let s=0;s<n;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&Ie("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new xn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Ge("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new N(-1/0,-1/0,-1/0),new N(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let r=t[n];pn.setFromBufferAttribute(r),this.morphTargetsRelative?(Va.addVectors(this.boundingBox.min,pn.min),Wa.addVectors(this.boundingBox.max,pn.max),this.boundingBox.expandByPoint(Va),this.boundingBox.expandByPoint(Wa)):(this.boundingBox.expandByPoint(pn.min),this.boundingBox.expandByPoint(pn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Ge('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new hn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Ge("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new N,1/0);return}if(e){let n=this.boundingSphere.center;if(pn.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){let o=t[r];vr.setFromBufferAttribute(o),this.morphTargetsRelative?(Va.addVectors(pn.min,vr.min),Wa.addVectors(pn.max,vr.max),pn.expandByPoint(Va),pn.expandByPoint(Wa)):(pn.expandByPoint(vr.min),pn.expandByPoint(vr.max))}pn.getCenter(n);let s=0;for(let r=0,a=e.count;r<a;r++)On.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(On));if(t)for(let r=0,a=t.length;r<a;r++){let o=t[r],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)On.fromBufferAttribute(o,c),l&&(bs.fromBufferAttribute(e,c),On.add(bs)),s=Math.max(s,n.distanceToSquared(On))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&Ge('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){Ge("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,s=t.normal,r=t.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new Ft(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));let o=[],l=[],c=new Uint8Array(n.count);for(let E=0;E<n.count;E++)o[E]=new N,l[E]=new N;let h=new N,u=new N,d=new N,f=new re,p=new re,y=new re,g=new N,x=new N;function S(E,R,I){c[E]=c[R]=c[I]=1,h.fromBufferAttribute(n,E),u.fromBufferAttribute(n,R),d.fromBufferAttribute(n,I),f.fromBufferAttribute(r,E),p.fromBufferAttribute(r,R),y.fromBufferAttribute(r,I),u.sub(h),d.sub(h),p.sub(f),y.sub(f);let U=1/(p.x*y.y-y.x*p.y);isFinite(U)&&(g.copy(u).multiplyScalar(y.y).addScaledVector(d,-p.y).multiplyScalar(U),x.copy(d).multiplyScalar(p.x).addScaledVector(u,-y.x).multiplyScalar(U),o[E].add(g),o[R].add(g),o[I].add(g),l[E].add(x),l[R].add(x),l[I].add(x))}let A=this.groups;A.length===0&&(A=[{start:0,count:e.count}]);for(let E=0,R=A.length;E<R;++E){let I=A[E],U=I.start,k=I.count;for(let G=U,V=Math.min(e.count,U+k);G<V;G+=3)S(e.getX(G+0),e.getX(G+1),e.getX(G+2))}let _=new N,T=new N,v=new N,m=new N;function w(E){v.fromBufferAttribute(s,E),m.copy(v);let R=o[E];_.copy(R),_.sub(v.multiplyScalar(v.dot(R))).normalize(),_.lengthSq()===0&&(Math.abs(m.x)<.9?_.set(1,0,0):_.set(0,1,0),_.crossVectors(m,_).normalize()),T.crossVectors(m,R);let U=T.dot(l[E])<0?-1:1;a.setXYZW(E,_.x,_.y,_.z,U)}for(let E=0,R=n.count;E<R;++E)c[E]&&w(E);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new Ft(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let d=0,f=n.count;d<f;d++)n.setXYZ(d,0,0,0);let s=new N,r=new N,a=new N,o=new N,l=new N,c=new N,h=new N,u=new N;if(e)for(let d=0,f=e.count;d<f;d+=3){let p=e.getX(d+0),y=e.getX(d+1),g=e.getX(d+2);s.fromBufferAttribute(t,p),r.fromBufferAttribute(t,y),a.fromBufferAttribute(t,g),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),o.fromBufferAttribute(n,p),l.fromBufferAttribute(n,y),c.fromBufferAttribute(n,g),o.add(h),l.add(h),c.add(h),n.setXYZ(p,o.x,o.y,o.z),n.setXYZ(y,l.x,l.y,l.z),n.setXYZ(g,c.x,c.y,c.z)}else for(let d=0,f=t.count;d<f;d+=3)s.fromBufferAttribute(t,d+0),r.fromBufferAttribute(t,d+1),a.fromBufferAttribute(t,d+2),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),n.setXYZ(d+0,h.x,h.y,h.z),n.setXYZ(d+1,h.x,h.y,h.z),n.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)On.fromBufferAttribute(e,t),On.normalize(),e.setXYZ(t,On.x,On.y,On.z)}toNonIndexed(){function e(o,l){let c=o.array,h=o.itemSize,u=o.normalized,d=new c.constructor(l.length*h),f=0,p=0;for(let y=0,g=l.length;y<g;y++){o.isInterleavedBufferAttribute?f=l[y]*o.data.stride+o.offset:f=l[y]*h;for(let x=0;x<h;x++)d[p++]=c[f++]}return new Ft(d,h,u)}if(this.index===null)return Ie("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=e(l,n);t.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let h=0,u=c.length;h<u;h++){let d=c[h],f=e(d,n);l.push(f)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let l in n){let c=n[l];e.data.attributes[l]=c.toJSON(e.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let u=0,d=c.length;u<d;u++){let f=c[u];h.push(f.toJSON(e.data))}h.length>0&&(s[l]=h,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let s=e.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(t))}let r=e.morphAttributes;for(let c in r){let h=[],u=r[c];for(let d=0,f=u.length;d<f;d++)h.push(u[d].clone(t));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let c=0,h=a.length;c<h;c++){let u=a[c];this.addGroup(u.start,u.count,u.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},Fs=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=wh,this.updateRanges=[],this.version=0,this.uuid=Un()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let s=0,r=this.stride;s<r;s++)this.array[e+s]=t.array[n+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=fd(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=this.array.slice(0).buffer);let n=new this.array.constructor(e.arrayBuffers[t]),s=new this.constructor(n,this.stride);return s.setUsage(this.usage),s}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=fd(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:t,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};function fd(i){return i.buffer._uuid===void 0&&(i.buffer._uuid=Un()),i.byteOffset===0&&i.byteLength===i.buffer.byteLength?i.buffer._uuid:i.buffer._uuid+":"+i.byteOffset+":"+i.byteLength}var sn=new N,Os=class i{constructor(e,t,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=s,this._normalizationScale=e!==void 0?Nl(e.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)sn.fromBufferAttribute(this,t),sn.applyMatrix4(e),this.setXYZ(t,sn.x,sn.y,sn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)sn.fromBufferAttribute(this,t),sn.applyNormalMatrix(e),this.setXYZ(t,sn.x,sn.y,sn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)sn.fromBufferAttribute(this,t),sn.transformDirection(e),this.setXYZ(t,sn.x,sn.y,sn.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=this._denormalize(t)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=this._denormalize(t)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=this._denormalize(t)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=this._denormalize(t)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this.data.array[e+3]=r,this}clone(e){if(e===void 0){Pr("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return new Ft(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new i(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){Pr("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):Eh(e,this.data.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):Rh(e,this.data.array)}},Ec=new N,C0=new N,z0=new qe,Ln=class{constructor(e=new N(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=Ec.subVectors(n,t).cross(C0.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let s=e.delta(Ec),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(s,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||z0.getNormalMatrix(e),s=this.coplanarPoint(Ec).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},I0=0,an=class extends Vn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:I0++}),this.uuid=Un(),this.name="",this.type="Material",this.blending=Js,this.side=$n,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=sh,this.blendDst=rh,this.blendEquation=os,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Le(0,0,0),this.blendAlpha=0,this.depthFunc=Cs,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=bf,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=xo,this.stencilZFail=xo,this.stencilZPass=xo,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){Ie(`Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){Ie(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(t){let r=s(e.textures),a=s(e.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new Le().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(n=>new Ln().fromJSON(n))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let n=e.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new re().fromArray(n)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new re().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}};var oi=new N,Rc=new N,Xa=new N,qa=new N,ji=class{constructor(e=new N,t=new N(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,oi)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=oi.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(oi.copy(this.origin).addScaledVector(this.direction,t),oi.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){Rc.copy(e).add(t).multiplyScalar(.5),Xa.copy(t).sub(e).normalize(),qa.copy(this.origin).sub(Rc);let r=e.distanceTo(t)*.5,a=-this.direction.dot(Xa),o=qa.dot(this.direction),l=-qa.dot(Xa),c=qa.lengthSq(),h=Math.abs(1-a*a),u,d,f,p;if(h>0)if(u=a*l-o,d=a*o-l,p=r*h,u>=0)if(d>=-p)if(d<=p){let y=1/h;u*=y,d*=y,f=u*(u+a*d+2*o)+d*(a*u+d+2*l)+c}else d=r,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*l)+c;else d=-r,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*l)+c;else d<=-p?(u=Math.max(0,-(-a*r+o)),d=u>0?-r:Math.min(Math.max(-r,-l),r),f=-u*u+d*(d+2*l)+c):d<=p?(u=0,d=Math.min(Math.max(-r,-l),r),f=d*(d+2*l)+c):(u=Math.max(0,-(a*r+o)),d=u>0?r:Math.min(Math.max(-r,-l),r),f=-u*u+d*(d+2*l)+c);else d=a>0?-r:r,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(Rc).addScaledVector(Xa,d),f}intersectSphere(e,t){if(e.radius<0)return null;oi.subVectors(e.center,this.origin);let n=oi.dot(this.direction),s=oi.dot(oi)-n*n,r=e.radius*e.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,a,o,l,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(n=(e.min.x-d.x)*c,s=(e.max.x-d.x)*c):(n=(e.max.x-d.x)*c,s=(e.min.x-d.x)*c),h>=0?(r=(e.min.y-d.y)*h,a=(e.max.y-d.y)*h):(r=(e.max.y-d.y)*h,a=(e.min.y-d.y)*h),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),u>=0?(o=(e.min.z-d.z)*u,l=(e.max.z-d.z)*u):(o=(e.max.z-d.z)*u,l=(e.min.z-d.z)*u),n>l||o>s)||((o>n||n!==n)&&(n=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,oi)!==null}intersectTriangle(e,t,n,s,r){let a=this.origin,o=this.direction,l=o.x,c=o.y,h=o.z,u=e.x-a.x,d=e.y-a.y,f=e.z-a.z,p=t.x-a.x,y=t.y-a.y,g=t.z-a.z,x=n.x-a.x,S=n.y-a.y,A=n.z-a.z,_=Math.abs(l),T=Math.abs(c),v=Math.abs(h),m,w,E,R,I,U,k,G,V,Y,B,J;if(_>=T&&_>=v?(E=l,U=u,V=p,J=x,l>=0?(m=c,w=h,R=d,I=f,k=y,G=g,Y=S,B=A):(m=h,w=c,R=f,I=d,k=g,G=y,Y=A,B=S)):T>=v?(E=c,U=d,V=y,J=S,c>=0?(m=h,w=l,R=f,I=u,k=g,G=p,Y=A,B=x):(m=l,w=h,R=u,I=f,k=p,G=g,Y=x,B=A)):(E=h,U=f,V=g,J=A,h>=0?(m=l,w=c,R=u,I=d,k=p,G=y,Y=x,B=S):(m=c,w=l,R=d,I=u,k=y,G=p,Y=S,B=x)),E===0)return null;let X=m/E,Q=w/E,ce=1/E,Me=R-X*U,Ye=I-Q*U,$=k-X*V,xe=G-Q*V,Te=Y-X*J,Ne=B-Q*J,_e=Te*xe-Ne*$,De=Me*Ne-Ye*Te,Tt=$*Ye-xe*Me;if(s){if(_e<0||De<0||Tt<0)return null}else if((_e<0||De<0||Tt<0)&&(_e>0||De>0||Tt>0))return null;let Oe=_e+De+Tt;if(Oe===0)return null;let nt=ce*(_e*U+De*V+Tt*J);return(Oe>0?nt<0:nt>0)?null:this.at(nt/Oe,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},wn=class extends an{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Le(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Wn,this.combine=Zo,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},pd=new Ke,qi=new ji,Ya=new hn,md=new N,$a=new N,Ka=new N,Za=new N,gd=new N,xd=new N,_d=new N,Ja=new re,ja=new re,Qa=new re,Cc=new dt,eo=new dt,yd=new N,to=new N,Pt=class extends It{constructor(e=new kt,t=new wn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){return this.getVertexAttribute("position",e,t)}getVertexAttribute(e,t,n){let s=this.geometry,r=s.attributes[e],a=s.morphAttributes[e],o=s.morphTargetsRelative;n.fromBufferAttribute(r,t);let l=this.morphTargetInfluences;if(a&&l){eo.setScalar(0);for(let c=0,h=a.length;c<h;c++){let u=l[c];u!==0&&(Cc.fromBufferAttribute(a[c],t),o?eo.addScaledVector(Cc,u):eo.addScaledVector(Cc.sub(n),u))}n.add(eo)}return n}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Ya.copy(n.boundingSphere),Ya.applyMatrix4(r),qi.copy(e.ray).recast(e.near),!(Ya.containsPoint(qi.origin)===!1&&(qi.intersectSphere(Ya,md)===null||qi.origin.distanceToSquared(md)>(e.far-e.near)**2))&&(pd.copy(r).invert(),qi.copy(e.ray).applyMatrix4(pd),!(n.boundingBox!==null&&qi.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,qi)))}_computeIntersections(e,t,n){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,d=r.groups,f=r.drawRange;if(o!==null)if(Array.isArray(a))for(let p=0,y=d.length;p<y;p++){let g=d[p],x=a[g.materialIndex],S=Math.max(g.start,f.start),A=Math.min(o.count,Math.min(g.start+g.count,f.start+f.count));for(let _=S,T=A;_<T;_+=3){let v=o.getX(_),m=o.getX(_+1),w=o.getX(_+2);s=no(this,x,e,n,c,h,u,v,m,w),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=g.materialIndex,t.push(s))}}else{let p=Math.max(0,f.start),y=Math.min(o.count,f.start+f.count);for(let g=p,x=y;g<x;g+=3){let S=o.getX(g),A=o.getX(g+1),_=o.getX(g+2);s=no(this,a,e,n,c,h,u,S,A,_),s&&(s.faceIndex=Math.floor(g/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let p=0,y=d.length;p<y;p++){let g=d[p],x=a[g.materialIndex],S=Math.max(g.start,f.start),A=Math.min(l.count,Math.min(g.start+g.count,f.start+f.count));for(let _=S,T=A;_<T;_+=3){let v=_,m=_+1,w=_+2;s=no(this,x,e,n,c,h,u,v,m,w),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=g.materialIndex,t.push(s))}}else{let p=Math.max(0,f.start),y=Math.min(l.count,f.start+f.count);for(let g=p,x=y;g<x;g+=3){let S=g,A=g+1,_=g+2;s=no(this,a,e,n,c,h,u,S,A,_),s&&(s.faceIndex=Math.floor(g/3),t.push(s))}}}};function k0(i,e,t,n,s,r,a,o){let l;if(e.side===ln?l=n.intersectTriangle(a,r,s,!0,o):l=n.intersectTriangle(s,r,a,e.side===$n,o),l===null)return null;to.copy(o),to.applyMatrix4(i.matrixWorld);let c=t.ray.origin.distanceTo(to);return c<t.near||c>t.far?null:{distance:c,point:to.clone(),object:i}}function no(i,e,t,n,s,r,a,o,l,c){i.getVertexAttribute("position",o,$a),i.getVertexAttribute("position",l,Ka),i.getVertexAttribute("position",c,Za);let h=k0(i,e,t,n,$a,Ka,Za,yd);if(h){let u=new N;Ur.getBarycoord(yd,$a,Ka,Za,u),s&&(i.getVertexAttribute("uv",o,Ja),i.getVertexAttribute("uv",l,ja),i.getVertexAttribute("uv",c,Qa),h.uv=new re().addScaledVector(Ja,u.x).addScaledVector(ja,u.y).addScaledVector(Qa,u.z)),r&&(i.getVertexAttribute("uv1",o,Ja),i.getVertexAttribute("uv1",l,ja),i.getVertexAttribute("uv1",c,Qa),h.uv1=new re().addScaledVector(Ja,u.x).addScaledVector(ja,u.y).addScaledVector(Qa,u.z)),a&&(i.getVertexAttribute("normal",o,gd),i.getVertexAttribute("normal",l,xd),i.getVertexAttribute("normal",c,_d),h.normal=new N().addScaledVector(gd,u.x).addScaledVector(xd,u.y).addScaledVector(_d,u.z),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let d={a:o,b:l,c,normal:new N,materialIndex:0};Ur.getNormal($a,Ka,Za,d.normal),h.face=d,h.barycoord=u}return h}var Mr=new dt,vd=new dt,Md=new dt,Sd=new dt,Sr=new dt,io=new N,zc=new hn,bd=new Ke,Ic=new ji,Fr=class extends Pt{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=Fc,this.bindMatrix=new Ke,this.bindMatrixInverse=new Ke,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new xn),this.boundingBox.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,io),this.boundingBox.expandByPoint(io)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new hn),this.boundingSphere.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,io),this.boundingSphere.expandByPoint(io)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}raycast(e,t){let n=this.material,s=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),zc.copy(this.boundingSphere),zc.applyMatrix4(s),e.ray.intersectsSphere(zc)!==!1&&(bd.copy(s).invert(),Ic.copy(e.ray).applyMatrix4(bd),!(this.boundingBox!==null&&Ic.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,Ic)))}getVertexAttribute(e,t,n){return super.getVertexAttribute(e,t,n),e==="position"?this.applyBoneTransform(t,n):(e==="normal"||e==="tangent")&&(Sr.set(n.x,n.y,n.z,0),this.applyBoneTransform(t,Sr),n.x=Sr.x,n.y=Sr.y,n.z=Sr.z),n}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new dt,t=this.geometry.attributes.skinWeight;for(let n=0,s=t.count;n<s;n++){e.fromBufferAttribute(t,n);let r=1/e.manhattanLength();r!==1/0?e.multiplyScalar(r):e.set(1,0,0,0),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===Fc?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===yf?this.bindMatrixInverse.copy(this.bindMatrix).invert():Ie("SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){let n=this.skeleton,s=this.geometry;vd.fromBufferAttribute(s.attributes.skinIndex,e),Md.fromBufferAttribute(s.attributes.skinWeight,e),t.isVector4?(Mr.copy(t),t.set(0,0,0,0)):(Mr.set(t.x,t.y,t.z,1),t.set(0,0,0)),Mr.applyMatrix4(this.bindMatrix);for(let r=0;r<4;r++){let a=Md.getComponent(r);if(a!==0){let o=vd.getComponent(r);Sd.copy(Mr).applyMatrix4(n.boneInverses[o]).applyMatrix4(n.bones[o].matrixWorld),t.addScaledVector(Sd,a)}}return t.isVector4&&(t.w=Mr.w),t.applyMatrix4(this.bindMatrixInverse)}},Bs=class extends It{constructor(){super(),this.isBone=!0,this.type="Bone"}},Gs=class extends Yt{constructor(e=null,t=1,n=1,s,r,a,o,l,c=bt,h=bt,u,d){super(null,a,o,l,c,h,s,r,u,d),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},wd=new Ke,P0=new Ke,Or=class i{constructor(e=[],t=[]){this.uuid=Un(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.previousBoneMatrices=null,this.boneTexture=null,this.previousBoneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){Ie("Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,s=this.bones.length;n<s;n++)this.boneInverses.push(new Ke)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let n=new Ke;this.bones[e]&&n.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&n.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let e=this.bones,t=this.boneInverses,n=this.boneMatrices,s=this.boneTexture;for(let r=0,a=e.length;r<a;r++){let o=e[r]?e[r].matrixWorld:P0;wd.multiplyMatrices(o,t[r]),wd.toArray(n,r*16)}s!==null&&(s.needsUpdate=!0)}clone(){return new i(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let n=new Gs(t,e,e,An,Qt);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){let s=this.bones[t];if(s.name===e)return s}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null),this.previousBoneTexture!==null&&(this.previousBoneTexture.dispose(),this.previousBoneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,s=e.bones.length;n<s;n++){let r=e.bones[n],a=t[r];a===void 0&&(Ie("Skeleton: No bone found with UUID:",r),a=new Bs),this.bones.push(a),this.boneInverses.push(new Ke().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){let e={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,n=this.boneInverses;for(let s=0,r=t.length;s<r;s++){let a=t[s];e.bones.push(a.uuid);let o=n[s];e.boneInverses.push(o.toArray())}return e}},hi=class extends Ft{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},ws=new Ke,Td=new Ke,so=[],Ad=new xn,L0=new Ke,br=new Pt,wr=new hn,Br=class extends Pt{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new hi(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,L0)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new xn),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,ws),Ad.copy(e.boundingBox).applyMatrix4(ws),this.boundingBox.union(Ad)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new hn),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,ws),wr.copy(e.boundingSphere).applyMatrix4(ws),this.boundingSphere.union(wr)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,a=e*r+1;for(let o=0;o<n.length;o++)n[o]=s[a+o]}raycast(e,t){let n=this.matrixWorld,s=this.count;if(br.geometry=this.geometry,br.material=this.material,br.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),wr.copy(this.boundingSphere),wr.applyMatrix4(n),e.ray.intersectsSphere(wr)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,ws),Td.multiplyMatrices(n,ws),br.matrixWorld=Td,br.raycast(e,so);for(let a=0,o=so.length;a<o;a++){let l=so[a];l.instanceId=r,l.object=this,t.push(l)}so.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new hi(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new Gs(new Float32Array(s*this.count),s,this.count,tl,Qt));let r=this.morphTexture.source.data.data,a=0;for(let c=0;c<n.length;c++)a+=n[c];let o=this.geometry.morphTargetsRelative?1:1-a,l=s*e;return r[l]=o,r.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},Yi=new hn,N0=new re(.5,.5),ro=new N,zi=class{constructor(e=new Ln,t=new Ln,n=new Ln,s=new Ln,r=new Ln,a=new Ln){this.planes=[e,t,n,s,r,a]}set(e,t,n,s,r,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=Sn,n=!1){let s=this.planes,r=e.elements,a=r[0],o=r[1],l=r[2],c=r[3],h=r[4],u=r[5],d=r[6],f=r[7],p=r[8],y=r[9],g=r[10],x=r[11],S=r[12],A=r[13],_=r[14],T=r[15];if(s[0].setComponents(c-a,f-h,x-p,T-S).normalize(),s[1].setComponents(c+a,f+h,x+p,T+S).normalize(),s[2].setComponents(c+o,f+u,x+y,T+A).normalize(),s[3].setComponents(c-o,f-u,x-y,T-A).normalize(),n)s[4].setComponents(l,d,g,_).normalize(),s[5].setComponents(c-l,f-d,x-g,T-_).normalize();else if(s[4].setComponents(c-l,f-d,x-g,T-_).normalize(),t===Sn)s[5].setComponents(c+l,f+d,x+g,T+_).normalize();else if(t===Is)s[5].setComponents(l,d,g,_).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Yi.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Yi.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Yi)}intersectsSprite(e){Yi.center.set(0,0,0);let t=N0.distanceTo(e.center);return Yi.radius=.7071067811865476+t,Yi.applyMatrix4(e.matrixWorld),this.intersectsSphere(Yi)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if(ro.x=s.normal.x>0?e.max.x:e.min.x,ro.y=s.normal.y>0?e.max.y:e.min.y,ro.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(ro)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Ed=new Ke,Ro=class i{constructor(){this.coordinateSystem=Sn,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let s=0;s<t.length;s++){let r=t[s];Ed.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new zi),n[s].setFromProjectionMatrix(Ed,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let s=0;s<e._count;s++)t[s]===void 0&&(t[s]=new zi),t[s].copy(n[s]);return this._count=e._count,this}clone(){return new i().copy(this)}};var Hs=class extends an{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Le(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},Co=new N,zo=new N,Rd=new Ke,Tr=new ji,ao=new hn,kc=new N,Cd=new N,Qi=class extends It{constructor(e=new kt,t=new Hs){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let s=1,r=t.count;s<r;s++)Co.fromBufferAttribute(t,s-1),zo.fromBufferAttribute(t,s),n[s]=n[s-1],n[s]+=Co.distanceTo(zo);e.setAttribute("lineDistance",new Mt(n,1))}else Ie("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),ao.copy(n.boundingSphere),ao.applyMatrix4(s),ao.radius+=r,e.ray.intersectsSphere(ao)===!1)return;Rd.copy(s).invert(),Tr.copy(e.ray).applyMatrix4(Rd);let o=r/s.getMaxScaleOnAxis(),l=o*o,c=this.isLineSegments?2:1,h=n.index,d=n.attributes.position;if(h!==null){let f=Math.max(0,a.start),p=Math.min(h.count,a.start+a.count);for(let y=f,g=p-1;y<g;y+=c){let x=h.getX(y),S=h.getX(y+1),A=oo(this,e,Tr,l,x,S,y);A&&t.push(A)}if(this.isLineLoop){let y=h.getX(p-1),g=h.getX(f),x=oo(this,e,Tr,l,y,g,p-1);x&&t.push(x)}}else{let f=Math.max(0,a.start),p=Math.min(d.count,a.start+a.count);for(let y=f,g=p-1;y<g;y+=c){let x=oo(this,e,Tr,l,y,y+1,y);x&&t.push(x)}if(this.isLineLoop){let y=oo(this,e,Tr,l,p-1,f,p-1);y&&t.push(y)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function oo(i,e,t,n,s,r,a){let o=i.geometry.attributes.position;if(Co.fromBufferAttribute(o,s),zo.fromBufferAttribute(o,r),t.distanceSqToSegment(Co,zo,kc,Cd)>n)return;kc.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(kc);if(!(c<e.near||c>e.far))return{distance:c,point:Cd.clone().applyMatrix4(i.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:i}}var zd=new N,Id=new N,Gr=class extends Qi{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let s=0,r=t.count;s<r;s+=2)zd.fromBufferAttribute(t,s),Id.fromBufferAttribute(t,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+zd.distanceTo(Id);e.setAttribute("lineDistance",new Mt(n,1))}else Ie("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},Hr=class extends Qi{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}},Vs=class extends an{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Le(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},kd=new Ke,Vc=new ji,lo=new hn,co=new N,Vr=class extends It{constructor(e=new kt,t=new Vs){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),lo.copy(n.boundingSphere),lo.applyMatrix4(s),lo.radius+=r,e.ray.intersectsSphere(lo)===!1)return;kd.copy(s).invert(),Vc.copy(e.ray).applyMatrix4(kd);let o=r/s.getMaxScaleOnAxis(),l=o*o,c=n.index,u=n.attributes.position;if(c!==null){let d=Math.max(0,a.start),f=Math.min(c.count,a.start+a.count);for(let p=d,y=f;p<y;p++){let g=c.getX(p);co.fromBufferAttribute(u,g),Pd(co,g,l,s,e,t,this)}}else{let d=Math.max(0,a.start),f=Math.min(u.count,a.start+a.count);for(let p=d,y=f;p<y;p++)co.fromBufferAttribute(u,p),Pd(co,p,l,s,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function Pd(i,e,t,n,s,r,a){let o=Vc.distanceSqToPoint(i);if(o<t){let l=new N;Vc.closestPointToPoint(i,l),l.applyMatrix4(n);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:a})}}var Wr=class extends Yt{constructor(e=[],t=yi,n,s,r,a,o,l,c,h){super(e,t,n,s,r,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}};var ui=class extends Yt{constructor(e,t,n=Nn,s,r,a,o=bt,l=bt,c,h=Hn,u=1){if(h!==Hn&&h!==Zn)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:e,height:t,depth:u};super(d,s,r,a,o,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Ls(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},Xr=class extends ui{constructor(e,t=Nn,n=yi,s,r,a=bt,o=bt,l,c=Hn){let h={width:e,height:e,depth:1},u=[h,h,h,h,h,h];super(e,e,t,n,s,r,a,o,l,c),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},qr=class extends Yt{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},Ii=class i extends kt{constructor(e=1,t=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],h=[],u=[],d=0,f=0;p("z","y","x",-1,-1,n,t,e,a,r,0),p("z","y","x",1,-1,n,t,-e,a,r,1),p("x","z","y",1,1,e,n,t,s,a,2),p("x","z","y",1,-1,e,n,-t,s,a,3),p("x","y","z",1,-1,e,t,n,s,r,4),p("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new Mt(c,3)),this.setAttribute("normal",new Mt(h,3)),this.setAttribute("uv",new Mt(u,2));function p(y,g,x,S,A,_,T,v,m,w,E){let R=_/m,I=T/w,U=_/2,k=T/2,G=v/2,V=m+1,Y=w+1,B=0,J=0,X=new N;for(let Q=0;Q<Y;Q++){let ce=Q*I-k;for(let Me=0;Me<V;Me++){let Ye=Me*R-U;X[y]=Ye*S,X[g]=ce*A,X[x]=G,c.push(X.x,X.y,X.z),X[y]=0,X[g]=0,X[x]=v>0?1:-1,h.push(X.x,X.y,X.z),u.push(Me/m),u.push(1-Q/w),B+=1}}for(let Q=0;Q<w;Q++)for(let ce=0;ce<m;ce++){let Me=d+ce+V*Q,Ye=d+ce+V*(Q+1),$=d+(ce+1)+V*(Q+1),xe=d+(ce+1)+V*Q;l.push(Me,Ye,xe),l.push(Ye,$,xe),J+=6}o.addGroup(f,J,E),f+=J,d+=B}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};var di=class i extends kt{constructor(e=1,t=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:s},t=Math.max(3,t);let r=[],a=[],o=[],l=[],c=new N,h=new re;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let u=0,d=3;u<=t;u++,d+=3){let f=n+u/t*s;c.x=e*Math.cos(f),c.y=e*Math.sin(f),a.push(c.x,c.y,c.z),o.push(0,0,1),h.x=(a[d]/e+1)/2,h.y=(a[d+1]/e+1)/2,l.push(h.x,h.y)}for(let u=1;u<=t;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new Mt(a,3)),this.setAttribute("normal",new Mt(o,3)),this.setAttribute("uv",new Mt(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.segments,e.thetaStart,e.thetaLength)}};var Io=class i extends kt{constructor(e=[],t=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:s};let r=[],a=[];o(s),c(n),h(),this.setAttribute("position",new Mt(r,3)),this.setAttribute("normal",new Mt(r.slice(),3)),this.setAttribute("uv",new Mt(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function o(S){let A=new N,_=new N,T=new N;for(let v=0;v<t.length;v+=3)f(t[v+0],A),f(t[v+1],_),f(t[v+2],T),l(A,_,T,S)}function l(S,A,_,T){let v=T+1,m=[];for(let w=0;w<=v;w++){m[w]=[];let E=S.clone().lerp(_,w/v),R=A.clone().lerp(_,w/v),I=v-w;for(let U=0;U<=I;U++)U===0&&w===v?m[w][U]=E:m[w][U]=E.clone().lerp(R,U/I)}for(let w=0;w<v;w++)for(let E=0;E<2*(v-w)-1;E++){let R=Math.floor(E/2);E%2===0?(d(m[w][R+1]),d(m[w+1][R]),d(m[w][R])):(d(m[w][R+1]),d(m[w+1][R+1]),d(m[w+1][R]))}}function c(S){let A=new N;for(let _=0;_<r.length;_+=3)A.x=r[_+0],A.y=r[_+1],A.z=r[_+2],A.normalize().multiplyScalar(S),r[_+0]=A.x,r[_+1]=A.y,r[_+2]=A.z}function h(){let S=new N;for(let A=0;A<r.length;A+=3){S.x=r[A+0],S.y=r[A+1],S.z=r[A+2];let _=g(S)/2/Math.PI+.5,T=x(S)/Math.PI+.5;a.push(_,1-T)}p(),u()}function u(){for(let S=0;S<a.length;S+=6){let A=a[S+0],_=a[S+2],T=a[S+4],v=Math.max(A,_,T),m=Math.min(A,_,T);v>.9&&m<.1&&(A<.2&&(a[S+0]+=1),_<.2&&(a[S+2]+=1),T<.2&&(a[S+4]+=1))}}function d(S){r.push(S.x,S.y,S.z)}function f(S,A){let _=S*3;A.x=e[_+0],A.y=e[_+1],A.z=e[_+2]}function p(){let S=new N,A=new N,_=new N,T=new N,v=new re,m=new re,w=new re;for(let E=0,R=0;E<r.length;E+=9,R+=6){S.set(r[E+0],r[E+1],r[E+2]),A.set(r[E+3],r[E+4],r[E+5]),_.set(r[E+6],r[E+7],r[E+8]),v.set(a[R+0],a[R+1]),m.set(a[R+2],a[R+3]),w.set(a[R+4],a[R+5]),T.copy(S).add(A).add(_).divideScalar(3);let I=g(T);y(v,R+0,S,I),y(m,R+2,A,I),y(w,R+4,_,I)}}function y(S,A,_,T){T<0&&S.x===1&&(a[A]=S.x-1),_.x===0&&_.z===0&&(a[A]=T/2/Math.PI+.5)}function g(S){return Math.atan2(S.z,-S.x)}function x(S){return Math.atan2(-S.y,Math.sqrt(S.x*S.x+S.z*S.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.vertices,e.indices,e.radius,e.detail)}};var _n=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Ie("Curve: .getPoint() not implemented.")}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,s=this.getPoint(0),r=0;t.push(0);for(let a=1;a<=e;a++)n=this.getPoint(a/e),r+=n.distanceTo(s),t.push(r),s=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),s=0,r=n.length,a;t?a=t:a=e*n[r-1];let o=0,l=r-1,c;for(;o<=l;)if(s=Math.floor(o+(l-o)/2),c=n[s]-a,c<0)o=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===a)return s/(r-1);let h=n[s],d=n[s+1]-h,f=(a-h)/d;return(s+f)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),o=this.getPoint(r),l=t||(a.isVector2?new re:new N);return l.copy(o).sub(a).normalize(),l}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new N,s=[],r=[],a=[],o=new N,l=new Ke;for(let f=0;f<=e;f++){let p=f/e;s[f]=this.getTangentAt(p,new N)}r[0]=new N,a[0]=new N;let c=Number.MAX_VALUE,h=Math.abs(s[0].x),u=Math.abs(s[0].y),d=Math.abs(s[0].z);h<=c&&(c=h,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),d<=c&&n.set(0,0,1),o.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let f=1;f<=e;f++){if(r[f]=r[f-1].clone(),a[f]=a[f-1].clone(),o.crossVectors(s[f-1],s[f]),o.length()>Number.EPSILON){o.normalize();let p=Math.acos(et(s[f-1].dot(s[f]),-1,1));r[f].applyMatrix4(l.makeRotationAxis(o,p))}a[f].crossVectors(s[f],r[f])}if(t===!0){let f=Math.acos(et(r[0].dot(r[e]),-1,1));f/=e,s[0].dot(o.crossVectors(r[0],r[e]))>0&&(f=-f);for(let p=1;p<=e;p++)r[p].applyMatrix4(l.makeRotationAxis(s[p],f*p)),a[p].crossVectors(s[p],r[p])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}},Ws=class extends _n{constructor(e=0,t=0,n=1,s=1,r=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(e,t=new re){let n=t,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);let o=this.aStartAngle+e*r,l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),d=l-this.aX,f=c-this.aY;l=d*h-f*u+this.aX,c=d*u+f*h+this.aY}return n.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},ko=class extends Ws{constructor(e,t,n,s,r,a){super(e,t,n,n,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function Ch(){let i=0,e=0,t=0,n=0;function s(r,a,o,l){i=r,e=o,t=-3*r+3*a-2*o-l,n=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,c){s(a,o,c*(o-r),c*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,c,h,u){let d=(a-r)/c-(o-r)/(c+h)+(o-a)/h,f=(o-a)/h-(l-a)/(h+u)+(l-o)/u;d*=h,f*=h,s(a,o,d,f)},calc:function(r){let a=r*r,o=a*r;return i+e*r+t*a+n*o}}}var Ld=new N,Nd=new N,Pc=new Ch,Lc=new Ch,Nc=new Ch,Po=class extends _n{constructor(e=[],t=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=s}getPoint(e,t=new N){let n=t,s=this.points,r=s.length,a=(r-(this.closed?0:1))*e,o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let c,h;this.closed||o>0?c=s[(o-1)%r]:(Nd.subVectors(s[0],s[1]).add(s[0]),c=Nd);let u=s[o%r],d=s[(o+1)%r];if(this.closed||o+2<r?h=s[(o+2)%r]:(Ld.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=Ld),this.curveType==="centripetal"||this.curveType==="chordal"){let f=this.curveType==="chordal"?.5:.25,p=Math.pow(c.distanceToSquared(u),f),y=Math.pow(u.distanceToSquared(d),f),g=Math.pow(d.distanceToSquared(h),f);y<1e-4&&(y=1),p<1e-4&&(p=y),g<1e-4&&(g=y),Pc.initNonuniformCatmullRom(c.x,u.x,d.x,h.x,p,y,g),Lc.initNonuniformCatmullRom(c.y,u.y,d.y,h.y,p,y,g),Nc.initNonuniformCatmullRom(c.z,u.z,d.z,h.z,p,y,g)}else this.curveType==="catmullrom"&&(Pc.initCatmullRom(c.x,u.x,d.x,h.x,this.tension),Lc.initCatmullRom(c.y,u.y,d.y,h.y,this.tension),Nc.initCatmullRom(c.z,u.z,d.z,h.z,this.tension));return n.set(Pc.calc(l),Lc.calc(l),Nc.calc(l)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new N().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function Dd(i,e,t,n,s){let r=(n-e)*.5,a=(s-t)*.5,o=i*i,l=i*o;return(2*t-2*n+r+a)*l+(-3*t+3*n-2*r-a)*o+r*i+t}function D0(i,e){let t=1-i;return t*t*e}function U0(i,e){return 2*(1-i)*i*e}function F0(i,e){return i*i*e}function zr(i,e,t,n){return D0(i,e)+U0(i,t)+F0(i,n)}function O0(i,e){let t=1-i;return t*t*t*e}function B0(i,e){let t=1-i;return 3*t*t*i*e}function G0(i,e){return 3*(1-i)*i*i*e}function H0(i,e){return i*i*i*e}function Ir(i,e,t,n,s){return O0(i,e)+B0(i,t)+G0(i,n)+H0(i,s)}var Yr=class extends _n{constructor(e=new re,t=new re,n=new re,s=new re){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new re){let n=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(Ir(e,s.x,r.x,a.x,o.x),Ir(e,s.y,r.y,a.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Lo=class extends _n{constructor(e=new N,t=new N,n=new N,s=new N){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new N){let n=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(Ir(e,s.x,r.x,a.x,o.x),Ir(e,s.y,r.y,a.y,o.y),Ir(e,s.z,r.z,a.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},$r=class extends _n{constructor(e=new re,t=new re){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new re){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new re){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},No=class extends _n{constructor(e=new N,t=new N){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new N){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new N){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Kr=class extends _n{constructor(e=new re,t=new re,n=new re){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new re){let n=t,s=this.v0,r=this.v1,a=this.v2;return n.set(zr(e,s.x,r.x,a.x),zr(e,s.y,r.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Do=class extends _n{constructor(e=new N,t=new N,n=new N){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new N){let n=t,s=this.v0,r=this.v1,a=this.v2;return n.set(zr(e,s.x,r.x,a.x),zr(e,s.y,r.y,a.y),zr(e,s.z,r.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Zr=class extends _n{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new re){let n=t,s=this.points,r=(s.length-1)*e,a=Math.floor(r),o=r-a,l=s[a===0?a:a-1],c=s[a],h=s[a>s.length-2?s.length-1:a+1],u=s[a>s.length-3?s.length-1:a+2];return n.set(Dd(o,l.x,c.x,h.x,u.x),Dd(o,l.y,c.y,h.y,u.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new re().fromArray(s))}return this}},Wc=Object.freeze({__proto__:null,ArcCurve:ko,CatmullRomCurve3:Po,CubicBezierCurve:Yr,CubicBezierCurve3:Lo,EllipseCurve:Ws,LineCurve:$r,LineCurve3:No,QuadraticBezierCurve:Kr,QuadraticBezierCurve3:Do,SplineCurve:Zr}),Uo=class extends _n{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Wc[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let a=s[r]-n,o=this.curves[r],l=o.getLength(),c=l===0?0:1-a/l;return o.getPointAt(c,t)}r++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,s=this.curves.length;n<s;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let s=0,r=this.curves;s<r.length;s++){let a=r[s],o=a.isEllipseCurve?e*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,l=a.getPoints(o);for(let c=0;c<l.length;c++){let h=l[c];n&&n.equals(h)||(t.push(h),n=h)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this.cacheLengths=null,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(new Wc[s.type]().fromJSON(s))}return this.cacheLengths=null,this}},Jr=class extends Uo{constructor(e){super(),this.type="Path",this.currentPoint=new re,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new $r(this.currentPoint.clone(),new re(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,s){let r=new Kr(this.currentPoint.clone(),new re(e,t),new re(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(e,t,n,s,r,a){let o=new Yr(this.currentPoint.clone(),new re(e,t),new re(n,s),new re(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),n=new Zr(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,s,r,a){let o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+o,t+l,n,s,r,a),this}absarc(e,t,n,s,r,a){return this.absellipse(e,t,n,n,s,r,a),this}ellipse(e,t,n,s,r,a,o,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(e+c,t+h,n,s,r,a,o,l),this}absellipse(e,t,n,s,r,a,o,l){let c=new Ws(e,t,n,s,r,a,o,l);if(this.curves.length>0){let u=c.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},Xs=class extends Jr{constructor(e){super(e),this.uuid=Un(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,s=this.holes.length;n<s;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let s=this.holes[t];e.holes.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(new Jr().fromJSON(s))}return this}};function V0(i,e,t=2){let n=e&&e.length,s=n?e[0]*t:i.length,r=Lf(i,0,s,t,!0),a=[];if(!r||r.next===r.prev)return a;let o,l,c;if(n&&(r=$0(i,e,r,t)),i.length>80*t){o=i[0],l=i[1];let h=o,u=l;for(let d=t;d<s;d+=t){let f=i[d],p=i[d+1];f<o&&(o=f),p<l&&(l=p),f>h&&(h=f),p>u&&(u=p)}c=Math.max(h-o,u-l),c=c!==0?32767/c:0}return jr(r,a,t,o,l,c,0),a}function Lf(i,e,t,n,s){let r;if(s===rm(i,e,t,n)>0)for(let a=e;a<t;a+=n)r=Ud(a/n|0,i[a],i[a+1],r);else for(let a=t-n;a>=e;a-=n)r=Ud(a/n|0,i[a],i[a+1],r);return r&&qs(r,r.next)&&(ea(r),r=r.next),r}function es(i,e){if(!i)return i;e||(e=i);let t=i,n;do if(n=!1,!t.steiner&&(qs(t,t.next)||Et(t.prev,t,t.next)===0)){if(ea(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function jr(i,e,t,n,s,r,a){if(!i)return;!a&&r&&Q0(i,n,s,r);let o=i;for(;i.prev!==i.next;){let l=i.prev,c=i.next;if(r?X0(i,n,s,r):W0(i)){e.push(l.i,i.i,c.i),ea(i),i=c.next,o=c.next;continue}if(i=c,i===o){a?a===1?(i=q0(es(i),e),jr(i,e,t,n,s,r,2)):a===2&&Y0(i,e,t,n,s,r):jr(es(i),e,t,n,s,r,1);break}}}function W0(i){let e=i.prev,t=i,n=i.next;if(Et(e,t,n)>=0)return!1;let s=e.x,r=t.x,a=n.x,o=e.y,l=t.y,c=n.y,h=Math.min(s,r,a),u=Math.min(o,l,c),d=Math.max(s,r,a),f=Math.max(o,l,c),p=n.next;for(;p!==e;){if(p.x>=h&&p.x<=d&&p.y>=u&&p.y<=f&&Ar(s,o,r,l,a,c,p.x,p.y)&&Et(p.prev,p,p.next)>=0)return!1;p=p.next}return!0}function X0(i,e,t,n){let s=i.prev,r=i,a=i.next;if(Et(s,r,a)>=0)return!1;let o=s.x,l=r.x,c=a.x,h=s.y,u=r.y,d=a.y,f=Math.min(o,l,c),p=Math.min(h,u,d),y=Math.max(o,l,c),g=Math.max(h,u,d),x=Xc(f,p,e,t,n),S=Xc(y,g,e,t,n),A=i.prevZ,_=i.nextZ;for(;A&&A.z>=x&&_&&_.z<=S;){if(A.x>=f&&A.x<=y&&A.y>=p&&A.y<=g&&A!==s&&A!==a&&Ar(o,h,l,u,c,d,A.x,A.y)&&Et(A.prev,A,A.next)>=0||(A=A.prevZ,_.x>=f&&_.x<=y&&_.y>=p&&_.y<=g&&_!==s&&_!==a&&Ar(o,h,l,u,c,d,_.x,_.y)&&Et(_.prev,_,_.next)>=0))return!1;_=_.nextZ}for(;A&&A.z>=x;){if(A.x>=f&&A.x<=y&&A.y>=p&&A.y<=g&&A!==s&&A!==a&&Ar(o,h,l,u,c,d,A.x,A.y)&&Et(A.prev,A,A.next)>=0)return!1;A=A.prevZ}for(;_&&_.z<=S;){if(_.x>=f&&_.x<=y&&_.y>=p&&_.y<=g&&_!==s&&_!==a&&Ar(o,h,l,u,c,d,_.x,_.y)&&Et(_.prev,_,_.next)>=0)return!1;_=_.nextZ}return!0}function q0(i,e){let t=i;do{let n=t.prev,s=t.next.next;!qs(n,s)&&Df(n,t,t.next,s)&&Qr(n,s)&&Qr(s,n)&&(e.push(n.i,t.i,s.i),ea(t),ea(t.next),t=i=s),t=t.next}while(t!==i);return es(t)}function Y0(i,e,t,n,s,r){let a=i;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&nm(a,o)){let l=Uf(a,o);a=es(a,a.next),l=es(l,l.next),jr(a,e,t,n,s,r,0),jr(l,e,t,n,s,r,0);return}o=o.next}a=a.next}while(a!==i)}function $0(i,e,t,n){let s=[];for(let r=0,a=e.length;r<a;r++){let o=e[r]*n,l=r<a-1?e[r+1]*n:i.length,c=Lf(i,o,l,n,!1);c===c.next&&(c.steiner=!0),s.push(tm(c))}s.sort(K0);for(let r=0;r<s.length;r++)t=Z0(s[r],t);return t}function K0(i,e){let t=i.x-e.x;if(t===0&&(t=i.y-e.y,t===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),s=(e.next.y-e.y)/(e.next.x-e.x);t=n-s}return t}function Z0(i,e){let t=J0(i,e);if(!t)return e;let n=Uf(t,i);return es(n,n.next),es(t,t.next)}function J0(i,e){let t=e,n=i.x,s=i.y,r=-1/0,a;if(qs(i,t))return t;do{if(qs(i,t.next))return t.next;if(s<=t.y&&s>=t.next.y&&t.next.y!==t.y){let u=t.x+(s-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(u<=n&&u>r&&(r=u,a=t.x<t.next.x?t:t.next,u===n))return a}t=t.next}while(t!==e);if(!a)return null;let o=a,l=a.x,c=a.y,h=1/0;t=a;do{if(n>=t.x&&t.x>=l&&n!==t.x&&Nf(s<c?n:r,s,l,c,s<c?r:n,s,t.x,t.y)){let u=Math.abs(s-t.y)/(n-t.x);Qr(t,i)&&(u<h||u===h&&(t.x>a.x||t.x===a.x&&j0(a,t)))&&(a=t,h=u)}t=t.next}while(t!==o);return a}function j0(i,e){return Et(i.prev,i,e.prev)<0&&Et(e.next,i,i.next)<0}function Q0(i,e,t,n){let s=i;do s.z===0&&(s.z=Xc(s.x,s.y,e,t,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,em(s)}function em(i){let e,t=1;do{let n=i,s;i=null;let r=null;for(e=0;n;){e++;let a=n,o=0;for(let c=0;c<t&&(o++,a=a.nextZ,!!a);c++);let l=t;for(;o>0||l>0&&a;)o!==0&&(l===0||!a||n.z<=a.z)?(s=n,n=n.nextZ,o--):(s=a,a=a.nextZ,l--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=a}r.nextZ=null,t*=2}while(e>1);return i}function Xc(i,e,t,n,s){return i=(i-t)*s|0,e=(e-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,i|e<<1}function tm(i){let e=i,t=i;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==i);return t}function Nf(i,e,t,n,s,r,a,o){return(s-a)*(e-o)>=(i-a)*(r-o)&&(i-a)*(n-o)>=(t-a)*(e-o)&&(t-a)*(r-o)>=(s-a)*(n-o)}function Ar(i,e,t,n,s,r,a,o){return!(i===a&&e===o)&&Nf(i,e,t,n,s,r,a,o)}function nm(i,e){return i.next.i!==e.i&&i.prev.i!==e.i&&!im(i,e)&&(Qr(i,e)&&Qr(e,i)&&sm(i,e)&&(Et(i.prev,i,e.prev)||Et(i,e.prev,e))||qs(i,e)&&Et(i.prev,i,i.next)>0&&Et(e.prev,e,e.next)>0)}function Et(i,e,t){return(e.y-i.y)*(t.x-e.x)-(e.x-i.x)*(t.y-e.y)}function qs(i,e){return i.x===e.x&&i.y===e.y}function Df(i,e,t,n){let s=uo(Et(i,e,t)),r=uo(Et(i,e,n)),a=uo(Et(t,n,i)),o=uo(Et(t,n,e));return!!(s!==r&&a!==o||s===0&&ho(i,t,e)||r===0&&ho(i,n,e)||a===0&&ho(t,i,n)||o===0&&ho(t,e,n))}function ho(i,e,t){return e.x<=Math.max(i.x,t.x)&&e.x>=Math.min(i.x,t.x)&&e.y<=Math.max(i.y,t.y)&&e.y>=Math.min(i.y,t.y)}function uo(i){return i>0?1:i<0?-1:0}function im(i,e){let t=i;do{if(t.i!==i.i&&t.next.i!==i.i&&t.i!==e.i&&t.next.i!==e.i&&Df(t,t.next,i,e))return!0;t=t.next}while(t!==i);return!1}function Qr(i,e){return Et(i.prev,i,i.next)<0?Et(i,e,i.next)>=0&&Et(i,i.prev,e)>=0:Et(i,e,i.prev)<0||Et(i,i.next,e)<0}function sm(i,e){let t=i,n=!1,s=(i.x+e.x)/2,r=(i.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&s<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==i);return n}function Uf(i,e){let t=qc(i.i,i.x,i.y),n=qc(e.i,e.x,e.y),s=i.next,r=e.prev;return i.next=e,e.prev=i,t.next=s,s.prev=t,n.next=t,t.prev=n,r.next=n,n.prev=r,n}function Ud(i,e,t,n){let s=qc(i,e,t);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function ea(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function qc(i,e,t){return{i,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function rm(i,e,t,n){let s=0;for(let r=e,a=t-n;r<t;r+=n)s+=(i[a]-i[r])*(i[r+1]+i[a+1]),a=r;return s}var Yc=class{static triangulate(e,t,n=2){return V0(e,t,n)}},$i=class i{static area(e){let t=e.length,n=0;for(let s=t-1,r=0;r<t;s=r++)n+=e[s].x*e[r].y-e[r].x*e[s].y;return n*.5}static isClockWise(e){return i.area(e)<0}static triangulateShape(e,t){let n=[],s=[],r=[];Fd(e),Od(n,e);let a=e.length;t.forEach(Fd);for(let l=0;l<t.length;l++)s.push(a),a+=t[l].length,Od(n,t[l]);let o=Yc.triangulate(n,s);for(let l=0;l<o.length;l+=3)r.push(o.slice(l,l+3));return r}};function Fd(i){let e=i.length;e>2&&i[e-1].equals(i[0])&&i.pop()}function Od(i,e){for(let t=0;t<e.length;t++)i.push(e[t].x),i.push(e[t].y)}var ta=class i extends kt{constructor(e=new Xs([new re(.5,.5),new re(-.5,.5),new re(-.5,-.5),new re(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,s=[],r=[];for(let o=0,l=e.length;o<l;o++){let c=e[o];a(c)}this.setAttribute("position",new Mt(s,3)),this.setAttribute("uv",new Mt(r,2)),this.computeVertexNormals();function a(o){let l=[],c=t.curveSegments!==void 0?t.curveSegments:12,h=t.steps!==void 0?t.steps:1,u=t.depth!==void 0?t.depth:1,d=t.bevelEnabled!==void 0?t.bevelEnabled:!0,f=t.bevelThickness!==void 0?t.bevelThickness:.2,p=t.bevelSize!==void 0?t.bevelSize:f-.1,y=t.bevelOffset!==void 0?t.bevelOffset:0,g=t.bevelSegments!==void 0?t.bevelSegments:3,x=t.extrudePath,S=t.UVGenerator!==void 0?t.UVGenerator:am,A,_=!1,T,v,m,w;if(x){A=x.getSpacedPoints(h),_=!0,d=!1;let ee=x.isCatmullRomCurve3?x.closed:!1;T=x.computeFrenetFrames(h,ee),v=new N,m=new N,w=new N}d||(g=0,f=0,p=0,y=0);let E=o.extractPoints(c),R=E.shape,I=E.holes;!$i.isClockWise(R)&&(R=R.reverse());for(let ee=0,he=I.length;ee<he;ee++){let ae=I[ee];$i.isClockWise(ae)&&(I[ee]=ae.reverse())}function k(ee){let ae=10000000000000001e-36,we=ee[0];for(let me=1;me<=ee.length;me++){let $e=me%ee.length,ke=ee[$e],rt=ke.x-we.x,lt=ke.y-we.y,ft=rt*rt+lt*lt,L=Math.max(Math.abs(ke.x),Math.abs(ke.y),Math.abs(we.x),Math.abs(we.y)),Nt=ae*L*L;if(ft<=Nt){ee.splice($e,1),me--;continue}we=ke}}k(R),I.forEach(k);let G=I.length,V=R;for(let ee=0;ee<G;ee++){let he=I[ee];R=R.concat(he)}function Y(ee,he,ae){return he||Ge("ExtrudeGeometry: vec does not exist"),ee.clone().addScaledVector(he,ae)}let B=R.length;function J(ee,he,ae){let we,me,$e,ke=ee.x-he.x,rt=ee.y-he.y,lt=ae.x-ee.x,ft=ae.y-ee.y,L=ke*ke+rt*rt,Nt=ke*ft-rt*lt;if(Math.abs(Nt)>Number.EPSILON){let at=Math.sqrt(L),_t=Math.sqrt(lt*lt+ft*ft),oe=he.x-rt/at,Ct=he.y+ke/at,Be=ae.x-ft/_t,Xe=ae.y+lt/_t,C=((Be-oe)*ft-(Xe-Ct)*lt)/(ke*ft-rt*lt);we=oe+ke*C-ee.x,me=Ct+rt*C-ee.y;let M=we*we+me*me;if(M<=2)return new re(we,me);$e=Math.sqrt(M/2)}else{let at=!1;ke>Number.EPSILON?lt>Number.EPSILON&&(at=!0):ke<-Number.EPSILON?lt<-Number.EPSILON&&(at=!0):Math.sign(rt)===Math.sign(ft)&&(at=!0),at?(we=-rt,me=ke,$e=Math.sqrt(L)):(we=ke,me=rt,$e=Math.sqrt(L/2))}return new re(we/$e,me/$e)}let X=[];for(let ee=0,he=V.length,ae=he-1,we=ee+1;ee<he;ee++,ae++,we++)ae===he&&(ae=0),we===he&&(we=0),X[ee]=J(V[ee],V[ae],V[we]);let Q=[],ce,Me=X.concat();for(let ee=0,he=G;ee<he;ee++){let ae=I[ee];ce=[];for(let we=0,me=ae.length,$e=me-1,ke=we+1;we<me;we++,$e++,ke++)$e===me&&($e=0),ke===me&&(ke=0),ce[we]=J(ae[we],ae[$e],ae[ke]);Q.push(ce),Me=Me.concat(ce)}let Ye;if(g===0)Ye=$i.triangulateShape(V,I);else{let ee=[],he=[];for(let ae=0;ae<g;ae++){let we=ae/g,me=f*Math.cos(we*Math.PI/2),$e=p*Math.sin(we*Math.PI/2)+y;for(let ke=0,rt=V.length;ke<rt;ke++){let lt=Y(V[ke],X[ke],$e);De(lt.x,lt.y,-me),we===0&&ee.push(lt)}for(let ke=0,rt=G;ke<rt;ke++){let lt=I[ke];ce=Q[ke];let ft=[];for(let L=0,Nt=lt.length;L<Nt;L++){let at=Y(lt[L],ce[L],$e);De(at.x,at.y,-me),we===0&&ft.push(at)}we===0&&he.push(ft)}}Ye=$i.triangulateShape(ee,he)}let $=Ye.length,xe=p+y;for(let ee=0;ee<B;ee++){let he=d?Y(R[ee],Me[ee],xe):R[ee];_?(m.copy(T.normals[0]).multiplyScalar(he.x),v.copy(T.binormals[0]).multiplyScalar(he.y),w.copy(A[0]).add(m).add(v),De(w.x,w.y,w.z)):De(he.x,he.y,0)}for(let ee=1;ee<=h;ee++)for(let he=0;he<B;he++){let ae=d?Y(R[he],Me[he],xe):R[he];_?(m.copy(T.normals[ee]).multiplyScalar(ae.x),v.copy(T.binormals[ee]).multiplyScalar(ae.y),w.copy(A[ee]).add(m).add(v),De(w.x,w.y,w.z)):De(ae.x,ae.y,u/h*ee)}for(let ee=g-1;ee>=0;ee--){let he=ee/g,ae=f*Math.cos(he*Math.PI/2),we=p*Math.sin(he*Math.PI/2)+y;for(let me=0,$e=V.length;me<$e;me++){let ke=Y(V[me],X[me],we);De(ke.x,ke.y,u+ae)}for(let me=0,$e=I.length;me<$e;me++){let ke=I[me];ce=Q[me];for(let rt=0,lt=ke.length;rt<lt;rt++){let ft=Y(ke[rt],ce[rt],we);_?De(ft.x,ft.y+A[h-1].y,A[h-1].x+ae):De(ft.x,ft.y,u+ae)}}}Te(),Ne();function Te(){let ee=s.length/3;if(d){let he=0,ae=B*he;for(let we=0;we<$;we++){let me=Ye[we];Tt(me[2]+ae,me[1]+ae,me[0]+ae)}he=h+g*2,ae=B*he;for(let we=0;we<$;we++){let me=Ye[we];Tt(me[0]+ae,me[1]+ae,me[2]+ae)}}else{for(let he=0;he<$;he++){let ae=Ye[he];Tt(ae[2],ae[1],ae[0])}for(let he=0;he<$;he++){let ae=Ye[he];Tt(ae[0]+B*h,ae[1]+B*h,ae[2]+B*h)}}n.addGroup(ee,s.length/3-ee,0)}function Ne(){let ee=s.length/3,he=0;_e(V,he),he+=V.length;for(let ae=0,we=I.length;ae<we;ae++){let me=I[ae];_e(me,he),he+=me.length}n.addGroup(ee,s.length/3-ee,1)}function _e(ee,he){let ae=ee.length;for(;--ae>=0;){let we=ae,me=ae-1;me<0&&(me=ee.length-1);for(let $e=0,ke=h+g*2;$e<ke;$e++){let rt=B*$e,lt=B*($e+1),ft=he+we+rt,L=he+me+rt,Nt=he+me+lt,at=he+we+lt;Oe(ft,L,Nt,at)}}}function De(ee,he,ae){l.push(ee),l.push(he),l.push(ae)}function Tt(ee,he,ae){nt(ee),nt(he),nt(ae);let we=s.length/3,me=S.generateTopUV(n,s,we-3,we-2,we-1);ht(me[0]),ht(me[1]),ht(me[2])}function Oe(ee,he,ae,we){nt(ee),nt(he),nt(we),nt(he),nt(ae),nt(we);let me=s.length/3,$e=S.generateSideWallUV(n,s,me-6,me-3,me-2,me-1);ht($e[0]),ht($e[1]),ht($e[3]),ht($e[1]),ht($e[2]),ht($e[3])}function nt(ee){s.push(l[ee*3+0]),s.push(l[ee*3+1]),s.push(l[ee*3+2])}function ht(ee){r.push(ee.x),r.push(ee.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,n=this.parameters.options;return om(t,n,e)}static fromJSON(e,t){let n=[];for(let r=0,a=e.shapes.length;r<a;r++){let o=t[e.shapes[r]];n.push(o)}let s=e.options.extrudePath;return s!==void 0&&(e.options.extrudePath=new Wc[s.type]().fromJSON(s)),new i(n,e.options)}},am={generateTopUV:function(i,e,t,n,s){let r=e[t*3],a=e[t*3+1],o=e[n*3],l=e[n*3+1],c=e[s*3],h=e[s*3+1];return[new re(r,a),new re(o,l),new re(c,h)]},generateSideWallUV:function(i,e,t,n,s,r){let a=e[t*3],o=e[t*3+1],l=e[t*3+2],c=e[n*3],h=e[n*3+1],u=e[n*3+2],d=e[s*3],f=e[s*3+1],p=e[s*3+2],y=e[r*3],g=e[r*3+1],x=e[r*3+2];return Math.abs(o-h)<Math.abs(a-c)?[new re(a,1-l),new re(c,1-u),new re(d,1-p),new re(y,1-x)]:[new re(o,1-l),new re(h,1-u),new re(f,1-p),new re(g,1-x)]}};function om(i,e,t){if(t.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];t.shapes.push(r.uuid)}else t.shapes.push(i.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}var na=class i extends Io{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}};var ts=class i extends kt{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let r=e/2,a=t/2,o=Math.floor(n),l=Math.floor(s),c=o+1,h=l+1,u=e/o,d=t/l,f=[],p=[],y=[],g=[];for(let x=0;x<h;x++){let S=x*d-a;for(let A=0;A<c;A++){let _=A*u-r;p.push(_,-S,0),y.push(0,0,1),g.push(A/o),g.push(1-x/l)}}for(let x=0;x<l;x++)for(let S=0;S<o;S++){let A=S+c*x,_=S+c*(x+1),T=S+1+c*(x+1),v=S+1+c*x;f.push(A,_,v),f.push(_,T,v)}this.setIndex(f),this.setAttribute("position",new Mt(p,3)),this.setAttribute("normal",new Mt(y,3)),this.setAttribute("uv",new Mt(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}};function cs(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];if(Bd(s))s.isRenderTargetTexture?(Ie("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone();else if(Array.isArray(s))if(Bd(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();e[t][n]=r}else e[t][n]=s.slice();else e[t][n]=s}}return e}function en(i){let e={};for(let t=0;t<i.length;t++){let n=cs(i[t]);for(let s in n)e[s]=n[s]}return e}function Bd(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function lm(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function zh(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:it.workingColorSpace}var Ff={clone:cs,merge:en},cm=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,hm=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Xn=class extends an{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=cm,this.fragmentShader=hm,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=cs(e.uniforms),this.uniformsGroups=lm(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?t.uniforms[s]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[s]={type:"m4",value:a.toArray()}:t.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let s=e.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=t[s.value]||null;break;case"c":this.uniforms[n].value=new Le().setHex(s.value);break;case"v2":this.uniforms[n].value=new re().fromArray(s.value);break;case"v3":this.uniforms[n].value=new N().fromArray(s.value);break;case"v4":this.uniforms[n].value=new dt().fromArray(s.value);break;case"m3":this.uniforms[n].value=new qe().fromArray(s.value);break;case"m4":this.uniforms[n].value=new Ke().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let n in e.extensions)this.extensions[n]=e.extensions[n];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},Fo=class extends Xn{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},ns=class extends an{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Le(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Le(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Ma,this.normalScale=new re(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Wn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},on=class extends ns{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new re(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new Le(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Le(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Le(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(e){this._diffuseRoughness>0!=e>0&&this.version++,this._diffuseRoughness=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get reflectivity(){return et(2.5*(this.ior-1)/(this.ior+1),0,1)}set reflectivity(e){this.ior=(1+.4*e)/(1-.4*e)}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(e){this._retroreflectivity>0!=e>0&&this.version++,this._retroreflectivity=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}get iridescenceThicknessRange(){return bn('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(e){bn('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=e[0],this.iridescenceThicknessMaximum=e[1]}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.diffuseRoughness=e.diffuseRoughness,this.diffuseRoughnessMap=e.diffuseRoughnessMap,this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum,this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.retroreflectivity=e.retroreflectivity,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};var fi=class extends an{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Le(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Le(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Ma,this.normalScale=new re(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Wn,this.combine=Zo,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Oo=class extends an{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Mf,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Bo=class extends an{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function Ri(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function Er(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}function um(i){function e(s,r){return i[s]-i[r]}let t=i.length,n=new Array(t);for(let s=0;s!==t;++s)n[s]=s;return n.sort(e),n}function Gd(i,e,t){let n=i.length,s=new i.constructor(n);for(let r=0,a=0;a!==n;++r){let o=t[r]*e;for(let l=0;l!==e;++l)s[a++]=i[o+l]}return s}function dm(i,e,t,n){let s=1,r=i[0];for(;r!==void 0&&r[n]===void 0;)r=i[s++];if(r===void 0)return;let a=r[n];if(a!==void 0)if(Array.isArray(a))do a=r[n],a!==void 0&&(e.push(r.time),t.push(...a)),r=i[s++];while(r!==void 0);else if(a.toArray!==void 0)do a=r[n],a!==void 0&&(e.push(r.time),a.toArray(t,t.length)),r=i[s++];while(r!==void 0);else do a=r[n],a!==void 0&&(e.push(r.time),t.push(a)),r=i[s++];while(r!==void 0)}var qn=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],r=t[n-1];n:{e:{let a;t:{i:if(!(e<s)){for(let o=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=t[++n],e<s)break e}a=t.length;break t}if(!(e>=r)){let o=t[1];e<o&&(n=2,r=o);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=t[--n-1],e>=r)break e}a=n,n=0;break t}break n}for(;n<a;){let o=n+a>>>1;e<t[o]?a=o:n=o+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let a=0;a!==s;++a)t[a]=n[r+a];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Go=class extends qn{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Bc,endingEnd:Bc}}intervalChanged_(e,t,n){let s=this.parameterPositions,r=e-2,a=e+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case Gc:r=e,o=2*t-n;break;case Hc:r=s.length-2,o=t+s[r]-s[r+1];break;default:r=e,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case Gc:a=e,l=2*n-t;break;case Hc:a=1,l=n+s[1]-s[0];break;default:a=e-1,l=t}let c=(n-t)*.5,h=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,p=(n-t)/(s-t),y=p*p,g=y*p,x=-d*g+2*d*y-d*p,S=(1+d)*g+(-1.5-2*d)*y+(-.5+d)*p+1,A=(-1-f)*g+(1.5+f)*y+.5*p,_=f*g-f*y;for(let T=0;T!==o;++T)r[T]=x*a[h+T]+S*a[c+T]+A*a[l+T]+_*a[u+T];return r}},Ho=class extends qn{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=(n-t)/(s-t),u=1-h;for(let d=0;d!==o;++d)r[d]=a[c+d]*u+a[l+d]*h;return r}},Vo=class extends qn{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},Wo=class extends qn{interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=this.inTangents,u=this.outTangents;if(!h||!u){let p=(n-t)/(s-t),y=1-p;for(let g=0;g!==o;++g)r[g]=a[c+g]*y+a[l+g]*p;return r}let d=o*2,f=e-1;for(let p=0;p!==o;++p){let y=a[c+p],g=a[l+p],x=f*d+p*2,S=u[x],A=u[x+1],_=e*d+p*2,T=h[_],v=h[_+1],m=pm(n,t,S,T,s);r[p]=Of(m,y,A,v,g)}return r}};function Of(i,e,t,n,s){let r=1-i;return r*r*r*e+3*r*r*i*t+3*r*i*i*n+i*i*i*s}function fm(i,e,t,n,s){let r=1-i;return 3*r*r*(t-e)+6*r*i*(n-t)+3*i*i*(s-n)}function pm(i,e,t,n,s){let r=(i-e)/(s-e);for(let a=0;a<8;a++){let o=Of(r,e,t,n,s)-i;if(Math.abs(o)<1e-10)break;let l=fm(r,e,t,n,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-o/l))}return r}var un=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Ri(t,this.TimeBufferType),this.values=Ri(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Ri(e.times,Array),values:Ri(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s),Er(e.settings)&&(n.settings={inTangents:Ri(e.settings.inTangents,Array),outTangents:Ri(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Vo(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Ho(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Go(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new Wo(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case Ki:t=this.InterpolantFactoryMethodDiscrete;break;case Zi:t=this.InterpolantFactoryMethodLinear;break;case go:t=this.InterpolantFactoryMethodSmooth;break;case Oc:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return Ie("KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Ki;case this.InterpolantFactoryMethodLinear:return Zi;case this.InterpolantFactoryMethodSmooth:return go;case this.InterpolantFactoryMethodBezier:return Oc}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e;Er(this.settings)&&(Hd(this.settings.inTangents,e),Hd(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e;Er(this.settings)&&(Vd(this.settings.inTangents,e),Vd(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<e;)++r;for(;a!==-1&&n[a]>t;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(Ge("KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,r=n.length;r===0&&(Ge("KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==r;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){Ge("KeyframeTrack: Time is not a valid number.",this,o,l),e=!1;break}if(a!==null&&a>l){Ge("KeyframeTrack: Out of order keys.",this,o,l,a),e=!1;break}a=l}if(s!==void 0&&Qp(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){Ge("KeyframeTrack: Value is not a valid number.",this,o,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===go,r=e.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=e[o],h=e[o+1];if(c!==h&&(o!==1||c!==e[0]))if(s)l=!0;else{let u=o*n,d=u-n,f=u+n;for(let p=0;p!==n;++p){let y=t[u+p];if(y!==t[d+p]||y!==t[f+p]){l=!0;break}}}if(l){if(o!==a){e[a]=e[o];let u=o*n,d=a*n;for(let f=0;f!==n;++f)t[d+f]=t[u+f]}++a}}if(r>0){e[a]=e[r];for(let o=r*n,l=a*n,c=0;c!==n;++c)t[l+c]=t[o+c];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,Er(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function Hd(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]+=e}function Vd(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]*=e}un.prototype.ValueTypeName="";un.prototype.TimeBufferType=Float32Array;un.prototype.ValueBufferType=Float32Array;un.prototype.DefaultInterpolation=Zi;var pi=class extends un{constructor(e,t,n){super(e,t,n)}};pi.prototype.ValueTypeName="bool";pi.prototype.ValueBufferType=Array;pi.prototype.DefaultInterpolation=Ki;pi.prototype.InterpolantFactoryMethodLinear=void 0;pi.prototype.InterpolantFactoryMethodSmooth=void 0;var ia=class extends un{constructor(e,t,n,s){super(e,t,n,s)}};ia.prototype.ValueTypeName="color";var mi=class extends un{constructor(e,t,n,s){super(e,t,n,s)}};mi.prototype.ValueTypeName="number";var Xo=class extends qn{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-t)/(s-t),c=e*o;for(let h=c+o;c!==h;c+=4)mn.slerpFlat(r,0,a,c-o,a,c,l);return r}},gi=class extends un{constructor(e,t,n,s){super(e,t,n,s)}InterpolantFactoryMethodLinear(e){return new Xo(this.times,this.values,this.getValueSize(),e)}};gi.prototype.ValueTypeName="quaternion";gi.prototype.InterpolantFactoryMethodSmooth=void 0;var xi=class extends un{constructor(e,t,n){super(e,t,n)}};xi.prototype.ValueTypeName="string";xi.prototype.ValueBufferType=Array;xi.prototype.DefaultInterpolation=Ki;xi.prototype.InterpolantFactoryMethodLinear=void 0;xi.prototype.InterpolantFactoryMethodSmooth=void 0;var ki=class extends un{constructor(e,t,n,s){super(e,t,n,s)}};ki.prototype.ValueTypeName="vector";var sa=class{constructor(e="",t=-1,n=[],s=vf){this.name=e,this.tracks=n,this.duration=t,this.blendMode=s,this.uuid=Un(),this.userData={},this.duration<0&&this.resetDuration()}static parse(e){let t=[],n=e.tracks,s=1/(e.fps||1);for(let a=0,o=n.length;a!==o;++a)t.push(gm(n[a]).scale(s));let r=new this(e.name,e.duration,t,e.blendMode);return r.uuid=e.uuid,r.userData=JSON.parse(e.userData||"{}"),r}static toJSON(e){let t=[],n=e.tracks,s={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode,userData:JSON.stringify(e.userData)};for(let r=0,a=n.length;r!==a;++r)t.push(un.toJSON(n[r]));return s}static CreateFromMorphTargetSequence(e,t,n,s){let r=t.length,a=[];for(let o=0;o<r;o++){let l=[],c=[];l.push((o+r-1)%r,o,(o+1)%r),c.push(0,1,0);let h=um(l);l=Gd(l,1,h),c=Gd(c,1,h),!s&&l[0]===0&&(l.push(r),c.push(c[0])),a.push(new mi(".morphTargetInfluences["+t[o].name+"]",l,c).scale(1/n))}return new this(e,-1,a)}static findByName(e,t){let n=e;if(!Array.isArray(e)){let s=e;n=s.geometry&&s.geometry.animations||s.animations}for(let s=0;s<n.length;s++)if(n[s].name===t)return n[s];return null}static CreateClipsFromMorphTargetSequences(e,t,n){let s={},r=/^([\w-]*?)([\d]+)$/;for(let o=0,l=e.length;o<l;o++){let c=e[o],h=c.name.match(r);if(h&&h.length>1){let u=h[1],d=s[u];d||(s[u]=d=[]),d.push(c)}}let a=[];for(let o in s)a.push(this.CreateFromMorphTargetSequence(o,s[o],t,n));return a}resetDuration(){let e=this.tracks,t=0;for(let n=0,s=e.length;n!==s;++n){let r=this.tracks[n];t=Math.max(t,r.times[r.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){let e=[];for(let n=0;n<this.tracks.length;n++)e.push(this.tracks[n].clone());let t=new this.constructor(this.name,this.duration,e,this.blendMode);return t.userData=JSON.parse(JSON.stringify(this.userData)),t}toJSON(){return this.constructor.toJSON(this)}};function mm(i){switch(i.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return mi;case"vector":case"vector2":case"vector3":case"vector4":return ki;case"color":return ia;case"quaternion":return gi;case"bool":case"boolean":return pi;case"string":return xi}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+i)}function gm(i){if(i.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");let e=mm(i.type);if(i.times===void 0){let n=[],s=[];dm(i.keys,n,s,"value"),i.times=n,i.values=s}let t;return e.parse!==void 0?t=e.parse(i):t=new e(i.name,i.times,i.values,i.interpolation),Er(i.settings)&&(t.settings={inTangents:Ri(i.settings.inTangents,Float32Array),outTangents:Ri(i.settings.outTangents,Float32Array)}),t}var Gn={enabled:!1,files:{},add:function(i,e){this.enabled!==!1&&(Wd(i)||(this.files[i]=e))},get:function(i){if(this.enabled!==!1&&!Wd(i))return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}};function Wd(i){try{let e=i.slice(i.indexOf(":")+1);return new URL(e).protocol==="blob:"}catch{return!1}}var qo=class{constructor(e,t,n){let s=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(h){o++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,d=c.length;u<d;u+=2){let f=c[u],p=c[u+1];if(f.global&&(f.lastIndex=0),f.test(h))return p}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Bf=new qo,Yn=class{constructor(e){this.manager=e!==void 0?e:Bf,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};Yn.DEFAULT_MATERIAL_NAME="__DEFAULT";var li={},$c=class extends Error{constructor(e,t){super(e),this.response=t}},Ys=class extends Yn{constructor(e){super(e),this.mimeType="",this.responseType="",this._abortController=new AbortController}load(e,t,n,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=Gn.get(`file:${e}`);if(r!==void 0){this.manager.itemStart(e),setTimeout(()=>{t&&t(r),this.manager.itemEnd(e)},0);return}if(li[e]!==void 0){li[e].push({onLoad:t,onProgress:n,onError:s});return}li[e]=[],li[e].push({onLoad:t,onProgress:n,onError:s});let a=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin",priority:this.priority,cache:this.cache,signal:typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),o=this.mimeType,l=this.responseType;fetch(a).then(c=>{if(c.status===200||c.status===0){if(c.status===0&&Ie("FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||c.body===void 0||c.body.getReader===void 0)return c;let h=li[e],u=c.body.getReader(),d=c.headers.get("X-File-Size")||c.headers.get("Content-Length"),f=d?parseInt(d):0,p=f!==0,y=0,g=new ReadableStream({start(x){S();function S(){u.read().then(({done:A,value:_})=>{if(A)x.close();else{y+=_.byteLength;let T=new ProgressEvent("progress",{lengthComputable:p,loaded:y,total:f});for(let v=0,m=h.length;v<m;v++){let w=h[v];w.onProgress&&w.onProgress(T)}x.enqueue(_),S()}},A=>{x.error(A)})}}});return new Response(g)}else throw new $c(`fetch for "${c.url}" responded with ${c.status}: ${c.statusText}`,c)}).then(c=>{switch(l){case"arraybuffer":return c.arrayBuffer();case"blob":return c.blob();case"document":return c.text().then(h=>new DOMParser().parseFromString(h,o));case"json":return c.json();default:if(o==="")return c.text();{let u=/charset="?([^;"\s]*)"?/i.exec(o),d=u&&u[1]?u[1].toLowerCase():void 0,f=new TextDecoder(d);return c.arrayBuffer().then(p=>f.decode(p))}}}).then(c=>{Gn.add(`file:${e}`,c);let h=li[e];delete li[e];for(let u=0,d=h.length;u<d;u++){let f=h[u];f.onLoad&&f.onLoad(c)}}).catch(c=>{let h=li[e];if(h===void 0)throw this.manager.itemError(e),c;delete li[e];for(let u=0,d=h.length;u<d;u++){let f=h[u];f.onError&&f.onError(c)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var Ts=new WeakMap,Yo=class extends Yn{constructor(e){super(e)}load(e,t,n,s){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,a=Gn.get(`image:${e}`);if(a!==void 0){if(a.complete===!0)r.manager.itemStart(e),setTimeout(function(){t&&t(a),r.manager.itemEnd(e)},0);else{let u=Ts.get(a);u===void 0&&(u=[],Ts.set(a,u)),u.push({onLoad:t,onError:s})}return a}let o=ks("img");function l(){h(),t&&t(this);let u=Ts.get(this)||[];for(let d=0;d<u.length;d++){let f=u[d];f.onLoad&&f.onLoad(this)}Ts.delete(this),r.manager.itemEnd(e)}function c(u){h(),s&&s(u),Gn.remove(`image:${e}`);let d=Ts.get(this)||[];for(let f=0;f<d.length;f++){let p=d[f];p.onError&&p.onError(u)}Ts.delete(this),r.manager.itemError(e),r.manager.itemEnd(e)}function h(){o.removeEventListener("load",l,!1),o.removeEventListener("error",c,!1)}return o.addEventListener("load",l,!1),o.addEventListener("error",c,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),Gn.add(`image:${e}`,o),r.manager.itemStart(e),o.fetchPriority=this.priority,o.src=e,o}};var ra=class extends Yn{constructor(e){super(e)}load(e,t,n,s){let r=new Yt,a=new Yo(this.manager);return a.setPriority(this.priority),a.setCache(this.cache),a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(e,function(o){r.image=o,r.needsUpdate=!0,t!==void 0&&t(r)},n,s),r}},is=class extends It{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Le(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},aa=class extends is{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(It.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Le(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},Dc=new Ke,Xd=new N,qd=new N,$s=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new re(512,512),this.mapType=dn,this.map=null,this.mapPass=null,this.matrix=new Ke,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new zi,this._frameExtents=new re(1,1),this._viewportCount=1,this._viewports=[new dt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;Xd.setFromMatrixPosition(e.matrixWorld),t.position.copy(Xd),qd.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(qd),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,s){Dc.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(Dc,e.coordinateSystem,e.reversedDepth);let r=this._frameExtents,a=s?s.z/r.x:1,o=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;e.coordinateSystem===Is||e.reversedDepth?t.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),t.multiply(Dc)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this.filterNode=e.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.autoUpdate=this.autoUpdate,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},fo=new N,po=new mn,Bn=new N,oa=class extends It{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Ke,this.projectionMatrix=new Ke,this.projectionMatrixInverse=new Ke,this.coordinateSystem=Sn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(fo,po,Bn),Bn.x===1&&Bn.y===1&&Bn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(fo,po,Bn.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){let s=super.updateWorldMatrix(e,t,n);return this.matrixWorld.decompose(fo,po,Bn),Bn.x===1&&Bn.y===1&&Bn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(fo,po,Bn.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},Ei=new N,Yd=new re,$d=new re,Gt=class extends oa{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Ji*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Rr*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Ji*2*Math.atan(Math.tan(Rr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Ei.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Ei.x,Ei.y).multiplyScalar(-e/Ei.z),Ei.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Ei.x,Ei.y).multiplyScalar(-e/Ei.z)}getViewSize(e,t){return this.getViewBounds(e,Yd,$d),t.subVectors($d,Yd)}setViewOffset(e,t,n,s,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Rr*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,t-=a.offsetY*n/c,s*=a.width/l,n*=a.height/c}let o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},Kc=class extends $s{constructor(){super(new Gt(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){let t=this.camera,n=Ji*2*e.angle*this.focus,s=this.mapSize.width/this.mapSize.height*this.aspect,r=e.distance||t.far;(n!==t.fov||s!==t.aspect||r!==t.far)&&(t.fov=n,t.aspect=s,t.far=r,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this.aspect=e.aspect,this}toJSON(){let e=super.toJSON();return e.focus=this.focus,e.aspect=this.aspect,e}},la=class extends is{constructor(e,t,n=0,s=Math.PI/3,r=0,a=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(It.DEFAULT_UP),this.updateMatrix(),this.target=new It,this.distance=n,this.angle=s,this.penumbra=r,this.decay=a,this.map=null,this.shadow=new Kc}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.map=e.map,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.angle=this.angle,t.object.decay=this.decay,t.object.penumbra=this.penumbra,t.object.target=this.target.uuid,this.map&&this.map.isTexture&&(t.object.map=this.map.toJSON(e).uuid),t.object.shadow=this.shadow.toJSON(),t}},Zc=class extends $s{constructor(){super(new Gt(90,1,.5,500)),this.isPointLightShadow=!0}},ca=class extends is{constructor(e,t,n=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new Zc}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}},ss=class extends oa{constructor(e=-1,t=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-e,a=n+e,o=s+t,l=s-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Jc=class extends $s{constructor(){super(new ss(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Pi=class extends is{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(It.DEFAULT_UP),this.updateMatrix(),this.target=new It,this.shadow=new Jc}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}};var _i=class{static extractUrlBase(e){let t=e.lastIndexOf("/");return t===-1?"./":e.slice(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}};var Uc=new WeakMap,ha=class extends Yn{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&Ie("ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&Ie("ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"},this._abortController=new AbortController}setOptions(e){return this.options=e,this}load(e,t,n,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,a=Gn.get(`image-bitmap:${e}`);if(a!==void 0){if(r.manager.itemStart(e),a.then){a.then(c=>{Uc.has(a)===!0?(s&&s(Uc.get(a)),r.manager.itemError(e),r.manager.itemEnd(e)):(t&&t(c),r.manager.itemEnd(e))});return}setTimeout(function(){t&&t(a),r.manager.itemEnd(e)},0);return}let o={};o.credentials=this.withCredentials||this.crossOrigin!=="anonymous"?"include":"same-origin",o.headers=this.requestHeader,o.priority=this.priority,o.cache=this.cache,o.signal=typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal;let l=fetch(e,o).then(function(c){return c.blob()}).then(function(c){return createImageBitmap(c,Object.assign({},r.options,{colorSpaceConversion:"none"}))}).then(function(c){return Gn.add(`image-bitmap:${e}`,c),t&&t(c),r.manager.itemEnd(e),c}).catch(function(c){s&&s(c),Uc.set(l,c),Gn.remove(`image-bitmap:${e}`),r.manager.itemError(e),r.manager.itemEnd(e)});Gn.add(`image-bitmap:${e}`,l),r.manager.itemStart(e)}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var As=-90,Es=1,Ks=class extends It{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Gt(As,Es,e,t);s.layers=this.layers,this.add(s);let r=new Gt(As,Es,e,t);r.layers=this.layers,this.add(r);let a=new Gt(As,Es,e,t);a.layers=this.layers,this.add(a);let o=new Gt(As,Es,e,t);o.layers=this.layers,this.add(o);let l=new Gt(As,Es,e,t);l.layers=this.layers,this.add(l);let c=new Gt(As,Es,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,r,a,o,l]=t;for(let c of t)this.remove(c);if(e===Sn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===Is)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,h]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;let y=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let g=!1;e.isWebGLRenderer===!0?g=e.state.buffers.depth.getReversed():g=e.reversedDepthBuffer,e.setRenderTarget(n,0,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(n,1,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(n,4,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.mipmapsAutoUpdate=y,e.setRenderTarget(n,5,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,h),e.setRenderTarget(u,d,f),e.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},$o=class extends Gt{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}};var Ih="\\[\\]\\.:\\/",xm=new RegExp("["+Ih+"]","g"),kh="[^"+Ih+"]",_m="[^"+Ih.replace("\\.","")+"]",ym=/((?:WC+[\/:])*)/.source.replace("WC",kh),vm=/(WCOD+)?/.source.replace("WCOD",_m),Mm=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",kh),Sm=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",kh),bm=new RegExp("^"+ym+vm+Mm+Sm+"$"),wm=["material","materials","bones","map"],mo=["__proto__","constructor","prototype"],jc=class{constructor(e,t,n){let s=n||vt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},vt=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(xm,"")}static parseTrackName(e){let t=bm.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);wm.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===t||o.uuid===t)return o;let l=n(o.children);if(l)return l}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){Ie("PropertyBinding: No target node found for track: "+this.path+".");return}if(mo.includes(n)||mo.includes(t.objectIndex)||mo.includes(s)||mo.includes(r)){Ge("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material){Ge("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){Ge("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){Ge("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===c){c=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){Ge("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){Ge("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){Ge("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(c!==void 0){if(e[c]===void 0){Ge("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let a=e[s];if(a===void 0){let c=t.nodeName;Ge("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){Ge("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){Ge("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}if(a[r]===void 0){Ge("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",e);return}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};vt.Composite=jc;vt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};vt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};vt.prototype.GetterByBindingType=[vt.prototype._getValue_direct,vt.prototype._getValue_array,vt.prototype._getValue_arrayElement,vt.prototype._getValue_toArray];vt.prototype.SetterByBindingTypeAndVersioning=[[vt.prototype._setValue_direct,vt.prototype._setValue_direct_setNeedsUpdate,vt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[vt.prototype._setValue_array,vt.prototype._setValue_array_setNeedsUpdate,vt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[vt.prototype._setValue_arrayElement,vt.prototype._setValue_arrayElement_setNeedsUpdate,vt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[vt.prototype._setValue_fromArray,vt.prototype._setValue_fromArray_setNeedsUpdate,vt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var J2=new Float32Array(1);var Fh=class Fh{constructor(e,t,n,s){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,s){let r=this.elements;return r[0]=e,r[2]=t,r[1]=n,r[3]=s,this}};Fh.prototype.isMatrix2=!0;var Qc=Fh;function Ph(i,e,t,n){let s=Tm(n);switch(t){case _h:return i*e;case tl:return i*e/s.components*s.byteLength;case nl:return i*e/s.components*s.byteLength;case Ni:return i*e*2/s.components*s.byteLength;case il:return i*e*2/s.components*s.byteLength;case yh:return i*e*3/s.components*s.byteLength;case An:return i*e*4/s.components*s.byteLength;case sl:return i*e*4/s.components*s.byteLength;case pa:case ma:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case ga:case xa:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case al:case ll:return Math.max(i,16)*Math.max(e,8)/4;case rl:case ol:return Math.max(i,8)*Math.max(e,8)/2;case cl:case hl:case dl:case fl:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case ul:case _a:case pl:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case ml:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case gl:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case xl:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case _l:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case yl:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case vl:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case Ml:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case Sl:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case bl:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case wl:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case Tl:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case Al:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case El:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case Rl:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case Cl:case zl:case Il:return Math.ceil(i/4)*Math.ceil(e/4)*16;case kl:case Pl:return Math.ceil(i/4)*Math.ceil(e/4)*8;case ya:case Ll:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Tm(i){switch(i){case dn:case ph:return{byteLength:1,components:1};case Qs:case mh:case Dn:return{byteLength:2,components:1};case Qo:case el:return{byteLength:2,components:4};case Nn:case jo:case Qt:return{byteLength:4,components:1};case gh:case xh:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?Ie("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function lp(){let i=null,e=!1,t=null,n=null;function s(r,a){n=i.requestAnimationFrame(s),t(r,a)}return{start:function(){e!==!0&&t!==null&&i!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function Em(i){let e=new WeakMap;function t(l,c){let h=l.array,u=l.usage,d=h.byteLength,f=i.createBuffer();i.bindBuffer(c,f),i.bufferData(c,h,u),l.onUploadCallback();let p;if(h instanceof Float32Array)p=i.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)p=i.HALF_FLOAT;else if(h instanceof Uint16Array)p=i.UNSIGNED_SHORT;else if(h instanceof Int16Array)p=i.SHORT;else if(h instanceof Uint32Array)p=i.UNSIGNED_INT;else if(h instanceof Int32Array)p=i.INT;else if(h instanceof Int8Array)p=i.BYTE;else if(h instanceof Uint8Array)p=i.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)p=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:f,type:p,bytesPerElement:h.BYTES_PER_ELEMENT,version:l.version,size:d}}function n(l,c,h){let u=c.array,d=c.updateRanges;if(i.bindBuffer(h,l),d.length===0)i.bufferSubData(h,0,u);else{d.sort(s);let f=0;for(let p=1;p<d.length;p++){let y=d[f],g=d[p];g.start<=y.start+y.count+1?y.count=Math.max(y.count,g.start+g.count-y.start):(++f,d[f]=g)}d.length=f+1;for(let p=0,y=d.length;p<y;p++){let g=d[p];i.bufferSubData(h,g.start*u.BYTES_PER_ELEMENT,u,g.start,g.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(l,c){return l.start-c.start}function r(l){return l.isInterleavedBufferAttribute&&(l=l.data),e.get(l)}function a(l){l.isInterleavedBufferAttribute&&(l=l.data);let c=e.get(l);c&&(i.deleteBuffer(c.buffer),e.delete(l))}function o(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let u=e.get(l);(!u||u.version<l.version)&&e.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let h=e.get(l);if(h===void 0)e.set(l,t(l,c));else if(h.version<l.version){if(h.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(h.buffer,l,c),h.version=l.version}}return{get:r,remove:a,update:o}}var Rm=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Cm=`#ifdef USE_ALPHAHASH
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
#endif`,zm=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Im=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,km=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Pm=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Lm=`#ifdef USE_AOMAP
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
#endif`,Nm=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Dm=`#ifdef USE_BATCHING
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
#endif`,Um=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Fm=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Om=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Bm=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Gm=`#ifdef USE_IRIDESCENCE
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
#endif`,Hm=`#ifdef USE_BUMPMAP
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
#endif`,Vm=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Wm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Xm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,qm=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Ym=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,$m=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Km=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Zm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,Jm=`#define PI 3.141592653589793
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
} // validated`,jm=`vec3 transformedNormal = objectNormal;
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
#endif`,Qm=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,eg=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,tg=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,ng=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,ig="gl_FragColor = linearToOutputTexel( gl_FragColor );",sg=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,rg=`#ifdef USE_ENVMAP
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
#endif`,ag=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,og=`#ifdef USE_ENVMAP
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
#endif`,lg=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,cg=`#ifdef USE_ENVMAP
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
#endif`,hg=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,ug=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,dg=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,fg=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,pg=`#ifdef USE_GRADIENTMAP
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
}`,mg=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,gg=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,xg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,_g=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,yg=`#ifdef USE_ANISOTROPY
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
#endif`,vg=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Mg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Sg=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,bg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,wg=`PhysicalMaterial material;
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
#endif`,Tg=`uniform sampler2D dfgLUT;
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
}`,Ag=`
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
#endif`,Eg=`#if defined( RE_IndirectDiffuse )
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
#endif`,Rg=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Cg=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,zg=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Ig=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,kg=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Pg=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Lg=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Ng=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Dg=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Ug=`#if defined( USE_POINTS_UV )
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
#endif`,Fg=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Og=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Bg=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Gg=`#if defined( USE_MORPHCOLORS )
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
#endif`,Hg=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Vg=`#ifdef USE_MORPHTARGETS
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
#endif`,Wg=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Xg=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,qg=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Yg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,$g=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Kg=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Zg=`#ifdef USE_NORMALMAP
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
#endif`,Jg=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,jg=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Qg=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,ex=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,tx=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,nx=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,ix=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,sx=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,rx=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,ax=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,ox=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,lx=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,cx=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,hx=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,ux=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,dx=`float getShadowMask() {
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
}`,fx=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,px=`#ifdef USE_SKINNING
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
#endif`,mx=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,gx=`#ifdef USE_SKINNING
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
#endif`,xx=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,_x=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,yx=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,vx=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Mx=`#ifdef USE_TRANSMISSION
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
#endif`,Sx=`#ifdef USE_TRANSMISSION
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
#endif`,bx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,wx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Tx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Ax=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Ex=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Rx=`uniform sampler2D t2D;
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
}`,Cx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,zx=`uniform float backgroundBlurriness;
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
}`,Ix=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,kx=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Px=`#include <common>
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
}`,Lx=`#if DEPTH_PACKING == 3200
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
}`,Nx=`#define DISTANCE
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
}`,Dx=`#define DISTANCE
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
}`,Ux=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Fx=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Ox=`uniform float scale;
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
}`,Bx=`uniform vec3 diffuse;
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
}`,Gx=`#include <common>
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
}`,Hx=`uniform vec3 diffuse;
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
}`,Vx=`#define LAMBERT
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
}`,Wx=`#define LAMBERT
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
}`,Xx=`#define MATCAP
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
}`,qx=`#define MATCAP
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
}`,Yx=`#define NORMAL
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
}`,$x=`#define NORMAL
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
}`,Kx=`#define PHONG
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
}`,Zx=`#define PHONG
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
}`,Jx=`#define STANDARD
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
}`,jx=`#define STANDARD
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
}`,Qx=`#define TOON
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
}`,e1=`#define TOON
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
}`,t1=`uniform float size;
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
}`,n1=`uniform vec3 diffuse;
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
}`,i1=`#include <common>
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
}`,s1=`uniform vec3 color;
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
}`,r1=`uniform float rotation;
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
}`,a1=`uniform vec3 diffuse;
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
}`,tt={alphahash_fragment:Rm,alphahash_pars_fragment:Cm,alphamap_fragment:zm,alphamap_pars_fragment:Im,alphatest_fragment:km,alphatest_pars_fragment:Pm,aomap_fragment:Lm,aomap_pars_fragment:Nm,batching_pars_vertex:Dm,batching_vertex:Um,begin_vertex:Fm,beginnormal_vertex:Om,bsdfs:Bm,iridescence_fragment:Gm,bumpmap_pars_fragment:Hm,clipping_planes_fragment:Vm,clipping_planes_pars_fragment:Wm,clipping_planes_pars_vertex:Xm,clipping_planes_vertex:qm,color_fragment:Ym,color_pars_fragment:$m,color_pars_vertex:Km,color_vertex:Zm,common:Jm,defaultnormal_vertex:jm,displacementmap_pars_vertex:Qm,displacementmap_vertex:eg,emissivemap_fragment:tg,emissivemap_pars_fragment:ng,colorspace_fragment:ig,colorspace_pars_fragment:sg,envmap_fragment:rg,envmap_common_pars_fragment:ag,envmap_pars_fragment:og,envmap_pars_vertex:lg,envmap_physical_pars_fragment:yg,envmap_vertex:cg,fog_vertex:hg,fog_pars_vertex:ug,fog_fragment:dg,fog_pars_fragment:fg,gradientmap_pars_fragment:pg,lightmap_pars_fragment:mg,lights_lambert_fragment:gg,lights_lambert_pars_fragment:xg,lights_pars_begin:_g,lights_toon_fragment:vg,lights_toon_pars_fragment:Mg,lights_phong_fragment:Sg,lights_phong_pars_fragment:bg,lights_physical_fragment:wg,lights_physical_pars_fragment:Tg,lights_fragment_begin:Ag,lights_fragment_maps:Eg,lights_fragment_end:Rg,lightprobes_pars_fragment:Cg,logdepthbuf_fragment:zg,logdepthbuf_pars_fragment:Ig,logdepthbuf_pars_vertex:kg,logdepthbuf_vertex:Pg,map_fragment:Lg,map_pars_fragment:Ng,map_particle_fragment:Dg,map_particle_pars_fragment:Ug,metalnessmap_fragment:Fg,metalnessmap_pars_fragment:Og,morphinstance_vertex:Bg,morphcolor_vertex:Gg,morphnormal_vertex:Hg,morphtarget_pars_vertex:Vg,morphtarget_vertex:Wg,normal_fragment_begin:Xg,normal_fragment_maps:qg,normal_pars_fragment:Yg,normal_pars_vertex:$g,normal_vertex:Kg,normalmap_pars_fragment:Zg,clearcoat_normal_fragment_begin:Jg,clearcoat_normal_fragment_maps:jg,clearcoat_pars_fragment:Qg,iridescence_pars_fragment:ex,opaque_fragment:tx,packing:nx,premultiplied_alpha_fragment:ix,project_vertex:sx,dithering_fragment:rx,dithering_pars_fragment:ax,roughnessmap_fragment:ox,roughnessmap_pars_fragment:lx,shadowmap_pars_fragment:cx,shadowmap_pars_vertex:hx,shadowmap_vertex:ux,shadowmask_pars_fragment:dx,skinbase_vertex:fx,skinning_pars_vertex:px,skinning_vertex:mx,skinnormal_vertex:gx,specularmap_fragment:xx,specularmap_pars_fragment:_x,tonemapping_fragment:yx,tonemapping_pars_fragment:vx,transmission_fragment:Mx,transmission_pars_fragment:Sx,uv_pars_fragment:bx,uv_pars_vertex:wx,uv_vertex:Tx,worldpos_vertex:Ax,background_vert:Ex,background_frag:Rx,backgroundCube_vert:Cx,backgroundCube_frag:zx,cube_vert:Ix,cube_frag:kx,depth_vert:Px,depth_frag:Lx,distance_vert:Nx,distance_frag:Dx,equirect_vert:Ux,equirect_frag:Fx,linedashed_vert:Ox,linedashed_frag:Bx,meshbasic_vert:Gx,meshbasic_frag:Hx,meshlambert_vert:Vx,meshlambert_frag:Wx,meshmatcap_vert:Xx,meshmatcap_frag:qx,meshnormal_vert:Yx,meshnormal_frag:$x,meshphong_vert:Kx,meshphong_frag:Zx,meshphysical_vert:Jx,meshphysical_frag:jx,meshtoon_vert:Qx,meshtoon_frag:e1,points_vert:t1,points_frag:n1,shadow_vert:i1,shadow_frag:s1,sprite_vert:r1,sprite_frag:a1},Ta=class extends gn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new Wr(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Ii(5,5,5),r=new Xn({name:"CubemapFromEquirect",uniforms:cs(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:ln,blending:as});r.uniforms.tEquirect.value=t;let a=new Pt(s,r),o=t.minFilter;return t.minFilter===Kn&&(t.minFilter=Ht),new Ks(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,s=!0){let r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,n,s);e.setRenderTarget(r)}},Ol=class{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new Ks(1,10,null),this._boxMesh=new Pt(new Ii(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let n;return e.mapping===yi||e.mapping===Li?(this._cubemapMaterial===null&&(this._cubemapMaterial=Hf(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Gf(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=e,this.render(t,0,n),t}render(e,t,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=e,r.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),r.update(this._renderer,s),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Hf(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Gf(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function Bl(i,e,t){return new Ta(i,{minFilter:Kn,generateMipmaps:e,type:Dn,colorSpace:rn,depthBuffer:t})}function nr(i,e,t){return new Xn({name:i,uniforms:e,vertexShader:tt.cube_vert,fragmentShader:t,side:ln,blending:as,depthTest:!1,depthWrite:!1})}function Gf(i){return nr(i+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Hf(i){return nr(i+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var o1=256,Vf=256,l1=512,Gh=class{constructor(e){this._cubeMapGenerator=new Ol(e,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,n=null){let s=t*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,a=Math.min(Math.max(Sa(6/r),16),o1),o=Math.min(2*a,Vf),l=2/o,c=2/a,h=Math.max(Math.sqrt(Math.max(r*r-c*c/3-l*l/6,0)),.25*c);n!==null&&n.width!==a&&(n.dispose(),n=null),n===null&&(n=Bl(a,!1,!1),n.texture.minFilter=Ht);let u=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=c1());let d=this._blurMaterial.uniforms;return d.envMap.value=u.texture,d.falloff.value=-.5/(h*h),d.level.value=Math.log2(u.width/o),d.sourceSize.value=o,d.radius.value=a>16?Math.ceil(4*h/l):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){let t=e.image,s=e.mapping===yi||e.mapping===Li?t[0].width||t[0].image.width:t.width/8,r=Math.min(Math.max(Sa(s),Vf),l1);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=Bl(r,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}};function c1(){return nr("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var Se={common:{diffuse:{value:new Le(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new qe},alphaMap:{value:null},alphaMapTransform:{value:new qe},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new qe}},envmap:{envMap:{value:null},envMapRotation:{value:new qe},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new qe}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new qe}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new qe},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new qe},normalScale:{value:new re(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new qe},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new qe}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new qe}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new qe}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Le(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new Le(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new qe},alphaTest:{value:0},uvTransform:{value:new qe}},sprite:{diffuse:{value:new Le(16777215)},opacity:{value:1},center:{value:new re(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new qe},alphaMap:{value:null},alphaMapTransform:{value:new qe},alphaTest:{value:0}}},jn={basic:{uniforms:en([Se.common,Se.specularmap,Se.envmap,Se.aomap,Se.lightmap,Se.fog]),vertexShader:tt.meshbasic_vert,fragmentShader:tt.meshbasic_frag},lambert:{uniforms:en([Se.common,Se.specularmap,Se.envmap,Se.aomap,Se.lightmap,Se.emissivemap,Se.bumpmap,Se.normalmap,Se.displacementmap,Se.fog,Se.lights,{emissive:{value:new Le(0)},envMapIntensity:{value:1}}]),vertexShader:tt.meshlambert_vert,fragmentShader:tt.meshlambert_frag},phong:{uniforms:en([Se.common,Se.specularmap,Se.envmap,Se.aomap,Se.lightmap,Se.emissivemap,Se.bumpmap,Se.normalmap,Se.displacementmap,Se.fog,Se.lights,{emissive:{value:new Le(0)},specular:{value:new Le(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:tt.meshphong_vert,fragmentShader:tt.meshphong_frag},standard:{uniforms:en([Se.common,Se.envmap,Se.aomap,Se.lightmap,Se.emissivemap,Se.bumpmap,Se.normalmap,Se.displacementmap,Se.roughnessmap,Se.metalnessmap,Se.fog,Se.lights,{emissive:{value:new Le(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:tt.meshphysical_vert,fragmentShader:tt.meshphysical_frag},toon:{uniforms:en([Se.common,Se.aomap,Se.lightmap,Se.emissivemap,Se.bumpmap,Se.normalmap,Se.displacementmap,Se.gradientmap,Se.fog,Se.lights,{emissive:{value:new Le(0)}}]),vertexShader:tt.meshtoon_vert,fragmentShader:tt.meshtoon_frag},matcap:{uniforms:en([Se.common,Se.bumpmap,Se.normalmap,Se.displacementmap,Se.fog,{matcap:{value:null}}]),vertexShader:tt.meshmatcap_vert,fragmentShader:tt.meshmatcap_frag},points:{uniforms:en([Se.points,Se.fog]),vertexShader:tt.points_vert,fragmentShader:tt.points_frag},dashed:{uniforms:en([Se.common,Se.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:tt.linedashed_vert,fragmentShader:tt.linedashed_frag},depth:{uniforms:en([Se.common,Se.displacementmap]),vertexShader:tt.depth_vert,fragmentShader:tt.depth_frag},normal:{uniforms:en([Se.common,Se.bumpmap,Se.normalmap,Se.displacementmap,{opacity:{value:1}}]),vertexShader:tt.meshnormal_vert,fragmentShader:tt.meshnormal_frag},sprite:{uniforms:en([Se.sprite,Se.fog]),vertexShader:tt.sprite_vert,fragmentShader:tt.sprite_frag},background:{uniforms:{uvTransform:{value:new qe},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:tt.background_vert,fragmentShader:tt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new qe}},vertexShader:tt.backgroundCube_vert,fragmentShader:tt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:tt.cube_vert,fragmentShader:tt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:tt.equirect_vert,fragmentShader:tt.equirect_frag},distance:{uniforms:en([Se.common,Se.displacementmap,{referencePosition:{value:new N},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:tt.distance_vert,fragmentShader:tt.distance_frag},shadow:{uniforms:en([Se.lights,Se.fog,{color:{value:new Le(0)},opacity:{value:1}}]),vertexShader:tt.shadow_vert,fragmentShader:tt.shadow_frag}};jn.physical={uniforms:en([jn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new qe},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new qe},clearcoatNormalScale:{value:new re(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new qe},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new qe},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new qe},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new qe},sheen:{value:0},sheenColor:{value:new Le(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new qe},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new qe},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new qe},transmissionSamplerSize:{value:new re},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new qe},attenuationDistance:{value:0},attenuationColor:{value:new Le(0)},specularColor:{value:new Le(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new qe},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new qe},anisotropyVector:{value:new re},anisotropyMap:{value:null},anisotropyMapTransform:{value:new qe}}]),vertexShader:tt.meshphysical_vert,fragmentShader:tt.meshphysical_frag};var Ul={r:0,b:0,g:0},h1=new Ke,cp=new qe;cp.set(-1,0,0,0,1,0,0,0,1);function u1(i,e,t,n,s,r){let a=new Le(0),o=s===!0?0:1,l,c,h=null,u=0,d=null,f=new WeakMap,p=null;function y(T){let v=T.isScene===!0?T.background:null;if(v&&v.isTexture){let m=v.mapping;(m===yi||m===Li||m===ua||m===da)&&T.backgroundBlurriness>0&&v.isPMREMTexture===!1?v=g(T):v=e.get(v)}return v}function g(T){let v=T.background,m=f.get(T);m===void 0&&(m={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){m.texture.removeEventListener("dispose",m.onTextureDispose),m.texture=null,m.renderTarget.dispose(),m.renderTarget=null}},f.set(T,m));let w=T.backgroundBlurriness;if(m.texture!==v||m.version!==v.pmremVersion||m.blurriness!==w){let E=v.image;if(!(E&&(v.isCubeTexture===!0?E.length===6&&E.includes(void 0)===!1:E.height>0)))return null;p===null&&(p=new Gh(i)),m.renderTarget=p.fromTexture(v,w,m.renderTarget),m.texture!==v&&(m.texture!==null&&m.texture.removeEventListener("dispose",m.onTextureDispose),v.addEventListener("dispose",m.onTextureDispose),m.texture=v),m.version=v.pmremVersion,m.blurriness=w}return m.renderTarget.texture}function x(T){let v=!1,m=y(T);m===null?A(a,o):m&&m.isColor&&(A(m,1),v=!0);let w=i.xr.getEnvironmentBlendMode();w==="additive"?t.buffers.color.setClear(0,0,0,1,r):w==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(i.autoClear||v)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function S(T,v){let m=y(v);m&&m.isCubeTexture?(c===void 0&&(c=new Pt(new Ii(1,1,1),new Xn({name:"BackgroundCubeMaterial",uniforms:cs(jn.backgroundCube.uniforms),vertexShader:jn.backgroundCube.vertexShader,fragmentShader:jn.backgroundCube.fragmentShader,side:ln,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(w,E,R){this.matrixWorld.copyPosition(R.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=m,c.material.uniforms.backgroundBlurriness.value=v.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(h1.makeRotationFromEuler(v.backgroundRotation)).transpose(),m.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(cp),c.material.toneMapped=it.getTransfer(m.colorSpace)!==gt,(h!==m||u!==m.version||d!==i.toneMapping)&&(c.material.needsUpdate=!0,h=m,u=m.version,d=i.toneMapping),c.layers.enableAll(),T.unshift(c,c.geometry,c.material,0,0,null)):m&&m.isTexture&&(l===void 0&&(l=new Pt(new ts(2,2),new Xn({name:"BackgroundMaterial",uniforms:cs(jn.background.uniforms),vertexShader:jn.background.vertexShader,fragmentShader:jn.background.fragmentShader,side:$n,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=m,l.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,l.material.toneMapped=it.getTransfer(m.colorSpace)!==gt,m.matrixAutoUpdate===!0&&m.updateMatrix(),l.material.uniforms.uvTransform.value.copy(m.matrix),(h!==m||u!==m.version||d!==i.toneMapping)&&(l.material.needsUpdate=!0,h=m,u=m.version,d=i.toneMapping),l.layers.enableAll(),T.unshift(l,l.geometry,l.material,0,0,null))}function A(T,v){T.getRGB(Ul,zh(i)),t.buffers.color.setClear(Ul.r,Ul.g,Ul.b,v,r)}function _(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),f=new WeakMap,p!==null&&(p.dispose(),p=null)}return{getClearColor:function(){return a},setClearColor:function(T,v=1){a.set(T),o=v,A(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(T){o=T,A(a,o)},render:x,addToRenderList:S,dispose:_}}function d1(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=d(null),r=s,a=!1;function o(I,U,k,G,V){let Y=!1,B=u(I,G,k,U);r!==B&&(r=B,c(r.object)),Y=f(I,G,k,V),Y&&p(I,G,k,V),V!==null&&e.update(V,i.ELEMENT_ARRAY_BUFFER),(Y||a)&&(a=!1,_(I,U,k,G),V!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(V).buffer))}function l(){return i.createVertexArray()}function c(I){return i.bindVertexArray(I)}function h(I){return i.deleteVertexArray(I)}function u(I,U,k,G){let V=G.wireframe===!0,Y=n[U.id];Y===void 0&&(Y={},n[U.id]=Y);let B=I.isInstancedMesh===!0?I.id:0,J=Y[B];J===void 0&&(J={},Y[B]=J);let X=J[k.id];X===void 0&&(X={},J[k.id]=X);let Q=X[V];return Q===void 0&&(Q=d(l()),X[V]=Q),Q}function d(I){let U=[],k=[],G=[];for(let V=0;V<t;V++)U[V]=0,k[V]=0,G[V]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:U,enabledAttributes:k,attributeDivisors:G,object:I,attributes:{},index:null}}function f(I,U,k,G){let V=r.attributes,Y=U.attributes,B=0,J=k.getAttributes();for(let X in J)if(J[X].location>=0){let ce=V[X],Me=Y[X];if(Me===void 0&&(X==="instanceMatrix"&&I.instanceMatrix&&(Me=I.instanceMatrix),X==="instanceColor"&&I.instanceColor&&(Me=I.instanceColor)),ce===void 0||ce.attribute!==Me||Me&&ce.data!==Me.data)return!0;B++}return r.attributesNum!==B||r.index!==G}function p(I,U,k,G){let V={},Y=U.attributes,B=0,J=k.getAttributes();for(let X in J)if(J[X].location>=0){let ce=Y[X];ce===void 0&&(X==="instanceMatrix"&&I.instanceMatrix&&(ce=I.instanceMatrix),X==="instanceColor"&&I.instanceColor&&(ce=I.instanceColor));let Me={};Me.attribute=ce,ce&&ce.data&&(Me.data=ce.data),V[X]=Me,B++}r.attributes=V,r.attributesNum=B,r.index=G}function y(){let I=r.newAttributes;for(let U=0,k=I.length;U<k;U++)I[U]=0}function g(I){x(I,0)}function x(I,U){let k=r.newAttributes,G=r.enabledAttributes,V=r.attributeDivisors;k[I]=1,G[I]===0&&(i.enableVertexAttribArray(I),G[I]=1),V[I]!==U&&(i.vertexAttribDivisor(I,U),V[I]=U)}function S(){let I=r.newAttributes,U=r.enabledAttributes;for(let k=0,G=U.length;k<G;k++)U[k]!==I[k]&&(i.disableVertexAttribArray(k),U[k]=0)}function A(I,U,k,G,V,Y,B){B===!0?i.vertexAttribIPointer(I,U,k,V,Y):i.vertexAttribPointer(I,U,k,G,V,Y)}function _(I,U,k,G){y();let V=G.attributes,Y=k.getAttributes(),B=U.defaultAttributeValues;for(let J in Y){let X=Y[J];if(X.location>=0){let Q=V[J];if(Q===void 0&&(J==="instanceMatrix"&&I.instanceMatrix&&(Q=I.instanceMatrix),J==="instanceColor"&&I.instanceColor&&(Q=I.instanceColor)),Q!==void 0){let ce=Q.normalized,Me=Q.itemSize,Ye=e.get(Q);if(Ye===void 0)continue;let $=Ye.buffer,xe=Ye.type,Te=Ye.bytesPerElement,Ne=xe===i.INT||xe===i.UNSIGNED_INT||Q.gpuType===jo;if(Q.isInterleavedBufferAttribute){let _e=Q.data,De=_e.isInterleavedBuffer===!0?_e.stride:_e.itemSize,Tt=Q.offset;if(_e.isInstancedInterleavedBuffer||_e.isInstancedBufferAttribute){for(let Oe=0;Oe<X.locationSize;Oe++)x(X.location+Oe,_e.meshPerAttribute);I.isInstancedMesh!==!0&&G._maxInstanceCount===void 0&&(G._maxInstanceCount=_e.meshPerAttribute*_e.count)}else for(let Oe=0;Oe<X.locationSize;Oe++)g(X.location+Oe);i.bindBuffer(i.ARRAY_BUFFER,$);for(let Oe=0;Oe<X.locationSize;Oe++)A(X.location+Oe,Me/X.locationSize,xe,ce,De*Te,(Tt+Me/X.locationSize*Oe)*Te,Ne)}else{if(Q.isInstancedBufferAttribute){for(let _e=0;_e<X.locationSize;_e++)x(X.location+_e,Q.meshPerAttribute);I.isInstancedMesh!==!0&&G._maxInstanceCount===void 0&&(G._maxInstanceCount=Q.meshPerAttribute*Q.count)}else for(let _e=0;_e<X.locationSize;_e++)g(X.location+_e);i.bindBuffer(i.ARRAY_BUFFER,$);for(let _e=0;_e<X.locationSize;_e++)A(X.location+_e,Me/X.locationSize,xe,ce,Me*Te,Me/X.locationSize*_e*Te,Ne)}}else if(B!==void 0){let ce=B[J];if(ce!==void 0)switch(ce.length){case 2:i.vertexAttrib2fv(X.location,ce);break;case 3:i.vertexAttrib3fv(X.location,ce);break;case 4:i.vertexAttrib4fv(X.location,ce);break;default:i.vertexAttrib1fv(X.location,ce)}}}}S()}function T(){E();for(let I in n){let U=n[I];for(let k in U){let G=U[k];for(let V in G){let Y=G[V];for(let B in Y)h(Y[B].object),delete Y[B];delete G[V]}}delete n[I]}}function v(I){if(n[I.id]===void 0)return;let U=n[I.id];for(let k in U){let G=U[k];for(let V in G){let Y=G[V];for(let B in Y)h(Y[B].object),delete Y[B];delete G[V]}}delete n[I.id]}function m(I){for(let U in n){let k=n[U];for(let G in k){let V=k[G];if(V[I.id]===void 0)continue;let Y=V[I.id];for(let B in Y)h(Y[B].object),delete Y[B];delete V[I.id]}}}function w(I){for(let U in n){let k=n[U],G=I.isInstancedMesh===!0?I.id:0,V=k[G];if(V!==void 0){for(let Y in V){let B=V[Y];for(let J in B)h(B[J].object),delete B[J];delete V[Y]}delete k[G],Object.keys(k).length===0&&delete n[U]}}}function E(){R(),a=!0,r!==s&&(r=s,c(r.object))}function R(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:E,resetDefaultState:R,dispose:T,releaseStatesOfGeometry:v,releaseStatesOfObject:w,releaseStatesOfProgram:m,initAttributes:y,enableAttribute:g,disableUnusedAttributes:S}}function f1(i,e,t){let n;function s(l){n=l}function r(l,c){i.drawArrays(n,l,c),t.update(c,n,1)}function a(l,c,h){h!==0&&(i.drawArraysInstanced(n,l,c,h),t.update(c,n,h))}function o(l,c,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,h);let d=0;for(let f=0;f<h;f++)d+=c[f];t.update(d,n,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function p1(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let m=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(m.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(m){return!(m!==An&&n.convert(m)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(m){let w=m===Dn&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(m!==dn&&m!==Qt&&!w&&n.convert(m)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(m){if(m==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";m="mediump"}return m==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",h=l(c);h!==c&&(Ie("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let u=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),d=t.logarithmicDepthBuffer===!0&&u===!1;t.reversedDepthBuffer===!0&&u===!1&&Ie("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&u===!0&&Ie("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let f=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),p=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),y=i.getParameter(i.MAX_TEXTURE_SIZE),g=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),x=i.getParameter(i.MAX_VERTEX_ATTRIBS),S=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),A=i.getParameter(i.MAX_VARYING_VECTORS),_=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),T=i.getParameter(i.MAX_SAMPLES),v=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:d,reversedDepthBuffer:u,maxTextures:f,maxVertexTextures:p,maxTextureSize:y,maxCubemapSize:g,maxAttributes:x,maxVertexUniforms:S,maxVaryings:A,maxFragmentUniforms:_,maxSamples:T,samples:v}}function m1(i){let e=this,t=null,n=0,s=!1,r=!1,a=new Ln,o=new qe,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){let f=u.length!==0||d||n!==0||s;return s=d,n=u.length,f},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,d){t=h(u,d,0)},this.setState=function(u,d,f){let p=u.clippingPlanes,y=u.clipIntersection,g=u.clipShadows,x=i.get(u);if(!s||p===null||p.length===0||r&&!g)r?h(null):c();else{let S=r?0:n,A=S*4,_=x.clippingState||null;l.value=_,_=h(p,d,A,f);for(let T=0;T!==A;++T)_[T]=t[T];x.clippingState=_,this.numIntersection=y?this.numPlanes:0,this.numPlanes+=S}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function h(u,d,f,p){let y=u!==null?u.length:0,g=null;if(y!==0){if(g=l.value,p!==!0||g===null){let x=f+y*4,S=d.matrixWorldInverse;o.getNormalMatrix(S),(g===null||g.length<x)&&(g=new Float32Array(x));for(let A=0,_=f;A!==y;++A,_+=4)a.copy(u[A]).applyMatrix4(S,o),a.normal.toArray(g,_),g[_+3]=a.constant}l.value=g,l.needsUpdate=!0}return e.numPlanes=y,e.numIntersection=0,g}}var Wf=256,g1=3,x1=20,hp=256,up=16,_1=3,y1=new N,v1=new Le,Gl=class i{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new Ol(e,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,s=100,r={}){let{size:a=256,position:o=y1}=r,l=this._renderer;this._setSize(a);let c=this._allocateTarget(),h=this._getSourceTarget(!0);t>0&&(h.texture.mipmapsAutoUpdate=!1);let u=l.autoClear,d=l.autoClearColor,f=l.autoClearDepth,p=l.autoClearStencil,y=e.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,y===null&&(e.background=l.getClearColor(v1));let g=new Ks(n,s,h);return g.position.copy(o),g.update(l,e),l.autoClear=u,l.autoClearColor=d,l.autoClearDepth=f,l.autoClearStencil=p,e.background=y,t>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(Wf,Sa(e))}_fromTexture(e,t){e.mapping===yi||e.mapping===Li?this._setSize(e.image.length===0?Wf:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=Bl(e,!1,!1),n=Math.log2(e)-g1;for(let s=0;s<=n;s++)t.texture.mipmaps.push({width:e>>s,height:e>>s});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=Bl(t,!0,e)),this._sourceTarget}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=M1(),this._integrationMaterial=S1());let t=this._cubeSize,n=e.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(t/up);for(let a=0;a<=n;a++){let o=i.lodToRoughness(a,n);if(a>n-_1)r.roughness.value=o,this._cubeMapGenerator.render(e,a,this._integrationMaterial);else{let l=o>0?Math.log2(t)+.5*Math.log2(6/(hp*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=l,this._cubeMapGenerator.render(e,a,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=b1());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(e,0,n),s.envMap.value=e.texture,this._cubeMapGenerator.render(r,0,n)}};function M1(){return nr("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${hp}u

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
	`)}function S1(){return nr("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:up}},`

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
	`)}function b1(){return nr("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${x1}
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
	`)}function w1(i){let e=new WeakMap,t=new WeakMap,n=null;function s(d,f=!1){return d==null?null:f?a(d):r(d)}function r(d){if(d&&d.isTexture){let f=d.mapping;if(f===ua||f===da)if(e.has(d)){let p=e.get(d).texture;return o(p,d.mapping)}else{let p=d.image;if(p&&p.height>0){let y=new Ta(p.height);return y.fromEquirectangularTexture(i,d),e.set(d,y),d.addEventListener("dispose",c),o(y.texture,d.mapping)}else return null}}return d}function a(d){if(d&&d.isTexture&&d.isPMREMTexture!==!0){let f=d.mapping,p=f===ua||f===da,y=f===yi||f===Li;if(p||y){let g=t.get(d),x=g!==void 0?g.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==x)return n===null&&(n=new Gl(i)),g=p?n.fromEquirectangular(d,g):n.fromCubemap(d,g),g.texture.pmremVersion=d.pmremVersion,t.set(d,g),g.texture;if(g!==void 0)return g.texture;{let S=d.image;return p&&S&&S.height>0||y&&S&&l(S)?(n===null&&(n=new Gl(i)),g=p?n.fromEquirectangular(d):n.fromCubemap(d),g.texture.pmremVersion=d.pmremVersion,t.set(d,g),d.addEventListener("dispose",h),g.texture):null}}}return d}function o(d,f){return f===ua?d.mapping=yi:f===da&&(d.mapping=Li),d}function l(d){let f=0,p=6;for(let y=0;y<p;y++)d[y]!==void 0&&f++;return f===p}function c(d){let f=d.target;f.removeEventListener("dispose",c);let p=e.get(f);p!==void 0&&(e.delete(f),p.dispose())}function h(d){let f=d.target;f.removeEventListener("dispose",h);let p=t.get(f);p!==void 0&&(t.delete(f),p.dispose())}function u(){e=new WeakMap,t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:u}}function T1(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s=i.getExtension(n);return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let s=t(n);return s===null&&bn("WebGLRenderer: "+n+" extension not supported."),s}}}function A1(i,e,t,n){let s={},r=new WeakMap,a=new FinalizationRegistry(p=>delete s[p]);function o(p){l(p.target)}function l(p){p.index!==null&&e.remove(p.index);for(let g in p.attributes)e.remove(p.attributes[g]);p.removeEventListener("dispose",o),delete s[p.id],a.unregister(p);let y=r.get(p);y&&(e.remove(y),r.delete(p)),n.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,t.memory.geometries--}function c(p,y){return s[y.id]!==void 0||(y.addEventListener("dispose",o),s[y.id]=new WeakRef(y),a.register(y,y.id,y),t.memory.geometries++),y}function h(p){let y=p.attributes;for(let g in y)e.update(y[g],i.ARRAY_BUFFER)}function u(p){let y=p.index,g=p.attributes.position,x=0;if(g===void 0)return;let S=y!==null?y.count:g.count-1,A=g.count>=65535?Us:Ds,_=new A(Math.ceil(S/3)*6,1),T=_.array;if(y!==null){let m=y.array;x=y.version;for(let w=0,E=0;w<S;w+=3){let R=m[w+0],I=m[w+1],U=m[w+2];T[E++]=R,T[E++]=I,T[E++]=I,T[E++]=U,T[E++]=U,T[E++]=R}}else{x=g.version;for(let m=0,w=0;m<S;m+=3){let E=m+0,R=m+1,I=m+2;T[w++]=E,T[w++]=R,T[w++]=R,T[w++]=I,T[w++]=I,T[w++]=E}}_.version=x;let v=r.get(p);v&&e.remove(v),r.set(p,_)}function d(p){let y=r.get(p);if(y){let g=p.index;g!==null&&y.version<g.version&&u(p)}else u(p);return r.get(p)}function f(){for(let p in s){let y=s[p].deref();y!==void 0&&l(y)}}return{get:c,update:h,getWireframeAttribute:d,dispose:f}}function E1(i,e,t){let n;function s(u){n=u}let r,a;function o(u){r=u.type,a=u.bytesPerElement}function l(u,d){i.drawElements(n,d,r,u*a),t.update(d,n,1)}function c(u,d,f){f!==0&&(i.drawElementsInstanced(n,d,r,u*a,f),t.update(d,n,f))}function h(u,d,f){if(f===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,r,u,0,f);let y=0;for(let g=0;g<f;g++)y+=d[g];t.update(y,n,1)}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function R1(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(t.calls++,a){case i.TRIANGLES:t.triangles+=o*(r/3);break;case i.LINES:t.lines+=o*(r/2);break;case i.LINE_STRIP:t.lines+=o*(r-1);break;case i.LINE_LOOP:t.lines+=o*r;break;case i.POINTS:t.points+=o*r;break;default:Ge("WebGLInfo: Unknown draw mode:",a);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function C1(i,e,t){let n=new WeakMap,s=new dt;function r(a,o,l){let c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=h!==void 0?h.length:0,d=n.get(o);if(d===void 0||d.count!==u){let E=function(){m.dispose(),n.delete(o),o.removeEventListener("dispose",E)};d!==void 0&&d.texture.dispose();let f=o.morphAttributes.position!==void 0,p=o.morphAttributes.normal!==void 0,y=o.morphAttributes.color!==void 0,g=o.morphAttributes.position||[],x=o.morphAttributes.normal||[],S=o.morphAttributes.color||[],A=0;f===!0&&(A=1),p===!0&&(A=2),y===!0&&(A=3);let _=o.attributes.position.count*A,T=1;_>e.maxTextureSize&&(T=Math.ceil(_/e.maxTextureSize),_=e.maxTextureSize);let v=new Float32Array(_*T*4*u),m=new Lr(v,_,T,u);m.type=Qt,m.needsUpdate=!0;let w=A*4;for(let R=0;R<u;R++){let I=g[R],U=x[R],k=S[R],G=_*T*4*R;for(let V=0;V<I.count;V++){let Y=V*w;f===!0&&(s.fromBufferAttribute(I,V),v[G+Y+0]=s.x,v[G+Y+1]=s.y,v[G+Y+2]=s.z,v[G+Y+3]=0),p===!0&&(s.fromBufferAttribute(U,V),v[G+Y+4]=s.x,v[G+Y+5]=s.y,v[G+Y+6]=s.z,v[G+Y+7]=0),y===!0&&(s.fromBufferAttribute(k,V),v[G+Y+8]=s.x,v[G+Y+9]=s.y,v[G+Y+10]=s.z,v[G+Y+11]=k.itemSize===4?s.w:1)}}d={count:u,texture:m,size:new re(_,T)},n.set(o,d),o.addEventListener("dispose",E)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",a.morphTexture,t);else{let f=0;for(let y=0;y<c.length;y++)f+=c[y];let p=o.morphTargetsRelative?1:1-f;l.getUniforms().setValue(i,"morphTargetBaseInfluence",p),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",d.texture,t),l.getUniforms().setValue(i,"morphTargetsTextureSize",d.size)}return{update:r}}function z1(i,e,t,n,s){let r=new WeakMap;function a(c){let h=s.render.frame,u=c.geometry,d=e.get(c,u);if(r.get(d)!==h&&(e.update(d),r.set(d,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(t.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let f=c.skeleton;r.get(f)!==h&&(f.update(),r.set(f,h))}return d}function o(){r=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),n.releaseStatesOfObject(h),t.remove(h.instanceMatrix),h.instanceColor!==null&&t.remove(h.instanceColor)}return{update:a,dispose:o}}var I1={[ah]:"LINEAR_TONE_MAPPING",[oh]:"REINHARD_TONE_MAPPING",[lh]:"CINEON_TONE_MAPPING",[ch]:"ACES_FILMIC_TONE_MAPPING",[uh]:"AGX_TONE_MAPPING",[dh]:"NEUTRAL_TONE_MAPPING",[hh]:"CUSTOM_TONE_MAPPING"};function k1(i,e,t,n,s,r){let a=new gn(e,t,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=null,h=new kt;h.setAttribute("position",new Mt([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new Mt([0,2,0,0,2,0],2));let u=new Fo({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),d=new Pt(h,u),f=new ss(-1,1,1,-1,0,1),p=null,y=null,g=!1,x,S=null,A=[],_=!1,T=performance.now();this.setSize=function(v,m){a.setSize(v,m),o!==null&&o.setSize(v,m),l!==null&&l.setSize(v,m);for(let w=0;w<A.length;w++){let E=A[w];E.setSize&&E.setSize(v,m)}},this.setEffects=function(v){A=v,_=A.length>0&&A[0].isRenderPass===!0;let m=a.width,w=a.height;A.length>0&&o===null&&(o=new gn(m,w,{type:Dn,depthBuffer:!1,stencilBuffer:!1}),l=new gn(m,w,{type:Dn,depthBuffer:!1,stencilBuffer:!1}));let E=s===!0&&A.some(R=>R.needsDepthTexture===!0);E!==(a.depthTexture!==null)&&(E===!0&&c===null&&(c=new ui(m,w),r===!0&&(c.format=Zn,c.type=ls)),a.dispose(),a.depthTexture=E?c:null,a.resolveDepthBuffer=E,a.storeMultisampledDepthBuffer=E);for(let R=0;R<A.length;R++){let I=A[R];I.setSize&&I.setSize(m,w),E&&I.needsDepthTexture===!0&&I.setDepthTexture&&I.setDepthTexture(c)}},this.begin=function(v,m){if(g||v.toneMapping===Tn&&A.length===0)return!1;if(S=m,m!==null){let w=m.width,E=m.height;(a.width!==w||a.height!==E)&&this.setSize(w,E)}return _===!1&&v.setRenderTarget(a),x=v.toneMapping,v.toneMapping=Tn,!0},this.hasRenderPass=function(){return _},this.end=function(v){v.toneMapping=x,g=!0;let m=performance.now(),w=(m-T)/1e3;T=m;let E=a,R=o;for(let I=0;I<A.length;I++){let U=A[I];U.enabled!==!1&&(U.render(v,R,E,w),U.needsSwap!==!1&&(E=R,R=R===o?l:o))}if(p!==v.outputColorSpace||y!==v.toneMapping){p=v.outputColorSpace,y=v.toneMapping,u.defines={},it.getTransfer(p)===gt&&(u.defines.SRGB_TRANSFER="");let I=I1[y];I&&(u.defines[I]=""),u.needsUpdate=!0}u.uniforms.tDiffuse.value=E.texture,v.setRenderTarget(S),v.render(d,f),S=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),h.dispose(),u.dispose()}}var dp=new Yt,fp=new ui(1,1),pp=new Xr(1),mp=new Lr,gp=new Eo,xp=new Wr,Xf=[],qf=[],Yf=new Float32Array(16),$f=new Float32Array(9),Kf=new Float32Array(4);function ir(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,r=Xf[s];if(r===void 0&&(r=new Float32Array(s),Xf[s]=r),e!==0){n.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,i[a].toArray(r,o)}return r}function Vt(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function Wt(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function Vl(i,e){let t=qf[e];t===void 0&&(t=new Int32Array(e),qf[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function P1(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function L1(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Vt(t,e))return;i.uniform2fv(this.addr,e),Wt(t,e)}}function N1(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Vt(t,e))return;i.uniform3fv(this.addr,e),Wt(t,e)}}function D1(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Vt(t,e))return;i.uniform4fv(this.addr,e),Wt(t,e)}}function U1(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Vt(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),Wt(t,e)}else{if(Vt(t,n))return;Kf.set(n),i.uniformMatrix2fv(this.addr,!1,Kf),Wt(t,n)}}function F1(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Vt(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),Wt(t,e)}else{if(Vt(t,n))return;$f.set(n),i.uniformMatrix3fv(this.addr,!1,$f),Wt(t,n)}}function O1(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Vt(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),Wt(t,e)}else{if(Vt(t,n))return;Yf.set(n),i.uniformMatrix4fv(this.addr,!1,Yf),Wt(t,n)}}function B1(i,e){let t=this.cache;e=Number(e),t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function G1(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Vt(t,e))return;i.uniform2iv(this.addr,e),Wt(t,e)}}function H1(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Vt(t,e))return;i.uniform3iv(this.addr,e),Wt(t,e)}}function V1(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Vt(t,e))return;i.uniform4iv(this.addr,e),Wt(t,e)}}function W1(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function X1(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Vt(t,e))return;i.uniform2uiv(this.addr,e),Wt(t,e)}}function q1(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Vt(t,e))return;i.uniform3uiv(this.addr,e),Wt(t,e)}}function Y1(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Vt(t,e))return;i.uniform4uiv(this.addr,e),Wt(t,e)}}function Wl(i){return i.version===0&&(i.compareFunction=bh,i.needsUpdate=!0),i}function $1(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=Wl(fp):r=dp,t.setTexture2D(e||r,s)}function K1(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||gp,s)}function Z1(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=Wl(pp):r=xp,t.setTextureCube(e||r,s)}function J1(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||mp,s)}function j1(i){switch(i){case 5126:return P1;case 35664:return L1;case 35665:return N1;case 35666:return D1;case 35674:return U1;case 35675:return F1;case 35676:return O1;case 5124:case 35670:return B1;case 35667:case 35671:return G1;case 35668:case 35672:return H1;case 35669:case 35673:return V1;case 5125:return W1;case 36294:return X1;case 36295:return q1;case 36296:return Y1;case 35678:case 36198:case 36298:case 36306:case 35682:return $1;case 35679:case 36299:case 36307:return K1;case 35680:case 36300:case 36308:case 36293:return Z1;case 36289:case 36303:case 36311:case 36292:return J1}}function Q1(i,e){i.uniform1fv(this.addr,e)}function e3(i,e){let t=ir(e,this.size,2);i.uniform2fv(this.addr,t)}function t3(i,e){let t=ir(e,this.size,3);i.uniform3fv(this.addr,t)}function n3(i,e){let t=ir(e,this.size,4);i.uniform4fv(this.addr,t)}function i3(i,e){let t=ir(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function s3(i,e){let t=ir(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function r3(i,e){let t=ir(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function a3(i,e){i.uniform1iv(this.addr,e)}function o3(i,e){i.uniform2iv(this.addr,e)}function l3(i,e){i.uniform3iv(this.addr,e)}function c3(i,e){i.uniform4iv(this.addr,e)}function h3(i,e){i.uniform1uiv(this.addr,e)}function u3(i,e){i.uniform2uiv(this.addr,e)}function d3(i,e){i.uniform3uiv(this.addr,e)}function f3(i,e){i.uniform4uiv(this.addr,e)}function p3(i,e,t){let n=this.cache,s=e.length,r=Vl(t,s);Vt(n,r)||(i.uniform1iv(this.addr,r),Wt(n,r));let a;this.type===i.SAMPLER_2D_SHADOW?a=Wl(fp):a=dp;for(let o=0;o!==s;++o)t.setTexture2D(e[o]||a,r[o])}function m3(i,e,t){let n=this.cache,s=e.length,r=Vl(t,s);Vt(n,r)||(i.uniform1iv(this.addr,r),Wt(n,r));for(let a=0;a!==s;++a)t.setTexture3D(e[a]||gp,r[a])}function g3(i,e,t){let n=this.cache,s=e.length,r=Vl(t,s);Vt(n,r)||(i.uniform1iv(this.addr,r),Wt(n,r));let a;this.type===i.SAMPLER_CUBE_SHADOW?a=Wl(pp):a=xp;for(let o=0;o!==s;++o)t.setTextureCube(e[o]||a,r[o])}function x3(i,e,t){let n=this.cache,s=e.length,r=Vl(t,s);Vt(n,r)||(i.uniform1iv(this.addr,r),Wt(n,r));for(let a=0;a!==s;++a)t.setTexture2DArray(e[a]||mp,r[a])}function _3(i){switch(i){case 5126:return Q1;case 35664:return e3;case 35665:return t3;case 35666:return n3;case 35674:return i3;case 35675:return s3;case 35676:return r3;case 5124:case 35670:return a3;case 35667:case 35671:return o3;case 35668:case 35672:return l3;case 35669:case 35673:return c3;case 5125:return h3;case 36294:return u3;case 36295:return d3;case 36296:return f3;case 35678:case 36198:case 36298:case 36306:case 35682:return p3;case 35679:case 36299:case 36307:return m3;case 35680:case 36300:case 36308:case 36293:return g3;case 36289:case 36303:case 36311:case 36292:return x3}}var Hh=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=j1(t.type)}},Vh=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=_3(t.type)}},Wh=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(e,t[o.id],n)}}},Oh=/(\w+)(\])?(\[|\.)?/g;function Zf(i,e){i.seq.push(e),i.map[e.id]=e}function y3(i,e,t){let n=i.name,s=n.length;for(Oh.lastIndex=0;;){let r=Oh.exec(n),a=Oh.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){Zf(t,c===void 0?new Hh(o,i,e):new Vh(o,i,e));break}else{let u=t.map[o];u===void 0&&(u=new Wh(o),Zf(t,u)),t=u}}}var tr=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let o=e.getActiveUniform(t,a),l=e.getUniformLocation(t,o.name);y3(o,l,this)}let s=[],r=[];for(let a of this.seq)a.type===e.SAMPLER_2D_SHADOW||a.type===e.SAMPLER_CUBE_SHADOW||a.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(e,t,n,s){let r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,a=t.length;r!==a;++r){let o=t[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,r=e.length;s!==r;++s){let a=e[s];a.id in t&&n.push(a)}return n}};function Jf(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var v3=37297,M3=0;function S3(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return n.join(`
`)}var jf=new qe;function b3(i){it._getMatrix(jf,it.workingColorSpace,i);let e=`mat3( ${jf.elements.map(t=>t.toFixed(4))} )`;switch(it.getTransfer(i)){case kr:return[e,"LinearTransferOETF"];case gt:return[e,"sRGBTransferOETF"];default:return Ie("WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function Qf(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),r=(i.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return t.toUpperCase()+`

`+r+`

`+S3(i.getShaderSource(e),o)}else return r}function w3(i,e){let t=b3(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var T3={[ah]:"Linear",[oh]:"Reinhard",[lh]:"Cineon",[ch]:"ACESFilmic",[uh]:"AgX",[dh]:"Neutral",[hh]:"Custom"};function A3(i,e){let t=T3[e];return t===void 0?(Ie("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var Fl=new N;function E3(){it.getLuminanceCoefficients(Fl);let i=Fl.x.toFixed(4),e=Fl.y.toFixed(4),t=Fl.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function R3(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(wa).join(`
`)}function C3(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function z3(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(e,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),t[a]={type:r.type,location:i.getAttribLocation(e,a),locationSize:o}}return t}function wa(i){return i!==""}function ep(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function tp(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var I3=/^[ \t]*#include +<([\w\d./]+)>/gm;function Xh(i){return i.replace(I3,k3)}function k3(i,e){let t=tt[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return Xh(t)}var P3=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function np(i){return i.replace(P3,L3)}function L3(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function ip(i){let e=`precision ${i.precision} float;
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
	`;return i.precision==="highp"?e+=`
#define HIGH_PRECISION`:i.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}var N3={[rs]:"SHADOWMAP_TYPE_PCF",[Zs]:"SHADOWMAP_TYPE_VSM"};function D3(i){return N3[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var U3={[Li]:"ENVMAP_MODE_REFRACTION"};function F3(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":U3[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var O3={[Zo]:"ENVMAP_BLENDING_MULTIPLY",[xf]:"ENVMAP_BLENDING_MIX",[_f]:"ENVMAP_BLENDING_ADD"};function B3(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":O3[i.combine]||"ENVMAP_BLENDING_NONE"}function G3(i,e,t,n){let s=i.getContext(),r=t.defines,a=t.vertexShader,o=t.fragmentShader,l=D3(t),c=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=F3(t),u=B3(t),d=R3(t),f=C3(r),p=s.createProgram(),y,g,x=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(y=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f].filter(wa).join(`
`),y.length>0&&(y+=`
`),g=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f].filter(wa).join(`
`),g.length>0&&(g+=`
`)):(y=[ip(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(wa).join(`
`),g=[ip(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMap?"#define "+u:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Tn?"#define TONE_MAPPING":"",t.toneMapping!==Tn?tt.tonemapping_pars_fragment:"",t.toneMapping!==Tn?A3("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",tt.colorspace_pars_fragment,w3("linearToOutputTexel",t.outputColorSpace),E3(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(wa).join(`
`)),a=Xh(a),a=ep(a,t),a=tp(a,t),o=Xh(o),o=ep(o,t),o=tp(o,t),a=np(a),o=np(o),t.isRawShaderMaterial!==!0&&(x=`#version 300 es
`,y=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+y,g=["#define varying in",t.glslVersion===Th?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Th?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+g);let S=x+y+a,A=x+g+o,_=Jf(s,s.VERTEX_SHADER,S),T=Jf(s,s.FRAGMENT_SHADER,A);s.attachShader(p,_),s.attachShader(p,T),t.index0AttributeName!==void 0?s.bindAttribLocation(p,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(p,0,"position"),s.linkProgram(p);function v(R){if(i.debug.checkShaderErrors){let I=s.getProgramInfoLog(p)||"",U=s.getShaderInfoLog(_)||"",k=s.getShaderInfoLog(T)||"",G=I.trim(),V=U.trim(),Y=k.trim(),B=!0,J=!0;if(s.getProgramParameter(p,s.LINK_STATUS)===!1)if(B=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,p,_,T);else{let X=Qf(s,_,"vertex"),Q=Qf(s,T,"fragment");Ge("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(p,s.VALIDATE_STATUS)+`

Material Name: `+R.name+`
Material Type: `+R.type+`

Program Info Log: `+G+`
`+X+`
`+Q)}else G!==""?Ie("WebGLProgram: Program Info Log:",G):(V===""||Y==="")&&(J=!1);J&&(R.diagnostics={runnable:B,programLog:G,vertexShader:{log:V,prefix:y},fragmentShader:{log:Y,prefix:g}})}s.deleteShader(_),s.deleteShader(T),m=new tr(s,p),w=z3(s,p)}let m;this.getUniforms=function(){return m===void 0&&v(this),m};let w;this.getAttributes=function(){return w===void 0&&v(this),w};let E=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return E===!1&&(E=s.getProgramParameter(p,v3)),E},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(p),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=M3++,this.cacheKey=e,this.usedTimes=1,this.program=p,this.vertexShader=_,this.fragmentShader=T,this}var H3=0,qh=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new Yh(e),t.set(e,n)),n}},Yh=class{constructor(e){this.id=H3++,this.code=e,this.usedTimes=0}};function V3(i){return i===Ni||i===_a||i===ya}function W3(i,e,t,n,s,r){let a=new Nr,o=new qh,l=new Set,c=[],h=new Map,u=n.logarithmicDepthBuffer,d={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function f(m){return l.add(m),m===0?"uv":`uv${m}`}function p(m,w,E,R,I,U){let k=R.fog,G=I.geometry,V=m.isMeshStandardMaterial||m.isMeshLambertMaterial||m.isMeshPhongMaterial?R.environment:null,Y=m.isMeshStandardMaterial||m.isMeshLambertMaterial&&!m.envMap||m.isMeshPhongMaterial&&!m.envMap,B=e.get(m.envMap||V,Y),J=d[m.type],X=n.precision;m.precision!==null&&(X=n.getMaxPrecision(m.precision),X!==m.precision&&Ie("WebGLProgram.getParameters:",m.precision,"not supported, using",X,"instead."));let Q=G.morphAttributes.position||G.morphAttributes.normal||G.morphAttributes.color,ce=Q!==void 0?Q.length:0,Me=0;G.morphAttributes.position!==void 0&&(Me=1),G.morphAttributes.normal!==void 0&&(Me=2),G.morphAttributes.color!==void 0&&(Me=3);let Ye,$,xe,Te;if(J){let ve=jn[J];Ye=ve.vertexShader,$=ve.fragmentShader}else{Ye=m.vertexShader,$=m.fragmentShader;let ve=o.getVertexShaderStage(m),Qe=o.getFragmentShaderStage(m);o.update(m,ve,Qe),xe=ve.id,Te=Qe.id}let Ne=i.getRenderTarget(),_e=i.state.buffers.depth.getReversed(),De=I.isInstancedMesh===!0,Tt=I.isBatchedMesh===!0,Oe=!!m.map,nt=!!m.matcap,ht=!!B,ee=ht&&B.isPMREMTexture===!0,he=!!m.aoMap,ae=!!m.lightMap,we=!!m.bumpMap&&m.wireframe===!1,me=!!m.normalMap,$e=!!m.displacementMap,ke=!!m.emissiveMap,rt=!!m.metalnessMap,lt=!!m.roughnessMap,ft=m.anisotropy>0,L=m.clearcoat>0,Nt=m.diffuseRoughness>0,at=m.dispersion>0,_t=m.retroreflectivity>0,oe=m.iridescence>0,Ct=m.sheen>0,Be=m.transmission>0,Xe=ft&&!!m.anisotropyMap,C=L&&!!m.clearcoatMap,M=L&&!!m.clearcoatNormalMap,F=L&&!!m.clearcoatRoughnessMap,te=Nt&&!!m.diffuseRoughnessMap,j=oe&&!!m.iridescenceMap,le=oe&&!!m.iridescenceThicknessMap,de=Ct&&!!m.sheenColorMap,K=Ct&&!!m.sheenRoughnessMap,Z=!!m.specularMap,ue=!!m.specularColorMap,Ae=!!m.specularIntensityMap,z=Be&&!!m.transmissionMap,q=Be&&!!m.thicknessMap,ne=!!m.gradientMap,se=!!m.alphaMap,ge=m.alphaTest>0,ye=!!m.alphaHash,Ve=!!m.extensions,ie=Tn;m.toneMapped&&(Ne===null||Ne.isXRRenderTarget===!0)&&(ie=i.toneMapping);let Ze=ee?B.isCompressedCubeTexture?B.image[0].mipmaps:B.mipmaps:null,ze={shaderID:J,shaderType:m.type,shaderName:m.name,vertexShader:Ye,fragmentShader:$,defines:m.defines,customVertexShaderID:xe,customFragmentShaderID:Te,isRawShaderMaterial:m.isRawShaderMaterial===!0,glslVersion:m.glslVersion,precision:X,batching:Tt,batchingColor:Tt&&I._colorsTexture!==null,instancing:De,instancingColor:De&&I.instanceColor!==null,instancingMorph:De&&I.morphTexture!==null,outputColorSpace:Ne===null?i.outputColorSpace:Ne.isXRRenderTarget===!0?Ne.texture.colorSpace:it.workingColorSpace,alphaToCoverage:!!m.alphaToCoverage,map:Oe,matcap:nt,envMap:ht,envMapMode:ht&&B.mapping,envMapPMREM:ee,envMapMaxLod:ee?Ze.length-1:null,envMapSize:ee?Ze[0].width:null,aoMap:he,lightMap:ae,bumpMap:we,normalMap:me,displacementMap:$e,emissiveMap:ke,normalMapObjectSpace:me&&m.normalMapType===Sf,normalMapTangentSpace:me&&m.normalMapType===Ma,packedNormalMap:me&&m.normalMapType===Ma&&V3(m.normalMap.format),metalnessMap:rt,roughnessMap:lt,anisotropy:ft,anisotropyMap:Xe,clearcoat:L,clearcoatMap:C,clearcoatNormalMap:M,clearcoatRoughnessMap:F,diffuseRoughness:Nt,diffuseRoughnessMap:te,dispersion:at,retroreflection:_t,iridescence:oe,iridescenceMap:j,iridescenceThicknessMap:le,sheen:Ct,sheenColorMap:de,sheenRoughnessMap:K,specularMap:Z,specularColorMap:ue,specularIntensityMap:Ae,transmission:Be,transmissionMap:z,thicknessMap:q,gradientMap:ne,opaque:m.transparent===!1&&m.blending===Js&&m.alphaToCoverage===!1,alphaMap:se,alphaTest:ge,alphaHash:ye,combine:m.combine,mapUv:Oe&&f(m.map.channel),aoMapUv:he&&f(m.aoMap.channel),lightMapUv:ae&&f(m.lightMap.channel),bumpMapUv:we&&f(m.bumpMap.channel),normalMapUv:me&&f(m.normalMap.channel),displacementMapUv:$e&&f(m.displacementMap.channel),emissiveMapUv:ke&&f(m.emissiveMap.channel),metalnessMapUv:rt&&f(m.metalnessMap.channel),roughnessMapUv:lt&&f(m.roughnessMap.channel),anisotropyMapUv:Xe&&f(m.anisotropyMap.channel),clearcoatMapUv:C&&f(m.clearcoatMap.channel),clearcoatNormalMapUv:M&&f(m.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:F&&f(m.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:te&&f(m.diffuseRoughnessMap.channel),iridescenceMapUv:j&&f(m.iridescenceMap.channel),iridescenceThicknessMapUv:le&&f(m.iridescenceThicknessMap.channel),sheenColorMapUv:de&&f(m.sheenColorMap.channel),sheenRoughnessMapUv:K&&f(m.sheenRoughnessMap.channel),specularMapUv:Z&&f(m.specularMap.channel),specularColorMapUv:ue&&f(m.specularColorMap.channel),specularIntensityMapUv:Ae&&f(m.specularIntensityMap.channel),transmissionMapUv:z&&f(m.transmissionMap.channel),thicknessMapUv:q&&f(m.thicknessMap.channel),alphaMapUv:se&&f(m.alphaMap.channel),vertexTangents:!!G.attributes.tangent&&(me||ft),vertexNormals:!!G.attributes.normal,vertexColors:m.vertexColors,vertexAlphas:m.vertexColors===!0&&!!G.attributes.color&&G.attributes.color.itemSize===4,pointsUvs:I.isPoints===!0&&!!G.attributes.uv&&(Oe||se),fog:!!k,useFog:m.fog===!0,fogExp2:!!k&&k.isFogExp2,flatShading:m.wireframe===!1&&(m.flatShading===!0||G.attributes.normal===void 0&&me===!1&&(m.isMeshLambertMaterial||m.isMeshPhongMaterial||m.isMeshStandardMaterial||m.isMeshPhysicalMaterial)),sizeAttenuation:m.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:_e,skinning:I.isSkinnedMesh===!0,hasPositionAttribute:G.attributes.position!==void 0,morphTargets:G.morphAttributes.position!==void 0,morphNormals:G.morphAttributes.normal!==void 0,morphColors:G.morphAttributes.color!==void 0,morphTargetsCount:ce,morphTextureStride:Me,numSunLights:w.sun.length,numDirLights:w.directional.length,numPointLights:w.point.length,numSpotLights:w.spot.length,numSpotLightMaps:w.spotLightMap.length,numRectAreaLights:w.rectArea.length,numHemiLights:w.hemi.length,numSunLightShadows:w.sunShadowMap.length,numDirLightShadows:w.directionalShadowMap.length,numPointLightShadows:w.pointShadowMap.length,numSpotLightShadows:w.spotShadowMap.length,numSpotLightShadowsWithMaps:w.numSpotLightShadowsWithMaps,numLightProbeGrids:U.filter(ve=>ve.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:m.dithering,shadowMapEnabled:i.shadowMap.enabled&&E.length>0,shadowMapType:i.shadowMap.type,toneMapping:ie,decodeVideoTexture:Oe&&m.map.isVideoTexture===!0&&it.getTransfer(m.map.colorSpace)===gt,decodeVideoTextureEmissive:ke&&m.emissiveMap.isVideoTexture===!0&&it.getTransfer(m.emissiveMap.colorSpace)===gt,premultipliedAlpha:m.premultipliedAlpha,doubleSided:m.side===cn,flipSided:m.side===ln,useDepthPacking:m.depthPacking>=0,depthPacking:m.depthPacking||0,index0AttributeName:m.index0AttributeName,extensionClipCullDistance:Ve&&m.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ve&&m.extensions.multiDraw===!0||Tt)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:m.customProgramCacheKey()};return ze.vertexUv1s=l.has(1),ze.vertexUv2s=l.has(2),ze.vertexUv3s=l.has(3),l.clear(),ze}function y(m){let w=[];if(m.shaderID?w.push(m.shaderID):(w.push(m.customVertexShaderID),w.push(m.customFragmentShaderID)),m.defines!==void 0)for(let E in m.defines)w.push(E),w.push(m.defines[E]);return m.isRawShaderMaterial===!1&&(g(w,m),x(w,m)),w.push(m.customProgramCacheKey),w.join()}function g(m,w){m.push(w.precision),m.push(w.outputColorSpace),m.push(w.envMapMode),m.push(w.envMapPMREM),m.push(w.envMapMaxLod),m.push(w.envMapSize),m.push(w.mapUv),m.push(w.alphaMapUv),m.push(w.lightMapUv),m.push(w.aoMapUv),m.push(w.bumpMapUv),m.push(w.normalMapUv),m.push(w.displacementMapUv),m.push(w.emissiveMapUv),m.push(w.metalnessMapUv),m.push(w.roughnessMapUv),m.push(w.anisotropyMapUv),m.push(w.clearcoatMapUv),m.push(w.clearcoatNormalMapUv),m.push(w.clearcoatRoughnessMapUv),m.push(w.diffuseRoughnessMapUv),m.push(w.iridescenceMapUv),m.push(w.iridescenceThicknessMapUv),m.push(w.sheenColorMapUv),m.push(w.sheenRoughnessMapUv),m.push(w.specularMapUv),m.push(w.specularColorMapUv),m.push(w.specularIntensityMapUv),m.push(w.transmissionMapUv),m.push(w.thicknessMapUv),m.push(w.combine),m.push(w.fogExp2),m.push(w.sizeAttenuation),m.push(w.morphTargetsCount),m.push(w.numSunLights),m.push(w.numDirLights),m.push(w.numPointLights),m.push(w.numSpotLights),m.push(w.numSpotLightMaps),m.push(w.numHemiLights),m.push(w.numRectAreaLights),m.push(w.numSunLightShadows),m.push(w.numDirLightShadows),m.push(w.numPointLightShadows),m.push(w.numSpotLightShadows),m.push(w.numSpotLightShadowsWithMaps),m.push(w.numLightProbeGrids),m.push(w.shadowMapType),m.push(w.toneMapping),m.push(w.numClippingPlanes),m.push(w.numClipIntersection),m.push(w.depthPacking)}function x(m,w){a.disableAll(),w.instancing&&a.enable(0),w.instancingColor&&a.enable(1),w.instancingMorph&&a.enable(2),w.matcap&&a.enable(3),w.envMap&&a.enable(4),w.normalMapObjectSpace&&a.enable(5),w.normalMapTangentSpace&&a.enable(6),w.clearcoat&&a.enable(7),w.iridescence&&a.enable(8),w.alphaTest&&a.enable(9),w.vertexColors&&a.enable(10),w.vertexAlphas&&a.enable(11),w.vertexUv1s&&a.enable(12),w.vertexUv2s&&a.enable(13),w.vertexUv3s&&a.enable(14),w.vertexTangents&&a.enable(15),w.anisotropy&&a.enable(16),w.alphaHash&&a.enable(17),w.batching&&a.enable(18),w.dispersion&&a.enable(19),w.retroreflection&&a.enable(24),w.diffuseRoughness&&a.enable(25),w.batchingColor&&a.enable(20),w.gradientMap&&a.enable(21),w.packedNormalMap&&a.enable(22),w.vertexNormals&&a.enable(23),m.push(a.mask),a.disableAll(),w.fog&&a.enable(0),w.useFog&&a.enable(1),w.flatShading&&a.enable(2),w.logarithmicDepthBuffer&&a.enable(3),w.reversedDepthBuffer&&a.enable(4),w.skinning&&a.enable(5),w.morphTargets&&a.enable(6),w.morphNormals&&a.enable(7),w.morphColors&&a.enable(8),w.premultipliedAlpha&&a.enable(9),w.shadowMapEnabled&&a.enable(10),w.doubleSided&&a.enable(11),w.flipSided&&a.enable(12),w.useDepthPacking&&a.enable(13),w.dithering&&a.enable(14),w.transmission&&a.enable(15),w.sheen&&a.enable(16),w.opaque&&a.enable(17),w.pointsUvs&&a.enable(18),w.decodeVideoTexture&&a.enable(19),w.decodeVideoTextureEmissive&&a.enable(20),w.alphaToCoverage&&a.enable(21),w.numLightProbeGrids>0&&a.enable(22),w.hasPositionAttribute&&a.enable(23),m.push(a.mask)}function S(m){let w=d[m.type],E;if(w){let R=jn[w];E=Ff.clone(R.uniforms)}else E=m.uniforms;return E}function A(m,w){let E=h.get(w);return E!==void 0?++E.usedTimes:(E=new G3(i,w,m,s),c.push(E),h.set(w,E)),E}function _(m){if(--m.usedTimes===0){let w=c.indexOf(m);c[w]=c[c.length-1],c.pop(),h.delete(m.cacheKey),m.destroy()}}function T(m){o.remove(m)}function v(){o.dispose()}return{getParameters:p,getProgramCacheKey:y,getUniforms:S,acquireProgram:A,releaseProgram:_,releaseShaderCache:T,programs:c,dispose:v}}function X3(){let i=new WeakMap;function e(a){return i.has(a)}function t(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,l){i.get(a)[o]=l}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function q3(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.materialVariant!==e.materialVariant?i.materialVariant-e.materialVariant:i.z!==e.z?i.z-e.z:i.id-e.id}function sp(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function rp(){let i=[],e=0,t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function a(d){let f=0;return d.isInstancedMesh&&(f+=2),d.isSkinnedMesh&&(f+=1),f}function o(d,f,p,y,g,x){let S=i[e];return S===void 0?(S={id:d.id,object:d,geometry:f,material:p,materialVariant:a(d),groupOrder:y,renderOrder:d.renderOrder,z:g,group:x},i[e]=S):(S.id=d.id,S.object=d,S.geometry=f,S.material=p,S.materialVariant=a(d),S.groupOrder=y,S.renderOrder=d.renderOrder,S.z=g,S.group=x),e++,S}function l(d,f,p,y,g,x,S){S.reversedDepth===!0&&(g=-g);let A=o(d,f,p,y,g,x);p.transmission>0?n.push(A):p.transparent===!0?s.push(A):t.push(A)}function c(d,f,p,y,g,x){let S=o(d,f,p,y,g,x);p.transmission>0?n.unshift(S):p.transparent===!0?s.unshift(S):t.unshift(S)}function h(d,f){t.length>1&&t.sort(d||q3),n.length>1&&n.sort(f||sp),s.length>1&&s.sort(f||sp)}function u(){for(let d=e,f=i.length;d<f;d++){let p=i[d];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:l,unshift:c,finish:u,sort:h}}function Y3(){let i=new WeakMap;function e(n,s){let r=i.get(n),a;return r===void 0?(a=new rp,i.set(n,[a])):s>=r.length?(a=new rp,r.push(a)):a=r[s],a}function t(){i=new WeakMap}return{get:e,dispose:t}}function $3(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new N,color:new Le};break;case"SpotLight":t={position:new N,direction:new N,color:new Le,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new N,color:new Le,distance:0,decay:0};break;case"HemisphereLight":t={direction:new N,skyColor:new Le,groundColor:new Le};break;case"RectAreaLight":t={color:new Le,position:new N,halfWidth:new N,halfHeight:new N};break}return i[e.id]=t,t}}}function K3(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new re};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new re};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new re,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var Z3=0;function J3(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function j3(i){let e=new $3,t=K3(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new N,r=new Ke,a=new Ke;function o(c){let h=0,u=0,d=0,f=0,p=0,y=0,g=0,x=0,S=0,A=0,_=0,T=0,v=0,m=0,w=0,E=0;c.sort(J3);for(let I=0,U=c.length;I<U;I++){let k=c[I],G=k.color,V=k.intensity,Y=k.distance,B=null;if(k.shadow&&k.shadow.map&&(k.shadow.map.texture.format===Ni?B=k.shadow.map.texture:B=k.shadow.map.depthTexture||k.shadow.map.texture),k.isAmbientLight)h+=G.r*V,u+=G.g*V,d+=G.b*V;else if(k.isSunLight){let J=e.get(k);if(J.color.copy(k.color).multiplyScalar(k.intensity),k.castShadow){let X=k.shadow,Q=t.get(k);Q.shadowIntensity=X.intensity,Q.shadowBias=X.bias,Q.shadowNormalBias=X.normalBias,Q.shadowRadius=X.radius,Q.shadowMapSize.copy(X.mapSize).multiply(X.getFrameExtents()),n.sunShadow[p]=Q,n.sunShadowMap[p]=B;let ce=X.getViewportCount();for(let Me=0;Me<ce;Me++)n.sunShadowMatrix[y+Me]=X.getMatrix(Me),n.sunShadowCascade[y+Me]=X._cascadeData[Me];y+=ce,p++}n.sun[f]=J,f++}else if(k.isDirectionalLight){let J=e.get(k);if(J.color.copy(k.color).multiplyScalar(k.intensity),k.castShadow){let X=k.shadow,Q=t.get(k);Q.shadowIntensity=X.intensity,Q.shadowBias=X.bias,Q.shadowNormalBias=X.normalBias,Q.shadowRadius=X.radius,Q.shadowMapSize=X.mapSize,n.directionalShadow[g]=Q,n.directionalShadowMap[g]=B,n.directionalShadowMatrix[g]=k.shadow.matrix,T++}n.directional[g]=J,g++}else if(k.isSpotLight){let J=e.get(k);J.position.setFromMatrixPosition(k.matrixWorld),J.color.copy(G).multiplyScalar(V),J.distance=Y,J.coneCos=Math.cos(k.angle),J.penumbraCos=Math.cos(k.angle*(1-k.penumbra)),J.decay=k.decay,n.spot[S]=J;let X=k.shadow;if(k.map&&(n.spotLightMap[w]=k.map,w++,X.updateMatrices(k),k.castShadow&&E++),n.spotLightMatrix[S]=X.matrix,k.castShadow){let Q=t.get(k);Q.shadowIntensity=X.intensity,Q.shadowBias=X.bias,Q.shadowNormalBias=X.normalBias,Q.shadowRadius=X.radius,Q.shadowMapSize=X.mapSize,n.spotShadow[S]=Q,n.spotShadowMap[S]=B,m++}S++}else if(k.isRectAreaLight){let J=e.get(k);J.color.copy(G).multiplyScalar(V),J.halfWidth.set(k.width*.5,0,0),J.halfHeight.set(0,k.height*.5,0),n.rectArea[A]=J,A++}else if(k.isPointLight){let J=e.get(k);if(J.color.copy(k.color).multiplyScalar(k.intensity),J.distance=k.distance,J.decay=k.decay,k.castShadow){let X=k.shadow,Q=t.get(k);Q.shadowIntensity=X.intensity,Q.shadowBias=X.bias,Q.shadowNormalBias=X.normalBias,Q.shadowRadius=X.radius,Q.shadowMapSize=X.mapSize,Q.shadowCameraNear=X.camera.near,Q.shadowCameraFar=X.camera.far,n.pointShadow[x]=Q,n.pointShadowMap[x]=B,n.pointShadowMatrix[x]=k.shadow.matrix,v++}n.point[x]=J,x++}else if(k.isHemisphereLight){let J=e.get(k);J.skyColor.copy(k.color).multiplyScalar(V),J.groundColor.copy(k.groundColor).multiplyScalar(V),n.hemi[_]=J,_++}}A>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Se.LTC_FLOAT_1,n.rectAreaLTC2=Se.LTC_FLOAT_2):(n.rectAreaLTC1=Se.LTC_HALF_1,n.rectAreaLTC2=Se.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=d;let R=n.hash;(R.sunLength!==f||R.directionalLength!==g||R.pointLength!==x||R.spotLength!==S||R.rectAreaLength!==A||R.hemiLength!==_||R.numSunShadows!==p||R.numDirectionalShadows!==T||R.numPointShadows!==v||R.numSpotShadows!==m||R.numSpotMaps!==w)&&(n.sun.length=f,n.directional.length=g,n.spot.length=S,n.rectArea.length=A,n.point.length=x,n.hemi.length=_,n.sunShadow.length=p,n.sunShadowMap.length=p,n.sunShadowMatrix.length=y,n.sunShadowCascade.length=y,n.directionalShadow.length=T,n.directionalShadowMap.length=T,n.directionalShadowMatrix.length=T,n.pointShadow.length=v,n.pointShadowMap.length=v,n.pointShadowMatrix.length=v,n.spotShadow.length=m,n.spotShadowMap.length=m,n.spotLightMatrix.length=m+w-E,n.spotLightMap.length=w,n.numSpotLightShadowsWithMaps=E,R.sunLength=f,R.directionalLength=g,R.pointLength=x,R.spotLength=S,R.rectAreaLength=A,R.hemiLength=_,R.numSunShadows=p,R.numDirectionalShadows=T,R.numPointShadows=v,R.numSpotShadows=m,R.numSpotMaps=w,n.version=Z3++)}function l(c,h){let u=0,d=0,f=0,p=0,y=0,g=0,x=h.matrixWorldInverse;for(let S=0,A=c.length;S<A;S++){let _=c[S];if(_.isSunLight){let T=n.sun[u];T.direction.setFromMatrixPosition(_.matrixWorld),T.direction.transformDirection(x),u++}else if(_.isDirectionalLight){let T=n.directional[d];T.direction.setFromMatrixPosition(_.matrixWorld),s.setFromMatrixPosition(_.target.matrixWorld),T.direction.sub(s),T.direction.transformDirection(x),d++}else if(_.isSpotLight){let T=n.spot[p];T.position.setFromMatrixPosition(_.matrixWorld),T.position.applyMatrix4(x),T.direction.setFromMatrixPosition(_.matrixWorld),s.setFromMatrixPosition(_.target.matrixWorld),T.direction.sub(s),T.direction.transformDirection(x),p++}else if(_.isRectAreaLight){let T=n.rectArea[y];T.position.setFromMatrixPosition(_.matrixWorld),T.position.applyMatrix4(x),a.identity(),r.copy(_.matrixWorld),r.premultiply(x),a.extractRotation(r),T.halfWidth.set(_.width*.5,0,0),T.halfHeight.set(0,_.height*.5,0),T.halfWidth.applyMatrix4(a),T.halfHeight.applyMatrix4(a),y++}else if(_.isPointLight){let T=n.point[f];T.position.setFromMatrixPosition(_.matrixWorld),T.position.applyMatrix4(x),f++}else if(_.isHemisphereLight){let T=n.hemi[g];T.direction.setFromMatrixPosition(_.matrixWorld),T.direction.transformDirection(x),g++}}}return{setup:o,setupView:l,state:n}}function ap(i){let e=new j3(i),t=[],n=[],s=[];function r(u){h.camera=u,t.length=0,n.length=0,s.length=0}function a(u){u.isLightProbeGrid?s.push(u):t.push(u)}function o(u){n.push(u)}function l(){e.setup(t),s.sort((u,d)=>u.priority-d.priority||u.id-d.id)}function c(u){e.setupView(t,u)}let h={lightsArray:t,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function Q3(i){let e=new WeakMap;function t(s,r=0){let a=e.get(s),o;return a===void 0?(o=new ap(i),e.set(s,[o])):r>=a.length?(o=new ap(i),a.push(o)):o=a[r],o}function n(){e=new WeakMap}return{get:t,dispose:n}}var e2=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,t2=`uniform sampler2D shadow_pass;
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
}`,n2=[new N(1,0,0),new N(-1,0,0),new N(0,1,0),new N(0,-1,0),new N(0,0,1),new N(0,0,-1)],i2=[new N(0,-1,0),new N(0,-1,0),new N(0,0,1),new N(0,0,-1),new N(0,-1,0),new N(0,-1,0)],op=new Ke,ba=new N,Bh=new N;function s2(i,e,t){let n=new zi,s=new re,r=new re,a=new dt,o=new Oo,l=new Bo,c={},h=t.maxTextureSize,u={[$n]:ln,[ln]:$n,[cn]:cn},d=new Xn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new re},radius:{value:4}},vertexShader:e2,fragmentShader:t2}),f=d.clone();f.defines.HORIZONTAL_PASS=1;let p=new kt;p.setAttribute("position",new Ft(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let y=new Pt(p,d),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=rs;let x=this.type;this.render=function(v,m,w){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||v.length===0)return;this.type===Jd&&(Ie("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=rs);let E=i.getRenderTarget(),R=i.getActiveCubeFace(),I=i.getActiveMipmapLevel(),U=i.state;U.setBlending(as),U.buffers.depth.getReversed()===!0?U.buffers.color.setClear(0,0,0,0):U.buffers.color.setClear(1,1,1,1),U.buffers.depth.setTest(!0),U.setScissorTest(!1);let k=x!==this.type;k&&m.traverse(function(G){G.material&&(Array.isArray(G.material)?G.material.forEach(V=>V.needsUpdate=!0):G.material.needsUpdate=!0)});for(let G=0,V=v.length;G<V;G++){let Y=v[G],B=Y.shadow;if(B===void 0){Ie("WebGLShadowMap:",Y,"has no shadow.");continue}if(B.autoUpdate===!1&&B.needsUpdate===!1)continue;s.copy(B.mapSize);let J=B.getFrameExtents();s.multiply(J),r.copy(B.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/J.x),s.x=r.x*J.x,B.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/J.y),s.y=r.y*J.y,B.mapSize.y=r.y));let X=i.state.buffers.depth.getReversed();if(B.camera._reversedDepth=X,B.map===null||k===!0){if(B.map!==null&&(B.map.depthTexture!==null&&(B.map.depthTexture.dispose(),B.map.depthTexture=null),B.map.dispose()),this.type===Zs){if(Y.isPointLight){Ie("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}B.map=new gn(s.x,s.y,{format:Ni,type:Dn,minFilter:Ht,magFilter:Ht,generateMipmaps:!1}),B.map.texture.name=Y.name+".shadowMap",B.map.depthTexture=new ui(s.x,s.y,Qt),B.map.depthTexture.name=Y.name+".shadowMapDepth",B.map.depthTexture.format=Hn,B.map.depthTexture.compareFunction=null,B.map.depthTexture.minFilter=bt,B.map.depthTexture.magFilter=bt}else Y.isPointLight?(B.map=new Ta(s.x),B.map.depthTexture=new Xr(s.x,Nn)):(B.map=new gn(s.x,s.y),B.map.depthTexture=new ui(s.x,s.y,Nn)),B.map.depthTexture.name=Y.name+".shadowMap",B.map.depthTexture.format=Hn,this.type===rs?(B.map.depthTexture.compareFunction=X?Sh:Mh,B.map.depthTexture.minFilter=Ht,B.map.depthTexture.magFilter=Ht):(B.map.depthTexture.compareFunction=null,B.map.depthTexture.minFilter=bt,B.map.depthTexture.magFilter=bt);B.camera.updateProjectionMatrix()}B.map.isWebGLCubeRenderTarget!==!0&&(B.map.width!==s.x||B.map.height!==s.y)&&B.map.setSize(s.x,s.y);let Q=B.map.isWebGLCubeRenderTarget?6:B.getViewportCount();Y.isPointLight!==!0&&B.updateMatrices(Y,w);let ce=(B.camera.layers.mask&4294967294)!==0?B.camera.layers:w.layers;for(let Me=0;Me<Q;Me++){let Ye=B.getCamera(Me);if(Y.isPointLight){let $=B.camera,xe=B.matrix,Te=Y.distance||$.far;Te!==$.far&&($.far=Te,$.updateProjectionMatrix()),ba.setFromMatrixPosition(Y.matrixWorld),$.position.copy(ba),Bh.copy($.position),Bh.add(n2[Me]),$.up.copy(i2[Me]),$.lookAt(Bh),$.updateMatrixWorld(),xe.makeTranslation(-ba.x,-ba.y,-ba.z),op.multiplyMatrices($.projectionMatrix,$.matrixWorldInverse),B._frustum.setFromProjectionMatrix(op,$.coordinateSystem,$.reversedDepth)}if(B.map.isWebGLCubeRenderTarget)i.setRenderTarget(B.map,Me),i.clear();else{Me===0&&(i.setRenderTarget(B.map),i.clear());let $=B.getViewport(Me);a.set(r.x*$.x,r.y*$.y,r.x*$.z,r.y*$.w),U.viewport(a)}n=B.getFrustum(Me),_(m,w,Ye,Y,ce,this.type)}B.isPointLightShadow!==!0&&this.type===Zs&&S(B,w),B.needsUpdate=!1}x=this.type,g.needsUpdate=!1,i.setRenderTarget(E,R,I)};function S(v,m){let w=e.update(y);d.defines.VSM_SAMPLES!==v.blurSamples&&(d.defines.VSM_SAMPLES=v.blurSamples,f.defines.VSM_SAMPLES=v.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),v.mapPass===null?v.mapPass=new gn(s.x,s.y,{format:Ni,type:Dn}):(v.mapPass.width!==v.map.width||v.mapPass.height!==v.map.height)&&v.mapPass.setSize(v.map.width,v.map.height),d.uniforms.shadow_pass.value=v.map.depthTexture,d.uniforms.resolution.value.set(v.map.width,v.map.height),d.uniforms.radius.value=v.radius,i.setRenderTarget(v.mapPass),i.clear(),i.renderBufferDirect(m,null,w,d,y,null),f.uniforms.shadow_pass.value=v.mapPass.texture,f.uniforms.resolution.value.set(v.map.width,v.map.height),f.uniforms.radius.value=v.radius,i.setRenderTarget(v.map),i.clear(),i.renderBufferDirect(m,null,w,f,y,null)}function A(v,m,w,E){let R=null,I=w.isPointLight===!0?v.customDistanceMaterial:v.customDepthMaterial;if(I!==void 0)R=I;else if(R=w.isPointLight===!0?l:o,i.localClippingEnabled&&m.clipShadows===!0&&Array.isArray(m.clippingPlanes)&&m.clippingPlanes.length!==0||m.displacementMap&&m.displacementScale!==0||m.alphaMap&&m.alphaTest>0||m.map&&m.alphaTest>0||m.alphaToCoverage===!0){let U=R.uuid,k=m.uuid,G=c[U];G===void 0&&(G={},c[U]=G);let V=G[k];V===void 0&&(V=R.clone(),G[k]=V,m.addEventListener("dispose",T)),R=V}if(R.visible=m.visible,R.wireframe=m.wireframe,E===Zs?R.side=m.shadowSide!==null?m.shadowSide:m.side:R.side=m.shadowSide!==null?m.shadowSide:u[m.side],R.alphaMap=m.alphaMap,R.alphaTest=m.alphaToCoverage===!0?.5:m.alphaTest,R.map=m.map,R.clipShadows=m.clipShadows,R.clippingPlanes=m.clippingPlanes,R.clipIntersection=m.clipIntersection,R.displacementMap=m.displacementMap,R.displacementScale=m.displacementScale,R.displacementBias=m.displacementBias,R.wireframeLinewidth=m.wireframeLinewidth,R.linewidth=m.linewidth,w.isPointLight===!0&&R.isMeshDistanceMaterial===!0){let U=i.properties.get(R);U.light=w}return R}function _(v,m,w,E,R,I){if(v.visible===!1)return;if(v.layers.test(R)&&(v.isMesh||v.isLine||v.isPoints)&&(v.castShadow||v.receiveShadow&&I===Zs)&&(!v.frustumCulled||v.intersectsFrustum(n))){v.modelViewMatrix.multiplyMatrices(w.matrixWorldInverse,v.matrixWorld);let G=e.update(v),V=v.material;if(Array.isArray(V)){let Y=G.groups;for(let B=0,J=Y.length;B<J;B++){let X=Y[B],Q=V[X.materialIndex];if(Q&&Q.visible){let ce=A(v,Q,E,I);v.onBeforeShadow(i,v,m,w,G,ce,X),i.renderBufferDirect(w,null,G,ce,v,X),v.onAfterShadow(i,v,m,w,G,ce,X)}}}else if(V.visible){let Y=A(v,V,E,I);v.onBeforeShadow(i,v,m,w,G,Y,null),i.renderBufferDirect(w,null,G,Y,v,null),v.onAfterShadow(i,v,m,w,G,Y,null)}}let k=v.children;for(let G=0,V=k.length;G<V;G++)_(k[G],m,w,E,R,I)}function T(v){v.target.removeEventListener("dispose",T);for(let w in c){let E=c[w],R=v.target.uuid;R in E&&(E[R].dispose(),delete E[R])}}}function r2(i,e){function t(){let z=!1,q=new dt,ne=null,se=new dt(0,0,0,0);return{setMask:function(ge){ne!==ge&&!z&&(i.colorMask(ge,ge,ge,ge),ne=ge)},setLocked:function(ge){z=ge},setClear:function(ge,ye,Ve,ie,Ze){Ze===!0&&(ge*=ie,ye*=ie,Ve*=ie),q.set(ge,ye,Ve,ie),se.equals(q)===!1&&(i.clearColor(ge,ye,Ve,ie),se.copy(q))},reset:function(){z=!1,ne=null,se.set(-1,0,0,0)}}}function n(){let z=!1,q=!1,ne=null,se=null,ge=null;return{setReversed:function(ye){if(q!==ye){let Ve=e.get("EXT_clip_control");ye?Ve.clipControlEXT(Ve.LOWER_LEFT_EXT,Ve.ZERO_TO_ONE_EXT):Ve.clipControlEXT(Ve.LOWER_LEFT_EXT,Ve.NEGATIVE_ONE_TO_ONE_EXT),q=ye;let ie=ge;ge=null,this.setClear(ie)}},getReversed:function(){return q},setTest:function(ye){ye?_e(i.DEPTH_TEST):De(i.DEPTH_TEST)},setMask:function(ye){ne!==ye&&!z&&(i.depthMask(ye),ne=ye)},setFunc:function(ye){if(q&&(ye=kf[ye]),se!==ye){switch(ye){case _o:i.depthFunc(i.NEVER);break;case yo:i.depthFunc(i.ALWAYS);break;case vo:i.depthFunc(i.LESS);break;case Cs:i.depthFunc(i.LEQUAL);break;case Mo:i.depthFunc(i.EQUAL);break;case So:i.depthFunc(i.GEQUAL);break;case bo:i.depthFunc(i.GREATER);break;case wo:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}se=ye}},setLocked:function(ye){z=ye},setClear:function(ye){ge!==ye&&(ge=ye,q&&(ye=1-ye),i.clearDepth(ye))},reset:function(){z=!1,ne=null,se=null,ge=null,q=!1}}}function s(){let z=!1,q=null,ne=null,se=null,ge=null,ye=null,Ve=null,ie=null,Ze=null;return{setTest:function(ze){z||(ze?_e(i.STENCIL_TEST):De(i.STENCIL_TEST))},setMask:function(ze){q!==ze&&!z&&(i.stencilMask(ze),q=ze)},setFunc:function(ze,ve,Qe){(ne!==ze||se!==ve||ge!==Qe)&&(i.stencilFunc(ze,ve,Qe),ne=ze,se=ve,ge=Qe)},setOp:function(ze,ve,Qe){(ye!==ze||Ve!==ve||ie!==Qe)&&(i.stencilOp(ze,ve,Qe),ye=ze,Ve=ve,ie=Qe)},setLocked:function(ze){z=ze},setClear:function(ze){Ze!==ze&&(i.clearStencil(ze),Ze=ze)},reset:function(){z=!1,q=null,ne=null,se=null,ge=null,ye=null,Ve=null,ie=null,Ze=null}}}let r=new t,a=new n,o=new s,l={},c=new WeakMap,h={},u={},d={},f=new WeakMap,p=[],y=null,g=!1,x=null,S=null,A=null,_=null,T=null,v=null,m=null,w=new Le(0,0,0),E=0,R=!1,I=null,U=null,k=null,G=null,V=null,Y=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),B=!1,J=0,X=i.getParameter(i.VERSION);X.indexOf("WebGL")!==-1?(J=parseFloat(/^WebGL (\d)/.exec(X)[1]),B=J>=1):X.indexOf("OpenGL ES")!==-1&&(J=parseFloat(/^OpenGL ES (\d)/.exec(X)[1]),B=J>=2);let Q=null,ce={},Me=i.getParameter(i.SCISSOR_BOX),Ye=i.getParameter(i.VIEWPORT),$=new dt().fromArray(Me),xe=new dt().fromArray(Ye);function Te(z,q,ne,se){let ge=new Uint8Array(4),ye=i.createTexture();i.bindTexture(z,ye),i.texParameteri(z,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(z,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Ve=0;Ve<ne;Ve++)z===i.TEXTURE_3D||z===i.TEXTURE_2D_ARRAY?i.texImage3D(q,0,i.RGBA,1,1,se,0,i.RGBA,i.UNSIGNED_BYTE,ge):i.texImage2D(q+Ve,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,ge);return ye}let Ne={};Ne[i.TEXTURE_2D]=Te(i.TEXTURE_2D,i.TEXTURE_2D,1),Ne[i.TEXTURE_CUBE_MAP]=Te(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Ne[i.TEXTURE_2D_ARRAY]=Te(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Ne[i.TEXTURE_3D]=Te(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),_e(i.DEPTH_TEST),a.setFunc(Cs),me(!1),$e(eh),_e(i.CULL_FACE),ae(as);function _e(z){h[z]!==!0&&(i.enable(z),h[z]=!0)}function De(z){h[z]!==!1&&(i.disable(z),h[z]=!1)}function Tt(z,q){return z===i.FRAMEBUFFER?d[i.DRAW_FRAMEBUFFER]===q&&d[i.READ_FRAMEBUFFER]===q?!1:(i.bindFramebuffer(i.FRAMEBUFFER,q),d[i.DRAW_FRAMEBUFFER]=q,d[i.READ_FRAMEBUFFER]=q,!0):d[z]===q?!1:(i.bindFramebuffer(z,q),d[z]=q,!0)}function Oe(z){return z===i.FRAMEBUFFER&&(z=i.DRAW_FRAMEBUFFER),d[z]||null}function nt(z,q){let ne=p,se=!1;if(z){ne=f.get(q),ne===void 0&&(ne=[],f.set(q,ne));let ge=z.textures;if(ne.length!==ge.length||ne[0]!==i.COLOR_ATTACHMENT0){for(let ye=0,Ve=ge.length;ye<Ve;ye++)ne[ye]=i.COLOR_ATTACHMENT0+ye;ne.length=ge.length,se=!0}}else ne[0]!==i.BACK&&(ne[0]=i.BACK,se=!0);se&&i.drawBuffers(ne)}function ht(z){return y!==z?(i.useProgram(z),y=z,!0):!1}let ee={[os]:i.FUNC_ADD,[Qd]:i.FUNC_SUBTRACT,[ef]:i.FUNC_REVERSE_SUBTRACT};ee[tf]=i.MIN,ee[nf]=i.MAX;let he={[sf]:i.ZERO,[rf]:i.ONE,[af]:i.SRC_COLOR,[sh]:i.SRC_ALPHA,[df]:i.SRC_ALPHA_SATURATE,[hf]:i.DST_COLOR,[lf]:i.DST_ALPHA,[of]:i.ONE_MINUS_SRC_COLOR,[rh]:i.ONE_MINUS_SRC_ALPHA,[uf]:i.ONE_MINUS_DST_COLOR,[cf]:i.ONE_MINUS_DST_ALPHA,[ff]:i.CONSTANT_COLOR,[pf]:i.ONE_MINUS_CONSTANT_COLOR,[mf]:i.CONSTANT_ALPHA,[gf]:i.ONE_MINUS_CONSTANT_ALPHA};function ae(z,q,ne,se,ge,ye,Ve,ie,Ze,ze){if(z===as){g===!0&&(De(i.BLEND),g=!1);return}if(g===!1&&(_e(i.BLEND),g=!0),z!==jd){if(z!==x||ze!==R){if((S!==os||T!==os)&&(i.blendEquation(i.FUNC_ADD),S=os,T=os),ze)switch(z){case Js:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case th:i.blendFunc(i.ONE,i.ONE);break;case nh:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case ih:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:Ge("WebGLState: Invalid blending: ",z);break}else switch(z){case Js:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case th:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case nh:Ge("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case ih:Ge("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Ge("WebGLState: Invalid blending: ",z);break}A=null,_=null,v=null,m=null,w.set(0,0,0),E=0,x=z,R=ze}return}ge=ge||q,ye=ye||ne,Ve=Ve||se,(q!==S||ge!==T)&&(i.blendEquationSeparate(ee[q],ee[ge]),S=q,T=ge),(ne!==A||se!==_||ye!==v||Ve!==m)&&(i.blendFuncSeparate(he[ne],he[se],he[ye],he[Ve]),A=ne,_=se,v=ye,m=Ve),(ie.equals(w)===!1||Ze!==E)&&(i.blendColor(ie.r,ie.g,ie.b,Ze),w.copy(ie),E=Ze),x=z,R=!1}function we(z,q){z.side===cn?De(i.CULL_FACE):_e(i.CULL_FACE);let ne=z.side===ln;q&&(ne=!ne),me(ne),z.blending===Js&&z.transparent===!1?ae(as):ae(z.blending,z.blendEquation,z.blendSrc,z.blendDst,z.blendEquationAlpha,z.blendSrcAlpha,z.blendDstAlpha,z.blendColor,z.blendAlpha,z.premultipliedAlpha),a.setFunc(z.depthFunc),a.setTest(z.depthTest),a.setMask(z.depthWrite),r.setMask(z.colorWrite);let se=z.stencilWrite;o.setTest(se),se&&(o.setMask(z.stencilWriteMask),o.setFunc(z.stencilFunc,z.stencilRef,z.stencilFuncMask),o.setOp(z.stencilFail,z.stencilZFail,z.stencilZPass)),rt(z.polygonOffset,z.polygonOffsetFactor,z.polygonOffsetUnits),z.alphaToCoverage===!0?_e(i.SAMPLE_ALPHA_TO_COVERAGE):De(i.SAMPLE_ALPHA_TO_COVERAGE)}function me(z){I!==z&&(z?i.frontFace(i.CW):i.frontFace(i.CCW),I=z)}function $e(z){z!==Kd?(_e(i.CULL_FACE),z!==U&&(z===eh?i.cullFace(i.BACK):z===Zd?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):De(i.CULL_FACE),U=z}function ke(z){z!==k&&(B&&i.lineWidth(z),k=z)}function rt(z,q,ne){z?(_e(i.POLYGON_OFFSET_FILL),(G!==q||V!==ne)&&(G=q,V=ne,a.getReversed()&&(q=-q,ne=-ne),i.polygonOffset(q,ne))):De(i.POLYGON_OFFSET_FILL)}function lt(z){z?_e(i.SCISSOR_TEST):De(i.SCISSOR_TEST)}function ft(z){z===void 0&&(z=i.TEXTURE0+Y-1),Q!==z&&(i.activeTexture(z),Q=z)}function L(z,q,ne){ne===void 0&&(Q===null?ne=i.TEXTURE0+Y-1:ne=Q);let se=ce[ne];se===void 0&&(se={type:void 0,texture:void 0},ce[ne]=se),(se.type!==z||se.texture!==q)&&(Q!==ne&&(i.activeTexture(ne),Q=ne),i.bindTexture(z,q||Ne[z]),se.type=z,se.texture=q)}function Nt(){let z=ce[Q];z!==void 0&&z.type!==void 0&&(i.bindTexture(z.type,null),z.type=void 0,z.texture=void 0)}function at(){try{i.compressedTexImage2D(...arguments)}catch(z){Ge("WebGLState:",z)}}function _t(){try{i.compressedTexImage3D(...arguments)}catch(z){Ge("WebGLState:",z)}}function oe(){try{i.texSubImage2D(...arguments)}catch(z){Ge("WebGLState:",z)}}function Ct(){try{i.texSubImage3D(...arguments)}catch(z){Ge("WebGLState:",z)}}function Be(){try{i.compressedTexSubImage2D(...arguments)}catch(z){Ge("WebGLState:",z)}}function Xe(){try{i.compressedTexSubImage3D(...arguments)}catch(z){Ge("WebGLState:",z)}}function C(){try{i.texStorage2D(...arguments)}catch(z){Ge("WebGLState:",z)}}function M(){try{i.texStorage3D(...arguments)}catch(z){Ge("WebGLState:",z)}}function F(){try{i.texImage2D(...arguments)}catch(z){Ge("WebGLState:",z)}}function te(){try{i.texImage3D(...arguments)}catch(z){Ge("WebGLState:",z)}}function j(z){return u[z]!==void 0?u[z]:i.getParameter(z)}function le(z,q){u[z]!==q&&(i.pixelStorei(z,q),u[z]=q)}function de(z){$.equals(z)===!1&&(i.scissor(z.x,z.y,z.z,z.w),$.copy(z))}function K(z){xe.equals(z)===!1&&(i.viewport(z.x,z.y,z.z,z.w),xe.copy(z))}function Z(z,q){let ne=c.get(q);ne===void 0&&(ne=new WeakMap,c.set(q,ne));let se=ne.get(z);se===void 0&&(se=i.getUniformBlockIndex(q,z.name),i.uniformBlockBinding(q,se,se),ne.set(z,se))}function ue(z,q,ne){let ge=c.get(q).get(z);l[ge]!==ne&&(i.bindBufferBase(i.UNIFORM_BUFFER,ge,ne),l[ge]=ne)}function Ae(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),h={},u={},Q=null,ce={},d={},l={},f=new WeakMap,p=[],y=null,g=!1,x=null,S=null,A=null,_=null,T=null,v=null,m=null,w=new Le(0,0,0),E=0,R=!1,I=null,U=null,k=null,G=null,V=null,$.set(0,0,i.canvas.width,i.canvas.height),xe.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:_e,disable:De,bindFramebuffer:Tt,getBoundFramebuffer:Oe,drawBuffers:nt,useProgram:ht,setBlending:ae,setMaterial:we,setFlipSided:me,setCullFace:$e,setLineWidth:ke,setPolygonOffset:rt,setScissorTest:lt,activeTexture:ft,bindTexture:L,unbindTexture:Nt,compressedTexImage2D:at,compressedTexImage3D:_t,texImage2D:F,texImage3D:te,pixelStorei:le,getParameter:j,updateUBOMapping:Z,uniformBlockBinding:ue,texStorage2D:C,texStorage3D:M,texSubImage2D:oe,texSubImage3D:Ct,compressedTexSubImage2D:Be,compressedTexSubImage3D:Xe,scissor:de,viewport:K,reset:Ae}}function a2(i,e,t,n,s,r,a){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new re,h=new WeakMap,u=new Set,d,f=new WeakMap,p=new Set,y=new FinalizationRegistry(C=>p.delete(C)),g=!1;try{g=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function x(C,M){return g?new OffscreenCanvas(C,M):ks("canvas")}function S(C,M,F){let te=1,j=Xe(C);if((j.width>F||j.height>F)&&(te=F/Math.max(j.width,j.height)),te<1)if(typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&C instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&C instanceof ImageBitmap||typeof VideoFrame<"u"&&C instanceof VideoFrame){let le=Math.floor(te*j.width),de=Math.floor(te*j.height);d===void 0&&(d=x(le,de));let K=M?x(le,de):d;return K.width=le,K.height=de,K.getContext("2d").drawImage(C,0,0,le,de),Ie("WebGLRenderer: Texture has been resized from ("+j.width+"x"+j.height+") to ("+le+"x"+de+")."),K}else return"data"in C&&Ie("WebGLRenderer: Image in DataTexture is too big ("+j.width+"x"+j.height+")."),C;return C}function A(C){return C.type===Qt&&(e.has("OES_texture_float_linear")===!1||e.has("EXT_color_buffer_float")===!1)?!1:C.generateMipmaps}function _(C){i.generateMipmap(C)}function T(C){return C.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:C.isWebGL3DRenderTarget?i.TEXTURE_3D:C.isWebGLArrayRenderTarget||C.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function v(C,M,F,te,j,le=!1){if(C!==null){if(i[C]!==void 0)return i[C];Ie("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+C+"'")}let de;te&&(de=e.get("EXT_texture_norm16"),de||Ie("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let K=M;if(M===i.RED&&(F===i.FLOAT&&(K=i.R32F),F===i.HALF_FLOAT&&(K=i.R16F),F===i.UNSIGNED_BYTE&&(K=i.R8),F===i.UNSIGNED_SHORT&&de&&(K=de.R16_EXT),F===i.SHORT&&de&&(K=de.R16_SNORM_EXT)),M===i.RED_INTEGER&&(F===i.UNSIGNED_BYTE&&(K=i.R8UI),F===i.UNSIGNED_SHORT&&(K=i.R16UI),F===i.UNSIGNED_INT&&(K=i.R32UI),F===i.BYTE&&(K=i.R8I),F===i.SHORT&&(K=i.R16I),F===i.INT&&(K=i.R32I)),M===i.RG&&(F===i.FLOAT&&(K=i.RG32F),F===i.HALF_FLOAT&&(K=i.RG16F),F===i.UNSIGNED_BYTE&&(K=i.RG8),F===i.UNSIGNED_SHORT&&de&&(K=de.RG16_EXT),F===i.SHORT&&de&&(K=de.RG16_SNORM_EXT)),M===i.RG_INTEGER&&(F===i.UNSIGNED_BYTE&&(K=i.RG8UI),F===i.UNSIGNED_SHORT&&(K=i.RG16UI),F===i.UNSIGNED_INT&&(K=i.RG32UI),F===i.BYTE&&(K=i.RG8I),F===i.SHORT&&(K=i.RG16I),F===i.INT&&(K=i.RG32I)),M===i.RGB_INTEGER&&(F===i.UNSIGNED_BYTE&&(K=i.RGB8UI),F===i.UNSIGNED_SHORT&&(K=i.RGB16UI),F===i.UNSIGNED_INT&&(K=i.RGB32UI),F===i.BYTE&&(K=i.RGB8I),F===i.SHORT&&(K=i.RGB16I),F===i.INT&&(K=i.RGB32I)),M===i.RGBA_INTEGER&&(F===i.UNSIGNED_BYTE&&(K=i.RGBA8UI),F===i.UNSIGNED_SHORT&&(K=i.RGBA16UI),F===i.UNSIGNED_INT&&(K=i.RGBA32UI),F===i.BYTE&&(K=i.RGBA8I),F===i.SHORT&&(K=i.RGBA16I),F===i.INT&&(K=i.RGBA32I)),M===i.RGB&&(F===i.UNSIGNED_SHORT&&de&&(K=de.RGB16_EXT),F===i.SHORT&&de&&(K=de.RGB16_SNORM_EXT),F===i.UNSIGNED_INT_5_9_9_9_REV&&(K=i.RGB9_E5),F===i.UNSIGNED_INT_10F_11F_11F_REV&&(K=i.R11F_G11F_B10F)),M===i.RGBA){let Z=le?kr:it.getTransfer(j);F===i.FLOAT&&(K=i.RGBA32F),F===i.HALF_FLOAT&&(K=i.RGBA16F),F===i.UNSIGNED_BYTE&&(K=Z===gt?i.SRGB8_ALPHA8:i.RGBA8),F===i.UNSIGNED_SHORT&&de&&(K=de.RGBA16_EXT),F===i.SHORT&&de&&(K=de.RGBA16_SNORM_EXT),F===i.UNSIGNED_SHORT_4_4_4_4&&(K=i.RGBA4),F===i.UNSIGNED_SHORT_5_5_5_1&&(K=i.RGB5_A1)}return(K===i.R16F||K===i.R32F||K===i.RG16F||K===i.RG32F||K===i.RGBA16F||K===i.RGBA32F)&&e.get("EXT_color_buffer_float"),K}function m(C,M){let F;return C?M===null||M===Nn||M===ls?F=i.DEPTH24_STENCIL8:M===Qt?F=i.DEPTH32F_STENCIL8:M===Qs&&(F=i.DEPTH24_STENCIL8,Ie("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):M===null||M===Nn||M===ls?F=i.DEPTH_COMPONENT24:M===Qt?F=i.DEPTH_COMPONENT32F:M===Qs&&(F=i.DEPTH_COMPONENT16),F}function w(C,M){return A(C)===!0||C.isFramebufferTexture&&C.minFilter!==bt&&C.minFilter!==Ht?Math.log2(Math.max(M.width,M.height))+1:C.mipmaps.length>0?C.mipmaps.length:C.isCompressedTexture&&Array.isArray(C.image)?M.mipmaps.length:1}function E(C){let M=new WeakRef(C);n.get(C).__ref=M,p.add(M),y.register(C,M,M)}function R(C){let M=n.get(C).__ref;M!==void 0&&(p.delete(M),y.unregister(M))}function I(C){k(C.target)}function U(C){G(C.target)}function k(C){C.removeEventListener("dispose",I),R(C),Y(C),C.isVideoTexture&&h.delete(C),C.isHTMLTexture&&u.delete(C)}function G(C){C.removeEventListener("dispose",U),R(C),J(C)}function V(){for(let C of p){let M=C.deref();M!==void 0&&(M.isRenderTarget===!0?G(M):k(M))}p.clear(),u.clear()}function Y(C){let M=n.get(C);if(M.__webglInit===void 0)return;let F=C.source,te=f.get(F);if(te){let j=te[M.__cacheKey];j.usedTimes--,j.usedTimes===0&&B(C),Object.keys(te).length===0&&f.delete(F)}n.remove(C)}function B(C){let M=n.get(C);i.deleteTexture(M.__webglTexture);let F=C.source,te=f.get(F);delete te[M.__cacheKey],a.memory.textures--}function J(C){let M=n.get(C);M.__depthDisposeCallback&&M.__depthDisposeCallback();let F=C.depthTexture;if(F&&F.renderTarget===C&&k(F),C.isWebGLCubeRenderTarget)for(let j=0;j<6;j++){if(Array.isArray(M.__webglFramebuffer[j]))for(let le=0;le<M.__webglFramebuffer[j].length;le++)i.deleteFramebuffer(M.__webglFramebuffer[j][le]);else i.deleteFramebuffer(M.__webglFramebuffer[j]);M.__webglDepthbuffer&&i.deleteRenderbuffer(M.__webglDepthbuffer[j])}else{if(Array.isArray(M.__webglFramebuffer))for(let j=0;j<M.__webglFramebuffer.length;j++)i.deleteFramebuffer(M.__webglFramebuffer[j]);else i.deleteFramebuffer(M.__webglFramebuffer);if(M.__webglDepthbuffer&&i.deleteRenderbuffer(M.__webglDepthbuffer),M.__webglMultisampledFramebuffer&&i.deleteFramebuffer(M.__webglMultisampledFramebuffer),M.__webglColorRenderbuffer)for(let j=0;j<M.__webglColorRenderbuffer.length;j++)M.__webglColorRenderbuffer[j]&&i.deleteRenderbuffer(M.__webglColorRenderbuffer[j]);M.__webglDepthRenderbuffer&&i.deleteRenderbuffer(M.__webglDepthRenderbuffer)}let te=C.textures;for(let j=0,le=te.length;j<le;j++){let de=n.get(te[j]);de.__webglTexture&&(i.deleteTexture(de.__webglTexture),a.memory.textures--),n.remove(te[j])}n.remove(C)}let X=0;function Q(){X=0}function ce(){return X}function Me(C){X=C}function Ye(){let C=X;return C>=s.maxTextures&&Ie("WebGLTextures: Trying to use "+(C+1)+" texture units while this GPU supports only "+s.maxTextures),X+=1,C}function $(C){let M=[];return M.push(C.wrapS),M.push(C.wrapT),M.push(C.wrapR||0),M.push(C.magFilter),M.push(C.minFilter),M.push(C.anisotropy),M.push(C.internalFormat),M.push(C.format),M.push(C.type),M.push(C.generateMipmaps),M.push(C.mipmapsAutoUpdate),M.push(C.premultiplyAlpha),M.push(C.flipY),M.push(C.unpackAlignment),M.push(C.colorSpace),M.join()}function xe(C,M){let F=n.get(C);if(C.isVideoTexture&&Ct(C),C.isRenderTargetTexture===!1&&C.isExternalTexture!==!0&&C.version>0&&F.__version!==C.version){let te=C.image;if(te===null)Ie("WebGLRenderer: Texture marked for update but no image data found.");else if(te.complete===!1)Ie("WebGLRenderer: Texture marked for update but image is incomplete");else{ae(F,C,M);return}}else C.isExternalTexture&&(F.__webglTexture=C.sourceTexture?C.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,F.__webglTexture,i.TEXTURE0+M)}function Te(C,M){let F=n.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&F.__version!==C.version){ae(F,C,M);return}else C.isExternalTexture&&(F.__webglTexture=C.sourceTexture?C.sourceTexture:null);t.bindTexture(i.TEXTURE_2D_ARRAY,F.__webglTexture,i.TEXTURE0+M)}function Ne(C,M){let F=n.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&F.__version!==C.version){ae(F,C,M);return}t.bindTexture(i.TEXTURE_3D,F.__webglTexture,i.TEXTURE0+M)}function _e(C,M){let F=n.get(C);if(C.version>0&&F.__version!==C.version){we(F,C,M);return}t.bindTexture(i.TEXTURE_CUBE_MAP,F.__webglTexture,i.TEXTURE0+M)}let De={[Ci]:i.REPEAT,[Mn]:i.CLAMP_TO_EDGE,[zs]:i.MIRRORED_REPEAT},Tt={[bt]:i.NEAREST,[js]:i.NEAREST_MIPMAP_NEAREST,[fa]:i.NEAREST_MIPMAP_LINEAR,[Ht]:i.LINEAR,[Jo]:i.LINEAR_MIPMAP_NEAREST,[Kn]:i.LINEAR_MIPMAP_LINEAR},Oe={[wf]:i.NEVER,[bh]:i.ALWAYS,[Tf]:i.LESS,[Mh]:i.LEQUAL,[Af]:i.EQUAL,[Sh]:i.GEQUAL,[Ef]:i.GREATER,[Rf]:i.NOTEQUAL};function nt(C,M){let F=M.magFilter,te=M.minFilter;if(M.type===Qt&&M.format!==Hn&&M.format!==Zn&&e.has("OES_texture_float_linear")===!1&&((F!==bt||te!==bt&&te!==js)&&bn("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),F=bt,te=te!==bt&&te!==Ht&&M.mipmaps.length>0?js:bt),i.texParameteri(C,i.TEXTURE_WRAP_S,De[M.wrapS]),i.texParameteri(C,i.TEXTURE_WRAP_T,De[M.wrapT]),(C===i.TEXTURE_3D||C===i.TEXTURE_2D_ARRAY)&&i.texParameteri(C,i.TEXTURE_WRAP_R,De[M.wrapR]),i.texParameteri(C,i.TEXTURE_MAG_FILTER,Tt[F]),i.texParameteri(C,i.TEXTURE_MIN_FILTER,Tt[te]),M.compareFunction&&(i.texParameteri(C,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(C,i.TEXTURE_COMPARE_FUNC,Oe[M.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(M.magFilter===bt||M.minFilter!==fa&&M.minFilter!==Kn||M.type===Qt&&e.has("OES_texture_float_linear")===!1)return;if(M.anisotropy>1||n.get(M).__currentAnisotropy){let j=e.get("EXT_texture_filter_anisotropic");i.texParameterf(C,j.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(M.anisotropy,s.getMaxAnisotropy())),n.get(M).__currentAnisotropy=M.anisotropy}}}function ht(C,M){let F=!1;C.__webglInit===void 0&&(C.__webglInit=!0,M.addEventListener("dispose",I),E(M));let te=M.source,j=f.get(te);j===void 0&&(j={},f.set(te,j));let le=$(M);if(le!==C.__cacheKey){j[le]===void 0&&(j[le]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,F=!0),j[le].usedTimes++;let de=j[C.__cacheKey];de!==void 0&&(j[C.__cacheKey].usedTimes--,de.usedTimes===0&&B(M)),C.__cacheKey=le,C.__webglTexture=j[le].texture}return F}function ee(C,M,F){return Math.floor(Math.floor(C/F)/M)}function he(C,M,F,te){let le=C.updateRanges;if(le.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,M.width,M.height,F,te,M.data);else{le.sort((Ae,z)=>Ae.start-z.start);let de=0;for(let Ae=1;Ae<le.length;Ae++){let z=le[de],q=le[Ae],ne=z.start+z.count,se=ee(q.start,M.width,4),ge=ee(z.start,M.width,4);q.start<=ne+1&&se===ge&&ee(q.start+q.count-1,M.width,4)===se?z.count=Math.max(z.count,q.start+q.count-z.start):(++de,le[de]=q)}le.length=de+1;let K=t.getParameter(i.UNPACK_ROW_LENGTH),Z=t.getParameter(i.UNPACK_SKIP_PIXELS),ue=t.getParameter(i.UNPACK_SKIP_ROWS);t.pixelStorei(i.UNPACK_ROW_LENGTH,M.width);for(let Ae=0,z=le.length;Ae<z;Ae++){let q=le[Ae],ne=Math.floor(q.start/4),se=Math.ceil(q.count/4),ge=ne%M.width,ye=Math.floor(ne/M.width),Ve=se,ie=1;t.pixelStorei(i.UNPACK_SKIP_PIXELS,ge),t.pixelStorei(i.UNPACK_SKIP_ROWS,ye),t.texSubImage2D(i.TEXTURE_2D,0,ge,ye,Ve,ie,F,te,M.data)}C.clearUpdateRanges(),t.pixelStorei(i.UNPACK_ROW_LENGTH,K),t.pixelStorei(i.UNPACK_SKIP_PIXELS,Z),t.pixelStorei(i.UNPACK_SKIP_ROWS,ue)}}function ae(C,M,F){let te=i.TEXTURE_2D;(M.isDataArrayTexture||M.isCompressedArrayTexture)&&(te=i.TEXTURE_2D_ARRAY),M.isData3DTexture&&(te=i.TEXTURE_3D);let j=ht(C,M),le=M.source;t.bindTexture(te,C.__webglTexture,i.TEXTURE0+F);let de=n.get(le);if(le.version!==de.__version||j===!0){if(t.activeTexture(i.TEXTURE0+F),(typeof ImageBitmap<"u"&&M.image instanceof ImageBitmap)===!1){let ie=it.getPrimaries(it.workingColorSpace),Ze=M.colorSpace===vi?null:it.getPrimaries(M.colorSpace),ze=M.colorSpace===vi||ie===Ze?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,M.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,ze)}t.pixelStorei(i.UNPACK_ALIGNMENT,M.unpackAlignment);let Z=S(M.image,!1,s.maxTextureSize);Z=Be(M,Z);let ue=r.convert(M.format,M.colorSpace),Ae=r.convert(M.type),z=v(M.internalFormat,ue,Ae,M.normalized,M.colorSpace,M.isVideoTexture);nt(te,M);let q,ne=M.mipmaps,se=M.isVideoTexture!==!0,ge=de.__version===void 0||j===!0,ye=le.dataReady,Ve=w(M,Z);if(M.isDepthTexture)z=m(M.format===Zn,M.type),ge&&(se?t.texStorage2D(i.TEXTURE_2D,1,z,Z.width,Z.height):t.texImage2D(i.TEXTURE_2D,0,z,Z.width,Z.height,0,ue,Ae,null));else if(M.isDataTexture)if(ne.length>0){se&&ge&&t.texStorage2D(i.TEXTURE_2D,Ve,z,ne[0].width,ne[0].height);for(let ie=0,Ze=ne.length;ie<Ze;ie++)q=ne[ie],se?ye&&t.texSubImage2D(i.TEXTURE_2D,ie,0,0,q.width,q.height,ue,Ae,q.data):t.texImage2D(i.TEXTURE_2D,ie,z,q.width,q.height,0,ue,Ae,q.data);M.generateMipmaps=!1}else se?(ge&&t.texStorage2D(i.TEXTURE_2D,Ve,z,Z.width,Z.height),ye&&he(M,Z,ue,Ae)):t.texImage2D(i.TEXTURE_2D,0,z,Z.width,Z.height,0,ue,Ae,Z.data);else if(M.isCompressedTexture)if(M.isCompressedArrayTexture){se&&ge&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Ve,z,ne[0].width,ne[0].height,Z.depth);for(let ie=0,Ze=ne.length;ie<Ze;ie++)if(q=ne[ie],M.format!==An)if(ue!==null)if(se){if(ye)if(M.layerUpdates.size>0){let ze=Ph(q.width,q.height,M.format,M.type);for(let ve of M.layerUpdates){let Qe=q.data.subarray(ve*ze/q.data.BYTES_PER_ELEMENT,(ve+1)*ze/q.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ie,0,0,ve,q.width,q.height,1,ue,Qe)}}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ie,0,0,0,q.width,q.height,Z.depth,ue,q.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,ie,z,q.width,q.height,Z.depth,0,q.data,0,0);else Ie("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else se?ye&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,ie,0,0,0,q.width,q.height,Z.depth,ue,Ae,q.data):t.texImage3D(i.TEXTURE_2D_ARRAY,ie,z,q.width,q.height,Z.depth,0,ue,Ae,q.data);M.layerUpdates.size>0&&M.clearLayerUpdates()}else{se&&ge&&t.texStorage2D(i.TEXTURE_2D,Ve,z,ne[0].width,ne[0].height);for(let ie=0,Ze=ne.length;ie<Ze;ie++)q=ne[ie],M.format!==An?ue!==null?se?ye&&t.compressedTexSubImage2D(i.TEXTURE_2D,ie,0,0,q.width,q.height,ue,q.data):t.compressedTexImage2D(i.TEXTURE_2D,ie,z,q.width,q.height,0,q.data):Ie("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):se?ye&&t.texSubImage2D(i.TEXTURE_2D,ie,0,0,q.width,q.height,ue,Ae,q.data):t.texImage2D(i.TEXTURE_2D,ie,z,q.width,q.height,0,ue,Ae,q.data)}else if(M.isDataArrayTexture)if(se){if(ge&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Ve,z,Z.width,Z.height,Z.depth),ye)if(M.layerUpdates.size>0){let ie=Ph(Z.width,Z.height,M.format,M.type);for(let Ze of M.layerUpdates){let ze=Z.data.subarray(Ze*ie/Z.data.BYTES_PER_ELEMENT,(Ze+1)*ie/Z.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,Ze,Z.width,Z.height,1,ue,Ae,ze)}M.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,Z.width,Z.height,Z.depth,ue,Ae,Z.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,z,Z.width,Z.height,Z.depth,0,ue,Ae,Z.data);else if(M.isData3DTexture)se?(ge&&t.texStorage3D(i.TEXTURE_3D,Ve,z,Z.width,Z.height,Z.depth),ye&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,Z.width,Z.height,Z.depth,ue,Ae,Z.data)):t.texImage3D(i.TEXTURE_3D,0,z,Z.width,Z.height,Z.depth,0,ue,Ae,Z.data);else if(M.isFramebufferTexture){if(ge)if(se)t.texStorage2D(i.TEXTURE_2D,Ve,z,Z.width,Z.height);else{let ie=Z.width,Ze=Z.height;for(let ze=0;ze<Ve;ze++)t.texImage2D(i.TEXTURE_2D,ze,z,ie,Ze,0,ue,Ae,null),ie>>=1,Ze>>=1}}else if(M.isHTMLTexture){if(typeof i.texElementSubImage2D=="function"){let ie=i.canvas;if(ie.getAttribute("content")!=="drawable"&&ie.setAttribute("content","drawable"),Z.hasAttribute("drawable")||Z.setAttribute("drawable",""),Z.parentNode!==ie){ie.appendChild(Z),u.add(M),ie.onpaint=Qe=>{let Dt=Qe.changedElements;for(let Rn of u)Dt.includes(Rn.image)&&(Rn.needsUpdate=!0)},ie.requestPaint();return}let Ze;try{Ze=ie.getElementImageDefaultSize(Z)}catch(Qe){if(Qe.name!=="InvalidStateError")throw Qe;ie.requestPaint();return}let ze=Math.ceil(Ze.width),ve=Math.ceil(Ze.height);if(ze===0||ve===0)return;(ge||C.__width!==ze||C.__height!==ve)&&(t.texImage2D(i.TEXTURE_2D,0,i.RGBA8,ze,ve,0,i.RGBA,i.UNSIGNED_BYTE,null),C.__width=ze,C.__height=ve),i.texElementSubImage2D(i.TEXTURE_2D,0,0,0,Z,{width:ze,height:ve}),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(ne.length>0){if(se&&ge){let ie=Xe(ne[0]);t.texStorage2D(i.TEXTURE_2D,Ve,z,ie.width,ie.height)}for(let ie=0,Ze=ne.length;ie<Ze;ie++)q=ne[ie],se?ye&&t.texSubImage2D(i.TEXTURE_2D,ie,0,0,ue,Ae,q):t.texImage2D(i.TEXTURE_2D,ie,z,ue,Ae,q);M.generateMipmaps=!1}else if(se){if(ge){let ie=Xe(Z);t.texStorage2D(i.TEXTURE_2D,Ve,z,ie.width,ie.height)}ye&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,ue,Ae,Z)}else t.texImage2D(i.TEXTURE_2D,0,z,ue,Ae,Z);A(M)&&M.mipmapsAutoUpdate===!0&&_(te),de.__version=le.version,M.onUpdate&&M.onUpdate(M)}C.__version=M.version}function we(C,M,F){if(M.image.length!==6)return;let te=ht(C,M),j=M.source;t.bindTexture(i.TEXTURE_CUBE_MAP,C.__webglTexture,i.TEXTURE0+F);let le=n.get(j);if(j.version!==le.__version||te===!0){t.activeTexture(i.TEXTURE0+F);let de=it.getPrimaries(it.workingColorSpace),K=M.colorSpace===vi?null:it.getPrimaries(M.colorSpace),Z=M.colorSpace===vi||de===K?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,M.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),t.pixelStorei(i.UNPACK_ALIGNMENT,M.unpackAlignment),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Z);let ue=M.isCompressedTexture||M.image[0].isCompressedTexture,Ae=M.image[0]&&M.image[0].isDataTexture,z=[];for(let ve=0;ve<6;ve++)!ue&&!Ae?z[ve]=S(M.image[ve],!0,s.maxCubemapSize):z[ve]=Ae?M.image[ve].image:M.image[ve],z[ve]=Be(M,z[ve]);let q=z[0],ne=r.convert(M.format,M.colorSpace),se=r.convert(M.type),ge=v(M.internalFormat,ne,se,M.normalized,M.colorSpace),ye=M.isVideoTexture!==!0,Ve=le.__version===void 0||te===!0,ie=j.dataReady,Ze=w(M,q);nt(i.TEXTURE_CUBE_MAP,M);let ze;if(M.isDepthTexture){if(ge=m(M.format===Zn,M.type),Ve)if(ye)t.texStorage2D(i.TEXTURE_CUBE_MAP,1,ge,q.width,q.height);else for(let ve=0;ve<6;ve++)t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ve,0,ge,q.width,q.height,0,ne,se,null)}else if(ue){ye&&Ve&&t.texStorage2D(i.TEXTURE_CUBE_MAP,Ze,ge,q.width,q.height);for(let ve=0;ve<6;ve++){ze=z[ve].mipmaps;for(let Qe=0;Qe<ze.length;Qe++){let Dt=ze[Qe];M.format!==An?ne!==null?ye?ie&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ve,Qe,0,0,Dt.width,Dt.height,ne,Dt.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ve,Qe,ge,Dt.width,Dt.height,0,Dt.data):Ie("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):ye?ie&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ve,Qe,0,0,Dt.width,Dt.height,ne,se,Dt.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ve,Qe,ge,Dt.width,Dt.height,0,ne,se,Dt.data)}}}else{if(ze=M.mipmaps,ye&&Ve){ze.length>0&&Ze++;let ve=Xe(z[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,Ze,ge,ve.width,ve.height)}for(let ve=0;ve<6;ve++)if(Ae){ye?ie&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ve,0,0,0,z[ve].width,z[ve].height,ne,se,z[ve].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ve,0,ge,z[ve].width,z[ve].height,0,ne,se,z[ve].data);for(let Qe=0;Qe<ze.length;Qe++){let Rn=ze[Qe].image[ve].image;ye?ie&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ve,Qe+1,0,0,Rn.width,Rn.height,ne,se,Rn.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ve,Qe+1,ge,Rn.width,Rn.height,0,ne,se,Rn.data)}}else{ye?ie&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ve,0,0,0,ne,se,z[ve]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ve,0,ge,ne,se,z[ve]);for(let Qe=0;Qe<ze.length;Qe++){let Dt=ze[Qe];ye?ie&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ve,Qe+1,0,0,ne,se,Dt.image[ve]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ve,Qe+1,ge,ne,se,Dt.image[ve])}}}A(M)&&M.mipmapsAutoUpdate===!0&&_(i.TEXTURE_CUBE_MAP),le.__version=j.version,M.onUpdate&&M.onUpdate(M)}C.__version=M.version}function me(C,M,F,te,j,le){let de=r.convert(F.format,F.colorSpace),K=r.convert(F.type),Z=v(F.internalFormat,de,K,F.normalized,F.colorSpace),ue=n.get(M),Ae=n.get(F);if(Ae.__renderTarget=M,!ue.__hasExternalTextures){let z=Math.max(1,M.width>>le),q=Math.max(1,M.height>>le);j===i.TEXTURE_3D||j===i.TEXTURE_2D_ARRAY?t.texImage3D(j,le,Z,z,q,M.depth,0,de,K,null):t.texImage2D(j,le,Z,z,q,0,de,K,null)}t.bindFramebuffer(i.FRAMEBUFFER,C),oe(M)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,te,j,Ae.__webglTexture,0,_t(M)):(j===i.TEXTURE_2D||j>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&j<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,te,j,Ae.__webglTexture,le),t.bindFramebuffer(i.FRAMEBUFFER,null)}function $e(C,M,F){if(i.bindRenderbuffer(i.RENDERBUFFER,C),M.depthBuffer){let te=M.depthTexture,j=te&&te.isDepthTexture?te.type:null,le=m(M.stencilBuffer,j),de=M.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;oe(M)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,_t(M),le,M.width,M.height):F?i.renderbufferStorageMultisample(i.RENDERBUFFER,_t(M),le,M.width,M.height):i.renderbufferStorage(i.RENDERBUFFER,le,M.width,M.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,de,i.RENDERBUFFER,C)}else{let te=M.textures;for(let j=0;j<te.length;j++){let le=te[j],de=r.convert(le.format,le.colorSpace),K=r.convert(le.type),Z=v(le.internalFormat,de,K,le.normalized,le.colorSpace);oe(M)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,_t(M),Z,M.width,M.height):F?i.renderbufferStorageMultisample(i.RENDERBUFFER,_t(M),Z,M.width,M.height):i.renderbufferStorage(i.RENDERBUFFER,Z,M.width,M.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function ke(C,M,F){let te=M.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(i.FRAMEBUFFER,C),!(M.depthTexture&&M.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let j=n.get(M.depthTexture);j.__renderTarget=M;let le=te?M.depthTexture.image[0]:M.depthTexture.image;(!j.__webglTexture||le.width!==M.width||le.height!==M.height)&&(le.width=M.width,le.height=M.height,M.depthTexture.needsUpdate=!0),te?_e(M.depthTexture,0):xe(M.depthTexture,0);let de=j.__webglTexture,K=_t(M),Z=te?i.TEXTURE_CUBE_MAP_POSITIVE_X+F:i.TEXTURE_2D,ue=M.depthTexture.format===Zn?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(M.depthTexture.format===Hn)oe(M)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ue,Z,de,0,K):i.framebufferTexture2D(i.FRAMEBUFFER,ue,Z,de,0);else if(M.depthTexture.format===Zn)oe(M)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ue,Z,de,0,K):i.framebufferTexture2D(i.FRAMEBUFFER,ue,Z,de,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function rt(C){let M=n.get(C),F=C.isWebGLCubeRenderTarget===!0;if(M.__boundDepthTexture!==C.depthTexture){let te=C.depthTexture;if(M.__depthDisposeCallback&&M.__depthDisposeCallback(),te){let j=()=>{delete M.__boundDepthTexture,delete M.__depthDisposeCallback,te.removeEventListener("dispose",j)};te.addEventListener("dispose",j),M.__depthDisposeCallback=j}M.__boundDepthTexture=te}if(C.depthTexture&&!M.__autoAllocateDepthBuffer)if(F)for(let te=0;te<6;te++)ke(M.__webglFramebuffer[te],C,te);else C.texture.mipmaps.length>0?ke(M.__webglFramebuffer[0],C,0):ke(M.__webglFramebuffer,C,0);else if(F){M.__webglDepthbuffer=[];for(let te=0;te<6;te++)if(t.bindFramebuffer(i.FRAMEBUFFER,M.__webglFramebuffer[te]),M.__webglDepthbuffer[te]===void 0)M.__webglDepthbuffer[te]=i.createRenderbuffer(),$e(M.__webglDepthbuffer[te],C,!1);else{let j=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,le=M.__webglDepthbuffer[te];i.bindRenderbuffer(i.RENDERBUFFER,le),i.framebufferRenderbuffer(i.FRAMEBUFFER,j,i.RENDERBUFFER,le)}}else if(C.texture.mipmaps.length>0?t.bindFramebuffer(i.FRAMEBUFFER,M.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,M.__webglFramebuffer),M.__webglDepthbuffer===void 0)M.__webglDepthbuffer=i.createRenderbuffer(),$e(M.__webglDepthbuffer,C,!1);else{let j=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,le=M.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,le),i.framebufferRenderbuffer(i.FRAMEBUFFER,j,i.RENDERBUFFER,le)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function lt(C,M,F){let te=n.get(C);M!==void 0&&me(te.__webglFramebuffer,C,C.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),F!==void 0&&rt(C)}function ft(C){let M=C.texture,F=n.get(C),te=n.get(M);C.addEventListener("dispose",U),E(C);let j=C.textures,le=C.isWebGLCubeRenderTarget===!0,de=j.length>1;if(de||(te.__webglTexture===void 0&&(te.__webglTexture=i.createTexture()),te.__version=M.version,a.memory.textures++),le){F.__webglFramebuffer=[];for(let K=0;K<6;K++)if(M.mipmaps.length>0){F.__webglFramebuffer[K]=[];for(let Z=0;Z<M.mipmaps.length;Z++)F.__webglFramebuffer[K][Z]=i.createFramebuffer()}else F.__webglFramebuffer[K]=i.createFramebuffer()}else{if(M.mipmaps.length>0){F.__webglFramebuffer=[];for(let K=0;K<M.mipmaps.length;K++)F.__webglFramebuffer[K]=i.createFramebuffer()}else F.__webglFramebuffer=i.createFramebuffer();if(de)for(let K=0,Z=j.length;K<Z;K++){let ue=n.get(j[K]);ue.__webglTexture===void 0&&(ue.__webglTexture=i.createTexture(),a.memory.textures++)}if(C.samples>0&&oe(C)===!1){F.__webglMultisampledFramebuffer=i.createFramebuffer(),F.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,F.__webglMultisampledFramebuffer);for(let K=0;K<j.length;K++){let Z=j[K];F.__webglColorRenderbuffer[K]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,F.__webglColorRenderbuffer[K]);let ue=r.convert(Z.format,Z.colorSpace),Ae=r.convert(Z.type),z=v(Z.internalFormat,ue,Ae,Z.normalized,Z.colorSpace,C.isXRRenderTarget===!0),q=_t(C);i.renderbufferStorageMultisample(i.RENDERBUFFER,q,z,C.width,C.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+K,i.RENDERBUFFER,F.__webglColorRenderbuffer[K])}i.bindRenderbuffer(i.RENDERBUFFER,null),C.depthBuffer&&(F.__webglDepthRenderbuffer=i.createRenderbuffer(),$e(F.__webglDepthRenderbuffer,C,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(le){t.bindTexture(i.TEXTURE_CUBE_MAP,te.__webglTexture),nt(i.TEXTURE_CUBE_MAP,M);for(let K=0;K<6;K++)if(M.mipmaps.length>0)for(let Z=0;Z<M.mipmaps.length;Z++)me(F.__webglFramebuffer[K][Z],C,M,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+K,Z);else me(F.__webglFramebuffer[K],C,M,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+K,0);A(M)?_(i.TEXTURE_CUBE_MAP):M.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,M.mipmaps.length-1),t.unbindTexture()}else if(de){for(let K=0,Z=j.length;K<Z;K++){let ue=j[K],Ae=n.get(ue),z=i.TEXTURE_2D;(C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(z=C.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(z,Ae.__webglTexture),nt(z,ue),me(F.__webglFramebuffer,C,ue,i.COLOR_ATTACHMENT0+K,z,0),A(ue)&&_(z)}t.unbindTexture()}else{let K=i.TEXTURE_2D;if((C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(K=C.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(K,te.__webglTexture),nt(K,M),M.mipmaps.length>0)for(let Z=0;Z<M.mipmaps.length;Z++)me(F.__webglFramebuffer[Z],C,M,i.COLOR_ATTACHMENT0,K,Z);else me(F.__webglFramebuffer,C,M,i.COLOR_ATTACHMENT0,K,0);A(M)?_(K):M.mipmaps.length>0&&i.texParameteri(K,i.TEXTURE_MAX_LEVEL,M.mipmaps.length-1),t.unbindTexture()}C.depthBuffer&&rt(C)}function L(C){let M=C.textures;for(let F=0,te=M.length;F<te;F++){let j=M[F];if(A(j)&&j.mipmapsAutoUpdate===!0){let le=T(C),de=n.get(j).__webglTexture;t.bindTexture(le,de),_(le),t.unbindTexture()}}}let Nt=[];function at(C){if(C.samples>0){if(oe(C)===!1){let M=C.textures,F=C.width,te=C.height,j=i.COLOR_BUFFER_BIT,le=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,de=n.get(C),K=M.length>1;if(K)for(let ue=0;ue<M.length;ue++)t.bindFramebuffer(i.FRAMEBUFFER,de.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ue,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,de.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+ue,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,de.__webglMultisampledFramebuffer),C.texture.mipmaps.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,de.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,de.__webglFramebuffer);for(let ue=0;ue<M.length;ue++){if(C.resolveDepthBuffer&&(C.depthBuffer&&(j|=i.DEPTH_BUFFER_BIT),C.stencilBuffer&&C.resolveStencilBuffer&&(j|=i.STENCIL_BUFFER_BIT)),K){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,de.__webglColorRenderbuffer[ue]);let Ae=n.get(M[ue]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Ae,0)}i.blitFramebuffer(0,0,F,te,0,0,F,te,j,i.NEAREST),l===!0&&(Nt.length=0,Nt.push(i.COLOR_ATTACHMENT0+ue),C.depthBuffer&&C.storeMultisampledDepthBuffer===!1&&Nt.push(le),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Nt))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),K)for(let ue=0;ue<M.length;ue++){t.bindFramebuffer(i.FRAMEBUFFER,de.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ue,i.RENDERBUFFER,de.__webglColorRenderbuffer[ue]);let Ae=n.get(M[ue]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,de.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+ue,i.TEXTURE_2D,Ae,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,de.__webglMultisampledFramebuffer)}else if(C.depthBuffer&&C.storeMultisampledDepthBuffer===!1&&l){let M=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[M])}}}function _t(C){return Math.min(s.maxSamples,C.samples)}function oe(C){let M=n.get(C);return C.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&M.__useRenderToTexture!==!1}function Ct(C){let M=a.render.frame;h.get(C)!==M&&(h.set(C,M),C.update())}function Be(C,M){let F=C.colorSpace,te=C.format,j=C.type;return C.isCompressedTexture===!0||C.isVideoTexture===!0||F!==rn&&F!==vi&&(it.getTransfer(F)===gt?(te!==An||j!==dn)&&Ie("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Ge("WebGLTextures: Unsupported texture color space:",F)),M}function Xe(C){return typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement?(c.width=C.naturalWidth||C.width,c.height=C.naturalHeight||C.height):typeof VideoFrame<"u"&&C instanceof VideoFrame?(c.width=C.displayWidth,c.height=C.displayHeight):(c.width=C.width,c.height=C.height),c}this.allocateTextureUnit=Ye,this.resetTextureUnits=Q,this.getTextureUnits=ce,this.setTextureUnits=Me,this.setTexture2D=xe,this.setTexture2DArray=Te,this.setTexture3D=Ne,this.setTextureCube=_e,this.rebindTextures=lt,this.setupRenderTarget=ft,this.updateRenderTargetMipmap=L,this.updateMultisampleRenderTarget=at,this.setupDepthRenderbuffer=rt,this.setupFrameBufferTexture=me,this.useMultisampledRTT=oe,this.dispose=V}function o2(i,e){function t(n,s=vi){let r,a=it.getTransfer(s);if(n===dn)return i.UNSIGNED_BYTE;if(n===Qo)return i.UNSIGNED_SHORT_4_4_4_4;if(n===el)return i.UNSIGNED_SHORT_5_5_5_1;if(n===gh)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===xh)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===ph)return i.BYTE;if(n===mh)return i.SHORT;if(n===Qs)return i.UNSIGNED_SHORT;if(n===jo)return i.INT;if(n===Nn)return i.UNSIGNED_INT;if(n===Qt)return i.FLOAT;if(n===Dn)return i.HALF_FLOAT;if(n===_h)return i.ALPHA;if(n===yh)return i.RGB;if(n===An)return i.RGBA;if(n===Hn)return i.DEPTH_COMPONENT;if(n===Zn)return i.DEPTH_STENCIL;if(n===tl)return i.RED;if(n===nl)return i.RED_INTEGER;if(n===Ni)return i.RG;if(n===il)return i.RG_INTEGER;if(n===sl)return i.RGBA_INTEGER;if(n===pa||n===ma||n===ga||n===xa)if(a===gt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===pa)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===ma)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===ga)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===xa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===pa)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===ma)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===ga)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===xa)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===rl||n===al||n===ol||n===ll)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===rl)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===al)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===ol)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===ll)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===cl||n===hl||n===ul||n===dl||n===fl||n===_a||n===pl)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===cl||n===hl)return a===gt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===ul)return a===gt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===dl)return r.COMPRESSED_R11_EAC;if(n===fl)return r.COMPRESSED_SIGNED_R11_EAC;if(n===_a)return r.COMPRESSED_RG11_EAC;if(n===pl)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===ml||n===gl||n===xl||n===_l||n===yl||n===vl||n===Ml||n===Sl||n===bl||n===wl||n===Tl||n===Al||n===El||n===Rl)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===ml)return a===gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===gl)return a===gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===xl)return a===gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===_l)return a===gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===yl)return a===gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===vl)return a===gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Ml)return a===gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Sl)return a===gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===bl)return a===gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===wl)return a===gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Tl)return a===gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Al)return a===gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===El)return a===gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Rl)return a===gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Cl||n===zl||n===Il)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===Cl)return a===gt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===zl)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Il)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===kl||n===Pl||n===ya||n===Ll)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===kl)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Pl)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===ya)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Ll)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===ls?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var l2=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,c2=`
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

}`,$h=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new qr(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new Xn({vertexShader:l2,fragmentShader:c2,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Pt(new ts(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Kh=class extends Vn{constructor(e,t){super();let n=this,s=null,r=1,a=null,o="local-floor",l=1,c=null,h=null,u=null,d=null,f=null,p=null,y=typeof XRWebGLBinding<"u",g=new $h,x={},S=t.getContextAttributes(),A=null,_=null,T=[],v=[],m=new re,w=null,E=null,R=new Gt;R.viewport=new dt;let I=new Gt;I.viewport=new dt;let U=[R,I],k=new $o,G=null,V=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function($){let xe=T[$];return xe===void 0&&(xe=new Ns,T[$]=xe),xe.getTargetRaySpace()},this.getControllerGrip=function($){let xe=T[$];return xe===void 0&&(xe=new Ns,T[$]=xe),xe.getGripSpace()},this.getHand=function($){let xe=T[$];return xe===void 0&&(xe=new Ns,T[$]=xe),xe.getHandSpace()};function Y($){let xe=v.indexOf($.inputSource);if(xe===-1)return;let Te=T[xe];Te!==void 0&&(Te.update($.inputSource,$.frame,c||a),Te.dispatchEvent({type:$.type,data:$.inputSource}))}function B(){s.removeEventListener("select",Y),s.removeEventListener("selectstart",Y),s.removeEventListener("selectend",Y),s.removeEventListener("squeeze",Y),s.removeEventListener("squeezestart",Y),s.removeEventListener("squeezeend",Y),s.removeEventListener("end",B),s.removeEventListener("inputsourceschange",J);for(let $=0;$<T.length;$++){let xe=v[$];xe!==null&&(v[$]=null,T[$].disconnect(xe))}G=null,V=null,g.reset();for(let $ in x)delete x[$];if(e.setRenderTarget(A),f=null,d=null,u=null,s=null,_=null,Ye.stop(),n.isPresenting=!1,e.setPixelRatio(w),e.setSize(m.width,m.height,!1),E!==null){let $=E.camera;$.fov=E.fov,$.zoom=E.zoom,$.updateProjectionMatrix(),E=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function($){r=$,n.isPresenting===!0&&Ie("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function($){o=$,n.isPresenting===!0&&Ie("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function($){c=$},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return u===null&&y&&(u=new XRWebGLBinding(s,t)),u},this.getFrame=function(){return p},this.getSession=function(){return s},this.setSession=async function($){if(s=$,s!==null){if(A=e.getRenderTarget(),s.addEventListener("select",Y),s.addEventListener("selectstart",Y),s.addEventListener("selectend",Y),s.addEventListener("squeeze",Y),s.addEventListener("squeezestart",Y),s.addEventListener("squeezeend",Y),s.addEventListener("end",B),s.addEventListener("inputsourceschange",J),S.xrCompatible!==!0&&await t.makeXRCompatible(),w=e.getPixelRatio(),e.getSize(m),y&&"createProjectionLayer"in XRWebGLBinding.prototype){let Te=null,Ne=null,_e=null;S.depth&&(_e=S.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,Te=S.stencil?Zn:Hn,Ne=S.stencil?ls:Nn);let De={colorFormat:t.RGBA8,depthFormat:_e,scaleFactor:r};u=this.getBinding(),d=u.createProjectionLayer(De),s.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),_=new gn(d.textureWidth,d.textureHeight,{format:An,type:dn,depthTexture:new ui(d.textureWidth,d.textureHeight,Ne,void 0,void 0,void 0,void 0,void 0,void 0,Te),stencilBuffer:S.stencil,colorSpace:e.outputColorSpace,samples:S.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{let Te={antialias:S.antialias,alpha:!0,depth:S.depth,stencil:S.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,t,Te),s.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),_=new gn(f.framebufferWidth,f.framebufferHeight,{format:An,type:dn,colorSpace:e.outputColorSpace,stencilBuffer:S.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}_.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),Ye.setContext(s),Ye.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function J($){for(let xe=0;xe<$.removed.length;xe++){let Te=$.removed[xe],Ne=v.indexOf(Te);Ne>=0&&(v[Ne]=null,T[Ne].disconnect(Te))}for(let xe=0;xe<$.added.length;xe++){let Te=$.added[xe],Ne=v.indexOf(Te);if(Ne===-1){for(let De=0;De<T.length;De++)if(De>=v.length){v.push(Te),Ne=De;break}else if(v[De]===null){v[De]=Te,Ne=De;break}if(Ne===-1)break}let _e=T[Ne];_e&&_e.connect(Te)}}function X($,xe){xe===null?$.matrixWorld.copy($.matrix):$.matrixWorld.multiplyMatrices(xe.matrixWorld,$.matrix),$.matrixWorldInverse.copy($.matrixWorld).invert()}this.updateCamera=function($){if(s===null)return;let xe=$.near,Te=$.far;g.texture!==null&&(g.depthNear>0&&(xe=g.depthNear),g.depthFar>0&&(Te=g.depthFar)),k.near=I.near=R.near=xe,k.far=I.far=R.far=Te,(G!==k.near||V!==k.far)&&(s.updateRenderState({depthNear:k.near,depthFar:k.far}),G=k.near,V=k.far),k.layers.mask=$.layers.mask|6,R.layers.mask=k.layers.mask&-5,I.layers.mask=k.layers.mask&-3;let Ne=$.parent,_e=k.cameras;X(k,Ne);for(let De=0;De<_e.length;De++)X(_e[De],Ne);k.projectionMatrix.copy(R.projectionMatrix),k.projectionMatrixInverse.copy(R.projectionMatrixInverse),E===null&&$.isPerspectiveCamera&&(E={camera:$,fov:$.fov,zoom:$.zoom}),Q($,k,Ne)};function Q($,xe,Te){Te===null?$.matrix.copy(xe.matrixWorld):($.matrix.copy(Te.matrixWorld),$.matrix.invert(),$.matrix.multiply(xe.matrixWorld)),$.matrix.decompose($.position,$.quaternion,$.scale),$.updateMatrixWorld(!0),$.projectionMatrix.copy(xe.projectionMatrix),$.projectionMatrixInverse.copy(xe.projectionMatrixInverse),$.isPerspectiveCamera&&($.fov=Ji*2*Math.atan(1/$.projectionMatrix.elements[5]),$.zoom=1)}this.getCamera=function(){return k},this.getFoveation=function(){if(!(d===null&&f===null))return l},this.setFoveation=function($){l=$,d!==null&&(d.fixedFoveation=$),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=$)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(k)},this.getCameraTexture=function($){return x[$]};let ce=null;function Me($,xe){if(h=xe.getViewerPose(c||a),p=xe,h!==null){let Te=h.views;f!==null&&(e.setRenderTargetFramebuffer(_,f.framebuffer),e.setRenderTarget(_));let Ne=!1;Te.length!==k.cameras.length&&(k.cameras.length=0,Ne=!0);for(let Oe=0;Oe<Te.length;Oe++){let nt=Te[Oe],ht=null;if(f!==null)ht=f.getViewport(nt);else{let he=u.getViewSubImage(d,nt);ht=he.viewport,Oe===0&&(e.setRenderTargetTextures(_,he.colorTexture,he.depthStencilTexture),e.setRenderTarget(_))}let ee=U[Oe];ee===void 0&&(ee=new Gt,ee.layers.enable(Oe),ee.viewport=new dt,U[Oe]=ee),ee.matrix.fromArray(nt.transform.matrix),ee.matrix.decompose(ee.position,ee.quaternion,ee.scale),ee.projectionMatrix.fromArray(nt.projectionMatrix),ee.projectionMatrixInverse.copy(ee.projectionMatrix).invert(),ee.viewport.set(ht.x,ht.y,ht.width,ht.height),Oe===0&&(k.matrix.copy(ee.matrix),k.matrix.decompose(k.position,k.quaternion,k.scale)),Ne===!0&&k.cameras.push(ee)}let _e=s.enabledFeatures;if(_e&&_e.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&y){u=n.getBinding();let Oe=u.getDepthInformation(Te[0]);Oe&&Oe.isValid&&Oe.texture&&g.init(Oe,s.renderState)}if(_e&&_e.includes("camera-access")&&y){e.state.unbindTexture(),u=n.getBinding();for(let Oe=0;Oe<Te.length;Oe++){let nt=Te[Oe].camera;if(nt){let ht=x[nt];ht||(ht=new qr,x[nt]=ht);let ee=u.getCameraImage(nt);ht.sourceTexture=ee}}}}for(let Te=0;Te<T.length;Te++){let Ne=v[Te],_e=T[Te];Ne!==null&&_e!==void 0&&_e.update(Ne,xe,c||a)}ce&&ce($,xe),xe.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:xe}),p=null}let Ye=new lp;Ye.setAnimationLoop(Me),this.setAnimationLoop=function($){ce=$},this.dispose=function(){}}},h2=new Ke,_p=new qe;_p.set(-1,0,0,0,1,0,0,0,1);function u2(i,e){function t(g,x){g.matrixAutoUpdate===!0&&g.updateMatrix(),x.value.copy(g.matrix)}function n(g,x){x.color.getRGB(g.fogColor.value,zh(i)),x.isFog?(g.fogNear.value=x.near,g.fogFar.value=x.far):x.isFogExp2&&(g.fogDensity.value=x.density)}function s(g,x,S,A,_){x.isNodeMaterial?x.uniformsNeedUpdate=!1:x.isMeshBasicMaterial?r(g,x):x.isMeshLambertMaterial?(r(g,x),x.envMap&&(g.envMapIntensity.value=x.envMapIntensity)):x.isMeshToonMaterial?(r(g,x),u(g,x)):x.isMeshPhongMaterial?(r(g,x),h(g,x),x.envMap&&(g.envMapIntensity.value=x.envMapIntensity)):x.isMeshStandardMaterial?(r(g,x),d(g,x),x.isMeshPhysicalMaterial&&f(g,x,_)):x.isMeshMatcapMaterial?(r(g,x),p(g,x)):x.isMeshDepthMaterial?r(g,x):x.isMeshDistanceMaterial?(r(g,x),y(g,x)):x.isMeshNormalMaterial?r(g,x):x.isLineBasicMaterial?(a(g,x),x.isLineDashedMaterial&&o(g,x)):x.isPointsMaterial?l(g,x,S,A):x.isSpriteMaterial?c(g,x):x.isShadowMaterial?(g.color.value.copy(x.color),g.opacity.value=x.opacity):x.isShaderMaterial&&(x.uniformsNeedUpdate=!1)}function r(g,x){g.opacity.value=x.opacity,x.color&&g.diffuse.value.copy(x.color),x.emissive&&g.emissive.value.copy(x.emissive).multiplyScalar(x.emissiveIntensity),x.map&&(g.map.value=x.map,t(x.map,g.mapTransform)),x.alphaMap&&(g.alphaMap.value=x.alphaMap,t(x.alphaMap,g.alphaMapTransform)),x.bumpMap&&(g.bumpMap.value=x.bumpMap,t(x.bumpMap,g.bumpMapTransform),g.bumpScale.value=x.bumpScale,x.side===ln&&(g.bumpScale.value*=-1)),x.normalMap&&(g.normalMap.value=x.normalMap,t(x.normalMap,g.normalMapTransform),g.normalScale.value.copy(x.normalScale),x.side===ln&&g.normalScale.value.negate()),x.displacementMap&&(g.displacementMap.value=x.displacementMap,t(x.displacementMap,g.displacementMapTransform),g.displacementScale.value=x.displacementScale,g.displacementBias.value=x.displacementBias),x.emissiveMap&&(g.emissiveMap.value=x.emissiveMap,t(x.emissiveMap,g.emissiveMapTransform)),x.specularMap&&(g.specularMap.value=x.specularMap,t(x.specularMap,g.specularMapTransform)),x.alphaTest>0&&(g.alphaTest.value=x.alphaTest);let S=e.get(x),A=S.envMap,_=S.envMapRotation;A&&(g.envMap.value=A,g.envMapRotation.value.setFromMatrix4(h2.makeRotationFromEuler(_)).transpose(),A.isCubeTexture&&A.isRenderTargetTexture===!1&&g.envMapRotation.value.premultiply(_p),g.reflectivity.value=x.reflectivity,g.ior.value=x.ior,g.refractionRatio.value=x.refractionRatio),x.lightMap&&(g.lightMap.value=x.lightMap,g.lightMapIntensity.value=x.lightMapIntensity,t(x.lightMap,g.lightMapTransform)),x.aoMap&&(g.aoMap.value=x.aoMap,g.aoMapIntensity.value=x.aoMapIntensity,t(x.aoMap,g.aoMapTransform))}function a(g,x){g.diffuse.value.copy(x.color),g.opacity.value=x.opacity,x.map&&(g.map.value=x.map,t(x.map,g.mapTransform))}function o(g,x){g.dashSize.value=x.dashSize,g.totalSize.value=x.dashSize+x.gapSize,g.scale.value=x.scale}function l(g,x,S,A){g.diffuse.value.copy(x.color),g.opacity.value=x.opacity,g.size.value=x.size*S,g.scale.value=A*.5,x.map&&(g.map.value=x.map,t(x.map,g.uvTransform)),x.alphaMap&&(g.alphaMap.value=x.alphaMap,t(x.alphaMap,g.alphaMapTransform)),x.alphaTest>0&&(g.alphaTest.value=x.alphaTest)}function c(g,x){g.diffuse.value.copy(x.color),g.opacity.value=x.opacity,g.rotation.value=x.rotation,x.map&&(g.map.value=x.map,t(x.map,g.mapTransform)),x.alphaMap&&(g.alphaMap.value=x.alphaMap,t(x.alphaMap,g.alphaMapTransform)),x.alphaTest>0&&(g.alphaTest.value=x.alphaTest)}function h(g,x){g.specular.value.copy(x.specular),g.shininess.value=Math.max(x.shininess,1e-4)}function u(g,x){x.gradientMap&&(g.gradientMap.value=x.gradientMap)}function d(g,x){g.metalness.value=x.metalness,x.metalnessMap&&(g.metalnessMap.value=x.metalnessMap,t(x.metalnessMap,g.metalnessMapTransform)),g.roughness.value=x.roughness,x.roughnessMap&&(g.roughnessMap.value=x.roughnessMap,t(x.roughnessMap,g.roughnessMapTransform)),x.envMap&&(g.envMapIntensity.value=x.envMapIntensity)}function f(g,x,S){g.ior.value=x.ior,x.diffuseRoughness>0&&(g.diffuseRoughness.value=x.diffuseRoughness,x.diffuseRoughnessMap&&(g.diffuseRoughnessMap.value=x.diffuseRoughnessMap,t(x.diffuseRoughnessMap,g.diffuseRoughnessMapTransform))),x.sheen>0&&(g.sheenColor.value.copy(x.sheenColor).multiplyScalar(x.sheen),g.sheenRoughness.value=x.sheenRoughness,x.sheenColorMap&&(g.sheenColorMap.value=x.sheenColorMap,t(x.sheenColorMap,g.sheenColorMapTransform)),x.sheenRoughnessMap&&(g.sheenRoughnessMap.value=x.sheenRoughnessMap,t(x.sheenRoughnessMap,g.sheenRoughnessMapTransform))),x.clearcoat>0&&(g.clearcoat.value=x.clearcoat,g.clearcoatRoughness.value=x.clearcoatRoughness,x.clearcoatMap&&(g.clearcoatMap.value=x.clearcoatMap,t(x.clearcoatMap,g.clearcoatMapTransform)),x.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=x.clearcoatRoughnessMap,t(x.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),x.clearcoatNormalMap&&(g.clearcoatNormalMap.value=x.clearcoatNormalMap,t(x.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(x.clearcoatNormalScale),x.side===ln&&g.clearcoatNormalScale.value.negate())),x.dispersion>0&&(g.dispersion.value=x.dispersion),x.retroreflectivity>0&&(g.retroreflectivity.value=x.retroreflectivity),x.iridescence>0&&(g.iridescence.value=x.iridescence,g.iridescenceIOR.value=x.iridescenceIOR,g.iridescenceThicknessMinimum.value=x.iridescenceThicknessMinimum,g.iridescenceThicknessMaximum.value=x.iridescenceThicknessMaximum,x.iridescenceMap&&(g.iridescenceMap.value=x.iridescenceMap,t(x.iridescenceMap,g.iridescenceMapTransform)),x.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=x.iridescenceThicknessMap,t(x.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),x.transmission>0&&(g.transmission.value=x.transmission,g.transmissionSamplerMap.value=S.texture,g.transmissionSamplerSize.value.set(S.width,S.height),x.transmissionMap&&(g.transmissionMap.value=x.transmissionMap,t(x.transmissionMap,g.transmissionMapTransform)),g.thickness.value=x.thickness,x.thicknessMap&&(g.thicknessMap.value=x.thicknessMap,t(x.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=x.attenuationDistance,g.attenuationColor.value.copy(x.attenuationColor)),x.anisotropy>0&&(g.anisotropyVector.value.set(x.anisotropy*Math.cos(x.anisotropyRotation),x.anisotropy*Math.sin(x.anisotropyRotation)),x.anisotropyMap&&(g.anisotropyMap.value=x.anisotropyMap,t(x.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=x.specularIntensity,g.specularColor.value.copy(x.specularColor),x.specularColorMap&&(g.specularColorMap.value=x.specularColorMap,t(x.specularColorMap,g.specularColorMapTransform)),x.specularIntensityMap&&(g.specularIntensityMap.value=x.specularIntensityMap,t(x.specularIntensityMap,g.specularIntensityMapTransform))}function p(g,x){x.matcap&&(g.matcap.value=x.matcap)}function y(g,x){let S=e.get(x).light;g.referencePosition.value.setFromMatrixPosition(S.matrixWorld),g.nearDistance.value=S.shadow.camera.near,g.farDistance.value=S.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function d2(i,e,t,n){let s={},r={};function a(S,A){let _=A.program;n.uniformBlockBinding(S,_,s[S.id])}function o(S,A){let _=s[S.id];_===void 0&&(p(S),_=l(S),s[S.id]=_,S.addEventListener("dispose",g));let T=A.program;n.updateUBOMapping(S,T);let v=e.render.frame;r[S.id]!==v&&(c(S),r[S.id]=v)}function l(S){let A=i.createBuffer(),_=S.__size,T=S.usage;return i.bindBuffer(i.UNIFORM_BUFFER,A),i.bufferData(i.UNIFORM_BUFFER,_,T),i.bindBuffer(i.UNIFORM_BUFFER,null),A}function c(S){let A=s[S.id],_=S.uniforms,T=S.__cache;i.bindBuffer(i.UNIFORM_BUFFER,A);for(let v=0,m=_.length;v<m;v++){let w=_[v];if(Array.isArray(w))for(let E=0,R=w.length;E<R;E++)h(w[E],v,E,T);else h(w,v,0,T)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function h(S,A,_,T){if(d(S,A,_,T)===!0){let v=S.__offset,m=S.value;if(Array.isArray(m)){let w=0;for(let E=0;E<m.length;E++){let R=m[E],I=y(R,!0);u(R,S.__data,w),w+=I.storage/Float32Array.BYTES_PER_ELEMENT}}else u(m,S.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,v,S.__data)}}function u(S,A,_){typeof S=="number"||typeof S=="boolean"?A[_]=S:S.isMatrix3?(A[_]=S.elements[0],A[_+1]=S.elements[1],A[_+2]=S.elements[2],A[_+3]=0,A[_+4]=S.elements[3],A[_+5]=S.elements[4],A[_+6]=S.elements[5],A[_+7]=0,A[_+8]=S.elements[6],A[_+9]=S.elements[7],A[_+10]=S.elements[8],A[_+11]=0):ArrayBuffer.isView(S)?A.set(S.subarray(0,A.length-_),_):S.toArray(A,_)}function d(S,A,_,T){let v=S.value,m=A+"_"+_;if(Array.isArray(v)){T[m]===void 0&&(T[m]=[]);let w=T[m],E=!1;for(let R=0;R<v.length;R++)f(v[R],w,R)===!0&&(E=!0);return E}return f(v,T,m)}function f(S,A,_){if(A[_]===void 0)return typeof S=="number"||typeof S=="boolean"?A[_]=S:ArrayBuffer.isView(S)?A[_]=S.slice():A[_]=S.clone(),!0;{let T=A[_];if(typeof S=="number"||typeof S=="boolean"){if(T!==S)return A[_]=S,!0}else{if(ArrayBuffer.isView(S))return!0;if(T.equals(S)===!1)return T.copy(S),!0}}return!1}function p(S){let A=S.uniforms,_=0,T=16;for(let m=0,w=A.length;m<w;m++){let E=Array.isArray(A[m])?A[m]:[A[m]];for(let R=0,I=E.length;R<I;R++){let U=E[R],k=Array.isArray(U.value)?U.value:[U.value],G=Array.isArray(A[m])||Array.isArray(U.value),V=_;for(let B=0,J=k.length;B<J;B++){let X=k[B],Q=y(X,G),ce=_%T,Me=ce%Q.boundary,Ye=ce+Me;_+=Me,Ye!==0&&T-Ye<Q.storage&&(_+=T-Ye),B===0&&(V=_),_+=Q.storage}let Y=U.type==="int"?Int32Array:U.type==="uint"?Uint32Array:Float32Array;U.__data=new Y((_-V)/Float32Array.BYTES_PER_ELEMENT),U.__offset=V}}let v=_%T;return v>0&&(_+=T-v),S.__size=_,S.__cache={},this}function y(S,A){let _={boundary:0,storage:0};return typeof S=="number"||typeof S=="boolean"?(_.boundary=4,_.storage=4):S.isVector2?(_.boundary=8,_.storage=8):S.isVector3||S.isColor?(_.boundary=16,_.storage=12):S.isVector4?(_.boundary=16,_.storage=16):S.isMatrix3?(_.boundary=16,_.storage=48):S.isMatrix4?(_.boundary=16,_.storage=64):S.isTexture?Ie("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(S)?(_.boundary=16,_.storage=S.byteLength):Ie("WebGLRenderer: Unsupported uniform value type.",S),A===!0&&(_.boundary=16,_.storage=Math.ceil(_.storage/16)*16),_}function g(S){let A=S.target;A.removeEventListener("dispose",g),i.deleteBuffer(s[A.id]),delete s[A.id],delete r[A.id]}function x(){for(let S in s)i.deleteBuffer(s[S]);s={},r={}}return{bind:a,update:o,dispose:x}}var f2=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Jn=null;function p2(){return Jn===null&&(Jn=new Gs(f2,16,16,Ni,Dn),Jn.name="DFG_LUT",Jn.minFilter=Ht,Jn.magFilter=Ht,Jn.wrapS=Mn,Jn.wrapT=Mn,Jn.generateMipmaps=!1,Jn.needsUpdate=!0),Jn}var Hl=class{constructor(e={}){let{canvas:t=Cf(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:d=!1,outputBufferType:f=dn}=e;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=n.getContextAttributes().alpha}else p=a;let y=f,g=new Set([sl,il,nl]),x=new Set([dn,Nn,Qs,ls,Qo,el]),S=new Uint32Array(4),A=new Int32Array(4),_={textures:[],min:[],max:[],resolution:[],intensity:[]},T=null,v=null,m=[],w=[],E=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Tn,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let R=this,I=!1,U=null,k=null,G=null,V=null;this._outputColorSpace=Bt;let Y=0,B=0,J=null,X=-1,Q=null,ce=new dt,Me=new dt,Ye=null,$=new Le(0),xe=0,Te=t.width,Ne=t.height,_e=1,De=null,Tt=null,Oe=new dt(0,0,Te,Ne),nt=new dt(0,0,Te,Ne),ht=!1,ee=new zi,he=new Ro,ae=!1,we=!1,me=new Ke,$e=new N,ke=new dt,rt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},lt=!1;function ft(){return J===null?_e:1}let L=n;function Nt(b,P){return t.getContext(b,P)}let at,_t,oe,Ct,Be,Xe,C,M,F,te,j,le,de,K,Z,ue,Ae,z,q,ne,se,ge,ye;try{let b={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"188"}`),t.addEventListener("webglcontextlost",Ze,!1),t.addEventListener("webglcontextrestored",ze,!1),t.addEventListener("webglcontextcreationerror",ve,!1),L===null){let P="webgl2";if(L=Nt(P,b),L===null)throw Nt(P)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Ve()}catch(b){throw t.removeEventListener("webglcontextlost",Ze,!1),t.removeEventListener("webglcontextrestored",ze,!1),t.removeEventListener("webglcontextcreationerror",ve,!1),Ge("WebGLRenderer: "+b.message),b}function Ve(){at=new T1(L),at.init(),se=new o2(L,at),_t=new p1(L,at,e,se),oe=new r2(L,at),_t.reversedDepthBuffer&&d&&oe.buffers.depth.setReversed(!0),k=L.createFramebuffer(),G=L.createFramebuffer(),V=L.createFramebuffer(),Ct=new R1(L),Be=new X3,Xe=new a2(L,at,oe,Be,_t,se,Ct),C=new w1(R),M=new Em(L),ge=new d1(L,M),F=new A1(L,M,Ct,ge),te=new z1(L,F,M,ge,Ct),z=new C1(L,_t,Xe),Z=new m1(Be),j=new W3(R,C,at,_t,ge,Z),le=new u2(R,Be),de=new Y3,K=new Q3(at),Ae=new u1(R,C,oe,te,p,l),ue=new s2(R,te,_t),ye=new d2(L,Ct,_t,oe),q=new f1(L,at,Ct),ne=new E1(L,at,Ct),Ct.programs=j.programs,R.capabilities=_t,R.extensions=at,R.properties=Be,R.renderLists=de,R.shadowMap=ue,R.state=oe,R.info=Ct}y!==dn&&(E=new k1(y,t.width,t.height,o,s,r));let ie=new Kh(R,L);this.xr=ie,this.getContext=function(){return L},this.getContextAttributes=function(){return L.getContextAttributes()},this.forceContextLoss=function(){let b=at.get("WEBGL_lose_context");b&&b.loseContext()},this.forceContextRestore=function(){let b=at.get("WEBGL_lose_context");b&&b.restoreContext()},this.getPixelRatio=function(){return _e},this.setPixelRatio=function(b){b===void 0||b===_e||(_e=b,this.setSize(Te,Ne,!1))},this.getSize=function(b){return b.set(Te,Ne)},this.setSize=function(b,P,W=!0){if(ie.isPresenting){Ie("WebGLRenderer: Can't change size while VR device is presenting.");return}Te=b,Ne=P,t.width=Math.floor(b*_e),t.height=Math.floor(P*_e),W===!0&&(t.style.width=b+"px",t.style.height=P+"px"),E!==null&&E.setSize(t.width,t.height),this.setViewport(0,0,b,P)},this.getDrawingBufferSize=function(b){return b.set(Te*_e,Ne*_e).floor()},this.setDrawingBufferSize=function(b,P,W){Te=b,Ne=P,_e=W,t.width=Math.floor(b*W),t.height=Math.floor(P*W),E!==null&&E.setSize(t.width,t.height),this.setViewport(0,0,b,P)},this.setEffects=function(b){if(y===dn){Ge("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(b){for(let P=0;P<b.length;P++)if(b[P].isOutputPass===!0){Ie("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}E.setEffects(b||[])},this.getCurrentViewport=function(b){return b.copy(ce)},this.getViewport=function(b){return b.copy(Oe)},this.setViewport=function(b,P,W,O){b.isVector4?Oe.set(b.x,b.y,b.z,b.w):Oe.set(b,P,W,O),oe.viewport(ce.copy(Oe).multiplyScalar(ft()).round())},this.getScissor=function(b){return b.copy(nt)},this.setScissor=function(b,P,W,O){b.isVector4?nt.set(b.x,b.y,b.z,b.w):nt.set(b,P,W,O),oe.scissor(Me.copy(nt).multiplyScalar(ft()).round())},this.getScissorTest=function(){return ht},this.setScissorTest=function(b){oe.setScissorTest(ht=b)},this.setOpaqueSort=function(b){De=b},this.setTransparentSort=function(b){Tt=b},this.getClearColor=function(b){return b.copy(Ae.getClearColor())},this.setClearColor=function(){Ae.setClearColor(...arguments)},this.getClearAlpha=function(){return Ae.getClearAlpha()},this.setClearAlpha=function(){Ae.setClearAlpha(...arguments)},this.clear=function(b=!0,P=!0,W=!0){let O=0;if(b){let H=!1;if(J!==null){let fe=J.texture.format;H=g.has(fe)}if(H){let fe=J.texture.type,Ee=x.has(fe),pe=Ae.getClearColor(),be=Ae.getClearAlpha(),Pe=pe.r,We=pe.g,ct=pe.b;Ee?(S[0]=Pe,S[1]=We,S[2]=ct,S[3]=be,L.clearBufferuiv(L.COLOR,0,S)):(A[0]=Pe,A[1]=We,A[2]=ct,A[3]=be,L.clearBufferiv(L.COLOR,0,A))}else O|=L.COLOR_BUFFER_BIT}P&&(O|=L.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),W&&(O|=L.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),O!==0&&L.clear(O)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(b){b.setRenderer(this),U=b},this.dispose=function(){t.removeEventListener("webglcontextlost",Ze,!1),t.removeEventListener("webglcontextrestored",ze,!1),t.removeEventListener("webglcontextcreationerror",ve,!1),E!==null&&E.dispose(),Ae.dispose(),de.dispose(),K.dispose(),Xe.dispose(),Be.dispose(),C.dispose(),te.dispose(),F.dispose(),ge.dispose(),ye.dispose(),j.dispose(),ie.dispose(),ie.removeEventListener("sessionstart",Wu),ie.removeEventListener("sessionend",Xu),Bi.stop()};function Ze(b){b.preventDefault(),Pr("WebGLRenderer: Context Lost."),I=!0}function ze(){Pr("WebGLRenderer: Context Restored."),I=!1;let b=Ct.autoReset,P=ue.enabled,W=ue.autoUpdate,O=ue.needsUpdate,H=ue.type;Ve(),Ct.autoReset=b,ue.enabled=P,ue.autoUpdate=W,ue.needsUpdate=O,ue.type=H}function ve(b){Ge("WebGLRenderer: A WebGL context could not be created. Reason: ",b.statusMessage)}function Qe(b){let P=b.target;P.removeEventListener("dispose",Qe),Dt(P)}function Dt(b){Rn(b),Be.remove(b)}function Rn(b){let P=Be.get(b).programs;P!==void 0&&(P.forEach(function(W){j.releaseProgram(W)}),(b.isShaderMaterial||b.isNodeMaterial)&&j.releaseShaderCache(b))}this.renderBufferDirect=function(b,P,W,O,H,fe){P===null&&(P=rt);let Ee=H.isMesh&&H.matrixWorld.determinantAffine()<0,pe=$p(b,P,W,O,H);oe.setMaterial(O,Ee);let be=W.index,Pe=1;if(O.wireframe===!0){if(be=F.getWireframeAttribute(W),be===void 0)return;Pe=2}let We=W.drawRange,ct=W.attributes.position,Ce=We.start*Pe,ot=(We.start+We.count)*Pe;fe!==null&&(Ce=Math.max(Ce,fe.start*Pe),ot=Math.min(ot,(fe.start+fe.count)*Pe)),be!==null?(Ce=Math.max(Ce,0),ot=Math.min(ot,be.count)):ct!=null&&(Ce=Math.max(Ce,0),ot=Math.min(ot,ct.count));let zt=ot-Ce;if(zt<0||zt===1/0)return;ge.setup(H,O,pe,W,be);let St,yt=q;if(be!==null&&(St=M.get(be),yt=ne,yt.setIndex(St)),H.isMesh)O.wireframe===!0?(oe.setLineWidth(O.wireframeLinewidth*ft()),yt.setMode(L.LINES)):yt.setMode(L.TRIANGLES);else if(H.isLine){let Kt=O.linewidth;Kt===void 0&&(Kt=1),oe.setLineWidth(Kt*ft()),H.isLineSegments?yt.setMode(L.LINES):H.isLineLoop?yt.setMode(L.LINE_LOOP):yt.setMode(L.LINE_STRIP)}else H.isPoints?yt.setMode(L.POINTS):H.isSprite&&yt.setMode(L.TRIANGLES);if(H.isBatchedMesh)if(at.get("WEBGL_multi_draw"))yt.renderMultiDraw(H._multiDrawStarts,H._multiDrawCounts,H._multiDrawCount);else{let Kt=H._multiDrawStarts,Re=H._multiDrawCounts,nn=H._multiDrawCount,mt=be?M.get(be).bytesPerElement:1,Gi=Be.get(O).currentProgram.getUniforms();for(let Zt=0;Zt<nn;Zt++)Gi.setValue(L,"_gl_DrawID",Zt),yt.render(Kt[Zt]/mt,Re[Zt])}else if(H.isInstancedMesh)yt.renderInstances(Ce,zt,H.count);else if(W.isInstancedBufferGeometry){let Kt=W._maxInstanceCount!==void 0?W._maxInstanceCount:1/0,Re=Math.min(W.instanceCount,Kt);yt.renderInstances(Ce,zt,Re)}else yt.render(Ce,zt)};function Vu(b,P,W,O){U!==null&&b.isNodeMaterial&&U.setObject(O,b),ae===!0&&Z.setState(b,W,!1),b.transparent===!0&&b.side===cn&&b.forceSinglePass===!1?(b.side=ln,b.needsUpdate=!0,gr(b,P,O),b.side=$n,b.needsUpdate=!0,gr(b,P,O),b.side=cn):gr(b,P,O)}this.compile=function(b,P,W=null){W===null&&(W=b),U!==null&&U.renderStart(b,P,W),v=K.get(W),v.init(P),w.push(v),W.traverseVisible(function(H){H.isLight&&H.layers.test(P.layers)&&(v.pushLight(H),H.castShadow&&v.pushShadow(H))}),b!==W&&b.traverseVisible(function(H){H.isLight&&H.layers.test(P.layers)&&(v.pushLight(H),H.castShadow&&v.pushShadow(H))}),v.setupLights(),U!==null&&U.updateLights(v.state.lightsArray),we=this.localClippingEnabled,ae=Z.init(this.clippingPlanes,we),ae===!0&&Z.setGlobalState(this.clippingPlanes,P),U!==null&&ue.render(v.state.shadowsArray,W,P);let O=new Set;return b.traverse(function(H){if(!(H.isMesh||H.isPoints||H.isLine||H.isSprite))return;let fe=H.material;if(fe)if(Array.isArray(fe))for(let Ee=0;Ee<fe.length;Ee++){let pe=fe[Ee];Vu(pe,W,P,H),O.add(pe)}else Vu(fe,W,P,H),O.add(fe)}),v=w.pop(),U!==null&&U.renderEnd(),O},this.compileAsync=function(b,P,W=null){let O=this.compile(b,P,W);return new Promise(H=>{function fe(){if(O.forEach(function(Ee){let be=Be.get(Ee).currentProgram;(be===void 0||be.isReady())&&O.delete(Ee)}),O.size===0){H(b);return}setTimeout(fe,10)}at.get("KHR_parallel_shader_compile")!==null?fe():setTimeout(fe,10)})};let oc=null;function qp(b){oc&&oc(b)}function Wu(){Bi.stop()}function Xu(){Bi.start()}let Bi=new lp;Bi.setAnimationLoop(qp),typeof self<"u"&&Bi.setContext(self),this.setAnimationLoop=function(b){oc=b,ie.setAnimationLoop(b),b===null?Bi.stop():Bi.start()},ie.addEventListener("sessionstart",Wu),ie.addEventListener("sessionend",Xu),this.render=function(b,P){if(P!==void 0&&P.isCamera!==!0){Ge("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(I===!0)return;U!==null&&U.renderStart(b,P);let W=ie.enabled===!0&&ie.isPresenting===!0,O=E!==null&&(J===null||W)&&E.begin(R,J);if(b.matrixWorldAutoUpdate===!0&&b.updateMatrixWorld(),P.parent===null&&P.matrixWorldAutoUpdate===!0&&P.updateMatrixWorld(),ie.enabled===!0&&ie.isPresenting===!0&&(E===null||E.isCompositing()===!1)&&(ie.cameraAutoUpdate===!0&&ie.updateCamera(P),P=ie.getCamera()),b.isScene===!0&&b.onBeforeRender(R,b,P,J),v=K.get(b,w.length),v.init(P),v.state.textureUnits=Xe.getTextureUnits(),w.push(v),me.multiplyMatrices(P.projectionMatrix,P.matrixWorldInverse),P.isArrayCamera?he.setFromArrayCamera(P):ee.setFromProjectionMatrix(me,Sn,P.reversedDepth),we=this.localClippingEnabled,ae=Z.init(this.clippingPlanes,we),T=de.get(b,m.length),T.init(),m.push(T),this.info.render.frame++,ie.enabled===!0&&ie.isPresenting===!0){let Ee=R.xr.getDepthSensingMesh();Ee!==null&&lc(Ee,P,-1/0,R.sortObjects)}lc(b,P,0,R.sortObjects),T.finish(),U!==null&&U.updateLights(v.state.lightsArray),R.sortObjects===!0&&T.sort(De,Tt),lt=ie.enabled===!1||ie.isPresenting===!1||ie.hasDepthSensing()===!1,lt&&Ae.addToRenderList(T,b),this.info.autoReset===!0&&this.info.reset(),ae===!0&&Z.beginShadows();let H=v.state.shadowsArray;if(ue.render(H,b,P),ae===!0&&Z.endShadows(),(O&&E.hasRenderPass())===!1){let Ee=T.opaque,pe=T.transmissive;if(v.setupLights(),P.isArrayCamera){let be=P.cameras;if(pe.length>0)for(let Pe=0,We=be.length;Pe<We;Pe++){let ct=be[Pe];Yu(Ee,pe,b,ct)}lt&&Ae.render(b);for(let Pe=0,We=be.length;Pe<We;Pe++){let ct=be[Pe];qu(T,b,ct,ct.viewport)}}else pe.length>0&&Yu(Ee,pe,b,P),lt&&Ae.render(b),qu(T,b,P)}J!==null&&B===0&&(Xe.updateMultisampleRenderTarget(J),Xe.updateRenderTargetMipmap(J)),O&&E.end(R),b.isScene===!0&&b.onAfterRender(R,b,P),ge.resetDefaultState(),X=-1,Q=null,w.pop(),w.length>0?(v=w[w.length-1],Xe.setTextureUnits(v.state.textureUnits),ae===!0&&Z.setGlobalState(R.clippingPlanes,v.state.camera)):v=null,m.pop(),m.length>0?T=m[m.length-1]:T=null,U!==null&&U.renderEnd()};function lc(b,P,W,O){if(b.visible===!1)return;if(b.layers.test(P.layers)){if(b.isGroup)W=b.renderOrder;else if(b.isLOD)b.autoUpdate===!0&&b.update(P);else if(b.isLight)v.pushLight(b),b.castShadow&&v.pushShadow(b);else if(b.isSprite){let Ee=P.isArrayCamera?he:ee;if(!b.frustumCulled||b.intersectsFrustum(Ee)){O&&ke.setFromMatrixPosition(b.matrixWorld).applyMatrix4(me);let pe=te.update(b),be=b.material;be.visible&&T.push(b,pe,be,W,ke.z,null,P)}}else if(b.isMesh||b.isLine||b.isPoints){let Ee=P.isArrayCamera?he:ee;if(!b.frustumCulled||b.intersectsFrustum(Ee)){let pe=te.update(b),be=b.material;if(O&&(b.boundingSphere!==void 0?(b.boundingSphere===null&&b.computeBoundingSphere(),ke.copy(b.boundingSphere.center)):(pe.boundingSphere===null&&pe.computeBoundingSphere(),ke.copy(pe.boundingSphere.center)),ke.applyMatrix4(b.matrixWorld).applyMatrix4(me)),Array.isArray(be)){let Pe=pe.groups;for(let We=0,ct=Pe.length;We<ct;We++){let Ce=Pe[We],ot=be[Ce.materialIndex];ot&&ot.visible&&T.push(b,pe,ot,W,ke.z,Ce,P)}}else be.visible&&T.push(b,pe,be,W,ke.z,null,P)}}}let fe=b.children;for(let Ee=0,pe=fe.length;Ee<pe;Ee++)lc(fe[Ee],P,W,O)}function qu(b,P,W,O){let{opaque:H,transmissive:fe,transparent:Ee}=b;v.setupLightsView(W),ae===!0&&Z.setGlobalState(R.clippingPlanes,W),O&&oe.viewport(ce.copy(O)),H.length>0&&Na(H,P,W),fe.length>0&&Na(fe,P,W),Ee.length>0&&Na(Ee,P,W),oe.buffers.depth.setTest(!0),oe.buffers.depth.setMask(!0),oe.buffers.color.setMask(!0),oe.setPolygonOffset(!1)}function Yu(b,P,W,O){if((W.isScene===!0?W.overrideMaterial:null)!==null)return;if(v.state.transmissionRenderTarget[O.id]===void 0){let Ce=at.has("EXT_color_buffer_half_float")||at.has("EXT_color_buffer_float");v.state.transmissionRenderTarget[O.id]=new gn(1,1,{generateMipmaps:!0,type:Ce?Dn:dn,minFilter:Kn,samples:Math.max(4,_t.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:it.workingColorSpace})}let fe=v.state.transmissionRenderTarget[O.id],Ee=O.viewport||ce;fe.setSize(Ee.z*R.transmissionResolutionScale,Ee.w*R.transmissionResolutionScale);let pe=R.getRenderTarget(),be=R.getActiveCubeFace(),Pe=R.getActiveMipmapLevel();R.setRenderTarget(fe),R.getClearColor($),xe=R.getClearAlpha(),xe<1&&R.setClearColor(16777215,.5),R.clear(),lt&&Ae.render(W);let We=R.toneMapping;R.toneMapping=Tn;let ct=O.viewport;if(O.viewport!==void 0&&(O.viewport=void 0),v.setupLightsView(O),ae===!0&&Z.setGlobalState(R.clippingPlanes,O),Na(b,W,O),Xe.updateMultisampleRenderTarget(fe),Xe.updateRenderTargetMipmap(fe),at.has("WEBGL_multisampled_render_to_texture")===!1){let Ce=!1;for(let ot=0,zt=P.length;ot<zt;ot++){let St=P[ot],{object:yt,geometry:Kt,material:Re,group:nn}=St;if(Re.side===cn&&yt.layers.test(O.layers)){let mt=Re.side;Re.side=ln,Re.needsUpdate=!0,$u(yt,W,O,Kt,Re,nn),Re.side=mt,Re.needsUpdate=!0,Ce=!0}}Ce===!0&&(Xe.updateMultisampleRenderTarget(fe),Xe.updateRenderTargetMipmap(fe))}R.setRenderTarget(pe,be,Pe),R.setClearColor($,xe),ct!==void 0&&(O.viewport=ct),R.toneMapping=We}function Na(b,P,W){let O=P.isScene===!0?P.overrideMaterial:null;for(let H=0,fe=b.length;H<fe;H++){let Ee=b[H],{object:pe,geometry:be,group:Pe}=Ee,We=Ee.material;We.allowOverride===!0&&O!==null&&(We=O),pe.layers.test(W.layers)&&$u(pe,P,W,be,We,Pe)}}function $u(b,P,W,O,H,fe){U!==null&&H.isNodeMaterial&&U.setObject(b,H),b.onBeforeRender(R,P,W,O,H,fe),b.modelViewMatrix.multiplyMatrices(W.matrixWorldInverse,b.matrixWorld),b.normalMatrix.getNormalMatrix(b.modelViewMatrix),H.onBeforeRender(R,P,W,O,b,fe),H.transparent===!0&&H.side===cn&&H.forceSinglePass===!1?(H.side=ln,H.needsUpdate=!0,R.renderBufferDirect(W,P,O,H,b,fe),H.side=$n,H.needsUpdate=!0,R.renderBufferDirect(W,P,O,H,b,fe),H.side=cn):R.renderBufferDirect(W,P,O,H,b,fe),b.onAfterRender(R,P,W,O,H,fe)}function Ku(b){let P=0;for(let W of b)W.texture!==null&&P++;return P}function gr(b,P,W){P.isScene!==!0&&(P=rt);let O=Be.get(b),H=v.state.lights,fe=v.state.shadowsArray,Ee=H.state.version,pe=j.getParameters(b,H.state,fe,P,W,v.state.lightProbeGridArray),be=j.getProgramCacheKey(pe),Pe=O.programs;O.environment=b.isMeshStandardMaterial||b.isMeshLambertMaterial||b.isMeshPhongMaterial?P.environment:null,O.fog=P.fog;let We=b.isMeshStandardMaterial||b.isMeshLambertMaterial&&!b.envMap||b.isMeshPhongMaterial&&!b.envMap;O.envMap=C.get(b.envMap||O.environment,We),O.envMapRotation=O.environment!==null&&b.envMap===null?P.environmentRotation:b.envMapRotation,Pe===void 0&&(b.addEventListener("dispose",Qe),Pe=new Map,O.programs=Pe,O.programVariants=new Map);let ct=Pe.get(be);if(ct!==void 0){if(O.currentProgram===ct&&O.lightsStateVersion===Ee)return Ju(b,pe),ct}else pe.uniforms=j.getUniforms(b),U!==null&&b.isNodeMaterial&&U.build(b,W,pe),b.onBeforeCompile(pe,R),ct=j.acquireProgram(pe,be),Pe.set(be,ct),O.uniforms=pe.uniforms;let Ce=O.uniforms;return(!b.isShaderMaterial&&!b.isRawShaderMaterial||b.clipping===!0)&&(Ce.clippingPlanes=Z.uniform),Ju(b,pe),O.needsLights=Zp(b),O.lightsStateVersion=Ee,O.needsLights&&(Ce.ambientLightColor.value=H.state.ambient,Ce.sunLights.value=H.state.sun,Ce.sunLightShadows.value=H.state.sunShadow,Ce.directionalLights.value=H.state.directional,Ce.directionalLightShadows.value=H.state.directionalShadow,Ce.spotLights.value=H.state.spot,Ce.spotLightShadows.value=H.state.spotShadow,Ce.rectAreaLights.value=H.state.rectArea,Ce.ltc_1.value=H.state.rectAreaLTC1,Ce.ltc_2.value=H.state.rectAreaLTC2,Ce.pointLights.value=H.state.point,Ce.pointLightShadows.value=H.state.pointShadow,Ce.hemisphereLights.value=H.state.hemi,Ce.sunShadowMatrix.value=H.state.sunShadowMatrix,Ce.sunShadowCascade.value=H.state.sunShadowCascade,Ce.directionalShadowMatrix.value=H.state.directionalShadowMatrix,Ce.spotLightMatrix.value=H.state.spotLightMatrix,Ce.spotLightMap.value=H.state.spotLightMap,Ce.pointShadowMatrix.value=H.state.pointShadowMatrix),O.numLightProbeGrids=Ku(v.state.lightProbeGridArray),O.currentProgram=ct,O.uniformsList=null,ct}function Yp(b,P,W,O,H){let fe=Be.get(b),Ee=fe.currentProgram.id+","+O+","+H,pe=fe.programVariants.get(Ee);return pe===void 0?(pe=gr(b,P,W),fe.programVariants.set(Ee,pe)):(fe.currentProgram=pe,fe.uniformsList=null,fe.outputColorSpace=O,fe.toneMapping=H),pe}function Zu(b){if(b.uniformsList===null){let P=b.currentProgram.getUniforms();b.uniformsList=tr.seqWithValue(P.seq,b.uniforms)}return b.uniformsList}function Ju(b,P){let W=Be.get(b);W.outputColorSpace=P.outputColorSpace,W.batching=P.batching,W.batchingColor=P.batchingColor,W.instancing=P.instancing,W.instancingColor=P.instancingColor,W.instancingMorph=P.instancingMorph,W.skinning=P.skinning,W.morphTargets=P.morphTargets,W.morphNormals=P.morphNormals,W.morphColors=P.morphColors,W.morphTargetsCount=P.morphTargetsCount,W.numClippingPlanes=P.numClippingPlanes,W.numIntersection=P.numClipIntersection,W.vertexAlphas=P.vertexAlphas,W.vertexTangents=P.vertexTangents,W.toneMapping=P.toneMapping}function $p(b,P,W,O,H){P.isScene!==!0&&(P=rt),Xe.resetTextureUnits();let fe=P.fog,Ee=O.isMeshStandardMaterial||O.isMeshLambertMaterial||O.isMeshPhongMaterial?P.environment:null,pe=J===null?R.outputColorSpace:J.isXRRenderTarget===!0?J.texture.colorSpace:it.workingColorSpace,be=O.isMeshStandardMaterial||O.isMeshLambertMaterial&&!O.envMap||O.isMeshPhongMaterial&&!O.envMap,Pe=C.get(O.envMap||Ee,be),We=O.vertexColors===!0&&!!W.attributes.color&&W.attributes.color.itemSize===4,ct=!!W.attributes.tangent&&(!!O.normalMap||O.anisotropy>0),Ce=!!W.morphAttributes.position,ot=!!W.morphAttributes.normal,zt=!!W.morphAttributes.color,St=Tn;O.toneMapped&&(J===null||J.isXRRenderTarget===!0)&&(St=R.toneMapping);let yt=W.morphAttributes.position||W.morphAttributes.normal||W.morphAttributes.color,Kt=yt!==void 0?yt.length:0,Re=Be.get(O),nn=v.state.lights;if(ae===!0&&(we===!0||b!==Q)){let At=b===Q&&O.id===X;Z.setState(O,b,At)}let mt=!1,Gi=!1;O.version===Re.__version?Re.needsLights&&Re.lightsStateVersion!==nn.state.version||H.isBatchedMesh&&Re.batching===!1||!H.isBatchedMesh&&Re.batching===!0||H.isBatchedMesh&&Re.batchingColor===!0&&H._colorsTexture===null||H.isBatchedMesh&&Re.batchingColor===!1&&H._colorsTexture!==null||H.isInstancedMesh&&Re.instancing===!1||!H.isInstancedMesh&&Re.instancing===!0||H.isSkinnedMesh&&Re.skinning===!1||!H.isSkinnedMesh&&Re.skinning===!0||H.isInstancedMesh&&Re.instancingColor===!0&&H.instanceColor===null||H.isInstancedMesh&&Re.instancingColor===!1&&H.instanceColor!==null||H.isInstancedMesh&&Re.instancingMorph===!0&&H.morphTexture===null||H.isInstancedMesh&&Re.instancingMorph===!1&&H.morphTexture!==null||Re.envMap!==Pe||O.fog===!0&&Re.fog!==fe||Re.numClippingPlanes!==void 0&&(Re.numClippingPlanes!==Z.numPlanes||Re.numIntersection!==Z.numIntersection)||Re.vertexAlphas!==We||Re.vertexTangents!==ct||Re.morphTargets!==Ce||Re.morphNormals!==ot||Re.morphColors!==zt||Re.morphTargetsCount!==Kt||Re.numLightProbeGrids!==Ku(v.state.lightProbeGridArray)?mt=!0:(Re.outputColorSpace!==pe||Re.toneMapping!==St)&&(Gi=!0):(mt=!0,Re.__version=O.version);let Zt=Re.currentProgram;(mt===!0||Gi===!0)&&(Zt=Gi===!0?Yp(O,P,H,pe,St):gr(O,P,H),U&&O.isNodeMaterial&&U.onUpdateProgram(O,Zt,Re));let Da=!1,bi=!1,Hi=!1,ut=Zt.getUniforms(),Xt=Re.uniforms;if(oe.useProgram(Zt.program)&&(Da=!0,bi=!0,Hi=!0),O.id!==X&&(X=O.id,bi=!0),Da||Q!==b){oe.buffers.depth.getReversed()&&b.reversedDepth!==!0&&(b._reversedDepth=!0,b.updateProjectionMatrix()),ut.setValue(L,"projectionMatrix",b.projectionMatrix),ut.setValue(L,"viewMatrix",b.matrixWorldInverse);let Ot=ut.map.cameraPosition;Ot!==void 0&&Ot.setValue(L,$e.setFromMatrixPosition(b.matrixWorld)),_t.logarithmicDepthBuffer&&ut.setValue(L,"logDepthBufFC",2/(Math.log(b.far+1)/Math.LN2)),(O.isMeshPhongMaterial||O.isMeshToonMaterial||O.isMeshLambertMaterial||O.isMeshBasicMaterial||O.isMeshStandardMaterial||O.isShaderMaterial)&&ut.setValue(L,"isOrthographic",b.isOrthographicCamera===!0),Q!==b&&(Q=b,bi=!0,Hi=!0)}if(Re.needsLights&&(nn.state.sunShadowMap.length>0&&ut.setValue(L,"sunShadowMap",nn.state.sunShadowMap,Xe),nn.state.directionalShadowMap.length>0&&ut.setValue(L,"directionalShadowMap",nn.state.directionalShadowMap,Xe),nn.state.spotShadowMap.length>0&&ut.setValue(L,"spotShadowMap",nn.state.spotShadowMap,Xe),nn.state.pointShadowMap.length>0&&ut.setValue(L,"pointShadowMap",nn.state.pointShadowMap,Xe)),H.isSkinnedMesh){ut.setOptional(L,H,"bindMatrix"),ut.setOptional(L,H,"bindMatrixInverse");let At=H.skeleton;At&&(At.boneTexture===null&&At.computeBoneTexture(),ut.setValue(L,"boneTexture",At.boneTexture,Xe))}H.isBatchedMesh&&(ut.setOptional(L,H,"batchingTexture"),ut.setValue(L,"batchingTexture",H._matricesTexture,Xe),ut.setOptional(L,H,"batchingIdTexture"),ut.setValue(L,"batchingIdTexture",H._indirectTexture,Xe),ut.setOptional(L,H,"batchingColorTexture"),H._colorsTexture!==null&&ut.setValue(L,"batchingColorTexture",H._colorsTexture,Xe));let Cn=W.morphAttributes;if((Cn.position!==void 0||Cn.normal!==void 0||Cn.color!==void 0)&&z.update(H,W,Zt),(bi||Re.receiveShadow!==H.receiveShadow)&&(Re.receiveShadow=H.receiveShadow,ut.setValue(L,"receiveShadow",H.receiveShadow)),(O.isMeshStandardMaterial||O.isMeshLambertMaterial||O.isMeshPhongMaterial)&&O.envMap===null&&P.environment!==null&&(Xt.envMapIntensity.value=P.environmentIntensity),Xt.dfgLUT!==void 0&&(Xt.dfgLUT.value=p2()),bi){if(ut.setValue(L,"toneMappingExposure",R.toneMappingExposure),Re.needsLights&&Kp(Xt,Hi),fe&&O.fog===!0&&le.refreshFogUniforms(Xt,fe),le.refreshMaterialUniforms(Xt,O,_e,Ne,v.state.transmissionRenderTarget[b.id]),Re.needsLights&&Re.numLightProbeGrids>0){let At=_,Ot=0;for(let Fn of v.state.lightProbeGridArray)Fn.texture!==null&&(At.textures[Ot]=Fn.texture,At.min[Ot]=Fn.boundingBox.min,At.max[Ot]=Fn.boundingBox.max,At.resolution[Ot]=Fn.resolution,At.intensity[Ot]=Fn.intensity,Ot++);for(let Fn in At)At[Fn].length=Ot;Xt.probesSH.value=At.textures,Xt.probesMin.value=At.min,Xt.probesMax.value=At.max,Xt.probesResolution.value=At.resolution,Xt.probesIntensity.value=At.intensity}tr.upload(L,Zu(Re),Xt,Xe)}if(O.isShaderMaterial&&O.uniformsNeedUpdate===!0&&(tr.upload(L,Zu(Re),Xt,Xe),O.uniformsNeedUpdate=!1),O.isSpriteMaterial&&ut.setValue(L,"center",H.center),ut.setValue(L,"modelViewMatrix",H.modelViewMatrix),ut.setValue(L,"normalMatrix",H.normalMatrix),ut.setValue(L,"modelMatrix",H.matrixWorld),O.uniformsGroups!==void 0){let At=O.uniformsGroups;for(let Ot=0,Fn=At.length;Ot<Fn;Ot++){let Qu=At[Ot];ye.update(Qu,Zt),ye.bind(Qu,Zt)}}return Zt}function Kp(b,P){b.ambientLightColor.needsUpdate=P,b.sunLights.needsUpdate=P,b.sunLightShadows.needsUpdate=P,b.directionalLights.needsUpdate=P,b.directionalLightShadows.needsUpdate=P,b.pointLights.needsUpdate=P,b.pointLightShadows.needsUpdate=P,b.spotLights.needsUpdate=P,b.spotLightShadows.needsUpdate=P,b.rectAreaLights.needsUpdate=P,b.hemisphereLights.needsUpdate=P}function Zp(b){return b.isMeshLambertMaterial||b.isMeshToonMaterial||b.isMeshPhongMaterial||b.isMeshStandardMaterial||b.isShadowMaterial||b.isShaderMaterial&&b.lights===!0}this.getActiveCubeFace=function(){return Y},this.getActiveMipmapLevel=function(){return B},this.getRenderTarget=function(){return J},this.setRenderTargetTextures=function(b,P,W){let O=Be.get(b);O.__autoAllocateDepthBuffer=b.resolveDepthBuffer===!1,O.__autoAllocateDepthBuffer===!1&&(O.__useRenderToTexture=!1),Be.get(b.texture).__webglTexture=P,Be.get(b.depthTexture).__webglTexture=O.__autoAllocateDepthBuffer?void 0:W,O.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(b,P){let W=Be.get(b);W.__webglFramebuffer=P,W.__useDefaultFramebuffer=P===void 0},this.setRenderTarget=function(b,P=0,W=0){J=b,Y=P,B=W;let O=null,H=!1,fe=!1;if(b){let pe=Be.get(b);if(pe.__useDefaultFramebuffer!==void 0){oe.bindFramebuffer(L.FRAMEBUFFER,pe.__webglFramebuffer),ce.copy(b.viewport),Me.copy(b.scissor),Ye=b.scissorTest,oe.viewport(ce),oe.scissor(Me),oe.setScissorTest(Ye),X=-1;return}else if(pe.__webglFramebuffer===void 0)Xe.setupRenderTarget(b);else if(pe.__hasExternalTextures)Xe.rebindTextures(b,Be.get(b.texture).__webglTexture,Be.get(b.depthTexture).__webglTexture);else if(b.depthBuffer){let We=b.depthTexture;if(pe.__boundDepthTexture!==We){if(We!==null&&Be.has(We)&&(b.width!==We.image.width||b.height!==We.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Xe.setupDepthRenderbuffer(b)}}let be=b.texture;(be.isData3DTexture||be.isDataArrayTexture||be.isCompressedArrayTexture)&&(fe=!0);let Pe=Be.get(b).__webglFramebuffer;b.isWebGLCubeRenderTarget?(Array.isArray(Pe[P])?O=Pe[P][W]:O=Pe[P],H=!0):b.samples>0&&Xe.useMultisampledRTT(b)===!1?O=Be.get(b).__webglMultisampledFramebuffer:Array.isArray(Pe)?O=Pe[W]:O=Pe,ce.copy(b.viewport),Me.copy(b.scissor),Ye=b.scissorTest}else ce.copy(Oe).multiplyScalar(_e).round(),Me.copy(nt).multiplyScalar(_e).round(),Ye=ht;if(W!==0&&(O=k),oe.bindFramebuffer(L.FRAMEBUFFER,O)&&oe.drawBuffers(b,O),oe.viewport(ce),oe.scissor(Me),oe.setScissorTest(Ye),H){let pe=Be.get(b.texture);L.framebufferTexture2D(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_CUBE_MAP_POSITIVE_X+P,pe.__webglTexture,W)}else if(fe){let pe=P;for(let be=0;be<b.textures.length;be++){let Pe=Be.get(b.textures[be]);L.framebufferTextureLayer(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0+be,Pe.__webglTexture,W,pe)}}else if(b!==null&&W!==0){let pe=Be.get(b.texture);L.framebufferTexture2D(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,pe.__webglTexture,W)}X=-1};function ju(b){let P=Be.get(b);return(P.__readFormat!==b.format||P.__readType!==b.type)&&(P.__readFormat=b.format,P.__readType=b.type,P.__formatReadable=_t.textureFormatReadable(b.format),P.__typeReadable=_t.textureTypeReadable(b.type)),P}this.readRenderTargetPixels=function(b,P,W,O,H,fe,Ee,pe=0){if(!(b&&b.isWebGLRenderTarget)){Ge("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let be=Be.get(b).__webglFramebuffer;if(b.isWebGLCubeRenderTarget&&Ee!==void 0&&(be=be[Ee]),Array.isArray(be)&&(be=be[0]),be){let Pe=oe.getBoundFramebuffer(L.READ_FRAMEBUFFER);oe.bindFramebuffer(L.READ_FRAMEBUFFER,be);try{let We=b.textures[pe],ct=We.format,Ce=We.type;b.textures.length>1&&L.readBuffer(L.COLOR_ATTACHMENT0+pe);let ot=ju(We);if(ot.__formatReadable===!1){Ge("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(ot.__typeReadable===!1){Ge("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}P>=0&&P<=b.width-O&&W>=0&&W<=b.height-H&&L.readPixels(P,W,O,H,se.convert(ct),se.convert(Ce),fe)}finally{oe.bindFramebuffer(L.READ_FRAMEBUFFER,Pe)}}},this.readRenderTargetPixelsAsync=async function(b,P,W,O,H,fe,Ee,pe=0){if(!(b&&b.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let be=Be.get(b).__webglFramebuffer;if(b.isWebGLCubeRenderTarget&&Ee!==void 0&&(be=be[Ee]),Array.isArray(be)&&(be=be[0]),be)if(P>=0&&P<=b.width-O&&W>=0&&W<=b.height-H){let Pe=oe.getBoundFramebuffer(L.READ_FRAMEBUFFER);oe.bindFramebuffer(L.READ_FRAMEBUFFER,be);let We=b.textures[pe],ct=We.format,Ce=We.type;b.textures.length>1&&L.readBuffer(L.COLOR_ATTACHMENT0+pe);let ot=ju(We);if(ot.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(ot.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let zt=L.createBuffer();L.bindBuffer(L.PIXEL_PACK_BUFFER,zt),L.bufferData(L.PIXEL_PACK_BUFFER,fe.byteLength,L.STREAM_READ),L.readPixels(P,W,O,H,se.convert(ct),se.convert(Ce),0),L.bindBuffer(L.PIXEL_PACK_BUFFER,null),oe.bindFramebuffer(L.READ_FRAMEBUFFER,Pe);let St=L.fenceSync(L.SYNC_GPU_COMMANDS_COMPLETE,0);return L.flush(),await If(L,St,4),L.bindBuffer(L.PIXEL_PACK_BUFFER,zt),L.getBufferSubData(L.PIXEL_PACK_BUFFER,0,fe),L.bindBuffer(L.PIXEL_PACK_BUFFER,null),L.deleteBuffer(zt),L.deleteSync(St),fe}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(b,P=null,W=0){let O=Math.pow(2,-W),H=Math.floor(b.image.width*O),fe=Math.floor(b.image.height*O),Ee=P!==null?P.x:0,pe=P!==null?P.y:0;Xe.setTexture2D(b,0),oe.activeTexture(L.TEXTURE0),L.copyTexSubImage2D(L.TEXTURE_2D,W,0,0,Ee,pe,H,fe),oe.unbindTexture()},this.copyTextureToTexture=function(b,P,W=null,O=null,H=0,fe=0){let Ee,pe,be,Pe,We,ct,Ce,ot,zt,St=b.isCompressedTexture?b.mipmaps[fe]:b.image;if(W!==null)Ee=W.max.x-W.min.x,pe=W.max.y-W.min.y,be=W.isBox3?W.max.z-W.min.z:1,Pe=W.min.x,We=W.min.y,ct=W.isBox3?W.min.z:0;else{let ut=Math.pow(2,-H);Ee=Math.floor(b.width*ut),pe=Math.floor(b.height*ut),b.isDataArrayTexture?be=St.depth:b.isData3DTexture?be=Math.floor(St.depth*ut):be=1,Pe=0,We=0,ct=0}O!==null?(Ce=O.x,ot=O.y,zt=O.z):(Ce=0,ot=0,zt=0);let yt=se.convert(P.format),Kt=se.convert(P.type),Re;P.isData3DTexture?(Xe.setTexture3D(P,0),Re=L.TEXTURE_3D):P.isDataArrayTexture||P.isCompressedArrayTexture?(Xe.setTexture2DArray(P,0),Re=L.TEXTURE_2D_ARRAY):(Xe.setTexture2D(P,0),Re=L.TEXTURE_2D),oe.activeTexture(L.TEXTURE0),oe.pixelStorei(L.UNPACK_FLIP_Y_WEBGL,P.flipY),oe.pixelStorei(L.UNPACK_PREMULTIPLY_ALPHA_WEBGL,P.premultiplyAlpha),oe.pixelStorei(L.UNPACK_ALIGNMENT,P.unpackAlignment);let nn=oe.getParameter(L.UNPACK_ROW_LENGTH),mt=oe.getParameter(L.UNPACK_IMAGE_HEIGHT),Gi=oe.getParameter(L.UNPACK_SKIP_PIXELS),Zt=oe.getParameter(L.UNPACK_SKIP_ROWS),Da=oe.getParameter(L.UNPACK_SKIP_IMAGES);oe.pixelStorei(L.UNPACK_ROW_LENGTH,St.width),oe.pixelStorei(L.UNPACK_IMAGE_HEIGHT,St.height),oe.pixelStorei(L.UNPACK_SKIP_PIXELS,Pe),oe.pixelStorei(L.UNPACK_SKIP_ROWS,We),oe.pixelStorei(L.UNPACK_SKIP_IMAGES,ct);let bi=b.isDataArrayTexture||b.isData3DTexture,Hi=P.isDataArrayTexture||P.isData3DTexture;if(b.isDepthTexture){let ut=Be.get(b),Xt=Be.get(P),Cn=Be.get(ut.__renderTarget),At=Be.get(Xt.__renderTarget);oe.bindFramebuffer(L.READ_FRAMEBUFFER,Cn.__webglFramebuffer),oe.bindFramebuffer(L.DRAW_FRAMEBUFFER,At.__webglFramebuffer);for(let Ot=0;Ot<be;Ot++)bi&&(L.framebufferTextureLayer(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,Be.get(b).__webglTexture,H,ct+Ot),L.framebufferTextureLayer(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,Be.get(P).__webglTexture,fe,zt+Ot)),L.blitFramebuffer(Pe,We,Pe+Ee,We+pe,Ce,ot,Ce+Ee,ot+pe,L.DEPTH_BUFFER_BIT,L.NEAREST);oe.bindFramebuffer(L.READ_FRAMEBUFFER,null),oe.bindFramebuffer(L.DRAW_FRAMEBUFFER,null)}else if(H!==0||b.isRenderTargetTexture||Be.has(b)){let ut=Be.get(b),Xt=Be.get(P);oe.bindFramebuffer(L.READ_FRAMEBUFFER,G),oe.bindFramebuffer(L.DRAW_FRAMEBUFFER,V);for(let Cn=0;Cn<be;Cn++)bi?L.framebufferTextureLayer(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,ut.__webglTexture,H,ct+Cn):L.framebufferTexture2D(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,ut.__webglTexture,H),Hi?L.framebufferTextureLayer(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,Xt.__webglTexture,fe,zt+Cn):L.framebufferTexture2D(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,Xt.__webglTexture,fe),H!==0?L.blitFramebuffer(Pe,We,Pe+Ee,We+pe,Ce,ot,Ce+Ee,ot+pe,L.COLOR_BUFFER_BIT,L.NEAREST):Hi?L.copyTexSubImage3D(Re,fe,Ce,ot,zt+Cn,Pe,We,Ee,pe):L.copyTexSubImage2D(Re,fe,Ce,ot,Pe,We,Ee,pe);oe.bindFramebuffer(L.READ_FRAMEBUFFER,null),oe.bindFramebuffer(L.DRAW_FRAMEBUFFER,null)}else Hi?b.isDataTexture||b.isData3DTexture?L.texSubImage3D(Re,fe,Ce,ot,zt,Ee,pe,be,yt,Kt,St.data):P.isCompressedArrayTexture?L.compressedTexSubImage3D(Re,fe,Ce,ot,zt,St.width,St.height,be,yt,St.data):L.texSubImage3D(Re,fe,Ce,ot,zt,Ee,pe,be,yt,Kt,St):b.isDataTexture?L.texSubImage2D(L.TEXTURE_2D,fe,Ce,ot,Ee,pe,yt,Kt,St.data):b.isCompressedTexture?L.compressedTexSubImage2D(L.TEXTURE_2D,fe,Ce,ot,St.width,St.height,yt,St.data):L.texSubImage2D(L.TEXTURE_2D,fe,Ce,ot,Ee,pe,yt,Kt,St);oe.pixelStorei(L.UNPACK_ROW_LENGTH,nn),oe.pixelStorei(L.UNPACK_IMAGE_HEIGHT,mt),oe.pixelStorei(L.UNPACK_SKIP_PIXELS,Gi),oe.pixelStorei(L.UNPACK_SKIP_ROWS,Zt),oe.pixelStorei(L.UNPACK_SKIP_IMAGES,Da),fe===0&&P.generateMipmaps===!0&&P.mipmapsAutoUpdate===!0&&L.generateMipmap(Re),oe.unbindTexture()},this.initRenderTarget=function(b){Be.get(b).__webglFramebuffer===void 0&&Xe.setupRenderTarget(b)},this.initTexture=function(b){b.isCubeTexture?Xe.setTextureCube(b,0):b.isData3DTexture?Xe.setTexture3D(b,0):b.isDataArrayTexture||b.isCompressedArrayTexture?Xe.setTexture2DArray(b,0):Xe.setTexture2D(b,0),oe.unbindTexture()},this.resetState=function(){Y=0,B=0,J=null,oe.reset(),ge.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Sn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=it._getDrawingBufferColorSpace(e),t.unpackColorSpace=it._getUnpackColorSpace()}};function vp(i,e=!1){let t=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},a={},o=i[0].morphTargetsRelative,l=new kt;l.morphTargetsRelative=o;let c=0;for(let h=0;h<i.length;++h){let u=i[h],d=0,f=0;if(t!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let p in u.attributes){if(!n.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+p+'" attribute exists among all geometries, or in none of them.'),null;r[p]===void 0&&(r[p]=[]),r[p].push(u.attributes[p]),d++}if(d!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(o!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let p in u.morphAttributes){if(!s.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;if(u.morphAttributes[p].length!==i[0].morphAttributes[p].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have the same number of morph targets for the "'+p+'" morph attribute.'),null;a[p]===void 0&&(a[p]=[]),a[p].push(u.morphAttributes[p]),f++}if(f!==s.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of morph attributes."),null;if(e){let p;if(t)p=u.index.count;else if(u.attributes.position!==void 0)p=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,p,h),c+=p}}if(t){let h=0,u=[];for(let d=0;d<i.length;++d){let f=i[d].index;for(let p=0;p<f.count;++p)u.push(f.getX(p)+h);h+=i[d].attributes.position.count}l.setIndex(u)}for(let h in r){let u=yp(r[h]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;l.setAttribute(h,u)}for(let h in a){let u=a[h][0].length;if(u!==0){l.morphAttributes=l.morphAttributes||{},l.morphAttributes[h]=[];for(let d=0;d<u;++d){let f=[];for(let y=0;y<a[h].length;++y)f.push(a[h][y][d]);let p=yp(f);if(!p)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;l.morphAttributes[h].push(p)}}}return l}function yp(i){let e,t,n,s=-1,r=0;for(let c=0;c<i.length;++c){let h=i[c];if(e===void 0&&(e=h.array.constructor),e!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=h.itemSize),t!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;let u=h.isInterleavedBufferAttribute?Qt:h.gpuType;if(s===-1&&(s=u),s!==u)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*t}let a=new e(r),o=new Ft(a,t,n),l=0;for(let c=0;c<i.length;++c){let h=i[c];if(h.isInterleavedBufferAttribute){let u=l/t;for(let d=0,f=h.count;d<f;d++)for(let p=0;p<t;p++){let y=h.getComponent(d,p);o.setComponent(d+u,p,y)}}else a.set(h.array,l);l+=h.count*t}return s!==void 0&&(o.gpuType=s),o}var g2=new Float64Array(1),Gy=new Int32Array(g2.buffer);function Zh(i,e){if(e===vh)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),i;if(e===er||e===va){let t=i.getIndex();if(t===null){let r=[],a=i.getAttribute("position");if(a!==void 0){for(let o=0;o<a.count;o++)r.push(o);i.setIndex(r),t=i.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),i}let n=t.count-2,s=[];if(e===er)for(let r=1;r<=n;r++)s.push(t.getX(0)),s.push(t.getX(r)),s.push(t.getX(r+1));else for(let r=0;r<n;r++)r%2===0?(s.push(t.getX(r)),s.push(t.getX(r+1)),s.push(t.getX(r+2))):(s.push(t.getX(r+2)),s.push(t.getX(r+1)),s.push(t.getX(r)));return s.length/3!==n&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles."),i.setIndex(s),i.clearGroups(),i}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",e),i}function Mp(i){let e=new Map,t=new Map,n=i.clone();return Sp(i,n,function(s,r){e.set(r,s),t.set(s,r)}),n.traverse(function(s){if(!s.isSkinnedMesh)return;let r=s,a=e.get(s),o=a.skeleton.bones;r.skeleton=a.skeleton.clone(),r.bindMatrix.copy(a.bindMatrix),r.skeleton.bones=o.map(function(l){return t.get(l)}),r.bind(r.skeleton,r.bindMatrix)}),n}function Sp(i,e,t){t(i,e);for(let n=0;n<i.children.length;n++)Sp(i.children[n],e.children[n],t)}var Xl=class extends Yn{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(t){return new iu(t)}),this.register(function(t){return new su(t)}),this.register(function(t){return new ru(t)}),this.register(function(t){return new pu(t)}),this.register(function(t){return new mu(t)}),this.register(function(t){return new gu(t)}),this.register(function(t){return new ou(t)}),this.register(function(t){return new lu(t)}),this.register(function(t){return new cu(t)}),this.register(function(t){return new hu(t)}),this.register(function(t){return new nu(t)}),this.register(function(t){return new uu(t)}),this.register(function(t){return new au(t)}),this.register(function(t){return new fu(t)}),this.register(function(t){return new du(t)}),this.register(function(t){return new eu(t)}),this.register(function(t){return new ql(t,st.EXT_MESHOPT_COMPRESSION)}),this.register(function(t){return new ql(t,st.KHR_MESHOPT_COMPRESSION)}),this.register(function(t){return new xu(t)})}load(e,t,n,s){let r=this,a;if(this.resourcePath!=="")a=this.resourcePath;else if(this.path!==""){let c=_i.extractUrlBase(e);a=_i.resolveURL(c,this.path)}else a=_i.extractUrlBase(e);this.manager.itemStart(e);let o=function(c){s?s(c):console.error(c),r.manager.itemError(e),r.manager.itemEnd(e)},l=new Ys(this.manager);l.setPriority(this.priority),l.setCache(this.cache),l.setPath(this.path),l.setResponseType("arraybuffer"),l.setRequestHeader(this.requestHeader),l.setWithCredentials(this.withCredentials),l.load(e,function(c){try{r.parse(c,a,function(h){t(h),r.manager.itemEnd(e)},o)}catch(h){o(h)}},n,o)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,n,s){let r,a={},o={},l=new TextDecoder;if(typeof e=="string")r=JSON.parse(e);else if(e instanceof ArrayBuffer)if(l.decode(new Uint8Array(e,0,4))===Ep){try{a[st.KHR_BINARY_GLTF]=new _u(e)}catch(u){s&&s(u);return}r=JSON.parse(a[st.KHR_BINARY_GLTF].content)}else r=JSON.parse(l.decode(e));else r=e;if(r.asset===void 0||r.asset.version[0]<2){s&&s(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}let c=new Tu(r,{path:t||this.resourcePath||"",crossOrigin:this.crossOrigin,priority:this.priority,cache:this.cache,withCredentials:this.withCredentials,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});c.fileLoader.setRequestHeader(this.requestHeader);for(let h=0;h<this.pluginCallbacks.length;h++){let u=this.pluginCallbacks[h](c);u.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),o[u.name]=u,a[u.name]=!0}if(r.extensionsUsed)for(let h=0;h<r.extensionsUsed.length;++h){let u=r.extensionsUsed[h],d=r.extensionsRequired||[];switch(u){case st.KHR_MATERIALS_UNLIT:a[u]=new tu;break;case st.KHR_DRACO_MESH_COMPRESSION:a[u]=new yu(r,this.dracoLoader);break;case st.KHR_TEXTURE_TRANSFORM:a[u]=new vu;break;case st.KHR_MESH_QUANTIZATION:a[u]=new Mu;break;default:d.indexOf(u)>=0&&o[u]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+u+'".')}}c.setExtensions(a),c.setPlugins(o),c.parse(n,s)}parseAsync(e,t){let n=this;return new Promise(function(s,r){n.parse(e,t,s,r)})}};function x2(){let i={};return{get:function(e){return i[e]},add:function(e,t){i[e]=t},remove:function(e){delete i[e]},removeAll:function(){i={}}}}function Rt(i,e,t){let n=i.json.materials[e];return n.extensions&&n.extensions[t]?n.extensions[t]:null}var st={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DIFFUSE_ROUGHNESS:"KHR_materials_diffuse_roughness",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",KHR_MESHOPT_COMPRESSION:"KHR_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"},eu=class{constructor(e){this.parser=e,this.name=st.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){let e=this.parser,t=this.parser.json.nodes||[];for(let n=0,s=t.length;n<s;n++){let r=t[n];r.extensions&&r.extensions[this.name]&&r.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,r.extensions[this.name].light)}}_loadLight(e){let t=this.parser,n="light:"+e,s=t.cache.get(n);if(s)return s;let r=t.json,l=((r.extensions&&r.extensions[this.name]||{}).lights||[])[e],c,h=new Le(16777215);l.color!==void 0&&h.setRGB(l.color[0],l.color[1],l.color[2],rn);let u=l.range!==void 0?l.range:0;switch(l.type){case"directional":c=new Pi(h),c.target.position.set(0,0,-1),c.add(c.target);break;case"point":c=new ca(h),c.distance=u;break;case"spot":c=new la(h),c.distance=u,l.spot=l.spot||{},l.spot.innerConeAngle=l.spot.innerConeAngle!==void 0?l.spot.innerConeAngle:0,l.spot.outerConeAngle=l.spot.outerConeAngle!==void 0?l.spot.outerConeAngle:Math.PI/4,c.angle=l.spot.outerConeAngle,c.penumbra=1-l.spot.innerConeAngle/l.spot.outerConeAngle,c.target.position.set(0,0,-1),c.add(c.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+l.type)}return c.position.set(0,0,0),Qn(c,l),l.intensity!==void 0&&(c.intensity=l.intensity),c.name=t.createUniqueName(l.name||"light_"+e),s=Promise.resolve(c),t.cache.add(n,s),s}getDependency(e,t){if(e==="light")return this._loadLight(t)}createNodeAttachment(e){let t=this,n=this.parser,r=n.json.nodes[e],o=(r.extensions&&r.extensions[this.name]||{}).light;return o===void 0?null:this._loadLight(o).then(function(l){return n._getNodeRef(t.cache,o,l)})}},tu=class{constructor(){this.name=st.KHR_MATERIALS_UNLIT}getMaterialType(){return wn}extendParams(e,t,n){let s=[];e.color=new Le(1,1,1),e.opacity=1;let r=t.pbrMetallicRoughness;if(r){if(Array.isArray(r.baseColorFactor)){let a=r.baseColorFactor;e.color.setRGB(a[0],a[1],a[2],rn),e.opacity=a[3]}r.baseColorTexture!==void 0&&s.push(n.assignTexture(e,"map",r.baseColorTexture,Bt))}return Promise.all(s)}},nu=class{constructor(e){this.parser=e,this.name=st.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){let n=Rt(this.parser,e,this.name);return n===null||n.emissiveStrength!==void 0&&(t.emissiveIntensity=n.emissiveStrength),Promise.resolve()}},iu=class{constructor(e){this.parser=e,this.name=st.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){return Rt(this.parser,e,this.name)!==null?on:null}extendMaterialParams(e,t){let n=Rt(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];if(n.clearcoatFactor!==void 0&&(t.clearcoat=n.clearcoatFactor),n.clearcoatTexture!==void 0&&s.push(this.parser.assignTexture(t,"clearcoatMap",n.clearcoatTexture)),n.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=n.clearcoatRoughnessFactor),n.clearcoatRoughnessTexture!==void 0&&s.push(this.parser.assignTexture(t,"clearcoatRoughnessMap",n.clearcoatRoughnessTexture)),n.clearcoatNormalTexture!==void 0&&(s.push(this.parser.assignTexture(t,"clearcoatNormalMap",n.clearcoatNormalTexture)),n.clearcoatNormalTexture.scale!==void 0)){let r=n.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new re(r,r)}return Promise.all(s)}},su=class{constructor(e){this.parser=e,this.name=st.KHR_MATERIALS_DIFFUSE_ROUGHNESS}getMaterialType(e){return Rt(this.parser,e,this.name)!==null?on:null}extendMaterialParams(e,t){let n=Rt(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];return t.diffuseRoughness=n.diffuseRoughnessFactor!==void 0?n.diffuseRoughnessFactor:0,n.diffuseRoughnessTexture!==void 0&&s.push(this.parser.assignTexture(t,"diffuseRoughnessMap",n.diffuseRoughnessTexture)),Promise.all(s)}},ru=class{constructor(e){this.parser=e,this.name=st.KHR_MATERIALS_DISPERSION}getMaterialType(e){return Rt(this.parser,e,this.name)!==null?on:null}extendMaterialParams(e,t){let n=Rt(this.parser,e,this.name);return n===null||(t.dispersion=n.dispersion!==void 0?n.dispersion:0),Promise.resolve()}},au=class{constructor(e){this.parser=e,this.name=st.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){return Rt(this.parser,e,this.name)!==null?on:null}extendMaterialParams(e,t){let n=Rt(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];return n.iridescenceFactor!==void 0&&(t.iridescence=n.iridescenceFactor),n.iridescenceTexture!==void 0&&s.push(this.parser.assignTexture(t,"iridescenceMap",n.iridescenceTexture)),n.iridescenceIor!==void 0&&(t.iridescenceIOR=n.iridescenceIor),n.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessMinimum=n.iridescenceThicknessMinimum),n.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessMaximum=n.iridescenceThicknessMaximum),n.iridescenceThicknessTexture!==void 0&&s.push(this.parser.assignTexture(t,"iridescenceThicknessMap",n.iridescenceThicknessTexture)),Promise.all(s)}},ou=class{constructor(e){this.parser=e,this.name=st.KHR_MATERIALS_SHEEN}getMaterialType(e){return Rt(this.parser,e,this.name)!==null?on:null}extendMaterialParams(e,t){let n=Rt(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];if(t.sheenColor=new Le(0,0,0),t.sheenRoughness=0,t.sheen=1,n.sheenColorFactor!==void 0){let r=n.sheenColorFactor;t.sheenColor.setRGB(r[0],r[1],r[2],rn)}return n.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=n.sheenRoughnessFactor),n.sheenColorTexture!==void 0&&s.push(this.parser.assignTexture(t,"sheenColorMap",n.sheenColorTexture,Bt)),n.sheenRoughnessTexture!==void 0&&s.push(this.parser.assignTexture(t,"sheenRoughnessMap",n.sheenRoughnessTexture)),Promise.all(s)}},lu=class{constructor(e){this.parser=e,this.name=st.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){return Rt(this.parser,e,this.name)!==null?on:null}extendMaterialParams(e,t){let n=Rt(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];return n.transmissionFactor!==void 0&&(t.transmission=n.transmissionFactor),n.transmissionTexture!==void 0&&s.push(this.parser.assignTexture(t,"transmissionMap",n.transmissionTexture)),Promise.all(s)}},cu=class{constructor(e){this.parser=e,this.name=st.KHR_MATERIALS_VOLUME}getMaterialType(e){return Rt(this.parser,e,this.name)!==null?on:null}extendMaterialParams(e,t){let n=Rt(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];t.thickness=n.thicknessFactor!==void 0?n.thicknessFactor:0,n.thicknessTexture!==void 0&&s.push(this.parser.assignTexture(t,"thicknessMap",n.thicknessTexture)),t.attenuationDistance=n.attenuationDistance||1/0;let r=n.attenuationColor||[1,1,1];return t.attenuationColor=new Le().setRGB(r[0],r[1],r[2],rn),Promise.all(s)}},hu=class{constructor(e){this.parser=e,this.name=st.KHR_MATERIALS_IOR}getMaterialType(e){return Rt(this.parser,e,this.name)!==null?on:null}extendMaterialParams(e,t){let n=Rt(this.parser,e,this.name);return n===null||(t.ior=n.ior!==void 0?n.ior:1.5,t.ior===0&&(t.ior=1e3)),Promise.resolve()}},uu=class{constructor(e){this.parser=e,this.name=st.KHR_MATERIALS_SPECULAR}getMaterialType(e){return Rt(this.parser,e,this.name)!==null?on:null}extendMaterialParams(e,t){let n=Rt(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];t.specularIntensity=n.specularFactor!==void 0?n.specularFactor:1,n.specularTexture!==void 0&&s.push(this.parser.assignTexture(t,"specularIntensityMap",n.specularTexture));let r=n.specularColorFactor||[1,1,1];return t.specularColor=new Le().setRGB(r[0],r[1],r[2],rn),n.specularColorTexture!==void 0&&s.push(this.parser.assignTexture(t,"specularColorMap",n.specularColorTexture,Bt)),Promise.all(s)}},du=class{constructor(e){this.parser=e,this.name=st.EXT_MATERIALS_BUMP}getMaterialType(e){return Rt(this.parser,e,this.name)!==null?on:null}extendMaterialParams(e,t){let n=Rt(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];return t.bumpScale=n.bumpFactor!==void 0?n.bumpFactor:1,n.bumpTexture!==void 0&&s.push(this.parser.assignTexture(t,"bumpMap",n.bumpTexture)),Promise.all(s)}},fu=class{constructor(e){this.parser=e,this.name=st.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){return Rt(this.parser,e,this.name)!==null?on:null}extendMaterialParams(e,t){let n=Rt(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];return n.anisotropyStrength!==void 0&&(t.anisotropy=n.anisotropyStrength),n.anisotropyRotation!==void 0&&(t.anisotropyRotation=n.anisotropyRotation),n.anisotropyTexture!==void 0&&s.push(this.parser.assignTexture(t,"anisotropyMap",n.anisotropyTexture)),Promise.all(s)}},pu=class{constructor(e){this.parser=e,this.name=st.KHR_TEXTURE_BASISU}loadTexture(e){let t=this.parser,n=t.json,s=n.textures[e];if(!s.extensions||!s.extensions[this.name])return null;let r=s.extensions[this.name],a=t.options.ktx2Loader;if(!a){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return t.loadTextureImage(e,r.source,a)}},mu=class{constructor(e){this.parser=e,this.name=st.EXT_TEXTURE_WEBP}loadTexture(e){let t=this.name,n=this.parser,s=n.json,r=s.textures[e];if(!r.extensions||!r.extensions[t])return null;let a=r.extensions[t],o=s.images[a.source],l=n.textureLoader;if(o.uri){let c=n.options.manager.getHandler(o.uri);c!==null&&(l=c)}return n.loadTextureImage(e,a.source,l)}},gu=class{constructor(e){this.parser=e,this.name=st.EXT_TEXTURE_AVIF}loadTexture(e){let t=this.name,n=this.parser,s=n.json,r=s.textures[e];if(!r.extensions||!r.extensions[t])return null;let a=r.extensions[t],o=s.images[a.source],l=n.textureLoader;if(o.uri){let c=n.options.manager.getHandler(o.uri);c!==null&&(l=c)}return n.loadTextureImage(e,a.source,l)}},ql=class{constructor(e,t){this.name=t,this.parser=e}loadBufferView(e){let t=this.parser.json,n=t.bufferViews[e];if(n.extensions&&n.extensions[this.name]){let s=n.extensions[this.name],r=this.parser.getDependency("buffer",s.buffer),a=this.parser.options.meshoptDecoder;if(!a||!a.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return r.then(function(o){let l=s.byteOffset||0,c=s.byteLength||0,h=s.count,u=s.byteStride,d=new Uint8Array(o,l,c);return a.decodeGltfBufferAsync?a.decodeGltfBufferAsync(h,u,d,s.mode,s.filter).then(function(f){return f.buffer}):a.ready.then(function(){let f=new ArrayBuffer(h*u);return a.decodeGltfBuffer(new Uint8Array(f),h,u,d,s.mode,s.filter),f})})}else return null}},xu=class{constructor(e){this.name=st.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){let t=this.parser.json,n=t.nodes[e];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;let s=t.meshes[n.mesh];for(let c of s.primitives)if(c.mode!==En.TRIANGLES&&c.mode!==En.TRIANGLE_STRIP&&c.mode!==En.TRIANGLE_FAN&&c.mode!==void 0)return null;let a=n.extensions[this.name].attributes,o=[],l={};for(let c in a)o.push(this.parser.getDependency("accessor",a[c]).then(h=>(l[c]=h,l[c])));return o.length<1?null:(o.push(this.parser.createNodeMesh(e)),Promise.all(o).then(c=>{let h=c.pop(),u=h.isGroup?h.children:[h],d=c[0].count,f=[];for(let p of u){let y=new Ke,g=new N,x=new mn,S=new N(1,1,1),A=new Br(p.geometry,p.material,d);for(let T=0;T<d;T++)l.TRANSLATION&&g.fromBufferAttribute(l.TRANSLATION,T),l.ROTATION&&x.fromBufferAttribute(l.ROTATION,T),l.SCALE&&S.fromBufferAttribute(l.SCALE,T),A.setMatrixAt(T,y.compose(g,x,S));let _=null;for(let T in l)if(T==="_COLOR_0"){let v=l[T];A.instanceColor=new hi(v.array,v.itemSize,v.normalized)}else if(T!=="TRANSLATION"&&T!=="ROTATION"&&T!=="SCALE"){if(_===null){let m=A.geometry;_=new kt,_.name=m.name;for(let w in m.attributes)_.setAttribute(w,m.attributes[w]);for(let w in m.morphAttributes)_.morphAttributes[w]=m.morphAttributes[w];m.index!==null&&_.setIndex(m.index),_.morphTargetsRelative=m.morphTargetsRelative;for(let w of m.groups)_.addGroup(w.start,w.count,w.materialIndex);m.boundingBox!==null&&(_.boundingBox=m.boundingBox.clone()),m.boundingSphere!==null&&(_.boundingSphere=m.boundingSphere.clone()),_.drawRange.start=m.drawRange.start,_.drawRange.count=m.drawRange.count,_.userData=Object.assign({},m.userData),A.geometry=_}let v=l[T];_.setAttribute(T,new hi(v.array,v.itemSize,v.normalized))}It.prototype.copy.call(A,p),this.parser.assignFinalMaterial(A),f.push(A)}return h.isGroup?(h.clear(),h.add(...f),h):f[0]}))}},Ep="glTF",Aa=12,bp={JSON:1313821514,BIN:5130562},_u=class{constructor(e){this.name=st.KHR_BINARY_GLTF,this.content=null,this.body=null;let t=new DataView(e,0,Aa),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==Ep)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");let s=this.header.length-Aa,r=new DataView(e,Aa),a=0;for(;a<s;){let o=r.getUint32(a,!0);a+=4;let l=r.getUint32(a,!0);if(a+=4,l===bp.JSON){let c=new Uint8Array(e,Aa+a,o);this.content=n.decode(c)}else if(l===bp.BIN){let c=Aa+a;this.body=e.slice(c,c+o)}a+=o}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}},yu=class{constructor(e,t){if(!t)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=st.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){let n=this.json,s=this.dracoLoader,r=e.extensions[this.name].bufferView,a=e.extensions[this.name].attributes,o={},l={},c={};for(let h in a){let u=bu[h]||h.toLowerCase();o[u]=a[h]}for(let h in e.attributes){let u=bu[h]||h.toLowerCase();if(a[h]!==void 0){let d=n.accessors[e.attributes[h]],f=sr[d.componentType];c[u]=f.name,l[u]=d.normalized===!0}}return t.getDependency("bufferView",r).then(function(h){return new Promise(function(u,d){s.decodeDracoFile(h,function(f){for(let p in f.attributes){let y=f.attributes[p],g=l[p];g!==void 0&&(y.normalized=g)}u(f)},o,c,rn,d)})})}},vu=class{constructor(){this.name=st.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){if((t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0)return e;if(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),t.rotation!==void 0){let n=Math.cos(e.rotation),s=Math.sin(e.rotation);e.matrix.set(e.repeat.x*n,e.repeat.y*s,e.offset.x,-e.repeat.x*s,e.repeat.y*n,e.offset.y,0,0,1),e.matrixAutoUpdate=!1}return e.needsUpdate=!0,e}},Mu=class{constructor(){this.name=st.KHR_MESH_QUANTIZATION}},Yl=class extends qn{constructor(e,t,n,s){super(e,t,n,s)}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s*3+s;for(let a=0;a!==s;a++)t[a]=n[r+a];return t}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=o*2,c=o*3,h=s-t,u=(n-t)/h,d=u*u,f=d*u,p=e*c,y=p-c,g=-2*f+3*d,x=f-d,S=1-g,A=x-d+u;for(let _=0;_!==o;_++){let T=a[y+_+o],v=a[y+_+l]*h,m=a[p+_+o],w=a[p+_]*h;r[_]=S*T+A*v+g*m+x*w}return r}},_2=new mn,Su=class extends Yl{interpolate_(e,t,n,s){let r=super.interpolate_(e,t,n,s);return _2.fromArray(r).normalize().toArray(r),r}},En={FLOAT:5126,FLOAT_MAT3:35675,FLOAT_MAT4:35676,FLOAT_VEC2:35664,FLOAT_VEC3:35665,FLOAT_VEC4:35666,LINEAR:9729,REPEAT:10497,SAMPLER_2D:35678,POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6,UNSIGNED_BYTE:5121,UNSIGNED_SHORT:5123},sr={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},wp={9728:bt,9729:Ht,9984:js,9985:Jo,9986:fa,9987:Kn},Tp={33071:Mn,33648:zs,10497:Ci},Jh={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},bu={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},Di={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},y2={CUBICSPLINE:void 0,LINEAR:Zi,STEP:Ki},jh={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function v2(i){return i.DefaultMaterial===void 0&&(i.DefaultMaterial=new ns({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:$n})),i.DefaultMaterial}function hs(i,e,t){for(let n in t.extensions)i[n]===void 0&&(e.userData.gltfExtensions=e.userData.gltfExtensions||{},e.userData.gltfExtensions[n]=t.extensions[n])}function Qn(i,e){e.extras!==void 0&&(typeof e.extras=="object"?Object.assign(i.userData,e.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+e.extras))}function M2(i,e,t){let n=!1,s=!1,r=!1;for(let c=0,h=e.length;c<h;c++){let u=e[c];if(u.POSITION!==void 0&&(n=!0),u.NORMAL!==void 0&&(s=!0),u.COLOR_0!==void 0&&(r=!0),n&&s&&r)break}if(!n&&!s&&!r)return Promise.resolve(i);let a=[],o=[],l=[];for(let c=0,h=e.length;c<h;c++){let u=e[c];if(n){let d=u.POSITION!==void 0?t.getDependency("accessor",u.POSITION):i.attributes.position;a.push(d)}if(s){let d=u.NORMAL!==void 0?t.getDependency("accessor",u.NORMAL):i.attributes.normal;o.push(d)}if(r){let d=u.COLOR_0!==void 0?t.getDependency("accessor",u.COLOR_0):i.attributes.color;l.push(d)}}return Promise.all([Promise.all(a),Promise.all(o),Promise.all(l)]).then(function(c){let h=c[0],u=c[1],d=c[2];return n&&(i.morphAttributes.position=h),s&&(i.morphAttributes.normal=u),r&&(i.morphAttributes.color=d),i.morphTargetsRelative=!0,i})}function S2(i,e){if(i.updateMorphTargets(),e.weights!==void 0)for(let t=0,n=e.weights.length;t<n;t++)i.morphTargetInfluences[t]=e.weights[t];if(e.extras&&Array.isArray(e.extras.targetNames)){let t=e.extras.targetNames;if(i.morphTargetInfluences.length===t.length){i.morphTargetDictionary={};for(let n=0,s=t.length;n<s;n++)i.morphTargetDictionary[t[n]]=n}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function b2(i){let e,t=i.extensions&&i.extensions[st.KHR_DRACO_MESH_COMPRESSION];if(t?e="draco:"+t.bufferView+":"+t.indices+":"+Qh(t.attributes):e=i.indices+":"+Qh(i.attributes)+":"+i.mode,i.targets!==void 0)for(let n=0,s=i.targets.length;n<s;n++)e+=":"+Qh(i.targets[n]);return e}function Qh(i){let e="",t=Object.keys(i).sort();for(let n=0,s=t.length;n<s;n++)e+=t[n]+":"+i[t[n]]+";";return e}function wu(i){switch(i){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function w2(i){return i.search(/\.jpe?g($|\?)/i)>0||i.search(/^data\:image\/jpeg/)===0?"image/jpeg":i.search(/\.webp($|\?)/i)>0||i.search(/^data\:image\/webp/)===0?"image/webp":i.search(/\.ktx2($|\?)/i)>0||i.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}var T2=new Ke,Tu=class{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new x2,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed=new Map;let n=!1,s=-1,r=!1,a=-1;if(typeof navigator<"u"&&typeof navigator.userAgent<"u"){let o=navigator.userAgent;n=/^((?!chrome|android).)*safari/i.test(o)===!0;let l=o.match(/Version\/(\d+)/);s=n&&l?parseInt(l[1],10):-1,r=o.indexOf("Firefox")>-1,a=r?o.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||n&&s<17||r&&a<98?(this.textureLoader=new ra(this.options.manager),this.textureLoader.setPriority(this.options.priority),this.textureLoader.setCache(this.options.cache)):(this.textureLoader=new ha(this.options.manager),this.textureLoader.setPriority(this.options.priority),this.textureLoader.setCache(this.options.cache)),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setWithCredentials(this.options.withCredentials),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new Ys(this.options.manager),this.fileLoader.setPriority(this.options.priority),this.fileLoader.setCache(this.options.cache),this.fileLoader.setResponseType("arraybuffer"),(this.options.withCredentials||this.options.crossOrigin==="use-credentials")&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){let n=this,s=this.json,r=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(a){return a._markDefs&&a._markDefs()}),Promise.all(this._invokeAll(function(a){return a.beforeRoot&&a.beforeRoot()})).then(function(){return Promise.all([n.getDependencies("scene"),n.getDependencies("animation"),n.getDependencies("camera")])}).then(function(a){let o={scene:a[0][s.scene||0],scenes:a[0],animations:a[1],cameras:a[2],asset:s.asset,parser:n,userData:{}};return hs(r,o,s),Qn(o,s),Promise.all(n._invokeAll(function(l){return l.afterRoot&&l.afterRoot(o)})).then(function(){for(let l of o.scenes)l.updateMatrixWorld();e(o)})}).catch(t)}_markDefs(){let e=this.json.nodes||[],t=this.json.skins||[],n=this.json.meshes||[];for(let s=0,r=t.length;s<r;s++){let a=t[s].joints;for(let o=0,l=a.length;o<l;o++)e[a[o]].isBone=!0}for(let s=0,r=e.length;s<r;s++){let a=e[s];a.mesh!==void 0&&(this._addNodeRef(this.meshCache,a.mesh),a.skin!==void 0&&(n[a.mesh].isSkinnedMesh=!0)),a.camera!==void 0&&this._addNodeRef(this.cameraCache,a.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,n){if(e.refs[t]<=1)return n;let s=n.clone(),r=(a,o)=>{let l=this.associations.get(a);l!=null&&this.associations.set(o,l);for(let[c,h]of a.children.entries())r(h,o.children[c])};return r(n,s),s.name+="_instance_"+e.uses[t]++,s}_invokeOne(e){let t=Object.values(this.plugins);t.push(this);for(let n=0;n<t.length;n++){let s=e(t[n]);if(s)return s}return null}_invokeAll(e){let t=Object.values(this.plugins);t.unshift(this);let n=[];for(let s=0;s<t.length;s++){let r=e(t[s]);r&&n.push(r)}return n}getDependency(e,t){let n=e+":"+t,s=this.cache.get(n);if(!s){switch(e){case"scene":s=this.loadScene(t);break;case"node":s=this._invokeOne(function(r){return r.loadNode&&r.loadNode(t)});break;case"mesh":s=this._invokeOne(function(r){return r.loadMesh&&r.loadMesh(t)});break;case"accessor":s=this.loadAccessor(t);break;case"bufferView":s=this._invokeOne(function(r){return r.loadBufferView&&r.loadBufferView(t)});break;case"buffer":s=this.loadBuffer(t);break;case"material":s=this._invokeOne(function(r){return r.loadMaterial&&r.loadMaterial(t)});break;case"texture":s=this._invokeOne(function(r){return r.loadTexture&&r.loadTexture(t)});break;case"skin":s=this.loadSkin(t);break;case"animation":s=this._invokeOne(function(r){return r.loadAnimation&&r.loadAnimation(t)});break;case"camera":s=this.loadCamera(t);break;default:if(s=this._invokeOne(function(r){return r!=this&&r.getDependency&&r.getDependency(e,t)}),!s)throw new Error("Unknown type: "+e);break}this.cache.add(n,s)}return s}getDependencies(e){let t=this.cache.get(e);if(!t){let n=this,s=this.json[e+(e==="mesh"?"es":"s")]||[];t=Promise.all(s.map(function(r,a){return n.getDependency(e,a)})),this.cache.add(e,t)}return t}loadBuffer(e){let t=this.json.buffers[e],n=this.fileLoader;if(t.type&&t.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+t.type+" buffer type is not supported.");if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[st.KHR_BINARY_GLTF].body);let s=this.options;return new Promise(function(r,a){n.load(_i.resolveURL(t.uri,s.path),r,void 0,function(){a(new Error('THREE.GLTFLoader: Failed to load buffer "'+t.uri+'".'))})})}loadBufferView(e){let t=this.json.bufferViews[e];return this.getDependency("buffer",t.buffer).then(function(n){let s=t.byteLength||0,r=t.byteOffset||0;return n.slice(r,r+s)})}loadAccessor(e){let t=this,n=this.json,s=this.json.accessors[e];if(s.bufferView===void 0&&s.sparse===void 0){let a=Jh[s.type],o=sr[s.componentType],l=s.normalized===!0,c=new o(s.count*a);return Promise.resolve(new Ft(c,a,l))}let r=[];return s.bufferView!==void 0?r.push(this.getDependency("bufferView",s.bufferView)):r.push(null),s.sparse!==void 0&&(r.push(this.getDependency("bufferView",s.sparse.indices.bufferView)),r.push(this.getDependency("bufferView",s.sparse.values.bufferView))),Promise.all(r).then(function(a){let o=a[0],l=Jh[s.type],c=sr[s.componentType],h=c.BYTES_PER_ELEMENT,u=h*l,d=s.byteOffset||0,f=s.bufferView!==void 0?n.bufferViews[s.bufferView].byteStride:void 0,p=s.normalized===!0,y,g;if(f&&f!==u){let x=Math.floor(d/f),S="InterleavedBuffer:"+s.bufferView+":"+s.componentType+":"+x+":"+s.count,A=t.cache.get(S);A||(y=new c(o,x*f,s.count*f/h),A=new Fs(y,f/h),t.cache.add(S,A)),g=new Os(A,l,d%f/h,p)}else o===null?y=new c(s.count*l):y=new c(o,d,s.count*l),g=new Ft(y,l,p);if(s.sparse!==void 0){let x=Jh.SCALAR,S=sr[s.sparse.indices.componentType],A=s.sparse.indices.byteOffset||0,_=s.sparse.values.byteOffset||0,T=new S(a[1],A,s.sparse.count*x),v=new c(a[2],_,s.sparse.count*l);o!==null&&(g=new Ft(g.array.slice(),g.itemSize,g.normalized)),g.normalized=!1;for(let m=0,w=T.length;m<w;m++){let E=T[m];if(g.setX(E,v[m*l]),l>=2&&g.setY(E,v[m*l+1]),l>=3&&g.setZ(E,v[m*l+2]),l>=4&&g.setW(E,v[m*l+3]),l>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}g.normalized=p}return g})}loadTexture(e){let t=this.json,n=this.options,r=t.textures[e].source,a=t.images[r],o=this.textureLoader;if(a.uri){let l=n.manager.getHandler(a.uri);l!==null&&(o=l)}return this.loadTextureImage(e,r,o)}loadTextureImage(e,t,n){let s=this,r=this.json,a=r.textures[e],o=r.images[t],l=(o.uri||o.bufferView)+":"+a.sampler;if(this.textureCache[l])return this.textureCache[l];let c=this.loadImageSource(t,n).then(function(h){h.flipY=!1,h.name=a.name||o.name||"",h.name===""&&typeof o.uri=="string"&&o.uri.startsWith("data:image/")===!1&&(h.name=o.uri);let d=(r.samplers||{})[a.sampler]||{};return h.magFilter=wp[d.magFilter]||Ht,h.minFilter=wp[d.minFilter]||Kn,h.wrapS=Tp[d.wrapS]||Ci,h.wrapT=Tp[d.wrapT]||Ci,h.generateMipmaps=!h.isCompressedTexture&&h.minFilter!==bt&&h.minFilter!==Ht,s.associations.set(h,{textures:e}),h}).catch(function(){return null});return this.textureCache[l]=c,c}loadImageSource(e,t){let n=this,s=this.json,r=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(d=>d.clone());let a=s.images[e],o=self.URL||self.webkitURL,l=a.uri||"",c=!1,h;if(t.isKTX2Loader===!0&&a.bufferView!==void 0)h=n.getDependency("bufferView",a.bufferView).then(function(d){return new Promise(function(f,p){t.parse(d,f,p)})});else{if(a.bufferView!==void 0)l=n.getDependency("bufferView",a.bufferView).then(function(d){c=!0;let f=new Blob([d],{type:a.mimeType});return l=o.createObjectURL(f),l});else if(a.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+e+" is missing URI and bufferView");h=Promise.resolve(l).then(function(d){return new Promise(function(f,p){let y=f;t.isImageBitmapLoader===!0&&(y=function(g){let x=new Yt(g);x.needsUpdate=!0,f(x)}),t.load(_i.resolveURL(d,r.path),y,void 0,p)})})}let u=h.then(function(d){return c===!0&&o.revokeObjectURL(l),Qn(d,a),d.userData.mimeType=a.mimeType||w2(a.uri),d}).catch(function(d){throw console.error("THREE.GLTFLoader: Couldn't load texture",l),d});return this.sourceCache[e]=u,u}assignTexture(e,t,n,s){let r=this;return this.getDependency("texture",n.index).then(function(a){if(!a)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(a=a.clone(),a.channel=n.texCoord),r.extensions[st.KHR_TEXTURE_TRANSFORM]){let o=n.extensions!==void 0?n.extensions[st.KHR_TEXTURE_TRANSFORM]:void 0;if(o){let l=r.associations.get(a);a=r.extensions[st.KHR_TEXTURE_TRANSFORM].extendTexture(a,o),r.associations.set(a,l)}}return s!==void 0&&(a.colorSpace=s),e[t]=a,a})}assignFinalMaterial(e){let t=e.geometry,n=e.material,s=t.attributes.tangent===void 0,r=t.attributes.color!==void 0,a=t.attributes.normal===void 0;if(e.isPoints){let o="PointsMaterial:"+n.uuid,l=this.cache.get(o);l||(l=new Vs,an.prototype.copy.call(l,n),l.color.copy(n.color),l.map=n.map,l.sizeAttenuation=!1,this.cache.add(o,l)),n=l}else if(e.isLine){let o="LineBasicMaterial:"+n.uuid,l=this.cache.get(o);l||(l=new Hs,an.prototype.copy.call(l,n),l.color.copy(n.color),l.map=n.map,this.cache.add(o,l)),n=l}if(s||r||a){let o="ClonedMaterial:"+n.uuid+":";s&&(o+="derivative-tangents:"),r&&(o+="vertex-colors:"),a&&(o+="flat-shading:");let l=this.cache.get(o);l||(l=n.clone(),r&&(l.vertexColors=!0),a&&(l.flatShading=!0),s&&(l.normalScale&&(l.normalScale.y*=-1),l.clearcoatNormalScale&&(l.clearcoatNormalScale.y*=-1)),this.cache.add(o,l),this.associations.set(l,this.associations.get(n))),n=l}e.material=n}getMaterialType(){return ns}loadMaterial(e){let t=this,n=this.json,s=this.extensions,r=n.materials[e],a,o={},l=r.extensions||{},c=[];if(l[st.KHR_MATERIALS_UNLIT]){let u=s[st.KHR_MATERIALS_UNLIT];a=u.getMaterialType(),c.push(u.extendParams(o,r,t))}else{let u=r.pbrMetallicRoughness||{};if(o.color=new Le(1,1,1),o.opacity=1,Array.isArray(u.baseColorFactor)){let d=u.baseColorFactor;o.color.setRGB(d[0],d[1],d[2],rn),o.opacity=d[3]}u.baseColorTexture!==void 0&&c.push(t.assignTexture(o,"map",u.baseColorTexture,Bt)),o.metalness=u.metallicFactor!==void 0?u.metallicFactor:1,o.roughness=u.roughnessFactor!==void 0?u.roughnessFactor:1,u.metallicRoughnessTexture!==void 0&&(c.push(t.assignTexture(o,"metalnessMap",u.metallicRoughnessTexture)),c.push(t.assignTexture(o,"roughnessMap",u.metallicRoughnessTexture))),a=this._invokeOne(function(d){return d.getMaterialType&&d.getMaterialType(e)}),c.push(Promise.all(this._invokeAll(function(d){return d.extendMaterialParams&&d.extendMaterialParams(e,o)})))}r.doubleSided===!0&&(o.side=cn);let h=r.alphaMode||jh.OPAQUE;if(h===jh.BLEND?(o.transparent=!0,o.depthWrite=!1):(o.transparent=!1,h===jh.MASK&&(o.alphaTest=r.alphaCutoff!==void 0?r.alphaCutoff:.5)),r.normalTexture!==void 0&&a!==wn&&(c.push(t.assignTexture(o,"normalMap",r.normalTexture)),o.normalScale=new re(1,1),r.normalTexture.scale!==void 0)){let u=r.normalTexture.scale;o.normalScale.set(u,u)}if(r.occlusionTexture!==void 0&&a!==wn&&(c.push(t.assignTexture(o,"aoMap",r.occlusionTexture)),r.occlusionTexture.strength!==void 0&&(o.aoMapIntensity=r.occlusionTexture.strength)),r.emissiveFactor!==void 0&&a!==wn){let u=r.emissiveFactor;o.emissive=new Le().setRGB(u[0],u[1],u[2],rn)}return r.emissiveTexture!==void 0&&a!==wn&&c.push(t.assignTexture(o,"emissiveMap",r.emissiveTexture,Bt)),Promise.all(c).then(function(){let u=new a(o);return r.name&&(u.name=r.name),Qn(u,r),t.associations.set(u,{materials:e}),r.extensions&&hs(s,u,r),u})}createUniqueName(e){let t=vt.sanitizeNodeName(e||"");if(this.nodeNamesUsed.has(t)){let n=this.nodeNamesUsed.get(t)+1;return this.nodeNamesUsed.set(t,n),t+"_"+n}else return this.nodeNamesUsed.set(t,0),t}loadGeometries(e){let t=this,n=this.extensions,s=this.primitiveCache;function r(o){return n[st.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(o,t).then(function(l){return Ap(l,o,t)})}let a=[];for(let o=0,l=e.length;o<l;o++){let c=e[o],h=b2(c),u=s[h];if(u)a.push(u.promise);else{let d;c.extensions&&c.extensions[st.KHR_DRACO_MESH_COMPRESSION]?d=r(c):d=Ap(new kt,c,t),c.mode===En.TRIANGLE_STRIP?d=d.then(f=>Zh(f,va)):c.mode===En.TRIANGLE_FAN&&(d=d.then(f=>Zh(f,er))),s[h]={primitive:c,promise:d},a.push(d)}}return Promise.all(a)}loadMesh(e){let t=this,n=this.json,s=this.extensions,r=n.meshes[e],a=r.primitives,o=[];for(let l=0,c=a.length;l<c;l++){let h=a[l].material===void 0?v2(this.cache):this.getDependency("material",a[l].material);o.push(h)}return o.push(t.loadGeometries(a)),Promise.all(o).then(async function(l){let c=l.slice(0,l.length-1),h=l[l.length-1],u=[];for(let f=0,p=h.length;f<p;f++){let y=h[f],g=a[f],x,S=c[f];if(g.mode===En.TRIANGLES||g.mode===En.TRIANGLE_STRIP||g.mode===En.TRIANGLE_FAN||g.mode===void 0){let A=r.isSkinnedMesh===!0,_=y.hasAttribute("skinIndex")&&y.hasAttribute("skinWeight");A&&_===!1&&console.warn("THREE.GLTFLoader: Missing skinIndex or skinWeight attributes. Skinning disabled."),x=A&&_?new Fr(y,S):new Pt(y,S),x.isSkinnedMesh===!0&&x.normalizeSkinWeights()}else if(g.mode===En.LINES)x=new Gr(y,S);else if(g.mode===En.LINE_STRIP)x=new Qi(y,S);else if(g.mode===En.LINE_LOOP)x=new Hr(y,S);else if(g.mode===En.POINTS)x=new Vr(y,S);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+g.mode);Object.keys(x.geometry.morphAttributes).length>0&&S2(x,r),x.name=t.createUniqueName(r.name||"mesh_"+e),Qn(x,r),g.extensions&&hs(s,x,g),t.assignFinalMaterial(x),u.push(x)}for(let f=0,p=u.length;f<p;f++)t.associations.set(u[f],{meshes:e,primitives:f});if(u.length===1)return r.extensions&&hs(s,u[0],r),u[0];let d=new qt;r.extensions&&hs(s,d,r),t.associations.set(d,{meshes:e});for(let f=0,p=u.length;f<p;f++)d.add(u[f]);return d})}loadCamera(e){let t,n=this.json.cameras[e],s=n[n.type];if(!s){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return n.type==="perspective"?t=new Gt(Dl.radToDeg(s.yfov),s.aspectRatio||1,s.znear||1,s.zfar||2e6):n.type==="orthographic"&&(t=new ss(-s.xmag,s.xmag,s.ymag,-s.ymag,s.znear,s.zfar)),n.name&&(t.name=this.createUniqueName(n.name)),Qn(t,n),Promise.resolve(t)}loadSkin(e){let t=this.json.skins[e],n=[];for(let s=0,r=t.joints.length;s<r;s++)n.push(this._loadNodeShallow(t.joints[s]));return t.inverseBindMatrices!==void 0?n.push(this.getDependency("accessor",t.inverseBindMatrices)):n.push(null),Promise.all(n).then(function(s){let r=s.pop(),a=s,o=[],l=[];for(let c=0,h=a.length;c<h;c++){let u=a[c];if(u){o.push(u);let d=new Ke;r!==null&&d.fromArray(r.array,c*16),l.push(d)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',t.joints[c])}return new Or(o,l)})}loadAnimation(e){let t=this.json,n=this,s=t.animations[e],r=s.name?s.name:"animation_"+e,a=[],o=[],l=[],c=[],h=[];for(let u=0,d=s.channels.length;u<d;u++){let f=s.channels[u],p=s.samplers[f.sampler],y=f.target,g=y.node,x=s.parameters!==void 0?s.parameters[p.input]:p.input,S=s.parameters!==void 0?s.parameters[p.output]:p.output;y.node!==void 0&&(a.push(this.getDependency("node",g)),o.push(this.getDependency("accessor",x)),l.push(this.getDependency("accessor",S)),c.push(p),h.push(y))}return Promise.all([Promise.all(a),Promise.all(o),Promise.all(l),Promise.all(c),Promise.all(h)]).then(function(u){let d=u[0],f=u[1],p=u[2],y=u[3],g=u[4],x=[];for(let A=0,_=d.length;A<_;A++){let T=d[A],v=f[A],m=p[A],w=y[A],E=g[A];if(T===void 0)continue;T.updateMatrix&&T.updateMatrix();let R=n._createAnimationTracks(T,v,m,w,E);if(R)for(let I=0;I<R.length;I++)x.push(R[I])}let S=new sa(r,void 0,x);return Qn(S,s),S})}createNodeMesh(e){let t=this.json,n=this,s=t.nodes[e];return s.mesh===void 0?null:n.getDependency("mesh",s.mesh).then(function(r){let a=n._getNodeRef(n.meshCache,s.mesh,r);return s.weights!==void 0&&a.traverse(function(o){if(o.isMesh)for(let l=0,c=s.weights.length;l<c;l++)o.morphTargetInfluences[l]=s.weights[l]}),a})}loadNode(e){let t=this.json,n=this,s=t.nodes[e],r=n._loadNodeShallow(e),a=[],o=s.children||[];for(let c=0,h=o.length;c<h;c++)a.push(n.getDependency("node",o[c]));let l=s.skin===void 0?Promise.resolve(null):n.getDependency("skin",s.skin);return Promise.all([r,Promise.all(a),l]).then(function(c){let h=c[0],u=c[1],d=c[2];d!==null&&h.traverse(function(f){f.isSkinnedMesh&&f.bind(d,T2)});for(let f=0,p=u.length;f<p;f++)h.add(u[f]);if(h.userData.pivot!==void 0&&u.length>0){let f=h.userData.pivot,p=u[0];h.pivot=new N().fromArray(f),h.position.x-=f[0],h.position.y-=f[1],h.position.z-=f[2],p.position.set(0,0,0),delete h.userData.pivot}return h})}_loadNodeShallow(e){let t=this.json,n=this.extensions,s=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];let r=t.nodes[e],a=r.name?s.createUniqueName(r.name):"",o=[],l=s._invokeOne(function(c){return c.createNodeMesh&&c.createNodeMesh(e)});return l&&o.push(l),r.camera!==void 0&&o.push(s.getDependency("camera",r.camera).then(function(c){return s._getNodeRef(s.cameraCache,r.camera,c)})),s._invokeAll(function(c){return c.createNodeAttachment&&c.createNodeAttachment(e)}).forEach(function(c){o.push(c)}),this.nodeCache[e]=Promise.all(o).then(function(c){let h;if(r.isBone===!0?h=new Bs:c.length>1?h=new qt:c.length===1?h=c[0]:h=new It,h!==c[0])for(let u=0,d=c.length;u<d;u++)h.add(c[u]);if(r.name&&(h.userData.name=r.name,h.name=a),Qn(h,r),r.extensions&&hs(n,h,r),r.matrix!==void 0){let u=new Ke;u.fromArray(r.matrix),h.applyMatrix4(u)}else r.translation!==void 0&&h.position.fromArray(r.translation),r.rotation!==void 0&&h.quaternion.fromArray(r.rotation),r.scale!==void 0&&h.scale.fromArray(r.scale);if(!s.associations.has(h))s.associations.set(h,{});else if(r.mesh!==void 0&&s.meshCache.refs[r.mesh]>1){let u=s.associations.get(h);s.associations.set(h,{...u})}return s.associations.get(h).nodes=e,h}),this.nodeCache[e]}loadScene(e){let t=this.extensions,n=this.json.scenes[e],s=this,r=new qt;n.name&&(r.name=s.createUniqueName(n.name)),Qn(r,n),n.extensions&&hs(t,r,n);let a=n.nodes||[],o=[];for(let l=0,c=a.length;l<c;l++)o.push(s.getDependency("node",a[l]));return Promise.all(o).then(function(l){for(let h=0,u=l.length;h<u;h++){let d=l[h];d.parent!==null?r.add(Mp(d)):r.add(d)}let c=h=>{let u=new Map;for(let[d,f]of s.associations)(d instanceof an||d instanceof Yt)&&u.set(d,f);return h.traverse(d=>{let f=s.associations.get(d);f!=null&&u.set(d,f)}),u};return s.associations=c(r),r})}_createAnimationTracks(e,t,n,s,r){let a=[],o=e.name?e.name:e.uuid,l=[];function c(f){f.morphTargetInfluences&&l.push(f.name?f.name:f.uuid)}Di[r.path]===Di.weights?(c(e),e.isGroup&&e.children.forEach(c)):l.push(o);let h;switch(Di[r.path]){case Di.weights:h=mi;break;case Di.rotation:h=gi;break;case Di.translation:case Di.scale:h=ki;break;default:n.itemSize===1?h=mi:h=ki;break}let u=s.interpolation!==void 0?y2[s.interpolation]:Zi,d=this._getArrayFromAccessor(n);for(let f=0,p=l.length;f<p;f++){let y=new h(l[f]+"."+Di[r.path],t.array,d,u);s.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(y),a.push(y)}return a}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){let n=wu(t.constructor),s=new Float32Array(t.length);for(let r=0,a=t.length;r<a;r++)s[r]=t[r]*n;t=s}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(n){let s=this instanceof gi?Su:Yl;return new s(this.times,this.values,this.getValueSize()/3,n)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}};function A2(i,e,t){let n=e.attributes,s=new xn;if(n.POSITION!==void 0){let o=t.json.accessors[n.POSITION],l=o.min,c=o.max;if(l!==void 0&&c!==void 0){if(s.set(new N(l[0],l[1],l[2]),new N(c[0],c[1],c[2])),o.normalized){let h=wu(sr[o.componentType]);s.min.multiplyScalar(h),s.max.multiplyScalar(h)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;let r=e.targets;if(r!==void 0){let o=new N,l=new N;for(let c=0,h=r.length;c<h;c++){let u=r[c];if(u.POSITION!==void 0){let d=t.json.accessors[u.POSITION],f=d.min,p=d.max;if(f!==void 0&&p!==void 0){if(l.setX(Math.max(Math.abs(f[0]),Math.abs(p[0]))),l.setY(Math.max(Math.abs(f[1]),Math.abs(p[1]))),l.setZ(Math.max(Math.abs(f[2]),Math.abs(p[2]))),d.normalized){let y=wu(sr[d.componentType]);l.multiplyScalar(y)}o.max(l)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}s.expandByVector(o)}i.boundingBox=s;let a=new hn;s.getCenter(a.center),a.radius=s.min.distanceTo(s.max)/2,i.boundingSphere=a}function Ap(i,e,t){let n=e.attributes,s=[];function r(a,o){return t.getDependency("accessor",a).then(function(l){i.setAttribute(o,l)})}for(let a in n){let o=bu[a]||a.toLowerCase();o in i.attributes||s.push(r(n[a],o))}if(e.indices!==void 0&&!i.index){let a=t.getDependency("accessor",e.indices).then(function(o){i.setIndex(o)});s.push(a)}return it.workingColorSpace!==rn&&"COLOR_0"in n&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${it.workingColorSpace}" not supported.`),Qn(i,e),A2(i,e,t),Promise.all(s).then(function(){return e.targets!==void 0?M2(i,e.targets,t):i})}function rr(i){let e=(24+132*i)*Math.PI/180,t=(27+17*Math.sin(Math.PI*i))*Math.PI/180,n=Math.cos(t);return[Math.cos(e)*n,Math.sin(t),-Math.sin(e)*n]}var Ea={house:{r:1.7,p:[["b",0,1.1,0,1.2,1.1,1.05],["g",0,2.2,0,1.38,1.25,1.15]]},tall:{r:1.6,p:[["b",0,1.8,0,1,1.8,.95],["b",0,3.68,0,1.1,.1,1.05]]},shop:{r:1.9,p:[["b",0,1.05,0,1.5,1.05,.95],["b",0,1.75,1.25,1.45,.05,.35]]},tree:{r:1,p:[["c",0,0,0,.14,1.3],["s",0,2.05,0,1.05,1,1.05]]},poplar:{r:.7,p:[["c",0,0,0,.12,.8],["s",0,2.4,0,.62,1.8,.62]]},parasol:{r:.5,p:[["c",0,0,0,.05,2.1],["c",0,2,0,1.15,.22]]},stall:{r:1.2,p:[["b",0,1.95,0,1.2,.1,.8],["b",0,.45,-.15,1,.45,.35]]},board:{r:1,p:[["b",0,1.9,0,1.5,.8,.08],["c",-1,0,0,.07,1.2],["c",1,0,0,.07,1.2]]},water:{r:1.1,p:[["c",0,2.6,0,.95,1.5]]},palm:{r:.6,p:[["c",0,0,0,.12,3.1],["s",0,3.15,0,1.25,.28,1.25]]},hut:{r:1,p:[["b",0,.95,0,.7,.95,.7],["g",0,1.9,0,.8,.82,.65]]},slide:{r:1.2,p:[["b",0,1.5,0,.5,1.5,.5],["b",0,3.05,0,.75,.08,.75]]},tower:{r:1,p:[["c",0,0,0,.75,4.6],["c",0,4.6,0,.95,.15],["c",0,4.75,0,.55,.9]]},silo:{r:1.1,p:[["c",0,0,0,.9,3.4],["s",0,3.4,0,.9,.6,.9]]},barn:{r:2,p:[["b",0,1.1,0,1.5,1.1,1.2],["g",0,2.2,0,1.65,1.35,1.3]]},hay:{r:1,p:[["b",0,.5,0,.9,.5,.5],["b",.05,1.3,0,.5,.3,.45]]},mill:{r:1.1,p:[["c",0,0,0,.85,3],["s",0,3,0,.85,.75,.85]]},block:{r:1.7,p:[["b",0,2.7,0,1.15,2.7,1],["b",0,5.5,0,.6,.15,.5]]},arch:{r:0,p:[["b",-1.25,1.2,0,.25,1.2,.3],["b",1.25,1.2,0,.25,1.2,.3],["b",0,2.6,0,1.55,.22,.36]]},balloon:{r:0,p:[["s",0,5.2,0,1.35,1.45,1.35],["b",0,3.3,0,.3,.22,.3]]},crane:{r:1,p:[["b",0,2.7,0,.22,2.7,.22],["b",1.7,5.5,0,2.4,.16,.42]]}};function $l(i,e){return i.k==="balloon"?[i.x+(i.x2-i.x)*e,i.z+(i.z2-i.z)*e,0]:i.k==="crane"?[i.x,i.z,(i.a||0)+(i.w||2.6)*e]:[i.x,i.z,i.a||0]}function E2(i,e,t,n,s,r,a){let o=0,l=1e9,c=(h,u,d,f)=>{if(Math.abs(u)<1e-7)return Math.abs(h-d)<=f;let p=(d-f-h)/u,y=(d+f-h)/u;if(p>y){let g=p;p=y,y=g}return p>o&&(o=p),y<l&&(l=y),o<=l};return c(i,n,a[1],a[4])&&c(e,s,a[2],a[5])&&c(t,r,a[3],a[6])&&l>.02}function R2(i,e,t,n,s,r,a){let[,o,l,c,h,u,d]=a,f=0,p=1e9,y=[[1,0,0,h],[-1,0,0,h],[0,-1,0,0],[0,d,u,d*u],[0,d,-u,d*u]],g=i-o,x=e-l,S=t-c;for(let[A,_,T,v]of y){let m=A*g+_*x+T*S-v,w=A*n+_*s+T*r;if(Math.abs(w)<1e-9){if(m>0)return!1}else{let E=-m/w;if(w<0?E>f&&(f=E):E<p&&(p=E),f>p)return!1}}return p>.02}function C2(i,e,t,n,s,r,a){let o=(i-a[1])/a[4],l=(e-a[2])/a[5],c=(t-a[3])/a[6],h=n/a[4],u=s/a[5],d=r/a[6],f=h*h+u*u+d*d,p=o*h+l*u+c*d,y=o*o+l*l+c*c-1,g=p*p-f*y;return g>0&&(-p+Math.sqrt(g))/f>.02}function z2(i,e,t,n,s,r,a){let o=i-a[1],l=t-a[3],c=a[4],h=0,u=1e9,d=a[2],f=a[2]+a[5],p=(d-e)/s,y=(f-e)/s;if(p>y){let T=p;p=y,y=T}if(h=Math.max(0,p),u=y,h>u)return!1;let g=n*n+r*r,x=o*n+l*r,S=o*o+l*l-c*c,A=x*x-g*S;if(A<=0)return!1;let _=Math.sqrt(A);return h=Math.max(h,(-x-_)/g),u=Math.min(u,(-x+_)/g),h<=u&&u>.02}var I2={b:E2,g:R2,s:C2,c:z2};function ar(i,e,t,n,s,r=rr(s)){for(let a of i){let[o,l,c]=$l(a,s),h=Math.cos(c),u=Math.sin(c),d=e-o,f=n-l,p=h*d-u*f,y=u*d+h*f,g=h*r[0]-u*r[2],x=u*r[0]+h*r[2];for(let S of Ea[a.k].p)if(I2[S[0]](p,t,y,g,r[1],x,S))return!0}return!1}var k2=[[0,0,2],[.2,0,1],[-.2,0,1],[0,.2,1],[0,-.2,1]];function Rp(i,e,t,n){let s=rr(n),r=0;for(let[a,o,l]of k2)ar(i,e+a,.3,t+o,n,s)||(r+=l);return r/6}var Ui=.5;function Kl(i,e=.1){let t=[i[0]];for(let r=1;r<i.length-1;r++){let[a,o,l]=[i[r-1],i[r],i[r+1]],c=.8,h=Math.hypot(a[0]-o[0],a[1]-o[1]),u=Math.hypot(l[0]-o[0],l[1]-o[1]),d=Math.min(c,h/2,u/2),f=[o[0]+(a[0]-o[0])*d/h,o[1]+(a[1]-o[1])*d/h],p=[o[0]+(l[0]-o[0])*d/u,o[1]+(l[1]-o[1])*d/u];for(let y=0;y<=8;y++){let g=y/8,x=1-g;t.push([x*x*f[0]+2*x*g*o[0]+g*g*p[0],x*x*f[1]+2*x*g*o[1]+g*g*p[1]])}}t.push(i[i.length-1]);let n=[],s=0;for(let r=1;r<t.length;r++){let[a,o]=[t[r-1],t[r]],l=Math.hypot(o[0]-a[0],o[1]-a[1]);if(!l)continue;let c=s;for(;c<=l;c+=e)n.push([a[0]+(o[0]-a[0])*c/l,a[1]+(o[1]-a[1])*c/l]);s=c-l}return n}var Mi=i=>new Le(i),P2=[{ground:"#a9d67f",spot:"#97c96f",path:"#f3e2c0",edge:"#d9bf92",soil:"#b98a5e",under:"#8f6748",sky:["#ffd9b8","#a8e2f5","#ffc3a0"]},{ground:"#f7deA2",spot:"#eed08c",path:"#fff3d6",edge:"#dcae72",soil:"#e0b173",under:"#b98852",sky:["#ffe0c2","#8fdcf2","#ffb79a"]},{ground:"#cfd873",spot:"#bfca60",path:"#e8bf8b",edge:"#c4935c",soil:"#a9764c",under:"#7f5638",sky:["#ffe2ad","#b4e6ee","#ffbe8c"]},{ground:"#c3cbd6",spot:"#b3bcc9",path:"#f4eee2",edge:"#a2abba",soil:"#8b93a5",under:"#666d80",sky:["#ffd2c4","#a9d3f2","#f9b0b6"]}],L2={house:[{},{wall:"#fbd7c4",roof:"#5b8f8c",door:"#d95f4c"},{wall:"#d6e6f2",roof:"#c95a5a",door:"#e6a23c"},{wall:"#fff0c2",roof:"#7a6bb0",door:"#4c8f63"}],tall:[{},{wall2:"#b9dcc6",red:"#3f7f86"},{wall2:"#f4b8b0",red:"#5a6fb0"}],shop:[{},{wall3:"#f3c98b",blue:"#d9534f"}],parasol:[{},{red:"#3d9bd6"},{red:"#f2a03d"},{red:"#4fae7a"}],hut:[{},{red:"#3d9bd6",roof2:"#e0664a"},{red:"#4fae7a",roof2:"#f2a03d"}],block:[{},{wall3:"#efc7a6"},{wall3:"#c5bfe6"}],tree:[{},{leaf:"#86bf4f",leaf3:"#a5d25c"}],balloon:[{},{red:"#4a86d9",yellow:"#7fd0c2"}],barn:[{},{red:"#3f8f8a"}]},Zl=class{constructor(e){this.r=new Hl({canvas:e,antialias:!0,alpha:!0,powerPreference:"high-performance"}),this.r.shadowMap.enabled=!0,this.r.shadowMap.type=rs,this.r.toneMapping=Tn,this.scene=new Dr,this.cam=new Gt(24,1,5,90),this.hemi=new aa("#d6e6ff","#b3a4cc",1.9),this.sun=new Pi("#fff",2.6),this.sun.castShadow=!0;let t=this.sun.shadow;t.mapSize.set(2048,2048),Object.assign(t.camera,{left:-11,right:11,top:11,bottom:-11,near:1,far:60}),t.bias=-6e-4,t.normalBias=.03,t.radius=2,this.fill=new Pi("#fff1e0",1.15),this.fill.position.set(2,3,9),this.scene.add(this.hemi,this.sun,this.sun.target,this.fill),this.mat=new fi({vertexColors:!0}),this.models={},this.cache={},this.level=null,this.bits=[],this.t=.5}async load(e){let t=await new Promise((n,s)=>new Xl().load("a/m.glb",n,r=>e(r.total?r.loaded/r.total:.5),s));for(let n of t.scene.children)this.models[n.name]=n;this.hero=this.makeHero(),this.scene.add(this.hero.g)}geo(e,t={}){let n=e+JSON.stringify(t);if(this.cache[n])return this.cache[n];let s=this.models[e],r=[];return s.traverse(a=>{if(!a.isMesh)return;let o=a.geometry.index?a.geometry.toNonIndexed():a.geometry.clone();for(let u of Object.keys(o.attributes))u!=="position"&&u!=="normal"&&o.deleteAttribute(u);let l=t[a.material.name]?Mi(t[a.material.name]):a.material.color,c=o.attributes.position.count,h=new Float32Array(c*3);for(let u=0;u<c;u++)h[u*3]=l.r,h[u*3+1]=l.g,h[u*3+2]=l.b;o.setAttribute("color",new Ft(h,3)),r.push(o)}),this.cache[n]=vp(r)}mesh(e,t,n){let s=new Pt(this.geo(e,t),n||this.mat);return s.castShadow=s.receiveShadow=!0,s}makeHero(){let e=new qt,t=new qt;e.add(t);let n={};for(let a of["body","torso","head","armL","armR","scarf"])n[a]=this.mesh(a),t.add(n[a]);this.heroMat=new fi({vertexColors:!0,emissive:"#8fb6e8",emissiveIntensity:.3});for(let a in n)n[a].material=this.heroMat;let s=new qt;n.head.add(s),s.position.set(0,.375,-.01),s.rotation.x=-.08;let r=new Pt(new di(.62,28),new fi({color:"#a9dcf5",transparent:!0,opacity:.85}));return r.rotation.x=-Math.PI/2,r.position.y=.055,r.receiveShadow=!0,e.add(r),{g:e,b:t,P:n,hat:s,pud:r}}setHat(e){let t=this.hero.hat;t.clear();let n=[null,"hat_straw","hat_bucket","hat_cap","hat_party","hat_top","hat_cone","hat_umbrella","hat_crown"][e];if(n){let s=this.mesh(n,{},this.heroMat);e===7&&(s.castShadow=!1),t.add(s)}}pose(e,t,n,s,r,a,o){let{g:l,b:c,P:h,pud:u}=this.hero,d=.5+.5*s,f=Math.abs(Math.sin(r))*.09,p=a==="hot",y=p?Math.sin(o*34)*.02:0;l.position.set(e,0,t),c.scale.setScalar(1.32),c.position.set(y,.05+f,0),c.rotation.y=n,c.rotation.z=Math.sin(r)*.07+(a==="win"?Math.sin(o*9)*.12:0);let g=1+(1-s)*.35,x=1-Math.sin(r*2)*.03;h.body.scale.set(g*(.75+.25*s),(.35+.65*s)*x,g*(.75+.25*s));let S=.72*(.3+.7*s);h.torso.scale.setScalar(.6+.4*s),h.torso.position.y=S+.08*s;let A=S+.17*(.4+.6*s)+.1*s;h.scarf.position.y=A,h.scarf.scale.setScalar(.75+.25*s),h.head.position.y=A+.005,h.head.scale.setScalar(.78+.22*s),h.head.rotation.x=p?-.16:.04,h.head.rotation.z=p?Math.sin(o*20)*.05:Math.sin(o*1.7)*.03;let _=a==="win"?1.1+Math.sin(o*12)*.3:p?.9:0;for(let[T,v]of[["armL",-1],["armR",1]])h[T].position.set(v*.22*(.6+.4*s),h.torso.position.y+.05,.02),h[T].rotation.z=v*(_+Math.sin(r+(v>0?1.5:0))*.25);u.scale.setScalar(Math.max(.001,(1-s)*1.5)),u.visible=s<.985,c.visible=s>.02}clear(){this.level&&(this.scene.remove(this.level),this.level.traverse(e=>{e.userData.own&&e.geometry.dispose()})),this.level=new qt,this.scene.add(this.level),this.moving=[],this.gates=[],this.mills=[]}own(e,t,n=0,s=!1){let r=new Pt(e,new fi({color:t}));return r.userData.own=!0,r.position.y=n,r.receiveShadow=!0,r.castShadow=s,this.level.add(r),r}ribbon(e,t,n,s){let r=[],a=[];for(let h=0;h<e.length;h++){let u=e[Math.max(0,h-1)],d=e[Math.min(e.length-1,h+1)],f=Math.hypot(d[0]-u[0],d[1]-u[1])||1,p=(d[1]-u[1])/f*t,y=-(d[0]-u[0])/f*t;r.push(e[h][0]+p,0,e[h][1]+y,e[h][0]-p,0,e[h][1]-y),h&&a.push(h*2-2,h*2-1,h*2,h*2-1,h*2+1,h*2)}let o=new kt;o.setAttribute("position",new Mt(r,3)),o.setIndex(a),o.computeVertexNormals();let l=o.attributes.normal;for(let h=0;h<l.count;h++)l.setXYZ(h,0,1,0);let c=this.own(o,s,n);return c.material.side=cn,c.material.onBeforeCompile=h=>{h.fragmentShader=h.fragmentShader.replace("#include <normal_fragment_begin>",`vec3 normal = normalize( vNormal );
vec3 nonPerturbedNormal = normal;`)},c}build(e,t,n){this.clear();let s=this.theme=P2[e.c],r=n*97+5,a=()=>(r=r*16807%2147483647,r/2147483647);this.L=e;let o=(_,T,v)=>{let m=new Xs;return m.moveTo(-_+v,-T),m.lineTo(_-v,-T),m.quadraticCurveTo(_,-T,_,-T+v),m.lineTo(_,T-v),m.quadraticCurveTo(_,T,_-v,T),m.lineTo(-_+v,T),m.quadraticCurveTo(-_,T,-_,T-v),m.lineTo(-_,-T+v),m.quadraticCurveTo(-_,-T,-_+v,-T),m},l=7.7,c=7.4,h=(_,T,v,m)=>{let w=new ta(_,{depth:T,bevelEnabled:!1,curveSegments:10});return w.rotateX(Math.PI/2),this.own(w,m,v)};h(o(l,c,1.6),.35,0,s.ground),h(o(l-.12,c-.12,1.5),.7,-.35,s.soil),h(o(l-.5,c-.5,1.3),.5,-1.05,s.under);for(let _=0;_<16;_++){let T=this.own(new di(.4+a()*.9,18),s.spot,.006+_*4e-4);T.rotation.x=-Math.PI/2,T.position.x=(a()-.5)*12.4,T.position.z=(a()-.5)*11.6,T.scale.y=.7}this.ribbon(t,.62,.018,s.edge),this.ribbon(t,.5,.03,s.path);for(let[_,T]of[[t[0],.62],[t[t.length-1],.62]]){let v=this.own(new di(T,24),s.edge,.019);v.rotation.x=-Math.PI/2,v.position.x=_[0],v.position.z=_[1],v=this.own(new di(T-.12,24),s.path,.031),v.rotation.x=-Math.PI/2,v.position.x=_[0],v.position.z=_[1]}let u=[];for(let _=4;_<t.length-3;_+=5){let T=t[_-1],v=t[_+1],m=Math.hypot(v[0]-T[0],v[1]-T[1]),w=(v[0]-T[0])/m*.018,E=(v[1]-T[1])/m*.018,R=(v[1]-T[1])/m*.44,I=-(v[0]-T[0])/m*.44,[U,k]=t[_],G=[[U+R-w,k+I-E],[U-R-w,k-I-E],[U-R+w,k-I+E],[U+R+w,k+I+E]];for(let V of[0,1,2,0,2,3])u.push(G[V][0],0,G[V][1])}let d=new kt;d.setAttribute("position",new Mt(u,3)),d.setAttribute("normal",new Mt(u.map((_,T)=>T%3===1?1:0),3));let f=this.own(d,s.edge,.036);f.material.side=cn,f.material.color.multiplyScalar(1.15);for(let _ of e.props){let T=L2[_.k],v=this.mesh(_.k,T?T[Math.floor(a()*T.length)]:{});this.level.add(v);let[m,w,E]=$l(_,.5);if(v.position.set(m,0,w),v.rotation.y=E,_.k==="mill"){let R=this.mesh("blades");R.position.set(0,3.05,1.15),R.castShadow=!1,v.add(R),this.mills.push(R)}if(_.k==="crane"){let R=this.mesh("jib");this.level.add(R),R.position.set(_.x,0,_.z),v.rotation.y=0,this.moving.push([R,_])}_.k==="balloon"&&this.moving.push([v,_])}let p=t[t.length-1],y=this.mesh("cart");y.position.set(p[0],0,p[1]-.75),this.level.add(y),(e.gates||[]).forEach((_,T)=>{let v=Math.min(t.length-2,Math.round(_.s/.1)),m=t[v-1],w=t[v+1],[E,R]=t[v],I=Math.atan2(w[0]-m[0],w[1]-m[1]),U=new qt;U.position.set(E,0,R),U.rotation.y=I;let k=this.mesh("gate"),G=this.mesh("bar");G.position.set(-1,.72,0),U.add(k,G),this.level.add(U);let V=["#ffcf3d","#ff7fb0","#7fe08a"][T%3],Y=this.mesh("panel");Y.position.set(_.x,0,_.z),this.level.add(Y);let B=new fi({color:"#3c6ea5",emissive:V,emissiveIntensity:0}),J=new Pt(this.geo("cell"),B);J.position.copy(Y.position),this.level.add(J);let X=E-Math.cos(I)*1,Q=R+Math.sin(I)*1,ce=Math.hypot(_.x-X,_.z-Q),Me=this.own(new Ii(.07,.02,ce),"#5a5568",.05);Me.position.set((_.x+X)/2,.05,(_.z+Q)/2),Me.rotation.y=Math.atan2(_.x-X,_.z-Q),Me.material.emissive=Mi(V),Me.material.emissiveIntensity=0,this.gates.push({bar:G,cm:B,wire:Me,open:0})});let g=0,x=[["bush","flowers","flowers","bench"],["duck","duck","flowers"],["flowers","bush","fence","fence"],["bush","bench","bush"]][e.c];for(let _=0;_<260&&g<26;_++){let T=(a()-.5)*13.6,v=(a()-.5)*13,m=(_<60,0);if(t.some(E=>Math.hypot(E[0]-T,E[1]-v)<1.25)||e.props.some(E=>!["balloon"].includes(E.k)&&Math.hypot(E.x-T,E.z-v)<Ea[E.k].r+.45)||(e.gates||[]).some(E=>Math.hypot(E.x-T,E.z-v)<.9)||Math.hypot(p[0]-T,p[1]-v)<2)continue;let w=this.mesh(x[Math.floor(a()*x.length)]);w.position.set(T,0,v),w.rotation.y=(a()-.5)*1.2,w.scale.setScalar(.85+a()*.4),w.castShadow=w.geometry!==this.cache["bench{}"],this.level.add(w),g++}let S=this.far=new qt;this.level.add(S);let A=this.own(new ts(44,34),s.ground,.002);A.rotation.x=-Math.PI/2,A.position.z=7.2,S.add(A);for(let _=0;_<20;_++){let T=_>13,v=T?-8.2-a()*1.2:8.3+a()*5,m=(a()-.5)*13;if(_%3===0&&!T){let E=this.own(new di(.5+a()*.9,18),s.spot,.004+_*4e-4);E.rotation.x=-Math.PI/2,E.position.x=m,E.position.z=v,E.scale.y=.7,S.add(E);continue}let w=this.mesh(T?"bush":x[Math.floor(a()*x.length)]);w.position.set(m,0,v),w.rotation.y=(a()-.5)*1.2,w.scale.setScalar(.85+a()*.4),w.castShadow=!T,S.add(w)}S.visible=!!this.tall,this.setTime(this.t)}setTime(e){this.t=e;let t=rr(e);this.sun.position.set(t[0]*28,t[1]*28,t[2]*28);let n=Math.sin(Math.PI*e),s=e<.5?Mi("#ffd3a1"):Mi("#ffae8c");this.sun.color.copy(s).lerp(Mi("#fff6e2"),Math.pow(n,.7)),this.sun.intensity=2.7+.2*n,this.hemi.intensity=1.45+.3*n;for(let[a,o]of this.moving||[]){let[l,c,h]=$l(o,e);a.position.x=l,a.position.z=c,a.rotation.y=h}let r=this.theme?.sky;if(r){let a=Math.pow(Math.abs(e*2-1),1.6);this.sky=[Mi(r[1]).lerp(Mi(e<.5?"#8fc3ee":"#a9a6ea"),a*.8).getStyle(),Mi("#effaff").lerp(Mi(e<.5?r[0]:r[2]),a).getStyle()]}}gate(e,t,n,s){let r=this.gates[e];r&&(r.open+=((n?1:0)-r.open)*Math.min(1,s*9),r.bar.rotation.z=r.open*1.35,r.cm.emissiveIntensity=t?.85:0,r.wire.material.emissiveIntensity=t?.8:0)}puff(e,t,n,s,r,a={}){for(let o=0;o<r;o++){let l=new Pt(this.ballG||=new na(.06,1),new wn({color:s,transparent:!0}));l.position.set(e+(Math.random()-.5)*(a.w||.3),t,n+(Math.random()-.5)*(a.w||.3)),l.userData.v=[(Math.random()-.5)*(a.s||1.6),(a.up||1.6)*(.5+Math.random()),(Math.random()-.5)*(a.s||1.6)],l.userData.l=1,l.userData.g=a.g??5,l.scale.setScalar(.6+Math.random()*(a.big||.8)),this.scene.add(l),this.bits.push(l)}}resize(e,t,n,s){this.w=e,this.h=t,this.tall=e/t<.8,this.far&&(this.far.visible=this.tall);let r=this.sun.shadow.camera;r.bottom=this.tall?-16:-11,r.updateProjectionMatrix();let a=Math.min(devicePixelRatio||1,e*t>9e5?1.6:2);this.r.setPixelRatio(a),this.r.setSize(e,t,!1);let o=this.cam;o.aspect=e/t;let l=55*Math.PI/180,c=new N(0,Math.sin(l),Math.cos(l)),h=this.tall,u=[];for(let x of[-1,1])for(let S of[-1,1])u.push([x*(h?5:7.9),0,S*7.3]);u.push([-3,3.4,-5.5],[3,3.4,-5.5]);let d=20,f=85,p=0,y=t-n-s,g=x=>{o.position.copy(c).multiplyScalar(x),o.lookAt(0,0,0),o.clearViewOffset(),o.updateProjectionMatrix(),o.updateMatrixWorld();let S=1e9,A=-1e9,_=0;for(let T of u){let v=new N(...T).project(o);_=Math.max(_,Math.abs(v.x));let m=(1-v.y)/2*t;S=Math.min(S,m),A=Math.max(A,m)}return p=(S+A)/2-(n+y/2),_<=.985&&A-S<=y};for(let x=0;x<18;x++){let S=(d+f)/2;g(S)?f=S:d=S}g(f),o.setViewOffset(e,t,0,p,e,t),o.updateProjectionMatrix()}screen(e,t,n){let s=new N(e,t,n).project(this.cam);return[(s.x+1)/2*this.w,(1-s.y)/2*this.h]}draw(e,t){for(let n of this.mills||[])n.rotation.z=t*.5;for(let n=this.bits.length;n--;){let s=this.bits[n],r=s.userData;r.l-=e*1.4,r.v[1]-=r.g*e,s.position.x+=r.v[0]*e,s.position.y=Math.max(.05,s.position.y+r.v[1]*e),s.position.z+=r.v[2]*e,s.material.opacity=Math.min(1,r.l*2),r.l<=0&&(this.scene.remove(s),s.material.dispose(),this.bits.splice(n,1))}this.r.render(this.scene,this.cam)}};var Ue=61,Ra=.2,tv=[0,Math.sin(55*Math.PI/180),Math.cos(55*Math.PI/180)];function Au(i){let e=i.path,t=e[e.length-1];return i.props.concat([{k:"cartroof",x:t[0],z:t[1]-.75}])}Ea.cartroof={r:.9,p:[["b",0,.6,0,.75,.45,.45],["c",-.6,2.4,-.3,1.1,.18]]};var Cp=[[0,0],[.2,0],[-.2,0],[0,.2],[0,-.2]],N2=Array.from({length:32},(i,e)=>{let t=0;for(let n=0;n<5;n++)e>>n&1||(t+=n?1:2);return t/6<Ui?1:0}),D2=Array.from({length:Ue},(i,e)=>rr(e/(Ue-1))),Jl=new Map,zp=null;function U2(i,e,t){(zp!==t||Jl.size>3e3)&&(Jl=new Map,zp=t);let n=i.k+","+i.x+","+i.z+","+(i.a||0)+","+(i.x2||0)+","+(i.z2||0)+","+(i.w||0),s=Jl.get(n);if(s)return s;let r=e.length,a=[i];s=new Uint8Array(r*Ue);for(let o=0;o<r;o++)for(let l=0;l<Ue;l++){let c=0;for(let h=0;h<5;h++)ar(a,e[o][0]+Cp[h][0],.3,e[o][1]+Cp[h][1],l/(Ue-1),D2[l])&&(c|=1<<h);s[o*Ue+l]=c}return Jl.set(n,s),s}function Eu(i){let e=i.P||Kl(i.path,Ra),t=Au(i),n=e.length,s=new Uint8Array(n*Ue),r=new Uint8Array(n*Ue);for(let l of t){let c=U2(l,e,i.path);for(let h=0;h<r.length;h++)r[h]|=c[h]}for(let l=0;l<r.length;l++)s[l]=N2[r[l]];let a=new Uint8Array(n*Ue);for(let l=0;l<n;l++)for(let c=0;c<Ue;c++)a[l*Ue+c]=s[l*Ue+c]&&(c<1||s[l*Ue+c-1])&&(c>Ue-2||s[l*Ue+c+1])?1:0;let o=(i.gates||[]).map(l=>({i:Math.round(l.s/Ra),lit:Array.from({length:Ue},(c,h)=>!ar(t,l.x,.85,l.z,h/(Ue-1)))}));return{P:e,n,S:s,E:a,G:o}}function Ip(i,e=Eu(i),t=0){let{n,E:s,G:r}=e,a=n*Ue,o=(E,R)=>{if(E>=n)return!1;for(let I of r)if(I.i===E&&!I.lit[R])return!1;return!0},l=new Uint8Array(a),c=new Uint8Array(a),h=[];for(let E=0;E<Ue;E++)s[(n-1)*Ue+E]&&(l[(n-1)*Ue+E]=1,h.push((n-1)*Ue+E));for(;h.length;){let E=h.pop(),R=E/Ue|0,I=E%Ue,U=[];I&&U.push(E-1),I<Ue-1&&U.push(E+1),R&&o(R,I)&&U.push(E-Ue);for(let k of U)s[k]&&!l[k]&&(l[k]=1,h.push(k))}let u=i.t0==null?null:Math.round(i.t0*(Ue-1));h=[];let d=t*Ue;for(let E=0;E<Ue;E++)(u==null||E===u)&&s[d+E]&&(c[d+E]=1,h.push(d+E));for(;h.length;){let E=h.pop(),R=E/Ue|0,I=E%Ue,U=[];I&&U.push(E-1),I<Ue-1&&U.push(E+1),o(R+1,I)&&U.push(E+Ue);for(let k of U)s[k]&&!c[k]&&(c[k]=1,h.push(k))}let f=0,p=0;for(let E=0;E<a;E++)c[E]&&(f++,l[E]||p++);let y=new Float32Array(a*2).fill(1e9),g=new Int32Array(a*2).fill(-1),x=Array.from({length:Ue*14},()=>[]),S=-1;for(let E=0;E<Ue;E++)if((u==null||E===u)&&s[d+E]&&l[d+E]){let R=(d+E)*2;y[R]=y[R+1]=0,x[0].push(R,R+1)}for(let E=0;E<x.length&&S<0;E++)for(let R=0;R<x[E].length;R++){let I=x[E][R];if(y[I]!==E)continue;let U=I&1,k=I>>1,G=k/Ue|0,V=k%Ue;if(G===n-1){S=I;break}let Y=(B,J)=>{E+J<y[B]&&E+J<x.length&&(y[B]=E+J,g[B]=I,x[E+J].push(B))};o(G+1,V)&&s[k+Ue]&&Y((k+Ue)*2+U,0),V<Ue-1&&s[k+1]&&Y((k+1)*2+1,U?1:6),V&&s[k-1]&&Y((k-1)*2,U?6:1)}if(S<0){let E=0;for(let R=0;R<a;R++)c[R]&&(E=Math.max(E,R/Ue|0));return{fail:1,far:E/n}}let A=[];for(let E=S;E>=0;E=g[E])A.push([E>>1]);A.reverse();let _=0,T=0,v=0,m=[],w=-1;for(let[E]of A){let R=E/Ue|0,I=E%Ue;if(m.length){let U=I-m[m.length-1][1];if(U){_+=Math.abs(U);let k=Math.sign(U);v&&k!==v&&T++,v=k}}m.push([R,I]),w=R}return{travel:_/(Ue-1),rev:T,trap:p/Math.max(1,f),sol:m,len:n*Ra}}var Ca={en:{name:"Snowman in July",daily:"Street of the day",best:"Best today",record:"New best today!",row:"days in a row",soon:"Next street in",faster:"Faster!",play:"Play",levels:"Streets",hats:"Hats",next:"Next",again:"Again",street:"Street",won:"Made it!",lost:"All melted!",drag:"Drag the sun. The shadows move with it.",shade:"He walks on his own, but only in the shade.",tap:"Tap to dash through a sunny gap. It costs him a little snow.",key:"Press Space or click to dash through a sunny gap. It costs him a little snow.",gate:"The gate opens while the sun shines on its panel.",trap:"Dead end! Dash, or turn the sun back.",hint:"Hint",ad:"Watch an ad",freeze:"Watch an ad: freeze him again",dbl:"Watch an ad: double snowflakes",skip:"Watch an ad: skip this street",hintad:"Watch an ad: show me where the sun goes",sound:"Sound",off:"Off",on:"On",back:"Back",resume:"Keep going",buy:"Buy",wear:"Wear",worn:"On",locked:"Finish the streets before it",end:"You did it! Home, and still in one piece.",card:"Postcard",cards:["Dear penguins, I overslept and now it is July. I am walking home. Town is hot. I like the shady side.","Dear penguins, I found the beach. Everyone here lies in the sun on purpose. Very strange people.","Dear penguins, the farm is all sky and hardly any shade. A cow licked me. I think she liked it.","Dear penguins, the big city! Cranes, balloons and a lot of hot pavement. I can almost smell the snow.","Dear penguins, open the freezer door. I am outside."],chapters:["Hot Town","Too Much Beach","Farm at Noon","Big City"],hat:["Bare head","Straw hat","Bucket hat","Cap","Party hat","Top hat","Ice cream","Umbrella","Crown"]},de:{name:"Snowman in July",daily:"Stra\xDFe des Tages",best:"Heute am besten",record:"Neue Bestzeit heute!",row:"Tage in Folge",soon:"N\xE4chste Stra\xDFe in",faster:"Schneller!",play:"Spielen",levels:"Stra\xDFen",hats:"H\xFCte",next:"Weiter",again:"Nochmal",street:"Stra\xDFe",won:"Geschafft!",lost:"Geschmolzen!",drag:"Zieh die Sonne. Die Schatten wandern mit.",shade:"Er l\xE4uft von allein, aber nur im Schatten.",tap:"Tippe, um durch die Sonne zu flitzen. Das kostet ihn etwas Schnee.",key:"Leertaste oder Klick: Er flitzt durch die Sonne. Das kostet ihn etwas Schnee.",gate:"Die Schranke ist offen, solange die Sonne auf ihr Solarpanel scheint.",trap:"Sackgasse! Flitze los oder dreh die Sonne zur\xFCck.",hint:"Tipp",ad:"Werbung ansehen",freeze:"Werbung ansehen: wieder einfrieren",dbl:"Werbung ansehen: doppelte Schneeflocken",skip:"Werbung ansehen: Stra\xDFe \xFCberspringen",hintad:"Werbung ansehen: Zeig mir, wohin die Sonne muss",sound:"Ton",off:"Aus",on:"An",back:"Zur\xFCck",resume:"Weiterspielen",buy:"Kaufen",wear:"Aufsetzen",worn:"Auf",locked:"Schaffe erst die Stra\xDFen davor",end:"Geschafft! Zu Hause, und noch in einem St\xFCck.",card:"Postkarte",cards:["Liebe Pinguine, ich habe verschlafen, und jetzt ist Juli. Ich laufe nach Hause. Die Stadt ist hei\xDF. Ich mag die Schattenseite.","Liebe Pinguine, ich habe den Strand gefunden. Hier legen sich alle freiwillig in die Sonne. Sehr seltsame Leute.","Liebe Pinguine, auf dem Bauernhof gibt es viel Himmel und kaum Schatten. Eine Kuh hat mich abgeleckt. Ich glaube, es hat ihr geschmeckt.","Liebe Pinguine, die Gro\xDFstadt! Kr\xE4ne, Ballons und viel hei\xDFes Pflaster. Ich kann den Schnee fast riechen.","Liebe Pinguine, macht die K\xFChlt\xFCr auf. Ich stehe davor."],chapters:["Hei\xDFe Kleinstadt","Zu viel Strand","Mittags auf dem Hof","Gro\xDFstadt"],hat:["Ohne Hut","Strohhut","Fischerhut","Kappe","Partyhut","Zylinder","Eiscreme","Schirm","Krone"]},es:{name:"Snowman in July",daily:"Calle del d\xEDa",best:"Mejor de hoy",record:"\xA1Tu mejor tiempo de hoy!",row:"d\xEDas seguidos",soon:"Pr\xF3xima calle en",faster:"\xA1M\xE1s r\xE1pido!",play:"Jugar",levels:"Calles",hats:"Sombreros",next:"Siguiente",again:"Otra vez",street:"Calle",won:"\xA1Lo logr\xF3!",lost:"\xA1Se derriti\xF3!",drag:"Arrastra el sol. Las sombras se mueven con \xE9l.",shade:"Camina solo, pero \xFAnicamente por la sombra.",tap:"Toca para cruzar corriendo una zona de sol. Le cuesta un poco de nieve.",key:"Espacio o clic para cruzar corriendo una zona de sol. Le cuesta un poco de nieve.",gate:"La barrera se abre mientras el sol da en su panel.",trap:"\xA1Sin salida! Corre o haz retroceder el sol.",hint:"Pista",ad:"Ver un anuncio",freeze:"Ver un anuncio: congelarlo de nuevo",dbl:"Ver un anuncio: el doble de copos",skip:"Ver un anuncio: saltar esta calle",hintad:"Ver un anuncio: mu\xE9strame ad\xF3nde va el sol",sound:"Sonido",off:"No",on:"S\xED",back:"Volver",resume:"Continuar",buy:"Comprar",wear:"Poner",worn:"Puesto",locked:"Termina antes las calles anteriores",end:"\xA1Lo lograste! En casa y de una pieza.",card:"Postal",cards:["Queridos ping\xFCinos: me qued\xE9 dormido y ya es julio. Vuelvo a casa andando. En el pueblo hace calor. Me gusta el lado de la sombra.","Queridos ping\xFCinos: encontr\xE9 la playa. Aqu\xED todos se tumban al sol a prop\xF3sito. Qu\xE9 gente tan rara.","Queridos ping\xFCinos: en la granja hay mucho cielo y casi nada de sombra. Una vaca me lami\xF3. Creo que le gust\xF3.","Queridos ping\xFCinos: \xA1la gran ciudad! Gr\xFAas, globos y mucho pavimento caliente. Casi puedo oler la nieve.","Queridos ping\xFCinos: abran la puerta del congelador. Estoy fuera."],chapters:["Pueblo caluroso","Demasiada playa","Mediod\xEDa en la granja","La gran ciudad"],hat:["Sin sombrero","De paja","De pescador","Gorra","De fiesta","De copa","Helado","Paraguas","Corona"]},fr:{name:"Snowman in July",daily:"Rue du jour",best:"Meilleur temps du jour",record:"Nouveau record du jour !",row:"jours de suite",soon:"Prochaine rue dans",faster:"Plus vite !",play:"Jouer",levels:"Rues",hats:"Chapeaux",next:"Suivant",again:"Encore",street:"Rue",won:"R\xE9ussi !",lost:"Tout fondu !",drag:"Fais glisser le soleil. Les ombres bougent avec lui.",shade:"Il marche tout seul, mais seulement \xE0 l\u2019ombre.",tap:"Touche l\u2019\xE9cran pour foncer \xE0 travers le soleil. Il y perd un peu de neige.",key:"Espace ou clic pour foncer \xE0 travers le soleil. Il y perd un peu de neige.",gate:"La barri\xE8re s\u2019ouvre tant que le soleil \xE9claire son panneau.",trap:"Impasse ! Fonce ou ram\xE8ne le soleil en arri\xE8re.",hint:"Indice",ad:"Regarder une pub",freeze:"Regarder une pub : le regeler",dbl:"Regarder une pub : doubler les flocons",skip:"Regarder une pub : passer cette rue",hintad:"Regarder une pub : montre-moi o\xF9 mettre le soleil",sound:"Son",off:"Non",on:"Oui",back:"Retour",resume:"Continuer",buy:"Acheter",wear:"Mettre",worn:"Port\xE9",locked:"Termine d\u2019abord les rues pr\xE9c\xE9dentes",end:"Bravo ! \xC0 la maison, et en un seul morceau.",card:"Carte postale",cards:["Chers pingouins, je me suis r\xE9veill\xE9 trop tard : on est en juillet. Je rentre \xE0 pied. Il fait chaud en ville. J\u2019aime le c\xF4t\xE9 ombre.","Chers pingouins, j\u2019ai trouv\xE9 la plage. Ici, tout le monde s\u2019allonge au soleil expr\xE8s. Dr\xF4les de gens.","Chers pingouins, \xE0 la ferme il y a beaucoup de ciel et presque pas d\u2019ombre. Une vache m\u2019a l\xE9ch\xE9. Je crois qu\u2019elle a aim\xE9.","Chers pingouins, la grande ville ! Des grues, des ballons et beaucoup de trottoirs br\xFBlants. Je sens presque la neige.","Chers pingouins, ouvrez la porte du cong\xE9lateur. Je suis devant."],chapters:["Ville br\xFBlante","Trop de plage","Midi \xE0 la ferme","La grande ville"],hat:["T\xEAte nue","De paille","Bob","Casquette","De f\xEAte","Haut-de-forme","Glace","Parapluie","Couronne"]},pt:{name:"Snowman in July",daily:"Rua do dia",best:"Melhor de hoje",record:"Novo recorde de hoje!",row:"dias seguidos",soon:"Pr\xF3xima rua em",faster:"Mais r\xE1pido!",play:"Jogar",levels:"Ruas",hats:"Chap\xE9us",next:"Pr\xF3xima",again:"De novo",street:"Rua",won:"Conseguiu!",lost:"Derreteu!",drag:"Arraste o sol. As sombras se movem com ele.",shade:"Ele anda sozinho, mas s\xF3 na sombra.",tap:"Toque para correr por um trecho de sol. Custa um pouco de neve.",key:"Espa\xE7o ou clique para correr por um trecho de sol. Custa um pouco de neve.",gate:"A cancela abre enquanto o sol bate no painel dela.",trap:"Sem sa\xEDda! Corra ou volte o sol.",hint:"Dica",ad:"Ver um an\xFAncio",freeze:"Ver um an\xFAncio: congelar de novo",dbl:"Ver um an\xFAncio: dobrar os flocos",skip:"Ver um an\xFAncio: pular esta rua",hintad:"Ver um an\xFAncio: mostre para onde vai o sol",sound:"Som",off:"N\xE3o",on:"Sim",back:"Voltar",resume:"Continuar",buy:"Comprar",wear:"Usar",worn:"Em uso",locked:"Termine antes as ruas anteriores",end:"Voc\xEA conseguiu! Em casa e inteiro.",card:"Cart\xE3o-postal",cards:["Queridos pinguins, dormi demais e j\xE1 \xE9 julho. Estou voltando a p\xE9 para casa. A cidade est\xE1 quente. Gosto do lado da sombra.","Queridos pinguins, encontrei a praia. Aqui todos se deitam no sol de prop\xF3sito. Gente muito estranha.","Queridos pinguins, na fazenda h\xE1 muito c\xE9u e quase nenhuma sombra. Uma vaca me lambeu. Acho que ela gostou.","Queridos pinguins, a cidade grande! Guindastes, bal\xF5es e muito asfalto quente. Quase sinto o cheiro da neve.","Queridos pinguins, abram a porta do freezer. Estou aqui fora."],chapters:["Cidade quente","Praia demais","Meio-dia na fazenda","Cidade grande"],hat:["Sem chap\xE9u","De palha","De pescador","Bon\xE9","De festa","Cartola","Sorvete","Guarda-chuva","Coroa"]},it:{name:"Snowman in July",daily:"Strada del giorno",best:"Migliore di oggi",record:"Nuovo record di oggi!",row:"giorni di fila",soon:"Prossima strada tra",faster:"Pi\xF9 veloce!",play:"Gioca",levels:"Strade",hats:"Cappelli",next:"Avanti",again:"Ancora",street:"Strada",won:"Ce l\u2019ha fatta!",lost:"Tutto sciolto!",drag:"Trascina il sole. Le ombre si muovono con lui.",shade:"Cammina da solo, ma soltanto all\u2019ombra.",tap:"Tocca per correre attraverso il sole. Gli costa un po\u2019 di neve.",key:"Spazio o clic per correre attraverso il sole. Gli costa un po\u2019 di neve.",gate:"La sbarra resta aperta finch\xE9 il sole illumina il suo pannello.",trap:"Vicolo cieco! Corri o riporta indietro il sole.",hint:"Aiuto",ad:"Guarda uno spot",freeze:"Guarda uno spot: ricongelalo",dbl:"Guarda uno spot: raddoppia i fiocchi",skip:"Guarda uno spot: salta questa strada",hintad:"Guarda uno spot: mostrami dove va il sole",sound:"Audio",off:"No",on:"S\xEC",back:"Indietro",resume:"Continua",buy:"Compra",wear:"Indossa",worn:"Indossato",locked:"Prima finisci le strade precedenti",end:"Ce l\u2019hai fatta! A casa, e tutto intero.",card:"Cartolina",cards:["Cari pinguini, ho dormito troppo e ora \xE8 luglio. Torno a casa a piedi. In citt\xE0 fa caldo. Mi piace il lato in ombra.","Cari pinguini, ho trovato la spiaggia. Qui tutti si sdraiano al sole apposta. Gente molto strana.","Cari pinguini, alla fattoria c\u2019\xE8 tanto cielo e quasi niente ombra. Una mucca mi ha leccato. Credo che le sia piaciuto.","Cari pinguini, la grande citt\xE0! Gru, mongolfiere e tanto asfalto bollente. Sento quasi l\u2019odore della neve.","Cari pinguini, aprite la porta del congelatore. Sono qui fuori."],chapters:["Citt\xE0 bollente","Troppa spiaggia","Mezzogiorno in fattoria","La grande citt\xE0"],hat:["Senza cappello","Di paglia","Da pescatore","Berretto","Da festa","Cilindro","Gelato","Ombrello","Corona"]}};var jl="snowman-in-july";var lr=null,kp=!1,Ru=!1,Np=!1,zu=!1,Cu=-1,F2=()=>new Promise((i,e)=>{let t=document.createElement("script");t.src="none.js",t.onload=i,t.onerror=e,document.head.append(t)}),O2=(i,e)=>Promise.race([i,new Promise((t,n)=>setTimeout(()=>n(new Error("late")),e))]),or=i=>{if(lr)try{let e=i(lr.game);e&&e.catch&&e.catch(()=>{})}catch{}},Pp=0,Lp=0,Iu=()=>{if(clearTimeout(Lp),!Np||zu===Ru)return;let i=1100-(Date.now()-Pp);if(i>0){Lp=setTimeout(Iu,i);return}Pp=Date.now(),Ru=zu,or(e=>Ru?e.gameplayStart():e.gameplayStop())},Je={lang:"en",mobile:!1,audio:!0,paused:!1,canReward:!1,onAudio(){},onPause(){},async init(){this.mobile=matchMedia("(pointer:coarse)").matches;let i=navigator.language;try{await O2(F2().then(()=>window.CrazyGames.SDK.init()),6e3);let e=window.CrazyGames.SDK;if(e.environment==="disabled")throw 0;lr=e,or(s=>s.loadingStart());let t=e.user.systemInfo;i=t.locale||i,this.mobile=t.device.type!=="desktop";let n=s=>{this.audio=!(s&&s.muteAudio),this.onAudio()};this.audio=!(e.game.settings&&e.game.settings.muteAudio),e.game.addSettingsChangeListener(n)}catch{}this.lang=(i||"en").slice(0,2).toLowerCase()},progress(){},ready(){return Np=!0,or(i=>i.loadingStop()),Iu(),Promise.resolve()},say(i){zu=i==="gameplay_started",Iu()},async load(){let i=null;try{if(!lr)throw 0;i=lr.data.getItem(jl)}catch{kp=!0;try{i=localStorage.getItem(jl+"-here")}catch{}}try{return i?JSON.parse(i):null}catch{return null}},save(i){let e=JSON.stringify(i);try{kp?localStorage.setItem(jl+"-here",e):lr.data.setItem(jl,e)}catch{}let t=i.stars.filter(n=>n>0).length;if(t!==Cu){let n=Cu<0;Cu=t,or(s=>s.reportGameCompletedPercentage(Math.round(t/40*100))),or(s=>s.setGameContext({streetsDone:t})),!n&&t&&t%10===0&&or(s=>s.happytime())}},between(){return Promise.resolve(!1)},reward(){return Promise.resolve(!1)}};var tn,za,Ql,cr={},us,ku=null,wt={on:!0,async load(i){try{tn=new(window.AudioContext||window.webkitAudioContext)}catch{return}za=tn.createGain(),za.connect(tn.destination),Ql=tn.createGain(),Ql.gain.value=.32,Ql.connect(za),this.apply(),await Promise.all(i.map(e=>this.get(e)))},async get(i){if(cr[i]||!tn)return cr[i];try{let e=await fetch("a/"+i+".mp3");cr[i]=await tn.decodeAudioData(await e.arrayBuffer())}catch{}return cr[i]},apply(){if(!tn)return;let i=this.on&&Je.audio&&!Je.paused&&!document.hidden;za.gain.value=i?1:0,i?tn.resume&&tn.resume().catch(()=>{}):tn.suspend&&tn.suspend().catch(()=>{})},play(i,e=1,t=1){if(!tn||!cr[i]||tn.state!=="running")return;let n=tn.createBufferSource(),s=tn.createGain();n.buffer=cr[i],n.playbackRate.value=t,s.gain.value=e,n.connect(s),s.connect(za),n.start()},async music(i){if(ku===i)return;ku=i;let e=await this.get(i);if(!(ku!==i||!e)){if(us)try{us.stop()}catch{}us=tn.createBufferSource(),us.buffer=e,us.loop=!0,us.connect(Ql),us.start()}},wake(){this.apply()}};var ei=[{c:0,path:[[-2.65,5.2],[-2.65,.55],[2.95,.55],[2.95,-4.2]],props:[{k:"tall",x:-5.35,z:.55,a:0},{k:"parasol",x:-.9,z:-5.25,a:0},{k:"tree",x:.05,z:-3.15,a:0},{k:"tree",x:-.9,z:-1.25,a:0},{k:"parasol",x:-3,z:-.2,a:0}],gates:[],t0:.7333333333333333,sol:[[0,.733],[5.4,.733],[5.4,.767],[5.6,.767],[5.6,.8],[5.8,.8],[5.8,.817],[6,.817],[6,.85],[6.2,.85],[6.2,.867],[6.4,.867],[6.4,.9],[9.4,.9],[9.4,.917],[9.6,.917],[9.6,.933],[9.8,.933],[9.8,.95],[10,.95],[10,.967],[10.2,.967],[10.2,.983],[14.2,.983]]},{c:0,path:[[-4,5.2],[-4,-.1],[2.45,-.1],[2.45,-4.2]],props:[{k:"tall",x:-4.05,z:-3.9,a:0},{k:"tree",x:-5.55,z:1,a:0},{k:"parasol",x:-4.6,z:-.65,a:0},{k:"house",x:-6.2,z:3.35,a:0},{k:"house",x:-1.15,z:-5.05,a:0}],gates:[],t0:.7,sol:[[0,.7],[7.6,.7],[7.6,.717],[7.8,.717],[7.8,.733],[8,.733],[8,.767],[8.2,.767],[8.2,.783],[8.4,.783],[8.4,.8],[8.6,.8],[8.6,.817],[8.8,.817],[8.8,.833],[9.2,.833],[9.2,.85],[9.4,.85],[9.4,.867],[9.6,.867],[9.6,.883],[9.8,.883],[9.8,.9],[10,.9],[10,.917],[10.4,.917],[10.4,.933],[10.6,.933],[10.6,.95],[11,.95],[11,.967],[11.2,.967],[11.2,.983],[13,.983],[13,1],[15.2,1]]},{c:0,path:[[-2.7,5.2],[-2.7,1.1],[3.3,1.1],[3.3,-4.2]],props:[{k:"poplar",x:-3.9,z:1.55,a:0},{k:"tree",x:-3.5,z:-.55,a:0},{k:"parasol",x:-.15,z:-3.1,a:0},{k:"parasol",x:-.75,z:-1.15,a:0},{k:"stall",x:-.05,z:-5,a:0}],gates:[],t0:.6666666666666666,sol:[[0,.667],[2,.667],[2,.683],[2.2,.683],[2.2,.717],[4.8,.717],[4.8,.733],[5,.733],[5,.767],[5.2,.767],[5.2,.8],[5.4,.8],[5.4,.817],[5.6,.817],[5.6,.85],[5.8,.85],[5.8,.867],[6,.867],[6,.883],[6.2,.883],[6.2,.9],[6.4,.9],[6.4,.933],[6.6,.933],[6.6,.95],[7,.95],[7,.967],[7.2,.967],[7.2,.983],[10.6,.983],[10.6,1],[14.6,1]]},{c:0,path:[[3.1,5.2],[3.1,3.05],[-3.65,3.05],[-3.65,-2.45],[1.9,-2.45],[1.9,-4.2]],props:[{k:"poplar",x:1.6,z:1.15,a:0},{k:"house",x:4.4,z:1.6,a:0},{k:"poplar",x:4.3,z:4.2,a:0},{k:"tree",x:.05,z:.3,a:0},{k:"parasol",x:-2.4,z:-.1,a:0},{k:"parasol",x:-2.35,z:-1.1,a:0},{k:"tree",x:-.3,z:-4.05,a:0},{k:"poplar",x:-1.85,z:-4.5,a:0}],gates:[],t0:.1,sol:[[0,.1],[8.6,.1],[8.6,.083],[9.6,.083],[9.6,.1],[11.4,.1],[11.4,.133],[11.6,.133],[11.6,.183],[11.8,.183],[11.8,.3],[18,.3],[18,.317],[18.2,.317],[18.2,.35],[18.4,.35],[18.4,.367],[18.6,.367],[18.6,.4],[18.8,.4],[18.8,.417],[19.2,.417],[19.2,.433],[19.6,.433],[19.6,.45],[19.8,.45],[19.8,.467],[20.4,.467]]},{c:0,path:[[-3.9,5.2],[-3.9,3.2],[2.95,3.2],[2.95,-1.65],[-3.4,-1.65],[-3.4,-4.2]],props:[{k:"poplar",x:4.8,z:.35,a:0},{k:"parasol",x:2.15,z:-3.45,a:0},{k:"poplar",x:3.95,z:-2.65,a:0},{k:"poplar",x:.45,z:1.95,a:0},{k:"tall",x:-.6,z:-6.1,a:0},{k:"tall",x:3.15,z:-5.25,a:0},{k:"parasol",x:4.35,z:-1.35,a:0},{k:"parasol",x:.45,z:-4.1,a:0}],gates:[],t0:.08333333333333333,sol:[[0,.083],[.4,.083],[.4,.067],[.8,.067],[.8,.05],[1,.05],[1,.033],[1.2,.033],[1.2,.017],[1.6,.017],[1.6,0],[5.2,0],[5.2,.033],[5.8,.033],[5.8,.05],[6.2,.05],[6.2,.067],[6.6,.067],[6.6,.083],[7,.083],[7,.1],[7.2,.1],[7.2,.117],[7.6,.117],[7.6,.133],[7.8,.133],[7.8,.15],[8.2,.15],[8.2,.167],[12,.167],[12,.2],[13,.2],[13,.283],[21.2,.283]]},{c:0,path:[[3,5.2],[3,3.4],[-3.2,3.4],[-3.2,-1.6],[2.95,-1.6],[2.95,-4.2]],props:[{k:"tall",x:-4.7,z:-2.95,a:0},{k:"parasol",x:-.8,z:2.15,a:0},{k:"parasol",x:-4.2,z:-.7,a:0},{k:"poplar",x:-5.4,z:.5,a:0},{k:"tree",x:1.45,z:-3.15,a:0},{k:"poplar",x:.5,z:1.3,a:0},{k:"parasol",x:-.8,z:-3.55,a:0},{k:"poplar",x:-2.6,z:-3.05,a:0}],gates:[],t0:.75,sol:[[0,.75],[.4,.75],[.4,.767],[1,.767],[1,.783],[3.6,.783],[3.6,1],[4.6,1],[4.6,.967],[5.2,.967],[5.2,.95],[5.6,.95],[5.6,.933],[6,.933],[6,.917],[6.4,.917],[6.4,.9],[6.8,.9],[6.8,.883],[7,.883],[7,.867],[10.2,.867],[10.2,.85],[19,.85],[19,.767],[19.6,.767],[19.6,.75],[20.4,.75]]},{c:0,path:[[3.6,5.2],[3.6,2.65],[-2.8,2.65],[-2.8,-1.5],[2.6,-1.5],[2.6,-4.2]],props:[{k:"parasol",x:-.35,z:.6,a:0},{k:"poplar",x:3.35,z:1.4,a:0},{k:"parasol",x:1.95,z:1,a:0},{k:"poplar",x:1.15,z:-2.7,a:0},{k:"tall",x:5.45,z:-5,a:0}],gates:[],t0:.5166666666666667,sol:[[0,.517],[7,.517],[7,.5],[7.2,.5],[7.2,.467],[7.4,.467],[7.4,.417],[7.6,.417],[7.6,.383],[7.8,.383],[7.8,.333],[8,.333],[8,.3],[8.2,.3],[8.2,.267],[8.4,.267],[8.4,.25],[8.6,.25],[8.6,.217],[8.8,.217],[8.8,.2],[9,.2],[9,.183],[9.2,.183],[9.2,.15],[9.4,.15],[9.4,.133],[10.4,.133],[10.4,.117],[10.8,.117],[10.8,.1],[11,.1],[11,.083],[11.4,.083],[11.4,.067],[11.6,.067],[11.6,.05],[11.8,.05],[11.8,.033],[12,.033],[12,.017],[15.6,.017],[15.6,.033],[16.2,.033],[16.2,.05],[16.6,.05],[16.6,.067],[19.8,.067]]},{c:0,path:[[2.85,5.2],[2.85,2.7],[-2.8,2.7],[-2.8,-1.4],[2.5,-1.4],[2.5,-4.2]],props:[{k:"tree",x:.2,z:-5.1,a:0},{k:"tree",x:-.45,z:1.2,a:0},{k:"poplar",x:1.1,z:1.35,a:0},{k:"parasol",x:-2.1,z:-2.6,a:0},{k:"poplar",x:-3.4,z:-2.55,a:0},{k:"poplar",x:-4,z:.7,a:0},{k:"tree",x:-4.65,z:-1.45,a:0},{k:"tree",x:-1.45,z:-4.4,a:0},{k:"poplar",x:.5,z:-2.7,a:0}],gates:[],t0:.7,sol:[[0,.7],[1.4,.7],[1.4,.717],[1.6,.717],[1.6,.733],[2,.733],[2,.75],[4.4,.75],[4.4,.967],[6.2,.967],[6.2,.95],[6.6,.95],[6.6,.933],[6.8,.933],[6.8,.917],[7,.917],[7,.9],[7.2,.9],[7.2,.883],[7.4,.883],[7.4,.867],[11,.867],[11,.783],[16.2,.783],[16.2,.833],[16.4,.833],[16.4,.867],[16.6,.867],[16.6,.917],[16.8,.917],[16.8,.933],[19,.933]]},{c:0,path:[[-2.95,5.2],[-2.95,2.45],[1.95,2.45],[1.95,-2.05],[-1.85,-2.05],[-1.85,-4.2]],props:[{k:"stall",x:-1.9,z:.2,a:0},{k:"tall",x:-5.1,z:1.7,a:0},{k:"poplar",x:-4.9,z:-1.25,a:0},{k:"parasol",x:3.8,z:-3.15,a:0},{k:"parasol",x:.35,z:1,a:0},{k:"tree",x:1.85,z:-3.45,a:0},{k:"parasol",x:.3,z:-4.8,a:0},{k:"poplar",x:3.15,z:-.95,a:0}],gates:[],t0:.7666666666666667,sol:[[0,.767],[5.6,.767],[5.6,.217],[6.4,.217],[6.4,.233],[6.6,.233],[6.6,.25],[6.8,.25],[6.8,.267],[9.2,.267],[9.2,.25],[9.4,.25],[9.4,.217],[16.8,.217]]},{c:0,path:[[2.8,5.2],[2.8,2.9],[-2.9,2.9],[-2.9,-1.6],[2.4,-1.6],[2.4,-4.2]],props:[{k:"tree",x:-.8,z:.85,a:0},{k:"tall",x:-5.9,z:-3.8,a:0},{k:"poplar",x:3.6,z:2.3,a:0},{k:"parasol",x:2.85,z:1,a:0},{k:"parasol",x:.95,z:.95,a:0},{k:"poplar",x:-4.3,z:-.5,a:0},{k:"poplar",x:-3,z:-3.2,a:0},{k:"parasol",x:-1.15,z:-3.05,a:0},{k:"tree",x:-.25,z:-4.5,a:0}],gates:[],t0:.43333333333333335,sol:[[0,.433],[4.8,.433],[4.8,.867],[5.6,.867],[5.6,.85],[6,.85],[6,.833],[6.2,.833],[6.2,.817],[6.4,.817],[6.4,.8],[6.6,.8],[6.6,.783],[6.8,.783],[6.8,.767],[7.2,.767],[7.2,.75],[13,.75],[13,.767],[13.2,.767],[13.2,.8],[17.6,.8],[17.6,.833],[18,.833],[18,.85],[18.2,.85],[18.2,.883],[18.4,.883],[18.4,.9],[19,.9]]},{c:1,path:[[2.85,5.2],[2.85,3.35],[-2.4,3.35],[-2.4,-2.45],[3.6,-2.45],[3.6,-4.2]],props:[{k:"palm",x:-.3,z:-3.55,a:0},{k:"palm",x:.1,z:.75,a:0},{k:"water",x:2.5,z:1.6,a:0},{k:"palm",x:1.55,z:-6.15,a:0},{k:"parasol",x:-1.05,z:.05,a:0},{k:"parasol",x:-.45,z:-4.7,a:0}],gates:[],t0:.6333333333333333,sol:[[0,.633],[1.6,.633],[1.6,.7],[3.8,.7],[3.8,.683],[4,.683],[4,.65],[4.2,.65],[4.2,.633],[4.4,.633],[4.4,.6],[4.6,.6],[4.6,.583],[4.8,.583],[4.8,.55],[5,.55],[5,.517],[5.2,.517],[5.2,.483],[5.4,.483],[5.4,.467],[5.6,.467],[5.6,.433],[5.8,.433],[5.8,.4],[6,.4],[6,.367],[6.2,.367],[6.2,.35],[6.4,.35],[6.4,.317],[8.8,.317],[8.8,.3],[9,.3],[9,.25],[16.6,.25],[16.6,.267],[16.8,.267],[16.8,.283],[17,.283],[17,.317],[17.2,.317],[17.2,.35],[17.4,.35],[17.4,.383],[17.6,.383],[17.6,.4],[17.8,.4],[17.8,.417],[18.2,.417],[18.2,.433],[18.6,.433],[18.6,.45],[19.4,.45]]},{c:1,path:[[-3.75,5.2],[-3.75,2.35],[2.3,2.35],[2.3,-2.2],[-2.5,-2.2],[-2.5,-4.2]],props:[{k:"parasol",x:-4.9,z:2.15,a:0},{k:"hut",x:.55,z:-.3,a:.35},{k:"palm",x:-3.15,z:.4,a:0},{k:"parasol",x:-.75,z:-3.25,a:0}],gates:[],t0:.6666666666666666,sol:[[0,.667],[2,.667],[2,.567],[4.2,.567],[4.2,.6],[4.4,.6],[4.4,.617],[4.6,.617],[4.6,.65],[4.8,.65],[4.8,.683],[5,.683],[5,.7],[5.2,.7],[5.2,.733],[5.4,.733],[5.4,.75],[5.6,.75],[5.6,.767],[5.8,.767],[5.8,.8],[6,.8],[6,.817],[6.2,.817],[6.2,.833],[6.4,.833],[6.4,.85],[6.6,.85],[6.6,.867],[6.8,.867],[6.8,.883],[7.2,.883],[7.2,.9],[7.4,.9],[7.4,.917],[7.6,.917],[7.6,.933],[7.8,.933],[7.8,.95],[8.2,.95],[8.2,.967],[8.4,.967],[8.4,.983],[13.6,.983],[13.6,.95],[13.8,.95],[13.8,.933],[14.8,.933],[14.8,.917],[15.2,.917],[15.2,.9],[15.4,.9],[15.4,.883],[15.6,.883],[15.6,.867],[15.8,.867],[15.8,.85],[16,.85],[16,.833],[16.2,.833],[16.2,.817],[16.4,.817],[16.4,.8],[16.6,.8],[16.6,.783],[16.8,.783],[16.8,.767],[18.2,.767],[18.2,.75],[19,.75]]},{c:1,path:[[-3.35,5.2],[-3.35,3.45],[3.35,3.45],[3.35,-2.35],[-1.9,-2.35],[-1.9,-4.2]],props:[{k:"parasol",x:1.6,z:-3.55,a:0},{k:"palm",x:4.8,z:-.25,a:0},{k:"tower",x:.8,z:-5.25,a:0},{k:"palm",x:-1.05,z:1.65,a:0},{k:"parasol",x:3.15,z:-4.2,a:0},{k:"palm",x:4.6,z:1.5,a:0},{k:"parasol",x:.4,z:1.7,a:0},{k:"tower",x:4.35,z:-3.4,a:0}],gates:[],t0:.25,sol:[[0,.25],[3.6,.25],[3.6,.017],[5.6,.017],[5.6,.033],[5.8,.033],[5.8,.05],[6,.05],[6,.067],[6.2,.067],[6.2,.083],[6.4,.083],[6.4,.1],[6.8,.1],[6.8,.117],[7,.117],[7,.133],[7.2,.133],[7.2,.167],[7.4,.167],[7.4,.183],[7.8,.183],[7.8,.2],[9.2,.2],[9.2,.217],[9.4,.217],[9.4,.233],[9.6,.233],[9.6,.267],[9.8,.267],[9.8,.35],[17.4,.35],[17.4,.333],[17.6,.333],[17.6,.317],[17.8,.317],[17.8,.3],[18,.3],[18,.267],[18.2,.267],[18.2,.25],[18.4,.25],[18.4,.217],[18.6,.217],[18.6,.2],[18.8,.2],[18.8,.183],[19,.183],[19,.167],[19.2,.167],[19.2,.15],[19.4,.15],[19.4,.133],[20,.133]]},{c:1,path:[[2.9,5.2],[2.9,2.6],[-1.95,2.6],[-1.95,-1.75],[2.65,-1.75],[2.65,-4.2]],props:[{k:"water",x:4.35,z:.25,a:0},{k:"parasol",x:.95,z:-3.65,a:0},{k:"tower",x:-3.8,z:.25,a:0},{k:"parasol",x:1.35,z:.75,a:0},{k:"tower",x:4.5,z:-3.35,a:0},{k:"tower",x:5.3,z:2.25,a:0}],gates:[],t0:.23333333333333334,sol:[[0,.233],[.8,.233],[.8,.267],[3.2,.267],[3.2,.233],[3.4,.233],[3.4,.217],[3.6,.217],[3.6,.2],[3.8,.2],[3.8,.183],[6.6,.183],[6.6,.15],[6.8,.15],[6.8,.133],[7,.133],[7,.117],[7.6,.117],[7.6,.1],[8.2,.1],[8.2,.083],[8.8,.083],[8.8,.067],[9.4,.067],[9.4,.05],[9.6,.05],[9.6,.033],[9.8,.033],[9.8,.017],[10,.017],[10,0],[11.8,0],[11.8,.05],[12,.05],[12,.067],[12.2,.067],[12.2,.083],[12.4,.083],[12.4,.1],[12.6,.1],[12.6,.133],[12.8,.133],[12.8,.15],[13,.15],[13,.183],[13.2,.183],[13.2,.217],[13.4,.217],[13.4,.25],[13.6,.25],[13.6,.283],[13.8,.283],[13.8,.317],[14,.317],[14,.35],[14.2,.35],[14.2,.4],[14.4,.4],[14.4,.45],[14.6,.45],[14.6,.5],[14.8,.5],[14.8,.533],[17.6,.533]]},{c:1,path:[[-3.1,5.2],[-3.1,3.25],[1.9,3.25],[1.9,-1.6],[-2.75,-1.6],[-2.75,-4.2]],props:[{k:"parasol",x:.4,z:-5.05,a:0},{k:"parasol",x:-1.4,z:2.2,a:0},{k:"parasol",x:-4.1,z:2.3,a:0},{k:"tower",x:-1.25,z:-3.3,a:0},{k:"tower",x:-5.45,z:-5.15,a:0},{k:"board",x:-.55,z:.45,a:0}],gates:[{s:4.6,x:-1.35,z:4.3}],t0:.25,sol:[[0,.25],[3,.25],[3,.3],[3.2,.3],[3.2,.333],[3.4,.333],[3.4,.367],[3.6,.367],[3.6,.417],[3.8,.417],[3.8,.467],[4,.467],[4,.517],[4.2,.517],[4.2,.567],[4.4,.567],[4.4,.767],[5.2,.767],[5.2,.783],[5.4,.783],[5.4,.817],[5.6,.817],[5.6,.833],[5.8,.833],[5.8,.867],[6,.867],[6,.883],[6.2,.883],[6.2,.917],[6.4,.917],[6.4,.95],[6.6,.95],[6.6,.967],[8.2,.967],[8.2,.817],[10.2,.817],[10.2,.833],[10.4,.833],[10.4,.85],[10.6,.85],[10.6,.867],[17.8,.867]]},{c:1,path:[[-3.75,5.2],[-3.75,2.95],[3.15,2.95],[3.15,-2.3],[-3.6,-2.3],[-3.6,-4.2]],props:[{k:"palm",x:-.2,z:1.6,a:0},{k:"slide",x:1.2,z:.7,a:0},{k:"parasol",x:3.5,z:-3.15,a:0},{k:"tower",x:4.8,z:-.3,a:0},{k:"parasol",x:1.4,z:-3.8,a:0},{k:"palm",x:4.75,z:-2.3,a:0},{k:"palm",x:-.95,z:-6,a:0}],gates:[{s:7.6,x:.65,z:3.85}],t0:.08333333333333333,sol:[[0,.083],[2,.083],[2,.05],[6,.05],[6,.067],[6.4,.067],[6.4,.083],[6.8,.083],[6.8,.1],[7,.1],[7,.117],[7.4,.117],[7.4,.217],[11.8,.217],[11.8,.25],[13.6,.25],[13.6,.6],[17.6,.6],[17.6,.583],[17.8,.583],[17.8,.567],[18,.567],[18,.533],[18.2,.533],[18.2,.5],[18.4,.5],[18.4,.483],[18.6,.483],[18.6,.45],[18.8,.45],[18.8,.417],[19,.417],[19,.383],[19.2,.383],[19.2,.367],[19.4,.367],[19.4,.333],[19.6,.333],[19.6,.317],[19.8,.317],[19.8,.3],[20.2,.3],[20.2,.283],[21,.283],[21,.267],[21.8,.267]]},{c:1,path:[[3.45,5.2],[3.45,2.35],[-3.45,2.35],[-3.45,-1.7],[3.35,-1.7],[3.35,-4.2]],props:[{k:"slide",x:5.5,z:2.45,a:0},{k:"parasol",x:-.75,z:-2.75,a:0},{k:"tower",x:-1.25,z:-.2,a:0},{k:"tower",x:6.1,z:-4.5,a:0},{k:"tower",x:4.95,z:-1.6,a:0},{k:"parasol",x:.95,z:-4.15,a:0},{k:"palm",x:5.45,z:.65,a:0}],gates:[{s:7.4,x:-1.25,z:3.5}],t0:.16666666666666666,sol:[[0,.167],[5.8,.167],[5.8,.15],[6,.15],[6,.133],[6.4,.133],[6.4,.117],[6.8,.117],[6.8,.1],[7,.1],[7,.083],[7.4,.083],[7.4,.067],[7.8,.067],[7.8,.05],[8.2,.05],[8.2,.033],[8.6,.033],[8.6,.017],[9.2,.017],[9.2,0],[15.2,0],[15.2,.083],[15.4,.083],[15.4,.1],[15.6,.1],[15.6,.117],[15.8,.117],[15.8,.133],[16,.133],[16,.15],[16.2,.15],[16.2,.183],[16.4,.183],[16.4,.2],[16.6,.2],[16.6,.233],[16.8,.233],[16.8,.267],[17,.267],[17,.3],[17.2,.3],[17.2,.333],[17.4,.333],[17.4,.367],[17.6,.367],[17.6,.417],[17.8,.417],[17.8,.45],[18,.45],[18,.5],[18.2,.5],[18.2,.533],[18.4,.533],[18.4,.583],[18.6,.583],[18.6,.617],[18.8,.617],[18.8,.667],[19,.667],[19,.7],[19.2,.7],[19.2,.733],[19.4,.733],[19.4,.75],[19.6,.75],[19.6,.767],[21,.767],[21,.75],[21.2,.75],[21.2,.733],[21.8,.733]]},{c:1,path:[[-3.1,5.2],[-3.1,2.3],[3.8,2.3],[3.8,-1.45],[-2.8,-1.45],[-2.8,-4.2]],props:[{k:"palm",x:-4.1,z:-3.8,a:0},{k:"tower",x:2.25,z:-3,a:0},{k:"parasol",x:-.25,z:-3.65,a:0},{k:"board",x:-2.35,z:.75,a:0},{k:"tower",x:.45,z:.15,a:0},{k:"slide",x:1.35,z:-5.55,a:0}],gates:[{s:14.8,x:-.3,z:-2.4}],t0:.2,sol:[[0,.2],[1.6,.2],[1.6,.183],[5,.183],[5,.2],[5.2,.2],[5.2,.233],[5.4,.233],[5.4,.267],[5.6,.267],[5.6,.283],[5.8,.283],[5.8,.3],[6,.3],[6,.317],[6.2,.317],[6.2,.333],[6.4,.333],[6.4,.35],[6.6,.35],[6.6,.367],[6.8,.367],[6.8,.383],[7,.383],[7,.4],[7.2,.4],[7.2,.417],[7.4,.417],[7.4,.433],[7.6,.433],[7.6,.45],[7.8,.45],[7.8,.467],[8,.467],[8,.483],[8.2,.483],[8.2,.5],[8.4,.5],[8.4,.533],[8.6,.533],[8.6,.55],[8.8,.55],[8.8,.567],[9.2,.567],[9.2,.583],[10.4,.583],[10.4,.6],[10.6,.6],[10.6,.617],[11,.617],[11,.633],[11.6,.633],[11.6,.65],[12,.65],[12,.667],[13.8,.667],[13.8,.817],[14.6,.817],[14.6,.833],[15.2,.833],[15.2,.95],[17.2,.95],[17.2,.933],[17.4,.933],[17.4,.917],[17.6,.917],[17.6,.9],[17.8,.9],[17.8,.883],[18.2,.883],[18.2,.867],[18.4,.867],[18.4,.833],[18.6,.833],[18.6,.817],[18.8,.817],[18.8,.8],[19,.8],[19,.783],[19.2,.783],[19.2,.767],[19.4,.767],[19.4,.75],[21,.75],[21,.733],[21.6,.733]]},{c:1,path:[[-3.55,5.2],[-3.55,3.35],[2.7,3.35],[2.7,-1.9],[-3.55,-1.9],[-3.55,-4.2]],props:[{k:"palm",x:-2.55,z:1.4,a:0},{k:"parasol",x:-1.3,z:-4.8,a:0},{k:"tower",x:-.05,z:-4.05,a:0},{k:"parasol",x:1.25,z:1.15,a:0},{k:"slide",x:-.75,z:1.6,a:0},{k:"hut",x:-4.7,z:2.85,a:0},{k:"slide",x:-4.75,z:.65,a:0},{k:"palm",x:3.9,z:.1,a:0}],gates:[{s:8.8,x:4.55,z:3.05}],t0:.4666666666666667,sol:[[0,.467],[2.8,.467],[2.8,.483],[3,.483],[3,.5],[3.2,.5],[3.2,.533],[3.4,.533],[3.4,.567],[3.6,.567],[3.6,.6],[3.8,.6],[3.8,.617],[5.2,.617],[5.2,.633],[5.4,.633],[5.4,.667],[5.6,.667],[5.6,.7],[5.8,.7],[5.8,.733],[6,.733],[6,.767],[8.6,.767],[8.6,.783],[9,.783],[9,.7],[11,.7],[11,.717],[11.2,.717],[11.2,.733],[11.4,.733],[11.4,.75],[11.6,.75],[11.6,.767],[12,.767],[12,.783],[15.4,.783],[15.4,.767],[15.6,.767],[15.6,.733],[15.8,.733],[15.8,.7],[16,.7],[16,.667],[16.2,.667],[16.2,.633],[16.4,.633],[16.4,.583],[16.6,.583],[16.6,.55],[16.8,.55],[16.8,.5],[17,.5],[17,.467],[17.2,.467],[17.2,.417],[17.4,.417],[17.4,.383],[17.6,.383],[17.6,.333],[17.8,.333],[17.8,.3],[18,.3],[18,.267],[18.2,.267],[18.2,.25],[19.6,.25],[19.6,.233],[19.8,.233],[19.8,.217],[20,.217],[20,.2],[20.6,.2]]},{c:1,path:[[2.9,5.2],[2.9,3.05],[-3.05,3.05],[-3.05,-1.9],[2.05,-1.9],[2.05,-4.2]],props:[{k:"tower",x:3.2,z:.9,a:0},{k:"board",x:-.1,z:-.15,a:0},{k:"tower",x:-4.45,z:-2.15,a:0},{k:"tower",x:-.55,z:-3.55,a:0},{k:"parasol",x:-.85,z:1.4,a:0}],gates:[{s:11.8,x:-3.9,z:.25}],t0:.4166666666666667,sol:[[0,.417],[2.6,.417],[2.6,.383],[2.8,.383],[2.8,.35],[3,.35],[3,.317],[3.2,.317],[3.2,.283],[3.4,.283],[3.4,.25],[3.6,.25],[3.6,.233],[3.8,.233],[3.8,.2],[4,.2],[4,.183],[4.2,.183],[4.2,.167],[4.4,.167],[4.4,.15],[4.6,.15],[4.6,.133],[4.8,.133],[4.8,.117],[5,.117],[5,.1],[5.2,.1],[5.2,.083],[5.6,.083],[5.6,.067],[5.8,.067],[5.8,.05],[6.2,.05],[6.2,.033],[6.6,.033],[6.6,.017],[8.4,.017],[8.4,.033],[8.8,.033],[8.8,.25],[11.2,.25],[11.2,.233],[11.6,.233],[11.6,.117],[13.6,.117],[13.6,.133],[13.8,.133],[13.8,.167],[14.4,.167],[14.4,.183],[14.6,.183],[14.6,.2],[14.8,.2],[14.8,.217],[15,.217],[15,.233],[15.2,.233],[15.2,.25],[15.4,.25],[15.4,.283],[15.6,.283],[15.6,.3],[15.8,.3],[15.8,.333],[16,.333],[16,.367],[16.2,.367],[16.2,.4],[16.4,.4],[16.4,.433],[16.6,.433],[16.6,.45],[19.2,.45]]},{c:2,path:[[3.8,5.2],[3.8,2.55],[-1.9,2.55],[-1.9,-2.4],[3.95,-2.4],[3.95,-4.2]],props:[{k:"tree",x:1.25,z:1,a:0},{k:"poplar",x:2.85,z:1.35,a:0},{k:"silo",x:-4.15,z:.5,a:0},{k:"tree",x:1.5,z:-3.9,a:0},{k:"water",x:-1.55,z:-4.75,a:0},{k:"silo",x:-3.85,z:-4.45,a:0},{k:"water",x:-4.5,z:-2.3,a:0},{k:"poplar",x:-.65,z:.75,a:0}],gates:[{s:5.6,x:.9,z:4.05}],t0:.6166666666666667,sol:[[0,.617],[5,.617],[5,.967],[9.2,.967],[9.2,.867],[11,.867],[11,.783],[12.8,.783],[12.8,.8],[13,.8],[13,.817],[13.2,.817],[13.2,.833],[13.4,.833],[13.4,.85],[13.6,.85],[13.6,.867],[13.8,.867],[13.8,.883],[14,.883],[14,.9],[14.2,.9],[14.2,.917],[17.4,.917],[17.4,.633],[19.6,.633]]},{c:2,path:[[3.7,5.2],[3.7,2.35],[-2.05,2.35],[-2.05,-2.2],[2.8,-2.2],[2.8,-4.2]],props:[{k:"water",x:4.55,z:.35,a:0},{k:"silo",x:5.5,z:2.85,a:0},{k:"poplar",x:.75,z:-3.5,a:0},{k:"silo",x:2.25,z:.75,a:0},{k:"poplar",x:4.5,z:-5.35,a:0},{k:"poplar",x:-.2,z:-.85,a:0},{k:"tree",x:-.85,z:-4.1,a:0}],gates:[{s:5,x:2.35,z:3.7}],t0:.3333333333333333,sol:[[0,.333],[3.4,.333],[3.4,.317],[4.2,.317],[4.2,.717],[5.2,.717],[5.2,.683],[5.4,.683],[5.4,.667],[5.6,.667],[5.6,.633],[5.8,.633],[5.8,.617],[6,.617],[6,.583],[6.2,.583],[6.2,.55],[6.4,.55],[6.4,.533],[6.6,.533],[6.6,.5],[6.8,.5],[6.8,.467],[7,.467],[7,.45],[7.2,.45],[7.2,.417],[7.4,.417],[7.4,.383],[7.6,.383],[7.6,.367],[7.8,.367],[7.8,.333],[8,.333],[8,.317],[8.2,.317],[8.2,.3],[8.4,.3],[8.4,.283],[8.8,.283],[8.8,.267],[9,.267],[9,.25],[9.2,.25],[9.2,.233],[9.4,.233],[9.4,.217],[10.6,.217],[10.6,.2],[11,.2],[11,.183],[15.2,.183],[15.2,.167],[16.2,.167],[16.2,.183],[16.6,.183],[16.6,.2],[18.6,.2]]},{c:2,path:[[2.7,5.2],[2.7,3.2],[-1.85,3.2],[-1.85,.6],[3.75,.6],[3.75,-2.35],[-3.75,-2.35],[-3.75,-4.2]],props:[{k:"poplar",x:.45,z:1.95,a:0},{k:"silo",x:5.05,z:-2.95,a:0},{k:"water",x:4.35,z:-5.45,a:0},{k:"tree",x:5.5,z:3.25,a:0},{k:"poplar",x:.85,z:-.7,a:0},{k:"tree",x:-.3,z:-4.8,a:0}],gates:[{s:18.8,x:-.35,z:-3.35}],t0:.8,sol:[[0,.8],[1.2,.8],[1.2,.817],[1.4,.817],[1.4,.833],[3.2,.833],[3.2,.817],[3.4,.817],[3.4,.75],[3.6,.75],[3.6,.7],[3.8,.7],[3.8,.633],[4,.633],[4,.567],[4.2,.567],[4.2,.5],[4.4,.5],[4.4,.433],[4.6,.433],[4.6,.383],[4.8,.383],[4.8,.35],[5,.35],[5,.333],[5.2,.333],[5.2,.3],[5.4,.3],[5.4,.283],[5.6,.283],[5.6,.267],[5.8,.267],[5.8,.25],[6,.25],[6,.233],[6.4,.233],[6.4,.217],[6.8,.217],[6.8,.2],[7.2,.2],[7.2,.183],[7.4,.183],[7.4,.167],[7.6,.167],[7.6,.15],[7.8,.15],[7.8,.133],[8.2,.133],[8.2,.117],[10,.117],[10,.083],[11.2,.083],[11.2,.1],[11.6,.1],[11.6,.117],[11.8,.117],[11.8,.133],[12.2,.133],[12.2,.15],[12.4,.15],[12.4,.167],[12.6,.167],[12.6,.183],[12.8,.183],[12.8,.2],[13,.2],[13,.217],[13.4,.217],[13.4,.233],[16.4,.233],[16.4,.267],[18.2,.267],[18.2,.25],[18.4,.25],[18.4,.233],[18.6,.233],[18.6,.15],[19.8,.15],[19.8,.133],[20,.133],[20,.117],[20.4,.117],[20.4,.1],[20.8,.1],[20.8,.083],[21,.083],[21,.067],[21.4,.067],[21.4,.05],[21.8,.05],[21.8,.033],[25.2,.033]]},{c:2,path:[[-2.9,5.2],[-2.9,3.9],[2.5,3.9],[2.5,1],[-1.85,1],[-1.85,-2.1],[3.45,-2.1],[3.45,-4.2]],props:[{k:"mill",x:-3.5,z:-2.85,a:0},{k:"silo",x:-6.05,z:-2.85,a:0},{k:"silo",x:4.25,z:.3,a:0},{k:"poplar",x:.85,z:2.5,a:0},{k:"silo",x:.05,z:-5.2,a:0},{k:"silo",x:-4.9,z:1.1,a:0},{k:"water",x:-3.9,z:-.95,a:0},{k:"silo",x:-1.3,z:-3.7,a:0}],gates:[{s:14,x:-1.85,z:1.7}],t0:.05,sol:[[0,.05],[1,.05],[1,.033],[3,.033],[3,.05],[3.2,.05],[3.2,.067],[3.8,.067],[3.8,.083],[4.2,.083],[4.2,.25],[4.4,.25],[4.4,.3],[4.6,.3],[4.6,.35],[4.8,.35],[4.8,.417],[5,.417],[5,.467],[5.2,.467],[5.2,.533],[5.4,.533],[5.4,.583],[5.6,.583],[5.6,.65],[5.8,.65],[5.8,.7],[6,.7],[6,.75],[6.2,.75],[6.2,.8],[6.4,.8],[6.4,.85],[6.6,.85],[6.6,.883],[6.8,.883],[6.8,.933],[7,.933],[7,.967],[8.2,.967],[8.2,.983],[8.6,.983],[8.6,1],[11.8,1],[11.8,.967],[12,.967],[12,.95],[12.4,.95],[12.4,.933],[12.6,.933],[12.6,.917],[16.2,.917],[16.2,.933],[16.4,.933],[16.4,.95],[22.6,.95]]},{c:2,path:[[3.1,5.2],[3.1,3.8],[-2.15,3.8],[-2.15,.3],[3.8,.3],[3.8,-2.35],[-2,-2.35],[-2,-4.2]],props:[{k:"poplar",x:-.75,z:2.45,a:0},{k:"mill",x:-4.2,z:-.95,a:0},{k:"poplar",x:-3.7,z:1.2,a:0},{k:"silo",x:-3.65,z:-3,a:0},{k:"water",x:5.5,z:1.15,a:0},{k:"poplar",x:-.25,z:-.9,a:0},{k:"water",x:0,z:-4.2,a:0},{k:"silo",x:-.2,z:-6.15,a:0}],gates:[{s:13.2,x:2.15,z:-.95},{s:7.8,x:-3.15,z:2.9}],t0:.95,sol:[[0,.95],[1,.95],[1,.967],[4,.967],[4,.95],[4.4,.95],[4.4,.933],[4.6,.933],[4.6,.917],[5,.917],[5,.9],[5.2,.9],[5.2,.883],[5.4,.883],[5.4,.867],[5.6,.867],[5.6,.85],[6,.85],[6,.833],[12.4,.833],[12.4,.667],[13,.667],[13,.633],[13.2,.633],[13.2,.65],[13.4,.65],[13.4,.667],[13.6,.667],[13.6,.7],[13.8,.7],[13.8,.717],[14,.717],[14,.733],[14.2,.733],[14.2,.75],[14.4,.75],[14.4,.767],[14.6,.767],[14.6,.783],[15,.783],[15,.8],[16,.8],[16,.817],[16.2,.817],[16.2,.833],[16.4,.833],[16.4,.85],[16.8,.85],[16.8,.867],[17,.867],[17,.883],[19,.883],[19,.867],[19.2,.867],[19.2,.833],[19.4,.833],[19.4,.817],[19.6,.817],[19.6,.783],[19.8,.783],[19.8,.767],[20,.767],[20,.733],[20.2,.733],[20.2,.717],[20.4,.717],[20.4,.683],[20.6,.683],[20.6,.65],[20.8,.65],[20.8,.617],[21,.617],[21,.583],[21.2,.583],[21.2,.55],[21.4,.55],[21.4,.533],[21.6,.533],[21.6,.5],[21.8,.5],[21.8,.483],[22,.483],[22,.45],[22.2,.45],[22.2,.433],[22.4,.433],[22.4,.4],[22.6,.4],[22.6,.383],[22.8,.383],[22.8,.367],[23.4,.367],[23.4,.35],[23.8,.35],[23.8,.333],[24.6,.333]]},{c:2,path:[[-2.75,5.2],[-2.75,3.75],[3.4,3.75],[3.4,.4],[-3.15,.4],[-3.15,-2.45],[2.2,-2.45],[2.2,-4.2]],props:[{k:"poplar",x:.1,z:-1,a:0},{k:"water",x:-3.95,z:-5.85,a:0},{k:"silo",x:4.7,z:-2.9,a:0},{k:"water",x:-4.8,z:-3.7,a:0},{k:"water",x:-.9,z:-5.15,a:0},{k:"balloon",x:5.2,z:-.85,x2:-3.55,z2:-1.4},{k:"water",x:4.7,z:-.65,a:0}],gates:[{s:16.8,x:-4.75,z:-.25},{s:20,x:-2.3,z:-1.1}],t0:.15,sol:[[0,.15],[5,.15],[5,.167],[5.2,.167],[5.2,.3],[5.4,.3],[5.4,.35],[5.6,.35],[5.6,.417],[5.8,.417],[5.8,.483],[6,.483],[6,.567],[6.2,.567],[6.2,.617],[6.4,.617],[6.4,.667],[6.6,.667],[6.6,.7],[6.8,.7],[6.8,.733],[7,.733],[7,.767],[7.2,.767],[7.2,.783],[7.4,.783],[7.4,.8],[7.6,.8],[7.6,.817],[8.2,.817],[8.2,.833],[8.8,.833],[8.8,.85],[9,.85],[9,.867],[9.4,.867],[9.4,.883],[9.6,.883],[9.6,.9],[9.8,.9],[9.8,.917],[12.2,.917],[12.2,.933],[13.2,.933],[13.2,.917],[13.6,.917],[13.6,.9],[14,.9],[14,.883],[14.4,.883],[14.4,.867],[14.6,.867],[14.6,.85],[15,.85],[15,.833],[15.2,.833],[15.2,.817],[15.6,.817],[15.6,.8],[15.8,.8],[15.8,.783],[16,.783],[16,.767],[18.8,.767],[18.8,.7],[20.6,.7],[20.6,.717],[20.8,.717],[20.8,.75],[21,.75],[21,.767],[21.4,.767],[21.4,.783],[21.6,.783],[21.6,.8],[21.8,.8],[21.8,.817],[24.2,.817],[24.2,.767],[24.8,.767],[24.8,.75],[25.6,.75]]},{c:2,path:[[-2.9,5.2],[-2.9,3.5],[3.75,3.5],[3.75,.15],[-2.9,.15],[-2.9,-3],[2.2,-3],[2.2,-4.2]],props:[{k:"silo",x:-4.75,z:-3.25,a:0},{k:"poplar",x:-.55,z:-1.55,a:0},{k:"poplar",x:.35,z:2.2,a:0},{k:"mill",x:0,z:-4.65,a:0},{k:"mill",x:-4.7,z:-5.35,a:0},{k:"mill",x:5.6,z:-1.5,a:0},{k:"balloon",x:6.7,z:-2.25,x2:-.55,z2:-2.15}],gates:[{s:13.6,x:-1,z:.95},{s:18,x:-4.15,z:-.65}],t0:.11666666666666667,sol:[[0,.117],[.8,.117],[.8,.1],[1,.1],[1,.083],[1.4,.083],[1.4,.067],[3.4,.067],[3.4,.083],[4,.083],[4,.1],[4.4,.1],[4.4,.117],[4.8,.117],[4.8,.133],[5.2,.133],[5.2,.15],[5.4,.15],[5.4,.167],[5.8,.167],[5.8,.183],[6,.183],[6,.2],[6.2,.2],[6.2,.217],[6.4,.217],[6.4,.233],[6.6,.233],[6.6,.25],[6.8,.25],[6.8,.267],[7,.267],[7,.283],[7.2,.283],[7.2,.317],[7.4,.317],[7.4,.333],[7.6,.333],[7.6,.35],[7.8,.35],[7.8,.367],[8,.367],[8,.383],[9.4,.383],[9.4,.4],[9.6,.4],[9.6,.417],[9.8,.417],[9.8,.467],[10,.467],[10,.583],[10.2,.583],[10.2,.783],[10.4,.783],[10.4,.817],[10.6,.817],[10.6,.833],[10.8,.833],[10.8,.967],[14.4,.967],[14.4,.95],[14.8,.95],[14.8,.933],[15.2,.933],[15.2,.917],[15.6,.917],[15.6,.9],[16,.9],[16,.883],[16.2,.883],[16.2,.867],[16.4,.867],[16.4,.85],[16.8,.85],[16.8,.833],[21.4,.833],[21.4,.85],[21.6,.85],[21.6,.867],[21.8,.867],[21.8,.883],[22,.883],[22,.9],[22.2,.9],[22.2,.917],[22.4,.917],[22.4,.933],[22.8,.933],[22.8,.95],[23,.95],[23,.967],[23.4,.967],[23.4,.983],[23.6,.983],[23.6,1],[26,1]]},{c:2,path:[[-3.75,5.2],[-3.75,4],[3.85,4],[3.85,.05],[-3.05,.05],[-3.05,-2.25],[3.45,-2.25],[3.45,-4.2]],props:[{k:"poplar",x:0,z:2.4,a:0},{k:"silo",x:-1.15,z:-3.9,a:0},{k:"poplar",x:2.6,z:1.85,a:0},{k:"silo",x:1.2,z:-5.7,a:0},{k:"poplar",x:-5.1,z:1.35,a:0},{k:"balloon",x:7.55,z:-3.65,x2:-1.5,z2:-3.1}],gates:[{s:15.2,x:-1.1,z:-.9},{s:7.6,x:1.4,z:3.05}],t0:.06666666666666667,sol:[[0,.067],[1,.067],[1,.05],[4.6,.05],[4.6,.067],[4.8,.067],[4.8,.083],[5,.083],[5,.1],[5.2,.1],[5.2,.117],[5.4,.117],[5.4,.133],[5.6,.133],[5.6,.15],[5.8,.15],[5.8,.183],[6,.183],[6,.2],[6.2,.2],[6.2,.233],[6.4,.233],[6.4,.267],[6.6,.267],[6.6,.3],[6.8,.3],[6.8,.333],[7,.333],[7,.367],[7.2,.367],[7.2,.417],[7.4,.417],[7.4,.45],[7.6,.45],[7.6,.5],[7.8,.5],[7.8,.533],[8,.533],[8,.583],[8.2,.583],[8.2,.617],[13.2,.617],[13.2,.817],[14.2,.817],[14.2,.8],[14.4,.8],[14.4,.783],[14.6,.783],[14.6,.767],[14.8,.767],[14.8,.75],[15,.75],[15,.733],[15.2,.733],[15.2,.717],[15.4,.717],[15.4,.7],[15.6,.7],[15.6,.683],[15.8,.683],[15.8,.667],[16,.667],[16,.65],[16.2,.65],[16.2,.617],[16.4,.617],[16.4,.6],[16.6,.6],[16.6,.567],[16.8,.567],[16.8,.55],[17,.55],[17,.517],[17.2,.517],[17.2,.5],[17.4,.5],[17.4,.467],[17.6,.467],[17.6,.45],[17.8,.45],[17.8,.417],[18,.417],[18,.4],[18.2,.4],[18.2,.383],[18.4,.383],[18.4,.367],[18.6,.367],[18.6,.35],[19.4,.35],[19.4,.333],[19.8,.333],[19.8,.317],[20,.317],[20,.3],[23.8,.3],[23.8,.317],[24,.317],[24,.35],[24.2,.35],[24.2,.367],[24.4,.367],[24.4,.383],[24.6,.383],[24.6,.417],[27,.417],[27,.433],[27.8,.433],[27.8,.45],[28.6,.45]]},{c:2,path:[[3.6,5.2],[3.6,3.25],[-2.2,3.25],[-2.2,.2],[2.8,.2],[2.8,-2.35],[-2.4,-2.35],[-2.4,-4.2]],props:[{k:"poplar",x:-.95,z:1.6,a:0},{k:"silo",x:4,z:1.25,a:0},{k:"mill",x:-.15,z:-4.2,a:0},{k:"mill",x:-4.55,z:1.25,a:0},{k:"balloon",x:3.8,z:-3.45,x2:-5.55,z2:-3.1},{k:"water",x:2.9,z:-4.2,a:0}],gates:[{s:8.4,x:-3.5,z:2.55},{s:19.6,x:1.05,z:-.6}],t0:.9,sol:[[0,.9],[.2,.9],[.2,.917],[.6,.917],[.6,.933],[1,.933],[1,.95],[1.2,.95],[1.2,.967],[1.6,.967],[1.6,.983],[4.4,.983],[4.4,.917],[4.6,.917],[4.6,.9],[4.8,.9],[4.8,.867],[5,.867],[5,.833],[5.2,.833],[5.2,.8],[5.4,.8],[5.4,.767],[5.6,.767],[5.6,.717],[5.8,.717],[5.8,.7],[6,.7],[6,.667],[6.2,.667],[6.2,.633],[6.4,.633],[6.4,.583],[6.6,.583],[6.6,.55],[6.8,.55],[6.8,.5],[7,.5],[7,.467],[7.2,.467],[7.2,.45],[9.2,.45],[9.2,.417],[9.4,.417],[9.4,.383],[9.6,.383],[9.6,.367],[9.8,.367],[9.8,.35],[11.8,.35],[11.8,.25],[13,.25],[13,.267],[13.2,.267],[13.2,.283],[13.4,.283],[13.4,.3],[13.6,.3],[13.6,.317],[13.8,.317],[13.8,.333],[14,.333],[14,.35],[14.2,.35],[14.2,.367],[14.4,.367],[14.4,.383],[14.6,.383],[14.6,.4],[17.8,.4],[17.8,.383],[18,.383],[18,.35],[18.2,.35],[18.2,.317],[18.4,.317],[18.4,.283],[18.6,.283],[18.6,.267],[18.8,.267],[18.8,.233],[19,.233],[19,.217],[19.2,.217],[19.2,.183],[19.4,.183],[19.4,.167],[19.6,.167],[19.6,.15],[19.8,.15],[19.8,.133],[20,.133],[20,.117],[22.6,.117],[22.6,.1],[22.8,.1],[22.8,.067],[23,.067],[23,.033],[23.2,.033],[23.2,.017],[23.4,.017]]},{c:2,path:[[2.7,5.2],[2.7,3.3],[-2.85,3.3],[-2.85,-.05],[2.05,-.05],[2.05,-2.1],[-3.55,-2.1],[-3.55,-4.2]],props:[{k:"poplar",x:-2.35,z:-3.65,a:0},{k:"silo",x:3.05,z:1.05,a:0},{k:"silo",x:3.25,z:-3.85,a:0},{k:"balloon",x:2.7,z:-2.65,x2:-3.45,z2:-1.5},{k:"tree",x:1.45,z:-4.6,a:0},{k:"mill",x:4.1,z:3.05,a:0},{k:"tree",x:-1.45,z:-6.35,a:0}],gates:[{s:15,x:3.9,z:-.75},{s:17.6,x:.25,z:-1}],t0:.7833333333333333,sol:[[0,.783],[3.8,.783],[3.8,.767],[4,.767],[4,.75],[4.2,.75],[4.2,.733],[4.4,.733],[4.4,.7],[4.6,.7],[4.6,.667],[4.8,.667],[4.8,.65],[5,.65],[5,.617],[5.2,.617],[5.2,.583],[5.4,.583],[5.4,.55],[5.6,.55],[5.6,.517],[5.8,.517],[5.8,.483],[6,.483],[6,.45],[6.2,.45],[6.2,.417],[6.4,.417],[6.4,.383],[6.6,.383],[6.6,.35],[6.8,.35],[6.8,.333],[7,.333],[7,.317],[7.2,.317],[7.2,.3],[7.6,.3],[7.6,.283],[8,.283],[8,.267],[8.2,.267],[8.2,.25],[8.4,.25],[8.4,.233],[8.6,.233],[8.6,.217],[8.8,.217],[8.8,.2],[9,.2],[9,.167],[9.2,.167],[9.2,.15],[9.4,.15],[9.4,.117],[9.6,.117],[9.6,.1],[9.8,.1],[9.8,.067],[10,.067],[10,.05],[11,.05],[11,.067],[11.2,.067],[11.2,.083],[11.6,.083],[11.6,.1],[12,.1],[12,.117],[12.4,.117],[12.4,.133],[12.6,.133],[12.6,.15],[13,.15],[13,.167],[13.2,.167],[13.2,.183],[13.4,.183],[13.4,.2],[13.6,.2],[13.6,.217],[14,.217],[14,.233],[14.2,.233],[14.2,.25],[14.4,.25],[14.4,.267],[19,.267],[19,.233],[19.2,.233],[19.2,.2],[19.4,.2],[19.4,.183],[19.6,.183],[19.6,.167],[19.8,.167],[19.8,.133],[20,.133],[20,.117],[20.2,.117],[20.2,.1],[20.4,.1],[20.4,.083],[20.6,.083],[20.6,.067],[20.8,.067],[20.8,.05],[21,.05],[21,.033],[21.2,.033],[21.2,.017],[21.4,.017],[21.4,0],[22.4,0],[22.4,.183],[23.6,.183]]},{c:3,path:[[3.05,5.2],[3.05,3.95],[-3.15,3.95],[-3.15,-.05],[2.6,-.05],[2.6,-2.7],[-2.6,-2.7],[-2.6,-4.2]],props:[{k:"poplar",x:-1.9,z:1.4,a:0},{k:"tree",x:3.55,z:1.95,a:0},{k:"stall",x:.3,z:2.2,a:0},{k:"block",x:-6.2,z:-3.7,a:0},{k:"tower",x:6.2,z:-1.6,a:0},{k:"poplar",x:-5.3,z:-.45,a:0},{k:"tower",x:-4,z:-1.85,a:0},{k:"poplar",x:.2,z:-6.1,a:0},{k:"tree",x:1.85,z:-4.5,a:0},{k:"balloon",x:4.25,z:-4.45,x2:1.5,z2:-4.9},{k:"poplar",x:5.15,z:1.55,a:0}],gates:[{s:19,x:3.4,z:-1.1}],t0:.25,sol:[[0,.25],[2.6,.25],[2.6,.233],[2.8,.233],[2.8,.217],[3,.217],[3,.183],[3.2,.183],[3.2,.167],[3.4,.167],[3.4,.15],[3.6,.15],[3.6,.133],[3.8,.133],[3.8,.117],[6.8,.117],[6.8,.1],[7,.1],[7,.083],[7.2,.083],[7.2,.067],[9,.067],[9,.083],[12.8,.083],[12.8,.1],[13.2,.1],[13.2,.117],[13.4,.117],[13.4,.133],[13.8,.133],[13.8,.15],[14,.15],[14,.167],[14.2,.167],[14.2,.183],[14.6,.183],[14.6,.2],[14.8,.2],[14.8,.217],[15,.217],[15,.233],[15.2,.233],[15.2,.25],[15.4,.25],[15.4,.267],[15.6,.267],[15.6,.283],[15.8,.283],[15.8,.3],[16,.3],[16,.317],[16.2,.317],[16.2,.333],[16.4,.333],[16.4,.35],[16.8,.35],[16.8,.367],[17,.367],[17,.383],[18,.383],[18,.467],[18.8,.467],[18.8,.383],[20,.383],[20,.533],[20.8,.533],[20.8,.517],[21,.517],[21,.483],[21.2,.483],[21.2,.467],[21.4,.467],[21.4,.433],[21.6,.433],[21.6,.4],[21.8,.4],[21.8,.383],[22,.383],[22,.367],[22.2,.367],[22.2,.333],[22.4,.333],[22.4,.317],[22.6,.317],[22.6,.3],[22.8,.3],[22.8,.267],[23,.267],[23,.25],[23.2,.25],[23.2,.233],[23.4,.233],[23.4,.217],[23.6,.217],[23.6,.2],[23.8,.2],[23.8,.183],[24.8,.183]]},{c:3,path:[[3.45,5.2],[3.45,4],[-2.55,4],[-2.55,.75],[1.95,.75],[1.95,-2.15],[-1.9,-2.15],[-1.9,-4.2]],props:[{k:"tower",x:.1,z:-5,a:0},{k:"poplar",x:-1.05,z:2,a:0},{k:"block",x:5.9,z:1,a:0},{k:"balloon",x:2.9,z:-2.5,x2:-5.75,z2:-3.6},{k:"block",x:-5,z:2.15,a:0}],gates:[{s:11.6,x:-.35,z:-.7}],t0:.95,sol:[[0,.95],[3.4,.95],[3.4,.9],[3.6,.9],[3.6,.883],[3.8,.883],[3.8,.85],[4,.85],[4,.833],[4.2,.833],[4.2,.8],[4.4,.8],[4.4,.767],[4.6,.767],[4.6,.733],[4.8,.733],[4.8,.7],[5,.7],[5,.667],[5.2,.667],[5.2,.617],[5.4,.617],[5.4,.583],[5.6,.583],[5.6,.533],[5.8,.533],[5.8,.5],[6,.5],[6,.467],[6.2,.467],[6.2,.45],[6.4,.45],[6.4,.433],[11.4,.433],[11.4,.55],[11.8,.55],[11.8,.5],[12.4,.5],[12.4,.517],[12.6,.517],[12.6,.533],[12.8,.533],[12.8,.55],[13.2,.55],[13.2,.567],[13.4,.567],[13.4,.583],[13.6,.583],[13.6,.6],[13.8,.6],[13.8,.617],[15.6,.617],[15.6,.633],[15.8,.633],[15.8,.65],[17.8,.65],[17.8,.633],[18,.633],[18,.6],[18.2,.6],[18.2,.567],[18.4,.567],[18.4,.533],[18.6,.533],[18.6,.5],[18.8,.5],[18.8,.483],[19,.483],[19,.45],[19.2,.45],[19.2,.417],[19.4,.417],[19.4,.383],[19.6,.383],[19.6,.367],[19.8,.367],[19.8,.333],[20,.333],[20,.3],[20.2,.3],[20.2,.283],[20.4,.283],[20.4,.267],[20.6,.267],[20.6,.25],[20.8,.25],[20.8,.233],[21,.233],[21,.217],[21.2,.217],[21.2,.2],[22,.2]]},{c:3,path:[[-3.55,5.2],[-3.55,3.5],[2,3.5],[2,1],[-2.25,1],[-2.25,-2.85],[2.2,-2.85],[2.2,-4.2]],props:[{k:"tower",x:-4.15,z:-4,a:0},{k:"tower",x:3.45,z:.45,a:0},{k:"tall",x:-.85,z:-6.35,a:0},{k:"tower",x:-4.85,z:-1.5,a:0},{k:"poplar",x:-1.45,z:-4.25,a:0},{k:"balloon",x:6.3,z:-2.95,x2:-3,z2:-3.75},{k:"poplar",x:-4.45,z:2.25,a:0}],gates:[{s:7,x:3.2,z:3.55}],t0:.05,sol:[[0,.05],[1.4,.05],[1.4,.033],[3.8,.033],[3.8,.05],[4.2,.05],[4.2,.067],[4.6,.067],[4.6,.083],[5,.083],[5,.1],[5.2,.1],[5.2,.117],[5.6,.117],[5.6,.133],[5.8,.133],[5.8,.15],[6,.15],[6,.167],[6.2,.167],[6.2,.183],[6.4,.183],[6.4,.2],[9.4,.2],[9.4,.85],[10.6,.85],[10.6,.833],[11,.833],[11,.817],[11.4,.817],[11.4,.8],[11.6,.8],[11.6,.783],[12,.783],[12,.767],[12.2,.767],[12.2,.75],[12.6,.75],[12.6,.733],[13.2,.733],[13.2,.717],[15.6,.717],[15.6,.733],[15.8,.733],[15.8,.75],[16,.75],[16,.783],[16.2,.783],[16.2,.817],[16.4,.817],[16.4,.85],[16.6,.85],[16.6,.883],[16.8,.883],[16.8,.9],[17,.9],[17,.933],[17.2,.933],[17.2,.95],[17.6,.95],[17.6,.967],[17.8,.967],[17.8,.983],[18,.983],[18,1],[20.2,1],[20.2,.9],[21.8,.9]]},{c:3,path:[[-2.75,5.2],[-2.75,3.9],[2.05,3.9],[2.05,.7],[-3,.7],[-3,-2.25],[1.9,-2.25],[1.9,-4.2]],props:[{k:"tower",x:2.9,z:-.45,a:0},{k:"tall",x:-5.1,z:3.15,a:0},{k:"poplar",x:3.45,z:-3.45,a:0},{k:"block",x:-5.85,z:-1.6,a:0},{k:"balloon",x:4.6,z:-5.1,x2:-5.65,z2:-2.75}],gates:[{s:7.8,x:.95,z:-.1}],t0:.85,sol:[[0,.85],[4,.85],[4,.867],[4.4,.867],[4.4,.883],[4.6,.883],[4.6,.9],[5,.9],[5,.917],[5.4,.917],[5.4,.933],[7.6,.933],[7.6,.85],[8.4,.85],[8.4,.867],[11.4,.867],[11.4,.817],[11.6,.817],[11.6,.767],[11.8,.767],[11.8,.7],[12,.7],[12,.6],[12.2,.6],[12.2,.433],[12.4,.433],[12.4,.35],[12.6,.35],[12.6,.3],[12.8,.3],[12.8,.267],[13,.267],[13,.233],[13.2,.233],[13.2,.217],[13.4,.217],[13.4,.2],[13.6,.2],[13.6,.183],[13.8,.183],[13.8,.167],[14,.167],[14,.15],[14.4,.15],[14.4,.133],[14.6,.133],[14.6,.117],[14.8,.117],[14.8,.1],[15,.1],[15,.083],[15.4,.083],[15.4,.067],[15.6,.067],[15.6,.05],[16,.05],[16,.033],[18.6,.033],[18.6,.2],[18.8,.2],[18.8,.217],[19,.217],[19,.233],[19.2,.233],[19.2,.267],[19.4,.267],[19.4,.283],[19.6,.283],[19.6,.317],[19.8,.317],[19.8,.35],[20,.35],[20,.367],[20.2,.367],[20.2,.4],[20.4,.4],[20.4,.417],[20.6,.417],[20.6,.433],[21.6,.433],[21.6,.45],[22.2,.45]]},{c:3,path:[[3.4,5.2],[3.4,3.75],[-3,3.75],[-3,.6],[2.2,.6],[2.2,-2.05],[-2.65,-2.05],[-2.65,-4.2]],props:[{k:"poplar",x:-1.15,z:-.65,a:0},{k:"poplar",x:-1.45,z:2,a:0},{k:"tower",x:1.3,z:-5.15,a:0},{k:"balloon",x:-1.6,z:-2.65,x2:-5.6,z2:-2.6},{k:"tower",x:4.3,z:-.35,a:0}],gates:[{s:16.6,x:3.05,z:.5},{s:7.2,x:-4.45,z:2.95}],t0:.4166666666666667,sol:[[0,.417],[1.8,.417],[1.8,.4],[2,.4],[2,.367],[2.2,.367],[2.2,.35],[2.4,.35],[2.4,.333],[2.6,.333],[2.6,.317],[2.8,.317],[2.8,.3],[3,.3],[3,.283],[3.2,.283],[3.2,.267],[3.4,.267],[3.4,.25],[3.8,.25],[3.8,.233],[4,.233],[4,.217],[4.2,.217],[4.2,.2],[4.4,.2],[4.4,.183],[4.8,.183],[4.8,.167],[5,.167],[5,.15],[5.4,.15],[5.4,.133],[5.6,.133],[5.6,.117],[6,.117],[6,.1],[6.4,.1],[6.4,.083],[6.8,.083],[6.8,.067],[7,.067],[7,.05],[7.6,.05],[7.6,.283],[9.2,.283],[9.2,.267],[9.4,.267],[9.4,.25],[9.6,.25],[9.6,.233],[11.6,.233],[11.6,.3],[11.8,.3],[11.8,.317],[12,.317],[12,.333],[12.4,.333],[12.4,.35],[12.6,.35],[12.6,.367],[12.8,.367],[12.8,.383],[13,.383],[13,.4],[13.4,.4],[13.4,.417],[13.6,.417],[13.6,.433],[13.8,.433],[13.8,.45],[14,.45],[14,.467],[14.2,.467],[14.2,.483],[14.4,.483],[14.4,.5],[14.6,.5],[14.6,.517],[14.8,.517],[14.8,.533],[15.2,.533],[15.2,.55],[18.4,.55],[18.4,.533],[18.6,.533],[18.6,.5],[18.8,.5],[18.8,.483],[19,.483],[19,.45],[19.2,.45],[19.2,.417],[19.4,.417],[19.4,.4],[19.6,.4],[19.6,.367],[19.8,.367],[19.8,.35],[20,.35],[20,.317],[20.2,.317],[20.2,.3],[20.4,.3],[20.4,.283],[20.6,.283],[20.6,.267],[20.8,.267],[20.8,.233],[21,.233],[21,.217],[21.2,.217],[21.2,.2],[21.4,.2],[21.4,.183],[21.6,.183],[21.6,.167],[21.8,.167],[21.8,.15],[22,.15],[22,.133],[22.2,.133],[22.2,.117],[22.4,.117],[22.4,.1],[22.6,.1],[22.6,.083],[22.8,.083],[22.8,.067],[23,.067],[23,.05],[23.2,.05],[23.2,.033],[23.4,.033],[23.4,.017],[23.6,.017],[23.6,0],[24,0]]},{c:3,path:[[-3.05,5.2],[-3.05,4.2],[2.65,4.2],[2.65,.75],[-2.85,.75],[-2.85,-2.4],[3.15,-2.4],[3.15,-4.2]],props:[{k:"tree",x:-1.5,z:-3.95,a:0},{k:"poplar",x:.25,z:2.75,a:0},{k:"tower",x:4.25,z:-1.65,a:0},{k:"crane",x:.8,z:-5.05,a:-1.9,w:2.6},{k:"balloon",x:1.8,z:-4.65,x2:-6.25,z2:-3.75},{k:"tower",x:4.25,z:1.25,a:0}],gates:[{s:14.2,x:-3.85,z:1.05},{s:9,x:1.65,z:2.5}],t0:.06666666666666667,sol:[[0,.067],[4.4,.067],[4.4,.083],[4.8,.083],[4.8,.1],[5.2,.1],[5.2,.117],[5.4,.117],[5.4,.133],[5.6,.133],[5.6,.15],[5.8,.15],[5.8,.167],[8,.167],[8,.267],[8.2,.267],[8.2,.467],[8.6,.467],[8.6,.483],[8.8,.483],[8.8,.5],[9.2,.5],[9.2,.517],[11,.517],[11,.5],[11.2,.5],[11.2,.483],[11.4,.483],[11.4,.467],[11.6,.467],[11.6,.45],[11.8,.45],[11.8,.433],[12.2,.433],[12.2,.417],[12.4,.417],[12.4,.4],[12.6,.4],[12.6,.383],[12.8,.383],[12.8,.367],[13,.367],[13,.35],[14,.35],[14,.4],[16.2,.4],[16.2,.367],[18.6,.367],[18.6,.217],[19.2,.217],[19.2,.233],[19.4,.233],[19.4,.267],[19.6,.267],[19.6,.283],[19.8,.283],[19.8,.317],[20,.317],[20,.35],[20.2,.35],[20.2,.367],[20.4,.367],[20.4,.4],[20.6,.4],[20.6,.433],[20.8,.433],[20.8,.467],[21,.467],[21,.5],[21.2,.5],[21.2,.533],[21.4,.533],[21.4,.567],[21.6,.567],[21.6,.6],[21.8,.6],[21.8,.633],[22,.633],[22,.65],[22.2,.65],[22.2,.683],[22.4,.683],[22.4,.717],[22.6,.717],[22.6,.733],[22.8,.733],[22.8,.767],[23,.767],[23,.783],[23.2,.783],[23.2,.817],[23.4,.817],[23.4,.833],[23.6,.833],[23.6,.867],[23.8,.867],[23.8,.883],[24,.883],[24,.917],[24.2,.917],[24.2,.933],[24.4,.933],[24.4,.95],[24.8,.95]]},{c:3,path:[[2.95,5.2],[2.95,3.1],[-3.55,3.1],[-3.55,.05],[2.8,.05],[2.8,-2.45],[-3.95,-2.45],[-3.95,-4.2]],props:[{k:"tower",x:1.8,z:-4.9,a:0},{k:"tower",x:-5.1,z:1.2,a:0},{k:"tower",x:1.2,z:1.6,a:0},{k:"tower",x:-5.7,z:-1.25,a:0},{k:"tower",x:-1.3,z:-4.45,a:0},{k:"tower",x:3.95,z:-3.25,a:0},{k:"crane",x:5.25,z:-1.8,a:1.85,w:2.35},{k:"poplar",x:-1.05,z:-6.05,a:0}],gates:[{s:9.6,x:-2.45,z:1.9},{s:22.6,x:-1.65,z:-1.55}],t0:.65,sol:[[0,.65],[.8,.65],[.8,.617],[1.4,.617],[1.4,.583],[1.6,.583],[1.6,.567],[1.8,.567],[1.8,.55],[2.2,.55],[2.2,.533],[4,.533],[4,.5],[4.2,.5],[4.2,.45],[4.4,.45],[4.4,.4],[4.6,.4],[4.6,.35],[4.8,.35],[4.8,.3],[5,.3],[5,.267],[5.2,.267],[5.2,.233],[5.4,.233],[5.4,.2],[5.6,.2],[5.6,.167],[5.8,.167],[5.8,.15],[6,.15],[6,.117],[6.2,.117],[6.2,.1],[6.4,.1],[6.4,.083],[6.8,.083],[6.8,.067],[7.2,.067],[7.2,.05],[7.6,.05],[7.6,.033],[8,.033],[8,.017],[9.4,.017],[9.4,.067],[9.6,.067],[9.6,.05],[11.6,.05],[11.6,.117],[11.8,.117],[11.8,.133],[12,.133],[12,.15],[12.2,.15],[12.2,.167],[12.4,.167],[12.4,.183],[12.6,.183],[12.6,.2],[12.8,.2],[12.8,.217],[13.2,.217],[13.2,.233],[13.4,.233],[13.4,.25],[13.6,.25],[13.6,.267],[14,.267],[14,.283],[14.2,.283],[14.2,.3],[14.4,.3],[14.4,.317],[14.6,.317],[14.6,.333],[14.8,.333],[14.8,.35],[15,.35],[15,.367],[15.2,.367],[15.2,.383],[15.4,.383],[15.4,.4],[15.6,.4],[15.6,.417],[15.8,.417],[15.8,.433],[16,.433],[16,.45],[16.2,.45],[16.2,.467],[16.4,.467],[16.4,.483],[16.6,.483],[16.6,.5],[16.8,.5],[16.8,.517],[17.2,.517],[17.2,.533],[17.6,.533],[17.6,.55],[20.2,.55],[20.2,.533],[20.4,.533],[20.4,.5],[20.6,.5],[20.6,.467],[20.8,.467],[20.8,.433],[21,.433],[21,.4],[21.2,.4],[21.2,.367],[21.4,.367],[21.4,.333],[21.6,.333],[21.6,.3],[21.8,.3],[21.8,.283],[22,.283],[22,.25],[22.2,.25],[22.2,.233],[22.4,.233],[22.4,.083],[27,.083]]},{c:3,path:[[2.85,5.2],[2.85,3.05],[-3.3,3.05],[-3.3,.2],[3.75,.2],[3.75,-2.4],[-3.95,-2.4],[-3.95,-4.2]],props:[{k:"poplar",x:-1.55,z:-5.65,a:0},{k:"tree",x:1.5,z:-5.05,a:0},{k:"crane",x:3.7,z:-3.8,a:-.7,w:-2.2},{k:"balloon",x:6.05,z:-5.4,x2:.85,z2:-6.95},{k:"tree",x:5.1,z:2.45,a:0},{k:"tower",x:5.75,z:-.75,a:0},{k:"tall",x:-6.05,z:-2,a:0}],gates:[{s:10.8,x:-1.55,z:1.2},{s:23.2,x:-1.95,z:-3.25}],t0:.15,sol:[[0,.15],[3.8,.15],[3.8,.133],[4.2,.133],[4.2,.117],[4.6,.117],[4.6,.1],[6.6,.1],[6.6,.083],[6.8,.083],[6.8,.067],[7.2,.067],[7.2,.05],[7.4,.05],[7.4,.033],[9.4,.033],[9.4,.05],[9.6,.05],[9.6,.067],[10.6,.067],[10.6,.05],[11.6,.05],[11.6,.067],[12.2,.067],[12.2,.083],[12.8,.083],[12.8,.1],[13.2,.1],[13.2,.117],[13.6,.117],[13.6,.133],[14,.133],[14,.15],[14.2,.15],[14.2,.167],[14.6,.167],[14.6,.183],[14.8,.183],[14.8,.2],[15,.2],[15,.217],[15.4,.217],[15.4,.233],[15.6,.233],[15.6,.25],[15.8,.25],[15.8,.267],[16,.267],[16,.3],[16.2,.3],[16.2,.317],[16.4,.317],[16.4,.333],[16.6,.333],[16.6,.35],[16.8,.35],[16.8,.367],[17,.367],[17,.383],[20,.383],[20,.9],[20.8,.9],[20.8,.883],[21.2,.883],[21.2,.867],[21.4,.867],[21.4,.85],[21.6,.85],[21.6,.833],[22,.833],[22,.817],[22.2,.817],[22.2,.8],[22.4,.8],[22.4,.783],[22.6,.783],[22.6,.767],[22.8,.767],[22.8,.733],[23,.733],[23,.717],[23.2,.717],[23.2,.7],[23.4,.7],[23.4,.667],[23.6,.667],[23.6,.65],[23.8,.65],[23.8,.633],[24,.633],[24,.6],[24.2,.6],[24.2,.567],[24.4,.567],[24.4,.55],[24.6,.55],[24.6,.517],[24.8,.517],[24.8,.483],[25,.483],[25,.467],[25.2,.467],[25.2,.433],[25.4,.433],[25.4,.4],[25.6,.4],[25.6,.383],[25.8,.383],[25.8,.35],[26,.35],[26,.333],[26.2,.333],[26.2,.317],[26.4,.317],[26.4,.283],[26.6,.283],[26.6,.267],[26.8,.267],[26.8,.25],[27,.25],[27,.233],[27.2,.233],[27.2,.217],[27.4,.217],[27.4,.2],[27.6,.2],[27.6,.183],[27.8,.183],[27.8,.167],[28.4,.167]]},{c:3,path:[[2.7,5.2],[2.7,4.25],[-2.3,4.25],[-2.3,0],[2.95,0],[2.95,-2.85],[-1.85,-2.85],[-1.85,-4.2]],props:[{k:"poplar",x:.3,z:1.65,a:0},{k:"poplar",x:2.75,z:-4.45,a:0},{k:"balloon",x:2.95,z:-3.2,x2:.45,z2:-4.3},{k:"stall",x:.65,z:-5.35,a:0},{k:"block",x:-3.8,z:-1.25,a:0}],gates:[{s:14.8,x:2.15,z:-1.8},{s:7.8,x:-.95,z:2.05}],t0:.7666666666666667,sol:[[0,.767],[1.8,.767],[1.8,.75],[2,.75],[2,.733],[2.2,.733],[2.2,.7],[2.4,.7],[2.4,.667],[2.6,.667],[2.6,.633],[2.8,.633],[2.8,.6],[3,.6],[3,.567],[3.2,.567],[3.2,.533],[3.4,.533],[3.4,.5],[3.6,.5],[3.6,.467],[3.8,.467],[3.8,.433],[4,.433],[4,.4],[4.2,.4],[4.2,.367],[4.4,.367],[4.4,.35],[4.6,.35],[4.6,.317],[4.8,.317],[4.8,.283],[5,.283],[5,.267],[5.2,.267],[5.2,.233],[5.4,.233],[5.4,.217],[5.6,.217],[5.6,.183],[5.8,.183],[5.8,.167],[6,.167],[6,.15],[6.4,.15],[6.4,.167],[7.6,.167],[7.6,.15],[11,.15],[11,.167],[11.2,.167],[11.2,.183],[11.4,.183],[11.4,.2],[11.6,.2],[11.6,.217],[11.8,.217],[11.8,.233],[12,.233],[12,.267],[12.2,.267],[12.2,.283],[12.4,.283],[12.4,.317],[12.6,.317],[12.6,.333],[12.8,.333],[12.8,.35],[13,.35],[13,.383],[13.2,.383],[13.2,.4],[13.4,.4],[13.4,.417],[13.6,.417],[13.6,.45],[13.8,.45],[13.8,.467],[14,.467],[14,.5],[14.2,.5],[14.2,.533],[14.4,.533],[14.4,.567],[14.6,.567],[14.6,.733],[14.8,.733],[14.8,.533],[17.4,.533],[17.4,.5],[17.6,.5],[17.6,.45],[17.8,.45],[17.8,.4],[18,.4],[18,.35],[18.2,.35],[18.2,.317],[18.4,.317],[18.4,.267],[18.6,.267],[18.6,.233],[18.8,.233],[18.8,.2],[19,.2],[19,.183],[19.2,.183],[19.2,.15],[22.6,.15]]},{c:3,path:[[2.95,5.2],[2.95,3.45],[-2.45,3.45],[-2.45,.6],[2.8,.6],[2.8,-2.1],[-2,-2.1],[-2,-4.2]],props:[{k:"poplar",x:.35,z:2.25,a:0},{k:"balloon",x:5.3,z:-5.5,x2:-4,z2:-6.8},{k:"balloon",x:3,z:-3.25,x2:-6.05,z2:-2.65},{k:"tower",x:4.05,z:-2.45,a:0},{k:"tower",x:-4.2,z:-5.2,a:0},{k:"block",x:5.45,z:.8,a:0}],gates:[{s:17.8,x:-.1,z:-3.2},{s:7.6,x:-1.3,z:2.5}],t0:.85,sol:[[0,.85],[1,.85],[1,.867],[1.4,.867],[1.4,.883],[3.4,.883],[3.4,.867],[3.8,.867],[3.8,.85],[4.2,.85],[4.2,.833],[4.4,.833],[4.4,.817],[4.6,.817],[4.6,.8],[5,.8],[5,.783],[5.2,.783],[5.2,.75],[5.4,.75],[5.4,.733],[5.6,.733],[5.6,.717],[5.8,.717],[5.8,.683],[6,.683],[6,.65],[6.2,.65],[6.2,.617],[6.4,.617],[6.4,.583],[6.6,.583],[6.6,.567],[7.4,.567],[7.4,.25],[11.6,.25],[11.6,.267],[11.8,.267],[11.8,.3],[12,.3],[12,.333],[12.2,.333],[12.2,.367],[12.4,.367],[12.4,.417],[12.6,.417],[12.6,.483],[12.8,.483],[12.8,.55],[13,.55],[13,.6],[13.2,.6],[13.2,.65],[13.4,.65],[13.4,.683],[13.6,.683],[13.6,.717],[13.8,.717],[13.8,.733],[17.6,.733],[17.6,.433],[18.6,.433],[18.6,.867],[23,.867]]}];var Ia=[{c:0,path:[[-3.25,5.2],[-3.25,3.05],[2,3.05],[2,-1.6],[-3.6,-1.6],[-3.6,-4.2]],props:[{k:"tree",x:-1.65,z:.95,a:0},{k:"stall",x:.55,z:-5.9,a:0},{k:"tall",x:-4.1,z:1.35,a:0},{k:"tree",x:.35,z:.65,a:0},{k:"tree",x:-1.7,z:5.75,a:0},{k:"tree",x:1,z:-3.65,a:0},{k:"parasol",x:-1.25,z:-4.2,a:0},{k:"tall",x:4.2,z:-1.35,a:0},{k:"parasol",x:2.7,z:-2.5,a:0}],gates:[],t0:.6833333333333333},{c:1,path:[[2.75,5.2],[2.75,2.7],[-3.15,2.7],[-3.15,-2.15],[3.4,-2.15],[3.4,-4.2]],props:[{k:"board",x:4.5,z:2.65,a:0},{k:"parasol",x:-1.55,z:-.55,a:0},{k:"parasol",x:5.95,z:-4.55,a:0},{k:"water",x:-4.6,z:-5.25,a:0},{k:"parasol",x:-.8,z:1.3,a:0},{k:"hut",x:.65,z:-4.35,a:.45},{k:"parasol",x:-1.55,z:-3.15,a:0},{k:"parasol",x:1.6,z:.45,a:0},{k:"tower",x:5.4,z:-1,a:0}],gates:[{s:16.8,x:1.85,z:-3.45}],t0:.25},{c:2,path:[[3.65,5.2],[3.65,2.35],[-2.25,2.35],[-2.25,-1.75],[2.9,-1.75],[2.9,-4.2]],props:[{k:"poplar",x:-3.45,z:.25,a:0},{k:"poplar",x:-.25,z:1.1,a:0},{k:"silo",x:-3.95,z:-4,a:0},{k:"tree",x:2.05,z:4.5,a:0},{k:"silo",x:.55,z:-4.45,a:0},{k:"poplar",x:-.4,z:-3,a:0},{k:"mill",x:-4.95,z:-2.15,a:0},{k:"poplar",x:4.3,z:-1.05,a:0}],gates:[{s:10.8,x:-2.3,z:-2.4}],t0:.8833333333333333},{c:3,path:[[3,5.2],[3,2.75],[-2.7,2.75],[-2.7,-1.25],[2.7,-1.25],[2.7,-4.2]],props:[{k:"tower",x:4.6,z:-.4,a:0},{k:"poplar",x:4.7,z:1.8,a:0},{k:"board",x:-.95,z:1.25,a:0},{k:"tower",x:6.2,z:-1.9,a:0},{k:"tower",x:1,z:-2.75,a:0},{k:"tower",x:-4.3,z:.2,a:0},{k:"tower",x:-3.95,z:-2.7,a:0},{k:"tower",x:.55,z:-5.85,a:0}],gates:[{s:8.6,x:-3.95,z:2.25}],t0:.26666666666666666},{c:0,path:[[-3.8,5.2],[-3.8,3.6],[2.5,3.6],[2.5,.75],[-3.8,.75],[-3.8,-2.1],[3.15,-2.1],[3.15,-4.2]],props:[{k:"tall",x:-5.05,z:-4.85,a:0},{k:"tree",x:-5.75,z:3.25,a:0},{k:"parasol",x:-3.75,z:2.3,a:0},{k:"parasol",x:-.25,z:2.15,a:0},{k:"parasol",x:3.8,z:.05,a:0},{k:"parasol",x:-3.6,z:-3.45,a:0},{k:"balloon",x:-.8,z:-2.75,x2:-7.2,z2:-3.2},{k:"tree",x:-1.7,z:-4.6,a:0},{k:"tree",x:.4,z:-4.25,a:0}],gates:[{s:12.8,x:-1.25,z:2.2},{s:8.2,x:4.25,z:1.7}],t0:.7166666666666667},{c:1,path:[[2.95,5.2],[2.95,4.15],[-2.8,4.15],[-2.8,.3],[2.2,.3],[2.2,-2.2],[-3.1,-2.2],[-3.1,-4.2]],props:[{k:"balloon",x:5.4,z:-3.3,x2:-1.75,z2:-4.1},{k:"palm",x:.4,z:1.5,a:0},{k:"palm",x:-1.5,z:-4.8,a:0},{k:"palm",x:5.15,z:3.9,a:0},{k:"parasol",x:2.4,z:3.05,a:0},{k:"parasol",x:1.05,z:-3.25,a:0},{k:"slide",x:4.25,z:-1.45,a:0},{k:"palm",x:6.1,z:-4.3,a:0},{k:"parasol",x:3.8,z:-3.4,a:0}],gates:[{s:18.8,x:-1.2,z:-3.8}],t0:.43333333333333335},{c:2,path:[[-2.85,5.2],[-2.85,3.55],[2.1,3.55],[2.1,.15],[-3.05,.15],[-3.05,-3],[3.4,-3],[3.4,-4.2]],props:[{k:"tree",x:.1,z:1.95,a:0},{k:"mill",x:-4.65,z:4.5,a:0},{k:"water",x:-4.65,z:.95,a:0},{k:"poplar",x:-1.65,z:-4.4,a:0},{k:"tree",x:1,z:-4.8,a:0},{k:"balloon",x:4.1,z:-3.95,x2:-1.7,z2:-4.8},{k:"poplar",x:-4.1,z:-3.3,a:0},{k:"balloon",x:.3,z:-4.3,x2:-6,z2:-3.9}],gates:[{s:8.8,x:3.35,z:-1},{s:19,x:-1.9,z:-1.2}],t0:.7333333333333333},{c:0,path:[[-3.85,5.2],[-3.85,3.2],[2.8,3.2],[2.8,-1.7],[-2.55,-1.7],[-2.55,-4.2]],props:[{k:"tree",x:-3.25,z:1.2,a:0},{k:"parasol",x:6.1,z:-2.05,a:0},{k:"tree",x:.25,z:-4,a:0},{k:"poplar",x:-4.5,z:2.25,a:0},{k:"poplar",x:1,z:1.4,a:0},{k:"tree",x:-1.2,z:1.7,a:0},{k:"poplar",x:4,z:.15,a:0},{k:"parasol",x:5.65,z:1.45,a:0},{k:"house",x:3.75,z:-3.65,a:0},{k:"tree",x:-.05,z:-5.95,a:0}],gates:[],t0:.5333333333333333},{c:1,path:[[-3.8,5.2],[-3.8,3.4],[2.8,3.4],[2.8,-1.5],[-2.7,-1.5],[-2.7,-4.2]],props:[{k:"parasol",x:3.15,z:-2.75,a:0},{k:"parasol",x:-4.95,z:3.15,a:0},{k:"water",x:-.6,z:-5.8,a:0},{k:"parasol",x:.4,z:-.4,a:0},{k:"board",x:-4.05,z:1.85,a:.15},{k:"palm",x:-.15,z:-2.95,a:0},{k:"hut",x:1.9,z:-3.3,a:0},{k:"parasol",x:-.6,z:1.4,a:0},{k:"parasol",x:2.6,z:-5.15,a:0},{k:"parasol",x:3.95,z:-.4,a:0}],gates:[{s:14.4,x:-1.15,z:-2.55}],t0:.8333333333333334},{c:2,path:[[-3.45,5.2],[-3.45,3.35],[2.8,3.35],[2.8,-1.6],[-2.35,-1.6],[-2.35,-4.2]],props:[{k:"silo",x:1.15,z:.4,a:0},{k:"water",x:-4.85,z:-4.95,a:0},{k:"silo",x:.55,z:-3.2,a:0},{k:"water",x:2.5,z:-3.65,a:0},{k:"silo",x:-1.55,z:1.75,a:0},{k:"tree",x:1.8,z:-5.6,a:0}],gates:[{s:11.6,x:4.7,z:-1}],t0:.3},{c:3,path:[[-3.7,5.2],[-3.7,3.4],[2.75,3.4],[2.75,-1.55],[-2.75,-1.55],[-2.75,-4.2]],props:[{k:"board",x:.75,z:.9,a:.5},{k:"poplar",x:-.55,z:1.75,a:0},{k:"tall",x:-.35,z:-3.65,a:0},{k:"tall",x:-5.8,z:-4.15,a:0},{k:"poplar",x:4.3,z:2.65,a:0}],gates:[{s:8.4,x:1.35,z:4.25}],t0:.15},{c:0,path:[[3.5,5.2],[3.5,3.5],[-3.5,3.5],[-3.5,.25],[3.85,.25],[3.85,-2.05],[-2.4,-2.05],[-2.4,-4.2]],props:[{k:"parasol",x:-4.95,z:1.75,a:0},{k:"poplar",x:5,z:1.05,a:0},{k:"parasol",x:-1.15,z:2.5,a:0},{k:"parasol",x:6,z:-3.35,a:0},{k:"tree",x:.95,z:1.8,a:0},{k:"parasol",x:-.4,z:-3.15,a:0},{k:"shop",x:2.65,z:-5.05,a:0},{k:"tree",x:5.55,z:2.5,a:0},{k:"poplar",x:4.55,z:-3.6,a:0},{k:"balloon",x:5.4,z:-3.1,x2:-4.2,z2:-5.55},{k:"poplar",x:-5.9,z:-1.4,a:0}],gates:[{s:14,x:.8,z:-1.25},{s:18.8,x:4.85,z:-1.45}],t0:.11666666666666667},{c:1,path:[[3.65,5.2],[3.65,3.65],[-3.2,3.65],[-3.2,-.05],[2.35,-.05],[2.35,-2.55],[-3.5,-2.55],[-3.5,-4.2]],props:[{k:"hut",x:-.5,z:1.9,a:0},{k:"tower",x:3.9,z:-2.85,a:0},{k:"parasol",x:-4.9,z:1.55,a:0},{k:"parasol",x:-4.8,z:-3,a:0},{k:"parasol",x:.1,z:-5.25,a:0},{k:"balloon",x:6.9,z:-5.65,x2:-2.25,z2:-6.1},{k:"water",x:3.2,z:1.8,a:0},{k:"tower",x:1.8,z:-4.7,a:0},{k:"hut",x:5.6,z:3.65,a:.05},{k:"parasol",x:5.3,z:1.75,a:0}],gates:[{s:21.6,x:-1.15,z:-4.4}],t0:.4666666666666667},{c:2,path:[[3.95,5.2],[3.95,3.9],[-3.85,3.9],[-3.85,.9],[2.05,.9],[2.05,-2.2],[-2.45,-2.2],[-2.45,-4.2]],props:[{k:"balloon",x:4.05,z:-1.3,x2:-5.8,z2:-.8},{k:"tree",x:4.6,z:-3.8,a:0},{k:"poplar",x:-4.25,z:-4.65,a:0},{k:"poplar",x:-.65,z:-3.8,a:0},{k:"poplar",x:.05,z:-.9,a:0},{k:"poplar",x:4.35,z:2.2,a:0},{k:"crane",x:-.7,z:-6.4,a:-.7,w:-1.8},{k:"tree",x:2.05,z:-3.85,a:0},{k:"silo",x:5.9,z:3.4,a:0},{k:"hay",x:-1.75,z:-.6,a:0},{k:"water",x:5.3,z:.3,a:0}],gates:[{s:18.6,x:3.9,z:-1.8},{s:15,x:.75,z:.05}],t0:.95},{c:0,path:[[3.65,5.2],[3.65,2.6],[-3.05,2.6],[-3.05,-2.2],[2.05,-2.2],[2.05,-4.2]],props:[{k:"tree",x:-5.6,z:-2.5,a:0},{k:"parasol",x:-.9,z:-3.35,a:0},{k:"poplar",x:4.1,z:.6,a:0},{k:"stall",x:-4.8,z:-.3,a:.4},{k:"poplar",x:4.75,z:2.7,a:0},{k:"tree",x:4,z:-3.6,a:0},{k:"parasol",x:.15,z:-1.2,a:0},{k:"parasol",x:-.9,z:.7,a:0},{k:"poplar",x:3.35,z:-.55,a:0}],gates:[],t0:.36666666666666664},{c:1,path:[[-2.7,5.2],[-2.7,2.9],[1.9,2.9],[1.9,-1.35],[-1.95,-1.35],[-1.95,-4.2]],props:[{k:"tower",x:-3.95,z:-5.9,a:0},{k:"tower",x:3.95,z:-3.95,a:0},{k:"parasol",x:-.3,z:-2.35,a:0},{k:"water",x:-4.3,z:-.45,a:0},{k:"tower",x:-.7,z:.25,a:0},{k:"palm",x:2.2,z:-4.3,a:0},{k:"water",x:-4.85,z:-3.3,a:0},{k:"parasol",x:-2.55,z:1.3,a:0}],gates:[{s:12,x:.95,z:.15}],t0:.36666666666666664},{c:2,path:[[3.15,5.2],[3.15,2.9],[-1.85,2.9],[-1.85,-1.3],[2.25,-1.3],[2.25,-4.2]],props:[{k:"silo",x:6,z:-5.4,a:0},{k:"silo",x:.05,z:1.2,a:0},{k:"poplar",x:-3.7,z:-.15,a:0},{k:"silo",x:-3.75,z:-4.2,a:0},{k:"poplar",x:2.6,z:.7,a:0},{k:"barn",x:-4.85,z:3.35,a:-.4},{k:"silo",x:3.6,z:-.8,a:0},{k:"poplar",x:-4,z:-2.2,a:0},{k:"silo",x:-.15,z:-4.8,a:0},{k:"tree",x:6.1,z:4.5,a:0},{k:"hay",x:1.45,z:5.2,a:0},{k:"poplar",x:.95,z:-2.6,a:0}],gates:[{s:5.6,x:.1,z:4.1}],t0:.8333333333333334},{c:3,path:[[3.9,5.2],[3.9,2.65],[-2.75,2.65],[-2.75,-1.4],[3.1,-1.4],[3.1,-4.2]],props:[{k:"tower",x:-5.35,z:-.9,a:0},{k:"poplar",x:1.15,z:1.3,a:0},{k:"poplar",x:-.2,z:-5.95,a:0},{k:"stall",x:.25,z:-3.15,a:.6},{k:"tower",x:-2.85,z:-2.9,a:0},{k:"shop",x:-1.55,z:5.7,a:0}],gates:[{s:9.6,x:-4.55,z:.95}],t0:.7833333333333333},{c:0,path:[[2.85,5.2],[2.85,4.15],[-2.1,4.15],[-2.1,1],[2.5,1],[2.5,-2.75],[-3.05,-2.75],[-3.05,-4.2]],props:[{k:"tree",x:-2,z:-.8,a:0},{k:"poplar",x:-3.1,z:.85,a:0},{k:"poplar",x:-.15,z:2.45,a:0},{k:"tall",x:-4.7,z:3.85,a:0},{k:"poplar",x:-.55,z:-4.1,a:0},{k:"balloon",x:3.55,z:-4.35,x2:-2.3,z2:-4.55}],gates:[{s:17.6,x:-.05,z:-1.3},{s:12.4,x:3.35,z:.7}],t0:.8833333333333333},{c:1,path:[[-3.65,5.2],[-3.65,3.9],[1.9,3.9],[1.9,.7],[-3,.7],[-3,-3.1],[3.15,-3.1],[3.15,-4.2]],props:[{k:"crane",x:-1.85,z:-5.25,a:-2.25,w:2.3},{k:"parasol",x:3.7,z:1.65,a:0},{k:"parasol",x:1.2,z:-5.2,a:0},{k:"tower",x:-5.05,z:-.3,a:0},{k:"palm",x:-.5,z:-.6,a:0},{k:"tower",x:-5.55,z:-2.4,a:0},{k:"tower",x:-5.75,z:1.6,a:0}],gates:[{s:14.6,x:-3.1,z:1.6}],t0:.7666666666666667},{c:2,path:[[2.75,5.2],[2.75,4],[-2.65,4],[-2.65,.1],[2.15,.1],[2.15,-2.45],[-2.3,-2.45],[-2.3,-4.2]],props:[{k:"balloon",x:5.05,z:-3.9,x2:-2.1,z2:-4.05},{k:"crane",x:3,z:-4.6,a:.5,w:-2.2},{k:"water",x:.45,z:-5.5,a:0},{k:"poplar",x:-.85,z:1.6,a:0},{k:"barn",x:5.25,z:4.2,a:0},{k:"poplar",x:2.55,z:2.6,a:0},{k:"silo",x:5.15,z:-4.4,a:0},{k:"mill",x:3.95,z:-1.15,a:0}],gates:[{s:14,x:.8,z:1.65},{s:18.6,x:-.95,z:-4.25}],t0:.85},{c:0,path:[[3.05,5.2],[3.05,3.35],[-3,3.35],[-3,-2.1],[3,-2.1],[3,-4.2]],props:[{k:"tree",x:-.2,z:.4,a:0},{k:"poplar",x:0,z:2.1,a:0},{k:"tree",x:3.3,z:1.45,a:0},{k:"tree",x:-5.4,z:-2.4,a:0},{k:"poplar",x:.15,z:-3.45,a:0},{k:"parasol",x:-1.35,z:-.55,a:0},{k:"house",x:.85,z:5.8,a:0},{k:"tree",x:-5.1,z:1.1,a:0},{k:"tree",x:-6.15,z:-5,a:0},{k:"poplar",x:-2.2,z:-5.3,a:0},{k:"tree",x:-4.05,z:-4.95,a:0},{k:"tree",x:5.95,z:6,a:0}],gates:[],t0:.8666666666666667},{c:1,path:[[3.2,5.2],[3.2,2.35],[-3.5,2.35],[-3.5,-1.6],[3,-1.6],[3,-4.2]],props:[{k:"parasol",x:1.65,z:-3.8,a:0},{k:"tower",x:.7,z:.2,a:0},{k:"tower",x:-.35,z:-3.5,a:0},{k:"palm",x:3.7,z:1.3,a:0},{k:"water",x:-1.2,z:-5.3,a:0},{k:"hut",x:-4.95,z:4,a:-.2}],gates:[{s:17.2,x:2.2,z:-2.7}],t0:.75},{c:2,path:[[3.4,5.2],[3.4,3.3],[-3.1,3.3],[-3.1,-2],[2.25,-2],[2.25,-4.2]],props:[{k:"water",x:.55,z:1.55,a:0},{k:"poplar",x:-1.75,z:-.35,a:0},{k:"poplar",x:-5.7,z:-2.2,a:0},{k:"poplar",x:.25,z:-3.55,a:0},{k:"silo",x:-2.25,z:-4,a:0}],gates:[{s:10.6,x:-5.05,z:-.4}],t0:.8166666666666667},{c:3,path:[[3.15,5.2],[3.15,3.15],[-2.3,3.15],[-2.3,-1.6],[3.3,-1.6],[3.3,-4.2]],props:[{k:"poplar",x:0,z:1.55,a:0},{k:"tall",x:-5.7,z:.85,a:0},{k:"shop",x:-3.45,z:-3.9,a:0},{k:"poplar",x:1.85,z:-3.3,a:0},{k:"tower",x:-1.2,z:-5.4,a:0},{k:"tower",x:-5.15,z:-1.65,a:0}],gates:[{s:5.2,x:-1.5,z:4}],t0:.8333333333333334},{c:0,path:[[2.85,5.2],[2.85,3.25],[-2.25,3.25],[-2.25,.7],[2.8,.7],[2.8,-2.4],[-1.95,-2.4],[-1.95,-4.2]],props:[{k:"tree",x:5.75,z:2.6,a:0},{k:"poplar",x:6.2,z:-4.15,a:0},{k:"parasol",x:-3.65,z:3.8,a:0},{k:"poplar",x:.8,z:1.9,a:0},{k:"parasol",x:2.1,z:-3.45,a:0},{k:"parasol",x:-.4,z:-3.7,a:0},{k:"poplar",x:.45,z:-4.6,a:0},{k:"tree",x:4.3,z:-1.3,a:0},{k:"balloon",x:4,z:-2.55,x2:-1.65,z2:-5.05}],gates:[{s:16,x:3.9,z:-3.15},{s:18.6,x:1.15,z:-3.75}],t0:.7833333333333333},{c:1,path:[[3.75,5.2],[3.75,4.1],[-1.85,4.1],[-1.85,.9],[3.55,.9],[3.55,-3],[-2.4,-3],[-2.4,-4.2]],props:[{k:"board",x:1.3,z:2.6,a:0},{k:"palm",x:.35,z:-5.7,a:0},{k:"parasol",x:-3.35,z:-1.55,a:0},{k:"parasol",x:3.4,z:2.5,a:0},{k:"parasol",x:-3.2,z:4.9,a:0},{k:"palm",x:-2.85,z:.7,a:0},{k:"board",x:.55,z:-1.1,a:.2},{k:"crane",x:2.35,z:-4.9,a:-.65,w:2.95},{k:"parasol",x:-1.45,z:-.2,a:0}],gates:[{s:18.4,x:4.95,z:-3.9}],t0:.7166666666666667},{c:2,path:[[-2.75,5.2],[-2.75,3.5],[2.25,3.5],[2.25,.55],[-3.35,.55],[-3.35,-2.5],[3,-2.5],[3,-4.2]],props:[{k:"tree",x:-2,z:-5,a:0},{k:"hay",x:3.45,z:.05,a:0},{k:"hay",x:-5.7,z:-.85,a:0},{k:"silo",x:-4.65,z:-5.05,a:0},{k:"balloon",x:2.45,z:-1.25,x2:-5.95,z2:-1.85},{k:"silo",x:4.35,z:-1.9,a:0},{k:"poplar",x:-4.9,z:-2.4,a:0},{k:"balloon",x:5.75,z:-5.35,x2:-3.15,z2:-2.85},{k:"tree",x:-.1,z:-4,a:0}],gates:[{s:15.8,x:-2.2,z:-1.55},{s:11.6,x:.25,z:2.4}],t0:.43333333333333335},{c:0,path:[[-2.8,5.2],[-2.8,3.2],[2.15,3.2],[2.15,-1.3],[-1.8,-1.3],[-1.8,-4.2]],props:[{k:"tall",x:4.75,z:1.45,a:0},{k:"tree",x:4.8,z:-1.45,a:0},{k:"tree",x:2.15,z:-3.9,a:0},{k:"poplar",x:-.6,z:1.85,a:0},{k:"parasol",x:3.65,z:-3,a:0},{k:"parasol",x:-.6,z:-3.45,a:0}],gates:[],t0:.21666666666666667},{c:1,path:[[-3.8,5.2],[-3.8,3.25],[3.65,3.25],[3.65,-2.15],[-3.2,-2.15],[-3.2,-4.2]],props:[{k:"tower",x:2.15,z:1,a:0},{k:"palm",x:-.9,z:-6.05,a:0},{k:"slide",x:5.45,z:-1.05,a:0},{k:"tower",x:-.95,z:-4.05,a:0},{k:"parasol",x:1.95,z:5.95,a:0},{k:"palm",x:1.4,z:-3.95,a:0},{k:"palm",x:3.45,z:-4.95,a:0},{k:"board",x:.25,z:1.6,a:0},{k:"parasol",x:-4.05,z:1.35,a:0},{k:"parasol",x:-4.9,z:2.75,a:0},{k:"parasol",x:.5,z:-3.45,a:0}],gates:[{s:18.4,x:.6,z:-.85}],t0:.06666666666666667},{c:2,path:[[3.05,5.2],[3.05,2.85],[-1.85,2.85],[-1.85,-2.2],[3.1,-2.2],[3.1,-4.2]],props:[{k:"poplar",x:-.65,z:1.1,a:0},{k:"mill",x:-4.5,z:-1.3,a:0},{k:"water",x:-4.4,z:.85,a:0},{k:"poplar",x:-3.45,z:-2.5,a:0},{k:"mill",x:-3.65,z:-4.25,a:0},{k:"poplar",x:1.4,z:-4.2,a:0},{k:"silo",x:1.55,z:1.1,a:0},{k:"silo",x:-1.45,z:-3.9,a:0}],gates:[{s:11.2,x:-2.7,z:0}],t0:.7},{c:3,path:[[3.9,5.2],[3.9,2.45],[-3.05,2.45],[-3.05,-2.25],[3.4,-2.25],[3.4,-4.2]],props:[{k:"poplar",x:-2.7,z:-4.6,a:0},{k:"tower",x:.65,z:-5.65,a:0},{k:"poplar",x:3.35,z:.75,a:0},{k:"tower",x:-5.2,z:-1.7,a:0},{k:"poplar",x:2.05,z:.7,a:0},{k:"poplar",x:-.4,z:-.8,a:0},{k:"tower",x:-5.2,z:-4.25,a:0},{k:"poplar",x:-.95,z:.35,a:0},{k:"poplar",x:4.35,z:1.55,a:0},{k:"tree",x:-.65,z:-4.2,a:0}],gates:[{s:17.8,x:1.2,z:-3.55}],t0:.4666666666666667},{c:0,path:[[3.1,5.2],[3.1,3.45],[-3.65,3.45],[-3.65,.65],[2.95,.65],[2.95,-2.05],[-3.1,-2.05],[-3.1,-4.2]],props:[{k:"poplar",x:4.15,z:-2.55,a:0},{k:"tree",x:1.8,z:-4.4,a:0},{k:"shop",x:-6.1,z:1.15,a:0},{k:"tree",x:4.2,z:-4.1,a:0},{k:"poplar",x:-4.4,z:-1.6,a:0},{k:"poplar",x:-4.1,z:-.15,a:0},{k:"balloon",x:3.25,z:-2.05,x2:-4.4,z2:-1},{k:"parasol",x:4.05,z:2.55,a:0},{k:"parasol",x:-.4,z:-4.4,a:0},{k:"tree",x:5.75,z:-2.2,a:0}],gates:[{s:18.6,x:4.05,z:-.05},{s:12.2,x:-2.45,z:2.5}],t0:.8333333333333334},{c:1,path:[[-3.75,5.2],[-3.75,3.25],[3.7,3.25],[3.7,0],[-2,0],[-2,-3.1],[2.9,-3.1],[2.9,-4.2]],props:[{k:"parasol",x:-5.7,z:2.55,a:0},{k:"tower",x:-3.9,z:-1.85,a:0},{k:"parasol",x:1.4,z:-1.45,a:0},{k:"tower",x:-3.5,z:-.05,a:0},{k:"tower",x:-2.6,z:-4.4,a:0},{k:"palm",x:4.8,z:-1.15,a:0},{k:"balloon",x:.75,z:-5.85,x2:-3.15,z2:-7}],gates:[{s:13,x:2.3,z:-1.15}],t0:.5166666666666667},{c:2,path:[[-3.75,5.2],[-3.75,3.25],[2.4,3.25],[2.4,.4],[-2.65,.4],[-2.65,-2.55],[3.5,-2.55],[3.5,-4.2]],props:[{k:"silo",x:.65,z:-4.25,a:0},{k:"poplar",x:0,z:-.85,a:0},{k:"hay",x:6.05,z:-2.4,a:-.6},{k:"mill",x:5.85,z:-.55,a:0},{k:"poplar",x:.5,z:1.95,a:0},{k:"silo",x:-3.75,z:1.7,a:0},{k:"balloon",x:2.25,z:-3.6,x2:-2.65,z2:-4.4},{k:"silo",x:-3.95,z:-2.95,a:0}],gates:[{s:10,x:3.9,z:1.75},{s:6.6,x:-.05,z:4.3}],t0:.08333333333333333},{c:0,path:[[3.15,5.2],[3.15,2.9],[-2.3,2.9],[-2.3,-1.45],[2.15,-1.45],[2.15,-4.2]],props:[{k:"poplar",x:-.75,z:1.7,a:0},{k:"poplar",x:-3.65,z:-.3,a:0},{k:"parasol",x:-3.65,z:1.6,a:0},{k:"parasol",x:-3.05,z:-3.45,a:0},{k:"poplar",x:-2.2,z:-5.5,a:0},{k:"poplar",x:-3.45,z:-2.45,a:0},{k:"tree",x:-1,z:-3.55,a:0},{k:"poplar",x:4.4,z:-1.6,a:0}],gates:[],t0:.8833333333333333},{c:1,path:[[-3.5,5.2],[-3.5,3],[2.3,3],[2.3,-2.25],[-3.35,-2.25],[-3.35,-4.2]],props:[{k:"water",x:.9,z:-4.25,a:0},{k:"parasol",x:-3.8,z:2.2,a:0},{k:"tower",x:-5.1,z:1.55,a:0},{k:"hut",x:.75,z:-.45,a:0},{k:"palm",x:-1.65,z:.9,a:0},{k:"water",x:.2,z:-6.3,a:0},{k:"parasol",x:.9,z:1.4,a:0}],gates:[{s:16.6,x:-1.05,z:-.95}],t0:.4666666666666667},{c:2,path:[[4,5.2],[4,3.15],[-3.4,3.15],[-3.4,-1.75],[3.3,-1.75],[3.3,-4.2]],props:[{k:"mill",x:1.1,z:1.4,a:0},{k:"poplar",x:-2.05,z:.05,a:0},{k:"mill",x:.9,z:-5.15,a:0},{k:"poplar",x:1.15,z:-3.1,a:0}],gates:[{s:10.8,x:-2.45,z:1.9}],t0:.8166666666666667},{c:3,path:[[-3.95,5.2],[-3.95,2.75],[2.8,2.75],[2.8,-2.3],[-1.9,-2.3],[-1.9,-4.2]],props:[{k:"tower",x:2.3,z:-4.2,a:0},{k:"poplar",x:1.55,z:-.4,a:0},{k:"poplar",x:-1.7,z:1.2,a:0},{k:"poplar",x:-4.9,z:1.9,a:0},{k:"tower",x:.2,z:-4.25,a:0},{k:"tree",x:-.2,z:1.25,a:0}],gates:[{s:12.8,x:3.65,z:-2.75}],t0:.26666666666666666},{c:0,path:[[3.95,5.2],[3.95,4],[-2.25,4],[-2.25,-.05],[3.5,-.05],[3.5,-2.25],[-2.45,-2.25],[-2.45,-4.2]],props:[{k:"parasol",x:-.2,z:-1.15,a:0},{k:"parasol",x:-.75,z:-3.5,a:0},{k:"poplar",x:-.6,z:2.2,a:0},{k:"poplar",x:-4.35,z:4.5,a:0},{k:"crane",x:1.1,z:-4.5,a:-2,w:2.75},{k:"house",x:-5.4,z:-.05,a:0},{k:"tree",x:4.7,z:-5.05,a:0},{k:"poplar",x:-4.9,z:-5.5,a:0},{k:"parasol",x:.6,z:-3.25,a:0},{k:"stall",x:2.95,z:2.3,a:0}],gates:[{s:17.6,x:4.85,z:-2.9},{s:6.6,x:-3.05,z:5.25}],t0:.95},{c:1,path:[[2.75,5.2],[2.75,3.45],[-3.55,3.45],[-3.55,.25],[2.2,.25],[2.2,-2.85],[-2.8,-2.85],[-2.8,-4.2]],props:[{k:"balloon",x:3.8,z:-6.85,x2:.5,z2:-5.4},{k:"water",x:1.75,z:-5.95,a:0},{k:"parasol",x:3.75,z:2.4,a:0},{k:"tower",x:-5.8,z:-3.95,a:0},{k:"tower",x:3.75,z:-2.25,a:0},{k:"parasol",x:5.6,z:-.2,a:0},{k:"board",x:.4,z:-1.25,a:0},{k:"tower",x:-6.2,z:3,a:0},{k:"tower",x:-5.15,z:.35,a:0}],gates:[{s:11.4,x:-2.9,z:-.9}],t0:.95},{c:2,path:[[-3.7,5.2],[-3.7,3.25],[3.6,3.25],[3.6,.5],[-2.8,.5],[-2.8,-2.7],[1.95,-2.7],[1.95,-4.2]],props:[{k:"tree",x:-5.7,z:3.2,a:0},{k:"silo",x:-4.7,z:-2.2,a:0},{k:"water",x:-3.65,z:-4.1,a:0},{k:"silo",x:2.1,z:-1.15,a:0},{k:"balloon",x:-.35,z:-1.4,x2:-4.3,z2:-2.4},{k:"poplar",x:.4,z:-3.95,a:0},{k:"poplar",x:4.35,z:-5.7,a:0},{k:"crane",x:-.15,z:-5.8,a:-1.35,w:2.7}],gates:[{s:14.2,x:.6,z:1.6},{s:22.2,x:-.3,z:-1}],t0:.38333333333333336},{c:0,path:[[-3.1,5.2],[-3.1,2.3],[3.65,2.3],[3.65,-1.85],[-2.1,-1.85],[-2.1,-4.2]],props:[{k:"poplar",x:.75,z:-3.5,a:0},{k:"poplar",x:5.15,z:-1.15,a:0},{k:"poplar",x:1.85,z:-.65,a:0},{k:"parasol",x:-4,z:2.45,a:0},{k:"poplar",x:-1.05,z:.75,a:0},{k:"poplar",x:-.8,z:-3.15,a:0},{k:"poplar",x:-3.35,z:1.05,a:0},{k:"poplar",x:1.75,z:.95,a:0},{k:"poplar",x:1.8,z:-5.8,a:0},{k:"tree",x:-5.65,z:1.75,a:0},{k:"tree",x:-4.7,z:3.6,a:0},{k:"tree",x:4.35,z:-4.05,a:0}],gates:[],t0:1},{c:1,path:[[3.4,5.2],[3.4,2.6],[-1.9,2.6],[-1.9,-1.5],[1.95,-1.5],[1.95,-4.2]],props:[{k:"tower",x:-2.9,z:-3.15,a:0},{k:"tower",x:-.2,z:.55,a:0},{k:"palm",x:3.85,z:-5.75,a:0},{k:"hut",x:-1.65,z:-5.9,a:.6},{k:"parasol",x:-1.65,z:-4.05,a:0},{k:"palm",x:-4.4,z:-1.05,a:0}],gates:[{s:12.6,x:-.2,z:-3.05}],t0:.8333333333333334},{c:2,path:[[3.75,5.2],[3.75,2.85],[-2.45,2.85],[-2.45,-1.4],[2.6,-1.4],[2.6,-4.2]],props:[{k:"poplar",x:-1.95,z:-4.95,a:0},{k:"silo",x:-3.65,z:-2.55,a:0},{k:"poplar",x:-3.8,z:.15,a:0},{k:"silo",x:-.85,z:-3.1,a:0},{k:"silo",x:1.1,z:1.15,a:0},{k:"silo",x:-5.3,z:3.6,a:0},{k:"silo",x:.5,z:-4.5,a:0}],gates:[{s:16.2,x:1.15,z:-2.45}],t0:.8},{c:3,path:[[3.45,5.2],[3.45,3.05],[-2.55,3.05],[-2.55,-1.9],[2.7,-1.9],[2.7,-4.2]],props:[{k:"tower",x:5.65,z:-5.05,a:0},{k:"block",x:-5.25,z:.4,a:0},{k:"tree",x:.05,z:-3.5,a:0},{k:"tree",x:-.75,z:-5.15,a:0},{k:"board",x:3.95,z:-.45,a:0},{k:"tower",x:-2.55,z:-5.2,a:0},{k:"poplar",x:5.85,z:1.9,a:0},{k:"stall",x:-.65,z:.55,a:-.5},{k:"tree",x:-4,z:-2.05,a:0}],gates:[{s:8.8,x:-1.4,z:2.2}],t0:1},{c:0,path:[[2.9,5.2],[2.9,4.2],[-2.8,4.2],[-2.8,.75],[2.75,.75],[2.75,-2.55],[-2.5,-2.55],[-2.5,-4.2]],props:[{k:"poplar",x:-3.25,z:-.3,a:0},{k:"parasol",x:.05,z:-1.55,a:0},{k:"tree",x:4.05,z:-5.15,a:0},{k:"poplar",x:-.5,z:-3.9,a:0},{k:"tree",x:1.4,z:-4.4,a:0},{k:"stall",x:4.5,z:3.95,a:0},{k:"crane",x:4.35,z:-3,a:-1.05,w:2.15}],gates:[{s:7.8,x:-1.5,z:1.55},{s:20.2,x:-1.2,z:-1.4}],t0:.2},{c:1,path:[[-3.05,5.2],[-3.05,3.7],[2.35,3.7],[2.35,.75],[-3.45,.75],[-3.45,-2.2],[1.85,-2.2],[1.85,-4.2]],props:[{k:"parasol",x:3.65,z:1.75,a:0},{k:"hut",x:-.9,z:-3.85,a:0},{k:"water",x:-2.95,z:-4.35,a:0},{k:"parasol",x:5.3,z:5.85,a:0},{k:"palm",x:-5.1,z:1.3,a:0},{k:"parasol",x:-4.1,z:2.7,a:0},{k:"balloon",x:-.5,z:-2.6,x2:-4.3,z2:-2.75}],gates:[{s:13.4,x:-1.7,z:-1.3}],t0:.5333333333333333},{c:2,path:[[-3.5,5.2],[-3.5,3.85],[2.55,3.85],[2.55,.3],[-2.95,.3],[-2.95,-2.35],[3.35,-2.35],[3.35,-4.2]],props:[{k:"tree",x:-3.75,z:-4.1,a:0},{k:"water",x:-1.75,z:-4.5,a:0},{k:"hay",x:-.95,z:1.85,a:.25},{k:"silo",x:.3,z:-5.9,a:0},{k:"silo",x:-5.65,z:2.3,a:0},{k:"poplar",x:4.6,z:-.65,a:0},{k:"balloon",x:3.75,z:-3.5,x2:-2.3,z2:-2.35},{k:"mill",x:5.1,z:1.55,a:0},{k:"silo",x:-5.3,z:.35,a:0},{k:"balloon",x:4.25,z:-1.1,x2:-1.15,z2:-.8}],gates:[{s:11.8,x:.45,z:-1},{s:21.4,x:2,z:-3.95}],t0:.13333333333333333},{c:0,path:[[-3.05,5.2],[-3.05,3.15],[2.95,3.15],[2.95,-1.65],[-3.5,-1.65],[-3.5,-4.2]],props:[{k:"tree",x:1.55,z:-3.25,a:0},{k:"poplar",x:-.2,z:-2.9,a:0},{k:"stall",x:4.2,z:-2.9,a:0},{k:"poplar",x:1.65,z:.3,a:0},{k:"tree",x:-.25,z:-4.55,a:0},{k:"parasol",x:-1.3,z:-5.75,a:0},{k:"parasol",x:-2.45,z:1.5,a:0},{k:"poplar",x:4.8,z:3.75,a:0},{k:"shop",x:-5.3,z:2.45,a:0},{k:"parasol",x:.15,z:1.8,a:0}],gates:[],t0:.9666666666666667},{c:1,path:[[-3.6,5.2],[-3.6,2.65],[2,2.65],[2,-1.55],[-2.05,-1.55],[-2.05,-4.2]],props:[{k:"parasol",x:.1,z:1,a:0},{k:"palm",x:-2.45,z:.9,a:0},{k:"tower",x:1.2,z:-3.35,a:0},{k:"palm",x:-4.65,z:1.05,a:0},{k:"parasol",x:5.3,z:-1.05,a:0},{k:"water",x:3.15,z:-3.45,a:0},{k:"tower",x:-4,z:-3.8,a:0}],gates:[{s:11.2,x:4.05,z:-.8}],t0:.6166666666666667},{c:2,path:[[3.45,5.2],[3.45,3.1],[-1.85,3.1],[-1.85,-1.7],[3.95,-1.7],[3.95,-4.2]],props:[{k:"mill",x:5.25,z:3.35,a:0},{k:"water",x:-3.5,z:-2.4,a:0},{k:"tree",x:2.2,z:1.2,a:0},{k:"silo",x:-2.65,z:-4.3,a:0},{k:"mill",x:-3.55,z:.25,a:0},{k:"poplar",x:-.25,z:1.85,a:0},{k:"mill",x:2.05,z:-3.8,a:0},{k:"poplar",x:-1.45,z:-3.2,a:0}],gates:[{s:15.8,x:1.8,z:-.55}],t0:.8833333333333333},{c:3,path:[[3,5.2],[3,2.7],[-2.15,2.7],[-2.15,-1.65],[3,-1.65],[3,-4.2]],props:[{k:"block",x:5.85,z:3.65,a:0},{k:"tower",x:4.25,z:-.65,a:0},{k:"board",x:2.75,z:.8,a:-.05},{k:"tower",x:5.75,z:-4.5,a:0},{k:"poplar",x:.95,z:5.6,a:0},{k:"tower",x:-.6,z:-3.65,a:0},{k:"tower",x:.85,z:-5.6,a:0},{k:"poplar",x:-5.3,z:1.65,a:0},{k:"tree",x:-.6,z:1.05,a:0},{k:"board",x:-2.9,z:-2.8,a:0}],gates:[{s:10,x:-.65,z:-.5}],t0:.4},{c:0,path:[[3.25,5.2],[3.25,3.3],[-3.25,3.3],[-3.25,.85],[2.85,.85],[2.85,-2.25],[-3.15,-2.25],[-3.15,-4.2]],props:[{k:"parasol",x:2.85,z:-3.3,a:0},{k:"shop",x:-5.9,z:2.7,a:0},{k:"parasol",x:-5.8,z:-5.75,a:0},{k:"parasol",x:5.95,z:-3.7,a:0},{k:"tall",x:-5.95,z:-1.45,a:0},{k:"poplar",x:4.45,z:1.55,a:0},{k:"parasol",x:4,z:-2.8,a:0},{k:"parasol",x:3.9,z:-.6,a:0},{k:"balloon",x:5.9,z:-2.15,x2:-1.05,z2:-.5},{k:"tall",x:-.15,z:-5.5,a:0}],gates:[{s:7,x:-1.4,z:5},{s:21.6,x:-1.6,z:-3.65}],t0:.3333333333333333},{c:1,path:[[3.45,5.2],[3.45,4],[-2.8,4],[-2.8,-.1],[2.6,-.1],[2.6,-2.8],[-2.7,-2.8],[-2.7,-4.2]],props:[{k:"parasol",x:-.9,z:1.25,a:0},{k:"slide",x:5.3,z:4.5,a:0},{k:"palm",x:-3.65,z:-2.6,a:0},{k:"water",x:-4.7,z:-.3,a:0},{k:"parasol",x:.1,z:2.95,a:0},{k:"palm",x:4.1,z:2.05,a:0},{k:"balloon",x:2.7,z:-7,x2:-5.15,z2:-5.85}],gates:[{s:12.2,x:-.6,z:-1.1}],t0:.9},{c:2,path:[[-3.95,5.2],[-3.95,3.9],[2.1,3.9],[2.1,-.1],[-3.45,-.1],[-3.45,-2.7],[3,-2.7],[3,-4.2]],props:[{k:"water",x:3.2,z:4.7,a:0},{k:"silo",x:-3.25,z:-4.6,a:0},{k:"mill",x:-4.1,z:2.4,a:0},{k:"poplar",x:-1.05,z:1.25,a:0},{k:"balloon",x:2.45,z:-5.1,x2:-3.1,z2:-3.95},{k:"silo",x:-.2,z:-4.55,a:0},{k:"crane",x:-5,z:-2.7,a:2.05,w:-2}],gates:[{s:19.2,x:-1,z:-1.45},{s:12.4,x:1.9,z:-1.4}],t0:.21666666666666667},{c:0,path:[[-2.75,5.2],[-2.75,2.35],[1.95,2.35],[1.95,-2.45],[-2.7,-2.45],[-2.7,-4.2]],props:[{k:"tree",x:4.75,z:.05,a:0},{k:"poplar",x:-2.9,z:1.3,a:0},{k:"parasol",x:-1,z:-3.7,a:0},{k:"stall",x:-5.15,z:-5.1,a:0},{k:"poplar",x:.45,z:-1.2,a:0},{k:"tree",x:-1.35,z:.8,a:0}],gates:[],t0:.5},{c:1,path:[[3.4,5.2],[3.4,2.35],[-3,2.35],[-3,-2.35],[2.65,-2.35],[2.65,-4.2]],props:[{k:"hut",x:4.6,z:-.6,a:0},{k:"palm",x:5.15,z:-2.5,a:0},{k:"parasol",x:-1.8,z:.2,a:0},{k:"slide",x:.4,z:-.4,a:0},{k:"palm",x:1.35,z:1.05,a:0},{k:"parasol",x:4.65,z:3.25,a:0},{k:"tower",x:-3.95,z:-3.35,a:0},{k:"palm",x:-1.3,z:-5.7,a:0},{k:"palm",x:-3.05,z:-5.45,a:0}],gates:[{s:14.8,x:-2,z:-1.45}],t0:.7666666666666667},{c:2,path:[[3.75,5.2],[3.75,3.15],[-2.5,3.15],[-2.5,-1.9],[3.5,-1.9],[3.5,-4.2]],props:[{k:"hay",x:6.15,z:1.55,a:0},{k:"poplar",x:.9,z:1.55,a:0},{k:"mill",x:.55,z:-3.55,a:0},{k:"silo",x:-4.85,z:.2,a:0},{k:"water",x:-4.1,z:-2.3,a:0},{k:"poplar",x:-2.95,z:-3.75,a:0},{k:"poplar",x:-1.2,z:.95,a:0},{k:"hay",x:-1.1,z:-4.4,a:0},{k:"poplar",x:-4.1,z:2.5,a:0},{k:"silo",x:.35,z:-5.75,a:0}],gates:[{s:8.8,x:-2.85,z:4.1}],t0:.8},{c:3,path:[[-3.75,5.2],[-3.75,2.35],[2.8,2.35],[2.8,-1.8],[-2.45,-1.8],[-2.45,-4.2]],props:[{k:"stall",x:1,z:-6.1,a:.5},{k:"poplar",x:2.4,z:-5.15,a:0},{k:"board",x:-.7,z:-3.65,a:0},{k:"tower",x:-5.35,z:2.65,a:0},{k:"tower",x:-3.85,z:.15,a:0},{k:"board",x:4.7,z:2.85,a:0},{k:"stall",x:.2,z:.05,a:.5},{k:"poplar",x:-1.35,z:1.15,a:0},{k:"tower",x:1.6,z:-3.5,a:0},{k:"poplar",x:-3.45,z:-6.2,a:0},{k:"stall",x:3.1,z:4.65,a:0},{k:"tree",x:5.25,z:-1.5,a:0}],gates:[{s:6.8,x:.8,z:3.9}],t0:.5666666666666667},{c:0,path:[[2.6,5.2],[2.6,3.35],[-2.75,3.35],[-2.75,.5],[3.15,.5],[3.15,-2.3],[-3,-2.3],[-3,-4.2]],props:[{k:"parasol",x:3.9,z:2.35,a:0},{k:"tree",x:5.2,z:2.75,a:0},{k:"parasol",x:-1.35,z:-3.65,a:0},{k:"poplar",x:-4,z:-.4,a:0},{k:"parasol",x:-1.1,z:1.6,a:0},{k:"parasol",x:4.35,z:-4.25,a:0},{k:"poplar",x:.95,z:1.75,a:0},{k:"poplar",x:.7,z:-4,a:0},{k:"balloon",x:3.25,z:-4.15,x2:-2.75,z2:-5.35}],gates:[{s:18,x:2.55,z:-3.4},{s:7.6,x:-4.6,z:1.3}],t0:.7333333333333333},{c:1,path:[[-3.15,5.2],[-3.15,3.1],[2.6,3.1],[2.6,.8],[-3.25,.8],[-3.25,-2.75],[3.45,-2.75],[3.45,-4.2]],props:[{k:"parasol",x:.4,z:-.3,a:0},{k:"parasol",x:-2.25,z:-4.45,a:0},{k:"palm",x:-5.45,z:1.65,a:0},{k:"tower",x:-.75,z:-4.45,a:0},{k:"tower",x:4.1,z:1.2,a:0},{k:"balloon",x:-.45,z:-1.05,x2:-3.85,z2:-1.7},{k:"parasol",x:.7,z:-5.3,a:0}],gates:[{s:12,x:1.15,z:1.6}],t0:.4666666666666667},{c:2,path:[[2.7,5.2],[2.7,3.4],[-3.45,3.4],[-3.45,1.05],[1.85,1.05],[1.85,-3.2],[-2.45,-3.2],[-2.45,-4.2]],props:[{k:"poplar",x:5.8,z:-4.65,a:0},{k:"crane",x:3.35,z:-3.75,a:.4,w:1.65},{k:"tree",x:-.05,z:-1,a:0},{k:"water",x:4.25,z:-1.7,a:0},{k:"silo",x:3.85,z:-6.3,a:0},{k:"poplar",x:4.15,z:1.4,a:0},{k:"crane",x:-1.8,z:-.5,a:2.4,w:-2.6}],gates:[{s:15.6,x:2.75,z:-1.6},{s:18.2,x:1.45,z:-4.15}],t0:.7833333333333333},{c:0,path:[[3,5.2],[3,3],[-2.05,3],[-2.05,-2.45],[3.2,-2.45],[3.2,-4.2]],props:[{k:"house",x:2,z:.7,a:0},{k:"poplar",x:4.35,z:1.8,a:0},{k:"poplar",x:1.1,z:-3.8,a:0},{k:"tree",x:0,z:-.6,a:0},{k:"parasol",x:-5.15,z:3.05,a:0},{k:"poplar",x:-4.05,z:-3.35,a:0},{k:"poplar",x:5.9,z:2.55,a:0}],gates:[],t0:.3},{c:1,path:[[3.35,5.2],[3.35,2.4],[-3.1,2.4],[-3.1,-2.25],[3.65,-2.25],[3.65,-4.2]],props:[{k:"hut",x:1.8,z:.7,a:0},{k:"parasol",x:-4.25,z:3.3,a:0},{k:"tower",x:-.75,z:-.25,a:0},{k:"palm",x:.2,z:-5.55,a:0},{k:"parasol",x:2.4,z:-5.8,a:0},{k:"tower",x:.25,z:-3.8,a:0},{k:"palm",x:-4.25,z:-3.35,a:0},{k:"hut",x:-6.2,z:2.2,a:-.2},{k:"hut",x:5.35,z:2.85,a:0}],gates:[{s:11.6,x:-4.65,z:.25}],t0:.8},{c:2,path:[[-3.4,5.2],[-3.4,3.35],[3.5,3.35],[3.5,-1.6],[-1.8,-1.6],[-1.8,-4.2]],props:[{k:"silo",x:2.35,z:-3.45,a:0},{k:"poplar",x:-1.1,z:5.75,a:0},{k:"hay",x:4.3,z:5.35,a:.35},{k:"poplar",x:-3.15,z:-.7,a:0},{k:"silo",x:5.15,z:.45,a:0},{k:"poplar",x:.8,z:1.6,a:0},{k:"silo",x:6.2,z:-2.9,a:0},{k:"poplar",x:4.25,z:-2.75,a:0},{k:"silo",x:2.85,z:-5.55,a:0}],gates:[{s:11.8,x:4.5,z:-.95}],t0:.11666666666666667},{c:3,path:[[-3.5,5.2],[-3.5,2.35],[2.7,2.35],[2.7,-1.9],[-2.9,-1.9],[-2.9,-4.2]],props:[{k:"tree",x:2.15,z:-4.3,a:0},{k:"tower",x:6.05,z:.25,a:0},{k:"poplar",x:.95,z:.95,a:0},{k:"tower",x:-5.35,z:-4.4,a:0},{k:"poplar",x:-.85,z:1.05,a:0},{k:"board",x:-1.2,z:4.15,a:0},{k:"tower",x:-5.35,z:-2.2,a:0},{k:"poplar",x:.65,z:-5.3,a:0},{k:"tower",x:3.7,z:-3.3,a:0}],gates:[{s:10.4,x:4.4,z:.55}],t0:.2},{c:0,path:[[-2.6,5.2],[-2.6,3.95],[2.5,3.95],[2.5,.4],[-1.9,.4],[-1.9,-2.5],[2.2,-2.5],[2.2,-4.2]],props:[{k:"poplar",x:-.15,z:-3.85,a:0},{k:"poplar",x:-3.8,z:-2.6,a:0},{k:"stall",x:-2.35,z:-4,a:0},{k:"tree",x:4,z:-2.1,a:0},{k:"parasol",x:1.1,z:2.8,a:0},{k:"tree",x:5.3,z:-4.2,a:0},{k:"poplar",x:-.85,z:-5.45,a:0},{k:"tree",x:-4.75,z:.4,a:0},{k:"tree",x:-3.45,z:2.1,a:0},{k:"balloon",x:7.4,z:.25,x2:-2.7,z2:-1.75},{k:"tree",x:4.45,z:2.7,a:0},{k:"poplar",x:4.65,z:.2,a:0}],gates:[{s:8.6,x:2.45,z:-.25},{s:18,x:.15,z:-.95}],t0:.05},{c:1,path:[[3.05,5.2],[3.05,3.5],[-2.2,3.5],[-2.2,.25],[3.75,.25],[3.75,-2.3],[-3.85,-2.3],[-3.85,-4.2]],props:[{k:"parasol",x:4.7,z:2.6,a:0},{k:"palm",x:-1.85,z:-5.5,a:0},{k:"parasol",x:.15,z:-.8,a:0},{k:"hut",x:-4.6,z:-.2,a:0},{k:"tower",x:4.9,z:-3.85,a:0},{k:"palm",x:-1.55,z:-3.4,a:0},{k:"balloon",x:4.8,z:-.65,x2:.1,z2:-.65},{k:"parasol",x:-.2,z:-3.6,a:0},{k:"parasol",x:5.9,z:2.9,a:0},{k:"parasol",x:1.7,z:-3.7,a:0}],gates:[{s:13.4,x:2.4,z:1.35}],t0:.45},{c:2,path:[[-4,5.2],[-4,3.05],[3.4,3.05],[3.4,.55],[-3.05,.55],[-3.05,-2.4],[3.15,-2.4],[3.15,-4.2]],props:[{k:"poplar",x:-1.8,z:-1.2,a:0},{k:"poplar",x:-5.15,z:-3.85,a:0},{k:"water",x:-1.9,z:-5.1,a:0},{k:"poplar",x:-4.95,z:-1.55,a:0},{k:"balloon",x:1.85,z:-1.05,x2:-4.45,z2:-.85},{k:"silo",x:-5.75,z:2.75,a:0},{k:"silo",x:5.45,z:-3.8,a:0},{k:"hay",x:.4,z:-4.65,a:0},{k:"silo",x:5.85,z:4.45,a:0},{k:"silo",x:-4.6,z:-5.85,a:0}],gates:[{s:14.4,x:.65,z:-.45},{s:22.4,x:.65,z:-1.1}],t0:.25},{c:0,path:[[-2.95,5.2],[-2.95,2.9],[2.2,2.9],[2.2,-1.45],[-1.95,-1.45],[-1.95,-4.2]],props:[{k:"tree",x:2.55,z:-3.95,a:0},{k:"poplar",x:3.55,z:-.5,a:0},{k:"tall",x:-.35,z:.7,a:0},{k:"tree",x:3.45,z:-2.4,a:0},{k:"tree",x:.45,z:-5.2,a:0},{k:"house",x:-5.55,z:-5.5,a:0},{k:"parasol",x:-.7,z:-3.35,a:0}],gates:[],t0:.16666666666666666},{c:1,path:[[-2.6,5.2],[-2.6,2.85],[3.3,2.85],[3.3,-1.75],[-3.95,-1.75],[-3.95,-4.2]],props:[{k:"palm",x:4.95,z:-4.85,a:0},{k:"water",x:-6.2,z:-4.85,a:0},{k:"tower",x:1.65,z:-.15,a:0},{k:"tower",x:-1.5,z:-3.45,a:0},{k:"parasol",x:.2,z:-3.65,a:0}],gates:[{s:10.8,x:5.1,z:-1.45}],t0:.18333333333333332},{c:2,path:[[3.8,5.2],[3.8,3.05],[-2.45,3.05],[-2.45,-2.3],[1.95,-2.3],[1.95,-4.2]],props:[{k:"poplar",x:-4.1,z:-2.8,a:0},{k:"water",x:0,z:1.4,a:0},{k:"water",x:-4.3,z:-.55,a:0},{k:"poplar",x:-6.2,z:-4.25,a:0},{k:"poplar",x:.1,z:-3.7,a:0},{k:"tree",x:-3.15,z:-4.1,a:0},{k:"mill",x:5.45,z:3.75,a:0},{k:"water",x:3.1,z:.3,a:0},{k:"poplar",x:4.85,z:-6.05,a:0}],gates:[{s:12.6,x:-.65,z:-.75}],t0:.9},{c:3,path:[[-3.9,5.2],[-3.9,3.25],[3.6,3.25],[3.6,-1.65],[-2.95,-1.65],[-2.95,-4.2]],props:[{k:"tower",x:-6.15,z:2.1,a:0},{k:"block",x:1.85,z:-4,a:0},{k:"poplar",x:4.55,z:-1.85,a:0},{k:"tower",x:-5.15,z:-1.35,a:0},{k:"tower",x:2.1,z:.55,a:0},{k:"poplar",x:-.7,z:-4,a:0},{k:"tree",x:-3.6,z:1.45,a:0},{k:"poplar",x:1.05,z:1.75,a:0},{k:"tower",x:5.35,z:5.75,a:0},{k:"stall",x:-.85,z:.4,a:0},{k:"poplar",x:-.5,z:-6.05,a:0},{k:"tower",x:-5.4,z:-4,a:0}],gates:[{s:6.4,x:-.45,z:5}],t0:.8333333333333334},{c:0,path:[[-2.85,5.2],[-2.85,3.75],[3.8,3.75],[3.8,.85],[-2.7,.85],[-2.7,-2.55],[2.8,-2.55],[2.8,-4.2]],props:[{k:"balloon",x:3.45,z:-5,x2:-4.95,z2:-2.95},{k:"tree",x:-.25,z:-4.2,a:0},{k:"tall",x:-4.75,z:1.05,a:0},{k:"parasol",x:.35,z:1.9,a:0}],gates:[{s:14.2,x:-1.15,z:-.25},{s:20.2,x:-1.8,z:-3.9}],t0:.8},{c:1,path:[[2.7,5.2],[2.7,3.1],[-2.15,3.1],[-2.15,.1],[2.4,.1],[2.4,-2.8],[-2.25,-2.8],[-2.25,-4.2]],props:[{k:"palm",x:1.3,z:-5.45,a:0},{k:"tower",x:-3.7,z:.8,a:0},{k:"tower",x:5.1,z:-3.65,a:0},{k:"slide",x:-3.35,z:-1.7,a:0},{k:"hut",x:2.9,z:-4.1,a:.3},{k:"balloon",x:1.85,z:-1.1,x2:-4.05,z2:-1.65}],gates:[{s:16.6,x:3.25,z:-2.3}],t0:.8166666666666667},{c:2,path:[[-3.4,5.2],[-3.4,3.7],[2.8,3.7],[2.8,.4],[-3.9,.4],[-3.9,-2.3],[2.65,-2.3],[2.65,-4.2]],props:[{k:"poplar",x:.2,z:2.15,a:0},{k:"silo",x:-5.1,z:1.3,a:0},{k:"mill",x:-.05,z:-4.15,a:0},{k:"silo",x:4.85,z:.5,a:0},{k:"poplar",x:1.05,z:-1.1,a:0},{k:"crane",x:4.3,z:-2.5,a:1.65,w:2.1},{k:"tree",x:-5.35,z:5.05,a:0},{k:"mill",x:-5.65,z:-1.95,a:0},{k:"crane",x:5.1,z:-5.8,a:-2.55,w:-3}],gates:[{s:20.8,x:-1.05,z:-.7},{s:11.8,x:-.05,z:-1.1}],t0:.1},{c:0,path:[[3.15,5.2],[3.15,2.25],[-3.05,2.25],[-3.05,-2.3],[2.3,-2.3],[2.3,-4.2]],props:[{k:"stall",x:-.75,z:-.3,a:0},{k:"poplar",x:-2.55,z:5.25,a:0},{k:"tree",x:3.95,z:-.25,a:0},{k:"poplar",x:6,z:1.45,a:0},{k:"parasol",x:4.1,z:2.25,a:0},{k:"parasol",x:1.2,z:.35,a:0},{k:"shop",x:-4.65,z:-4.4,a:0},{k:"parasol",x:-4.05,z:-1.4,a:0},{k:"poplar",x:.3,z:-3.5,a:0}],gates:[],t0:.2833333333333333},{c:1,path:[[-3.95,5.2],[-3.95,3.35],[2.05,3.35],[2.05,-1.55],[-3.5,-1.55],[-3.5,-4.2]],props:[{k:"tower",x:-5.4,z:-3.5,a:0},{k:"parasol",x:-1.4,z:.85,a:0},{k:"parasol",x:-.55,z:-2.7,a:0},{k:"tower",x:-6.2,z:-5.65,a:0},{k:"water",x:.55,z:-6.05,a:0},{k:"tower",x:-5.85,z:1.75,a:0},{k:"parasol",x:-4.4,z:2,a:0},{k:"water",x:-4.85,z:-.65,a:0},{k:"hut",x:-1.65,z:5.6,a:.2},{k:"hut",x:-1.15,z:-5.25,a:0},{k:"parasol",x:-.4,z:-4,a:0}],gates:[{s:15.2,x:.45,z:-2.75}],t0:.7833333333333333},{c:2,path:[[3.3,5.2],[3.3,3.3],[-1.9,3.3],[-1.9,-2.4],[3.95,-2.4],[3.95,-4.2]],props:[{k:"tree",x:0,z:-.8,a:0},{k:"poplar",x:4.7,z:.35,a:0},{k:"tree",x:.65,z:.85,a:0},{k:"poplar",x:-1.25,z:-3.75,a:0},{k:"water",x:1.35,z:-4.9,a:0},{k:"poplar",x:-4.1,z:.4,a:0},{k:"poplar",x:3.5,z:2.2,a:0},{k:"mill",x:-4.1,z:-3.85,a:0}],gates:[{s:11.4,x:-3.45,z:-.7}],t0:.4166666666666667},{c:3,path:[[3.6,5.2],[3.6,2.8],[-2.9,2.8],[-2.9,-1.6],[2.7,-1.6],[2.7,-4.2]],props:[{k:"block",x:-5.1,z:-2.45,a:0},{k:"poplar",x:-.35,z:1.5,a:0},{k:"poplar",x:5.35,z:1.3,a:0},{k:"poplar",x:-2.8,z:-2.8,a:0},{k:"board",x:0,z:-4.5,a:0},{k:"tower",x:-2.9,z:-4.55,a:0}],gates:[{s:12,x:-1.75,z:.85}],t0:.8666666666666667},{c:0,path:[[-2.8,5.2],[-2.8,3.2],[2.7,3.2],[2.7,.55],[-1.8,.55],[-1.8,-2.1],[1.95,-2.1],[1.95,-4.2]],props:[{k:"tree",x:-5.1,z:4.85,a:0},{k:"tree",x:-1.9,z:-3.55,a:0},{k:"parasol",x:-4.7,z:1.2,a:0},{k:"stall",x:4.7,z:2.9,a:.4},{k:"tall",x:4.9,z:-4.05,a:0},{k:"tree",x:-4.1,z:2.55,a:0},{k:"poplar",x:.65,z:-.85,a:0},{k:"tree",x:-1.35,z:-5.4,a:0},{k:"crane",x:-4.7,z:-1.8,a:-.8,w:1.9}],gates:[{s:17.2,x:.35,z:-2.95},{s:12.2,x:-.55,z:1.95}],t0:.7},{c:1,path:[[3.25,5.2],[3.25,3.55],[-3,3.55],[-3,.1],[3.4,.1],[3.4,-2.25],[-2.4,-2.25],[-2.4,-4.2]],props:[{k:"parasol",x:-.15,z:2.5,a:0},{k:"tower",x:-.6,z:-3.8,a:0},{k:"hut",x:3.15,z:-3.95,a:-.35},{k:"palm",x:1.3,z:-4.25,a:0},{k:"water",x:-4.75,z:2.55,a:0},{k:"tower",x:-5,z:-4.35,a:0},{k:"parasol",x:-3.7,z:-3.6,a:0},{k:"parasol",x:5,z:-.8,a:0},{k:"tower",x:-3.65,z:-1.7,a:0},{k:"crane",x:5.1,z:.75,a:-2,w:2.7}],gates:[{s:13.6,x:1.3,z:1}],t0:.95},{c:2,path:[[-3.75,5.2],[-3.75,3.05],[2.8,3.05],[2.8,.4],[-2.05,.4],[-2.05,-2.85],[2.5,-2.85],[2.5,-4.2]],props:[{k:"tree",x:3.4,z:-1.35,a:0},{k:"poplar",x:-2.8,z:1.75,a:0},{k:"poplar",x:.65,z:-1.15,a:0},{k:"balloon",x:3.8,z:-6.6,x2:-3.75,z2:-6.35},{k:"balloon",x:3.95,z:-1.65,x2:-.05,z2:-1.9},{k:"hay",x:-1.75,z:-4.3,a:0}],gates:[{s:13.2,x:-1,z:-.45},{s:7,x:1.15,z:4.4}],t0:.35},{c:0,path:[[3.4,5.2],[3.4,3.15],[-3.5,3.15],[-3.5,-2.25],[3.85,-2.25],[3.85,-4.2]],props:[{k:"parasol",x:0,z:-3.3,a:0},{k:"house",x:-.95,z:.85,a:0},{k:"tall",x:2.2,z:1,a:0},{k:"tree",x:-5.9,z:-2.65,a:0},{k:"shop",x:-2,z:-4.65,a:0},{k:"poplar",x:-4.9,z:-3.8,a:0},{k:"tree",x:.85,z:-5.4,a:0},{k:"poplar",x:-5.15,z:-.45,a:0}],gates:[],t0:.7333333333333333},{c:1,path:[[3.1,5.2],[3.1,2.85],[-2.65,2.85],[-2.65,-2],[1.85,-2],[1.85,-4.2]],props:[{k:"hut",x:-.7,z:1.15,a:0},{k:"tower",x:-5.5,z:-4.65,a:0},{k:"water",x:-5.55,z:-1.35,a:0},{k:"palm",x:.8,z:1.3,a:0},{k:"hut",x:-2.8,z:-3.35,a:0},{k:"water",x:-6.2,z:2,a:0},{k:"tower",x:5.75,z:-4.5,a:0},{k:"parasol",x:-1.25,z:-3.7,a:0},{k:"water",x:-4,z:4.55,a:0},{k:"parasol",x:4.4,z:2.7,a:0},{k:"tower",x:4.05,z:-5.2,a:0},{k:"hut",x:4.6,z:-1.3,a:-.2}],gates:[{s:6.4,x:-.35,z:4}],t0:.8333333333333334},{c:2,path:[[3.4,5.2],[3.4,3.2],[-2.8,3.2],[-2.8,-1.3],[2.05,-1.3],[2.05,-4.2]],props:[{k:"silo",x:-.75,z:1.6,a:0},{k:"water",x:-5.95,z:-2.35,a:0},{k:"silo",x:-5.65,z:0,a:0},{k:"hay",x:-3.6,z:-2.35,a:0},{k:"silo",x:5.45,z:.85,a:0},{k:"silo",x:-2.95,z:-5.05,a:0},{k:"water",x:-.1,z:-4.55,a:0}],gates:[{s:8,x:-1.45,z:4}],t0:.9166666666666666},{c:3,path:[[-2.85,5.2],[-2.85,3.15],[2.8,3.15],[2.8,-2.05],[-1.95,-2.05],[-1.95,-4.2]],props:[{k:"poplar",x:-4.7,z:1.6,a:0},{k:"tree",x:-.7,z:.7,a:0},{k:"tower",x:1.2,z:-3.75,a:0},{k:"board",x:-3.1,z:1.2,a:.3},{k:"poplar",x:-.55,z:-3.4,a:0},{k:"tree",x:5,z:-5,a:0},{k:"poplar",x:1.55,z:.4,a:0},{k:"board",x:-1.05,z:5.85,a:0},{k:"tower",x:5.75,z:1.15,a:0},{k:"poplar",x:5.35,z:-1.95,a:0}],gates:[{s:10.2,x:3.6,z:.9}],t0:.7333333333333333},{c:0,path:[[3.4,5.2],[3.4,3.8],[-2.7,3.8],[-2.7,.95],[2.15,.95],[2.15,-2.9],[-3.6,-2.9],[-3.6,-4.2]],props:[{k:"poplar",x:5.5,z:.5,a:0},{k:"parasol",x:3.1,z:-4.9,a:0},{k:"parasol",x:.55,z:-.25,a:0},{k:"poplar",x:-1.5,z:-.35,a:0},{k:"tree",x:4.65,z:-3.35,a:0},{k:"poplar",x:4.15,z:-1.55,a:0},{k:"house",x:.75,z:-6.05,a:0},{k:"balloon",x:2.1,z:-1.2,x2:-3.2,z2:-1.75}],gates:[{s:6.2,x:.1,z:3},{s:15.4,x:3.1,z:.65}],t0:.8166666666666667},{c:1,path:[[-3.3,5.2],[-3.3,4],[1.95,4],[1.95,.9],[-3.85,.9],[-3.85,-2.2],[1.9,-2.2],[1.9,-4.2]],props:[{k:"crane",x:-.1,z:-.65,a:-1.85,w:-2.7},{k:"tower",x:-5.2,z:-3.25,a:0},{k:"board",x:.15,z:-6.15,a:.1},{k:"water",x:-5.5,z:3.15,a:0},{k:"hut",x:-5.25,z:1.3,a:0},{k:"tower",x:-1.9,z:-6.35,a:0},{k:"slide",x:5.8,z:-.55,a:0},{k:"tower",x:-2.4,z:-4.15,a:0}],gates:[{s:7.8,x:3.6,z:2.2}],t0:.4666666666666667},{c:2,path:[[3.6,5.2],[3.6,3.5],[-2.45,3.5],[-2.45,1],[3.85,1],[3.85,-2.4],[-2.75,-2.4],[-2.75,-4.2]],props:[{k:"water",x:-5.2,z:-1.95,a:0},{k:"poplar",x:1.8,z:-5.55,a:0},{k:"crane",x:3,z:-4.15,a:-.4,w:-2.25},{k:"silo",x:5.25,z:4.05,a:0},{k:"mill",x:6.1,z:.65,a:0},{k:"balloon",x:5.9,z:-2.7,x2:-1.95,z2:-3.5}],gates:[{s:14,x:1.75,z:2.35},{s:8,x:-3.2,z:1.3}],t0:.5333333333333333},{c:0,path:[[3.4,5.2],[3.4,3.15],[-3.25,3.15],[-3.25,-1.4],[3.7,-1.4],[3.7,-4.2]],props:[{k:"tall",x:-4.25,z:-5.55,a:0},{k:"house",x:-1,z:-3.7,a:0},{k:"poplar",x:-4.85,z:.85,a:0},{k:"parasol",x:.9,z:1.1,a:0},{k:"poplar",x:-3.8,z:-2.95,a:0},{k:"poplar",x:2.45,z:1.85,a:0},{k:"poplar",x:2.25,z:-2.75,a:0},{k:"parasol",x:-1.4,z:1,a:0},{k:"poplar",x:1.95,z:-4.8,a:0},{k:"parasol",x:-4.8,z:-1.2,a:0}],gates:[],t0:.6666666666666666},{c:1,path:[[2.8,5.2],[2.8,2.5],[-3.2,2.5],[-3.2,-1.45],[2.25,-1.45],[2.25,-4.2]],props:[{k:"tower",x:3.75,z:-.8,a:0},{k:"slide",x:4.45,z:2.4,a:0},{k:"board",x:-1.7,z:.65,a:0},{k:"tower",x:-1.7,z:-4.65,a:0},{k:"parasol",x:-4.2,z:-.7,a:0},{k:"hut",x:.5,z:-3.7,a:0}],gates:[{s:16.4,x:2.3,z:-.6}],t0:.35},{c:2,path:[[-3.75,5.2],[-3.75,2.95],[1.95,2.95],[1.95,-2],[-2.45,-2],[-2.45,-4.2]],props:[{k:"silo",x:4.2,z:.15,a:0},{k:"silo",x:-.3,z:-4.1,a:0},{k:"silo",x:2.7,z:-4.4,a:0},{k:"silo",x:-1.25,z:1.35,a:0},{k:"water",x:3.6,z:-1.95,a:0}],gates:[{s:15,x:-.7,z:-.75}],t0:.18333333333333332},{c:3,path:[[2.85,5.2],[2.85,3.35],[-2.25,3.35],[-2.25,-1.85],[3.9,-1.85],[3.9,-4.2]],props:[{k:"poplar",x:4.3,z:3.55,a:0},{k:"stall",x:-.2,z:.4,a:0},{k:"tower",x:2.6,z:.65,a:0},{k:"tower",x:1.65,z:-3.35,a:0}],gates:[{s:6,x:-1.1,z:2.35}],t0:.4666666666666667},{c:0,path:[[3.55,5.2],[3.55,3.6],[-2.25,3.6],[-2.25,.65],[2.25,.65],[2.25,-3.1],[-2.85,-3.1],[-2.85,-4.2]],props:[{k:"poplar",x:-1.05,z:-5.35,a:0},{k:"parasol",x:.45,z:-1.95,a:0},{k:"poplar",x:4,z:2.55,a:0},{k:"poplar",x:1.5,z:1.95,a:0},{k:"parasol",x:1.45,z:-4.35,a:0},{k:"stall",x:-.05,z:5.9,a:0},{k:"parasol",x:-.05,z:-1.15,a:0},{k:"tree",x:2.9,z:-6.35,a:0},{k:"tree",x:5.75,z:3.9,a:0},{k:"balloon",x:2,z:-2.8,x2:-5.35,z2:-2.45}],gates:[{s:17.6,x:2.6,z:-4.9},{s:10.4,x:-2.15,z:-.15}],t0:.7833333333333333},{c:1,path:[[3.9,5.2],[3.9,3.4],[-2.1,3.4],[-2.1,.05],[2.6,.05],[2.6,-2.75],[-2.3,-2.75],[-2.3,-4.2]],props:[{k:"crane",x:4.5,z:-2.75,a:-1.35,w:1.65},{k:"water",x:4.3,z:-.3,a:0},{k:"parasol",x:-3.2,z:5.1,a:0},{k:"parasol",x:5.5,z:1.6,a:0},{k:"parasol",x:-.6,z:-.95,a:0},{k:"tower",x:1.65,z:-5.7,a:0},{k:"palm",x:3.35,z:-4.1,a:0},{k:"parasol",x:3.4,z:-5.35,a:0},{k:"slide",x:5.45,z:-4.7,a:0}],gates:[{s:12,x:.25,z:-1.25}],t0:.3},{c:2,path:[[-2.9,5.2],[-2.9,4.1],[3.15,4.1],[3.15,.75],[-2.15,.75],[-2.15,-3.15],[3.45,-3.15],[3.45,-4.2]],props:[{k:"poplar",x:1.7,z:-1.6,a:0},{k:"poplar",x:5.5,z:-1.65,a:0},{k:"silo",x:-5.95,z:2.15,a:0},{k:"silo",x:.5,z:-5.7,a:0},{k:"poplar",x:3.85,z:-.15,a:0},{k:"crane",x:3.4,z:-1.6,a:-1.55,w:2.15},{k:"balloon",x:2.95,z:-5,x2:-2.15,z2:-3.8},{k:"silo",x:-3.5,z:1.45,a:0}],gates:[{s:20.4,x:.55,z:-1.4},{s:13.2,x:-1.95,z:2}],t0:.1},{c:0,path:[[2.9,5.2],[2.9,2.3],[-3.95,2.3],[-3.95,-2.1],[3.85,-2.1],[3.85,-4.2]],props:[{k:"poplar",x:-5.25,z:-3.4,a:0},{k:"parasol",x:3,z:1,a:0},{k:"tree",x:-3.6,z:-5.85,a:0},{k:"tree",x:4.7,z:1.45,a:0},{k:"poplar",x:4.4,z:3.55,a:0},{k:"tree",x:.6,z:.4,a:0},{k:"stall",x:1.35,z:-4.75,a:0},{k:"poplar",x:-3.4,z:-4.2,a:0},{k:"parasol",x:6.15,z:.5,a:0},{k:"parasol",x:-1.2,z:-.75,a:0},{k:"poplar",x:0,z:-3.6,a:0}],gates:[],t0:.1},{c:1,path:[[3.15,5.2],[3.15,2.95],[-2.05,2.95],[-2.05,-1.3],[2.7,-1.3],[2.7,-4.2]],props:[{k:"hut",x:.85,z:1.2,a:0},{k:"parasol",x:-3.4,z:-.05,a:0},{k:"tower",x:-.95,z:-4.45,a:0},{k:"water",x:-.5,z:-6.4,a:0},{k:"palm",x:4.4,z:1,a:0},{k:"parasol",x:1.2,z:-4.4,a:0},{k:"parasol",x:2.35,z:1.75,a:0},{k:"palm",x:6.2,z:-3.5,a:0},{k:"tower",x:-2.35,z:-2.7,a:0}],gates:[{s:11.6,x:-.6,z:.25}],t0:.35},{c:2,path:[[-3.85,5.2],[-3.85,3.05],[3.15,3.05],[3.15,-1.75],[-3.75,-1.75],[-3.75,-4.2]],props:[{k:"poplar",x:-1.4,z:0,a:0},{k:"hay",x:-1.75,z:5.05,a:.25},{k:"silo",x:-5.25,z:1.95,a:0},{k:"silo",x:-1.4,z:-5.7,a:0},{k:"poplar",x:-2.6,z:1.4,a:0},{k:"tree",x:3.15,z:-5.25,a:0},{k:"hay",x:1.2,z:0,a:.3},{k:"poplar",x:-1.2,z:-3.2,a:0},{k:"water",x:-5.95,z:-4.4,a:0}],gates:[{s:18.8,x:-3.95,z:-.95}],t0:.36666666666666664},{c:3,path:[[-3.35,5.2],[-3.35,3.05],[3.5,3.05],[3.5,-2.35],[-3.6,-2.35],[-3.6,-4.2]],props:[{k:"poplar",x:-1.7,z:-3.65,a:0},{k:"poplar",x:-.05,z:-3.6,a:0},{k:"poplar",x:1.7,z:-.85,a:0},{k:"block",x:-6.2,z:-3.8,a:0},{k:"tower",x:1.9,z:1.4,a:0}],gates:[{s:16.2,x:-.05,z:-1.15}],t0:.06666666666666667},{c:0,path:[[3.15,5.2],[3.15,3.95],[-2.5,3.95],[-2.5,.85],[3.65,.85],[3.65,-3.05],[-1.8,-3.05],[-1.8,-4.2]],props:[{k:"parasol",x:-4.9,z:-.75,a:0},{k:"poplar",x:.3,z:2.25,a:0},{k:"parasol",x:5.65,z:-1.55,a:0},{k:"poplar",x:1.85,z:-4.5,a:0},{k:"parasol",x:-3.5,z:1.75,a:0},{k:"poplar",x:4,z:-4.9,a:0},{k:"parasol",x:4.45,z:-3.2,a:0},{k:"balloon",x:7,z:-2.75,x2:-1.35,z2:-3},{k:"parasol",x:-.55,z:-.65,a:0},{k:"parasol",x:1.1,z:-5.8,a:0}],gates:[{s:19.8,x:1.5,z:-1.55},{s:14.8,x:4.3,z:1.2}],t0:.8666666666666667},{c:1,path:[[-3.4,5.2],[-3.4,3.7],[3.1,3.7],[3.1,.8],[-2.8,.8],[-2.8,-2.6],[3.75,-2.6],[3.75,-4.2]],props:[{k:"tower",x:5.45,z:.05,a:0},{k:"hut",x:-5.25,z:4.2,a:0},{k:"tower",x:-3.45,z:-4.6,a:0},{k:"palm",x:-1.55,z:-5.25,a:0},{k:"parasol",x:3.85,z:0,a:0},{k:"palm",x:-1.7,z:-4.2,a:0},{k:"tower",x:-.6,z:-1.1,a:0},{k:"balloon",x:-1.55,z:-5.4,x2:-6.75,z2:-5},{k:"parasol",x:-.45,z:2.65,a:0},{k:"parasol",x:-5.25,z:.75,a:0}],gates:[{s:22.2,x:1.1,z:-4.05}],t0:.13333333333333333},{c:2,path:[[-3.9,5.2],[-3.9,3.6],[2.75,3.6],[2.75,.85],[-2.45,.85],[-2.45,-2.15],[3.85,-2.15],[3.85,-4.2]],props:[{k:"balloon",x:.5,z:-3.25,x2:-2.15,z2:-2.25},{k:"mill",x:-5.6,z:2,a:0},{k:"water",x:4.6,z:.8,a:0},{k:"poplar",x:-3.35,z:1.9,a:0},{k:"silo",x:-.05,z:-6.4,a:0},{k:"silo",x:-1.6,z:-3.9,a:0},{k:"poplar",x:.85,z:-4.45,a:0},{k:"balloon",x:6.05,z:-3.2,x2:-1.45,z2:-2.9},{k:"poplar",x:-2.5,z:-5.75,a:0},{k:"water",x:-4.1,z:-3.15,a:0}],gates:[{s:19.8,x:.5,z:-3.4},{s:15.8,x:-3.85,z:-1.2}],t0:.38333333333333336},{c:0,path:[[-2.8,5.2],[-2.8,3.25],[2.55,3.25],[2.55,-1.75],[-2.45,-1.75],[-2.45,-4.2]],props:[{k:"stall",x:.3,z:-4.2,a:-.5},{k:"tall",x:4.75,z:-.6,a:0},{k:"parasol",x:-3.25,z:.2,a:0},{k:"house",x:-.75,z:.95,a:0},{k:"stall",x:-4.5,z:-2.6,a:-.45},{k:"tree",x:5.15,z:2.65,a:0},{k:"poplar",x:1.35,z:1.6,a:0},{k:"parasol",x:3.4,z:-2.2,a:0},{k:"tree",x:2.25,z:-4.2,a:0},{k:"poplar",x:3.8,z:-5.35,a:0}],gates:[],t0:.11666666666666667},{c:1,path:[[-3.1,5.2],[-3.1,3.35],[3.85,3.35],[3.85,-1.35],[-3.3,-1.35],[-3.3,-4.2]],props:[{k:"tower",x:4.9,z:-2,a:0},{k:"parasol",x:4,z:-3.65,a:0},{k:"palm",x:0,z:-3.65,a:0},{k:"water",x:-.6,z:-5.4,a:0},{k:"water",x:.65,z:.85,a:0},{k:"hut",x:2.3,z:-3.55,a:0}],gates:[{s:17.4,x:-2.25,z:-2.35}],t0:.16666666666666666},{c:2,path:[[3.9,5.2],[3.9,2.7],[-2.5,2.7],[-2.5,-2],[2.65,-2],[2.65,-4.2]],props:[{k:"water",x:-.8,z:-4,a:0},{k:"hay",x:1,z:-3.5,a:0},{k:"water",x:-3.85,z:-4.45,a:0},{k:"silo",x:1.8,z:1,a:0},{k:"poplar",x:-3.9,z:-.35,a:0},{k:"poplar",x:-1.2,z:1.25,a:0},{k:"poplar",x:-4.35,z:-1.95,a:0},{k:"barn",x:-5.05,z:4.8,a:0},{k:"poplar",x:-3.85,z:1,a:0}],gates:[{s:7.6,x:-2.95,z:3.1}],t0:.75},{c:3,path:[[3.25,5.2],[3.25,3.05],[-2,3.05],[-2,-1.8],[3.25,-1.8],[3.25,-4.2]],props:[{k:"shop",x:5.85,z:-1.1,a:0},{k:"block",x:5.8,z:5.95,a:0},{k:"poplar",x:-.3,z:-3.15,a:0},{k:"poplar",x:-4.55,z:-4.95,a:0},{k:"tower",x:-4.15,z:.35,a:0},{k:"tree",x:-3.55,z:-1.55,a:0},{k:"poplar",x:5.7,z:1.65,a:0},{k:"tree",x:-6.2,z:-1.6,a:0},{k:"board",x:.65,z:1.5,a:-.1},{k:"stall",x:5.45,z:-5.55,a:.45},{k:"board",x:1.05,z:-3.85,a:0}],gates:[{s:15.6,x:2.75,z:-.8}],t0:.9333333333333333},{c:0,path:[[3.3,5.2],[3.3,3.15],[-3.4,3.15],[-3.4,1],[2.85,1],[2.85,-2.8],[-1.85,-2.8],[-1.85,-4.2]],props:[{k:"poplar",x:.55,z:-.7,a:0},{k:"poplar",x:.25,z:-4.2,a:0},{k:"poplar",x:-3.45,z:-.25,a:0},{k:"balloon",x:4.25,z:-.55,x2:-.15,z2:-2.1},{k:"tree",x:-6.1,z:-6,a:0},{k:"tall",x:5.45,z:1.3,a:0},{k:"parasol",x:.3,z:-1.75,a:0}],gates:[{s:9.4,x:-4.8,z:1.05},{s:16.6,x:2.3,z:1.9}],t0:.16666666666666666},{c:1,path:[[-3.65,5.2],[-3.65,3.2],[1.85,3.2],[1.85,.85],[-2.55,.85],[-2.55,-2.9],[2.05,-2.9],[2.05,-4.2]],props:[{k:"tower",x:-.15,z:-4.95,a:0},{k:"balloon",x:.55,z:-2.7,x2:-5.2,z2:-2.25},{k:"parasol",x:-3.5,z:1.9,a:0},{k:"board",x:-5.1,z:2.15,a:-.55},{k:"palm",x:-5.05,z:-2.85,a:0},{k:"hut",x:3.1,z:-1.05,a:.05},{k:"hut",x:-4.25,z:-.45,a:0},{k:"tower",x:-5.45,z:-4.95,a:0}],gates:[{s:15.2,x:-1.1,z:-.4}],t0:.6},{c:2,path:[[3.75,5.2],[3.75,3.95],[-2.9,3.95],[-2.9,.55],[3.65,.55],[3.65,-2.15],[-2.45,-2.15],[-2.45,-4.2]],props:[{k:"poplar",x:-4.1,z:-2.05,a:0},{k:"silo",x:5.6,z:3.85,a:0},{k:"water",x:-4.15,z:-.35,a:0},{k:"poplar",x:1.75,z:-3.8,a:0},{k:"water",x:-.15,z:-5.25,a:0},{k:"balloon",x:1.95,z:-1.65,x2:-3.75,z2:.05},{k:"balloon",x:5,z:-4.65,x2:-.9,z2:-5.15},{k:"tree",x:5.15,z:1.75,a:0}],gates:[{s:22.4,x:.8,z:-.6},{s:17.8,x:4.9,z:-.65}],t0:.8833333333333333},{c:0,path:[[-3.9,5.2],[-3.9,3],[2.4,3],[2.4,-1.95],[-3.75,-1.95],[-3.75,-4.2]],props:[{k:"shop",x:5.75,z:-.5,a:0},{k:"parasol",x:-2.3,z:-3.25,a:0},{k:"tree",x:0,z:.95,a:0},{k:"stall",x:-4.4,z:1.6,a:0},{k:"stall",x:-2.4,z:.7,a:0},{k:"tree",x:-6.05,z:2.65,a:0},{k:"parasol",x:.7,z:-.65,a:0},{k:"parasol",x:.35,z:-3,a:0},{k:"parasol",x:5.55,z:2.6,a:0}],gates:[],t0:.85},{c:1,path:[[3.05,5.2],[3.05,2.35],[-2.75,2.35],[-2.75,-1.85],[2.25,-1.85],[2.25,-4.2]],props:[{k:"tower",x:-1.2,z:-.2,a:0},{k:"palm",x:-1.8,z:-3,a:0},{k:"slide",x:.05,z:-3.6,a:0},{k:"hut",x:1.35,z:.85,a:0}],gates:[{s:15.8,x:.45,z:-.75}],t0:.8166666666666667},{c:2,path:[[3.35,5.2],[3.35,2.45],[-2.5,2.45],[-2.5,-2.2],[3.8,-2.2],[3.8,-4.2]],props:[{k:"mill",x:-4.3,z:3.7,a:0},{k:"tree",x:5.45,z:3.1,a:0},{k:"mill",x:-.55,z:-.6,a:0},{k:"poplar",x:2.3,z:1.2,a:0},{k:"poplar",x:.15,z:.85,a:0},{k:"tree",x:-4.5,z:-5.35,a:0},{k:"poplar",x:-.9,z:-4.55,a:0},{k:"poplar",x:1.7,z:-4,a:0}],gates:[{s:14,x:.95,z:-1.3}],t0:.6166666666666667},{c:3,path:[[3.65,5.2],[3.65,2.95],[-1.95,2.95],[-1.95,-2],[3.15,-2],[3.15,-4.2]],props:[{k:"stall",x:2.1,z:.6,a:.2},{k:"tower",x:-3.25,z:5.1,a:0},{k:"poplar",x:6.05,z:5.05,a:0},{k:"tree",x:5.25,z:2.45,a:0},{k:"tall",x:5.1,z:-1.15,a:0},{k:"poplar",x:-.6,z:-.75,a:0},{k:"block",x:-3.4,z:-4.35,a:0},{k:"poplar",x:-.15,z:1.3,a:0},{k:"tower",x:.3,z:-5.35,a:0},{k:"poplar",x:-1.25,z:-4.05,a:0},{k:"poplar",x:-3.35,z:1,a:0}],gates:[{s:11.2,x:-3.2,z:-.75}],t0:.21666666666666667},{c:0,path:[[-2.75,5.2],[-2.75,3.75],[3.4,3.75],[3.4,.35],[-3.4,.35],[-3.4,-3.05],[3.4,-3.05],[3.4,-4.2]],props:[{k:"house",x:-5.7,z:1.2,a:0},{k:"tree",x:-1.05,z:-5.25,a:0},{k:"poplar",x:-1.25,z:-1.5,a:0},{k:"tree",x:5.55,z:-3.75,a:0},{k:"poplar",x:1.5,z:1.55,a:0},{k:"parasol",x:-2.5,z:2.8,a:0},{k:"crane",x:-3.25,z:-5.2,a:-2.2,w:2.45},{k:"tree",x:.95,z:-4.6,a:0}],gates:[{s:19.4,x:-4.4,z:-3.95},{s:12.2,x:-.1,z:1.85}],t0:.11666666666666667},{c:1,path:[[2.75,5.2],[2.75,3.95],[-3.25,3.95],[-3.25,.2],[2.15,.2],[2.15,-2.35],[-2.8,-2.35],[-2.8,-4.2]],props:[{k:"palm",x:-5.05,z:-.75,a:0},{k:"tower",x:4.45,z:-.1,a:0},{k:"hut",x:2.3,z:-5.55,a:0},{k:"tower",x:-5.7,z:.9,a:0},{k:"parasol",x:1.45,z:5.9,a:0},{k:"palm",x:3.4,z:-2.4,a:0},{k:"parasol",x:-4.25,z:-1.7,a:0},{k:"board",x:.1,z:2.3,a:0},{k:"balloon",x:1.95,z:-5.8,x2:-5.65,z2:-4.65},{k:"slide",x:4.3,z:-3.95,a:0}],gates:[{s:11.6,x:-3.85,z:.1}],t0:1},{c:2,path:[[3.45,5.2],[3.45,4.1],[-1.85,4.1],[-1.85,.8],[3.8,.8],[3.8,-2.1],[-3.9,-2.1],[-3.9,-4.2]],props:[{k:"tree",x:6.1,z:-1.4,a:0},{k:"poplar",x:-.05,z:-3.35,a:0},{k:"balloon",x:5.25,z:-1.75,x2:-4.45,z2:.05},{k:"silo",x:-1.25,z:-4.45,a:0},{k:"poplar",x:5.15,z:-5,a:0},{k:"silo",x:-3.95,z:2.25,a:0},{k:"mill",x:5.35,z:2.15,a:0},{k:"poplar",x:-6.2,z:-4,a:0},{k:"hay",x:.75,z:-5.4,a:.55},{k:"crane",x:3.95,z:-3.85,a:1.2,w:2.5},{k:"silo",x:-3.5,z:-.25,a:0}],gates:[{s:16,x:4.55,z:-2.4},{s:13.4,x:1.05,z:2}],t0:.85},{c:0,path:[[3.8,5.2],[3.8,3.25],[-3.3,3.25],[-3.3,-2.15],[2.45,-2.15],[2.45,-4.2]],props:[{k:"parasol",x:-1.65,z:.05,a:0},{k:"tree",x:.2,z:1.05,a:0},{k:"tall",x:4.3,z:1.25,a:0},{k:"poplar",x:.15,z:-4.25,a:0},{k:"parasol",x:-1.45,z:-1.05,a:0},{k:"tall",x:5.9,z:4.3,a:0}],gates:[],t0:.31666666666666665},{c:1,path:[[3,5.2],[3,2.55],[-2.2,2.55],[-2.2,-2.15],[3.9,-2.15],[3.9,-4.2]],props:[{k:"tower",x:-4.55,z:-3.15,a:0},{k:"tower",x:-.55,z:.85,a:0},{k:"hut",x:-.6,z:5.45,a:0},{k:"tower",x:.15,z:-3.65,a:0},{k:"parasol",x:-5.3,z:-.65,a:0},{k:"hut",x:2.2,z:.75,a:0},{k:"palm",x:1.55,z:-4.45,a:0},{k:"parasol",x:-1.55,z:-4.45,a:0}],gates:[{s:5.8,x:-.25,z:3.8}],t0:.8333333333333334},{c:2,path:[[-3.55,5.2],[-3.55,2.85],[2.15,2.85],[2.15,-1.9],[-2.05,-1.9],[-2.05,-4.2]],props:[{k:"poplar",x:.4,z:1.55,a:0},{k:"water",x:-4.85,z:-2.95,a:0},{k:"poplar",x:3.7,z:-.5,a:0},{k:"hay",x:-.4,z:-.05,a:0},{k:"mill",x:3.85,z:3.05,a:0},{k:"hay",x:-1.95,z:4.85,a:.05},{k:"hay",x:5.8,z:-3.15,a:0},{k:"silo",x:3.8,z:-4.85,a:0},{k:"tree",x:3.55,z:-2.05,a:0},{k:"mill",x:-3.75,z:.45,a:0},{k:"poplar",x:.75,z:-5.15,a:0}],gates:[{s:15,x:-2.65,z:-1.85}],t0:.08333333333333333},{c:3,path:[[-3.2,5.2],[-3.2,2.95],[3.55,2.95],[3.55,-1.7],[-2.35,-1.7],[-2.35,-4.2]],props:[{k:"tower",x:.7,z:.5,a:0},{k:"block",x:5.2,z:-2.85,a:0},{k:"tower",x:2.5,z:-3.35,a:0},{k:"tower",x:1.15,z:-5.15,a:0}],gates:[{s:10.6,x:2.3,z:-.35}],t0:.16666666666666666},{c:0,path:[[2.9,5.2],[2.9,3.25],[-2.05,3.25],[-2.05,1.05],[3,1.05],[3,-2.75],[-3.8,-2.75],[-3.8,-4.2]],props:[{k:"tree",x:.2,z:-4.45,a:0},{k:"house",x:5.9,z:-1.25,a:0},{k:"parasol",x:-2.7,z:.75,a:0},{k:"tree",x:5.65,z:-5.1,a:0},{k:"poplar",x:-2.05,z:-4.25,a:0},{k:"balloon",x:4.15,z:-1.3,x2:-2.2,z2:-1.6},{k:"parasol",x:4.75,z:3.4,a:0},{k:"parasol",x:4.75,z:.65,a:0},{k:"parasol",x:.45,z:-1.15,a:0}],gates:[{s:20.6,x:-.4,z:-.75},{s:10.6,x:1,z:0}],t0:.6666666666666666},{c:1,path:[[3.05,5.2],[3.05,3.3],[-3.7,3.3],[-3.7,.8],[2.25,.8],[2.25,-2.9],[-3.45,-2.9],[-3.45,-4.2]],props:[{k:"parasol",x:.35,z:-3.95,a:0},{k:"hut",x:5.15,z:4.35,a:0},{k:"tower",x:5.4,z:-2.1,a:0},{k:"tower",x:5.1,z:1.45,a:0},{k:"parasol",x:-1.3,z:-5.35,a:0},{k:"balloon",x:2.35,z:-2.2,x2:-2.25,z2:-.7},{k:"parasol",x:2.35,z:-4.85,a:0},{k:"parasol",x:3.45,z:.75,a:0},{k:"parasol",x:4.55,z:-3.7,a:0},{k:"board",x:-2.65,z:-1.1,a:0},{k:"board",x:-.7,z:5.35,a:0}],gates:[{s:9.4,x:-2.3,z:1.95}],t0:.7166666666666667},{c:2,path:[[3.8,5.2],[3.8,4.2],[-2.4,4.2],[-2.4,1.05],[3.6,1.05],[3.6,-2.35],[-2.95,-2.35],[-2.95,-4.2]],props:[{k:"balloon",x:3.7,z:-7.4,x2:-4.55,z2:-6.2},{k:"poplar",x:-.2,z:2.55,a:0},{k:"silo",x:.1,z:-.6,a:0},{k:"mill",x:5.4,z:-2.25,a:0},{k:"balloon",x:6.5,z:-2.35,x2:-3.1,z2:-4.7},{k:"tree",x:-4.95,z:1.85,a:0},{k:"silo",x:4.75,z:2.25,a:0},{k:"tree",x:4.85,z:-4.25,a:0},{k:"silo",x:-.15,z:-4.4,a:0},{k:"mill",x:-6.15,z:-4.4,a:0}],gates:[{s:8.6,x:-3.1,z:4.1},{s:14.4,x:2.65,z:-1}],t0:.95},{c:0,path:[[-2.85,5.2],[-2.85,2.85],[3.1,2.85],[3.1,-2.3],[-2,-2.3],[-2,-4.2]],props:[{k:"parasol",x:-4.55,z:3.55,a:0},{k:"poplar",x:.35,z:-4.05,a:0},{k:"parasol",x:-2.2,z:.4,a:0},{k:"shop",x:-5.4,z:5.9,a:0},{k:"parasol",x:1.35,z:.65,a:0},{k:"house",x:5.5,z:.2,a:0},{k:"stall",x:-.6,z:1.05,a:-.4},{k:"tree",x:4.3,z:-4.3,a:0},{k:"parasol",x:-3.05,z:1.7,a:0},{k:"tall",x:2.65,z:-6.4,a:0},{k:"parasol",x:1.9,z:-4.3,a:0},{k:"parasol",x:4.6,z:-2.2,a:0}],gates:[],t0:.6666666666666666},{c:1,path:[[-3,5.2],[-3,3.25],[2.55,3.25],[2.55,-1.45],[-2.75,-1.45],[-2.75,-4.2]],props:[{k:"parasol",x:-2.5,z:2.25,a:0},{k:"palm",x:2.3,z:-3.4,a:0},{k:"hut",x:1.3,z:-5.2,a:0},{k:"board",x:.4,z:.85,a:0},{k:"slide",x:-5.15,z:5.25,a:0},{k:"tower",x:-.8,z:-4.05,a:0},{k:"parasol",x:-3.3,z:1.35,a:0},{k:"parasol",x:-4.7,z:-3.35,a:0},{k:"parasol",x:-4.8,z:-2.2,a:0},{k:"palm",x:.85,z:-3.7,a:0}],gates:[{s:12,x:1.05,z:-2.4}],t0:.3},{c:2,path:[[-3.25,5.2],[-3.25,3.15],[1.95,3.15],[1.95,-1.4],[-1.95,-1.4],[-1.95,-4.2]],props:[{k:"water",x:-3.4,z:-1.35,a:0},{k:"poplar",x:-.6,z:1.35,a:0},{k:"mill",x:.65,z:-4.45,a:0},{k:"mill",x:3.7,z:-2.65,a:0},{k:"silo",x:-4.15,z:-3.15,a:0},{k:"hay",x:4.5,z:1.35,a:0},{k:"tree",x:-4.6,z:2.35,a:0},{k:"silo",x:-4.2,z:-6.05,a:0}],gates:[{s:13,x:1.4,z:-2.6}],t0:.23333333333333334},{c:3,path:[[2.9,5.2],[2.9,3.2],[-3.65,3.2],[-3.65,-1.85],[2.3,-1.85],[2.3,-4.2]],props:[{k:"poplar",x:-2.25,z:-.15,a:0},{k:"tower",x:-5.3,z:1.1,a:0},{k:"poplar",x:.45,z:1.5,a:0},{k:"block",x:-1.1,z:-4.65,a:0},{k:"poplar",x:4.15,z:1.35,a:0}],gates:[{s:14,x:-3.05,z:-3.75}],t0:.7666666666666667},{c:0,path:[[-4,5.2],[-4,4.15],[2.4,4.15],[2.4,.6],[-3.3,.6],[-3.3,-2.6],[3.25,-2.6],[3.25,-4.2]],props:[{k:"poplar",x:-.3,z:-4.4,a:0},{k:"house",x:4.55,z:4.95,a:0},{k:"poplar",x:.8,z:2.05,a:0},{k:"tree",x:1.15,z:-5.2,a:0},{k:"poplar",x:-6,z:-1.95,a:0},{k:"parasol",x:-1.3,z:3,a:0},{k:"stall",x:5.5,z:1.25,a:0},{k:"parasol",x:-5.2,z:-.85,a:0},{k:"stall",x:-5,z:-3.6,a:0},{k:"balloon",x:3.95,z:-4.55,x2:-6.75,z2:-2.6},{k:"tree",x:-3.15,z:2.5,a:0}],gates:[{s:9.8,x:3.4,z:1.75},{s:16,x:-4.6,z:1.3}],t0:.4666666666666667},{c:1,path:[[3.9,5.2],[3.9,4.1],[-1.9,4.1],[-1.9,.45],[3.4,.45],[3.4,-2.5],[-3.1,-2.5],[-3.1,-4.2]],props:[{k:"crane",x:-.55,z:-5.05,a:-2.15,w:2.5},{k:"parasol",x:4.55,z:-1.65,a:0},{k:"parasol",x:2.4,z:-1.2,a:0},{k:"parasol",x:1.2,z:-3.75,a:0},{k:"hut",x:0,z:2.5,a:0},{k:"water",x:3.05,z:-4.95,a:0},{k:"parasol",x:-4.55,z:-5.25,a:0},{k:"parasol",x:.6,z:-6.4,a:0},{k:"parasol",x:5.55,z:-3.2,a:0},{k:"parasol",x:1.5,z:2.95,a:0},{k:"parasol",x:4.65,z:2.1,a:0}],gates:[{s:16,x:3.7,z:1.2}],t0:.7833333333333333},{c:2,path:[[-2.7,5.2],[-2.7,3.25],[2.95,3.25],[2.95,.55],[-2.1,.55],[-2.1,-3.15],[2.85,-3.15],[2.85,-4.2]],props:[{k:"balloon",x:5.15,z:-.95,x2:-3.15,z2:-1.95},{k:"tree",x:-3.6,z:1.1,a:0},{k:"poplar",x:1.8,z:-.7,a:0},{k:"hay",x:2.6,z:5.1,a:-.25},{k:"silo",x:5.7,z:-4.65,a:0},{k:"mill",x:5.2,z:1.8,a:0},{k:"silo",x:-5.05,z:2.35,a:0},{k:"hay",x:-2.2,z:-4.9,a:0},{k:"balloon",x:3.95,z:-5.1,x2:-6.1,z2:-5.55},{k:"poplar",x:5.3,z:-.05,a:0}],gates:[{s:12.6,x:-2.15,z:1.6},{s:19.6,x:1.35,z:-2.05}],t0:.13333333333333333},{c:0,path:[[2.95,5.2],[2.95,2.4],[-3.4,2.4],[-3.4,-2.2],[2.25,-2.2],[2.25,-4.2]],props:[{k:"parasol",x:1.15,z:.9,a:0},{k:"parasol",x:3.75,z:2.1,a:0},{k:"poplar",x:3.35,z:-.85,a:0},{k:"parasol",x:-.9,z:-3.5,a:0},{k:"tall",x:6.15,z:-1.55,a:0},{k:"tree",x:-.5,z:.05,a:0},{k:"parasol",x:-1.35,z:-1.05,a:0},{k:"tree",x:5.75,z:2.25,a:0}],gates:[],t0:.16666666666666666},{c:1,path:[[2.85,5.2],[2.85,3.3],[-3.45,3.3],[-3.45,-2.3],[2,-2.3],[2,-4.2]],props:[{k:"water",x:.1,z:1.3,a:0},{k:"parasol",x:2.15,z:2.25,a:0},{k:"parasol",x:-1.05,z:-.35,a:0},{k:"palm",x:-1.05,z:-3.6,a:0},{k:"parasol",x:-2.35,z:5.7,a:0},{k:"parasol",x:-1.85,z:1.45,a:0},{k:"parasol",x:.05,z:-3.55,a:0},{k:"hut",x:4.3,z:3.35,a:0}],gates:[{s:6.6,x:-1.3,z:4.9}],t0:.6833333333333333},{c:2,path:[[-2.9,5.2],[-2.9,2.65],[3.05,2.65],[3.05,-2.35],[-2.1,-2.35],[-2.1,-4.2]],props:[{k:"silo",x:-5.4,z:1.65,a:0},{k:"silo",x:-5.75,z:3.95,a:0},{k:"silo",x:2.75,z:-4,a:0},{k:"poplar",x:4.35,z:-.4,a:0},{k:"silo",x:-1.15,z:-.75,a:0},{k:"tree",x:1,z:1.15,a:0},{k:"poplar",x:-1.9,z:.95,a:0},{k:"silo",x:6.15,z:-3.9,a:0},{k:"water",x:2.3,z:-6.1,a:0},{k:"tree",x:-3.7,z:.35,a:0}],gates:[{s:15.4,x:-.65,z:-3.4}],t0:.8666666666666667},{c:3,path:[[2.75,5.2],[2.75,2.35],[-1.85,2.35],[-1.85,-1.65],[2.3,-1.65],[2.3,-4.2]],props:[{k:"board",x:-4.3,z:-3.05,a:.25},{k:"tower",x:-3.9,z:-.8,a:0},{k:"tower",x:-2.5,z:-4.2,a:0},{k:"tower",x:-5,z:.9,a:0},{k:"tower",x:5.35,z:-6,a:0},{k:"tower",x:.45,z:-3.25,a:0},{k:"block",x:6.05,z:.3,a:0},{k:"poplar",x:-2.65,z:-5.85,a:0}],gates:[{s:11.2,x:-1.35,z:-3.2}],t0:1},{c:0,path:[[-3.45,5.2],[-3.45,4.2],[3.8,4.2],[3.8,.15],[-3.3,.15],[-3.3,-3],[2.5,-3],[2.5,-4.2]],props:[{k:"tree",x:-5.5,z:2,a:0},{k:"poplar",x:-.8,z:-1.65,a:0},{k:"tree",x:-1.6,z:-5.45,a:0},{k:"parasol",x:.85,z:1.25,a:0},{k:"stall",x:-4.35,z:-6.2,a:0},{k:"stall",x:5.8,z:-5.15,a:.3},{k:"tree",x:1.2,z:2.6,a:0},{k:"poplar",x:5.8,z:5.4,a:0},{k:"stall",x:-3.2,z:2.5,a:0},{k:"tree",x:5.2,z:-.3,a:0},{k:"poplar",x:5,z:-3.1,a:0},{k:"poplar",x:-.5,z:2.95,a:0},{k:"balloon",x:4.15,z:-7.1,x2:-4.4,z2:-6.9}],gates:[{s:11.2,x:3.4,z:-.95},{s:15.8,x:1.4,z:-.85}],t0:.8},{c:1,path:[[-2.65,5.2],[-2.65,3.3],[3.5,3.3],[3.5,.95],[-1.95,.95],[-1.95,-2.7],[2.2,-2.7],[2.2,-4.2]],props:[{k:"tower",x:3.25,z:-1,a:0},{k:"hut",x:-4.45,z:3.4,a:-.2},{k:"palm",x:-2.3,z:-3.55,a:0},{k:"parasol",x:.85,z:-.6,a:0},{k:"palm",x:.55,z:2.15,a:0},{k:"hut",x:-.55,z:-5.1,a:0},{k:"crane",x:-4.45,z:-3.2,a:2.1,w:-2.85},{k:"parasol",x:-2.35,z:-5.25,a:0},{k:"tower",x:4.35,z:-3.85,a:0}],gates:[{s:9.4,x:2.4,z:2.2}],t0:.11666666666666667},{c:2,path:[[3.25,5.2],[3.25,3.35],[-2.35,3.35],[-2.35,.95],[3.55,.95],[3.55,-2.9],[-3.5,-2.9],[-3.5,-4.2]],props:[{k:"tree",x:1,z:-.55,a:0},{k:"tree",x:6,z:-.2,a:0},{k:"poplar",x:4.6,z:4.15,a:0},{k:"hay",x:-3.95,z:2.3,a:.45},{k:"silo",x:5.95,z:-4.7,a:0},{k:"silo",x:1.5,z:-4.65,a:0},{k:"balloon",x:5.6,z:-2,x2:-2.45,z2:-1.5},{k:"mill",x:4.85,z:2.1,a:0},{k:"poplar",x:-.9,z:-.7,a:0},{k:"balloon",x:-.75,z:-7.7,x2:-3.85,z2:-6.1},{k:"silo",x:6.1,z:-2.45,a:0}],gates:[{s:12.6,x:1.5,z:2.25},{s:17.6,x:4.75,z:-1.65}],t0:.6833333333333333}];var pt=i=>document.querySelector(i),yn=(i,e,t)=>Math.min(t,Math.max(e,i)),ic=[0,40,80,140,220,320,440,600,900],Lu=.09,Nu=1.5,He={at:0,stars:[],flakes:0,hats:[0],hat:0,sound:!0,card:-1,dashed:0},Fe=Ca.en,Lt,D=null,xt="menu",hr=0,Dp=0,Pa=!1,fr=0,ds=()=>Je.save(He),pr=99,Op=Date.UTC(2026,11,28),rc=()=>Math.floor((Date.now()-Op)/864e5),Pu=i=>(i/1e3).toFixed(2),H2=i=>String(i).replace(/[&<>"]/g,e=>`&#${e.charCodeAt(0)};`),Up=()=>He.day&&He.day.n>=rc()-1?He.day.row:0,V2={play:'<path d="M8 5l12 7-12 7z"/>',next:'<path d="M5 5l9 7-9 7zM16 5h3v14h-3z"/>',again:'<path d="M12 5V1L6 6l6 5V7a5 5 0 1 1-5 5H5a7 7 0 1 0 7-7z"/>',menu:'<path d="M6 5h4v14H6zM14 5h4v14h-4z"/>',home:'<path d="M12 3l9 8h-2.5v9h-5v-6h-3v6h-5v-9H3z"/>',hint:'<path d="M12 2a7 7 0 0 0-4 12.700V17h8v-2.300A7 7 0 0 0 12 2zM9 19h6v1.500a1.500 1.500 0 0 1-1.500 1.500h-3A1.500 1.500 0 0 1 9 20.500z"/>',on:'<path d="M3 9v6h4l6 5V4L7 9zM16 8a5 5 0 0 1 0 8M18.500 5a9 9 0 0 1 0 14" class="ln"/><path d="M3 9v6h4l6 5V4L7 9z"/>',off:'<path d="M3 9v6h4l6 5V4L7 9z"/><path d="M16 9l5 6M21 9l-5 6" class="ln"/>',hat:'<path d="M7 15l1-8c2.500-2 5.500-2 8 0l1 8c3 .3 5 1 5 2 0 1.700-4.500 2.500-10 2.500S2 18.700 2 17c0-1 2-1.700 5-2z"/>',map:'<path d="M3 5l6-2 6 2 6-2v16l-6 2-6-2-6 2zM9 3v16M15 5v16" fill-rule="evenodd"/>',sun:'<circle cx="12" cy="12" r="5"/><path d="M12 1.500v3M12 19.500v3M1.500 12h3M19.500 12h3M4.600 4.600l2 2M17.400 17.400l2 2M19.400 4.600l-2 2M6.600 17.400l-2 2" class="ln"/>',tick:'<path d="M4 13l5 5L20 6" class="ln"/>',fire:'<path d="M12.500 1.500c.8 4 5.500 6 5.500 12a6 6 0 0 1-12 0c0-2.500 1.200-4.300 2.500-5.500.2 1.700.9 2.700 2 3.200-.4-3.700.2-7 2-9.700z"/>',ad:'<path d="M3 5h18v13H3zM10 8.500v6l5-3z" fill-rule="evenodd"/><path d="M8 20h8" class="ln"/>',flake:'<path d="M12 2v20M3.300 7l17.400 10M20.700 7L3.300 17M9 3.500l3 3 3-3M9 20.500l3-3 3 3M3.500 11l4-1.200-1-4M20.500 13l-4 1.200 1 4M20.500 11l-4-1.200 1-4M3.500 13l4 1.200-1 4" class="ln"/>',star:'<path d="M12 1.800l3.100 6.500 7.100.9-5.200 4.900 1.300 7.100L12 17.700l-6.300 3.500L7 14.100 1.800 9.200l7.100-.9z"/>',lock:'<path d="M6 10V8a6 6 0 0 1 12 0v2h1v11H5V10zM8.500 10h7V8a3.500 3.500 0 0 0-7 0z" fill-rule="evenodd"/>',back:'<path d="M15 4l-8 8 8 8" class="ln"/>'},je=i=>`<svg viewBox="0 0 24 24">${V2[i]}</svg>`,Bp=i=>`<span class="st">${[1,2,3].map(e=>`<i class="${e<=i?"f":""}">${je("star")}</i>`).join("")}</span>`;function mr(i,e={}){let t=i===pr?e.day??rc():null,n=t===null?ei[i]:Ia[(t%Ia.length+Ia.length)%Ia.length],s=Kl(n.path,.1);D={n:i,day:t,clock:0,L:n,P:s,Q:Au(n),s:0,t:e.demo?.5:n.t0,want:e.demo?.5:n.t0,cool:1,w:0,turn:0,dash:0,rest:0,mood:"",over:!1,demo:!!e.demo,moved:0,froze:!1,stuck:0,hint:0,ghost:null,gates:(n.gates||[]).map(()=>!1),grid:null,sweat:0,trapSaid:!1},Lt.t=D.t,Lt.build(n,s,t===null?i:100+t);let[r,a]=s[0];D.turn=0,Lt.pose(r,a,0,1,0,"",0),Y2(),Gu(),e.demo||(xt="play",Bu(),wt.music(["m1","m2","m3","m1"][n.c]))}var ni=i=>D.P[yn(Math.round(i*10),0,D.P.length-1)],fs=(i,e=D.t)=>{let[t,n]=ni(i);return Rp(D.Q,t,n,e)};function W2(i){let e=D.L.gates[i];return!ar(D.Q,e.x,.85,e.z,D.t)}function Gp(i){let e=(D.P.length-1)/10,t=D.want-D.t,n=yn(t*14,-1.15,1.15)*i;if(D.t=Math.abs(n)>=Math.abs(t)?D.want:D.t+n,D.moved+=Math.abs(n),Lt.setTime(D.t),(D.L.gates||[]).forEach((o,l)=>{let c=W2(l);c!==D.gates[l]&&(D.gates[l]=c,D.demo||wt.play(c?"open":"shut",.6)),Lt.gate(l,c,c,i)}),D.over||D.demo)return;D.clock+=i;let s=0,r=fs(D.s)>=Ui,a=o=>(D.L.gates||[]).some((l,c)=>!D.gates[c]&&D.s<l.s-.25&&o>=l.s-.3);if(D.rest=Math.max(0,D.rest-i),D.dash>0?(D.dash-=i,s=4.9):(!r&&fs(Math.min(e,D.s+.14))<Ui||[.2,.28,.34].some(o=>fs(Math.min(e,D.s+o))<Ui))&&(s=1.3),s&&a(D.s+s*i)&&(s=0),s){let o=ni(D.s);D.s=Math.min(e,D.s+s*i);let l=ni(Math.min(e,D.s+.3)),c=l[0]-o[0],h=l[1]-o[1];if(Math.hypot(c,h)>.05){let d=Math.atan2(c,h);d=yn(d,-.95,.95),D.head=d}let u=D.w;D.w+=i*(s>2?22:8.6),Math.floor(u/Math.PI)!==Math.floor(D.w/Math.PI)&&wt.play(["s1","s2"][Math.floor(D.w/Math.PI)%2],.22,1.25)}else D.w+=(Math.round(D.w/Math.PI)*Math.PI-D.w)*Math.min(1,i*12);if(D.turn+=((s?D.head||0:r?0:(D.head||0)*.35)-D.turn)*Math.min(1,i*9),r&&(D.cool-=i/3.1*(.55+.45*fs(D.s)),D.sweat-=i,D.sweat<0)){D.sweat=.16;let[o,l]=ni(D.s);Lt.puff(o,.7,l,"#7fd0f5",1,{up:1.2}),Math.random()<.4&&wt.play("drip",.35,.9+Math.random()*.4)}if(D.mood=r?"hot":"",D.cool<=0){D.cool=0,Ou();return}if(D.s>=e-.01){Hp();return}if(!s&&!r?D.stuck+=i:s&&(D.stuck=0),D.stuck>2.5&&!D.trapSaid&&D.n>2){D.stuck=0;let o=sc();o&&o.fail&&(D.trapSaid=!0,ti(Fe.trap))}if(D.hint>0){if(D.hint-=i,D.plan=(D.plan||0)-i,D.plan<=0){D.plan=.35;let o=sc();D.ghost=o&&!o.fail?Fu(o):null,o&&o.fail&&ti(Fe.trap)}D.hint<=0&&(D.ghost=null)}}function sc(){D.grid||=Eu({...D.L});let i=D.grid,e=yn(Math.round(D.s/Ra),0,i.n-1),t=yn(Math.round(D.t*(Ue-1)),0,Ue-1);for(let[n,s]of[[0,0],[0,1],[0,-1],[1,0],[-1,0],[0,2],[0,-2],[1,1],[1,-1],[-1,1],[-1,-1]]){let r=e+n,a=t+s;if(r>=0&&r<i.n&&a>=0&&a<Ue&&i.E[r*Ue+a])return Ip({...D.L,t0:a/(Ue-1)},i,r)}return null}function Fu(i,e=2){let t=i.sol,n=t[0][1];for(let[s,r]of t){if(s!==t[0][0])break;n=r}if(n!==t[0][1])return n/(Ue-1);for(let[s,r]of t){if(s>=t[0][0]+e){n=r;break}n=r}return n/(Ue-1)}function Fp(){if(xt!=="play"||D.over||D.dash>0||D.rest>0)return;D.dash=.36,D.rest=Nu,D.cool=Math.max(.02,D.cool-Lu),He.dashed++,wt.play("dash",.7);let[i,e]=ni(D.s);Lt.puff(i,.15,e,"#ffffff",9,{up:.9,s:1.4,big:1.3}),(D.tipKey==="tap"||D.tipKey==="key")&&Bu(!0)}function X2(i){return i>=.8?3:i>=.45?2:1}async function Hp(){if(D.over=!0,D.sim)return;if(D.mood="win",xt="end",D.day!==null)return Vp();let i=X2(D.cool),e=He.stars[D.n]||0,t=!e,n=Math.max(0,i-e)*10+(t?10:0)+(i===3&&!t?2:0);He.stars[D.n]=Math.max(e,i),He.at=Math.max(He.at,Math.min(ei.length-1,D.n+1)),He.flakes+=n,fr=0,ds(),Je.say("level_completed"),wt.play("win",.8);let[s,r]=ni(D.s);for(let a=0;a<3;a++)setTimeout(()=>Lt.puff(s,1.2,r,["#ffffff","#9fe0ff","#ffd24a"][a],12,{up:3.2,s:3.4,g:4,big:1.4}),a*220);setTimeout(()=>{Oi(`<h2>${Fe.won}</h2><div class="big">${Bp(0)}</div><p class="gain">${je("flake")}<b id="gain">+${n}</b></p>${Je.canReward&&n>=10?`<button class="b ad" data-a="dbl" data-v="${n}">${je("ad")}<span>${Fe.dbl}</span></button>`:""}<div class="row"><button class="b s" data-a="home" title="${Fe.levels}">${je("map")}</button><button class="b s" data-a="again" title="${Fe.again}">${je("again")}</button><button class="b go" data-a="next">${je("play")}<span>${Fe.next}</span></button></div>`,"win"),document.querySelectorAll(".big i").forEach((a,o)=>{o<i&&setTimeout(()=>{a.className="f pop",wt.play("star",.7,1+o*.19)},250+o*260)})},900)}function q2(){let[i,e]=ni(D.s);for(let t=0;t<3;t++)setTimeout(()=>Lt.puff(i,1.2,e,["#ffffff","#9fe0ff","#ffd24a"][t],12,{up:3.2,s:3.4,g:4,big:1.4}),t*220)}function Vp(){let i=D.day,e=Math.round(D.clock*1e3),t=He.day||{n:-9,row:0},n=t.n!==i,s=n||e<t.best,r=n?t.n===i-1?t.row+1:1:t.row,a=n?10+5*Math.min(r,6):0;He.day={n:i,row:r,best:s?e:t.best},He.flakes+=a,fr=0,ds(),Je.say("level_completed"),wt.play("win",.8),q2();let o=Je.board?Je.board(i,e).catch(()=>null):null,l=Math.max(1,Math.ceil((Op+(rc()+1)*864e5-Date.now())/6e4));setTimeout(()=>{D.day!==i||xt!=="end"||(Oi(`<h2>${Pu(e)} s</h2>${n?"":`<p class="best">${s?Fe.record:Fe.best+" "+Pu(He.day.best)+" s"}</p>`}${a||r>1?`<div class="gain">${a?`<span>${je("flake")}<b>+${a}</b></span>`:""}${r>1?`<span class="hotrow">${je("fire")}<b>${r}</b><small>${Fe.row}</small></span>`:""}</div>`:""}${o?'<div id="board"></div>':""}<p class="soon">${Fe.soon} ${l>59?Math.floor(l/60)+" h ":""}${l%60} min</p><div class="row"><button class="b s" data-a="menu" title="${Fe.back}">${je("home")}</button><button class="b go" data-a="again">${je("again")}<span>${Fe.faster}</span></button></div>`,"win day"),s&&wt.play("star",.7,1.3),o&&o.then(c=>{let h=pt("#board");if(h){if(!c||!c.rows.length){h.remove();return}h.innerHTML=c.rows.map(u=>`<div class="${u.me?"me":""}"><i>${u.rank}</i><b>${H2(u.name)}</b><span>${Pu(u.ms)}</span></div>`).join("")}}))},900)}function Ou(){if(D.over=!0,D.sim)return;xt="end",fr++,Je.say("level_failed"),wt.play("melt",.8);let[i,e]=ni(D.s);Lt.puff(i,.3,e,"#a9dcf5",16,{up:1.8,s:2.4}),setTimeout(()=>Oi(`<h2>${Fe.lost}</h2>${!D.froze&&Je.canReward?`<button class="b ad" data-a="freeze">${je("ad")}<span>${Fe.freeze}</span></button>`:""}${fr>=3&&Je.canReward&&D.n<ei.length-1?`<button class="b ad" data-a="skip">${je("ad")}<span>${Fe.skip}</span></button>`:""}<div class="row"><button class="b s" data-a="home" title="${Fe.levels}">${je("map")}</button><button class="b go" data-a="retry">${je("again")}<span>${Fe.again}</span></button></div>`,"lose"),700)}function Oi(i,e=""){pt("#panel").innerHTML=`<div class="card ${e}">${i}</div>`,pt("#panel").className="on"}var Fi=()=>{pt("#panel").className="",pt("#panel").innerHTML=""};function Y2(){document.body.dataset.mode=D.demo?"menu":"play",pt("#no").textContent=D.day!==null?"0.0 s":Fe.street+" "+(D.n+1)}function ur(){xt="menu",Fi(),mr(Math.min(He.at,ei.length-1),{demo:!0}),pt("#title").innerHTML=`<h1><span>Snowman</span><small>in July</small></h1><div class="both"><button class="b go huge" data-a="play">${je("play")}<span>${Fe.play}</span></button>${He.at>2?`<button class="b day" data-a="day">${je("sun")}<span>${Fe.daily}</span>${He.day&&He.day.n===rc()?je("tick"):Up()?`<em>${je("fire")}${Up()}</em>`:""}</button>`:""}</div><div class="row"><button class="b s" data-a="levels" title="${Fe.levels}">${je("map")}</button><button class="b s" data-a="hats" title="${Fe.hats}">${je("hat")}</button></div>`,wt.music("m1")}function ec(){xt="menu",document.body.dataset.mode="menu";let i=`<div class="top"><button class="b s" data-a="close" title="${Fe.back}">${je("back")}</button><h2>${Fe.levels}</h2><span class="purse">${je("star")}${He.stars.reduce((e,t)=>e+(t||0),0)}</span></div><div class="scroll">`;for(let e=0;e*10<ei.length;e++){i+=`<h3>${Fe.chapters[e]}</h3><div class="grid">`;for(let t=e*10;t<Math.min(ei.length,e*10+10);t++){let n=t<=He.at;i+=`<button class="lv c${e} ${n?"":"no"}" ${n?`data-a="go" data-v="${t}"`:`title="${Fe.locked}"`}><b>${n?t+1:je("lock")}</b>${n?Bp(He.stars[t]||0):""}</button>`}i+="</div>"}Oi(i+"</div>","wide")}function Du(){let i=`<div class="top"><button class="b s" data-a="close" title="${Fe.back}">${je("back")}</button><h2>${Fe.hats}</h2><span class="purse">${je("flake")}${He.flakes}</span></div><div class="scroll"><div class="grid hats">`;Fe.hat.forEach((e,t)=>{let n=He.hats.includes(t),s=He.hat===t;i+=`<button class="hat ${s?"on":""} ${!n&&He.flakes<ic[t]?"no":""}" data-a="hat" data-v="${t}"><img src="a/h${t}.png" alt=""><b>${e}</b><span>${s?Fe.worn:n?Fe.wear:je("flake")+ic[t]}</span></button>`}),Oi(i+"</div></div>","wide")}function tc(){xt==="play"&&(xt="pause",Je.say("gameplay_stopped"),Oi(`<h2>${D.day!==null?Fe.daily:Fe.street+" "+(D.n+1)}</h2><button class="b go" data-a="resume">${je("play")}<span>${Fe.resume}</span></button><div class="row"><button class="b s" data-a="home" title="${Fe.levels}">${je("map")}</button><button class="b s" data-a="again" title="${Fe.again}">${je("again")}</button><button class="b s" data-a="snd" title="${Fe.sound}">${je(He.sound?"on":"off")}</button></div>`))}function La(i,e){He.card=i,ds(),Oi(`<div class="post"><div class="stamp">${je("flake")}</div><h3>${Fe.card}</h3><p>${Fe.cards[i]}</p>${i===4?`<p><b>${Fe.end}</b></p>`:""}</div><button class="b go" data-a="card">${je("play")}<span>${Fe.next}</span></button>`,"paper"),La.then=e}function ti(i,e=4200){let t=pt("#tip");t.textContent=i,t.className="on",clearTimeout(ti.t),e&&(ti.t=setTimeout(()=>t.className="",e))}function Bu(i){clearTimeout(ti.t),pt("#tip").className="",pt("#hand").className="",D.tipKey="",!i&&(D.n===0?(D.tipKey="drag",ti(Fe.drag,0),pt("#hand").className="on"):D.n===1?ti(Fe.shade,6e3):D.n===2?(D.tipKey=Je.mobile?"tap":"key",ti(Fe[D.tipKey],0)):(D.L.gates||[]).length&&!ei.slice(0,D.n).some(e=>e.gates&&e.gates.length)&&ti(Fe.gate,7e3))}function Si(i){if(i===pr){Fi(),mr(pr),Je.say("gameplay_started");return}let e=Math.floor(i/10);if(Fi(),(e?i%10===0:i===3)&&He.card<e)return La(e,()=>Si(i));mr(i),Je.say("gameplay_started")}async function ka(i,e,t){if(Pa)return;wt.wake(),wt.play("tap",.5);let n=D&&D.n;if(i==="play")return Si(He.at);if(i==="day")return Si(pr);if(i==="menu")return ur();if(i==="go")return Si(+e);if(i==="levels")return ec();if(i==="hats")return Du();if(i==="close")return D&&D.demo?Fi():ur();if(i==="resume"){Fi(),xt="play",Je.say("gameplay_started");return}if(i==="card")return Fi(),La.then();if(i==="snd"){He.sound=wt.on=!He.sound,wt.apply(),ds(),Wp(),t.closest("#panel")&&(t.innerHTML=je(He.sound?"on":"off"));return}if(i==="hat"){let s=+e;if(!He.hats.includes(s)){if(He.flakes<ic[s])return;He.flakes-=ic[s],He.hats.push(s),wt.play("win",.6)}He.hat=s,Lt.setHat(s),ds();let r=pt(".scroll").scrollTop;Du(),pt(".scroll").scrollTop=r;return}Pa=!0;try{if(i==="next")n>1&&await Je.between("street_done"),n===ei.length-1?La(4,()=>{ur(),ec()}):Si(n+1);else if(i==="retry")n>1&&await Je.between("street_retry"),Si(n);else if(i==="again")Si(n);else if(i==="home")n>1&&xt==="end"&&await Je.between("to_map"),ur(),n!==pr&&ec();else if(i==="dbl")await Je.reward("double")&&(He.flakes+=+e,ds(),pt("#gain").textContent="+"+2*e,t.remove(),wt.play("star",.8,1.4));else if(i==="freeze"){if(await Je.reward("refreeze")){Fi(),D.froze=!0,D.over=!1,D.cool=1,D.mood="";for(let a=0;a<=61;a++){let o=!1;for(let l of[D.t-a/60,D.t+a/60])if(l>=0&&l<=1&&fs(D.s,l)<.1){D.t=D.want=l,o=!0;break}if(o)break}xt="play";let[s,r]=ni(D.s);Lt.puff(s,.6,r,"#e8f8ff",18,{up:2.2,s:2})}}else if(i==="skip")await Je.reward("skip")&&(fr=0,He.at=Math.max(He.at,n+1),ds(),Si(n+1));else if(i==="hint"&&xt==="play"&&!D.over&&D.hint<=0){let s=!0;Je.canReward&&D.n>5&&(xt="pause",s=await Je.reward("hint"),xt="play"),s&&(D.hint=14)}}finally{Pa=!1}}function Wp(){pt("#snd").innerHTML=je(He.sound?"on":"off"),pt("#pz").innerHTML=je("menu"),pt("#hint").innerHTML=je("hint")+(Je.canReward&&D&&D.n>5?`<em>${je("ad")}</em>`:"")}var dr={};function Gu(){let i=innerWidth,e=innerHeight,t=i>e,n=yn(e*(t?.2:.15),58,150);dr={w:i,h:e,cx:i/2,rx:t?yn(i/2-185,150,520):Math.min(i*.4,420),y0:n*.98+(t?0:e*.055),ry:n*.62},pt("#arc").setAttribute("viewBox",`0 0 ${i} ${e}`);let r="";for(let a=0;a<=40;a++){let[o,l]=nc(a/40);r+=(a?"L":"M")+o.toFixed(1)+" "+l.toFixed(1)}pt("#line").setAttribute("d",r),Lt.resize(i,e,t?n*.72:n+e*.07,D&&D.demo?0:e*(t?.03:.06)),document.documentElement.style.setProperty("--u",yn(Math.min(i,e*1.15)/100,3.4,8)+"px")}function nc(i){let e=Math.PI*(.08+.84*i);return[dr.cx+Math.cos(e)*dr.rx,dr.y0-Math.sin(e)*dr.ry]}function Uu(){let[i,e]=nc(D.t),t=pt("#sun");t.style.transform=`translate(${i}px,${e}px) rotate(${hr*14}deg)`;let n=pt("#ghost");if(D.ghost!=null){let[r,a]=nc(D.ghost);n.style.transform=`translate(${r}px,${a}px)`,n.className="on"}else n.className="";pt("#sky").style.background=`linear-gradient(${Lt.sky[0]},${Lt.sky[1]} 75%)`;let s=pt("#cool i");if(s.style.width=D.cool*100+"%",s.className=D.mood==="hot"?"hot":"",D.day!==null&&!D.over){let r=D.clock.toFixed(1)+" s";r!==Uu.c&&(pt("#no").textContent=Uu.c=r)}if(D.tipKey==="drag"){let r=hr*1.1%2,a=r<1?r:2-r,[o,l]=nc(yn(D.t+.18*(a*2-1)+.12,0,1));pt("#hand").style.transform=`translate(${o}px,${l}px)`,D.moved>.12&&Bu(!0)}}var $t=null,ac=!0;function Hu(){let i=pt("#view"),e=s=>{if(!(xt!=="play"||$t||ac)){wt.wake(),$t={id:s.pointerId,x:s.clientX,x0:s.clientX,y0:s.clientY,at:performance.now(),far:!1,t:D.want};try{i.setPointerCapture(s.pointerId)}catch{}}};i.addEventListener("pointerdown",e),i.addEventListener("pointermove",s=>{!$t||s.pointerId!==$t.id||xt!=="play"||(Math.hypot(s.clientX-$t.x0,s.clientY-$t.y0)>9&&($t.far=!0),$t.far&&(D.want=yn($t.t-(s.clientX-$t.x0)/(dr.rx*1.9),0,1),(D.want===0||D.want===1)&&($t.t=D.want,$t.x0=s.clientX)))});let t=s=>{!$t||s.pointerId!==$t.id||(!$t.far&&performance.now()-$t.at<350&&s.type==="pointerup"&&Fp(),$t=null)};i.addEventListener("pointerup",t),i.addEventListener("pointercancel",t),addEventListener("contextmenu",s=>s.preventDefault()),addEventListener("selectstart",s=>s.preventDefault()),document.addEventListener("touchmove",s=>{s.target.closest(".scroll")||s.preventDefault()},{passive:!1});let n={};addEventListener("keydown",s=>{let r=s.code;if(["ArrowLeft","ArrowRight","ArrowUp","ArrowDown","Space"].includes(r)&&s.preventDefault(),!s.repeat){if(n[r]=!0,wt.wake(),r==="Space"||r==="Enter")if(xt==="play")Fp();else{let a=pt("#panel .go")||xt==="menu"&&!pt("#panel").className&&pt("#title .go");a&&a.click()}r==="KeyP"&&(xt==="play"?tc():xt==="pause"&&!Pa&&ka("resume")),r==="KeyR"&&(xt==="play"||xt==="end")&&!Pa&&ka("again"),r==="KeyM"&&ka("snd",0,pt("#snd"))}}),addEventListener("keyup",s=>n[s.code]=!1),addEventListener("blur",()=>{for(let s in n)n[s]=!1}),Hu.keys=s=>{if(xt!=="play")return;let r=(n.ArrowLeft||n.KeyA?1:0)-(n.ArrowRight||n.KeyD?1:0);r&&(D.want=yn(D.want+r*s*.62,0,1))},document.addEventListener("click",s=>{let r=s.target.closest("[data-a]");r&&(r.blur(),r.dataset.a==="pause"?(wt.wake(),tc()):ka(r.dataset.a,r.dataset.v,r))}),addEventListener("resize",Gu),document.addEventListener("visibilitychange",()=>{wt.apply(),document.hidden&&tc()}),Je.onAudio=()=>wt.apply(),Je.onPause=()=>wt.apply()}function Xp(i){requestAnimationFrame(Xp);let e=Math.min(.05,(i-Dp)/1e3||0);if(Dp=i,Je.paused||!D)return;ac&&(e=0),xt==="pause"&&(e=0),hr+=e,Hu.keys(e),D.demo&&(D.want=.5+.42*Math.sin(hr*.45)),Gp(e);let[t,n]=ni(D.s);Lt.pose(t,n,D.demo?0:D.turn,D.cool,D.w,D.demo?"":D.mood,hr),Lt.draw(e,hr),Uu()}async function $2(){await Je.init(),Fe=Ca[Je.lang]||Ca.en,document.documentElement.lang=Ca[Je.lang]?Je.lang:"en",Je.progress(5);let i=await Je.load();i&&typeof i=="object"&&Object.assign(He,i),He.at=yn(He.at|0,0,ei.length-1),wt.on=He.sound,Lt=new Zl(pt("#view"));let e=0;await Promise.all([Lt.load(t=>{e=t,Je.progress(5+70*t)}),wt.load(["tap","s1","s2","dash","open","shut","drip","melt","star","win"]),document.fonts.load("600 20px Fredoka").catch(()=>{})]),Lt.setHat(He.hat),Je.progress(95),Hu(),He.at===0&&!He.stars[0]?Si(0):ur(),Wp(),Gu(),requestAnimationFrame(Xp),requestAnimationFrame(()=>requestAnimationFrame(async()=>{Je.progress(100),pt("#load").remove(),await Je.ready(),ac=!1}))}function K2(i,e,t={}){let n=[Hp,Ou];mr(i,t),xt="sim",D.sim=!0;let s=0,r=0,a=0,o=0,l=1/60;for(;s<(t.max||150)&&!D.over;){if(s+=l,r-=l,e==="good"||e==="clumsy"){if(r<=0){r=e==="good"?.12:.45+.3*((i*7+Math.floor(s*3))%5)/5;let c=sc();if(c&&!c.fail)D.want=yn(Fu(c,e==="clumsy"?4:2)+(e==="clumsy"?((i*13+Math.floor(s*7))%7/7-.5)*.09:0),0,1);else{let h=Z2();h!=null&&fs(D.s)>=Ui?D.want=h:D.dash<=0&&D.rest<=0&&(D.dash=.36,D.rest=Nu,D.cool=Math.max(.02,D.cool-Lu),o++)}}}else e==="sweep"?D.want=.5-.5*Math.cos(s*(t.speed||.5)):e==="dash"&&D.dash<=0&&D.rest<=0&&(D.dash=.36,D.rest=Nu,D.cool=Math.max(.02,D.cool-Lu),o++);Gp(l)}return{n:i+1,won:D.over&&D.cool>0,time:+s.toFixed(1),cool:+D.cool.toFixed(2),s:+D.s.toFixed(1),dashes:o}}function Z2(){for(let i=1;i<60;i++)for(let e of[D.t-i/60,D.t+i/60])if(e>=0&&e<=1&&fs(D.s,e)<Ui-.1)return e;return null}/^(127\.|localhost)/.test(location.hostname)&&(window.__snow={get held(){return ac},sim:K2,test(i){Fi(),i==="menu"?ur():i==="levels"?ec():i==="hats"?Du():i==="day"?(mr(pr,{day:0}),D.clock=12.34,He.day={n:-1,row:11,best:1},xt="end",Vp()):(mr(30),i==="pause"&&tc(),i==="lose"&&(fr=3,Object.defineProperty(Je,"canReward",{value:!0,configurable:!0}),Ou.now=1,Oi(`<h2>${Fe.lost}</h2><button class="b ad">${je("ad")}<span>${Fe.freeze}</span></button><button class="b ad">${je("ad")}<span>${Fe.skip}</span></button><div class="row"><button class="b s">${je("map")}</button><button class="b go">${je("again")}<span>${Fe.again}</span></button></div>`,"lose")),i==="tip"&&ti(Fe.gate,9e3),i==="card"&&La(2,()=>{}))},get g(){return D},get mode(){return xt},get save(){return He},act:ka,plan:()=>sc(),next:Fu,world:()=>Lt});$2();})();
