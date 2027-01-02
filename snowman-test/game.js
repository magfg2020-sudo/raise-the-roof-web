(()=>{var Jd=0,ih=1,jd=2;var os=1,Qd=2,Js=3,Kn=0,cn=1,Qt=2,ls=0,js=1,sh=2,rh=3,ah=4,ef=5;var cs=100,tf=101,nf=102,sf=103,rf=104,af=200,of=201,lf=202,cf=203,oh=204,lh=205,hf=206,uf=207,df=208,ff=209,pf=210,mf=211,gf=212,xf=213,_f=214,vo=0,Mo=1,So=2,Cs=3,bo=4,wo=5,To=6,Ao=7,jo=0,yf=1,vf=2,An=0,ch=1,hh=2,uh=3,dh=4,fh=5,ph=6,mh=7,Gc="attached",Mf="detached",gh=300,Mi=301,Di=302,da=303,fa=304,ki=1e3,bn=1001,ks=1002,bt=1003,Qs=1004;var pa=1005;var Ht=1006,Qo=1007;var Zn=1008;var dn=1009,xh=1010,_h=1011,er=1012,el=1013,Dn=1014,en=1015,Un=1016,tl=1017,nl=1018,hs=1020,yh=35902,vh=35899,Mh=1021,Sh=1022,En=1023,Vn=1026,Jn=1027,il=1028,sl=1029,Ui=1030,rl=1031;var al=1033,ma=33776,ga=33777,xa=33778,_a=33779,ol=35840,ll=35841,cl=35842,hl=35843,ul=36196,dl=37492,fl=37496,pl=37488,ml=37489,ya=37490,gl=37491,xl=37808,_l=37809,yl=37810,vl=37811,Ml=37812,Sl=37813,bl=37814,wl=37815,Tl=37816,Al=37817,El=37818,Rl=37819,zl=37820,Cl=37821,kl=36492,Il=36494,Pl=36495,Ll=36283,Nl=36284,va=36285,Dl=36286;var Ji=2300,ji=2301,_o=2302,Hc=2303,Vc=2400,Wc=2401,Xc=2402,Sf=2500;var bh=0,Ma=1,tr=2,bf=3200;var Sa=0,wf=1,Si="",Bt="srgb",an="srgb-linear",Pr="linear",gt="srgb";var yo=7680;var Tf=519,Af=512,Ef=513,Rf=514,wh=515,zf=516,Cf=517,Th=518,Ah=519,Eh=35044;var Rh="300 es",wn=2e3,Is=2001;function jp(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}var Qp={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(Qp.Float16Array=Float16Array);function e0(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function Ps(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function kf(){let i=Ps("canvas");return i.style.display="block",i}var nd={},Ls=null;function Lr(...i){let e="THREE."+i.shift();Ls?Ls("log",e,...i):console.log(e,...i)}function If(i){let e=i[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=i[1];t&&t.isStackTrace?i[0]+=" "+t.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function ke(...i){i=If(i);let e="THREE."+i.shift();if(Ls)Ls("warn",e,...i);else{let t=i[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...i)}}function Ge(...i){i=If(i);let e="THREE."+i.shift();if(Ls)Ls("error",e,...i);else{let t=i[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...i)}}function Tn(...i){let e=i.join(" ");e in nd||(nd[e]=!0,ke(...i))}function Pf(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}var Lf={[vo]:vo,[So]:To,[bo]:bo,[Cs]:wo,[Mo]:Mo,[To]:So,[Ao]:Ao,[wo]:Cs},Wn=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let s=n[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,e);e.target=null}}},Jt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],id=1234567,zr=Math.PI/180,Qi=180/Math.PI;function Fn(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Jt[i&255]+Jt[i>>8&255]+Jt[i>>16&255]+Jt[i>>24&255]+"-"+Jt[e&255]+Jt[e>>8&255]+"-"+Jt[e>>16&15|64]+Jt[e>>24&255]+"-"+Jt[t&63|128]+Jt[t>>8&255]+"-"+Jt[t>>16&255]+Jt[t>>24&255]+Jt[n&255]+Jt[n>>8&255]+Jt[n>>16&255]+Jt[n>>24&255]).toLowerCase()}function et(i,e,t){return Math.max(e,Math.min(t,i))}function zh(i,e){return(i%e+e)%e}function t0(i,e,t,n,s){return n+(i-e)*(s-n)/(t-e)}function n0(i,e,t){return i!==e?(t-i)/(e-i):0}function Cr(i,e,t){return(1-t)*i+t*e}function i0(i,e,t,n){return Cr(i,e,1-Math.exp(-t*n))}function s0(i,e=1){return e-Math.abs(zh(i,e*2)-e)}function r0(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*(3-2*i))}function a0(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*i*(i*(i*6-15)+10))}function o0(i,e){return i+Math.floor(Math.random()*(e-i+1))}function l0(i,e){return i+Math.random()*(e-i)}function c0(i){return i*(.5-Math.random())}function h0(i){i!==void 0&&(id=i);let e=id+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function u0(i){return i*zr}function d0(i){return i*Qi}function f0(i){return i>0&&Number.isInteger(i)&&2**Math.round(Math.log2(i))===i}function p0(i){return Math.pow(2,Math.ceil(Math.log2(i)))}function ba(i){return Math.pow(2,Math.floor(Math.log2(i)))}function m0(i,e,t,n,s){let r=Math.cos,a=Math.sin,o=r(t/2),l=a(t/2),c=r((e+n)/2),h=a((e+n)/2),u=r((e-n)/2),d=a((e-n)/2),f=r((n-e)/2),p=a((n-e)/2);switch(s){case"XYX":i.set(o*h,l*u,l*d,o*c);break;case"YZY":i.set(l*d,o*h,l*u,o*c);break;case"ZXZ":i.set(l*u,l*d,o*h,o*c);break;case"XZX":i.set(o*h,l*p,l*f,o*c);break;case"YXY":i.set(l*f,o*h,l*p,o*c);break;case"ZYZ":i.set(l*p,l*f,o*h,o*c);break;default:ke("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Ul(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Ch(i,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return i;let t=Ul(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/t,-1)}function kh(i,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return i;let t=Ul(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*t)}var Fl={DEG2RAD:zr,RAD2DEG:Qi,generateUUID:Fn,clamp:et,euclideanModulo:zh,mapLinear:t0,inverseLerp:n0,lerp:Cr,damp:i0,pingpong:s0,smoothstep:r0,smootherstep:a0,randInt:o0,randFloat:l0,randFloatSpread:c0,seededRandom:h0,degToRad:u0,radToDeg:d0,isPowerOfTwo:f0,ceilPowerOfTwo:p0,floorPowerOfTwo:ba,setQuaternionFromProperEuler:m0,normalize:kh,denormalize:Ch},Uh=class Uh{constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=et(this.x,e.x,t.x),this.y=et(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=et(this.x,e,t),this.y=et(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(et(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(et(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*n-a*s+e.x,this.y=r*s+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};Uh.prototype.isVector2=!0;var re=Uh,mn=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,a,o){let l=n[s+0],c=n[s+1],h=n[s+2],u=n[s+3],d=r[a+0],f=r[a+1],p=r[a+2],y=r[a+3];if(u!==y||l!==d||c!==f||h!==p){let g=l*d+c*f+h*p+u*y;g<0&&(d=-d,f=-f,p=-p,y=-y,g=-g);let x=1-o;if(g<.9995){let S=Math.acos(g),A=Math.sin(S);x=Math.sin(x*S)/A,o=Math.sin(o*S)/A,l=l*x+d*o,c=c*x+f*o,h=h*x+p*o,u=u*x+y*o}else{l=l*x+d*o,c=c*x+f*o,h=h*x+p*o,u=u*x+y*o;let S=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=S,c*=S,h*=S,u*=S}}e[t]=l,e[t+1]=c,e[t+2]=h,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,s,r,a){let o=n[s],l=n[s+1],c=n[s+2],h=n[s+3],u=r[a],d=r[a+1],f=r[a+2],p=r[a+3];return e[t]=o*p+h*u+l*f-c*d,e[t+1]=l*p+h*d+c*u-o*f,e[t+2]=c*p+h*f+o*d-l*u,e[t+3]=h*p-o*u-l*d-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,r=e._z,a=e._order,o=Math.cos,l=Math.sin,c=o(n/2),h=o(s/2),u=o(r/2),d=l(n/2),f=l(s/2),p=l(r/2);switch(a){case"XYZ":this._x=d*h*u+c*f*p,this._y=c*f*u-d*h*p,this._z=c*h*p+d*f*u,this._w=c*h*u-d*f*p;break;case"YXZ":this._x=d*h*u+c*f*p,this._y=c*f*u-d*h*p,this._z=c*h*p-d*f*u,this._w=c*h*u+d*f*p;break;case"ZXY":this._x=d*h*u-c*f*p,this._y=c*f*u+d*h*p,this._z=c*h*p+d*f*u,this._w=c*h*u-d*f*p;break;case"ZYX":this._x=d*h*u-c*f*p,this._y=c*f*u+d*h*p,this._z=c*h*p-d*f*u,this._w=c*h*u+d*f*p;break;case"YZX":this._x=d*h*u+c*f*p,this._y=c*f*u+d*h*p,this._z=c*h*p-d*f*u,this._w=c*h*u-d*f*p;break;case"XZY":this._x=d*h*u-c*f*p,this._y=c*f*u-d*h*p,this._z=c*h*p+d*f*u,this._w=c*h*u+d*f*p;break;default:ke("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],r=t[8],a=t[1],o=t[5],l=t[9],c=t[2],h=t[6],u=t[10],d=n+o+u;if(d>0){let f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(h-l)*f,this._y=(r-c)*f,this._z=(a-s)*f}else if(n>o&&n>u){let f=2*Math.sqrt(1+n-o-u);this._w=(h-l)/f,this._x=.25*f,this._y=(s+a)/f,this._z=(r+c)/f}else if(o>u){let f=2*Math.sqrt(1+o-n-u);this._w=(r-c)/f,this._x=(s+a)/f,this._y=.25*f,this._z=(l+h)/f}else{let f=2*Math.sqrt(1+u-n-o);this._w=(a-s)/f,this._x=(r+c)/f,this._y=(l+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(et(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,r=e._z,a=e._w,o=t._x,l=t._y,c=t._z,h=t._w;return this._x=n*h+a*o+s*c-r*l,this._y=s*h+a*l+r*o-n*c,this._z=r*h+a*c+n*l-s*o,this._w=a*h-n*o-s*l-r*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,s=e._y,r=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,s=-s,r=-r,a=-a,o=-o);let l=1-t;if(o<.9995){let c=Math.acos(o),h=Math.sin(c);l=Math.sin(l*c)/h,t=Math.sin(t*c)/h,this._x=this._x*l+n*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+a*t,this._onChangeCallback()}else this._x=this._x*l+n*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},Fh=class Fh{constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(sd.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(sd.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=e.elements,a=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,r=e.x,a=e.y,o=e.z,l=e.w,c=2*(a*s-o*n),h=2*(o*t-r*s),u=2*(r*n-a*t);return this.x=t+l*c+a*u-o*h,this.y=n+l*h+o*c-r*u,this.z=s+l*u+r*h-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=et(this.x,e.x,t.x),this.y=et(this.y,e.y,t.y),this.z=et(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=et(this.x,e,t),this.y=et(this.y,e,t),this.z=et(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(et(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,r=e.z,a=t.x,o=t.y,l=t.z;return this.x=s*l-r*o,this.y=r*a-n*l,this.z=n*o-s*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return dc.copy(this).projectOnVector(e),this.sub(dc)}reflect(e){return this.sub(dc.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(et(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};Fh.prototype.isVector3=!0;var D=Fh,dc=new D,sd=new mn,Oh=class Oh{constructor(e,t,n,s,r,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,l,c)}set(e,t,n,s,r,a,o,l,c){let h=this.elements;return h[0]=e,h[1]=s,h[2]=o,h[3]=t,h[4]=r,h[5]=l,h[6]=n,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],h=n[4],u=n[7],d=n[2],f=n[5],p=n[8],y=s[0],g=s[3],x=s[6],S=s[1],A=s[4],_=s[7],T=s[2],v=s[5],m=s[8];return r[0]=a*y+o*S+l*T,r[3]=a*g+o*A+l*v,r[6]=a*x+o*_+l*m,r[1]=c*y+h*S+u*T,r[4]=c*g+h*A+u*v,r[7]=c*x+h*_+u*m,r[2]=d*y+f*S+p*T,r[5]=d*g+f*A+p*v,r[8]=d*x+f*_+p*m,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8];return t*a*h-t*o*c-n*r*h+n*o*l+s*r*c-s*a*l}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],u=h*a-o*c,d=o*l-h*r,f=c*r-a*l,p=t*u+n*d+s*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let y=1/p;return e[0]=u*y,e[1]=(s*c-h*n)*y,e[2]=(o*n-s*a)*y,e[3]=d*y,e[4]=(h*t-s*l)*y,e[5]=(s*r-o*t)*y,e[6]=f*y,e[7]=(n*l-c*t)*y,e[8]=(a*t-n*r)*y,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*a+c*o)+a+e,-s*c,s*l,-s*(-c*a+l*o)+o+t,0,0,1),this}scale(e,t){return Tn("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(fc.makeScale(e,t)),this}rotate(e){return Tn("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(fc.makeRotation(-e)),this}translate(e,t){return Tn("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(fc.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}};Oh.prototype.isMatrix3=!0;var qe=Oh,fc=new qe,rd=new qe().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),ad=new qe().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function g0(){let i={enabled:!0,workingColorSpace:an,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===gt&&(s.r=ui(s.r),s.g=ui(s.g),s.b=ui(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===gt&&(s.r=zs(s.r),s.g=zs(s.g),s.b=zs(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Si?Pr:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[an]:{primaries:e,whitePoint:n,transfer:Pr,toXYZ:rd,fromXYZ:ad,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Bt},outputColorSpaceConfig:{drawingBufferColorSpace:Bt}},[Bt]:{primaries:e,whitePoint:n,transfer:gt,toXYZ:rd,fromXYZ:ad,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Bt}}}),i}var it=g0();function ui(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function zs(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var ms,Eo=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{ms===void 0&&(ms=Ps("canvas")),ms.width=e.width,ms.height=e.height;let s=ms.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),n=ms}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Ps("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=ui(r[a]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(ui(t[n]/255)*255):t[n]=ui(t[n]);return{data:t,width:e.width,height:e.height}}else return ke("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},x0=0,Ns=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:x0++}),this.uuid=Fn(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(pc(s[a].image)):r.push(pc(s[a]))}else r=pc(s);n.url=r}return t||(e.images[this.uuid]=n),n}};function pc(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Eo.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(ke("Texture: Unable to serialize Texture."),{})}var _0=0,mc=new D,Yt=class i extends Wn{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=bn,s=bn,r=Ht,a=Zn,o=En,l=dn,c=i.DEFAULT_ANISOTROPY,h=Si){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:_0++}),this.uuid=Fn(),this.name="",this.source=new Ns(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new re(0,0),this.repeat=new re(1,1),this.center=new re(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new qe,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(mc).x}get height(){return this.source.getSize(mc).y}get depth(){return this.source.getSize(mc).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){ke(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){ke(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==gh)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case ki:e.x=e.x-Math.floor(e.x);break;case bn:e.x=e.x<0?0:1;break;case ks:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case ki:e.y=e.y-Math.floor(e.y);break;case bn:e.y=e.y<0?0:1;break;case ks:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Yt.DEFAULT_IMAGE=null;Yt.DEFAULT_MAPPING=gh;Yt.DEFAULT_ANISOTROPY=1;var Bh=class Bh{constructor(e=0,t=0,n=0,s=1){this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*t+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*t+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*t+a[7]*n+a[11]*s+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){let t=et(e.w,-1,1);this.w=2*Math.acos(t);let n=Math.sqrt(1-t*t);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/n,this.y=e.y/n,this.z=e.z/n),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r,l=e.elements,c=l[0],h=l[4],u=l[8],d=l[1],f=l[5],p=l[9],y=l[2],g=l[6],x=l[10];if(Math.abs(h-d)<.01&&Math.abs(u-y)<.01&&Math.abs(p-g)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+y)<.1&&Math.abs(p+g)<.1&&Math.abs(c+f+x-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let A=(c+1)/2,_=(f+1)/2,T=(x+1)/2,v=(h+d)/4,m=(u+y)/4,w=(p+g)/4;return A>_&&A>T?A<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(A),s=v/n,r=m/n):_>T?_<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(_),n=v/s,r=w/s):T<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(T),n=m/r,s=w/r),this.set(n,s,r,t),this}let S=Math.sqrt((g-p)*(g-p)+(u-y)*(u-y)+(d-h)*(d-h));return Math.abs(S)<.001&&(S=1),this.x=(g-p)/S,this.y=(u-y)/S,this.z=(d-h)/S,this.w=Math.acos((c+f+x-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=et(this.x,e.x,t.x),this.y=et(this.y,e.y,t.y),this.z=et(this.z,e.z,t.z),this.w=et(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=et(this.x,e,t),this.y=et(this.y,e,t),this.z=et(this.z,e,t),this.w=et(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(et(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};Bh.prototype.isVector4=!0;var dt=Bh,Ro=class extends Wn{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Ht,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new dt(0,0,e,t),this.scissorTest=!1,this.viewport=new dt(0,0,e,t),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new Yt({width:e,height:t,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:Ht,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,a=this.textures.length;r<a;r++){let o=this.textures[r],l=o.images?o.images[0]:o.image;l.width=e,l.height=t,l.depth=n,o.isData3DTexture!==!0&&(o.isArrayTexture=l.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=e,s.image.height=t,s.image.depth=n),this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new Ns(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},gn=class extends Ro{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},Nr=class extends Yt{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=bt,this.minFilter=bt,this.wrapR=bn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var zo=class extends Yt{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=bt,this.minFilter=bt,this.wrapR=bn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var Jo=class Jo{constructor(e,t,n,s,r,a,o,l,c,h,u,d,f,p,y,g){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,l,c,h,u,d,f,p,y,g)}set(e,t,n,s,r,a,o,l,c,h,u,d,f,p,y,g){let x=this.elements;return x[0]=e,x[4]=t,x[8]=n,x[12]=s,x[1]=r,x[5]=a,x[9]=o,x[13]=l,x[2]=c,x[6]=h,x[10]=u,x[14]=d,x[3]=f,x[7]=p,x[11]=y,x[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Jo().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,s=1/gs.setFromMatrixColumn(e,0).length(),r=1/gs.setFromMatrixColumn(e,1).length(),a=1/gs.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,r=e.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(e.order==="XYZ"){let d=a*h,f=a*u,p=o*h,y=o*u;t[0]=l*h,t[4]=-l*u,t[8]=c,t[1]=f+p*c,t[5]=d-y*c,t[9]=-o*l,t[2]=y-d*c,t[6]=p+f*c,t[10]=a*l}else if(e.order==="YXZ"){let d=l*h,f=l*u,p=c*h,y=c*u;t[0]=d+y*o,t[4]=p*o-f,t[8]=a*c,t[1]=a*u,t[5]=a*h,t[9]=-o,t[2]=f*o-p,t[6]=y+d*o,t[10]=a*l}else if(e.order==="ZXY"){let d=l*h,f=l*u,p=c*h,y=c*u;t[0]=d-y*o,t[4]=-a*u,t[8]=p+f*o,t[1]=f+p*o,t[5]=a*h,t[9]=y-d*o,t[2]=-a*c,t[6]=o,t[10]=a*l}else if(e.order==="ZYX"){let d=a*h,f=a*u,p=o*h,y=o*u;t[0]=l*h,t[4]=p*c-f,t[8]=d*c+y,t[1]=l*u,t[5]=y*c+d,t[9]=f*c-p,t[2]=-c,t[6]=o*l,t[10]=a*l}else if(e.order==="YZX"){let d=a*l,f=a*c,p=o*l,y=o*c;t[0]=l*h,t[4]=y-d*u,t[8]=p*u+f,t[1]=u,t[5]=a*h,t[9]=-o*h,t[2]=-c*h,t[6]=f*u+p,t[10]=d-y*u}else if(e.order==="XZY"){let d=a*l,f=a*c,p=o*l,y=o*c;t[0]=l*h,t[4]=-u,t[8]=c*h,t[1]=d*u+y,t[5]=a*h,t[9]=f*u-p,t[2]=p*u-f,t[6]=o*h,t[10]=y*u+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(y0,e,v0)}lookAt(e,t,n){let s=this.elements;return fn.subVectors(e,t),fn.lengthSq()===0&&(fn.z=1),fn.normalize(),Ai.crossVectors(n,fn),Ai.lengthSq()===0&&(Math.abs(n.z)===1?fn.x+=1e-4:fn.z+=1e-4,fn.normalize(),Ai.crossVectors(n,fn)),Ai.normalize(),Oa.crossVectors(fn,Ai),s[0]=Ai.x,s[4]=Oa.x,s[8]=fn.x,s[1]=Ai.y,s[5]=Oa.y,s[9]=fn.y,s[2]=Ai.z,s[6]=Oa.z,s[10]=fn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],h=n[1],u=n[5],d=n[9],f=n[13],p=n[2],y=n[6],g=n[10],x=n[14],S=n[3],A=n[7],_=n[11],T=n[15],v=s[0],m=s[4],w=s[8],E=s[12],R=s[1],I=s[5],U=s[9],P=s[13],G=s[2],V=s[6],Y=s[10],B=s[14],J=s[3],X=s[7],Q=s[11],ce=s[15];return r[0]=a*v+o*R+l*G+c*J,r[4]=a*m+o*I+l*V+c*X,r[8]=a*w+o*U+l*Y+c*Q,r[12]=a*E+o*P+l*B+c*ce,r[1]=h*v+u*R+d*G+f*J,r[5]=h*m+u*I+d*V+f*X,r[9]=h*w+u*U+d*Y+f*Q,r[13]=h*E+u*P+d*B+f*ce,r[2]=p*v+y*R+g*G+x*J,r[6]=p*m+y*I+g*V+x*X,r[10]=p*w+y*U+g*Y+x*Q,r[14]=p*E+y*P+g*B+x*ce,r[3]=S*v+A*R+_*G+T*J,r[7]=S*m+A*I+_*V+T*X,r[11]=S*w+A*U+_*Y+T*Q,r[15]=S*E+A*P+_*B+T*ce,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],a=e[1],o=e[5],l=e[9],c=e[13],h=e[2],u=e[6],d=e[10],f=e[14],p=e[3],y=e[7],g=e[11],x=e[15],S=l*f-c*d,A=o*f-c*u,_=o*d-l*u,T=a*f-c*h,v=a*d-l*h,m=a*u-o*h;return t*(y*S-g*A+x*_)-n*(p*S-g*T+x*v)+s*(p*A-y*T+x*m)-r*(p*_-y*v+g*m)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[1],a=e[5],o=e[9],l=e[2],c=e[6],h=e[10];return t*(a*h-o*c)-n*(r*h-o*l)+s*(r*c-a*l)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],u=e[9],d=e[10],f=e[11],p=e[12],y=e[13],g=e[14],x=e[15],S=t*o-n*a,A=t*l-s*a,_=t*c-r*a,T=n*l-s*o,v=n*c-r*o,m=s*c-r*l,w=h*y-u*p,E=h*g-d*p,R=h*x-f*p,I=u*g-d*y,U=u*x-f*y,P=d*x-f*g,G=S*P-A*U+_*I+T*R-v*E+m*w;if(G===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let V=1/G;return e[0]=(o*P-l*U+c*I)*V,e[1]=(s*U-n*P-r*I)*V,e[2]=(y*m-g*v+x*T)*V,e[3]=(d*v-u*m-f*T)*V,e[4]=(l*R-a*P-c*E)*V,e[5]=(t*P-s*R+r*E)*V,e[6]=(g*_-p*m-x*A)*V,e[7]=(h*m-d*_+f*A)*V,e[8]=(a*U-o*R+c*w)*V,e[9]=(n*R-t*U-r*w)*V,e[10]=(p*v-y*_+x*S)*V,e[11]=(u*_-h*v-f*S)*V,e[12]=(o*E-a*I-l*w)*V,e[13]=(t*I-n*E+s*w)*V,e[14]=(y*A-p*T-g*S)*V,e[15]=(h*T-u*A+d*S)*V,this}scale(e){let t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),r=1-n,a=e.x,o=e.y,l=e.z,c=r*a,h=r*o;return this.set(c*a+n,c*o-s*l,c*l+s*o,0,c*o+s*l,h*o+n,h*l-s*a,0,c*l-s*o,h*l+s*a,r*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,a){return this.set(1,n,r,0,e,1,a,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,r=t._x,a=t._y,o=t._z,l=t._w,c=r+r,h=a+a,u=o+o,d=r*c,f=r*h,p=r*u,y=a*h,g=a*u,x=o*u,S=l*c,A=l*h,_=l*u,T=n.x,v=n.y,m=n.z;return s[0]=(1-(y+x))*T,s[1]=(f+_)*T,s[2]=(p-A)*T,s[3]=0,s[4]=(f-_)*v,s[5]=(1-(d+x))*v,s[6]=(g+S)*v,s[7]=0,s[8]=(p+A)*m,s[9]=(g-S)*m,s[10]=(1-(d+y))*m,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),t.identity(),this;let a=gs.set(s[0],s[1],s[2]).length(),o=gs.set(s[4],s[5],s[6]).length(),l=gs.set(s[8],s[9],s[10]).length();r<0&&(a=-a),kn.copy(this);let c=1/a,h=1/o,u=1/l;return kn.elements[0]*=c,kn.elements[1]*=c,kn.elements[2]*=c,kn.elements[4]*=h,kn.elements[5]*=h,kn.elements[6]*=h,kn.elements[8]*=u,kn.elements[9]*=u,kn.elements[10]*=u,t.setFromRotationMatrix(kn),n.x=a,n.y=o,n.z=l,this}makePerspective(e,t,n,s,r,a,o=wn,l=!1){let c=this.elements,h=2*r/(t-e),u=2*r/(n-s),d=(t+e)/(t-e),f=(n+s)/(n-s),p,y;if(l)p=r/(a-r),y=a*r/(a-r);else if(o===wn)p=-(a+r)/(a-r),y=-2*a*r/(a-r);else if(o===Is)p=-a/(a-r),y=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=u,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=y,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,s,r,a,o=wn,l=!1){let c=this.elements,h=2/(t-e),u=2/(n-s),d=-(t+e)/(t-e),f=-(n+s)/(n-s),p,y;if(l)p=1/(a-r),y=a/(a-r);else if(o===wn)p=-2/(a-r),y=-(a+r)/(a-r);else if(o===Is)p=-1/(a-r),y=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=u,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=p,c[14]=y,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}};Jo.prototype.isMatrix4=!0;var Ke=Jo,gs=new D,kn=new Ke,y0=new D(0,0,0),v0=new D(1,1,1),Ai=new D,Oa=new D,fn=new D,od=new Ke,ld=new mn,Xn=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],h=s[9],u=s[2],d=s[6],f=s[10];switch(t){case"XYZ":this._y=Math.asin(et(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-et(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(et(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-et(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(et(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(o,f));break;case"XZY":this._z=Math.asin(-et(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,f),this._y=0);break;default:ke("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return od.makeRotationFromQuaternion(e),this.setFromRotationMatrix(od,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return ld.setFromEuler(this),this.setFromQuaternion(ld,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Xn.DEFAULT_ORDER="XYZ";var Dr=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},M0=0,cd=new D,xs=new mn,ri=new Ke,Ba=new D,_r=new D,S0=new D,b0=new mn,hd=new D(1,0,0),ud=new D(0,1,0),dd=new D(0,0,1),fd={type:"added"},w0={type:"removed"},_s={type:"childadded",child:null},gc={type:"childremoved",child:null},xc=!0,_c=!0,It=class i extends Wn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:M0++}),this.uuid=Fn(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new D,t=new Xn,n=new mn,s=new D(1,1,1);function r(){n.setFromEuler(t,!1)}function a(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Ke},normalMatrix:{value:new qe}}),this.matrix=new Ke,this.matrixWorld=new Ke,this.matrixAutoUpdate=xc,this.matrixWorldAutoUpdate=_c,this.matrixWorldNeedsUpdate=!1,this.layers=new Dr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return xs.setFromAxisAngle(e,t),this.quaternion.multiply(xs),this}rotateOnWorldAxis(e,t){return xs.setFromAxisAngle(e,t),this.quaternion.premultiply(xs),this}rotateX(e){return this.rotateOnAxis(hd,e)}rotateY(e){return this.rotateOnAxis(ud,e)}rotateZ(e){return this.rotateOnAxis(dd,e)}translateOnAxis(e,t){return cd.copy(e).applyQuaternion(this.quaternion),this.position.add(cd.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(hd,e)}translateY(e){return this.translateOnAxis(ud,e)}translateZ(e){return this.translateOnAxis(dd,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(ri.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Ba.copy(e):Ba.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),_r.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ri.lookAt(_r,Ba,this.up):ri.lookAt(Ba,_r,this.up),this.quaternion.setFromRotationMatrix(ri),s&&(ri.extractRotation(s.matrixWorld),xs.setFromRotationMatrix(ri),this.quaternion.premultiply(xs.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(Ge("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(fd),_s.child=e,this.dispatchEvent(_s),_s.child=null):Ge("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(w0),gc.child=e,this.dispatchEvent(gc),gc.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),ri.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),ri.multiply(e.parent.matrixWorld)),e.applyMatrix4(ri),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(fd),_s.child=e,this.dispatchEvent(_s),_s.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(_r,e,S0),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(_r,b0,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,s=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*n-r[8]*s,r[13]+=n-r[1]*t-r[5]*n-r[9]*s,r[14]+=s-r[2]*t-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,n)}return n}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(e))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];r(e.shapes,u)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(e.materials,this.material[l]));s.material=o}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(e.animations,l))}}if(t){let o=a(e.geometries),l=a(e.materials),c=a(e.textures),h=a(e.images),u=a(e.shapes),d=a(e.skeletons),f=a(e.animations),p=a(e.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),d.length>0&&(n.skeletons=d),f.length>0&&(n.animations=f),p.length>0&&(n.nodes=p)}return n.object=s,n;function a(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return Tn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),xc}static set DEFAULT_MATRIX_AUTO_UPDATE(e){Tn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),xc=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return Tn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),_c}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){Tn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),_c=e}};It.DEFAULT_UP=new D(0,1,0);var qt=class extends It{constructor(){super(),this.isGroup=!0,this.type="Group"}},T0={type:"move"},Ds=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new qt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new qt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new D,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new D),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new qt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new D,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new D,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){a=!0;for(let y of e.hand.values()){let g=t.getJointPose(y,n),x=this._getHandJoint(c,y);g!==null&&(x.matrix.fromArray(g.transform.matrix),x.matrix.decompose(x.position,x.quaternion,x.scale),x.matrixWorldNeedsUpdate=!0,x.jointRadius=g.radius),x.visible=g!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],d=h.position.distanceTo(u.position),f=.02,p=.005;c.inputState.pinching&&d>f+p?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&d<=f-p&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));o!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(T0)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new qt;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},Nf={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},In={h:0,s:0,l:0},Xi={h:0,s:0,l:0};function yc(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var Le=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Bt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,it.colorSpaceToWorking(this,t),this}setRGB(e,t,n,s=it.workingColorSpace){return this.r=e,this.g=t,this.b=n,it.colorSpaceToWorking(this,s),this}setHSL(e,t,n,s=it.workingColorSpace){if(e=zh(e,1),t=et(t,0,1),n=et(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,a=2*n-r;this.r=yc(a,r,e+1/3),this.g=yc(a,r,e),this.b=yc(a,r,e-1/3)}return it.colorSpaceToWorking(this,s),this}setStyle(e,t=Bt){function n(r){r!==void 0&&parseFloat(r)<1&&ke("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,t);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:ke("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);ke("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Bt){let n=Nf[e.toLowerCase()];return n!==void 0?this.setHex(n,t):ke("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=ui(e.r),this.g=ui(e.g),this.b=ui(e.b),this}copyLinearToSRGB(e){return this.r=zs(e.r),this.g=zs(e.g),this.b=zs(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Bt){return it.workingToColorSpace(jt.copy(this),e),Math.round(et(jt.r*255,0,255))*65536+Math.round(et(jt.g*255,0,255))*256+Math.round(et(jt.b*255,0,255))}getHexString(e=Bt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=it.workingColorSpace){it.workingToColorSpace(jt.copy(this),t);let n=jt.r,s=jt.g,r=jt.b,a=Math.max(n,s,r),o=Math.min(n,s,r),l,c,h=(o+a)/2;if(o===a)l=0,c=0;else{let u=a-o;switch(c=h<=.5?u/(a+o):u/(2-a-o),a){case n:l=(s-r)/u+(s<r?6:0);break;case s:l=(r-n)/u+2;break;case r:l=(n-s)/u+4;break}l/=6}return e.h=l,e.s=c,e.l=h,e}getRGB(e,t=it.workingColorSpace){return it.workingToColorSpace(jt.copy(this),t),e.r=jt.r,e.g=jt.g,e.b=jt.b,e}getStyle(e=Bt){it.workingToColorSpace(jt.copy(this),e);let t=jt.r,n=jt.g,s=jt.b;return e!==Bt?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(In),this.setHSL(In.h+e,In.s+t,In.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(In),e.getHSL(Xi),In.s===0&&(In.h=Xi.h),Xi.s===0&&(Xi.h=In.h);let n=Cr(In.h,Xi.h,t),s=Cr(In.s,Xi.s,t),r=Cr(In.l,Xi.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},jt=new Le;Le.NAMES=Nf;var Ur=class extends It{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Xn,this.environmentIntensity=1,this.environmentRotation=new Xn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},Pn=new D,ai=new D,vc=new D,oi=new D,ys=new D,vs=new D,pd=new D,Mc=new D,Sc=new D,bc=new D,wc=new dt,Tc=new dt,Ac=new dt,Fr=class i{constructor(e=new D,t=new D,n=new D){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),Pn.subVectors(e,t),s.cross(Pn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){Pn.subVectors(s,t),ai.subVectors(n,t),vc.subVectors(e,t);let a=Pn.dot(Pn),o=Pn.dot(ai),l=Pn.dot(vc),c=ai.dot(ai),h=ai.dot(vc),u=a*c-o*o;if(u===0)return r.set(0,0,0),null;let d=1/u,f=(c*l-o*h)*d,p=(a*h-o*l)*d;return r.set(1-f-p,p,f)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,oi)===null?!1:oi.x>=0&&oi.y>=0&&oi.x+oi.y<=1}static getInterpolation(e,t,n,s,r,a,o,l){return this.getBarycoord(e,t,n,s,oi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,oi.x),l.addScaledVector(a,oi.y),l.addScaledVector(o,oi.z),l)}static getInterpolatedAttribute(e,t,n,s,r,a){return wc.setScalar(0),Tc.setScalar(0),Ac.setScalar(0),wc.fromBufferAttribute(e,t),Tc.fromBufferAttribute(e,n),Ac.fromBufferAttribute(e,s),a.setScalar(0),a.addScaledVector(wc,r.x),a.addScaledVector(Tc,r.y),a.addScaledVector(Ac,r.z),a}static isFrontFacing(e,t,n,s){return Pn.subVectors(n,t),ai.subVectors(e,t),Pn.cross(ai).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Pn.subVectors(this.c,this.b),ai.subVectors(this.a,this.b),Pn.cross(ai).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,r=this.c,a,o;ys.subVectors(s,n),vs.subVectors(r,n),Mc.subVectors(e,n);let l=ys.dot(Mc),c=vs.dot(Mc);if(l<=0&&c<=0)return t.copy(n);Sc.subVectors(e,s);let h=ys.dot(Sc),u=vs.dot(Sc);if(h>=0&&u<=h)return t.copy(s);let d=l*u-h*c;if(d<=0&&l>=0&&h<=0&&l-h>0)return a=l/(l-h),t.copy(n).addScaledVector(ys,a);bc.subVectors(e,r);let f=ys.dot(bc),p=vs.dot(bc);if(p>=0&&f<=p)return t.copy(r);let y=f*c-l*p;if(y<=0&&c>=0&&p<=0)return o=c/(c-p),t.copy(n).addScaledVector(vs,o);let g=h*p-f*u;if(g<=0&&u-h>=0&&f-p>=0)return pd.subVectors(r,s),o=(u-h)/(u-h+(f-p)),t.copy(s).addScaledVector(pd,o);let x=1/(g+y+d);return a=y*x,o=d*x,t.copy(n).addScaledVector(ys,a).addScaledVector(vs,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},xn=class{constructor(e=new D(1/0,1/0,1/0),t=new D(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Ln.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Ln.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=Ln.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,Ln):Ln.fromBufferAttribute(r,a),Ln.applyMatrix4(e.matrixWorld),this.expandByPoint(Ln);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Ga.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Ga.copy(n.boundingBox)),Ga.applyMatrix4(e.matrixWorld),this.union(Ga)}let s=e.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return e.isEmpty()?!1:(this.clampPoint(e.center,Ln),Ln.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter(yr),Ha.subVectors(this.max,yr),Ms.subVectors(e.a,yr),Ss.subVectors(e.b,yr),bs.subVectors(e.c,yr),!Ec(A0,Ms,Ss,bs,Ha)))return!1;Ei.subVectors(Ss,Ms),Ri.subVectors(bs,Ss),qi.subVectors(Ms,bs);let t=[0,-Ei.z,Ei.y,0,-Ri.z,Ri.y,0,-qi.z,qi.y,Ei.z,0,-Ei.x,Ri.z,0,-Ri.x,qi.z,0,-qi.x,-Ei.y,Ei.x,0,-Ri.y,Ri.x,0,-qi.y,qi.x,0];return Ec(t,Ms,Ss,bs,Ha)?(Va.crossVectors(Ei,Ri),t=[Va.x,Va.y,Va.z],Ec(t,Ms,Ss,bs,Ha)):!1}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Ln).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Ln).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(li[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),li[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),li[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),li[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),li[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),li[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),li[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),li[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(li),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},li=[new D,new D,new D,new D,new D,new D,new D,new D],Ln=new D,Ga=new xn,Ms=new D,Ss=new D,bs=new D,Ei=new D,Ri=new D,qi=new D,yr=new D,Ha=new D,Va=new D,Yi=new D,A0=[1,0,0,0,1,0,0,0,1];function Ec(i,e,t,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){Yi.fromArray(i,r);let o=s.x*Math.abs(Yi.x)+s.y*Math.abs(Yi.y)+s.z*Math.abs(Yi.z),l=e.dot(Yi),c=t.dot(Yi),h=n.dot(Yi);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}var Ft=new D,Wa=new re,E0=0,Nt=class extends Wn{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:E0++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=Eh,this.updateRanges=[],this.gpuType=en,this.version=0,this._normalizationScale=e!==void 0?Ul(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Wa.fromBufferAttribute(this,t),Wa.applyMatrix3(e),this.setXY(t,Wa.x,Wa.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Ft.fromBufferAttribute(this,t),Ft.applyMatrix3(e),this.setXYZ(t,Ft.x,Ft.y,Ft.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Ft.fromBufferAttribute(this,t),Ft.applyMatrix4(e),this.setXYZ(t,Ft.x,Ft.y,Ft.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Ft.fromBufferAttribute(this,t),Ft.applyNormalMatrix(e),this.setXYZ(t,Ft.x,Ft.y,Ft.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Ft.fromBufferAttribute(this,t),Ft.transformDirection(e),this.setXYZ(t,Ft.x,Ft.y,Ft.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):Ch(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):kh(e,this.array)}};var Us=class extends Nt{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var Fs=class extends Nt{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var _t=class extends Nt{constructor(e,t,n){super(new Float32Array(e),t,n)}},R0=new xn,vr=new D,Rc=new D,hn=class{constructor(e=new D,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):R0.setFromPoints(e).getCenter(n);let s=0;for(let r=0,a=e.length;r<a;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;vr.subVectors(e,this.center);let t=vr.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(vr,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Rc.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(vr.copy(e.center).add(Rc)),this.expandByPoint(vr.copy(e.center).sub(Rc))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},z0=0,Sn=new Ke,zc=new It,ws=new D,pn=new xn,Mr=new xn,Bn=new D,Xa=new D,qa=new D,Pt=class i extends Wn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:z0++}),this.uuid=Fn(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(jp(e)?Fs:Us)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new qe().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return Sn.makeRotationFromQuaternion(e),this.applyMatrix4(Sn),this}rotateX(e){return Sn.makeRotationX(e),this.applyMatrix4(Sn),this}rotateY(e){return Sn.makeRotationY(e),this.applyMatrix4(Sn),this}rotateZ(e){return Sn.makeRotationZ(e),this.applyMatrix4(Sn),this}translate(e,t,n){return Sn.makeTranslation(e,t,n),this.applyMatrix4(Sn),this}scale(e,t,n){return Sn.makeScale(e,t,n),this.applyMatrix4(Sn),this}lookAt(e){return zc.lookAt(e),zc.updateMatrix(),this.applyMatrix4(zc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(ws).negate(),this.translate(ws.x,ws.y,ws.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let s=0,r=e.length;s<r;s++){let a=e[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new _t(n,3))}else{let n=Math.min(e.length,t.count);for(let s=0;s<n;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&ke("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new xn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Ge("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new D(-1/0,-1/0,-1/0),new D(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let r=t[n];pn.setFromBufferAttribute(r),this.morphTargetsRelative?(Xa.addVectors(this.boundingBox.min,pn.min),qa.addVectors(this.boundingBox.max,pn.max),this.boundingBox.expandByPoint(Xa),this.boundingBox.expandByPoint(qa)):(this.boundingBox.expandByPoint(pn.min),this.boundingBox.expandByPoint(pn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Ge('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new hn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Ge("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new D,1/0);return}if(e){let n=this.boundingSphere.center;if(pn.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){let o=t[r];Mr.setFromBufferAttribute(o),this.morphTargetsRelative?(Xa.addVectors(pn.min,Mr.min),qa.addVectors(pn.max,Mr.max),pn.expandByPoint(Xa),pn.expandByPoint(qa)):(pn.expandByPoint(Mr.min),pn.expandByPoint(Mr.max))}pn.getCenter(n);let s=0;for(let r=0,a=e.count;r<a;r++)Bn.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(Bn));if(t)for(let r=0,a=t.length;r<a;r++){let o=t[r],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)Bn.fromBufferAttribute(o,c),l&&(ws.fromBufferAttribute(e,c),Bn.add(ws)),s=Math.max(s,n.distanceToSquared(Bn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&Ge('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){Ge("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,s=t.normal,r=t.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new Nt(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));let o=[],l=[],c=new Uint8Array(n.count);for(let E=0;E<n.count;E++)o[E]=new D,l[E]=new D;let h=new D,u=new D,d=new D,f=new re,p=new re,y=new re,g=new D,x=new D;function S(E,R,I){c[E]=c[R]=c[I]=1,h.fromBufferAttribute(n,E),u.fromBufferAttribute(n,R),d.fromBufferAttribute(n,I),f.fromBufferAttribute(r,E),p.fromBufferAttribute(r,R),y.fromBufferAttribute(r,I),u.sub(h),d.sub(h),p.sub(f),y.sub(f);let U=1/(p.x*y.y-y.x*p.y);isFinite(U)&&(g.copy(u).multiplyScalar(y.y).addScaledVector(d,-p.y).multiplyScalar(U),x.copy(d).multiplyScalar(p.x).addScaledVector(u,-y.x).multiplyScalar(U),o[E].add(g),o[R].add(g),o[I].add(g),l[E].add(x),l[R].add(x),l[I].add(x))}let A=this.groups;A.length===0&&(A=[{start:0,count:e.count}]);for(let E=0,R=A.length;E<R;++E){let I=A[E],U=I.start,P=I.count;for(let G=U,V=Math.min(e.count,U+P);G<V;G+=3)S(e.getX(G+0),e.getX(G+1),e.getX(G+2))}let _=new D,T=new D,v=new D,m=new D;function w(E){v.fromBufferAttribute(s,E),m.copy(v);let R=o[E];_.copy(R),_.sub(v.multiplyScalar(v.dot(R))).normalize(),_.lengthSq()===0&&(Math.abs(m.x)<.9?_.set(1,0,0):_.set(0,1,0),_.crossVectors(m,_).normalize()),T.crossVectors(m,R);let U=T.dot(l[E])<0?-1:1;a.setXYZW(E,_.x,_.y,_.z,U)}for(let E=0,R=n.count;E<R;++E)c[E]&&w(E);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new Nt(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let d=0,f=n.count;d<f;d++)n.setXYZ(d,0,0,0);let s=new D,r=new D,a=new D,o=new D,l=new D,c=new D,h=new D,u=new D;if(e)for(let d=0,f=e.count;d<f;d+=3){let p=e.getX(d+0),y=e.getX(d+1),g=e.getX(d+2);s.fromBufferAttribute(t,p),r.fromBufferAttribute(t,y),a.fromBufferAttribute(t,g),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),o.fromBufferAttribute(n,p),l.fromBufferAttribute(n,y),c.fromBufferAttribute(n,g),o.add(h),l.add(h),c.add(h),n.setXYZ(p,o.x,o.y,o.z),n.setXYZ(y,l.x,l.y,l.z),n.setXYZ(g,c.x,c.y,c.z)}else for(let d=0,f=t.count;d<f;d+=3)s.fromBufferAttribute(t,d+0),r.fromBufferAttribute(t,d+1),a.fromBufferAttribute(t,d+2),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),n.setXYZ(d+0,h.x,h.y,h.z),n.setXYZ(d+1,h.x,h.y,h.z),n.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Bn.fromBufferAttribute(e,t),Bn.normalize(),e.setXYZ(t,Bn.x,Bn.y,Bn.z)}toNonIndexed(){function e(o,l){let c=o.array,h=o.itemSize,u=o.normalized,d=new c.constructor(l.length*h),f=0,p=0;for(let y=0,g=l.length;y<g;y++){o.isInterleavedBufferAttribute?f=l[y]*o.data.stride+o.offset:f=l[y]*h;for(let x=0;x<h;x++)d[p++]=c[f++]}return new Nt(d,h,u)}if(this.index===null)return ke("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=e(l,n);t.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let h=0,u=c.length;h<u;h++){let d=c[h],f=e(d,n);l.push(f)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let l in n){let c=n[l];e.data.attributes[l]=c.toJSON(e.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let u=0,d=c.length;u<d;u++){let f=c[u];h.push(f.toJSON(e.data))}h.length>0&&(s[l]=h,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let s=e.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(t))}let r=e.morphAttributes;for(let c in r){let h=[],u=r[c];for(let d=0,f=u.length;d<f;d++)h.push(u[d].clone(t));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let c=0,h=a.length;c<h;c++){let u=a[c];this.addGroup(u.start,u.count,u.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},Os=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=Eh,this.updateRanges=[],this.version=0,this.uuid=Fn()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let s=0,r=this.stride;s<r;s++)this.array[e+s]=t.array[n+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=md(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=this.array.slice(0).buffer);let n=new this.array.constructor(e.arrayBuffers[t]),s=new this.constructor(n,this.stride);return s.setUsage(this.usage),s}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=md(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:t,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};function md(i){return i.buffer._uuid===void 0&&(i.buffer._uuid=Fn()),i.byteOffset===0&&i.byteLength===i.buffer.byteLength?i.buffer._uuid:i.buffer._uuid+":"+i.byteOffset+":"+i.byteLength}var rn=new D,Bs=class i{constructor(e,t,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=s,this._normalizationScale=e!==void 0?Ul(e.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)rn.fromBufferAttribute(this,t),rn.applyMatrix4(e),this.setXYZ(t,rn.x,rn.y,rn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)rn.fromBufferAttribute(this,t),rn.applyNormalMatrix(e),this.setXYZ(t,rn.x,rn.y,rn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)rn.fromBufferAttribute(this,t),rn.transformDirection(e),this.setXYZ(t,rn.x,rn.y,rn.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=this._denormalize(t)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=this._denormalize(t)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=this._denormalize(t)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=this._denormalize(t)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this.data.array[e+3]=r,this}clone(e){if(e===void 0){Lr("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return new Nt(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new i(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){Lr("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):Ch(e,this.data.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):kh(e,this.data.array)}},Cc=new D,C0=new D,k0=new qe,Nn=class{constructor(e=new D(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=Cc.subVectors(n,t).cross(C0.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let s=e.delta(Cc),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(s,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||k0.getNormalMatrix(e),s=this.coplanarPoint(Cc).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},I0=0,on=class extends Wn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:I0++}),this.uuid=Fn(),this.name="",this.type="Material",this.blending=js,this.side=Kn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=oh,this.blendDst=lh,this.blendEquation=cs,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Le(0,0,0),this.blendAlpha=0,this.depthFunc=Cs,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Tf,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=yo,this.stencilZFail=yo,this.stencilZPass=yo,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){ke(`Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){ke(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(t){let r=s(e.textures),a=s(e.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new Le().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(n=>new Nn().fromJSON(n))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let n=e.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new re().fromArray(n)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new re().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}};var ci=new D,kc=new D,Ya=new D,$a=new D,es=class{constructor(e=new D,t=new D(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,ci)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=ci.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(ci.copy(this.origin).addScaledVector(this.direction,t),ci.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){kc.copy(e).add(t).multiplyScalar(.5),Ya.copy(t).sub(e).normalize(),$a.copy(this.origin).sub(kc);let r=e.distanceTo(t)*.5,a=-this.direction.dot(Ya),o=$a.dot(this.direction),l=-$a.dot(Ya),c=$a.lengthSq(),h=Math.abs(1-a*a),u,d,f,p;if(h>0)if(u=a*l-o,d=a*o-l,p=r*h,u>=0)if(d>=-p)if(d<=p){let y=1/h;u*=y,d*=y,f=u*(u+a*d+2*o)+d*(a*u+d+2*l)+c}else d=r,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*l)+c;else d=-r,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*l)+c;else d<=-p?(u=Math.max(0,-(-a*r+o)),d=u>0?-r:Math.min(Math.max(-r,-l),r),f=-u*u+d*(d+2*l)+c):d<=p?(u=0,d=Math.min(Math.max(-r,-l),r),f=d*(d+2*l)+c):(u=Math.max(0,-(a*r+o)),d=u>0?r:Math.min(Math.max(-r,-l),r),f=-u*u+d*(d+2*l)+c);else d=a>0?-r:r,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(kc).addScaledVector(Ya,d),f}intersectSphere(e,t){if(e.radius<0)return null;ci.subVectors(e.center,this.origin);let n=ci.dot(this.direction),s=ci.dot(ci)-n*n,r=e.radius*e.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,a,o,l,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(n=(e.min.x-d.x)*c,s=(e.max.x-d.x)*c):(n=(e.max.x-d.x)*c,s=(e.min.x-d.x)*c),h>=0?(r=(e.min.y-d.y)*h,a=(e.max.y-d.y)*h):(r=(e.max.y-d.y)*h,a=(e.min.y-d.y)*h),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),u>=0?(o=(e.min.z-d.z)*u,l=(e.max.z-d.z)*u):(o=(e.max.z-d.z)*u,l=(e.min.z-d.z)*u),n>l||o>s)||((o>n||n!==n)&&(n=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,ci)!==null}intersectTriangle(e,t,n,s,r){let a=this.origin,o=this.direction,l=o.x,c=o.y,h=o.z,u=e.x-a.x,d=e.y-a.y,f=e.z-a.z,p=t.x-a.x,y=t.y-a.y,g=t.z-a.z,x=n.x-a.x,S=n.y-a.y,A=n.z-a.z,_=Math.abs(l),T=Math.abs(c),v=Math.abs(h),m,w,E,R,I,U,P,G,V,Y,B,J;if(_>=T&&_>=v?(E=l,U=u,V=p,J=x,l>=0?(m=c,w=h,R=d,I=f,P=y,G=g,Y=S,B=A):(m=h,w=c,R=f,I=d,P=g,G=y,Y=A,B=S)):T>=v?(E=c,U=d,V=y,J=S,c>=0?(m=h,w=l,R=f,I=u,P=g,G=p,Y=A,B=x):(m=l,w=h,R=u,I=f,P=p,G=g,Y=x,B=A)):(E=h,U=f,V=g,J=A,h>=0?(m=l,w=c,R=u,I=d,P=p,G=y,Y=x,B=S):(m=c,w=l,R=d,I=u,P=y,G=p,Y=S,B=x)),E===0)return null;let X=m/E,Q=w/E,ce=1/E,Me=R-X*U,Ye=I-Q*U,$=P-X*V,xe=G-Q*V,Te=Y-X*J,Ne=B-Q*J,_e=Te*xe-Ne*$,De=Me*Ne-Ye*Te,Tt=$*Ye-xe*Me;if(s){if(_e<0||De<0||Tt<0)return null}else if((_e<0||De<0||Tt<0)&&(_e>0||De>0||Tt>0))return null;let Oe=_e+De+Tt;if(Oe===0)return null;let nt=ce*(_e*U+De*V+Tt*J);return(Oe>0?nt<0:nt>0)?null:this.at(nt/Oe,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},_n=class extends on{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Le(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Xn,this.combine=jo,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},gd=new Ke,$i=new es,Ka=new hn,xd=new D,Za=new D,Ja=new D,ja=new D,_d=new D,yd=new D,vd=new D,Qa=new re,eo=new re,to=new re,Ic=new dt,no=new dt,Md=new D,io=new D,Lt=class extends It{constructor(e=new Pt,t=new _n){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){return this.getVertexAttribute("position",e,t)}getVertexAttribute(e,t,n){let s=this.geometry,r=s.attributes[e],a=s.morphAttributes[e],o=s.morphTargetsRelative;n.fromBufferAttribute(r,t);let l=this.morphTargetInfluences;if(a&&l){no.setScalar(0);for(let c=0,h=a.length;c<h;c++){let u=l[c];u!==0&&(Ic.fromBufferAttribute(a[c],t),o?no.addScaledVector(Ic,u):no.addScaledVector(Ic.sub(n),u))}n.add(no)}return n}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Ka.copy(n.boundingSphere),Ka.applyMatrix4(r),$i.copy(e.ray).recast(e.near),!(Ka.containsPoint($i.origin)===!1&&($i.intersectSphere(Ka,xd)===null||$i.origin.distanceToSquared(xd)>(e.far-e.near)**2))&&(gd.copy(r).invert(),$i.copy(e.ray).applyMatrix4(gd),!(n.boundingBox!==null&&$i.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,$i)))}_computeIntersections(e,t,n){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,d=r.groups,f=r.drawRange;if(o!==null)if(Array.isArray(a))for(let p=0,y=d.length;p<y;p++){let g=d[p],x=a[g.materialIndex],S=Math.max(g.start,f.start),A=Math.min(o.count,Math.min(g.start+g.count,f.start+f.count));for(let _=S,T=A;_<T;_+=3){let v=o.getX(_),m=o.getX(_+1),w=o.getX(_+2);s=so(this,x,e,n,c,h,u,v,m,w),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=g.materialIndex,t.push(s))}}else{let p=Math.max(0,f.start),y=Math.min(o.count,f.start+f.count);for(let g=p,x=y;g<x;g+=3){let S=o.getX(g),A=o.getX(g+1),_=o.getX(g+2);s=so(this,a,e,n,c,h,u,S,A,_),s&&(s.faceIndex=Math.floor(g/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let p=0,y=d.length;p<y;p++){let g=d[p],x=a[g.materialIndex],S=Math.max(g.start,f.start),A=Math.min(l.count,Math.min(g.start+g.count,f.start+f.count));for(let _=S,T=A;_<T;_+=3){let v=_,m=_+1,w=_+2;s=so(this,x,e,n,c,h,u,v,m,w),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=g.materialIndex,t.push(s))}}else{let p=Math.max(0,f.start),y=Math.min(l.count,f.start+f.count);for(let g=p,x=y;g<x;g+=3){let S=g,A=g+1,_=g+2;s=so(this,a,e,n,c,h,u,S,A,_),s&&(s.faceIndex=Math.floor(g/3),t.push(s))}}}};function P0(i,e,t,n,s,r,a,o){let l;if(e.side===cn?l=n.intersectTriangle(a,r,s,!0,o):l=n.intersectTriangle(s,r,a,e.side===Kn,o),l===null)return null;io.copy(o),io.applyMatrix4(i.matrixWorld);let c=t.ray.origin.distanceTo(io);return c<t.near||c>t.far?null:{distance:c,point:io.clone(),object:i}}function so(i,e,t,n,s,r,a,o,l,c){i.getVertexAttribute("position",o,Za),i.getVertexAttribute("position",l,Ja),i.getVertexAttribute("position",c,ja);let h=P0(i,e,t,n,Za,Ja,ja,Md);if(h){let u=new D;Fr.getBarycoord(Md,Za,Ja,ja,u),s&&(i.getVertexAttribute("uv",o,Qa),i.getVertexAttribute("uv",l,eo),i.getVertexAttribute("uv",c,to),h.uv=new re().addScaledVector(Qa,u.x).addScaledVector(eo,u.y).addScaledVector(to,u.z)),r&&(i.getVertexAttribute("uv1",o,Qa),i.getVertexAttribute("uv1",l,eo),i.getVertexAttribute("uv1",c,to),h.uv1=new re().addScaledVector(Qa,u.x).addScaledVector(eo,u.y).addScaledVector(to,u.z)),a&&(i.getVertexAttribute("normal",o,_d),i.getVertexAttribute("normal",l,yd),i.getVertexAttribute("normal",c,vd),h.normal=new D().addScaledVector(_d,u.x).addScaledVector(yd,u.y).addScaledVector(vd,u.z),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let d={a:o,b:l,c,normal:new D,materialIndex:0};Fr.getNormal(Za,Ja,ja,d.normal),h.face=d,h.barycoord=u}return h}var Sr=new dt,Sd=new dt,bd=new dt,wd=new dt,br=new dt,ro=new D,Pc=new hn,Td=new Ke,Lc=new es,Or=class extends Lt{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=Gc,this.bindMatrix=new Ke,this.bindMatrixInverse=new Ke,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new xn),this.boundingBox.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,ro),this.boundingBox.expandByPoint(ro)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new hn),this.boundingSphere.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,ro),this.boundingSphere.expandByPoint(ro)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}raycast(e,t){let n=this.material,s=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Pc.copy(this.boundingSphere),Pc.applyMatrix4(s),e.ray.intersectsSphere(Pc)!==!1&&(Td.copy(s).invert(),Lc.copy(e.ray).applyMatrix4(Td),!(this.boundingBox!==null&&Lc.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,Lc)))}getVertexAttribute(e,t,n){return super.getVertexAttribute(e,t,n),e==="position"?this.applyBoneTransform(t,n):(e==="normal"||e==="tangent")&&(br.set(n.x,n.y,n.z,0),this.applyBoneTransform(t,br),n.x=br.x,n.y=br.y,n.z=br.z),n}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new dt,t=this.geometry.attributes.skinWeight;for(let n=0,s=t.count;n<s;n++){e.fromBufferAttribute(t,n);let r=1/e.manhattanLength();r!==1/0?e.multiplyScalar(r):e.set(1,0,0,0),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===Gc?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===Mf?this.bindMatrixInverse.copy(this.bindMatrix).invert():ke("SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){let n=this.skeleton,s=this.geometry;Sd.fromBufferAttribute(s.attributes.skinIndex,e),bd.fromBufferAttribute(s.attributes.skinWeight,e),t.isVector4?(Sr.copy(t),t.set(0,0,0,0)):(Sr.set(t.x,t.y,t.z,1),t.set(0,0,0)),Sr.applyMatrix4(this.bindMatrix);for(let r=0;r<4;r++){let a=bd.getComponent(r);if(a!==0){let o=Sd.getComponent(r);wd.copy(Sr).applyMatrix4(n.boneInverses[o]).applyMatrix4(n.bones[o].matrixWorld),t.addScaledVector(wd,a)}}return t.isVector4&&(t.w=Sr.w),t.applyMatrix4(this.bindMatrixInverse)}},Gs=class extends It{constructor(){super(),this.isBone=!0,this.type="Bone"}},Hs=class extends Yt{constructor(e=null,t=1,n=1,s,r,a,o,l,c=bt,h=bt,u,d){super(null,a,o,l,c,h,s,r,u,d),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},Ad=new Ke,L0=new Ke,Br=class i{constructor(e=[],t=[]){this.uuid=Fn(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.previousBoneMatrices=null,this.boneTexture=null,this.previousBoneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){ke("Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,s=this.bones.length;n<s;n++)this.boneInverses.push(new Ke)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let n=new Ke;this.bones[e]&&n.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&n.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let e=this.bones,t=this.boneInverses,n=this.boneMatrices,s=this.boneTexture;for(let r=0,a=e.length;r<a;r++){let o=e[r]?e[r].matrixWorld:L0;Ad.multiplyMatrices(o,t[r]),Ad.toArray(n,r*16)}s!==null&&(s.needsUpdate=!0)}clone(){return new i(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let n=new Hs(t,e,e,En,en);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){let s=this.bones[t];if(s.name===e)return s}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null),this.previousBoneTexture!==null&&(this.previousBoneTexture.dispose(),this.previousBoneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,s=e.bones.length;n<s;n++){let r=e.bones[n],a=t[r];a===void 0&&(ke("Skeleton: No bone found with UUID:",r),a=new Gs),this.bones.push(a),this.boneInverses.push(new Ke().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){let e={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,n=this.boneInverses;for(let s=0,r=t.length;s<r;s++){let a=t[s];e.bones.push(a.uuid);let o=n[s];e.boneInverses.push(o.toArray())}return e}},di=class extends Nt{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},Ts=new Ke,Ed=new Ke,ao=[],Rd=new xn,N0=new Ke,wr=new Lt,Tr=new hn,Gr=class extends Lt{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new di(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,N0)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new xn),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Ts),Rd.copy(e.boundingBox).applyMatrix4(Ts),this.boundingBox.union(Rd)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new hn),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Ts),Tr.copy(e.boundingSphere).applyMatrix4(Ts),this.boundingSphere.union(Tr)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,a=e*r+1;for(let o=0;o<n.length;o++)n[o]=s[a+o]}raycast(e,t){let n=this.matrixWorld,s=this.count;if(wr.geometry=this.geometry,wr.material=this.material,wr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Tr.copy(this.boundingSphere),Tr.applyMatrix4(n),e.ray.intersectsSphere(Tr)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Ts),Ed.multiplyMatrices(n,Ts),wr.matrixWorld=Ed,wr.raycast(e,ao);for(let a=0,o=ao.length;a<o;a++){let l=ao[a];l.instanceId=r,l.object=this,t.push(l)}ao.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new di(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new Hs(new Float32Array(s*this.count),s,this.count,il,en));let r=this.morphTexture.source.data.data,a=0;for(let c=0;c<n.length;c++)a+=n[c];let o=this.geometry.morphTargetsRelative?1:1-a,l=s*e;return r[l]=o,r.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},Ki=new hn,D0=new re(.5,.5),oo=new D,Ii=class{constructor(e=new Nn,t=new Nn,n=new Nn,s=new Nn,r=new Nn,a=new Nn){this.planes=[e,t,n,s,r,a]}set(e,t,n,s,r,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=wn,n=!1){let s=this.planes,r=e.elements,a=r[0],o=r[1],l=r[2],c=r[3],h=r[4],u=r[5],d=r[6],f=r[7],p=r[8],y=r[9],g=r[10],x=r[11],S=r[12],A=r[13],_=r[14],T=r[15];if(s[0].setComponents(c-a,f-h,x-p,T-S).normalize(),s[1].setComponents(c+a,f+h,x+p,T+S).normalize(),s[2].setComponents(c+o,f+u,x+y,T+A).normalize(),s[3].setComponents(c-o,f-u,x-y,T-A).normalize(),n)s[4].setComponents(l,d,g,_).normalize(),s[5].setComponents(c-l,f-d,x-g,T-_).normalize();else if(s[4].setComponents(c-l,f-d,x-g,T-_).normalize(),t===wn)s[5].setComponents(c+l,f+d,x+g,T+_).normalize();else if(t===Is)s[5].setComponents(l,d,g,_).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Ki.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Ki.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Ki)}intersectsSprite(e){Ki.center.set(0,0,0);let t=D0.distanceTo(e.center);return Ki.radius=.7071067811865476+t,Ki.applyMatrix4(e.matrixWorld),this.intersectsSphere(Ki)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if(oo.x=s.normal.x>0?e.max.x:e.min.x,oo.y=s.normal.y>0?e.max.y:e.min.y,oo.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(oo)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},zd=new Ke,Co=class i{constructor(){this.coordinateSystem=wn,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let s=0;s<t.length;s++){let r=t[s];zd.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new Ii),n[s].setFromProjectionMatrix(zd,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let s=0;s<e._count;s++)t[s]===void 0&&(t[s]=new Ii),t[s].copy(n[s]);return this._count=e._count,this}clone(){return new i().copy(this)}};var Vs=class extends on{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Le(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},ko=new D,Io=new D,Cd=new Ke,Ar=new es,lo=new hn,Nc=new D,kd=new D,ts=class extends It{constructor(e=new Pt,t=new Vs){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let s=1,r=t.count;s<r;s++)ko.fromBufferAttribute(t,s-1),Io.fromBufferAttribute(t,s),n[s]=n[s-1],n[s]+=ko.distanceTo(Io);e.setAttribute("lineDistance",new _t(n,1))}else ke("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),lo.copy(n.boundingSphere),lo.applyMatrix4(s),lo.radius+=r,e.ray.intersectsSphere(lo)===!1)return;Cd.copy(s).invert(),Ar.copy(e.ray).applyMatrix4(Cd);let o=r/s.getMaxScaleOnAxis(),l=o*o,c=this.isLineSegments?2:1,h=n.index,d=n.attributes.position;if(h!==null){let f=Math.max(0,a.start),p=Math.min(h.count,a.start+a.count);for(let y=f,g=p-1;y<g;y+=c){let x=h.getX(y),S=h.getX(y+1),A=co(this,e,Ar,l,x,S,y);A&&t.push(A)}if(this.isLineLoop){let y=h.getX(p-1),g=h.getX(f),x=co(this,e,Ar,l,y,g,p-1);x&&t.push(x)}}else{let f=Math.max(0,a.start),p=Math.min(d.count,a.start+a.count);for(let y=f,g=p-1;y<g;y+=c){let x=co(this,e,Ar,l,y,y+1,y);x&&t.push(x)}if(this.isLineLoop){let y=co(this,e,Ar,l,p-1,f,p-1);y&&t.push(y)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function co(i,e,t,n,s,r,a){let o=i.geometry.attributes.position;if(ko.fromBufferAttribute(o,s),Io.fromBufferAttribute(o,r),t.distanceSqToSegment(ko,Io,Nc,kd)>n)return;Nc.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(Nc);if(!(c<e.near||c>e.far))return{distance:c,point:kd.clone().applyMatrix4(i.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:i}}var Id=new D,Pd=new D,Hr=class extends ts{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let s=0,r=t.count;s<r;s+=2)Id.fromBufferAttribute(t,s),Pd.fromBufferAttribute(t,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+Id.distanceTo(Pd);e.setAttribute("lineDistance",new _t(n,1))}else ke("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},Vr=class extends ts{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}},Ws=class extends on{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Le(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Ld=new Ke,qc=new es,ho=new hn,uo=new D,Wr=class extends It{constructor(e=new Pt,t=new Ws){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),ho.copy(n.boundingSphere),ho.applyMatrix4(s),ho.radius+=r,e.ray.intersectsSphere(ho)===!1)return;Ld.copy(s).invert(),qc.copy(e.ray).applyMatrix4(Ld);let o=r/s.getMaxScaleOnAxis(),l=o*o,c=n.index,u=n.attributes.position;if(c!==null){let d=Math.max(0,a.start),f=Math.min(c.count,a.start+a.count);for(let p=d,y=f;p<y;p++){let g=c.getX(p);uo.fromBufferAttribute(u,g),Nd(uo,g,l,s,e,t,this)}}else{let d=Math.max(0,a.start),f=Math.min(u.count,a.start+a.count);for(let p=d,y=f;p<y;p++)uo.fromBufferAttribute(u,p),Nd(uo,p,l,s,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function Nd(i,e,t,n,s,r,a){let o=qc.distanceSqToPoint(i);if(o<t){let l=new D;qc.closestPointToPoint(i,l),l.applyMatrix4(n);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:a})}}var Xr=class extends Yt{constructor(e=[],t=Mi,n,s,r,a,o,l,c,h){super(e,t,n,s,r,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}};var fi=class extends Yt{constructor(e,t,n=Dn,s,r,a,o=bt,l=bt,c,h=Vn,u=1){if(h!==Vn&&h!==Jn)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:e,height:t,depth:u};super(d,s,r,a,o,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Ns(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},qr=class extends fi{constructor(e,t=Dn,n=Mi,s,r,a=bt,o=bt,l,c=Vn){let h={width:e,height:e,depth:1},u=[h,h,h,h,h,h];super(e,e,t,n,s,r,a,o,l,c),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},Yr=class extends Yt{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},Pi=class i extends Pt{constructor(e=1,t=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],h=[],u=[],d=0,f=0;p("z","y","x",-1,-1,n,t,e,a,r,0),p("z","y","x",1,-1,n,t,-e,a,r,1),p("x","z","y",1,1,e,n,t,s,a,2),p("x","z","y",1,-1,e,n,-t,s,a,3),p("x","y","z",1,-1,e,t,n,s,r,4),p("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new _t(c,3)),this.setAttribute("normal",new _t(h,3)),this.setAttribute("uv",new _t(u,2));function p(y,g,x,S,A,_,T,v,m,w,E){let R=_/m,I=T/w,U=_/2,P=T/2,G=v/2,V=m+1,Y=w+1,B=0,J=0,X=new D;for(let Q=0;Q<Y;Q++){let ce=Q*I-P;for(let Me=0;Me<V;Me++){let Ye=Me*R-U;X[y]=Ye*S,X[g]=ce*A,X[x]=G,c.push(X.x,X.y,X.z),X[y]=0,X[g]=0,X[x]=v>0?1:-1,h.push(X.x,X.y,X.z),u.push(Me/m),u.push(1-Q/w),B+=1}}for(let Q=0;Q<w;Q++)for(let ce=0;ce<m;ce++){let Me=d+ce+V*Q,Ye=d+ce+V*(Q+1),$=d+(ce+1)+V*(Q+1),xe=d+(ce+1)+V*Q;l.push(Me,Ye,xe),l.push(Ye,$,xe),J+=6}o.addGroup(f,J,E),f+=J,d+=B}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};var pi=class i extends Pt{constructor(e=1,t=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:s},t=Math.max(3,t);let r=[],a=[],o=[],l=[],c=new D,h=new re;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let u=0,d=3;u<=t;u++,d+=3){let f=n+u/t*s;c.x=e*Math.cos(f),c.y=e*Math.sin(f),a.push(c.x,c.y,c.z),o.push(0,0,1),h.x=(a[d]/e+1)/2,h.y=(a[d+1]/e+1)/2,l.push(h.x,h.y)}for(let u=1;u<=t;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new _t(a,3)),this.setAttribute("normal",new _t(o,3)),this.setAttribute("uv",new _t(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.segments,e.thetaStart,e.thetaLength)}};var Po=class i extends Pt{constructor(e=[],t=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:s};let r=[],a=[];o(s),c(n),h(),this.setAttribute("position",new _t(r,3)),this.setAttribute("normal",new _t(r.slice(),3)),this.setAttribute("uv",new _t(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function o(S){let A=new D,_=new D,T=new D;for(let v=0;v<t.length;v+=3)f(t[v+0],A),f(t[v+1],_),f(t[v+2],T),l(A,_,T,S)}function l(S,A,_,T){let v=T+1,m=[];for(let w=0;w<=v;w++){m[w]=[];let E=S.clone().lerp(_,w/v),R=A.clone().lerp(_,w/v),I=v-w;for(let U=0;U<=I;U++)U===0&&w===v?m[w][U]=E:m[w][U]=E.clone().lerp(R,U/I)}for(let w=0;w<v;w++)for(let E=0;E<2*(v-w)-1;E++){let R=Math.floor(E/2);E%2===0?(d(m[w][R+1]),d(m[w+1][R]),d(m[w][R])):(d(m[w][R+1]),d(m[w+1][R+1]),d(m[w+1][R]))}}function c(S){let A=new D;for(let _=0;_<r.length;_+=3)A.x=r[_+0],A.y=r[_+1],A.z=r[_+2],A.normalize().multiplyScalar(S),r[_+0]=A.x,r[_+1]=A.y,r[_+2]=A.z}function h(){let S=new D;for(let A=0;A<r.length;A+=3){S.x=r[A+0],S.y=r[A+1],S.z=r[A+2];let _=g(S)/2/Math.PI+.5,T=x(S)/Math.PI+.5;a.push(_,1-T)}p(),u()}function u(){for(let S=0;S<a.length;S+=6){let A=a[S+0],_=a[S+2],T=a[S+4],v=Math.max(A,_,T),m=Math.min(A,_,T);v>.9&&m<.1&&(A<.2&&(a[S+0]+=1),_<.2&&(a[S+2]+=1),T<.2&&(a[S+4]+=1))}}function d(S){r.push(S.x,S.y,S.z)}function f(S,A){let _=S*3;A.x=e[_+0],A.y=e[_+1],A.z=e[_+2]}function p(){let S=new D,A=new D,_=new D,T=new D,v=new re,m=new re,w=new re;for(let E=0,R=0;E<r.length;E+=9,R+=6){S.set(r[E+0],r[E+1],r[E+2]),A.set(r[E+3],r[E+4],r[E+5]),_.set(r[E+6],r[E+7],r[E+8]),v.set(a[R+0],a[R+1]),m.set(a[R+2],a[R+3]),w.set(a[R+4],a[R+5]),T.copy(S).add(A).add(_).divideScalar(3);let I=g(T);y(v,R+0,S,I),y(m,R+2,A,I),y(w,R+4,_,I)}}function y(S,A,_,T){T<0&&S.x===1&&(a[A]=S.x-1),_.x===0&&_.z===0&&(a[A]=T/2/Math.PI+.5)}function g(S){return Math.atan2(S.z,-S.x)}function x(S){return Math.atan2(-S.y,Math.sqrt(S.x*S.x+S.z*S.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.vertices,e.indices,e.radius,e.detail)}};var yn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){ke("Curve: .getPoint() not implemented.")}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,s=this.getPoint(0),r=0;t.push(0);for(let a=1;a<=e;a++)n=this.getPoint(a/e),r+=n.distanceTo(s),t.push(r),s=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),s=0,r=n.length,a;t?a=t:a=e*n[r-1];let o=0,l=r-1,c;for(;o<=l;)if(s=Math.floor(o+(l-o)/2),c=n[s]-a,c<0)o=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===a)return s/(r-1);let h=n[s],d=n[s+1]-h,f=(a-h)/d;return(s+f)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),o=this.getPoint(r),l=t||(a.isVector2?new re:new D);return l.copy(o).sub(a).normalize(),l}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new D,s=[],r=[],a=[],o=new D,l=new Ke;for(let f=0;f<=e;f++){let p=f/e;s[f]=this.getTangentAt(p,new D)}r[0]=new D,a[0]=new D;let c=Number.MAX_VALUE,h=Math.abs(s[0].x),u=Math.abs(s[0].y),d=Math.abs(s[0].z);h<=c&&(c=h,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),d<=c&&n.set(0,0,1),o.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let f=1;f<=e;f++){if(r[f]=r[f-1].clone(),a[f]=a[f-1].clone(),o.crossVectors(s[f-1],s[f]),o.length()>Number.EPSILON){o.normalize();let p=Math.acos(et(s[f-1].dot(s[f]),-1,1));r[f].applyMatrix4(l.makeRotationAxis(o,p))}a[f].crossVectors(s[f],r[f])}if(t===!0){let f=Math.acos(et(r[0].dot(r[e]),-1,1));f/=e,s[0].dot(o.crossVectors(r[0],r[e]))>0&&(f=-f);for(let p=1;p<=e;p++)r[p].applyMatrix4(l.makeRotationAxis(s[p],f*p)),a[p].crossVectors(s[p],r[p])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}},Xs=class extends yn{constructor(e=0,t=0,n=1,s=1,r=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(e,t=new re){let n=t,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);let o=this.aStartAngle+e*r,l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),d=l-this.aX,f=c-this.aY;l=d*h-f*u+this.aX,c=d*u+f*h+this.aY}return n.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},Lo=class extends Xs{constructor(e,t,n,s,r,a){super(e,t,n,n,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function Ih(){let i=0,e=0,t=0,n=0;function s(r,a,o,l){i=r,e=o,t=-3*r+3*a-2*o-l,n=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,c){s(a,o,c*(o-r),c*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,c,h,u){let d=(a-r)/c-(o-r)/(c+h)+(o-a)/h,f=(o-a)/h-(l-a)/(h+u)+(l-o)/u;d*=h,f*=h,s(a,o,d,f)},calc:function(r){let a=r*r,o=a*r;return i+e*r+t*a+n*o}}}var Dd=new D,Ud=new D,Dc=new Ih,Uc=new Ih,Fc=new Ih,No=class extends yn{constructor(e=[],t=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=s}getPoint(e,t=new D){let n=t,s=this.points,r=s.length,a=(r-(this.closed?0:1))*e,o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let c,h;this.closed||o>0?c=s[(o-1)%r]:(Ud.subVectors(s[0],s[1]).add(s[0]),c=Ud);let u=s[o%r],d=s[(o+1)%r];if(this.closed||o+2<r?h=s[(o+2)%r]:(Dd.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=Dd),this.curveType==="centripetal"||this.curveType==="chordal"){let f=this.curveType==="chordal"?.5:.25,p=Math.pow(c.distanceToSquared(u),f),y=Math.pow(u.distanceToSquared(d),f),g=Math.pow(d.distanceToSquared(h),f);y<1e-4&&(y=1),p<1e-4&&(p=y),g<1e-4&&(g=y),Dc.initNonuniformCatmullRom(c.x,u.x,d.x,h.x,p,y,g),Uc.initNonuniformCatmullRom(c.y,u.y,d.y,h.y,p,y,g),Fc.initNonuniformCatmullRom(c.z,u.z,d.z,h.z,p,y,g)}else this.curveType==="catmullrom"&&(Dc.initCatmullRom(c.x,u.x,d.x,h.x,this.tension),Uc.initCatmullRom(c.y,u.y,d.y,h.y,this.tension),Fc.initCatmullRom(c.z,u.z,d.z,h.z,this.tension));return n.set(Dc.calc(l),Uc.calc(l),Fc.calc(l)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new D().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function Fd(i,e,t,n,s){let r=(n-e)*.5,a=(s-t)*.5,o=i*i,l=i*o;return(2*t-2*n+r+a)*l+(-3*t+3*n-2*r-a)*o+r*i+t}function U0(i,e){let t=1-i;return t*t*e}function F0(i,e){return 2*(1-i)*i*e}function O0(i,e){return i*i*e}function kr(i,e,t,n){return U0(i,e)+F0(i,t)+O0(i,n)}function B0(i,e){let t=1-i;return t*t*t*e}function G0(i,e){let t=1-i;return 3*t*t*i*e}function H0(i,e){return 3*(1-i)*i*i*e}function V0(i,e){return i*i*i*e}function Ir(i,e,t,n,s){return B0(i,e)+G0(i,t)+H0(i,n)+V0(i,s)}var $r=class extends yn{constructor(e=new re,t=new re,n=new re,s=new re){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new re){let n=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(Ir(e,s.x,r.x,a.x,o.x),Ir(e,s.y,r.y,a.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Do=class extends yn{constructor(e=new D,t=new D,n=new D,s=new D){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new D){let n=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(Ir(e,s.x,r.x,a.x,o.x),Ir(e,s.y,r.y,a.y,o.y),Ir(e,s.z,r.z,a.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Kr=class extends yn{constructor(e=new re,t=new re){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new re){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new re){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Uo=class extends yn{constructor(e=new D,t=new D){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new D){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new D){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Zr=class extends yn{constructor(e=new re,t=new re,n=new re){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new re){let n=t,s=this.v0,r=this.v1,a=this.v2;return n.set(kr(e,s.x,r.x,a.x),kr(e,s.y,r.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Fo=class extends yn{constructor(e=new D,t=new D,n=new D){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new D){let n=t,s=this.v0,r=this.v1,a=this.v2;return n.set(kr(e,s.x,r.x,a.x),kr(e,s.y,r.y,a.y),kr(e,s.z,r.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Jr=class extends yn{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new re){let n=t,s=this.points,r=(s.length-1)*e,a=Math.floor(r),o=r-a,l=s[a===0?a:a-1],c=s[a],h=s[a>s.length-2?s.length-1:a+1],u=s[a>s.length-3?s.length-1:a+2];return n.set(Fd(o,l.x,c.x,h.x,u.x),Fd(o,l.y,c.y,h.y,u.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new re().fromArray(s))}return this}},Yc=Object.freeze({__proto__:null,ArcCurve:Lo,CatmullRomCurve3:No,CubicBezierCurve:$r,CubicBezierCurve3:Do,EllipseCurve:Xs,LineCurve:Kr,LineCurve3:Uo,QuadraticBezierCurve:Zr,QuadraticBezierCurve3:Fo,SplineCurve:Jr}),Oo=class extends yn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Yc[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let a=s[r]-n,o=this.curves[r],l=o.getLength(),c=l===0?0:1-a/l;return o.getPointAt(c,t)}r++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,s=this.curves.length;n<s;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let s=0,r=this.curves;s<r.length;s++){let a=r[s],o=a.isEllipseCurve?e*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,l=a.getPoints(o);for(let c=0;c<l.length;c++){let h=l[c];n&&n.equals(h)||(t.push(h),n=h)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this.cacheLengths=null,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(new Yc[s.type]().fromJSON(s))}return this.cacheLengths=null,this}},jr=class extends Oo{constructor(e){super(),this.type="Path",this.currentPoint=new re,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new Kr(this.currentPoint.clone(),new re(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,s){let r=new Zr(this.currentPoint.clone(),new re(e,t),new re(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(e,t,n,s,r,a){let o=new $r(this.currentPoint.clone(),new re(e,t),new re(n,s),new re(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),n=new Jr(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,s,r,a){let o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+o,t+l,n,s,r,a),this}absarc(e,t,n,s,r,a){return this.absellipse(e,t,n,n,s,r,a),this}ellipse(e,t,n,s,r,a,o,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(e+c,t+h,n,s,r,a,o,l),this}absellipse(e,t,n,s,r,a,o,l){let c=new Xs(e,t,n,s,r,a,o,l);if(this.curves.length>0){let u=c.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},qs=class extends jr{constructor(e){super(e),this.uuid=Fn(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,s=this.holes.length;n<s;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let s=this.holes[t];e.holes.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(new jr().fromJSON(s))}return this}};function W0(i,e,t=2){let n=e&&e.length,s=n?e[0]*t:i.length,r=Df(i,0,s,t,!0),a=[];if(!r||r.next===r.prev)return a;let o,l,c;if(n&&(r=K0(i,e,r,t)),i.length>80*t){o=i[0],l=i[1];let h=o,u=l;for(let d=t;d<s;d+=t){let f=i[d],p=i[d+1];f<o&&(o=f),p<l&&(l=p),f>h&&(h=f),p>u&&(u=p)}c=Math.max(h-o,u-l),c=c!==0?32767/c:0}return Qr(r,a,t,o,l,c,0),a}function Df(i,e,t,n,s){let r;if(s===am(i,e,t,n)>0)for(let a=e;a<t;a+=n)r=Od(a/n|0,i[a],i[a+1],r);else for(let a=t-n;a>=e;a-=n)r=Od(a/n|0,i[a],i[a+1],r);return r&&Ys(r,r.next)&&(ta(r),r=r.next),r}function ns(i,e){if(!i)return i;e||(e=i);let t=i,n;do if(n=!1,!t.steiner&&(Ys(t,t.next)||Rt(t.prev,t,t.next)===0)){if(ta(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function Qr(i,e,t,n,s,r,a){if(!i)return;!a&&r&&em(i,n,s,r);let o=i;for(;i.prev!==i.next;){let l=i.prev,c=i.next;if(r?q0(i,n,s,r):X0(i)){e.push(l.i,i.i,c.i),ta(i),i=c.next,o=c.next;continue}if(i=c,i===o){a?a===1?(i=Y0(ns(i),e),Qr(i,e,t,n,s,r,2)):a===2&&$0(i,e,t,n,s,r):Qr(ns(i),e,t,n,s,r,1);break}}}function X0(i){let e=i.prev,t=i,n=i.next;if(Rt(e,t,n)>=0)return!1;let s=e.x,r=t.x,a=n.x,o=e.y,l=t.y,c=n.y,h=Math.min(s,r,a),u=Math.min(o,l,c),d=Math.max(s,r,a),f=Math.max(o,l,c),p=n.next;for(;p!==e;){if(p.x>=h&&p.x<=d&&p.y>=u&&p.y<=f&&Er(s,o,r,l,a,c,p.x,p.y)&&Rt(p.prev,p,p.next)>=0)return!1;p=p.next}return!0}function q0(i,e,t,n){let s=i.prev,r=i,a=i.next;if(Rt(s,r,a)>=0)return!1;let o=s.x,l=r.x,c=a.x,h=s.y,u=r.y,d=a.y,f=Math.min(o,l,c),p=Math.min(h,u,d),y=Math.max(o,l,c),g=Math.max(h,u,d),x=$c(f,p,e,t,n),S=$c(y,g,e,t,n),A=i.prevZ,_=i.nextZ;for(;A&&A.z>=x&&_&&_.z<=S;){if(A.x>=f&&A.x<=y&&A.y>=p&&A.y<=g&&A!==s&&A!==a&&Er(o,h,l,u,c,d,A.x,A.y)&&Rt(A.prev,A,A.next)>=0||(A=A.prevZ,_.x>=f&&_.x<=y&&_.y>=p&&_.y<=g&&_!==s&&_!==a&&Er(o,h,l,u,c,d,_.x,_.y)&&Rt(_.prev,_,_.next)>=0))return!1;_=_.nextZ}for(;A&&A.z>=x;){if(A.x>=f&&A.x<=y&&A.y>=p&&A.y<=g&&A!==s&&A!==a&&Er(o,h,l,u,c,d,A.x,A.y)&&Rt(A.prev,A,A.next)>=0)return!1;A=A.prevZ}for(;_&&_.z<=S;){if(_.x>=f&&_.x<=y&&_.y>=p&&_.y<=g&&_!==s&&_!==a&&Er(o,h,l,u,c,d,_.x,_.y)&&Rt(_.prev,_,_.next)>=0)return!1;_=_.nextZ}return!0}function Y0(i,e){let t=i;do{let n=t.prev,s=t.next.next;!Ys(n,s)&&Ff(n,t,t.next,s)&&ea(n,s)&&ea(s,n)&&(e.push(n.i,t.i,s.i),ta(t),ta(t.next),t=i=s),t=t.next}while(t!==i);return ns(t)}function $0(i,e,t,n,s,r){let a=i;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&im(a,o)){let l=Of(a,o);a=ns(a,a.next),l=ns(l,l.next),Qr(a,e,t,n,s,r,0),Qr(l,e,t,n,s,r,0);return}o=o.next}a=a.next}while(a!==i)}function K0(i,e,t,n){let s=[];for(let r=0,a=e.length;r<a;r++){let o=e[r]*n,l=r<a-1?e[r+1]*n:i.length,c=Df(i,o,l,n,!1);c===c.next&&(c.steiner=!0),s.push(nm(c))}s.sort(Z0);for(let r=0;r<s.length;r++)t=J0(s[r],t);return t}function Z0(i,e){let t=i.x-e.x;if(t===0&&(t=i.y-e.y,t===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),s=(e.next.y-e.y)/(e.next.x-e.x);t=n-s}return t}function J0(i,e){let t=j0(i,e);if(!t)return e;let n=Of(t,i);return ns(n,n.next),ns(t,t.next)}function j0(i,e){let t=e,n=i.x,s=i.y,r=-1/0,a;if(Ys(i,t))return t;do{if(Ys(i,t.next))return t.next;if(s<=t.y&&s>=t.next.y&&t.next.y!==t.y){let u=t.x+(s-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(u<=n&&u>r&&(r=u,a=t.x<t.next.x?t:t.next,u===n))return a}t=t.next}while(t!==e);if(!a)return null;let o=a,l=a.x,c=a.y,h=1/0;t=a;do{if(n>=t.x&&t.x>=l&&n!==t.x&&Uf(s<c?n:r,s,l,c,s<c?r:n,s,t.x,t.y)){let u=Math.abs(s-t.y)/(n-t.x);ea(t,i)&&(u<h||u===h&&(t.x>a.x||t.x===a.x&&Q0(a,t)))&&(a=t,h=u)}t=t.next}while(t!==o);return a}function Q0(i,e){return Rt(i.prev,i,e.prev)<0&&Rt(e.next,i,i.next)<0}function em(i,e,t,n){let s=i;do s.z===0&&(s.z=$c(s.x,s.y,e,t,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,tm(s)}function tm(i){let e,t=1;do{let n=i,s;i=null;let r=null;for(e=0;n;){e++;let a=n,o=0;for(let c=0;c<t&&(o++,a=a.nextZ,!!a);c++);let l=t;for(;o>0||l>0&&a;)o!==0&&(l===0||!a||n.z<=a.z)?(s=n,n=n.nextZ,o--):(s=a,a=a.nextZ,l--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=a}r.nextZ=null,t*=2}while(e>1);return i}function $c(i,e,t,n,s){return i=(i-t)*s|0,e=(e-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,i|e<<1}function nm(i){let e=i,t=i;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==i);return t}function Uf(i,e,t,n,s,r,a,o){return(s-a)*(e-o)>=(i-a)*(r-o)&&(i-a)*(n-o)>=(t-a)*(e-o)&&(t-a)*(r-o)>=(s-a)*(n-o)}function Er(i,e,t,n,s,r,a,o){return!(i===a&&e===o)&&Uf(i,e,t,n,s,r,a,o)}function im(i,e){return i.next.i!==e.i&&i.prev.i!==e.i&&!sm(i,e)&&(ea(i,e)&&ea(e,i)&&rm(i,e)&&(Rt(i.prev,i,e.prev)||Rt(i,e.prev,e))||Ys(i,e)&&Rt(i.prev,i,i.next)>0&&Rt(e.prev,e,e.next)>0)}function Rt(i,e,t){return(e.y-i.y)*(t.x-e.x)-(e.x-i.x)*(t.y-e.y)}function Ys(i,e){return i.x===e.x&&i.y===e.y}function Ff(i,e,t,n){let s=po(Rt(i,e,t)),r=po(Rt(i,e,n)),a=po(Rt(t,n,i)),o=po(Rt(t,n,e));return!!(s!==r&&a!==o||s===0&&fo(i,t,e)||r===0&&fo(i,n,e)||a===0&&fo(t,i,n)||o===0&&fo(t,e,n))}function fo(i,e,t){return e.x<=Math.max(i.x,t.x)&&e.x>=Math.min(i.x,t.x)&&e.y<=Math.max(i.y,t.y)&&e.y>=Math.min(i.y,t.y)}function po(i){return i>0?1:i<0?-1:0}function sm(i,e){let t=i;do{if(t.i!==i.i&&t.next.i!==i.i&&t.i!==e.i&&t.next.i!==e.i&&Ff(t,t.next,i,e))return!0;t=t.next}while(t!==i);return!1}function ea(i,e){return Rt(i.prev,i,i.next)<0?Rt(i,e,i.next)>=0&&Rt(i,i.prev,e)>=0:Rt(i,e,i.prev)<0||Rt(i,i.next,e)<0}function rm(i,e){let t=i,n=!1,s=(i.x+e.x)/2,r=(i.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&s<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==i);return n}function Of(i,e){let t=Kc(i.i,i.x,i.y),n=Kc(e.i,e.x,e.y),s=i.next,r=e.prev;return i.next=e,e.prev=i,t.next=s,s.prev=t,n.next=t,t.prev=n,r.next=n,n.prev=r,n}function Od(i,e,t,n){let s=Kc(i,e,t);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function ta(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function Kc(i,e,t){return{i,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function am(i,e,t,n){let s=0;for(let r=e,a=t-n;r<t;r+=n)s+=(i[a]-i[r])*(i[r+1]+i[a+1]),a=r;return s}var Zc=class{static triangulate(e,t,n=2){return W0(e,t,n)}},Zi=class i{static area(e){let t=e.length,n=0;for(let s=t-1,r=0;r<t;s=r++)n+=e[s].x*e[r].y-e[r].x*e[s].y;return n*.5}static isClockWise(e){return i.area(e)<0}static triangulateShape(e,t){let n=[],s=[],r=[];Bd(e),Gd(n,e);let a=e.length;t.forEach(Bd);for(let l=0;l<t.length;l++)s.push(a),a+=t[l].length,Gd(n,t[l]);let o=Zc.triangulate(n,s);for(let l=0;l<o.length;l+=3)r.push(o.slice(l,l+3));return r}};function Bd(i){let e=i.length;e>2&&i[e-1].equals(i[0])&&i.pop()}function Gd(i,e){for(let t=0;t<e.length;t++)i.push(e[t].x),i.push(e[t].y)}var na=class i extends Pt{constructor(e=new qs([new re(.5,.5),new re(-.5,.5),new re(-.5,-.5),new re(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,s=[],r=[];for(let o=0,l=e.length;o<l;o++){let c=e[o];a(c)}this.setAttribute("position",new _t(s,3)),this.setAttribute("uv",new _t(r,2)),this.computeVertexNormals();function a(o){let l=[],c=t.curveSegments!==void 0?t.curveSegments:12,h=t.steps!==void 0?t.steps:1,u=t.depth!==void 0?t.depth:1,d=t.bevelEnabled!==void 0?t.bevelEnabled:!0,f=t.bevelThickness!==void 0?t.bevelThickness:.2,p=t.bevelSize!==void 0?t.bevelSize:f-.1,y=t.bevelOffset!==void 0?t.bevelOffset:0,g=t.bevelSegments!==void 0?t.bevelSegments:3,x=t.extrudePath,S=t.UVGenerator!==void 0?t.UVGenerator:om,A,_=!1,T,v,m,w;if(x){A=x.getSpacedPoints(h),_=!0,d=!1;let ee=x.isCatmullRomCurve3?x.closed:!1;T=x.computeFrenetFrames(h,ee),v=new D,m=new D,w=new D}d||(g=0,f=0,p=0,y=0);let E=o.extractPoints(c),R=E.shape,I=E.holes;!Zi.isClockWise(R)&&(R=R.reverse());for(let ee=0,he=I.length;ee<he;ee++){let ae=I[ee];Zi.isClockWise(ae)&&(I[ee]=ae.reverse())}function P(ee){let ae=10000000000000001e-36,we=ee[0];for(let me=1;me<=ee.length;me++){let $e=me%ee.length,Ie=ee[$e],rt=Ie.x-we.x,lt=Ie.y-we.y,ft=rt*rt+lt*lt,N=Math.max(Math.abs(Ie.x),Math.abs(Ie.y),Math.abs(we.x),Math.abs(we.y)),Dt=ae*N*N;if(ft<=Dt){ee.splice($e,1),me--;continue}we=Ie}}P(R),I.forEach(P);let G=I.length,V=R;for(let ee=0;ee<G;ee++){let he=I[ee];R=R.concat(he)}function Y(ee,he,ae){return he||Ge("ExtrudeGeometry: vec does not exist"),ee.clone().addScaledVector(he,ae)}let B=R.length;function J(ee,he,ae){let we,me,$e,Ie=ee.x-he.x,rt=ee.y-he.y,lt=ae.x-ee.x,ft=ae.y-ee.y,N=Ie*Ie+rt*rt,Dt=Ie*ft-rt*lt;if(Math.abs(Dt)>Number.EPSILON){let at=Math.sqrt(N),yt=Math.sqrt(lt*lt+ft*ft),oe=he.x-rt/at,Ct=he.y+Ie/at,Be=ae.x-ft/yt,Xe=ae.y+lt/yt,z=((Be-oe)*ft-(Xe-Ct)*lt)/(Ie*ft-rt*lt);we=oe+Ie*z-ee.x,me=Ct+rt*z-ee.y;let M=we*we+me*me;if(M<=2)return new re(we,me);$e=Math.sqrt(M/2)}else{let at=!1;Ie>Number.EPSILON?lt>Number.EPSILON&&(at=!0):Ie<-Number.EPSILON?lt<-Number.EPSILON&&(at=!0):Math.sign(rt)===Math.sign(ft)&&(at=!0),at?(we=-rt,me=Ie,$e=Math.sqrt(N)):(we=Ie,me=rt,$e=Math.sqrt(N/2))}return new re(we/$e,me/$e)}let X=[];for(let ee=0,he=V.length,ae=he-1,we=ee+1;ee<he;ee++,ae++,we++)ae===he&&(ae=0),we===he&&(we=0),X[ee]=J(V[ee],V[ae],V[we]);let Q=[],ce,Me=X.concat();for(let ee=0,he=G;ee<he;ee++){let ae=I[ee];ce=[];for(let we=0,me=ae.length,$e=me-1,Ie=we+1;we<me;we++,$e++,Ie++)$e===me&&($e=0),Ie===me&&(Ie=0),ce[we]=J(ae[we],ae[$e],ae[Ie]);Q.push(ce),Me=Me.concat(ce)}let Ye;if(g===0)Ye=Zi.triangulateShape(V,I);else{let ee=[],he=[];for(let ae=0;ae<g;ae++){let we=ae/g,me=f*Math.cos(we*Math.PI/2),$e=p*Math.sin(we*Math.PI/2)+y;for(let Ie=0,rt=V.length;Ie<rt;Ie++){let lt=Y(V[Ie],X[Ie],$e);De(lt.x,lt.y,-me),we===0&&ee.push(lt)}for(let Ie=0,rt=G;Ie<rt;Ie++){let lt=I[Ie];ce=Q[Ie];let ft=[];for(let N=0,Dt=lt.length;N<Dt;N++){let at=Y(lt[N],ce[N],$e);De(at.x,at.y,-me),we===0&&ft.push(at)}we===0&&he.push(ft)}}Ye=Zi.triangulateShape(ee,he)}let $=Ye.length,xe=p+y;for(let ee=0;ee<B;ee++){let he=d?Y(R[ee],Me[ee],xe):R[ee];_?(m.copy(T.normals[0]).multiplyScalar(he.x),v.copy(T.binormals[0]).multiplyScalar(he.y),w.copy(A[0]).add(m).add(v),De(w.x,w.y,w.z)):De(he.x,he.y,0)}for(let ee=1;ee<=h;ee++)for(let he=0;he<B;he++){let ae=d?Y(R[he],Me[he],xe):R[he];_?(m.copy(T.normals[ee]).multiplyScalar(ae.x),v.copy(T.binormals[ee]).multiplyScalar(ae.y),w.copy(A[ee]).add(m).add(v),De(w.x,w.y,w.z)):De(ae.x,ae.y,u/h*ee)}for(let ee=g-1;ee>=0;ee--){let he=ee/g,ae=f*Math.cos(he*Math.PI/2),we=p*Math.sin(he*Math.PI/2)+y;for(let me=0,$e=V.length;me<$e;me++){let Ie=Y(V[me],X[me],we);De(Ie.x,Ie.y,u+ae)}for(let me=0,$e=I.length;me<$e;me++){let Ie=I[me];ce=Q[me];for(let rt=0,lt=Ie.length;rt<lt;rt++){let ft=Y(Ie[rt],ce[rt],we);_?De(ft.x,ft.y+A[h-1].y,A[h-1].x+ae):De(ft.x,ft.y,u+ae)}}}Te(),Ne();function Te(){let ee=s.length/3;if(d){let he=0,ae=B*he;for(let we=0;we<$;we++){let me=Ye[we];Tt(me[2]+ae,me[1]+ae,me[0]+ae)}he=h+g*2,ae=B*he;for(let we=0;we<$;we++){let me=Ye[we];Tt(me[0]+ae,me[1]+ae,me[2]+ae)}}else{for(let he=0;he<$;he++){let ae=Ye[he];Tt(ae[2],ae[1],ae[0])}for(let he=0;he<$;he++){let ae=Ye[he];Tt(ae[0]+B*h,ae[1]+B*h,ae[2]+B*h)}}n.addGroup(ee,s.length/3-ee,0)}function Ne(){let ee=s.length/3,he=0;_e(V,he),he+=V.length;for(let ae=0,we=I.length;ae<we;ae++){let me=I[ae];_e(me,he),he+=me.length}n.addGroup(ee,s.length/3-ee,1)}function _e(ee,he){let ae=ee.length;for(;--ae>=0;){let we=ae,me=ae-1;me<0&&(me=ee.length-1);for(let $e=0,Ie=h+g*2;$e<Ie;$e++){let rt=B*$e,lt=B*($e+1),ft=he+we+rt,N=he+me+rt,Dt=he+me+lt,at=he+we+lt;Oe(ft,N,Dt,at)}}}function De(ee,he,ae){l.push(ee),l.push(he),l.push(ae)}function Tt(ee,he,ae){nt(ee),nt(he),nt(ae);let we=s.length/3,me=S.generateTopUV(n,s,we-3,we-2,we-1);ht(me[0]),ht(me[1]),ht(me[2])}function Oe(ee,he,ae,we){nt(ee),nt(he),nt(we),nt(he),nt(ae),nt(we);let me=s.length/3,$e=S.generateSideWallUV(n,s,me-6,me-3,me-2,me-1);ht($e[0]),ht($e[1]),ht($e[3]),ht($e[1]),ht($e[2]),ht($e[3])}function nt(ee){s.push(l[ee*3+0]),s.push(l[ee*3+1]),s.push(l[ee*3+2])}function ht(ee){r.push(ee.x),r.push(ee.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,n=this.parameters.options;return lm(t,n,e)}static fromJSON(e,t){let n=[];for(let r=0,a=e.shapes.length;r<a;r++){let o=t[e.shapes[r]];n.push(o)}let s=e.options.extrudePath;return s!==void 0&&(e.options.extrudePath=new Yc[s.type]().fromJSON(s)),new i(n,e.options)}},om={generateTopUV:function(i,e,t,n,s){let r=e[t*3],a=e[t*3+1],o=e[n*3],l=e[n*3+1],c=e[s*3],h=e[s*3+1];return[new re(r,a),new re(o,l),new re(c,h)]},generateSideWallUV:function(i,e,t,n,s,r){let a=e[t*3],o=e[t*3+1],l=e[t*3+2],c=e[n*3],h=e[n*3+1],u=e[n*3+2],d=e[s*3],f=e[s*3+1],p=e[s*3+2],y=e[r*3],g=e[r*3+1],x=e[r*3+2];return Math.abs(o-h)<Math.abs(a-c)?[new re(a,1-l),new re(c,1-u),new re(d,1-p),new re(y,1-x)]:[new re(o,1-l),new re(h,1-u),new re(f,1-p),new re(g,1-x)]}};function lm(i,e,t){if(t.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];t.shapes.push(r.uuid)}else t.shapes.push(i.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}var ia=class i extends Po{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}};var is=class i extends Pt{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let r=e/2,a=t/2,o=Math.floor(n),l=Math.floor(s),c=o+1,h=l+1,u=e/o,d=t/l,f=[],p=[],y=[],g=[];for(let x=0;x<h;x++){let S=x*d-a;for(let A=0;A<c;A++){let _=A*u-r;p.push(_,-S,0),y.push(0,0,1),g.push(A/o),g.push(1-x/l)}}for(let x=0;x<l;x++)for(let S=0;S<o;S++){let A=S+c*x,_=S+c*(x+1),T=S+1+c*(x+1),v=S+1+c*x;f.push(A,_,v),f.push(_,T,v)}this.setIndex(f),this.setAttribute("position",new _t(p,3)),this.setAttribute("normal",new _t(y,3)),this.setAttribute("uv",new _t(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}};function us(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];if(Hd(s))s.isRenderTargetTexture?(ke("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone();else if(Array.isArray(s))if(Hd(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();e[t][n]=r}else e[t][n]=s.slice();else e[t][n]=s}}return e}function tn(i){let e={};for(let t=0;t<i.length;t++){let n=us(i[t]);for(let s in n)e[s]=n[s]}return e}function Hd(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function cm(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function Ph(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:it.workingColorSpace}var Bf={clone:us,merge:tn},hm=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,um=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,qn=class extends on{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=hm,this.fragmentShader=um,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=us(e.uniforms),this.uniformsGroups=cm(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?t.uniforms[s]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[s]={type:"m4",value:a.toArray()}:t.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let s=e.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=t[s.value]||null;break;case"c":this.uniforms[n].value=new Le().setHex(s.value);break;case"v2":this.uniforms[n].value=new re().fromArray(s.value);break;case"v3":this.uniforms[n].value=new D().fromArray(s.value);break;case"v4":this.uniforms[n].value=new dt().fromArray(s.value);break;case"m3":this.uniforms[n].value=new qe().fromArray(s.value);break;case"m4":this.uniforms[n].value=new Ke().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let n in e.extensions)this.extensions[n]=e.extensions[n];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},Bo=class extends qn{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},ss=class extends on{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Le(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Le(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Sa,this.normalScale=new re(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Xn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},ln=class extends ss{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new re(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new Le(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Le(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Le(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(e){this._diffuseRoughness>0!=e>0&&this.version++,this._diffuseRoughness=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get reflectivity(){return et(2.5*(this.ior-1)/(this.ior+1),0,1)}set reflectivity(e){this.ior=(1+.4*e)/(1-.4*e)}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(e){this._retroreflectivity>0!=e>0&&this.version++,this._retroreflectivity=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}get iridescenceThicknessRange(){return Tn('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(e){Tn('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=e[0],this.iridescenceThicknessMaximum=e[1]}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.diffuseRoughness=e.diffuseRoughness,this.diffuseRoughnessMap=e.diffuseRoughnessMap,this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum,this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.retroreflectivity=e.retroreflectivity,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};var mi=class extends on{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Le(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Le(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Sa,this.normalScale=new re(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Xn,this.combine=jo,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Go=class extends on{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=bf,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Ho=class extends on{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function Ci(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function Rr(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}function dm(i){function e(s,r){return i[s]-i[r]}let t=i.length,n=new Array(t);for(let s=0;s!==t;++s)n[s]=s;return n.sort(e),n}function Vd(i,e,t){let n=i.length,s=new i.constructor(n);for(let r=0,a=0;a!==n;++r){let o=t[r]*e;for(let l=0;l!==e;++l)s[a++]=i[o+l]}return s}function fm(i,e,t,n){let s=1,r=i[0];for(;r!==void 0&&r[n]===void 0;)r=i[s++];if(r===void 0)return;let a=r[n];if(a!==void 0)if(Array.isArray(a))do a=r[n],a!==void 0&&(e.push(r.time),t.push(...a)),r=i[s++];while(r!==void 0);else if(a.toArray!==void 0)do a=r[n],a!==void 0&&(e.push(r.time),a.toArray(t,t.length)),r=i[s++];while(r!==void 0);else do a=r[n],a!==void 0&&(e.push(r.time),t.push(a)),r=i[s++];while(r!==void 0)}var Yn=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],r=t[n-1];n:{e:{let a;t:{i:if(!(e<s)){for(let o=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=t[++n],e<s)break e}a=t.length;break t}if(!(e>=r)){let o=t[1];e<o&&(n=2,r=o);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=t[--n-1],e>=r)break e}a=n,n=0;break t}break n}for(;n<a;){let o=n+a>>>1;e<t[o]?a=o:n=o+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let a=0;a!==s;++a)t[a]=n[r+a];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Vo=class extends Yn{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Vc,endingEnd:Vc}}intervalChanged_(e,t,n){let s=this.parameterPositions,r=e-2,a=e+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case Wc:r=e,o=2*t-n;break;case Xc:r=s.length-2,o=t+s[r]-s[r+1];break;default:r=e,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case Wc:a=e,l=2*n-t;break;case Xc:a=1,l=n+s[1]-s[0];break;default:a=e-1,l=t}let c=(n-t)*.5,h=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,p=(n-t)/(s-t),y=p*p,g=y*p,x=-d*g+2*d*y-d*p,S=(1+d)*g+(-1.5-2*d)*y+(-.5+d)*p+1,A=(-1-f)*g+(1.5+f)*y+.5*p,_=f*g-f*y;for(let T=0;T!==o;++T)r[T]=x*a[h+T]+S*a[c+T]+A*a[l+T]+_*a[u+T];return r}},Wo=class extends Yn{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=(n-t)/(s-t),u=1-h;for(let d=0;d!==o;++d)r[d]=a[c+d]*u+a[l+d]*h;return r}},Xo=class extends Yn{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},qo=class extends Yn{interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=this.inTangents,u=this.outTangents;if(!h||!u){let p=(n-t)/(s-t),y=1-p;for(let g=0;g!==o;++g)r[g]=a[c+g]*y+a[l+g]*p;return r}let d=o*2,f=e-1;for(let p=0;p!==o;++p){let y=a[c+p],g=a[l+p],x=f*d+p*2,S=u[x],A=u[x+1],_=e*d+p*2,T=h[_],v=h[_+1],m=mm(n,t,S,T,s);r[p]=Gf(m,y,A,v,g)}return r}};function Gf(i,e,t,n,s){let r=1-i;return r*r*r*e+3*r*r*i*t+3*r*i*i*n+i*i*i*s}function pm(i,e,t,n,s){let r=1-i;return 3*r*r*(t-e)+6*r*i*(n-t)+3*i*i*(s-n)}function mm(i,e,t,n,s){let r=(i-e)/(s-e);for(let a=0;a<8;a++){let o=Gf(r,e,t,n,s)-i;if(Math.abs(o)<1e-10)break;let l=pm(r,e,t,n,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-o/l))}return r}var un=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Ci(t,this.TimeBufferType),this.values=Ci(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Ci(e.times,Array),values:Ci(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s),Rr(e.settings)&&(n.settings={inTangents:Ci(e.settings.inTangents,Array),outTangents:Ci(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Xo(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Wo(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Vo(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new qo(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case Ji:t=this.InterpolantFactoryMethodDiscrete;break;case ji:t=this.InterpolantFactoryMethodLinear;break;case _o:t=this.InterpolantFactoryMethodSmooth;break;case Hc:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return ke("KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Ji;case this.InterpolantFactoryMethodLinear:return ji;case this.InterpolantFactoryMethodSmooth:return _o;case this.InterpolantFactoryMethodBezier:return Hc}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e;Rr(this.settings)&&(Wd(this.settings.inTangents,e),Wd(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e;Rr(this.settings)&&(Xd(this.settings.inTangents,e),Xd(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<e;)++r;for(;a!==-1&&n[a]>t;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(Ge("KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,r=n.length;r===0&&(Ge("KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==r;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){Ge("KeyframeTrack: Time is not a valid number.",this,o,l),e=!1;break}if(a!==null&&a>l){Ge("KeyframeTrack: Out of order keys.",this,o,l,a),e=!1;break}a=l}if(s!==void 0&&e0(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){Ge("KeyframeTrack: Value is not a valid number.",this,o,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===_o,r=e.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=e[o],h=e[o+1];if(c!==h&&(o!==1||c!==e[0]))if(s)l=!0;else{let u=o*n,d=u-n,f=u+n;for(let p=0;p!==n;++p){let y=t[u+p];if(y!==t[d+p]||y!==t[f+p]){l=!0;break}}}if(l){if(o!==a){e[a]=e[o];let u=o*n,d=a*n;for(let f=0;f!==n;++f)t[d+f]=t[u+f]}++a}}if(r>0){e[a]=e[r];for(let o=r*n,l=a*n,c=0;c!==n;++c)t[l+c]=t[o+c];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,Rr(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function Wd(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]+=e}function Xd(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]*=e}un.prototype.ValueTypeName="";un.prototype.TimeBufferType=Float32Array;un.prototype.ValueBufferType=Float32Array;un.prototype.DefaultInterpolation=ji;var gi=class extends un{constructor(e,t,n){super(e,t,n)}};gi.prototype.ValueTypeName="bool";gi.prototype.ValueBufferType=Array;gi.prototype.DefaultInterpolation=Ji;gi.prototype.InterpolantFactoryMethodLinear=void 0;gi.prototype.InterpolantFactoryMethodSmooth=void 0;var sa=class extends un{constructor(e,t,n,s){super(e,t,n,s)}};sa.prototype.ValueTypeName="color";var xi=class extends un{constructor(e,t,n,s){super(e,t,n,s)}};xi.prototype.ValueTypeName="number";var Yo=class extends Yn{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-t)/(s-t),c=e*o;for(let h=c+o;c!==h;c+=4)mn.slerpFlat(r,0,a,c-o,a,c,l);return r}},_i=class extends un{constructor(e,t,n,s){super(e,t,n,s)}InterpolantFactoryMethodLinear(e){return new Yo(this.times,this.values,this.getValueSize(),e)}};_i.prototype.ValueTypeName="quaternion";_i.prototype.InterpolantFactoryMethodSmooth=void 0;var yi=class extends un{constructor(e,t,n){super(e,t,n)}};yi.prototype.ValueTypeName="string";yi.prototype.ValueBufferType=Array;yi.prototype.DefaultInterpolation=Ji;yi.prototype.InterpolantFactoryMethodLinear=void 0;yi.prototype.InterpolantFactoryMethodSmooth=void 0;var Li=class extends un{constructor(e,t,n,s){super(e,t,n,s)}};Li.prototype.ValueTypeName="vector";var ra=class{constructor(e="",t=-1,n=[],s=Sf){this.name=e,this.tracks=n,this.duration=t,this.blendMode=s,this.uuid=Fn(),this.userData={},this.duration<0&&this.resetDuration()}static parse(e){let t=[],n=e.tracks,s=1/(e.fps||1);for(let a=0,o=n.length;a!==o;++a)t.push(xm(n[a]).scale(s));let r=new this(e.name,e.duration,t,e.blendMode);return r.uuid=e.uuid,r.userData=JSON.parse(e.userData||"{}"),r}static toJSON(e){let t=[],n=e.tracks,s={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode,userData:JSON.stringify(e.userData)};for(let r=0,a=n.length;r!==a;++r)t.push(un.toJSON(n[r]));return s}static CreateFromMorphTargetSequence(e,t,n,s){let r=t.length,a=[];for(let o=0;o<r;o++){let l=[],c=[];l.push((o+r-1)%r,o,(o+1)%r),c.push(0,1,0);let h=dm(l);l=Vd(l,1,h),c=Vd(c,1,h),!s&&l[0]===0&&(l.push(r),c.push(c[0])),a.push(new xi(".morphTargetInfluences["+t[o].name+"]",l,c).scale(1/n))}return new this(e,-1,a)}static findByName(e,t){let n=e;if(!Array.isArray(e)){let s=e;n=s.geometry&&s.geometry.animations||s.animations}for(let s=0;s<n.length;s++)if(n[s].name===t)return n[s];return null}static CreateClipsFromMorphTargetSequences(e,t,n){let s={},r=/^([\w-]*?)([\d]+)$/;for(let o=0,l=e.length;o<l;o++){let c=e[o],h=c.name.match(r);if(h&&h.length>1){let u=h[1],d=s[u];d||(s[u]=d=[]),d.push(c)}}let a=[];for(let o in s)a.push(this.CreateFromMorphTargetSequence(o,s[o],t,n));return a}resetDuration(){let e=this.tracks,t=0;for(let n=0,s=e.length;n!==s;++n){let r=this.tracks[n];t=Math.max(t,r.times[r.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){let e=[];for(let n=0;n<this.tracks.length;n++)e.push(this.tracks[n].clone());let t=new this.constructor(this.name,this.duration,e,this.blendMode);return t.userData=JSON.parse(JSON.stringify(this.userData)),t}toJSON(){return this.constructor.toJSON(this)}};function gm(i){switch(i.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return xi;case"vector":case"vector2":case"vector3":case"vector4":return Li;case"color":return sa;case"quaternion":return _i;case"bool":case"boolean":return gi;case"string":return yi}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+i)}function xm(i){if(i.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");let e=gm(i.type);if(i.times===void 0){let n=[],s=[];fm(i.keys,n,s,"value"),i.times=n,i.values=s}let t;return e.parse!==void 0?t=e.parse(i):t=new e(i.name,i.times,i.values,i.interpolation),Rr(i.settings)&&(t.settings={inTangents:Ci(i.settings.inTangents,Float32Array),outTangents:Ci(i.settings.outTangents,Float32Array)}),t}var Hn={enabled:!1,files:{},add:function(i,e){this.enabled!==!1&&(qd(i)||(this.files[i]=e))},get:function(i){if(this.enabled!==!1&&!qd(i))return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}};function qd(i){try{let e=i.slice(i.indexOf(":")+1);return new URL(e).protocol==="blob:"}catch{return!1}}var $o=class{constructor(e,t,n){let s=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(h){o++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,d=c.length;u<d;u+=2){let f=c[u],p=c[u+1];if(f.global&&(f.lastIndex=0),f.test(h))return p}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Hf=new $o,$n=class{constructor(e){this.manager=e!==void 0?e:Hf,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};$n.DEFAULT_MATERIAL_NAME="__DEFAULT";var hi={},Jc=class extends Error{constructor(e,t){super(e),this.response=t}},$s=class extends $n{constructor(e){super(e),this.mimeType="",this.responseType="",this._abortController=new AbortController}load(e,t,n,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=Hn.get(`file:${e}`);if(r!==void 0){this.manager.itemStart(e),setTimeout(()=>{t&&t(r),this.manager.itemEnd(e)},0);return}if(hi[e]!==void 0){hi[e].push({onLoad:t,onProgress:n,onError:s});return}hi[e]=[],hi[e].push({onLoad:t,onProgress:n,onError:s});let a=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin",priority:this.priority,cache:this.cache,signal:typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),o=this.mimeType,l=this.responseType;fetch(a).then(c=>{if(c.status===200||c.status===0){if(c.status===0&&ke("FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||c.body===void 0||c.body.getReader===void 0)return c;let h=hi[e],u=c.body.getReader(),d=c.headers.get("X-File-Size")||c.headers.get("Content-Length"),f=d?parseInt(d):0,p=f!==0,y=0,g=new ReadableStream({start(x){S();function S(){u.read().then(({done:A,value:_})=>{if(A)x.close();else{y+=_.byteLength;let T=new ProgressEvent("progress",{lengthComputable:p,loaded:y,total:f});for(let v=0,m=h.length;v<m;v++){let w=h[v];w.onProgress&&w.onProgress(T)}x.enqueue(_),S()}},A=>{x.error(A)})}}});return new Response(g)}else throw new Jc(`fetch for "${c.url}" responded with ${c.status}: ${c.statusText}`,c)}).then(c=>{switch(l){case"arraybuffer":return c.arrayBuffer();case"blob":return c.blob();case"document":return c.text().then(h=>new DOMParser().parseFromString(h,o));case"json":return c.json();default:if(o==="")return c.text();{let u=/charset="?([^;"\s]*)"?/i.exec(o),d=u&&u[1]?u[1].toLowerCase():void 0,f=new TextDecoder(d);return c.arrayBuffer().then(p=>f.decode(p))}}}).then(c=>{Hn.add(`file:${e}`,c);let h=hi[e];delete hi[e];for(let u=0,d=h.length;u<d;u++){let f=h[u];f.onLoad&&f.onLoad(c)}}).catch(c=>{let h=hi[e];if(h===void 0)throw this.manager.itemError(e),c;delete hi[e];for(let u=0,d=h.length;u<d;u++){let f=h[u];f.onError&&f.onError(c)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var As=new WeakMap,Ko=class extends $n{constructor(e){super(e)}load(e,t,n,s){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,a=Hn.get(`image:${e}`);if(a!==void 0){if(a.complete===!0)r.manager.itemStart(e),setTimeout(function(){t&&t(a),r.manager.itemEnd(e)},0);else{let u=As.get(a);u===void 0&&(u=[],As.set(a,u)),u.push({onLoad:t,onError:s})}return a}let o=Ps("img");function l(){h(),t&&t(this);let u=As.get(this)||[];for(let d=0;d<u.length;d++){let f=u[d];f.onLoad&&f.onLoad(this)}As.delete(this),r.manager.itemEnd(e)}function c(u){h(),s&&s(u),Hn.remove(`image:${e}`);let d=As.get(this)||[];for(let f=0;f<d.length;f++){let p=d[f];p.onError&&p.onError(u)}As.delete(this),r.manager.itemError(e),r.manager.itemEnd(e)}function h(){o.removeEventListener("load",l,!1),o.removeEventListener("error",c,!1)}return o.addEventListener("load",l,!1),o.addEventListener("error",c,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),Hn.add(`image:${e}`,o),r.manager.itemStart(e),o.fetchPriority=this.priority,o.src=e,o}};var aa=class extends $n{constructor(e){super(e)}load(e,t,n,s){let r=new Yt,a=new Ko(this.manager);return a.setPriority(this.priority),a.setCache(this.cache),a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(e,function(o){r.image=o,r.needsUpdate=!0,t!==void 0&&t(r)},n,s),r}},rs=class extends It{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Le(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},oa=class extends rs{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(It.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Le(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},Oc=new Ke,Yd=new D,$d=new D,Ks=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new re(512,512),this.mapType=dn,this.map=null,this.mapPass=null,this.matrix=new Ke,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Ii,this._frameExtents=new re(1,1),this._viewportCount=1,this._viewports=[new dt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;Yd.setFromMatrixPosition(e.matrixWorld),t.position.copy(Yd),$d.setFromMatrixPosition(e.target.matrixWorld),t.lookAt($d),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,s){Oc.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(Oc,e.coordinateSystem,e.reversedDepth);let r=this._frameExtents,a=s?s.z/r.x:1,o=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;e.coordinateSystem===Is||e.reversedDepth?t.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),t.multiply(Oc)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this.filterNode=e.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.autoUpdate=this.autoUpdate,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},mo=new D,go=new mn,Gn=new D,la=class extends It{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Ke,this.projectionMatrix=new Ke,this.projectionMatrixInverse=new Ke,this.coordinateSystem=wn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(mo,go,Gn),Gn.x===1&&Gn.y===1&&Gn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(mo,go,Gn.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){let s=super.updateWorldMatrix(e,t,n);return this.matrixWorld.decompose(mo,go,Gn),Gn.x===1&&Gn.y===1&&Gn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(mo,go,Gn.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},zi=new D,Kd=new re,Zd=new re,Gt=class extends la{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Qi*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(zr*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Qi*2*Math.atan(Math.tan(zr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){zi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(zi.x,zi.y).multiplyScalar(-e/zi.z),zi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(zi.x,zi.y).multiplyScalar(-e/zi.z)}getViewSize(e,t){return this.getViewBounds(e,Kd,Zd),t.subVectors(Zd,Kd)}setViewOffset(e,t,n,s,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(zr*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,t-=a.offsetY*n/c,s*=a.width/l,n*=a.height/c}let o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},jc=class extends Ks{constructor(){super(new Gt(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){let t=this.camera,n=Qi*2*e.angle*this.focus,s=this.mapSize.width/this.mapSize.height*this.aspect,r=e.distance||t.far;(n!==t.fov||s!==t.aspect||r!==t.far)&&(t.fov=n,t.aspect=s,t.far=r,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this.aspect=e.aspect,this}toJSON(){let e=super.toJSON();return e.focus=this.focus,e.aspect=this.aspect,e}},ca=class extends rs{constructor(e,t,n=0,s=Math.PI/3,r=0,a=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(It.DEFAULT_UP),this.updateMatrix(),this.target=new It,this.distance=n,this.angle=s,this.penumbra=r,this.decay=a,this.map=null,this.shadow=new jc}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.map=e.map,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.angle=this.angle,t.object.decay=this.decay,t.object.penumbra=this.penumbra,t.object.target=this.target.uuid,this.map&&this.map.isTexture&&(t.object.map=this.map.toJSON(e).uuid),t.object.shadow=this.shadow.toJSON(),t}},Qc=class extends Ks{constructor(){super(new Gt(90,1,.5,500)),this.isPointLightShadow=!0}},ha=class extends rs{constructor(e,t,n=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new Qc}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}},as=class extends la{constructor(e=-1,t=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-e,a=n+e,o=s+t,l=s-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},eh=class extends Ks{constructor(){super(new as(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Ni=class extends rs{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(It.DEFAULT_UP),this.updateMatrix(),this.target=new It,this.shadow=new eh}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}};var vi=class{static extractUrlBase(e){let t=e.lastIndexOf("/");return t===-1?"./":e.slice(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}};var Bc=new WeakMap,ua=class extends $n{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&ke("ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&ke("ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"},this._abortController=new AbortController}setOptions(e){return this.options=e,this}load(e,t,n,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,a=Hn.get(`image-bitmap:${e}`);if(a!==void 0){if(r.manager.itemStart(e),a.then){a.then(c=>{Bc.has(a)===!0?(s&&s(Bc.get(a)),r.manager.itemError(e),r.manager.itemEnd(e)):(t&&t(c),r.manager.itemEnd(e))});return}setTimeout(function(){t&&t(a),r.manager.itemEnd(e)},0);return}let o={};o.credentials=this.withCredentials||this.crossOrigin!=="anonymous"?"include":"same-origin",o.headers=this.requestHeader,o.priority=this.priority,o.cache=this.cache,o.signal=typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal;let l=fetch(e,o).then(function(c){return c.blob()}).then(function(c){return createImageBitmap(c,Object.assign({},r.options,{colorSpaceConversion:"none"}))}).then(function(c){return Hn.add(`image-bitmap:${e}`,c),t&&t(c),r.manager.itemEnd(e),c}).catch(function(c){s&&s(c),Bc.set(l,c),Hn.remove(`image-bitmap:${e}`),r.manager.itemError(e),r.manager.itemEnd(e)});Hn.add(`image-bitmap:${e}`,l),r.manager.itemStart(e)}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var Es=-90,Rs=1,Zs=class extends It{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Gt(Es,Rs,e,t);s.layers=this.layers,this.add(s);let r=new Gt(Es,Rs,e,t);r.layers=this.layers,this.add(r);let a=new Gt(Es,Rs,e,t);a.layers=this.layers,this.add(a);let o=new Gt(Es,Rs,e,t);o.layers=this.layers,this.add(o);let l=new Gt(Es,Rs,e,t);l.layers=this.layers,this.add(l);let c=new Gt(Es,Rs,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,r,a,o,l]=t;for(let c of t)this.remove(c);if(e===wn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===Is)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,h]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;let y=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let g=!1;e.isWebGLRenderer===!0?g=e.state.buffers.depth.getReversed():g=e.reversedDepthBuffer,e.setRenderTarget(n,0,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(n,1,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(n,4,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.mipmapsAutoUpdate=y,e.setRenderTarget(n,5,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,h),e.setRenderTarget(u,d,f),e.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},Zo=class extends Gt{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}};var Lh="\\[\\]\\.:\\/",_m=new RegExp("["+Lh+"]","g"),Nh="[^"+Lh+"]",ym="[^"+Lh.replace("\\.","")+"]",vm=/((?:WC+[\/:])*)/.source.replace("WC",Nh),Mm=/(WCOD+)?/.source.replace("WCOD",ym),Sm=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Nh),bm=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Nh),wm=new RegExp("^"+vm+Mm+Sm+bm+"$"),Tm=["material","materials","bones","map"],xo=["__proto__","constructor","prototype"],th=class{constructor(e,t,n){let s=n||Mt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},Mt=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(_m,"")}static parseTrackName(e){let t=wm.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);Tm.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===t||o.uuid===t)return o;let l=n(o.children);if(l)return l}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){ke("PropertyBinding: No target node found for track: "+this.path+".");return}if(xo.includes(n)||xo.includes(t.objectIndex)||xo.includes(s)||xo.includes(r)){Ge("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material){Ge("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){Ge("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){Ge("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===c){c=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){Ge("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){Ge("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){Ge("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(c!==void 0){if(e[c]===void 0){Ge("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let a=e[s];if(a===void 0){let c=t.nodeName;Ge("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){Ge("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){Ge("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}if(a[r]===void 0){Ge("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",e);return}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Mt.Composite=th;Mt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Mt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Mt.prototype.GetterByBindingType=[Mt.prototype._getValue_direct,Mt.prototype._getValue_array,Mt.prototype._getValue_arrayElement,Mt.prototype._getValue_toArray];Mt.prototype.SetterByBindingTypeAndVersioning=[[Mt.prototype._setValue_direct,Mt.prototype._setValue_direct_setNeedsUpdate,Mt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Mt.prototype._setValue_array,Mt.prototype._setValue_array_setNeedsUpdate,Mt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Mt.prototype._setValue_arrayElement,Mt.prototype._setValue_arrayElement_setNeedsUpdate,Mt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Mt.prototype._setValue_fromArray,Mt.prototype._setValue_fromArray_setNeedsUpdate,Mt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var J2=new Float32Array(1);var Gh=class Gh{constructor(e,t,n,s){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,s){let r=this.elements;return r[0]=e,r[2]=t,r[1]=n,r[3]=s,this}};Gh.prototype.isMatrix2=!0;var nh=Gh;function Dh(i,e,t,n){let s=Am(n);switch(t){case Mh:return i*e;case il:return i*e/s.components*s.byteLength;case sl:return i*e/s.components*s.byteLength;case Ui:return i*e*2/s.components*s.byteLength;case rl:return i*e*2/s.components*s.byteLength;case Sh:return i*e*3/s.components*s.byteLength;case En:return i*e*4/s.components*s.byteLength;case al:return i*e*4/s.components*s.byteLength;case ma:case ga:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case xa:case _a:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case ll:case hl:return Math.max(i,16)*Math.max(e,8)/4;case ol:case cl:return Math.max(i,8)*Math.max(e,8)/2;case ul:case dl:case pl:case ml:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case fl:case ya:case gl:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case xl:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case _l:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case yl:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case vl:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case Ml:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case Sl:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case bl:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case wl:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case Tl:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case Al:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case El:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case Rl:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case zl:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case Cl:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case kl:case Il:case Pl:return Math.ceil(i/4)*Math.ceil(e/4)*16;case Ll:case Nl:return Math.ceil(i/4)*Math.ceil(e/4)*8;case va:case Dl:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Am(i){switch(i){case dn:case xh:return{byteLength:1,components:1};case er:case _h:case Un:return{byteLength:2,components:1};case tl:case nl:return{byteLength:2,components:4};case Dn:case el:case en:return{byteLength:4,components:1};case yh:case vh:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?ke("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function hp(){let i=null,e=!1,t=null,n=null;function s(r,a){n=i.requestAnimationFrame(s),t(r,a)}return{start:function(){e!==!0&&t!==null&&i!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function Rm(i){let e=new WeakMap;function t(l,c){let h=l.array,u=l.usage,d=h.byteLength,f=i.createBuffer();i.bindBuffer(c,f),i.bufferData(c,h,u),l.onUploadCallback();let p;if(h instanceof Float32Array)p=i.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)p=i.HALF_FLOAT;else if(h instanceof Uint16Array)p=i.UNSIGNED_SHORT;else if(h instanceof Int16Array)p=i.SHORT;else if(h instanceof Uint32Array)p=i.UNSIGNED_INT;else if(h instanceof Int32Array)p=i.INT;else if(h instanceof Int8Array)p=i.BYTE;else if(h instanceof Uint8Array)p=i.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)p=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:f,type:p,bytesPerElement:h.BYTES_PER_ELEMENT,version:l.version,size:d}}function n(l,c,h){let u=c.array,d=c.updateRanges;if(i.bindBuffer(h,l),d.length===0)i.bufferSubData(h,0,u);else{d.sort(s);let f=0;for(let p=1;p<d.length;p++){let y=d[f],g=d[p];g.start<=y.start+y.count+1?y.count=Math.max(y.count,g.start+g.count-y.start):(++f,d[f]=g)}d.length=f+1;for(let p=0,y=d.length;p<y;p++){let g=d[p];i.bufferSubData(h,g.start*u.BYTES_PER_ELEMENT,u,g.start,g.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(l,c){return l.start-c.start}function r(l){return l.isInterleavedBufferAttribute&&(l=l.data),e.get(l)}function a(l){l.isInterleavedBufferAttribute&&(l=l.data);let c=e.get(l);c&&(i.deleteBuffer(c.buffer),e.delete(l))}function o(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let u=e.get(l);(!u||u.version<l.version)&&e.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let h=e.get(l);if(h===void 0)e.set(l,t(l,c));else if(h.version<l.version){if(h.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(h.buffer,l,c),h.version=l.version}}return{get:r,remove:a,update:o}}var zm=`#ifdef USE_ALPHAHASH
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
#endif`,km=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Im=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Pm=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Lm=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Nm=`#ifdef USE_AOMAP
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
#endif`,Dm=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Um=`#ifdef USE_BATCHING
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
#endif`,Fm=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Om=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Bm=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Gm=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Hm=`#ifdef USE_IRIDESCENCE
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
#endif`,Vm=`#ifdef USE_BUMPMAP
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
#endif`,Wm=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Xm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,qm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Ym=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,$m=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Km=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Zm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Jm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,jm=`#define PI 3.141592653589793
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
} // validated`,Qm=`vec3 transformedNormal = objectNormal;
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
#endif`,eg=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,tg=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,ng=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,ig=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,sg="gl_FragColor = linearToOutputTexel( gl_FragColor );",rg=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,ag=`#ifdef USE_ENVMAP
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
#endif`,og=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,lg=`#ifdef USE_ENVMAP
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
#endif`,cg=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,hg=`#ifdef USE_ENVMAP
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
#endif`,ug=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,dg=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,fg=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,pg=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,mg=`#ifdef USE_GRADIENTMAP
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
}`,gg=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,xg=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,_g=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,yg=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,vg=`#ifdef USE_ANISOTROPY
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
#endif`,Mg=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Sg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,bg=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,wg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Tg=`PhysicalMaterial material;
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
#endif`,Ag=`uniform sampler2D dfgLUT;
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
}`,Eg=`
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
#endif`,Rg=`#if defined( RE_IndirectDiffuse )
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
#endif`,zg=`#if defined( RE_IndirectDiffuse )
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
#endif`,kg=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Ig=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Pg=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Lg=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Ng=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Dg=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Ug=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Fg=`#if defined( USE_POINTS_UV )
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
#endif`,Og=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Bg=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Gg=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Hg=`#if defined( USE_MORPHCOLORS )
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
#endif`,Vg=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Wg=`#ifdef USE_MORPHTARGETS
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
#endif`,Xg=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,qg=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Yg=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,$g=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Kg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Zg=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Jg=`#ifdef USE_NORMALMAP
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
#endif`,jg=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Qg=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,e1=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,t1=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,n1=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,i1=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,s1=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,r1=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,a1=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,o1=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,l1=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,c1=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,h1=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,u1=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,d1=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,f1=`float getShadowMask() {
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
}`,p1=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,m1=`#ifdef USE_SKINNING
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
#endif`,g1=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,x1=`#ifdef USE_SKINNING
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
#endif`,_1=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,y1=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,v1=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,M1=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,S1=`#ifdef USE_TRANSMISSION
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
#endif`,b1=`#ifdef USE_TRANSMISSION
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
#endif`,w1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,T1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,A1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,E1=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,R1=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,z1=`uniform sampler2D t2D;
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
}`,C1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,k1=`uniform float backgroundBlurriness;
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
}`,I1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,P1=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,L1=`#include <common>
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
}`,N1=`#if DEPTH_PACKING == 3200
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
}`,D1=`#define DISTANCE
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
}`,U1=`#define DISTANCE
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
}`,F1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,O1=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,B1=`uniform float scale;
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
}`,G1=`uniform vec3 diffuse;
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
}`,H1=`#include <common>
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
}`,V1=`uniform vec3 diffuse;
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
}`,W1=`#define LAMBERT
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
}`,X1=`#define LAMBERT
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
}`,q1=`#define MATCAP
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
}`,Y1=`#define MATCAP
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
}`,$1=`#define NORMAL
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
}`,K1=`#define NORMAL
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
}`,Z1=`#define PHONG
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
}`,J1=`#define PHONG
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
}`,j1=`#define STANDARD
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
}`,Q1=`#define STANDARD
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
}`,ex=`#define TOON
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
}`,tx=`#define TOON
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
}`,nx=`uniform float size;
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
}`,ix=`uniform vec3 diffuse;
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
}`,sx=`#include <common>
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
}`,rx=`uniform vec3 color;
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
}`,ax=`uniform float rotation;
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
}`,ox=`uniform vec3 diffuse;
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
}`,tt={alphahash_fragment:zm,alphahash_pars_fragment:Cm,alphamap_fragment:km,alphamap_pars_fragment:Im,alphatest_fragment:Pm,alphatest_pars_fragment:Lm,aomap_fragment:Nm,aomap_pars_fragment:Dm,batching_pars_vertex:Um,batching_vertex:Fm,begin_vertex:Om,beginnormal_vertex:Bm,bsdfs:Gm,iridescence_fragment:Hm,bumpmap_pars_fragment:Vm,clipping_planes_fragment:Wm,clipping_planes_pars_fragment:Xm,clipping_planes_pars_vertex:qm,clipping_planes_vertex:Ym,color_fragment:$m,color_pars_fragment:Km,color_pars_vertex:Zm,color_vertex:Jm,common:jm,defaultnormal_vertex:Qm,displacementmap_pars_vertex:eg,displacementmap_vertex:tg,emissivemap_fragment:ng,emissivemap_pars_fragment:ig,colorspace_fragment:sg,colorspace_pars_fragment:rg,envmap_fragment:ag,envmap_common_pars_fragment:og,envmap_pars_fragment:lg,envmap_pars_vertex:cg,envmap_physical_pars_fragment:vg,envmap_vertex:hg,fog_vertex:ug,fog_pars_vertex:dg,fog_fragment:fg,fog_pars_fragment:pg,gradientmap_pars_fragment:mg,lightmap_pars_fragment:gg,lights_lambert_fragment:xg,lights_lambert_pars_fragment:_g,lights_pars_begin:yg,lights_toon_fragment:Mg,lights_toon_pars_fragment:Sg,lights_phong_fragment:bg,lights_phong_pars_fragment:wg,lights_physical_fragment:Tg,lights_physical_pars_fragment:Ag,lights_fragment_begin:Eg,lights_fragment_maps:Rg,lights_fragment_end:zg,lightprobes_pars_fragment:Cg,logdepthbuf_fragment:kg,logdepthbuf_pars_fragment:Ig,logdepthbuf_pars_vertex:Pg,logdepthbuf_vertex:Lg,map_fragment:Ng,map_pars_fragment:Dg,map_particle_fragment:Ug,map_particle_pars_fragment:Fg,metalnessmap_fragment:Og,metalnessmap_pars_fragment:Bg,morphinstance_vertex:Gg,morphcolor_vertex:Hg,morphnormal_vertex:Vg,morphtarget_pars_vertex:Wg,morphtarget_vertex:Xg,normal_fragment_begin:qg,normal_fragment_maps:Yg,normal_pars_fragment:$g,normal_pars_vertex:Kg,normal_vertex:Zg,normalmap_pars_fragment:Jg,clearcoat_normal_fragment_begin:jg,clearcoat_normal_fragment_maps:Qg,clearcoat_pars_fragment:e1,iridescence_pars_fragment:t1,opaque_fragment:n1,packing:i1,premultiplied_alpha_fragment:s1,project_vertex:r1,dithering_fragment:a1,dithering_pars_fragment:o1,roughnessmap_fragment:l1,roughnessmap_pars_fragment:c1,shadowmap_pars_fragment:h1,shadowmap_pars_vertex:u1,shadowmap_vertex:d1,shadowmask_pars_fragment:f1,skinbase_vertex:p1,skinning_pars_vertex:m1,skinning_vertex:g1,skinnormal_vertex:x1,specularmap_fragment:_1,specularmap_pars_fragment:y1,tonemapping_fragment:v1,tonemapping_pars_fragment:M1,transmission_fragment:S1,transmission_pars_fragment:b1,uv_pars_fragment:w1,uv_pars_vertex:T1,uv_vertex:A1,worldpos_vertex:E1,background_vert:R1,background_frag:z1,backgroundCube_vert:C1,backgroundCube_frag:k1,cube_vert:I1,cube_frag:P1,depth_vert:L1,depth_frag:N1,distance_vert:D1,distance_frag:U1,equirect_vert:F1,equirect_frag:O1,linedashed_vert:B1,linedashed_frag:G1,meshbasic_vert:H1,meshbasic_frag:V1,meshlambert_vert:W1,meshlambert_frag:X1,meshmatcap_vert:q1,meshmatcap_frag:Y1,meshnormal_vert:$1,meshnormal_frag:K1,meshphong_vert:Z1,meshphong_frag:J1,meshphysical_vert:j1,meshphysical_frag:Q1,meshtoon_vert:ex,meshtoon_frag:tx,points_vert:nx,points_frag:ix,shadow_vert:sx,shadow_frag:rx,sprite_vert:ax,sprite_frag:ox},Aa=class extends gn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new Xr(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Pi(5,5,5),r=new qn({name:"CubemapFromEquirect",uniforms:us(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:cn,blending:ls});r.uniforms.tEquirect.value=t;let a=new Lt(s,r),o=t.minFilter;return t.minFilter===Zn&&(t.minFilter=Ht),new Zs(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,s=!0){let r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,n,s);e.setRenderTarget(r)}},Gl=class{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new Zs(1,10,null),this._boxMesh=new Lt(new Pi(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let n;return e.mapping===Mi||e.mapping===Di?(this._cubemapMaterial===null&&(this._cubemapMaterial=Wf(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Vf(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=e,this.render(t,0,n),t}render(e,t,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=e,r.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),r.update(this._renderer,s),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Wf(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Vf(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function Hl(i,e,t){return new Aa(i,{minFilter:Zn,generateMipmaps:e,type:Un,colorSpace:an,depthBuffer:t})}function ir(i,e,t){return new qn({name:i,uniforms:e,vertexShader:tt.cube_vert,fragmentShader:t,side:cn,blending:ls,depthTest:!1,depthWrite:!1})}function Vf(i){return ir(i+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Wf(i){return ir(i+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var lx=256,Xf=256,cx=512,Wh=class{constructor(e){this._cubeMapGenerator=new Gl(e,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,n=null){let s=t*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,a=Math.min(Math.max(ba(6/r),16),lx),o=Math.min(2*a,Xf),l=2/o,c=2/a,h=Math.max(Math.sqrt(Math.max(r*r-c*c/3-l*l/6,0)),.25*c);n!==null&&n.width!==a&&(n.dispose(),n=null),n===null&&(n=Hl(a,!1,!1),n.texture.minFilter=Ht);let u=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=hx());let d=this._blurMaterial.uniforms;return d.envMap.value=u.texture,d.falloff.value=-.5/(h*h),d.level.value=Math.log2(u.width/o),d.sourceSize.value=o,d.radius.value=a>16?Math.ceil(4*h/l):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){let t=e.image,s=e.mapping===Mi||e.mapping===Di?t[0].width||t[0].image.width:t.width/8,r=Math.min(Math.max(ba(s),Xf),cx);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=Hl(r,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}};function hx(){return ir("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var Se={common:{diffuse:{value:new Le(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new qe},alphaMap:{value:null},alphaMapTransform:{value:new qe},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new qe}},envmap:{envMap:{value:null},envMapRotation:{value:new qe},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new qe}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new qe}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new qe},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new qe},normalScale:{value:new re(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new qe},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new qe}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new qe}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new qe}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Le(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new Le(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new qe},alphaTest:{value:0},uvTransform:{value:new qe}},sprite:{diffuse:{value:new Le(16777215)},opacity:{value:1},center:{value:new re(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new qe},alphaMap:{value:null},alphaMapTransform:{value:new qe},alphaTest:{value:0}}},Qn={basic:{uniforms:tn([Se.common,Se.specularmap,Se.envmap,Se.aomap,Se.lightmap,Se.fog]),vertexShader:tt.meshbasic_vert,fragmentShader:tt.meshbasic_frag},lambert:{uniforms:tn([Se.common,Se.specularmap,Se.envmap,Se.aomap,Se.lightmap,Se.emissivemap,Se.bumpmap,Se.normalmap,Se.displacementmap,Se.fog,Se.lights,{emissive:{value:new Le(0)},envMapIntensity:{value:1}}]),vertexShader:tt.meshlambert_vert,fragmentShader:tt.meshlambert_frag},phong:{uniforms:tn([Se.common,Se.specularmap,Se.envmap,Se.aomap,Se.lightmap,Se.emissivemap,Se.bumpmap,Se.normalmap,Se.displacementmap,Se.fog,Se.lights,{emissive:{value:new Le(0)},specular:{value:new Le(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:tt.meshphong_vert,fragmentShader:tt.meshphong_frag},standard:{uniforms:tn([Se.common,Se.envmap,Se.aomap,Se.lightmap,Se.emissivemap,Se.bumpmap,Se.normalmap,Se.displacementmap,Se.roughnessmap,Se.metalnessmap,Se.fog,Se.lights,{emissive:{value:new Le(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:tt.meshphysical_vert,fragmentShader:tt.meshphysical_frag},toon:{uniforms:tn([Se.common,Se.aomap,Se.lightmap,Se.emissivemap,Se.bumpmap,Se.normalmap,Se.displacementmap,Se.gradientmap,Se.fog,Se.lights,{emissive:{value:new Le(0)}}]),vertexShader:tt.meshtoon_vert,fragmentShader:tt.meshtoon_frag},matcap:{uniforms:tn([Se.common,Se.bumpmap,Se.normalmap,Se.displacementmap,Se.fog,{matcap:{value:null}}]),vertexShader:tt.meshmatcap_vert,fragmentShader:tt.meshmatcap_frag},points:{uniforms:tn([Se.points,Se.fog]),vertexShader:tt.points_vert,fragmentShader:tt.points_frag},dashed:{uniforms:tn([Se.common,Se.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:tt.linedashed_vert,fragmentShader:tt.linedashed_frag},depth:{uniforms:tn([Se.common,Se.displacementmap]),vertexShader:tt.depth_vert,fragmentShader:tt.depth_frag},normal:{uniforms:tn([Se.common,Se.bumpmap,Se.normalmap,Se.displacementmap,{opacity:{value:1}}]),vertexShader:tt.meshnormal_vert,fragmentShader:tt.meshnormal_frag},sprite:{uniforms:tn([Se.sprite,Se.fog]),vertexShader:tt.sprite_vert,fragmentShader:tt.sprite_frag},background:{uniforms:{uvTransform:{value:new qe},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:tt.background_vert,fragmentShader:tt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new qe}},vertexShader:tt.backgroundCube_vert,fragmentShader:tt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:tt.cube_vert,fragmentShader:tt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:tt.equirect_vert,fragmentShader:tt.equirect_frag},distance:{uniforms:tn([Se.common,Se.displacementmap,{referencePosition:{value:new D},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:tt.distance_vert,fragmentShader:tt.distance_frag},shadow:{uniforms:tn([Se.lights,Se.fog,{color:{value:new Le(0)},opacity:{value:1}}]),vertexShader:tt.shadow_vert,fragmentShader:tt.shadow_frag}};Qn.physical={uniforms:tn([Qn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new qe},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new qe},clearcoatNormalScale:{value:new re(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new qe},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new qe},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new qe},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new qe},sheen:{value:0},sheenColor:{value:new Le(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new qe},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new qe},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new qe},transmissionSamplerSize:{value:new re},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new qe},attenuationDistance:{value:0},attenuationColor:{value:new Le(0)},specularColor:{value:new Le(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new qe},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new qe},anisotropyVector:{value:new re},anisotropyMap:{value:null},anisotropyMapTransform:{value:new qe}}]),vertexShader:tt.meshphysical_vert,fragmentShader:tt.meshphysical_frag};var Ol={r:0,b:0,g:0},ux=new Ke,up=new qe;up.set(-1,0,0,0,1,0,0,0,1);function dx(i,e,t,n,s,r){let a=new Le(0),o=s===!0?0:1,l,c,h=null,u=0,d=null,f=new WeakMap,p=null;function y(T){let v=T.isScene===!0?T.background:null;if(v&&v.isTexture){let m=v.mapping;(m===Mi||m===Di||m===da||m===fa)&&T.backgroundBlurriness>0&&v.isPMREMTexture===!1?v=g(T):v=e.get(v)}return v}function g(T){let v=T.background,m=f.get(T);m===void 0&&(m={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){m.texture.removeEventListener("dispose",m.onTextureDispose),m.texture=null,m.renderTarget.dispose(),m.renderTarget=null}},f.set(T,m));let w=T.backgroundBlurriness;if(m.texture!==v||m.version!==v.pmremVersion||m.blurriness!==w){let E=v.image;if(!(E&&(v.isCubeTexture===!0?E.length===6&&E.includes(void 0)===!1:E.height>0)))return null;p===null&&(p=new Wh(i)),m.renderTarget=p.fromTexture(v,w,m.renderTarget),m.texture!==v&&(m.texture!==null&&m.texture.removeEventListener("dispose",m.onTextureDispose),v.addEventListener("dispose",m.onTextureDispose),m.texture=v),m.version=v.pmremVersion,m.blurriness=w}return m.renderTarget.texture}function x(T){let v=!1,m=y(T);m===null?A(a,o):m&&m.isColor&&(A(m,1),v=!0);let w=i.xr.getEnvironmentBlendMode();w==="additive"?t.buffers.color.setClear(0,0,0,1,r):w==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(i.autoClear||v)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function S(T,v){let m=y(v);m&&m.isCubeTexture?(c===void 0&&(c=new Lt(new Pi(1,1,1),new qn({name:"BackgroundCubeMaterial",uniforms:us(Qn.backgroundCube.uniforms),vertexShader:Qn.backgroundCube.vertexShader,fragmentShader:Qn.backgroundCube.fragmentShader,side:cn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(w,E,R){this.matrixWorld.copyPosition(R.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=m,c.material.uniforms.backgroundBlurriness.value=v.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(ux.makeRotationFromEuler(v.backgroundRotation)).transpose(),m.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(up),c.material.toneMapped=it.getTransfer(m.colorSpace)!==gt,(h!==m||u!==m.version||d!==i.toneMapping)&&(c.material.needsUpdate=!0,h=m,u=m.version,d=i.toneMapping),c.layers.enableAll(),T.unshift(c,c.geometry,c.material,0,0,null)):m&&m.isTexture&&(l===void 0&&(l=new Lt(new is(2,2),new qn({name:"BackgroundMaterial",uniforms:us(Qn.background.uniforms),vertexShader:Qn.background.vertexShader,fragmentShader:Qn.background.fragmentShader,side:Kn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=m,l.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,l.material.toneMapped=it.getTransfer(m.colorSpace)!==gt,m.matrixAutoUpdate===!0&&m.updateMatrix(),l.material.uniforms.uvTransform.value.copy(m.matrix),(h!==m||u!==m.version||d!==i.toneMapping)&&(l.material.needsUpdate=!0,h=m,u=m.version,d=i.toneMapping),l.layers.enableAll(),T.unshift(l,l.geometry,l.material,0,0,null))}function A(T,v){T.getRGB(Ol,Ph(i)),t.buffers.color.setClear(Ol.r,Ol.g,Ol.b,v,r)}function _(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),f=new WeakMap,p!==null&&(p.dispose(),p=null)}return{getClearColor:function(){return a},setClearColor:function(T,v=1){a.set(T),o=v,A(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(T){o=T,A(a,o)},render:x,addToRenderList:S,dispose:_}}function fx(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=d(null),r=s,a=!1;function o(I,U,P,G,V){let Y=!1,B=u(I,G,P,U);r!==B&&(r=B,c(r.object)),Y=f(I,G,P,V),Y&&p(I,G,P,V),V!==null&&e.update(V,i.ELEMENT_ARRAY_BUFFER),(Y||a)&&(a=!1,_(I,U,P,G),V!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(V).buffer))}function l(){return i.createVertexArray()}function c(I){return i.bindVertexArray(I)}function h(I){return i.deleteVertexArray(I)}function u(I,U,P,G){let V=G.wireframe===!0,Y=n[U.id];Y===void 0&&(Y={},n[U.id]=Y);let B=I.isInstancedMesh===!0?I.id:0,J=Y[B];J===void 0&&(J={},Y[B]=J);let X=J[P.id];X===void 0&&(X={},J[P.id]=X);let Q=X[V];return Q===void 0&&(Q=d(l()),X[V]=Q),Q}function d(I){let U=[],P=[],G=[];for(let V=0;V<t;V++)U[V]=0,P[V]=0,G[V]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:U,enabledAttributes:P,attributeDivisors:G,object:I,attributes:{},index:null}}function f(I,U,P,G){let V=r.attributes,Y=U.attributes,B=0,J=P.getAttributes();for(let X in J)if(J[X].location>=0){let ce=V[X],Me=Y[X];if(Me===void 0&&(X==="instanceMatrix"&&I.instanceMatrix&&(Me=I.instanceMatrix),X==="instanceColor"&&I.instanceColor&&(Me=I.instanceColor)),ce===void 0||ce.attribute!==Me||Me&&ce.data!==Me.data)return!0;B++}return r.attributesNum!==B||r.index!==G}function p(I,U,P,G){let V={},Y=U.attributes,B=0,J=P.getAttributes();for(let X in J)if(J[X].location>=0){let ce=Y[X];ce===void 0&&(X==="instanceMatrix"&&I.instanceMatrix&&(ce=I.instanceMatrix),X==="instanceColor"&&I.instanceColor&&(ce=I.instanceColor));let Me={};Me.attribute=ce,ce&&ce.data&&(Me.data=ce.data),V[X]=Me,B++}r.attributes=V,r.attributesNum=B,r.index=G}function y(){let I=r.newAttributes;for(let U=0,P=I.length;U<P;U++)I[U]=0}function g(I){x(I,0)}function x(I,U){let P=r.newAttributes,G=r.enabledAttributes,V=r.attributeDivisors;P[I]=1,G[I]===0&&(i.enableVertexAttribArray(I),G[I]=1),V[I]!==U&&(i.vertexAttribDivisor(I,U),V[I]=U)}function S(){let I=r.newAttributes,U=r.enabledAttributes;for(let P=0,G=U.length;P<G;P++)U[P]!==I[P]&&(i.disableVertexAttribArray(P),U[P]=0)}function A(I,U,P,G,V,Y,B){B===!0?i.vertexAttribIPointer(I,U,P,V,Y):i.vertexAttribPointer(I,U,P,G,V,Y)}function _(I,U,P,G){y();let V=G.attributes,Y=P.getAttributes(),B=U.defaultAttributeValues;for(let J in Y){let X=Y[J];if(X.location>=0){let Q=V[J];if(Q===void 0&&(J==="instanceMatrix"&&I.instanceMatrix&&(Q=I.instanceMatrix),J==="instanceColor"&&I.instanceColor&&(Q=I.instanceColor)),Q!==void 0){let ce=Q.normalized,Me=Q.itemSize,Ye=e.get(Q);if(Ye===void 0)continue;let $=Ye.buffer,xe=Ye.type,Te=Ye.bytesPerElement,Ne=xe===i.INT||xe===i.UNSIGNED_INT||Q.gpuType===el;if(Q.isInterleavedBufferAttribute){let _e=Q.data,De=_e.isInterleavedBuffer===!0?_e.stride:_e.itemSize,Tt=Q.offset;if(_e.isInstancedInterleavedBuffer||_e.isInstancedBufferAttribute){for(let Oe=0;Oe<X.locationSize;Oe++)x(X.location+Oe,_e.meshPerAttribute);I.isInstancedMesh!==!0&&G._maxInstanceCount===void 0&&(G._maxInstanceCount=_e.meshPerAttribute*_e.count)}else for(let Oe=0;Oe<X.locationSize;Oe++)g(X.location+Oe);i.bindBuffer(i.ARRAY_BUFFER,$);for(let Oe=0;Oe<X.locationSize;Oe++)A(X.location+Oe,Me/X.locationSize,xe,ce,De*Te,(Tt+Me/X.locationSize*Oe)*Te,Ne)}else{if(Q.isInstancedBufferAttribute){for(let _e=0;_e<X.locationSize;_e++)x(X.location+_e,Q.meshPerAttribute);I.isInstancedMesh!==!0&&G._maxInstanceCount===void 0&&(G._maxInstanceCount=Q.meshPerAttribute*Q.count)}else for(let _e=0;_e<X.locationSize;_e++)g(X.location+_e);i.bindBuffer(i.ARRAY_BUFFER,$);for(let _e=0;_e<X.locationSize;_e++)A(X.location+_e,Me/X.locationSize,xe,ce,Me*Te,Me/X.locationSize*_e*Te,Ne)}}else if(B!==void 0){let ce=B[J];if(ce!==void 0)switch(ce.length){case 2:i.vertexAttrib2fv(X.location,ce);break;case 3:i.vertexAttrib3fv(X.location,ce);break;case 4:i.vertexAttrib4fv(X.location,ce);break;default:i.vertexAttrib1fv(X.location,ce)}}}}S()}function T(){E();for(let I in n){let U=n[I];for(let P in U){let G=U[P];for(let V in G){let Y=G[V];for(let B in Y)h(Y[B].object),delete Y[B];delete G[V]}}delete n[I]}}function v(I){if(n[I.id]===void 0)return;let U=n[I.id];for(let P in U){let G=U[P];for(let V in G){let Y=G[V];for(let B in Y)h(Y[B].object),delete Y[B];delete G[V]}}delete n[I.id]}function m(I){for(let U in n){let P=n[U];for(let G in P){let V=P[G];if(V[I.id]===void 0)continue;let Y=V[I.id];for(let B in Y)h(Y[B].object),delete Y[B];delete V[I.id]}}}function w(I){for(let U in n){let P=n[U],G=I.isInstancedMesh===!0?I.id:0,V=P[G];if(V!==void 0){for(let Y in V){let B=V[Y];for(let J in B)h(B[J].object),delete B[J];delete V[Y]}delete P[G],Object.keys(P).length===0&&delete n[U]}}}function E(){R(),a=!0,r!==s&&(r=s,c(r.object))}function R(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:E,resetDefaultState:R,dispose:T,releaseStatesOfGeometry:v,releaseStatesOfObject:w,releaseStatesOfProgram:m,initAttributes:y,enableAttribute:g,disableUnusedAttributes:S}}function px(i,e,t){let n;function s(l){n=l}function r(l,c){i.drawArrays(n,l,c),t.update(c,n,1)}function a(l,c,h){h!==0&&(i.drawArraysInstanced(n,l,c,h),t.update(c,n,h))}function o(l,c,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,h);let d=0;for(let f=0;f<h;f++)d+=c[f];t.update(d,n,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function mx(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let m=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(m.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(m){return!(m!==En&&n.convert(m)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(m){let w=m===Un&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(m!==dn&&m!==en&&!w&&n.convert(m)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(m){if(m==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";m="mediump"}return m==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",h=l(c);h!==c&&(ke("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let u=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),d=t.logarithmicDepthBuffer===!0&&u===!1;t.reversedDepthBuffer===!0&&u===!1&&ke("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&u===!0&&ke("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let f=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),p=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),y=i.getParameter(i.MAX_TEXTURE_SIZE),g=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),x=i.getParameter(i.MAX_VERTEX_ATTRIBS),S=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),A=i.getParameter(i.MAX_VARYING_VECTORS),_=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),T=i.getParameter(i.MAX_SAMPLES),v=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:d,reversedDepthBuffer:u,maxTextures:f,maxVertexTextures:p,maxTextureSize:y,maxCubemapSize:g,maxAttributes:x,maxVertexUniforms:S,maxVaryings:A,maxFragmentUniforms:_,maxSamples:T,samples:v}}function gx(i){let e=this,t=null,n=0,s=!1,r=!1,a=new Nn,o=new qe,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){let f=u.length!==0||d||n!==0||s;return s=d,n=u.length,f},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,d){t=h(u,d,0)},this.setState=function(u,d,f){let p=u.clippingPlanes,y=u.clipIntersection,g=u.clipShadows,x=i.get(u);if(!s||p===null||p.length===0||r&&!g)r?h(null):c();else{let S=r?0:n,A=S*4,_=x.clippingState||null;l.value=_,_=h(p,d,A,f);for(let T=0;T!==A;++T)_[T]=t[T];x.clippingState=_,this.numIntersection=y?this.numPlanes:0,this.numPlanes+=S}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function h(u,d,f,p){let y=u!==null?u.length:0,g=null;if(y!==0){if(g=l.value,p!==!0||g===null){let x=f+y*4,S=d.matrixWorldInverse;o.getNormalMatrix(S),(g===null||g.length<x)&&(g=new Float32Array(x));for(let A=0,_=f;A!==y;++A,_+=4)a.copy(u[A]).applyMatrix4(S,o),a.normal.toArray(g,_),g[_+3]=a.constant}l.value=g,l.needsUpdate=!0}return e.numPlanes=y,e.numIntersection=0,g}}var qf=256,xx=3,_x=20,dp=256,fp=16,yx=3,vx=new D,Mx=new Le,Vl=class i{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new Gl(e,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,s=100,r={}){let{size:a=256,position:o=vx}=r,l=this._renderer;this._setSize(a);let c=this._allocateTarget(),h=this._getSourceTarget(!0);t>0&&(h.texture.mipmapsAutoUpdate=!1);let u=l.autoClear,d=l.autoClearColor,f=l.autoClearDepth,p=l.autoClearStencil,y=e.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,y===null&&(e.background=l.getClearColor(Mx));let g=new Zs(n,s,h);return g.position.copy(o),g.update(l,e),l.autoClear=u,l.autoClearColor=d,l.autoClearDepth=f,l.autoClearStencil=p,e.background=y,t>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(qf,ba(e))}_fromTexture(e,t){e.mapping===Mi||e.mapping===Di?this._setSize(e.image.length===0?qf:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=Hl(e,!1,!1),n=Math.log2(e)-xx;for(let s=0;s<=n;s++)t.texture.mipmaps.push({width:e>>s,height:e>>s});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=Hl(t,!0,e)),this._sourceTarget}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=Sx(),this._integrationMaterial=bx());let t=this._cubeSize,n=e.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(t/fp);for(let a=0;a<=n;a++){let o=i.lodToRoughness(a,n);if(a>n-yx)r.roughness.value=o,this._cubeMapGenerator.render(e,a,this._integrationMaterial);else{let l=o>0?Math.log2(t)+.5*Math.log2(6/(dp*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=l,this._cubeMapGenerator.render(e,a,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=wx());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(e,0,n),s.envMap.value=e.texture,this._cubeMapGenerator.render(r,0,n)}};function Sx(){return ir("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${dp}u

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
	`)}function bx(){return ir("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:fp}},`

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
	`)}function wx(){return ir("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${_x}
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
	`)}function Tx(i){let e=new WeakMap,t=new WeakMap,n=null;function s(d,f=!1){return d==null?null:f?a(d):r(d)}function r(d){if(d&&d.isTexture){let f=d.mapping;if(f===da||f===fa)if(e.has(d)){let p=e.get(d).texture;return o(p,d.mapping)}else{let p=d.image;if(p&&p.height>0){let y=new Aa(p.height);return y.fromEquirectangularTexture(i,d),e.set(d,y),d.addEventListener("dispose",c),o(y.texture,d.mapping)}else return null}}return d}function a(d){if(d&&d.isTexture&&d.isPMREMTexture!==!0){let f=d.mapping,p=f===da||f===fa,y=f===Mi||f===Di;if(p||y){let g=t.get(d),x=g!==void 0?g.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==x)return n===null&&(n=new Vl(i)),g=p?n.fromEquirectangular(d,g):n.fromCubemap(d,g),g.texture.pmremVersion=d.pmremVersion,t.set(d,g),g.texture;if(g!==void 0)return g.texture;{let S=d.image;return p&&S&&S.height>0||y&&S&&l(S)?(n===null&&(n=new Vl(i)),g=p?n.fromEquirectangular(d):n.fromCubemap(d),g.texture.pmremVersion=d.pmremVersion,t.set(d,g),d.addEventListener("dispose",h),g.texture):null}}}return d}function o(d,f){return f===da?d.mapping=Mi:f===fa&&(d.mapping=Di),d}function l(d){let f=0,p=6;for(let y=0;y<p;y++)d[y]!==void 0&&f++;return f===p}function c(d){let f=d.target;f.removeEventListener("dispose",c);let p=e.get(f);p!==void 0&&(e.delete(f),p.dispose())}function h(d){let f=d.target;f.removeEventListener("dispose",h);let p=t.get(f);p!==void 0&&(t.delete(f),p.dispose())}function u(){e=new WeakMap,t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:u}}function Ax(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s=i.getExtension(n);return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let s=t(n);return s===null&&Tn("WebGLRenderer: "+n+" extension not supported."),s}}}function Ex(i,e,t,n){let s={},r=new WeakMap,a=new FinalizationRegistry(p=>delete s[p]);function o(p){l(p.target)}function l(p){p.index!==null&&e.remove(p.index);for(let g in p.attributes)e.remove(p.attributes[g]);p.removeEventListener("dispose",o),delete s[p.id],a.unregister(p);let y=r.get(p);y&&(e.remove(y),r.delete(p)),n.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,t.memory.geometries--}function c(p,y){return s[y.id]!==void 0||(y.addEventListener("dispose",o),s[y.id]=new WeakRef(y),a.register(y,y.id,y),t.memory.geometries++),y}function h(p){let y=p.attributes;for(let g in y)e.update(y[g],i.ARRAY_BUFFER)}function u(p){let y=p.index,g=p.attributes.position,x=0;if(g===void 0)return;let S=y!==null?y.count:g.count-1,A=g.count>=65535?Fs:Us,_=new A(Math.ceil(S/3)*6,1),T=_.array;if(y!==null){let m=y.array;x=y.version;for(let w=0,E=0;w<S;w+=3){let R=m[w+0],I=m[w+1],U=m[w+2];T[E++]=R,T[E++]=I,T[E++]=I,T[E++]=U,T[E++]=U,T[E++]=R}}else{x=g.version;for(let m=0,w=0;m<S;m+=3){let E=m+0,R=m+1,I=m+2;T[w++]=E,T[w++]=R,T[w++]=R,T[w++]=I,T[w++]=I,T[w++]=E}}_.version=x;let v=r.get(p);v&&e.remove(v),r.set(p,_)}function d(p){let y=r.get(p);if(y){let g=p.index;g!==null&&y.version<g.version&&u(p)}else u(p);return r.get(p)}function f(){for(let p in s){let y=s[p].deref();y!==void 0&&l(y)}}return{get:c,update:h,getWireframeAttribute:d,dispose:f}}function Rx(i,e,t){let n;function s(u){n=u}let r,a;function o(u){r=u.type,a=u.bytesPerElement}function l(u,d){i.drawElements(n,d,r,u*a),t.update(d,n,1)}function c(u,d,f){f!==0&&(i.drawElementsInstanced(n,d,r,u*a,f),t.update(d,n,f))}function h(u,d,f){if(f===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,r,u,0,f);let y=0;for(let g=0;g<f;g++)y+=d[g];t.update(y,n,1)}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function zx(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(t.calls++,a){case i.TRIANGLES:t.triangles+=o*(r/3);break;case i.LINES:t.lines+=o*(r/2);break;case i.LINE_STRIP:t.lines+=o*(r-1);break;case i.LINE_LOOP:t.lines+=o*r;break;case i.POINTS:t.points+=o*r;break;default:Ge("WebGLInfo: Unknown draw mode:",a);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function Cx(i,e,t){let n=new WeakMap,s=new dt;function r(a,o,l){let c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=h!==void 0?h.length:0,d=n.get(o);if(d===void 0||d.count!==u){let E=function(){m.dispose(),n.delete(o),o.removeEventListener("dispose",E)};d!==void 0&&d.texture.dispose();let f=o.morphAttributes.position!==void 0,p=o.morphAttributes.normal!==void 0,y=o.morphAttributes.color!==void 0,g=o.morphAttributes.position||[],x=o.morphAttributes.normal||[],S=o.morphAttributes.color||[],A=0;f===!0&&(A=1),p===!0&&(A=2),y===!0&&(A=3);let _=o.attributes.position.count*A,T=1;_>e.maxTextureSize&&(T=Math.ceil(_/e.maxTextureSize),_=e.maxTextureSize);let v=new Float32Array(_*T*4*u),m=new Nr(v,_,T,u);m.type=en,m.needsUpdate=!0;let w=A*4;for(let R=0;R<u;R++){let I=g[R],U=x[R],P=S[R],G=_*T*4*R;for(let V=0;V<I.count;V++){let Y=V*w;f===!0&&(s.fromBufferAttribute(I,V),v[G+Y+0]=s.x,v[G+Y+1]=s.y,v[G+Y+2]=s.z,v[G+Y+3]=0),p===!0&&(s.fromBufferAttribute(U,V),v[G+Y+4]=s.x,v[G+Y+5]=s.y,v[G+Y+6]=s.z,v[G+Y+7]=0),y===!0&&(s.fromBufferAttribute(P,V),v[G+Y+8]=s.x,v[G+Y+9]=s.y,v[G+Y+10]=s.z,v[G+Y+11]=P.itemSize===4?s.w:1)}}d={count:u,texture:m,size:new re(_,T)},n.set(o,d),o.addEventListener("dispose",E)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",a.morphTexture,t);else{let f=0;for(let y=0;y<c.length;y++)f+=c[y];let p=o.morphTargetsRelative?1:1-f;l.getUniforms().setValue(i,"morphTargetBaseInfluence",p),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",d.texture,t),l.getUniforms().setValue(i,"morphTargetsTextureSize",d.size)}return{update:r}}function kx(i,e,t,n,s){let r=new WeakMap;function a(c){let h=s.render.frame,u=c.geometry,d=e.get(c,u);if(r.get(d)!==h&&(e.update(d),r.set(d,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(t.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let f=c.skeleton;r.get(f)!==h&&(f.update(),r.set(f,h))}return d}function o(){r=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),n.releaseStatesOfObject(h),t.remove(h.instanceMatrix),h.instanceColor!==null&&t.remove(h.instanceColor)}return{update:a,dispose:o}}var Ix={[ch]:"LINEAR_TONE_MAPPING",[hh]:"REINHARD_TONE_MAPPING",[uh]:"CINEON_TONE_MAPPING",[dh]:"ACES_FILMIC_TONE_MAPPING",[ph]:"AGX_TONE_MAPPING",[mh]:"NEUTRAL_TONE_MAPPING",[fh]:"CUSTOM_TONE_MAPPING"};function Px(i,e,t,n,s,r){let a=new gn(e,t,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=null,h=new Pt;h.setAttribute("position",new _t([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new _t([0,2,0,0,2,0],2));let u=new Bo({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),d=new Lt(h,u),f=new as(-1,1,1,-1,0,1),p=null,y=null,g=!1,x,S=null,A=[],_=!1,T=performance.now();this.setSize=function(v,m){a.setSize(v,m),o!==null&&o.setSize(v,m),l!==null&&l.setSize(v,m);for(let w=0;w<A.length;w++){let E=A[w];E.setSize&&E.setSize(v,m)}},this.setEffects=function(v){A=v,_=A.length>0&&A[0].isRenderPass===!0;let m=a.width,w=a.height;A.length>0&&o===null&&(o=new gn(m,w,{type:Un,depthBuffer:!1,stencilBuffer:!1}),l=new gn(m,w,{type:Un,depthBuffer:!1,stencilBuffer:!1}));let E=s===!0&&A.some(R=>R.needsDepthTexture===!0);E!==(a.depthTexture!==null)&&(E===!0&&c===null&&(c=new fi(m,w),r===!0&&(c.format=Jn,c.type=hs)),a.dispose(),a.depthTexture=E?c:null,a.resolveDepthBuffer=E,a.storeMultisampledDepthBuffer=E);for(let R=0;R<A.length;R++){let I=A[R];I.setSize&&I.setSize(m,w),E&&I.needsDepthTexture===!0&&I.setDepthTexture&&I.setDepthTexture(c)}},this.begin=function(v,m){if(g||v.toneMapping===An&&A.length===0)return!1;if(S=m,m!==null){let w=m.width,E=m.height;(a.width!==w||a.height!==E)&&this.setSize(w,E)}return _===!1&&v.setRenderTarget(a),x=v.toneMapping,v.toneMapping=An,!0},this.hasRenderPass=function(){return _},this.end=function(v){v.toneMapping=x,g=!0;let m=performance.now(),w=(m-T)/1e3;T=m;let E=a,R=o;for(let I=0;I<A.length;I++){let U=A[I];U.enabled!==!1&&(U.render(v,R,E,w),U.needsSwap!==!1&&(E=R,R=R===o?l:o))}if(p!==v.outputColorSpace||y!==v.toneMapping){p=v.outputColorSpace,y=v.toneMapping,u.defines={},it.getTransfer(p)===gt&&(u.defines.SRGB_TRANSFER="");let I=Ix[y];I&&(u.defines[I]=""),u.needsUpdate=!0}u.uniforms.tDiffuse.value=E.texture,v.setRenderTarget(S),v.render(d,f),S=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),h.dispose(),u.dispose()}}var pp=new Yt,mp=new fi(1,1),gp=new qr(1),xp=new Nr,_p=new zo,yp=new Xr,Yf=[],$f=[],Kf=new Float32Array(16),Zf=new Float32Array(9),Jf=new Float32Array(4);function sr(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,r=Yf[s];if(r===void 0&&(r=new Float32Array(s),Yf[s]=r),e!==0){n.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,i[a].toArray(r,o)}return r}function Vt(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function Wt(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function Xl(i,e){let t=$f[e];t===void 0&&(t=new Int32Array(e),$f[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function Lx(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function Nx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Vt(t,e))return;i.uniform2fv(this.addr,e),Wt(t,e)}}function Dx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Vt(t,e))return;i.uniform3fv(this.addr,e),Wt(t,e)}}function Ux(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Vt(t,e))return;i.uniform4fv(this.addr,e),Wt(t,e)}}function Fx(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Vt(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),Wt(t,e)}else{if(Vt(t,n))return;Jf.set(n),i.uniformMatrix2fv(this.addr,!1,Jf),Wt(t,n)}}function Ox(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Vt(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),Wt(t,e)}else{if(Vt(t,n))return;Zf.set(n),i.uniformMatrix3fv(this.addr,!1,Zf),Wt(t,n)}}function Bx(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Vt(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),Wt(t,e)}else{if(Vt(t,n))return;Kf.set(n),i.uniformMatrix4fv(this.addr,!1,Kf),Wt(t,n)}}function Gx(i,e){let t=this.cache;e=Number(e),t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function Hx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Vt(t,e))return;i.uniform2iv(this.addr,e),Wt(t,e)}}function Vx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Vt(t,e))return;i.uniform3iv(this.addr,e),Wt(t,e)}}function Wx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Vt(t,e))return;i.uniform4iv(this.addr,e),Wt(t,e)}}function Xx(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function qx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Vt(t,e))return;i.uniform2uiv(this.addr,e),Wt(t,e)}}function Yx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Vt(t,e))return;i.uniform3uiv(this.addr,e),Wt(t,e)}}function $x(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Vt(t,e))return;i.uniform4uiv(this.addr,e),Wt(t,e)}}function ql(i){return i.version===0&&(i.compareFunction=Ah,i.needsUpdate=!0),i}function Kx(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=ql(mp):r=pp,t.setTexture2D(e||r,s)}function Zx(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||_p,s)}function Jx(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=ql(gp):r=yp,t.setTextureCube(e||r,s)}function jx(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||xp,s)}function Qx(i){switch(i){case 5126:return Lx;case 35664:return Nx;case 35665:return Dx;case 35666:return Ux;case 35674:return Fx;case 35675:return Ox;case 35676:return Bx;case 5124:case 35670:return Gx;case 35667:case 35671:return Hx;case 35668:case 35672:return Vx;case 35669:case 35673:return Wx;case 5125:return Xx;case 36294:return qx;case 36295:return Yx;case 36296:return $x;case 35678:case 36198:case 36298:case 36306:case 35682:return Kx;case 35679:case 36299:case 36307:return Zx;case 35680:case 36300:case 36308:case 36293:return Jx;case 36289:case 36303:case 36311:case 36292:return jx}}function e3(i,e){i.uniform1fv(this.addr,e)}function t3(i,e){let t=sr(e,this.size,2);i.uniform2fv(this.addr,t)}function n3(i,e){let t=sr(e,this.size,3);i.uniform3fv(this.addr,t)}function i3(i,e){let t=sr(e,this.size,4);i.uniform4fv(this.addr,t)}function s3(i,e){let t=sr(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function r3(i,e){let t=sr(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function a3(i,e){let t=sr(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function o3(i,e){i.uniform1iv(this.addr,e)}function l3(i,e){i.uniform2iv(this.addr,e)}function c3(i,e){i.uniform3iv(this.addr,e)}function h3(i,e){i.uniform4iv(this.addr,e)}function u3(i,e){i.uniform1uiv(this.addr,e)}function d3(i,e){i.uniform2uiv(this.addr,e)}function f3(i,e){i.uniform3uiv(this.addr,e)}function p3(i,e){i.uniform4uiv(this.addr,e)}function m3(i,e,t){let n=this.cache,s=e.length,r=Xl(t,s);Vt(n,r)||(i.uniform1iv(this.addr,r),Wt(n,r));let a;this.type===i.SAMPLER_2D_SHADOW?a=ql(mp):a=pp;for(let o=0;o!==s;++o)t.setTexture2D(e[o]||a,r[o])}function g3(i,e,t){let n=this.cache,s=e.length,r=Xl(t,s);Vt(n,r)||(i.uniform1iv(this.addr,r),Wt(n,r));for(let a=0;a!==s;++a)t.setTexture3D(e[a]||_p,r[a])}function x3(i,e,t){let n=this.cache,s=e.length,r=Xl(t,s);Vt(n,r)||(i.uniform1iv(this.addr,r),Wt(n,r));let a;this.type===i.SAMPLER_CUBE_SHADOW?a=ql(gp):a=yp;for(let o=0;o!==s;++o)t.setTextureCube(e[o]||a,r[o])}function _3(i,e,t){let n=this.cache,s=e.length,r=Xl(t,s);Vt(n,r)||(i.uniform1iv(this.addr,r),Wt(n,r));for(let a=0;a!==s;++a)t.setTexture2DArray(e[a]||xp,r[a])}function y3(i){switch(i){case 5126:return e3;case 35664:return t3;case 35665:return n3;case 35666:return i3;case 35674:return s3;case 35675:return r3;case 35676:return a3;case 5124:case 35670:return o3;case 35667:case 35671:return l3;case 35668:case 35672:return c3;case 35669:case 35673:return h3;case 5125:return u3;case 36294:return d3;case 36295:return f3;case 36296:return p3;case 35678:case 36198:case 36298:case 36306:case 35682:return m3;case 35679:case 36299:case 36307:return g3;case 35680:case 36300:case 36308:case 36293:return x3;case 36289:case 36303:case 36311:case 36292:return _3}}var Xh=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=Qx(t.type)}},qh=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=y3(t.type)}},Yh=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(e,t[o.id],n)}}},Hh=/(\w+)(\])?(\[|\.)?/g;function jf(i,e){i.seq.push(e),i.map[e.id]=e}function v3(i,e,t){let n=i.name,s=n.length;for(Hh.lastIndex=0;;){let r=Hh.exec(n),a=Hh.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){jf(t,c===void 0?new Xh(o,i,e):new qh(o,i,e));break}else{let u=t.map[o];u===void 0&&(u=new Yh(o),jf(t,u)),t=u}}}var nr=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let o=e.getActiveUniform(t,a),l=e.getUniformLocation(t,o.name);v3(o,l,this)}let s=[],r=[];for(let a of this.seq)a.type===e.SAMPLER_2D_SHADOW||a.type===e.SAMPLER_CUBE_SHADOW||a.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(e,t,n,s){let r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,a=t.length;r!==a;++r){let o=t[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,r=e.length;s!==r;++s){let a=e[s];a.id in t&&n.push(a)}return n}};function Qf(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var M3=37297,S3=0;function b3(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return n.join(`
`)}var ep=new qe;function w3(i){it._getMatrix(ep,it.workingColorSpace,i);let e=`mat3( ${ep.elements.map(t=>t.toFixed(4))} )`;switch(it.getTransfer(i)){case Pr:return[e,"LinearTransferOETF"];case gt:return[e,"sRGBTransferOETF"];default:return ke("WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function tp(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),r=(i.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return t.toUpperCase()+`

`+r+`

`+b3(i.getShaderSource(e),o)}else return r}function T3(i,e){let t=w3(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var A3={[ch]:"Linear",[hh]:"Reinhard",[uh]:"Cineon",[dh]:"ACESFilmic",[ph]:"AgX",[mh]:"Neutral",[fh]:"Custom"};function E3(i,e){let t=A3[e];return t===void 0?(ke("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var Bl=new D;function R3(){it.getLuminanceCoefficients(Bl);let i=Bl.x.toFixed(4),e=Bl.y.toFixed(4),t=Bl.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function z3(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Ta).join(`
`)}function C3(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function k3(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(e,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),t[a]={type:r.type,location:i.getAttribLocation(e,a),locationSize:o}}return t}function Ta(i){return i!==""}function np(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function ip(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var I3=/^[ \t]*#include +<([\w\d./]+)>/gm;function $h(i){return i.replace(I3,P3)}function P3(i,e){let t=tt[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return $h(t)}var L3=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function sp(i){return i.replace(L3,N3)}function N3(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function rp(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}var D3={[os]:"SHADOWMAP_TYPE_PCF",[Js]:"SHADOWMAP_TYPE_VSM"};function U3(i){return D3[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var F3={[Di]:"ENVMAP_MODE_REFRACTION"};function O3(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":F3[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var B3={[jo]:"ENVMAP_BLENDING_MULTIPLY",[yf]:"ENVMAP_BLENDING_MIX",[vf]:"ENVMAP_BLENDING_ADD"};function G3(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":B3[i.combine]||"ENVMAP_BLENDING_NONE"}function H3(i,e,t,n){let s=i.getContext(),r=t.defines,a=t.vertexShader,o=t.fragmentShader,l=U3(t),c=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=O3(t),u=G3(t),d=z3(t),f=C3(r),p=s.createProgram(),y,g,x=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(y=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f].filter(Ta).join(`
`),y.length>0&&(y+=`
`),g=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f].filter(Ta).join(`
`),g.length>0&&(g+=`
`)):(y=[rp(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Ta).join(`
`),g=[rp(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMap?"#define "+u:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==An?"#define TONE_MAPPING":"",t.toneMapping!==An?tt.tonemapping_pars_fragment:"",t.toneMapping!==An?E3("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",tt.colorspace_pars_fragment,T3("linearToOutputTexel",t.outputColorSpace),R3(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Ta).join(`
`)),a=$h(a),a=np(a,t),a=ip(a,t),o=$h(o),o=np(o,t),o=ip(o,t),a=sp(a),o=sp(o),t.isRawShaderMaterial!==!0&&(x=`#version 300 es
`,y=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+y,g=["#define varying in",t.glslVersion===Rh?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Rh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+g);let S=x+y+a,A=x+g+o,_=Qf(s,s.VERTEX_SHADER,S),T=Qf(s,s.FRAGMENT_SHADER,A);s.attachShader(p,_),s.attachShader(p,T),t.index0AttributeName!==void 0?s.bindAttribLocation(p,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(p,0,"position"),s.linkProgram(p);function v(R){if(i.debug.checkShaderErrors){let I=s.getProgramInfoLog(p)||"",U=s.getShaderInfoLog(_)||"",P=s.getShaderInfoLog(T)||"",G=I.trim(),V=U.trim(),Y=P.trim(),B=!0,J=!0;if(s.getProgramParameter(p,s.LINK_STATUS)===!1)if(B=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,p,_,T);else{let X=tp(s,_,"vertex"),Q=tp(s,T,"fragment");Ge("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(p,s.VALIDATE_STATUS)+`

Material Name: `+R.name+`
Material Type: `+R.type+`

Program Info Log: `+G+`
`+X+`
`+Q)}else G!==""?ke("WebGLProgram: Program Info Log:",G):(V===""||Y==="")&&(J=!1);J&&(R.diagnostics={runnable:B,programLog:G,vertexShader:{log:V,prefix:y},fragmentShader:{log:Y,prefix:g}})}s.deleteShader(_),s.deleteShader(T),m=new nr(s,p),w=k3(s,p)}let m;this.getUniforms=function(){return m===void 0&&v(this),m};let w;this.getAttributes=function(){return w===void 0&&v(this),w};let E=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return E===!1&&(E=s.getProgramParameter(p,M3)),E},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(p),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=S3++,this.cacheKey=e,this.usedTimes=1,this.program=p,this.vertexShader=_,this.fragmentShader=T,this}var V3=0,Kh=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new Zh(e),t.set(e,n)),n}},Zh=class{constructor(e){this.id=V3++,this.code=e,this.usedTimes=0}};function W3(i){return i===Ui||i===ya||i===va}function X3(i,e,t,n,s,r){let a=new Dr,o=new Kh,l=new Set,c=[],h=new Map,u=n.logarithmicDepthBuffer,d={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function f(m){return l.add(m),m===0?"uv":`uv${m}`}function p(m,w,E,R,I,U){let P=R.fog,G=I.geometry,V=m.isMeshStandardMaterial||m.isMeshLambertMaterial||m.isMeshPhongMaterial?R.environment:null,Y=m.isMeshStandardMaterial||m.isMeshLambertMaterial&&!m.envMap||m.isMeshPhongMaterial&&!m.envMap,B=e.get(m.envMap||V,Y),J=d[m.type],X=n.precision;m.precision!==null&&(X=n.getMaxPrecision(m.precision),X!==m.precision&&ke("WebGLProgram.getParameters:",m.precision,"not supported, using",X,"instead."));let Q=G.morphAttributes.position||G.morphAttributes.normal||G.morphAttributes.color,ce=Q!==void 0?Q.length:0,Me=0;G.morphAttributes.position!==void 0&&(Me=1),G.morphAttributes.normal!==void 0&&(Me=2),G.morphAttributes.color!==void 0&&(Me=3);let Ye,$,xe,Te;if(J){let ve=Qn[J];Ye=ve.vertexShader,$=ve.fragmentShader}else{Ye=m.vertexShader,$=m.fragmentShader;let ve=o.getVertexShaderStage(m),Qe=o.getFragmentShaderStage(m);o.update(m,ve,Qe),xe=ve.id,Te=Qe.id}let Ne=i.getRenderTarget(),_e=i.state.buffers.depth.getReversed(),De=I.isInstancedMesh===!0,Tt=I.isBatchedMesh===!0,Oe=!!m.map,nt=!!m.matcap,ht=!!B,ee=ht&&B.isPMREMTexture===!0,he=!!m.aoMap,ae=!!m.lightMap,we=!!m.bumpMap&&m.wireframe===!1,me=!!m.normalMap,$e=!!m.displacementMap,Ie=!!m.emissiveMap,rt=!!m.metalnessMap,lt=!!m.roughnessMap,ft=m.anisotropy>0,N=m.clearcoat>0,Dt=m.diffuseRoughness>0,at=m.dispersion>0,yt=m.retroreflectivity>0,oe=m.iridescence>0,Ct=m.sheen>0,Be=m.transmission>0,Xe=ft&&!!m.anisotropyMap,z=N&&!!m.clearcoatMap,M=N&&!!m.clearcoatNormalMap,F=N&&!!m.clearcoatRoughnessMap,te=Dt&&!!m.diffuseRoughnessMap,j=oe&&!!m.iridescenceMap,le=oe&&!!m.iridescenceThicknessMap,de=Ct&&!!m.sheenColorMap,K=Ct&&!!m.sheenRoughnessMap,Z=!!m.specularMap,ue=!!m.specularColorMap,Ae=!!m.specularIntensityMap,C=Be&&!!m.transmissionMap,q=Be&&!!m.thicknessMap,ne=!!m.gradientMap,se=!!m.alphaMap,ge=m.alphaTest>0,ye=!!m.alphaHash,Ve=!!m.extensions,ie=An;m.toneMapped&&(Ne===null||Ne.isXRRenderTarget===!0)&&(ie=i.toneMapping);let Ze=ee?B.isCompressedCubeTexture?B.image[0].mipmaps:B.mipmaps:null,Ce={shaderID:J,shaderType:m.type,shaderName:m.name,vertexShader:Ye,fragmentShader:$,defines:m.defines,customVertexShaderID:xe,customFragmentShaderID:Te,isRawShaderMaterial:m.isRawShaderMaterial===!0,glslVersion:m.glslVersion,precision:X,batching:Tt,batchingColor:Tt&&I._colorsTexture!==null,instancing:De,instancingColor:De&&I.instanceColor!==null,instancingMorph:De&&I.morphTexture!==null,outputColorSpace:Ne===null?i.outputColorSpace:Ne.isXRRenderTarget===!0?Ne.texture.colorSpace:it.workingColorSpace,alphaToCoverage:!!m.alphaToCoverage,map:Oe,matcap:nt,envMap:ht,envMapMode:ht&&B.mapping,envMapPMREM:ee,envMapMaxLod:ee?Ze.length-1:null,envMapSize:ee?Ze[0].width:null,aoMap:he,lightMap:ae,bumpMap:we,normalMap:me,displacementMap:$e,emissiveMap:Ie,normalMapObjectSpace:me&&m.normalMapType===wf,normalMapTangentSpace:me&&m.normalMapType===Sa,packedNormalMap:me&&m.normalMapType===Sa&&W3(m.normalMap.format),metalnessMap:rt,roughnessMap:lt,anisotropy:ft,anisotropyMap:Xe,clearcoat:N,clearcoatMap:z,clearcoatNormalMap:M,clearcoatRoughnessMap:F,diffuseRoughness:Dt,diffuseRoughnessMap:te,dispersion:at,retroreflection:yt,iridescence:oe,iridescenceMap:j,iridescenceThicknessMap:le,sheen:Ct,sheenColorMap:de,sheenRoughnessMap:K,specularMap:Z,specularColorMap:ue,specularIntensityMap:Ae,transmission:Be,transmissionMap:C,thicknessMap:q,gradientMap:ne,opaque:m.transparent===!1&&m.blending===js&&m.alphaToCoverage===!1,alphaMap:se,alphaTest:ge,alphaHash:ye,combine:m.combine,mapUv:Oe&&f(m.map.channel),aoMapUv:he&&f(m.aoMap.channel),lightMapUv:ae&&f(m.lightMap.channel),bumpMapUv:we&&f(m.bumpMap.channel),normalMapUv:me&&f(m.normalMap.channel),displacementMapUv:$e&&f(m.displacementMap.channel),emissiveMapUv:Ie&&f(m.emissiveMap.channel),metalnessMapUv:rt&&f(m.metalnessMap.channel),roughnessMapUv:lt&&f(m.roughnessMap.channel),anisotropyMapUv:Xe&&f(m.anisotropyMap.channel),clearcoatMapUv:z&&f(m.clearcoatMap.channel),clearcoatNormalMapUv:M&&f(m.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:F&&f(m.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:te&&f(m.diffuseRoughnessMap.channel),iridescenceMapUv:j&&f(m.iridescenceMap.channel),iridescenceThicknessMapUv:le&&f(m.iridescenceThicknessMap.channel),sheenColorMapUv:de&&f(m.sheenColorMap.channel),sheenRoughnessMapUv:K&&f(m.sheenRoughnessMap.channel),specularMapUv:Z&&f(m.specularMap.channel),specularColorMapUv:ue&&f(m.specularColorMap.channel),specularIntensityMapUv:Ae&&f(m.specularIntensityMap.channel),transmissionMapUv:C&&f(m.transmissionMap.channel),thicknessMapUv:q&&f(m.thicknessMap.channel),alphaMapUv:se&&f(m.alphaMap.channel),vertexTangents:!!G.attributes.tangent&&(me||ft),vertexNormals:!!G.attributes.normal,vertexColors:m.vertexColors,vertexAlphas:m.vertexColors===!0&&!!G.attributes.color&&G.attributes.color.itemSize===4,pointsUvs:I.isPoints===!0&&!!G.attributes.uv&&(Oe||se),fog:!!P,useFog:m.fog===!0,fogExp2:!!P&&P.isFogExp2,flatShading:m.wireframe===!1&&(m.flatShading===!0||G.attributes.normal===void 0&&me===!1&&(m.isMeshLambertMaterial||m.isMeshPhongMaterial||m.isMeshStandardMaterial||m.isMeshPhysicalMaterial)),sizeAttenuation:m.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:_e,skinning:I.isSkinnedMesh===!0,hasPositionAttribute:G.attributes.position!==void 0,morphTargets:G.morphAttributes.position!==void 0,morphNormals:G.morphAttributes.normal!==void 0,morphColors:G.morphAttributes.color!==void 0,morphTargetsCount:ce,morphTextureStride:Me,numSunLights:w.sun.length,numDirLights:w.directional.length,numPointLights:w.point.length,numSpotLights:w.spot.length,numSpotLightMaps:w.spotLightMap.length,numRectAreaLights:w.rectArea.length,numHemiLights:w.hemi.length,numSunLightShadows:w.sunShadowMap.length,numDirLightShadows:w.directionalShadowMap.length,numPointLightShadows:w.pointShadowMap.length,numSpotLightShadows:w.spotShadowMap.length,numSpotLightShadowsWithMaps:w.numSpotLightShadowsWithMaps,numLightProbeGrids:U.filter(ve=>ve.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:m.dithering,shadowMapEnabled:i.shadowMap.enabled&&E.length>0,shadowMapType:i.shadowMap.type,toneMapping:ie,decodeVideoTexture:Oe&&m.map.isVideoTexture===!0&&it.getTransfer(m.map.colorSpace)===gt,decodeVideoTextureEmissive:Ie&&m.emissiveMap.isVideoTexture===!0&&it.getTransfer(m.emissiveMap.colorSpace)===gt,premultipliedAlpha:m.premultipliedAlpha,doubleSided:m.side===Qt,flipSided:m.side===cn,useDepthPacking:m.depthPacking>=0,depthPacking:m.depthPacking||0,index0AttributeName:m.index0AttributeName,extensionClipCullDistance:Ve&&m.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ve&&m.extensions.multiDraw===!0||Tt)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:m.customProgramCacheKey()};return Ce.vertexUv1s=l.has(1),Ce.vertexUv2s=l.has(2),Ce.vertexUv3s=l.has(3),l.clear(),Ce}function y(m){let w=[];if(m.shaderID?w.push(m.shaderID):(w.push(m.customVertexShaderID),w.push(m.customFragmentShaderID)),m.defines!==void 0)for(let E in m.defines)w.push(E),w.push(m.defines[E]);return m.isRawShaderMaterial===!1&&(g(w,m),x(w,m)),w.push(m.customProgramCacheKey),w.join()}function g(m,w){m.push(w.precision),m.push(w.outputColorSpace),m.push(w.envMapMode),m.push(w.envMapPMREM),m.push(w.envMapMaxLod),m.push(w.envMapSize),m.push(w.mapUv),m.push(w.alphaMapUv),m.push(w.lightMapUv),m.push(w.aoMapUv),m.push(w.bumpMapUv),m.push(w.normalMapUv),m.push(w.displacementMapUv),m.push(w.emissiveMapUv),m.push(w.metalnessMapUv),m.push(w.roughnessMapUv),m.push(w.anisotropyMapUv),m.push(w.clearcoatMapUv),m.push(w.clearcoatNormalMapUv),m.push(w.clearcoatRoughnessMapUv),m.push(w.diffuseRoughnessMapUv),m.push(w.iridescenceMapUv),m.push(w.iridescenceThicknessMapUv),m.push(w.sheenColorMapUv),m.push(w.sheenRoughnessMapUv),m.push(w.specularMapUv),m.push(w.specularColorMapUv),m.push(w.specularIntensityMapUv),m.push(w.transmissionMapUv),m.push(w.thicknessMapUv),m.push(w.combine),m.push(w.fogExp2),m.push(w.sizeAttenuation),m.push(w.morphTargetsCount),m.push(w.numSunLights),m.push(w.numDirLights),m.push(w.numPointLights),m.push(w.numSpotLights),m.push(w.numSpotLightMaps),m.push(w.numHemiLights),m.push(w.numRectAreaLights),m.push(w.numSunLightShadows),m.push(w.numDirLightShadows),m.push(w.numPointLightShadows),m.push(w.numSpotLightShadows),m.push(w.numSpotLightShadowsWithMaps),m.push(w.numLightProbeGrids),m.push(w.shadowMapType),m.push(w.toneMapping),m.push(w.numClippingPlanes),m.push(w.numClipIntersection),m.push(w.depthPacking)}function x(m,w){a.disableAll(),w.instancing&&a.enable(0),w.instancingColor&&a.enable(1),w.instancingMorph&&a.enable(2),w.matcap&&a.enable(3),w.envMap&&a.enable(4),w.normalMapObjectSpace&&a.enable(5),w.normalMapTangentSpace&&a.enable(6),w.clearcoat&&a.enable(7),w.iridescence&&a.enable(8),w.alphaTest&&a.enable(9),w.vertexColors&&a.enable(10),w.vertexAlphas&&a.enable(11),w.vertexUv1s&&a.enable(12),w.vertexUv2s&&a.enable(13),w.vertexUv3s&&a.enable(14),w.vertexTangents&&a.enable(15),w.anisotropy&&a.enable(16),w.alphaHash&&a.enable(17),w.batching&&a.enable(18),w.dispersion&&a.enable(19),w.retroreflection&&a.enable(24),w.diffuseRoughness&&a.enable(25),w.batchingColor&&a.enable(20),w.gradientMap&&a.enable(21),w.packedNormalMap&&a.enable(22),w.vertexNormals&&a.enable(23),m.push(a.mask),a.disableAll(),w.fog&&a.enable(0),w.useFog&&a.enable(1),w.flatShading&&a.enable(2),w.logarithmicDepthBuffer&&a.enable(3),w.reversedDepthBuffer&&a.enable(4),w.skinning&&a.enable(5),w.morphTargets&&a.enable(6),w.morphNormals&&a.enable(7),w.morphColors&&a.enable(8),w.premultipliedAlpha&&a.enable(9),w.shadowMapEnabled&&a.enable(10),w.doubleSided&&a.enable(11),w.flipSided&&a.enable(12),w.useDepthPacking&&a.enable(13),w.dithering&&a.enable(14),w.transmission&&a.enable(15),w.sheen&&a.enable(16),w.opaque&&a.enable(17),w.pointsUvs&&a.enable(18),w.decodeVideoTexture&&a.enable(19),w.decodeVideoTextureEmissive&&a.enable(20),w.alphaToCoverage&&a.enable(21),w.numLightProbeGrids>0&&a.enable(22),w.hasPositionAttribute&&a.enable(23),m.push(a.mask)}function S(m){let w=d[m.type],E;if(w){let R=Qn[w];E=Bf.clone(R.uniforms)}else E=m.uniforms;return E}function A(m,w){let E=h.get(w);return E!==void 0?++E.usedTimes:(E=new H3(i,w,m,s),c.push(E),h.set(w,E)),E}function _(m){if(--m.usedTimes===0){let w=c.indexOf(m);c[w]=c[c.length-1],c.pop(),h.delete(m.cacheKey),m.destroy()}}function T(m){o.remove(m)}function v(){o.dispose()}return{getParameters:p,getProgramCacheKey:y,getUniforms:S,acquireProgram:A,releaseProgram:_,releaseShaderCache:T,programs:c,dispose:v}}function q3(){let i=new WeakMap;function e(a){return i.has(a)}function t(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,l){i.get(a)[o]=l}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function Y3(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.materialVariant!==e.materialVariant?i.materialVariant-e.materialVariant:i.z!==e.z?i.z-e.z:i.id-e.id}function ap(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function op(){let i=[],e=0,t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function a(d){let f=0;return d.isInstancedMesh&&(f+=2),d.isSkinnedMesh&&(f+=1),f}function o(d,f,p,y,g,x){let S=i[e];return S===void 0?(S={id:d.id,object:d,geometry:f,material:p,materialVariant:a(d),groupOrder:y,renderOrder:d.renderOrder,z:g,group:x},i[e]=S):(S.id=d.id,S.object=d,S.geometry=f,S.material=p,S.materialVariant=a(d),S.groupOrder=y,S.renderOrder=d.renderOrder,S.z=g,S.group=x),e++,S}function l(d,f,p,y,g,x,S){S.reversedDepth===!0&&(g=-g);let A=o(d,f,p,y,g,x);p.transmission>0?n.push(A):p.transparent===!0?s.push(A):t.push(A)}function c(d,f,p,y,g,x){let S=o(d,f,p,y,g,x);p.transmission>0?n.unshift(S):p.transparent===!0?s.unshift(S):t.unshift(S)}function h(d,f){t.length>1&&t.sort(d||Y3),n.length>1&&n.sort(f||ap),s.length>1&&s.sort(f||ap)}function u(){for(let d=e,f=i.length;d<f;d++){let p=i[d];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:l,unshift:c,finish:u,sort:h}}function $3(){let i=new WeakMap;function e(n,s){let r=i.get(n),a;return r===void 0?(a=new op,i.set(n,[a])):s>=r.length?(a=new op,r.push(a)):a=r[s],a}function t(){i=new WeakMap}return{get:e,dispose:t}}function K3(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new D,color:new Le};break;case"SpotLight":t={position:new D,direction:new D,color:new Le,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new D,color:new Le,distance:0,decay:0};break;case"HemisphereLight":t={direction:new D,skyColor:new Le,groundColor:new Le};break;case"RectAreaLight":t={color:new Le,position:new D,halfWidth:new D,halfHeight:new D};break}return i[e.id]=t,t}}}function Z3(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new re};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new re};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new re,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var J3=0;function j3(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function Q3(i){let e=new K3,t=Z3(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new D,r=new Ke,a=new Ke;function o(c){let h=0,u=0,d=0,f=0,p=0,y=0,g=0,x=0,S=0,A=0,_=0,T=0,v=0,m=0,w=0,E=0;c.sort(j3);for(let I=0,U=c.length;I<U;I++){let P=c[I],G=P.color,V=P.intensity,Y=P.distance,B=null;if(P.shadow&&P.shadow.map&&(P.shadow.map.texture.format===Ui?B=P.shadow.map.texture:B=P.shadow.map.depthTexture||P.shadow.map.texture),P.isAmbientLight)h+=G.r*V,u+=G.g*V,d+=G.b*V;else if(P.isSunLight){let J=e.get(P);if(J.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){let X=P.shadow,Q=t.get(P);Q.shadowIntensity=X.intensity,Q.shadowBias=X.bias,Q.shadowNormalBias=X.normalBias,Q.shadowRadius=X.radius,Q.shadowMapSize.copy(X.mapSize).multiply(X.getFrameExtents()),n.sunShadow[p]=Q,n.sunShadowMap[p]=B;let ce=X.getViewportCount();for(let Me=0;Me<ce;Me++)n.sunShadowMatrix[y+Me]=X.getMatrix(Me),n.sunShadowCascade[y+Me]=X._cascadeData[Me];y+=ce,p++}n.sun[f]=J,f++}else if(P.isDirectionalLight){let J=e.get(P);if(J.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){let X=P.shadow,Q=t.get(P);Q.shadowIntensity=X.intensity,Q.shadowBias=X.bias,Q.shadowNormalBias=X.normalBias,Q.shadowRadius=X.radius,Q.shadowMapSize=X.mapSize,n.directionalShadow[g]=Q,n.directionalShadowMap[g]=B,n.directionalShadowMatrix[g]=P.shadow.matrix,T++}n.directional[g]=J,g++}else if(P.isSpotLight){let J=e.get(P);J.position.setFromMatrixPosition(P.matrixWorld),J.color.copy(G).multiplyScalar(V),J.distance=Y,J.coneCos=Math.cos(P.angle),J.penumbraCos=Math.cos(P.angle*(1-P.penumbra)),J.decay=P.decay,n.spot[S]=J;let X=P.shadow;if(P.map&&(n.spotLightMap[w]=P.map,w++,X.updateMatrices(P),P.castShadow&&E++),n.spotLightMatrix[S]=X.matrix,P.castShadow){let Q=t.get(P);Q.shadowIntensity=X.intensity,Q.shadowBias=X.bias,Q.shadowNormalBias=X.normalBias,Q.shadowRadius=X.radius,Q.shadowMapSize=X.mapSize,n.spotShadow[S]=Q,n.spotShadowMap[S]=B,m++}S++}else if(P.isRectAreaLight){let J=e.get(P);J.color.copy(G).multiplyScalar(V),J.halfWidth.set(P.width*.5,0,0),J.halfHeight.set(0,P.height*.5,0),n.rectArea[A]=J,A++}else if(P.isPointLight){let J=e.get(P);if(J.color.copy(P.color).multiplyScalar(P.intensity),J.distance=P.distance,J.decay=P.decay,P.castShadow){let X=P.shadow,Q=t.get(P);Q.shadowIntensity=X.intensity,Q.shadowBias=X.bias,Q.shadowNormalBias=X.normalBias,Q.shadowRadius=X.radius,Q.shadowMapSize=X.mapSize,Q.shadowCameraNear=X.camera.near,Q.shadowCameraFar=X.camera.far,n.pointShadow[x]=Q,n.pointShadowMap[x]=B,n.pointShadowMatrix[x]=P.shadow.matrix,v++}n.point[x]=J,x++}else if(P.isHemisphereLight){let J=e.get(P);J.skyColor.copy(P.color).multiplyScalar(V),J.groundColor.copy(P.groundColor).multiplyScalar(V),n.hemi[_]=J,_++}}A>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Se.LTC_FLOAT_1,n.rectAreaLTC2=Se.LTC_FLOAT_2):(n.rectAreaLTC1=Se.LTC_HALF_1,n.rectAreaLTC2=Se.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=d;let R=n.hash;(R.sunLength!==f||R.directionalLength!==g||R.pointLength!==x||R.spotLength!==S||R.rectAreaLength!==A||R.hemiLength!==_||R.numSunShadows!==p||R.numDirectionalShadows!==T||R.numPointShadows!==v||R.numSpotShadows!==m||R.numSpotMaps!==w)&&(n.sun.length=f,n.directional.length=g,n.spot.length=S,n.rectArea.length=A,n.point.length=x,n.hemi.length=_,n.sunShadow.length=p,n.sunShadowMap.length=p,n.sunShadowMatrix.length=y,n.sunShadowCascade.length=y,n.directionalShadow.length=T,n.directionalShadowMap.length=T,n.directionalShadowMatrix.length=T,n.pointShadow.length=v,n.pointShadowMap.length=v,n.pointShadowMatrix.length=v,n.spotShadow.length=m,n.spotShadowMap.length=m,n.spotLightMatrix.length=m+w-E,n.spotLightMap.length=w,n.numSpotLightShadowsWithMaps=E,R.sunLength=f,R.directionalLength=g,R.pointLength=x,R.spotLength=S,R.rectAreaLength=A,R.hemiLength=_,R.numSunShadows=p,R.numDirectionalShadows=T,R.numPointShadows=v,R.numSpotShadows=m,R.numSpotMaps=w,n.version=J3++)}function l(c,h){let u=0,d=0,f=0,p=0,y=0,g=0,x=h.matrixWorldInverse;for(let S=0,A=c.length;S<A;S++){let _=c[S];if(_.isSunLight){let T=n.sun[u];T.direction.setFromMatrixPosition(_.matrixWorld),T.direction.transformDirection(x),u++}else if(_.isDirectionalLight){let T=n.directional[d];T.direction.setFromMatrixPosition(_.matrixWorld),s.setFromMatrixPosition(_.target.matrixWorld),T.direction.sub(s),T.direction.transformDirection(x),d++}else if(_.isSpotLight){let T=n.spot[p];T.position.setFromMatrixPosition(_.matrixWorld),T.position.applyMatrix4(x),T.direction.setFromMatrixPosition(_.matrixWorld),s.setFromMatrixPosition(_.target.matrixWorld),T.direction.sub(s),T.direction.transformDirection(x),p++}else if(_.isRectAreaLight){let T=n.rectArea[y];T.position.setFromMatrixPosition(_.matrixWorld),T.position.applyMatrix4(x),a.identity(),r.copy(_.matrixWorld),r.premultiply(x),a.extractRotation(r),T.halfWidth.set(_.width*.5,0,0),T.halfHeight.set(0,_.height*.5,0),T.halfWidth.applyMatrix4(a),T.halfHeight.applyMatrix4(a),y++}else if(_.isPointLight){let T=n.point[f];T.position.setFromMatrixPosition(_.matrixWorld),T.position.applyMatrix4(x),f++}else if(_.isHemisphereLight){let T=n.hemi[g];T.direction.setFromMatrixPosition(_.matrixWorld),T.direction.transformDirection(x),g++}}}return{setup:o,setupView:l,state:n}}function lp(i){let e=new Q3(i),t=[],n=[],s=[];function r(u){h.camera=u,t.length=0,n.length=0,s.length=0}function a(u){u.isLightProbeGrid?s.push(u):t.push(u)}function o(u){n.push(u)}function l(){e.setup(t),s.sort((u,d)=>u.priority-d.priority||u.id-d.id)}function c(u){e.setupView(t,u)}let h={lightsArray:t,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function e2(i){let e=new WeakMap;function t(s,r=0){let a=e.get(s),o;return a===void 0?(o=new lp(i),e.set(s,[o])):r>=a.length?(o=new lp(i),a.push(o)):o=a[r],o}function n(){e=new WeakMap}return{get:t,dispose:n}}var t2=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,n2=`uniform sampler2D shadow_pass;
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
}`,i2=[new D(1,0,0),new D(-1,0,0),new D(0,1,0),new D(0,-1,0),new D(0,0,1),new D(0,0,-1)],s2=[new D(0,-1,0),new D(0,-1,0),new D(0,0,1),new D(0,0,-1),new D(0,-1,0),new D(0,-1,0)],cp=new Ke,wa=new D,Vh=new D;function r2(i,e,t){let n=new Ii,s=new re,r=new re,a=new dt,o=new Go,l=new Ho,c={},h=t.maxTextureSize,u={[Kn]:cn,[cn]:Kn,[Qt]:Qt},d=new qn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new re},radius:{value:4}},vertexShader:t2,fragmentShader:n2}),f=d.clone();f.defines.HORIZONTAL_PASS=1;let p=new Pt;p.setAttribute("position",new Nt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let y=new Lt(p,d),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=os;let x=this.type;this.render=function(v,m,w){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||v.length===0)return;this.type===Qd&&(ke("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=os);let E=i.getRenderTarget(),R=i.getActiveCubeFace(),I=i.getActiveMipmapLevel(),U=i.state;U.setBlending(ls),U.buffers.depth.getReversed()===!0?U.buffers.color.setClear(0,0,0,0):U.buffers.color.setClear(1,1,1,1),U.buffers.depth.setTest(!0),U.setScissorTest(!1);let P=x!==this.type;P&&m.traverse(function(G){G.material&&(Array.isArray(G.material)?G.material.forEach(V=>V.needsUpdate=!0):G.material.needsUpdate=!0)});for(let G=0,V=v.length;G<V;G++){let Y=v[G],B=Y.shadow;if(B===void 0){ke("WebGLShadowMap:",Y,"has no shadow.");continue}if(B.autoUpdate===!1&&B.needsUpdate===!1)continue;s.copy(B.mapSize);let J=B.getFrameExtents();s.multiply(J),r.copy(B.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/J.x),s.x=r.x*J.x,B.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/J.y),s.y=r.y*J.y,B.mapSize.y=r.y));let X=i.state.buffers.depth.getReversed();if(B.camera._reversedDepth=X,B.map===null||P===!0){if(B.map!==null&&(B.map.depthTexture!==null&&(B.map.depthTexture.dispose(),B.map.depthTexture=null),B.map.dispose()),this.type===Js){if(Y.isPointLight){ke("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}B.map=new gn(s.x,s.y,{format:Ui,type:Un,minFilter:Ht,magFilter:Ht,generateMipmaps:!1}),B.map.texture.name=Y.name+".shadowMap",B.map.depthTexture=new fi(s.x,s.y,en),B.map.depthTexture.name=Y.name+".shadowMapDepth",B.map.depthTexture.format=Vn,B.map.depthTexture.compareFunction=null,B.map.depthTexture.minFilter=bt,B.map.depthTexture.magFilter=bt}else Y.isPointLight?(B.map=new Aa(s.x),B.map.depthTexture=new qr(s.x,Dn)):(B.map=new gn(s.x,s.y),B.map.depthTexture=new fi(s.x,s.y,Dn)),B.map.depthTexture.name=Y.name+".shadowMap",B.map.depthTexture.format=Vn,this.type===os?(B.map.depthTexture.compareFunction=X?Th:wh,B.map.depthTexture.minFilter=Ht,B.map.depthTexture.magFilter=Ht):(B.map.depthTexture.compareFunction=null,B.map.depthTexture.minFilter=bt,B.map.depthTexture.magFilter=bt);B.camera.updateProjectionMatrix()}B.map.isWebGLCubeRenderTarget!==!0&&(B.map.width!==s.x||B.map.height!==s.y)&&B.map.setSize(s.x,s.y);let Q=B.map.isWebGLCubeRenderTarget?6:B.getViewportCount();Y.isPointLight!==!0&&B.updateMatrices(Y,w);let ce=(B.camera.layers.mask&4294967294)!==0?B.camera.layers:w.layers;for(let Me=0;Me<Q;Me++){let Ye=B.getCamera(Me);if(Y.isPointLight){let $=B.camera,xe=B.matrix,Te=Y.distance||$.far;Te!==$.far&&($.far=Te,$.updateProjectionMatrix()),wa.setFromMatrixPosition(Y.matrixWorld),$.position.copy(wa),Vh.copy($.position),Vh.add(i2[Me]),$.up.copy(s2[Me]),$.lookAt(Vh),$.updateMatrixWorld(),xe.makeTranslation(-wa.x,-wa.y,-wa.z),cp.multiplyMatrices($.projectionMatrix,$.matrixWorldInverse),B._frustum.setFromProjectionMatrix(cp,$.coordinateSystem,$.reversedDepth)}if(B.map.isWebGLCubeRenderTarget)i.setRenderTarget(B.map,Me),i.clear();else{Me===0&&(i.setRenderTarget(B.map),i.clear());let $=B.getViewport(Me);a.set(r.x*$.x,r.y*$.y,r.x*$.z,r.y*$.w),U.viewport(a)}n=B.getFrustum(Me),_(m,w,Ye,Y,ce,this.type)}B.isPointLightShadow!==!0&&this.type===Js&&S(B,w),B.needsUpdate=!1}x=this.type,g.needsUpdate=!1,i.setRenderTarget(E,R,I)};function S(v,m){let w=e.update(y);d.defines.VSM_SAMPLES!==v.blurSamples&&(d.defines.VSM_SAMPLES=v.blurSamples,f.defines.VSM_SAMPLES=v.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),v.mapPass===null?v.mapPass=new gn(s.x,s.y,{format:Ui,type:Un}):(v.mapPass.width!==v.map.width||v.mapPass.height!==v.map.height)&&v.mapPass.setSize(v.map.width,v.map.height),d.uniforms.shadow_pass.value=v.map.depthTexture,d.uniforms.resolution.value.set(v.map.width,v.map.height),d.uniforms.radius.value=v.radius,i.setRenderTarget(v.mapPass),i.clear(),i.renderBufferDirect(m,null,w,d,y,null),f.uniforms.shadow_pass.value=v.mapPass.texture,f.uniforms.resolution.value.set(v.map.width,v.map.height),f.uniforms.radius.value=v.radius,i.setRenderTarget(v.map),i.clear(),i.renderBufferDirect(m,null,w,f,y,null)}function A(v,m,w,E){let R=null,I=w.isPointLight===!0?v.customDistanceMaterial:v.customDepthMaterial;if(I!==void 0)R=I;else if(R=w.isPointLight===!0?l:o,i.localClippingEnabled&&m.clipShadows===!0&&Array.isArray(m.clippingPlanes)&&m.clippingPlanes.length!==0||m.displacementMap&&m.displacementScale!==0||m.alphaMap&&m.alphaTest>0||m.map&&m.alphaTest>0||m.alphaToCoverage===!0){let U=R.uuid,P=m.uuid,G=c[U];G===void 0&&(G={},c[U]=G);let V=G[P];V===void 0&&(V=R.clone(),G[P]=V,m.addEventListener("dispose",T)),R=V}if(R.visible=m.visible,R.wireframe=m.wireframe,E===Js?R.side=m.shadowSide!==null?m.shadowSide:m.side:R.side=m.shadowSide!==null?m.shadowSide:u[m.side],R.alphaMap=m.alphaMap,R.alphaTest=m.alphaToCoverage===!0?.5:m.alphaTest,R.map=m.map,R.clipShadows=m.clipShadows,R.clippingPlanes=m.clippingPlanes,R.clipIntersection=m.clipIntersection,R.displacementMap=m.displacementMap,R.displacementScale=m.displacementScale,R.displacementBias=m.displacementBias,R.wireframeLinewidth=m.wireframeLinewidth,R.linewidth=m.linewidth,w.isPointLight===!0&&R.isMeshDistanceMaterial===!0){let U=i.properties.get(R);U.light=w}return R}function _(v,m,w,E,R,I){if(v.visible===!1)return;if(v.layers.test(R)&&(v.isMesh||v.isLine||v.isPoints)&&(v.castShadow||v.receiveShadow&&I===Js)&&(!v.frustumCulled||v.intersectsFrustum(n))){v.modelViewMatrix.multiplyMatrices(w.matrixWorldInverse,v.matrixWorld);let G=e.update(v),V=v.material;if(Array.isArray(V)){let Y=G.groups;for(let B=0,J=Y.length;B<J;B++){let X=Y[B],Q=V[X.materialIndex];if(Q&&Q.visible){let ce=A(v,Q,E,I);v.onBeforeShadow(i,v,m,w,G,ce,X),i.renderBufferDirect(w,null,G,ce,v,X),v.onAfterShadow(i,v,m,w,G,ce,X)}}}else if(V.visible){let Y=A(v,V,E,I);v.onBeforeShadow(i,v,m,w,G,Y,null),i.renderBufferDirect(w,null,G,Y,v,null),v.onAfterShadow(i,v,m,w,G,Y,null)}}let P=v.children;for(let G=0,V=P.length;G<V;G++)_(P[G],m,w,E,R,I)}function T(v){v.target.removeEventListener("dispose",T);for(let w in c){let E=c[w],R=v.target.uuid;R in E&&(E[R].dispose(),delete E[R])}}}function a2(i,e){function t(){let C=!1,q=new dt,ne=null,se=new dt(0,0,0,0);return{setMask:function(ge){ne!==ge&&!C&&(i.colorMask(ge,ge,ge,ge),ne=ge)},setLocked:function(ge){C=ge},setClear:function(ge,ye,Ve,ie,Ze){Ze===!0&&(ge*=ie,ye*=ie,Ve*=ie),q.set(ge,ye,Ve,ie),se.equals(q)===!1&&(i.clearColor(ge,ye,Ve,ie),se.copy(q))},reset:function(){C=!1,ne=null,se.set(-1,0,0,0)}}}function n(){let C=!1,q=!1,ne=null,se=null,ge=null;return{setReversed:function(ye){if(q!==ye){let Ve=e.get("EXT_clip_control");ye?Ve.clipControlEXT(Ve.LOWER_LEFT_EXT,Ve.ZERO_TO_ONE_EXT):Ve.clipControlEXT(Ve.LOWER_LEFT_EXT,Ve.NEGATIVE_ONE_TO_ONE_EXT),q=ye;let ie=ge;ge=null,this.setClear(ie)}},getReversed:function(){return q},setTest:function(ye){ye?_e(i.DEPTH_TEST):De(i.DEPTH_TEST)},setMask:function(ye){ne!==ye&&!C&&(i.depthMask(ye),ne=ye)},setFunc:function(ye){if(q&&(ye=Lf[ye]),se!==ye){switch(ye){case vo:i.depthFunc(i.NEVER);break;case Mo:i.depthFunc(i.ALWAYS);break;case So:i.depthFunc(i.LESS);break;case Cs:i.depthFunc(i.LEQUAL);break;case bo:i.depthFunc(i.EQUAL);break;case wo:i.depthFunc(i.GEQUAL);break;case To:i.depthFunc(i.GREATER);break;case Ao:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}se=ye}},setLocked:function(ye){C=ye},setClear:function(ye){ge!==ye&&(ge=ye,q&&(ye=1-ye),i.clearDepth(ye))},reset:function(){C=!1,ne=null,se=null,ge=null,q=!1}}}function s(){let C=!1,q=null,ne=null,se=null,ge=null,ye=null,Ve=null,ie=null,Ze=null;return{setTest:function(Ce){C||(Ce?_e(i.STENCIL_TEST):De(i.STENCIL_TEST))},setMask:function(Ce){q!==Ce&&!C&&(i.stencilMask(Ce),q=Ce)},setFunc:function(Ce,ve,Qe){(ne!==Ce||se!==ve||ge!==Qe)&&(i.stencilFunc(Ce,ve,Qe),ne=Ce,se=ve,ge=Qe)},setOp:function(Ce,ve,Qe){(ye!==Ce||Ve!==ve||ie!==Qe)&&(i.stencilOp(Ce,ve,Qe),ye=Ce,Ve=ve,ie=Qe)},setLocked:function(Ce){C=Ce},setClear:function(Ce){Ze!==Ce&&(i.clearStencil(Ce),Ze=Ce)},reset:function(){C=!1,q=null,ne=null,se=null,ge=null,ye=null,Ve=null,ie=null,Ze=null}}}let r=new t,a=new n,o=new s,l={},c=new WeakMap,h={},u={},d={},f=new WeakMap,p=[],y=null,g=!1,x=null,S=null,A=null,_=null,T=null,v=null,m=null,w=new Le(0,0,0),E=0,R=!1,I=null,U=null,P=null,G=null,V=null,Y=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),B=!1,J=0,X=i.getParameter(i.VERSION);X.indexOf("WebGL")!==-1?(J=parseFloat(/^WebGL (\d)/.exec(X)[1]),B=J>=1):X.indexOf("OpenGL ES")!==-1&&(J=parseFloat(/^OpenGL ES (\d)/.exec(X)[1]),B=J>=2);let Q=null,ce={},Me=i.getParameter(i.SCISSOR_BOX),Ye=i.getParameter(i.VIEWPORT),$=new dt().fromArray(Me),xe=new dt().fromArray(Ye);function Te(C,q,ne,se){let ge=new Uint8Array(4),ye=i.createTexture();i.bindTexture(C,ye),i.texParameteri(C,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(C,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Ve=0;Ve<ne;Ve++)C===i.TEXTURE_3D||C===i.TEXTURE_2D_ARRAY?i.texImage3D(q,0,i.RGBA,1,1,se,0,i.RGBA,i.UNSIGNED_BYTE,ge):i.texImage2D(q+Ve,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,ge);return ye}let Ne={};Ne[i.TEXTURE_2D]=Te(i.TEXTURE_2D,i.TEXTURE_2D,1),Ne[i.TEXTURE_CUBE_MAP]=Te(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Ne[i.TEXTURE_2D_ARRAY]=Te(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Ne[i.TEXTURE_3D]=Te(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),_e(i.DEPTH_TEST),a.setFunc(Cs),me(!1),$e(ih),_e(i.CULL_FACE),ae(ls);function _e(C){h[C]!==!0&&(i.enable(C),h[C]=!0)}function De(C){h[C]!==!1&&(i.disable(C),h[C]=!1)}function Tt(C,q){return C===i.FRAMEBUFFER?d[i.DRAW_FRAMEBUFFER]===q&&d[i.READ_FRAMEBUFFER]===q?!1:(i.bindFramebuffer(i.FRAMEBUFFER,q),d[i.DRAW_FRAMEBUFFER]=q,d[i.READ_FRAMEBUFFER]=q,!0):d[C]===q?!1:(i.bindFramebuffer(C,q),d[C]=q,!0)}function Oe(C){return C===i.FRAMEBUFFER&&(C=i.DRAW_FRAMEBUFFER),d[C]||null}function nt(C,q){let ne=p,se=!1;if(C){ne=f.get(q),ne===void 0&&(ne=[],f.set(q,ne));let ge=C.textures;if(ne.length!==ge.length||ne[0]!==i.COLOR_ATTACHMENT0){for(let ye=0,Ve=ge.length;ye<Ve;ye++)ne[ye]=i.COLOR_ATTACHMENT0+ye;ne.length=ge.length,se=!0}}else ne[0]!==i.BACK&&(ne[0]=i.BACK,se=!0);se&&i.drawBuffers(ne)}function ht(C){return y!==C?(i.useProgram(C),y=C,!0):!1}let ee={[cs]:i.FUNC_ADD,[tf]:i.FUNC_SUBTRACT,[nf]:i.FUNC_REVERSE_SUBTRACT};ee[sf]=i.MIN,ee[rf]=i.MAX;let he={[af]:i.ZERO,[of]:i.ONE,[lf]:i.SRC_COLOR,[oh]:i.SRC_ALPHA,[pf]:i.SRC_ALPHA_SATURATE,[df]:i.DST_COLOR,[hf]:i.DST_ALPHA,[cf]:i.ONE_MINUS_SRC_COLOR,[lh]:i.ONE_MINUS_SRC_ALPHA,[ff]:i.ONE_MINUS_DST_COLOR,[uf]:i.ONE_MINUS_DST_ALPHA,[mf]:i.CONSTANT_COLOR,[gf]:i.ONE_MINUS_CONSTANT_COLOR,[xf]:i.CONSTANT_ALPHA,[_f]:i.ONE_MINUS_CONSTANT_ALPHA};function ae(C,q,ne,se,ge,ye,Ve,ie,Ze,Ce){if(C===ls){g===!0&&(De(i.BLEND),g=!1);return}if(g===!1&&(_e(i.BLEND),g=!0),C!==ef){if(C!==x||Ce!==R){if((S!==cs||T!==cs)&&(i.blendEquation(i.FUNC_ADD),S=cs,T=cs),Ce)switch(C){case js:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case sh:i.blendFunc(i.ONE,i.ONE);break;case rh:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case ah:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:Ge("WebGLState: Invalid blending: ",C);break}else switch(C){case js:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case sh:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case rh:Ge("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case ah:Ge("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Ge("WebGLState: Invalid blending: ",C);break}A=null,_=null,v=null,m=null,w.set(0,0,0),E=0,x=C,R=Ce}return}ge=ge||q,ye=ye||ne,Ve=Ve||se,(q!==S||ge!==T)&&(i.blendEquationSeparate(ee[q],ee[ge]),S=q,T=ge),(ne!==A||se!==_||ye!==v||Ve!==m)&&(i.blendFuncSeparate(he[ne],he[se],he[ye],he[Ve]),A=ne,_=se,v=ye,m=Ve),(ie.equals(w)===!1||Ze!==E)&&(i.blendColor(ie.r,ie.g,ie.b,Ze),w.copy(ie),E=Ze),x=C,R=!1}function we(C,q){C.side===Qt?De(i.CULL_FACE):_e(i.CULL_FACE);let ne=C.side===cn;q&&(ne=!ne),me(ne),C.blending===js&&C.transparent===!1?ae(ls):ae(C.blending,C.blendEquation,C.blendSrc,C.blendDst,C.blendEquationAlpha,C.blendSrcAlpha,C.blendDstAlpha,C.blendColor,C.blendAlpha,C.premultipliedAlpha),a.setFunc(C.depthFunc),a.setTest(C.depthTest),a.setMask(C.depthWrite),r.setMask(C.colorWrite);let se=C.stencilWrite;o.setTest(se),se&&(o.setMask(C.stencilWriteMask),o.setFunc(C.stencilFunc,C.stencilRef,C.stencilFuncMask),o.setOp(C.stencilFail,C.stencilZFail,C.stencilZPass)),rt(C.polygonOffset,C.polygonOffsetFactor,C.polygonOffsetUnits),C.alphaToCoverage===!0?_e(i.SAMPLE_ALPHA_TO_COVERAGE):De(i.SAMPLE_ALPHA_TO_COVERAGE)}function me(C){I!==C&&(C?i.frontFace(i.CW):i.frontFace(i.CCW),I=C)}function $e(C){C!==Jd?(_e(i.CULL_FACE),C!==U&&(C===ih?i.cullFace(i.BACK):C===jd?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):De(i.CULL_FACE),U=C}function Ie(C){C!==P&&(B&&i.lineWidth(C),P=C)}function rt(C,q,ne){C?(_e(i.POLYGON_OFFSET_FILL),(G!==q||V!==ne)&&(G=q,V=ne,a.getReversed()&&(q=-q,ne=-ne),i.polygonOffset(q,ne))):De(i.POLYGON_OFFSET_FILL)}function lt(C){C?_e(i.SCISSOR_TEST):De(i.SCISSOR_TEST)}function ft(C){C===void 0&&(C=i.TEXTURE0+Y-1),Q!==C&&(i.activeTexture(C),Q=C)}function N(C,q,ne){ne===void 0&&(Q===null?ne=i.TEXTURE0+Y-1:ne=Q);let se=ce[ne];se===void 0&&(se={type:void 0,texture:void 0},ce[ne]=se),(se.type!==C||se.texture!==q)&&(Q!==ne&&(i.activeTexture(ne),Q=ne),i.bindTexture(C,q||Ne[C]),se.type=C,se.texture=q)}function Dt(){let C=ce[Q];C!==void 0&&C.type!==void 0&&(i.bindTexture(C.type,null),C.type=void 0,C.texture=void 0)}function at(){try{i.compressedTexImage2D(...arguments)}catch(C){Ge("WebGLState:",C)}}function yt(){try{i.compressedTexImage3D(...arguments)}catch(C){Ge("WebGLState:",C)}}function oe(){try{i.texSubImage2D(...arguments)}catch(C){Ge("WebGLState:",C)}}function Ct(){try{i.texSubImage3D(...arguments)}catch(C){Ge("WebGLState:",C)}}function Be(){try{i.compressedTexSubImage2D(...arguments)}catch(C){Ge("WebGLState:",C)}}function Xe(){try{i.compressedTexSubImage3D(...arguments)}catch(C){Ge("WebGLState:",C)}}function z(){try{i.texStorage2D(...arguments)}catch(C){Ge("WebGLState:",C)}}function M(){try{i.texStorage3D(...arguments)}catch(C){Ge("WebGLState:",C)}}function F(){try{i.texImage2D(...arguments)}catch(C){Ge("WebGLState:",C)}}function te(){try{i.texImage3D(...arguments)}catch(C){Ge("WebGLState:",C)}}function j(C){return u[C]!==void 0?u[C]:i.getParameter(C)}function le(C,q){u[C]!==q&&(i.pixelStorei(C,q),u[C]=q)}function de(C){$.equals(C)===!1&&(i.scissor(C.x,C.y,C.z,C.w),$.copy(C))}function K(C){xe.equals(C)===!1&&(i.viewport(C.x,C.y,C.z,C.w),xe.copy(C))}function Z(C,q){let ne=c.get(q);ne===void 0&&(ne=new WeakMap,c.set(q,ne));let se=ne.get(C);se===void 0&&(se=i.getUniformBlockIndex(q,C.name),i.uniformBlockBinding(q,se,se),ne.set(C,se))}function ue(C,q,ne){let ge=c.get(q).get(C);l[ge]!==ne&&(i.bindBufferBase(i.UNIFORM_BUFFER,ge,ne),l[ge]=ne)}function Ae(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),h={},u={},Q=null,ce={},d={},l={},f=new WeakMap,p=[],y=null,g=!1,x=null,S=null,A=null,_=null,T=null,v=null,m=null,w=new Le(0,0,0),E=0,R=!1,I=null,U=null,P=null,G=null,V=null,$.set(0,0,i.canvas.width,i.canvas.height),xe.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:_e,disable:De,bindFramebuffer:Tt,getBoundFramebuffer:Oe,drawBuffers:nt,useProgram:ht,setBlending:ae,setMaterial:we,setFlipSided:me,setCullFace:$e,setLineWidth:Ie,setPolygonOffset:rt,setScissorTest:lt,activeTexture:ft,bindTexture:N,unbindTexture:Dt,compressedTexImage2D:at,compressedTexImage3D:yt,texImage2D:F,texImage3D:te,pixelStorei:le,getParameter:j,updateUBOMapping:Z,uniformBlockBinding:ue,texStorage2D:z,texStorage3D:M,texSubImage2D:oe,texSubImage3D:Ct,compressedTexSubImage2D:Be,compressedTexSubImage3D:Xe,scissor:de,viewport:K,reset:Ae}}function o2(i,e,t,n,s,r,a){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new re,h=new WeakMap,u=new Set,d,f=new WeakMap,p=new Set,y=new FinalizationRegistry(z=>p.delete(z)),g=!1;try{g=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function x(z,M){return g?new OffscreenCanvas(z,M):Ps("canvas")}function S(z,M,F){let te=1,j=Xe(z);if((j.width>F||j.height>F)&&(te=F/Math.max(j.width,j.height)),te<1)if(typeof HTMLImageElement<"u"&&z instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&z instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&z instanceof ImageBitmap||typeof VideoFrame<"u"&&z instanceof VideoFrame){let le=Math.floor(te*j.width),de=Math.floor(te*j.height);d===void 0&&(d=x(le,de));let K=M?x(le,de):d;return K.width=le,K.height=de,K.getContext("2d").drawImage(z,0,0,le,de),ke("WebGLRenderer: Texture has been resized from ("+j.width+"x"+j.height+") to ("+le+"x"+de+")."),K}else return"data"in z&&ke("WebGLRenderer: Image in DataTexture is too big ("+j.width+"x"+j.height+")."),z;return z}function A(z){return z.type===en&&(e.has("OES_texture_float_linear")===!1||e.has("EXT_color_buffer_float")===!1)?!1:z.generateMipmaps}function _(z){i.generateMipmap(z)}function T(z){return z.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:z.isWebGL3DRenderTarget?i.TEXTURE_3D:z.isWebGLArrayRenderTarget||z.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function v(z,M,F,te,j,le=!1){if(z!==null){if(i[z]!==void 0)return i[z];ke("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+z+"'")}let de;te&&(de=e.get("EXT_texture_norm16"),de||ke("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let K=M;if(M===i.RED&&(F===i.FLOAT&&(K=i.R32F),F===i.HALF_FLOAT&&(K=i.R16F),F===i.UNSIGNED_BYTE&&(K=i.R8),F===i.UNSIGNED_SHORT&&de&&(K=de.R16_EXT),F===i.SHORT&&de&&(K=de.R16_SNORM_EXT)),M===i.RED_INTEGER&&(F===i.UNSIGNED_BYTE&&(K=i.R8UI),F===i.UNSIGNED_SHORT&&(K=i.R16UI),F===i.UNSIGNED_INT&&(K=i.R32UI),F===i.BYTE&&(K=i.R8I),F===i.SHORT&&(K=i.R16I),F===i.INT&&(K=i.R32I)),M===i.RG&&(F===i.FLOAT&&(K=i.RG32F),F===i.HALF_FLOAT&&(K=i.RG16F),F===i.UNSIGNED_BYTE&&(K=i.RG8),F===i.UNSIGNED_SHORT&&de&&(K=de.RG16_EXT),F===i.SHORT&&de&&(K=de.RG16_SNORM_EXT)),M===i.RG_INTEGER&&(F===i.UNSIGNED_BYTE&&(K=i.RG8UI),F===i.UNSIGNED_SHORT&&(K=i.RG16UI),F===i.UNSIGNED_INT&&(K=i.RG32UI),F===i.BYTE&&(K=i.RG8I),F===i.SHORT&&(K=i.RG16I),F===i.INT&&(K=i.RG32I)),M===i.RGB_INTEGER&&(F===i.UNSIGNED_BYTE&&(K=i.RGB8UI),F===i.UNSIGNED_SHORT&&(K=i.RGB16UI),F===i.UNSIGNED_INT&&(K=i.RGB32UI),F===i.BYTE&&(K=i.RGB8I),F===i.SHORT&&(K=i.RGB16I),F===i.INT&&(K=i.RGB32I)),M===i.RGBA_INTEGER&&(F===i.UNSIGNED_BYTE&&(K=i.RGBA8UI),F===i.UNSIGNED_SHORT&&(K=i.RGBA16UI),F===i.UNSIGNED_INT&&(K=i.RGBA32UI),F===i.BYTE&&(K=i.RGBA8I),F===i.SHORT&&(K=i.RGBA16I),F===i.INT&&(K=i.RGBA32I)),M===i.RGB&&(F===i.UNSIGNED_SHORT&&de&&(K=de.RGB16_EXT),F===i.SHORT&&de&&(K=de.RGB16_SNORM_EXT),F===i.UNSIGNED_INT_5_9_9_9_REV&&(K=i.RGB9_E5),F===i.UNSIGNED_INT_10F_11F_11F_REV&&(K=i.R11F_G11F_B10F)),M===i.RGBA){let Z=le?Pr:it.getTransfer(j);F===i.FLOAT&&(K=i.RGBA32F),F===i.HALF_FLOAT&&(K=i.RGBA16F),F===i.UNSIGNED_BYTE&&(K=Z===gt?i.SRGB8_ALPHA8:i.RGBA8),F===i.UNSIGNED_SHORT&&de&&(K=de.RGBA16_EXT),F===i.SHORT&&de&&(K=de.RGBA16_SNORM_EXT),F===i.UNSIGNED_SHORT_4_4_4_4&&(K=i.RGBA4),F===i.UNSIGNED_SHORT_5_5_5_1&&(K=i.RGB5_A1)}return(K===i.R16F||K===i.R32F||K===i.RG16F||K===i.RG32F||K===i.RGBA16F||K===i.RGBA32F)&&e.get("EXT_color_buffer_float"),K}function m(z,M){let F;return z?M===null||M===Dn||M===hs?F=i.DEPTH24_STENCIL8:M===en?F=i.DEPTH32F_STENCIL8:M===er&&(F=i.DEPTH24_STENCIL8,ke("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):M===null||M===Dn||M===hs?F=i.DEPTH_COMPONENT24:M===en?F=i.DEPTH_COMPONENT32F:M===er&&(F=i.DEPTH_COMPONENT16),F}function w(z,M){return A(z)===!0||z.isFramebufferTexture&&z.minFilter!==bt&&z.minFilter!==Ht?Math.log2(Math.max(M.width,M.height))+1:z.mipmaps.length>0?z.mipmaps.length:z.isCompressedTexture&&Array.isArray(z.image)?M.mipmaps.length:1}function E(z){let M=new WeakRef(z);n.get(z).__ref=M,p.add(M),y.register(z,M,M)}function R(z){let M=n.get(z).__ref;M!==void 0&&(p.delete(M),y.unregister(M))}function I(z){P(z.target)}function U(z){G(z.target)}function P(z){z.removeEventListener("dispose",I),R(z),Y(z),z.isVideoTexture&&h.delete(z),z.isHTMLTexture&&u.delete(z)}function G(z){z.removeEventListener("dispose",U),R(z),J(z)}function V(){for(let z of p){let M=z.deref();M!==void 0&&(M.isRenderTarget===!0?G(M):P(M))}p.clear(),u.clear()}function Y(z){let M=n.get(z);if(M.__webglInit===void 0)return;let F=z.source,te=f.get(F);if(te){let j=te[M.__cacheKey];j.usedTimes--,j.usedTimes===0&&B(z),Object.keys(te).length===0&&f.delete(F)}n.remove(z)}function B(z){let M=n.get(z);i.deleteTexture(M.__webglTexture);let F=z.source,te=f.get(F);delete te[M.__cacheKey],a.memory.textures--}function J(z){let M=n.get(z);M.__depthDisposeCallback&&M.__depthDisposeCallback();let F=z.depthTexture;if(F&&F.renderTarget===z&&P(F),z.isWebGLCubeRenderTarget)for(let j=0;j<6;j++){if(Array.isArray(M.__webglFramebuffer[j]))for(let le=0;le<M.__webglFramebuffer[j].length;le++)i.deleteFramebuffer(M.__webglFramebuffer[j][le]);else i.deleteFramebuffer(M.__webglFramebuffer[j]);M.__webglDepthbuffer&&i.deleteRenderbuffer(M.__webglDepthbuffer[j])}else{if(Array.isArray(M.__webglFramebuffer))for(let j=0;j<M.__webglFramebuffer.length;j++)i.deleteFramebuffer(M.__webglFramebuffer[j]);else i.deleteFramebuffer(M.__webglFramebuffer);if(M.__webglDepthbuffer&&i.deleteRenderbuffer(M.__webglDepthbuffer),M.__webglMultisampledFramebuffer&&i.deleteFramebuffer(M.__webglMultisampledFramebuffer),M.__webglColorRenderbuffer)for(let j=0;j<M.__webglColorRenderbuffer.length;j++)M.__webglColorRenderbuffer[j]&&i.deleteRenderbuffer(M.__webglColorRenderbuffer[j]);M.__webglDepthRenderbuffer&&i.deleteRenderbuffer(M.__webglDepthRenderbuffer)}let te=z.textures;for(let j=0,le=te.length;j<le;j++){let de=n.get(te[j]);de.__webglTexture&&(i.deleteTexture(de.__webglTexture),a.memory.textures--),n.remove(te[j])}n.remove(z)}let X=0;function Q(){X=0}function ce(){return X}function Me(z){X=z}function Ye(){let z=X;return z>=s.maxTextures&&ke("WebGLTextures: Trying to use "+(z+1)+" texture units while this GPU supports only "+s.maxTextures),X+=1,z}function $(z){let M=[];return M.push(z.wrapS),M.push(z.wrapT),M.push(z.wrapR||0),M.push(z.magFilter),M.push(z.minFilter),M.push(z.anisotropy),M.push(z.internalFormat),M.push(z.format),M.push(z.type),M.push(z.generateMipmaps),M.push(z.mipmapsAutoUpdate),M.push(z.premultiplyAlpha),M.push(z.flipY),M.push(z.unpackAlignment),M.push(z.colorSpace),M.join()}function xe(z,M){let F=n.get(z);if(z.isVideoTexture&&Ct(z),z.isRenderTargetTexture===!1&&z.isExternalTexture!==!0&&z.version>0&&F.__version!==z.version){let te=z.image;if(te===null)ke("WebGLRenderer: Texture marked for update but no image data found.");else if(te.complete===!1)ke("WebGLRenderer: Texture marked for update but image is incomplete");else{ae(F,z,M);return}}else z.isExternalTexture&&(F.__webglTexture=z.sourceTexture?z.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,F.__webglTexture,i.TEXTURE0+M)}function Te(z,M){let F=n.get(z);if(z.isRenderTargetTexture===!1&&z.version>0&&F.__version!==z.version){ae(F,z,M);return}else z.isExternalTexture&&(F.__webglTexture=z.sourceTexture?z.sourceTexture:null);t.bindTexture(i.TEXTURE_2D_ARRAY,F.__webglTexture,i.TEXTURE0+M)}function Ne(z,M){let F=n.get(z);if(z.isRenderTargetTexture===!1&&z.version>0&&F.__version!==z.version){ae(F,z,M);return}t.bindTexture(i.TEXTURE_3D,F.__webglTexture,i.TEXTURE0+M)}function _e(z,M){let F=n.get(z);if(z.version>0&&F.__version!==z.version){we(F,z,M);return}t.bindTexture(i.TEXTURE_CUBE_MAP,F.__webglTexture,i.TEXTURE0+M)}let De={[ki]:i.REPEAT,[bn]:i.CLAMP_TO_EDGE,[ks]:i.MIRRORED_REPEAT},Tt={[bt]:i.NEAREST,[Qs]:i.NEAREST_MIPMAP_NEAREST,[pa]:i.NEAREST_MIPMAP_LINEAR,[Ht]:i.LINEAR,[Qo]:i.LINEAR_MIPMAP_NEAREST,[Zn]:i.LINEAR_MIPMAP_LINEAR},Oe={[Af]:i.NEVER,[Ah]:i.ALWAYS,[Ef]:i.LESS,[wh]:i.LEQUAL,[Rf]:i.EQUAL,[Th]:i.GEQUAL,[zf]:i.GREATER,[Cf]:i.NOTEQUAL};function nt(z,M){let F=M.magFilter,te=M.minFilter;if(M.type===en&&M.format!==Vn&&M.format!==Jn&&e.has("OES_texture_float_linear")===!1&&((F!==bt||te!==bt&&te!==Qs)&&Tn("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),F=bt,te=te!==bt&&te!==Ht&&M.mipmaps.length>0?Qs:bt),i.texParameteri(z,i.TEXTURE_WRAP_S,De[M.wrapS]),i.texParameteri(z,i.TEXTURE_WRAP_T,De[M.wrapT]),(z===i.TEXTURE_3D||z===i.TEXTURE_2D_ARRAY)&&i.texParameteri(z,i.TEXTURE_WRAP_R,De[M.wrapR]),i.texParameteri(z,i.TEXTURE_MAG_FILTER,Tt[F]),i.texParameteri(z,i.TEXTURE_MIN_FILTER,Tt[te]),M.compareFunction&&(i.texParameteri(z,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(z,i.TEXTURE_COMPARE_FUNC,Oe[M.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(M.magFilter===bt||M.minFilter!==pa&&M.minFilter!==Zn||M.type===en&&e.has("OES_texture_float_linear")===!1)return;if(M.anisotropy>1||n.get(M).__currentAnisotropy){let j=e.get("EXT_texture_filter_anisotropic");i.texParameterf(z,j.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(M.anisotropy,s.getMaxAnisotropy())),n.get(M).__currentAnisotropy=M.anisotropy}}}function ht(z,M){let F=!1;z.__webglInit===void 0&&(z.__webglInit=!0,M.addEventListener("dispose",I),E(M));let te=M.source,j=f.get(te);j===void 0&&(j={},f.set(te,j));let le=$(M);if(le!==z.__cacheKey){j[le]===void 0&&(j[le]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,F=!0),j[le].usedTimes++;let de=j[z.__cacheKey];de!==void 0&&(j[z.__cacheKey].usedTimes--,de.usedTimes===0&&B(M)),z.__cacheKey=le,z.__webglTexture=j[le].texture}return F}function ee(z,M,F){return Math.floor(Math.floor(z/F)/M)}function he(z,M,F,te){let le=z.updateRanges;if(le.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,M.width,M.height,F,te,M.data);else{le.sort((Ae,C)=>Ae.start-C.start);let de=0;for(let Ae=1;Ae<le.length;Ae++){let C=le[de],q=le[Ae],ne=C.start+C.count,se=ee(q.start,M.width,4),ge=ee(C.start,M.width,4);q.start<=ne+1&&se===ge&&ee(q.start+q.count-1,M.width,4)===se?C.count=Math.max(C.count,q.start+q.count-C.start):(++de,le[de]=q)}le.length=de+1;let K=t.getParameter(i.UNPACK_ROW_LENGTH),Z=t.getParameter(i.UNPACK_SKIP_PIXELS),ue=t.getParameter(i.UNPACK_SKIP_ROWS);t.pixelStorei(i.UNPACK_ROW_LENGTH,M.width);for(let Ae=0,C=le.length;Ae<C;Ae++){let q=le[Ae],ne=Math.floor(q.start/4),se=Math.ceil(q.count/4),ge=ne%M.width,ye=Math.floor(ne/M.width),Ve=se,ie=1;t.pixelStorei(i.UNPACK_SKIP_PIXELS,ge),t.pixelStorei(i.UNPACK_SKIP_ROWS,ye),t.texSubImage2D(i.TEXTURE_2D,0,ge,ye,Ve,ie,F,te,M.data)}z.clearUpdateRanges(),t.pixelStorei(i.UNPACK_ROW_LENGTH,K),t.pixelStorei(i.UNPACK_SKIP_PIXELS,Z),t.pixelStorei(i.UNPACK_SKIP_ROWS,ue)}}function ae(z,M,F){let te=i.TEXTURE_2D;(M.isDataArrayTexture||M.isCompressedArrayTexture)&&(te=i.TEXTURE_2D_ARRAY),M.isData3DTexture&&(te=i.TEXTURE_3D);let j=ht(z,M),le=M.source;t.bindTexture(te,z.__webglTexture,i.TEXTURE0+F);let de=n.get(le);if(le.version!==de.__version||j===!0){if(t.activeTexture(i.TEXTURE0+F),(typeof ImageBitmap<"u"&&M.image instanceof ImageBitmap)===!1){let ie=it.getPrimaries(it.workingColorSpace),Ze=M.colorSpace===Si?null:it.getPrimaries(M.colorSpace),Ce=M.colorSpace===Si||ie===Ze?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,M.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ce)}t.pixelStorei(i.UNPACK_ALIGNMENT,M.unpackAlignment);let Z=S(M.image,!1,s.maxTextureSize);Z=Be(M,Z);let ue=r.convert(M.format,M.colorSpace),Ae=r.convert(M.type),C=v(M.internalFormat,ue,Ae,M.normalized,M.colorSpace,M.isVideoTexture);nt(te,M);let q,ne=M.mipmaps,se=M.isVideoTexture!==!0,ge=de.__version===void 0||j===!0,ye=le.dataReady,Ve=w(M,Z);if(M.isDepthTexture)C=m(M.format===Jn,M.type),ge&&(se?t.texStorage2D(i.TEXTURE_2D,1,C,Z.width,Z.height):t.texImage2D(i.TEXTURE_2D,0,C,Z.width,Z.height,0,ue,Ae,null));else if(M.isDataTexture)if(ne.length>0){se&&ge&&t.texStorage2D(i.TEXTURE_2D,Ve,C,ne[0].width,ne[0].height);for(let ie=0,Ze=ne.length;ie<Ze;ie++)q=ne[ie],se?ye&&t.texSubImage2D(i.TEXTURE_2D,ie,0,0,q.width,q.height,ue,Ae,q.data):t.texImage2D(i.TEXTURE_2D,ie,C,q.width,q.height,0,ue,Ae,q.data);M.generateMipmaps=!1}else se?(ge&&t.texStorage2D(i.TEXTURE_2D,Ve,C,Z.width,Z.height),ye&&he(M,Z,ue,Ae)):t.texImage2D(i.TEXTURE_2D,0,C,Z.width,Z.height,0,ue,Ae,Z.data);else if(M.isCompressedTexture)if(M.isCompressedArrayTexture){se&&ge&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Ve,C,ne[0].width,ne[0].height,Z.depth);for(let ie=0,Ze=ne.length;ie<Ze;ie++)if(q=ne[ie],M.format!==En)if(ue!==null)if(se){if(ye)if(M.layerUpdates.size>0){let Ce=Dh(q.width,q.height,M.format,M.type);for(let ve of M.layerUpdates){let Qe=q.data.subarray(ve*Ce/q.data.BYTES_PER_ELEMENT,(ve+1)*Ce/q.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ie,0,0,ve,q.width,q.height,1,ue,Qe)}}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ie,0,0,0,q.width,q.height,Z.depth,ue,q.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,ie,C,q.width,q.height,Z.depth,0,q.data,0,0);else ke("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else se?ye&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,ie,0,0,0,q.width,q.height,Z.depth,ue,Ae,q.data):t.texImage3D(i.TEXTURE_2D_ARRAY,ie,C,q.width,q.height,Z.depth,0,ue,Ae,q.data);M.layerUpdates.size>0&&M.clearLayerUpdates()}else{se&&ge&&t.texStorage2D(i.TEXTURE_2D,Ve,C,ne[0].width,ne[0].height);for(let ie=0,Ze=ne.length;ie<Ze;ie++)q=ne[ie],M.format!==En?ue!==null?se?ye&&t.compressedTexSubImage2D(i.TEXTURE_2D,ie,0,0,q.width,q.height,ue,q.data):t.compressedTexImage2D(i.TEXTURE_2D,ie,C,q.width,q.height,0,q.data):ke("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):se?ye&&t.texSubImage2D(i.TEXTURE_2D,ie,0,0,q.width,q.height,ue,Ae,q.data):t.texImage2D(i.TEXTURE_2D,ie,C,q.width,q.height,0,ue,Ae,q.data)}else if(M.isDataArrayTexture)if(se){if(ge&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Ve,C,Z.width,Z.height,Z.depth),ye)if(M.layerUpdates.size>0){let ie=Dh(Z.width,Z.height,M.format,M.type);for(let Ze of M.layerUpdates){let Ce=Z.data.subarray(Ze*ie/Z.data.BYTES_PER_ELEMENT,(Ze+1)*ie/Z.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,Ze,Z.width,Z.height,1,ue,Ae,Ce)}M.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,Z.width,Z.height,Z.depth,ue,Ae,Z.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,C,Z.width,Z.height,Z.depth,0,ue,Ae,Z.data);else if(M.isData3DTexture)se?(ge&&t.texStorage3D(i.TEXTURE_3D,Ve,C,Z.width,Z.height,Z.depth),ye&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,Z.width,Z.height,Z.depth,ue,Ae,Z.data)):t.texImage3D(i.TEXTURE_3D,0,C,Z.width,Z.height,Z.depth,0,ue,Ae,Z.data);else if(M.isFramebufferTexture){if(ge)if(se)t.texStorage2D(i.TEXTURE_2D,Ve,C,Z.width,Z.height);else{let ie=Z.width,Ze=Z.height;for(let Ce=0;Ce<Ve;Ce++)t.texImage2D(i.TEXTURE_2D,Ce,C,ie,Ze,0,ue,Ae,null),ie>>=1,Ze>>=1}}else if(M.isHTMLTexture){if(typeof i.texElementSubImage2D=="function"){let ie=i.canvas;if(ie.getAttribute("content")!=="drawable"&&ie.setAttribute("content","drawable"),Z.hasAttribute("drawable")||Z.setAttribute("drawable",""),Z.parentNode!==ie){ie.appendChild(Z),u.add(M),ie.onpaint=Qe=>{let Ut=Qe.changedElements;for(let zn of u)Ut.includes(zn.image)&&(zn.needsUpdate=!0)},ie.requestPaint();return}let Ze;try{Ze=ie.getElementImageDefaultSize(Z)}catch(Qe){if(Qe.name!=="InvalidStateError")throw Qe;ie.requestPaint();return}let Ce=Math.ceil(Ze.width),ve=Math.ceil(Ze.height);if(Ce===0||ve===0)return;(ge||z.__width!==Ce||z.__height!==ve)&&(t.texImage2D(i.TEXTURE_2D,0,i.RGBA8,Ce,ve,0,i.RGBA,i.UNSIGNED_BYTE,null),z.__width=Ce,z.__height=ve),i.texElementSubImage2D(i.TEXTURE_2D,0,0,0,Z,{width:Ce,height:ve}),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(ne.length>0){if(se&&ge){let ie=Xe(ne[0]);t.texStorage2D(i.TEXTURE_2D,Ve,C,ie.width,ie.height)}for(let ie=0,Ze=ne.length;ie<Ze;ie++)q=ne[ie],se?ye&&t.texSubImage2D(i.TEXTURE_2D,ie,0,0,ue,Ae,q):t.texImage2D(i.TEXTURE_2D,ie,C,ue,Ae,q);M.generateMipmaps=!1}else if(se){if(ge){let ie=Xe(Z);t.texStorage2D(i.TEXTURE_2D,Ve,C,ie.width,ie.height)}ye&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,ue,Ae,Z)}else t.texImage2D(i.TEXTURE_2D,0,C,ue,Ae,Z);A(M)&&M.mipmapsAutoUpdate===!0&&_(te),de.__version=le.version,M.onUpdate&&M.onUpdate(M)}z.__version=M.version}function we(z,M,F){if(M.image.length!==6)return;let te=ht(z,M),j=M.source;t.bindTexture(i.TEXTURE_CUBE_MAP,z.__webglTexture,i.TEXTURE0+F);let le=n.get(j);if(j.version!==le.__version||te===!0){t.activeTexture(i.TEXTURE0+F);let de=it.getPrimaries(it.workingColorSpace),K=M.colorSpace===Si?null:it.getPrimaries(M.colorSpace),Z=M.colorSpace===Si||de===K?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,M.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),t.pixelStorei(i.UNPACK_ALIGNMENT,M.unpackAlignment),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Z);let ue=M.isCompressedTexture||M.image[0].isCompressedTexture,Ae=M.image[0]&&M.image[0].isDataTexture,C=[];for(let ve=0;ve<6;ve++)!ue&&!Ae?C[ve]=S(M.image[ve],!0,s.maxCubemapSize):C[ve]=Ae?M.image[ve].image:M.image[ve],C[ve]=Be(M,C[ve]);let q=C[0],ne=r.convert(M.format,M.colorSpace),se=r.convert(M.type),ge=v(M.internalFormat,ne,se,M.normalized,M.colorSpace),ye=M.isVideoTexture!==!0,Ve=le.__version===void 0||te===!0,ie=j.dataReady,Ze=w(M,q);nt(i.TEXTURE_CUBE_MAP,M);let Ce;if(M.isDepthTexture){if(ge=m(M.format===Jn,M.type),Ve)if(ye)t.texStorage2D(i.TEXTURE_CUBE_MAP,1,ge,q.width,q.height);else for(let ve=0;ve<6;ve++)t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ve,0,ge,q.width,q.height,0,ne,se,null)}else if(ue){ye&&Ve&&t.texStorage2D(i.TEXTURE_CUBE_MAP,Ze,ge,q.width,q.height);for(let ve=0;ve<6;ve++){Ce=C[ve].mipmaps;for(let Qe=0;Qe<Ce.length;Qe++){let Ut=Ce[Qe];M.format!==En?ne!==null?ye?ie&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ve,Qe,0,0,Ut.width,Ut.height,ne,Ut.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ve,Qe,ge,Ut.width,Ut.height,0,Ut.data):ke("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):ye?ie&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ve,Qe,0,0,Ut.width,Ut.height,ne,se,Ut.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ve,Qe,ge,Ut.width,Ut.height,0,ne,se,Ut.data)}}}else{if(Ce=M.mipmaps,ye&&Ve){Ce.length>0&&Ze++;let ve=Xe(C[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,Ze,ge,ve.width,ve.height)}for(let ve=0;ve<6;ve++)if(Ae){ye?ie&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ve,0,0,0,C[ve].width,C[ve].height,ne,se,C[ve].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ve,0,ge,C[ve].width,C[ve].height,0,ne,se,C[ve].data);for(let Qe=0;Qe<Ce.length;Qe++){let zn=Ce[Qe].image[ve].image;ye?ie&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ve,Qe+1,0,0,zn.width,zn.height,ne,se,zn.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ve,Qe+1,ge,zn.width,zn.height,0,ne,se,zn.data)}}else{ye?ie&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ve,0,0,0,ne,se,C[ve]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ve,0,ge,ne,se,C[ve]);for(let Qe=0;Qe<Ce.length;Qe++){let Ut=Ce[Qe];ye?ie&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ve,Qe+1,0,0,ne,se,Ut.image[ve]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ve,Qe+1,ge,ne,se,Ut.image[ve])}}}A(M)&&M.mipmapsAutoUpdate===!0&&_(i.TEXTURE_CUBE_MAP),le.__version=j.version,M.onUpdate&&M.onUpdate(M)}z.__version=M.version}function me(z,M,F,te,j,le){let de=r.convert(F.format,F.colorSpace),K=r.convert(F.type),Z=v(F.internalFormat,de,K,F.normalized,F.colorSpace),ue=n.get(M),Ae=n.get(F);if(Ae.__renderTarget=M,!ue.__hasExternalTextures){let C=Math.max(1,M.width>>le),q=Math.max(1,M.height>>le);j===i.TEXTURE_3D||j===i.TEXTURE_2D_ARRAY?t.texImage3D(j,le,Z,C,q,M.depth,0,de,K,null):t.texImage2D(j,le,Z,C,q,0,de,K,null)}t.bindFramebuffer(i.FRAMEBUFFER,z),oe(M)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,te,j,Ae.__webglTexture,0,yt(M)):(j===i.TEXTURE_2D||j>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&j<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,te,j,Ae.__webglTexture,le),t.bindFramebuffer(i.FRAMEBUFFER,null)}function $e(z,M,F){if(i.bindRenderbuffer(i.RENDERBUFFER,z),M.depthBuffer){let te=M.depthTexture,j=te&&te.isDepthTexture?te.type:null,le=m(M.stencilBuffer,j),de=M.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;oe(M)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,yt(M),le,M.width,M.height):F?i.renderbufferStorageMultisample(i.RENDERBUFFER,yt(M),le,M.width,M.height):i.renderbufferStorage(i.RENDERBUFFER,le,M.width,M.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,de,i.RENDERBUFFER,z)}else{let te=M.textures;for(let j=0;j<te.length;j++){let le=te[j],de=r.convert(le.format,le.colorSpace),K=r.convert(le.type),Z=v(le.internalFormat,de,K,le.normalized,le.colorSpace);oe(M)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,yt(M),Z,M.width,M.height):F?i.renderbufferStorageMultisample(i.RENDERBUFFER,yt(M),Z,M.width,M.height):i.renderbufferStorage(i.RENDERBUFFER,Z,M.width,M.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Ie(z,M,F){let te=M.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(i.FRAMEBUFFER,z),!(M.depthTexture&&M.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let j=n.get(M.depthTexture);j.__renderTarget=M;let le=te?M.depthTexture.image[0]:M.depthTexture.image;(!j.__webglTexture||le.width!==M.width||le.height!==M.height)&&(le.width=M.width,le.height=M.height,M.depthTexture.needsUpdate=!0),te?_e(M.depthTexture,0):xe(M.depthTexture,0);let de=j.__webglTexture,K=yt(M),Z=te?i.TEXTURE_CUBE_MAP_POSITIVE_X+F:i.TEXTURE_2D,ue=M.depthTexture.format===Jn?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(M.depthTexture.format===Vn)oe(M)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ue,Z,de,0,K):i.framebufferTexture2D(i.FRAMEBUFFER,ue,Z,de,0);else if(M.depthTexture.format===Jn)oe(M)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ue,Z,de,0,K):i.framebufferTexture2D(i.FRAMEBUFFER,ue,Z,de,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function rt(z){let M=n.get(z),F=z.isWebGLCubeRenderTarget===!0;if(M.__boundDepthTexture!==z.depthTexture){let te=z.depthTexture;if(M.__depthDisposeCallback&&M.__depthDisposeCallback(),te){let j=()=>{delete M.__boundDepthTexture,delete M.__depthDisposeCallback,te.removeEventListener("dispose",j)};te.addEventListener("dispose",j),M.__depthDisposeCallback=j}M.__boundDepthTexture=te}if(z.depthTexture&&!M.__autoAllocateDepthBuffer)if(F)for(let te=0;te<6;te++)Ie(M.__webglFramebuffer[te],z,te);else z.texture.mipmaps.length>0?Ie(M.__webglFramebuffer[0],z,0):Ie(M.__webglFramebuffer,z,0);else if(F){M.__webglDepthbuffer=[];for(let te=0;te<6;te++)if(t.bindFramebuffer(i.FRAMEBUFFER,M.__webglFramebuffer[te]),M.__webglDepthbuffer[te]===void 0)M.__webglDepthbuffer[te]=i.createRenderbuffer(),$e(M.__webglDepthbuffer[te],z,!1);else{let j=z.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,le=M.__webglDepthbuffer[te];i.bindRenderbuffer(i.RENDERBUFFER,le),i.framebufferRenderbuffer(i.FRAMEBUFFER,j,i.RENDERBUFFER,le)}}else if(z.texture.mipmaps.length>0?t.bindFramebuffer(i.FRAMEBUFFER,M.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,M.__webglFramebuffer),M.__webglDepthbuffer===void 0)M.__webglDepthbuffer=i.createRenderbuffer(),$e(M.__webglDepthbuffer,z,!1);else{let j=z.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,le=M.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,le),i.framebufferRenderbuffer(i.FRAMEBUFFER,j,i.RENDERBUFFER,le)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function lt(z,M,F){let te=n.get(z);M!==void 0&&me(te.__webglFramebuffer,z,z.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),F!==void 0&&rt(z)}function ft(z){let M=z.texture,F=n.get(z),te=n.get(M);z.addEventListener("dispose",U),E(z);let j=z.textures,le=z.isWebGLCubeRenderTarget===!0,de=j.length>1;if(de||(te.__webglTexture===void 0&&(te.__webglTexture=i.createTexture()),te.__version=M.version,a.memory.textures++),le){F.__webglFramebuffer=[];for(let K=0;K<6;K++)if(M.mipmaps.length>0){F.__webglFramebuffer[K]=[];for(let Z=0;Z<M.mipmaps.length;Z++)F.__webglFramebuffer[K][Z]=i.createFramebuffer()}else F.__webglFramebuffer[K]=i.createFramebuffer()}else{if(M.mipmaps.length>0){F.__webglFramebuffer=[];for(let K=0;K<M.mipmaps.length;K++)F.__webglFramebuffer[K]=i.createFramebuffer()}else F.__webglFramebuffer=i.createFramebuffer();if(de)for(let K=0,Z=j.length;K<Z;K++){let ue=n.get(j[K]);ue.__webglTexture===void 0&&(ue.__webglTexture=i.createTexture(),a.memory.textures++)}if(z.samples>0&&oe(z)===!1){F.__webglMultisampledFramebuffer=i.createFramebuffer(),F.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,F.__webglMultisampledFramebuffer);for(let K=0;K<j.length;K++){let Z=j[K];F.__webglColorRenderbuffer[K]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,F.__webglColorRenderbuffer[K]);let ue=r.convert(Z.format,Z.colorSpace),Ae=r.convert(Z.type),C=v(Z.internalFormat,ue,Ae,Z.normalized,Z.colorSpace,z.isXRRenderTarget===!0),q=yt(z);i.renderbufferStorageMultisample(i.RENDERBUFFER,q,C,z.width,z.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+K,i.RENDERBUFFER,F.__webglColorRenderbuffer[K])}i.bindRenderbuffer(i.RENDERBUFFER,null),z.depthBuffer&&(F.__webglDepthRenderbuffer=i.createRenderbuffer(),$e(F.__webglDepthRenderbuffer,z,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(le){t.bindTexture(i.TEXTURE_CUBE_MAP,te.__webglTexture),nt(i.TEXTURE_CUBE_MAP,M);for(let K=0;K<6;K++)if(M.mipmaps.length>0)for(let Z=0;Z<M.mipmaps.length;Z++)me(F.__webglFramebuffer[K][Z],z,M,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+K,Z);else me(F.__webglFramebuffer[K],z,M,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+K,0);A(M)?_(i.TEXTURE_CUBE_MAP):M.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,M.mipmaps.length-1),t.unbindTexture()}else if(de){for(let K=0,Z=j.length;K<Z;K++){let ue=j[K],Ae=n.get(ue),C=i.TEXTURE_2D;(z.isWebGL3DRenderTarget||z.isWebGLArrayRenderTarget)&&(C=z.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(C,Ae.__webglTexture),nt(C,ue),me(F.__webglFramebuffer,z,ue,i.COLOR_ATTACHMENT0+K,C,0),A(ue)&&_(C)}t.unbindTexture()}else{let K=i.TEXTURE_2D;if((z.isWebGL3DRenderTarget||z.isWebGLArrayRenderTarget)&&(K=z.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(K,te.__webglTexture),nt(K,M),M.mipmaps.length>0)for(let Z=0;Z<M.mipmaps.length;Z++)me(F.__webglFramebuffer[Z],z,M,i.COLOR_ATTACHMENT0,K,Z);else me(F.__webglFramebuffer,z,M,i.COLOR_ATTACHMENT0,K,0);A(M)?_(K):M.mipmaps.length>0&&i.texParameteri(K,i.TEXTURE_MAX_LEVEL,M.mipmaps.length-1),t.unbindTexture()}z.depthBuffer&&rt(z)}function N(z){let M=z.textures;for(let F=0,te=M.length;F<te;F++){let j=M[F];if(A(j)&&j.mipmapsAutoUpdate===!0){let le=T(z),de=n.get(j).__webglTexture;t.bindTexture(le,de),_(le),t.unbindTexture()}}}let Dt=[];function at(z){if(z.samples>0){if(oe(z)===!1){let M=z.textures,F=z.width,te=z.height,j=i.COLOR_BUFFER_BIT,le=z.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,de=n.get(z),K=M.length>1;if(K)for(let ue=0;ue<M.length;ue++)t.bindFramebuffer(i.FRAMEBUFFER,de.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ue,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,de.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+ue,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,de.__webglMultisampledFramebuffer),z.texture.mipmaps.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,de.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,de.__webglFramebuffer);for(let ue=0;ue<M.length;ue++){if(z.resolveDepthBuffer&&(z.depthBuffer&&(j|=i.DEPTH_BUFFER_BIT),z.stencilBuffer&&z.resolveStencilBuffer&&(j|=i.STENCIL_BUFFER_BIT)),K){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,de.__webglColorRenderbuffer[ue]);let Ae=n.get(M[ue]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Ae,0)}i.blitFramebuffer(0,0,F,te,0,0,F,te,j,i.NEAREST),l===!0&&(Dt.length=0,Dt.push(i.COLOR_ATTACHMENT0+ue),z.depthBuffer&&z.storeMultisampledDepthBuffer===!1&&Dt.push(le),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Dt))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),K)for(let ue=0;ue<M.length;ue++){t.bindFramebuffer(i.FRAMEBUFFER,de.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ue,i.RENDERBUFFER,de.__webglColorRenderbuffer[ue]);let Ae=n.get(M[ue]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,de.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+ue,i.TEXTURE_2D,Ae,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,de.__webglMultisampledFramebuffer)}else if(z.depthBuffer&&z.storeMultisampledDepthBuffer===!1&&l){let M=z.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[M])}}}function yt(z){return Math.min(s.maxSamples,z.samples)}function oe(z){let M=n.get(z);return z.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&M.__useRenderToTexture!==!1}function Ct(z){let M=a.render.frame;h.get(z)!==M&&(h.set(z,M),z.update())}function Be(z,M){let F=z.colorSpace,te=z.format,j=z.type;return z.isCompressedTexture===!0||z.isVideoTexture===!0||F!==an&&F!==Si&&(it.getTransfer(F)===gt?(te!==En||j!==dn)&&ke("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Ge("WebGLTextures: Unsupported texture color space:",F)),M}function Xe(z){return typeof HTMLImageElement<"u"&&z instanceof HTMLImageElement?(c.width=z.naturalWidth||z.width,c.height=z.naturalHeight||z.height):typeof VideoFrame<"u"&&z instanceof VideoFrame?(c.width=z.displayWidth,c.height=z.displayHeight):(c.width=z.width,c.height=z.height),c}this.allocateTextureUnit=Ye,this.resetTextureUnits=Q,this.getTextureUnits=ce,this.setTextureUnits=Me,this.setTexture2D=xe,this.setTexture2DArray=Te,this.setTexture3D=Ne,this.setTextureCube=_e,this.rebindTextures=lt,this.setupRenderTarget=ft,this.updateRenderTargetMipmap=N,this.updateMultisampleRenderTarget=at,this.setupDepthRenderbuffer=rt,this.setupFrameBufferTexture=me,this.useMultisampledRTT=oe,this.dispose=V}function l2(i,e){function t(n,s=Si){let r,a=it.getTransfer(s);if(n===dn)return i.UNSIGNED_BYTE;if(n===tl)return i.UNSIGNED_SHORT_4_4_4_4;if(n===nl)return i.UNSIGNED_SHORT_5_5_5_1;if(n===yh)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===vh)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===xh)return i.BYTE;if(n===_h)return i.SHORT;if(n===er)return i.UNSIGNED_SHORT;if(n===el)return i.INT;if(n===Dn)return i.UNSIGNED_INT;if(n===en)return i.FLOAT;if(n===Un)return i.HALF_FLOAT;if(n===Mh)return i.ALPHA;if(n===Sh)return i.RGB;if(n===En)return i.RGBA;if(n===Vn)return i.DEPTH_COMPONENT;if(n===Jn)return i.DEPTH_STENCIL;if(n===il)return i.RED;if(n===sl)return i.RED_INTEGER;if(n===Ui)return i.RG;if(n===rl)return i.RG_INTEGER;if(n===al)return i.RGBA_INTEGER;if(n===ma||n===ga||n===xa||n===_a)if(a===gt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===ma)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===ga)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===xa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===_a)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===ma)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===ga)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===xa)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===_a)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===ol||n===ll||n===cl||n===hl)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===ol)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===ll)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===cl)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===hl)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===ul||n===dl||n===fl||n===pl||n===ml||n===ya||n===gl)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===ul||n===dl)return a===gt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===fl)return a===gt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===pl)return r.COMPRESSED_R11_EAC;if(n===ml)return r.COMPRESSED_SIGNED_R11_EAC;if(n===ya)return r.COMPRESSED_RG11_EAC;if(n===gl)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===xl||n===_l||n===yl||n===vl||n===Ml||n===Sl||n===bl||n===wl||n===Tl||n===Al||n===El||n===Rl||n===zl||n===Cl)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===xl)return a===gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===_l)return a===gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===yl)return a===gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===vl)return a===gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Ml)return a===gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Sl)return a===gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===bl)return a===gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===wl)return a===gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Tl)return a===gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Al)return a===gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===El)return a===gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Rl)return a===gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===zl)return a===gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Cl)return a===gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===kl||n===Il||n===Pl)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===kl)return a===gt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Il)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Pl)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Ll||n===Nl||n===va||n===Dl)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===Ll)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Nl)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===va)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Dl)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===hs?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var c2=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,h2=`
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

}`,Jh=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new Yr(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new qn({vertexShader:c2,fragmentShader:h2,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Lt(new is(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},jh=class extends Wn{constructor(e,t){super();let n=this,s=null,r=1,a=null,o="local-floor",l=1,c=null,h=null,u=null,d=null,f=null,p=null,y=typeof XRWebGLBinding<"u",g=new Jh,x={},S=t.getContextAttributes(),A=null,_=null,T=[],v=[],m=new re,w=null,E=null,R=new Gt;R.viewport=new dt;let I=new Gt;I.viewport=new dt;let U=[R,I],P=new Zo,G=null,V=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function($){let xe=T[$];return xe===void 0&&(xe=new Ds,T[$]=xe),xe.getTargetRaySpace()},this.getControllerGrip=function($){let xe=T[$];return xe===void 0&&(xe=new Ds,T[$]=xe),xe.getGripSpace()},this.getHand=function($){let xe=T[$];return xe===void 0&&(xe=new Ds,T[$]=xe),xe.getHandSpace()};function Y($){let xe=v.indexOf($.inputSource);if(xe===-1)return;let Te=T[xe];Te!==void 0&&(Te.update($.inputSource,$.frame,c||a),Te.dispatchEvent({type:$.type,data:$.inputSource}))}function B(){s.removeEventListener("select",Y),s.removeEventListener("selectstart",Y),s.removeEventListener("selectend",Y),s.removeEventListener("squeeze",Y),s.removeEventListener("squeezestart",Y),s.removeEventListener("squeezeend",Y),s.removeEventListener("end",B),s.removeEventListener("inputsourceschange",J);for(let $=0;$<T.length;$++){let xe=v[$];xe!==null&&(v[$]=null,T[$].disconnect(xe))}G=null,V=null,g.reset();for(let $ in x)delete x[$];if(e.setRenderTarget(A),f=null,d=null,u=null,s=null,_=null,Ye.stop(),n.isPresenting=!1,e.setPixelRatio(w),e.setSize(m.width,m.height,!1),E!==null){let $=E.camera;$.fov=E.fov,$.zoom=E.zoom,$.updateProjectionMatrix(),E=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function($){r=$,n.isPresenting===!0&&ke("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function($){o=$,n.isPresenting===!0&&ke("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function($){c=$},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return u===null&&y&&(u=new XRWebGLBinding(s,t)),u},this.getFrame=function(){return p},this.getSession=function(){return s},this.setSession=async function($){if(s=$,s!==null){if(A=e.getRenderTarget(),s.addEventListener("select",Y),s.addEventListener("selectstart",Y),s.addEventListener("selectend",Y),s.addEventListener("squeeze",Y),s.addEventListener("squeezestart",Y),s.addEventListener("squeezeend",Y),s.addEventListener("end",B),s.addEventListener("inputsourceschange",J),S.xrCompatible!==!0&&await t.makeXRCompatible(),w=e.getPixelRatio(),e.getSize(m),y&&"createProjectionLayer"in XRWebGLBinding.prototype){let Te=null,Ne=null,_e=null;S.depth&&(_e=S.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,Te=S.stencil?Jn:Vn,Ne=S.stencil?hs:Dn);let De={colorFormat:t.RGBA8,depthFormat:_e,scaleFactor:r};u=this.getBinding(),d=u.createProjectionLayer(De),s.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),_=new gn(d.textureWidth,d.textureHeight,{format:En,type:dn,depthTexture:new fi(d.textureWidth,d.textureHeight,Ne,void 0,void 0,void 0,void 0,void 0,void 0,Te),stencilBuffer:S.stencil,colorSpace:e.outputColorSpace,samples:S.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{let Te={antialias:S.antialias,alpha:!0,depth:S.depth,stencil:S.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,t,Te),s.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),_=new gn(f.framebufferWidth,f.framebufferHeight,{format:En,type:dn,colorSpace:e.outputColorSpace,stencilBuffer:S.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}_.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),Ye.setContext(s),Ye.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function J($){for(let xe=0;xe<$.removed.length;xe++){let Te=$.removed[xe],Ne=v.indexOf(Te);Ne>=0&&(v[Ne]=null,T[Ne].disconnect(Te))}for(let xe=0;xe<$.added.length;xe++){let Te=$.added[xe],Ne=v.indexOf(Te);if(Ne===-1){for(let De=0;De<T.length;De++)if(De>=v.length){v.push(Te),Ne=De;break}else if(v[De]===null){v[De]=Te,Ne=De;break}if(Ne===-1)break}let _e=T[Ne];_e&&_e.connect(Te)}}function X($,xe){xe===null?$.matrixWorld.copy($.matrix):$.matrixWorld.multiplyMatrices(xe.matrixWorld,$.matrix),$.matrixWorldInverse.copy($.matrixWorld).invert()}this.updateCamera=function($){if(s===null)return;let xe=$.near,Te=$.far;g.texture!==null&&(g.depthNear>0&&(xe=g.depthNear),g.depthFar>0&&(Te=g.depthFar)),P.near=I.near=R.near=xe,P.far=I.far=R.far=Te,(G!==P.near||V!==P.far)&&(s.updateRenderState({depthNear:P.near,depthFar:P.far}),G=P.near,V=P.far),P.layers.mask=$.layers.mask|6,R.layers.mask=P.layers.mask&-5,I.layers.mask=P.layers.mask&-3;let Ne=$.parent,_e=P.cameras;X(P,Ne);for(let De=0;De<_e.length;De++)X(_e[De],Ne);P.projectionMatrix.copy(R.projectionMatrix),P.projectionMatrixInverse.copy(R.projectionMatrixInverse),E===null&&$.isPerspectiveCamera&&(E={camera:$,fov:$.fov,zoom:$.zoom}),Q($,P,Ne)};function Q($,xe,Te){Te===null?$.matrix.copy(xe.matrixWorld):($.matrix.copy(Te.matrixWorld),$.matrix.invert(),$.matrix.multiply(xe.matrixWorld)),$.matrix.decompose($.position,$.quaternion,$.scale),$.updateMatrixWorld(!0),$.projectionMatrix.copy(xe.projectionMatrix),$.projectionMatrixInverse.copy(xe.projectionMatrixInverse),$.isPerspectiveCamera&&($.fov=Qi*2*Math.atan(1/$.projectionMatrix.elements[5]),$.zoom=1)}this.getCamera=function(){return P},this.getFoveation=function(){if(!(d===null&&f===null))return l},this.setFoveation=function($){l=$,d!==null&&(d.fixedFoveation=$),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=$)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(P)},this.getCameraTexture=function($){return x[$]};let ce=null;function Me($,xe){if(h=xe.getViewerPose(c||a),p=xe,h!==null){let Te=h.views;f!==null&&(e.setRenderTargetFramebuffer(_,f.framebuffer),e.setRenderTarget(_));let Ne=!1;Te.length!==P.cameras.length&&(P.cameras.length=0,Ne=!0);for(let Oe=0;Oe<Te.length;Oe++){let nt=Te[Oe],ht=null;if(f!==null)ht=f.getViewport(nt);else{let he=u.getViewSubImage(d,nt);ht=he.viewport,Oe===0&&(e.setRenderTargetTextures(_,he.colorTexture,he.depthStencilTexture),e.setRenderTarget(_))}let ee=U[Oe];ee===void 0&&(ee=new Gt,ee.layers.enable(Oe),ee.viewport=new dt,U[Oe]=ee),ee.matrix.fromArray(nt.transform.matrix),ee.matrix.decompose(ee.position,ee.quaternion,ee.scale),ee.projectionMatrix.fromArray(nt.projectionMatrix),ee.projectionMatrixInverse.copy(ee.projectionMatrix).invert(),ee.viewport.set(ht.x,ht.y,ht.width,ht.height),Oe===0&&(P.matrix.copy(ee.matrix),P.matrix.decompose(P.position,P.quaternion,P.scale)),Ne===!0&&P.cameras.push(ee)}let _e=s.enabledFeatures;if(_e&&_e.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&y){u=n.getBinding();let Oe=u.getDepthInformation(Te[0]);Oe&&Oe.isValid&&Oe.texture&&g.init(Oe,s.renderState)}if(_e&&_e.includes("camera-access")&&y){e.state.unbindTexture(),u=n.getBinding();for(let Oe=0;Oe<Te.length;Oe++){let nt=Te[Oe].camera;if(nt){let ht=x[nt];ht||(ht=new Yr,x[nt]=ht);let ee=u.getCameraImage(nt);ht.sourceTexture=ee}}}}for(let Te=0;Te<T.length;Te++){let Ne=v[Te],_e=T[Te];Ne!==null&&_e!==void 0&&_e.update(Ne,xe,c||a)}ce&&ce($,xe),xe.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:xe}),p=null}let Ye=new hp;Ye.setAnimationLoop(Me),this.setAnimationLoop=function($){ce=$},this.dispose=function(){}}},u2=new Ke,vp=new qe;vp.set(-1,0,0,0,1,0,0,0,1);function d2(i,e){function t(g,x){g.matrixAutoUpdate===!0&&g.updateMatrix(),x.value.copy(g.matrix)}function n(g,x){x.color.getRGB(g.fogColor.value,Ph(i)),x.isFog?(g.fogNear.value=x.near,g.fogFar.value=x.far):x.isFogExp2&&(g.fogDensity.value=x.density)}function s(g,x,S,A,_){x.isNodeMaterial?x.uniformsNeedUpdate=!1:x.isMeshBasicMaterial?r(g,x):x.isMeshLambertMaterial?(r(g,x),x.envMap&&(g.envMapIntensity.value=x.envMapIntensity)):x.isMeshToonMaterial?(r(g,x),u(g,x)):x.isMeshPhongMaterial?(r(g,x),h(g,x),x.envMap&&(g.envMapIntensity.value=x.envMapIntensity)):x.isMeshStandardMaterial?(r(g,x),d(g,x),x.isMeshPhysicalMaterial&&f(g,x,_)):x.isMeshMatcapMaterial?(r(g,x),p(g,x)):x.isMeshDepthMaterial?r(g,x):x.isMeshDistanceMaterial?(r(g,x),y(g,x)):x.isMeshNormalMaterial?r(g,x):x.isLineBasicMaterial?(a(g,x),x.isLineDashedMaterial&&o(g,x)):x.isPointsMaterial?l(g,x,S,A):x.isSpriteMaterial?c(g,x):x.isShadowMaterial?(g.color.value.copy(x.color),g.opacity.value=x.opacity):x.isShaderMaterial&&(x.uniformsNeedUpdate=!1)}function r(g,x){g.opacity.value=x.opacity,x.color&&g.diffuse.value.copy(x.color),x.emissive&&g.emissive.value.copy(x.emissive).multiplyScalar(x.emissiveIntensity),x.map&&(g.map.value=x.map,t(x.map,g.mapTransform)),x.alphaMap&&(g.alphaMap.value=x.alphaMap,t(x.alphaMap,g.alphaMapTransform)),x.bumpMap&&(g.bumpMap.value=x.bumpMap,t(x.bumpMap,g.bumpMapTransform),g.bumpScale.value=x.bumpScale,x.side===cn&&(g.bumpScale.value*=-1)),x.normalMap&&(g.normalMap.value=x.normalMap,t(x.normalMap,g.normalMapTransform),g.normalScale.value.copy(x.normalScale),x.side===cn&&g.normalScale.value.negate()),x.displacementMap&&(g.displacementMap.value=x.displacementMap,t(x.displacementMap,g.displacementMapTransform),g.displacementScale.value=x.displacementScale,g.displacementBias.value=x.displacementBias),x.emissiveMap&&(g.emissiveMap.value=x.emissiveMap,t(x.emissiveMap,g.emissiveMapTransform)),x.specularMap&&(g.specularMap.value=x.specularMap,t(x.specularMap,g.specularMapTransform)),x.alphaTest>0&&(g.alphaTest.value=x.alphaTest);let S=e.get(x),A=S.envMap,_=S.envMapRotation;A&&(g.envMap.value=A,g.envMapRotation.value.setFromMatrix4(u2.makeRotationFromEuler(_)).transpose(),A.isCubeTexture&&A.isRenderTargetTexture===!1&&g.envMapRotation.value.premultiply(vp),g.reflectivity.value=x.reflectivity,g.ior.value=x.ior,g.refractionRatio.value=x.refractionRatio),x.lightMap&&(g.lightMap.value=x.lightMap,g.lightMapIntensity.value=x.lightMapIntensity,t(x.lightMap,g.lightMapTransform)),x.aoMap&&(g.aoMap.value=x.aoMap,g.aoMapIntensity.value=x.aoMapIntensity,t(x.aoMap,g.aoMapTransform))}function a(g,x){g.diffuse.value.copy(x.color),g.opacity.value=x.opacity,x.map&&(g.map.value=x.map,t(x.map,g.mapTransform))}function o(g,x){g.dashSize.value=x.dashSize,g.totalSize.value=x.dashSize+x.gapSize,g.scale.value=x.scale}function l(g,x,S,A){g.diffuse.value.copy(x.color),g.opacity.value=x.opacity,g.size.value=x.size*S,g.scale.value=A*.5,x.map&&(g.map.value=x.map,t(x.map,g.uvTransform)),x.alphaMap&&(g.alphaMap.value=x.alphaMap,t(x.alphaMap,g.alphaMapTransform)),x.alphaTest>0&&(g.alphaTest.value=x.alphaTest)}function c(g,x){g.diffuse.value.copy(x.color),g.opacity.value=x.opacity,g.rotation.value=x.rotation,x.map&&(g.map.value=x.map,t(x.map,g.mapTransform)),x.alphaMap&&(g.alphaMap.value=x.alphaMap,t(x.alphaMap,g.alphaMapTransform)),x.alphaTest>0&&(g.alphaTest.value=x.alphaTest)}function h(g,x){g.specular.value.copy(x.specular),g.shininess.value=Math.max(x.shininess,1e-4)}function u(g,x){x.gradientMap&&(g.gradientMap.value=x.gradientMap)}function d(g,x){g.metalness.value=x.metalness,x.metalnessMap&&(g.metalnessMap.value=x.metalnessMap,t(x.metalnessMap,g.metalnessMapTransform)),g.roughness.value=x.roughness,x.roughnessMap&&(g.roughnessMap.value=x.roughnessMap,t(x.roughnessMap,g.roughnessMapTransform)),x.envMap&&(g.envMapIntensity.value=x.envMapIntensity)}function f(g,x,S){g.ior.value=x.ior,x.diffuseRoughness>0&&(g.diffuseRoughness.value=x.diffuseRoughness,x.diffuseRoughnessMap&&(g.diffuseRoughnessMap.value=x.diffuseRoughnessMap,t(x.diffuseRoughnessMap,g.diffuseRoughnessMapTransform))),x.sheen>0&&(g.sheenColor.value.copy(x.sheenColor).multiplyScalar(x.sheen),g.sheenRoughness.value=x.sheenRoughness,x.sheenColorMap&&(g.sheenColorMap.value=x.sheenColorMap,t(x.sheenColorMap,g.sheenColorMapTransform)),x.sheenRoughnessMap&&(g.sheenRoughnessMap.value=x.sheenRoughnessMap,t(x.sheenRoughnessMap,g.sheenRoughnessMapTransform))),x.clearcoat>0&&(g.clearcoat.value=x.clearcoat,g.clearcoatRoughness.value=x.clearcoatRoughness,x.clearcoatMap&&(g.clearcoatMap.value=x.clearcoatMap,t(x.clearcoatMap,g.clearcoatMapTransform)),x.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=x.clearcoatRoughnessMap,t(x.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),x.clearcoatNormalMap&&(g.clearcoatNormalMap.value=x.clearcoatNormalMap,t(x.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(x.clearcoatNormalScale),x.side===cn&&g.clearcoatNormalScale.value.negate())),x.dispersion>0&&(g.dispersion.value=x.dispersion),x.retroreflectivity>0&&(g.retroreflectivity.value=x.retroreflectivity),x.iridescence>0&&(g.iridescence.value=x.iridescence,g.iridescenceIOR.value=x.iridescenceIOR,g.iridescenceThicknessMinimum.value=x.iridescenceThicknessMinimum,g.iridescenceThicknessMaximum.value=x.iridescenceThicknessMaximum,x.iridescenceMap&&(g.iridescenceMap.value=x.iridescenceMap,t(x.iridescenceMap,g.iridescenceMapTransform)),x.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=x.iridescenceThicknessMap,t(x.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),x.transmission>0&&(g.transmission.value=x.transmission,g.transmissionSamplerMap.value=S.texture,g.transmissionSamplerSize.value.set(S.width,S.height),x.transmissionMap&&(g.transmissionMap.value=x.transmissionMap,t(x.transmissionMap,g.transmissionMapTransform)),g.thickness.value=x.thickness,x.thicknessMap&&(g.thicknessMap.value=x.thicknessMap,t(x.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=x.attenuationDistance,g.attenuationColor.value.copy(x.attenuationColor)),x.anisotropy>0&&(g.anisotropyVector.value.set(x.anisotropy*Math.cos(x.anisotropyRotation),x.anisotropy*Math.sin(x.anisotropyRotation)),x.anisotropyMap&&(g.anisotropyMap.value=x.anisotropyMap,t(x.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=x.specularIntensity,g.specularColor.value.copy(x.specularColor),x.specularColorMap&&(g.specularColorMap.value=x.specularColorMap,t(x.specularColorMap,g.specularColorMapTransform)),x.specularIntensityMap&&(g.specularIntensityMap.value=x.specularIntensityMap,t(x.specularIntensityMap,g.specularIntensityMapTransform))}function p(g,x){x.matcap&&(g.matcap.value=x.matcap)}function y(g,x){let S=e.get(x).light;g.referencePosition.value.setFromMatrixPosition(S.matrixWorld),g.nearDistance.value=S.shadow.camera.near,g.farDistance.value=S.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function f2(i,e,t,n){let s={},r={};function a(S,A){let _=A.program;n.uniformBlockBinding(S,_,s[S.id])}function o(S,A){let _=s[S.id];_===void 0&&(p(S),_=l(S),s[S.id]=_,S.addEventListener("dispose",g));let T=A.program;n.updateUBOMapping(S,T);let v=e.render.frame;r[S.id]!==v&&(c(S),r[S.id]=v)}function l(S){let A=i.createBuffer(),_=S.__size,T=S.usage;return i.bindBuffer(i.UNIFORM_BUFFER,A),i.bufferData(i.UNIFORM_BUFFER,_,T),i.bindBuffer(i.UNIFORM_BUFFER,null),A}function c(S){let A=s[S.id],_=S.uniforms,T=S.__cache;i.bindBuffer(i.UNIFORM_BUFFER,A);for(let v=0,m=_.length;v<m;v++){let w=_[v];if(Array.isArray(w))for(let E=0,R=w.length;E<R;E++)h(w[E],v,E,T);else h(w,v,0,T)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function h(S,A,_,T){if(d(S,A,_,T)===!0){let v=S.__offset,m=S.value;if(Array.isArray(m)){let w=0;for(let E=0;E<m.length;E++){let R=m[E],I=y(R,!0);u(R,S.__data,w),w+=I.storage/Float32Array.BYTES_PER_ELEMENT}}else u(m,S.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,v,S.__data)}}function u(S,A,_){typeof S=="number"||typeof S=="boolean"?A[_]=S:S.isMatrix3?(A[_]=S.elements[0],A[_+1]=S.elements[1],A[_+2]=S.elements[2],A[_+3]=0,A[_+4]=S.elements[3],A[_+5]=S.elements[4],A[_+6]=S.elements[5],A[_+7]=0,A[_+8]=S.elements[6],A[_+9]=S.elements[7],A[_+10]=S.elements[8],A[_+11]=0):ArrayBuffer.isView(S)?A.set(S.subarray(0,A.length-_),_):S.toArray(A,_)}function d(S,A,_,T){let v=S.value,m=A+"_"+_;if(Array.isArray(v)){T[m]===void 0&&(T[m]=[]);let w=T[m],E=!1;for(let R=0;R<v.length;R++)f(v[R],w,R)===!0&&(E=!0);return E}return f(v,T,m)}function f(S,A,_){if(A[_]===void 0)return typeof S=="number"||typeof S=="boolean"?A[_]=S:ArrayBuffer.isView(S)?A[_]=S.slice():A[_]=S.clone(),!0;{let T=A[_];if(typeof S=="number"||typeof S=="boolean"){if(T!==S)return A[_]=S,!0}else{if(ArrayBuffer.isView(S))return!0;if(T.equals(S)===!1)return T.copy(S),!0}}return!1}function p(S){let A=S.uniforms,_=0,T=16;for(let m=0,w=A.length;m<w;m++){let E=Array.isArray(A[m])?A[m]:[A[m]];for(let R=0,I=E.length;R<I;R++){let U=E[R],P=Array.isArray(U.value)?U.value:[U.value],G=Array.isArray(A[m])||Array.isArray(U.value),V=_;for(let B=0,J=P.length;B<J;B++){let X=P[B],Q=y(X,G),ce=_%T,Me=ce%Q.boundary,Ye=ce+Me;_+=Me,Ye!==0&&T-Ye<Q.storage&&(_+=T-Ye),B===0&&(V=_),_+=Q.storage}let Y=U.type==="int"?Int32Array:U.type==="uint"?Uint32Array:Float32Array;U.__data=new Y((_-V)/Float32Array.BYTES_PER_ELEMENT),U.__offset=V}}let v=_%T;return v>0&&(_+=T-v),S.__size=_,S.__cache={},this}function y(S,A){let _={boundary:0,storage:0};return typeof S=="number"||typeof S=="boolean"?(_.boundary=4,_.storage=4):S.isVector2?(_.boundary=8,_.storage=8):S.isVector3||S.isColor?(_.boundary=16,_.storage=12):S.isVector4?(_.boundary=16,_.storage=16):S.isMatrix3?(_.boundary=16,_.storage=48):S.isMatrix4?(_.boundary=16,_.storage=64):S.isTexture?ke("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(S)?(_.boundary=16,_.storage=S.byteLength):ke("WebGLRenderer: Unsupported uniform value type.",S),A===!0&&(_.boundary=16,_.storage=Math.ceil(_.storage/16)*16),_}function g(S){let A=S.target;A.removeEventListener("dispose",g),i.deleteBuffer(s[A.id]),delete s[A.id],delete r[A.id]}function x(){for(let S in s)i.deleteBuffer(s[S]);s={},r={}}return{bind:a,update:o,dispose:x}}var p2=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),jn=null;function m2(){return jn===null&&(jn=new Hs(p2,16,16,Ui,Un),jn.name="DFG_LUT",jn.minFilter=Ht,jn.magFilter=Ht,jn.wrapS=bn,jn.wrapT=bn,jn.generateMipmaps=!1,jn.needsUpdate=!0),jn}var Wl=class{constructor(e={}){let{canvas:t=kf(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:d=!1,outputBufferType:f=dn}=e;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=n.getContextAttributes().alpha}else p=a;let y=f,g=new Set([al,rl,sl]),x=new Set([dn,Dn,er,hs,tl,nl]),S=new Uint32Array(4),A=new Int32Array(4),_={textures:[],min:[],max:[],resolution:[],intensity:[]},T=null,v=null,m=[],w=[],E=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=An,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let R=this,I=!1,U=null,P=null,G=null,V=null;this._outputColorSpace=Bt;let Y=0,B=0,J=null,X=-1,Q=null,ce=new dt,Me=new dt,Ye=null,$=new Le(0),xe=0,Te=t.width,Ne=t.height,_e=1,De=null,Tt=null,Oe=new dt(0,0,Te,Ne),nt=new dt(0,0,Te,Ne),ht=!1,ee=new Ii,he=new Co,ae=!1,we=!1,me=new Ke,$e=new D,Ie=new dt,rt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},lt=!1;function ft(){return J===null?_e:1}let N=n;function Dt(b,L){return t.getContext(b,L)}let at,yt,oe,Ct,Be,Xe,z,M,F,te,j,le,de,K,Z,ue,Ae,C,q,ne,se,ge,ye;try{let b={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"188"}`),t.addEventListener("webglcontextlost",Ze,!1),t.addEventListener("webglcontextrestored",Ce,!1),t.addEventListener("webglcontextcreationerror",ve,!1),N===null){let L="webgl2";if(N=Dt(L,b),N===null)throw Dt(L)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Ve()}catch(b){throw t.removeEventListener("webglcontextlost",Ze,!1),t.removeEventListener("webglcontextrestored",Ce,!1),t.removeEventListener("webglcontextcreationerror",ve,!1),Ge("WebGLRenderer: "+b.message),b}function Ve(){at=new Ax(N),at.init(),se=new l2(N,at),yt=new mx(N,at,e,se),oe=new a2(N,at),yt.reversedDepthBuffer&&d&&oe.buffers.depth.setReversed(!0),P=N.createFramebuffer(),G=N.createFramebuffer(),V=N.createFramebuffer(),Ct=new zx(N),Be=new q3,Xe=new o2(N,at,oe,Be,yt,se,Ct),z=new Tx(R),M=new Rm(N),ge=new fx(N,M),F=new Ex(N,M,Ct,ge),te=new kx(N,F,M,ge,Ct),C=new Cx(N,yt,Xe),Z=new gx(Be),j=new X3(R,z,at,yt,ge,Z),le=new d2(R,Be),de=new $3,K=new e2(at),Ae=new dx(R,z,oe,te,p,l),ue=new r2(R,te,yt),ye=new f2(N,Ct,yt,oe),q=new px(N,at,Ct),ne=new Rx(N,at,Ct),Ct.programs=j.programs,R.capabilities=yt,R.extensions=at,R.properties=Be,R.renderLists=de,R.shadowMap=ue,R.state=oe,R.info=Ct}y!==dn&&(E=new Px(y,t.width,t.height,o,s,r));let ie=new jh(R,N);this.xr=ie,this.getContext=function(){return N},this.getContextAttributes=function(){return N.getContextAttributes()},this.forceContextLoss=function(){let b=at.get("WEBGL_lose_context");b&&b.loseContext()},this.forceContextRestore=function(){let b=at.get("WEBGL_lose_context");b&&b.restoreContext()},this.getPixelRatio=function(){return _e},this.setPixelRatio=function(b){b===void 0||b===_e||(_e=b,this.setSize(Te,Ne,!1))},this.getSize=function(b){return b.set(Te,Ne)},this.setSize=function(b,L,W=!0){if(ie.isPresenting){ke("WebGLRenderer: Can't change size while VR device is presenting.");return}Te=b,Ne=L,t.width=Math.floor(b*_e),t.height=Math.floor(L*_e),W===!0&&(t.style.width=b+"px",t.style.height=L+"px"),E!==null&&E.setSize(t.width,t.height),this.setViewport(0,0,b,L)},this.getDrawingBufferSize=function(b){return b.set(Te*_e,Ne*_e).floor()},this.setDrawingBufferSize=function(b,L,W){Te=b,Ne=L,_e=W,t.width=Math.floor(b*W),t.height=Math.floor(L*W),E!==null&&E.setSize(t.width,t.height),this.setViewport(0,0,b,L)},this.setEffects=function(b){if(y===dn){Ge("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(b){for(let L=0;L<b.length;L++)if(b[L].isOutputPass===!0){ke("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}E.setEffects(b||[])},this.getCurrentViewport=function(b){return b.copy(ce)},this.getViewport=function(b){return b.copy(Oe)},this.setViewport=function(b,L,W,O){b.isVector4?Oe.set(b.x,b.y,b.z,b.w):Oe.set(b,L,W,O),oe.viewport(ce.copy(Oe).multiplyScalar(ft()).round())},this.getScissor=function(b){return b.copy(nt)},this.setScissor=function(b,L,W,O){b.isVector4?nt.set(b.x,b.y,b.z,b.w):nt.set(b,L,W,O),oe.scissor(Me.copy(nt).multiplyScalar(ft()).round())},this.getScissorTest=function(){return ht},this.setScissorTest=function(b){oe.setScissorTest(ht=b)},this.setOpaqueSort=function(b){De=b},this.setTransparentSort=function(b){Tt=b},this.getClearColor=function(b){return b.copy(Ae.getClearColor())},this.setClearColor=function(){Ae.setClearColor(...arguments)},this.getClearAlpha=function(){return Ae.getClearAlpha()},this.setClearAlpha=function(){Ae.setClearAlpha(...arguments)},this.clear=function(b=!0,L=!0,W=!0){let O=0;if(b){let H=!1;if(J!==null){let fe=J.texture.format;H=g.has(fe)}if(H){let fe=J.texture.type,Ee=x.has(fe),pe=Ae.getClearColor(),be=Ae.getClearAlpha(),Pe=pe.r,We=pe.g,ct=pe.b;Ee?(S[0]=Pe,S[1]=We,S[2]=ct,S[3]=be,N.clearBufferuiv(N.COLOR,0,S)):(A[0]=Pe,A[1]=We,A[2]=ct,A[3]=be,N.clearBufferiv(N.COLOR,0,A))}else O|=N.COLOR_BUFFER_BIT}L&&(O|=N.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),W&&(O|=N.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),O!==0&&N.clear(O)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(b){b.setRenderer(this),U=b},this.dispose=function(){t.removeEventListener("webglcontextlost",Ze,!1),t.removeEventListener("webglcontextrestored",Ce,!1),t.removeEventListener("webglcontextcreationerror",ve,!1),E!==null&&E.dispose(),Ae.dispose(),de.dispose(),K.dispose(),Xe.dispose(),Be.dispose(),z.dispose(),te.dispose(),F.dispose(),ge.dispose(),ye.dispose(),j.dispose(),ie.dispose(),ie.removeEventListener("sessionstart",qu),ie.removeEventListener("sessionend",Yu),Hi.stop()};function Ze(b){b.preventDefault(),Lr("WebGLRenderer: Context Lost."),I=!0}function Ce(){Lr("WebGLRenderer: Context Restored."),I=!1;let b=Ct.autoReset,L=ue.enabled,W=ue.autoUpdate,O=ue.needsUpdate,H=ue.type;Ve(),Ct.autoReset=b,ue.enabled=L,ue.autoUpdate=W,ue.needsUpdate=O,ue.type=H}function ve(b){Ge("WebGLRenderer: A WebGL context could not be created. Reason: ",b.statusMessage)}function Qe(b){let L=b.target;L.removeEventListener("dispose",Qe),Ut(L)}function Ut(b){zn(b),Be.remove(b)}function zn(b){let L=Be.get(b).programs;L!==void 0&&(L.forEach(function(W){j.releaseProgram(W)}),(b.isShaderMaterial||b.isNodeMaterial)&&j.releaseShaderCache(b))}this.renderBufferDirect=function(b,L,W,O,H,fe){L===null&&(L=rt);let Ee=H.isMesh&&H.matrixWorld.determinantAffine()<0,pe=Kp(b,L,W,O,H);oe.setMaterial(O,Ee);let be=W.index,Pe=1;if(O.wireframe===!0){if(be=F.getWireframeAttribute(W),be===void 0)return;Pe=2}let We=W.drawRange,ct=W.attributes.position,ze=We.start*Pe,ot=(We.start+We.count)*Pe;fe!==null&&(ze=Math.max(ze,fe.start*Pe),ot=Math.min(ot,(fe.start+fe.count)*Pe)),be!==null?(ze=Math.max(ze,0),ot=Math.min(ot,be.count)):ct!=null&&(ze=Math.max(ze,0),ot=Math.min(ot,ct.count));let kt=ot-ze;if(kt<0||kt===1/0)return;ge.setup(H,O,pe,W,be);let St,vt=q;if(be!==null&&(St=M.get(be),vt=ne,vt.setIndex(St)),H.isMesh)O.wireframe===!0?(oe.setLineWidth(O.wireframeLinewidth*ft()),vt.setMode(N.LINES)):vt.setMode(N.TRIANGLES);else if(H.isLine){let Kt=O.linewidth;Kt===void 0&&(Kt=1),oe.setLineWidth(Kt*ft()),H.isLineSegments?vt.setMode(N.LINES):H.isLineLoop?vt.setMode(N.LINE_LOOP):vt.setMode(N.LINE_STRIP)}else H.isPoints?vt.setMode(N.POINTS):H.isSprite&&vt.setMode(N.TRIANGLES);if(H.isBatchedMesh)if(at.get("WEBGL_multi_draw"))vt.renderMultiDraw(H._multiDrawStarts,H._multiDrawCounts,H._multiDrawCount);else{let Kt=H._multiDrawStarts,Re=H._multiDrawCounts,sn=H._multiDrawCount,mt=be?M.get(be).bytesPerElement:1,Vi=Be.get(O).currentProgram.getUniforms();for(let Zt=0;Zt<sn;Zt++)Vi.setValue(N,"_gl_DrawID",Zt),vt.render(Kt[Zt]/mt,Re[Zt])}else if(H.isInstancedMesh)vt.renderInstances(ze,kt,H.count);else if(W.isInstancedBufferGeometry){let Kt=W._maxInstanceCount!==void 0?W._maxInstanceCount:1/0,Re=Math.min(W.instanceCount,Kt);vt.renderInstances(ze,kt,Re)}else vt.render(ze,kt)};function Xu(b,L,W,O){U!==null&&b.isNodeMaterial&&U.setObject(O,b),ae===!0&&Z.setState(b,W,!1),b.transparent===!0&&b.side===Qt&&b.forceSinglePass===!1?(b.side=cn,b.needsUpdate=!0,xr(b,L,O),b.side=Kn,b.needsUpdate=!0,xr(b,L,O),b.side=Qt):xr(b,L,O)}this.compile=function(b,L,W=null){W===null&&(W=b),U!==null&&U.renderStart(b,L,W),v=K.get(W),v.init(L),w.push(v),W.traverseVisible(function(H){H.isLight&&H.layers.test(L.layers)&&(v.pushLight(H),H.castShadow&&v.pushShadow(H))}),b!==W&&b.traverseVisible(function(H){H.isLight&&H.layers.test(L.layers)&&(v.pushLight(H),H.castShadow&&v.pushShadow(H))}),v.setupLights(),U!==null&&U.updateLights(v.state.lightsArray),we=this.localClippingEnabled,ae=Z.init(this.clippingPlanes,we),ae===!0&&Z.setGlobalState(this.clippingPlanes,L),U!==null&&ue.render(v.state.shadowsArray,W,L);let O=new Set;return b.traverse(function(H){if(!(H.isMesh||H.isPoints||H.isLine||H.isSprite))return;let fe=H.material;if(fe)if(Array.isArray(fe))for(let Ee=0;Ee<fe.length;Ee++){let pe=fe[Ee];Xu(pe,W,L,H),O.add(pe)}else Xu(fe,W,L,H),O.add(fe)}),v=w.pop(),U!==null&&U.renderEnd(),O},this.compileAsync=function(b,L,W=null){let O=this.compile(b,L,W);return new Promise(H=>{function fe(){if(O.forEach(function(Ee){let be=Be.get(Ee).currentProgram;(be===void 0||be.isReady())&&O.delete(Ee)}),O.size===0){H(b);return}setTimeout(fe,10)}at.get("KHR_parallel_shader_compile")!==null?fe():setTimeout(fe,10)})};let hc=null;function Yp(b){hc&&hc(b)}function qu(){Hi.stop()}function Yu(){Hi.start()}let Hi=new hp;Hi.setAnimationLoop(Yp),typeof self<"u"&&Hi.setContext(self),this.setAnimationLoop=function(b){hc=b,ie.setAnimationLoop(b),b===null?Hi.stop():Hi.start()},ie.addEventListener("sessionstart",qu),ie.addEventListener("sessionend",Yu),this.render=function(b,L){if(L!==void 0&&L.isCamera!==!0){Ge("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(I===!0)return;U!==null&&U.renderStart(b,L);let W=ie.enabled===!0&&ie.isPresenting===!0,O=E!==null&&(J===null||W)&&E.begin(R,J);if(b.matrixWorldAutoUpdate===!0&&b.updateMatrixWorld(),L.parent===null&&L.matrixWorldAutoUpdate===!0&&L.updateMatrixWorld(),ie.enabled===!0&&ie.isPresenting===!0&&(E===null||E.isCompositing()===!1)&&(ie.cameraAutoUpdate===!0&&ie.updateCamera(L),L=ie.getCamera()),b.isScene===!0&&b.onBeforeRender(R,b,L,J),v=K.get(b,w.length),v.init(L),v.state.textureUnits=Xe.getTextureUnits(),w.push(v),me.multiplyMatrices(L.projectionMatrix,L.matrixWorldInverse),L.isArrayCamera?he.setFromArrayCamera(L):ee.setFromProjectionMatrix(me,wn,L.reversedDepth),we=this.localClippingEnabled,ae=Z.init(this.clippingPlanes,we),T=de.get(b,m.length),T.init(),m.push(T),this.info.render.frame++,ie.enabled===!0&&ie.isPresenting===!0){let Ee=R.xr.getDepthSensingMesh();Ee!==null&&uc(Ee,L,-1/0,R.sortObjects)}uc(b,L,0,R.sortObjects),T.finish(),U!==null&&U.updateLights(v.state.lightsArray),R.sortObjects===!0&&T.sort(De,Tt),lt=ie.enabled===!1||ie.isPresenting===!1||ie.hasDepthSensing()===!1,lt&&Ae.addToRenderList(T,b),this.info.autoReset===!0&&this.info.reset(),ae===!0&&Z.beginShadows();let H=v.state.shadowsArray;if(ue.render(H,b,L),ae===!0&&Z.endShadows(),(O&&E.hasRenderPass())===!1){let Ee=T.opaque,pe=T.transmissive;if(v.setupLights(),L.isArrayCamera){let be=L.cameras;if(pe.length>0)for(let Pe=0,We=be.length;Pe<We;Pe++){let ct=be[Pe];Ku(Ee,pe,b,ct)}lt&&Ae.render(b);for(let Pe=0,We=be.length;Pe<We;Pe++){let ct=be[Pe];$u(T,b,ct,ct.viewport)}}else pe.length>0&&Ku(Ee,pe,b,L),lt&&Ae.render(b),$u(T,b,L)}J!==null&&B===0&&(Xe.updateMultisampleRenderTarget(J),Xe.updateRenderTargetMipmap(J)),O&&E.end(R),b.isScene===!0&&b.onAfterRender(R,b,L),ge.resetDefaultState(),X=-1,Q=null,w.pop(),w.length>0?(v=w[w.length-1],Xe.setTextureUnits(v.state.textureUnits),ae===!0&&Z.setGlobalState(R.clippingPlanes,v.state.camera)):v=null,m.pop(),m.length>0?T=m[m.length-1]:T=null,U!==null&&U.renderEnd()};function uc(b,L,W,O){if(b.visible===!1)return;if(b.layers.test(L.layers)){if(b.isGroup)W=b.renderOrder;else if(b.isLOD)b.autoUpdate===!0&&b.update(L);else if(b.isLight)v.pushLight(b),b.castShadow&&v.pushShadow(b);else if(b.isSprite){let Ee=L.isArrayCamera?he:ee;if(!b.frustumCulled||b.intersectsFrustum(Ee)){O&&Ie.setFromMatrixPosition(b.matrixWorld).applyMatrix4(me);let pe=te.update(b),be=b.material;be.visible&&T.push(b,pe,be,W,Ie.z,null,L)}}else if(b.isMesh||b.isLine||b.isPoints){let Ee=L.isArrayCamera?he:ee;if(!b.frustumCulled||b.intersectsFrustum(Ee)){let pe=te.update(b),be=b.material;if(O&&(b.boundingSphere!==void 0?(b.boundingSphere===null&&b.computeBoundingSphere(),Ie.copy(b.boundingSphere.center)):(pe.boundingSphere===null&&pe.computeBoundingSphere(),Ie.copy(pe.boundingSphere.center)),Ie.applyMatrix4(b.matrixWorld).applyMatrix4(me)),Array.isArray(be)){let Pe=pe.groups;for(let We=0,ct=Pe.length;We<ct;We++){let ze=Pe[We],ot=be[ze.materialIndex];ot&&ot.visible&&T.push(b,pe,ot,W,Ie.z,ze,L)}}else be.visible&&T.push(b,pe,be,W,Ie.z,null,L)}}}let fe=b.children;for(let Ee=0,pe=fe.length;Ee<pe;Ee++)uc(fe[Ee],L,W,O)}function $u(b,L,W,O){let{opaque:H,transmissive:fe,transparent:Ee}=b;v.setupLightsView(W),ae===!0&&Z.setGlobalState(R.clippingPlanes,W),O&&oe.viewport(ce.copy(O)),H.length>0&&Ua(H,L,W),fe.length>0&&Ua(fe,L,W),Ee.length>0&&Ua(Ee,L,W),oe.buffers.depth.setTest(!0),oe.buffers.depth.setMask(!0),oe.buffers.color.setMask(!0),oe.setPolygonOffset(!1)}function Ku(b,L,W,O){if((W.isScene===!0?W.overrideMaterial:null)!==null)return;if(v.state.transmissionRenderTarget[O.id]===void 0){let ze=at.has("EXT_color_buffer_half_float")||at.has("EXT_color_buffer_float");v.state.transmissionRenderTarget[O.id]=new gn(1,1,{generateMipmaps:!0,type:ze?Un:dn,minFilter:Zn,samples:Math.max(4,yt.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:it.workingColorSpace})}let fe=v.state.transmissionRenderTarget[O.id],Ee=O.viewport||ce;fe.setSize(Ee.z*R.transmissionResolutionScale,Ee.w*R.transmissionResolutionScale);let pe=R.getRenderTarget(),be=R.getActiveCubeFace(),Pe=R.getActiveMipmapLevel();R.setRenderTarget(fe),R.getClearColor($),xe=R.getClearAlpha(),xe<1&&R.setClearColor(16777215,.5),R.clear(),lt&&Ae.render(W);let We=R.toneMapping;R.toneMapping=An;let ct=O.viewport;if(O.viewport!==void 0&&(O.viewport=void 0),v.setupLightsView(O),ae===!0&&Z.setGlobalState(R.clippingPlanes,O),Ua(b,W,O),Xe.updateMultisampleRenderTarget(fe),Xe.updateRenderTargetMipmap(fe),at.has("WEBGL_multisampled_render_to_texture")===!1){let ze=!1;for(let ot=0,kt=L.length;ot<kt;ot++){let St=L[ot],{object:vt,geometry:Kt,material:Re,group:sn}=St;if(Re.side===Qt&&vt.layers.test(O.layers)){let mt=Re.side;Re.side=cn,Re.needsUpdate=!0,Zu(vt,W,O,Kt,Re,sn),Re.side=mt,Re.needsUpdate=!0,ze=!0}}ze===!0&&(Xe.updateMultisampleRenderTarget(fe),Xe.updateRenderTargetMipmap(fe))}R.setRenderTarget(pe,be,Pe),R.setClearColor($,xe),ct!==void 0&&(O.viewport=ct),R.toneMapping=We}function Ua(b,L,W){let O=L.isScene===!0?L.overrideMaterial:null;for(let H=0,fe=b.length;H<fe;H++){let Ee=b[H],{object:pe,geometry:be,group:Pe}=Ee,We=Ee.material;We.allowOverride===!0&&O!==null&&(We=O),pe.layers.test(W.layers)&&Zu(pe,L,W,be,We,Pe)}}function Zu(b,L,W,O,H,fe){U!==null&&H.isNodeMaterial&&U.setObject(b,H),b.onBeforeRender(R,L,W,O,H,fe),b.modelViewMatrix.multiplyMatrices(W.matrixWorldInverse,b.matrixWorld),b.normalMatrix.getNormalMatrix(b.modelViewMatrix),H.onBeforeRender(R,L,W,O,b,fe),H.transparent===!0&&H.side===Qt&&H.forceSinglePass===!1?(H.side=cn,H.needsUpdate=!0,R.renderBufferDirect(W,L,O,H,b,fe),H.side=Kn,H.needsUpdate=!0,R.renderBufferDirect(W,L,O,H,b,fe),H.side=Qt):R.renderBufferDirect(W,L,O,H,b,fe),b.onAfterRender(R,L,W,O,H,fe)}function Ju(b){let L=0;for(let W of b)W.texture!==null&&L++;return L}function xr(b,L,W){L.isScene!==!0&&(L=rt);let O=Be.get(b),H=v.state.lights,fe=v.state.shadowsArray,Ee=H.state.version,pe=j.getParameters(b,H.state,fe,L,W,v.state.lightProbeGridArray),be=j.getProgramCacheKey(pe),Pe=O.programs;O.environment=b.isMeshStandardMaterial||b.isMeshLambertMaterial||b.isMeshPhongMaterial?L.environment:null,O.fog=L.fog;let We=b.isMeshStandardMaterial||b.isMeshLambertMaterial&&!b.envMap||b.isMeshPhongMaterial&&!b.envMap;O.envMap=z.get(b.envMap||O.environment,We),O.envMapRotation=O.environment!==null&&b.envMap===null?L.environmentRotation:b.envMapRotation,Pe===void 0&&(b.addEventListener("dispose",Qe),Pe=new Map,O.programs=Pe,O.programVariants=new Map);let ct=Pe.get(be);if(ct!==void 0){if(O.currentProgram===ct&&O.lightsStateVersion===Ee)return Qu(b,pe),ct}else pe.uniforms=j.getUniforms(b),U!==null&&b.isNodeMaterial&&U.build(b,W,pe),b.onBeforeCompile(pe,R),ct=j.acquireProgram(pe,be),Pe.set(be,ct),O.uniforms=pe.uniforms;let ze=O.uniforms;return(!b.isShaderMaterial&&!b.isRawShaderMaterial||b.clipping===!0)&&(ze.clippingPlanes=Z.uniform),Qu(b,pe),O.needsLights=Jp(b),O.lightsStateVersion=Ee,O.needsLights&&(ze.ambientLightColor.value=H.state.ambient,ze.sunLights.value=H.state.sun,ze.sunLightShadows.value=H.state.sunShadow,ze.directionalLights.value=H.state.directional,ze.directionalLightShadows.value=H.state.directionalShadow,ze.spotLights.value=H.state.spot,ze.spotLightShadows.value=H.state.spotShadow,ze.rectAreaLights.value=H.state.rectArea,ze.ltc_1.value=H.state.rectAreaLTC1,ze.ltc_2.value=H.state.rectAreaLTC2,ze.pointLights.value=H.state.point,ze.pointLightShadows.value=H.state.pointShadow,ze.hemisphereLights.value=H.state.hemi,ze.sunShadowMatrix.value=H.state.sunShadowMatrix,ze.sunShadowCascade.value=H.state.sunShadowCascade,ze.directionalShadowMatrix.value=H.state.directionalShadowMatrix,ze.spotLightMatrix.value=H.state.spotLightMatrix,ze.spotLightMap.value=H.state.spotLightMap,ze.pointShadowMatrix.value=H.state.pointShadowMatrix),O.numLightProbeGrids=Ju(v.state.lightProbeGridArray),O.currentProgram=ct,O.uniformsList=null,ct}function $p(b,L,W,O,H){let fe=Be.get(b),Ee=fe.currentProgram.id+","+O+","+H,pe=fe.programVariants.get(Ee);return pe===void 0?(pe=xr(b,L,W),fe.programVariants.set(Ee,pe)):(fe.currentProgram=pe,fe.uniformsList=null,fe.outputColorSpace=O,fe.toneMapping=H),pe}function ju(b){if(b.uniformsList===null){let L=b.currentProgram.getUniforms();b.uniformsList=nr.seqWithValue(L.seq,b.uniforms)}return b.uniformsList}function Qu(b,L){let W=Be.get(b);W.outputColorSpace=L.outputColorSpace,W.batching=L.batching,W.batchingColor=L.batchingColor,W.instancing=L.instancing,W.instancingColor=L.instancingColor,W.instancingMorph=L.instancingMorph,W.skinning=L.skinning,W.morphTargets=L.morphTargets,W.morphNormals=L.morphNormals,W.morphColors=L.morphColors,W.morphTargetsCount=L.morphTargetsCount,W.numClippingPlanes=L.numClippingPlanes,W.numIntersection=L.numClipIntersection,W.vertexAlphas=L.vertexAlphas,W.vertexTangents=L.vertexTangents,W.toneMapping=L.toneMapping}function Kp(b,L,W,O,H){L.isScene!==!0&&(L=rt),Xe.resetTextureUnits();let fe=L.fog,Ee=O.isMeshStandardMaterial||O.isMeshLambertMaterial||O.isMeshPhongMaterial?L.environment:null,pe=J===null?R.outputColorSpace:J.isXRRenderTarget===!0?J.texture.colorSpace:it.workingColorSpace,be=O.isMeshStandardMaterial||O.isMeshLambertMaterial&&!O.envMap||O.isMeshPhongMaterial&&!O.envMap,Pe=z.get(O.envMap||Ee,be),We=O.vertexColors===!0&&!!W.attributes.color&&W.attributes.color.itemSize===4,ct=!!W.attributes.tangent&&(!!O.normalMap||O.anisotropy>0),ze=!!W.morphAttributes.position,ot=!!W.morphAttributes.normal,kt=!!W.morphAttributes.color,St=An;O.toneMapped&&(J===null||J.isXRRenderTarget===!0)&&(St=R.toneMapping);let vt=W.morphAttributes.position||W.morphAttributes.normal||W.morphAttributes.color,Kt=vt!==void 0?vt.length:0,Re=Be.get(O),sn=v.state.lights;if(ae===!0&&(we===!0||b!==Q)){let At=b===Q&&O.id===X;Z.setState(O,b,At)}let mt=!1,Vi=!1;O.version===Re.__version?Re.needsLights&&Re.lightsStateVersion!==sn.state.version||H.isBatchedMesh&&Re.batching===!1||!H.isBatchedMesh&&Re.batching===!0||H.isBatchedMesh&&Re.batchingColor===!0&&H._colorsTexture===null||H.isBatchedMesh&&Re.batchingColor===!1&&H._colorsTexture!==null||H.isInstancedMesh&&Re.instancing===!1||!H.isInstancedMesh&&Re.instancing===!0||H.isSkinnedMesh&&Re.skinning===!1||!H.isSkinnedMesh&&Re.skinning===!0||H.isInstancedMesh&&Re.instancingColor===!0&&H.instanceColor===null||H.isInstancedMesh&&Re.instancingColor===!1&&H.instanceColor!==null||H.isInstancedMesh&&Re.instancingMorph===!0&&H.morphTexture===null||H.isInstancedMesh&&Re.instancingMorph===!1&&H.morphTexture!==null||Re.envMap!==Pe||O.fog===!0&&Re.fog!==fe||Re.numClippingPlanes!==void 0&&(Re.numClippingPlanes!==Z.numPlanes||Re.numIntersection!==Z.numIntersection)||Re.vertexAlphas!==We||Re.vertexTangents!==ct||Re.morphTargets!==ze||Re.morphNormals!==ot||Re.morphColors!==kt||Re.morphTargetsCount!==Kt||Re.numLightProbeGrids!==Ju(v.state.lightProbeGridArray)?mt=!0:(Re.outputColorSpace!==pe||Re.toneMapping!==St)&&(Vi=!0):(mt=!0,Re.__version=O.version);let Zt=Re.currentProgram;(mt===!0||Vi===!0)&&(Zt=Vi===!0?$p(O,L,H,pe,St):xr(O,L,H),U&&O.isNodeMaterial&&U.onUpdateProgram(O,Zt,Re));let Fa=!1,Ti=!1,Wi=!1,ut=Zt.getUniforms(),Xt=Re.uniforms;if(oe.useProgram(Zt.program)&&(Fa=!0,Ti=!0,Wi=!0),O.id!==X&&(X=O.id,Ti=!0),Fa||Q!==b){oe.buffers.depth.getReversed()&&b.reversedDepth!==!0&&(b._reversedDepth=!0,b.updateProjectionMatrix()),ut.setValue(N,"projectionMatrix",b.projectionMatrix),ut.setValue(N,"viewMatrix",b.matrixWorldInverse);let Ot=ut.map.cameraPosition;Ot!==void 0&&Ot.setValue(N,$e.setFromMatrixPosition(b.matrixWorld)),yt.logarithmicDepthBuffer&&ut.setValue(N,"logDepthBufFC",2/(Math.log(b.far+1)/Math.LN2)),(O.isMeshPhongMaterial||O.isMeshToonMaterial||O.isMeshLambertMaterial||O.isMeshBasicMaterial||O.isMeshStandardMaterial||O.isShaderMaterial)&&ut.setValue(N,"isOrthographic",b.isOrthographicCamera===!0),Q!==b&&(Q=b,Ti=!0,Wi=!0)}if(Re.needsLights&&(sn.state.sunShadowMap.length>0&&ut.setValue(N,"sunShadowMap",sn.state.sunShadowMap,Xe),sn.state.directionalShadowMap.length>0&&ut.setValue(N,"directionalShadowMap",sn.state.directionalShadowMap,Xe),sn.state.spotShadowMap.length>0&&ut.setValue(N,"spotShadowMap",sn.state.spotShadowMap,Xe),sn.state.pointShadowMap.length>0&&ut.setValue(N,"pointShadowMap",sn.state.pointShadowMap,Xe)),H.isSkinnedMesh){ut.setOptional(N,H,"bindMatrix"),ut.setOptional(N,H,"bindMatrixInverse");let At=H.skeleton;At&&(At.boneTexture===null&&At.computeBoneTexture(),ut.setValue(N,"boneTexture",At.boneTexture,Xe))}H.isBatchedMesh&&(ut.setOptional(N,H,"batchingTexture"),ut.setValue(N,"batchingTexture",H._matricesTexture,Xe),ut.setOptional(N,H,"batchingIdTexture"),ut.setValue(N,"batchingIdTexture",H._indirectTexture,Xe),ut.setOptional(N,H,"batchingColorTexture"),H._colorsTexture!==null&&ut.setValue(N,"batchingColorTexture",H._colorsTexture,Xe));let Cn=W.morphAttributes;if((Cn.position!==void 0||Cn.normal!==void 0||Cn.color!==void 0)&&C.update(H,W,Zt),(Ti||Re.receiveShadow!==H.receiveShadow)&&(Re.receiveShadow=H.receiveShadow,ut.setValue(N,"receiveShadow",H.receiveShadow)),(O.isMeshStandardMaterial||O.isMeshLambertMaterial||O.isMeshPhongMaterial)&&O.envMap===null&&L.environment!==null&&(Xt.envMapIntensity.value=L.environmentIntensity),Xt.dfgLUT!==void 0&&(Xt.dfgLUT.value=m2()),Ti){if(ut.setValue(N,"toneMappingExposure",R.toneMappingExposure),Re.needsLights&&Zp(Xt,Wi),fe&&O.fog===!0&&le.refreshFogUniforms(Xt,fe),le.refreshMaterialUniforms(Xt,O,_e,Ne,v.state.transmissionRenderTarget[b.id]),Re.needsLights&&Re.numLightProbeGrids>0){let At=_,Ot=0;for(let On of v.state.lightProbeGridArray)On.texture!==null&&(At.textures[Ot]=On.texture,At.min[Ot]=On.boundingBox.min,At.max[Ot]=On.boundingBox.max,At.resolution[Ot]=On.resolution,At.intensity[Ot]=On.intensity,Ot++);for(let On in At)At[On].length=Ot;Xt.probesSH.value=At.textures,Xt.probesMin.value=At.min,Xt.probesMax.value=At.max,Xt.probesResolution.value=At.resolution,Xt.probesIntensity.value=At.intensity}nr.upload(N,ju(Re),Xt,Xe)}if(O.isShaderMaterial&&O.uniformsNeedUpdate===!0&&(nr.upload(N,ju(Re),Xt,Xe),O.uniformsNeedUpdate=!1),O.isSpriteMaterial&&ut.setValue(N,"center",H.center),ut.setValue(N,"modelViewMatrix",H.modelViewMatrix),ut.setValue(N,"normalMatrix",H.normalMatrix),ut.setValue(N,"modelMatrix",H.matrixWorld),O.uniformsGroups!==void 0){let At=O.uniformsGroups;for(let Ot=0,On=At.length;Ot<On;Ot++){let td=At[Ot];ye.update(td,Zt),ye.bind(td,Zt)}}return Zt}function Zp(b,L){b.ambientLightColor.needsUpdate=L,b.sunLights.needsUpdate=L,b.sunLightShadows.needsUpdate=L,b.directionalLights.needsUpdate=L,b.directionalLightShadows.needsUpdate=L,b.pointLights.needsUpdate=L,b.pointLightShadows.needsUpdate=L,b.spotLights.needsUpdate=L,b.spotLightShadows.needsUpdate=L,b.rectAreaLights.needsUpdate=L,b.hemisphereLights.needsUpdate=L}function Jp(b){return b.isMeshLambertMaterial||b.isMeshToonMaterial||b.isMeshPhongMaterial||b.isMeshStandardMaterial||b.isShadowMaterial||b.isShaderMaterial&&b.lights===!0}this.getActiveCubeFace=function(){return Y},this.getActiveMipmapLevel=function(){return B},this.getRenderTarget=function(){return J},this.setRenderTargetTextures=function(b,L,W){let O=Be.get(b);O.__autoAllocateDepthBuffer=b.resolveDepthBuffer===!1,O.__autoAllocateDepthBuffer===!1&&(O.__useRenderToTexture=!1),Be.get(b.texture).__webglTexture=L,Be.get(b.depthTexture).__webglTexture=O.__autoAllocateDepthBuffer?void 0:W,O.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(b,L){let W=Be.get(b);W.__webglFramebuffer=L,W.__useDefaultFramebuffer=L===void 0},this.setRenderTarget=function(b,L=0,W=0){J=b,Y=L,B=W;let O=null,H=!1,fe=!1;if(b){let pe=Be.get(b);if(pe.__useDefaultFramebuffer!==void 0){oe.bindFramebuffer(N.FRAMEBUFFER,pe.__webglFramebuffer),ce.copy(b.viewport),Me.copy(b.scissor),Ye=b.scissorTest,oe.viewport(ce),oe.scissor(Me),oe.setScissorTest(Ye),X=-1;return}else if(pe.__webglFramebuffer===void 0)Xe.setupRenderTarget(b);else if(pe.__hasExternalTextures)Xe.rebindTextures(b,Be.get(b.texture).__webglTexture,Be.get(b.depthTexture).__webglTexture);else if(b.depthBuffer){let We=b.depthTexture;if(pe.__boundDepthTexture!==We){if(We!==null&&Be.has(We)&&(b.width!==We.image.width||b.height!==We.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Xe.setupDepthRenderbuffer(b)}}let be=b.texture;(be.isData3DTexture||be.isDataArrayTexture||be.isCompressedArrayTexture)&&(fe=!0);let Pe=Be.get(b).__webglFramebuffer;b.isWebGLCubeRenderTarget?(Array.isArray(Pe[L])?O=Pe[L][W]:O=Pe[L],H=!0):b.samples>0&&Xe.useMultisampledRTT(b)===!1?O=Be.get(b).__webglMultisampledFramebuffer:Array.isArray(Pe)?O=Pe[W]:O=Pe,ce.copy(b.viewport),Me.copy(b.scissor),Ye=b.scissorTest}else ce.copy(Oe).multiplyScalar(_e).round(),Me.copy(nt).multiplyScalar(_e).round(),Ye=ht;if(W!==0&&(O=P),oe.bindFramebuffer(N.FRAMEBUFFER,O)&&oe.drawBuffers(b,O),oe.viewport(ce),oe.scissor(Me),oe.setScissorTest(Ye),H){let pe=Be.get(b.texture);N.framebufferTexture2D(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_CUBE_MAP_POSITIVE_X+L,pe.__webglTexture,W)}else if(fe){let pe=L;for(let be=0;be<b.textures.length;be++){let Pe=Be.get(b.textures[be]);N.framebufferTextureLayer(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0+be,Pe.__webglTexture,W,pe)}}else if(b!==null&&W!==0){let pe=Be.get(b.texture);N.framebufferTexture2D(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,pe.__webglTexture,W)}X=-1};function ed(b){let L=Be.get(b);return(L.__readFormat!==b.format||L.__readType!==b.type)&&(L.__readFormat=b.format,L.__readType=b.type,L.__formatReadable=yt.textureFormatReadable(b.format),L.__typeReadable=yt.textureTypeReadable(b.type)),L}this.readRenderTargetPixels=function(b,L,W,O,H,fe,Ee,pe=0){if(!(b&&b.isWebGLRenderTarget)){Ge("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let be=Be.get(b).__webglFramebuffer;if(b.isWebGLCubeRenderTarget&&Ee!==void 0&&(be=be[Ee]),Array.isArray(be)&&(be=be[0]),be){let Pe=oe.getBoundFramebuffer(N.READ_FRAMEBUFFER);oe.bindFramebuffer(N.READ_FRAMEBUFFER,be);try{let We=b.textures[pe],ct=We.format,ze=We.type;b.textures.length>1&&N.readBuffer(N.COLOR_ATTACHMENT0+pe);let ot=ed(We);if(ot.__formatReadable===!1){Ge("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(ot.__typeReadable===!1){Ge("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}L>=0&&L<=b.width-O&&W>=0&&W<=b.height-H&&N.readPixels(L,W,O,H,se.convert(ct),se.convert(ze),fe)}finally{oe.bindFramebuffer(N.READ_FRAMEBUFFER,Pe)}}},this.readRenderTargetPixelsAsync=async function(b,L,W,O,H,fe,Ee,pe=0){if(!(b&&b.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let be=Be.get(b).__webglFramebuffer;if(b.isWebGLCubeRenderTarget&&Ee!==void 0&&(be=be[Ee]),Array.isArray(be)&&(be=be[0]),be)if(L>=0&&L<=b.width-O&&W>=0&&W<=b.height-H){let Pe=oe.getBoundFramebuffer(N.READ_FRAMEBUFFER);oe.bindFramebuffer(N.READ_FRAMEBUFFER,be);let We=b.textures[pe],ct=We.format,ze=We.type;b.textures.length>1&&N.readBuffer(N.COLOR_ATTACHMENT0+pe);let ot=ed(We);if(ot.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(ot.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let kt=N.createBuffer();N.bindBuffer(N.PIXEL_PACK_BUFFER,kt),N.bufferData(N.PIXEL_PACK_BUFFER,fe.byteLength,N.STREAM_READ),N.readPixels(L,W,O,H,se.convert(ct),se.convert(ze),0),N.bindBuffer(N.PIXEL_PACK_BUFFER,null),oe.bindFramebuffer(N.READ_FRAMEBUFFER,Pe);let St=N.fenceSync(N.SYNC_GPU_COMMANDS_COMPLETE,0);return N.flush(),await Pf(N,St,4),N.bindBuffer(N.PIXEL_PACK_BUFFER,kt),N.getBufferSubData(N.PIXEL_PACK_BUFFER,0,fe),N.bindBuffer(N.PIXEL_PACK_BUFFER,null),N.deleteBuffer(kt),N.deleteSync(St),fe}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(b,L=null,W=0){let O=Math.pow(2,-W),H=Math.floor(b.image.width*O),fe=Math.floor(b.image.height*O),Ee=L!==null?L.x:0,pe=L!==null?L.y:0;Xe.setTexture2D(b,0),oe.activeTexture(N.TEXTURE0),N.copyTexSubImage2D(N.TEXTURE_2D,W,0,0,Ee,pe,H,fe),oe.unbindTexture()},this.copyTextureToTexture=function(b,L,W=null,O=null,H=0,fe=0){let Ee,pe,be,Pe,We,ct,ze,ot,kt,St=b.isCompressedTexture?b.mipmaps[fe]:b.image;if(W!==null)Ee=W.max.x-W.min.x,pe=W.max.y-W.min.y,be=W.isBox3?W.max.z-W.min.z:1,Pe=W.min.x,We=W.min.y,ct=W.isBox3?W.min.z:0;else{let ut=Math.pow(2,-H);Ee=Math.floor(b.width*ut),pe=Math.floor(b.height*ut),b.isDataArrayTexture?be=St.depth:b.isData3DTexture?be=Math.floor(St.depth*ut):be=1,Pe=0,We=0,ct=0}O!==null?(ze=O.x,ot=O.y,kt=O.z):(ze=0,ot=0,kt=0);let vt=se.convert(L.format),Kt=se.convert(L.type),Re;L.isData3DTexture?(Xe.setTexture3D(L,0),Re=N.TEXTURE_3D):L.isDataArrayTexture||L.isCompressedArrayTexture?(Xe.setTexture2DArray(L,0),Re=N.TEXTURE_2D_ARRAY):(Xe.setTexture2D(L,0),Re=N.TEXTURE_2D),oe.activeTexture(N.TEXTURE0),oe.pixelStorei(N.UNPACK_FLIP_Y_WEBGL,L.flipY),oe.pixelStorei(N.UNPACK_PREMULTIPLY_ALPHA_WEBGL,L.premultiplyAlpha),oe.pixelStorei(N.UNPACK_ALIGNMENT,L.unpackAlignment);let sn=oe.getParameter(N.UNPACK_ROW_LENGTH),mt=oe.getParameter(N.UNPACK_IMAGE_HEIGHT),Vi=oe.getParameter(N.UNPACK_SKIP_PIXELS),Zt=oe.getParameter(N.UNPACK_SKIP_ROWS),Fa=oe.getParameter(N.UNPACK_SKIP_IMAGES);oe.pixelStorei(N.UNPACK_ROW_LENGTH,St.width),oe.pixelStorei(N.UNPACK_IMAGE_HEIGHT,St.height),oe.pixelStorei(N.UNPACK_SKIP_PIXELS,Pe),oe.pixelStorei(N.UNPACK_SKIP_ROWS,We),oe.pixelStorei(N.UNPACK_SKIP_IMAGES,ct);let Ti=b.isDataArrayTexture||b.isData3DTexture,Wi=L.isDataArrayTexture||L.isData3DTexture;if(b.isDepthTexture){let ut=Be.get(b),Xt=Be.get(L),Cn=Be.get(ut.__renderTarget),At=Be.get(Xt.__renderTarget);oe.bindFramebuffer(N.READ_FRAMEBUFFER,Cn.__webglFramebuffer),oe.bindFramebuffer(N.DRAW_FRAMEBUFFER,At.__webglFramebuffer);for(let Ot=0;Ot<be;Ot++)Ti&&(N.framebufferTextureLayer(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,Be.get(b).__webglTexture,H,ct+Ot),N.framebufferTextureLayer(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,Be.get(L).__webglTexture,fe,kt+Ot)),N.blitFramebuffer(Pe,We,Pe+Ee,We+pe,ze,ot,ze+Ee,ot+pe,N.DEPTH_BUFFER_BIT,N.NEAREST);oe.bindFramebuffer(N.READ_FRAMEBUFFER,null),oe.bindFramebuffer(N.DRAW_FRAMEBUFFER,null)}else if(H!==0||b.isRenderTargetTexture||Be.has(b)){let ut=Be.get(b),Xt=Be.get(L);oe.bindFramebuffer(N.READ_FRAMEBUFFER,G),oe.bindFramebuffer(N.DRAW_FRAMEBUFFER,V);for(let Cn=0;Cn<be;Cn++)Ti?N.framebufferTextureLayer(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,ut.__webglTexture,H,ct+Cn):N.framebufferTexture2D(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,ut.__webglTexture,H),Wi?N.framebufferTextureLayer(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,Xt.__webglTexture,fe,kt+Cn):N.framebufferTexture2D(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,Xt.__webglTexture,fe),H!==0?N.blitFramebuffer(Pe,We,Pe+Ee,We+pe,ze,ot,ze+Ee,ot+pe,N.COLOR_BUFFER_BIT,N.NEAREST):Wi?N.copyTexSubImage3D(Re,fe,ze,ot,kt+Cn,Pe,We,Ee,pe):N.copyTexSubImage2D(Re,fe,ze,ot,Pe,We,Ee,pe);oe.bindFramebuffer(N.READ_FRAMEBUFFER,null),oe.bindFramebuffer(N.DRAW_FRAMEBUFFER,null)}else Wi?b.isDataTexture||b.isData3DTexture?N.texSubImage3D(Re,fe,ze,ot,kt,Ee,pe,be,vt,Kt,St.data):L.isCompressedArrayTexture?N.compressedTexSubImage3D(Re,fe,ze,ot,kt,St.width,St.height,be,vt,St.data):N.texSubImage3D(Re,fe,ze,ot,kt,Ee,pe,be,vt,Kt,St):b.isDataTexture?N.texSubImage2D(N.TEXTURE_2D,fe,ze,ot,Ee,pe,vt,Kt,St.data):b.isCompressedTexture?N.compressedTexSubImage2D(N.TEXTURE_2D,fe,ze,ot,St.width,St.height,vt,St.data):N.texSubImage2D(N.TEXTURE_2D,fe,ze,ot,Ee,pe,vt,Kt,St);oe.pixelStorei(N.UNPACK_ROW_LENGTH,sn),oe.pixelStorei(N.UNPACK_IMAGE_HEIGHT,mt),oe.pixelStorei(N.UNPACK_SKIP_PIXELS,Vi),oe.pixelStorei(N.UNPACK_SKIP_ROWS,Zt),oe.pixelStorei(N.UNPACK_SKIP_IMAGES,Fa),fe===0&&L.generateMipmaps===!0&&L.mipmapsAutoUpdate===!0&&N.generateMipmap(Re),oe.unbindTexture()},this.initRenderTarget=function(b){Be.get(b).__webglFramebuffer===void 0&&Xe.setupRenderTarget(b)},this.initTexture=function(b){b.isCubeTexture?Xe.setTextureCube(b,0):b.isData3DTexture?Xe.setTexture3D(b,0):b.isDataArrayTexture||b.isCompressedArrayTexture?Xe.setTexture2DArray(b,0):Xe.setTexture2D(b,0),oe.unbindTexture()},this.resetState=function(){Y=0,B=0,J=null,oe.reset(),ge.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return wn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=it._getDrawingBufferColorSpace(e),t.unpackColorSpace=it._getUnpackColorSpace()}};function Sp(i,e=!1){let t=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},a={},o=i[0].morphTargetsRelative,l=new Pt;l.morphTargetsRelative=o;let c=0;for(let h=0;h<i.length;++h){let u=i[h],d=0,f=0;if(t!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let p in u.attributes){if(!n.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+p+'" attribute exists among all geometries, or in none of them.'),null;r[p]===void 0&&(r[p]=[]),r[p].push(u.attributes[p]),d++}if(d!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(o!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let p in u.morphAttributes){if(!s.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;if(u.morphAttributes[p].length!==i[0].morphAttributes[p].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have the same number of morph targets for the "'+p+'" morph attribute.'),null;a[p]===void 0&&(a[p]=[]),a[p].push(u.morphAttributes[p]),f++}if(f!==s.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of morph attributes."),null;if(e){let p;if(t)p=u.index.count;else if(u.attributes.position!==void 0)p=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,p,h),c+=p}}if(t){let h=0,u=[];for(let d=0;d<i.length;++d){let f=i[d].index;for(let p=0;p<f.count;++p)u.push(f.getX(p)+h);h+=i[d].attributes.position.count}l.setIndex(u)}for(let h in r){let u=Mp(r[h]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;l.setAttribute(h,u)}for(let h in a){let u=a[h][0].length;if(u!==0){l.morphAttributes=l.morphAttributes||{},l.morphAttributes[h]=[];for(let d=0;d<u;++d){let f=[];for(let y=0;y<a[h].length;++y)f.push(a[h][y][d]);let p=Mp(f);if(!p)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;l.morphAttributes[h].push(p)}}}return l}function Mp(i){let e,t,n,s=-1,r=0;for(let c=0;c<i.length;++c){let h=i[c];if(e===void 0&&(e=h.array.constructor),e!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=h.itemSize),t!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;let u=h.isInterleavedBufferAttribute?en:h.gpuType;if(s===-1&&(s=u),s!==u)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*t}let a=new e(r),o=new Nt(a,t,n),l=0;for(let c=0;c<i.length;++c){let h=i[c];if(h.isInterleavedBufferAttribute){let u=l/t;for(let d=0,f=h.count;d<f;d++)for(let p=0;p<t;p++){let y=h.getComponent(d,p);o.setComponent(d+u,p,y)}}else a.set(h.array,l);l+=h.count*t}return s!==void 0&&(o.gpuType=s),o}var x2=new Float64Array(1),Gy=new Int32Array(x2.buffer);function Qh(i,e){if(e===bh)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),i;if(e===tr||e===Ma){let t=i.getIndex();if(t===null){let r=[],a=i.getAttribute("position");if(a!==void 0){for(let o=0;o<a.count;o++)r.push(o);i.setIndex(r),t=i.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),i}let n=t.count-2,s=[];if(e===tr)for(let r=1;r<=n;r++)s.push(t.getX(0)),s.push(t.getX(r)),s.push(t.getX(r+1));else for(let r=0;r<n;r++)r%2===0?(s.push(t.getX(r)),s.push(t.getX(r+1)),s.push(t.getX(r+2))):(s.push(t.getX(r+2)),s.push(t.getX(r+1)),s.push(t.getX(r)));return s.length/3!==n&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles."),i.setIndex(s),i.clearGroups(),i}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",e),i}function bp(i){let e=new Map,t=new Map,n=i.clone();return wp(i,n,function(s,r){e.set(r,s),t.set(s,r)}),n.traverse(function(s){if(!s.isSkinnedMesh)return;let r=s,a=e.get(s),o=a.skeleton.bones;r.skeleton=a.skeleton.clone(),r.bindMatrix.copy(a.bindMatrix),r.skeleton.bones=o.map(function(l){return t.get(l)}),r.bind(r.skeleton,r.bindMatrix)}),n}function wp(i,e,t){t(i,e);for(let n=0;n<i.children.length;n++)wp(i.children[n],e.children[n],t)}var Yl=class extends $n{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(t){return new au(t)}),this.register(function(t){return new ou(t)}),this.register(function(t){return new lu(t)}),this.register(function(t){return new xu(t)}),this.register(function(t){return new _u(t)}),this.register(function(t){return new yu(t)}),this.register(function(t){return new hu(t)}),this.register(function(t){return new uu(t)}),this.register(function(t){return new du(t)}),this.register(function(t){return new fu(t)}),this.register(function(t){return new ru(t)}),this.register(function(t){return new pu(t)}),this.register(function(t){return new cu(t)}),this.register(function(t){return new gu(t)}),this.register(function(t){return new mu(t)}),this.register(function(t){return new iu(t)}),this.register(function(t){return new $l(t,st.EXT_MESHOPT_COMPRESSION)}),this.register(function(t){return new $l(t,st.KHR_MESHOPT_COMPRESSION)}),this.register(function(t){return new vu(t)})}load(e,t,n,s){let r=this,a;if(this.resourcePath!=="")a=this.resourcePath;else if(this.path!==""){let c=vi.extractUrlBase(e);a=vi.resolveURL(c,this.path)}else a=vi.extractUrlBase(e);this.manager.itemStart(e);let o=function(c){s?s(c):console.error(c),r.manager.itemError(e),r.manager.itemEnd(e)},l=new $s(this.manager);l.setPriority(this.priority),l.setCache(this.cache),l.setPath(this.path),l.setResponseType("arraybuffer"),l.setRequestHeader(this.requestHeader),l.setWithCredentials(this.withCredentials),l.load(e,function(c){try{r.parse(c,a,function(h){t(h),r.manager.itemEnd(e)},o)}catch(h){o(h)}},n,o)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,n,s){let r,a={},o={},l=new TextDecoder;if(typeof e=="string")r=JSON.parse(e);else if(e instanceof ArrayBuffer)if(l.decode(new Uint8Array(e,0,4))===zp){try{a[st.KHR_BINARY_GLTF]=new Mu(e)}catch(u){s&&s(u);return}r=JSON.parse(a[st.KHR_BINARY_GLTF].content)}else r=JSON.parse(l.decode(e));else r=e;if(r.asset===void 0||r.asset.version[0]<2){s&&s(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}let c=new Ru(r,{path:t||this.resourcePath||"",crossOrigin:this.crossOrigin,priority:this.priority,cache:this.cache,withCredentials:this.withCredentials,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});c.fileLoader.setRequestHeader(this.requestHeader);for(let h=0;h<this.pluginCallbacks.length;h++){let u=this.pluginCallbacks[h](c);u.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),o[u.name]=u,a[u.name]=!0}if(r.extensionsUsed)for(let h=0;h<r.extensionsUsed.length;++h){let u=r.extensionsUsed[h],d=r.extensionsRequired||[];switch(u){case st.KHR_MATERIALS_UNLIT:a[u]=new su;break;case st.KHR_DRACO_MESH_COMPRESSION:a[u]=new Su(r,this.dracoLoader);break;case st.KHR_TEXTURE_TRANSFORM:a[u]=new bu;break;case st.KHR_MESH_QUANTIZATION:a[u]=new wu;break;default:d.indexOf(u)>=0&&o[u]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+u+'".')}}c.setExtensions(a),c.setPlugins(o),c.parse(n,s)}parseAsync(e,t){let n=this;return new Promise(function(s,r){n.parse(e,t,s,r)})}};function _2(){let i={};return{get:function(e){return i[e]},add:function(e,t){i[e]=t},remove:function(e){delete i[e]},removeAll:function(){i={}}}}function zt(i,e,t){let n=i.json.materials[e];return n.extensions&&n.extensions[t]?n.extensions[t]:null}var st={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DIFFUSE_ROUGHNESS:"KHR_materials_diffuse_roughness",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",KHR_MESHOPT_COMPRESSION:"KHR_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"},iu=class{constructor(e){this.parser=e,this.name=st.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){let e=this.parser,t=this.parser.json.nodes||[];for(let n=0,s=t.length;n<s;n++){let r=t[n];r.extensions&&r.extensions[this.name]&&r.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,r.extensions[this.name].light)}}_loadLight(e){let t=this.parser,n="light:"+e,s=t.cache.get(n);if(s)return s;let r=t.json,l=((r.extensions&&r.extensions[this.name]||{}).lights||[])[e],c,h=new Le(16777215);l.color!==void 0&&h.setRGB(l.color[0],l.color[1],l.color[2],an);let u=l.range!==void 0?l.range:0;switch(l.type){case"directional":c=new Ni(h),c.target.position.set(0,0,-1),c.add(c.target);break;case"point":c=new ha(h),c.distance=u;break;case"spot":c=new ca(h),c.distance=u,l.spot=l.spot||{},l.spot.innerConeAngle=l.spot.innerConeAngle!==void 0?l.spot.innerConeAngle:0,l.spot.outerConeAngle=l.spot.outerConeAngle!==void 0?l.spot.outerConeAngle:Math.PI/4,c.angle=l.spot.outerConeAngle,c.penumbra=1-l.spot.innerConeAngle/l.spot.outerConeAngle,c.target.position.set(0,0,-1),c.add(c.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+l.type)}return c.position.set(0,0,0),ei(c,l),l.intensity!==void 0&&(c.intensity=l.intensity),c.name=t.createUniqueName(l.name||"light_"+e),s=Promise.resolve(c),t.cache.add(n,s),s}getDependency(e,t){if(e==="light")return this._loadLight(t)}createNodeAttachment(e){let t=this,n=this.parser,r=n.json.nodes[e],o=(r.extensions&&r.extensions[this.name]||{}).light;return o===void 0?null:this._loadLight(o).then(function(l){return n._getNodeRef(t.cache,o,l)})}},su=class{constructor(){this.name=st.KHR_MATERIALS_UNLIT}getMaterialType(){return _n}extendParams(e,t,n){let s=[];e.color=new Le(1,1,1),e.opacity=1;let r=t.pbrMetallicRoughness;if(r){if(Array.isArray(r.baseColorFactor)){let a=r.baseColorFactor;e.color.setRGB(a[0],a[1],a[2],an),e.opacity=a[3]}r.baseColorTexture!==void 0&&s.push(n.assignTexture(e,"map",r.baseColorTexture,Bt))}return Promise.all(s)}},ru=class{constructor(e){this.parser=e,this.name=st.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){let n=zt(this.parser,e,this.name);return n===null||n.emissiveStrength!==void 0&&(t.emissiveIntensity=n.emissiveStrength),Promise.resolve()}},au=class{constructor(e){this.parser=e,this.name=st.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){return zt(this.parser,e,this.name)!==null?ln:null}extendMaterialParams(e,t){let n=zt(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];if(n.clearcoatFactor!==void 0&&(t.clearcoat=n.clearcoatFactor),n.clearcoatTexture!==void 0&&s.push(this.parser.assignTexture(t,"clearcoatMap",n.clearcoatTexture)),n.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=n.clearcoatRoughnessFactor),n.clearcoatRoughnessTexture!==void 0&&s.push(this.parser.assignTexture(t,"clearcoatRoughnessMap",n.clearcoatRoughnessTexture)),n.clearcoatNormalTexture!==void 0&&(s.push(this.parser.assignTexture(t,"clearcoatNormalMap",n.clearcoatNormalTexture)),n.clearcoatNormalTexture.scale!==void 0)){let r=n.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new re(r,r)}return Promise.all(s)}},ou=class{constructor(e){this.parser=e,this.name=st.KHR_MATERIALS_DIFFUSE_ROUGHNESS}getMaterialType(e){return zt(this.parser,e,this.name)!==null?ln:null}extendMaterialParams(e,t){let n=zt(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];return t.diffuseRoughness=n.diffuseRoughnessFactor!==void 0?n.diffuseRoughnessFactor:0,n.diffuseRoughnessTexture!==void 0&&s.push(this.parser.assignTexture(t,"diffuseRoughnessMap",n.diffuseRoughnessTexture)),Promise.all(s)}},lu=class{constructor(e){this.parser=e,this.name=st.KHR_MATERIALS_DISPERSION}getMaterialType(e){return zt(this.parser,e,this.name)!==null?ln:null}extendMaterialParams(e,t){let n=zt(this.parser,e,this.name);return n===null||(t.dispersion=n.dispersion!==void 0?n.dispersion:0),Promise.resolve()}},cu=class{constructor(e){this.parser=e,this.name=st.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){return zt(this.parser,e,this.name)!==null?ln:null}extendMaterialParams(e,t){let n=zt(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];return n.iridescenceFactor!==void 0&&(t.iridescence=n.iridescenceFactor),n.iridescenceTexture!==void 0&&s.push(this.parser.assignTexture(t,"iridescenceMap",n.iridescenceTexture)),n.iridescenceIor!==void 0&&(t.iridescenceIOR=n.iridescenceIor),n.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessMinimum=n.iridescenceThicknessMinimum),n.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessMaximum=n.iridescenceThicknessMaximum),n.iridescenceThicknessTexture!==void 0&&s.push(this.parser.assignTexture(t,"iridescenceThicknessMap",n.iridescenceThicknessTexture)),Promise.all(s)}},hu=class{constructor(e){this.parser=e,this.name=st.KHR_MATERIALS_SHEEN}getMaterialType(e){return zt(this.parser,e,this.name)!==null?ln:null}extendMaterialParams(e,t){let n=zt(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];if(t.sheenColor=new Le(0,0,0),t.sheenRoughness=0,t.sheen=1,n.sheenColorFactor!==void 0){let r=n.sheenColorFactor;t.sheenColor.setRGB(r[0],r[1],r[2],an)}return n.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=n.sheenRoughnessFactor),n.sheenColorTexture!==void 0&&s.push(this.parser.assignTexture(t,"sheenColorMap",n.sheenColorTexture,Bt)),n.sheenRoughnessTexture!==void 0&&s.push(this.parser.assignTexture(t,"sheenRoughnessMap",n.sheenRoughnessTexture)),Promise.all(s)}},uu=class{constructor(e){this.parser=e,this.name=st.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){return zt(this.parser,e,this.name)!==null?ln:null}extendMaterialParams(e,t){let n=zt(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];return n.transmissionFactor!==void 0&&(t.transmission=n.transmissionFactor),n.transmissionTexture!==void 0&&s.push(this.parser.assignTexture(t,"transmissionMap",n.transmissionTexture)),Promise.all(s)}},du=class{constructor(e){this.parser=e,this.name=st.KHR_MATERIALS_VOLUME}getMaterialType(e){return zt(this.parser,e,this.name)!==null?ln:null}extendMaterialParams(e,t){let n=zt(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];t.thickness=n.thicknessFactor!==void 0?n.thicknessFactor:0,n.thicknessTexture!==void 0&&s.push(this.parser.assignTexture(t,"thicknessMap",n.thicknessTexture)),t.attenuationDistance=n.attenuationDistance||1/0;let r=n.attenuationColor||[1,1,1];return t.attenuationColor=new Le().setRGB(r[0],r[1],r[2],an),Promise.all(s)}},fu=class{constructor(e){this.parser=e,this.name=st.KHR_MATERIALS_IOR}getMaterialType(e){return zt(this.parser,e,this.name)!==null?ln:null}extendMaterialParams(e,t){let n=zt(this.parser,e,this.name);return n===null||(t.ior=n.ior!==void 0?n.ior:1.5,t.ior===0&&(t.ior=1e3)),Promise.resolve()}},pu=class{constructor(e){this.parser=e,this.name=st.KHR_MATERIALS_SPECULAR}getMaterialType(e){return zt(this.parser,e,this.name)!==null?ln:null}extendMaterialParams(e,t){let n=zt(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];t.specularIntensity=n.specularFactor!==void 0?n.specularFactor:1,n.specularTexture!==void 0&&s.push(this.parser.assignTexture(t,"specularIntensityMap",n.specularTexture));let r=n.specularColorFactor||[1,1,1];return t.specularColor=new Le().setRGB(r[0],r[1],r[2],an),n.specularColorTexture!==void 0&&s.push(this.parser.assignTexture(t,"specularColorMap",n.specularColorTexture,Bt)),Promise.all(s)}},mu=class{constructor(e){this.parser=e,this.name=st.EXT_MATERIALS_BUMP}getMaterialType(e){return zt(this.parser,e,this.name)!==null?ln:null}extendMaterialParams(e,t){let n=zt(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];return t.bumpScale=n.bumpFactor!==void 0?n.bumpFactor:1,n.bumpTexture!==void 0&&s.push(this.parser.assignTexture(t,"bumpMap",n.bumpTexture)),Promise.all(s)}},gu=class{constructor(e){this.parser=e,this.name=st.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){return zt(this.parser,e,this.name)!==null?ln:null}extendMaterialParams(e,t){let n=zt(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];return n.anisotropyStrength!==void 0&&(t.anisotropy=n.anisotropyStrength),n.anisotropyRotation!==void 0&&(t.anisotropyRotation=n.anisotropyRotation),n.anisotropyTexture!==void 0&&s.push(this.parser.assignTexture(t,"anisotropyMap",n.anisotropyTexture)),Promise.all(s)}},xu=class{constructor(e){this.parser=e,this.name=st.KHR_TEXTURE_BASISU}loadTexture(e){let t=this.parser,n=t.json,s=n.textures[e];if(!s.extensions||!s.extensions[this.name])return null;let r=s.extensions[this.name],a=t.options.ktx2Loader;if(!a){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return t.loadTextureImage(e,r.source,a)}},_u=class{constructor(e){this.parser=e,this.name=st.EXT_TEXTURE_WEBP}loadTexture(e){let t=this.name,n=this.parser,s=n.json,r=s.textures[e];if(!r.extensions||!r.extensions[t])return null;let a=r.extensions[t],o=s.images[a.source],l=n.textureLoader;if(o.uri){let c=n.options.manager.getHandler(o.uri);c!==null&&(l=c)}return n.loadTextureImage(e,a.source,l)}},yu=class{constructor(e){this.parser=e,this.name=st.EXT_TEXTURE_AVIF}loadTexture(e){let t=this.name,n=this.parser,s=n.json,r=s.textures[e];if(!r.extensions||!r.extensions[t])return null;let a=r.extensions[t],o=s.images[a.source],l=n.textureLoader;if(o.uri){let c=n.options.manager.getHandler(o.uri);c!==null&&(l=c)}return n.loadTextureImage(e,a.source,l)}},$l=class{constructor(e,t){this.name=t,this.parser=e}loadBufferView(e){let t=this.parser.json,n=t.bufferViews[e];if(n.extensions&&n.extensions[this.name]){let s=n.extensions[this.name],r=this.parser.getDependency("buffer",s.buffer),a=this.parser.options.meshoptDecoder;if(!a||!a.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return r.then(function(o){let l=s.byteOffset||0,c=s.byteLength||0,h=s.count,u=s.byteStride,d=new Uint8Array(o,l,c);return a.decodeGltfBufferAsync?a.decodeGltfBufferAsync(h,u,d,s.mode,s.filter).then(function(f){return f.buffer}):a.ready.then(function(){let f=new ArrayBuffer(h*u);return a.decodeGltfBuffer(new Uint8Array(f),h,u,d,s.mode,s.filter),f})})}else return null}},vu=class{constructor(e){this.name=st.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){let t=this.parser.json,n=t.nodes[e];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;let s=t.meshes[n.mesh];for(let c of s.primitives)if(c.mode!==Rn.TRIANGLES&&c.mode!==Rn.TRIANGLE_STRIP&&c.mode!==Rn.TRIANGLE_FAN&&c.mode!==void 0)return null;let a=n.extensions[this.name].attributes,o=[],l={};for(let c in a)o.push(this.parser.getDependency("accessor",a[c]).then(h=>(l[c]=h,l[c])));return o.length<1?null:(o.push(this.parser.createNodeMesh(e)),Promise.all(o).then(c=>{let h=c.pop(),u=h.isGroup?h.children:[h],d=c[0].count,f=[];for(let p of u){let y=new Ke,g=new D,x=new mn,S=new D(1,1,1),A=new Gr(p.geometry,p.material,d);for(let T=0;T<d;T++)l.TRANSLATION&&g.fromBufferAttribute(l.TRANSLATION,T),l.ROTATION&&x.fromBufferAttribute(l.ROTATION,T),l.SCALE&&S.fromBufferAttribute(l.SCALE,T),A.setMatrixAt(T,y.compose(g,x,S));let _=null;for(let T in l)if(T==="_COLOR_0"){let v=l[T];A.instanceColor=new di(v.array,v.itemSize,v.normalized)}else if(T!=="TRANSLATION"&&T!=="ROTATION"&&T!=="SCALE"){if(_===null){let m=A.geometry;_=new Pt,_.name=m.name;for(let w in m.attributes)_.setAttribute(w,m.attributes[w]);for(let w in m.morphAttributes)_.morphAttributes[w]=m.morphAttributes[w];m.index!==null&&_.setIndex(m.index),_.morphTargetsRelative=m.morphTargetsRelative;for(let w of m.groups)_.addGroup(w.start,w.count,w.materialIndex);m.boundingBox!==null&&(_.boundingBox=m.boundingBox.clone()),m.boundingSphere!==null&&(_.boundingSphere=m.boundingSphere.clone()),_.drawRange.start=m.drawRange.start,_.drawRange.count=m.drawRange.count,_.userData=Object.assign({},m.userData),A.geometry=_}let v=l[T];_.setAttribute(T,new di(v.array,v.itemSize,v.normalized))}It.prototype.copy.call(A,p),this.parser.assignFinalMaterial(A),f.push(A)}return h.isGroup?(h.clear(),h.add(...f),h):f[0]}))}},zp="glTF",Ea=12,Tp={JSON:1313821514,BIN:5130562},Mu=class{constructor(e){this.name=st.KHR_BINARY_GLTF,this.content=null,this.body=null;let t=new DataView(e,0,Ea),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==zp)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");let s=this.header.length-Ea,r=new DataView(e,Ea),a=0;for(;a<s;){let o=r.getUint32(a,!0);a+=4;let l=r.getUint32(a,!0);if(a+=4,l===Tp.JSON){let c=new Uint8Array(e,Ea+a,o);this.content=n.decode(c)}else if(l===Tp.BIN){let c=Ea+a;this.body=e.slice(c,c+o)}a+=o}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}},Su=class{constructor(e,t){if(!t)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=st.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){let n=this.json,s=this.dracoLoader,r=e.extensions[this.name].bufferView,a=e.extensions[this.name].attributes,o={},l={},c={};for(let h in a){let u=Au[h]||h.toLowerCase();o[u]=a[h]}for(let h in e.attributes){let u=Au[h]||h.toLowerCase();if(a[h]!==void 0){let d=n.accessors[e.attributes[h]],f=rr[d.componentType];c[u]=f.name,l[u]=d.normalized===!0}}return t.getDependency("bufferView",r).then(function(h){return new Promise(function(u,d){s.decodeDracoFile(h,function(f){for(let p in f.attributes){let y=f.attributes[p],g=l[p];g!==void 0&&(y.normalized=g)}u(f)},o,c,an,d)})})}},bu=class{constructor(){this.name=st.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){if((t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0)return e;if(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),t.rotation!==void 0){let n=Math.cos(e.rotation),s=Math.sin(e.rotation);e.matrix.set(e.repeat.x*n,e.repeat.y*s,e.offset.x,-e.repeat.x*s,e.repeat.y*n,e.offset.y,0,0,1),e.matrixAutoUpdate=!1}return e.needsUpdate=!0,e}},wu=class{constructor(){this.name=st.KHR_MESH_QUANTIZATION}},Kl=class extends Yn{constructor(e,t,n,s){super(e,t,n,s)}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s*3+s;for(let a=0;a!==s;a++)t[a]=n[r+a];return t}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=o*2,c=o*3,h=s-t,u=(n-t)/h,d=u*u,f=d*u,p=e*c,y=p-c,g=-2*f+3*d,x=f-d,S=1-g,A=x-d+u;for(let _=0;_!==o;_++){let T=a[y+_+o],v=a[y+_+l]*h,m=a[p+_+o],w=a[p+_]*h;r[_]=S*T+A*v+g*m+x*w}return r}},y2=new mn,Tu=class extends Kl{interpolate_(e,t,n,s){let r=super.interpolate_(e,t,n,s);return y2.fromArray(r).normalize().toArray(r),r}},Rn={FLOAT:5126,FLOAT_MAT3:35675,FLOAT_MAT4:35676,FLOAT_VEC2:35664,FLOAT_VEC3:35665,FLOAT_VEC4:35666,LINEAR:9729,REPEAT:10497,SAMPLER_2D:35678,POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6,UNSIGNED_BYTE:5121,UNSIGNED_SHORT:5123},rr={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},Ap={9728:bt,9729:Ht,9984:Qs,9985:Qo,9986:pa,9987:Zn},Ep={33071:bn,33648:ks,10497:ki},eu={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},Au={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},Fi={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},v2={CUBICSPLINE:void 0,LINEAR:ji,STEP:Ji},tu={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function M2(i){return i.DefaultMaterial===void 0&&(i.DefaultMaterial=new ss({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:Kn})),i.DefaultMaterial}function ds(i,e,t){for(let n in t.extensions)i[n]===void 0&&(e.userData.gltfExtensions=e.userData.gltfExtensions||{},e.userData.gltfExtensions[n]=t.extensions[n])}function ei(i,e){e.extras!==void 0&&(typeof e.extras=="object"?Object.assign(i.userData,e.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+e.extras))}function S2(i,e,t){let n=!1,s=!1,r=!1;for(let c=0,h=e.length;c<h;c++){let u=e[c];if(u.POSITION!==void 0&&(n=!0),u.NORMAL!==void 0&&(s=!0),u.COLOR_0!==void 0&&(r=!0),n&&s&&r)break}if(!n&&!s&&!r)return Promise.resolve(i);let a=[],o=[],l=[];for(let c=0,h=e.length;c<h;c++){let u=e[c];if(n){let d=u.POSITION!==void 0?t.getDependency("accessor",u.POSITION):i.attributes.position;a.push(d)}if(s){let d=u.NORMAL!==void 0?t.getDependency("accessor",u.NORMAL):i.attributes.normal;o.push(d)}if(r){let d=u.COLOR_0!==void 0?t.getDependency("accessor",u.COLOR_0):i.attributes.color;l.push(d)}}return Promise.all([Promise.all(a),Promise.all(o),Promise.all(l)]).then(function(c){let h=c[0],u=c[1],d=c[2];return n&&(i.morphAttributes.position=h),s&&(i.morphAttributes.normal=u),r&&(i.morphAttributes.color=d),i.morphTargetsRelative=!0,i})}function b2(i,e){if(i.updateMorphTargets(),e.weights!==void 0)for(let t=0,n=e.weights.length;t<n;t++)i.morphTargetInfluences[t]=e.weights[t];if(e.extras&&Array.isArray(e.extras.targetNames)){let t=e.extras.targetNames;if(i.morphTargetInfluences.length===t.length){i.morphTargetDictionary={};for(let n=0,s=t.length;n<s;n++)i.morphTargetDictionary[t[n]]=n}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function w2(i){let e,t=i.extensions&&i.extensions[st.KHR_DRACO_MESH_COMPRESSION];if(t?e="draco:"+t.bufferView+":"+t.indices+":"+nu(t.attributes):e=i.indices+":"+nu(i.attributes)+":"+i.mode,i.targets!==void 0)for(let n=0,s=i.targets.length;n<s;n++)e+=":"+nu(i.targets[n]);return e}function nu(i){let e="",t=Object.keys(i).sort();for(let n=0,s=t.length;n<s;n++)e+=t[n]+":"+i[t[n]]+";";return e}function Eu(i){switch(i){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function T2(i){return i.search(/\.jpe?g($|\?)/i)>0||i.search(/^data\:image\/jpeg/)===0?"image/jpeg":i.search(/\.webp($|\?)/i)>0||i.search(/^data\:image\/webp/)===0?"image/webp":i.search(/\.ktx2($|\?)/i)>0||i.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}var A2=new Ke,Ru=class{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new _2,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed=new Map;let n=!1,s=-1,r=!1,a=-1;if(typeof navigator<"u"&&typeof navigator.userAgent<"u"){let o=navigator.userAgent;n=/^((?!chrome|android).)*safari/i.test(o)===!0;let l=o.match(/Version\/(\d+)/);s=n&&l?parseInt(l[1],10):-1,r=o.indexOf("Firefox")>-1,a=r?o.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||n&&s<17||r&&a<98?(this.textureLoader=new aa(this.options.manager),this.textureLoader.setPriority(this.options.priority),this.textureLoader.setCache(this.options.cache)):(this.textureLoader=new ua(this.options.manager),this.textureLoader.setPriority(this.options.priority),this.textureLoader.setCache(this.options.cache)),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setWithCredentials(this.options.withCredentials),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new $s(this.options.manager),this.fileLoader.setPriority(this.options.priority),this.fileLoader.setCache(this.options.cache),this.fileLoader.setResponseType("arraybuffer"),(this.options.withCredentials||this.options.crossOrigin==="use-credentials")&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){let n=this,s=this.json,r=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(a){return a._markDefs&&a._markDefs()}),Promise.all(this._invokeAll(function(a){return a.beforeRoot&&a.beforeRoot()})).then(function(){return Promise.all([n.getDependencies("scene"),n.getDependencies("animation"),n.getDependencies("camera")])}).then(function(a){let o={scene:a[0][s.scene||0],scenes:a[0],animations:a[1],cameras:a[2],asset:s.asset,parser:n,userData:{}};return ds(r,o,s),ei(o,s),Promise.all(n._invokeAll(function(l){return l.afterRoot&&l.afterRoot(o)})).then(function(){for(let l of o.scenes)l.updateMatrixWorld();e(o)})}).catch(t)}_markDefs(){let e=this.json.nodes||[],t=this.json.skins||[],n=this.json.meshes||[];for(let s=0,r=t.length;s<r;s++){let a=t[s].joints;for(let o=0,l=a.length;o<l;o++)e[a[o]].isBone=!0}for(let s=0,r=e.length;s<r;s++){let a=e[s];a.mesh!==void 0&&(this._addNodeRef(this.meshCache,a.mesh),a.skin!==void 0&&(n[a.mesh].isSkinnedMesh=!0)),a.camera!==void 0&&this._addNodeRef(this.cameraCache,a.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,n){if(e.refs[t]<=1)return n;let s=n.clone(),r=(a,o)=>{let l=this.associations.get(a);l!=null&&this.associations.set(o,l);for(let[c,h]of a.children.entries())r(h,o.children[c])};return r(n,s),s.name+="_instance_"+e.uses[t]++,s}_invokeOne(e){let t=Object.values(this.plugins);t.push(this);for(let n=0;n<t.length;n++){let s=e(t[n]);if(s)return s}return null}_invokeAll(e){let t=Object.values(this.plugins);t.unshift(this);let n=[];for(let s=0;s<t.length;s++){let r=e(t[s]);r&&n.push(r)}return n}getDependency(e,t){let n=e+":"+t,s=this.cache.get(n);if(!s){switch(e){case"scene":s=this.loadScene(t);break;case"node":s=this._invokeOne(function(r){return r.loadNode&&r.loadNode(t)});break;case"mesh":s=this._invokeOne(function(r){return r.loadMesh&&r.loadMesh(t)});break;case"accessor":s=this.loadAccessor(t);break;case"bufferView":s=this._invokeOne(function(r){return r.loadBufferView&&r.loadBufferView(t)});break;case"buffer":s=this.loadBuffer(t);break;case"material":s=this._invokeOne(function(r){return r.loadMaterial&&r.loadMaterial(t)});break;case"texture":s=this._invokeOne(function(r){return r.loadTexture&&r.loadTexture(t)});break;case"skin":s=this.loadSkin(t);break;case"animation":s=this._invokeOne(function(r){return r.loadAnimation&&r.loadAnimation(t)});break;case"camera":s=this.loadCamera(t);break;default:if(s=this._invokeOne(function(r){return r!=this&&r.getDependency&&r.getDependency(e,t)}),!s)throw new Error("Unknown type: "+e);break}this.cache.add(n,s)}return s}getDependencies(e){let t=this.cache.get(e);if(!t){let n=this,s=this.json[e+(e==="mesh"?"es":"s")]||[];t=Promise.all(s.map(function(r,a){return n.getDependency(e,a)})),this.cache.add(e,t)}return t}loadBuffer(e){let t=this.json.buffers[e],n=this.fileLoader;if(t.type&&t.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+t.type+" buffer type is not supported.");if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[st.KHR_BINARY_GLTF].body);let s=this.options;return new Promise(function(r,a){n.load(vi.resolveURL(t.uri,s.path),r,void 0,function(){a(new Error('THREE.GLTFLoader: Failed to load buffer "'+t.uri+'".'))})})}loadBufferView(e){let t=this.json.bufferViews[e];return this.getDependency("buffer",t.buffer).then(function(n){let s=t.byteLength||0,r=t.byteOffset||0;return n.slice(r,r+s)})}loadAccessor(e){let t=this,n=this.json,s=this.json.accessors[e];if(s.bufferView===void 0&&s.sparse===void 0){let a=eu[s.type],o=rr[s.componentType],l=s.normalized===!0,c=new o(s.count*a);return Promise.resolve(new Nt(c,a,l))}let r=[];return s.bufferView!==void 0?r.push(this.getDependency("bufferView",s.bufferView)):r.push(null),s.sparse!==void 0&&(r.push(this.getDependency("bufferView",s.sparse.indices.bufferView)),r.push(this.getDependency("bufferView",s.sparse.values.bufferView))),Promise.all(r).then(function(a){let o=a[0],l=eu[s.type],c=rr[s.componentType],h=c.BYTES_PER_ELEMENT,u=h*l,d=s.byteOffset||0,f=s.bufferView!==void 0?n.bufferViews[s.bufferView].byteStride:void 0,p=s.normalized===!0,y,g;if(f&&f!==u){let x=Math.floor(d/f),S="InterleavedBuffer:"+s.bufferView+":"+s.componentType+":"+x+":"+s.count,A=t.cache.get(S);A||(y=new c(o,x*f,s.count*f/h),A=new Os(y,f/h),t.cache.add(S,A)),g=new Bs(A,l,d%f/h,p)}else o===null?y=new c(s.count*l):y=new c(o,d,s.count*l),g=new Nt(y,l,p);if(s.sparse!==void 0){let x=eu.SCALAR,S=rr[s.sparse.indices.componentType],A=s.sparse.indices.byteOffset||0,_=s.sparse.values.byteOffset||0,T=new S(a[1],A,s.sparse.count*x),v=new c(a[2],_,s.sparse.count*l);o!==null&&(g=new Nt(g.array.slice(),g.itemSize,g.normalized)),g.normalized=!1;for(let m=0,w=T.length;m<w;m++){let E=T[m];if(g.setX(E,v[m*l]),l>=2&&g.setY(E,v[m*l+1]),l>=3&&g.setZ(E,v[m*l+2]),l>=4&&g.setW(E,v[m*l+3]),l>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}g.normalized=p}return g})}loadTexture(e){let t=this.json,n=this.options,r=t.textures[e].source,a=t.images[r],o=this.textureLoader;if(a.uri){let l=n.manager.getHandler(a.uri);l!==null&&(o=l)}return this.loadTextureImage(e,r,o)}loadTextureImage(e,t,n){let s=this,r=this.json,a=r.textures[e],o=r.images[t],l=(o.uri||o.bufferView)+":"+a.sampler;if(this.textureCache[l])return this.textureCache[l];let c=this.loadImageSource(t,n).then(function(h){h.flipY=!1,h.name=a.name||o.name||"",h.name===""&&typeof o.uri=="string"&&o.uri.startsWith("data:image/")===!1&&(h.name=o.uri);let d=(r.samplers||{})[a.sampler]||{};return h.magFilter=Ap[d.magFilter]||Ht,h.minFilter=Ap[d.minFilter]||Zn,h.wrapS=Ep[d.wrapS]||ki,h.wrapT=Ep[d.wrapT]||ki,h.generateMipmaps=!h.isCompressedTexture&&h.minFilter!==bt&&h.minFilter!==Ht,s.associations.set(h,{textures:e}),h}).catch(function(){return null});return this.textureCache[l]=c,c}loadImageSource(e,t){let n=this,s=this.json,r=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(d=>d.clone());let a=s.images[e],o=self.URL||self.webkitURL,l=a.uri||"",c=!1,h;if(t.isKTX2Loader===!0&&a.bufferView!==void 0)h=n.getDependency("bufferView",a.bufferView).then(function(d){return new Promise(function(f,p){t.parse(d,f,p)})});else{if(a.bufferView!==void 0)l=n.getDependency("bufferView",a.bufferView).then(function(d){c=!0;let f=new Blob([d],{type:a.mimeType});return l=o.createObjectURL(f),l});else if(a.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+e+" is missing URI and bufferView");h=Promise.resolve(l).then(function(d){return new Promise(function(f,p){let y=f;t.isImageBitmapLoader===!0&&(y=function(g){let x=new Yt(g);x.needsUpdate=!0,f(x)}),t.load(vi.resolveURL(d,r.path),y,void 0,p)})})}let u=h.then(function(d){return c===!0&&o.revokeObjectURL(l),ei(d,a),d.userData.mimeType=a.mimeType||T2(a.uri),d}).catch(function(d){throw console.error("THREE.GLTFLoader: Couldn't load texture",l),d});return this.sourceCache[e]=u,u}assignTexture(e,t,n,s){let r=this;return this.getDependency("texture",n.index).then(function(a){if(!a)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(a=a.clone(),a.channel=n.texCoord),r.extensions[st.KHR_TEXTURE_TRANSFORM]){let o=n.extensions!==void 0?n.extensions[st.KHR_TEXTURE_TRANSFORM]:void 0;if(o){let l=r.associations.get(a);a=r.extensions[st.KHR_TEXTURE_TRANSFORM].extendTexture(a,o),r.associations.set(a,l)}}return s!==void 0&&(a.colorSpace=s),e[t]=a,a})}assignFinalMaterial(e){let t=e.geometry,n=e.material,s=t.attributes.tangent===void 0,r=t.attributes.color!==void 0,a=t.attributes.normal===void 0;if(e.isPoints){let o="PointsMaterial:"+n.uuid,l=this.cache.get(o);l||(l=new Ws,on.prototype.copy.call(l,n),l.color.copy(n.color),l.map=n.map,l.sizeAttenuation=!1,this.cache.add(o,l)),n=l}else if(e.isLine){let o="LineBasicMaterial:"+n.uuid,l=this.cache.get(o);l||(l=new Vs,on.prototype.copy.call(l,n),l.color.copy(n.color),l.map=n.map,this.cache.add(o,l)),n=l}if(s||r||a){let o="ClonedMaterial:"+n.uuid+":";s&&(o+="derivative-tangents:"),r&&(o+="vertex-colors:"),a&&(o+="flat-shading:");let l=this.cache.get(o);l||(l=n.clone(),r&&(l.vertexColors=!0),a&&(l.flatShading=!0),s&&(l.normalScale&&(l.normalScale.y*=-1),l.clearcoatNormalScale&&(l.clearcoatNormalScale.y*=-1)),this.cache.add(o,l),this.associations.set(l,this.associations.get(n))),n=l}e.material=n}getMaterialType(){return ss}loadMaterial(e){let t=this,n=this.json,s=this.extensions,r=n.materials[e],a,o={},l=r.extensions||{},c=[];if(l[st.KHR_MATERIALS_UNLIT]){let u=s[st.KHR_MATERIALS_UNLIT];a=u.getMaterialType(),c.push(u.extendParams(o,r,t))}else{let u=r.pbrMetallicRoughness||{};if(o.color=new Le(1,1,1),o.opacity=1,Array.isArray(u.baseColorFactor)){let d=u.baseColorFactor;o.color.setRGB(d[0],d[1],d[2],an),o.opacity=d[3]}u.baseColorTexture!==void 0&&c.push(t.assignTexture(o,"map",u.baseColorTexture,Bt)),o.metalness=u.metallicFactor!==void 0?u.metallicFactor:1,o.roughness=u.roughnessFactor!==void 0?u.roughnessFactor:1,u.metallicRoughnessTexture!==void 0&&(c.push(t.assignTexture(o,"metalnessMap",u.metallicRoughnessTexture)),c.push(t.assignTexture(o,"roughnessMap",u.metallicRoughnessTexture))),a=this._invokeOne(function(d){return d.getMaterialType&&d.getMaterialType(e)}),c.push(Promise.all(this._invokeAll(function(d){return d.extendMaterialParams&&d.extendMaterialParams(e,o)})))}r.doubleSided===!0&&(o.side=Qt);let h=r.alphaMode||tu.OPAQUE;if(h===tu.BLEND?(o.transparent=!0,o.depthWrite=!1):(o.transparent=!1,h===tu.MASK&&(o.alphaTest=r.alphaCutoff!==void 0?r.alphaCutoff:.5)),r.normalTexture!==void 0&&a!==_n&&(c.push(t.assignTexture(o,"normalMap",r.normalTexture)),o.normalScale=new re(1,1),r.normalTexture.scale!==void 0)){let u=r.normalTexture.scale;o.normalScale.set(u,u)}if(r.occlusionTexture!==void 0&&a!==_n&&(c.push(t.assignTexture(o,"aoMap",r.occlusionTexture)),r.occlusionTexture.strength!==void 0&&(o.aoMapIntensity=r.occlusionTexture.strength)),r.emissiveFactor!==void 0&&a!==_n){let u=r.emissiveFactor;o.emissive=new Le().setRGB(u[0],u[1],u[2],an)}return r.emissiveTexture!==void 0&&a!==_n&&c.push(t.assignTexture(o,"emissiveMap",r.emissiveTexture,Bt)),Promise.all(c).then(function(){let u=new a(o);return r.name&&(u.name=r.name),ei(u,r),t.associations.set(u,{materials:e}),r.extensions&&ds(s,u,r),u})}createUniqueName(e){let t=Mt.sanitizeNodeName(e||"");if(this.nodeNamesUsed.has(t)){let n=this.nodeNamesUsed.get(t)+1;return this.nodeNamesUsed.set(t,n),t+"_"+n}else return this.nodeNamesUsed.set(t,0),t}loadGeometries(e){let t=this,n=this.extensions,s=this.primitiveCache;function r(o){return n[st.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(o,t).then(function(l){return Rp(l,o,t)})}let a=[];for(let o=0,l=e.length;o<l;o++){let c=e[o],h=w2(c),u=s[h];if(u)a.push(u.promise);else{let d;c.extensions&&c.extensions[st.KHR_DRACO_MESH_COMPRESSION]?d=r(c):d=Rp(new Pt,c,t),c.mode===Rn.TRIANGLE_STRIP?d=d.then(f=>Qh(f,Ma)):c.mode===Rn.TRIANGLE_FAN&&(d=d.then(f=>Qh(f,tr))),s[h]={primitive:c,promise:d},a.push(d)}}return Promise.all(a)}loadMesh(e){let t=this,n=this.json,s=this.extensions,r=n.meshes[e],a=r.primitives,o=[];for(let l=0,c=a.length;l<c;l++){let h=a[l].material===void 0?M2(this.cache):this.getDependency("material",a[l].material);o.push(h)}return o.push(t.loadGeometries(a)),Promise.all(o).then(async function(l){let c=l.slice(0,l.length-1),h=l[l.length-1],u=[];for(let f=0,p=h.length;f<p;f++){let y=h[f],g=a[f],x,S=c[f];if(g.mode===Rn.TRIANGLES||g.mode===Rn.TRIANGLE_STRIP||g.mode===Rn.TRIANGLE_FAN||g.mode===void 0){let A=r.isSkinnedMesh===!0,_=y.hasAttribute("skinIndex")&&y.hasAttribute("skinWeight");A&&_===!1&&console.warn("THREE.GLTFLoader: Missing skinIndex or skinWeight attributes. Skinning disabled."),x=A&&_?new Or(y,S):new Lt(y,S),x.isSkinnedMesh===!0&&x.normalizeSkinWeights()}else if(g.mode===Rn.LINES)x=new Hr(y,S);else if(g.mode===Rn.LINE_STRIP)x=new ts(y,S);else if(g.mode===Rn.LINE_LOOP)x=new Vr(y,S);else if(g.mode===Rn.POINTS)x=new Wr(y,S);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+g.mode);Object.keys(x.geometry.morphAttributes).length>0&&b2(x,r),x.name=t.createUniqueName(r.name||"mesh_"+e),ei(x,r),g.extensions&&ds(s,x,g),t.assignFinalMaterial(x),u.push(x)}for(let f=0,p=u.length;f<p;f++)t.associations.set(u[f],{meshes:e,primitives:f});if(u.length===1)return r.extensions&&ds(s,u[0],r),u[0];let d=new qt;r.extensions&&ds(s,d,r),t.associations.set(d,{meshes:e});for(let f=0,p=u.length;f<p;f++)d.add(u[f]);return d})}loadCamera(e){let t,n=this.json.cameras[e],s=n[n.type];if(!s){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return n.type==="perspective"?t=new Gt(Fl.radToDeg(s.yfov),s.aspectRatio||1,s.znear||1,s.zfar||2e6):n.type==="orthographic"&&(t=new as(-s.xmag,s.xmag,s.ymag,-s.ymag,s.znear,s.zfar)),n.name&&(t.name=this.createUniqueName(n.name)),ei(t,n),Promise.resolve(t)}loadSkin(e){let t=this.json.skins[e],n=[];for(let s=0,r=t.joints.length;s<r;s++)n.push(this._loadNodeShallow(t.joints[s]));return t.inverseBindMatrices!==void 0?n.push(this.getDependency("accessor",t.inverseBindMatrices)):n.push(null),Promise.all(n).then(function(s){let r=s.pop(),a=s,o=[],l=[];for(let c=0,h=a.length;c<h;c++){let u=a[c];if(u){o.push(u);let d=new Ke;r!==null&&d.fromArray(r.array,c*16),l.push(d)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',t.joints[c])}return new Br(o,l)})}loadAnimation(e){let t=this.json,n=this,s=t.animations[e],r=s.name?s.name:"animation_"+e,a=[],o=[],l=[],c=[],h=[];for(let u=0,d=s.channels.length;u<d;u++){let f=s.channels[u],p=s.samplers[f.sampler],y=f.target,g=y.node,x=s.parameters!==void 0?s.parameters[p.input]:p.input,S=s.parameters!==void 0?s.parameters[p.output]:p.output;y.node!==void 0&&(a.push(this.getDependency("node",g)),o.push(this.getDependency("accessor",x)),l.push(this.getDependency("accessor",S)),c.push(p),h.push(y))}return Promise.all([Promise.all(a),Promise.all(o),Promise.all(l),Promise.all(c),Promise.all(h)]).then(function(u){let d=u[0],f=u[1],p=u[2],y=u[3],g=u[4],x=[];for(let A=0,_=d.length;A<_;A++){let T=d[A],v=f[A],m=p[A],w=y[A],E=g[A];if(T===void 0)continue;T.updateMatrix&&T.updateMatrix();let R=n._createAnimationTracks(T,v,m,w,E);if(R)for(let I=0;I<R.length;I++)x.push(R[I])}let S=new ra(r,void 0,x);return ei(S,s),S})}createNodeMesh(e){let t=this.json,n=this,s=t.nodes[e];return s.mesh===void 0?null:n.getDependency("mesh",s.mesh).then(function(r){let a=n._getNodeRef(n.meshCache,s.mesh,r);return s.weights!==void 0&&a.traverse(function(o){if(o.isMesh)for(let l=0,c=s.weights.length;l<c;l++)o.morphTargetInfluences[l]=s.weights[l]}),a})}loadNode(e){let t=this.json,n=this,s=t.nodes[e],r=n._loadNodeShallow(e),a=[],o=s.children||[];for(let c=0,h=o.length;c<h;c++)a.push(n.getDependency("node",o[c]));let l=s.skin===void 0?Promise.resolve(null):n.getDependency("skin",s.skin);return Promise.all([r,Promise.all(a),l]).then(function(c){let h=c[0],u=c[1],d=c[2];d!==null&&h.traverse(function(f){f.isSkinnedMesh&&f.bind(d,A2)});for(let f=0,p=u.length;f<p;f++)h.add(u[f]);if(h.userData.pivot!==void 0&&u.length>0){let f=h.userData.pivot,p=u[0];h.pivot=new D().fromArray(f),h.position.x-=f[0],h.position.y-=f[1],h.position.z-=f[2],p.position.set(0,0,0),delete h.userData.pivot}return h})}_loadNodeShallow(e){let t=this.json,n=this.extensions,s=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];let r=t.nodes[e],a=r.name?s.createUniqueName(r.name):"",o=[],l=s._invokeOne(function(c){return c.createNodeMesh&&c.createNodeMesh(e)});return l&&o.push(l),r.camera!==void 0&&o.push(s.getDependency("camera",r.camera).then(function(c){return s._getNodeRef(s.cameraCache,r.camera,c)})),s._invokeAll(function(c){return c.createNodeAttachment&&c.createNodeAttachment(e)}).forEach(function(c){o.push(c)}),this.nodeCache[e]=Promise.all(o).then(function(c){let h;if(r.isBone===!0?h=new Gs:c.length>1?h=new qt:c.length===1?h=c[0]:h=new It,h!==c[0])for(let u=0,d=c.length;u<d;u++)h.add(c[u]);if(r.name&&(h.userData.name=r.name,h.name=a),ei(h,r),r.extensions&&ds(n,h,r),r.matrix!==void 0){let u=new Ke;u.fromArray(r.matrix),h.applyMatrix4(u)}else r.translation!==void 0&&h.position.fromArray(r.translation),r.rotation!==void 0&&h.quaternion.fromArray(r.rotation),r.scale!==void 0&&h.scale.fromArray(r.scale);if(!s.associations.has(h))s.associations.set(h,{});else if(r.mesh!==void 0&&s.meshCache.refs[r.mesh]>1){let u=s.associations.get(h);s.associations.set(h,{...u})}return s.associations.get(h).nodes=e,h}),this.nodeCache[e]}loadScene(e){let t=this.extensions,n=this.json.scenes[e],s=this,r=new qt;n.name&&(r.name=s.createUniqueName(n.name)),ei(r,n),n.extensions&&ds(t,r,n);let a=n.nodes||[],o=[];for(let l=0,c=a.length;l<c;l++)o.push(s.getDependency("node",a[l]));return Promise.all(o).then(function(l){for(let h=0,u=l.length;h<u;h++){let d=l[h];d.parent!==null?r.add(bp(d)):r.add(d)}let c=h=>{let u=new Map;for(let[d,f]of s.associations)(d instanceof on||d instanceof Yt)&&u.set(d,f);return h.traverse(d=>{let f=s.associations.get(d);f!=null&&u.set(d,f)}),u};return s.associations=c(r),r})}_createAnimationTracks(e,t,n,s,r){let a=[],o=e.name?e.name:e.uuid,l=[];function c(f){f.morphTargetInfluences&&l.push(f.name?f.name:f.uuid)}Fi[r.path]===Fi.weights?(c(e),e.isGroup&&e.children.forEach(c)):l.push(o);let h;switch(Fi[r.path]){case Fi.weights:h=xi;break;case Fi.rotation:h=_i;break;case Fi.translation:case Fi.scale:h=Li;break;default:n.itemSize===1?h=xi:h=Li;break}let u=s.interpolation!==void 0?v2[s.interpolation]:ji,d=this._getArrayFromAccessor(n);for(let f=0,p=l.length;f<p;f++){let y=new h(l[f]+"."+Fi[r.path],t.array,d,u);s.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(y),a.push(y)}return a}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){let n=Eu(t.constructor),s=new Float32Array(t.length);for(let r=0,a=t.length;r<a;r++)s[r]=t[r]*n;t=s}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(n){let s=this instanceof _i?Tu:Kl;return new s(this.times,this.values,this.getValueSize()/3,n)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}};function E2(i,e,t){let n=e.attributes,s=new xn;if(n.POSITION!==void 0){let o=t.json.accessors[n.POSITION],l=o.min,c=o.max;if(l!==void 0&&c!==void 0){if(s.set(new D(l[0],l[1],l[2]),new D(c[0],c[1],c[2])),o.normalized){let h=Eu(rr[o.componentType]);s.min.multiplyScalar(h),s.max.multiplyScalar(h)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;let r=e.targets;if(r!==void 0){let o=new D,l=new D;for(let c=0,h=r.length;c<h;c++){let u=r[c];if(u.POSITION!==void 0){let d=t.json.accessors[u.POSITION],f=d.min,p=d.max;if(f!==void 0&&p!==void 0){if(l.setX(Math.max(Math.abs(f[0]),Math.abs(p[0]))),l.setY(Math.max(Math.abs(f[1]),Math.abs(p[1]))),l.setZ(Math.max(Math.abs(f[2]),Math.abs(p[2]))),d.normalized){let y=Eu(rr[d.componentType]);l.multiplyScalar(y)}o.max(l)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}s.expandByVector(o)}i.boundingBox=s;let a=new hn;s.getCenter(a.center),a.radius=s.min.distanceTo(s.max)/2,i.boundingSphere=a}function Rp(i,e,t){let n=e.attributes,s=[];function r(a,o){return t.getDependency("accessor",a).then(function(l){i.setAttribute(o,l)})}for(let a in n){let o=Au[a]||a.toLowerCase();o in i.attributes||s.push(r(n[a],o))}if(e.indices!==void 0&&!i.index){let a=t.getDependency("accessor",e.indices).then(function(o){i.setIndex(o)});s.push(a)}return it.workingColorSpace!==an&&"COLOR_0"in n&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${it.workingColorSpace}" not supported.`),ei(i,e),E2(i,e,t),Promise.all(s).then(function(){return e.targets!==void 0?S2(i,e.targets,t):i})}function ar(i){let e=(24+132*i)*Math.PI/180,t=(24+13*Math.sin(Math.PI*i))*Math.PI/180,n=Math.cos(t);return[Math.cos(e)*n,Math.sin(t),-Math.sin(e)*n]}var Ra={house:{r:1.7,p:[["b",-.01,1.08,.02,1.2,1.02,1.03],["g",.01,2.2,.03,1.38,1.32,1.16]]},tall:{r:1.6,p:[["b",0,1.8,0,1,1.8,.95],["b",0,3.68,0,1.1,.1,1.05]]},shop:{r:1.9,p:[["b",.01,1.03,.04,1.54,1.17,.93],["b",.06,1.75,1.25,1.45,.05,.27]]},tree:{r:1,p:[["c",0,0,0,.14,1.3],["s",-.03,1.93,-.02,.91,1.03,.91]]},poplar:{r:.7,p:[["c",0,0,0,.12,.8],["s",0,2.13,.01,.58,1.91,.57]]},parasol:{r:.5,p:[["c",0,0,0,.05,2.1],["c",.02,1.81,-.04,1.07,.22]]},stall:{r:1.2,p:[["b",0,1.95,.03,1.22,.08,.78],["b",-.05,.54,-.16,1,.48,.35]]},board:{r:1,p:[["b",0,1.9,0,1.5,.8,.08],["c",-1,0,0,.07,1.2],["c",1,0,0,.07,1.2]]},water:{r:1.1,p:[["c",0,2.43,.04,.95,1.47]]},palm:{r:.6,p:[["c",.05,-.02,.04,.11,3.1],["s",.06,3.13,-.02,.76,.26,.93]]},hut:{r:1,p:[["b",0,.96,0,.69,1.11,.7],["g",0,1.93,-.01,.79,.7,.8]]},slide:{r:1.2,p:[["b",0,1.57,0,.49,1.5,.46],["b",0,3.05,-.01,.74,.07,.75]]},tower:{r:1,p:[["c",-.01,.01,.03,.71,4.9],["c",-.01,4.59,.01,.95,.13],["c",.05,4.74,-.03,.57,.67]]},silo:{r:1.1,p:[["c",0,.05,.02,.89,3.28],["s",0,3.4,0,.89,.6,.9]]},barn:{r:2,p:[["b",-.01,1.1,-.01,1.49,1.1,1.2],["g",0,2.2,.06,1.66,1.35,1.35]]},hay:{r:1,p:[["b",0,.5,-.02,.88,.51,.48],["b",.05,1.3,0,.47,.3,.44]]},mill:{r:1.1,p:[["c",0,0,0,.85,3],["s",0,3,0,.85,.75,.85]]},block:{r:1.7,p:[["b",-.01,2.71,0,1.14,2.88,.98],["b",0,5.64,.03,.6,.15,.5]]},arch:{r:0,p:[["b",-1.25,1.2,0,.23,1.27,.3],["b",1.25,1.37,0,.24,1.21,.29],["b",0,2.74,-.03,1.52,.29,.37]]},balloon:{r:0,p:[["s",0,5.2,0,1.33,1.47,1.33],["b",0,3.37,0,.31,.21,.27]]},crane:{r:1,p:[["b",0,2.64,0,.22,2.7,.2],["b",1.64,5.42,.04,2.42,.15,.33]]}};function Zl(i,e){return i.k==="balloon"?[i.x+(i.x2-i.x)*e,i.z+(i.z2-i.z)*e,0]:i.k==="crane"?[i.x,i.z,(i.a||0)+(i.w||2.6)*e]:[i.x,i.z,i.a||0]}function R2(i,e,t,n,s,r,a){let o=0,l=1e9,c=(h,u,d,f)=>{if(Math.abs(u)<1e-7)return Math.abs(h-d)<=f;let p=(d-f-h)/u,y=(d+f-h)/u;if(p>y){let g=p;p=y,y=g}return p>o&&(o=p),y<l&&(l=y),o<=l};return c(i,n,a[1],a[4])&&c(e,s,a[2],a[5])&&c(t,r,a[3],a[6])&&l>.02}function z2(i,e,t,n,s,r,a){let[,o,l,c,h,u,d]=a,f=0,p=1e9,y=[[1,0,0,h],[-1,0,0,h],[0,-1,0,0],[0,d,u,d*u],[0,d,-u,d*u]],g=i-o,x=e-l,S=t-c;for(let[A,_,T,v]of y){let m=A*g+_*x+T*S-v,w=A*n+_*s+T*r;if(Math.abs(w)<1e-9){if(m>0)return!1}else{let E=-m/w;if(w<0?E>f&&(f=E):E<p&&(p=E),f>p)return!1}}return p>.02}function C2(i,e,t,n,s,r,a){let o=(i-a[1])/a[4],l=(e-a[2])/a[5],c=(t-a[3])/a[6],h=n/a[4],u=s/a[5],d=r/a[6],f=h*h+u*u+d*d,p=o*h+l*u+c*d,y=o*o+l*l+c*c-1,g=p*p-f*y;return g>0&&(-p+Math.sqrt(g))/f>.02}function k2(i,e,t,n,s,r,a){let o=i-a[1],l=t-a[3],c=a[4],h=0,u=1e9,d=a[2],f=a[2]+a[5],p=(d-e)/s,y=(f-e)/s;if(p>y){let T=p;p=y,y=T}if(h=Math.max(0,p),u=y,h>u)return!1;let g=n*n+r*r,x=o*n+l*r,S=o*o+l*l-c*c,A=x*x-g*S;if(A<=0)return!1;let _=Math.sqrt(A);return h=Math.max(h,(-x-_)/g),u=Math.min(u,(-x+_)/g),h<=u&&u>.02}var I2={b:R2,g:z2,s:C2,c:k2};function or(i,e,t,n,s,r=ar(s)){for(let a of i){let[o,l,c]=Zl(a,s),h=Math.cos(c),u=Math.sin(c),d=e-o,f=n-l,p=h*d-u*f,y=u*d+h*f,g=h*r[0]-u*r[2],x=u*r[0]+h*r[2];for(let S of Ra[a.k].p)if(I2[S[0]](p,t,y,g,r[1],x,S))return!0}return!1}var Oi=[[0,.05,3],[0,.36,3],[.25,.33,1],[-.25,.33,1],[0,.8,3],[0,1.15,3]],zu=Oi.reduce((i,e)=>i+e[2],0);function Cp(i,e,t,n){let s=ar(n),r=0;for(let[a,o,l]of Oi)or(i,e+a,o,t,n,s)||(r+=l);return r/zu}var ti=.2;function Jl(i,e=.1){let t=[i[0]];for(let r=1;r<i.length-1;r++){let[a,o,l]=[i[r-1],i[r],i[r+1]],c=.8,h=Math.hypot(a[0]-o[0],a[1]-o[1]),u=Math.hypot(l[0]-o[0],l[1]-o[1]),d=Math.min(c,h/2,u/2),f=[o[0]+(a[0]-o[0])*d/h,o[1]+(a[1]-o[1])*d/h],p=[o[0]+(l[0]-o[0])*d/u,o[1]+(l[1]-o[1])*d/u];for(let y=0;y<=8;y++){let g=y/8,x=1-g;t.push([x*x*f[0]+2*x*g*o[0]+g*g*p[0],x*x*f[1]+2*x*g*o[1]+g*g*p[1]])}}t.push(i[i.length-1]);let n=[],s=0;for(let r=1;r<t.length;r++){let[a,o]=[t[r-1],t[r]],l=Math.hypot(o[0]-a[0],o[1]-a[1]);if(!l)continue;let c=s;for(;c<=l;c+=e)n.push([a[0]+(o[0]-a[0])*c/l,a[1]+(o[1]-a[1])*c/l]);s=c-l}return n}var vn=i=>new Le(i),P2=[{ground:"#a9d67f",spot:"#97c96f",path:"#f3e2c0",edge:"#d9bf92",soil:"#b98a5e",under:"#8f6748",sky:["#ffd9b8","#a8e2f5","#ffc3a0"]},{ground:"#f7deA2",spot:"#eed08c",path:"#fff3d6",edge:"#dcae72",soil:"#e0b173",under:"#b98852",sky:["#ffe0c2","#8fdcf2","#ffb79a"]},{ground:"#cfd873",spot:"#bfca60",path:"#e8bf8b",edge:"#c4935c",soil:"#a9764c",under:"#7f5638",sky:["#ffe2ad","#b4e6ee","#ffbe8c"]},{ground:"#c3cbd6",spot:"#b3bcc9",path:"#f4eee2",edge:"#a2abba",soil:"#8b93a5",under:"#666d80",sky:["#ffd2c4","#a9d3f2","#f9b0b6"]}],L2={house:[{},{wall:"#fbd7c4",roof:"#5b8f8c",door:"#d95f4c"},{wall:"#d6e6f2",roof:"#c95a5a",door:"#e6a23c"},{wall:"#fff0c2",roof:"#7a6bb0",door:"#4c8f63"}],tall:[{},{wall2:"#b9dcc6",red:"#3f7f86"},{wall2:"#f4b8b0",red:"#5a6fb0"}],shop:[{},{wall3:"#f3c98b",blue:"#d9534f"}],parasol:[{},{red:"#3d9bd6"},{red:"#f2a03d"},{red:"#4fae7a"}],hut:[{},{red:"#3d9bd6",roof2:"#e0664a"},{red:"#4fae7a",roof2:"#f2a03d"}],block:[{},{wall3:"#efc7a6"},{wall3:"#c5bfe6"}],tree:[{},{leaf:"#86bf4f",leaf3:"#a5d25c"}],balloon:[{},{red:"#4a86d9",yellow:"#7fd0c2"}],barn:[{},{red:"#3f8f8a"}]},jl=class{constructor(e){this.r=new Wl({canvas:e,antialias:!0,alpha:!0,powerPreference:"high-performance"}),this.r.shadowMap.enabled=!0,this.r.shadowMap.type=os,this.r.toneMapping=An,this.scene=new Ur,this.cam=new Gt(24,1,5,90),this.hemi=new oa("#d6e6ff","#b3a4cc",1.9),this.sun=new Ni("#fff",2.6),this.sun.castShadow=!0;let t=this.sun.shadow;t.mapSize.set(2048,2048),Object.assign(t.camera,{left:-11,right:11,top:11,bottom:-11,near:1,far:60}),t.bias=-6e-4,t.normalBias=.03,t.radius=2,this.fill=new Ni("#fff1e0",1.15),this.fill.position.set(2,3,9),this.scene.add(this.hemi,this.sun,this.sun.target,this.fill),this.mat=new mi({vertexColors:!0}),this.models={},this.cache={},this.level=null,this.bits=[],this.t=.5}async load(e){let t=await new Promise((n,s)=>new Yl().load("a/m.glb",n,r=>e(r.total?r.loaded/r.total:.5),s));for(let n of t.scene.children)this.models[n.name]=n;this.hero=this.makeHero(),this.scene.add(this.hero.g)}geo(e,t={}){let n=e+JSON.stringify(t);if(this.cache[n])return this.cache[n];let s=this.models[e],r=[];return s.traverse(a=>{if(!a.isMesh)return;let o=a.geometry.index?a.geometry.toNonIndexed():a.geometry.clone();for(let u of Object.keys(o.attributes))u!=="position"&&u!=="normal"&&o.deleteAttribute(u);let l=t[a.material.name]?vn(t[a.material.name]):a.material.color,c=o.attributes.position.count,h=new Float32Array(c*3);for(let u=0;u<c;u++)h[u*3]=l.r,h[u*3+1]=l.g,h[u*3+2]=l.b;o.setAttribute("color",new Nt(h,3)),r.push(o)}),this.cache[n]=Sp(r)}mesh(e,t,n){let s=new Lt(this.geo(e,t),n||this.mat);return s.castShadow=s.receiveShadow=!0,s}makeHero(){let e=new qt,t=new qt;e.add(t);let n={};for(let a of["body","torso","head","armL","armR","scarf"])n[a]=this.mesh(a),t.add(n[a]);this.heroMat=new mi({vertexColors:!0,emissive:"#8fb6e8",emissiveIntensity:.12});for(let a in n)n[a].material=this.heroMat;let s=new qt;n.head.add(s),s.position.set(0,.375,-.01),s.rotation.x=-.08;let r=new Lt(new pi(.62,28),new mi({color:"#a9dcf5",transparent:!0,opacity:.85}));return r.rotation.x=-Math.PI/2,r.position.y=.055,r.receiveShadow=!0,e.add(r),{g:e,b:t,P:n,hat:s,pud:r}}setHat(e){let t=this.hero.hat;t.clear();let n=[null,"hat_straw","hat_bucket","hat_cap","hat_party","hat_top","hat_cone","hat_umbrella","hat_crown"][e];if(n){let s=this.mesh(n,{},this.heroMat);e===7&&(s.castShadow=!1),t.add(s)}}pose(e,t,n,s,r,a,o){let{g:l,b:c,P:h,pud:u}=this.hero,d=.5+.5*s,f=Math.abs(Math.sin(r))*.09,p=a==="hot",y=p?Math.sin(o*34)*.02:0;l.position.set(e,0,t),c.scale.setScalar(1),c.position.set(y,.05+f,0),c.rotation.y=n,c.rotation.z=Math.sin(r)*.07+(a==="win"?Math.sin(o*9)*.12:0);let g=1+(1-s)*.35,x=1-Math.sin(r*2)*.03;h.body.scale.set(g*(.75+.25*s),(.35+.65*s)*x,g*(.75+.25*s));let S=.72*(.3+.7*s);h.torso.scale.setScalar(.6+.4*s),h.torso.position.y=S+.08*s;let A=S+.17*(.4+.6*s)+.1*s;h.scarf.position.y=A,h.scarf.scale.setScalar(.75+.25*s),h.head.position.y=A+.005,h.head.scale.setScalar(.78+.22*s),h.head.rotation.x=p?-.16:.04,h.head.rotation.z=p?Math.sin(o*20)*.05:Math.sin(o*1.7)*.03;let _=a==="win"?1.1+Math.sin(o*12)*.3:p?.9:0;for(let[T,v]of[["armL",-1],["armR",1]])h[T].position.set(v*.22*(.6+.4*s),h.torso.position.y+.05,.02),h[T].rotation.z=v*(_+Math.sin(r+(v>0?1.5:0))*.25);u.scale.setScalar(Math.max(.001,(1-s)*1.5)),u.visible=s<.985,c.visible=s>.02}clear(){this.level&&(this.scene.remove(this.level),this.level.traverse(e=>{e.userData.own&&e.geometry.dispose()})),this.level=new qt,this.scene.add(this.level),this.moving=[],this.gates=[],this.mills=[]}own(e,t,n=0,s=!1){let r=new Lt(e,new mi({color:t}));return r.userData.own=!0,r.position.y=n,r.receiveShadow=!0,r.castShadow=s,this.level.add(r),r}ribbon(e,t,n,s){let r=[],a=[];for(let h=0;h<e.length;h++){let u=e[Math.max(0,h-1)],d=e[Math.min(e.length-1,h+1)],f=Math.hypot(d[0]-u[0],d[1]-u[1])||1,p=(d[1]-u[1])/f*t,y=-(d[0]-u[0])/f*t;r.push(e[h][0]+p,0,e[h][1]+y,e[h][0]-p,0,e[h][1]-y),h&&a.push(h*2-2,h*2-1,h*2,h*2-1,h*2+1,h*2)}let o=new Pt;o.setAttribute("position",new _t(r,3)),o.setIndex(a),o.computeVertexNormals();let l=o.attributes.normal;for(let h=0;h<l.count;h++)l.setXYZ(h,0,1,0);let c=this.own(o,s,n);return c.material.side=Qt,c.material.onBeforeCompile=h=>{h.fragmentShader=h.fragmentShader.replace("#include <normal_fragment_begin>",`vec3 normal = normalize( vNormal );
vec3 nonPerturbedNormal = normal;`)},c}coolStrip(e){let t=new Pt,n=[],s=[],r=this.cn=Math.ceil(e.length/2);for(let o=0;o<r;o++){let l=Math.min(e.length-1,o*2),c=e[Math.max(0,l-1)],h=e[Math.min(e.length-1,l+1)],u=Math.hypot(h[0]-c[0],h[1]-c[1])||1,d=(h[1]-c[1])/u*.5,f=-(h[0]-c[0])/u*.5;n.push(e[l][0]+d,0,e[l][1]+f,e[l][0]-d,0,e[l][1]-f),o&&s.push(o*2-2,o*2-1,o*2,o*2-1,o*2+1,o*2)}t.setAttribute("position",new _t(n,3)),t.setIndex(s),this.cc=new Nt(new Float32Array(r*8).fill(1),4);for(let o=0;o<r*2;o++)this.cc.setW(o,0);t.setAttribute("color",this.cc),this.want=new Float32Array(r);let a=new Lt(t,new _n({color:"#5cc3ff",vertexColors:!0,transparent:!0,depthWrite:!1,side:Qt}));a.userData.own=!0,a.position.y=.033,a.renderOrder=1,this.level.add(a)}cool(e,t){for(let n=0;n<this.cn;n++)this.want[n]=t(Math.min(e.length-1,n*2)/10)?.5:0}build(e,t,n){this.clear();let s=this.theme=P2[e.c],r=n*97+5,a=()=>(r=r*16807%2147483647,r/2147483647);this.L=e;let o=(_,T,v)=>{let m=new qs;return m.moveTo(-_+v,-T),m.lineTo(_-v,-T),m.quadraticCurveTo(_,-T,_,-T+v),m.lineTo(_,T-v),m.quadraticCurveTo(_,T,_-v,T),m.lineTo(-_+v,T),m.quadraticCurveTo(-_,T,-_,T-v),m.lineTo(-_,-T+v),m.quadraticCurveTo(-_,-T,-_+v,-T),m},l=7.7,c=7.4,h=(_,T,v,m)=>{let w=new na(_,{depth:T,bevelEnabled:!1,curveSegments:10});return w.rotateX(Math.PI/2),this.own(w,m,v)};h(o(l,c,1.6),.35,0,s.ground),h(o(l-.12,c-.12,1.5),.7,-.35,s.soil),h(o(l-.5,c-.5,1.3),.5,-1.05,s.under);for(let _=0;_<16;_++){let T=this.own(new pi(.4+a()*.9,18),vn(s.ground).lerp(vn("#fffbe0"),.17),.006+_*4e-4);T.rotation.x=-Math.PI/2,T.position.x=(a()-.5)*12.4,T.position.z=(a()-.5)*11.6,T.scale.y=.7}this.ribbon(t,.62,.018,s.edge),this.ribbon(t,.5,.03,s.path);for(let[_,T]of[[t[0],.62],[t[t.length-1],.62]]){let v=this.own(new pi(T,24),s.edge,.019);v.rotation.x=-Math.PI/2,v.position.x=_[0],v.position.z=_[1],v=this.own(new pi(T-.12,24),s.path,.031),v.rotation.x=-Math.PI/2,v.position.x=_[0],v.position.z=_[1]}this.coolStrip(t);let u=[];for(let _=4;_<t.length-3;_+=5){let T=t[_-1],v=t[_+1],m=Math.hypot(v[0]-T[0],v[1]-T[1]),w=(v[0]-T[0])/m*.018,E=(v[1]-T[1])/m*.018,R=(v[1]-T[1])/m*.44,I=-(v[0]-T[0])/m*.44,[U,P]=t[_],G=[[U+R-w,P+I-E],[U-R-w,P-I-E],[U-R+w,P-I+E],[U+R+w,P+I+E]];for(let V of[0,1,2,0,2,3])u.push(G[V][0],0,G[V][1])}let d=new Pt;d.setAttribute("position",new _t(u,3)),d.setAttribute("normal",new _t(u.map((_,T)=>T%3===1?1:0),3));let f=this.own(d,s.edge,.036);f.material.side=Qt,f.material.color.multiplyScalar(1.15);for(let _ of e.props){let T=L2[_.k],v=this.mesh(_.k,T?T[Math.floor(a()*T.length)]:{});this.level.add(v);let[m,w,E]=Zl(_,.5);if(v.position.set(m,0,w),v.rotation.y=E,_.k==="mill"){let R=this.mesh("blades");R.position.set(0,3.05,1.15),R.castShadow=!1,v.add(R),this.mills.push(R)}if(_.k==="crane"){let R=this.mesh("jib");this.level.add(R),R.position.set(_.x,0,_.z),v.rotation.y=0,this.moving.push([R,_])}_.k==="balloon"&&this.moving.push([v,_])}let p=t[t.length-1],y=this.mesh("cart");y.position.set(p[0],0,p[1]-.75),this.level.add(y),(e.gates||[]).forEach((_,T)=>{let v=Math.min(t.length-2,Math.round(_.s/.1)),m=t[v-1],w=t[v+1],[E,R]=t[v],I=Math.atan2(w[0]-m[0],w[1]-m[1]),U=new qt;U.position.set(E,0,R),U.rotation.y=I;let P=this.mesh("gate"),G=this.mesh("bar");G.position.set(-1,.72,0),U.add(P,G),this.level.add(U);let V=["#ffcf3d","#ff7fb0","#7fe08a"][T%3],Y=this.mesh("panel");Y.position.set(_.x,0,_.z),this.level.add(Y);let B=new mi({color:"#3c6ea5",emissive:V,emissiveIntensity:0}),J=new Lt(this.geo("cell"),B);J.position.copy(Y.position),this.level.add(J);let X=E-Math.cos(I)*1,Q=R+Math.sin(I)*1,ce=Math.hypot(_.x-X,_.z-Q),Me=this.own(new Pi(.07,.02,ce),"#5a5568",.05);Me.position.set((_.x+X)/2,.05,(_.z+Q)/2),Me.rotation.y=Math.atan2(_.x-X,_.z-Q),Me.material.emissive=vn(V),Me.material.emissiveIntensity=0,this.gates.push({bar:G,cm:B,wire:Me,open:0})});let g=0,x=[["bush","flowers","flowers","bench"],["duck","duck","flowers"],["flowers","bush","fence","fence"],["bush","bench","bush"]][e.c];for(let _=0;_<260&&g<26;_++){let T=(a()-.5)*13.6,v=(a()-.5)*13,m=(_<60,0);if(t.some(E=>Math.hypot(E[0]-T,E[1]-v)<1.25)||e.props.some(E=>!["balloon"].includes(E.k)&&Math.hypot(E.x-T,E.z-v)<Ra[E.k].r+.45)||(e.gates||[]).some(E=>Math.hypot(E.x-T,E.z-v)<.9)||Math.hypot(p[0]-T,p[1]-v)<2)continue;let w=this.mesh(x[Math.floor(a()*x.length)]);w.position.set(T,0,v),w.rotation.y=(a()-.5)*1.2,w.scale.setScalar(.85+a()*.4),w.castShadow=w.geometry!==this.cache["bench{}"],this.level.add(w),g++}let S=this.far=new qt;this.level.add(S);let A=this.own(new is(44,34),s.ground,.002);A.rotation.x=-Math.PI/2,A.position.z=7.2,S.add(A);for(let _=0;_<20;_++){let T=_>13,v=T?-8.2-a()*1.2:8.3+a()*5,m=(a()-.5)*13;if(_%3===0&&!T){let E=this.own(new pi(.5+a()*.9,18),vn(s.ground).lerp(vn("#fffbe0"),.17),.004+_*4e-4);E.rotation.x=-Math.PI/2,E.position.x=m,E.position.z=v,E.scale.y=.7,S.add(E);continue}let w=this.mesh(T?"bush":x[Math.floor(a()*x.length)]);w.position.set(m,0,v),w.rotation.y=(a()-.5)*1.2,w.scale.setScalar(.85+a()*.4),w.castShadow=!T,S.add(w)}S.visible=!!this.tall,this.setTime(this.t)}setTime(e){this.t=e;let t=ar(e);this.sun.position.set(t[0]*28,t[1]*28,t[2]*28);let n=Math.sin(Math.PI*e),s=e<.5?vn("#ffd3a1"):vn("#ffae8c");this.sun.color.copy(s).lerp(vn("#fff6e2"),Math.pow(n,.7)),this.sun.intensity=2.7+.2*n,this.hemi.intensity=1.45+.3*n;for(let[a,o]of this.moving||[]){let[l,c,h]=Zl(o,e);a.position.x=l,a.position.z=c,a.rotation.y=h}let r=this.theme?.sky;if(r){let a=Math.pow(Math.abs(e*2-1),1.6);this.sky=[vn(r[1]).lerp(vn(e<.5?"#8fc3ee":"#a9a6ea"),a*.8).getStyle(),vn("#effaff").lerp(vn(e<.5?r[0]:r[2]),a).getStyle()]}}gate(e,t,n,s){let r=this.gates[e];r&&(r.open+=((n?1:0)-r.open)*Math.min(1,s*9),r.bar.rotation.z=r.open*1.35,r.cm.emissiveIntensity=t?.85:0,r.wire.material.emissiveIntensity=t?.8:0)}puff(e,t,n,s,r,a={}){for(let o=0;o<r;o++){let l=new Lt(this.ballG||=new ia(.06,1),new _n({color:s,transparent:!0}));l.position.set(e+(Math.random()-.5)*(a.w||.3),t,n+(Math.random()-.5)*(a.w||.3)),l.userData.v=[(Math.random()-.5)*(a.s||1.6),(a.up||1.6)*(.5+Math.random()),(Math.random()-.5)*(a.s||1.6)],l.userData.l=1,l.userData.g=a.g??5,l.scale.setScalar(.6+Math.random()*(a.big||.8)),this.scene.add(l),this.bits.push(l)}}resize(e,t,n,s){this.w=e,this.h=t,this.tall=e/t<.8,this.far&&(this.far.visible=this.tall);let r=this.sun.shadow.camera;r.bottom=this.tall?-16:-11,r.updateProjectionMatrix();let a=Math.min(devicePixelRatio||1,e*t>9e5?1.6:2);this.r.setPixelRatio(a),this.r.setSize(e,t,!1);let o=this.cam;o.aspect=e/t;let l=55*Math.PI/180,c=new D(0,Math.sin(l),Math.cos(l)),h=this.tall,u=[];for(let x of[-1,1])for(let S of[-1,1])u.push([x*(h?5:7.9),0,S*7.3]);u.push([-3,3.4,-5.5],[3,3.4,-5.5]);let d=20,f=85,p=0,y=t-n-s,g=x=>{o.position.copy(c).multiplyScalar(x),o.lookAt(0,0,0),o.clearViewOffset(),o.updateProjectionMatrix(),o.updateMatrixWorld();let S=1e9,A=-1e9,_=0;for(let T of u){let v=new D(...T).project(o);_=Math.max(_,Math.abs(v.x));let m=(1-v.y)/2*t;S=Math.min(S,m),A=Math.max(A,m)}return p=(S+A)/2-(n+y/2),_<=.985&&A-S<=y};for(let x=0;x<18;x++){let S=(d+f)/2;g(S)?f=S:d=S}g(f),o.setViewOffset(e,t,0,p,e,t),o.updateProjectionMatrix()}screen(e,t,n){let s=new D(e,t,n).project(this.cam);return[(s.x+1)/2*this.w,(1-s.y)/2*this.h]}draw(e,t){if(this.cc){let n=this.cc,s=!1;for(let r=0;r<this.cn;r++){let a=n.getW(r*2),o=this.want[r]-a;if(Math.abs(o)>.004){let l=a+o*Math.min(1,e*18);n.setW(r*2,l),n.setW(r*2+1,l),s=!0}}s&&(n.needsUpdate=!0)}for(let n of this.mills||[])n.rotation.z=t*.5;for(let n=this.bits.length;n--;){let s=this.bits[n],r=s.userData;r.l-=e*1.4,r.v[1]-=r.g*e,s.position.x+=r.v[0]*e,s.position.y=Math.max(.05,s.position.y+r.v[1]*e),s.position.z+=r.v[2]*e,s.material.opacity=Math.min(1,r.l*2),r.l<=0&&(this.scene.remove(s),s.material.dispose(),this.bits.splice(n,1))}this.r.render(this.scene,this.cam)}};var Ue=61,za=.2,tv=[0,Math.sin(55*Math.PI/180),Math.cos(55*Math.PI/180)];function Cu(i){let e=i.path,t=e[e.length-1];return i.props.concat([{k:"cartroof",x:t[0],z:t[1]-.75}])}Ra.cartroof={r:.9,p:[["b",0,.6,0,.75,.45,.45],["c",-.6,2.4,-.3,1.1,.18]]};var N2=Array.from({length:1<<Oi.length},(i,e)=>{let t=0;return Oi.forEach((n,s)=>{e>>s&1||(t+=n[2])}),t/zu<ti?1:0}),D2=Array.from({length:Ue},(i,e)=>ar(e/(Ue-1))),Ql=new Map,kp=null;function U2(i,e,t){(kp!==t||Ql.size>3e3)&&(Ql=new Map,kp=t);let n=i.k+","+i.x+","+i.z+","+(i.a||0)+","+(i.x2||0)+","+(i.z2||0)+","+(i.w||0),s=Ql.get(n);if(s)return s;let r=e.length,a=[i];s=new Uint8Array(r*Ue);for(let o=0;o<r;o++)for(let l=0;l<Ue;l++){let c=0;for(let h=0;h<Oi.length;h++)or(a,e[o][0]+Oi[h][0],Oi[h][1],e[o][1],l/(Ue-1),D2[l])&&(c|=1<<h);s[o*Ue+l]=c}return Ql.set(n,s),s}function ec(i){let e=i.P||Jl(i.path,za),t=Cu(i),n=e.length,s=new Uint8Array(n*Ue),r=new Uint8Array(n*Ue);for(let l of t){let c=U2(l,e,i.path);for(let h=0;h<r.length;h++)r[h]|=c[h]}for(let l=0;l<r.length;l++)s[l]=N2[r[l]];let a=new Uint8Array(n*Ue);for(let l=0;l<n;l++)for(let c=0;c<Ue;c++)a[l*Ue+c]=s[l*Ue+c]&&(c<1||s[l*Ue+c-1])&&(c>Ue-2||s[l*Ue+c+1])?1:0;let o=(i.gates||[]).map(l=>({i:Math.round(l.s/za),lit:Array.from({length:Ue},(c,h)=>!or(t,l.x,.85,l.z,h/(Ue-1)))}));return{P:e,n,S:s,E:a,G:o}}function Ip(i,e=ec(i),t=0){let{n,E:s,G:r}=e,a=n*Ue,o=(E,R)=>{if(E>=n)return!1;for(let I of r)if(I.i===E&&!I.lit[R])return!1;return!0},l=new Uint8Array(a),c=new Uint8Array(a),h=[];for(let E=0;E<Ue;E++)s[(n-1)*Ue+E]&&(l[(n-1)*Ue+E]=1,h.push((n-1)*Ue+E));for(;h.length;){let E=h.pop(),R=E/Ue|0,I=E%Ue,U=[];I&&U.push(E-1),I<Ue-1&&U.push(E+1),R&&o(R,I)&&U.push(E-Ue);for(let P of U)s[P]&&!l[P]&&(l[P]=1,h.push(P))}let u=i.t0==null?null:Math.round(i.t0*(Ue-1));h=[];let d=t*Ue;for(let E=0;E<Ue;E++)(u==null||E===u)&&s[d+E]&&(c[d+E]=1,h.push(d+E));for(;h.length;){let E=h.pop(),R=E/Ue|0,I=E%Ue,U=[];I&&U.push(E-1),I<Ue-1&&U.push(E+1),o(R+1,I)&&U.push(E+Ue);for(let P of U)s[P]&&!c[P]&&(c[P]=1,h.push(P))}let f=0,p=0;for(let E=0;E<a;E++)c[E]&&(f++,l[E]||p++);let y=new Float32Array(a*2).fill(1e9),g=new Int32Array(a*2).fill(-1),x=Array.from({length:Ue*14},()=>[]),S=-1;for(let E=0;E<Ue;E++)if((u==null||E===u)&&s[d+E]&&l[d+E]){let R=(d+E)*2;y[R]=y[R+1]=0,x[0].push(R,R+1)}for(let E=0;E<x.length&&S<0;E++)for(let R=0;R<x[E].length;R++){let I=x[E][R];if(y[I]!==E)continue;let U=I&1,P=I>>1,G=P/Ue|0,V=P%Ue;if(G===n-1){S=I;break}let Y=(B,J)=>{E+J<y[B]&&E+J<x.length&&(y[B]=E+J,g[B]=I,x[E+J].push(B))};o(G+1,V)&&s[P+Ue]&&Y((P+Ue)*2+U,0),V<Ue-1&&s[P+1]&&Y((P+1)*2+1,U?1:6),V&&s[P-1]&&Y((P-1)*2,U?6:1)}if(S<0){let E=0;for(let R=0;R<a;R++)c[R]&&(E=Math.max(E,R/Ue|0));return{fail:1,far:E/n}}let A=[];for(let E=S;E>=0;E=g[E])A.push([E>>1]);A.reverse();let _=0,T=0,v=0,m=[],w=-1;for(let[E]of A){let R=E/Ue|0,I=E%Ue;if(m.length){let U=I-m[m.length-1][1];if(U){_+=Math.abs(U);let P=Math.sign(U);v&&P!==v&&T++,v=P}}m.push([R,I]),w=R}return{travel:_/(Ue-1),rev:T,trap:p/Math.max(1,f),sol:m,len:n*za}}var Ca={en:{name:"Snowman in July",daily:"Street of the day",best:"Best today",record:"New best today!",row:"days in a row",soon:"Next street in",faster:"Faster!",play:"Play",levels:"Streets",hats:"Hats",next:"Next",again:"Again",street:"Street",won:"Made it!",lost:"All melted!",drag:"Drag the sun. The shadows move with it.",shade:"All of him has to be in the shade. Where the path is blue, he fits.",tap:"Tap to dash through a sunny gap. It costs him a little snow.",key:"Press Space or click to dash through a sunny gap. It costs him a little snow.",gate:"The gate opens while the sun shines on its panel.",trap:"Dead end! Dash, or turn the sun back.",hint:"Hint",ad:"Watch an ad",freeze:"Watch an ad: freeze him again",dbl:"Watch an ad: double snowflakes",skip:"Watch an ad: skip this street",hintad:"Watch an ad: show me where the sun goes",sound:"Sound",off:"Off",on:"On",back:"Back",resume:"Keep going",buy:"Buy",wear:"Wear",worn:"On",locked:"Finish the streets before it",end:"You did it! Home, and still in one piece.",card:"Postcard",cards:["Dear penguins, I overslept and now it is July. I am walking home. Town is hot. I like the shady side.","Dear penguins, I found the beach. Everyone here lies in the sun on purpose. Very strange people.","Dear penguins, the farm is all sky and hardly any shade. A cow licked me. I think she liked it.","Dear penguins, the big city! Cranes, balloons and a lot of hot pavement. I can almost smell the snow.","Dear penguins, open the freezer door. I am outside."],chapters:["Hot Town","Too Much Beach","Farm at Noon","Big City"],hat:["Bare head","Straw hat","Bucket hat","Cap","Party hat","Top hat","Ice cream","Umbrella","Crown"]},de:{name:"Snowman in July",daily:"Stra\xDFe des Tages",best:"Heute am besten",record:"Neue Bestzeit heute!",row:"Tage in Folge",soon:"N\xE4chste Stra\xDFe in",faster:"Schneller!",play:"Spielen",levels:"Stra\xDFen",hats:"H\xFCte",next:"Weiter",again:"Nochmal",street:"Stra\xDFe",won:"Geschafft!",lost:"Geschmolzen!",drag:"Zieh die Sonne. Die Schatten wandern mit.",shade:"Er muss ganz im Schatten sein. Wo der Weg blau ist, passt er hinein.",tap:"Tippe, um durch die Sonne zu flitzen. Das kostet ihn etwas Schnee.",key:"Leertaste oder Klick: Er flitzt durch die Sonne. Das kostet ihn etwas Schnee.",gate:"Die Schranke ist offen, solange die Sonne auf ihr Solarpanel scheint.",trap:"Sackgasse! Flitze los oder dreh die Sonne zur\xFCck.",hint:"Tipp",ad:"Werbung ansehen",freeze:"Werbung ansehen: wieder einfrieren",dbl:"Werbung ansehen: doppelte Schneeflocken",skip:"Werbung ansehen: Stra\xDFe \xFCberspringen",hintad:"Werbung ansehen: Zeig mir, wohin die Sonne muss",sound:"Ton",off:"Aus",on:"An",back:"Zur\xFCck",resume:"Weiterspielen",buy:"Kaufen",wear:"Aufsetzen",worn:"Auf",locked:"Schaffe erst die Stra\xDFen davor",end:"Geschafft! Zu Hause, und noch in einem St\xFCck.",card:"Postkarte",cards:["Liebe Pinguine, ich habe verschlafen, und jetzt ist Juli. Ich laufe nach Hause. Die Stadt ist hei\xDF. Ich mag die Schattenseite.","Liebe Pinguine, ich habe den Strand gefunden. Hier legen sich alle freiwillig in die Sonne. Sehr seltsame Leute.","Liebe Pinguine, auf dem Bauernhof gibt es viel Himmel und kaum Schatten. Eine Kuh hat mich abgeleckt. Ich glaube, es hat ihr geschmeckt.","Liebe Pinguine, die Gro\xDFstadt! Kr\xE4ne, Ballons und viel hei\xDFes Pflaster. Ich kann den Schnee fast riechen.","Liebe Pinguine, macht die K\xFChlt\xFCr auf. Ich stehe davor."],chapters:["Hei\xDFe Kleinstadt","Zu viel Strand","Mittags auf dem Hof","Gro\xDFstadt"],hat:["Ohne Hut","Strohhut","Fischerhut","Kappe","Partyhut","Zylinder","Eiscreme","Schirm","Krone"]},es:{name:"Snowman in July",daily:"Calle del d\xEDa",best:"Mejor de hoy",record:"\xA1Tu mejor tiempo de hoy!",row:"d\xEDas seguidos",soon:"Pr\xF3xima calle en",faster:"\xA1M\xE1s r\xE1pido!",play:"Jugar",levels:"Calles",hats:"Sombreros",next:"Siguiente",again:"Otra vez",street:"Calle",won:"\xA1Lo logr\xF3!",lost:"\xA1Se derriti\xF3!",drag:"Arrastra el sol. Las sombras se mueven con \xE9l.",shade:"Tiene que estar entero a la sombra. Donde el camino es azul, cabe.",tap:"Toca para cruzar corriendo una zona de sol. Le cuesta un poco de nieve.",key:"Espacio o clic para cruzar corriendo una zona de sol. Le cuesta un poco de nieve.",gate:"La barrera se abre mientras el sol da en su panel.",trap:"\xA1Sin salida! Corre o haz retroceder el sol.",hint:"Pista",ad:"Ver un anuncio",freeze:"Ver un anuncio: congelarlo de nuevo",dbl:"Ver un anuncio: el doble de copos",skip:"Ver un anuncio: saltar esta calle",hintad:"Ver un anuncio: mu\xE9strame ad\xF3nde va el sol",sound:"Sonido",off:"No",on:"S\xED",back:"Volver",resume:"Continuar",buy:"Comprar",wear:"Poner",worn:"Puesto",locked:"Termina antes las calles anteriores",end:"\xA1Lo lograste! En casa y de una pieza.",card:"Postal",cards:["Queridos ping\xFCinos: me qued\xE9 dormido y ya es julio. Vuelvo a casa andando. En el pueblo hace calor. Me gusta el lado de la sombra.","Queridos ping\xFCinos: encontr\xE9 la playa. Aqu\xED todos se tumban al sol a prop\xF3sito. Qu\xE9 gente tan rara.","Queridos ping\xFCinos: en la granja hay mucho cielo y casi nada de sombra. Una vaca me lami\xF3. Creo que le gust\xF3.","Queridos ping\xFCinos: \xA1la gran ciudad! Gr\xFAas, globos y mucho pavimento caliente. Casi puedo oler la nieve.","Queridos ping\xFCinos: abran la puerta del congelador. Estoy fuera."],chapters:["Pueblo caluroso","Demasiada playa","Mediod\xEDa en la granja","La gran ciudad"],hat:["Sin sombrero","De paja","De pescador","Gorra","De fiesta","De copa","Helado","Paraguas","Corona"]},fr:{name:"Snowman in July",daily:"Rue du jour",best:"Meilleur temps du jour",record:"Nouveau record du jour !",row:"jours de suite",soon:"Prochaine rue dans",faster:"Plus vite !",play:"Jouer",levels:"Rues",hats:"Chapeaux",next:"Suivant",again:"Encore",street:"Rue",won:"R\xE9ussi !",lost:"Tout fondu !",drag:"Fais glisser le soleil. Les ombres bougent avec lui.",shade:"Il doit \xEAtre tout entier \xE0 l\u2019ombre. L\xE0 o\xF9 le chemin est bleu, il tient.",tap:"Touche l\u2019\xE9cran pour foncer \xE0 travers le soleil. Il y perd un peu de neige.",key:"Espace ou clic pour foncer \xE0 travers le soleil. Il y perd un peu de neige.",gate:"La barri\xE8re s\u2019ouvre tant que le soleil \xE9claire son panneau.",trap:"Impasse ! Fonce ou ram\xE8ne le soleil en arri\xE8re.",hint:"Indice",ad:"Regarder une pub",freeze:"Regarder une pub : le regeler",dbl:"Regarder une pub : doubler les flocons",skip:"Regarder une pub : passer cette rue",hintad:"Regarder une pub : montre-moi o\xF9 mettre le soleil",sound:"Son",off:"Non",on:"Oui",back:"Retour",resume:"Continuer",buy:"Acheter",wear:"Mettre",worn:"Port\xE9",locked:"Termine d\u2019abord les rues pr\xE9c\xE9dentes",end:"Bravo ! \xC0 la maison, et en un seul morceau.",card:"Carte postale",cards:["Chers pingouins, je me suis r\xE9veill\xE9 trop tard : on est en juillet. Je rentre \xE0 pied. Il fait chaud en ville. J\u2019aime le c\xF4t\xE9 ombre.","Chers pingouins, j\u2019ai trouv\xE9 la plage. Ici, tout le monde s\u2019allonge au soleil expr\xE8s. Dr\xF4les de gens.","Chers pingouins, \xE0 la ferme il y a beaucoup de ciel et presque pas d\u2019ombre. Une vache m\u2019a l\xE9ch\xE9. Je crois qu\u2019elle a aim\xE9.","Chers pingouins, la grande ville ! Des grues, des ballons et beaucoup de trottoirs br\xFBlants. Je sens presque la neige.","Chers pingouins, ouvrez la porte du cong\xE9lateur. Je suis devant."],chapters:["Ville br\xFBlante","Trop de plage","Midi \xE0 la ferme","La grande ville"],hat:["T\xEAte nue","De paille","Bob","Casquette","De f\xEAte","Haut-de-forme","Glace","Parapluie","Couronne"]},pt:{name:"Snowman in July",daily:"Rua do dia",best:"Melhor de hoje",record:"Novo recorde de hoje!",row:"dias seguidos",soon:"Pr\xF3xima rua em",faster:"Mais r\xE1pido!",play:"Jogar",levels:"Ruas",hats:"Chap\xE9us",next:"Pr\xF3xima",again:"De novo",street:"Rua",won:"Conseguiu!",lost:"Derreteu!",drag:"Arraste o sol. As sombras se movem com ele.",shade:"Ele tem que ficar inteiro na sombra. Onde o caminho \xE9 azul, ele cabe.",tap:"Toque para correr por um trecho de sol. Custa um pouco de neve.",key:"Espa\xE7o ou clique para correr por um trecho de sol. Custa um pouco de neve.",gate:"A cancela abre enquanto o sol bate no painel dela.",trap:"Sem sa\xEDda! Corra ou volte o sol.",hint:"Dica",ad:"Ver um an\xFAncio",freeze:"Ver um an\xFAncio: congelar de novo",dbl:"Ver um an\xFAncio: dobrar os flocos",skip:"Ver um an\xFAncio: pular esta rua",hintad:"Ver um an\xFAncio: mostre para onde vai o sol",sound:"Som",off:"N\xE3o",on:"Sim",back:"Voltar",resume:"Continuar",buy:"Comprar",wear:"Usar",worn:"Em uso",locked:"Termine antes as ruas anteriores",end:"Voc\xEA conseguiu! Em casa e inteiro.",card:"Cart\xE3o-postal",cards:["Queridos pinguins, dormi demais e j\xE1 \xE9 julho. Estou voltando a p\xE9 para casa. A cidade est\xE1 quente. Gosto do lado da sombra.","Queridos pinguins, encontrei a praia. Aqui todos se deitam no sol de prop\xF3sito. Gente muito estranha.","Queridos pinguins, na fazenda h\xE1 muito c\xE9u e quase nenhuma sombra. Uma vaca me lambeu. Acho que ela gostou.","Queridos pinguins, a cidade grande! Guindastes, bal\xF5es e muito asfalto quente. Quase sinto o cheiro da neve.","Queridos pinguins, abram a porta do freezer. Estou aqui fora."],chapters:["Cidade quente","Praia demais","Meio-dia na fazenda","Cidade grande"],hat:["Sem chap\xE9u","De palha","De pescador","Bon\xE9","De festa","Cartola","Sorvete","Guarda-chuva","Coroa"]},it:{name:"Snowman in July",daily:"Strada del giorno",best:"Migliore di oggi",record:"Nuovo record di oggi!",row:"giorni di fila",soon:"Prossima strada tra",faster:"Pi\xF9 veloce!",play:"Gioca",levels:"Strade",hats:"Cappelli",next:"Avanti",again:"Ancora",street:"Strada",won:"Ce l\u2019ha fatta!",lost:"Tutto sciolto!",drag:"Trascina il sole. Le ombre si muovono con lui.",shade:"Deve stare tutto all\u2019ombra. Dove la strada \xE8 blu, ci sta.",tap:"Tocca per correre attraverso il sole. Gli costa un po\u2019 di neve.",key:"Spazio o clic per correre attraverso il sole. Gli costa un po\u2019 di neve.",gate:"La sbarra resta aperta finch\xE9 il sole illumina il suo pannello.",trap:"Vicolo cieco! Corri o riporta indietro il sole.",hint:"Aiuto",ad:"Guarda uno spot",freeze:"Guarda uno spot: ricongelalo",dbl:"Guarda uno spot: raddoppia i fiocchi",skip:"Guarda uno spot: salta questa strada",hintad:"Guarda uno spot: mostrami dove va il sole",sound:"Audio",off:"No",on:"S\xEC",back:"Indietro",resume:"Continua",buy:"Compra",wear:"Indossa",worn:"Indossato",locked:"Prima finisci le strade precedenti",end:"Ce l\u2019hai fatta! A casa, e tutto intero.",card:"Cartolina",cards:["Cari pinguini, ho dormito troppo e ora \xE8 luglio. Torno a casa a piedi. In citt\xE0 fa caldo. Mi piace il lato in ombra.","Cari pinguini, ho trovato la spiaggia. Qui tutti si sdraiano al sole apposta. Gente molto strana.","Cari pinguini, alla fattoria c\u2019\xE8 tanto cielo e quasi niente ombra. Una mucca mi ha leccato. Credo che le sia piaciuto.","Cari pinguini, la grande citt\xE0! Gru, mongolfiere e tanto asfalto bollente. Sento quasi l\u2019odore della neve.","Cari pinguini, aprite la porta del congelatore. Sono qui fuori."],chapters:["Citt\xE0 bollente","Troppa spiaggia","Mezzogiorno in fattoria","La grande citt\xE0"],hat:["Senza cappello","Di paglia","Da pescatore","Berretto","Da festa","Cilindro","Gelato","Ombrello","Corona"]}};var tc="snowman-in-july";var cr=null,Pp=!1,ku=!1,Dp=!1,Pu=!1,Iu=-1,F2=()=>new Promise((i,e)=>{let t=document.createElement("script");t.src="https://sdk.crazygames.com/crazygames-sdk-v3.js",t.onload=i,t.onerror=e,document.head.append(t)}),O2=(i,e)=>Promise.race([i,new Promise((t,n)=>setTimeout(()=>n(new Error("late")),e))]),lr=i=>{if(cr)try{let e=i(cr.game);e&&e.catch&&e.catch(()=>{})}catch{}},Lp=0,Np=0,Lu=()=>{if(clearTimeout(Np),!Dp||Pu===ku)return;let i=1100-(Date.now()-Lp);if(i>0){Np=setTimeout(Lu,i);return}Lp=Date.now(),ku=Pu,lr(e=>ku?e.gameplayStart():e.gameplayStop())},Je={lang:"en",mobile:!1,audio:!0,paused:!1,canReward:!1,onAudio(){},onPause(){},async init(){this.mobile=matchMedia("(pointer:coarse)").matches;let i=navigator.language;try{await O2(F2().then(()=>window.CrazyGames.SDK.init()),6e3);let e=window.CrazyGames.SDK;if(e.environment==="disabled")throw 0;cr=e,lr(s=>s.loadingStart());let t=e.user.systemInfo;i=t.locale||i,this.mobile=t.device.type!=="desktop";let n=s=>{this.audio=!(s&&s.muteAudio),this.onAudio()};this.audio=!(e.game.settings&&e.game.settings.muteAudio),e.game.addSettingsChangeListener(n)}catch{}this.lang=(i||"en").slice(0,2).toLowerCase()},progress(){},ready(){return Dp=!0,lr(i=>i.loadingStop()),Lu(),Promise.resolve()},say(i){Pu=i==="gameplay_started",Lu()},async load(){let i=null;try{if(!cr)throw 0;i=cr.data.getItem(tc)}catch{Pp=!0;try{i=localStorage.getItem(tc+"-here")}catch{}}try{return i?JSON.parse(i):null}catch{return null}},save(i){let e=JSON.stringify(i);try{Pp?localStorage.setItem(tc+"-here",e):cr.data.setItem(tc,e)}catch{}let t=i.stars.filter(n=>n>0).length;if(t!==Iu){let n=Iu<0;Iu=t,lr(s=>s.reportGameCompletedPercentage(Math.round(t/40*100))),lr(s=>s.setGameContext({streetsDone:t})),!n&&t&&t%10===0&&lr(s=>s.happytime())}},between(){return Promise.resolve(!1)},reward(){return Promise.resolve(!1)}};var nn,ka,nc,hr={},fs,Nu=null,wt={on:!0,async load(i){try{nn=new(window.AudioContext||window.webkitAudioContext)}catch{return}ka=nn.createGain(),ka.connect(nn.destination),nc=nn.createGain(),nc.gain.value=.32,nc.connect(ka),this.apply(),await Promise.all(i.map(e=>this.get(e)))},async get(i){if(hr[i]||!nn)return hr[i];try{let e=await fetch("a/"+i+".mp3");hr[i]=await nn.decodeAudioData(await e.arrayBuffer())}catch{}return hr[i]},apply(){if(!nn)return;let i=this.on&&Je.audio&&!Je.paused&&!document.hidden;ka.gain.value=i?1:0,i?nn.resume&&nn.resume().catch(()=>{}):nn.suspend&&nn.suspend().catch(()=>{})},play(i,e=1,t=1){if(!nn||!hr[i]||nn.state!=="running")return;let n=nn.createBufferSource(),s=nn.createGain();n.buffer=hr[i],n.playbackRate.value=t,s.gain.value=e,n.connect(s),s.connect(ka),n.start()},async music(i){if(Nu===i)return;Nu=i;let e=await this.get(i);if(!(Nu!==i||!e)){if(fs)try{fs.stop()}catch{}fs=nn.createBufferSource(),fs.buffer=e,fs.loop=!0,fs.connect(nc),fs.start()}},wake(){this.apply()}};var ni=[{c:0,path:[[-2.85,5.2],[-2.85,.55],[2.15,.55],[2.15,-4.2]],props:[{k:"tree",x:-4.55,z:2.85,a:0},{k:"poplar",x:-4.4,z:1,a:0},{k:"parasol",x:.1,z:-1.75,a:0},{k:"poplar",x:-5.4,z:-1.4,a:0},{k:"poplar",x:.35,z:-4.65,a:0},{k:"poplar",x:-.85,z:-1,a:0},{k:"tree",x:-2.45,z:-1.15,a:0},{k:"parasol",x:-1.4,z:-2.2,a:0},{k:"parasol",x:.35,z:-3.25,a:0},{k:"parasol",x:-1.95,z:-4.15,a:0}],gates:[],t0:.7666666666666667,sol:[[0,.767],[2.8,.767],[2.8,.783],[3.4,.783],[3.4,.8],[3.8,.8],[3.8,.817],[4,.817],[4,.833],[4.2,.833],[4.2,.85],[4.4,.85],[4.4,.867],[4.6,.867],[4.6,.9],[4.8,.9],[4.8,.917],[5,.917],[5,.933],[5.2,.933],[5.2,.95],[5.8,.95],[5.8,.967],[6,.967],[6,.983],[12.4,.983],[12.4,1],[13.6,1]]},{c:0,path:[[3.9,5.2],[3.9,.1],[-2.6,.1],[-2.6,-4.2]],props:[{k:"parasol",x:-1.05,z:-1.3,a:0},{k:"poplar",x:5.1,z:2.6,a:0},{k:"tree",x:5,z:-.6,a:0},{k:"parasol",x:4.9,z:1.55,a:0},{k:"poplar",x:1.2,z:-1.2,a:0},{k:"poplar",x:0,z:-2.05,a:0},{k:"poplar",x:4.1,z:-3.2,a:0},{k:"parasol",x:3.2,z:-1.3,a:0},{k:"poplar",x:-.7,z:-4.65,a:0},{k:"parasol",x:4,z:-2.05,a:0},{k:"house",x:1.35,z:-4,a:0}],gates:[],t0:.2833333333333333,sol:[[0,.283],[7,.283],[7,.233],[7.2,.233],[7.2,.2],[7.4,.2],[7.4,.183],[7.6,.183],[7.6,.167],[9.4,.167],[9.4,.133],[9.6,.133],[9.6,.1],[9.8,.1],[9.8,.083],[10,.083],[10,.067],[10.2,.067],[10.2,.05],[10.4,.05],[10.4,.033],[10.6,.033],[10.6,.017],[15.2,.017]]},{c:0,path:[[3.5,5.2],[3.5,1.05],[-2.45,1.05],[-2.45,-4.2]],props:[{k:"poplar",x:6,z:-.15,a:0},{k:"tree",x:3.9,z:-.15,a:0},{k:"house",x:5.95,z:3.05,a:0},{k:"stall",x:-.75,z:-.65,a:.2},{k:"poplar",x:-.25,z:-4,a:0},{k:"poplar",x:1.65,z:-.3,a:0},{k:"tall",x:2.4,z:-3.6,a:0},{k:"tree",x:.5,z:-5.65,a:0},{k:"poplar",x:2.4,z:-1.45,a:0}],gates:[],t0:.21666666666666667,sol:[[0,.217],[2.4,.217],[2.4,.2],[2.8,.2],[2.8,.183],[3,.183],[3,.167],[3.2,.167],[3.2,.15],[3.4,.15],[3.4,.133],[3.6,.133],[3.6,.117],[3.8,.117],[3.8,.083],[4,.083],[4,.05],[4.2,.05],[4.2,.033],[4.4,.033],[4.4,.017],[4.6,.017],[4.6,0],[14.6,0]]},{c:0,path:[[3.8,5.2],[3.8,3],[-2.3,3],[-2.3,-1.45],[2.55,-1.45],[2.55,-4.2]],props:[{k:"poplar",x:2.5,z:1.7,a:0},{k:"poplar",x:-1,z:-.25,a:0},{k:"poplar",x:.3,z:-3.1,a:0},{k:"parasol",x:.7,z:-4.1,a:0},{k:"poplar",x:.6,z:1.2,a:0},{k:"house",x:-1.4,z:-5.55,a:0},{k:"parasol",x:-.85,z:.95,a:0},{k:"parasol",x:-.75,z:-2.5,a:0},{k:"poplar",x:2.45,z:.4,a:0}],gates:[],t0:.65,sol:[[0,.65],[3,.65],[3,.633],[3.2,.633],[3.2,.567],[3.4,.567],[3.4,.517],[3.6,.517],[3.6,.467],[3.8,.467],[3.8,.433],[4,.433],[4,.4],[4.2,.4],[4.2,.367],[4.4,.367],[4.4,.333],[4.6,.333],[4.6,.317],[4.8,.317],[4.8,.283],[5,.283],[5,.25],[5.2,.25],[5.2,.233],[5.4,.233],[5.4,.217],[10.6,.217],[10.6,.2],[11,.2],[11,.183],[13.6,.183],[13.6,.217],[13.8,.217],[13.8,.267],[14,.267],[14,.317],[14.2,.317],[14.2,.367],[14.4,.367],[14.4,.417],[14.6,.417],[14.6,.467],[14.8,.467],[14.8,.517],[15,.517],[15,.567],[15.2,.567],[15.2,.617],[15.4,.617],[15.4,.667],[15.6,.667],[15.6,.717],[15.8,.717],[15.8,.75],[16,.75],[16,.783],[16.2,.783],[16.2,.817],[16.4,.817],[16.4,.85],[16.6,.85],[16.6,.883],[16.8,.883],[16.8,.917],[19,.917]]},{c:0,path:[[-3.9,5.2],[-3.9,3.4],[3.85,3.4],[3.85,-1.8],[-2.1,-1.8],[-2.1,-4.2]],props:[{k:"parasol",x:-2.75,z:1.9,a:0},{k:"parasol",x:.55,z:-3,a:0},{k:"parasol",x:2.5,z:1.35,a:0},{k:"parasol",x:2.55,z:-.35,a:0},{k:"poplar",x:1.35,z:.85,a:0},{k:"parasol",x:-1.25,z:2.15,a:0},{k:"tall",x:-4.75,z:1.65,a:0},{k:"poplar",x:2,z:-3.05,a:0},{k:"parasol",x:-.85,z:-3.9,a:0},{k:"parasol",x:-.2,z:2.05,a:0},{k:"tree",x:-2.8,z:.05,a:0},{k:"parasol",x:-.4,z:-5.4,a:0},{k:"poplar",x:1.4,z:2.1,a:0},{k:"poplar",x:1.6,z:-4.5,a:0}],gates:[],t0:.7333333333333333,sol:[[0,.733],[13,.733],[13,.75],[18,.75],[18,.717],[18.2,.717],[18.2,.667],[18.4,.667],[18.4,.6],[18.6,.6],[18.6,.533],[18.8,.533],[18.8,.467],[19,.467],[19,.4],[19.2,.4],[19.2,.367],[19.4,.367],[19.4,.35],[20.4,.35],[20.4,.333],[21,.333],[21,.3],[21.2,.3],[21.2,.283],[21.4,.283],[21.4,.233],[21.8,.233]]},{c:0,path:[[3.25,5.2],[3.25,3.1],[-1.85,3.1],[-1.85,-1.9],[2.4,-1.9],[2.4,-4.2]],props:[{k:"house",x:5.45,z:3.2,a:0},{k:"parasol",x:2.9,z:2.05,a:0},{k:"tree",x:4.1,z:1.15,a:0},{k:"parasol",x:.95,z:1.6,a:0},{k:"parasol",x:.95,z:-3.6,a:0},{k:"tall",x:-3.95,z:.05,a:0},{k:"poplar",x:-1.8,z:-3.7,a:0},{k:"parasol",x:-2.6,z:-2.45,a:0},{k:"parasol",x:-.65,z:-3.5,a:0},{k:"poplar",x:-4.4,z:-2.25,a:0},{k:"tree",x:2.2,z:.9,a:0},{k:"parasol",x:-3.1,z:-4.05,a:0},{k:"house",x:-.25,z:-6.4,a:0},{k:"tree",x:-4.65,z:-4.1,a:0},{k:"parasol",x:-.25,z:1.25,a:0}],gates:[],t0:.26666666666666666,sol:[[0,.267],[4.2,.267],[4.2,.85],[10.2,.85],[10.2,.817],[17.4,.817]]},{c:0,path:[[-4,5.2],[-4,2.75],[3.05,2.75],[3.05,-2.15],[-2.15,-2.15],[-2.15,-4.2]],props:[{k:"poplar",x:-3.7,z:1.5,a:0},{k:"tree",x:-2.1,z:1,a:0},{k:"poplar",x:1.55,z:-.75,a:0},{k:"parasol",x:0,z:1.15,a:0},{k:"poplar",x:.35,z:-3.35,a:0},{k:"tall",x:-4.8,z:-4.8,a:0},{k:"poplar",x:-.85,z:.15,a:0}],gates:[],t0:.4666666666666667,sol:[[0,.467],[2.4,.467],[2.4,.317],[4.4,.317],[4.4,.333],[6.6,.333],[6.6,.383],[6.8,.383],[6.8,.4],[7,.4],[7,.417],[7.2,.417],[7.2,.45],[7.4,.45],[7.4,.467],[7.6,.467],[7.6,.5],[7.8,.5],[7.8,.517],[8,.517],[8,.55],[8.2,.55],[8.2,.567],[8.4,.567],[8.4,.6],[8.6,.6],[8.6,.617],[8.8,.617],[8.8,.65],[9,.65],[9,.667],[9.4,.667],[9.4,.683],[10,.683],[10,.7],[10.2,.7],[10.2,.717],[10.6,.717],[10.6,.733],[10.8,.733],[10.8,.767],[11,.767],[11,.783],[11.2,.783],[11.2,.8],[12,.8],[12,.817],[12.2,.817],[12.2,.833],[12.6,.833],[12.6,.85],[12.8,.85],[12.8,.867],[13,.867],[13,.883],[13.2,.883],[13.2,.9],[15,.9],[15,1],[20.4,1]]},{c:0,path:[[-3.85,5.2],[-3.85,3.3],[2.3,3.3],[2.3,-1.8],[-2.55,-1.8],[-2.55,-4.2]],props:[{k:"parasol",x:.6,z:1.55,a:0},{k:"parasol",x:-.8,z:2.15,a:0},{k:"parasol",x:.95,z:.25,a:0},{k:"poplar",x:-.9,z:-3.1,a:0},{k:"tall",x:4.7,z:-3.1,a:0},{k:"shop",x:-.45,z:5.85,a:0},{k:"tall",x:-5.4,z:.9,a:0},{k:"tall",x:-5.5,z:-5,a:0}],gates:[],t0:.75,sol:[[0,.75],[3,.75],[3,.767],[3.2,.767],[3.2,.783],[3.4,.783],[3.4,.8],[3.6,.8],[3.6,.817],[3.8,.817],[3.8,.833],[4,.833],[4,.85],[4.2,.85],[4.2,.867],[4.4,.867],[4.4,.883],[4.8,.883],[4.8,.9],[5,.9],[5,.917],[5.4,.917],[5.4,.933],[5.8,.933],[5.8,.95],[6.4,.95],[6.4,.967],[6.6,.967],[6.6,.983],[7.4,.983],[7.4,.85],[7.8,.85],[7.8,.833],[9,.833],[9,.8],[9.2,.8],[9.2,.783],[9.8,.783],[9.8,.8],[10.2,.8],[10.2,.817],[10.4,.817],[10.4,.833],[10.6,.833],[10.6,.85],[11,.85],[11,.867],[11.2,.867],[11.2,.883],[11.4,.883],[11.4,.9],[11.8,.9],[11.8,.917],[12,.917],[12,.933],[14.4,.933],[14.4,.95],[19,.95]]},{c:0,path:[[2.8,5.2],[2.8,2.35],[-3.9,2.35],[-3.9,-1.6],[2.7,-1.6],[2.7,-4.2]],props:[{k:"tree",x:2.45,z:.85,a:0},{k:"tree",x:-1.95,z:-.05,a:0},{k:"poplar",x:-.5,z:-2.9,a:0},{k:"tall",x:5.55,z:-2.2,a:0},{k:"parasol",x:-.25,z:1,a:0},{k:"poplar",x:4.1,z:.75,a:0},{k:"poplar",x:.45,z:.15,a:0},{k:"poplar",x:4.45,z:2.2,a:0},{k:"poplar",x:.9,z:-5.55,a:0},{k:"tree",x:.9,z:-3.45,a:0},{k:"tall",x:-2.4,z:-3.85,a:0}],gates:[],t0:.25,sol:[[0,.25],[4.6,.25],[4.6,.217],[4.8,.217],[4.8,.183],[5,.183],[5,.15],[5.2,.15],[5.2,.117],[5.6,.117],[5.6,.1],[6,.1],[6,.083],[6.2,.083],[6.2,.067],[6.4,.067],[6.4,.05],[7,.05],[7,.033],[9,.033],[9,.017],[10.6,.017],[10.6,.133],[11.4,.133],[11.4,.117],[11.6,.117],[11.6,.1],[11.8,.1],[11.8,.083],[15.6,.083],[15.6,.1],[15.8,.1],[15.8,.117],[16,.117],[16,.15],[16.2,.15],[16.2,.167],[16.4,.167],[16.4,.2],[16.6,.2],[16.6,.217],[16.8,.217],[16.8,.233],[17,.233],[17,.283],[17.2,.283],[17.2,.317],[17.4,.317],[17.4,.383],[17.6,.383],[17.6,.433],[17.8,.433],[17.8,.483],[18,.483],[18,.533],[18.2,.533],[18.2,.6],[18.4,.6],[18.4,.633],[18.6,.633],[18.6,.683],[19,.683],[19,.7],[20.2,.7],[20.2,.717],[20.6,.717],[20.6,.75],[21.2,.75],[21.2,.8],[21.4,.8]]},{c:0,path:[[-2.7,5.2],[-2.7,3.25],[2.15,3.25],[2.15,-2.45],[-3.7,-2.45],[-3.7,-4.2]],props:[{k:"tree",x:-2,z:.1,a:0},{k:"parasol",x:1.15,z:-1.45,a:0},{k:"poplar",x:-1.3,z:1.55,a:0},{k:"poplar",x:.85,z:-4.35,a:0},{k:"parasol",x:.3,z:1.7,a:0},{k:"parasol",x:-2.4,z:-3.9,a:0},{k:"parasol",x:.85,z:.3,a:0},{k:"tall",x:-.95,z:-6.25,a:0}],gates:[],t0:.3333333333333333,sol:[[0,.333],[1.2,.333],[1.2,.317],[2.8,.317],[2.8,.383],[3,.383],[3,.433],[3.2,.433],[3.2,.483],[3.4,.483],[3.4,.533],[3.6,.533],[3.6,.583],[3.8,.583],[3.8,.633],[4,.633],[4,.667],[4.2,.667],[4.2,.7],[4.4,.7],[4.4,.717],[4.6,.717],[4.6,.733],[4.8,.733],[4.8,.767],[5,.767],[5,.783],[6.8,.783],[6.8,.8],[7.8,.8],[7.8,.767],[9.4,.767],[9.4,.733],[9.6,.733],[9.6,.683],[14.2,.683],[14.2,.667],[14.4,.667],[14.4,.633],[16.6,.633],[16.6,.6],[18.8,.6]]},{c:1,path:[[-3.8,5.2],[-3.8,2.35],[2.05,2.35],[2.05,-1.55],[-2.85,-1.55],[-2.85,-4.2]],props:[{k:"tower",x:-4.55,z:-3.65,a:0},{k:"tower",x:-.3,z:.15,a:0},{k:"tower",x:-4.8,z:-5.4,a:0},{k:"parasol",x:-.15,z:-3.45,a:0}],gates:[],t0:.21666666666666667,sol:[[0,.217],[1.2,.217],[1.2,.2],[1.6,.2],[1.6,.183],[1.8,.183],[1.8,.167],[2,.167],[2,.15],[4.6,.15],[4.6,.183],[4.8,.183],[4.8,.2],[5,.2],[5,.233],[5.2,.233],[5.2,.267],[5.4,.267],[5.4,.3],[5.6,.3],[5.6,.333],[5.8,.333],[5.8,.367],[6,.367],[6,.417],[6.2,.417],[6.2,.45],[6.4,.45],[6.4,.5],[6.6,.5],[6.6,.533],[6.8,.533],[6.8,.567],[7,.567],[7,.617],[7.2,.617],[7.2,.65],[7.4,.65],[7.4,.683],[7.6,.683],[7.6,.717],[7.8,.717],[7.8,.75],[8,.75],[8,.767],[8.2,.767],[8.2,.8],[8.4,.8],[8.4,.833],[8.6,.833],[8.6,.85],[8.8,.85],[8.8,.883],[9,.883],[9,.9],[9.2,.9],[9.2,.917],[9.8,.917],[9.8,.933],[10.2,.933],[10.2,.95],[15.8,.95],[15.8,.933],[18.8,.933]]},{c:1,path:[[3.3,5.2],[3.3,2.3],[-3.85,2.3],[-3.85,-1.9],[2.9,-1.9],[2.9,-4.2]],props:[{k:"tower",x:1.35,z:-3.55,a:0},{k:"tower",x:1,z:.65,a:0},{k:"parasol",x:.65,z:-5.1,a:0},{k:"tower",x:-5.2,z:-2.2,a:0},{k:"water",x:-3.25,z:-4,a:0},{k:"water",x:-5.5,z:-4.6,a:0},{k:"hut",x:-1.1,z:-5.15,a:0},{k:"parasol",x:-2.7,z:.35,a:0}],gates:[],t0:.7333333333333333,sol:[[0,.733],[1.6,.733],[1.6,.75],[2,.75],[2,.767],[2.2,.767],[2.2,.783],[3.8,.783],[3.8,.933],[5.2,.933],[5.2,.917],[5.8,.917],[5.8,.9],[6.2,.9],[6.2,.883],[6.6,.883],[6.6,.867],[7,.867],[7,.85],[7.2,.85],[7.2,.833],[7.4,.833],[7.4,.817],[7.6,.817],[7.6,.8],[8,.8],[8,.783],[8.2,.783],[8.2,.767],[8.4,.767],[8.4,.75],[8.8,.75],[8.8,.733],[9,.733],[9,.717],[9.2,.717],[9.2,.7],[13.8,.7],[13.8,.717],[14,.717],[14,.733],[14.2,.733],[14.2,.767],[14.4,.767],[14.4,.783],[14.6,.783],[14.6,.8],[14.8,.8],[14.8,.817],[15,.817],[15,.833],[15.2,.833],[15.2,.85],[15.4,.85],[15.4,.867],[15.8,.867],[15.8,.883],[16,.883],[16,.9],[16.4,.9],[16.4,.917],[16.6,.917],[16.6,.933],[18.4,.933],[18.4,.95],[18.8,.95],[18.8,.967],[19.2,.967],[19.2,.983],[19.6,.983],[19.6,1],[22,1]]},{c:1,path:[[-3,5.2],[-3,2.8],[2.2,2.8],[2.2,-2],[-1.9,-2],[-1.9,-4.2]],props:[{k:"tower",x:1.95,z:-4.1,a:0},{k:"parasol",x:-.1,z:1.55,a:0},{k:"parasol",x:-1.9,z:1.65,a:0},{k:"tower",x:.4,z:-6.4,a:0},{k:"hut",x:-4.5,z:4.15,a:.5},{k:"parasol",x:-5.25,z:2.65,a:0},{k:"hut",x:-3.9,z:1.7,a:0},{k:"parasol",x:1.1,z:.85,a:0},{k:"hut",x:-1.2,z:.05,a:0},{k:"palm",x:-5.8,z:-.25,a:0}],gates:[],t0:.9,sol:[[0,.9],[1.4,.9],[1.4,.883],[4,.883],[4,.9],[4.2,.9],[4.2,.917],[4.6,.917],[4.6,.933],[4.8,.933],[4.8,.95],[7.2,.95],[7.2,.783],[7.4,.783],[7.4,.55],[13.2,.55],[13.2,.533],[13.4,.533],[13.4,.517],[13.6,.517],[13.6,.5],[13.8,.5],[13.8,.483],[14,.483],[14,.45],[14.2,.45],[14.2,.433],[14.4,.433],[14.4,.417],[14.6,.417],[14.6,.4],[14.8,.4],[14.8,.383],[15,.383],[15,.367],[15.2,.367],[15.2,.35],[15.4,.35],[15.4,.333],[15.6,.333],[15.6,.317],[15.8,.317],[15.8,.3],[16.2,.3],[16.2,.283],[16.6,.283],[16.6,.267],[16.8,.267],[16.8,.25],[17.2,.25],[17.2,.233],[17.4,.233]]},{c:1,path:[[-3.7,5.2],[-3.7,2.55],[2.05,2.55],[2.05,-1.4],[-3.2,-1.4],[-3.2,-4.2]],props:[{k:"tower",x:-4,z:1.3,a:0},{k:"board",x:.3,z:.7,a:0},{k:"tower",x:.25,z:-4.05,a:0},{k:"water",x:.05,z:-6,a:0},{k:"parasol",x:-2.45,z:1.05,a:0},{k:"water",x:1.95,z:-3.2,a:0}],gates:[],t0:.48333333333333334,sol:[[0,.483],[2.6,.483],[2.6,.467],[3.6,.467],[3.6,.367],[7.2,.367],[7.2,.417],[7.4,.417],[7.4,.467],[7.6,.467],[7.6,.5],[7.8,.5],[7.8,.55],[8,.55],[8,.583],[8.2,.583],[8.2,.6],[8.4,.6],[8.4,.617],[13,.617],[13,.6],[13.2,.6],[13.2,.567],[13.4,.567],[13.4,.533],[13.6,.533],[13.6,.5],[13.8,.5],[13.8,.467],[14,.467],[14,.433],[14.2,.433],[14.2,.4],[14.4,.4],[14.4,.367],[14.6,.367],[14.6,.35],[14.8,.35],[14.8,.317],[15,.317],[15,.3],[15.2,.3],[15.2,.267],[15.4,.267],[15.4,.25],[15.6,.25],[15.6,.217],[15.8,.217],[15.8,.2],[16,.2],[16,.183],[16.2,.183],[16.2,.167],[16.4,.167],[16.4,.133],[19,.133]]},{c:1,path:[[2.7,5.2],[2.7,2.6],[-1.95,2.6],[-1.95,-1.85],[3.3,-1.85],[3.3,-4.2]],props:[{k:"water",x:4.85,z:1.85,a:0},{k:"tower",x:-.3,z:-4.95,a:0},{k:"board",x:.95,z:.1,a:-.1},{k:"parasol",x:-.8,z:.3,a:0},{k:"parasol",x:.9,z:1.45,a:0},{k:"palm",x:-.4,z:1.3,a:0},{k:"parasol",x:2.2,z:-3.3,a:0},{k:"water",x:5.5,z:-.7,a:0},{k:"parasol",x:1.15,z:-4.25,a:0},{k:"tower",x:-3.45,z:.05,a:0}],gates:[{s:7.2,x:-3.1,z:2.85}],t0:.21666666666666667,sol:[[0,.217],[2.8,.217],[2.8,.2],[3,.2],[3,.183],[3.2,.183],[3.2,.167],[3.4,.167],[3.4,.15],[3.6,.15],[3.6,.133],[4.2,.133],[4.2,.117],[4.4,.117],[4.4,.1],[4.8,.1],[4.8,.083],[5.2,.083],[5.2,.067],[6.4,.067],[6.4,.05],[6.6,.05],[6.6,.017],[7.6,.017],[7.6,.35],[11.8,.35],[11.8,.367],[12,.367],[12,.383],[12.2,.383],[12.2,.417],[12.4,.417],[12.4,.45],[12.6,.45],[12.6,.483],[12.8,.483],[12.8,.5],[13,.5],[13,.533],[13.2,.533],[13.2,.567],[13.4,.567],[13.4,.583],[13.6,.583],[13.6,.617],[13.8,.617],[13.8,.633],[14,.633],[14,.667],[16.8,.667],[16.8,.633],[18,.633]]},{c:1,path:[[-2.95,5.2],[-2.95,2.7],[2.25,2.7],[2.25,-1.35],[-3.95,-1.35],[-3.95,-4.2]],props:[{k:"parasol",x:-2.9,z:1.2,a:0},{k:"tower",x:-1.5,z:-3,a:0},{k:"tower",x:-4.95,z:-.6,a:0},{k:"tower",x:-2.45,z:-6.3,a:0},{k:"parasol",x:-1.6,z:.85,a:0}],gates:[{s:9.6,x:.65,z:-.4}],t0:.6333333333333333,sol:[[0,.633],[4.6,.633],[4.6,.6],[5.2,.6],[5.2,.617],[5.4,.617],[5.4,.633],[5.8,.633],[5.8,.65],[6,.65],[6,.667],[6.2,.667],[6.2,.683],[6.4,.683],[6.4,.7],[6.6,.7],[6.6,.717],[7,.717],[7,.733],[7.2,.733],[7.2,.75],[7.6,.75],[7.6,.767],[8.2,.767],[8.2,.783],[8.6,.783],[8.6,.8],[9,.8],[9,.817],[9.2,.817],[9.2,.833],[9.4,.833],[9.4,.9],[10.6,.9],[10.6,.917],[13.2,.917],[13.2,.9],[13.4,.9],[13.4,.883],[13.6,.883],[13.6,.85],[13.8,.85],[13.8,.817],[14,.817],[14,.767],[14.2,.767],[14.2,.717],[14.4,.717],[14.4,.667],[14.6,.667],[14.6,.617],[14.8,.617],[14.8,.583],[15,.583],[15,.567],[15.2,.567],[15.2,.55],[15.4,.55],[15.4,.533],[15.6,.533],[15.6,.517],[15.8,.517],[15.8,.5],[16,.5],[16,.483],[16.2,.483],[16.2,.467],[16.4,.467],[16.4,.45],[16.6,.45],[16.6,.433],[16.8,.433],[16.8,.417],[17,.417],[17,.4],[17.6,.4],[17.6,.383],[18.4,.383],[18.4,.367],[18.8,.367],[18.8,.35],[19.2,.35],[19.2,.333],[19.4,.333]]},{c:1,path:[[3.05,5.2],[3.05,2.7],[-3.3,2.7],[-3.3,-2.35],[2.8,-2.35],[2.8,-4.2]],props:[{k:"tower",x:-2.2,z:-5.35,a:0},{k:"parasol",x:4.25,z:3.9,a:0},{k:"tower",x:4.25,z:-1.8,a:0},{k:"parasol",x:.95,z:-3.5,a:0},{k:"parasol",x:.6,z:-4.8,a:0},{k:"water",x:5.2,z:-.05,a:0},{k:"parasol",x:.3,z:.45,a:0},{k:"water",x:-.75,z:-4,a:0},{k:"parasol",x:-1.85,z:.85,a:0},{k:"parasol",x:-1.9,z:-.9,a:0},{k:"hut",x:1.3,z:-6.4,a:0}],gates:[{s:10.8,x:-4.2,z:-1.1}],t0:.3,sol:[[0,.3],[3.6,.3],[3.6,.283],[4,.283],[4,.267],[4.2,.267],[4.2,.25],[4.4,.25],[4.4,.233],[4.6,.233],[4.6,.217],[5,.217],[5,.2],[5.2,.2],[5.2,.183],[5.6,.183],[5.6,.167],[5.8,.167],[5.8,.15],[6,.15],[6,.133],[6.4,.133],[6.4,.117],[6.8,.117],[6.8,.1],[7.2,.1],[7.2,.083],[8.6,.083],[8.6,.183],[10.4,.183],[10.4,.2],[10.6,.2],[10.6,.4],[13.8,.4],[13.8,.417],[14,.417],[14,.433],[14.2,.433],[14.2,.467],[14.4,.467],[14.4,.5],[14.6,.5],[14.6,.533],[14.8,.533],[14.8,.55],[15,.55],[15,.583],[15.2,.583],[15.2,.617],[15.4,.617],[15.4,.633],[15.6,.633],[15.6,.667],[15.8,.667],[15.8,.683],[16,.683],[16,.717],[16.2,.717],[16.2,.733],[16.4,.733],[16.4,.75],[16.6,.75],[16.6,.767],[16.8,.767],[16.8,.783],[17,.783],[17,.8],[17.2,.8],[17.2,.817],[17.4,.817],[17.4,.833],[17.6,.833],[17.6,.85],[19.6,.85],[19.6,.833],[20.6,.833]]},{c:1,path:[[-3.1,5.2],[-3.1,2.3],[3.8,2.3],[3.8,-1.45],[-2.8,-1.45],[-2.8,-4.2]],props:[{k:"board",x:-.8,z:-4.9,a:0},{k:"tower",x:1.65,z:-3.4,a:0},{k:"parasol",x:-1.35,z:-3,a:0},{k:"tower",x:-1.15,z:.6,a:0},{k:"parasol",x:.05,z:-2.9,a:0},{k:"tower",x:-4.7,z:1.65,a:0}],gates:[{s:6,x:-.1,z:3.75}],t0:.2833333333333333,sol:[[0,.283],[2.2,.283],[2.2,.267],[4.2,.267],[4.2,.283],[4.6,.283],[4.6,.3],[4.8,.3],[4.8,.317],[5,.317],[5,.333],[5.4,.333],[5.4,.35],[5.6,.35],[5.6,.367],[5.8,.367],[5.8,.383],[6,.383],[6,.4],[6.4,.4],[6.4,.417],[6.6,.417],[6.6,.433],[6.8,.433],[6.8,.45],[7,.45],[7,.467],[7.2,.467],[7.2,.483],[7.4,.483],[7.4,.5],[7.6,.5],[7.6,.517],[7.8,.517],[7.8,.533],[8,.533],[8,.55],[8.2,.55],[8.2,.567],[8.6,.567],[8.6,.583],[8.8,.583],[8.8,.6],[9,.6],[9,.617],[9.2,.617],[9.2,.633],[9.6,.633],[9.6,.65],[10.4,.65],[10.4,.667],[10.8,.667],[10.8,.683],[11.4,.683],[11.4,.7],[11.6,.7],[11.6,.717],[12,.717],[12,.733],[12.4,.733],[12.4,.75],[14.2,.75],[14.2,.717],[14.4,.717],[14.4,.683],[14.6,.683],[14.6,.633],[17.8,.633],[17.8,.567],[18.2,.567],[18.2,.517],[18.6,.517],[18.6,.467],[18.8,.467],[18.8,.417],[19,.417],[19,.367],[19.2,.367],[19.2,.35],[19.4,.35],[19.4,.333],[19.6,.333],[19.6,.3],[19.8,.3],[19.8,.267],[20,.267],[20,.233],[21.6,.233]]},{c:1,path:[[-3.1,5.2],[-3.1,3.15],[4,3.15],[4,-2.15],[-3,-2.15],[-3,-4.2]],props:[{k:"hut",x:1.9,z:1.65,a:.25},{k:"tower",x:-4.4,z:-1.15,a:0},{k:"hut",x:1.5,z:-.25,a:0},{k:"tower",x:4.05,z:-3.55,a:0},{k:"tower",x:1.75,z:-5.95,a:0},{k:"parasol",x:2.9,z:0,a:0},{k:"hut",x:-.7,z:-5.45,a:0},{k:"palm",x:-4.1,z:2.5,a:0},{k:"parasol",x:-1.15,z:-4.05,a:0}],gates:[{s:15.8,x:.05,z:-3}],t0:.6333333333333333,sol:[[0,.633],[2.2,.633],[2.2,.65],[2.4,.65],[2.4,.667],[2.6,.667],[2.6,.683],[2.8,.683],[2.8,.7],[3,.7],[3,.717],[3.2,.717],[3.2,.733],[3.4,.733],[3.4,.75],[3.8,.75],[3.8,.767],[4,.767],[4,.783],[4.2,.783],[4.2,.8],[4.4,.8],[4.4,.817],[4.8,.817],[4.8,.833],[5.2,.833],[5.2,.85],[5.4,.85],[5.4,.867],[5.8,.867],[5.8,.883],[6.2,.883],[6.2,.9],[6.6,.9],[6.6,.917],[10.2,.917],[10.2,.75],[10.4,.75],[10.4,.65],[11.4,.65],[11.4,.667],[14.8,.667],[14.8,.65],[15,.65],[15,.617],[15.2,.617],[15.2,.6],[15.4,.6],[15.4,.583],[15.6,.583],[15.6,.533],[16,.533],[16,.517],[16.2,.517],[16.2,.483],[16.4,.483],[16.4,.467],[16.6,.467],[16.6,.45],[16.8,.45],[16.8,.417],[17,.417],[17,.4],[17.2,.4],[17.2,.383],[17.4,.383],[17.4,.35],[17.6,.35],[17.6,.333],[17.8,.333],[17.8,.317],[18,.317],[18,.3],[18.2,.3],[18.2,.283],[18.4,.283],[18.4,.267],[18.6,.267],[18.6,.25],[18.8,.25],[18.8,.233],[20.2,.233],[20.2,.2],[21.2,.2],[21.2,.183],[21.4,.183],[21.4,.167],[21.8,.167],[21.8,.15],[22.2,.15]]},{c:1,path:[[-3.15,5.2],[-3.15,2.3],[2.95,2.3],[2.95,-2.15],[-3.95,-2.15],[-3.95,-4.2]],props:[{k:"tower",x:.9,z:.3,a:0},{k:"parasol",x:2.05,z:-3.55,a:0},{k:"tower",x:5.5,z:-2.7,a:0},{k:"parasol",x:3.75,z:-2.6,a:0},{k:"tower",x:1.25,z:-6.1,a:0}],gates:[{s:14.8,x:-.1,z:-3.1}],t0:.18333333333333332,sol:[[0,.183],[1,.183],[1,.167],[1.4,.167],[1.4,.15],[1.6,.15],[1.6,.133],[1.8,.133],[1.8,.117],[2.2,.117],[2.2,.1],[2.4,.1],[2.4,.083],[4.8,.083],[4.8,.1],[5,.1],[5,.117],[5.8,.117],[5.8,.133],[6.2,.133],[6.2,.15],[6.6,.15],[6.6,.167],[7,.167],[7,.183],[7.4,.183],[7.4,.2],[7.6,.2],[7.6,.217],[8,.217],[8,.233],[8.4,.233],[8.4,.25],[10.4,.25],[10.4,.233],[10.6,.233],[10.6,.217],[10.8,.217],[10.8,.2],[11.4,.2],[11.4,.233],[11.6,.233],[11.6,.25],[11.8,.25],[11.8,.483],[12,.483],[12,.5],[14.8,.5],[14.8,.467],[15,.467],[15,.45],[15.2,.45],[15.2,.433],[15.4,.433],[15.4,.4],[15.6,.4],[15.6,.383],[15.8,.383],[15.8,.367],[16,.367],[16,.35],[16.2,.35],[16.2,.333],[16.4,.333],[16.4,.3],[16.6,.3],[16.6,.283],[16.8,.283],[16.8,.267],[17,.267],[17,.25],[17.4,.25],[17.4,.233],[17.6,.233],[17.6,.217],[17.8,.217],[17.8,.2],[18,.2],[18,.183],[18.4,.183],[18.4,.167],[18.6,.167],[18.6,.15],[18.8,.15],[18.8,.133],[19.2,.133],[19.2,.117],[19.4,.117],[19.4,.1],[19.6,.1],[19.6,.083],[20,.083],[20,.067],[20.2,.067],[20.2,.05],[20.4,.05],[20.4,.033],[20.8,.033],[20.8,.017],[21,.017]]},{c:2,path:[[-3.15,5.2],[-3.15,3.4],[3.2,3.4],[3.2,-1.75],[-2.2,-1.75],[-2.2,-4.2]],props:[{k:"silo",x:0,z:1.7,a:0},{k:"silo",x:5.65,z:-2.5,a:0},{k:"water",x:4.9,z:.5,a:0},{k:"silo",x:3.45,z:-3.45,a:0},{k:"poplar",x:1.7,z:-4.85,a:0},{k:"poplar",x:.8,z:-3.2,a:0},{k:"poplar",x:.25,z:-4.8,a:0},{k:"poplar",x:1.7,z:1.7,a:0}],gates:[{s:16.4,x:-2.2,z:-.95}],t0:.15,sol:[[0,.15],[7.2,.15],[7.2,.167],[7.4,.167],[7.4,.183],[7.6,.183],[7.6,.2],[7.8,.2],[7.8,.217],[8,.217],[8,.25],[8.2,.25],[8.2,.267],[9.2,.267],[9.2,.233],[11.2,.233],[11.2,.217],[11.4,.217],[11.4,.2],[11.6,.2],[11.6,.183],[11.8,.183],[11.8,.167],[12,.167],[12,.133],[12.2,.133],[12.2,.1],[12.4,.1],[12.4,.067],[12.6,.067],[12.6,.05],[12.8,.05],[12.8,.017],[13,.017],[13,0],[16.2,0],[16.2,.167],[17,.167],[17,.15],[17.2,.15],[17.2,.133],[17.4,.133],[17.4,.117],[19,.117],[19,.1],[19.2,.1],[19.2,.067],[19.4,.067],[19.4,.033],[19.6,.033],[19.6,0],[19.8,0]]},{c:2,path:[[3.4,5.2],[3.4,2.8],[-3.1,2.8],[-3.1,-2.25],[2.1,-2.25],[2.1,-4.2]],props:[{k:"water",x:.15,z:1.2,a:0},{k:"silo",x:-6.15,z:-2.8,a:0},{k:"silo",x:-4.75,z:-.7,a:0},{k:"poplar",x:-1.45,z:1.15,a:0},{k:"silo",x:-1.8,z:-4.65,a:0},{k:"water",x:-.4,z:-6.25,a:0},{k:"silo",x:-4.55,z:-4.55,a:0},{k:"poplar",x:-4.15,z:-2.7,a:0}],gates:[{s:10,x:-2.3,z:0}],t0:.85,sol:[[0,.85],[1.8,.85],[1.8,.983],[2,.983],[2,1],[4.6,1],[4.6,.967],[4.8,.967],[4.8,.95],[5,.95],[5,.933],[5.2,.933],[5.2,.917],[5.4,.917],[5.4,.9],[6.6,.9],[6.6,.883],[7,.883],[7,.867],[7.2,.867],[7.2,.85],[7.6,.85],[7.6,.833],[7.8,.833],[7.8,.817],[8,.817],[8,.8],[9.8,.8],[9.8,.683],[10,.683],[10,.7],[10.2,.7],[10.2,.717],[10.4,.717],[10.4,.733],[10.6,.733],[10.6,.767],[10.8,.767],[10.8,.8],[11.2,.8],[11.2,.817],[11.4,.817],[11.4,.833],[11.6,.833],[11.6,.85],[15,.85],[15,.867],[15.2,.867],[15.2,.883],[15.4,.883],[15.4,.9],[15.6,.9],[15.6,.917],[15.8,.917],[15.8,.933],[16.2,.933],[16.2,.65],[18.6,.65],[18.6,.633],[19.8,.633]]},{c:2,path:[[2.7,5.2],[2.7,3.2],[-1.85,3.2],[-1.85,.6],[3.75,.6],[3.75,-2.35],[-3.75,-2.35],[-3.75,-4.2]],props:[{k:"poplar",x:5.9,z:-4.3,a:0},{k:"poplar",x:-.4,z:2,a:0},{k:"poplar",x:2.35,z:-.7,a:0},{k:"poplar",x:5.2,z:-2.15,a:0},{k:"silo",x:3.5,z:-4.4,a:0},{k:"poplar",x:-2.25,z:-.35,a:0},{k:"poplar",x:-.45,z:-3.85,a:0},{k:"water",x:5.15,z:4.8,a:0},{k:"hay",x:-5,z:1.65,a:0},{k:"tree",x:-1.05,z:5.7,a:0},{k:"poplar",x:-2.2,z:-3.9,a:0},{k:"silo",x:-.9,z:-5.9,a:0},{k:"mill",x:1.1,z:-4.9,a:0},{k:"poplar",x:-2.95,z:.7,a:0}],gates:[{s:9.6,x:-.15,z:-.95}],t0:.85,sol:[[0,.85],[.4,.85],[.4,.867],[.8,.867],[.8,.883],[1,.883],[1,.9],[1.2,.9],[1.2,.917],[1.4,.917],[1.4,.933],[4,.933],[4,.917],[4.4,.917],[4.4,.75],[4.6,.75],[4.6,.717],[4.8,.717],[4.8,.567],[5,.567],[5,.5],[5.2,.5],[5.2,.433],[5.4,.433],[5.4,.367],[5.6,.367],[5.6,.3],[5.8,.3],[5.8,.25],[6,.25],[6,.183],[6.2,.183],[6.2,.133],[6.4,.133],[6.4,.1],[6.6,.1],[6.6,.083],[6.8,.083],[6.8,.067],[7.2,.067],[7.2,.05],[7.4,.05],[7.4,.033],[7.8,.033],[7.8,.017],[8,.017],[8,0],[10.6,0],[10.6,.033],[10.8,.033],[10.8,.05],[11.2,.05],[11.2,.067],[11.4,.067],[11.4,.083],[11.8,.083],[11.8,.1],[12,.1],[12,.117],[12.4,.117],[12.4,.133],[12.6,.133],[12.6,.15],[12.8,.15],[12.8,.167],[13,.167],[13,.183],[13.2,.183],[13.2,.2],[16.2,.2],[16.2,.167],[16.4,.167],[16.4,.15],[16.6,.15],[16.6,.117],[16.8,.117],[16.8,.1],[17,.1],[17,.083],[17.2,.083],[17.2,.067],[21,.067],[21,.033],[25.2,.033]]},{c:2,path:[[-3.1,5.2],[-3.1,3.45],[3.5,3.45],[3.5,.65],[-2.7,.65],[-2.7,-2.85],[2.55,-2.85],[2.55,-4.2]],props:[{k:"silo",x:-.85,z:-1.05,a:0},{k:"poplar",x:-.1,z:2.15,a:0},{k:"poplar",x:1.85,z:1.95,a:0},{k:"hay",x:-4.85,z:.85,a:-.2},{k:"mill",x:5.9,z:5.65,a:0},{k:"mill",x:5.45,z:.95,a:0},{k:"mill",x:-5.4,z:3.9,a:0},{k:"silo",x:-4.4,z:-1.45,a:0},{k:"water",x:-.9,z:-6.3,a:0},{k:"poplar",x:-5.75,z:-3.9,a:0},{k:"silo",x:-3.6,z:-4.35,a:0},{k:"tree",x:-1.65,z:-4.6,a:0}],gates:[{s:18.2,x:-3.5,z:.25}],t0:.15,sol:[[0,.15],[.4,.15],[.4,.133],[.8,.133],[.8,.117],[1,.117],[1,.1],[1.2,.1],[1.2,.083],[5,.083],[5,.1],[5.2,.1],[5.2,.15],[5.4,.15],[5.4,.183],[5.6,.183],[5.6,.233],[5.8,.233],[5.8,.283],[6,.283],[6,.333],[6.2,.333],[6.2,.383],[6.4,.383],[6.4,.433],[6.6,.433],[6.6,.5],[6.8,.5],[6.8,.55],[7,.55],[7,.6],[7.2,.6],[7.2,.65],[7.4,.65],[7.4,.7],[7.6,.7],[7.6,.75],[7.8,.75],[7.8,.8],[8,.8],[8,.833],[8.2,.833],[8.2,.867],[8.4,.867],[8.4,.9],[8.6,.9],[8.6,.917],[9.8,.917],[9.8,.933],[19,.933],[19,.95],[19.2,.95],[19.2,.967],[22.4,.967],[22.4,.767],[24.4,.767],[24.4,.783],[24.6,.783],[24.6,.8],[24.8,.8],[24.8,.817],[25,.817],[25,.833],[25.2,.833],[25.2,.85],[25.4,.85],[25.4,.867],[25.6,.867]]},{c:2,path:[[3,5.2],[3,4],[-1.9,4],[-1.9,.65],[3,.65],[3,-2.1],[-3.15,-2.1],[-3.15,-4.2]],props:[{k:"poplar",x:.75,z:-.65,a:0},{k:"mill",x:4.05,z:-4,a:0},{k:"poplar",x:-.5,z:2.05,a:0},{k:"poplar",x:4.25,z:-2.1,a:0},{k:"poplar",x:1.7,z:-3.4,a:0},{k:"silo",x:1.75,z:-5.3,a:0},{k:"mill",x:3.8,z:2.3,a:0},{k:"poplar",x:-1.15,z:-3.6,a:0},{k:"water",x:-.45,z:-5.85,a:0}],gates:[{s:16,x:2,z:-.85},{s:8.6,x:-1.1,z:-.6}],t0:.8666666666666667,sol:[[0,.867],[.2,.867],[.2,.883],[.4,.883],[.4,.9],[.8,.9],[.8,.917],[2.4,.917],[2.4,.9],[2.6,.9],[2.6,.867],[2.8,.867],[2.8,.85],[3,.85],[3,.833],[3.2,.833],[3.2,.8],[3.4,.8],[3.4,.767],[3.6,.767],[3.6,.733],[3.8,.733],[3.8,.7],[4,.7],[4,.65],[4.2,.65],[4.2,.617],[4.4,.617],[4.4,.567],[4.6,.567],[4.6,.517],[4.8,.517],[4.8,.483],[5,.483],[5,.433],[5.2,.433],[5.2,.4],[5.4,.4],[5.4,.35],[5.6,.35],[5.6,.317],[5.8,.317],[5.8,.267],[6,.267],[6,.25],[6.2,.25],[6.2,.233],[6.4,.233],[6.4,.217],[6.8,.217],[6.8,.2],[7.2,.2],[7.2,.183],[7.6,.183],[7.6,.167],[7.8,.167],[7.8,.15],[8,.15],[8,.133],[8.4,.133],[8.4,.1],[10.2,.1],[10.2,.083],[10.4,.083],[10.4,.067],[10.8,.067],[10.8,.083],[11.2,.083],[11.2,.1],[11.6,.1],[11.6,.117],[11.8,.117],[11.8,.133],[12,.133],[12,.15],[12.4,.15],[12.4,.167],[12.6,.167],[12.6,.183],[12.8,.183],[12.8,.2],[13,.2],[13,.217],[15,.217],[15,.233],[15.8,.233],[15.8,.15],[23.6,.15]]},{c:2,path:[[3.45,5.2],[3.45,3.2],[-2.6,3.2],[-2.6,.45],[2.7,.45],[2.7,-2.35],[-2.4,-2.35],[-2.4,-4.2]],props:[{k:"poplar",x:-.85,z:-3.55,a:0},{k:"poplar",x:1.6,z:1.8,a:0},{k:"poplar",x:-5.25,z:-5.35,a:0},{k:"balloon",x:4.25,z:-3.4,x2:-4.6,z2:-4.5},{k:"tree",x:-4.4,z:-3.75,a:0},{k:"water",x:.65,z:-4.15,a:0}],gates:[{s:19.6,x:-.35,z:-.9},{s:16.8,x:1.15,z:-1.1}],t0:.7333333333333333,sol:[[0,.733],[1,.733],[1,.75],[1.2,.75],[1.2,.767],[3.2,.767],[3.2,.733],[3.4,.733],[3.4,.717],[3.8,.717],[3.8,.7],[4,.7],[4,.683],[4.4,.683],[4.4,.667],[4.6,.667],[4.6,.65],[4.8,.65],[4.8,.617],[5,.617],[5,.6],[5.2,.6],[5.2,.583],[5.4,.583],[5.4,.55],[5.6,.55],[5.6,.533],[5.8,.533],[5.8,.5],[6,.5],[6,.467],[6.2,.467],[6.2,.45],[6.4,.45],[6.4,.417],[6.6,.417],[6.6,.383],[6.8,.383],[6.8,.367],[7,.367],[7,.333],[7.2,.333],[7.2,.317],[7.4,.317],[7.4,.3],[7.6,.3],[7.6,.283],[8.4,.283],[8.4,.267],[9,.267],[9,.25],[9.2,.25],[9.2,.233],[9.6,.233],[9.6,.217],[10.4,.217],[10.4,.233],[10.8,.233],[10.8,.25],[11,.25],[11,.267],[12.2,.267],[12.2,.333],[12.4,.333],[12.4,.383],[12.6,.383],[12.6,.6],[12.8,.6],[12.8,.617],[13,.617],[13,.633],[13.2,.633],[13.2,.65],[13.4,.65],[13.4,.683],[13.6,.683],[13.6,.7],[13.8,.7],[13.8,.717],[14,.717],[14,.733],[14.2,.733],[14.2,.75],[14.4,.75],[14.4,.767],[14.6,.767],[14.6,.783],[14.8,.783],[14.8,.817],[15,.817],[15,.833],[15.2,.833],[15.2,.85],[15.4,.85],[15.4,.867],[15.8,.867],[15.8,.883],[16.4,.883],[16.4,.9],[16.6,.9],[16.6,1],[23,1],[23,.967],[24,.967]]},{c:2,path:[[3,5.2],[3,3.1],[-1.95,3.1],[-1.95,.9],[2,.9],[2,-2.45],[-2.35,-2.45],[-2.35,-4.2]],props:[{k:"poplar",x:3.3,z:-2.25,a:0},{k:"balloon",x:4.85,z:-2,x2:-3.25,z2:-.85},{k:"poplar",x:4.15,z:-3.75,a:0},{k:"poplar",x:0,z:-4.45,a:0},{k:"silo",x:2.55,z:-4.6,a:0},{k:"mill",x:1.3,z:-6.3,a:0},{k:"silo",x:-3.05,z:-.4,a:0}],gates:[{s:17.2,x:-.95,z:-1.05},{s:7,x:-4.05,z:2.1}],t0:.8166666666666667,sol:[[0,.817],[3.2,.817],[3.2,.783],[3.4,.783],[3.4,.75],[3.6,.75],[3.6,.717],[3.8,.717],[3.8,.65],[4,.65],[4,.533],[4.2,.533],[4.2,.45],[4.4,.45],[4.4,.433],[4.6,.433],[4.6,.4],[4.8,.4],[4.8,.367],[5,.367],[5,.35],[5.2,.35],[5.2,.317],[5.4,.317],[5.4,.3],[5.6,.3],[5.6,.283],[5.8,.283],[5.8,.267],[6,.267],[6,.233],[6.2,.233],[6.2,.217],[6.4,.217],[6.4,.2],[6.6,.2],[6.6,.183],[6.8,.183],[6.8,.15],[7,.15],[7,.133],[7.2,.133],[7.2,.117],[7.4,.117],[7.4,.1],[7.8,.1],[7.8,.083],[8.2,.083],[8.2,.067],[9.2,.067],[9.2,.083],[9.6,.083],[9.6,.1],[10,.1],[10,.117],[10.2,.117],[10.2,.133],[10.6,.133],[10.6,.15],[10.8,.15],[10.8,.167],[11,.167],[11,.183],[11.2,.183],[11.2,.2],[11.4,.2],[11.4,.217],[11.6,.217],[11.6,.25],[14,.25],[14,.217],[14.4,.217],[14.4,.2],[14.6,.2],[14.6,.183],[14.8,.183],[14.8,.15],[15,.15],[15,.117],[15.2,.117],[15.2,.1],[15.4,.1],[15.4,.067],[15.6,.067],[15.6,.05],[15.8,.05],[15.8,.033],[16,.033],[16,.017],[16.2,.017],[16.2,0],[17,0],[17,.067],[20.8,.067]]},{c:2,path:[[3.8,5.2],[3.8,3.55],[-2.2,3.55],[-2.2,.35],[2.05,.35],[2.05,-2.6],[-2.45,-2.6],[-2.45,-4.2]],props:[{k:"silo",x:5.75,z:-.65,a:0},{k:"hay",x:1.85,z:5.75,a:0},{k:"mill",x:3.7,z:-2.05,a:0},{k:"silo",x:.85,z:-4.8,a:0},{k:"poplar",x:.8,z:-1.1,a:0},{k:"silo",x:3.9,z:-4.75,a:0},{k:"water",x:-4.65,z:-1.8,a:0},{k:"poplar",x:3.6,z:.8,a:0},{k:"balloon",x:2.75,z:-2.05,x2:-1,z2:-1.85},{k:"poplar",x:-3.05,z:5.3,a:0},{k:"water",x:4.65,z:2.4,a:0},{k:"mill",x:5.4,z:4.4,a:0}],gates:[{s:10.4,x:-3,z:1.35},{s:6.6,x:-1.25,z:1.95}],t0:.7,sol:[[0,.7],[3,.7],[3,.683],[3.2,.683],[3.2,.667],[3.4,.667],[3.4,.65],[3.6,.65],[3.6,.633],[3.8,.633],[3.8,.617],[4,.617],[4,.6],[4.2,.6],[4.2,.567],[4.4,.567],[4.4,.55],[4.6,.55],[4.6,.533],[4.8,.533],[4.8,.517],[5,.517],[5,.5],[5.2,.5],[5.2,.467],[5.4,.467],[5.4,.45],[5.6,.45],[5.6,.433],[5.8,.433],[5.8,.417],[6,.417],[6,.4],[6.2,.4],[6.2,.383],[6.4,.383],[6.4,.367],[6.6,.367],[6.6,.333],[6.8,.333],[6.8,.317],[7,.317],[7,.3],[7.2,.3],[7.2,.283],[7.4,.283],[7.4,.267],[7.6,.267],[7.6,.25],[7.8,.25],[7.8,.233],[8,.233],[8,.217],[8.2,.217],[8.2,.2],[8.6,.2],[8.6,.183],[8.8,.183],[8.8,.167],[9,.167],[9,.15],[9.2,.15],[9.2,.133],[9.4,.133],[9.4,.117],[9.6,.117],[9.6,.1],[10.2,.1],[10.2,0],[12.4,0],[12.4,.033],[12.8,.033],[12.8,.05],[13,.05],[13,.067],[13.4,.067],[13.4,.083],[13.8,.083],[13.8,.1],[15.8,.1],[15.8,.167],[17.6,.167],[17.6,.15],[17.8,.15],[17.8,.133],[18,.133],[18,.117],[18.4,.117],[18.4,.1],[18.6,.1],[18.6,.083],[18.8,.083],[18.8,.067],[19,.067],[19,.05],[21.8,.05],[21.8,.017],[22,.017],[22,0],[22.2,0]]},{c:2,path:[[-3.2,5.2],[-3.2,3.7],[2.55,3.7],[2.55,.4],[-2.95,.4],[-2.95,-2.5],[3.05,-2.5],[3.05,-4.2]],props:[{k:"poplar",x:-1.65,z:2.2,a:0},{k:"balloon",x:2.4,z:-4.5,x2:-4.5,z2:-3.25},{k:"silo",x:-3.95,z:2.55,a:0},{k:"water",x:.3,z:-6.2,a:0},{k:"poplar",x:-1.4,z:-5.6,a:0},{k:"water",x:-2.3,z:-4.15,a:0}],gates:[{s:17.8,x:-4.2,z:-1.9},{s:13.8,x:-.85,z:-1.55}],t0:.2833333333333333,sol:[[0,.283],[2.4,.283],[2.4,.333],[2.6,.333],[2.6,.367],[2.8,.367],[2.8,.417],[3,.417],[3,.467],[3.2,.467],[3.2,.483],[3.4,.483],[3.4,.5],[3.6,.5],[3.6,.517],[3.8,.517],[3.8,.533],[4,.533],[4,.567],[4.2,.567],[4.2,.583],[4.4,.583],[4.4,.6],[4.6,.6],[4.6,.617],[4.8,.617],[4.8,.633],[5,.633],[5,.65],[5.2,.65],[5.2,.667],[5.4,.667],[5.4,.7],[5.6,.7],[5.6,.717],[5.8,.717],[5.8,.733],[6,.733],[6,.75],[6.2,.75],[6.2,.767],[6.6,.767],[6.6,.783],[7.8,.783],[7.8,.8],[8.6,.8],[8.6,.817],[8.8,.817],[8.8,.833],[9.2,.833],[9.2,.85],[11.8,.85],[11.8,.833],[12,.833],[12,.817],[12.2,.817],[12.2,.783],[12.4,.783],[12.4,.75],[12.6,.75],[12.6,.717],[12.8,.717],[12.8,.7],[13,.7],[13,.683],[13.2,.683],[13.2,.667],[13.4,.667],[13.4,.65],[13.6,.65],[13.6,.517],[14.6,.517],[14.6,.5],[16.6,.5],[16.6,.483],[16.8,.483],[16.8,.45],[17,.45],[17,.367],[18.4,.367],[18.4,.333],[20,.333],[20,.35],[20.2,.35],[20.2,.383],[20.4,.383],[20.4,.4],[20.6,.4],[20.6,.417],[20.8,.417],[20.8,.45],[21,.45],[21,.467],[21.2,.467],[21.2,.5],[21.4,.5],[21.4,.517],[21.6,.517],[21.6,.55],[21.8,.55],[21.8,.567],[22,.567],[22,.583],[22.2,.583],[22.2,.617],[22.4,.617],[22.4,.633],[23.6,.633],[23.6,.617],[24.8,.617]]},{c:2,path:[[2.7,5.2],[2.7,3.3],[-2.85,3.3],[-2.85,-.05],[2.05,-.05],[2.05,-2.1],[-3.55,-2.1],[-3.55,-4.2]],props:[{k:"poplar",x:3,z:1.9,a:0},{k:"poplar",x:.35,z:1.9,a:0},{k:"poplar",x:-1,z:-3.5,a:0},{k:"balloon",x:.95,z:-4.65,x2:-7.15,z2:-3.05},{k:"water",x:-1.85,z:-6.35,a:0}],gates:[{s:6.8,x:-1.25,z:4.15},{s:11,x:-.85,z:-1.15}],t0:.7833333333333333,sol:[[0,.783],[.6,.783],[.6,.8],[1,.8],[1,.817],[1.2,.817],[1.2,.833],[5,.833],[5,.817],[5.2,.817],[5.2,.8],[5.6,.8],[5.6,.783],[5.8,.783],[5.8,.767],[6,.767],[6,.75],[6.2,.75],[6.2,.733],[6.4,.733],[6.4,.717],[6.6,.717],[6.6,.633],[9,.633],[9,.333],[10.4,.333],[10.4,.35],[10.6,.35],[10.6,.367],[10.8,.367],[10.8,.383],[11,.383],[11,.417],[11.2,.417],[11.2,.433],[11.4,.433],[11.4,.467],[11.6,.467],[11.6,.483],[11.8,.483],[11.8,.517],[12,.517],[12,.55],[12.2,.55],[12.2,.567],[12.4,.567],[12.4,.6],[12.6,.6],[12.6,.617],[12.8,.617],[12.8,.65],[13,.65],[13,.667],[13.2,.667],[13.2,.683],[13.4,.683],[13.4,.717],[13.6,.717],[13.6,.733],[13.8,.733],[13.8,.75],[14,.75],[14,.767],[14.2,.767],[14.2,.783],[14.4,.783],[14.4,.8],[14.6,.8],[14.6,.817],[14.8,.817],[14.8,.833],[15,.833],[15,.85],[15.2,.85],[15.2,.867],[15.6,.867],[15.6,.883],[15.8,.883],[15.8,.9],[16,.9],[16,.917],[18,.917],[18,.9],[18.2,.9],[18.2,.867],[18.4,.867],[18.4,.817],[18.6,.817],[18.6,.75],[18.8,.75],[18.8,.7],[19,.7],[19,.667],[19.2,.667],[19.2,.65],[19.4,.65],[19.4,.617],[19.6,.617],[19.6,.6],[19.8,.6],[19.8,.583],[20,.583],[20,.55],[20.2,.55],[20.2,.533],[20.4,.533],[20.4,.517],[20.6,.517],[20.6,.483],[20.8,.483],[20.8,.467],[21,.467],[21,.433],[21.2,.433],[21.2,.417],[21.4,.417],[21.4,.4],[21.8,.4],[21.8,.383],[22.6,.383],[22.6,.367],[23,.367],[23,.35],[23.4,.35],[23.4,.333],[23.6,.333]]},{c:3,path:[[3.1,5.2],[3.1,3.15],[-3,3.15],[-3,.45],[3.55,.45],[3.55,-3.15],[-3.85,-3.15],[-3.85,-4.2]],props:[{k:"board",x:4.8,z:3.45,a:0},{k:"stall",x:1.6,z:-1.25,a:0},{k:"block",x:6,z:-1.65,a:0},{k:"tower",x:5.1,z:-4.4,a:0},{k:"tower",x:.7,z:-6.05,a:0},{k:"tower",x:3.1,z:-5.5,a:0},{k:"tree",x:5.65,z:1.8,a:0},{k:"balloon",x:4.1,z:-2.9,x2:-2.05,z2:-3.75}],gates:[{s:14.2,x:2.1,z:1.35}],t0:.2,sol:[[0,.2],[4.2,.2],[4.2,.183],[4.4,.183],[4.4,.167],[4.8,.167],[4.8,.15],[5.2,.15],[5.2,.133],[5.4,.133],[5.4,.117],[5.8,.117],[5.8,.1],[6.2,.1],[6.2,.083],[6.6,.083],[6.6,.067],[7,.067],[7,.05],[7.4,.05],[7.4,.033],[12.6,.033],[12.6,.1],[12.8,.1],[12.8,.117],[13,.117],[13,.133],[13.2,.133],[13.2,.15],[13.6,.15],[13.6,.167],[14,.167],[14,.333],[14.6,.333],[14.6,.367],[14.8,.367],[14.8,.383],[15,.383],[15,.4],[15.2,.4],[15.2,.417],[15.4,.417],[15.4,.45],[15.6,.45],[15.6,.467],[15.8,.467],[15.8,.483],[16.2,.483],[16.2,.5],[20.4,.5],[20.4,.483],[20.6,.483],[20.6,.45],[20.8,.45],[20.8,.417],[21,.417],[21,.383],[21.2,.383],[21.2,.35],[21.4,.35],[21.4,.317],[21.6,.317],[21.6,.283],[21.8,.283],[21.8,.267],[22,.267],[22,.233],[22.2,.233],[22.2,.217],[22.4,.217],[22.4,.2],[22.6,.2],[22.6,.167],[22.8,.167],[22.8,.15],[23,.15],[23,.133],[23.2,.133],[23.2,.117],[23.6,.117],[23.6,.1],[23.8,.1],[23.8,.083],[24,.083],[24,.067],[24.4,.067],[24.4,.05],[24.8,.05],[24.8,.033],[25.2,.033],[25.2,.017],[25.6,.017],[25.6,0],[26.2,0],[26.2,.05],[27.4,.05],[27.4,.033],[27.6,.033]]},{c:3,path:[[3.3,5.2],[3.3,3.75],[-2.8,3.75],[-2.8,.25],[2.1,.25],[2.1,-2.5],[-2.85,-2.5],[-2.85,-4.2]],props:[{k:"board",x:-4.3,z:-.9,a:0},{k:"poplar",x:-1.5,z:2.1,a:0},{k:"block",x:.95,z:-5.85,a:0},{k:"tower",x:-5.4,z:-4.7,a:0},{k:"poplar",x:3.7,z:-2.35,a:0},{k:"balloon",x:-.4,z:-3.2,x2:-3.35,z2:-4.55},{k:"tower",x:3.85,z:-.8,a:0},{k:"tower",x:4.9,z:3.05,a:0}],gates:[{s:6.6,x:-1,z:4.6}],t0:.45,sol:[[0,.45],[1.6,.45],[1.6,.433],[1.8,.433],[1.8,.417],[2,.417],[2,.4],[2.2,.4],[2.2,.383],[2.4,.383],[2.4,.367],[2.6,.367],[2.6,.35],[2.8,.35],[2.8,.333],[3,.333],[3,.317],[3.2,.317],[3.2,.3],[3.4,.3],[3.4,.283],[3.6,.283],[3.6,.267],[3.8,.267],[3.8,.25],[4,.25],[4,.233],[4.4,.233],[4.4,.217],[4.6,.217],[4.6,.2],[4.8,.2],[4.8,.183],[5.2,.183],[5.2,.167],[5.4,.167],[5.4,.15],[5.6,.15],[5.6,.133],[6,.133],[6,.117],[6.4,.117],[6.4,.1],[7,.1],[7,.4],[10.6,.4],[10.6,.35],[12.8,.35],[12.8,.367],[13.2,.367],[13.2,.383],[13.4,.383],[13.4,.4],[13.6,.4],[13.6,.417],[13.8,.417],[13.8,.433],[14,.433],[14,.45],[14.2,.45],[14.2,.467],[14.4,.467],[14.4,.483],[14.6,.483],[14.6,.5],[14.8,.5],[14.8,.517],[15.2,.517],[15.2,.533],[19.2,.533],[19.2,.5],[19.4,.5],[19.4,.467],[19.6,.467],[19.6,.45],[19.8,.45],[19.8,.433],[20,.433],[20,.4],[20.2,.4],[20.2,.383],[20.4,.383],[20.4,.367],[20.6,.367],[20.6,.35],[20.8,.35],[20.8,.333],[21,.333],[21,.317],[21.2,.317],[21.2,.3],[21.4,.3],[21.4,.283],[21.6,.283],[21.6,.267],[21.8,.267],[21.8,.25],[22,.25],[22,.233],[22.2,.233],[22.2,.217],[22.4,.217],[22.4,.2],[22.6,.2],[22.6,.183],[22.8,.183],[22.8,.167],[23.2,.167],[23.2,.15],[23.4,.15]]},{c:3,path:[[2.7,5.2],[2.7,4.05],[-2.5,4.05],[-2.5,.65],[2.95,.65],[2.95,-3.1],[-2.05,-3.1],[-2.05,-4.2]],props:[{k:"tower",x:4.9,z:.95,a:0},{k:"board",x:.5,z:2.55,a:0},{k:"block",x:-3.8,z:-1.9,a:0},{k:"poplar",x:2.45,z:-4.55,a:0},{k:"tower",x:.35,z:-6.2,a:0},{k:"poplar",x:1.25,z:-.6,a:0},{k:"balloon",x:3.65,z:-5.05,x2:.3,z2:-2.9},{k:"board",x:-.3,z:-1.05,a:0},{k:"tall",x:5.35,z:-2,a:0},{k:"tower",x:5.15,z:-4.6,a:0}],gates:[{s:8.2,x:-3.8,z:2.05}],t0:.25,sol:[[0,.25],[1.4,.25],[1.4,.217],[1.6,.217],[1.6,.2],[1.8,.2],[1.8,.183],[2.2,.183],[2.2,.167],[2.4,.167],[2.4,.15],[2.6,.15],[2.6,.133],[2.8,.133],[2.8,.117],[4,.117],[4,.667],[10,.667],[10,.7],[13.6,.7],[13.6,.633],[14.8,.633],[14.8,.65],[15,.65],[15,.667],[15.4,.667],[15.4,.683],[16.2,.683],[16.2,.7],[19.2,.7],[19.2,.667],[19.4,.667],[19.4,.65],[19.6,.65],[19.6,.617],[19.8,.617],[19.8,.6],[20,.6],[20,.567],[20.2,.567],[20.2,.533],[20.4,.533],[20.4,.517],[20.6,.517],[20.6,.483],[20.8,.483],[20.8,.45],[21,.45],[21,.417],[21.2,.417],[21.2,.4],[21.4,.4],[21.4,.367],[21.6,.367],[21.6,.35],[21.8,.35],[21.8,.317],[22,.317],[22,.3],[22.2,.3],[22.2,.283],[22.4,.283],[22.4,.25],[22.6,.25],[22.6,.233],[23,.233],[23,.217],[23.2,.217],[23.2,.2],[23.4,.2]]},{c:3,path:[[2.6,5.2],[2.6,3.35],[-2.8,3.35],[-2.8,.05],[3.85,.05],[3.85,-2.75],[-3.3,-2.75],[-3.3,-4.2]],props:[{k:"poplar",x:-.65,z:-5,a:0},{k:"tower",x:.3,z:1.8,a:0},{k:"tower",x:4.4,z:-5.05,a:0},{k:"tower",x:2.15,z:-5.6,a:0},{k:"balloon",x:3.4,z:-4,x2:-3.85,z2:-3.35},{k:"block",x:-4.55,z:-1.05,a:0},{k:"tower",x:5.3,z:1.8,a:0}],gates:[{s:17,x:3.3,z:1.1}],t0:.7833333333333333,sol:[[0,.783],[3.6,.783],[3.6,.7],[3.8,.7],[3.8,.65],[4,.65],[4,.617],[4.2,.617],[4.2,.6],[4.4,.6],[4.4,.567],[4.6,.567],[4.6,.55],[4.8,.55],[4.8,.517],[5,.517],[5,.483],[5.2,.483],[5.2,.467],[5.4,.467],[5.4,.433],[5.6,.433],[5.6,.417],[5.8,.417],[5.8,.383],[6,.383],[6,.367],[6.2,.367],[6.2,.333],[6.4,.333],[6.4,.317],[6.8,.317],[6.8,.3],[8,.3],[8,.283],[8.4,.283],[8.4,.267],[8.6,.267],[8.6,.25],[8.8,.25],[8.8,.233],[9,.233],[9,.217],[11.4,.217],[11.4,.183],[12.8,.183],[12.8,.2],[13.2,.2],[13.2,.217],[13.4,.217],[13.4,.233],[13.8,.233],[13.8,.25],[14,.25],[14,.267],[14.2,.267],[14.2,.283],[14.6,.283],[14.6,.3],[14.8,.3],[14.8,.317],[15,.317],[15,.333],[15.2,.333],[15.2,.35],[15.4,.35],[15.4,.367],[15.6,.367],[15.6,.383],[16,.383],[16,.4],[16.8,.4],[16.8,.467],[18.6,.467],[18.6,.45],[18.8,.45],[18.8,.417],[19,.417],[19,.383],[19.2,.383],[19.2,.35],[19.4,.35],[19.4,.317],[19.6,.317],[19.6,.283],[19.8,.283],[19.8,.25],[20,.25],[20,.233],[20.2,.233],[20.2,.217],[20.4,.217],[20.4,.183],[20.6,.183],[20.6,.167],[20.8,.167],[20.8,.15],[21,.15],[21,.133],[21.2,.133],[21.2,.117],[21.4,.117],[21.4,.1],[21.8,.1],[21.8,.083],[22,.083],[22,.067],[22.4,.067],[22.4,.05],[22.6,.05],[22.6,.033],[23,.033],[23,.017],[23.6,.017],[23.6,0],[24,0],[24,.05],[26.4,.05],[26.4,.033],[26.6,.033],[26.6,.017],[26.8,.017]]},{c:3,path:[[3.95,5.2],[3.95,3.95],[-2.5,3.95],[-2.5,.25],[2.45,.25],[2.45,-2.9],[-2.85,-2.9],[-2.85,-4.2]],props:[{k:"tower",x:.5,z:-6.15,a:0},{k:"tall",x:5.2,z:1.15,a:0},{k:"poplar",x:1.45,z:2.75,a:0},{k:"tower",x:.95,z:-1.3,a:0},{k:"tower",x:-3.95,z:-1.05,a:0},{k:"balloon",x:3.15,z:-5.2,x2:-1.45,z2:-3.6},{k:"tower",x:2.4,z:-5.2,a:0}],gates:[{s:8.4,x:-2.15,z:4.7},{s:16.8,x:4.35,z:-1.4}],t0:.25,sol:[[0,.25],[2.8,.25],[2.8,.233],[3,.233],[3,.217],[3.2,.217],[3.2,.2],[3.4,.2],[3.4,.167],[3.6,.167],[3.6,.15],[4.2,.15],[4.2,.433],[5.2,.433],[5.2,.417],[5.4,.417],[5.4,.4],[5.6,.4],[5.6,.383],[5.8,.383],[5.8,.367],[6,.367],[6,.35],[6.2,.35],[6.2,.333],[6.4,.333],[6.4,.317],[6.6,.317],[6.6,.3],[6.8,.3],[6.8,.283],[7,.283],[7,.267],[8,.267],[8,.25],[13.6,.25],[13.6,.267],[13.8,.267],[13.8,.317],[14,.317],[14,.367],[14.2,.367],[14.2,.383],[14.4,.383],[14.4,.4],[14.6,.4],[14.6,.417],[14.8,.417],[14.8,.433],[15,.433],[15,.45],[15.4,.45],[15.4,.467],[15.8,.467],[15.8,.633],[17,.633],[17,.65],[19.4,.65],[19.4,.633],[19.6,.633],[19.6,.6],[19.8,.6],[19.8,.567],[20,.567],[20,.55],[20.2,.55],[20.2,.517],[20.4,.517],[20.4,.483],[20.6,.483],[20.6,.467],[20.8,.467],[20.8,.433],[21,.433],[21,.417],[21.2,.417],[21.2,.383],[21.4,.383],[21.4,.367],[21.6,.367],[21.6,.333],[21.8,.333],[21.8,.317],[22,.317],[22,.3],[22.2,.3],[22.2,.267],[22.4,.267],[22.4,.25],[22.6,.25],[22.6,.233],[22.8,.233],[22.8,.217],[23,.217],[23,.2],[23.2,.2],[23.2,.183],[23.4,.183],[23.4,.167],[23.6,.167],[23.6,.15],[23.8,.15],[23.8,.133],[24,.133],[24,.117],[24.2,.117],[24.2,.1],[24.4,.1]]},{c:3,path:[[3.95,5.2],[3.95,3.15],[-3.15,3.15],[-3.15,.35],[2.9,.35],[2.9,-3],[-3.15,-3],[-3.15,-4.2]],props:[{k:"balloon",x:6.05,z:-1.8,x2:1.05,z2:-1.6},{k:"tall",x:5.15,z:-1.55,a:0},{k:"poplar",x:.65,z:-.95,a:0},{k:"poplar",x:4.05,z:-3.4,a:0},{k:"poplar",x:4.45,z:-5.35,a:0},{k:"poplar",x:1.35,z:-4.25,a:0},{k:"poplar",x:.8,z:-5.8,a:0},{k:"board",x:3,z:-6.05,a:.2},{k:"stall",x:5.15,z:1.15,a:0},{k:"board",x:-1.1,z:-1.2,a:0},{k:"board",x:6,z:3.1,a:0}],gates:[{s:17.6,x:2.35,z:1.65},{s:7,x:-.9,z:1.85}],t0:.4666666666666667,sol:[[0,.467],[2.8,.467],[2.8,.45],[3,.45],[3,.433],[3.2,.433],[3.2,.417],[3.4,.417],[3.4,.383],[3.6,.383],[3.6,.367],[3.8,.367],[3.8,.35],[4,.35],[4,.317],[4.2,.317],[4.2,.3],[4.4,.3],[4.4,.283],[4.6,.283],[4.6,.267],[4.8,.267],[4.8,.25],[5.2,.25],[5.2,.233],[5.4,.233],[5.4,.217],[5.6,.217],[5.6,.2],[6,.2],[6,.183],[6.2,.183],[6.2,.167],[6.6,.167],[6.6,.15],[6.8,.15],[6.8,.133],[7.2,.133],[7.2,.117],[7.4,.117],[7.4,.1],[7.8,.1],[7.8,.083],[8.2,.083],[8.2,.067],[8.6,.067],[8.6,.05],[9,.05],[9,.033],[9.4,.033],[9.4,.017],[17.2,.017],[17.2,.317],[17.4,.317],[17.4,.333],[19,.333],[19,.317],[19.6,.317],[19.6,.3],[19.8,.3],[19.8,.283],[20,.283],[20,.25],[20.2,.25],[20.2,.217],[20.4,.217],[20.4,.2],[20.6,.2],[20.6,.183],[20.8,.183],[20.8,.15],[21,.15],[21,.133],[21.2,.133],[21.2,.117],[21.4,.117],[21.4,.1],[21.6,.1],[21.6,.083],[22.4,.083],[22.4,.35],[23.2,.35],[23.2,.333],[23.4,.333],[23.4,.3],[23.6,.3],[23.6,.267],[23.8,.267],[23.8,.25],[24,.25],[24,.233],[24.2,.233],[24.2,.2],[24.4,.2],[24.4,.183],[24.6,.183],[24.6,.167],[24.8,.167],[24.8,.15],[25,.15],[25,.133],[25.2,.133],[25.2,.117],[25.4,.117],[25.4,.1],[25.6,.1],[25.6,.083],[25.8,.083],[25.8,.067],[26,.067],[26,.05],[26.4,.05],[26.4,.033],[26.6,.033],[26.6,.017],[26.8,.017]]},{c:3,path:[[-3.55,5.2],[-3.55,3.35],[3.3,3.35],[3.3,.75],[-2.65,.75],[-2.65,-2.95],[3.95,-2.95],[3.95,-4.2]],props:[{k:"poplar",x:-3.95,z:-1.25,a:0},{k:"tall",x:.6,z:-5.45,a:0},{k:"poplar",x:-3.2,z:2.05,a:0},{k:"poplar",x:-4.45,z:2.15,a:0},{k:"board",x:3.15,z:-1.15,a:0},{k:"board",x:-1.05,z:-.8,a:0},{k:"balloon",x:.95,z:-4.2,x2:-3.3,z2:-3.15},{k:"tall",x:-4,z:-4.6,a:0},{k:"balloon",x:5.05,z:-3.95,x2:-1,z2:-2.1},{k:"poplar",x:-5.65,z:2.7,a:0}],gates:[{s:11.4,x:3.9,z:.35},{s:14.2,x:.25,z:2.4}],t0:.4166666666666667,sol:[[0,.417],[3.6,.417],[3.6,.433],[3.8,.433],[3.8,.45],[4,.45],[4,.467],[4.2,.467],[4.2,.483],[4.4,.483],[4.4,.5],[4.6,.5],[4.6,.517],[4.8,.517],[4.8,.533],[5,.533],[5,.55],[5.2,.55],[5.2,.567],[5.4,.567],[5.4,.583],[5.6,.583],[5.6,.6],[5.8,.6],[5.8,.617],[6,.617],[6,.633],[6.2,.633],[6.2,.65],[6.4,.65],[6.4,.667],[6.6,.667],[6.6,.683],[6.8,.683],[6.8,.7],[7,.7],[7,.717],[7.2,.717],[7.2,.733],[10.8,.733],[10.8,.7],[11,.7],[11,.667],[11.2,.667],[11.2,.283],[13,.283],[13,.25],[13.2,.25],[13.2,.217],[13.6,.217],[13.6,.2],[14,.2],[14,.167],[16.2,.167],[16.2,.267],[17.2,.267],[17.2,.25],[17.6,.25],[17.6,.233],[22.4,.233],[22.4,.267],[22.6,.267],[22.6,.3],[22.8,.3],[22.8,.35],[23,.35],[23,.4],[23.2,.4],[23.2,.45],[23.4,.45],[23.4,.5],[23.6,.5],[23.6,.533],[23.8,.533],[23.8,.567],[24,.567],[24,.583],[24.2,.583],[24.2,.617],[24.4,.617],[24.4,.633],[24.6,.633],[24.6,.667],[24.8,.667],[24.8,.683],[25,.683],[25,.7],[25.2,.7],[25.2,.733],[25.4,.733],[25.4,.75],[25.6,.75],[25.6,.767],[25.8,.767],[25.8,.783],[26,.783],[26,.8],[26.2,.8],[26.2,.817],[26.4,.817],[26.4,.833],[26.6,.833],[26.6,.85],[26.8,.85],[26.8,.883],[27,.883]]},{c:3,path:[[3.55,5.2],[3.55,3.35],[-2.5,3.35],[-2.5,.75],[3.5,.75],[3.5,-2.6],[-3.35,-2.6],[-3.35,-4.2]],props:[{k:"tower",x:1,z:-1,a:0},{k:"tower",x:4.5,z:-5.85,a:0},{k:"tower",x:4.9,z:-4.1,a:0},{k:"poplar",x:1.45,z:2.1,a:0},{k:"tower",x:-1,z:-4.75,a:0},{k:"balloon",x:-.25,z:-5.2,x2:-3.55,z2:-3.35}],gates:[{s:19,x:3.3,z:-4.3},{s:16.4,x:2.55,z:-1.3}],t0:.7666666666666667,sol:[[0,.767],[1,.767],[1,.733],[3.6,.733],[3.6,.583],[3.8,.583],[3.8,.55],[4,.55],[4,.533],[4.2,.533],[4.2,.517],[4.4,.517],[4.4,.5],[4.6,.5],[4.6,.483],[4.8,.483],[4.8,.45],[5,.45],[5,.433],[5.2,.433],[5.2,.417],[5.4,.417],[5.4,.4],[5.6,.4],[5.6,.383],[5.8,.383],[5.8,.367],[6,.367],[6,.35],[6.2,.35],[6.2,.333],[6.4,.333],[6.4,.317],[6.6,.317],[6.6,.3],[6.8,.3],[6.8,.283],[7,.283],[7,.267],[7.2,.267],[7.2,.25],[7.4,.25],[7.4,.233],[7.6,.233],[7.6,.217],[7.8,.217],[7.8,.2],[8.2,.2],[8.2,.183],[8.4,.183],[8.4,.167],[8.6,.167],[8.6,.15],[9,.15],[9,.133],[9.2,.133],[9.2,.117],[9.4,.117],[9.4,.1],[11.8,.1],[11.8,.133],[12.2,.133],[12.2,.15],[12.6,.15],[12.6,.167],[12.8,.167],[12.8,.183],[13.2,.183],[13.2,.2],[13.6,.2],[13.6,.217],[13.8,.217],[13.8,.233],[14,.233],[14,.25],[14.4,.25],[14.4,.267],[14.6,.267],[14.6,.283],[14.8,.283],[14.8,.3],[15.2,.3],[15.2,.317],[16.2,.317],[16.2,.417],[18.4,.417],[18.4,.4],[18.6,.4],[18.6,.383],[18.8,.383],[18.8,.033],[19.2,.033],[19.2,.2],[20.6,.2],[20.6,.183],[20.8,.183],[20.8,.167],[21,.167],[21,.15],[21.4,.15],[21.4,.133],[21.6,.133],[21.6,.117],[22,.117],[22,.1],[22.2,.1],[22.2,.083],[22.6,.083],[22.6,.067],[23,.067],[23,.05],[23.6,.05],[23.6,.033],[24,.033],[24,.017],[24.6,.017],[24.6,0],[26.4,0]]},{c:3,path:[[3.35,5.2],[3.35,3.7],[-2.45,3.7],[-2.45,1.05],[3.9,1.05],[3.9,-2.4],[-2.75,-2.4],[-2.75,-4.2]],props:[{k:"balloon",x:7.45,z:-1.2,x2:2,z2:-.75},{k:"balloon",x:6.35,z:-6,x2:-.3,z2:-5.9},{k:"tower",x:2.1,z:-.75,a:0},{k:"poplar",x:.8,z:-5.4,a:0},{k:"block",x:-5.05,z:-2.4,a:0},{k:"poplar",x:-.55,z:-5.15,a:0},{k:"board",x:-2.65,z:-.65,a:0},{k:"block",x:-4.6,z:1.25,a:0},{k:"poplar",x:2.8,z:-4.05,a:0}],gates:[{s:10.6,x:.45,z:2.7},{s:15.6,x:3.65,z:1.9}],t0:.9833333333333333,sol:[[0,.983],[9.4,.983],[9.4,.933],[10.4,.933],[10.4,.767],[11.4,.767],[11.4,.783],[11.6,.783],[11.6,.817],[11.8,.817],[11.8,.85],[12,.85],[12,.867],[12.2,.867],[12.2,.883],[12.4,.883],[12.4,.9],[12.8,.9],[12.8,.917],[13.4,.917],[13.4,.933],[13.8,.933],[13.8,.95],[14.4,.95],[14.4,.967],[14.8,.967],[14.8,.983],[15.2,.983],[15.2,.683],[15.4,.683],[15.4,.483],[16.4,.483],[16.4,.5],[16.8,.5],[16.8,.517],[17,.517],[17,.55],[17.2,.55],[17.2,.583],[17.4,.583],[17.4,.617],[19,.617],[19,.733],[19.8,.733],[19.8,.717],[20,.717],[20,.7],[20.2,.7],[20.2,.667],[20.4,.667],[20.4,.65],[20.6,.65],[20.6,.617],[20.8,.617],[20.8,.6],[21,.6],[21,.567],[21.2,.567],[21.2,.533],[21.4,.533],[21.4,.5],[21.6,.5],[21.6,.467],[21.8,.467],[21.8,.45],[22,.45],[22,.417],[22.2,.417],[22.2,.383],[22.4,.383],[22.4,.367],[22.6,.367],[22.6,.333],[22.8,.333],[22.8,.3],[23,.3],[23,.283],[23.2,.283],[23.2,.267],[23.4,.267],[23.4,.233],[23.6,.233],[23.6,.217],[23.8,.217],[23.8,.2],[25.2,.2],[25.2,.183],[25.4,.183],[25.4,.167],[25.6,.167],[25.6,.15],[25.8,.15],[25.8,.133],[26,.133],[26,.1],[26.2,.1]]},{c:3,path:[[2.95,5.2],[2.95,3.45],[-2.45,3.45],[-2.45,.6],[2.8,.6],[2.8,-2.1],[-2,-2.1],[-2,-4.2]],props:[{k:"poplar",x:1,z:2.25,a:0},{k:"tower",x:-4.6,z:-2.65,a:0},{k:"poplar",x:3.75,z:1.6,a:0},{k:"poplar",x:.6,z:-4.1,a:0},{k:"balloon",x:2.65,z:-5.65,x2:.1,z2:-5.75},{k:"tower",x:-4.85,z:-.55,a:0},{k:"tree",x:4.45,z:-3.3,a:0},{k:"balloon",x:4,z:-2.65,x2:-2.35,z2:-3.7},{k:"block",x:3.85,z:-5.7,a:0}],gates:[{s:18.4,x:-.7,z:-.75},{s:11,x:-1.25,z:-.9}],t0:.4,sol:[[0,.4],[1.4,.4],[1.4,.383],[1.6,.383],[1.6,.35],[1.8,.35],[1.8,.3],[2,.3],[2,.267],[2.2,.267],[2.2,.233],[2.4,.233],[2.4,.217],[2.6,.217],[2.6,.183],[2.8,.183],[2.8,.15],[3,.15],[3,.133],[3.2,.133],[3.2,.117],[3.4,.117],[3.4,.1],[3.6,.1],[3.6,.083],[3.8,.083],[3.8,.067],[4.8,.067],[4.8,.25],[7.2,.25],[7.2,.233],[7.6,.233],[7.6,.217],[8,.217],[8,.2],[10.8,.2],[10.8,.367],[14.4,.367],[14.4,.55],[14.8,.55],[14.8,.567],[15.2,.567],[15.2,.583],[15.4,.583],[15.4,.6],[15.6,.6],[15.6,.633],[15.8,.633],[15.8,.65],[16,.65],[16,.767],[17.6,.767],[17.6,.75],[17.8,.75],[17.8,.717],[18,.717],[18,.683],[18.2,.683],[18.2,.65],[18.4,.65],[18.4,.6],[18.6,.6],[18.6,.567],[18.8,.567],[18.8,.517],[19,.517],[19,.467],[19.2,.467],[19.2,.433],[19.4,.433],[19.4,.383],[19.6,.383],[19.6,.35],[19.8,.35],[19.8,.317],[20,.317],[20,.283],[20.2,.283],[20.2,.25],[20.4,.25],[20.4,.217],[20.6,.217],[20.6,.2],[20.8,.2],[20.8,.167],[21,.167],[21,.133],[21.2,.133],[21.2,.1],[21.6,.1],[21.6,.083],[21.8,.083],[21.8,.067],[22.2,.067],[22.2,.05],[22.4,.05],[22.4,.033],[22.6,.033],[22.6,.017],[22.8,.017],[22.8,0],[23,0]]}];var Ia=[{c:0,path:[[3.35,5.2],[3.35,2.35],[-2.65,2.35],[-2.65,-2.25],[3.5,-2.25],[3.5,-4.2]],props:[{k:"poplar",x:2.1,z:3.55,a:0},{k:"poplar",x:.45,z:-3.7,a:0},{k:"poplar",x:.55,z:.95,a:0},{k:"poplar",x:-1.45,z:-.85,a:0},{k:"parasol",x:2.5,z:-5.9,a:0},{k:"parasol",x:1.85,z:-3.95,a:0}],gates:[],t0:.8666666666666667},{c:1,path:[[-3.1,5.2],[-3.1,2.6],[3.9,2.6],[3.9,-1.4],[-2.55,-1.4],[-2.55,-4.2]],props:[{k:"parasol",x:1.4,z:1.45,a:0},{k:"tower",x:-.05,z:-5.1,a:0},{k:"palm",x:-.25,z:-3.25,a:0},{k:"tower",x:3.65,z:-3.2,a:0},{k:"water",x:-.3,z:.95,a:0},{k:"board",x:1.65,z:-4.5,a:0},{k:"hut",x:-3.4,z:-.15,a:.05},{k:"parasol",x:1.85,z:-2.75,a:0}],gates:[{s:7,x:1.2,z:4.1}],t0:.2},{c:2,path:[[-2.85,5.2],[-2.85,3.4],[2.2,3.4],[2.2,-2.2],[-2.9,-2.2],[-2.9,-4.2]],props:[{k:"poplar",x:.55,z:2.1,a:0},{k:"poplar",x:-.3,z:-3.75,a:0},{k:"water",x:4.25,z:.6,a:0},{k:"silo",x:4.25,z:-2,a:0},{k:"silo",x:5.65,z:-4.3,a:0},{k:"silo",x:3.5,z:5.9,a:0},{k:"silo",x:2.25,z:-4.3,a:0},{k:"hay",x:-1.75,z:.25,a:0},{k:"mill",x:-.5,z:-5.8,a:0}],gates:[{s:6.6,x:1.4,z:1.25}],t0:.13333333333333333},{c:3,path:[[-2.65,5.2],[-2.65,2.45],[1.8,2.45],[1.8,-1.9],[-2.6,-1.9],[-2.6,-4.2]],props:[{k:"board",x:-6.2,z:-4.65,a:.6},{k:"tower",x:0,z:.4,a:0},{k:"poplar",x:-3.5,z:1.6,a:0},{k:"tower",x:-4.45,z:-4.05,a:0}],gates:[{s:12.8,x:-1.55,z:-3.25}],t0:.25},{c:0,path:[[-3,5.2],[-3,3.65],[3.65,3.65],[3.65,1],[-2.15,1],[-2.15,-2.35],[2.1,-2.35],[2.1,-4.2]],props:[{k:"house",x:-3.8,z:-4.7,a:0},{k:"poplar",x:-2.9,z:2,a:0},{k:"parasol",x:1.05,z:2.45,a:0},{k:"parasol",x:-1.05,z:-3.35,a:0},{k:"tall",x:-.85,z:-6.05,a:0},{k:"shop",x:-5.3,z:3.6,a:0},{k:"balloon",x:3,z:-5.6,x2:-7.05,z2:-2.8},{k:"tall",x:-5.7,z:-1.5,a:0}],gates:[{s:14.8,x:-.15,z:2},{s:19.2,x:-1.35,z:-.15}],t0:.5166666666666667},{c:1,path:[[3.35,5.2],[3.35,3.85],[-3.35,3.85],[-3.35,.85],[3.7,.85],[3.7,-2.3],[-2.8,-2.3],[-2.8,-4.2]],props:[{k:"hut",x:5.95,z:-1.55,a:0},{k:"tower",x:2.35,z:-5.6,a:0},{k:"board",x:6.1,z:4.05,a:0},{k:"palm",x:4.75,z:2.55,a:0},{k:"water",x:-.7,z:-5.9,a:0},{k:"tower",x:-.15,z:2.35,a:0},{k:"tower",x:5.3,z:.15,a:0},{k:"tower",x:.4,z:-.8,a:0},{k:"balloon",x:3.8,z:-3.2,x2:.05,z2:-4.95},{k:"hut",x:1.15,z:-4.1,a:0}],gates:[{s:20.4,x:5,z:-2.8}],t0:.2833333333333333},{c:2,path:[[-3.5,5.2],[-3.5,4],[2.45,4],[2.45,1],[-3.1,1],[-3.1,-3],[2.2,-3],[2.2,-4.2]],props:[{k:"poplar",x:-4.3,z:-1.95,a:0},{k:"poplar",x:-4.25,z:-4.05,a:0},{k:"silo",x:-4.65,z:2.05,a:0},{k:"tree",x:-5,z:4.15,a:0},{k:"silo",x:-2.15,z:-4.6,a:0},{k:"silo",x:-.4,z:-5.7,a:0},{k:"balloon",x:4.4,z:-4.35,x2:-6.7,z2:-3.2},{k:"balloon",x:1.3,z:-1.05,x2:-5.1,z2:-.9}],gates:[{s:17.4,x:-1.7,z:-.9},{s:13,x:-1.8,z:-.55}],t0:.4},{c:0,path:[[-3.45,5.2],[-3.45,2.9],[3.25,2.9],[3.25,-1.85],[-2.15,-1.85],[-2.15,-4.2]],props:[{k:"tall",x:-5.2,z:-4.65,a:0},{k:"poplar",x:-.4,z:-3.05,a:0},{k:"tree",x:-3.8,z:.3,a:0},{k:"poplar",x:-1.5,z:1.6,a:0},{k:"parasol",x:1.1,z:-.05,a:0},{k:"parasol",x:-2.95,z:1.8,a:0},{k:"tree",x:.25,z:1,a:0},{k:"parasol",x:2.15,z:.5,a:0},{k:"house",x:-5.55,z:2.25,a:0}],gates:[],t0:.6666666666666666},{c:1,path:[[3.25,5.2],[3.25,3.4],[-3.55,3.4],[-3.55,-1.6],[3.8,-1.6],[3.8,-4.2]],props:[{k:"tower",x:-.05,z:1.6,a:0},{k:"hut",x:-1.8,z:1.9,a:0},{k:"parasol",x:.15,z:-4.7,a:0},{k:"tower",x:-4.95,z:-5.7,a:0},{k:"parasol",x:1.55,z:-4.55,a:0},{k:"tower",x:-5.15,z:-2.15,a:0},{k:"palm",x:-5.05,z:5.75,a:0},{k:"parasol",x:2.25,z:-2.75,a:0},{k:"palm",x:.05,z:-.5,a:0},{k:"parasol",x:-4.25,z:-3.65,a:0},{k:"slide",x:-5.3,z:.3,a:0},{k:"parasol",x:2.95,z:1.75,a:0}],gates:[{s:15,x:-1.75,z:-.5}],t0:.8666666666666667},{c:2,path:[[-2.7,5.2],[-2.7,2.55],[3.25,2.55],[3.25,-1.8],[-2.15,-1.8],[-2.15,-4.2]],props:[{k:"poplar",x:-4.15,z:3.1,a:0},{k:"mill",x:-5.2,z:.3,a:0},{k:"poplar",x:-.85,z:.05,a:0},{k:"poplar",x:-1.75,z:1.15,a:0},{k:"tree",x:1.65,z:-.25,a:0},{k:"silo",x:3.8,z:-4.25,a:0},{k:"silo",x:-4.45,z:-2.6,a:0},{k:"barn",x:5.75,z:2.3,a:-.6},{k:"silo",x:-.2,z:-5.8,a:0},{k:"poplar",x:.4,z:-3.15,a:0},{k:"poplar",x:.45,z:1.05,a:0},{k:"poplar",x:2.05,z:-5,a:0}],gates:[{s:11.8,x:5.05,z:-.25}],t0:.8333333333333334},{c:3,path:[[3.45,5.2],[3.45,2.55],[-3.55,2.55],[-3.55,-1.5],[3.75,-1.5],[3.75,-4.2]],props:[{k:"tall",x:-.9,z:-3.6,a:0},{k:"tower",x:1.25,z:-6.1,a:0},{k:"tower",x:1.9,z:-3,a:0},{k:"block",x:5.75,z:-1.2,a:0},{k:"poplar",x:-1.45,z:.65,a:0},{k:"tower",x:4.95,z:2.7,a:0}],gates:[{s:5.8,x:1.6,z:4}],t0:.18333333333333332},{c:0,path:[[3.25,5.2],[3.25,3.1],[-3.8,3.1],[-3.8,.3],[1.9,.3],[1.9,-2.1],[-3,-2.1],[-3,-4.2]],props:[{k:"parasol",x:-.8,z:-3.3,a:0},{k:"tall",x:3.85,z:.85,a:0},{k:"parasol",x:2.4,z:2.1,a:0},{k:"tree",x:4.85,z:3.9,a:0},{k:"parasol",x:1.1,z:1.9,a:0},{k:"poplar",x:-.9,z:1.55,a:0},{k:"balloon",x:.5,z:-4.6,x2:-5.5,z2:-4.5},{k:"tall",x:-5.75,z:-5.8,a:0}],gates:[{s:12.4,x:-3.7,z:-.6},{s:20.8,x:-1.75,z:-1}],t0:.5333333333333333},{c:1,path:[[-3.9,5.2],[-3.9,3.25],[2.4,3.25],[2.4,0],[-2.8,0],[-2.8,-3],[3.25,-3],[3.25,-4.2]],props:[{k:"parasol",x:5.05,z:1.45,a:0},{k:"water",x:-4.25,z:1.35,a:0},{k:"tower",x:1.25,z:-5.1,a:0},{k:"tower",x:2.45,z:-1.5,a:0},{k:"balloon",x:2.9,z:-2.5,x2:-7.05,z2:-1.55}],gates:[{s:8.6,x:3.3,z:1.4}],t0:.26666666666666666},{c:2,path:[[-3.7,5.2],[-3.7,3.25],[2.15,3.25],[2.15,.55],[-3.55,.55],[-3.55,-2.7],[2,-2.7],[2,-4.2]],props:[{k:"balloon",x:1.5,z:-3.8,x2:-8.2,z2:-3.55},{k:"tree",x:-6,z:-2.15,a:0},{k:"poplar",x:-.8,z:-5.7,a:0},{k:"poplar",x:-1.55,z:1.9,a:0},{k:"hay",x:4.9,z:5.05,a:0},{k:"tree",x:-1.4,z:5.55,a:0},{k:"mill",x:-5.8,z:3,a:0},{k:"tree",x:-4.3,z:-4.25,a:0},{k:"poplar",x:-2.3,z:-4.05,a:0},{k:"poplar",x:-5.95,z:-3.7,a:0},{k:"balloon",x:3.05,z:-4,x2:-5.8,z2:-2.6},{k:"silo",x:-3.2,z:-6.3,a:0},{k:"poplar",x:.1,z:-4.3,a:0},{k:"water",x:4.4,z:-5.45,a:0}],gates:[{s:19.8,x:-2.6,z:-1.3},{s:14.2,x:-4.05,z:1.6}],t0:.23333333333333334},{c:0,path:[[-3.1,5.2],[-3.1,3.2],[2.4,3.2],[2.4,-1.8],[-2.8,-1.8],[-2.8,-4.2]],props:[{k:"house",x:-.15,z:-5.5,a:0},{k:"parasol",x:1.2,z:1.6,a:0},{k:"poplar",x:-.3,z:2,a:0},{k:"tree",x:-5.8,z:3.65,a:0},{k:"stall",x:5.3,z:-1.85,a:0},{k:"poplar",x:.05,z:-3.15,a:0},{k:"poplar",x:-1.3,z:-3.6,a:0},{k:"poplar",x:-3.85,z:-1.45,a:0},{k:"parasol",x:1,z:.4,a:0},{k:"house",x:-4.75,z:1,a:0},{k:"poplar",x:4.55,z:.85,a:0}],gates:[],t0:.16666666666666666},{c:1,path:[[-2.65,5.2],[-2.65,3.3],[3,3.3],[3,-1.9],[-3.6,-1.9],[-3.6,-4.2]],props:[{k:"tower",x:1.2,z:.35,a:0},{k:"tower",x:-5.4,z:-6.25,a:0},{k:"tower",x:-1.05,z:-4.05,a:0}],gates:[{s:15.8,x:-1,z:-.55}],t0:.18333333333333332},{c:2,path:[[3.25,5.2],[3.25,3.25],[-3.7,3.25],[-3.7,-1.8],[1.9,-1.8],[1.9,-4.2]],props:[{k:"mill",x:-.5,z:-.2,a:0},{k:"silo",x:1.5,z:1.6,a:0},{k:"poplar",x:-.95,z:-3.05,a:0},{k:"water",x:-.05,z:-5.75,a:0},{k:"poplar",x:-2.35,z:-.55,a:0}],gates:[{s:14.8,x:-2.8,z:-2.75}],t0:.6666666666666666},{c:3,path:[[-2.9,5.2],[-2.9,2.6],[2.8,2.6],[2.8,-2.05],[-3.6,-2.05],[-3.6,-4.2]],props:[{k:"block",x:-5.8,z:-2.95,a:0},{k:"board",x:1.05,z:.95,a:0},{k:"block",x:-4.75,z:-.05,a:0},{k:"poplar",x:-1.4,z:.55,a:0},{k:"poplar",x:-.55,z:-5.45,a:0},{k:"tree",x:4.8,z:.5,a:0},{k:"tower",x:-.05,z:-3.7,a:0},{k:"tower",x:4.9,z:-1.5,a:0},{k:"poplar",x:-1.55,z:-6.2,a:0}],gates:[{s:13.4,x:.5,z:-1}],t0:.7333333333333333},{c:0,path:[[-2.65,5.2],[-2.65,3.05],[3.2,3.05],[3.2,.35],[-1.95,.35],[-1.95,-2.3],[3.45,-2.3],[3.45,-4.2]],props:[{k:"parasol",x:.2,z:-1,a:0},{k:"poplar",x:-3.3,z:-3.4,a:0},{k:"poplar",x:-.4,z:-3.7,a:0},{k:"house",x:-6.05,z:.9,a:0},{k:"balloon",x:3.3,z:-1.5,x2:-3.8,z2:-1.65},{k:"parasol",x:-.8,z:-1,a:0},{k:"poplar",x:1.5,z:-5.4,a:0},{k:"parasol",x:-3.7,z:2.65,a:0},{k:"tall",x:-5.75,z:3.95,a:0}],gates:[{s:14.6,x:-3.2,z:.95},{s:12,x:-.5,z:1.5}],t0:.26666666666666666},{c:1,path:[[-3.35,5.2],[-3.35,3.95],[2.1,3.95],[2.1,1],[-3.65,1],[-3.65,-2.45],[3.6,-2.45],[3.6,-4.2]],props:[{k:"tower",x:3.55,z:5.5,a:0},{k:"palm",x:-6,z:-4.3,a:0},{k:"balloon",x:1.95,z:-1.65,x2:-8.2,z2:.8},{k:"tower",x:1.05,z:-4.15,a:0},{k:"parasol",x:-2.75,z:-3.5,a:0},{k:"hut",x:3.65,z:1.9,a:-.4},{k:"tower",x:1.7,z:-.9,a:0},{k:"hut",x:-1.55,z:-4.15,a:0},{k:"palm",x:2,z:-5.3,a:0}],gates:[{s:7.6,x:2.65,z:4.1}],t0:.25},{c:2,path:[[2.75,5.2],[2.75,3.2],[-3.3,3.2],[-3.3,.5],[2.45,.5],[2.45,-3.15],[-2.35,-3.15],[-2.35,-4.2]],props:[{k:"balloon",x:3,z:-3.5,x2:-4.6,z2:-3.6},{k:"silo",x:3.7,z:1.75,a:0},{k:"silo",x:-3.9,z:-6.25,a:0},{k:"silo",x:6,z:1.8,a:0},{k:"silo",x:1.4,z:-5.2,a:0},{k:"poplar",x:.3,z:1.8,a:0},{k:"balloon",x:4.8,z:-5.5,x2:-2.65,z2:-5.2},{k:"silo",x:-3.65,z:-2.5,a:0}],gates:[{s:18.6,x:3.8,z:-1.25},{s:10.8,x:-1,z:1.7}],t0:.7833333333333333},{c:0,path:[[-3.85,5.2],[-3.85,3.35],[2.9,3.35],[2.9,-2.4],[-3.85,-2.4],[-3.85,-4.2]],props:[{k:"poplar",x:-1.2,z:2.1,a:0},{k:"poplar",x:1.65,z:1.8,a:0},{k:"poplar",x:.65,z:-4.2,a:0},{k:"parasol",x:1.15,z:-1.25,a:0},{k:"parasol",x:1.75,z:.45,a:0},{k:"parasol",x:-.6,z:-3.8,a:0},{k:"parasol",x:-2.75,z:-3.5,a:0},{k:"poplar",x:-2,z:-4.75,a:0}],gates:[],t0:.16666666666666666},{c:1,path:[[3.8,5.2],[3.8,2.9],[-2,2.9],[-2,-1.6],[2.95,-1.6],[2.95,-4.2]],props:[{k:"tower",x:-.4,z:.55,a:0},{k:"tower",x:-2.35,z:-3.05,a:0},{k:"board",x:-.4,z:-3.6,a:.15},{k:"tower",x:-1.2,z:-5.85,a:0},{k:"parasol",x:1.3,z:5.85,a:0},{k:"hut",x:-5.1,z:-.9,a:0}],gates:[{s:14.2,x:1.45,z:-.8}],t0:.85},{c:2,path:[[-3.1,5.2],[-3.1,2.7],[3.05,2.7],[3.05,-1.25],[-3.6,-1.25],[-3.6,-4.2]],props:[{k:"tree",x:-5.6,z:1.9,a:0},{k:"silo",x:-4.95,z:3.85,a:0},{k:"mill",x:-3.65,z:1.35,a:0},{k:"poplar",x:-1.15,z:1.25,a:0},{k:"water",x:-1.6,z:-3.2,a:0},{k:"poplar",x:1.45,z:0,a:0},{k:"poplar",x:.3,z:1.5,a:0},{k:"tree",x:3.15,z:-2.75,a:0},{k:"poplar",x:0,z:-2.95,a:0},{k:"mill",x:-1.4,z:-5.15,a:0},{k:"mill",x:-5.05,z:-1.05,a:0}],gates:[{s:7.6,x:1.3,z:3.55}],t0:.95},{c:3,path:[[3.85,5.2],[3.85,2.35],[-2.15,2.35],[-2.15,-1.7],[3.65,-1.7],[3.65,-4.2]],props:[{k:"board",x:3.2,z:.85,a:-.35},{k:"tower",x:5.45,z:4.35,a:0},{k:"block",x:6.1,z:-1.9,a:0},{k:"tower",x:1.5,z:-3.4,a:0},{k:"block",x:-4.85,z:-3.5,a:0},{k:"poplar",x:6.2,z:.7,a:0},{k:"poplar",x:5.1,z:2.75,a:0},{k:"tower",x:1.4,z:-6.05,a:0},{k:"tree",x:-.55,z:.65,a:0}],gates:[{s:8.6,x:-1.75,z:3.6}],t0:.21666666666666667},{c:0,path:[[3.9,5.2],[3.9,4.2],[-3,4.2],[-3,1.1],[3.55,1.1],[3.55,-2.75],[-1.95,-2.75],[-1.95,-4.2]],props:[{k:"poplar",x:4.05,z:2.6,a:0},{k:"tree",x:5.75,z:-3.1,a:0},{k:"poplar",x:4.9,z:-1.5,a:0},{k:"poplar",x:1.4,z:-.9,a:0},{k:"poplar",x:6.05,z:-5.15,a:0},{k:"poplar",x:-5.45,z:3,a:0},{k:"tall",x:4.25,z:-6.1,a:0},{k:"balloon",x:5.4,z:-1.8,x2:-5.85,z2:-.55}],gates:[{s:8.8,x:-4.15,z:4.4},{s:18,x:4.9,z:.6}],t0:.9333333333333333},{c:1,path:[[-3.45,5.2],[-3.45,3.4],[3.85,3.4],[3.85,.9],[-1.95,.9],[-1.95,-2.8],[1.8,-2.8],[1.8,-4.2]],props:[{k:"tower",x:-3.45,z:-.35,a:0},{k:"slide",x:4.35,z:5.35,a:0},{k:"tower",x:4.45,z:-.25,a:0},{k:"tower",x:-.25,z:-5,a:0},{k:"parasol",x:-3,z:1.8,a:0},{k:"balloon",x:2.65,z:-2.45,x2:-3,z2:-3.8},{k:"parasol",x:3.1,z:-.15,a:0},{k:"tower",x:-3.45,z:-4.5,a:0},{k:"palm",x:2.1,z:-.35,a:0}],gates:[{s:6.2,x:2.1,z:2}],t0:.48333333333333334},{c:2,path:[[2.75,5.2],[2.75,3.35],[-3.15,3.35],[-3.15,.4],[2.25,.4],[2.25,-2.7],[-3.55,-2.7],[-3.55,-4.2]],props:[{k:"poplar",x:3.3,z:-4.85,a:0},{k:"silo",x:3.75,z:-2.95,a:0},{k:"mill",x:4.05,z:1.5,a:0},{k:"poplar",x:-.75,z:1.85,a:0},{k:"balloon",x:4.2,z:-3.7,x2:-1.75,z2:-5.25},{k:"balloon",x:3.05,z:-8.6,x2:-2.85,z2:-6.45},{k:"poplar",x:.9,z:1.95,a:0},{k:"tree",x:3.8,z:-1,a:0},{k:"silo",x:5.5,z:3.05,a:0},{k:"poplar",x:2.15,z:-4.3,a:0},{k:"silo",x:5.3,z:-5.4,a:0}],gates:[{s:21,x:.35,z:-4.25},{s:12.8,x:-2.05,z:1.25}],t0:.3333333333333333},{c:0,path:[[3.25,5.2],[3.25,3.3],[-2.3,3.3],[-2.3,-1.8],[3.1,-1.8],[3.1,-4.2]],props:[{k:"poplar",x:-4.05,z:.5,a:0},{k:"poplar",x:.95,z:2.05,a:0},{k:"parasol",x:-.75,z:2.05,a:0},{k:"poplar",x:-4.6,z:-1,a:0},{k:"parasol",x:-3.55,z:-.65,a:0},{k:"poplar",x:-3,z:-4.05,a:0},{k:"parasol",x:1.6,z:-3.5,a:0},{k:"tree",x:-.25,z:-3.3,a:0},{k:"poplar",x:.45,z:-5.45,a:0},{k:"parasol",x:.85,z:-4.4,a:0},{k:"poplar",x:-3.55,z:-2.55,a:0}],gates:[],t0:.8},{c:1,path:[[3.2,5.2],[3.2,2.45],[-3.3,2.45],[-3.3,-1.35],[3.6,-1.35],[3.6,-4.2]],props:[{k:"board",x:-2.9,z:-4.9,a:.6},{k:"board",x:4.6,z:2.05,a:0},{k:"hut",x:-1.3,z:.9,a:0},{k:"water",x:1.1,z:-6,a:0},{k:"board",x:2.45,z:.9,a:0},{k:"tower",x:-3.5,z:-3.2,a:0},{k:"parasol",x:4.8,z:3.75,a:0},{k:"parasol",x:-1.35,z:-2.35,a:0},{k:"parasol",x:5.4,z:1,a:0},{k:"tower",x:1.8,z:-3.05,a:0},{k:"parasol",x:.2,z:-3.4,a:0}],gates:[{s:12.8,x:-1.6,z:-.55}],t0:.21666666666666667},{c:2,path:[[-3.45,5.2],[-3.45,2.3],[3.65,2.3],[3.65,-1.65],[-3.25,-1.65],[-3.25,-4.2]],props:[{k:"tree",x:-1.95,z:4.2,a:0},{k:"poplar",x:.25,z:1,a:0},{k:"silo",x:4.7,z:-2.95,a:0},{k:"tree",x:-1.05,z:-3.3,a:0},{k:"silo",x:-1.25,z:-5.7,a:0},{k:"silo",x:5.3,z:-.65,a:0},{k:"poplar",x:2.45,z:.95,a:0},{k:"silo",x:3.3,z:-4.7,a:0},{k:"poplar",x:2.65,z:-3.2,a:0}],gates:[{s:15,x:.95,z:-2.9}],t0:.15},{c:3,path:[[-3.1,5.2],[-3.1,2.25],[1.9,2.25],[1.9,-1.7],[-3.6,-1.7],[-3.6,-4.2]],props:[{k:"tower",x:.15,z:-3.55,a:0},{k:"poplar",x:-4.75,z:3,a:0},{k:"block",x:-.3,z:-5.9,a:0},{k:"tower",x:-2.3,z:-.2,a:0}],gates:[{s:15.8,x:-2.3,z:-3.1}],t0:.4},{c:0,path:[[-3.3,5.2],[-3.3,3.5],[2.2,3.5],[2.2,-.1],[-2.3,-.1],[-2.3,-2.75],[2.2,-2.75],[2.2,-4.2]],props:[{k:"parasol",x:.95,z:2.5,a:0},{k:"poplar",x:-2.35,z:2.3,a:0},{k:"poplar",x:-.8,z:1.95,a:0},{k:"tall",x:-1.65,z:-5.15,a:0},{k:"balloon",x:.85,z:-4.95,x2:-3,z2:-4.25},{k:"tree",x:-4.25,z:2.6,a:0},{k:"parasol",x:.25,z:-5.6,a:0}],gates:[{s:5.6,x:.7,z:4.85},{s:13.8,x:-3.3,z:-.25}],t0:.2},{c:1,path:[[3.45,5.2],[3.45,3.2],[-2.85,3.2],[-2.85,.9],[2.95,.9],[2.95,-2.5],[-2.35,-2.5],[-2.35,-4.2]],props:[{k:"parasol",x:2.65,z:-3.6,a:0},{k:"tower",x:.7,z:-6.4,a:0},{k:"parasol",x:4.45,z:-3.65,a:0},{k:"parasol",x:1.45,z:-.2,a:0},{k:"tower",x:6.05,z:-4.55,a:0},{k:"board",x:1.25,z:-4.1,a:0},{k:"tower",x:4.85,z:-.3,a:0},{k:"parasol",x:4.2,z:2.75,a:0},{k:"hut",x:5.7,z:2.2,a:0},{k:"balloon",x:3.55,z:-1.6,x2:.3,z2:-2.05},{k:"palm",x:4.05,z:1.15,a:0},{k:"parasol",x:-1,z:-5.55,a:0}],gates:[{s:12,x:-.65,z:-.95}],t0:.5666666666666667},{c:2,path:[[3.4,5.2],[3.4,3.85],[-2.4,3.85],[-2.4,1],[2.2,1],[2.2,-2.6],[-2.5,-2.6],[-2.5,-4.2]],props:[{k:"balloon",x:4.75,z:-2.25,x2:-2.7,z2:-4.7},{k:"poplar",x:-.6,z:-5.75,a:0},{k:"silo",x:4,z:-.65,a:0},{k:"poplar",x:-5.7,z:3.1,a:0},{k:"water",x:3.75,z:-3.4,a:0},{k:"mill",x:3.65,z:-5.6,a:0},{k:"balloon",x:6.5,z:.15,x2:-2.45,z2:-1.8},{k:"poplar",x:.7,z:-3.9,a:0},{k:"barn",x:5.5,z:2.35,a:0}],gates:[{s:6,x:-1.85,z:5.95},{s:12.8,x:.7,z:-.15}],t0:.3333333333333333},{c:0,path:[[2.65,5.2],[2.65,3.05],[-2.15,3.05],[-2.15,-1.55],[3.85,-1.55],[3.85,-4.2]],props:[{k:"parasol",x:2.55,z:-3.15,a:0},{k:"poplar",x:1.1,z:1.75,a:0},{k:"poplar",x:-.65,z:-.2,a:0},{k:"parasol",x:-.4,z:1.75,a:0},{k:"poplar",x:1.1,z:-3.05,a:0}],gates:[],t0:.7},{c:1,path:[[3.2,5.2],[3.2,3.25],[-3.4,3.25],[-3.4,-1.7],[3.15,-1.7],[3.15,-4.2]],props:[{k:"tower",x:4.25,z:-.2,a:0},{k:"hut",x:2.65,z:1.35,a:0},{k:"tower",x:-1.85,z:-3.35,a:0},{k:"parasol",x:1.5,z:-2.9,a:0},{k:"palm",x:-6.05,z:-.35,a:0},{k:"parasol",x:-.5,z:-3.45,a:0},{k:"board",x:-1.6,z:.9,a:0},{k:"hut",x:4.45,z:2.55,a:0},{k:"hut",x:1.1,z:-4.7,a:0},{k:"parasol",x:-.1,z:.5,a:0}],gates:[{s:15,x:.5,z:-.9}],t0:.38333333333333336},{c:2,path:[[3.35,5.2],[3.35,3.35],[-3.45,3.35],[-3.45,-1.25],[3.6,-1.25],[3.6,-4.2]],props:[{k:"silo",x:-.25,z:1.6,a:0},{k:"silo",x:-5.15,z:-.2,a:0},{k:"mill",x:-1.05,z:-3.25,a:0},{k:"poplar",x:-5.65,z:-2.3,a:0},{k:"poplar",x:-1.8,z:2,a:0},{k:"silo",x:-3.85,z:-2.65,a:0},{k:"silo",x:-2.15,z:-4.9,a:0},{k:"silo",x:1.85,z:-3.4,a:0},{k:"mill",x:.65,z:-5.8,a:0}],gates:[{s:9.4,x:-5.1,z:2.2}],t0:.8833333333333333},{c:3,path:[[-3.35,5.2],[-3.35,2.95],[3.3,2.95],[3.3,-2.1],[-2.15,-2.1],[-2.15,-4.2]],props:[{k:"tower",x:3.45,z:-6.2,a:0},{k:"tower",x:-.3,z:-3.8,a:0},{k:"poplar",x:1.25,z:-3.5,a:0},{k:"tree",x:1.05,z:-5.7,a:0},{k:"board",x:1.45,z:1.3,a:0},{k:"poplar",x:-.85,z:.75,a:0},{k:"tower",x:-3.5,z:-.35,a:0},{k:"tall",x:5.5,z:.55,a:0},{k:"tall",x:5.6,z:-2.55,a:0}],gates:[{s:17.2,x:-.15,z:-1.1}],t0:.5333333333333333},{c:0,path:[[3.25,5.2],[3.25,3.3],[-2.55,3.3],[-2.55,.15],[2.6,.15],[2.6,-2.75],[-3.45,-2.75],[-3.45,-4.2]],props:[{k:"parasol",x:-2.35,z:-1.25,a:0},{k:"poplar",x:1.05,z:2,a:0},{k:"parasol",x:-.2,z:-1.1,a:0},{k:"balloon",x:.35,z:-2.1,x2:-6.35,z2:-2.05},{k:"poplar",x:4.3,z:3.3,a:0},{k:"poplar",x:-.05,z:-4,a:0},{k:"poplar",x:-1.6,z:-4,a:0},{k:"parasol",x:.7,z:-1.15,a:0},{k:"tall",x:1.25,z:-6.4,a:0},{k:"tall",x:5.55,z:-3.4,a:0}],gates:[{s:6.6,x:-.8,z:4.5},{s:19.4,x:2,z:-3.8}],t0:.7833333333333333},{c:1,path:[[-3.6,5.2],[-3.6,3.9],[3,3.9],[3,.15],[-3.65,.15],[-3.65,-2.3],[3.1,-2.3],[3.1,-4.2]],props:[{k:"parasol",x:-.8,z:2.65,a:0},{k:"tower",x:-5.1,z:-.1,a:0},{k:"board",x:1.5,z:2.15,a:.35},{k:"parasol",x:-2,z:-4.1,a:0},{k:"tower",x:-.25,z:-6.15,a:0},{k:"balloon",x:-.35,z:-5.95,x2:-4.75,z2:-4.8},{k:"tower",x:-5.9,z:-5.45,a:0},{k:"hut",x:-5.55,z:4.15,a:0},{k:"water",x:-3.45,z:-4,a:0}],gates:[{s:22.2,x:.45,z:-3.95}],t0:.65},{c:2,path:[[3.35,5.2],[3.35,3.25],[-2.2,3.25],[-2.2,.8],[3.7,.8],[3.7,-3.1],[-2.8,-3.1],[-2.8,-4.2]],props:[{k:"silo",x:3.85,z:-4.65,a:0},{k:"balloon",x:7.35,z:-3.55,x2:.2,z2:-5.45},{k:"silo",x:1.35,z:-4.9,a:0},{k:"poplar",x:2.05,z:-1.9,a:0},{k:"hay",x:5.55,z:2.75,a:.15},{k:"silo",x:5.8,z:-4.85,a:0},{k:"silo",x:-1.05,z:-6.1,a:0},{k:"balloon",x:4.05,z:-2.15,x2:-1.05,z2:-1.6}],gates:[{s:11.8,x:1.55,z:1.9},{s:15.4,x:4.15,z:1.15}],t0:.6166666666666667},{c:0,path:[[3.3,5.2],[3.3,3.4],[-3.85,3.4],[-3.85,-1.5],[2.6,-1.5],[2.6,-4.2]],props:[{k:"house",x:3.05,z:1,a:0},{k:"poplar",x:4.9,z:2.1,a:0},{k:"parasol",x:-1.3,z:1.6,a:0},{k:"house",x:-2.3,z:-5.75,a:0},{k:"poplar",x:.35,z:-3.1,a:0},{k:"parasol",x:-2,z:-.1,a:0},{k:"parasol",x:1.45,z:-3.4,a:0},{k:"parasol",x:4.95,z:3.35,a:0},{k:"parasol",x:-.4,z:.75,a:0},{k:"parasol",x:-1.8,z:-2.8,a:0},{k:"tree",x:.45,z:-5.8,a:0},{k:"parasol",x:0,z:-4.15,a:0}],gates:[],t0:.16666666666666666},{c:1,path:[[3.65,5.2],[3.65,3.05],[-1.9,3.05],[-1.9,-1.35],[3.3,-1.35],[3.3,-4.2]],props:[{k:"parasol",x:-.25,z:1.35,a:0},{k:"parasol",x:.7,z:1.3,a:0},{k:"palm",x:.5,z:-5.3,a:0},{k:"water",x:2.45,z:1.4,a:0},{k:"tower",x:4.5,z:1,a:0},{k:"parasol",x:1.8,z:-4.85,a:0},{k:"tower",x:1.75,z:-3.35,a:0}],gates:[{s:12,x:-.7,z:-2.9}],t0:.6},{c:2,path:[[-2.8,5.2],[-2.8,2.4],[3.35,2.4],[3.35,-2.1],[-3.1,-2.1],[-3.1,-4.2]],props:[{k:"silo",x:-.95,z:-4.7,a:0},{k:"poplar",x:-4.6,z:-2.9,a:0},{k:"poplar",x:.8,z:1.15,a:0},{k:"poplar",x:1.3,z:-3.55,a:0},{k:"water",x:2.25,z:-5.35,a:0},{k:"water",x:5.25,z:-.5,a:0},{k:"silo",x:-5.55,z:6,a:0},{k:"silo",x:4.95,z:-2.7,a:0},{k:"silo",x:-.95,z:4,a:0},{k:"silo",x:5.4,z:-5.05,a:0},{k:"silo",x:-5.45,z:-1.3,a:0},{k:"tree",x:.05,z:-6.35,a:0},{k:"hay",x:-5,z:4.1,a:0}],gates:[{s:16,x:-1.95,z:-1.2}],t0:.11666666666666667},{c:3,path:[[-3.7,5.2],[-3.7,2.95],[2.4,2.95],[2.4,-2],[-3.45,-2],[-3.45,-4.2]],props:[{k:"poplar",x:3.9,z:.4,a:0},{k:"tower",x:-2.05,z:-.05,a:0},{k:"board",x:.5,z:.65,a:0},{k:"tower",x:-1.4,z:-3.75,a:0},{k:"tall",x:-5.5,z:2.4,a:0},{k:"tower",x:-2.05,z:-6.35,a:0},{k:"poplar",x:-3.25,z:1.75,a:0}],gates:[{s:6.6,x:1.65,z:4.5}],t0:.4666666666666667},{c:0,path:[[-3.55,5.2],[-3.55,4],[2.65,4],[2.65,.8],[-2.3,.8],[-2.3,-2.2],[3.85,-2.2],[3.85,-4.2]],props:[{k:"poplar",x:.35,z:-.95,a:0},{k:"parasol",x:-2.5,z:2.7,a:0},{k:"tall",x:-4.5,z:1,a:0},{k:"parasol",x:.9,z:-3.4,a:0},{k:"poplar",x:-3.8,z:-1.95,a:0},{k:"poplar",x:-1.35,z:2.8,a:0},{k:"tall",x:1.5,z:-6.35,a:0},{k:"balloon",x:5.25,z:-4.45,x2:-5.3,z2:-2.3},{k:"parasol",x:-.6,z:-3.35,a:0},{k:"parasol",x:-1.6,z:-4.85,a:0},{k:"tree",x:-3.05,z:-4.45,a:0}],gates:[{s:11.6,x:1.5,z:2.2},{s:18.4,x:-1,z:-.75}],t0:.65},{c:1,path:[[-2.95,5.2],[-2.95,3.55],[2,3.55],[2,1],[-3.95,1],[-3.95,-2.6],[3.7,-2.6],[3.7,-4.2]],props:[{k:"parasol",x:-4.65,z:4.1,a:0},{k:"board",x:-6.05,z:2.7,a:0},{k:"tower",x:-5.15,z:-3.1,a:0},{k:"parasol",x:-1.85,z:-.35,a:0},{k:"balloon",x:1.3,z:-2.35,x2:-3.3,z2:-.85},{k:"water",x:5.9,z:-6.05,a:0},{k:"parasol",x:-.3,z:-6.25,a:0},{k:"parasol",x:-2,z:-1.45,a:0},{k:"tower",x:.95,z:-5.4,a:0},{k:"parasol",x:.55,z:-3.8,a:0}],gates:[{s:10.4,x:1.1,z:.1}],t0:.38333333333333336},{c:2,path:[[-3.55,5.2],[-3.55,3.5],[3.8,3.5],[3.8,.5],[-2.6,.5],[-2.6,-2.8],[2.1,-2.8],[2.1,-4.2]],props:[{k:"poplar",x:.4,z:2.05,a:0},{k:"balloon",x:5.05,z:-2.65,x2:-1.8,z2:-4.05},{k:"hay",x:1.85,z:-1.05,a:0},{k:"poplar",x:-3.9,z:-4.4,a:0},{k:"water",x:-.6,z:-4.5,a:0},{k:"balloon",x:5.8,z:-6.15,x2:-3,z2:-7.95},{k:"silo",x:4.35,z:-3.25,a:0},{k:"water",x:-4.9,z:.8,a:0},{k:"silo",x:-5.45,z:2.9,a:0},{k:"water",x:4.75,z:-5.6,a:0}],gates:[{s:22.2,x:-2.25,z:-3.75},{s:10,x:4.7,z:1.2}],t0:.1},{c:0,path:[[-2.7,5.2],[-2.7,3.35],[2.3,3.35],[2.3,-2.4],[-2.65,-2.4],[-2.65,-4.2]],props:[{k:"poplar",x:.1,z:1.8,a:0},{k:"poplar",x:4.65,z:-1.6,a:0},{k:"poplar",x:-.7,z:-4,a:0},{k:"poplar",x:3.7,z:.95,a:0},{k:"tree",x:1.45,z:-3.95,a:0},{k:"parasol",x:4.05,z:-.7,a:0},{k:"parasol",x:3.55,z:-2.15,a:0},{k:"tree",x:-.05,z:-5.55,a:0},{k:"parasol",x:2.95,z:-3.85,a:0}],gates:[],t0:.2},{c:1,path:[[-3.65,5.2],[-3.65,2.4],[1.8,2.4],[1.8,-1.85],[-2.7,-1.85],[-2.7,-4.2]],props:[{k:"water",x:-2.9,z:.25,a:0},{k:"tower",x:-5.7,z:-.35,a:0},{k:"parasol",x:-1.5,z:.7,a:0},{k:"parasol",x:-3.75,z:1.5,a:0},{k:"water",x:-.75,z:-5.85,a:0},{k:"tower",x:.75,z:-3.45,a:0}],gates:[{s:4.6,x:-2.35,z:3.25}],t0:.6333333333333333},{c:2,path:[[-2.8,5.2],[-2.8,3.15],[2.8,3.15],[2.8,-1.85],[-3.3,-1.85],[-3.3,-4.2]],props:[{k:"water",x:.8,z:1.25,a:0},{k:"poplar",x:1.35,z:-.4,a:0},{k:"poplar",x:.1,z:-3.2,a:0},{k:"tree",x:-1.6,z:1.55,a:0},{k:"poplar",x:-1.55,z:-3.05,a:0},{k:"silo",x:3.15,z:-5.45,a:0},{k:"water",x:-1,z:-6.35,a:0},{k:"mill",x:-4.95,z:2.35,a:0}],gates:[{s:16.8,x:-3.25,z:-.75}],t0:.16666666666666666},{c:3,path:[[3,5.2],[3,2.8],[-2.9,2.8],[-2.9,-2.2],[2.9,-2.2],[2.9,-4.2]],props:[{k:"poplar",x:-1.55,z:1,a:0},{k:"tower",x:0,z:-.15,a:0},{k:"tower",x:-4.15,z:-2.7,a:0},{k:"block",x:-4.15,z:-5.8,a:0},{k:"poplar",x:-.95,z:-5.65,a:0},{k:"tree",x:1.5,z:1.3,a:0}],gates:[{s:15.2,x:-.1,z:-3.35}],t0:.7333333333333333},{c:0,path:[[3.95,5.2],[3.95,4.05],[-2,4.05],[-2,.2],[1.95,.2],[1.95,-3.05],[-2.4,-3.05],[-2.4,-4.2]],props:[{k:"tall",x:.45,z:-5.75,a:0},{k:"tall",x:4.9,z:1.2,a:0},{k:"parasol",x:.9,z:2.8,a:0},{k:"house",x:-5.4,z:-.9,a:0},{k:"parasol",x:0,z:2.8,a:0},{k:"parasol",x:-2.55,z:-.5,a:0},{k:"parasol",x:-.65,z:2.15,a:0},{k:"balloon",x:1.75,z:-3.85,x2:-1.95,z2:-5.45},{k:"tall",x:-5.15,z:-4.1,a:0}],gates:[{s:8,x:-3.9,z:2.5},{s:11.4,x:.75,z:-1.1}],t0:.2833333333333333},{c:1,path:[[3.35,5.2],[3.35,3.15],[-3.55,3.15],[-3.55,.5],[1.95,.5],[1.95,-2.95],[-2.2,-2.95],[-2.2,-4.2]],props:[{k:"slide",x:5,z:2.6,a:0},{k:"parasol",x:2.25,z:2.05,a:0},{k:"parasol",x:4.5,z:.8,a:0},{k:"palm",x:6.05,z:.8,a:0},{k:"tower",x:2.8,z:-6.05,a:0},{k:"board",x:3.45,z:-2.25,a:0},{k:"hut",x:3.9,z:-4.15,a:0},{k:"parasol",x:3,z:.7,a:0},{k:"balloon",x:5.25,z:-2.75,x2:-2.9,z2:-4.45},{k:"parasol",x:.85,z:-.6,a:0}],gates:[{s:15.8,x:-.3,z:-.3}],t0:.18333333333333332},{c:2,path:[[2.85,5.2],[2.85,3.1],[-3.5,3.1],[-3.5,.7],[2.7,.7],[2.7,-2.85],[-2.55,-2.85],[-2.55,-4.2]],props:[{k:"mill",x:1.45,z:-5.7,a:0},{k:"tree",x:-2.1,z:-.9,a:0},{k:"balloon",x:-.8,z:-2.9,x2:-4.35,z2:-.2},{k:"balloon",x:4.45,z:-5.55,x2:.35,z2:-6.2},{k:"mill",x:-4.1,z:-.65,a:0}],gates:[{s:21.6,x:-.2,z:-1.3},{s:14,x:-.75,z:-.15}],t0:.9166666666666666},{c:0,path:[[3.3,5.2],[3.3,3.2],[-2.8,3.2],[-2.8,-1.6],[2.15,-1.6],[2.15,-4.2]],props:[{k:"parasol",x:.95,z:-3.1,a:0},{k:"poplar",x:.3,z:1.75,a:0},{k:"poplar",x:-1.3,z:-.2,a:0},{k:"poplar",x:-.4,z:-2.8,a:0},{k:"parasol",x:.2,z:-4.05,a:0},{k:"parasol",x:-1.55,z:-3.2,a:0}],gates:[],t0:.8166666666666667},{c:1,path:[[3.6,5.2],[3.6,3.25],[-3.15,3.25],[-3.15,-2.45],[3.65,-2.45],[3.65,-4.2]],props:[{k:"tower",x:-1.6,z:.2,a:0},{k:"water",x:3.7,z:.9,a:0},{k:"water",x:1.45,z:-4.85,a:0},{k:"parasol",x:-1.9,z:-1.1,a:0},{k:"tower",x:5.85,z:-6,a:0}],gates:[{s:6,x:.15,z:1.65}],t0:.8666666666666667},{c:2,path:[[2.75,5.2],[2.75,2.4],[-3.3,2.4],[-3.3,-1.9],[2.05,-1.9],[2.05,-4.2]],props:[{k:"poplar",x:1.25,z:1,a:0},{k:"water",x:-4.9,z:-3.5,a:0},{k:"poplar",x:-1.9,z:1.05,a:0},{k:"tree",x:-.25,z:-3.75,a:0},{k:"silo",x:3.3,z:1.15,a:0},{k:"silo",x:5.15,z:2,a:0},{k:"silo",x:-.7,z:-6.1,a:0},{k:"poplar",x:1.85,z:-.1,a:0},{k:"poplar",x:-4.9,z:-5.25,a:0},{k:"poplar",x:-2.65,z:-3.55,a:0},{k:"silo",x:-4.9,z:-.3,a:0},{k:"poplar",x:-.05,z:1.05,a:0},{k:"poplar",x:-1.8,z:-4.7,a:0}],gates:[{s:7.2,x:-2.85,z:3.6}],t0:.45},{c:3,path:[[-3.6,5.2],[-3.6,2.5],[2.1,2.5],[2.1,-1.85],[-2.05,-1.85],[-2.05,-4.2]],props:[{k:"poplar",x:1.8,z:-4.3,a:0},{k:"poplar",x:-.65,z:-3.3,a:0},{k:"poplar",x:.35,z:.55,a:0},{k:"tree",x:-1.4,z:.7,a:0},{k:"tower",x:-3.05,z:-.25,a:0},{k:"tower",x:4.25,z:-1.6,a:0},{k:"tall",x:3.8,z:-3.95,a:0},{k:"poplar",x:2,z:-6.05,a:0},{k:"poplar",x:4,z:-.05,a:0}],gates:[{s:13,x:.75,z:-3.85}],t0:.48333333333333334},{c:0,path:[[2.7,5.2],[2.7,3.45],[-3.05,3.45],[-3.05,.4],[2.05,.4],[2.05,-2.45],[-2.9,-2.45],[-2.9,-4.2]],props:[{k:"tree",x:3.75,z:2.6,a:0},{k:"parasol",x:-1.5,z:1.4,a:0},{k:"poplar",x:1.4,z:1.85,a:0},{k:"parasol",x:-.05,z:2.35,a:0},{k:"stall",x:-4.8,z:-2.6,a:.35},{k:"parasol",x:1.65,z:-4.1,a:0},{k:"poplar",x:.65,z:-5.35,a:0},{k:"parasol",x:-1.05,z:-4.9,a:0},{k:"poplar",x:-1.4,z:-3.75,a:0},{k:"balloon",x:4.3,z:-5.25,x2:-1,z2:-4.9},{k:"tree",x:3.3,z:-3.75,a:0}],gates:[{s:19.8,x:-1.4,z:-1.35},{s:13.6,x:.1,z:-.9}],t0:.6666666666666666},{c:1,path:[[2.65,5.2],[2.65,3.4],[-2.8,3.4],[-2.8,.45],[2.4,.45],[2.4,-3.15],[-3.75,-3.15],[-3.75,-4.2]],props:[{k:"parasol",x:.35,z:-.85,a:0},{k:"parasol",x:3.3,z:2.4,a:0},{k:"board",x:4.9,z:3,a:.1},{k:"tower",x:.35,z:-6.25,a:0},{k:"balloon",x:3.9,z:-2.75,x2:-.65,z2:-3.75},{k:"tower",x:2.85,z:-5.85,a:0},{k:"parasol",x:3.4,z:1.35,a:0}],gates:[{s:16.4,x:4.15,z:-2.8}],t0:.3},{c:2,path:[[2.9,5.2],[2.9,3.1],[-2.25,3.1],[-2.25,.6],[3.1,.6],[3.1,-3.1],[-2.25,-3.1],[-2.25,-4.2]],props:[{k:"balloon",x:6.25,z:-6.9,x2:.15,z2:-6.35},{k:"balloon",x:5.2,z:-2.5,x2:-1.3,z2:-1.85},{k:"tree",x:.5,z:-5.4,a:0},{k:"barn",x:6.1,z:-4.35,a:.5},{k:"poplar",x:4.65,z:-1.6,a:0},{k:"tree",x:3.8,z:-6.2,a:0},{k:"tree",x:-.5,z:-.9,a:0}],gates:[{s:13.8,x:1.55,z:1.45},{s:16.8,x:3.15,z:-3.85}],t0:.55},{c:0,path:[[-3.15,5.2],[-3.15,2.45],[3.15,2.45],[3.15,-1.85],[-2.6,-1.85],[-2.6,-4.2]],props:[{k:"tree",x:.8,z:-6.1,a:0},{k:"shop",x:-5.95,z:3.65,a:0},{k:"parasol",x:-.5,z:.7,a:0},{k:"parasol",x:-.6,z:-4.65,a:0},{k:"poplar",x:-1.4,z:-3.5,a:0},{k:"tree",x:-2.65,z:.3,a:0},{k:"parasol",x:-4.1,z:2.15,a:0},{k:"parasol",x:1,z:1.35,a:0},{k:"parasol",x:1.35,z:-.85,a:0},{k:"poplar",x:1.55,z:.3,a:0},{k:"parasol",x:-4,z:-.25,a:0},{k:"parasol",x:1.35,z:-3.2,a:0},{k:"poplar",x:-4.5,z:-4.65,a:0},{k:"parasol",x:.8,z:-3.95,a:0}],gates:[],t0:.8666666666666667},{c:1,path:[[3.9,5.2],[3.9,3],[-3.55,3],[-3.55,-1.3],[3.4,-1.3],[3.4,-4.2]],props:[{k:"water",x:-.1,z:-5.75,a:0},{k:"parasol",x:.8,z:1.15,a:0},{k:"hut",x:2.5,z:1.35,a:0},{k:"hut",x:5.7,z:-3.6,a:0},{k:"parasol",x:-5.5,z:3.75,a:0},{k:"tower",x:-.7,z:.75,a:0},{k:"hut",x:.1,z:5.65,a:0},{k:"water",x:.95,z:-3.1,a:0},{k:"hut",x:-3.55,z:5.4,a:0},{k:"tower",x:-1.85,z:-2.9,a:0}],gates:[{s:14.8,x:-.6,z:-2.15}],t0:.8666666666666667},{c:2,path:[[3.8,5.2],[3.8,2.9],[-2.55,2.9],[-2.55,-1.35],[1.85,-1.35],[1.85,-4.2]],props:[{k:"mill",x:.3,z:1.15,a:0},{k:"poplar",x:2,z:1.65,a:0},{k:"mill",x:-.3,z:-2.95,a:0},{k:"mill",x:-5.35,z:-2.55,a:0},{k:"water",x:-4.2,z:-.2,a:0},{k:"poplar",x:-2.2,z:-3.4,a:0},{k:"poplar",x:-3.7,z:-3.35,a:0},{k:"silo",x:-.35,z:-5.35,a:0}],gates:[{s:15.2,x:2.4,z:-1.2}],t0:.7166666666666667},{c:3,path:[[2.8,5.2],[2.8,2.45],[-2.5,2.45],[-2.5,-1.55],[3.9,-1.55],[3.9,-4.2]],props:[{k:"tower",x:-.9,z:-3.05,a:0},{k:"block",x:1.1,z:-4.8,a:0},{k:"tower",x:2,z:.45,a:0}],gates:[{s:13.6,x:.15,z:-.4}],t0:.6166666666666667},{c:0,path:[[3.85,5.2],[3.85,3.15],[-2.1,3.15],[-2.1,.85],[1.9,.85],[1.9,-2.2],[-2.85,-2.2],[-2.85,-4.2]],props:[{k:"parasol",x:-.9,z:-5.15,a:0},{k:"parasol",x:1.5,z:-4.65,a:0},{k:"poplar",x:3.75,z:-4.1,a:0},{k:"parasol",x:-.05,z:-3.2,a:0},{k:"poplar",x:4.2,z:-2.6,a:0},{k:"parasol",x:-.7,z:-3.95,a:0},{k:"poplar",x:3.1,z:1.95,a:0},{k:"house",x:-5.05,z:-2.9,a:0},{k:"parasol",x:3.25,z:-.95,a:0},{k:"balloon",x:5.2,z:-2.2,x2:-1.05,z2:-.5},{k:"poplar",x:5.15,z:3.25,a:0}],gates:[{s:18,x:-.7,z:-.7},{s:11.8,x:-1.1,z:-.55}],t0:.6666666666666666},{c:1,path:[[-3.05,5.2],[-3.05,3.9],[3.8,3.9],[3.8,.6],[-2,.6],[-2,-2.8],[3.75,-2.8],[3.75,-4.2]],props:[{k:"tower",x:-1.2,z:-5.05,a:0},{k:"palm",x:-.2,z:2.55,a:0},{k:"parasol",x:3.35,z:-.55,a:0},{k:"balloon",x:5.1,z:-2.45,x2:-.85,z2:-3.85},{k:"parasol",x:2.05,z:-4.35,a:0},{k:"parasol",x:4.5,z:-1.25,a:0},{k:"hut",x:6.05,z:-.7,a:0},{k:"parasol",x:.55,z:-4.85,a:0},{k:"tower",x:-3.15,z:1.25,a:0}],gates:[{s:11.8,x:2.9,z:2.55}],t0:.15},{c:2,path:[[3.65,5.2],[3.65,3.15],[-3.6,3.15],[-3.6,.85],[2.1,.85],[2.1,-2.7],[-2.8,-2.7],[-2.8,-4.2]],props:[{k:"poplar",x:-1.6,z:-.85,a:0},{k:"balloon",x:2.15,z:-1.95,x2:-4.75,z2:-.65},{k:"balloon",x:0,z:-6.15,x2:-5.35,z2:-6.05},{k:"silo",x:3.9,z:1.25,a:0},{k:"tree",x:-.55,z:-4.5,a:0}],gates:[{s:14.6,x:.35,z:2},{s:10.4,x:-3.55,z:-.35}],t0:.9166666666666666},{c:0,path:[[3.95,5.2],[3.95,3.25],[-2.2,3.25],[-2.2,-2.1],[3.7,-2.1],[3.7,-4.2]],props:[{k:"house",x:1.6,z:.65,a:0},{k:"house",x:4.95,z:.7,a:0},{k:"parasol",x:1.8,z:-3.9,a:0},{k:"parasol",x:-.6,z:.45,a:0},{k:"parasol",x:.05,z:-3.3,a:0},{k:"parasol",x:5.3,z:3.6,a:0},{k:"parasol",x:-.7,z:-1.1,a:0},{k:"tall",x:-4.65,z:1.05,a:0},{k:"parasol",x:1.6,z:-5,a:0},{k:"tree",x:.6,z:5.5,a:0},{k:"parasol",x:5.8,z:-2.1,a:0},{k:"tree",x:-3.65,z:-3.75,a:0}],gates:[],t0:.21666666666666667},{c:1,path:[[-3.6,5.2],[-3.6,2.5],[3.05,2.5],[3.05,-1.8],[-2.6,-1.8],[-2.6,-4.2]],props:[{k:"tower",x:.25,z:-3.35,a:0},{k:"parasol",x:3.85,z:-5.25,a:0},{k:"parasol",x:-.1,z:1.05,a:0},{k:"tower",x:-2.2,z:-.1,a:0},{k:"slide",x:-6,z:2.35,a:0},{k:"parasol",x:-3.8,z:.5,a:0},{k:"parasol",x:1.4,z:-4.25,a:0},{k:"parasol",x:2.25,z:-3.3,a:0},{k:"water",x:.55,z:-6.25,a:0}],gates:[{s:13.8,x:3.6,z:-2.9}],t0:.35},{c:2,path:[[-2.95,5.2],[-2.95,3.4],[2.45,3.4],[2.45,-2.35],[-3.95,-2.35],[-3.95,-4.2]],props:[{k:"poplar",x:-.35,z:1.85,a:0},{k:"poplar",x:-1,z:4.9,a:0},{k:"poplar",x:-1.55,z:-5.8,a:0},{k:"poplar",x:3.7,z:.75,a:0},{k:"poplar",x:.9,z:1.85,a:0},{k:"mill",x:2.5,z:-4.5,a:0},{k:"poplar",x:4.3,z:-2.9,a:0},{k:"poplar",x:4.5,z:-4.6,a:0},{k:"hay",x:2.6,z:5,a:0},{k:"silo",x:4.15,z:-.9,a:0},{k:"silo",x:0,z:-6.35,a:0},{k:"mill",x:-.1,z:-4,a:0},{k:"hay",x:-2.25,z:1.05,a:0},{k:"tree",x:-4.2,z:2.15,a:0}],gates:[{s:16.8,x:-3,z:-4.1}],t0:.2},{c:3,path:[[-2.8,5.2],[-2.8,2.3],[1.95,2.3],[1.95,-1.45],[-2,-1.45],[-2,-4.2]],props:[{k:"tree",x:-4.75,z:2.85,a:0},{k:"tower",x:-3,z:-.5,a:0},{k:"block",x:1.6,z:-3.65,a:0},{k:"poplar",x:-.05,z:-5,a:0},{k:"poplar",x:-1.25,z:1.05,a:0}],gates:[{s:9,x:.7,z:.4}],t0:.5333333333333333},{c:0,path:[[3.1,5.2],[3.1,3.35],[-2.15,3.35],[-2.15,.7],[2.5,.7],[2.5,-2.05],[-3.15,-2.05],[-3.15,-4.2]],props:[{k:"poplar",x:-.9,z:-3.6,a:0},{k:"poplar",x:2.95,z:1.7,a:0},{k:"tall",x:3.75,z:-3.75,a:0},{k:"parasol",x:.65,z:-4.2,a:0},{k:"poplar",x:-.05,z:2,a:0},{k:"parasol",x:6.1,z:-3.05,a:0},{k:"balloon",x:5.4,z:-2.7,x2:-5.2,z2:-3.35},{k:"parasol",x:-1.25,z:-5.5,a:0},{k:"tree",x:4.8,z:2.7,a:0},{k:"poplar",x:.65,z:-5.65,a:0},{k:"tall",x:-4.35,z:-.05,a:0}],gates:[{s:15.4,x:4.45,z:-1},{s:11.8,x:.15,z:-.35}],t0:.5},{c:1,path:[[3.1,5.2],[3.1,3.55],[-2.1,3.55],[-2.1,1],[2.25,1],[2.25,-2.45],[-2.5,-2.45],[-2.5,-4.2]],props:[{k:"tower",x:3.3,z:-3.4,a:0},{k:"tower",x:1.1,z:-4.35,a:0},{k:"tower",x:-.55,z:-.6,a:0},{k:"water",x:.75,z:-6.4,a:0}],gates:[{s:15.2,x:.75,z:-1.55}],t0:.75},{c:2,path:[[-3.5,5.2],[-3.5,3.25],[3.05,3.25],[3.05,.85],[-2.8,.85],[-2.8,-2.4],[3.1,-2.4],[3.1,-4.2]],props:[{k:"balloon",x:.45,z:-.85,x2:-3.6,z2:-1.55},{k:"water",x:-5.9,z:1.1,a:0},{k:"silo",x:-5.4,z:3.3,a:0},{k:"silo",x:.75,z:-6.35,a:0},{k:"balloon",x:-1.5,z:-5.8,x2:-6.75,z2:-4.9},{k:"silo",x:-4,z:-5.55,a:0},{k:"silo",x:-.6,z:-4,a:0},{k:"poplar",x:-4.05,z:1.65,a:0}],gates:[{s:16.8,x:-4.45,z:-.2},{s:19.8,x:-.95,z:-.9}],t0:.3},{c:0,path:[[3.05,5.2],[3.05,2.4],[-2.85,2.4],[-2.85,-1.4],[3.75,-1.4],[3.75,-4.2]],props:[{k:"poplar",x:.45,z:-3.2,a:0},{k:"parasol",x:2.4,z:-3.35,a:0},{k:"parasol",x:1.55,z:3.7,a:0},{k:"poplar",x:-.25,z:.35,a:0},{k:"parasol",x:-1.3,z:-.4,a:0},{k:"tree",x:-1.25,z:-2.95,a:0},{k:"parasol",x:1.45,z:-3.55,a:0},{k:"parasol",x:-1.2,z:1,a:0}],gates:[],t0:.7833333333333333},{c:1,path:[[2.65,5.2],[2.65,3.35],[-2.45,3.35],[-2.45,-2.25],[2.35,-2.25],[2.35,-4.2]],props:[{k:"hut",x:3.8,z:2.2,a:-.5},{k:"tower",x:-.35,z:-.7,a:0},{k:"tower",x:.35,z:-3.9,a:0},{k:"parasol",x:3.95,z:3.75,a:0},{k:"parasol",x:-.1,z:-5.15,a:0},{k:"hut",x:-1.55,z:-3.8,a:0}],gates:[{s:14.6,x:1.15,z:-1.3}],t0:.7166666666666667},{c:2,path:[[-3.5,5.2],[-3.5,3.05],[3.55,3.05],[3.55,-1.6],[-3.15,-1.6],[-3.15,-4.2]],props:[{k:"poplar",x:-.75,z:1.75,a:0},{k:"poplar",x:.65,z:.1,a:0},{k:"water",x:-.45,z:-4.15,a:0},{k:"poplar",x:4.85,z:-.25,a:0},{k:"mill",x:1.95,z:1.35,a:0},{k:"silo",x:5.35,z:-2.55,a:0},{k:"poplar",x:3.8,z:-3.3,a:0},{k:"hay",x:-1.4,z:-6.3,a:0},{k:"water",x:1.4,z:-5.75,a:0},{k:"barn",x:6.2,z:3,a:-.4},{k:"tree",x:2,z:-3.2,a:0},{k:"hay",x:-5.95,z:-4.8,a:-.35}],gates:[{s:13.4,x:2.7,z:0}],t0:.2},{c:3,path:[[3.25,5.2],[3.25,3.4],[-1.8,3.4],[-1.8,-2.3],[3.35,-2.3],[3.35,-4.2]],props:[{k:"block",x:-4.35,z:-2.8,a:0},{k:"tree",x:-2.4,z:-4.25,a:0},{k:"poplar",x:-.7,z:-3.95,a:0},{k:"poplar",x:-.25,z:2.1,a:0},{k:"tower",x:-.35,z:-6.05,a:0},{k:"poplar",x:1,z:2.2,a:0}],gates:[{s:8.2,x:-.85,z:.7}],t0:.8666666666666667},{c:0,path:[[3.4,5.2],[3.4,3.4],[-2.95,3.4],[-2.95,.9],[2.45,.9],[2.45,-2.5],[-3.65,-2.5],[-3.65,-4.2]],props:[{k:"parasol",x:.2,z:-3.9,a:0},{k:"poplar",x:-1.1,z:-4.5,a:0},{k:"tree",x:-6.2,z:-2.7,a:0},{k:"parasol",x:5.8,z:-1.4,a:0},{k:"poplar",x:3.9,z:-2.3,a:0},{k:"house",x:-5.65,z:1.05,a:0},{k:"poplar",x:4.15,z:-4.5,a:0},{k:"balloon",x:5.6,z:-2.3,x2:-2.55,z2:-.55},{k:"parasol",x:3.05,z:-3.3,a:0},{k:"parasol",x:.7,z:-.5,a:0},{k:"tree",x:-4.45,z:3.15,a:0},{k:"tree",x:1.85,z:-4.45,a:0},{k:"parasol",x:4.95,z:-.85,a:0},{k:"poplar",x:.6,z:-5.65,a:0},{k:"parasol",x:-2.45,z:-3.95,a:0},{k:"house",x:6.05,z:2.4,a:0}],gates:[{s:13.4,x:1.65,z:2.15},{s:6.6,x:-2.35,z:4.9}],t0:.7166666666666667},{c:1,path:[[-3.95,5.2],[-3.95,3.85],[2.3,3.85],[2.3,-.1],[-2.5,-.1],[-2.5,-2.55],[3.85,-2.55],[3.85,-4.2]],props:[{k:"tower",x:1.1,z:-5.8,a:0},{k:"parasol",x:-.65,z:1.05,a:0},{k:"parasol",x:-.75,z:2.1,a:0},{k:"parasol",x:-4.25,z:3.05,a:0},{k:"parasol",x:-5.9,z:1.6,a:0},{k:"parasol",x:1.95,z:-4.5,a:0},{k:"balloon",x:6.65,z:-4.5,x2:-3.5,z2:-3.45},{k:"parasol",x:.7,z:2.8,a:0},{k:"tower",x:-4.1,z:-.2,a:0},{k:"tower",x:-.75,z:-4.7,a:0},{k:"slide",x:-2.7,z:-4.4,a:0}],gates:[{s:11.4,x:1.55,z:-1.2}],t0:.5666666666666667},{c:2,path:[[3.05,5.2],[3.05,3.95],[-2.25,3.95],[-2.25,-.1],[3.35,-.1],[3.35,-2.15],[-2.2,-2.15],[-2.2,-4.2]],props:[{k:"silo",x:-4.5,z:1.1,a:0},{k:"silo",x:4.95,z:2.4,a:0},{k:"water",x:2.75,z:-4.05,a:0},{k:"mill",x:-.35,z:2.3,a:0},{k:"silo",x:-4.95,z:-2.15,a:0},{k:"balloon",x:2.25,z:-8.2,x2:-3.45,z2:-6.1},{k:"balloon",x:2.3,z:-3.1,x2:-4.9,z2:-2.8}],gates:[{s:14.6,x:1.2,z:.75},{s:7,x:-3.2,z:4.6}],t0:.8833333333333333},{c:0,path:[[3.55,5.2],[3.55,3],[-1.85,3],[-1.85,-2.15],[2.85,-2.15],[2.85,-4.2]],props:[{k:"poplar",x:-3.05,z:1.4,a:0},{k:"poplar",x:-.55,z:1.75,a:0},{k:"parasol",x:-3.65,z:-.1,a:0},{k:"tree",x:5.1,z:-.9,a:0},{k:"parasol",x:-5.05,z:-.6,a:0},{k:"house",x:-3.45,z:-3.65,a:0},{k:"poplar",x:-5.5,z:-2.65,a:0},{k:"tree",x:-3.55,z:3.4,a:0},{k:"poplar",x:2.05,z:4.2,a:0},{k:"stall",x:-.45,z:-3.95,a:0},{k:"parasol",x:1.5,z:1,a:0},{k:"tree",x:5.65,z:2.25,a:0},{k:"tree",x:3.5,z:1.6,a:0},{k:"tree",x:.55,z:5.8,a:0},{k:"parasol",x:1.05,z:-3.9,a:0}],gates:[],t0:.9666666666666667},{c:1,path:[[-3.5,5.2],[-3.5,2.85],[3.4,2.85],[3.4,-1.6],[-2.8,-1.6],[-2.8,-4.2]],props:[{k:"palm",x:.3,z:-4.65,a:0},{k:"tower",x:1.15,z:-.1,a:0},{k:"parasol",x:.15,z:1.5,a:0},{k:"tower",x:-1,z:-3.7,a:0},{k:"hut",x:1.6,z:-3.15,a:-.5},{k:"hut",x:-5.95,z:4.4,a:.15},{k:"parasol",x:-.85,z:-5.15,a:0},{k:"board",x:-2.4,z:1.3,a:0},{k:"tower",x:-5.3,z:-5.75,a:0}],gates:[{s:7,x:2.2,z:3.75}],t0:.18333333333333332},{c:2,path:[[-3.1,5.2],[-3.1,3.35],[3.8,3.35],[3.8,-1.35],[-3.05,-1.35],[-3.05,-4.2]],props:[{k:"poplar",x:-3.2,z:1.2,a:0},{k:"poplar",x:2.6,z:.45,a:0},{k:"tree",x:1.75,z:1.8,a:0},{k:"poplar",x:-.1,z:-2.55,a:0},{k:"tree",x:-1.25,z:-3.6,a:0},{k:"tree",x:-.7,z:1.5,a:0},{k:"silo",x:.4,z:-6.4,a:0},{k:"tree",x:1.55,z:-2.95,a:0},{k:"poplar",x:1.35,z:.3,a:0},{k:"silo",x:-5,z:1.55,a:0},{k:"poplar",x:5.8,z:-.5,a:0}],gates:[{s:9.8,x:5,z:.95}],t0:.7666666666666667},{c:3,path:[[3,5.2],[3,2.95],[-3,2.95],[-3,-1.65],[3.5,-1.65],[3.5,-4.2]],props:[{k:"board",x:-.6,z:1.3,a:0},{k:"tower",x:4.6,z:2.35,a:0},{k:"tower",x:1.55,z:-3.55,a:0},{k:"poplar",x:1.2,z:-5.35,a:0},{k:"tower",x:4.8,z:-.4,a:0},{k:"tall",x:-1.55,z:-3.75,a:0},{k:"tree",x:1.2,z:1.2,a:0}],gates:[{s:16,x:.15,z:-2.45}],t0:.23333333333333334},{c:0,path:[[3.55,5.2],[3.55,3.05],[-1.85,3.05],[-1.85,.5],[1.85,.5],[1.85,-2.45],[-2.5,-2.45],[-2.5,-4.2]],props:[{k:"poplar",x:-.2,z:-4.85,a:0},{k:"parasol",x:1.05,z:-3.6,a:0},{k:"poplar",x:2.95,z:-2.45,a:0},{k:"balloon",x:6.85,z:-2.85,x2:-1.75,z2:-2.05},{k:"parasol",x:1,z:-5.9,a:0},{k:"parasol",x:3.3,z:-3.55,a:0},{k:"tall",x:3.7,z:-6.35,a:0},{k:"shop",x:5.4,z:-.55,a:0},{k:"poplar",x:2.1,z:-3.45,a:0},{k:"poplar",x:6.05,z:3.8,a:0},{k:"tree",x:-5.85,z:-2.75,a:0},{k:"tree",x:-3.45,z:-1.55,a:0},{k:"poplar",x:4.55,z:1.75,a:0}],gates:[{s:13.6,x:3.05,z:-1.15},{s:17.6,x:-1.55,z:-1.65}],t0:.6},{c:1,path:[[-3,5.2],[-3,4],[3.15,4],[3.15,.25],[-3.85,.25],[-3.85,-2.9],[3.15,-2.9],[3.15,-4.2]],props:[{k:"balloon",x:2.8,z:-4.4,x2:-4.2,z2:-3.4},{k:"water",x:1.1,z:1.85,a:0},{k:"tower",x:-.75,z:-5.35,a:0},{k:"parasol",x:1.6,z:-5.05,a:0},{k:"parasol",x:-.65,z:2.95,a:0},{k:"board",x:-2.2,z:2.25,a:0},{k:"parasol",x:-4.05,z:3.3,a:0},{k:"parasol",x:-5.55,z:2.35,a:0},{k:"water",x:-2.95,z:-4.65,a:0}],gates:[{s:16,x:-2.45,z:-1.9}],t0:.6333333333333333},{c:2,path:[[-3.3,5.2],[-3.3,3.75],[3.75,3.75],[3.75,1.05],[-2.35,1.05],[-2.35,-2.4],[3.9,-2.4],[3.9,-4.2]],props:[{k:"mill",x:-3.55,z:2.3,a:0},{k:"mill",x:-5.65,z:2.05,a:0},{k:"water",x:.75,z:-5.8,a:0},{k:"poplar",x:2.8,z:-.15,a:0},{k:"water",x:.7,z:-.55,a:0},{k:"balloon",x:3.5,z:-5.45,x2:-5.2,z2:-6.7},{k:"balloon",x:2.45,z:-1.9,x2:-2.6,z2:-1.7},{k:"tree",x:-2.15,z:-6.1,a:0},{k:"poplar",x:-1.1,z:-4.5,a:0}],gates:[{s:22.8,x:1.25,z:-3.95},{s:12.6,x:.65,z:2.95}],t0:.26666666666666666},{c:0,path:[[-3,5.2],[-3,3.4],[1.85,3.4],[1.85,-1.85],[-3.55,-1.85],[-3.55,-4.2]],props:[{k:"poplar",x:-.8,z:2.2,a:0},{k:"tall",x:4.65,z:-2.25,a:0},{k:"poplar",x:3.5,z:.95,a:0},{k:"parasol",x:-4.6,z:4.35,a:0},{k:"tall",x:-1.1,z:-3.95,a:0},{k:"parasol",x:4.1,z:-4.6,a:0},{k:"parasol",x:.65,z:-2.85,a:0},{k:"tree",x:-.15,z:.4,a:0},{k:"tree",x:4.2,z:3.2,a:0},{k:"tree",x:-5.75,z:5.55,a:0},{k:"tree",x:2.45,z:-3.15,a:0}],gates:[],t0:.2},{c:1,path:[[-2.9,5.2],[-2.9,3.15],[2.05,3.15],[2.05,-1.95],[-2.1,-1.95],[-2.1,-4.2]],props:[{k:"tower",x:-.8,z:-.3,a:0},{k:"board",x:1.5,z:5.8,a:0},{k:"parasol",x:4.15,z:1.95,a:0},{k:"parasol",x:-.25,z:-3.15,a:0},{k:"parasol",x:-3.8,z:.75,a:0},{k:"tower",x:-4.35,z:-4.05,a:0},{k:"hut",x:-5.55,z:.95,a:0},{k:"palm",x:-.15,z:-4.3,a:0},{k:"parasol",x:.9,z:2.15,a:0},{k:"water",x:.1,z:-6.15,a:0}],gates:[{s:14.2,x:-2.25,z:-.6}],t0:.3333333333333333},{c:2,path:[[2.85,5.2],[2.85,2.4],[-3.9,2.4],[-3.9,-2.3],[3,-2.3],[3,-4.2]],props:[{k:"poplar",x:1.55,z:3.6,a:0},{k:"poplar",x:-2.65,z:-.85,a:0},{k:"poplar",x:-.3,z:1.15,a:0},{k:"silo",x:.75,z:-5.15,a:0},{k:"mill",x:4.6,z:5.8,a:0},{k:"poplar",x:-1.2,z:-3.65,a:0}],gates:[{s:9.6,x:-1.85,z:1.25}],t0:.8833333333333333},{c:3,path:[[2.85,5.2],[2.85,2.3],[-2.4,2.3],[-2.4,-1.4],[3.35,-1.4],[3.35,-4.2]],props:[{k:"tower",x:.5,z:-2.9,a:0},{k:"board",x:1,z:4.1,a:-.1},{k:"tower",x:-.45,z:.3,a:0},{k:"tower",x:5.85,z:-5.5,a:0}],gates:[{s:14.8,x:1.35,z:-.05}],t0:.8},{c:0,path:[[2.8,5.2],[2.8,3.95],[-2.85,3.95],[-2.85,.75],[3.55,.75],[3.55,-2.2],[-3.05,-2.2],[-3.05,-4.2]],props:[{k:"tall",x:5,z:2.4,a:0},{k:"poplar",x:-1.25,z:-5.45,a:0},{k:"poplar",x:-1.25,z:2.25,a:0},{k:"tree",x:.45,z:-4.2,a:0},{k:"balloon",x:6.05,z:-3.4,x2:-3.7,z2:-5.1}],gates:[{s:22,x:-1.2,z:-3.25},{s:13.6,x:2.2,z:1.95}],t0:.9166666666666666},{c:1,path:[[3.95,5.2],[3.95,3.35],[-2.6,3.35],[-2.6,.95],[3.8,.95],[3.8,-3.15],[-3.75,-3.15],[-3.75,-4.2]],props:[{k:"parasol",x:2.9,z:4.35,a:0},{k:"tower",x:1.65,z:-4.85,a:0},{k:"parasol",x:-4.2,z:3.15,a:0},{k:"slide",x:-.55,z:-5.55,a:0},{k:"balloon",x:-.05,z:-3.9,x2:-4.8,z2:-2.35},{k:"parasol",x:-.9,z:-.95,a:0}],gates:[{s:24,x:-.6,z:-2}],t0:.8833333333333333},{c:2,path:[[3.35,5.2],[3.35,3.65],[-2.4,3.65],[-2.4,.75],[3.05,.75],[3.05,-2.8],[-2.25,-2.8],[-2.25,-4.2]],props:[{k:"balloon",x:5.6,z:-2.8,x2:-2.95,z2:-3},{k:"silo",x:-6.15,z:-6.15,a:0},{k:"water",x:3.75,z:-5.6,a:0},{k:"mill",x:1.45,z:-1.1,a:0},{k:"poplar",x:4.15,z:2.6,a:0},{k:"balloon",x:2.55,z:-6.6,x2:-4.6,z2:-6.45},{k:"poplar",x:.9,z:2.1,a:0},{k:"mill",x:1.3,z:-4.65,a:0},{k:"water",x:5.8,z:-2.1,a:0},{k:"water",x:5.1,z:-4,a:0}],gates:[{s:10.2,x:-2.3,z:-.1},{s:12.8,x:-.5,z:-.35}],t0:.8166666666666667},{c:0,path:[[-3,5.2],[-3,2.7],[2.95,2.7],[2.95,-1.6],[-3.2,-1.6],[-3.2,-4.2]],props:[{k:"poplar",x:-2.75,z:1.35,a:0},{k:"parasol",x:-1.7,z:.8,a:0},{k:"tall",x:-5.95,z:.95,a:0},{k:"parasol",x:.05,z:.9,a:0},{k:"poplar",x:1.7,z:-.35,a:0},{k:"parasol",x:1.6,z:.9,a:0},{k:"parasol",x:-1.45,z:1.65,a:0},{k:"poplar",x:-1.95,z:-3.15,a:0},{k:"house",x:5.1,z:3,a:0},{k:"poplar",x:.25,z:-3.2,a:0},{k:"house",x:1.8,z:-5.05,a:0},{k:"parasol",x:-1.2,z:-5,a:0},{k:"stall",x:-4.9,z:4.4,a:0},{k:"poplar",x:4.15,z:-.45,a:0},{k:"tall",x:-6,z:-1.95,a:0}],gates:[],t0:.85},{c:1,path:[[3.85,5.2],[3.85,3.15],[-3.1,3.15],[-3.1,-2.25],[3.5,-2.25],[3.5,-4.2]],props:[{k:"parasol",x:-5.2,z:-.9,a:0},{k:"tower",x:1.75,z:-.7,a:0},{k:"tower",x:.55,z:-5,a:0},{k:"parasol",x:-.3,z:-.1,a:0},{k:"palm",x:-1.5,z:.85,a:0},{k:"hut",x:4.35,z:-1.3,a:-.5},{k:"water",x:4.55,z:.85,a:0},{k:"palm",x:-3.45,z:-3.85,a:0},{k:"parasol",x:-2.05,z:.05,a:0},{k:"parasol",x:-1.6,z:-5.6,a:0},{k:"tower",x:5.3,z:-6.15,a:0}],gates:[{s:7,x:-.9,z:4.55}],t0:.65},{c:2,path:[[-3.45,5.2],[-3.45,2.7],[3.8,2.7],[3.8,-2.3],[-1.8,-2.3],[-1.8,-4.2]],props:[{k:"water",x:-2.55,z:.9,a:0},{k:"silo",x:2.05,z:-.7,a:0},{k:"silo",x:1.4,z:-3.95,a:0},{k:"silo",x:-4.9,z:2.5,a:0},{k:"poplar",x:-1,z:.3,a:0},{k:"silo",x:1.6,z:-6.3,a:0},{k:"poplar",x:-.65,z:1.5,a:0}],gates:[{s:17,x:-.45,z:-3.8}],t0:.35},{c:3,path:[[-2.7,5.2],[-2.7,3.15],[3.45,3.15],[3.45,-1.6],[-2.3,-1.6],[-2.3,-4.2]],props:[{k:"board",x:1.7,z:.75,a:0},{k:"tower",x:-.25,z:1.25,a:0},{k:"block",x:-5.65,z:-5.9,a:0},{k:"tree",x:.4,z:-3.4,a:0},{k:"tower",x:-4.2,z:-3.3,a:0},{k:"tower",x:3.7,z:-5.1,a:0}],gates:[{s:13.6,x:2.55,z:-.65}],t0:.21666666666666667},{c:0,path:[[2.7,5.2],[2.7,3.35],[-2.3,3.35],[-2.3,.35],[3.45,.35],[3.45,-2.25],[-2.5,-2.25],[-2.5,-4.2]],props:[{k:"balloon",x:5.8,z:-2.8,x2:.6,z2:-4.15},{k:"tall",x:5.15,z:-4.2,a:0},{k:"poplar",x:3.8,z:2.35,a:0},{k:"poplar",x:.95,z:-5.7,a:0},{k:"parasol",x:2.2,z:-3.95,a:0},{k:"parasol",x:3.5,z:-3.3,a:0},{k:"tree",x:5.35,z:3.2,a:0},{k:"poplar",x:-.55,z:-4.5,a:0}],gates:[{s:15,x:4.5,z:.9},{s:11.8,x:.2,z:-1.15}],t0:.35},{c:1,path:[[3.45,5.2],[3.45,3.15],[-2.35,3.15],[-2.35,.3],[3,.3],[3,-2.1],[-2.25,-2.1],[-2.25,-4.2]],props:[{k:"tower",x:.1,z:-6.4,a:0},{k:"tower",x:6.2,z:3.9,a:0},{k:"parasol",x:5.8,z:5.85,a:0},{k:"board",x:2.9,z:-4.05,a:.25},{k:"tower",x:4.65,z:-2.3,a:0},{k:"parasol",x:4.2,z:2.85,a:0},{k:"balloon",x:4.55,z:-.6,x2:-.1,z2:-1.5},{k:"tower",x:-3.85,z:.7,a:0},{k:"parasol",x:5.35,z:1.7,a:0},{k:"water",x:5.05,z:-4.35,a:0},{k:"parasol",x:1.2,z:-3.9,a:0},{k:"parasol",x:.6,z:-3.15,a:0}],gates:[{s:7.2,x:-3.6,z:3.5}],t0:.5166666666666667},{c:2,path:[[-3.15,5.2],[-3.15,3.65],[1.95,3.65],[1.95,.25],[-3.5,.25],[-3.5,-3.1],[2.1,-3.1],[2.1,-4.2]],props:[{k:"balloon",x:.4,z:-4.75,x2:-9,z2:-4.9},{k:"water",x:-4.55,z:-5.7,a:0},{k:"mill",x:-.2,z:-6.25,a:0},{k:"poplar",x:-.15,z:2.35,a:0},{k:"barn",x:-5.8,z:2.3,a:0},{k:"poplar",x:-.55,z:-1.2,a:0},{k:"poplar",x:-.5,z:-4.45,a:0},{k:"balloon",x:7.7,z:-3.35,x2:-3.4,z2:-3.95},{k:"mill",x:3.45,z:-1.4,a:0}],gates:[{s:9.8,x:.85,z:-.85},{s:13.4,x:-1.6,z:1.65}],t0:.13333333333333333},{c:0,path:[[2.7,5.2],[2.7,2.9],[-2.15,2.9],[-2.15,-1.75],[2.15,-1.75],[2.15,-4.2]],props:[{k:"parasol",x:-3.55,z:-2.5,a:0},{k:"parasol",x:-.45,z:1.3,a:0},{k:"poplar",x:.65,z:1.6,a:0},{k:"tall",x:-4.6,z:-.95,a:0},{k:"parasol",x:-.65,z:-3.1,a:0},{k:"tree",x:-2,z:-3.35,a:0},{k:"stall",x:2.8,z:.55,a:-.05},{k:"poplar",x:.35,z:-3.6,a:0},{k:"tree",x:-.5,z:-5.45,a:0}],gates:[],t0:.7333333333333333},{c:1,path:[[3.55,5.2],[3.55,3],[-2,3],[-2,-1.4],[2.2,-1.4],[2.2,-4.2]],props:[{k:"tower",x:4.15,z:-6.35,a:0},{k:"hut",x:-.5,z:.55,a:0},{k:"tower",x:3.4,z:.25,a:0},{k:"tower",x:.5,z:-3.25,a:0}],gates:[{s:15,x:3.25,z:-2.7}],t0:.48333333333333334},{c:2,path:[[-3.7,5.2],[-3.7,3.3],[3.95,3.3],[3.95,-1.9],[-3,-1.9],[-3,-4.2]],props:[{k:"silo",x:-4.05,z:1.3,a:0},{k:"silo",x:2.1,z:1.4,a:0},{k:"water",x:4.15,z:-3.4,a:0},{k:"poplar",x:1.95,z:-.7,a:0},{k:"silo",x:.45,z:-3.5,a:0},{k:"poplar",x:.45,z:2.05,a:0},{k:"water",x:-1.15,z:-6.3,a:0},{k:"tree",x:-5.75,z:2.8,a:0},{k:"poplar",x:-1.75,z:1.1,a:0}],gates:[{s:18.2,x:-1.2,z:-2.95}],t0:.5833333333333334},{c:3,path:[[3.5,5.2],[3.5,2.75],[-2.45,2.75],[-2.45,-1.85],[3.65,-1.85],[3.65,-4.2]],props:[{k:"board",x:-.9,z:.4,a:-.25},{k:"block",x:5.2,z:.1,a:0},{k:"tower",x:.4,z:-4.15,a:0},{k:"board",x:.2,z:5.5,a:0},{k:"tower",x:5.25,z:-6.1,a:0}],gates:[{s:10.4,x:-3.35,z:1}],t0:.26666666666666666},{c:0,path:[[3.45,5.2],[3.45,4.25],[-3.3,4.25],[-3.3,.8],[2.55,.8],[2.55,-2.55],[-3.05,-2.55],[-3.05,-4.2]],props:[{k:"balloon",x:4.95,z:-2.35,x2:-4.95,z2:-4.6},{k:"tree",x:-1.05,z:-4.25,a:0},{k:"poplar",x:-.05,z:2.3,a:0},{k:"parasol",x:-.15,z:-.6,a:0},{k:"parasol",x:3.55,z:3.15,a:0},{k:"parasol",x:3.55,z:2.05,a:0},{k:"tree",x:5.05,z:2.6,a:0},{k:"poplar",x:-.7,z:-5.95,a:0}],gates:[{s:17,x:.8,z:-.4},{s:13.8,x:1.75,z:-.2}],t0:.9},{c:1,path:[[2.75,5.2],[2.75,3.5],[-1.9,3.5],[-1.9,.4],[3.3,.4],[3.3,-2.15],[-3.8,-2.15],[-3.8,-4.2]],props:[{k:"parasol",x:.65,z:-3.9,a:0},{k:"water",x:-2.15,z:-6.15,a:0},{k:"tower",x:-.75,z:-4.9,a:0},{k:"palm",x:1.5,z:2.15,a:0},{k:"balloon",x:2.05,z:-2.65,x2:-4.35,z2:-1.85},{k:"hut",x:4.35,z:3.35,a:0},{k:"palm",x:1.05,z:-4.9,a:0},{k:"water",x:4.6,z:1.05,a:0}],gates:[{s:16.8,x:1.65,z:-3.95}],t0:.75},{c:2,path:[[-3.3,5.2],[-3.3,3.9],[2.9,3.9],[2.9,.6],[-3.45,.6],[-3.45,-2.2],[2.7,-2.2],[2.7,-4.2]],props:[{k:"poplar",x:.3,z:2.55,a:0},{k:"silo",x:-.8,z:-4.35,a:0},{k:"balloon",x:7.7,z:-.95,x2:-2.95,z2:-1.5},{k:"balloon",x:2.9,z:-4.9,x2:-2.1,z2:-3.85},{k:"poplar",x:.8,z:-5.5,a:0},{k:"silo",x:4,z:-1.25,a:0}],gates:[{s:6.8,x:2.45,z:5.8},{s:12.4,x:-.95,z:-.5}],t0:.06666666666666667},{c:0,path:[[4,5.2],[4,2.25],[-3.7,2.25],[-3.7,-2.4],[2.4,-2.4],[2.4,-4.2]],props:[{k:"parasol",x:-2.15,z:-.9,a:0},{k:"tall",x:5.65,z:.95,a:0},{k:"tree",x:.6,z:.5,a:0},{k:"tall",x:-.85,z:-5.05,a:0},{k:"parasol",x:-1.8,z:.9,a:0},{k:"poplar",x:3.7,z:0,a:0},{k:"poplar",x:-1.2,z:-.35,a:0},{k:"shop",x:1.15,z:4.9,a:0},{k:"poplar",x:5.4,z:4.1,a:0}],gates:[],t0:.2},{c:1,path:[[-3.7,5.2],[-3.7,2.8],[2.5,2.8],[2.5,-2.05],[-2.6,-2.05],[-2.6,-4.2]],props:[{k:"water",x:-.95,z:1.2,a:0},{k:"water",x:2.3,z:-5.8,a:0},{k:"tower",x:4,z:-1.35,a:0},{k:"hut",x:4.6,z:-3.35,a:0},{k:"parasol",x:3.1,z:-2.65,a:0},{k:"parasol",x:-.25,z:-5.35,a:0},{k:"parasol",x:2.1,z:-3.75,a:0},{k:"parasol",x:.65,z:1.05,a:0}],gates:[{s:11.8,x:3.6,z:.5}],t0:.18333333333333332},{c:2,path:[[-2.7,5.2],[-2.7,3.3],[2.15,3.3],[2.15,-2.15],[-3.85,-2.15],[-3.85,-4.2]],props:[{k:"poplar",x:.8,z:1.85,a:0},{k:"water",x:-1.35,z:-4.2,a:0},{k:"silo",x:1,z:-4.05,a:0},{k:"silo",x:-1.2,z:1.2,a:0},{k:"poplar",x:.85,z:-.4,a:0},{k:"silo",x:-2.1,z:-6.1,a:0}],gates:[{s:8,x:3,z:3.15}],t0:.35},{c:3,path:[[-3.25,5.2],[-3.25,3.05],[3.1,3.05],[3.1,-1.85],[-3.55,-1.85],[-3.55,-4.2]],props:[{k:"poplar",x:.6,z:1.7,a:0},{k:"tower",x:-1.45,z:1.5,a:0},{k:"tower",x:5,z:.8,a:0},{k:"block",x:5.9,z:-4.4,a:0},{k:"tower",x:-1.65,z:-6,a:0},{k:"poplar",x:4.9,z:2.35,a:0},{k:"board",x:.45,z:5.25,a:0},{k:"poplar",x:1.05,z:-3.85,a:0},{k:"tree",x:-1.4,z:-3.5,a:0},{k:"poplar",x:1.05,z:-5.15,a:0}],gates:[{s:16,x:-.65,z:.25}],t0:.25},{c:0,path:[[-2.85,5.2],[-2.85,3.15],[3,3.15],[3,.55],[-2.55,.55],[-2.55,-2.15],[3.3,-2.15],[3.3,-4.2]],props:[{k:"poplar",x:.45,z:-5.3,a:0},{k:"poplar",x:-.8,z:-.75,a:0},{k:"poplar",x:-3.35,z:-2.65,a:0},{k:"tree",x:-3.55,z:-4.7,a:0},{k:"parasol",x:-1.85,z:-3.2,a:0},{k:"tall",x:-6,z:2.55,a:0},{k:"parasol",x:0,z:-3.2,a:0},{k:"tree",x:1.5,z:-3.8,a:0},{k:"balloon",x:2.5,z:-1.65,x2:-3.4,z2:-1.95}],gates:[{s:18.2,x:-3.45,z:-1.4},{s:7,x:1.25,z:4.05}],t0:.3333333333333333},{c:1,path:[[3.9,5.2],[3.9,3.95],[-3.7,3.95],[-3.7,.45],[3.25,.45],[3.25,-2.55],[-3.9,-2.55],[-3.9,-4.2]],props:[{k:"parasol",x:-2.65,z:1.7,a:0},{k:"parasol",x:-1.95,z:2.85,a:0},{k:"parasol",x:-1.4,z:-3.9,a:0},{k:"water",x:5.15,z:.8,a:0},{k:"board",x:.25,z:2.25,a:-.35},{k:"parasol",x:-2.2,z:-6.25,a:0},{k:"balloon",x:4.4,z:-4.85,x2:-3,z2:-4.85},{k:"parasol",x:-2.15,z:-4.45,a:0},{k:"tower",x:2.75,z:-4.1,a:0},{k:"water",x:1.35,z:-5.35,a:0},{k:"tower",x:4.65,z:-2.9,a:0}],gates:[{s:23.8,x:-.25,z:-3.7}],t0:.31666666666666665},{c:2,path:[[-2.95,5.2],[-2.95,3.85],[3.1,3.85],[3.1,.65],[-3.3,.65],[-3.3,-2.6],[2.75,-2.6],[2.75,-4.2]],props:[{k:"silo",x:-4.75,z:1.9,a:0},{k:"mill",x:-1.45,z:-4.85,a:0},{k:"silo",x:4.8,z:-.2,a:0},{k:"poplar",x:-1,z:2.35,a:0},{k:"balloon",x:6.65,z:-2.7,x2:-2.2,z2:-.75},{k:"silo",x:.5,z:-4.5,a:0},{k:"balloon",x:4.35,z:-4.65,x2:-1.9,z2:-4.3},{k:"silo",x:4.3,z:-2.1,a:0}],gates:[{s:20.6,x:-2.75,z:-3.95},{s:15.4,x:-2.85,z:2.15}],t0:.2},{c:0,path:[[-3.2,5.2],[-3.2,3.1],[2.8,3.1],[2.8,-1.65],[-3.1,-1.65],[-3.1,-4.2]],props:[{k:"poplar",x:-.8,z:-3.5,a:0},{k:"tree",x:0,z:-5.05,a:0},{k:"poplar",x:.6,z:-3.15,a:0},{k:"poplar",x:-1,z:1.7,a:0},{k:"parasol",x:.5,z:1.65,a:0},{k:"parasol",x:1.15,z:-.3,a:0},{k:"poplar",x:1.25,z:.85,a:0}],gates:[],t0:.25},{c:1,path:[[3.25,5.2],[3.25,3.3],[-3.55,3.3],[-3.55,-2.3],[2.6,-2.3],[2.6,-4.2]],props:[{k:"parasol",x:-2,z:.8,a:0},{k:"parasol",x:5.65,z:2.05,a:0},{k:"slide",x:-.35,z:-6.2,a:0},{k:"water",x:3.3,z:.1,a:0},{k:"parasol",x:-.15,z:1.9,a:0},{k:"tower",x:.45,z:-4.35,a:0},{k:"water",x:4.8,z:-1.45,a:0},{k:"board",x:4.25,z:2.15,a:-.1},{k:"hut",x:.25,z:.5,a:0},{k:"parasol",x:-1.9,z:-4,a:0},{k:"parasol",x:-2.1,z:1.75,a:0},{k:"parasol",x:5.25,z:3.65,a:0}],gates:[{s:7.6,x:-2,z:4.2}],t0:.13333333333333333},{c:2,path:[[2.85,5.2],[2.85,3.45],[-2.95,3.45],[-2.95,-1.5],[3.45,-1.5],[3.45,-4.2]],props:[{k:"water",x:-5.6,z:-3.5,a:0},{k:"water",x:-5.15,z:-.55,a:0},{k:"water",x:-1.35,z:1.75,a:0},{k:"silo",x:-1.25,z:-3.15,a:0},{k:"water",x:.7,z:-3.25,a:0},{k:"mill",x:-3.7,z:-4.2,a:0},{k:"mill",x:-4.65,z:1.45,a:0},{k:"poplar",x:-.55,z:-5.35,a:0},{k:"tree",x:.95,z:-5.1,a:0},{k:"silo",x:4.65,z:3.65,a:0}],gates:[{s:5.8,x:-2.05,z:4.65}],t0:.9333333333333333},{c:3,path:[[-2.7,5.2],[-2.7,3.2],[3,3.2],[3,-1.65],[-2.8,-1.65],[-2.8,-4.2]],props:[{k:"poplar",x:-.5,z:1.9,a:0},{k:"tower",x:5.2,z:-.8,a:0},{k:"tall",x:5.3,z:-3.3,a:0},{k:"tree",x:.5,z:5.1,a:0},{k:"poplar",x:-2.55,z:1.65,a:0},{k:"stall",x:-5.3,z:-5.45,a:-.35},{k:"board",x:2.85,z:-3.1,a:.2},{k:"board",x:1,z:1.45,a:.2},{k:"tower",x:.9,z:-6.05,a:0}],gates:[{s:14.2,x:-.95,z:-3.15}],t0:.23333333333333334},{c:0,path:[[-3.05,5.2],[-3.05,3.4],[3.4,3.4],[3.4,.3],[-3,.3],[-3,-2.25],[2,-2.25],[2,-4.2]],props:[{k:"parasol",x:5.05,z:-1.15,a:0},{k:"poplar",x:-2.2,z:1.9,a:0},{k:"poplar",x:-3.25,z:-3.35,a:0},{k:"balloon",x:-.8,z:-4.15,x2:-4.55,z2:-3.05},{k:"parasol",x:.1,z:2.1,a:0},{k:"poplar",x:3.35,z:-2.85,a:0},{k:"house",x:-5.85,z:-2.65,a:0},{k:"parasol",x:.95,z:5.55,a:0},{k:"parasol",x:-1.85,z:-3.95,a:0},{k:"house",x:5.3,z:-4.2,a:0},{k:"poplar",x:2.05,z:5.1,a:0},{k:"house",x:6,z:.55,a:0},{k:"tall",x:-.7,z:-6.05,a:0},{k:"poplar",x:-3.85,z:2.75,a:0},{k:"tree",x:-6.1,z:3.25,a:0}],gates:[{s:13.4,x:1.6,z:-.55},{s:20.4,x:-1.55,z:-.9}],t0:.4166666666666667},{c:1,path:[[-2.85,5.2],[-2.85,4],[1.85,4],[1.85,.55],[-1.85,.55],[-1.85,-2.05],[3.85,-2.05],[3.85,-4.2]],props:[{k:"water",x:-.75,z:2.15,a:0},{k:"board",x:3.8,z:1.35,a:0},{k:"palm",x:1.35,z:-5.1,a:0},{k:"parasol",x:-5.6,z:2.6,a:0},{k:"hut",x:2.1,z:-3.65,a:0},{k:"tower",x:-3.55,z:-1.5,a:0},{k:"water",x:-4.1,z:-4.65,a:0},{k:"balloon",x:.85,z:-7.15,x2:-6.15,z2:-6.1},{k:"parasol",x:-4.05,z:3.55,a:0}],gates:[{s:18.2,x:.4,z:-1.1}],t0:.6166666666666667},{c:2,path:[[3.4,5.2],[3.4,4.15],[-3.3,4.15],[-3.3,1.05],[3.6,1.05],[3.6,-2.05],[-2.45,-2.05],[-2.45,-4.2]],props:[{k:"tree",x:2.35,z:-3.95,a:0},{k:"balloon",x:2.45,z:-2.05,x2:-7.95,z2:-2.2},{k:"poplar",x:-.75,z:2.35,a:0},{k:"balloon",x:5.65,z:-4.45,x2:-1.75,z2:-5.4},{k:"water",x:-4.95,z:-1.85,a:0},{k:"silo",x:4.75,z:1.9,a:0},{k:"water",x:-.8,z:-6.4,a:0},{k:"poplar",x:.6,z:-4.45,a:0}],gates:[{s:14.4,x:.7,z:2.3},{s:22.2,x:-.6,z:-3.25}],t0:.9333333333333333},{c:0,path:[[2.75,5.2],[2.75,2.65],[-2.6,2.65],[-2.6,-1.35],[3.5,-1.35],[3.5,-4.2]],props:[{k:"parasol",x:-1.4,z:.9,a:0},{k:"parasol",x:1.15,z:.9,a:0},{k:"poplar",x:3.2,z:1.8,a:0},{k:"poplar",x:4.8,z:-3.2,a:0},{k:"parasol",x:2,z:1.4,a:0},{k:"stall",x:-3.45,z:4.65,a:0},{k:"poplar",x:-3.9,z:-.4,a:0},{k:"parasol",x:.1,z:.9,a:0},{k:"house",x:.65,z:-4.2,a:0},{k:"tall",x:-4.5,z:-3.8,a:0},{k:"tree",x:-5.65,z:4.15,a:0},{k:"parasol",x:-.4,z:-2.35,a:0},{k:"tree",x:6.15,z:-1.8,a:0},{k:"parasol",x:-.85,z:4.95,a:0},{k:"stall",x:-2,z:-4.15,a:0},{k:"parasol",x:-2.2,z:-2.65,a:0}],gates:[],t0:.4666666666666667},{c:1,path:[[-2.7,5.2],[-2.7,2.3],[2.7,2.3],[2.7,-1.85],[-3.25,-1.85],[-3.25,-4.2]],props:[{k:"tower",x:.65,z:-.05,a:0},{k:"tower",x:-2,z:-6.4,a:0},{k:"tower",x:.9,z:-3.7,a:0},{k:"parasol",x:-.9,z:-3.75,a:0}],gates:[{s:16.2,x:-2.5,z:-.3}],t0:.23333333333333334},{c:2,path:[[-3.8,5.2],[-3.8,2.55],[2.65,2.55],[2.65,-2.35],[-3.4,-2.35],[-3.4,-4.2]],props:[{k:"poplar",x:-2.35,z:3.85,a:0},{k:"water",x:4.4,z:-1,a:0},{k:"silo",x:4.3,z:-3.3,a:0},{k:"poplar",x:.1,z:-5.85,a:0},{k:"poplar",x:.4,z:1.15,a:0},{k:"silo",x:3.5,z:-5.25,a:0},{k:"poplar",x:1.85,z:-4.65,a:0},{k:"tree",x:-.25,z:-4.2,a:0}],gates:[{s:12.8,x:.8,z:-1.55}],t0:.06666666666666667},{c:3,path:[[3.5,5.2],[3.5,2.5],[-1.95,2.5],[-1.95,-1.55],[2.1,-1.55],[2.1,-4.2]],props:[{k:"tower",x:-3.7,z:-4.05,a:0},{k:"tower",x:2.45,z:.9,a:0},{k:"poplar",x:-.95,z:-6.1,a:0},{k:"tree",x:-.25,z:-4,a:0},{k:"tower",x:-1.85,z:-3.05,a:0}],gates:[{s:8.6,x:-2.9,z:.25}],t0:.65},{c:0,path:[[-2.95,5.2],[-2.95,3.55],[2.85,3.55],[2.85,.75],[-3.25,.75],[-3.25,-2.25],[3.85,-2.25],[3.85,-4.2]],props:[{k:"poplar",x:-2.3,z:-4.75,a:0},{k:"parasol",x:-3.45,z:-4.55,a:0},{k:"parasol",x:1.1,z:-4,a:0},{k:"tree",x:-6.05,z:.6,a:0},{k:"parasol",x:-.2,z:-4.2,a:0},{k:"tree",x:2.35,z:-6.4,a:0},{k:"poplar",x:-1.6,z:2.05,a:0},{k:"balloon",x:-.35,z:-5.15,x2:-6.65,z2:-2.4},{k:"parasol",x:-5,z:2.35,a:0},{k:"parasol",x:-3.2,z:-3.7,a:0},{k:"parasol",x:2.25,z:-4.2,a:0},{k:"parasol",x:-4.05,z:-2.85,a:0},{k:"parasol",x:-2.75,z:2.05,a:0}],gates:[{s:12,x:-.35,z:1.75},{s:17.8,x:-4.55,z:-.45}],t0:.3333333333333333},{c:1,path:[[2.8,5.2],[2.8,3.9],[-2.55,3.9],[-2.55,.55],[2.5,.55],[2.5,-2.9],[-2.35,-2.9],[-2.35,-4.2]],props:[{k:"tower",x:4.8,z:-3.3,a:0},{k:"tower",x:1.15,z:-4.45,a:0},{k:"water",x:4.35,z:1.1,a:0},{k:"hut",x:-.25,z:2.4,a:-.1},{k:"parasol",x:3.65,z:3.2,a:0},{k:"water",x:-.4,z:-6.3,a:0},{k:"tower",x:-3.4,z:-1.6,a:0},{k:"balloon",x:5.15,z:-2.9,x2:-2.5,z2:-4.5}],gates:[{s:7.2,x:-3.55,z:2.35}],t0:.23333333333333334},{c:2,path:[[-3.65,5.2],[-3.65,3.95],[2.15,3.95],[2.15,-.05],[-2.6,-.05],[-2.6,-2.75],[3,-2.75],[3,-4.2]],props:[{k:"poplar",x:1.35,z:-6.35,a:0},{k:"mill",x:-3.55,z:1.95,a:0},{k:"poplar",x:.55,z:1.25,a:0},{k:"silo",x:4.65,z:-1.45,a:0},{k:"water",x:-4.4,z:-3.7,a:0},{k:"silo",x:.2,z:-5,a:0},{k:"silo",x:3.95,z:1.55,a:0},{k:"poplar",x:.45,z:2.7,a:0},{k:"balloon",x:2.9,z:-4.7,x2:-6.4,z2:-3.85},{k:"mill",x:-5.55,z:3.15,a:0},{k:"poplar",x:-2.85,z:-4.5,a:0}],gates:[{s:9,x:2.25,z:-.7},{s:14.2,x:-.15,z:-1.4}],t0:.5666666666666667},{c:0,path:[[-2.7,5.2],[-2.7,2.4],[2.5,2.4],[2.5,-1.7],[-2,-1.7],[-2,-4.2]],props:[{k:"parasol",x:-1.6,z:4.5,a:0},{k:"tall",x:4.2,z:-4.55,a:0},{k:"poplar",x:.15,z:.95,a:0},{k:"parasol",x:3.7,z:1.85,a:0},{k:"stall",x:-.05,z:-3.55,a:0},{k:"house",x:-4.8,z:-4.4,a:0},{k:"parasol",x:4.95,z:.6,a:0},{k:"parasol",x:1.35,z:1.25,a:0},{k:"tree",x:-4.9,z:-1.8,a:0},{k:"parasol",x:3.55,z:.05,a:0},{k:"tree",x:1.55,z:-5.65,a:0},{k:"parasol",x:-5.65,z:5,a:0},{k:"parasol",x:3.65,z:4.45,a:0},{k:"parasol",x:2.7,z:-3.05,a:0}],gates:[],t0:.23333333333333334},{c:1,path:[[-3.8,5.2],[-3.8,2.5],[3.2,2.5],[3.2,-1.35],[-2.8,-1.35],[-2.8,-4.2]],props:[{k:"tower",x:-.9,z:-3.8,a:0},{k:"parasol",x:1.75,z:1.2,a:0},{k:"tower",x:-.15,z:.2,a:0},{k:"tower",x:-4.8,z:-6.2,a:0},{k:"hut",x:-4.3,z:-2.5,a:0}],gates:[{s:7.4,x:.25,z:3.3}],t0:.2},{c:2,path:[[2.95,5.2],[2.95,2.35],[-3.15,2.35],[-3.15,-2.1],[1.9,-2.1],[1.9,-4.2]],props:[{k:"poplar",x:0,z:1.15,a:0},{k:"silo",x:-5.95,z:-2.9,a:0},{k:"poplar",x:1.55,z:4.05,a:0},{k:"water",x:-5.15,z:-.25,a:0},{k:"silo",x:-3.8,z:-3.85,a:0},{k:"poplar",x:-4.4,z:-2.3,a:0},{k:"silo",x:-.45,z:-6.05,a:0},{k:"poplar",x:-.25,z:-3.6,a:0}],gates:[{s:10.8,x:-1.65,z:-1.3}],t0:.8166666666666667},{c:3,path:[[3.5,5.2],[3.5,2.85],[-2.35,2.85],[-2.35,-2],[3.25,-2],[3.25,-4.2]],props:[{k:"tower",x:-.85,z:.3,a:0},{k:"tower",x:5.35,z:-5.55,a:0},{k:"tower",x:1.35,z:-3.75,a:0}],gates:[{s:15.6,x:1.8,z:-.35}],t0:.8333333333333334},{c:0,path:[[-3.55,5.2],[-3.55,4.1],[2.35,4.1],[2.35,.1],[-3,.1],[-3,-2.65],[2.95,-2.65],[2.95,-4.2]],props:[{k:"poplar",x:-4,z:3.15,a:0},{k:"poplar",x:-.8,z:2.25,a:0},{k:"poplar",x:-2.8,z:2.65,a:0},{k:"house",x:-5.75,z:5.35,a:0},{k:"parasol",x:.7,z:2.4,a:0},{k:"balloon",x:1,z:-5.45,x2:-4.1,z2:-4.65},{k:"parasol",x:1.25,z:1.65,a:0},{k:"tall",x:-1.35,z:-5.95,a:0},{k:"parasol",x:1.1,z:-4.3,a:0}],gates:[{s:16.8,x:-4.2,z:-1.15},{s:21,x:1.15,z:-1.6}],t0:.15},{c:1,path:[[2.95,5.2],[2.95,3.25],[-3.45,3.25],[-3.45,0],[2.75,0],[2.75,-2.4],[-3.5,-2.4],[-3.5,-4.2]],props:[{k:"tower",x:1.6,z:1.65,a:0},{k:"hut",x:-4.15,z:5.75,a:0},{k:"parasol",x:-4.85,z:-2.3,a:0},{k:"tower",x:3.7,z:-5.2,a:0},{k:"hut",x:4.7,z:3.85,a:.5},{k:"palm",x:-.9,z:1.15,a:0},{k:"tower",x:.9,z:-5.2,a:0},{k:"parasol",x:-1.5,z:-4.6,a:0},{k:"parasol",x:-1.5,z:-6.15,a:0},{k:"hut",x:4.15,z:-2.9,a:0},{k:"balloon",x:4.25,z:-4.1,x2:-4.9,z2:-4.1}],gates:[{s:18.2,x:3.55,z:-.3}],t0:.65},{c:2,path:[[2.85,5.2],[2.85,4],[-2.3,4],[-2.3,.65],[2.8,.65],[2.8,-3.05],[-2.75,-3.05],[-2.75,-4.2]],props:[{k:"poplar",x:-1,z:2.5,a:0},{k:"water",x:3.25,z:-5.45,a:0},{k:"balloon",x:5,z:-4.2,x2:-.95,z2:-4.55},{k:"poplar",x:1.5,z:2.7,a:0},{k:"silo",x:4.4,z:2.05,a:0},{k:"water",x:-6.05,z:2.15,a:0},{k:"silo",x:-4.05,z:-.15,a:0},{k:"poplar",x:-1.1,z:-6.35,a:0},{k:"crane",x:.55,z:-5.4,a:-1.5,w:1.65}],gates:[{s:19.2,x:-.9,z:-3.85},{s:7.6,x:-4.25,z:2.6}],t0:.9333333333333333}];var pt=i=>document.querySelector(i),Mn=(i,e,t)=>Math.min(t,Math.max(e,i)),ac=[0,40,80,140,220,320,440,600,900],Uu=.09,Fu=1.5,He={at:0,stars:[],flakes:0,hats:[0],hat:0,sound:!0,card:-1,dashed:0},Fe=Ca.en,Et,k=null,xt="menu",ur=0,Up=0,Na=!1,pr=0,ps=()=>Je.save(He),mr=99,Bp=Date.UTC(2026,11,28),lc=()=>Math.floor((Date.now()-Bp)/864e5),Du=i=>(i/1e3).toFixed(2),H2=i=>String(i).replace(/[&<>"]/g,e=>`&#${e.charCodeAt(0)};`),Fp=()=>He.day&&He.day.n>=lc()-1?He.day.row:0,V2={play:'<path d="M8 5l12 7-12 7z"/>',next:'<path d="M5 5l9 7-9 7zM16 5h3v14h-3z"/>',again:'<path d="M12 5V1L6 6l6 5V7a5 5 0 1 1-5 5H5a7 7 0 1 0 7-7z"/>',menu:'<path d="M6 5h4v14H6zM14 5h4v14h-4z"/>',home:'<path d="M12 3l9 8h-2.5v9h-5v-6h-3v6h-5v-9H3z"/>',hint:'<path d="M12 2a7 7 0 0 0-4 12.700V17h8v-2.300A7 7 0 0 0 12 2zM9 19h6v1.500a1.500 1.500 0 0 1-1.500 1.500h-3A1.500 1.500 0 0 1 9 20.500z"/>',on:'<path d="M3 9v6h4l6 5V4L7 9zM16 8a5 5 0 0 1 0 8M18.500 5a9 9 0 0 1 0 14" class="ln"/><path d="M3 9v6h4l6 5V4L7 9z"/>',off:'<path d="M3 9v6h4l6 5V4L7 9z"/><path d="M16 9l5 6M21 9l-5 6" class="ln"/>',hat:'<path d="M7 15l1-8c2.500-2 5.500-2 8 0l1 8c3 .3 5 1 5 2 0 1.700-4.500 2.500-10 2.500S2 18.700 2 17c0-1 2-1.700 5-2z"/>',map:'<path d="M3 5l6-2 6 2 6-2v16l-6 2-6-2-6 2zM9 3v16M15 5v16" fill-rule="evenodd"/>',sun:'<circle cx="12" cy="12" r="5"/><path d="M12 1.500v3M12 19.500v3M1.500 12h3M19.500 12h3M4.600 4.600l2 2M17.400 17.400l2 2M19.400 4.600l-2 2M6.600 17.400l-2 2" class="ln"/>',tick:'<path d="M4 13l5 5L20 6" class="ln"/>',fire:'<path d="M12.500 1.500c.8 4 5.500 6 5.500 12a6 6 0 0 1-12 0c0-2.500 1.200-4.300 2.500-5.500.2 1.700.9 2.700 2 3.200-.4-3.700.2-7 2-9.700z"/>',ad:'<path d="M3 5h18v13H3zM10 8.500v6l5-3z" fill-rule="evenodd"/><path d="M8 20h8" class="ln"/>',flake:'<path d="M12 2v20M3.300 7l17.400 10M20.700 7L3.300 17M9 3.500l3 3 3-3M9 20.500l3-3 3 3M3.500 11l4-1.200-1-4M20.500 13l-4 1.200 1 4M20.500 11l-4-1.200 1-4M3.500 13l4 1.200-1 4" class="ln"/>',star:'<path d="M12 1.800l3.100 6.500 7.100.9-5.200 4.900 1.300 7.100L12 17.700l-6.300 3.500L7 14.100 1.800 9.200l7.100-.9z"/>',lock:'<path d="M6 10V8a6 6 0 0 1 12 0v2h1v11H5V10zM8.500 10h7V8a3.500 3.500 0 0 0-7 0z" fill-rule="evenodd"/>',back:'<path d="M15 4l-8 8 8 8" class="ln"/>'},je=i=>`<svg viewBox="0 0 24 24">${V2[i]}</svg>`,Gp=i=>`<span class="st">${[1,2,3].map(e=>`<i class="${e<=i?"f":""}">${je("star")}</i>`).join("")}</span>`;function gr(i,e={}){let t=i===mr?e.day??lc():null,n=t===null?ni[i]:Ia[(t%Ia.length+Ia.length)%Ia.length],s=Jl(n.path,.1);k={n:i,day:t,clock:0,L:n,P:s,Q:Cu(n),s:0,t:e.demo?.5:n.t0,want:e.demo?.5:n.t0,cool:1,w:0,v:0,turn:0,dash:0,rest:0,mood:"",over:!1,demo:!!e.demo,moved:0,froze:!1,stuck:0,hint:0,ghost:null,gates:(n.gates||[]).map(()=>!1),grid:null,sweat:0,trapSaid:!1},Et.t=k.t,Et.build(n,s,t===null?i:100+t);let[r,a]=s[0];!e.demo&&xt!=="sim"&&(k.grid=ec({...n})),k.turn=0,Et.pose(r,a,0,1,0,"",0),Y2(),Vu(),e.demo||(xt="play",Hu(),wt.music(["m1","m2","m3","m1"][n.c]))}var si=i=>{let e=k.P.length-1,t=Mn(i*10,0,e),n=Math.min(e-1,Math.floor(t)),s=t-n,r=k.P[n],a=k.P[n+1];return[r[0]+(a[0]-r[0])*s,r[1]+(a[1]-r[1])*s]},wi=(i,e=k.t)=>{let[t,n]=si(i);return Cp(k.Q,t,n,e)};function W2(i){let e=k.L.gates[i];return!or(k.Q,e.x,.85,e.z,k.t)}function Hp(i){let e=(k.P.length-1)/10,t=k.want-k.t,n=Mn(t*20,-1.7,1.7)*i;if(k.t=Math.abs(n)>=Math.abs(t)?k.want:k.t+n,k.moved+=Math.abs(n),(n||!k.lit)&&(Et.setTime(k.t),k.sim||(k.lit=!0,Et.cool(k.P,o=>wi(o)<ti))),(k.L.gates||[]).forEach((o,l)=>{let c=W2(l);c!==k.gates[l]&&(k.gates[l]=c,k.demo||wt.play(c?"open":"shut",.6)),Et.gate(l,c,c,i)}),k.over||k.demo)return;k.clock+=i;let s=0,r=wi(k.s)>=ti,a=o=>(k.L.gates||[]).some((l,c)=>!k.gates[c]&&k.s<l.s-.25&&o>=l.s-.3);if(k.rest=Math.max(0,k.rest-i),k.dash>0?(k.dash-=i,s=4.9):(!r&&wi(Math.min(e,k.s+.14))<ti||[.2,.28,.34].some(o=>wi(Math.min(e,k.s+o))<ti))&&(s=1.3),s&&a(k.s+s*i)&&(s=k.v=0),k.v=s>2?s:k.v+(s-k.v)*Math.min(1,i*16),!s&&k.v>.02&&!a(k.s+k.v*i)&&wi(Math.min(e,k.s+k.v*i))<ti&&(k.s=Math.min(e,k.s+k.v*i)),s){let o=si(k.s);k.s=Math.min(e,k.s+k.v*i);let l=si(Math.min(e,k.s+.3)),c=l[0]-o[0],h=l[1]-o[1];if(Math.hypot(c,h)>.05){let d=Math.atan2(c,h);d=Mn(d,-.95,.95),k.head=d}let u=k.w;k.w+=i*(s>2?22:8.6),Math.floor(u/Math.PI)!==Math.floor(k.w/Math.PI)&&wt.play(["s1","s2"][Math.floor(k.w/Math.PI)%2],.22,1.25)}else k.w+=(Math.round(k.w/Math.PI)*Math.PI-k.w)*Math.min(1,i*12);if(k.turn+=((s?k.head||0:r?0:(k.head||0)*.35)-k.turn)*Math.min(1,i*9),r&&(k.cool-=i/3.1*(.55+.45*wi(k.s)),k.sweat-=i,k.sweat<0)){k.sweat=.16;let[o,l]=si(k.s);Et.puff(o,.7,l,"#7fd0f5",1,{up:1.2}),Math.random()<.4&&wt.play("drip",.35,.9+Math.random()*.4)}if(k.mood=r?"hot":"",k.cool<=0){k.cool=0,Gu();return}if(k.s>=e-.01){Vp();return}if(!s&&!r?k.stuck+=i:s&&(k.stuck=0),k.stuck>2.5&&!k.trapSaid&&k.n>2){k.stuck=0;let o=oc();o&&o.fail&&(k.trapSaid=!0,ii(Fe.trap))}if(k.hint>0){if(k.hint-=i,k.plan=(k.plan||0)-i,k.plan<=0){k.plan=.35;let o=oc();k.ghost=o&&!o.fail?Bu(o):null,o&&o.fail&&ii(Fe.trap)}k.hint<=0&&(k.ghost=null)}}function oc(){k.grid||=ec({...k.L});let i=k.grid,e=Mn(Math.round(k.s/za),0,i.n-1),t=Mn(Math.round(k.t*(Ue-1)),0,Ue-1);for(let[n,s]of[[0,0],[0,1],[0,-1],[1,0],[-1,0],[0,2],[0,-2],[1,1],[1,-1],[-1,1],[-1,-1]]){let r=e+n,a=t+s;if(r>=0&&r<i.n&&a>=0&&a<Ue&&i.E[r*Ue+a])return Ip({...k.L,t0:a/(Ue-1)},i,r)}return null}function Bu(i,e=2){let t=i.sol,n=t[0][1];for(let[s,r]of t){if(s!==t[0][0])break;n=r}if(n!==t[0][1])return n/(Ue-1);for(let[s,r]of t){if(s>=t[0][0]+e){n=r;break}n=r}return n/(Ue-1)}function Op(){if(xt!=="play"||k.over||k.dash>0||k.rest>0)return;k.dash=.36,k.rest=Fu,k.cool=Math.max(.02,k.cool-Uu),He.dashed++,wt.play("dash",.7);let[i,e]=si(k.s);Et.puff(i,.15,e,"#ffffff",9,{up:.9,s:1.4,big:1.3}),(k.tipKey==="tap"||k.tipKey==="key")&&Hu(!0)}function X2(i){return i>=.8?3:i>=.45?2:1}async function Vp(){if(k.over=!0,k.sim)return;if(k.mood="win",xt="end",k.day!==null)return Wp();let i=X2(k.cool),e=He.stars[k.n]||0,t=!e,n=Math.max(0,i-e)*10+(t?10:0)+(i===3&&!t?2:0);He.stars[k.n]=Math.max(e,i),He.at=Math.max(He.at,Math.min(ni.length-1,k.n+1)),He.flakes+=n,pr=0,ps(),Je.say("level_completed"),wt.play("win",.8);let[s,r]=si(k.s);for(let a=0;a<3;a++)setTimeout(()=>Et.puff(s,1.2,r,["#ffffff","#9fe0ff","#ffd24a"][a],12,{up:3.2,s:3.4,g:4,big:1.4}),a*220);setTimeout(()=>{Gi(`<h2>${Fe.won}</h2><div class="big">${Gp(0)}</div><p class="gain">${je("flake")}<b id="gain">+${n}</b></p>${Je.canReward&&n>=10?`<button class="b ad" data-a="dbl" data-v="${n}">${je("ad")}<span>${Fe.dbl}</span></button>`:""}<div class="row"><button class="b s" data-a="home" title="${Fe.levels}">${je("map")}</button><button class="b s" data-a="again" title="${Fe.again}">${je("again")}</button><button class="b go" data-a="next">${je("play")}<span>${Fe.next}</span></button></div>`,"win"),document.querySelectorAll(".big i").forEach((a,o)=>{o<i&&setTimeout(()=>{a.className="f pop",wt.play("star",.7,1+o*.19)},250+o*260)})},900)}function q2(){let[i,e]=si(k.s);for(let t=0;t<3;t++)setTimeout(()=>Et.puff(i,1.2,e,["#ffffff","#9fe0ff","#ffd24a"][t],12,{up:3.2,s:3.4,g:4,big:1.4}),t*220)}function Wp(){let i=k.day,e=Math.round(k.clock*1e3),t=He.day||{n:-9,row:0},n=t.n!==i,s=n||e<t.best,r=n?t.n===i-1?t.row+1:1:t.row,a=n?10+5*Math.min(r,6):0;He.day={n:i,row:r,best:s?e:t.best},He.flakes+=a,pr=0,ps(),Je.say("level_completed"),wt.play("win",.8),q2();let o=Je.board?Je.board(i,e).catch(()=>null):null,l=Math.max(1,Math.ceil((Bp+(lc()+1)*864e5-Date.now())/6e4));setTimeout(()=>{k.day!==i||xt!=="end"||(Gi(`<h2>${Du(e)} s</h2>${n?"":`<p class="best">${s?Fe.record:Fe.best+" "+Du(He.day.best)+" s"}</p>`}${a||r>1?`<div class="gain">${a?`<span>${je("flake")}<b>+${a}</b></span>`:""}${r>1?`<span class="hotrow">${je("fire")}<b>${r}</b><small>${Fe.row}</small></span>`:""}</div>`:""}${o?'<div id="board"></div>':""}<p class="soon">${Fe.soon} ${l>59?Math.floor(l/60)+" h ":""}${l%60} min</p><div class="row"><button class="b s" data-a="menu" title="${Fe.back}">${je("home")}</button><button class="b go" data-a="again">${je("again")}<span>${Fe.faster}</span></button></div>`,"win day"),s&&wt.play("star",.7,1.3),o&&o.then(c=>{let h=pt("#board");if(h){if(!c||!c.rows.length){h.remove();return}h.innerHTML=c.rows.map(u=>`<div class="${u.me?"me":""}"><i>${u.rank}</i><b>${H2(u.name)}</b><span>${Du(u.ms)}</span></div>`).join("")}}))},900)}function Gu(){if(k.over=!0,k.sim)return;xt="end",pr++,Je.say("level_failed"),wt.play("melt",.8);let[i,e]=si(k.s);Et.puff(i,.3,e,"#a9dcf5",16,{up:1.8,s:2.4}),setTimeout(()=>Gi(`<h2>${Fe.lost}</h2>${!k.froze&&Je.canReward?`<button class="b ad" data-a="freeze">${je("ad")}<span>${Fe.freeze}</span></button>`:""}${pr>=3&&Je.canReward&&k.n<ni.length-1?`<button class="b ad" data-a="skip">${je("ad")}<span>${Fe.skip}</span></button>`:""}<div class="row"><button class="b s" data-a="home" title="${Fe.levels}">${je("map")}</button><button class="b go" data-a="retry">${je("again")}<span>${Fe.again}</span></button></div>`,"lose"),700)}function Gi(i,e=""){pt("#panel").innerHTML=`<div class="card ${e}">${i}</div>`,pt("#panel").className="on"}var Bi=()=>{pt("#panel").className="",pt("#panel").innerHTML=""};function Y2(){document.body.dataset.mode=k.demo?"menu":"play",pt("#no").textContent=k.day!==null?"0.0 s":Fe.street+" "+(k.n+1)}function dr(){xt="menu",Bi(),gr(Math.min(He.at,ni.length-1),{demo:!0}),pt("#title").innerHTML=`<h1><span>Snowman</span><small>in July</small></h1><div class="both"><button class="b go huge" data-a="play">${je("play")}<span>${Fe.play}</span></button>${He.at>2?`<button class="b day" data-a="day">${je("sun")}<span>${Fe.daily}</span>${He.day&&He.day.n===lc()?je("tick"):Fp()?`<em>${je("fire")}${Fp()}</em>`:""}</button>`:""}</div><div class="row"><button class="b s" data-a="levels" title="${Fe.levels}">${je("map")}</button><button class="b s" data-a="hats" title="${Fe.hats}">${je("hat")}</button></div>`,wt.music("m1")}function ic(){xt="menu",document.body.dataset.mode="menu";let i=`<div class="top"><button class="b s" data-a="close" title="${Fe.back}">${je("back")}</button><h2>${Fe.levels}</h2><span class="purse">${je("star")}${He.stars.reduce((e,t)=>e+(t||0),0)}</span></div><div class="scroll">`;for(let e=0;e*10<ni.length;e++){i+=`<h3>${Fe.chapters[e]}</h3><div class="grid">`;for(let t=e*10;t<Math.min(ni.length,e*10+10);t++){let n=t<=He.at;i+=`<button class="lv c${e} ${n?"":"no"}" ${n?`data-a="go" data-v="${t}"`:`title="${Fe.locked}"`}><b>${n?t+1:je("lock")}</b>${n?Gp(He.stars[t]||0):""}</button>`}i+="</div>"}Gi(i+"</div>","wide")}function Ou(){let i=`<div class="top"><button class="b s" data-a="close" title="${Fe.back}">${je("back")}</button><h2>${Fe.hats}</h2><span class="purse">${je("flake")}${He.flakes}</span></div><div class="scroll"><div class="grid hats">`;Fe.hat.forEach((e,t)=>{let n=He.hats.includes(t),s=He.hat===t;i+=`<button class="hat ${s?"on":""} ${!n&&He.flakes<ac[t]?"no":""}" data-a="hat" data-v="${t}"><img src="a/h${t}.png" alt=""><b>${e}</b><span>${s?Fe.worn:n?Fe.wear:je("flake")+ac[t]}</span></button>`}),Gi(i+"</div></div>","wide")}function sc(){xt==="play"&&(xt="pause",Je.say("gameplay_stopped"),Gi(`<h2>${k.day!==null?Fe.daily:Fe.street+" "+(k.n+1)}</h2><button class="b go" data-a="resume">${je("play")}<span>${Fe.resume}</span></button><div class="row"><button class="b s" data-a="home" title="${Fe.levels}">${je("map")}</button><button class="b s" data-a="again" title="${Fe.again}">${je("again")}</button><button class="b s" data-a="snd" title="${Fe.sound}">${je(He.sound?"on":"off")}</button></div>`))}function Da(i,e){He.card=i,ps(),Gi(`<div class="post"><div class="stamp">${je("flake")}</div><h3>${Fe.card}</h3><p>${Fe.cards[i]}</p>${i===4?`<p><b>${Fe.end}</b></p>`:""}</div><button class="b go" data-a="card">${je("play")}<span>${Fe.next}</span></button>`,"paper"),Da.then=e}function ii(i,e=4200){let t=pt("#tip");t.textContent=i,t.className="on",clearTimeout(ii.t),e&&(ii.t=setTimeout(()=>t.className="",e))}function Hu(i){clearTimeout(ii.t),pt("#tip").className="",pt("#hand").className="",k.tipKey="",!i&&(k.n===0?(k.tipKey="drag",ii(Fe.drag,0),pt("#hand").className="on"):k.n===1?ii(Fe.shade,6e3):k.n===2?(k.tipKey=Je.mobile?"tap":"key",ii(Fe[k.tipKey],0)):(k.L.gates||[]).length&&!ni.slice(0,k.n).some(e=>e.gates&&e.gates.length)&&ii(Fe.gate,7e3))}function bi(i){if(i===mr){Bi(),gr(mr),Je.say("gameplay_started");return}let e=Math.floor(i/10);if(Bi(),(e?i%10===0:i===3)&&He.card<e)return Da(e,()=>bi(i));gr(i),Je.say("gameplay_started")}async function Pa(i,e,t){if(Na)return;wt.wake(),wt.play("tap",.5);let n=k&&k.n;if(i==="play")return bi(He.at);if(i==="day")return bi(mr);if(i==="menu")return dr();if(i==="go")return bi(+e);if(i==="levels")return ic();if(i==="hats")return Ou();if(i==="close")return k&&k.demo?Bi():dr();if(i==="resume"){Bi(),xt="play",Je.say("gameplay_started");return}if(i==="card")return Bi(),Da.then();if(i==="snd"){He.sound=wt.on=!He.sound,wt.apply(),ps(),Xp(),t.closest("#panel")&&(t.innerHTML=je(He.sound?"on":"off"));return}if(i==="hat"){let s=+e;if(!He.hats.includes(s)){if(He.flakes<ac[s])return;He.flakes-=ac[s],He.hats.push(s),wt.play("win",.6)}He.hat=s,Et.setHat(s),ps();let r=pt(".scroll").scrollTop;Ou(),pt(".scroll").scrollTop=r;return}Na=!0;try{if(i==="next")n>1&&await Je.between("street_done"),n===ni.length-1?Da(4,()=>{dr(),ic()}):bi(n+1);else if(i==="retry")n>1&&await Je.between("street_retry"),bi(n);else if(i==="again")bi(n);else if(i==="home")n>1&&xt==="end"&&await Je.between("to_map"),dr(),n!==mr&&ic();else if(i==="dbl")await Je.reward("double")&&(He.flakes+=+e,ps(),pt("#gain").textContent="+"+2*e,t.remove(),wt.play("star",.8,1.4));else if(i==="freeze"){if(await Je.reward("refreeze")){Bi(),k.froze=!0,k.over=!1,k.cool=1,k.mood="";for(let a=0;a<=61;a++){let o=!1;for(let l of[k.t-a/60,k.t+a/60])if(l>=0&&l<=1&&wi(k.s,l)<.1){k.t=k.want=l,o=!0;break}if(o)break}xt="play";let[s,r]=si(k.s);Et.puff(s,.6,r,"#e8f8ff",18,{up:2.2,s:2})}}else if(i==="skip")await Je.reward("skip")&&(pr=0,He.at=Math.max(He.at,n+1),ps(),bi(n+1));else if(i==="hint"&&xt==="play"&&!k.over&&k.hint<=0){let s=!0;Je.canReward&&k.n>5&&(xt="pause",s=await Je.reward("hint"),xt="play"),s&&(k.hint=14)}}finally{Na=!1}}function Xp(){pt("#snd").innerHTML=je(He.sound?"on":"off"),pt("#pz").innerHTML=je("menu"),pt("#hint").innerHTML=je("hint")+(Je.canReward&&k&&k.n>5?`<em>${je("ad")}</em>`:"")}var fr={};function Vu(){let i=innerWidth,e=innerHeight,t=i>e,n=Mn(e*(t?.2:.15),58,150);fr={w:i,h:e,cx:i/2,rx:t?Mn(i/2-185,150,520):Math.min(i*.4,420),y0:n*.98+(t?0:e*.055),ry:n*.62},pt("#arc").setAttribute("viewBox",`0 0 ${i} ${e}`);let r="";for(let a=0;a<=40;a++){let[o,l]=rc(a/40);r+=(a?"L":"M")+o.toFixed(1)+" "+l.toFixed(1)}pt("#line").setAttribute("d",r),Et.resize(i,e,t?n*.72:n+e*.07,k&&k.demo?0:e*(t?.03:.06)),document.documentElement.style.setProperty("--u",Mn(Math.min(i,e*1.15)/100,3.4,8)+"px")}function rc(i){let e=Math.PI*(.08+.84*i);return[fr.cx+Math.cos(e)*fr.rx,fr.y0-Math.sin(e)*fr.ry]}function La(){let[i,e]=rc(k.t),t=pt("#sun");t.style.transform=`translate(${i}px,${e}px) rotate(${ur*14}deg)`;let n=pt("#ghost");if(k.ghost!=null){let[a,o]=rc(k.ghost);n.style.transform=`translate(${a}px,${o}px)`,n.className="on"}else n.className="";let s=Et.sky[0]+Et.sky[1];s!==La.k&&(La.k=s,pt("#sky").style.background=`linear-gradient(${Et.sky[0]},${Et.sky[1]} 75%)`);let r=pt("#cool i");if(r.style.width=k.cool*100+"%",r.className=k.mood==="hot"?"hot":"",k.day!==null&&!k.over){let a=k.clock.toFixed(1)+" s";a!==La.c&&(pt("#no").textContent=La.c=a)}if(k.tipKey==="drag"){let a=ur*1.1%2,o=a<1?a:2-a,[l,c]=rc(Mn(k.t+.18*(o*2-1)+.12,0,1));pt("#hand").style.transform=`translate(${l}px,${c}px)`,k.moved>.12&&Hu(!0)}}var $t=null,cc=!0;function Wu(){let i=pt("#view"),e=s=>{if(!(xt!=="play"||$t||cc)){wt.wake(),$t={id:s.pointerId,x:s.clientX,x0:s.clientX,y0:s.clientY,at:performance.now(),far:!1,t:k.want};try{i.setPointerCapture(s.pointerId)}catch{}}};i.addEventListener("pointerdown",e),i.addEventListener("pointermove",s=>{!$t||s.pointerId!==$t.id||xt!=="play"||(Math.hypot(s.clientX-$t.x0,s.clientY-$t.y0)>9&&($t.far=!0),$t.far&&(k.want=Mn($t.t-(s.clientX-$t.x0)/(fr.rx*1.9),0,1),(k.want===0||k.want===1)&&($t.t=k.want,$t.x0=s.clientX)))});let t=s=>{!$t||s.pointerId!==$t.id||(!$t.far&&performance.now()-$t.at<350&&s.type==="pointerup"&&Op(),$t=null)};i.addEventListener("pointerup",t),i.addEventListener("pointercancel",t),addEventListener("contextmenu",s=>s.preventDefault()),addEventListener("selectstart",s=>s.preventDefault()),document.addEventListener("touchmove",s=>{s.target.closest(".scroll")||s.preventDefault()},{passive:!1});let n={};addEventListener("keydown",s=>{let r=s.code;if(["ArrowLeft","ArrowRight","ArrowUp","ArrowDown","Space"].includes(r)&&s.preventDefault(),!s.repeat){if(n[r]=!0,wt.wake(),r==="Space"||r==="Enter")if(xt==="play")Op();else{let a=pt("#panel .go")||xt==="menu"&&!pt("#panel").className&&pt("#title .go");a&&a.click()}r==="KeyP"&&(xt==="play"?sc():xt==="pause"&&!Na&&Pa("resume")),r==="KeyR"&&(xt==="play"||xt==="end")&&!Na&&Pa("again"),r==="KeyM"&&Pa("snd",0,pt("#snd"))}}),addEventListener("keyup",s=>n[s.code]=!1),addEventListener("blur",()=>{for(let s in n)n[s]=!1}),Wu.keys=s=>{if(xt!=="play")return;let r=(n.ArrowLeft||n.KeyA?1:0)-(n.ArrowRight||n.KeyD?1:0);r&&(k.want=Mn(k.want+r*s*.62,0,1))},document.addEventListener("click",s=>{let r=s.target.closest("[data-a]");r&&(r.blur(),r.dataset.a==="pause"?(wt.wake(),sc()):Pa(r.dataset.a,r.dataset.v,r))}),addEventListener("resize",Vu),document.addEventListener("visibilitychange",()=>{wt.apply(),document.hidden&&sc()}),Je.onAudio=()=>wt.apply(),Je.onPause=()=>wt.apply()}function qp(i){requestAnimationFrame(qp);let e=Math.min(.05,(i-Up)/1e3||0);if(Up=i,Je.paused||!k)return;cc&&(e=0),xt==="pause"&&(e=0),ur+=e,Wu.keys(e),k.demo&&(k.want=.5+.42*Math.sin(ur*.45)),Hp(e);let[t,n]=si(k.s);Et.pose(t,n,k.demo?0:k.turn,k.cool,k.w,k.demo?"":k.mood,ur),Et.draw(e,ur),La()}async function $2(){await Je.init(),Fe=Ca[Je.lang]||Ca.en,document.documentElement.lang=Ca[Je.lang]?Je.lang:"en",Je.progress(5);let i=await Je.load();i&&typeof i=="object"&&Object.assign(He,i),He.at=Mn(He.at|0,0,ni.length-1),wt.on=He.sound,Et=new jl(pt("#view"));let e=0;await Promise.all([Et.load(t=>{e=t,Je.progress(5+70*t)}),wt.load(["tap","s1","s2","dash","open","shut","drip","melt","star","win"]),document.fonts.load("600 20px Fredoka").catch(()=>{})]),Et.setHat(He.hat),Je.progress(95),Wu(),He.at===0&&!He.stars[0]?bi(0):dr(),Xp(),Vu(),requestAnimationFrame(qp),requestAnimationFrame(()=>requestAnimationFrame(async()=>{Je.progress(100),pt("#load").remove(),await Je.ready(),cc=!1}))}function K2(i,e,t={}){let n=[Vp,Gu];gr(i,t),xt="sim",k.sim=!0;let s=0,r=0,a=0,o=0,l=1/60;for(;s<(t.max||150)&&!k.over;){if(s+=l,r-=l,e==="good"||e==="clumsy"){if(r<=0){r=e==="good"?.12:.45+.3*((i*7+Math.floor(s*3))%5)/5;let c=oc();if(c&&!c.fail)k.want=Mn(Bu(c,e==="clumsy"?4:2)+(e==="clumsy"?((i*13+Math.floor(s*7))%7/7-.5)*.09:0),0,1);else{let h=Z2();h!=null&&wi(k.s)>=ti?k.want=h:k.dash<=0&&k.rest<=0&&(k.dash=.36,k.rest=Fu,k.cool=Math.max(.02,k.cool-Uu),o++)}}}else e==="sweep"?k.want=.5-.5*Math.cos(s*(t.speed||.5)):e==="dash"&&k.dash<=0&&k.rest<=0&&(k.dash=.36,k.rest=Fu,k.cool=Math.max(.02,k.cool-Uu),o++);Hp(l)}return{n:i+1,won:k.over&&k.cool>0,time:+s.toFixed(1),cool:+k.cool.toFixed(2),s:+k.s.toFixed(1),dashes:o}}function Z2(){for(let i=1;i<60;i++)for(let e of[k.t-i/60,k.t+i/60])if(e>=0&&e<=1&&wi(k.s,e)<ti-.1)return e;return null}/^(127\.|localhost)/.test(location.hostname)&&(window.__snow={get held(){return cc},sim:K2,test(i){Bi(),i==="menu"?dr():i==="levels"?ic():i==="hats"?Ou():i==="day"?(gr(mr,{day:0}),k.clock=12.34,He.day={n:-1,row:11,best:1},xt="end",Wp()):(gr(30),i==="pause"&&sc(),i==="lose"&&(pr=3,Object.defineProperty(Je,"canReward",{value:!0,configurable:!0}),Gu.now=1,Gi(`<h2>${Fe.lost}</h2><button class="b ad">${je("ad")}<span>${Fe.freeze}</span></button><button class="b ad">${je("ad")}<span>${Fe.skip}</span></button><div class="row"><button class="b s">${je("map")}</button><button class="b go">${je("again")}<span>${Fe.again}</span></button></div>`,"lose")),i==="tip"&&ii(Fe.gate,9e3),i==="card"&&Da(2,()=>{}))},get g(){return k},get mode(){return xt},get save(){return He},act:Pa,plan:()=>oc(),next:Bu,world:()=>Et});$2();})();
