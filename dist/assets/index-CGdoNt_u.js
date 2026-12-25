(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))i(s);new MutationObserver(s=>{for(const r of s)if(r.type==="childList")for(const a of r.addedNodes)a.tagName==="LINK"&&a.rel==="modulepreload"&&i(a)}).observe(document,{childList:!0,subtree:!0});function e(s){const r={};return s.integrity&&(r.integrity=s.integrity),s.referrerPolicy&&(r.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?r.credentials="include":s.crossOrigin==="anonymous"?r.credentials="omit":r.credentials="same-origin",r}function i(s){if(s.ep)return;s.ep=!0;const r=e(s);fetch(s.href,r)}})();const gc="180",Wh=0,qc=1,Xh=2,Su=1,bu=2,ti=3,ai=0,nn=1,Ge=2,gi=0,zi=1,Fn=2,Yc=3,Zc=4,qh=5,Ii=100,Yh=101,Zh=102,Kh=103,Jh=104,$h=200,jh=201,Qh=202,tf=203,yo=204,So=205,ef=206,nf=207,sf=208,rf=209,af=210,of=211,cf=212,lf=213,uf=214,bo=0,wo=1,Eo=2,ys=3,To=4,Ao=5,Ro=6,Co=7,wu=0,hf=1,ff=2,vi=0,df=1,pf=2,mf=3,Eu=4,gf=5,vf=6,_f=7,Tu=300,Ss=301,bs=302,Po=303,Lo=304,wa=306,rr=1e3,Ni=1001,Do=1002,un=1003,xf=1004,Ar=1005,Rn=1006,Fa=1007,Fi=1008,Xn=1009,Au=1010,Ru=1011,ar=1012,vc=1013,ki=1014,kn=1015,xr=1016,_c=1017,xc=1018,or=1020,Cu=35902,Pu=35899,Lu=1021,Du=1022,Cn=1023,cr=1026,lr=1027,Mc=1028,yc=1029,Iu=1030,Sc=1031,bc=1033,la=33776,ua=33777,ha=33778,fa=33779,Io=35840,Uo=35841,No=35842,Fo=35843,Oo=36196,zo=37492,Bo=37496,ko=37808,Vo=37809,Ho=37810,Go=37811,Wo=37812,Xo=37813,qo=37814,Yo=37815,Zo=37816,Ko=37817,Jo=37818,$o=37819,jo=37820,Qo=37821,tc=36492,ec=36494,nc=36495,ic=36283,sc=36284,rc=36285,ac=36286,Mf=3200,yf=3201,Uu=0,Sf=1,pi="",cn="srgb",ws="srgb-linear",va="linear",be="srgb",Ki=7680,Kc=519,bf=512,wf=513,Ef=514,Nu=515,Tf=516,Af=517,Rf=518,Cf=519,oc=35044,Jc="300 es",Vn=2e3,_a=2001;class As{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});const i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){const i=this._listeners;return i===void 0?!1:i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){const i=this._listeners;if(i===void 0)return;const s=i[t];if(s!==void 0){const r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){const e=this._listeners;if(e===void 0)return;const i=e[t.type];if(i!==void 0){t.target=this;const s=i.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}}const Qe=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let $c=1234567;const $s=Math.PI/180,ur=180/Math.PI;function Hn(){const n=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Qe[n&255]+Qe[n>>8&255]+Qe[n>>16&255]+Qe[n>>24&255]+"-"+Qe[t&255]+Qe[t>>8&255]+"-"+Qe[t>>16&15|64]+Qe[t>>24&255]+"-"+Qe[e&63|128]+Qe[e>>8&255]+"-"+Qe[e>>16&255]+Qe[e>>24&255]+Qe[i&255]+Qe[i>>8&255]+Qe[i>>16&255]+Qe[i>>24&255]).toLowerCase()}function he(n,t,e){return Math.max(t,Math.min(e,n))}function wc(n,t){return(n%t+t)%t}function Pf(n,t,e,i,s){return i+(n-t)*(s-i)/(e-t)}function Lf(n,t,e){return n!==t?(e-n)/(t-n):0}function js(n,t,e){return(1-e)*n+e*t}function Df(n,t,e,i){return js(n,t,1-Math.exp(-e*i))}function If(n,t=1){return t-Math.abs(wc(n,t*2)-t)}function Uf(n,t,e){return n<=t?0:n>=e?1:(n=(n-t)/(e-t),n*n*(3-2*n))}function Nf(n,t,e){return n<=t?0:n>=e?1:(n=(n-t)/(e-t),n*n*n*(n*(n*6-15)+10))}function Ff(n,t){return n+Math.floor(Math.random()*(t-n+1))}function Of(n,t){return n+Math.random()*(t-n)}function zf(n){return n*(.5-Math.random())}function Bf(n){n!==void 0&&($c=n);let t=$c+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function kf(n){return n*$s}function Vf(n){return n*ur}function Hf(n){return(n&n-1)===0&&n!==0}function Gf(n){return Math.pow(2,Math.ceil(Math.log(n)/Math.LN2))}function Wf(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function Xf(n,t,e,i,s){const r=Math.cos,a=Math.sin,o=r(e/2),c=a(e/2),l=r((t+i)/2),h=a((t+i)/2),u=r((t-i)/2),f=a((t-i)/2),d=r((i-t)/2),g=a((i-t)/2);switch(s){case"XYX":n.set(o*h,c*u,c*f,o*l);break;case"YZY":n.set(c*f,o*h,c*u,o*l);break;case"ZXZ":n.set(c*u,c*f,o*h,o*l);break;case"XZX":n.set(o*h,c*g,c*d,o*l);break;case"YXY":n.set(c*d,o*h,c*g,o*l);break;case"ZYZ":n.set(c*g,c*d,o*h,o*l);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Nn(n,t){switch(t.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function Me(n,t){switch(t.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("Invalid component type.")}}const Wt={DEG2RAD:$s,RAD2DEG:ur,generateUUID:Hn,clamp:he,euclideanModulo:wc,mapLinear:Pf,inverseLerp:Lf,lerp:js,damp:Df,pingpong:If,smoothstep:Uf,smootherstep:Nf,randInt:Ff,randFloat:Of,randFloatSpread:zf,seededRandom:Bf,degToRad:kf,radToDeg:Vf,isPowerOfTwo:Hf,ceilPowerOfTwo:Gf,floorPowerOfTwo:Wf,setQuaternionFromProperEuler:Xf,normalize:Me,denormalize:Nn};class mt{constructor(t=0,e=0){mt.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const e=this.x,i=this.y,s=t.elements;return this.x=s[0]*e+s[3]*i+s[6],this.y=s[1]*e+s[4]*i+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=he(this.x,t.x,e.x),this.y=he(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=he(this.x,t,e),this.y=he(this.y,t,e),this}clampLength(t,e){const i=this.length();return this.divideScalar(i||1).multiplyScalar(he(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const i=this.dot(t)/e;return Math.acos(he(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){const i=Math.cos(e),s=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*i-a*s+t.x,this.y=r*s+a*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class Rs{constructor(t=0,e=0,i=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=s}static slerpFlat(t,e,i,s,r,a,o){let c=i[s+0],l=i[s+1],h=i[s+2],u=i[s+3];const f=r[a+0],d=r[a+1],g=r[a+2],_=r[a+3];if(o===0){t[e+0]=c,t[e+1]=l,t[e+2]=h,t[e+3]=u;return}if(o===1){t[e+0]=f,t[e+1]=d,t[e+2]=g,t[e+3]=_;return}if(u!==_||c!==f||l!==d||h!==g){let m=1-o;const p=c*f+l*d+h*g+u*_,b=p>=0?1:-1,x=1-p*p;if(x>Number.EPSILON){const T=Math.sqrt(x),E=Math.atan2(T,p*b);m=Math.sin(m*E)/T,o=Math.sin(o*E)/T}const v=o*b;if(c=c*m+f*v,l=l*m+d*v,h=h*m+g*v,u=u*m+_*v,m===1-o){const T=1/Math.sqrt(c*c+l*l+h*h+u*u);c*=T,l*=T,h*=T,u*=T}}t[e]=c,t[e+1]=l,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,i,s,r,a){const o=i[s],c=i[s+1],l=i[s+2],h=i[s+3],u=r[a],f=r[a+1],d=r[a+2],g=r[a+3];return t[e]=o*g+h*u+c*d-l*f,t[e+1]=c*g+h*f+l*u-o*d,t[e+2]=l*g+h*d+o*f-c*u,t[e+3]=h*g-o*u-c*f-l*d,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,s){return this._x=t,this._y=e,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){const i=t._x,s=t._y,r=t._z,a=t._order,o=Math.cos,c=Math.sin,l=o(i/2),h=o(s/2),u=o(r/2),f=c(i/2),d=c(s/2),g=c(r/2);switch(a){case"XYZ":this._x=f*h*u+l*d*g,this._y=l*d*u-f*h*g,this._z=l*h*g+f*d*u,this._w=l*h*u-f*d*g;break;case"YXZ":this._x=f*h*u+l*d*g,this._y=l*d*u-f*h*g,this._z=l*h*g-f*d*u,this._w=l*h*u+f*d*g;break;case"ZXY":this._x=f*h*u-l*d*g,this._y=l*d*u+f*h*g,this._z=l*h*g+f*d*u,this._w=l*h*u-f*d*g;break;case"ZYX":this._x=f*h*u-l*d*g,this._y=l*d*u+f*h*g,this._z=l*h*g-f*d*u,this._w=l*h*u+f*d*g;break;case"YZX":this._x=f*h*u+l*d*g,this._y=l*d*u+f*h*g,this._z=l*h*g-f*d*u,this._w=l*h*u-f*d*g;break;case"XZY":this._x=f*h*u-l*d*g,this._y=l*d*u-f*h*g,this._z=l*h*g+f*d*u,this._w=l*h*u+f*d*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){const i=e/2,s=Math.sin(i);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){const e=t.elements,i=e[0],s=e[4],r=e[8],a=e[1],o=e[5],c=e[9],l=e[2],h=e[6],u=e[10],f=i+o+u;if(f>0){const d=.5/Math.sqrt(f+1);this._w=.25/d,this._x=(h-c)*d,this._y=(r-l)*d,this._z=(a-s)*d}else if(i>o&&i>u){const d=2*Math.sqrt(1+i-o-u);this._w=(h-c)/d,this._x=.25*d,this._y=(s+a)/d,this._z=(r+l)/d}else if(o>u){const d=2*Math.sqrt(1+o-i-u);this._w=(r-l)/d,this._x=(s+a)/d,this._y=.25*d,this._z=(c+h)/d}else{const d=2*Math.sqrt(1+u-i-o);this._w=(a-s)/d,this._x=(r+l)/d,this._y=(c+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<1e-8?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(he(this.dot(t),-1,1)))}rotateTowards(t,e){const i=this.angleTo(t);if(i===0)return this;const s=Math.min(1,e/i);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){const i=t._x,s=t._y,r=t._z,a=t._w,o=e._x,c=e._y,l=e._z,h=e._w;return this._x=i*h+a*o+s*l-r*c,this._y=s*h+a*c+r*o-i*l,this._z=r*h+a*l+i*c-s*o,this._w=a*h-i*o-s*c-r*l,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);const i=this._x,s=this._y,r=this._z,a=this._w;let o=a*t._w+i*t._x+s*t._y+r*t._z;if(o<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,o=-o):this.copy(t),o>=1)return this._w=a,this._x=i,this._y=s,this._z=r,this;const c=1-o*o;if(c<=Number.EPSILON){const d=1-e;return this._w=d*a+e*this._w,this._x=d*i+e*this._x,this._y=d*s+e*this._y,this._z=d*r+e*this._z,this.normalize(),this}const l=Math.sqrt(c),h=Math.atan2(l,o),u=Math.sin((1-e)*h)/l,f=Math.sin(e*h)/l;return this._w=a*u+this._w*f,this._x=i*u+this._x*f,this._y=s*u+this._y*f,this._z=r*u+this._z*f,this._onChangeCallback(),this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){const t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class C{constructor(t=0,e=0,i=0){C.prototype.isVector3=!0,this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(jc.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(jc.setFromAxisAngle(t,e))}applyMatrix3(t){const e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*i+r[6]*s,this.y=r[1]*e+r[4]*i+r[7]*s,this.z=r[2]*e+r[5]*i+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const e=this.x,i=this.y,s=this.z,r=t.elements,a=1/(r[3]*e+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*i+r[8]*s+r[12])*a,this.y=(r[1]*e+r[5]*i+r[9]*s+r[13])*a,this.z=(r[2]*e+r[6]*i+r[10]*s+r[14])*a,this}applyQuaternion(t){const e=this.x,i=this.y,s=this.z,r=t.x,a=t.y,o=t.z,c=t.w,l=2*(a*s-o*i),h=2*(o*e-r*s),u=2*(r*i-a*e);return this.x=e+c*l+a*u-o*h,this.y=i+c*h+o*l-r*u,this.z=s+c*u+r*h-a*l,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*i+r[8]*s,this.y=r[1]*e+r[5]*i+r[9]*s,this.z=r[2]*e+r[6]*i+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=he(this.x,t.x,e.x),this.y=he(this.y,t.y,e.y),this.z=he(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=he(this.x,t,e),this.y=he(this.y,t,e),this.z=he(this.z,t,e),this}clampLength(t,e){const i=this.length();return this.divideScalar(i||1).multiplyScalar(he(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){const i=t.x,s=t.y,r=t.z,a=e.x,o=e.y,c=e.z;return this.x=s*c-r*o,this.y=r*a-i*c,this.z=i*o-s*a,this}projectOnVector(t){const e=t.lengthSq();if(e===0)return this.set(0,0,0);const i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return Oa.copy(this).projectOnVector(t),this.sub(Oa)}reflect(t){return this.sub(Oa.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const i=this.dot(t)/e;return Math.acos(he(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,i=this.y-t.y,s=this.z-t.z;return e*e+i*i+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){const s=Math.sin(e)*t;return this.x=s*Math.sin(i),this.y=Math.cos(e)*t,this.z=s*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){const e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,e=Math.random()*2-1,i=Math.sqrt(1-e*e);return this.x=i*Math.cos(t),this.y=e,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const Oa=new C,jc=new Rs;class ce{constructor(t,e,i,s,r,a,o,c,l){ce.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,a,o,c,l)}set(t,e,i,s,r,a,o,c,l){const h=this.elements;return h[0]=t,h[1]=s,h[2]=o,h[3]=e,h[4]=r,h[5]=c,h[6]=i,h[7]=a,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const i=t.elements,s=e.elements,r=this.elements,a=i[0],o=i[3],c=i[6],l=i[1],h=i[4],u=i[7],f=i[2],d=i[5],g=i[8],_=s[0],m=s[3],p=s[6],b=s[1],x=s[4],v=s[7],T=s[2],E=s[5],P=s[8];return r[0]=a*_+o*b+c*T,r[3]=a*m+o*x+c*E,r[6]=a*p+o*v+c*P,r[1]=l*_+h*b+u*T,r[4]=l*m+h*x+u*E,r[7]=l*p+h*v+u*P,r[2]=f*_+d*b+g*T,r[5]=f*m+d*x+g*E,r[8]=f*p+d*v+g*P,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){const t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],a=t[4],o=t[5],c=t[6],l=t[7],h=t[8];return e*a*h-e*o*l-i*r*h+i*o*c+s*r*l-s*a*c}invert(){const t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],a=t[4],o=t[5],c=t[6],l=t[7],h=t[8],u=h*a-o*l,f=o*c-h*r,d=l*r-a*c,g=e*u+i*f+s*d;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);const _=1/g;return t[0]=u*_,t[1]=(s*l-h*i)*_,t[2]=(o*i-s*a)*_,t[3]=f*_,t[4]=(h*e-s*c)*_,t[5]=(s*r-o*e)*_,t[6]=d*_,t[7]=(i*c-l*e)*_,t[8]=(a*e-i*r)*_,this}transpose(){let t;const e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,s,r,a,o){const c=Math.cos(r),l=Math.sin(r);return this.set(i*c,i*l,-i*(c*a+l*o)+a+t,-s*l,s*c,-s*(-l*a+c*o)+o+e,0,0,1),this}scale(t,e){return this.premultiply(za.makeScale(t,e)),this}rotate(t){return this.premultiply(za.makeRotation(-t)),this}translate(t,e){return this.premultiply(za.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){const e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){const e=this.elements,i=t.elements;for(let s=0;s<9;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){const i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}}const za=new ce;function Fu(n){for(let t=n.length-1;t>=0;--t)if(n[t]>=65535)return!0;return!1}function xa(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function qf(){const n=xa("canvas");return n.style.display="block",n}const Qc={};function hr(n){n in Qc||(Qc[n]=!0,console.warn(n))}function Yf(n,t,e){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(t,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:i()}}setTimeout(r,e)})}const tl=new ce().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),el=new ce().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Zf(){const n={enabled:!0,workingColorSpace:ws,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===be&&(s.r=ii(s.r),s.g=ii(s.g),s.b=ii(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===be&&(s.r=_s(s.r),s.g=_s(s.g),s.b=_s(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===pi?va:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[a].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,r){return hr("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),n.workingToColorSpace(s,r)},toWorkingColorSpace:function(s,r){return hr("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),n.colorSpaceToWorking(s,r)}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[ws]:{primaries:t,whitePoint:i,transfer:va,toXYZ:tl,fromXYZ:el,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:cn},outputColorSpaceConfig:{drawingBufferColorSpace:cn}},[cn]:{primaries:t,whitePoint:i,transfer:be,toXYZ:tl,fromXYZ:el,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:cn}}}),n}const xe=Zf();function ii(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function _s(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}let Ji;class Kf{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let i;if(t instanceof HTMLCanvasElement)i=t;else{Ji===void 0&&(Ji=xa("canvas")),Ji.width=t.width,Ji.height=t.height;const s=Ji.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),i=Ji}return i.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const e=xa("canvas");e.width=t.width,e.height=t.height;const i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);const s=i.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=ii(r[a]/255)*255;return i.putImageData(s,0,0),e}else if(t.data){const e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(ii(e[i]/255)*255):e[i]=ii(e[i]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let Jf=0;class Ec{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Jf++}),this.uuid=Hn(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){const e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):e instanceof VideoFrame?t.set(e.displayHeight,e.displayWidth,0):e!==null?t.set(e.width,e.height,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(Ba(s[a].image)):r.push(Ba(s[a]))}else r=Ba(s);i.url=r}return e||(t.images[this.uuid]=i),i}}function Ba(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?Kf.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let $f=0;const ka=new C;class sn extends As{constructor(t=sn.DEFAULT_IMAGE,e=sn.DEFAULT_MAPPING,i=Ni,s=Ni,r=Rn,a=Fi,o=Cn,c=Xn,l=sn.DEFAULT_ANISOTROPY,h=pi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:$f++}),this.uuid=Hn(),this.name="",this.source=new Ec(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=l,this.format=o,this.internalFormat=null,this.type=c,this.offset=new mt(0,0),this.repeat=new mt(1,1),this.center=new mt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ce,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(ka).x}get height(){return this.source.getSize(ka).y}get depth(){return this.source.getSize(ka).z}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(const e in t){const i=t[e];if(i===void 0){console.warn(`THREE.Texture.setValues(): parameter '${e}' has value of undefined.`);continue}const s=this[e];if(s===void 0){console.warn(`THREE.Texture.setValues(): property '${e}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[e]=i}}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Tu)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case rr:t.x=t.x-Math.floor(t.x);break;case Ni:t.x=t.x<0?0:1;break;case Do:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case rr:t.y=t.y-Math.floor(t.y);break;case Ni:t.y=t.y<0?0:1;break;case Do:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}}sn.DEFAULT_IMAGE=null;sn.DEFAULT_MAPPING=Tu;sn.DEFAULT_ANISOTROPY=1;class Ee{constructor(t=0,e=0,i=0,s=1){Ee.prototype.isVector4=!0,this.x=t,this.y=e,this.z=i,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,s){return this.x=t,this.y=e,this.z=i,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const e=this.x,i=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*i+a[8]*s+a[12]*r,this.y=a[1]*e+a[5]*i+a[9]*s+a[13]*r,this.z=a[2]*e+a[6]*i+a[10]*s+a[14]*r,this.w=a[3]*e+a[7]*i+a[11]*s+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);const e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,i,s,r;const c=t.elements,l=c[0],h=c[4],u=c[8],f=c[1],d=c[5],g=c[9],_=c[2],m=c[6],p=c[10];if(Math.abs(h-f)<.01&&Math.abs(u-_)<.01&&Math.abs(g-m)<.01){if(Math.abs(h+f)<.1&&Math.abs(u+_)<.1&&Math.abs(g+m)<.1&&Math.abs(l+d+p-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;const x=(l+1)/2,v=(d+1)/2,T=(p+1)/2,E=(h+f)/4,P=(u+_)/4,L=(g+m)/4;return x>v&&x>T?x<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(x),s=E/i,r=P/i):v>T?v<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(v),i=E/s,r=L/s):T<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(T),i=P/r,s=L/r),this.set(i,s,r,e),this}let b=Math.sqrt((m-g)*(m-g)+(u-_)*(u-_)+(f-h)*(f-h));return Math.abs(b)<.001&&(b=1),this.x=(m-g)/b,this.y=(u-_)/b,this.z=(f-h)/b,this.w=Math.acos((l+d+p-1)/2),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=he(this.x,t.x,e.x),this.y=he(this.y,t.y,e.y),this.z=he(this.z,t.z,e.z),this.w=he(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=he(this.x,t,e),this.y=he(this.y,t,e),this.z=he(this.z,t,e),this.w=he(this.w,t,e),this}clampLength(t,e){const i=this.length();return this.divideScalar(i||1).multiplyScalar(he(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class jf extends As{constructor(t=1,e=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Rn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},i),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=i.depth,this.scissor=new Ee(0,0,t,e),this.scissorTest=!1,this.viewport=new Ee(0,0,t,e);const s={width:t,height:e,depth:i.depth},r=new sn(s);this.textures=[];const a=i.count;for(let o=0;o<a;o++)this.textures[o]=r.clone(),this.textures[o].isRenderTargetTexture=!0,this.textures[o].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview}_setTextureOptions(t={}){const e={minFilter:Rn,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),t!==null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,i=1){if(this.width!==t||this.height!==e||this.depth!==i){this.width=t,this.height=e,this.depth=i;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=i,this.textures[s].isArrayTexture=this.textures[s].image.depth>1;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,i=t.textures.length;e<i;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;const s=Object.assign({},t.textures[e].image);this.textures[e].source=new Ec(s)}return this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Vi extends jf{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}}class Ou extends sn{constructor(t=null,e=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=un,this.minFilter=un,this.wrapR=Ni,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class Qf extends sn{constructor(t=null,e=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=un,this.minFilter=un,this.wrapR=Ni,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Gi{constructor(t=new C(1/0,1/0,1/0),e=new C(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(Ln.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(Ln.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){const i=Ln.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);const i=t.geometry;if(i!==void 0){const r=i.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,Ln):Ln.fromBufferAttribute(r,a),Ln.applyMatrix4(t.matrixWorld),this.expandByPoint(Ln);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Rr.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Rr.copy(i.boundingBox)),Rr.applyMatrix4(t.matrixWorld),this.union(Rr)}const s=t.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Ln),Ln.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Os),Cr.subVectors(this.max,Os),$i.subVectors(t.a,Os),ji.subVectors(t.b,Os),Qi.subVectors(t.c,Os),oi.subVectors(ji,$i),ci.subVectors(Qi,ji),Ei.subVectors($i,Qi);let e=[0,-oi.z,oi.y,0,-ci.z,ci.y,0,-Ei.z,Ei.y,oi.z,0,-oi.x,ci.z,0,-ci.x,Ei.z,0,-Ei.x,-oi.y,oi.x,0,-ci.y,ci.x,0,-Ei.y,Ei.x,0];return!Va(e,$i,ji,Qi,Cr)||(e=[1,0,0,0,1,0,0,0,1],!Va(e,$i,ji,Qi,Cr))?!1:(Pr.crossVectors(oi,ci),e=[Pr.x,Pr.y,Pr.z],Va(e,$i,ji,Qi,Cr))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Ln).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Ln).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Kn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Kn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Kn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Kn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Kn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Kn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Kn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Kn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Kn),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}}const Kn=[new C,new C,new C,new C,new C,new C,new C,new C],Ln=new C,Rr=new Gi,$i=new C,ji=new C,Qi=new C,oi=new C,ci=new C,Ei=new C,Os=new C,Cr=new C,Pr=new C,Ti=new C;function Va(n,t,e,i,s){for(let r=0,a=n.length-3;r<=a;r+=3){Ti.fromArray(n,r);const o=s.x*Math.abs(Ti.x)+s.y*Math.abs(Ti.y)+s.z*Math.abs(Ti.z),c=t.dot(Ti),l=e.dot(Ti),h=i.dot(Ti);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>o)return!1}return!0}const td=new Gi,zs=new C,Ha=new C;class Cs{constructor(t=new C,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){const i=this.center;e!==void 0?i.copy(e):td.setFromPoints(t).getCenter(i);let s=0;for(let r=0,a=t.length;r<a;r++)s=Math.max(s,i.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){const e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){const i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;zs.subVectors(t,this.center);const e=zs.lengthSq();if(e>this.radius*this.radius){const i=Math.sqrt(e),s=(i-this.radius)*.5;this.center.addScaledVector(zs,s/i),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Ha.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(zs.copy(t.center).add(Ha)),this.expandByPoint(zs.copy(t.center).sub(Ha))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}}const Jn=new C,Ga=new C,Lr=new C,li=new C,Wa=new C,Dr=new C,Xa=new C;class zu{constructor(t=new C,e=new C(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Jn)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);const i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const e=Jn.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Jn.copy(this.origin).addScaledVector(this.direction,e),Jn.distanceToSquared(t))}distanceSqToSegment(t,e,i,s){Ga.copy(t).add(e).multiplyScalar(.5),Lr.copy(e).sub(t).normalize(),li.copy(this.origin).sub(Ga);const r=t.distanceTo(e)*.5,a=-this.direction.dot(Lr),o=li.dot(this.direction),c=-li.dot(Lr),l=li.lengthSq(),h=Math.abs(1-a*a);let u,f,d,g;if(h>0)if(u=a*c-o,f=a*o-c,g=r*h,u>=0)if(f>=-g)if(f<=g){const _=1/h;u*=_,f*=_,d=u*(u+a*f+2*o)+f*(a*u+f+2*c)+l}else f=r,u=Math.max(0,-(a*f+o)),d=-u*u+f*(f+2*c)+l;else f=-r,u=Math.max(0,-(a*f+o)),d=-u*u+f*(f+2*c)+l;else f<=-g?(u=Math.max(0,-(-a*r+o)),f=u>0?-r:Math.min(Math.max(-r,-c),r),d=-u*u+f*(f+2*c)+l):f<=g?(u=0,f=Math.min(Math.max(-r,-c),r),d=f*(f+2*c)+l):(u=Math.max(0,-(a*r+o)),f=u>0?r:Math.min(Math.max(-r,-c),r),d=-u*u+f*(f+2*c)+l);else f=a>0?-r:r,u=Math.max(0,-(a*f+o)),d=-u*u+f*(f+2*c)+l;return i&&i.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(Ga).addScaledVector(Lr,f),d}intersectSphere(t,e){Jn.subVectors(t.center,this.origin);const i=Jn.dot(this.direction),s=Jn.dot(Jn)-i*i,r=t.radius*t.radius;if(s>r)return null;const a=Math.sqrt(r-s),o=i-a,c=i+a;return c<0?null:o<0?this.at(c,e):this.at(o,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;const i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){const i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){const e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,s,r,a,o,c;const l=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,f=this.origin;return l>=0?(i=(t.min.x-f.x)*l,s=(t.max.x-f.x)*l):(i=(t.max.x-f.x)*l,s=(t.min.x-f.x)*l),h>=0?(r=(t.min.y-f.y)*h,a=(t.max.y-f.y)*h):(r=(t.max.y-f.y)*h,a=(t.min.y-f.y)*h),i>a||r>s||((r>i||isNaN(i))&&(i=r),(a<s||isNaN(s))&&(s=a),u>=0?(o=(t.min.z-f.z)*u,c=(t.max.z-f.z)*u):(o=(t.max.z-f.z)*u,c=(t.min.z-f.z)*u),i>c||o>s)||((o>i||i!==i)&&(i=o),(c<s||s!==s)&&(s=c),s<0)?null:this.at(i>=0?i:s,e)}intersectsBox(t){return this.intersectBox(t,Jn)!==null}intersectTriangle(t,e,i,s,r){Wa.subVectors(e,t),Dr.subVectors(i,t),Xa.crossVectors(Wa,Dr);let a=this.direction.dot(Xa),o;if(a>0){if(s)return null;o=1}else if(a<0)o=-1,a=-a;else return null;li.subVectors(this.origin,t);const c=o*this.direction.dot(Dr.crossVectors(li,Dr));if(c<0)return null;const l=o*this.direction.dot(Wa.cross(li));if(l<0||c+l>a)return null;const h=-o*li.dot(Xa);return h<0?null:this.at(h/a,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class ye{constructor(t,e,i,s,r,a,o,c,l,h,u,f,d,g,_,m){ye.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,a,o,c,l,h,u,f,d,g,_,m)}set(t,e,i,s,r,a,o,c,l,h,u,f,d,g,_,m){const p=this.elements;return p[0]=t,p[4]=e,p[8]=i,p[12]=s,p[1]=r,p[5]=a,p[9]=o,p[13]=c,p[2]=l,p[6]=h,p[10]=u,p[14]=f,p[3]=d,p[7]=g,p[11]=_,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new ye().fromArray(this.elements)}copy(t){const e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){const e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){const e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){const e=this.elements,i=t.elements,s=1/ts.setFromMatrixColumn(t,0).length(),r=1/ts.setFromMatrixColumn(t,1).length(),a=1/ts.setFromMatrixColumn(t,2).length();return e[0]=i[0]*s,e[1]=i[1]*s,e[2]=i[2]*s,e[3]=0,e[4]=i[4]*r,e[5]=i[5]*r,e[6]=i[6]*r,e[7]=0,e[8]=i[8]*a,e[9]=i[9]*a,e[10]=i[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){const e=this.elements,i=t.x,s=t.y,r=t.z,a=Math.cos(i),o=Math.sin(i),c=Math.cos(s),l=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){const f=a*h,d=a*u,g=o*h,_=o*u;e[0]=c*h,e[4]=-c*u,e[8]=l,e[1]=d+g*l,e[5]=f-_*l,e[9]=-o*c,e[2]=_-f*l,e[6]=g+d*l,e[10]=a*c}else if(t.order==="YXZ"){const f=c*h,d=c*u,g=l*h,_=l*u;e[0]=f+_*o,e[4]=g*o-d,e[8]=a*l,e[1]=a*u,e[5]=a*h,e[9]=-o,e[2]=d*o-g,e[6]=_+f*o,e[10]=a*c}else if(t.order==="ZXY"){const f=c*h,d=c*u,g=l*h,_=l*u;e[0]=f-_*o,e[4]=-a*u,e[8]=g+d*o,e[1]=d+g*o,e[5]=a*h,e[9]=_-f*o,e[2]=-a*l,e[6]=o,e[10]=a*c}else if(t.order==="ZYX"){const f=a*h,d=a*u,g=o*h,_=o*u;e[0]=c*h,e[4]=g*l-d,e[8]=f*l+_,e[1]=c*u,e[5]=_*l+f,e[9]=d*l-g,e[2]=-l,e[6]=o*c,e[10]=a*c}else if(t.order==="YZX"){const f=a*c,d=a*l,g=o*c,_=o*l;e[0]=c*h,e[4]=_-f*u,e[8]=g*u+d,e[1]=u,e[5]=a*h,e[9]=-o*h,e[2]=-l*h,e[6]=d*u+g,e[10]=f-_*u}else if(t.order==="XZY"){const f=a*c,d=a*l,g=o*c,_=o*l;e[0]=c*h,e[4]=-u,e[8]=l*h,e[1]=f*u+_,e[5]=a*h,e[9]=d*u-g,e[2]=g*u-d,e[6]=o*h,e[10]=_*u+f}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(ed,t,nd)}lookAt(t,e,i){const s=this.elements;return _n.subVectors(t,e),_n.lengthSq()===0&&(_n.z=1),_n.normalize(),ui.crossVectors(i,_n),ui.lengthSq()===0&&(Math.abs(i.z)===1?_n.x+=1e-4:_n.z+=1e-4,_n.normalize(),ui.crossVectors(i,_n)),ui.normalize(),Ir.crossVectors(_n,ui),s[0]=ui.x,s[4]=Ir.x,s[8]=_n.x,s[1]=ui.y,s[5]=Ir.y,s[9]=_n.y,s[2]=ui.z,s[6]=Ir.z,s[10]=_n.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const i=t.elements,s=e.elements,r=this.elements,a=i[0],o=i[4],c=i[8],l=i[12],h=i[1],u=i[5],f=i[9],d=i[13],g=i[2],_=i[6],m=i[10],p=i[14],b=i[3],x=i[7],v=i[11],T=i[15],E=s[0],P=s[4],L=s[8],S=s[12],y=s[1],R=s[5],N=s[9],W=s[13],$=s[2],K=s[6],tt=s[10],it=s[14],z=s[3],lt=s[7],_t=s[11],ft=s[15];return r[0]=a*E+o*y+c*$+l*z,r[4]=a*P+o*R+c*K+l*lt,r[8]=a*L+o*N+c*tt+l*_t,r[12]=a*S+o*W+c*it+l*ft,r[1]=h*E+u*y+f*$+d*z,r[5]=h*P+u*R+f*K+d*lt,r[9]=h*L+u*N+f*tt+d*_t,r[13]=h*S+u*W+f*it+d*ft,r[2]=g*E+_*y+m*$+p*z,r[6]=g*P+_*R+m*K+p*lt,r[10]=g*L+_*N+m*tt+p*_t,r[14]=g*S+_*W+m*it+p*ft,r[3]=b*E+x*y+v*$+T*z,r[7]=b*P+x*R+v*K+T*lt,r[11]=b*L+x*N+v*tt+T*_t,r[15]=b*S+x*W+v*it+T*ft,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){const t=this.elements,e=t[0],i=t[4],s=t[8],r=t[12],a=t[1],o=t[5],c=t[9],l=t[13],h=t[2],u=t[6],f=t[10],d=t[14],g=t[3],_=t[7],m=t[11],p=t[15];return g*(+r*c*u-s*l*u-r*o*f+i*l*f+s*o*d-i*c*d)+_*(+e*c*d-e*l*f+r*a*f-s*a*d+s*l*h-r*c*h)+m*(+e*l*u-e*o*d-r*a*u+i*a*d+r*o*h-i*l*h)+p*(-s*o*h-e*c*u+e*o*f+s*a*u-i*a*f+i*c*h)}transpose(){const t=this.elements;let e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){const s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=i),this}invert(){const t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],a=t[4],o=t[5],c=t[6],l=t[7],h=t[8],u=t[9],f=t[10],d=t[11],g=t[12],_=t[13],m=t[14],p=t[15],b=u*m*l-_*f*l+_*c*d-o*m*d-u*c*p+o*f*p,x=g*f*l-h*m*l-g*c*d+a*m*d+h*c*p-a*f*p,v=h*_*l-g*u*l+g*o*d-a*_*d-h*o*p+a*u*p,T=g*u*c-h*_*c-g*o*f+a*_*f+h*o*m-a*u*m,E=e*b+i*x+s*v+r*T;if(E===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const P=1/E;return t[0]=b*P,t[1]=(_*f*r-u*m*r-_*s*d+i*m*d+u*s*p-i*f*p)*P,t[2]=(o*m*r-_*c*r+_*s*l-i*m*l-o*s*p+i*c*p)*P,t[3]=(u*c*r-o*f*r-u*s*l+i*f*l+o*s*d-i*c*d)*P,t[4]=x*P,t[5]=(h*m*r-g*f*r+g*s*d-e*m*d-h*s*p+e*f*p)*P,t[6]=(g*c*r-a*m*r-g*s*l+e*m*l+a*s*p-e*c*p)*P,t[7]=(a*f*r-h*c*r+h*s*l-e*f*l-a*s*d+e*c*d)*P,t[8]=v*P,t[9]=(g*u*r-h*_*r-g*i*d+e*_*d+h*i*p-e*u*p)*P,t[10]=(a*_*r-g*o*r+g*i*l-e*_*l-a*i*p+e*o*p)*P,t[11]=(h*o*r-a*u*r-h*i*l+e*u*l+a*i*d-e*o*d)*P,t[12]=T*P,t[13]=(h*_*s-g*u*s+g*i*f-e*_*f-h*i*m+e*u*m)*P,t[14]=(g*o*s-a*_*s-g*i*c+e*_*c+a*i*m-e*o*m)*P,t[15]=(a*u*s-h*o*s+h*i*c-e*u*c-a*i*f+e*o*f)*P,this}scale(t){const e=this.elements,i=t.x,s=t.y,r=t.z;return e[0]*=i,e[4]*=s,e[8]*=r,e[1]*=i,e[5]*=s,e[9]*=r,e[2]*=i,e[6]*=s,e[10]*=r,e[3]*=i,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){const t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,s))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){const e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){const e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){const e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){const i=Math.cos(e),s=Math.sin(e),r=1-i,a=t.x,o=t.y,c=t.z,l=r*a,h=r*o;return this.set(l*a+i,l*o-s*c,l*c+s*o,0,l*o+s*c,h*o+i,h*c-s*a,0,l*c-s*o,h*c+s*a,r*c*c+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,s,r,a){return this.set(1,i,r,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,i){const s=this.elements,r=e._x,a=e._y,o=e._z,c=e._w,l=r+r,h=a+a,u=o+o,f=r*l,d=r*h,g=r*u,_=a*h,m=a*u,p=o*u,b=c*l,x=c*h,v=c*u,T=i.x,E=i.y,P=i.z;return s[0]=(1-(_+p))*T,s[1]=(d+v)*T,s[2]=(g-x)*T,s[3]=0,s[4]=(d-v)*E,s[5]=(1-(f+p))*E,s[6]=(m+b)*E,s[7]=0,s[8]=(g+x)*P,s[9]=(m-b)*P,s[10]=(1-(f+_))*P,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,i){const s=this.elements;let r=ts.set(s[0],s[1],s[2]).length();const a=ts.set(s[4],s[5],s[6]).length(),o=ts.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],Dn.copy(this);const l=1/r,h=1/a,u=1/o;return Dn.elements[0]*=l,Dn.elements[1]*=l,Dn.elements[2]*=l,Dn.elements[4]*=h,Dn.elements[5]*=h,Dn.elements[6]*=h,Dn.elements[8]*=u,Dn.elements[9]*=u,Dn.elements[10]*=u,e.setFromRotationMatrix(Dn),i.x=r,i.y=a,i.z=o,this}makePerspective(t,e,i,s,r,a,o=Vn,c=!1){const l=this.elements,h=2*r/(e-t),u=2*r/(i-s),f=(e+t)/(e-t),d=(i+s)/(i-s);let g,_;if(c)g=r/(a-r),_=a*r/(a-r);else if(o===Vn)g=-(a+r)/(a-r),_=-2*a*r/(a-r);else if(o===_a)g=-a/(a-r),_=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=h,l[4]=0,l[8]=f,l[12]=0,l[1]=0,l[5]=u,l[9]=d,l[13]=0,l[2]=0,l[6]=0,l[10]=g,l[14]=_,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,i,s,r,a,o=Vn,c=!1){const l=this.elements,h=2/(e-t),u=2/(i-s),f=-(e+t)/(e-t),d=-(i+s)/(i-s);let g,_;if(c)g=1/(a-r),_=a/(a-r);else if(o===Vn)g=-2/(a-r),_=-(a+r)/(a-r);else if(o===_a)g=-1/(a-r),_=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=h,l[4]=0,l[8]=0,l[12]=f,l[1]=0,l[5]=u,l[9]=0,l[13]=d,l[2]=0,l[6]=0,l[10]=g,l[14]=_,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){const e=this.elements,i=t.elements;for(let s=0;s<16;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){const i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}}const ts=new C,Dn=new ye,ed=new C(0,0,0),nd=new C(1,1,1),ui=new C,Ir=new C,_n=new C,nl=new ye,il=new Rs;class qn{constructor(t=0,e=0,i=0,s=qn.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,s=this._order){return this._x=t,this._y=e,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){const s=t.elements,r=s[0],a=s[4],o=s[8],c=s[1],l=s[5],h=s[9],u=s[2],f=s[6],d=s[10];switch(e){case"XYZ":this._y=Math.asin(he(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(f,l),this._z=0);break;case"YXZ":this._x=Math.asin(-he(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,d),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(he(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-u,d),this._z=Math.atan2(-a,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-he(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(f,d),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-a,l));break;case"YZX":this._z=Math.asin(he(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(o,d));break;case"XZY":this._z=Math.asin(-he(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(f,l),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,d),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return nl.makeRotationFromQuaternion(t),this.setFromRotationMatrix(nl,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return il.setFromEuler(this),this.setFromQuaternion(il,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}qn.DEFAULT_ORDER="XYZ";class Bu{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let id=0;const sl=new C,es=new Rs,$n=new ye,Ur=new C,Bs=new C,sd=new C,rd=new Rs,rl=new C(1,0,0),al=new C(0,1,0),ol=new C(0,0,1),cl={type:"added"},ad={type:"removed"},ns={type:"childadded",child:null},qa={type:"childremoved",child:null};class ke extends As{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:id++}),this.uuid=Hn(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=ke.DEFAULT_UP.clone();const t=new C,e=new qn,i=new Rs,s=new C(1,1,1);function r(){i.setFromEuler(e,!1)}function a(){e.setFromQuaternion(i,void 0,!1)}e._onChange(r),i._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new ye},normalMatrix:{value:new ce}}),this.matrix=new ye,this.matrixWorld=new ye,this.matrixAutoUpdate=ke.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=ke.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Bu,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return es.setFromAxisAngle(t,e),this.quaternion.multiply(es),this}rotateOnWorldAxis(t,e){return es.setFromAxisAngle(t,e),this.quaternion.premultiply(es),this}rotateX(t){return this.rotateOnAxis(rl,t)}rotateY(t){return this.rotateOnAxis(al,t)}rotateZ(t){return this.rotateOnAxis(ol,t)}translateOnAxis(t,e){return sl.copy(t).applyQuaternion(this.quaternion),this.position.add(sl.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(rl,t)}translateY(t){return this.translateOnAxis(al,t)}translateZ(t){return this.translateOnAxis(ol,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4($n.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?Ur.copy(t):Ur.set(t,e,i);const s=this.parent;this.updateWorldMatrix(!0,!1),Bs.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?$n.lookAt(Bs,Ur,this.up):$n.lookAt(Ur,Bs,this.up),this.quaternion.setFromRotationMatrix($n),s&&($n.extractRotation(s.matrixWorld),es.setFromRotationMatrix($n),this.quaternion.premultiply(es.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(cl),ns.child=t,this.dispatchEvent(ns),ns.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}const e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(ad),qa.child=t,this.dispatchEvent(qa),qa.child=null),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),$n.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),$n.multiply(t.parent.matrixWorld)),t.applyMatrix4($n),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(cl),ns.child=t,this.dispatchEvent(ns),ns.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,s=this.children.length;i<s;i++){const a=this.children[i].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);const s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Bs,t,sd),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Bs,rd,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);const e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverseVisible(t)}traverseAncestors(t){const e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);const e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].updateMatrixWorld(t)}updateWorldMatrix(t,e){const i=this.parent;if(t===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){const s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(t){const e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,c){return o[c.uuid]===void 0&&(o[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);const o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){const c=o.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){const u=c[l];r(t.shapes,u)}else r(t.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const o=[];for(let c=0,l=this.material.length;c<l;c++)o.push(r(t.materials,this.material[c]));s.material=o}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){const c=this.animations[o];s.animations.push(r(t.animations,c))}}if(e){const o=a(t.geometries),c=a(t.materials),l=a(t.textures),h=a(t.images),u=a(t.shapes),f=a(t.skeletons),d=a(t.animations),g=a(t.nodes);o.length>0&&(i.geometries=o),c.length>0&&(i.materials=c),l.length>0&&(i.textures=l),h.length>0&&(i.images=h),u.length>0&&(i.shapes=u),f.length>0&&(i.skeletons=f),d.length>0&&(i.animations=d),g.length>0&&(i.nodes=g)}return i.object=s,i;function a(o){const c=[];for(const l in o){const h=o[l];delete h.metadata,c.push(h)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){const s=t.children[i];this.add(s.clone())}return this}}ke.DEFAULT_UP=new C(0,1,0);ke.DEFAULT_MATRIX_AUTO_UPDATE=!0;ke.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const In=new C,jn=new C,Ya=new C,Qn=new C,is=new C,ss=new C,ll=new C,Za=new C,Ka=new C,Ja=new C,$a=new Ee,ja=new Ee,Qa=new Ee;class An{constructor(t=new C,e=new C,i=new C){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,s){s.subVectors(i,e),In.subVectors(t,e),s.cross(In);const r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,i,s,r){In.subVectors(s,e),jn.subVectors(i,e),Ya.subVectors(t,e);const a=In.dot(In),o=In.dot(jn),c=In.dot(Ya),l=jn.dot(jn),h=jn.dot(Ya),u=a*l-o*o;if(u===0)return r.set(0,0,0),null;const f=1/u,d=(l*c-o*h)*f,g=(a*h-o*c)*f;return r.set(1-d-g,g,d)}static containsPoint(t,e,i,s){return this.getBarycoord(t,e,i,s,Qn)===null?!1:Qn.x>=0&&Qn.y>=0&&Qn.x+Qn.y<=1}static getInterpolation(t,e,i,s,r,a,o,c){return this.getBarycoord(t,e,i,s,Qn)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,Qn.x),c.addScaledVector(a,Qn.y),c.addScaledVector(o,Qn.z),c)}static getInterpolatedAttribute(t,e,i,s,r,a){return $a.setScalar(0),ja.setScalar(0),Qa.setScalar(0),$a.fromBufferAttribute(t,e),ja.fromBufferAttribute(t,i),Qa.fromBufferAttribute(t,s),a.setScalar(0),a.addScaledVector($a,r.x),a.addScaledVector(ja,r.y),a.addScaledVector(Qa,r.z),a}static isFrontFacing(t,e,i,s){return In.subVectors(i,e),jn.subVectors(t,e),In.cross(jn).dot(s)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,s){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,i,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return In.subVectors(this.c,this.b),jn.subVectors(this.a,this.b),In.cross(jn).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return An.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return An.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,i,s,r){return An.getInterpolation(t,this.a,this.b,this.c,e,i,s,r)}containsPoint(t){return An.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return An.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){const i=this.a,s=this.b,r=this.c;let a,o;is.subVectors(s,i),ss.subVectors(r,i),Za.subVectors(t,i);const c=is.dot(Za),l=ss.dot(Za);if(c<=0&&l<=0)return e.copy(i);Ka.subVectors(t,s);const h=is.dot(Ka),u=ss.dot(Ka);if(h>=0&&u<=h)return e.copy(s);const f=c*u-h*l;if(f<=0&&c>=0&&h<=0)return a=c/(c-h),e.copy(i).addScaledVector(is,a);Ja.subVectors(t,r);const d=is.dot(Ja),g=ss.dot(Ja);if(g>=0&&d<=g)return e.copy(r);const _=d*l-c*g;if(_<=0&&l>=0&&g<=0)return o=l/(l-g),e.copy(i).addScaledVector(ss,o);const m=h*g-d*u;if(m<=0&&u-h>=0&&d-g>=0)return ll.subVectors(r,s),o=(u-h)/(u-h+(d-g)),e.copy(s).addScaledVector(ll,o);const p=1/(m+_+f);return a=_*p,o=f*p,e.copy(i).addScaledVector(is,a).addScaledVector(ss,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}const ku={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},hi={h:0,s:0,l:0},Nr={h:0,s:0,l:0};function to(n,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?n+(t-n)*6*e:e<1/2?t:e<2/3?n+(t-n)*6*(2/3-e):n}class Zt{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){const s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=cn){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,xe.colorSpaceToWorking(this,e),this}setRGB(t,e,i,s=xe.workingColorSpace){return this.r=t,this.g=e,this.b=i,xe.colorSpaceToWorking(this,s),this}setHSL(t,e,i,s=xe.workingColorSpace){if(t=wc(t,1),e=he(e,0,1),i=he(i,0,1),e===0)this.r=this.g=this.b=i;else{const r=i<=.5?i*(1+e):i+e-i*e,a=2*i-r;this.r=to(a,r,t+1/3),this.g=to(a,r,t),this.b=to(a,r,t-1/3)}return xe.colorSpaceToWorking(this,s),this}setStyle(t,e=cn){function i(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r;const a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){const r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=cn){const i=ku[t.toLowerCase()];return i!==void 0?this.setHex(i,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=ii(t.r),this.g=ii(t.g),this.b=ii(t.b),this}copyLinearToSRGB(t){return this.r=_s(t.r),this.g=_s(t.g),this.b=_s(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=cn){return xe.workingToColorSpace(tn.copy(this),t),Math.round(he(tn.r*255,0,255))*65536+Math.round(he(tn.g*255,0,255))*256+Math.round(he(tn.b*255,0,255))}getHexString(t=cn){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=xe.workingColorSpace){xe.workingToColorSpace(tn.copy(this),e);const i=tn.r,s=tn.g,r=tn.b,a=Math.max(i,s,r),o=Math.min(i,s,r);let c,l;const h=(o+a)/2;if(o===a)c=0,l=0;else{const u=a-o;switch(l=h<=.5?u/(a+o):u/(2-a-o),a){case i:c=(s-r)/u+(s<r?6:0);break;case s:c=(r-i)/u+2;break;case r:c=(i-s)/u+4;break}c/=6}return t.h=c,t.s=l,t.l=h,t}getRGB(t,e=xe.workingColorSpace){return xe.workingToColorSpace(tn.copy(this),e),t.r=tn.r,t.g=tn.g,t.b=tn.b,t}getStyle(t=cn){xe.workingToColorSpace(tn.copy(this),t);const e=tn.r,i=tn.g,s=tn.b;return t!==cn?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(t,e,i){return this.getHSL(hi),this.setHSL(hi.h+t,hi.s+e,hi.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(hi),t.getHSL(Nr);const i=js(hi.h,Nr.h,e),s=js(hi.s,Nr.s,e),r=js(hi.l,Nr.l,e);return this.setHSL(i,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const e=this.r,i=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*i+r[6]*s,this.g=r[1]*e+r[4]*i+r[7]*s,this.b=r[2]*e+r[5]*i+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const tn=new Zt;Zt.NAMES=ku;let od=0;class Wi extends As{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:od++}),this.uuid=Hn(),this.name="",this.type="Material",this.blending=zi,this.side=ai,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=yo,this.blendDst=So,this.blendEquation=Ii,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Zt(0,0,0),this.blendAlpha=0,this.depthFunc=ys,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Kc,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ki,this.stencilZFail=Ki,this.stencilZPass=Ki,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const e in t){const i=t[e];if(i===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}const s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[e]=i}}toJSON(t){const e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});const i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==zi&&(i.blending=this.blending),this.side!==ai&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==yo&&(i.blendSrc=this.blendSrc),this.blendDst!==So&&(i.blendDst=this.blendDst),this.blendEquation!==Ii&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==ys&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Kc&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Ki&&(i.stencilFail=this.stencilFail),this.stencilZFail!==Ki&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==Ki&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){const a=[];for(const o in r){const c=r[o];delete c.metadata,a.push(c)}return a}if(e){const r=s(t.textures),a=s(t.images);r.length>0&&(i.textures=r),a.length>0&&(i.images=a)}return i}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const e=t.clippingPlanes;let i=null;if(e!==null){const s=e.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=e[r].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}}class mn extends Wi{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Zt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new qn,this.combine=wu,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const Ve=new C,Fr=new mt;let cd=0;class hn{constructor(t,e,i=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:cd++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=oc,this.updateRanges=[],this.gpuType=kn,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[i+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)Fr.fromBufferAttribute(this,e),Fr.applyMatrix3(t),this.setXY(e,Fr.x,Fr.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)Ve.fromBufferAttribute(this,e),Ve.applyMatrix3(t),this.setXYZ(e,Ve.x,Ve.y,Ve.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)Ve.fromBufferAttribute(this,e),Ve.applyMatrix4(t),this.setXYZ(e,Ve.x,Ve.y,Ve.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)Ve.fromBufferAttribute(this,e),Ve.applyNormalMatrix(t),this.setXYZ(e,Ve.x,Ve.y,Ve.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)Ve.fromBufferAttribute(this,e),Ve.transformDirection(t),this.setXYZ(e,Ve.x,Ve.y,Ve.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=Nn(i,this.array)),i}setComponent(t,e,i){return this.normalized&&(i=Me(i,this.array)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=Nn(e,this.array)),e}setX(t,e){return this.normalized&&(e=Me(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=Nn(e,this.array)),e}setY(t,e){return this.normalized&&(e=Me(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=Nn(e,this.array)),e}setZ(t,e){return this.normalized&&(e=Me(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=Nn(e,this.array)),e}setW(t,e){return this.normalized&&(e=Me(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=Me(e,this.array),i=Me(i,this.array)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,s){return t*=this.itemSize,this.normalized&&(e=Me(e,this.array),i=Me(i,this.array),s=Me(s,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this}setXYZW(t,e,i,s,r){return t*=this.itemSize,this.normalized&&(e=Me(e,this.array),i=Me(i,this.array),s=Me(s,this.array),r=Me(r,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==oc&&(t.usage=this.usage),t}}class Vu extends hn{constructor(t,e,i){super(new Uint16Array(t),e,i)}}class Hu extends hn{constructor(t,e,i){super(new Uint32Array(t),e,i)}}class de extends hn{constructor(t,e,i){super(new Float32Array(t),e,i)}}let ld=0;const En=new ye,eo=new ke,rs=new C,xn=new Gi,ks=new Gi,Ze=new C;class We extends As{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:ld++}),this.uuid=Hn(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Fu(t)?Hu:Vu)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){const e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);const i=this.attributes.normal;if(i!==void 0){const r=new ce().getNormalMatrix(t);i.applyNormalMatrix(r),i.needsUpdate=!0}const s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return En.makeRotationFromQuaternion(t),this.applyMatrix4(En),this}rotateX(t){return En.makeRotationX(t),this.applyMatrix4(En),this}rotateY(t){return En.makeRotationY(t),this.applyMatrix4(En),this}rotateZ(t){return En.makeRotationZ(t),this.applyMatrix4(En),this}translate(t,e,i){return En.makeTranslation(t,e,i),this.applyMatrix4(En),this}scale(t,e,i){return En.makeScale(t,e,i),this.applyMatrix4(En),this}lookAt(t){return eo.lookAt(t),eo.updateMatrix(),this.applyMatrix4(eo.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(rs).negate(),this.translate(rs.x,rs.y,rs.z),this}setFromPoints(t){const e=this.getAttribute("position");if(e===void 0){const i=[];for(let s=0,r=t.length;s<r;s++){const a=t[s];i.push(a.x,a.y,a.z||0)}this.setAttribute("position",new de(i,3))}else{const i=Math.min(t.length,e.count);for(let s=0;s<i;s++){const r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Gi);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new C(-1/0,-1/0,-1/0),new C(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,s=e.length;i<s;i++){const r=e[i];xn.setFromBufferAttribute(r),this.morphTargetsRelative?(Ze.addVectors(this.boundingBox.min,xn.min),this.boundingBox.expandByPoint(Ze),Ze.addVectors(this.boundingBox.max,xn.max),this.boundingBox.expandByPoint(Ze)):(this.boundingBox.expandByPoint(xn.min),this.boundingBox.expandByPoint(xn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Cs);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new C,1/0);return}if(t){const i=this.boundingSphere.center;if(xn.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){const o=e[r];ks.setFromBufferAttribute(o),this.morphTargetsRelative?(Ze.addVectors(xn.min,ks.min),xn.expandByPoint(Ze),Ze.addVectors(xn.max,ks.max),xn.expandByPoint(Ze)):(xn.expandByPoint(ks.min),xn.expandByPoint(ks.max))}xn.getCenter(i);let s=0;for(let r=0,a=t.count;r<a;r++)Ze.fromBufferAttribute(t,r),s=Math.max(s,i.distanceToSquared(Ze));if(e)for(let r=0,a=e.length;r<a;r++){const o=e[r],c=this.morphTargetsRelative;for(let l=0,h=o.count;l<h;l++)Ze.fromBufferAttribute(o,l),c&&(rs.fromBufferAttribute(t,l),Ze.add(rs)),s=Math.max(s,i.distanceToSquared(Ze))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const i=e.position,s=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new hn(new Float32Array(4*i.count),4));const a=this.getAttribute("tangent"),o=[],c=[];for(let L=0;L<i.count;L++)o[L]=new C,c[L]=new C;const l=new C,h=new C,u=new C,f=new mt,d=new mt,g=new mt,_=new C,m=new C;function p(L,S,y){l.fromBufferAttribute(i,L),h.fromBufferAttribute(i,S),u.fromBufferAttribute(i,y),f.fromBufferAttribute(r,L),d.fromBufferAttribute(r,S),g.fromBufferAttribute(r,y),h.sub(l),u.sub(l),d.sub(f),g.sub(f);const R=1/(d.x*g.y-g.x*d.y);isFinite(R)&&(_.copy(h).multiplyScalar(g.y).addScaledVector(u,-d.y).multiplyScalar(R),m.copy(u).multiplyScalar(d.x).addScaledVector(h,-g.x).multiplyScalar(R),o[L].add(_),o[S].add(_),o[y].add(_),c[L].add(m),c[S].add(m),c[y].add(m))}let b=this.groups;b.length===0&&(b=[{start:0,count:t.count}]);for(let L=0,S=b.length;L<S;++L){const y=b[L],R=y.start,N=y.count;for(let W=R,$=R+N;W<$;W+=3)p(t.getX(W+0),t.getX(W+1),t.getX(W+2))}const x=new C,v=new C,T=new C,E=new C;function P(L){T.fromBufferAttribute(s,L),E.copy(T);const S=o[L];x.copy(S),x.sub(T.multiplyScalar(T.dot(S))).normalize(),v.crossVectors(E,S);const R=v.dot(c[L])<0?-1:1;a.setXYZW(L,x.x,x.y,x.z,R)}for(let L=0,S=b.length;L<S;++L){const y=b[L],R=y.start,N=y.count;for(let W=R,$=R+N;W<$;W+=3)P(t.getX(W+0)),P(t.getX(W+1)),P(t.getX(W+2))}}computeVertexNormals(){const t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new hn(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let f=0,d=i.count;f<d;f++)i.setXYZ(f,0,0,0);const s=new C,r=new C,a=new C,o=new C,c=new C,l=new C,h=new C,u=new C;if(t)for(let f=0,d=t.count;f<d;f+=3){const g=t.getX(f+0),_=t.getX(f+1),m=t.getX(f+2);s.fromBufferAttribute(e,g),r.fromBufferAttribute(e,_),a.fromBufferAttribute(e,m),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),o.fromBufferAttribute(i,g),c.fromBufferAttribute(i,_),l.fromBufferAttribute(i,m),o.add(h),c.add(h),l.add(h),i.setXYZ(g,o.x,o.y,o.z),i.setXYZ(_,c.x,c.y,c.z),i.setXYZ(m,l.x,l.y,l.z)}else for(let f=0,d=e.count;f<d;f+=3)s.fromBufferAttribute(e,f+0),r.fromBufferAttribute(e,f+1),a.fromBufferAttribute(e,f+2),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),i.setXYZ(f+0,h.x,h.y,h.z),i.setXYZ(f+1,h.x,h.y,h.z),i.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)Ze.fromBufferAttribute(t,e),Ze.normalize(),t.setXYZ(e,Ze.x,Ze.y,Ze.z)}toNonIndexed(){function t(o,c){const l=o.array,h=o.itemSize,u=o.normalized,f=new l.constructor(c.length*h);let d=0,g=0;for(let _=0,m=c.length;_<m;_++){o.isInterleavedBufferAttribute?d=c[_]*o.data.stride+o.offset:d=c[_]*h;for(let p=0;p<h;p++)f[g++]=l[d++]}return new hn(f,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const e=new We,i=this.index.array,s=this.attributes;for(const o in s){const c=s[o],l=t(c,i);e.setAttribute(o,l)}const r=this.morphAttributes;for(const o in r){const c=[],l=r[o];for(let h=0,u=l.length;h<u;h++){const f=l[h],d=t(f,i);c.push(d)}e.morphAttributes[o]=c}e.morphTargetsRelative=this.morphTargetsRelative;const a=this.groups;for(let o=0,c=a.length;o<c;o++){const l=a[o];e.addGroup(l.start,l.count,l.materialIndex)}return e}toJSON(){const t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){const c=this.parameters;for(const l in c)c[l]!==void 0&&(t[l]=c[l]);return t}t.data={attributes:{}};const e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});const i=this.attributes;for(const c in i){const l=i[c];t.data.attributes[c]=l.toJSON(t.data)}const s={};let r=!1;for(const c in this.morphAttributes){const l=this.morphAttributes[c],h=[];for(let u=0,f=l.length;u<f;u++){const d=l[u];h.push(d.toJSON(t.data))}h.length>0&&(s[c]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);const a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));const o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const e={};this.name=t.name;const i=t.index;i!==null&&this.setIndex(i.clone());const s=t.attributes;for(const l in s){const h=s[l];this.setAttribute(l,h.clone(e))}const r=t.morphAttributes;for(const l in r){const h=[],u=r[l];for(let f=0,d=u.length;f<d;f++)h.push(u[f].clone(e));this.morphAttributes[l]=h}this.morphTargetsRelative=t.morphTargetsRelative;const a=t.groups;for(let l=0,h=a.length;l<h;l++){const u=a[l];this.addGroup(u.start,u.count,u.materialIndex)}const o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());const c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const ul=new ye,Ai=new zu,Or=new Cs,hl=new C,zr=new C,Br=new C,kr=new C,no=new C,Vr=new C,fl=new C,Hr=new C;class q extends ke{constructor(t=new We,e=new mn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){const e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){const s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){const o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){const i=this.geometry,s=i.attributes.position,r=i.morphAttributes.position,a=i.morphTargetsRelative;e.fromBufferAttribute(s,t);const o=this.morphTargetInfluences;if(r&&o){Vr.set(0,0,0);for(let c=0,l=r.length;c<l;c++){const h=o[c],u=r[c];h!==0&&(no.fromBufferAttribute(u,t),a?Vr.addScaledVector(no,h):Vr.addScaledVector(no.sub(e),h))}e.add(Vr)}return e}raycast(t,e){const i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Or.copy(i.boundingSphere),Or.applyMatrix4(r),Ai.copy(t.ray).recast(t.near),!(Or.containsPoint(Ai.origin)===!1&&(Ai.intersectSphere(Or,hl)===null||Ai.origin.distanceToSquared(hl)>(t.far-t.near)**2))&&(ul.copy(r).invert(),Ai.copy(t.ray).applyMatrix4(ul),!(i.boundingBox!==null&&Ai.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,Ai)))}_computeIntersections(t,e,i){let s;const r=this.geometry,a=this.material,o=r.index,c=r.attributes.position,l=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,f=r.groups,d=r.drawRange;if(o!==null)if(Array.isArray(a))for(let g=0,_=f.length;g<_;g++){const m=f[g],p=a[m.materialIndex],b=Math.max(m.start,d.start),x=Math.min(o.count,Math.min(m.start+m.count,d.start+d.count));for(let v=b,T=x;v<T;v+=3){const E=o.getX(v),P=o.getX(v+1),L=o.getX(v+2);s=Gr(this,p,t,i,l,h,u,E,P,L),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{const g=Math.max(0,d.start),_=Math.min(o.count,d.start+d.count);for(let m=g,p=_;m<p;m+=3){const b=o.getX(m),x=o.getX(m+1),v=o.getX(m+2);s=Gr(this,a,t,i,l,h,u,b,x,v),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}else if(c!==void 0)if(Array.isArray(a))for(let g=0,_=f.length;g<_;g++){const m=f[g],p=a[m.materialIndex],b=Math.max(m.start,d.start),x=Math.min(c.count,Math.min(m.start+m.count,d.start+d.count));for(let v=b,T=x;v<T;v+=3){const E=v,P=v+1,L=v+2;s=Gr(this,p,t,i,l,h,u,E,P,L),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{const g=Math.max(0,d.start),_=Math.min(c.count,d.start+d.count);for(let m=g,p=_;m<p;m+=3){const b=m,x=m+1,v=m+2;s=Gr(this,a,t,i,l,h,u,b,x,v),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}}}function ud(n,t,e,i,s,r,a,o){let c;if(t.side===nn?c=i.intersectTriangle(a,r,s,!0,o):c=i.intersectTriangle(s,r,a,t.side===ai,o),c===null)return null;Hr.copy(o),Hr.applyMatrix4(n.matrixWorld);const l=e.ray.origin.distanceTo(Hr);return l<e.near||l>e.far?null:{distance:l,point:Hr.clone(),object:n}}function Gr(n,t,e,i,s,r,a,o,c,l){n.getVertexPosition(o,zr),n.getVertexPosition(c,Br),n.getVertexPosition(l,kr);const h=ud(n,t,e,i,zr,Br,kr,fl);if(h){const u=new C;An.getBarycoord(fl,zr,Br,kr,u),s&&(h.uv=An.getInterpolatedAttribute(s,o,c,l,u,new mt)),r&&(h.uv1=An.getInterpolatedAttribute(r,o,c,l,u,new mt)),a&&(h.normal=An.getInterpolatedAttribute(a,o,c,l,u,new C),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));const f={a:o,b:c,c:l,normal:new C,materialIndex:0};An.getNormal(zr,Br,kr,f.normal),h.face=f,h.barycoord=u}return h}class Ps extends We{constructor(t=1,e=1,i=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:s,heightSegments:r,depthSegments:a};const o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);const c=[],l=[],h=[],u=[];let f=0,d=0;g("z","y","x",-1,-1,i,e,t,a,r,0),g("z","y","x",1,-1,i,e,-t,a,r,1),g("x","z","y",1,1,t,i,e,s,a,2),g("x","z","y",1,-1,t,i,-e,s,a,3),g("x","y","z",1,-1,t,e,i,s,r,4),g("x","y","z",-1,-1,t,e,-i,s,r,5),this.setIndex(c),this.setAttribute("position",new de(l,3)),this.setAttribute("normal",new de(h,3)),this.setAttribute("uv",new de(u,2));function g(_,m,p,b,x,v,T,E,P,L,S){const y=v/P,R=T/L,N=v/2,W=T/2,$=E/2,K=P+1,tt=L+1;let it=0,z=0;const lt=new C;for(let _t=0;_t<tt;_t++){const ft=_t*R-W;for(let It=0;It<K;It++){const Bt=It*y-N;lt[_]=Bt*b,lt[m]=ft*x,lt[p]=$,l.push(lt.x,lt.y,lt.z),lt[_]=0,lt[m]=0,lt[p]=E>0?1:-1,h.push(lt.x,lt.y,lt.z),u.push(It/P),u.push(1-_t/L),it+=1}}for(let _t=0;_t<L;_t++)for(let ft=0;ft<P;ft++){const It=f+ft+K*_t,Bt=f+ft+K*(_t+1),le=f+(ft+1)+K*(_t+1),te=f+(ft+1)+K*_t;c.push(It,Bt,te),c.push(Bt,le,te),z+=6}o.addGroup(d,z,S),d+=z,f+=it}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Ps(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}function Es(n){const t={};for(const e in n){t[e]={};for(const i in n[e]){const s=n[e][i];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=s.clone():Array.isArray(s)?t[e][i]=s.slice():t[e][i]=s}}return t}function on(n){const t={};for(let e=0;e<n.length;e++){const i=Es(n[e]);for(const s in i)t[s]=i[s]}return t}function hd(n){const t=[];for(let e=0;e<n.length;e++)t.push(n[e].clone());return t}function Gu(n){const t=n.getRenderTarget();return t===null?n.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:xe.workingColorSpace}const fd={clone:Es,merge:on};var dd=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,pd=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class On extends Wi{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=dd,this.fragmentShader=pd,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Es(t.uniforms),this.uniformsGroups=hd(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){const e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(const s in this.uniforms){const a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;const i={};for(const s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}}class Wu extends ke{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ye,this.projectionMatrix=new ye,this.projectionMatrixInverse=new ye,this.coordinateSystem=Vn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const fi=new C,dl=new mt,pl=new mt;class Mn extends Wu{constructor(t=50,e=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const e=.5*this.getFilmHeight()/t;this.fov=ur*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan($s*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return ur*2*Math.atan(Math.tan($s*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,i){fi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(fi.x,fi.y).multiplyScalar(-t/fi.z),fi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(fi.x,fi.y).multiplyScalar(-t/fi.z)}getViewSize(t,e){return this.getViewBounds(t,dl,pl),e.subVectors(pl,dl)}setViewOffset(t,e,i,s,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let e=t*Math.tan($s*.5*this.fov)/this.zoom,i=2*e,s=this.aspect*i,r=-.5*s;const a=this.view;if(this.view!==null&&this.view.enabled){const c=a.fullWidth,l=a.fullHeight;r+=a.offsetX*s/c,e-=a.offsetY*i/l,s*=a.width/c,i*=a.height/l}const o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-i,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}}const as=-90,os=1;class md extends ke{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;const s=new Mn(as,os,t,e);s.layers=this.layers,this.add(s);const r=new Mn(as,os,t,e);r.layers=this.layers,this.add(r);const a=new Mn(as,os,t,e);a.layers=this.layers,this.add(a);const o=new Mn(as,os,t,e);o.layers=this.layers,this.add(o);const c=new Mn(as,os,t,e);c.layers=this.layers,this.add(c);const l=new Mn(as,os,t,e);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){const t=this.coordinateSystem,e=this.children.concat(),[i,s,r,a,o,c]=e;for(const l of e)this.remove(l);if(t===Vn)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===_a)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const l of e)this.add(l),l.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();const{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[r,a,o,c,l,h]=this.children,u=t.getRenderTarget(),f=t.getActiveCubeFace(),d=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;const _=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,t.setRenderTarget(i,0,s),t.render(e,r),t.setRenderTarget(i,1,s),t.render(e,a),t.setRenderTarget(i,2,s),t.render(e,o),t.setRenderTarget(i,3,s),t.render(e,c),t.setRenderTarget(i,4,s),t.render(e,l),i.texture.generateMipmaps=_,t.setRenderTarget(i,5,s),t.render(e,h),t.setRenderTarget(u,f,d),t.xr.enabled=g,i.texture.needsPMREMUpdate=!0}}class Xu extends sn{constructor(t=[],e=Ss,i,s,r,a,o,c,l,h){super(t,e,i,s,r,a,o,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class gd extends Vi{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;const i={width:t,height:t,depth:1},s=[i,i,i,i,i,i];this.texture=new Xu(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;const i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Ps(5,5,5),r=new On({name:"CubemapFromEquirect",uniforms:Es(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:nn,blending:gi});r.uniforms.tEquirect.value=e;const a=new q(s,r),o=e.minFilter;return e.minFilter===Fi&&(e.minFilter=Rn),new md(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,i=!0,s=!0){const r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,i,s);t.setRenderTarget(r)}}class me extends ke{constructor(){super(),this.isGroup=!0,this.type="Group"}}const vd={type:"move"};class io{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new me,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new me,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new C,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new C),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new me,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new C,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new C),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const e=this._hand;if(e)for(const i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let s=null,r=null,a=null;const o=this._targetRay,c=this._grip,l=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(l&&t.hand){a=!0;for(const _ of t.hand.values()){const m=e.getJointPose(_,i),p=this._getHandJoint(l,_);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}const h=l.joints["index-finger-tip"],u=l.joints["thumb-tip"],f=h.position.distanceTo(u.position),d=.02,g=.005;l.inputState.pinching&&f>d+g?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!l.inputState.pinching&&f<=d-g&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else c!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,i),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1));o!==null&&(s=e.getPose(t.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(vd)))}return o!==null&&(o.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){const i=new me;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}}class Tc{constructor(t,e=1,i=1e3){this.isFog=!0,this.name="",this.color=new Zt(t),this.near=e,this.far=i}clone(){return new Tc(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}}class _d extends ke{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new qn,this.environmentIntensity=1,this.environmentRotation=new qn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}}class xd{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=oc,this.updateRanges=[],this.version=0,this.uuid=Hn()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,i){t*=this.stride,i*=e.stride;for(let s=0,r=this.stride;s<r;s++)this.array[t+s]=e.array[i+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Hn()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);const e=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),i=new this.constructor(e,this.stride);return i.setUsage(this.usage),i}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){return t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Hn()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}}const an=new C;class Ma{constructor(t,e,i,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=i,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,i=this.data.count;e<i;e++)an.fromBufferAttribute(this,e),an.applyMatrix4(t),this.setXYZ(e,an.x,an.y,an.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)an.fromBufferAttribute(this,e),an.applyNormalMatrix(t),this.setXYZ(e,an.x,an.y,an.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)an.fromBufferAttribute(this,e),an.transformDirection(t),this.setXYZ(e,an.x,an.y,an.z);return this}getComponent(t,e){let i=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(i=Nn(i,this.array)),i}setComponent(t,e,i){return this.normalized&&(i=Me(i,this.array)),this.data.array[t*this.data.stride+this.offset+e]=i,this}setX(t,e){return this.normalized&&(e=Me(e,this.array)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=Me(e,this.array)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=Me(e,this.array)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=Me(e,this.array)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=Nn(e,this.array)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=Nn(e,this.array)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=Nn(e,this.array)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=Nn(e,this.array)),e}setXY(t,e,i){return t=t*this.data.stride+this.offset,this.normalized&&(e=Me(e,this.array),i=Me(i,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=i,this}setXYZ(t,e,i,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=Me(e,this.array),i=Me(i,this.array),s=Me(s,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=i,this.data.array[t+2]=s,this}setXYZW(t,e,i,s,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=Me(e,this.array),i=Me(i,this.array),s=Me(s,this.array),r=Me(r,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=i,this.data.array[t+2]=s,this.data.array[t+3]=r,this}clone(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let i=0;i<this.count;i++){const s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return new hn(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new Ma(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let i=0;i<this.count;i++){const s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}class Ac extends Wi{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Zt(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}let cs;const Vs=new C,ls=new C,us=new C,hs=new mt,Hs=new mt,qu=new ye,Wr=new C,Gs=new C,Xr=new C,ml=new mt,so=new mt,gl=new mt;class Yu extends ke{constructor(t=new Ac){if(super(),this.isSprite=!0,this.type="Sprite",cs===void 0){cs=new We;const e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),i=new xd(e,5);cs.setIndex([0,1,2,0,2,3]),cs.setAttribute("position",new Ma(i,3,0,!1)),cs.setAttribute("uv",new Ma(i,2,3,!1))}this.geometry=cs,this.material=t,this.center=new mt(.5,.5),this.count=1}raycast(t,e){t.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),ls.setFromMatrixScale(this.matrixWorld),qu.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),us.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&ls.multiplyScalar(-us.z);const i=this.material.rotation;let s,r;i!==0&&(r=Math.cos(i),s=Math.sin(i));const a=this.center;qr(Wr.set(-.5,-.5,0),us,a,ls,s,r),qr(Gs.set(.5,-.5,0),us,a,ls,s,r),qr(Xr.set(.5,.5,0),us,a,ls,s,r),ml.set(0,0),so.set(1,0),gl.set(1,1);let o=t.ray.intersectTriangle(Wr,Gs,Xr,!1,Vs);if(o===null&&(qr(Gs.set(-.5,.5,0),us,a,ls,s,r),so.set(0,1),o=t.ray.intersectTriangle(Wr,Xr,Gs,!1,Vs),o===null))return;const c=t.ray.origin.distanceTo(Vs);c<t.near||c>t.far||e.push({distance:c,point:Vs.clone(),uv:An.getInterpolation(Vs,Wr,Gs,Xr,ml,so,gl,new mt),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}}function qr(n,t,e,i,s,r){hs.subVectors(n,e).addScalar(.5).multiply(i),s!==void 0?(Hs.x=r*hs.x-s*hs.y,Hs.y=s*hs.x+r*hs.y):Hs.copy(hs),n.copy(t),n.x+=Hs.x,n.y+=Hs.y,n.applyMatrix4(qu)}class Zu extends sn{constructor(t=null,e=1,i=1,s,r,a,o,c,l=un,h=un,u,f){super(null,a,o,c,l,h,s,r,u,f),this.isDataTexture=!0,this.image={data:t,width:e,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class vl extends hn{constructor(t,e,i,s=1){super(t,e,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){const t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}}const fs=new ye,_l=new ye,Yr=[],xl=new Gi,Md=new ye,Ws=new q,Xs=new Cs;class Ml extends q{constructor(t,e,i){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new vl(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<i;s++)this.setMatrixAt(s,Md)}computeBoundingBox(){const t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Gi),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,fs),xl.copy(t.boundingBox).applyMatrix4(fs),this.boundingBox.union(xl)}computeBoundingSphere(){const t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Cs),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,fs),Xs.copy(t.boundingSphere).applyMatrix4(fs),this.boundingSphere.union(Xs)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){const i=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=i.length+1,a=t*r+1;for(let o=0;o<i.length;o++)i[o]=s[a+o]}raycast(t,e){const i=this.matrixWorld,s=this.count;if(Ws.geometry=this.geometry,Ws.material=this.material,Ws.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Xs.copy(this.boundingSphere),Xs.applyMatrix4(i),t.ray.intersectsSphere(Xs)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,fs),_l.multiplyMatrices(i,fs),Ws.matrixWorld=_l,Ws.raycast(t,Yr);for(let a=0,o=Yr.length;a<o;a++){const c=Yr[a];c.instanceId=r,c.object=this,e.push(c)}Yr.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new vl(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){const i=e.morphTargetInfluences,s=i.length+1;this.morphTexture===null&&(this.morphTexture=new Zu(new Float32Array(s*this.count),s,this.count,Mc,kn));const r=this.morphTexture.source.data.data;let a=0;for(let l=0;l<i.length;l++)a+=i[l];const o=this.geometry.morphTargetsRelative?1:1-a,c=s*t;r[c]=o,r.set(i,c+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}}const ro=new C,yd=new C,Sd=new ce;class Li{constructor(t=new C(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,s){return this.normal.set(t,e,i),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){const s=ro.subVectors(i,e).cross(yd.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){const i=t.delta(ro),s=this.normal.dot(i);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;const r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(i,r)}intersectsLine(t){const e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){const i=e||Sd.getNormalMatrix(t),s=this.coplanarPoint(ro).applyMatrix4(t),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}}const Ri=new Cs,bd=new mt(.5,.5),Zr=new C;class Rc{constructor(t=new Li,e=new Li,i=new Li,s=new Li,r=new Li,a=new Li){this.planes=[t,e,i,s,r,a]}set(t,e,i,s,r,a){const o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(i),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(t){const e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=Vn,i=!1){const s=this.planes,r=t.elements,a=r[0],o=r[1],c=r[2],l=r[3],h=r[4],u=r[5],f=r[6],d=r[7],g=r[8],_=r[9],m=r[10],p=r[11],b=r[12],x=r[13],v=r[14],T=r[15];if(s[0].setComponents(l-a,d-h,p-g,T-b).normalize(),s[1].setComponents(l+a,d+h,p+g,T+b).normalize(),s[2].setComponents(l+o,d+u,p+_,T+x).normalize(),s[3].setComponents(l-o,d-u,p-_,T-x).normalize(),i)s[4].setComponents(c,f,m,v).normalize(),s[5].setComponents(l-c,d-f,p-m,T-v).normalize();else if(s[4].setComponents(l-c,d-f,p-m,T-v).normalize(),e===Vn)s[5].setComponents(l+c,d+f,p+m,T+v).normalize();else if(e===_a)s[5].setComponents(c,f,m,v).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Ri.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Ri.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Ri)}intersectsSprite(t){Ri.center.set(0,0,0);const e=bd.distanceTo(t.center);return Ri.radius=.7071067811865476+e,Ri.applyMatrix4(t.matrixWorld),this.intersectsSphere(Ri)}intersectsSphere(t){const e=this.planes,i=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(t){const e=this.planes;for(let i=0;i<6;i++){const s=e[i];if(Zr.x=s.normal.x>0?t.max.x:t.min.x,Zr.y=s.normal.y>0?t.max.y:t.min.y,Zr.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Zr)<0)return!1}return!0}containsPoint(t){const e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class wd extends Wi{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Zt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}const yl=new ye,cc=new zu,Kr=new Cs,Jr=new C;class Ed extends ke{constructor(t=new We,e=new wd){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){const i=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,a=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Kr.copy(i.boundingSphere),Kr.applyMatrix4(s),Kr.radius+=r,t.ray.intersectsSphere(Kr)===!1)return;yl.copy(s).invert(),cc.copy(t.ray).applyMatrix4(yl);const o=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=o*o,l=i.index,u=i.attributes.position;if(l!==null){const f=Math.max(0,a.start),d=Math.min(l.count,a.start+a.count);for(let g=f,_=d;g<_;g++){const m=l.getX(g);Jr.fromBufferAttribute(u,m),Sl(Jr,m,c,s,t,e,this)}}else{const f=Math.max(0,a.start),d=Math.min(u.count,a.start+a.count);for(let g=f,_=d;g<_;g++)Jr.fromBufferAttribute(u,g),Sl(Jr,g,c,s,t,e,this)}}updateMorphTargets(){const e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){const s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){const o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}}function Sl(n,t,e,i,s,r,a){const o=cc.distanceSqToPoint(n);if(o<e){const c=new C;cc.closestPointToPoint(n,c),c.applyMatrix4(i);const l=s.ray.origin.distanceTo(c);if(l<s.near||l>s.far)return;r.push({distance:l,distanceToRay:Math.sqrt(o),point:c,index:t,face:null,faceIndex:null,barycoord:null,object:a})}}class Ku extends sn{constructor(t,e,i,s,r,a,o,c,l){super(t,e,i,s,r,a,o,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}}class Ju extends sn{constructor(t,e,i=ki,s,r,a,o=un,c=un,l,h=cr,u=1){if(h!==cr&&h!==lr)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const f={width:t,height:e,depth:u};super(f,s,r,a,o,c,h,i,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Ec(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){const e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}}class $u extends sn{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}}class mi extends We{constructor(t=1,e=1,i=4,s=8,r=1){super(),this.type="CapsuleGeometry",this.parameters={radius:t,height:e,capSegments:i,radialSegments:s,heightSegments:r},e=Math.max(0,e),i=Math.max(1,Math.floor(i)),s=Math.max(3,Math.floor(s)),r=Math.max(1,Math.floor(r));const a=[],o=[],c=[],l=[],h=e/2,u=Math.PI/2*t,f=e,d=2*u+f,g=i*2+r,_=s+1,m=new C,p=new C;for(let b=0;b<=g;b++){let x=0,v=0,T=0,E=0;if(b<=i){const S=b/i,y=S*Math.PI/2;v=-h-t*Math.cos(y),T=t*Math.sin(y),E=-t*Math.cos(y),x=S*u}else if(b<=i+r){const S=(b-i)/r;v=-h+S*e,T=t,E=0,x=u+S*f}else{const S=(b-i-r)/i,y=S*Math.PI/2;v=h+t*Math.sin(y),T=t*Math.cos(y),E=t*Math.sin(y),x=u+f+S*u}const P=Math.max(0,Math.min(1,x/d));let L=0;b===0?L=.5/s:b===g&&(L=-.5/s);for(let S=0;S<=s;S++){const y=S/s,R=y*Math.PI*2,N=Math.sin(R),W=Math.cos(R);p.x=-T*W,p.y=v,p.z=T*N,o.push(p.x,p.y,p.z),m.set(-T*W,E,T*N),m.normalize(),c.push(m.x,m.y,m.z),l.push(y+L,P)}if(b>0){const S=(b-1)*_;for(let y=0;y<s;y++){const R=S+y,N=S+y+1,W=b*_+y,$=b*_+y+1;a.push(R,N,W),a.push(N,$,W)}}}this.setIndex(a),this.setAttribute("position",new de(o,3)),this.setAttribute("normal",new de(c,3)),this.setAttribute("uv",new de(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new mi(t.radius,t.height,t.capSegments,t.radialSegments,t.heightSegments)}}class Cc extends We{constructor(t=1,e=32,i=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:i,thetaLength:s},e=Math.max(3,e);const r=[],a=[],o=[],c=[],l=new C,h=new mt;a.push(0,0,0),o.push(0,0,1),c.push(.5,.5);for(let u=0,f=3;u<=e;u++,f+=3){const d=i+u/e*s;l.x=t*Math.cos(d),l.y=t*Math.sin(d),a.push(l.x,l.y,l.z),o.push(0,0,1),h.x=(a[f]/t+1)/2,h.y=(a[f+1]/t+1)/2,c.push(h.x,h.y)}for(let u=1;u<=e;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new de(a,3)),this.setAttribute("normal",new de(o,3)),this.setAttribute("uv",new de(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Cc(t.radius,t.segments,t.thetaStart,t.thetaLength)}}class we extends We{constructor(t=1,e=1,i=1,s=32,r=1,a=!1,o=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:i,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:c};const l=this;s=Math.floor(s),r=Math.floor(r);const h=[],u=[],f=[],d=[];let g=0;const _=[],m=i/2;let p=0;b(),a===!1&&(t>0&&x(!0),e>0&&x(!1)),this.setIndex(h),this.setAttribute("position",new de(u,3)),this.setAttribute("normal",new de(f,3)),this.setAttribute("uv",new de(d,2));function b(){const v=new C,T=new C;let E=0;const P=(e-t)/i;for(let L=0;L<=r;L++){const S=[],y=L/r,R=y*(e-t)+t;for(let N=0;N<=s;N++){const W=N/s,$=W*c+o,K=Math.sin($),tt=Math.cos($);T.x=R*K,T.y=-y*i+m,T.z=R*tt,u.push(T.x,T.y,T.z),v.set(K,P,tt).normalize(),f.push(v.x,v.y,v.z),d.push(W,1-y),S.push(g++)}_.push(S)}for(let L=0;L<s;L++)for(let S=0;S<r;S++){const y=_[S][L],R=_[S+1][L],N=_[S+1][L+1],W=_[S][L+1];(t>0||S!==0)&&(h.push(y,R,W),E+=3),(e>0||S!==r-1)&&(h.push(R,N,W),E+=3)}l.addGroup(p,E,0),p+=E}function x(v){const T=g,E=new mt,P=new C;let L=0;const S=v===!0?t:e,y=v===!0?1:-1;for(let N=1;N<=s;N++)u.push(0,m*y,0),f.push(0,y,0),d.push(.5,.5),g++;const R=g;for(let N=0;N<=s;N++){const $=N/s*c+o,K=Math.cos($),tt=Math.sin($);P.x=S*tt,P.y=m*y,P.z=S*K,u.push(P.x,P.y,P.z),f.push(0,y,0),E.x=K*.5+.5,E.y=tt*.5*y+.5,d.push(E.x,E.y),g++}for(let N=0;N<s;N++){const W=T+N,$=R+N;v===!0?h.push($,$+1,W):h.push($+1,$,W),L+=3}l.addGroup(p,L,v===!0?1:2),p+=L}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new we(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class Ke extends we{constructor(t=1,e=1,i=32,s=1,r=!1,a=0,o=Math.PI*2){super(0,t,e,i,s,r,a,o),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:i,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(t){return new Ke(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class Mr extends We{constructor(t=[],e=[],i=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:i,detail:s};const r=[],a=[];o(s),l(i),h(),this.setAttribute("position",new de(r,3)),this.setAttribute("normal",new de(r.slice(),3)),this.setAttribute("uv",new de(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function o(b){const x=new C,v=new C,T=new C;for(let E=0;E<e.length;E+=3)d(e[E+0],x),d(e[E+1],v),d(e[E+2],T),c(x,v,T,b)}function c(b,x,v,T){const E=T+1,P=[];for(let L=0;L<=E;L++){P[L]=[];const S=b.clone().lerp(v,L/E),y=x.clone().lerp(v,L/E),R=E-L;for(let N=0;N<=R;N++)N===0&&L===E?P[L][N]=S:P[L][N]=S.clone().lerp(y,N/R)}for(let L=0;L<E;L++)for(let S=0;S<2*(E-L)-1;S++){const y=Math.floor(S/2);S%2===0?(f(P[L][y+1]),f(P[L+1][y]),f(P[L][y])):(f(P[L][y+1]),f(P[L+1][y+1]),f(P[L+1][y]))}}function l(b){const x=new C;for(let v=0;v<r.length;v+=3)x.x=r[v+0],x.y=r[v+1],x.z=r[v+2],x.normalize().multiplyScalar(b),r[v+0]=x.x,r[v+1]=x.y,r[v+2]=x.z}function h(){const b=new C;for(let x=0;x<r.length;x+=3){b.x=r[x+0],b.y=r[x+1],b.z=r[x+2];const v=m(b)/2/Math.PI+.5,T=p(b)/Math.PI+.5;a.push(v,1-T)}g(),u()}function u(){for(let b=0;b<a.length;b+=6){const x=a[b+0],v=a[b+2],T=a[b+4],E=Math.max(x,v,T),P=Math.min(x,v,T);E>.9&&P<.1&&(x<.2&&(a[b+0]+=1),v<.2&&(a[b+2]+=1),T<.2&&(a[b+4]+=1))}}function f(b){r.push(b.x,b.y,b.z)}function d(b,x){const v=b*3;x.x=t[v+0],x.y=t[v+1],x.z=t[v+2]}function g(){const b=new C,x=new C,v=new C,T=new C,E=new mt,P=new mt,L=new mt;for(let S=0,y=0;S<r.length;S+=9,y+=6){b.set(r[S+0],r[S+1],r[S+2]),x.set(r[S+3],r[S+4],r[S+5]),v.set(r[S+6],r[S+7],r[S+8]),E.set(a[y+0],a[y+1]),P.set(a[y+2],a[y+3]),L.set(a[y+4],a[y+5]),T.copy(b).add(x).add(v).divideScalar(3);const R=m(T);_(E,y+0,b,R),_(P,y+2,x,R),_(L,y+4,v,R)}}function _(b,x,v,T){T<0&&b.x===1&&(a[x]=b.x-1),v.x===0&&v.z===0&&(a[x]=T/2/Math.PI+.5)}function m(b){return Math.atan2(b.z,-b.x)}function p(b){return Math.atan2(-b.y,Math.sqrt(b.x*b.x+b.z*b.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Mr(t.vertices,t.indices,t.radius,t.details)}}class Pc extends Mr{constructor(t=1,e=0){const i=(1+Math.sqrt(5))/2,s=1/i,r=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-s,-i,0,-s,i,0,s,-i,0,s,i,-s,-i,0,-s,i,0,s,-i,0,s,i,0,-i,0,-s,i,0,-s,-i,0,s,i,0,s],a=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(r,a,t,e),this.type="DodecahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new Pc(t.radius,t.detail)}}class Zn{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(t,e){const i=this.getUtoTmapping(t);return this.getPoint(i,e)}getPoints(t=5){const e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return e}getSpacedPoints(t=5){const e=[];for(let i=0;i<=t;i++)e.push(this.getPointAt(i/t));return e}getLength(){const t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const e=[];let i,s=this.getPoint(0),r=0;e.push(0);for(let a=1;a<=t;a++)i=this.getPoint(a/t),r+=i.distanceTo(s),e.push(r),s=i;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){const i=this.getLengths();let s=0;const r=i.length;let a;e?a=e:a=t*i[r-1];let o=0,c=r-1,l;for(;o<=c;)if(s=Math.floor(o+(c-o)/2),l=i[s]-a,l<0)o=s+1;else if(l>0)c=s-1;else{c=s;break}if(s=c,i[s]===a)return s/(r-1);const h=i[s],f=i[s+1]-h,d=(a-h)/f;return(s+d)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);const a=this.getPoint(s),o=this.getPoint(r),c=e||(a.isVector2?new mt:new C);return c.copy(o).sub(a).normalize(),c}getTangentAt(t,e){const i=this.getUtoTmapping(t);return this.getTangent(i,e)}computeFrenetFrames(t,e=!1){const i=new C,s=[],r=[],a=[],o=new C,c=new ye;for(let d=0;d<=t;d++){const g=d/t;s[d]=this.getTangentAt(g,new C)}r[0]=new C,a[0]=new C;let l=Number.MAX_VALUE;const h=Math.abs(s[0].x),u=Math.abs(s[0].y),f=Math.abs(s[0].z);h<=l&&(l=h,i.set(1,0,0)),u<=l&&(l=u,i.set(0,1,0)),f<=l&&i.set(0,0,1),o.crossVectors(s[0],i).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let d=1;d<=t;d++){if(r[d]=r[d-1].clone(),a[d]=a[d-1].clone(),o.crossVectors(s[d-1],s[d]),o.length()>Number.EPSILON){o.normalize();const g=Math.acos(he(s[d-1].dot(s[d]),-1,1));r[d].applyMatrix4(c.makeRotationAxis(o,g))}a[d].crossVectors(s[d],r[d])}if(e===!0){let d=Math.acos(he(r[0].dot(r[t]),-1,1));d/=t,s[0].dot(o.crossVectors(r[0],r[t]))>0&&(d=-d);for(let g=1;g<=t;g++)r[g].applyMatrix4(c.makeRotationAxis(s[g],d*g)),a[g].crossVectors(s[g],r[g])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){const t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}}class Lc extends Zn{constructor(t=0,e=0,i=1,s=1,r=0,a=Math.PI*2,o=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=i,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=c}getPoint(t,e=new mt){const i=e,s=Math.PI*2;let r=this.aEndAngle-this.aStartAngle;const a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);const o=this.aStartAngle+t*r;let c=this.aX+this.xRadius*Math.cos(o),l=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){const h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),f=c-this.aX,d=l-this.aY;c=f*h-d*u+this.aX,l=f*u+d*h+this.aY}return i.set(c,l)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){const t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}}class Td extends Lc{constructor(t,e,i,s,r,a){super(t,e,i,i,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}}function Dc(){let n=0,t=0,e=0,i=0;function s(r,a,o,c){n=r,t=o,e=-3*r+3*a-2*o-c,i=2*r-2*a+o+c}return{initCatmullRom:function(r,a,o,c,l){s(a,o,l*(o-r),l*(c-a))},initNonuniformCatmullRom:function(r,a,o,c,l,h,u){let f=(a-r)/l-(o-r)/(l+h)+(o-a)/h,d=(o-a)/h-(c-a)/(h+u)+(c-o)/u;f*=h,d*=h,s(a,o,f,d)},calc:function(r){const a=r*r,o=a*r;return n+t*r+e*a+i*o}}}const $r=new C,ao=new Dc,oo=new Dc,co=new Dc;class ju extends Zn{constructor(t=[],e=!1,i="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=i,this.tension=s}getPoint(t,e=new C){const i=e,s=this.points,r=s.length,a=(r-(this.closed?0:1))*t;let o=Math.floor(a),c=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:c===0&&o===r-1&&(o=r-2,c=1);let l,h;this.closed||o>0?l=s[(o-1)%r]:($r.subVectors(s[0],s[1]).add(s[0]),l=$r);const u=s[o%r],f=s[(o+1)%r];if(this.closed||o+2<r?h=s[(o+2)%r]:($r.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=$r),this.curveType==="centripetal"||this.curveType==="chordal"){const d=this.curveType==="chordal"?.5:.25;let g=Math.pow(l.distanceToSquared(u),d),_=Math.pow(u.distanceToSquared(f),d),m=Math.pow(f.distanceToSquared(h),d);_<1e-4&&(_=1),g<1e-4&&(g=_),m<1e-4&&(m=_),ao.initNonuniformCatmullRom(l.x,u.x,f.x,h.x,g,_,m),oo.initNonuniformCatmullRom(l.y,u.y,f.y,h.y,g,_,m),co.initNonuniformCatmullRom(l.z,u.z,f.z,h.z,g,_,m)}else this.curveType==="catmullrom"&&(ao.initCatmullRom(l.x,u.x,f.x,h.x,this.tension),oo.initCatmullRom(l.y,u.y,f.y,h.y,this.tension),co.initCatmullRom(l.z,u.z,f.z,h.z,this.tension));return i.set(ao.calc(c),oo.calc(c),co.calc(c)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){const s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){const s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){const s=t.points[e];this.points.push(new C().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}}function bl(n,t,e,i,s){const r=(i-t)*.5,a=(s-e)*.5,o=n*n,c=n*o;return(2*e-2*i+r+a)*c+(-3*e+3*i-2*r-a)*o+r*n+e}function Ad(n,t){const e=1-n;return e*e*t}function Rd(n,t){return 2*(1-n)*n*t}function Cd(n,t){return n*n*t}function Qs(n,t,e,i){return Ad(n,t)+Rd(n,e)+Cd(n,i)}function Pd(n,t){const e=1-n;return e*e*e*t}function Ld(n,t){const e=1-n;return 3*e*e*n*t}function Dd(n,t){return 3*(1-n)*n*n*t}function Id(n,t){return n*n*n*t}function tr(n,t,e,i,s){return Pd(n,t)+Ld(n,e)+Dd(n,i)+Id(n,s)}class Qu extends Zn{constructor(t=new mt,e=new mt,i=new mt,s=new mt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=i,this.v3=s}getPoint(t,e=new mt){const i=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return i.set(tr(t,s.x,r.x,a.x,o.x),tr(t,s.y,r.y,a.y,o.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class Ud extends Zn{constructor(t=new C,e=new C,i=new C,s=new C){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=i,this.v3=s}getPoint(t,e=new C){const i=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return i.set(tr(t,s.x,r.x,a.x,o.x),tr(t,s.y,r.y,a.y,o.y),tr(t,s.z,r.z,a.z,o.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class th extends Zn{constructor(t=new mt,e=new mt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new mt){const i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new mt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Nd extends Zn{constructor(t=new C,e=new C){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new C){const i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new C){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class eh extends Zn{constructor(t=new mt,e=new mt,i=new mt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new mt){const i=e,s=this.v0,r=this.v1,a=this.v2;return i.set(Qs(t,s.x,r.x,a.x),Qs(t,s.y,r.y,a.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class nh extends Zn{constructor(t=new C,e=new C,i=new C){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new C){const i=e,s=this.v0,r=this.v1,a=this.v2;return i.set(Qs(t,s.x,r.x,a.x),Qs(t,s.y,r.y,a.y),Qs(t,s.z,r.z,a.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class ih extends Zn{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new mt){const i=e,s=this.points,r=(s.length-1)*t,a=Math.floor(r),o=r-a,c=s[a===0?a:a-1],l=s[a],h=s[a>s.length-2?s.length-1:a+1],u=s[a>s.length-3?s.length-1:a+2];return i.set(bl(o,c.x,l.x,h.x,u.x),bl(o,c.y,l.y,h.y,u.y)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){const s=t.points[e];this.points.push(s.clone())}return this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){const s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){const s=t.points[e];this.points.push(new mt().fromArray(s))}return this}}var ya=Object.freeze({__proto__:null,ArcCurve:Td,CatmullRomCurve3:ju,CubicBezierCurve:Qu,CubicBezierCurve3:Ud,EllipseCurve:Lc,LineCurve:th,LineCurve3:Nd,QuadraticBezierCurve:eh,QuadraticBezierCurve3:nh,SplineCurve:ih});class Fd extends Zn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){const t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){const i=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new ya[i](e,t))}return this}getPoint(t,e){const i=t*this.getLength(),s=this.getCurveLengths();let r=0;for(;r<s.length;){if(s[r]>=i){const a=s[r]-i,o=this.curves[r],c=o.getLength(),l=c===0?0:1-a/c;return o.getPointAt(l,e)}r++}return null}getLength(){const t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const t=[];let e=0;for(let i=0,s=this.curves.length;i<s;i++)e+=this.curves[i].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){const e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){const e=[];let i;for(let s=0,r=this.curves;s<r.length;s++){const a=r[s],o=a.isEllipseCurve?t*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?t*a.points.length:t,c=a.getPoints(o);for(let l=0;l<c.length;l++){const h=c[l];i&&i.equals(h)||(e.push(h),i=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){const s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this}toJSON(){const t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,i=this.curves.length;e<i;e++){const s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){const s=t.curves[e];this.curves.push(new ya[s.type]().fromJSON(s))}return this}}class wl extends Fd{constructor(t){super(),this.type="Path",this.currentPoint=new mt,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,i=t.length;e<i;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){const i=new th(this.currentPoint.clone(),new mt(t,e));return this.curves.push(i),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,i,s){const r=new eh(this.currentPoint.clone(),new mt(t,e),new mt(i,s));return this.curves.push(r),this.currentPoint.set(i,s),this}bezierCurveTo(t,e,i,s,r,a){const o=new Qu(this.currentPoint.clone(),new mt(t,e),new mt(i,s),new mt(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(t){const e=[this.currentPoint.clone()].concat(t),i=new ih(e);return this.curves.push(i),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,i,s,r,a){const o=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(t+o,e+c,i,s,r,a),this}absarc(t,e,i,s,r,a){return this.absellipse(t,e,i,i,s,r,a),this}ellipse(t,e,i,s,r,a,o,c){const l=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+l,e+h,i,s,r,a,o,c),this}absellipse(t,e,i,s,r,a,o,c){const l=new Lc(t,e,i,s,r,a,o,c);if(this.curves.length>0){const u=l.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(l);const h=l.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){const t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}}class Ea extends wl{constructor(t){super(t),this.uuid=Hn(),this.type="Shape",this.holes=[]}getPointsHoles(t){const e=[];for(let i=0,s=this.holes.length;i<s;i++)e[i]=this.holes[i].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,i=t.holes.length;e<i;e++){const s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){const t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,i=this.holes.length;e<i;e++){const s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,i=t.holes.length;e<i;e++){const s=t.holes[e];this.holes.push(new wl().fromJSON(s))}return this}}function Od(n,t,e=2){const i=t&&t.length,s=i?t[0]*e:n.length;let r=sh(n,0,s,e,!0);const a=[];if(!r||r.next===r.prev)return a;let o,c,l;if(i&&(r=Hd(n,t,r,e)),n.length>80*e){o=1/0,c=1/0;let h=-1/0,u=-1/0;for(let f=e;f<s;f+=e){const d=n[f],g=n[f+1];d<o&&(o=d),g<c&&(c=g),d>h&&(h=d),g>u&&(u=g)}l=Math.max(h-o,u-c),l=l!==0?32767/l:0}return fr(r,a,e,o,c,l,0),a}function sh(n,t,e,i,s){let r;if(s===Qd(n,t,e,i)>0)for(let a=t;a<e;a+=i)r=El(a/i|0,n[a],n[a+1],r);else for(let a=e-i;a>=t;a-=i)r=El(a/i|0,n[a],n[a+1],r);return r&&Ts(r,r.next)&&(pr(r),r=r.next),r}function Hi(n,t){if(!n)return n;t||(t=n);let e=n,i;do if(i=!1,!e.steiner&&(Ts(e,e.next)||Ue(e.prev,e,e.next)===0)){if(pr(e),e=t=e.prev,e===e.next)break;i=!0}else e=e.next;while(i||e!==t);return t}function fr(n,t,e,i,s,r,a){if(!n)return;!a&&r&&Yd(n,i,s,r);let o=n;for(;n.prev!==n.next;){const c=n.prev,l=n.next;if(r?Bd(n,i,s,r):zd(n)){t.push(c.i,n.i,l.i),pr(n),n=l.next,o=l.next;continue}if(n=l,n===o){a?a===1?(n=kd(Hi(n),t),fr(n,t,e,i,s,r,2)):a===2&&Vd(n,t,e,i,s,r):fr(Hi(n),t,e,i,s,r,1);break}}}function zd(n){const t=n.prev,e=n,i=n.next;if(Ue(t,e,i)>=0)return!1;const s=t.x,r=e.x,a=i.x,o=t.y,c=e.y,l=i.y,h=Math.min(s,r,a),u=Math.min(o,c,l),f=Math.max(s,r,a),d=Math.max(o,c,l);let g=i.next;for(;g!==t;){if(g.x>=h&&g.x<=f&&g.y>=u&&g.y<=d&&Ys(s,o,r,c,a,l,g.x,g.y)&&Ue(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function Bd(n,t,e,i){const s=n.prev,r=n,a=n.next;if(Ue(s,r,a)>=0)return!1;const o=s.x,c=r.x,l=a.x,h=s.y,u=r.y,f=a.y,d=Math.min(o,c,l),g=Math.min(h,u,f),_=Math.max(o,c,l),m=Math.max(h,u,f),p=lc(d,g,t,e,i),b=lc(_,m,t,e,i);let x=n.prevZ,v=n.nextZ;for(;x&&x.z>=p&&v&&v.z<=b;){if(x.x>=d&&x.x<=_&&x.y>=g&&x.y<=m&&x!==s&&x!==a&&Ys(o,h,c,u,l,f,x.x,x.y)&&Ue(x.prev,x,x.next)>=0||(x=x.prevZ,v.x>=d&&v.x<=_&&v.y>=g&&v.y<=m&&v!==s&&v!==a&&Ys(o,h,c,u,l,f,v.x,v.y)&&Ue(v.prev,v,v.next)>=0))return!1;v=v.nextZ}for(;x&&x.z>=p;){if(x.x>=d&&x.x<=_&&x.y>=g&&x.y<=m&&x!==s&&x!==a&&Ys(o,h,c,u,l,f,x.x,x.y)&&Ue(x.prev,x,x.next)>=0)return!1;x=x.prevZ}for(;v&&v.z<=b;){if(v.x>=d&&v.x<=_&&v.y>=g&&v.y<=m&&v!==s&&v!==a&&Ys(o,h,c,u,l,f,v.x,v.y)&&Ue(v.prev,v,v.next)>=0)return!1;v=v.nextZ}return!0}function kd(n,t){let e=n;do{const i=e.prev,s=e.next.next;!Ts(i,s)&&ah(i,e,e.next,s)&&dr(i,s)&&dr(s,i)&&(t.push(i.i,e.i,s.i),pr(e),pr(e.next),e=n=s),e=e.next}while(e!==n);return Hi(e)}function Vd(n,t,e,i,s,r){let a=n;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&Jd(a,o)){let c=oh(a,o);a=Hi(a,a.next),c=Hi(c,c.next),fr(a,t,e,i,s,r,0),fr(c,t,e,i,s,r,0);return}o=o.next}a=a.next}while(a!==n)}function Hd(n,t,e,i){const s=[];for(let r=0,a=t.length;r<a;r++){const o=t[r]*i,c=r<a-1?t[r+1]*i:n.length,l=sh(n,o,c,i,!1);l===l.next&&(l.steiner=!0),s.push(Kd(l))}s.sort(Gd);for(let r=0;r<s.length;r++)e=Wd(s[r],e);return e}function Gd(n,t){let e=n.x-t.x;if(e===0&&(e=n.y-t.y,e===0)){const i=(n.next.y-n.y)/(n.next.x-n.x),s=(t.next.y-t.y)/(t.next.x-t.x);e=i-s}return e}function Wd(n,t){const e=Xd(n,t);if(!e)return t;const i=oh(e,n);return Hi(i,i.next),Hi(e,e.next)}function Xd(n,t){let e=t;const i=n.x,s=n.y;let r=-1/0,a;if(Ts(n,e))return e;do{if(Ts(n,e.next))return e.next;if(s<=e.y&&s>=e.next.y&&e.next.y!==e.y){const u=e.x+(s-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(u<=i&&u>r&&(r=u,a=e.x<e.next.x?e:e.next,u===i))return a}e=e.next}while(e!==t);if(!a)return null;const o=a,c=a.x,l=a.y;let h=1/0;e=a;do{if(i>=e.x&&e.x>=c&&i!==e.x&&rh(s<l?i:r,s,c,l,s<l?r:i,s,e.x,e.y)){const u=Math.abs(s-e.y)/(i-e.x);dr(e,n)&&(u<h||u===h&&(e.x>a.x||e.x===a.x&&qd(a,e)))&&(a=e,h=u)}e=e.next}while(e!==o);return a}function qd(n,t){return Ue(n.prev,n,t.prev)<0&&Ue(t.next,n,n.next)<0}function Yd(n,t,e,i){let s=n;do s.z===0&&(s.z=lc(s.x,s.y,t,e,i)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==n);s.prevZ.nextZ=null,s.prevZ=null,Zd(s)}function Zd(n){let t,e=1;do{let i=n,s;n=null;let r=null;for(t=0;i;){t++;let a=i,o=0;for(let l=0;l<e&&(o++,a=a.nextZ,!!a);l++);let c=e;for(;o>0||c>0&&a;)o!==0&&(c===0||!a||i.z<=a.z)?(s=i,i=i.nextZ,o--):(s=a,a=a.nextZ,c--),r?r.nextZ=s:n=s,s.prevZ=r,r=s;i=a}r.nextZ=null,e*=2}while(t>1);return n}function lc(n,t,e,i,s){return n=(n-e)*s|0,t=(t-i)*s|0,n=(n|n<<8)&16711935,n=(n|n<<4)&252645135,n=(n|n<<2)&858993459,n=(n|n<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,n|t<<1}function Kd(n){let t=n,e=n;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==n);return e}function rh(n,t,e,i,s,r,a,o){return(s-a)*(t-o)>=(n-a)*(r-o)&&(n-a)*(i-o)>=(e-a)*(t-o)&&(e-a)*(r-o)>=(s-a)*(i-o)}function Ys(n,t,e,i,s,r,a,o){return!(n===a&&t===o)&&rh(n,t,e,i,s,r,a,o)}function Jd(n,t){return n.next.i!==t.i&&n.prev.i!==t.i&&!$d(n,t)&&(dr(n,t)&&dr(t,n)&&jd(n,t)&&(Ue(n.prev,n,t.prev)||Ue(n,t.prev,t))||Ts(n,t)&&Ue(n.prev,n,n.next)>0&&Ue(t.prev,t,t.next)>0)}function Ue(n,t,e){return(t.y-n.y)*(e.x-t.x)-(t.x-n.x)*(e.y-t.y)}function Ts(n,t){return n.x===t.x&&n.y===t.y}function ah(n,t,e,i){const s=Qr(Ue(n,t,e)),r=Qr(Ue(n,t,i)),a=Qr(Ue(e,i,n)),o=Qr(Ue(e,i,t));return!!(s!==r&&a!==o||s===0&&jr(n,e,t)||r===0&&jr(n,i,t)||a===0&&jr(e,n,i)||o===0&&jr(e,t,i))}function jr(n,t,e){return t.x<=Math.max(n.x,e.x)&&t.x>=Math.min(n.x,e.x)&&t.y<=Math.max(n.y,e.y)&&t.y>=Math.min(n.y,e.y)}function Qr(n){return n>0?1:n<0?-1:0}function $d(n,t){let e=n;do{if(e.i!==n.i&&e.next.i!==n.i&&e.i!==t.i&&e.next.i!==t.i&&ah(e,e.next,n,t))return!0;e=e.next}while(e!==n);return!1}function dr(n,t){return Ue(n.prev,n,n.next)<0?Ue(n,t,n.next)>=0&&Ue(n,n.prev,t)>=0:Ue(n,t,n.prev)<0||Ue(n,n.next,t)<0}function jd(n,t){let e=n,i=!1;const s=(n.x+t.x)/2,r=(n.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(i=!i),e=e.next;while(e!==n);return i}function oh(n,t){const e=uc(n.i,n.x,n.y),i=uc(t.i,t.x,t.y),s=n.next,r=t.prev;return n.next=t,t.prev=n,e.next=s,s.prev=e,i.next=e,e.prev=i,r.next=i,i.prev=r,i}function El(n,t,e,i){const s=uc(n,t,e);return i?(s.next=i.next,s.prev=i,i.next.prev=s,i.next=s):(s.prev=s,s.next=s),s}function pr(n){n.next.prev=n.prev,n.prev.next=n.next,n.prevZ&&(n.prevZ.nextZ=n.nextZ),n.nextZ&&(n.nextZ.prevZ=n.prevZ)}function uc(n,t,e){return{i:n,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function Qd(n,t,e,i){let s=0;for(let r=t,a=e-i;r<e;r+=i)s+=(n[a]-n[r])*(n[r+1]+n[a+1]),a=r;return s}class tp{static triangulate(t,e,i=2){return Od(t,e,i)}}class ms{static area(t){const e=t.length;let i=0;for(let s=e-1,r=0;r<e;s=r++)i+=t[s].x*t[r].y-t[r].x*t[s].y;return i*.5}static isClockWise(t){return ms.area(t)<0}static triangulateShape(t,e){const i=[],s=[],r=[];Tl(t),Al(i,t);let a=t.length;e.forEach(Tl);for(let c=0;c<e.length;c++)s.push(a),a+=e[c].length,Al(i,e[c]);const o=tp.triangulate(i,s);for(let c=0;c<o.length;c+=3)r.push(o.slice(c,c+3));return r}}function Tl(n){const t=n.length;t>2&&n[t-1].equals(n[0])&&n.pop()}function Al(n,t){for(let e=0;e<t.length;e++)n.push(t[e].x),n.push(t[e].y)}class yr extends We{constructor(t=new Ea([new mt(.5,.5),new mt(-.5,.5),new mt(-.5,-.5),new mt(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];const i=this,s=[],r=[];for(let o=0,c=t.length;o<c;o++){const l=t[o];a(l)}this.setAttribute("position",new de(s,3)),this.setAttribute("uv",new de(r,2)),this.computeVertexNormals();function a(o){const c=[],l=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,u=e.depth!==void 0?e.depth:1;let f=e.bevelEnabled!==void 0?e.bevelEnabled:!0,d=e.bevelThickness!==void 0?e.bevelThickness:.2,g=e.bevelSize!==void 0?e.bevelSize:d-.1,_=e.bevelOffset!==void 0?e.bevelOffset:0,m=e.bevelSegments!==void 0?e.bevelSegments:3;const p=e.extrudePath,b=e.UVGenerator!==void 0?e.UVGenerator:ep;let x,v=!1,T,E,P,L;p&&(x=p.getSpacedPoints(h),v=!0,f=!1,T=p.computeFrenetFrames(h,!1),E=new C,P=new C,L=new C),f||(m=0,d=0,g=0,_=0);const S=o.extractPoints(l);let y=S.shape;const R=S.holes;if(!ms.isClockWise(y)){y=y.reverse();for(let ot=0,at=R.length;ot<at;ot++){const rt=R[ot];ms.isClockWise(rt)&&(R[ot]=rt.reverse())}}function W(ot){const rt=10000000000000001e-36;let nt=ot[0];for(let xt=1;xt<=ot.length;xt++){const dt=xt%ot.length,bt=ot[dt],Ht=bt.x-nt.x,Kt=bt.y-nt.y,A=Ht*Ht+Kt*Kt,M=Math.max(Math.abs(bt.x),Math.abs(bt.y),Math.abs(nt.x),Math.abs(nt.y)),G=rt*M*M;if(A<=G){ot.splice(dt,1),xt--;continue}nt=bt}}W(y),R.forEach(W);const $=R.length,K=y;for(let ot=0;ot<$;ot++){const at=R[ot];y=y.concat(at)}function tt(ot,at,rt){return at||console.error("THREE.ExtrudeGeometry: vec does not exist"),ot.clone().addScaledVector(at,rt)}const it=y.length;function z(ot,at,rt){let nt,xt,dt;const bt=ot.x-at.x,Ht=ot.y-at.y,Kt=rt.x-ot.x,A=rt.y-ot.y,M=bt*bt+Ht*Ht,G=bt*A-Ht*Kt;if(Math.abs(G)>Number.EPSILON){const Y=Math.sqrt(M),ut=Math.sqrt(Kt*Kt+A*A),Q=at.x-Ht/Y,zt=at.y+bt/Y,pt=rt.x-A/ut,Ct=rt.y+Kt/ut,Ft=((pt-Q)*A-(Ct-zt)*Kt)/(bt*A-Ht*Kt);nt=Q+bt*Ft-ot.x,xt=zt+Ht*Ft-ot.y;const vt=nt*nt+xt*xt;if(vt<=2)return new mt(nt,xt);dt=Math.sqrt(vt/2)}else{let Y=!1;bt>Number.EPSILON?Kt>Number.EPSILON&&(Y=!0):bt<-Number.EPSILON?Kt<-Number.EPSILON&&(Y=!0):Math.sign(Ht)===Math.sign(A)&&(Y=!0),Y?(nt=-Ht,xt=bt,dt=Math.sqrt(M)):(nt=bt,xt=Ht,dt=Math.sqrt(M/2))}return new mt(nt/dt,xt/dt)}const lt=[];for(let ot=0,at=K.length,rt=at-1,nt=ot+1;ot<at;ot++,rt++,nt++)rt===at&&(rt=0),nt===at&&(nt=0),lt[ot]=z(K[ot],K[rt],K[nt]);const _t=[];let ft,It=lt.concat();for(let ot=0,at=$;ot<at;ot++){const rt=R[ot];ft=[];for(let nt=0,xt=rt.length,dt=xt-1,bt=nt+1;nt<xt;nt++,dt++,bt++)dt===xt&&(dt=0),bt===xt&&(bt=0),ft[nt]=z(rt[nt],rt[dt],rt[bt]);_t.push(ft),It=It.concat(ft)}let Bt;if(m===0)Bt=ms.triangulateShape(K,R);else{const ot=[],at=[];for(let rt=0;rt<m;rt++){const nt=rt/m,xt=d*Math.cos(nt*Math.PI/2),dt=g*Math.sin(nt*Math.PI/2)+_;for(let bt=0,Ht=K.length;bt<Ht;bt++){const Kt=tt(K[bt],lt[bt],dt);gt(Kt.x,Kt.y,-xt),nt===0&&ot.push(Kt)}for(let bt=0,Ht=$;bt<Ht;bt++){const Kt=R[bt];ft=_t[bt];const A=[];for(let M=0,G=Kt.length;M<G;M++){const Y=tt(Kt[M],ft[M],dt);gt(Y.x,Y.y,-xt),nt===0&&A.push(Y)}nt===0&&at.push(A)}}Bt=ms.triangulateShape(ot,at)}const le=Bt.length,te=g+_;for(let ot=0;ot<it;ot++){const at=f?tt(y[ot],It[ot],te):y[ot];v?(P.copy(T.normals[0]).multiplyScalar(at.x),E.copy(T.binormals[0]).multiplyScalar(at.y),L.copy(x[0]).add(P).add(E),gt(L.x,L.y,L.z)):gt(at.x,at.y,0)}for(let ot=1;ot<=h;ot++)for(let at=0;at<it;at++){const rt=f?tt(y[at],It[at],te):y[at];v?(P.copy(T.normals[ot]).multiplyScalar(rt.x),E.copy(T.binormals[ot]).multiplyScalar(rt.y),L.copy(x[ot]).add(P).add(E),gt(L.x,L.y,L.z)):gt(rt.x,rt.y,u/h*ot)}for(let ot=m-1;ot>=0;ot--){const at=ot/m,rt=d*Math.cos(at*Math.PI/2),nt=g*Math.sin(at*Math.PI/2)+_;for(let xt=0,dt=K.length;xt<dt;xt++){const bt=tt(K[xt],lt[xt],nt);gt(bt.x,bt.y,u+rt)}for(let xt=0,dt=R.length;xt<dt;xt++){const bt=R[xt];ft=_t[xt];for(let Ht=0,Kt=bt.length;Ht<Kt;Ht++){const A=tt(bt[Ht],ft[Ht],nt);v?gt(A.x,A.y+x[h-1].y,x[h-1].x+rt):gt(A.x,A.y,u+rt)}}}X(),st();function X(){const ot=s.length/3;if(f){let at=0,rt=it*at;for(let nt=0;nt<le;nt++){const xt=Bt[nt];St(xt[2]+rt,xt[1]+rt,xt[0]+rt)}at=h+m*2,rt=it*at;for(let nt=0;nt<le;nt++){const xt=Bt[nt];St(xt[0]+rt,xt[1]+rt,xt[2]+rt)}}else{for(let at=0;at<le;at++){const rt=Bt[at];St(rt[2],rt[1],rt[0])}for(let at=0;at<le;at++){const rt=Bt[at];St(rt[0]+it*h,rt[1]+it*h,rt[2]+it*h)}}i.addGroup(ot,s.length/3-ot,0)}function st(){const ot=s.length/3;let at=0;wt(K,at),at+=K.length;for(let rt=0,nt=R.length;rt<nt;rt++){const xt=R[rt];wt(xt,at),at+=xt.length}i.addGroup(ot,s.length/3-ot,1)}function wt(ot,at){let rt=ot.length;for(;--rt>=0;){const nt=rt;let xt=rt-1;xt<0&&(xt=ot.length-1);for(let dt=0,bt=h+m*2;dt<bt;dt++){const Ht=it*dt,Kt=it*(dt+1),A=at+nt+Ht,M=at+xt+Ht,G=at+xt+Kt,Y=at+nt+Kt;Ot(A,M,G,Y)}}}function gt(ot,at,rt){c.push(ot),c.push(at),c.push(rt)}function St(ot,at,rt){ie(ot),ie(at),ie(rt);const nt=s.length/3,xt=b.generateTopUV(i,s,nt-3,nt-2,nt-1);D(xt[0]),D(xt[1]),D(xt[2])}function Ot(ot,at,rt,nt){ie(ot),ie(at),ie(nt),ie(at),ie(rt),ie(nt);const xt=s.length/3,dt=b.generateSideWallUV(i,s,xt-6,xt-3,xt-2,xt-1);D(dt[0]),D(dt[1]),D(dt[3]),D(dt[1]),D(dt[2]),D(dt[3])}function ie(ot){s.push(c[ot*3+0]),s.push(c[ot*3+1]),s.push(c[ot*3+2])}function D(ot){r.push(ot.x),r.push(ot.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON(),e=this.parameters.shapes,i=this.parameters.options;return np(e,i,t)}static fromJSON(t,e){const i=[];for(let r=0,a=t.shapes.length;r<a;r++){const o=e[t.shapes[r]];i.push(o)}const s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new ya[s.type]().fromJSON(s)),new yr(i,t.options)}}const ep={generateTopUV:function(n,t,e,i,s){const r=t[e*3],a=t[e*3+1],o=t[i*3],c=t[i*3+1],l=t[s*3],h=t[s*3+1];return[new mt(r,a),new mt(o,c),new mt(l,h)]},generateSideWallUV:function(n,t,e,i,s,r){const a=t[e*3],o=t[e*3+1],c=t[e*3+2],l=t[i*3],h=t[i*3+1],u=t[i*3+2],f=t[s*3],d=t[s*3+1],g=t[s*3+2],_=t[r*3],m=t[r*3+1],p=t[r*3+2];return Math.abs(o-h)<Math.abs(a-l)?[new mt(a,1-c),new mt(l,1-u),new mt(f,1-g),new mt(_,1-p)]:[new mt(o,1-c),new mt(h,1-u),new mt(d,1-g),new mt(m,1-p)]}};function np(n,t,e){if(e.shapes=[],Array.isArray(n))for(let i=0,s=n.length;i<s;i++){const r=n[i];e.shapes.push(r.uuid)}else e.shapes.push(n.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}class gs extends Mr{constructor(t=1,e=0){const i=(1+Math.sqrt(5))/2,s=[-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new gs(t.radius,t.detail)}}class Ta extends We{constructor(t=[new mt(0,-.5),new mt(.5,0),new mt(0,.5)],e=12,i=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:i,phiLength:s},e=Math.floor(e),s=he(s,0,Math.PI*2);const r=[],a=[],o=[],c=[],l=[],h=1/e,u=new C,f=new mt,d=new C,g=new C,_=new C;let m=0,p=0;for(let b=0;b<=t.length-1;b++)switch(b){case 0:m=t[b+1].x-t[b].x,p=t[b+1].y-t[b].y,d.x=p*1,d.y=-m,d.z=p*0,_.copy(d),d.normalize(),c.push(d.x,d.y,d.z);break;case t.length-1:c.push(_.x,_.y,_.z);break;default:m=t[b+1].x-t[b].x,p=t[b+1].y-t[b].y,d.x=p*1,d.y=-m,d.z=p*0,g.copy(d),d.x+=_.x,d.y+=_.y,d.z+=_.z,d.normalize(),c.push(d.x,d.y,d.z),_.copy(g)}for(let b=0;b<=e;b++){const x=i+b*h*s,v=Math.sin(x),T=Math.cos(x);for(let E=0;E<=t.length-1;E++){u.x=t[E].x*v,u.y=t[E].y,u.z=t[E].x*T,a.push(u.x,u.y,u.z),f.x=b/e,f.y=E/(t.length-1),o.push(f.x,f.y);const P=c[3*E+0]*v,L=c[3*E+1],S=c[3*E+0]*T;l.push(P,L,S)}}for(let b=0;b<e;b++)for(let x=0;x<t.length-1;x++){const v=x+b*t.length,T=v,E=v+t.length,P=v+t.length+1,L=v+1;r.push(T,E,L),r.push(P,L,E)}this.setIndex(r),this.setAttribute("position",new de(a,3)),this.setAttribute("uv",new de(o,2)),this.setAttribute("normal",new de(l,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Ta(t.points,t.segments,t.phiStart,t.phiLength)}}class He extends Mr{constructor(t=1,e=0){const i=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],s=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(i,s,t,e),this.type="OctahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new He(t.radius,t.detail)}}class xi extends We{constructor(t=1,e=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:s};const r=t/2,a=e/2,o=Math.floor(i),c=Math.floor(s),l=o+1,h=c+1,u=t/o,f=e/c,d=[],g=[],_=[],m=[];for(let p=0;p<h;p++){const b=p*f-a;for(let x=0;x<l;x++){const v=x*u-r;g.push(v,-b,0),_.push(0,0,1),m.push(x/o),m.push(1-p/c)}}for(let p=0;p<c;p++)for(let b=0;b<o;b++){const x=b+l*p,v=b+l*(p+1),T=b+1+l*(p+1),E=b+1+l*p;d.push(x,v,E),d.push(v,T,E)}this.setIndex(d),this.setAttribute("position",new de(g,3)),this.setAttribute("normal",new de(_,3)),this.setAttribute("uv",new de(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new xi(t.width,t.height,t.widthSegments,t.heightSegments)}}class si extends We{constructor(t=.5,e=1,i=32,s=1,r=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:i,phiSegments:s,thetaStart:r,thetaLength:a},i=Math.max(3,i),s=Math.max(1,s);const o=[],c=[],l=[],h=[];let u=t;const f=(e-t)/s,d=new C,g=new mt;for(let _=0;_<=s;_++){for(let m=0;m<=i;m++){const p=r+m/i*a;d.x=u*Math.cos(p),d.y=u*Math.sin(p),c.push(d.x,d.y,d.z),l.push(0,0,1),g.x=(d.x/e+1)/2,g.y=(d.y/e+1)/2,h.push(g.x,g.y)}u+=f}for(let _=0;_<s;_++){const m=_*(i+1);for(let p=0;p<i;p++){const b=p+m,x=b,v=b+i+1,T=b+i+2,E=b+1;o.push(x,v,E),o.push(v,T,E)}}this.setIndex(o),this.setAttribute("position",new de(c,3)),this.setAttribute("normal",new de(l,3)),this.setAttribute("uv",new de(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new si(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}}class Re extends We{constructor(t=1,e=32,i=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:i,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),i=Math.max(2,Math.floor(i));const c=Math.min(a+o,Math.PI);let l=0;const h=[],u=new C,f=new C,d=[],g=[],_=[],m=[];for(let p=0;p<=i;p++){const b=[],x=p/i;let v=0;p===0&&a===0?v=.5/e:p===i&&c===Math.PI&&(v=-.5/e);for(let T=0;T<=e;T++){const E=T/e;u.x=-t*Math.cos(s+E*r)*Math.sin(a+x*o),u.y=t*Math.cos(a+x*o),u.z=t*Math.sin(s+E*r)*Math.sin(a+x*o),g.push(u.x,u.y,u.z),f.copy(u).normalize(),_.push(f.x,f.y,f.z),m.push(E+v,1-x),b.push(l++)}h.push(b)}for(let p=0;p<i;p++)for(let b=0;b<e;b++){const x=h[p][b+1],v=h[p][b],T=h[p+1][b],E=h[p+1][b+1];(p!==0||a>0)&&d.push(x,v,E),(p!==i-1||c<Math.PI)&&d.push(v,T,E)}this.setIndex(d),this.setAttribute("position",new de(g,3)),this.setAttribute("normal",new de(_,3)),this.setAttribute("uv",new de(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Re(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}}class Oe extends We{constructor(t=1,e=.4,i=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:i,tubularSegments:s,arc:r},i=Math.floor(i),s=Math.floor(s);const a=[],o=[],c=[],l=[],h=new C,u=new C,f=new C;for(let d=0;d<=i;d++)for(let g=0;g<=s;g++){const _=g/s*r,m=d/i*Math.PI*2;u.x=(t+e*Math.cos(m))*Math.cos(_),u.y=(t+e*Math.cos(m))*Math.sin(_),u.z=e*Math.sin(m),o.push(u.x,u.y,u.z),h.x=t*Math.cos(_),h.y=t*Math.sin(_),f.subVectors(u,h).normalize(),c.push(f.x,f.y,f.z),l.push(g/s),l.push(d/i)}for(let d=1;d<=i;d++)for(let g=1;g<=s;g++){const _=(s+1)*d+g-1,m=(s+1)*(d-1)+g-1,p=(s+1)*(d-1)+g,b=(s+1)*d+g;a.push(_,m,b),a.push(m,p,b)}this.setIndex(a),this.setAttribute("position",new de(o,3)),this.setAttribute("normal",new de(c,3)),this.setAttribute("uv",new de(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Oe(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}}class Ic extends We{constructor(t=new nh(new C(-1,-1,0),new C(-1,1,0),new C(1,1,0)),e=64,i=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:i,radialSegments:s,closed:r};const a=t.computeFrenetFrames(e,r);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;const o=new C,c=new C,l=new mt;let h=new C;const u=[],f=[],d=[],g=[];_(),this.setIndex(g),this.setAttribute("position",new de(u,3)),this.setAttribute("normal",new de(f,3)),this.setAttribute("uv",new de(d,2));function _(){for(let x=0;x<e;x++)m(x);m(r===!1?e:0),b(),p()}function m(x){h=t.getPointAt(x/e,h);const v=a.normals[x],T=a.binormals[x];for(let E=0;E<=s;E++){const P=E/s*Math.PI*2,L=Math.sin(P),S=-Math.cos(P);c.x=S*v.x+L*T.x,c.y=S*v.y+L*T.y,c.z=S*v.z+L*T.z,c.normalize(),f.push(c.x,c.y,c.z),o.x=h.x+i*c.x,o.y=h.y+i*c.y,o.z=h.z+i*c.z,u.push(o.x,o.y,o.z)}}function p(){for(let x=1;x<=e;x++)for(let v=1;v<=s;v++){const T=(s+1)*(x-1)+(v-1),E=(s+1)*x+(v-1),P=(s+1)*x+v,L=(s+1)*(x-1)+v;g.push(T,E,L),g.push(E,P,L)}}function b(){for(let x=0;x<=e;x++)for(let v=0;v<=s;v++)l.x=x/e,l.y=v/s,d.push(l.x,l.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new Ic(new ya[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}}class ip extends Wi{constructor(t){super(),this.isMeshToonMaterial=!0,this.defines={TOON:""},this.type="MeshToonMaterial",this.color=new Zt(16777215),this.map=null,this.gradientMap=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Zt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Uu,this.normalScale=new mt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.alphaMap=null,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.gradientMap=t.gradientMap,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.alphaMap=t.alphaMap,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}class sp extends Wi{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Mf,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class rp extends Wi{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}class Uc extends ke{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Zt(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){const e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}}class ap extends Uc{constructor(t,e,i){super(t,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(ke.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Zt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}}const lo=new ye,Rl=new C,Cl=new C;class ch{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new mt(512,512),this.mapType=Xn,this.map=null,this.mapPass=null,this.matrix=new ye,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Rc,this._frameExtents=new mt(1,1),this._viewportCount=1,this._viewports=[new Ee(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){const e=this.camera,i=this.matrix;Rl.setFromMatrixPosition(t.matrixWorld),e.position.copy(Rl),Cl.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Cl),e.updateMatrixWorld(),lo.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(lo,e.coordinateSystem,e.reversedDepth),e.reversedDepth?i.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(lo)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}}const Pl=new ye,qs=new C,uo=new C;class op extends ch{constructor(){super(new Mn(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new mt(4,2),this._viewportCount=6,this._viewports=[new Ee(2,1,1,1),new Ee(0,1,1,1),new Ee(3,1,1,1),new Ee(1,1,1,1),new Ee(3,0,1,1),new Ee(1,0,1,1)],this._cubeDirections=[new C(1,0,0),new C(-1,0,0),new C(0,0,1),new C(0,0,-1),new C(0,1,0),new C(0,-1,0)],this._cubeUps=[new C(0,1,0),new C(0,1,0),new C(0,1,0),new C(0,1,0),new C(0,0,1),new C(0,0,-1)]}updateMatrices(t,e=0){const i=this.camera,s=this.matrix,r=t.distance||i.far;r!==i.far&&(i.far=r,i.updateProjectionMatrix()),qs.setFromMatrixPosition(t.matrixWorld),i.position.copy(qs),uo.copy(i.position),uo.add(this._cubeDirections[e]),i.up.copy(this._cubeUps[e]),i.lookAt(uo),i.updateMatrixWorld(),s.makeTranslation(-qs.x,-qs.y,-qs.z),Pl.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Pl,i.coordinateSystem,i.reversedDepth)}}class lh extends Uc{constructor(t,e,i=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=s,this.shadow=new op}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}}class uh extends Wu{constructor(t=-1,e=1,i=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2;let r=i-t,a=i+t,o=s+e,c=s-e;if(this.view!==null&&this.view.enabled){const l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,a=r+l*this.view.width,o-=h*this.view.offsetY,c=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}}class cp extends ch{constructor(){super(new uh(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class Ll extends Uc{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(ke.DEFAULT_UP),this.updateMatrix(),this.target=new ke,this.shadow=new cp}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}}class lp extends Mn{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t}}function Dl(n,t,e,i){const s=up(i);switch(e){case Lu:return n*t;case Mc:return n*t/s.components*s.byteLength;case yc:return n*t/s.components*s.byteLength;case Iu:return n*t*2/s.components*s.byteLength;case Sc:return n*t*2/s.components*s.byteLength;case Du:return n*t*3/s.components*s.byteLength;case Cn:return n*t*4/s.components*s.byteLength;case bc:return n*t*4/s.components*s.byteLength;case la:case ua:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case ha:case fa:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Uo:case Fo:return Math.max(n,16)*Math.max(t,8)/4;case Io:case No:return Math.max(n,8)*Math.max(t,8)/2;case Oo:case zo:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case Bo:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case ko:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Vo:return Math.floor((n+4)/5)*Math.floor((t+3)/4)*16;case Ho:return Math.floor((n+4)/5)*Math.floor((t+4)/5)*16;case Go:return Math.floor((n+5)/6)*Math.floor((t+4)/5)*16;case Wo:return Math.floor((n+5)/6)*Math.floor((t+5)/6)*16;case Xo:return Math.floor((n+7)/8)*Math.floor((t+4)/5)*16;case qo:return Math.floor((n+7)/8)*Math.floor((t+5)/6)*16;case Yo:return Math.floor((n+7)/8)*Math.floor((t+7)/8)*16;case Zo:return Math.floor((n+9)/10)*Math.floor((t+4)/5)*16;case Ko:return Math.floor((n+9)/10)*Math.floor((t+5)/6)*16;case Jo:return Math.floor((n+9)/10)*Math.floor((t+7)/8)*16;case $o:return Math.floor((n+9)/10)*Math.floor((t+9)/10)*16;case jo:return Math.floor((n+11)/12)*Math.floor((t+9)/10)*16;case Qo:return Math.floor((n+11)/12)*Math.floor((t+11)/12)*16;case tc:case ec:case nc:return Math.ceil(n/4)*Math.ceil(t/4)*16;case ic:case sc:return Math.ceil(n/4)*Math.ceil(t/4)*8;case rc:case ac:return Math.ceil(n/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function up(n){switch(n){case Xn:case Au:return{byteLength:1,components:1};case ar:case Ru:case xr:return{byteLength:2,components:1};case _c:case xc:return{byteLength:2,components:4};case ki:case vc:case kn:return{byteLength:4,components:1};case Cu:case Pu:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:gc}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=gc);function hh(){let n=null,t=!1,e=null,i=null;function s(r,a){e(r,a),i=n.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(i=n.requestAnimationFrame(s),t=!0)},stop:function(){n.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){n=r}}}function hp(n){const t=new WeakMap;function e(o,c){const l=o.array,h=o.usage,u=l.byteLength,f=n.createBuffer();n.bindBuffer(c,f),n.bufferData(c,l,h),o.onUploadCallback();let d;if(l instanceof Float32Array)d=n.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)d=n.HALF_FLOAT;else if(l instanceof Uint16Array)o.isFloat16BufferAttribute?d=n.HALF_FLOAT:d=n.UNSIGNED_SHORT;else if(l instanceof Int16Array)d=n.SHORT;else if(l instanceof Uint32Array)d=n.UNSIGNED_INT;else if(l instanceof Int32Array)d=n.INT;else if(l instanceof Int8Array)d=n.BYTE;else if(l instanceof Uint8Array)d=n.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)d=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:f,type:d,bytesPerElement:l.BYTES_PER_ELEMENT,version:o.version,size:u}}function i(o,c,l){const h=c.array,u=c.updateRanges;if(n.bindBuffer(l,o),u.length===0)n.bufferSubData(l,0,h);else{u.sort((d,g)=>d.start-g.start);let f=0;for(let d=1;d<u.length;d++){const g=u[f],_=u[d];_.start<=g.start+g.count+1?g.count=Math.max(g.count,_.start+_.count-g.start):(++f,u[f]=_)}u.length=f+1;for(let d=0,g=u.length;d<g;d++){const _=u[d];n.bufferSubData(l,_.start*h.BYTES_PER_ELEMENT,h,_.start,_.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),t.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);const c=t.get(o);c&&(n.deleteBuffer(c.buffer),t.delete(o))}function a(o,c){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){const h=t.get(o);(!h||h.version<o.version)&&t.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}const l=t.get(o);if(l===void 0)t.set(o,e(o,c));else if(l.version<o.version){if(l.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(l.buffer,o,c),l.version=o.version}}return{get:s,remove:r,update:a}}var fp=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,dp=`#ifdef USE_ALPHAHASH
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
#endif`,pp=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,mp=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,gp=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,vp=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,_p=`#ifdef USE_AOMAP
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
#endif`,xp=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Mp=`#ifdef USE_BATCHING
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
#endif`,yp=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Sp=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,bp=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,wp=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Ep=`#ifdef USE_IRIDESCENCE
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
#endif`,Tp=`#ifdef USE_BUMPMAP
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
#endif`,Ap=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Rp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Cp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Pp=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Lp=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Dp=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Ip=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Up=`#if defined( USE_COLOR_ALPHA )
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
#endif`,Np=`#define PI 3.141592653589793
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
} // validated`,Fp=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Op=`vec3 transformedNormal = objectNormal;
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
#endif`,zp=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Bp=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,kp=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Vp=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Hp="gl_FragColor = linearToOutputTexel( gl_FragColor );",Gp=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Wp=`#ifdef USE_ENVMAP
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
#endif`,Xp=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,qp=`#ifdef USE_ENVMAP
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
#endif`,Yp=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Zp=`#ifdef USE_ENVMAP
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
#endif`,Kp=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Jp=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,$p=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,jp=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Qp=`#ifdef USE_GRADIENTMAP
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
}`,t0=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,e0=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,n0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,i0=`uniform bool receiveShadow;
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
#endif`,s0=`#ifdef USE_ENVMAP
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
#endif`,r0=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,a0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,o0=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,c0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,l0=`PhysicalMaterial material;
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
#endif`,u0=`struct PhysicalMaterial {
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
}`,h0=`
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
#endif`,f0=`#if defined( RE_IndirectDiffuse )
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
#endif`,d0=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,p0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,m0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,g0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,v0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,_0=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,x0=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,M0=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,y0=`#if defined( USE_POINTS_UV )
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
#endif`,S0=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,b0=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,w0=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,E0=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,T0=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,A0=`#ifdef USE_MORPHTARGETS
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
#endif`,R0=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,C0=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,P0=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,L0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,D0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,I0=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,U0=`#ifdef USE_NORMALMAP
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
#endif`,N0=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,F0=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,O0=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,z0=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,B0=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,k0=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,V0=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,H0=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,G0=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,W0=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,X0=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,q0=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Y0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Z0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,K0=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,J0=`float getShadowMask() {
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
}`,$0=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,j0=`#ifdef USE_SKINNING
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
#endif`,Q0=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,tm=`#ifdef USE_SKINNING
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
#endif`,em=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,nm=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,im=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,sm=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,rm=`#ifdef USE_TRANSMISSION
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
#endif`,am=`#ifdef USE_TRANSMISSION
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
#endif`,om=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,cm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,lm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,um=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const hm=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,fm=`uniform sampler2D t2D;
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
}`,dm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,pm=`#ifdef ENVMAP_TYPE_CUBE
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
}`,mm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,gm=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,vm=`#include <common>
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
}`,_m=`#if DEPTH_PACKING == 3200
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
}`,xm=`#define DISTANCE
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
}`,Mm=`#define DISTANCE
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
}`,ym=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Sm=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,bm=`uniform float scale;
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
}`,wm=`uniform vec3 diffuse;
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
}`,Em=`#include <common>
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
}`,Tm=`uniform vec3 diffuse;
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
}`,Am=`#define LAMBERT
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
}`,Rm=`#define LAMBERT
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
}`,Cm=`#define MATCAP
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
}`,Pm=`#define MATCAP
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
}`,Lm=`#define NORMAL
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
}`,Dm=`#define NORMAL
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
}`,Im=`#define PHONG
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
}`,Um=`#define PHONG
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
}`,Nm=`#define STANDARD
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
}`,Fm=`#define STANDARD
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
}`,Om=`#define TOON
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
}`,zm=`#define TOON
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
}`,Bm=`uniform float size;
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
}`,km=`uniform vec3 diffuse;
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
}`,Vm=`#include <common>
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
}`,Hm=`uniform vec3 color;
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
}`,Gm=`uniform float rotation;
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
}`,Wm=`uniform vec3 diffuse;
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
}`,ue={alphahash_fragment:fp,alphahash_pars_fragment:dp,alphamap_fragment:pp,alphamap_pars_fragment:mp,alphatest_fragment:gp,alphatest_pars_fragment:vp,aomap_fragment:_p,aomap_pars_fragment:xp,batching_pars_vertex:Mp,batching_vertex:yp,begin_vertex:Sp,beginnormal_vertex:bp,bsdfs:wp,iridescence_fragment:Ep,bumpmap_pars_fragment:Tp,clipping_planes_fragment:Ap,clipping_planes_pars_fragment:Rp,clipping_planes_pars_vertex:Cp,clipping_planes_vertex:Pp,color_fragment:Lp,color_pars_fragment:Dp,color_pars_vertex:Ip,color_vertex:Up,common:Np,cube_uv_reflection_fragment:Fp,defaultnormal_vertex:Op,displacementmap_pars_vertex:zp,displacementmap_vertex:Bp,emissivemap_fragment:kp,emissivemap_pars_fragment:Vp,colorspace_fragment:Hp,colorspace_pars_fragment:Gp,envmap_fragment:Wp,envmap_common_pars_fragment:Xp,envmap_pars_fragment:qp,envmap_pars_vertex:Yp,envmap_physical_pars_fragment:s0,envmap_vertex:Zp,fog_vertex:Kp,fog_pars_vertex:Jp,fog_fragment:$p,fog_pars_fragment:jp,gradientmap_pars_fragment:Qp,lightmap_pars_fragment:t0,lights_lambert_fragment:e0,lights_lambert_pars_fragment:n0,lights_pars_begin:i0,lights_toon_fragment:r0,lights_toon_pars_fragment:a0,lights_phong_fragment:o0,lights_phong_pars_fragment:c0,lights_physical_fragment:l0,lights_physical_pars_fragment:u0,lights_fragment_begin:h0,lights_fragment_maps:f0,lights_fragment_end:d0,logdepthbuf_fragment:p0,logdepthbuf_pars_fragment:m0,logdepthbuf_pars_vertex:g0,logdepthbuf_vertex:v0,map_fragment:_0,map_pars_fragment:x0,map_particle_fragment:M0,map_particle_pars_fragment:y0,metalnessmap_fragment:S0,metalnessmap_pars_fragment:b0,morphinstance_vertex:w0,morphcolor_vertex:E0,morphnormal_vertex:T0,morphtarget_pars_vertex:A0,morphtarget_vertex:R0,normal_fragment_begin:C0,normal_fragment_maps:P0,normal_pars_fragment:L0,normal_pars_vertex:D0,normal_vertex:I0,normalmap_pars_fragment:U0,clearcoat_normal_fragment_begin:N0,clearcoat_normal_fragment_maps:F0,clearcoat_pars_fragment:O0,iridescence_pars_fragment:z0,opaque_fragment:B0,packing:k0,premultiplied_alpha_fragment:V0,project_vertex:H0,dithering_fragment:G0,dithering_pars_fragment:W0,roughnessmap_fragment:X0,roughnessmap_pars_fragment:q0,shadowmap_pars_fragment:Y0,shadowmap_pars_vertex:Z0,shadowmap_vertex:K0,shadowmask_pars_fragment:J0,skinbase_vertex:$0,skinning_pars_vertex:j0,skinning_vertex:Q0,skinnormal_vertex:tm,specularmap_fragment:em,specularmap_pars_fragment:nm,tonemapping_fragment:im,tonemapping_pars_fragment:sm,transmission_fragment:rm,transmission_pars_fragment:am,uv_pars_fragment:om,uv_pars_vertex:cm,uv_vertex:lm,worldpos_vertex:um,background_vert:hm,background_frag:fm,backgroundCube_vert:dm,backgroundCube_frag:pm,cube_vert:mm,cube_frag:gm,depth_vert:vm,depth_frag:_m,distanceRGBA_vert:xm,distanceRGBA_frag:Mm,equirect_vert:ym,equirect_frag:Sm,linedashed_vert:bm,linedashed_frag:wm,meshbasic_vert:Em,meshbasic_frag:Tm,meshlambert_vert:Am,meshlambert_frag:Rm,meshmatcap_vert:Cm,meshmatcap_frag:Pm,meshnormal_vert:Lm,meshnormal_frag:Dm,meshphong_vert:Im,meshphong_frag:Um,meshphysical_vert:Nm,meshphysical_frag:Fm,meshtoon_vert:Om,meshtoon_frag:zm,points_vert:Bm,points_frag:km,shadow_vert:Vm,shadow_frag:Hm,sprite_vert:Gm,sprite_frag:Wm},Rt={common:{diffuse:{value:new Zt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ce},alphaMap:{value:null},alphaMapTransform:{value:new ce},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ce}},envmap:{envMap:{value:null},envMapRotation:{value:new ce},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ce}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ce}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ce},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ce},normalScale:{value:new mt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ce},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ce}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ce}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ce}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Zt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Zt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ce},alphaTest:{value:0},uvTransform:{value:new ce}},sprite:{diffuse:{value:new Zt(16777215)},opacity:{value:1},center:{value:new mt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ce},alphaMap:{value:null},alphaMapTransform:{value:new ce},alphaTest:{value:0}}},Bn={basic:{uniforms:on([Rt.common,Rt.specularmap,Rt.envmap,Rt.aomap,Rt.lightmap,Rt.fog]),vertexShader:ue.meshbasic_vert,fragmentShader:ue.meshbasic_frag},lambert:{uniforms:on([Rt.common,Rt.specularmap,Rt.envmap,Rt.aomap,Rt.lightmap,Rt.emissivemap,Rt.bumpmap,Rt.normalmap,Rt.displacementmap,Rt.fog,Rt.lights,{emissive:{value:new Zt(0)}}]),vertexShader:ue.meshlambert_vert,fragmentShader:ue.meshlambert_frag},phong:{uniforms:on([Rt.common,Rt.specularmap,Rt.envmap,Rt.aomap,Rt.lightmap,Rt.emissivemap,Rt.bumpmap,Rt.normalmap,Rt.displacementmap,Rt.fog,Rt.lights,{emissive:{value:new Zt(0)},specular:{value:new Zt(1118481)},shininess:{value:30}}]),vertexShader:ue.meshphong_vert,fragmentShader:ue.meshphong_frag},standard:{uniforms:on([Rt.common,Rt.envmap,Rt.aomap,Rt.lightmap,Rt.emissivemap,Rt.bumpmap,Rt.normalmap,Rt.displacementmap,Rt.roughnessmap,Rt.metalnessmap,Rt.fog,Rt.lights,{emissive:{value:new Zt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ue.meshphysical_vert,fragmentShader:ue.meshphysical_frag},toon:{uniforms:on([Rt.common,Rt.aomap,Rt.lightmap,Rt.emissivemap,Rt.bumpmap,Rt.normalmap,Rt.displacementmap,Rt.gradientmap,Rt.fog,Rt.lights,{emissive:{value:new Zt(0)}}]),vertexShader:ue.meshtoon_vert,fragmentShader:ue.meshtoon_frag},matcap:{uniforms:on([Rt.common,Rt.bumpmap,Rt.normalmap,Rt.displacementmap,Rt.fog,{matcap:{value:null}}]),vertexShader:ue.meshmatcap_vert,fragmentShader:ue.meshmatcap_frag},points:{uniforms:on([Rt.points,Rt.fog]),vertexShader:ue.points_vert,fragmentShader:ue.points_frag},dashed:{uniforms:on([Rt.common,Rt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ue.linedashed_vert,fragmentShader:ue.linedashed_frag},depth:{uniforms:on([Rt.common,Rt.displacementmap]),vertexShader:ue.depth_vert,fragmentShader:ue.depth_frag},normal:{uniforms:on([Rt.common,Rt.bumpmap,Rt.normalmap,Rt.displacementmap,{opacity:{value:1}}]),vertexShader:ue.meshnormal_vert,fragmentShader:ue.meshnormal_frag},sprite:{uniforms:on([Rt.sprite,Rt.fog]),vertexShader:ue.sprite_vert,fragmentShader:ue.sprite_frag},background:{uniforms:{uvTransform:{value:new ce},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ue.background_vert,fragmentShader:ue.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ce}},vertexShader:ue.backgroundCube_vert,fragmentShader:ue.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ue.cube_vert,fragmentShader:ue.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ue.equirect_vert,fragmentShader:ue.equirect_frag},distanceRGBA:{uniforms:on([Rt.common,Rt.displacementmap,{referencePosition:{value:new C},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ue.distanceRGBA_vert,fragmentShader:ue.distanceRGBA_frag},shadow:{uniforms:on([Rt.lights,Rt.fog,{color:{value:new Zt(0)},opacity:{value:1}}]),vertexShader:ue.shadow_vert,fragmentShader:ue.shadow_frag}};Bn.physical={uniforms:on([Bn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ce},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ce},clearcoatNormalScale:{value:new mt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ce},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ce},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ce},sheen:{value:0},sheenColor:{value:new Zt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ce},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ce},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ce},transmissionSamplerSize:{value:new mt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ce},attenuationDistance:{value:0},attenuationColor:{value:new Zt(0)},specularColor:{value:new Zt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ce},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ce},anisotropyVector:{value:new mt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ce}}]),vertexShader:ue.meshphysical_vert,fragmentShader:ue.meshphysical_frag};const ta={r:0,b:0,g:0},Ci=new qn,Xm=new ye;function qm(n,t,e,i,s,r,a){const o=new Zt(0);let c=r===!0?0:1,l,h,u=null,f=0,d=null;function g(x){let v=x.isScene===!0?x.background:null;return v&&v.isTexture&&(v=(x.backgroundBlurriness>0?e:t).get(v)),v}function _(x){let v=!1;const T=g(x);T===null?p(o,c):T&&T.isColor&&(p(T,1),v=!0);const E=n.xr.getEnvironmentBlendMode();E==="additive"?i.buffers.color.setClear(0,0,0,1,a):E==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,a),(n.autoClear||v)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function m(x,v){const T=g(v);T&&(T.isCubeTexture||T.mapping===wa)?(h===void 0&&(h=new q(new Ps(1,1,1),new On({name:"BackgroundCubeMaterial",uniforms:Es(Bn.backgroundCube.uniforms),vertexShader:Bn.backgroundCube.vertexShader,fragmentShader:Bn.backgroundCube.fragmentShader,side:nn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(E,P,L){this.matrixWorld.copyPosition(L.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),Ci.copy(v.backgroundRotation),Ci.x*=-1,Ci.y*=-1,Ci.z*=-1,T.isCubeTexture&&T.isRenderTargetTexture===!1&&(Ci.y*=-1,Ci.z*=-1),h.material.uniforms.envMap.value=T,h.material.uniforms.flipEnvMap.value=T.isCubeTexture&&T.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=v.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(Xm.makeRotationFromEuler(Ci)),h.material.toneMapped=xe.getTransfer(T.colorSpace)!==be,(u!==T||f!==T.version||d!==n.toneMapping)&&(h.material.needsUpdate=!0,u=T,f=T.version,d=n.toneMapping),h.layers.enableAll(),x.unshift(h,h.geometry,h.material,0,0,null)):T&&T.isTexture&&(l===void 0&&(l=new q(new xi(2,2),new On({name:"BackgroundMaterial",uniforms:Es(Bn.background.uniforms),vertexShader:Bn.background.vertexShader,fragmentShader:Bn.background.fragmentShader,side:ai,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(l)),l.material.uniforms.t2D.value=T,l.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,l.material.toneMapped=xe.getTransfer(T.colorSpace)!==be,T.matrixAutoUpdate===!0&&T.updateMatrix(),l.material.uniforms.uvTransform.value.copy(T.matrix),(u!==T||f!==T.version||d!==n.toneMapping)&&(l.material.needsUpdate=!0,u=T,f=T.version,d=n.toneMapping),l.layers.enableAll(),x.unshift(l,l.geometry,l.material,0,0,null))}function p(x,v){x.getRGB(ta,Gu(n)),i.buffers.color.setClear(ta.r,ta.g,ta.b,v,a)}function b(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return o},setClearColor:function(x,v=1){o.set(x),c=v,p(o,c)},getClearAlpha:function(){return c},setClearAlpha:function(x){c=x,p(o,c)},render:_,addToRenderList:m,dispose:b}}function Ym(n,t){const e=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=f(null);let r=s,a=!1;function o(y,R,N,W,$){let K=!1;const tt=u(W,N,R);r!==tt&&(r=tt,l(r.object)),K=d(y,W,N,$),K&&g(y,W,N,$),$!==null&&t.update($,n.ELEMENT_ARRAY_BUFFER),(K||a)&&(a=!1,v(y,R,N,W),$!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,t.get($).buffer))}function c(){return n.createVertexArray()}function l(y){return n.bindVertexArray(y)}function h(y){return n.deleteVertexArray(y)}function u(y,R,N){const W=N.wireframe===!0;let $=i[y.id];$===void 0&&($={},i[y.id]=$);let K=$[R.id];K===void 0&&(K={},$[R.id]=K);let tt=K[W];return tt===void 0&&(tt=f(c()),K[W]=tt),tt}function f(y){const R=[],N=[],W=[];for(let $=0;$<e;$++)R[$]=0,N[$]=0,W[$]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:R,enabledAttributes:N,attributeDivisors:W,object:y,attributes:{},index:null}}function d(y,R,N,W){const $=r.attributes,K=R.attributes;let tt=0;const it=N.getAttributes();for(const z in it)if(it[z].location>=0){const _t=$[z];let ft=K[z];if(ft===void 0&&(z==="instanceMatrix"&&y.instanceMatrix&&(ft=y.instanceMatrix),z==="instanceColor"&&y.instanceColor&&(ft=y.instanceColor)),_t===void 0||_t.attribute!==ft||ft&&_t.data!==ft.data)return!0;tt++}return r.attributesNum!==tt||r.index!==W}function g(y,R,N,W){const $={},K=R.attributes;let tt=0;const it=N.getAttributes();for(const z in it)if(it[z].location>=0){let _t=K[z];_t===void 0&&(z==="instanceMatrix"&&y.instanceMatrix&&(_t=y.instanceMatrix),z==="instanceColor"&&y.instanceColor&&(_t=y.instanceColor));const ft={};ft.attribute=_t,_t&&_t.data&&(ft.data=_t.data),$[z]=ft,tt++}r.attributes=$,r.attributesNum=tt,r.index=W}function _(){const y=r.newAttributes;for(let R=0,N=y.length;R<N;R++)y[R]=0}function m(y){p(y,0)}function p(y,R){const N=r.newAttributes,W=r.enabledAttributes,$=r.attributeDivisors;N[y]=1,W[y]===0&&(n.enableVertexAttribArray(y),W[y]=1),$[y]!==R&&(n.vertexAttribDivisor(y,R),$[y]=R)}function b(){const y=r.newAttributes,R=r.enabledAttributes;for(let N=0,W=R.length;N<W;N++)R[N]!==y[N]&&(n.disableVertexAttribArray(N),R[N]=0)}function x(y,R,N,W,$,K,tt){tt===!0?n.vertexAttribIPointer(y,R,N,$,K):n.vertexAttribPointer(y,R,N,W,$,K)}function v(y,R,N,W){_();const $=W.attributes,K=N.getAttributes(),tt=R.defaultAttributeValues;for(const it in K){const z=K[it];if(z.location>=0){let lt=$[it];if(lt===void 0&&(it==="instanceMatrix"&&y.instanceMatrix&&(lt=y.instanceMatrix),it==="instanceColor"&&y.instanceColor&&(lt=y.instanceColor)),lt!==void 0){const _t=lt.normalized,ft=lt.itemSize,It=t.get(lt);if(It===void 0)continue;const Bt=It.buffer,le=It.type,te=It.bytesPerElement,X=le===n.INT||le===n.UNSIGNED_INT||lt.gpuType===vc;if(lt.isInterleavedBufferAttribute){const st=lt.data,wt=st.stride,gt=lt.offset;if(st.isInstancedInterleavedBuffer){for(let St=0;St<z.locationSize;St++)p(z.location+St,st.meshPerAttribute);y.isInstancedMesh!==!0&&W._maxInstanceCount===void 0&&(W._maxInstanceCount=st.meshPerAttribute*st.count)}else for(let St=0;St<z.locationSize;St++)m(z.location+St);n.bindBuffer(n.ARRAY_BUFFER,Bt);for(let St=0;St<z.locationSize;St++)x(z.location+St,ft/z.locationSize,le,_t,wt*te,(gt+ft/z.locationSize*St)*te,X)}else{if(lt.isInstancedBufferAttribute){for(let st=0;st<z.locationSize;st++)p(z.location+st,lt.meshPerAttribute);y.isInstancedMesh!==!0&&W._maxInstanceCount===void 0&&(W._maxInstanceCount=lt.meshPerAttribute*lt.count)}else for(let st=0;st<z.locationSize;st++)m(z.location+st);n.bindBuffer(n.ARRAY_BUFFER,Bt);for(let st=0;st<z.locationSize;st++)x(z.location+st,ft/z.locationSize,le,_t,ft*te,ft/z.locationSize*st*te,X)}}else if(tt!==void 0){const _t=tt[it];if(_t!==void 0)switch(_t.length){case 2:n.vertexAttrib2fv(z.location,_t);break;case 3:n.vertexAttrib3fv(z.location,_t);break;case 4:n.vertexAttrib4fv(z.location,_t);break;default:n.vertexAttrib1fv(z.location,_t)}}}}b()}function T(){L();for(const y in i){const R=i[y];for(const N in R){const W=R[N];for(const $ in W)h(W[$].object),delete W[$];delete R[N]}delete i[y]}}function E(y){if(i[y.id]===void 0)return;const R=i[y.id];for(const N in R){const W=R[N];for(const $ in W)h(W[$].object),delete W[$];delete R[N]}delete i[y.id]}function P(y){for(const R in i){const N=i[R];if(N[y.id]===void 0)continue;const W=N[y.id];for(const $ in W)h(W[$].object),delete W[$];delete N[y.id]}}function L(){S(),a=!0,r!==s&&(r=s,l(r.object))}function S(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:L,resetDefaultState:S,dispose:T,releaseStatesOfGeometry:E,releaseStatesOfProgram:P,initAttributes:_,enableAttribute:m,disableUnusedAttributes:b}}function Zm(n,t,e){let i;function s(l){i=l}function r(l,h){n.drawArrays(i,l,h),e.update(h,i,1)}function a(l,h,u){u!==0&&(n.drawArraysInstanced(i,l,h,u),e.update(h,i,u))}function o(l,h,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,h,0,u);let d=0;for(let g=0;g<u;g++)d+=h[g];e.update(d,i,1)}function c(l,h,u,f){if(u===0)return;const d=t.get("WEBGL_multi_draw");if(d===null)for(let g=0;g<l.length;g++)a(l[g],h[g],f[g]);else{d.multiDrawArraysInstancedWEBGL(i,l,0,h,0,f,0,u);let g=0;for(let _=0;_<u;_++)g+=h[_]*f[_];e.update(g,i,1)}}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o,this.renderMultiDrawInstances=c}function Km(n,t,e,i){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){const P=t.get("EXT_texture_filter_anisotropic");s=n.getParameter(P.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(P){return!(P!==Cn&&i.convert(P)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(P){const L=P===xr&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(P!==Xn&&i.convert(P)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE)&&P!==kn&&!L)}function c(P){if(P==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";P="mediump"}return P==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=e.precision!==void 0?e.precision:"highp";const h=c(l);h!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",h,"instead."),l=h);const u=e.logarithmicDepthBuffer===!0,f=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),d=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),g=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=n.getParameter(n.MAX_TEXTURE_SIZE),m=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),p=n.getParameter(n.MAX_VERTEX_ATTRIBS),b=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),x=n.getParameter(n.MAX_VARYING_VECTORS),v=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),T=g>0,E=n.getParameter(n.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:a,textureTypeReadable:o,precision:l,logarithmicDepthBuffer:u,reversedDepthBuffer:f,maxTextures:d,maxVertexTextures:g,maxTextureSize:_,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:b,maxVaryings:x,maxFragmentUniforms:v,vertexTextures:T,maxSamples:E}}function Jm(n){const t=this;let e=null,i=0,s=!1,r=!1;const a=new Li,o=new ce,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(u,f){const d=u.length!==0||f||i!==0||s;return s=f,i=u.length,d},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,f){e=h(u,f,0)},this.setState=function(u,f,d){const g=u.clippingPlanes,_=u.clipIntersection,m=u.clipShadows,p=n.get(u);if(!s||g===null||g.length===0||r&&!m)r?h(null):l();else{const b=r?0:i,x=b*4;let v=p.clippingState||null;c.value=v,v=h(g,f,x,d);for(let T=0;T!==x;++T)v[T]=e[T];p.clippingState=v,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=b}};function l(){c.value!==e&&(c.value=e,c.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function h(u,f,d,g){const _=u!==null?u.length:0;let m=null;if(_!==0){if(m=c.value,g!==!0||m===null){const p=d+_*4,b=f.matrixWorldInverse;o.getNormalMatrix(b),(m===null||m.length<p)&&(m=new Float32Array(p));for(let x=0,v=d;x!==_;++x,v+=4)a.copy(u[x]).applyMatrix4(b,o),a.normal.toArray(m,v),m[v+3]=a.constant}c.value=m,c.needsUpdate=!0}return t.numPlanes=_,t.numIntersection=0,m}}function $m(n){let t=new WeakMap;function e(a,o){return o===Po?a.mapping=Ss:o===Lo&&(a.mapping=bs),a}function i(a){if(a&&a.isTexture){const o=a.mapping;if(o===Po||o===Lo)if(t.has(a)){const c=t.get(a).texture;return e(c,a.mapping)}else{const c=a.image;if(c&&c.height>0){const l=new gd(c.height);return l.fromEquirectangularTexture(n,a),t.set(a,l),a.addEventListener("dispose",s),e(l.texture,a.mapping)}else return null}}return a}function s(a){const o=a.target;o.removeEventListener("dispose",s);const c=t.get(o);c!==void 0&&(t.delete(o),c.dispose())}function r(){t=new WeakMap}return{get:i,dispose:r}}const vs=4,Il=[.125,.215,.35,.446,.526,.582],Ui=20,ho=new uh,Ul=new Zt;let fo=null,po=0,mo=0,go=!1;const Di=(1+Math.sqrt(5))/2,ds=1/Di,Nl=[new C(-Di,ds,0),new C(Di,ds,0),new C(-ds,0,Di),new C(ds,0,Di),new C(0,Di,-ds),new C(0,Di,ds),new C(-1,1,-1),new C(1,1,-1),new C(-1,1,1),new C(1,1,1)],jm=new C;class Fl{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,i=.1,s=100,r={}){const{size:a=256,position:o=jm}=r;fo=this._renderer.getRenderTarget(),po=this._renderer.getActiveCubeFace(),mo=this._renderer.getActiveMipmapLevel(),go=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(a);const c=this._allocateTargets();return c.depthBuffer=!0,this._sceneToCubeUV(t,i,s,c,o),e>0&&this._blur(c,0,0,e),this._applyPMREM(c),this._cleanup(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Bl(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=zl(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(fo,po,mo),this._renderer.xr.enabled=go,t.scissorTest=!1,ea(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===Ss||t.mapping===bs?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),fo=this._renderer.getRenderTarget(),po=this._renderer.getActiveCubeFace(),mo=this._renderer.getActiveMipmapLevel(),go=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const i=e||this._allocateTargets();return this._textureToCubeUV(t,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){const t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,i={magFilter:Rn,minFilter:Rn,generateMipmaps:!1,type:xr,format:Cn,colorSpace:ws,depthBuffer:!1},s=Ol(t,e,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Ol(t,e,i);const{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Qm(r)),this._blurMaterial=tg(r,t,e)}return s}_compileMaterial(t){const e=new q(this._lodPlanes[0],t);this._renderer.compile(e,ho)}_sceneToCubeUV(t,e,i,s,r){const c=new Mn(90,1,e,i),l=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],u=this._renderer,f=u.autoClear,d=u.toneMapping;u.getClearColor(Ul),u.toneMapping=vi,u.autoClear=!1,u.state.buffers.depth.getReversed()&&(u.setRenderTarget(s),u.clearDepth(),u.setRenderTarget(null));const _=new mn({name:"PMREM.Background",side:nn,depthWrite:!1,depthTest:!1}),m=new q(new Ps,_);let p=!1;const b=t.background;b?b.isColor&&(_.color.copy(b),t.background=null,p=!0):(_.color.copy(Ul),p=!0);for(let x=0;x<6;x++){const v=x%3;v===0?(c.up.set(0,l[x],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x+h[x],r.y,r.z)):v===1?(c.up.set(0,0,l[x]),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y+h[x],r.z)):(c.up.set(0,l[x],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y,r.z+h[x]));const T=this._cubeSize;ea(s,v*T,x>2?T:0,T,T),u.setRenderTarget(s),p&&u.render(m,c),u.render(t,c)}m.geometry.dispose(),m.material.dispose(),u.toneMapping=d,u.autoClear=f,t.background=b}_textureToCubeUV(t,e){const i=this._renderer,s=t.mapping===Ss||t.mapping===bs;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Bl()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=zl());const r=s?this._cubemapMaterial:this._equirectMaterial,a=new q(this._lodPlanes[0],r),o=r.uniforms;o.envMap.value=t;const c=this._cubeSize;ea(e,0,0,3*c,2*c),i.setRenderTarget(e),i.render(a,ho)}_applyPMREM(t){const e=this._renderer,i=e.autoClear;e.autoClear=!1;const s=this._lodPlanes.length;for(let r=1;r<s;r++){const a=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),o=Nl[(s-r-1)%Nl.length];this._blur(t,r-1,r,a,o)}e.autoClear=i}_blur(t,e,i,s,r){const a=this._pingPongRenderTarget;this._halfBlur(t,a,e,i,s,"latitudinal",r),this._halfBlur(a,t,i,i,s,"longitudinal",r)}_halfBlur(t,e,i,s,r,a,o){const c=this._renderer,l=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const h=3,u=new q(this._lodPlanes[s],l),f=l.uniforms,d=this._sizeLods[i]-1,g=isFinite(r)?Math.PI/(2*d):2*Math.PI/(2*Ui-1),_=r/g,m=isFinite(r)?1+Math.floor(h*_):Ui;m>Ui&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${Ui}`);const p=[];let b=0;for(let P=0;P<Ui;++P){const L=P/_,S=Math.exp(-L*L/2);p.push(S),P===0?b+=S:P<m&&(b+=2*S)}for(let P=0;P<p.length;P++)p[P]=p[P]/b;f.envMap.value=t.texture,f.samples.value=m,f.weights.value=p,f.latitudinal.value=a==="latitudinal",o&&(f.poleAxis.value=o);const{_lodMax:x}=this;f.dTheta.value=g,f.mipInt.value=x-i;const v=this._sizeLods[s],T=3*v*(s>x-vs?s-x+vs:0),E=4*(this._cubeSize-v);ea(e,T,E,3*v,2*v),c.setRenderTarget(e),c.render(u,ho)}}function Qm(n){const t=[],e=[],i=[];let s=n;const r=n-vs+1+Il.length;for(let a=0;a<r;a++){const o=Math.pow(2,s);e.push(o);let c=1/o;a>n-vs?c=Il[a-n+vs-1]:a===0&&(c=0),i.push(c);const l=1/(o-2),h=-l,u=1+l,f=[h,h,u,h,u,u,h,h,u,u,h,u],d=6,g=6,_=3,m=2,p=1,b=new Float32Array(_*g*d),x=new Float32Array(m*g*d),v=new Float32Array(p*g*d);for(let E=0;E<d;E++){const P=E%3*2/3-1,L=E>2?0:-1,S=[P,L,0,P+2/3,L,0,P+2/3,L+1,0,P,L,0,P+2/3,L+1,0,P,L+1,0];b.set(S,_*g*E),x.set(f,m*g*E);const y=[E,E,E,E,E,E];v.set(y,p*g*E)}const T=new We;T.setAttribute("position",new hn(b,_)),T.setAttribute("uv",new hn(x,m)),T.setAttribute("faceIndex",new hn(v,p)),t.push(T),s>vs&&s--}return{lodPlanes:t,sizeLods:e,sigmas:i}}function Ol(n,t,e){const i=new Vi(n,t,e);return i.texture.mapping=wa,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function ea(n,t,e,i,s){n.viewport.set(t,e,i,s),n.scissor.set(t,e,i,s)}function tg(n,t,e){const i=new Float32Array(Ui),s=new C(0,1,0);return new On({name:"SphericalGaussianBlur",defines:{n:Ui,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Nc(),fragmentShader:`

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
		`,blending:gi,depthTest:!1,depthWrite:!1})}function zl(){return new On({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Nc(),fragmentShader:`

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
		`,blending:gi,depthTest:!1,depthWrite:!1})}function Bl(){return new On({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Nc(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:gi,depthTest:!1,depthWrite:!1})}function Nc(){return`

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
	`}function eg(n){let t=new WeakMap,e=null;function i(o){if(o&&o.isTexture){const c=o.mapping,l=c===Po||c===Lo,h=c===Ss||c===bs;if(l||h){let u=t.get(o);const f=u!==void 0?u.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==f)return e===null&&(e=new Fl(n)),u=l?e.fromEquirectangular(o,u):e.fromCubemap(o,u),u.texture.pmremVersion=o.pmremVersion,t.set(o,u),u.texture;if(u!==void 0)return u.texture;{const d=o.image;return l&&d&&d.height>0||h&&d&&s(d)?(e===null&&(e=new Fl(n)),u=l?e.fromEquirectangular(o):e.fromCubemap(o),u.texture.pmremVersion=o.pmremVersion,t.set(o,u),o.addEventListener("dispose",r),u.texture):null}}}return o}function s(o){let c=0;const l=6;for(let h=0;h<l;h++)o[h]!==void 0&&c++;return c===l}function r(o){const c=o.target;c.removeEventListener("dispose",r);const l=t.get(c);l!==void 0&&(t.delete(c),l.dispose())}function a(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:i,dispose:a}}function ng(n){const t={};function e(i){if(t[i]!==void 0)return t[i];let s;switch(i){case"WEBGL_depth_texture":s=n.getExtension("WEBGL_depth_texture")||n.getExtension("MOZ_WEBGL_depth_texture")||n.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=n.getExtension("EXT_texture_filter_anisotropic")||n.getExtension("MOZ_EXT_texture_filter_anisotropic")||n.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=n.getExtension("WEBGL_compressed_texture_s3tc")||n.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=n.getExtension("WEBGL_compressed_texture_pvrtc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=n.getExtension(i)}return t[i]=s,s}return{has:function(i){return e(i)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(i){const s=e(i);return s===null&&hr("THREE.WebGLRenderer: "+i+" extension not supported."),s}}}function ig(n,t,e,i){const s={},r=new WeakMap;function a(u){const f=u.target;f.index!==null&&t.remove(f.index);for(const g in f.attributes)t.remove(f.attributes[g]);f.removeEventListener("dispose",a),delete s[f.id];const d=r.get(f);d&&(t.remove(d),r.delete(f)),i.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,e.memory.geometries--}function o(u,f){return s[f.id]===!0||(f.addEventListener("dispose",a),s[f.id]=!0,e.memory.geometries++),f}function c(u){const f=u.attributes;for(const d in f)t.update(f[d],n.ARRAY_BUFFER)}function l(u){const f=[],d=u.index,g=u.attributes.position;let _=0;if(d!==null){const b=d.array;_=d.version;for(let x=0,v=b.length;x<v;x+=3){const T=b[x+0],E=b[x+1],P=b[x+2];f.push(T,E,E,P,P,T)}}else if(g!==void 0){const b=g.array;_=g.version;for(let x=0,v=b.length/3-1;x<v;x+=3){const T=x+0,E=x+1,P=x+2;f.push(T,E,E,P,P,T)}}else return;const m=new(Fu(f)?Hu:Vu)(f,1);m.version=_;const p=r.get(u);p&&t.remove(p),r.set(u,m)}function h(u){const f=r.get(u);if(f){const d=u.index;d!==null&&f.version<d.version&&l(u)}else l(u);return r.get(u)}return{get:o,update:c,getWireframeAttribute:h}}function sg(n,t,e){let i;function s(f){i=f}let r,a;function o(f){r=f.type,a=f.bytesPerElement}function c(f,d){n.drawElements(i,d,r,f*a),e.update(d,i,1)}function l(f,d,g){g!==0&&(n.drawElementsInstanced(i,d,r,f*a,g),e.update(d,i,g))}function h(f,d,g){if(g===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,d,0,r,f,0,g);let m=0;for(let p=0;p<g;p++)m+=d[p];e.update(m,i,1)}function u(f,d,g,_){if(g===0)return;const m=t.get("WEBGL_multi_draw");if(m===null)for(let p=0;p<f.length;p++)l(f[p]/a,d[p],_[p]);else{m.multiDrawElementsInstancedWEBGL(i,d,0,r,f,0,_,0,g);let p=0;for(let b=0;b<g;b++)p+=d[b]*_[b];e.update(p,i,1)}}this.setMode=s,this.setIndex=o,this.render=c,this.renderInstances=l,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function rg(n){const t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,a,o){switch(e.calls++,a){case n.TRIANGLES:e.triangles+=o*(r/3);break;case n.LINES:e.lines+=o*(r/2);break;case n.LINE_STRIP:e.lines+=o*(r-1);break;case n.LINE_LOOP:e.lines+=o*r;break;case n.POINTS:e.points+=o*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:i}}function ag(n,t,e){const i=new WeakMap,s=new Ee;function r(a,o,c){const l=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=h!==void 0?h.length:0;let f=i.get(o);if(f===void 0||f.count!==u){let y=function(){L.dispose(),i.delete(o),o.removeEventListener("dispose",y)};var d=y;f!==void 0&&f.texture.dispose();const g=o.morphAttributes.position!==void 0,_=o.morphAttributes.normal!==void 0,m=o.morphAttributes.color!==void 0,p=o.morphAttributes.position||[],b=o.morphAttributes.normal||[],x=o.morphAttributes.color||[];let v=0;g===!0&&(v=1),_===!0&&(v=2),m===!0&&(v=3);let T=o.attributes.position.count*v,E=1;T>t.maxTextureSize&&(E=Math.ceil(T/t.maxTextureSize),T=t.maxTextureSize);const P=new Float32Array(T*E*4*u),L=new Ou(P,T,E,u);L.type=kn,L.needsUpdate=!0;const S=v*4;for(let R=0;R<u;R++){const N=p[R],W=b[R],$=x[R],K=T*E*4*R;for(let tt=0;tt<N.count;tt++){const it=tt*S;g===!0&&(s.fromBufferAttribute(N,tt),P[K+it+0]=s.x,P[K+it+1]=s.y,P[K+it+2]=s.z,P[K+it+3]=0),_===!0&&(s.fromBufferAttribute(W,tt),P[K+it+4]=s.x,P[K+it+5]=s.y,P[K+it+6]=s.z,P[K+it+7]=0),m===!0&&(s.fromBufferAttribute($,tt),P[K+it+8]=s.x,P[K+it+9]=s.y,P[K+it+10]=s.z,P[K+it+11]=$.itemSize===4?s.w:1)}}f={count:u,texture:L,size:new mt(T,E)},i.set(o,f),o.addEventListener("dispose",y)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)c.getUniforms().setValue(n,"morphTexture",a.morphTexture,e);else{let g=0;for(let m=0;m<l.length;m++)g+=l[m];const _=o.morphTargetsRelative?1:1-g;c.getUniforms().setValue(n,"morphTargetBaseInfluence",_),c.getUniforms().setValue(n,"morphTargetInfluences",l)}c.getUniforms().setValue(n,"morphTargetsTexture",f.texture,e),c.getUniforms().setValue(n,"morphTargetsTextureSize",f.size)}return{update:r}}function og(n,t,e,i){let s=new WeakMap;function r(c){const l=i.render.frame,h=c.geometry,u=t.get(c,h);if(s.get(u)!==l&&(t.update(u),s.set(u,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",o)===!1&&c.addEventListener("dispose",o),s.get(c)!==l&&(e.update(c.instanceMatrix,n.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,n.ARRAY_BUFFER),s.set(c,l))),c.isSkinnedMesh){const f=c.skeleton;s.get(f)!==l&&(f.update(),s.set(f,l))}return u}function a(){s=new WeakMap}function o(c){const l=c.target;l.removeEventListener("dispose",o),e.remove(l.instanceMatrix),l.instanceColor!==null&&e.remove(l.instanceColor)}return{update:r,dispose:a}}const fh=new sn,kl=new Ju(1,1),dh=new Ou,ph=new Qf,mh=new Xu,Vl=[],Hl=[],Gl=new Float32Array(16),Wl=new Float32Array(9),Xl=new Float32Array(4);function Ls(n,t,e){const i=n[0];if(i<=0||i>0)return n;const s=t*e;let r=Vl[s];if(r===void 0&&(r=new Float32Array(s),Vl[s]=r),t!==0){i.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,n[a].toArray(r,o)}return r}function Xe(n,t){if(n.length!==t.length)return!1;for(let e=0,i=n.length;e<i;e++)if(n[e]!==t[e])return!1;return!0}function qe(n,t){for(let e=0,i=t.length;e<i;e++)n[e]=t[e]}function Aa(n,t){let e=Hl[t];e===void 0&&(e=new Int32Array(t),Hl[t]=e);for(let i=0;i!==t;++i)e[i]=n.allocateTextureUnit();return e}function cg(n,t){const e=this.cache;e[0]!==t&&(n.uniform1f(this.addr,t),e[0]=t)}function lg(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Xe(e,t))return;n.uniform2fv(this.addr,t),qe(e,t)}}function ug(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(n.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Xe(e,t))return;n.uniform3fv(this.addr,t),qe(e,t)}}function hg(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Xe(e,t))return;n.uniform4fv(this.addr,t),qe(e,t)}}function fg(n,t){const e=this.cache,i=t.elements;if(i===void 0){if(Xe(e,t))return;n.uniformMatrix2fv(this.addr,!1,t),qe(e,t)}else{if(Xe(e,i))return;Xl.set(i),n.uniformMatrix2fv(this.addr,!1,Xl),qe(e,i)}}function dg(n,t){const e=this.cache,i=t.elements;if(i===void 0){if(Xe(e,t))return;n.uniformMatrix3fv(this.addr,!1,t),qe(e,t)}else{if(Xe(e,i))return;Wl.set(i),n.uniformMatrix3fv(this.addr,!1,Wl),qe(e,i)}}function pg(n,t){const e=this.cache,i=t.elements;if(i===void 0){if(Xe(e,t))return;n.uniformMatrix4fv(this.addr,!1,t),qe(e,t)}else{if(Xe(e,i))return;Gl.set(i),n.uniformMatrix4fv(this.addr,!1,Gl),qe(e,i)}}function mg(n,t){const e=this.cache;e[0]!==t&&(n.uniform1i(this.addr,t),e[0]=t)}function gg(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Xe(e,t))return;n.uniform2iv(this.addr,t),qe(e,t)}}function vg(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Xe(e,t))return;n.uniform3iv(this.addr,t),qe(e,t)}}function _g(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Xe(e,t))return;n.uniform4iv(this.addr,t),qe(e,t)}}function xg(n,t){const e=this.cache;e[0]!==t&&(n.uniform1ui(this.addr,t),e[0]=t)}function Mg(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Xe(e,t))return;n.uniform2uiv(this.addr,t),qe(e,t)}}function yg(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Xe(e,t))return;n.uniform3uiv(this.addr,t),qe(e,t)}}function Sg(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Xe(e,t))return;n.uniform4uiv(this.addr,t),qe(e,t)}}function bg(n,t,e){const i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?(kl.compareFunction=Nu,r=kl):r=fh,e.setTexture2D(t||r,s)}function wg(n,t,e){const i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture3D(t||ph,s)}function Eg(n,t,e){const i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTextureCube(t||mh,s)}function Tg(n,t,e){const i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture2DArray(t||dh,s)}function Ag(n){switch(n){case 5126:return cg;case 35664:return lg;case 35665:return ug;case 35666:return hg;case 35674:return fg;case 35675:return dg;case 35676:return pg;case 5124:case 35670:return mg;case 35667:case 35671:return gg;case 35668:case 35672:return vg;case 35669:case 35673:return _g;case 5125:return xg;case 36294:return Mg;case 36295:return yg;case 36296:return Sg;case 35678:case 36198:case 36298:case 36306:case 35682:return bg;case 35679:case 36299:case 36307:return wg;case 35680:case 36300:case 36308:case 36293:return Eg;case 36289:case 36303:case 36311:case 36292:return Tg}}function Rg(n,t){n.uniform1fv(this.addr,t)}function Cg(n,t){const e=Ls(t,this.size,2);n.uniform2fv(this.addr,e)}function Pg(n,t){const e=Ls(t,this.size,3);n.uniform3fv(this.addr,e)}function Lg(n,t){const e=Ls(t,this.size,4);n.uniform4fv(this.addr,e)}function Dg(n,t){const e=Ls(t,this.size,4);n.uniformMatrix2fv(this.addr,!1,e)}function Ig(n,t){const e=Ls(t,this.size,9);n.uniformMatrix3fv(this.addr,!1,e)}function Ug(n,t){const e=Ls(t,this.size,16);n.uniformMatrix4fv(this.addr,!1,e)}function Ng(n,t){n.uniform1iv(this.addr,t)}function Fg(n,t){n.uniform2iv(this.addr,t)}function Og(n,t){n.uniform3iv(this.addr,t)}function zg(n,t){n.uniform4iv(this.addr,t)}function Bg(n,t){n.uniform1uiv(this.addr,t)}function kg(n,t){n.uniform2uiv(this.addr,t)}function Vg(n,t){n.uniform3uiv(this.addr,t)}function Hg(n,t){n.uniform4uiv(this.addr,t)}function Gg(n,t,e){const i=this.cache,s=t.length,r=Aa(e,s);Xe(i,r)||(n.uniform1iv(this.addr,r),qe(i,r));for(let a=0;a!==s;++a)e.setTexture2D(t[a]||fh,r[a])}function Wg(n,t,e){const i=this.cache,s=t.length,r=Aa(e,s);Xe(i,r)||(n.uniform1iv(this.addr,r),qe(i,r));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||ph,r[a])}function Xg(n,t,e){const i=this.cache,s=t.length,r=Aa(e,s);Xe(i,r)||(n.uniform1iv(this.addr,r),qe(i,r));for(let a=0;a!==s;++a)e.setTextureCube(t[a]||mh,r[a])}function qg(n,t,e){const i=this.cache,s=t.length,r=Aa(e,s);Xe(i,r)||(n.uniform1iv(this.addr,r),qe(i,r));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||dh,r[a])}function Yg(n){switch(n){case 5126:return Rg;case 35664:return Cg;case 35665:return Pg;case 35666:return Lg;case 35674:return Dg;case 35675:return Ig;case 35676:return Ug;case 5124:case 35670:return Ng;case 35667:case 35671:return Fg;case 35668:case 35672:return Og;case 35669:case 35673:return zg;case 5125:return Bg;case 36294:return kg;case 36295:return Vg;case 36296:return Hg;case 35678:case 36198:case 36298:case 36306:case 35682:return Gg;case 35679:case 36299:case 36307:return Wg;case 35680:case 36300:case 36308:case 36293:return Xg;case 36289:case 36303:case 36311:case 36292:return qg}}class Zg{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=Ag(e.type)}}class Kg{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Yg(e.type)}}class Jg{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){const s=this.seq;for(let r=0,a=s.length;r!==a;++r){const o=s[r];o.setValue(t,e[o.id],i)}}}const vo=/(\w+)(\])?(\[|\.)?/g;function ql(n,t){n.seq.push(t),n.map[t.id]=t}function $g(n,t,e){const i=n.name,s=i.length;for(vo.lastIndex=0;;){const r=vo.exec(i),a=vo.lastIndex;let o=r[1];const c=r[2]==="]",l=r[3];if(c&&(o=o|0),l===void 0||l==="["&&a+2===s){ql(e,l===void 0?new Zg(o,n,t):new Kg(o,n,t));break}else{let u=e.map[o];u===void 0&&(u=new Jg(o),ql(e,u)),e=u}}}class da{constructor(t,e){this.seq=[],this.map={};const i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<i;++s){const r=t.getActiveUniform(e,s),a=t.getUniformLocation(e,r.name);$g(r,a,this)}}setValue(t,e,i,s){const r=this.map[e];r!==void 0&&r.setValue(t,i,s)}setOptional(t,e,i){const s=e[i];s!==void 0&&this.setValue(t,i,s)}static upload(t,e,i,s){for(let r=0,a=e.length;r!==a;++r){const o=e[r],c=i[o.id];c.needsUpdate!==!1&&o.setValue(t,c.value,s)}}static seqWithValue(t,e){const i=[];for(let s=0,r=t.length;s!==r;++s){const a=t[s];a.id in e&&i.push(a)}return i}}function Yl(n,t,e){const i=n.createShader(t);return n.shaderSource(i,e),n.compileShader(i),i}const jg=37297;let Qg=0;function tv(n,t){const e=n.split(`
`),i=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=s;a<r;a++){const o=a+1;i.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return i.join(`
`)}const Zl=new ce;function ev(n){xe._getMatrix(Zl,xe.workingColorSpace,n);const t=`mat3( ${Zl.elements.map(e=>e.toFixed(4))} )`;switch(xe.getTransfer(n)){case va:return[t,"LinearTransferOETF"];case be:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",n),[t,"LinearTransferOETF"]}}function Kl(n,t,e){const i=n.getShaderParameter(t,n.COMPILE_STATUS),r=(n.getShaderInfoLog(t)||"").trim();if(i&&r==="")return"";const a=/ERROR: 0:(\d+)/.exec(r);if(a){const o=parseInt(a[1]);return e.toUpperCase()+`

`+r+`

`+tv(n.getShaderSource(t),o)}else return r}function nv(n,t){const e=ev(t);return[`vec4 ${n}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function iv(n,t){let e;switch(t){case df:e="Linear";break;case pf:e="Reinhard";break;case mf:e="Cineon";break;case Eu:e="ACESFilmic";break;case vf:e="AgX";break;case _f:e="Neutral";break;case gf:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+n+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}const na=new C;function sv(){xe.getLuminanceCoefficients(na);const n=na.x.toFixed(4),t=na.y.toFixed(4),e=na.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function rv(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Zs).join(`
`)}function av(n){const t=[];for(const e in n){const i=n[e];i!==!1&&t.push("#define "+e+" "+i)}return t.join(`
`)}function ov(n,t){const e={},i=n.getProgramParameter(t,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){const r=n.getActiveAttrib(t,s),a=r.name;let o=1;r.type===n.FLOAT_MAT2&&(o=2),r.type===n.FLOAT_MAT3&&(o=3),r.type===n.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:n.getAttribLocation(t,a),locationSize:o}}return e}function Zs(n){return n!==""}function Jl(n,t){const e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function $l(n,t){return n.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const cv=/^[ \t]*#include +<([\w\d./]+)>/gm;function hc(n){return n.replace(cv,uv)}const lv=new Map;function uv(n,t){let e=ue[t];if(e===void 0){const i=lv.get(t);if(i!==void 0)e=ue[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,i);else throw new Error("Can not resolve #include <"+t+">")}return hc(e)}const hv=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function jl(n){return n.replace(hv,fv)}function fv(n,t,e,i){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Ql(n){let t=`precision ${n.precision} float;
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
#define LOW_PRECISION`),t}function dv(n){let t="SHADOWMAP_TYPE_BASIC";return n.shadowMapType===Su?t="SHADOWMAP_TYPE_PCF":n.shadowMapType===bu?t="SHADOWMAP_TYPE_PCF_SOFT":n.shadowMapType===ti&&(t="SHADOWMAP_TYPE_VSM"),t}function pv(n){let t="ENVMAP_TYPE_CUBE";if(n.envMap)switch(n.envMapMode){case Ss:case bs:t="ENVMAP_TYPE_CUBE";break;case wa:t="ENVMAP_TYPE_CUBE_UV";break}return t}function mv(n){let t="ENVMAP_MODE_REFLECTION";return n.envMap&&n.envMapMode===bs&&(t="ENVMAP_MODE_REFRACTION"),t}function gv(n){let t="ENVMAP_BLENDING_NONE";if(n.envMap)switch(n.combine){case wu:t="ENVMAP_BLENDING_MULTIPLY";break;case hf:t="ENVMAP_BLENDING_MIX";break;case ff:t="ENVMAP_BLENDING_ADD";break}return t}function vv(n){const t=n.envMapCubeUVHeight;if(t===null)return null;const e=Math.log2(t)-2,i=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:i,maxMip:e}}function _v(n,t,e,i){const s=n.getContext(),r=e.defines;let a=e.vertexShader,o=e.fragmentShader;const c=dv(e),l=pv(e),h=mv(e),u=gv(e),f=vv(e),d=rv(e),g=av(r),_=s.createProgram();let m,p,b=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(Zs).join(`
`),m.length>0&&(m+=`
`),p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(Zs).join(`
`),p.length>0&&(p+=`
`)):(m=[Ql(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Zs).join(`
`),p=[Ql(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+l:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==vi?"#define TONE_MAPPING":"",e.toneMapping!==vi?ue.tonemapping_pars_fragment:"",e.toneMapping!==vi?iv("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",ue.colorspace_pars_fragment,nv("linearToOutputTexel",e.outputColorSpace),sv(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Zs).join(`
`)),a=hc(a),a=Jl(a,e),a=$l(a,e),o=hc(o),o=Jl(o,e),o=$l(o,e),a=jl(a),o=jl(o),e.isRawShaderMaterial!==!0&&(b=`#version 300 es
`,m=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,p=["#define varying in",e.glslVersion===Jc?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Jc?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);const x=b+m+a,v=b+p+o,T=Yl(s,s.VERTEX_SHADER,x),E=Yl(s,s.FRAGMENT_SHADER,v);s.attachShader(_,T),s.attachShader(_,E),e.index0AttributeName!==void 0?s.bindAttribLocation(_,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(_,0,"position"),s.linkProgram(_);function P(R){if(n.debug.checkShaderErrors){const N=s.getProgramInfoLog(_)||"",W=s.getShaderInfoLog(T)||"",$=s.getShaderInfoLog(E)||"",K=N.trim(),tt=W.trim(),it=$.trim();let z=!0,lt=!0;if(s.getProgramParameter(_,s.LINK_STATUS)===!1)if(z=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,_,T,E);else{const _t=Kl(s,T,"vertex"),ft=Kl(s,E,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(_,s.VALIDATE_STATUS)+`

Material Name: `+R.name+`
Material Type: `+R.type+`

Program Info Log: `+K+`
`+_t+`
`+ft)}else K!==""?console.warn("THREE.WebGLProgram: Program Info Log:",K):(tt===""||it==="")&&(lt=!1);lt&&(R.diagnostics={runnable:z,programLog:K,vertexShader:{log:tt,prefix:m},fragmentShader:{log:it,prefix:p}})}s.deleteShader(T),s.deleteShader(E),L=new da(s,_),S=ov(s,_)}let L;this.getUniforms=function(){return L===void 0&&P(this),L};let S;this.getAttributes=function(){return S===void 0&&P(this),S};let y=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return y===!1&&(y=s.getProgramParameter(_,jg)),y},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(_),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=Qg++,this.cacheKey=t,this.usedTimes=1,this.program=_,this.vertexShader=T,this.fragmentShader=E,this}let xv=0;class Mv{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){const e=t.vertexShader,i=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(i),a=this._getShaderCacheForMaterial(t);return a.has(s)===!1&&(a.add(s),s.usedTimes++),a.has(r)===!1&&(a.add(r),r.usedTimes++),this}remove(t){const e=this.materialCache.get(t);for(const i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const e=this.materialCache;let i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){const e=this.shaderCache;let i=e.get(t);return i===void 0&&(i=new yv(t),e.set(t,i)),i}}class yv{constructor(t){this.id=xv++,this.code=t,this.usedTimes=0}}function Sv(n,t,e,i,s,r,a){const o=new Bu,c=new Mv,l=new Set,h=[],u=s.logarithmicDepthBuffer,f=s.vertexTextures;let d=s.precision;const g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function _(S){return l.add(S),S===0?"uv":`uv${S}`}function m(S,y,R,N,W){const $=N.fog,K=W.geometry,tt=S.isMeshStandardMaterial?N.environment:null,it=(S.isMeshStandardMaterial?e:t).get(S.envMap||tt),z=it&&it.mapping===wa?it.image.height:null,lt=g[S.type];S.precision!==null&&(d=s.getMaxPrecision(S.precision),d!==S.precision&&console.warn("THREE.WebGLProgram.getParameters:",S.precision,"not supported, using",d,"instead."));const _t=K.morphAttributes.position||K.morphAttributes.normal||K.morphAttributes.color,ft=_t!==void 0?_t.length:0;let It=0;K.morphAttributes.position!==void 0&&(It=1),K.morphAttributes.normal!==void 0&&(It=2),K.morphAttributes.color!==void 0&&(It=3);let Bt,le,te,X;if(lt){const Lt=Bn[lt];Bt=Lt.vertexShader,le=Lt.fragmentShader}else Bt=S.vertexShader,le=S.fragmentShader,c.update(S),te=c.getVertexShaderID(S),X=c.getFragmentShaderID(S);const st=n.getRenderTarget(),wt=n.state.buffers.depth.getReversed(),gt=W.isInstancedMesh===!0,St=W.isBatchedMesh===!0,Ot=!!S.map,ie=!!S.matcap,D=!!it,ot=!!S.aoMap,at=!!S.lightMap,rt=!!S.bumpMap,nt=!!S.normalMap,xt=!!S.displacementMap,dt=!!S.emissiveMap,bt=!!S.metalnessMap,Ht=!!S.roughnessMap,Kt=S.anisotropy>0,A=S.clearcoat>0,M=S.dispersion>0,G=S.iridescence>0,Y=S.sheen>0,ut=S.transmission>0,Q=Kt&&!!S.anisotropyMap,zt=A&&!!S.clearcoatMap,pt=A&&!!S.clearcoatNormalMap,Ct=A&&!!S.clearcoatRoughnessMap,Ft=G&&!!S.iridescenceMap,vt=G&&!!S.iridescenceThicknessMap,Et=Y&&!!S.sheenColorMap,Xt=Y&&!!S.sheenRoughnessMap,Ut=!!S.specularMap,Tt=!!S.specularColorMap,Qt=!!S.specularIntensityMap,O=ut&&!!S.transmissionMap,B=ut&&!!S.thicknessMap,I=!!S.gradientMap,k=!!S.alphaMap,F=S.alphaTest>0,U=!!S.alphaHash,j=!!S.extensions;let ct=vi;S.toneMapped&&(st===null||st.isXRRenderTarget===!0)&&(ct=n.toneMapping);const yt={shaderID:lt,shaderType:S.type,shaderName:S.name,vertexShader:Bt,fragmentShader:le,defines:S.defines,customVertexShaderID:te,customFragmentShaderID:X,isRawShaderMaterial:S.isRawShaderMaterial===!0,glslVersion:S.glslVersion,precision:d,batching:St,batchingColor:St&&W._colorsTexture!==null,instancing:gt,instancingColor:gt&&W.instanceColor!==null,instancingMorph:gt&&W.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:st===null?n.outputColorSpace:st.isXRRenderTarget===!0?st.texture.colorSpace:ws,alphaToCoverage:!!S.alphaToCoverage,map:Ot,matcap:ie,envMap:D,envMapMode:D&&it.mapping,envMapCubeUVHeight:z,aoMap:ot,lightMap:at,bumpMap:rt,normalMap:nt,displacementMap:f&&xt,emissiveMap:dt,normalMapObjectSpace:nt&&S.normalMapType===Sf,normalMapTangentSpace:nt&&S.normalMapType===Uu,metalnessMap:bt,roughnessMap:Ht,anisotropy:Kt,anisotropyMap:Q,clearcoat:A,clearcoatMap:zt,clearcoatNormalMap:pt,clearcoatRoughnessMap:Ct,dispersion:M,iridescence:G,iridescenceMap:Ft,iridescenceThicknessMap:vt,sheen:Y,sheenColorMap:Et,sheenRoughnessMap:Xt,specularMap:Ut,specularColorMap:Tt,specularIntensityMap:Qt,transmission:ut,transmissionMap:O,thicknessMap:B,gradientMap:I,opaque:S.transparent===!1&&S.blending===zi&&S.alphaToCoverage===!1,alphaMap:k,alphaTest:F,alphaHash:U,combine:S.combine,mapUv:Ot&&_(S.map.channel),aoMapUv:ot&&_(S.aoMap.channel),lightMapUv:at&&_(S.lightMap.channel),bumpMapUv:rt&&_(S.bumpMap.channel),normalMapUv:nt&&_(S.normalMap.channel),displacementMapUv:xt&&_(S.displacementMap.channel),emissiveMapUv:dt&&_(S.emissiveMap.channel),metalnessMapUv:bt&&_(S.metalnessMap.channel),roughnessMapUv:Ht&&_(S.roughnessMap.channel),anisotropyMapUv:Q&&_(S.anisotropyMap.channel),clearcoatMapUv:zt&&_(S.clearcoatMap.channel),clearcoatNormalMapUv:pt&&_(S.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Ct&&_(S.clearcoatRoughnessMap.channel),iridescenceMapUv:Ft&&_(S.iridescenceMap.channel),iridescenceThicknessMapUv:vt&&_(S.iridescenceThicknessMap.channel),sheenColorMapUv:Et&&_(S.sheenColorMap.channel),sheenRoughnessMapUv:Xt&&_(S.sheenRoughnessMap.channel),specularMapUv:Ut&&_(S.specularMap.channel),specularColorMapUv:Tt&&_(S.specularColorMap.channel),specularIntensityMapUv:Qt&&_(S.specularIntensityMap.channel),transmissionMapUv:O&&_(S.transmissionMap.channel),thicknessMapUv:B&&_(S.thicknessMap.channel),alphaMapUv:k&&_(S.alphaMap.channel),vertexTangents:!!K.attributes.tangent&&(nt||Kt),vertexColors:S.vertexColors,vertexAlphas:S.vertexColors===!0&&!!K.attributes.color&&K.attributes.color.itemSize===4,pointsUvs:W.isPoints===!0&&!!K.attributes.uv&&(Ot||k),fog:!!$,useFog:S.fog===!0,fogExp2:!!$&&$.isFogExp2,flatShading:S.flatShading===!0&&S.wireframe===!1,sizeAttenuation:S.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:wt,skinning:W.isSkinnedMesh===!0,morphTargets:K.morphAttributes.position!==void 0,morphNormals:K.morphAttributes.normal!==void 0,morphColors:K.morphAttributes.color!==void 0,morphTargetsCount:ft,morphTextureStride:It,numDirLights:y.directional.length,numPointLights:y.point.length,numSpotLights:y.spot.length,numSpotLightMaps:y.spotLightMap.length,numRectAreaLights:y.rectArea.length,numHemiLights:y.hemi.length,numDirLightShadows:y.directionalShadowMap.length,numPointLightShadows:y.pointShadowMap.length,numSpotLightShadows:y.spotShadowMap.length,numSpotLightShadowsWithMaps:y.numSpotLightShadowsWithMaps,numLightProbes:y.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:S.dithering,shadowMapEnabled:n.shadowMap.enabled&&R.length>0,shadowMapType:n.shadowMap.type,toneMapping:ct,decodeVideoTexture:Ot&&S.map.isVideoTexture===!0&&xe.getTransfer(S.map.colorSpace)===be,decodeVideoTextureEmissive:dt&&S.emissiveMap.isVideoTexture===!0&&xe.getTransfer(S.emissiveMap.colorSpace)===be,premultipliedAlpha:S.premultipliedAlpha,doubleSided:S.side===Ge,flipSided:S.side===nn,useDepthPacking:S.depthPacking>=0,depthPacking:S.depthPacking||0,index0AttributeName:S.index0AttributeName,extensionClipCullDistance:j&&S.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(j&&S.extensions.multiDraw===!0||St)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:S.customProgramCacheKey()};return yt.vertexUv1s=l.has(1),yt.vertexUv2s=l.has(2),yt.vertexUv3s=l.has(3),l.clear(),yt}function p(S){const y=[];if(S.shaderID?y.push(S.shaderID):(y.push(S.customVertexShaderID),y.push(S.customFragmentShaderID)),S.defines!==void 0)for(const R in S.defines)y.push(R),y.push(S.defines[R]);return S.isRawShaderMaterial===!1&&(b(y,S),x(y,S),y.push(n.outputColorSpace)),y.push(S.customProgramCacheKey),y.join()}function b(S,y){S.push(y.precision),S.push(y.outputColorSpace),S.push(y.envMapMode),S.push(y.envMapCubeUVHeight),S.push(y.mapUv),S.push(y.alphaMapUv),S.push(y.lightMapUv),S.push(y.aoMapUv),S.push(y.bumpMapUv),S.push(y.normalMapUv),S.push(y.displacementMapUv),S.push(y.emissiveMapUv),S.push(y.metalnessMapUv),S.push(y.roughnessMapUv),S.push(y.anisotropyMapUv),S.push(y.clearcoatMapUv),S.push(y.clearcoatNormalMapUv),S.push(y.clearcoatRoughnessMapUv),S.push(y.iridescenceMapUv),S.push(y.iridescenceThicknessMapUv),S.push(y.sheenColorMapUv),S.push(y.sheenRoughnessMapUv),S.push(y.specularMapUv),S.push(y.specularColorMapUv),S.push(y.specularIntensityMapUv),S.push(y.transmissionMapUv),S.push(y.thicknessMapUv),S.push(y.combine),S.push(y.fogExp2),S.push(y.sizeAttenuation),S.push(y.morphTargetsCount),S.push(y.morphAttributeCount),S.push(y.numDirLights),S.push(y.numPointLights),S.push(y.numSpotLights),S.push(y.numSpotLightMaps),S.push(y.numHemiLights),S.push(y.numRectAreaLights),S.push(y.numDirLightShadows),S.push(y.numPointLightShadows),S.push(y.numSpotLightShadows),S.push(y.numSpotLightShadowsWithMaps),S.push(y.numLightProbes),S.push(y.shadowMapType),S.push(y.toneMapping),S.push(y.numClippingPlanes),S.push(y.numClipIntersection),S.push(y.depthPacking)}function x(S,y){o.disableAll(),y.supportsVertexTextures&&o.enable(0),y.instancing&&o.enable(1),y.instancingColor&&o.enable(2),y.instancingMorph&&o.enable(3),y.matcap&&o.enable(4),y.envMap&&o.enable(5),y.normalMapObjectSpace&&o.enable(6),y.normalMapTangentSpace&&o.enable(7),y.clearcoat&&o.enable(8),y.iridescence&&o.enable(9),y.alphaTest&&o.enable(10),y.vertexColors&&o.enable(11),y.vertexAlphas&&o.enable(12),y.vertexUv1s&&o.enable(13),y.vertexUv2s&&o.enable(14),y.vertexUv3s&&o.enable(15),y.vertexTangents&&o.enable(16),y.anisotropy&&o.enable(17),y.alphaHash&&o.enable(18),y.batching&&o.enable(19),y.dispersion&&o.enable(20),y.batchingColor&&o.enable(21),y.gradientMap&&o.enable(22),S.push(o.mask),o.disableAll(),y.fog&&o.enable(0),y.useFog&&o.enable(1),y.flatShading&&o.enable(2),y.logarithmicDepthBuffer&&o.enable(3),y.reversedDepthBuffer&&o.enable(4),y.skinning&&o.enable(5),y.morphTargets&&o.enable(6),y.morphNormals&&o.enable(7),y.morphColors&&o.enable(8),y.premultipliedAlpha&&o.enable(9),y.shadowMapEnabled&&o.enable(10),y.doubleSided&&o.enable(11),y.flipSided&&o.enable(12),y.useDepthPacking&&o.enable(13),y.dithering&&o.enable(14),y.transmission&&o.enable(15),y.sheen&&o.enable(16),y.opaque&&o.enable(17),y.pointsUvs&&o.enable(18),y.decodeVideoTexture&&o.enable(19),y.decodeVideoTextureEmissive&&o.enable(20),y.alphaToCoverage&&o.enable(21),S.push(o.mask)}function v(S){const y=g[S.type];let R;if(y){const N=Bn[y];R=fd.clone(N.uniforms)}else R=S.uniforms;return R}function T(S,y){let R;for(let N=0,W=h.length;N<W;N++){const $=h[N];if($.cacheKey===y){R=$,++R.usedTimes;break}}return R===void 0&&(R=new _v(n,y,S,r),h.push(R)),R}function E(S){if(--S.usedTimes===0){const y=h.indexOf(S);h[y]=h[h.length-1],h.pop(),S.destroy()}}function P(S){c.remove(S)}function L(){c.dispose()}return{getParameters:m,getProgramCacheKey:p,getUniforms:v,acquireProgram:T,releaseProgram:E,releaseShaderCache:P,programs:h,dispose:L}}function bv(){let n=new WeakMap;function t(a){return n.has(a)}function e(a){let o=n.get(a);return o===void 0&&(o={},n.set(a,o)),o}function i(a){n.delete(a)}function s(a,o,c){n.get(a)[o]=c}function r(){n=new WeakMap}return{has:t,get:e,remove:i,update:s,dispose:r}}function wv(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.material.id!==t.material.id?n.material.id-t.material.id:n.z!==t.z?n.z-t.z:n.id-t.id}function tu(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.z!==t.z?t.z-n.z:n.id-t.id}function eu(){const n=[];let t=0;const e=[],i=[],s=[];function r(){t=0,e.length=0,i.length=0,s.length=0}function a(u,f,d,g,_,m){let p=n[t];return p===void 0?(p={id:u.id,object:u,geometry:f,material:d,groupOrder:g,renderOrder:u.renderOrder,z:_,group:m},n[t]=p):(p.id=u.id,p.object=u,p.geometry=f,p.material=d,p.groupOrder=g,p.renderOrder=u.renderOrder,p.z=_,p.group=m),t++,p}function o(u,f,d,g,_,m){const p=a(u,f,d,g,_,m);d.transmission>0?i.push(p):d.transparent===!0?s.push(p):e.push(p)}function c(u,f,d,g,_,m){const p=a(u,f,d,g,_,m);d.transmission>0?i.unshift(p):d.transparent===!0?s.unshift(p):e.unshift(p)}function l(u,f){e.length>1&&e.sort(u||wv),i.length>1&&i.sort(f||tu),s.length>1&&s.sort(f||tu)}function h(){for(let u=t,f=n.length;u<f;u++){const d=n[u];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:e,transmissive:i,transparent:s,init:r,push:o,unshift:c,finish:h,sort:l}}function Ev(){let n=new WeakMap;function t(i,s){const r=n.get(i);let a;return r===void 0?(a=new eu,n.set(i,[a])):s>=r.length?(a=new eu,r.push(a)):a=r[s],a}function e(){n=new WeakMap}return{get:t,dispose:e}}function Tv(){const n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new C,color:new Zt};break;case"SpotLight":e={position:new C,direction:new C,color:new Zt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new C,color:new Zt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new C,skyColor:new Zt,groundColor:new Zt};break;case"RectAreaLight":e={color:new Zt,position:new C,halfWidth:new C,halfHeight:new C};break}return n[t.id]=e,e}}}function Av(){const n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new mt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new mt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new mt,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[t.id]=e,e}}}let Rv=0;function Cv(n,t){return(t.castShadow?2:0)-(n.castShadow?2:0)+(t.map?1:0)-(n.map?1:0)}function Pv(n){const t=new Tv,e=Av(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)i.probe.push(new C);const s=new C,r=new ye,a=new ye;function o(l){let h=0,u=0,f=0;for(let S=0;S<9;S++)i.probe[S].set(0,0,0);let d=0,g=0,_=0,m=0,p=0,b=0,x=0,v=0,T=0,E=0,P=0;l.sort(Cv);for(let S=0,y=l.length;S<y;S++){const R=l[S],N=R.color,W=R.intensity,$=R.distance,K=R.shadow&&R.shadow.map?R.shadow.map.texture:null;if(R.isAmbientLight)h+=N.r*W,u+=N.g*W,f+=N.b*W;else if(R.isLightProbe){for(let tt=0;tt<9;tt++)i.probe[tt].addScaledVector(R.sh.coefficients[tt],W);P++}else if(R.isDirectionalLight){const tt=t.get(R);if(tt.color.copy(R.color).multiplyScalar(R.intensity),R.castShadow){const it=R.shadow,z=e.get(R);z.shadowIntensity=it.intensity,z.shadowBias=it.bias,z.shadowNormalBias=it.normalBias,z.shadowRadius=it.radius,z.shadowMapSize=it.mapSize,i.directionalShadow[d]=z,i.directionalShadowMap[d]=K,i.directionalShadowMatrix[d]=R.shadow.matrix,b++}i.directional[d]=tt,d++}else if(R.isSpotLight){const tt=t.get(R);tt.position.setFromMatrixPosition(R.matrixWorld),tt.color.copy(N).multiplyScalar(W),tt.distance=$,tt.coneCos=Math.cos(R.angle),tt.penumbraCos=Math.cos(R.angle*(1-R.penumbra)),tt.decay=R.decay,i.spot[_]=tt;const it=R.shadow;if(R.map&&(i.spotLightMap[T]=R.map,T++,it.updateMatrices(R),R.castShadow&&E++),i.spotLightMatrix[_]=it.matrix,R.castShadow){const z=e.get(R);z.shadowIntensity=it.intensity,z.shadowBias=it.bias,z.shadowNormalBias=it.normalBias,z.shadowRadius=it.radius,z.shadowMapSize=it.mapSize,i.spotShadow[_]=z,i.spotShadowMap[_]=K,v++}_++}else if(R.isRectAreaLight){const tt=t.get(R);tt.color.copy(N).multiplyScalar(W),tt.halfWidth.set(R.width*.5,0,0),tt.halfHeight.set(0,R.height*.5,0),i.rectArea[m]=tt,m++}else if(R.isPointLight){const tt=t.get(R);if(tt.color.copy(R.color).multiplyScalar(R.intensity),tt.distance=R.distance,tt.decay=R.decay,R.castShadow){const it=R.shadow,z=e.get(R);z.shadowIntensity=it.intensity,z.shadowBias=it.bias,z.shadowNormalBias=it.normalBias,z.shadowRadius=it.radius,z.shadowMapSize=it.mapSize,z.shadowCameraNear=it.camera.near,z.shadowCameraFar=it.camera.far,i.pointShadow[g]=z,i.pointShadowMap[g]=K,i.pointShadowMatrix[g]=R.shadow.matrix,x++}i.point[g]=tt,g++}else if(R.isHemisphereLight){const tt=t.get(R);tt.skyColor.copy(R.color).multiplyScalar(W),tt.groundColor.copy(R.groundColor).multiplyScalar(W),i.hemi[p]=tt,p++}}m>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=Rt.LTC_FLOAT_1,i.rectAreaLTC2=Rt.LTC_FLOAT_2):(i.rectAreaLTC1=Rt.LTC_HALF_1,i.rectAreaLTC2=Rt.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=u,i.ambient[2]=f;const L=i.hash;(L.directionalLength!==d||L.pointLength!==g||L.spotLength!==_||L.rectAreaLength!==m||L.hemiLength!==p||L.numDirectionalShadows!==b||L.numPointShadows!==x||L.numSpotShadows!==v||L.numSpotMaps!==T||L.numLightProbes!==P)&&(i.directional.length=d,i.spot.length=_,i.rectArea.length=m,i.point.length=g,i.hemi.length=p,i.directionalShadow.length=b,i.directionalShadowMap.length=b,i.pointShadow.length=x,i.pointShadowMap.length=x,i.spotShadow.length=v,i.spotShadowMap.length=v,i.directionalShadowMatrix.length=b,i.pointShadowMatrix.length=x,i.spotLightMatrix.length=v+T-E,i.spotLightMap.length=T,i.numSpotLightShadowsWithMaps=E,i.numLightProbes=P,L.directionalLength=d,L.pointLength=g,L.spotLength=_,L.rectAreaLength=m,L.hemiLength=p,L.numDirectionalShadows=b,L.numPointShadows=x,L.numSpotShadows=v,L.numSpotMaps=T,L.numLightProbes=P,i.version=Rv++)}function c(l,h){let u=0,f=0,d=0,g=0,_=0;const m=h.matrixWorldInverse;for(let p=0,b=l.length;p<b;p++){const x=l[p];if(x.isDirectionalLight){const v=i.directional[u];v.direction.setFromMatrixPosition(x.matrixWorld),s.setFromMatrixPosition(x.target.matrixWorld),v.direction.sub(s),v.direction.transformDirection(m),u++}else if(x.isSpotLight){const v=i.spot[d];v.position.setFromMatrixPosition(x.matrixWorld),v.position.applyMatrix4(m),v.direction.setFromMatrixPosition(x.matrixWorld),s.setFromMatrixPosition(x.target.matrixWorld),v.direction.sub(s),v.direction.transformDirection(m),d++}else if(x.isRectAreaLight){const v=i.rectArea[g];v.position.setFromMatrixPosition(x.matrixWorld),v.position.applyMatrix4(m),a.identity(),r.copy(x.matrixWorld),r.premultiply(m),a.extractRotation(r),v.halfWidth.set(x.width*.5,0,0),v.halfHeight.set(0,x.height*.5,0),v.halfWidth.applyMatrix4(a),v.halfHeight.applyMatrix4(a),g++}else if(x.isPointLight){const v=i.point[f];v.position.setFromMatrixPosition(x.matrixWorld),v.position.applyMatrix4(m),f++}else if(x.isHemisphereLight){const v=i.hemi[_];v.direction.setFromMatrixPosition(x.matrixWorld),v.direction.transformDirection(m),_++}}}return{setup:o,setupView:c,state:i}}function nu(n){const t=new Pv(n),e=[],i=[];function s(h){l.camera=h,e.length=0,i.length=0}function r(h){e.push(h)}function a(h){i.push(h)}function o(){t.setup(e)}function c(h){t.setupView(e,h)}const l={lightsArray:e,shadowsArray:i,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:l,setupLights:o,setupLightsView:c,pushLight:r,pushShadow:a}}function Lv(n){let t=new WeakMap;function e(s,r=0){const a=t.get(s);let o;return a===void 0?(o=new nu(n),t.set(s,[o])):r>=a.length?(o=new nu(n),a.push(o)):o=a[r],o}function i(){t=new WeakMap}return{get:e,dispose:i}}const Dv=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Iv=`uniform sampler2D shadow_pass;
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
}`;function Uv(n,t,e){let i=new Rc;const s=new mt,r=new mt,a=new Ee,o=new sp({depthPacking:yf}),c=new rp,l={},h=e.maxTextureSize,u={[ai]:nn,[nn]:ai,[Ge]:Ge},f=new On({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new mt},radius:{value:4}},vertexShader:Dv,fragmentShader:Iv}),d=f.clone();d.defines.HORIZONTAL_PASS=1;const g=new We;g.setAttribute("position",new hn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const _=new q(g,f),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Su;let p=this.type;this.render=function(E,P,L){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||E.length===0)return;const S=n.getRenderTarget(),y=n.getActiveCubeFace(),R=n.getActiveMipmapLevel(),N=n.state;N.setBlending(gi),N.buffers.depth.getReversed()===!0?N.buffers.color.setClear(0,0,0,0):N.buffers.color.setClear(1,1,1,1),N.buffers.depth.setTest(!0),N.setScissorTest(!1);const W=p!==ti&&this.type===ti,$=p===ti&&this.type!==ti;for(let K=0,tt=E.length;K<tt;K++){const it=E[K],z=it.shadow;if(z===void 0){console.warn("THREE.WebGLShadowMap:",it,"has no shadow.");continue}if(z.autoUpdate===!1&&z.needsUpdate===!1)continue;s.copy(z.mapSize);const lt=z.getFrameExtents();if(s.multiply(lt),r.copy(z.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/lt.x),s.x=r.x*lt.x,z.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/lt.y),s.y=r.y*lt.y,z.mapSize.y=r.y)),z.map===null||W===!0||$===!0){const ft=this.type!==ti?{minFilter:un,magFilter:un}:{};z.map!==null&&z.map.dispose(),z.map=new Vi(s.x,s.y,ft),z.map.texture.name=it.name+".shadowMap",z.camera.updateProjectionMatrix()}n.setRenderTarget(z.map),n.clear();const _t=z.getViewportCount();for(let ft=0;ft<_t;ft++){const It=z.getViewport(ft);a.set(r.x*It.x,r.y*It.y,r.x*It.z,r.y*It.w),N.viewport(a),z.updateMatrices(it,ft),i=z.getFrustum(),v(P,L,z.camera,it,this.type)}z.isPointLightShadow!==!0&&this.type===ti&&b(z,L),z.needsUpdate=!1}p=this.type,m.needsUpdate=!1,n.setRenderTarget(S,y,R)};function b(E,P){const L=t.update(_);f.defines.VSM_SAMPLES!==E.blurSamples&&(f.defines.VSM_SAMPLES=E.blurSamples,d.defines.VSM_SAMPLES=E.blurSamples,f.needsUpdate=!0,d.needsUpdate=!0),E.mapPass===null&&(E.mapPass=new Vi(s.x,s.y)),f.uniforms.shadow_pass.value=E.map.texture,f.uniforms.resolution.value=E.mapSize,f.uniforms.radius.value=E.radius,n.setRenderTarget(E.mapPass),n.clear(),n.renderBufferDirect(P,null,L,f,_,null),d.uniforms.shadow_pass.value=E.mapPass.texture,d.uniforms.resolution.value=E.mapSize,d.uniforms.radius.value=E.radius,n.setRenderTarget(E.map),n.clear(),n.renderBufferDirect(P,null,L,d,_,null)}function x(E,P,L,S){let y=null;const R=L.isPointLight===!0?E.customDistanceMaterial:E.customDepthMaterial;if(R!==void 0)y=R;else if(y=L.isPointLight===!0?c:o,n.localClippingEnabled&&P.clipShadows===!0&&Array.isArray(P.clippingPlanes)&&P.clippingPlanes.length!==0||P.displacementMap&&P.displacementScale!==0||P.alphaMap&&P.alphaTest>0||P.map&&P.alphaTest>0||P.alphaToCoverage===!0){const N=y.uuid,W=P.uuid;let $=l[N];$===void 0&&($={},l[N]=$);let K=$[W];K===void 0&&(K=y.clone(),$[W]=K,P.addEventListener("dispose",T)),y=K}if(y.visible=P.visible,y.wireframe=P.wireframe,S===ti?y.side=P.shadowSide!==null?P.shadowSide:P.side:y.side=P.shadowSide!==null?P.shadowSide:u[P.side],y.alphaMap=P.alphaMap,y.alphaTest=P.alphaToCoverage===!0?.5:P.alphaTest,y.map=P.map,y.clipShadows=P.clipShadows,y.clippingPlanes=P.clippingPlanes,y.clipIntersection=P.clipIntersection,y.displacementMap=P.displacementMap,y.displacementScale=P.displacementScale,y.displacementBias=P.displacementBias,y.wireframeLinewidth=P.wireframeLinewidth,y.linewidth=P.linewidth,L.isPointLight===!0&&y.isMeshDistanceMaterial===!0){const N=n.properties.get(y);N.light=L}return y}function v(E,P,L,S,y){if(E.visible===!1)return;if(E.layers.test(P.layers)&&(E.isMesh||E.isLine||E.isPoints)&&(E.castShadow||E.receiveShadow&&y===ti)&&(!E.frustumCulled||i.intersectsObject(E))){E.modelViewMatrix.multiplyMatrices(L.matrixWorldInverse,E.matrixWorld);const W=t.update(E),$=E.material;if(Array.isArray($)){const K=W.groups;for(let tt=0,it=K.length;tt<it;tt++){const z=K[tt],lt=$[z.materialIndex];if(lt&&lt.visible){const _t=x(E,lt,S,y);E.onBeforeShadow(n,E,P,L,W,_t,z),n.renderBufferDirect(L,null,W,_t,E,z),E.onAfterShadow(n,E,P,L,W,_t,z)}}}else if($.visible){const K=x(E,$,S,y);E.onBeforeShadow(n,E,P,L,W,K,null),n.renderBufferDirect(L,null,W,K,E,null),E.onAfterShadow(n,E,P,L,W,K,null)}}const N=E.children;for(let W=0,$=N.length;W<$;W++)v(N[W],P,L,S,y)}function T(E){E.target.removeEventListener("dispose",T);for(const L in l){const S=l[L],y=E.target.uuid;y in S&&(S[y].dispose(),delete S[y])}}}const Nv={[bo]:wo,[Eo]:Ro,[To]:Co,[ys]:Ao,[wo]:bo,[Ro]:Eo,[Co]:To,[Ao]:ys};function Fv(n,t){function e(){let O=!1;const B=new Ee;let I=null;const k=new Ee(0,0,0,0);return{setMask:function(F){I!==F&&!O&&(n.colorMask(F,F,F,F),I=F)},setLocked:function(F){O=F},setClear:function(F,U,j,ct,yt){yt===!0&&(F*=ct,U*=ct,j*=ct),B.set(F,U,j,ct),k.equals(B)===!1&&(n.clearColor(F,U,j,ct),k.copy(B))},reset:function(){O=!1,I=null,k.set(-1,0,0,0)}}}function i(){let O=!1,B=!1,I=null,k=null,F=null;return{setReversed:function(U){if(B!==U){const j=t.get("EXT_clip_control");U?j.clipControlEXT(j.LOWER_LEFT_EXT,j.ZERO_TO_ONE_EXT):j.clipControlEXT(j.LOWER_LEFT_EXT,j.NEGATIVE_ONE_TO_ONE_EXT),B=U;const ct=F;F=null,this.setClear(ct)}},getReversed:function(){return B},setTest:function(U){U?st(n.DEPTH_TEST):wt(n.DEPTH_TEST)},setMask:function(U){I!==U&&!O&&(n.depthMask(U),I=U)},setFunc:function(U){if(B&&(U=Nv[U]),k!==U){switch(U){case bo:n.depthFunc(n.NEVER);break;case wo:n.depthFunc(n.ALWAYS);break;case Eo:n.depthFunc(n.LESS);break;case ys:n.depthFunc(n.LEQUAL);break;case To:n.depthFunc(n.EQUAL);break;case Ao:n.depthFunc(n.GEQUAL);break;case Ro:n.depthFunc(n.GREATER);break;case Co:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}k=U}},setLocked:function(U){O=U},setClear:function(U){F!==U&&(B&&(U=1-U),n.clearDepth(U),F=U)},reset:function(){O=!1,I=null,k=null,F=null,B=!1}}}function s(){let O=!1,B=null,I=null,k=null,F=null,U=null,j=null,ct=null,yt=null;return{setTest:function(Lt){O||(Lt?st(n.STENCIL_TEST):wt(n.STENCIL_TEST))},setMask:function(Lt){B!==Lt&&!O&&(n.stencilMask(Lt),B=Lt)},setFunc:function(Lt,oe,fe){(I!==Lt||k!==oe||F!==fe)&&(n.stencilFunc(Lt,oe,fe),I=Lt,k=oe,F=fe)},setOp:function(Lt,oe,fe){(U!==Lt||j!==oe||ct!==fe)&&(n.stencilOp(Lt,oe,fe),U=Lt,j=oe,ct=fe)},setLocked:function(Lt){O=Lt},setClear:function(Lt){yt!==Lt&&(n.clearStencil(Lt),yt=Lt)},reset:function(){O=!1,B=null,I=null,k=null,F=null,U=null,j=null,ct=null,yt=null}}}const r=new e,a=new i,o=new s,c=new WeakMap,l=new WeakMap;let h={},u={},f=new WeakMap,d=[],g=null,_=!1,m=null,p=null,b=null,x=null,v=null,T=null,E=null,P=new Zt(0,0,0),L=0,S=!1,y=null,R=null,N=null,W=null,$=null;const K=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let tt=!1,it=0;const z=n.getParameter(n.VERSION);z.indexOf("WebGL")!==-1?(it=parseFloat(/^WebGL (\d)/.exec(z)[1]),tt=it>=1):z.indexOf("OpenGL ES")!==-1&&(it=parseFloat(/^OpenGL ES (\d)/.exec(z)[1]),tt=it>=2);let lt=null,_t={};const ft=n.getParameter(n.SCISSOR_BOX),It=n.getParameter(n.VIEWPORT),Bt=new Ee().fromArray(ft),le=new Ee().fromArray(It);function te(O,B,I,k){const F=new Uint8Array(4),U=n.createTexture();n.bindTexture(O,U),n.texParameteri(O,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(O,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let j=0;j<I;j++)O===n.TEXTURE_3D||O===n.TEXTURE_2D_ARRAY?n.texImage3D(B,0,n.RGBA,1,1,k,0,n.RGBA,n.UNSIGNED_BYTE,F):n.texImage2D(B+j,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,F);return U}const X={};X[n.TEXTURE_2D]=te(n.TEXTURE_2D,n.TEXTURE_2D,1),X[n.TEXTURE_CUBE_MAP]=te(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),X[n.TEXTURE_2D_ARRAY]=te(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),X[n.TEXTURE_3D]=te(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),st(n.DEPTH_TEST),a.setFunc(ys),rt(!1),nt(qc),st(n.CULL_FACE),ot(gi);function st(O){h[O]!==!0&&(n.enable(O),h[O]=!0)}function wt(O){h[O]!==!1&&(n.disable(O),h[O]=!1)}function gt(O,B){return u[O]!==B?(n.bindFramebuffer(O,B),u[O]=B,O===n.DRAW_FRAMEBUFFER&&(u[n.FRAMEBUFFER]=B),O===n.FRAMEBUFFER&&(u[n.DRAW_FRAMEBUFFER]=B),!0):!1}function St(O,B){let I=d,k=!1;if(O){I=f.get(B),I===void 0&&(I=[],f.set(B,I));const F=O.textures;if(I.length!==F.length||I[0]!==n.COLOR_ATTACHMENT0){for(let U=0,j=F.length;U<j;U++)I[U]=n.COLOR_ATTACHMENT0+U;I.length=F.length,k=!0}}else I[0]!==n.BACK&&(I[0]=n.BACK,k=!0);k&&n.drawBuffers(I)}function Ot(O){return g!==O?(n.useProgram(O),g=O,!0):!1}const ie={[Ii]:n.FUNC_ADD,[Yh]:n.FUNC_SUBTRACT,[Zh]:n.FUNC_REVERSE_SUBTRACT};ie[Kh]=n.MIN,ie[Jh]=n.MAX;const D={[$h]:n.ZERO,[jh]:n.ONE,[Qh]:n.SRC_COLOR,[yo]:n.SRC_ALPHA,[af]:n.SRC_ALPHA_SATURATE,[sf]:n.DST_COLOR,[ef]:n.DST_ALPHA,[tf]:n.ONE_MINUS_SRC_COLOR,[So]:n.ONE_MINUS_SRC_ALPHA,[rf]:n.ONE_MINUS_DST_COLOR,[nf]:n.ONE_MINUS_DST_ALPHA,[of]:n.CONSTANT_COLOR,[cf]:n.ONE_MINUS_CONSTANT_COLOR,[lf]:n.CONSTANT_ALPHA,[uf]:n.ONE_MINUS_CONSTANT_ALPHA};function ot(O,B,I,k,F,U,j,ct,yt,Lt){if(O===gi){_===!0&&(wt(n.BLEND),_=!1);return}if(_===!1&&(st(n.BLEND),_=!0),O!==qh){if(O!==m||Lt!==S){if((p!==Ii||v!==Ii)&&(n.blendEquation(n.FUNC_ADD),p=Ii,v=Ii),Lt)switch(O){case zi:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Fn:n.blendFunc(n.ONE,n.ONE);break;case Yc:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Zc:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",O);break}else switch(O){case zi:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Fn:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case Yc:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Zc:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",O);break}b=null,x=null,T=null,E=null,P.set(0,0,0),L=0,m=O,S=Lt}return}F=F||B,U=U||I,j=j||k,(B!==p||F!==v)&&(n.blendEquationSeparate(ie[B],ie[F]),p=B,v=F),(I!==b||k!==x||U!==T||j!==E)&&(n.blendFuncSeparate(D[I],D[k],D[U],D[j]),b=I,x=k,T=U,E=j),(ct.equals(P)===!1||yt!==L)&&(n.blendColor(ct.r,ct.g,ct.b,yt),P.copy(ct),L=yt),m=O,S=!1}function at(O,B){O.side===Ge?wt(n.CULL_FACE):st(n.CULL_FACE);let I=O.side===nn;B&&(I=!I),rt(I),O.blending===zi&&O.transparent===!1?ot(gi):ot(O.blending,O.blendEquation,O.blendSrc,O.blendDst,O.blendEquationAlpha,O.blendSrcAlpha,O.blendDstAlpha,O.blendColor,O.blendAlpha,O.premultipliedAlpha),a.setFunc(O.depthFunc),a.setTest(O.depthTest),a.setMask(O.depthWrite),r.setMask(O.colorWrite);const k=O.stencilWrite;o.setTest(k),k&&(o.setMask(O.stencilWriteMask),o.setFunc(O.stencilFunc,O.stencilRef,O.stencilFuncMask),o.setOp(O.stencilFail,O.stencilZFail,O.stencilZPass)),dt(O.polygonOffset,O.polygonOffsetFactor,O.polygonOffsetUnits),O.alphaToCoverage===!0?st(n.SAMPLE_ALPHA_TO_COVERAGE):wt(n.SAMPLE_ALPHA_TO_COVERAGE)}function rt(O){y!==O&&(O?n.frontFace(n.CW):n.frontFace(n.CCW),y=O)}function nt(O){O!==Wh?(st(n.CULL_FACE),O!==R&&(O===qc?n.cullFace(n.BACK):O===Xh?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):wt(n.CULL_FACE),R=O}function xt(O){O!==N&&(tt&&n.lineWidth(O),N=O)}function dt(O,B,I){O?(st(n.POLYGON_OFFSET_FILL),(W!==B||$!==I)&&(n.polygonOffset(B,I),W=B,$=I)):wt(n.POLYGON_OFFSET_FILL)}function bt(O){O?st(n.SCISSOR_TEST):wt(n.SCISSOR_TEST)}function Ht(O){O===void 0&&(O=n.TEXTURE0+K-1),lt!==O&&(n.activeTexture(O),lt=O)}function Kt(O,B,I){I===void 0&&(lt===null?I=n.TEXTURE0+K-1:I=lt);let k=_t[I];k===void 0&&(k={type:void 0,texture:void 0},_t[I]=k),(k.type!==O||k.texture!==B)&&(lt!==I&&(n.activeTexture(I),lt=I),n.bindTexture(O,B||X[O]),k.type=O,k.texture=B)}function A(){const O=_t[lt];O!==void 0&&O.type!==void 0&&(n.bindTexture(O.type,null),O.type=void 0,O.texture=void 0)}function M(){try{n.compressedTexImage2D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function G(){try{n.compressedTexImage3D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function Y(){try{n.texSubImage2D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function ut(){try{n.texSubImage3D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function Q(){try{n.compressedTexSubImage2D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function zt(){try{n.compressedTexSubImage3D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function pt(){try{n.texStorage2D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function Ct(){try{n.texStorage3D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function Ft(){try{n.texImage2D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function vt(){try{n.texImage3D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function Et(O){Bt.equals(O)===!1&&(n.scissor(O.x,O.y,O.z,O.w),Bt.copy(O))}function Xt(O){le.equals(O)===!1&&(n.viewport(O.x,O.y,O.z,O.w),le.copy(O))}function Ut(O,B){let I=l.get(B);I===void 0&&(I=new WeakMap,l.set(B,I));let k=I.get(O);k===void 0&&(k=n.getUniformBlockIndex(B,O.name),I.set(O,k))}function Tt(O,B){const k=l.get(B).get(O);c.get(B)!==k&&(n.uniformBlockBinding(B,k,O.__bindingPointIndex),c.set(B,k))}function Qt(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),a.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),h={},lt=null,_t={},u={},f=new WeakMap,d=[],g=null,_=!1,m=null,p=null,b=null,x=null,v=null,T=null,E=null,P=new Zt(0,0,0),L=0,S=!1,y=null,R=null,N=null,W=null,$=null,Bt.set(0,0,n.canvas.width,n.canvas.height),le.set(0,0,n.canvas.width,n.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:st,disable:wt,bindFramebuffer:gt,drawBuffers:St,useProgram:Ot,setBlending:ot,setMaterial:at,setFlipSided:rt,setCullFace:nt,setLineWidth:xt,setPolygonOffset:dt,setScissorTest:bt,activeTexture:Ht,bindTexture:Kt,unbindTexture:A,compressedTexImage2D:M,compressedTexImage3D:G,texImage2D:Ft,texImage3D:vt,updateUBOMapping:Ut,uniformBlockBinding:Tt,texStorage2D:pt,texStorage3D:Ct,texSubImage2D:Y,texSubImage3D:ut,compressedTexSubImage2D:Q,compressedTexSubImage3D:zt,scissor:Et,viewport:Xt,reset:Qt}}function Ov(n,t,e,i,s,r,a){const o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new mt,h=new WeakMap;let u;const f=new WeakMap;let d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(A,M){return d?new OffscreenCanvas(A,M):xa("canvas")}function _(A,M,G){let Y=1;const ut=Kt(A);if((ut.width>G||ut.height>G)&&(Y=G/Math.max(ut.width,ut.height)),Y<1)if(typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&A instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&A instanceof ImageBitmap||typeof VideoFrame<"u"&&A instanceof VideoFrame){const Q=Math.floor(Y*ut.width),zt=Math.floor(Y*ut.height);u===void 0&&(u=g(Q,zt));const pt=M?g(Q,zt):u;return pt.width=Q,pt.height=zt,pt.getContext("2d").drawImage(A,0,0,Q,zt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+ut.width+"x"+ut.height+") to ("+Q+"x"+zt+")."),pt}else return"data"in A&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+ut.width+"x"+ut.height+")."),A;return A}function m(A){return A.generateMipmaps}function p(A){n.generateMipmap(A)}function b(A){return A.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:A.isWebGL3DRenderTarget?n.TEXTURE_3D:A.isWebGLArrayRenderTarget||A.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function x(A,M,G,Y,ut=!1){if(A!==null){if(n[A]!==void 0)return n[A];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+A+"'")}let Q=M;if(M===n.RED&&(G===n.FLOAT&&(Q=n.R32F),G===n.HALF_FLOAT&&(Q=n.R16F),G===n.UNSIGNED_BYTE&&(Q=n.R8)),M===n.RED_INTEGER&&(G===n.UNSIGNED_BYTE&&(Q=n.R8UI),G===n.UNSIGNED_SHORT&&(Q=n.R16UI),G===n.UNSIGNED_INT&&(Q=n.R32UI),G===n.BYTE&&(Q=n.R8I),G===n.SHORT&&(Q=n.R16I),G===n.INT&&(Q=n.R32I)),M===n.RG&&(G===n.FLOAT&&(Q=n.RG32F),G===n.HALF_FLOAT&&(Q=n.RG16F),G===n.UNSIGNED_BYTE&&(Q=n.RG8)),M===n.RG_INTEGER&&(G===n.UNSIGNED_BYTE&&(Q=n.RG8UI),G===n.UNSIGNED_SHORT&&(Q=n.RG16UI),G===n.UNSIGNED_INT&&(Q=n.RG32UI),G===n.BYTE&&(Q=n.RG8I),G===n.SHORT&&(Q=n.RG16I),G===n.INT&&(Q=n.RG32I)),M===n.RGB_INTEGER&&(G===n.UNSIGNED_BYTE&&(Q=n.RGB8UI),G===n.UNSIGNED_SHORT&&(Q=n.RGB16UI),G===n.UNSIGNED_INT&&(Q=n.RGB32UI),G===n.BYTE&&(Q=n.RGB8I),G===n.SHORT&&(Q=n.RGB16I),G===n.INT&&(Q=n.RGB32I)),M===n.RGBA_INTEGER&&(G===n.UNSIGNED_BYTE&&(Q=n.RGBA8UI),G===n.UNSIGNED_SHORT&&(Q=n.RGBA16UI),G===n.UNSIGNED_INT&&(Q=n.RGBA32UI),G===n.BYTE&&(Q=n.RGBA8I),G===n.SHORT&&(Q=n.RGBA16I),G===n.INT&&(Q=n.RGBA32I)),M===n.RGB&&(G===n.UNSIGNED_INT_5_9_9_9_REV&&(Q=n.RGB9_E5),G===n.UNSIGNED_INT_10F_11F_11F_REV&&(Q=n.R11F_G11F_B10F)),M===n.RGBA){const zt=ut?va:xe.getTransfer(Y);G===n.FLOAT&&(Q=n.RGBA32F),G===n.HALF_FLOAT&&(Q=n.RGBA16F),G===n.UNSIGNED_BYTE&&(Q=zt===be?n.SRGB8_ALPHA8:n.RGBA8),G===n.UNSIGNED_SHORT_4_4_4_4&&(Q=n.RGBA4),G===n.UNSIGNED_SHORT_5_5_5_1&&(Q=n.RGB5_A1)}return(Q===n.R16F||Q===n.R32F||Q===n.RG16F||Q===n.RG32F||Q===n.RGBA16F||Q===n.RGBA32F)&&t.get("EXT_color_buffer_float"),Q}function v(A,M){let G;return A?M===null||M===ki||M===or?G=n.DEPTH24_STENCIL8:M===kn?G=n.DEPTH32F_STENCIL8:M===ar&&(G=n.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):M===null||M===ki||M===or?G=n.DEPTH_COMPONENT24:M===kn?G=n.DEPTH_COMPONENT32F:M===ar&&(G=n.DEPTH_COMPONENT16),G}function T(A,M){return m(A)===!0||A.isFramebufferTexture&&A.minFilter!==un&&A.minFilter!==Rn?Math.log2(Math.max(M.width,M.height))+1:A.mipmaps!==void 0&&A.mipmaps.length>0?A.mipmaps.length:A.isCompressedTexture&&Array.isArray(A.image)?M.mipmaps.length:1}function E(A){const M=A.target;M.removeEventListener("dispose",E),L(M),M.isVideoTexture&&h.delete(M)}function P(A){const M=A.target;M.removeEventListener("dispose",P),y(M)}function L(A){const M=i.get(A);if(M.__webglInit===void 0)return;const G=A.source,Y=f.get(G);if(Y){const ut=Y[M.__cacheKey];ut.usedTimes--,ut.usedTimes===0&&S(A),Object.keys(Y).length===0&&f.delete(G)}i.remove(A)}function S(A){const M=i.get(A);n.deleteTexture(M.__webglTexture);const G=A.source,Y=f.get(G);delete Y[M.__cacheKey],a.memory.textures--}function y(A){const M=i.get(A);if(A.depthTexture&&(A.depthTexture.dispose(),i.remove(A.depthTexture)),A.isWebGLCubeRenderTarget)for(let Y=0;Y<6;Y++){if(Array.isArray(M.__webglFramebuffer[Y]))for(let ut=0;ut<M.__webglFramebuffer[Y].length;ut++)n.deleteFramebuffer(M.__webglFramebuffer[Y][ut]);else n.deleteFramebuffer(M.__webglFramebuffer[Y]);M.__webglDepthbuffer&&n.deleteRenderbuffer(M.__webglDepthbuffer[Y])}else{if(Array.isArray(M.__webglFramebuffer))for(let Y=0;Y<M.__webglFramebuffer.length;Y++)n.deleteFramebuffer(M.__webglFramebuffer[Y]);else n.deleteFramebuffer(M.__webglFramebuffer);if(M.__webglDepthbuffer&&n.deleteRenderbuffer(M.__webglDepthbuffer),M.__webglMultisampledFramebuffer&&n.deleteFramebuffer(M.__webglMultisampledFramebuffer),M.__webglColorRenderbuffer)for(let Y=0;Y<M.__webglColorRenderbuffer.length;Y++)M.__webglColorRenderbuffer[Y]&&n.deleteRenderbuffer(M.__webglColorRenderbuffer[Y]);M.__webglDepthRenderbuffer&&n.deleteRenderbuffer(M.__webglDepthRenderbuffer)}const G=A.textures;for(let Y=0,ut=G.length;Y<ut;Y++){const Q=i.get(G[Y]);Q.__webglTexture&&(n.deleteTexture(Q.__webglTexture),a.memory.textures--),i.remove(G[Y])}i.remove(A)}let R=0;function N(){R=0}function W(){const A=R;return A>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+A+" texture units while this GPU supports only "+s.maxTextures),R+=1,A}function $(A){const M=[];return M.push(A.wrapS),M.push(A.wrapT),M.push(A.wrapR||0),M.push(A.magFilter),M.push(A.minFilter),M.push(A.anisotropy),M.push(A.internalFormat),M.push(A.format),M.push(A.type),M.push(A.generateMipmaps),M.push(A.premultiplyAlpha),M.push(A.flipY),M.push(A.unpackAlignment),M.push(A.colorSpace),M.join()}function K(A,M){const G=i.get(A);if(A.isVideoTexture&&bt(A),A.isRenderTargetTexture===!1&&A.isExternalTexture!==!0&&A.version>0&&G.__version!==A.version){const Y=A.image;if(Y===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(Y.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{X(G,A,M);return}}else A.isExternalTexture&&(G.__webglTexture=A.sourceTexture?A.sourceTexture:null);e.bindTexture(n.TEXTURE_2D,G.__webglTexture,n.TEXTURE0+M)}function tt(A,M){const G=i.get(A);if(A.isRenderTargetTexture===!1&&A.version>0&&G.__version!==A.version){X(G,A,M);return}e.bindTexture(n.TEXTURE_2D_ARRAY,G.__webglTexture,n.TEXTURE0+M)}function it(A,M){const G=i.get(A);if(A.isRenderTargetTexture===!1&&A.version>0&&G.__version!==A.version){X(G,A,M);return}e.bindTexture(n.TEXTURE_3D,G.__webglTexture,n.TEXTURE0+M)}function z(A,M){const G=i.get(A);if(A.version>0&&G.__version!==A.version){st(G,A,M);return}e.bindTexture(n.TEXTURE_CUBE_MAP,G.__webglTexture,n.TEXTURE0+M)}const lt={[rr]:n.REPEAT,[Ni]:n.CLAMP_TO_EDGE,[Do]:n.MIRRORED_REPEAT},_t={[un]:n.NEAREST,[xf]:n.NEAREST_MIPMAP_NEAREST,[Ar]:n.NEAREST_MIPMAP_LINEAR,[Rn]:n.LINEAR,[Fa]:n.LINEAR_MIPMAP_NEAREST,[Fi]:n.LINEAR_MIPMAP_LINEAR},ft={[bf]:n.NEVER,[Cf]:n.ALWAYS,[wf]:n.LESS,[Nu]:n.LEQUAL,[Ef]:n.EQUAL,[Rf]:n.GEQUAL,[Tf]:n.GREATER,[Af]:n.NOTEQUAL};function It(A,M){if(M.type===kn&&t.has("OES_texture_float_linear")===!1&&(M.magFilter===Rn||M.magFilter===Fa||M.magFilter===Ar||M.magFilter===Fi||M.minFilter===Rn||M.minFilter===Fa||M.minFilter===Ar||M.minFilter===Fi)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(A,n.TEXTURE_WRAP_S,lt[M.wrapS]),n.texParameteri(A,n.TEXTURE_WRAP_T,lt[M.wrapT]),(A===n.TEXTURE_3D||A===n.TEXTURE_2D_ARRAY)&&n.texParameteri(A,n.TEXTURE_WRAP_R,lt[M.wrapR]),n.texParameteri(A,n.TEXTURE_MAG_FILTER,_t[M.magFilter]),n.texParameteri(A,n.TEXTURE_MIN_FILTER,_t[M.minFilter]),M.compareFunction&&(n.texParameteri(A,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(A,n.TEXTURE_COMPARE_FUNC,ft[M.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(M.magFilter===un||M.minFilter!==Ar&&M.minFilter!==Fi||M.type===kn&&t.has("OES_texture_float_linear")===!1)return;if(M.anisotropy>1||i.get(M).__currentAnisotropy){const G=t.get("EXT_texture_filter_anisotropic");n.texParameterf(A,G.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(M.anisotropy,s.getMaxAnisotropy())),i.get(M).__currentAnisotropy=M.anisotropy}}}function Bt(A,M){let G=!1;A.__webglInit===void 0&&(A.__webglInit=!0,M.addEventListener("dispose",E));const Y=M.source;let ut=f.get(Y);ut===void 0&&(ut={},f.set(Y,ut));const Q=$(M);if(Q!==A.__cacheKey){ut[Q]===void 0&&(ut[Q]={texture:n.createTexture(),usedTimes:0},a.memory.textures++,G=!0),ut[Q].usedTimes++;const zt=ut[A.__cacheKey];zt!==void 0&&(ut[A.__cacheKey].usedTimes--,zt.usedTimes===0&&S(M)),A.__cacheKey=Q,A.__webglTexture=ut[Q].texture}return G}function le(A,M,G){return Math.floor(Math.floor(A/G)/M)}function te(A,M,G,Y){const Q=A.updateRanges;if(Q.length===0)e.texSubImage2D(n.TEXTURE_2D,0,0,0,M.width,M.height,G,Y,M.data);else{Q.sort((vt,Et)=>vt.start-Et.start);let zt=0;for(let vt=1;vt<Q.length;vt++){const Et=Q[zt],Xt=Q[vt],Ut=Et.start+Et.count,Tt=le(Xt.start,M.width,4),Qt=le(Et.start,M.width,4);Xt.start<=Ut+1&&Tt===Qt&&le(Xt.start+Xt.count-1,M.width,4)===Tt?Et.count=Math.max(Et.count,Xt.start+Xt.count-Et.start):(++zt,Q[zt]=Xt)}Q.length=zt+1;const pt=n.getParameter(n.UNPACK_ROW_LENGTH),Ct=n.getParameter(n.UNPACK_SKIP_PIXELS),Ft=n.getParameter(n.UNPACK_SKIP_ROWS);n.pixelStorei(n.UNPACK_ROW_LENGTH,M.width);for(let vt=0,Et=Q.length;vt<Et;vt++){const Xt=Q[vt],Ut=Math.floor(Xt.start/4),Tt=Math.ceil(Xt.count/4),Qt=Ut%M.width,O=Math.floor(Ut/M.width),B=Tt,I=1;n.pixelStorei(n.UNPACK_SKIP_PIXELS,Qt),n.pixelStorei(n.UNPACK_SKIP_ROWS,O),e.texSubImage2D(n.TEXTURE_2D,0,Qt,O,B,I,G,Y,M.data)}A.clearUpdateRanges(),n.pixelStorei(n.UNPACK_ROW_LENGTH,pt),n.pixelStorei(n.UNPACK_SKIP_PIXELS,Ct),n.pixelStorei(n.UNPACK_SKIP_ROWS,Ft)}}function X(A,M,G){let Y=n.TEXTURE_2D;(M.isDataArrayTexture||M.isCompressedArrayTexture)&&(Y=n.TEXTURE_2D_ARRAY),M.isData3DTexture&&(Y=n.TEXTURE_3D);const ut=Bt(A,M),Q=M.source;e.bindTexture(Y,A.__webglTexture,n.TEXTURE0+G);const zt=i.get(Q);if(Q.version!==zt.__version||ut===!0){e.activeTexture(n.TEXTURE0+G);const pt=xe.getPrimaries(xe.workingColorSpace),Ct=M.colorSpace===pi?null:xe.getPrimaries(M.colorSpace),Ft=M.colorSpace===pi||pt===Ct?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,M.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,M.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ft);let vt=_(M.image,!1,s.maxTextureSize);vt=Ht(M,vt);const Et=r.convert(M.format,M.colorSpace),Xt=r.convert(M.type);let Ut=x(M.internalFormat,Et,Xt,M.colorSpace,M.isVideoTexture);It(Y,M);let Tt;const Qt=M.mipmaps,O=M.isVideoTexture!==!0,B=zt.__version===void 0||ut===!0,I=Q.dataReady,k=T(M,vt);if(M.isDepthTexture)Ut=v(M.format===lr,M.type),B&&(O?e.texStorage2D(n.TEXTURE_2D,1,Ut,vt.width,vt.height):e.texImage2D(n.TEXTURE_2D,0,Ut,vt.width,vt.height,0,Et,Xt,null));else if(M.isDataTexture)if(Qt.length>0){O&&B&&e.texStorage2D(n.TEXTURE_2D,k,Ut,Qt[0].width,Qt[0].height);for(let F=0,U=Qt.length;F<U;F++)Tt=Qt[F],O?I&&e.texSubImage2D(n.TEXTURE_2D,F,0,0,Tt.width,Tt.height,Et,Xt,Tt.data):e.texImage2D(n.TEXTURE_2D,F,Ut,Tt.width,Tt.height,0,Et,Xt,Tt.data);M.generateMipmaps=!1}else O?(B&&e.texStorage2D(n.TEXTURE_2D,k,Ut,vt.width,vt.height),I&&te(M,vt,Et,Xt)):e.texImage2D(n.TEXTURE_2D,0,Ut,vt.width,vt.height,0,Et,Xt,vt.data);else if(M.isCompressedTexture)if(M.isCompressedArrayTexture){O&&B&&e.texStorage3D(n.TEXTURE_2D_ARRAY,k,Ut,Qt[0].width,Qt[0].height,vt.depth);for(let F=0,U=Qt.length;F<U;F++)if(Tt=Qt[F],M.format!==Cn)if(Et!==null)if(O){if(I)if(M.layerUpdates.size>0){const j=Dl(Tt.width,Tt.height,M.format,M.type);for(const ct of M.layerUpdates){const yt=Tt.data.subarray(ct*j/Tt.data.BYTES_PER_ELEMENT,(ct+1)*j/Tt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,F,0,0,ct,Tt.width,Tt.height,1,Et,yt)}M.clearLayerUpdates()}else e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,F,0,0,0,Tt.width,Tt.height,vt.depth,Et,Tt.data)}else e.compressedTexImage3D(n.TEXTURE_2D_ARRAY,F,Ut,Tt.width,Tt.height,vt.depth,0,Tt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else O?I&&e.texSubImage3D(n.TEXTURE_2D_ARRAY,F,0,0,0,Tt.width,Tt.height,vt.depth,Et,Xt,Tt.data):e.texImage3D(n.TEXTURE_2D_ARRAY,F,Ut,Tt.width,Tt.height,vt.depth,0,Et,Xt,Tt.data)}else{O&&B&&e.texStorage2D(n.TEXTURE_2D,k,Ut,Qt[0].width,Qt[0].height);for(let F=0,U=Qt.length;F<U;F++)Tt=Qt[F],M.format!==Cn?Et!==null?O?I&&e.compressedTexSubImage2D(n.TEXTURE_2D,F,0,0,Tt.width,Tt.height,Et,Tt.data):e.compressedTexImage2D(n.TEXTURE_2D,F,Ut,Tt.width,Tt.height,0,Tt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):O?I&&e.texSubImage2D(n.TEXTURE_2D,F,0,0,Tt.width,Tt.height,Et,Xt,Tt.data):e.texImage2D(n.TEXTURE_2D,F,Ut,Tt.width,Tt.height,0,Et,Xt,Tt.data)}else if(M.isDataArrayTexture)if(O){if(B&&e.texStorage3D(n.TEXTURE_2D_ARRAY,k,Ut,vt.width,vt.height,vt.depth),I)if(M.layerUpdates.size>0){const F=Dl(vt.width,vt.height,M.format,M.type);for(const U of M.layerUpdates){const j=vt.data.subarray(U*F/vt.data.BYTES_PER_ELEMENT,(U+1)*F/vt.data.BYTES_PER_ELEMENT);e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,U,vt.width,vt.height,1,Et,Xt,j)}M.clearLayerUpdates()}else e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,vt.width,vt.height,vt.depth,Et,Xt,vt.data)}else e.texImage3D(n.TEXTURE_2D_ARRAY,0,Ut,vt.width,vt.height,vt.depth,0,Et,Xt,vt.data);else if(M.isData3DTexture)O?(B&&e.texStorage3D(n.TEXTURE_3D,k,Ut,vt.width,vt.height,vt.depth),I&&e.texSubImage3D(n.TEXTURE_3D,0,0,0,0,vt.width,vt.height,vt.depth,Et,Xt,vt.data)):e.texImage3D(n.TEXTURE_3D,0,Ut,vt.width,vt.height,vt.depth,0,Et,Xt,vt.data);else if(M.isFramebufferTexture){if(B)if(O)e.texStorage2D(n.TEXTURE_2D,k,Ut,vt.width,vt.height);else{let F=vt.width,U=vt.height;for(let j=0;j<k;j++)e.texImage2D(n.TEXTURE_2D,j,Ut,F,U,0,Et,Xt,null),F>>=1,U>>=1}}else if(Qt.length>0){if(O&&B){const F=Kt(Qt[0]);e.texStorage2D(n.TEXTURE_2D,k,Ut,F.width,F.height)}for(let F=0,U=Qt.length;F<U;F++)Tt=Qt[F],O?I&&e.texSubImage2D(n.TEXTURE_2D,F,0,0,Et,Xt,Tt):e.texImage2D(n.TEXTURE_2D,F,Ut,Et,Xt,Tt);M.generateMipmaps=!1}else if(O){if(B){const F=Kt(vt);e.texStorage2D(n.TEXTURE_2D,k,Ut,F.width,F.height)}I&&e.texSubImage2D(n.TEXTURE_2D,0,0,0,Et,Xt,vt)}else e.texImage2D(n.TEXTURE_2D,0,Ut,Et,Xt,vt);m(M)&&p(Y),zt.__version=Q.version,M.onUpdate&&M.onUpdate(M)}A.__version=M.version}function st(A,M,G){if(M.image.length!==6)return;const Y=Bt(A,M),ut=M.source;e.bindTexture(n.TEXTURE_CUBE_MAP,A.__webglTexture,n.TEXTURE0+G);const Q=i.get(ut);if(ut.version!==Q.__version||Y===!0){e.activeTexture(n.TEXTURE0+G);const zt=xe.getPrimaries(xe.workingColorSpace),pt=M.colorSpace===pi?null:xe.getPrimaries(M.colorSpace),Ct=M.colorSpace===pi||zt===pt?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,M.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,M.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ct);const Ft=M.isCompressedTexture||M.image[0].isCompressedTexture,vt=M.image[0]&&M.image[0].isDataTexture,Et=[];for(let U=0;U<6;U++)!Ft&&!vt?Et[U]=_(M.image[U],!0,s.maxCubemapSize):Et[U]=vt?M.image[U].image:M.image[U],Et[U]=Ht(M,Et[U]);const Xt=Et[0],Ut=r.convert(M.format,M.colorSpace),Tt=r.convert(M.type),Qt=x(M.internalFormat,Ut,Tt,M.colorSpace),O=M.isVideoTexture!==!0,B=Q.__version===void 0||Y===!0,I=ut.dataReady;let k=T(M,Xt);It(n.TEXTURE_CUBE_MAP,M);let F;if(Ft){O&&B&&e.texStorage2D(n.TEXTURE_CUBE_MAP,k,Qt,Xt.width,Xt.height);for(let U=0;U<6;U++){F=Et[U].mipmaps;for(let j=0;j<F.length;j++){const ct=F[j];M.format!==Cn?Ut!==null?O?I&&e.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+U,j,0,0,ct.width,ct.height,Ut,ct.data):e.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+U,j,Qt,ct.width,ct.height,0,ct.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):O?I&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+U,j,0,0,ct.width,ct.height,Ut,Tt,ct.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+U,j,Qt,ct.width,ct.height,0,Ut,Tt,ct.data)}}}else{if(F=M.mipmaps,O&&B){F.length>0&&k++;const U=Kt(Et[0]);e.texStorage2D(n.TEXTURE_CUBE_MAP,k,Qt,U.width,U.height)}for(let U=0;U<6;U++)if(vt){O?I&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+U,0,0,0,Et[U].width,Et[U].height,Ut,Tt,Et[U].data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+U,0,Qt,Et[U].width,Et[U].height,0,Ut,Tt,Et[U].data);for(let j=0;j<F.length;j++){const yt=F[j].image[U].image;O?I&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+U,j+1,0,0,yt.width,yt.height,Ut,Tt,yt.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+U,j+1,Qt,yt.width,yt.height,0,Ut,Tt,yt.data)}}else{O?I&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+U,0,0,0,Ut,Tt,Et[U]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+U,0,Qt,Ut,Tt,Et[U]);for(let j=0;j<F.length;j++){const ct=F[j];O?I&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+U,j+1,0,0,Ut,Tt,ct.image[U]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+U,j+1,Qt,Ut,Tt,ct.image[U])}}}m(M)&&p(n.TEXTURE_CUBE_MAP),Q.__version=ut.version,M.onUpdate&&M.onUpdate(M)}A.__version=M.version}function wt(A,M,G,Y,ut,Q){const zt=r.convert(G.format,G.colorSpace),pt=r.convert(G.type),Ct=x(G.internalFormat,zt,pt,G.colorSpace),Ft=i.get(M),vt=i.get(G);if(vt.__renderTarget=M,!Ft.__hasExternalTextures){const Et=Math.max(1,M.width>>Q),Xt=Math.max(1,M.height>>Q);ut===n.TEXTURE_3D||ut===n.TEXTURE_2D_ARRAY?e.texImage3D(ut,Q,Ct,Et,Xt,M.depth,0,zt,pt,null):e.texImage2D(ut,Q,Ct,Et,Xt,0,zt,pt,null)}e.bindFramebuffer(n.FRAMEBUFFER,A),dt(M)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,Y,ut,vt.__webglTexture,0,xt(M)):(ut===n.TEXTURE_2D||ut>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&ut<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,Y,ut,vt.__webglTexture,Q),e.bindFramebuffer(n.FRAMEBUFFER,null)}function gt(A,M,G){if(n.bindRenderbuffer(n.RENDERBUFFER,A),M.depthBuffer){const Y=M.depthTexture,ut=Y&&Y.isDepthTexture?Y.type:null,Q=v(M.stencilBuffer,ut),zt=M.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,pt=xt(M);dt(M)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,pt,Q,M.width,M.height):G?n.renderbufferStorageMultisample(n.RENDERBUFFER,pt,Q,M.width,M.height):n.renderbufferStorage(n.RENDERBUFFER,Q,M.width,M.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,zt,n.RENDERBUFFER,A)}else{const Y=M.textures;for(let ut=0;ut<Y.length;ut++){const Q=Y[ut],zt=r.convert(Q.format,Q.colorSpace),pt=r.convert(Q.type),Ct=x(Q.internalFormat,zt,pt,Q.colorSpace),Ft=xt(M);G&&dt(M)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,Ft,Ct,M.width,M.height):dt(M)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Ft,Ct,M.width,M.height):n.renderbufferStorage(n.RENDERBUFFER,Ct,M.width,M.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function St(A,M){if(M&&M.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(n.FRAMEBUFFER,A),!(M.depthTexture&&M.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const Y=i.get(M.depthTexture);Y.__renderTarget=M,(!Y.__webglTexture||M.depthTexture.image.width!==M.width||M.depthTexture.image.height!==M.height)&&(M.depthTexture.image.width=M.width,M.depthTexture.image.height=M.height,M.depthTexture.needsUpdate=!0),K(M.depthTexture,0);const ut=Y.__webglTexture,Q=xt(M);if(M.depthTexture.format===cr)dt(M)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,ut,0,Q):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,ut,0);else if(M.depthTexture.format===lr)dt(M)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,ut,0,Q):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,ut,0);else throw new Error("Unknown depthTexture format")}function Ot(A){const M=i.get(A),G=A.isWebGLCubeRenderTarget===!0;if(M.__boundDepthTexture!==A.depthTexture){const Y=A.depthTexture;if(M.__depthDisposeCallback&&M.__depthDisposeCallback(),Y){const ut=()=>{delete M.__boundDepthTexture,delete M.__depthDisposeCallback,Y.removeEventListener("dispose",ut)};Y.addEventListener("dispose",ut),M.__depthDisposeCallback=ut}M.__boundDepthTexture=Y}if(A.depthTexture&&!M.__autoAllocateDepthBuffer){if(G)throw new Error("target.depthTexture not supported in Cube render targets");const Y=A.texture.mipmaps;Y&&Y.length>0?St(M.__webglFramebuffer[0],A):St(M.__webglFramebuffer,A)}else if(G){M.__webglDepthbuffer=[];for(let Y=0;Y<6;Y++)if(e.bindFramebuffer(n.FRAMEBUFFER,M.__webglFramebuffer[Y]),M.__webglDepthbuffer[Y]===void 0)M.__webglDepthbuffer[Y]=n.createRenderbuffer(),gt(M.__webglDepthbuffer[Y],A,!1);else{const ut=A.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Q=M.__webglDepthbuffer[Y];n.bindRenderbuffer(n.RENDERBUFFER,Q),n.framebufferRenderbuffer(n.FRAMEBUFFER,ut,n.RENDERBUFFER,Q)}}else{const Y=A.texture.mipmaps;if(Y&&Y.length>0?e.bindFramebuffer(n.FRAMEBUFFER,M.__webglFramebuffer[0]):e.bindFramebuffer(n.FRAMEBUFFER,M.__webglFramebuffer),M.__webglDepthbuffer===void 0)M.__webglDepthbuffer=n.createRenderbuffer(),gt(M.__webglDepthbuffer,A,!1);else{const ut=A.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Q=M.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,Q),n.framebufferRenderbuffer(n.FRAMEBUFFER,ut,n.RENDERBUFFER,Q)}}e.bindFramebuffer(n.FRAMEBUFFER,null)}function ie(A,M,G){const Y=i.get(A);M!==void 0&&wt(Y.__webglFramebuffer,A,A.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),G!==void 0&&Ot(A)}function D(A){const M=A.texture,G=i.get(A),Y=i.get(M);A.addEventListener("dispose",P);const ut=A.textures,Q=A.isWebGLCubeRenderTarget===!0,zt=ut.length>1;if(zt||(Y.__webglTexture===void 0&&(Y.__webglTexture=n.createTexture()),Y.__version=M.version,a.memory.textures++),Q){G.__webglFramebuffer=[];for(let pt=0;pt<6;pt++)if(M.mipmaps&&M.mipmaps.length>0){G.__webglFramebuffer[pt]=[];for(let Ct=0;Ct<M.mipmaps.length;Ct++)G.__webglFramebuffer[pt][Ct]=n.createFramebuffer()}else G.__webglFramebuffer[pt]=n.createFramebuffer()}else{if(M.mipmaps&&M.mipmaps.length>0){G.__webglFramebuffer=[];for(let pt=0;pt<M.mipmaps.length;pt++)G.__webglFramebuffer[pt]=n.createFramebuffer()}else G.__webglFramebuffer=n.createFramebuffer();if(zt)for(let pt=0,Ct=ut.length;pt<Ct;pt++){const Ft=i.get(ut[pt]);Ft.__webglTexture===void 0&&(Ft.__webglTexture=n.createTexture(),a.memory.textures++)}if(A.samples>0&&dt(A)===!1){G.__webglMultisampledFramebuffer=n.createFramebuffer(),G.__webglColorRenderbuffer=[],e.bindFramebuffer(n.FRAMEBUFFER,G.__webglMultisampledFramebuffer);for(let pt=0;pt<ut.length;pt++){const Ct=ut[pt];G.__webglColorRenderbuffer[pt]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,G.__webglColorRenderbuffer[pt]);const Ft=r.convert(Ct.format,Ct.colorSpace),vt=r.convert(Ct.type),Et=x(Ct.internalFormat,Ft,vt,Ct.colorSpace,A.isXRRenderTarget===!0),Xt=xt(A);n.renderbufferStorageMultisample(n.RENDERBUFFER,Xt,Et,A.width,A.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+pt,n.RENDERBUFFER,G.__webglColorRenderbuffer[pt])}n.bindRenderbuffer(n.RENDERBUFFER,null),A.depthBuffer&&(G.__webglDepthRenderbuffer=n.createRenderbuffer(),gt(G.__webglDepthRenderbuffer,A,!0)),e.bindFramebuffer(n.FRAMEBUFFER,null)}}if(Q){e.bindTexture(n.TEXTURE_CUBE_MAP,Y.__webglTexture),It(n.TEXTURE_CUBE_MAP,M);for(let pt=0;pt<6;pt++)if(M.mipmaps&&M.mipmaps.length>0)for(let Ct=0;Ct<M.mipmaps.length;Ct++)wt(G.__webglFramebuffer[pt][Ct],A,M,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+pt,Ct);else wt(G.__webglFramebuffer[pt],A,M,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+pt,0);m(M)&&p(n.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(zt){for(let pt=0,Ct=ut.length;pt<Ct;pt++){const Ft=ut[pt],vt=i.get(Ft);let Et=n.TEXTURE_2D;(A.isWebGL3DRenderTarget||A.isWebGLArrayRenderTarget)&&(Et=A.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(Et,vt.__webglTexture),It(Et,Ft),wt(G.__webglFramebuffer,A,Ft,n.COLOR_ATTACHMENT0+pt,Et,0),m(Ft)&&p(Et)}e.unbindTexture()}else{let pt=n.TEXTURE_2D;if((A.isWebGL3DRenderTarget||A.isWebGLArrayRenderTarget)&&(pt=A.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(pt,Y.__webglTexture),It(pt,M),M.mipmaps&&M.mipmaps.length>0)for(let Ct=0;Ct<M.mipmaps.length;Ct++)wt(G.__webglFramebuffer[Ct],A,M,n.COLOR_ATTACHMENT0,pt,Ct);else wt(G.__webglFramebuffer,A,M,n.COLOR_ATTACHMENT0,pt,0);m(M)&&p(pt),e.unbindTexture()}A.depthBuffer&&Ot(A)}function ot(A){const M=A.textures;for(let G=0,Y=M.length;G<Y;G++){const ut=M[G];if(m(ut)){const Q=b(A),zt=i.get(ut).__webglTexture;e.bindTexture(Q,zt),p(Q),e.unbindTexture()}}}const at=[],rt=[];function nt(A){if(A.samples>0){if(dt(A)===!1){const M=A.textures,G=A.width,Y=A.height;let ut=n.COLOR_BUFFER_BIT;const Q=A.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,zt=i.get(A),pt=M.length>1;if(pt)for(let Ft=0;Ft<M.length;Ft++)e.bindFramebuffer(n.FRAMEBUFFER,zt.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Ft,n.RENDERBUFFER,null),e.bindFramebuffer(n.FRAMEBUFFER,zt.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Ft,n.TEXTURE_2D,null,0);e.bindFramebuffer(n.READ_FRAMEBUFFER,zt.__webglMultisampledFramebuffer);const Ct=A.texture.mipmaps;Ct&&Ct.length>0?e.bindFramebuffer(n.DRAW_FRAMEBUFFER,zt.__webglFramebuffer[0]):e.bindFramebuffer(n.DRAW_FRAMEBUFFER,zt.__webglFramebuffer);for(let Ft=0;Ft<M.length;Ft++){if(A.resolveDepthBuffer&&(A.depthBuffer&&(ut|=n.DEPTH_BUFFER_BIT),A.stencilBuffer&&A.resolveStencilBuffer&&(ut|=n.STENCIL_BUFFER_BIT)),pt){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,zt.__webglColorRenderbuffer[Ft]);const vt=i.get(M[Ft]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,vt,0)}n.blitFramebuffer(0,0,G,Y,0,0,G,Y,ut,n.NEAREST),c===!0&&(at.length=0,rt.length=0,at.push(n.COLOR_ATTACHMENT0+Ft),A.depthBuffer&&A.resolveDepthBuffer===!1&&(at.push(Q),rt.push(Q),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,rt)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,at))}if(e.bindFramebuffer(n.READ_FRAMEBUFFER,null),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),pt)for(let Ft=0;Ft<M.length;Ft++){e.bindFramebuffer(n.FRAMEBUFFER,zt.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Ft,n.RENDERBUFFER,zt.__webglColorRenderbuffer[Ft]);const vt=i.get(M[Ft]).__webglTexture;e.bindFramebuffer(n.FRAMEBUFFER,zt.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Ft,n.TEXTURE_2D,vt,0)}e.bindFramebuffer(n.DRAW_FRAMEBUFFER,zt.__webglMultisampledFramebuffer)}else if(A.depthBuffer&&A.resolveDepthBuffer===!1&&c){const M=A.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[M])}}}function xt(A){return Math.min(s.maxSamples,A.samples)}function dt(A){const M=i.get(A);return A.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&M.__useRenderToTexture!==!1}function bt(A){const M=a.render.frame;h.get(A)!==M&&(h.set(A,M),A.update())}function Ht(A,M){const G=A.colorSpace,Y=A.format,ut=A.type;return A.isCompressedTexture===!0||A.isVideoTexture===!0||G!==ws&&G!==pi&&(xe.getTransfer(G)===be?(Y!==Cn||ut!==Xn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",G)),M}function Kt(A){return typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement?(l.width=A.naturalWidth||A.width,l.height=A.naturalHeight||A.height):typeof VideoFrame<"u"&&A instanceof VideoFrame?(l.width=A.displayWidth,l.height=A.displayHeight):(l.width=A.width,l.height=A.height),l}this.allocateTextureUnit=W,this.resetTextureUnits=N,this.setTexture2D=K,this.setTexture2DArray=tt,this.setTexture3D=it,this.setTextureCube=z,this.rebindTextures=ie,this.setupRenderTarget=D,this.updateRenderTargetMipmap=ot,this.updateMultisampleRenderTarget=nt,this.setupDepthRenderbuffer=Ot,this.setupFrameBufferTexture=wt,this.useMultisampledRTT=dt}function zv(n,t){function e(i,s=pi){let r;const a=xe.getTransfer(s);if(i===Xn)return n.UNSIGNED_BYTE;if(i===_c)return n.UNSIGNED_SHORT_4_4_4_4;if(i===xc)return n.UNSIGNED_SHORT_5_5_5_1;if(i===Cu)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===Pu)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===Au)return n.BYTE;if(i===Ru)return n.SHORT;if(i===ar)return n.UNSIGNED_SHORT;if(i===vc)return n.INT;if(i===ki)return n.UNSIGNED_INT;if(i===kn)return n.FLOAT;if(i===xr)return n.HALF_FLOAT;if(i===Lu)return n.ALPHA;if(i===Du)return n.RGB;if(i===Cn)return n.RGBA;if(i===cr)return n.DEPTH_COMPONENT;if(i===lr)return n.DEPTH_STENCIL;if(i===Mc)return n.RED;if(i===yc)return n.RED_INTEGER;if(i===Iu)return n.RG;if(i===Sc)return n.RG_INTEGER;if(i===bc)return n.RGBA_INTEGER;if(i===la||i===ua||i===ha||i===fa)if(a===be)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===la)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===ua)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===ha)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===fa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===la)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===ua)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===ha)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===fa)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Io||i===Uo||i===No||i===Fo)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===Io)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Uo)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===No)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Fo)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Oo||i===zo||i===Bo)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(i===Oo||i===zo)return a===be?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===Bo)return a===be?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===ko||i===Vo||i===Ho||i===Go||i===Wo||i===Xo||i===qo||i===Yo||i===Zo||i===Ko||i===Jo||i===$o||i===jo||i===Qo)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(i===ko)return a===be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Vo)return a===be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Ho)return a===be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Go)return a===be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Wo)return a===be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Xo)return a===be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===qo)return a===be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Yo)return a===be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Zo)return a===be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Ko)return a===be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Jo)return a===be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===$o)return a===be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===jo)return a===be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Qo)return a===be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===tc||i===ec||i===nc)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(i===tc)return a===be?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===ec)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===nc)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===ic||i===sc||i===rc||i===ac)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(i===ic)return r.COMPRESSED_RED_RGTC1_EXT;if(i===sc)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===rc)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===ac)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===or?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:e}}const Bv=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,kv=`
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

}`;class Vv{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){const i=new $u(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=i}}getMesh(t){if(this.texture!==null&&this.mesh===null){const e=t.cameras[0].viewport,i=new On({vertexShader:Bv,fragmentShader:kv,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new q(new xi(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class Hv extends As{constructor(t,e){super();const i=this;let s=null,r=1,a=null,o="local-floor",c=1,l=null,h=null,u=null,f=null,d=null,g=null;const _=typeof XRWebGLBinding<"u",m=new Vv,p={},b=e.getContextAttributes();let x=null,v=null;const T=[],E=[],P=new mt;let L=null;const S=new Mn;S.viewport=new Ee;const y=new Mn;y.viewport=new Ee;const R=[S,y],N=new lp;let W=null,$=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(X){let st=T[X];return st===void 0&&(st=new io,T[X]=st),st.getTargetRaySpace()},this.getControllerGrip=function(X){let st=T[X];return st===void 0&&(st=new io,T[X]=st),st.getGripSpace()},this.getHand=function(X){let st=T[X];return st===void 0&&(st=new io,T[X]=st),st.getHandSpace()};function K(X){const st=E.indexOf(X.inputSource);if(st===-1)return;const wt=T[st];wt!==void 0&&(wt.update(X.inputSource,X.frame,l||a),wt.dispatchEvent({type:X.type,data:X.inputSource}))}function tt(){s.removeEventListener("select",K),s.removeEventListener("selectstart",K),s.removeEventListener("selectend",K),s.removeEventListener("squeeze",K),s.removeEventListener("squeezestart",K),s.removeEventListener("squeezeend",K),s.removeEventListener("end",tt),s.removeEventListener("inputsourceschange",it);for(let X=0;X<T.length;X++){const st=E[X];st!==null&&(E[X]=null,T[X].disconnect(st))}W=null,$=null,m.reset();for(const X in p)delete p[X];t.setRenderTarget(x),d=null,f=null,u=null,s=null,v=null,te.stop(),i.isPresenting=!1,t.setPixelRatio(L),t.setSize(P.width,P.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(X){r=X,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(X){o=X,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||a},this.setReferenceSpace=function(X){l=X},this.getBaseLayer=function(){return f!==null?f:d},this.getBinding=function(){return u===null&&_&&(u=new XRWebGLBinding(s,e)),u},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(X){if(s=X,s!==null){if(x=t.getRenderTarget(),s.addEventListener("select",K),s.addEventListener("selectstart",K),s.addEventListener("selectend",K),s.addEventListener("squeeze",K),s.addEventListener("squeezestart",K),s.addEventListener("squeezeend",K),s.addEventListener("end",tt),s.addEventListener("inputsourceschange",it),b.xrCompatible!==!0&&await e.makeXRCompatible(),L=t.getPixelRatio(),t.getSize(P),_&&"createProjectionLayer"in XRWebGLBinding.prototype){let wt=null,gt=null,St=null;b.depth&&(St=b.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,wt=b.stencil?lr:cr,gt=b.stencil?or:ki);const Ot={colorFormat:e.RGBA8,depthFormat:St,scaleFactor:r};u=this.getBinding(),f=u.createProjectionLayer(Ot),s.updateRenderState({layers:[f]}),t.setPixelRatio(1),t.setSize(f.textureWidth,f.textureHeight,!1),v=new Vi(f.textureWidth,f.textureHeight,{format:Cn,type:Xn,depthTexture:new Ju(f.textureWidth,f.textureHeight,gt,void 0,void 0,void 0,void 0,void 0,void 0,wt),stencilBuffer:b.stencil,colorSpace:t.outputColorSpace,samples:b.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}else{const wt={antialias:b.antialias,alpha:!0,depth:b.depth,stencil:b.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,e,wt),s.updateRenderState({baseLayer:d}),t.setPixelRatio(1),t.setSize(d.framebufferWidth,d.framebufferHeight,!1),v=new Vi(d.framebufferWidth,d.framebufferHeight,{format:Cn,type:Xn,colorSpace:t.outputColorSpace,stencilBuffer:b.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}v.isXRRenderTarget=!0,this.setFoveation(c),l=null,a=await s.requestReferenceSpace(o),te.setContext(s),te.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function it(X){for(let st=0;st<X.removed.length;st++){const wt=X.removed[st],gt=E.indexOf(wt);gt>=0&&(E[gt]=null,T[gt].disconnect(wt))}for(let st=0;st<X.added.length;st++){const wt=X.added[st];let gt=E.indexOf(wt);if(gt===-1){for(let Ot=0;Ot<T.length;Ot++)if(Ot>=E.length){E.push(wt),gt=Ot;break}else if(E[Ot]===null){E[Ot]=wt,gt=Ot;break}if(gt===-1)break}const St=T[gt];St&&St.connect(wt)}}const z=new C,lt=new C;function _t(X,st,wt){z.setFromMatrixPosition(st.matrixWorld),lt.setFromMatrixPosition(wt.matrixWorld);const gt=z.distanceTo(lt),St=st.projectionMatrix.elements,Ot=wt.projectionMatrix.elements,ie=St[14]/(St[10]-1),D=St[14]/(St[10]+1),ot=(St[9]+1)/St[5],at=(St[9]-1)/St[5],rt=(St[8]-1)/St[0],nt=(Ot[8]+1)/Ot[0],xt=ie*rt,dt=ie*nt,bt=gt/(-rt+nt),Ht=bt*-rt;if(st.matrixWorld.decompose(X.position,X.quaternion,X.scale),X.translateX(Ht),X.translateZ(bt),X.matrixWorld.compose(X.position,X.quaternion,X.scale),X.matrixWorldInverse.copy(X.matrixWorld).invert(),St[10]===-1)X.projectionMatrix.copy(st.projectionMatrix),X.projectionMatrixInverse.copy(st.projectionMatrixInverse);else{const Kt=ie+bt,A=D+bt,M=xt-Ht,G=dt+(gt-Ht),Y=ot*D/A*Kt,ut=at*D/A*Kt;X.projectionMatrix.makePerspective(M,G,Y,ut,Kt,A),X.projectionMatrixInverse.copy(X.projectionMatrix).invert()}}function ft(X,st){st===null?X.matrixWorld.copy(X.matrix):X.matrixWorld.multiplyMatrices(st.matrixWorld,X.matrix),X.matrixWorldInverse.copy(X.matrixWorld).invert()}this.updateCamera=function(X){if(s===null)return;let st=X.near,wt=X.far;m.texture!==null&&(m.depthNear>0&&(st=m.depthNear),m.depthFar>0&&(wt=m.depthFar)),N.near=y.near=S.near=st,N.far=y.far=S.far=wt,(W!==N.near||$!==N.far)&&(s.updateRenderState({depthNear:N.near,depthFar:N.far}),W=N.near,$=N.far),N.layers.mask=X.layers.mask|6,S.layers.mask=N.layers.mask&3,y.layers.mask=N.layers.mask&5;const gt=X.parent,St=N.cameras;ft(N,gt);for(let Ot=0;Ot<St.length;Ot++)ft(St[Ot],gt);St.length===2?_t(N,S,y):N.projectionMatrix.copy(S.projectionMatrix),It(X,N,gt)};function It(X,st,wt){wt===null?X.matrix.copy(st.matrixWorld):(X.matrix.copy(wt.matrixWorld),X.matrix.invert(),X.matrix.multiply(st.matrixWorld)),X.matrix.decompose(X.position,X.quaternion,X.scale),X.updateMatrixWorld(!0),X.projectionMatrix.copy(st.projectionMatrix),X.projectionMatrixInverse.copy(st.projectionMatrixInverse),X.isPerspectiveCamera&&(X.fov=ur*2*Math.atan(1/X.projectionMatrix.elements[5]),X.zoom=1)}this.getCamera=function(){return N},this.getFoveation=function(){if(!(f===null&&d===null))return c},this.setFoveation=function(X){c=X,f!==null&&(f.fixedFoveation=X),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=X)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(N)},this.getCameraTexture=function(X){return p[X]};let Bt=null;function le(X,st){if(h=st.getViewerPose(l||a),g=st,h!==null){const wt=h.views;d!==null&&(t.setRenderTargetFramebuffer(v,d.framebuffer),t.setRenderTarget(v));let gt=!1;wt.length!==N.cameras.length&&(N.cameras.length=0,gt=!0);for(let D=0;D<wt.length;D++){const ot=wt[D];let at=null;if(d!==null)at=d.getViewport(ot);else{const nt=u.getViewSubImage(f,ot);at=nt.viewport,D===0&&(t.setRenderTargetTextures(v,nt.colorTexture,nt.depthStencilTexture),t.setRenderTarget(v))}let rt=R[D];rt===void 0&&(rt=new Mn,rt.layers.enable(D),rt.viewport=new Ee,R[D]=rt),rt.matrix.fromArray(ot.transform.matrix),rt.matrix.decompose(rt.position,rt.quaternion,rt.scale),rt.projectionMatrix.fromArray(ot.projectionMatrix),rt.projectionMatrixInverse.copy(rt.projectionMatrix).invert(),rt.viewport.set(at.x,at.y,at.width,at.height),D===0&&(N.matrix.copy(rt.matrix),N.matrix.decompose(N.position,N.quaternion,N.scale)),gt===!0&&N.cameras.push(rt)}const St=s.enabledFeatures;if(St&&St.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&_){u=i.getBinding();const D=u.getDepthInformation(wt[0]);D&&D.isValid&&D.texture&&m.init(D,s.renderState)}if(St&&St.includes("camera-access")&&_){t.state.unbindTexture(),u=i.getBinding();for(let D=0;D<wt.length;D++){const ot=wt[D].camera;if(ot){let at=p[ot];at||(at=new $u,p[ot]=at);const rt=u.getCameraImage(ot);at.sourceTexture=rt}}}}for(let wt=0;wt<T.length;wt++){const gt=E[wt],St=T[wt];gt!==null&&St!==void 0&&St.update(gt,st,l||a)}Bt&&Bt(X,st),st.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:st}),g=null}const te=new hh;te.setAnimationLoop(le),this.setAnimationLoop=function(X){Bt=X},this.dispose=function(){}}}const Pi=new qn,Gv=new ye;function Wv(n,t){function e(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function i(m,p){p.color.getRGB(m.fogColor.value,Gu(n)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function s(m,p,b,x,v){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(m,p):p.isMeshToonMaterial?(r(m,p),u(m,p)):p.isMeshPhongMaterial?(r(m,p),h(m,p)):p.isMeshStandardMaterial?(r(m,p),f(m,p),p.isMeshPhysicalMaterial&&d(m,p,v)):p.isMeshMatcapMaterial?(r(m,p),g(m,p)):p.isMeshDepthMaterial?r(m,p):p.isMeshDistanceMaterial?(r(m,p),_(m,p)):p.isMeshNormalMaterial?r(m,p):p.isLineBasicMaterial?(a(m,p),p.isLineDashedMaterial&&o(m,p)):p.isPointsMaterial?c(m,p,b,x):p.isSpriteMaterial?l(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,e(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===nn&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,e(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===nn&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,e(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,e(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,e(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);const b=t.get(p),x=b.envMap,v=b.envMapRotation;x&&(m.envMap.value=x,Pi.copy(v),Pi.x*=-1,Pi.y*=-1,Pi.z*=-1,x.isCubeTexture&&x.isRenderTargetTexture===!1&&(Pi.y*=-1,Pi.z*=-1),m.envMapRotation.value.setFromMatrix4(Gv.makeRotationFromEuler(Pi)),m.flipEnvMap.value=x.isCubeTexture&&x.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,e(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,e(p.aoMap,m.aoMapTransform))}function a(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform))}function o(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function c(m,p,b,x){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*b,m.scale.value=x*.5,p.map&&(m.map.value=p.map,e(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function l(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function h(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function u(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function f(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,e(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,e(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function d(m,p,b){m.ior.value=p.ior,p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,e(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,e(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,e(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,e(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,e(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===nn&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,e(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,e(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=b.texture,m.transmissionSamplerSize.value.set(b.width,b.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,e(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,e(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,e(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,e(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,e(p.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,p){p.matcap&&(m.matcap.value=p.matcap)}function _(m,p){const b=t.get(p).light;m.referencePosition.value.setFromMatrixPosition(b.matrixWorld),m.nearDistance.value=b.shadow.camera.near,m.farDistance.value=b.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function Xv(n,t,e,i){let s={},r={},a=[];const o=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function c(b,x){const v=x.program;i.uniformBlockBinding(b,v)}function l(b,x){let v=s[b.id];v===void 0&&(g(b),v=h(b),s[b.id]=v,b.addEventListener("dispose",m));const T=x.program;i.updateUBOMapping(b,T);const E=t.render.frame;r[b.id]!==E&&(f(b),r[b.id]=E)}function h(b){const x=u();b.__bindingPointIndex=x;const v=n.createBuffer(),T=b.__size,E=b.usage;return n.bindBuffer(n.UNIFORM_BUFFER,v),n.bufferData(n.UNIFORM_BUFFER,T,E),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,x,v),v}function u(){for(let b=0;b<o;b++)if(a.indexOf(b)===-1)return a.push(b),b;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(b){const x=s[b.id],v=b.uniforms,T=b.__cache;n.bindBuffer(n.UNIFORM_BUFFER,x);for(let E=0,P=v.length;E<P;E++){const L=Array.isArray(v[E])?v[E]:[v[E]];for(let S=0,y=L.length;S<y;S++){const R=L[S];if(d(R,E,S,T)===!0){const N=R.__offset,W=Array.isArray(R.value)?R.value:[R.value];let $=0;for(let K=0;K<W.length;K++){const tt=W[K],it=_(tt);typeof tt=="number"||typeof tt=="boolean"?(R.__data[0]=tt,n.bufferSubData(n.UNIFORM_BUFFER,N+$,R.__data)):tt.isMatrix3?(R.__data[0]=tt.elements[0],R.__data[1]=tt.elements[1],R.__data[2]=tt.elements[2],R.__data[3]=0,R.__data[4]=tt.elements[3],R.__data[5]=tt.elements[4],R.__data[6]=tt.elements[5],R.__data[7]=0,R.__data[8]=tt.elements[6],R.__data[9]=tt.elements[7],R.__data[10]=tt.elements[8],R.__data[11]=0):(tt.toArray(R.__data,$),$+=it.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,N,R.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)}function d(b,x,v,T){const E=b.value,P=x+"_"+v;if(T[P]===void 0)return typeof E=="number"||typeof E=="boolean"?T[P]=E:T[P]=E.clone(),!0;{const L=T[P];if(typeof E=="number"||typeof E=="boolean"){if(L!==E)return T[P]=E,!0}else if(L.equals(E)===!1)return L.copy(E),!0}return!1}function g(b){const x=b.uniforms;let v=0;const T=16;for(let P=0,L=x.length;P<L;P++){const S=Array.isArray(x[P])?x[P]:[x[P]];for(let y=0,R=S.length;y<R;y++){const N=S[y],W=Array.isArray(N.value)?N.value:[N.value];for(let $=0,K=W.length;$<K;$++){const tt=W[$],it=_(tt),z=v%T,lt=z%it.boundary,_t=z+lt;v+=lt,_t!==0&&T-_t<it.storage&&(v+=T-_t),N.__data=new Float32Array(it.storage/Float32Array.BYTES_PER_ELEMENT),N.__offset=v,v+=it.storage}}}const E=v%T;return E>0&&(v+=T-E),b.__size=v,b.__cache={},this}function _(b){const x={boundary:0,storage:0};return typeof b=="number"||typeof b=="boolean"?(x.boundary=4,x.storage=4):b.isVector2?(x.boundary=8,x.storage=8):b.isVector3||b.isColor?(x.boundary=16,x.storage=12):b.isVector4?(x.boundary=16,x.storage=16):b.isMatrix3?(x.boundary=48,x.storage=48):b.isMatrix4?(x.boundary=64,x.storage=64):b.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",b),x}function m(b){const x=b.target;x.removeEventListener("dispose",m);const v=a.indexOf(x.__bindingPointIndex);a.splice(v,1),n.deleteBuffer(s[x.id]),delete s[x.id],delete r[x.id]}function p(){for(const b in s)n.deleteBuffer(s[b]);a=[],s={},r={}}return{bind:c,update:l,dispose:p}}class qv{constructor(t={}){const{canvas:e=qf(),context:i=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:f=!1}=t;this.isWebGLRenderer=!0;let d;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=i.getContextAttributes().alpha}else d=a;const g=new Uint32Array(4),_=new Int32Array(4);let m=null,p=null;const b=[],x=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=vi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const v=this;let T=!1;this._outputColorSpace=cn;let E=0,P=0,L=null,S=-1,y=null;const R=new Ee,N=new Ee;let W=null;const $=new Zt(0);let K=0,tt=e.width,it=e.height,z=1,lt=null,_t=null;const ft=new Ee(0,0,tt,it),It=new Ee(0,0,tt,it);let Bt=!1;const le=new Rc;let te=!1,X=!1;const st=new ye,wt=new C,gt=new Ee,St={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let Ot=!1;function ie(){return L===null?z:1}let D=i;function ot(w,V){return e.getContext(w,V)}try{const w={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${gc}`),e.addEventListener("webglcontextlost",I,!1),e.addEventListener("webglcontextrestored",k,!1),e.addEventListener("webglcontextcreationerror",F,!1),D===null){const V="webgl2";if(D=ot(V,w),D===null)throw ot(V)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(w){throw console.error("THREE.WebGLRenderer: "+w.message),w}let at,rt,nt,xt,dt,bt,Ht,Kt,A,M,G,Y,ut,Q,zt,pt,Ct,Ft,vt,Et,Xt,Ut,Tt,Qt;function O(){at=new ng(D),at.init(),Ut=new zv(D,at),rt=new Km(D,at,t,Ut),nt=new Fv(D,at),rt.reversedDepthBuffer&&f&&nt.buffers.depth.setReversed(!0),xt=new rg(D),dt=new bv,bt=new Ov(D,at,nt,dt,rt,Ut,xt),Ht=new $m(v),Kt=new eg(v),A=new hp(D),Tt=new Ym(D,A),M=new ig(D,A,xt,Tt),G=new og(D,M,A,xt),vt=new ag(D,rt,bt),pt=new Jm(dt),Y=new Sv(v,Ht,Kt,at,rt,Tt,pt),ut=new Wv(v,dt),Q=new Ev,zt=new Lv(at),Ft=new qm(v,Ht,Kt,nt,G,d,c),Ct=new Uv(v,G,rt),Qt=new Xv(D,xt,rt,nt),Et=new Zm(D,at,xt),Xt=new sg(D,at,xt),xt.programs=Y.programs,v.capabilities=rt,v.extensions=at,v.properties=dt,v.renderLists=Q,v.shadowMap=Ct,v.state=nt,v.info=xt}O();const B=new Hv(v,D);this.xr=B,this.getContext=function(){return D},this.getContextAttributes=function(){return D.getContextAttributes()},this.forceContextLoss=function(){const w=at.get("WEBGL_lose_context");w&&w.loseContext()},this.forceContextRestore=function(){const w=at.get("WEBGL_lose_context");w&&w.restoreContext()},this.getPixelRatio=function(){return z},this.setPixelRatio=function(w){w!==void 0&&(z=w,this.setSize(tt,it,!1))},this.getSize=function(w){return w.set(tt,it)},this.setSize=function(w,V,Z=!0){if(B.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}tt=w,it=V,e.width=Math.floor(w*z),e.height=Math.floor(V*z),Z===!0&&(e.style.width=w+"px",e.style.height=V+"px"),this.setViewport(0,0,w,V)},this.getDrawingBufferSize=function(w){return w.set(tt*z,it*z).floor()},this.setDrawingBufferSize=function(w,V,Z){tt=w,it=V,z=Z,e.width=Math.floor(w*Z),e.height=Math.floor(V*Z),this.setViewport(0,0,w,V)},this.getCurrentViewport=function(w){return w.copy(R)},this.getViewport=function(w){return w.copy(ft)},this.setViewport=function(w,V,Z,J){w.isVector4?ft.set(w.x,w.y,w.z,w.w):ft.set(w,V,Z,J),nt.viewport(R.copy(ft).multiplyScalar(z).round())},this.getScissor=function(w){return w.copy(It)},this.setScissor=function(w,V,Z,J){w.isVector4?It.set(w.x,w.y,w.z,w.w):It.set(w,V,Z,J),nt.scissor(N.copy(It).multiplyScalar(z).round())},this.getScissorTest=function(){return Bt},this.setScissorTest=function(w){nt.setScissorTest(Bt=w)},this.setOpaqueSort=function(w){lt=w},this.setTransparentSort=function(w){_t=w},this.getClearColor=function(w){return w.copy(Ft.getClearColor())},this.setClearColor=function(){Ft.setClearColor(...arguments)},this.getClearAlpha=function(){return Ft.getClearAlpha()},this.setClearAlpha=function(){Ft.setClearAlpha(...arguments)},this.clear=function(w=!0,V=!0,Z=!0){let J=0;if(w){let H=!1;if(L!==null){const Mt=L.texture.format;H=Mt===bc||Mt===Sc||Mt===yc}if(H){const Mt=L.texture.type,Pt=Mt===Xn||Mt===ki||Mt===ar||Mt===or||Mt===_c||Mt===xc,Vt=Ft.getClearColor(),Nt=Ft.getClearAlpha(),ee=Vt.r,se=Vt.g,qt=Vt.b;Pt?(g[0]=ee,g[1]=se,g[2]=qt,g[3]=Nt,D.clearBufferuiv(D.COLOR,0,g)):(_[0]=ee,_[1]=se,_[2]=qt,_[3]=Nt,D.clearBufferiv(D.COLOR,0,_))}else J|=D.COLOR_BUFFER_BIT}V&&(J|=D.DEPTH_BUFFER_BIT),Z&&(J|=D.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),D.clear(J)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",I,!1),e.removeEventListener("webglcontextrestored",k,!1),e.removeEventListener("webglcontextcreationerror",F,!1),Ft.dispose(),Q.dispose(),zt.dispose(),dt.dispose(),Ht.dispose(),Kt.dispose(),G.dispose(),Tt.dispose(),Qt.dispose(),Y.dispose(),B.dispose(),B.removeEventListener("sessionstart",fe),B.removeEventListener("sessionend",ge),Te.stop()};function I(w){w.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),T=!0}function k(){console.log("THREE.WebGLRenderer: Context Restored."),T=!1;const w=xt.autoReset,V=Ct.enabled,Z=Ct.autoUpdate,J=Ct.needsUpdate,H=Ct.type;O(),xt.autoReset=w,Ct.enabled=V,Ct.autoUpdate=Z,Ct.needsUpdate=J,Ct.type=H}function F(w){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",w.statusMessage)}function U(w){const V=w.target;V.removeEventListener("dispose",U),j(V)}function j(w){ct(w),dt.remove(w)}function ct(w){const V=dt.get(w).programs;V!==void 0&&(V.forEach(function(Z){Y.releaseProgram(Z)}),w.isShaderMaterial&&Y.releaseShaderCache(w))}this.renderBufferDirect=function(w,V,Z,J,H,Mt){V===null&&(V=St);const Pt=H.isMesh&&H.matrixWorld.determinant()<0,Vt=zh(w,V,Z,J,H);nt.setMaterial(J,Pt);let Nt=Z.index,ee=1;if(J.wireframe===!0){if(Nt=M.getWireframeAttribute(Z),Nt===void 0)return;ee=2}const se=Z.drawRange,qt=Z.attributes.position;let pe=se.start*ee,Se=(se.start+se.count)*ee;Mt!==null&&(pe=Math.max(pe,Mt.start*ee),Se=Math.min(Se,(Mt.start+Mt.count)*ee)),Nt!==null?(pe=Math.max(pe,0),Se=Math.min(Se,Nt.count)):qt!=null&&(pe=Math.max(pe,0),Se=Math.min(Se,qt.count));const Ne=Se-pe;if(Ne<0||Ne===1/0)return;Tt.setup(H,J,Vt,Z,Nt);let Pe,Ae=Et;if(Nt!==null&&(Pe=A.get(Nt),Ae=Xt,Ae.setIndex(Pe)),H.isMesh)J.wireframe===!0?(nt.setLineWidth(J.wireframeLinewidth*ie()),Ae.setMode(D.LINES)):Ae.setMode(D.TRIANGLES);else if(H.isLine){let Jt=J.linewidth;Jt===void 0&&(Jt=1),nt.setLineWidth(Jt*ie()),H.isLineSegments?Ae.setMode(D.LINES):H.isLineLoop?Ae.setMode(D.LINE_LOOP):Ae.setMode(D.LINE_STRIP)}else H.isPoints?Ae.setMode(D.POINTS):H.isSprite&&Ae.setMode(D.TRIANGLES);if(H.isBatchedMesh)if(H._multiDrawInstances!==null)hr("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),Ae.renderMultiDrawInstances(H._multiDrawStarts,H._multiDrawCounts,H._multiDrawCount,H._multiDrawInstances);else if(at.get("WEBGL_multi_draw"))Ae.renderMultiDraw(H._multiDrawStarts,H._multiDrawCounts,H._multiDrawCount);else{const Jt=H._multiDrawStarts,De=H._multiDrawCounts,_e=H._multiDrawCount,gn=Nt?A.get(Nt).bytesPerElement:1,Zi=dt.get(J).currentProgram.getUniforms();for(let vn=0;vn<_e;vn++)Zi.setValue(D,"_gl_DrawID",vn),Ae.render(Jt[vn]/gn,De[vn])}else if(H.isInstancedMesh)Ae.renderInstances(pe,Ne,H.count);else if(Z.isInstancedBufferGeometry){const Jt=Z._maxInstanceCount!==void 0?Z._maxInstanceCount:1/0,De=Math.min(Z.instanceCount,Jt);Ae.renderInstances(pe,Ne,De)}else Ae.render(pe,Ne)};function yt(w,V,Z){w.transparent===!0&&w.side===Ge&&w.forceSinglePass===!1?(w.side=nn,w.needsUpdate=!0,bi(w,V,Z),w.side=ai,w.needsUpdate=!0,bi(w,V,Z),w.side=Ge):bi(w,V,Z)}this.compile=function(w,V,Z=null){Z===null&&(Z=w),p=zt.get(Z),p.init(V),x.push(p),Z.traverseVisible(function(H){H.isLight&&H.layers.test(V.layers)&&(p.pushLight(H),H.castShadow&&p.pushShadow(H))}),w!==Z&&w.traverseVisible(function(H){H.isLight&&H.layers.test(V.layers)&&(p.pushLight(H),H.castShadow&&p.pushShadow(H))}),p.setupLights();const J=new Set;return w.traverse(function(H){if(!(H.isMesh||H.isPoints||H.isLine||H.isSprite))return;const Mt=H.material;if(Mt)if(Array.isArray(Mt))for(let Pt=0;Pt<Mt.length;Pt++){const Vt=Mt[Pt];yt(Vt,Z,H),J.add(Vt)}else yt(Mt,Z,H),J.add(Mt)}),p=x.pop(),J},this.compileAsync=function(w,V,Z=null){const J=this.compile(w,V,Z);return new Promise(H=>{function Mt(){if(J.forEach(function(Pt){dt.get(Pt).currentProgram.isReady()&&J.delete(Pt)}),J.size===0){H(w);return}setTimeout(Mt,10)}at.get("KHR_parallel_shader_compile")!==null?Mt():setTimeout(Mt,10)})};let Lt=null;function oe(w){Lt&&Lt(w)}function fe(){Te.stop()}function ge(){Te.start()}const Te=new hh;Te.setAnimationLoop(oe),typeof self<"u"&&Te.setContext(self),this.setAnimationLoop=function(w){Lt=w,B.setAnimationLoop(w),w===null?Te.stop():Te.start()},B.addEventListener("sessionstart",fe),B.addEventListener("sessionend",ge),this.render=function(w,V){if(V!==void 0&&V.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(T===!0)return;if(w.matrixWorldAutoUpdate===!0&&w.updateMatrixWorld(),V.parent===null&&V.matrixWorldAutoUpdate===!0&&V.updateMatrixWorld(),B.enabled===!0&&B.isPresenting===!0&&(B.cameraAutoUpdate===!0&&B.updateCamera(V),V=B.getCamera()),w.isScene===!0&&w.onBeforeRender(v,w,V,L),p=zt.get(w,x.length),p.init(V),x.push(p),st.multiplyMatrices(V.projectionMatrix,V.matrixWorldInverse),le.setFromProjectionMatrix(st,Vn,V.reversedDepth),X=this.localClippingEnabled,te=pt.init(this.clippingPlanes,X),m=Q.get(w,b.length),m.init(),b.push(m),B.enabled===!0&&B.isPresenting===!0){const Mt=v.xr.getDepthSensingMesh();Mt!==null&&Ye(Mt,V,-1/0,v.sortObjects)}Ye(w,V,0,v.sortObjects),m.finish(),v.sortObjects===!0&&m.sort(lt,_t),Ot=B.enabled===!1||B.isPresenting===!1||B.hasDepthSensing()===!1,Ot&&Ft.addToRenderList(m,w),this.info.render.frame++,te===!0&&pt.beginShadows();const Z=p.state.shadowsArray;Ct.render(Z,w,V),te===!0&&pt.endShadows(),this.info.autoReset===!0&&this.info.reset();const J=m.opaque,H=m.transmissive;if(p.setupLights(),V.isArrayCamera){const Mt=V.cameras;if(H.length>0)for(let Pt=0,Vt=Mt.length;Pt<Vt;Pt++){const Nt=Mt[Pt];Us(J,H,w,Nt)}Ot&&Ft.render(w);for(let Pt=0,Vt=Mt.length;Pt<Vt;Pt++){const Nt=Mt[Pt];fn(m,w,Nt,Nt.viewport)}}else H.length>0&&Us(J,H,w,V),Ot&&Ft.render(w),fn(m,w,V);L!==null&&P===0&&(bt.updateMultisampleRenderTarget(L),bt.updateRenderTargetMipmap(L)),w.isScene===!0&&w.onAfterRender(v,w,V),Tt.resetDefaultState(),S=-1,y=null,x.pop(),x.length>0?(p=x[x.length-1],te===!0&&pt.setGlobalState(v.clippingPlanes,p.state.camera)):p=null,b.pop(),b.length>0?m=b[b.length-1]:m=null};function Ye(w,V,Z,J){if(w.visible===!1)return;if(w.layers.test(V.layers)){if(w.isGroup)Z=w.renderOrder;else if(w.isLOD)w.autoUpdate===!0&&w.update(V);else if(w.isLight)p.pushLight(w),w.castShadow&&p.pushShadow(w);else if(w.isSprite){if(!w.frustumCulled||le.intersectsSprite(w)){J&&gt.setFromMatrixPosition(w.matrixWorld).applyMatrix4(st);const Pt=G.update(w),Vt=w.material;Vt.visible&&m.push(w,Pt,Vt,Z,gt.z,null)}}else if((w.isMesh||w.isLine||w.isPoints)&&(!w.frustumCulled||le.intersectsObject(w))){const Pt=G.update(w),Vt=w.material;if(J&&(w.boundingSphere!==void 0?(w.boundingSphere===null&&w.computeBoundingSphere(),gt.copy(w.boundingSphere.center)):(Pt.boundingSphere===null&&Pt.computeBoundingSphere(),gt.copy(Pt.boundingSphere.center)),gt.applyMatrix4(w.matrixWorld).applyMatrix4(st)),Array.isArray(Vt)){const Nt=Pt.groups;for(let ee=0,se=Nt.length;ee<se;ee++){const qt=Nt[ee],pe=Vt[qt.materialIndex];pe&&pe.visible&&m.push(w,Pt,pe,Z,gt.z,qt)}}else Vt.visible&&m.push(w,Pt,Vt,Z,gt.z,null)}}const Mt=w.children;for(let Pt=0,Vt=Mt.length;Pt<Vt;Pt++)Ye(Mt[Pt],V,Z,J)}function fn(w,V,Z,J){const H=w.opaque,Mt=w.transmissive,Pt=w.transparent;p.setupLightsView(Z),te===!0&&pt.setGlobalState(v.clippingPlanes,Z),J&&nt.viewport(R.copy(J)),H.length>0&&Si(H,V,Z),Mt.length>0&&Si(Mt,V,Z),Pt.length>0&&Si(Pt,V,Z),nt.buffers.depth.setTest(!0),nt.buffers.depth.setMask(!0),nt.buffers.color.setMask(!0),nt.setPolygonOffset(!1)}function Us(w,V,Z,J){if((Z.isScene===!0?Z.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[J.id]===void 0&&(p.state.transmissionRenderTarget[J.id]=new Vi(1,1,{generateMipmaps:!0,type:at.has("EXT_color_buffer_half_float")||at.has("EXT_color_buffer_float")?xr:Xn,minFilter:Fi,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:xe.workingColorSpace}));const Mt=p.state.transmissionRenderTarget[J.id],Pt=J.viewport||R;Mt.setSize(Pt.z*v.transmissionResolutionScale,Pt.w*v.transmissionResolutionScale);const Vt=v.getRenderTarget(),Nt=v.getActiveCubeFace(),ee=v.getActiveMipmapLevel();v.setRenderTarget(Mt),v.getClearColor($),K=v.getClearAlpha(),K<1&&v.setClearColor(16777215,.5),v.clear(),Ot&&Ft.render(Z);const se=v.toneMapping;v.toneMapping=vi;const qt=J.viewport;if(J.viewport!==void 0&&(J.viewport=void 0),p.setupLightsView(J),te===!0&&pt.setGlobalState(v.clippingPlanes,J),Si(w,Z,J),bt.updateMultisampleRenderTarget(Mt),bt.updateRenderTargetMipmap(Mt),at.has("WEBGL_multisampled_render_to_texture")===!1){let pe=!1;for(let Se=0,Ne=V.length;Se<Ne;Se++){const Pe=V[Se],Ae=Pe.object,Jt=Pe.geometry,De=Pe.material,_e=Pe.group;if(De.side===Ge&&Ae.layers.test(J.layers)){const gn=De.side;De.side=nn,De.needsUpdate=!0,qi(Ae,Z,J,Jt,De,_e),De.side=gn,De.needsUpdate=!0,pe=!0}}pe===!0&&(bt.updateMultisampleRenderTarget(Mt),bt.updateRenderTargetMipmap(Mt))}v.setRenderTarget(Vt,Nt,ee),v.setClearColor($,K),qt!==void 0&&(J.viewport=qt),v.toneMapping=se}function Si(w,V,Z){const J=V.isScene===!0?V.overrideMaterial:null;for(let H=0,Mt=w.length;H<Mt;H++){const Pt=w[H],Vt=Pt.object,Nt=Pt.geometry,ee=Pt.group;let se=Pt.material;se.allowOverride===!0&&J!==null&&(se=J),Vt.layers.test(Z.layers)&&qi(Vt,V,Z,Nt,se,ee)}}function qi(w,V,Z,J,H,Mt){w.onBeforeRender(v,V,Z,J,H,Mt),w.modelViewMatrix.multiplyMatrices(Z.matrixWorldInverse,w.matrixWorld),w.normalMatrix.getNormalMatrix(w.modelViewMatrix),H.onBeforeRender(v,V,Z,J,w,Mt),H.transparent===!0&&H.side===Ge&&H.forceSinglePass===!1?(H.side=nn,H.needsUpdate=!0,v.renderBufferDirect(Z,V,J,H,w,Mt),H.side=ai,H.needsUpdate=!0,v.renderBufferDirect(Z,V,J,H,w,Mt),H.side=Ge):v.renderBufferDirect(Z,V,J,H,w,Mt),w.onAfterRender(v,V,Z,J,H,Mt)}function bi(w,V,Z){V.isScene!==!0&&(V=St);const J=dt.get(w),H=p.state.lights,Mt=p.state.shadowsArray,Pt=H.state.version,Vt=Y.getParameters(w,H.state,Mt,V,Z),Nt=Y.getProgramCacheKey(Vt);let ee=J.programs;J.environment=w.isMeshStandardMaterial?V.environment:null,J.fog=V.fog,J.envMap=(w.isMeshStandardMaterial?Kt:Ht).get(w.envMap||J.environment),J.envMapRotation=J.environment!==null&&w.envMap===null?V.environmentRotation:w.envMapRotation,ee===void 0&&(w.addEventListener("dispose",U),ee=new Map,J.programs=ee);let se=ee.get(Nt);if(se!==void 0){if(J.currentProgram===se&&J.lightsStateVersion===Pt)return Ns(w,Vt),se}else Vt.uniforms=Y.getUniforms(w),w.onBeforeCompile(Vt,v),se=Y.acquireProgram(Vt,Nt),ee.set(Nt,se),J.uniforms=Vt.uniforms;const qt=J.uniforms;return(!w.isShaderMaterial&&!w.isRawShaderMaterial||w.clipping===!0)&&(qt.clippingPlanes=pt.uniform),Ns(w,Vt),J.needsLights=kh(w),J.lightsStateVersion=Pt,J.needsLights&&(qt.ambientLightColor.value=H.state.ambient,qt.lightProbe.value=H.state.probe,qt.directionalLights.value=H.state.directional,qt.directionalLightShadows.value=H.state.directionalShadow,qt.spotLights.value=H.state.spot,qt.spotLightShadows.value=H.state.spotShadow,qt.rectAreaLights.value=H.state.rectArea,qt.ltc_1.value=H.state.rectAreaLTC1,qt.ltc_2.value=H.state.rectAreaLTC2,qt.pointLights.value=H.state.point,qt.pointLightShadows.value=H.state.pointShadow,qt.hemisphereLights.value=H.state.hemi,qt.directionalShadowMap.value=H.state.directionalShadowMap,qt.directionalShadowMatrix.value=H.state.directionalShadowMatrix,qt.spotShadowMap.value=H.state.spotShadowMap,qt.spotLightMatrix.value=H.state.spotLightMatrix,qt.spotLightMap.value=H.state.spotLightMap,qt.pointShadowMap.value=H.state.pointShadowMap,qt.pointShadowMatrix.value=H.state.pointShadowMatrix),J.currentProgram=se,J.uniformsList=null,se}function Yi(w){if(w.uniformsList===null){const V=w.currentProgram.getUniforms();w.uniformsList=da.seqWithValue(V.seq,w.uniforms)}return w.uniformsList}function Ns(w,V){const Z=dt.get(w);Z.outputColorSpace=V.outputColorSpace,Z.batching=V.batching,Z.batchingColor=V.batchingColor,Z.instancing=V.instancing,Z.instancingColor=V.instancingColor,Z.instancingMorph=V.instancingMorph,Z.skinning=V.skinning,Z.morphTargets=V.morphTargets,Z.morphNormals=V.morphNormals,Z.morphColors=V.morphColors,Z.morphTargetsCount=V.morphTargetsCount,Z.numClippingPlanes=V.numClippingPlanes,Z.numIntersection=V.numClipIntersection,Z.vertexAlphas=V.vertexAlphas,Z.vertexTangents=V.vertexTangents,Z.toneMapping=V.toneMapping}function zh(w,V,Z,J,H){V.isScene!==!0&&(V=St),bt.resetTextureUnits();const Mt=V.fog,Pt=J.isMeshStandardMaterial?V.environment:null,Vt=L===null?v.outputColorSpace:L.isXRRenderTarget===!0?L.texture.colorSpace:ws,Nt=(J.isMeshStandardMaterial?Kt:Ht).get(J.envMap||Pt),ee=J.vertexColors===!0&&!!Z.attributes.color&&Z.attributes.color.itemSize===4,se=!!Z.attributes.tangent&&(!!J.normalMap||J.anisotropy>0),qt=!!Z.morphAttributes.position,pe=!!Z.morphAttributes.normal,Se=!!Z.morphAttributes.color;let Ne=vi;J.toneMapped&&(L===null||L.isXRRenderTarget===!0)&&(Ne=v.toneMapping);const Pe=Z.morphAttributes.position||Z.morphAttributes.normal||Z.morphAttributes.color,Ae=Pe!==void 0?Pe.length:0,Jt=dt.get(J),De=p.state.lights;if(te===!0&&(X===!0||w!==y)){const rn=w===y&&J.id===S;pt.setState(J,w,rn)}let _e=!1;J.version===Jt.__version?(Jt.needsLights&&Jt.lightsStateVersion!==De.state.version||Jt.outputColorSpace!==Vt||H.isBatchedMesh&&Jt.batching===!1||!H.isBatchedMesh&&Jt.batching===!0||H.isBatchedMesh&&Jt.batchingColor===!0&&H.colorTexture===null||H.isBatchedMesh&&Jt.batchingColor===!1&&H.colorTexture!==null||H.isInstancedMesh&&Jt.instancing===!1||!H.isInstancedMesh&&Jt.instancing===!0||H.isSkinnedMesh&&Jt.skinning===!1||!H.isSkinnedMesh&&Jt.skinning===!0||H.isInstancedMesh&&Jt.instancingColor===!0&&H.instanceColor===null||H.isInstancedMesh&&Jt.instancingColor===!1&&H.instanceColor!==null||H.isInstancedMesh&&Jt.instancingMorph===!0&&H.morphTexture===null||H.isInstancedMesh&&Jt.instancingMorph===!1&&H.morphTexture!==null||Jt.envMap!==Nt||J.fog===!0&&Jt.fog!==Mt||Jt.numClippingPlanes!==void 0&&(Jt.numClippingPlanes!==pt.numPlanes||Jt.numIntersection!==pt.numIntersection)||Jt.vertexAlphas!==ee||Jt.vertexTangents!==se||Jt.morphTargets!==qt||Jt.morphNormals!==pe||Jt.morphColors!==Se||Jt.toneMapping!==Ne||Jt.morphTargetsCount!==Ae)&&(_e=!0):(_e=!0,Jt.__version=J.version);let gn=Jt.currentProgram;_e===!0&&(gn=bi(J,V,H));let Zi=!1,vn=!1,Fs=!1;const Ie=gn.getUniforms(),bn=Jt.uniforms;if(nt.useProgram(gn.program)&&(Zi=!0,vn=!0,Fs=!0),J.id!==S&&(S=J.id,vn=!0),Zi||y!==w){nt.buffers.depth.getReversed()&&w.reversedDepth!==!0&&(w._reversedDepth=!0,w.updateProjectionMatrix()),Ie.setValue(D,"projectionMatrix",w.projectionMatrix),Ie.setValue(D,"viewMatrix",w.matrixWorldInverse);const dn=Ie.map.cameraPosition;dn!==void 0&&dn.setValue(D,wt.setFromMatrixPosition(w.matrixWorld)),rt.logarithmicDepthBuffer&&Ie.setValue(D,"logDepthBufFC",2/(Math.log(w.far+1)/Math.LN2)),(J.isMeshPhongMaterial||J.isMeshToonMaterial||J.isMeshLambertMaterial||J.isMeshBasicMaterial||J.isMeshStandardMaterial||J.isShaderMaterial)&&Ie.setValue(D,"isOrthographic",w.isOrthographicCamera===!0),y!==w&&(y=w,vn=!0,Fs=!0)}if(H.isSkinnedMesh){Ie.setOptional(D,H,"bindMatrix"),Ie.setOptional(D,H,"bindMatrixInverse");const rn=H.skeleton;rn&&(rn.boneTexture===null&&rn.computeBoneTexture(),Ie.setValue(D,"boneTexture",rn.boneTexture,bt))}H.isBatchedMesh&&(Ie.setOptional(D,H,"batchingTexture"),Ie.setValue(D,"batchingTexture",H._matricesTexture,bt),Ie.setOptional(D,H,"batchingIdTexture"),Ie.setValue(D,"batchingIdTexture",H._indirectTexture,bt),Ie.setOptional(D,H,"batchingColorTexture"),H._colorsTexture!==null&&Ie.setValue(D,"batchingColorTexture",H._colorsTexture,bt));const wn=Z.morphAttributes;if((wn.position!==void 0||wn.normal!==void 0||wn.color!==void 0)&&vt.update(H,Z,gn),(vn||Jt.receiveShadow!==H.receiveShadow)&&(Jt.receiveShadow=H.receiveShadow,Ie.setValue(D,"receiveShadow",H.receiveShadow)),J.isMeshGouraudMaterial&&J.envMap!==null&&(bn.envMap.value=Nt,bn.flipEnvMap.value=Nt.isCubeTexture&&Nt.isRenderTargetTexture===!1?-1:1),J.isMeshStandardMaterial&&J.envMap===null&&V.environment!==null&&(bn.envMapIntensity.value=V.environmentIntensity),vn&&(Ie.setValue(D,"toneMappingExposure",v.toneMappingExposure),Jt.needsLights&&Bh(bn,Fs),Mt&&J.fog===!0&&ut.refreshFogUniforms(bn,Mt),ut.refreshMaterialUniforms(bn,J,z,it,p.state.transmissionRenderTarget[w.id]),da.upload(D,Yi(Jt),bn,bt)),J.isShaderMaterial&&J.uniformsNeedUpdate===!0&&(da.upload(D,Yi(Jt),bn,bt),J.uniformsNeedUpdate=!1),J.isSpriteMaterial&&Ie.setValue(D,"center",H.center),Ie.setValue(D,"modelViewMatrix",H.modelViewMatrix),Ie.setValue(D,"normalMatrix",H.normalMatrix),Ie.setValue(D,"modelMatrix",H.matrixWorld),J.isShaderMaterial||J.isRawShaderMaterial){const rn=J.uniformsGroups;for(let dn=0,Na=rn.length;dn<Na;dn++){const wi=rn[dn];Qt.update(wi,gn),Qt.bind(wi,gn)}}return gn}function Bh(w,V){w.ambientLightColor.needsUpdate=V,w.lightProbe.needsUpdate=V,w.directionalLights.needsUpdate=V,w.directionalLightShadows.needsUpdate=V,w.pointLights.needsUpdate=V,w.pointLightShadows.needsUpdate=V,w.spotLights.needsUpdate=V,w.spotLightShadows.needsUpdate=V,w.rectAreaLights.needsUpdate=V,w.hemisphereLights.needsUpdate=V}function kh(w){return w.isMeshLambertMaterial||w.isMeshToonMaterial||w.isMeshPhongMaterial||w.isMeshStandardMaterial||w.isShadowMaterial||w.isShaderMaterial&&w.lights===!0}this.getActiveCubeFace=function(){return E},this.getActiveMipmapLevel=function(){return P},this.getRenderTarget=function(){return L},this.setRenderTargetTextures=function(w,V,Z){const J=dt.get(w);J.__autoAllocateDepthBuffer=w.resolveDepthBuffer===!1,J.__autoAllocateDepthBuffer===!1&&(J.__useRenderToTexture=!1),dt.get(w.texture).__webglTexture=V,dt.get(w.depthTexture).__webglTexture=J.__autoAllocateDepthBuffer?void 0:Z,J.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(w,V){const Z=dt.get(w);Z.__webglFramebuffer=V,Z.__useDefaultFramebuffer=V===void 0};const Vh=D.createFramebuffer();this.setRenderTarget=function(w,V=0,Z=0){L=w,E=V,P=Z;let J=!0,H=null,Mt=!1,Pt=!1;if(w){const Nt=dt.get(w);if(Nt.__useDefaultFramebuffer!==void 0)nt.bindFramebuffer(D.FRAMEBUFFER,null),J=!1;else if(Nt.__webglFramebuffer===void 0)bt.setupRenderTarget(w);else if(Nt.__hasExternalTextures)bt.rebindTextures(w,dt.get(w.texture).__webglTexture,dt.get(w.depthTexture).__webglTexture);else if(w.depthBuffer){const qt=w.depthTexture;if(Nt.__boundDepthTexture!==qt){if(qt!==null&&dt.has(qt)&&(w.width!==qt.image.width||w.height!==qt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");bt.setupDepthRenderbuffer(w)}}const ee=w.texture;(ee.isData3DTexture||ee.isDataArrayTexture||ee.isCompressedArrayTexture)&&(Pt=!0);const se=dt.get(w).__webglFramebuffer;w.isWebGLCubeRenderTarget?(Array.isArray(se[V])?H=se[V][Z]:H=se[V],Mt=!0):w.samples>0&&bt.useMultisampledRTT(w)===!1?H=dt.get(w).__webglMultisampledFramebuffer:Array.isArray(se)?H=se[Z]:H=se,R.copy(w.viewport),N.copy(w.scissor),W=w.scissorTest}else R.copy(ft).multiplyScalar(z).floor(),N.copy(It).multiplyScalar(z).floor(),W=Bt;if(Z!==0&&(H=Vh),nt.bindFramebuffer(D.FRAMEBUFFER,H)&&J&&nt.drawBuffers(w,H),nt.viewport(R),nt.scissor(N),nt.setScissorTest(W),Mt){const Nt=dt.get(w.texture);D.framebufferTexture2D(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_CUBE_MAP_POSITIVE_X+V,Nt.__webglTexture,Z)}else if(Pt){const Nt=V;for(let ee=0;ee<w.textures.length;ee++){const se=dt.get(w.textures[ee]);D.framebufferTextureLayer(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0+ee,se.__webglTexture,Z,Nt)}}else if(w!==null&&Z!==0){const Nt=dt.get(w.texture);D.framebufferTexture2D(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,Nt.__webglTexture,Z)}S=-1},this.readRenderTargetPixels=function(w,V,Z,J,H,Mt,Pt,Vt=0){if(!(w&&w.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Nt=dt.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&Pt!==void 0&&(Nt=Nt[Pt]),Nt){nt.bindFramebuffer(D.FRAMEBUFFER,Nt);try{const ee=w.textures[Vt],se=ee.format,qt=ee.type;if(!rt.textureFormatReadable(se)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!rt.textureTypeReadable(qt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}V>=0&&V<=w.width-J&&Z>=0&&Z<=w.height-H&&(w.textures.length>1&&D.readBuffer(D.COLOR_ATTACHMENT0+Vt),D.readPixels(V,Z,J,H,Ut.convert(se),Ut.convert(qt),Mt))}finally{const ee=L!==null?dt.get(L).__webglFramebuffer:null;nt.bindFramebuffer(D.FRAMEBUFFER,ee)}}},this.readRenderTargetPixelsAsync=async function(w,V,Z,J,H,Mt,Pt,Vt=0){if(!(w&&w.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Nt=dt.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&Pt!==void 0&&(Nt=Nt[Pt]),Nt)if(V>=0&&V<=w.width-J&&Z>=0&&Z<=w.height-H){nt.bindFramebuffer(D.FRAMEBUFFER,Nt);const ee=w.textures[Vt],se=ee.format,qt=ee.type;if(!rt.textureFormatReadable(se))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!rt.textureTypeReadable(qt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const pe=D.createBuffer();D.bindBuffer(D.PIXEL_PACK_BUFFER,pe),D.bufferData(D.PIXEL_PACK_BUFFER,Mt.byteLength,D.STREAM_READ),w.textures.length>1&&D.readBuffer(D.COLOR_ATTACHMENT0+Vt),D.readPixels(V,Z,J,H,Ut.convert(se),Ut.convert(qt),0);const Se=L!==null?dt.get(L).__webglFramebuffer:null;nt.bindFramebuffer(D.FRAMEBUFFER,Se);const Ne=D.fenceSync(D.SYNC_GPU_COMMANDS_COMPLETE,0);return D.flush(),await Yf(D,Ne,4),D.bindBuffer(D.PIXEL_PACK_BUFFER,pe),D.getBufferSubData(D.PIXEL_PACK_BUFFER,0,Mt),D.deleteBuffer(pe),D.deleteSync(Ne),Mt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(w,V=null,Z=0){const J=Math.pow(2,-Z),H=Math.floor(w.image.width*J),Mt=Math.floor(w.image.height*J),Pt=V!==null?V.x:0,Vt=V!==null?V.y:0;bt.setTexture2D(w,0),D.copyTexSubImage2D(D.TEXTURE_2D,Z,0,0,Pt,Vt,H,Mt),nt.unbindTexture()};const Hh=D.createFramebuffer(),Gh=D.createFramebuffer();this.copyTextureToTexture=function(w,V,Z=null,J=null,H=0,Mt=null){Mt===null&&(H!==0?(hr("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),Mt=H,H=0):Mt=0);let Pt,Vt,Nt,ee,se,qt,pe,Se,Ne;const Pe=w.isCompressedTexture?w.mipmaps[Mt]:w.image;if(Z!==null)Pt=Z.max.x-Z.min.x,Vt=Z.max.y-Z.min.y,Nt=Z.isBox3?Z.max.z-Z.min.z:1,ee=Z.min.x,se=Z.min.y,qt=Z.isBox3?Z.min.z:0;else{const wn=Math.pow(2,-H);Pt=Math.floor(Pe.width*wn),Vt=Math.floor(Pe.height*wn),w.isDataArrayTexture?Nt=Pe.depth:w.isData3DTexture?Nt=Math.floor(Pe.depth*wn):Nt=1,ee=0,se=0,qt=0}J!==null?(pe=J.x,Se=J.y,Ne=J.z):(pe=0,Se=0,Ne=0);const Ae=Ut.convert(V.format),Jt=Ut.convert(V.type);let De;V.isData3DTexture?(bt.setTexture3D(V,0),De=D.TEXTURE_3D):V.isDataArrayTexture||V.isCompressedArrayTexture?(bt.setTexture2DArray(V,0),De=D.TEXTURE_2D_ARRAY):(bt.setTexture2D(V,0),De=D.TEXTURE_2D),D.pixelStorei(D.UNPACK_FLIP_Y_WEBGL,V.flipY),D.pixelStorei(D.UNPACK_PREMULTIPLY_ALPHA_WEBGL,V.premultiplyAlpha),D.pixelStorei(D.UNPACK_ALIGNMENT,V.unpackAlignment);const _e=D.getParameter(D.UNPACK_ROW_LENGTH),gn=D.getParameter(D.UNPACK_IMAGE_HEIGHT),Zi=D.getParameter(D.UNPACK_SKIP_PIXELS),vn=D.getParameter(D.UNPACK_SKIP_ROWS),Fs=D.getParameter(D.UNPACK_SKIP_IMAGES);D.pixelStorei(D.UNPACK_ROW_LENGTH,Pe.width),D.pixelStorei(D.UNPACK_IMAGE_HEIGHT,Pe.height),D.pixelStorei(D.UNPACK_SKIP_PIXELS,ee),D.pixelStorei(D.UNPACK_SKIP_ROWS,se),D.pixelStorei(D.UNPACK_SKIP_IMAGES,qt);const Ie=w.isDataArrayTexture||w.isData3DTexture,bn=V.isDataArrayTexture||V.isData3DTexture;if(w.isDepthTexture){const wn=dt.get(w),rn=dt.get(V),dn=dt.get(wn.__renderTarget),Na=dt.get(rn.__renderTarget);nt.bindFramebuffer(D.READ_FRAMEBUFFER,dn.__webglFramebuffer),nt.bindFramebuffer(D.DRAW_FRAMEBUFFER,Na.__webglFramebuffer);for(let wi=0;wi<Nt;wi++)Ie&&(D.framebufferTextureLayer(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,dt.get(w).__webglTexture,H,qt+wi),D.framebufferTextureLayer(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,dt.get(V).__webglTexture,Mt,Ne+wi)),D.blitFramebuffer(ee,se,Pt,Vt,pe,Se,Pt,Vt,D.DEPTH_BUFFER_BIT,D.NEAREST);nt.bindFramebuffer(D.READ_FRAMEBUFFER,null),nt.bindFramebuffer(D.DRAW_FRAMEBUFFER,null)}else if(H!==0||w.isRenderTargetTexture||dt.has(w)){const wn=dt.get(w),rn=dt.get(V);nt.bindFramebuffer(D.READ_FRAMEBUFFER,Hh),nt.bindFramebuffer(D.DRAW_FRAMEBUFFER,Gh);for(let dn=0;dn<Nt;dn++)Ie?D.framebufferTextureLayer(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,wn.__webglTexture,H,qt+dn):D.framebufferTexture2D(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,wn.__webglTexture,H),bn?D.framebufferTextureLayer(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,rn.__webglTexture,Mt,Ne+dn):D.framebufferTexture2D(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,rn.__webglTexture,Mt),H!==0?D.blitFramebuffer(ee,se,Pt,Vt,pe,Se,Pt,Vt,D.COLOR_BUFFER_BIT,D.NEAREST):bn?D.copyTexSubImage3D(De,Mt,pe,Se,Ne+dn,ee,se,Pt,Vt):D.copyTexSubImage2D(De,Mt,pe,Se,ee,se,Pt,Vt);nt.bindFramebuffer(D.READ_FRAMEBUFFER,null),nt.bindFramebuffer(D.DRAW_FRAMEBUFFER,null)}else bn?w.isDataTexture||w.isData3DTexture?D.texSubImage3D(De,Mt,pe,Se,Ne,Pt,Vt,Nt,Ae,Jt,Pe.data):V.isCompressedArrayTexture?D.compressedTexSubImage3D(De,Mt,pe,Se,Ne,Pt,Vt,Nt,Ae,Pe.data):D.texSubImage3D(De,Mt,pe,Se,Ne,Pt,Vt,Nt,Ae,Jt,Pe):w.isDataTexture?D.texSubImage2D(D.TEXTURE_2D,Mt,pe,Se,Pt,Vt,Ae,Jt,Pe.data):w.isCompressedTexture?D.compressedTexSubImage2D(D.TEXTURE_2D,Mt,pe,Se,Pe.width,Pe.height,Ae,Pe.data):D.texSubImage2D(D.TEXTURE_2D,Mt,pe,Se,Pt,Vt,Ae,Jt,Pe);D.pixelStorei(D.UNPACK_ROW_LENGTH,_e),D.pixelStorei(D.UNPACK_IMAGE_HEIGHT,gn),D.pixelStorei(D.UNPACK_SKIP_PIXELS,Zi),D.pixelStorei(D.UNPACK_SKIP_ROWS,vn),D.pixelStorei(D.UNPACK_SKIP_IMAGES,Fs),Mt===0&&V.generateMipmaps&&D.generateMipmap(De),nt.unbindTexture()},this.initRenderTarget=function(w){dt.get(w).__webglFramebuffer===void 0&&bt.setupRenderTarget(w)},this.initTexture=function(w){w.isCubeTexture?bt.setTextureCube(w,0):w.isData3DTexture?bt.setTexture3D(w,0):w.isDataArrayTexture||w.isCompressedArrayTexture?bt.setTexture2DArray(w,0):bt.setTexture2D(w,0),nt.unbindTexture()},this.resetState=function(){E=0,P=0,L=null,nt.reset(),Tt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Vn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const e=this.getContext();e.drawingBufferColorSpace=xe._getDrawingBufferColorSpace(t),e.unpackColorSpace=xe._getUnpackColorSpace()}}const iu={gold:16760906};function ia(n){const t=new Uint8Array(n.length*4);n.forEach((i,s)=>{t[s*4]=i,t[s*4+1]=i,t[s*4+2]=i,t[s*4+3]=255});const e=new Zu(t,n.length,1,Cn);return e.minFilter=un,e.magFilter=un,e.generateMipmaps=!1,e.needsUpdate=!0,e}const $t={soft:ia([58,112,176,228,255]),three:ia([64,150,232,255]),vivid:ia([38,110,190,255]),dark:ia([28,70,138,220])};function Yt(n=16777215,t={}){const{map:e=null,emissive:i=0,emissiveIntensity:s=1,transparent:r=!1,opacity:a=1,side:o=ai,flatShading:c=!1,vertexColors:l=!1,rim:h=12578815,rimStrength:u=.45,rimPower:f=2.6,ramp:d=$t.three,depthWrite:g=!0,alphaTest:_=0,fog:m=!0}=t,p=new ip({color:n,map:e,gradientMap:d,emissive:i,emissiveIntensity:s,transparent:r,opacity:a,side:o,vertexColors:l,depthWrite:g,alphaTest:_,fog:m});if(u>0){const b=new Zt(h),x={uRimColor:{value:b.clone()},uRimStrength:{value:u},uRimPower:{value:f}};p.userData.rim=x,p.userData.baseRimColor=b.clone(),p.userData.baseRimStrength=u,p.onBeforeCompile=v=>{Object.assign(v.uniforms,x),v.fragmentShader=v.fragmentShader.replace("#include <common>",`#include <common>
          uniform vec3 uRimColor;
          uniform float uRimStrength;
          uniform float uRimPower;`).replace("#include <opaque_fragment>",`{
            float rimFactor = 1.0 - clamp( dot( normalize( normal ), normalize( vViewPosition ) ), 0.0, 1.0 );
            outgoingLight += uRimColor * pow( rimFactor, uRimPower ) * uRimStrength;
          }
          #include <opaque_fragment>`)},p.customProgramCacheKey=()=>"aether-toon-rim-v2"}return p.userData.isToon=!0,p}function er(n,t={}){return new mn({color:n,toneMapped:!1,...t})}let _o=null;function Yv(){return _o||(_o=new mn({color:1313829,side:nn,fog:!1})),_o}function re(n,t=1.055){const e=new q(n.geometry,Yv());return e.scale.setScalar(t),e.castShadow=!1,e.receiveShadow=!1,e.userData.isOutline=!0,e.renderOrder=-1,n.add(e),n}function gh(n,t=!0,e=!0){return n.traverse(i=>{!i.isMesh||i.userData.isOutline||i.userData.noShadow||(i.castShadow=t,i.receiveShadow=e)}),n}function xs(n,t,e,i={}){const s=document.createElement("canvas");s.width=n,s.height=t;const r=s.getContext("2d");e(r,n,t);const a=new Ku(s);return a.colorSpace=cn,a.anisotropy=i.anisotropy??4,i.wrap&&(a.wrapS=rr,a.wrapT=rr),a.needsUpdate=!0,a}let sa=null;function Zv(){return sa||(sa=xs(128,128,(n,t,e)=>{const i=n.createRadialGradient(t/2,e/2,0,t/2,e/2,t/2);i.addColorStop(0,"rgba(255,255,255,1)"),i.addColorStop(.22,"rgba(255,255,255,0.72)"),i.addColorStop(.55,"rgba(255,255,255,0.2)"),i.addColorStop(1,"rgba(255,255,255,0)"),n.fillStyle=i,n.fillRect(0,0,t,e)}),sa)}function en(n,t=2,e=.8){const i=new Ac({map:Zv(),color:n,transparent:!0,opacity:e,blending:Fn,depthWrite:!1,toneMapped:!1}),s=new Yu(i);return s.scale.setScalar(t),s}function Ks(n,t,e){let i=(t-n+Math.PI)%(Math.PI*2)-Math.PI;return i<-Math.PI&&(i+=Math.PI*2),n+i*e}function Ce(n,t,e,i){return Wt.lerp(n,t,1-Math.exp(-e*i))}let pa=1592594996;function Js(){return pa=pa*1664525+1013904223>>>0,pa/4294967296}function ve(n,t){return n+(t-n)*Js()}function Kv(n=1592594996){pa=n>>>0}const zn=13.4,Jv=11.4;function $v(n,t){const e=(()=>{let h=918273;return()=>(h=h*1664525+1013904223>>>0,h/4294967296)})(),i=t/2;n.fillStyle="#caa77a",n.fillRect(0,0,t,t);const s=24;for(let h=0;h<s;h++){const u=h/s*Math.PI*2,f=(h+1)/s*Math.PI*2,d=["#d8b98b","#cfae80","#d2b184","#c7a274","#dcc095"];n.beginPath(),n.moveTo(i,i),n.arc(i,i,t,u,f),n.closePath(),n.fillStyle=d[h%d.length],n.fill()}for(const h of[.345,.46,.585,.715,.845,.94])n.beginPath(),n.arc(i,i,h*t,0,Math.PI*2),n.strokeStyle="rgba(88, 58, 43, 0.5)",n.lineWidth=t*.008,n.stroke(),n.beginPath(),n.arc(i,i,h*t+t*.008,0,Math.PI*2),n.strokeStyle="rgba(255, 238, 205, 0.25)",n.lineWidth=t*.004,n.stroke();for(let h=0;h<s;h++){const u=h/s*Math.PI*2+.06;n.beginPath(),n.moveTo(i+Math.cos(u)*.33*t,i+Math.sin(u)*.33*t),n.lineTo(i+Math.cos(u)*.985*t,i+Math.sin(u)*.985*t),n.strokeStyle="rgba(86, 56, 40, 0.38)",n.lineWidth=t*.006,n.stroke()}for(let h=0;h<2600;h++){const u=e()*t,f=e()*t,d=e()*t*.006+.5;n.fillStyle=e()>.5?"rgba(255,240,205,0.10)":"rgba(75,44,40,0.08)",n.beginPath(),n.arc(u,f,d,0,Math.PI*2),n.fill()}for(let h=0;h<26;h++){const u=e()*Math.PI*2,f=(.38+e()*.55)*t*.5,d=i+Math.cos(u)*f,g=i+Math.sin(u)*f,_=n.createRadialGradient(d,g,0,d,g,t*.09),m=e()>.5?"30,115,112":"255,221,170";_.addColorStop(0,`rgba(${m},0.15)`),_.addColorStop(1,`rgba(${m},0)`),n.fillStyle=_,n.fillRect(d-t*.1,g-t*.1,t*.2,t*.2)}n.lineCap="round";for(let h=0;h<18;h++){let u=e()*Math.PI*2,f=(.34+e()*.2)*i,d=i+Math.cos(u)*f,g=i+Math.sin(u)*f;n.beginPath(),n.moveTo(d,g);const _=3+Math.floor(e()*5);for(let m=0;m<_;m++){u+=(e()-.5)*1.1;const p=t*(.018+e()*.045),b=d+Math.cos(u)*p,x=g+Math.sin(u)*p,v=(d+b)/2+(e()-.5)*t*.016,T=(g+x)/2+(e()-.5)*t*.016;n.quadraticCurveTo(v,T,b,x),d=b,g=x}n.strokeStyle="rgba(72, 43, 39, 0.46)",n.lineWidth=t*.0045,n.stroke(),n.strokeStyle="rgba(255, 235, 196, 0.15)",n.lineWidth=t*.002,n.stroke()}const r=(h,u,f)=>{n.beginPath(),n.arc(i,i,h*t,0,Math.PI*2),n.strokeStyle=f,n.lineWidth=u*t,n.stroke()};r(.475,.04,"#0c525f"),r(.497,.012,"#f6bc55"),r(.452,.012,"#f6bc55"),r(.475,.008,"#2dc4cc");for(let h=0;h<48;h++){const u=h/48*Math.PI*2,f=i+Math.cos(u)*.475*t,d=i+Math.sin(u)*.475*t;n.save(),n.translate(f,d),n.rotate(u),n.fillStyle=h%4===0?"#ffe5a0":"#f0ac43",n.beginPath(),n.moveTo(t*.016,0),n.lineTo(0,-t*.008),n.lineTo(-t*.016,0),n.lineTo(0,t*.008),n.closePath(),n.fill(),n.restore()}for(let h=0;h<32;h++){const u=h/32*Math.PI*2+.04,f=.865*t*.5;n.save(),n.translate(i+Math.cos(u)*f,i+Math.sin(u)*f),n.rotate(u+Math.PI/2),n.strokeStyle=h%2===0?"rgba(17, 93, 101, 0.62)":"rgba(128, 66, 36, 0.46)",n.lineWidth=t*.0055,n.lineCap="round";const d=t*.017;switch(n.beginPath(),h%6){case 0:n.moveTo(-d,d),n.lineTo(0,-d),n.lineTo(d,d),n.moveTo(-d*.5,0),n.lineTo(d*.5,0);break;case 1:n.arc(0,0,d*.8,0,Math.PI*1.4),n.moveTo(0,-d),n.lineTo(0,d);break;case 2:n.moveTo(0,-d),n.lineTo(0,d),n.moveTo(-d*.8,-d*.3),n.lineTo(0,-d),n.lineTo(d*.8,-d*.3);break;case 3:n.moveTo(-d*.8,-d),n.lineTo(d*.8,-d),n.lineTo(-d*.8,d),n.lineTo(d*.8,d);break;case 4:n.arc(0,0,d*.75,0,Math.PI*2),n.moveTo(0,-d*1.3),n.lineTo(0,d*1.3);break;default:n.moveTo(-d,0),n.quadraticCurveTo(0,-d*1.4,d,0),n.quadraticCurveTo(0,d*1.4,-d,0)}n.stroke(),n.restore()}const a=.262*t;n.save(),n.translate(i,i),n.fillStyle="rgba(51, 29, 38, 0.32)",n.beginPath(),n.arc(t*.004,t*.006,a+t*.014,0,Math.PI*2),n.fill();const o=n.createRadialGradient(0,-a*.2,a*.1,0,0,a);o.addColorStop(0,"#1e6d78"),o.addColorStop(1,"#0a3c4e"),n.beginPath(),n.arc(0,0,a,0,Math.PI*2),n.fillStyle=o,n.fill(),n.lineWidth=t*.02,n.strokeStyle="#f5b94e",n.stroke(),n.lineWidth=t*.006,n.strokeStyle="#ffe7b0",n.beginPath(),n.arc(0,0,a-t*.017,0,Math.PI*2),n.stroke(),n.strokeStyle="rgba(125,249,255,0.5)",n.beginPath(),n.arc(0,0,a-t*.024,0,Math.PI*2),n.stroke();for(let h=0;h<64;h++){const u=h/64*Math.PI*2,f=a-(h%4===0?t*.035:t*.028),d=a-t*.02;n.beginPath(),n.moveTo(Math.cos(u)*f,Math.sin(u)*f),n.lineTo(Math.cos(u)*d,Math.sin(u)*d),n.strokeStyle="rgba(255, 224, 158, 0.7)",n.lineWidth=t*.003,n.stroke()}const c=32;for(let h=0;h<c;h++){const u=h/c*Math.PI*2,f=h%2===0,d=a*(f?.86:.58),g=Math.PI/c*.62;n.beginPath(),n.moveTo(Math.cos(u-g)*a*.3,Math.sin(u-g)*a*.3),n.lineTo(Math.cos(u)*d,Math.sin(u)*d),n.lineTo(Math.cos(u+g)*a*.3,Math.sin(u+g)*a*.3),n.closePath(),n.fillStyle=f?"#f7c45c":"#fbe5b6",n.fill(),n.strokeStyle="rgba(74, 42, 38, 0.5)",n.lineWidth=t*.0035,n.stroke()}n.beginPath(),n.arc(0,0,a*.36,0,Math.PI*2),n.fillStyle="#0c4d5c",n.fill(),n.strokeStyle="#ffd88a",n.lineWidth=t*.012,n.stroke(),n.beginPath(),n.arc(0,0,a*.22,0,Math.PI*2);const l=n.createRadialGradient(-a*.06,-a*.07,0,0,0,a*.23);l.addColorStop(0,"#f2ffff"),l.addColorStop(.35,"#7df9ff"),l.addColorStop(1,"#11849b"),n.fillStyle=l,n.fill(),n.strokeStyle="#e9544f",n.lineWidth=t*.008,n.stroke(),n.beginPath(),n.arc(0,0,a*.94,Math.PI*1.08,Math.PI*1.55),n.strokeStyle="rgba(255, 246, 218, 0.55)",n.lineWidth=t*.008,n.stroke(),n.restore()}function jv(n,t){const e=t/2;n.clearRect(0,0,t,t),n.translate(e,e),n.strokeStyle="#8ffaff",n.fillStyle="#8ffaff",n.shadowColor="#43e8ff",n.shadowBlur=10;const i=t*.42;n.lineWidth=2.5,n.beginPath(),n.arc(0,0,i,0,Math.PI*2),n.stroke(),n.lineWidth=1.2,n.beginPath(),n.arc(0,0,t*.355,0,Math.PI*2),n.stroke(),n.beginPath(),n.arc(0,0,t*.468,0,Math.PI*2),n.stroke();for(let s=0;s<20;s++){const r=s/20*Math.PI*2;n.save(),n.rotate(r),n.translate(0,-t*.39),n.lineWidth=2.2,n.lineCap="round";const a=t*.012;n.beginPath(),s%4===0?(n.moveTo(0,-a*1.3),n.lineTo(a*1.1,0),n.lineTo(0,a*1.3),n.lineTo(-a*1.1,0),n.closePath()):s%4===1?(n.moveTo(-a,a),n.lineTo(0,-a*1.2),n.lineTo(a,a)):s%4===2?(n.moveTo(0,-a*1.2),n.lineTo(0,a*1.2),n.moveTo(-a,-a*.4),n.lineTo(0,-a*1.2),n.lineTo(a,-a*.4)):(n.arc(0,0,a*.8,0,Math.PI*1.5),n.moveTo(a*.8,a),n.lineTo(-a*.7,a)),n.stroke(),n.restore()}for(let s=0;s<40;s++){const r=s/40*Math.PI*2+.08;n.beginPath(),n.moveTo(Math.cos(r)*t*.355,Math.sin(r)*t*.355),n.lineTo(Math.cos(r)*t*.335,Math.sin(r)*t*.335),n.strokeStyle="rgba(143,250,255,0.65)",n.lineWidth=1.6,n.stroke()}}function Qv(n,t,e){n.clearRect(0,0,t,e);const i=e*.14;n.beginPath(),n.moveTo(10,8),n.lineTo(t-10,8),n.lineTo(t-10,e-12),n.lineTo(t/2,e-i),n.lineTo(10,e-12),n.closePath();const s=n.createLinearGradient(0,0,0,e);s.addColorStop(0,"#126b79"),s.addColorStop(.55,"#0c4e63"),s.addColorStop(1,"#0a334c"),n.fillStyle=s,n.fill(),n.save(),n.clip();for(let o=0;o<e;o+=6)n.fillStyle=o%12===0?"rgba(255,255,255,0.035)":"rgba(0,0,0,0.045)",n.fillRect(0,o,t,2);n.strokeStyle="#f6b94c",n.lineWidth=9,n.strokeRect(15,15,t-30,e-30),n.strokeStyle="#ffe3a1",n.lineWidth=2,n.strokeRect(26,26,t-52,e-52),n.strokeStyle="rgba(255, 221, 150, 0.8)",n.lineWidth=5;for(let o=0;o<3;o++)n.beginPath(),n.moveTo(t*.28,62+o*16),n.lineTo(t/2,82+o*16),n.lineTo(t*.72,62+o*16),n.stroke();const r=t/2,a=e*.45;n.save(),n.translate(r,a),n.fillStyle="#f4b64c";for(let o=0;o<16;o++)n.save(),n.rotate(o/16*Math.PI*2),n.beginPath(),n.moveTo(0,-54),n.lineTo(11,-34),n.lineTo(-11,-34),n.closePath(),n.fill(),n.restore();n.beginPath(),n.arc(0,0,48,0,Math.PI*2),n.fillStyle="#f8cb6a",n.fill(),n.strokeStyle="#7c3b2c",n.lineWidth=5,n.stroke(),n.beginPath(),n.arc(0,0,31,0,Math.PI*2),n.fillStyle="#0c4e63",n.fill(),n.beginPath(),n.moveTo(0,-24),n.lineTo(18,0),n.lineTo(0,24),n.lineTo(-18,0),n.closePath(),n.fillStyle="#8ffaff",n.fill(),n.strokeStyle="#f5f2df",n.lineWidth=3,n.stroke(),n.restore(),n.fillStyle="#f1d18a",n.beginPath(),n.moveTo(r,a+78),n.lineTo(r+12,a+98),n.lineTo(r,e-92),n.lineTo(r-12,a+98),n.closePath(),n.fill(),n.fillStyle="#e95953",n.fillRect(r-30,a+92,60,10);for(const[o,c]of[[52,60],[t-52,60],[52,e-64],[t-52,e-64]])n.fillStyle="#ffe0a0",n.beginPath(),n.arc(o,c,5,0,Math.PI*2),n.fill();n.restore()}const t_=`
  varying vec3 vDir;
  void main() {
    vDir = normalize(position);
    vec4 pos = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
    gl_Position = pos.xyww;
  }
`,e_=`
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
`;function n_(n,t){Kv(24681357);const e=t.capabilities.maxTextureSize<6e3,i={flames:[],banners:[],shards:[],islands:[]},s=new C(.36,.17,-.92).normalize(),r=new C(11,23,-9),a={uTime:{value:0},uTop:{value:new Zt(463409)},uMid:{value:new Zt(3685517)},uHorizon:{value:new Zt(16748408)},uBelow:{value:new Zt(2234964)},uSun:{value:new Zt(16767395)},uSunDir:{value:s.clone()},uCloud:{value:new Zt(16762294)}},o=new q(new Re(1,40,24),new On({vertexShader:t_,fragmentShader:e_,uniforms:a,side:nn,depthWrite:!1,fog:!1,toneMapped:!1}));o.frustumCulled=!1,o.renderOrder=-1e3,n.add(o),n.fog=new Tc(14256006,46,155);const c=new ap(12180735,6177131,1.55);n.add(c);const l=new Ll(16769720,2.75);l.position.copy(r),l.target.position.set(0,0,0),l.castShadow=!0,l.shadow.mapSize.set(e?1024:2048,e?1024:2048),l.shadow.camera.left=-21,l.shadow.camera.right=21,l.shadow.camera.top=21,l.shadow.camera.bottom=-21,l.shadow.camera.near=2,l.shadow.camera.far=65,l.shadow.bias=-6e-4,l.shadow.normalBias=.035,l.shadow.radius=3.2,n.add(l,l.target);const h=new Ll(7911679,.65);h.position.set(-14,10,16),n.add(h);const u=new me;n.add(u);const f=xs(1024,1024,$v,{anisotropy:8});f.anisotropy=Math.min(8,t.capabilities.getMaxAnisotropy());const d=Yt(16777215,{map:f,rim:10414079,rimStrength:.08,ramp:$t.soft}),g=Yt(10253666,{rim:16762250,rimStrength:.28,ramp:$t.soft}),_=Yt(4863318,{rimStrength:0}),m=new we(zn,zn+.85,1.8,72,1,!1),p=new q(m,[g,d,_]);p.position.y=-.9,p.receiveShadow=!0,p.castShadow=!0,u.add(p);const b=Yt(1596006,{rim:9435903,rimStrength:.55,rimPower:2.1,ramp:$t.soft}),x=new q(new Oe(zn+.12,.28,8,96),b);x.rotation.x=Math.PI/2,x.position.y=.02,x.castShadow=!0,x.receiveShadow=!0,u.add(x);const v=Yt(iu.gold,{rim:16773568,rimStrength:.5,ramp:$t.soft}),T=new q(new Oe(zn-.42,.085,6,96),v);T.rotation.x=Math.PI/2,T.position.y=.045,T.receiveShadow=!0,u.add(T);const E=new He(.17,0),P=new Ml(E,v,36),L=new ke;for(let B=0;B<36;B++){const I=B/36*Math.PI*2;L.position.set(Math.cos(I)*(zn-.42),.07,Math.sin(I)*(zn-.42)),L.rotation.set(0,-I,0),L.scale.set(1,1.1,1),L.updateMatrix(),P.setMatrixAt(B,L.matrix)}P.receiveShadow=!0,u.add(P);const S=xs(512,512,jv,{anisotropy:4}),y=new mn({map:S,transparent:!0,opacity:.5,blending:Fn,depthWrite:!1,toneMapped:!1,color:10484991}),R=new q(new xi(21.6,21.6),y);R.rotation.x=-Math.PI/2,R.position.y=.035,R.renderOrder=2,u.add(R);const N=new mn({color:16735133,transparent:!0,opacity:0,blending:Fn,depthWrite:!1,toneMapped:!1}),W=new q(new si(zn-1.15,zn-.72,96),N);W.rotation.x=-Math.PI/2,W.position.y=.06,u.add(W);const $=Yt(9399142,{rim:16758154,rimStrength:.26,ramp:$t.soft,flatShading:!0}),K=Yt(5981801,{rim:13079295,rimStrength:.22,ramp:$t.soft,flatShading:!0}),tt=[];for(let B=0;B<3;B++){const I=new gs(1,0),k=I.attributes.position;for(let F=0;F<k.count;F++){const U=.82+Js()*.36;k.setXYZ(F,k.getX(F)*U,k.getY(F)*U,k.getZ(F)*U)}I.computeVertexNormals(),tt.push(I)}for(let B=0;B<22;B++){const I=B/22*Math.PI*2+ve(-.05,.05),k=zn+ve(.4,1.25),F=tt[B%tt.length],U=new q(F,B%3===0?K:$);U.position.set(Math.sin(I)*k,ve(-2.35,-.95),Math.cos(I)*k),U.scale.set(ve(1.25,2.05),ve(1.45,2.35),ve(1.25,2.05)),U.rotation.set(ve(0,3),ve(0,3),ve(0,3)),U.castShadow=!0,U.receiveShadow=!0,u.add(U)}{const B=new Ke(zn+.3,15,18,7,!0);B.rotateX(Math.PI),B.translate(0,-1.55-7.5,0);const I=B.attributes.position,k=[],F=new Zt(8413292),U=new Zt(3353439);for(let yt=0;yt<I.count;yt++){const Lt=I.getX(yt),oe=I.getY(yt),fe=I.getZ(yt),ge=Math.atan2(fe,Lt),Te=Wt.clamp((-oe-1.55)/15,0,1),Ye=1+.2*Math.sin(ge*3+Te*5)*Math.sin(Te*Math.PI)+.08*Math.sin(ge*7-Te*9);I.setX(yt,Lt*Ye),I.setZ(yt,fe*Ye);const fn=F.clone().lerp(U,Math.pow(Te,.7));k.push(fn.r,fn.g,fn.b)}B.setAttribute("color",new de(k,3)),B.computeVertexNormals();const j=Yt(16777215,{vertexColors:!0,flatShading:!0,rim:12619007,rimStrength:.34,rimPower:2,ramp:$t.soft}),ct=new q(B,j);ct.castShadow=!0,ct.receiveShadow=!0,u.add(ct)}const it=new He(.62,0);it.scale(.72,2,.72);const z=Yt(5826546,{emissive:1822429,emissiveIntensity:.9,rim:15269887,rimStrength:.9,rimPower:1.8,ramp:$t.vivid});for(let B=0;B<9;B++){const I=B/9*Math.PI*2+.3,k=ve(8.2,11.6),F=new q(it,z),U=ve(2.3,4.8);F.position.set(Math.cos(I)*k,-1.55-U,Math.sin(I)*k),F.rotation.set(ve(-.5,.5),ve(0,3),ve(-.5,.5)),F.scale.setScalar(ve(.8,1.55)),u.add(F);const j=en(5236991,3*F.scale.x,.5);j.position.copy(F.position),u.add(j),i.shards.push({mesh:F,base:F.position.clone(),phase:B*1.7,spin:.12+B%3*.05})}const lt=Yt(14927517,{rim:16759185,rimStrength:.42,rimPower:2.4,ramp:$t.soft}),_t=Yt(12557182,{rim:16762784,rimStrength:.3,ramp:$t.soft}),ft=Yt(1399399,{rim:9435903,rimStrength:.5,ramp:$t.soft}),It=15.35,Bt=[-1.17,-.7,-.23,.23,.7,1.17],le=[],te=5.25,X=(B,I,k=!1)=>{const F=new me;F.position.set(Math.sin(I)*It,0,Math.cos(I)*It),F.rotation.y=I+Math.PI,F.rotation.z=k?.045:0;const U=new q(new we(1.04,1.16,.42,8),_t);U.position.y=.21;const j=new q(new we(.86,.98,.34,8),ft);j.position.y=.58,j.rotation.y=Math.PI/8;const ct=k?3:4.3,yt=new q(new we(.53,.65,ct,10,4),lt);yt.position.y=.75+ct/2;const Lt=yt.geometry.attributes.position;for(let ge=0;ge<Lt.count;ge++){const Ye=(Lt.getY(ge)+ct/2)/ct,fn=1+Math.sin(Ye*Math.PI)*.05;Lt.setX(ge,Lt.getX(ge)*fn),Lt.setZ(ge,Lt.getZ(ge)*fn)}yt.geometry.computeVertexNormals();const oe=new q(new Oe(.63,.075,6,18),v);oe.rotation.x=Math.PI/2,oe.position.y=1.02;const fe=new q(new Oe(.57,.07,6,18),ft);if(fe.rotation.x=Math.PI/2,fe.position.y=4.32,[U,j,yt].forEach(ge=>{ge.castShadow=!0,ge.receiveShadow=!0,F.add(ge)}),F.add(oe,fe),k)for(let ge=0;ge<4;ge++){const Te=new q(new Pc(ve(.26,.44),0),lt);Te.position.set(ve(-.32,.32),3.82+ve(-.12,.2),ve(-.32,.32)),Te.rotation.set(ve(0,2),ve(0,2),ve(0,2)),Te.castShadow=!0,F.add(Te)}else{const ge=new q(new we(.92,.56,.48,8),_t);ge.position.y=5.06;const Te=new q(new we(1.04,.94,.26,8),ft);Te.position.y=5.42,Te.rotation.y=Math.PI/8;const Ye=new q(new He(.26,0),z);Ye.position.set(0,6.05,0),Ye.scale.set(.8,1.45,.8);const fn=en(B%2===0?7993087:16760938,1.8,.55);fn.position.copy(Ye.position),ge.castShadow=!0,Te.castShadow=!0,F.add(ge,Te,Ye,fn),i.shards.push({mesh:Ye,base:Ye.position.clone(),phase:B*2.1,spin:.6,local:!0})}return u.add(F),F};Bt.forEach((B,I)=>{const k=Math.PI+B;le.push(new C(Math.sin(k)*It,te,Math.cos(k)*It));const F=X(I,k,!1);if(I===1||I===4){const U=xs(256,512,Qv,{anisotropy:4}),j=Yt(16777215,{map:U,alphaTest:.35,side:Ge,rim:16769192,rimStrength:.35,ramp:$t.soft}),ct=new xi(1.32,2.72,4,10),yt=new q(ct,j);yt.position.set(0,3.25,.73),yt.castShadow=!0,yt.userData.noShadow=!1,F.add(yt);const Lt=new q(new we(.055,.055,1.62,8),v);Lt.rotation.z=Math.PI/2,Lt.position.set(0,4.66,.74),Lt.castShadow=!0,F.add(Lt);for(const oe of[-.8,.8]){const fe=new q(new Re(.11,10,8),v);fe.position.set(oe,4.66,.74),F.add(fe)}i.banners.push({mesh:yt,base:ct.attributes.position.array.slice(),phase:I*1.3})}}),[-2.06,2.06].forEach((B,I)=>X(10+I,Math.PI+B,!0));const st=Yt(14269588,{rim:16761754,rimStrength:.38,ramp:$t.soft}),wt=[[0,1],[1,2],[3,4],[4,5]];for(const[B,I]of wt){const k=new C(Math.sin(Math.PI+Bt[B])*It,te+.1,Math.cos(Math.PI+Bt[B])*It),F=new C(Math.sin(Math.PI+Bt[I])*It,te+.1,Math.cos(Math.PI+Bt[I])*It),j=k.distanceTo(F)/2,ct=k.clone().add(F).multiplyScalar(.5),yt=F.clone().sub(k),Lt=Math.atan2(-yt.z,yt.x),oe=new q(new Oe(j,.34,7,30,Math.PI),st);oe.position.copy(ct),oe.rotation.y=Lt,oe.castShadow=!0,oe.receiveShadow=!0,u.add(oe);const fe=new me;fe.position.set(ct.x,ct.y+j,ct.z),fe.rotation.y=Lt+Math.PI/2;const ge=new q(new we(.62,.62,.28,10),ft);ge.castShadow=!0;const Te=new q(new Oe(.48,.1,6,20),v),Ye=new q(new He(.3,0),z);Ye.scale.set(1,1.25,.7);const fn=en(8255999,2,.55);fe.add(ge,Te,Ye,fn),u.add(fe);for(const Us of[.42,Math.PI-.42]){const Si=new C(Math.cos(Us)*j,Math.sin(Us)*j,0);Si.applyAxisAngle(new C(0,1,0),Lt);const qi=new me;qi.position.copy(ct).add(Si);const bi=new q(new we(.035,.035,.75,5),Yt(6045752,{rimStrength:0}));bi.position.y=-.38;const Yi=new q(new He(.22,0),Yt(16761706,{emissive:16751933,emissiveIntensity:1.5,rim:16773312,rimStrength:1,ramp:$t.vivid}));Yi.scale.set(.85,1.3,.85),Yi.position.y=-.86;const Ns=en(16757854,1.9,.65);Ns.position.y=-.86,qi.add(bi,Yi,Ns),u.add(qi)}}const gt=new me;gt.position.set(0,10.5,-19),u.add(gt);const St=Yt(iu.gold,{rim:16773304,rimStrength:.8,ramp:$t.vivid}),Ot=Yt(10484991,{emissive:3597823,emissiveIntensity:1.8,rim:16777215,rimStrength:1,ramp:$t.vivid}),D=[{r:2.45,tube:.13,rx:0,rz:.35,speed:.22},{r:2,tube:.1,rx:1.1,rz:0,speed:-.34},{r:1.65,tube:.085,rx:.55,rz:1.2,speed:.5}].map(B=>{const I=new me,k=new q(new Oe(B.r,B.tube,8,48),St);return k.castShadow=!1,I.add(k),I.userData.cfg=B,I.rotation.set(B.rx,0,B.rz),gt.add(I),I}),ot=new q(new He(1.05,0),Ot);ot.scale.set(.82,1.45,.82),gt.add(ot);const at=en(7337215,7.5,.7);gt.add(at);const rt=new lh(7664383,26,22,2);gt.add(rt);const nt=new He(.12,0);for(let B=0;B<7;B++){const I=new q(nt,St),k=B/7*Math.PI*2;I.position.set(Math.cos(k)*(2.7+B%2*.5),Math.sin(k*2)*.6,Math.sin(k)*(2.7+B%2*.5)),gt.add(I),i.shards.push({mesh:I,base:I.position.clone(),phase:B*1.3,spin:.8,local:!1,orbit:{radius:2.8+B%2*.45,speed:.25+B*.035,offset:k,yAmp:.6,parent:gt,parentPos:gt.position}})}const xt=Yt(12556926,{rim:16763293,rimStrength:.32,ramp:$t.soft}),dt=new Ta([new mt(.16,0),new mt(.3,.08),new mt(.52,.28),new mt(.64,.56),new mt(.58,.61),new mt(.5,.5)].map(B=>new mt(B.x,B.y)),16);[.95,-.95,2.38,-2.38].forEach((B,I)=>{const k=new me,F=12.2;k.position.set(Math.sin(B)*F,0,Math.cos(B)*F),k.rotation.y=B+Math.PI;const U=new q(new we(.46,.62,.26,8),ft);U.position.y=.13;const j=new q(new we(.17,.28,.95,8),xt);j.position.y=.72;const ct=new q(new Oe(.25,.065,6,14),v);ct.rotation.x=Math.PI/2,ct.position.y=1.17;const yt=new q(dt,xt);yt.position.y=1.24,[U,j,yt].forEach(fe=>{fe.castShadow=!0,fe.receiveShadow=!0}),k.add(U,j,ct,yt);const Lt=new q(new Re(.48,12,6,0,Math.PI*2,0,Math.PI/2),er(16747069));Lt.scale.y=.3,Lt.position.y=1.78,k.add(Lt);const oe=vt(I===1||I===2?1.05:.85,5236991);oe.group.position.y=1.84,k.add(oe.group),i.flames.push(oe),u.add(k)});const Ht=Yt(8019056,{rim:14066431,rimStrength:.3,ramp:$t.soft,flatShading:!0}),Kt=Yt(3050372,{rim:11730930,rimStrength:.55,ramp:$t.soft}),A=Yt(14773095,{rim:16765872,rimStrength:.5,ramp:$t.soft}),M=Yt(5914453,{rim:16760992,rimStrength:.25,ramp:$t.soft});[{a:.65,r:22.5,y:-4.3,s:1.2},{a:1.55,r:25.5,y:-6,s:1.55},{a:2.45,r:21,y:-3.4,s:1},{a:3.45,r:24,y:-5.2,s:1.35},{a:4.35,r:20.5,y:-3,s:.92},{a:5.35,r:24.8,y:-5.6,s:1.45},{a:5.95,r:29,y:-7.4,s:1.75}].forEach((B,I)=>{const k=new me;k.position.set(Math.sin(B.a)*B.r,B.y,Math.cos(B.a)*B.r);const F=B.s,U=new q(new Ke(2.25*F,4.3*F,7,2),Ht);U.rotation.x=Math.PI,U.rotation.y=ve(0,2),U.position.y=-2.1*F,U.castShadow=!0,U.receiveShadow=!0;const j=new q(new we(2.15*F,2.3*F,.45*F,9),Kt);j.position.y=0,j.castShadow=!0,j.receiveShadow=!0,k.add(U,j);const ct=new q(new we(.15*F,.24*F,1.7*F,6),M);ct.position.set(.5*F,.95*F,-.25*F),ct.rotation.z=-.1,ct.castShadow=!0;const yt=new q(new gs(.82*F,1),A);yt.position.set(.72*F,2.05*F,-.25*F),yt.scale.set(1.15,.82,1),yt.castShadow=!0;const Lt=new q(new gs(.58*F,1),A);Lt.position.set(-.05*F,1.78*F,.1*F),Lt.castShadow=!0,k.add(ct,yt,Lt);const oe=new q(it,z);oe.position.set(-1.05*F,.72*F,.35*F),oe.scale.setScalar(.52*F),oe.rotation.z=.25,k.add(oe);const fe=en(7337215,1.8*F,.45);fe.position.copy(oe.position),k.add(fe),u.add(k),i.islands.push({group:k,baseY:B.y,phase:I*1.37,speed:.22+I*.025})});for(let B=0;B<7;B++){const I=B/7*Math.PI*2+.35,k=ve(16.4,18.6),F=new q(new He(ve(.32,.58),0),B%3===0?v:z),U=new C(Math.sin(I)*k,ve(2.4,6.8),Math.cos(I)*k);if(F.position.copy(U),F.scale.set(.75,1.65,.75),u.add(F),B%3!==0){const j=en(6746879,2.2,.45);j.position.copy(U),u.add(j),i.shards.push({mesh:F,glow:j,base:U,phase:B*2.2,spin:.5,bob:.35})}else i.shards.push({mesh:F,base:U,phase:B*2.2,spin:.5,bob:.35})}const Y=[],ut=[16769746,16763328,14267622,16758728,13219570],Q=new gs(1,1),zt=Yt(16777215,{rim:16770776,rimStrength:.26,rimPower:2,ramp:$t.soft,fog:!1}),pt=(B,I,k,F,U,j=0)=>{for(let ct=0;ct<U;ct++){const yt=U===1?0:ct/(U-1)-.5;Y.push({cx:B+yt*F*3+ve(-.5,.5)*F,cy:I+ve(-.25,.45)*F+Math.cos(yt*Math.PI)*F*.35,cz:k+ve(-.65,.65)*F,sx:F*ve(1.15,1.85),sy:F*ve(.55,.84),sz:F*ve(.85,1.25),phase:Js()*Math.PI*2,bob:ve(.12,.3),rot:Js()*Math.PI,drift:ve(-.015,.035)*(F*.7),color:ut[(ct+j)%ut.length]})}};pt(-18,-9,-7,2.9,5,0),pt(17,-10.5,-5,3.3,5,1),pt(-6,-13,19,3.1,5,2),pt(21,-8.3,12,2.4,4,3),pt(-23,-7,11,2.5,4,4),pt(7,-12.5,-22,3,5,0),pt(-9,-9.6,-25,2.3,4,1),pt(-44,9.5,-55,4.8,6,0),pt(23,6.5,-62,5.4,6,2),pt(55,11,-38,4.2,5,1),pt(-64,12.5,-8,5,5,3),pt(61,8,24,4.6,5,4),pt(-42,8.5,50,4.8,5,2),pt(2,13,-76,5.6,6,0),pt(38,16,-70,4.4,5,4);const Ct=new Ml(Q,zt,Y.length);Ct.frustumCulled=!1,Ct.castShadow=!1,Ct.receiveShadow=!1;const Ft=new Zt;Y.forEach((B,I)=>{Ct.setColorAt(I,Ft.setHex(B.color)),B.index=I}),Ct.instanceColor&&(Ct.instanceColor.needsUpdate=!0),u.add(Ct);function vt(B=1,I=5236991,k=!0){const F=new me,U=[];(k?[{c:I,h:1.05,r:.36,o:.62},{c:16765806,h:.74,r:.24,o:.8},{c:16774616,h:.42,r:.12,o:.95}]:[{c:I,h:1.05,r:.36,o:.66},{c:11074559,h:.72,r:.23,o:.82},{c:16777215,h:.4,r:.11,o:.95}]).forEach((yt,Lt)=>{const oe=new mn({color:yt.c,transparent:!0,opacity:yt.o,blending:Fn,depthWrite:!1,toneMapped:!1,side:Ge}),fe=new Ke(yt.r,yt.h,7,1,!0);fe.translate(0,yt.h/2,0);const ge=new q(fe,oe);ge.scale.setScalar(B),ge.userData={baseScale:B,baseOpacity:yt.o,phase:Lt*1.9},F.add(ge),U.push(ge)});const ct=en(7664383,2.6*B,.48);return ct.position.y=.42*B,F.add(ct),{group:F,layers:U,glow:ct,scale:B,phase:Js()*10}}const Et=new ye,Xt=new Rs,Ut=new qn,Tt=new C,Qt=new C;function O(B,I,k,F=0){o.position.copy(k.position),a.uTime.value=I,R.rotation.z=I*.035,y.opacity=.42+Math.sin(I*1.4)*.08+F*.08,N.opacity=Wt.lerp(N.opacity,F*(.17+Math.sin(I*3.2)*.08),1-Math.exp(-3*B)),W.scale.setScalar(1+Math.sin(I*3.2)*.006);for(const U of i.flames)U.group.rotation.y=I*1.6+U.phase,U.layers.forEach((j,ct)=>{const yt=1+Math.sin(I*(9+ct*2.3)+j.userData.phase)*.12+Math.sin(I*17.3+ct)*.06;j.scale.set(j.userData.baseScale*(1+Math.sin(I*7.1+ct+U.phase)*.08),j.userData.baseScale*yt,j.userData.baseScale),j.material.opacity=j.userData.baseOpacity*(.86+Math.sin(I*11+ct*2)*.14)}),U.glow.material.opacity=.4+Math.sin(I*8.2+U.phase)*.12;for(const U of i.banners){const j=U.mesh.geometry.attributes.position,ct=U.base;for(let yt=0;yt<j.count;yt++){const Lt=ct[yt*3],oe=ct[yt*3+1],fe=Wt.clamp((1.36-oe)/2.72,0,1),ge=Math.sin(I*2.1+oe*1.8+U.phase+Lt*.6)*.075*fe,Te=Math.sin(I*1.3+U.phase)*.05*fe;j.setZ(yt,ge),j.setX(yt,Lt+Math.sin(I*1.4+oe*1.2+U.phase)*.035*fe),j.setY(yt,oe+Te*.4)}j.needsUpdate=!0,U.mesh.geometry.computeVertexNormals()}for(const U of i.shards)if(U.orbit){const j=U.orbit,ct=I*j.speed+j.offset;U.mesh.position.set(Math.cos(ct)*j.radius,Math.sin(ct*2.1)*j.yAmp,Math.sin(ct)*j.radius),U.mesh.rotation.y+=B*.9}else U.mesh.rotation.y+=B*U.spin,U.bob&&(U.mesh.position.y=U.base.y+Math.sin(I*.8+U.phase)*U.bob,U.glow&&U.glow.position.copy(U.mesh.position)),U.local&&(U.mesh.position.y=U.base.y+Math.sin(I*1.6+U.phase)*.09);gt.position.y=10.5+Math.sin(I*.55)*.28,gt.rotation.y=I*.1,ot.rotation.y=I*.5,ot.scale.y=1.45+Math.sin(I*1.7)*.08,at.material.opacity=.6+Math.sin(I*1.7)*.1,D.forEach((U,j)=>{const ct=U.userData.cfg;U.rotation.z=ct.rz+Math.sin(I*ct.speed+j)*(j===0?.15:.7),U.rotation.x=ct.rx+Math.cos(I*ct.speed*.8+j)*.35});for(const U of i.islands)U.group.position.y=U.baseY+Math.sin(I*U.speed+U.phase)*.32,U.group.rotation.y=Math.sin(I*.11+U.phase)*.12;for(const U of Y){let ct=U.cx+I*U.drift%34;ct>70&&(ct-=68),Tt.set(ct,U.cy+Math.sin(I*.12+U.phase)*U.bob,U.cz+Math.cos(I*.08+U.phase)*.4),Ut.set(.15,U.rot+I*.006,0),Xt.setFromEuler(Ut),Qt.set(U.sx,U.sy,U.sz),Et.compose(Tt,Xt,Qt),Ct.setMatrixAt(U.index,Et)}Ct.instanceMatrix.needsUpdate=!0}return{update:O,getCrystalMaterial:()=>z,sunDir:s,keyLight:l,armillary:gt}}function i_(n,t,e){const i=n.createLinearGradient(0,0,0,e);i.addColorStop(0,"#d84a58"),i.addColorStop(.55,"#c23a51"),i.addColorStop(1,"#8f2749"),n.fillStyle=i,n.fillRect(0,0,t,e);for(let a=0;a<e;a+=8)n.fillStyle=a%16===0?"rgba(255,255,255,0.035)":"rgba(0,0,0,0.04)",n.fillRect(0,a,t,2);n.strokeStyle="#f6bf58",n.lineWidth=9,n.strokeRect(11,10,t-22,e-20),n.strokeStyle="rgba(255,236,180,0.75)",n.lineWidth=2.5,n.strokeRect(22,21,t-44,e-42);const s=t/2,r=e*.36;n.save(),n.translate(s,r),n.strokeStyle="#f7c766",n.fillStyle="#f7c766",n.lineWidth=6;for(let a=0;a<8;a++)n.save(),n.rotate(a/8*Math.PI*2),n.beginPath(),n.moveTo(0,-48),n.lineTo(13,-15),n.lineTo(0,0),n.lineTo(-13,-15),n.closePath(),a%2===0?n.fill():n.stroke(),n.restore();n.beginPath(),n.arc(0,0,22,0,Math.PI*2),n.fillStyle="#0f5868",n.fill(),n.strokeStyle="#ffe5a6",n.lineWidth=5,n.stroke(),n.beginPath(),n.arc(0,0,8,0,Math.PI*2),n.fillStyle="#8ffaff",n.fill(),n.restore(),n.strokeStyle="rgba(255, 205, 118, 0.55)",n.lineWidth=4;for(let a=0;a<4;a++){const o=e*.58+a*34;if(o>e-44)break;n.beginPath(),n.moveTo(s-52,o),n.quadraticCurveTo(s,o+22,s+52,o),n.stroke()}for(const a of[s-40,s+40])n.save(),n.translate(a,e-48),n.rotate(Math.PI/4),n.fillStyle="#f7c766",n.fillRect(-7,-7,14,14),n.restore()}function s_(){const n=new Ea;n.moveTo(-.105,0),n.lineTo(.105,0),n.lineTo(.135,.22),n.lineTo(.095,1.12),n.lineTo(0,1.46),n.lineTo(-.095,1.12),n.lineTo(-.135,.22),n.closePath();const t=new yr(n,{depth:.055,bevelEnabled:!0,bevelThickness:.02,bevelSize:.02,bevelSegments:1,steps:1});return t.translate(0,.2,-.0275),t}function r_(n=1){const t=new Ea;t.moveTo(0,-.1),t.quadraticCurveTo(.2,-.08,.45,.08),t.quadraticCurveTo(.66,.26,.86,.68),t.quadraticCurveTo(.58,.52,.38,.4),t.quadraticCurveTo(.3,.52,.16,.56),t.quadraticCurveTo(.2,.38,.02,.2),t.closePath();const e=new yr(t,{depth:.06,bevelEnabled:!0,bevelThickness:.02,bevelSize:.025,bevelSegments:1,steps:1});if(e.translate(0,0,-.03),n<0){if(e.scale(-1,1,1),e.index){const i=e.index.array;for(let s=0;s<i.length;s+=3){const r=i[s+1];i[s+1]=i[s+2],i[s+2]=r}e.index.needsUpdate=!0}else for(const i of Object.values(e.attributes)){const s=i.array,r=i.itemSize;for(let a=0;a<i.count;a+=3)for(let o=0;o<r;o++){const c=(a+1)*r+o,l=(a+2)*r+o,h=s[c];s[c]=s[l],s[l]=h}i.needsUpdate=!0}e.computeVertexNormals()}return e}function a_(n,t,e){n.clearRect(0,0,t,e),n.fillStyle="#f0b94f",n.fillRect(0,0,t,e),n.fillStyle="#0d5969",n.fillRect(8,0,t-16,e),n.fillStyle="#f6d486",n.fillRect(8,0,4,e),n.fillRect(t-12,0,4,e),n.save(),n.translate(t/2,e*.32),n.rotate(Math.PI/4),n.fillStyle="#f8c35c",n.fillRect(-15,-15,30,30),n.fillStyle="#8ffaff",n.fillRect(-7,-7,14,14),n.restore(),n.fillStyle="#f6c96e",n.beginPath(),n.moveTo(t/2,e*.56),n.lineTo(t-24,e*.72),n.lineTo(t/2,e*.92),n.lineTo(24,e*.72),n.closePath(),n.fill(),n.fillStyle="#c64b52",n.beginPath(),n.moveTo(t/2,e*.63),n.lineTo(t-44,e*.73),n.lineTo(t/2,e*.84),n.lineTo(44,e*.73),n.closePath(),n.fill()}function o_(){const n=new me,t=new me;n.add(t),n.scale.setScalar(.93);const e=[],i=I=>(e.push(I),I),s=i(Yt(1141370,{rim:8713983,rimStrength:.55,ramp:$t.three})),r=i(Yt(671829,{rim:6807538,rimStrength:.45,ramp:$t.three})),a=i(Yt(16048829,{rim:16764832,rimStrength:.5,ramp:$t.three})),o=i(Yt(14007703,{rim:16762258,rimStrength:.4,ramp:$t.three})),c=i(Yt(16760397,{rim:16774338,rimStrength:.58,rimPower:2.2,ramp:$t.vivid})),l=i(Yt(14257461,{rim:16766352,rimStrength:.5,ramp:$t.vivid})),h=i(Yt(4861510,{rim:14129151,rimStrength:.32,ramp:$t.soft})),u=i(Yt(14240600,{rim:16757654,rimStrength:.5,ramp:$t.three})),f=i(Yt(1381678,{rim:6777015,rimStrength:.35,ramp:$t.dark})),d=i(Yt(14154239,{emissive:2869734,emissiveIntensity:.55,rim:16777215,rimStrength:.95,rimPower:1.8,ramp:$t.vivid})),g=er(11468031),_=new mn({color:8255999,toneMapped:!1}),m=I=>{const k=new me;k.position.set(.215*I,.92,0);const F=new q(new mi(.155,.4,4,10),r);F.position.y=-.34,re(F,1.06);const U=new q(new Re(.165,12,8),a);U.scale.set(1,.92,1.08),U.position.set(0,-.58,.075),re(U,1.07);const j=new q(new mi(.16,.17,4,10),h);j.rotation.x=Math.PI/2,j.position.set(0,-.7,.085),re(j,1.06);const ct=new q(new Re(.165,12,8,0,Math.PI*2,0,Math.PI*.62),c);ct.scale.set(1,.72,1.15),ct.position.set(0,-.69,.23);const yt=new q(new we(.175,.16,.36,10),a);return yt.position.set(0,-.35,.035),re(yt,1.05),k.add(F,U,j,ct,yt),t.add(k),k},p=m(-1),b=m(1),x=new me;t.add(x);const v=new we(.43,.63,.6,12,2,!0);{const I=v.attributes.position;for(let k=0;k<I.count;k++){const F=I.getX(k),U=I.getY(k),j=I.getZ(k),ct=(.3-U)/.6,yt=Math.atan2(j,F),Lt=1+Math.sin(yt*6)*.055*ct;I.setX(k,F*Lt),I.setZ(k,j*Lt);const oe=Math.max(0,j/(Math.hypot(F,j)+1e-4));ct>.5&&I.setY(k,U-oe*.05+Math.abs(Math.sin(yt*3))*.025)}v.computeVertexNormals()}const T=i(Yt(940140,{rim:8320255,rimStrength:.46,ramp:$t.three,side:Ge})),E=new q(v,T);E.position.y=1.1,re(E,1.035),x.add(E);const P=new q(new Oe(.618,.045,6,28),c);P.rotation.x=Math.PI/2,P.position.y=.81,x.add(P);const L=new q(new mi(.405,.42,6,14),s);L.position.y=1.43,L.scale.set(1,1,.84),re(L,1.038),x.add(L);const S=new q(new Re(.405,16,10,0,Math.PI*2,0,Math.PI*.8),a);S.position.set(0,1.57,.13),S.scale.set(1.03,.95,.72),re(S,1.04),x.add(S);const y=new q(new He(.135,0),i(Yt(9435903,{emissive:3728639,emissiveIntensity:1.6,rim:16777215,rimStrength:1,ramp:$t.vivid})));y.scale.set(.85,1.25,.55),y.position.set(0,1.6,.435),x.add(y);const R=en(7337215,.85,.55);R.position.copy(y.position),x.add(R);const N=new q(new Oe(.17,.035,6,20),c);N.position.set(0,1.6,.425),x.add(N);const W=new q(new Oe(.435,.075,7,26),l);W.rotation.x=Math.PI/2,W.position.y=1.15,W.scale.set(1,1,.9),x.add(W);const $=new q(new we(.12,.12,.07,8),c);$.rotation.x=Math.PI/2,$.position.set(0,1.15,.43),x.add($);const K=xs(128,256,a_,{anisotropy:2}),tt=i(Yt(16777215,{map:K,rim:16765578,rimStrength:.3,side:Ge,ramp:$t.soft})),it=new xi(.34,.8,2,5);{const I=it.attributes.position;for(let k=0;k<I.count;k++){const F=I.getY(k);I.setZ(k,Math.sin((F+.4)*5.5)*.035+.02),I.setX(k,I.getX(k)+Math.sin((F+.4)*4)*.018)}it.computeVertexNormals()}const z=new q(it,tt);z.position.set(0,.76,.54),z.rotation.x=-.12,x.add(z);const lt=new q(new Oe(.25,.06,7,22),c);lt.rotation.x=Math.PI/2,lt.position.y=1.97,x.add(lt);const _t=new q(new we(.14,.17,.2,12),o);_t.position.y=2.02,x.add(_t);const ft=I=>{const k=new me;k.position.set(.54*I,1.82,0);const F=new q(new Re(.29,14,9,0,Math.PI*2,0,Math.PI*.62),c);F.scale.set(1.12,.8,1.04),F.rotation.z=-.28*I,re(F,1.06);const U=new q(new Oe(.29,.045,6,22),r);U.rotation.x=Math.PI/2,U.position.set(.03*I,-.085,0),U.scale.set(1.06,1,1);const j=new q(new Ke(.1,.3,6),l);return j.position.set(.14*I,.19,0),j.rotation.z=-.55*I,j.castShadow=!0,k.add(F,U,j),t.add(k),k};ft(-1),ft(1);const It=(I,k)=>{const F=new me;F.position.set(.56*I,1.74,0);const U=new q(new mi(.125,.27,4,10),r);U.position.y=-.25,re(U,1.07);const j=new q(new Re(.14,10,8),a);j.position.set(0,-.46,.015),re(j,1.06);const ct=new q(new mi(.135,.25,4,10),k);ct.position.y=-.65,re(ct,1.065);const yt=new q(new Oe(.145,.042,6,16),c);yt.rotation.x=Math.PI/2,yt.position.y=-.56;const Lt=new q(new Re(.155,10,8),l);return Lt.position.y=-.87,Lt.scale.set(.95,1.05,.95),re(Lt,1.06),F.add(U,j,ct,yt,Lt),t.add(F),F},Bt=It(-1,a),le=It(1,o),te=new me;te.position.set(-.1,-.6,.2),te.rotation.set(-.08,.38,.04);const X=i(Yt(1404027,{rim:9435903,rimStrength:.6,ramp:$t.three})),st=new q(new we(.43,.47,.085,12),[c,X,X]);st.rotation.x=Math.PI/2,re(st,1.055),te.add(st);const wt=new q(new Oe(.46,.055,6,26),c);wt.position.z=.03,te.add(wt);const gt=new q(new Re(.16,12,8),c);gt.scale.set(1,1,.62),gt.position.z=.09,re(gt,1.07),te.add(gt);const St=new q(new He(.085,0),i(Yt(10484991,{emissive:3926271,emissiveIntensity:1.6,rim:16777215,rimStrength:1,ramp:$t.vivid})));St.position.z=.19,St.scale.set(1,1.25,.5),te.add(St);const Ot=new me;for(let I=0;I<4;I++){const k=new q(new Ke(.06,.28,4),c),F=I/4*Math.PI*2+Math.PI/4;k.position.set(Math.cos(F)*.31,Math.sin(F)*.31,.06),k.rotation.z=F-Math.PI/2,Ot.add(k)}te.add(Ot),Bt.add(te);const ie=new me;ie.position.set(.02,-.86,.03),le.add(ie);const D=new q(new we(.065,.06,.38,8),r);D.position.y=.02,re(D,1.1);const ot=new q(new He(.115,0),c);ot.position.y=-.2,ot.scale.set(.9,1.1,.9),re(ot,1.08);const at=new q(new we(.068,.068,.52,8),c);at.rotation.z=Math.PI/2,at.position.y=.22,re(at,1.09);for(const I of[-.28,.28]){const k=new q(new Re(.082,8,6),c);k.position.set(I,.22,0),ie.add(k)}const rt=new q(s_(),d);re(rt,1.045);const nt=new q(new Ps(.038,.92,.084),_);nt.position.y=.82;const xt=en(7337215,1.5,.34);xt.position.set(0,.95,.02),ie.add(D,ot,at,rt,nt,xt);const dt=new ke;dt.position.set(0,1.62,0),ie.add(dt);const bt=new q(new we(.055,.035,.8,6),h);bt.position.set(-.48,1,-.06),bt.rotation.z=.42,x.add(bt);const Ht=new me;Ht.position.y=2.2,t.add(Ht);const Kt=new q(new Re(.315,18,14),a);Kt.scale.set(.98,1.04,.96),re(Kt,1.045),Ht.add(Kt);const A=new q(new Re(.31,14,8,0,Math.PI*2,0,Math.PI*.52),o);A.scale.set(1.02,.95,1.02),A.rotation.x=-.45,A.position.set(0,-.08,-.03),Ht.add(A);const M=new q(new Re(.275,16,10),f);M.scale.set(.9,.66,.46),M.position.set(0,-.01,.235),Ht.add(M);for(const I of[-1,1]){const k=new q(new Re(.052,10,6),g);k.scale.set(1.45,.64,.45),k.position.set(.1*I,.005,.345),k.rotation.z=I*.16,Ht.add(k);const F=en(8255999,.32,.85);F.position.set(.1*I,.01,.38),Ht.add(F)}for(const I of[-1,1]){const k=new q(new Re(.13,10,8),c);k.scale.set(.56,1.14,.72),k.position.set(.22*I,-.12,.18),k.rotation.z=I*-.25,k.castShadow=!0,Ht.add(k)}const G=new q(new Oe(.29,.038,6,24,Math.PI*1.28),c);G.rotation.set(.32,0,Math.PI-Math.PI*.14),G.position.set(0,.085,.055),Ht.add(G);const Y=new q(new He(.07,0),i(Yt(9435903,{emissive:3597823,emissiveIntensity:1.6,rim:16777215,rimStrength:1,ramp:$t.vivid})));Y.scale.set(.85,1.25,.6),Y.position.set(0,.115,.347),Ht.add(Y);const ut=i(Yt(16761682,{rim:16774340,rimStrength:.66,rimPower:2.1,ramp:$t.vivid,side:Ge}));for(const I of[-1,1]){const k=new q(r_(I),ut);k.position.set(.265*I,.04,-.04),k.rotation.set(.08,-.3*I,.12*I),re(k,1.05),Ht.add(k)}const Q=new me;Q.position.set(0,.27,-.02);const zt=[u,u,i(Yt(16096597,{rim:16769453,rimStrength:.55,ramp:$t.three})),c];[{x:0,y:.12,z:-.02,rx:-.2,sx:.78,sy:1.35,sz:1},{x:0,y:.24,z:-.17,rx:-.55,sx:.7,sy:1.35,sz:1.15},{x:0,y:.22,z:-.37,rx:-.95,sx:.6,sy:1.25,sz:1.25},{x:0,y:.08,z:-.54,rx:-1.25,sx:.42,sy:1.05,sz:1.2}].forEach((I,k)=>{const F=new q(new Re(.16,10,8),zt[k]);F.position.set(I.x,I.y,I.z),F.rotation.x=I.rx,F.scale.set(I.sx,I.sy,I.sz),re(F,1.055),Q.add(F)}),Ht.add(Q);const Ct=xs(256,384,i_,{anisotropy:4}),Ft=i(Yt(16777215,{map:Ct,side:Ge,rim:16757914,rimStrength:.42,ramp:$t.soft})),vt=new xi(1.12,1.62,6,11);vt.translate(0,-.81,0);const Et=new q(vt,Ft);Et.position.set(0,1.92,-.27),Et.rotation.x=.09,t.add(Et);const Xt=vt.attributes.position.array.slice(),Ut=new q(new Oe(.32,.055,6,20,Math.PI),c);Ut.rotation.set(Math.PI/2,0,Math.PI),Ut.position.set(0,1.94,-.22),Ut.scale.set(1.15,1,.8),t.add(Ut),gh(n,!0,!1);const Tt=new mn({color:8714239,transparent:!0,opacity:.55,blending:Fn,depthWrite:!1,side:Ge,toneMapped:!1}),Qt=new q(new si(.72,.86,40,1),Tt);Qt.rotation.x=-Math.PI/2,Qt.position.y=.045,Qt.renderOrder=3,n.add(Qt);const O=new q(new si(.56,.59,32),Tt.clone());return O.rotation.x=-Math.PI/2,O.position.y=.046,O.material.opacity=.35,n.add(O),{root:n,visual:t,torso:x,head:Ht,plume:Q,legL:p,legR:b,armL:Bt,armR:le,shield:te,swordGroup:ie,swordTip:dt,blade:rt,cape:Et,capeGeo:vt,capeBase:Xt,mats:e,ring:Qt,ringInner:O,chestGem:y,chestGemGlow:R,blinkEyes:[g],walkPhase:0,time:0,a:{legL:0,legR:0,armLrx:-.25,armLry:.05,armLrz:.32,armRrx:-.52,armRry:.25,armRrz:-.28,swordRx:.68,swordRy:0,swordRz:-.32,twist:0,lean:0,bob:0,hop:0,shieldRx:-.08}}}function ma(n,t,e){const{time:i=0,move:s=0,attack:r=null,dash:a=0,hurt:o=0,dead:c=0,victory:l=0,blocking:h=0}=e;n.time=i;const u=n.a,f=Wt.clamp;let d=0,g=0,_=-.52+Math.sin(i*1.6)*.035,m=.25,p=-.28,b=.68,x=0,v=-.32,T=-.25+Math.sin(i*1.6+.4)*.03,E=.05,P=.32,L=0,S=0,y=0,R=.12;if(s>.02&&!r&&a<=0){n.walkPhase+=t*(7.6+s*3.2);const z=Math.sin(n.walkPhase),lt=Math.cos(n.walkPhase),_t=f(s);S=z*.78*_t,y=-z*.78*_t,L=Math.abs(lt)*.065*_t,g=.11*_t,T=-.32-z*.45*_t,E=.05,P=.34,_=-.65-z*.34*_t,m=.2,p=-.33,b=.86+z*.12,v=-.25,R=.25+_t*.35}else!r&&a<=0&&(n.walkPhase+=t*2);if(r){const z=f(r.t/r.dur),lt=.2,_t=.56;let ft;if(z<lt){const Bt=z/lt;ft=.28*Bt*Bt}else if(z<_t){const Bt=(z-lt)/(_t-lt);ft=.28+.72*(1-Math.pow(1-Bt,2.6))}else ft=1-.1*((z-_t)/(1-_t));const It=r.combo||0;if(It===0)d=Wt.lerp(.62,-.72,ft),g=.16+.1*ft,_=Wt.lerp(-1.5,-1.25,ft),m=Wt.lerp(1,-.95,ft),p=-.35,b=Wt.lerp(.85,.25,ft),v=Wt.lerp(-1.05,-.22,ft),T=.3,E=-.5,P=.62,S=.32,y=-.26,L=.05;else if(It===1)d=Wt.lerp(-.68,.7,ft),g=.14+.1*ft,_=Wt.lerp(-1.35,-1.5,ft),m=Wt.lerp(-1,.95,ft),p=-.2,b=Wt.lerp(.35,.78,ft),v=Wt.lerp(-.7,-1,ft),T=.15,E=.35,P=.55,S=-.2,y=.34,L=.055;else{const Bt=f((z-.12)/.64);d=Bt*Bt*(3-2*Bt)*Math.PI*2,g=.1+Math.sin(z*Math.PI)*.08,_=-1.58,m=.25,p=-.5,b=.05,v=-1.42,T=-.65,E=-.4,P=.95,S=.24+Math.sin(z*24)*.35,y=-.24-Math.sin(z*24)*.35,L=Math.sin(f(z*1.1)*Math.PI)*.24,R=.6}}if(a>0&&(g=.62,L=-.12,_=.65,m=-.45,p=-.25,b=1.15,x=0,v=-.15,T=.65,E=.4,P=.42,S=.7,y=-.5,d=0,R=.95),o>0&&(g=-.38*f(o*2.4),d=.25*f(o*2),T=.15,_=-.2,L=.02),c>0&&(g=-1.25*f(c*1.7),L=-.2*f(c*2),_=-.1,T=.2,d=.3*f(c),S=.45,y=.15),l>0){const z=Math.sin(i*2.4)*.05;g=-.04,_=-2.55+z,m=.15,p=-.35,b=.12,v=-.1,T=-.05,P=.45,d=Math.sin(i*.8)*.09,L=Math.max(0,Math.sin(i*2.4))*.04}h>0&&(T=-1.25,E=.65,P=.2);const N=a>0?26:r?24:14;u.twist=Ce(u.twist,d,a>0?30:r&&(r.combo===2||c_(r))?26:22,t),u.lean=Ce(u.lean,g,N,t),u.hop=Ce(u.hop,L,N,t),u.armLrx=Ce(u.armLrx,T,N,t),u.armLry=Ce(u.armLry,E,N,t),u.armLrz=Ce(u.armLrz,P,N,t),u.armRrx=Ce(u.armRrx,_,N,t),u.armRry=Ce(u.armRry,m,N,t),u.armRrz=Ce(u.armRrz,p,N,t),u.swordRx=Ce(u.swordRx,b,N,t),u.swordRy=Ce(u.swordRy,x,N,t),u.swordRz=Ce(u.swordRz,v,a>0||r&&r.combo===2?26:19,t),u.legL=Ce(u.legL,S,r?22:15,t),u.legR=Ce(u.legR,y,r?22:15,t);const W=Math.sin(i*2)*.022;n.visual.position.y=u.hop+Math.abs(Math.sin(n.walkPhase))*.02+W*(s<.05&&!r?1:.3),n.visual.rotation.y=u.twist,n.visual.rotation.x=u.lean,n.visual.rotation.z=Math.sin(n.walkPhase)*.025*s+Math.sin(i*1.1)*.012,n.legL.rotation.x=u.legL,n.legR.rotation.x=u.legR,n.armL.rotation.set(u.armLrx,u.armLry,u.armLrz),n.armR.rotation.set(u.armRrx,u.armRry,u.armRrz),n.swordGroup.rotation.set(u.swordRx,u.swordRy,u.swordRz),n.head.rotation.y=-u.twist*.18+Math.sin(i*.9)*.03,n.head.rotation.x=-u.lean*.3+Math.sin(i*1.3)*.015,n.plume.rotation.x=Math.sin(i*2.2)*.045+s*.1-u.lean*.18+Math.sin(n.walkPhase*2)*.03*s,n.plume.rotation.z=Math.sin(i*1.5+.6)*.03;const $=n.capeGeo.attributes.position,K=n.capeBase,tt=1+Math.sin(i*.7)*.25;for(let z=0;z<$.count;z++){const lt=K[z*3],_t=K[z*3+1],ft=f(-_t/1.62),It=Math.sin(i*4.2-ft*4.4+lt*2.8)*.085*ft*tt,Bt=Math.sin(i*2.6-ft*6+lt*1.3)*.04*ft;$.setZ(z,-.02-ft*.12+It+Bt-R*ft*ft*.55),$.setX(z,lt*(1+ft*.1)+Math.sin(i*2.1-ft*3.2)*.03*ft)}$.needsUpdate=!0,n.capeGeo.computeVertexNormals();const it=r?1:0;if(n.blade.material.emissiveIntensity=.5+Math.sin(i*3.1)*.12+it*.7,n.chestGemGlow.material.opacity=.45+Math.sin(i*2.7)*.12,n.ring.material.opacity=.38+Math.sin(i*3)*.1+(a>0?.25:0),n.ring.rotation.z=i*.35,n.ringInner.rotation.z=-i*.55,n.ring.scale.setScalar(1+(a>0?.35:Math.sin(i*3)*.025)),o>.01)for(const z of n.mats){const lt=z.userData.rim;lt&&lt.uRimColor.value.copy(z.userData.baseRimColor).lerp(new Zt(16739197),f(o*3))}else if(n.wasHurt)for(const z of n.mats){const lt=z.userData.rim;lt&&lt.uRimColor.value.copy(z.userData.baseRimColor)}n.wasHurt=o>.01}function c_(n){if(!n)return!1;const t=n.t/n.dur;return t>.12&&t<.76}const vh={grunt:{name:"Gloomling",hp:46,speed:2.65,damage:10,radius:.64,barY:2.45,barWidth:1.05,range:1.75,windup:.5,recover:.55,cooldown:.9,lunge:3,score:100,essence:[1,2],hitSound:"hit"},stalker:{name:"Rift Stalker",hp:32,speed:3.85,damage:9,radius:.54,barY:3,barWidth:.95,range:2.35,windup:.36,recover:.5,cooldown:1.15,lunge:7,score:150,essence:[1,2],hitSound:"hit"},brute:{name:"Bulwark",hp:104,speed:1.85,damage:17,radius:.98,barY:3.3,barWidth:1.45,range:2.1,windup:.7,recover:.7,cooldown:1.15,lunge:2.2,score:250,essence:[2,3],hitSound:"hitHeavy"},boss:{name:"The Hollow Regent",hp:680,speed:2.05,damage:22,radius:1.42,barY:0,barWidth:0,range:3.1,windup:.85,recover:.85,cooldown:1,lunge:2.6,score:1500,essence:[8,10],hitSound:"hitHeavy"}},l_={grunt:{cloak:3481951,cloakDeep:2167614,trim:7030434,mask:15851462,accent:16732058,scale:new C(1,1,1)},stalker:{cloak:2106973,cloakDeep:1316669,trim:4148638,mask:14275566,accent:16733304,scale:new C(.8,1.13,.8)},brute:{cloak:2825033,cloakDeep:1707825,trim:8146575,mask:15652277,accent:16730994,scale:new C(1.28,1.23,1.2)},boss:{cloak:1840188,cloakDeep:1051431,trim:9332935,mask:16115663,accent:16727434,scale:new C(2.05,2.05,2.05)}};function u_(n){const t=[[.03,0],[.32,.03],[.47,.24],[.52,.58],[.5,.9],[.4,1.22],[.27,1.45],[.12,1.6],[0,1.66]],e=new Ta(t.map(([s,r])=>new mt(s,r)),n==="boss"?14:11),i=e.attributes.position;for(let s=0;s<i.count;s++){const r=i.getX(s),a=i.getY(s),o=i.getZ(s),c=Math.atan2(o,r);if(a<.3){const h=Math.pow(1-a/.3,1.15),u=Math.sin(c*5+.5)*.13+Math.sin(c*3-.8)*.08;i.setY(s,a+u*h);const f=1+Math.sin(c*4+.3)*.07*h;i.setX(s,r*f),i.setZ(s,o*f)}const l=1+Math.sin(c*6+a*1.2)*.032*Math.sin(a*2.2+.3);i.setX(s,i.getX(s)*l),i.setZ(s,i.getZ(s)*l)}return e.computeVertexNormals(),e}function ra(n,t,e,i={}){const{x:s=.23,y:r=1.54,z:a=.06,len:o=.42,radius:c=.075,spread:l=.5,sweep:h=-.18,curve:u=.35}=i,f=new me;f.position.set(s*e,r,a),f.rotation.set(h,0,-l*e);const d=new q(new Ke(c,o,6),t);d.position.y=o/2-.03,re(d,1.09);const g=new me;g.position.y=o-.06,g.rotation.z=-u*e;const _=o*.8,m=new q(new Ke(c*.62,_,6),t);return m.position.y=_/2-.02,re(m,1.1),g.add(m),f.add(d,g),n.add(f),f}function su(n,t,e,i,s,r){const a=e.armMat,o=new q(new mi(r==="brute"?.17:.115,.3,4,8),a);o.position.set(.02*t,-.24,.05),o.rotation.x=-.25,re(o,1.07),n.add(o);const c=new q(new Re(r==="brute"?.24:.145,10,8),i);if(c.position.set(.02*t,-.5,.1),r==="brute"&&c.scale.set(1.05,.95,1.05),re(c,1.07),n.add(c),r==="blades")for(let l=0;l<2;l++){const h=new q(new Ke(.065,.92,4),s);h.position.set(.02*t+l*.09*t,-.49,.52-l*.12),h.rotation.x=Math.PI/2-.25+l*.16,h.rotation.z=.12*t,h.scale.set(.75,1,.55),re(h,1.08),n.add(h)}else if(r==="fists")for(let l=0;l<3;l++){const h=new q(new Ke(.075,.22,5),i);h.position.set((l-1)*.12*t*.9,-.52,.3),h.rotation.x=Math.PI/2,n.add(h)}else{const l=r==="boss"?.38:.25;for(let h=-1;h<=1;h++){const u=new q(new Ke(r==="boss"?.055:.045,l,5),i);u.position.set(.02*t+h*.085,-.6,.2+Math.abs(h)*-.02),u.rotation.x=.95+Math.abs(h)*.16,u.rotation.z=-h*.22,re(u,1.08),n.add(u)}}}function h_(n,t,e){const i=s=>{const r=[new C(.17*s,1.46,.02),new C(.36*s,1.62,-.04),new C(.48*s,1.86,-.08),new C(.44*s,2.14,-.12),new C(.26*s,2.42,-.16),new C(.1*s,2.58,-.18)],a=[[new C(.44*s,1.82,-.07),new C(.64*s,1.9,-.08),new C(.8*s,2.06,-.1),new C(.88*s,2.32,-.12)],[new C(.47*s,2.02,-.1),new C(.68*s,2.16,-.12),new C(.78*s,2.42,-.14),new C(.72*s,2.68,-.16)],[new C(.34*s,2.28,-.14),new C(.48*s,2.52,-.17),new C(.44*s,2.78,-.18)]],o=(c,l,h)=>{const u=new ju(c),f=new Ic(u,14,1,6,!1),d=f.attributes.position,g=new C;for(let b=0;b<d.count;b++){const x=Math.floor(b/7),v=x/14,T=u.getPoint(Math.min(1,x/14)),P=new C().fromBufferAttribute(d,b).clone().sub(T),L=u.getTangent(Math.min(1,x/14));g.copy(T);const S=P.clone().addScaledVector(L,-P.dot(L));if(S.lengthSq()>1e-8){const y=Wt.lerp(l,h,v);S.setLength(y),d.setXYZ(b,g.x+S.x,g.y+S.y,g.z+S.z)}}f.computeVertexNormals();const _=new q(f,t);re(_,1.09),n.add(_);const m=c[c.length-1],p=new q(new Re(.055,6,5),e);p.position.copy(m),n.add(p)};o(r,.085,.02),o(a[0],.06,.015),o(a[1],.055,.015),o(a[2],.045,.012)};i(1),i(-1)}function f_(n,t="#ff4f9a"){const e=document.createElement("canvas");e.width=160,e.height=26;const i=new Ku(e);i.colorSpace=cn,i.minFilter=Rn,i.magFilter=Rn;const s=new Ac({map:i,transparent:!0,depthTest:!1,depthWrite:!1,toneMapped:!1}),r=new Yu(s);return r.scale.set(n,n*.155,1),r.renderOrder=50,r.visible=!1,{sprite:r,canvas:e,ctx:e.getContext("2d"),tex:i,width:n,accentCss:t,ratio:1}}function ru(n,t,e,i,s,r){n.beginPath(),n.moveTo(t+r,e),n.lineTo(t+i-r,e),n.quadraticCurveTo(t+i,e,t+i,e+r),n.lineTo(t+i,e+s-r),n.quadraticCurveTo(t+i,e+s,t+i-r,e+s),n.lineTo(t+r,e+s),n.quadraticCurveTo(t,e+s,t,e+s-r),n.lineTo(t,e+r),n.quadraticCurveTo(t,e,t+r,e),n.closePath()}function _h(n,t,e=!1){const i=n.bar;if(!i)return;i.ratio=Wt.clamp(t,0,1);const{ctx:s,canvas:r}=i,a=r.width,o=r.height;if(s.clearRect(0,0,a,o),ru(s,2,6,a-4,o-12,7),s.fillStyle="rgba(15, 9, 30, 0.86)",s.fill(),s.lineWidth=2.5,s.strokeStyle="rgba(255, 236, 198, 0.9)",s.stroke(),i.ratio>0){const c=Math.max(4,(a-12)*i.ratio);ru(s,6,10,c,o-20,4);const l=s.createLinearGradient(0,0,a,0);l.addColorStop(0,"#ff3d8a"),l.addColorStop(1,"#ffa25a"),s.fillStyle=l,s.fill(),s.fillStyle="rgba(255,255,255,0.3)",s.fillRect(9,11,Math.max(0,c-6),2.5)}i.tex.needsUpdate=!0,i.sprite.visible=e||i.ratio<.999}function d_(n){const t=vh[n],e=l_[n],i=new me,s=new me;i.add(s),s.scale.copy(e.scale);const r=[],a=X=>(r.push(X),X),o=a(Yt(e.cloak,{rim:e.accent,rimStrength:n==="boss"?.72:.58,rimPower:2,ramp:$t.three,flatShading:!0,side:Ge})),c=a(Yt(e.cloakDeep,{rim:e.accent,rimStrength:.42,rimPower:2.1,ramp:$t.soft,flatShading:!0})),l=a(Yt(e.trim,{rim:e.accent,rimStrength:.55,ramp:$t.three,flatShading:!0})),h=a(Yt(e.mask,{rim:16762024,rimStrength:.5,ramp:$t.three})),u=a(Yt(e.accent,{emissive:e.accent,emissiveIntensity:.45,rim:16770034,rimStrength:.7,ramp:$t.vivid})),f=a(Yt(16761434,{rim:16773312,rimStrength:.6,ramp:$t.vivid}));e.armMat=o;const d=new q(u_(n),o);re(d,1.045),s.add(d);const g=n==="boss"?9:6;for(let X=0;X<g;X++){const st=X/g*Math.PI*2+.35,wt=.3+Math.sin(X*2.4)*.09,gt=new q(new Ke(.115,.52+Math.sin(X*1.7)*.14,5),c);gt.position.set(Math.cos(st)*wt,-.17-Math.sin(X*2.1)*.06,Math.sin(st)*wt),gt.rotation.z=Math.PI+Math.cos(st)*.28,gt.rotation.x=-Math.sin(st)*.28,gt.rotation.y=Math.sin(X),re(gt,1.07),s.add(gt)}const _=er(e.accent,{toneMapped:!1}),m=new q(new He(.115,0),_);m.scale.set(.82,1.3,.5),m.position.set(0,1,n==="boss"?.51:.48),s.add(m);const p=en(e.accent,n==="boss"?1.25:.62,.62);p.position.copy(m.position),s.add(p);const b=new q(new Re(.4,12,10),c);b.scale.set(1,1.12,.9),b.position.set(0,1.3,-.04),re(b,1.055),s.add(b);const x=new q(new Ke(.25,.58,7),c);x.position.set(0,1.64,-.16),x.rotation.x=-.78,re(x,1.07),s.add(x);const v=new q(new Oe(.3,.085,7,18,Math.PI*1.42),l);v.rotation.set(.08,0,Math.PI*1.29),v.position.set(0,1.33,.2),re(v,1.06),s.add(v);const T=new q(new Re(.238,14,11),h);T.scale.set(.92,1.14,.5),T.position.set(0,1.31,.255),re(T,1.06),s.add(T);const E=new q(new He(.058,0),u);E.scale.set(.86,1.3,.4),E.position.set(0,1.47,.365),s.add(E);const P=new q(new Ke(.028,.17,4),h);P.position.set(0,1.27,.38),P.rotation.x=.25,s.add(P);const L=er(e.accent,{toneMapped:!1}),S=er(16770030,{toneMapped:!1}),y=new Re(.052,8,6),R=n==="boss"?[[-.09,1.37,.35,1.45,.52,.36,.26],[.09,1.37,.35,1.45,.52,.36,-.26],[-.145,1.43,.325,.7,.36,.3,.38],[.145,1.43,.325,.7,.36,.3,-.38]]:n==="stalker"?[[-.082,1.35,.357,1.3,.48,.34,.22],[.082,1.35,.357,1.3,.48,.34,-.22],[0,1.43,.345,.52,.8,.3,0]]:[[-.088,1.35,.357,1.45,.52,.34,.22],[.088,1.35,.357,1.45,.52,.34,-.22]];for(const[X,st,wt,gt,St,Ot,ie]of R){const D=new q(y,L);D.position.set(X,st,wt),D.scale.set(gt,St,Ot),D.rotation.z=ie,s.add(D);const ot=new q(new Re(.02,6,4),S);ot.position.set(X,st,wt+.022),ot.scale.set(1.2,.9,.4),s.add(ot)}const N=en(e.accent,n==="boss"?1.9:.85,.5);if(N.position.set(0,1.34,.46),s.add(N),n==="grunt")for(const X of[-1,1])ra(s,l,X,{x:.22,y:1.54,z:.07,len:.36,radius:.075,spread:.55,sweep:-.2,curve:.32});else if(n==="stalker")for(const X of[-1,1])ra(s,c,X,{x:.2,y:1.5,z:.04,len:.62,radius:.07,spread:.68,sweep:-.35,curve:.58});else if(n==="brute"){for(const st of[-1,1])ra(s,p_(e,a),st,{x:.25,y:1.5,z:.05,len:.52,radius:.115,spread:.95,sweep:-.1,curve:.72}),ra(s,l,st,{x:.32,y:1.38,z:.02,len:.28,radius:.065,spread:1.15,sweep:.2,curve:.32});const X=new q(new we(.37,.56,.32,10,1,!0),l);X.position.y=1.2,re(X,1.05),s.add(X)}else if(n==="boss"){h_(s,f,u);const X=new q(new Oe(.33,.065,7,20),f);X.rotation.x=Math.PI/2-.16,X.position.set(0,1.64,-.01),re(X,1.07),s.add(X);for(let gt=0;gt<7;gt++){const St=gt/7*Math.PI*2,Ot=new q(new Ke(.07,.34+gt%2*.14,5),f);if(Ot.position.set(Math.cos(St)*.33,1.84+gt%2*.05,Math.sin(St)*.33-.01),Ot.rotation.z=-Math.cos(St)*.2,Ot.rotation.x=Math.sin(St)*.2,re(Ot,1.08),s.add(Ot),gt%2===0){const ie=new q(new He(.055,0),u);ie.position.set(Math.cos(St)*.34,1.77,Math.sin(St)*.34+.09),s.add(ie)}}const st=new q(new we(.46,.75,.42,12,1,!0),l);st.position.y=1.35,re(st,1.045),s.add(st);for(const gt of[-1,1]){const St=new q(new Re(.29,10,8),f);St.scale.set(1.15,.74,1.05),St.position.set(.55*gt,1.47,.02),St.rotation.z=-.3*gt,re(St,1.06),s.add(St);for(let Ot=0;Ot<2;Ot++){const ie=new q(new Ke(.075,.4,5),l);ie.position.set((.44+Ot*.16)*gt,1.72+Ot*.04,-.08),ie.rotation.z=-(.5+Ot*.25)*gt,re(ie,1.08),s.add(ie)}}const wt=new q(new Oe(.27,.055,6,16,Math.PI),f);wt.rotation.set(Math.PI/2-.3,0,Math.PI),wt.position.set(0,1.46,.3),s.add(wt)}const W=new me,$=new me,K=n==="boss"?1.16:1.12;W.position.set((n==="boss"?.53:n==="brute"?.51:.45)*-1,K,.05),$.position.set((n==="boss"?.53:n==="brute"?.51:.45)*1,K,.05),W.rotation.set(.12,0,.22),$.rotation.set(.12,0,-.22);const tt=n==="stalker"?"blades":n==="brute"?"fists":"claws";su(W,-1,e,h,u,tt),su($,1,e,h,u,tt),s.add(W,$);let it=null,z=null;const lt=[];if(n==="boss"){it=new me,it.position.set(.06,-.52,.12),it.rotation.set(.08,0,-.08);const X=a(Yt(2759503,{rim:e.accent,rimStrength:.55,ramp:$t.three,flatShading:!0})),st=new q(new we(.05,.065,2.6,6),X);st.position.y=.72,re(st,1.08);const wt=new q(new we(.075,.075,.5,6),f);wt.position.y=.05;const gt=new q(new Ke(.11,.34,5),f);gt.position.y=-.72,gt.rotation.x=Math.PI;const St=new q(new Re(.15,10,8),f);St.position.y=2.05,St.scale.set(1,1.2,1),re(St,1.08);const Ot=new Ea;Ot.moveTo(.02,2.02),Ot.quadraticCurveTo(.36,2.25,.78,2.06),Ot.quadraticCurveTo(1.12,1.88,1.28,1.36),Ot.quadraticCurveTo(1.04,1.74,.72,1.85),Ot.quadraticCurveTo(.4,1.96,.1,1.8),Ot.closePath();const ie=new yr(Ot,{depth:.11,bevelEnabled:!0,bevelThickness:.035,bevelSize:.03,bevelSegments:1,steps:1});ie.translate(0,0,-.055);const D=a(Yt(16742837,{emissive:16723846,emissiveIntensity:1.05,rim:16777215,rimStrength:.9,rimPower:1.8,ramp:$t.vivid})),ot=new q(ie,D);re(ot,1.035);const at=en(e.accent,1.5,.5);at.position.set(.75,1.88,0),it.add(st,wt,gt,St,ot,at),$.add(it),z=new me,z.position.y=.95;for(let rt=0;rt<3;rt++){const nt=new q(new He(.14,0),u);nt.scale.set(.7,1.55,.7);const xt=rt/3*Math.PI*2;nt.position.set(Math.cos(xt)*1.1,Math.sin(xt*2)*.16,Math.sin(xt)*1.1),re(nt,1.1),z.add(nt),lt.push(nt);const dt=en(e.accent,.8,.45);dt.position.copy(nt.position),z.add(dt)}s.add(z)}const _t=new mn({color:1444904,transparent:!0,opacity:n==="boss"?.42:.32,depthWrite:!1}),ft=n==="boss"?2.2:n==="brute"?1.05:n==="stalker"?.68:.8,It=new q(new Cc(ft,24),_t);It.rotation.x=-Math.PI/2,It.position.y=.026,It.renderOrder=1,i.add(It);let Bt=null;if(n==="boss"){const X=new mn({color:e.accent,transparent:!0,opacity:.34,blending:Fn,depthWrite:!1,side:Ge,toneMapped:!1});Bt=new q(new si(.94,1.06,64),X),Bt.rotation.x=-Math.PI/2,Bt.position.y=.055,Bt.scale.setScalar(2.15),i.add(Bt)}gh(i,!0,!1);let le=null;n!=="boss"&&(le=f_(t.barWidth),le.sprite.position.y=t.barY,i.add(le.sprite));const te=e.scale.clone();return{group:i,visual:s,type:n,cfg:t,style:e,mats:r,parts:{cloak:d,core:m,coreGlow:p,faceGlow:N,hood:b,mask:T,armL:W,armR:$,scythe:it,orbit:z,shards:lt,blob:It,aura:Bt,eyes:L,accentMat:u},bar:le,baseScale:te,time:Math.random()*10,anim:{armLx:.12,armRx:.12,armLz:.22,armRz:-.22,lean:0,twist:0,squash:0}}}function p_(n,t){return t(Yt(10386792,{rim:n.accent,rimStrength:.5,ramp:$t.three,flatShading:!0}))}function au(n,t,e,i){const{attack:s=-1,hit:r=0,dead:a=0,spawn:o=1,moving:c=0,idle:l=1}=i||{},h=n.type,u=n.anim,f=n.parts,d=h==="boss",g=d?.13:h==="stalker"?.12:.09,_=d?.26:h==="stalker"?.22:.13,m=Math.sin(e*(d?1.25:2)+n.time)*g;let p=.12+Math.sin(e*1.6+1)*.08,b=.12+Math.sin(e*1.6+2)*.08,x=h==="brute"?.32:.22,v=h==="brute"?-.32:-.22,T=0,E=0,P=0;if(c>.1&&l>.1&&(T=.16,p+=Math.sin(e*5.2+n.time)*.25,b+=-Math.sin(e*5.2+n.time)*.25),s>=0)if(s<.35){const R=s/.35;p=Wt.lerp(.12,1.15,R),b=Wt.lerp(.12,1.15,R),x=Wt.lerp(.22,.95,R),v=Wt.lerp(-.22,-.95,R),T=-.26*R,E=0,P=-.16*R,d&&(b=Wt.lerp(.12,2,R),v=Wt.lerp(-.22,-.55,R))}else if(s<.62){const R=(s-.35)/.27,N=1-Math.pow(1-R,2.4);p=Wt.lerp(1.15,-1.35,N),b=Wt.lerp(1.15,-1.35,N),x=Wt.lerp(.95,.25,N),v=Wt.lerp(-.95,-.25,N),T=Wt.lerp(-.26,.38,N),P=Wt.lerp(-.16,.28,N),d&&(b=Wt.lerp(2,-1.15,N),v=Wt.lerp(-.55,.25,N),E=.45*N)}else{const R=Wt.clamp((s-.62)/.38,0,1),N=1-Math.pow(1-R,2);p=Wt.lerp(-1.35,.12,N),b=Wt.lerp(-1.35,.12,N),x=Wt.lerp(.25,.22,N),v=Wt.lerp(-.25,-.22,N),T=Wt.lerp(.38,0,N),P=Wt.lerp(.28,0,N),d&&(b=Wt.lerp(-1.15,.12,N),v=Wt.lerp(.25,-.22,N),E=.45*(1-N))}r>0&&(T-=.32*r,E+=.18*r*Math.sin(e*40));const L=r>.05?26:s>=0?20:10;u.armLx=Ce(u.armLx,p,L,t),u.armRx=Ce(u.armRx,b,L,t),u.armLz=Ce(u.armLz,x,L,t),u.armRz=Ce(u.armRz,v,L,t),u.lean=Ce(u.lean,T,L,t),u.twist=Ce(u.twist,E,L,t),f.armL.rotation.set(u.armLx,0,u.armLz),f.armR.rotation.set(u.armRx,0,u.armRz),n.visual.rotation.x=u.lean,n.visual.rotation.y=u.twist,n.visual.rotation.z=Math.sin(e*1.3+n.time)*.025,n.visual.position.y=_+m+P*.35,n.visual.position.z=P*.9;let S=1;if(o<1){const R=Wt.clamp(o,.001,1);S=.25+.75*(1-Math.pow(1-R,3))}if(a>0){const R=Wt.clamp(a,0,1);S*=Math.max(.001,1-R*R),n.visual.rotation.x+=R*.9,n.visual.position.y+=R*.5}n.visual.scale.copy(n.baseScale).multiplyScalar(S);const y=.72+Math.sin(e*4+n.time)*.28;if(f.coreGlow.material.opacity=.42+y*.28,f.faceGlow.material.opacity=.32+y*.22,f.core.rotation.y=e*1.4,f.core.scale.y=1.3+Math.sin(e*3.1+n.time)*.13,f.orbit&&(f.orbit.rotation.y=e*1.15+n.time,f.orbit.rotation.x=Math.sin(e*.7)*.25,f.orbit.position.y=.95+Math.sin(e*1.7)*.12),f.aura){f.aura.rotation.z=e*.25,f.aura.material.opacity=.24+Math.sin(e*2.2)*.09+(s>=0?.14:0);const R=2.15+Math.sin(e*2.2)*.07+(s>=.35&&s<.62?.18:0);f.aura.scale.setScalar(R)}if(r>.01)for(const R of n.mats){const N=R.userData.rim;N&&(R.userData._origRim||(R.userData._origRim=R.userData.baseRimColor.clone()),N.uRimColor.value.copy(R.userData._origRim).lerp(m_,Math.min(1,r*1.4)))}else if(n._flashing)for(const R of n.mats){const N=R.userData.rim;N&&R.userData._origRim&&N.uRimColor.value.copy(R.userData._origRim)}n._flashing=r>.01}const m_=new Zt(16777215);function xh(n){for(const t of n.mats)t.dispose?.();n.bar&&(n.bar.tex.dispose(),n.bar.sprite.material.dispose()),n.group.traverse(t=>{if(t.isMesh&&t.material&&!n.mats.includes(t.material)&&t.material.dispose){if(t.material.isMeshBasicMaterial&&t.material.color&&t.material.color.getHex()===1313829)return;t!==n.bar?.sprite&&t.material.dispose?.()}})}const g_=`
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
`,v_=`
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
`;class ou{constructor(t,e,i){this.max=e,this.particles=[];const s=new We;this.pos=new Float32Array(e*3),this.col=new Float32Array(e*4),this.size=new Float32Array(e),s.setAttribute("position",new hn(this.pos,3)),s.setAttribute("aColor",new hn(this.col,4)),s.setAttribute("aSize",new hn(this.size,1)),s.setDrawRange(0,0),this.material=new On({vertexShader:g_,fragmentShader:v_,uniforms:{uPixelRatio:{value:1}},transparent:!0,depthWrite:!1,blending:i,toneMapped:!1}),this.points=new Ed(s,this.material),this.points.frustumCulled=!1,this.points.renderOrder=12,t.add(this.points),this.geo=s}spawn(t){this.particles.length>=this.max&&this.particles.shift(),this.particles.push(t)}update(t){const e=this.particles;let i=0;for(let s=0;s<e.length;s++){const r=e[s];if(r.life-=t,r.life<=0)continue;const a=1-r.life/r.maxLife,o=Math.exp(-r.drag*t);r.vx*=o,r.vy=r.vy*o+r.gravity*t,r.vz*=o,r.x+=r.vx*t+(r.orbit?Math.cos(r.phase+r.life*7)*r.orbit*t:0),r.y+=r.vy*t,r.z+=r.vz*t+(r.orbit?Math.sin(r.phase+r.life*7)*r.orbit*t:0),r.floor!==void 0&&r.y<r.floor&&(r.y=r.floor,r.vy*=-.36),e[i]=r;const c=i*3,l=i*4;this.pos[c]=r.x,this.pos[c+1]=r.y,this.pos[c+2]=r.z;const h=r.r0+(r.r1-r.r0)*a,u=r.g0+(r.g1-r.g0)*a,f=r.b0+(r.b1-r.b0)*a;this.col[l]=h,this.col[l+1]=u,this.col[l+2]=f;const d=r.fadeIn>0?Math.min(1,a/r.fadeIn):1;this.col[l+3]=r.a0*(1-a)*(r.aCurve==="in"?1-a:1)*d,this.size[i]=r.s0+(r.s1-r.s0)*a,i++}e.length=i,this.geo.setDrawRange(0,i),this.geo.attributes.position.needsUpdate=!0,this.geo.attributes.aColor.needsUpdate=!0,this.geo.attributes.aSize.needsUpdate=!0}}const di=new Zt,pn=new Zt;class __{constructor(t){this.scene=t,this.sparks=new ou(t,520,Fn),this.smoke=new ou(t,180,zi),this.rings=[],this.slashes=[],this.ringPool=[],this.group=new me,t.add(this.group)}setPixelRatio(t){this.sparks.material.uniforms.uPixelRatio.value=t,this.smoke.material.uniforms.uPixelRatio.value=t}sparkBurst(t,e={}){const{count:i=12,color:s=8255999,color2:r=s,speed:a=5,speedVar:o=.6,size:c=.34,sizeVar:l=.5,life:h=.5,lifeVar:u=.4,gravity:f=-9,drag:d=2.2,up:g=.6,radius:_=.15,dir:m=null,spread:p=1,floor:b=.04,fadeIn:x=.08}=e;di.set(s),pn.set(r);for(let v=0;v<i;v++){let T,E,P;if(m)T=m.x+(Math.random()-.5)*p*2,E=m.y+(Math.random()-.5)*p*2+g*.35,P=m.z+(Math.random()-.5)*p*2;else{const N=Math.random()*Math.PI*2,W=(Math.random()-.25)*p;T=Math.cos(N)*(1-Math.abs(W)*.4),E=g+W,P=Math.sin(N)*(1-Math.abs(W)*.4)}const L=Math.hypot(T,E,P)||1,S=a*(1-o*Math.random()),y=h*(1-u*Math.random()),R=.15+Math.random()*.85;this.sparks.spawn({x:t.x+(Math.random()-.5)*_*2,y:t.y+(Math.random()-.5)*_*2,z:t.z+(Math.random()-.5)*_*2,vx:T/L*S,vy:E/L*S,vz:P/L*S,gravity:f,drag:d,life:y,maxLife:y,s0:c*(1+Math.random()*l),s1:c*.15,r0:Wt.lerp(di.r,pn.r,R),g0:Wt.lerp(di.g,pn.g,R),b0:Wt.lerp(di.b,pn.b,R),r1:pn.r*.7,g1:pn.g*.7,b1:pn.b*.7,a0:1,fadeIn:x,floor:b})}}puff(t,e={}){const{count:i=6,color:s=13154511,color2:r=9406122,speed:a=1.6,size:o=1,life:c=.7,up:l=.5,radius:h=.25,gravity:u=.35,drag:f=2.8,alpha:d=.34,spread:g=1,dir:_=null}=e;di.set(s),pn.set(r);for(let m=0;m<i;m++){const p=Math.random()*Math.PI*2,b=_?_.x+(Math.random()-.5)*1.2*g:Math.cos(p)*g,x=_?_.z+(Math.random()-.5)*1.2*g:Math.sin(p)*g,v=a*(.5+Math.random()*.6),T=c*(.7+Math.random()*.6),E=Math.random();this.smoke.spawn({x:t.x+(Math.random()-.5)*h*2,y:t.y+Math.random()*.2,z:t.z+(Math.random()-.5)*h*2,vx:b*v,vy:l*(.5+Math.random())*a*.6,vz:x*v,gravity:u,drag:f,life:T,maxLife:T,s0:o*(.5+Math.random()*.35),s1:o*(1.25+Math.random()*.55),r0:Wt.lerp(di.r,pn.r,E),g0:Wt.lerp(di.g,pn.g,E),b0:Wt.lerp(di.b,pn.b,E),r1:pn.r,g1:pn.g,b1:pn.b,a0:d,fadeIn:.16})}}ring(t,e={}){const{color:i=16735133,from:s=.25,to:r=2.4,duration:a=.45,opacity:o=.85,height:c=.06,thickness:l=.14,delay:h=0,fadeIn:u=0,ease:f="out",vertical:d=!1}=e;let g=this.ringPool.pop();if(!g){const m=new si(.86,1,64),p=new mn({color:i,transparent:!0,opacity:o,blending:Fn,depthWrite:!1,side:Ge,toneMapped:!1});g=new q(m,p),g.renderOrder=8}g.geometry.dispose(),g.geometry=new si(Math.max(.01,1-l),1,64),g.material.color.set(i),g.material.opacity=0,g.position.set(t.x,c,t.z),g.rotation.set(d?Math.PI/2:-Math.PI/2,0,0),g.scale.setScalar(s),g.visible=h<=0,this.group.add(g);const _={mesh:g,age:-h,dur:a,from:s,to:r,opacity:o,fadeIn:u,ease:f};return this.rings.push(_),_}slash(t,e,i=0,s=8255999){const r=i===2,a=r?3.65:i===1?3.3:3.15,o=r?.7:.9,c=r?Math.PI*2:2.55,l=r?-Math.PI:Math.PI/2-c/2,h=new si(o,a,r?64:36,2,l,c),u=new On({uniforms:{uColorA:{value:new Zt(r?16766602:s)},uColorB:{value:new Zt(16777215)},uOpacity:{value:1},uInner:{value:o/a},uStart:{value:l},uLength:{value:c},uArcFade:{value:r?0:1},uProgress:{value:0}},vertexShader:`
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
      `,transparent:!0,depthWrite:!1,blending:Fn,side:Ge,toneMapped:!1}),f=new q(h,u);f.rotation.x=Math.PI/2,f.position.set(t.x,1.12,t.z),f.renderOrder=9;const d=new me;d.position.set(0,0,0),d.rotation.y=e,d.add(f),this.group.add(d),this.slashes.push({holder:d,mesh:f,mat:u,age:0,dur:r?.36:.26,dir:i===1?-1:1,spin:r?Math.PI*1.6:1})}impact(t,e=8255999,i=1){this.sparkBurst(t,{count:Math.round(10*i),color:e,color2:16777215,speed:6*i,size:.3,life:.32,gravity:-12,drag:3.4,up:.4,radius:.15}),this.sparkBurst(t,{count:Math.round(4*i),color:16769699,color2:16739693,speed:4*i,size:.24,life:.26,gravity:-16,drag:3,up:.3,radius:.1})}update(t){this.sparks.update(t),this.smoke.update(t);for(let e=this.rings.length-1;e>=0;e--){const i=this.rings[e];if(i.age+=t,i.age<0)continue;i.mesh.visible=!0;const s=Math.min(1,i.age/i.dur),r=i.ease==="in"?s*s:1-Math.pow(1-s,2.2);i.mesh.scale.setScalar(i.from+(i.to-i.from)*r);let a=i.opacity*(1-s)*(1-s);i.fadeIn>0&&(a=Math.min(a,i.opacity*Math.min(1,s/i.fadeIn))),i.mesh.material.opacity=a,s>=1&&(i.mesh.visible=!1,this.group.remove(i.mesh),this.ringPool.push(i.mesh),this.rings.splice(e,1))}for(let e=this.slashes.length-1;e>=0;e--){const i=this.slashes[e];i.age+=t;const s=Math.min(1,i.age/i.dur),r=1-Math.pow(1-s,2);i.mat.uniforms.uProgress.value=s,i.mat.uniforms.uOpacity.value=Math.pow(1-s,1.4)*(s<.12?s/.12:1),i.holder.rotation.y+=i.dir*t*i.spin*(1-s*.4)*6.2,i.mesh.scale.setScalar(.78+r*.26),i.mesh.position.y=1.12+Math.sin(s*Math.PI)*.07,s>=1&&(this.group.remove(i.holder),i.mesh.geometry.dispose(),i.mat.dispose(),this.slashes.splice(e,1))}}clear(){this.sparks.particles.length=0,this.smoke.particles.length=0,this.sparks.geo.setDrawRange(0,0),this.smoke.geo.setDrawRange(0,0);for(const t of this.rings)t.mesh.visible=!1,this.group.remove(t.mesh),this.ringPool.push(t.mesh);this.rings.length=0;for(const t of this.slashes)this.group.remove(t.holder),t.mesh.geometry.dispose(),t.mat.dispose();this.slashes.length=0}}const cu=60/100/4,x_=64,M_=[{root:73.42,notes:[146.83,174.61,220,293.66]},{root:58.27,notes:[116.54,146.83,174.61,233.08]},{root:87.31,notes:[174.61,220,261.63,349.23]},{root:65.41,notes:[130.81,164.81,196,261.63]}],lu=[14,17,19,21,22,24,26,24,21,22,19,17,14,12,14,17],uu=[0,1,2,3,2,1,0,2,1,3,2,0,3,2,1,0],y_=[293.66,349.23,440,587.33,698.46,880,1174.66];class S_{constructor(){this.ctx=null,this.mode="none",this.paused=!1,this.muted=!1,this.musicEnabled=!0,this.sfxEnabled=!0,this.musicVol=.65,this.sfxVol=.8,this.intensity=0,this.step=0,this.nextStepTime=0,this.noiseBuffer=null,this.duck=1,this.titleTimer=null}get ready(){return!!this.ctx&&this.ctx.state==="running"}init(){if(this.ctx){this.ctx.state==="suspended"&&this.ctx.resume().catch(()=>{});return}const t=window.AudioContext||window.webkitAudioContext;if(!t)return;try{this.ctx=new t({latencyHint:"interactive"})}catch{this.ctx=new t}const e=this.ctx;this.master=e.createGain(),this.master.gain.value=this.muted?0:1;const i=e.createDynamicsCompressor();i.threshold.value=-14,i.knee.value=20,i.ratio.value=5,i.attack.value=.006,i.release.value=.22,this.master.connect(i),i.connect(e.destination),this.musicBus=e.createGain(),this.musicBus.gain.value=this.musicGainTarget(),this.musicBus.connect(this.master),this.sfxBus=e.createGain(),this.sfxBus.gain.value=this.sfxEnabled?this.sfxVol:0,this.sfxBus.connect(this.master);const s=Math.floor(e.sampleRate*2),r=e.createBuffer(1,s,e.sampleRate),a=r.getChannelData(0);for(let o=0;o<s;o++)a[o]=Math.random()*2-1;this.noiseBuffer=r,this.nextStepTime=e.currentTime+.08,e.state==="suspended"&&e.resume().catch(()=>{})}unlock(){this.init()}musicGainTarget(){return this.musicEnabled&&!this.muted?this.musicVol*.72:0}sfxGainTarget(){return this.sfxEnabled&&!this.muted?this.sfxVol:0}applyGains(){if(!this.ctx)return;const t=this.ctx.currentTime;this.master.gain.cancelScheduledValues(t),this.master.gain.linearRampToValueAtTime(this.muted?0:1,t+.06),this.musicBus.gain.cancelScheduledValues(t),this.musicBus.gain.linearRampToValueAtTime(this.musicGainTarget(),t+.12),this.sfxBus.gain.cancelScheduledValues(t),this.sfxBus.gain.linearRampToValueAtTime(this.sfxGainTarget(),t+.05)}setMuted(t){this.muted=!!t,this.applyGains()}setMusicEnabled(t){this.musicEnabled=!!t,this.applyGains()}setSfxEnabled(t){this.sfxEnabled=!!t,this.applyGains()}setMusicVolume(t){this.musicVol=Math.max(0,Math.min(1,t)),this.applyGains()}setSfxVolume(t){this.sfxVol=Math.max(0,Math.min(1,t)),this.applyGains()}setMode(t){t!==this.mode&&(this.mode=t,this.ctx&&(this.nextStepTime=this.ctx.currentTime+.08,this.step=0,t==="victory"&&this.playVictory(),t==="defeat"&&this.playDefeat()))}setPaused(t){this.paused=!!t}setIntensity(t){this.intensity=Math.max(0,Math.min(1,t))}update(){if(!this.ctx||this.ctx.state!=="running"||this.mode==="none"||this.mode==="victory"||this.mode==="defeat"||this.paused)return;const t=this.ctx.currentTime;this.nextStepTime<t-.35&&(this.nextStepTime=t+.06);let e=0;for(;this.nextStepTime<t+.18&&e++<8;)this.scheduleStep(this.step,this.nextStepTime),this.step=(this.step+1)%x_,this.nextStepTime+=cu}scheduleStep(t,e){const i=Math.floor(t/16)%4,s=t%16,r=M_[i],a=this.mode==="title",o=this.mode==="boss",c=this.intensity;if(s===0&&(this.pad(r.notes.slice(0,3),e,a?1:.72,a?.034:.04,o?520:760),(this.mode!=="title"||i%2===0)&&this.pad([r.notes[3]*2],e+.02,.8,.011,1400,"sine")),a){if(s%2===0){const u=lu[t/2%lu.length],f=146.83*Math.pow(2,u/12);this.bell(f,e,.032,1.1)}(s===0||s===8)&&this.pluck(r.notes[1]*2,e,.032,.8);return}const l=o?[0,2,4,6,8,10,12,14]:[0,3,6,8,11,14],h=s===8||o&&s%4===0;if(l.includes(s)&&this.kick(e,(s===0||h?.58:.38)*(.8+c*.35)),(s===4||s===12)&&this.snare(e,.24+c*.08),s%2===1&&this.hat(e,.055,.035),s%2===0&&this.hat(e,.032,.02),s%2===0){const u=s===6||s===14?2:1;this.bass(r.root*u,e,.115+c*.025,cu*1.7)}if(s%2===0||o&&s%4===1){const u=uu[(Math.floor(t/2)+i*3)%uu.length],f=s===12?4:2;this.pluck(r.notes[u%3]*f,e,.05+c*.018,.34,s%4===0?.09:0)}if(o&&(s===0||s===8)&&(this.brass(r.notes[0],e,.058,.55),this.brass(r.notes[1],e,.038,.5)),(i===1||i===3)&&s%4===0){const u=[0,2,1,3][s/4];this.bell(r.notes[u]*2,e,.035,.7)}s===0&&this.noise({t:e,dur:.7,gain:.07,type:"lowpass",freq:600,q:.7,attack:.05})}env(t,e,i,s,r,a=1e-4,o=.05,c=0){const l=t.gain;l.cancelScheduledValues(e),l.setValueAtTime(1e-4,e),l.linearRampToValueAtTime(s,e+i),c>0?(l.setValueAtTime(s,e+i+c),l.exponentialRampToValueAtTime(Math.max(1e-4,a),e+i+c+r)):l.exponentialRampToValueAtTime(Math.max(1e-4,a),e+i+r),l.linearRampToValueAtTime(1e-4,e+i+c+r+o)}tone(t){if(!this.ctx)return;const{t:e=this.ctx.currentTime,type:i="sine",freq:s=440,freqEnd:r=null,dur:a=.3,gain:o=.1,attack:c=.005,dest:l=this.musicBus,detune:h=0,pan:u=0,filterType:f=null,filterFreq:d=1200,filterEnd:g=null,q:_=.8,hold:m=0,release:p=.04,curve:b="exp"}=t,x=this.ctx,v=x.createOscillator();v.type=i,v.frequency.setValueAtTime(s,e),r&&v.frequency.exponentialRampToValueAtTime(Math.max(1,r),e+c+m+a),h&&(v.detune.value=h);const T=x.createGain();this.env(T,e,c,o,a,1e-4,p,m);let E=v;if(f){const L=x.createBiquadFilter();L.type=f,L.frequency.setValueAtTime(d,e),g&&L.frequency.exponentialRampToValueAtTime(Math.max(20,g),e+c+m+a),L.Q.value=_,v.connect(L),E=L}let P=T;if(u&&x.createStereoPanner){const L=x.createStereoPanner();L.pan.value=u,T.connect(L),P=L}E.connect(T),P.connect(l),v.start(e),v.stop(e+c+m+a+p+.05)}noise({t=this.ctx?.currentTime??0,dur:e=.2,gain:i=.1,type:s="bandpass",freq:r=1e3,freqEnd:a=null,q:o=1,attack:c=.005,dest:l=this.sfxBus,pan:h=0}){if(!this.ctx||!this.noiseBuffer)return;const u=this.ctx,f=u.createBufferSource();f.buffer=this.noiseBuffer;const d=u.createBiquadFilter();d.type=s,d.frequency.setValueAtTime(r,t),a&&d.frequency.exponentialRampToValueAtTime(Math.max(20,a),t+e),d.Q.value=o;const g=u.createGain();if(g.gain.setValueAtTime(1e-4,t),g.gain.linearRampToValueAtTime(i,t+c),g.gain.exponentialRampToValueAtTime(1e-4,t+e),f.connect(d),d.connect(g),h&&u.createStereoPanner){const _=u.createStereoPanner();_.pan.value=h,g.connect(_),_.connect(l)}else g.connect(l);f.start(t,Math.random()*1.5,e+.08)}pad(t,e,i=.8,s=.035,r=760,a="triangle"){if(!this.ctx)return;const o=this.ctx,c=o.createGain(),l=.75,h=1.3;c.gain.setValueAtTime(1e-4,e),c.gain.linearRampToValueAtTime(s,e+l),c.gain.setValueAtTime(s,e+i),c.gain.linearRampToValueAtTime(1e-4,e+i+h);const u=o.createBiquadFilter();u.type="lowpass",u.frequency.setValueAtTime(r*.8,e),u.frequency.linearRampToValueAtTime(r,e+1),u.Q.value=.6,t.forEach((f,d)=>{for(const g of a==="sine"?[0]:[-6,7]){const _=o.createOscillator();_.type=a,_.frequency.value=f,_.detune.value=g+(d-1)*2,_.connect(u),_.start(e),_.stop(e+i+h+.1)}}),u.connect(c),c.connect(this.musicBus)}bell(t,e,i=.04,s=1.1){this.ctx&&(this.tone({t:e,type:"sine",freq:t,dur:s,gain:i,attack:.006,release:.25,dest:this.musicBus,pan:(Math.random()-.5)*.5}),this.tone({t:e,type:"sine",freq:t*2.01,dur:s*.55,gain:i*.32,attack:.004,release:.15,dest:this.musicBus}),this.tone({t:e,type:"triangle",freq:t*3.02,dur:s*.3,gain:i*.13,attack:.004,release:.1,dest:this.musicBus}))}pluck(t,e,i=.06,s=.32,r=0){this.ctx&&(this.tone({t:e,type:"triangle",freq:t,dur:s,gain:i,attack:.004,release:.12,dest:this.musicBus,pan:r,filterType:"lowpass",filterFreq:2400,q:.7}),this.tone({t:e,type:"sawtooth",freq:t*.5,dur:s*1.1,gain:i*.25,attack:.008,release:.15,dest:this.musicBus,filterType:"lowpass",filterFreq:700}))}bass(t,e,i=.12,s=.24){this.ctx&&(this.tone({t:e,type:"sawtooth",freq:t,dur:s,gain:i,attack:.008,release:.07,dest:this.musicBus,filterType:"lowpass",filterFreq:360,filterEnd:140,q:1.6}),this.tone({t:e,type:"sine",freq:t,dur:s*.9,gain:i*.9,attack:.006,release:.05,dest:this.musicBus}))}brass(t,e,i=.05,s=.5){this.ctx&&(this.tone({t:e,type:"sawtooth",freq:t,dur:s,gain:i,attack:.08,release:.25,dest:this.musicBus,filterType:"lowpass",filterFreq:380,filterEnd:1200,q:1.2,curve:"lin"}),this.tone({t:e,type:"square",freq:t*2,dur:s*.8,gain:i*.22,attack:.1,release:.2,dest:this.musicBus,filterType:"lowpass",filterFreq:900}))}kick(t,e=.5){this.ctx&&(this.tone({t,type:"sine",freq:150,freqEnd:44,dur:.26,gain:e,attack:.004,release:.06,dest:this.musicBus}),this.noise({t,dur:.06,gain:e*.22,type:"lowpass",freq:800,q:.8,dest:this.musicBus}))}snare(t,e=.24){this.ctx&&(this.noise({t,dur:.16,gain:e,type:"bandpass",freq:1900,q:.8,dest:this.musicBus}),this.noise({t,dur:.1,gain:e*.55,type:"highpass",freq:4500,q:.6,dest:this.musicBus}),this.tone({t,type:"triangle",freq:185,freqEnd:120,dur:.1,gain:e*.55,attack:.003,release:.04,dest:this.musicBus}))}hat(t,e=.04,i=.03){this.noise({t,dur:i,gain:e,type:"highpass",freq:7800,q:.6,dest:this.musicBus})}play(t){if(!this.ctx||!this.sfxEnabled||this.muted)return;const e=this.ctx.currentTime+.005;switch(t){case"swing0":case"swing1":case"swing2":{const i=Number(t.slice(-1)),s=720+i*180;this.noise({t:e,dur:.2+i*.04,gain:.2,type:"bandpass",freq:s,freqEnd:s*2.8,q:1.6,attack:.03}),this.tone({t:e,type:"sine",freq:s*.6,freqEnd:s*1.8,dur:.16,gain:.05,attack:.03,dest:this.sfxBus});break}case"hit":case"hitHeavy":{const i=t==="hitHeavy";this.noise({t:e,dur:i?.18:.1,gain:i?.32:.24,type:"bandpass",freq:i?900:1500,freqEnd:380,q:.8}),this.tone({t:e,type:"sine",freq:i?140:190,freqEnd:55,dur:i?.2:.12,gain:i?.34:.22,attack:.003,release:.05,dest:this.sfxBus}),this.tone({t:e,type:"square",freq:i?220:320,freqEnd:90,dur:.07,gain:.055,attack:.002,release:.03,dest:this.sfxBus});break}case"hurt":this.tone({t:e,type:"sawtooth",freq:210,freqEnd:70,dur:.24,gain:.2,attack:.005,release:.08,dest:this.sfxBus,filterType:"lowpass",filterFreq:900}),this.noise({t:e,dur:.16,gain:.2,type:"lowpass",freq:700,q:.8});break;case"dash":this.noise({t:e,dur:.26,gain:.18,type:"highpass",freq:500,freqEnd:3200,q:.8,attack:.02}),this.tone({t:e,type:"sine",freq:220,freqEnd:740,dur:.2,gain:.07,attack:.02,dest:this.sfxBus});break;case"portal":this.tone({t:e,type:"sawtooth",freq:55,freqEnd:128,dur:.62,gain:.14,attack:.12,release:.15,dest:this.sfxBus,filterType:"lowpass",filterFreq:240,filterEnd:700,q:2}),this.noise({t:e,dur:.6,gain:.12,type:"bandpass",freq:180,freqEnd:820,q:2.2,attack:.18});break;case"spawnPop":this.tone({t:e,type:"sine",freq:170,freqEnd:62,dur:.2,gain:.2,attack:.004,release:.08,dest:this.sfxBus}),this.noise({t:e,dur:.16,gain:.15,type:"bandpass",freq:600,freqEnd:240,q:1});break;case"enemyDie":this.noise({t:e,dur:.42,gain:.22,type:"bandpass",freq:2e3,freqEnd:220,q:1.1,attack:.01}),this.tone({t:e,type:"triangle",freq:330,freqEnd:70,dur:.36,gain:.18,attack:.004,release:.12,dest:this.sfxBus}),this.tone({t:e+.04,type:"sine",freq:880,freqEnd:1600,dur:.25,gain:.035,attack:.004,release:.1,dest:this.sfxBus});break;case"bossDie":this.noise({t:e,dur:1.3,gain:.3,type:"lowpass",freq:1600,freqEnd:90,q:.9,attack:.02}),this.tone({t:e,type:"sawtooth",freq:180,freqEnd:32,dur:1.2,gain:.24,attack:.02,release:.3,dest:this.sfxBus,filterType:"lowpass",filterFreq:700,filterEnd:100}),this.playChord([293.66,440,587.33,880],e+.3,.06,1.4);break;case"pickup":this.tone({t:e,type:"sine",freq:880,freqEnd:1320,dur:.1,gain:.075,attack:.004,release:.08,dest:this.sfxBus}),this.tone({t:e+.04,type:"sine",freq:1760,dur:.14,gain:.035,attack:.004,release:.1,dest:this.sfxBus});break;case"heal":[523.25,659.25,783.99,1046.5].forEach((i,s)=>this.tone({t:e+s*.055,type:"sine",freq:i,dur:.28,gain:.075,attack:.005,release:.12,dest:this.sfxBus}));break;case"waveStart":this.tone({t:e,type:"sawtooth",freq:73.42,dur:.75,gain:.18,attack:.09,release:.3,dest:this.sfxBus,filterType:"lowpass",filterFreq:280,filterEnd:760,q:1.4}),this.tone({t:e+.05,type:"sawtooth",freq:110,dur:.72,gain:.12,attack:.1,release:.3,dest:this.sfxBus,filterType:"lowpass",filterFreq:420,filterEnd:1e3,q:1.2}),this.noise({t:e,dur:.7,gain:.12,type:"bandpass",freq:480,q:.8,attack:.22}),this.bell(587.33,e+.1,.06,1.4);break;case"waveClear":[440,587.33,698.46,880].forEach((i,s)=>this.bell(i,e+s*.09,.055,1));break;case"bossSlam":this.tone({t:e,type:"sine",freq:110,freqEnd:30,dur:.55,gain:.6,attack:.004,release:.2,dest:this.sfxBus}),this.noise({t:e,dur:.55,gain:.38,type:"lowpass",freq:1e3,freqEnd:120,q:1.1}),this.noise({t:e+.02,dur:.25,gain:.16,type:"bandpass",freq:2600,q:.9});break;case"telegraph":this.tone({t:e,type:"sawtooth",freq:130,freqEnd:260,dur:.35,gain:.06,attack:.08,release:.08,dest:this.sfxBus,filterType:"lowpass",filterFreq:600});break;case"bossRoar":this.tone({t:e,type:"sawtooth",freq:92,freqEnd:46,dur:1.3,gain:.26,attack:.12,release:.4,dest:this.sfxBus,filterType:"lowpass",filterFreq:420,filterEnd:180,q:2}),this.tone({t:e+.08,type:"square",freq:61,freqEnd:32,dur:1.2,gain:.12,attack:.15,release:.4,dest:this.sfxBus,filterType:"lowpass",filterFreq:260,q:1.5}),this.noise({t:e,dur:1.2,gain:.17,type:"bandpass",freq:300,freqEnd:120,q:1.3,attack:.15});break;case"shockwave":this.noise({t:e,dur:.4,gain:.22,type:"lowpass",freq:900,freqEnd:180,q:.8}),this.tone({t:e,type:"sine",freq:90,freqEnd:38,dur:.4,gain:.26,attack:.01,release:.12,dest:this.sfxBus});break;case"uiClick":this.tone({t:e,type:"sine",freq:620,freqEnd:880,dur:.07,gain:.08,attack:.003,release:.06,dest:this.sfxBus}),this.tone({t:e,type:"triangle",freq:310,dur:.06,gain:.04,attack:.003,release:.05,dest:this.sfxBus});break;case"uiBack":this.tone({t:e,type:"sine",freq:480,freqEnd:300,dur:.09,gain:.07,attack:.003,release:.07,dest:this.sfxBus});break}}playChord(t,e=this.ctx.currentTime,i=.05,s=1.2){t.forEach((r,a)=>this.bell(r,e+a*.04,i,s))}playVictory(){if(!this.ctx)return;const t=this.ctx.currentTime+.05;y_.forEach((e,i)=>{this.bell(e,t+i*.16,.075,1.8),this.tone({t:t+i*.16,type:"triangle",freq:e,dur:.5,gain:.055,attack:.01,release:.3,dest:this.musicBus})}),[146.83,220,293.66,440].forEach(e=>{this.tone({t:t+.95,type:"triangle",freq:e,dur:2.4,gain:.04,attack:.5,release:1.4,dest:this.musicBus}),this.tone({t:t+.95,type:"triangle",freq:e*1.004,dur:2.4,gain:.03,attack:.5,release:1.4,dest:this.musicBus})})}playDefeat(){if(!this.ctx)return;const t=this.ctx.currentTime+.08;[293.66,261.63,220,146.83].forEach((e,i)=>{this.tone({t:t+i*.26,type:"triangle",freq:e,dur:.7,gain:.085,attack:.02,release:.35,dest:this.musicBus}),this.tone({t:t+i*.26,type:"sine",freq:e/2,dur:.8,gain:.07,attack:.03,release:.4,dest:this.musicBus})}),[73.42,110,146.83].forEach(e=>{this.tone({t:t+1.05,type:"sawtooth",freq:e,dur:2.2,gain:.035,attack:.6,release:1.2,dest:this.musicBus,filterType:"lowpass",filterFreq:360})})}}const mr=Math.PI*2,Sr=["I","II","III","IV","V"],aa=.5,Mh=.21,fc=1.3,Yn=100,yh="aetherfall-audio-v1",Bi=[{name:"FIRST LIGHT",sub:"Gloomlings slip through the veil",queue:["grunt","grunt","grunt","grunt"]},{name:"RIFT HOUNDS",sub:"Stalkers circle for the kill",queue:["grunt","grunt","stalker","grunt","stalker","grunt","stalker"]},{name:"THE BULWARK",sub:"Bulwarks anchor the storm",queue:["grunt","brute","grunt","stalker","stalker","grunt","brute","grunt","stalker"]},{name:"STORMLINE",sub:"Hold the ring against the tide",queue:["stalker","grunt","stalker","grunt","brute","grunt","stalker","grunt","brute","stalker","grunt","stalker"]},{name:"THE HOLLOW REGENT",sub:"Warden of the Rift awakens",queue:["boss"]}],At=n=>document.getElementById(n),et={boot:At("boot"),canvas:At("scene"),hud:At("hud"),title:At("modal-title"),hurt:At("hurt-vignette"),damage:At("damage-layer"),hpFill:At("hp-fill"),hpLag:At("hp-lag"),hpText:At("hp-text"),dashFill:At("dash-fill"),dashMini:document.querySelector(".dash-mini"),statusPanel:document.querySelector(".status-panel"),waveLabel:At("wave-label"),waveName:At("wave-name"),wavePips:At("wave-pips"),foesLeft:At("foes-left"),scoreVal:At("score-val"),aetherVal:At("aether-val"),combo:At("combo-chip"),comboNum:At("combo-num"),announce:At("announce"),annEyebrow:At("ann-eyebrow"),annTitle:At("ann-title"),annSub:At("ann-sub"),bossWrap:At("boss-wrap"),bossFill:At("boss-fill"),bossLag:At("boss-lag"),bossPct:At("boss-pct"),toast:At("toast"),pause:At("modal-pause"),retry:At("modal-retry"),victory:At("modal-victory"),audioModal:At("modal-audio"),pauseWave:At("pause-wave"),pauseScore:At("pause-score"),pauseAudio:At("btn-pause-audio"),retryWave:At("retry-wave"),retryKills:At("retry-kills"),retryScore:At("retry-score"),victoryRank:At("victory-rank"),victoryTime:At("victory-time"),victoryKills:At("victory-kills"),victoryChain:At("victory-chain"),victoryScore:At("victory-score"),joystick:At("joystick"),joystickKnob:At("joystick-knob"),btnAttack:At("btn-attack"),btnDash:At("btn-dash"),sliderMusic:At("music-slider"),sliderSfx:At("sfx-slider"),musicPct:At("music-pct"),sfxPct:At("sfx-pct"),musicState:At("music-state"),btnMuteAll:At("btn-mute-all"),btnMusicToggle:At("btn-music-toggle"),btnSfxToggle:At("btn-sfx-toggle"),musicRow:At("btn-music-toggle").closest(".audio-row"),sfxRow:At("btn-sfx-toggle").closest(".audio-row"),btnHudPause:At("btn-hud-pause")},Sh=matchMedia("(pointer: coarse)").matches||"ontouchstart"in window||navigator.maxTouchPoints>0;Sh&&document.body.classList.add("is-touch");let je;try{je=new qv({canvas:et.canvas,antialias:!0,powerPreference:"high-performance",alpha:!1,stencil:!1})}catch(n){throw console.error("Aetherfall could not create a WebGL2 context:",n),wh("The arena could not be forged on this device. WebGL2 is required."),n}je.outputColorSpace=cn;je.toneMapping=Eu;je.toneMappingExposure=1.08;je.shadowMap.enabled=!0;je.shadowMap.type=bu;const yn=new _d;yn.background=new Zt(463407);const ln=new Mn(46,1,.1,260);ln.position.set(0,10,18);let Ms=null,ze=null,kt=null,nr=1;try{Ms=n_(yn,je),kt=new __(yn),ze=o_(),yn.add(ze.root),ze.root.position.set(0,0,1.9)}catch(n){console.error("Aetherfall failed to build the arena:",n),wh("The arena could not be forged on this device. WebGL2 is required.")}const bh=1.35,Fc=new lh(8255999,bh,5.5,1.7);Fc.position.set(0,2.25,.85);ze?.root.add(Fc);const jt=new S_;kt&&kt.setPixelRatio(Math.min(devicePixelRatio||1,1.75));let ae="loading",Je=0,gr=0,_i=0,Oi=0,ei=0,Sa=0;const $e=[],ri=[],Un=new Set,Be={joyX:0,joyY:0,attackKey:!1,attackPointer:!1,attackTouch:!1},Dt={waveIndex:-1,queue:[],spawnTimer:0,wavePhase:"idle",waveDelay:.9,bossDefeated:!1,victoryTimer:0},Gt={chain:0,comboTimer:0,bestChain:0,score:0,aether:0,kills:0,boss:null},ht={pos:ze.root.position,facing:0,hp:Yn,alive:!0,moveX:0,moveZ:0,moveBlend:0,attack:null,buffered:!1,lastCombo:0,graceTimer:0,attackRecover:0,dashT:0,dashCd:0,dashDir:new C(0,0,-1),trailAcc:0,iframes:0,hurtT:0,deadT:0,victoryT:0,knock:new C,deathTimer:0},ne={hpLag:Yn,dashCdShown:-1,bossLag:1,bossActive:!1,vignetteShown:-1,hpShown:-1,lastCombo:-1,lastScore:-1,lastAether:-1,foesShown:-1,toastTimer:0,lastLow:!1},Le=b_();Ds();const ir=new C,ps=new C,Gn=new C;function wh(n){const t=At("boot");t&&(t.innerHTML=`<div class="boot-name">AETHERFALL</div><p class="boot-error">${n}</p>`)}function b_(){const n={muted:!1,music:!0,sfx:!0,musicVol:.65,sfxVol:.8};try{const t=localStorage.getItem(yh);if(!t)return n;const e=JSON.parse(t);return{muted:!!e.muted,music:e.music!==!1,sfx:e.sfx!==!1,musicVol:Wt.clamp(Number(e.musicVol??.65),0,1),sfxVol:Wt.clamp(Number(e.sfxVol??.8),0,1)}}catch{return n}}function br(){try{localStorage.setItem(yh,JSON.stringify(Le))}catch{}}function Ds(){jt.setMuted(Le.muted),jt.setMusicEnabled(Le.music),jt.setSfxEnabled(Le.sfx),jt.setMusicVolume(Le.musicVol),jt.setSfxVolume(Le.sfxVol)}function Pn(){jt.unlock()}function Oc(n="uiClick"){Pn(),jt.play(n)}const Fe={pos:new C(0,12.5,16.5),look:new C(0,1.6,-.6),desiredPos:new C,desiredLook:new C};let vr=!0;function w_(n){return n<1.2?Math.min(67,46+(1.2-n)*36):46}function E_(n){return n<1.2?1+(1.2-n)*.34:1}function Ra(){const n=Math.max(1,window.innerWidth),t=Math.max(1,window.innerHeight),e=Sh?1.5:1.75;je.setPixelRatio(Math.min(window.devicePixelRatio||1,e)*nr),je.setSize(n,t,!1),ln.aspect=n/t,ln.fov=w_(ln.aspect),ln.updateProjectionMatrix(),kt&&kt.setPixelRatio(je.getPixelRatio())}window.addEventListener("resize",Ra);window.addEventListener("orientationchange",()=>setTimeout(Ra,120));function Wn(n){Oi=Math.min(1.7,Math.max(Oi,n))}function Eh(n){const t=ln.aspect>1.05,e=t?-2.1:0,i=Je*.075;Fe.desiredPos.set((t?-.7:0)+Math.sin(i)*3.6,9.7+Math.sin(Je*.17)*.45,14.9+Math.cos(i)*1.1),Fe.desiredLook.set(e,2.25,-1),zc(n,1.35,2.2)}function T_(n){const t=ln.aspect,e=E_(t),i=ht.pos.x,s=ht.pos.z;Fe.desiredPos.set(i*.34,13.2*e,11.4*e+s*.38),Fe.desiredLook.set(i*.46,.95,s*.46-.4),zc(n,3.4,4.4)}function hu(n){const t=ht.pos.x,e=ht.pos.z;if(ae==="victory"){const i=Je*.1+.5;Fe.desiredPos.set(t+Math.sin(i)*7.8,5.6+Math.sin(Je*.3)*.35,e+Math.cos(i)*9.4),Fe.desiredLook.set(t,1.75,e)}else Fe.desiredPos.set(t+Math.sin(Je*.12)*4.6,8.6,e+12.2),Fe.desiredLook.set(t,.8,e);zc(n,1.8,2.6)}function zc(n,t,e){vr?(Fe.pos.copy(Fe.desiredPos),Fe.look.copy(Fe.desiredLook),vr=!1):(Fe.pos.lerp(Fe.desiredPos,1-Math.exp(-t*n)),Fe.look.lerp(Fe.desiredLook,1-Math.exp(-e*n))),Oi*=Math.exp(-6.5*n),Oi<.002&&(Oi=0);const i=Oi;ln.position.set(Fe.pos.x+(Math.random()-.5)*i*.7,Fe.pos.y+(Math.random()-.5)*i*.5,Fe.pos.z+(Math.random()-.5)*i*.5),ir.set(Fe.look.x+(Math.random()-.5)*i*.35,Fe.look.y+(Math.random()-.5)*i*.25,Fe.look.z),ln.lookAt(ir)}function A_(){if(Le.muted)return"Muted";if(!Le.music)return"Music switched off";switch(jt.mode){case"title":return"Title theme";case"battle":return"Battle theme";case"boss":return"Boss theme";case"victory":return"Victory fanfare";case"defeat":return"Defeat dirge";default:return"Silence"}}function Mi(){const n=Le.muted;document.querySelectorAll("[data-sound-icon]").forEach(i=>i.classList.toggle("is-muted",n)),document.querySelectorAll("[data-sound-icon]").forEach(i=>{const s=i.closest("button");s&&(s.setAttribute("aria-label",n?"Unmute audio":"Mute audio"),s.setAttribute("title",n?"Unmute (M)":"Mute (M)"))}),et.btnMuteAll.setAttribute("aria-checked",String(!n)),et.btnMusicToggle.setAttribute("aria-checked",String(Le.music)),et.btnSfxToggle.setAttribute("aria-checked",String(Le.sfx)),et.musicRow.classList.toggle("is-off",!Le.music),et.sfxRow.classList.toggle("is-off",!Le.sfx);const t=Math.round(Le.musicVol*100),e=Math.round(Le.sfxVol*100);et.sliderMusic.value=String(t),et.sliderSfx.value=String(e),et.sliderMusic.style.setProperty("--val",`${t}%`),et.sliderSfx.style.setProperty("--val",`${e}%`),et.musicPct.textContent=`${t}%`,et.sfxPct.textContent=`${e}%`,et.musicState.textContent=A_()}function Ca(){Pn(),Le.muted=!Le.muted,Ds(),br(),Mi(),Le.muted||jt.play("uiClick")}function fu(n,t){n&&n.textContent!==t&&(n.textContent=t)}function wr(){const n=Math.max(0,ht.hp);ne.hpShown=n,et.hpFill.style.width=`${n/Yn*100}%`,et.hpText.textContent=String(Math.ceil(n));const t=n<=25&&ht.alive;t!==ne.lastLow&&(ne.lastLow=t,et.statusPanel.classList.toggle("is-low",t))}function Th(){const n=ht.dashCd<=.001,t=n?1:1-ht.dashCd/fc;et.dashFill.style.width=`${(t*100).toFixed(1)}%`;const e=n?1:0;e!==ne.dashCdShown&&(ne.dashCdShown=e,et.dashMini.classList.toggle("is-ready",n));const i=Math.round(ht.dashCd/fc*100);et.btnDash.classList.toggle("is-cooling",!n),i!==ne.dashBtnPct&&(ne.dashBtnPct=i,et.btnDash.style.setProperty("--cd",`${i}%`))}function Er(){Gt.score!==ne.lastScore&&(ne.lastScore=Gt.score,et.scoreVal.textContent=String(Gt.score).padStart(6,"0")),Gt.aether!==ne.lastAether&&(ne.lastAether=Gt.aether,et.aetherVal.textContent=String(Gt.aether))}function Tr(n=!1){const t=Gt.chain>=2;if(et.combo.classList.toggle("is-active",t),et.combo.setAttribute("aria-hidden",String(!t)),n){ne.lastCombo=Gt.chain;return}Gt.chain!==ne.lastCombo&&(ne.lastCombo=Gt.chain,et.comboNum.textContent=String(Gt.chain),t&&(et.combo.classList.remove("pop"),et.combo.offsetWidth,et.combo.classList.add("pop")))}function R_(){const n=et.wavePips.children;for(let t=0;t<n.length;t++)n[t].classList.toggle("is-done",t<Dt.waveIndex),n[t].classList.toggle("is-active",t===Dt.waveIndex)}function yi(){const n=Bi[Math.max(0,Dt.waveIndex)];fu(et.waveLabel,`WAVE ${Sr[Math.max(0,Dt.waveIndex)]} / V`),fu(et.waveName,n?n.name:"FIRST LIGHT");let t=0;for(const s of $e)s.state!=="dead"&&t++;let e=t+(Dt.wavePhase==="fight"?Dt.queue.length:0);Dt.wavePhase==="idle"&&(e=Bi[0].queue.length),Dt.wavePhase==="clear"&&(e=0);const i=`${e} FOE${e===1?"":"S"} REMAIN`;e!==ne.foesShown&&(ne.foesShown=e,et.foesLeft.textContent=i),R_()}function C_(n,t,e){et.annEyebrow.textContent=n,et.annTitle.textContent=t,et.annSub.textContent=e,et.announce.classList.remove("is-show"),et.announce.offsetWidth,et.announce.classList.add("is-show")}function Bc(){et.announce.classList.remove("is-show")}function kc(n,t=1900){et.toast.textContent=n,et.toast.classList.add("is-show"),clearTimeout(ne.toastTimer),ne.toastTimer=setTimeout(()=>et.toast.classList.remove("is-show"),t)}function P_(n){return ps.copy(n).project(ln),ps.z>1||ps.z<-1?null:{x:(ps.x*.5+.5)*window.innerWidth,y:(-ps.y*.5+.5)*window.innerHeight}}function Pa(n,t,e="",i=18){const s=P_(n);if(!s)return;const r=document.createElement("span");r.className=`dmg-num ${e}`.trim(),r.textContent=t,r.style.left=`${s.x+(Math.random()-.5)*34}px`,r.style.top=`${s.y+(Math.random()-.5)*14}px`,r.style.setProperty("--dx",`${((Math.random()-.5)*2*i).toFixed(1)}px`),et.damage.appendChild(r),setTimeout(()=>r.remove(),1e3)}function Vc(n){const t=Gt.boss,e=!!t&&(t.state!=="dead"||Dt.victoryTimer>.9);if(e!==ne.bossActive&&(ne.bossActive=e,et.bossWrap.classList.toggle("is-active",e),et.bossWrap.setAttribute("aria-hidden",String(!e)),e&&(ne.bossLag=1)),!t)return;const i=Wt.clamp(t.hp/t.maxHp,0,1);et.bossFill.style.width=`${(i*100).toFixed(2)}%`,et.bossPct.textContent=`${Math.ceil(i*100)}%`,ne.bossLag=Ce(ne.bossLag,i,3.2,n),ne.bossLag<i&&(ne.bossLag=i),et.bossLag.style.width=`${(ne.bossLag*100).toFixed(2)}%`}function L_(n){ne.hpLag=Ce(ne.hpLag,ht.hp,3.6,n),ne.hpLag<ht.hp&&(ne.hpLag=ht.hp),Math.abs(ne.hpLag-ht.hp)<.05&&(ne.hpLag=ht.hp),et.hpLag.style.width=`${ne.hpLag/Yn*100}%`,Th(),Vc(n),ei*=Math.exp(-4.6*n),ei<.004&&(ei=0);let t=0;ht.alive&&ht.hp<=30&&ae==="playing"&&(t=.22+Math.sin(Je*4.2)*.08);const e=Math.min(1,Math.max(ei,t));Math.abs(e-ne.vignetteShown)>.004&&(ne.vignetteShown=e,et.hurt.style.opacity=e.toFixed(3))}function Xi(n){ae=n,document.body.dataset.state=n,et.title.classList.toggle("is-active",n==="title");const t=n==="playing"||n==="paused"||n==="defeat"||n==="victory";et.hud.classList.toggle("is-hidden",!t),Mi()}function Ah(){et.pause.hidden=!0,et.retry.hidden=!0,et.victory.hidden=!0,et.audioModal.hidden=!0}function D_(){et.wavePips.innerHTML=Bi.map(()=>"<span></span>").join("")}function I_(){for(const n of $e)yn.remove(n.model.group),xh(n.model);$e.length=0,Gt.boss=null;for(const n of ri)yn.remove(n.root),n.glow.material.dispose?.();ri.length=0,kt&&kt.clear(),ne.bossActive=!1,et.bossWrap.classList.remove("is-active"),et.bossWrap.setAttribute("aria-hidden","true")}function Hc(){I_(),Is(),Object.assign(Gt,{chain:0,comboTimer:0,bestChain:0,score:0,aether:0,kills:0,boss:null}),Object.assign(Dt,{waveIndex:-1,queue:[],spawnTimer:0,wavePhase:"idle",waveDelay:.9,bossDefeated:!1,victoryTimer:0}),Object.assign(ht,{hp:Yn,alive:!0,facing:0,moveX:0,moveZ:0,moveBlend:0,attack:null,buffered:!1,lastCombo:0,graceTimer:0,attackRecover:0,dashT:0,dashCd:0,trailAcc:0,iframes:0,hurtT:0,deadT:0,victoryT:0,deathTimer:0}),ht.knock.set(0,0,0),ht.dashDir.set(0,0,-1),ht.pos.set(0,0,1.9),ze.root.rotation.set(0,0,0),ze.visual.rotation.set(0,0,0),ze.visual.visible=!0,ze.visual.scale.setScalar(.93),Fc.intensity=bh,gr=0,Sa=0,_i=0,Oi=0,ei=0,ne.hpLag=Yn,ne.bossLag=1,ne.bossActive=!1,ne.lastCombo=-1,ne.lastScore=-1,ne.lastAether=-1,ne.foesShown=-1,ne.hpShown=-1,ne.lastLow=!1,ne.vignetteShown=-1,et.hurt.style.opacity="0",et.damage.innerHTML="",et.combo.classList.remove("is-active","pop"),et.comboNum.textContent="0",Bc(),wr(),Er(),Tr(!0),Th(),yi(),Vc(.016)}function U_(){ae==="loading"&&(!ze||!Ms||(Hc(),Xi("title"),jt.setMode("title"),vr=!0,et.boot.classList.add("is-done"),setTimeout(()=>{et.boot.style.display="none"},900)))}function ni(){!ze||!Ms||(Pn(),Ah(),Hc(),vr=!1,Xi("playing"),jt.setPaused(!1),jt.setMode("battle"),jt.setIntensity(.3),jt.play("uiClick"))}function La(){ae!=="playing"||Dt.bossDefeated||(Is(),et.pauseWave.textContent=`${Sr[Math.max(0,Dt.waveIndex)]} / V`,et.pauseScore.textContent=String(Gt.score),et.pause.hidden=!1,Xi("paused"),jt.setPaused(!0),jt.play("uiBack"),setTimeout(()=>At("btn-resume")?.focus({preventScroll:!0}),60))}function sr(){ae==="paused"&&(et.pause.hidden=!0,Is(),Xi("playing"),jt.setPaused(!1),jt.play("uiClick"))}function Da(){Ah(),jt.setPaused(!1),jt.setMode("title"),Hc(),vr=!1,Xi("title"),jt.play("uiBack")}function Ia(){Pn(),Mi(),et.audioModal.hidden=!1,jt.play("uiClick")}function Ua(){et.audioModal.hidden||(et.audioModal.hidden=!0,jt.play("uiBack"))}function N_(){ae!=="defeat"&&(Is(),Xi("defeat"),jt.setPaused(!1),jt.setMode("defeat"),et.retryWave.textContent=`${Sr[Math.max(0,Dt.waveIndex)]} / V`,et.retryKills.textContent=String(Gt.kills),et.retryScore.textContent=String(Gt.score),et.retry.hidden=!1,Bc(),setTimeout(()=>At("btn-retry-again")?.focus({preventScroll:!0}),80))}function F_(){if(ae==="victory")return;Is(),Xi("victory"),jt.setPaused(!1),jt.setMode("victory");const n=Math.floor(gr/60),t=Math.floor(gr%60);et.victoryTime.textContent=`${String(n).padStart(2,"0")}:${String(t).padStart(2,"0")}`,et.victoryKills.textContent=String(Gt.kills),et.victoryChain.textContent=String(Gt.bestChain),et.victoryScore.textContent=String(Gt.score);const e=Gt.score>=6200?"S":Gt.score>=4800?"A":Gt.score>=3400?"B":"C";et.victoryRank.textContent=e,et.victory.hidden=!1,Bc(),setTimeout(()=>At("btn-victory-again")?.focus({preventScroll:!0}),80)}let _r=null;function Rh(){_r=null,Be.joyX=0,Be.joyY=0,et.joystick.classList.remove("is-active"),et.joystickKnob.style.transform="translate(0px, 0px)"}function Is(){Un.clear(),Be.joyX=0,Be.joyY=0,Be.attackKey=!1,Be.attackPointer=!1,Be.attackTouch=!1,Rh(),et.btnAttack.classList.remove("is-pressed"),et.btnDash.classList.remove("is-pressed")}function du(){return Be.attackKey||Be.attackPointer||Be.attackTouch}function Ch(){let n=Be.joyX,t=Be.joyY;(Un.has("KeyA")||Un.has("ArrowLeft"))&&(n-=1),(Un.has("KeyD")||Un.has("ArrowRight"))&&(n+=1),(Un.has("KeyW")||Un.has("ArrowUp"))&&(t-=1),(Un.has("KeyS")||Un.has("ArrowDown"))&&(t+=1);const e=Math.hypot(n,t);return e>1&&(n/=e,t/=e),{x:n,z:t,active:e>.12}}function O_(n){const t=n.code;if((t==="Space"||t.startsWith("Arrow"))&&n.preventDefault(),!n.repeat){if(Pn(),t==="KeyM"){Ca();return}if(t==="Escape"||t==="KeyP"){if(!et.audioModal.hidden){Ua();return}ae==="playing"?La():ae==="paused"&&sr();return}if(et.audioModal.hidden){if(t==="Space"||t==="KeyJ"){if(ae==="title"){ni();return}if(ae==="paused"){sr();return}if(ae==="defeat"||ae==="victory"){ni();return}ae==="playing"&&(Be.attackKey=!0,Xc());return}if(t==="Enter"){ae==="title"||ae==="defeat"||ae==="victory"?ni():ae==="paused"&&sr();return}if(t==="ShiftLeft"||t==="ShiftRight"||t==="KeyK"){ae==="playing"&&Uh();return}if(t==="KeyR"&&(ae==="paused"||ae==="defeat"||ae==="victory")){ni();return}ae==="playing"&&Un.add(t)}}}function z_(n){Un.delete(n.code),(n.code==="Space"||n.code==="KeyJ")&&(Be.attackKey=!1)}window.addEventListener("keydown",O_);window.addEventListener("keyup",z_);window.addEventListener("blur",Is);document.addEventListener("visibilitychange",()=>{document.hidden&&ae==="playing"&&!Dt.bossDefeated&&La()});et.canvas.addEventListener("pointerdown",n=>{n.pointerType==="mouse"&&n.button!==0||(Pn(),ae==="playing"&&(n.preventDefault(),Be.attackPointer=!0,Xc()))});window.addEventListener("pointerup",()=>{Be.attackPointer=!1});et.canvas.addEventListener("pointercancel",()=>{Be.attackPointer=!1});et.canvas.addEventListener("contextmenu",n=>n.preventDefault());function Ph(n){const t=et.joystick.getBoundingClientRect(),e=t.left+t.width/2,i=t.top+t.height/2,s=t.width*.31;let r=n.clientX-e,a=n.clientY-i;const o=Math.hypot(r,a);o>s&&(r=r/o*s,a=a/o*s),Be.joyX=r/s,Be.joyY=a/s,et.joystickKnob.style.transform=`translate(${r.toFixed(1)}px, ${a.toFixed(1)}px)`}et.joystick.addEventListener("pointerdown",n=>{if(!(n.pointerType==="mouse"&&n.button!==0)){n.preventDefault(),Pn(),_r=n.pointerId;try{et.joystick.setPointerCapture(n.pointerId)}catch{}et.joystick.classList.add("is-active"),Ph(n)}});et.joystick.addEventListener("pointermove",n=>{n.pointerId===_r&&(n.preventDefault(),Ph(n))});const Gc=n=>{_r!==null&&n.pointerId!==_r||Rh()};et.joystick.addEventListener("pointerup",Gc);et.joystick.addEventListener("pointercancel",Gc);et.joystick.addEventListener("lostpointercapture",Gc);let ga=null;et.btnAttack.addEventListener("pointerdown",n=>{if(!(n.pointerType==="mouse"&&n.button!==0)&&(n.preventDefault(),Pn(),ae==="playing")){ga=n.pointerId;try{et.btnAttack.setPointerCapture(n.pointerId)}catch{}et.btnAttack.classList.add("is-pressed"),Be.attackTouch=!0,Xc()}});const Wc=n=>{ga!==null&&n.pointerId!==ga||(ga=null,Be.attackTouch=!1,et.btnAttack.classList.remove("is-pressed"))};et.btnAttack.addEventListener("pointerup",Wc);et.btnAttack.addEventListener("pointercancel",Wc);et.btnAttack.addEventListener("lostpointercapture",Wc);et.btnAttack.addEventListener("contextmenu",n=>n.preventDefault());et.btnDash.addEventListener("pointerdown",n=>{n.pointerType==="mouse"&&n.button!==0||(n.preventDefault(),Pn(),et.btnDash.classList.add("is-pressed"),setTimeout(()=>et.btnDash.classList.remove("is-pressed"),150),ae==="playing"&&Uh())});et.btnDash.addEventListener("contextmenu",n=>n.preventDefault());At("btn-play").addEventListener("click",ni);At("btn-title-audio").addEventListener("click",Ia);At("btn-title-mute").addEventListener("click",Ca);et.btnHudPause.addEventListener("click",La);At("btn-hud-mute").addEventListener("click",Ca);At("btn-resume").addEventListener("click",sr);At("btn-pause-retry").addEventListener("click",ni);et.pauseAudio.addEventListener("click",Ia);At("btn-pause-quit").addEventListener("click",Da);At("btn-retry-again").addEventListener("click",ni);At("btn-retry-audio").addEventListener("click",Ia);At("btn-retry-title").addEventListener("click",Da);At("btn-victory-again").addEventListener("click",ni);At("btn-victory-audio").addEventListener("click",Ia);At("btn-victory-title").addEventListener("click",Da);At("btn-audio-x").addEventListener("click",Ua);At("btn-audio-close").addEventListener("click",Ua);et.audioModal.addEventListener("pointerdown",n=>{n.target===et.audioModal&&Ua()});et.btnMuteAll.addEventListener("click",Ca);et.btnMusicToggle.addEventListener("click",()=>{Pn(),Le.music=!Le.music,Ds(),br(),Mi(),Oc("uiClick")});et.btnSfxToggle.addEventListener("click",()=>{Pn(),Le.sfx=!Le.sfx,Ds(),br(),Mi(),Le.sfx&&jt.play("uiClick")});et.sliderMusic.addEventListener("input",()=>{Le.musicVol=Number(et.sliderMusic.value)/100,Ds(),br(),Mi()});et.sliderSfx.addEventListener("input",()=>{Le.sfxVol=Number(et.sliderSfx.value)/100,Ds(),br(),Mi()});et.sliderSfx.addEventListener("change",()=>Oc("pickup"));document.querySelectorAll("[data-sfx]").forEach(n=>{n.addEventListener("click",()=>Oc("uiClick"))});window.addEventListener("pointerdown",Pn,{capture:!0});const pu={};function Sn(n,t=.04){const e=performance.now()/1e3;(pu[n]??-10)>e-t||(pu[n]=e,jt.play(n))}function Tn(n,t=0){const e=Math.max(.2,Jv-t),i=Math.hypot(n.x,n.z);i>e&&(n.x=n.x/i*e,n.z=n.z/i*e)}function mu(){let n=0;for(const t of $e)t.state!=="dead"&&n++;return n}function B_(n,t){let e=null,i=1/0;for(const s of $e){if(s.state==="dead")continue;const r=Math.hypot(s.pos.x-n.x,s.pos.z-n.z)-s.radius*.75;if(r>t)continue;const a=s.state==="spawn"?1.2:0;r+a<i&&(i=r+a,e=s)}return e}function ba(n,t={}){const e=vh[n],i=d_(n);yn.add(i.group);let s=t.x,r=t.z;if(s===void 0||r===void 0)if(n==="boss")s=0,r=-4.4;else for(let h=0;h<14;h++){const u=Math.random()*mr,f=6.6+Math.random()*4;if(s=Math.cos(u)*f,r=Math.sin(u)*f,Math.hypot(s-ht.pos.x,r-ht.pos.z)>4.8)break}const a=new C(s,0,r);Tn(a,e.radius*.6+.1);const o=Math.atan2(ht.pos.x-a.x,ht.pos.z-a.z),c=n==="boss"?.95:.55,l={type:n,cfg:e,model:i,pos:a,facing:o,radius:e.radius,hp:e.hp,maxHp:e.hp,state:"spawn",stateT:0,spawnT:0,spawnDur:c,cooldown:.5+Math.random()*.65,hitFlash:0,deadT:0,knock:new C,attackType:"swipe",windupDur:.5,strikeDur:.16,recoverDur:e.recover,attackRadius:e.range,damage:e.damage,hitDone:!1,moved:!1,attackCount:0,slamNext:!0,summon1:!1,summon2:!1,trailAcc:0,lungeStart:new C,lungeEnd:new C};return i.group.position.copy(a),i.group.rotation.y=o,_h(i,1,!1),$e.push(l),n==="boss"?(Gt.boss=l,ne.bossLag=1,kt.ring(a,{color:16727434,from:.4,to:4.3,duration:.9,thickness:.1,opacity:.85,ease:"out",height:.055}),kt.ring(a,{color:11563263,from:4.3,to:.45,duration:.9,thickness:.05,opacity:.55,ease:"in",height:.06}),kt.sparkBurst({x:a.x,y:1.2,z:a.z},{count:36,color:16732058,color2:11563263,speed:8,size:.5,life:.9,gravity:-4,up:.6,radius:.5}),kt.puff(a,{count:14,color:5914010,color2:1905720,size:2,life:1,up:.8,radius:1.6,alpha:.35,speed:3}),Sn("bossRoar",.3),Wn(.95),Vc(.016)):(kt.ring(a,{color:16732058,from:.2,to:1.5,duration:c,thickness:.16,opacity:.8,height:.05}),kt.sparkBurst({x:a.x,y:1,z:a.z},{count:10,color:16732058,color2:10185727,speed:3.2,size:.28,life:.6,gravity:-2,up:.4,radius:.35}),kt.puff(a,{count:5,color:4862848,color2:1708595,size:.9,life:.7,up:.4,radius:.35,alpha:.28}),Sn("portal",.26),Sn("spawnPop",.12)),yi(),l}function k_(n){n.state="windup",n.stateT=0,n.hitDone=!1,n.attackCount++;const t=new C(n.pos.x,0,n.pos.z);if(n.type==="boss"){const e=n.hp/n.maxHp<.34,i=n.attackCount===1?!0:n.slamNext;n.slamNext=!i,n.attackType=i?"slam":"swipe",n.windupDur=(i?1:.74)*(e?.86:1),n.strikeDur=i?.2:.16,n.recoverDur=(i?.95:.64)*(e?.85:1),n.attackRadius=i?4.15:3.3,n.damage=i?22:16,kt.ring(t,{color:i?16727434:16747093,from:.35,to:n.attackRadius,duration:n.windupDur,thickness:i?.075:.1,opacity:.82,ease:"in",height:.056}),i&&kt.ring(t,{color:16765149,from:n.attackRadius,to:.55,duration:n.windupDur,thickness:.035,opacity:.55,ease:"in",height:.06}),jt.play("telegraph");return}if(n.type==="stalker"){n.attackType="lunge";const e=ht.pos.x-n.pos.x,i=ht.pos.z-n.pos.z,s=Math.hypot(e,i)||1,r=Math.min(1,7.2/s);n.lungeStart.copy(n.pos),n.lungeEnd.set(n.pos.x+e*r,0,n.pos.z+i*r),Tn(n.lungeEnd,.4),n.facing=Math.atan2(e,i),n.attackRadius=1.72,n.damage=n.cfg.damage,n.windupDur=.46,n.strikeDur=.14,n.recoverDur=n.cfg.recover,kt.ring(n.lungeEnd,{color:16733304,from:.25,to:n.attackRadius,duration:n.windupDur,thickness:.12,opacity:.75,ease:"in",height:.058}),Sn("telegraph",.22);return}n.attackType="swipe",n.type==="brute"?(n.attackRadius=2.6,n.windupDur=.8,n.strikeDur=.17,n.recoverDur=n.cfg.recover,n.damage=n.cfg.damage,kt.ring(t,{color:16742989,from:.25,to:n.attackRadius,duration:n.windupDur,thickness:.1,opacity:.72,ease:"in",height:.056})):(n.attackRadius=2.05,n.windupDur=.54,n.strikeDur=.16,n.recoverDur=n.cfg.recover,n.damage=n.cfg.damage,kt.ring(t,{color:16732058,from:.25,to:n.attackRadius,duration:n.windupDur,thickness:.15,opacity:.64,ease:"in",height:.055})),Sn("telegraph",.3)}function V_(n){n.state="strike",n.stateT=0,n.hitDone=!1,n.trailAcc=0;const t=n.pos;n.type==="boss"&&n.attackType==="slam"?(jt.play("bossSlam"),Sn("shockwave",.1),Wn(1.15),kt.ring(t,{color:16735133,from:.5,to:4.7,duration:.52,thickness:.1,opacity:1,ease:"out",height:.058}),kt.ring(t,{color:16766624,from:.2,to:3.2,duration:.36,thickness:.2,opacity:.85,ease:"out",height:.064}),kt.ring(t,{color:16756936,from:4.3,to:.6,duration:.45,thickness:.045,opacity:.6,ease:"in",height:.066}),kt.sparkBurst({x:t.x,y:.35,z:t.z},{count:40,color:16732058,color2:16765562,speed:10,size:.45,life:.65,gravity:-5,up:.6,radius:1}),kt.puff(t,{count:18,color:7031461,color2:2102328,size:2.2,life:1.1,up:.9,radius:2.4,alpha:.32,speed:4})):n.type==="boss"?(jt.play("swing1"),Wn(.5),kt.slash(t,n.facing,0,16739226),kt.sparkBurst({x:t.x+Math.sin(n.facing)*2.3,y:1.5,z:t.z+Math.cos(n.facing)*2.3},{count:14,color:16735133,color2:16766624,speed:5,size:.36,life:.45,gravity:-5,up:.3,radius:.7})):n.type==="brute"?(jt.play("swing1"),Wn(.34),kt.ring(t,{color:16751196,from:.4,to:n.attackRadius,duration:.28,thickness:.18,opacity:.7,height:.058}),kt.puff(t,{count:8,color:14264717,color2:8016750,size:1.1,life:.55,up:.4,radius:.9,alpha:.3,speed:2.6})):n.type==="grunt"?(Sn("swing0",.08),kt.ring(t,{color:16739227,from:.5,to:n.attackRadius,duration:.22,thickness:.22,opacity:.5,height:.058})):kt.puff(t,{count:5,color:9268960,color2:2759503,size:.8,life:.4,up:.3,radius:.3,alpha:.25})}function H_(n){if(!ht.alive)return;let t=n.pos.x,e=n.pos.z;n.type==="stalker"&&(t=n.lungeEnd.x,e=n.lungeEnd.z),Math.hypot(ht.pos.x-t,ht.pos.z-e)<=n.attackRadius+.32&&pc(n.damage,ps.set(t,0,e))}function gu(n,t){for(let e=$e.length-1;e>=0;e--){const i=$e[e],s=i.model;if(i.hitFlash=Math.max(0,i.hitFlash-n*5.2),i.state==="dead"){i.deadT+=n;const c=Math.min(1,i.deadT/.42);s.group.position.copy(i.pos),au(s,n,t,{attack:-1,hit:i.hitFlash,dead:c,spawn:1,moving:0,idle:0}),i.deadT>.56&&(yn.remove(s.group),xh(s),$e.splice(e,1));continue}i.knock.lengthSq()>.02&&(i.pos.x+=i.knock.x*n,i.pos.z+=i.knock.z*n,i.knock.multiplyScalar(Math.exp(-10*n)),Tn(i.pos,i.cfg.radius*.5));let r=0,a=-1,o=1;if(i.state==="spawn")i.spawnT+=n,o=Math.min(1,i.spawnT/i.spawnDur),i.spawnT>=i.spawnDur&&(i.state="chase",i.stateT=0,i.cooldown=.3+Math.random()*.5);else if(Dt.bossDefeated)i.facing=Ks(i.facing,Math.atan2(ht.pos.x-i.pos.x,ht.pos.z-i.pos.z),1-Math.exp(-3*n));else if(i.state==="chase"){const c=ht.pos.x-i.pos.x,l=ht.pos.z-i.pos.z,h=Math.hypot(c,l)||1,u=Math.atan2(c,l);i.facing=Ks(i.facing,u,1-Math.exp(-7*n)),i.cooldown-=n,i.stateT+=n;const f=i.type==="boss"?i.cfg.range*.82:i.radius+.88;if(h>f&&ht.alive){let d=i.cfg.speed;i.type==="boss"&&i.hp/i.maxHp<.34&&(d*=1.3),ht.alive||(d*=.3);const g=i.type==="stalker"?Math.sin(t*1.3+i.attackCount*2.1+i.spawnT)*.35:0,_=c/h,m=l/h,p=_-m*g,b=m+_*g,x=Math.hypot(p,b)||1;i.pos.x+=p/x*d*n,i.pos.z+=b/x*d*n,Tn(i.pos,i.radius*.45),r=1}ht.alive&&h<=i.cfg.range+.36&&i.cooldown<=0&&k_(i)}else if(i.state==="windup")i.stateT+=n,i.facing=Ks(i.facing,Math.atan2(ht.pos.x-i.pos.x,ht.pos.z-i.pos.z),1-Math.exp(-(i.type==="stalker"||i.attackType==="lunge"?0:2.6)*n)),a=Math.min(.35,i.stateT/i.windupDur*.35),i.stateT>=i.windupDur&&V_(i);else if(i.state==="strike"){i.stateT+=n;const c=Math.min(1,i.stateT/i.strikeDur);if(a=.35+c*.27,i.type==="stalker"){const l=1-Math.pow(1-c,2.4);for(i.pos.x=Wt.lerp(i.lungeStart.x,i.lungeEnd.x,l),i.pos.z=Wt.lerp(i.lungeStart.z,i.lungeEnd.z,l),i.trailAcc+=n;i.trailAcc>.02;)i.trailAcc-=.02,kt.sparkBurst({x:i.pos.x,y:1,z:i.pos.z},{count:2,color:16733304,color2:10185727,speed:1.2,size:.28,life:.3,gravity:0,up:.1,radius:.35}),kt.puff(i.pos,{count:1,color:5520012,color2:1905718,size:.7,life:.32,up:.2,radius:.2,alpha:.22,speed:.6});c>=1&&Tn(i.pos,i.radius*.45)}else i.type==="boss"&&i.attackType;!i.hitDone&&i.stateT>=(i.attackType==="slam"?.1:.06)&&(i.hitDone=!0,H_(i)),i.stateT>=i.strikeDur&&(i.type==="boss"&&i.attackType,i.state="recover",i.stateT=0)}else if(i.state==="recover"&&(i.stateT+=n,a=.62+Math.min(1,i.stateT/i.recoverDur)*.38,i.stateT>=i.recoverDur)){i.state="chase",i.stateT=0;let c=i.cfg.cooldown*(.82+Math.random()*.36);i.type==="boss"&&i.hp/i.maxHp<.34&&(c*=.72),i.cooldown=c}(i.state==="chase"||i.state==="recover")&&ht.alive&&!Dt.bossDefeated&&(i.facing=Ks(i.facing,Math.atan2(ht.pos.x-i.pos.x,ht.pos.z-i.pos.z),1-Math.exp(-3.5*n))),s.group.position.copy(i.pos),s.group.rotation.y=i.facing,au(s,n,t,{attack:a,hit:i.hitFlash,dead:0,spawn:o,moving:r,idle:1})}for(let e=0;e<$e.length;e++){const i=$e[e];if(!(i.state==="dead"||i.state==="spawn"))for(let s=e+1;s<$e.length;s++){const r=$e[s];if(r.state==="dead"||r.state==="spawn"||i.type==="boss"&&r.type==="boss")continue;let a=r.pos.x-i.pos.x,o=r.pos.z-i.pos.z,c=Math.hypot(a,o);const l=i.radius*.8+r.radius*.8;if(c>=l)continue;c<.001&&(a=Math.random()-.5,o=Math.random()-.5,c=Math.hypot(a,o)||1);const h=(l-c)*.5,u=a/c,f=o/c;i.type==="boss"?(r.pos.x+=u*h*2,r.pos.z+=f*h*2):r.type==="boss"?(i.pos.x-=u*h*2,i.pos.z-=f*h*2):(i.pos.x-=u*h,i.pos.z-=f*h,r.pos.x+=u*h,r.pos.z+=f*h),Tn(i.pos,i.radius*.45),Tn(r.pos,r.radius*.45)}}if(ht.alive&&!Dt.bossDefeated)for(const e of $e){if(e.type==="boss"||e.state==="dead"||e.state==="spawn"||e.state==="strike")continue;let i=e.pos.x-ht.pos.x,s=e.pos.z-ht.pos.z,r=Math.hypot(i,s);const a=e.radius+.85;r>=a||(r<.001&&(i=Math.sin(e.facing),s=Math.cos(e.facing),r=1),e.pos.x=ht.pos.x+i/r*a,e.pos.z=ht.pos.z+s/r*a,Tn(e.pos,e.radius*.45))}}function Lh(n,t,e){if(n.state==="dead"||n.state==="spawn"&&n.spawnT<n.spawnDur*.5)return!1;const i=e===2;n.hp=Math.max(0,n.hp-t),n.hitFlash=1;const s=n.pos.x-ht.pos.x,r=n.pos.z-ht.pos.z,a=Math.hypot(s,r)||1,o=n.type==="boss"?1.3:n.type==="brute"?7.2:i?16:12.5;n.knock.x+=s/a*o,n.knock.z+=r/a*o;const c=n.type==="boss"?2.2:n.type==="brute"?1.55:n.type==="stalker"?1.35:1.15;if(Gn.set(n.pos.x,c,n.pos.z),kt.impact(Gn,i?16765562:8255999,i?1.5:1),Pa(Gn,String(t),i?"is-crit":"",14),n.hp<=0)return n.type==="boss"?G_(n):Dh(n,e),!0;if(_h(n.model,n.hp/n.maxHp,n.state==="windup"||n.state==="strike"),Sn(n.cfg.hitSound,.045),n.type==="boss"){const l=n.hp/n.maxHp;!n.summon1&&l<=.66&&(n.summon1=!0,vu(n,["stalker","grunt"])),!n.summon2&&l<=.33&&(n.summon2=!0,vu(n,["stalker","brute"]))}return!0}function vu(n,t){Wn(.6),Sn("bossRoar",.4);const e=Math.random()*mr;t.forEach((i,s)=>{const r=e+s/t.length*mr,a=3.6+Math.random()*.9;ba(i,{x:n.pos.x+Math.cos(r)*a,z:n.pos.z+Math.sin(r)*a})}),kc("THE REGENT SUMMONS THE RIFT",1700),yi()}function Dh(n,t=0,e=!1){if(n.state==="dead")return;n.state="dead",n.deadT=0,n.hp=0,n.knock&&n.knock.set(0,0,0),n.model.bar&&(n.model.bar.sprite.visible=!1),Gt.kills++;const i=1+Math.min(Gt.chain,30)*.05,s=Math.round(n.cfg.score*i);Gt.score+=s;const r=(n.model.bar?n.cfg.barY:4.4)+.35;Pa(Gn.set(n.pos.x,r,n.pos.z),`+${s}`,"is-score",12),kt.sparkBurst({x:n.pos.x,y:r-.6,z:n.pos.z},{count:n.type==="brute"?24:14,color:16739229,color2:10217727,speed:n.type==="brute"?7:5,size:.34,life:.65,gravity:-7,up:.7,radius:.5}),kt.puff(n.pos,{count:n.type==="brute"?10:6,color:7230120,color2:2366020,size:n.type==="brute"?1.5:1,life:.8,up:.6,radius:.6,alpha:.3}),kt.ring(n.pos,{color:n.type==="brute"?16756842:16735130,from:.3,to:n.type==="brute"?2.8:1.8,duration:.38,thickness:.2,opacity:.6,height:.06}),Wn(n.type==="brute"?.55:.24),e?Sn("enemyDie",.1):Sn("enemyDie",.035),Ih(n),Er(),yi()}function Ih(n){const t=n.type==="boss"?12:n.type==="brute"?5:(n.type==="stalker",2);for(let e=0;e<t;e++){const i=n.type==="boss"?2+Math.floor(Math.random()*3):1+Math.floor(Math.random()*2);xo(n.pos.x,n.pos.z,"aether",i)}n.type==="brute"?xo(n.pos.x,n.pos.z,"heal",16):n.type!=="boss"&&Math.random()<.07&&xo(n.pos.x,n.pos.z,"heal",12)}function G_(n){if(n.state==="dead")return;n.state="dead",n.deadT=0,n.hp=0,n.knock.set(0,0,0),Gt.kills++;const t=Math.round(n.cfg.score*(1+Math.min(Gt.chain,30)*.05));Gt.score+=t,Gn.set(n.pos.x,3.6,n.pos.z),kt.ring(n.pos,{color:16727434,from:.5,to:7.2,duration:.85,thickness:.08,opacity:1,ease:"out",height:.06}),kt.ring(n.pos,{color:16765562,from:.3,to:4.6,duration:.7,thickness:.14,opacity:.9,ease:"out",height:.066}),kt.ring(n.pos,{color:10217727,from:6.2,to:.8,duration:.75,thickness:.05,opacity:.7,ease:"in",height:.07}),kt.sparkBurst({x:n.pos.x,y:2.2,z:n.pos.z},{count:60,color:16732058,color2:16769952,speed:11,size:.52,life:1.05,gravity:-5,up:.7,radius:1.2}),kt.sparkBurst({x:n.pos.x,y:2.6,z:n.pos.z},{count:34,color:9435903,color2:16777215,speed:7,size:.4,life:1.2,gravity:-2,up:.7,radius:1}),kt.puff(n.pos,{count:24,color:7228590,color2:1774136,size:2.6,life:1.3,up:.9,radius:2.2,alpha:.36,speed:4.2}),Wn(1.7),_i=.13,jt.play("bossDie"),Pa(Gn,`+${t}`,"is-score",8),Ih(n),Er(),W_(n)}function W_(n){if(!Dt.bossDefeated){Dt.bossDefeated=!0,Dt.wavePhase="bossDeath",Dt.victoryTimer=2.05,Dt.queue.length=0,ht.attack=null,ht.buffered=!1,ht.dashT=0,ht.knock.set(0,0,0),ht.iframes=2,ht.victoryT=.001,Gt.chain=0,Gt.comboTimer=0,Tr(!0),et.combo.classList.remove("is-active");for(const t of $e)t!==n&&t.state!=="dead"&&Dh(t,2,!0);jt.setMode("victory"),Sn("waveClear",.1),kc("THE HOLLOW REGENT IS UNDONE",2e3),yi()}}function Xc(){ae!=="playing"||!ht.alive||Dt.bossDefeated||(ht.attack?(ht.attack.t>ht.attack.dur*.28,ht.buffered=!0):ht.attackRecover<=0&&ht.dashT<=0&&dc())}function dc(){const n=ht;if(ae!=="playing"||!n.alive||Dt.bossDefeated||n.dashT>0)return;const t=n.graceTimer>0?(n.lastCombo+1)%3:0;n.lastCombo=t,n.buffered=!1,n.attack={t:0,dur:t===2?.44:.34,hitAt:t===2?.15:.115,combo:t,hitDone:!1};const e=B_(n.pos,5.3);e?n.facing=Math.atan2(e.pos.x-n.pos.x,e.pos.z-n.pos.z):n.moveBlend>.15&&(n.facing=Math.atan2(n.moveX,n.moveZ)),jt.play(`swing${t}`)}function X_(n){const t=ht,e=n.combo,i=t.facing;kt.slash(new C(t.pos.x,0,t.pos.z),i,e,8255999);const s=e===2?3.3:2.95,r=e===2?Math.PI:1.2;let a=0;for(const o of $e.slice()){if(o.state==="dead"||o.state==="spawn"&&o.spawnT<o.spawnDur*.5)continue;const c=o.pos.x-t.pos.x,l=o.pos.z-t.pos.z,h=Math.hypot(c,l);if(h-o.radius>s)continue;if(e!==2&&h>1.15){let f=Math.atan2(c,l)-i;f=Math.atan2(Math.sin(f),Math.cos(f));const d=Math.min(.75,Math.atan2(o.radius*.75,Math.max(h,.6)));if(Math.abs(f)>r+d)continue}const u=[20,22,38][e];Lh(o,u,e)&&a++}if(a>0&&(Gt.chain+=a,Gt.comboTimer=2.8,Gt.chain>Gt.bestChain&&(Gt.bestChain=Gt.chain),Tr(),_i=Math.max(_i,e===2?.07:.035),Wn(e===2?.55:.28),e===2)){const o=new C(t.pos.x,0,t.pos.z);kt.ring(o,{color:16766602,from:.45,to:4.2,duration:.4,thickness:.09,opacity:.85,ease:"out",height:.058}),kt.ring(o,{color:8255999,from:.2,to:2.7,duration:.34,thickness:.18,opacity:.7,ease:"out",height:.062}),kt.sparkBurst({x:t.pos.x,y:1.2,z:t.pos.z},{count:24,color:16766602,color2:8255999,speed:8.5,size:.36,life:.55,gravity:-5,up:.5,radius:1})}}function Uh(){const n=ht;if(ae!=="playing"||!n.alive||Dt.bossDefeated||n.dashT>0||n.dashCd>0)return;const t=Ch();let e,i;t.active?(e=t.x,i=t.z):(e=Math.sin(n.facing),i=Math.cos(n.facing));const s=Math.hypot(e,i)||1;n.dashDir.set(e/s,0,i/s),n.dashT=Mh,n.dashCd=fc,n.iframes=Math.max(n.iframes,.4),n.trailAcc=0,n.attack=null,n.buffered=!1,n.facing=Math.atan2(n.dashDir.x,n.dashDir.z),jt.play("dash"),kt.puff(n.pos,{count:8,color:11466495,color2:5983428,size:1,life:.45,speed:2.8,up:.3,radius:.4,alpha:.3}),kt.ring(n.pos,{color:8255999,from:.4,to:1.75,duration:.3,thickness:.16,opacity:.7,height:.058}),Wn(.16)}function pc(n,t){const e=ht;if(ae!=="playing"||!e.alive||Dt.bossDefeated||e.iframes>0||e.dashT>0)return;e.hp=Math.max(0,e.hp-n),e.iframes=.82,e.hurtT=.42;const i=e.pos.x-t.x,s=e.pos.z-t.z,r=Math.hypot(i,s)||1;e.knock.set(i/r*8,0,s/r*8),Gt.chain=0,Gt.comboTimer=0,Tr(!0),et.combo.classList.remove("is-active"),ei=1,Wn(.7),Gn.set(e.pos.x,1.3,e.pos.z),kt.impact(Gn,16739197,1.2),kt.sparkBurst({x:e.pos.x,y:1.15,z:e.pos.z},{count:12,color:16735086,color2:16765142,speed:5.2,size:.3,life:.45,gravity:-8,up:.5,radius:.35}),kt.ring(e.pos,{color:16735086,from:.3,to:1.8,duration:.36,thickness:.16,opacity:.7,height:.06}),jt.play("hurt"),wr(),e.hp<=0&&(e.alive=!1,e.deadT=0,e.deathTimer=1.4,e.attack=null,e.buffered=!1,e.dashT=0,e.victoryT=0,e.knock.set(0,0,0),jt.setIntensity(.18))}function _u(n,t){const e=ht;if(e.iframes=Math.max(0,e.iframes-n),e.hurtT=Math.max(0,e.hurtT-n),e.dashCd=Math.max(0,e.dashCd-n),e.attackRecover=Math.max(0,e.attackRecover-n),e.graceTimer=Math.max(0,e.graceTimer-n),e.knock.lengthSq()>.01&&(e.pos.x+=e.knock.x*n,e.pos.z+=e.knock.z*n,e.knock.multiplyScalar(Math.exp(-8*n))),!e.alive){e.deadT+=n,e.deathTimer-=n,e.attack=null,e.dashT=0,e.moveBlend=Ce(e.moveBlend,0,8,n),Tn(e.pos,aa),ze.root.rotation.y=e.facing,ma(ze,n,{time:t,move:0,attack:null,dash:0,hurt:0,dead:Math.min(1,e.deadT/.85),victory:0,blocking:0}),e.deathTimer<=0&&N_();return}if(Dt.bossDefeated){e.victoryT+=n,e.moveBlend=Ce(e.moveBlend,0,10,n),e.attack=null,e.dashT=0,Tn(e.pos,aa),ze.root.rotation.y=e.facing,ma(ze,n,{time:t,move:0,attack:null,dash:0,hurt:0,dead:0,victory:1,blocking:0});return}if(e.dashT>0){e.dashT-=n;const i=23*n;for(e.pos.x+=e.dashDir.x*i,e.pos.z+=e.dashDir.z*i,e.trailAcc+=n;e.trailAcc>.024;)e.trailAcc-=.024,kt.puff(e.pos,{count:1,color:11466495,color2:5983428,size:.9,life:.34,speed:.6,up:.25,radius:.25,alpha:.26}),kt.sparkBurst({x:e.pos.x,y:1+Math.random()*.6,z:e.pos.z},{count:2,color:8255999,color2:16777215,speed:1.6,size:.26,life:.28,gravity:0,up:.2,radius:.35});e.dashT<=0&&(e.dashT=0,kt.ring(e.pos,{color:8255999,from:.5,to:1.4,duration:.24,thickness:.16,opacity:.6,height:.058}))}else{const i=Ch();e.moveX=i.x,e.moveZ=i.z;let s=6.35;e.attack&&(s*=.16),i.active&&(e.pos.x+=i.x*s*n,e.pos.z+=i.z*s*n,e.attack||(e.facing=Ks(e.facing,Math.atan2(i.x,i.z),1-Math.exp(-16*n)))),e.moveBlend=Ce(e.moveBlend,i.active?1:0,13,n)}if(Tn(e.pos,aa),e.attack){if(e.attack.t+=n,e.attack.t>.05&&e.attack.t<e.attack.dur*.82){const i=e.attack.t/e.attack.dur,s=e.attack.combo===1?1:-1,r=e.facing+s*(1.1-i*2.1),a=e.attack.combo===2?2.05:1.85;kt.sparkBurst({x:e.pos.x+Math.sin(r)*a,y:1.25+e.attack.combo*.03,z:e.pos.z+Math.cos(r)*a},{count:1,color:8255999,color2:16777215,speed:1.2,size:.24,life:.26,gravity:0,up:.1,radius:.18})}!e.attack.hitDone&&e.attack.t>=e.attack.hitAt&&(e.attack.hitDone=!0,X_(e.attack)),e.attack.t>=e.attack.dur&&(e.attack=null,e.attackRecover=.045,e.graceTimer=.62,(e.buffered||du())&&e.alive&&!Dt.bossDefeated&&(e.buffered=!1,dc()))}else(du()||e.buffered)&&e.attackRecover<=0&&e.dashT<=0&&(e.buffered=!1,dc());Tn(e.pos,aa),ze.root.rotation.y=e.facing,ma(ze,n,{time:t,move:e.dashT>0?0:e.moveBlend,attack:e.attack?{t:e.attack.t,dur:e.attack.dur,combo:e.attack.combo}:null,dash:e.dashT>0?e.dashT/Mh:0,hurt:e.hurtT,dead:0,victory:0,blocking:0}),e.iframes>0&&e.hurtT<.1&&(ze.ring.material.opacity=.55+Math.sin(t*38)*.2)}const q_=new He(.17,0),Y_=new He(.22,0),Z_=new mn({color:12450815,toneMapped:!1}),K_=new mn({color:16765128,toneMapped:!1});function Nh(n,t){yn.remove(n.root),n.glow.material.dispose?.();const e=t??ri.indexOf(n);e>=0&&ri.splice(e,1)}function xo(n,t,e,i){ri.length>=64&&Nh(ri[0]);const s=e==="heal",r=new q(s?Y_:q_,s?K_:Z_);r.scale.set(1,1.35,1);const a=en(s?16744333:5236991,s?1.2:.95,.62),o=new me;o.add(r,a);const c=Math.random()*mr,l=1.6+Math.random()*2.4,h={root:o,mesh:r,glow:a,pos:new C(n+(Math.random()-.5)*.3,.9,t+(Math.random()-.5)*.3),vel:new C(Math.cos(c)*l,3.4+Math.random()*2.4,Math.sin(c)*l),age:0,value:i,kind:e,phase:Math.random()*mr};return o.position.copy(h.pos),yn.add(o),ri.push(h),h}function xu(n,t){for(let e=ri.length-1;e>=0;e--){const i=ri[e];i.age+=n;const s=ht.pos.x-i.pos.x,r=.95-i.pos.y,a=ht.pos.z-i.pos.z,o=Math.hypot(s,r,a);if(i.age<.42)i.vel.y-=15*n,i.pos.addScaledVector(i.vel,n),i.pos.y<.32&&(i.pos.y=.32,i.vel.y=Math.abs(i.vel.y)*.42,i.vel.x*=.7,i.vel.z*=.7);else if(ht.alive&&o<16&&(o<6.4||i.age>2.4)){const c=8.5+Math.min(14,(i.age-.42)*12);ir.set(s,r,a).normalize().multiplyScalar(c),i.vel.lerp(ir,1-Math.exp(-10*n)),i.pos.addScaledVector(i.vel,n)}else i.vel.multiplyScalar(Math.exp(-2*n)),i.pos.addScaledVector(i.vel,n),i.pos.y=Ce(i.pos.y,.42+Math.sin(t*2.6+i.phase)*.1,5,n);i.root.position.copy(i.pos),i.mesh.rotation.y+=n*3.4,i.mesh.rotation.x=Math.sin(t*2+i.phase)*.3,i.glow.material.opacity=.5+Math.sin(t*5+i.phase)*.15,ht.alive&&o<.85&&(i.kind==="heal"?(ht.hp=Math.min(Yn,ht.hp+i.value),wr(),kt.ring(ht.pos,{color:9306064,from:.3,to:1.8,duration:.38,thickness:.14,opacity:.8,height:.06}),kt.sparkBurst({x:ht.pos.x,y:1.2,z:ht.pos.z},{count:12,color:9306064,color2:16777215,speed:3.2,size:.3,life:.6,gravity:-2,up:.7,radius:.4}),Pa(ir.set(ht.pos.x,2.65,ht.pos.z),`+${i.value}`,"is-heal",8),jt.play("heal"),ei=Math.max(0,ei-.35)):(Gt.aether+=i.value,Gt.score+=20*i.value,Er(),kt.sparkBurst({x:ht.pos.x,y:1.15,z:ht.pos.z},{count:5,color:8255999,color2:16777215,speed:2.6,size:.26,life:.36,gravity:-1,up:.5,radius:.25}),Sn("pickup",.05)),Nh(i,e))}}function Fh(n){if(n<0||n>=Bi.length)return;const t=Bi[n];Dt.waveIndex=n,Dt.queue=t.queue.slice(),Dt.wavePhase="fight",Dt.spawnTimer=.2,Dt.waveDelay=0;const e=n===Bi.length-1;jt.setMode(e?"boss":"battle"),jt.setIntensity(e?.95:.32+n*.12),C_(`WAVE ${Sr[n]} OF V`,t.name,t.sub),jt.play("waveStart"),ne.foesShown=-1,yi(),Mi()}function J_(){Dt.wavePhase="clear",Dt.waveDelay=2.35;const n=200*(Dt.waveIndex+1);Gt.score+=n,ht.alive&&(ht.hp=Math.min(Yn,ht.hp+16),wr(),ei=0),kt.ring(ht.pos,{color:9306064,from:.4,to:3.4,duration:.6,thickness:.12,opacity:.8,height:.06}),kt.ring(ht.pos,{color:16766602,from:.3,to:2.2,duration:.45,thickness:.18,opacity:.7,height:.064}),kt.sparkBurst({x:ht.pos.x,y:1.4,z:ht.pos.z},{count:22,color:16766602,color2:9306064,speed:4.5,size:.32,life:.8,gravity:-2,up:.9,radius:.7}),jt.play("waveClear"),Er(),kc(`WAVE ${Sr[Dt.waveIndex]} CLEARED · +${n} RENOWN`,2e3),yi()}function $_(n){if(Dt.bossDefeated){Dt.victoryTimer-=n,Dt.victoryTimer<=0&&F_();return}if(!ht.alive)return;if(Dt.wavePhase==="idle"||Dt.wavePhase==="clear"){Dt.waveDelay-=n,Dt.waveDelay<=0&&Fh(Dt.waveIndex+1);return}if(Dt.wavePhase!=="fight")return;Dt.spawnTimer-=n;const t=Dt.waveIndex===Bi.length-1,e=t?1:7;if(Dt.queue.length&&Dt.spawnTimer<=0&&mu()<e){const i=Dt.queue.shift();i==="boss"?(ba("boss"),Dt.spawnTimer=1.3):(ba(i),Dt.spawnTimer=.56),yi()}!Dt.queue.length&&mu()===0&&(t||J_())}function Mu(n){Gt.chain>0&&(Gt.comboTimer-=n,Gt.comboTimer<=0&&(Gt.chain=0,Gt.comboTimer=0,Tr(!0),et.combo.classList.remove("is-active")));const e=!!Gt.boss&&Gt.boss.state!=="dead"||Dt.bossDefeated&&Dt.victoryTimer>.35?1:0;Sa=Ce(Sa,e,2.4,n)}const j_={move:0,attack:null,dash:0,hurt:0,dead:0,victory:0,blocking:0};let mc=performance.now(),yu=0,Mo=0,oa=0,ca=0;function Q_(n){ze&&(ht.pos.set(0,0,1.9),ht.facing=0,ze.root.rotation.y=0,ma(ze,n,{...j_,time:Je}))}function tx(n){if(ae!=="playing"||document.hidden||(Mo++,oa+=n,oa<2.2))return;const t=Mo/oa;Mo=0,oa=0,t<49&&nr>.72?(ca++,ca>=1&&(nr=Math.max(.7,nr-.18),Ra(),ca=0)):ca=0}function ex(n){if(ae==="playing"){gr+=n,_u(n,Je),gu(n,Je),xu(n,Je),ae==="playing"&&$_(n),Mu(n),ae==="playing"?T_(n):hu(n);return}if(ae==="title"){Q_(n),Eh(n);return}(ae==="victory"||ae==="defeat")&&(_u(n,Je),gu(n,Je),xu(n,Je),Mu(n),ae==="victory"&&Dt.bossDefeated&&(Dt.victoryTimer=Math.max(0,Dt.victoryTimer-n)),hu(n))}function Oh(n){if(requestAnimationFrame(Oh),!ze||!Ms)return;const t=Wt.clamp((n-mc)/1e3,1e-4,.05);if(mc=n,ae==="loading"){Je+=t,Eh(t),Ms.update(t,Je,ln,0),je.render(yn,ln),yu++,yu>=3&&U_();return}if(ae==="paused"){je.render(yn,ln);return}let e=t;_i>0&&ae==="playing"&&(_i=Math.max(0,_i-t),e*=.045),Je+=e,ex(e),Ms.update(e,Je,ln,Sa),kt.update(e),L_(t),jt.update(),tx(t),je.render(yn,ln)}window.__aetherfall={get state(){return ae},get hero(){return{hp:ht.hp,maxHp:Yn,alive:ht.alive,x:ht.pos.x,z:ht.pos.z,dashCd:ht.dashCd,iframes:ht.iframes,attack:!!ht.attack}},get run(){return{waveIndex:Dt.waveIndex,wavePhase:Dt.wavePhase,queue:Dt.queue.slice(),waveDelay:Dt.waveDelay,spawnTimer:Dt.spawnTimer,bossDefeated:Dt.bossDefeated,victoryTimer:Dt.victoryTimer,runTime:gr,worldTime:Je,hitstop:_i}},get game(){return{score:Gt.score,aether:Gt.aether,kills:Gt.kills,chain:Gt.chain,bestChain:Gt.bestChain,hasBoss:!!Gt.boss}},get enemies(){return $e.map(n=>({type:n.type,state:n.state,hp:n.hp,maxHp:n.maxHp,x:n.pos.x,z:n.pos.z}))},get render(){return{calls:je.info.render.calls,triangles:je.info.render.triangles,pixelRatio:je.getPixelRatio(),qualityScale:nr,programs:je.info.programs?.length??0}},get audio(){return{mode:jt.mode,muted:jt.muted,paused:jt.paused,ready:jt.ready,musicEnabled:jt.musicEnabled,sfxEnabled:jt.sfxEnabled}},startRun:ni,pauseGame:La,resumeGame:sr,quitToTitle:Da,damagePlayer:n=>pc(n,Gn.set(ht.pos.x,0,ht.pos.z-1)),spawnEnemy:n=>ba(n),hurt:n=>{ht.iframes=0,pc(Math.max(1,n),Gn.set(ht.pos.x,0,ht.pos.z-1))},heal:()=>{ht.hp=Yn,wr()},damageBoss:n=>{Gt.boss&&Gt.boss.state!=="dead"&&Lh(Gt.boss,Math.max(1,n),0)},skipWaveTimer:()=>{(Dt.wavePhase==="clear"||Dt.wavePhase==="idle")&&(Dt.waveDelay=.01)},beginWave:Fh};D_();Ra();requestAnimationFrame(n=>{mc=n,Oh(n)});
