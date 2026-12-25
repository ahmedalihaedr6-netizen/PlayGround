(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))i(s);new MutationObserver(s=>{for(const r of s)if(r.type==="childList")for(const a of r.addedNodes)a.tagName==="LINK"&&a.rel==="modulepreload"&&i(a)}).observe(document,{childList:!0,subtree:!0});function e(s){const r={};return s.integrity&&(r.integrity=s.integrity),s.referrerPolicy&&(r.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?r.credentials="include":s.crossOrigin==="anonymous"?r.credentials="omit":r.credentials="same-origin",r}function i(s){if(s.ep)return;s.ep=!0;const r=e(s);fetch(s.href,r)}})();const Pc="180",ef=0,rl=1,nf=2,Fu=1,Ou=2,gi=3,bi=0,mn=1,qe=2,Ii=0,ji=1,Dn=2,al=3,ol=4,sf=5,Yi=100,rf=101,af=102,of=103,cf=104,lf=200,uf=201,hf=202,ff=203,Do=204,Uo=205,df=206,pf=207,mf=208,gf=209,vf=210,_f=211,xf=212,yf=213,Mf=214,No=0,Fo=1,Oo=2,Ds=3,ko=4,zo=5,Bo=6,Ho=7,ku=0,Sf=1,bf=2,Di=0,wf=1,Ef=2,Tf=3,zu=4,Af=5,Rf=6,Cf=7,Bu=300,Us=301,Ns=302,Vo=303,Go=304,Na=306,vr=1e3,$i=1001,Wo=1002,bn=1003,Pf=1004,zr=1005,Gn=1006,Ka=1007,Zi=1008,ai=1009,Hu=1010,Vu=1011,_r=1012,Lc=1013,ts=1014,ei=1015,Lr=1016,Ic=1017,Dc=1018,xr=1020,Gu=35902,Wu=35899,qu=1021,Xu=1022,Wn=1023,yr=1026,Mr=1027,Uc=1028,Nc=1029,Yu=1030,Fc=1031,Oc=1033,ya=33776,Ma=33777,Sa=33778,ba=33779,qo=35840,Xo=35841,Yo=35842,Ko=35843,$o=36196,Zo=37492,Jo=37496,jo=37808,Qo=37809,tc=37810,ec=37811,nc=37812,ic=37813,sc=37814,rc=37815,ac=37816,oc=37817,cc=37818,lc=37819,uc=37820,hc=37821,fc=36492,dc=36494,pc=36495,mc=36283,gc=36284,vc=36285,_c=36286,Lf=3200,If=3201,Ku=0,Df=1,Li="",Mn="srgb",Fs="srgb-linear",Ra="linear",Ne="srgb",os=7680,cl=519,Uf=512,Nf=513,Ff=514,$u=515,Of=516,kf=517,zf=518,Bf=519,xc=35044,ll="300 es",ni=2e3,Ca=2001;class Bs{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});const i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){const i=this._listeners;return i===void 0?!1:i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){const i=this._listeners;if(i===void 0)return;const s=i[t];if(s!==void 0){const r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){const e=this._listeners;if(e===void 0)return;const i=e[t.type];if(i!==void 0){t.target=this;const s=i.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}}const dn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let ul=1234567;const lr=Math.PI/180,Sr=180/Math.PI;function ii(){const n=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(dn[n&255]+dn[n>>8&255]+dn[n>>16&255]+dn[n>>24&255]+"-"+dn[t&255]+dn[t>>8&255]+"-"+dn[t>>16&15|64]+dn[t>>24&255]+"-"+dn[e&63|128]+dn[e>>8&255]+"-"+dn[e>>16&255]+dn[e>>24&255]+dn[i&255]+dn[i>>8&255]+dn[i>>16&255]+dn[i>>24&255]).toLowerCase()}function xe(n,t,e){return Math.max(t,Math.min(e,n))}function kc(n,t){return(n%t+t)%t}function Hf(n,t,e,i,s){return i+(n-t)*(s-i)/(e-t)}function Vf(n,t,e){return n!==t?(e-n)/(t-n):0}function ur(n,t,e){return(1-e)*n+e*t}function Gf(n,t,e,i){return ur(n,t,1-Math.exp(-e*i))}function Wf(n,t=1){return t-Math.abs(kc(n,t*2)-t)}function qf(n,t,e){return n<=t?0:n>=e?1:(n=(n-t)/(e-t),n*n*(3-2*n))}function Xf(n,t,e){return n<=t?0:n>=e?1:(n=(n-t)/(e-t),n*n*n*(n*(n*6-15)+10))}function Yf(n,t){return n+Math.floor(Math.random()*(t-n+1))}function Kf(n,t){return n+Math.random()*(t-n)}function $f(n){return n*(.5-Math.random())}function Zf(n){n!==void 0&&(ul=n);let t=ul+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function Jf(n){return n*lr}function jf(n){return n*Sr}function Qf(n){return(n&n-1)===0&&n!==0}function td(n){return Math.pow(2,Math.ceil(Math.log(n)/Math.LN2))}function ed(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function nd(n,t,e,i,s){const r=Math.cos,a=Math.sin,o=r(e/2),c=a(e/2),l=r((t+i)/2),h=a((t+i)/2),u=r((t-i)/2),f=a((t-i)/2),d=r((i-t)/2),g=a((i-t)/2);switch(s){case"XYX":n.set(o*h,c*u,c*f,o*l);break;case"YZY":n.set(c*f,o*h,c*u,o*l);break;case"ZXZ":n.set(c*u,c*f,o*h,o*l);break;case"XZX":n.set(o*h,c*g,c*d,o*l);break;case"YXY":n.set(c*d,o*h,c*g,o*l);break;case"ZYZ":n.set(c*g,c*d,o*h,o*l);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Zn(n,t){switch(t.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function Ie(n,t){switch(t.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("Invalid component type.")}}const Qt={DEG2RAD:lr,RAD2DEG:Sr,generateUUID:ii,clamp:xe,euclideanModulo:kc,mapLinear:Hf,inverseLerp:Vf,lerp:ur,damp:Gf,pingpong:Wf,smoothstep:qf,smootherstep:Xf,randInt:Yf,randFloat:Kf,randFloatSpread:$f,seededRandom:Zf,degToRad:Jf,radToDeg:jf,isPowerOfTwo:Qf,ceilPowerOfTwo:td,floorPowerOfTwo:ed,setQuaternionFromProperEuler:nd,normalize:Ie,denormalize:Zn};class mt{constructor(t=0,e=0){mt.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const e=this.x,i=this.y,s=t.elements;return this.x=s[0]*e+s[3]*i+s[6],this.y=s[1]*e+s[4]*i+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=xe(this.x,t.x,e.x),this.y=xe(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=xe(this.x,t,e),this.y=xe(this.y,t,e),this}clampLength(t,e){const i=this.length();return this.divideScalar(i||1).multiplyScalar(xe(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const i=this.dot(t)/e;return Math.acos(xe(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){const i=Math.cos(e),s=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*i-a*s+t.x,this.y=r*s+a*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class Hs{constructor(t=0,e=0,i=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=s}static slerpFlat(t,e,i,s,r,a,o){let c=i[s+0],l=i[s+1],h=i[s+2],u=i[s+3];const f=r[a+0],d=r[a+1],g=r[a+2],_=r[a+3];if(o===0){t[e+0]=c,t[e+1]=l,t[e+2]=h,t[e+3]=u;return}if(o===1){t[e+0]=f,t[e+1]=d,t[e+2]=g,t[e+3]=_;return}if(u!==_||c!==f||l!==d||h!==g){let m=1-o;const p=c*f+l*d+h*g+u*_,b=p>=0?1:-1,M=1-p*p;if(M>Number.EPSILON){const T=Math.sqrt(M),E=Math.atan2(T,p*b);m=Math.sin(m*E)/T,o=Math.sin(o*E)/T}const v=o*b;if(c=c*m+f*v,l=l*m+d*v,h=h*m+g*v,u=u*m+_*v,m===1-o){const T=1/Math.sqrt(c*c+l*l+h*h+u*u);c*=T,l*=T,h*=T,u*=T}}t[e]=c,t[e+1]=l,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,i,s,r,a){const o=i[s],c=i[s+1],l=i[s+2],h=i[s+3],u=r[a],f=r[a+1],d=r[a+2],g=r[a+3];return t[e]=o*g+h*u+c*d-l*f,t[e+1]=c*g+h*f+l*u-o*d,t[e+2]=l*g+h*d+o*f-c*u,t[e+3]=h*g-o*u-c*f-l*d,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,s){return this._x=t,this._y=e,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){const i=t._x,s=t._y,r=t._z,a=t._order,o=Math.cos,c=Math.sin,l=o(i/2),h=o(s/2),u=o(r/2),f=c(i/2),d=c(s/2),g=c(r/2);switch(a){case"XYZ":this._x=f*h*u+l*d*g,this._y=l*d*u-f*h*g,this._z=l*h*g+f*d*u,this._w=l*h*u-f*d*g;break;case"YXZ":this._x=f*h*u+l*d*g,this._y=l*d*u-f*h*g,this._z=l*h*g-f*d*u,this._w=l*h*u+f*d*g;break;case"ZXY":this._x=f*h*u-l*d*g,this._y=l*d*u+f*h*g,this._z=l*h*g+f*d*u,this._w=l*h*u-f*d*g;break;case"ZYX":this._x=f*h*u-l*d*g,this._y=l*d*u+f*h*g,this._z=l*h*g-f*d*u,this._w=l*h*u+f*d*g;break;case"YZX":this._x=f*h*u+l*d*g,this._y=l*d*u+f*h*g,this._z=l*h*g-f*d*u,this._w=l*h*u-f*d*g;break;case"XZY":this._x=f*h*u-l*d*g,this._y=l*d*u-f*h*g,this._z=l*h*g+f*d*u,this._w=l*h*u+f*d*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){const i=e/2,s=Math.sin(i);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){const e=t.elements,i=e[0],s=e[4],r=e[8],a=e[1],o=e[5],c=e[9],l=e[2],h=e[6],u=e[10],f=i+o+u;if(f>0){const d=.5/Math.sqrt(f+1);this._w=.25/d,this._x=(h-c)*d,this._y=(r-l)*d,this._z=(a-s)*d}else if(i>o&&i>u){const d=2*Math.sqrt(1+i-o-u);this._w=(h-c)/d,this._x=.25*d,this._y=(s+a)/d,this._z=(r+l)/d}else if(o>u){const d=2*Math.sqrt(1+o-i-u);this._w=(r-l)/d,this._x=(s+a)/d,this._y=.25*d,this._z=(c+h)/d}else{const d=2*Math.sqrt(1+u-i-o);this._w=(a-s)/d,this._x=(r+l)/d,this._y=(c+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<1e-8?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(xe(this.dot(t),-1,1)))}rotateTowards(t,e){const i=this.angleTo(t);if(i===0)return this;const s=Math.min(1,e/i);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){const i=t._x,s=t._y,r=t._z,a=t._w,o=e._x,c=e._y,l=e._z,h=e._w;return this._x=i*h+a*o+s*l-r*c,this._y=s*h+a*c+r*o-i*l,this._z=r*h+a*l+i*c-s*o,this._w=a*h-i*o-s*c-r*l,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);const i=this._x,s=this._y,r=this._z,a=this._w;let o=a*t._w+i*t._x+s*t._y+r*t._z;if(o<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,o=-o):this.copy(t),o>=1)return this._w=a,this._x=i,this._y=s,this._z=r,this;const c=1-o*o;if(c<=Number.EPSILON){const d=1-e;return this._w=d*a+e*this._w,this._x=d*i+e*this._x,this._y=d*s+e*this._y,this._z=d*r+e*this._z,this.normalize(),this}const l=Math.sqrt(c),h=Math.atan2(l,o),u=Math.sin((1-e)*h)/l,f=Math.sin(e*h)/l;return this._w=a*u+this._w*f,this._x=i*u+this._x*f,this._y=s*u+this._y*f,this._z=r*u+this._z*f,this._onChangeCallback(),this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){const t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class L{constructor(t=0,e=0,i=0){L.prototype.isVector3=!0,this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(hl.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(hl.setFromAxisAngle(t,e))}applyMatrix3(t){const e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*i+r[6]*s,this.y=r[1]*e+r[4]*i+r[7]*s,this.z=r[2]*e+r[5]*i+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const e=this.x,i=this.y,s=this.z,r=t.elements,a=1/(r[3]*e+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*i+r[8]*s+r[12])*a,this.y=(r[1]*e+r[5]*i+r[9]*s+r[13])*a,this.z=(r[2]*e+r[6]*i+r[10]*s+r[14])*a,this}applyQuaternion(t){const e=this.x,i=this.y,s=this.z,r=t.x,a=t.y,o=t.z,c=t.w,l=2*(a*s-o*i),h=2*(o*e-r*s),u=2*(r*i-a*e);return this.x=e+c*l+a*u-o*h,this.y=i+c*h+o*l-r*u,this.z=s+c*u+r*h-a*l,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*i+r[8]*s,this.y=r[1]*e+r[5]*i+r[9]*s,this.z=r[2]*e+r[6]*i+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=xe(this.x,t.x,e.x),this.y=xe(this.y,t.y,e.y),this.z=xe(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=xe(this.x,t,e),this.y=xe(this.y,t,e),this.z=xe(this.z,t,e),this}clampLength(t,e){const i=this.length();return this.divideScalar(i||1).multiplyScalar(xe(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){const i=t.x,s=t.y,r=t.z,a=e.x,o=e.y,c=e.z;return this.x=s*c-r*o,this.y=r*a-i*c,this.z=i*o-s*a,this}projectOnVector(t){const e=t.lengthSq();if(e===0)return this.set(0,0,0);const i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return $a.copy(this).projectOnVector(t),this.sub($a)}reflect(t){return this.sub($a.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const i=this.dot(t)/e;return Math.acos(xe(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,i=this.y-t.y,s=this.z-t.z;return e*e+i*i+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){const s=Math.sin(e)*t;return this.x=s*Math.sin(i),this.y=Math.cos(e)*t,this.z=s*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){const e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,e=Math.random()*2-1,i=Math.sqrt(1-e*e);return this.x=i*Math.cos(t),this.y=e,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const $a=new L,hl=new Hs;class me{constructor(t,e,i,s,r,a,o,c,l){me.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,a,o,c,l)}set(t,e,i,s,r,a,o,c,l){const h=this.elements;return h[0]=t,h[1]=s,h[2]=o,h[3]=e,h[4]=r,h[5]=c,h[6]=i,h[7]=a,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const i=t.elements,s=e.elements,r=this.elements,a=i[0],o=i[3],c=i[6],l=i[1],h=i[4],u=i[7],f=i[2],d=i[5],g=i[8],_=s[0],m=s[3],p=s[6],b=s[1],M=s[4],v=s[7],T=s[2],E=s[5],R=s[8];return r[0]=a*_+o*b+c*T,r[3]=a*m+o*M+c*E,r[6]=a*p+o*v+c*R,r[1]=l*_+h*b+u*T,r[4]=l*m+h*M+u*E,r[7]=l*p+h*v+u*R,r[2]=f*_+d*b+g*T,r[5]=f*m+d*M+g*E,r[8]=f*p+d*v+g*R,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){const t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],a=t[4],o=t[5],c=t[6],l=t[7],h=t[8];return e*a*h-e*o*l-i*r*h+i*o*c+s*r*l-s*a*c}invert(){const t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],a=t[4],o=t[5],c=t[6],l=t[7],h=t[8],u=h*a-o*l,f=o*c-h*r,d=l*r-a*c,g=e*u+i*f+s*d;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);const _=1/g;return t[0]=u*_,t[1]=(s*l-h*i)*_,t[2]=(o*i-s*a)*_,t[3]=f*_,t[4]=(h*e-s*c)*_,t[5]=(s*r-o*e)*_,t[6]=d*_,t[7]=(i*c-l*e)*_,t[8]=(a*e-i*r)*_,this}transpose(){let t;const e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,s,r,a,o){const c=Math.cos(r),l=Math.sin(r);return this.set(i*c,i*l,-i*(c*a+l*o)+a+t,-s*l,s*c,-s*(-l*a+c*o)+o+e,0,0,1),this}scale(t,e){return this.premultiply(Za.makeScale(t,e)),this}rotate(t){return this.premultiply(Za.makeRotation(-t)),this}translate(t,e){return this.premultiply(Za.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){const e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){const e=this.elements,i=t.elements;for(let s=0;s<9;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){const i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}}const Za=new me;function Zu(n){for(let t=n.length-1;t>=0;--t)if(n[t]>=65535)return!0;return!1}function Pa(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function id(){const n=Pa("canvas");return n.style.display="block",n}const fl={};function br(n){n in fl||(fl[n]=!0,console.warn(n))}function sd(n,t,e){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(t,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:i()}}setTimeout(r,e)})}const dl=new me().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),pl=new me().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function rd(){const n={enabled:!0,workingColorSpace:Fs,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===Ne&&(s.r=yi(s.r),s.g=yi(s.g),s.b=yi(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===Ne&&(s.r=Ls(s.r),s.g=Ls(s.g),s.b=Ls(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Li?Ra:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[a].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,r){return br("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),n.workingToColorSpace(s,r)},toWorkingColorSpace:function(s,r){return br("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),n.colorSpaceToWorking(s,r)}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[Fs]:{primaries:t,whitePoint:i,transfer:Ra,toXYZ:dl,fromXYZ:pl,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Mn},outputColorSpaceConfig:{drawingBufferColorSpace:Mn}},[Mn]:{primaries:t,whitePoint:i,transfer:Ne,toXYZ:dl,fromXYZ:pl,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Mn}}}),n}const Re=rd();function yi(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function Ls(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}let cs;class ad{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let i;if(t instanceof HTMLCanvasElement)i=t;else{cs===void 0&&(cs=Pa("canvas")),cs.width=t.width,cs.height=t.height;const s=cs.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),i=cs}return i.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const e=Pa("canvas");e.width=t.width,e.height=t.height;const i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);const s=i.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=yi(r[a]/255)*255;return i.putImageData(s,0,0),e}else if(t.data){const e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(yi(e[i]/255)*255):e[i]=yi(e[i]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let od=0;class zc{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:od++}),this.uuid=ii(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){const e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):e instanceof VideoFrame?t.set(e.displayHeight,e.displayWidth,0):e!==null?t.set(e.width,e.height,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(Ja(s[a].image)):r.push(Ja(s[a]))}else r=Ja(s);i.url=r}return e||(t.images[this.uuid]=i),i}}function Ja(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?ad.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let cd=0;const ja=new L;class gn extends Bs{constructor(t=gn.DEFAULT_IMAGE,e=gn.DEFAULT_MAPPING,i=$i,s=$i,r=Gn,a=Zi,o=Wn,c=ai,l=gn.DEFAULT_ANISOTROPY,h=Li){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:cd++}),this.uuid=ii(),this.name="",this.source=new zc(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=l,this.format=o,this.internalFormat=null,this.type=c,this.offset=new mt(0,0),this.repeat=new mt(1,1),this.center=new mt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new me,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(ja).x}get height(){return this.source.getSize(ja).y}get depth(){return this.source.getSize(ja).z}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(const e in t){const i=t[e];if(i===void 0){console.warn(`THREE.Texture.setValues(): parameter '${e}' has value of undefined.`);continue}const s=this[e];if(s===void 0){console.warn(`THREE.Texture.setValues(): property '${e}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[e]=i}}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Bu)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case vr:t.x=t.x-Math.floor(t.x);break;case $i:t.x=t.x<0?0:1;break;case Wo:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case vr:t.y=t.y-Math.floor(t.y);break;case $i:t.y=t.y<0?0:1;break;case Wo:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}}gn.DEFAULT_IMAGE=null;gn.DEFAULT_MAPPING=Bu;gn.DEFAULT_ANISOTROPY=1;class Fe{constructor(t=0,e=0,i=0,s=1){Fe.prototype.isVector4=!0,this.x=t,this.y=e,this.z=i,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,s){return this.x=t,this.y=e,this.z=i,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const e=this.x,i=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*i+a[8]*s+a[12]*r,this.y=a[1]*e+a[5]*i+a[9]*s+a[13]*r,this.z=a[2]*e+a[6]*i+a[10]*s+a[14]*r,this.w=a[3]*e+a[7]*i+a[11]*s+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);const e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,i,s,r;const c=t.elements,l=c[0],h=c[4],u=c[8],f=c[1],d=c[5],g=c[9],_=c[2],m=c[6],p=c[10];if(Math.abs(h-f)<.01&&Math.abs(u-_)<.01&&Math.abs(g-m)<.01){if(Math.abs(h+f)<.1&&Math.abs(u+_)<.1&&Math.abs(g+m)<.1&&Math.abs(l+d+p-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;const M=(l+1)/2,v=(d+1)/2,T=(p+1)/2,E=(h+f)/4,R=(u+_)/4,C=(g+m)/4;return M>v&&M>T?M<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(M),s=E/i,r=R/i):v>T?v<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(v),i=E/s,r=C/s):T<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(T),i=R/r,s=C/r),this.set(i,s,r,e),this}let b=Math.sqrt((m-g)*(m-g)+(u-_)*(u-_)+(f-h)*(f-h));return Math.abs(b)<.001&&(b=1),this.x=(m-g)/b,this.y=(u-_)/b,this.z=(f-h)/b,this.w=Math.acos((l+d+p-1)/2),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=xe(this.x,t.x,e.x),this.y=xe(this.y,t.y,e.y),this.z=xe(this.z,t.z,e.z),this.w=xe(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=xe(this.x,t,e),this.y=xe(this.y,t,e),this.z=xe(this.z,t,e),this.w=xe(this.w,t,e),this}clampLength(t,e){const i=this.length();return this.divideScalar(i||1).multiplyScalar(xe(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class ld extends Bs{constructor(t=1,e=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Gn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},i),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=i.depth,this.scissor=new Fe(0,0,t,e),this.scissorTest=!1,this.viewport=new Fe(0,0,t,e);const s={width:t,height:e,depth:i.depth},r=new gn(s);this.textures=[];const a=i.count;for(let o=0;o<a;o++)this.textures[o]=r.clone(),this.textures[o].isRenderTargetTexture=!0,this.textures[o].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview}_setTextureOptions(t={}){const e={minFilter:Gn,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),t!==null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,i=1){if(this.width!==t||this.height!==e||this.depth!==i){this.width=t,this.height=e,this.depth=i;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=i,this.textures[s].isArrayTexture=this.textures[s].image.depth>1;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,i=t.textures.length;e<i;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;const s=Object.assign({},t.textures[e].image);this.textures[e].source=new zc(s)}return this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class es extends ld{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}}class Ju extends gn{constructor(t=null,e=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=bn,this.minFilter=bn,this.wrapR=$i,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class ud extends gn{constructor(t=null,e=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=bn,this.minFilter=bn,this.wrapR=$i,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class is{constructor(t=new L(1/0,1/0,1/0),e=new L(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(Xn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(Xn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){const i=Xn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);const i=t.geometry;if(i!==void 0){const r=i.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,Xn):Xn.fromBufferAttribute(r,a),Xn.applyMatrix4(t.matrixWorld),this.expandByPoint(Xn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Br.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Br.copy(i.boundingBox)),Br.applyMatrix4(t.matrixWorld),this.union(Br)}const s=t.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Xn),Xn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Ks),Hr.subVectors(this.max,Ks),ls.subVectors(t.a,Ks),us.subVectors(t.b,Ks),hs.subVectors(t.c,Ks),wi.subVectors(us,ls),Ei.subVectors(hs,us),zi.subVectors(ls,hs);let e=[0,-wi.z,wi.y,0,-Ei.z,Ei.y,0,-zi.z,zi.y,wi.z,0,-wi.x,Ei.z,0,-Ei.x,zi.z,0,-zi.x,-wi.y,wi.x,0,-Ei.y,Ei.x,0,-zi.y,zi.x,0];return!Qa(e,ls,us,hs,Hr)||(e=[1,0,0,0,1,0,0,0,1],!Qa(e,ls,us,hs,Hr))?!1:(Vr.crossVectors(wi,Ei),e=[Vr.x,Vr.y,Vr.z],Qa(e,ls,us,hs,Hr))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Xn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Xn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(hi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),hi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),hi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),hi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),hi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),hi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),hi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),hi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(hi),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}}const hi=[new L,new L,new L,new L,new L,new L,new L,new L],Xn=new L,Br=new is,ls=new L,us=new L,hs=new L,wi=new L,Ei=new L,zi=new L,Ks=new L,Hr=new L,Vr=new L,Bi=new L;function Qa(n,t,e,i,s){for(let r=0,a=n.length-3;r<=a;r+=3){Bi.fromArray(n,r);const o=s.x*Math.abs(Bi.x)+s.y*Math.abs(Bi.y)+s.z*Math.abs(Bi.z),c=t.dot(Bi),l=e.dot(Bi),h=i.dot(Bi);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>o)return!1}return!0}const hd=new is,$s=new L,to=new L;class Vs{constructor(t=new L,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){const i=this.center;e!==void 0?i.copy(e):hd.setFromPoints(t).getCenter(i);let s=0;for(let r=0,a=t.length;r<a;r++)s=Math.max(s,i.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){const e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){const i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;$s.subVectors(t,this.center);const e=$s.lengthSq();if(e>this.radius*this.radius){const i=Math.sqrt(e),s=(i-this.radius)*.5;this.center.addScaledVector($s,s/i),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(to.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint($s.copy(t.center).add(to)),this.expandByPoint($s.copy(t.center).sub(to))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}}const fi=new L,eo=new L,Gr=new L,Ti=new L,no=new L,Wr=new L,io=new L;class ju{constructor(t=new L,e=new L(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,fi)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);const i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const e=fi.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(fi.copy(this.origin).addScaledVector(this.direction,e),fi.distanceToSquared(t))}distanceSqToSegment(t,e,i,s){eo.copy(t).add(e).multiplyScalar(.5),Gr.copy(e).sub(t).normalize(),Ti.copy(this.origin).sub(eo);const r=t.distanceTo(e)*.5,a=-this.direction.dot(Gr),o=Ti.dot(this.direction),c=-Ti.dot(Gr),l=Ti.lengthSq(),h=Math.abs(1-a*a);let u,f,d,g;if(h>0)if(u=a*c-o,f=a*o-c,g=r*h,u>=0)if(f>=-g)if(f<=g){const _=1/h;u*=_,f*=_,d=u*(u+a*f+2*o)+f*(a*u+f+2*c)+l}else f=r,u=Math.max(0,-(a*f+o)),d=-u*u+f*(f+2*c)+l;else f=-r,u=Math.max(0,-(a*f+o)),d=-u*u+f*(f+2*c)+l;else f<=-g?(u=Math.max(0,-(-a*r+o)),f=u>0?-r:Math.min(Math.max(-r,-c),r),d=-u*u+f*(f+2*c)+l):f<=g?(u=0,f=Math.min(Math.max(-r,-c),r),d=f*(f+2*c)+l):(u=Math.max(0,-(a*r+o)),f=u>0?r:Math.min(Math.max(-r,-c),r),d=-u*u+f*(f+2*c)+l);else f=a>0?-r:r,u=Math.max(0,-(a*f+o)),d=-u*u+f*(f+2*c)+l;return i&&i.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(eo).addScaledVector(Gr,f),d}intersectSphere(t,e){fi.subVectors(t.center,this.origin);const i=fi.dot(this.direction),s=fi.dot(fi)-i*i,r=t.radius*t.radius;if(s>r)return null;const a=Math.sqrt(r-s),o=i-a,c=i+a;return c<0?null:o<0?this.at(c,e):this.at(o,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;const i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){const i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){const e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,s,r,a,o,c;const l=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,f=this.origin;return l>=0?(i=(t.min.x-f.x)*l,s=(t.max.x-f.x)*l):(i=(t.max.x-f.x)*l,s=(t.min.x-f.x)*l),h>=0?(r=(t.min.y-f.y)*h,a=(t.max.y-f.y)*h):(r=(t.max.y-f.y)*h,a=(t.min.y-f.y)*h),i>a||r>s||((r>i||isNaN(i))&&(i=r),(a<s||isNaN(s))&&(s=a),u>=0?(o=(t.min.z-f.z)*u,c=(t.max.z-f.z)*u):(o=(t.max.z-f.z)*u,c=(t.min.z-f.z)*u),i>c||o>s)||((o>i||i!==i)&&(i=o),(c<s||s!==s)&&(s=c),s<0)?null:this.at(i>=0?i:s,e)}intersectsBox(t){return this.intersectBox(t,fi)!==null}intersectTriangle(t,e,i,s,r){no.subVectors(e,t),Wr.subVectors(i,t),io.crossVectors(no,Wr);let a=this.direction.dot(io),o;if(a>0){if(s)return null;o=1}else if(a<0)o=-1,a=-a;else return null;Ti.subVectors(this.origin,t);const c=o*this.direction.dot(Wr.crossVectors(Ti,Wr));if(c<0)return null;const l=o*this.direction.dot(no.cross(Ti));if(l<0||c+l>a)return null;const h=-o*Ti.dot(io);return h<0?null:this.at(h/a,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class De{constructor(t,e,i,s,r,a,o,c,l,h,u,f,d,g,_,m){De.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,a,o,c,l,h,u,f,d,g,_,m)}set(t,e,i,s,r,a,o,c,l,h,u,f,d,g,_,m){const p=this.elements;return p[0]=t,p[4]=e,p[8]=i,p[12]=s,p[1]=r,p[5]=a,p[9]=o,p[13]=c,p[2]=l,p[6]=h,p[10]=u,p[14]=f,p[3]=d,p[7]=g,p[11]=_,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new De().fromArray(this.elements)}copy(t){const e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){const e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){const e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){const e=this.elements,i=t.elements,s=1/fs.setFromMatrixColumn(t,0).length(),r=1/fs.setFromMatrixColumn(t,1).length(),a=1/fs.setFromMatrixColumn(t,2).length();return e[0]=i[0]*s,e[1]=i[1]*s,e[2]=i[2]*s,e[3]=0,e[4]=i[4]*r,e[5]=i[5]*r,e[6]=i[6]*r,e[7]=0,e[8]=i[8]*a,e[9]=i[9]*a,e[10]=i[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){const e=this.elements,i=t.x,s=t.y,r=t.z,a=Math.cos(i),o=Math.sin(i),c=Math.cos(s),l=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){const f=a*h,d=a*u,g=o*h,_=o*u;e[0]=c*h,e[4]=-c*u,e[8]=l,e[1]=d+g*l,e[5]=f-_*l,e[9]=-o*c,e[2]=_-f*l,e[6]=g+d*l,e[10]=a*c}else if(t.order==="YXZ"){const f=c*h,d=c*u,g=l*h,_=l*u;e[0]=f+_*o,e[4]=g*o-d,e[8]=a*l,e[1]=a*u,e[5]=a*h,e[9]=-o,e[2]=d*o-g,e[6]=_+f*o,e[10]=a*c}else if(t.order==="ZXY"){const f=c*h,d=c*u,g=l*h,_=l*u;e[0]=f-_*o,e[4]=-a*u,e[8]=g+d*o,e[1]=d+g*o,e[5]=a*h,e[9]=_-f*o,e[2]=-a*l,e[6]=o,e[10]=a*c}else if(t.order==="ZYX"){const f=a*h,d=a*u,g=o*h,_=o*u;e[0]=c*h,e[4]=g*l-d,e[8]=f*l+_,e[1]=c*u,e[5]=_*l+f,e[9]=d*l-g,e[2]=-l,e[6]=o*c,e[10]=a*c}else if(t.order==="YZX"){const f=a*c,d=a*l,g=o*c,_=o*l;e[0]=c*h,e[4]=_-f*u,e[8]=g*u+d,e[1]=u,e[5]=a*h,e[9]=-o*h,e[2]=-l*h,e[6]=d*u+g,e[10]=f-_*u}else if(t.order==="XZY"){const f=a*c,d=a*l,g=o*c,_=o*l;e[0]=c*h,e[4]=-u,e[8]=l*h,e[1]=f*u+_,e[5]=a*h,e[9]=d*u-g,e[2]=g*u-d,e[6]=o*h,e[10]=_*u+f}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(fd,t,dd)}lookAt(t,e,i){const s=this.elements;return Cn.subVectors(t,e),Cn.lengthSq()===0&&(Cn.z=1),Cn.normalize(),Ai.crossVectors(i,Cn),Ai.lengthSq()===0&&(Math.abs(i.z)===1?Cn.x+=1e-4:Cn.z+=1e-4,Cn.normalize(),Ai.crossVectors(i,Cn)),Ai.normalize(),qr.crossVectors(Cn,Ai),s[0]=Ai.x,s[4]=qr.x,s[8]=Cn.x,s[1]=Ai.y,s[5]=qr.y,s[9]=Cn.y,s[2]=Ai.z,s[6]=qr.z,s[10]=Cn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const i=t.elements,s=e.elements,r=this.elements,a=i[0],o=i[4],c=i[8],l=i[12],h=i[1],u=i[5],f=i[9],d=i[13],g=i[2],_=i[6],m=i[10],p=i[14],b=i[3],M=i[7],v=i[11],T=i[15],E=s[0],R=s[4],C=s[8],S=s[12],y=s[1],P=s[5],U=s[9],V=s[13],J=s[2],K=s[6],N=s[10],F=s[14],W=s[3],_t=s[7],St=s[11],xt=s[15];return r[0]=a*E+o*y+c*J+l*W,r[4]=a*R+o*P+c*K+l*_t,r[8]=a*C+o*U+c*N+l*St,r[12]=a*S+o*V+c*F+l*xt,r[1]=h*E+u*y+f*J+d*W,r[5]=h*R+u*P+f*K+d*_t,r[9]=h*C+u*U+f*N+d*St,r[13]=h*S+u*V+f*F+d*xt,r[2]=g*E+_*y+m*J+p*W,r[6]=g*R+_*P+m*K+p*_t,r[10]=g*C+_*U+m*N+p*St,r[14]=g*S+_*V+m*F+p*xt,r[3]=b*E+M*y+v*J+T*W,r[7]=b*R+M*P+v*K+T*_t,r[11]=b*C+M*U+v*N+T*St,r[15]=b*S+M*V+v*F+T*xt,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){const t=this.elements,e=t[0],i=t[4],s=t[8],r=t[12],a=t[1],o=t[5],c=t[9],l=t[13],h=t[2],u=t[6],f=t[10],d=t[14],g=t[3],_=t[7],m=t[11],p=t[15];return g*(+r*c*u-s*l*u-r*o*f+i*l*f+s*o*d-i*c*d)+_*(+e*c*d-e*l*f+r*a*f-s*a*d+s*l*h-r*c*h)+m*(+e*l*u-e*o*d-r*a*u+i*a*d+r*o*h-i*l*h)+p*(-s*o*h-e*c*u+e*o*f+s*a*u-i*a*f+i*c*h)}transpose(){const t=this.elements;let e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){const s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=i),this}invert(){const t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],a=t[4],o=t[5],c=t[6],l=t[7],h=t[8],u=t[9],f=t[10],d=t[11],g=t[12],_=t[13],m=t[14],p=t[15],b=u*m*l-_*f*l+_*c*d-o*m*d-u*c*p+o*f*p,M=g*f*l-h*m*l-g*c*d+a*m*d+h*c*p-a*f*p,v=h*_*l-g*u*l+g*o*d-a*_*d-h*o*p+a*u*p,T=g*u*c-h*_*c-g*o*f+a*_*f+h*o*m-a*u*m,E=e*b+i*M+s*v+r*T;if(E===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const R=1/E;return t[0]=b*R,t[1]=(_*f*r-u*m*r-_*s*d+i*m*d+u*s*p-i*f*p)*R,t[2]=(o*m*r-_*c*r+_*s*l-i*m*l-o*s*p+i*c*p)*R,t[3]=(u*c*r-o*f*r-u*s*l+i*f*l+o*s*d-i*c*d)*R,t[4]=M*R,t[5]=(h*m*r-g*f*r+g*s*d-e*m*d-h*s*p+e*f*p)*R,t[6]=(g*c*r-a*m*r-g*s*l+e*m*l+a*s*p-e*c*p)*R,t[7]=(a*f*r-h*c*r+h*s*l-e*f*l-a*s*d+e*c*d)*R,t[8]=v*R,t[9]=(g*u*r-h*_*r-g*i*d+e*_*d+h*i*p-e*u*p)*R,t[10]=(a*_*r-g*o*r+g*i*l-e*_*l-a*i*p+e*o*p)*R,t[11]=(h*o*r-a*u*r-h*i*l+e*u*l+a*i*d-e*o*d)*R,t[12]=T*R,t[13]=(h*_*s-g*u*s+g*i*f-e*_*f-h*i*m+e*u*m)*R,t[14]=(g*o*s-a*_*s-g*i*c+e*_*c+a*i*m-e*o*m)*R,t[15]=(a*u*s-h*o*s+h*i*c-e*u*c-a*i*f+e*o*f)*R,this}scale(t){const e=this.elements,i=t.x,s=t.y,r=t.z;return e[0]*=i,e[4]*=s,e[8]*=r,e[1]*=i,e[5]*=s,e[9]*=r,e[2]*=i,e[6]*=s,e[10]*=r,e[3]*=i,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){const t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,s))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){const e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){const e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){const e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){const i=Math.cos(e),s=Math.sin(e),r=1-i,a=t.x,o=t.y,c=t.z,l=r*a,h=r*o;return this.set(l*a+i,l*o-s*c,l*c+s*o,0,l*o+s*c,h*o+i,h*c-s*a,0,l*c-s*o,h*c+s*a,r*c*c+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,s,r,a){return this.set(1,i,r,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,i){const s=this.elements,r=e._x,a=e._y,o=e._z,c=e._w,l=r+r,h=a+a,u=o+o,f=r*l,d=r*h,g=r*u,_=a*h,m=a*u,p=o*u,b=c*l,M=c*h,v=c*u,T=i.x,E=i.y,R=i.z;return s[0]=(1-(_+p))*T,s[1]=(d+v)*T,s[2]=(g-M)*T,s[3]=0,s[4]=(d-v)*E,s[5]=(1-(f+p))*E,s[6]=(m+b)*E,s[7]=0,s[8]=(g+M)*R,s[9]=(m-b)*R,s[10]=(1-(f+_))*R,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,i){const s=this.elements;let r=fs.set(s[0],s[1],s[2]).length();const a=fs.set(s[4],s[5],s[6]).length(),o=fs.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],Yn.copy(this);const l=1/r,h=1/a,u=1/o;return Yn.elements[0]*=l,Yn.elements[1]*=l,Yn.elements[2]*=l,Yn.elements[4]*=h,Yn.elements[5]*=h,Yn.elements[6]*=h,Yn.elements[8]*=u,Yn.elements[9]*=u,Yn.elements[10]*=u,e.setFromRotationMatrix(Yn),i.x=r,i.y=a,i.z=o,this}makePerspective(t,e,i,s,r,a,o=ni,c=!1){const l=this.elements,h=2*r/(e-t),u=2*r/(i-s),f=(e+t)/(e-t),d=(i+s)/(i-s);let g,_;if(c)g=r/(a-r),_=a*r/(a-r);else if(o===ni)g=-(a+r)/(a-r),_=-2*a*r/(a-r);else if(o===Ca)g=-a/(a-r),_=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=h,l[4]=0,l[8]=f,l[12]=0,l[1]=0,l[5]=u,l[9]=d,l[13]=0,l[2]=0,l[6]=0,l[10]=g,l[14]=_,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,i,s,r,a,o=ni,c=!1){const l=this.elements,h=2/(e-t),u=2/(i-s),f=-(e+t)/(e-t),d=-(i+s)/(i-s);let g,_;if(c)g=1/(a-r),_=a/(a-r);else if(o===ni)g=-2/(a-r),_=-(a+r)/(a-r);else if(o===Ca)g=-1/(a-r),_=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=h,l[4]=0,l[8]=0,l[12]=f,l[1]=0,l[5]=u,l[9]=0,l[13]=d,l[2]=0,l[6]=0,l[10]=g,l[14]=_,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){const e=this.elements,i=t.elements;for(let s=0;s<16;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){const i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}}const fs=new L,Yn=new De,fd=new L(0,0,0),dd=new L(1,1,1),Ai=new L,qr=new L,Cn=new L,ml=new De,gl=new Hs;class oi{constructor(t=0,e=0,i=0,s=oi.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,s=this._order){return this._x=t,this._y=e,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){const s=t.elements,r=s[0],a=s[4],o=s[8],c=s[1],l=s[5],h=s[9],u=s[2],f=s[6],d=s[10];switch(e){case"XYZ":this._y=Math.asin(xe(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(f,l),this._z=0);break;case"YXZ":this._x=Math.asin(-xe(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,d),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(xe(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-u,d),this._z=Math.atan2(-a,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-xe(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(f,d),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-a,l));break;case"YZX":this._z=Math.asin(xe(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(o,d));break;case"XZY":this._z=Math.asin(-xe(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(f,l),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,d),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return ml.makeRotationFromQuaternion(t),this.setFromRotationMatrix(ml,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return gl.setFromEuler(this),this.setFromQuaternion(gl,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}oi.DEFAULT_ORDER="XYZ";class Qu{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let pd=0;const vl=new L,ds=new Hs,di=new De,Xr=new L,Zs=new L,md=new L,gd=new Hs,_l=new L(1,0,0),xl=new L(0,1,0),yl=new L(0,0,1),Ml={type:"added"},vd={type:"removed"},ps={type:"childadded",child:null},so={type:"childremoved",child:null};class Je extends Bs{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:pd++}),this.uuid=ii(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Je.DEFAULT_UP.clone();const t=new L,e=new oi,i=new Hs,s=new L(1,1,1);function r(){i.setFromEuler(e,!1)}function a(){e.setFromQuaternion(i,void 0,!1)}e._onChange(r),i._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new De},normalMatrix:{value:new me}}),this.matrix=new De,this.matrixWorld=new De,this.matrixAutoUpdate=Je.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Je.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Qu,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return ds.setFromAxisAngle(t,e),this.quaternion.multiply(ds),this}rotateOnWorldAxis(t,e){return ds.setFromAxisAngle(t,e),this.quaternion.premultiply(ds),this}rotateX(t){return this.rotateOnAxis(_l,t)}rotateY(t){return this.rotateOnAxis(xl,t)}rotateZ(t){return this.rotateOnAxis(yl,t)}translateOnAxis(t,e){return vl.copy(t).applyQuaternion(this.quaternion),this.position.add(vl.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(_l,t)}translateY(t){return this.translateOnAxis(xl,t)}translateZ(t){return this.translateOnAxis(yl,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(di.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?Xr.copy(t):Xr.set(t,e,i);const s=this.parent;this.updateWorldMatrix(!0,!1),Zs.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?di.lookAt(Zs,Xr,this.up):di.lookAt(Xr,Zs,this.up),this.quaternion.setFromRotationMatrix(di),s&&(di.extractRotation(s.matrixWorld),ds.setFromRotationMatrix(di),this.quaternion.premultiply(ds.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Ml),ps.child=t,this.dispatchEvent(ps),ps.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}const e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(vd),so.child=t,this.dispatchEvent(so),so.child=null),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),di.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),di.multiply(t.parent.matrixWorld)),t.applyMatrix4(di),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Ml),ps.child=t,this.dispatchEvent(ps),ps.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,s=this.children.length;i<s;i++){const a=this.children[i].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);const s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Zs,t,md),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Zs,gd,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);const e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverseVisible(t)}traverseAncestors(t){const e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);const e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].updateMatrixWorld(t)}updateWorldMatrix(t,e){const i=this.parent;if(t===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){const s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(t){const e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,c){return o[c.uuid]===void 0&&(o[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);const o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){const c=o.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){const u=c[l];r(t.shapes,u)}else r(t.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const o=[];for(let c=0,l=this.material.length;c<l;c++)o.push(r(t.materials,this.material[c]));s.material=o}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){const c=this.animations[o];s.animations.push(r(t.animations,c))}}if(e){const o=a(t.geometries),c=a(t.materials),l=a(t.textures),h=a(t.images),u=a(t.shapes),f=a(t.skeletons),d=a(t.animations),g=a(t.nodes);o.length>0&&(i.geometries=o),c.length>0&&(i.materials=c),l.length>0&&(i.textures=l),h.length>0&&(i.images=h),u.length>0&&(i.shapes=u),f.length>0&&(i.skeletons=f),d.length>0&&(i.animations=d),g.length>0&&(i.nodes=g)}return i.object=s,i;function a(o){const c=[];for(const l in o){const h=o[l];delete h.metadata,c.push(h)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){const s=t.children[i];this.add(s.clone())}return this}}Je.DEFAULT_UP=new L(0,1,0);Je.DEFAULT_MATRIX_AUTO_UPDATE=!0;Je.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const Kn=new L,pi=new L,ro=new L,mi=new L,ms=new L,gs=new L,Sl=new L,ao=new L,oo=new L,co=new L,lo=new Fe,uo=new Fe,ho=new Fe;class Hn{constructor(t=new L,e=new L,i=new L){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,s){s.subVectors(i,e),Kn.subVectors(t,e),s.cross(Kn);const r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,i,s,r){Kn.subVectors(s,e),pi.subVectors(i,e),ro.subVectors(t,e);const a=Kn.dot(Kn),o=Kn.dot(pi),c=Kn.dot(ro),l=pi.dot(pi),h=pi.dot(ro),u=a*l-o*o;if(u===0)return r.set(0,0,0),null;const f=1/u,d=(l*c-o*h)*f,g=(a*h-o*c)*f;return r.set(1-d-g,g,d)}static containsPoint(t,e,i,s){return this.getBarycoord(t,e,i,s,mi)===null?!1:mi.x>=0&&mi.y>=0&&mi.x+mi.y<=1}static getInterpolation(t,e,i,s,r,a,o,c){return this.getBarycoord(t,e,i,s,mi)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,mi.x),c.addScaledVector(a,mi.y),c.addScaledVector(o,mi.z),c)}static getInterpolatedAttribute(t,e,i,s,r,a){return lo.setScalar(0),uo.setScalar(0),ho.setScalar(0),lo.fromBufferAttribute(t,e),uo.fromBufferAttribute(t,i),ho.fromBufferAttribute(t,s),a.setScalar(0),a.addScaledVector(lo,r.x),a.addScaledVector(uo,r.y),a.addScaledVector(ho,r.z),a}static isFrontFacing(t,e,i,s){return Kn.subVectors(i,e),pi.subVectors(t,e),Kn.cross(pi).dot(s)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,s){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,i,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Kn.subVectors(this.c,this.b),pi.subVectors(this.a,this.b),Kn.cross(pi).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return Hn.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return Hn.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,i,s,r){return Hn.getInterpolation(t,this.a,this.b,this.c,e,i,s,r)}containsPoint(t){return Hn.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return Hn.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){const i=this.a,s=this.b,r=this.c;let a,o;ms.subVectors(s,i),gs.subVectors(r,i),ao.subVectors(t,i);const c=ms.dot(ao),l=gs.dot(ao);if(c<=0&&l<=0)return e.copy(i);oo.subVectors(t,s);const h=ms.dot(oo),u=gs.dot(oo);if(h>=0&&u<=h)return e.copy(s);const f=c*u-h*l;if(f<=0&&c>=0&&h<=0)return a=c/(c-h),e.copy(i).addScaledVector(ms,a);co.subVectors(t,r);const d=ms.dot(co),g=gs.dot(co);if(g>=0&&d<=g)return e.copy(r);const _=d*l-c*g;if(_<=0&&l>=0&&g<=0)return o=l/(l-g),e.copy(i).addScaledVector(gs,o);const m=h*g-d*u;if(m<=0&&u-h>=0&&d-g>=0)return Sl.subVectors(r,s),o=(u-h)/(u-h+(d-g)),e.copy(s).addScaledVector(Sl,o);const p=1/(m+_+f);return a=_*p,o=f*p,e.copy(i).addScaledVector(ms,a).addScaledVector(gs,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}const th={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Ri={h:0,s:0,l:0},Yr={h:0,s:0,l:0};function fo(n,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?n+(t-n)*6*e:e<1/2?t:e<2/3?n+(t-n)*6*(2/3-e):n}class Yt{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){const s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Mn){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Re.colorSpaceToWorking(this,e),this}setRGB(t,e,i,s=Re.workingColorSpace){return this.r=t,this.g=e,this.b=i,Re.colorSpaceToWorking(this,s),this}setHSL(t,e,i,s=Re.workingColorSpace){if(t=kc(t,1),e=xe(e,0,1),i=xe(i,0,1),e===0)this.r=this.g=this.b=i;else{const r=i<=.5?i*(1+e):i+e-i*e,a=2*i-r;this.r=fo(a,r,t+1/3),this.g=fo(a,r,t),this.b=fo(a,r,t-1/3)}return Re.colorSpaceToWorking(this,s),this}setStyle(t,e=Mn){function i(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r;const a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){const r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Mn){const i=th[t.toLowerCase()];return i!==void 0?this.setHex(i,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=yi(t.r),this.g=yi(t.g),this.b=yi(t.b),this}copyLinearToSRGB(t){return this.r=Ls(t.r),this.g=Ls(t.g),this.b=Ls(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Mn){return Re.workingToColorSpace(pn.copy(this),t),Math.round(xe(pn.r*255,0,255))*65536+Math.round(xe(pn.g*255,0,255))*256+Math.round(xe(pn.b*255,0,255))}getHexString(t=Mn){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Re.workingColorSpace){Re.workingToColorSpace(pn.copy(this),e);const i=pn.r,s=pn.g,r=pn.b,a=Math.max(i,s,r),o=Math.min(i,s,r);let c,l;const h=(o+a)/2;if(o===a)c=0,l=0;else{const u=a-o;switch(l=h<=.5?u/(a+o):u/(2-a-o),a){case i:c=(s-r)/u+(s<r?6:0);break;case s:c=(r-i)/u+2;break;case r:c=(i-s)/u+4;break}c/=6}return t.h=c,t.s=l,t.l=h,t}getRGB(t,e=Re.workingColorSpace){return Re.workingToColorSpace(pn.copy(this),e),t.r=pn.r,t.g=pn.g,t.b=pn.b,t}getStyle(t=Mn){Re.workingToColorSpace(pn.copy(this),t);const e=pn.r,i=pn.g,s=pn.b;return t!==Mn?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(t,e,i){return this.getHSL(Ri),this.setHSL(Ri.h+t,Ri.s+e,Ri.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(Ri),t.getHSL(Yr);const i=ur(Ri.h,Yr.h,e),s=ur(Ri.s,Yr.s,e),r=ur(Ri.l,Yr.l,e);return this.setHSL(i,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const e=this.r,i=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*i+r[6]*s,this.g=r[1]*e+r[4]*i+r[7]*s,this.b=r[2]*e+r[5]*i+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const pn=new Yt;Yt.NAMES=th;let _d=0;class ss extends Bs{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:_d++}),this.uuid=ii(),this.name="",this.type="Material",this.blending=ji,this.side=bi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Do,this.blendDst=Uo,this.blendEquation=Yi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Yt(0,0,0),this.blendAlpha=0,this.depthFunc=Ds,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=cl,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=os,this.stencilZFail=os,this.stencilZPass=os,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const e in t){const i=t[e];if(i===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}const s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[e]=i}}toJSON(t){const e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});const i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==ji&&(i.blending=this.blending),this.side!==bi&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==Do&&(i.blendSrc=this.blendSrc),this.blendDst!==Uo&&(i.blendDst=this.blendDst),this.blendEquation!==Yi&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==Ds&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==cl&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==os&&(i.stencilFail=this.stencilFail),this.stencilZFail!==os&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==os&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){const a=[];for(const o in r){const c=r[o];delete c.metadata,a.push(c)}return a}if(e){const r=s(t.textures),a=s(t.images);r.length>0&&(i.textures=r),a.length>0&&(i.images=a)}return i}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const e=t.clippingPlanes;let i=null;if(e!==null){const s=e.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=e[r].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}}class un extends ss{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Yt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new oi,this.combine=ku,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const Qe=new L,Kr=new mt;let xd=0;class wn{constructor(t,e,i=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:xd++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=xc,this.updateRanges=[],this.gpuType=ei,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[i+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)Kr.fromBufferAttribute(this,e),Kr.applyMatrix3(t),this.setXY(e,Kr.x,Kr.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)Qe.fromBufferAttribute(this,e),Qe.applyMatrix3(t),this.setXYZ(e,Qe.x,Qe.y,Qe.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)Qe.fromBufferAttribute(this,e),Qe.applyMatrix4(t),this.setXYZ(e,Qe.x,Qe.y,Qe.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)Qe.fromBufferAttribute(this,e),Qe.applyNormalMatrix(t),this.setXYZ(e,Qe.x,Qe.y,Qe.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)Qe.fromBufferAttribute(this,e),Qe.transformDirection(t),this.setXYZ(e,Qe.x,Qe.y,Qe.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=Zn(i,this.array)),i}setComponent(t,e,i){return this.normalized&&(i=Ie(i,this.array)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=Zn(e,this.array)),e}setX(t,e){return this.normalized&&(e=Ie(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=Zn(e,this.array)),e}setY(t,e){return this.normalized&&(e=Ie(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=Zn(e,this.array)),e}setZ(t,e){return this.normalized&&(e=Ie(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=Zn(e,this.array)),e}setW(t,e){return this.normalized&&(e=Ie(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=Ie(e,this.array),i=Ie(i,this.array)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,s){return t*=this.itemSize,this.normalized&&(e=Ie(e,this.array),i=Ie(i,this.array),s=Ie(s,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this}setXYZW(t,e,i,s,r){return t*=this.itemSize,this.normalized&&(e=Ie(e,this.array),i=Ie(i,this.array),s=Ie(s,this.array),r=Ie(r,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==xc&&(t.usage=this.usage),t}}class eh extends wn{constructor(t,e,i){super(new Uint16Array(t),e,i)}}class nh extends wn{constructor(t,e,i){super(new Uint32Array(t),e,i)}}class Ee extends wn{constructor(t,e,i){super(new Float32Array(t),e,i)}}let yd=0;const zn=new De,po=new Je,vs=new L,Pn=new is,Js=new is,rn=new L;class sn extends Bs{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:yd++}),this.uuid=ii(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Zu(t)?nh:eh)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){const e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);const i=this.attributes.normal;if(i!==void 0){const r=new me().getNormalMatrix(t);i.applyNormalMatrix(r),i.needsUpdate=!0}const s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return zn.makeRotationFromQuaternion(t),this.applyMatrix4(zn),this}rotateX(t){return zn.makeRotationX(t),this.applyMatrix4(zn),this}rotateY(t){return zn.makeRotationY(t),this.applyMatrix4(zn),this}rotateZ(t){return zn.makeRotationZ(t),this.applyMatrix4(zn),this}translate(t,e,i){return zn.makeTranslation(t,e,i),this.applyMatrix4(zn),this}scale(t,e,i){return zn.makeScale(t,e,i),this.applyMatrix4(zn),this}lookAt(t){return po.lookAt(t),po.updateMatrix(),this.applyMatrix4(po.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(vs).negate(),this.translate(vs.x,vs.y,vs.z),this}setFromPoints(t){const e=this.getAttribute("position");if(e===void 0){const i=[];for(let s=0,r=t.length;s<r;s++){const a=t[s];i.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Ee(i,3))}else{const i=Math.min(t.length,e.count);for(let s=0;s<i;s++){const r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new is);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new L(-1/0,-1/0,-1/0),new L(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,s=e.length;i<s;i++){const r=e[i];Pn.setFromBufferAttribute(r),this.morphTargetsRelative?(rn.addVectors(this.boundingBox.min,Pn.min),this.boundingBox.expandByPoint(rn),rn.addVectors(this.boundingBox.max,Pn.max),this.boundingBox.expandByPoint(rn)):(this.boundingBox.expandByPoint(Pn.min),this.boundingBox.expandByPoint(Pn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Vs);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new L,1/0);return}if(t){const i=this.boundingSphere.center;if(Pn.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){const o=e[r];Js.setFromBufferAttribute(o),this.morphTargetsRelative?(rn.addVectors(Pn.min,Js.min),Pn.expandByPoint(rn),rn.addVectors(Pn.max,Js.max),Pn.expandByPoint(rn)):(Pn.expandByPoint(Js.min),Pn.expandByPoint(Js.max))}Pn.getCenter(i);let s=0;for(let r=0,a=t.count;r<a;r++)rn.fromBufferAttribute(t,r),s=Math.max(s,i.distanceToSquared(rn));if(e)for(let r=0,a=e.length;r<a;r++){const o=e[r],c=this.morphTargetsRelative;for(let l=0,h=o.count;l<h;l++)rn.fromBufferAttribute(o,l),c&&(vs.fromBufferAttribute(t,l),rn.add(vs)),s=Math.max(s,i.distanceToSquared(rn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const i=e.position,s=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new wn(new Float32Array(4*i.count),4));const a=this.getAttribute("tangent"),o=[],c=[];for(let C=0;C<i.count;C++)o[C]=new L,c[C]=new L;const l=new L,h=new L,u=new L,f=new mt,d=new mt,g=new mt,_=new L,m=new L;function p(C,S,y){l.fromBufferAttribute(i,C),h.fromBufferAttribute(i,S),u.fromBufferAttribute(i,y),f.fromBufferAttribute(r,C),d.fromBufferAttribute(r,S),g.fromBufferAttribute(r,y),h.sub(l),u.sub(l),d.sub(f),g.sub(f);const P=1/(d.x*g.y-g.x*d.y);isFinite(P)&&(_.copy(h).multiplyScalar(g.y).addScaledVector(u,-d.y).multiplyScalar(P),m.copy(u).multiplyScalar(d.x).addScaledVector(h,-g.x).multiplyScalar(P),o[C].add(_),o[S].add(_),o[y].add(_),c[C].add(m),c[S].add(m),c[y].add(m))}let b=this.groups;b.length===0&&(b=[{start:0,count:t.count}]);for(let C=0,S=b.length;C<S;++C){const y=b[C],P=y.start,U=y.count;for(let V=P,J=P+U;V<J;V+=3)p(t.getX(V+0),t.getX(V+1),t.getX(V+2))}const M=new L,v=new L,T=new L,E=new L;function R(C){T.fromBufferAttribute(s,C),E.copy(T);const S=o[C];M.copy(S),M.sub(T.multiplyScalar(T.dot(S))).normalize(),v.crossVectors(E,S);const P=v.dot(c[C])<0?-1:1;a.setXYZW(C,M.x,M.y,M.z,P)}for(let C=0,S=b.length;C<S;++C){const y=b[C],P=y.start,U=y.count;for(let V=P,J=P+U;V<J;V+=3)R(t.getX(V+0)),R(t.getX(V+1)),R(t.getX(V+2))}}computeVertexNormals(){const t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new wn(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let f=0,d=i.count;f<d;f++)i.setXYZ(f,0,0,0);const s=new L,r=new L,a=new L,o=new L,c=new L,l=new L,h=new L,u=new L;if(t)for(let f=0,d=t.count;f<d;f+=3){const g=t.getX(f+0),_=t.getX(f+1),m=t.getX(f+2);s.fromBufferAttribute(e,g),r.fromBufferAttribute(e,_),a.fromBufferAttribute(e,m),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),o.fromBufferAttribute(i,g),c.fromBufferAttribute(i,_),l.fromBufferAttribute(i,m),o.add(h),c.add(h),l.add(h),i.setXYZ(g,o.x,o.y,o.z),i.setXYZ(_,c.x,c.y,c.z),i.setXYZ(m,l.x,l.y,l.z)}else for(let f=0,d=e.count;f<d;f+=3)s.fromBufferAttribute(e,f+0),r.fromBufferAttribute(e,f+1),a.fromBufferAttribute(e,f+2),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),i.setXYZ(f+0,h.x,h.y,h.z),i.setXYZ(f+1,h.x,h.y,h.z),i.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)rn.fromBufferAttribute(t,e),rn.normalize(),t.setXYZ(e,rn.x,rn.y,rn.z)}toNonIndexed(){function t(o,c){const l=o.array,h=o.itemSize,u=o.normalized,f=new l.constructor(c.length*h);let d=0,g=0;for(let _=0,m=c.length;_<m;_++){o.isInterleavedBufferAttribute?d=c[_]*o.data.stride+o.offset:d=c[_]*h;for(let p=0;p<h;p++)f[g++]=l[d++]}return new wn(f,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const e=new sn,i=this.index.array,s=this.attributes;for(const o in s){const c=s[o],l=t(c,i);e.setAttribute(o,l)}const r=this.morphAttributes;for(const o in r){const c=[],l=r[o];for(let h=0,u=l.length;h<u;h++){const f=l[h],d=t(f,i);c.push(d)}e.morphAttributes[o]=c}e.morphTargetsRelative=this.morphTargetsRelative;const a=this.groups;for(let o=0,c=a.length;o<c;o++){const l=a[o];e.addGroup(l.start,l.count,l.materialIndex)}return e}toJSON(){const t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){const c=this.parameters;for(const l in c)c[l]!==void 0&&(t[l]=c[l]);return t}t.data={attributes:{}};const e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});const i=this.attributes;for(const c in i){const l=i[c];t.data.attributes[c]=l.toJSON(t.data)}const s={};let r=!1;for(const c in this.morphAttributes){const l=this.morphAttributes[c],h=[];for(let u=0,f=l.length;u<f;u++){const d=l[u];h.push(d.toJSON(t.data))}h.length>0&&(s[c]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);const a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));const o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const e={};this.name=t.name;const i=t.index;i!==null&&this.setIndex(i.clone());const s=t.attributes;for(const l in s){const h=s[l];this.setAttribute(l,h.clone(e))}const r=t.morphAttributes;for(const l in r){const h=[],u=r[l];for(let f=0,d=u.length;f<d;f++)h.push(u[f].clone(e));this.morphAttributes[l]=h}this.morphTargetsRelative=t.morphTargetsRelative;const a=t.groups;for(let l=0,h=a.length;l<h;l++){const u=a[l];this.addGroup(u.start,u.count,u.materialIndex)}const o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());const c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const bl=new De,Hi=new ju,$r=new Vs,wl=new L,Zr=new L,Jr=new L,jr=new L,mo=new L,Qr=new L,El=new L,ta=new L;class G extends Je{constructor(t=new sn,e=new un){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){const e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){const s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){const o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){const i=this.geometry,s=i.attributes.position,r=i.morphAttributes.position,a=i.morphTargetsRelative;e.fromBufferAttribute(s,t);const o=this.morphTargetInfluences;if(r&&o){Qr.set(0,0,0);for(let c=0,l=r.length;c<l;c++){const h=o[c],u=r[c];h!==0&&(mo.fromBufferAttribute(u,t),a?Qr.addScaledVector(mo,h):Qr.addScaledVector(mo.sub(e),h))}e.add(Qr)}return e}raycast(t,e){const i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),$r.copy(i.boundingSphere),$r.applyMatrix4(r),Hi.copy(t.ray).recast(t.near),!($r.containsPoint(Hi.origin)===!1&&(Hi.intersectSphere($r,wl)===null||Hi.origin.distanceToSquared(wl)>(t.far-t.near)**2))&&(bl.copy(r).invert(),Hi.copy(t.ray).applyMatrix4(bl),!(i.boundingBox!==null&&Hi.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,Hi)))}_computeIntersections(t,e,i){let s;const r=this.geometry,a=this.material,o=r.index,c=r.attributes.position,l=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,f=r.groups,d=r.drawRange;if(o!==null)if(Array.isArray(a))for(let g=0,_=f.length;g<_;g++){const m=f[g],p=a[m.materialIndex],b=Math.max(m.start,d.start),M=Math.min(o.count,Math.min(m.start+m.count,d.start+d.count));for(let v=b,T=M;v<T;v+=3){const E=o.getX(v),R=o.getX(v+1),C=o.getX(v+2);s=ea(this,p,t,i,l,h,u,E,R,C),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{const g=Math.max(0,d.start),_=Math.min(o.count,d.start+d.count);for(let m=g,p=_;m<p;m+=3){const b=o.getX(m),M=o.getX(m+1),v=o.getX(m+2);s=ea(this,a,t,i,l,h,u,b,M,v),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}else if(c!==void 0)if(Array.isArray(a))for(let g=0,_=f.length;g<_;g++){const m=f[g],p=a[m.materialIndex],b=Math.max(m.start,d.start),M=Math.min(c.count,Math.min(m.start+m.count,d.start+d.count));for(let v=b,T=M;v<T;v+=3){const E=v,R=v+1,C=v+2;s=ea(this,p,t,i,l,h,u,E,R,C),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{const g=Math.max(0,d.start),_=Math.min(c.count,d.start+d.count);for(let m=g,p=_;m<p;m+=3){const b=m,M=m+1,v=m+2;s=ea(this,a,t,i,l,h,u,b,M,v),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}}}function Md(n,t,e,i,s,r,a,o){let c;if(t.side===mn?c=i.intersectTriangle(a,r,s,!0,o):c=i.intersectTriangle(s,r,a,t.side===bi,o),c===null)return null;ta.copy(o),ta.applyMatrix4(n.matrixWorld);const l=e.ray.origin.distanceTo(ta);return l<e.near||l>e.far?null:{distance:l,point:ta.clone(),object:n}}function ea(n,t,e,i,s,r,a,o,c,l){n.getVertexPosition(o,Zr),n.getVertexPosition(c,Jr),n.getVertexPosition(l,jr);const h=Md(n,t,e,i,Zr,Jr,jr,El);if(h){const u=new L;Hn.getBarycoord(El,Zr,Jr,jr,u),s&&(h.uv=Hn.getInterpolatedAttribute(s,o,c,l,u,new mt)),r&&(h.uv1=Hn.getInterpolatedAttribute(r,o,c,l,u,new mt)),a&&(h.normal=Hn.getInterpolatedAttribute(a,o,c,l,u,new L),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));const f={a:o,b:c,c:l,normal:new L,materialIndex:0};Hn.getNormal(Zr,Jr,jr,f.normal),h.face=f,h.barycoord=u}return h}class Gs extends sn{constructor(t=1,e=1,i=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:s,heightSegments:r,depthSegments:a};const o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);const c=[],l=[],h=[],u=[];let f=0,d=0;g("z","y","x",-1,-1,i,e,t,a,r,0),g("z","y","x",1,-1,i,e,-t,a,r,1),g("x","z","y",1,1,t,i,e,s,a,2),g("x","z","y",1,-1,t,i,-e,s,a,3),g("x","y","z",1,-1,t,e,i,s,r,4),g("x","y","z",-1,-1,t,e,-i,s,r,5),this.setIndex(c),this.setAttribute("position",new Ee(l,3)),this.setAttribute("normal",new Ee(h,3)),this.setAttribute("uv",new Ee(u,2));function g(_,m,p,b,M,v,T,E,R,C,S){const y=v/R,P=T/C,U=v/2,V=T/2,J=E/2,K=R+1,N=C+1;let F=0,W=0;const _t=new L;for(let St=0;St<N;St++){const xt=St*P-V;for(let Jt=0;Jt<K;Jt++){const re=Jt*y-U;_t[_]=re*b,_t[m]=xt*M,_t[p]=J,l.push(_t.x,_t.y,_t.z),_t[_]=0,_t[m]=0,_t[p]=E>0?1:-1,h.push(_t.x,_t.y,_t.z),u.push(Jt/R),u.push(1-St/C),F+=1}}for(let St=0;St<C;St++)for(let xt=0;xt<R;xt++){const Jt=f+xt+K*St,re=f+xt+K*(St+1),fe=f+(xt+1)+K*(St+1),At=f+(xt+1)+K*St;c.push(Jt,re,At),c.push(re,fe,At),W+=6}o.addGroup(d,W,S),d+=W,f+=F}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Gs(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}function Os(n){const t={};for(const e in n){t[e]={};for(const i in n[e]){const s=n[e][i];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=s.clone():Array.isArray(s)?t[e][i]=s.slice():t[e][i]=s}}return t}function yn(n){const t={};for(let e=0;e<n.length;e++){const i=Os(n[e]);for(const s in i)t[s]=i[s]}return t}function Sd(n){const t=[];for(let e=0;e<n.length;e++)t.push(n[e].clone());return t}function ih(n){const t=n.getRenderTarget();return t===null?n.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Re.workingColorSpace}const bd={clone:Os,merge:yn};var wd=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Ed=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class jn extends ss{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=wd,this.fragmentShader=Ed,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Os(t.uniforms),this.uniformsGroups=Sd(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){const e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(const s in this.uniforms){const a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;const i={};for(const s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}}class sh extends Je{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new De,this.projectionMatrix=new De,this.projectionMatrixInverse=new De,this.coordinateSystem=ni,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const Ci=new L,Tl=new mt,Al=new mt;class In extends sh{constructor(t=50,e=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const e=.5*this.getFilmHeight()/t;this.fov=Sr*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(lr*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Sr*2*Math.atan(Math.tan(lr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,i){Ci.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Ci.x,Ci.y).multiplyScalar(-t/Ci.z),Ci.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Ci.x,Ci.y).multiplyScalar(-t/Ci.z)}getViewSize(t,e){return this.getViewBounds(t,Tl,Al),e.subVectors(Al,Tl)}setViewOffset(t,e,i,s,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let e=t*Math.tan(lr*.5*this.fov)/this.zoom,i=2*e,s=this.aspect*i,r=-.5*s;const a=this.view;if(this.view!==null&&this.view.enabled){const c=a.fullWidth,l=a.fullHeight;r+=a.offsetX*s/c,e-=a.offsetY*i/l,s*=a.width/c,i*=a.height/l}const o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-i,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}}const _s=-90,xs=1;class Td extends Je{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;const s=new In(_s,xs,t,e);s.layers=this.layers,this.add(s);const r=new In(_s,xs,t,e);r.layers=this.layers,this.add(r);const a=new In(_s,xs,t,e);a.layers=this.layers,this.add(a);const o=new In(_s,xs,t,e);o.layers=this.layers,this.add(o);const c=new In(_s,xs,t,e);c.layers=this.layers,this.add(c);const l=new In(_s,xs,t,e);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){const t=this.coordinateSystem,e=this.children.concat(),[i,s,r,a,o,c]=e;for(const l of e)this.remove(l);if(t===ni)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===Ca)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const l of e)this.add(l),l.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();const{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[r,a,o,c,l,h]=this.children,u=t.getRenderTarget(),f=t.getActiveCubeFace(),d=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;const _=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,t.setRenderTarget(i,0,s),t.render(e,r),t.setRenderTarget(i,1,s),t.render(e,a),t.setRenderTarget(i,2,s),t.render(e,o),t.setRenderTarget(i,3,s),t.render(e,c),t.setRenderTarget(i,4,s),t.render(e,l),i.texture.generateMipmaps=_,t.setRenderTarget(i,5,s),t.render(e,h),t.setRenderTarget(u,f,d),t.xr.enabled=g,i.texture.needsPMREMUpdate=!0}}class rh extends gn{constructor(t=[],e=Us,i,s,r,a,o,c,l,h){super(t,e,i,s,r,a,o,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class Ad extends es{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;const i={width:t,height:t,depth:1},s=[i,i,i,i,i,i];this.texture=new rh(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;const i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Gs(5,5,5),r=new jn({name:"CubemapFromEquirect",uniforms:Os(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:mn,blending:Ii});r.uniforms.tEquirect.value=e;const a=new G(s,r),o=e.minFilter;return e.minFilter===Zi&&(e.minFilter=Gn),new Td(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,i=!0,s=!0){const r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,i,s);t.setRenderTarget(r)}}class ge extends Je{constructor(){super(),this.isGroup=!0,this.type="Group"}}const Rd={type:"move"};class go{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new ge,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new ge,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new L,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new L),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new ge,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new L,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new L),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const e=this._hand;if(e)for(const i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let s=null,r=null,a=null;const o=this._targetRay,c=this._grip,l=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(l&&t.hand){a=!0;for(const _ of t.hand.values()){const m=e.getJointPose(_,i),p=this._getHandJoint(l,_);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}const h=l.joints["index-finger-tip"],u=l.joints["thumb-tip"],f=h.position.distanceTo(u.position),d=.02,g=.005;l.inputState.pinching&&f>d+g?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!l.inputState.pinching&&f<=d-g&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else c!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,i),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1));o!==null&&(s=e.getPose(t.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Rd)))}return o!==null&&(o.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){const i=new ge;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}}class Bc{constructor(t,e=1,i=1e3){this.isFog=!0,this.name="",this.color=new Yt(t),this.near=e,this.far=i}clone(){return new Bc(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}}class Cd extends Je{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new oi,this.environmentIntensity=1,this.environmentRotation=new oi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}}class Pd{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=xc,this.updateRanges=[],this.version=0,this.uuid=ii()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,i){t*=this.stride,i*=e.stride;for(let s=0,r=this.stride;s<r;s++)this.array[t+s]=e.array[i+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=ii()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);const e=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),i=new this.constructor(e,this.stride);return i.setUsage(this.usage),i}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){return t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=ii()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}}const xn=new L;class La{constructor(t,e,i,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=i,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,i=this.data.count;e<i;e++)xn.fromBufferAttribute(this,e),xn.applyMatrix4(t),this.setXYZ(e,xn.x,xn.y,xn.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)xn.fromBufferAttribute(this,e),xn.applyNormalMatrix(t),this.setXYZ(e,xn.x,xn.y,xn.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)xn.fromBufferAttribute(this,e),xn.transformDirection(t),this.setXYZ(e,xn.x,xn.y,xn.z);return this}getComponent(t,e){let i=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(i=Zn(i,this.array)),i}setComponent(t,e,i){return this.normalized&&(i=Ie(i,this.array)),this.data.array[t*this.data.stride+this.offset+e]=i,this}setX(t,e){return this.normalized&&(e=Ie(e,this.array)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=Ie(e,this.array)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=Ie(e,this.array)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=Ie(e,this.array)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=Zn(e,this.array)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=Zn(e,this.array)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=Zn(e,this.array)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=Zn(e,this.array)),e}setXY(t,e,i){return t=t*this.data.stride+this.offset,this.normalized&&(e=Ie(e,this.array),i=Ie(i,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=i,this}setXYZ(t,e,i,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=Ie(e,this.array),i=Ie(i,this.array),s=Ie(s,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=i,this.data.array[t+2]=s,this}setXYZW(t,e,i,s,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=Ie(e,this.array),i=Ie(i,this.array),s=Ie(s,this.array),r=Ie(r,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=i,this.data.array[t+2]=s,this.data.array[t+3]=r,this}clone(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let i=0;i<this.count;i++){const s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return new wn(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new La(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let i=0;i<this.count;i++){const s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}class Hc extends ss{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Yt(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}let ys;const js=new L,Ms=new L,Ss=new L,bs=new mt,Qs=new mt,ah=new De,na=new L,tr=new L,ia=new L,Rl=new mt,vo=new mt,Cl=new mt;class oh extends Je{constructor(t=new Hc){if(super(),this.isSprite=!0,this.type="Sprite",ys===void 0){ys=new sn;const e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),i=new Pd(e,5);ys.setIndex([0,1,2,0,2,3]),ys.setAttribute("position",new La(i,3,0,!1)),ys.setAttribute("uv",new La(i,2,3,!1))}this.geometry=ys,this.material=t,this.center=new mt(.5,.5),this.count=1}raycast(t,e){t.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Ms.setFromMatrixScale(this.matrixWorld),ah.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),Ss.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Ms.multiplyScalar(-Ss.z);const i=this.material.rotation;let s,r;i!==0&&(r=Math.cos(i),s=Math.sin(i));const a=this.center;sa(na.set(-.5,-.5,0),Ss,a,Ms,s,r),sa(tr.set(.5,-.5,0),Ss,a,Ms,s,r),sa(ia.set(.5,.5,0),Ss,a,Ms,s,r),Rl.set(0,0),vo.set(1,0),Cl.set(1,1);let o=t.ray.intersectTriangle(na,tr,ia,!1,js);if(o===null&&(sa(tr.set(-.5,.5,0),Ss,a,Ms,s,r),vo.set(0,1),o=t.ray.intersectTriangle(na,ia,tr,!1,js),o===null))return;const c=t.ray.origin.distanceTo(js);c<t.near||c>t.far||e.push({distance:c,point:js.clone(),uv:Hn.getInterpolation(js,na,tr,ia,Rl,vo,Cl,new mt),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}}function sa(n,t,e,i,s,r){bs.subVectors(n,e).addScalar(.5).multiply(i),s!==void 0?(Qs.x=r*bs.x-s*bs.y,Qs.y=s*bs.x+r*bs.y):Qs.copy(bs),n.copy(t),n.x+=Qs.x,n.y+=Qs.y,n.applyMatrix4(ah)}class ch extends gn{constructor(t=null,e=1,i=1,s,r,a,o,c,l=bn,h=bn,u,f){super(null,a,o,c,l,h,s,r,u,f),this.isDataTexture=!0,this.image={data:t,width:e,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Pl extends wn{constructor(t,e,i,s=1){super(t,e,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){const t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}}const ws=new De,Ll=new De,ra=[],Il=new is,Ld=new De,er=new G,nr=new Vs;class Dl extends G{constructor(t,e,i){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Pl(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<i;s++)this.setMatrixAt(s,Ld)}computeBoundingBox(){const t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new is),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,ws),Il.copy(t.boundingBox).applyMatrix4(ws),this.boundingBox.union(Il)}computeBoundingSphere(){const t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Vs),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,ws),nr.copy(t.boundingSphere).applyMatrix4(ws),this.boundingSphere.union(nr)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){const i=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=i.length+1,a=t*r+1;for(let o=0;o<i.length;o++)i[o]=s[a+o]}raycast(t,e){const i=this.matrixWorld,s=this.count;if(er.geometry=this.geometry,er.material=this.material,er.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),nr.copy(this.boundingSphere),nr.applyMatrix4(i),t.ray.intersectsSphere(nr)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,ws),Ll.multiplyMatrices(i,ws),er.matrixWorld=Ll,er.raycast(t,ra);for(let a=0,o=ra.length;a<o;a++){const c=ra[a];c.instanceId=r,c.object=this,e.push(c)}ra.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new Pl(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){const i=e.morphTargetInfluences,s=i.length+1;this.morphTexture===null&&(this.morphTexture=new ch(new Float32Array(s*this.count),s,this.count,Uc,ei));const r=this.morphTexture.source.data.data;let a=0;for(let l=0;l<i.length;l++)a+=i[l];const o=this.geometry.morphTargetsRelative?1:1-a,c=s*t;r[c]=o,r.set(i,c+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}}const _o=new L,Id=new L,Dd=new me;class qi{constructor(t=new L(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,s){return this.normal.set(t,e,i),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){const s=_o.subVectors(i,e).cross(Id.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){const i=t.delta(_o),s=this.normal.dot(i);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;const r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(i,r)}intersectsLine(t){const e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){const i=e||Dd.getNormalMatrix(t),s=this.coplanarPoint(_o).applyMatrix4(t),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}}const Vi=new Vs,Ud=new mt(.5,.5),aa=new L;class Vc{constructor(t=new qi,e=new qi,i=new qi,s=new qi,r=new qi,a=new qi){this.planes=[t,e,i,s,r,a]}set(t,e,i,s,r,a){const o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(i),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(t){const e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=ni,i=!1){const s=this.planes,r=t.elements,a=r[0],o=r[1],c=r[2],l=r[3],h=r[4],u=r[5],f=r[6],d=r[7],g=r[8],_=r[9],m=r[10],p=r[11],b=r[12],M=r[13],v=r[14],T=r[15];if(s[0].setComponents(l-a,d-h,p-g,T-b).normalize(),s[1].setComponents(l+a,d+h,p+g,T+b).normalize(),s[2].setComponents(l+o,d+u,p+_,T+M).normalize(),s[3].setComponents(l-o,d-u,p-_,T-M).normalize(),i)s[4].setComponents(c,f,m,v).normalize(),s[5].setComponents(l-c,d-f,p-m,T-v).normalize();else if(s[4].setComponents(l-c,d-f,p-m,T-v).normalize(),e===ni)s[5].setComponents(l+c,d+f,p+m,T+v).normalize();else if(e===Ca)s[5].setComponents(c,f,m,v).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Vi.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Vi.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Vi)}intersectsSprite(t){Vi.center.set(0,0,0);const e=Ud.distanceTo(t.center);return Vi.radius=.7071067811865476+e,Vi.applyMatrix4(t.matrixWorld),this.intersectsSphere(Vi)}intersectsSphere(t){const e=this.planes,i=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(t){const e=this.planes;for(let i=0;i<6;i++){const s=e[i];if(aa.x=s.normal.x>0?t.max.x:t.min.x,aa.y=s.normal.y>0?t.max.y:t.min.y,aa.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(aa)<0)return!1}return!0}containsPoint(t){const e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class Nd extends ss{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Yt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}const Ul=new De,yc=new ju,oa=new Vs,ca=new L;class Fd extends Je{constructor(t=new sn,e=new Nd){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){const i=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,a=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),oa.copy(i.boundingSphere),oa.applyMatrix4(s),oa.radius+=r,t.ray.intersectsSphere(oa)===!1)return;Ul.copy(s).invert(),yc.copy(t.ray).applyMatrix4(Ul);const o=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=o*o,l=i.index,u=i.attributes.position;if(l!==null){const f=Math.max(0,a.start),d=Math.min(l.count,a.start+a.count);for(let g=f,_=d;g<_;g++){const m=l.getX(g);ca.fromBufferAttribute(u,m),Nl(ca,m,c,s,t,e,this)}}else{const f=Math.max(0,a.start),d=Math.min(u.count,a.start+a.count);for(let g=f,_=d;g<_;g++)ca.fromBufferAttribute(u,g),Nl(ca,g,c,s,t,e,this)}}updateMorphTargets(){const e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){const s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){const o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}}function Nl(n,t,e,i,s,r,a){const o=yc.distanceSqToPoint(n);if(o<e){const c=new L;yc.closestPointToPoint(n,c),c.applyMatrix4(i);const l=s.ray.origin.distanceTo(c);if(l<s.near||l>s.far)return;r.push({distance:l,distanceToRay:Math.sqrt(o),point:c,index:t,face:null,faceIndex:null,barycoord:null,object:a})}}class lh extends gn{constructor(t,e,i,s,r,a,o,c,l){super(t,e,i,s,r,a,o,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}}class uh extends gn{constructor(t,e,i=ts,s,r,a,o=bn,c=bn,l,h=yr,u=1){if(h!==yr&&h!==Mr)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const f={width:t,height:e,depth:u};super(f,s,r,a,o,c,h,i,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new zc(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){const e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}}class hh extends gn{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}}class Vn extends sn{constructor(t=1,e=1,i=4,s=8,r=1){super(),this.type="CapsuleGeometry",this.parameters={radius:t,height:e,capSegments:i,radialSegments:s,heightSegments:r},e=Math.max(0,e),i=Math.max(1,Math.floor(i)),s=Math.max(3,Math.floor(s)),r=Math.max(1,Math.floor(r));const a=[],o=[],c=[],l=[],h=e/2,u=Math.PI/2*t,f=e,d=2*u+f,g=i*2+r,_=s+1,m=new L,p=new L;for(let b=0;b<=g;b++){let M=0,v=0,T=0,E=0;if(b<=i){const S=b/i,y=S*Math.PI/2;v=-h-t*Math.cos(y),T=t*Math.sin(y),E=-t*Math.cos(y),M=S*u}else if(b<=i+r){const S=(b-i)/r;v=-h+S*e,T=t,E=0,M=u+S*f}else{const S=(b-i-r)/i,y=S*Math.PI/2;v=h+t*Math.sin(y),T=t*Math.cos(y),E=t*Math.sin(y),M=u+f+S*u}const R=Math.max(0,Math.min(1,M/d));let C=0;b===0?C=.5/s:b===g&&(C=-.5/s);for(let S=0;S<=s;S++){const y=S/s,P=y*Math.PI*2,U=Math.sin(P),V=Math.cos(P);p.x=-T*V,p.y=v,p.z=T*U,o.push(p.x,p.y,p.z),m.set(-T*V,E,T*U),m.normalize(),c.push(m.x,m.y,m.z),l.push(y+C,R)}if(b>0){const S=(b-1)*_;for(let y=0;y<s;y++){const P=S+y,U=S+y+1,V=b*_+y,J=b*_+y+1;a.push(P,U,V),a.push(U,J,V)}}}this.setIndex(a),this.setAttribute("position",new Ee(o,3)),this.setAttribute("normal",new Ee(c,3)),this.setAttribute("uv",new Ee(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Vn(t.radius,t.height,t.capSegments,t.radialSegments,t.heightSegments)}}class Fa extends sn{constructor(t=1,e=32,i=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:i,thetaLength:s},e=Math.max(3,e);const r=[],a=[],o=[],c=[],l=new L,h=new mt;a.push(0,0,0),o.push(0,0,1),c.push(.5,.5);for(let u=0,f=3;u<=e;u++,f+=3){const d=i+u/e*s;l.x=t*Math.cos(d),l.y=t*Math.sin(d),a.push(l.x,l.y,l.z),o.push(0,0,1),h.x=(a[f]/t+1)/2,h.y=(a[f+1]/t+1)/2,c.push(h.x,h.y)}for(let u=1;u<=e;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new Ee(a,3)),this.setAttribute("normal",new Ee(o,3)),this.setAttribute("uv",new Ee(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Fa(t.radius,t.segments,t.thetaStart,t.thetaLength)}}class we extends sn{constructor(t=1,e=1,i=1,s=32,r=1,a=!1,o=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:i,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:c};const l=this;s=Math.floor(s),r=Math.floor(r);const h=[],u=[],f=[],d=[];let g=0;const _=[],m=i/2;let p=0;b(),a===!1&&(t>0&&M(!0),e>0&&M(!1)),this.setIndex(h),this.setAttribute("position",new Ee(u,3)),this.setAttribute("normal",new Ee(f,3)),this.setAttribute("uv",new Ee(d,2));function b(){const v=new L,T=new L;let E=0;const R=(e-t)/i;for(let C=0;C<=r;C++){const S=[],y=C/r,P=y*(e-t)+t;for(let U=0;U<=s;U++){const V=U/s,J=V*c+o,K=Math.sin(J),N=Math.cos(J);T.x=P*K,T.y=-y*i+m,T.z=P*N,u.push(T.x,T.y,T.z),v.set(K,R,N).normalize(),f.push(v.x,v.y,v.z),d.push(V,1-y),S.push(g++)}_.push(S)}for(let C=0;C<s;C++)for(let S=0;S<r;S++){const y=_[S][C],P=_[S+1][C],U=_[S+1][C+1],V=_[S][C+1];(t>0||S!==0)&&(h.push(y,P,V),E+=3),(e>0||S!==r-1)&&(h.push(P,U,V),E+=3)}l.addGroup(p,E,0),p+=E}function M(v){const T=g,E=new mt,R=new L;let C=0;const S=v===!0?t:e,y=v===!0?1:-1;for(let U=1;U<=s;U++)u.push(0,m*y,0),f.push(0,y,0),d.push(.5,.5),g++;const P=g;for(let U=0;U<=s;U++){const J=U/s*c+o,K=Math.cos(J),N=Math.sin(J);R.x=S*N,R.y=m*y,R.z=S*K,u.push(R.x,R.y,R.z),f.push(0,y,0),E.x=K*.5+.5,E.y=N*.5*y+.5,d.push(E.x,E.y),g++}for(let U=0;U<s;U++){const V=T+U,J=P+U;v===!0?h.push(J,J+1,V):h.push(J+1,J,V),C+=3}l.addGroup(p,C,v===!0?1:2),p+=C}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new we(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class on extends we{constructor(t=1,e=1,i=32,s=1,r=!1,a=0,o=Math.PI*2){super(0,t,e,i,s,r,a,o),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:i,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(t){return new on(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class Ir extends sn{constructor(t=[],e=[],i=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:i,detail:s};const r=[],a=[];o(s),l(i),h(),this.setAttribute("position",new Ee(r,3)),this.setAttribute("normal",new Ee(r.slice(),3)),this.setAttribute("uv",new Ee(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function o(b){const M=new L,v=new L,T=new L;for(let E=0;E<e.length;E+=3)d(e[E+0],M),d(e[E+1],v),d(e[E+2],T),c(M,v,T,b)}function c(b,M,v,T){const E=T+1,R=[];for(let C=0;C<=E;C++){R[C]=[];const S=b.clone().lerp(v,C/E),y=M.clone().lerp(v,C/E),P=E-C;for(let U=0;U<=P;U++)U===0&&C===E?R[C][U]=S:R[C][U]=S.clone().lerp(y,U/P)}for(let C=0;C<E;C++)for(let S=0;S<2*(E-C)-1;S++){const y=Math.floor(S/2);S%2===0?(f(R[C][y+1]),f(R[C+1][y]),f(R[C][y])):(f(R[C][y+1]),f(R[C+1][y+1]),f(R[C+1][y]))}}function l(b){const M=new L;for(let v=0;v<r.length;v+=3)M.x=r[v+0],M.y=r[v+1],M.z=r[v+2],M.normalize().multiplyScalar(b),r[v+0]=M.x,r[v+1]=M.y,r[v+2]=M.z}function h(){const b=new L;for(let M=0;M<r.length;M+=3){b.x=r[M+0],b.y=r[M+1],b.z=r[M+2];const v=m(b)/2/Math.PI+.5,T=p(b)/Math.PI+.5;a.push(v,1-T)}g(),u()}function u(){for(let b=0;b<a.length;b+=6){const M=a[b+0],v=a[b+2],T=a[b+4],E=Math.max(M,v,T),R=Math.min(M,v,T);E>.9&&R<.1&&(M<.2&&(a[b+0]+=1),v<.2&&(a[b+2]+=1),T<.2&&(a[b+4]+=1))}}function f(b){r.push(b.x,b.y,b.z)}function d(b,M){const v=b*3;M.x=t[v+0],M.y=t[v+1],M.z=t[v+2]}function g(){const b=new L,M=new L,v=new L,T=new L,E=new mt,R=new mt,C=new mt;for(let S=0,y=0;S<r.length;S+=9,y+=6){b.set(r[S+0],r[S+1],r[S+2]),M.set(r[S+3],r[S+4],r[S+5]),v.set(r[S+6],r[S+7],r[S+8]),E.set(a[y+0],a[y+1]),R.set(a[y+2],a[y+3]),C.set(a[y+4],a[y+5]),T.copy(b).add(M).add(v).divideScalar(3);const P=m(T);_(E,y+0,b,P),_(R,y+2,M,P),_(C,y+4,v,P)}}function _(b,M,v,T){T<0&&b.x===1&&(a[M]=b.x-1),v.x===0&&v.z===0&&(a[M]=T/2/Math.PI+.5)}function m(b){return Math.atan2(b.z,-b.x)}function p(b){return Math.atan2(-b.y,Math.sqrt(b.x*b.x+b.z*b.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Ir(t.vertices,t.indices,t.radius,t.details)}}class Gc extends Ir{constructor(t=1,e=0){const i=(1+Math.sqrt(5))/2,s=1/i,r=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-s,-i,0,-s,i,0,s,-i,0,s,i,-s,-i,0,-s,i,0,s,-i,0,s,i,0,-i,0,-s,i,0,-s,-i,0,s,i,0,s],a=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(r,a,t,e),this.type="DodecahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new Gc(t.radius,t.detail)}}class li{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(t,e){const i=this.getUtoTmapping(t);return this.getPoint(i,e)}getPoints(t=5){const e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return e}getSpacedPoints(t=5){const e=[];for(let i=0;i<=t;i++)e.push(this.getPointAt(i/t));return e}getLength(){const t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const e=[];let i,s=this.getPoint(0),r=0;e.push(0);for(let a=1;a<=t;a++)i=this.getPoint(a/t),r+=i.distanceTo(s),e.push(r),s=i;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){const i=this.getLengths();let s=0;const r=i.length;let a;e?a=e:a=t*i[r-1];let o=0,c=r-1,l;for(;o<=c;)if(s=Math.floor(o+(c-o)/2),l=i[s]-a,l<0)o=s+1;else if(l>0)c=s-1;else{c=s;break}if(s=c,i[s]===a)return s/(r-1);const h=i[s],f=i[s+1]-h,d=(a-h)/f;return(s+d)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);const a=this.getPoint(s),o=this.getPoint(r),c=e||(a.isVector2?new mt:new L);return c.copy(o).sub(a).normalize(),c}getTangentAt(t,e){const i=this.getUtoTmapping(t);return this.getTangent(i,e)}computeFrenetFrames(t,e=!1){const i=new L,s=[],r=[],a=[],o=new L,c=new De;for(let d=0;d<=t;d++){const g=d/t;s[d]=this.getTangentAt(g,new L)}r[0]=new L,a[0]=new L;let l=Number.MAX_VALUE;const h=Math.abs(s[0].x),u=Math.abs(s[0].y),f=Math.abs(s[0].z);h<=l&&(l=h,i.set(1,0,0)),u<=l&&(l=u,i.set(0,1,0)),f<=l&&i.set(0,0,1),o.crossVectors(s[0],i).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let d=1;d<=t;d++){if(r[d]=r[d-1].clone(),a[d]=a[d-1].clone(),o.crossVectors(s[d-1],s[d]),o.length()>Number.EPSILON){o.normalize();const g=Math.acos(xe(s[d-1].dot(s[d]),-1,1));r[d].applyMatrix4(c.makeRotationAxis(o,g))}a[d].crossVectors(s[d],r[d])}if(e===!0){let d=Math.acos(xe(r[0].dot(r[t]),-1,1));d/=t,s[0].dot(o.crossVectors(r[0],r[t]))>0&&(d=-d);for(let g=1;g<=t;g++)r[g].applyMatrix4(c.makeRotationAxis(s[g],d*g)),a[g].crossVectors(s[g],r[g])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){const t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}}class Wc extends li{constructor(t=0,e=0,i=1,s=1,r=0,a=Math.PI*2,o=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=i,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=c}getPoint(t,e=new mt){const i=e,s=Math.PI*2;let r=this.aEndAngle-this.aStartAngle;const a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);const o=this.aStartAngle+t*r;let c=this.aX+this.xRadius*Math.cos(o),l=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){const h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),f=c-this.aX,d=l-this.aY;c=f*h-d*u+this.aX,l=f*u+d*h+this.aY}return i.set(c,l)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){const t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}}class Od extends Wc{constructor(t,e,i,s,r,a){super(t,e,i,i,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}}function qc(){let n=0,t=0,e=0,i=0;function s(r,a,o,c){n=r,t=o,e=-3*r+3*a-2*o-c,i=2*r-2*a+o+c}return{initCatmullRom:function(r,a,o,c,l){s(a,o,l*(o-r),l*(c-a))},initNonuniformCatmullRom:function(r,a,o,c,l,h,u){let f=(a-r)/l-(o-r)/(l+h)+(o-a)/h,d=(o-a)/h-(c-a)/(h+u)+(c-o)/u;f*=h,d*=h,s(a,o,f,d)},calc:function(r){const a=r*r,o=a*r;return n+t*r+e*a+i*o}}}const la=new L,xo=new qc,yo=new qc,Mo=new qc;class kd extends li{constructor(t=[],e=!1,i="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=i,this.tension=s}getPoint(t,e=new L){const i=e,s=this.points,r=s.length,a=(r-(this.closed?0:1))*t;let o=Math.floor(a),c=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:c===0&&o===r-1&&(o=r-2,c=1);let l,h;this.closed||o>0?l=s[(o-1)%r]:(la.subVectors(s[0],s[1]).add(s[0]),l=la);const u=s[o%r],f=s[(o+1)%r];if(this.closed||o+2<r?h=s[(o+2)%r]:(la.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=la),this.curveType==="centripetal"||this.curveType==="chordal"){const d=this.curveType==="chordal"?.5:.25;let g=Math.pow(l.distanceToSquared(u),d),_=Math.pow(u.distanceToSquared(f),d),m=Math.pow(f.distanceToSquared(h),d);_<1e-4&&(_=1),g<1e-4&&(g=_),m<1e-4&&(m=_),xo.initNonuniformCatmullRom(l.x,u.x,f.x,h.x,g,_,m),yo.initNonuniformCatmullRom(l.y,u.y,f.y,h.y,g,_,m),Mo.initNonuniformCatmullRom(l.z,u.z,f.z,h.z,g,_,m)}else this.curveType==="catmullrom"&&(xo.initCatmullRom(l.x,u.x,f.x,h.x,this.tension),yo.initCatmullRom(l.y,u.y,f.y,h.y,this.tension),Mo.initCatmullRom(l.z,u.z,f.z,h.z,this.tension));return i.set(xo.calc(c),yo.calc(c),Mo.calc(c)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){const s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){const s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){const s=t.points[e];this.points.push(new L().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}}function Fl(n,t,e,i,s){const r=(i-t)*.5,a=(s-e)*.5,o=n*n,c=n*o;return(2*e-2*i+r+a)*c+(-3*e+3*i-2*r-a)*o+r*n+e}function zd(n,t){const e=1-n;return e*e*t}function Bd(n,t){return 2*(1-n)*n*t}function Hd(n,t){return n*n*t}function hr(n,t,e,i){return zd(n,t)+Bd(n,e)+Hd(n,i)}function Vd(n,t){const e=1-n;return e*e*e*t}function Gd(n,t){const e=1-n;return 3*e*e*n*t}function Wd(n,t){return 3*(1-n)*n*n*t}function qd(n,t){return n*n*n*t}function fr(n,t,e,i,s){return Vd(n,t)+Gd(n,e)+Wd(n,i)+qd(n,s)}class fh extends li{constructor(t=new mt,e=new mt,i=new mt,s=new mt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=i,this.v3=s}getPoint(t,e=new mt){const i=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return i.set(fr(t,s.x,r.x,a.x,o.x),fr(t,s.y,r.y,a.y,o.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class Xd extends li{constructor(t=new L,e=new L,i=new L,s=new L){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=i,this.v3=s}getPoint(t,e=new L){const i=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return i.set(fr(t,s.x,r.x,a.x,o.x),fr(t,s.y,r.y,a.y,o.y),fr(t,s.z,r.z,a.z,o.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class dh extends li{constructor(t=new mt,e=new mt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new mt){const i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new mt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Yd extends li{constructor(t=new L,e=new L){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new L){const i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new L){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class ph extends li{constructor(t=new mt,e=new mt,i=new mt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new mt){const i=e,s=this.v0,r=this.v1,a=this.v2;return i.set(hr(t,s.x,r.x,a.x),hr(t,s.y,r.y,a.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Kd extends li{constructor(t=new L,e=new L,i=new L){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new L){const i=e,s=this.v0,r=this.v1,a=this.v2;return i.set(hr(t,s.x,r.x,a.x),hr(t,s.y,r.y,a.y),hr(t,s.z,r.z,a.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class mh extends li{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new mt){const i=e,s=this.points,r=(s.length-1)*t,a=Math.floor(r),o=r-a,c=s[a===0?a:a-1],l=s[a],h=s[a>s.length-2?s.length-1:a+1],u=s[a>s.length-3?s.length-1:a+2];return i.set(Fl(o,c.x,l.x,h.x,u.x),Fl(o,c.y,l.y,h.y,u.y)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){const s=t.points[e];this.points.push(s.clone())}return this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){const s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){const s=t.points[e];this.points.push(new mt().fromArray(s))}return this}}var Mc=Object.freeze({__proto__:null,ArcCurve:Od,CatmullRomCurve3:kd,CubicBezierCurve:fh,CubicBezierCurve3:Xd,EllipseCurve:Wc,LineCurve:dh,LineCurve3:Yd,QuadraticBezierCurve:ph,QuadraticBezierCurve3:Kd,SplineCurve:mh});class $d extends li{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){const t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){const i=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Mc[i](e,t))}return this}getPoint(t,e){const i=t*this.getLength(),s=this.getCurveLengths();let r=0;for(;r<s.length;){if(s[r]>=i){const a=s[r]-i,o=this.curves[r],c=o.getLength(),l=c===0?0:1-a/c;return o.getPointAt(l,e)}r++}return null}getLength(){const t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const t=[];let e=0;for(let i=0,s=this.curves.length;i<s;i++)e+=this.curves[i].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){const e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){const e=[];let i;for(let s=0,r=this.curves;s<r.length;s++){const a=r[s],o=a.isEllipseCurve?t*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?t*a.points.length:t,c=a.getPoints(o);for(let l=0;l<c.length;l++){const h=c[l];i&&i.equals(h)||(e.push(h),i=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){const s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this}toJSON(){const t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,i=this.curves.length;e<i;e++){const s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){const s=t.curves[e];this.curves.push(new Mc[s.type]().fromJSON(s))}return this}}class Ol extends $d{constructor(t){super(),this.type="Path",this.currentPoint=new mt,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,i=t.length;e<i;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){const i=new dh(this.currentPoint.clone(),new mt(t,e));return this.curves.push(i),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,i,s){const r=new ph(this.currentPoint.clone(),new mt(t,e),new mt(i,s));return this.curves.push(r),this.currentPoint.set(i,s),this}bezierCurveTo(t,e,i,s,r,a){const o=new fh(this.currentPoint.clone(),new mt(t,e),new mt(i,s),new mt(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(t){const e=[this.currentPoint.clone()].concat(t),i=new mh(e);return this.curves.push(i),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,i,s,r,a){const o=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(t+o,e+c,i,s,r,a),this}absarc(t,e,i,s,r,a){return this.absellipse(t,e,i,i,s,r,a),this}ellipse(t,e,i,s,r,a,o,c){const l=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+l,e+h,i,s,r,a,o,c),this}absellipse(t,e,i,s,r,a,o,c){const l=new Wc(t,e,i,s,r,a,o,c);if(this.curves.length>0){const u=l.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(l);const h=l.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){const t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}}class Oa extends Ol{constructor(t){super(t),this.uuid=ii(),this.type="Shape",this.holes=[]}getPointsHoles(t){const e=[];for(let i=0,s=this.holes.length;i<s;i++)e[i]=this.holes[i].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,i=t.holes.length;e<i;e++){const s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){const t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,i=this.holes.length;e<i;e++){const s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,i=t.holes.length;e<i;e++){const s=t.holes[e];this.holes.push(new Ol().fromJSON(s))}return this}}function Zd(n,t,e=2){const i=t&&t.length,s=i?t[0]*e:n.length;let r=gh(n,0,s,e,!0);const a=[];if(!r||r.next===r.prev)return a;let o,c,l;if(i&&(r=ep(n,t,r,e)),n.length>80*e){o=1/0,c=1/0;let h=-1/0,u=-1/0;for(let f=e;f<s;f+=e){const d=n[f],g=n[f+1];d<o&&(o=d),g<c&&(c=g),d>h&&(h=d),g>u&&(u=g)}l=Math.max(h-o,u-c),l=l!==0?32767/l:0}return wr(r,a,e,o,c,l,0),a}function gh(n,t,e,i,s){let r;if(s===fp(n,t,e,i)>0)for(let a=t;a<e;a+=i)r=kl(a/i|0,n[a],n[a+1],r);else for(let a=e-i;a>=t;a-=i)r=kl(a/i|0,n[a],n[a+1],r);return r&&ks(r,r.next)&&(Tr(r),r=r.next),r}function ns(n,t){if(!n)return n;t||(t=n);let e=n,i;do if(i=!1,!e.steiner&&(ks(e,e.next)||Xe(e.prev,e,e.next)===0)){if(Tr(e),e=t=e.prev,e===e.next)break;i=!0}else e=e.next;while(i||e!==t);return t}function wr(n,t,e,i,s,r,a){if(!n)return;!a&&r&&ap(n,i,s,r);let o=n;for(;n.prev!==n.next;){const c=n.prev,l=n.next;if(r?jd(n,i,s,r):Jd(n)){t.push(c.i,n.i,l.i),Tr(n),n=l.next,o=l.next;continue}if(n=l,n===o){a?a===1?(n=Qd(ns(n),t),wr(n,t,e,i,s,r,2)):a===2&&tp(n,t,e,i,s,r):wr(ns(n),t,e,i,s,r,1);break}}}function Jd(n){const t=n.prev,e=n,i=n.next;if(Xe(t,e,i)>=0)return!1;const s=t.x,r=e.x,a=i.x,o=t.y,c=e.y,l=i.y,h=Math.min(s,r,a),u=Math.min(o,c,l),f=Math.max(s,r,a),d=Math.max(o,c,l);let g=i.next;for(;g!==t;){if(g.x>=h&&g.x<=f&&g.y>=u&&g.y<=d&&sr(s,o,r,c,a,l,g.x,g.y)&&Xe(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function jd(n,t,e,i){const s=n.prev,r=n,a=n.next;if(Xe(s,r,a)>=0)return!1;const o=s.x,c=r.x,l=a.x,h=s.y,u=r.y,f=a.y,d=Math.min(o,c,l),g=Math.min(h,u,f),_=Math.max(o,c,l),m=Math.max(h,u,f),p=Sc(d,g,t,e,i),b=Sc(_,m,t,e,i);let M=n.prevZ,v=n.nextZ;for(;M&&M.z>=p&&v&&v.z<=b;){if(M.x>=d&&M.x<=_&&M.y>=g&&M.y<=m&&M!==s&&M!==a&&sr(o,h,c,u,l,f,M.x,M.y)&&Xe(M.prev,M,M.next)>=0||(M=M.prevZ,v.x>=d&&v.x<=_&&v.y>=g&&v.y<=m&&v!==s&&v!==a&&sr(o,h,c,u,l,f,v.x,v.y)&&Xe(v.prev,v,v.next)>=0))return!1;v=v.nextZ}for(;M&&M.z>=p;){if(M.x>=d&&M.x<=_&&M.y>=g&&M.y<=m&&M!==s&&M!==a&&sr(o,h,c,u,l,f,M.x,M.y)&&Xe(M.prev,M,M.next)>=0)return!1;M=M.prevZ}for(;v&&v.z<=b;){if(v.x>=d&&v.x<=_&&v.y>=g&&v.y<=m&&v!==s&&v!==a&&sr(o,h,c,u,l,f,v.x,v.y)&&Xe(v.prev,v,v.next)>=0)return!1;v=v.nextZ}return!0}function Qd(n,t){let e=n;do{const i=e.prev,s=e.next.next;!ks(i,s)&&_h(i,e,e.next,s)&&Er(i,s)&&Er(s,i)&&(t.push(i.i,e.i,s.i),Tr(e),Tr(e.next),e=n=s),e=e.next}while(e!==n);return ns(e)}function tp(n,t,e,i,s,r){let a=n;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&lp(a,o)){let c=xh(a,o);a=ns(a,a.next),c=ns(c,c.next),wr(a,t,e,i,s,r,0),wr(c,t,e,i,s,r,0);return}o=o.next}a=a.next}while(a!==n)}function ep(n,t,e,i){const s=[];for(let r=0,a=t.length;r<a;r++){const o=t[r]*i,c=r<a-1?t[r+1]*i:n.length,l=gh(n,o,c,i,!1);l===l.next&&(l.steiner=!0),s.push(cp(l))}s.sort(np);for(let r=0;r<s.length;r++)e=ip(s[r],e);return e}function np(n,t){let e=n.x-t.x;if(e===0&&(e=n.y-t.y,e===0)){const i=(n.next.y-n.y)/(n.next.x-n.x),s=(t.next.y-t.y)/(t.next.x-t.x);e=i-s}return e}function ip(n,t){const e=sp(n,t);if(!e)return t;const i=xh(e,n);return ns(i,i.next),ns(e,e.next)}function sp(n,t){let e=t;const i=n.x,s=n.y;let r=-1/0,a;if(ks(n,e))return e;do{if(ks(n,e.next))return e.next;if(s<=e.y&&s>=e.next.y&&e.next.y!==e.y){const u=e.x+(s-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(u<=i&&u>r&&(r=u,a=e.x<e.next.x?e:e.next,u===i))return a}e=e.next}while(e!==t);if(!a)return null;const o=a,c=a.x,l=a.y;let h=1/0;e=a;do{if(i>=e.x&&e.x>=c&&i!==e.x&&vh(s<l?i:r,s,c,l,s<l?r:i,s,e.x,e.y)){const u=Math.abs(s-e.y)/(i-e.x);Er(e,n)&&(u<h||u===h&&(e.x>a.x||e.x===a.x&&rp(a,e)))&&(a=e,h=u)}e=e.next}while(e!==o);return a}function rp(n,t){return Xe(n.prev,n,t.prev)<0&&Xe(t.next,n,n.next)<0}function ap(n,t,e,i){let s=n;do s.z===0&&(s.z=Sc(s.x,s.y,t,e,i)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==n);s.prevZ.nextZ=null,s.prevZ=null,op(s)}function op(n){let t,e=1;do{let i=n,s;n=null;let r=null;for(t=0;i;){t++;let a=i,o=0;for(let l=0;l<e&&(o++,a=a.nextZ,!!a);l++);let c=e;for(;o>0||c>0&&a;)o!==0&&(c===0||!a||i.z<=a.z)?(s=i,i=i.nextZ,o--):(s=a,a=a.nextZ,c--),r?r.nextZ=s:n=s,s.prevZ=r,r=s;i=a}r.nextZ=null,e*=2}while(t>1);return n}function Sc(n,t,e,i,s){return n=(n-e)*s|0,t=(t-i)*s|0,n=(n|n<<8)&16711935,n=(n|n<<4)&252645135,n=(n|n<<2)&858993459,n=(n|n<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,n|t<<1}function cp(n){let t=n,e=n;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==n);return e}function vh(n,t,e,i,s,r,a,o){return(s-a)*(t-o)>=(n-a)*(r-o)&&(n-a)*(i-o)>=(e-a)*(t-o)&&(e-a)*(r-o)>=(s-a)*(i-o)}function sr(n,t,e,i,s,r,a,o){return!(n===a&&t===o)&&vh(n,t,e,i,s,r,a,o)}function lp(n,t){return n.next.i!==t.i&&n.prev.i!==t.i&&!up(n,t)&&(Er(n,t)&&Er(t,n)&&hp(n,t)&&(Xe(n.prev,n,t.prev)||Xe(n,t.prev,t))||ks(n,t)&&Xe(n.prev,n,n.next)>0&&Xe(t.prev,t,t.next)>0)}function Xe(n,t,e){return(t.y-n.y)*(e.x-t.x)-(t.x-n.x)*(e.y-t.y)}function ks(n,t){return n.x===t.x&&n.y===t.y}function _h(n,t,e,i){const s=ha(Xe(n,t,e)),r=ha(Xe(n,t,i)),a=ha(Xe(e,i,n)),o=ha(Xe(e,i,t));return!!(s!==r&&a!==o||s===0&&ua(n,e,t)||r===0&&ua(n,i,t)||a===0&&ua(e,n,i)||o===0&&ua(e,t,i))}function ua(n,t,e){return t.x<=Math.max(n.x,e.x)&&t.x>=Math.min(n.x,e.x)&&t.y<=Math.max(n.y,e.y)&&t.y>=Math.min(n.y,e.y)}function ha(n){return n>0?1:n<0?-1:0}function up(n,t){let e=n;do{if(e.i!==n.i&&e.next.i!==n.i&&e.i!==t.i&&e.next.i!==t.i&&_h(e,e.next,n,t))return!0;e=e.next}while(e!==n);return!1}function Er(n,t){return Xe(n.prev,n,n.next)<0?Xe(n,t,n.next)>=0&&Xe(n,n.prev,t)>=0:Xe(n,t,n.prev)<0||Xe(n,n.next,t)<0}function hp(n,t){let e=n,i=!1;const s=(n.x+t.x)/2,r=(n.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(i=!i),e=e.next;while(e!==n);return i}function xh(n,t){const e=bc(n.i,n.x,n.y),i=bc(t.i,t.x,t.y),s=n.next,r=t.prev;return n.next=t,t.prev=n,e.next=s,s.prev=e,i.next=e,e.prev=i,r.next=i,i.prev=r,i}function kl(n,t,e,i){const s=bc(n,t,e);return i?(s.next=i.next,s.prev=i,i.next.prev=s,i.next=s):(s.prev=s,s.next=s),s}function Tr(n){n.next.prev=n.prev,n.prev.next=n.next,n.prevZ&&(n.prevZ.nextZ=n.nextZ),n.nextZ&&(n.nextZ.prevZ=n.prevZ)}function bc(n,t,e){return{i:n,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function fp(n,t,e,i){let s=0;for(let r=t,a=e-i;r<e;r+=i)s+=(n[a]-n[r])*(n[r+1]+n[a+1]),a=r;return s}class dp{static triangulate(t,e,i=2){return Zd(t,e,i)}}class Rs{static area(t){const e=t.length;let i=0;for(let s=e-1,r=0;r<e;s=r++)i+=t[s].x*t[r].y-t[r].x*t[s].y;return i*.5}static isClockWise(t){return Rs.area(t)<0}static triangulateShape(t,e){const i=[],s=[],r=[];zl(t),Bl(i,t);let a=t.length;e.forEach(zl);for(let c=0;c<e.length;c++)s.push(a),a+=e[c].length,Bl(i,e[c]);const o=dp.triangulate(i,s);for(let c=0;c<o.length;c+=3)r.push(o.slice(c,c+3));return r}}function zl(n){const t=n.length;t>2&&n[t-1].equals(n[0])&&n.pop()}function Bl(n,t){for(let e=0;e<t.length;e++)n.push(t[e].x),n.push(t[e].y)}class Dr extends sn{constructor(t=new Oa([new mt(.5,.5),new mt(-.5,.5),new mt(-.5,-.5),new mt(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];const i=this,s=[],r=[];for(let o=0,c=t.length;o<c;o++){const l=t[o];a(l)}this.setAttribute("position",new Ee(s,3)),this.setAttribute("uv",new Ee(r,2)),this.computeVertexNormals();function a(o){const c=[],l=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,u=e.depth!==void 0?e.depth:1;let f=e.bevelEnabled!==void 0?e.bevelEnabled:!0,d=e.bevelThickness!==void 0?e.bevelThickness:.2,g=e.bevelSize!==void 0?e.bevelSize:d-.1,_=e.bevelOffset!==void 0?e.bevelOffset:0,m=e.bevelSegments!==void 0?e.bevelSegments:3;const p=e.extrudePath,b=e.UVGenerator!==void 0?e.UVGenerator:pp;let M,v=!1,T,E,R,C;p&&(M=p.getSpacedPoints(h),v=!0,f=!1,T=p.computeFrenetFrames(h,!1),E=new L,R=new L,C=new L),f||(m=0,d=0,g=0,_=0);const S=o.extractPoints(l);let y=S.shape;const P=S.holes;if(!Rs.isClockWise(y)){y=y.reverse();for(let ot=0,rt=P.length;ot<rt;ot++){const nt=P[ot];Rs.isClockWise(nt)&&(P[ot]=nt.reverse())}}function V(ot){const nt=10000000000000001e-36;let st=ot[0];for(let yt=1;yt<=ot.length;yt++){const ft=yt%ot.length,wt=ot[ft],jt=wt.x-st.x,Ot=wt.y-st.y,A=jt*jt+Ot*Ot,x=Math.max(Math.abs(wt.x),Math.abs(wt.y),Math.abs(st.x),Math.abs(st.y)),z=nt*x*x;if(A<=z){ot.splice(ft,1),yt--;continue}st=wt}}V(y),P.forEach(V);const J=P.length,K=y;for(let ot=0;ot<J;ot++){const rt=P[ot];y=y.concat(rt)}function N(ot,rt,nt){return rt||console.error("THREE.ExtrudeGeometry: vec does not exist"),ot.clone().addScaledVector(rt,nt)}const F=y.length;function W(ot,rt,nt){let st,yt,ft;const wt=ot.x-rt.x,jt=ot.y-rt.y,Ot=nt.x-ot.x,A=nt.y-ot.y,x=wt*wt+jt*jt,z=wt*A-jt*Ot;if(Math.abs(z)>Number.EPSILON){const O=Math.sqrt(x),Q=Math.sqrt(Ot*Ot+A*A),Y=rt.x-jt/O,Rt=rt.y+wt/O,ct=nt.x-A/Q,It=nt.y+Ot/Q,Nt=((ct-Y)*A-(It-Rt)*Ot)/(wt*A-jt*Ot);st=Y+wt*Nt-ot.x,yt=Rt+jt*Nt-ot.y;const lt=st*st+yt*yt;if(lt<=2)return new mt(st,yt);ft=Math.sqrt(lt/2)}else{let O=!1;wt>Number.EPSILON?Ot>Number.EPSILON&&(O=!0):wt<-Number.EPSILON?Ot<-Number.EPSILON&&(O=!0):Math.sign(jt)===Math.sign(A)&&(O=!0),O?(st=-jt,yt=wt,ft=Math.sqrt(x)):(st=wt,yt=jt,ft=Math.sqrt(x/2))}return new mt(st/ft,yt/ft)}const _t=[];for(let ot=0,rt=K.length,nt=rt-1,st=ot+1;ot<rt;ot++,nt++,st++)nt===rt&&(nt=0),st===rt&&(st=0),_t[ot]=W(K[ot],K[nt],K[st]);const St=[];let xt,Jt=_t.concat();for(let ot=0,rt=J;ot<rt;ot++){const nt=P[ot];xt=[];for(let st=0,yt=nt.length,ft=yt-1,wt=st+1;st<yt;st++,ft++,wt++)ft===yt&&(ft=0),wt===yt&&(wt=0),xt[st]=W(nt[st],nt[ft],nt[wt]);St.push(xt),Jt=Jt.concat(xt)}let re;if(m===0)re=Rs.triangulateShape(K,P);else{const ot=[],rt=[];for(let nt=0;nt<m;nt++){const st=nt/m,yt=d*Math.cos(st*Math.PI/2),ft=g*Math.sin(st*Math.PI/2)+_;for(let wt=0,jt=K.length;wt<jt;wt++){const Ot=N(K[wt],_t[wt],ft);Pt(Ot.x,Ot.y,-yt),st===0&&ot.push(Ot)}for(let wt=0,jt=J;wt<jt;wt++){const Ot=P[wt];xt=St[wt];const A=[];for(let x=0,z=Ot.length;x<z;x++){const O=N(Ot[x],xt[x],ft);Pt(O.x,O.y,-yt),st===0&&A.push(O)}st===0&&rt.push(A)}}re=Rs.triangulateShape(ot,rt)}const fe=re.length,At=g+_;for(let ot=0;ot<F;ot++){const rt=f?N(y[ot],Jt[ot],At):y[ot];v?(R.copy(T.normals[0]).multiplyScalar(rt.x),E.copy(T.binormals[0]).multiplyScalar(rt.y),C.copy(M[0]).add(R).add(E),Pt(C.x,C.y,C.z)):Pt(rt.x,rt.y,0)}for(let ot=1;ot<=h;ot++)for(let rt=0;rt<F;rt++){const nt=f?N(y[rt],Jt[rt],At):y[rt];v?(R.copy(T.normals[ot]).multiplyScalar(nt.x),E.copy(T.binormals[ot]).multiplyScalar(nt.y),C.copy(M[ot]).add(R).add(E),Pt(C.x,C.y,C.z)):Pt(nt.x,nt.y,u/h*ot)}for(let ot=m-1;ot>=0;ot--){const rt=ot/m,nt=d*Math.cos(rt*Math.PI/2),st=g*Math.sin(rt*Math.PI/2)+_;for(let yt=0,ft=K.length;yt<ft;yt++){const wt=N(K[yt],_t[yt],st);Pt(wt.x,wt.y,u+nt)}for(let yt=0,ft=P.length;yt<ft;yt++){const wt=P[yt];xt=St[yt];for(let jt=0,Ot=wt.length;jt<Ot;jt++){const A=N(wt[jt],xt[jt],st);v?Pt(A.x,A.y+M[h-1].y,M[h-1].x+nt):Pt(A.x,A.y,u+nt)}}}X(),et();function X(){const ot=s.length/3;if(f){let rt=0,nt=F*rt;for(let st=0;st<fe;st++){const yt=re[st];bt(yt[2]+nt,yt[1]+nt,yt[0]+nt)}rt=h+m*2,nt=F*rt;for(let st=0;st<fe;st++){const yt=re[st];bt(yt[0]+nt,yt[1]+nt,yt[2]+nt)}}else{for(let rt=0;rt<fe;rt++){const nt=re[rt];bt(nt[2],nt[1],nt[0])}for(let rt=0;rt<fe;rt++){const nt=re[rt];bt(nt[0]+F*h,nt[1]+F*h,nt[2]+F*h)}}i.addGroup(ot,s.length/3-ot,0)}function et(){const ot=s.length/3;let rt=0;dt(K,rt),rt+=K.length;for(let nt=0,st=P.length;nt<st;nt++){const yt=P[nt];dt(yt,rt),rt+=yt.length}i.addGroup(ot,s.length/3-ot,1)}function dt(ot,rt){let nt=ot.length;for(;--nt>=0;){const st=nt;let yt=nt-1;yt<0&&(yt=ot.length-1);for(let ft=0,wt=h+m*2;ft<wt;ft++){const jt=F*ft,Ot=F*(ft+1),A=rt+st+jt,x=rt+yt+jt,z=rt+yt+Ot,O=rt+st+Ot;le(A,x,z,O)}}}function Pt(ot,rt,nt){c.push(ot),c.push(rt),c.push(nt)}function bt(ot,rt,nt){Te(ot),Te(rt),Te(nt);const st=s.length/3,yt=b.generateTopUV(i,s,st-3,st-2,st-1);I(yt[0]),I(yt[1]),I(yt[2])}function le(ot,rt,nt,st){Te(ot),Te(rt),Te(st),Te(rt),Te(nt),Te(st);const yt=s.length/3,ft=b.generateSideWallUV(i,s,yt-6,yt-3,yt-2,yt-1);I(ft[0]),I(ft[1]),I(ft[3]),I(ft[1]),I(ft[2]),I(ft[3])}function Te(ot){s.push(c[ot*3+0]),s.push(c[ot*3+1]),s.push(c[ot*3+2])}function I(ot){r.push(ot.x),r.push(ot.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON(),e=this.parameters.shapes,i=this.parameters.options;return mp(e,i,t)}static fromJSON(t,e){const i=[];for(let r=0,a=t.shapes.length;r<a;r++){const o=e[t.shapes[r]];i.push(o)}const s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new Mc[s.type]().fromJSON(s)),new Dr(i,t.options)}}const pp={generateTopUV:function(n,t,e,i,s){const r=t[e*3],a=t[e*3+1],o=t[i*3],c=t[i*3+1],l=t[s*3],h=t[s*3+1];return[new mt(r,a),new mt(o,c),new mt(l,h)]},generateSideWallUV:function(n,t,e,i,s,r){const a=t[e*3],o=t[e*3+1],c=t[e*3+2],l=t[i*3],h=t[i*3+1],u=t[i*3+2],f=t[s*3],d=t[s*3+1],g=t[s*3+2],_=t[r*3],m=t[r*3+1],p=t[r*3+2];return Math.abs(o-h)<Math.abs(a-l)?[new mt(a,1-c),new mt(l,1-u),new mt(f,1-g),new mt(_,1-p)]:[new mt(o,1-c),new mt(h,1-u),new mt(d,1-g),new mt(m,1-p)]}};function mp(n,t,e){if(e.shapes=[],Array.isArray(n))for(let i=0,s=n.length;i<s;i++){const r=n[i];e.shapes.push(r.uuid)}else e.shapes.push(n.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}class Cs extends Ir{constructor(t=1,e=0){const i=(1+Math.sqrt(5))/2,s=[-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new Cs(t.radius,t.detail)}}class Xc extends sn{constructor(t=[new mt(0,-.5),new mt(.5,0),new mt(0,.5)],e=12,i=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:i,phiLength:s},e=Math.floor(e),s=xe(s,0,Math.PI*2);const r=[],a=[],o=[],c=[],l=[],h=1/e,u=new L,f=new mt,d=new L,g=new L,_=new L;let m=0,p=0;for(let b=0;b<=t.length-1;b++)switch(b){case 0:m=t[b+1].x-t[b].x,p=t[b+1].y-t[b].y,d.x=p*1,d.y=-m,d.z=p*0,_.copy(d),d.normalize(),c.push(d.x,d.y,d.z);break;case t.length-1:c.push(_.x,_.y,_.z);break;default:m=t[b+1].x-t[b].x,p=t[b+1].y-t[b].y,d.x=p*1,d.y=-m,d.z=p*0,g.copy(d),d.x+=_.x,d.y+=_.y,d.z+=_.z,d.normalize(),c.push(d.x,d.y,d.z),_.copy(g)}for(let b=0;b<=e;b++){const M=i+b*h*s,v=Math.sin(M),T=Math.cos(M);for(let E=0;E<=t.length-1;E++){u.x=t[E].x*v,u.y=t[E].y,u.z=t[E].x*T,a.push(u.x,u.y,u.z),f.x=b/e,f.y=E/(t.length-1),o.push(f.x,f.y);const R=c[3*E+0]*v,C=c[3*E+1],S=c[3*E+0]*T;l.push(R,C,S)}}for(let b=0;b<e;b++)for(let M=0;M<t.length-1;M++){const v=M+b*t.length,T=v,E=v+t.length,R=v+t.length+1,C=v+1;r.push(T,E,C),r.push(R,C,E)}this.setIndex(r),this.setAttribute("position",new Ee(a,3)),this.setAttribute("uv",new Ee(o,2)),this.setAttribute("normal",new Ee(l,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Xc(t.points,t.segments,t.phiStart,t.phiLength)}}class tn extends Ir{constructor(t=1,e=0){const i=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],s=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(i,s,t,e),this.type="OctahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new tn(t.radius,t.detail)}}class Ni extends sn{constructor(t=1,e=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:s};const r=t/2,a=e/2,o=Math.floor(i),c=Math.floor(s),l=o+1,h=c+1,u=t/o,f=e/c,d=[],g=[],_=[],m=[];for(let p=0;p<h;p++){const b=p*f-a;for(let M=0;M<l;M++){const v=M*u-r;g.push(v,-b,0),_.push(0,0,1),m.push(M/o),m.push(1-p/c)}}for(let p=0;p<c;p++)for(let b=0;b<o;b++){const M=b+l*p,v=b+l*(p+1),T=b+1+l*(p+1),E=b+1+l*p;d.push(M,v,E),d.push(v,T,E)}this.setIndex(d),this.setAttribute("position",new Ee(g,3)),this.setAttribute("normal",new Ee(_,3)),this.setAttribute("uv",new Ee(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Ni(t.width,t.height,t.widthSegments,t.heightSegments)}}class Mi extends sn{constructor(t=.5,e=1,i=32,s=1,r=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:i,phiSegments:s,thetaStart:r,thetaLength:a},i=Math.max(3,i),s=Math.max(1,s);const o=[],c=[],l=[],h=[];let u=t;const f=(e-t)/s,d=new L,g=new mt;for(let _=0;_<=s;_++){for(let m=0;m<=i;m++){const p=r+m/i*a;d.x=u*Math.cos(p),d.y=u*Math.sin(p),c.push(d.x,d.y,d.z),l.push(0,0,1),g.x=(d.x/e+1)/2,g.y=(d.y/e+1)/2,h.push(g.x,g.y)}u+=f}for(let _=0;_<s;_++){const m=_*(i+1);for(let p=0;p<i;p++){const b=p+m,M=b,v=b+i+1,T=b+i+2,E=b+1;o.push(M,v,E),o.push(v,T,E)}}this.setIndex(o),this.setAttribute("position",new Ee(c,3)),this.setAttribute("normal",new Ee(l,3)),this.setAttribute("uv",new Ee(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Mi(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}}class Pe extends sn{constructor(t=1,e=32,i=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:i,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),i=Math.max(2,Math.floor(i));const c=Math.min(a+o,Math.PI);let l=0;const h=[],u=new L,f=new L,d=[],g=[],_=[],m=[];for(let p=0;p<=i;p++){const b=[],M=p/i;let v=0;p===0&&a===0?v=.5/e:p===i&&c===Math.PI&&(v=-.5/e);for(let T=0;T<=e;T++){const E=T/e;u.x=-t*Math.cos(s+E*r)*Math.sin(a+M*o),u.y=t*Math.cos(a+M*o),u.z=t*Math.sin(s+E*r)*Math.sin(a+M*o),g.push(u.x,u.y,u.z),f.copy(u).normalize(),_.push(f.x,f.y,f.z),m.push(E+v,1-M),b.push(l++)}h.push(b)}for(let p=0;p<i;p++)for(let b=0;b<e;b++){const M=h[p][b+1],v=h[p][b],T=h[p+1][b],E=h[p+1][b+1];(p!==0||a>0)&&d.push(M,v,E),(p!==i-1||c<Math.PI)&&d.push(v,T,E)}this.setIndex(d),this.setAttribute("position",new Ee(g,3)),this.setAttribute("normal",new Ee(_,3)),this.setAttribute("uv",new Ee(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Pe(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}}class Be extends sn{constructor(t=1,e=.4,i=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:i,tubularSegments:s,arc:r},i=Math.floor(i),s=Math.floor(s);const a=[],o=[],c=[],l=[],h=new L,u=new L,f=new L;for(let d=0;d<=i;d++)for(let g=0;g<=s;g++){const _=g/s*r,m=d/i*Math.PI*2;u.x=(t+e*Math.cos(m))*Math.cos(_),u.y=(t+e*Math.cos(m))*Math.sin(_),u.z=e*Math.sin(m),o.push(u.x,u.y,u.z),h.x=t*Math.cos(_),h.y=t*Math.sin(_),f.subVectors(u,h).normalize(),c.push(f.x,f.y,f.z),l.push(g/s),l.push(d/i)}for(let d=1;d<=i;d++)for(let g=1;g<=s;g++){const _=(s+1)*d+g-1,m=(s+1)*(d-1)+g-1,p=(s+1)*(d-1)+g,b=(s+1)*d+g;a.push(_,m,b),a.push(m,p,b)}this.setIndex(a),this.setAttribute("position",new Ee(o,3)),this.setAttribute("normal",new Ee(c,3)),this.setAttribute("uv",new Ee(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Be(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}}class gp extends ss{constructor(t){super(),this.isMeshToonMaterial=!0,this.defines={TOON:""},this.type="MeshToonMaterial",this.color=new Yt(16777215),this.map=null,this.gradientMap=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Yt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Ku,this.normalScale=new mt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.alphaMap=null,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.gradientMap=t.gradientMap,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.alphaMap=t.alphaMap,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}class vp extends ss{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Lf,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class _p extends ss{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}class Yc extends Je{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Yt(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){const e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}}class xp extends Yc{constructor(t,e,i){super(t,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Je.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Yt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}}const So=new De,Hl=new L,Vl=new L;class yh{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new mt(512,512),this.mapType=ai,this.map=null,this.mapPass=null,this.matrix=new De,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Vc,this._frameExtents=new mt(1,1),this._viewportCount=1,this._viewports=[new Fe(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){const e=this.camera,i=this.matrix;Hl.setFromMatrixPosition(t.matrixWorld),e.position.copy(Hl),Vl.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Vl),e.updateMatrixWorld(),So.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(So,e.coordinateSystem,e.reversedDepth),e.reversedDepth?i.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(So)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}}const Gl=new De,ir=new L,bo=new L;class yp extends yh{constructor(){super(new In(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new mt(4,2),this._viewportCount=6,this._viewports=[new Fe(2,1,1,1),new Fe(0,1,1,1),new Fe(3,1,1,1),new Fe(1,1,1,1),new Fe(3,0,1,1),new Fe(1,0,1,1)],this._cubeDirections=[new L(1,0,0),new L(-1,0,0),new L(0,0,1),new L(0,0,-1),new L(0,1,0),new L(0,-1,0)],this._cubeUps=[new L(0,1,0),new L(0,1,0),new L(0,1,0),new L(0,1,0),new L(0,0,1),new L(0,0,-1)]}updateMatrices(t,e=0){const i=this.camera,s=this.matrix,r=t.distance||i.far;r!==i.far&&(i.far=r,i.updateProjectionMatrix()),ir.setFromMatrixPosition(t.matrixWorld),i.position.copy(ir),bo.copy(i.position),bo.add(this._cubeDirections[e]),i.up.copy(this._cubeUps[e]),i.lookAt(bo),i.updateMatrixWorld(),s.makeTranslation(-ir.x,-ir.y,-ir.z),Gl.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Gl,i.coordinateSystem,i.reversedDepth)}}class Mh extends Yc{constructor(t,e,i=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=s,this.shadow=new yp}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}}class Sh extends sh{constructor(t=-1,e=1,i=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2;let r=i-t,a=i+t,o=s+e,c=s-e;if(this.view!==null&&this.view.enabled){const l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,a=r+l*this.view.width,o-=h*this.view.offsetY,c=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}}class Mp extends yh{constructor(){super(new Sh(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class Wl extends Yc{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Je.DEFAULT_UP),this.updateMatrix(),this.target=new Je,this.shadow=new Mp}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}}class Sp extends In{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t}}function ql(n,t,e,i){const s=bp(i);switch(e){case qu:return n*t;case Uc:return n*t/s.components*s.byteLength;case Nc:return n*t/s.components*s.byteLength;case Yu:return n*t*2/s.components*s.byteLength;case Fc:return n*t*2/s.components*s.byteLength;case Xu:return n*t*3/s.components*s.byteLength;case Wn:return n*t*4/s.components*s.byteLength;case Oc:return n*t*4/s.components*s.byteLength;case ya:case Ma:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case Sa:case ba:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Xo:case Ko:return Math.max(n,16)*Math.max(t,8)/4;case qo:case Yo:return Math.max(n,8)*Math.max(t,8)/2;case $o:case Zo:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case Jo:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case jo:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Qo:return Math.floor((n+4)/5)*Math.floor((t+3)/4)*16;case tc:return Math.floor((n+4)/5)*Math.floor((t+4)/5)*16;case ec:return Math.floor((n+5)/6)*Math.floor((t+4)/5)*16;case nc:return Math.floor((n+5)/6)*Math.floor((t+5)/6)*16;case ic:return Math.floor((n+7)/8)*Math.floor((t+4)/5)*16;case sc:return Math.floor((n+7)/8)*Math.floor((t+5)/6)*16;case rc:return Math.floor((n+7)/8)*Math.floor((t+7)/8)*16;case ac:return Math.floor((n+9)/10)*Math.floor((t+4)/5)*16;case oc:return Math.floor((n+9)/10)*Math.floor((t+5)/6)*16;case cc:return Math.floor((n+9)/10)*Math.floor((t+7)/8)*16;case lc:return Math.floor((n+9)/10)*Math.floor((t+9)/10)*16;case uc:return Math.floor((n+11)/12)*Math.floor((t+9)/10)*16;case hc:return Math.floor((n+11)/12)*Math.floor((t+11)/12)*16;case fc:case dc:case pc:return Math.ceil(n/4)*Math.ceil(t/4)*16;case mc:case gc:return Math.ceil(n/4)*Math.ceil(t/4)*8;case vc:case _c:return Math.ceil(n/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function bp(n){switch(n){case ai:case Hu:return{byteLength:1,components:1};case _r:case Vu:case Lr:return{byteLength:2,components:1};case Ic:case Dc:return{byteLength:2,components:4};case ts:case Lc:case ei:return{byteLength:4,components:1};case Gu:case Wu:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Pc}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Pc);function bh(){let n=null,t=!1,e=null,i=null;function s(r,a){e(r,a),i=n.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(i=n.requestAnimationFrame(s),t=!0)},stop:function(){n.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){n=r}}}function wp(n){const t=new WeakMap;function e(o,c){const l=o.array,h=o.usage,u=l.byteLength,f=n.createBuffer();n.bindBuffer(c,f),n.bufferData(c,l,h),o.onUploadCallback();let d;if(l instanceof Float32Array)d=n.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)d=n.HALF_FLOAT;else if(l instanceof Uint16Array)o.isFloat16BufferAttribute?d=n.HALF_FLOAT:d=n.UNSIGNED_SHORT;else if(l instanceof Int16Array)d=n.SHORT;else if(l instanceof Uint32Array)d=n.UNSIGNED_INT;else if(l instanceof Int32Array)d=n.INT;else if(l instanceof Int8Array)d=n.BYTE;else if(l instanceof Uint8Array)d=n.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)d=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:f,type:d,bytesPerElement:l.BYTES_PER_ELEMENT,version:o.version,size:u}}function i(o,c,l){const h=c.array,u=c.updateRanges;if(n.bindBuffer(l,o),u.length===0)n.bufferSubData(l,0,h);else{u.sort((d,g)=>d.start-g.start);let f=0;for(let d=1;d<u.length;d++){const g=u[f],_=u[d];_.start<=g.start+g.count+1?g.count=Math.max(g.count,_.start+_.count-g.start):(++f,u[f]=_)}u.length=f+1;for(let d=0,g=u.length;d<g;d++){const _=u[d];n.bufferSubData(l,_.start*h.BYTES_PER_ELEMENT,h,_.start,_.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),t.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);const c=t.get(o);c&&(n.deleteBuffer(c.buffer),t.delete(o))}function a(o,c){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){const h=t.get(o);(!h||h.version<o.version)&&t.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}const l=t.get(o);if(l===void 0)t.set(o,e(o,c));else if(l.version<o.version){if(l.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(l.buffer,o,c),l.version=o.version}}return{get:s,remove:r,update:a}}var Ep=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Tp=`#ifdef USE_ALPHAHASH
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
#endif`,Ap=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Rp=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Cp=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Pp=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Lp=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,Ip=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Dp=`#ifdef USE_BATCHING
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
	vec3 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 ).rgb;
	}
#endif`,Up=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Np=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Fp=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Op=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,kp=`#ifdef USE_IRIDESCENCE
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
#endif`,zp=`#ifdef USE_BUMPMAP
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
#endif`,Bp=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Hp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Vp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Gp=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Wp=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,qp=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Xp=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Yp=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif
#ifdef USE_BATCHING_COLOR
	vec3 batchingColor = getBatchingColor( getIndirectIndex( gl_DrawID ) );
	vColor.xyz *= batchingColor.xyz;
#endif`,Kp=`#define PI 3.141592653589793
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
vec3 inverseTransformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( vec4( dir, 0.0 ) * matrix ).xyz );
}
mat3 transposeMat3( const in mat3 m ) {
	mat3 tmp;
	tmp[ 0 ] = vec3( m[ 0 ].x, m[ 1 ].x, m[ 2 ].x );
	tmp[ 1 ] = vec3( m[ 0 ].y, m[ 1 ].y, m[ 2 ].y );
	tmp[ 2 ] = vec3( m[ 0 ].z, m[ 1 ].z, m[ 2 ].z );
	return tmp;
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
} // validated`,$p=`#ifdef ENVMAP_TYPE_CUBE_UV
	#define cubeUV_minMipLevel 4.0
	#define cubeUV_minTileSize 16.0
	float getFace( vec3 direction ) {
		vec3 absDirection = abs( direction );
		float face = - 1.0;
		if ( absDirection.x > absDirection.z ) {
			if ( absDirection.x > absDirection.y )
				face = direction.x > 0.0 ? 0.0 : 3.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		} else {
			if ( absDirection.z > absDirection.y )
				face = direction.z > 0.0 ? 2.0 : 5.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		}
		return face;
	}
	vec2 getUV( vec3 direction, float face ) {
		vec2 uv;
		if ( face == 0.0 ) {
			uv = vec2( direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 1.0 ) {
			uv = vec2( - direction.x, - direction.z ) / abs( direction.y );
		} else if ( face == 2.0 ) {
			uv = vec2( - direction.x, direction.y ) / abs( direction.z );
		} else if ( face == 3.0 ) {
			uv = vec2( - direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 4.0 ) {
			uv = vec2( - direction.x, direction.z ) / abs( direction.y );
		} else {
			uv = vec2( direction.x, direction.y ) / abs( direction.z );
		}
		return 0.5 * ( uv + 1.0 );
	}
	vec3 bilinearCubeUV( sampler2D envMap, vec3 direction, float mipInt ) {
		float face = getFace( direction );
		float filterInt = max( cubeUV_minMipLevel - mipInt, 0.0 );
		mipInt = max( mipInt, cubeUV_minMipLevel );
		float faceSize = exp2( mipInt );
		highp vec2 uv = getUV( direction, face ) * ( faceSize - 2.0 ) + 1.0;
		if ( face > 2.0 ) {
			uv.y += faceSize;
			face -= 3.0;
		}
		uv.x += face * faceSize;
		uv.x += filterInt * 3.0 * cubeUV_minTileSize;
		uv.y += 4.0 * ( exp2( CUBEUV_MAX_MIP ) - faceSize );
		uv.x *= CUBEUV_TEXEL_WIDTH;
		uv.y *= CUBEUV_TEXEL_HEIGHT;
		#ifdef texture2DGradEXT
			return texture2DGradEXT( envMap, uv, vec2( 0.0 ), vec2( 0.0 ) ).rgb;
		#else
			return texture2D( envMap, uv ).rgb;
		#endif
	}
	#define cubeUV_r0 1.0
	#define cubeUV_m0 - 2.0
	#define cubeUV_r1 0.8
	#define cubeUV_m1 - 1.0
	#define cubeUV_r4 0.4
	#define cubeUV_m4 2.0
	#define cubeUV_r5 0.305
	#define cubeUV_m5 3.0
	#define cubeUV_r6 0.21
	#define cubeUV_m6 4.0
	float roughnessToMip( float roughness ) {
		float mip = 0.0;
		if ( roughness >= cubeUV_r1 ) {
			mip = ( cubeUV_r0 - roughness ) * ( cubeUV_m1 - cubeUV_m0 ) / ( cubeUV_r0 - cubeUV_r1 ) + cubeUV_m0;
		} else if ( roughness >= cubeUV_r4 ) {
			mip = ( cubeUV_r1 - roughness ) * ( cubeUV_m4 - cubeUV_m1 ) / ( cubeUV_r1 - cubeUV_r4 ) + cubeUV_m1;
		} else if ( roughness >= cubeUV_r5 ) {
			mip = ( cubeUV_r4 - roughness ) * ( cubeUV_m5 - cubeUV_m4 ) / ( cubeUV_r4 - cubeUV_r5 ) + cubeUV_m4;
		} else if ( roughness >= cubeUV_r6 ) {
			mip = ( cubeUV_r5 - roughness ) * ( cubeUV_m6 - cubeUV_m5 ) / ( cubeUV_r5 - cubeUV_r6 ) + cubeUV_m5;
		} else {
			mip = - 2.0 * log2( 1.16 * roughness );		}
		return mip;
	}
	vec4 textureCubeUV( sampler2D envMap, vec3 sampleDir, float roughness ) {
		float mip = clamp( roughnessToMip( roughness ), cubeUV_m0, CUBEUV_MAX_MIP );
		float mipF = fract( mip );
		float mipInt = floor( mip );
		vec3 color0 = bilinearCubeUV( envMap, sampleDir, mipInt );
		if ( mipF == 0.0 ) {
			return vec4( color0, 1.0 );
		} else {
			vec3 color1 = bilinearCubeUV( envMap, sampleDir, mipInt + 1.0 );
			return vec4( mix( color0, color1, mipF ), 1.0 );
		}
	}
#endif`,Zp=`vec3 transformedNormal = objectNormal;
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
	#ifdef FLIP_SIDED
		transformedTangent = - transformedTangent;
	#endif
#endif`,Jp=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,jp=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Qp=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,t0=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,e0="gl_FragColor = linearToOutputTexel( gl_FragColor );",n0=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,i0=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
	#else
		vec4 envColor = vec4( 0.0 );
	#endif
	#ifdef ENVMAP_BLENDING_MULTIPLY
		outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_MIX )
		outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_ADD )
		outgoingLight += envColor.xyz * specularStrength * reflectivity;
	#endif
#endif`,s0=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,r0=`#ifdef USE_ENVMAP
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
#endif`,a0=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,o0=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,c0=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,l0=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,u0=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,h0=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,f0=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,d0=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,p0=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,m0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,g0=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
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
#endif`,v0=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, roughness * roughness) );
			reflectVec = inverseTransformDirection( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
#endif`,_0=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,x0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,y0=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,M0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,S0=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb * ( 1.0 - metalnessFactor );
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.0525 );material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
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
	material.specularColor = mix( min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = mix( vec3( 0.04 ), diffuseColor.rgb, metalnessFactor );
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
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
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
	material.sheenRoughness = clamp( sheenRoughness, 0.07, 1.0 );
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
#endif`,b0=`struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
	float specularF90;
	float dispersion;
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
		vec3 iridescenceF0;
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
		float v = 0.5 / ( gv + gl );
		return saturate(v);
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
		float roughness = material.clearcoatRoughness;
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
	vec3 f0 = material.specularColor;
	float f90 = material.specularF90;
	float roughness = material.roughness;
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
		float V = V_GGX_SmithCorrelated_Anisotropic( material.alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( material.alphaT, alpha, dotNH, dotTH, dotBH );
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
	mat3 mat = mInv * transposeMat3( mat3( T1, T2, N ) );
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
	float a = roughness < 0.25 ? -339.2 * r2 + 161.4 * roughness - 25.9 : -8.48 * r2 + 14.3 * roughness - 9.95;
	float b = roughness < 0.25 ? 44.0 * r2 - 23.7 * roughness + 3.26 : 1.97 * r2 - 3.27 * roughness + 0.72;
	float DG = exp( a * dotNV + b ) + ( roughness < 0.25 ? 0.0 : 0.1 * ( roughness - 0.25 ) );
	return saturate( DG * RECIPROCAL_PI );
}
vec2 DFGApprox( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	const vec4 c0 = vec4( - 1, - 0.0275, - 0.572, 0.022 );
	const vec4 c1 = vec4( 1, 0.0425, 1.04, - 0.04 );
	vec4 r = roughness * c0 + c1;
	float a004 = min( r.x * r.x, exp2( - 9.28 * dotNV ) ) * r.x + r.y;
	vec2 fab = vec2( - 1.04, 1.04 ) * a004 + r.zw;
	return fab;
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	vec2 fab = DFGApprox( normal, viewDir, roughness );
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
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColor * t2.x + ( vec3( 1.0 ) - material.specularColor ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseColor * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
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
	#endif
	reflectedLight.directSpecular += irradiance * BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
	#endif
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnel, material.roughness, singleScattering, multiScattering );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScattering, multiScattering );
	#endif
	vec3 totalScattering = singleScattering + multiScattering;
	vec3 diffuse = material.diffuseColor * ( 1.0 - max( max( totalScattering.r, totalScattering.g ), totalScattering.b ) );
	reflectedLight.indirectSpecular += radiance * singleScattering;
	reflectedLight.indirectSpecular += multiScattering * cosineWeightedIrradiance;
	reflectedLight.indirectDiffuse += diffuse * cosineWeightedIrradiance;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,w0=`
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
		material.iridescenceFresnel = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		material.iridescenceF0 = Schlick_to_F0( material.iridescenceFresnel, 1.0, dotNVi );
	}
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
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS )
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
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,E0=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD ) && defined( ENVMAP_TYPE_CUBE_UV )
		iblIrradiance += getIBLIrradiance( geometryNormal );
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		radiance += getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		radiance += getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,T0=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,A0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,R0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,C0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,P0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,L0=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,I0=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,D0=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,U0=`#if defined( USE_POINTS_UV )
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
#endif`,N0=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,F0=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,O0=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,k0=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,z0=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,B0=`#ifdef USE_MORPHTARGETS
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
#endif`,H0=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,V0=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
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
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,G0=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,W0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,q0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,X0=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Y0=`#ifdef USE_NORMALMAP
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
#endif`,K0=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,$0=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Z0=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,J0=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,j0=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Q0=`vec3 packNormalToRGB( const in vec3 normal ) {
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
	return depth * ( near - far ) - near;
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return ( near * far ) / ( ( far - near ) * depth - far );
}`,tm=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,em=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,nm=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,im=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,sm=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,rm=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,am=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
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
		uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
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
		uniform sampler2D pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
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
	float texture2DCompare( sampler2D depths, vec2 uv, float compare ) {
		float depth = unpackRGBAToDepth( texture2D( depths, uv ) );
		#ifdef USE_REVERSED_DEPTH_BUFFER
			return step( depth, compare );
		#else
			return step( compare, depth );
		#endif
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow( sampler2D shadow, vec2 uv, float compare ) {
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		#ifdef USE_REVERSED_DEPTH_BUFFER
			float hard_shadow = step( distribution.x, compare );
		#else
			float hard_shadow = step( compare, distribution.x );
		#endif
		if ( hard_shadow != 1.0 ) {
			float distance = compare - distribution.x;
			float variance = max( 0.00000, distribution.y * distribution.y );
			float softness_probability = variance / (variance + distance * distance );			softness_probability = clamp( ( softness_probability - 0.3 ) / ( 0.95 - 0.3 ), 0.0, 1.0 );			occlusion = clamp( max( hard_shadow, softness_probability ), 0.0, 1.0 );
		}
		return occlusion;
	}
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
		float shadow = 1.0;
		shadowCoord.xyz /= shadowCoord.w;
		shadowCoord.z += shadowBias;
		bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
		bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
		if ( frustumTest ) {
		#if defined( SHADOWMAP_TYPE_PCF )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx0 = - texelSize.x * shadowRadius;
			float dy0 = - texelSize.y * shadowRadius;
			float dx1 = + texelSize.x * shadowRadius;
			float dy1 = + texelSize.y * shadowRadius;
			float dx2 = dx0 / 2.0;
			float dy2 = dy0 / 2.0;
			float dx3 = dx1 / 2.0;
			float dy3 = dy1 / 2.0;
			shadow = (
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy1 ), shadowCoord.z )
			) * ( 1.0 / 17.0 );
		#elif defined( SHADOWMAP_TYPE_PCF_SOFT )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx = texelSize.x;
			float dy = texelSize.y;
			vec2 uv = shadowCoord.xy;
			vec2 f = fract( uv * shadowMapSize + 0.5 );
			uv -= f * texelSize;
			shadow = (
				texture2DCompare( shadowMap, uv, shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( dx, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( 0.0, dy ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + texelSize, shadowCoord.z ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, 0.0 ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 0.0 ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, dy ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( 0.0, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 0.0, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( texture2DCompare( shadowMap, uv + vec2( dx, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( dx, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( mix( texture2DCompare( shadowMap, uv + vec2( -dx, -dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, -dy ), shadowCoord.z ),
						  f.x ),
					 mix( texture2DCompare( shadowMap, uv + vec2( -dx, 2.0 * dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 2.0 * dy ), shadowCoord.z ),
						  f.x ),
					 f.y )
			) * ( 1.0 / 9.0 );
		#elif defined( SHADOWMAP_TYPE_VSM )
			shadow = VSMShadow( shadowMap, shadowCoord.xy, shadowCoord.z );
		#else
			shadow = texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z );
		#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	vec2 cubeToUV( vec3 v, float texelSizeY ) {
		vec3 absV = abs( v );
		float scaleToCube = 1.0 / max( absV.x, max( absV.y, absV.z ) );
		absV *= scaleToCube;
		v *= scaleToCube * ( 1.0 - 2.0 * texelSizeY );
		vec2 planar = v.xy;
		float almostATexel = 1.5 * texelSizeY;
		float almostOne = 1.0 - almostATexel;
		if ( absV.z >= almostOne ) {
			if ( v.z > 0.0 )
				planar.x = 4.0 - v.x;
		} else if ( absV.x >= almostOne ) {
			float signX = sign( v.x );
			planar.x = v.z * signX + 2.0 * signX;
		} else if ( absV.y >= almostOne ) {
			float signY = sign( v.y );
			planar.x = v.x + 2.0 * signY + 2.0;
			planar.y = v.z * signY - 2.0;
		}
		return vec2( 0.125, 0.25 ) * planar + vec2( 0.375, 0.75 );
	}
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		
		float lightToPositionLength = length( lightToPosition );
		if ( lightToPositionLength - shadowCameraFar <= 0.0 && lightToPositionLength - shadowCameraNear >= 0.0 ) {
			float dp = ( lightToPositionLength - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
			#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
				vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
				shadow = (
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxx, texelSize.y ), dp )
				) * ( 1.0 / 9.0 );
			#else
				shadow = texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
			#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
#endif`,om=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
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
#endif`,cm=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	vec3 shadowWorldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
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
#endif`,lm=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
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
	#if NUM_POINT_LIGHT_SHADOWS > 0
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
}`,um=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,hm=`#ifdef USE_SKINNING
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
#endif`,fm=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,dm=`#ifdef USE_SKINNING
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
#endif`,pm=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,mm=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,gm=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,vm=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,_m=`#ifdef USE_TRANSMISSION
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
	vec3 n = inverseTransformDirection( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseColor, material.specularColor, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,xm=`#ifdef USE_TRANSMISSION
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
#endif`,ym=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Mm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Sm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,bm=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const wm=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Em=`uniform sampler2D t2D;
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
}`,Tm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Am=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Rm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Cm=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Pm=`#include <common>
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
}`,Lm=`#if DEPTH_PACKING == 3200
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
}`,Im=`#define DISTANCE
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
}`,Dm=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main () {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = packDepthToRGBA( dist );
}`,Um=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Nm=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Fm=`uniform float scale;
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
}`,Om=`uniform vec3 diffuse;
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
}`,km=`#include <common>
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
}`,zm=`uniform vec3 diffuse;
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
}`,Bm=`#define LAMBERT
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
}`,Hm=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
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
}`,Vm=`#define MATCAP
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
}`,Gm=`#define MATCAP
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
}`,Wm=`#define NORMAL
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
}`,qm=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <packing>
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
	gl_FragColor = vec4( packNormalToRGB( normal ), diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,Xm=`#define PHONG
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
}`,Ym=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <packing>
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
}`,Km=`#define STANDARD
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
}`,$m=`#define STANDARD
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
#ifdef USE_DISPERSION
	uniform float dispersion;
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
#include <packing>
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
#include <cube_uv_reflection_fragment>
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
		float sheenEnergyComp = 1.0 - 0.157 * max3( material.sheenColor );
		outgoingLight = outgoingLight * sheenEnergyComp + sheenSpecularDirect + sheenSpecularIndirect;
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
}`,Zm=`#define TOON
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
}`,Jm=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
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
}`,jm=`uniform float size;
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
}`,Qm=`uniform vec3 diffuse;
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
}`,tg=`#include <common>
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
}`,eg=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <packing>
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
}`,ng=`uniform float rotation;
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
}`,ig=`uniform vec3 diffuse;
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
}`,ve={alphahash_fragment:Ep,alphahash_pars_fragment:Tp,alphamap_fragment:Ap,alphamap_pars_fragment:Rp,alphatest_fragment:Cp,alphatest_pars_fragment:Pp,aomap_fragment:Lp,aomap_pars_fragment:Ip,batching_pars_vertex:Dp,batching_vertex:Up,begin_vertex:Np,beginnormal_vertex:Fp,bsdfs:Op,iridescence_fragment:kp,bumpmap_pars_fragment:zp,clipping_planes_fragment:Bp,clipping_planes_pars_fragment:Hp,clipping_planes_pars_vertex:Vp,clipping_planes_vertex:Gp,color_fragment:Wp,color_pars_fragment:qp,color_pars_vertex:Xp,color_vertex:Yp,common:Kp,cube_uv_reflection_fragment:$p,defaultnormal_vertex:Zp,displacementmap_pars_vertex:Jp,displacementmap_vertex:jp,emissivemap_fragment:Qp,emissivemap_pars_fragment:t0,colorspace_fragment:e0,colorspace_pars_fragment:n0,envmap_fragment:i0,envmap_common_pars_fragment:s0,envmap_pars_fragment:r0,envmap_pars_vertex:a0,envmap_physical_pars_fragment:v0,envmap_vertex:o0,fog_vertex:c0,fog_pars_vertex:l0,fog_fragment:u0,fog_pars_fragment:h0,gradientmap_pars_fragment:f0,lightmap_pars_fragment:d0,lights_lambert_fragment:p0,lights_lambert_pars_fragment:m0,lights_pars_begin:g0,lights_toon_fragment:_0,lights_toon_pars_fragment:x0,lights_phong_fragment:y0,lights_phong_pars_fragment:M0,lights_physical_fragment:S0,lights_physical_pars_fragment:b0,lights_fragment_begin:w0,lights_fragment_maps:E0,lights_fragment_end:T0,logdepthbuf_fragment:A0,logdepthbuf_pars_fragment:R0,logdepthbuf_pars_vertex:C0,logdepthbuf_vertex:P0,map_fragment:L0,map_pars_fragment:I0,map_particle_fragment:D0,map_particle_pars_fragment:U0,metalnessmap_fragment:N0,metalnessmap_pars_fragment:F0,morphinstance_vertex:O0,morphcolor_vertex:k0,morphnormal_vertex:z0,morphtarget_pars_vertex:B0,morphtarget_vertex:H0,normal_fragment_begin:V0,normal_fragment_maps:G0,normal_pars_fragment:W0,normal_pars_vertex:q0,normal_vertex:X0,normalmap_pars_fragment:Y0,clearcoat_normal_fragment_begin:K0,clearcoat_normal_fragment_maps:$0,clearcoat_pars_fragment:Z0,iridescence_pars_fragment:J0,opaque_fragment:j0,packing:Q0,premultiplied_alpha_fragment:tm,project_vertex:em,dithering_fragment:nm,dithering_pars_fragment:im,roughnessmap_fragment:sm,roughnessmap_pars_fragment:rm,shadowmap_pars_fragment:am,shadowmap_pars_vertex:om,shadowmap_vertex:cm,shadowmask_pars_fragment:lm,skinbase_vertex:um,skinning_pars_vertex:hm,skinning_vertex:fm,skinnormal_vertex:dm,specularmap_fragment:pm,specularmap_pars_fragment:mm,tonemapping_fragment:gm,tonemapping_pars_fragment:vm,transmission_fragment:_m,transmission_pars_fragment:xm,uv_pars_fragment:ym,uv_pars_vertex:Mm,uv_vertex:Sm,worldpos_vertex:bm,background_vert:wm,background_frag:Em,backgroundCube_vert:Tm,backgroundCube_frag:Am,cube_vert:Rm,cube_frag:Cm,depth_vert:Pm,depth_frag:Lm,distanceRGBA_vert:Im,distanceRGBA_frag:Dm,equirect_vert:Um,equirect_frag:Nm,linedashed_vert:Fm,linedashed_frag:Om,meshbasic_vert:km,meshbasic_frag:zm,meshlambert_vert:Bm,meshlambert_frag:Hm,meshmatcap_vert:Vm,meshmatcap_frag:Gm,meshnormal_vert:Wm,meshnormal_frag:qm,meshphong_vert:Xm,meshphong_frag:Ym,meshphysical_vert:Km,meshphysical_frag:$m,meshtoon_vert:Zm,meshtoon_frag:Jm,points_vert:jm,points_frag:Qm,shadow_vert:tg,shadow_frag:eg,sprite_vert:ng,sprite_frag:ig},Dt={common:{diffuse:{value:new Yt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new me},alphaMap:{value:null},alphaMapTransform:{value:new me},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new me}},envmap:{envMap:{value:null},envMapRotation:{value:new me},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new me}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new me}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new me},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new me},normalScale:{value:new mt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new me},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new me}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new me}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new me}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Yt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Yt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new me},alphaTest:{value:0},uvTransform:{value:new me}},sprite:{diffuse:{value:new Yt(16777215)},opacity:{value:1},center:{value:new mt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new me},alphaMap:{value:null},alphaMapTransform:{value:new me},alphaTest:{value:0}}},ti={basic:{uniforms:yn([Dt.common,Dt.specularmap,Dt.envmap,Dt.aomap,Dt.lightmap,Dt.fog]),vertexShader:ve.meshbasic_vert,fragmentShader:ve.meshbasic_frag},lambert:{uniforms:yn([Dt.common,Dt.specularmap,Dt.envmap,Dt.aomap,Dt.lightmap,Dt.emissivemap,Dt.bumpmap,Dt.normalmap,Dt.displacementmap,Dt.fog,Dt.lights,{emissive:{value:new Yt(0)}}]),vertexShader:ve.meshlambert_vert,fragmentShader:ve.meshlambert_frag},phong:{uniforms:yn([Dt.common,Dt.specularmap,Dt.envmap,Dt.aomap,Dt.lightmap,Dt.emissivemap,Dt.bumpmap,Dt.normalmap,Dt.displacementmap,Dt.fog,Dt.lights,{emissive:{value:new Yt(0)},specular:{value:new Yt(1118481)},shininess:{value:30}}]),vertexShader:ve.meshphong_vert,fragmentShader:ve.meshphong_frag},standard:{uniforms:yn([Dt.common,Dt.envmap,Dt.aomap,Dt.lightmap,Dt.emissivemap,Dt.bumpmap,Dt.normalmap,Dt.displacementmap,Dt.roughnessmap,Dt.metalnessmap,Dt.fog,Dt.lights,{emissive:{value:new Yt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ve.meshphysical_vert,fragmentShader:ve.meshphysical_frag},toon:{uniforms:yn([Dt.common,Dt.aomap,Dt.lightmap,Dt.emissivemap,Dt.bumpmap,Dt.normalmap,Dt.displacementmap,Dt.gradientmap,Dt.fog,Dt.lights,{emissive:{value:new Yt(0)}}]),vertexShader:ve.meshtoon_vert,fragmentShader:ve.meshtoon_frag},matcap:{uniforms:yn([Dt.common,Dt.bumpmap,Dt.normalmap,Dt.displacementmap,Dt.fog,{matcap:{value:null}}]),vertexShader:ve.meshmatcap_vert,fragmentShader:ve.meshmatcap_frag},points:{uniforms:yn([Dt.points,Dt.fog]),vertexShader:ve.points_vert,fragmentShader:ve.points_frag},dashed:{uniforms:yn([Dt.common,Dt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ve.linedashed_vert,fragmentShader:ve.linedashed_frag},depth:{uniforms:yn([Dt.common,Dt.displacementmap]),vertexShader:ve.depth_vert,fragmentShader:ve.depth_frag},normal:{uniforms:yn([Dt.common,Dt.bumpmap,Dt.normalmap,Dt.displacementmap,{opacity:{value:1}}]),vertexShader:ve.meshnormal_vert,fragmentShader:ve.meshnormal_frag},sprite:{uniforms:yn([Dt.sprite,Dt.fog]),vertexShader:ve.sprite_vert,fragmentShader:ve.sprite_frag},background:{uniforms:{uvTransform:{value:new me},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ve.background_vert,fragmentShader:ve.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new me}},vertexShader:ve.backgroundCube_vert,fragmentShader:ve.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ve.cube_vert,fragmentShader:ve.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ve.equirect_vert,fragmentShader:ve.equirect_frag},distanceRGBA:{uniforms:yn([Dt.common,Dt.displacementmap,{referencePosition:{value:new L},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ve.distanceRGBA_vert,fragmentShader:ve.distanceRGBA_frag},shadow:{uniforms:yn([Dt.lights,Dt.fog,{color:{value:new Yt(0)},opacity:{value:1}}]),vertexShader:ve.shadow_vert,fragmentShader:ve.shadow_frag}};ti.physical={uniforms:yn([ti.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new me},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new me},clearcoatNormalScale:{value:new mt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new me},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new me},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new me},sheen:{value:0},sheenColor:{value:new Yt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new me},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new me},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new me},transmissionSamplerSize:{value:new mt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new me},attenuationDistance:{value:0},attenuationColor:{value:new Yt(0)},specularColor:{value:new Yt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new me},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new me},anisotropyVector:{value:new mt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new me}}]),vertexShader:ve.meshphysical_vert,fragmentShader:ve.meshphysical_frag};const fa={r:0,b:0,g:0},Gi=new oi,sg=new De;function rg(n,t,e,i,s,r,a){const o=new Yt(0);let c=r===!0?0:1,l,h,u=null,f=0,d=null;function g(M){let v=M.isScene===!0?M.background:null;return v&&v.isTexture&&(v=(M.backgroundBlurriness>0?e:t).get(v)),v}function _(M){let v=!1;const T=g(M);T===null?p(o,c):T&&T.isColor&&(p(T,1),v=!0);const E=n.xr.getEnvironmentBlendMode();E==="additive"?i.buffers.color.setClear(0,0,0,1,a):E==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,a),(n.autoClear||v)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function m(M,v){const T=g(v);T&&(T.isCubeTexture||T.mapping===Na)?(h===void 0&&(h=new G(new Gs(1,1,1),new jn({name:"BackgroundCubeMaterial",uniforms:Os(ti.backgroundCube.uniforms),vertexShader:ti.backgroundCube.vertexShader,fragmentShader:ti.backgroundCube.fragmentShader,side:mn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(E,R,C){this.matrixWorld.copyPosition(C.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),Gi.copy(v.backgroundRotation),Gi.x*=-1,Gi.y*=-1,Gi.z*=-1,T.isCubeTexture&&T.isRenderTargetTexture===!1&&(Gi.y*=-1,Gi.z*=-1),h.material.uniforms.envMap.value=T,h.material.uniforms.flipEnvMap.value=T.isCubeTexture&&T.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=v.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(sg.makeRotationFromEuler(Gi)),h.material.toneMapped=Re.getTransfer(T.colorSpace)!==Ne,(u!==T||f!==T.version||d!==n.toneMapping)&&(h.material.needsUpdate=!0,u=T,f=T.version,d=n.toneMapping),h.layers.enableAll(),M.unshift(h,h.geometry,h.material,0,0,null)):T&&T.isTexture&&(l===void 0&&(l=new G(new Ni(2,2),new jn({name:"BackgroundMaterial",uniforms:Os(ti.background.uniforms),vertexShader:ti.background.vertexShader,fragmentShader:ti.background.fragmentShader,side:bi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(l)),l.material.uniforms.t2D.value=T,l.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,l.material.toneMapped=Re.getTransfer(T.colorSpace)!==Ne,T.matrixAutoUpdate===!0&&T.updateMatrix(),l.material.uniforms.uvTransform.value.copy(T.matrix),(u!==T||f!==T.version||d!==n.toneMapping)&&(l.material.needsUpdate=!0,u=T,f=T.version,d=n.toneMapping),l.layers.enableAll(),M.unshift(l,l.geometry,l.material,0,0,null))}function p(M,v){M.getRGB(fa,ih(n)),i.buffers.color.setClear(fa.r,fa.g,fa.b,v,a)}function b(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return o},setClearColor:function(M,v=1){o.set(M),c=v,p(o,c)},getClearAlpha:function(){return c},setClearAlpha:function(M){c=M,p(o,c)},render:_,addToRenderList:m,dispose:b}}function ag(n,t){const e=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=f(null);let r=s,a=!1;function o(y,P,U,V,J){let K=!1;const N=u(V,U,P);r!==N&&(r=N,l(r.object)),K=d(y,V,U,J),K&&g(y,V,U,J),J!==null&&t.update(J,n.ELEMENT_ARRAY_BUFFER),(K||a)&&(a=!1,v(y,P,U,V),J!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,t.get(J).buffer))}function c(){return n.createVertexArray()}function l(y){return n.bindVertexArray(y)}function h(y){return n.deleteVertexArray(y)}function u(y,P,U){const V=U.wireframe===!0;let J=i[y.id];J===void 0&&(J={},i[y.id]=J);let K=J[P.id];K===void 0&&(K={},J[P.id]=K);let N=K[V];return N===void 0&&(N=f(c()),K[V]=N),N}function f(y){const P=[],U=[],V=[];for(let J=0;J<e;J++)P[J]=0,U[J]=0,V[J]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:P,enabledAttributes:U,attributeDivisors:V,object:y,attributes:{},index:null}}function d(y,P,U,V){const J=r.attributes,K=P.attributes;let N=0;const F=U.getAttributes();for(const W in F)if(F[W].location>=0){const St=J[W];let xt=K[W];if(xt===void 0&&(W==="instanceMatrix"&&y.instanceMatrix&&(xt=y.instanceMatrix),W==="instanceColor"&&y.instanceColor&&(xt=y.instanceColor)),St===void 0||St.attribute!==xt||xt&&St.data!==xt.data)return!0;N++}return r.attributesNum!==N||r.index!==V}function g(y,P,U,V){const J={},K=P.attributes;let N=0;const F=U.getAttributes();for(const W in F)if(F[W].location>=0){let St=K[W];St===void 0&&(W==="instanceMatrix"&&y.instanceMatrix&&(St=y.instanceMatrix),W==="instanceColor"&&y.instanceColor&&(St=y.instanceColor));const xt={};xt.attribute=St,St&&St.data&&(xt.data=St.data),J[W]=xt,N++}r.attributes=J,r.attributesNum=N,r.index=V}function _(){const y=r.newAttributes;for(let P=0,U=y.length;P<U;P++)y[P]=0}function m(y){p(y,0)}function p(y,P){const U=r.newAttributes,V=r.enabledAttributes,J=r.attributeDivisors;U[y]=1,V[y]===0&&(n.enableVertexAttribArray(y),V[y]=1),J[y]!==P&&(n.vertexAttribDivisor(y,P),J[y]=P)}function b(){const y=r.newAttributes,P=r.enabledAttributes;for(let U=0,V=P.length;U<V;U++)P[U]!==y[U]&&(n.disableVertexAttribArray(U),P[U]=0)}function M(y,P,U,V,J,K,N){N===!0?n.vertexAttribIPointer(y,P,U,J,K):n.vertexAttribPointer(y,P,U,V,J,K)}function v(y,P,U,V){_();const J=V.attributes,K=U.getAttributes(),N=P.defaultAttributeValues;for(const F in K){const W=K[F];if(W.location>=0){let _t=J[F];if(_t===void 0&&(F==="instanceMatrix"&&y.instanceMatrix&&(_t=y.instanceMatrix),F==="instanceColor"&&y.instanceColor&&(_t=y.instanceColor)),_t!==void 0){const St=_t.normalized,xt=_t.itemSize,Jt=t.get(_t);if(Jt===void 0)continue;const re=Jt.buffer,fe=Jt.type,At=Jt.bytesPerElement,X=fe===n.INT||fe===n.UNSIGNED_INT||_t.gpuType===Lc;if(_t.isInterleavedBufferAttribute){const et=_t.data,dt=et.stride,Pt=_t.offset;if(et.isInstancedInterleavedBuffer){for(let bt=0;bt<W.locationSize;bt++)p(W.location+bt,et.meshPerAttribute);y.isInstancedMesh!==!0&&V._maxInstanceCount===void 0&&(V._maxInstanceCount=et.meshPerAttribute*et.count)}else for(let bt=0;bt<W.locationSize;bt++)m(W.location+bt);n.bindBuffer(n.ARRAY_BUFFER,re);for(let bt=0;bt<W.locationSize;bt++)M(W.location+bt,xt/W.locationSize,fe,St,dt*At,(Pt+xt/W.locationSize*bt)*At,X)}else{if(_t.isInstancedBufferAttribute){for(let et=0;et<W.locationSize;et++)p(W.location+et,_t.meshPerAttribute);y.isInstancedMesh!==!0&&V._maxInstanceCount===void 0&&(V._maxInstanceCount=_t.meshPerAttribute*_t.count)}else for(let et=0;et<W.locationSize;et++)m(W.location+et);n.bindBuffer(n.ARRAY_BUFFER,re);for(let et=0;et<W.locationSize;et++)M(W.location+et,xt/W.locationSize,fe,St,xt*At,xt/W.locationSize*et*At,X)}}else if(N!==void 0){const St=N[F];if(St!==void 0)switch(St.length){case 2:n.vertexAttrib2fv(W.location,St);break;case 3:n.vertexAttrib3fv(W.location,St);break;case 4:n.vertexAttrib4fv(W.location,St);break;default:n.vertexAttrib1fv(W.location,St)}}}}b()}function T(){C();for(const y in i){const P=i[y];for(const U in P){const V=P[U];for(const J in V)h(V[J].object),delete V[J];delete P[U]}delete i[y]}}function E(y){if(i[y.id]===void 0)return;const P=i[y.id];for(const U in P){const V=P[U];for(const J in V)h(V[J].object),delete V[J];delete P[U]}delete i[y.id]}function R(y){for(const P in i){const U=i[P];if(U[y.id]===void 0)continue;const V=U[y.id];for(const J in V)h(V[J].object),delete V[J];delete U[y.id]}}function C(){S(),a=!0,r!==s&&(r=s,l(r.object))}function S(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:C,resetDefaultState:S,dispose:T,releaseStatesOfGeometry:E,releaseStatesOfProgram:R,initAttributes:_,enableAttribute:m,disableUnusedAttributes:b}}function og(n,t,e){let i;function s(l){i=l}function r(l,h){n.drawArrays(i,l,h),e.update(h,i,1)}function a(l,h,u){u!==0&&(n.drawArraysInstanced(i,l,h,u),e.update(h,i,u))}function o(l,h,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,h,0,u);let d=0;for(let g=0;g<u;g++)d+=h[g];e.update(d,i,1)}function c(l,h,u,f){if(u===0)return;const d=t.get("WEBGL_multi_draw");if(d===null)for(let g=0;g<l.length;g++)a(l[g],h[g],f[g]);else{d.multiDrawArraysInstancedWEBGL(i,l,0,h,0,f,0,u);let g=0;for(let _=0;_<u;_++)g+=h[_]*f[_];e.update(g,i,1)}}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o,this.renderMultiDrawInstances=c}function cg(n,t,e,i){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){const R=t.get("EXT_texture_filter_anisotropic");s=n.getParameter(R.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(R){return!(R!==Wn&&i.convert(R)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(R){const C=R===Lr&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(R!==ai&&i.convert(R)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE)&&R!==ei&&!C)}function c(R){if(R==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";R="mediump"}return R==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=e.precision!==void 0?e.precision:"highp";const h=c(l);h!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",h,"instead."),l=h);const u=e.logarithmicDepthBuffer===!0,f=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),d=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),g=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=n.getParameter(n.MAX_TEXTURE_SIZE),m=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),p=n.getParameter(n.MAX_VERTEX_ATTRIBS),b=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),M=n.getParameter(n.MAX_VARYING_VECTORS),v=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),T=g>0,E=n.getParameter(n.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:a,textureTypeReadable:o,precision:l,logarithmicDepthBuffer:u,reversedDepthBuffer:f,maxTextures:d,maxVertexTextures:g,maxTextureSize:_,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:b,maxVaryings:M,maxFragmentUniforms:v,vertexTextures:T,maxSamples:E}}function lg(n){const t=this;let e=null,i=0,s=!1,r=!1;const a=new qi,o=new me,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(u,f){const d=u.length!==0||f||i!==0||s;return s=f,i=u.length,d},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,f){e=h(u,f,0)},this.setState=function(u,f,d){const g=u.clippingPlanes,_=u.clipIntersection,m=u.clipShadows,p=n.get(u);if(!s||g===null||g.length===0||r&&!m)r?h(null):l();else{const b=r?0:i,M=b*4;let v=p.clippingState||null;c.value=v,v=h(g,f,M,d);for(let T=0;T!==M;++T)v[T]=e[T];p.clippingState=v,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=b}};function l(){c.value!==e&&(c.value=e,c.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function h(u,f,d,g){const _=u!==null?u.length:0;let m=null;if(_!==0){if(m=c.value,g!==!0||m===null){const p=d+_*4,b=f.matrixWorldInverse;o.getNormalMatrix(b),(m===null||m.length<p)&&(m=new Float32Array(p));for(let M=0,v=d;M!==_;++M,v+=4)a.copy(u[M]).applyMatrix4(b,o),a.normal.toArray(m,v),m[v+3]=a.constant}c.value=m,c.needsUpdate=!0}return t.numPlanes=_,t.numIntersection=0,m}}function ug(n){let t=new WeakMap;function e(a,o){return o===Vo?a.mapping=Us:o===Go&&(a.mapping=Ns),a}function i(a){if(a&&a.isTexture){const o=a.mapping;if(o===Vo||o===Go)if(t.has(a)){const c=t.get(a).texture;return e(c,a.mapping)}else{const c=a.image;if(c&&c.height>0){const l=new Ad(c.height);return l.fromEquirectangularTexture(n,a),t.set(a,l),a.addEventListener("dispose",s),e(l.texture,a.mapping)}else return null}}return a}function s(a){const o=a.target;o.removeEventListener("dispose",s);const c=t.get(o);c!==void 0&&(t.delete(o),c.dispose())}function r(){t=new WeakMap}return{get:i,dispose:r}}const Ps=4,Xl=[.125,.215,.35,.446,.526,.582],Ki=20,wo=new Sh,Yl=new Yt;let Eo=null,To=0,Ao=0,Ro=!1;const Xi=(1+Math.sqrt(5))/2,Es=1/Xi,Kl=[new L(-Xi,Es,0),new L(Xi,Es,0),new L(-Es,0,Xi),new L(Es,0,Xi),new L(0,Xi,-Es),new L(0,Xi,Es),new L(-1,1,-1),new L(1,1,-1),new L(-1,1,1),new L(1,1,1)],hg=new L;class $l{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,i=.1,s=100,r={}){const{size:a=256,position:o=hg}=r;Eo=this._renderer.getRenderTarget(),To=this._renderer.getActiveCubeFace(),Ao=this._renderer.getActiveMipmapLevel(),Ro=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(a);const c=this._allocateTargets();return c.depthBuffer=!0,this._sceneToCubeUV(t,i,s,c,o),e>0&&this._blur(c,0,0,e),this._applyPMREM(c),this._cleanup(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=jl(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Jl(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(Eo,To,Ao),this._renderer.xr.enabled=Ro,t.scissorTest=!1,da(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===Us||t.mapping===Ns?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),Eo=this._renderer.getRenderTarget(),To=this._renderer.getActiveCubeFace(),Ao=this._renderer.getActiveMipmapLevel(),Ro=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const i=e||this._allocateTargets();return this._textureToCubeUV(t,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){const t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,i={magFilter:Gn,minFilter:Gn,generateMipmaps:!1,type:Lr,format:Wn,colorSpace:Fs,depthBuffer:!1},s=Zl(t,e,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Zl(t,e,i);const{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=fg(r)),this._blurMaterial=dg(r,t,e)}return s}_compileMaterial(t){const e=new G(this._lodPlanes[0],t);this._renderer.compile(e,wo)}_sceneToCubeUV(t,e,i,s,r){const c=new In(90,1,e,i),l=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],u=this._renderer,f=u.autoClear,d=u.toneMapping;u.getClearColor(Yl),u.toneMapping=Di,u.autoClear=!1,u.state.buffers.depth.getReversed()&&(u.setRenderTarget(s),u.clearDepth(),u.setRenderTarget(null));const _=new un({name:"PMREM.Background",side:mn,depthWrite:!1,depthTest:!1}),m=new G(new Gs,_);let p=!1;const b=t.background;b?b.isColor&&(_.color.copy(b),t.background=null,p=!0):(_.color.copy(Yl),p=!0);for(let M=0;M<6;M++){const v=M%3;v===0?(c.up.set(0,l[M],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x+h[M],r.y,r.z)):v===1?(c.up.set(0,0,l[M]),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y+h[M],r.z)):(c.up.set(0,l[M],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y,r.z+h[M]));const T=this._cubeSize;da(s,v*T,M>2?T:0,T,T),u.setRenderTarget(s),p&&u.render(m,c),u.render(t,c)}m.geometry.dispose(),m.material.dispose(),u.toneMapping=d,u.autoClear=f,t.background=b}_textureToCubeUV(t,e){const i=this._renderer,s=t.mapping===Us||t.mapping===Ns;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=jl()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Jl());const r=s?this._cubemapMaterial:this._equirectMaterial,a=new G(this._lodPlanes[0],r),o=r.uniforms;o.envMap.value=t;const c=this._cubeSize;da(e,0,0,3*c,2*c),i.setRenderTarget(e),i.render(a,wo)}_applyPMREM(t){const e=this._renderer,i=e.autoClear;e.autoClear=!1;const s=this._lodPlanes.length;for(let r=1;r<s;r++){const a=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),o=Kl[(s-r-1)%Kl.length];this._blur(t,r-1,r,a,o)}e.autoClear=i}_blur(t,e,i,s,r){const a=this._pingPongRenderTarget;this._halfBlur(t,a,e,i,s,"latitudinal",r),this._halfBlur(a,t,i,i,s,"longitudinal",r)}_halfBlur(t,e,i,s,r,a,o){const c=this._renderer,l=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const h=3,u=new G(this._lodPlanes[s],l),f=l.uniforms,d=this._sizeLods[i]-1,g=isFinite(r)?Math.PI/(2*d):2*Math.PI/(2*Ki-1),_=r/g,m=isFinite(r)?1+Math.floor(h*_):Ki;m>Ki&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${Ki}`);const p=[];let b=0;for(let R=0;R<Ki;++R){const C=R/_,S=Math.exp(-C*C/2);p.push(S),R===0?b+=S:R<m&&(b+=2*S)}for(let R=0;R<p.length;R++)p[R]=p[R]/b;f.envMap.value=t.texture,f.samples.value=m,f.weights.value=p,f.latitudinal.value=a==="latitudinal",o&&(f.poleAxis.value=o);const{_lodMax:M}=this;f.dTheta.value=g,f.mipInt.value=M-i;const v=this._sizeLods[s],T=3*v*(s>M-Ps?s-M+Ps:0),E=4*(this._cubeSize-v);da(e,T,E,3*v,2*v),c.setRenderTarget(e),c.render(u,wo)}}function fg(n){const t=[],e=[],i=[];let s=n;const r=n-Ps+1+Xl.length;for(let a=0;a<r;a++){const o=Math.pow(2,s);e.push(o);let c=1/o;a>n-Ps?c=Xl[a-n+Ps-1]:a===0&&(c=0),i.push(c);const l=1/(o-2),h=-l,u=1+l,f=[h,h,u,h,u,u,h,h,u,u,h,u],d=6,g=6,_=3,m=2,p=1,b=new Float32Array(_*g*d),M=new Float32Array(m*g*d),v=new Float32Array(p*g*d);for(let E=0;E<d;E++){const R=E%3*2/3-1,C=E>2?0:-1,S=[R,C,0,R+2/3,C,0,R+2/3,C+1,0,R,C,0,R+2/3,C+1,0,R,C+1,0];b.set(S,_*g*E),M.set(f,m*g*E);const y=[E,E,E,E,E,E];v.set(y,p*g*E)}const T=new sn;T.setAttribute("position",new wn(b,_)),T.setAttribute("uv",new wn(M,m)),T.setAttribute("faceIndex",new wn(v,p)),t.push(T),s>Ps&&s--}return{lodPlanes:t,sizeLods:e,sigmas:i}}function Zl(n,t,e){const i=new es(n,t,e);return i.texture.mapping=Na,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function da(n,t,e,i,s){n.viewport.set(t,e,i,s),n.scissor.set(t,e,i,s)}function dg(n,t,e){const i=new Float32Array(Ki),s=new L(0,1,0);return new jn({name:"SphericalGaussianBlur",defines:{n:Ki,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Kc(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform int samples;
			uniform float weights[ n ];
			uniform bool latitudinal;
			uniform float dTheta;
			uniform float mipInt;
			uniform vec3 poleAxis;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			vec3 getSample( float theta, vec3 axis ) {

				float cosTheta = cos( theta );
				// Rodrigues' axis-angle rotation
				vec3 sampleDirection = vOutputDirection * cosTheta
					+ cross( axis, vOutputDirection ) * sin( theta )
					+ axis * dot( axis, vOutputDirection ) * ( 1.0 - cosTheta );

				return bilinearCubeUV( envMap, sampleDirection, mipInt );

			}

			void main() {

				vec3 axis = latitudinal ? poleAxis : cross( poleAxis, vOutputDirection );

				if ( all( equal( axis, vec3( 0.0 ) ) ) ) {

					axis = vec3( vOutputDirection.z, 0.0, - vOutputDirection.x );

				}

				axis = normalize( axis );

				gl_FragColor = vec4( 0.0, 0.0, 0.0, 1.0 );
				gl_FragColor.rgb += weights[ 0 ] * getSample( 0.0, axis );

				for ( int i = 1; i < n; i++ ) {

					if ( i >= samples ) {

						break;

					}

					float theta = dTheta * float( i );
					gl_FragColor.rgb += weights[ i ] * getSample( -1.0 * theta, axis );
					gl_FragColor.rgb += weights[ i ] * getSample( theta, axis );

				}

			}
		`,blending:Ii,depthTest:!1,depthWrite:!1})}function Jl(){return new jn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Kc(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;

			#include <common>

			void main() {

				vec3 outputDirection = normalize( vOutputDirection );
				vec2 uv = equirectUv( outputDirection );

				gl_FragColor = vec4( texture2D ( envMap, uv ).rgb, 1.0 );

			}
		`,blending:Ii,depthTest:!1,depthWrite:!1})}function jl(){return new jn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Kc(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Ii,depthTest:!1,depthWrite:!1})}function Kc(){return`

		precision mediump float;
		precision mediump int;

		attribute float faceIndex;

		varying vec3 vOutputDirection;

		// RH coordinate system; PMREM face-indexing convention
		vec3 getDirection( vec2 uv, float face ) {

			uv = 2.0 * uv - 1.0;

			vec3 direction = vec3( uv, 1.0 );

			if ( face == 0.0 ) {

				direction = direction.zyx; // ( 1, v, u ) pos x

			} else if ( face == 1.0 ) {

				direction = direction.xzy;
				direction.xz *= -1.0; // ( -u, 1, -v ) pos y

			} else if ( face == 2.0 ) {

				direction.x *= -1.0; // ( -u, v, 1 ) pos z

			} else if ( face == 3.0 ) {

				direction = direction.zyx;
				direction.xz *= -1.0; // ( -1, v, -u ) neg x

			} else if ( face == 4.0 ) {

				direction = direction.xzy;
				direction.xy *= -1.0; // ( -u, -1, v ) neg y

			} else if ( face == 5.0 ) {

				direction.z *= -1.0; // ( u, v, -1 ) neg z

			}

			return direction;

		}

		void main() {

			vOutputDirection = getDirection( uv, faceIndex );
			gl_Position = vec4( position, 1.0 );

		}
	`}function pg(n){let t=new WeakMap,e=null;function i(o){if(o&&o.isTexture){const c=o.mapping,l=c===Vo||c===Go,h=c===Us||c===Ns;if(l||h){let u=t.get(o);const f=u!==void 0?u.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==f)return e===null&&(e=new $l(n)),u=l?e.fromEquirectangular(o,u):e.fromCubemap(o,u),u.texture.pmremVersion=o.pmremVersion,t.set(o,u),u.texture;if(u!==void 0)return u.texture;{const d=o.image;return l&&d&&d.height>0||h&&d&&s(d)?(e===null&&(e=new $l(n)),u=l?e.fromEquirectangular(o):e.fromCubemap(o),u.texture.pmremVersion=o.pmremVersion,t.set(o,u),o.addEventListener("dispose",r),u.texture):null}}}return o}function s(o){let c=0;const l=6;for(let h=0;h<l;h++)o[h]!==void 0&&c++;return c===l}function r(o){const c=o.target;c.removeEventListener("dispose",r);const l=t.get(c);l!==void 0&&(t.delete(c),l.dispose())}function a(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:i,dispose:a}}function mg(n){const t={};function e(i){if(t[i]!==void 0)return t[i];let s;switch(i){case"WEBGL_depth_texture":s=n.getExtension("WEBGL_depth_texture")||n.getExtension("MOZ_WEBGL_depth_texture")||n.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=n.getExtension("EXT_texture_filter_anisotropic")||n.getExtension("MOZ_EXT_texture_filter_anisotropic")||n.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=n.getExtension("WEBGL_compressed_texture_s3tc")||n.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=n.getExtension("WEBGL_compressed_texture_pvrtc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=n.getExtension(i)}return t[i]=s,s}return{has:function(i){return e(i)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(i){const s=e(i);return s===null&&br("THREE.WebGLRenderer: "+i+" extension not supported."),s}}}function gg(n,t,e,i){const s={},r=new WeakMap;function a(u){const f=u.target;f.index!==null&&t.remove(f.index);for(const g in f.attributes)t.remove(f.attributes[g]);f.removeEventListener("dispose",a),delete s[f.id];const d=r.get(f);d&&(t.remove(d),r.delete(f)),i.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,e.memory.geometries--}function o(u,f){return s[f.id]===!0||(f.addEventListener("dispose",a),s[f.id]=!0,e.memory.geometries++),f}function c(u){const f=u.attributes;for(const d in f)t.update(f[d],n.ARRAY_BUFFER)}function l(u){const f=[],d=u.index,g=u.attributes.position;let _=0;if(d!==null){const b=d.array;_=d.version;for(let M=0,v=b.length;M<v;M+=3){const T=b[M+0],E=b[M+1],R=b[M+2];f.push(T,E,E,R,R,T)}}else if(g!==void 0){const b=g.array;_=g.version;for(let M=0,v=b.length/3-1;M<v;M+=3){const T=M+0,E=M+1,R=M+2;f.push(T,E,E,R,R,T)}}else return;const m=new(Zu(f)?nh:eh)(f,1);m.version=_;const p=r.get(u);p&&t.remove(p),r.set(u,m)}function h(u){const f=r.get(u);if(f){const d=u.index;d!==null&&f.version<d.version&&l(u)}else l(u);return r.get(u)}return{get:o,update:c,getWireframeAttribute:h}}function vg(n,t,e){let i;function s(f){i=f}let r,a;function o(f){r=f.type,a=f.bytesPerElement}function c(f,d){n.drawElements(i,d,r,f*a),e.update(d,i,1)}function l(f,d,g){g!==0&&(n.drawElementsInstanced(i,d,r,f*a,g),e.update(d,i,g))}function h(f,d,g){if(g===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,d,0,r,f,0,g);let m=0;for(let p=0;p<g;p++)m+=d[p];e.update(m,i,1)}function u(f,d,g,_){if(g===0)return;const m=t.get("WEBGL_multi_draw");if(m===null)for(let p=0;p<f.length;p++)l(f[p]/a,d[p],_[p]);else{m.multiDrawElementsInstancedWEBGL(i,d,0,r,f,0,_,0,g);let p=0;for(let b=0;b<g;b++)p+=d[b]*_[b];e.update(p,i,1)}}this.setMode=s,this.setIndex=o,this.render=c,this.renderInstances=l,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function _g(n){const t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,a,o){switch(e.calls++,a){case n.TRIANGLES:e.triangles+=o*(r/3);break;case n.LINES:e.lines+=o*(r/2);break;case n.LINE_STRIP:e.lines+=o*(r-1);break;case n.LINE_LOOP:e.lines+=o*r;break;case n.POINTS:e.points+=o*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:i}}function xg(n,t,e){const i=new WeakMap,s=new Fe;function r(a,o,c){const l=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=h!==void 0?h.length:0;let f=i.get(o);if(f===void 0||f.count!==u){let y=function(){C.dispose(),i.delete(o),o.removeEventListener("dispose",y)};var d=y;f!==void 0&&f.texture.dispose();const g=o.morphAttributes.position!==void 0,_=o.morphAttributes.normal!==void 0,m=o.morphAttributes.color!==void 0,p=o.morphAttributes.position||[],b=o.morphAttributes.normal||[],M=o.morphAttributes.color||[];let v=0;g===!0&&(v=1),_===!0&&(v=2),m===!0&&(v=3);let T=o.attributes.position.count*v,E=1;T>t.maxTextureSize&&(E=Math.ceil(T/t.maxTextureSize),T=t.maxTextureSize);const R=new Float32Array(T*E*4*u),C=new Ju(R,T,E,u);C.type=ei,C.needsUpdate=!0;const S=v*4;for(let P=0;P<u;P++){const U=p[P],V=b[P],J=M[P],K=T*E*4*P;for(let N=0;N<U.count;N++){const F=N*S;g===!0&&(s.fromBufferAttribute(U,N),R[K+F+0]=s.x,R[K+F+1]=s.y,R[K+F+2]=s.z,R[K+F+3]=0),_===!0&&(s.fromBufferAttribute(V,N),R[K+F+4]=s.x,R[K+F+5]=s.y,R[K+F+6]=s.z,R[K+F+7]=0),m===!0&&(s.fromBufferAttribute(J,N),R[K+F+8]=s.x,R[K+F+9]=s.y,R[K+F+10]=s.z,R[K+F+11]=J.itemSize===4?s.w:1)}}f={count:u,texture:C,size:new mt(T,E)},i.set(o,f),o.addEventListener("dispose",y)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)c.getUniforms().setValue(n,"morphTexture",a.morphTexture,e);else{let g=0;for(let m=0;m<l.length;m++)g+=l[m];const _=o.morphTargetsRelative?1:1-g;c.getUniforms().setValue(n,"morphTargetBaseInfluence",_),c.getUniforms().setValue(n,"morphTargetInfluences",l)}c.getUniforms().setValue(n,"morphTargetsTexture",f.texture,e),c.getUniforms().setValue(n,"morphTargetsTextureSize",f.size)}return{update:r}}function yg(n,t,e,i){let s=new WeakMap;function r(c){const l=i.render.frame,h=c.geometry,u=t.get(c,h);if(s.get(u)!==l&&(t.update(u),s.set(u,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",o)===!1&&c.addEventListener("dispose",o),s.get(c)!==l&&(e.update(c.instanceMatrix,n.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,n.ARRAY_BUFFER),s.set(c,l))),c.isSkinnedMesh){const f=c.skeleton;s.get(f)!==l&&(f.update(),s.set(f,l))}return u}function a(){s=new WeakMap}function o(c){const l=c.target;l.removeEventListener("dispose",o),e.remove(l.instanceMatrix),l.instanceColor!==null&&e.remove(l.instanceColor)}return{update:r,dispose:a}}const wh=new gn,Ql=new uh(1,1),Eh=new Ju,Th=new ud,Ah=new rh,tu=[],eu=[],nu=new Float32Array(16),iu=new Float32Array(9),su=new Float32Array(4);function Ws(n,t,e){const i=n[0];if(i<=0||i>0)return n;const s=t*e;let r=tu[s];if(r===void 0&&(r=new Float32Array(s),tu[s]=r),t!==0){i.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,n[a].toArray(r,o)}return r}function en(n,t){if(n.length!==t.length)return!1;for(let e=0,i=n.length;e<i;e++)if(n[e]!==t[e])return!1;return!0}function nn(n,t){for(let e=0,i=t.length;e<i;e++)n[e]=t[e]}function ka(n,t){let e=eu[t];e===void 0&&(e=new Int32Array(t),eu[t]=e);for(let i=0;i!==t;++i)e[i]=n.allocateTextureUnit();return e}function Mg(n,t){const e=this.cache;e[0]!==t&&(n.uniform1f(this.addr,t),e[0]=t)}function Sg(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(en(e,t))return;n.uniform2fv(this.addr,t),nn(e,t)}}function bg(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(n.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(en(e,t))return;n.uniform3fv(this.addr,t),nn(e,t)}}function wg(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(en(e,t))return;n.uniform4fv(this.addr,t),nn(e,t)}}function Eg(n,t){const e=this.cache,i=t.elements;if(i===void 0){if(en(e,t))return;n.uniformMatrix2fv(this.addr,!1,t),nn(e,t)}else{if(en(e,i))return;su.set(i),n.uniformMatrix2fv(this.addr,!1,su),nn(e,i)}}function Tg(n,t){const e=this.cache,i=t.elements;if(i===void 0){if(en(e,t))return;n.uniformMatrix3fv(this.addr,!1,t),nn(e,t)}else{if(en(e,i))return;iu.set(i),n.uniformMatrix3fv(this.addr,!1,iu),nn(e,i)}}function Ag(n,t){const e=this.cache,i=t.elements;if(i===void 0){if(en(e,t))return;n.uniformMatrix4fv(this.addr,!1,t),nn(e,t)}else{if(en(e,i))return;nu.set(i),n.uniformMatrix4fv(this.addr,!1,nu),nn(e,i)}}function Rg(n,t){const e=this.cache;e[0]!==t&&(n.uniform1i(this.addr,t),e[0]=t)}function Cg(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(en(e,t))return;n.uniform2iv(this.addr,t),nn(e,t)}}function Pg(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(en(e,t))return;n.uniform3iv(this.addr,t),nn(e,t)}}function Lg(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(en(e,t))return;n.uniform4iv(this.addr,t),nn(e,t)}}function Ig(n,t){const e=this.cache;e[0]!==t&&(n.uniform1ui(this.addr,t),e[0]=t)}function Dg(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(en(e,t))return;n.uniform2uiv(this.addr,t),nn(e,t)}}function Ug(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(en(e,t))return;n.uniform3uiv(this.addr,t),nn(e,t)}}function Ng(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(en(e,t))return;n.uniform4uiv(this.addr,t),nn(e,t)}}function Fg(n,t,e){const i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?(Ql.compareFunction=$u,r=Ql):r=wh,e.setTexture2D(t||r,s)}function Og(n,t,e){const i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture3D(t||Th,s)}function kg(n,t,e){const i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTextureCube(t||Ah,s)}function zg(n,t,e){const i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture2DArray(t||Eh,s)}function Bg(n){switch(n){case 5126:return Mg;case 35664:return Sg;case 35665:return bg;case 35666:return wg;case 35674:return Eg;case 35675:return Tg;case 35676:return Ag;case 5124:case 35670:return Rg;case 35667:case 35671:return Cg;case 35668:case 35672:return Pg;case 35669:case 35673:return Lg;case 5125:return Ig;case 36294:return Dg;case 36295:return Ug;case 36296:return Ng;case 35678:case 36198:case 36298:case 36306:case 35682:return Fg;case 35679:case 36299:case 36307:return Og;case 35680:case 36300:case 36308:case 36293:return kg;case 36289:case 36303:case 36311:case 36292:return zg}}function Hg(n,t){n.uniform1fv(this.addr,t)}function Vg(n,t){const e=Ws(t,this.size,2);n.uniform2fv(this.addr,e)}function Gg(n,t){const e=Ws(t,this.size,3);n.uniform3fv(this.addr,e)}function Wg(n,t){const e=Ws(t,this.size,4);n.uniform4fv(this.addr,e)}function qg(n,t){const e=Ws(t,this.size,4);n.uniformMatrix2fv(this.addr,!1,e)}function Xg(n,t){const e=Ws(t,this.size,9);n.uniformMatrix3fv(this.addr,!1,e)}function Yg(n,t){const e=Ws(t,this.size,16);n.uniformMatrix4fv(this.addr,!1,e)}function Kg(n,t){n.uniform1iv(this.addr,t)}function $g(n,t){n.uniform2iv(this.addr,t)}function Zg(n,t){n.uniform3iv(this.addr,t)}function Jg(n,t){n.uniform4iv(this.addr,t)}function jg(n,t){n.uniform1uiv(this.addr,t)}function Qg(n,t){n.uniform2uiv(this.addr,t)}function tv(n,t){n.uniform3uiv(this.addr,t)}function ev(n,t){n.uniform4uiv(this.addr,t)}function nv(n,t,e){const i=this.cache,s=t.length,r=ka(e,s);en(i,r)||(n.uniform1iv(this.addr,r),nn(i,r));for(let a=0;a!==s;++a)e.setTexture2D(t[a]||wh,r[a])}function iv(n,t,e){const i=this.cache,s=t.length,r=ka(e,s);en(i,r)||(n.uniform1iv(this.addr,r),nn(i,r));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||Th,r[a])}function sv(n,t,e){const i=this.cache,s=t.length,r=ka(e,s);en(i,r)||(n.uniform1iv(this.addr,r),nn(i,r));for(let a=0;a!==s;++a)e.setTextureCube(t[a]||Ah,r[a])}function rv(n,t,e){const i=this.cache,s=t.length,r=ka(e,s);en(i,r)||(n.uniform1iv(this.addr,r),nn(i,r));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||Eh,r[a])}function av(n){switch(n){case 5126:return Hg;case 35664:return Vg;case 35665:return Gg;case 35666:return Wg;case 35674:return qg;case 35675:return Xg;case 35676:return Yg;case 5124:case 35670:return Kg;case 35667:case 35671:return $g;case 35668:case 35672:return Zg;case 35669:case 35673:return Jg;case 5125:return jg;case 36294:return Qg;case 36295:return tv;case 36296:return ev;case 35678:case 36198:case 36298:case 36306:case 35682:return nv;case 35679:case 36299:case 36307:return iv;case 35680:case 36300:case 36308:case 36293:return sv;case 36289:case 36303:case 36311:case 36292:return rv}}class ov{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=Bg(e.type)}}class cv{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=av(e.type)}}class lv{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){const s=this.seq;for(let r=0,a=s.length;r!==a;++r){const o=s[r];o.setValue(t,e[o.id],i)}}}const Co=/(\w+)(\])?(\[|\.)?/g;function ru(n,t){n.seq.push(t),n.map[t.id]=t}function uv(n,t,e){const i=n.name,s=i.length;for(Co.lastIndex=0;;){const r=Co.exec(i),a=Co.lastIndex;let o=r[1];const c=r[2]==="]",l=r[3];if(c&&(o=o|0),l===void 0||l==="["&&a+2===s){ru(e,l===void 0?new ov(o,n,t):new cv(o,n,t));break}else{let u=e.map[o];u===void 0&&(u=new lv(o),ru(e,u)),e=u}}}class wa{constructor(t,e){this.seq=[],this.map={};const i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<i;++s){const r=t.getActiveUniform(e,s),a=t.getUniformLocation(e,r.name);uv(r,a,this)}}setValue(t,e,i,s){const r=this.map[e];r!==void 0&&r.setValue(t,i,s)}setOptional(t,e,i){const s=e[i];s!==void 0&&this.setValue(t,i,s)}static upload(t,e,i,s){for(let r=0,a=e.length;r!==a;++r){const o=e[r],c=i[o.id];c.needsUpdate!==!1&&o.setValue(t,c.value,s)}}static seqWithValue(t,e){const i=[];for(let s=0,r=t.length;s!==r;++s){const a=t[s];a.id in e&&i.push(a)}return i}}function au(n,t,e){const i=n.createShader(t);return n.shaderSource(i,e),n.compileShader(i),i}const hv=37297;let fv=0;function dv(n,t){const e=n.split(`
`),i=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=s;a<r;a++){const o=a+1;i.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return i.join(`
`)}const ou=new me;function pv(n){Re._getMatrix(ou,Re.workingColorSpace,n);const t=`mat3( ${ou.elements.map(e=>e.toFixed(4))} )`;switch(Re.getTransfer(n)){case Ra:return[t,"LinearTransferOETF"];case Ne:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",n),[t,"LinearTransferOETF"]}}function cu(n,t,e){const i=n.getShaderParameter(t,n.COMPILE_STATUS),r=(n.getShaderInfoLog(t)||"").trim();if(i&&r==="")return"";const a=/ERROR: 0:(\d+)/.exec(r);if(a){const o=parseInt(a[1]);return e.toUpperCase()+`

`+r+`

`+dv(n.getShaderSource(t),o)}else return r}function mv(n,t){const e=pv(t);return[`vec4 ${n}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function gv(n,t){let e;switch(t){case wf:e="Linear";break;case Ef:e="Reinhard";break;case Tf:e="Cineon";break;case zu:e="ACESFilmic";break;case Rf:e="AgX";break;case Cf:e="Neutral";break;case Af:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+n+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}const pa=new L;function vv(){Re.getLuminanceCoefficients(pa);const n=pa.x.toFixed(4),t=pa.y.toFixed(4),e=pa.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function _v(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(rr).join(`
`)}function xv(n){const t=[];for(const e in n){const i=n[e];i!==!1&&t.push("#define "+e+" "+i)}return t.join(`
`)}function yv(n,t){const e={},i=n.getProgramParameter(t,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){const r=n.getActiveAttrib(t,s),a=r.name;let o=1;r.type===n.FLOAT_MAT2&&(o=2),r.type===n.FLOAT_MAT3&&(o=3),r.type===n.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:n.getAttribLocation(t,a),locationSize:o}}return e}function rr(n){return n!==""}function lu(n,t){const e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function uu(n,t){return n.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const Mv=/^[ \t]*#include +<([\w\d./]+)>/gm;function wc(n){return n.replace(Mv,bv)}const Sv=new Map;function bv(n,t){let e=ve[t];if(e===void 0){const i=Sv.get(t);if(i!==void 0)e=ve[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,i);else throw new Error("Can not resolve #include <"+t+">")}return wc(e)}const wv=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function hu(n){return n.replace(wv,Ev)}function Ev(n,t,e,i){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function fu(n){let t=`precision ${n.precision} float;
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
#define LOW_PRECISION`),t}function Tv(n){let t="SHADOWMAP_TYPE_BASIC";return n.shadowMapType===Fu?t="SHADOWMAP_TYPE_PCF":n.shadowMapType===Ou?t="SHADOWMAP_TYPE_PCF_SOFT":n.shadowMapType===gi&&(t="SHADOWMAP_TYPE_VSM"),t}function Av(n){let t="ENVMAP_TYPE_CUBE";if(n.envMap)switch(n.envMapMode){case Us:case Ns:t="ENVMAP_TYPE_CUBE";break;case Na:t="ENVMAP_TYPE_CUBE_UV";break}return t}function Rv(n){let t="ENVMAP_MODE_REFLECTION";return n.envMap&&n.envMapMode===Ns&&(t="ENVMAP_MODE_REFRACTION"),t}function Cv(n){let t="ENVMAP_BLENDING_NONE";if(n.envMap)switch(n.combine){case ku:t="ENVMAP_BLENDING_MULTIPLY";break;case Sf:t="ENVMAP_BLENDING_MIX";break;case bf:t="ENVMAP_BLENDING_ADD";break}return t}function Pv(n){const t=n.envMapCubeUVHeight;if(t===null)return null;const e=Math.log2(t)-2,i=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:i,maxMip:e}}function Lv(n,t,e,i){const s=n.getContext(),r=e.defines;let a=e.vertexShader,o=e.fragmentShader;const c=Tv(e),l=Av(e),h=Rv(e),u=Cv(e),f=Pv(e),d=_v(e),g=xv(r),_=s.createProgram();let m,p,b=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(rr).join(`
`),m.length>0&&(m+=`
`),p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(rr).join(`
`),p.length>0&&(p+=`
`)):(m=[fu(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(rr).join(`
`),p=[fu(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+l:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Di?"#define TONE_MAPPING":"",e.toneMapping!==Di?ve.tonemapping_pars_fragment:"",e.toneMapping!==Di?gv("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",ve.colorspace_pars_fragment,mv("linearToOutputTexel",e.outputColorSpace),vv(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(rr).join(`
`)),a=wc(a),a=lu(a,e),a=uu(a,e),o=wc(o),o=lu(o,e),o=uu(o,e),a=hu(a),o=hu(o),e.isRawShaderMaterial!==!0&&(b=`#version 300 es
`,m=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,p=["#define varying in",e.glslVersion===ll?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===ll?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);const M=b+m+a,v=b+p+o,T=au(s,s.VERTEX_SHADER,M),E=au(s,s.FRAGMENT_SHADER,v);s.attachShader(_,T),s.attachShader(_,E),e.index0AttributeName!==void 0?s.bindAttribLocation(_,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(_,0,"position"),s.linkProgram(_);function R(P){if(n.debug.checkShaderErrors){const U=s.getProgramInfoLog(_)||"",V=s.getShaderInfoLog(T)||"",J=s.getShaderInfoLog(E)||"",K=U.trim(),N=V.trim(),F=J.trim();let W=!0,_t=!0;if(s.getProgramParameter(_,s.LINK_STATUS)===!1)if(W=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,_,T,E);else{const St=cu(s,T,"vertex"),xt=cu(s,E,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(_,s.VALIDATE_STATUS)+`

Material Name: `+P.name+`
Material Type: `+P.type+`

Program Info Log: `+K+`
`+St+`
`+xt)}else K!==""?console.warn("THREE.WebGLProgram: Program Info Log:",K):(N===""||F==="")&&(_t=!1);_t&&(P.diagnostics={runnable:W,programLog:K,vertexShader:{log:N,prefix:m},fragmentShader:{log:F,prefix:p}})}s.deleteShader(T),s.deleteShader(E),C=new wa(s,_),S=yv(s,_)}let C;this.getUniforms=function(){return C===void 0&&R(this),C};let S;this.getAttributes=function(){return S===void 0&&R(this),S};let y=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return y===!1&&(y=s.getProgramParameter(_,hv)),y},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(_),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=fv++,this.cacheKey=t,this.usedTimes=1,this.program=_,this.vertexShader=T,this.fragmentShader=E,this}let Iv=0;class Dv{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){const e=t.vertexShader,i=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(i),a=this._getShaderCacheForMaterial(t);return a.has(s)===!1&&(a.add(s),s.usedTimes++),a.has(r)===!1&&(a.add(r),r.usedTimes++),this}remove(t){const e=this.materialCache.get(t);for(const i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const e=this.materialCache;let i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){const e=this.shaderCache;let i=e.get(t);return i===void 0&&(i=new Uv(t),e.set(t,i)),i}}class Uv{constructor(t){this.id=Iv++,this.code=t,this.usedTimes=0}}function Nv(n,t,e,i,s,r,a){const o=new Qu,c=new Dv,l=new Set,h=[],u=s.logarithmicDepthBuffer,f=s.vertexTextures;let d=s.precision;const g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function _(S){return l.add(S),S===0?"uv":`uv${S}`}function m(S,y,P,U,V){const J=U.fog,K=V.geometry,N=S.isMeshStandardMaterial?U.environment:null,F=(S.isMeshStandardMaterial?e:t).get(S.envMap||N),W=F&&F.mapping===Na?F.image.height:null,_t=g[S.type];S.precision!==null&&(d=s.getMaxPrecision(S.precision),d!==S.precision&&console.warn("THREE.WebGLProgram.getParameters:",S.precision,"not supported, using",d,"instead."));const St=K.morphAttributes.position||K.morphAttributes.normal||K.morphAttributes.color,xt=St!==void 0?St.length:0;let Jt=0;K.morphAttributes.position!==void 0&&(Jt=1),K.morphAttributes.normal!==void 0&&(Jt=2),K.morphAttributes.color!==void 0&&(Jt=3);let re,fe,At,X;if(_t){const it=ti[_t];re=it.vertexShader,fe=it.fragmentShader}else re=S.vertexShader,fe=S.fragmentShader,c.update(S),At=c.getVertexShaderID(S),X=c.getFragmentShaderID(S);const et=n.getRenderTarget(),dt=n.state.buffers.depth.getReversed(),Pt=V.isInstancedMesh===!0,bt=V.isBatchedMesh===!0,le=!!S.map,Te=!!S.matcap,I=!!F,ot=!!S.aoMap,rt=!!S.lightMap,nt=!!S.bumpMap,st=!!S.normalMap,yt=!!S.displacementMap,ft=!!S.emissiveMap,wt=!!S.metalnessMap,jt=!!S.roughnessMap,Ot=S.anisotropy>0,A=S.clearcoat>0,x=S.dispersion>0,z=S.iridescence>0,O=S.sheen>0,Q=S.transmission>0,Y=Ot&&!!S.anisotropyMap,Rt=A&&!!S.clearcoatMap,ct=A&&!!S.clearcoatNormalMap,It=A&&!!S.clearcoatRoughnessMap,Nt=z&&!!S.iridescenceMap,lt=z&&!!S.iridescenceThicknessMap,Et=O&&!!S.sheenColorMap,kt=O&&!!S.sheenRoughnessMap,Gt=!!S.specularMap,Lt=!!S.specularColorMap,ce=!!S.specularIntensityMap,D=Q&&!!S.transmissionMap,vt=Q&&!!S.thicknessMap,Tt=!!S.gradientMap,Bt=!!S.alphaMap,pt=S.alphaTest>0,at=!!S.alphaHash,H=!!S.extensions;let $=Di;S.toneMapped&&(et===null||et.isXRRenderTarget===!0)&&($=n.toneMapping);const gt={shaderID:_t,shaderType:S.type,shaderName:S.name,vertexShader:re,fragmentShader:fe,defines:S.defines,customVertexShaderID:At,customFragmentShaderID:X,isRawShaderMaterial:S.isRawShaderMaterial===!0,glslVersion:S.glslVersion,precision:d,batching:bt,batchingColor:bt&&V._colorsTexture!==null,instancing:Pt,instancingColor:Pt&&V.instanceColor!==null,instancingMorph:Pt&&V.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:et===null?n.outputColorSpace:et.isXRRenderTarget===!0?et.texture.colorSpace:Fs,alphaToCoverage:!!S.alphaToCoverage,map:le,matcap:Te,envMap:I,envMapMode:I&&F.mapping,envMapCubeUVHeight:W,aoMap:ot,lightMap:rt,bumpMap:nt,normalMap:st,displacementMap:f&&yt,emissiveMap:ft,normalMapObjectSpace:st&&S.normalMapType===Df,normalMapTangentSpace:st&&S.normalMapType===Ku,metalnessMap:wt,roughnessMap:jt,anisotropy:Ot,anisotropyMap:Y,clearcoat:A,clearcoatMap:Rt,clearcoatNormalMap:ct,clearcoatRoughnessMap:It,dispersion:x,iridescence:z,iridescenceMap:Nt,iridescenceThicknessMap:lt,sheen:O,sheenColorMap:Et,sheenRoughnessMap:kt,specularMap:Gt,specularColorMap:Lt,specularIntensityMap:ce,transmission:Q,transmissionMap:D,thicknessMap:vt,gradientMap:Tt,opaque:S.transparent===!1&&S.blending===ji&&S.alphaToCoverage===!1,alphaMap:Bt,alphaTest:pt,alphaHash:at,combine:S.combine,mapUv:le&&_(S.map.channel),aoMapUv:ot&&_(S.aoMap.channel),lightMapUv:rt&&_(S.lightMap.channel),bumpMapUv:nt&&_(S.bumpMap.channel),normalMapUv:st&&_(S.normalMap.channel),displacementMapUv:yt&&_(S.displacementMap.channel),emissiveMapUv:ft&&_(S.emissiveMap.channel),metalnessMapUv:wt&&_(S.metalnessMap.channel),roughnessMapUv:jt&&_(S.roughnessMap.channel),anisotropyMapUv:Y&&_(S.anisotropyMap.channel),clearcoatMapUv:Rt&&_(S.clearcoatMap.channel),clearcoatNormalMapUv:ct&&_(S.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:It&&_(S.clearcoatRoughnessMap.channel),iridescenceMapUv:Nt&&_(S.iridescenceMap.channel),iridescenceThicknessMapUv:lt&&_(S.iridescenceThicknessMap.channel),sheenColorMapUv:Et&&_(S.sheenColorMap.channel),sheenRoughnessMapUv:kt&&_(S.sheenRoughnessMap.channel),specularMapUv:Gt&&_(S.specularMap.channel),specularColorMapUv:Lt&&_(S.specularColorMap.channel),specularIntensityMapUv:ce&&_(S.specularIntensityMap.channel),transmissionMapUv:D&&_(S.transmissionMap.channel),thicknessMapUv:vt&&_(S.thicknessMap.channel),alphaMapUv:Bt&&_(S.alphaMap.channel),vertexTangents:!!K.attributes.tangent&&(st||Ot),vertexColors:S.vertexColors,vertexAlphas:S.vertexColors===!0&&!!K.attributes.color&&K.attributes.color.itemSize===4,pointsUvs:V.isPoints===!0&&!!K.attributes.uv&&(le||Bt),fog:!!J,useFog:S.fog===!0,fogExp2:!!J&&J.isFogExp2,flatShading:S.flatShading===!0&&S.wireframe===!1,sizeAttenuation:S.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:dt,skinning:V.isSkinnedMesh===!0,morphTargets:K.morphAttributes.position!==void 0,morphNormals:K.morphAttributes.normal!==void 0,morphColors:K.morphAttributes.color!==void 0,morphTargetsCount:xt,morphTextureStride:Jt,numDirLights:y.directional.length,numPointLights:y.point.length,numSpotLights:y.spot.length,numSpotLightMaps:y.spotLightMap.length,numRectAreaLights:y.rectArea.length,numHemiLights:y.hemi.length,numDirLightShadows:y.directionalShadowMap.length,numPointLightShadows:y.pointShadowMap.length,numSpotLightShadows:y.spotShadowMap.length,numSpotLightShadowsWithMaps:y.numSpotLightShadowsWithMaps,numLightProbes:y.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:S.dithering,shadowMapEnabled:n.shadowMap.enabled&&P.length>0,shadowMapType:n.shadowMap.type,toneMapping:$,decodeVideoTexture:le&&S.map.isVideoTexture===!0&&Re.getTransfer(S.map.colorSpace)===Ne,decodeVideoTextureEmissive:ft&&S.emissiveMap.isVideoTexture===!0&&Re.getTransfer(S.emissiveMap.colorSpace)===Ne,premultipliedAlpha:S.premultipliedAlpha,doubleSided:S.side===qe,flipSided:S.side===mn,useDepthPacking:S.depthPacking>=0,depthPacking:S.depthPacking||0,index0AttributeName:S.index0AttributeName,extensionClipCullDistance:H&&S.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(H&&S.extensions.multiDraw===!0||bt)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:S.customProgramCacheKey()};return gt.vertexUv1s=l.has(1),gt.vertexUv2s=l.has(2),gt.vertexUv3s=l.has(3),l.clear(),gt}function p(S){const y=[];if(S.shaderID?y.push(S.shaderID):(y.push(S.customVertexShaderID),y.push(S.customFragmentShaderID)),S.defines!==void 0)for(const P in S.defines)y.push(P),y.push(S.defines[P]);return S.isRawShaderMaterial===!1&&(b(y,S),M(y,S),y.push(n.outputColorSpace)),y.push(S.customProgramCacheKey),y.join()}function b(S,y){S.push(y.precision),S.push(y.outputColorSpace),S.push(y.envMapMode),S.push(y.envMapCubeUVHeight),S.push(y.mapUv),S.push(y.alphaMapUv),S.push(y.lightMapUv),S.push(y.aoMapUv),S.push(y.bumpMapUv),S.push(y.normalMapUv),S.push(y.displacementMapUv),S.push(y.emissiveMapUv),S.push(y.metalnessMapUv),S.push(y.roughnessMapUv),S.push(y.anisotropyMapUv),S.push(y.clearcoatMapUv),S.push(y.clearcoatNormalMapUv),S.push(y.clearcoatRoughnessMapUv),S.push(y.iridescenceMapUv),S.push(y.iridescenceThicknessMapUv),S.push(y.sheenColorMapUv),S.push(y.sheenRoughnessMapUv),S.push(y.specularMapUv),S.push(y.specularColorMapUv),S.push(y.specularIntensityMapUv),S.push(y.transmissionMapUv),S.push(y.thicknessMapUv),S.push(y.combine),S.push(y.fogExp2),S.push(y.sizeAttenuation),S.push(y.morphTargetsCount),S.push(y.morphAttributeCount),S.push(y.numDirLights),S.push(y.numPointLights),S.push(y.numSpotLights),S.push(y.numSpotLightMaps),S.push(y.numHemiLights),S.push(y.numRectAreaLights),S.push(y.numDirLightShadows),S.push(y.numPointLightShadows),S.push(y.numSpotLightShadows),S.push(y.numSpotLightShadowsWithMaps),S.push(y.numLightProbes),S.push(y.shadowMapType),S.push(y.toneMapping),S.push(y.numClippingPlanes),S.push(y.numClipIntersection),S.push(y.depthPacking)}function M(S,y){o.disableAll(),y.supportsVertexTextures&&o.enable(0),y.instancing&&o.enable(1),y.instancingColor&&o.enable(2),y.instancingMorph&&o.enable(3),y.matcap&&o.enable(4),y.envMap&&o.enable(5),y.normalMapObjectSpace&&o.enable(6),y.normalMapTangentSpace&&o.enable(7),y.clearcoat&&o.enable(8),y.iridescence&&o.enable(9),y.alphaTest&&o.enable(10),y.vertexColors&&o.enable(11),y.vertexAlphas&&o.enable(12),y.vertexUv1s&&o.enable(13),y.vertexUv2s&&o.enable(14),y.vertexUv3s&&o.enable(15),y.vertexTangents&&o.enable(16),y.anisotropy&&o.enable(17),y.alphaHash&&o.enable(18),y.batching&&o.enable(19),y.dispersion&&o.enable(20),y.batchingColor&&o.enable(21),y.gradientMap&&o.enable(22),S.push(o.mask),o.disableAll(),y.fog&&o.enable(0),y.useFog&&o.enable(1),y.flatShading&&o.enable(2),y.logarithmicDepthBuffer&&o.enable(3),y.reversedDepthBuffer&&o.enable(4),y.skinning&&o.enable(5),y.morphTargets&&o.enable(6),y.morphNormals&&o.enable(7),y.morphColors&&o.enable(8),y.premultipliedAlpha&&o.enable(9),y.shadowMapEnabled&&o.enable(10),y.doubleSided&&o.enable(11),y.flipSided&&o.enable(12),y.useDepthPacking&&o.enable(13),y.dithering&&o.enable(14),y.transmission&&o.enable(15),y.sheen&&o.enable(16),y.opaque&&o.enable(17),y.pointsUvs&&o.enable(18),y.decodeVideoTexture&&o.enable(19),y.decodeVideoTextureEmissive&&o.enable(20),y.alphaToCoverage&&o.enable(21),S.push(o.mask)}function v(S){const y=g[S.type];let P;if(y){const U=ti[y];P=bd.clone(U.uniforms)}else P=S.uniforms;return P}function T(S,y){let P;for(let U=0,V=h.length;U<V;U++){const J=h[U];if(J.cacheKey===y){P=J,++P.usedTimes;break}}return P===void 0&&(P=new Lv(n,y,S,r),h.push(P)),P}function E(S){if(--S.usedTimes===0){const y=h.indexOf(S);h[y]=h[h.length-1],h.pop(),S.destroy()}}function R(S){c.remove(S)}function C(){c.dispose()}return{getParameters:m,getProgramCacheKey:p,getUniforms:v,acquireProgram:T,releaseProgram:E,releaseShaderCache:R,programs:h,dispose:C}}function Fv(){let n=new WeakMap;function t(a){return n.has(a)}function e(a){let o=n.get(a);return o===void 0&&(o={},n.set(a,o)),o}function i(a){n.delete(a)}function s(a,o,c){n.get(a)[o]=c}function r(){n=new WeakMap}return{has:t,get:e,remove:i,update:s,dispose:r}}function Ov(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.material.id!==t.material.id?n.material.id-t.material.id:n.z!==t.z?n.z-t.z:n.id-t.id}function du(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.z!==t.z?t.z-n.z:n.id-t.id}function pu(){const n=[];let t=0;const e=[],i=[],s=[];function r(){t=0,e.length=0,i.length=0,s.length=0}function a(u,f,d,g,_,m){let p=n[t];return p===void 0?(p={id:u.id,object:u,geometry:f,material:d,groupOrder:g,renderOrder:u.renderOrder,z:_,group:m},n[t]=p):(p.id=u.id,p.object=u,p.geometry=f,p.material=d,p.groupOrder=g,p.renderOrder=u.renderOrder,p.z=_,p.group=m),t++,p}function o(u,f,d,g,_,m){const p=a(u,f,d,g,_,m);d.transmission>0?i.push(p):d.transparent===!0?s.push(p):e.push(p)}function c(u,f,d,g,_,m){const p=a(u,f,d,g,_,m);d.transmission>0?i.unshift(p):d.transparent===!0?s.unshift(p):e.unshift(p)}function l(u,f){e.length>1&&e.sort(u||Ov),i.length>1&&i.sort(f||du),s.length>1&&s.sort(f||du)}function h(){for(let u=t,f=n.length;u<f;u++){const d=n[u];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:e,transmissive:i,transparent:s,init:r,push:o,unshift:c,finish:h,sort:l}}function kv(){let n=new WeakMap;function t(i,s){const r=n.get(i);let a;return r===void 0?(a=new pu,n.set(i,[a])):s>=r.length?(a=new pu,r.push(a)):a=r[s],a}function e(){n=new WeakMap}return{get:t,dispose:e}}function zv(){const n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new L,color:new Yt};break;case"SpotLight":e={position:new L,direction:new L,color:new Yt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new L,color:new Yt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new L,skyColor:new Yt,groundColor:new Yt};break;case"RectAreaLight":e={color:new Yt,position:new L,halfWidth:new L,halfHeight:new L};break}return n[t.id]=e,e}}}function Bv(){const n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new mt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new mt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new mt,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[t.id]=e,e}}}let Hv=0;function Vv(n,t){return(t.castShadow?2:0)-(n.castShadow?2:0)+(t.map?1:0)-(n.map?1:0)}function Gv(n){const t=new zv,e=Bv(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)i.probe.push(new L);const s=new L,r=new De,a=new De;function o(l){let h=0,u=0,f=0;for(let S=0;S<9;S++)i.probe[S].set(0,0,0);let d=0,g=0,_=0,m=0,p=0,b=0,M=0,v=0,T=0,E=0,R=0;l.sort(Vv);for(let S=0,y=l.length;S<y;S++){const P=l[S],U=P.color,V=P.intensity,J=P.distance,K=P.shadow&&P.shadow.map?P.shadow.map.texture:null;if(P.isAmbientLight)h+=U.r*V,u+=U.g*V,f+=U.b*V;else if(P.isLightProbe){for(let N=0;N<9;N++)i.probe[N].addScaledVector(P.sh.coefficients[N],V);R++}else if(P.isDirectionalLight){const N=t.get(P);if(N.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){const F=P.shadow,W=e.get(P);W.shadowIntensity=F.intensity,W.shadowBias=F.bias,W.shadowNormalBias=F.normalBias,W.shadowRadius=F.radius,W.shadowMapSize=F.mapSize,i.directionalShadow[d]=W,i.directionalShadowMap[d]=K,i.directionalShadowMatrix[d]=P.shadow.matrix,b++}i.directional[d]=N,d++}else if(P.isSpotLight){const N=t.get(P);N.position.setFromMatrixPosition(P.matrixWorld),N.color.copy(U).multiplyScalar(V),N.distance=J,N.coneCos=Math.cos(P.angle),N.penumbraCos=Math.cos(P.angle*(1-P.penumbra)),N.decay=P.decay,i.spot[_]=N;const F=P.shadow;if(P.map&&(i.spotLightMap[T]=P.map,T++,F.updateMatrices(P),P.castShadow&&E++),i.spotLightMatrix[_]=F.matrix,P.castShadow){const W=e.get(P);W.shadowIntensity=F.intensity,W.shadowBias=F.bias,W.shadowNormalBias=F.normalBias,W.shadowRadius=F.radius,W.shadowMapSize=F.mapSize,i.spotShadow[_]=W,i.spotShadowMap[_]=K,v++}_++}else if(P.isRectAreaLight){const N=t.get(P);N.color.copy(U).multiplyScalar(V),N.halfWidth.set(P.width*.5,0,0),N.halfHeight.set(0,P.height*.5,0),i.rectArea[m]=N,m++}else if(P.isPointLight){const N=t.get(P);if(N.color.copy(P.color).multiplyScalar(P.intensity),N.distance=P.distance,N.decay=P.decay,P.castShadow){const F=P.shadow,W=e.get(P);W.shadowIntensity=F.intensity,W.shadowBias=F.bias,W.shadowNormalBias=F.normalBias,W.shadowRadius=F.radius,W.shadowMapSize=F.mapSize,W.shadowCameraNear=F.camera.near,W.shadowCameraFar=F.camera.far,i.pointShadow[g]=W,i.pointShadowMap[g]=K,i.pointShadowMatrix[g]=P.shadow.matrix,M++}i.point[g]=N,g++}else if(P.isHemisphereLight){const N=t.get(P);N.skyColor.copy(P.color).multiplyScalar(V),N.groundColor.copy(P.groundColor).multiplyScalar(V),i.hemi[p]=N,p++}}m>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=Dt.LTC_FLOAT_1,i.rectAreaLTC2=Dt.LTC_FLOAT_2):(i.rectAreaLTC1=Dt.LTC_HALF_1,i.rectAreaLTC2=Dt.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=u,i.ambient[2]=f;const C=i.hash;(C.directionalLength!==d||C.pointLength!==g||C.spotLength!==_||C.rectAreaLength!==m||C.hemiLength!==p||C.numDirectionalShadows!==b||C.numPointShadows!==M||C.numSpotShadows!==v||C.numSpotMaps!==T||C.numLightProbes!==R)&&(i.directional.length=d,i.spot.length=_,i.rectArea.length=m,i.point.length=g,i.hemi.length=p,i.directionalShadow.length=b,i.directionalShadowMap.length=b,i.pointShadow.length=M,i.pointShadowMap.length=M,i.spotShadow.length=v,i.spotShadowMap.length=v,i.directionalShadowMatrix.length=b,i.pointShadowMatrix.length=M,i.spotLightMatrix.length=v+T-E,i.spotLightMap.length=T,i.numSpotLightShadowsWithMaps=E,i.numLightProbes=R,C.directionalLength=d,C.pointLength=g,C.spotLength=_,C.rectAreaLength=m,C.hemiLength=p,C.numDirectionalShadows=b,C.numPointShadows=M,C.numSpotShadows=v,C.numSpotMaps=T,C.numLightProbes=R,i.version=Hv++)}function c(l,h){let u=0,f=0,d=0,g=0,_=0;const m=h.matrixWorldInverse;for(let p=0,b=l.length;p<b;p++){const M=l[p];if(M.isDirectionalLight){const v=i.directional[u];v.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),v.direction.sub(s),v.direction.transformDirection(m),u++}else if(M.isSpotLight){const v=i.spot[d];v.position.setFromMatrixPosition(M.matrixWorld),v.position.applyMatrix4(m),v.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),v.direction.sub(s),v.direction.transformDirection(m),d++}else if(M.isRectAreaLight){const v=i.rectArea[g];v.position.setFromMatrixPosition(M.matrixWorld),v.position.applyMatrix4(m),a.identity(),r.copy(M.matrixWorld),r.premultiply(m),a.extractRotation(r),v.halfWidth.set(M.width*.5,0,0),v.halfHeight.set(0,M.height*.5,0),v.halfWidth.applyMatrix4(a),v.halfHeight.applyMatrix4(a),g++}else if(M.isPointLight){const v=i.point[f];v.position.setFromMatrixPosition(M.matrixWorld),v.position.applyMatrix4(m),f++}else if(M.isHemisphereLight){const v=i.hemi[_];v.direction.setFromMatrixPosition(M.matrixWorld),v.direction.transformDirection(m),_++}}}return{setup:o,setupView:c,state:i}}function mu(n){const t=new Gv(n),e=[],i=[];function s(h){l.camera=h,e.length=0,i.length=0}function r(h){e.push(h)}function a(h){i.push(h)}function o(){t.setup(e)}function c(h){t.setupView(e,h)}const l={lightsArray:e,shadowsArray:i,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:l,setupLights:o,setupLightsView:c,pushLight:r,pushShadow:a}}function Wv(n){let t=new WeakMap;function e(s,r=0){const a=t.get(s);let o;return a===void 0?(o=new mu(n),t.set(s,[o])):r>=a.length?(o=new mu(n),a.push(o)):o=a[r],o}function i(){t=new WeakMap}return{get:e,dispose:i}}const qv=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Xv=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
#include <packing>
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = unpackRGBATo2Half( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ) );
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = unpackRGBAToDepth( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ) );
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( squared_mean - mean * mean );
	gl_FragColor = pack2HalfToRGBA( vec2( mean, std_dev ) );
}`;function Yv(n,t,e){let i=new Vc;const s=new mt,r=new mt,a=new Fe,o=new vp({depthPacking:If}),c=new _p,l={},h=e.maxTextureSize,u={[bi]:mn,[mn]:bi,[qe]:qe},f=new jn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new mt},radius:{value:4}},vertexShader:qv,fragmentShader:Xv}),d=f.clone();d.defines.HORIZONTAL_PASS=1;const g=new sn;g.setAttribute("position",new wn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const _=new G(g,f),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Fu;let p=this.type;this.render=function(E,R,C){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||E.length===0)return;const S=n.getRenderTarget(),y=n.getActiveCubeFace(),P=n.getActiveMipmapLevel(),U=n.state;U.setBlending(Ii),U.buffers.depth.getReversed()===!0?U.buffers.color.setClear(0,0,0,0):U.buffers.color.setClear(1,1,1,1),U.buffers.depth.setTest(!0),U.setScissorTest(!1);const V=p!==gi&&this.type===gi,J=p===gi&&this.type!==gi;for(let K=0,N=E.length;K<N;K++){const F=E[K],W=F.shadow;if(W===void 0){console.warn("THREE.WebGLShadowMap:",F,"has no shadow.");continue}if(W.autoUpdate===!1&&W.needsUpdate===!1)continue;s.copy(W.mapSize);const _t=W.getFrameExtents();if(s.multiply(_t),r.copy(W.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/_t.x),s.x=r.x*_t.x,W.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/_t.y),s.y=r.y*_t.y,W.mapSize.y=r.y)),W.map===null||V===!0||J===!0){const xt=this.type!==gi?{minFilter:bn,magFilter:bn}:{};W.map!==null&&W.map.dispose(),W.map=new es(s.x,s.y,xt),W.map.texture.name=F.name+".shadowMap",W.camera.updateProjectionMatrix()}n.setRenderTarget(W.map),n.clear();const St=W.getViewportCount();for(let xt=0;xt<St;xt++){const Jt=W.getViewport(xt);a.set(r.x*Jt.x,r.y*Jt.y,r.x*Jt.z,r.y*Jt.w),U.viewport(a),W.updateMatrices(F,xt),i=W.getFrustum(),v(R,C,W.camera,F,this.type)}W.isPointLightShadow!==!0&&this.type===gi&&b(W,C),W.needsUpdate=!1}p=this.type,m.needsUpdate=!1,n.setRenderTarget(S,y,P)};function b(E,R){const C=t.update(_);f.defines.VSM_SAMPLES!==E.blurSamples&&(f.defines.VSM_SAMPLES=E.blurSamples,d.defines.VSM_SAMPLES=E.blurSamples,f.needsUpdate=!0,d.needsUpdate=!0),E.mapPass===null&&(E.mapPass=new es(s.x,s.y)),f.uniforms.shadow_pass.value=E.map.texture,f.uniforms.resolution.value=E.mapSize,f.uniforms.radius.value=E.radius,n.setRenderTarget(E.mapPass),n.clear(),n.renderBufferDirect(R,null,C,f,_,null),d.uniforms.shadow_pass.value=E.mapPass.texture,d.uniforms.resolution.value=E.mapSize,d.uniforms.radius.value=E.radius,n.setRenderTarget(E.map),n.clear(),n.renderBufferDirect(R,null,C,d,_,null)}function M(E,R,C,S){let y=null;const P=C.isPointLight===!0?E.customDistanceMaterial:E.customDepthMaterial;if(P!==void 0)y=P;else if(y=C.isPointLight===!0?c:o,n.localClippingEnabled&&R.clipShadows===!0&&Array.isArray(R.clippingPlanes)&&R.clippingPlanes.length!==0||R.displacementMap&&R.displacementScale!==0||R.alphaMap&&R.alphaTest>0||R.map&&R.alphaTest>0||R.alphaToCoverage===!0){const U=y.uuid,V=R.uuid;let J=l[U];J===void 0&&(J={},l[U]=J);let K=J[V];K===void 0&&(K=y.clone(),J[V]=K,R.addEventListener("dispose",T)),y=K}if(y.visible=R.visible,y.wireframe=R.wireframe,S===gi?y.side=R.shadowSide!==null?R.shadowSide:R.side:y.side=R.shadowSide!==null?R.shadowSide:u[R.side],y.alphaMap=R.alphaMap,y.alphaTest=R.alphaToCoverage===!0?.5:R.alphaTest,y.map=R.map,y.clipShadows=R.clipShadows,y.clippingPlanes=R.clippingPlanes,y.clipIntersection=R.clipIntersection,y.displacementMap=R.displacementMap,y.displacementScale=R.displacementScale,y.displacementBias=R.displacementBias,y.wireframeLinewidth=R.wireframeLinewidth,y.linewidth=R.linewidth,C.isPointLight===!0&&y.isMeshDistanceMaterial===!0){const U=n.properties.get(y);U.light=C}return y}function v(E,R,C,S,y){if(E.visible===!1)return;if(E.layers.test(R.layers)&&(E.isMesh||E.isLine||E.isPoints)&&(E.castShadow||E.receiveShadow&&y===gi)&&(!E.frustumCulled||i.intersectsObject(E))){E.modelViewMatrix.multiplyMatrices(C.matrixWorldInverse,E.matrixWorld);const V=t.update(E),J=E.material;if(Array.isArray(J)){const K=V.groups;for(let N=0,F=K.length;N<F;N++){const W=K[N],_t=J[W.materialIndex];if(_t&&_t.visible){const St=M(E,_t,S,y);E.onBeforeShadow(n,E,R,C,V,St,W),n.renderBufferDirect(C,null,V,St,E,W),E.onAfterShadow(n,E,R,C,V,St,W)}}}else if(J.visible){const K=M(E,J,S,y);E.onBeforeShadow(n,E,R,C,V,K,null),n.renderBufferDirect(C,null,V,K,E,null),E.onAfterShadow(n,E,R,C,V,K,null)}}const U=E.children;for(let V=0,J=U.length;V<J;V++)v(U[V],R,C,S,y)}function T(E){E.target.removeEventListener("dispose",T);for(const C in l){const S=l[C],y=E.target.uuid;y in S&&(S[y].dispose(),delete S[y])}}}const Kv={[No]:Fo,[Oo]:Bo,[ko]:Ho,[Ds]:zo,[Fo]:No,[Bo]:Oo,[Ho]:ko,[zo]:Ds};function $v(n,t){function e(){let D=!1;const vt=new Fe;let Tt=null;const Bt=new Fe(0,0,0,0);return{setMask:function(pt){Tt!==pt&&!D&&(n.colorMask(pt,pt,pt,pt),Tt=pt)},setLocked:function(pt){D=pt},setClear:function(pt,at,H,$,gt){gt===!0&&(pt*=$,at*=$,H*=$),vt.set(pt,at,H,$),Bt.equals(vt)===!1&&(n.clearColor(pt,at,H,$),Bt.copy(vt))},reset:function(){D=!1,Tt=null,Bt.set(-1,0,0,0)}}}function i(){let D=!1,vt=!1,Tt=null,Bt=null,pt=null;return{setReversed:function(at){if(vt!==at){const H=t.get("EXT_clip_control");at?H.clipControlEXT(H.LOWER_LEFT_EXT,H.ZERO_TO_ONE_EXT):H.clipControlEXT(H.LOWER_LEFT_EXT,H.NEGATIVE_ONE_TO_ONE_EXT),vt=at;const $=pt;pt=null,this.setClear($)}},getReversed:function(){return vt},setTest:function(at){at?et(n.DEPTH_TEST):dt(n.DEPTH_TEST)},setMask:function(at){Tt!==at&&!D&&(n.depthMask(at),Tt=at)},setFunc:function(at){if(vt&&(at=Kv[at]),Bt!==at){switch(at){case No:n.depthFunc(n.NEVER);break;case Fo:n.depthFunc(n.ALWAYS);break;case Oo:n.depthFunc(n.LESS);break;case Ds:n.depthFunc(n.LEQUAL);break;case ko:n.depthFunc(n.EQUAL);break;case zo:n.depthFunc(n.GEQUAL);break;case Bo:n.depthFunc(n.GREATER);break;case Ho:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}Bt=at}},setLocked:function(at){D=at},setClear:function(at){pt!==at&&(vt&&(at=1-at),n.clearDepth(at),pt=at)},reset:function(){D=!1,Tt=null,Bt=null,pt=null,vt=!1}}}function s(){let D=!1,vt=null,Tt=null,Bt=null,pt=null,at=null,H=null,$=null,gt=null;return{setTest:function(it){D||(it?et(n.STENCIL_TEST):dt(n.STENCIL_TEST))},setMask:function(it){vt!==it&&!D&&(n.stencilMask(it),vt=it)},setFunc:function(it,tt,Ut){(Tt!==it||Bt!==tt||pt!==Ut)&&(n.stencilFunc(it,tt,Ut),Tt=it,Bt=tt,pt=Ut)},setOp:function(it,tt,Ut){(at!==it||H!==tt||$!==Ut)&&(n.stencilOp(it,tt,Ut),at=it,H=tt,$=Ut)},setLocked:function(it){D=it},setClear:function(it){gt!==it&&(n.clearStencil(it),gt=it)},reset:function(){D=!1,vt=null,Tt=null,Bt=null,pt=null,at=null,H=null,$=null,gt=null}}}const r=new e,a=new i,o=new s,c=new WeakMap,l=new WeakMap;let h={},u={},f=new WeakMap,d=[],g=null,_=!1,m=null,p=null,b=null,M=null,v=null,T=null,E=null,R=new Yt(0,0,0),C=0,S=!1,y=null,P=null,U=null,V=null,J=null;const K=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let N=!1,F=0;const W=n.getParameter(n.VERSION);W.indexOf("WebGL")!==-1?(F=parseFloat(/^WebGL (\d)/.exec(W)[1]),N=F>=1):W.indexOf("OpenGL ES")!==-1&&(F=parseFloat(/^OpenGL ES (\d)/.exec(W)[1]),N=F>=2);let _t=null,St={};const xt=n.getParameter(n.SCISSOR_BOX),Jt=n.getParameter(n.VIEWPORT),re=new Fe().fromArray(xt),fe=new Fe().fromArray(Jt);function At(D,vt,Tt,Bt){const pt=new Uint8Array(4),at=n.createTexture();n.bindTexture(D,at),n.texParameteri(D,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(D,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let H=0;H<Tt;H++)D===n.TEXTURE_3D||D===n.TEXTURE_2D_ARRAY?n.texImage3D(vt,0,n.RGBA,1,1,Bt,0,n.RGBA,n.UNSIGNED_BYTE,pt):n.texImage2D(vt+H,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,pt);return at}const X={};X[n.TEXTURE_2D]=At(n.TEXTURE_2D,n.TEXTURE_2D,1),X[n.TEXTURE_CUBE_MAP]=At(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),X[n.TEXTURE_2D_ARRAY]=At(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),X[n.TEXTURE_3D]=At(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),et(n.DEPTH_TEST),a.setFunc(Ds),nt(!1),st(rl),et(n.CULL_FACE),ot(Ii);function et(D){h[D]!==!0&&(n.enable(D),h[D]=!0)}function dt(D){h[D]!==!1&&(n.disable(D),h[D]=!1)}function Pt(D,vt){return u[D]!==vt?(n.bindFramebuffer(D,vt),u[D]=vt,D===n.DRAW_FRAMEBUFFER&&(u[n.FRAMEBUFFER]=vt),D===n.FRAMEBUFFER&&(u[n.DRAW_FRAMEBUFFER]=vt),!0):!1}function bt(D,vt){let Tt=d,Bt=!1;if(D){Tt=f.get(vt),Tt===void 0&&(Tt=[],f.set(vt,Tt));const pt=D.textures;if(Tt.length!==pt.length||Tt[0]!==n.COLOR_ATTACHMENT0){for(let at=0,H=pt.length;at<H;at++)Tt[at]=n.COLOR_ATTACHMENT0+at;Tt.length=pt.length,Bt=!0}}else Tt[0]!==n.BACK&&(Tt[0]=n.BACK,Bt=!0);Bt&&n.drawBuffers(Tt)}function le(D){return g!==D?(n.useProgram(D),g=D,!0):!1}const Te={[Yi]:n.FUNC_ADD,[rf]:n.FUNC_SUBTRACT,[af]:n.FUNC_REVERSE_SUBTRACT};Te[of]=n.MIN,Te[cf]=n.MAX;const I={[lf]:n.ZERO,[uf]:n.ONE,[hf]:n.SRC_COLOR,[Do]:n.SRC_ALPHA,[vf]:n.SRC_ALPHA_SATURATE,[mf]:n.DST_COLOR,[df]:n.DST_ALPHA,[ff]:n.ONE_MINUS_SRC_COLOR,[Uo]:n.ONE_MINUS_SRC_ALPHA,[gf]:n.ONE_MINUS_DST_COLOR,[pf]:n.ONE_MINUS_DST_ALPHA,[_f]:n.CONSTANT_COLOR,[xf]:n.ONE_MINUS_CONSTANT_COLOR,[yf]:n.CONSTANT_ALPHA,[Mf]:n.ONE_MINUS_CONSTANT_ALPHA};function ot(D,vt,Tt,Bt,pt,at,H,$,gt,it){if(D===Ii){_===!0&&(dt(n.BLEND),_=!1);return}if(_===!1&&(et(n.BLEND),_=!0),D!==sf){if(D!==m||it!==S){if((p!==Yi||v!==Yi)&&(n.blendEquation(n.FUNC_ADD),p=Yi,v=Yi),it)switch(D){case ji:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Dn:n.blendFunc(n.ONE,n.ONE);break;case al:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case ol:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",D);break}else switch(D){case ji:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Dn:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case al:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case ol:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",D);break}b=null,M=null,T=null,E=null,R.set(0,0,0),C=0,m=D,S=it}return}pt=pt||vt,at=at||Tt,H=H||Bt,(vt!==p||pt!==v)&&(n.blendEquationSeparate(Te[vt],Te[pt]),p=vt,v=pt),(Tt!==b||Bt!==M||at!==T||H!==E)&&(n.blendFuncSeparate(I[Tt],I[Bt],I[at],I[H]),b=Tt,M=Bt,T=at,E=H),($.equals(R)===!1||gt!==C)&&(n.blendColor($.r,$.g,$.b,gt),R.copy($),C=gt),m=D,S=!1}function rt(D,vt){D.side===qe?dt(n.CULL_FACE):et(n.CULL_FACE);let Tt=D.side===mn;vt&&(Tt=!Tt),nt(Tt),D.blending===ji&&D.transparent===!1?ot(Ii):ot(D.blending,D.blendEquation,D.blendSrc,D.blendDst,D.blendEquationAlpha,D.blendSrcAlpha,D.blendDstAlpha,D.blendColor,D.blendAlpha,D.premultipliedAlpha),a.setFunc(D.depthFunc),a.setTest(D.depthTest),a.setMask(D.depthWrite),r.setMask(D.colorWrite);const Bt=D.stencilWrite;o.setTest(Bt),Bt&&(o.setMask(D.stencilWriteMask),o.setFunc(D.stencilFunc,D.stencilRef,D.stencilFuncMask),o.setOp(D.stencilFail,D.stencilZFail,D.stencilZPass)),ft(D.polygonOffset,D.polygonOffsetFactor,D.polygonOffsetUnits),D.alphaToCoverage===!0?et(n.SAMPLE_ALPHA_TO_COVERAGE):dt(n.SAMPLE_ALPHA_TO_COVERAGE)}function nt(D){y!==D&&(D?n.frontFace(n.CW):n.frontFace(n.CCW),y=D)}function st(D){D!==ef?(et(n.CULL_FACE),D!==P&&(D===rl?n.cullFace(n.BACK):D===nf?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):dt(n.CULL_FACE),P=D}function yt(D){D!==U&&(N&&n.lineWidth(D),U=D)}function ft(D,vt,Tt){D?(et(n.POLYGON_OFFSET_FILL),(V!==vt||J!==Tt)&&(n.polygonOffset(vt,Tt),V=vt,J=Tt)):dt(n.POLYGON_OFFSET_FILL)}function wt(D){D?et(n.SCISSOR_TEST):dt(n.SCISSOR_TEST)}function jt(D){D===void 0&&(D=n.TEXTURE0+K-1),_t!==D&&(n.activeTexture(D),_t=D)}function Ot(D,vt,Tt){Tt===void 0&&(_t===null?Tt=n.TEXTURE0+K-1:Tt=_t);let Bt=St[Tt];Bt===void 0&&(Bt={type:void 0,texture:void 0},St[Tt]=Bt),(Bt.type!==D||Bt.texture!==vt)&&(_t!==Tt&&(n.activeTexture(Tt),_t=Tt),n.bindTexture(D,vt||X[D]),Bt.type=D,Bt.texture=vt)}function A(){const D=St[_t];D!==void 0&&D.type!==void 0&&(n.bindTexture(D.type,null),D.type=void 0,D.texture=void 0)}function x(){try{n.compressedTexImage2D(...arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function z(){try{n.compressedTexImage3D(...arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function O(){try{n.texSubImage2D(...arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function Q(){try{n.texSubImage3D(...arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function Y(){try{n.compressedTexSubImage2D(...arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function Rt(){try{n.compressedTexSubImage3D(...arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function ct(){try{n.texStorage2D(...arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function It(){try{n.texStorage3D(...arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function Nt(){try{n.texImage2D(...arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function lt(){try{n.texImage3D(...arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function Et(D){re.equals(D)===!1&&(n.scissor(D.x,D.y,D.z,D.w),re.copy(D))}function kt(D){fe.equals(D)===!1&&(n.viewport(D.x,D.y,D.z,D.w),fe.copy(D))}function Gt(D,vt){let Tt=l.get(vt);Tt===void 0&&(Tt=new WeakMap,l.set(vt,Tt));let Bt=Tt.get(D);Bt===void 0&&(Bt=n.getUniformBlockIndex(vt,D.name),Tt.set(D,Bt))}function Lt(D,vt){const Bt=l.get(vt).get(D);c.get(vt)!==Bt&&(n.uniformBlockBinding(vt,Bt,D.__bindingPointIndex),c.set(vt,Bt))}function ce(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),a.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),h={},_t=null,St={},u={},f=new WeakMap,d=[],g=null,_=!1,m=null,p=null,b=null,M=null,v=null,T=null,E=null,R=new Yt(0,0,0),C=0,S=!1,y=null,P=null,U=null,V=null,J=null,re.set(0,0,n.canvas.width,n.canvas.height),fe.set(0,0,n.canvas.width,n.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:et,disable:dt,bindFramebuffer:Pt,drawBuffers:bt,useProgram:le,setBlending:ot,setMaterial:rt,setFlipSided:nt,setCullFace:st,setLineWidth:yt,setPolygonOffset:ft,setScissorTest:wt,activeTexture:jt,bindTexture:Ot,unbindTexture:A,compressedTexImage2D:x,compressedTexImage3D:z,texImage2D:Nt,texImage3D:lt,updateUBOMapping:Gt,uniformBlockBinding:Lt,texStorage2D:ct,texStorage3D:It,texSubImage2D:O,texSubImage3D:Q,compressedTexSubImage2D:Y,compressedTexSubImage3D:Rt,scissor:Et,viewport:kt,reset:ce}}function Zv(n,t,e,i,s,r,a){const o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new mt,h=new WeakMap;let u;const f=new WeakMap;let d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(A,x){return d?new OffscreenCanvas(A,x):Pa("canvas")}function _(A,x,z){let O=1;const Q=Ot(A);if((Q.width>z||Q.height>z)&&(O=z/Math.max(Q.width,Q.height)),O<1)if(typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&A instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&A instanceof ImageBitmap||typeof VideoFrame<"u"&&A instanceof VideoFrame){const Y=Math.floor(O*Q.width),Rt=Math.floor(O*Q.height);u===void 0&&(u=g(Y,Rt));const ct=x?g(Y,Rt):u;return ct.width=Y,ct.height=Rt,ct.getContext("2d").drawImage(A,0,0,Y,Rt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+Q.width+"x"+Q.height+") to ("+Y+"x"+Rt+")."),ct}else return"data"in A&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+Q.width+"x"+Q.height+")."),A;return A}function m(A){return A.generateMipmaps}function p(A){n.generateMipmap(A)}function b(A){return A.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:A.isWebGL3DRenderTarget?n.TEXTURE_3D:A.isWebGLArrayRenderTarget||A.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function M(A,x,z,O,Q=!1){if(A!==null){if(n[A]!==void 0)return n[A];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+A+"'")}let Y=x;if(x===n.RED&&(z===n.FLOAT&&(Y=n.R32F),z===n.HALF_FLOAT&&(Y=n.R16F),z===n.UNSIGNED_BYTE&&(Y=n.R8)),x===n.RED_INTEGER&&(z===n.UNSIGNED_BYTE&&(Y=n.R8UI),z===n.UNSIGNED_SHORT&&(Y=n.R16UI),z===n.UNSIGNED_INT&&(Y=n.R32UI),z===n.BYTE&&(Y=n.R8I),z===n.SHORT&&(Y=n.R16I),z===n.INT&&(Y=n.R32I)),x===n.RG&&(z===n.FLOAT&&(Y=n.RG32F),z===n.HALF_FLOAT&&(Y=n.RG16F),z===n.UNSIGNED_BYTE&&(Y=n.RG8)),x===n.RG_INTEGER&&(z===n.UNSIGNED_BYTE&&(Y=n.RG8UI),z===n.UNSIGNED_SHORT&&(Y=n.RG16UI),z===n.UNSIGNED_INT&&(Y=n.RG32UI),z===n.BYTE&&(Y=n.RG8I),z===n.SHORT&&(Y=n.RG16I),z===n.INT&&(Y=n.RG32I)),x===n.RGB_INTEGER&&(z===n.UNSIGNED_BYTE&&(Y=n.RGB8UI),z===n.UNSIGNED_SHORT&&(Y=n.RGB16UI),z===n.UNSIGNED_INT&&(Y=n.RGB32UI),z===n.BYTE&&(Y=n.RGB8I),z===n.SHORT&&(Y=n.RGB16I),z===n.INT&&(Y=n.RGB32I)),x===n.RGBA_INTEGER&&(z===n.UNSIGNED_BYTE&&(Y=n.RGBA8UI),z===n.UNSIGNED_SHORT&&(Y=n.RGBA16UI),z===n.UNSIGNED_INT&&(Y=n.RGBA32UI),z===n.BYTE&&(Y=n.RGBA8I),z===n.SHORT&&(Y=n.RGBA16I),z===n.INT&&(Y=n.RGBA32I)),x===n.RGB&&(z===n.UNSIGNED_INT_5_9_9_9_REV&&(Y=n.RGB9_E5),z===n.UNSIGNED_INT_10F_11F_11F_REV&&(Y=n.R11F_G11F_B10F)),x===n.RGBA){const Rt=Q?Ra:Re.getTransfer(O);z===n.FLOAT&&(Y=n.RGBA32F),z===n.HALF_FLOAT&&(Y=n.RGBA16F),z===n.UNSIGNED_BYTE&&(Y=Rt===Ne?n.SRGB8_ALPHA8:n.RGBA8),z===n.UNSIGNED_SHORT_4_4_4_4&&(Y=n.RGBA4),z===n.UNSIGNED_SHORT_5_5_5_1&&(Y=n.RGB5_A1)}return(Y===n.R16F||Y===n.R32F||Y===n.RG16F||Y===n.RG32F||Y===n.RGBA16F||Y===n.RGBA32F)&&t.get("EXT_color_buffer_float"),Y}function v(A,x){let z;return A?x===null||x===ts||x===xr?z=n.DEPTH24_STENCIL8:x===ei?z=n.DEPTH32F_STENCIL8:x===_r&&(z=n.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):x===null||x===ts||x===xr?z=n.DEPTH_COMPONENT24:x===ei?z=n.DEPTH_COMPONENT32F:x===_r&&(z=n.DEPTH_COMPONENT16),z}function T(A,x){return m(A)===!0||A.isFramebufferTexture&&A.minFilter!==bn&&A.minFilter!==Gn?Math.log2(Math.max(x.width,x.height))+1:A.mipmaps!==void 0&&A.mipmaps.length>0?A.mipmaps.length:A.isCompressedTexture&&Array.isArray(A.image)?x.mipmaps.length:1}function E(A){const x=A.target;x.removeEventListener("dispose",E),C(x),x.isVideoTexture&&h.delete(x)}function R(A){const x=A.target;x.removeEventListener("dispose",R),y(x)}function C(A){const x=i.get(A);if(x.__webglInit===void 0)return;const z=A.source,O=f.get(z);if(O){const Q=O[x.__cacheKey];Q.usedTimes--,Q.usedTimes===0&&S(A),Object.keys(O).length===0&&f.delete(z)}i.remove(A)}function S(A){const x=i.get(A);n.deleteTexture(x.__webglTexture);const z=A.source,O=f.get(z);delete O[x.__cacheKey],a.memory.textures--}function y(A){const x=i.get(A);if(A.depthTexture&&(A.depthTexture.dispose(),i.remove(A.depthTexture)),A.isWebGLCubeRenderTarget)for(let O=0;O<6;O++){if(Array.isArray(x.__webglFramebuffer[O]))for(let Q=0;Q<x.__webglFramebuffer[O].length;Q++)n.deleteFramebuffer(x.__webglFramebuffer[O][Q]);else n.deleteFramebuffer(x.__webglFramebuffer[O]);x.__webglDepthbuffer&&n.deleteRenderbuffer(x.__webglDepthbuffer[O])}else{if(Array.isArray(x.__webglFramebuffer))for(let O=0;O<x.__webglFramebuffer.length;O++)n.deleteFramebuffer(x.__webglFramebuffer[O]);else n.deleteFramebuffer(x.__webglFramebuffer);if(x.__webglDepthbuffer&&n.deleteRenderbuffer(x.__webglDepthbuffer),x.__webglMultisampledFramebuffer&&n.deleteFramebuffer(x.__webglMultisampledFramebuffer),x.__webglColorRenderbuffer)for(let O=0;O<x.__webglColorRenderbuffer.length;O++)x.__webglColorRenderbuffer[O]&&n.deleteRenderbuffer(x.__webglColorRenderbuffer[O]);x.__webglDepthRenderbuffer&&n.deleteRenderbuffer(x.__webglDepthRenderbuffer)}const z=A.textures;for(let O=0,Q=z.length;O<Q;O++){const Y=i.get(z[O]);Y.__webglTexture&&(n.deleteTexture(Y.__webglTexture),a.memory.textures--),i.remove(z[O])}i.remove(A)}let P=0;function U(){P=0}function V(){const A=P;return A>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+A+" texture units while this GPU supports only "+s.maxTextures),P+=1,A}function J(A){const x=[];return x.push(A.wrapS),x.push(A.wrapT),x.push(A.wrapR||0),x.push(A.magFilter),x.push(A.minFilter),x.push(A.anisotropy),x.push(A.internalFormat),x.push(A.format),x.push(A.type),x.push(A.generateMipmaps),x.push(A.premultiplyAlpha),x.push(A.flipY),x.push(A.unpackAlignment),x.push(A.colorSpace),x.join()}function K(A,x){const z=i.get(A);if(A.isVideoTexture&&wt(A),A.isRenderTargetTexture===!1&&A.isExternalTexture!==!0&&A.version>0&&z.__version!==A.version){const O=A.image;if(O===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(O.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{X(z,A,x);return}}else A.isExternalTexture&&(z.__webglTexture=A.sourceTexture?A.sourceTexture:null);e.bindTexture(n.TEXTURE_2D,z.__webglTexture,n.TEXTURE0+x)}function N(A,x){const z=i.get(A);if(A.isRenderTargetTexture===!1&&A.version>0&&z.__version!==A.version){X(z,A,x);return}e.bindTexture(n.TEXTURE_2D_ARRAY,z.__webglTexture,n.TEXTURE0+x)}function F(A,x){const z=i.get(A);if(A.isRenderTargetTexture===!1&&A.version>0&&z.__version!==A.version){X(z,A,x);return}e.bindTexture(n.TEXTURE_3D,z.__webglTexture,n.TEXTURE0+x)}function W(A,x){const z=i.get(A);if(A.version>0&&z.__version!==A.version){et(z,A,x);return}e.bindTexture(n.TEXTURE_CUBE_MAP,z.__webglTexture,n.TEXTURE0+x)}const _t={[vr]:n.REPEAT,[$i]:n.CLAMP_TO_EDGE,[Wo]:n.MIRRORED_REPEAT},St={[bn]:n.NEAREST,[Pf]:n.NEAREST_MIPMAP_NEAREST,[zr]:n.NEAREST_MIPMAP_LINEAR,[Gn]:n.LINEAR,[Ka]:n.LINEAR_MIPMAP_NEAREST,[Zi]:n.LINEAR_MIPMAP_LINEAR},xt={[Uf]:n.NEVER,[Bf]:n.ALWAYS,[Nf]:n.LESS,[$u]:n.LEQUAL,[Ff]:n.EQUAL,[zf]:n.GEQUAL,[Of]:n.GREATER,[kf]:n.NOTEQUAL};function Jt(A,x){if(x.type===ei&&t.has("OES_texture_float_linear")===!1&&(x.magFilter===Gn||x.magFilter===Ka||x.magFilter===zr||x.magFilter===Zi||x.minFilter===Gn||x.minFilter===Ka||x.minFilter===zr||x.minFilter===Zi)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(A,n.TEXTURE_WRAP_S,_t[x.wrapS]),n.texParameteri(A,n.TEXTURE_WRAP_T,_t[x.wrapT]),(A===n.TEXTURE_3D||A===n.TEXTURE_2D_ARRAY)&&n.texParameteri(A,n.TEXTURE_WRAP_R,_t[x.wrapR]),n.texParameteri(A,n.TEXTURE_MAG_FILTER,St[x.magFilter]),n.texParameteri(A,n.TEXTURE_MIN_FILTER,St[x.minFilter]),x.compareFunction&&(n.texParameteri(A,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(A,n.TEXTURE_COMPARE_FUNC,xt[x.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(x.magFilter===bn||x.minFilter!==zr&&x.minFilter!==Zi||x.type===ei&&t.has("OES_texture_float_linear")===!1)return;if(x.anisotropy>1||i.get(x).__currentAnisotropy){const z=t.get("EXT_texture_filter_anisotropic");n.texParameterf(A,z.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(x.anisotropy,s.getMaxAnisotropy())),i.get(x).__currentAnisotropy=x.anisotropy}}}function re(A,x){let z=!1;A.__webglInit===void 0&&(A.__webglInit=!0,x.addEventListener("dispose",E));const O=x.source;let Q=f.get(O);Q===void 0&&(Q={},f.set(O,Q));const Y=J(x);if(Y!==A.__cacheKey){Q[Y]===void 0&&(Q[Y]={texture:n.createTexture(),usedTimes:0},a.memory.textures++,z=!0),Q[Y].usedTimes++;const Rt=Q[A.__cacheKey];Rt!==void 0&&(Q[A.__cacheKey].usedTimes--,Rt.usedTimes===0&&S(x)),A.__cacheKey=Y,A.__webglTexture=Q[Y].texture}return z}function fe(A,x,z){return Math.floor(Math.floor(A/z)/x)}function At(A,x,z,O){const Y=A.updateRanges;if(Y.length===0)e.texSubImage2D(n.TEXTURE_2D,0,0,0,x.width,x.height,z,O,x.data);else{Y.sort((lt,Et)=>lt.start-Et.start);let Rt=0;for(let lt=1;lt<Y.length;lt++){const Et=Y[Rt],kt=Y[lt],Gt=Et.start+Et.count,Lt=fe(kt.start,x.width,4),ce=fe(Et.start,x.width,4);kt.start<=Gt+1&&Lt===ce&&fe(kt.start+kt.count-1,x.width,4)===Lt?Et.count=Math.max(Et.count,kt.start+kt.count-Et.start):(++Rt,Y[Rt]=kt)}Y.length=Rt+1;const ct=n.getParameter(n.UNPACK_ROW_LENGTH),It=n.getParameter(n.UNPACK_SKIP_PIXELS),Nt=n.getParameter(n.UNPACK_SKIP_ROWS);n.pixelStorei(n.UNPACK_ROW_LENGTH,x.width);for(let lt=0,Et=Y.length;lt<Et;lt++){const kt=Y[lt],Gt=Math.floor(kt.start/4),Lt=Math.ceil(kt.count/4),ce=Gt%x.width,D=Math.floor(Gt/x.width),vt=Lt,Tt=1;n.pixelStorei(n.UNPACK_SKIP_PIXELS,ce),n.pixelStorei(n.UNPACK_SKIP_ROWS,D),e.texSubImage2D(n.TEXTURE_2D,0,ce,D,vt,Tt,z,O,x.data)}A.clearUpdateRanges(),n.pixelStorei(n.UNPACK_ROW_LENGTH,ct),n.pixelStorei(n.UNPACK_SKIP_PIXELS,It),n.pixelStorei(n.UNPACK_SKIP_ROWS,Nt)}}function X(A,x,z){let O=n.TEXTURE_2D;(x.isDataArrayTexture||x.isCompressedArrayTexture)&&(O=n.TEXTURE_2D_ARRAY),x.isData3DTexture&&(O=n.TEXTURE_3D);const Q=re(A,x),Y=x.source;e.bindTexture(O,A.__webglTexture,n.TEXTURE0+z);const Rt=i.get(Y);if(Y.version!==Rt.__version||Q===!0){e.activeTexture(n.TEXTURE0+z);const ct=Re.getPrimaries(Re.workingColorSpace),It=x.colorSpace===Li?null:Re.getPrimaries(x.colorSpace),Nt=x.colorSpace===Li||ct===It?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,x.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,x.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,x.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Nt);let lt=_(x.image,!1,s.maxTextureSize);lt=jt(x,lt);const Et=r.convert(x.format,x.colorSpace),kt=r.convert(x.type);let Gt=M(x.internalFormat,Et,kt,x.colorSpace,x.isVideoTexture);Jt(O,x);let Lt;const ce=x.mipmaps,D=x.isVideoTexture!==!0,vt=Rt.__version===void 0||Q===!0,Tt=Y.dataReady,Bt=T(x,lt);if(x.isDepthTexture)Gt=v(x.format===Mr,x.type),vt&&(D?e.texStorage2D(n.TEXTURE_2D,1,Gt,lt.width,lt.height):e.texImage2D(n.TEXTURE_2D,0,Gt,lt.width,lt.height,0,Et,kt,null));else if(x.isDataTexture)if(ce.length>0){D&&vt&&e.texStorage2D(n.TEXTURE_2D,Bt,Gt,ce[0].width,ce[0].height);for(let pt=0,at=ce.length;pt<at;pt++)Lt=ce[pt],D?Tt&&e.texSubImage2D(n.TEXTURE_2D,pt,0,0,Lt.width,Lt.height,Et,kt,Lt.data):e.texImage2D(n.TEXTURE_2D,pt,Gt,Lt.width,Lt.height,0,Et,kt,Lt.data);x.generateMipmaps=!1}else D?(vt&&e.texStorage2D(n.TEXTURE_2D,Bt,Gt,lt.width,lt.height),Tt&&At(x,lt,Et,kt)):e.texImage2D(n.TEXTURE_2D,0,Gt,lt.width,lt.height,0,Et,kt,lt.data);else if(x.isCompressedTexture)if(x.isCompressedArrayTexture){D&&vt&&e.texStorage3D(n.TEXTURE_2D_ARRAY,Bt,Gt,ce[0].width,ce[0].height,lt.depth);for(let pt=0,at=ce.length;pt<at;pt++)if(Lt=ce[pt],x.format!==Wn)if(Et!==null)if(D){if(Tt)if(x.layerUpdates.size>0){const H=ql(Lt.width,Lt.height,x.format,x.type);for(const $ of x.layerUpdates){const gt=Lt.data.subarray($*H/Lt.data.BYTES_PER_ELEMENT,($+1)*H/Lt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,pt,0,0,$,Lt.width,Lt.height,1,Et,gt)}x.clearLayerUpdates()}else e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,pt,0,0,0,Lt.width,Lt.height,lt.depth,Et,Lt.data)}else e.compressedTexImage3D(n.TEXTURE_2D_ARRAY,pt,Gt,Lt.width,Lt.height,lt.depth,0,Lt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else D?Tt&&e.texSubImage3D(n.TEXTURE_2D_ARRAY,pt,0,0,0,Lt.width,Lt.height,lt.depth,Et,kt,Lt.data):e.texImage3D(n.TEXTURE_2D_ARRAY,pt,Gt,Lt.width,Lt.height,lt.depth,0,Et,kt,Lt.data)}else{D&&vt&&e.texStorage2D(n.TEXTURE_2D,Bt,Gt,ce[0].width,ce[0].height);for(let pt=0,at=ce.length;pt<at;pt++)Lt=ce[pt],x.format!==Wn?Et!==null?D?Tt&&e.compressedTexSubImage2D(n.TEXTURE_2D,pt,0,0,Lt.width,Lt.height,Et,Lt.data):e.compressedTexImage2D(n.TEXTURE_2D,pt,Gt,Lt.width,Lt.height,0,Lt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):D?Tt&&e.texSubImage2D(n.TEXTURE_2D,pt,0,0,Lt.width,Lt.height,Et,kt,Lt.data):e.texImage2D(n.TEXTURE_2D,pt,Gt,Lt.width,Lt.height,0,Et,kt,Lt.data)}else if(x.isDataArrayTexture)if(D){if(vt&&e.texStorage3D(n.TEXTURE_2D_ARRAY,Bt,Gt,lt.width,lt.height,lt.depth),Tt)if(x.layerUpdates.size>0){const pt=ql(lt.width,lt.height,x.format,x.type);for(const at of x.layerUpdates){const H=lt.data.subarray(at*pt/lt.data.BYTES_PER_ELEMENT,(at+1)*pt/lt.data.BYTES_PER_ELEMENT);e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,at,lt.width,lt.height,1,Et,kt,H)}x.clearLayerUpdates()}else e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,lt.width,lt.height,lt.depth,Et,kt,lt.data)}else e.texImage3D(n.TEXTURE_2D_ARRAY,0,Gt,lt.width,lt.height,lt.depth,0,Et,kt,lt.data);else if(x.isData3DTexture)D?(vt&&e.texStorage3D(n.TEXTURE_3D,Bt,Gt,lt.width,lt.height,lt.depth),Tt&&e.texSubImage3D(n.TEXTURE_3D,0,0,0,0,lt.width,lt.height,lt.depth,Et,kt,lt.data)):e.texImage3D(n.TEXTURE_3D,0,Gt,lt.width,lt.height,lt.depth,0,Et,kt,lt.data);else if(x.isFramebufferTexture){if(vt)if(D)e.texStorage2D(n.TEXTURE_2D,Bt,Gt,lt.width,lt.height);else{let pt=lt.width,at=lt.height;for(let H=0;H<Bt;H++)e.texImage2D(n.TEXTURE_2D,H,Gt,pt,at,0,Et,kt,null),pt>>=1,at>>=1}}else if(ce.length>0){if(D&&vt){const pt=Ot(ce[0]);e.texStorage2D(n.TEXTURE_2D,Bt,Gt,pt.width,pt.height)}for(let pt=0,at=ce.length;pt<at;pt++)Lt=ce[pt],D?Tt&&e.texSubImage2D(n.TEXTURE_2D,pt,0,0,Et,kt,Lt):e.texImage2D(n.TEXTURE_2D,pt,Gt,Et,kt,Lt);x.generateMipmaps=!1}else if(D){if(vt){const pt=Ot(lt);e.texStorage2D(n.TEXTURE_2D,Bt,Gt,pt.width,pt.height)}Tt&&e.texSubImage2D(n.TEXTURE_2D,0,0,0,Et,kt,lt)}else e.texImage2D(n.TEXTURE_2D,0,Gt,Et,kt,lt);m(x)&&p(O),Rt.__version=Y.version,x.onUpdate&&x.onUpdate(x)}A.__version=x.version}function et(A,x,z){if(x.image.length!==6)return;const O=re(A,x),Q=x.source;e.bindTexture(n.TEXTURE_CUBE_MAP,A.__webglTexture,n.TEXTURE0+z);const Y=i.get(Q);if(Q.version!==Y.__version||O===!0){e.activeTexture(n.TEXTURE0+z);const Rt=Re.getPrimaries(Re.workingColorSpace),ct=x.colorSpace===Li?null:Re.getPrimaries(x.colorSpace),It=x.colorSpace===Li||Rt===ct?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,x.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,x.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,x.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,It);const Nt=x.isCompressedTexture||x.image[0].isCompressedTexture,lt=x.image[0]&&x.image[0].isDataTexture,Et=[];for(let at=0;at<6;at++)!Nt&&!lt?Et[at]=_(x.image[at],!0,s.maxCubemapSize):Et[at]=lt?x.image[at].image:x.image[at],Et[at]=jt(x,Et[at]);const kt=Et[0],Gt=r.convert(x.format,x.colorSpace),Lt=r.convert(x.type),ce=M(x.internalFormat,Gt,Lt,x.colorSpace),D=x.isVideoTexture!==!0,vt=Y.__version===void 0||O===!0,Tt=Q.dataReady;let Bt=T(x,kt);Jt(n.TEXTURE_CUBE_MAP,x);let pt;if(Nt){D&&vt&&e.texStorage2D(n.TEXTURE_CUBE_MAP,Bt,ce,kt.width,kt.height);for(let at=0;at<6;at++){pt=Et[at].mipmaps;for(let H=0;H<pt.length;H++){const $=pt[H];x.format!==Wn?Gt!==null?D?Tt&&e.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+at,H,0,0,$.width,$.height,Gt,$.data):e.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+at,H,ce,$.width,$.height,0,$.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):D?Tt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+at,H,0,0,$.width,$.height,Gt,Lt,$.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+at,H,ce,$.width,$.height,0,Gt,Lt,$.data)}}}else{if(pt=x.mipmaps,D&&vt){pt.length>0&&Bt++;const at=Ot(Et[0]);e.texStorage2D(n.TEXTURE_CUBE_MAP,Bt,ce,at.width,at.height)}for(let at=0;at<6;at++)if(lt){D?Tt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+at,0,0,0,Et[at].width,Et[at].height,Gt,Lt,Et[at].data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+at,0,ce,Et[at].width,Et[at].height,0,Gt,Lt,Et[at].data);for(let H=0;H<pt.length;H++){const gt=pt[H].image[at].image;D?Tt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+at,H+1,0,0,gt.width,gt.height,Gt,Lt,gt.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+at,H+1,ce,gt.width,gt.height,0,Gt,Lt,gt.data)}}else{D?Tt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+at,0,0,0,Gt,Lt,Et[at]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+at,0,ce,Gt,Lt,Et[at]);for(let H=0;H<pt.length;H++){const $=pt[H];D?Tt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+at,H+1,0,0,Gt,Lt,$.image[at]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+at,H+1,ce,Gt,Lt,$.image[at])}}}m(x)&&p(n.TEXTURE_CUBE_MAP),Y.__version=Q.version,x.onUpdate&&x.onUpdate(x)}A.__version=x.version}function dt(A,x,z,O,Q,Y){const Rt=r.convert(z.format,z.colorSpace),ct=r.convert(z.type),It=M(z.internalFormat,Rt,ct,z.colorSpace),Nt=i.get(x),lt=i.get(z);if(lt.__renderTarget=x,!Nt.__hasExternalTextures){const Et=Math.max(1,x.width>>Y),kt=Math.max(1,x.height>>Y);Q===n.TEXTURE_3D||Q===n.TEXTURE_2D_ARRAY?e.texImage3D(Q,Y,It,Et,kt,x.depth,0,Rt,ct,null):e.texImage2D(Q,Y,It,Et,kt,0,Rt,ct,null)}e.bindFramebuffer(n.FRAMEBUFFER,A),ft(x)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,O,Q,lt.__webglTexture,0,yt(x)):(Q===n.TEXTURE_2D||Q>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&Q<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,O,Q,lt.__webglTexture,Y),e.bindFramebuffer(n.FRAMEBUFFER,null)}function Pt(A,x,z){if(n.bindRenderbuffer(n.RENDERBUFFER,A),x.depthBuffer){const O=x.depthTexture,Q=O&&O.isDepthTexture?O.type:null,Y=v(x.stencilBuffer,Q),Rt=x.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ct=yt(x);ft(x)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,ct,Y,x.width,x.height):z?n.renderbufferStorageMultisample(n.RENDERBUFFER,ct,Y,x.width,x.height):n.renderbufferStorage(n.RENDERBUFFER,Y,x.width,x.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,Rt,n.RENDERBUFFER,A)}else{const O=x.textures;for(let Q=0;Q<O.length;Q++){const Y=O[Q],Rt=r.convert(Y.format,Y.colorSpace),ct=r.convert(Y.type),It=M(Y.internalFormat,Rt,ct,Y.colorSpace),Nt=yt(x);z&&ft(x)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,Nt,It,x.width,x.height):ft(x)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Nt,It,x.width,x.height):n.renderbufferStorage(n.RENDERBUFFER,It,x.width,x.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function bt(A,x){if(x&&x.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(n.FRAMEBUFFER,A),!(x.depthTexture&&x.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const O=i.get(x.depthTexture);O.__renderTarget=x,(!O.__webglTexture||x.depthTexture.image.width!==x.width||x.depthTexture.image.height!==x.height)&&(x.depthTexture.image.width=x.width,x.depthTexture.image.height=x.height,x.depthTexture.needsUpdate=!0),K(x.depthTexture,0);const Q=O.__webglTexture,Y=yt(x);if(x.depthTexture.format===yr)ft(x)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,Q,0,Y):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,Q,0);else if(x.depthTexture.format===Mr)ft(x)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,Q,0,Y):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,Q,0);else throw new Error("Unknown depthTexture format")}function le(A){const x=i.get(A),z=A.isWebGLCubeRenderTarget===!0;if(x.__boundDepthTexture!==A.depthTexture){const O=A.depthTexture;if(x.__depthDisposeCallback&&x.__depthDisposeCallback(),O){const Q=()=>{delete x.__boundDepthTexture,delete x.__depthDisposeCallback,O.removeEventListener("dispose",Q)};O.addEventListener("dispose",Q),x.__depthDisposeCallback=Q}x.__boundDepthTexture=O}if(A.depthTexture&&!x.__autoAllocateDepthBuffer){if(z)throw new Error("target.depthTexture not supported in Cube render targets");const O=A.texture.mipmaps;O&&O.length>0?bt(x.__webglFramebuffer[0],A):bt(x.__webglFramebuffer,A)}else if(z){x.__webglDepthbuffer=[];for(let O=0;O<6;O++)if(e.bindFramebuffer(n.FRAMEBUFFER,x.__webglFramebuffer[O]),x.__webglDepthbuffer[O]===void 0)x.__webglDepthbuffer[O]=n.createRenderbuffer(),Pt(x.__webglDepthbuffer[O],A,!1);else{const Q=A.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Y=x.__webglDepthbuffer[O];n.bindRenderbuffer(n.RENDERBUFFER,Y),n.framebufferRenderbuffer(n.FRAMEBUFFER,Q,n.RENDERBUFFER,Y)}}else{const O=A.texture.mipmaps;if(O&&O.length>0?e.bindFramebuffer(n.FRAMEBUFFER,x.__webglFramebuffer[0]):e.bindFramebuffer(n.FRAMEBUFFER,x.__webglFramebuffer),x.__webglDepthbuffer===void 0)x.__webglDepthbuffer=n.createRenderbuffer(),Pt(x.__webglDepthbuffer,A,!1);else{const Q=A.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Y=x.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,Y),n.framebufferRenderbuffer(n.FRAMEBUFFER,Q,n.RENDERBUFFER,Y)}}e.bindFramebuffer(n.FRAMEBUFFER,null)}function Te(A,x,z){const O=i.get(A);x!==void 0&&dt(O.__webglFramebuffer,A,A.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),z!==void 0&&le(A)}function I(A){const x=A.texture,z=i.get(A),O=i.get(x);A.addEventListener("dispose",R);const Q=A.textures,Y=A.isWebGLCubeRenderTarget===!0,Rt=Q.length>1;if(Rt||(O.__webglTexture===void 0&&(O.__webglTexture=n.createTexture()),O.__version=x.version,a.memory.textures++),Y){z.__webglFramebuffer=[];for(let ct=0;ct<6;ct++)if(x.mipmaps&&x.mipmaps.length>0){z.__webglFramebuffer[ct]=[];for(let It=0;It<x.mipmaps.length;It++)z.__webglFramebuffer[ct][It]=n.createFramebuffer()}else z.__webglFramebuffer[ct]=n.createFramebuffer()}else{if(x.mipmaps&&x.mipmaps.length>0){z.__webglFramebuffer=[];for(let ct=0;ct<x.mipmaps.length;ct++)z.__webglFramebuffer[ct]=n.createFramebuffer()}else z.__webglFramebuffer=n.createFramebuffer();if(Rt)for(let ct=0,It=Q.length;ct<It;ct++){const Nt=i.get(Q[ct]);Nt.__webglTexture===void 0&&(Nt.__webglTexture=n.createTexture(),a.memory.textures++)}if(A.samples>0&&ft(A)===!1){z.__webglMultisampledFramebuffer=n.createFramebuffer(),z.__webglColorRenderbuffer=[],e.bindFramebuffer(n.FRAMEBUFFER,z.__webglMultisampledFramebuffer);for(let ct=0;ct<Q.length;ct++){const It=Q[ct];z.__webglColorRenderbuffer[ct]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,z.__webglColorRenderbuffer[ct]);const Nt=r.convert(It.format,It.colorSpace),lt=r.convert(It.type),Et=M(It.internalFormat,Nt,lt,It.colorSpace,A.isXRRenderTarget===!0),kt=yt(A);n.renderbufferStorageMultisample(n.RENDERBUFFER,kt,Et,A.width,A.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+ct,n.RENDERBUFFER,z.__webglColorRenderbuffer[ct])}n.bindRenderbuffer(n.RENDERBUFFER,null),A.depthBuffer&&(z.__webglDepthRenderbuffer=n.createRenderbuffer(),Pt(z.__webglDepthRenderbuffer,A,!0)),e.bindFramebuffer(n.FRAMEBUFFER,null)}}if(Y){e.bindTexture(n.TEXTURE_CUBE_MAP,O.__webglTexture),Jt(n.TEXTURE_CUBE_MAP,x);for(let ct=0;ct<6;ct++)if(x.mipmaps&&x.mipmaps.length>0)for(let It=0;It<x.mipmaps.length;It++)dt(z.__webglFramebuffer[ct][It],A,x,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+ct,It);else dt(z.__webglFramebuffer[ct],A,x,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+ct,0);m(x)&&p(n.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(Rt){for(let ct=0,It=Q.length;ct<It;ct++){const Nt=Q[ct],lt=i.get(Nt);let Et=n.TEXTURE_2D;(A.isWebGL3DRenderTarget||A.isWebGLArrayRenderTarget)&&(Et=A.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(Et,lt.__webglTexture),Jt(Et,Nt),dt(z.__webglFramebuffer,A,Nt,n.COLOR_ATTACHMENT0+ct,Et,0),m(Nt)&&p(Et)}e.unbindTexture()}else{let ct=n.TEXTURE_2D;if((A.isWebGL3DRenderTarget||A.isWebGLArrayRenderTarget)&&(ct=A.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(ct,O.__webglTexture),Jt(ct,x),x.mipmaps&&x.mipmaps.length>0)for(let It=0;It<x.mipmaps.length;It++)dt(z.__webglFramebuffer[It],A,x,n.COLOR_ATTACHMENT0,ct,It);else dt(z.__webglFramebuffer,A,x,n.COLOR_ATTACHMENT0,ct,0);m(x)&&p(ct),e.unbindTexture()}A.depthBuffer&&le(A)}function ot(A){const x=A.textures;for(let z=0,O=x.length;z<O;z++){const Q=x[z];if(m(Q)){const Y=b(A),Rt=i.get(Q).__webglTexture;e.bindTexture(Y,Rt),p(Y),e.unbindTexture()}}}const rt=[],nt=[];function st(A){if(A.samples>0){if(ft(A)===!1){const x=A.textures,z=A.width,O=A.height;let Q=n.COLOR_BUFFER_BIT;const Y=A.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Rt=i.get(A),ct=x.length>1;if(ct)for(let Nt=0;Nt<x.length;Nt++)e.bindFramebuffer(n.FRAMEBUFFER,Rt.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Nt,n.RENDERBUFFER,null),e.bindFramebuffer(n.FRAMEBUFFER,Rt.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Nt,n.TEXTURE_2D,null,0);e.bindFramebuffer(n.READ_FRAMEBUFFER,Rt.__webglMultisampledFramebuffer);const It=A.texture.mipmaps;It&&It.length>0?e.bindFramebuffer(n.DRAW_FRAMEBUFFER,Rt.__webglFramebuffer[0]):e.bindFramebuffer(n.DRAW_FRAMEBUFFER,Rt.__webglFramebuffer);for(let Nt=0;Nt<x.length;Nt++){if(A.resolveDepthBuffer&&(A.depthBuffer&&(Q|=n.DEPTH_BUFFER_BIT),A.stencilBuffer&&A.resolveStencilBuffer&&(Q|=n.STENCIL_BUFFER_BIT)),ct){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,Rt.__webglColorRenderbuffer[Nt]);const lt=i.get(x[Nt]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,lt,0)}n.blitFramebuffer(0,0,z,O,0,0,z,O,Q,n.NEAREST),c===!0&&(rt.length=0,nt.length=0,rt.push(n.COLOR_ATTACHMENT0+Nt),A.depthBuffer&&A.resolveDepthBuffer===!1&&(rt.push(Y),nt.push(Y),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,nt)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,rt))}if(e.bindFramebuffer(n.READ_FRAMEBUFFER,null),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),ct)for(let Nt=0;Nt<x.length;Nt++){e.bindFramebuffer(n.FRAMEBUFFER,Rt.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Nt,n.RENDERBUFFER,Rt.__webglColorRenderbuffer[Nt]);const lt=i.get(x[Nt]).__webglTexture;e.bindFramebuffer(n.FRAMEBUFFER,Rt.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Nt,n.TEXTURE_2D,lt,0)}e.bindFramebuffer(n.DRAW_FRAMEBUFFER,Rt.__webglMultisampledFramebuffer)}else if(A.depthBuffer&&A.resolveDepthBuffer===!1&&c){const x=A.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[x])}}}function yt(A){return Math.min(s.maxSamples,A.samples)}function ft(A){const x=i.get(A);return A.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&x.__useRenderToTexture!==!1}function wt(A){const x=a.render.frame;h.get(A)!==x&&(h.set(A,x),A.update())}function jt(A,x){const z=A.colorSpace,O=A.format,Q=A.type;return A.isCompressedTexture===!0||A.isVideoTexture===!0||z!==Fs&&z!==Li&&(Re.getTransfer(z)===Ne?(O!==Wn||Q!==ai)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",z)),x}function Ot(A){return typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement?(l.width=A.naturalWidth||A.width,l.height=A.naturalHeight||A.height):typeof VideoFrame<"u"&&A instanceof VideoFrame?(l.width=A.displayWidth,l.height=A.displayHeight):(l.width=A.width,l.height=A.height),l}this.allocateTextureUnit=V,this.resetTextureUnits=U,this.setTexture2D=K,this.setTexture2DArray=N,this.setTexture3D=F,this.setTextureCube=W,this.rebindTextures=Te,this.setupRenderTarget=I,this.updateRenderTargetMipmap=ot,this.updateMultisampleRenderTarget=st,this.setupDepthRenderbuffer=le,this.setupFrameBufferTexture=dt,this.useMultisampledRTT=ft}function Jv(n,t){function e(i,s=Li){let r;const a=Re.getTransfer(s);if(i===ai)return n.UNSIGNED_BYTE;if(i===Ic)return n.UNSIGNED_SHORT_4_4_4_4;if(i===Dc)return n.UNSIGNED_SHORT_5_5_5_1;if(i===Gu)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===Wu)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===Hu)return n.BYTE;if(i===Vu)return n.SHORT;if(i===_r)return n.UNSIGNED_SHORT;if(i===Lc)return n.INT;if(i===ts)return n.UNSIGNED_INT;if(i===ei)return n.FLOAT;if(i===Lr)return n.HALF_FLOAT;if(i===qu)return n.ALPHA;if(i===Xu)return n.RGB;if(i===Wn)return n.RGBA;if(i===yr)return n.DEPTH_COMPONENT;if(i===Mr)return n.DEPTH_STENCIL;if(i===Uc)return n.RED;if(i===Nc)return n.RED_INTEGER;if(i===Yu)return n.RG;if(i===Fc)return n.RG_INTEGER;if(i===Oc)return n.RGBA_INTEGER;if(i===ya||i===Ma||i===Sa||i===ba)if(a===Ne)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===ya)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Ma)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Sa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===ba)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===ya)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Ma)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Sa)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===ba)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===qo||i===Xo||i===Yo||i===Ko)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===qo)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Xo)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Yo)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Ko)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===$o||i===Zo||i===Jo)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(i===$o||i===Zo)return a===Ne?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===Jo)return a===Ne?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===jo||i===Qo||i===tc||i===ec||i===nc||i===ic||i===sc||i===rc||i===ac||i===oc||i===cc||i===lc||i===uc||i===hc)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(i===jo)return a===Ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Qo)return a===Ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===tc)return a===Ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===ec)return a===Ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===nc)return a===Ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===ic)return a===Ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===sc)return a===Ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===rc)return a===Ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===ac)return a===Ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===oc)return a===Ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===cc)return a===Ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===lc)return a===Ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===uc)return a===Ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===hc)return a===Ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===fc||i===dc||i===pc)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(i===fc)return a===Ne?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===dc)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===pc)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===mc||i===gc||i===vc||i===_c)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(i===mc)return r.COMPRESSED_RED_RGTC1_EXT;if(i===gc)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===vc)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===_c)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===xr?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:e}}const jv=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Qv=`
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

}`;class t_{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){const i=new hh(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=i}}getMesh(t){if(this.texture!==null&&this.mesh===null){const e=t.cameras[0].viewport,i=new jn({vertexShader:jv,fragmentShader:Qv,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new G(new Ni(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class e_ extends Bs{constructor(t,e){super();const i=this;let s=null,r=1,a=null,o="local-floor",c=1,l=null,h=null,u=null,f=null,d=null,g=null;const _=typeof XRWebGLBinding<"u",m=new t_,p={},b=e.getContextAttributes();let M=null,v=null;const T=[],E=[],R=new mt;let C=null;const S=new In;S.viewport=new Fe;const y=new In;y.viewport=new Fe;const P=[S,y],U=new Sp;let V=null,J=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(X){let et=T[X];return et===void 0&&(et=new go,T[X]=et),et.getTargetRaySpace()},this.getControllerGrip=function(X){let et=T[X];return et===void 0&&(et=new go,T[X]=et),et.getGripSpace()},this.getHand=function(X){let et=T[X];return et===void 0&&(et=new go,T[X]=et),et.getHandSpace()};function K(X){const et=E.indexOf(X.inputSource);if(et===-1)return;const dt=T[et];dt!==void 0&&(dt.update(X.inputSource,X.frame,l||a),dt.dispatchEvent({type:X.type,data:X.inputSource}))}function N(){s.removeEventListener("select",K),s.removeEventListener("selectstart",K),s.removeEventListener("selectend",K),s.removeEventListener("squeeze",K),s.removeEventListener("squeezestart",K),s.removeEventListener("squeezeend",K),s.removeEventListener("end",N),s.removeEventListener("inputsourceschange",F);for(let X=0;X<T.length;X++){const et=E[X];et!==null&&(E[X]=null,T[X].disconnect(et))}V=null,J=null,m.reset();for(const X in p)delete p[X];t.setRenderTarget(M),d=null,f=null,u=null,s=null,v=null,At.stop(),i.isPresenting=!1,t.setPixelRatio(C),t.setSize(R.width,R.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(X){r=X,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(X){o=X,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||a},this.setReferenceSpace=function(X){l=X},this.getBaseLayer=function(){return f!==null?f:d},this.getBinding=function(){return u===null&&_&&(u=new XRWebGLBinding(s,e)),u},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(X){if(s=X,s!==null){if(M=t.getRenderTarget(),s.addEventListener("select",K),s.addEventListener("selectstart",K),s.addEventListener("selectend",K),s.addEventListener("squeeze",K),s.addEventListener("squeezestart",K),s.addEventListener("squeezeend",K),s.addEventListener("end",N),s.addEventListener("inputsourceschange",F),b.xrCompatible!==!0&&await e.makeXRCompatible(),C=t.getPixelRatio(),t.getSize(R),_&&"createProjectionLayer"in XRWebGLBinding.prototype){let dt=null,Pt=null,bt=null;b.depth&&(bt=b.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,dt=b.stencil?Mr:yr,Pt=b.stencil?xr:ts);const le={colorFormat:e.RGBA8,depthFormat:bt,scaleFactor:r};u=this.getBinding(),f=u.createProjectionLayer(le),s.updateRenderState({layers:[f]}),t.setPixelRatio(1),t.setSize(f.textureWidth,f.textureHeight,!1),v=new es(f.textureWidth,f.textureHeight,{format:Wn,type:ai,depthTexture:new uh(f.textureWidth,f.textureHeight,Pt,void 0,void 0,void 0,void 0,void 0,void 0,dt),stencilBuffer:b.stencil,colorSpace:t.outputColorSpace,samples:b.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}else{const dt={antialias:b.antialias,alpha:!0,depth:b.depth,stencil:b.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,e,dt),s.updateRenderState({baseLayer:d}),t.setPixelRatio(1),t.setSize(d.framebufferWidth,d.framebufferHeight,!1),v=new es(d.framebufferWidth,d.framebufferHeight,{format:Wn,type:ai,colorSpace:t.outputColorSpace,stencilBuffer:b.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}v.isXRRenderTarget=!0,this.setFoveation(c),l=null,a=await s.requestReferenceSpace(o),At.setContext(s),At.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function F(X){for(let et=0;et<X.removed.length;et++){const dt=X.removed[et],Pt=E.indexOf(dt);Pt>=0&&(E[Pt]=null,T[Pt].disconnect(dt))}for(let et=0;et<X.added.length;et++){const dt=X.added[et];let Pt=E.indexOf(dt);if(Pt===-1){for(let le=0;le<T.length;le++)if(le>=E.length){E.push(dt),Pt=le;break}else if(E[le]===null){E[le]=dt,Pt=le;break}if(Pt===-1)break}const bt=T[Pt];bt&&bt.connect(dt)}}const W=new L,_t=new L;function St(X,et,dt){W.setFromMatrixPosition(et.matrixWorld),_t.setFromMatrixPosition(dt.matrixWorld);const Pt=W.distanceTo(_t),bt=et.projectionMatrix.elements,le=dt.projectionMatrix.elements,Te=bt[14]/(bt[10]-1),I=bt[14]/(bt[10]+1),ot=(bt[9]+1)/bt[5],rt=(bt[9]-1)/bt[5],nt=(bt[8]-1)/bt[0],st=(le[8]+1)/le[0],yt=Te*nt,ft=Te*st,wt=Pt/(-nt+st),jt=wt*-nt;if(et.matrixWorld.decompose(X.position,X.quaternion,X.scale),X.translateX(jt),X.translateZ(wt),X.matrixWorld.compose(X.position,X.quaternion,X.scale),X.matrixWorldInverse.copy(X.matrixWorld).invert(),bt[10]===-1)X.projectionMatrix.copy(et.projectionMatrix),X.projectionMatrixInverse.copy(et.projectionMatrixInverse);else{const Ot=Te+wt,A=I+wt,x=yt-jt,z=ft+(Pt-jt),O=ot*I/A*Ot,Q=rt*I/A*Ot;X.projectionMatrix.makePerspective(x,z,O,Q,Ot,A),X.projectionMatrixInverse.copy(X.projectionMatrix).invert()}}function xt(X,et){et===null?X.matrixWorld.copy(X.matrix):X.matrixWorld.multiplyMatrices(et.matrixWorld,X.matrix),X.matrixWorldInverse.copy(X.matrixWorld).invert()}this.updateCamera=function(X){if(s===null)return;let et=X.near,dt=X.far;m.texture!==null&&(m.depthNear>0&&(et=m.depthNear),m.depthFar>0&&(dt=m.depthFar)),U.near=y.near=S.near=et,U.far=y.far=S.far=dt,(V!==U.near||J!==U.far)&&(s.updateRenderState({depthNear:U.near,depthFar:U.far}),V=U.near,J=U.far),U.layers.mask=X.layers.mask|6,S.layers.mask=U.layers.mask&3,y.layers.mask=U.layers.mask&5;const Pt=X.parent,bt=U.cameras;xt(U,Pt);for(let le=0;le<bt.length;le++)xt(bt[le],Pt);bt.length===2?St(U,S,y):U.projectionMatrix.copy(S.projectionMatrix),Jt(X,U,Pt)};function Jt(X,et,dt){dt===null?X.matrix.copy(et.matrixWorld):(X.matrix.copy(dt.matrixWorld),X.matrix.invert(),X.matrix.multiply(et.matrixWorld)),X.matrix.decompose(X.position,X.quaternion,X.scale),X.updateMatrixWorld(!0),X.projectionMatrix.copy(et.projectionMatrix),X.projectionMatrixInverse.copy(et.projectionMatrixInverse),X.isPerspectiveCamera&&(X.fov=Sr*2*Math.atan(1/X.projectionMatrix.elements[5]),X.zoom=1)}this.getCamera=function(){return U},this.getFoveation=function(){if(!(f===null&&d===null))return c},this.setFoveation=function(X){c=X,f!==null&&(f.fixedFoveation=X),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=X)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(U)},this.getCameraTexture=function(X){return p[X]};let re=null;function fe(X,et){if(h=et.getViewerPose(l||a),g=et,h!==null){const dt=h.views;d!==null&&(t.setRenderTargetFramebuffer(v,d.framebuffer),t.setRenderTarget(v));let Pt=!1;dt.length!==U.cameras.length&&(U.cameras.length=0,Pt=!0);for(let I=0;I<dt.length;I++){const ot=dt[I];let rt=null;if(d!==null)rt=d.getViewport(ot);else{const st=u.getViewSubImage(f,ot);rt=st.viewport,I===0&&(t.setRenderTargetTextures(v,st.colorTexture,st.depthStencilTexture),t.setRenderTarget(v))}let nt=P[I];nt===void 0&&(nt=new In,nt.layers.enable(I),nt.viewport=new Fe,P[I]=nt),nt.matrix.fromArray(ot.transform.matrix),nt.matrix.decompose(nt.position,nt.quaternion,nt.scale),nt.projectionMatrix.fromArray(ot.projectionMatrix),nt.projectionMatrixInverse.copy(nt.projectionMatrix).invert(),nt.viewport.set(rt.x,rt.y,rt.width,rt.height),I===0&&(U.matrix.copy(nt.matrix),U.matrix.decompose(U.position,U.quaternion,U.scale)),Pt===!0&&U.cameras.push(nt)}const bt=s.enabledFeatures;if(bt&&bt.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&_){u=i.getBinding();const I=u.getDepthInformation(dt[0]);I&&I.isValid&&I.texture&&m.init(I,s.renderState)}if(bt&&bt.includes("camera-access")&&_){t.state.unbindTexture(),u=i.getBinding();for(let I=0;I<dt.length;I++){const ot=dt[I].camera;if(ot){let rt=p[ot];rt||(rt=new hh,p[ot]=rt);const nt=u.getCameraImage(ot);rt.sourceTexture=nt}}}}for(let dt=0;dt<T.length;dt++){const Pt=E[dt],bt=T[dt];Pt!==null&&bt!==void 0&&bt.update(Pt,et,l||a)}re&&re(X,et),et.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:et}),g=null}const At=new bh;At.setAnimationLoop(fe),this.setAnimationLoop=function(X){re=X},this.dispose=function(){}}}const Wi=new oi,n_=new De;function i_(n,t){function e(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function i(m,p){p.color.getRGB(m.fogColor.value,ih(n)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function s(m,p,b,M,v){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(m,p):p.isMeshToonMaterial?(r(m,p),u(m,p)):p.isMeshPhongMaterial?(r(m,p),h(m,p)):p.isMeshStandardMaterial?(r(m,p),f(m,p),p.isMeshPhysicalMaterial&&d(m,p,v)):p.isMeshMatcapMaterial?(r(m,p),g(m,p)):p.isMeshDepthMaterial?r(m,p):p.isMeshDistanceMaterial?(r(m,p),_(m,p)):p.isMeshNormalMaterial?r(m,p):p.isLineBasicMaterial?(a(m,p),p.isLineDashedMaterial&&o(m,p)):p.isPointsMaterial?c(m,p,b,M):p.isSpriteMaterial?l(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,e(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===mn&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,e(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===mn&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,e(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,e(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,e(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);const b=t.get(p),M=b.envMap,v=b.envMapRotation;M&&(m.envMap.value=M,Wi.copy(v),Wi.x*=-1,Wi.y*=-1,Wi.z*=-1,M.isCubeTexture&&M.isRenderTargetTexture===!1&&(Wi.y*=-1,Wi.z*=-1),m.envMapRotation.value.setFromMatrix4(n_.makeRotationFromEuler(Wi)),m.flipEnvMap.value=M.isCubeTexture&&M.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,e(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,e(p.aoMap,m.aoMapTransform))}function a(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform))}function o(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function c(m,p,b,M){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*b,m.scale.value=M*.5,p.map&&(m.map.value=p.map,e(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function l(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function h(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function u(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function f(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,e(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,e(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function d(m,p,b){m.ior.value=p.ior,p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,e(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,e(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,e(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,e(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,e(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===mn&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,e(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,e(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=b.texture,m.transmissionSamplerSize.value.set(b.width,b.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,e(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,e(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,e(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,e(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,e(p.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,p){p.matcap&&(m.matcap.value=p.matcap)}function _(m,p){const b=t.get(p).light;m.referencePosition.value.setFromMatrixPosition(b.matrixWorld),m.nearDistance.value=b.shadow.camera.near,m.farDistance.value=b.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function s_(n,t,e,i){let s={},r={},a=[];const o=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function c(b,M){const v=M.program;i.uniformBlockBinding(b,v)}function l(b,M){let v=s[b.id];v===void 0&&(g(b),v=h(b),s[b.id]=v,b.addEventListener("dispose",m));const T=M.program;i.updateUBOMapping(b,T);const E=t.render.frame;r[b.id]!==E&&(f(b),r[b.id]=E)}function h(b){const M=u();b.__bindingPointIndex=M;const v=n.createBuffer(),T=b.__size,E=b.usage;return n.bindBuffer(n.UNIFORM_BUFFER,v),n.bufferData(n.UNIFORM_BUFFER,T,E),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,M,v),v}function u(){for(let b=0;b<o;b++)if(a.indexOf(b)===-1)return a.push(b),b;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(b){const M=s[b.id],v=b.uniforms,T=b.__cache;n.bindBuffer(n.UNIFORM_BUFFER,M);for(let E=0,R=v.length;E<R;E++){const C=Array.isArray(v[E])?v[E]:[v[E]];for(let S=0,y=C.length;S<y;S++){const P=C[S];if(d(P,E,S,T)===!0){const U=P.__offset,V=Array.isArray(P.value)?P.value:[P.value];let J=0;for(let K=0;K<V.length;K++){const N=V[K],F=_(N);typeof N=="number"||typeof N=="boolean"?(P.__data[0]=N,n.bufferSubData(n.UNIFORM_BUFFER,U+J,P.__data)):N.isMatrix3?(P.__data[0]=N.elements[0],P.__data[1]=N.elements[1],P.__data[2]=N.elements[2],P.__data[3]=0,P.__data[4]=N.elements[3],P.__data[5]=N.elements[4],P.__data[6]=N.elements[5],P.__data[7]=0,P.__data[8]=N.elements[6],P.__data[9]=N.elements[7],P.__data[10]=N.elements[8],P.__data[11]=0):(N.toArray(P.__data,J),J+=F.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,U,P.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)}function d(b,M,v,T){const E=b.value,R=M+"_"+v;if(T[R]===void 0)return typeof E=="number"||typeof E=="boolean"?T[R]=E:T[R]=E.clone(),!0;{const C=T[R];if(typeof E=="number"||typeof E=="boolean"){if(C!==E)return T[R]=E,!0}else if(C.equals(E)===!1)return C.copy(E),!0}return!1}function g(b){const M=b.uniforms;let v=0;const T=16;for(let R=0,C=M.length;R<C;R++){const S=Array.isArray(M[R])?M[R]:[M[R]];for(let y=0,P=S.length;y<P;y++){const U=S[y],V=Array.isArray(U.value)?U.value:[U.value];for(let J=0,K=V.length;J<K;J++){const N=V[J],F=_(N),W=v%T,_t=W%F.boundary,St=W+_t;v+=_t,St!==0&&T-St<F.storage&&(v+=T-St),U.__data=new Float32Array(F.storage/Float32Array.BYTES_PER_ELEMENT),U.__offset=v,v+=F.storage}}}const E=v%T;return E>0&&(v+=T-E),b.__size=v,b.__cache={},this}function _(b){const M={boundary:0,storage:0};return typeof b=="number"||typeof b=="boolean"?(M.boundary=4,M.storage=4):b.isVector2?(M.boundary=8,M.storage=8):b.isVector3||b.isColor?(M.boundary=16,M.storage=12):b.isVector4?(M.boundary=16,M.storage=16):b.isMatrix3?(M.boundary=48,M.storage=48):b.isMatrix4?(M.boundary=64,M.storage=64):b.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",b),M}function m(b){const M=b.target;M.removeEventListener("dispose",m);const v=a.indexOf(M.__bindingPointIndex);a.splice(v,1),n.deleteBuffer(s[M.id]),delete s[M.id],delete r[M.id]}function p(){for(const b in s)n.deleteBuffer(s[b]);a=[],s={},r={}}return{bind:c,update:l,dispose:p}}class r_{constructor(t={}){const{canvas:e=id(),context:i=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:f=!1}=t;this.isWebGLRenderer=!0;let d;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=i.getContextAttributes().alpha}else d=a;const g=new Uint32Array(4),_=new Int32Array(4);let m=null,p=null;const b=[],M=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Di,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const v=this;let T=!1;this._outputColorSpace=Mn;let E=0,R=0,C=null,S=-1,y=null;const P=new Fe,U=new Fe;let V=null;const J=new Yt(0);let K=0,N=e.width,F=e.height,W=1,_t=null,St=null;const xt=new Fe(0,0,N,F),Jt=new Fe(0,0,N,F);let re=!1;const fe=new Vc;let At=!1,X=!1;const et=new De,dt=new L,Pt=new Fe,bt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let le=!1;function Te(){return C===null?W:1}let I=i;function ot(w,k){return e.getContext(w,k)}try{const w={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${Pc}`),e.addEventListener("webglcontextlost",Tt,!1),e.addEventListener("webglcontextrestored",Bt,!1),e.addEventListener("webglcontextcreationerror",pt,!1),I===null){const k="webgl2";if(I=ot(k,w),I===null)throw ot(k)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(w){throw console.error("THREE.WebGLRenderer: "+w.message),w}let rt,nt,st,yt,ft,wt,jt,Ot,A,x,z,O,Q,Y,Rt,ct,It,Nt,lt,Et,kt,Gt,Lt,ce;function D(){rt=new mg(I),rt.init(),Gt=new Jv(I,rt),nt=new cg(I,rt,t,Gt),st=new $v(I,rt),nt.reversedDepthBuffer&&f&&st.buffers.depth.setReversed(!0),yt=new _g(I),ft=new Fv,wt=new Zv(I,rt,st,ft,nt,Gt,yt),jt=new ug(v),Ot=new pg(v),A=new wp(I),Lt=new ag(I,A),x=new gg(I,A,yt,Lt),z=new yg(I,x,A,yt),lt=new xg(I,nt,wt),ct=new lg(ft),O=new Nv(v,jt,Ot,rt,nt,Lt,ct),Q=new i_(v,ft),Y=new kv,Rt=new Wv(rt),Nt=new rg(v,jt,Ot,st,z,d,c),It=new Yv(v,z,nt),ce=new s_(I,yt,nt,st),Et=new og(I,rt,yt),kt=new vg(I,rt,yt),yt.programs=O.programs,v.capabilities=nt,v.extensions=rt,v.properties=ft,v.renderLists=Y,v.shadowMap=It,v.state=st,v.info=yt}D();const vt=new e_(v,I);this.xr=vt,this.getContext=function(){return I},this.getContextAttributes=function(){return I.getContextAttributes()},this.forceContextLoss=function(){const w=rt.get("WEBGL_lose_context");w&&w.loseContext()},this.forceContextRestore=function(){const w=rt.get("WEBGL_lose_context");w&&w.restoreContext()},this.getPixelRatio=function(){return W},this.setPixelRatio=function(w){w!==void 0&&(W=w,this.setSize(N,F,!1))},this.getSize=function(w){return w.set(N,F)},this.setSize=function(w,k,Z=!0){if(vt.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}N=w,F=k,e.width=Math.floor(w*W),e.height=Math.floor(k*W),Z===!0&&(e.style.width=w+"px",e.style.height=k+"px"),this.setViewport(0,0,w,k)},this.getDrawingBufferSize=function(w){return w.set(N*W,F*W).floor()},this.setDrawingBufferSize=function(w,k,Z){N=w,F=k,W=Z,e.width=Math.floor(w*Z),e.height=Math.floor(k*Z),this.setViewport(0,0,w,k)},this.getCurrentViewport=function(w){return w.copy(P)},this.getViewport=function(w){return w.copy(xt)},this.setViewport=function(w,k,Z,j){w.isVector4?xt.set(w.x,w.y,w.z,w.w):xt.set(w,k,Z,j),st.viewport(P.copy(xt).multiplyScalar(W).round())},this.getScissor=function(w){return w.copy(Jt)},this.setScissor=function(w,k,Z,j){w.isVector4?Jt.set(w.x,w.y,w.z,w.w):Jt.set(w,k,Z,j),st.scissor(U.copy(Jt).multiplyScalar(W).round())},this.getScissorTest=function(){return re},this.setScissorTest=function(w){st.setScissorTest(re=w)},this.setOpaqueSort=function(w){_t=w},this.setTransparentSort=function(w){St=w},this.getClearColor=function(w){return w.copy(Nt.getClearColor())},this.setClearColor=function(){Nt.setClearColor(...arguments)},this.getClearAlpha=function(){return Nt.getClearAlpha()},this.setClearAlpha=function(){Nt.setClearAlpha(...arguments)},this.clear=function(w=!0,k=!0,Z=!0){let j=0;if(w){let B=!1;if(C!==null){const Mt=C.texture.format;B=Mt===Oc||Mt===Fc||Mt===Nc}if(B){const Mt=C.texture.type,Ft=Mt===ai||Mt===ts||Mt===_r||Mt===xr||Mt===Ic||Mt===Dc,Xt=Nt.getClearColor(),Ht=Nt.getClearAlpha(),ae=Xt.r,ue=Xt.g,ee=Xt.b;Ft?(g[0]=ae,g[1]=ue,g[2]=ee,g[3]=Ht,I.clearBufferuiv(I.COLOR,0,g)):(_[0]=ae,_[1]=ue,_[2]=ee,_[3]=Ht,I.clearBufferiv(I.COLOR,0,_))}else j|=I.COLOR_BUFFER_BIT}k&&(j|=I.DEPTH_BUFFER_BIT),Z&&(j|=I.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),I.clear(j)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",Tt,!1),e.removeEventListener("webglcontextrestored",Bt,!1),e.removeEventListener("webglcontextcreationerror",pt,!1),Nt.dispose(),Y.dispose(),Rt.dispose(),ft.dispose(),jt.dispose(),Ot.dispose(),z.dispose(),Lt.dispose(),ce.dispose(),O.dispose(),vt.dispose(),vt.removeEventListener("sessionstart",Ut),vt.removeEventListener("sessionend",Vt),Kt.stop()};function Tt(w){w.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),T=!0}function Bt(){console.log("THREE.WebGLRenderer: Context Restored."),T=!1;const w=yt.autoReset,k=It.enabled,Z=It.autoUpdate,j=It.needsUpdate,B=It.type;D(),yt.autoReset=w,It.enabled=k,It.autoUpdate=Z,It.needsUpdate=j,It.type=B}function pt(w){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",w.statusMessage)}function at(w){const k=w.target;k.removeEventListener("dispose",at),H(k)}function H(w){$(w),ft.remove(w)}function $(w){const k=ft.get(w).programs;k!==void 0&&(k.forEach(function(Z){O.releaseProgram(Z)}),w.isShaderMaterial&&O.releaseShaderCache(w))}this.renderBufferDirect=function(w,k,Z,j,B,Mt){k===null&&(k=bt);const Ft=B.isMesh&&B.matrixWorld.determinant()<0,Xt=de(w,k,Z,j,B);st.setMaterial(j,Ft);let Ht=Z.index,ae=1;if(j.wireframe===!0){if(Ht=x.getWireframeAttribute(Z),Ht===void 0)return;ae=2}const ue=Z.drawRange,ee=Z.attributes.position;let Se=ue.start*ae,Ue=(ue.start+ue.count)*ae;Mt!==null&&(Se=Math.max(Se,Mt.start*ae),Ue=Math.min(Ue,(Mt.start+Mt.count)*ae)),Ht!==null?(Se=Math.max(Se,0),Ue=Math.min(Ue,Ht.count)):ee!=null&&(Se=Math.max(Se,0),Ue=Math.min(Ue,ee.count));const Ke=Ue-Se;if(Ke<0||Ke===1/0)return;Lt.setup(B,j,Xt,Z,Ht);let ke,Oe=Et;if(Ht!==null&&(ke=A.get(Ht),Oe=kt,Oe.setIndex(ke)),B.isMesh)j.wireframe===!0?(st.setLineWidth(j.wireframeLinewidth*Te()),Oe.setMode(I.LINES)):Oe.setMode(I.TRIANGLES);else if(B.isLine){let se=j.linewidth;se===void 0&&(se=1),st.setLineWidth(se*Te()),B.isLineSegments?Oe.setMode(I.LINES):B.isLineLoop?Oe.setMode(I.LINE_LOOP):Oe.setMode(I.LINE_STRIP)}else B.isPoints?Oe.setMode(I.POINTS):B.isSprite&&Oe.setMode(I.TRIANGLES);if(B.isBatchedMesh)if(B._multiDrawInstances!==null)br("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),Oe.renderMultiDrawInstances(B._multiDrawStarts,B._multiDrawCounts,B._multiDrawCount,B._multiDrawInstances);else if(rt.get("WEBGL_multi_draw"))Oe.renderMultiDraw(B._multiDrawStarts,B._multiDrawCounts,B._multiDrawCount);else{const se=B._multiDrawStarts,Ve=B._multiDrawCounts,Ae=B._multiDrawCount,An=Ht?A.get(Ht).bytesPerElement:1,as=ft.get(j).currentProgram.getUniforms();for(let Rn=0;Rn<Ae;Rn++)as.setValue(I,"_gl_DrawID",Rn),Oe.render(se[Rn]/An,Ve[Rn])}else if(B.isInstancedMesh)Oe.renderInstances(Se,Ke,B.count);else if(Z.isInstancedBufferGeometry){const se=Z._maxInstanceCount!==void 0?Z._maxInstanceCount:1/0,Ve=Math.min(Z.instanceCount,se);Oe.renderInstances(Se,Ke,Ve)}else Oe.render(Se,Ke)};function gt(w,k,Z){w.transparent===!0&&w.side===qe&&w.forceSinglePass===!1?(w.side=mn,w.needsUpdate=!0,je(w,k,Z),w.side=bi,w.needsUpdate=!0,je(w,k,Z),w.side=qe):je(w,k,Z)}this.compile=function(w,k,Z=null){Z===null&&(Z=w),p=Rt.get(Z),p.init(k),M.push(p),Z.traverseVisible(function(B){B.isLight&&B.layers.test(k.layers)&&(p.pushLight(B),B.castShadow&&p.pushShadow(B))}),w!==Z&&w.traverseVisible(function(B){B.isLight&&B.layers.test(k.layers)&&(p.pushLight(B),B.castShadow&&p.pushShadow(B))}),p.setupLights();const j=new Set;return w.traverse(function(B){if(!(B.isMesh||B.isPoints||B.isLine||B.isSprite))return;const Mt=B.material;if(Mt)if(Array.isArray(Mt))for(let Ft=0;Ft<Mt.length;Ft++){const Xt=Mt[Ft];gt(Xt,Z,B),j.add(Xt)}else gt(Mt,Z,B),j.add(Mt)}),p=M.pop(),j},this.compileAsync=function(w,k,Z=null){const j=this.compile(w,k,Z);return new Promise(B=>{function Mt(){if(j.forEach(function(Ft){ft.get(Ft).currentProgram.isReady()&&j.delete(Ft)}),j.size===0){B(w);return}setTimeout(Mt,10)}rt.get("KHR_parallel_shader_compile")!==null?Mt():setTimeout(Mt,10)})};let it=null;function tt(w){it&&it(w)}function Ut(){Kt.stop()}function Vt(){Kt.start()}const Kt=new bh;Kt.setAnimationLoop(tt),typeof self<"u"&&Kt.setContext(self),this.setAnimationLoop=function(w){it=w,vt.setAnimationLoop(w),w===null?Kt.stop():Kt.start()},vt.addEventListener("sessionstart",Ut),vt.addEventListener("sessionend",Vt),this.render=function(w,k){if(k!==void 0&&k.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(T===!0)return;if(w.matrixWorldAutoUpdate===!0&&w.updateMatrixWorld(),k.parent===null&&k.matrixWorldAutoUpdate===!0&&k.updateMatrixWorld(),vt.enabled===!0&&vt.isPresenting===!0&&(vt.cameraAutoUpdate===!0&&vt.updateCamera(k),k=vt.getCamera()),w.isScene===!0&&w.onBeforeRender(v,w,k,C),p=Rt.get(w,M.length),p.init(k),M.push(p),et.multiplyMatrices(k.projectionMatrix,k.matrixWorldInverse),fe.setFromProjectionMatrix(et,ni,k.reversedDepth),X=this.localClippingEnabled,At=ct.init(this.clippingPlanes,X),m=Y.get(w,b.length),m.init(),b.push(m),vt.enabled===!0&&vt.isPresenting===!0){const Mt=v.xr.getDepthSensingMesh();Mt!==null&&pe(Mt,k,-1/0,v.sortObjects)}pe(w,k,0,v.sortObjects),m.finish(),v.sortObjects===!0&&m.sort(_t,St),le=vt.enabled===!1||vt.isPresenting===!1||vt.hasDepthSensing()===!1,le&&Nt.addToRenderList(m,w),this.info.render.frame++,At===!0&&ct.beginShadows();const Z=p.state.shadowsArray;It.render(Z,w,k),At===!0&&ct.endShadows(),this.info.autoReset===!0&&this.info.reset();const j=m.opaque,B=m.transmissive;if(p.setupLights(),k.isArrayCamera){const Mt=k.cameras;if(B.length>0)for(let Ft=0,Xt=Mt.length;Ft<Xt;Ft++){const Ht=Mt[Ft];Me(j,B,w,Ht)}le&&Nt.render(w);for(let Ft=0,Xt=Mt.length;Ft<Xt;Ft++){const Ht=Mt[Ft];ye(m,w,Ht,Ht.viewport)}}else B.length>0&&Me(j,B,w,k),le&&Nt.render(w),ye(m,w,k);C!==null&&R===0&&(wt.updateMultisampleRenderTarget(C),wt.updateRenderTargetMipmap(C)),w.isScene===!0&&w.onAfterRender(v,w,k),Lt.resetDefaultState(),S=-1,y=null,M.pop(),M.length>0?(p=M[M.length-1],At===!0&&ct.setGlobalState(v.clippingPlanes,p.state.camera)):p=null,b.pop(),b.length>0?m=b[b.length-1]:m=null};function pe(w,k,Z,j){if(w.visible===!1)return;if(w.layers.test(k.layers)){if(w.isGroup)Z=w.renderOrder;else if(w.isLOD)w.autoUpdate===!0&&w.update(k);else if(w.isLight)p.pushLight(w),w.castShadow&&p.pushShadow(w);else if(w.isSprite){if(!w.frustumCulled||fe.intersectsSprite(w)){j&&Pt.setFromMatrixPosition(w.matrixWorld).applyMatrix4(et);const Ft=z.update(w),Xt=w.material;Xt.visible&&m.push(w,Ft,Xt,Z,Pt.z,null)}}else if((w.isMesh||w.isLine||w.isPoints)&&(!w.frustumCulled||fe.intersectsObject(w))){const Ft=z.update(w),Xt=w.material;if(j&&(w.boundingSphere!==void 0?(w.boundingSphere===null&&w.computeBoundingSphere(),Pt.copy(w.boundingSphere.center)):(Ft.boundingSphere===null&&Ft.computeBoundingSphere(),Pt.copy(Ft.boundingSphere.center)),Pt.applyMatrix4(w.matrixWorld).applyMatrix4(et)),Array.isArray(Xt)){const Ht=Ft.groups;for(let ae=0,ue=Ht.length;ae<ue;ae++){const ee=Ht[ae],Se=Xt[ee.materialIndex];Se&&Se.visible&&m.push(w,Ft,Se,Z,Pt.z,ee)}}else Xt.visible&&m.push(w,Ft,Xt,Z,Pt.z,null)}}const Mt=w.children;for(let Ft=0,Xt=Mt.length;Ft<Xt;Ft++)pe(Mt[Ft],k,Z,j)}function ye(w,k,Z,j){const B=w.opaque,Mt=w.transmissive,Ft=w.transparent;p.setupLightsView(Z),At===!0&&ct.setGlobalState(v.clippingPlanes,Z),j&&st.viewport(P.copy(j)),B.length>0&&_e(B,k,Z),Mt.length>0&&_e(Mt,k,Z),Ft.length>0&&_e(Ft,k,Z),st.buffers.depth.setTest(!0),st.buffers.depth.setMask(!0),st.buffers.color.setMask(!0),st.setPolygonOffset(!1)}function Me(w,k,Z,j){if((Z.isScene===!0?Z.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[j.id]===void 0&&(p.state.transmissionRenderTarget[j.id]=new es(1,1,{generateMipmaps:!0,type:rt.has("EXT_color_buffer_half_float")||rt.has("EXT_color_buffer_float")?Lr:ai,minFilter:Zi,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Re.workingColorSpace}));const Mt=p.state.transmissionRenderTarget[j.id],Ft=j.viewport||P;Mt.setSize(Ft.z*v.transmissionResolutionScale,Ft.w*v.transmissionResolutionScale);const Xt=v.getRenderTarget(),Ht=v.getActiveCubeFace(),ae=v.getActiveMipmapLevel();v.setRenderTarget(Mt),v.getClearColor(J),K=v.getClearAlpha(),K<1&&v.setClearColor(16777215,.5),v.clear(),le&&Nt.render(Z);const ue=v.toneMapping;v.toneMapping=Di;const ee=j.viewport;if(j.viewport!==void 0&&(j.viewport=void 0),p.setupLightsView(j),At===!0&&ct.setGlobalState(v.clippingPlanes,j),_e(w,Z,j),wt.updateMultisampleRenderTarget(Mt),wt.updateRenderTargetMipmap(Mt),rt.has("WEBGL_multisampled_render_to_texture")===!1){let Se=!1;for(let Ue=0,Ke=k.length;Ue<Ke;Ue++){const ke=k[Ue],Oe=ke.object,se=ke.geometry,Ve=ke.material,Ae=ke.group;if(Ve.side===qe&&Oe.layers.test(j.layers)){const An=Ve.side;Ve.side=mn,Ve.needsUpdate=!0,Le(Oe,Z,j,se,Ve,Ae),Ve.side=An,Ve.needsUpdate=!0,Se=!0}}Se===!0&&(wt.updateMultisampleRenderTarget(Mt),wt.updateRenderTargetMipmap(Mt))}v.setRenderTarget(Xt,Ht,ae),v.setClearColor(J,K),ee!==void 0&&(j.viewport=ee),v.toneMapping=ue}function _e(w,k,Z){const j=k.isScene===!0?k.overrideMaterial:null;for(let B=0,Mt=w.length;B<Mt;B++){const Ft=w[B],Xt=Ft.object,Ht=Ft.geometry,ae=Ft.group;let ue=Ft.material;ue.allowOverride===!0&&j!==null&&(ue=j),Xt.layers.test(Z.layers)&&Le(Xt,k,Z,Ht,ue,ae)}}function Le(w,k,Z,j,B,Mt){w.onBeforeRender(v,k,Z,j,B,Mt),w.modelViewMatrix.multiplyMatrices(Z.matrixWorldInverse,w.matrixWorld),w.normalMatrix.getNormalMatrix(w.modelViewMatrix),B.onBeforeRender(v,k,Z,j,w,Mt),B.transparent===!0&&B.side===qe&&B.forceSinglePass===!1?(B.side=mn,B.needsUpdate=!0,v.renderBufferDirect(Z,k,j,B,w,Mt),B.side=bi,B.needsUpdate=!0,v.renderBufferDirect(Z,k,j,B,w,Mt),B.side=qe):v.renderBufferDirect(Z,k,j,B,w,Mt),w.onAfterRender(v,k,Z,j,B,Mt)}function je(w,k,Z){k.isScene!==!0&&(k=bt);const j=ft.get(w),B=p.state.lights,Mt=p.state.shadowsArray,Ft=B.state.version,Xt=O.getParameters(w,B.state,Mt,k,Z),Ht=O.getProgramCacheKey(Xt);let ae=j.programs;j.environment=w.isMeshStandardMaterial?k.environment:null,j.fog=k.fog,j.envMap=(w.isMeshStandardMaterial?Ot:jt).get(w.envMap||j.environment),j.envMapRotation=j.environment!==null&&w.envMap===null?k.environmentRotation:w.envMapRotation,ae===void 0&&(w.addEventListener("dispose",at),ae=new Map,j.programs=ae);let ue=ae.get(Ht);if(ue!==void 0){if(j.currentProgram===ue&&j.lightsStateVersion===Ft)return qt(w,Xt),ue}else Xt.uniforms=O.getUniforms(w),w.onBeforeCompile(Xt,v),ue=O.acquireProgram(Xt,Ht),ae.set(Ht,ue),j.uniforms=Xt.uniforms;const ee=j.uniforms;return(!w.isShaderMaterial&&!w.isRawShaderMaterial||w.clipping===!0)&&(ee.clippingPlanes=ct.uniform),qt(w,Xt),j.needsLights=He(w),j.lightsStateVersion=Ft,j.needsLights&&(ee.ambientLightColor.value=B.state.ambient,ee.lightProbe.value=B.state.probe,ee.directionalLights.value=B.state.directional,ee.directionalLightShadows.value=B.state.directionalShadow,ee.spotLights.value=B.state.spot,ee.spotLightShadows.value=B.state.spotShadow,ee.rectAreaLights.value=B.state.rectArea,ee.ltc_1.value=B.state.rectAreaLTC1,ee.ltc_2.value=B.state.rectAreaLTC2,ee.pointLights.value=B.state.point,ee.pointLightShadows.value=B.state.pointShadow,ee.hemisphereLights.value=B.state.hemi,ee.directionalShadowMap.value=B.state.directionalShadowMap,ee.directionalShadowMatrix.value=B.state.directionalShadowMatrix,ee.spotShadowMap.value=B.state.spotShadowMap,ee.spotLightMatrix.value=B.state.spotLightMatrix,ee.spotLightMap.value=B.state.spotLightMap,ee.pointShadowMap.value=B.state.pointShadowMap,ee.pointShadowMatrix.value=B.state.pointShadowMatrix),j.currentProgram=ue,j.uniformsList=null,ue}function Ct(w){if(w.uniformsList===null){const k=w.currentProgram.getUniforms();w.uniformsList=wa.seqWithValue(k.seq,w.uniforms)}return w.uniformsList}function qt(w,k){const Z=ft.get(w);Z.outputColorSpace=k.outputColorSpace,Z.batching=k.batching,Z.batchingColor=k.batchingColor,Z.instancing=k.instancing,Z.instancingColor=k.instancingColor,Z.instancingMorph=k.instancingMorph,Z.skinning=k.skinning,Z.morphTargets=k.morphTargets,Z.morphNormals=k.morphNormals,Z.morphColors=k.morphColors,Z.morphTargetsCount=k.morphTargetsCount,Z.numClippingPlanes=k.numClippingPlanes,Z.numIntersection=k.numClipIntersection,Z.vertexAlphas=k.vertexAlphas,Z.vertexTangents=k.vertexTangents,Z.toneMapping=k.toneMapping}function de(w,k,Z,j,B){k.isScene!==!0&&(k=bt),wt.resetTextureUnits();const Mt=k.fog,Ft=j.isMeshStandardMaterial?k.environment:null,Xt=C===null?v.outputColorSpace:C.isXRRenderTarget===!0?C.texture.colorSpace:Fs,Ht=(j.isMeshStandardMaterial?Ot:jt).get(j.envMap||Ft),ae=j.vertexColors===!0&&!!Z.attributes.color&&Z.attributes.color.itemSize===4,ue=!!Z.attributes.tangent&&(!!j.normalMap||j.anisotropy>0),ee=!!Z.morphAttributes.position,Se=!!Z.morphAttributes.normal,Ue=!!Z.morphAttributes.color;let Ke=Di;j.toneMapped&&(C===null||C.isXRRenderTarget===!0)&&(Ke=v.toneMapping);const ke=Z.morphAttributes.position||Z.morphAttributes.normal||Z.morphAttributes.color,Oe=ke!==void 0?ke.length:0,se=ft.get(j),Ve=p.state.lights;if(At===!0&&(X===!0||w!==y)){const _n=w===y&&j.id===S;ct.setState(j,w,_n)}let Ae=!1;j.version===se.__version?(se.needsLights&&se.lightsStateVersion!==Ve.state.version||se.outputColorSpace!==Xt||B.isBatchedMesh&&se.batching===!1||!B.isBatchedMesh&&se.batching===!0||B.isBatchedMesh&&se.batchingColor===!0&&B.colorTexture===null||B.isBatchedMesh&&se.batchingColor===!1&&B.colorTexture!==null||B.isInstancedMesh&&se.instancing===!1||!B.isInstancedMesh&&se.instancing===!0||B.isSkinnedMesh&&se.skinning===!1||!B.isSkinnedMesh&&se.skinning===!0||B.isInstancedMesh&&se.instancingColor===!0&&B.instanceColor===null||B.isInstancedMesh&&se.instancingColor===!1&&B.instanceColor!==null||B.isInstancedMesh&&se.instancingMorph===!0&&B.morphTexture===null||B.isInstancedMesh&&se.instancingMorph===!1&&B.morphTexture!==null||se.envMap!==Ht||j.fog===!0&&se.fog!==Mt||se.numClippingPlanes!==void 0&&(se.numClippingPlanes!==ct.numPlanes||se.numIntersection!==ct.numIntersection)||se.vertexAlphas!==ae||se.vertexTangents!==ue||se.morphTargets!==ee||se.morphNormals!==Se||se.morphColors!==Ue||se.toneMapping!==Ke||se.morphTargetsCount!==Oe)&&(Ae=!0):(Ae=!0,se.__version=j.version);let An=se.currentProgram;Ae===!0&&(An=je(j,k,B));let as=!1,Rn=!1,Ys=!1;const Ge=An.getUniforms(),On=se.uniforms;if(st.useProgram(An.program)&&(as=!0,Rn=!0,Ys=!0),j.id!==S&&(S=j.id,Rn=!0),as||y!==w){st.buffers.depth.getReversed()&&w.reversedDepth!==!0&&(w._reversedDepth=!0,w.updateProjectionMatrix()),Ge.setValue(I,"projectionMatrix",w.projectionMatrix),Ge.setValue(I,"viewMatrix",w.matrixWorldInverse);const En=Ge.map.cameraPosition;En!==void 0&&En.setValue(I,dt.setFromMatrixPosition(w.matrixWorld)),nt.logarithmicDepthBuffer&&Ge.setValue(I,"logDepthBufFC",2/(Math.log(w.far+1)/Math.LN2)),(j.isMeshPhongMaterial||j.isMeshToonMaterial||j.isMeshLambertMaterial||j.isMeshBasicMaterial||j.isMeshStandardMaterial||j.isShaderMaterial)&&Ge.setValue(I,"isOrthographic",w.isOrthographicCamera===!0),y!==w&&(y=w,Rn=!0,Ys=!0)}if(B.isSkinnedMesh){Ge.setOptional(I,B,"bindMatrix"),Ge.setOptional(I,B,"bindMatrixInverse");const _n=B.skeleton;_n&&(_n.boneTexture===null&&_n.computeBoneTexture(),Ge.setValue(I,"boneTexture",_n.boneTexture,wt))}B.isBatchedMesh&&(Ge.setOptional(I,B,"batchingTexture"),Ge.setValue(I,"batchingTexture",B._matricesTexture,wt),Ge.setOptional(I,B,"batchingIdTexture"),Ge.setValue(I,"batchingIdTexture",B._indirectTexture,wt),Ge.setOptional(I,B,"batchingColorTexture"),B._colorsTexture!==null&&Ge.setValue(I,"batchingColorTexture",B._colorsTexture,wt));const kn=Z.morphAttributes;if((kn.position!==void 0||kn.normal!==void 0||kn.color!==void 0)&&lt.update(B,Z,An),(Rn||se.receiveShadow!==B.receiveShadow)&&(se.receiveShadow=B.receiveShadow,Ge.setValue(I,"receiveShadow",B.receiveShadow)),j.isMeshGouraudMaterial&&j.envMap!==null&&(On.envMap.value=Ht,On.flipEnvMap.value=Ht.isCubeTexture&&Ht.isRenderTargetTexture===!1?-1:1),j.isMeshStandardMaterial&&j.envMap===null&&k.environment!==null&&(On.envMapIntensity.value=k.environmentIntensity),Rn&&(Ge.setValue(I,"toneMappingExposure",v.toneMappingExposure),se.needsLights&&Ye(On,Ys),Mt&&j.fog===!0&&Q.refreshFogUniforms(On,Mt),Q.refreshMaterialUniforms(On,j,W,F,p.state.transmissionRenderTarget[w.id]),wa.upload(I,Ct(se),On,wt)),j.isShaderMaterial&&j.uniformsNeedUpdate===!0&&(wa.upload(I,Ct(se),On,wt),j.uniformsNeedUpdate=!1),j.isSpriteMaterial&&Ge.setValue(I,"center",B.center),Ge.setValue(I,"modelViewMatrix",B.modelViewMatrix),Ge.setValue(I,"normalMatrix",B.normalMatrix),Ge.setValue(I,"modelMatrix",B.matrixWorld),j.isShaderMaterial||j.isRawShaderMaterial){const _n=j.uniformsGroups;for(let En=0,Ya=_n.length;En<Ya;En++){const ki=_n[En];ce.update(ki,An),ce.bind(ki,An)}}return An}function Ye(w,k){w.ambientLightColor.needsUpdate=k,w.lightProbe.needsUpdate=k,w.directionalLights.needsUpdate=k,w.directionalLightShadows.needsUpdate=k,w.pointLights.needsUpdate=k,w.pointLightShadows.needsUpdate=k,w.spotLights.needsUpdate=k,w.spotLightShadows.needsUpdate=k,w.rectAreaLights.needsUpdate=k,w.hemisphereLights.needsUpdate=k}function He(w){return w.isMeshLambertMaterial||w.isMeshToonMaterial||w.isMeshPhongMaterial||w.isMeshStandardMaterial||w.isShadowMaterial||w.isShaderMaterial&&w.lights===!0}this.getActiveCubeFace=function(){return E},this.getActiveMipmapLevel=function(){return R},this.getRenderTarget=function(){return C},this.setRenderTargetTextures=function(w,k,Z){const j=ft.get(w);j.__autoAllocateDepthBuffer=w.resolveDepthBuffer===!1,j.__autoAllocateDepthBuffer===!1&&(j.__useRenderToTexture=!1),ft.get(w.texture).__webglTexture=k,ft.get(w.depthTexture).__webglTexture=j.__autoAllocateDepthBuffer?void 0:Z,j.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(w,k){const Z=ft.get(w);Z.__webglFramebuffer=k,Z.__useDefaultFramebuffer=k===void 0};const fn=I.createFramebuffer();this.setRenderTarget=function(w,k=0,Z=0){C=w,E=k,R=Z;let j=!0,B=null,Mt=!1,Ft=!1;if(w){const Ht=ft.get(w);if(Ht.__useDefaultFramebuffer!==void 0)st.bindFramebuffer(I.FRAMEBUFFER,null),j=!1;else if(Ht.__webglFramebuffer===void 0)wt.setupRenderTarget(w);else if(Ht.__hasExternalTextures)wt.rebindTextures(w,ft.get(w.texture).__webglTexture,ft.get(w.depthTexture).__webglTexture);else if(w.depthBuffer){const ee=w.depthTexture;if(Ht.__boundDepthTexture!==ee){if(ee!==null&&ft.has(ee)&&(w.width!==ee.image.width||w.height!==ee.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");wt.setupDepthRenderbuffer(w)}}const ae=w.texture;(ae.isData3DTexture||ae.isDataArrayTexture||ae.isCompressedArrayTexture)&&(Ft=!0);const ue=ft.get(w).__webglFramebuffer;w.isWebGLCubeRenderTarget?(Array.isArray(ue[k])?B=ue[k][Z]:B=ue[k],Mt=!0):w.samples>0&&wt.useMultisampledRTT(w)===!1?B=ft.get(w).__webglMultisampledFramebuffer:Array.isArray(ue)?B=ue[Z]:B=ue,P.copy(w.viewport),U.copy(w.scissor),V=w.scissorTest}else P.copy(xt).multiplyScalar(W).floor(),U.copy(Jt).multiplyScalar(W).floor(),V=re;if(Z!==0&&(B=fn),st.bindFramebuffer(I.FRAMEBUFFER,B)&&j&&st.drawBuffers(w,B),st.viewport(P),st.scissor(U),st.setScissorTest(V),Mt){const Ht=ft.get(w.texture);I.framebufferTexture2D(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_CUBE_MAP_POSITIVE_X+k,Ht.__webglTexture,Z)}else if(Ft){const Ht=k;for(let ae=0;ae<w.textures.length;ae++){const ue=ft.get(w.textures[ae]);I.framebufferTextureLayer(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0+ae,ue.__webglTexture,Z,Ht)}}else if(w!==null&&Z!==0){const Ht=ft.get(w.texture);I.framebufferTexture2D(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,Ht.__webglTexture,Z)}S=-1},this.readRenderTargetPixels=function(w,k,Z,j,B,Mt,Ft,Xt=0){if(!(w&&w.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ht=ft.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&Ft!==void 0&&(Ht=Ht[Ft]),Ht){st.bindFramebuffer(I.FRAMEBUFFER,Ht);try{const ae=w.textures[Xt],ue=ae.format,ee=ae.type;if(!nt.textureFormatReadable(ue)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!nt.textureTypeReadable(ee)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}k>=0&&k<=w.width-j&&Z>=0&&Z<=w.height-B&&(w.textures.length>1&&I.readBuffer(I.COLOR_ATTACHMENT0+Xt),I.readPixels(k,Z,j,B,Gt.convert(ue),Gt.convert(ee),Mt))}finally{const ae=C!==null?ft.get(C).__webglFramebuffer:null;st.bindFramebuffer(I.FRAMEBUFFER,ae)}}},this.readRenderTargetPixelsAsync=async function(w,k,Z,j,B,Mt,Ft,Xt=0){if(!(w&&w.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ht=ft.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&Ft!==void 0&&(Ht=Ht[Ft]),Ht)if(k>=0&&k<=w.width-j&&Z>=0&&Z<=w.height-B){st.bindFramebuffer(I.FRAMEBUFFER,Ht);const ae=w.textures[Xt],ue=ae.format,ee=ae.type;if(!nt.textureFormatReadable(ue))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!nt.textureTypeReadable(ee))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const Se=I.createBuffer();I.bindBuffer(I.PIXEL_PACK_BUFFER,Se),I.bufferData(I.PIXEL_PACK_BUFFER,Mt.byteLength,I.STREAM_READ),w.textures.length>1&&I.readBuffer(I.COLOR_ATTACHMENT0+Xt),I.readPixels(k,Z,j,B,Gt.convert(ue),Gt.convert(ee),0);const Ue=C!==null?ft.get(C).__webglFramebuffer:null;st.bindFramebuffer(I.FRAMEBUFFER,Ue);const Ke=I.fenceSync(I.SYNC_GPU_COMMANDS_COMPLETE,0);return I.flush(),await sd(I,Ke,4),I.bindBuffer(I.PIXEL_PACK_BUFFER,Se),I.getBufferSubData(I.PIXEL_PACK_BUFFER,0,Mt),I.deleteBuffer(Se),I.deleteSync(Ke),Mt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(w,k=null,Z=0){const j=Math.pow(2,-Z),B=Math.floor(w.image.width*j),Mt=Math.floor(w.image.height*j),Ft=k!==null?k.x:0,Xt=k!==null?k.y:0;wt.setTexture2D(w,0),I.copyTexSubImage2D(I.TEXTURE_2D,Z,0,0,Ft,Xt,B,Mt),st.unbindTexture()};const vn=I.createFramebuffer(),ui=I.createFramebuffer();this.copyTextureToTexture=function(w,k,Z=null,j=null,B=0,Mt=null){Mt===null&&(B!==0?(br("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),Mt=B,B=0):Mt=0);let Ft,Xt,Ht,ae,ue,ee,Se,Ue,Ke;const ke=w.isCompressedTexture?w.mipmaps[Mt]:w.image;if(Z!==null)Ft=Z.max.x-Z.min.x,Xt=Z.max.y-Z.min.y,Ht=Z.isBox3?Z.max.z-Z.min.z:1,ae=Z.min.x,ue=Z.min.y,ee=Z.isBox3?Z.min.z:0;else{const kn=Math.pow(2,-B);Ft=Math.floor(ke.width*kn),Xt=Math.floor(ke.height*kn),w.isDataArrayTexture?Ht=ke.depth:w.isData3DTexture?Ht=Math.floor(ke.depth*kn):Ht=1,ae=0,ue=0,ee=0}j!==null?(Se=j.x,Ue=j.y,Ke=j.z):(Se=0,Ue=0,Ke=0);const Oe=Gt.convert(k.format),se=Gt.convert(k.type);let Ve;k.isData3DTexture?(wt.setTexture3D(k,0),Ve=I.TEXTURE_3D):k.isDataArrayTexture||k.isCompressedArrayTexture?(wt.setTexture2DArray(k,0),Ve=I.TEXTURE_2D_ARRAY):(wt.setTexture2D(k,0),Ve=I.TEXTURE_2D),I.pixelStorei(I.UNPACK_FLIP_Y_WEBGL,k.flipY),I.pixelStorei(I.UNPACK_PREMULTIPLY_ALPHA_WEBGL,k.premultiplyAlpha),I.pixelStorei(I.UNPACK_ALIGNMENT,k.unpackAlignment);const Ae=I.getParameter(I.UNPACK_ROW_LENGTH),An=I.getParameter(I.UNPACK_IMAGE_HEIGHT),as=I.getParameter(I.UNPACK_SKIP_PIXELS),Rn=I.getParameter(I.UNPACK_SKIP_ROWS),Ys=I.getParameter(I.UNPACK_SKIP_IMAGES);I.pixelStorei(I.UNPACK_ROW_LENGTH,ke.width),I.pixelStorei(I.UNPACK_IMAGE_HEIGHT,ke.height),I.pixelStorei(I.UNPACK_SKIP_PIXELS,ae),I.pixelStorei(I.UNPACK_SKIP_ROWS,ue),I.pixelStorei(I.UNPACK_SKIP_IMAGES,ee);const Ge=w.isDataArrayTexture||w.isData3DTexture,On=k.isDataArrayTexture||k.isData3DTexture;if(w.isDepthTexture){const kn=ft.get(w),_n=ft.get(k),En=ft.get(kn.__renderTarget),Ya=ft.get(_n.__renderTarget);st.bindFramebuffer(I.READ_FRAMEBUFFER,En.__webglFramebuffer),st.bindFramebuffer(I.DRAW_FRAMEBUFFER,Ya.__webglFramebuffer);for(let ki=0;ki<Ht;ki++)Ge&&(I.framebufferTextureLayer(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,ft.get(w).__webglTexture,B,ee+ki),I.framebufferTextureLayer(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,ft.get(k).__webglTexture,Mt,Ke+ki)),I.blitFramebuffer(ae,ue,Ft,Xt,Se,Ue,Ft,Xt,I.DEPTH_BUFFER_BIT,I.NEAREST);st.bindFramebuffer(I.READ_FRAMEBUFFER,null),st.bindFramebuffer(I.DRAW_FRAMEBUFFER,null)}else if(B!==0||w.isRenderTargetTexture||ft.has(w)){const kn=ft.get(w),_n=ft.get(k);st.bindFramebuffer(I.READ_FRAMEBUFFER,vn),st.bindFramebuffer(I.DRAW_FRAMEBUFFER,ui);for(let En=0;En<Ht;En++)Ge?I.framebufferTextureLayer(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,kn.__webglTexture,B,ee+En):I.framebufferTexture2D(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,kn.__webglTexture,B),On?I.framebufferTextureLayer(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,_n.__webglTexture,Mt,Ke+En):I.framebufferTexture2D(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,_n.__webglTexture,Mt),B!==0?I.blitFramebuffer(ae,ue,Ft,Xt,Se,Ue,Ft,Xt,I.COLOR_BUFFER_BIT,I.NEAREST):On?I.copyTexSubImage3D(Ve,Mt,Se,Ue,Ke+En,ae,ue,Ft,Xt):I.copyTexSubImage2D(Ve,Mt,Se,Ue,ae,ue,Ft,Xt);st.bindFramebuffer(I.READ_FRAMEBUFFER,null),st.bindFramebuffer(I.DRAW_FRAMEBUFFER,null)}else On?w.isDataTexture||w.isData3DTexture?I.texSubImage3D(Ve,Mt,Se,Ue,Ke,Ft,Xt,Ht,Oe,se,ke.data):k.isCompressedArrayTexture?I.compressedTexSubImage3D(Ve,Mt,Se,Ue,Ke,Ft,Xt,Ht,Oe,ke.data):I.texSubImage3D(Ve,Mt,Se,Ue,Ke,Ft,Xt,Ht,Oe,se,ke):w.isDataTexture?I.texSubImage2D(I.TEXTURE_2D,Mt,Se,Ue,Ft,Xt,Oe,se,ke.data):w.isCompressedTexture?I.compressedTexSubImage2D(I.TEXTURE_2D,Mt,Se,Ue,ke.width,ke.height,Oe,ke.data):I.texSubImage2D(I.TEXTURE_2D,Mt,Se,Ue,Ft,Xt,Oe,se,ke);I.pixelStorei(I.UNPACK_ROW_LENGTH,Ae),I.pixelStorei(I.UNPACK_IMAGE_HEIGHT,An),I.pixelStorei(I.UNPACK_SKIP_PIXELS,as),I.pixelStorei(I.UNPACK_SKIP_ROWS,Rn),I.pixelStorei(I.UNPACK_SKIP_IMAGES,Ys),Mt===0&&k.generateMipmaps&&I.generateMipmap(Ve),st.unbindTexture()},this.initRenderTarget=function(w){ft.get(w).__webglFramebuffer===void 0&&wt.setupRenderTarget(w)},this.initTexture=function(w){w.isCubeTexture?wt.setTextureCube(w,0):w.isData3DTexture?wt.setTexture3D(w,0):w.isDataArrayTexture||w.isCompressedArrayTexture?wt.setTexture2DArray(w,0):wt.setTexture2D(w,0),st.unbindTexture()},this.resetState=function(){E=0,R=0,C=null,st.reset(),Lt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return ni}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const e=this.getContext();e.drawingBufferColorSpace=Re._getDrawingBufferColorSpace(t),e.unpackColorSpace=Re._getUnpackColorSpace()}}const gu={gold:16760906};function ma(n){const t=new Uint8Array(n.length*4);n.forEach((i,s)=>{t[s*4]=i,t[s*4+1]=i,t[s*4+2]=i,t[s*4+3]=255});const e=new ch(t,n.length,1,Wn);return e.minFilter=bn,e.magFilter=bn,e.generateMipmaps=!1,e.needsUpdate=!0,e}const ne={soft:ma([58,112,176,228,255]),three:ma([64,150,232,255]),vivid:ma([38,110,190,255]),dark:ma([28,70,138,220])};function te(n=16777215,t={}){const{map:e=null,emissive:i=0,emissiveIntensity:s=1,transparent:r=!1,opacity:a=1,side:o=bi,flatShading:c=!1,vertexColors:l=!1,rim:h=12578815,rimStrength:u=.45,rimPower:f=2.6,ramp:d=ne.three,depthWrite:g=!0,alphaTest:_=0,fog:m=!0}=t,p=new gp({color:n,map:e,gradientMap:d,emissive:i,emissiveIntensity:s,transparent:r,opacity:a,side:o,vertexColors:l,depthWrite:g,alphaTest:_,fog:m});if(u>0){const b=new Yt(h),M={uRimColor:{value:b.clone()},uRimStrength:{value:u},uRimPower:{value:f}};p.userData.rim=M,p.userData.baseRimColor=b.clone(),p.userData.baseRimStrength=u,p.onBeforeCompile=v=>{Object.assign(v.uniforms,M),v.fragmentShader=v.fragmentShader.replace("#include <common>",`#include <common>
          uniform vec3 uRimColor;
          uniform float uRimStrength;
          uniform float uRimPower;`).replace("#include <opaque_fragment>",`{
            float rimFactor = 1.0 - clamp( dot( normalize( normal ), normalize( vViewPosition ) ), 0.0, 1.0 );
            outgoingLight += uRimColor * pow( rimFactor, uRimPower ) * uRimStrength;
          }
          #include <opaque_fragment>`)},p.customProgramCacheKey=()=>"aether-toon-rim-v2"}return p.userData.isToon=!0,p}function dr(n,t={}){return new un({color:n,toneMapped:!1,...t})}let Po=null;function a_(){return Po||(Po=new un({color:1313829,side:mn,fog:!1})),Po}function oe(n,t=1.055){const e=new G(n.geometry,a_());return e.scale.setScalar(t),e.castShadow=!1,e.receiveShadow=!1,e.userData.isOutline=!0,e.renderOrder=-1,n.add(e),n}function Rh(n,t=!0,e=!0){return n.traverse(i=>{!i.isMesh||i.userData.isOutline||i.userData.noShadow||(i.castShadow=t,i.receiveShadow=e)}),n}function Is(n,t,e,i={}){const s=document.createElement("canvas");s.width=n,s.height=t;const r=s.getContext("2d");e(r,n,t);const a=new lh(s);return a.colorSpace=Mn,a.anisotropy=i.anisotropy??4,i.wrap&&(a.wrapS=vr,a.wrapT=vr),a.needsUpdate=!0,a}let ga=null;function o_(){return ga||(ga=Is(128,128,(n,t,e)=>{const i=n.createRadialGradient(t/2,e/2,0,t/2,e/2,t/2);i.addColorStop(0,"rgba(255,255,255,1)"),i.addColorStop(.22,"rgba(255,255,255,0.72)"),i.addColorStop(.55,"rgba(255,255,255,0.2)"),i.addColorStop(1,"rgba(255,255,255,0)"),n.fillStyle=i,n.fillRect(0,0,t,e)}),ga)}function cn(n,t=2,e=.8){const i=new Hc({map:o_(),color:n,transparent:!0,opacity:e,blending:Dn,depthWrite:!1,toneMapped:!1}),s=new oh(i);return s.scale.setScalar(t),s}function ar(n,t,e){let i=(t-n+Math.PI)%(Math.PI*2)-Math.PI;return i<-Math.PI&&(i+=Math.PI*2),n+i*e}function Ce(n,t,e,i){return Qt.lerp(n,t,1-Math.exp(-e*i))}let Ea=1592594996;function or(){return Ea=Ea*1664525+1013904223>>>0,Ea/4294967296}function be(n,t){return n+(t-n)*or()}function c_(n=1592594996){Ea=n>>>0}const Qn=13.4,l_=11.4;function u_(n,t){const e=(()=>{let h=918273;return()=>(h=h*1664525+1013904223>>>0,h/4294967296)})(),i=t/2;n.fillStyle="#caa77a",n.fillRect(0,0,t,t);const s=24;for(let h=0;h<s;h++){const u=h/s*Math.PI*2,f=(h+1)/s*Math.PI*2,d=["#d8b98b","#cfae80","#d2b184","#c7a274","#dcc095"];n.beginPath(),n.moveTo(i,i),n.arc(i,i,t,u,f),n.closePath(),n.fillStyle=d[h%d.length],n.fill()}for(const h of[.345,.46,.585,.715,.845,.94])n.beginPath(),n.arc(i,i,h*t,0,Math.PI*2),n.strokeStyle="rgba(88, 58, 43, 0.5)",n.lineWidth=t*.008,n.stroke(),n.beginPath(),n.arc(i,i,h*t+t*.008,0,Math.PI*2),n.strokeStyle="rgba(255, 238, 205, 0.25)",n.lineWidth=t*.004,n.stroke();for(let h=0;h<s;h++){const u=h/s*Math.PI*2+.06;n.beginPath(),n.moveTo(i+Math.cos(u)*.33*t,i+Math.sin(u)*.33*t),n.lineTo(i+Math.cos(u)*.985*t,i+Math.sin(u)*.985*t),n.strokeStyle="rgba(86, 56, 40, 0.38)",n.lineWidth=t*.006,n.stroke()}for(let h=0;h<2600;h++){const u=e()*t,f=e()*t,d=e()*t*.006+.5;n.fillStyle=e()>.5?"rgba(255,240,205,0.10)":"rgba(75,44,40,0.08)",n.beginPath(),n.arc(u,f,d,0,Math.PI*2),n.fill()}for(let h=0;h<26;h++){const u=e()*Math.PI*2,f=(.38+e()*.55)*t*.5,d=i+Math.cos(u)*f,g=i+Math.sin(u)*f,_=n.createRadialGradient(d,g,0,d,g,t*.09),m=e()>.5?"30,115,112":"255,221,170";_.addColorStop(0,`rgba(${m},0.15)`),_.addColorStop(1,`rgba(${m},0)`),n.fillStyle=_,n.fillRect(d-t*.1,g-t*.1,t*.2,t*.2)}n.lineCap="round";for(let h=0;h<18;h++){let u=e()*Math.PI*2,f=(.34+e()*.2)*i,d=i+Math.cos(u)*f,g=i+Math.sin(u)*f;n.beginPath(),n.moveTo(d,g);const _=3+Math.floor(e()*5);for(let m=0;m<_;m++){u+=(e()-.5)*1.1;const p=t*(.018+e()*.045),b=d+Math.cos(u)*p,M=g+Math.sin(u)*p,v=(d+b)/2+(e()-.5)*t*.016,T=(g+M)/2+(e()-.5)*t*.016;n.quadraticCurveTo(v,T,b,M),d=b,g=M}n.strokeStyle="rgba(72, 43, 39, 0.46)",n.lineWidth=t*.0045,n.stroke(),n.strokeStyle="rgba(255, 235, 196, 0.15)",n.lineWidth=t*.002,n.stroke()}const r=(h,u,f)=>{n.beginPath(),n.arc(i,i,h*t,0,Math.PI*2),n.strokeStyle=f,n.lineWidth=u*t,n.stroke()};r(.475,.04,"#0c525f"),r(.497,.012,"#f6bc55"),r(.452,.012,"#f6bc55"),r(.475,.008,"#2dc4cc");for(let h=0;h<48;h++){const u=h/48*Math.PI*2,f=i+Math.cos(u)*.475*t,d=i+Math.sin(u)*.475*t;n.save(),n.translate(f,d),n.rotate(u),n.fillStyle=h%4===0?"#ffe5a0":"#f0ac43",n.beginPath(),n.moveTo(t*.016,0),n.lineTo(0,-t*.008),n.lineTo(-t*.016,0),n.lineTo(0,t*.008),n.closePath(),n.fill(),n.restore()}for(let h=0;h<32;h++){const u=h/32*Math.PI*2+.04,f=.865*t*.5;n.save(),n.translate(i+Math.cos(u)*f,i+Math.sin(u)*f),n.rotate(u+Math.PI/2),n.strokeStyle=h%2===0?"rgba(17, 93, 101, 0.62)":"rgba(128, 66, 36, 0.46)",n.lineWidth=t*.0055,n.lineCap="round";const d=t*.017;switch(n.beginPath(),h%6){case 0:n.moveTo(-d,d),n.lineTo(0,-d),n.lineTo(d,d),n.moveTo(-d*.5,0),n.lineTo(d*.5,0);break;case 1:n.arc(0,0,d*.8,0,Math.PI*1.4),n.moveTo(0,-d),n.lineTo(0,d);break;case 2:n.moveTo(0,-d),n.lineTo(0,d),n.moveTo(-d*.8,-d*.3),n.lineTo(0,-d),n.lineTo(d*.8,-d*.3);break;case 3:n.moveTo(-d*.8,-d),n.lineTo(d*.8,-d),n.lineTo(-d*.8,d),n.lineTo(d*.8,d);break;case 4:n.arc(0,0,d*.75,0,Math.PI*2),n.moveTo(0,-d*1.3),n.lineTo(0,d*1.3);break;default:n.moveTo(-d,0),n.quadraticCurveTo(0,-d*1.4,d,0),n.quadraticCurveTo(0,d*1.4,-d,0)}n.stroke(),n.restore()}const a=.262*t;n.save(),n.translate(i,i),n.fillStyle="rgba(51, 29, 38, 0.32)",n.beginPath(),n.arc(t*.004,t*.006,a+t*.014,0,Math.PI*2),n.fill();const o=n.createRadialGradient(0,-a*.2,a*.1,0,0,a);o.addColorStop(0,"#1e6d78"),o.addColorStop(1,"#0a3c4e"),n.beginPath(),n.arc(0,0,a,0,Math.PI*2),n.fillStyle=o,n.fill(),n.lineWidth=t*.02,n.strokeStyle="#f5b94e",n.stroke(),n.lineWidth=t*.006,n.strokeStyle="#ffe7b0",n.beginPath(),n.arc(0,0,a-t*.017,0,Math.PI*2),n.stroke(),n.strokeStyle="rgba(125,249,255,0.5)",n.beginPath(),n.arc(0,0,a-t*.024,0,Math.PI*2),n.stroke();for(let h=0;h<64;h++){const u=h/64*Math.PI*2,f=a-(h%4===0?t*.035:t*.028),d=a-t*.02;n.beginPath(),n.moveTo(Math.cos(u)*f,Math.sin(u)*f),n.lineTo(Math.cos(u)*d,Math.sin(u)*d),n.strokeStyle="rgba(255, 224, 158, 0.7)",n.lineWidth=t*.003,n.stroke()}const c=32;for(let h=0;h<c;h++){const u=h/c*Math.PI*2,f=h%2===0,d=a*(f?.86:.58),g=Math.PI/c*.62;n.beginPath(),n.moveTo(Math.cos(u-g)*a*.3,Math.sin(u-g)*a*.3),n.lineTo(Math.cos(u)*d,Math.sin(u)*d),n.lineTo(Math.cos(u+g)*a*.3,Math.sin(u+g)*a*.3),n.closePath(),n.fillStyle=f?"#f7c45c":"#fbe5b6",n.fill(),n.strokeStyle="rgba(74, 42, 38, 0.5)",n.lineWidth=t*.0035,n.stroke()}n.beginPath(),n.arc(0,0,a*.36,0,Math.PI*2),n.fillStyle="#0c4d5c",n.fill(),n.strokeStyle="#ffd88a",n.lineWidth=t*.012,n.stroke(),n.beginPath(),n.arc(0,0,a*.22,0,Math.PI*2);const l=n.createRadialGradient(-a*.06,-a*.07,0,0,0,a*.23);l.addColorStop(0,"#f2ffff"),l.addColorStop(.35,"#7df9ff"),l.addColorStop(1,"#11849b"),n.fillStyle=l,n.fill(),n.strokeStyle="#e9544f",n.lineWidth=t*.008,n.stroke(),n.beginPath(),n.arc(0,0,a*.94,Math.PI*1.08,Math.PI*1.55),n.strokeStyle="rgba(255, 246, 218, 0.55)",n.lineWidth=t*.008,n.stroke(),n.restore()}function h_(n,t){const e=t/2;n.clearRect(0,0,t,t),n.translate(e,e),n.strokeStyle="#8ffaff",n.fillStyle="#8ffaff",n.shadowColor="#43e8ff",n.shadowBlur=10;const i=t*.42;n.lineWidth=2.5,n.beginPath(),n.arc(0,0,i,0,Math.PI*2),n.stroke(),n.lineWidth=1.2,n.beginPath(),n.arc(0,0,t*.355,0,Math.PI*2),n.stroke(),n.beginPath(),n.arc(0,0,t*.468,0,Math.PI*2),n.stroke();for(let s=0;s<20;s++){const r=s/20*Math.PI*2;n.save(),n.rotate(r),n.translate(0,-t*.39),n.lineWidth=2.2,n.lineCap="round";const a=t*.012;n.beginPath(),s%4===0?(n.moveTo(0,-a*1.3),n.lineTo(a*1.1,0),n.lineTo(0,a*1.3),n.lineTo(-a*1.1,0),n.closePath()):s%4===1?(n.moveTo(-a,a),n.lineTo(0,-a*1.2),n.lineTo(a,a)):s%4===2?(n.moveTo(0,-a*1.2),n.lineTo(0,a*1.2),n.moveTo(-a,-a*.4),n.lineTo(0,-a*1.2),n.lineTo(a,-a*.4)):(n.arc(0,0,a*.8,0,Math.PI*1.5),n.moveTo(a*.8,a),n.lineTo(-a*.7,a)),n.stroke(),n.restore()}for(let s=0;s<40;s++){const r=s/40*Math.PI*2+.08;n.beginPath(),n.moveTo(Math.cos(r)*t*.355,Math.sin(r)*t*.355),n.lineTo(Math.cos(r)*t*.335,Math.sin(r)*t*.335),n.strokeStyle="rgba(143,250,255,0.65)",n.lineWidth=1.6,n.stroke()}}function f_(n,t,e){n.clearRect(0,0,t,e);const i=e*.14;n.beginPath(),n.moveTo(10,8),n.lineTo(t-10,8),n.lineTo(t-10,e-12),n.lineTo(t/2,e-i),n.lineTo(10,e-12),n.closePath();const s=n.createLinearGradient(0,0,0,e);s.addColorStop(0,"#126b79"),s.addColorStop(.55,"#0c4e63"),s.addColorStop(1,"#0a334c"),n.fillStyle=s,n.fill(),n.save(),n.clip();for(let o=0;o<e;o+=6)n.fillStyle=o%12===0?"rgba(255,255,255,0.035)":"rgba(0,0,0,0.045)",n.fillRect(0,o,t,2);n.strokeStyle="#f6b94c",n.lineWidth=9,n.strokeRect(15,15,t-30,e-30),n.strokeStyle="#ffe3a1",n.lineWidth=2,n.strokeRect(26,26,t-52,e-52),n.strokeStyle="rgba(255, 221, 150, 0.8)",n.lineWidth=5;for(let o=0;o<3;o++)n.beginPath(),n.moveTo(t*.28,62+o*16),n.lineTo(t/2,82+o*16),n.lineTo(t*.72,62+o*16),n.stroke();const r=t/2,a=e*.45;n.save(),n.translate(r,a),n.fillStyle="#f4b64c";for(let o=0;o<16;o++)n.save(),n.rotate(o/16*Math.PI*2),n.beginPath(),n.moveTo(0,-54),n.lineTo(11,-34),n.lineTo(-11,-34),n.closePath(),n.fill(),n.restore();n.beginPath(),n.arc(0,0,48,0,Math.PI*2),n.fillStyle="#f8cb6a",n.fill(),n.strokeStyle="#7c3b2c",n.lineWidth=5,n.stroke(),n.beginPath(),n.arc(0,0,31,0,Math.PI*2),n.fillStyle="#0c4e63",n.fill(),n.beginPath(),n.moveTo(0,-24),n.lineTo(18,0),n.lineTo(0,24),n.lineTo(-18,0),n.closePath(),n.fillStyle="#8ffaff",n.fill(),n.strokeStyle="#f5f2df",n.lineWidth=3,n.stroke(),n.restore(),n.fillStyle="#f1d18a",n.beginPath(),n.moveTo(r,a+78),n.lineTo(r+12,a+98),n.lineTo(r,e-92),n.lineTo(r-12,a+98),n.closePath(),n.fill(),n.fillStyle="#e95953",n.fillRect(r-30,a+92,60,10);for(const[o,c]of[[52,60],[t-52,60],[52,e-64],[t-52,e-64]])n.fillStyle="#ffe0a0",n.beginPath(),n.arc(o,c,5,0,Math.PI*2),n.fill();n.restore()}const d_=`
  varying vec3 vDir;
  void main() {
    vDir = normalize(position);
    vec4 pos = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
    gl_Position = pos.xyww;
  }
`,p_=`
  precision highp float;
  varying vec3 vDir;
  uniform float uTime;
  uniform vec3 uTop;
  uniform vec3 uMid;
  uniform vec3 uHorizon;
  uniform vec3 uBelow;
  uniform vec3 uSun;
  uniform vec3 uSunDir;
  uniform vec3 uCloud;

  float hash21(vec2 p) {
    p = fract(p * vec2(123.34, 345.45));
    p += dot(p, p + 34.345);
    return fract(p.x * p.y);
  }
  float vnoise(vec2 p) {
    vec2 i = floor(p);
    vec2 f = fract(p);
    f = f * f * (3.0 - 2.0 * f);
    float a = hash21(i);
    float b = hash21(i + vec2(1.0, 0.0));
    float c = hash21(i + vec2(0.0, 1.0));
    float d = hash21(i + vec2(1.0, 1.0));
    return mix(mix(a, b, f.x), mix(c, d, f.x), f.y);
  }
  float fbm(vec2 p) {
    float v = 0.0;
    float a = 0.5;
    mat2 m = mat2(1.6, 1.2, -1.2, 1.6);
    for (int i = 0; i < 5; i++) {
      v += a * vnoise(p);
      p = m * p + 11.7;
      a *= 0.5;
    }
    return v;
  }

  void main() {
    vec3 dir = normalize(vDir);
    float h = dir.y;

    vec3 col = mix(uBelow, uHorizon, smoothstep(-0.42, -0.01, h));
    col = mix(col, uMid, smoothstep(-0.02, 0.30, h));
    col = mix(col, uTop, smoothstep(0.18, 0.82, h));

    // Warm afterglow hugging the horizon
    float horizonGlow = exp(-abs(h - 0.015) * 10.0);
    col += uHorizon * 0.12 * horizonGlow;

    // Stylized cloud bands
    float band = smoothstep(0.015, 0.11, h) * (1.0 - smoothstep(0.3, 0.62, h));
    vec2 cuv = dir.xz / max(dir.y + 0.26, 0.08);
    float n = fbm(cuv * 0.55 + vec2(uTime * 0.012, 3.0));
    float n2 = fbm(cuv * 1.6 - vec2(uTime * 0.02, 1.0));
    float clouds = smoothstep(0.52, 0.74, n * 0.78 + n2 * 0.28) * band;
    vec3 cloudCol = mix(uCloud, uSun, 0.35);
    cloudCol = mix(cloudCol, uMid, smoothstep(0.15, 0.5, h) * 0.55);
    col = mix(col, cloudCol, clouds * 0.62);

    // Long wispy streaks near the sun
    float highStreak = smoothstep(0.7, 0.95, fbm(vec2(atan(dir.x, dir.z) * 2.8, h * 19.0 + uTime * 0.01)));
    col += uCloud * 0.10 * highStreak * smoothstep(0.08, 0.3, h) * (1.0 - smoothstep(0.45, 0.8, h));

    // Stars in the upper dome
    vec2 sp = dir.xz / (dir.y + 0.35) * 46.0;
    float starCell = hash21(floor(sp));
    vec2 sf = fract(sp) - 0.5;
    float star = smoothstep(0.095, 0.0, length(sf)) * step(0.985, starCell);
    star *= smoothstep(0.28, 0.62, h) * (0.55 + 0.45 * sin(uTime * 1.8 + starCell * 90.0));
    col += vec3(0.95, 0.92, 1.0) * star * 1.4;

    // Sun disc + layered halo
    float sd = max(dot(dir, normalize(uSunDir)), 0.0);
    col += uSun * pow(sd, 1600.0) * 5.5;
    col += uSun * smoothstep(0.9991, 0.99965, sd) * 2.8;
    col += uSun * (pow(sd, 90.0) * 0.75 + pow(sd, 14.0) * 0.34 + pow(sd, 3.0) * 0.13);

    // Very subtle dithering to keep the gradients band-free
    float dither = (hash21(gl_FragCoord.xy) - 0.5) / 255.0;
    col += dither;

    gl_FragColor = vec4(col, 1.0);
    #include <tonemapping_fragment>
    #include <colorspace_fragment>
  }
`;function m_(n,t){c_(24681357);const e=t.capabilities.maxTextureSize<6e3,i={flames:[],banners:[],shards:[],islands:[]},s=new L(.36,.17,-.92).normalize(),r=new L(11,23,-9),a={uTime:{value:0},uTop:{value:new Yt(463409)},uMid:{value:new Yt(3685517)},uHorizon:{value:new Yt(16748408)},uBelow:{value:new Yt(2234964)},uSun:{value:new Yt(16767395)},uSunDir:{value:s.clone()},uCloud:{value:new Yt(16762294)}},o=new G(new Pe(1,40,24),new jn({vertexShader:d_,fragmentShader:p_,uniforms:a,side:mn,depthWrite:!1,fog:!1,toneMapped:!1}));o.frustumCulled=!1,o.renderOrder=-1e3,n.add(o),n.fog=new Bc(14256006,46,155);const c=new xp(12180735,6177131,1.55);n.add(c);const l=new Wl(16769720,2.75);l.position.copy(r),l.target.position.set(0,0,0),l.castShadow=!0,l.shadow.mapSize.set(e?1024:2048,e?1024:2048),l.shadow.camera.left=-21,l.shadow.camera.right=21,l.shadow.camera.top=21,l.shadow.camera.bottom=-21,l.shadow.camera.near=2,l.shadow.camera.far=65,l.shadow.bias=-6e-4,l.shadow.normalBias=.035,l.shadow.radius=3.2,n.add(l,l.target);const h=new Wl(7911679,.65);h.position.set(-14,10,16),n.add(h);const u=new ge;n.add(u);const f=Is(1024,1024,u_,{anisotropy:8});f.anisotropy=Math.min(8,t.capabilities.getMaxAnisotropy());const d=te(16777215,{map:f,rim:10414079,rimStrength:.08,ramp:ne.soft}),g=te(10253666,{rim:16762250,rimStrength:.28,ramp:ne.soft}),_=te(4863318,{rimStrength:0}),m=new we(Qn,Qn+.85,1.8,72,1,!1),p=new G(m,[g,d,_]);p.position.y=-.9,p.receiveShadow=!0,p.castShadow=!0,u.add(p);const b=te(1596006,{rim:9435903,rimStrength:.55,rimPower:2.1,ramp:ne.soft}),M=new G(new Be(Qn+.12,.28,8,96),b);M.rotation.x=Math.PI/2,M.position.y=.02,M.castShadow=!0,M.receiveShadow=!0,u.add(M);const v=te(gu.gold,{rim:16773568,rimStrength:.5,ramp:ne.soft}),T=new G(new Be(Qn-.42,.085,6,96),v);T.rotation.x=Math.PI/2,T.position.y=.045,T.receiveShadow=!0,u.add(T);const E=new tn(.17,0),R=new Dl(E,v,36),C=new Je;for(let H=0;H<36;H++){const $=H/36*Math.PI*2;C.position.set(Math.cos($)*(Qn-.42),.07,Math.sin($)*(Qn-.42)),C.rotation.set(0,-$,0),C.scale.set(1,1.1,1),C.updateMatrix(),R.setMatrixAt(H,C.matrix)}R.receiveShadow=!0,u.add(R);const S=Is(512,512,h_,{anisotropy:4}),y=new un({map:S,transparent:!0,opacity:.5,blending:Dn,depthWrite:!1,toneMapped:!1,color:10484991}),P=new G(new Ni(21.6,21.6),y);P.rotation.x=-Math.PI/2,P.position.y=.035,P.renderOrder=2,u.add(P);const U=new un({color:16735133,transparent:!0,opacity:0,blending:Dn,depthWrite:!1,toneMapped:!1}),V=new G(new Mi(Qn-1.15,Qn-.72,96),U);V.rotation.x=-Math.PI/2,V.position.y=.06,u.add(V);const J=te(9399142,{rim:16758154,rimStrength:.26,ramp:ne.soft,flatShading:!0}),K=te(5981801,{rim:13079295,rimStrength:.22,ramp:ne.soft,flatShading:!0}),N=[];for(let H=0;H<3;H++){const $=new Cs(1,0),gt=$.attributes.position;for(let it=0;it<gt.count;it++){const tt=.82+or()*.36;gt.setXYZ(it,gt.getX(it)*tt,gt.getY(it)*tt,gt.getZ(it)*tt)}$.computeVertexNormals(),N.push($)}for(let H=0;H<22;H++){const $=H/22*Math.PI*2+be(-.05,.05),gt=Qn+be(.4,1.25),it=N[H%N.length],tt=new G(it,H%3===0?K:J);tt.position.set(Math.sin($)*gt,be(-2.35,-.95),Math.cos($)*gt),tt.scale.set(be(1.25,2.05),be(1.45,2.35),be(1.25,2.05)),tt.rotation.set(be(0,3),be(0,3),be(0,3)),tt.castShadow=!0,tt.receiveShadow=!0,u.add(tt)}{const H=new on(Qn+.3,15,18,7,!0);H.rotateX(Math.PI),H.translate(0,-1.55-7.5,0);const $=H.attributes.position,gt=[],it=new Yt(8413292),tt=new Yt(3353439);for(let Kt=0;Kt<$.count;Kt++){const pe=$.getX(Kt),ye=$.getY(Kt),Me=$.getZ(Kt),_e=Math.atan2(Me,pe),Le=Qt.clamp((-ye-1.55)/15,0,1),je=1+.2*Math.sin(_e*3+Le*5)*Math.sin(Le*Math.PI)+.08*Math.sin(_e*7-Le*9);$.setX(Kt,pe*je),$.setZ(Kt,Me*je);const Ct=it.clone().lerp(tt,Math.pow(Le,.7));gt.push(Ct.r,Ct.g,Ct.b)}H.setAttribute("color",new Ee(gt,3)),H.computeVertexNormals();const Ut=te(16777215,{vertexColors:!0,flatShading:!0,rim:12619007,rimStrength:.34,rimPower:2,ramp:ne.soft}),Vt=new G(H,Ut);Vt.castShadow=!0,Vt.receiveShadow=!0,u.add(Vt)}const F=new tn(.62,0);F.scale(.72,2,.72);const W=te(5826546,{emissive:1822429,emissiveIntensity:.9,rim:15269887,rimStrength:.9,rimPower:1.8,ramp:ne.vivid});for(let H=0;H<9;H++){const $=H/9*Math.PI*2+.3,gt=be(8.2,11.6),it=new G(F,W),tt=be(2.3,4.8);it.position.set(Math.cos($)*gt,-1.55-tt,Math.sin($)*gt),it.rotation.set(be(-.5,.5),be(0,3),be(-.5,.5)),it.scale.setScalar(be(.8,1.55)),u.add(it);const Ut=cn(5236991,3*it.scale.x,.5);Ut.position.copy(it.position),u.add(Ut),i.shards.push({mesh:it,base:it.position.clone(),phase:H*1.7,spin:.12+H%3*.05})}const _t=te(14927517,{rim:16759185,rimStrength:.42,rimPower:2.4,ramp:ne.soft}),St=te(12557182,{rim:16762784,rimStrength:.3,ramp:ne.soft}),xt=te(1399399,{rim:9435903,rimStrength:.5,ramp:ne.soft}),Jt=15.35,re=[-1.17,-.7,-.23,.23,.7,1.17],fe=[],At=5.25,X=(H,$,gt=!1)=>{const it=new ge;it.position.set(Math.sin($)*Jt,0,Math.cos($)*Jt),it.rotation.y=$+Math.PI,it.rotation.z=gt?.045:0;const tt=new G(new we(1.04,1.16,.42,8),St);tt.position.y=.21;const Ut=new G(new we(.86,.98,.34,8),xt);Ut.position.y=.58,Ut.rotation.y=Math.PI/8;const Vt=gt?3:4.3,Kt=new G(new we(.53,.65,Vt,10,4),_t);Kt.position.y=.75+Vt/2;const pe=Kt.geometry.attributes.position;for(let _e=0;_e<pe.count;_e++){const je=(pe.getY(_e)+Vt/2)/Vt,Ct=1+Math.sin(je*Math.PI)*.05;pe.setX(_e,pe.getX(_e)*Ct),pe.setZ(_e,pe.getZ(_e)*Ct)}Kt.geometry.computeVertexNormals();const ye=new G(new Be(.63,.075,6,18),v);ye.rotation.x=Math.PI/2,ye.position.y=1.02;const Me=new G(new Be(.57,.07,6,18),xt);if(Me.rotation.x=Math.PI/2,Me.position.y=4.32,[tt,Ut,Kt].forEach(_e=>{_e.castShadow=!0,_e.receiveShadow=!0,it.add(_e)}),it.add(ye,Me),gt)for(let _e=0;_e<4;_e++){const Le=new G(new Gc(be(.26,.44),0),_t);Le.position.set(be(-.32,.32),3.82+be(-.12,.2),be(-.32,.32)),Le.rotation.set(be(0,2),be(0,2),be(0,2)),Le.castShadow=!0,it.add(Le)}else{const _e=new G(new we(.92,.56,.48,8),St);_e.position.y=5.06;const Le=new G(new we(1.04,.94,.26,8),xt);Le.position.y=5.42,Le.rotation.y=Math.PI/8;const je=new G(new tn(.26,0),W);je.position.set(0,6.05,0),je.scale.set(.8,1.45,.8);const Ct=cn(H%2===0?7993087:16760938,1.8,.55);Ct.position.copy(je.position),_e.castShadow=!0,Le.castShadow=!0,it.add(_e,Le,je,Ct),i.shards.push({mesh:je,base:je.position.clone(),phase:H*2.1,spin:.6,local:!0})}return u.add(it),it};re.forEach((H,$)=>{const gt=Math.PI+H;fe.push(new L(Math.sin(gt)*Jt,At,Math.cos(gt)*Jt));const it=X($,gt,!1);if($===1||$===4){const tt=Is(256,512,f_,{anisotropy:4}),Ut=te(16777215,{map:tt,alphaTest:.35,side:qe,rim:16769192,rimStrength:.35,ramp:ne.soft}),Vt=new Ni(1.32,2.72,4,10),Kt=new G(Vt,Ut);Kt.position.set(0,3.25,.73),Kt.castShadow=!0,Kt.userData.noShadow=!1,it.add(Kt);const pe=new G(new we(.055,.055,1.62,8),v);pe.rotation.z=Math.PI/2,pe.position.set(0,4.66,.74),pe.castShadow=!0,it.add(pe);for(const ye of[-.8,.8]){const Me=new G(new Pe(.11,10,8),v);Me.position.set(ye,4.66,.74),it.add(Me)}i.banners.push({mesh:Kt,base:Vt.attributes.position.array.slice(),phase:$*1.3})}}),[-2.06,2.06].forEach((H,$)=>X(10+$,Math.PI+H,!0));const et=te(14269588,{rim:16761754,rimStrength:.38,ramp:ne.soft}),dt=[[0,1],[1,2],[3,4],[4,5]];for(const[H,$]of dt){const gt=new L(Math.sin(Math.PI+re[H])*Jt,At+.1,Math.cos(Math.PI+re[H])*Jt),it=new L(Math.sin(Math.PI+re[$])*Jt,At+.1,Math.cos(Math.PI+re[$])*Jt),Ut=gt.distanceTo(it)/2,Vt=gt.clone().add(it).multiplyScalar(.5),Kt=it.clone().sub(gt),pe=Math.atan2(-Kt.z,Kt.x),ye=new G(new Be(Ut,.34,7,30,Math.PI),et);ye.position.copy(Vt),ye.rotation.y=pe,ye.castShadow=!0,ye.receiveShadow=!0,u.add(ye);const Me=new ge;Me.position.set(Vt.x,Vt.y+Ut,Vt.z),Me.rotation.y=pe+Math.PI/2;const _e=new G(new we(.62,.62,.28,10),xt);_e.castShadow=!0;const Le=new G(new Be(.48,.1,6,20),v),je=new G(new tn(.3,0),W);je.scale.set(1,1.25,.7);const Ct=cn(8255999,2,.55);Me.add(_e,Le,je,Ct),u.add(Me);for(const qt of[.42,Math.PI-.42]){const de=new L(Math.cos(qt)*Ut,Math.sin(qt)*Ut,0);de.applyAxisAngle(new L(0,1,0),pe);const Ye=new ge;Ye.position.copy(Vt).add(de);const He=new G(new we(.035,.035,.75,5),te(6045752,{rimStrength:0}));He.position.y=-.38;const fn=new G(new tn(.22,0),te(16761706,{emissive:16751933,emissiveIntensity:1.5,rim:16773312,rimStrength:1,ramp:ne.vivid}));fn.scale.set(.85,1.3,.85),fn.position.y=-.86;const vn=cn(16757854,1.9,.65);vn.position.y=-.86,Ye.add(He,fn,vn),u.add(Ye)}}const Pt=new ge;Pt.position.set(0,10.5,-19),u.add(Pt);const bt=te(gu.gold,{rim:16773304,rimStrength:.8,ramp:ne.vivid}),le=te(10484991,{emissive:3597823,emissiveIntensity:1.8,rim:16777215,rimStrength:1,ramp:ne.vivid}),I=[{r:2.45,tube:.13,rx:0,rz:.35,speed:.22},{r:2,tube:.1,rx:1.1,rz:0,speed:-.34},{r:1.65,tube:.085,rx:.55,rz:1.2,speed:.5}].map(H=>{const $=new ge,gt=new G(new Be(H.r,H.tube,8,48),bt);return gt.castShadow=!1,$.add(gt),$.userData.cfg=H,$.rotation.set(H.rx,0,H.rz),Pt.add($),$}),ot=new G(new tn(1.05,0),le);ot.scale.set(.82,1.45,.82),Pt.add(ot);const rt=cn(7337215,7.5,.7);Pt.add(rt);const nt=new Mh(7664383,26,22,2);Pt.add(nt);const st=new tn(.12,0);for(let H=0;H<7;H++){const $=new G(st,bt),gt=H/7*Math.PI*2;$.position.set(Math.cos(gt)*(2.7+H%2*.5),Math.sin(gt*2)*.6,Math.sin(gt)*(2.7+H%2*.5)),Pt.add($),i.shards.push({mesh:$,base:$.position.clone(),phase:H*1.3,spin:.8,local:!1,orbit:{radius:2.8+H%2*.45,speed:.25+H*.035,offset:gt,yAmp:.6,parent:Pt,parentPos:Pt.position}})}const yt=te(12556926,{rim:16763293,rimStrength:.32,ramp:ne.soft}),ft=new Xc([new mt(.16,0),new mt(.3,.08),new mt(.52,.28),new mt(.64,.56),new mt(.58,.61),new mt(.5,.5)].map(H=>new mt(H.x,H.y)),16);[.95,-.95,2.38,-2.38].forEach((H,$)=>{const gt=new ge,it=12.2;gt.position.set(Math.sin(H)*it,0,Math.cos(H)*it),gt.rotation.y=H+Math.PI;const tt=new G(new we(.46,.62,.26,8),xt);tt.position.y=.13;const Ut=new G(new we(.17,.28,.95,8),yt);Ut.position.y=.72;const Vt=new G(new Be(.25,.065,6,14),v);Vt.rotation.x=Math.PI/2,Vt.position.y=1.17;const Kt=new G(ft,yt);Kt.position.y=1.24,[tt,Ut,Kt].forEach(Me=>{Me.castShadow=!0,Me.receiveShadow=!0}),gt.add(tt,Ut,Vt,Kt);const pe=new G(new Pe(.48,12,6,0,Math.PI*2,0,Math.PI/2),dr(16747069));pe.scale.y=.3,pe.position.y=1.78,gt.add(pe);const ye=lt($===1||$===2?1.05:.85,5236991);ye.group.position.y=1.84,gt.add(ye.group),i.flames.push(ye),u.add(gt)});const jt=te(8019056,{rim:14066431,rimStrength:.3,ramp:ne.soft,flatShading:!0}),Ot=te(3050372,{rim:11730930,rimStrength:.55,ramp:ne.soft}),A=te(14773095,{rim:16765872,rimStrength:.5,ramp:ne.soft}),x=te(5914453,{rim:16760992,rimStrength:.25,ramp:ne.soft});[{a:.65,r:22.5,y:-4.3,s:1.2},{a:1.55,r:25.5,y:-6,s:1.55},{a:2.45,r:21,y:-3.4,s:1},{a:3.45,r:24,y:-5.2,s:1.35},{a:4.35,r:20.5,y:-3,s:.92},{a:5.35,r:24.8,y:-5.6,s:1.45},{a:5.95,r:29,y:-7.4,s:1.75}].forEach((H,$)=>{const gt=new ge;gt.position.set(Math.sin(H.a)*H.r,H.y,Math.cos(H.a)*H.r);const it=H.s,tt=new G(new on(2.25*it,4.3*it,7,2),jt);tt.rotation.x=Math.PI,tt.rotation.y=be(0,2),tt.position.y=-2.1*it,tt.castShadow=!0,tt.receiveShadow=!0;const Ut=new G(new we(2.15*it,2.3*it,.45*it,9),Ot);Ut.position.y=0,Ut.castShadow=!0,Ut.receiveShadow=!0,gt.add(tt,Ut);const Vt=new G(new we(.15*it,.24*it,1.7*it,6),x);Vt.position.set(.5*it,.95*it,-.25*it),Vt.rotation.z=-.1,Vt.castShadow=!0;const Kt=new G(new Cs(.82*it,1),A);Kt.position.set(.72*it,2.05*it,-.25*it),Kt.scale.set(1.15,.82,1),Kt.castShadow=!0;const pe=new G(new Cs(.58*it,1),A);pe.position.set(-.05*it,1.78*it,.1*it),pe.castShadow=!0,gt.add(Vt,Kt,pe);const ye=new G(F,W);ye.position.set(-1.05*it,.72*it,.35*it),ye.scale.setScalar(.52*it),ye.rotation.z=.25,gt.add(ye);const Me=cn(7337215,1.8*it,.45);Me.position.copy(ye.position),gt.add(Me),u.add(gt),i.islands.push({group:gt,baseY:H.y,phase:$*1.37,speed:.22+$*.025})});for(let H=0;H<7;H++){const $=H/7*Math.PI*2+.35,gt=be(16.4,18.6),it=new G(new tn(be(.32,.58),0),H%3===0?v:W),tt=new L(Math.sin($)*gt,be(2.4,6.8),Math.cos($)*gt);if(it.position.copy(tt),it.scale.set(.75,1.65,.75),u.add(it),H%3!==0){const Ut=cn(6746879,2.2,.45);Ut.position.copy(tt),u.add(Ut),i.shards.push({mesh:it,glow:Ut,base:tt,phase:H*2.2,spin:.5,bob:.35})}else i.shards.push({mesh:it,base:tt,phase:H*2.2,spin:.5,bob:.35})}const O=[],Q=[16769746,16763328,14267622,16758728,13219570],Y=new Cs(1,1),Rt=te(16777215,{rim:16770776,rimStrength:.26,rimPower:2,ramp:ne.soft,fog:!1}),ct=(H,$,gt,it,tt,Ut=0)=>{for(let Vt=0;Vt<tt;Vt++){const Kt=tt===1?0:Vt/(tt-1)-.5;O.push({cx:H+Kt*it*3+be(-.5,.5)*it,cy:$+be(-.25,.45)*it+Math.cos(Kt*Math.PI)*it*.35,cz:gt+be(-.65,.65)*it,sx:it*be(1.15,1.85),sy:it*be(.55,.84),sz:it*be(.85,1.25),phase:or()*Math.PI*2,bob:be(.12,.3),rot:or()*Math.PI,drift:be(-.015,.035)*(it*.7),color:Q[(Vt+Ut)%Q.length]})}};ct(-18,-9,-7,2.9,5,0),ct(17,-10.5,-5,3.3,5,1),ct(-6,-13,19,3.1,5,2),ct(21,-8.3,12,2.4,4,3),ct(-23,-7,11,2.5,4,4),ct(7,-12.5,-22,3,5,0),ct(-9,-9.6,-25,2.3,4,1),ct(-44,9.5,-55,4.8,6,0),ct(23,6.5,-62,5.4,6,2),ct(55,11,-38,4.2,5,1),ct(-64,12.5,-8,5,5,3),ct(61,8,24,4.6,5,4),ct(-42,8.5,50,4.8,5,2),ct(2,13,-76,5.6,6,0),ct(38,16,-70,4.4,5,4);const It=new Dl(Y,Rt,O.length);It.frustumCulled=!1,It.castShadow=!1,It.receiveShadow=!1;const Nt=new Yt;O.forEach((H,$)=>{It.setColorAt($,Nt.setHex(H.color)),H.index=$}),It.instanceColor&&(It.instanceColor.needsUpdate=!0),u.add(It);function lt(H=1,$=5236991,gt=!0){const it=new ge,tt=[];(gt?[{c:$,h:1.05,r:.36,o:.62},{c:16765806,h:.74,r:.24,o:.8},{c:16774616,h:.42,r:.12,o:.95}]:[{c:$,h:1.05,r:.36,o:.66},{c:11074559,h:.72,r:.23,o:.82},{c:16777215,h:.4,r:.11,o:.95}]).forEach((Kt,pe)=>{const ye=new un({color:Kt.c,transparent:!0,opacity:Kt.o,blending:Dn,depthWrite:!1,toneMapped:!1,side:qe}),Me=new on(Kt.r,Kt.h,7,1,!0);Me.translate(0,Kt.h/2,0);const _e=new G(Me,ye);_e.scale.setScalar(H),_e.userData={baseScale:H,baseOpacity:Kt.o,phase:pe*1.9},it.add(_e),tt.push(_e)});const Vt=cn(7664383,2.6*H,.48);return Vt.position.y=.42*H,it.add(Vt),{group:it,layers:tt,glow:Vt,scale:H,phase:or()*10}}const Et={top:463409,mid:3685517,horizon:16748408,below:2234964,sun:16767395,cloud:16762294,fog:14256006,hemiSky:12180735,hemiGround:6177131,key:16769720,fill:7911679,exposure:1.08,rune:10484991,pulse:16735133,crystal:5826546,crystalEmissive:1822429},kt={},Gt=Object.keys(Et);for(const H of Gt)kt[H]=new Yt(Et[H]);kt.exposure=Et.exposure;let Lt=!1;function ce(H){const $={...Et,...H||{}};for(const gt of Gt)gt!=="exposure"&&kt[gt].set($[gt]);kt.exposure=$.exposure,Lt=!0}const D=new De,vt=new Hs,Tt=new oi,Bt=new L,pt=new L;function at(H,$,gt,it=0){if(Lt){const tt=1-Math.exp(-2.4*H);a.uTop.value.lerp(kt.top,tt),a.uMid.value.lerp(kt.mid,tt),a.uHorizon.value.lerp(kt.horizon,tt),a.uBelow.value.lerp(kt.below,tt),a.uSun.value.lerp(kt.sun,tt),a.uCloud.value.lerp(kt.cloud,tt),n.fog.color.lerp(kt.fog,tt),c.color.lerp(kt.hemiSky,tt),c.groundColor.lerp(kt.hemiGround,tt),l.color.lerp(kt.key,tt),h.color.lerp(kt.fill,tt),y.color.lerp(kt.rune,tt),U.color.lerp(kt.pulse,tt),W.color.lerp(kt.crystal,tt),W.emissive.lerp(kt.crystalEmissive,tt),t.toneMappingExposure=Qt.lerp(t.toneMappingExposure,kt.exposure,tt)}o.position.copy(gt.position),a.uTime.value=$,P.rotation.z=$*.035,y.opacity=.42+Math.sin($*1.4)*.08+it*.08,U.opacity=Qt.lerp(U.opacity,it*(.17+Math.sin($*3.2)*.08),1-Math.exp(-3*H)),V.scale.setScalar(1+Math.sin($*3.2)*.006);for(const tt of i.flames)tt.group.rotation.y=$*1.6+tt.phase,tt.layers.forEach((Ut,Vt)=>{const Kt=1+Math.sin($*(9+Vt*2.3)+Ut.userData.phase)*.12+Math.sin($*17.3+Vt)*.06;Ut.scale.set(Ut.userData.baseScale*(1+Math.sin($*7.1+Vt+tt.phase)*.08),Ut.userData.baseScale*Kt,Ut.userData.baseScale),Ut.material.opacity=Ut.userData.baseOpacity*(.86+Math.sin($*11+Vt*2)*.14)}),tt.glow.material.opacity=.4+Math.sin($*8.2+tt.phase)*.12;for(const tt of i.banners){const Ut=tt.mesh.geometry.attributes.position,Vt=tt.base;for(let Kt=0;Kt<Ut.count;Kt++){const pe=Vt[Kt*3],ye=Vt[Kt*3+1],Me=Qt.clamp((1.36-ye)/2.72,0,1),_e=Math.sin($*2.1+ye*1.8+tt.phase+pe*.6)*.075*Me,Le=Math.sin($*1.3+tt.phase)*.05*Me;Ut.setZ(Kt,_e),Ut.setX(Kt,pe+Math.sin($*1.4+ye*1.2+tt.phase)*.035*Me),Ut.setY(Kt,ye+Le*.4)}Ut.needsUpdate=!0,tt.mesh.geometry.computeVertexNormals()}for(const tt of i.shards)if(tt.orbit){const Ut=tt.orbit,Vt=$*Ut.speed+Ut.offset;tt.mesh.position.set(Math.cos(Vt)*Ut.radius,Math.sin(Vt*2.1)*Ut.yAmp,Math.sin(Vt)*Ut.radius),tt.mesh.rotation.y+=H*.9}else tt.mesh.rotation.y+=H*tt.spin,tt.bob&&(tt.mesh.position.y=tt.base.y+Math.sin($*.8+tt.phase)*tt.bob,tt.glow&&tt.glow.position.copy(tt.mesh.position)),tt.local&&(tt.mesh.position.y=tt.base.y+Math.sin($*1.6+tt.phase)*.09);Pt.position.y=10.5+Math.sin($*.55)*.28,Pt.rotation.y=$*.1,ot.rotation.y=$*.5,ot.scale.y=1.45+Math.sin($*1.7)*.08,rt.material.opacity=.6+Math.sin($*1.7)*.1,I.forEach((tt,Ut)=>{const Vt=tt.userData.cfg;tt.rotation.z=Vt.rz+Math.sin($*Vt.speed+Ut)*(Ut===0?.15:.7),tt.rotation.x=Vt.rx+Math.cos($*Vt.speed*.8+Ut)*.35});for(const tt of i.islands)tt.group.position.y=tt.baseY+Math.sin($*tt.speed+tt.phase)*.32,tt.group.rotation.y=Math.sin($*.11+tt.phase)*.12;for(const tt of O){let Vt=tt.cx+$*tt.drift%34;Vt>70&&(Vt-=68),Bt.set(Vt,tt.cy+Math.sin($*.12+tt.phase)*tt.bob,tt.cz+Math.cos($*.08+tt.phase)*.4),Tt.set(.15,tt.rot+$*.006,0),vt.setFromEuler(Tt),pt.set(tt.sx,tt.sy,tt.sz),D.compose(Bt,vt,pt),It.setMatrixAt(tt.index,D)}It.instanceMatrix.needsUpdate=!0}return{update:at,applyTheme:ce,getCrystalMaterial:()=>W,sunDir:s,keyLight:l,armillary:Pt}}function g_(n,t,e){const i=n.createLinearGradient(0,0,0,e);i.addColorStop(0,"#d84a58"),i.addColorStop(.55,"#c23a51"),i.addColorStop(1,"#8f2749"),n.fillStyle=i,n.fillRect(0,0,t,e);for(let a=0;a<e;a+=8)n.fillStyle=a%16===0?"rgba(255,255,255,0.035)":"rgba(0,0,0,0.04)",n.fillRect(0,a,t,2);n.strokeStyle="#f6bf58",n.lineWidth=9,n.strokeRect(11,10,t-22,e-20),n.strokeStyle="rgba(255,236,180,0.75)",n.lineWidth=2.5,n.strokeRect(22,21,t-44,e-42);const s=t/2,r=e*.36;n.save(),n.translate(s,r),n.strokeStyle="#f7c766",n.fillStyle="#f7c766",n.lineWidth=6;for(let a=0;a<8;a++)n.save(),n.rotate(a/8*Math.PI*2),n.beginPath(),n.moveTo(0,-48),n.lineTo(13,-15),n.lineTo(0,0),n.lineTo(-13,-15),n.closePath(),a%2===0?n.fill():n.stroke(),n.restore();n.beginPath(),n.arc(0,0,22,0,Math.PI*2),n.fillStyle="#0f5868",n.fill(),n.strokeStyle="#ffe5a6",n.lineWidth=5,n.stroke(),n.beginPath(),n.arc(0,0,8,0,Math.PI*2),n.fillStyle="#8ffaff",n.fill(),n.restore(),n.strokeStyle="rgba(255, 205, 118, 0.55)",n.lineWidth=4;for(let a=0;a<4;a++){const o=e*.58+a*34;if(o>e-44)break;n.beginPath(),n.moveTo(s-52,o),n.quadraticCurveTo(s,o+22,s+52,o),n.stroke()}for(const a of[s-40,s+40])n.save(),n.translate(a,e-48),n.rotate(Math.PI/4),n.fillStyle="#f7c766",n.fillRect(-7,-7,14,14),n.restore()}function v_(){const n=new Oa;n.moveTo(-.105,0),n.lineTo(.105,0),n.lineTo(.135,.22),n.lineTo(.095,1.12),n.lineTo(0,1.46),n.lineTo(-.095,1.12),n.lineTo(-.135,.22),n.closePath();const t=new Dr(n,{depth:.055,bevelEnabled:!0,bevelThickness:.02,bevelSize:.02,bevelSegments:1,steps:1});return t.translate(0,.2,-.0275),t}function __(n=1){const t=new Oa;t.moveTo(0,-.1),t.quadraticCurveTo(.2,-.08,.45,.08),t.quadraticCurveTo(.66,.26,.86,.68),t.quadraticCurveTo(.58,.52,.38,.4),t.quadraticCurveTo(.3,.52,.16,.56),t.quadraticCurveTo(.2,.38,.02,.2),t.closePath();const e=new Dr(t,{depth:.06,bevelEnabled:!0,bevelThickness:.02,bevelSize:.025,bevelSegments:1,steps:1});if(e.translate(0,0,-.03),n<0){if(e.scale(-1,1,1),e.index){const i=e.index.array;for(let s=0;s<i.length;s+=3){const r=i[s+1];i[s+1]=i[s+2],i[s+2]=r}e.index.needsUpdate=!0}else for(const i of Object.values(e.attributes)){const s=i.array,r=i.itemSize;for(let a=0;a<i.count;a+=3)for(let o=0;o<r;o++){const c=(a+1)*r+o,l=(a+2)*r+o,h=s[c];s[c]=s[l],s[l]=h}i.needsUpdate=!0}e.computeVertexNormals()}return e}function x_(n,t,e){n.clearRect(0,0,t,e),n.fillStyle="#f0b94f",n.fillRect(0,0,t,e),n.fillStyle="#0d5969",n.fillRect(8,0,t-16,e),n.fillStyle="#f6d486",n.fillRect(8,0,4,e),n.fillRect(t-12,0,4,e),n.save(),n.translate(t/2,e*.32),n.rotate(Math.PI/4),n.fillStyle="#f8c35c",n.fillRect(-15,-15,30,30),n.fillStyle="#8ffaff",n.fillRect(-7,-7,14,14),n.restore(),n.fillStyle="#f6c96e",n.beginPath(),n.moveTo(t/2,e*.56),n.lineTo(t-24,e*.72),n.lineTo(t/2,e*.92),n.lineTo(24,e*.72),n.closePath(),n.fill(),n.fillStyle="#c64b52",n.beginPath(),n.moveTo(t/2,e*.63),n.lineTo(t-44,e*.73),n.lineTo(t/2,e*.84),n.lineTo(44,e*.73),n.closePath(),n.fill()}function y_(){const n=new ge,t=new ge;n.add(t),n.scale.setScalar(.93);const e=[],i=Ct=>(e.push(Ct),Ct),s=i(te(1141370,{rim:8713983,rimStrength:.55,ramp:ne.three})),r=i(te(671829,{rim:6807538,rimStrength:.45,ramp:ne.three})),a=i(te(16048829,{rim:16764832,rimStrength:.5,ramp:ne.three})),o=i(te(14007703,{rim:16762258,rimStrength:.4,ramp:ne.three})),c=i(te(16760397,{rim:16774338,rimStrength:.58,rimPower:2.2,ramp:ne.vivid})),l=i(te(14257461,{rim:16766352,rimStrength:.5,ramp:ne.vivid})),h=i(te(4861510,{rim:14129151,rimStrength:.32,ramp:ne.soft})),u=i(te(14240600,{rim:16757654,rimStrength:.5,ramp:ne.three})),f=i(te(1381678,{rim:6777015,rimStrength:.35,ramp:ne.dark})),d=i(te(14154239,{emissive:2869734,emissiveIntensity:.55,rim:16777215,rimStrength:.95,rimPower:1.8,ramp:ne.vivid})),g=dr(11468031),_=new un({color:8255999,toneMapped:!1}),m=Ct=>{const qt=new ge;qt.position.set(.215*Ct,.92,0);const de=new G(new Vn(.155,.4,4,10),r);de.position.y=-.34,oe(de,1.06);const Ye=new G(new Pe(.165,12,8),a);Ye.scale.set(1,.92,1.08),Ye.position.set(0,-.58,.075),oe(Ye,1.07);const He=new G(new Vn(.16,.17,4,10),h);He.rotation.x=Math.PI/2,He.position.set(0,-.7,.085),oe(He,1.06);const fn=new G(new Pe(.165,12,8,0,Math.PI*2,0,Math.PI*.62),c);fn.scale.set(1,.72,1.15),fn.position.set(0,-.69,.23);const vn=new G(new we(.175,.16,.36,10),a);return vn.position.set(0,-.35,.035),oe(vn,1.05),qt.add(de,Ye,He,fn,vn),t.add(qt),qt},p=m(-1),b=m(1),M=new ge;t.add(M);const v=new we(.43,.63,.6,12,2,!0);{const Ct=v.attributes.position;for(let qt=0;qt<Ct.count;qt++){const de=Ct.getX(qt),Ye=Ct.getY(qt),He=Ct.getZ(qt),fn=(.3-Ye)/.6,vn=Math.atan2(He,de),ui=1+Math.sin(vn*6)*.055*fn;Ct.setX(qt,de*ui),Ct.setZ(qt,He*ui);const w=Math.max(0,He/(Math.hypot(de,He)+1e-4));fn>.5&&Ct.setY(qt,Ye-w*.05+Math.abs(Math.sin(vn*3))*.025)}v.computeVertexNormals()}const T=i(te(940140,{rim:8320255,rimStrength:.46,ramp:ne.three,side:qe})),E=new G(v,T);E.position.y=1.1,oe(E,1.035),M.add(E);const R=new G(new Be(.618,.045,6,28),c);R.rotation.x=Math.PI/2,R.position.y=.81,M.add(R);const C=new G(new Vn(.405,.42,6,14),s);C.position.y=1.43,C.scale.set(1,1,.84),oe(C,1.038),M.add(C);const S=new G(new Pe(.405,16,10,0,Math.PI*2,0,Math.PI*.8),a);S.position.set(0,1.57,.13),S.scale.set(1.03,.95,.72),oe(S,1.04),M.add(S);const y=i(te(9435903,{emissive:3728639,emissiveIntensity:1.6,rim:16777215,rimStrength:1,ramp:ne.vivid})),P=new G(new tn(.135,0),y);P.scale.set(.85,1.25,.55),P.position.set(0,1.6,.435),M.add(P);const U=cn(7337215,.85,.55);U.position.copy(P.position),M.add(U);const V=new G(new Be(.17,.035,6,20),c);V.position.set(0,1.6,.425),M.add(V);const J=new G(new Be(.435,.075,7,26),l);J.rotation.x=Math.PI/2,J.position.y=1.15,J.scale.set(1,1,.9),M.add(J);const K=new G(new we(.12,.12,.07,8),c);K.rotation.x=Math.PI/2,K.position.set(0,1.15,.43),M.add(K);const N=Is(128,256,x_,{anisotropy:2}),F=i(te(16777215,{map:N,rim:16765578,rimStrength:.3,side:qe,ramp:ne.soft})),W=new Ni(.34,.8,2,5);{const Ct=W.attributes.position;for(let qt=0;qt<Ct.count;qt++){const de=Ct.getY(qt);Ct.setZ(qt,Math.sin((de+.4)*5.5)*.035+.02),Ct.setX(qt,Ct.getX(qt)+Math.sin((de+.4)*4)*.018)}W.computeVertexNormals()}const _t=new G(W,F);_t.position.set(0,.76,.54),_t.rotation.x=-.12,M.add(_t);const St=new G(new Be(.25,.06,7,22),c);St.rotation.x=Math.PI/2,St.position.y=1.97,M.add(St);const xt=new G(new we(.14,.17,.2,12),o);xt.position.y=2.02,M.add(xt);const Jt=Ct=>{const qt=new ge;qt.position.set(.54*Ct,1.82,0);const de=new G(new Pe(.29,14,9,0,Math.PI*2,0,Math.PI*.62),c);de.scale.set(1.12,.8,1.04),de.rotation.z=-.28*Ct,oe(de,1.06);const Ye=new G(new Be(.29,.045,6,22),r);Ye.rotation.x=Math.PI/2,Ye.position.set(.03*Ct,-.085,0),Ye.scale.set(1.06,1,1);const He=new G(new on(.1,.3,6),l);return He.position.set(.14*Ct,.19,0),He.rotation.z=-.55*Ct,He.castShadow=!0,qt.add(de,Ye,He),t.add(qt),qt};Jt(-1),Jt(1);const re=(Ct,qt)=>{const de=new ge;de.position.set(.56*Ct,1.74,0);const Ye=new G(new Vn(.125,.27,4,10),r);Ye.position.y=-.25,oe(Ye,1.07);const He=new G(new Pe(.14,10,8),a);He.position.set(0,-.46,.015),oe(He,1.06);const fn=new G(new Vn(.135,.25,4,10),qt);fn.position.y=-.65,oe(fn,1.065);const vn=new G(new Be(.145,.042,6,16),c);vn.rotation.x=Math.PI/2,vn.position.y=-.56;const ui=new G(new Pe(.155,10,8),l);return ui.position.y=-.87,ui.scale.set(.95,1.05,.95),oe(ui,1.06),de.add(Ye,He,fn,vn,ui),t.add(de),de},fe=re(-1,a),At=re(1,o),X=new ge;X.position.set(-.1,-.6,.2),X.rotation.set(-.08,.38,.04);const et=i(te(1404027,{rim:9435903,rimStrength:.6,ramp:ne.three})),dt=new G(new we(.43,.47,.085,12),[c,et,et]);dt.rotation.x=Math.PI/2,oe(dt,1.055),X.add(dt);const Pt=new G(new Be(.46,.055,6,26),c);Pt.position.z=.03,X.add(Pt);const bt=new G(new Pe(.16,12,8),c);bt.scale.set(1,1,.62),bt.position.z=.09,oe(bt,1.07),X.add(bt);const le=new G(new tn(.085,0),i(te(10484991,{emissive:3926271,emissiveIntensity:1.6,rim:16777215,rimStrength:1,ramp:ne.vivid})));le.position.z=.19,le.scale.set(1,1.25,.5),X.add(le);const Te=new ge;for(let Ct=0;Ct<4;Ct++){const qt=new G(new on(.06,.28,4),c),de=Ct/4*Math.PI*2+Math.PI/4;qt.position.set(Math.cos(de)*.31,Math.sin(de)*.31,.06),qt.rotation.z=de-Math.PI/2,Te.add(qt)}X.add(Te),fe.add(X);const I=new ge;I.position.set(.02,-.86,.03),At.add(I);const ot=new G(new we(.065,.06,.38,8),r);ot.position.y=.02,oe(ot,1.1);const rt=new G(new tn(.115,0),c);rt.position.y=-.2,rt.scale.set(.9,1.1,.9),oe(rt,1.08);const nt=new G(new we(.068,.068,.52,8),c);nt.rotation.z=Math.PI/2,nt.position.y=.22,oe(nt,1.09);for(const Ct of[-.28,.28]){const qt=new G(new Pe(.082,8,6),c);qt.position.set(Ct,.22,0),I.add(qt)}const st=new G(v_(),d);oe(st,1.045);const yt=new G(new Gs(.038,.92,.084),_);yt.position.y=.82;const ft=cn(7337215,1.5,.34);ft.position.set(0,.95,.02),I.add(ot,rt,nt,st,yt,ft);const wt=new Je;wt.position.set(0,1.62,0),I.add(wt);const jt=new G(new we(.055,.035,.8,6),h);jt.position.set(-.48,1,-.06),jt.rotation.z=.42,M.add(jt);const Ot=new ge;Ot.position.y=2.2,t.add(Ot);const A=new G(new Pe(.315,18,14),a);A.scale.set(.98,1.04,.96),oe(A,1.045),Ot.add(A);const x=new G(new Pe(.31,14,8,0,Math.PI*2,0,Math.PI*.52),o);x.scale.set(1.02,.95,1.02),x.rotation.x=-.45,x.position.set(0,-.08,-.03),Ot.add(x);const z=new G(new Pe(.275,16,10),f);z.scale.set(.9,.66,.46),z.position.set(0,-.01,.235),Ot.add(z);for(const Ct of[-1,1]){const qt=new G(new Pe(.052,10,6),g);qt.scale.set(1.45,.64,.45),qt.position.set(.1*Ct,.005,.345),qt.rotation.z=Ct*.16,Ot.add(qt);const de=cn(8255999,.32,.85);de.position.set(.1*Ct,.01,.38),Ot.add(de)}for(const Ct of[-1,1]){const qt=new G(new Pe(.13,10,8),c);qt.scale.set(.56,1.14,.72),qt.position.set(.22*Ct,-.12,.18),qt.rotation.z=Ct*-.25,qt.castShadow=!0,Ot.add(qt)}const O=new G(new Be(.29,.038,6,24,Math.PI*1.28),c);O.rotation.set(.32,0,Math.PI-Math.PI*.14),O.position.set(0,.085,.055),Ot.add(O);const Q=new G(new tn(.07,0),i(te(9435903,{emissive:3597823,emissiveIntensity:1.6,rim:16777215,rimStrength:1,ramp:ne.vivid})));Q.scale.set(.85,1.25,.6),Q.position.set(0,.115,.347),Ot.add(Q);const Y=i(te(16761682,{rim:16774340,rimStrength:.66,rimPower:2.1,ramp:ne.vivid,side:qe}));for(const Ct of[-1,1]){const qt=new G(__(Ct),Y);qt.position.set(.265*Ct,.04,-.04),qt.rotation.set(.08,-.3*Ct,.12*Ct),oe(qt,1.05),Ot.add(qt)}const Rt=new ge;Rt.position.set(0,.27,-.02);const ct=[u,u,i(te(16096597,{rim:16769453,rimStrength:.55,ramp:ne.three})),c];[{x:0,y:.12,z:-.02,rx:-.2,sx:.78,sy:1.35,sz:1},{x:0,y:.24,z:-.17,rx:-.55,sx:.7,sy:1.35,sz:1.15},{x:0,y:.22,z:-.37,rx:-.95,sx:.6,sy:1.25,sz:1.25},{x:0,y:.08,z:-.54,rx:-1.25,sx:.42,sy:1.05,sz:1.2}].forEach((Ct,qt)=>{const de=new G(new Pe(.16,10,8),ct[qt]);de.position.set(Ct.x,Ct.y,Ct.z),de.rotation.x=Ct.rx,de.scale.set(Ct.sx,Ct.sy,Ct.sz),oe(de,1.055),Rt.add(de)}),Ot.add(Rt);const Nt=i(te(8255999,{emissive:3661823,emissiveIntensity:1.35,rim:16777215,rimStrength:.95,rimPower:1.7,ramp:ne.vivid})),lt=new ge;lt.position.set(0,.13,-.02);const Et=[],kt=[{x:0,y:.36,z:-.06,h:.64,r:.105,rx:-.08,rz:0},{x:-.16,y:.3,z:-.04,h:.52,r:.09,rx:-.12,rz:.42},{x:.16,y:.3,z:-.04,h:.52,r:.09,rx:-.12,rz:-.42},{x:-.25,y:.17,z:-.12,h:.46,r:.082,rx:-.5,rz:.82},{x:.25,y:.17,z:-.12,h:.46,r:.082,rx:-.5,rz:-.82},{x:0,y:.23,z:-.25,h:.54,r:.09,rx:-.95,rz:0},{x:-.14,y:.15,z:-.3,h:.42,r:.074,rx:-1.1,rz:.4},{x:.14,y:.15,z:-.3,h:.42,r:.074,rx:-1.1,rz:-.4}];for(const Ct of kt){const qt=new on(Ct.r,Ct.h,5);qt.translate(0,Ct.h/2,0);const de=new G(qt,Nt);de.position.set(Ct.x,Ct.y,Ct.z),de.rotation.set(Ct.rx,0,Ct.rz),oe(de,1.07),lt.add(de),Et.push(de)}Ot.add(lt);const Gt=Is(256,384,g_,{anisotropy:4}),Lt=i(te(16777215,{map:Gt,side:qe,rim:16757914,rimStrength:.42,ramp:ne.soft})),ce=new Ni(1.12,1.62,6,11);ce.translate(0,-.81,0);const D=new G(ce,Lt);D.position.set(0,1.92,-.27),D.rotation.x=.09,t.add(D);const vt=ce.attributes.position.array.slice(),Tt=new G(new Be(.32,.055,6,20,Math.PI),c);Tt.rotation.set(Math.PI/2,0,Math.PI),Tt.position.set(0,1.94,-.22),Tt.scale.set(1.15,1,.8),t.add(Tt);const Bt=new ge,pt=i(new un({color:8255999,transparent:!0,opacity:0,blending:Dn,depthWrite:!1,side:qe,toneMapped:!1})),at=pt.clone(),H=pt.clone();i(at),i(H);const $=new we(.24,.98,3.3,16,1,!0);$.translate(0,1.65,0);const gt=new G($,pt);gt.renderOrder=3;const it=new we(.18,.62,2.55,12,1,!0);it.translate(0,1.42,0);const tt=new G(it,at);tt.renderOrder=3;const Ut=new G(new Pe(.72,14,10),H);Ut.position.y=1.22,Ut.scale.set(.92,1.62,.86),Ut.renderOrder=3,Bt.add(gt,tt,Ut),t.add(Bt);const Vt=cn(8255999,2.9,0);Vt.position.y=1.35,t.add(Vt);const Kt=new un({color:656920,transparent:!0,opacity:.46,depthWrite:!1}),pe=new G(new Fa(.74,26),Kt);pe.rotation.x=-Math.PI/2,pe.position.y=.024,pe.renderOrder=1,n.add(pe);for(const Ct of[gt,tt,Ut,Vt,pe])Ct.userData.noShadow=!0,Ct.castShadow=!1,Ct.receiveShadow=!1;Rh(n,!0,!1);const ye=new un({color:8714239,transparent:!0,opacity:.55,blending:Dn,depthWrite:!1,side:qe,toneMapped:!1}),Me=new G(new Mi(.72,.86,40,1),ye);Me.rotation.x=-Math.PI/2,Me.position.y=.045,Me.renderOrder=3,Me.userData.noShadow=!0,n.add(Me);const _e=ye.clone(),Le=new G(new Mi(.56,.59,32),_e);return Le.rotation.x=-Math.PI/2,Le.position.y=.046,Le.material.opacity=.35,Le.userData.noShadow=!0,n.add(Le),{root:n,visual:t,torso:M,head:Ot,plume:Rt,legL:p,legR:b,armL:fe,armR:At,shield:X,swordGroup:I,swordTip:wt,blade:st,bladeMat:d,swordGlowMat:_,cape:D,capeGeo:ce,capeBase:vt,mats:e,ring:Me,ringInner:Le,chestGem:P,chestGemGlow:U,chestGemMat:y,eyeMat:g,hairGroup:lt,hairMat:Nt,hairSpikes:Et,auraGroup:Bt,auraFlare:gt,auraInner:tt,auraCore:Ut,auraMat:pt,auraInnerMat:at,auraCoreMat:H,auraSprite:Vt,groundShadow:pe,ringMat:ye,ringInnerMat:_e,blinkEyes:[g],form:{stage:0,auraLevel:.16,auraShown:.08,targetAura:.16,charge:0,color:new Yt(8255999),targetColor:new Yt(8255999),hairColor:new Yt(8255999),targetHair:new Yt(8255999)},walkPhase:0,time:0,a:{legL:0,legR:0,armLrx:-.25,armLry:.05,armLrz:.32,armRrx:-.52,armRry:.25,armRrz:-.28,swordRx:.68,swordRy:0,swordRz:-.32,twist:0,lean:0,bob:0,hop:0,shieldRx:-.08}}}function M_(n,t,e=0,i=!1){const s=n.form;s.stage=t.index,s.targetAura=t.aura,s.charge=e,s.targetColor.setHex(t.color),s.targetHair.setHex(t.hair),i&&(s.color.copy(s.targetColor),s.hairColor.copy(s.targetHair),s.auraShown=t.aura,s.auraLevel=t.aura)}function Ta(n,t,e){const{time:i=0,move:s=0,attack:r=null,dash:a=0,hurt:o=0,dead:c=0,victory:l=0,blocking:h=0}=e;n.time=i;const u=n.a,f=Qt.clamp;let d=0,g=0,_=-.52+Math.sin(i*1.6)*.035,m=.25,p=-.28,b=.68,M=0,v=-.32,T=-.25+Math.sin(i*1.6+.4)*.03,E=.05,R=.32,C=0,S=0,y=0,P=.12;if(s>.02&&!r&&a<=0){n.walkPhase+=t*(7.6+s*3.2);const At=Math.sin(n.walkPhase),X=Math.cos(n.walkPhase),et=f(s);S=At*.78*et,y=-At*.78*et,C=Math.abs(X)*.065*et,g=.11*et,T=-.32-At*.45*et,E=.05,R=.34,_=-.65-At*.34*et,m=.2,p=-.33,b=.86+At*.12,v=-.25,P=.25+et*.35}else!r&&a<=0&&(n.walkPhase+=t*2);if(r){const At=f(r.t/r.dur),X=.2,et=.56;let dt;if(At<X){const bt=At/X;dt=.28*bt*bt}else if(At<et){const bt=(At-X)/(et-X);dt=.28+.72*(1-Math.pow(1-bt,2.6))}else dt=1-.1*((At-et)/(1-et));const Pt=r.combo||0;if(Pt===0)d=Qt.lerp(.62,-.72,dt),g=.16+.1*dt,_=Qt.lerp(-1.5,-1.25,dt),m=Qt.lerp(1,-.95,dt),p=-.35,b=Qt.lerp(.85,.25,dt),v=Qt.lerp(-1.05,-.22,dt),T=.3,E=-.5,R=.62,S=.32,y=-.26,C=.05;else if(Pt===1)d=Qt.lerp(-.68,.7,dt),g=.14+.1*dt,_=Qt.lerp(-1.35,-1.5,dt),m=Qt.lerp(-1,.95,dt),p=-.2,b=Qt.lerp(.35,.78,dt),v=Qt.lerp(-.7,-1,dt),T=.15,E=.35,R=.55,S=-.2,y=.34,C=.055;else{const bt=f((At-.12)/.64);d=bt*bt*(3-2*bt)*Math.PI*2,g=.1+Math.sin(At*Math.PI)*.08,_=-1.58,m=.25,p=-.5,b=.05,v=-1.42,T=-.65,E=-.4,R=.95,S=.24+Math.sin(At*24)*.35,y=-.24-Math.sin(At*24)*.35,C=Math.sin(f(At*1.1)*Math.PI)*.24,P=.6}}if(a>0&&(g=.62,C=-.12,_=.65,m=-.45,p=-.25,b=1.15,M=0,v=-.15,T=.65,E=.4,R=.42,S=.7,y=-.5,d=0,P=.95),o>0&&(g=-.38*f(o*2.4),d=.25*f(o*2),T=.15,_=-.2,C=.02),c>0&&(g=-1.25*f(c*1.7),C=-.2*f(c*2),_=-.1,T=.2,d=.3*f(c),S=.45,y=.15),l>0){const At=Math.sin(i*2.4)*.05;g=-.04,_=-2.55+At,m=.15,p=-.35,b=.12,v=-.1,T=-.05,R=.45,d=Math.sin(i*.8)*.09,C=Math.max(0,Math.sin(i*2.4))*.04}h>0&&(T=-1.25,E=.65,R=.2);const U=a>0?26:r?24:14;u.twist=Ce(u.twist,d,a>0?30:r&&(r.combo===2||w_(r))?26:22,t),u.lean=Ce(u.lean,g,U,t),u.hop=Ce(u.hop,C,U,t),u.armLrx=Ce(u.armLrx,T,U,t),u.armLry=Ce(u.armLry,E,U,t),u.armLrz=Ce(u.armLrz,R,U,t),u.armRrx=Ce(u.armRrx,_,U,t),u.armRry=Ce(u.armRry,m,U,t),u.armRrz=Ce(u.armRrz,p,U,t),u.swordRx=Ce(u.swordRx,b,U,t),u.swordRy=Ce(u.swordRy,M,U,t),u.swordRz=Ce(u.swordRz,v,a>0||r&&r.combo===2?26:19,t),u.legL=Ce(u.legL,S,r?22:15,t),u.legR=Ce(u.legR,y,r?22:15,t);const V=Math.sin(i*2)*.022;n.visual.position.y=u.hop+Math.abs(Math.sin(n.walkPhase))*.02+V*(s<.05&&!r?1:.3),n.visual.rotation.y=u.twist,n.visual.rotation.x=u.lean,n.visual.rotation.z=Math.sin(n.walkPhase)*.025*s+Math.sin(i*1.1)*.012,n.legL.rotation.x=u.legL,n.legR.rotation.x=u.legR,n.armL.rotation.set(u.armLrx,u.armLry,u.armLrz),n.armR.rotation.set(u.armRrx,u.armRry,u.armRrz),n.swordGroup.rotation.set(u.swordRx,u.swordRy,u.swordRz),n.head.rotation.y=-u.twist*.18+Math.sin(i*.9)*.03,n.head.rotation.x=-u.lean*.3+Math.sin(i*1.3)*.015,n.plume.rotation.x=Math.sin(i*2.2)*.045+s*.1-u.lean*.18+Math.sin(n.walkPhase*2)*.03*s,n.plume.rotation.z=Math.sin(i*1.5+.6)*.03;const J=n.capeGeo.attributes.position,K=n.capeBase,N=1+Math.sin(i*.7)*.25;for(let At=0;At<J.count;At++){const X=K[At*3],et=K[At*3+1],dt=f(-et/1.62),Pt=Math.sin(i*4.2-dt*4.4+X*2.8)*.085*dt*N,bt=Math.sin(i*2.6-dt*6+X*1.3)*.04*dt;J.setZ(At,-.02-dt*.12+Pt+bt-P*dt*dt*.55),J.setX(At,X*(1+dt*.1)+Math.sin(i*2.1-dt*3.2)*.03*dt)}J.needsUpdate=!0,n.capeGeo.computeVertexNormals();const F=n.form;F.color.lerp(F.targetColor,1-Math.exp(-7*t)),F.hairColor.lerp(F.targetHair,1-Math.exp(-7*t)),F.auraLevel=Ce(F.auraLevel,F.targetAura,4.6,t);const W=.5+.5*Math.sin(i*5.4),_t=F.auraLevel*(.66+W*.24)+F.charge*(F.stage===0?.16:.07);F.auraShown=Ce(F.auraShown,_t,5.2,t);const St=Math.max(0,F.auraShown),xt=F.stage;n.hairMat.color.copy(F.hairColor),n.hairMat.emissive.copy(F.hairColor),n.hairMat.emissiveIntensity=1.15+xt*.28+Math.sin(i*6.2)*.16;for(let At=0;At<n.hairSpikes.length;At++){const X=n.hairSpikes[At],et=1+xt*.045;X.scale.set(et,1+xt*.1+Math.sin(i*(5.2+At*.4)+At*1.7)*.085,et)}n.hairGroup.rotation.x=Math.sin(i*2.4)*.025-u.lean*.15;const Jt=r?1:0;vu.copy(F.color).lerp(b_,.16+.03*xt),n.bladeMat.emissive.copy(vu),n.bladeMat.emissiveIntensity=.45+xt*.24+Math.sin(i*3.1)*.1+Jt*.7,n.swordGlowMat.color.copy(F.color),n.chestGemMat.emissive.copy(F.color),n.chestGemMat.emissiveIntensity=1.4+xt*.2+Math.sin(i*2.7)*.2,n.chestGemGlow.material.color.copy(F.color),n.chestGemGlow.material.opacity=.42+Math.sin(i*2.7)*.12+xt*.09,n.eyeMat.color.copy(F.hairColor),n.ringMat.color.copy(F.color),n.ringInnerMat.color.copy(F.color),n.auraMat.color.copy(F.color),n.auraInnerMat.color.copy(F.color),n.auraCoreMat.color.copy(F.color),n.auraMat.opacity=Math.min(.6,St*(.34+Math.sin(i*5.2)*.07)),n.auraInnerMat.opacity=Math.min(.72,St*(.55+Math.sin(i*6.4+1.2)*.12)),n.auraCoreMat.opacity=Math.min(.42,St*.24),n.auraSprite.material.color.copy(F.color),n.auraSprite.material.opacity=Math.min(.85,St*(.55+Math.sin(i*4.6)*.12));const re=1+xt*.06+Math.sin(i*4.2)*.035*(xt+.4);n.auraGroup.scale.set(re,1+xt*.045+Math.sin(i*3.7)*.025,re),n.auraGroup.rotation.y=i*(.35+xt*.22),n.auraGroup.visible=St>.035,n.auraSprite.visible=St>.035;const fe=xt/4;n.ring.material.opacity=.38+Math.sin(i*3)*.1+(a>0?.25:0)+fe*.18,n.ringInner.material.opacity=.3+fe*.24+Math.sin(i*4.1)*.08,n.ring.rotation.z=i*(.35+fe*.55),n.ringInner.rotation.z=-i*(.55+fe*.7),n.ring.scale.setScalar(1+(a>0?.35:Math.sin(i*3)*.025)+fe*.06),n.groundShadow.scale.setScalar(1-f(u.hop)*.5);for(const At of n.mats){const X=At.userData.rim;X&&(X.uRimColor.value.copy(At.userData.baseRimColor).lerp(F.color,xt?.24+.13*xt:0),X.uRimStrength.value=At.userData.baseRimStrength*(1+xt*.16+St*.2))}if(o>.01)for(const At of n.mats){const X=At.userData.rim;X&&X.uRimColor.value.copy(At.userData.baseRimColor).lerp(S_,f(o*3))}else if(n.wasHurt)for(const At of n.mats){const X=At.userData.rim;X&&X.uRimColor.value.copy(At.userData.baseRimColor).lerp(F.color,xt?.24+.13*xt:0)}n.wasHurt=o>.01}const vu=new Yt,S_=new Yt(16739197),b_=new Yt(2869734);function w_(n){if(!n)return!1;const t=n.t/n.dur;return t>.12&&t<.76}const Ch={grunt:{name:"Gloomling",hp:46,speed:2.65,damage:10,radius:.64,barY:2.95,barWidth:1.05,range:1.75,windup:.5,recover:.55,cooldown:.9,lunge:3,score:100,essence:[1,2],hitSound:"hit"},stalker:{name:"Rift Stalker",hp:32,speed:3.85,damage:9,radius:.54,barY:3.3,barWidth:.95,range:2.35,windup:.36,recover:.5,cooldown:1.15,lunge:7,score:150,essence:[1,2],hitSound:"hit"},brute:{name:"Bulwark",hp:104,speed:1.85,damage:17,radius:.98,barY:3.7,barWidth:1.45,range:2.1,windup:.7,recover:.7,cooldown:1.15,lunge:2.2,score:250,essence:[2,3],hitSound:"hitHeavy"},boss:{name:"The Hollow Regent",hp:680,speed:2.05,damage:22,radius:1.42,barY:0,barWidth:0,range:3.1,windup:.85,recover:.85,cooldown:1,lunge:2.6,score:1500,essence:[8,10],hitSound:"hitHeavy"}},E_={grunt:{cloak:3481951,cloakDeep:2167614,armor:5914518,trim:9070281,mask:15851462,accent:16732058,hair:16739512,scale:new L(1,1,1),blobRadius:.62,auraOpacity:.12,hand:"claws",hairLength:1},stalker:{cloak:2106973,cloakDeep:1316669,armor:3556746,trim:5797068,mask:14275566,accent:16733304,hair:8099327,scale:new L(.8,1.13,.8),blobRadius:.5,auraOpacity:.15,hand:"blades",hairLength:1.32},brute:{cloak:3547214,cloakDeep:1707825,armor:8146575,trim:12618314,mask:15652277,accent:16742989,hair:16757852,scale:new L(1.28,1.23,1.2),blobRadius:.95,auraOpacity:.16,hand:"fists",hairLength:.82},boss:{cloak:2365264,cloakDeep:1051431,armor:8018100,trim:14727274,mask:16115663,accent:16727434,hair:16743360,scale:new L(2.05,2.05,2.05),blobRadius:1.34,auraOpacity:.22,hand:"claws",hairLength:1.18}};function Ts(n,t,e,i={}){const{x:s=.2,y:r=.18,z:a=.02,len:o=.38,radius:c=.075,spread:l=.55,sweep:h=-.18,curve:u=.35}=i,f=new ge;f.position.set(s*e,r,a),f.rotation.set(h,0,-l*e);const d=new G(new on(c,o,6),t);d.position.y=o/2-.03,oe(d,1.09);const g=new ge;g.position.y=o-.06,g.rotation.z=-u*e;const _=o*.8,m=new G(new on(c*.62,_,6),t);return m.position.y=_/2-.02,oe(m,1.1),g.add(m),f.add(d,g),n.add(f),f}function T_(n,t,e,i=1){const s=new ge;s.position.set(0,.15,-.04);const r=e==="brute"?[{x:0,y:.2,z:-.05,h:.5,r:.13,rx:-.12,rz:0},{x:-.15,y:.15,z:-.02,h:.42,r:.11,rx:-.2,rz:.44},{x:.15,y:.15,z:-.02,h:.42,r:.11,rx:-.2,rz:-.44},{x:0,y:.12,z:-.2,h:.46,r:.115,rx:-.85,rz:0},{x:-.2,y:.06,z:-.14,h:.36,r:.095,rx:-.62,rz:.72},{x:.2,y:.06,z:-.14,h:.36,r:.095,rx:-.62,rz:-.72}]:e==="stalker"?[{x:0,y:.2,z:-.06,h:.62,r:.085,rx:-.34,rz:0},{x:-.13,y:.17,z:-.04,h:.56,r:.078,rx:-.34,rz:.34},{x:.13,y:.17,z:-.04,h:.56,r:.078,rx:-.34,rz:-.34},{x:-.22,y:.08,z:-.1,h:.46,r:.07,rx:-.72,rz:.7},{x:.22,y:.08,z:-.1,h:.46,r:.07,rx:-.72,rz:-.7},{x:0,y:.1,z:-.2,h:.58,r:.08,rx:-1.02,rz:0},{x:-.12,y:.04,z:-.22,h:.42,r:.065,rx:-1.15,rz:.38},{x:.12,y:.04,z:-.22,h:.42,r:.065,rx:-1.15,rz:-.38}]:e==="boss"?[{x:0,y:.22,z:-.06,h:.66,r:.1,rx:-.18,rz:0},{x:-.14,y:.18,z:-.04,h:.58,r:.09,rx:-.24,rz:.36},{x:.14,y:.18,z:-.04,h:.58,r:.09,rx:-.24,rz:-.36},{x:-.23,y:.09,z:-.1,h:.5,r:.082,rx:-.62,rz:.74},{x:.23,y:.09,z:-.1,h:.5,r:.082,rx:-.62,rz:-.74},{x:0,y:.12,z:-.22,h:.62,r:.09,rx:-.98,rz:0},{x:-.13,y:.05,z:-.22,h:.46,r:.075,rx:-1.1,rz:.4},{x:.13,y:.05,z:-.22,h:.46,r:.075,rx:-1.1,rz:-.4}]:[{x:0,y:.2,z:-.05,h:.55,r:.095,rx:-.16,rz:0},{x:-.14,y:.17,z:-.03,h:.46,r:.084,rx:-.2,rz:.4},{x:.14,y:.17,z:-.03,h:.46,r:.084,rx:-.2,rz:-.4},{x:-.22,y:.08,z:-.1,h:.4,r:.076,rx:-.58,rz:.78},{x:.22,y:.08,z:-.1,h:.4,r:.076,rx:-.58,rz:-.78},{x:0,y:.12,z:-.22,h:.48,r:.08,rx:-1,rz:0},{x:-.12,y:.05,z:-.22,h:.36,r:.068,rx:-1.12,rz:.38},{x:.12,y:.05,z:-.22,h:.36,r:.068,rx:-1.12,rz:-.38}],a=[];for(const o of r){const c=o.h*i,l=new on(o.r,c,5);l.translate(0,c/2,0);const h=new G(l,t);h.position.set(o.x,o.y,o.z),h.rotation.set(o.rx,0,o.rz),h.castShadow=!1,h.receiveShadow=!1,s.add(h),a.push(h)}return n.add(s),{group:s,spikes:a}}function _u(n,t,e,i,s){const{giMat:r,giDeepMat:a,armorMat:o,boneMat:c,trimMat:l,accentMat:h,goldMat:u}=i,f=new ge,d=s==="brute"?.49:.44;f.position.set(d*t,1.6,.02);const g=new G(new Pe(s==="brute"||s==="boss"?.22:.17,12,8,0,Math.PI*2,0,Math.PI*.62),s==="brute"||s==="boss"?o:l);g.scale.set(s==="brute"?1.25:1.05,.78,1.1),g.position.y=.04,g.rotation.z=-.25*t,oe(g,1.07),f.add(g);const _=new G(new Vn(s==="brute"?.145:.11,.22,4,8),r);_.position.y=-.2,oe(_,1.07),f.add(_);const m=new G(new Pe(s==="brute"?.15:.115,10,8),o);m.position.set(0,-.38,.015),oe(m,1.06),f.add(m);const p=new G(new Vn(s==="brute"?.14:.1,.22,4,8),a);p.position.y=-.54,oe(p,1.07),f.add(p);const b=new G(new we(s==="brute"?.155:.115,s==="brute"?.165:.12,.12,8),s==="boss"||s==="brute"?u:l);b.position.y=-.5,f.add(b);const M=s==="brute"?.185:s==="boss"?.145:.125,v=new G(new Pe(M,10,8),c);if(v.position.set(0,-.72,.06),v.scale.set(1,.95,1.08),oe(v,1.07),f.add(v),e.hand==="blades")for(let T=0;T<2;T++){const E=new G(new on(.055,.78,4),h);E.position.set((T-.5)*.11,-.62,.43-T*.12),E.rotation.x=Math.PI/2-.32+T*.2,E.rotation.z=.1*t,E.scale.set(.72,1,.5),oe(E,1.08),f.add(E)}else if(e.hand==="fists")for(let T=-1;T<=1;T++){const E=new G(new on(.065,.2,5),c);E.position.set(T*.11,-.72,.23),E.rotation.x=Math.PI/2,f.add(E)}else{const T=s==="boss"?.3:.22;for(let E=-1;E<=1;E++){const R=new G(new on(s==="boss"?.045:.038,T,5),c);R.position.set(E*.075,-.8,.15),R.rotation.x=.95+Math.abs(E)*.15,R.rotation.z=-E*.2,oe(R,1.08),f.add(R)}}if(s==="boss")for(let T=0;T<2;T++){const E=new G(new on(.07,.38,5),l);E.position.set((.16+T*.1)*t,.2+T*.06,-.05),E.rotation.z=-(.45+T*.28)*t,oe(E,1.08),f.add(E)}return n.add(f),f}function A_(n,t){const{goldMat:e}=t,i=new ge;i.position.set(.04,-.68,.08),i.rotation.set(.1,0,-.1);const s=te(2759503,{rim:16727434,rimStrength:.55,ramp:ne.three,flatShading:!0}),r=new G(new we(.05,.065,2.7,6),s);r.position.y=.78,oe(r,1.08);const a=new G(new we(.075,.075,.5,6),e);a.position.y=.08;const o=new G(new on(.11,.32,5),e);o.position.y=-.72,o.rotation.x=Math.PI;const c=new G(new Pe(.15,10,8),e);c.position.y=2.12,c.scale.set(1,1.2,1),oe(c,1.08);const l=new Oa;l.moveTo(.02,2.08),l.quadraticCurveTo(.36,2.32,.8,2.12),l.quadraticCurveTo(1.16,1.92,1.32,1.38),l.quadraticCurveTo(1.06,1.8,.74,1.9),l.quadraticCurveTo(.42,2.02,.1,1.86),l.closePath();const h=new Dr(l,{depth:.11,bevelEnabled:!0,bevelThickness:.035,bevelSize:.03,bevelSegments:1,steps:1});h.translate(0,0,-.055);const u=te(16742837,{emissive:16723846,emissiveIntensity:1.05,rim:16777215,rimStrength:.9,rimPower:1.8,ramp:ne.vivid}),f=new G(h,u);oe(f,1.035);const d=cn(16727434,1.5,.5);return d.position.set(.78,1.94,0),i.add(r,a,o,c,f,d),n.add(i),{scythe:i,bladeMat:u,bladeGlow:d,poleMat:s}}function R_(n,t="#ff4f9a"){const e=document.createElement("canvas");e.width=160,e.height=26;const i=new lh(e);i.colorSpace=Mn,i.minFilter=Gn,i.magFilter=Gn;const s=new Hc({map:i,transparent:!0,depthTest:!1,depthWrite:!1,toneMapped:!1}),r=new oh(s);return r.scale.set(n,n*.155,1),r.renderOrder=50,r.visible=!1,{sprite:r,canvas:e,ctx:e.getContext("2d"),tex:i,width:n,accentCss:t,ratio:1}}function xu(n,t,e,i,s,r){n.beginPath(),n.moveTo(t+r,e),n.lineTo(t+i-r,e),n.quadraticCurveTo(t+i,e,t+i,e+r),n.lineTo(t+i,e+s-r),n.quadraticCurveTo(t+i,e+s,t+i-r,e+s),n.lineTo(t+r,e+s),n.quadraticCurveTo(t,e+s,t,e+s-r),n.lineTo(t,e+r),n.quadraticCurveTo(t,e,t+r,e),n.closePath()}function Ph(n,t,e=!1){const i=n.bar;if(!i)return;i.ratio=Qt.clamp(t,0,1);const{ctx:s,canvas:r}=i,a=r.width,o=r.height;if(s.clearRect(0,0,a,o),xu(s,2,6,a-4,o-12,7),s.fillStyle="rgba(15, 9, 30, 0.86)",s.fill(),s.lineWidth=2.5,s.strokeStyle="rgba(255, 236, 198, 0.9)",s.stroke(),i.ratio>0){const c=Math.max(4,(a-12)*i.ratio);xu(s,6,10,c,o-20,4);const l=s.createLinearGradient(0,0,a,0);l.addColorStop(0,"#ff3d8a"),l.addColorStop(1,"#ffa25a"),s.fillStyle=l,s.fill(),s.fillStyle="rgba(255,255,255,0.3)",s.fillRect(9,11,Math.max(0,c-6),2.5)}i.tex.needsUpdate=!0,i.sprite.visible=e||i.ratio<.999}function C_(n){const t=Ch[n],e=E_[n],i=new ge,s=new ge;i.add(s),s.scale.copy(e.scale);const r=[],a=O=>(r.push(O),O),o=a(te(e.cloak,{rim:e.accent,rimStrength:n==="boss"?.7:.55,rimPower:2,ramp:ne.three,flatShading:!0,side:qe})),c=a(te(e.cloakDeep,{rim:e.accent,rimStrength:.42,rimPower:2.1,ramp:ne.soft,flatShading:!0,side:qe})),l=a(te(e.armor,{rim:e.accent,rimStrength:.6,rimPower:2,ramp:ne.three,flatShading:!0})),h=a(te(e.trim,{rim:e.accent,rimStrength:.55,ramp:ne.three,flatShading:!0})),u=a(te(e.mask,{rim:16762024,rimStrength:.5,ramp:ne.three})),f=a(te(e.accent,{emissive:e.accent,emissiveIntensity:.6,rim:16770034,rimStrength:.7,ramp:ne.vivid})),d=a(te(16761434,{rim:16773312,rimStrength:.6,ramp:ne.vivid})),g=a(te(e.hair,{emissive:e.hair,emissiveIntensity:1.15,rim:16777215,rimStrength:.8,rimPower:1.8,ramp:ne.vivid})),_=dr(e.accent,{toneMapped:!1}),m=dr(e.accent,{toneMapped:!1}),p=dr(16770030,{toneMapped:!1}),b={giMat:o,giDeepMat:c,armorMat:l,trimMat:h,boneMat:u,accentMat:f,goldMat:d},M=O=>{const Q=new ge;Q.position.set(.19*O,.86,0);const Y=n==="brute"?.16:n==="stalker"?.115:.135,Rt=new G(new Vn(Y,.3,4,8),o);Rt.position.y=-.2,oe(Rt,1.07);const ct=n==="brute"?.14:n==="stalker"?.095:.115,It=new G(new Vn(ct,.3,4,8),c);It.position.set(0,-.56,.015),oe(It,1.07);const Nt=new G(new Pe(ct*1.2,10,8),l);Nt.position.set(0,-.4,.05),Nt.scale.set(1,.9,1.05),oe(Nt,1.06);const lt=new G(new Pe(.15,10,8),h);lt.position.set(0,-.79,.075),lt.scale.set(1,.6,1.5),oe(lt,1.07);const Et=new G(new Be(ct*1.12,.035,6,14),h);return Et.rotation.x=Math.PI/2,Et.position.set(0,-.68,.015),Q.add(Rt,Nt,It,Et,lt),s.add(Q),Q},v=M(-1),T=M(1),E=new ge;E.position.y=.98,s.add(E);const R=n==="boss"?.56:n==="brute"?.46:.4,C=new G(new we(.31,n==="brute"||n==="boss"?.52:.45,R,12,1,!0),c);C.position.y=.02,oe(C,1.05),E.add(C);const S=new G(new Be(.325,.06,7,20),n==="boss"||n==="brute"?d:h);S.rotation.x=Math.PI/2,S.position.y=.08,E.add(S);const y=n==="brute"?.4:n==="boss"?.36:n==="stalker"?.29:.33,P=new G(new Vn(y,.4,6,12),o);P.position.y=.38,P.scale.set(1,1,.82),oe(P,1.045),E.add(P);const U=new G(new Pe(y*1.02,14,9,0,Math.PI*2,0,Math.PI*.78),n==="boss"||n==="brute"||n==="stalker"?l:h);U.position.set(0,.46,.1),U.scale.set(1.04,.8,.68),oe(U,1.05),E.add(U);const V=new G(new Be(y*.72,.045,6,18),n==="boss"?d:h);V.rotation.x=Math.PI/2,V.position.y=.68,E.add(V);const J=new G(new tn(.105,0),_);J.scale.set(.82,1.3,.5),J.position.set(0,.46,y*.84+.06),E.add(J);const K=cn(e.accent,n==="boss"?1.25:.68,.6);if(K.position.copy(J.position),E.add(K),n==="brute"){const O=new G(new we(.37,.55,.3,10,1,!0),l);O.position.y=.65,oe(O,1.045),E.add(O)}else if(n==="boss"){const O=new G(new we(.38,.66,.32,12,1,!0),l);O.position.y=.66,oe(O,1.045),E.add(O);const Q=new G(new Be(.29,.05,6,18,Math.PI),d);Q.rotation.set(Math.PI/2-.25,0,Math.PI),Q.position.set(0,.66,.2),E.add(Q)}const N=new ge;N.position.y=1.98,s.add(N);const F=new G(new Pe(.305,14,10),c);F.position.set(0,.03,-.055),F.scale.set(1.04,1.08,1),oe(F,1.055),N.add(F);const W=new G(new Pe(.24,14,10),u);W.position.set(0,0,.13),W.scale.set(.9*(n==="brute"?1.08:1),1.06,.55),oe(W,1.06),N.add(W);const _t=new G(new tn(.056,0),f);_t.scale.set(.82,1.28,.38),_t.position.set(0,.135,.275),N.add(_t);const St=new G(new on(.026,.15,4),u);St.position.set(0,-.01,.3),St.rotation.x=.25,N.add(St);const xt=n==="boss"?[[-.085,.035,.272,1.45,.52,.36,.26],[.085,.035,.272,1.45,.52,.36,-.26],[-.135,.095,.25,.68,.34,.28,.38],[.135,.095,.25,.68,.34,.28,-.38]]:n==="stalker"?[[-.076,.02,.278,1.32,.48,.34,.22],[.076,.02,.278,1.32,.48,.34,-.22],[0,.095,.265,.5,.76,.3,0]]:[[-.08,.025,.278,1.45,.52,.34,.22],[.08,.025,.278,1.45,.52,.34,-.22]],Jt=new Pe(.05,8,6);for(const[O,Q,Y,Rt,ct,It,Nt]of xt){const lt=new G(Jt,m);lt.position.set(O,Q,Y),lt.scale.set(Rt,ct,It),lt.rotation.z=Nt,N.add(lt);const Et=new G(new Pe(.018,6,4),p);Et.position.set(O,Q,Y+.016),Et.scale.set(1.2,.9,.4),N.add(Et)}const re=cn(e.accent,n==="boss"?1.9:.8,.45);if(re.position.set(0,.03,.32),N.add(re),n==="grunt")for(const O of[-1,1])Ts(N,h,O,{x:.2,y:.18,z:-.01,len:.32,radius:.07,spread:.55,sweep:-.18,curve:.32});else if(n==="stalker")for(const O of[-1,1])Ts(N,c,O,{x:.19,y:.15,z:-.03,len:.5,radius:.065,spread:.68,sweep:-.32,curve:.58});else if(n==="brute")for(const O of[-1,1])Ts(N,h,O,{x:.23,y:.14,z:-.01,len:.44,radius:.11,spread:.92,sweep:-.1,curve:.68}),Ts(N,l,O,{x:.29,y:.02,z:-.04,len:.26,radius:.06,spread:1.1,sweep:.2,curve:.3});else if(n==="boss"){for(const Q of[-1,1])Ts(N,d,Q,{x:.24,y:.16,z:-.02,len:.62,radius:.085,spread:.62,sweep:-.18,curve:.62}),Ts(N,h,Q,{x:.29,y:.02,z:-.05,len:.38,radius:.058,spread:.98,sweep:.1,curve:.42});const O=new G(new Be(.3,.055,7,20),d);O.rotation.x=Math.PI/2-.14,O.position.set(0,.2,0),oe(O,1.07),N.add(O);for(let Q=0;Q<5;Q++){const Y=Q/5*Math.PI*2,Rt=new G(new on(.06,.26+Q%2*.1,5),d);if(Rt.position.set(Math.cos(Y)*.29,.34+Q%2*.04,Math.sin(Y)*.29),Rt.rotation.z=-Math.cos(Y)*.18,Rt.rotation.x=Math.sin(Y)*.18,oe(Rt,1.08),N.add(Rt),Q%2===0){const ct=new G(new tn(.05,0),f);ct.position.set(Math.cos(Y)*.31,.3,Math.sin(Y)*.31+.04),N.add(ct)}}}const fe=T_(N,g,n,e.hairLength),At=_u(s,-1,e,b,n),X=_u(s,1,e,b,n);At.rotation.set(.14,0,.26),X.rotation.set(.14,0,-.26);let et=null,dt=null,Pt=null,bt=null;const le=[];if(n==="boss"){({scythe:et,bladeMat:dt,bladeGlow:Pt}=A_(X,b)),bt=new ge,bt.position.y=1.32;for(let O=0;O<3;O++){const Q=new G(new tn(.14,0),f);Q.scale.set(.7,1.55,.7);const Y=O/3*Math.PI*2;Q.position.set(Math.cos(Y)*1.05,Math.sin(Y*2)*.15,Math.sin(Y)*1.05),oe(Q,1.1),bt.add(Q),le.push(Q);const Rt=cn(e.accent,.8,.42);Rt.position.copy(Q.position),bt.add(Rt)}s.add(bt)}const Te=e.accent,I=new un({color:Te,transparent:!0,opacity:e.auraOpacity,blending:Dn,depthWrite:!1,side:qe,toneMapped:!1}),ot=I.clone(),rt=new we(.26,.95,3.05,12,1,!0);rt.translate(0,1.52,0);const nt=new G(rt,I),st=new we(.18,.6,2.45,10,1,!0);st.translate(0,1.24,0);const yt=new G(st,ot);nt.renderOrder=3,yt.renderOrder=3,nt.userData.noShadow=!0,yt.userData.noShadow=!0,ot.opacity=e.auraOpacity*1.7;const ft=new ge;ft.add(nt,yt),s.add(ft);const wt=new un({color:656920,transparent:!0,opacity:n==="boss"?.46:.4,depthWrite:!1}),jt=new G(new Fa(e.blobRadius,26),wt);jt.rotation.x=-Math.PI/2,jt.position.y=.026,jt.renderOrder=1,jt.userData.noShadow=!0,i.add(jt);let Ot=null,A=null;n==="boss"&&(A=new un({color:e.accent,transparent:!0,opacity:.34,blending:Dn,depthWrite:!1,side:qe,toneMapped:!1}),Ot=new G(new Mi(1.18,1.34,64),A),Ot.rotation.x=-Math.PI/2,Ot.position.y=.055,Ot.renderOrder=3,Ot.userData.noShadow=!0,i.add(Ot)),Rh(i,!0,!1);for(const O of[nt,yt,jt,Ot])O&&(O.castShadow=!1,O.receiveShadow=!1);for(const O of fe.spikes)O.castShadow=!1,O.receiveShadow=!1;for(const O of le)O.castShadow=!1,O.receiveShadow=!1;let x=null;n!=="boss"&&(x=R_(t.barWidth),x.sprite.position.y=t.barY,i.add(x.sprite));const z=e.scale.clone();return{group:i,visual:s,type:n,cfg:t,style:e,mats:r,parts:{torso:E,head:N,hairGroup:fe.group,hairSpikes:fe.spikes,hairMat:g,armL:At,armR:X,legL:v,legR:T,core:J,coreGlow:K,faceGlow:re,scythe:et,bladeMat:dt,bladeGlow:Pt,orbit:bt,shards:le,aura:nt,auraInner:yt,auraGroup:ft,auraMat:I,auraInnerMat:ot,auraRing:Ot,auraRingMat:A,blob:jt,accentMat:f,eyeMat:m},bar:x,baseScale:z,scaleRing:1,time:Math.random()*10,walkPhase:Math.random()*Math.PI*2,auraBase:e.auraOpacity,auraBoost:1,auraColor:new Yt(e.accent),anim:{armLx:.14,armRx:.14,armLz:.26,armRz:-.26,legL:0,legR:0,lean:0,twist:0}}}function yu(n,t,e,i){const{attack:s=-1,hit:r=0,dead:a=0,spawn:o=1,moving:c=0,idle:l=1}=i||{},h=n.type,u=n.anim,f=n.parts,d=h==="boss";let g=.14+Math.sin(e*1.6+n.time)*.07,_=.14+Math.sin(e*1.6+n.time+.8)*.07,m=h==="brute"?.34:.26,p=h==="brute"?-.34:-.26,b=0,M=0,v=0,T=0,E=0,R=0;if(c>.1&&l>.1&&s<0){n.walkPhase+=t*(d?5.6:h==="stalker"?11:8.4);const N=Math.sin(n.walkPhase),F=Math.cos(n.walkPhase),W=Math.min(1,c);T=N*.7*W,E=-N*.7*W,g=.1-N*.5*W,_=.1+N*.5*W,b=.14*W,R=Math.abs(F)*.05*W}else d||(n.walkPhase+=t*1.4);if(s>=0)if(s<.35){const N=s/.35;g=Qt.lerp(.14,1.1,N),_=Qt.lerp(.14,1.1,N),m=Qt.lerp(.26,.98,N),p=Qt.lerp(-.26,-.98,N),b=-.24*N,M=-.12*N,v=-.15*N,T=.18*N,E=-.18*N,d&&(_=Qt.lerp(.14,2.05,N),p=Qt.lerp(-.26,-.5,N))}else if(s<.62){const N=(s-.35)/.27,F=1-Math.pow(1-N,2.4);g=Qt.lerp(1.1,-1.35,F),_=Qt.lerp(1.1,-1.35,F),m=Qt.lerp(.98,.24,F),p=Qt.lerp(-.98,-.24,F),b=Qt.lerp(-.24,.36,F),v=Qt.lerp(-.15,.24,F),M=.2*F,T=-.3*F,E=.34*F,d&&(_=Qt.lerp(2.05,-1.15,F),p=Qt.lerp(-.5,.22,F),M=.42*F)}else{const N=Qt.clamp((s-.62)/.38,0,1),F=1-Math.pow(1-N,2);g=Qt.lerp(-1.35,.14,F),_=Qt.lerp(-1.35,.14,F),m=Qt.lerp(.24,.26,F),p=Qt.lerp(-.24,-.26,F),b=Qt.lerp(.36,0,F),v=Qt.lerp(.24,0,F),M=.2*(1-F),T=-.3*(1-F),E=.34*(1-F),d&&(_=Qt.lerp(-1.15,.14,F),p=Qt.lerp(.22,-.26,F),M=.42*(1-F))}r>0&&(b-=.3*r,M+=.16*r*Math.sin(e*40));const C=r>.05?26:s>=0?20:10;u.armLx=Ce(u.armLx,g,C,t),u.armRx=Ce(u.armRx,_,C,t),u.armLz=Ce(u.armLz,m,C,t),u.armRz=Ce(u.armRz,p,C,t),u.legL=Ce(u.legL,T,C,t),u.legR=Ce(u.legR,E,C,t),u.lean=Ce(u.lean,b,C,t),u.twist=Ce(u.twist,M,C,t),f.armL.rotation.set(u.armLx,0,u.armLz),f.armR.rotation.set(u.armRx,0,u.armRz),f.legL.rotation.x=u.legL,f.legR.rotation.x=u.legR;const S=d?.12:0,y=Math.sin(e*(d?1.6:2)+n.time)*(d?.06:.018)*l;n.visual.position.set(0,S+y+R+v*.3,v*.9),n.visual.rotation.x=u.lean,n.visual.rotation.y=u.twist,n.visual.rotation.z=Math.sin(e*1.3+n.time)*.022+Math.sin(n.walkPhase)*.018*c,f.torso.rotation.y=Math.sin(n.walkPhase)*.08*c-u.twist*.15,f.torso.rotation.x=d?.02+Math.sin(e*1.4+n.time)*.02:0,f.head.rotation.y=-u.twist*.25+Math.sin(e*.9+n.time)*.06,f.head.rotation.x=-u.lean*.25;let P=1;if(o<1){const N=Qt.clamp(o,.001,1);P=.2+.8*(1-Math.pow(1-N,3))}if(a>0){const N=Qt.clamp(a,0,1);P*=Math.max(.001,1-N*N),n.visual.rotation.x+=N*1.05,n.visual.position.y+=N*.18}n.visual.scale.copy(n.baseScale).multiplyScalar(P);const U=.72+Math.sin(e*4+n.time)*.28;f.coreGlow.material.opacity=.38+U*.28,f.faceGlow.material.opacity=.3+U*.22,f.core.rotation.y=e*1.6,f.core.scale.y=1.3+Math.sin(e*3.1+n.time)*.14,f.blob&&f.blob.scale.setScalar(Math.max(.05,P)),f.hairMat.emissiveIntensity=1.05+Math.sin(e*5.6+n.time)*.22+(s>=0?.35:0);for(let N=0;N<f.hairSpikes.length;N++){const F=f.hairSpikes[N];F.scale.y=1+Math.sin(e*(5.2+N*.37)+n.time+N*1.4)*.09+(s>=0?.08:0)}f.hairGroup.rotation.x=Math.sin(e*2.2+n.time)*.03-u.lean*.12;const V=s>=0?.08:0,J=n.auraBase*n.auraBoost;f.auraMat.opacity=Math.min(.6,J*(.82+Math.sin(e*4.4+n.time)*.22)+V),f.auraInnerMat.opacity=Math.min(.72,J*1.55*(.82+Math.sin(e*5.1+n.time+1)*.22)+V);const K=1+Math.sin(e*3.8+n.time)*.045+(s>=.35&&s<.62?.12:0);if(f.auraGroup.scale.set(K,1+Math.sin(e*3.2+n.time)*.03,K),f.auraGroup.rotation.y=e*.45+n.time,f.orbit&&(f.orbit.rotation.y=e*1.15+n.time,f.orbit.rotation.x=Math.sin(e*.7)*.22,f.orbit.position.y=1.32+Math.sin(e*1.7)*.1),f.auraRing){f.auraRing.rotation.z=e*.3,f.auraRingMat.opacity=.24+Math.sin(e*2.2)*.08+(s>=0?.12:0);const N=(1+Math.sin(e*2.2)*.05+(s>=.35&&s<.62?.1:0))*n.scaleRing;f.auraRing.scale.set(N,N,1)}if(r>.01)for(const N of n.mats){const F=N.userData.rim;F&&(N.userData._origRim||(N.userData._origRim=N.userData.baseRimColor.clone()),F.uRimColor.value.copy(N.userData.baseRimColor).lerp(P_,Math.min(1,r*1.4)))}else if(n._flashing)for(const N of n.mats){const F=N.userData.rim;F&&F.uRimColor.value.copy(N.userData.baseRimColor)}n._flashing=r>.01}const P_=new Yt(16777215);function Lh(n){for(const t of n.mats)t.dispose?.();n.parts.auraMat.dispose?.(),n.parts.auraInnerMat.dispose?.(),n.parts.auraRingMat?.dispose?.(),n.parts.blob.material.dispose?.(),n.bar&&(n.bar.tex.dispose(),n.bar.sprite.material.dispose()),n.group.traverse(t=>{if(t.isMesh&&t.material&&!n.mats.includes(t.material)&&t.material.dispose){if(t.material.isMeshBasicMaterial&&t.material.color&&t.material.color.getHex()===1313829||t.isSprite)return;t.material.dispose?.()}})}const L_=`
  attribute float aSize;
  attribute vec4 aColor;
  uniform float uPixelRatio;
  varying vec4 vColor;
  void main() {
    vColor = aColor;
    vec4 mv = modelViewMatrix * vec4(position, 1.0);
    gl_PointSize = aSize * uPixelRatio * (270.0 / max(1.0, -mv.z));
    gl_Position = projectionMatrix * mv;
  }
`,I_=`
  varying vec4 vColor;
  void main() {
    vec2 c = gl_PointCoord - 0.5;
    float d = length(c);
    float soft = smoothstep(0.5, 0.06, d);
    float core = smoothstep(0.26, 0.0, d);
    float a = vColor.a * soft;
    if (a < 0.004) discard;
    gl_FragColor = vec4(vColor.rgb + core * 0.25, a);
    #include <tonemapping_fragment>
    #include <colorspace_fragment>
  }
`;class Mu{constructor(t,e,i){this.max=e,this.particles=[];const s=new sn;this.pos=new Float32Array(e*3),this.col=new Float32Array(e*4),this.size=new Float32Array(e),s.setAttribute("position",new wn(this.pos,3)),s.setAttribute("aColor",new wn(this.col,4)),s.setAttribute("aSize",new wn(this.size,1)),s.setDrawRange(0,0),this.material=new jn({vertexShader:L_,fragmentShader:I_,uniforms:{uPixelRatio:{value:1}},transparent:!0,depthWrite:!1,blending:i,toneMapped:!1}),this.points=new Fd(s,this.material),this.points.frustumCulled=!1,this.points.renderOrder=12,t.add(this.points),this.geo=s}spawn(t){this.particles.length>=this.max&&this.particles.shift(),this.particles.push(t)}update(t){const e=this.particles;let i=0;for(let s=0;s<e.length;s++){const r=e[s];if(r.life-=t,r.life<=0)continue;const a=1-r.life/r.maxLife,o=Math.exp(-r.drag*t);r.vx*=o,r.vy=r.vy*o+r.gravity*t,r.vz*=o,r.x+=r.vx*t+(r.orbit?Math.cos(r.phase+r.life*7)*r.orbit*t:0),r.y+=r.vy*t,r.z+=r.vz*t+(r.orbit?Math.sin(r.phase+r.life*7)*r.orbit*t:0),r.floor!==void 0&&r.y<r.floor&&(r.y=r.floor,r.vy*=-.36),e[i]=r;const c=i*3,l=i*4;this.pos[c]=r.x,this.pos[c+1]=r.y,this.pos[c+2]=r.z;const h=r.r0+(r.r1-r.r0)*a,u=r.g0+(r.g1-r.g0)*a,f=r.b0+(r.b1-r.b0)*a;this.col[l]=h,this.col[l+1]=u,this.col[l+2]=f;const d=r.fadeIn>0?Math.min(1,a/r.fadeIn):1;this.col[l+3]=r.a0*(1-a)*(r.aCurve==="in"?1-a:1)*d,this.size[i]=r.s0+(r.s1-r.s0)*a,i++}e.length=i,this.geo.setDrawRange(0,i),this.geo.attributes.position.needsUpdate=!0,this.geo.attributes.aColor.needsUpdate=!0,this.geo.attributes.aSize.needsUpdate=!0}}const Pi=new Yt,Tn=new Yt;class D_{constructor(t){this.scene=t,this.sparks=new Mu(t,520,Dn),this.smoke=new Mu(t,180,ji),this.rings=[],this.slashes=[],this.ringPool=[],this.group=new ge,t.add(this.group)}setPixelRatio(t){this.sparks.material.uniforms.uPixelRatio.value=t,this.smoke.material.uniforms.uPixelRatio.value=t}sparkBurst(t,e={}){const{count:i=12,color:s=8255999,color2:r=s,speed:a=5,speedVar:o=.6,size:c=.34,sizeVar:l=.5,life:h=.5,lifeVar:u=.4,gravity:f=-9,drag:d=2.2,up:g=.6,radius:_=.15,dir:m=null,spread:p=1,floor:b=.04,fadeIn:M=.08}=e;Pi.set(s),Tn.set(r);for(let v=0;v<i;v++){let T,E,R;if(m)T=m.x+(Math.random()-.5)*p*2,E=m.y+(Math.random()-.5)*p*2+g*.35,R=m.z+(Math.random()-.5)*p*2;else{const U=Math.random()*Math.PI*2,V=(Math.random()-.25)*p;T=Math.cos(U)*(1-Math.abs(V)*.4),E=g+V,R=Math.sin(U)*(1-Math.abs(V)*.4)}const C=Math.hypot(T,E,R)||1,S=a*(1-o*Math.random()),y=h*(1-u*Math.random()),P=.15+Math.random()*.85;this.sparks.spawn({x:t.x+(Math.random()-.5)*_*2,y:t.y+(Math.random()-.5)*_*2,z:t.z+(Math.random()-.5)*_*2,vx:T/C*S,vy:E/C*S,vz:R/C*S,gravity:f,drag:d,life:y,maxLife:y,s0:c*(1+Math.random()*l),s1:c*.15,r0:Qt.lerp(Pi.r,Tn.r,P),g0:Qt.lerp(Pi.g,Tn.g,P),b0:Qt.lerp(Pi.b,Tn.b,P),r1:Tn.r*.7,g1:Tn.g*.7,b1:Tn.b*.7,a0:1,fadeIn:M,floor:b})}}puff(t,e={}){const{count:i=6,color:s=13154511,color2:r=9406122,speed:a=1.6,size:o=1,life:c=.7,up:l=.5,radius:h=.25,gravity:u=.35,drag:f=2.8,alpha:d=.34,spread:g=1,dir:_=null}=e;Pi.set(s),Tn.set(r);for(let m=0;m<i;m++){const p=Math.random()*Math.PI*2,b=_?_.x+(Math.random()-.5)*1.2*g:Math.cos(p)*g,M=_?_.z+(Math.random()-.5)*1.2*g:Math.sin(p)*g,v=a*(.5+Math.random()*.6),T=c*(.7+Math.random()*.6),E=Math.random();this.smoke.spawn({x:t.x+(Math.random()-.5)*h*2,y:t.y+Math.random()*.2,z:t.z+(Math.random()-.5)*h*2,vx:b*v,vy:l*(.5+Math.random())*a*.6,vz:M*v,gravity:u,drag:f,life:T,maxLife:T,s0:o*(.5+Math.random()*.35),s1:o*(1.25+Math.random()*.55),r0:Qt.lerp(Pi.r,Tn.r,E),g0:Qt.lerp(Pi.g,Tn.g,E),b0:Qt.lerp(Pi.b,Tn.b,E),r1:Tn.r,g1:Tn.g,b1:Tn.b,a0:d,fadeIn:.16})}}ring(t,e={}){const{color:i=16735133,from:s=.25,to:r=2.4,duration:a=.45,opacity:o=.85,height:c=.06,thickness:l=.14,delay:h=0,fadeIn:u=0,ease:f="out",vertical:d=!1}=e;let g=this.ringPool.pop();if(!g){const m=new Mi(.86,1,64),p=new un({color:i,transparent:!0,opacity:o,blending:Dn,depthWrite:!1,side:qe,toneMapped:!1});g=new G(m,p),g.renderOrder=8}g.geometry.dispose(),g.geometry=new Mi(Math.max(.01,1-l),1,64),g.material.color.set(i),g.material.opacity=0,g.position.set(t.x,c,t.z),g.rotation.set(d?Math.PI/2:-Math.PI/2,0,0),g.scale.setScalar(s),g.visible=h<=0,this.group.add(g);const _={mesh:g,age:-h,dur:a,from:s,to:r,opacity:o,fadeIn:u,ease:f};return this.rings.push(_),_}slash(t,e,i=0,s=8255999){const r=i===2,a=r?3.65:i===1?3.3:3.15,o=r?.7:.9,c=r?Math.PI*2:2.55,l=r?-Math.PI:Math.PI/2-c/2,h=new Mi(o,a,r?64:36,2,l,c),u=new jn({uniforms:{uColorA:{value:new Yt(r?16766602:s)},uColorB:{value:new Yt(16777215)},uOpacity:{value:1},uInner:{value:o/a},uStart:{value:l},uLength:{value:c},uArcFade:{value:r?0:1},uProgress:{value:0}},vertexShader:`
        varying vec2 vUv;
        void main() {
          vUv = uv;
          gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
        }
      `,fragmentShader:`
        precision highp float;
        varying vec2 vUv;
        uniform vec3 uColorA;
        uniform vec3 uColorB;
        uniform float uOpacity;
        uniform float uInner;
        uniform float uStart;
        uniform float uLength;
        uniform float uArcFade;
        void main() {
          vec2 p = (vUv - 0.5) * 2.0;
          float r = length(p);
          float ang = atan(p.y, p.x);
          float t = clamp((ang - uStart) / uLength, 0.0, 1.0);
          float band = smoothstep(uInner, uInner + 0.22, r) * (1.0 - smoothstep(0.8, 1.0, r));
          float innerEdge = 1.0 - smoothstep(uInner, uInner + 0.12, r);
          float trail = mix(1.0, smoothstep(0.0, 0.1, t) * (1.0 - smoothstep(0.58, 1.0, t) * 0.82), uArcFade);
          float hot = (1.0 - smoothstep(0.82, 0.99, r)) * smoothstep(0.72, 0.97, r);
          float a = band * trail * uOpacity;
          a += hot * trail * uOpacity * 1.2;
          a += innerEdge * 0.65 * uOpacity * trail;
          vec3 col = mix(uColorA, uColorB, smoothstep(0.45, 1.0, r)) + hot * 0.8;
          gl_FragColor = vec4(col, clamp(a, 0.0, 1.0));
          #include <tonemapping_fragment>
          #include <colorspace_fragment>
        }
      `,transparent:!0,depthWrite:!1,blending:Dn,side:qe,toneMapped:!1}),f=new G(h,u);f.rotation.x=Math.PI/2,f.position.set(t.x,1.12,t.z),f.renderOrder=9;const d=new ge;d.position.set(0,0,0),d.rotation.y=e,d.add(f),this.group.add(d),this.slashes.push({holder:d,mesh:f,mat:u,age:0,dur:r?.36:.26,dir:i===1?-1:1,spin:r?Math.PI*1.6:1})}impact(t,e=8255999,i=1){this.sparkBurst(t,{count:Math.round(10*i),color:e,color2:16777215,speed:6*i,size:.3,life:.32,gravity:-12,drag:3.4,up:.4,radius:.15}),this.sparkBurst(t,{count:Math.round(4*i),color:16769699,color2:16739693,speed:4*i,size:.24,life:.26,gravity:-16,drag:3,up:.3,radius:.1})}shockwave(t,e={}){const{color:i=16760906,color2:s=16777215,power:r=1,vertical:a=!0}=e,o=r;this.ring(t,{color:i,from:.35,to:4.8*o,duration:.52,thickness:.09,opacity:.95,ease:"out",height:.058}),this.ring(t,{color:s,from:.2,to:3.1*o,duration:.38,thickness:.2,opacity:.85,ease:"out",height:.064}),this.ring(t,{color:i,from:4.5*o,to:.7,duration:.46,thickness:.045,opacity:.62,ease:"in",height:.068}),a&&this.ring(t,{color:s,from:.4,to:3.5*o,duration:.42,thickness:.06,opacity:.72,ease:"out",height:1.15,vertical:!0}),this.sparkBurst({x:t.x,y:1.2,z:t.z},{count:Math.round(26*o),color:i,color2:s,speed:8.5*o,size:.4,life:.7,gravity:-4.5,up:1,radius:.6}),this.sparkBurst({x:t.x,y:.45,z:t.z},{count:Math.round(14*o),color:s,color2:i,speed:5.2*o,size:.3,life:.6,gravity:-1.2,up:.2,radius:.45}),this.puff(t,{count:Math.round(8*o),color:i,color2:s,size:1.3,life:.75,up:.6,radius:.7,alpha:.26,speed:2.2})}update(t){this.sparks.update(t),this.smoke.update(t);for(let e=this.rings.length-1;e>=0;e--){const i=this.rings[e];if(i.age+=t,i.age<0)continue;i.mesh.visible=!0;const s=Math.min(1,i.age/i.dur),r=i.ease==="in"?s*s:1-Math.pow(1-s,2.2);i.mesh.scale.setScalar(i.from+(i.to-i.from)*r);let a=i.opacity*(1-s)*(1-s);i.fadeIn>0&&(a=Math.min(a,i.opacity*Math.min(1,s/i.fadeIn))),i.mesh.material.opacity=a,s>=1&&(i.mesh.visible=!1,this.group.remove(i.mesh),this.ringPool.push(i.mesh),this.rings.splice(e,1))}for(let e=this.slashes.length-1;e>=0;e--){const i=this.slashes[e];i.age+=t;const s=Math.min(1,i.age/i.dur),r=1-Math.pow(1-s,2);i.mat.uniforms.uProgress.value=s,i.mat.uniforms.uOpacity.value=Math.pow(1-s,1.4)*(s<.12?s/.12:1),i.holder.rotation.y+=i.dir*t*i.spin*(1-s*.4)*6.2,i.mesh.scale.setScalar(.78+r*.26),i.mesh.position.y=1.12+Math.sin(s*Math.PI)*.07,s>=1&&(this.group.remove(i.holder),i.mesh.geometry.dispose(),i.mat.dispose(),this.slashes.splice(e,1))}}clear(){this.sparks.particles.length=0,this.smoke.particles.length=0,this.sparks.geo.setDrawRange(0,0),this.smoke.geo.setDrawRange(0,0);for(const t of this.rings)t.mesh.visible=!1,this.group.remove(t.mesh),this.ringPool.push(t.mesh);this.rings.length=0;for(const t of this.slashes)this.group.remove(t.holder),t.mesh.geometry.dispose(),t.mat.dispose();this.slashes.length=0}}const Su=60/100/4,U_=64,N_=[{root:73.42,notes:[146.83,174.61,220,293.66]},{root:58.27,notes:[116.54,146.83,174.61,233.08]},{root:87.31,notes:[174.61,220,261.63,349.23]},{root:65.41,notes:[130.81,164.81,196,261.63]}],bu=[14,17,19,21,22,24,26,24,21,22,19,17,14,12,14,17],wu=[0,1,2,3,2,1,0,2,1,3,2,0,3,2,1,0],F_=[293.66,349.23,440,587.33,698.46,880,1174.66];class O_{constructor(){this.ctx=null,this.mode="none",this.paused=!1,this.muted=!1,this.musicEnabled=!0,this.sfxEnabled=!0,this.musicVol=.65,this.sfxVol=.8,this.intensity=0,this.step=0,this.nextStepTime=0,this.noiseBuffer=null,this.duck=1,this.titleTimer=null}get ready(){return!!this.ctx&&this.ctx.state==="running"}init(){if(this.ctx){this.ctx.state==="suspended"&&this.ctx.resume().catch(()=>{});return}const t=window.AudioContext||window.webkitAudioContext;if(!t)return;try{this.ctx=new t({latencyHint:"interactive"})}catch{this.ctx=new t}const e=this.ctx;this.master=e.createGain(),this.master.gain.value=this.muted?0:1;const i=e.createDynamicsCompressor();i.threshold.value=-14,i.knee.value=20,i.ratio.value=5,i.attack.value=.006,i.release.value=.22,this.master.connect(i),i.connect(e.destination),this.musicBus=e.createGain(),this.musicBus.gain.value=this.musicGainTarget(),this.musicBus.connect(this.master),this.sfxBus=e.createGain(),this.sfxBus.gain.value=this.sfxEnabled?this.sfxVol:0,this.sfxBus.connect(this.master);const s=Math.floor(e.sampleRate*2),r=e.createBuffer(1,s,e.sampleRate),a=r.getChannelData(0);for(let o=0;o<s;o++)a[o]=Math.random()*2-1;this.noiseBuffer=r,this.nextStepTime=e.currentTime+.08,e.state==="suspended"&&e.resume().catch(()=>{})}unlock(){this.init()}musicGainTarget(){return this.musicEnabled&&!this.muted?this.musicVol*.72:0}sfxGainTarget(){return this.sfxEnabled&&!this.muted?this.sfxVol:0}applyGains(){if(!this.ctx)return;const t=this.ctx.currentTime;this.master.gain.cancelScheduledValues(t),this.master.gain.linearRampToValueAtTime(this.muted?0:1,t+.06),this.musicBus.gain.cancelScheduledValues(t),this.musicBus.gain.linearRampToValueAtTime(this.musicGainTarget(),t+.12),this.sfxBus.gain.cancelScheduledValues(t),this.sfxBus.gain.linearRampToValueAtTime(this.sfxGainTarget(),t+.05)}setMuted(t){this.muted=!!t,this.applyGains()}setMusicEnabled(t){this.musicEnabled=!!t,this.applyGains()}setSfxEnabled(t){this.sfxEnabled=!!t,this.applyGains()}setMusicVolume(t){this.musicVol=Math.max(0,Math.min(1,t)),this.applyGains()}setSfxVolume(t){this.sfxVol=Math.max(0,Math.min(1,t)),this.applyGains()}setMode(t){t!==this.mode&&(this.mode=t,this.ctx&&(this.nextStepTime=this.ctx.currentTime+.08,this.step=0,t==="victory"&&this.playVictory(),t==="defeat"&&this.playDefeat()))}setPaused(t){this.paused=!!t}setIntensity(t){this.intensity=Math.max(0,Math.min(1,t))}update(){if(!this.ctx||this.ctx.state!=="running"||this.mode==="none"||this.mode==="victory"||this.mode==="defeat"||this.paused)return;const t=this.ctx.currentTime;this.nextStepTime<t-.35&&(this.nextStepTime=t+.06);let e=0;for(;this.nextStepTime<t+.18&&e++<8;)this.scheduleStep(this.step,this.nextStepTime),this.step=(this.step+1)%U_,this.nextStepTime+=Su}scheduleStep(t,e){const i=Math.floor(t/16)%4,s=t%16,r=N_[i],a=this.mode==="title",o=this.mode==="boss",c=this.intensity;if(s===0&&(this.pad(r.notes.slice(0,3),e,a?1:.72,a?.034:.04,o?520:760),(this.mode!=="title"||i%2===0)&&this.pad([r.notes[3]*2],e+.02,.8,.011,1400,"sine")),a){if(s%2===0){const u=bu[t/2%bu.length],f=146.83*Math.pow(2,u/12);this.bell(f,e,.032,1.1)}(s===0||s===8)&&this.pluck(r.notes[1]*2,e,.032,.8);return}const l=o?[0,2,4,6,8,10,12,14]:[0,3,6,8,11,14],h=s===8||o&&s%4===0;if(l.includes(s)&&this.kick(e,(s===0||h?.58:.38)*(.8+c*.35)),(s===4||s===12)&&this.snare(e,.24+c*.08),s%2===1&&this.hat(e,.055,.035),s%2===0&&this.hat(e,.032,.02),s%2===0){const u=s===6||s===14?2:1;this.bass(r.root*u,e,.115+c*.025,Su*1.7)}if(s%2===0||o&&s%4===1){const u=wu[(Math.floor(t/2)+i*3)%wu.length],f=s===12?4:2;this.pluck(r.notes[u%3]*f,e,.05+c*.018,.34,s%4===0?.09:0)}if(o&&(s===0||s===8)&&(this.brass(r.notes[0],e,.058,.55),this.brass(r.notes[1],e,.038,.5)),(i===1||i===3)&&s%4===0){const u=[0,2,1,3][s/4];this.bell(r.notes[u]*2,e,.035,.7)}s===0&&this.noise({t:e,dur:.7,gain:.07,type:"lowpass",freq:600,q:.7,attack:.05})}env(t,e,i,s,r,a=1e-4,o=.05,c=0){const l=t.gain;l.cancelScheduledValues(e),l.setValueAtTime(1e-4,e),l.linearRampToValueAtTime(s,e+i),c>0?(l.setValueAtTime(s,e+i+c),l.exponentialRampToValueAtTime(Math.max(1e-4,a),e+i+c+r)):l.exponentialRampToValueAtTime(Math.max(1e-4,a),e+i+r),l.linearRampToValueAtTime(1e-4,e+i+c+r+o)}tone(t){if(!this.ctx)return;const{t:e=this.ctx.currentTime,type:i="sine",freq:s=440,freqEnd:r=null,dur:a=.3,gain:o=.1,attack:c=.005,dest:l=this.musicBus,detune:h=0,pan:u=0,filterType:f=null,filterFreq:d=1200,filterEnd:g=null,q:_=.8,hold:m=0,release:p=.04,curve:b="exp"}=t,M=this.ctx,v=M.createOscillator();v.type=i,v.frequency.setValueAtTime(s,e),r&&v.frequency.exponentialRampToValueAtTime(Math.max(1,r),e+c+m+a),h&&(v.detune.value=h);const T=M.createGain();this.env(T,e,c,o,a,1e-4,p,m);let E=v;if(f){const C=M.createBiquadFilter();C.type=f,C.frequency.setValueAtTime(d,e),g&&C.frequency.exponentialRampToValueAtTime(Math.max(20,g),e+c+m+a),C.Q.value=_,v.connect(C),E=C}let R=T;if(u&&M.createStereoPanner){const C=M.createStereoPanner();C.pan.value=u,T.connect(C),R=C}E.connect(T),R.connect(l),v.start(e),v.stop(e+c+m+a+p+.05)}noise({t=this.ctx?.currentTime??0,dur:e=.2,gain:i=.1,type:s="bandpass",freq:r=1e3,freqEnd:a=null,q:o=1,attack:c=.005,dest:l=this.sfxBus,pan:h=0}){if(!this.ctx||!this.noiseBuffer)return;const u=this.ctx,f=u.createBufferSource();f.buffer=this.noiseBuffer;const d=u.createBiquadFilter();d.type=s,d.frequency.setValueAtTime(r,t),a&&d.frequency.exponentialRampToValueAtTime(Math.max(20,a),t+e),d.Q.value=o;const g=u.createGain();if(g.gain.setValueAtTime(1e-4,t),g.gain.linearRampToValueAtTime(i,t+c),g.gain.exponentialRampToValueAtTime(1e-4,t+e),f.connect(d),d.connect(g),h&&u.createStereoPanner){const _=u.createStereoPanner();_.pan.value=h,g.connect(_),_.connect(l)}else g.connect(l);f.start(t,Math.random()*1.5,e+.08)}pad(t,e,i=.8,s=.035,r=760,a="triangle"){if(!this.ctx)return;const o=this.ctx,c=o.createGain(),l=.75,h=1.3;c.gain.setValueAtTime(1e-4,e),c.gain.linearRampToValueAtTime(s,e+l),c.gain.setValueAtTime(s,e+i),c.gain.linearRampToValueAtTime(1e-4,e+i+h);const u=o.createBiquadFilter();u.type="lowpass",u.frequency.setValueAtTime(r*.8,e),u.frequency.linearRampToValueAtTime(r,e+1),u.Q.value=.6,t.forEach((f,d)=>{for(const g of a==="sine"?[0]:[-6,7]){const _=o.createOscillator();_.type=a,_.frequency.value=f,_.detune.value=g+(d-1)*2,_.connect(u),_.start(e),_.stop(e+i+h+.1)}}),u.connect(c),c.connect(this.musicBus)}bell(t,e,i=.04,s=1.1){this.ctx&&(this.tone({t:e,type:"sine",freq:t,dur:s,gain:i,attack:.006,release:.25,dest:this.musicBus,pan:(Math.random()-.5)*.5}),this.tone({t:e,type:"sine",freq:t*2.01,dur:s*.55,gain:i*.32,attack:.004,release:.15,dest:this.musicBus}),this.tone({t:e,type:"triangle",freq:t*3.02,dur:s*.3,gain:i*.13,attack:.004,release:.1,dest:this.musicBus}))}pluck(t,e,i=.06,s=.32,r=0){this.ctx&&(this.tone({t:e,type:"triangle",freq:t,dur:s,gain:i,attack:.004,release:.12,dest:this.musicBus,pan:r,filterType:"lowpass",filterFreq:2400,q:.7}),this.tone({t:e,type:"sawtooth",freq:t*.5,dur:s*1.1,gain:i*.25,attack:.008,release:.15,dest:this.musicBus,filterType:"lowpass",filterFreq:700}))}bass(t,e,i=.12,s=.24){this.ctx&&(this.tone({t:e,type:"sawtooth",freq:t,dur:s,gain:i,attack:.008,release:.07,dest:this.musicBus,filterType:"lowpass",filterFreq:360,filterEnd:140,q:1.6}),this.tone({t:e,type:"sine",freq:t,dur:s*.9,gain:i*.9,attack:.006,release:.05,dest:this.musicBus}))}brass(t,e,i=.05,s=.5){this.ctx&&(this.tone({t:e,type:"sawtooth",freq:t,dur:s,gain:i,attack:.08,release:.25,dest:this.musicBus,filterType:"lowpass",filterFreq:380,filterEnd:1200,q:1.2,curve:"lin"}),this.tone({t:e,type:"square",freq:t*2,dur:s*.8,gain:i*.22,attack:.1,release:.2,dest:this.musicBus,filterType:"lowpass",filterFreq:900}))}kick(t,e=.5){this.ctx&&(this.tone({t,type:"sine",freq:150,freqEnd:44,dur:.26,gain:e,attack:.004,release:.06,dest:this.musicBus}),this.noise({t,dur:.06,gain:e*.22,type:"lowpass",freq:800,q:.8,dest:this.musicBus}))}snare(t,e=.24){this.ctx&&(this.noise({t,dur:.16,gain:e,type:"bandpass",freq:1900,q:.8,dest:this.musicBus}),this.noise({t,dur:.1,gain:e*.55,type:"highpass",freq:4500,q:.6,dest:this.musicBus}),this.tone({t,type:"triangle",freq:185,freqEnd:120,dur:.1,gain:e*.55,attack:.003,release:.04,dest:this.musicBus}))}hat(t,e=.04,i=.03){this.noise({t,dur:i,gain:e,type:"highpass",freq:7800,q:.6,dest:this.musicBus})}play(t){if(!this.ctx||!this.sfxEnabled||this.muted)return;const e=this.ctx.currentTime+.005;switch(t){case"swing0":case"swing1":case"swing2":{const i=Number(t.slice(-1)),s=720+i*180;this.noise({t:e,dur:.2+i*.04,gain:.2,type:"bandpass",freq:s,freqEnd:s*2.8,q:1.6,attack:.03}),this.tone({t:e,type:"sine",freq:s*.6,freqEnd:s*1.8,dur:.16,gain:.05,attack:.03,dest:this.sfxBus});break}case"hit":case"hitHeavy":{const i=t==="hitHeavy";this.noise({t:e,dur:i?.18:.1,gain:i?.32:.24,type:"bandpass",freq:i?900:1500,freqEnd:380,q:.8}),this.tone({t:e,type:"sine",freq:i?140:190,freqEnd:55,dur:i?.2:.12,gain:i?.34:.22,attack:.003,release:.05,dest:this.sfxBus}),this.tone({t:e,type:"square",freq:i?220:320,freqEnd:90,dur:.07,gain:.055,attack:.002,release:.03,dest:this.sfxBus});break}case"hurt":this.tone({t:e,type:"sawtooth",freq:210,freqEnd:70,dur:.24,gain:.2,attack:.005,release:.08,dest:this.sfxBus,filterType:"lowpass",filterFreq:900}),this.noise({t:e,dur:.16,gain:.2,type:"lowpass",freq:700,q:.8});break;case"dash":this.noise({t:e,dur:.26,gain:.18,type:"highpass",freq:500,freqEnd:3200,q:.8,attack:.02}),this.tone({t:e,type:"sine",freq:220,freqEnd:740,dur:.2,gain:.07,attack:.02,dest:this.sfxBus});break;case"portal":this.tone({t:e,type:"sawtooth",freq:55,freqEnd:128,dur:.62,gain:.14,attack:.12,release:.15,dest:this.sfxBus,filterType:"lowpass",filterFreq:240,filterEnd:700,q:2}),this.noise({t:e,dur:.6,gain:.12,type:"bandpass",freq:180,freqEnd:820,q:2.2,attack:.18});break;case"spawnPop":this.tone({t:e,type:"sine",freq:170,freqEnd:62,dur:.2,gain:.2,attack:.004,release:.08,dest:this.sfxBus}),this.noise({t:e,dur:.16,gain:.15,type:"bandpass",freq:600,freqEnd:240,q:1});break;case"enemyDie":this.noise({t:e,dur:.42,gain:.22,type:"bandpass",freq:2e3,freqEnd:220,q:1.1,attack:.01}),this.tone({t:e,type:"triangle",freq:330,freqEnd:70,dur:.36,gain:.18,attack:.004,release:.12,dest:this.sfxBus}),this.tone({t:e+.04,type:"sine",freq:880,freqEnd:1600,dur:.25,gain:.035,attack:.004,release:.1,dest:this.sfxBus});break;case"bossDie":this.noise({t:e,dur:1.3,gain:.3,type:"lowpass",freq:1600,freqEnd:90,q:.9,attack:.02}),this.tone({t:e,type:"sawtooth",freq:180,freqEnd:32,dur:1.2,gain:.24,attack:.02,release:.3,dest:this.sfxBus,filterType:"lowpass",filterFreq:700,filterEnd:100}),this.playChord([293.66,440,587.33,880],e+.3,.06,1.4);break;case"pickup":this.tone({t:e,type:"sine",freq:880,freqEnd:1320,dur:.1,gain:.075,attack:.004,release:.08,dest:this.sfxBus}),this.tone({t:e+.04,type:"sine",freq:1760,dur:.14,gain:.035,attack:.004,release:.1,dest:this.sfxBus});break;case"heal":[523.25,659.25,783.99,1046.5].forEach((i,s)=>this.tone({t:e+s*.055,type:"sine",freq:i,dur:.28,gain:.075,attack:.005,release:.12,dest:this.sfxBus}));break;case"waveStart":this.tone({t:e,type:"sawtooth",freq:73.42,dur:.75,gain:.18,attack:.09,release:.3,dest:this.sfxBus,filterType:"lowpass",filterFreq:280,filterEnd:760,q:1.4}),this.tone({t:e+.05,type:"sawtooth",freq:110,dur:.72,gain:.12,attack:.1,release:.3,dest:this.sfxBus,filterType:"lowpass",filterFreq:420,filterEnd:1e3,q:1.2}),this.noise({t:e,dur:.7,gain:.12,type:"bandpass",freq:480,q:.8,attack:.22}),this.bell(587.33,e+.1,.06,1.4);break;case"waveClear":[440,587.33,698.46,880].forEach((i,s)=>this.bell(i,e+s*.09,.055,1));break;case"bossSlam":this.tone({t:e,type:"sine",freq:110,freqEnd:30,dur:.55,gain:.6,attack:.004,release:.2,dest:this.sfxBus}),this.noise({t:e,dur:.55,gain:.38,type:"lowpass",freq:1e3,freqEnd:120,q:1.1}),this.noise({t:e+.02,dur:.25,gain:.16,type:"bandpass",freq:2600,q:.9});break;case"telegraph":this.tone({t:e,type:"sawtooth",freq:130,freqEnd:260,dur:.35,gain:.06,attack:.08,release:.08,dest:this.sfxBus,filterType:"lowpass",filterFreq:600});break;case"bossRoar":this.tone({t:e,type:"sawtooth",freq:92,freqEnd:46,dur:1.3,gain:.26,attack:.12,release:.4,dest:this.sfxBus,filterType:"lowpass",filterFreq:420,filterEnd:180,q:2}),this.tone({t:e+.08,type:"square",freq:61,freqEnd:32,dur:1.2,gain:.12,attack:.15,release:.4,dest:this.sfxBus,filterType:"lowpass",filterFreq:260,q:1.5}),this.noise({t:e,dur:1.2,gain:.17,type:"bandpass",freq:300,freqEnd:120,q:1.3,attack:.15});break;case"shockwave":this.noise({t:e,dur:.4,gain:.22,type:"lowpass",freq:900,freqEnd:180,q:.8}),this.tone({t:e,type:"sine",freq:90,freqEnd:38,dur:.4,gain:.26,attack:.01,release:.12,dest:this.sfxBus});break;case"transform":{this.tone({t:e,type:"sawtooth",freq:140,freqEnd:920,dur:.55,gain:.14,attack:.06,release:.12,dest:this.sfxBus,filterType:"lowpass",filterFreq:700,filterEnd:5200,q:1.8}),this.tone({t:e,type:"sine",freq:220,freqEnd:1320,dur:.5,gain:.12,attack:.05,release:.14,dest:this.sfxBus}),this.noise({t:e,dur:.6,gain:.2,type:"bandpass",freq:420,freqEnd:4200,q:1.1,attack:.16}),this.tone({t:e+.34,type:"sine",freq:74,freqEnd:34,dur:.55,gain:.42,attack:.006,release:.2,dest:this.sfxBus}),this.noise({t:e+.34,dur:.42,gain:.24,type:"lowpass",freq:1400,freqEnd:180,q:.9}),[440,587.33,880,1174.66].forEach((i,s)=>this.bell(i*1.5,e+.34+s*.03,.045,.9));break}case"revert":this.tone({t:e,type:"sine",freq:620,freqEnd:150,dur:.4,gain:.12,attack:.01,release:.16,dest:this.sfxBus}),this.noise({t:e,dur:.35,gain:.14,type:"bandpass",freq:1800,freqEnd:260,q:1.1});break;case"uiClick":this.tone({t:e,type:"sine",freq:620,freqEnd:880,dur:.07,gain:.08,attack:.003,release:.06,dest:this.sfxBus}),this.tone({t:e,type:"triangle",freq:310,dur:.06,gain:.04,attack:.003,release:.05,dest:this.sfxBus});break;case"uiBack":this.tone({t:e,type:"sine",freq:480,freqEnd:300,dur:.09,gain:.07,attack:.003,release:.07,dest:this.sfxBus});break}}playChord(t,e=this.ctx.currentTime,i=.05,s=1.2){t.forEach((r,a)=>this.bell(r,e+a*.04,i,s))}playVictory(){if(!this.ctx)return;const t=this.ctx.currentTime+.05;F_.forEach((e,i)=>{this.bell(e,t+i*.16,.075,1.8),this.tone({t:t+i*.16,type:"triangle",freq:e,dur:.5,gain:.055,attack:.01,release:.3,dest:this.musicBus})}),[146.83,220,293.66,440].forEach(e=>{this.tone({t:t+.95,type:"triangle",freq:e,dur:2.4,gain:.04,attack:.5,release:1.4,dest:this.musicBus}),this.tone({t:t+.95,type:"triangle",freq:e*1.004,dur:2.4,gain:.03,attack:.5,release:1.4,dest:this.musicBus})})}playDefeat(){if(!this.ctx)return;const t=this.ctx.currentTime+.08;[293.66,261.63,220,146.83].forEach((e,i)=>{this.tone({t:t+i*.26,type:"triangle",freq:e,dur:.7,gain:.085,attack:.02,release:.35,dest:this.musicBus}),this.tone({t:t+i*.26,type:"sine",freq:e/2,dur:.8,gain:.07,attack:.03,release:.4,dest:this.musicBus})}),[73.42,110,146.83].forEach(e=>{this.tone({t:t+1.05,type:"sawtooth",freq:e,dur:2.2,gain:.035,attack:.6,release:1.2,dest:this.musicBus,filterType:"lowpass",filterFreq:360})})}}const k_=100,zs=[{id:"base",name:"BASE",label:"Base Form",color:8255999,hair:8255999,rim:16773848,threshold:0,drain:0,damage:1,speed:1,aura:.16,rimMix:0,bladeEmissive:.55},{id:"gold",name:"GOLD",label:"Gold Ascendant",color:16760906,hair:16769146,rim:16770733,threshold:25,drain:.95,damage:1.16,speed:1.06,aura:.52,rimMix:.46,bladeEmissive:1},{id:"god",name:"GOD",label:"Crimson God",color:16735086,hair:16747414,rim:16758719,threshold:45,drain:1.55,damage:1.34,speed:1.12,aura:.68,rimMix:.62,bladeEmissive:1.3},{id:"blue",name:"BLUE",label:"Azure Ascendant",color:5214207,hair:9224447,rim:13034751,threshold:66,drain:2.2,damage:1.58,speed:1.19,aura:.84,rimMix:.78,bladeEmissive:1.55},{id:"ego",name:"ULTRA EGO",label:"Ultra Ego",color:12868863,hair:15640319,rim:16746470,threshold:86,drain:3.1,damage:1.88,speed:1.28,aura:1,rimMix:1,bladeEmissive:1.85}].map((n,t)=>({...n,index:t}));function z_(n){return n<zs.length-1}function B_(n){return zs[Math.min(zs.length-1,n+1)]}const Ih="aetherfall-progress-v1",H_={C:0,B:1,A:2,S:3},vi=[{id:"cratered",order:0,roman:"I",name:"Cratered Plains",tagline:"Where the first star fell.",difficulty:"Initiate",threat:1,scoreMul:1,ranks:{S:6200,A:4800,B:3400},stats:{hp:1,damage:1,speed:1},theme:{top:463409,mid:3685517,horizon:16748408,below:2234964,sun:16767395,cloud:16762294,fog:14256006,hemiSky:12180735,hemiGround:6177131,key:16769720,fill:7911679,exposure:1.08,rune:10484991,pulse:16735133,crystal:5826546,crystalEmissive:1822429},boss:{name:"The Hollow Regent",title:"WARDEN OF THE RIFT",hp:620,phases:[{at:1,label:"PHASE I",name:"The Hollow Regent",color:16727434,accent:16732058,hair:16743360,strength:1,speed:1,damage:1},{at:.66,label:"PHASE II",name:"Regent · Riftcaller",color:16747069,accent:16753242,hair:16761210,strength:1.28,speed:1.12,damage:1.08,summon:["stalker","grunt"],sub:"The Rift answers its master",toast:"THE REGENT CALLS THE RIFT"},{at:.33,label:"PHASE III",name:"Regent · Unbound",color:16723806,accent:16735114,hair:16752850,strength:1.62,speed:1.3,damage:1.2,summon:["stalker","brute"],sub:"No crown remains — only hunger",toast:"THE REGENT UNBINDS THE RIFT"}]},waves:[{name:"FIRST LIGHT",sub:"Gloomlings slip through the veil",queue:["grunt","grunt","grunt","grunt"]},{name:"RIFT HOUNDS",sub:"Stalkers circle for the kill",queue:["grunt","grunt","stalker","grunt","stalker","grunt","stalker"]},{name:"THE BULWARK",sub:"Bulwarks anchor the storm",queue:["grunt","brute","grunt","stalker","stalker","grunt","brute","grunt","stalker"]},{name:"STORMLINE",sub:"Hold the ring against the tide",queue:["stalker","grunt","stalker","grunt","brute","grunt","stalker","grunt","brute","stalker","grunt","stalker"]},{name:"THE HOLLOW REGENT",sub:"Warden of the Rift awakens",queue:["boss"]}]},{id:"ruined",order:1,roman:"II",name:"Ruined Arena",tagline:"A crown broken, a champion remains.",difficulty:"Adept",threat:2,scoreMul:1.15,ranks:{S:7200,A:5600,B:4e3},stats:{hp:1.18,damage:1.12,speed:1},theme:{top:462126,mid:3817370,horizon:13084927,below:1711192,sun:14674175,cloud:12568319,fog:10328024,hemiSky:12113151,hemiGround:4865914,key:14214911,fill:9087231,exposure:1.03,rune:11061503,pulse:10320895,crystal:8363007,crystalEmissive:4152800},boss:{name:"The Sundered Champion",title:"WARDEN OF THE BROKEN CROWN",hp:840,phases:[{at:1,label:"PHASE I",name:"The Sundered Champion",color:5214207,accent:8239359,hair:10275071,strength:1.05,speed:1,damage:1},{at:.66,label:"PHASE II",name:"Champion · Storm-Crowned",color:16760906,accent:16765562,hair:16770728,strength:1.32,speed:1.12,damage:1.08,summon:["stalker","grunt","stalker"],sub:"The broken crown calls the storm",toast:"THE CHAMPION CALLS THE STORM"},{at:.33,label:"PHASE III",name:"Champion · Skybreaker",color:11820287,accent:13667583,hair:15120639,strength:1.66,speed:1.28,damage:1.2,summon:["brute","stalker"],sub:"The crown shatters — the sky breaks",toast:"THE CROWN SHATTERS — SKYBREAKER"}]},waves:[{name:"BROKEN GATE",sub:"The old seal gives way",queue:["grunt","grunt","grunt","stalker","stalker"]},{name:"PITTED RANKS",sub:"Stalkers prowl the shattered stone",queue:["stalker","grunt","stalker","grunt","stalker","grunt","stalker","grunt"]},{name:"FALLEN COLOSSI",sub:"Bulwarks hold the broken line",queue:["brute","grunt","brute","stalker","grunt","stalker","grunt","brute"]},{name:"LAST STAND",sub:"Every blade of the old guard returns",queue:["grunt","stalker","brute","stalker","grunt","brute","stalker","grunt","stalker","brute","grunt","stalker"]},{name:"THE SUNDERED CHAMPION",sub:"Warden of the broken crown rises",queue:["boss"]}]},{id:"volcanic",order:2,roman:"III",name:"Volcanic Rim",tagline:"The mountain remembers every oath.",difficulty:"Ascendant",threat:3,scoreMul:1.3,ranks:{S:8200,A:6400,B:4600},stats:{hp:1.32,damage:1.22,speed:1.06},theme:{top:1378848,mid:5906224,horizon:16742973,below:2886682,sun:16765066,cloud:16751210,fog:11884106,hemiSky:16760986,hemiGround:5907488,key:16763024,fill:16743002,exposure:1.12,rune:16756838,pulse:16730685,crystal:16747082,crystalEmissive:14237983},boss:{name:"The Cinder Tyrant",title:"WARDEN OF THE BURNING DEEP",hp:1040,phases:[{at:1,label:"PHASE I",name:"The Cinder Tyrant",color:16742958,accent:16751181,hair:16757866,strength:1.05,speed:1.04,damage:1.02},{at:.66,label:"PHASE II",name:"Tyrant · Magma Heart",color:16756782,accent:16765050,hair:16769952,strength:1.34,speed:1.16,damage:1.1,summon:["brute","stalker","stalker"],sub:"The deep cracks open beneath its ribs",toast:"THE TYRANT’S HEART IGNITES"},{at:.33,label:"PHASE III",name:"Tyrant · Solar Fury",color:16730685,accent:16767424,hair:16773840,strength:1.7,speed:1.34,damage:1.24,summon:["brute","brute","stalker"],sub:"The mountain breaks — nothing is left but fire",toast:"THE MOUNTAIN BREAKS — SOLAR FURY"}]},waves:[{name:"ASHEN SHORE",sub:"Embers carry the first hunters",queue:["stalker","stalker","grunt","stalker","grunt","stalker"]},{name:"CINDER TIDE",sub:"The rim boils over",queue:["grunt","stalker","grunt","stalker","brute","grunt","stalker","grunt","stalker"]},{name:"MAGMA COLOSSI",sub:"Stone and flame walk as one",queue:["brute","brute","stalker","stalker","grunt","brute","grunt","stalker","brute"]},{name:"ERUPTION",sub:"Hold the rim against the furnace",queue:["stalker","brute","stalker","grunt","stalker","brute","stalker","grunt","brute","stalker","brute"]},{name:"THE CINDER TYRANT",sub:"Warden of the burning deep wakes",queue:["boss"]}]}],cr=new Map(vi.map(n=>[n.id,n]));function Dh(n){return cr.get(n)||vi[0]}function Ec(){return{version:1,unlocked:[vi[0].id],selected:vi[0].id,records:{}}}function V_(n){const t=Ec();if(!n||typeof n!="object")return t;const e=[];if(Array.isArray(n.unlocked))for(const r of n.unlocked)cr.has(r)&&!e.includes(r)&&e.push(r);e.includes(t.unlocked[0])||e.unshift(t.unlocked[0]),e.sort((r,a)=>cr.get(r).order-cr.get(a).order);const i={};if(n.records&&typeof n.records=="object")for(const r of vi){const a=n.records[r.id];if(!a||typeof a!="object")continue;const o=typeof a.bestRank=="string"&&a.bestRank in H_?a.bestRank:"C";i[r.id]={cleared:!!a.cleared,bestRank:o,bestScore:Math.max(0,Number(a.bestScore)||0),bestTime:Math.max(0,Number(a.bestTime)||0),bestChain:Math.max(0,Number(a.bestChain)||0),clears:Math.max(0,Number(a.clears)||0)}}const s=cr.has(n.selected)&&e.includes(n.selected)?n.selected:t.selected;return{version:1,unlocked:e,selected:s,records:i}}function G_(){try{const n=localStorage.getItem(Ih);return n?V_(JSON.parse(n)):Ec()}catch{return Ec()}}function W_(n){try{localStorage.setItem(Ih,JSON.stringify(n))}catch{}}const Ar=Math.PI*2,Ur=["I","II","III","IV","V"],va=.5,Uh=.21,Tc=1.3,ci=100,Nh="aetherfall-audio-v1",ht=n=>document.getElementById(n),q={boot:ht("boot"),canvas:ht("scene"),hud:ht("hud"),title:ht("modal-title"),hurt:ht("hurt-vignette"),kiFlash:ht("ki-flash"),damage:ht("damage-layer"),hpFill:ht("hp-fill"),hpLag:ht("hp-lag"),hpText:ht("hp-text"),dashFill:ht("dash-fill"),dashMini:document.querySelector(".dash-mini"),statusPanel:document.querySelector(".status-panel"),kiRow:ht("ki-row"),kiFill:ht("ki-fill"),kiStage:ht("ki-stage"),kiValue:ht("ki-value"),btnAscend:ht("btn-ascend"),ascendLabel:ht("ascend-label"),btnKi:ht("btn-ki"),touchKiLabel:ht("touch-ki-label"),bossName:ht("boss-name"),bossPhase:ht("boss-phase"),waveLabel:ht("wave-label"),waveName:ht("wave-name"),wavePips:ht("wave-pips"),foesLeft:ht("foes-left"),scoreVal:ht("score-val"),aetherVal:ht("aether-val"),combo:ht("combo-chip"),comboNum:ht("combo-num"),announce:ht("announce"),annEyebrow:ht("ann-eyebrow"),annTitle:ht("ann-title"),annSub:ht("ann-sub"),bossWrap:ht("boss-wrap"),bossFill:ht("boss-fill"),bossLag:ht("boss-lag"),bossPct:ht("boss-pct"),toast:ht("toast"),pause:ht("modal-pause"),retry:ht("modal-retry"),victory:ht("modal-victory"),audioModal:ht("modal-audio"),pauseWave:ht("pause-wave"),pauseScore:ht("pause-score"),pauseAudio:ht("btn-pause-audio"),retryWave:ht("retry-wave"),retryKills:ht("retry-kills"),retryScore:ht("retry-score"),victoryRank:ht("victory-rank"),victoryTrial:ht("victory-trial"),victoryCopy:ht("victory-copy"),victoryTime:ht("victory-time"),victoryKills:ht("victory-kills"),victoryChain:ht("victory-chain"),victoryScore:ht("victory-score"),victoryForm:ht("victory-form"),victoryRecord:ht("victory-record"),victoryUnlock:ht("victory-unlock"),victoryNext:ht("btn-victory-next"),victoryNextName:ht("victory-next-name"),retryTrial:ht("retry-trial"),retryCopy:ht("retry-copy"),retryForm:ht("retry-form"),retryPhase:ht("retry-phase"),retryPhaseWrap:ht("retry-phase-wrap"),encounterList:ht("encounter-list"),encounterProgress:ht("encounter-progress"),playEncounter:ht("play-encounter"),joystick:ht("joystick"),joystickKnob:ht("joystick-knob"),btnAttack:ht("btn-attack"),btnDash:ht("btn-dash"),sliderMusic:ht("music-slider"),sliderSfx:ht("sfx-slider"),musicPct:ht("music-pct"),sfxPct:ht("sfx-pct"),musicState:ht("music-state"),btnMuteAll:ht("btn-mute-all"),btnMusicToggle:ht("btn-music-toggle"),btnSfxToggle:ht("btn-sfx-toggle"),musicRow:ht("btn-music-toggle").closest(".audio-row"),sfxRow:ht("btn-sfx-toggle").closest(".audio-row"),btnHudPause:ht("btn-hud-pause")},Fh=matchMedia("(pointer: coarse)").matches||"ontouchstart"in window||navigator.maxTouchPoints>0;Fh&&document.body.classList.add("is-touch");let hn;try{hn=new r_({canvas:q.canvas,antialias:!0,powerPreference:"high-performance",alpha:!1,stencil:!1})}catch(n){throw console.error("Aetherfall could not create a WebGL2 context:",n),Bh("The arena could not be forged on this device. WebGL2 is required."),n}hn.outputColorSpace=Mn;hn.toneMapping=zu;hn.toneMappingExposure=1.08;hn.shadowMap.enabled=!0;hn.shadowMap.type=Ou;const Un=new Cd;Un.background=new Yt(463407);const Sn=new In(46,1,.1,260);Sn.position.set(0,10,18);let qn=null,We=null,Wt=null,pr=1;try{qn=m_(Un,hn),Wt=new D_(Un),We=y_(),Un.add(We.root),We.root.position.set(0,0,1.9)}catch(n){console.error("Aetherfall failed to build the arena:",n),Bh("The arena could not be forged on this device. WebGL2 is required.")}const Oh=1.35,Ia=new Mh(8255999,Oh,5.5,1.7);Ia.position.set(0,2.25,.85);We?.root.add(Ia);const ie=new O_;Wt&&Wt.setPixelRatio(Math.min(devicePixelRatio||1,1.75));let he="loading",an=0,Rr=0,Ui=0,Ji=0,_i=0,Da=0;const ln=[],Si=[],$n=new Set,Ze={joyX:0,joyY:0,attackKey:!1,attackPointer:!1,attackTouch:!1},zt={waveIndex:-1,queue:[],spawnTimer:0,wavePhase:"idle",waveDelay:.9,bossDefeated:!1,victoryTimer:0},Zt={chain:0,comboTimer:0,bestChain:0,score:0,aether:0,kills:0,boss:null,bossPhase:0},Qi=G_();let Jn=Dh(Qi.selected);const za=()=>Jn.waves,kh=n=>Ur[Qt.clamp(n,0,za().length-1)]||"I",zh=()=>Ur[Math.max(0,za().length-1)]||"V",Ln={value:0,stage:0,peakStage:0,ready:!1,charge:0};new Yt;const ut={pos:We.root.position,facing:0,hp:ci,alive:!0,moveX:0,moveZ:0,moveBlend:0,attack:null,buffered:!1,lastCombo:0,graceTimer:0,attackRecover:0,dashT:0,dashCd:0,dashDir:new L(0,0,-1),trailAcc:0,iframes:0,hurtT:0,deadT:0,victoryT:0,knock:new L,deathTimer:0},$t={hpLag:ci,dashCdShown:-1,bossLag:1,bossActive:!1,vignetteShown:-1,hpShown:-1,lastCombo:-1,lastScore:-1,lastAether:-1,foesShown:-1,toastTimer:0,lastLow:!1,kiShown:-1,kiStageShown:-1,kiReadyShown:null},ze=q_();qs();const mr=new L,As=new L,si=new L;function Bh(n){const t=ht("boot");t&&(t.innerHTML=`<div class="boot-name">AETHERFALL</div><p class="boot-error">${n}</p>`)}function q_(){const n={muted:!1,music:!0,sfx:!0,musicVol:.65,sfxVol:.8};try{const t=localStorage.getItem(Nh);if(!t)return n;const e=JSON.parse(t);return{muted:!!e.muted,music:e.music!==!1,sfx:e.sfx!==!1,musicVol:Qt.clamp(Number(e.musicVol??.65),0,1),sfxVol:Qt.clamp(Number(e.sfxVol??.8),0,1)}}catch{return n}}function Nr(){try{localStorage.setItem(Nh,JSON.stringify(ze))}catch{}}function qs(){ie.setMuted(ze.muted),ie.setMusicEnabled(ze.music),ie.setSfxEnabled(ze.sfx),ie.setMusicVolume(ze.musicVol),ie.setSfxVolume(ze.sfxVol)}function Fn(){ie.unlock()}function $c(n="uiClick"){Fn(),ie.play(n)}const X_=()=>zs[Ln.stage],Y_='<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="5" y="10.5" width="14" height="10" rx="2" fill="none" stroke="currentColor" stroke-width="2"/><path d="M8.2 10.5V8a3.8 3.8 0 0 1 7.6 0v2.5" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>';function Zc(){if(!q.encounterList)return;const n=vi.map(e=>{const i=Qi.unlocked.includes(e.id),s=Qi.records[e.id],r=e.id===Jn.id,a=e.order>0?vi[e.order-1]:null,o=[0,1,2].map(h=>`<i class="${h<e.threat?"is-on":""}"></i>`).join("");let c;return i?s&&s.cleared?c=`<span class="enc-rank" data-rank="${s.bestRank}">${s.bestRank}</span><span class="enc-best">BEST ${String(s.bestScore).padStart(5,"0")}</span>`:c='<span class="enc-rank enc-rank-empty">—</span><span class="enc-best">UNCONQUERED</span>':c=`<span class="enc-lock">${Y_} LOCKED</span>`,`<button type="button" class="${["encounter-card",r?"is-selected":"",i?"":"is-locked",s?.cleared?"is-cleared":""].filter(Boolean).join(" ")}" data-encounter="${e.id}" aria-pressed="${r}" ${i?"":"disabled"}>
      <span class="enc-top">
        <span class="enc-roman">${e.roman}</span>
        <span class="enc-name">${e.name}</span>
        <span class="enc-mark" aria-hidden="true">${r?"✦":""}</span>
      </span>
      <span class="enc-tagline">${i?e.tagline:`Clear ${a?a.name:"the prior trial"} to unlock`}</span>
      <span class="enc-meta">
        <span class="enc-diff">${e.difficulty} <span class="enc-pips">${o}</span></span>
        <span class="enc-boss">${i?`Boss · ${e.boss.name}`:"Boss · ???"}</span>
      </span>
      <span class="enc-record">${c}</span>
    </button>`}).join("");q.encounterList.innerHTML=n;const t=vi.filter(e=>Qi.records[e.id]?.cleared).length;q.encounterProgress&&(q.encounterProgress.textContent=`${t} / ${vi.length} CLEARED`),q.playEncounter&&(q.playEncounter.textContent=`${Jn.name.toUpperCase()} · ${Jn.difficulty.toUpperCase()}`),q.encounterList.querySelectorAll(".encounter-card").forEach(e=>{e.addEventListener("click",()=>{Fn(),ie.play("uiClick"),K_(e.dataset.encounter)})})}function K_(n){const t=Dh(n);if(!Qi.unlocked.includes(t.id))return!1;const e=t.id!==Jn.id;return Jn=t,Qi.selected=t.id,W_(Qi),qn&&qn.applyTheme(t.theme),Zc(),e&&(q.bossName.textContent=t.boss.name.toUpperCase(),q.bossPhase.textContent=t.boss.title),!0}const $e={pos:new L(0,12.5,16.5),look:new L(0,1.6,-.6),desiredPos:new L,desiredLook:new L};let Cr=!0;function $_(n){return n<1.2?Math.min(67,46+(1.2-n)*36):46}function Z_(n){return n<1.2?1+(1.2-n)*.34:1}function Ba(){const n=Math.max(1,window.innerWidth),t=Math.max(1,window.innerHeight),e=Fh?1.5:1.75;hn.setPixelRatio(Math.min(window.devicePixelRatio||1,e)*pr),hn.setSize(n,t,!1),Sn.aspect=n/t,Sn.fov=$_(Sn.aspect),Sn.updateProjectionMatrix(),Wt&&Wt.setPixelRatio(hn.getPixelRatio())}window.addEventListener("resize",Ba);window.addEventListener("orientationchange",()=>setTimeout(Ba,120));function ri(n){Ji=Math.min(1.7,Math.max(Ji,n))}function Hh(n){const t=Sn.aspect>1.05,e=t?-2.1:0,i=an*.075;$e.desiredPos.set((t?-.7:0)+Math.sin(i)*3.6,9.7+Math.sin(an*.17)*.45,14.9+Math.cos(i)*1.1),$e.desiredLook.set(e,2.25,-1),Jc(n,1.35,2.2)}function J_(n){const t=Sn.aspect,e=Z_(t),i=ut.pos.x,s=ut.pos.z;$e.desiredPos.set(i*.34,13.2*e,11.4*e+s*.38),$e.desiredLook.set(i*.46,.95,s*.46-.4),Jc(n,3.4,4.4)}function Eu(n){const t=ut.pos.x,e=ut.pos.z;if(he==="victory"){const i=an*.1+.5;$e.desiredPos.set(t+Math.sin(i)*7.8,5.6+Math.sin(an*.3)*.35,e+Math.cos(i)*9.4),$e.desiredLook.set(t,1.75,e)}else $e.desiredPos.set(t+Math.sin(an*.12)*4.6,8.6,e+12.2),$e.desiredLook.set(t,.8,e);Jc(n,1.8,2.6)}function Jc(n,t,e){Cr?($e.pos.copy($e.desiredPos),$e.look.copy($e.desiredLook),Cr=!1):($e.pos.lerp($e.desiredPos,1-Math.exp(-t*n)),$e.look.lerp($e.desiredLook,1-Math.exp(-e*n))),Ji*=Math.exp(-6.5*n),Ji<.002&&(Ji=0);const i=Ji;Sn.position.set($e.pos.x+(Math.random()-.5)*i*.7,$e.pos.y+(Math.random()-.5)*i*.5,$e.pos.z+(Math.random()-.5)*i*.5),mr.set($e.look.x+(Math.random()-.5)*i*.35,$e.look.y+(Math.random()-.5)*i*.25,$e.look.z),Sn.lookAt(mr)}function j_(){if(ze.muted)return"Muted";if(!ze.music)return"Music switched off";switch(ie.mode){case"title":return"Title theme";case"battle":return"Battle theme";case"boss":return"Boss theme";case"victory":return"Victory fanfare";case"defeat":return"Defeat dirge";default:return"Silence"}}function Fi(){const n=ze.muted;document.querySelectorAll("[data-sound-icon]").forEach(i=>i.classList.toggle("is-muted",n)),document.querySelectorAll("[data-sound-icon]").forEach(i=>{const s=i.closest("button");s&&(s.setAttribute("aria-label",n?"Unmute audio":"Mute audio"),s.setAttribute("title",n?"Unmute (M)":"Mute (M)"))}),q.btnMuteAll.setAttribute("aria-checked",String(!n)),q.btnMusicToggle.setAttribute("aria-checked",String(ze.music)),q.btnSfxToggle.setAttribute("aria-checked",String(ze.sfx)),q.musicRow.classList.toggle("is-off",!ze.music),q.sfxRow.classList.toggle("is-off",!ze.sfx);const t=Math.round(ze.musicVol*100),e=Math.round(ze.sfxVol*100);q.sliderMusic.value=String(t),q.sliderSfx.value=String(e),q.sliderMusic.style.setProperty("--val",`${t}%`),q.sliderSfx.style.setProperty("--val",`${e}%`),q.musicPct.textContent=`${t}%`,q.sfxPct.textContent=`${e}%`,q.musicState.textContent=j_()}function Ha(){Fn(),ze.muted=!ze.muted,qs(),Nr(),Fi(),ze.muted||ie.play("uiClick")}function Tu(n,t){n&&n.textContent!==t&&(n.textContent=t)}function Fr(){const n=Math.max(0,ut.hp);$t.hpShown=n,q.hpFill.style.width=`${n/ci*100}%`,q.hpText.textContent=String(Math.ceil(n));const t=n<=25&&ut.alive;t!==$t.lastLow&&($t.lastLow=t,q.statusPanel.classList.toggle("is-low",t))}function Vh(){const n=ut.dashCd<=.001,t=n?1:1-ut.dashCd/Tc;q.dashFill.style.width=`${(t*100).toFixed(1)}%`;const e=n?1:0;e!==$t.dashCdShown&&($t.dashCdShown=e,q.dashMini.classList.toggle("is-ready",n));const i=Math.round(ut.dashCd/Tc*100);q.btnDash.classList.toggle("is-cooling",!n),i!==$t.dashBtnPct&&($t.dashBtnPct=i,q.btnDash.style.setProperty("--cd",`${i}%`))}function Or(){Zt.score!==$t.lastScore&&($t.lastScore=Zt.score,q.scoreVal.textContent=String(Zt.score).padStart(6,"0")),Zt.aether!==$t.lastAether&&($t.lastAether=Zt.aether,q.aetherVal.textContent=String(Zt.aether))}function Q_(n=!1){if(!q.kiFill)return;const t=X_(),e=Math.floor(Ln.value),i=z_(Ln.stage)?B_(Ln.stage):null,s=!!i&&Ln.value>=i.threshold&&ut.alive&&he==="playing"&&!zt.bossDefeated,r=Qt.clamp(Ln.value/k_*100,0,100);(n||Ln.stage!==$t.kiStageShown)&&($t.kiStageShown=Ln.stage,q.kiStage.textContent=t.name,q.kiRow.style.setProperty("--ki-color",`#${t.color.toString(16).padStart(6,"0")}`),q.kiRow.style.setProperty("--ki-hair",`#${t.hair.toString(16).padStart(6,"0")}`),q.kiRow.dataset.stage=t.id,q.ascendLabel.textContent=i?i.name:"MAX",q.touchKiLabel&&(q.touchKiLabel.textContent=i?i.name:"ULTRA"),$t.kiReadyShown=null),(n||e!==$t.kiShown||Math.abs(r-($t.kiPctShown??-1))>.35)&&($t.kiShown=e,$t.kiPctShown=r,q.kiValue.textContent=String(e).padStart(2,"0"),q.kiFill.style.width=`${r.toFixed(1)}%`),(n||s!==$t.kiReadyShown)&&($t.kiReadyShown=s,q.kiRow.classList.toggle("is-ready",s),q.btnAscend.classList.toggle("is-ready",s),q.btnAscend.disabled=!s,q.btnKi&&(q.btnKi.classList.toggle("is-ready",s),q.btnKi.disabled=!s))}function kr(n=!1){const t=Zt.chain>=2;if(q.combo.classList.toggle("is-active",t),q.combo.setAttribute("aria-hidden",String(!t)),n){$t.lastCombo=Zt.chain;return}Zt.chain!==$t.lastCombo&&($t.lastCombo=Zt.chain,q.comboNum.textContent=String(Zt.chain),t&&(q.combo.classList.remove("pop"),q.combo.offsetWidth,q.combo.classList.add("pop")))}function tx(){const n=q.wavePips.children;for(let t=0;t<n.length;t++)n[t].classList.toggle("is-done",t<zt.waveIndex),n[t].classList.toggle("is-active",t===zt.waveIndex)}function Oi(){const n=za(),t=n[Math.max(0,zt.waveIndex)]||n[0];Tu(q.waveLabel,`WAVE ${kh(zt.waveIndex)} / ${zh()}`),Tu(q.waveName,t.name);let e=0;for(const r of ln)r.state!=="dead"&&e++;let i=e+(zt.wavePhase==="fight"?zt.queue.length:0);zt.wavePhase==="idle"&&(i=n[0].queue.length),(zt.wavePhase==="clear"||zt.bossDefeated)&&(i=0);const s=`${i} FOE${i===1?"":"S"} REMAIN`;i!==$t.foesShown&&($t.foesShown=i,q.foesLeft.textContent=s),tx()}function ex(n,t,e){q.annEyebrow.textContent=n,q.annTitle.textContent=t,q.annSub.textContent=e,q.announce.classList.remove("is-show"),q.announce.offsetWidth,q.announce.classList.add("is-show")}function jc(){q.announce.classList.remove("is-show")}function Qc(n,t=1900){q.toast.textContent=n,q.toast.classList.add("is-show"),clearTimeout($t.toastTimer),$t.toastTimer=setTimeout(()=>q.toast.classList.remove("is-show"),t)}function nx(n){return As.copy(n).project(Sn),As.z>1||As.z<-1?null:{x:(As.x*.5+.5)*window.innerWidth,y:(-As.y*.5+.5)*window.innerHeight}}function Va(n,t,e="",i=18){const s=nx(n);if(!s)return;const r=document.createElement("span");r.className=`dmg-num ${e}`.trim(),r.textContent=t,r.style.left=`${s.x+(Math.random()-.5)*34}px`,r.style.top=`${s.y+(Math.random()-.5)*14}px`,r.style.setProperty("--dx",`${((Math.random()-.5)*2*i).toFixed(1)}px`),q.damage.appendChild(r),setTimeout(()=>r.remove(),1e3)}function tl(n){const t=Zt.boss,e=!!t&&(t.state!=="dead"||zt.victoryTimer>.9);if(e!==$t.bossActive&&($t.bossActive=e,q.bossWrap.classList.toggle("is-active",e),q.bossWrap.setAttribute("aria-hidden",String(!e)),e&&($t.bossLag=1)),!t)return;const i=Qt.clamp(t.hp/t.maxHp,0,1);q.bossFill.style.width=`${(i*100).toFixed(2)}%`,q.bossPct.textContent=`${Math.ceil(i*100)}%`,$t.bossLag=Ce($t.bossLag,i,3.2,n),$t.bossLag<i&&($t.bossLag=i),q.bossLag.style.width=`${($t.bossLag*100).toFixed(2)}%`}function ix(n){$t.hpLag=Ce($t.hpLag,ut.hp,3.6,n),$t.hpLag<ut.hp&&($t.hpLag=ut.hp),Math.abs($t.hpLag-ut.hp)<.05&&($t.hpLag=ut.hp),q.hpLag.style.width=`${$t.hpLag/ci*100}%`,Vh(),tl(n),_i*=Math.exp(-4.6*n),_i<.004&&(_i=0);let t=0;ut.alive&&ut.hp<=30&&he==="playing"&&(t=.22+Math.sin(an*4.2)*.08);const e=Math.min(1,Math.max(_i,t));Math.abs(e-$t.vignetteShown)>.004&&($t.vignetteShown=e,q.hurt.style.opacity=e.toFixed(3))}function rs(n){he=n,document.body.dataset.state=n,q.title.classList.toggle("is-active",n==="title");const t=n==="playing"||n==="paused"||n==="defeat"||n==="victory";q.hud.classList.toggle("is-hidden",!t),Fi()}function Gh(){q.pause.hidden=!0,q.retry.hidden=!0,q.victory.hidden=!0,q.audioModal.hidden=!0}function Wh(){q.wavePips.innerHTML=za().map(()=>"<span></span>").join("")}function sx(){for(const n of ln)Un.remove(n.model.group),Lh(n.model);ln.length=0,Zt.boss=null;for(const n of Si)Un.remove(n.root),n.glow.material.dispose?.();Si.length=0,Wt&&Wt.clear(),$t.bossActive=!1,q.bossWrap.classList.remove("is-active"),q.bossWrap.setAttribute("aria-hidden","true")}function el(){sx(),Xs(),Object.assign(Zt,{chain:0,comboTimer:0,bestChain:0,score:0,aether:0,kills:0,boss:null,bossPhase:0}),Object.assign(zt,{waveIndex:-1,queue:[],spawnTimer:0,wavePhase:"idle",waveDelay:.9,bossDefeated:!1,victoryTimer:0}),Object.assign(ut,{hp:ci,alive:!0,facing:0,moveX:0,moveZ:0,moveBlend:0,attack:null,buffered:!1,lastCombo:0,graceTimer:0,attackRecover:0,dashT:0,dashCd:0,trailAcc:0,iframes:0,hurtT:0,deadT:0,victoryT:0,deathTimer:0}),ut.knock.set(0,0,0),ut.dashDir.set(0,0,-1),ut.pos.set(0,0,1.9),We.root.rotation.set(0,0,0),We.visual.rotation.set(0,0,0),We.visual.visible=!0,We.visual.scale.setScalar(.93),Ia.intensity=Oh,Ia.color.setHex(zs[0].color),Ln.value=0,Ln.stage=0,Ln.peakStage=0,Ln.ready=!1,Ln.charge=0,M_(We,zs[0],0,!0),Rr=0,Da=0,Ui=0,Ji=0,_i=0,$t.hpLag=ci,$t.bossLag=1,$t.bossActive=!1,$t.lastCombo=-1,$t.lastScore=-1,$t.lastAether=-1,$t.foesShown=-1,$t.hpShown=-1,$t.lastLow=!1,$t.vignetteShown=-1,$t.kiShown=-1,$t.kiStageShown=-1,$t.kiReadyShown=null,q.hurt.style.opacity="0",q.kiFlash.classList.remove("is-on"),q.damage.innerHTML="",q.combo.classList.remove("is-active","pop"),q.comboNum.textContent="0",q.kiRow.classList.remove("is-ready","is-denied"),q.bossName.textContent=Jn.boss.name.toUpperCase(),q.bossPhase.textContent=Jn.boss.title,jc(),Wh(),Fr(),Or(),kr(!0),Vh(),Q_(!0),Oi(),tl(.016)}function rx(){he==="loading"&&(!We||!qn||(el(),Zc(),qn.applyTheme(Jn.theme),rs("title"),ie.setMode("title"),Cr=!0,q.boot.classList.add("is-done"),setTimeout(()=>{q.boot.style.display="none"},900)))}function xi(){!We||!qn||(Fn(),Gh(),el(),qn.applyTheme(Jn.theme),Cr=!1,rs("playing"),ie.setPaused(!1),ie.setMode("battle"),ie.setIntensity(.3),ie.play("uiClick"))}function Ga(){he!=="playing"||zt.bossDefeated||(Xs(),q.pauseWave.textContent=`${kh(zt.waveIndex)} / ${zh()}`,q.pauseScore.textContent=String(Zt.score),q.pause.hidden=!1,rs("paused"),ie.setPaused(!0),ie.play("uiBack"),setTimeout(()=>ht("btn-resume")?.focus({preventScroll:!0}),60))}function gr(){he==="paused"&&(q.pause.hidden=!0,Xs(),rs("playing"),ie.setPaused(!1),ie.play("uiClick"))}function Wa(){Gh(),ie.setPaused(!1),ie.setMode("title"),el(),Zc(),qn&&qn.applyTheme(Jn.theme),Cr=!1,rs("title"),ie.play("uiBack")}function qa(){Fn(),Fi(),q.audioModal.hidden=!1,ie.play("uiClick")}function Xa(){q.audioModal.hidden||(q.audioModal.hidden=!0,ie.play("uiBack"))}function ax(){he!=="defeat"&&(Xs(),rs("defeat"),ie.setPaused(!1),ie.setMode("defeat"),q.retryWave.textContent=`${Ur[Math.max(0,zt.waveIndex)]} / V`,q.retryKills.textContent=String(Zt.kills),q.retryScore.textContent=String(Zt.score),q.retry.hidden=!1,jc(),setTimeout(()=>ht("btn-retry-again")?.focus({preventScroll:!0}),80))}function ox(){if(he==="victory")return;Xs(),rs("victory"),ie.setPaused(!1),ie.setMode("victory");const n=Math.floor(Rr/60),t=Math.floor(Rr%60);q.victoryTime.textContent=`${String(n).padStart(2,"0")}:${String(t).padStart(2,"0")}`,q.victoryKills.textContent=String(Zt.kills),q.victoryChain.textContent=String(Zt.bestChain),q.victoryScore.textContent=String(Zt.score);const e=Zt.score>=6200?"S":Zt.score>=4800?"A":Zt.score>=3400?"B":"C";q.victoryRank.textContent=e,q.victory.hidden=!1,jc(),setTimeout(()=>ht("btn-victory-again")?.focus({preventScroll:!0}),80)}let Pr=null;function qh(){Pr=null,Ze.joyX=0,Ze.joyY=0,q.joystick.classList.remove("is-active"),q.joystickKnob.style.transform="translate(0px, 0px)"}function Xs(){$n.clear(),Ze.joyX=0,Ze.joyY=0,Ze.attackKey=!1,Ze.attackPointer=!1,Ze.attackTouch=!1,qh(),q.btnAttack.classList.remove("is-pressed"),q.btnDash.classList.remove("is-pressed")}function Au(){return Ze.attackKey||Ze.attackPointer||Ze.attackTouch}function Xh(){let n=Ze.joyX,t=Ze.joyY;($n.has("KeyA")||$n.has("ArrowLeft"))&&(n-=1),($n.has("KeyD")||$n.has("ArrowRight"))&&(n+=1),($n.has("KeyW")||$n.has("ArrowUp"))&&(t-=1),($n.has("KeyS")||$n.has("ArrowDown"))&&(t+=1);const e=Math.hypot(n,t);return e>1&&(n/=e,t/=e),{x:n,z:t,active:e>.12}}function cx(n){const t=n.code;if((t==="Space"||t.startsWith("Arrow"))&&n.preventDefault(),!n.repeat){if(Fn(),t==="KeyM"){Ha();return}if(t==="Escape"||t==="KeyP"){if(!q.audioModal.hidden){Xa();return}he==="playing"?Ga():he==="paused"&&gr();return}if(q.audioModal.hidden){if(t==="Space"||t==="KeyJ"){if(he==="title"){xi();return}if(he==="paused"){gr();return}if(he==="defeat"||he==="victory"){xi();return}he==="playing"&&(Ze.attackKey=!0,sl());return}if(t==="Enter"){he==="title"||he==="defeat"||he==="victory"?xi():he==="paused"&&gr();return}if(t==="ShiftLeft"||t==="ShiftRight"||t==="KeyK"){he==="playing"&&Jh();return}if(t==="KeyR"&&(he==="paused"||he==="defeat"||he==="victory")){xi();return}he==="playing"&&$n.add(t)}}}function lx(n){$n.delete(n.code),(n.code==="Space"||n.code==="KeyJ")&&(Ze.attackKey=!1)}window.addEventListener("keydown",cx);window.addEventListener("keyup",lx);window.addEventListener("blur",Xs);document.addEventListener("visibilitychange",()=>{document.hidden&&he==="playing"&&!zt.bossDefeated&&Ga()});q.canvas.addEventListener("pointerdown",n=>{n.pointerType==="mouse"&&n.button!==0||(Fn(),he==="playing"&&(n.preventDefault(),Ze.attackPointer=!0,sl()))});window.addEventListener("pointerup",()=>{Ze.attackPointer=!1});q.canvas.addEventListener("pointercancel",()=>{Ze.attackPointer=!1});q.canvas.addEventListener("contextmenu",n=>n.preventDefault());function Yh(n){const t=q.joystick.getBoundingClientRect(),e=t.left+t.width/2,i=t.top+t.height/2,s=t.width*.31;let r=n.clientX-e,a=n.clientY-i;const o=Math.hypot(r,a);o>s&&(r=r/o*s,a=a/o*s),Ze.joyX=r/s,Ze.joyY=a/s,q.joystickKnob.style.transform=`translate(${r.toFixed(1)}px, ${a.toFixed(1)}px)`}q.joystick.addEventListener("pointerdown",n=>{if(!(n.pointerType==="mouse"&&n.button!==0)){n.preventDefault(),Fn(),Pr=n.pointerId;try{q.joystick.setPointerCapture(n.pointerId)}catch{}q.joystick.classList.add("is-active"),Yh(n)}});q.joystick.addEventListener("pointermove",n=>{n.pointerId===Pr&&(n.preventDefault(),Yh(n))});const nl=n=>{Pr!==null&&n.pointerId!==Pr||qh()};q.joystick.addEventListener("pointerup",nl);q.joystick.addEventListener("pointercancel",nl);q.joystick.addEventListener("lostpointercapture",nl);let Aa=null;q.btnAttack.addEventListener("pointerdown",n=>{if(!(n.pointerType==="mouse"&&n.button!==0)&&(n.preventDefault(),Fn(),he==="playing")){Aa=n.pointerId;try{q.btnAttack.setPointerCapture(n.pointerId)}catch{}q.btnAttack.classList.add("is-pressed"),Ze.attackTouch=!0,sl()}});const il=n=>{Aa!==null&&n.pointerId!==Aa||(Aa=null,Ze.attackTouch=!1,q.btnAttack.classList.remove("is-pressed"))};q.btnAttack.addEventListener("pointerup",il);q.btnAttack.addEventListener("pointercancel",il);q.btnAttack.addEventListener("lostpointercapture",il);q.btnAttack.addEventListener("contextmenu",n=>n.preventDefault());q.btnDash.addEventListener("pointerdown",n=>{n.pointerType==="mouse"&&n.button!==0||(n.preventDefault(),Fn(),q.btnDash.classList.add("is-pressed"),setTimeout(()=>q.btnDash.classList.remove("is-pressed"),150),he==="playing"&&Jh())});q.btnDash.addEventListener("contextmenu",n=>n.preventDefault());ht("btn-play").addEventListener("click",xi);ht("btn-title-audio").addEventListener("click",qa);ht("btn-title-mute").addEventListener("click",Ha);q.btnHudPause.addEventListener("click",Ga);ht("btn-hud-mute").addEventListener("click",Ha);ht("btn-resume").addEventListener("click",gr);ht("btn-pause-retry").addEventListener("click",xi);q.pauseAudio.addEventListener("click",qa);ht("btn-pause-quit").addEventListener("click",Wa);ht("btn-retry-again").addEventListener("click",xi);ht("btn-retry-audio").addEventListener("click",qa);ht("btn-retry-title").addEventListener("click",Wa);ht("btn-victory-again").addEventListener("click",xi);ht("btn-victory-audio").addEventListener("click",qa);ht("btn-victory-title").addEventListener("click",Wa);ht("btn-audio-x").addEventListener("click",Xa);ht("btn-audio-close").addEventListener("click",Xa);q.audioModal.addEventListener("pointerdown",n=>{n.target===q.audioModal&&Xa()});q.btnMuteAll.addEventListener("click",Ha);q.btnMusicToggle.addEventListener("click",()=>{Fn(),ze.music=!ze.music,qs(),Nr(),Fi(),$c("uiClick")});q.btnSfxToggle.addEventListener("click",()=>{Fn(),ze.sfx=!ze.sfx,qs(),Nr(),Fi(),ze.sfx&&ie.play("uiClick")});q.sliderMusic.addEventListener("input",()=>{ze.musicVol=Number(q.sliderMusic.value)/100,qs(),Nr(),Fi()});q.sliderSfx.addEventListener("input",()=>{ze.sfxVol=Number(q.sliderSfx.value)/100,qs(),Nr(),Fi()});q.sliderSfx.addEventListener("change",()=>$c("pickup"));document.querySelectorAll("[data-sfx]").forEach(n=>{n.addEventListener("click",()=>$c("uiClick"))});window.addEventListener("pointerdown",Fn,{capture:!0});const Ru={};function Nn(n,t=.04){const e=performance.now()/1e3;(Ru[n]??-10)>e-t||(Ru[n]=e,ie.play(n))}function Bn(n,t=0){const e=Math.max(.2,l_-t),i=Math.hypot(n.x,n.z);i>e&&(n.x=n.x/i*e,n.z=n.z/i*e)}function Cu(){let n=0;for(const t of ln)t.state!=="dead"&&n++;return n}function ux(n,t){let e=null,i=1/0;for(const s of ln){if(s.state==="dead")continue;const r=Math.hypot(s.pos.x-n.x,s.pos.z-n.z)-s.radius*.75;if(r>t)continue;const a=s.state==="spawn"?1.2:0;r+a<i&&(i=r+a,e=s)}return e}function Ua(n,t={}){const e=Ch[n],i=C_(n);Un.add(i.group);let s=t.x,r=t.z;if(s===void 0||r===void 0)if(n==="boss")s=0,r=-4.4;else for(let h=0;h<14;h++){const u=Math.random()*Ar,f=6.6+Math.random()*4;if(s=Math.cos(u)*f,r=Math.sin(u)*f,Math.hypot(s-ut.pos.x,r-ut.pos.z)>4.8)break}const a=new L(s,0,r);Bn(a,e.radius*.6+.1);const o=Math.atan2(ut.pos.x-a.x,ut.pos.z-a.z),c=n==="boss"?.95:.55,l={type:n,cfg:e,model:i,pos:a,facing:o,radius:e.radius,hp:e.hp,maxHp:e.hp,state:"spawn",stateT:0,spawnT:0,spawnDur:c,cooldown:.5+Math.random()*.65,hitFlash:0,deadT:0,knock:new L,attackType:"swipe",windupDur:.5,strikeDur:.16,recoverDur:e.recover,attackRadius:e.range,damage:e.damage,hitDone:!1,moved:!1,attackCount:0,slamNext:!0,summon1:!1,summon2:!1,trailAcc:0,lungeStart:new L,lungeEnd:new L};return i.group.position.copy(a),i.group.rotation.y=o,Ph(i,1,!1),ln.push(l),n==="boss"?(Zt.boss=l,$t.bossLag=1,Wt.ring(a,{color:16727434,from:.4,to:4.3,duration:.9,thickness:.1,opacity:.85,ease:"out",height:.055}),Wt.ring(a,{color:11563263,from:4.3,to:.45,duration:.9,thickness:.05,opacity:.55,ease:"in",height:.06}),Wt.sparkBurst({x:a.x,y:1.2,z:a.z},{count:36,color:16732058,color2:11563263,speed:8,size:.5,life:.9,gravity:-4,up:.6,radius:.5}),Wt.puff(a,{count:14,color:5914010,color2:1905720,size:2,life:1,up:.8,radius:1.6,alpha:.35,speed:3}),Nn("bossRoar",.3),ri(.95),tl(.016)):(Wt.ring(a,{color:16732058,from:.2,to:1.5,duration:c,thickness:.16,opacity:.8,height:.05}),Wt.sparkBurst({x:a.x,y:1,z:a.z},{count:10,color:16732058,color2:10185727,speed:3.2,size:.28,life:.6,gravity:-2,up:.4,radius:.35}),Wt.puff(a,{count:5,color:4862848,color2:1708595,size:.9,life:.7,up:.4,radius:.35,alpha:.28}),Nn("portal",.26),Nn("spawnPop",.12)),Oi(),l}function hx(n){n.state="windup",n.stateT=0,n.hitDone=!1,n.attackCount++;const t=new L(n.pos.x,0,n.pos.z);if(n.type==="boss"){const e=n.hp/n.maxHp<.34,i=n.attackCount===1?!0:n.slamNext;n.slamNext=!i,n.attackType=i?"slam":"swipe",n.windupDur=(i?1:.74)*(e?.86:1),n.strikeDur=i?.2:.16,n.recoverDur=(i?.95:.64)*(e?.85:1),n.attackRadius=i?4.15:3.3,n.damage=i?22:16,Wt.ring(t,{color:i?16727434:16747093,from:.35,to:n.attackRadius,duration:n.windupDur,thickness:i?.075:.1,opacity:.82,ease:"in",height:.056}),i&&Wt.ring(t,{color:16765149,from:n.attackRadius,to:.55,duration:n.windupDur,thickness:.035,opacity:.55,ease:"in",height:.06}),ie.play("telegraph");return}if(n.type==="stalker"){n.attackType="lunge";const e=ut.pos.x-n.pos.x,i=ut.pos.z-n.pos.z,s=Math.hypot(e,i)||1,r=Math.min(1,7.2/s);n.lungeStart.copy(n.pos),n.lungeEnd.set(n.pos.x+e*r,0,n.pos.z+i*r),Bn(n.lungeEnd,.4),n.facing=Math.atan2(e,i),n.attackRadius=1.72,n.damage=n.cfg.damage,n.windupDur=.46,n.strikeDur=.14,n.recoverDur=n.cfg.recover,Wt.ring(n.lungeEnd,{color:16733304,from:.25,to:n.attackRadius,duration:n.windupDur,thickness:.12,opacity:.75,ease:"in",height:.058}),Nn("telegraph",.22);return}n.attackType="swipe",n.type==="brute"?(n.attackRadius=2.6,n.windupDur=.8,n.strikeDur=.17,n.recoverDur=n.cfg.recover,n.damage=n.cfg.damage,Wt.ring(t,{color:16742989,from:.25,to:n.attackRadius,duration:n.windupDur,thickness:.1,opacity:.72,ease:"in",height:.056})):(n.attackRadius=2.05,n.windupDur=.54,n.strikeDur=.16,n.recoverDur=n.cfg.recover,n.damage=n.cfg.damage,Wt.ring(t,{color:16732058,from:.25,to:n.attackRadius,duration:n.windupDur,thickness:.15,opacity:.64,ease:"in",height:.055})),Nn("telegraph",.3)}function fx(n){n.state="strike",n.stateT=0,n.hitDone=!1,n.trailAcc=0;const t=n.pos;n.type==="boss"&&n.attackType==="slam"?(ie.play("bossSlam"),Nn("shockwave",.1),ri(1.15),Wt.ring(t,{color:16735133,from:.5,to:4.7,duration:.52,thickness:.1,opacity:1,ease:"out",height:.058}),Wt.ring(t,{color:16766624,from:.2,to:3.2,duration:.36,thickness:.2,opacity:.85,ease:"out",height:.064}),Wt.ring(t,{color:16756936,from:4.3,to:.6,duration:.45,thickness:.045,opacity:.6,ease:"in",height:.066}),Wt.sparkBurst({x:t.x,y:.35,z:t.z},{count:40,color:16732058,color2:16765562,speed:10,size:.45,life:.65,gravity:-5,up:.6,radius:1}),Wt.puff(t,{count:18,color:7031461,color2:2102328,size:2.2,life:1.1,up:.9,radius:2.4,alpha:.32,speed:4})):n.type==="boss"?(ie.play("swing1"),ri(.5),Wt.slash(t,n.facing,0,16739226),Wt.sparkBurst({x:t.x+Math.sin(n.facing)*2.3,y:1.5,z:t.z+Math.cos(n.facing)*2.3},{count:14,color:16735133,color2:16766624,speed:5,size:.36,life:.45,gravity:-5,up:.3,radius:.7})):n.type==="brute"?(ie.play("swing1"),ri(.34),Wt.ring(t,{color:16751196,from:.4,to:n.attackRadius,duration:.28,thickness:.18,opacity:.7,height:.058}),Wt.puff(t,{count:8,color:14264717,color2:8016750,size:1.1,life:.55,up:.4,radius:.9,alpha:.3,speed:2.6})):n.type==="grunt"?(Nn("swing0",.08),Wt.ring(t,{color:16739227,from:.5,to:n.attackRadius,duration:.22,thickness:.22,opacity:.5,height:.058})):Wt.puff(t,{count:5,color:9268960,color2:2759503,size:.8,life:.4,up:.3,radius:.3,alpha:.25})}function dx(n){if(!ut.alive)return;let t=n.pos.x,e=n.pos.z;n.type==="stalker"&&(t=n.lungeEnd.x,e=n.lungeEnd.z),Math.hypot(ut.pos.x-t,ut.pos.z-e)<=n.attackRadius+.32&&Rc(n.damage,As.set(t,0,e))}function Pu(n,t){for(let e=ln.length-1;e>=0;e--){const i=ln[e],s=i.model;if(i.hitFlash=Math.max(0,i.hitFlash-n*5.2),i.state==="dead"){i.deadT+=n;const c=Math.min(1,i.deadT/.42);s.group.position.copy(i.pos),yu(s,n,t,{attack:-1,hit:i.hitFlash,dead:c,spawn:1,moving:0,idle:0}),i.deadT>.56&&(Un.remove(s.group),Lh(s),ln.splice(e,1));continue}i.knock.lengthSq()>.02&&(i.pos.x+=i.knock.x*n,i.pos.z+=i.knock.z*n,i.knock.multiplyScalar(Math.exp(-10*n)),Bn(i.pos,i.cfg.radius*.5));let r=0,a=-1,o=1;if(i.state==="spawn")i.spawnT+=n,o=Math.min(1,i.spawnT/i.spawnDur),i.spawnT>=i.spawnDur&&(i.state="chase",i.stateT=0,i.cooldown=.3+Math.random()*.5);else if(zt.bossDefeated)i.facing=ar(i.facing,Math.atan2(ut.pos.x-i.pos.x,ut.pos.z-i.pos.z),1-Math.exp(-3*n));else if(i.state==="chase"){const c=ut.pos.x-i.pos.x,l=ut.pos.z-i.pos.z,h=Math.hypot(c,l)||1,u=Math.atan2(c,l);i.facing=ar(i.facing,u,1-Math.exp(-7*n)),i.cooldown-=n,i.stateT+=n;const f=i.type==="boss"?i.cfg.range*.82:i.radius+.88;if(h>f&&ut.alive){let d=i.cfg.speed;i.type==="boss"&&i.hp/i.maxHp<.34&&(d*=1.3),ut.alive||(d*=.3);const g=i.type==="stalker"?Math.sin(t*1.3+i.attackCount*2.1+i.spawnT)*.35:0,_=c/h,m=l/h,p=_-m*g,b=m+_*g,M=Math.hypot(p,b)||1;i.pos.x+=p/M*d*n,i.pos.z+=b/M*d*n,Bn(i.pos,i.radius*.45),r=1}ut.alive&&h<=i.cfg.range+.36&&i.cooldown<=0&&hx(i)}else if(i.state==="windup")i.stateT+=n,i.facing=ar(i.facing,Math.atan2(ut.pos.x-i.pos.x,ut.pos.z-i.pos.z),1-Math.exp(-(i.type==="stalker"||i.attackType==="lunge"?0:2.6)*n)),a=Math.min(.35,i.stateT/i.windupDur*.35),i.stateT>=i.windupDur&&fx(i);else if(i.state==="strike"){i.stateT+=n;const c=Math.min(1,i.stateT/i.strikeDur);if(a=.35+c*.27,i.type==="stalker"){const l=1-Math.pow(1-c,2.4);for(i.pos.x=Qt.lerp(i.lungeStart.x,i.lungeEnd.x,l),i.pos.z=Qt.lerp(i.lungeStart.z,i.lungeEnd.z,l),i.trailAcc+=n;i.trailAcc>.02;)i.trailAcc-=.02,Wt.sparkBurst({x:i.pos.x,y:1,z:i.pos.z},{count:2,color:16733304,color2:10185727,speed:1.2,size:.28,life:.3,gravity:0,up:.1,radius:.35}),Wt.puff(i.pos,{count:1,color:5520012,color2:1905718,size:.7,life:.32,up:.2,radius:.2,alpha:.22,speed:.6});c>=1&&Bn(i.pos,i.radius*.45)}else i.type==="boss"&&i.attackType;!i.hitDone&&i.stateT>=(i.attackType==="slam"?.1:.06)&&(i.hitDone=!0,dx(i)),i.stateT>=i.strikeDur&&(i.type==="boss"&&i.attackType,i.state="recover",i.stateT=0)}else if(i.state==="recover"&&(i.stateT+=n,a=.62+Math.min(1,i.stateT/i.recoverDur)*.38,i.stateT>=i.recoverDur)){i.state="chase",i.stateT=0;let c=i.cfg.cooldown*(.82+Math.random()*.36);i.type==="boss"&&i.hp/i.maxHp<.34&&(c*=.72),i.cooldown=c}(i.state==="chase"||i.state==="recover")&&ut.alive&&!zt.bossDefeated&&(i.facing=ar(i.facing,Math.atan2(ut.pos.x-i.pos.x,ut.pos.z-i.pos.z),1-Math.exp(-3.5*n))),s.group.position.copy(i.pos),s.group.rotation.y=i.facing,yu(s,n,t,{attack:a,hit:i.hitFlash,dead:0,spawn:o,moving:r,idle:1})}for(let e=0;e<ln.length;e++){const i=ln[e];if(!(i.state==="dead"||i.state==="spawn"))for(let s=e+1;s<ln.length;s++){const r=ln[s];if(r.state==="dead"||r.state==="spawn"||i.type==="boss"&&r.type==="boss")continue;let a=r.pos.x-i.pos.x,o=r.pos.z-i.pos.z,c=Math.hypot(a,o);const l=i.radius*.8+r.radius*.8;if(c>=l)continue;c<.001&&(a=Math.random()-.5,o=Math.random()-.5,c=Math.hypot(a,o)||1);const h=(l-c)*.5,u=a/c,f=o/c;i.type==="boss"?(r.pos.x+=u*h*2,r.pos.z+=f*h*2):r.type==="boss"?(i.pos.x-=u*h*2,i.pos.z-=f*h*2):(i.pos.x-=u*h,i.pos.z-=f*h,r.pos.x+=u*h,r.pos.z+=f*h),Bn(i.pos,i.radius*.45),Bn(r.pos,r.radius*.45)}}if(ut.alive&&!zt.bossDefeated)for(const e of ln){if(e.type==="boss"||e.state==="dead"||e.state==="spawn"||e.state==="strike")continue;let i=e.pos.x-ut.pos.x,s=e.pos.z-ut.pos.z,r=Math.hypot(i,s);const a=e.radius+.85;r>=a||(r<.001&&(i=Math.sin(e.facing),s=Math.cos(e.facing),r=1),e.pos.x=ut.pos.x+i/r*a,e.pos.z=ut.pos.z+s/r*a,Bn(e.pos,e.radius*.45))}}function Kh(n,t,e){if(n.state==="dead"||n.state==="spawn"&&n.spawnT<n.spawnDur*.5)return!1;const i=e===2;n.hp=Math.max(0,n.hp-t),n.hitFlash=1;const s=n.pos.x-ut.pos.x,r=n.pos.z-ut.pos.z,a=Math.hypot(s,r)||1,o=n.type==="boss"?1.3:n.type==="brute"?7.2:i?16:12.5;n.knock.x+=s/a*o,n.knock.z+=r/a*o;const c=n.type==="boss"?2.2:n.type==="brute"?1.55:n.type==="stalker"?1.35:1.15;if(si.set(n.pos.x,c,n.pos.z),Wt.impact(si,i?16765562:8255999,i?1.5:1),Va(si,String(t),i?"is-crit":"",14),n.hp<=0)return n.type==="boss"?px(n):$h(n,e),!0;if(Ph(n.model,n.hp/n.maxHp,n.state==="windup"||n.state==="strike"),Nn(n.cfg.hitSound,.045),n.type==="boss"){const l=n.hp/n.maxHp;!n.summon1&&l<=.66&&(n.summon1=!0,Lu(n,["stalker","grunt"])),!n.summon2&&l<=.33&&(n.summon2=!0,Lu(n,["stalker","brute"]))}return!0}function Lu(n,t){ri(.6),Nn("bossRoar",.4);const e=Math.random()*Ar;t.forEach((i,s)=>{const r=e+s/t.length*Ar,a=3.6+Math.random()*.9;Ua(i,{x:n.pos.x+Math.cos(r)*a,z:n.pos.z+Math.sin(r)*a})}),Qc("THE REGENT SUMMONS THE RIFT",1700),Oi()}function $h(n,t=0,e=!1){if(n.state==="dead")return;n.state="dead",n.deadT=0,n.hp=0,n.knock&&n.knock.set(0,0,0),n.model.bar&&(n.model.bar.sprite.visible=!1),Zt.kills++;const i=1+Math.min(Zt.chain,30)*.05,s=Math.round(n.cfg.score*i);Zt.score+=s;const r=(n.model.bar?n.cfg.barY:4.4)+.35;Va(si.set(n.pos.x,r,n.pos.z),`+${s}`,"is-score",12),Wt.sparkBurst({x:n.pos.x,y:r-.6,z:n.pos.z},{count:n.type==="brute"?24:14,color:16739229,color2:10217727,speed:n.type==="brute"?7:5,size:.34,life:.65,gravity:-7,up:.7,radius:.5}),Wt.puff(n.pos,{count:n.type==="brute"?10:6,color:7230120,color2:2366020,size:n.type==="brute"?1.5:1,life:.8,up:.6,radius:.6,alpha:.3}),Wt.ring(n.pos,{color:n.type==="brute"?16756842:16735130,from:.3,to:n.type==="brute"?2.8:1.8,duration:.38,thickness:.2,opacity:.6,height:.06}),ri(n.type==="brute"?.55:.24),e?Nn("enemyDie",.1):Nn("enemyDie",.035),Zh(n),Or(),Oi()}function Zh(n){const t=n.type==="boss"?12:n.type==="brute"?5:(n.type==="stalker",2);for(let e=0;e<t;e++){const i=n.type==="boss"?2+Math.floor(Math.random()*3):1+Math.floor(Math.random()*2);Lo(n.pos.x,n.pos.z,"aether",i)}n.type==="brute"?Lo(n.pos.x,n.pos.z,"heal",16):n.type!=="boss"&&Math.random()<.07&&Lo(n.pos.x,n.pos.z,"heal",12)}function px(n){if(n.state==="dead")return;n.state="dead",n.deadT=0,n.hp=0,n.knock.set(0,0,0),Zt.kills++;const t=Math.round(n.cfg.score*(1+Math.min(Zt.chain,30)*.05));Zt.score+=t,si.set(n.pos.x,3.6,n.pos.z),Wt.ring(n.pos,{color:16727434,from:.5,to:7.2,duration:.85,thickness:.08,opacity:1,ease:"out",height:.06}),Wt.ring(n.pos,{color:16765562,from:.3,to:4.6,duration:.7,thickness:.14,opacity:.9,ease:"out",height:.066}),Wt.ring(n.pos,{color:10217727,from:6.2,to:.8,duration:.75,thickness:.05,opacity:.7,ease:"in",height:.07}),Wt.sparkBurst({x:n.pos.x,y:2.2,z:n.pos.z},{count:60,color:16732058,color2:16769952,speed:11,size:.52,life:1.05,gravity:-5,up:.7,radius:1.2}),Wt.sparkBurst({x:n.pos.x,y:2.6,z:n.pos.z},{count:34,color:9435903,color2:16777215,speed:7,size:.4,life:1.2,gravity:-2,up:.7,radius:1}),Wt.puff(n.pos,{count:24,color:7228590,color2:1774136,size:2.6,life:1.3,up:.9,radius:2.2,alpha:.36,speed:4.2}),ri(1.7),Ui=.13,ie.play("bossDie"),Va(si,`+${t}`,"is-score",8),Zh(n),Or(),mx(n)}function mx(n){if(!zt.bossDefeated){zt.bossDefeated=!0,zt.wavePhase="bossDeath",zt.victoryTimer=2.05,zt.queue.length=0,ut.attack=null,ut.buffered=!1,ut.dashT=0,ut.knock.set(0,0,0),ut.iframes=2,ut.victoryT=.001,Zt.chain=0,Zt.comboTimer=0,kr(!0),q.combo.classList.remove("is-active");for(const t of ln)t!==n&&t.state!=="dead"&&$h(t,2,!0);ie.setMode("victory"),Nn("waveClear",.1),Qc("THE HOLLOW REGENT IS UNDONE",2e3),Oi()}}function sl(){he!=="playing"||!ut.alive||zt.bossDefeated||(ut.attack?(ut.attack.t>ut.attack.dur*.28,ut.buffered=!0):ut.attackRecover<=0&&ut.dashT<=0&&Ac())}function Ac(){const n=ut;if(he!=="playing"||!n.alive||zt.bossDefeated||n.dashT>0)return;const t=n.graceTimer>0?(n.lastCombo+1)%3:0;n.lastCombo=t,n.buffered=!1,n.attack={t:0,dur:t===2?.44:.34,hitAt:t===2?.15:.115,combo:t,hitDone:!1};const e=ux(n.pos,5.3);e?n.facing=Math.atan2(e.pos.x-n.pos.x,e.pos.z-n.pos.z):n.moveBlend>.15&&(n.facing=Math.atan2(n.moveX,n.moveZ)),ie.play(`swing${t}`)}function gx(n){const t=ut,e=n.combo,i=t.facing;Wt.slash(new L(t.pos.x,0,t.pos.z),i,e,8255999);const s=e===2?3.3:2.95,r=e===2?Math.PI:1.2;let a=0;for(const o of ln.slice()){if(o.state==="dead"||o.state==="spawn"&&o.spawnT<o.spawnDur*.5)continue;const c=o.pos.x-t.pos.x,l=o.pos.z-t.pos.z,h=Math.hypot(c,l);if(h-o.radius>s)continue;if(e!==2&&h>1.15){let f=Math.atan2(c,l)-i;f=Math.atan2(Math.sin(f),Math.cos(f));const d=Math.min(.75,Math.atan2(o.radius*.75,Math.max(h,.6)));if(Math.abs(f)>r+d)continue}const u=[20,22,38][e];Kh(o,u,e)&&a++}if(a>0&&(Zt.chain+=a,Zt.comboTimer=2.8,Zt.chain>Zt.bestChain&&(Zt.bestChain=Zt.chain),kr(),Ui=Math.max(Ui,e===2?.07:.035),ri(e===2?.55:.28),e===2)){const o=new L(t.pos.x,0,t.pos.z);Wt.ring(o,{color:16766602,from:.45,to:4.2,duration:.4,thickness:.09,opacity:.85,ease:"out",height:.058}),Wt.ring(o,{color:8255999,from:.2,to:2.7,duration:.34,thickness:.18,opacity:.7,ease:"out",height:.062}),Wt.sparkBurst({x:t.pos.x,y:1.2,z:t.pos.z},{count:24,color:16766602,color2:8255999,speed:8.5,size:.36,life:.55,gravity:-5,up:.5,radius:1})}}function Jh(){const n=ut;if(he!=="playing"||!n.alive||zt.bossDefeated||n.dashT>0||n.dashCd>0)return;const t=Xh();let e,i;t.active?(e=t.x,i=t.z):(e=Math.sin(n.facing),i=Math.cos(n.facing));const s=Math.hypot(e,i)||1;n.dashDir.set(e/s,0,i/s),n.dashT=Uh,n.dashCd=Tc,n.iframes=Math.max(n.iframes,.4),n.trailAcc=0,n.attack=null,n.buffered=!1,n.facing=Math.atan2(n.dashDir.x,n.dashDir.z),ie.play("dash"),Wt.puff(n.pos,{count:8,color:11466495,color2:5983428,size:1,life:.45,speed:2.8,up:.3,radius:.4,alpha:.3}),Wt.ring(n.pos,{color:8255999,from:.4,to:1.75,duration:.3,thickness:.16,opacity:.7,height:.058}),ri(.16)}function Rc(n,t){const e=ut;if(he!=="playing"||!e.alive||zt.bossDefeated||e.iframes>0||e.dashT>0)return;e.hp=Math.max(0,e.hp-n),e.iframes=.82,e.hurtT=.42;const i=e.pos.x-t.x,s=e.pos.z-t.z,r=Math.hypot(i,s)||1;e.knock.set(i/r*8,0,s/r*8),Zt.chain=0,Zt.comboTimer=0,kr(!0),q.combo.classList.remove("is-active"),_i=1,ri(.7),si.set(e.pos.x,1.3,e.pos.z),Wt.impact(si,16739197,1.2),Wt.sparkBurst({x:e.pos.x,y:1.15,z:e.pos.z},{count:12,color:16735086,color2:16765142,speed:5.2,size:.3,life:.45,gravity:-8,up:.5,radius:.35}),Wt.ring(e.pos,{color:16735086,from:.3,to:1.8,duration:.36,thickness:.16,opacity:.7,height:.06}),ie.play("hurt"),Fr(),e.hp<=0&&(e.alive=!1,e.deadT=0,e.deathTimer=1.4,e.attack=null,e.buffered=!1,e.dashT=0,e.victoryT=0,e.knock.set(0,0,0),ie.setIntensity(.18))}function Iu(n,t){const e=ut;if(e.iframes=Math.max(0,e.iframes-n),e.hurtT=Math.max(0,e.hurtT-n),e.dashCd=Math.max(0,e.dashCd-n),e.attackRecover=Math.max(0,e.attackRecover-n),e.graceTimer=Math.max(0,e.graceTimer-n),e.knock.lengthSq()>.01&&(e.pos.x+=e.knock.x*n,e.pos.z+=e.knock.z*n,e.knock.multiplyScalar(Math.exp(-8*n))),!e.alive){e.deadT+=n,e.deathTimer-=n,e.attack=null,e.dashT=0,e.moveBlend=Ce(e.moveBlend,0,8,n),Bn(e.pos,va),We.root.rotation.y=e.facing,Ta(We,n,{time:t,move:0,attack:null,dash:0,hurt:0,dead:Math.min(1,e.deadT/.85),victory:0,blocking:0}),e.deathTimer<=0&&ax();return}if(zt.bossDefeated){e.victoryT+=n,e.moveBlend=Ce(e.moveBlend,0,10,n),e.attack=null,e.dashT=0,Bn(e.pos,va),We.root.rotation.y=e.facing,Ta(We,n,{time:t,move:0,attack:null,dash:0,hurt:0,dead:0,victory:1,blocking:0});return}if(e.dashT>0){e.dashT-=n;const i=23*n;for(e.pos.x+=e.dashDir.x*i,e.pos.z+=e.dashDir.z*i,e.trailAcc+=n;e.trailAcc>.024;)e.trailAcc-=.024,Wt.puff(e.pos,{count:1,color:11466495,color2:5983428,size:.9,life:.34,speed:.6,up:.25,radius:.25,alpha:.26}),Wt.sparkBurst({x:e.pos.x,y:1+Math.random()*.6,z:e.pos.z},{count:2,color:8255999,color2:16777215,speed:1.6,size:.26,life:.28,gravity:0,up:.2,radius:.35});e.dashT<=0&&(e.dashT=0,Wt.ring(e.pos,{color:8255999,from:.5,to:1.4,duration:.24,thickness:.16,opacity:.6,height:.058}))}else{const i=Xh();e.moveX=i.x,e.moveZ=i.z;let s=6.35;e.attack&&(s*=.16),i.active&&(e.pos.x+=i.x*s*n,e.pos.z+=i.z*s*n,e.attack||(e.facing=ar(e.facing,Math.atan2(i.x,i.z),1-Math.exp(-16*n)))),e.moveBlend=Ce(e.moveBlend,i.active?1:0,13,n)}if(Bn(e.pos,va),e.attack){if(e.attack.t+=n,e.attack.t>.05&&e.attack.t<e.attack.dur*.82){const i=e.attack.t/e.attack.dur,s=e.attack.combo===1?1:-1,r=e.facing+s*(1.1-i*2.1),a=e.attack.combo===2?2.05:1.85;Wt.sparkBurst({x:e.pos.x+Math.sin(r)*a,y:1.25+e.attack.combo*.03,z:e.pos.z+Math.cos(r)*a},{count:1,color:8255999,color2:16777215,speed:1.2,size:.24,life:.26,gravity:0,up:.1,radius:.18})}!e.attack.hitDone&&e.attack.t>=e.attack.hitAt&&(e.attack.hitDone=!0,gx(e.attack)),e.attack.t>=e.attack.dur&&(e.attack=null,e.attackRecover=.045,e.graceTimer=.62,(e.buffered||Au())&&e.alive&&!zt.bossDefeated&&(e.buffered=!1,Ac()))}else(Au()||e.buffered)&&e.attackRecover<=0&&e.dashT<=0&&(e.buffered=!1,Ac());Bn(e.pos,va),We.root.rotation.y=e.facing,Ta(We,n,{time:t,move:e.dashT>0?0:e.moveBlend,attack:e.attack?{t:e.attack.t,dur:e.attack.dur,combo:e.attack.combo}:null,dash:e.dashT>0?e.dashT/Uh:0,hurt:e.hurtT,dead:0,victory:0,blocking:0}),e.iframes>0&&e.hurtT<.1&&(We.ring.material.opacity=.55+Math.sin(t*38)*.2)}const vx=new tn(.17,0),_x=new tn(.22,0),xx=new un({color:12450815,toneMapped:!1}),yx=new un({color:16765128,toneMapped:!1});function jh(n,t){Un.remove(n.root),n.glow.material.dispose?.();const e=t??Si.indexOf(n);e>=0&&Si.splice(e,1)}function Lo(n,t,e,i){Si.length>=64&&jh(Si[0]);const s=e==="heal",r=new G(s?_x:vx,s?yx:xx);r.scale.set(1,1.35,1);const a=cn(s?16744333:5236991,s?1.2:.95,.62),o=new ge;o.add(r,a);const c=Math.random()*Ar,l=1.6+Math.random()*2.4,h={root:o,mesh:r,glow:a,pos:new L(n+(Math.random()-.5)*.3,.9,t+(Math.random()-.5)*.3),vel:new L(Math.cos(c)*l,3.4+Math.random()*2.4,Math.sin(c)*l),age:0,value:i,kind:e,phase:Math.random()*Ar};return o.position.copy(h.pos),Un.add(o),Si.push(h),h}function Du(n,t){for(let e=Si.length-1;e>=0;e--){const i=Si[e];i.age+=n;const s=ut.pos.x-i.pos.x,r=.95-i.pos.y,a=ut.pos.z-i.pos.z,o=Math.hypot(s,r,a);if(i.age<.42)i.vel.y-=15*n,i.pos.addScaledVector(i.vel,n),i.pos.y<.32&&(i.pos.y=.32,i.vel.y=Math.abs(i.vel.y)*.42,i.vel.x*=.7,i.vel.z*=.7);else if(ut.alive&&o<16&&(o<6.4||i.age>2.4)){const c=8.5+Math.min(14,(i.age-.42)*12);mr.set(s,r,a).normalize().multiplyScalar(c),i.vel.lerp(mr,1-Math.exp(-10*n)),i.pos.addScaledVector(i.vel,n)}else i.vel.multiplyScalar(Math.exp(-2*n)),i.pos.addScaledVector(i.vel,n),i.pos.y=Ce(i.pos.y,.42+Math.sin(t*2.6+i.phase)*.1,5,n);i.root.position.copy(i.pos),i.mesh.rotation.y+=n*3.4,i.mesh.rotation.x=Math.sin(t*2+i.phase)*.3,i.glow.material.opacity=.5+Math.sin(t*5+i.phase)*.15,ut.alive&&o<.85&&(i.kind==="heal"?(ut.hp=Math.min(ci,ut.hp+i.value),Fr(),Wt.ring(ut.pos,{color:9306064,from:.3,to:1.8,duration:.38,thickness:.14,opacity:.8,height:.06}),Wt.sparkBurst({x:ut.pos.x,y:1.2,z:ut.pos.z},{count:12,color:9306064,color2:16777215,speed:3.2,size:.3,life:.6,gravity:-2,up:.7,radius:.4}),Va(mr.set(ut.pos.x,2.65,ut.pos.z),`+${i.value}`,"is-heal",8),ie.play("heal"),_i=Math.max(0,_i-.35)):(Zt.aether+=i.value,Zt.score+=20*i.value,Or(),Wt.sparkBurst({x:ut.pos.x,y:1.15,z:ut.pos.z},{count:5,color:8255999,color2:16777215,speed:2.6,size:.26,life:.36,gravity:-1,up:.5,radius:.25}),Nn("pickup",.05)),jh(i,e))}}function Qh(n){if(n<0||n>=WAVES.length)return;const t=WAVES[n];zt.waveIndex=n,zt.queue=t.queue.slice(),zt.wavePhase="fight",zt.spawnTimer=.2,zt.waveDelay=0;const e=n===WAVES.length-1;ie.setMode(e?"boss":"battle"),ie.setIntensity(e?.95:.32+n*.12),ex(`WAVE ${Ur[n]} OF V`,t.name,t.sub),ie.play("waveStart"),$t.foesShown=-1,Oi(),Fi()}function Mx(){zt.wavePhase="clear",zt.waveDelay=2.35;const n=200*(zt.waveIndex+1);Zt.score+=n,ut.alive&&(ut.hp=Math.min(ci,ut.hp+16),Fr(),_i=0),Wt.ring(ut.pos,{color:9306064,from:.4,to:3.4,duration:.6,thickness:.12,opacity:.8,height:.06}),Wt.ring(ut.pos,{color:16766602,from:.3,to:2.2,duration:.45,thickness:.18,opacity:.7,height:.064}),Wt.sparkBurst({x:ut.pos.x,y:1.4,z:ut.pos.z},{count:22,color:16766602,color2:9306064,speed:4.5,size:.32,life:.8,gravity:-2,up:.9,radius:.7}),ie.play("waveClear"),Or(),Qc(`WAVE ${Ur[zt.waveIndex]} CLEARED · +${n} RENOWN`,2e3),Oi()}function Sx(n){if(zt.bossDefeated){zt.victoryTimer-=n,zt.victoryTimer<=0&&ox();return}if(!ut.alive)return;if(zt.wavePhase==="idle"||zt.wavePhase==="clear"){zt.waveDelay-=n,zt.waveDelay<=0&&Qh(zt.waveIndex+1);return}if(zt.wavePhase!=="fight")return;zt.spawnTimer-=n;const t=zt.waveIndex===WAVES.length-1,e=t?1:7;if(zt.queue.length&&zt.spawnTimer<=0&&Cu()<e){const i=zt.queue.shift();i==="boss"?(Ua("boss"),zt.spawnTimer=1.3):(Ua(i),zt.spawnTimer=.56),Oi()}!zt.queue.length&&Cu()===0&&(t||Mx())}function Uu(n){Zt.chain>0&&(Zt.comboTimer-=n,Zt.comboTimer<=0&&(Zt.chain=0,Zt.comboTimer=0,kr(!0),q.combo.classList.remove("is-active")));const e=!!Zt.boss&&Zt.boss.state!=="dead"||zt.bossDefeated&&zt.victoryTimer>.35?1:0;Da=Ce(Da,e,2.4,n)}const bx={move:0,attack:null,dash:0,hurt:0,dead:0,victory:0,blocking:0};let Cc=performance.now(),Nu=0,Io=0,_a=0,xa=0;function wx(n){We&&(ut.pos.set(0,0,1.9),ut.facing=0,We.root.rotation.y=0,Ta(We,n,{...bx,time:an}))}function Ex(n){if(he!=="playing"||document.hidden||(Io++,_a+=n,_a<2.2))return;const t=Io/_a;Io=0,_a=0,t<49&&pr>.72?(xa++,xa>=1&&(pr=Math.max(.7,pr-.18),Ba(),xa=0)):xa=0}function Tx(n){if(he==="playing"){Rr+=n,Iu(n,an),Pu(n,an),Du(n,an),he==="playing"&&Sx(n),Uu(n),he==="playing"?J_(n):Eu(n);return}if(he==="title"){wx(n),Hh(n);return}(he==="victory"||he==="defeat")&&(Iu(n,an),Pu(n,an),Du(n,an),Uu(n),he==="victory"&&zt.bossDefeated&&(zt.victoryTimer=Math.max(0,zt.victoryTimer-n)),Eu(n))}function tf(n){if(requestAnimationFrame(tf),!We||!qn)return;const t=Qt.clamp((n-Cc)/1e3,1e-4,.05);if(Cc=n,he==="loading"){an+=t,Hh(t),qn.update(t,an,Sn,0),hn.render(Un,Sn),Nu++,Nu>=3&&rx();return}if(he==="paused"){hn.render(Un,Sn);return}let e=t;Ui>0&&he==="playing"&&(Ui=Math.max(0,Ui-t),e*=.045),an+=e,Tx(e),qn.update(e,an,Sn,Da),Wt.update(e),ix(t),ie.update(),Ex(t),hn.render(Un,Sn)}window.__aetherfall={get state(){return he},get hero(){return{hp:ut.hp,maxHp:ci,alive:ut.alive,x:ut.pos.x,z:ut.pos.z,dashCd:ut.dashCd,iframes:ut.iframes,attack:!!ut.attack}},get run(){return{waveIndex:zt.waveIndex,wavePhase:zt.wavePhase,queue:zt.queue.slice(),waveDelay:zt.waveDelay,spawnTimer:zt.spawnTimer,bossDefeated:zt.bossDefeated,victoryTimer:zt.victoryTimer,runTime:Rr,worldTime:an,hitstop:Ui}},get game(){return{score:Zt.score,aether:Zt.aether,kills:Zt.kills,chain:Zt.chain,bestChain:Zt.bestChain,hasBoss:!!Zt.boss}},get enemies(){return ln.map(n=>({type:n.type,state:n.state,hp:n.hp,maxHp:n.maxHp,x:n.pos.x,z:n.pos.z}))},get render(){return{calls:hn.info.render.calls,triangles:hn.info.render.triangles,pixelRatio:hn.getPixelRatio(),qualityScale:pr,programs:hn.info.programs?.length??0}},get audio(){return{mode:ie.mode,muted:ie.muted,paused:ie.paused,ready:ie.ready,musicEnabled:ie.musicEnabled,sfxEnabled:ie.sfxEnabled}},startRun:xi,pauseGame:Ga,resumeGame:gr,quitToTitle:Wa,damagePlayer:n=>Rc(n,si.set(ut.pos.x,0,ut.pos.z-1)),spawnEnemy:n=>Ua(n),hurt:n=>{ut.iframes=0,Rc(Math.max(1,n),si.set(ut.pos.x,0,ut.pos.z-1))},heal:()=>{ut.hp=ci,Fr()},damageBoss:n=>{Zt.boss&&Zt.boss.state!=="dead"&&Kh(Zt.boss,Math.max(1,n),0)},skipWaveTimer:()=>{(zt.wavePhase==="clear"||zt.wavePhase==="idle")&&(zt.waveDelay=.01)},beginWave:Qh};Wh();Ba();requestAnimationFrame(n=>{Cc=n,tf(n)});
