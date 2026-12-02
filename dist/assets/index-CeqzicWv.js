(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const i of document.querySelectorAll('link[rel="modulepreload"]'))n(i);new MutationObserver(i=>{for(const s of i)if(s.type==="childList")for(const a of s.addedNodes)a.tagName==="LINK"&&a.rel==="modulepreload"&&n(a)}).observe(document,{childList:!0,subtree:!0});function e(i){const s={};return i.integrity&&(s.integrity=i.integrity),i.referrerPolicy&&(s.referrerPolicy=i.referrerPolicy),i.crossOrigin==="use-credentials"?s.credentials="include":i.crossOrigin==="anonymous"?s.credentials="omit":s.credentials="same-origin",s}function n(i){if(i.ep)return;i.ep=!0;const s=e(i);fetch(i.href,s)}})();const Hl="187",Zd=0,zc=1,Qd=2,ma=1,jd=2,sr=3,Pi=0,gn=1,dn=2,ys=0,Ss=1,un=2,Hc=3,Gc=4,tf=5,gs=100,ef=101,nf=102,sf=103,rf=104,af=200,of=201,lf=202,cf=203,bu=204,wu=205,hf=206,uf=207,df=208,ff=209,pf=210,mf=211,gf=212,_f=213,xf=214,Xo=0,qo=1,Yo=2,fr=3,Ko=4,$o=5,Jo=6,Zo=7,Ha=0,vf=1,Mf=2,pi=0,Tu=1,Eu=2,Au=3,Gl=4,Ru=5,Cu=6,Lu=7,Vc="attached",yf="detached",Pu=300,As=301,pr=302,ja=303,to=304,Ii=1e3,Yn=1001,Sa=1002,Xe=1003,Iu=1004,rr=1005,tn=1006,ga=1007,Kn=1008,vn=1009,Nu=1010,Du=1011,mr=1012,Vl=1013,Zn=1014,En=1015,Qn=1016,Wl=1017,Xl=1018,Rs=1020,Uu=35902,Fu=35899,Ou=1021,ku=1022,Un=1023,Ni=1026,Ci=1027,ql=1028,Yl=1029,Xi=1030,Kl=1031,$l=1033,_a=33776,xa=33777,va=33778,Ma=33779,Qo=35840,jo=35841,tl=35842,el=35843,nl=36196,il=37492,sl=37496,rl=37488,al=37489,ba=37490,ol=37491,ll=37808,cl=37809,hl=37810,ul=37811,dl=37812,fl=37813,pl=37814,ml=37815,gl=37816,_l=37817,xl=37818,vl=37819,Ml=37820,yl=37821,Sl=36492,bl=36494,wl=36495,Tl=36283,El=36284,wa=36285,Al=36286,Rl=2200,Bu=2201,Sf=2202,gr=2300,_r=2301,eo=2302,Wc=2303,_s=2400,xs=2401,Ta=2402,Jl=2500,zu=2501,bf=0,Hu=1,Cl=2,wf=3200,xr=0,Tf=1,Ri="",ge="srgb",yn="srgb-linear",Ea="linear",be="srgb",no=7680,Ef=519,Af=512,Rf=513,Cf=514,Gu=515,Lf=516,Pf=517,Vu=518,Wu=519,Xu=35044,Xc="300 es",Fn=2e3,vr=2001;function If(r){for(let t=r.length-1;t>=0;--t)if(r[t]>=65535)return!0;return!1}function qu(r){return ArrayBuffer.isView(r)&&!(r instanceof DataView)}function Mr(r){return document.createElementNS("http://www.w3.org/1999/xhtml",r)}function Nf(){const r=Mr("canvas");return r.style.display="block",r}const qc={};function Aa(...r){const t="THREE."+r.shift();console.log(t,...r)}function Yu(r){const t=r[0];if(typeof t=="string"&&t.startsWith("TSL:")){const e=r[1];e&&e.isStackTrace?r[0]+=" "+e.getLocation():r[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return r}function Dt(...r){r=Yu(r);const t="THREE."+r.shift();{const e=r[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...r)}}function Vt(...r){r=Yu(r);const t="THREE."+r.shift();{const e=r[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...r)}}function bs(...r){const t=r.join(" ");t in qc||(qc[t]=!0,Dt(...r))}function Df(r,t,e){return new Promise(function(n,i){function s(){switch(r.clientWaitSync(t,r.SYNC_FLUSH_COMMANDS_BIT,0)){case r.WAIT_FAILED:i();break;case r.TIMEOUT_EXPIRED:setTimeout(s,e);break;default:n()}}setTimeout(s,e)})}const Uf={[Xo]:Xo,[Yo]:Jo,[Ko]:Ko,[fr]:$o,[qo]:qo,[Jo]:Yo,[Zo]:Zo,[$o]:fr};class Ui{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){const n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){const n=this._listeners;if(n===void 0)return;const i=n[t];if(i!==void 0){const s=i.indexOf(e);s!==-1&&i.splice(s,1)}}dispatchEvent(t){const e=this._listeners;if(e===void 0)return;const n=e[t.type];if(n!==void 0){t.target=this;const i=n.slice(0);for(let s=0,a=i.length;s<a;s++)i[s].call(this,t);t.target=null}}}const rn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let Yc=1234567;const lr=Math.PI/180,Cs=180/Math.PI;function kn(){const r=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(rn[r&255]+rn[r>>8&255]+rn[r>>16&255]+rn[r>>24&255]+"-"+rn[t&255]+rn[t>>8&255]+"-"+rn[t>>16&15|64]+rn[t>>24&255]+"-"+rn[e&63|128]+rn[e>>8&255]+"-"+rn[e>>16&255]+rn[e>>24&255]+rn[n&255]+rn[n>>8&255]+rn[n>>16&255]+rn[n>>24&255]).toLowerCase()}function te(r,t,e){return Math.max(t,Math.min(e,r))}function Zl(r,t){return(r%t+t)%t}function Ff(r,t,e,n,i){return n+(r-t)*(i-n)/(e-t)}function Of(r,t,e){return r!==t?(e-r)/(t-r):0}function cr(r,t,e){return(1-e)*r+e*t}function kf(r,t,e,n){return cr(r,t,1-Math.exp(-e*n))}function Bf(r,t=1){return t-Math.abs(Zl(r,t*2)-t)}function zf(r,t,e){return r<=t?0:r>=e?1:(r=(r-t)/(e-t),r*r*(3-2*r))}function Hf(r,t,e){return r<=t?0:r>=e?1:(r=(r-t)/(e-t),r*r*r*(r*(r*6-15)+10))}function Gf(r,t){return r+Math.floor(Math.random()*(t-r+1))}function Vf(r,t){return r+Math.random()*(t-r)}function Wf(r){return r*(.5-Math.random())}function Xf(r){r!==void 0&&(Yc=r);let t=Yc+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function qf(r){return r*lr}function Yf(r){return r*Cs}function Kf(r){return r>0&&Number.isInteger(r)&&2**Math.round(Math.log2(r))===r}function $f(r){return Math.pow(2,Math.ceil(Math.log(r)/Math.LN2))}function Ku(r){return Math.pow(2,Math.floor(Math.log(r)/Math.LN2))}function Jf(r,t,e,n,i){const s=Math.cos,a=Math.sin,o=s(e/2),l=a(e/2),c=s((t+n)/2),h=a((t+n)/2),u=s((t-n)/2),d=a((t-n)/2),f=s((n-t)/2),p=a((n-t)/2);switch(i){case"XYX":r.set(o*h,l*u,l*d,o*c);break;case"YZY":r.set(l*d,o*h,l*u,o*c);break;case"ZXZ":r.set(l*u,l*d,o*h,o*c);break;case"XZX":r.set(o*h,l*p,l*f,o*c);break;case"YXY":r.set(l*f,o*h,l*p,o*c);break;case"ZYZ":r.set(l*p,l*f,o*h,o*c);break;default:Dt("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+i)}}function Ga(r){switch(r.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Ql(r,t){if(t.constructor===Float32Array)return r;const e=Ga(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(r/e,-1)}function jl(r,t){if(t.constructor===Float32Array)return r;const e=Ga(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(r*e)}const Zf={DEG2RAD:lr,RAD2DEG:Cs,generateUUID:kn,clamp:te,euclideanModulo:Zl,mapLinear:Ff,inverseLerp:Of,lerp:cr,damp:kf,pingpong:Bf,smoothstep:zf,smootherstep:Hf,randInt:Gf,randFloat:Vf,randFloatSpread:Wf,seededRandom:Xf,degToRad:qf,radToDeg:Yf,isPowerOfTwo:Kf,ceilPowerOfTwo:$f,floorPowerOfTwo:Ku,setQuaternionFromProperEuler:Jf,normalize:jl,denormalize:Ql},Tc=class Tc{constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const e=this.x,n=this.y,i=t.elements;return this.x=i[0]*e+i[3]*n+i[6],this.y=i[1]*e+i[4]*n+i[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=te(this.x,t.x,e.x),this.y=te(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=te(this.x,t,e),this.y=te(this.y,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(te(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(te(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){const n=Math.cos(e),i=Math.sin(e),s=this.x-t.x,a=this.y-t.y;return this.x=s*n-a*i+t.x,this.y=s*i+a*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};Tc.prototype.isVector2=!0;let st=Tc;class en{constructor(t=0,e=0,n=0,i=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=i}static slerpFlat(t,e,n,i,s,a,o){let l=n[i+0],c=n[i+1],h=n[i+2],u=n[i+3],d=s[a+0],f=s[a+1],p=s[a+2],_=s[a+3];if(u!==_||l!==d||c!==f||h!==p){let g=l*d+c*f+h*p+u*_;g<0&&(d=-d,f=-f,p=-p,_=-_,g=-g);let m=1-o;if(g<.9995){const M=Math.acos(g),S=Math.sin(M);m=Math.sin(m*M)/S,o=Math.sin(o*M)/S,l=l*m+d*o,c=c*m+f*o,h=h*m+p*o,u=u*m+_*o}else{l=l*m+d*o,c=c*m+f*o,h=h*m+p*o,u=u*m+_*o;const M=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=M,c*=M,h*=M,u*=M}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,n,i,s,a){const o=n[i],l=n[i+1],c=n[i+2],h=n[i+3],u=s[a],d=s[a+1],f=s[a+2],p=s[a+3];return t[e]=o*p+h*u+l*f-c*d,t[e+1]=l*p+h*d+c*u-o*f,t[e+2]=c*p+h*f+o*d-l*u,t[e+3]=h*p-o*u-l*d-c*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,i){return this._x=t,this._y=e,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){const n=t._x,i=t._y,s=t._z,a=t._order,o=Math.cos,l=Math.sin,c=o(n/2),h=o(i/2),u=o(s/2),d=l(n/2),f=l(i/2),p=l(s/2);switch(a){case"XYZ":this._x=d*h*u+c*f*p,this._y=c*f*u-d*h*p,this._z=c*h*p+d*f*u,this._w=c*h*u-d*f*p;break;case"YXZ":this._x=d*h*u+c*f*p,this._y=c*f*u-d*h*p,this._z=c*h*p-d*f*u,this._w=c*h*u+d*f*p;break;case"ZXY":this._x=d*h*u-c*f*p,this._y=c*f*u+d*h*p,this._z=c*h*p+d*f*u,this._w=c*h*u-d*f*p;break;case"ZYX":this._x=d*h*u-c*f*p,this._y=c*f*u+d*h*p,this._z=c*h*p-d*f*u,this._w=c*h*u+d*f*p;break;case"YZX":this._x=d*h*u+c*f*p,this._y=c*f*u+d*h*p,this._z=c*h*p-d*f*u,this._w=c*h*u-d*f*p;break;case"XZY":this._x=d*h*u-c*f*p,this._y=c*f*u-d*h*p,this._z=c*h*p+d*f*u,this._w=c*h*u+d*f*p;break;default:Dt("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){const n=e/2,i=Math.sin(n);return this._x=t.x*i,this._y=t.y*i,this._z=t.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){const e=t.elements,n=e[0],i=e[4],s=e[8],a=e[1],o=e[5],l=e[9],c=e[2],h=e[6],u=e[10],d=n+o+u;if(d>0){const f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(h-l)*f,this._y=(s-c)*f,this._z=(a-i)*f}else if(n>o&&n>u){const f=2*Math.sqrt(1+n-o-u);this._w=(h-l)/f,this._x=.25*f,this._y=(i+a)/f,this._z=(s+c)/f}else if(o>u){const f=2*Math.sqrt(1+o-n-u);this._w=(s-c)/f,this._x=(i+a)/f,this._y=.25*f,this._z=(l+h)/f}else{const f=2*Math.sqrt(1+u-n-o);this._w=(a-i)/f,this._x=(s+c)/f,this._y=(l+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(te(this.dot(t),-1,1)))}rotateTowards(t,e){const n=this.angleTo(t);if(n===0)return this;const i=Math.min(1,e/n);return this.slerp(t,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){const n=t._x,i=t._y,s=t._z,a=t._w,o=e._x,l=e._y,c=e._z,h=e._w;return this._x=n*h+a*o+i*c-s*l,this._y=i*h+a*l+s*o-n*c,this._z=s*h+a*c+n*l-i*o,this._w=a*h-n*o-i*l-s*c,this._onChangeCallback(),this}slerp(t,e){let n=t._x,i=t._y,s=t._z,a=t._w,o=this.dot(t);o<0&&(n=-n,i=-i,s=-s,a=-a,o=-o);let l=1-e;if(o<.9995){const c=Math.acos(o),h=Math.sin(c);l=Math.sin(l*c)/h,e=Math.sin(e*c)/h,this._x=this._x*l+n*e,this._y=this._y*l+i*e,this._z=this._z*l+s*e,this._w=this._w*l+a*e,this._onChangeCallback()}else this._x=this._x*l+n*e,this._y=this._y*l+i*e,this._z=this._z*l+s*e,this._w=this._w*l+a*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){const t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),s=Math.sqrt(n);return this.set(i*Math.sin(t),i*Math.cos(t),s*Math.sin(e),s*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}const Ec=class Ec{constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Kc.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Kc.setFromAxisAngle(t,e))}applyMatrix3(t){const e=this.x,n=this.y,i=this.z,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6]*i,this.y=s[1]*e+s[4]*n+s[7]*i,this.z=s[2]*e+s[5]*n+s[8]*i,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const e=this.x,n=this.y,i=this.z,s=t.elements,a=1/(s[3]*e+s[7]*n+s[11]*i+s[15]);return this.x=(s[0]*e+s[4]*n+s[8]*i+s[12])*a,this.y=(s[1]*e+s[5]*n+s[9]*i+s[13])*a,this.z=(s[2]*e+s[6]*n+s[10]*i+s[14])*a,this}applyQuaternion(t){const e=this.x,n=this.y,i=this.z,s=t.x,a=t.y,o=t.z,l=t.w,c=2*(a*i-o*n),h=2*(o*e-s*i),u=2*(s*n-a*e);return this.x=e+l*c+a*u-o*h,this.y=n+l*h+o*c-s*u,this.z=i+l*u+s*h-a*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const e=this.x,n=this.y,i=this.z,s=t.elements;return this.x=s[0]*e+s[4]*n+s[8]*i,this.y=s[1]*e+s[5]*n+s[9]*i,this.z=s[2]*e+s[6]*n+s[10]*i,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=te(this.x,t.x,e.x),this.y=te(this.y,t.y,e.y),this.z=te(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=te(this.x,t,e),this.y=te(this.y,t,e),this.z=te(this.z,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(te(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){const n=t.x,i=t.y,s=t.z,a=e.x,o=e.y,l=e.z;return this.x=i*l-s*o,this.y=s*a-n*l,this.z=n*o-i*a,this}projectOnVector(t){const e=t.lengthSq();if(e===0)return this.set(0,0,0);const n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return io.copy(this).projectOnVector(t),this.sub(io)}reflect(t){return this.sub(io.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(te(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y,i=this.z-t.z;return e*e+n*n+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){const i=Math.sin(e)*t;return this.x=i*Math.sin(n),this.y=Math.cos(e)*t,this.z=i*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){const e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),i=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=i,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};Ec.prototype.isVector3=!0;let C=Ec;const io=new C,Kc=new en,Ac=class Ac{constructor(t,e,n,i,s,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,i,s,a,o,l,c)}set(t,e,n,i,s,a,o,l,c){const h=this.elements;return h[0]=t,h[1]=i,h[2]=o,h[3]=e,h[4]=s,h[5]=l,h[6]=n,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,i=e.elements,s=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],h=n[4],u=n[7],d=n[2],f=n[5],p=n[8],_=i[0],g=i[3],m=i[6],M=i[1],S=i[4],y=i[7],E=i[2],A=i[5],v=i[8];return s[0]=a*_+o*M+l*E,s[3]=a*g+o*S+l*A,s[6]=a*m+o*y+l*v,s[1]=c*_+h*M+u*E,s[4]=c*g+h*S+u*A,s[7]=c*m+h*y+u*v,s[2]=d*_+f*M+p*E,s[5]=d*g+f*S+p*A,s[8]=d*m+f*y+p*v,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[1],i=t[2],s=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8];return e*a*h-e*o*c-n*s*h+n*o*l+i*s*c-i*a*l}invert(){const t=this.elements,e=t[0],n=t[1],i=t[2],s=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],u=h*a-o*c,d=o*l-h*s,f=c*s-a*l,p=e*u+n*d+i*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);const _=1/p;return t[0]=u*_,t[1]=(i*c-h*n)*_,t[2]=(o*n-i*a)*_,t[3]=d*_,t[4]=(h*e-i*l)*_,t[5]=(i*s-o*e)*_,t[6]=f*_,t[7]=(n*l-c*e)*_,t[8]=(a*e-n*s)*_,this}transpose(){let t;const e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,i,s,a,o){const l=Math.cos(s),c=Math.sin(s);return this.set(n*l,n*c,-n*(l*a+c*o)+a+t,-i*c,i*l,-i*(-c*a+l*o)+o+e,0,0,1),this}scale(t,e){return bs("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(so.makeScale(t,e)),this}rotate(t){return bs("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(so.makeRotation(-t)),this}translate(t,e){return bs("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(so.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){const e=this.elements,n=t.elements;for(let i=0;i<9;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}};Ac.prototype.isMatrix3=!0;let qt=Ac;const so=new qt,$c=new qt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Jc=new qt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Qf(){const r={enabled:!0,workingColorSpace:yn,spaces:{},convert:function(i,s,a){return this.enabled===!1||s===a||!s||!a||(this.spaces[s].transfer===be&&(i.r=mi(i.r),i.g=mi(i.g),i.b=mi(i.b)),this.spaces[s].primaries!==this.spaces[a].primaries&&(i.applyMatrix3(this.spaces[s].toXYZ),i.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===be&&(i.r=ws(i.r),i.g=ws(i.g),i.b=ws(i.b))),i},workingToColorSpace:function(i,s){return this.convert(i,this.workingColorSpace,s)},colorSpaceToWorking:function(i,s){return this.convert(i,s,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===Ri?Ea:this.spaces[i].transfer},getToneMappingMode:function(i){return this.spaces[i].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(i,s=this.workingColorSpace){return i.fromArray(this.spaces[s].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,s,a){return i.copy(this.spaces[a].fromXYZ).multiply(this.spaces[s].toXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return r.define({[yn]:{primaries:t,whitePoint:n,transfer:Ea,toXYZ:$c,fromXYZ:Jc,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:ge},outputColorSpaceConfig:{drawingBufferColorSpace:ge}},[ge]:{primaries:t,whitePoint:n,transfer:be,toXYZ:$c,fromXYZ:Jc,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:ge}}}),r}const ae=Qf();function mi(r){return r<.04045?r*.0773993808:Math.pow(r*.9478672986+.0521327014,2.4)}function ws(r){return r<.0031308?r*12.92:1.055*Math.pow(r,.41666)-.055}let Ki;class jf{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{Ki===void 0&&(Ki=Mr("canvas")),Ki.width=t.width,Ki.height=t.height;const i=Ki.getContext("2d");t instanceof ImageData?i.putImageData(t,0,0):i.drawImage(t,0,0,t.width,t.height),n=Ki}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const e=Mr("canvas");e.width=t.width,e.height=t.height;const n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);const i=n.getImageData(0,0,t.width,t.height),s=i.data;for(let a=0;a<s.length;a++)s[a]=mi(s[a]/255)*255;return n.putImageData(i,0,0),e}else if(t.data){const e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(mi(e[n]/255)*255):e[n]=mi(e[n]);return{data:e,width:t.width,height:t.height}}else return Dt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let tp=0;class tc{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:tp++}),this.uuid=kn(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){const e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let s;if(Array.isArray(i)){s=[];for(let a=0,o=i.length;a<o;a++)i[a].isDataTexture?s.push(ro(i[a].image)):s.push(ro(i[a]))}else s=ro(i);n.url=s}return e||(t.images[this.uuid]=n),n}}function ro(r){return typeof HTMLImageElement<"u"&&r instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&r instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&r instanceof ImageBitmap?jf.getDataURL(r):r.data?{data:Array.from(r.data),width:r.width,height:r.height,type:r.data.constructor.name}:(Dt("Texture: Unable to serialize Texture."),{})}let ep=0;const ao=new C;class qe extends Ui{constructor(t=qe.DEFAULT_IMAGE,e=qe.DEFAULT_MAPPING,n=Yn,i=Yn,s=tn,a=Kn,o=Un,l=vn,c=qe.DEFAULT_ANISOTROPY,h=Ri){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:ep++}),this.uuid=kn(),this.name="",this.source=new tc(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=s,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new st(0,0),this.repeat=new st(1,1),this.center=new st(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new qt,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(ao).x}get height(){return this.source.getSize(ao).y}get depth(){return this.source.getSize(ao).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(const e in t){const n=t[e];if(n===void 0){Dt(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}const i=this[e];if(i===void 0){Dt(`Texture.setValues(): property '${e}' does not exist.`);continue}i&&n&&i.isVector2&&n.isVector2||i&&n&&i.isVector3&&n.isVector3||i&&n&&i.isMatrix3&&n.isMatrix3?i.copy(n):this[e]=n}}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Pu)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Ii:t.x=t.x-Math.floor(t.x);break;case Yn:t.x=t.x<0?0:1;break;case Sa:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Ii:t.y=t.y-Math.floor(t.y);break;case Yn:t.y=t.y<0?0:1;break;case Sa:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}}qe.DEFAULT_IMAGE=null;qe.DEFAULT_MAPPING=Pu;qe.DEFAULT_ANISOTROPY=1;const Rc=class Rc{constructor(t=0,e=0,n=0,i=1){this.x=t,this.y=e,this.z=n,this.w=i}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,i){return this.x=t,this.y=e,this.z=n,this.w=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const e=this.x,n=this.y,i=this.z,s=this.w,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*i+a[12]*s,this.y=a[1]*e+a[5]*n+a[9]*i+a[13]*s,this.z=a[2]*e+a[6]*n+a[10]*i+a[14]*s,this.w=a[3]*e+a[7]*n+a[11]*i+a[15]*s,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);const e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,i,s;const l=t.elements,c=l[0],h=l[4],u=l[8],d=l[1],f=l[5],p=l[9],_=l[2],g=l[6],m=l[10];if(Math.abs(h-d)<.01&&Math.abs(u-_)<.01&&Math.abs(p-g)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+_)<.1&&Math.abs(p+g)<.1&&Math.abs(c+f+m-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;const S=(c+1)/2,y=(f+1)/2,E=(m+1)/2,A=(h+d)/4,v=(u+_)/4,T=(p+g)/4;return S>y&&S>E?S<.01?(n=0,i=.707106781,s=.707106781):(n=Math.sqrt(S),i=A/n,s=v/n):y>E?y<.01?(n=.707106781,i=0,s=.707106781):(i=Math.sqrt(y),n=A/i,s=T/i):E<.01?(n=.707106781,i=.707106781,s=0):(s=Math.sqrt(E),n=v/s,i=T/s),this.set(n,i,s,e),this}let M=Math.sqrt((g-p)*(g-p)+(u-_)*(u-_)+(d-h)*(d-h));return Math.abs(M)<.001&&(M=1),this.x=(g-p)/M,this.y=(u-_)/M,this.z=(d-h)/M,this.w=Math.acos((c+f+m-1)/2),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=te(this.x,t.x,e.x),this.y=te(this.y,t.y,e.y),this.z=te(this.z,t.z,e.z),this.w=te(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=te(this.x,t,e),this.y=te(this.y,t,e),this.z=te(this.z,t,e),this.w=te(this.w,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(te(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};Rc.prototype.isVector4=!0;let Te=Rc;class np extends Ui{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:tn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new Te(0,0,t,e),this.scissorTest=!1,this.viewport=new Te(0,0,t,e),this.textures=[];const i=n.count;for(let s=0;s<i;s++)this.textures[s]=new qe({width:t,height:e,depth:n.depth}),this.textures[s].isRenderTargetTexture=!0,this.textures[s].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){const e={minFilter:tn,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let i=0,s=this.textures.length;i<s;i++)this.textures[i].image.width=t,this.textures[i].image.height=e,this.textures[i].image.depth=n,this.textures[i].isData3DTexture!==!0&&(this.textures[i].isArrayTexture=this.textures[i].image.depth>1);this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;const i=Object.assign({},t.textures[e].image);this.textures[e].source=new tc(i)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){const e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Jn extends np{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}}class $u extends qe{constructor(t=null,e=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=Xe,this.minFilter=Xe,this.wrapR=Yn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class ip extends qe{constructor(t=null,e=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=Xe,this.minFilter=Xe,this.wrapR=Yn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}}const za=class za{constructor(t,e,n,i,s,a,o,l,c,h,u,d,f,p,_,g){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,i,s,a,o,l,c,h,u,d,f,p,_,g)}set(t,e,n,i,s,a,o,l,c,h,u,d,f,p,_,g){const m=this.elements;return m[0]=t,m[4]=e,m[8]=n,m[12]=i,m[1]=s,m[5]=a,m[9]=o,m[13]=l,m[2]=c,m[6]=h,m[10]=u,m[14]=d,m[3]=f,m[7]=p,m[11]=_,m[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new za().fromArray(this.elements)}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){const e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){const e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();const e=this.elements,n=t.elements,i=1/$i.setFromMatrixColumn(t,0).length(),s=1/$i.setFromMatrixColumn(t,1).length(),a=1/$i.setFromMatrixColumn(t,2).length();return e[0]=n[0]*i,e[1]=n[1]*i,e[2]=n[2]*i,e[3]=0,e[4]=n[4]*s,e[5]=n[5]*s,e[6]=n[6]*s,e[7]=0,e[8]=n[8]*a,e[9]=n[9]*a,e[10]=n[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){const e=this.elements,n=t.x,i=t.y,s=t.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(i),c=Math.sin(i),h=Math.cos(s),u=Math.sin(s);if(t.order==="XYZ"){const d=a*h,f=a*u,p=o*h,_=o*u;e[0]=l*h,e[4]=-l*u,e[8]=c,e[1]=f+p*c,e[5]=d-_*c,e[9]=-o*l,e[2]=_-d*c,e[6]=p+f*c,e[10]=a*l}else if(t.order==="YXZ"){const d=l*h,f=l*u,p=c*h,_=c*u;e[0]=d+_*o,e[4]=p*o-f,e[8]=a*c,e[1]=a*u,e[5]=a*h,e[9]=-o,e[2]=f*o-p,e[6]=_+d*o,e[10]=a*l}else if(t.order==="ZXY"){const d=l*h,f=l*u,p=c*h,_=c*u;e[0]=d-_*o,e[4]=-a*u,e[8]=p+f*o,e[1]=f+p*o,e[5]=a*h,e[9]=_-d*o,e[2]=-a*c,e[6]=o,e[10]=a*l}else if(t.order==="ZYX"){const d=a*h,f=a*u,p=o*h,_=o*u;e[0]=l*h,e[4]=p*c-f,e[8]=d*c+_,e[1]=l*u,e[5]=_*c+d,e[9]=f*c-p,e[2]=-c,e[6]=o*l,e[10]=a*l}else if(t.order==="YZX"){const d=a*l,f=a*c,p=o*l,_=o*c;e[0]=l*h,e[4]=_-d*u,e[8]=p*u+f,e[1]=u,e[5]=a*h,e[9]=-o*h,e[2]=-c*h,e[6]=f*u+p,e[10]=d-_*u}else if(t.order==="XZY"){const d=a*l,f=a*c,p=o*l,_=o*c;e[0]=l*h,e[4]=-u,e[8]=c*h,e[1]=d*u+_,e[5]=a*h,e[9]=f*u-p,e[2]=p*u-f,e[6]=o*h,e[10]=_*u+d}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(sp,t,rp)}lookAt(t,e,n){const i=this.elements;return _n.subVectors(t,e),_n.lengthSq()===0&&(_n.z=1),_n.normalize(),xi.crossVectors(n,_n),xi.lengthSq()===0&&(Math.abs(n.z)===1?_n.x+=1e-4:_n.z+=1e-4,_n.normalize(),xi.crossVectors(n,_n)),xi.normalize(),Nr.crossVectors(_n,xi),i[0]=xi.x,i[4]=Nr.x,i[8]=_n.x,i[1]=xi.y,i[5]=Nr.y,i[9]=_n.y,i[2]=xi.z,i[6]=Nr.z,i[10]=_n.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,i=e.elements,s=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],h=n[1],u=n[5],d=n[9],f=n[13],p=n[2],_=n[6],g=n[10],m=n[14],M=n[3],S=n[7],y=n[11],E=n[15],A=i[0],v=i[4],T=i[8],D=i[12],L=i[1],I=i[5],O=i[9],V=i[13],N=i[2],H=i[6],Y=i[10],k=i[14],nt=i[3],X=i[7],j=i[11],et=i[15];return s[0]=a*A+o*L+l*N+c*nt,s[4]=a*v+o*I+l*H+c*X,s[8]=a*T+o*O+l*Y+c*j,s[12]=a*D+o*V+l*k+c*et,s[1]=h*A+u*L+d*N+f*nt,s[5]=h*v+u*I+d*H+f*X,s[9]=h*T+u*O+d*Y+f*j,s[13]=h*D+u*V+d*k+f*et,s[2]=p*A+_*L+g*N+m*nt,s[6]=p*v+_*I+g*H+m*X,s[10]=p*T+_*O+g*Y+m*j,s[14]=p*D+_*V+g*k+m*et,s[3]=M*A+S*L+y*N+E*nt,s[7]=M*v+S*I+y*H+E*X,s[11]=M*T+S*O+y*Y+E*j,s[15]=M*D+S*V+y*k+E*et,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[4],i=t[8],s=t[12],a=t[1],o=t[5],l=t[9],c=t[13],h=t[2],u=t[6],d=t[10],f=t[14],p=t[3],_=t[7],g=t[11],m=t[15],M=l*f-c*d,S=o*f-c*u,y=o*d-l*u,E=a*f-c*h,A=a*d-l*h,v=a*u-o*h;return e*(_*M-g*S+m*y)-n*(p*M-g*E+m*A)+i*(p*S-_*E+m*v)-s*(p*y-_*A+g*v)}determinantAffine(){const t=this.elements,e=t[0],n=t[4],i=t[8],s=t[1],a=t[5],o=t[9],l=t[2],c=t[6],h=t[10];return e*(a*h-o*c)-n*(s*h-o*l)+i*(s*c-a*l)}transpose(){const t=this.elements;let e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){const i=this.elements;return t.isVector3?(i[12]=t.x,i[13]=t.y,i[14]=t.z):(i[12]=t,i[13]=e,i[14]=n),this}invert(){const t=this.elements,e=t[0],n=t[1],i=t[2],s=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],u=t[9],d=t[10],f=t[11],p=t[12],_=t[13],g=t[14],m=t[15],M=e*o-n*a,S=e*l-i*a,y=e*c-s*a,E=n*l-i*o,A=n*c-s*o,v=i*c-s*l,T=h*_-u*p,D=h*g-d*p,L=h*m-f*p,I=u*g-d*_,O=u*m-f*_,V=d*m-f*g,N=M*V-S*O+y*I+E*L-A*D+v*T;if(N===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const H=1/N;return t[0]=(o*V-l*O+c*I)*H,t[1]=(i*O-n*V-s*I)*H,t[2]=(_*v-g*A+m*E)*H,t[3]=(d*A-u*v-f*E)*H,t[4]=(l*L-a*V-c*D)*H,t[5]=(e*V-i*L+s*D)*H,t[6]=(g*y-p*v-m*S)*H,t[7]=(h*v-d*y+f*S)*H,t[8]=(a*O-o*L+c*T)*H,t[9]=(n*L-e*O-s*T)*H,t[10]=(p*A-_*y+m*M)*H,t[11]=(u*y-h*A-f*M)*H,t[12]=(o*D-a*I-l*T)*H,t[13]=(e*I-n*D+i*T)*H,t[14]=(_*S-p*E-g*M)*H,t[15]=(h*E-u*S+d*M)*H,this}scale(t){const e=this.elements,n=t.x,i=t.y,s=t.z;return e[0]*=n,e[4]*=i,e[8]*=s,e[1]*=n,e[5]*=i,e[9]*=s,e[2]*=n,e[6]*=i,e[10]*=s,e[3]*=n,e[7]*=i,e[11]*=s,this}getMaxScaleOnAxis(){const t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],i=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,i))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){const e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){const n=Math.cos(e),i=Math.sin(e),s=1-n,a=t.x,o=t.y,l=t.z,c=s*a,h=s*o;return this.set(c*a+n,c*o-i*l,c*l+i*o,0,c*o+i*l,h*o+n,h*l-i*a,0,c*l-i*o,h*l+i*a,s*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,i,s,a){return this.set(1,n,s,0,t,1,a,0,e,i,1,0,0,0,0,1),this}compose(t,e,n){const i=this.elements,s=e._x,a=e._y,o=e._z,l=e._w,c=s+s,h=a+a,u=o+o,d=s*c,f=s*h,p=s*u,_=a*h,g=a*u,m=o*u,M=l*c,S=l*h,y=l*u,E=n.x,A=n.y,v=n.z;return i[0]=(1-(_+m))*E,i[1]=(f+y)*E,i[2]=(p-S)*E,i[3]=0,i[4]=(f-y)*A,i[5]=(1-(d+m))*A,i[6]=(g+M)*A,i[7]=0,i[8]=(p+S)*v,i[9]=(g-M)*v,i[10]=(1-(d+_))*v,i[11]=0,i[12]=t.x,i[13]=t.y,i[14]=t.z,i[15]=1,this}decompose(t,e,n){const i=this.elements;t.x=i[12],t.y=i[13],t.z=i[14];const s=this.determinantAffine();if(s===0)return n.set(1,1,1),e.identity(),this;let a=$i.set(i[0],i[1],i[2]).length();const o=$i.set(i[4],i[5],i[6]).length(),l=$i.set(i[8],i[9],i[10]).length();s<0&&(a=-a),Ln.copy(this);const c=1/a,h=1/o,u=1/l;return Ln.elements[0]*=c,Ln.elements[1]*=c,Ln.elements[2]*=c,Ln.elements[4]*=h,Ln.elements[5]*=h,Ln.elements[6]*=h,Ln.elements[8]*=u,Ln.elements[9]*=u,Ln.elements[10]*=u,e.setFromRotationMatrix(Ln),n.x=a,n.y=o,n.z=l,this}makePerspective(t,e,n,i,s,a,o=Fn,l=!1){const c=this.elements,h=2*s/(e-t),u=2*s/(n-i),d=(e+t)/(e-t),f=(n+i)/(n-i);let p,_;if(l)p=s/(a-s),_=a*s/(a-s);else if(o===Fn)p=-(a+s)/(a-s),_=-2*a*s/(a-s);else if(o===vr)p=-a/(a-s),_=-a*s/(a-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=u,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=_,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,i,s,a,o=Fn,l=!1){const c=this.elements,h=2/(e-t),u=2/(n-i),d=-(e+t)/(e-t),f=-(n+i)/(n-i);let p,_;if(l)p=1/(a-s),_=a/(a-s);else if(o===Fn)p=-2/(a-s),_=-(a+s)/(a-s);else if(o===vr)p=-1/(a-s),_=-s/(a-s);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=u,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=p,c[14]=_,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){const e=this.elements,n=t.elements;for(let i=0;i<16;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}};za.prototype.isMatrix4=!0;let Kt=za;const $i=new C,Ln=new Kt,sp=new C(0,0,0),rp=new C(1,1,1),xi=new C,Nr=new C,_n=new C,Zc=new Kt,Qc=new en;class On{constructor(t=0,e=0,n=0,i=On.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=i}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,i=this._order){return this._x=t,this._y=e,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){const i=t.elements,s=i[0],a=i[4],o=i[8],l=i[1],c=i[5],h=i[9],u=i[2],d=i[6],f=i[10];switch(e){case"XYZ":this._y=Math.asin(te(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-a,s)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-te(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,s),this._z=0);break;case"ZXY":this._x=Math.asin(te(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,s));break;case"ZYX":this._y=Math.asin(-te(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(l,s)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(te(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,s)):(this._x=0,this._y=Math.atan2(o,f));break;case"XZY":this._z=Math.asin(-te(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,s)):(this._x=Math.atan2(-h,f),this._y=0);break;default:Dt("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Zc.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Zc,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Qc.setFromEuler(this),this.setFromQuaternion(Qc,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}On.DEFAULT_ORDER="XYZ";class Ju{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let ap=0;const jc=new C,Ji=new en,si=new Kt,Dr=new C,Bs=new C,op=new C,lp=new en,th=new C(1,0,0),eh=new C(0,1,0),nh=new C(0,0,1),ih={type:"added"},cp={type:"removed"},Zi={type:"childadded",child:null},oo={type:"childremoved",child:null};class Ie extends Ui{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:ap++}),this.uuid=kn(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Ie.DEFAULT_UP.clone();const t=new C,e=new On,n=new en,i=new C(1,1,1);function s(){n.setFromEuler(e,!1)}function a(){e.setFromQuaternion(n,void 0,!1)}e._onChange(s),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new Kt},normalMatrix:{value:new qt}}),this.matrix=new Kt,this.matrixWorld=new Kt,this.matrixAutoUpdate=Ie.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Ie.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Ju,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Ji.setFromAxisAngle(t,e),this.quaternion.multiply(Ji),this}rotateOnWorldAxis(t,e){return Ji.setFromAxisAngle(t,e),this.quaternion.premultiply(Ji),this}rotateX(t){return this.rotateOnAxis(th,t)}rotateY(t){return this.rotateOnAxis(eh,t)}rotateZ(t){return this.rotateOnAxis(nh,t)}translateOnAxis(t,e){return jc.copy(t).applyQuaternion(this.quaternion),this.position.add(jc.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(th,t)}translateY(t){return this.translateOnAxis(eh,t)}translateZ(t){return this.translateOnAxis(nh,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(si.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Dr.copy(t):Dr.set(t,e,n);const i=this.parent;this.updateWorldMatrix(!0,!1),Bs.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?si.lookAt(Bs,Dr,this.up):si.lookAt(Dr,Bs,this.up),this.quaternion.setFromRotationMatrix(si),i&&(si.extractRotation(i.matrixWorld),Ji.setFromRotationMatrix(si),this.quaternion.premultiply(Ji.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(Vt("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(ih),Zi.child=t,this.dispatchEvent(Zi),Zi.child=null):Vt("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(cp),oo.child=t,this.dispatchEvent(oo),oo.child=null),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),si.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),si.multiply(t.parent.matrixWorld)),t.applyMatrix4(si),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(ih),Zi.child=t,this.dispatchEvent(Zi),Zi.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,i=this.children.length;n<i;n++){const a=this.children[n].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);const i=this.children;for(let s=0,a=i.length;s<a;s++)i[s].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Bs,t,op),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Bs,lp,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);const e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverseVisible(t)}traverseAncestors(t){const e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);const t=this.pivot;if(t!==null){const e=t.x,n=t.y,i=t.z,s=this.matrix.elements;s[12]+=e-s[0]*e-s[4]*n-s[8]*i,s[13]+=n-s[1]*e-s[5]*n-s[9]*i,s[14]+=i-s[2]*e-s[6]*n-s[10]*i}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);const e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){const i=this.parent;if(t===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){const s=this.children;for(let a=0,o=s.length;a<o;a++)s[a].updateWorldMatrix(!1,!0,n)}}toJSON(t){const e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const i={};i.uuid=this.uuid,i.type=this.type,i.name=this.name,i.castShadow=this.castShadow,i.receiveShadow=this.receiveShadow,i.visible=this.visible,i.frustumCulled=this.frustumCulled,i.renderOrder=this.renderOrder,i.static=this.static,i.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.pivot!==null&&(i.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(i.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(i.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),i.instanceInfo=this._instanceInfo.map(o=>({...o})),i.availableInstanceIds=this._availableInstanceIds.slice(),i.availableGeometryIds=this._availableGeometryIds.slice(),i.nextIndexStart=this._nextIndexStart,i.nextVertexStart=this._nextVertexStart,i.geometryCount=this._geometryCount,i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.matricesTexture=this._matricesTexture.toJSON(t),i.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(i.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(i.boundingBox=this.boundingBox.toJSON()));function s(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=s(t.geometries,this.geometry);const o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){const l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){const u=l[c];s(t.shapes,u)}else s(t.shapes,l)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(t.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(s(t.materials,this.material[l]));i.material=o}else i.material=s(t.materials,this.material);if(this.children.length>0){i.children=[];for(let o=0;o<this.children.length;o++)i.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){i.animations=[];for(let o=0;o<this.animations.length;o++){const l=this.animations[o];i.animations.push(s(t.animations,l))}}if(e){const o=a(t.geometries),l=a(t.materials),c=a(t.textures),h=a(t.images),u=a(t.shapes),d=a(t.skeletons),f=a(t.animations),p=a(t.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),d.length>0&&(n.skeletons=d),f.length>0&&(n.animations=f),p.length>0&&(n.nodes=p)}return n.object=i,n;function a(o){const l=[];for(const c in o){const h=o[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){const i=t.children[n];this.add(i.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}}Ie.DEFAULT_UP=new C(0,1,0);Ie.DEFAULT_MATRIX_AUTO_UPDATE=!0;Ie.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;class fe extends Ie{constructor(){super(),this.isGroup=!0,this.type="Group"}}const hp={type:"move"};class lo{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new fe,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new fe,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new C,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new C),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new fe,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new C,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new C,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const e=this._hand;if(e)for(const n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let i=null,s=null,a=null;const o=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){a=!0;for(const _ of t.hand.values()){const g=e.getJointPose(_,n),m=this._getHandJoint(c,_);g!==null&&(m.matrix.fromArray(g.transform.matrix),m.matrix.decompose(m.position,m.quaternion,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=g.radius),m.visible=g!==null}const h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],d=h.position.distanceTo(u.position),f=.02,p=.005;c.inputState.pinching&&d>f+p?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&d<=f-p&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(s=e.getPose(t.gripSpace,n),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));o!==null&&(i=e.getPose(t.targetRaySpace,n),i===null&&s!==null&&(i=s),i!==null&&(o.matrix.fromArray(i.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,i.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(i.linearVelocity)):o.hasLinearVelocity=!1,i.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(i.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(hp)))}return o!==null&&(o.visible=i!==null),l!==null&&(l.visible=s!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){const n=new fe;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}}const Zu={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},vi={h:0,s:0,l:0},Ur={h:0,s:0,l:0};function co(r,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?r+(t-r)*6*e:e<1/2?t:e<2/3?r+(t-r)*6*(2/3-e):r}class Lt{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){const i=t;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=ge){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,ae.colorSpaceToWorking(this,e),this}setRGB(t,e,n,i=ae.workingColorSpace){return this.r=t,this.g=e,this.b=n,ae.colorSpaceToWorking(this,i),this}setHSL(t,e,n,i=ae.workingColorSpace){if(t=Zl(t,1),e=te(e,0,1),n=te(n,0,1),e===0)this.r=this.g=this.b=n;else{const s=n<=.5?n*(1+e):n+e-n*e,a=2*n-s;this.r=co(a,s,t+1/3),this.g=co(a,s,t),this.b=co(a,s,t-1/3)}return ae.colorSpaceToWorking(this,i),this}setStyle(t,e=ge){function n(s){s!==void 0&&parseFloat(s)<1&&Dt("Color: Alpha component of "+t+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(t)){let s;const a=i[1],o=i[2];switch(a){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,e);if(s=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(s[4]),this.setRGB(Math.min(100,parseFloat(s[1]))/100,Math.min(100,parseFloat(s[2]))/100,Math.min(100,parseFloat(s[3]))/100,e);break;case"hsl":case"hsla":if(s=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,e);break;default:Dt("Color: Unknown color model "+t)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(t)){const s=i[1],a=s.length;if(a===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(s,16),e);Dt("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=ge){const n=Zu[t.toLowerCase()];return n!==void 0?this.setHex(n,e):Dt("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=mi(t.r),this.g=mi(t.g),this.b=mi(t.b),this}copyLinearToSRGB(t){return this.r=ws(t.r),this.g=ws(t.g),this.b=ws(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=ge){return ae.workingToColorSpace(an.copy(this),t),Math.round(te(an.r*255,0,255))*65536+Math.round(te(an.g*255,0,255))*256+Math.round(te(an.b*255,0,255))}getHexString(t=ge){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=ae.workingColorSpace){ae.workingToColorSpace(an.copy(this),e);const n=an.r,i=an.g,s=an.b,a=Math.max(n,i,s),o=Math.min(n,i,s);let l,c;const h=(o+a)/2;if(o===a)l=0,c=0;else{const u=a-o;switch(c=h<=.5?u/(a+o):u/(2-a-o),a){case n:l=(i-s)/u+(i<s?6:0);break;case i:l=(s-n)/u+2;break;case s:l=(n-i)/u+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=ae.workingColorSpace){return ae.workingToColorSpace(an.copy(this),e),t.r=an.r,t.g=an.g,t.b=an.b,t}getStyle(t=ge){ae.workingToColorSpace(an.copy(this),t);const e=an.r,n=an.g,i=an.b;return t!==ge?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(t,e,n){return this.getHSL(vi),this.setHSL(vi.h+t,vi.s+e,vi.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(vi),t.getHSL(Ur);const n=cr(vi.h,Ur.h,e),i=cr(vi.s,Ur.s,e),s=cr(vi.l,Ur.l,e);return this.setHSL(n,i,s),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const e=this.r,n=this.g,i=this.b,s=t.elements;return this.r=s[0]*e+s[3]*n+s[6]*i,this.g=s[1]*e+s[4]*n+s[7]*i,this.b=s[2]*e+s[5]*n+s[8]*i,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const an=new Lt;Lt.NAMES=Zu;class ec{constructor(t,e=1,n=1e3){this.isFog=!0,this.name="",this.color=new Lt(t),this.near=e,this.far=n}clone(){return new ec(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}}class up extends Ie{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new On,this.environmentIntensity=1,this.environmentRotation=new On,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}}const Pn=new C,ri=new C,ho=new C,ai=new C,Qi=new C,ji=new C,sh=new C,uo=new C,fo=new C,po=new C,mo=new Te,go=new Te,_o=new Te;class Tn{constructor(t=new C,e=new C,n=new C){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,i){i.subVectors(n,e),Pn.subVectors(t,e),i.cross(Pn);const s=i.lengthSq();return s>0?i.multiplyScalar(1/Math.sqrt(s)):i.set(0,0,0)}static getBarycoord(t,e,n,i,s){Pn.subVectors(i,e),ri.subVectors(n,e),ho.subVectors(t,e);const a=Pn.dot(Pn),o=Pn.dot(ri),l=Pn.dot(ho),c=ri.dot(ri),h=ri.dot(ho),u=a*c-o*o;if(u===0)return s.set(0,0,0),null;const d=1/u,f=(c*l-o*h)*d,p=(a*h-o*l)*d;return s.set(1-f-p,p,f)}static containsPoint(t,e,n,i){return this.getBarycoord(t,e,n,i,ai)===null?!1:ai.x>=0&&ai.y>=0&&ai.x+ai.y<=1}static getInterpolation(t,e,n,i,s,a,o,l){return this.getBarycoord(t,e,n,i,ai)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(s,ai.x),l.addScaledVector(a,ai.y),l.addScaledVector(o,ai.z),l)}static getInterpolatedAttribute(t,e,n,i,s,a){return mo.setScalar(0),go.setScalar(0),_o.setScalar(0),mo.fromBufferAttribute(t,e),go.fromBufferAttribute(t,n),_o.fromBufferAttribute(t,i),a.setScalar(0),a.addScaledVector(mo,s.x),a.addScaledVector(go,s.y),a.addScaledVector(_o,s.z),a}static isFrontFacing(t,e,n,i){return Pn.subVectors(n,e),ri.subVectors(t,e),Pn.cross(ri).dot(i)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,i){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[i]),this}setFromAttributeAndIndices(t,e,n,i){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,i),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Pn.subVectors(this.c,this.b),ri.subVectors(this.a,this.b),Pn.cross(ri).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return Tn.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return Tn.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,i,s){return Tn.getInterpolation(t,this.a,this.b,this.c,e,n,i,s)}containsPoint(t){return Tn.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return Tn.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){const n=this.a,i=this.b,s=this.c;let a,o;Qi.subVectors(i,n),ji.subVectors(s,n),uo.subVectors(t,n);const l=Qi.dot(uo),c=ji.dot(uo);if(l<=0&&c<=0)return e.copy(n);fo.subVectors(t,i);const h=Qi.dot(fo),u=ji.dot(fo);if(h>=0&&u<=h)return e.copy(i);const d=l*u-h*c;if(d<=0&&l>=0&&h<=0&&l-h>0)return a=l/(l-h),e.copy(n).addScaledVector(Qi,a);po.subVectors(t,s);const f=Qi.dot(po),p=ji.dot(po);if(p>=0&&f<=p)return e.copy(s);const _=f*c-l*p;if(_<=0&&c>=0&&p<=0)return o=c/(c-p),e.copy(n).addScaledVector(ji,o);const g=h*p-f*u;if(g<=0&&u-h>=0&&f-p>=0)return sh.subVectors(s,i),o=(u-h)/(u-h+(f-p)),e.copy(i).addScaledVector(sh,o);const m=1/(g+_+d);return a=_*m,o=d*m,e.copy(n).addScaledVector(Qi,a).addScaledVector(ji,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}class jn{constructor(t=new C(1/0,1/0,1/0),e=new C(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(In.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(In.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){const n=In.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);const n=t.geometry;if(n!==void 0){const s=n.getAttribute("position");if(e===!0&&s!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let a=0,o=s.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,In):In.fromBufferAttribute(s,a),In.applyMatrix4(t.matrixWorld),this.expandByPoint(In);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Fr.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Fr.copy(n.boundingBox)),Fr.applyMatrix4(t.matrixWorld),this.union(Fr)}const i=t.children;for(let s=0,a=i.length;s<a;s++)this.expandByObject(i[s],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,In),In.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(zs),Or.subVectors(this.max,zs),ts.subVectors(t.a,zs),es.subVectors(t.b,zs),ns.subVectors(t.c,zs),Mi.subVectors(es,ts),yi.subVectors(ns,es),Bi.subVectors(ts,ns);let e=[0,-Mi.z,Mi.y,0,-yi.z,yi.y,0,-Bi.z,Bi.y,Mi.z,0,-Mi.x,yi.z,0,-yi.x,Bi.z,0,-Bi.x,-Mi.y,Mi.x,0,-yi.y,yi.x,0,-Bi.y,Bi.x,0];return!xo(e,ts,es,ns,Or)||(e=[1,0,0,0,1,0,0,0,1],!xo(e,ts,es,ns,Or))?!1:(kr.crossVectors(Mi,yi),e=[kr.x,kr.y,kr.z],xo(e,ts,es,ns,Or))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,In).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(In).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(oi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),oi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),oi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),oi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),oi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),oi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),oi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),oi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(oi),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}}const oi=[new C,new C,new C,new C,new C,new C,new C,new C],In=new C,Fr=new jn,ts=new C,es=new C,ns=new C,Mi=new C,yi=new C,Bi=new C,zs=new C,Or=new C,kr=new C,zi=new C;function xo(r,t,e,n,i){for(let s=0,a=r.length-3;s<=a;s+=3){zi.fromArray(r,s);const o=i.x*Math.abs(zi.x)+i.y*Math.abs(zi.y)+i.z*Math.abs(zi.z),l=t.dot(zi),c=e.dot(zi),h=n.dot(zi);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}const Ve=new C,Br=new st;let dp=0;class fn extends Ui{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:dp++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Xu,this.updateRanges=[],this.gpuType=En,this.version=0,this._normalizationScale=t!==void 0?Ga(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let i=0,s=this.itemSize;i<s;i++)this.array[t+i]=e.array[n+i];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Br.fromBufferAttribute(this,e),Br.applyMatrix3(t),this.setXY(e,Br.x,Br.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Ve.fromBufferAttribute(this,e),Ve.applyMatrix3(t),this.setXYZ(e,Ve.x,Ve.y,Ve.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Ve.fromBufferAttribute(this,e),Ve.applyMatrix4(t),this.setXYZ(e,Ve.x,Ve.y,Ve.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Ve.fromBufferAttribute(this,e),Ve.applyNormalMatrix(t),this.setXYZ(e,Ve.x,Ve.y,Ve.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Ve.fromBufferAttribute(this,e),Ve.transformDirection(t),this.setXYZ(e,Ve.x,Ve.y,Ve.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,i){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),i=this._normalize(i)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this}setXYZW(t,e,n,i,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),i=this._normalize(i),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this.array[t+3]=s,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){const e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):Ql(t,this.array)}_normalize(t){const e=this._normalizationScale;return e!==void 0?Math.round(t*e):jl(t,this.array)}}class Qu extends fn{constructor(t,e,n){super(new Uint16Array(t),e,n)}}class ju extends fn{constructor(t,e,n){super(new Uint32Array(t),e,n)}}class he extends fn{constructor(t,e,n){super(new Float32Array(t),e,n)}}const fp=new jn,Hs=new C,vo=new C;class ti{constructor(t=new C,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){const n=this.center;e!==void 0?n.copy(e):fp.setFromPoints(t).getCenter(n);let i=0;for(let s=0,a=t.length;s<a;s++)i=Math.max(i,n.distanceToSquared(t[s]));return this.radius=Math.sqrt(i),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){const e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){const n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Hs.subVectors(t,this.center);const e=Hs.lengthSq();if(e>this.radius*this.radius){const n=Math.sqrt(e),i=(n-this.radius)*.5;this.center.addScaledVector(Hs,i/n),this.radius+=i}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(vo.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Hs.copy(t.center).add(vo)),this.expandByPoint(Hs.copy(t.center).sub(vo))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}}let pp=0;const Sn=new Kt,Mo=new Ie,is=new C,xn=new jn,Gs=new jn,Ze=new C;class Oe extends Ui{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:pp++}),this.uuid=kn(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(If(t)?ju:Qu)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){const e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const s=new qt().getNormalMatrix(t);n.applyNormalMatrix(s),n.needsUpdate=!0}const i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(t),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return Sn.makeRotationFromQuaternion(t),this.applyMatrix4(Sn),this}rotateX(t){return Sn.makeRotationX(t),this.applyMatrix4(Sn),this}rotateY(t){return Sn.makeRotationY(t),this.applyMatrix4(Sn),this}rotateZ(t){return Sn.makeRotationZ(t),this.applyMatrix4(Sn),this}translate(t,e,n){return Sn.makeTranslation(t,e,n),this.applyMatrix4(Sn),this}scale(t,e,n){return Sn.makeScale(t,e,n),this.applyMatrix4(Sn),this}lookAt(t){return Mo.lookAt(t),Mo.updateMatrix(),this.applyMatrix4(Mo.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(is).negate(),this.translate(is.x,is.y,is.z),this}setFromPoints(t){const e=this.getAttribute("position");if(e===void 0){const n=[];for(let i=0,s=t.length;i<s;i++){const a=t[i];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new he(n,3))}else{const n=Math.min(t.length,e.count);for(let i=0;i<n;i++){const s=t[i];e.setXYZ(i,s.x,s.y,s.z||0)}t.length>e.count&&Dt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new jn);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Vt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new C(-1/0,-1/0,-1/0),new C(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,i=e.length;n<i;n++){const s=e[n];xn.setFromBufferAttribute(s),this.morphTargetsRelative?(Ze.addVectors(this.boundingBox.min,xn.min),this.boundingBox.expandByPoint(Ze),Ze.addVectors(this.boundingBox.max,xn.max),this.boundingBox.expandByPoint(Ze)):(this.boundingBox.expandByPoint(xn.min),this.boundingBox.expandByPoint(xn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Vt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ti);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Vt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new C,1/0);return}if(t){const n=this.boundingSphere.center;if(xn.setFromBufferAttribute(t),e)for(let s=0,a=e.length;s<a;s++){const o=e[s];Gs.setFromBufferAttribute(o),this.morphTargetsRelative?(Ze.addVectors(xn.min,Gs.min),xn.expandByPoint(Ze),Ze.addVectors(xn.max,Gs.max),xn.expandByPoint(Ze)):(xn.expandByPoint(Gs.min),xn.expandByPoint(Gs.max))}xn.getCenter(n);let i=0;for(let s=0,a=t.count;s<a;s++)Ze.fromBufferAttribute(t,s),i=Math.max(i,n.distanceToSquared(Ze));if(e)for(let s=0,a=e.length;s<a;s++){const o=e[s],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)Ze.fromBufferAttribute(o,c),l&&(is.fromBufferAttribute(t,c),Ze.add(is)),i=Math.max(i,n.distanceToSquared(Ze))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&Vt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){Vt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=e.position,i=e.normal,s=e.uv;let a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new fn(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));const o=[],l=[],c=new Uint8Array(n.count);for(let D=0;D<n.count;D++)o[D]=new C,l[D]=new C;const h=new C,u=new C,d=new C,f=new st,p=new st,_=new st,g=new C,m=new C;function M(D,L,I){c[D]=c[L]=c[I]=1,h.fromBufferAttribute(n,D),u.fromBufferAttribute(n,L),d.fromBufferAttribute(n,I),f.fromBufferAttribute(s,D),p.fromBufferAttribute(s,L),_.fromBufferAttribute(s,I),u.sub(h),d.sub(h),p.sub(f),_.sub(f);const O=1/(p.x*_.y-_.x*p.y);isFinite(O)&&(g.copy(u).multiplyScalar(_.y).addScaledVector(d,-p.y).multiplyScalar(O),m.copy(d).multiplyScalar(p.x).addScaledVector(u,-_.x).multiplyScalar(O),o[D].add(g),o[L].add(g),o[I].add(g),l[D].add(m),l[L].add(m),l[I].add(m))}let S=this.groups;S.length===0&&(S=[{start:0,count:t.count}]);for(let D=0,L=S.length;D<L;++D){const I=S[D],O=I.start,V=I.count;for(let N=O,H=O+V;N<H;N+=3)M(t.getX(N+0),t.getX(N+1),t.getX(N+2))}const y=new C,E=new C,A=new C,v=new C;function T(D){A.fromBufferAttribute(i,D),v.copy(A);const L=o[D];y.copy(L),y.sub(A.multiplyScalar(A.dot(L))).normalize(),E.crossVectors(v,L);const O=E.dot(l[D])<0?-1:1;a.setXYZW(D,y.x,y.y,y.z,O)}for(let D=0,L=n.count;D<L;++D)c[D]&&T(D);this._transformed=!0}computeVertexNormals(){const t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new fn(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let d=0,f=n.count;d<f;d++)n.setXYZ(d,0,0,0);const i=new C,s=new C,a=new C,o=new C,l=new C,c=new C,h=new C,u=new C;if(t)for(let d=0,f=t.count;d<f;d+=3){const p=t.getX(d+0),_=t.getX(d+1),g=t.getX(d+2);i.fromBufferAttribute(e,p),s.fromBufferAttribute(e,_),a.fromBufferAttribute(e,g),h.subVectors(a,s),u.subVectors(i,s),h.cross(u),o.fromBufferAttribute(n,p),l.fromBufferAttribute(n,_),c.fromBufferAttribute(n,g),o.add(h),l.add(h),c.add(h),n.setXYZ(p,o.x,o.y,o.z),n.setXYZ(_,l.x,l.y,l.z),n.setXYZ(g,c.x,c.y,c.z)}else for(let d=0,f=e.count;d<f;d+=3)i.fromBufferAttribute(e,d+0),s.fromBufferAttribute(e,d+1),a.fromBufferAttribute(e,d+2),h.subVectors(a,s),u.subVectors(i,s),h.cross(u),n.setXYZ(d+0,h.x,h.y,h.z),n.setXYZ(d+1,h.x,h.y,h.z),n.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Ze.fromBufferAttribute(t,e),Ze.normalize(),t.setXYZ(e,Ze.x,Ze.y,Ze.z)}toNonIndexed(){function t(o,l){const c=o.array,h=o.itemSize,u=o.normalized,d=new c.constructor(l.length*h);let f=0,p=0;for(let _=0,g=l.length;_<g;_++){o.isInterleavedBufferAttribute?f=l[_]*o.data.stride+o.offset:f=l[_]*h;for(let m=0;m<h;m++)d[p++]=c[f++]}return new fn(d,h,u)}if(this.index===null)return Dt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const e=new Oe,n=this.index.array,i=this.attributes;for(const o in i){const l=i[o],c=t(l,n);e.setAttribute(o,c)}const s=this.morphAttributes;for(const o in s){const l=[],c=s[o];for(let h=0,u=c.length;h<u;h++){const d=c[h],f=t(d,n);l.push(f)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;const a=this.groups;for(let o=0,l=a.length;o<l;o++){const c=a[o];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){const t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};const e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});const n=this.attributes;for(const l in n){const c=n[l];t.data.attributes[l]=c.toJSON(t.data)}const i={};let s=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],h=[];for(let u=0,d=c.length;u<d;u++){const f=c[u];h.push(f.toJSON(t.data))}h.length>0&&(i[l]=h,s=!0)}s&&(t.data.morphAttributes=i,t.data.morphTargetsRelative=this.morphTargetsRelative);const a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));const o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const e={};this.name=t.name;const n=t.index;n!==null&&this.setIndex(n.clone());const i=t.attributes;for(const c in i){const h=i[c];this.setAttribute(c,h.clone(e))}const s=t.morphAttributes;for(const c in s){const h=[],u=s[c];for(let d=0,f=u.length;d<f;d++)h.push(u[d].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;const a=t.groups;for(let c=0,h=a.length;c<h;c++){const u=a[c];this.addGroup(u.start,u.count,u.materialIndex)}const o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());const l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}}class td{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=Xu,this.updateRanges=[],this.version=0,this.uuid=kn()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let i=0,s=this.stride;i<s;i++)this.array[t+i]=e.array[n+i];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});const e=rh(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=this.array.slice(0).buffer);const n=new this.array.constructor(t.arrayBuffers[e]),i=new this.constructor(n,this.stride);return i.setUsage(this.usage),i}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});const e=rh(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=Array.from(new Uint32Array(this.array.slice(0).buffer)));const n={uuid:this.uuid,buffer:e,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}}function rh(r){return r.buffer._uuid===void 0&&(r.buffer._uuid=kn()),r.byteOffset===0&&r.byteLength===r.buffer.byteLength?r.buffer._uuid:r.buffer._uuid+":"+r.byteOffset+":"+r.byteLength}const ln=new C;class yr{constructor(t,e,n,i=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=i,this._normalizationScale=t!==void 0?Ga(t.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)ln.fromBufferAttribute(this,e),ln.applyMatrix4(t),this.setXYZ(e,ln.x,ln.y,ln.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)ln.fromBufferAttribute(this,e),ln.applyNormalMatrix(t),this.setXYZ(e,ln.x,ln.y,ln.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)ln.fromBufferAttribute(this,e),ln.transformDirection(t),this.setXYZ(e,ln.x,ln.y,ln.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=this._denormalize(e)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=this._denormalize(e)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=this._denormalize(e)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=this._denormalize(e)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,i){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n),i=this._normalize(i)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=i,this}setXYZW(t,e,n,i,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n),i=this._normalize(i),s=this._normalize(s)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=i,this.data.array[t+3]=s,this}clone(t){if(t===void 0){Aa("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let n=0;n<this.count;n++){const i=n*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)e.push(this.data.array[i+s])}return new fn(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new yr(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){Aa("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let n=0;n<this.count;n++){const i=n*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)e.push(this.data.array[i+s])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(t){const e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):Ql(t,this.data.array)}_normalize(t){const e=this._normalizationScale;return e!==void 0?Math.round(t*e):jl(t,this.data.array)}}const yo=new C,mp=new C,gp=new qt;class Ai{constructor(t=new C(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,i){return this.normal.set(t,e,n),this.constant=i,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){const i=yo.subVectors(n,e).cross(mp.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(i,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){const i=t.delta(yo),s=this.normal.dot(i);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;const a=-(t.start.dot(this.normal)+this.constant)/s;return n===!0&&(a<0||a>1)?null:e.copy(t.start).addScaledVector(i,a)}intersectsLine(t){const e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){const n=e||gp.getNormalMatrix(t),i=this.coplanarPoint(yo).applyMatrix4(t),s=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(s),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}}let _p=0;class Mn extends Ui{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:_p++}),this.uuid=kn(),this.name="",this.type="Material",this.blending=Ss,this.side=Pi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=bu,this.blendDst=wu,this.blendEquation=gs,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Lt(0,0,0),this.blendAlpha=0,this.depthFunc=fr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Ef,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=no,this.stencilZFail=no,this.stencilZPass=no,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const e in t){const n=t[e];if(n===void 0){Dt(`Material: parameter '${e}' has value of undefined.`);continue}const i=this[e];if(i===void 0){Dt(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(n):i&&i.isVector2&&n&&n.isVector2||i&&i.isEuler&&n&&n.isEuler||i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[e]=n}}toJSON(t){const e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});const n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(s=>s.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(s){const a=[];for(const o in s){const l=s[o];delete l.metadata,a.push(l)}return a}if(e){const s=i(t.textures),a=i(t.images);s.length>0&&(n.textures=s),a.length>0&&(n.images=a)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new Lt().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n=>new Ai().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new st().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new st().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const e=t.clippingPlanes;let n=null;if(e!==null){const i=e.length;n=new Array(i);for(let s=0;s!==i;++s)n[s]=e[s].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}}class $n extends Mn{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Lt(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}let ss;const Vs=new C,rs=new C,as=new C,os=new st,Ws=new st,ed=new Kt,zr=new C,Xs=new C,Hr=new C,ah=new st,So=new st,oh=new st;class di extends Ie{constructor(t=new $n){if(super(),this.isSprite=!0,this.type="Sprite",ss===void 0){ss=new Oe;const e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new td(e,5);ss.setIndex([0,1,2,0,2,3]),ss.setAttribute("position",new yr(n,3,0,!1)),ss.setAttribute("uv",new yr(n,2,3,!1))}this.geometry=ss,this.material=t,this.center=new st(.5,.5),this.count=1}intersectsFrustum(t){return t.intersectsSprite(this)}raycast(t,e){t.camera===null&&Vt('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),rs.setFromMatrixScale(this.matrixWorld),ed.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),as.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&rs.multiplyScalar(-as.z);const n=this.material.rotation;let i,s;n!==0&&(s=Math.cos(n),i=Math.sin(n));const a=this.center;Gr(zr.set(-.5,-.5,0),as,a,rs,i,s),Gr(Xs.set(.5,-.5,0),as,a,rs,i,s),Gr(Hr.set(.5,.5,0),as,a,rs,i,s),ah.set(0,0),So.set(1,0),oh.set(1,1);let o=t.ray.intersectTriangle(zr,Xs,Hr,!1,Vs);if(o===null&&(Gr(Xs.set(-.5,.5,0),as,a,rs,i,s),So.set(0,1),o=t.ray.intersectTriangle(zr,Hr,Xs,!1,Vs),o===null))return;const l=t.ray.origin.distanceTo(Vs);l<t.near||l>t.far||e.push({distance:l,point:Vs.clone(),uv:Tn.getInterpolation(Vs,zr,Xs,Hr,ah,So,oh,new st),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}toJSON(t){const e=super.toJSON(t);return e.object.center=this.center.toArray(),e}}function Gr(r,t,e,n,i,s){os.subVectors(r,e).addScalar(.5).multiply(n),i!==void 0?(Ws.x=s*os.x-i*os.y,Ws.y=i*os.x+s*os.y):Ws.copy(os),r.copy(t),r.x+=Ws.x,r.y+=Ws.y,r.applyMatrix4(ed)}const li=new C,bo=new C,Vr=new C,Wr=new C;class Va{constructor(t=new C,e=new C(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,li)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);const n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const e=li.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(li.copy(this.origin).addScaledVector(this.direction,e),li.distanceToSquared(t))}distanceSqToSegment(t,e,n,i){bo.copy(t).add(e).multiplyScalar(.5),Vr.copy(e).sub(t).normalize(),Wr.copy(this.origin).sub(bo);const s=t.distanceTo(e)*.5,a=-this.direction.dot(Vr),o=Wr.dot(this.direction),l=-Wr.dot(Vr),c=Wr.lengthSq(),h=Math.abs(1-a*a);let u,d,f,p;if(h>0)if(u=a*l-o,d=a*o-l,p=s*h,u>=0)if(d>=-p)if(d<=p){const _=1/h;u*=_,d*=_,f=u*(u+a*d+2*o)+d*(a*u+d+2*l)+c}else d=s,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*l)+c;else d=-s,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*l)+c;else d<=-p?(u=Math.max(0,-(-a*s+o)),d=u>0?-s:Math.min(Math.max(-s,-l),s),f=-u*u+d*(d+2*l)+c):d<=p?(u=0,d=Math.min(Math.max(-s,-l),s),f=d*(d+2*l)+c):(u=Math.max(0,-(a*s+o)),d=u>0?s:Math.min(Math.max(-s,-l),s),f=-u*u+d*(d+2*l)+c);else d=a>0?-s:s,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),i&&i.copy(bo).addScaledVector(Vr,d),f}intersectSphere(t,e){if(t.radius<0)return null;li.subVectors(t.center,this.origin);const n=li.dot(this.direction),i=li.dot(li)-n*n,s=t.radius*t.radius;if(i>s)return null;const a=Math.sqrt(s-i),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){const n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){const e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,i,s,a,o,l;const c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(n=(t.min.x-d.x)*c,i=(t.max.x-d.x)*c):(n=(t.max.x-d.x)*c,i=(t.min.x-d.x)*c),h>=0?(s=(t.min.y-d.y)*h,a=(t.max.y-d.y)*h):(s=(t.max.y-d.y)*h,a=(t.min.y-d.y)*h),n>a||s>i||((s>n||isNaN(n))&&(n=s),(a<i||isNaN(i))&&(i=a),u>=0?(o=(t.min.z-d.z)*u,l=(t.max.z-d.z)*u):(o=(t.max.z-d.z)*u,l=(t.min.z-d.z)*u),n>l||o>i)||((o>n||n!==n)&&(n=o),(l<i||i!==i)&&(i=l),i<0)?null:this.at(n>=0?n:i,e)}intersectsBox(t){return this.intersectBox(t,li)!==null}intersectTriangle(t,e,n,i,s){const a=this.origin,o=this.direction,l=o.x,c=o.y,h=o.z,u=t.x-a.x,d=t.y-a.y,f=t.z-a.z,p=e.x-a.x,_=e.y-a.y,g=e.z-a.z,m=n.x-a.x,M=n.y-a.y,S=n.z-a.z,y=Math.abs(l),E=Math.abs(c),A=Math.abs(h);let v,T,D,L,I,O,V,N,H,Y,k,nt;if(y>=E&&y>=A?(D=l,O=u,H=p,nt=m,l>=0?(v=c,T=h,L=d,I=f,V=_,N=g,Y=M,k=S):(v=h,T=c,L=f,I=d,V=g,N=_,Y=S,k=M)):E>=A?(D=c,O=d,H=_,nt=M,c>=0?(v=h,T=l,L=f,I=u,V=g,N=p,Y=S,k=m):(v=l,T=h,L=u,I=f,V=p,N=g,Y=m,k=S)):(D=h,O=f,H=g,nt=S,h>=0?(v=l,T=c,L=u,I=d,V=p,N=_,Y=m,k=M):(v=c,T=l,L=d,I=u,V=_,N=p,Y=M,k=m)),D===0)return null;const X=v/D,j=T/D,et=1/D,At=L-X*O,Ht=I-j*O,K=V-X*H,Mt=N-j*H,Rt=Y-X*nt,kt=k-j*nt,yt=Rt*Mt-kt*K,Bt=At*kt-Ht*Rt,Le=K*Ht-Mt*At;if(i){if(yt<0||Bt<0||Le<0)return null}else if((yt<0||Bt<0||Le<0)&&(yt>0||Bt>0||Le>0))return null;const Gt=yt+Bt+Le;if(Gt===0)return null;const ee=et*(yt*O+Bt*H+Le*nt);return(Gt>0?ee<0:ee>0)?null:this.at(ee/Gt,s)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class Me extends Mn{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Lt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new On,this.combine=Ha,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const lh=new Kt,Hi=new Va,Xr=new ti,ch=new C,qr=new C,Yr=new C,Kr=new C,wo=new C,$r=new C,hh=new C,Jr=new C;class St extends Ie{constructor(t=new Oe,e=new Me){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,a=i.length;s<a;s++){const o=i[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}getVertexPosition(t,e){const n=this.geometry,i=n.attributes.position,s=n.morphAttributes.position,a=n.morphTargetsRelative;e.fromBufferAttribute(i,t);const o=this.morphTargetInfluences;if(s&&o){$r.set(0,0,0);for(let l=0,c=s.length;l<c;l++){const h=o[l],u=s[l];h!==0&&(wo.fromBufferAttribute(u,t),a?$r.addScaledVector(wo,h):$r.addScaledVector(wo.sub(e),h))}e.add($r)}return e}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){const n=this.geometry,i=this.material,s=this.matrixWorld;i!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Xr.copy(n.boundingSphere),Xr.applyMatrix4(s),Hi.copy(t.ray).recast(t.near),!(Xr.containsPoint(Hi.origin)===!1&&(Hi.intersectSphere(Xr,ch)===null||Hi.origin.distanceToSquared(ch)>(t.far-t.near)**2))&&(lh.copy(s).invert(),Hi.copy(t.ray).applyMatrix4(lh),!(n.boundingBox!==null&&Hi.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,Hi)))}_computeIntersections(t,e,n){let i;const s=this.geometry,a=this.material,o=s.index,l=s.attributes.position,c=s.attributes.uv,h=s.attributes.uv1,u=s.attributes.normal,d=s.groups,f=s.drawRange;if(o!==null)if(Array.isArray(a))for(let p=0,_=d.length;p<_;p++){const g=d[p],m=a[g.materialIndex],M=Math.max(g.start,f.start),S=Math.min(o.count,Math.min(g.start+g.count,f.start+f.count));for(let y=M,E=S;y<E;y+=3){const A=o.getX(y),v=o.getX(y+1),T=o.getX(y+2);i=Zr(this,m,t,n,c,h,u,A,v,T),i&&(i.faceIndex=Math.floor(y/3),i.face.materialIndex=g.materialIndex,e.push(i))}}else{const p=Math.max(0,f.start),_=Math.min(o.count,f.start+f.count);for(let g=p,m=_;g<m;g+=3){const M=o.getX(g),S=o.getX(g+1),y=o.getX(g+2);i=Zr(this,a,t,n,c,h,u,M,S,y),i&&(i.faceIndex=Math.floor(g/3),e.push(i))}}else if(l!==void 0)if(Array.isArray(a))for(let p=0,_=d.length;p<_;p++){const g=d[p],m=a[g.materialIndex],M=Math.max(g.start,f.start),S=Math.min(l.count,Math.min(g.start+g.count,f.start+f.count));for(let y=M,E=S;y<E;y+=3){const A=y,v=y+1,T=y+2;i=Zr(this,m,t,n,c,h,u,A,v,T),i&&(i.faceIndex=Math.floor(y/3),i.face.materialIndex=g.materialIndex,e.push(i))}}else{const p=Math.max(0,f.start),_=Math.min(l.count,f.start+f.count);for(let g=p,m=_;g<m;g+=3){const M=g,S=g+1,y=g+2;i=Zr(this,a,t,n,c,h,u,M,S,y),i&&(i.faceIndex=Math.floor(g/3),e.push(i))}}}}function xp(r,t,e,n,i,s,a,o){let l;if(t.side===gn?l=n.intersectTriangle(a,s,i,!0,o):l=n.intersectTriangle(i,s,a,t.side===Pi,o),l===null)return null;Jr.copy(o),Jr.applyMatrix4(r.matrixWorld);const c=e.ray.origin.distanceTo(Jr);return c<e.near||c>e.far?null:{distance:c,point:Jr.clone(),object:r}}function Zr(r,t,e,n,i,s,a,o,l,c){r.getVertexPosition(o,qr),r.getVertexPosition(l,Yr),r.getVertexPosition(c,Kr);const h=xp(r,t,e,n,qr,Yr,Kr,hh);if(h){const u=new C;Tn.getBarycoord(hh,qr,Yr,Kr,u),i&&(h.uv=Tn.getInterpolatedAttribute(i,o,l,c,u,new st)),s&&(h.uv1=Tn.getInterpolatedAttribute(s,o,l,c,u,new st)),a&&(h.normal=Tn.getInterpolatedAttribute(a,o,l,c,u,new C),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));const d={a:o,b:l,c,normal:new C,materialIndex:0};Tn.getNormal(qr,Yr,Kr,d.normal),h.face=d,h.barycoord=u}return h}const qs=new Te,uh=new Te,dh=new Te,vp=new Te,fh=new Kt,Qr=new C,To=new ti,ph=new Kt,Eo=new Va;class Mp extends St{constructor(t,e){super(t,e),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=Vc,this.bindMatrix=new Kt,this.bindMatrixInverse=new Kt,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){const t=this.geometry;this.boundingBox===null&&(this.boundingBox=new jn),this.boundingBox.makeEmpty();const e=t.getAttribute("position");for(let n=0;n<e.count;n++)this.getVertexPosition(n,Qr),this.boundingBox.expandByPoint(Qr)}computeBoundingSphere(){const t=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new ti),this.boundingSphere.makeEmpty();const e=t.getAttribute("position");for(let n=0;n<e.count;n++)this.getVertexPosition(n,Qr),this.boundingSphere.expandByPoint(Qr)}copy(t,e){return super.copy(t,e),this.bindMode=t.bindMode,this.bindMatrix.copy(t.bindMatrix),this.bindMatrixInverse.copy(t.bindMatrixInverse),this.skeleton=t.skeleton,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}raycast(t,e){const n=this.material,i=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),To.copy(this.boundingSphere),To.applyMatrix4(i),t.ray.intersectsSphere(To)!==!1&&(ph.copy(i).invert(),Eo.copy(t.ray).applyMatrix4(ph),!(this.boundingBox!==null&&Eo.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(t,e,Eo)))}getVertexPosition(t,e){return super.getVertexPosition(t,e),this.applyBoneTransform(t,e),e}bind(t,e){this.skeleton=t,e===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),e=this.matrixWorld),this.bindMatrix.copy(e),this.bindMatrixInverse.copy(e).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){const t=new Te,e=this.geometry.attributes.skinWeight;for(let n=0,i=e.count;n<i;n++){t.fromBufferAttribute(e,n);const s=1/t.manhattanLength();s!==1/0?t.multiplyScalar(s):t.set(1,0,0,0),e.setXYZW(n,t.x,t.y,t.z,t.w)}}updateMatrixWorld(t){super.updateMatrixWorld(t),this.bindMode===Vc?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===yf?this.bindMatrixInverse.copy(this.bindMatrix).invert():Dt("SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(t,e){const n=this.skeleton,i=this.geometry;uh.fromBufferAttribute(i.attributes.skinIndex,t),dh.fromBufferAttribute(i.attributes.skinWeight,t),e.isVector4?(qs.copy(e),e.set(0,0,0,0)):(qs.set(e.x,e.y,e.z,1),e.set(0,0,0)),qs.applyMatrix4(this.bindMatrix);for(let s=0;s<4;s++){const a=dh.getComponent(s);if(a!==0){const o=uh.getComponent(s);fh.multiplyMatrices(n.bones[o].matrixWorld,n.boneInverses[o]),e.addScaledVector(vp.copy(qs).applyMatrix4(fh),a)}}return e.isVector4&&(e.w=qs.w),e.applyMatrix4(this.bindMatrixInverse)}}class nd extends Ie{constructor(){super(),this.isBone=!0,this.type="Bone"}}class nc extends qe{constructor(t=null,e=1,n=1,i,s,a,o,l,c=Xe,h=Xe,u,d){super(null,a,o,l,c,h,i,s,u,d),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}const mh=new Kt,yp=new Kt;class ic{constructor(t=[],e=[]){this.uuid=kn(),this.bones=t.slice(0),this.boneInverses=e,this.boneMatrices=null,this.previousBoneMatrices=null,this.boneTexture=null,this.previousBoneTexture=null,this.init()}init(){const t=this.bones,e=this.boneInverses;if(this.boneMatrices=new Float32Array(t.length*16),e.length===0)this.calculateInverses();else if(t.length!==e.length){Dt("Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,i=this.bones.length;n<i;n++)this.boneInverses.push(new Kt)}}calculateInverses(){this.boneInverses.length=0;for(let t=0,e=this.bones.length;t<e;t++){const n=new Kt;this.bones[t]&&n.copy(this.bones[t].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let t=0,e=this.bones.length;t<e;t++){const n=this.bones[t];n&&n.matrixWorld.copy(this.boneInverses[t]).invert()}for(let t=0,e=this.bones.length;t<e;t++){const n=this.bones[t];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){const t=this.bones,e=this.boneInverses,n=this.boneMatrices,i=this.boneTexture;for(let s=0,a=t.length;s<a;s++){const o=t[s]?t[s].matrixWorld:yp;mh.multiplyMatrices(o,e[s]),mh.toArray(n,s*16)}i!==null&&(i.needsUpdate=!0)}clone(){return new ic(this.bones,this.boneInverses)}computeBoneTexture(){let t=Math.sqrt(this.bones.length*4);t=Math.ceil(t/4)*4,t=Math.max(t,4);const e=new Float32Array(t*t*4);e.set(this.boneMatrices);const n=new nc(e,t,t,Un,En);return n.needsUpdate=!0,this.boneMatrices=e,this.boneTexture=n,this}getBoneByName(t){for(let e=0,n=this.bones.length;e<n;e++){const i=this.bones[e];if(i.name===t)return i}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null),this.previousBoneTexture!==null&&(this.previousBoneTexture.dispose(),this.previousBoneTexture=null)}fromJSON(t,e){this.uuid=t.uuid;for(let n=0,i=t.bones.length;n<i;n++){const s=t.bones[n];let a=e[s];a===void 0&&(Dt("Skeleton: No bone found with UUID:",s),a=new nd),this.bones.push(a),this.boneInverses.push(new Kt().fromArray(t.boneInverses[n]))}return this.init(),this}toJSON(){const t={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};t.uuid=this.uuid;const e=this.bones,n=this.boneInverses;for(let i=0,s=e.length;i<s;i++){const a=e[i];t.bones.push(a.uuid);const o=n[i];t.boneInverses.push(o.toArray())}return t}}class Ra extends fn{constructor(t,e,n,i=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){const t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}}const ls=new Kt,gh=new Kt,jr=[],_h=new jn,Sp=new Kt,Ys=new St,Ks=new ti;class id extends St{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Ra(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let i=0;i<n;i++)this.setMatrixAt(i,Sp)}computeBoundingBox(){const t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new jn),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,ls),_h.copy(t.boundingBox).applyMatrix4(ls),this.boundingBox.union(_h)}computeBoundingSphere(){const t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new ti),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,ls),Ks.copy(t.boundingSphere).applyMatrix4(ls),this.boundingSphere.union(Ks)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){const n=e.morphTargetInfluences,i=this.morphTexture.source.data.data,s=n.length+1,a=t*s+1;for(let o=0;o<n.length;o++)n[o]=i[a+o]}raycast(t,e){const n=this.matrixWorld,i=this.count;if(Ys.geometry=this.geometry,Ys.material=this.material,Ys.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Ks.copy(this.boundingSphere),Ks.applyMatrix4(n),t.ray.intersectsSphere(Ks)!==!1))for(let s=0;s<i;s++){this.getMatrixAt(s,ls),gh.multiplyMatrices(n,ls),Ys.matrixWorld=gh,Ys.raycast(t,jr);for(let a=0,o=jr.length;a<o;a++){const l=jr[a];l.instanceId=s,l.object=this,e.push(l)}jr.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new Ra(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){const n=e.morphTargetInfluences,i=n.length+1;this.morphTexture===null&&(this.morphTexture=new nc(new Float32Array(i*this.count),i,this.count,ql,En));const s=this.morphTexture.source.data.data;let a=0;for(let c=0;c<n.length;c++)a+=n[c];const o=this.geometry.morphTargetsRelative?1:1-a,l=i*t;return s[l]=o,s.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}}const Gi=new ti,bp=new st(.5,.5),ta=new C;class Sr{constructor(t=new Ai,e=new Ai,n=new Ai,i=new Ai,s=new Ai,a=new Ai){this.planes=[t,e,n,i,s,a]}set(t,e,n,i,s,a){const o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(n),o[3].copy(i),o[4].copy(s),o[5].copy(a),this}copy(t){const e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Fn,n=!1){const i=this.planes,s=t.elements,a=s[0],o=s[1],l=s[2],c=s[3],h=s[4],u=s[5],d=s[6],f=s[7],p=s[8],_=s[9],g=s[10],m=s[11],M=s[12],S=s[13],y=s[14],E=s[15];if(i[0].setComponents(c-a,f-h,m-p,E-M).normalize(),i[1].setComponents(c+a,f+h,m+p,E+M).normalize(),i[2].setComponents(c+o,f+u,m+_,E+S).normalize(),i[3].setComponents(c-o,f-u,m-_,E-S).normalize(),n)i[4].setComponents(l,d,g,y).normalize(),i[5].setComponents(c-l,f-d,m-g,E-y).normalize();else if(i[4].setComponents(c-l,f-d,m-g,E-y).normalize(),e===Fn)i[5].setComponents(c+l,f+d,m+g,E+y).normalize();else if(e===vr)i[5].setComponents(l,d,g,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Gi.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Gi.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Gi)}intersectsSprite(t){Gi.center.set(0,0,0);const e=bp.distanceTo(t.center);return Gi.radius=.7071067811865476+e,Gi.applyMatrix4(t.matrixWorld),this.intersectsSphere(Gi)}intersectsSphere(t){const e=this.planes,n=t.center,i=-t.radius;for(let s=0;s<6;s++)if(e[s].distanceToPoint(n)<i)return!1;return!0}intersectsBox(t){const e=this.planes;for(let n=0;n<6;n++){const i=e[n];if(ta.x=i.normal.x>0?t.max.x:t.min.x,ta.y=i.normal.y>0?t.max.y:t.min.y,ta.z=i.normal.z>0?t.max.z:t.min.z,i.distanceToPoint(ta)<0)return!1}return!0}containsPoint(t){const e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}const xh=new Kt;class sc{constructor(){this.coordinateSystem=Fn,this._frustums=[],this._count=0}setFromArrayCamera(t){const e=t.cameras,n=this._frustums;for(let i=0;i<e.length;i++){const s=e[i];xh.multiplyMatrices(s.projectionMatrix,s.matrixWorldInverse),n[i]===void 0&&(n[i]=new Sr),n[i].setFromProjectionMatrix(xh,s.coordinateSystem,s.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){const e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsObject(t))return!0;return!1}intersectsSprite(t){const e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSprite(t))return!0;return!1}intersectsSphere(t){const e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSphere(t))return!0;return!1}intersectsBox(t){const e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsBox(t))return!0;return!1}containsPoint(t){const e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;const e=this._frustums,n=t._frustums;for(let i=0;i<t._count;i++)e[i]===void 0&&(e[i]=new Sr),e[i].copy(n[i]);return this._count=t._count,this}clone(){return new sc().copy(this)}}class sd extends Mn{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Lt(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}}const Ca=new C,La=new C,vh=new Kt,$s=new Va,ea=new ti,Ao=new C,Mh=new C;class rc extends Ie{constructor(t=new Oe,e=new sd){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){const t=this.geometry;if(t.index===null){const e=t.attributes.position,n=[0];for(let i=1,s=e.count;i<s;i++)Ca.fromBufferAttribute(e,i-1),La.fromBufferAttribute(e,i),n[i]=n[i-1],n[i]+=Ca.distanceTo(La);t.setAttribute("lineDistance",new he(n,1))}else Dt("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){const n=this.geometry,i=this.matrixWorld,s=t.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),ea.copy(n.boundingSphere),ea.applyMatrix4(i),ea.radius+=s,t.ray.intersectsSphere(ea)===!1)return;vh.copy(i).invert(),$s.copy(t.ray).applyMatrix4(vh);const o=s/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=this.isLineSegments?2:1,h=n.index,d=n.attributes.position;if(h!==null){const f=Math.max(0,a.start),p=Math.min(h.count,a.start+a.count);for(let _=f,g=p-1;_<g;_+=c){const m=h.getX(_),M=h.getX(_+1),S=na(this,t,$s,l,m,M,_);S&&e.push(S)}if(this.isLineLoop){const _=h.getX(p-1),g=h.getX(f),m=na(this,t,$s,l,_,g,p-1);m&&e.push(m)}}else{const f=Math.max(0,a.start),p=Math.min(d.count,a.start+a.count);for(let _=f,g=p-1;_<g;_+=c){const m=na(this,t,$s,l,_,_+1,_);m&&e.push(m)}if(this.isLineLoop){const _=na(this,t,$s,l,p-1,f,p-1);_&&e.push(_)}}}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,a=i.length;s<a;s++){const o=i[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}}function na(r,t,e,n,i,s,a){const o=r.geometry.attributes.position;if(Ca.fromBufferAttribute(o,i),La.fromBufferAttribute(o,s),e.distanceSqToSegment(Ca,La,Ao,Mh)>n)return;Ao.applyMatrix4(r.matrixWorld);const c=t.ray.origin.distanceTo(Ao);if(!(c<t.near||c>t.far))return{distance:c,point:Mh.clone().applyMatrix4(r.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:r}}const yh=new C,Sh=new C;class wp extends rc{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const t=this.geometry;if(t.index===null){const e=t.attributes.position,n=[];for(let i=0,s=e.count;i<s;i+=2)yh.fromBufferAttribute(e,i),Sh.fromBufferAttribute(e,i+1),n[i]=i===0?0:n[i-1],n[i+1]=n[i]+yh.distanceTo(Sh);t.setAttribute("lineDistance",new he(n,1))}else Dt("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class Tp extends rc{constructor(t,e){super(t,e),this.isLineLoop=!0,this.type="LineLoop"}}class Wa extends Mn{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Lt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}const bh=new Kt,Ll=new Va,ia=new ti,sa=new C;class ac extends Ie{constructor(t=new Oe,e=new Wa){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){const n=this.geometry,i=this.matrixWorld,s=t.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),ia.copy(n.boundingSphere),ia.applyMatrix4(i),ia.radius+=s,t.ray.intersectsSphere(ia)===!1)return;bh.copy(i).invert(),Ll.copy(t.ray).applyMatrix4(bh);const o=s/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=n.index,u=n.attributes.position;if(c!==null){const d=Math.max(0,a.start),f=Math.min(c.count,a.start+a.count);for(let p=d,_=f;p<_;p++){const g=c.getX(p);sa.fromBufferAttribute(u,g),wh(sa,g,l,i,t,e,this)}}else{const d=Math.max(0,a.start),f=Math.min(u.count,a.start+a.count);for(let p=d,_=f;p<_;p++)sa.fromBufferAttribute(u,p),wh(sa,p,l,i,t,e,this)}}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,a=i.length;s<a;s++){const o=i[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}}function wh(r,t,e,n,i,s,a){const o=Ll.distanceSqToPoint(r);if(o<e){const l=new C;Ll.closestPointToPoint(r,l),l.applyMatrix4(n);const c=i.ray.origin.distanceTo(l);if(c<i.near||c>i.far)return;s.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:a})}}class rd extends qe{constructor(t=[],e=As,n,i,s,a,o,l,c,h){super(t,e,n,i,s,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class pn extends qe{constructor(t,e,n,i,s,a,o,l,c){super(t,e,n,i,s,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}}class Ls extends qe{constructor(t,e,n=Zn,i,s,a,o=Xe,l=Xe,c,h=Ni,u=1){if(h!==Ni&&h!==Ci)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const d={width:t,height:e,depth:u};super(d,i,s,a,o,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new tc(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){const e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}}class ad extends Ls{constructor(t,e=Zn,n=As,i,s,a=Xe,o=Xe,l,c=Ni){const h={width:t,height:t,depth:1},u=[h,h,h,h,h,h];super(t,t,e,n,i,s,a,o,l,c),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}}class od extends qe{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}}class ue extends Oe{constructor(t=1,e=1,n=1,i=1,s=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:i,heightSegments:s,depthSegments:a};const o=this;i=Math.floor(i),s=Math.floor(s),a=Math.floor(a);const l=[],c=[],h=[],u=[];let d=0,f=0;p("z","y","x",-1,-1,n,e,t,a,s,0),p("z","y","x",1,-1,n,e,-t,a,s,1),p("x","z","y",1,1,t,n,e,i,a,2),p("x","z","y",1,-1,t,n,-e,i,a,3),p("x","y","z",1,-1,t,e,n,i,s,4),p("x","y","z",-1,-1,t,e,-n,i,s,5),this.setIndex(l),this.setAttribute("position",new he(c,3)),this.setAttribute("normal",new he(h,3)),this.setAttribute("uv",new he(u,2));function p(_,g,m,M,S,y,E,A,v,T,D){const L=y/v,I=E/T,O=y/2,V=E/2,N=A/2,H=v+1,Y=T+1;let k=0,nt=0;const X=new C;for(let j=0;j<Y;j++){const et=j*I-V;for(let At=0;At<H;At++){const Ht=At*L-O;X[_]=Ht*M,X[g]=et*S,X[m]=N,c.push(X.x,X.y,X.z),X[_]=0,X[g]=0,X[m]=A>0?1:-1,h.push(X.x,X.y,X.z),u.push(At/v),u.push(1-j/T),k+=1}}for(let j=0;j<T;j++)for(let et=0;et<v;et++){const At=d+et+H*j,Ht=d+et+H*(j+1),K=d+(et+1)+H*(j+1),Mt=d+(et+1)+H*j;l.push(At,Ht,Mt),l.push(Ht,K,Mt),nt+=6}o.addGroup(f,nt,D),f+=nt,d+=k}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new ue(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}class Xa extends Oe{constructor(t=1,e=1,n=4,i=8,s=1){super(),this.type="CapsuleGeometry",this.parameters={radius:t,height:e,capSegments:n,radialSegments:i,heightSegments:s},e=Math.max(0,e),n=Math.max(1,Math.floor(n)),i=Math.max(3,Math.floor(i)),s=Math.max(1,Math.floor(s));const a=[],o=[],l=[],c=[],h=e/2,u=Math.PI/2*t,d=e,f=2*u+d,p=n*2+s,_=i+1,g=new C,m=new C;for(let M=0;M<=p;M++){let S=0,y=0,E=0,A=0;if(M<=n){const D=M/n,L=D*Math.PI/2;y=-h-t*Math.cos(L),E=t*Math.sin(L),A=-t*Math.cos(L),S=D*u}else if(M<=n+s){const D=(M-n)/s;y=-h+D*e,E=t,A=0,S=u+D*d}else{const D=(M-n-s)/n,L=D*Math.PI/2;y=h+t*Math.sin(L),E=t*Math.cos(L),A=t*Math.sin(L),S=u+d+D*u}const v=Math.max(0,Math.min(1,S/f));let T=0;M===0?T=.5/i:M===p&&(T=-.5/i);for(let D=0;D<=i;D++){const L=D/i,I=L*Math.PI*2,O=Math.sin(I),V=Math.cos(I);m.x=-E*V,m.y=y,m.z=E*O,o.push(m.x,m.y,m.z),g.set(-E*V,A,E*O),g.normalize(),l.push(g.x,g.y,g.z),c.push(L+T,v)}if(M>0){const D=(M-1)*_;for(let L=0;L<i;L++){const I=D+L,O=D+L+1,V=M*_+L,N=M*_+L+1;a.push(I,O,V),a.push(O,N,V)}}}this.setIndex(a),this.setAttribute("position",new he(o,3)),this.setAttribute("normal",new he(l,3)),this.setAttribute("uv",new he(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Xa(t.radius,t.height,t.capSegments,t.radialSegments,t.heightSegments)}}class oc extends Oe{constructor(t=1,e=32,n=0,i=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:i},e=Math.max(3,e);const s=[],a=[],o=[],l=[],c=new C,h=new st;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let u=0,d=3;u<=e;u++,d+=3){const f=n+u/e*i;c.x=t*Math.cos(f),c.y=t*Math.sin(f),a.push(c.x,c.y,c.z),o.push(0,0,1),h.x=(a[d]/t+1)/2,h.y=(a[d+1]/t+1)/2,l.push(h.x,h.y)}for(let u=1;u<=e;u++)s.push(u,u+1,0);this.setIndex(s),this.setAttribute("position",new he(a,3)),this.setAttribute("normal",new he(o,3)),this.setAttribute("uv",new he(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new oc(t.radius,t.segments,t.thetaStart,t.thetaLength)}}class Li extends Oe{constructor(t=1,e=1,n=1,i=32,s=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:i,heightSegments:s,openEnded:a,thetaStart:o,thetaLength:l};const c=this;i=Math.floor(i),s=Math.floor(s);const h=[],u=[],d=[],f=[];let p=0;const _=[],g=n/2;let m=0;M(),a===!1&&(t>0&&S(!0),e>0&&S(!1)),this.setIndex(h),this.setAttribute("position",new he(u,3)),this.setAttribute("normal",new he(d,3)),this.setAttribute("uv",new he(f,2));function M(){const y=new C,E=new C;let A=0;const v=(e-t)/n;for(let T=0;T<=s;T++){const D=[],L=T/s,I=L*(e-t)+t;for(let O=0;O<=i;O++){const V=O/i,N=V*l+o,H=Math.sin(N),Y=Math.cos(N);E.x=I*H,E.y=-L*n+g,E.z=I*Y,u.push(E.x,E.y,E.z),y.set(H,v,Y).normalize(),d.push(y.x,y.y,y.z),f.push(V,1-L),D.push(p++)}_.push(D)}for(let T=0;T<i;T++)for(let D=0;D<s;D++){const L=_[D][T],I=_[D+1][T],O=_[D+1][T+1],V=_[D][T+1];(t>0||D!==0)&&(h.push(L,I,V),A+=3),(e>0||D!==s-1)&&(h.push(I,O,V),A+=3)}c.addGroup(m,A,0),m+=A}function S(y){const E=p,A=new st,v=new C;let T=0;const D=y===!0?t:e,L=y===!0?1:-1;for(let O=1;O<=i;O++)u.push(0,g*L,0),d.push(0,L,0),f.push(.5,.5),p++;const I=p;for(let O=0;O<=i;O++){const N=O/i*l+o,H=Math.cos(N),Y=Math.sin(N);v.x=D*Y,v.y=g*L,v.z=D*H,u.push(v.x,v.y,v.z),d.push(0,L,0),A.x=H*.5+.5,A.y=Y*.5*L+.5,f.push(A.x,A.y),p++}for(let O=0;O<i;O++){const V=E+O,N=I+O;y===!0?h.push(N,N+1,V):h.push(N+1,N,V),T+=3}c.addGroup(m,T,y===!0?1:2),m+=T}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Li(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class lc extends Li{constructor(t=1,e=1,n=32,i=1,s=!1,a=0,o=Math.PI*2){super(0,t,e,n,i,s,a,o),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:i,openEnded:s,thetaStart:a,thetaLength:o}}static fromJSON(t){return new lc(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class ei{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Dt("Curve: .getPoint() not implemented.")}getPointAt(t,e){const n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){const t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const e=[];let n,i=this.getPoint(0),s=0;e.push(0);for(let a=1;a<=t;a++)n=this.getPoint(a/t),s+=n.distanceTo(i),e.push(s),i=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){const n=this.getLengths();let i=0;const s=n.length;let a;e?a=e:a=t*n[s-1];let o=0,l=s-1,c;for(;o<=l;)if(i=Math.floor(o+(l-o)/2),c=n[i]-a,c<0)o=i+1;else if(c>0)l=i-1;else{l=i;break}if(i=l,n[i]===a)return i/(s-1);const h=n[i],d=n[i+1]-h,f=(a-h)/d;return(i+f)/(s-1)}getTangent(t,e){let i=t-1e-4,s=t+1e-4;i<0&&(i=0),s>1&&(s=1);const a=this.getPoint(i),o=this.getPoint(s),l=e||(a.isVector2?new st:new C);return l.copy(o).sub(a).normalize(),l}getTangentAt(t,e){const n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){const n=new C,i=[],s=[],a=[],o=new C,l=new Kt;for(let f=0;f<=t;f++){const p=f/t;i[f]=this.getTangentAt(p,new C)}s[0]=new C,a[0]=new C;let c=Number.MAX_VALUE;const h=Math.abs(i[0].x),u=Math.abs(i[0].y),d=Math.abs(i[0].z);h<=c&&(c=h,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),d<=c&&n.set(0,0,1),o.crossVectors(i[0],n).normalize(),s[0].crossVectors(i[0],o),a[0].crossVectors(i[0],s[0]);for(let f=1;f<=t;f++){if(s[f]=s[f-1].clone(),a[f]=a[f-1].clone(),o.crossVectors(i[f-1],i[f]),o.length()>Number.EPSILON){o.normalize();const p=Math.acos(te(i[f-1].dot(i[f]),-1,1));s[f].applyMatrix4(l.makeRotationAxis(o,p))}a[f].crossVectors(i[f],s[f])}if(e===!0){let f=Math.acos(te(s[0].dot(s[t]),-1,1));f/=t,i[0].dot(o.crossVectors(s[0],s[t]))>0&&(f=-f);for(let p=1;p<=t;p++)s[p].applyMatrix4(l.makeRotationAxis(i[p],f*p)),a[p].crossVectors(i[p],s[p])}return{tangents:i,normals:s,binormals:a}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){const t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}}class cc extends ei{constructor(t=0,e=0,n=1,i=1,s=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=i,this.aStartAngle=s,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(t,e=new st){const n=e,i=Math.PI*2;let s=this.aEndAngle-this.aStartAngle;const a=Math.abs(s)<Number.EPSILON;for(;s<0;)s+=i;for(;s>i;)s-=i;s<Number.EPSILON&&(a?s=0:s=i),this.aClockwise===!0&&!a&&(s===i?s=-i:s=s-i);const o=this.aStartAngle+t*s;let l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){const h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),d=l-this.aX,f=c-this.aY;l=d*h-f*u+this.aX,c=d*u+f*h+this.aY}return n.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){const t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}}class Ep extends cc{constructor(t,e,n,i,s,a){super(t,e,n,n,i,s,a),this.isArcCurve=!0,this.type="ArcCurve"}}function hc(){let r=0,t=0,e=0,n=0;function i(s,a,o,l){r=s,t=o,e=-3*s+3*a-2*o-l,n=2*s-2*a+o+l}return{initCatmullRom:function(s,a,o,l,c){i(a,o,c*(o-s),c*(l-a))},initNonuniformCatmullRom:function(s,a,o,l,c,h,u){let d=(a-s)/c-(o-s)/(c+h)+(o-a)/h,f=(o-a)/h-(l-a)/(h+u)+(l-o)/u;d*=h,f*=h,i(a,o,d,f)},calc:function(s){const a=s*s,o=a*s;return r+t*s+e*a+n*o}}}const Th=new C,Eh=new C,Ro=new hc,Co=new hc,Lo=new hc;class ld extends ei{constructor(t=[],e=!1,n="centripetal",i=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=i}getPoint(t,e=new C){const n=e,i=this.points,s=i.length,a=(s-(this.closed?0:1))*t;let o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/s)+1)*s:l===0&&o===s-1&&(o=s-2,l=1);let c,h;this.closed||o>0?c=i[(o-1)%s]:(Eh.subVectors(i[0],i[1]).add(i[0]),c=Eh);const u=i[o%s],d=i[(o+1)%s];if(this.closed||o+2<s?h=i[(o+2)%s]:(Th.subVectors(i[s-1],i[s-2]).add(i[s-1]),h=Th),this.curveType==="centripetal"||this.curveType==="chordal"){const f=this.curveType==="chordal"?.5:.25;let p=Math.pow(c.distanceToSquared(u),f),_=Math.pow(u.distanceToSquared(d),f),g=Math.pow(d.distanceToSquared(h),f);_<1e-4&&(_=1),p<1e-4&&(p=_),g<1e-4&&(g=_),Ro.initNonuniformCatmullRom(c.x,u.x,d.x,h.x,p,_,g),Co.initNonuniformCatmullRom(c.y,u.y,d.y,h.y,p,_,g),Lo.initNonuniformCatmullRom(c.z,u.z,d.z,h.z,p,_,g)}else this.curveType==="catmullrom"&&(Ro.initCatmullRom(c.x,u.x,d.x,h.x,this.tension),Co.initCatmullRom(c.y,u.y,d.y,h.y,this.tension),Lo.initCatmullRom(c.z,u.z,d.z,h.z,this.tension));return n.set(Ro.calc(l),Co.calc(l),Lo.calc(l)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const i=t.points[e];this.points.push(i.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const i=this.points[e];t.points.push(i.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const i=t.points[e];this.points.push(new C().fromArray(i))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}}function Ah(r,t,e,n,i){const s=(n-t)*.5,a=(i-e)*.5,o=r*r,l=r*o;return(2*e-2*n+s+a)*l+(-3*e+3*n-2*s-a)*o+s*r+e}function Ap(r,t){const e=1-r;return e*e*t}function Rp(r,t){return 2*(1-r)*r*t}function Cp(r,t){return r*r*t}function hr(r,t,e,n){return Ap(r,t)+Rp(r,e)+Cp(r,n)}function Lp(r,t){const e=1-r;return e*e*e*t}function Pp(r,t){const e=1-r;return 3*e*e*r*t}function Ip(r,t){return 3*(1-r)*r*r*t}function Np(r,t){return r*r*r*t}function ur(r,t,e,n,i){return Lp(r,t)+Pp(r,e)+Ip(r,n)+Np(r,i)}class cd extends ei{constructor(t=new st,e=new st,n=new st,i=new st){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=i}getPoint(t,e=new st){const n=e,i=this.v0,s=this.v1,a=this.v2,o=this.v3;return n.set(ur(t,i.x,s.x,a.x,o.x),ur(t,i.y,s.y,a.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class Dp extends ei{constructor(t=new C,e=new C,n=new C,i=new C){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=i}getPoint(t,e=new C){const n=e,i=this.v0,s=this.v1,a=this.v2,o=this.v3;return n.set(ur(t,i.x,s.x,a.x,o.x),ur(t,i.y,s.y,a.y,o.y),ur(t,i.z,s.z,a.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class hd extends ei{constructor(t=new st,e=new st){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new st){const n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new st){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Up extends ei{constructor(t=new C,e=new C){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new C){const n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new C){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class ud extends ei{constructor(t=new st,e=new st,n=new st){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new st){const n=e,i=this.v0,s=this.v1,a=this.v2;return n.set(hr(t,i.x,s.x,a.x),hr(t,i.y,s.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class dd extends ei{constructor(t=new C,e=new C,n=new C){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new C){const n=e,i=this.v0,s=this.v1,a=this.v2;return n.set(hr(t,i.x,s.x,a.x),hr(t,i.y,s.y,a.y),hr(t,i.z,s.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class fd extends ei{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new st){const n=e,i=this.points,s=(i.length-1)*t,a=Math.floor(s),o=s-a,l=i[a===0?a:a-1],c=i[a],h=i[a>i.length-2?i.length-1:a+1],u=i[a>i.length-3?i.length-1:a+2];return n.set(Ah(o,l.x,c.x,h.x,u.x),Ah(o,l.y,c.y,h.y,u.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const i=t.points[e];this.points.push(i.clone())}return this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const i=this.points[e];t.points.push(i.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const i=t.points[e];this.points.push(new st().fromArray(i))}return this}}var Pa=Object.freeze({__proto__:null,ArcCurve:Ep,CatmullRomCurve3:ld,CubicBezierCurve:cd,CubicBezierCurve3:Dp,EllipseCurve:cc,LineCurve:hd,LineCurve3:Up,QuadraticBezierCurve:ud,QuadraticBezierCurve3:dd,SplineCurve:fd});class Fp extends ei{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(t){this.curves.push(t)}closePath(){const t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){const n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Pa[n](e,t))}return this}getPoint(t,e){const n=t*this.getLength(),i=this.getCurveLengths();let s=0;for(;s<i.length;){if(i[s]>=n){const a=i[s]-n,o=this.curves[s],l=o.getLength(),c=l===0?0:1-a/l;return o.getPointAt(c,e)}s++}return null}getLength(){const t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const t=[];let e=0;for(let n=0,i=this.curves.length;n<i;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){const e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){const e=[];let n;for(let i=0,s=this.curves;i<s.length;i++){const a=s[i],o=a.isEllipseCurve?t*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?t*a.points.length:t,l=a.getPoints(o);for(let c=0;c<l.length;c++){const h=l[c];n&&n.equals(h)||(e.push(h),n=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){const i=t.curves[e];this.curves.push(i.clone())}return this.autoClose=t.autoClose,this.cacheLengths=null,this}toJSON(){const t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){const i=this.curves[e];t.curves.push(i.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){const i=t.curves[e];this.curves.push(new Pa[i.type]().fromJSON(i))}return this.cacheLengths=null,this}}class Rh extends Fp{constructor(t){super(),this.type="Path",this.currentPoint=new st,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){const n=new hd(this.currentPoint.clone(),new st(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,i){const s=new ud(this.currentPoint.clone(),new st(t,e),new st(n,i));return this.curves.push(s),this.currentPoint.set(n,i),this}bezierCurveTo(t,e,n,i,s,a){const o=new cd(this.currentPoint.clone(),new st(t,e),new st(n,i),new st(s,a));return this.curves.push(o),this.currentPoint.set(s,a),this}splineThru(t){const e=[this.currentPoint.clone()].concat(t),n=new fd(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,i,s,a){const o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+o,e+l,n,i,s,a),this}absarc(t,e,n,i,s,a){return this.absellipse(t,e,n,n,i,s,a),this}ellipse(t,e,n,i,s,a,o,l){const c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+c,e+h,n,i,s,a,o,l),this}absellipse(t,e,n,i,s,a,o,l){const c=new cc(t,e,n,i,s,a,o,l);if(this.curves.length>0){const u=c.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(c);const h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){const t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}}class pd extends Rh{constructor(t){super(t),this.uuid=kn(),this.type="Shape",this.holes=[]}getPointsHoles(t){const e=[];for(let n=0,i=this.holes.length;n<i;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){const i=t.holes[e];this.holes.push(i.clone())}return this}toJSON(){const t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){const i=this.holes[e];t.holes.push(i.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){const i=t.holes[e];this.holes.push(new Rh().fromJSON(i))}return this}}function Op(r,t,e=2){const n=t&&t.length,i=n?t[0]*e:r.length;let s=md(r,0,i,e,!0);const a=[];if(!s||s.next===s.prev)return a;let o,l,c;if(n&&(s=Gp(r,t,s,e)),r.length>80*e){o=r[0],l=r[1];let h=o,u=l;for(let d=e;d<i;d+=e){const f=r[d],p=r[d+1];f<o&&(o=f),p<l&&(l=p),f>h&&(h=f),p>u&&(u=p)}c=Math.max(h-o,u-l),c=c!==0?32767/c:0}return br(s,a,e,o,l,c,0),a}function md(r,t,e,n,i){let s;if(i===jp(r,t,e,n)>0)for(let a=t;a<e;a+=n)s=Ch(a/n|0,r[a],r[a+1],s);else for(let a=e-n;a>=t;a-=n)s=Ch(a/n|0,r[a],r[a+1],s);return s&&Ps(s,s.next)&&(Tr(s),s=s.next),s}function qi(r,t){if(!r)return r;t||(t=r);let e=r,n;do if(n=!1,!e.steiner&&(Ps(e,e.next)||Ue(e.prev,e,e.next)===0)){if(Tr(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function br(r,t,e,n,i,s,a){if(!r)return;!a&&s&&Yp(r,n,i,s);let o=r;for(;r.prev!==r.next;){const l=r.prev,c=r.next;if(s?Bp(r,n,i,s):kp(r)){t.push(l.i,r.i,c.i),Tr(r),r=c.next,o=c.next;continue}if(r=c,r===o){a?a===1?(r=zp(qi(r),t),br(r,t,e,n,i,s,2)):a===2&&Hp(r,t,e,n,i,s):br(qi(r),t,e,n,i,s,1);break}}}function kp(r){const t=r.prev,e=r,n=r.next;if(Ue(t,e,n)>=0)return!1;const i=t.x,s=e.x,a=n.x,o=t.y,l=e.y,c=n.y,h=Math.min(i,s,a),u=Math.min(o,l,c),d=Math.max(i,s,a),f=Math.max(o,l,c);let p=n.next;for(;p!==t;){if(p.x>=h&&p.x<=d&&p.y>=u&&p.y<=f&&ar(i,o,s,l,a,c,p.x,p.y)&&Ue(p.prev,p,p.next)>=0)return!1;p=p.next}return!0}function Bp(r,t,e,n){const i=r.prev,s=r,a=r.next;if(Ue(i,s,a)>=0)return!1;const o=i.x,l=s.x,c=a.x,h=i.y,u=s.y,d=a.y,f=Math.min(o,l,c),p=Math.min(h,u,d),_=Math.max(o,l,c),g=Math.max(h,u,d),m=Pl(f,p,t,e,n),M=Pl(_,g,t,e,n);let S=r.prevZ,y=r.nextZ;for(;S&&S.z>=m&&y&&y.z<=M;){if(S.x>=f&&S.x<=_&&S.y>=p&&S.y<=g&&S!==i&&S!==a&&ar(o,h,l,u,c,d,S.x,S.y)&&Ue(S.prev,S,S.next)>=0||(S=S.prevZ,y.x>=f&&y.x<=_&&y.y>=p&&y.y<=g&&y!==i&&y!==a&&ar(o,h,l,u,c,d,y.x,y.y)&&Ue(y.prev,y,y.next)>=0))return!1;y=y.nextZ}for(;S&&S.z>=m;){if(S.x>=f&&S.x<=_&&S.y>=p&&S.y<=g&&S!==i&&S!==a&&ar(o,h,l,u,c,d,S.x,S.y)&&Ue(S.prev,S,S.next)>=0)return!1;S=S.prevZ}for(;y&&y.z<=M;){if(y.x>=f&&y.x<=_&&y.y>=p&&y.y<=g&&y!==i&&y!==a&&ar(o,h,l,u,c,d,y.x,y.y)&&Ue(y.prev,y,y.next)>=0)return!1;y=y.nextZ}return!0}function zp(r,t){let e=r;do{const n=e.prev,i=e.next.next;!Ps(n,i)&&_d(n,e,e.next,i)&&wr(n,i)&&wr(i,n)&&(t.push(n.i,e.i,i.i),Tr(e),Tr(e.next),e=r=i),e=e.next}while(e!==r);return qi(e)}function Hp(r,t,e,n,i,s){let a=r;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&Jp(a,o)){let l=xd(a,o);a=qi(a,a.next),l=qi(l,l.next),br(a,t,e,n,i,s,0),br(l,t,e,n,i,s,0);return}o=o.next}a=a.next}while(a!==r)}function Gp(r,t,e,n){const i=[];for(let s=0,a=t.length;s<a;s++){const o=t[s]*n,l=s<a-1?t[s+1]*n:r.length,c=md(r,o,l,n,!1);c===c.next&&(c.steiner=!0),i.push($p(c))}i.sort(Vp);for(let s=0;s<i.length;s++)e=Wp(i[s],e);return e}function Vp(r,t){let e=r.x-t.x;if(e===0&&(e=r.y-t.y,e===0)){const n=(r.next.y-r.y)/(r.next.x-r.x),i=(t.next.y-t.y)/(t.next.x-t.x);e=n-i}return e}function Wp(r,t){const e=Xp(r,t);if(!e)return t;const n=xd(e,r);return qi(n,n.next),qi(e,e.next)}function Xp(r,t){let e=t;const n=r.x,i=r.y;let s=-1/0,a;if(Ps(r,e))return e;do{if(Ps(r,e.next))return e.next;if(i<=e.y&&i>=e.next.y&&e.next.y!==e.y){const u=e.x+(i-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(u<=n&&u>s&&(s=u,a=e.x<e.next.x?e:e.next,u===n))return a}e=e.next}while(e!==t);if(!a)return null;const o=a,l=a.x,c=a.y;let h=1/0;e=a;do{if(n>=e.x&&e.x>=l&&n!==e.x&&gd(i<c?n:s,i,l,c,i<c?s:n,i,e.x,e.y)){const u=Math.abs(i-e.y)/(n-e.x);wr(e,r)&&(u<h||u===h&&(e.x>a.x||e.x===a.x&&qp(a,e)))&&(a=e,h=u)}e=e.next}while(e!==o);return a}function qp(r,t){return Ue(r.prev,r,t.prev)<0&&Ue(t.next,r,r.next)<0}function Yp(r,t,e,n){let i=r;do i.z===0&&(i.z=Pl(i.x,i.y,t,e,n)),i.prevZ=i.prev,i.nextZ=i.next,i=i.next;while(i!==r);i.prevZ.nextZ=null,i.prevZ=null,Kp(i)}function Kp(r){let t,e=1;do{let n=r,i;r=null;let s=null;for(t=0;n;){t++;let a=n,o=0;for(let c=0;c<e&&(o++,a=a.nextZ,!!a);c++);let l=e;for(;o>0||l>0&&a;)o!==0&&(l===0||!a||n.z<=a.z)?(i=n,n=n.nextZ,o--):(i=a,a=a.nextZ,l--),s?s.nextZ=i:r=i,i.prevZ=s,s=i;n=a}s.nextZ=null,e*=2}while(t>1);return r}function Pl(r,t,e,n,i){return r=(r-e)*i|0,t=(t-n)*i|0,r=(r|r<<8)&16711935,r=(r|r<<4)&252645135,r=(r|r<<2)&858993459,r=(r|r<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,r|t<<1}function $p(r){let t=r,e=r;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==r);return e}function gd(r,t,e,n,i,s,a,o){return(i-a)*(t-o)>=(r-a)*(s-o)&&(r-a)*(n-o)>=(e-a)*(t-o)&&(e-a)*(s-o)>=(i-a)*(n-o)}function ar(r,t,e,n,i,s,a,o){return!(r===a&&t===o)&&gd(r,t,e,n,i,s,a,o)}function Jp(r,t){return r.next.i!==t.i&&r.prev.i!==t.i&&!Zp(r,t)&&(wr(r,t)&&wr(t,r)&&Qp(r,t)&&(Ue(r.prev,r,t.prev)||Ue(r,t.prev,t))||Ps(r,t)&&Ue(r.prev,r,r.next)>0&&Ue(t.prev,t,t.next)>0)}function Ue(r,t,e){return(t.y-r.y)*(e.x-t.x)-(t.x-r.x)*(e.y-t.y)}function Ps(r,t){return r.x===t.x&&r.y===t.y}function _d(r,t,e,n){const i=aa(Ue(r,t,e)),s=aa(Ue(r,t,n)),a=aa(Ue(e,n,r)),o=aa(Ue(e,n,t));return!!(i!==s&&a!==o||i===0&&ra(r,e,t)||s===0&&ra(r,n,t)||a===0&&ra(e,r,n)||o===0&&ra(e,t,n))}function ra(r,t,e){return t.x<=Math.max(r.x,e.x)&&t.x>=Math.min(r.x,e.x)&&t.y<=Math.max(r.y,e.y)&&t.y>=Math.min(r.y,e.y)}function aa(r){return r>0?1:r<0?-1:0}function Zp(r,t){let e=r;do{if(e.i!==r.i&&e.next.i!==r.i&&e.i!==t.i&&e.next.i!==t.i&&_d(e,e.next,r,t))return!0;e=e.next}while(e!==r);return!1}function wr(r,t){return Ue(r.prev,r,r.next)<0?Ue(r,t,r.next)>=0&&Ue(r,r.prev,t)>=0:Ue(r,t,r.prev)<0||Ue(r,r.next,t)<0}function Qp(r,t){let e=r,n=!1;const i=(r.x+t.x)/2,s=(r.y+t.y)/2;do e.y>s!=e.next.y>s&&e.next.y!==e.y&&i<(e.next.x-e.x)*(s-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==r);return n}function xd(r,t){const e=Il(r.i,r.x,r.y),n=Il(t.i,t.x,t.y),i=r.next,s=t.prev;return r.next=t,t.prev=r,e.next=i,i.prev=e,n.next=e,e.prev=n,s.next=n,n.prev=s,n}function Ch(r,t,e,n){const i=Il(r,t,e);return n?(i.next=n.next,i.prev=n,n.next.prev=i,n.next=i):(i.prev=i,i.next=i),i}function Tr(r){r.next.prev=r.prev,r.prev.next=r.next,r.prevZ&&(r.prevZ.nextZ=r.nextZ),r.nextZ&&(r.nextZ.prevZ=r.prevZ)}function Il(r,t,e){return{i:r,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function jp(r,t,e,n){let i=0;for(let s=t,a=e-n;s<e;s+=n)i+=(r[a]-r[s])*(r[s+1]+r[a+1]),a=s;return i}class t0{static triangulate(t,e,n=2){return Op(t,e,n)}}class vs{static area(t){const e=t.length;let n=0;for(let i=e-1,s=0;s<e;i=s++)n+=t[i].x*t[s].y-t[s].x*t[i].y;return n*.5}static isClockWise(t){return vs.area(t)<0}static triangulateShape(t,e){const n=[],i=[],s=[];Lh(t),Ph(n,t);let a=t.length;e.forEach(Lh);for(let l=0;l<e.length;l++)i.push(a),a+=e[l].length,Ph(n,e[l]);const o=t0.triangulate(n,i);for(let l=0;l<o.length;l+=3)s.push(o.slice(l,l+3));return s}}function Lh(r){const t=r.length;t>2&&r[t-1].equals(r[0])&&r.pop()}function Ph(r,t){for(let e=0;e<t.length;e++)r.push(t[e].x),r.push(t[e].y)}class uc extends Oe{constructor(t=new pd([new st(.5,.5),new st(-.5,.5),new st(-.5,-.5),new st(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];const n=this,i=[],s=[];for(let o=0,l=t.length;o<l;o++){const c=t[o];a(c)}this.setAttribute("position",new he(i,3)),this.setAttribute("uv",new he(s,2)),this.computeVertexNormals();function a(o){const l=[],c=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,u=e.depth!==void 0?e.depth:1;let d=e.bevelEnabled!==void 0?e.bevelEnabled:!0,f=e.bevelThickness!==void 0?e.bevelThickness:.2,p=e.bevelSize!==void 0?e.bevelSize:f-.1,_=e.bevelOffset!==void 0?e.bevelOffset:0,g=e.bevelSegments!==void 0?e.bevelSegments:3;const m=e.extrudePath,M=e.UVGenerator!==void 0?e.UVGenerator:e0;let S,y=!1,E,A,v,T;if(m){S=m.getSpacedPoints(h),y=!0,d=!1;const tt=m.isCatmullRomCurve3?m.closed:!1;E=m.computeFrenetFrames(h,tt),A=new C,v=new C,T=new C}d||(g=0,f=0,p=0,_=0);const D=o.extractPoints(c);let L=D.shape;const I=D.holes;if(!vs.isClockWise(L)){L=L.reverse();for(let tt=0,ut=I.length;tt<ut;tt++){const lt=I[tt];vs.isClockWise(lt)&&(I[tt]=lt.reverse())}}function V(tt){const lt=10000000000000001e-36;let Et=tt[0];for(let vt=1;vt<=tt.length;vt++){const $t=vt%tt.length,Ut=tt[$t],re=Ut.x-Et.x,oe=Ut.y-Et.y,me=re*re+oe*oe,F=Math.max(Math.abs(Ut.x),Math.abs(Ut.y),Math.abs(Et.x),Math.abs(Et.y)),He=lt*F*F;if(me<=He){tt.splice($t,1),vt--;continue}Et=Ut}}V(L),I.forEach(V);const N=I.length,H=L;for(let tt=0;tt<N;tt++){const ut=I[tt];L=L.concat(ut)}function Y(tt,ut,lt){return ut||Vt("ExtrudeGeometry: vec does not exist"),tt.clone().addScaledVector(ut,lt)}const k=L.length;function nt(tt,ut,lt){let Et,vt,$t;const Ut=tt.x-ut.x,re=tt.y-ut.y,oe=lt.x-tt.x,me=lt.y-tt.y,F=Ut*Ut+re*re,He=Ut*me-re*oe;if(Math.abs(He)>Number.EPSILON){const ie=Math.sqrt(F),Ee=Math.sqrt(oe*oe+me*me),gt=ut.x-re/ie,ke=ut.y+Ut/ie,zt=lt.x-me/Ee,Wt=lt.y+oe/Ee,R=((zt-gt)*me-(Wt-ke)*oe)/(Ut*me-re*oe);Et=gt+Ut*R-tt.x,vt=ke+re*R-tt.y;const b=Et*Et+vt*vt;if(b<=2)return new st(Et,vt);$t=Math.sqrt(b/2)}else{let ie=!1;Ut>Number.EPSILON?oe>Number.EPSILON&&(ie=!0):Ut<-Number.EPSILON?oe<-Number.EPSILON&&(ie=!0):Math.sign(re)===Math.sign(me)&&(ie=!0),ie?(Et=-re,vt=Ut,$t=Math.sqrt(F)):(Et=Ut,vt=re,$t=Math.sqrt(F/2))}return new st(Et/$t,vt/$t)}const X=[];for(let tt=0,ut=H.length,lt=ut-1,Et=tt+1;tt<ut;tt++,lt++,Et++)lt===ut&&(lt=0),Et===ut&&(Et=0),X[tt]=nt(H[tt],H[lt],H[Et]);const j=[];let et,At=X.concat();for(let tt=0,ut=N;tt<ut;tt++){const lt=I[tt];et=[];for(let Et=0,vt=lt.length,$t=vt-1,Ut=Et+1;Et<vt;Et++,$t++,Ut++)$t===vt&&($t=0),Ut===vt&&(Ut=0),et[Et]=nt(lt[Et],lt[$t],lt[Ut]);j.push(et),At=At.concat(et)}let Ht;if(g===0)Ht=vs.triangulateShape(H,I);else{const tt=[],ut=[];for(let lt=0;lt<g;lt++){const Et=lt/g,vt=f*Math.cos(Et*Math.PI/2),$t=p*Math.sin(Et*Math.PI/2)+_;for(let Ut=0,re=H.length;Ut<re;Ut++){const oe=Y(H[Ut],X[Ut],$t);Bt(oe.x,oe.y,-vt),Et===0&&tt.push(oe)}for(let Ut=0,re=N;Ut<re;Ut++){const oe=I[Ut];et=j[Ut];const me=[];for(let F=0,He=oe.length;F<He;F++){const ie=Y(oe[F],et[F],$t);Bt(ie.x,ie.y,-vt),Et===0&&me.push(ie)}Et===0&&ut.push(me)}}Ht=vs.triangulateShape(tt,ut)}const K=Ht.length,Mt=p+_;for(let tt=0;tt<k;tt++){const ut=d?Y(L[tt],At[tt],Mt):L[tt];y?(v.copy(E.normals[0]).multiplyScalar(ut.x),A.copy(E.binormals[0]).multiplyScalar(ut.y),T.copy(S[0]).add(v).add(A),Bt(T.x,T.y,T.z)):Bt(ut.x,ut.y,0)}for(let tt=1;tt<=h;tt++)for(let ut=0;ut<k;ut++){const lt=d?Y(L[ut],At[ut],Mt):L[ut];y?(v.copy(E.normals[tt]).multiplyScalar(lt.x),A.copy(E.binormals[tt]).multiplyScalar(lt.y),T.copy(S[tt]).add(v).add(A),Bt(T.x,T.y,T.z)):Bt(lt.x,lt.y,u/h*tt)}for(let tt=g-1;tt>=0;tt--){const ut=tt/g,lt=f*Math.cos(ut*Math.PI/2),Et=p*Math.sin(ut*Math.PI/2)+_;for(let vt=0,$t=H.length;vt<$t;vt++){const Ut=Y(H[vt],X[vt],Et);Bt(Ut.x,Ut.y,u+lt)}for(let vt=0,$t=I.length;vt<$t;vt++){const Ut=I[vt];et=j[vt];for(let re=0,oe=Ut.length;re<oe;re++){const me=Y(Ut[re],et[re],Et);y?Bt(me.x,me.y+S[h-1].y,S[h-1].x+lt):Bt(me.x,me.y,u+lt)}}}Rt(),kt();function Rt(){const tt=i.length/3;if(d){let ut=0,lt=k*ut;for(let Et=0;Et<K;Et++){const vt=Ht[Et];Le(vt[2]+lt,vt[1]+lt,vt[0]+lt)}ut=h+g*2,lt=k*ut;for(let Et=0;Et<K;Et++){const vt=Ht[Et];Le(vt[0]+lt,vt[1]+lt,vt[2]+lt)}}else{for(let ut=0;ut<K;ut++){const lt=Ht[ut];Le(lt[2],lt[1],lt[0])}for(let ut=0;ut<K;ut++){const lt=Ht[ut];Le(lt[0]+k*h,lt[1]+k*h,lt[2]+k*h)}}n.addGroup(tt,i.length/3-tt,0)}function kt(){const tt=i.length/3;let ut=0;yt(H,ut),ut+=H.length;for(let lt=0,Et=I.length;lt<Et;lt++){const vt=I[lt];yt(vt,ut),ut+=vt.length}n.addGroup(tt,i.length/3-tt,1)}function yt(tt,ut){let lt=tt.length;for(;--lt>=0;){const Et=lt;let vt=lt-1;vt<0&&(vt=tt.length-1);for(let $t=0,Ut=h+g*2;$t<Ut;$t++){const re=k*$t,oe=k*($t+1),me=ut+Et+re,F=ut+vt+re,He=ut+vt+oe,ie=ut+Et+oe;Gt(me,F,He,ie)}}}function Bt(tt,ut,lt){l.push(tt),l.push(ut),l.push(lt)}function Le(tt,ut,lt){ee(tt),ee(ut),ee(lt);const Et=i.length/3,vt=M.generateTopUV(n,i,Et-3,Et-2,Et-1);se(vt[0]),se(vt[1]),se(vt[2])}function Gt(tt,ut,lt,Et){ee(tt),ee(ut),ee(Et),ee(ut),ee(lt),ee(Et);const vt=i.length/3,$t=M.generateSideWallUV(n,i,vt-6,vt-3,vt-2,vt-1);se($t[0]),se($t[1]),se($t[3]),se($t[1]),se($t[2]),se($t[3])}function ee(tt){i.push(l[tt*3+0]),i.push(l[tt*3+1]),i.push(l[tt*3+2])}function se(tt){s.push(tt.x),s.push(tt.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return n0(e,n,t)}static fromJSON(t,e){const n=[];for(let s=0,a=t.shapes.length;s<a;s++){const o=e[t.shapes[s]];n.push(o)}const i=t.options.extrudePath;return i!==void 0&&(t.options.extrudePath=new Pa[i.type]().fromJSON(i)),new uc(n,t.options)}}const e0={generateTopUV:function(r,t,e,n,i){const s=t[e*3],a=t[e*3+1],o=t[n*3],l=t[n*3+1],c=t[i*3],h=t[i*3+1];return[new st(s,a),new st(o,l),new st(c,h)]},generateSideWallUV:function(r,t,e,n,i,s){const a=t[e*3],o=t[e*3+1],l=t[e*3+2],c=t[n*3],h=t[n*3+1],u=t[n*3+2],d=t[i*3],f=t[i*3+1],p=t[i*3+2],_=t[s*3],g=t[s*3+1],m=t[s*3+2];return Math.abs(o-h)<Math.abs(a-c)?[new st(a,1-l),new st(c,1-u),new st(d,1-p),new st(_,1-m)]:[new st(o,1-l),new st(h,1-u),new st(f,1-p),new st(g,1-m)]}};function n0(r,t,e){if(e.shapes=[],Array.isArray(r))for(let n=0,i=r.length;n<i;n++){const s=r[n];e.shapes.push(s.uuid)}else e.shapes.push(r.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}class dc extends Oe{constructor(t=[new st(0,-.5),new st(.5,0),new st(0,.5)],e=12,n=0,i=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:n,phiLength:i},e=Math.floor(e),i=te(i,0,Math.PI*2);const s=[],a=[],o=[],l=[],c=[],h=1/e,u=new C,d=new st,f=new C,p=new C,_=new C;let g=0,m=0;for(let M=0;M<=t.length-1;M++)switch(M){case 0:g=t[M+1].x-t[M].x,m=t[M+1].y-t[M].y,f.x=m*1,f.y=-g,f.z=m*0,_.copy(f),f.normalize(),l.push(f.x,f.y,f.z);break;case t.length-1:_.normalize(),l.push(_.x,_.y,_.z);break;default:g=t[M+1].x-t[M].x,m=t[M+1].y-t[M].y,f.x=m*1,f.y=-g,f.z=m*0,p.copy(f),f.x+=_.x,f.y+=_.y,f.z+=_.z,f.normalize(),l.push(f.x,f.y,f.z),_.copy(p)}for(let M=0;M<=e;M++){const S=n+M*h*i,y=Math.sin(S),E=Math.cos(S);for(let A=0;A<=t.length-1;A++){u.x=t[A].x*y,u.y=t[A].y,u.z=t[A].x*E,a.push(u.x,u.y,u.z),d.x=M/e,d.y=A/(t.length-1),o.push(d.x,d.y);const v=l[3*A+0]*y,T=l[3*A+1],D=l[3*A+0]*E;c.push(v,T,D)}}for(let M=0;M<e;M++)for(let S=0;S<t.length-1;S++){const y=S+M*t.length,E=y,A=y+t.length,v=y+t.length+1,T=y+1;s.push(E,A,T),s.push(v,T,A)}this.setIndex(s),this.setAttribute("position",new he(a,3)),this.setAttribute("uv",new he(o,2)),this.setAttribute("normal",new he(c,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new dc(t.points,t.segments,t.phiStart,t.phiLength)}}class we extends Oe{constructor(t=1,e=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:i};const s=t/2,a=e/2,o=Math.floor(n),l=Math.floor(i),c=o+1,h=l+1,u=t/o,d=e/l,f=[],p=[],_=[],g=[];for(let m=0;m<h;m++){const M=m*d-a;for(let S=0;S<c;S++){const y=S*u-s;p.push(y,-M,0),_.push(0,0,1),g.push(S/o),g.push(1-m/l)}}for(let m=0;m<l;m++)for(let M=0;M<o;M++){const S=M+c*m,y=M+c*(m+1),E=M+1+c*(m+1),A=M+1+c*m;f.push(S,y,A),f.push(y,E,A)}this.setIndex(f),this.setAttribute("position",new he(p,3)),this.setAttribute("normal",new he(_,3)),this.setAttribute("uv",new he(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new we(t.width,t.height,t.widthSegments,t.heightSegments)}}class Di extends Oe{constructor(t=1,e=32,n=16,i=0,s=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:i,phiLength:s,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));const l=Math.min(a+o,Math.PI);let c=0;const h=[],u=new C,d=new C,f=[],p=[],_=[],g=[];for(let m=0;m<=n;m++){const M=[],S=m/n,y=a+S*o,E=t*Math.cos(y),A=Math.sqrt(t*t-E*E);let v=0;m===0&&a===0?v=.5/e:m===n&&l===Math.PI&&(v=-.5/e);for(let T=0;T<=e;T++){const D=T/e,L=i+D*s;u.x=-A*Math.cos(L),u.y=E,u.z=A*Math.sin(L),p.push(u.x,u.y,u.z),d.copy(u).normalize(),_.push(d.x,d.y,d.z),g.push(D+v,1-S),M.push(c++)}h.push(M)}for(let m=0;m<n;m++)for(let M=0;M<e;M++){const S=h[m][M+1],y=h[m][M],E=h[m+1][M],A=h[m+1][M+1];(m!==0||a>0)&&f.push(S,y,A),(m!==n-1||l<Math.PI)&&f.push(y,E,A)}this.setIndex(f),this.setAttribute("position",new he(p,3)),this.setAttribute("normal",new he(_,3)),this.setAttribute("uv",new he(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Di(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}}class Ia extends Oe{constructor(t=1,e=.4,n=12,i=48,s=Math.PI*2,a=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:i,arc:s,thetaStart:a,thetaLength:o},n=Math.floor(n),i=Math.floor(i);const l=[],c=[],h=[],u=[],d=new C,f=new C,p=new C;for(let _=0;_<=n;_++){const g=a+_/n*o;for(let m=0;m<=i;m++){const M=m/i*s;f.x=(t+e*Math.cos(g))*Math.cos(M),f.y=(t+e*Math.cos(g))*Math.sin(M),f.z=e*Math.sin(g),c.push(f.x,f.y,f.z),d.x=t*Math.cos(M),d.y=t*Math.sin(M),p.subVectors(f,d).normalize(),h.push(p.x,p.y,p.z),u.push(m/i),u.push(_/n)}}for(let _=1;_<=n;_++)for(let g=1;g<=i;g++){const m=(i+1)*_+g-1,M=(i+1)*(_-1)+g-1,S=(i+1)*(_-1)+g,y=(i+1)*_+g;l.push(m,M,y),l.push(M,S,y)}this.setIndex(l),this.setAttribute("position",new he(c,3)),this.setAttribute("normal",new he(h,3)),this.setAttribute("uv",new he(u,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Ia(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}}class fc extends Oe{constructor(t=new dd(new C(-1,-1,0),new C(-1,1,0),new C(1,1,0)),e=64,n=1,i=8,s=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:n,radialSegments:i,closed:s};const a=t.computeFrenetFrames(e,s);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;const o=new C,l=new C,c=new st;let h=new C;const u=[],d=[],f=[],p=[];_(),this.setIndex(p),this.setAttribute("position",new he(u,3)),this.setAttribute("normal",new he(d,3)),this.setAttribute("uv",new he(f,2));function _(){for(let S=0;S<e;S++)g(S);g(s===!1?e:0),M(),m()}function g(S){h=t.getPointAt(S/e,h);const y=a.normals[S],E=a.binormals[S];for(let A=0;A<=i;A++){const v=A/i*Math.PI*2,T=Math.sin(v),D=-Math.cos(v);l.x=D*y.x+T*E.x,l.y=D*y.y+T*E.y,l.z=D*y.z+T*E.z,l.normalize(),d.push(l.x,l.y,l.z),o.x=h.x+n*l.x,o.y=h.y+n*l.y,o.z=h.z+n*l.z,u.push(o.x,o.y,o.z)}}function m(){for(let S=1;S<=e;S++)for(let y=1;y<=i;y++){const E=(i+1)*(S-1)+(y-1),A=(i+1)*S+(y-1),v=(i+1)*S+y,T=(i+1)*(S-1)+y;p.push(E,A,T),p.push(A,v,T)}}function M(){for(let S=0;S<=e;S++)for(let y=0;y<=i;y++)c.x=S/e,c.y=y/i,f.push(c.x,c.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new fc(new Pa[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}}function Is(r){const t={};for(const e in r){t[e]={};for(const n in r[e]){const i=r[e][n];if(Ih(i))i.isRenderTargetTexture?(Dt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=i.clone();else if(Array.isArray(i))if(Ih(i[0])){const s=[];for(let a=0,o=i.length;a<o;a++)s[a]=i[a].clone();t[e][n]=s}else t[e][n]=i.slice();else t[e][n]=i}}return t}function hn(r){const t={};for(let e=0;e<r.length;e++){const n=Is(r[e]);for(const i in n)t[i]=n[i]}return t}function Ih(r){return r&&(r.isColor||r.isMatrix3||r.isMatrix4||r.isVector2||r.isVector3||r.isVector4||r.isTexture||r.isQuaternion)}function i0(r){const t=[];for(let e=0;e<r.length;e++)t.push(r[e].clone());return t}function vd(r){const t=r.getRenderTarget();return t===null?r.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:ae.workingColorSpace}const s0={clone:Is,merge:hn};var r0=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,a0=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Yi extends Mn{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=r0,this.fragmentShader=a0,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Is(t.uniforms),this.uniformsGroups=i0(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){const e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(const i in this.uniforms){const a=this.uniforms[i].value;a&&a.isTexture?e.uniforms[i]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[i]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[i]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[i]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[i]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[i]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[i]={type:"m4",value:a.toArray()}:e.uniforms[i]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;const n={};for(const i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(const n in t.uniforms){const i=t.uniforms[n];switch(this.uniforms[n]={},i.type){case"t":this.uniforms[n].value=e[i.value]||null;break;case"c":this.uniforms[n].value=new Lt().setHex(i.value);break;case"v2":this.uniforms[n].value=new st().fromArray(i.value);break;case"v3":this.uniforms[n].value=new C().fromArray(i.value);break;case"v4":this.uniforms[n].value=new Te().fromArray(i.value);break;case"m3":this.uniforms[n].value=new qt().fromArray(i.value);break;case"m4":this.uniforms[n].value=new Kt().fromArray(i.value);break;default:this.uniforms[n].value=i.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(const n in t.extensions)this.extensions[n]=t.extensions[n];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}}class o0 extends Yi{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class pc extends Mn{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Lt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Lt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=xr,this.normalScale=new st(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new On,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class Bn extends pc{constructor(t){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new st(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return te(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(e){this.ior=(1+.4*e)/(1-.4*e)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new Lt(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Lt(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Lt(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(t)}get anisotropy(){return this._anisotropy}set anisotropy(t){this._anisotropy>0!=t>0&&this.version++,this._anisotropy=t}get clearcoat(){return this._clearcoat}set clearcoat(t){this._clearcoat>0!=t>0&&this.version++,this._clearcoat=t}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(t){this._diffuseRoughness>0!=t>0&&this.version++,this._diffuseRoughness=t}get iridescence(){return this._iridescence}set iridescence(t){this._iridescence>0!=t>0&&this.version++,this._iridescence=t}get dispersion(){return this._dispersion}set dispersion(t){this._dispersion>0!=t>0&&this.version++,this._dispersion=t}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(t){this._retroreflectivity>0!=t>0&&this.version++,this._retroreflectivity=t}get sheen(){return this._sheen}set sheen(t){this._sheen>0!=t>0&&this.version++,this._sheen=t}get transmission(){return this._transmission}set transmission(t){this._transmission>0!=t>0&&this.version++,this._transmission=t}get iridescenceThicknessRange(){return bs('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(t){bs('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=t[0],this.iridescenceThicknessMaximum=t[1]}copy(t){return super.copy(t),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=t.anisotropy,this.anisotropyRotation=t.anisotropyRotation,this.anisotropyMap=t.anisotropyMap,this.clearcoat=t.clearcoat,this.clearcoatMap=t.clearcoatMap,this.clearcoatRoughness=t.clearcoatRoughness,this.clearcoatRoughnessMap=t.clearcoatRoughnessMap,this.clearcoatNormalMap=t.clearcoatNormalMap,this.clearcoatNormalScale.copy(t.clearcoatNormalScale),this.diffuseRoughness=t.diffuseRoughness,this.diffuseRoughnessMap=t.diffuseRoughnessMap,this.dispersion=t.dispersion,this.ior=t.ior,this.iridescence=t.iridescence,this.iridescenceMap=t.iridescenceMap,this.iridescenceIOR=t.iridescenceIOR,this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum,this.iridescenceThicknessMap=t.iridescenceThicknessMap,this.retroreflectivity=t.retroreflectivity,this.sheen=t.sheen,this.sheenColor.copy(t.sheenColor),this.sheenColorMap=t.sheenColorMap,this.sheenRoughness=t.sheenRoughness,this.sheenRoughnessMap=t.sheenRoughnessMap,this.transmission=t.transmission,this.transmissionMap=t.transmissionMap,this.thickness=t.thickness,this.thicknessMap=t.thicknessMap,this.attenuationDistance=t.attenuationDistance,this.attenuationColor.copy(t.attenuationColor),this.specularIntensity=t.specularIntensity,this.specularIntensityMap=t.specularIntensityMap,this.specularColor.copy(t.specularColor),this.specularColorMap=t.specularColorMap,this}}class ze extends Mn{constructor(t){super(),this.isMeshPhongMaterial=!0,this.type="MeshPhongMaterial",this.color=new Lt(16777215),this.specular=new Lt(1118481),this.shininess=30,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Lt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=xr,this.normalScale=new st(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new On,this.combine=Ha,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.specular.copy(t.specular),this.shininess=t.shininess,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.envMapIntensity=t.envMapIntensity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class Be extends Mn{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Lt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Lt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=xr,this.normalScale=new st(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new On,this.combine=Ha,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.envMapIntensity=t.envMapIntensity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class l0 extends Mn{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=wf,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class c0 extends Mn{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}function Dn(r,t){return!r||r.constructor===t?r:typeof t.BYTES_PER_ELEMENT=="number"?new t(r):Array.prototype.slice.call(r)}function Ms(r){return r!==void 0&&r.inTangents!==void 0&&r.outTangents!==void 0}function Md(r){function t(i,s){return r[i]-r[s]}const e=r.length,n=new Array(e);for(let i=0;i!==e;++i)n[i]=i;return n.sort(t),n}function Nl(r,t,e){const n=r.length,i=new r.constructor(n);for(let s=0,a=0;a!==n;++s){const o=e[s]*t;for(let l=0;l!==t;++l)i[a++]=r[o+l]}return i}function yd(r,t,e,n){let i=1,s=r[0];for(;s!==void 0&&s[n]===void 0;)s=r[i++];if(s===void 0)return;let a=s[n];if(a!==void 0)if(Array.isArray(a))do a=s[n],a!==void 0&&(t.push(s.time),e.push(...a)),s=r[i++];while(s!==void 0);else if(a.toArray!==void 0)do a=s[n],a!==void 0&&(t.push(s.time),a.toArray(e,e.length)),s=r[i++];while(s!==void 0);else do a=s[n],a!==void 0&&(t.push(s.time),e.push(a)),s=r[i++];while(s!==void 0)}function h0(r,t,e,n,i=30){const s=r.clone();s.name=t;const a=[];for(let l=0;l<s.tracks.length;++l){const c=s.tracks[l],h=c.getValueSize(),u=[],d=[];for(let f=0;f<c.times.length;++f){const p=c.times[f]*i;if(!(p<e||p>=n)){u.push(c.times[f]);for(let _=0;_<h;++_)d.push(c.values[f*h+_])}}u.length!==0&&(c.times=Dn(u,c.times.constructor),c.values=Dn(d,c.values.constructor),a.push(c))}s.tracks=a;let o=1/0;for(let l=0;l<s.tracks.length;++l)o>s.tracks[l].times[0]&&(o=s.tracks[l].times[0]);for(let l=0;l<s.tracks.length;++l)s.tracks[l].shift(-1*o);return s.resetDuration(),s}function u0(r,t=0,e=r,n=30){n<=0&&(n=30);const i=e.tracks.length,s=t/n;for(let a=0;a<i;++a){const o=e.tracks[a],l=o.ValueTypeName;if(l==="bool"||l==="string")continue;const c=r.tracks.find(function(m){return m.name===o.name&&m.ValueTypeName===l});if(c===void 0)continue;let h=0;const u=o.getValueSize();o.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline&&(h=u/3);let d=0;const f=c.getValueSize();c.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline&&(d=f/3);const p=o.times.length-1;let _;if(s<=o.times[0]){const m=h,M=u-h;_=o.values.slice(m,M)}else if(s>=o.times[p]){const m=p*u+h,M=m+u-h;_=o.values.slice(m,M)}else{const m=o.createInterpolant();m.evaluate(s),_=m.resultBuffer.slice()}l==="quaternion"&&new en().fromArray(_).normalize().conjugate().toArray(_);const g=c.times.length;for(let m=0;m<g;++m){const M=m*f+d;if(l==="quaternion")en.multiplyQuaternionsFlat(c.values,M,_,0,c.values,M);else{const S=f-d*2;for(let y=0;y<S;++y)c.values[M+y]-=_[y]}}}return r.blendMode=zu,r}class Nh{static convertArray(t,e){return Dn(t,e)}static isTypedArray(t){return qu(t)}static hasTangents(t){return Ms(t)}static getKeyframeOrder(t){return Md(t)}static sortedArray(t,e,n){return Nl(t,e,n)}static flattenJSON(t,e,n,i){yd(t,e,n,i)}static subclip(t,e,n,i,s=30){return h0(t,e,n,i,s)}static makeClipAdditive(t,e=0,n=t,i=30){return u0(t,e,n,i)}}class Ns{constructor(t,e,n,i){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){const e=this.parameterPositions;let n=this._cachedIndex,i=e[n],s=e[n-1];t:{e:{let a;n:{i:if(!(t<i)){for(let o=n+2;;){if(i===void 0){if(t<s)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(s=i,i=e[++n],t<i)break e}a=e.length;break n}if(!(t>=s)){const o=e[1];t<o&&(n=2,s=o);for(let l=n-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(i=s,s=e[--n-1],t>=s)break e}a=n,n=0;break n}break t}for(;n<a;){const o=n+a>>>1;t<e[o]?a=o:n=o+1}if(i=e[n],s=e[n-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,s,i)}return this.interpolate_(n,s,t,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){const e=this.resultBuffer,n=this.sampleValues,i=this.valueSize,s=t*i;for(let a=0;a!==i;++a)e[a]=n[s+a];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}}class d0 extends Ns{constructor(t,e,n,i){super(t,e,n,i),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:_s,endingEnd:_s}}intervalChanged_(t,e,n){const i=this.parameterPositions;let s=t-2,a=t+1,o=i[s],l=i[a];if(o===void 0)switch(this.getSettings_().endingStart){case xs:s=t,o=2*e-n;break;case Ta:s=i.length-2,o=e+i[s]-i[s+1];break;default:s=t,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case xs:a=t,l=2*n-e;break;case Ta:a=1,l=n+i[1]-i[0];break;default:a=t-1,l=e}const c=(n-e)*.5,h=this.valueSize;this._weightPrev=c/(e-o),this._weightNext=c/(l-n),this._offsetPrev=s*h,this._offsetNext=a*h}interpolate_(t,e,n,i){const s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,p=(n-e)/(i-e),_=p*p,g=_*p,m=-d*g+2*d*_-d*p,M=(1+d)*g+(-1.5-2*d)*_+(-.5+d)*p+1,S=(-1-f)*g+(1.5+f)*_+.5*p,y=f*g-f*_;for(let E=0;E!==o;++E)s[E]=m*a[h+E]+M*a[c+E]+S*a[l+E]+y*a[u+E];return s}}class Sd extends Ns{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t,e,n,i){const s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=(n-e)/(i-e),u=1-h;for(let d=0;d!==o;++d)s[d]=a[c+d]*u+a[l+d]*h;return s}}class f0 extends Ns{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t){return this.copySampleValue_(t-1)}}class p0 extends Ns{interpolate_(t,e,n,i){const s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=this.inTangents,u=this.outTangents;if(!h||!u){const p=(n-e)/(i-e),_=1-p;for(let g=0;g!==o;++g)s[g]=a[c+g]*_+a[l+g]*p;return s}const d=o*2,f=t-1;for(let p=0;p!==o;++p){const _=a[c+p],g=a[l+p],m=f*d+p*2,M=u[m],S=u[m+1],y=t*d+p*2,E=h[y],A=h[y+1],v=g0(n,e,M,E,i);s[p]=bd(v,_,S,A,g)}return s}}function bd(r,t,e,n,i){const s=1-r;return s*s*s*t+3*s*s*r*e+3*s*r*r*n+r*r*r*i}function m0(r,t,e,n,i){const s=1-r;return 3*s*s*(e-t)+6*s*r*(n-e)+3*r*r*(i-n)}function g0(r,t,e,n,i){let s=(r-t)/(i-t);for(let a=0;a<8;a++){const o=bd(s,t,e,n,i)-r;if(Math.abs(o)<1e-10)break;const l=m0(s,t,e,n,i);if(Math.abs(l)<1e-10)break;s=Math.max(0,Math.min(1,s-o/l))}return s}class zn{constructor(t,e,n,i){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Dn(e,this.TimeBufferType),this.values=Dn(n,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(t){const e=t.constructor;let n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:Dn(t.times,Array),values:Dn(t.values,Array)};const i=t.getInterpolation();i!==t.DefaultInterpolation&&(n.interpolation=i),Ms(t.settings)&&(n.settings={inTangents:Dn(t.settings.inTangents,Array),outTangents:Dn(t.settings.outTangents,Array)})}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new f0(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Sd(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new d0(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){const e=new p0(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case gr:e=this.InterpolantFactoryMethodDiscrete;break;case _r:e=this.InterpolantFactoryMethodLinear;break;case eo:e=this.InterpolantFactoryMethodSmooth;break;case Wc:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){const n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return Dt("KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return gr;case this.InterpolantFactoryMethodLinear:return _r;case this.InterpolantFactoryMethodSmooth:return eo;case this.InterpolantFactoryMethodBezier:return Wc}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){const e=this.times;for(let n=0,i=e.length;n!==i;++n)e[n]+=t;Ms(this.settings)&&(Dh(this.settings.inTangents,t),Dh(this.settings.outTangents,t))}return this}scale(t){if(t!==1){const e=this.times;for(let n=0,i=e.length;n!==i;++n)e[n]*=t;Ms(this.settings)&&(Uh(this.settings.inTangents,t),Uh(this.settings.outTangents,t))}return this}trim(t,e){const n=this.times,i=n.length;let s=0,a=i-1;for(;s!==i&&n[s]<t;)++s;for(;a!==-1&&n[a]>e;)--a;if(++a,s!==0||a!==i){s>=a&&(a=Math.max(a,1),s=a-1);const o=this.getValueSize();this.times=n.slice(s,a),this.values=this.values.slice(s*o,a*o)}return this}validate(){let t=!0;const e=this.getValueSize();e-Math.floor(e)!==0&&(Vt("KeyframeTrack: Invalid value size in track.",this),t=!1);const n=this.times,i=this.values,s=n.length;s===0&&(Vt("KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==s;o++){const l=n[o];if(typeof l=="number"&&isNaN(l)){Vt("KeyframeTrack: Time is not a valid number.",this,o,l),t=!1;break}if(a!==null&&a>l){Vt("KeyframeTrack: Out of order keys.",this,o,l,a),t=!1;break}a=l}if(i!==void 0&&qu(i))for(let o=0,l=i.length;o!==l;++o){const c=i[o];if(isNaN(c)){Vt("KeyframeTrack: Value is not a valid number.",this,o,c),t=!1;break}}return t}optimize(){const t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),i=this.getInterpolation()===eo,s=t.length-1;let a=1;for(let o=1;o<s;++o){let l=!1;const c=t[o],h=t[o+1];if(c!==h&&(o!==1||c!==t[0]))if(i)l=!0;else{const u=o*n,d=u-n,f=u+n;for(let p=0;p!==n;++p){const _=e[u+p];if(_!==e[d+p]||_!==e[f+p]){l=!0;break}}}if(l){if(o!==a){t[a]=t[o];const u=o*n,d=a*n;for(let f=0;f!==n;++f)e[d+f]=e[u+f]}++a}}if(s>0){t[a]=t[s];for(let o=s*n,l=a*n,c=0;c!==n;++c)e[l+c]=e[o+c];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*n)):(this.times=t,this.values=e),this}clone(){const t=this.times.slice(),e=this.values.slice(),n=this.constructor,i=new n(this.name,t,e);return i.createInterpolant=this.createInterpolant,Ms(this.settings)&&(i.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),i}}function Dh(r,t){for(let e=0,n=r.length;e!==n;e+=2)r[e]+=t}function Uh(r,t){for(let e=0,n=r.length;e!==n;e+=2)r[e]*=t}zn.prototype.ValueTypeName="";zn.prototype.TimeBufferType=Float32Array;zn.prototype.ValueBufferType=Float32Array;zn.prototype.DefaultInterpolation=_r;class Ds extends zn{constructor(t,e,n){super(t,e,n)}}Ds.prototype.ValueTypeName="bool";Ds.prototype.ValueBufferType=Array;Ds.prototype.DefaultInterpolation=gr;Ds.prototype.InterpolantFactoryMethodLinear=void 0;Ds.prototype.InterpolantFactoryMethodSmooth=void 0;class wd extends zn{constructor(t,e,n,i){super(t,e,n,i)}}wd.prototype.ValueTypeName="color";class Er extends zn{constructor(t,e,n,i){super(t,e,n,i)}}Er.prototype.ValueTypeName="number";class _0 extends Ns{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t,e,n,i){const s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-e)/(i-e);let c=t*o;for(let h=c+o;c!==h;c+=4)en.slerpFlat(s,0,a,c-o,a,c,l);return s}}class Ar extends zn{constructor(t,e,n,i){super(t,e,n,i)}InterpolantFactoryMethodLinear(t){return new _0(this.times,this.values,this.getValueSize(),t)}}Ar.prototype.ValueTypeName="quaternion";Ar.prototype.InterpolantFactoryMethodSmooth=void 0;class Us extends zn{constructor(t,e,n){super(t,e,n)}}Us.prototype.ValueTypeName="string";Us.prototype.ValueBufferType=Array;Us.prototype.DefaultInterpolation=gr;Us.prototype.InterpolantFactoryMethodLinear=void 0;Us.prototype.InterpolantFactoryMethodSmooth=void 0;class Na extends zn{constructor(t,e,n,i){super(t,e,n,i)}}Na.prototype.ValueTypeName="vector";class Da{constructor(t="",e=-1,n=[],i=Jl){this.name=t,this.tracks=n,this.duration=e,this.blendMode=i,this.uuid=kn(),this.userData={},this.duration<0&&this.resetDuration()}static parse(t){const e=[],n=t.tracks,i=1/(t.fps||1);for(let a=0,o=n.length;a!==o;++a)e.push(v0(n[a]).scale(i));const s=new this(t.name,t.duration,e,t.blendMode);return s.uuid=t.uuid,s.userData=JSON.parse(t.userData||"{}"),s}static toJSON(t){const e=[],n=t.tracks,i={name:t.name,duration:t.duration,tracks:e,uuid:t.uuid,blendMode:t.blendMode,userData:JSON.stringify(t.userData)};for(let s=0,a=n.length;s!==a;++s)e.push(zn.toJSON(n[s]));return i}static CreateFromMorphTargetSequence(t,e,n,i){const s=e.length,a=[];for(let o=0;o<s;o++){let l=[],c=[];l.push((o+s-1)%s,o,(o+1)%s),c.push(0,1,0);const h=Md(l);l=Nl(l,1,h),c=Nl(c,1,h),!i&&l[0]===0&&(l.push(s),c.push(c[0])),a.push(new Er(".morphTargetInfluences["+e[o].name+"]",l,c).scale(1/n))}return new this(t,-1,a)}static findByName(t,e){let n=t;if(!Array.isArray(t)){const i=t;n=i.geometry&&i.geometry.animations||i.animations}for(let i=0;i<n.length;i++)if(n[i].name===e)return n[i];return null}static CreateClipsFromMorphTargetSequences(t,e,n){const i={},s=/^([\w-]*?)([\d]+)$/;for(let o=0,l=t.length;o<l;o++){const c=t[o],h=c.name.match(s);if(h&&h.length>1){const u=h[1];let d=i[u];d||(i[u]=d=[]),d.push(c)}}const a=[];for(const o in i)a.push(this.CreateFromMorphTargetSequence(o,i[o],e,n));return a}resetDuration(){const t=this.tracks;let e=0;for(let n=0,i=t.length;n!==i;++n){const s=this.tracks[n];e=Math.max(e,s.times[s.times.length-1])}return this.duration=e,this}trim(){for(let t=0;t<this.tracks.length;t++)this.tracks[t].trim(0,this.duration);return this}validate(){let t=!0;for(let e=0;e<this.tracks.length;e++)t=t&&this.tracks[e].validate();return t}optimize(){for(let t=0;t<this.tracks.length;t++)this.tracks[t].optimize();return this}clone(){const t=[];for(let n=0;n<this.tracks.length;n++)t.push(this.tracks[n].clone());const e=new this.constructor(this.name,this.duration,t,this.blendMode);return e.userData=JSON.parse(JSON.stringify(this.userData)),e}toJSON(){return this.constructor.toJSON(this)}}function x0(r){switch(r.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return Er;case"vector":case"vector2":case"vector3":case"vector4":return Na;case"color":return wd;case"quaternion":return Ar;case"bool":case"boolean":return Ds;case"string":return Us}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+r)}function v0(r){if(r.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");const t=x0(r.type);if(r.times===void 0){const n=[],i=[];yd(r.keys,n,i,"value"),r.times=n,r.values=i}let e;return t.parse!==void 0?e=t.parse(r):e=new t(r.name,r.times,r.values,r.interpolation),Ms(r.settings)&&(e.settings={inTangents:Dn(r.settings.inTangents,Float32Array),outTangents:Dn(r.settings.outTangents,Float32Array)}),e}const fi={enabled:!1,files:{},add:function(r,t){this.enabled!==!1&&(Fh(r)||(this.files[r]=t))},get:function(r){if(this.enabled!==!1&&!Fh(r))return this.files[r]},remove:function(r){delete this.files[r]},clear:function(){this.files={}}};function Fh(r){try{const t=r.slice(r.indexOf(":")+1);return new URL(t).protocol==="blob:"}catch{return!1}}class M0{constructor(t,e,n){const i=this;let s=!1,a=0,o=0,l;const c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(h){o++,s===!1&&i.onStart!==void 0&&i.onStart(h,a,o),s=!0},this.itemEnd=function(h){a++,i.onProgress!==void 0&&i.onProgress(h,a,o),a===o&&(s=!1,i.onLoad!==void 0&&i.onLoad())},this.itemError=function(h){i.onError!==void 0&&i.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){const u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,d=c.length;u<d;u+=2){const f=c[u],p=c[u+1];if(f.global&&(f.lastIndex=0),f.test(h))return p}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}}const y0=new M0;class Fs{constructor(t){this.manager=t!==void 0?t:y0,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){const n=this;return new Promise(function(i,s){n.load(t,i,e,s)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}}Fs.DEFAULT_MATERIAL_NAME="__DEFAULT";const ci={};class S0 extends Error{constructor(t,e){super(t),this.response=e}}class Td extends Fs{constructor(t){super(t),this.mimeType="",this.responseType="",this._abortController=new AbortController}load(t,e,n,i){t===void 0&&(t=""),this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);const s=fi.get(`file:${t}`);if(s!==void 0){this.manager.itemStart(t),setTimeout(()=>{e&&e(s),this.manager.itemEnd(t)},0);return}if(ci[t]!==void 0){ci[t].push({onLoad:e,onProgress:n,onError:i});return}ci[t]=[],ci[t].push({onLoad:e,onProgress:n,onError:i});const a=new Request(t,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin",priority:this.priority,cache:this.cache,signal:typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),o=this.mimeType,l=this.responseType;fetch(a).then(c=>{if(c.status===200||c.status===0){if(c.status===0&&Dt("FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||c.body===void 0||c.body.getReader===void 0)return c;const h=ci[t],u=c.body.getReader(),d=c.headers.get("X-File-Size")||c.headers.get("Content-Length"),f=d?parseInt(d):0,p=f!==0;let _=0;const g=new ReadableStream({start(m){M();function M(){u.read().then(({done:S,value:y})=>{if(S)m.close();else{_+=y.byteLength;const E=new ProgressEvent("progress",{lengthComputable:p,loaded:_,total:f});for(let A=0,v=h.length;A<v;A++){const T=h[A];T.onProgress&&T.onProgress(E)}m.enqueue(y),M()}},S=>{m.error(S)})}}});return new Response(g)}else throw new S0(`fetch for "${c.url}" responded with ${c.status}: ${c.statusText}`,c)}).then(c=>{switch(l){case"arraybuffer":return c.arrayBuffer();case"blob":return c.blob();case"document":return c.text().then(h=>new DOMParser().parseFromString(h,o));case"json":return c.json();default:if(o==="")return c.text();{const u=/charset="?([^;"\s]*)"?/i.exec(o),d=u&&u[1]?u[1].toLowerCase():void 0,f=new TextDecoder(d);return c.arrayBuffer().then(p=>f.decode(p))}}}).then(c=>{fi.add(`file:${t}`,c);const h=ci[t];delete ci[t];for(let u=0,d=h.length;u<d;u++){const f=h[u];f.onLoad&&f.onLoad(c)}}).catch(c=>{const h=ci[t];if(h===void 0)throw this.manager.itemError(t),c;delete ci[t];for(let u=0,d=h.length;u<d;u++){const f=h[u];f.onError&&f.onError(c)}this.manager.itemError(t)}).finally(()=>{this.manager.itemEnd(t)}),this.manager.itemStart(t)}setResponseType(t){return this.responseType=t,this}setMimeType(t){return this.mimeType=t,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}}const cs=new WeakMap;class b0 extends Fs{constructor(t){super(t)}load(t,e,n,i){this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);const s=this,a=fi.get(`image:${t}`);if(a!==void 0){if(a.complete===!0)s.manager.itemStart(t),setTimeout(function(){e&&e(a),s.manager.itemEnd(t)},0);else{let u=cs.get(a);u===void 0&&(u=[],cs.set(a,u)),u.push({onLoad:e,onError:i})}return a}const o=Mr("img");function l(){h(),e&&e(this);const u=cs.get(this)||[];for(let d=0;d<u.length;d++){const f=u[d];f.onLoad&&f.onLoad(this)}cs.delete(this),s.manager.itemEnd(t)}function c(u){h(),i&&i(u),fi.remove(`image:${t}`);const d=cs.get(this)||[];for(let f=0;f<d.length;f++){const p=d[f];p.onError&&p.onError(u)}cs.delete(this),s.manager.itemError(t),s.manager.itemEnd(t)}function h(){o.removeEventListener("load",l,!1),o.removeEventListener("error",c,!1)}return o.addEventListener("load",l,!1),o.addEventListener("error",c,!1),t.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),fi.add(`image:${t}`,o),s.manager.itemStart(t),o.fetchPriority=this.priority,o.src=t,o}}class w0 extends Fs{constructor(t){super(t)}load(t,e,n,i){const s=new qe,a=new b0(this.manager);return a.setPriority(this.priority),a.setCache(this.cache),a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(t,function(o){s.image=o,s.needsUpdate=!0,e!==void 0&&e(s)},n,i),s}}class Rr extends Ie{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Lt(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){const e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}}class T0 extends Rr{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Ie.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Lt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){const e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}}const Po=new Kt,Oh=new C,kh=new C;class mc{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new st(512,512),this.mapType=vn,this.map=null,this.mapPass=null,this.matrix=new Kt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Sr,this._frameExtents=new st(1,1),this._viewportCount=1,this._viewports=[new Te(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){const e=this.camera;Oh.setFromMatrixPosition(t.matrixWorld),e.position.copy(Oh),kh.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(kh),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,n,i){Po.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),n.setFromProjectionMatrix(Po,t.coordinateSystem,t.reversedDepth);const s=this._frameExtents,a=i?i.z/s.x:1,o=i?i.w/s.y:1,l=i?i.x/s.x:0,c=i?i.y/s.y:0;t.coordinateSystem===vr||t.reversedDepth?e.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):e.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),e.multiply(Po)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){const t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}}const oa=new C,la=new en,Hn=new C;class Ed extends Ie{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Kt,this.projectionMatrix=new Kt,this.projectionMatrixInverse=new Kt,this.coordinateSystem=Fn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(oa,la,Hn),Hn.x===1&&Hn.y===1&&Hn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(oa,la,Hn.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){super.updateWorldMatrix(t,e,n),this.matrixWorld.decompose(oa,la,Hn),Hn.x===1&&Hn.y===1&&Hn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(oa,la,Hn.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}}const Si=new C,Bh=new st,zh=new st;class mn extends Ed{constructor(t=50,e=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const e=.5*this.getFilmHeight()/t;this.fov=Cs*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(lr*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Cs*2*Math.atan(Math.tan(lr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Si.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Si.x,Si.y).multiplyScalar(-t/Si.z),Si.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Si.x,Si.y).multiplyScalar(-t/Si.z)}getViewSize(t,e){return this.getViewBounds(t,Bh,zh),e.subVectors(zh,Bh)}setViewOffset(t,e,n,i,s,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let e=t*Math.tan(lr*.5*this.fov)/this.zoom,n=2*e,i=this.aspect*n,s=-.5*i;const a=this.view;if(this.view!==null&&this.view.enabled){const l=a.fullWidth,c=a.fullHeight;s+=a.offsetX*i/l,e-=a.offsetY*n/c,i*=a.width/l,n*=a.height/c}const o=this.filmOffset;o!==0&&(s+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+i,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}}class E0 extends mc{constructor(){super(new mn(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(t){const e=this.camera,n=Cs*2*t.angle*this.focus,i=this.mapSize.width/this.mapSize.height*this.aspect,s=t.distance||e.far;(n!==e.fov||i!==e.aspect||s!==e.far)&&(e.fov=n,e.aspect=i,e.far=s,e.updateProjectionMatrix()),super.updateMatrices(t)}copy(t){return super.copy(t),this.focus=t.focus,this.aspect=t.aspect,this}toJSON(){const t=super.toJSON();return t.focus=this.focus,t.aspect=this.aspect,t}}class A0 extends Rr{constructor(t,e,n=0,i=Math.PI/3,s=0,a=2){super(t,e),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(Ie.DEFAULT_UP),this.updateMatrix(),this.target=new Ie,this.distance=n,this.angle=i,this.penumbra=s,this.decay=a,this.map=null,this.shadow=new E0}get power(){return this.intensity*Math.PI}set power(t){this.intensity=t/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.angle=t.angle,this.penumbra=t.penumbra,this.decay=t.decay,this.target=t.target.clone(),this.map=t.map,this.shadow=t.shadow.clone(),this}toJSON(t){const e=super.toJSON(t);return e.object.distance=this.distance,e.object.angle=this.angle,e.object.decay=this.decay,e.object.penumbra=this.penumbra,e.object.target=this.target.uuid,this.map&&this.map.isTexture&&(e.object.map=this.map.toJSON(t).uuid),e.object.shadow=this.shadow.toJSON(),e}}class R0 extends mc{constructor(){super(new mn(90,1,.5,500)),this.isPointLightShadow=!0}}class Ts extends Rr{constructor(t,e,n=0,i=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=i,this.shadow=new R0}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}toJSON(t){const e=super.toJSON(t);return e.object.distance=this.distance,e.object.decay=this.decay,e.object.shadow=this.shadow.toJSON(),e}}class gc extends Ed{constructor(t=-1,e=1,n=1,i=-1,s=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=i,this.near=s,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,i,s,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2;let s=n-t,a=n+t,o=i+e,l=i-e;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=c*this.view.offsetX,a=s+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(s,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}}class C0 extends mc{constructor(){super(new gc(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class Dl extends Rr{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Ie.DEFAULT_UP),this.updateMatrix(),this.target=new Ie,this.shadow=new C0}dispose(){super.dispose(),this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){const e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}}class L0 extends Rr{constructor(t,e){super(t,e),this.isAmbientLight=!0,this.type="AmbientLight"}}class dr{static extractUrlBase(t){const e=t.lastIndexOf("/");return e===-1?"./":t.slice(0,e+1)}static resolveURL(t,e){return typeof t!="string"||t===""?"":(/^https?:\/\//i.test(e)&&/^\//.test(t)&&(e=e.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(t)||/^data:.*,.*$/i.test(t)||/^blob:.*$/i.test(t)?t:e+t)}}const Io=new WeakMap;class P0 extends Fs{constructor(t){super(t),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&Dt("ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&Dt("ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"},this._abortController=new AbortController}setOptions(t){return this.options=t,this}load(t,e,n,i){t===void 0&&(t=""),this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);const s=this,a=fi.get(`image-bitmap:${t}`);if(a!==void 0){if(s.manager.itemStart(t),a.then){a.then(c=>{Io.has(a)===!0?(i&&i(Io.get(a)),s.manager.itemError(t),s.manager.itemEnd(t)):(e&&e(c),s.manager.itemEnd(t))});return}setTimeout(function(){e&&e(a),s.manager.itemEnd(t)},0);return}const o={};o.credentials=this.withCredentials||this.crossOrigin!=="anonymous"?"include":"same-origin",o.headers=this.requestHeader,o.priority=this.priority,o.cache=this.cache,o.signal=typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal;const l=fetch(t,o).then(function(c){return c.blob()}).then(function(c){return createImageBitmap(c,Object.assign({},s.options,{colorSpaceConversion:"none"}))}).then(function(c){return fi.add(`image-bitmap:${t}`,c),e&&e(c),s.manager.itemEnd(t),c}).catch(function(c){i&&i(c),Io.set(l,c),fi.remove(`image-bitmap:${t}`),s.manager.itemError(t),s.manager.itemEnd(t)});fi.add(`image-bitmap:${t}`,l),s.manager.itemStart(t)}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}}const hs=-90,us=1;class Ul extends Ie{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const i=new mn(hs,us,t,e);i.layers=this.layers,this.add(i);const s=new mn(hs,us,t,e);s.layers=this.layers,this.add(s);const a=new mn(hs,us,t,e);a.layers=this.layers,this.add(a);const o=new mn(hs,us,t,e);o.layers=this.layers,this.add(o);const l=new mn(hs,us,t,e);l.layers=this.layers,this.add(l);const c=new mn(hs,us,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const t=this.coordinateSystem,e=this.children.concat(),[n,i,s,a,o,l]=e;for(const c of e)this.remove(c);if(t===Fn)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===vr)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[s,a,o,l,c,h]=this.children,u=t.getRenderTarget(),d=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),p=t.xr.enabled;t.xr.enabled=!1;const _=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let g=!1;t.isWebGLRenderer===!0?g=t.state.buffers.depth.getReversed():g=t.reversedDepthBuffer,t.setRenderTarget(n,0,i),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,s),t.setRenderTarget(n,1,i),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(n,2,i),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(n,3,i),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(n,4,i),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),n.texture.mipmapsAutoUpdate=_,t.setRenderTarget(n,5,i),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),t.setRenderTarget(u,d,f),t.xr.enabled=p,n.texture.needsPMREMUpdate=!0}}class I0 extends mn{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}}class N0{constructor(t,e,n){this.binding=t,this.valueSize=n;let i,s,a;switch(e){case"quaternion":i=this._slerp,s=this._slerpAdditive,a=this._setAdditiveIdentityQuaternion,this.buffer=new Float64Array(n*6),this._workIndex=5;break;case"string":case"bool":i=this._select,s=this._select,a=this._setAdditiveIdentityOther,this.buffer=new Array(n*5);break;default:i=this._lerp,s=this._lerpAdditive,a=this._setAdditiveIdentityNumeric,this.buffer=new Float64Array(n*5)}this._mixBufferRegion=i,this._mixBufferRegionAdditive=s,this._setIdentity=a,this._origIndex=3,this._addIndex=4,this.cumulativeWeight=0,this.cumulativeWeightAdditive=0,this.useCount=0,this.referenceCount=0}accumulate(t,e){const n=this.buffer,i=this.valueSize,s=t*i+i;let a=this.cumulativeWeight;if(a===0){for(let o=0;o!==i;++o)n[s+o]=n[o];a=e}else{a+=e;const o=e/a;this._mixBufferRegion(n,s,0,o,i)}this.cumulativeWeight=a}accumulateAdditive(t){const e=this.buffer,n=this.valueSize,i=n*this._addIndex;this.cumulativeWeightAdditive===0&&this._setIdentity(),this._mixBufferRegionAdditive(e,i,0,t,n),this.cumulativeWeightAdditive+=t}apply(t){const e=this.valueSize,n=this.buffer,i=t*e+e,s=this.cumulativeWeight,a=this.cumulativeWeightAdditive,o=this.binding;if(this.cumulativeWeight=0,this.cumulativeWeightAdditive=0,s<1){const l=e*this._origIndex;this._mixBufferRegion(n,i,l,1-s,e)}a>0&&this._mixBufferRegionAdditive(n,i,this._addIndex*e,1,e);for(let l=e,c=e+e;l!==c;++l)if(n[l]!==n[l+e]){o.setValue(n,i);break}}saveOriginalState(){const t=this.binding,e=this.buffer,n=this.valueSize,i=n*this._origIndex;t.getValue(e,i);for(let s=n,a=i;s!==a;++s)e[s]=e[i+s%n];this._setIdentity(),this.cumulativeWeight=0,this.cumulativeWeightAdditive=0}restoreOriginalState(){const t=this.valueSize*3;this.binding.setValue(this.buffer,t)}_setAdditiveIdentityNumeric(){const t=this._addIndex*this.valueSize,e=t+this.valueSize;for(let n=t;n<e;n++)this.buffer[n]=0}_setAdditiveIdentityQuaternion(){this._setAdditiveIdentityNumeric(),this.buffer[this._addIndex*this.valueSize+3]=1}_setAdditiveIdentityOther(){const t=this._origIndex*this.valueSize,e=this._addIndex*this.valueSize;for(let n=0;n<this.valueSize;n++)this.buffer[e+n]=this.buffer[t+n]}_select(t,e,n,i,s){if(i>=.5)for(let a=0;a!==s;++a)t[e+a]=t[n+a]}_slerp(t,e,n,i){en.slerpFlat(t,e,t,e,t,n,i)}_slerpAdditive(t,e,n,i,s){const a=this._workIndex*s;en.multiplyQuaternionsFlat(t,a,t,e,t,n),en.slerpFlat(t,e,t,e,t,a,i)}_lerp(t,e,n,i,s){const a=1-i;for(let o=0;o!==s;++o){const l=e+o;t[l]=t[l]*a+t[n+o]*i}}_lerpAdditive(t,e,n,i,s){for(let a=0;a!==s;++a){const o=e+a;t[o]=t[o]+t[n+a]*i}}}const _c="\\[\\]\\.:\\/",D0=new RegExp("["+_c+"]","g"),xc="[^"+_c+"]",U0="[^"+_c.replace("\\.","")+"]",F0=/((?:WC+[\/:])*)/.source.replace("WC",xc),O0=/(WCOD+)?/.source.replace("WCOD",U0),k0=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",xc),B0=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",xc),z0=new RegExp("^"+F0+O0+k0+B0+"$"),H0=["material","materials","bones","map"];class G0{constructor(t,e,n){const i=n||ye.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,i)}getValue(t,e){this.bind();const n=this._targetGroup.nCachedObjects_,i=this._bindings[n];i!==void 0&&i.getValue(t,e)}setValue(t,e){const n=this._bindings;for(let i=this._targetGroup.nCachedObjects_,s=n.length;i!==s;++i)n[i].setValue(t,e)}bind(){const t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){const t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}}class ye{constructor(t,e,n){this.path=e,this.parsedPath=n||ye.parseTrackName(e),this.node=ye.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new ye.Composite(t,e,n):new ye(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(D0,"")}static parseTrackName(t){const e=z0.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);const n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},i=n.nodeName&&n.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){const s=n.nodeName.substring(i+1);H0.indexOf(s)!==-1&&(n.nodeName=n.nodeName.substring(0,i),n.objectName=s)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){const n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){const n=function(s){for(let a=0;a<s.length;a++){const o=s[a];if(o.name===e||o.uuid===e)return o;const l=n(o.children);if(l)return l}return null},i=n(t.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){const n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)t[e++]=n[i]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){const n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=t[e++]}_setValue_array_setNeedsUpdate(t,e){const n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){const n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node;const e=this.parsedPath,n=e.objectName,i=e.propertyName;let s=e.propertyIndex;if(t||(t=ye.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){Dt("PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){Vt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){Vt("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){Vt("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){Vt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){Vt("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){Vt("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){Vt("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}const a=t[i];if(a===void 0){const c=e.nodeName;Vt("PropertyBinding: Trying to update property for track: "+c+"."+i+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?o=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(s!==void 0){if(i==="morphTargetInfluences"){if(!t.geometry){Vt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){Vt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[s]!==void 0&&(s=t.morphTargetDictionary[s])}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=s}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=i;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}}ye.Composite=G0;ye.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};ye.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};ye.prototype.GetterByBindingType=[ye.prototype._getValue_direct,ye.prototype._getValue_array,ye.prototype._getValue_arrayElement,ye.prototype._getValue_toArray];ye.prototype.SetterByBindingTypeAndVersioning=[[ye.prototype._setValue_direct,ye.prototype._setValue_direct_setNeedsUpdate,ye.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[ye.prototype._setValue_array,ye.prototype._setValue_array_setNeedsUpdate,ye.prototype._setValue_array_setMatrixWorldNeedsUpdate],[ye.prototype._setValue_arrayElement,ye.prototype._setValue_arrayElement_setNeedsUpdate,ye.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[ye.prototype._setValue_fromArray,ye.prototype._setValue_fromArray_setNeedsUpdate,ye.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];class V0{constructor(t,e,n=null,i=e.blendMode){this._mixer=t,this._clip=e,this._localRoot=n,this.blendMode=i;const s=e.tracks,a=s.length,o=new Array(a),l={endingStart:_s,endingEnd:_s};for(let c=0;c!==a;++c){const h=s[c].createInterpolant(null);o[c]=h,h.settings=l}this._interpolantSettings=l,this._interpolants=o,this._propertyBindings=new Array(a),this._cacheIndex=null,this._byClipCacheIndex=null,this._timeScaleInterpolant=null,this._restoreTimeScale=null,this._weightInterpolant=null,this.loop=Bu,this._loopCount=-1,this._startTime=null,this.time=0,this.timeScale=1,this._effectiveTimeScale=1,this.weight=1,this._effectiveWeight=1,this.repetitions=1/0,this.paused=!1,this.enabled=!0,this.clampWhenFinished=!1,this.zeroSlopeAtStart=!0,this.zeroSlopeAtEnd=!0}play(){return this._mixer._activateAction(this),this}stop(){return this._mixer._deactivateAction(this),this.reset()}reset(){return this.paused=!1,this.enabled=!0,this.time=0,this._loopCount=-1,this._startTime=null,this.stopFading().stopWarping()}isRunning(){return this.enabled&&!this.paused&&this.timeScale!==0&&this._startTime===null&&this._mixer._isActiveAction(this)}isScheduled(){return this._mixer._isActiveAction(this)}startAt(t){return this._startTime=t,this}setLoop(t,e){return this.loop=t,this.repetitions=e,this}setEffectiveWeight(t){return this.weight=t,this._effectiveWeight=this.enabled?t:0,this.stopFading()}getEffectiveWeight(){return this._effectiveWeight}fadeIn(t){return this._scheduleFading(t,0,1)}fadeOut(t){return this._scheduleFading(t,1,0)}crossFadeFrom(t,e,n=!1){if(t.fadeOut(e),this.fadeIn(e),n===!0){const i=this._clip.duration,s=t._clip.duration,a=s/i,o=i/s;t._restoreTimeScale=t.timeScale,this._restoreTimeScale=this.timeScale,t.warp(1,a,e),this.warp(o,1,e)}return this}crossFadeTo(t,e,n=!1){return t.crossFadeFrom(this,e,n)}stopFading(){const t=this._weightInterpolant;return t!==null&&(this._weightInterpolant=null,this._mixer._takeBackControlInterpolant(t)),this}setEffectiveTimeScale(t){return this.timeScale=t,this._effectiveTimeScale=this.paused?0:t,this.stopWarping()}getEffectiveTimeScale(){return this._effectiveTimeScale}setDuration(t){return this.timeScale=this._clip.duration/t,this.stopWarping()}syncWith(t){return this.time=t.time,this.timeScale=t.timeScale,this.stopWarping()}halt(t){return this.warp(this._effectiveTimeScale,0,t)}warp(t,e,n){const i=this._mixer,s=i.time,a=this.timeScale;let o=this._timeScaleInterpolant;o===null&&(o=i._lendControlInterpolant(),this._timeScaleInterpolant=o);const l=o.parameterPositions,c=o.sampleValues;return l[0]=s,l[1]=s+n,c[0]=t/a,c[1]=e/a,this}stopWarping(){const t=this._timeScaleInterpolant;return t!==null&&(this._timeScaleInterpolant=null,this._mixer._takeBackControlInterpolant(t)),this._restoreTimeScale=null,this}getMixer(){return this._mixer}getClip(){return this._clip}getRoot(){return this._localRoot||this._mixer._root}_update(t,e,n,i){if(!this.enabled){this._updateWeight(t);return}const s=this._startTime;if(s!==null){const l=(t-s)*n;l<0||n===0?e=0:(this._startTime=null,e=n*l)}e*=this._updateTimeScale(t);const a=this._updateTime(e),o=this._updateWeight(t);if(o>0){const l=this._interpolants,c=this._propertyBindings;switch(this.blendMode){case zu:for(let h=0,u=l.length;h!==u;++h)l[h].evaluate(a),c[h].accumulateAdditive(o);break;case Jl:default:for(let h=0,u=l.length;h!==u;++h)l[h].evaluate(a),c[h].accumulate(i,o)}}}_updateWeight(t){let e=0;if(this.enabled){e=this.weight;const n=this._weightInterpolant;if(n!==null){const i=n.evaluate(t)[0];e*=i,t>n.parameterPositions[1]&&(this.stopFading(),i===0&&(this.enabled=!1))}}return this._effectiveWeight=e,e}_updateTimeScale(t){let e=0;if(!this.paused){e=this.timeScale;const n=this._timeScaleInterpolant;if(n!==null){const i=n.evaluate(t)[0];e*=i,t>n.parameterPositions[1]&&(e===0?this.paused=!0:(this._restoreTimeScale!==null&&(e=this._restoreTimeScale),this.timeScale=e),this.stopWarping())}}return this._effectiveTimeScale=e,e}_updateTime(t){const e=this._clip.duration,n=this.loop;let i=this.time+t,s=this._loopCount;const a=n===Sf;if(t===0)return s===-1?i:a&&(s&1)===1?e-i:i;if(n===Rl){s===-1&&(this._loopCount=0,this._setEndings(!0,!0,!1));t:{if(i>=e)i=e;else if(i<0)i=0;else{this.time=i;break t}this.clampWhenFinished?this.paused=!0:this.enabled=!1,this.time=i,this._mixer.dispatchEvent({type:"finished",action:this,direction:t<0?-1:1})}}else{if(s===-1&&(t>=0?(s=0,this._setEndings(!0,this.repetitions===0,a)):this._setEndings(this.repetitions===0,!0,a)),i>=e||i<0){const o=Math.floor(i/e);i-=e*o,s+=Math.abs(o);const l=this.repetitions-s;if(l<=0)this.clampWhenFinished?this.paused=!0:this.enabled=!1,i=t>0?e:0,this.time=i,this._mixer.dispatchEvent({type:"finished",action:this,direction:t>0?1:-1});else{if(l===1){const c=t<0;this._setEndings(c,!c,a)}else this._setEndings(!1,!1,a);this._loopCount=s,this.time=i,this._mixer.dispatchEvent({type:"loop",action:this,loopDelta:o})}}else this._loopCount=s,this.time=i;if(a&&(s&1)===1)return e-i}return i}_setEndings(t,e,n){const i=this._interpolantSettings;n?(i.endingStart=xs,i.endingEnd=xs):(t?i.endingStart=this.zeroSlopeAtStart?xs:_s:i.endingStart=Ta,e?i.endingEnd=this.zeroSlopeAtEnd?xs:_s:i.endingEnd=Ta)}_scheduleFading(t,e,n){const i=this._mixer,s=i.time;let a=this._weightInterpolant;a===null&&(a=i._lendControlInterpolant(),this._weightInterpolant=a);const o=a.parameterPositions,l=a.sampleValues;return o[0]=s,l[0]=e,o[1]=s+t,l[1]=n,this}}const W0=new Float32Array(1);class X0 extends Ui{constructor(t){super(),this._root=t,this._initMemoryManager(),this._accuIndex=0,this.time=0,this.timeScale=1,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}_bindAction(t,e){const n=t._localRoot||this._root,i=t._clip.tracks,s=i.length,a=t._propertyBindings,o=t._interpolants,l=n.uuid,c=this._bindingsByRootAndName;let h=c[l];h===void 0&&(h={},c[l]=h);for(let u=0;u!==s;++u){const d=i[u],f=d.name;let p=h[f];if(p!==void 0)++p.referenceCount,a[u]=p;else{if(p=a[u],p!==void 0){p._cacheIndex===null&&(++p.referenceCount,this._addInactiveBinding(p,l,f));continue}const _=e&&e._propertyBindings[u].binding.parsedPath;p=new N0(ye.create(n,f,_),d.ValueTypeName,d.getValueSize()),++p.referenceCount,this._addInactiveBinding(p,l,f),a[u]=p}o[u].resultBuffer=p.buffer}}_activateAction(t){if(!this._isActiveAction(t)){if(t._cacheIndex===null){const n=(t._localRoot||this._root).uuid,i=t._clip.uuid,s=this._actionsByClip[i];this._bindAction(t,s&&s.knownActions[0]),this._addInactiveAction(t,i,n)}const e=t._propertyBindings;for(let n=0,i=e.length;n!==i;++n){const s=e[n];s.useCount++===0&&(this._lendBinding(s),s.saveOriginalState())}this._lendAction(t)}}_deactivateAction(t){if(this._isActiveAction(t)){const e=t._propertyBindings;for(let n=0,i=e.length;n!==i;++n){const s=e[n];--s.useCount===0&&(s.restoreOriginalState(),this._takeBackBinding(s))}this._takeBackAction(t)}}_initMemoryManager(){this._actions=[],this._nActiveActions=0,this._actionsByClip={},this._bindings=[],this._nActiveBindings=0,this._bindingsByRootAndName={},this._controlInterpolants=[],this._nActiveControlInterpolants=0;const t=this;this.stats={actions:{get total(){return t._actions.length},get inUse(){return t._nActiveActions}},bindings:{get total(){return t._bindings.length},get inUse(){return t._nActiveBindings}},controlInterpolants:{get total(){return t._controlInterpolants.length},get inUse(){return t._nActiveControlInterpolants}}}}_isActiveAction(t){const e=t._cacheIndex;return e!==null&&e<this._nActiveActions}_addInactiveAction(t,e,n){const i=this._actions,s=this._actionsByClip;let a=s[e];if(a===void 0)a={knownActions:[t],actionByRoot:{}},t._byClipCacheIndex=0,s[e]=a;else{const o=a.knownActions;t._byClipCacheIndex=o.length,o.push(t)}t._cacheIndex=i.length,i.push(t),a.actionByRoot[n]=t}_removeInactiveAction(t){const e=this._actions,n=e[e.length-1],i=t._cacheIndex;n._cacheIndex=i,e[i]=n,e.pop(),t._cacheIndex=null;const s=t._clip.uuid,a=this._actionsByClip,o=a[s],l=o.knownActions,c=l[l.length-1],h=t._byClipCacheIndex;c._byClipCacheIndex=h,l[h]=c,l.pop(),t._byClipCacheIndex=null;const u=o.actionByRoot,d=(t._localRoot||this._root).uuid;delete u[d],l.length===0&&delete a[s],this._removeInactiveBindingsForAction(t)}_removeInactiveBindingsForAction(t){const e=t._propertyBindings;for(let n=0,i=e.length;n!==i;++n){const s=e[n];--s.referenceCount===0&&this._removeInactiveBinding(s)}}_lendAction(t){const e=this._actions,n=t._cacheIndex,i=this._nActiveActions++,s=e[i];t._cacheIndex=i,e[i]=t,s._cacheIndex=n,e[n]=s}_takeBackAction(t){const e=this._actions,n=t._cacheIndex,i=--this._nActiveActions,s=e[i];t._cacheIndex=i,e[i]=t,s._cacheIndex=n,e[n]=s}_addInactiveBinding(t,e,n){const i=this._bindingsByRootAndName,s=this._bindings;let a=i[e];a===void 0&&(a={},i[e]=a),a[n]=t,t._cacheIndex=s.length,s.push(t)}_removeInactiveBinding(t){const e=this._bindings,n=t.binding,i=n.rootNode.uuid,s=n.path,a=this._bindingsByRootAndName,o=a[i],l=e[e.length-1],c=t._cacheIndex;l._cacheIndex=c,e[c]=l,e.pop(),delete o[s],Object.keys(o).length===0&&delete a[i]}_lendBinding(t){const e=this._bindings,n=t._cacheIndex,i=this._nActiveBindings++,s=e[i];t._cacheIndex=i,e[i]=t,s._cacheIndex=n,e[n]=s}_takeBackBinding(t){const e=this._bindings,n=t._cacheIndex,i=--this._nActiveBindings,s=e[i];t._cacheIndex=i,e[i]=t,s._cacheIndex=n,e[n]=s}_lendControlInterpolant(){const t=this._controlInterpolants,e=this._nActiveControlInterpolants++;let n=t[e];return n===void 0&&(n=new Sd(new Float32Array(2),new Float32Array(2),1,W0),n.__cacheIndex=e,t[e]=n),n}_takeBackControlInterpolant(t){const e=this._controlInterpolants,n=t.__cacheIndex,i=--this._nActiveControlInterpolants,s=e[i];t.__cacheIndex=i,e[i]=t,s.__cacheIndex=n,e[n]=s}clipAction(t,e,n){const i=e||this._root,s=i.uuid;let a=typeof t=="string"?Da.findByName(i,t):t;const o=a!==null?a.uuid:t,l=this._actionsByClip[o];let c=null;if(n===void 0&&(a!==null?n=a.blendMode:n=Jl),l!==void 0){const u=l.actionByRoot[s];if(u!==void 0&&u.blendMode===n)return u;c=l.knownActions[0],a===null&&(a=c._clip)}if(a===null)return null;const h=new V0(this,a,e,n);return this._bindAction(h,c),this._addInactiveAction(h,o,s),h}existingAction(t,e){const n=e||this._root,i=n.uuid,s=typeof t=="string"?Da.findByName(n,t):t,a=s?s.uuid:t,o=this._actionsByClip[a];return o!==void 0&&o.actionByRoot[i]||null}stopAllAction(){const t=this._actions,e=this._nActiveActions;for(let n=e-1;n>=0;--n)t[n].stop();return this}update(t){t*=this.timeScale;const e=this._actions,n=this._nActiveActions,i=this.time+=t,s=Math.sign(t),a=this._accuIndex^=1;for(let c=0;c!==n;++c)e[c]._update(i,t,s,a);const o=this._bindings,l=this._nActiveBindings;for(let c=0;c!==l;++c)o[c].apply(a);return this}setTime(t){this.time=0;for(let e=0;e<this._actions.length;e++)this._actions[e].time=0;return this.update(t)}getRoot(){return this._root}uncacheClip(t){const e=this._actions,n=t.uuid,i=this._actionsByClip,s=i[n];if(s!==void 0){const a=s.knownActions;for(let o=0,l=a.length;o!==l;++o){const c=a[o];this._deactivateAction(c);const h=c._cacheIndex,u=e[e.length-1];c._cacheIndex=null,c._byClipCacheIndex=null,u._cacheIndex=h,e[h]=u,e.pop(),this._removeInactiveBindingsForAction(c)}delete i[n]}}uncacheRoot(t){const e=t.uuid,n=this._actionsByClip;for(const a in n){const o=n[a].actionByRoot,l=o[e];l!==void 0&&(this._deactivateAction(l),this._removeInactiveAction(l))}const i=this._bindingsByRootAndName,s=i[e];if(s!==void 0)for(const a in s){const o=s[a];o.restoreOriginalState(),this._removeInactiveBinding(o)}}uncacheAction(t,e){const n=this.existingAction(t,e);n!==null&&(this._deactivateAction(n),this._removeInactiveAction(n))}}class q0{constructor(t=!0){this.autoStart=t,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1,Dt("Clock: This module has been deprecated. Please use THREE.Timer instead.")}start(){this.startTime=performance.now(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let t=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){const e=performance.now();t=(e-this.oldTime)/1e3,this.oldTime=e,this.elapsedTime+=t}return t}}function Hh(r,t,e,n){const i=Y0(n);switch(e){case Ou:return r*t;case ql:return r*t/i.components*i.byteLength;case Yl:return r*t/i.components*i.byteLength;case Xi:return r*t*2/i.components*i.byteLength;case Kl:return r*t*2/i.components*i.byteLength;case ku:return r*t*3/i.components*i.byteLength;case Un:return r*t*4/i.components*i.byteLength;case $l:return r*t*4/i.components*i.byteLength;case _a:case xa:return Math.floor((r+3)/4)*Math.floor((t+3)/4)*8;case va:case Ma:return Math.floor((r+3)/4)*Math.floor((t+3)/4)*16;case jo:case el:return Math.max(r,16)*Math.max(t,8)/4;case Qo:case tl:return Math.max(r,8)*Math.max(t,8)/2;case nl:case il:case rl:case al:return Math.floor((r+3)/4)*Math.floor((t+3)/4)*8;case sl:case ba:case ol:return Math.floor((r+3)/4)*Math.floor((t+3)/4)*16;case ll:return Math.floor((r+3)/4)*Math.floor((t+3)/4)*16;case cl:return Math.floor((r+4)/5)*Math.floor((t+3)/4)*16;case hl:return Math.floor((r+4)/5)*Math.floor((t+4)/5)*16;case ul:return Math.floor((r+5)/6)*Math.floor((t+4)/5)*16;case dl:return Math.floor((r+5)/6)*Math.floor((t+5)/6)*16;case fl:return Math.floor((r+7)/8)*Math.floor((t+4)/5)*16;case pl:return Math.floor((r+7)/8)*Math.floor((t+5)/6)*16;case ml:return Math.floor((r+7)/8)*Math.floor((t+7)/8)*16;case gl:return Math.floor((r+9)/10)*Math.floor((t+4)/5)*16;case _l:return Math.floor((r+9)/10)*Math.floor((t+5)/6)*16;case xl:return Math.floor((r+9)/10)*Math.floor((t+7)/8)*16;case vl:return Math.floor((r+9)/10)*Math.floor((t+9)/10)*16;case Ml:return Math.floor((r+11)/12)*Math.floor((t+9)/10)*16;case yl:return Math.floor((r+11)/12)*Math.floor((t+11)/12)*16;case Sl:case bl:case wl:return Math.ceil(r/4)*Math.ceil(t/4)*16;case Tl:case El:return Math.ceil(r/4)*Math.ceil(t/4)*8;case wa:case Al:return Math.ceil(r/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Y0(r){switch(r){case vn:case Nu:return{byteLength:1,components:1};case mr:case Du:case Qn:return{byteLength:2,components:1};case Wl:case Xl:return{byteLength:2,components:4};case Zn:case Vl:case En:return{byteLength:4,components:1};case Uu:case Fu:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${r}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Hl}}));typeof window<"u"&&(window.__THREE__?Dt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Hl);function Ad(){let r=null,t=!1,e=null,n=null;function i(s,a){n=r.requestAnimationFrame(i),e(s,a)}return{start:function(){t!==!0&&e!==null&&r!==null&&(n=r.requestAnimationFrame(i),t=!0)},stop:function(){r!==null&&r.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(s){e=s},setContext:function(s){r=s}}}function K0(r){const t=new WeakMap;function e(o,l){const c=o.array,h=o.usage,u=c.byteLength,d=r.createBuffer();r.bindBuffer(l,d),r.bufferData(l,c,h),o.onUploadCallback();let f;if(c instanceof Float32Array)f=r.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)f=r.HALF_FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?f=r.HALF_FLOAT:f=r.UNSIGNED_SHORT;else if(c instanceof Int16Array)f=r.SHORT;else if(c instanceof Uint32Array)f=r.UNSIGNED_INT;else if(c instanceof Int32Array)f=r.INT;else if(c instanceof Int8Array)f=r.BYTE;else if(c instanceof Uint8Array)f=r.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)f=r.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:d,type:f,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:u}}function n(o,l,c){const h=l.array,u=l.updateRanges;if(r.bindBuffer(c,o),u.length===0)r.bufferSubData(c,0,h);else{u.sort((f,p)=>f.start-p.start);let d=0;for(let f=1;f<u.length;f++){const p=u[d],_=u[f];_.start<=p.start+p.count+1?p.count=Math.max(p.count,_.start+_.count-p.start):(++d,u[d]=_)}u.length=d+1;for(let f=0,p=u.length;f<p;f++){const _=u[f];r.bufferSubData(c,_.start*h.BYTES_PER_ELEMENT,h,_.start,_.count)}l.clearUpdateRanges()}l.onUploadCallback()}function i(o){return o.isInterleavedBufferAttribute&&(o=o.data),t.get(o)}function s(o){o.isInterleavedBufferAttribute&&(o=o.data);const l=t.get(o);l&&(r.deleteBuffer(l.buffer),t.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){const h=t.get(o);(!h||h.version<o.version)&&t.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}const c=t.get(o);if(c===void 0)t.set(o,e(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,o,l),c.version=o.version}}return{get:i,remove:s,update:a}}var $0=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,J0=`#ifdef USE_ALPHAHASH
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
#endif`,Z0=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Q0=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,j0=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,tm=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,em=`#ifdef USE_AOMAP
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
#endif`,nm=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,im=`#ifdef USE_BATCHING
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
#endif`,sm=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,rm=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,am=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,om=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,lm=`#ifdef USE_IRIDESCENCE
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
#endif`,cm=`#ifdef USE_BUMPMAP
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
#endif`,hm=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,um=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,dm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,fm=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,pm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,mm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,gm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,_m=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,xm=`#define PI 3.141592653589793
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
} // validated`,vm=`vec3 transformedNormal = objectNormal;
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
#endif`,Mm=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,ym=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Sm=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,bm=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,wm="gl_FragColor = linearToOutputTexel( gl_FragColor );",Tm=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Em=`#ifdef USE_ENVMAP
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
#endif`,Am=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Rm=`#ifdef USE_ENVMAP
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
#endif`,Cm=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Lm=`#ifdef USE_ENVMAP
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
#endif`,Pm=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Im=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Nm=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Dm=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Um=`#ifdef USE_GRADIENTMAP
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
}`,Fm=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Om=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,km=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Bm=`uniform bool receiveShadow;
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
	vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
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
#endif
#include <lightprobes_pars_fragment>`,zm=`#ifdef USE_ENVMAP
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
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					vec3 bentNormal = cross( bitangent, viewDir );
					bentNormal = normalize( cross( bentNormal, bitangent ) );
					bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
					return getIBLRetroRadiance( viewDir, bentNormal, roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,Hm=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Gm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Vm=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Wm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Xm=`PhysicalMaterial material;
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
#endif`,qm=`uniform sampler2D dfgLUT;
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
	vec2 fab = texture2D( dfgLUT, vec2( roughness, dotNV ) ).rg;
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
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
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
			vec4 t1Clearcoat = texture2D( ltc_1, uvClearcoat );
			vec4 t2Clearcoat = texture2D( ltc_2, uvClearcoat );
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
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness ) * RECIPROCAL_PI;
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
	vec3 totalScatteringDielectric = singleScatteringDielectric + multiScatteringDielectric;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuse = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness ) * ( 1.0 - totalScatteringDielectric );
	#else
		vec3 diffuse = material.diffuseContribution * ( 1.0 - totalScatteringDielectric );
	#endif
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	vec3 indirectSpecular = radiance * singleScattering;
	indirectSpecular += multiScattering * cosineWeightedIrradiance;
	vec3 indirectDiffuse = diffuse * cosineWeightedIrradiance;
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
		indirectDiffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
	reflectedLight.indirectDiffuse += indirectDiffuse;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,Ym=`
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
	material.dfg = texture2D( dfgLUT, vec2( material.roughness, dotNVms ) ).rg;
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
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,Km=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			iblIrradiance += getIBLIrradiance( geometryNormal );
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
#endif`,$m=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Jm=`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5;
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
	vec4 s0 = texture( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ) );
	vec4 s1 = texture( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ) );
	vec4 s2 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s3 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s4 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s5 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s6 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ) );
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
#endif`,Zm=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Qm=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,jm=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,tg=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,eg=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,ng=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,ig=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,sg=`#if defined( USE_POINTS_UV )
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
#endif`,rg=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,ag=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,og=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,lg=`#if defined( USE_MORPHCOLORS )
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
#endif`,cg=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,hg=`#ifdef USE_MORPHTARGETS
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
#endif`,ug=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,dg=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,fg=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,pg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,mg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,gg=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,_g=`#ifdef USE_NORMALMAP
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
#endif`,xg=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,vg=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Mg=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,yg=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Sg=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,bg=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,wg=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Tg=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Eg=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Ag=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Rg=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Cg=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Lg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
				vec2 distribution = texture2D( shadowMap, shadowCoord.xy ).rg;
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
				float depth = texture2D( shadowMap, shadowCoord.xy ).r;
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
			float depth = textureCube( shadowMap, bd3D ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,Pg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Ig=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Ng=`float getShadowMask() {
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
}`,Dg=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Ug=`#ifdef USE_SKINNING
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
#endif`,Fg=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Og=`#ifdef USE_SKINNING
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
#endif`,kg=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Bg=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,zg=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Hg=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Gg=`#ifdef USE_TRANSMISSION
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
#endif`,Vg=`#ifdef USE_TRANSMISSION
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
#endif`,Wg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Xg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,qg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Yg=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const Kg=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,$g=`uniform sampler2D t2D;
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
}`,Jg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Zg=`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec4 texColor = textureCube( envMap, backgroundRotation * vWorldDirection );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Qg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,jg=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,t_=`#include <common>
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
}`,e_=`#if DEPTH_PACKING == 3200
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
}`,n_=`#define DISTANCE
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
}`,i_=`#define DISTANCE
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
}`,s_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,r_=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,a_=`uniform float scale;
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
}`,o_=`uniform vec3 diffuse;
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
}`,l_=`#include <common>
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
}`,c_=`uniform vec3 diffuse;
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
}`,h_=`#define LAMBERT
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
}`,d_=`#define MATCAP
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
}`,p_=`#define NORMAL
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
}`,m_=`#define NORMAL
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
}`,g_=`#define PHONG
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
}`,__=`#define PHONG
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
}`,v_=`#define STANDARD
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
}`,M_=`#define TOON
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
}`,y_=`#define TOON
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
}`,S_=`uniform float size;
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
}`,w_=`#include <common>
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
}`,T_=`uniform vec3 color;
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
}`,E_=`uniform float rotation;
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
}`,A_=`uniform vec3 diffuse;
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
}`,jt={alphahash_fragment:$0,alphahash_pars_fragment:J0,alphamap_fragment:Z0,alphamap_pars_fragment:Q0,alphatest_fragment:j0,alphatest_pars_fragment:tm,aomap_fragment:em,aomap_pars_fragment:nm,batching_pars_vertex:im,batching_vertex:sm,begin_vertex:rm,beginnormal_vertex:am,bsdfs:om,iridescence_fragment:lm,bumpmap_pars_fragment:cm,clipping_planes_fragment:hm,clipping_planes_pars_fragment:um,clipping_planes_pars_vertex:dm,clipping_planes_vertex:fm,color_fragment:pm,color_pars_fragment:mm,color_pars_vertex:gm,color_vertex:_m,common:xm,defaultnormal_vertex:vm,displacementmap_pars_vertex:Mm,displacementmap_vertex:ym,emissivemap_fragment:Sm,emissivemap_pars_fragment:bm,colorspace_fragment:wm,colorspace_pars_fragment:Tm,envmap_fragment:Em,envmap_common_pars_fragment:Am,envmap_pars_fragment:Rm,envmap_pars_vertex:Cm,envmap_physical_pars_fragment:zm,envmap_vertex:Lm,fog_vertex:Pm,fog_pars_vertex:Im,fog_fragment:Nm,fog_pars_fragment:Dm,gradientmap_pars_fragment:Um,lightmap_pars_fragment:Fm,lights_lambert_fragment:Om,lights_lambert_pars_fragment:km,lights_pars_begin:Bm,lights_toon_fragment:Hm,lights_toon_pars_fragment:Gm,lights_phong_fragment:Vm,lights_phong_pars_fragment:Wm,lights_physical_fragment:Xm,lights_physical_pars_fragment:qm,lights_fragment_begin:Ym,lights_fragment_maps:Km,lights_fragment_end:$m,lightprobes_pars_fragment:Jm,logdepthbuf_fragment:Zm,logdepthbuf_pars_fragment:Qm,logdepthbuf_pars_vertex:jm,logdepthbuf_vertex:tg,map_fragment:eg,map_pars_fragment:ng,map_particle_fragment:ig,map_particle_pars_fragment:sg,metalnessmap_fragment:rg,metalnessmap_pars_fragment:ag,morphinstance_vertex:og,morphcolor_vertex:lg,morphnormal_vertex:cg,morphtarget_pars_vertex:hg,morphtarget_vertex:ug,normal_fragment_begin:dg,normal_fragment_maps:fg,normal_pars_fragment:pg,normal_pars_vertex:mg,normal_vertex:gg,normalmap_pars_fragment:_g,clearcoat_normal_fragment_begin:xg,clearcoat_normal_fragment_maps:vg,clearcoat_pars_fragment:Mg,iridescence_pars_fragment:yg,opaque_fragment:Sg,packing:bg,premultiplied_alpha_fragment:wg,project_vertex:Tg,dithering_fragment:Eg,dithering_pars_fragment:Ag,roughnessmap_fragment:Rg,roughnessmap_pars_fragment:Cg,shadowmap_pars_fragment:Lg,shadowmap_pars_vertex:Pg,shadowmap_vertex:Ig,shadowmask_pars_fragment:Ng,skinbase_vertex:Dg,skinning_pars_vertex:Ug,skinning_vertex:Fg,skinnormal_vertex:Og,specularmap_fragment:kg,specularmap_pars_fragment:Bg,tonemapping_fragment:zg,tonemapping_pars_fragment:Hg,transmission_fragment:Gg,transmission_pars_fragment:Vg,uv_pars_fragment:Wg,uv_pars_vertex:Xg,uv_vertex:qg,worldpos_vertex:Yg,background_vert:Kg,background_frag:$g,backgroundCube_vert:Jg,backgroundCube_frag:Zg,cube_vert:Qg,cube_frag:jg,depth_vert:t_,depth_frag:e_,distance_vert:n_,distance_frag:i_,equirect_vert:s_,equirect_frag:r_,linedashed_vert:a_,linedashed_frag:o_,meshbasic_vert:l_,meshbasic_frag:c_,meshlambert_vert:h_,meshlambert_frag:u_,meshmatcap_vert:d_,meshmatcap_frag:f_,meshnormal_vert:p_,meshnormal_frag:m_,meshphong_vert:g_,meshphong_frag:__,meshphysical_vert:x_,meshphysical_frag:v_,meshtoon_vert:M_,meshtoon_frag:y_,points_vert:S_,points_frag:b_,shadow_vert:w_,shadow_frag:T_,sprite_vert:E_,sprite_frag:A_},wt={common:{diffuse:{value:new Lt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new qt},alphaMap:{value:null},alphaMapTransform:{value:new qt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new qt}},envmap:{envMap:{value:null},envMapRotation:{value:new qt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new qt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new qt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new qt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new qt},normalScale:{value:new st(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new qt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new qt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new qt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new qt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Lt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new Lt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new qt},alphaTest:{value:0},uvTransform:{value:new qt}},sprite:{diffuse:{value:new Lt(16777215)},opacity:{value:1},center:{value:new st(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new qt},alphaMap:{value:null},alphaMapTransform:{value:new qt},alphaTest:{value:0}}},qn={basic:{uniforms:hn([wt.common,wt.specularmap,wt.envmap,wt.aomap,wt.lightmap,wt.fog]),vertexShader:jt.meshbasic_vert,fragmentShader:jt.meshbasic_frag},lambert:{uniforms:hn([wt.common,wt.specularmap,wt.envmap,wt.aomap,wt.lightmap,wt.emissivemap,wt.bumpmap,wt.normalmap,wt.displacementmap,wt.fog,wt.lights,{emissive:{value:new Lt(0)},envMapIntensity:{value:1}}]),vertexShader:jt.meshlambert_vert,fragmentShader:jt.meshlambert_frag},phong:{uniforms:hn([wt.common,wt.specularmap,wt.envmap,wt.aomap,wt.lightmap,wt.emissivemap,wt.bumpmap,wt.normalmap,wt.displacementmap,wt.fog,wt.lights,{emissive:{value:new Lt(0)},specular:{value:new Lt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:jt.meshphong_vert,fragmentShader:jt.meshphong_frag},standard:{uniforms:hn([wt.common,wt.envmap,wt.aomap,wt.lightmap,wt.emissivemap,wt.bumpmap,wt.normalmap,wt.displacementmap,wt.roughnessmap,wt.metalnessmap,wt.fog,wt.lights,{emissive:{value:new Lt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:jt.meshphysical_vert,fragmentShader:jt.meshphysical_frag},toon:{uniforms:hn([wt.common,wt.aomap,wt.lightmap,wt.emissivemap,wt.bumpmap,wt.normalmap,wt.displacementmap,wt.gradientmap,wt.fog,wt.lights,{emissive:{value:new Lt(0)}}]),vertexShader:jt.meshtoon_vert,fragmentShader:jt.meshtoon_frag},matcap:{uniforms:hn([wt.common,wt.bumpmap,wt.normalmap,wt.displacementmap,wt.fog,{matcap:{value:null}}]),vertexShader:jt.meshmatcap_vert,fragmentShader:jt.meshmatcap_frag},points:{uniforms:hn([wt.points,wt.fog]),vertexShader:jt.points_vert,fragmentShader:jt.points_frag},dashed:{uniforms:hn([wt.common,wt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:jt.linedashed_vert,fragmentShader:jt.linedashed_frag},depth:{uniforms:hn([wt.common,wt.displacementmap]),vertexShader:jt.depth_vert,fragmentShader:jt.depth_frag},normal:{uniforms:hn([wt.common,wt.bumpmap,wt.normalmap,wt.displacementmap,{opacity:{value:1}}]),vertexShader:jt.meshnormal_vert,fragmentShader:jt.meshnormal_frag},sprite:{uniforms:hn([wt.sprite,wt.fog]),vertexShader:jt.sprite_vert,fragmentShader:jt.sprite_frag},background:{uniforms:{uvTransform:{value:new qt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:jt.background_vert,fragmentShader:jt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new qt}},vertexShader:jt.backgroundCube_vert,fragmentShader:jt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:jt.cube_vert,fragmentShader:jt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:jt.equirect_vert,fragmentShader:jt.equirect_frag},distance:{uniforms:hn([wt.common,wt.displacementmap,{referencePosition:{value:new C},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:jt.distance_vert,fragmentShader:jt.distance_frag},shadow:{uniforms:hn([wt.lights,wt.fog,{color:{value:new Lt(0)},opacity:{value:1}}]),vertexShader:jt.shadow_vert,fragmentShader:jt.shadow_frag}};qn.physical={uniforms:hn([qn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new qt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new qt},clearcoatNormalScale:{value:new st(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new qt},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new qt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new qt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new qt},sheen:{value:0},sheenColor:{value:new Lt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new qt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new qt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new qt},transmissionSamplerSize:{value:new st},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new qt},attenuationDistance:{value:0},attenuationColor:{value:new Lt(0)},specularColor:{value:new Lt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new qt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new qt},anisotropyVector:{value:new st},anisotropyMap:{value:null},anisotropyMapTransform:{value:new qt}}]),vertexShader:jt.meshphysical_vert,fragmentShader:jt.meshphysical_frag};const ca={r:0,b:0,g:0},R_=new Kt,Rd=new qt;Rd.set(-1,0,0,0,1,0,0,0,1);function C_(r,t,e,n,i,s){const a=new Lt(0);let o=i===!0?0:1,l,c,h=null,u=0,d=null;function f(M){let S=M.isScene===!0?M.background:null;if(S&&S.isTexture){const y=M.backgroundBlurriness>0;S=t.get(S,y)}return S}function p(M){let S=!1;const y=f(M);y===null?g(a,o):y&&y.isColor&&(g(y,1),S=!0);const E=r.xr.getEnvironmentBlendMode();E==="additive"?e.buffers.color.setClear(0,0,0,1,s):E==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,s),(r.autoClear||S)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),r.clear(r.autoClearColor,r.autoClearDepth,r.autoClearStencil))}function _(M,S){const y=f(S);y&&y.isCubeTexture?(c===void 0&&(c=new St(new ue(1,1,1),new Yi({name:"BackgroundCubeMaterial",uniforms:Is(qn.backgroundCube.uniforms),vertexShader:qn.backgroundCube.vertexShader,fragmentShader:qn.backgroundCube.fragmentShader,side:gn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(E,A,v){this.matrixWorld.copyPosition(v.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=y,c.material.uniforms.backgroundBlurriness.value=S.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(R_.makeRotationFromEuler(S.backgroundRotation)).transpose(),y.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(Rd),c.material.toneMapped=ae.getTransfer(y.colorSpace)!==be,(h!==y||u!==y.version||d!==r.toneMapping)&&(c.material.needsUpdate=!0,h=y,u=y.version,d=r.toneMapping),c.layers.enableAll(),M.unshift(c,c.geometry,c.material,0,0,null)):y&&y.isTexture&&(l===void 0&&(l=new St(new we(2,2),new Yi({name:"BackgroundMaterial",uniforms:Is(qn.background.uniforms),vertexShader:qn.background.vertexShader,fragmentShader:qn.background.fragmentShader,side:Pi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=y,l.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,l.material.toneMapped=ae.getTransfer(y.colorSpace)!==be,y.matrixAutoUpdate===!0&&y.updateMatrix(),l.material.uniforms.uvTransform.value.copy(y.matrix),(h!==y||u!==y.version||d!==r.toneMapping)&&(l.material.needsUpdate=!0,h=y,u=y.version,d=r.toneMapping),l.layers.enableAll(),M.unshift(l,l.geometry,l.material,0,0,null))}function g(M,S){M.getRGB(ca,vd(r)),e.buffers.color.setClear(ca.r,ca.g,ca.b,S,s)}function m(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a},setClearColor:function(M,S=1){a.set(M),o=S,g(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(M){o=M,g(a,o)},render:p,addToRenderList:_,dispose:m}}function L_(r,t){const e=r.getParameter(r.MAX_VERTEX_ATTRIBS),n={},i=d(null);let s=i,a=!1;function o(I,O,V,N,H){let Y=!1;const k=u(I,N,V,O);s!==k&&(s=k,c(s.object)),Y=f(I,N,V,H),Y&&p(I,N,V,H),H!==null&&t.update(H,r.ELEMENT_ARRAY_BUFFER),(Y||a)&&(a=!1,y(I,O,V,N),H!==null&&r.bindBuffer(r.ELEMENT_ARRAY_BUFFER,t.get(H).buffer))}function l(){return r.createVertexArray()}function c(I){return r.bindVertexArray(I)}function h(I){return r.deleteVertexArray(I)}function u(I,O,V,N){const H=N.wireframe===!0;let Y=n[O.id];Y===void 0&&(Y={},n[O.id]=Y);const k=I.isInstancedMesh===!0?I.id:0;let nt=Y[k];nt===void 0&&(nt={},Y[k]=nt);let X=nt[V.id];X===void 0&&(X={},nt[V.id]=X);let j=X[H];return j===void 0&&(j=d(l()),X[H]=j),j}function d(I){const O=[],V=[],N=[];for(let H=0;H<e;H++)O[H]=0,V[H]=0,N[H]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:O,enabledAttributes:V,attributeDivisors:N,object:I,attributes:{},index:null}}function f(I,O,V,N){const H=s.attributes,Y=O.attributes;let k=0;const nt=V.getAttributes();for(const X in nt)if(nt[X].location>=0){const et=H[X];let At=Y[X];if(At===void 0&&(X==="instanceMatrix"&&I.instanceMatrix&&(At=I.instanceMatrix),X==="instanceColor"&&I.instanceColor&&(At=I.instanceColor)),et===void 0||et.attribute!==At||At&&et.data!==At.data)return!0;k++}return s.attributesNum!==k||s.index!==N}function p(I,O,V,N){const H={},Y=O.attributes;let k=0;const nt=V.getAttributes();for(const X in nt)if(nt[X].location>=0){let et=Y[X];et===void 0&&(X==="instanceMatrix"&&I.instanceMatrix&&(et=I.instanceMatrix),X==="instanceColor"&&I.instanceColor&&(et=I.instanceColor));const At={};At.attribute=et,et&&et.data&&(At.data=et.data),H[X]=At,k++}s.attributes=H,s.attributesNum=k,s.index=N}function _(){const I=s.newAttributes;for(let O=0,V=I.length;O<V;O++)I[O]=0}function g(I){m(I,0)}function m(I,O){const V=s.newAttributes,N=s.enabledAttributes,H=s.attributeDivisors;V[I]=1,N[I]===0&&(r.enableVertexAttribArray(I),N[I]=1),H[I]!==O&&(r.vertexAttribDivisor(I,O),H[I]=O)}function M(){const I=s.newAttributes,O=s.enabledAttributes;for(let V=0,N=O.length;V<N;V++)O[V]!==I[V]&&(r.disableVertexAttribArray(V),O[V]=0)}function S(I,O,V,N,H,Y,k){k===!0?r.vertexAttribIPointer(I,O,V,H,Y):r.vertexAttribPointer(I,O,V,N,H,Y)}function y(I,O,V,N){_();const H=N.attributes,Y=V.getAttributes(),k=O.defaultAttributeValues;for(const nt in Y){const X=Y[nt];if(X.location>=0){let j=H[nt];if(j===void 0&&(nt==="instanceMatrix"&&I.instanceMatrix&&(j=I.instanceMatrix),nt==="instanceColor"&&I.instanceColor&&(j=I.instanceColor)),j!==void 0){const et=j.normalized,At=j.itemSize,Ht=t.get(j);if(Ht===void 0)continue;const K=Ht.buffer,Mt=Ht.type,Rt=Ht.bytesPerElement,kt=Mt===r.INT||Mt===r.UNSIGNED_INT||j.gpuType===Vl;if(j.isInterleavedBufferAttribute){const yt=j.data,Bt=yt.isInterleavedBuffer===!0?yt.stride:yt.itemSize,Le=j.offset;if(yt.isInstancedInterleavedBuffer||yt.isInstancedBufferAttribute){for(let Gt=0;Gt<X.locationSize;Gt++)m(X.location+Gt,yt.meshPerAttribute);I.isInstancedMesh!==!0&&N._maxInstanceCount===void 0&&(N._maxInstanceCount=yt.meshPerAttribute*yt.count)}else for(let Gt=0;Gt<X.locationSize;Gt++)g(X.location+Gt);r.bindBuffer(r.ARRAY_BUFFER,K);for(let Gt=0;Gt<X.locationSize;Gt++)S(X.location+Gt,At/X.locationSize,Mt,et,Bt*Rt,(Le+At/X.locationSize*Gt)*Rt,kt)}else{if(j.isInstancedBufferAttribute){for(let yt=0;yt<X.locationSize;yt++)m(X.location+yt,j.meshPerAttribute);I.isInstancedMesh!==!0&&N._maxInstanceCount===void 0&&(N._maxInstanceCount=j.meshPerAttribute*j.count)}else for(let yt=0;yt<X.locationSize;yt++)g(X.location+yt);r.bindBuffer(r.ARRAY_BUFFER,K);for(let yt=0;yt<X.locationSize;yt++)S(X.location+yt,At/X.locationSize,Mt,et,At*Rt,At/X.locationSize*yt*Rt,kt)}}else if(k!==void 0){const et=k[nt];if(et!==void 0)switch(et.length){case 2:r.vertexAttrib2fv(X.location,et);break;case 3:r.vertexAttrib3fv(X.location,et);break;case 4:r.vertexAttrib4fv(X.location,et);break;default:r.vertexAttrib1fv(X.location,et)}}}}M()}function E(){D();for(const I in n){const O=n[I];for(const V in O){const N=O[V];for(const H in N){const Y=N[H];for(const k in Y)h(Y[k].object),delete Y[k];delete N[H]}}delete n[I]}}function A(I){if(n[I.id]===void 0)return;const O=n[I.id];for(const V in O){const N=O[V];for(const H in N){const Y=N[H];for(const k in Y)h(Y[k].object),delete Y[k];delete N[H]}}delete n[I.id]}function v(I){for(const O in n){const V=n[O];for(const N in V){const H=V[N];if(H[I.id]===void 0)continue;const Y=H[I.id];for(const k in Y)h(Y[k].object),delete Y[k];delete H[I.id]}}}function T(I){for(const O in n){const V=n[O],N=I.isInstancedMesh===!0?I.id:0,H=V[N];if(H!==void 0){for(const Y in H){const k=H[Y];for(const nt in k)h(k[nt].object),delete k[nt];delete H[Y]}delete V[N],Object.keys(V).length===0&&delete n[O]}}}function D(){L(),a=!0,s!==i&&(s=i,c(s.object))}function L(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:o,reset:D,resetDefaultState:L,dispose:E,releaseStatesOfGeometry:A,releaseStatesOfObject:T,releaseStatesOfProgram:v,initAttributes:_,enableAttribute:g,disableUnusedAttributes:M}}function P_(r,t,e){let n;function i(l){n=l}function s(l,c){r.drawArrays(n,l,c),e.update(c,n,1)}function a(l,c,h){h!==0&&(r.drawArraysInstanced(n,l,c,h),e.update(c,n,h))}function o(l,c,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,h);let d=0;for(let f=0;f<h;f++)d+=c[f];e.update(d,n,1)}this.setMode=i,this.render=s,this.renderInstances=a,this.renderMultiDraw=o}function I_(r,t,e,n){let i;function s(){if(i!==void 0)return i;if(t.has("EXT_texture_filter_anisotropic")===!0){const v=t.get("EXT_texture_filter_anisotropic");i=r.getParameter(v.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function a(v){return!(v!==Un&&n.convert(v)!==r.getParameter(r.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(v){const T=v===Qn&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(v!==vn&&v!==En&&!T&&n.convert(v)!==r.getParameter(r.IMPLEMENTATION_COLOR_READ_TYPE))}function l(v){if(v==="highp"){if(r.getShaderPrecisionFormat(r.VERTEX_SHADER,r.HIGH_FLOAT).precision>0&&r.getShaderPrecisionFormat(r.FRAGMENT_SHADER,r.HIGH_FLOAT).precision>0)return"highp";v="mediump"}return v==="mediump"&&r.getShaderPrecisionFormat(r.VERTEX_SHADER,r.MEDIUM_FLOAT).precision>0&&r.getShaderPrecisionFormat(r.FRAGMENT_SHADER,r.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp";const h=l(c);h!==c&&(Dt("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);const u=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),d=e.logarithmicDepthBuffer===!0&&u===!1;e.reversedDepthBuffer===!0&&u===!1&&Dt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&u===!0&&Dt("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");const f=r.getParameter(r.MAX_TEXTURE_IMAGE_UNITS),p=r.getParameter(r.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=r.getParameter(r.MAX_TEXTURE_SIZE),g=r.getParameter(r.MAX_CUBE_MAP_TEXTURE_SIZE),m=r.getParameter(r.MAX_VERTEX_ATTRIBS),M=r.getParameter(r.MAX_VERTEX_UNIFORM_VECTORS),S=r.getParameter(r.MAX_VARYING_VECTORS),y=r.getParameter(r.MAX_FRAGMENT_UNIFORM_VECTORS),E=r.getParameter(r.MAX_SAMPLES),A=r.getParameter(r.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:d,reversedDepthBuffer:u,maxTextures:f,maxVertexTextures:p,maxTextureSize:_,maxCubemapSize:g,maxAttributes:m,maxVertexUniforms:M,maxVaryings:S,maxFragmentUniforms:y,maxSamples:E,samples:A}}function N_(r){const t=this;let e=null,n=0,i=!1,s=!1;const a=new Ai,o=new qt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){const f=u.length!==0||d||n!==0||i;return i=d,n=u.length,f},this.beginShadows=function(){s=!0,h(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(u,d){e=h(u,d,0)},this.setState=function(u,d,f){const p=u.clippingPlanes,_=u.clipIntersection,g=u.clipShadows,m=r.get(u);if(!i||p===null||p.length===0||s&&!g)s?h(null):c();else{const M=s?0:n,S=M*4;let y=m.clippingState||null;l.value=y,y=h(p,d,S,f);for(let E=0;E!==S;++E)y[E]=e[E];m.clippingState=y,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=M}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(u,d,f,p){const _=u!==null?u.length:0;let g=null;if(_!==0){if(g=l.value,p!==!0||g===null){const m=f+_*4,M=d.matrixWorldInverse;o.getNormalMatrix(M),(g===null||g.length<m)&&(g=new Float32Array(m));for(let S=0,y=f;S!==_;++S,y+=4)a.copy(u[S]).applyMatrix4(M,o),a.normal.toArray(g,y),g[y+3]=a.constant}l.value=g,l.needsUpdate=!0}return t.numPlanes=_,t.numIntersection=0,g}}class vc extends Jn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;const n={width:t,height:t,depth:1},i=[n,n,n,n,n,n];this.texture=new rd(i),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new ue(5,5,5),s=new Yi({name:"CubemapFromEquirect",uniforms:Is(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:gn,blending:ys});s.uniforms.tEquirect.value=e;const a=new St(i,s),o=e.minFilter;return e.minFilter===Kn&&(e.minFilter=tn),new Ul(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,n=!0,i=!0){const s=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,n,i);t.setRenderTarget(s)}}const Gh=256,D_=3,U_=20,Cd=256,Ld=16,F_=3,O_=new C,k_=new Lt;class Ua{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new Ul(1,10,null),this._boxMesh=new St(new ue(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,n=.1,i=100,s={}){const{size:a=256,position:o=O_}=s,l=this._renderer;this._setSize(a);const c=this._allocateTarget(),h=this._getSourceTarget(!0);e>0&&(h.texture.mipmapsAutoUpdate=!1);const u=l.autoClear,d=l.autoClearColor,f=l.autoClearDepth,p=l.autoClearStencil,_=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,_===null&&(t.background=l.getClearColor(k_));const g=new Ul(n,i,h);return g.position.copy(o),g.update(l,t),l.autoClear=u,l.autoClearColor=d,l.autoClearDepth=f,l.autoClearStencil=p,t.background=_,e>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,e)),this._applyPMREM(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Xh(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Wh(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(Gh,Ku(t))}_fromTexture(t,e){t.mapping===As||t.mapping===pr?this._setSize(t.image.length===0?Gh:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);const n=e||this._allocateTarget();return this._textureToCubemap(t),this._applyPMREM(n),n}_allocateTarget(){const t=this._cubeSize,e=Vh(t,!1,!1),n=Math.log2(t)-D_;for(let i=0;i<=n;i++)e.texture.mipmaps.push({width:t>>i,height:t>>i});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){const e=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==e||t&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=Vh(e,!0,t)),this._sourceTarget}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(t,e,n){const i=this._boxMesh,s=this._cubeCamera;i.material=n,s.renderTarget=t,s.activeMipmapLevel=e;const a=t.width>>e;t.viewport.set(0,0,a,a),s.update(this._renderer,i),t.viewport.set(0,0,t.width,t.height)}_textureToCubemap(t){let e;t.mapping===As||t.mapping===pr?(this._cubemapMaterial===null&&(this._cubemapMaterial=Xh()),e=this._cubemapMaterial,e.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Wh()),e=this._equirectMaterial),e.uniforms.envMap.value=t,this._renderCube(this._getSourceTarget(),0,e)}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=B_(),this._integrationMaterial=z_());const e=this._cubeSize,n=t.texture.mipmaps.length-1,i=this._ggxMaterial.uniforms;i.envMap.value=this._sourceTarget.texture;const s=this._integrationMaterial.uniforms;s.envMap.value=this._sourceTarget.texture,s.sourceLod.value=Math.log2(e/Ld);for(let a=0;a<=n;a++){const o=Ua.lodToRoughness(a,n);if(a>n-F_)s.roughness.value=o,this._renderCube(t,a,this._integrationMaterial);else{const l=o>0?Math.log2(e)+.5*Math.log2(6/(Cd*Math.pow(o,4)))+.5:0;i.roughness.value=o,i.lodBias.value=l,this._renderCube(t,a,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=H_());const n=this._blurMaterial,i=n.uniforms,s=this._sourceTarget;i.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,i.envMap.value=s.texture,this._renderCube(t,0,n),i.envMap.value=t.texture,this._renderCube(s,0,n)}}function Vh(r,t,e){return new vc(r,{minFilter:Kn,generateMipmaps:t,type:Qn,colorSpace:yn,depthBuffer:e})}function Cr(r,t,e){return new Yi({name:r,uniforms:t,vertexShader:jt.cube_vert,fragmentShader:e,side:gn,blending:ys,depthTest:!1,depthWrite:!1})}function B_(){return Cr("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Cd}u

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
	`)}function z_(){return Cr("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Ld}},`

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
	`)}function H_(){return Cr("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${U_}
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
	`)}function Wh(){return Cr("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Xh(){return Cr("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function G_(r){let t=new WeakMap,e=new WeakMap,n=null;function i(d,f=!1){return d==null?null:f?a(d):s(d)}function s(d){if(d&&d.isTexture){const f=d.mapping;if(f===ja||f===to)if(t.has(d)){const p=t.get(d).texture;return o(p,d.mapping)}else{const p=d.image;if(p&&p.height>0){const _=new vc(p.height);return _.fromEquirectangularTexture(r,d),t.set(d,_),d.addEventListener("dispose",c),o(_.texture,d.mapping)}else return null}}return d}function a(d){if(d&&d.isTexture&&d.isPMREMTexture!==!0){const f=d.mapping,p=f===ja||f===to,_=f===As||f===pr;if(p||_){let g=e.get(d);const m=g!==void 0?g.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==m)return n===null&&(n=new Ua(r)),g=p?n.fromEquirectangular(d,g):n.fromCubemap(d,g),g.texture.pmremVersion=d.pmremVersion,e.set(d,g),g.texture;if(g!==void 0)return g.texture;{const M=d.image;return p&&M&&M.height>0||_&&M&&l(M)?(n===null&&(n=new Ua(r)),g=p?n.fromEquirectangular(d):n.fromCubemap(d),g.texture.pmremVersion=d.pmremVersion,e.set(d,g),d.addEventListener("dispose",h),g.texture):null}}}return d}function o(d,f){return f===ja?d.mapping=As:f===to&&(d.mapping=pr),d}function l(d){let f=0;const p=6;for(let _=0;_<p;_++)d[_]!==void 0&&f++;return f===p}function c(d){const f=d.target;f.removeEventListener("dispose",c);const p=t.get(f);p!==void 0&&(t.delete(f),p.dispose())}function h(d){const f=d.target;f.removeEventListener("dispose",h);const p=e.get(f);p!==void 0&&(e.delete(f),p.dispose())}function u(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:i,dispose:u}}function V_(r){const t={};function e(n){if(t[n]!==void 0)return t[n];const i=r.getExtension(n);return t[n]=i,i}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){const i=e(n);return i===null&&bs("WebGLRenderer: "+n+" extension not supported."),i}}}function W_(r,t,e,n){const i={},s=new WeakMap,a=new FinalizationRegistry(p=>delete i[p]);function o(p){l(p.target)}function l(p){p.index!==null&&t.remove(p.index);for(const g in p.attributes)t.remove(p.attributes[g]);p.removeEventListener("dispose",o),delete i[p.id],a.unregister(p);const _=s.get(p);_&&(t.remove(_),s.delete(p)),n.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,e.memory.geometries--}function c(p,_){return i[_.id]!==void 0||(_.addEventListener("dispose",o),i[_.id]=new WeakRef(_),a.register(_,_.id,_),e.memory.geometries++),_}function h(p){const _=p.attributes;for(const g in _)t.update(_[g],r.ARRAY_BUFFER)}function u(p){const _=p.index,g=p.attributes.position;let m=0;if(g===void 0)return;const M=_!==null?_.array.length:g.array.length/3-1,S=g.count>=65535?ju:Qu,y=new S(Math.ceil(M/3)*6,1),E=y.array;if(_!==null){const v=_.array;m=_.version;for(let T=0,D=0;T<M;T+=3){const L=v[T+0],I=v[T+1],O=v[T+2];E[D++]=L,E[D++]=I,E[D++]=I,E[D++]=O,E[D++]=O,E[D++]=L}}else{m=g.version;for(let v=0,T=0;v<M;v+=3){const D=v+0,L=v+1,I=v+2;E[T++]=D,E[T++]=L,E[T++]=L,E[T++]=I,E[T++]=I,E[T++]=D}}y.version=m;const A=s.get(p);A&&t.remove(A),s.set(p,y)}function d(p){const _=s.get(p);if(_){const g=p.index;g!==null&&_.version<g.version&&u(p)}else u(p);return s.get(p)}function f(){for(const p in i){const _=i[p].deref();_!==void 0&&l(_)}}return{get:c,update:h,getWireframeAttribute:d,dispose:f}}function X_(r,t,e){let n;function i(u){n=u}let s,a;function o(u){s=u.type,a=u.bytesPerElement}function l(u,d){r.drawElements(n,d,s,u*a),e.update(d,n,1)}function c(u,d,f){f!==0&&(r.drawElementsInstanced(n,d,s,u*a,f),e.update(d,n,f))}function h(u,d,f){if(f===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,s,u,0,f);let _=0;for(let g=0;g<f;g++)_+=d[g];e.update(_,n,1)}this.setMode=i,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function q_(r){const t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(s,a,o){switch(e.calls++,a){case r.TRIANGLES:e.triangles+=o*(s/3);break;case r.LINES:e.lines+=o*(s/2);break;case r.LINE_STRIP:e.lines+=o*(s-1);break;case r.LINE_LOOP:e.lines+=o*s;break;case r.POINTS:e.points+=o*s;break;default:Vt("WebGLInfo: Unknown draw mode:",a);break}}function i(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:i,update:n}}function Y_(r,t,e){const n=new WeakMap,i=new Te;function s(a,o,l){const c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=h!==void 0?h.length:0;let d=n.get(o);if(d===void 0||d.count!==u){let L=function(){T.dispose(),n.delete(o),o.removeEventListener("dispose",L)};var f=L;d!==void 0&&d.texture.dispose();const p=o.morphAttributes.position!==void 0,_=o.morphAttributes.normal!==void 0,g=o.morphAttributes.color!==void 0,m=o.morphAttributes.position||[],M=o.morphAttributes.normal||[],S=o.morphAttributes.color||[];let y=0;p===!0&&(y=1),_===!0&&(y=2),g===!0&&(y=3);let E=o.attributes.position.count*y,A=1;E>t.maxTextureSize&&(A=Math.ceil(E/t.maxTextureSize),E=t.maxTextureSize);const v=new Float32Array(E*A*4*u),T=new $u(v,E,A,u);T.type=En,T.needsUpdate=!0;const D=y*4;for(let I=0;I<u;I++){const O=m[I],V=M[I],N=S[I],H=E*A*4*I;for(let Y=0;Y<O.count;Y++){const k=Y*D;p===!0&&(i.fromBufferAttribute(O,Y),v[H+k+0]=i.x,v[H+k+1]=i.y,v[H+k+2]=i.z,v[H+k+3]=0),_===!0&&(i.fromBufferAttribute(V,Y),v[H+k+4]=i.x,v[H+k+5]=i.y,v[H+k+6]=i.z,v[H+k+7]=0),g===!0&&(i.fromBufferAttribute(N,Y),v[H+k+8]=i.x,v[H+k+9]=i.y,v[H+k+10]=i.z,v[H+k+11]=N.itemSize===4?i.w:1)}}d={count:u,texture:T,size:new st(E,A)},n.set(o,d),o.addEventListener("dispose",L)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(r,"morphTexture",a.morphTexture,e);else{let p=0;for(let g=0;g<c.length;g++)p+=c[g];const _=o.morphTargetsRelative?1:1-p;l.getUniforms().setValue(r,"morphTargetBaseInfluence",_),l.getUniforms().setValue(r,"morphTargetInfluences",c)}l.getUniforms().setValue(r,"morphTargetsTexture",d.texture,e),l.getUniforms().setValue(r,"morphTargetsTextureSize",d.size)}return{update:s}}function K_(r,t,e,n,i){let s=new WeakMap;function a(c){const h=i.render.frame,u=c.geometry,d=t.get(c,u);if(s.get(d)!==h&&(t.update(d),s.set(d,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),s.get(c)!==h&&(e.update(c.instanceMatrix,r.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,r.ARRAY_BUFFER),s.set(c,h))),c.isSkinnedMesh){const f=c.skeleton;s.get(f)!==h&&(f.update(),s.set(f,h))}return d}function o(){s=new WeakMap}function l(c){const h=c.target;h.removeEventListener("dispose",l),n.releaseStatesOfObject(h),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:a,dispose:o}}const $_={[Tu]:"LINEAR_TONE_MAPPING",[Eu]:"REINHARD_TONE_MAPPING",[Au]:"CINEON_TONE_MAPPING",[Gl]:"ACES_FILMIC_TONE_MAPPING",[Cu]:"AGX_TONE_MAPPING",[Lu]:"NEUTRAL_TONE_MAPPING",[Ru]:"CUSTOM_TONE_MAPPING"};function J_(r,t,e,n,i,s){const a=new Jn(t,e,{type:r,depthBuffer:i,stencilBuffer:s,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1});let o=null,l=null,c=null;const h=new Oe;h.setAttribute("position",new he([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new he([0,2,0,0,2,0],2));const u=new o0({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),d=new St(h,u),f=new gc(-1,1,1,-1,0,1);let p=null,_=null,g=!1,m,M=null,S=[],y=!1;this.setSize=function(E,A){a.setSize(E,A),o!==null&&o.setSize(E,A),l!==null&&l.setSize(E,A);for(let v=0;v<S.length;v++){const T=S[v];T.setSize&&T.setSize(E,A)}},this.setEffects=function(E){S=E,y=S.length>0&&S[0].isRenderPass===!0;const A=a.width,v=a.height;S.length>0&&o===null&&(o=new Jn(A,v,{type:Qn,depthBuffer:!1,stencilBuffer:!1}),l=new Jn(A,v,{type:Qn,depthBuffer:!1,stencilBuffer:!1}));const T=i===!0&&S.some(D=>D.needsDepthTexture===!0);T!==(a.depthTexture!==null)&&(T===!0&&c===null&&(c=new Ls(A,v),s===!0&&(c.format=Ci,c.type=Rs)),a.dispose(),a.depthTexture=T?c:null,a.resolveDepthBuffer=T,a.storeMultisampledDepthBuffer=T);for(let D=0;D<S.length;D++){const L=S[D];L.setSize&&L.setSize(A,v),T&&L.needsDepthTexture===!0&&L.setDepthTexture&&L.setDepthTexture(c)}},this.begin=function(E,A){if(g||E.toneMapping===pi&&S.length===0)return!1;if(M=A,A!==null){const v=A.width,T=A.height;(a.width!==v||a.height!==T)&&this.setSize(v,T)}return y===!1&&E.setRenderTarget(a),m=E.toneMapping,E.toneMapping=pi,!0},this.hasRenderPass=function(){return y},this.end=function(E,A){E.toneMapping=m,g=!0;let v=a,T=o;for(let D=0;D<S.length;D++){const L=S[D];L.enabled!==!1&&(L.render(E,T,v,A),L.needsSwap!==!1&&(v=T,T=T===o?l:o))}if(p!==E.outputColorSpace||_!==E.toneMapping){p=E.outputColorSpace,_=E.toneMapping,u.defines={},ae.getTransfer(p)===be&&(u.defines.SRGB_TRANSFER="");const D=$_[_];D&&(u.defines[D]=""),u.needsUpdate=!0}u.uniforms.tDiffuse.value=v.texture,E.setRenderTarget(M),E.render(d,f),M=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),h.dispose(),u.dispose()}}const Pd=new qe,Id=new Ls(1,1),Nd=new ad(1),Dd=new $u,Ud=new ip,Fd=new rd,qh=[],Yh=[],Kh=new Float32Array(16),$h=new Float32Array(9),Jh=new Float32Array(4);function Os(r,t,e){const n=r[0];if(n<=0||n>0)return r;const i=t*e;let s=qh[i];if(s===void 0&&(s=new Float32Array(i),qh[i]=s),t!==0){n.toArray(s,0);for(let a=1,o=0;a!==t;++a)o+=e,r[a].toArray(s,o)}return s}function Ye(r,t){if(r.length!==t.length)return!1;for(let e=0,n=r.length;e<n;e++)if(r[e]!==t[e])return!1;return!0}function Ke(r,t){for(let e=0,n=t.length;e<n;e++)r[e]=t[e]}function qa(r,t){let e=Yh[t];e===void 0&&(e=new Int32Array(t),Yh[t]=e);for(let n=0;n!==t;++n)e[n]=r.allocateTextureUnit();return e}function Z_(r,t){const e=this.cache;e[0]!==t&&(r.uniform1f(this.addr,t),e[0]=t)}function Q_(r,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(r.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ye(e,t))return;r.uniform2fv(this.addr,t),Ke(e,t)}}function j_(r,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(r.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(r.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Ye(e,t))return;r.uniform3fv(this.addr,t),Ke(e,t)}}function tx(r,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(r.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ye(e,t))return;r.uniform4fv(this.addr,t),Ke(e,t)}}function ex(r,t){const e=this.cache,n=t.elements;if(n===void 0){if(Ye(e,t))return;r.uniformMatrix2fv(this.addr,!1,t),Ke(e,t)}else{if(Ye(e,n))return;Jh.set(n),r.uniformMatrix2fv(this.addr,!1,Jh),Ke(e,n)}}function nx(r,t){const e=this.cache,n=t.elements;if(n===void 0){if(Ye(e,t))return;r.uniformMatrix3fv(this.addr,!1,t),Ke(e,t)}else{if(Ye(e,n))return;$h.set(n),r.uniformMatrix3fv(this.addr,!1,$h),Ke(e,n)}}function ix(r,t){const e=this.cache,n=t.elements;if(n===void 0){if(Ye(e,t))return;r.uniformMatrix4fv(this.addr,!1,t),Ke(e,t)}else{if(Ye(e,n))return;Kh.set(n),r.uniformMatrix4fv(this.addr,!1,Kh),Ke(e,n)}}function sx(r,t){const e=this.cache;e[0]!==t&&(r.uniform1i(this.addr,t),e[0]=t)}function rx(r,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(r.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ye(e,t))return;r.uniform2iv(this.addr,t),Ke(e,t)}}function ax(r,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(r.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ye(e,t))return;r.uniform3iv(this.addr,t),Ke(e,t)}}function ox(r,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(r.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ye(e,t))return;r.uniform4iv(this.addr,t),Ke(e,t)}}function lx(r,t){const e=this.cache;e[0]!==t&&(r.uniform1ui(this.addr,t),e[0]=t)}function cx(r,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(r.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ye(e,t))return;r.uniform2uiv(this.addr,t),Ke(e,t)}}function hx(r,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(r.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ye(e,t))return;r.uniform3uiv(this.addr,t),Ke(e,t)}}function ux(r,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(r.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ye(e,t))return;r.uniform4uiv(this.addr,t),Ke(e,t)}}function Ya(r){return r.version===0&&(r.compareFunction=Wu,r.needsUpdate=!0),r}function dx(r,t,e){const n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i);let s;this.type===r.SAMPLER_2D_SHADOW?s=Ya(Id):s=Pd,e.setTexture2D(t||s,i)}function fx(r,t,e){const n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i),e.setTexture3D(t||Ud,i)}function px(r,t,e){const n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i);let s;this.type===r.SAMPLER_CUBE_SHADOW?s=Ya(Nd):s=Fd,e.setTextureCube(t||s,i)}function mx(r,t,e){const n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i),e.setTexture2DArray(t||Dd,i)}function gx(r){switch(r){case 5126:return Z_;case 35664:return Q_;case 35665:return j_;case 35666:return tx;case 35674:return ex;case 35675:return nx;case 35676:return ix;case 5124:case 35670:return sx;case 35667:case 35671:return rx;case 35668:case 35672:return ax;case 35669:case 35673:return ox;case 5125:return lx;case 36294:return cx;case 36295:return hx;case 36296:return ux;case 35678:case 36198:case 36298:case 36306:case 35682:return dx;case 35679:case 36299:case 36307:return fx;case 35680:case 36300:case 36308:case 36293:return px;case 36289:case 36303:case 36311:case 36292:return mx}}function _x(r,t){r.uniform1fv(this.addr,t)}function xx(r,t){const e=Os(t,this.size,2);r.uniform2fv(this.addr,e)}function vx(r,t){const e=Os(t,this.size,3);r.uniform3fv(this.addr,e)}function Mx(r,t){const e=Os(t,this.size,4);r.uniform4fv(this.addr,e)}function yx(r,t){const e=Os(t,this.size,4);r.uniformMatrix2fv(this.addr,!1,e)}function Sx(r,t){const e=Os(t,this.size,9);r.uniformMatrix3fv(this.addr,!1,e)}function bx(r,t){const e=Os(t,this.size,16);r.uniformMatrix4fv(this.addr,!1,e)}function wx(r,t){r.uniform1iv(this.addr,t)}function Tx(r,t){r.uniform2iv(this.addr,t)}function Ex(r,t){r.uniform3iv(this.addr,t)}function Ax(r,t){r.uniform4iv(this.addr,t)}function Rx(r,t){r.uniform1uiv(this.addr,t)}function Cx(r,t){r.uniform2uiv(this.addr,t)}function Lx(r,t){r.uniform3uiv(this.addr,t)}function Px(r,t){r.uniform4uiv(this.addr,t)}function Ix(r,t,e){const n=this.cache,i=t.length,s=qa(e,i);Ye(n,s)||(r.uniform1iv(this.addr,s),Ke(n,s));let a;this.type===r.SAMPLER_2D_SHADOW?a=Ya(Id):a=Pd;for(let o=0;o!==i;++o)e.setTexture2D(t[o]||a,s[o])}function Nx(r,t,e){const n=this.cache,i=t.length,s=qa(e,i);Ye(n,s)||(r.uniform1iv(this.addr,s),Ke(n,s));for(let a=0;a!==i;++a)e.setTexture3D(t[a]||Ud,s[a])}function Dx(r,t,e){const n=this.cache,i=t.length,s=qa(e,i);Ye(n,s)||(r.uniform1iv(this.addr,s),Ke(n,s));let a;this.type===r.SAMPLER_CUBE_SHADOW?a=Ya(Nd):a=Fd;for(let o=0;o!==i;++o)e.setTextureCube(t[o]||a,s[o])}function Ux(r,t,e){const n=this.cache,i=t.length,s=qa(e,i);Ye(n,s)||(r.uniform1iv(this.addr,s),Ke(n,s));for(let a=0;a!==i;++a)e.setTexture2DArray(t[a]||Dd,s[a])}function Fx(r){switch(r){case 5126:return _x;case 35664:return xx;case 35665:return vx;case 35666:return Mx;case 35674:return yx;case 35675:return Sx;case 35676:return bx;case 5124:case 35670:return wx;case 35667:case 35671:return Tx;case 35668:case 35672:return Ex;case 35669:case 35673:return Ax;case 5125:return Rx;case 36294:return Cx;case 36295:return Lx;case 36296:return Px;case 35678:case 36198:case 36298:case 36306:case 35682:return Ix;case 35679:case 36299:case 36307:return Nx;case 35680:case 36300:case 36308:case 36293:return Dx;case 36289:case 36303:case 36311:case 36292:return Ux}}class Ox{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=gx(e.type)}}class kx{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Fx(e.type)}}class Bx{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){const i=this.seq;for(let s=0,a=i.length;s!==a;++s){const o=i[s];o.setValue(t,e[o.id],n)}}}const No=/(\w+)(\])?(\[|\.)?/g;function Zh(r,t){r.seq.push(t),r.map[t.id]=t}function zx(r,t,e){const n=r.name,i=n.length;for(No.lastIndex=0;;){const s=No.exec(n),a=No.lastIndex;let o=s[1];const l=s[2]==="]",c=s[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===i){Zh(e,c===void 0?new Ox(o,r,t):new kx(o,r,t));break}else{let u=e.map[o];u===void 0&&(u=new Bx(o),Zh(e,u)),e=u}}}class ya{constructor(t,e){this.seq=[],this.map={};const n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){const o=t.getActiveUniform(e,a),l=t.getUniformLocation(e,o.name);zx(o,l,this)}const i=[],s=[];for(const a of this.seq)a.type===t.SAMPLER_2D_SHADOW||a.type===t.SAMPLER_CUBE_SHADOW||a.type===t.SAMPLER_2D_ARRAY_SHADOW?i.push(a):s.push(a);i.length>0&&(this.seq=i.concat(s))}setValue(t,e,n,i){const s=this.map[e];s!==void 0&&s.setValue(t,n,i)}setOptional(t,e,n){const i=e[n];i!==void 0&&this.setValue(t,n,i)}static upload(t,e,n,i){for(let s=0,a=e.length;s!==a;++s){const o=e[s],l=n[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,i)}}static seqWithValue(t,e){const n=[];for(let i=0,s=t.length;i!==s;++i){const a=t[i];a.id in e&&n.push(a)}return n}}function Qh(r,t,e){const n=r.createShader(t);return r.shaderSource(n,e),r.compileShader(n),n}const Hx=37297;let Gx=0;function Vx(r,t){const e=r.split(`
`),n=[],i=Math.max(t-6,0),s=Math.min(t+6,e.length);for(let a=i;a<s;a++){const o=a+1;n.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return n.join(`
`)}const jh=new qt;function Wx(r){ae._getMatrix(jh,ae.workingColorSpace,r);const t=`mat3( ${jh.elements.map(e=>e.toFixed(4))} )`;switch(ae.getTransfer(r)){case Ea:return[t,"LinearTransferOETF"];case be:return[t,"sRGBTransferOETF"];default:return Dt("WebGLProgram: Unsupported color space: ",r),[t,"LinearTransferOETF"]}}function tu(r,t,e){const n=r.getShaderParameter(t,r.COMPILE_STATUS),s=(r.getShaderInfoLog(t)||"").trim();if(n&&s==="")return"";const a=/ERROR: 0:(\d+)/.exec(s);if(a){const o=parseInt(a[1]);return e.toUpperCase()+`

`+s+`

`+Vx(r.getShaderSource(t),o)}else return s}function Xx(r,t){const e=Wx(t);return[`vec4 ${r}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}const qx={[Tu]:"Linear",[Eu]:"Reinhard",[Au]:"Cineon",[Gl]:"ACESFilmic",[Cu]:"AgX",[Lu]:"Neutral",[Ru]:"Custom"};function Yx(r,t){const e=qx[t];return e===void 0?(Dt("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+r+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+r+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}const ha=new C;function Kx(){ae.getLuminanceCoefficients(ha);const r=ha.x.toFixed(4),t=ha.y.toFixed(4),e=ha.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${r}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function $x(r){return[r.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",r.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(or).join(`
`)}function Jx(r){const t=[];for(const e in r){const n=r[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function Zx(r,t){const e={},n=r.getProgramParameter(t,r.ACTIVE_ATTRIBUTES);for(let i=0;i<n;i++){const s=r.getActiveAttrib(t,i),a=s.name;let o=1;s.type===r.FLOAT_MAT2&&(o=2),s.type===r.FLOAT_MAT3&&(o=3),s.type===r.FLOAT_MAT4&&(o=4),e[a]={type:s.type,location:r.getAttribLocation(t,a),locationSize:o}}return e}function or(r){return r!==""}function eu(r,t){const e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return r.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function nu(r,t){return r.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const Qx=/^[ \t]*#include +<([\w\d./]+)>/gm;function Fl(r){return r.replace(Qx,jx)}function jx(r,t){const e=jt[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return Fl(e)}const tv=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function iu(r){return r.replace(tv,ev)}function ev(r,t,e,n){let i="";for(let s=parseInt(t);s<parseInt(e);s++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return i}function su(r){let t=`precision ${r.precision} float;
	precision ${r.precision} int;
	precision ${r.precision} sampler2D;
	precision ${r.precision} samplerCube;
	precision ${r.precision} sampler3D;
	precision ${r.precision} sampler2DArray;
	precision ${r.precision} sampler2DShadow;
	precision ${r.precision} samplerCubeShadow;
	precision ${r.precision} sampler2DArrayShadow;
	precision ${r.precision} isampler2D;
	precision ${r.precision} isampler3D;
	precision ${r.precision} isamplerCube;
	precision ${r.precision} isampler2DArray;
	precision ${r.precision} usampler2D;
	precision ${r.precision} usampler3D;
	precision ${r.precision} usamplerCube;
	precision ${r.precision} usampler2DArray;
	`;return r.precision==="highp"?t+=`
#define HIGH_PRECISION`:r.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:r.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}const nv={[ma]:"SHADOWMAP_TYPE_PCF",[sr]:"SHADOWMAP_TYPE_VSM"};function iv(r){return nv[r.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}const sv={[pr]:"ENVMAP_MODE_REFRACTION"};function rv(r){return r.envMap===!1?"ENVMAP_MODE_REFLECTION":sv[r.envMapMode]||"ENVMAP_MODE_REFLECTION"}const av={[Ha]:"ENVMAP_BLENDING_MULTIPLY",[vf]:"ENVMAP_BLENDING_MIX",[Mf]:"ENVMAP_BLENDING_ADD"};function ov(r){return r.envMap===!1?"ENVMAP_BLENDING_NONE":av[r.combine]||"ENVMAP_BLENDING_NONE"}function lv(r,t,e,n){const i=r.getContext(),s=e.defines;let a=e.vertexShader,o=e.fragmentShader;const l=iv(e),c=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=rv(e),u=ov(e),d=$x(e),f=Jx(s),p=i.createProgram();let _,g,m=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(_=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f].filter(or).join(`
`),_.length>0&&(_+=`
`),g=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f].filter(or).join(`
`),g.length>0&&(g+=`
`)):(_=[su(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(or).join(`
`),g=[su(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==pi?"#define TONE_MAPPING":"",e.toneMapping!==pi?jt.tonemapping_pars_fragment:"",e.toneMapping!==pi?Yx("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",jt.colorspace_pars_fragment,Xx("linearToOutputTexel",e.outputColorSpace),Kx(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(or).join(`
`)),a=Fl(a),a=eu(a,e),a=nu(a,e),o=Fl(o),o=eu(o,e),o=nu(o,e),a=iu(a),o=iu(o),e.isRawShaderMaterial!==!0&&(m=`#version 300 es
`,_=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+_,g=["#define varying in",e.glslVersion===Xc?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Xc?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+g);const M=m+_+a,S=m+g+o,y=Qh(i,i.VERTEX_SHADER,M),E=Qh(i,i.FRAGMENT_SHADER,S);i.attachShader(p,y),i.attachShader(p,E),e.index0AttributeName!==void 0?i.bindAttribLocation(p,0,e.index0AttributeName):e.hasPositionAttribute===!0&&i.bindAttribLocation(p,0,"position"),i.linkProgram(p);function A(L){if(r.debug.checkShaderErrors){const I=i.getProgramInfoLog(p)||"",O=i.getShaderInfoLog(y)||"",V=i.getShaderInfoLog(E)||"",N=I.trim(),H=O.trim(),Y=V.trim();let k=!0,nt=!0;if(i.getProgramParameter(p,i.LINK_STATUS)===!1)if(k=!1,typeof r.debug.onShaderError=="function")r.debug.onShaderError(i,p,y,E);else{const X=tu(i,y,"vertex"),j=tu(i,E,"fragment");Vt("WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(p,i.VALIDATE_STATUS)+`

Material Name: `+L.name+`
Material Type: `+L.type+`

Program Info Log: `+N+`
`+X+`
`+j)}else N!==""?Dt("WebGLProgram: Program Info Log:",N):(H===""||Y==="")&&(nt=!1);nt&&(L.diagnostics={runnable:k,programLog:N,vertexShader:{log:H,prefix:_},fragmentShader:{log:Y,prefix:g}})}i.deleteShader(y),i.deleteShader(E),v=new ya(i,p),T=Zx(i,p)}let v;this.getUniforms=function(){return v===void 0&&A(this),v};let T;this.getAttributes=function(){return T===void 0&&A(this),T};let D=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return D===!1&&(D=i.getProgramParameter(p,Hx)),D},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(p),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=Gx++,this.cacheKey=t,this.usedTimes=1,this.program=p,this.vertexShader=y,this.fragmentShader=E,this}let cv=0;class hv{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){const i=this._getShaderCacheForMaterial(t);return i.has(e)===!1&&(i.add(e),e.usedTimes++),i.has(n)===!1&&(i.add(n),n.usedTimes++),this}remove(t){const e=this.materialCache.get(t);for(const n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const e=this.materialCache;let n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){const e=this.shaderCache;let n=e.get(t);return n===void 0&&(n=new uv(t),e.set(t,n)),n}}class uv{constructor(t){this.id=cv++,this.code=t,this.usedTimes=0}}function dv(r){return r===Xi||r===ba||r===wa}function fv(r,t,e,n,i,s){const a=new Ju,o=new hv,l=new Set,c=[],h=new Map,u=n.logarithmicDepthBuffer,d={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function f(v){return l.add(v),v===0?"uv":`uv${v}`}function p(v,T,D,L,I,O){const V=L.fog,N=I.geometry,H=v.isMeshStandardMaterial||v.isMeshLambertMaterial||v.isMeshPhongMaterial?L.environment:null,Y=v.isMeshStandardMaterial||v.isMeshLambertMaterial&&!v.envMap||v.isMeshPhongMaterial&&!v.envMap,k=t.get(v.envMap||H,Y),nt=d[v.type];let X=n.precision;v.precision!==null&&(X=n.getMaxPrecision(v.precision),X!==v.precision&&Dt("WebGLProgram.getParameters:",v.precision,"not supported, using",X,"instead."));const j=N.morphAttributes.position||N.morphAttributes.normal||N.morphAttributes.color,et=j!==void 0?j.length:0;let At=0;N.morphAttributes.position!==void 0&&(At=1),N.morphAttributes.normal!==void 0&&(At=2),N.morphAttributes.color!==void 0&&(At=3);let Ht,K,Mt,Rt;if(nt){const bt=qn[nt];Ht=bt.vertexShader,K=bt.fragmentShader}else{Ht=v.vertexShader,K=v.fragmentShader;const bt=o.getVertexShaderStage(v),Se=o.getFragmentShaderStage(v);o.update(v,bt,Se),Mt=bt.id,Rt=Se.id}const kt=r.getRenderTarget(),yt=r.state.buffers.depth.getReversed(),Bt=I.isInstancedMesh===!0,Le=I.isBatchedMesh===!0,Gt=!!v.map,ee=!!v.matcap,se=!!k,tt=se&&k.isPMREMTexture===!0,ut=!!v.aoMap,lt=!!v.lightMap,Et=!!v.bumpMap&&v.wireframe===!1,vt=!!v.normalMap,$t=!!v.displacementMap,Ut=!!v.emissiveMap,re=!!v.metalnessMap,oe=!!v.roughnessMap,me=v.anisotropy>0,F=v.clearcoat>0,He=v.diffuseRoughness>0,ie=v.dispersion>0,Ee=v.retroreflectivity>0,gt=v.iridescence>0,ke=v.sheen>0,zt=v.transmission>0,Wt=me&&!!v.anisotropyMap,R=F&&!!v.clearcoatMap,b=F&&!!v.clearcoatNormalMap,z=F&&!!v.clearcoatRoughnessMap,it=He&&!!v.diffuseRoughnessMap,Q=gt&&!!v.iridescenceMap,ct=gt&&!!v.iridescenceThicknessMap,_t=ke&&!!v.sheenColorMap,$=ke&&!!v.sheenRoughnessMap,J=!!v.specularMap,dt=!!v.specularColorMap,P=!!v.specularIntensityMap,Z=zt&&!!v.transmissionMap,q=zt&&!!v.thicknessMap,ft=!!v.gradientMap,ot=!!v.alphaMap,ht=v.alphaTest>0,Ft=!!v.alphaHash,Qt=!!v.extensions;let rt=pi;v.toneMapped&&(kt===null||kt.isXRRenderTarget===!0)&&(rt=r.toneMapping);const Ot=tt?k.isCompressedCubeTexture?k.image[0].mipmaps:k.mipmaps:null,Jt={shaderID:nt,shaderType:v.type,shaderName:v.name,vertexShader:Ht,fragmentShader:K,defines:v.defines,customVertexShaderID:Mt,customFragmentShaderID:Rt,isRawShaderMaterial:v.isRawShaderMaterial===!0,glslVersion:v.glslVersion,precision:X,batching:Le,batchingColor:Le&&I._colorsTexture!==null,instancing:Bt,instancingColor:Bt&&I.instanceColor!==null,instancingMorph:Bt&&I.morphTexture!==null,outputColorSpace:kt===null?r.outputColorSpace:kt.isXRRenderTarget===!0?kt.texture.colorSpace:ae.workingColorSpace,alphaToCoverage:!!v.alphaToCoverage,map:Gt,matcap:ee,envMap:se,envMapMode:se&&k.mapping,envMapPMREM:tt,envMapMaxLod:tt?Ot.length-1:null,envMapSize:tt?Ot[0].width:null,aoMap:ut,lightMap:lt,bumpMap:Et,normalMap:vt,displacementMap:$t,emissiveMap:Ut,normalMapObjectSpace:vt&&v.normalMapType===Tf,normalMapTangentSpace:vt&&v.normalMapType===xr,packedNormalMap:vt&&v.normalMapType===xr&&dv(v.normalMap.format),metalnessMap:re,roughnessMap:oe,anisotropy:me,anisotropyMap:Wt,clearcoat:F,clearcoatMap:R,clearcoatNormalMap:b,clearcoatRoughnessMap:z,diffuseRoughness:He,diffuseRoughnessMap:it,dispersion:ie,retroreflection:Ee,iridescence:gt,iridescenceMap:Q,iridescenceThicknessMap:ct,sheen:ke,sheenColorMap:_t,sheenRoughnessMap:$,specularMap:J,specularColorMap:dt,specularIntensityMap:P,transmission:zt,transmissionMap:Z,thicknessMap:q,gradientMap:ft,opaque:v.transparent===!1&&v.blending===Ss&&v.alphaToCoverage===!1,alphaMap:ot,alphaTest:ht,alphaHash:Ft,combine:v.combine,mapUv:Gt&&f(v.map.channel),aoMapUv:ut&&f(v.aoMap.channel),lightMapUv:lt&&f(v.lightMap.channel),bumpMapUv:Et&&f(v.bumpMap.channel),normalMapUv:vt&&f(v.normalMap.channel),displacementMapUv:$t&&f(v.displacementMap.channel),emissiveMapUv:Ut&&f(v.emissiveMap.channel),metalnessMapUv:re&&f(v.metalnessMap.channel),roughnessMapUv:oe&&f(v.roughnessMap.channel),anisotropyMapUv:Wt&&f(v.anisotropyMap.channel),clearcoatMapUv:R&&f(v.clearcoatMap.channel),clearcoatNormalMapUv:b&&f(v.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:z&&f(v.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:it&&f(v.diffuseRoughnessMap.channel),iridescenceMapUv:Q&&f(v.iridescenceMap.channel),iridescenceThicknessMapUv:ct&&f(v.iridescenceThicknessMap.channel),sheenColorMapUv:_t&&f(v.sheenColorMap.channel),sheenRoughnessMapUv:$&&f(v.sheenRoughnessMap.channel),specularMapUv:J&&f(v.specularMap.channel),specularColorMapUv:dt&&f(v.specularColorMap.channel),specularIntensityMapUv:P&&f(v.specularIntensityMap.channel),transmissionMapUv:Z&&f(v.transmissionMap.channel),thicknessMapUv:q&&f(v.thicknessMap.channel),alphaMapUv:ot&&f(v.alphaMap.channel),vertexTangents:!!N.attributes.tangent&&(vt||me),vertexNormals:!!N.attributes.normal,vertexColors:v.vertexColors,vertexAlphas:v.vertexColors===!0&&!!N.attributes.color&&N.attributes.color.itemSize===4,pointsUvs:I.isPoints===!0&&!!N.attributes.uv&&(Gt||ot),fog:!!V,useFog:v.fog===!0,fogExp2:!!V&&V.isFogExp2,flatShading:v.wireframe===!1&&(v.flatShading===!0||N.attributes.normal===void 0&&vt===!1&&(v.isMeshLambertMaterial||v.isMeshPhongMaterial||v.isMeshStandardMaterial||v.isMeshPhysicalMaterial)),sizeAttenuation:v.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:yt,skinning:I.isSkinnedMesh===!0,hasPositionAttribute:N.attributes.position!==void 0,morphTargets:N.morphAttributes.position!==void 0,morphNormals:N.morphAttributes.normal!==void 0,morphColors:N.morphAttributes.color!==void 0,morphTargetsCount:et,morphTextureStride:At,numSunLights:T.sun.length,numDirLights:T.directional.length,numPointLights:T.point.length,numSpotLights:T.spot.length,numSpotLightMaps:T.spotLightMap.length,numRectAreaLights:T.rectArea.length,numHemiLights:T.hemi.length,numSunLightShadows:T.sunShadowMap.length,numDirLightShadows:T.directionalShadowMap.length,numPointLightShadows:T.pointShadowMap.length,numSpotLightShadows:T.spotShadowMap.length,numSpotLightShadowsWithMaps:T.numSpotLightShadowsWithMaps,numLightProbes:T.numLightProbes,numLightProbeGrids:O.filter(bt=>bt.texture!==null).length,numClippingPlanes:s.numPlanes,numClipIntersection:s.numIntersection,dithering:v.dithering,shadowMapEnabled:r.shadowMap.enabled&&D.length>0,shadowMapType:r.shadowMap.type,toneMapping:rt,decodeVideoTexture:Gt&&v.map.isVideoTexture===!0&&ae.getTransfer(v.map.colorSpace)===be,decodeVideoTextureEmissive:Ut&&v.emissiveMap.isVideoTexture===!0&&ae.getTransfer(v.emissiveMap.colorSpace)===be,premultipliedAlpha:v.premultipliedAlpha,doubleSided:v.side===dn,flipSided:v.side===gn,useDepthPacking:v.depthPacking>=0,depthPacking:v.depthPacking||0,index0AttributeName:v.index0AttributeName,extensionClipCullDistance:Qt&&v.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Qt&&v.extensions.multiDraw===!0||Le)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:v.customProgramCacheKey()};return Jt.vertexUv1s=l.has(1),Jt.vertexUv2s=l.has(2),Jt.vertexUv3s=l.has(3),l.clear(),Jt}function _(v){const T=[];if(v.shaderID?T.push(v.shaderID):(T.push(v.customVertexShaderID),T.push(v.customFragmentShaderID)),v.defines!==void 0)for(const D in v.defines)T.push(D),T.push(v.defines[D]);return v.isRawShaderMaterial===!1&&(g(T,v),m(T,v),T.push(r.outputColorSpace)),T.push(v.customProgramCacheKey),T.join()}function g(v,T){v.push(T.precision),v.push(T.outputColorSpace),v.push(T.envMapMode),v.push(T.envMapPMREM),v.push(T.envMapMaxLod),v.push(T.envMapSize),v.push(T.mapUv),v.push(T.alphaMapUv),v.push(T.lightMapUv),v.push(T.aoMapUv),v.push(T.bumpMapUv),v.push(T.normalMapUv),v.push(T.displacementMapUv),v.push(T.emissiveMapUv),v.push(T.metalnessMapUv),v.push(T.roughnessMapUv),v.push(T.anisotropyMapUv),v.push(T.clearcoatMapUv),v.push(T.clearcoatNormalMapUv),v.push(T.clearcoatRoughnessMapUv),v.push(T.diffuseRoughnessMapUv),v.push(T.iridescenceMapUv),v.push(T.iridescenceThicknessMapUv),v.push(T.sheenColorMapUv),v.push(T.sheenRoughnessMapUv),v.push(T.specularMapUv),v.push(T.specularColorMapUv),v.push(T.specularIntensityMapUv),v.push(T.transmissionMapUv),v.push(T.thicknessMapUv),v.push(T.combine),v.push(T.fogExp2),v.push(T.sizeAttenuation),v.push(T.morphTargetsCount),v.push(T.numSunLights),v.push(T.numDirLights),v.push(T.numPointLights),v.push(T.numSpotLights),v.push(T.numSpotLightMaps),v.push(T.numHemiLights),v.push(T.numRectAreaLights),v.push(T.numSunLightShadows),v.push(T.numDirLightShadows),v.push(T.numPointLightShadows),v.push(T.numSpotLightShadows),v.push(T.numSpotLightShadowsWithMaps),v.push(T.numLightProbes),v.push(T.numLightProbeGrids),v.push(T.shadowMapType),v.push(T.toneMapping),v.push(T.numClippingPlanes),v.push(T.numClipIntersection),v.push(T.depthPacking)}function m(v,T){a.disableAll(),T.instancing&&a.enable(0),T.instancingColor&&a.enable(1),T.instancingMorph&&a.enable(2),T.matcap&&a.enable(3),T.envMap&&a.enable(4),T.normalMapObjectSpace&&a.enable(5),T.normalMapTangentSpace&&a.enable(6),T.clearcoat&&a.enable(7),T.iridescence&&a.enable(8),T.alphaTest&&a.enable(9),T.vertexColors&&a.enable(10),T.vertexAlphas&&a.enable(11),T.vertexUv1s&&a.enable(12),T.vertexUv2s&&a.enable(13),T.vertexUv3s&&a.enable(14),T.vertexTangents&&a.enable(15),T.anisotropy&&a.enable(16),T.alphaHash&&a.enable(17),T.batching&&a.enable(18),T.dispersion&&a.enable(19),T.retroreflection&&a.enable(24),T.diffuseRoughness&&a.enable(25),T.batchingColor&&a.enable(20),T.gradientMap&&a.enable(21),T.packedNormalMap&&a.enable(22),T.vertexNormals&&a.enable(23),v.push(a.mask),a.disableAll(),T.fog&&a.enable(0),T.useFog&&a.enable(1),T.flatShading&&a.enable(2),T.logarithmicDepthBuffer&&a.enable(3),T.reversedDepthBuffer&&a.enable(4),T.skinning&&a.enable(5),T.morphTargets&&a.enable(6),T.morphNormals&&a.enable(7),T.morphColors&&a.enable(8),T.premultipliedAlpha&&a.enable(9),T.shadowMapEnabled&&a.enable(10),T.doubleSided&&a.enable(11),T.flipSided&&a.enable(12),T.useDepthPacking&&a.enable(13),T.dithering&&a.enable(14),T.transmission&&a.enable(15),T.sheen&&a.enable(16),T.opaque&&a.enable(17),T.pointsUvs&&a.enable(18),T.decodeVideoTexture&&a.enable(19),T.decodeVideoTextureEmissive&&a.enable(20),T.alphaToCoverage&&a.enable(21),T.numLightProbeGrids>0&&a.enable(22),T.hasPositionAttribute&&a.enable(23),v.push(a.mask)}function M(v){const T=d[v.type];let D;if(T){const L=qn[T];D=s0.clone(L.uniforms)}else D=v.uniforms;return D}function S(v,T){let D=h.get(T);return D!==void 0?++D.usedTimes:(D=new lv(r,T,v,i),c.push(D),h.set(T,D)),D}function y(v){if(--v.usedTimes===0){const T=c.indexOf(v);c[T]=c[c.length-1],c.pop(),h.delete(v.cacheKey),v.destroy()}}function E(v){o.remove(v)}function A(){o.dispose()}return{getParameters:p,getProgramCacheKey:_,getUniforms:M,acquireProgram:S,releaseProgram:y,releaseShaderCache:E,programs:c,dispose:A}}function pv(){let r=new WeakMap;function t(a){return r.has(a)}function e(a){let o=r.get(a);return o===void 0&&(o={},r.set(a,o)),o}function n(a){r.delete(a)}function i(a,o,l){r.get(a)[o]=l}function s(){r=new WeakMap}return{has:t,get:e,remove:n,update:i,dispose:s}}function mv(r,t){return r.groupOrder!==t.groupOrder?r.groupOrder-t.groupOrder:r.renderOrder!==t.renderOrder?r.renderOrder-t.renderOrder:r.material.id!==t.material.id?r.material.id-t.material.id:r.materialVariant!==t.materialVariant?r.materialVariant-t.materialVariant:r.z!==t.z?r.z-t.z:r.id-t.id}function ru(r,t){return r.groupOrder!==t.groupOrder?r.groupOrder-t.groupOrder:r.renderOrder!==t.renderOrder?r.renderOrder-t.renderOrder:r.z!==t.z?t.z-r.z:r.id-t.id}function au(){const r=[];let t=0;const e=[],n=[],i=[];function s(){t=0,e.length=0,n.length=0,i.length=0}function a(d){let f=0;return d.isInstancedMesh&&(f+=2),d.isSkinnedMesh&&(f+=1),f}function o(d,f,p,_,g,m){let M=r[t];return M===void 0?(M={id:d.id,object:d,geometry:f,material:p,materialVariant:a(d),groupOrder:_,renderOrder:d.renderOrder,z:g,group:m},r[t]=M):(M.id=d.id,M.object=d,M.geometry=f,M.material=p,M.materialVariant=a(d),M.groupOrder=_,M.renderOrder=d.renderOrder,M.z=g,M.group=m),t++,M}function l(d,f,p,_,g,m,M){M.reversedDepth===!0&&(g=-g);const S=o(d,f,p,_,g,m);p.transmission>0?n.push(S):p.transparent===!0?i.push(S):e.push(S)}function c(d,f,p,_,g,m){const M=o(d,f,p,_,g,m);p.transmission>0?n.unshift(M):p.transparent===!0?i.unshift(M):e.unshift(M)}function h(d,f){e.length>1&&e.sort(d||mv),n.length>1&&n.sort(f||ru),i.length>1&&i.sort(f||ru)}function u(){for(let d=t,f=r.length;d<f;d++){const p=r[d];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:e,transmissive:n,transparent:i,init:s,push:l,unshift:c,finish:u,sort:h}}function gv(){let r=new WeakMap;function t(n,i){const s=r.get(n);let a;return s===void 0?(a=new au,r.set(n,[a])):i>=s.length?(a=new au,s.push(a)):a=s[i],a}function e(){r=new WeakMap}return{get:t,dispose:e}}function _v(){const r={};return{get:function(t){if(r[t.id]!==void 0)return r[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new C,color:new Lt};break;case"SpotLight":e={position:new C,direction:new C,color:new Lt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new C,color:new Lt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new C,skyColor:new Lt,groundColor:new Lt};break;case"RectAreaLight":e={color:new Lt,position:new C,halfWidth:new C,halfHeight:new C};break}return r[t.id]=e,e}}}function xv(){const r={};return{get:function(t){if(r[t.id]!==void 0)return r[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new st};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new st};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new st,shadowCameraNear:1,shadowCameraFar:1e3};break}return r[t.id]=e,e}}}let vv=0;function Mv(r,t){return(t.castShadow?2:0)-(r.castShadow?2:0)+(t.map?1:0)-(r.map?1:0)}function yv(r){const t=new _v,e=xv(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new C);const i=new C,s=new Kt,a=new Kt;function o(c){let h=0,u=0,d=0;for(let O=0;O<9;O++)n.probe[O].set(0,0,0);let f=0,p=0,_=0,g=0,m=0,M=0,S=0,y=0,E=0,A=0,v=0,T=0,D=0,L=0;c.sort(Mv);for(let O=0,V=c.length;O<V;O++){const N=c[O],H=N.color,Y=N.intensity,k=N.distance;let nt=null;if(N.shadow&&N.shadow.map&&(N.shadow.map.texture.format===Xi?nt=N.shadow.map.texture:nt=N.shadow.map.depthTexture||N.shadow.map.texture),N.isAmbientLight)h+=H.r*Y,u+=H.g*Y,d+=H.b*Y;else if(N.isLightProbe){for(let X=0;X<9;X++)n.probe[X].addScaledVector(N.sh.coefficients[X],Y);L++}else if(N.isSunLight){const X=t.get(N);if(X.color.copy(N.color).multiplyScalar(N.intensity),N.castShadow){const j=N.shadow,et=e.get(N);et.shadowIntensity=j.intensity,et.shadowBias=j.bias,et.shadowNormalBias=j.normalBias,et.shadowRadius=j.radius,et.shadowMapSize.copy(j.mapSize).multiply(j.getFrameExtents()),n.sunShadow[p]=et,n.sunShadowMap[p]=nt;const At=j.getViewportCount();for(let Ht=0;Ht<At;Ht++)n.sunShadowMatrix[_+Ht]=j.getMatrix(Ht),n.sunShadowCascade[_+Ht]=j._cascadeData[Ht];_+=At,p++}n.sun[f]=X,f++}else if(N.isDirectionalLight){const X=t.get(N);if(X.color.copy(N.color).multiplyScalar(N.intensity),N.castShadow){const j=N.shadow,et=e.get(N);et.shadowIntensity=j.intensity,et.shadowBias=j.bias,et.shadowNormalBias=j.normalBias,et.shadowRadius=j.radius,et.shadowMapSize=j.mapSize,n.directionalShadow[g]=et,n.directionalShadowMap[g]=nt,n.directionalShadowMatrix[g]=N.shadow.matrix,E++}n.directional[g]=X,g++}else if(N.isSpotLight){const X=t.get(N);X.position.setFromMatrixPosition(N.matrixWorld),X.color.copy(H).multiplyScalar(Y),X.distance=k,X.coneCos=Math.cos(N.angle),X.penumbraCos=Math.cos(N.angle*(1-N.penumbra)),X.decay=N.decay,n.spot[M]=X;const j=N.shadow;if(N.map&&(n.spotLightMap[T]=N.map,T++,j.updateMatrices(N),N.castShadow&&D++),n.spotLightMatrix[M]=j.matrix,N.castShadow){const et=e.get(N);et.shadowIntensity=j.intensity,et.shadowBias=j.bias,et.shadowNormalBias=j.normalBias,et.shadowRadius=j.radius,et.shadowMapSize=j.mapSize,n.spotShadow[M]=et,n.spotShadowMap[M]=nt,v++}M++}else if(N.isRectAreaLight){const X=t.get(N);X.color.copy(H).multiplyScalar(Y),X.halfWidth.set(N.width*.5,0,0),X.halfHeight.set(0,N.height*.5,0),n.rectArea[S]=X,S++}else if(N.isPointLight){const X=t.get(N);if(X.color.copy(N.color).multiplyScalar(N.intensity),X.distance=N.distance,X.decay=N.decay,N.castShadow){const j=N.shadow,et=e.get(N);et.shadowIntensity=j.intensity,et.shadowBias=j.bias,et.shadowNormalBias=j.normalBias,et.shadowRadius=j.radius,et.shadowMapSize=j.mapSize,et.shadowCameraNear=j.camera.near,et.shadowCameraFar=j.camera.far,n.pointShadow[m]=et,n.pointShadowMap[m]=nt,n.pointShadowMatrix[m]=N.shadow.matrix,A++}n.point[m]=X,m++}else if(N.isHemisphereLight){const X=t.get(N);X.skyColor.copy(N.color).multiplyScalar(Y),X.groundColor.copy(N.groundColor).multiplyScalar(Y),n.hemi[y]=X,y++}}S>0&&(r.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=wt.LTC_FLOAT_1,n.rectAreaLTC2=wt.LTC_FLOAT_2):(n.rectAreaLTC1=wt.LTC_HALF_1,n.rectAreaLTC2=wt.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=d;const I=n.hash;(I.sunLength!==f||I.directionalLength!==g||I.pointLength!==m||I.spotLength!==M||I.rectAreaLength!==S||I.hemiLength!==y||I.numSunShadows!==p||I.numDirectionalShadows!==E||I.numPointShadows!==A||I.numSpotShadows!==v||I.numSpotMaps!==T||I.numLightProbes!==L)&&(n.sun.length=f,n.directional.length=g,n.spot.length=M,n.rectArea.length=S,n.point.length=m,n.hemi.length=y,n.sunShadow.length=p,n.sunShadowMap.length=p,n.sunShadowMatrix.length=_,n.sunShadowCascade.length=_,n.directionalShadow.length=E,n.directionalShadowMap.length=E,n.directionalShadowMatrix.length=E,n.pointShadow.length=A,n.pointShadowMap.length=A,n.pointShadowMatrix.length=A,n.spotShadow.length=v,n.spotShadowMap.length=v,n.spotLightMatrix.length=v+T-D,n.spotLightMap.length=T,n.numSpotLightShadowsWithMaps=D,n.numLightProbes=L,I.sunLength=f,I.directionalLength=g,I.pointLength=m,I.spotLength=M,I.rectAreaLength=S,I.hemiLength=y,I.numSunShadows=p,I.numDirectionalShadows=E,I.numPointShadows=A,I.numSpotShadows=v,I.numSpotMaps=T,I.numLightProbes=L,n.version=vv++)}function l(c,h){let u=0,d=0,f=0,p=0,_=0,g=0;const m=h.matrixWorldInverse;for(let M=0,S=c.length;M<S;M++){const y=c[M];if(y.isSunLight){const E=n.sun[u];E.direction.setFromMatrixPosition(y.matrixWorld),E.direction.transformDirection(m),u++}else if(y.isDirectionalLight){const E=n.directional[d];E.direction.setFromMatrixPosition(y.matrixWorld),i.setFromMatrixPosition(y.target.matrixWorld),E.direction.sub(i),E.direction.transformDirection(m),d++}else if(y.isSpotLight){const E=n.spot[p];E.position.setFromMatrixPosition(y.matrixWorld),E.position.applyMatrix4(m),E.direction.setFromMatrixPosition(y.matrixWorld),i.setFromMatrixPosition(y.target.matrixWorld),E.direction.sub(i),E.direction.transformDirection(m),p++}else if(y.isRectAreaLight){const E=n.rectArea[_];E.position.setFromMatrixPosition(y.matrixWorld),E.position.applyMatrix4(m),a.identity(),s.copy(y.matrixWorld),s.premultiply(m),a.extractRotation(s),E.halfWidth.set(y.width*.5,0,0),E.halfHeight.set(0,y.height*.5,0),E.halfWidth.applyMatrix4(a),E.halfHeight.applyMatrix4(a),_++}else if(y.isPointLight){const E=n.point[f];E.position.setFromMatrixPosition(y.matrixWorld),E.position.applyMatrix4(m),f++}else if(y.isHemisphereLight){const E=n.hemi[g];E.direction.setFromMatrixPosition(y.matrixWorld),E.direction.transformDirection(m),g++}}}return{setup:o,setupView:l,state:n}}function ou(r){const t=new yv(r),e=[],n=[],i=[];function s(u){h.camera=u,e.length=0,n.length=0,i.length=0}function a(u){u.isLightProbeGrid?i.push(u):e.push(u)}function o(u){n.push(u)}function l(){t.setup(e),i.sort((u,d)=>u.priority-d.priority||u.id-d.id)}function c(u){t.setupView(e,u)}const h={lightsArray:e,shadowsArray:n,lightProbeGridArray:i,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:s,state:h,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function Sv(r){let t=new WeakMap;function e(i,s=0){const a=t.get(i);let o;return a===void 0?(o=new ou(r),t.set(i,[o])):s>=a.length?(o=new ou(r),a.push(o)):o=a[s],o}function n(){t=new WeakMap}return{get:e,dispose:n}}const bv=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,wv=`uniform sampler2D shadow_pass;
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
			vec2 distribution = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,Tv=[new C(1,0,0),new C(-1,0,0),new C(0,1,0),new C(0,-1,0),new C(0,0,1),new C(0,0,-1)],Ev=[new C(0,-1,0),new C(0,-1,0),new C(0,0,1),new C(0,0,-1),new C(0,-1,0),new C(0,-1,0)],lu=new Kt,Js=new C,Do=new C;function Av(r,t,e){let n=new Sr;const i=new st,s=new st,a=new Te,o=new l0,l=new c0,c={},h=e.maxTextureSize,u={[Pi]:gn,[gn]:Pi,[dn]:dn},d=new Yi({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new st},radius:{value:4}},vertexShader:bv,fragmentShader:wv}),f=d.clone();f.defines.HORIZONTAL_PASS=1;const p=new Oe;p.setAttribute("position",new fn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const _=new St(p,d),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=ma;let m=this.type;this.render=function(A,v,T){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||A.length===0)return;this.type===jd&&(Dt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=ma);const D=r.getRenderTarget(),L=r.getActiveCubeFace(),I=r.getActiveMipmapLevel(),O=r.state;O.setBlending(ys),O.buffers.depth.getReversed()===!0?O.buffers.color.setClear(0,0,0,0):O.buffers.color.setClear(1,1,1,1),O.buffers.depth.setTest(!0),O.setScissorTest(!1);const V=m!==this.type;V&&v.traverse(function(N){N.material&&(Array.isArray(N.material)?N.material.forEach(H=>H.needsUpdate=!0):N.material.needsUpdate=!0)});for(let N=0,H=A.length;N<H;N++){const Y=A[N],k=Y.shadow;if(k===void 0){Dt("WebGLShadowMap:",Y,"has no shadow.");continue}if(k.autoUpdate===!1&&k.needsUpdate===!1)continue;i.copy(k.mapSize);const nt=k.getFrameExtents();i.multiply(nt),s.copy(k.mapSize),(i.x>h||i.y>h)&&(i.x>h&&(s.x=Math.floor(h/nt.x),i.x=s.x*nt.x,k.mapSize.x=s.x),i.y>h&&(s.y=Math.floor(h/nt.y),i.y=s.y*nt.y,k.mapSize.y=s.y));const X=r.state.buffers.depth.getReversed();if(k.camera._reversedDepth=X,k.map===null||V===!0){if(k.map!==null&&(k.map.depthTexture!==null&&(k.map.depthTexture.dispose(),k.map.depthTexture=null),k.map.dispose()),this.type===sr){if(Y.isPointLight){Dt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}k.map=new Jn(i.x,i.y,{format:Xi,type:Qn,minFilter:tn,magFilter:tn,generateMipmaps:!1}),k.map.texture.name=Y.name+".shadowMap",k.map.depthTexture=new Ls(i.x,i.y,En),k.map.depthTexture.name=Y.name+".shadowMapDepth",k.map.depthTexture.format=Ni,k.map.depthTexture.compareFunction=null,k.map.depthTexture.minFilter=Xe,k.map.depthTexture.magFilter=Xe}else Y.isPointLight?(k.map=new vc(i.x),k.map.depthTexture=new ad(i.x,Zn)):(k.map=new Jn(i.x,i.y),k.map.depthTexture=new Ls(i.x,i.y,Zn)),k.map.depthTexture.name=Y.name+".shadowMap",k.map.depthTexture.format=Ni,this.type===ma?(k.map.depthTexture.compareFunction=X?Vu:Gu,k.map.depthTexture.minFilter=tn,k.map.depthTexture.magFilter=tn):(k.map.depthTexture.compareFunction=null,k.map.depthTexture.minFilter=Xe,k.map.depthTexture.magFilter=Xe);k.camera.updateProjectionMatrix()}k.map.isWebGLCubeRenderTarget!==!0&&(k.map.width!==i.x||k.map.height!==i.y)&&k.map.setSize(i.x,i.y);const j=k.map.isWebGLCubeRenderTarget?6:k.getViewportCount();Y.isPointLight!==!0&&k.updateMatrices(Y,T);const et=(k.camera.layers.mask&4294967294)!==0?k.camera.layers:T.layers;for(let At=0;At<j;At++){const Ht=k.getCamera(At);if(Y.isPointLight){const K=k.camera,Mt=k.matrix,Rt=Y.distance||K.far;Rt!==K.far&&(K.far=Rt,K.updateProjectionMatrix()),Js.setFromMatrixPosition(Y.matrixWorld),K.position.copy(Js),Do.copy(K.position),Do.add(Tv[At]),K.up.copy(Ev[At]),K.lookAt(Do),K.updateMatrixWorld(),Mt.makeTranslation(-Js.x,-Js.y,-Js.z),lu.multiplyMatrices(K.projectionMatrix,K.matrixWorldInverse),k._frustum.setFromProjectionMatrix(lu,K.coordinateSystem,K.reversedDepth)}if(k.map.isWebGLCubeRenderTarget)r.setRenderTarget(k.map,At),r.clear();else{At===0&&(r.setRenderTarget(k.map),r.clear());const K=k.getViewport(At);a.set(s.x*K.x,s.y*K.y,s.x*K.z,s.y*K.w),O.viewport(a)}n=k.getFrustum(At),y(v,T,Ht,Y,et,this.type)}k.isPointLightShadow!==!0&&this.type===sr&&M(k,T),k.needsUpdate=!1}m=this.type,g.needsUpdate=!1,r.setRenderTarget(D,L,I)};function M(A,v){const T=t.update(_);d.defines.VSM_SAMPLES!==A.blurSamples&&(d.defines.VSM_SAMPLES=A.blurSamples,f.defines.VSM_SAMPLES=A.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),A.mapPass===null?A.mapPass=new Jn(i.x,i.y,{format:Xi,type:Qn}):(A.mapPass.width!==A.map.width||A.mapPass.height!==A.map.height)&&A.mapPass.setSize(A.map.width,A.map.height),d.uniforms.shadow_pass.value=A.map.depthTexture,d.uniforms.resolution.value.set(A.map.width,A.map.height),d.uniforms.radius.value=A.radius,r.setRenderTarget(A.mapPass),r.clear(),r.renderBufferDirect(v,null,T,d,_,null),f.uniforms.shadow_pass.value=A.mapPass.texture,f.uniforms.resolution.value.set(A.map.width,A.map.height),f.uniforms.radius.value=A.radius,r.setRenderTarget(A.map),r.clear(),r.renderBufferDirect(v,null,T,f,_,null)}function S(A,v,T,D){let L=null;const I=T.isPointLight===!0?A.customDistanceMaterial:A.customDepthMaterial;if(I!==void 0)L=I;else if(L=T.isPointLight===!0?l:o,r.localClippingEnabled&&v.clipShadows===!0&&Array.isArray(v.clippingPlanes)&&v.clippingPlanes.length!==0||v.displacementMap&&v.displacementScale!==0||v.alphaMap&&v.alphaTest>0||v.map&&v.alphaTest>0||v.alphaToCoverage===!0){const O=L.uuid,V=v.uuid;let N=c[O];N===void 0&&(N={},c[O]=N);let H=N[V];H===void 0&&(H=L.clone(),N[V]=H,v.addEventListener("dispose",E)),L=H}if(L.visible=v.visible,L.wireframe=v.wireframe,D===sr?L.side=v.shadowSide!==null?v.shadowSide:v.side:L.side=v.shadowSide!==null?v.shadowSide:u[v.side],L.alphaMap=v.alphaMap,L.alphaTest=v.alphaToCoverage===!0?.5:v.alphaTest,L.map=v.map,L.clipShadows=v.clipShadows,L.clippingPlanes=v.clippingPlanes,L.clipIntersection=v.clipIntersection,L.displacementMap=v.displacementMap,L.displacementScale=v.displacementScale,L.displacementBias=v.displacementBias,L.wireframeLinewidth=v.wireframeLinewidth,L.linewidth=v.linewidth,T.isPointLight===!0&&L.isMeshDistanceMaterial===!0){const O=r.properties.get(L);O.light=T}return L}function y(A,v,T,D,L,I){if(A.visible===!1)return;if(A.layers.test(L)&&(A.isMesh||A.isLine||A.isPoints)&&(A.castShadow||A.receiveShadow&&I===sr)&&(!A.frustumCulled||A.intersectsFrustum(n))){A.modelViewMatrix.multiplyMatrices(T.matrixWorldInverse,A.matrixWorld);const N=t.update(A),H=A.material;if(Array.isArray(H)){const Y=N.groups;for(let k=0,nt=Y.length;k<nt;k++){const X=Y[k],j=H[X.materialIndex];if(j&&j.visible){const et=S(A,j,D,I);A.onBeforeShadow(r,A,v,T,N,et,X),r.renderBufferDirect(T,null,N,et,A,X),A.onAfterShadow(r,A,v,T,N,et,X)}}}else if(H.visible){const Y=S(A,H,D,I);A.onBeforeShadow(r,A,v,T,N,Y,null),r.renderBufferDirect(T,null,N,Y,A,null),A.onAfterShadow(r,A,v,T,N,Y,null)}}const V=A.children;for(let N=0,H=V.length;N<H;N++)y(V[N],v,T,D,L,I)}function E(A){A.target.removeEventListener("dispose",E);for(const T in c){const D=c[T],L=A.target.uuid;L in D&&(D[L].dispose(),delete D[L])}}}function Rv(r,t){function e(){let P=!1;const Z=new Te;let q=null;const ft=new Te(0,0,0,0);return{setMask:function(ot){q!==ot&&!P&&(r.colorMask(ot,ot,ot,ot),q=ot)},setLocked:function(ot){P=ot},setClear:function(ot,ht,Ft,Qt,rt){rt===!0&&(ot*=Qt,ht*=Qt,Ft*=Qt),Z.set(ot,ht,Ft,Qt),ft.equals(Z)===!1&&(r.clearColor(ot,ht,Ft,Qt),ft.copy(Z))},reset:function(){P=!1,q=null,ft.set(-1,0,0,0)}}}function n(){let P=!1,Z=!1,q=null,ft=null,ot=null;return{setReversed:function(ht){if(Z!==ht){const Ft=t.get("EXT_clip_control");ht?Ft.clipControlEXT(Ft.LOWER_LEFT_EXT,Ft.ZERO_TO_ONE_EXT):Ft.clipControlEXT(Ft.LOWER_LEFT_EXT,Ft.NEGATIVE_ONE_TO_ONE_EXT),Z=ht;const Qt=ot;ot=null,this.setClear(Qt)}},getReversed:function(){return Z},setTest:function(ht){ht?yt(r.DEPTH_TEST):Bt(r.DEPTH_TEST)},setMask:function(ht){q!==ht&&!P&&(r.depthMask(ht),q=ht)},setFunc:function(ht){if(Z&&(ht=Uf[ht]),ft!==ht){switch(ht){case Xo:r.depthFunc(r.NEVER);break;case qo:r.depthFunc(r.ALWAYS);break;case Yo:r.depthFunc(r.LESS);break;case fr:r.depthFunc(r.LEQUAL);break;case Ko:r.depthFunc(r.EQUAL);break;case $o:r.depthFunc(r.GEQUAL);break;case Jo:r.depthFunc(r.GREATER);break;case Zo:r.depthFunc(r.NOTEQUAL);break;default:r.depthFunc(r.LEQUAL)}ft=ht}},setLocked:function(ht){P=ht},setClear:function(ht){ot!==ht&&(ot=ht,Z&&(ht=1-ht),r.clearDepth(ht))},reset:function(){P=!1,q=null,ft=null,ot=null,Z=!1}}}function i(){let P=!1,Z=null,q=null,ft=null,ot=null,ht=null,Ft=null,Qt=null,rt=null;return{setTest:function(Ot){P||(Ot?yt(r.STENCIL_TEST):Bt(r.STENCIL_TEST))},setMask:function(Ot){Z!==Ot&&!P&&(r.stencilMask(Ot),Z=Ot)},setFunc:function(Ot,Jt,bt){(q!==Ot||ft!==Jt||ot!==bt)&&(r.stencilFunc(Ot,Jt,bt),q=Ot,ft=Jt,ot=bt)},setOp:function(Ot,Jt,bt){(ht!==Ot||Ft!==Jt||Qt!==bt)&&(r.stencilOp(Ot,Jt,bt),ht=Ot,Ft=Jt,Qt=bt)},setLocked:function(Ot){P=Ot},setClear:function(Ot){rt!==Ot&&(r.clearStencil(Ot),rt=Ot)},reset:function(){P=!1,Z=null,q=null,ft=null,ot=null,ht=null,Ft=null,Qt=null,rt=null}}}const s=new e,a=new n,o=new i;let l={};const c=new WeakMap;let h={},u={},d={},f=new WeakMap,p=[],_=null,g=!1,m=null,M=null,S=null,y=null,E=null,A=null,v=null,T=new Lt(0,0,0),D=0,L=!1,I=null,O=null,V=null,N=null,H=null;const Y=r.getParameter(r.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let k=!1,nt=0;const X=r.getParameter(r.VERSION);X.indexOf("WebGL")!==-1?(nt=parseFloat(/^WebGL (\d)/.exec(X)[1]),k=nt>=1):X.indexOf("OpenGL ES")!==-1&&(nt=parseFloat(/^OpenGL ES (\d)/.exec(X)[1]),k=nt>=2);let j=null,et={};const At=r.getParameter(r.SCISSOR_BOX),Ht=r.getParameter(r.VIEWPORT),K=new Te().fromArray(At),Mt=new Te().fromArray(Ht);function Rt(P,Z,q,ft){const ot=new Uint8Array(4),ht=r.createTexture();r.bindTexture(P,ht),r.texParameteri(P,r.TEXTURE_MIN_FILTER,r.NEAREST),r.texParameteri(P,r.TEXTURE_MAG_FILTER,r.NEAREST);for(let Ft=0;Ft<q;Ft++)P===r.TEXTURE_3D||P===r.TEXTURE_2D_ARRAY?r.texImage3D(Z,0,r.RGBA,1,1,ft,0,r.RGBA,r.UNSIGNED_BYTE,ot):r.texImage2D(Z+Ft,0,r.RGBA,1,1,0,r.RGBA,r.UNSIGNED_BYTE,ot);return ht}const kt={};kt[r.TEXTURE_2D]=Rt(r.TEXTURE_2D,r.TEXTURE_2D,1),kt[r.TEXTURE_CUBE_MAP]=Rt(r.TEXTURE_CUBE_MAP,r.TEXTURE_CUBE_MAP_POSITIVE_X,6),kt[r.TEXTURE_2D_ARRAY]=Rt(r.TEXTURE_2D_ARRAY,r.TEXTURE_2D_ARRAY,1,1),kt[r.TEXTURE_3D]=Rt(r.TEXTURE_3D,r.TEXTURE_3D,1,1),s.setClear(0,0,0,1),a.setClear(1),o.setClear(0),yt(r.DEPTH_TEST),a.setFunc(fr),Et(!1),vt(zc),yt(r.CULL_FACE),ut(ys);function yt(P){h[P]!==!0&&(r.enable(P),h[P]=!0)}function Bt(P){h[P]!==!1&&(r.disable(P),h[P]=!1)}function Le(P,Z){return d[P]!==Z?(r.bindFramebuffer(P,Z),d[P]=Z,P===r.DRAW_FRAMEBUFFER&&(d[r.FRAMEBUFFER]=Z),P===r.FRAMEBUFFER&&(d[r.DRAW_FRAMEBUFFER]=Z),!0):!1}function Gt(P,Z){let q=p,ft=!1;if(P){q=f.get(Z),q===void 0&&(q=[],f.set(Z,q));const ot=P.textures;if(q.length!==ot.length||q[0]!==r.COLOR_ATTACHMENT0){for(let ht=0,Ft=ot.length;ht<Ft;ht++)q[ht]=r.COLOR_ATTACHMENT0+ht;q.length=ot.length,ft=!0}}else q[0]!==r.BACK&&(q[0]=r.BACK,ft=!0);ft&&r.drawBuffers(q)}function ee(P){return _!==P?(r.useProgram(P),_=P,!0):!1}const se={[gs]:r.FUNC_ADD,[ef]:r.FUNC_SUBTRACT,[nf]:r.FUNC_REVERSE_SUBTRACT};se[sf]=r.MIN,se[rf]=r.MAX;const tt={[af]:r.ZERO,[of]:r.ONE,[lf]:r.SRC_COLOR,[bu]:r.SRC_ALPHA,[pf]:r.SRC_ALPHA_SATURATE,[df]:r.DST_COLOR,[hf]:r.DST_ALPHA,[cf]:r.ONE_MINUS_SRC_COLOR,[wu]:r.ONE_MINUS_SRC_ALPHA,[ff]:r.ONE_MINUS_DST_COLOR,[uf]:r.ONE_MINUS_DST_ALPHA,[mf]:r.CONSTANT_COLOR,[gf]:r.ONE_MINUS_CONSTANT_COLOR,[_f]:r.CONSTANT_ALPHA,[xf]:r.ONE_MINUS_CONSTANT_ALPHA};function ut(P,Z,q,ft,ot,ht,Ft,Qt,rt,Ot){if(P===ys){g===!0&&(Bt(r.BLEND),g=!1);return}if(g===!1&&(yt(r.BLEND),g=!0),P!==tf){if(P!==m||Ot!==L){if((M!==gs||E!==gs)&&(r.blendEquation(r.FUNC_ADD),M=gs,E=gs),Ot)switch(P){case Ss:r.blendFuncSeparate(r.ONE,r.ONE_MINUS_SRC_ALPHA,r.ONE,r.ONE_MINUS_SRC_ALPHA);break;case un:r.blendFunc(r.ONE,r.ONE);break;case Hc:r.blendFuncSeparate(r.ZERO,r.ONE_MINUS_SRC_COLOR,r.ZERO,r.ONE);break;case Gc:r.blendFuncSeparate(r.DST_COLOR,r.ONE_MINUS_SRC_ALPHA,r.ZERO,r.ONE);break;default:Vt("WebGLState: Invalid blending: ",P);break}else switch(P){case Ss:r.blendFuncSeparate(r.SRC_ALPHA,r.ONE_MINUS_SRC_ALPHA,r.ONE,r.ONE_MINUS_SRC_ALPHA);break;case un:r.blendFuncSeparate(r.SRC_ALPHA,r.ONE,r.ONE,r.ONE);break;case Hc:Vt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Gc:Vt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Vt("WebGLState: Invalid blending: ",P);break}S=null,y=null,A=null,v=null,T.set(0,0,0),D=0,m=P,L=Ot}return}ot=ot||Z,ht=ht||q,Ft=Ft||ft,(Z!==M||ot!==E)&&(r.blendEquationSeparate(se[Z],se[ot]),M=Z,E=ot),(q!==S||ft!==y||ht!==A||Ft!==v)&&(r.blendFuncSeparate(tt[q],tt[ft],tt[ht],tt[Ft]),S=q,y=ft,A=ht,v=Ft),(Qt.equals(T)===!1||rt!==D)&&(r.blendColor(Qt.r,Qt.g,Qt.b,rt),T.copy(Qt),D=rt),m=P,L=!1}function lt(P,Z){P.side===dn?Bt(r.CULL_FACE):yt(r.CULL_FACE);let q=P.side===gn;Z&&(q=!q),Et(q),P.blending===Ss&&P.transparent===!1?ut(ys):ut(P.blending,P.blendEquation,P.blendSrc,P.blendDst,P.blendEquationAlpha,P.blendSrcAlpha,P.blendDstAlpha,P.blendColor,P.blendAlpha,P.premultipliedAlpha),a.setFunc(P.depthFunc),a.setTest(P.depthTest),a.setMask(P.depthWrite),s.setMask(P.colorWrite);const ft=P.stencilWrite;o.setTest(ft),ft&&(o.setMask(P.stencilWriteMask),o.setFunc(P.stencilFunc,P.stencilRef,P.stencilFuncMask),o.setOp(P.stencilFail,P.stencilZFail,P.stencilZPass)),Ut(P.polygonOffset,P.polygonOffsetFactor,P.polygonOffsetUnits),P.alphaToCoverage===!0?yt(r.SAMPLE_ALPHA_TO_COVERAGE):Bt(r.SAMPLE_ALPHA_TO_COVERAGE)}function Et(P){I!==P&&(P?r.frontFace(r.CW):r.frontFace(r.CCW),I=P)}function vt(P){P!==Zd?(yt(r.CULL_FACE),P!==O&&(P===zc?r.cullFace(r.BACK):P===Qd?r.cullFace(r.FRONT):r.cullFace(r.FRONT_AND_BACK))):Bt(r.CULL_FACE),O=P}function $t(P){P!==V&&(k&&r.lineWidth(P),V=P)}function Ut(P,Z,q){P?(yt(r.POLYGON_OFFSET_FILL),(N!==Z||H!==q)&&(N=Z,H=q,a.getReversed()&&(Z=-Z,q=-q),r.polygonOffset(Z,q))):Bt(r.POLYGON_OFFSET_FILL)}function re(P){P?yt(r.SCISSOR_TEST):Bt(r.SCISSOR_TEST)}function oe(P){P===void 0&&(P=r.TEXTURE0+Y-1),j!==P&&(r.activeTexture(P),j=P)}function me(P,Z,q){q===void 0&&(j===null?q=r.TEXTURE0+Y-1:q=j);let ft=et[q];ft===void 0&&(ft={type:void 0,texture:void 0},et[q]=ft),(ft.type!==P||ft.texture!==Z)&&(j!==q&&(r.activeTexture(q),j=q),r.bindTexture(P,Z||kt[P]),ft.type=P,ft.texture=Z)}function F(){const P=et[j];P!==void 0&&P.type!==void 0&&(r.bindTexture(P.type,null),P.type=void 0,P.texture=void 0)}function He(){try{r.compressedTexImage2D(...arguments)}catch(P){Vt("WebGLState:",P)}}function ie(){try{r.compressedTexImage3D(...arguments)}catch(P){Vt("WebGLState:",P)}}function Ee(){try{r.texSubImage2D(...arguments)}catch(P){Vt("WebGLState:",P)}}function gt(){try{r.texSubImage3D(...arguments)}catch(P){Vt("WebGLState:",P)}}function ke(){try{r.compressedTexSubImage2D(...arguments)}catch(P){Vt("WebGLState:",P)}}function zt(){try{r.compressedTexSubImage3D(...arguments)}catch(P){Vt("WebGLState:",P)}}function Wt(){try{r.texStorage2D(...arguments)}catch(P){Vt("WebGLState:",P)}}function R(){try{r.texStorage3D(...arguments)}catch(P){Vt("WebGLState:",P)}}function b(){try{r.texImage2D(...arguments)}catch(P){Vt("WebGLState:",P)}}function z(){try{r.texImage3D(...arguments)}catch(P){Vt("WebGLState:",P)}}function it(P){return u[P]!==void 0?u[P]:r.getParameter(P)}function Q(P,Z){u[P]!==Z&&(r.pixelStorei(P,Z),u[P]=Z)}function ct(P){K.equals(P)===!1&&(r.scissor(P.x,P.y,P.z,P.w),K.copy(P))}function _t(P){Mt.equals(P)===!1&&(r.viewport(P.x,P.y,P.z,P.w),Mt.copy(P))}function $(P,Z){let q=c.get(Z);q===void 0&&(q=new WeakMap,c.set(Z,q));let ft=q.get(P);ft===void 0&&(ft=r.getUniformBlockIndex(Z,P.name),r.uniformBlockBinding(Z,ft,ft),q.set(P,ft))}function J(P,Z,q){const ot=c.get(Z).get(P);l[ot]!==q&&(r.bindBufferBase(r.UNIFORM_BUFFER,ot,q),l[ot]=q)}function dt(){r.disable(r.BLEND),r.disable(r.CULL_FACE),r.disable(r.DEPTH_TEST),r.disable(r.POLYGON_OFFSET_FILL),r.disable(r.SCISSOR_TEST),r.disable(r.STENCIL_TEST),r.disable(r.SAMPLE_ALPHA_TO_COVERAGE),r.blendEquation(r.FUNC_ADD),r.blendFunc(r.ONE,r.ZERO),r.blendFuncSeparate(r.ONE,r.ZERO,r.ONE,r.ZERO),r.blendColor(0,0,0,0),r.colorMask(!0,!0,!0,!0),r.clearColor(0,0,0,0),r.depthMask(!0),r.depthFunc(r.LESS),a.setReversed(!1),r.clearDepth(1),r.stencilMask(4294967295),r.stencilFunc(r.ALWAYS,0,4294967295),r.stencilOp(r.KEEP,r.KEEP,r.KEEP),r.clearStencil(0),r.cullFace(r.BACK),r.frontFace(r.CCW),r.polygonOffset(0,0),r.activeTexture(r.TEXTURE0),r.bindFramebuffer(r.FRAMEBUFFER,null),r.bindFramebuffer(r.DRAW_FRAMEBUFFER,null),r.bindFramebuffer(r.READ_FRAMEBUFFER,null),r.useProgram(null),r.lineWidth(1),r.scissor(0,0,r.canvas.width,r.canvas.height),r.viewport(0,0,r.canvas.width,r.canvas.height),r.pixelStorei(r.PACK_ALIGNMENT,4),r.pixelStorei(r.UNPACK_ALIGNMENT,4),r.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,!1),r.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),r.pixelStorei(r.UNPACK_COLORSPACE_CONVERSION_WEBGL,r.BROWSER_DEFAULT_WEBGL),r.pixelStorei(r.PACK_ROW_LENGTH,0),r.pixelStorei(r.PACK_SKIP_PIXELS,0),r.pixelStorei(r.PACK_SKIP_ROWS,0),r.pixelStorei(r.UNPACK_ROW_LENGTH,0),r.pixelStorei(r.UNPACK_IMAGE_HEIGHT,0),r.pixelStorei(r.UNPACK_SKIP_PIXELS,0),r.pixelStorei(r.UNPACK_SKIP_ROWS,0),r.pixelStorei(r.UNPACK_SKIP_IMAGES,0),h={},u={},j=null,et={},d={},l={},f=new WeakMap,p=[],_=null,g=!1,m=null,M=null,S=null,y=null,E=null,A=null,v=null,T=new Lt(0,0,0),D=0,L=!1,I=null,O=null,V=null,N=null,H=null,K.set(0,0,r.canvas.width,r.canvas.height),Mt.set(0,0,r.canvas.width,r.canvas.height),s.reset(),a.reset(),o.reset()}return{buffers:{color:s,depth:a,stencil:o},enable:yt,disable:Bt,bindFramebuffer:Le,drawBuffers:Gt,useProgram:ee,setBlending:ut,setMaterial:lt,setFlipSided:Et,setCullFace:vt,setLineWidth:$t,setPolygonOffset:Ut,setScissorTest:re,activeTexture:oe,bindTexture:me,unbindTexture:F,compressedTexImage2D:He,compressedTexImage3D:ie,texImage2D:b,texImage3D:z,pixelStorei:Q,getParameter:it,updateUBOMapping:$,uniformBlockBinding:J,texStorage2D:Wt,texStorage3D:R,texSubImage2D:Ee,texSubImage3D:gt,compressedTexSubImage2D:ke,compressedTexSubImage3D:zt,scissor:ct,viewport:_t,reset:dt}}function Cv(r,t,e,n,i,s,a){const o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new st,h=new WeakMap,u=new Set;let d;const f=new WeakMap,p=new Set,_=new FinalizationRegistry(R=>p.delete(R));let g=!1;try{g=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(R,b){return g?new OffscreenCanvas(R,b):Mr("canvas")}function M(R,b,z){let it=1;const Q=Wt(R);if((Q.width>z||Q.height>z)&&(it=z/Math.max(Q.width,Q.height)),it<1)if(typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&R instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&R instanceof ImageBitmap||typeof VideoFrame<"u"&&R instanceof VideoFrame){const ct=Math.floor(it*Q.width),_t=Math.floor(it*Q.height);d===void 0&&(d=m(ct,_t));const $=b?m(ct,_t):d;return $.width=ct,$.height=_t,$.getContext("2d").drawImage(R,0,0,ct,_t),Dt("WebGLRenderer: Texture has been resized from ("+Q.width+"x"+Q.height+") to ("+ct+"x"+_t+")."),$}else return"data"in R&&Dt("WebGLRenderer: Image in DataTexture is too big ("+Q.width+"x"+Q.height+")."),R;return R}function S(R){return R.generateMipmaps}function y(R){r.generateMipmap(R)}function E(R){return R.isWebGLCubeRenderTarget?r.TEXTURE_CUBE_MAP:R.isWebGL3DRenderTarget?r.TEXTURE_3D:R.isWebGLArrayRenderTarget||R.isCompressedArrayTexture?r.TEXTURE_2D_ARRAY:r.TEXTURE_2D}function A(R,b,z,it,Q,ct=!1){if(R!==null){if(r[R]!==void 0)return r[R];Dt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+R+"'")}let _t;it&&(_t=t.get("EXT_texture_norm16"),_t||Dt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let $=b;if(b===r.RED&&(z===r.FLOAT&&($=r.R32F),z===r.HALF_FLOAT&&($=r.R16F),z===r.UNSIGNED_BYTE&&($=r.R8),z===r.UNSIGNED_SHORT&&_t&&($=_t.R16_EXT),z===r.SHORT&&_t&&($=_t.R16_SNORM_EXT)),b===r.RED_INTEGER&&(z===r.UNSIGNED_BYTE&&($=r.R8UI),z===r.UNSIGNED_SHORT&&($=r.R16UI),z===r.UNSIGNED_INT&&($=r.R32UI),z===r.BYTE&&($=r.R8I),z===r.SHORT&&($=r.R16I),z===r.INT&&($=r.R32I)),b===r.RG&&(z===r.FLOAT&&($=r.RG32F),z===r.HALF_FLOAT&&($=r.RG16F),z===r.UNSIGNED_BYTE&&($=r.RG8),z===r.UNSIGNED_SHORT&&_t&&($=_t.RG16_EXT),z===r.SHORT&&_t&&($=_t.RG16_SNORM_EXT)),b===r.RG_INTEGER&&(z===r.UNSIGNED_BYTE&&($=r.RG8UI),z===r.UNSIGNED_SHORT&&($=r.RG16UI),z===r.UNSIGNED_INT&&($=r.RG32UI),z===r.BYTE&&($=r.RG8I),z===r.SHORT&&($=r.RG16I),z===r.INT&&($=r.RG32I)),b===r.RGB_INTEGER&&(z===r.UNSIGNED_BYTE&&($=r.RGB8UI),z===r.UNSIGNED_SHORT&&($=r.RGB16UI),z===r.UNSIGNED_INT&&($=r.RGB32UI),z===r.BYTE&&($=r.RGB8I),z===r.SHORT&&($=r.RGB16I),z===r.INT&&($=r.RGB32I)),b===r.RGBA_INTEGER&&(z===r.UNSIGNED_BYTE&&($=r.RGBA8UI),z===r.UNSIGNED_SHORT&&($=r.RGBA16UI),z===r.UNSIGNED_INT&&($=r.RGBA32UI),z===r.BYTE&&($=r.RGBA8I),z===r.SHORT&&($=r.RGBA16I),z===r.INT&&($=r.RGBA32I)),b===r.RGB&&(z===r.UNSIGNED_SHORT&&_t&&($=_t.RGB16_EXT),z===r.SHORT&&_t&&($=_t.RGB16_SNORM_EXT),z===r.UNSIGNED_INT_5_9_9_9_REV&&($=r.RGB9_E5),z===r.UNSIGNED_INT_10F_11F_11F_REV&&($=r.R11F_G11F_B10F)),b===r.RGBA){const J=ct?Ea:ae.getTransfer(Q);z===r.FLOAT&&($=r.RGBA32F),z===r.HALF_FLOAT&&($=r.RGBA16F),z===r.UNSIGNED_BYTE&&($=J===be?r.SRGB8_ALPHA8:r.RGBA8),z===r.UNSIGNED_SHORT&&_t&&($=_t.RGBA16_EXT),z===r.SHORT&&_t&&($=_t.RGBA16_SNORM_EXT),z===r.UNSIGNED_SHORT_4_4_4_4&&($=r.RGBA4),z===r.UNSIGNED_SHORT_5_5_5_1&&($=r.RGB5_A1)}return($===r.R16F||$===r.R32F||$===r.RG16F||$===r.RG32F||$===r.RGBA16F||$===r.RGBA32F)&&t.get("EXT_color_buffer_float"),$}function v(R,b){let z;return R?b===null||b===Zn||b===Rs?z=r.DEPTH24_STENCIL8:b===En?z=r.DEPTH32F_STENCIL8:b===mr&&(z=r.DEPTH24_STENCIL8,Dt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):b===null||b===Zn||b===Rs?z=r.DEPTH_COMPONENT24:b===En?z=r.DEPTH_COMPONENT32F:b===mr&&(z=r.DEPTH_COMPONENT16),z}function T(R,b){return S(R)===!0||R.isFramebufferTexture&&R.minFilter!==Xe&&R.minFilter!==tn?Math.log2(Math.max(b.width,b.height))+1:R.mipmaps.length>0?R.mipmaps.length:R.isCompressedTexture&&Array.isArray(R.image)?b.mipmaps.length:1}function D(R){const b=new WeakRef(R);n.get(R).__ref=b,p.add(b),_.register(R,b,b)}function L(R){const b=n.get(R).__ref;b!==void 0&&(p.delete(b),_.unregister(b))}function I(R){V(R.target)}function O(R){N(R.target)}function V(R){R.removeEventListener("dispose",I),L(R),Y(R),R.isVideoTexture&&h.delete(R),R.isHTMLTexture&&u.delete(R)}function N(R){R.removeEventListener("dispose",O),L(R),nt(R)}function H(){for(const R of p){const b=R.deref();b!==void 0&&(b.isRenderTarget===!0?N(b):V(b))}p.clear(),u.clear()}function Y(R){const b=n.get(R);if(b.__webglInit===void 0)return;const z=R.source,it=f.get(z);if(it){const Q=it[b.__cacheKey];Q.usedTimes--,Q.usedTimes===0&&k(R),Object.keys(it).length===0&&f.delete(z)}n.remove(R)}function k(R){const b=n.get(R);r.deleteTexture(b.__webglTexture);const z=R.source,it=f.get(z);delete it[b.__cacheKey],a.memory.textures--}function nt(R){const b=n.get(R);b.__depthDisposeCallback&&b.__depthDisposeCallback();const z=R.depthTexture;if(z&&z.renderTarget===R&&V(z),R.isWebGLCubeRenderTarget)for(let Q=0;Q<6;Q++){if(Array.isArray(b.__webglFramebuffer[Q]))for(let ct=0;ct<b.__webglFramebuffer[Q].length;ct++)r.deleteFramebuffer(b.__webglFramebuffer[Q][ct]);else r.deleteFramebuffer(b.__webglFramebuffer[Q]);b.__webglDepthbuffer&&r.deleteRenderbuffer(b.__webglDepthbuffer[Q])}else{if(Array.isArray(b.__webglFramebuffer))for(let Q=0;Q<b.__webglFramebuffer.length;Q++)r.deleteFramebuffer(b.__webglFramebuffer[Q]);else r.deleteFramebuffer(b.__webglFramebuffer);if(b.__webglDepthbuffer&&r.deleteRenderbuffer(b.__webglDepthbuffer),b.__webglMultisampledFramebuffer&&r.deleteFramebuffer(b.__webglMultisampledFramebuffer),b.__webglColorRenderbuffer)for(let Q=0;Q<b.__webglColorRenderbuffer.length;Q++)b.__webglColorRenderbuffer[Q]&&r.deleteRenderbuffer(b.__webglColorRenderbuffer[Q]);b.__webglDepthRenderbuffer&&r.deleteRenderbuffer(b.__webglDepthRenderbuffer)}const it=R.textures;for(let Q=0,ct=it.length;Q<ct;Q++){const _t=n.get(it[Q]);_t.__webglTexture&&(r.deleteTexture(_t.__webglTexture),a.memory.textures--),n.remove(it[Q])}n.remove(R)}let X=0;function j(){X=0}function et(){return X}function At(R){X=R}function Ht(){const R=X;return R>=i.maxTextures&&Dt("WebGLTextures: Trying to use "+(R+1)+" texture units while this GPU supports only "+i.maxTextures),X+=1,R}function K(R){const b=[];return b.push(R.wrapS),b.push(R.wrapT),b.push(R.wrapR||0),b.push(R.magFilter),b.push(R.minFilter),b.push(R.anisotropy),b.push(R.internalFormat),b.push(R.format),b.push(R.type),b.push(R.generateMipmaps),b.push(R.mipmapsAutoUpdate),b.push(R.premultiplyAlpha),b.push(R.flipY),b.push(R.unpackAlignment),b.push(R.colorSpace),b.join()}function Mt(R,b){const z=n.get(R);if(R.isVideoTexture&&ke(R),R.isRenderTargetTexture===!1&&R.isExternalTexture!==!0&&R.version>0&&z.__version!==R.version){const it=R.image;if(it===null)Dt("WebGLRenderer: Texture marked for update but no image data found.");else if(it.complete===!1)Dt("WebGLRenderer: Texture marked for update but image is incomplete");else{lt(z,R,b);return}}else R.isExternalTexture&&(z.__webglTexture=R.sourceTexture?R.sourceTexture:null);e.bindTexture(r.TEXTURE_2D,z.__webglTexture,r.TEXTURE0+b)}function Rt(R,b){const z=n.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&z.__version!==R.version){lt(z,R,b);return}else R.isExternalTexture&&(z.__webglTexture=R.sourceTexture?R.sourceTexture:null);e.bindTexture(r.TEXTURE_2D_ARRAY,z.__webglTexture,r.TEXTURE0+b)}function kt(R,b){const z=n.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&z.__version!==R.version){lt(z,R,b);return}e.bindTexture(r.TEXTURE_3D,z.__webglTexture,r.TEXTURE0+b)}function yt(R,b){const z=n.get(R);if(R.version>0&&z.__version!==R.version){Et(z,R,b);return}e.bindTexture(r.TEXTURE_CUBE_MAP,z.__webglTexture,r.TEXTURE0+b)}const Bt={[Ii]:r.REPEAT,[Yn]:r.CLAMP_TO_EDGE,[Sa]:r.MIRRORED_REPEAT},Le={[Xe]:r.NEAREST,[Iu]:r.NEAREST_MIPMAP_NEAREST,[rr]:r.NEAREST_MIPMAP_LINEAR,[tn]:r.LINEAR,[ga]:r.LINEAR_MIPMAP_NEAREST,[Kn]:r.LINEAR_MIPMAP_LINEAR},Gt={[Af]:r.NEVER,[Wu]:r.ALWAYS,[Rf]:r.LESS,[Gu]:r.LEQUAL,[Cf]:r.EQUAL,[Vu]:r.GEQUAL,[Lf]:r.GREATER,[Pf]:r.NOTEQUAL};function ee(R,b){if(b.type===En&&t.has("OES_texture_float_linear")===!1&&(b.magFilter===tn||b.magFilter===ga||b.magFilter===rr||b.magFilter===Kn||b.minFilter===tn||b.minFilter===ga||b.minFilter===rr||b.minFilter===Kn)&&Dt("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),r.texParameteri(R,r.TEXTURE_WRAP_S,Bt[b.wrapS]),r.texParameteri(R,r.TEXTURE_WRAP_T,Bt[b.wrapT]),(R===r.TEXTURE_3D||R===r.TEXTURE_2D_ARRAY)&&r.texParameteri(R,r.TEXTURE_WRAP_R,Bt[b.wrapR]),r.texParameteri(R,r.TEXTURE_MAG_FILTER,Le[b.magFilter]),r.texParameteri(R,r.TEXTURE_MIN_FILTER,Le[b.minFilter]),b.compareFunction&&(r.texParameteri(R,r.TEXTURE_COMPARE_MODE,r.COMPARE_REF_TO_TEXTURE),r.texParameteri(R,r.TEXTURE_COMPARE_FUNC,Gt[b.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(b.magFilter===Xe||b.minFilter!==rr&&b.minFilter!==Kn||b.type===En&&t.has("OES_texture_float_linear")===!1)return;if(b.anisotropy>1||n.get(b).__currentAnisotropy){const z=t.get("EXT_texture_filter_anisotropic");r.texParameterf(R,z.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(b.anisotropy,i.getMaxAnisotropy())),n.get(b).__currentAnisotropy=b.anisotropy}}}function se(R,b){let z=!1;R.__webglInit===void 0&&(R.__webglInit=!0,b.addEventListener("dispose",I),D(b));const it=b.source;let Q=f.get(it);Q===void 0&&(Q={},f.set(it,Q));const ct=K(b);if(ct!==R.__cacheKey){Q[ct]===void 0&&(Q[ct]={texture:r.createTexture(),usedTimes:0},a.memory.textures++,z=!0),Q[ct].usedTimes++;const _t=Q[R.__cacheKey];_t!==void 0&&(Q[R.__cacheKey].usedTimes--,_t.usedTimes===0&&k(b)),R.__cacheKey=ct,R.__webglTexture=Q[ct].texture}return z}function tt(R,b,z){return Math.floor(Math.floor(R/z)/b)}function ut(R,b,z,it){const ct=R.updateRanges;if(ct.length===0)e.texSubImage2D(r.TEXTURE_2D,0,0,0,b.width,b.height,z,it,b.data);else{ct.sort((P,Z)=>P.start-Z.start);let _t=0;for(let P=1;P<ct.length;P++){const Z=ct[_t],q=ct[P],ft=Z.start+Z.count,ot=tt(q.start,b.width,4),ht=tt(Z.start,b.width,4);q.start<=ft+1&&ot===ht&&tt(q.start+q.count-1,b.width,4)===ot?Z.count=Math.max(Z.count,q.start+q.count-Z.start):(++_t,ct[_t]=q)}ct.length=_t+1;const $=e.getParameter(r.UNPACK_ROW_LENGTH),J=e.getParameter(r.UNPACK_SKIP_PIXELS),dt=e.getParameter(r.UNPACK_SKIP_ROWS);e.pixelStorei(r.UNPACK_ROW_LENGTH,b.width);for(let P=0,Z=ct.length;P<Z;P++){const q=ct[P],ft=Math.floor(q.start/4),ot=Math.ceil(q.count/4),ht=ft%b.width,Ft=Math.floor(ft/b.width),Qt=ot,rt=1;e.pixelStorei(r.UNPACK_SKIP_PIXELS,ht),e.pixelStorei(r.UNPACK_SKIP_ROWS,Ft),e.texSubImage2D(r.TEXTURE_2D,0,ht,Ft,Qt,rt,z,it,b.data)}R.clearUpdateRanges(),e.pixelStorei(r.UNPACK_ROW_LENGTH,$),e.pixelStorei(r.UNPACK_SKIP_PIXELS,J),e.pixelStorei(r.UNPACK_SKIP_ROWS,dt)}}function lt(R,b,z){let it=r.TEXTURE_2D;(b.isDataArrayTexture||b.isCompressedArrayTexture)&&(it=r.TEXTURE_2D_ARRAY),b.isData3DTexture&&(it=r.TEXTURE_3D);const Q=se(R,b),ct=b.source;e.bindTexture(it,R.__webglTexture,r.TEXTURE0+z);const _t=n.get(ct);if(ct.version!==_t.__version||Q===!0){if(e.activeTexture(r.TEXTURE0+z),(typeof ImageBitmap<"u"&&b.image instanceof ImageBitmap)===!1){const rt=ae.getPrimaries(ae.workingColorSpace),Ot=b.colorSpace===Ri?null:ae.getPrimaries(b.colorSpace),Jt=b.colorSpace===Ri||rt===Ot?r.NONE:r.BROWSER_DEFAULT_WEBGL;e.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,b.flipY),e.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),e.pixelStorei(r.UNPACK_COLORSPACE_CONVERSION_WEBGL,Jt)}e.pixelStorei(r.UNPACK_ALIGNMENT,b.unpackAlignment);let J=M(b.image,!1,i.maxTextureSize);J=zt(b,J);const dt=s.convert(b.format,b.colorSpace),P=s.convert(b.type);let Z=A(b.internalFormat,dt,P,b.normalized,b.colorSpace,b.isVideoTexture);ee(it,b);let q;const ft=b.mipmaps,ot=b.isVideoTexture!==!0,ht=_t.__version===void 0||Q===!0,Ft=ct.dataReady,Qt=T(b,J);if(b.isDepthTexture)Z=v(b.format===Ci,b.type),ht&&(ot?e.texStorage2D(r.TEXTURE_2D,1,Z,J.width,J.height):e.texImage2D(r.TEXTURE_2D,0,Z,J.width,J.height,0,dt,P,null));else if(b.isDataTexture)if(ft.length>0){ot&&ht&&e.texStorage2D(r.TEXTURE_2D,Qt,Z,ft[0].width,ft[0].height);for(let rt=0,Ot=ft.length;rt<Ot;rt++)q=ft[rt],ot?Ft&&e.texSubImage2D(r.TEXTURE_2D,rt,0,0,q.width,q.height,dt,P,q.data):e.texImage2D(r.TEXTURE_2D,rt,Z,q.width,q.height,0,dt,P,q.data);b.generateMipmaps=!1}else ot?(ht&&e.texStorage2D(r.TEXTURE_2D,Qt,Z,J.width,J.height),Ft&&ut(b,J,dt,P)):e.texImage2D(r.TEXTURE_2D,0,Z,J.width,J.height,0,dt,P,J.data);else if(b.isCompressedTexture)if(b.isCompressedArrayTexture){ot&&ht&&e.texStorage3D(r.TEXTURE_2D_ARRAY,Qt,Z,ft[0].width,ft[0].height,J.depth);for(let rt=0,Ot=ft.length;rt<Ot;rt++)if(q=ft[rt],b.format!==Un)if(dt!==null)if(ot){if(Ft)if(b.layerUpdates.size>0){const Jt=Hh(q.width,q.height,b.format,b.type);for(const bt of b.layerUpdates){const Se=q.data.subarray(bt*Jt/q.data.BYTES_PER_ELEMENT,(bt+1)*Jt/q.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(r.TEXTURE_2D_ARRAY,rt,0,0,bt,q.width,q.height,1,dt,Se)}}else e.compressedTexSubImage3D(r.TEXTURE_2D_ARRAY,rt,0,0,0,q.width,q.height,J.depth,dt,q.data)}else e.compressedTexImage3D(r.TEXTURE_2D_ARRAY,rt,Z,q.width,q.height,J.depth,0,q.data,0,0);else Dt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ot?Ft&&e.texSubImage3D(r.TEXTURE_2D_ARRAY,rt,0,0,0,q.width,q.height,J.depth,dt,P,q.data):e.texImage3D(r.TEXTURE_2D_ARRAY,rt,Z,q.width,q.height,J.depth,0,dt,P,q.data);b.layerUpdates.size>0&&b.clearLayerUpdates()}else{ot&&ht&&e.texStorage2D(r.TEXTURE_2D,Qt,Z,ft[0].width,ft[0].height);for(let rt=0,Ot=ft.length;rt<Ot;rt++)q=ft[rt],b.format!==Un?dt!==null?ot?Ft&&e.compressedTexSubImage2D(r.TEXTURE_2D,rt,0,0,q.width,q.height,dt,q.data):e.compressedTexImage2D(r.TEXTURE_2D,rt,Z,q.width,q.height,0,q.data):Dt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ot?Ft&&e.texSubImage2D(r.TEXTURE_2D,rt,0,0,q.width,q.height,dt,P,q.data):e.texImage2D(r.TEXTURE_2D,rt,Z,q.width,q.height,0,dt,P,q.data)}else if(b.isDataArrayTexture)if(ot){if(ht&&e.texStorage3D(r.TEXTURE_2D_ARRAY,Qt,Z,J.width,J.height,J.depth),Ft)if(b.layerUpdates.size>0){const rt=Hh(J.width,J.height,b.format,b.type);for(const Ot of b.layerUpdates){const Jt=J.data.subarray(Ot*rt/J.data.BYTES_PER_ELEMENT,(Ot+1)*rt/J.data.BYTES_PER_ELEMENT);e.texSubImage3D(r.TEXTURE_2D_ARRAY,0,0,0,Ot,J.width,J.height,1,dt,P,Jt)}b.clearLayerUpdates()}else e.texSubImage3D(r.TEXTURE_2D_ARRAY,0,0,0,0,J.width,J.height,J.depth,dt,P,J.data)}else e.texImage3D(r.TEXTURE_2D_ARRAY,0,Z,J.width,J.height,J.depth,0,dt,P,J.data);else if(b.isData3DTexture)ot?(ht&&e.texStorage3D(r.TEXTURE_3D,Qt,Z,J.width,J.height,J.depth),Ft&&e.texSubImage3D(r.TEXTURE_3D,0,0,0,0,J.width,J.height,J.depth,dt,P,J.data)):e.texImage3D(r.TEXTURE_3D,0,Z,J.width,J.height,J.depth,0,dt,P,J.data);else if(b.isFramebufferTexture){if(ht)if(ot)e.texStorage2D(r.TEXTURE_2D,Qt,Z,J.width,J.height);else{let rt=J.width,Ot=J.height;for(let Jt=0;Jt<Qt;Jt++)e.texImage2D(r.TEXTURE_2D,Jt,Z,rt,Ot,0,dt,P,null),rt>>=1,Ot>>=1}}else if(b.isHTMLTexture){if("texElementImage2D"in r){const rt=r.canvas;if(rt.hasAttribute("layoutsubtree")||rt.setAttribute("layoutsubtree","true"),J.parentNode!==rt){rt.appendChild(J),u.add(b),rt.onpaint=Ot=>{const Jt=Ot.changedElements;for(const bt of u)Jt.includes(bt.image)&&(bt.needsUpdate=!0)},rt.requestPaint();return}if(r.texElementImage2D.length===3)r.texElementImage2D(r.TEXTURE_2D,r.RGBA8,J);else{const Jt=r.RGBA,bt=r.RGBA,Se=r.UNSIGNED_BYTE;r.texElementImage2D(r.TEXTURE_2D,0,Jt,bt,Se,J)}r.texParameteri(r.TEXTURE_2D,r.TEXTURE_MIN_FILTER,r.LINEAR),r.texParameteri(r.TEXTURE_2D,r.TEXTURE_WRAP_S,r.CLAMP_TO_EDGE),r.texParameteri(r.TEXTURE_2D,r.TEXTURE_WRAP_T,r.CLAMP_TO_EDGE)}}else if(ft.length>0){if(ot&&ht){const rt=Wt(ft[0]);e.texStorage2D(r.TEXTURE_2D,Qt,Z,rt.width,rt.height)}for(let rt=0,Ot=ft.length;rt<Ot;rt++)q=ft[rt],ot?Ft&&e.texSubImage2D(r.TEXTURE_2D,rt,0,0,dt,P,q):e.texImage2D(r.TEXTURE_2D,rt,Z,dt,P,q);b.generateMipmaps=!1}else if(ot){if(ht){const rt=Wt(J);e.texStorage2D(r.TEXTURE_2D,Qt,Z,rt.width,rt.height)}Ft&&e.texSubImage2D(r.TEXTURE_2D,0,0,0,dt,P,J)}else e.texImage2D(r.TEXTURE_2D,0,Z,dt,P,J);S(b)&&b.mipmapsAutoUpdate===!0&&y(it),_t.__version=ct.version,b.onUpdate&&b.onUpdate(b)}R.__version=b.version}function Et(R,b,z){if(b.image.length!==6)return;const it=se(R,b),Q=b.source;e.bindTexture(r.TEXTURE_CUBE_MAP,R.__webglTexture,r.TEXTURE0+z);const ct=n.get(Q);if(Q.version!==ct.__version||it===!0){e.activeTexture(r.TEXTURE0+z);const _t=ae.getPrimaries(ae.workingColorSpace),$=b.colorSpace===Ri?null:ae.getPrimaries(b.colorSpace),J=b.colorSpace===Ri||_t===$?r.NONE:r.BROWSER_DEFAULT_WEBGL;e.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,b.flipY),e.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),e.pixelStorei(r.UNPACK_ALIGNMENT,b.unpackAlignment),e.pixelStorei(r.UNPACK_COLORSPACE_CONVERSION_WEBGL,J);const dt=b.isCompressedTexture||b.image[0].isCompressedTexture,P=b.image[0]&&b.image[0].isDataTexture,Z=[];for(let bt=0;bt<6;bt++)!dt&&!P?Z[bt]=M(b.image[bt],!0,i.maxCubemapSize):Z[bt]=P?b.image[bt].image:b.image[bt],Z[bt]=zt(b,Z[bt]);const q=Z[0],ft=s.convert(b.format,b.colorSpace),ot=s.convert(b.type);let ht=A(b.internalFormat,ft,ot,b.normalized,b.colorSpace);const Ft=b.isVideoTexture!==!0,Qt=ct.__version===void 0||it===!0,rt=Q.dataReady;let Ot=T(b,q);ee(r.TEXTURE_CUBE_MAP,b);let Jt;if(b.isDepthTexture){if(ht=v(b.format===Ci,b.type),Qt)if(Ft)e.texStorage2D(r.TEXTURE_CUBE_MAP,1,ht,q.width,q.height);else for(let bt=0;bt<6;bt++)e.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+bt,0,ht,q.width,q.height,0,ft,ot,null)}else if(dt){Ft&&Qt&&e.texStorage2D(r.TEXTURE_CUBE_MAP,Ot,ht,q.width,q.height);for(let bt=0;bt<6;bt++){Jt=Z[bt].mipmaps;for(let Se=0;Se<Jt.length;Se++){const $e=Jt[Se];b.format!==Un?ft!==null?Ft?rt&&e.compressedTexSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+bt,Se,0,0,$e.width,$e.height,ft,$e.data):e.compressedTexImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+bt,Se,ht,$e.width,$e.height,0,$e.data):Dt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Ft?rt&&e.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+bt,Se,0,0,$e.width,$e.height,ft,ot,$e.data):e.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+bt,Se,ht,$e.width,$e.height,0,ft,ot,$e.data)}}}else{if(Jt=b.mipmaps,Ft&&Qt){Jt.length>0&&Ot++;const bt=Wt(Z[0]);e.texStorage2D(r.TEXTURE_CUBE_MAP,Ot,ht,bt.width,bt.height)}for(let bt=0;bt<6;bt++)if(P){Ft?rt&&e.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+bt,0,0,0,Z[bt].width,Z[bt].height,ft,ot,Z[bt].data):e.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+bt,0,ht,Z[bt].width,Z[bt].height,0,ft,ot,Z[bt].data);for(let Se=0;Se<Jt.length;Se++){const gi=Jt[Se].image[bt].image;Ft?rt&&e.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+bt,Se+1,0,0,gi.width,gi.height,ft,ot,gi.data):e.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+bt,Se+1,ht,gi.width,gi.height,0,ft,ot,gi.data)}}else{Ft?rt&&e.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+bt,0,0,0,ft,ot,Z[bt]):e.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+bt,0,ht,ft,ot,Z[bt]);for(let Se=0;Se<Jt.length;Se++){const $e=Jt[Se];Ft?rt&&e.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+bt,Se+1,0,0,ft,ot,$e.image[bt]):e.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+bt,Se+1,ht,ft,ot,$e.image[bt])}}}S(b)&&b.mipmapsAutoUpdate===!0&&y(r.TEXTURE_CUBE_MAP),ct.__version=Q.version,b.onUpdate&&b.onUpdate(b)}R.__version=b.version}function vt(R,b,z,it,Q,ct){const _t=s.convert(z.format,z.colorSpace),$=s.convert(z.type),J=A(z.internalFormat,_t,$,z.normalized,z.colorSpace),dt=n.get(b),P=n.get(z);if(P.__renderTarget=b,!dt.__hasExternalTextures){const Z=Math.max(1,b.width>>ct),q=Math.max(1,b.height>>ct);Q===r.TEXTURE_3D||Q===r.TEXTURE_2D_ARRAY?e.texImage3D(Q,ct,J,Z,q,b.depth,0,_t,$,null):e.texImage2D(Q,ct,J,Z,q,0,_t,$,null)}e.bindFramebuffer(r.FRAMEBUFFER,R),gt(b)?o.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,it,Q,P.__webglTexture,0,Ee(b)):(Q===r.TEXTURE_2D||Q>=r.TEXTURE_CUBE_MAP_POSITIVE_X&&Q<=r.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&r.framebufferTexture2D(r.FRAMEBUFFER,it,Q,P.__webglTexture,ct),e.bindFramebuffer(r.FRAMEBUFFER,null)}function $t(R,b,z){if(r.bindRenderbuffer(r.RENDERBUFFER,R),b.depthBuffer){const it=b.depthTexture,Q=it&&it.isDepthTexture?it.type:null,ct=v(b.stencilBuffer,Q),_t=b.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT;gt(b)?o.renderbufferStorageMultisampleEXT(r.RENDERBUFFER,Ee(b),ct,b.width,b.height):z?r.renderbufferStorageMultisample(r.RENDERBUFFER,Ee(b),ct,b.width,b.height):r.renderbufferStorage(r.RENDERBUFFER,ct,b.width,b.height),r.framebufferRenderbuffer(r.FRAMEBUFFER,_t,r.RENDERBUFFER,R)}else{const it=b.textures;for(let Q=0;Q<it.length;Q++){const ct=it[Q],_t=s.convert(ct.format,ct.colorSpace),$=s.convert(ct.type),J=A(ct.internalFormat,_t,$,ct.normalized,ct.colorSpace);gt(b)?o.renderbufferStorageMultisampleEXT(r.RENDERBUFFER,Ee(b),J,b.width,b.height):z?r.renderbufferStorageMultisample(r.RENDERBUFFER,Ee(b),J,b.width,b.height):r.renderbufferStorage(r.RENDERBUFFER,J,b.width,b.height)}}r.bindRenderbuffer(r.RENDERBUFFER,null)}function Ut(R,b,z){const it=b.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(r.FRAMEBUFFER,R),!(b.depthTexture&&b.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");const Q=n.get(b.depthTexture);Q.__renderTarget=b;const ct=it?b.depthTexture.image[0]:b.depthTexture.image;(!Q.__webglTexture||ct.width!==b.width||ct.height!==b.height)&&(ct.width=b.width,ct.height=b.height,b.depthTexture.needsUpdate=!0),it?yt(b.depthTexture,0):Mt(b.depthTexture,0);const _t=Q.__webglTexture,$=Ee(b),J=it?r.TEXTURE_CUBE_MAP_POSITIVE_X+z:r.TEXTURE_2D,dt=b.depthTexture.format===Ci?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT;if(b.depthTexture.format===Ni)gt(b)?o.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,dt,J,_t,0,$):r.framebufferTexture2D(r.FRAMEBUFFER,dt,J,_t,0);else if(b.depthTexture.format===Ci)gt(b)?o.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,dt,J,_t,0,$):r.framebufferTexture2D(r.FRAMEBUFFER,dt,J,_t,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function re(R){const b=n.get(R),z=R.isWebGLCubeRenderTarget===!0;if(b.__boundDepthTexture!==R.depthTexture){const it=R.depthTexture;if(b.__depthDisposeCallback&&b.__depthDisposeCallback(),it){const Q=()=>{delete b.__boundDepthTexture,delete b.__depthDisposeCallback,it.removeEventListener("dispose",Q)};it.addEventListener("dispose",Q),b.__depthDisposeCallback=Q}b.__boundDepthTexture=it}if(R.depthTexture&&!b.__autoAllocateDepthBuffer)if(z)for(let it=0;it<6;it++)Ut(b.__webglFramebuffer[it],R,it);else R.texture.mipmaps.length>0?Ut(b.__webglFramebuffer[0],R,0):Ut(b.__webglFramebuffer,R,0);else if(z){b.__webglDepthbuffer=[];for(let it=0;it<6;it++)if(e.bindFramebuffer(r.FRAMEBUFFER,b.__webglFramebuffer[it]),b.__webglDepthbuffer[it]===void 0)b.__webglDepthbuffer[it]=r.createRenderbuffer(),$t(b.__webglDepthbuffer[it],R,!1);else{const Q=R.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,ct=b.__webglDepthbuffer[it];r.bindRenderbuffer(r.RENDERBUFFER,ct),r.framebufferRenderbuffer(r.FRAMEBUFFER,Q,r.RENDERBUFFER,ct)}}else if(R.texture.mipmaps.length>0?e.bindFramebuffer(r.FRAMEBUFFER,b.__webglFramebuffer[0]):e.bindFramebuffer(r.FRAMEBUFFER,b.__webglFramebuffer),b.__webglDepthbuffer===void 0)b.__webglDepthbuffer=r.createRenderbuffer(),$t(b.__webglDepthbuffer,R,!1);else{const Q=R.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,ct=b.__webglDepthbuffer;r.bindRenderbuffer(r.RENDERBUFFER,ct),r.framebufferRenderbuffer(r.FRAMEBUFFER,Q,r.RENDERBUFFER,ct)}e.bindFramebuffer(r.FRAMEBUFFER,null)}function oe(R,b,z){const it=n.get(R);b!==void 0&&vt(it.__webglFramebuffer,R,R.texture,r.COLOR_ATTACHMENT0,r.TEXTURE_2D,0),z!==void 0&&re(R)}function me(R){const b=R.texture,z=n.get(R),it=n.get(b);R.addEventListener("dispose",O),D(R);const Q=R.textures,ct=R.isWebGLCubeRenderTarget===!0,_t=Q.length>1;if(_t||(it.__webglTexture===void 0&&(it.__webglTexture=r.createTexture()),it.__version=b.version,a.memory.textures++),ct){z.__webglFramebuffer=[];for(let $=0;$<6;$++)if(b.mipmaps.length>0){z.__webglFramebuffer[$]=[];for(let J=0;J<b.mipmaps.length;J++)z.__webglFramebuffer[$][J]=r.createFramebuffer()}else z.__webglFramebuffer[$]=r.createFramebuffer()}else{if(b.mipmaps.length>0){z.__webglFramebuffer=[];for(let $=0;$<b.mipmaps.length;$++)z.__webglFramebuffer[$]=r.createFramebuffer()}else z.__webglFramebuffer=r.createFramebuffer();if(_t)for(let $=0,J=Q.length;$<J;$++){const dt=n.get(Q[$]);dt.__webglTexture===void 0&&(dt.__webglTexture=r.createTexture(),a.memory.textures++)}if(R.samples>0&&gt(R)===!1){z.__webglMultisampledFramebuffer=r.createFramebuffer(),z.__webglColorRenderbuffer=[],e.bindFramebuffer(r.FRAMEBUFFER,z.__webglMultisampledFramebuffer);for(let $=0;$<Q.length;$++){const J=Q[$];z.__webglColorRenderbuffer[$]=r.createRenderbuffer(),r.bindRenderbuffer(r.RENDERBUFFER,z.__webglColorRenderbuffer[$]);const dt=s.convert(J.format,J.colorSpace),P=s.convert(J.type),Z=A(J.internalFormat,dt,P,J.normalized,J.colorSpace,R.isXRRenderTarget===!0),q=Ee(R);r.renderbufferStorageMultisample(r.RENDERBUFFER,q,Z,R.width,R.height),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+$,r.RENDERBUFFER,z.__webglColorRenderbuffer[$])}r.bindRenderbuffer(r.RENDERBUFFER,null),R.depthBuffer&&(z.__webglDepthRenderbuffer=r.createRenderbuffer(),$t(z.__webglDepthRenderbuffer,R,!0)),e.bindFramebuffer(r.FRAMEBUFFER,null)}}if(ct){e.bindTexture(r.TEXTURE_CUBE_MAP,it.__webglTexture),ee(r.TEXTURE_CUBE_MAP,b);for(let $=0;$<6;$++)if(b.mipmaps.length>0)for(let J=0;J<b.mipmaps.length;J++)vt(z.__webglFramebuffer[$][J],R,b,r.COLOR_ATTACHMENT0,r.TEXTURE_CUBE_MAP_POSITIVE_X+$,J);else vt(z.__webglFramebuffer[$],R,b,r.COLOR_ATTACHMENT0,r.TEXTURE_CUBE_MAP_POSITIVE_X+$,0);S(b)?y(r.TEXTURE_CUBE_MAP):b.mipmaps.length>0&&r.texParameteri(r.TEXTURE_CUBE_MAP,r.TEXTURE_MAX_LEVEL,b.mipmaps.length-1),e.unbindTexture()}else if(_t){for(let $=0,J=Q.length;$<J;$++){const dt=Q[$],P=n.get(dt);let Z=r.TEXTURE_2D;(R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(Z=R.isWebGL3DRenderTarget?r.TEXTURE_3D:r.TEXTURE_2D_ARRAY),e.bindTexture(Z,P.__webglTexture),ee(Z,dt),vt(z.__webglFramebuffer,R,dt,r.COLOR_ATTACHMENT0+$,Z,0),S(dt)&&y(Z)}e.unbindTexture()}else{let $=r.TEXTURE_2D;if((R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&($=R.isWebGL3DRenderTarget?r.TEXTURE_3D:r.TEXTURE_2D_ARRAY),e.bindTexture($,it.__webglTexture),ee($,b),b.mipmaps.length>0)for(let J=0;J<b.mipmaps.length;J++)vt(z.__webglFramebuffer[J],R,b,r.COLOR_ATTACHMENT0,$,J);else vt(z.__webglFramebuffer,R,b,r.COLOR_ATTACHMENT0,$,0);S(b)?y($):b.mipmaps.length>0&&r.texParameteri($,r.TEXTURE_MAX_LEVEL,b.mipmaps.length-1),e.unbindTexture()}R.depthBuffer&&re(R)}function F(R){const b=R.textures;for(let z=0,it=b.length;z<it;z++){const Q=b[z];if(S(Q)&&Q.mipmapsAutoUpdate===!0){const ct=E(R),_t=n.get(Q).__webglTexture;e.bindTexture(ct,_t),y(ct),e.unbindTexture()}}}const He=[];function ie(R){if(R.samples>0){if(gt(R)===!1){const b=R.textures,z=R.width,it=R.height;let Q=r.COLOR_BUFFER_BIT;const ct=R.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,_t=n.get(R),$=b.length>1;if($)for(let dt=0;dt<b.length;dt++)e.bindFramebuffer(r.FRAMEBUFFER,_t.__webglMultisampledFramebuffer),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+dt,r.RENDERBUFFER,null),e.bindFramebuffer(r.FRAMEBUFFER,_t.__webglFramebuffer),r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0+dt,r.TEXTURE_2D,null,0);e.bindFramebuffer(r.READ_FRAMEBUFFER,_t.__webglMultisampledFramebuffer),R.texture.mipmaps.length>0?e.bindFramebuffer(r.DRAW_FRAMEBUFFER,_t.__webglFramebuffer[0]):e.bindFramebuffer(r.DRAW_FRAMEBUFFER,_t.__webglFramebuffer);for(let dt=0;dt<b.length;dt++){if(R.resolveDepthBuffer&&(R.depthBuffer&&(Q|=r.DEPTH_BUFFER_BIT),R.stencilBuffer&&R.resolveStencilBuffer&&(Q|=r.STENCIL_BUFFER_BIT)),$){r.framebufferRenderbuffer(r.READ_FRAMEBUFFER,r.COLOR_ATTACHMENT0,r.RENDERBUFFER,_t.__webglColorRenderbuffer[dt]);const P=n.get(b[dt]).__webglTexture;r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0,r.TEXTURE_2D,P,0)}r.blitFramebuffer(0,0,z,it,0,0,z,it,Q,r.NEAREST),l===!0&&(He.length=0,He.push(r.COLOR_ATTACHMENT0+dt),R.depthBuffer&&R.storeMultisampledDepthBuffer===!1&&He.push(ct),r.invalidateFramebuffer(r.READ_FRAMEBUFFER,He))}if(e.bindFramebuffer(r.READ_FRAMEBUFFER,null),e.bindFramebuffer(r.DRAW_FRAMEBUFFER,null),$)for(let dt=0;dt<b.length;dt++){e.bindFramebuffer(r.FRAMEBUFFER,_t.__webglMultisampledFramebuffer),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+dt,r.RENDERBUFFER,_t.__webglColorRenderbuffer[dt]);const P=n.get(b[dt]).__webglTexture;e.bindFramebuffer(r.FRAMEBUFFER,_t.__webglFramebuffer),r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0+dt,r.TEXTURE_2D,P,0)}e.bindFramebuffer(r.DRAW_FRAMEBUFFER,_t.__webglMultisampledFramebuffer)}else if(R.depthBuffer&&R.storeMultisampledDepthBuffer===!1&&l){const b=R.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT;r.invalidateFramebuffer(r.DRAW_FRAMEBUFFER,[b])}}}function Ee(R){return Math.min(i.maxSamples,R.samples)}function gt(R){const b=n.get(R);return R.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&b.__useRenderToTexture!==!1}function ke(R){const b=a.render.frame;h.get(R)!==b&&(h.set(R,b),R.update())}function zt(R,b){const z=R.colorSpace,it=R.format,Q=R.type;return R.isCompressedTexture===!0||R.isVideoTexture===!0||z!==yn&&z!==Ri&&(ae.getTransfer(z)===be?(it!==Un||Q!==vn)&&Dt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Vt("WebGLTextures: Unsupported texture color space:",z)),b}function Wt(R){return typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement?(c.width=R.naturalWidth||R.width,c.height=R.naturalHeight||R.height):typeof VideoFrame<"u"&&R instanceof VideoFrame?(c.width=R.displayWidth,c.height=R.displayHeight):(c.width=R.width,c.height=R.height),c}this.allocateTextureUnit=Ht,this.resetTextureUnits=j,this.getTextureUnits=et,this.setTextureUnits=At,this.setTexture2D=Mt,this.setTexture2DArray=Rt,this.setTexture3D=kt,this.setTextureCube=yt,this.rebindTextures=oe,this.setupRenderTarget=me,this.updateRenderTargetMipmap=F,this.updateMultisampleRenderTarget=ie,this.setupDepthRenderbuffer=re,this.setupFrameBufferTexture=vt,this.useMultisampledRTT=gt,this.dispose=H}function Lv(r,t){function e(n,i=Ri){let s;const a=ae.getTransfer(i);if(n===vn)return r.UNSIGNED_BYTE;if(n===Wl)return r.UNSIGNED_SHORT_4_4_4_4;if(n===Xl)return r.UNSIGNED_SHORT_5_5_5_1;if(n===Uu)return r.UNSIGNED_INT_5_9_9_9_REV;if(n===Fu)return r.UNSIGNED_INT_10F_11F_11F_REV;if(n===Nu)return r.BYTE;if(n===Du)return r.SHORT;if(n===mr)return r.UNSIGNED_SHORT;if(n===Vl)return r.INT;if(n===Zn)return r.UNSIGNED_INT;if(n===En)return r.FLOAT;if(n===Qn)return r.HALF_FLOAT;if(n===Ou)return r.ALPHA;if(n===ku)return r.RGB;if(n===Un)return r.RGBA;if(n===Ni)return r.DEPTH_COMPONENT;if(n===Ci)return r.DEPTH_STENCIL;if(n===ql)return r.RED;if(n===Yl)return r.RED_INTEGER;if(n===Xi)return r.RG;if(n===Kl)return r.RG_INTEGER;if(n===$l)return r.RGBA_INTEGER;if(n===_a||n===xa||n===va||n===Ma)if(a===be)if(s=t.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(n===_a)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===xa)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===va)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Ma)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=t.get("WEBGL_compressed_texture_s3tc"),s!==null){if(n===_a)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===xa)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===va)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Ma)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Qo||n===jo||n===tl||n===el)if(s=t.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(n===Qo)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===jo)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===tl)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===el)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===nl||n===il||n===sl||n===rl||n===al||n===ba||n===ol)if(s=t.get("WEBGL_compressed_texture_etc"),s!==null){if(n===nl||n===il)return a===be?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(n===sl)return a===be?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC;if(n===rl)return s.COMPRESSED_R11_EAC;if(n===al)return s.COMPRESSED_SIGNED_R11_EAC;if(n===ba)return s.COMPRESSED_RG11_EAC;if(n===ol)return s.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===ll||n===cl||n===hl||n===ul||n===dl||n===fl||n===pl||n===ml||n===gl||n===_l||n===xl||n===vl||n===Ml||n===yl)if(s=t.get("WEBGL_compressed_texture_astc"),s!==null){if(n===ll)return a===be?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===cl)return a===be?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===hl)return a===be?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===ul)return a===be?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===dl)return a===be?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===fl)return a===be?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===pl)return a===be?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===ml)return a===be?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===gl)return a===be?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===_l)return a===be?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===xl)return a===be?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===vl)return a===be?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Ml)return a===be?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===yl)return a===be?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Sl||n===bl||n===wl)if(s=t.get("EXT_texture_compression_bptc"),s!==null){if(n===Sl)return a===be?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===bl)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===wl)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Tl||n===El||n===wa||n===Al)if(s=t.get("EXT_texture_compression_rgtc"),s!==null){if(n===Tl)return s.COMPRESSED_RED_RGTC1_EXT;if(n===El)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===wa)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Al)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Rs?r.UNSIGNED_INT_24_8:r[n]!==void 0?r[n]:null}return{convert:e}}const Pv=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Iv=`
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

}`;class Nv{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){const n=new od(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){const e=t.cameras[0].viewport,n=new Yi({vertexShader:Pv,fragmentShader:Iv,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new St(new we(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class Dv extends Ui{constructor(t,e){super();const n=this;let i=null,s=1,a=null,o="local-floor",l=1,c=null,h=null,u=null,d=null,f=null,p=null;const _=typeof XRWebGLBinding<"u",g=new Nv,m={},M=e.getContextAttributes();let S=null,y=null;const E=[],A=[],v=new st;let T=null,D=null;const L=new mn;L.viewport=new Te;const I=new mn;I.viewport=new Te;const O=[L,I],V=new I0;let N=null,H=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(K){let Mt=E[K];return Mt===void 0&&(Mt=new lo,E[K]=Mt),Mt.getTargetRaySpace()},this.getControllerGrip=function(K){let Mt=E[K];return Mt===void 0&&(Mt=new lo,E[K]=Mt),Mt.getGripSpace()},this.getHand=function(K){let Mt=E[K];return Mt===void 0&&(Mt=new lo,E[K]=Mt),Mt.getHandSpace()};function Y(K){const Mt=A.indexOf(K.inputSource);if(Mt===-1)return;const Rt=E[Mt];Rt!==void 0&&(Rt.update(K.inputSource,K.frame,c||a),Rt.dispatchEvent({type:K.type,data:K.inputSource}))}function k(){i.removeEventListener("select",Y),i.removeEventListener("selectstart",Y),i.removeEventListener("selectend",Y),i.removeEventListener("squeeze",Y),i.removeEventListener("squeezestart",Y),i.removeEventListener("squeezeend",Y),i.removeEventListener("end",k),i.removeEventListener("inputsourceschange",nt);for(let K=0;K<E.length;K++){const Mt=A[K];Mt!==null&&(A[K]=null,E[K].disconnect(Mt))}N=null,H=null,g.reset();for(const K in m)delete m[K];if(t.setRenderTarget(S),f=null,d=null,u=null,i=null,y=null,Ht.stop(),n.isPresenting=!1,t.setPixelRatio(T),t.setSize(v.width,v.height,!1),D!==null){const K=D.camera;K.fov=D.fov,K.zoom=D.zoom,K.updateProjectionMatrix(),D=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(K){s=K,n.isPresenting===!0&&Dt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(K){o=K,n.isPresenting===!0&&Dt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(K){c=K},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return u===null&&_&&(u=new XRWebGLBinding(i,e)),u},this.getFrame=function(){return p},this.getSession=function(){return i},this.setSession=async function(K){if(i=K,i!==null){if(S=t.getRenderTarget(),i.addEventListener("select",Y),i.addEventListener("selectstart",Y),i.addEventListener("selectend",Y),i.addEventListener("squeeze",Y),i.addEventListener("squeezestart",Y),i.addEventListener("squeezeend",Y),i.addEventListener("end",k),i.addEventListener("inputsourceschange",nt),M.xrCompatible!==!0&&await e.makeXRCompatible(),T=t.getPixelRatio(),t.getSize(v),_&&"createProjectionLayer"in XRWebGLBinding.prototype){let Rt=null,kt=null,yt=null;M.depth&&(yt=M.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,Rt=M.stencil?Ci:Ni,kt=M.stencil?Rs:Zn);const Bt={colorFormat:e.RGBA8,depthFormat:yt,scaleFactor:s};u=this.getBinding(),d=u.createProjectionLayer(Bt),i.updateRenderState({layers:[d]}),t.setPixelRatio(1),t.setSize(d.textureWidth,d.textureHeight,!1),y=new Jn(d.textureWidth,d.textureHeight,{format:Un,type:vn,depthTexture:new Ls(d.textureWidth,d.textureHeight,kt,void 0,void 0,void 0,void 0,void 0,void 0,Rt),stencilBuffer:M.stencil,colorSpace:t.outputColorSpace,samples:M.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{const Rt={antialias:M.antialias,alpha:!0,depth:M.depth,stencil:M.stencil,framebufferScaleFactor:s};f=new XRWebGLLayer(i,e,Rt),i.updateRenderState({baseLayer:f}),t.setPixelRatio(1),t.setSize(f.framebufferWidth,f.framebufferHeight,!1),y=new Jn(f.framebufferWidth,f.framebufferHeight,{format:Un,type:vn,colorSpace:t.outputColorSpace,stencilBuffer:M.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await i.requestReferenceSpace(o),Ht.setContext(i),Ht.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function nt(K){for(let Mt=0;Mt<K.removed.length;Mt++){const Rt=K.removed[Mt],kt=A.indexOf(Rt);kt>=0&&(A[kt]=null,E[kt].disconnect(Rt))}for(let Mt=0;Mt<K.added.length;Mt++){const Rt=K.added[Mt];let kt=A.indexOf(Rt);if(kt===-1){for(let Bt=0;Bt<E.length;Bt++)if(Bt>=A.length){A.push(Rt),kt=Bt;break}else if(A[Bt]===null){A[Bt]=Rt,kt=Bt;break}if(kt===-1)break}const yt=E[kt];yt&&yt.connect(Rt)}}function X(K,Mt){Mt===null?K.matrixWorld.copy(K.matrix):K.matrixWorld.multiplyMatrices(Mt.matrixWorld,K.matrix),K.matrixWorldInverse.copy(K.matrixWorld).invert()}this.updateCamera=function(K){if(i===null)return;let Mt=K.near,Rt=K.far;g.texture!==null&&(g.depthNear>0&&(Mt=g.depthNear),g.depthFar>0&&(Rt=g.depthFar)),V.near=I.near=L.near=Mt,V.far=I.far=L.far=Rt,(N!==V.near||H!==V.far)&&(i.updateRenderState({depthNear:V.near,depthFar:V.far}),N=V.near,H=V.far),V.layers.mask=K.layers.mask|6,L.layers.mask=V.layers.mask&-5,I.layers.mask=V.layers.mask&-3;const kt=K.parent,yt=V.cameras;X(V,kt);for(let Bt=0;Bt<yt.length;Bt++)X(yt[Bt],kt);V.projectionMatrix.copy(L.projectionMatrix),V.projectionMatrixInverse.copy(L.projectionMatrixInverse),D===null&&K.isPerspectiveCamera&&(D={camera:K,fov:K.fov,zoom:K.zoom}),j(K,V,kt)};function j(K,Mt,Rt){Rt===null?K.matrix.copy(Mt.matrixWorld):(K.matrix.copy(Rt.matrixWorld),K.matrix.invert(),K.matrix.multiply(Mt.matrixWorld)),K.matrix.decompose(K.position,K.quaternion,K.scale),K.updateMatrixWorld(!0),K.projectionMatrix.copy(Mt.projectionMatrix),K.projectionMatrixInverse.copy(Mt.projectionMatrixInverse),K.isPerspectiveCamera&&(K.fov=Cs*2*Math.atan(1/K.projectionMatrix.elements[5]),K.zoom=1)}this.getCamera=function(){return V},this.getFoveation=function(){if(!(d===null&&f===null))return l},this.setFoveation=function(K){l=K,d!==null&&(d.fixedFoveation=K),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=K)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(V)},this.getCameraTexture=function(K){return m[K]};let et=null;function At(K,Mt){if(h=Mt.getViewerPose(c||a),p=Mt,h!==null){const Rt=h.views;f!==null&&(t.setRenderTargetFramebuffer(y,f.framebuffer),t.setRenderTarget(y));let kt=!1;Rt.length!==V.cameras.length&&(V.cameras.length=0,kt=!0);for(let Gt=0;Gt<Rt.length;Gt++){const ee=Rt[Gt];let se=null;if(f!==null)se=f.getViewport(ee);else{const ut=u.getViewSubImage(d,ee);se=ut.viewport,Gt===0&&(t.setRenderTargetTextures(y,ut.colorTexture,ut.depthStencilTexture),t.setRenderTarget(y))}let tt=O[Gt];tt===void 0&&(tt=new mn,tt.layers.enable(Gt),tt.viewport=new Te,O[Gt]=tt),tt.matrix.fromArray(ee.transform.matrix),tt.matrix.decompose(tt.position,tt.quaternion,tt.scale),tt.projectionMatrix.fromArray(ee.projectionMatrix),tt.projectionMatrixInverse.copy(tt.projectionMatrix).invert(),tt.viewport.set(se.x,se.y,se.width,se.height),Gt===0&&(V.matrix.copy(tt.matrix),V.matrix.decompose(V.position,V.quaternion,V.scale)),kt===!0&&V.cameras.push(tt)}const yt=i.enabledFeatures;if(yt&&yt.includes("depth-sensing")&&i.depthUsage=="gpu-optimized"&&_){u=n.getBinding();const Gt=u.getDepthInformation(Rt[0]);Gt&&Gt.isValid&&Gt.texture&&g.init(Gt,i.renderState)}if(yt&&yt.includes("camera-access")&&_){t.state.unbindTexture(),u=n.getBinding();for(let Gt=0;Gt<Rt.length;Gt++){const ee=Rt[Gt].camera;if(ee){let se=m[ee];se||(se=new od,m[ee]=se);const tt=u.getCameraImage(ee);se.sourceTexture=tt}}}}for(let Rt=0;Rt<E.length;Rt++){const kt=A[Rt],yt=E[Rt];kt!==null&&yt!==void 0&&yt.update(kt,Mt,c||a)}et&&et(K,Mt),Mt.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:Mt}),p=null}const Ht=new Ad;Ht.setAnimationLoop(At),this.setAnimationLoop=function(K){et=K},this.dispose=function(){}}}const Uv=new Kt,Od=new qt;Od.set(-1,0,0,0,1,0,0,0,1);function Fv(r,t){function e(g,m){g.matrixAutoUpdate===!0&&g.updateMatrix(),m.value.copy(g.matrix)}function n(g,m){m.color.getRGB(g.fogColor.value,vd(r)),m.isFog?(g.fogNear.value=m.near,g.fogFar.value=m.far):m.isFogExp2&&(g.fogDensity.value=m.density)}function i(g,m,M,S,y){m.isNodeMaterial?m.uniformsNeedUpdate=!1:m.isMeshBasicMaterial?s(g,m):m.isMeshLambertMaterial?(s(g,m),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)):m.isMeshToonMaterial?(s(g,m),u(g,m)):m.isMeshPhongMaterial?(s(g,m),h(g,m),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)):m.isMeshStandardMaterial?(s(g,m),d(g,m),m.isMeshPhysicalMaterial&&f(g,m,y)):m.isMeshMatcapMaterial?(s(g,m),p(g,m)):m.isMeshDepthMaterial?s(g,m):m.isMeshDistanceMaterial?(s(g,m),_(g,m)):m.isMeshNormalMaterial?s(g,m):m.isLineBasicMaterial?(a(g,m),m.isLineDashedMaterial&&o(g,m)):m.isPointsMaterial?l(g,m,M,S):m.isSpriteMaterial?c(g,m):m.isShadowMaterial?(g.color.value.copy(m.color),g.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function s(g,m){g.opacity.value=m.opacity,m.color&&g.diffuse.value.copy(m.color),m.emissive&&g.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(g.map.value=m.map,e(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,e(m.alphaMap,g.alphaMapTransform)),m.bumpMap&&(g.bumpMap.value=m.bumpMap,e(m.bumpMap,g.bumpMapTransform),g.bumpScale.value=m.bumpScale,m.side===gn&&(g.bumpScale.value*=-1)),m.normalMap&&(g.normalMap.value=m.normalMap,e(m.normalMap,g.normalMapTransform),g.normalScale.value.copy(m.normalScale),m.side===gn&&g.normalScale.value.negate()),m.displacementMap&&(g.displacementMap.value=m.displacementMap,e(m.displacementMap,g.displacementMapTransform),g.displacementScale.value=m.displacementScale,g.displacementBias.value=m.displacementBias),m.emissiveMap&&(g.emissiveMap.value=m.emissiveMap,e(m.emissiveMap,g.emissiveMapTransform)),m.specularMap&&(g.specularMap.value=m.specularMap,e(m.specularMap,g.specularMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest);const M=t.get(m),S=M.envMap,y=M.envMapRotation;S&&(g.envMap.value=S,g.envMapRotation.value.setFromMatrix4(Uv.makeRotationFromEuler(y)).transpose(),S.isCubeTexture&&S.isRenderTargetTexture===!1&&g.envMapRotation.value.premultiply(Od),g.reflectivity.value=m.reflectivity,g.ior.value=m.ior,g.refractionRatio.value=m.refractionRatio),m.lightMap&&(g.lightMap.value=m.lightMap,g.lightMapIntensity.value=m.lightMapIntensity,e(m.lightMap,g.lightMapTransform)),m.aoMap&&(g.aoMap.value=m.aoMap,g.aoMapIntensity.value=m.aoMapIntensity,e(m.aoMap,g.aoMapTransform))}function a(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,m.map&&(g.map.value=m.map,e(m.map,g.mapTransform))}function o(g,m){g.dashSize.value=m.dashSize,g.totalSize.value=m.dashSize+m.gapSize,g.scale.value=m.scale}function l(g,m,M,S){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.size.value=m.size*M,g.scale.value=S*.5,m.map&&(g.map.value=m.map,e(m.map,g.uvTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,e(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function c(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.rotation.value=m.rotation,m.map&&(g.map.value=m.map,e(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,e(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function h(g,m){g.specular.value.copy(m.specular),g.shininess.value=Math.max(m.shininess,1e-4)}function u(g,m){m.gradientMap&&(g.gradientMap.value=m.gradientMap)}function d(g,m){g.metalness.value=m.metalness,m.metalnessMap&&(g.metalnessMap.value=m.metalnessMap,e(m.metalnessMap,g.metalnessMapTransform)),g.roughness.value=m.roughness,m.roughnessMap&&(g.roughnessMap.value=m.roughnessMap,e(m.roughnessMap,g.roughnessMapTransform)),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)}function f(g,m,M){g.ior.value=m.ior,m.diffuseRoughness>0&&(g.diffuseRoughness.value=m.diffuseRoughness,m.diffuseRoughnessMap&&(g.diffuseRoughnessMap.value=m.diffuseRoughnessMap,e(m.diffuseRoughnessMap,g.diffuseRoughnessMapTransform))),m.sheen>0&&(g.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),g.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(g.sheenColorMap.value=m.sheenColorMap,e(m.sheenColorMap,g.sheenColorMapTransform)),m.sheenRoughnessMap&&(g.sheenRoughnessMap.value=m.sheenRoughnessMap,e(m.sheenRoughnessMap,g.sheenRoughnessMapTransform))),m.clearcoat>0&&(g.clearcoat.value=m.clearcoat,g.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(g.clearcoatMap.value=m.clearcoatMap,e(m.clearcoatMap,g.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,e(m.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(g.clearcoatNormalMap.value=m.clearcoatNormalMap,e(m.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===gn&&g.clearcoatNormalScale.value.negate())),m.dispersion>0&&(g.dispersion.value=m.dispersion),m.retroreflectivity>0&&(g.retroreflectivity.value=m.retroreflectivity),m.iridescence>0&&(g.iridescence.value=m.iridescence,g.iridescenceIOR.value=m.iridescenceIOR,g.iridescenceThicknessMinimum.value=m.iridescenceThicknessMinimum,g.iridescenceThicknessMaximum.value=m.iridescenceThicknessMaximum,m.iridescenceMap&&(g.iridescenceMap.value=m.iridescenceMap,e(m.iridescenceMap,g.iridescenceMapTransform)),m.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=m.iridescenceThicknessMap,e(m.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),m.transmission>0&&(g.transmission.value=m.transmission,g.transmissionSamplerMap.value=M.texture,g.transmissionSamplerSize.value.set(M.width,M.height),m.transmissionMap&&(g.transmissionMap.value=m.transmissionMap,e(m.transmissionMap,g.transmissionMapTransform)),g.thickness.value=m.thickness,m.thicknessMap&&(g.thicknessMap.value=m.thicknessMap,e(m.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=m.attenuationDistance,g.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(g.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(g.anisotropyMap.value=m.anisotropyMap,e(m.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=m.specularIntensity,g.specularColor.value.copy(m.specularColor),m.specularColorMap&&(g.specularColorMap.value=m.specularColorMap,e(m.specularColorMap,g.specularColorMapTransform)),m.specularIntensityMap&&(g.specularIntensityMap.value=m.specularIntensityMap,e(m.specularIntensityMap,g.specularIntensityMapTransform))}function p(g,m){m.matcap&&(g.matcap.value=m.matcap)}function _(g,m){const M=t.get(m).light;g.referencePosition.value.setFromMatrixPosition(M.matrixWorld),g.nearDistance.value=M.shadow.camera.near,g.farDistance.value=M.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:i}}function Ov(r,t,e,n){let i={},s={};function a(M,S){const y=S.program;n.uniformBlockBinding(M,y,i[M.id])}function o(M,S){let y=i[M.id];y===void 0&&(p(M),y=l(M),i[M.id]=y,M.addEventListener("dispose",g));const E=S.program;n.updateUBOMapping(M,E);const A=t.render.frame;s[M.id]!==A&&(c(M),s[M.id]=A)}function l(M){const S=r.createBuffer(),y=M.__size,E=M.usage;return r.bindBuffer(r.UNIFORM_BUFFER,S),r.bufferData(r.UNIFORM_BUFFER,y,E),r.bindBuffer(r.UNIFORM_BUFFER,null),S}function c(M){const S=i[M.id],y=M.uniforms,E=M.__cache;r.bindBuffer(r.UNIFORM_BUFFER,S);for(let A=0,v=y.length;A<v;A++){const T=y[A];if(Array.isArray(T))for(let D=0,L=T.length;D<L;D++)h(T[D],A,D,E);else h(T,A,0,E)}r.bindBuffer(r.UNIFORM_BUFFER,null)}function h(M,S,y,E){if(d(M,S,y,E)===!0){const A=M.__offset,v=M.value;if(Array.isArray(v)){let T=0;for(let D=0;D<v.length;D++){const L=v[D],I=_(L,!0);u(L,M.__data,T),T+=I.storage/Float32Array.BYTES_PER_ELEMENT}}else u(v,M.__data,0);r.bufferSubData(r.UNIFORM_BUFFER,A,M.__data)}}function u(M,S,y){typeof M=="number"||typeof M=="boolean"?S[y]=M:M.isMatrix3?(S[y]=M.elements[0],S[y+1]=M.elements[1],S[y+2]=M.elements[2],S[y+3]=0,S[y+4]=M.elements[3],S[y+5]=M.elements[4],S[y+6]=M.elements[5],S[y+7]=0,S[y+8]=M.elements[6],S[y+9]=M.elements[7],S[y+10]=M.elements[8],S[y+11]=0):ArrayBuffer.isView(M)?S.set(M.subarray(0,S.length-y),y):M.toArray(S,y)}function d(M,S,y,E){const A=M.value,v=S+"_"+y;if(Array.isArray(A)){E[v]===void 0&&(E[v]=[]);const T=E[v];let D=!1;for(let L=0;L<A.length;L++)f(A[L],T,L)===!0&&(D=!0);return D}return f(A,E,v)}function f(M,S,y){if(S[y]===void 0)return typeof M=="number"||typeof M=="boolean"?S[y]=M:ArrayBuffer.isView(M)?S[y]=M.slice():S[y]=M.clone(),!0;{const E=S[y];if(typeof M=="number"||typeof M=="boolean"){if(E!==M)return S[y]=M,!0}else{if(ArrayBuffer.isView(M))return!0;if(E.equals(M)===!1)return E.copy(M),!0}}return!1}function p(M){const S=M.uniforms;let y=0;const E=16;for(let v=0,T=S.length;v<T;v++){const D=Array.isArray(S[v])?S[v]:[S[v]];for(let L=0,I=D.length;L<I;L++){const O=D[L],V=Array.isArray(O.value)?O.value:[O.value],N=Array.isArray(S[v])||Array.isArray(O.value);let H=y;for(let k=0,nt=V.length;k<nt;k++){const X=V[k],j=_(X,N),et=y%E,At=et%j.boundary,Ht=et+At;y+=At,Ht!==0&&E-Ht<j.storage&&(y+=E-Ht),k===0&&(H=y),y+=j.storage}const Y=O.type==="int"?Int32Array:O.type==="uint"?Uint32Array:Float32Array;O.__data=new Y((y-H)/Float32Array.BYTES_PER_ELEMENT),O.__offset=H}}const A=y%E;return A>0&&(y+=E-A),M.__size=y,M.__cache={},this}function _(M,S){const y={boundary:0,storage:0};return typeof M=="number"||typeof M=="boolean"?(y.boundary=4,y.storage=4):M.isVector2?(y.boundary=8,y.storage=8):M.isVector3||M.isColor?(y.boundary=16,y.storage=12):M.isVector4?(y.boundary=16,y.storage=16):M.isMatrix3?(y.boundary=16,y.storage=48):M.isMatrix4?(y.boundary=16,y.storage=64):M.isTexture?Dt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(M)?(y.boundary=16,y.storage=M.byteLength):Dt("WebGLRenderer: Unsupported uniform value type.",M),S===!0&&(y.boundary=16,y.storage=Math.ceil(y.storage/16)*16),y}function g(M){const S=M.target;S.removeEventListener("dispose",g),r.deleteBuffer(i[S.id]),delete i[S.id],delete s[S.id]}function m(){for(const M in i)r.deleteBuffer(i[M]);i={},s={}}return{bind:a,update:o,dispose:m}}const kv=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]);let Gn=null;function Bv(){return Gn===null&&(Gn=new nc(kv,16,16,Xi,Qn),Gn.name="DFG_LUT",Gn.minFilter=tn,Gn.magFilter=tn,Gn.wrapS=Yn,Gn.wrapT=Yn,Gn.generateMipmaps=!1,Gn.needsUpdate=!0),Gn}class zv{constructor(t={}){const{canvas:e=Nf(),context:n=null,depth:i=!0,stencil:s=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:d=!1,outputBufferType:f=vn}=t;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=n.getContextAttributes().alpha}else p=a;const _=f,g=new Set([$l,Kl,Yl]),m=new Set([vn,Zn,mr,Rs,Wl,Xl]),M=new Uint32Array(4),S=new Int32Array(4),y={textures:[],min:[],max:[],resolution:[]};let E=null,A=null;const v=[],T=[];let D=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=pi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const L=this;let I=!1,O=null,V=null,N=null,H=null;this._outputColorSpace=ge;let Y=0,k=0,nt=null,X=-1,j=null;const et=new Te,At=new Te;let Ht=null;const K=new Lt(0);let Mt=0,Rt=e.width,kt=e.height,yt=1,Bt=null,Le=null;const Gt=new Te(0,0,Rt,kt),ee=new Te(0,0,Rt,kt);let se=!1;const tt=new Sr,ut=new sc;let lt=!1,Et=!1;const vt=new Kt,$t=new C,Ut=new Te,re={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let oe=!1;function me(){return nt===null?yt:1}let F=n;function He(w,U){return e.getContext(w,U)}let ie,Ee,gt,ke,zt,Wt,R,b,z,it,Q,ct,_t,$,J,dt,P,Z,q,ft,ot,ht,Ft;try{const w={alpha:!0,depth:i,stencil:s,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${Hl}`),e.addEventListener("webglcontextlost",Ot,!1),e.addEventListener("webglcontextrestored",Jt,!1),e.addEventListener("webglcontextcreationerror",bt,!1),F===null){const U="webgl2";if(F=He(U,w),F===null)throw He(U)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Qt()}catch(w){throw e.removeEventListener("webglcontextlost",Ot,!1),e.removeEventListener("webglcontextrestored",Jt,!1),e.removeEventListener("webglcontextcreationerror",bt,!1),Vt("WebGLRenderer: "+w.message),w}function Qt(){ie=new V_(F),ie.init(),ot=new Lv(F,ie),Ee=new I_(F,ie,t,ot),gt=new Rv(F,ie),Ee.reversedDepthBuffer&&d&&gt.buffers.depth.setReversed(!0),V=F.createFramebuffer(),N=F.createFramebuffer(),H=F.createFramebuffer(),ke=new q_(F),zt=new pv,Wt=new Cv(F,ie,gt,zt,Ee,ot,ke),R=new G_(L),b=new K0(F),ht=new L_(F,b),z=new W_(F,b,ke,ht),it=new K_(F,z,b,ht,ke),Z=new Y_(F,Ee,Wt),J=new N_(zt),Q=new fv(L,R,ie,Ee,ht,J),ct=new Fv(L,zt),_t=new gv,$=new Sv(ie),P=new C_(L,R,gt,it,p,l),dt=new Av(L,it,Ee),Ft=new Ov(F,ke,Ee,gt),q=new P_(F,ie,ke),ft=new X_(F,ie,ke),ke.programs=Q.programs,L.capabilities=Ee,L.extensions=ie,L.properties=zt,L.renderLists=_t,L.shadowMap=dt,L.state=gt,L.info=ke}_!==vn&&(D=new J_(_,e.width,e.height,o,i,s));const rt=new Dv(L,F);this.xr=rt,this.getContext=function(){return F},this.getContextAttributes=function(){return F.getContextAttributes()},this.forceContextLoss=function(){const w=ie.get("WEBGL_lose_context");w&&w.loseContext()},this.forceContextRestore=function(){const w=ie.get("WEBGL_lose_context");w&&w.restoreContext()},this.getPixelRatio=function(){return yt},this.setPixelRatio=function(w){w!==void 0&&(yt=w,this.setSize(Rt,kt,!1))},this.getSize=function(w){return w.set(Rt,kt)},this.setSize=function(w,U,W=!0){if(rt.isPresenting){Dt("WebGLRenderer: Can't change size while VR device is presenting.");return}Rt=w,kt=U,e.width=Math.floor(w*yt),e.height=Math.floor(U*yt),W===!0&&(e.style.width=w+"px",e.style.height=U+"px"),D!==null&&D.setSize(e.width,e.height),this.setViewport(0,0,w,U)},this.getDrawingBufferSize=function(w){return w.set(Rt*yt,kt*yt).floor()},this.setDrawingBufferSize=function(w,U,W){Rt=w,kt=U,yt=W,e.width=Math.floor(w*W),e.height=Math.floor(U*W),this.setViewport(0,0,w,U)},this.setEffects=function(w){if(_===vn){Vt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(w){for(let U=0;U<w.length;U++)if(w[U].isOutputPass===!0){Dt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}D.setEffects(w||[])},this.getCurrentViewport=function(w){return w.copy(et)},this.getViewport=function(w){return w.copy(Gt)},this.setViewport=function(w,U,W,B){w.isVector4?Gt.set(w.x,w.y,w.z,w.w):Gt.set(w,U,W,B),gt.viewport(et.copy(Gt).multiplyScalar(me()).round())},this.getScissor=function(w){return w.copy(ee)},this.setScissor=function(w,U,W,B){w.isVector4?ee.set(w.x,w.y,w.z,w.w):ee.set(w,U,W,B),gt.scissor(At.copy(ee).multiplyScalar(me()).round())},this.getScissorTest=function(){return se},this.setScissorTest=function(w){gt.setScissorTest(se=w)},this.setOpaqueSort=function(w){Bt=w},this.setTransparentSort=function(w){Le=w},this.getClearColor=function(w){return w.copy(P.getClearColor())},this.setClearColor=function(){P.setClearColor(...arguments)},this.getClearAlpha=function(){return P.getClearAlpha()},this.setClearAlpha=function(){P.setClearAlpha(...arguments)},this.clear=function(w=!0,U=!0,W=!0){let B=0;if(w){let G=!1;if(nt!==null){const xt=nt.texture.format;G=g.has(xt)}if(G){const xt=nt.texture.type,Ct=m.has(xt),pt=P.getClearColor(),Tt=P.getClearAlpha(),Nt=pt.r,Yt=pt.g,le=pt.b;Ct?(M[0]=Nt,M[1]=Yt,M[2]=le,M[3]=Tt,F.clearBufferuiv(F.COLOR,0,M)):(S[0]=Nt,S[1]=Yt,S[2]=le,S[3]=Tt,F.clearBufferiv(F.COLOR,0,S))}else B|=F.COLOR_BUFFER_BIT}U&&(B|=F.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),W&&(B|=F.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),B!==0&&F.clear(B)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(w){w.setRenderer(this),O=w},this.dispose=function(){e.removeEventListener("webglcontextlost",Ot,!1),e.removeEventListener("webglcontextrestored",Jt,!1),e.removeEventListener("webglcontextcreationerror",bt,!1),P.dispose(),_t.dispose(),$.dispose(),Wt.dispose(),zt.dispose(),R.dispose(),it.dispose(),z.dispose(),ht.dispose(),Ft.dispose(),Q.dispose(),rt.dispose(),rt.removeEventListener("sessionstart",Lc),rt.removeEventListener("sessionend",Pc),Fi.stop()};function Ot(w){w.preventDefault(),Aa("WebGLRenderer: Context Lost."),I=!0}function Jt(){Aa("WebGLRenderer: Context Restored."),I=!1;const w=ke.autoReset,U=dt.enabled,W=dt.autoUpdate,B=dt.needsUpdate,G=dt.type;Qt(),ke.autoReset=w,dt.enabled=U,dt.autoUpdate=W,dt.needsUpdate=B,dt.type=G}function bt(w){Vt("WebGLRenderer: A WebGL context could not be created. Reason: ",w.statusMessage)}function Se(w){const U=w.target;U.removeEventListener("dispose",Se),$e(U)}function $e(w){gi(w),zt.remove(w)}function gi(w){const U=zt.get(w).programs;U!==void 0&&(U.forEach(function(W){Q.releaseProgram(W)}),w.isShaderMaterial&&Q.releaseShaderCache(w))}this.renderBufferDirect=function(w,U,W,B,G,xt){U===null&&(U=re);const Ct=G.isMesh&&G.matrixWorld.determinantAffine()<0,pt=Kd(w,U,W,B,G);gt.setMaterial(B,Ct);let Tt=W.index,Nt=1;if(B.wireframe===!0){if(Tt=z.getWireframeAttribute(W),Tt===void 0)return;Nt=2}const Yt=W.drawRange,le=W.attributes.position;let Pt=Yt.start*Nt,ce=(Yt.start+Yt.count)*Nt;xt!==null&&(Pt=Math.max(Pt,xt.start*Nt),ce=Math.min(ce,(xt.start+xt.count)*Nt)),Tt!==null?(Pt=Math.max(Pt,0),ce=Math.min(ce,Tt.count)):le!=null&&(Pt=Math.max(Pt,0),ce=Math.min(ce,le.count));const Ge=ce-Pt;if(Ge<0||Ge===1/0)return;ht.setup(G,B,pt,W,Tt);let Re,Ae=q;if(Tt!==null&&(Re=b.get(Tt),Ae=ft,Ae.setIndex(Re)),G.isMesh)B.wireframe===!0?(gt.setLineWidth(B.wireframeLinewidth*me()),Ae.setMode(F.LINES)):Ae.setMode(F.TRIANGLES);else if(G.isLine){let nn=B.linewidth;nn===void 0&&(nn=1),gt.setLineWidth(nn*me()),G.isLineSegments?Ae.setMode(F.LINES):G.isLineLoop?Ae.setMode(F.LINE_LOOP):Ae.setMode(F.LINE_STRIP)}else G.isPoints?Ae.setMode(F.POINTS):G.isSprite&&Ae.setMode(F.TRIANGLES);if(G.isBatchedMesh)if(ie.get("WEBGL_multi_draw"))Ae.renderMultiDraw(G._multiDrawStarts,G._multiDrawCounts,G._multiDrawCount);else{const nn=G._multiDrawStarts,It=G._multiDrawCounts,on=G._multiDrawCount,_e=Tt?b.get(Tt).bytesPerElement:1,Oi=zt.get(B).currentProgram.getUniforms();for(let sn=0;sn<on;sn++)Oi.setValue(F,"_gl_DrawID",sn),Ae.render(nn[sn]/_e,It[sn])}else if(G.isInstancedMesh)Ae.renderInstances(Pt,Ge,G.count);else if(W.isInstancedBufferGeometry){const nn=W._maxInstanceCount!==void 0?W._maxInstanceCount:1/0,It=Math.min(W.instanceCount,nn);Ae.renderInstances(Pt,Ge,It)}else Ae.render(Pt,Ge)};function Cc(w,U,W,B){O!==null&&w.isNodeMaterial&&O.setObject(B,w),lt===!0&&J.setState(w,W,!1),w.transparent===!0&&w.side===dn&&w.forceSinglePass===!1?(w.side=gn,w.needsUpdate=!0,ks(w,U,B),w.side=Pi,w.needsUpdate=!0,ks(w,U,B),w.side=dn):ks(w,U,B)}this.compile=function(w,U,W=null){W===null&&(W=w),O!==null&&O.renderStart(w,U,W),A=$.get(W),A.init(U),T.push(A),W.traverseVisible(function(G){G.isLight&&G.layers.test(U.layers)&&(A.pushLight(G),G.castShadow&&A.pushShadow(G))}),w!==W&&w.traverseVisible(function(G){G.isLight&&G.layers.test(U.layers)&&(A.pushLight(G),G.castShadow&&A.pushShadow(G))}),A.setupLights(),O!==null&&O.updateLights(A.state.lightsArray),Et=this.localClippingEnabled,lt=J.init(this.clippingPlanes,Et),lt===!0&&J.setGlobalState(this.clippingPlanes,U),O!==null&&dt.render(A.state.shadowsArray,W,U);const B=new Set;return w.traverse(function(G){if(!(G.isMesh||G.isPoints||G.isLine||G.isSprite))return;const xt=G.material;if(xt)if(Array.isArray(xt))for(let Ct=0;Ct<xt.length;Ct++){const pt=xt[Ct];Cc(pt,W,U,G),B.add(pt)}else Cc(xt,W,U,G),B.add(xt)}),A=T.pop(),O!==null&&O.renderEnd(),B},this.compileAsync=function(w,U,W=null){const B=this.compile(w,U,W);return new Promise(G=>{function xt(){if(B.forEach(function(Ct){const Tt=zt.get(Ct).currentProgram;(Tt===void 0||Tt.isReady())&&B.delete(Ct)}),B.size===0){G(w);return}setTimeout(xt,10)}ie.get("KHR_parallel_shader_compile")!==null?xt():setTimeout(xt,10)})};let Za=null;function qd(w){Za&&Za(w)}function Lc(){Fi.stop()}function Pc(){Fi.start()}const Fi=new Ad;Fi.setAnimationLoop(qd),typeof self<"u"&&Fi.setContext(self),this.setAnimationLoop=function(w){Za=w,rt.setAnimationLoop(w),w===null?Fi.stop():Fi.start()},rt.addEventListener("sessionstart",Lc),rt.addEventListener("sessionend",Pc),this.render=function(w,U){if(U!==void 0&&U.isCamera!==!0){Vt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(I===!0)return;O!==null&&O.renderStart(w,U);const W=rt.enabled===!0&&rt.isPresenting===!0,B=D!==null&&(nt===null||W)&&D.begin(L,nt);if(w.matrixWorldAutoUpdate===!0&&w.updateMatrixWorld(),U.parent===null&&U.matrixWorldAutoUpdate===!0&&U.updateMatrixWorld(),rt.enabled===!0&&rt.isPresenting===!0&&(D===null||D.isCompositing()===!1)&&(rt.cameraAutoUpdate===!0&&rt.updateCamera(U),U=rt.getCamera()),w.isScene===!0&&w.onBeforeRender(L,w,U,nt),A=$.get(w,T.length),A.init(U),A.state.textureUnits=Wt.getTextureUnits(),T.push(A),vt.multiplyMatrices(U.projectionMatrix,U.matrixWorldInverse),U.isArrayCamera?ut.setFromArrayCamera(U):tt.setFromProjectionMatrix(vt,Fn,U.reversedDepth),Et=this.localClippingEnabled,lt=J.init(this.clippingPlanes,Et),E=_t.get(w,v.length),E.init(),v.push(E),this.info.render.frame++,rt.enabled===!0&&rt.isPresenting===!0){const Ct=L.xr.getDepthSensingMesh();Ct!==null&&Qa(Ct,U,-1/0,L.sortObjects)}Qa(w,U,0,L.sortObjects),E.finish(),O!==null&&O.updateLights(A.state.lightsArray),L.sortObjects===!0&&E.sort(Bt,Le),oe=rt.enabled===!1||rt.isPresenting===!1||rt.hasDepthSensing()===!1,oe&&P.addToRenderList(E,w),this.info.autoReset===!0&&this.info.reset(),lt===!0&&J.beginShadows();const G=A.state.shadowsArray;if(dt.render(G,w,U),lt===!0&&J.endShadows(),(B&&D.hasRenderPass())===!1){const Ct=E.opaque,pt=E.transmissive;if(A.setupLights(),U.isArrayCamera){const Tt=U.cameras;if(pt.length>0)for(let Nt=0,Yt=Tt.length;Nt<Yt;Nt++){const le=Tt[Nt];Nc(Ct,pt,w,le)}oe&&P.render(w);for(let Nt=0,Yt=Tt.length;Nt<Yt;Nt++){const le=Tt[Nt];Ic(E,w,le,le.viewport)}}else pt.length>0&&Nc(Ct,pt,w,U),oe&&P.render(w),Ic(E,w,U)}nt!==null&&k===0&&(Wt.updateMultisampleRenderTarget(nt),Wt.updateRenderTargetMipmap(nt)),B&&D.end(L),w.isScene===!0&&w.onAfterRender(L,w,U),ht.resetDefaultState(),X=-1,j=null,T.pop(),T.length>0?(A=T[T.length-1],Wt.setTextureUnits(A.state.textureUnits),lt===!0&&J.setGlobalState(L.clippingPlanes,A.state.camera)):A=null,v.pop(),v.length>0?E=v[v.length-1]:E=null,O!==null&&O.renderEnd()};function Qa(w,U,W,B){if(w.visible===!1)return;if(w.layers.test(U.layers)){if(w.isGroup)W=w.renderOrder;else if(w.isLOD)w.autoUpdate===!0&&w.update(U);else if(w.isLight)A.pushLight(w),w.castShadow&&A.pushShadow(w);else if(w.isSprite){const Ct=U.isArrayCamera?ut:tt;if(!w.frustumCulled||w.intersectsFrustum(Ct)){B&&Ut.setFromMatrixPosition(w.matrixWorld).applyMatrix4(vt);const pt=it.update(w),Tt=w.material;Tt.visible&&E.push(w,pt,Tt,W,Ut.z,null,U)}}else if(w.isMesh||w.isLine||w.isPoints){const Ct=U.isArrayCamera?ut:tt;if(!w.frustumCulled||w.intersectsFrustum(Ct)){const pt=it.update(w),Tt=w.material;if(B&&(w.boundingSphere!==void 0?(w.boundingSphere===null&&w.computeBoundingSphere(),Ut.copy(w.boundingSphere.center)):(pt.boundingSphere===null&&pt.computeBoundingSphere(),Ut.copy(pt.boundingSphere.center)),Ut.applyMatrix4(w.matrixWorld).applyMatrix4(vt)),Array.isArray(Tt)){const Nt=pt.groups;for(let Yt=0,le=Nt.length;Yt<le;Yt++){const Pt=Nt[Yt],ce=Tt[Pt.materialIndex];ce&&ce.visible&&E.push(w,pt,ce,W,Ut.z,Pt,U)}}else Tt.visible&&E.push(w,pt,Tt,W,Ut.z,null,U)}}}const xt=w.children;for(let Ct=0,pt=xt.length;Ct<pt;Ct++)Qa(xt[Ct],U,W,B)}function Ic(w,U,W,B){const{opaque:G,transmissive:xt,transparent:Ct}=w;A.setupLightsView(W),lt===!0&&J.setGlobalState(L.clippingPlanes,W),B&&gt.viewport(et.copy(B)),G.length>0&&Pr(G,U,W),xt.length>0&&Pr(xt,U,W),Ct.length>0&&Pr(Ct,U,W),gt.buffers.depth.setTest(!0),gt.buffers.depth.setMask(!0),gt.buffers.color.setMask(!0),gt.setPolygonOffset(!1)}function Nc(w,U,W,B){if((W.isScene===!0?W.overrideMaterial:null)!==null)return;if(A.state.transmissionRenderTarget[B.id]===void 0){const Pt=ie.has("EXT_color_buffer_half_float")||ie.has("EXT_color_buffer_float");A.state.transmissionRenderTarget[B.id]=new Jn(1,1,{generateMipmaps:!0,type:Pt?Qn:vn,minFilter:Kn,samples:Math.max(4,Ee.samples),stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:ae.workingColorSpace})}const xt=A.state.transmissionRenderTarget[B.id],Ct=B.viewport||et;xt.setSize(Ct.z*L.transmissionResolutionScale,Ct.w*L.transmissionResolutionScale);const pt=L.getRenderTarget(),Tt=L.getActiveCubeFace(),Nt=L.getActiveMipmapLevel();L.setRenderTarget(xt),L.getClearColor(K),Mt=L.getClearAlpha(),Mt<1&&L.setClearColor(16777215,.5),L.clear(),oe&&P.render(W);const Yt=L.toneMapping;L.toneMapping=pi;const le=B.viewport;if(B.viewport!==void 0&&(B.viewport=void 0),A.setupLightsView(B),lt===!0&&J.setGlobalState(L.clippingPlanes,B),Pr(w,W,B),Wt.updateMultisampleRenderTarget(xt),Wt.updateRenderTargetMipmap(xt),ie.has("WEBGL_multisampled_render_to_texture")===!1){let Pt=!1;for(let ce=0,Ge=U.length;ce<Ge;ce++){const Re=U[ce],{object:Ae,geometry:nn,material:It,group:on}=Re;if(It.side===dn&&Ae.layers.test(B.layers)){const _e=It.side;It.side=gn,It.needsUpdate=!0,Dc(Ae,W,B,nn,It,on),It.side=_e,It.needsUpdate=!0,Pt=!0}}Pt===!0&&(Wt.updateMultisampleRenderTarget(xt),Wt.updateRenderTargetMipmap(xt))}L.setRenderTarget(pt,Tt,Nt),L.setClearColor(K,Mt),le!==void 0&&(B.viewport=le),L.toneMapping=Yt}function Pr(w,U,W){const B=U.isScene===!0?U.overrideMaterial:null;for(let G=0,xt=w.length;G<xt;G++){const Ct=w[G],{object:pt,geometry:Tt,group:Nt}=Ct;let Yt=Ct.material;Yt.allowOverride===!0&&B!==null&&(Yt=B),pt.layers.test(W.layers)&&Dc(pt,U,W,Tt,Yt,Nt)}}function Dc(w,U,W,B,G,xt){O!==null&&G.isNodeMaterial&&O.setObject(w,G),w.onBeforeRender(L,U,W,B,G,xt),w.modelViewMatrix.multiplyMatrices(W.matrixWorldInverse,w.matrixWorld),w.normalMatrix.getNormalMatrix(w.modelViewMatrix),G.onBeforeRender(L,U,W,B,w,xt),G.transparent===!0&&G.side===dn&&G.forceSinglePass===!1?(G.side=gn,G.needsUpdate=!0,L.renderBufferDirect(W,U,B,G,w,xt),G.side=Pi,G.needsUpdate=!0,L.renderBufferDirect(W,U,B,G,w,xt),G.side=dn):L.renderBufferDirect(W,U,B,G,w,xt),w.onAfterRender(L,U,W,B,G,xt)}function Uc(w){let U=0;for(const W of w)W.texture!==null&&U++;return U}function ks(w,U,W){U.isScene!==!0&&(U=re);const B=zt.get(w),G=A.state.lights,xt=A.state.shadowsArray,Ct=G.state.version,pt=Q.getParameters(w,G.state,xt,U,W,A.state.lightProbeGridArray),Tt=Q.getProgramCacheKey(pt);let Nt=B.programs;B.environment=w.isMeshStandardMaterial||w.isMeshLambertMaterial||w.isMeshPhongMaterial?U.environment:null,B.fog=U.fog;const Yt=w.isMeshStandardMaterial||w.isMeshLambertMaterial&&!w.envMap||w.isMeshPhongMaterial&&!w.envMap;B.envMap=R.get(w.envMap||B.environment,Yt),B.envMapRotation=B.environment!==null&&w.envMap===null?U.environmentRotation:w.envMapRotation,Nt===void 0&&(w.addEventListener("dispose",Se),Nt=new Map,B.programs=Nt,B.programVariants=new Map);let le=Nt.get(Tt);if(le!==void 0){if(B.currentProgram===le&&B.lightsStateVersion===Ct)return Oc(w,pt),le}else pt.uniforms=Q.getUniforms(w),O!==null&&w.isNodeMaterial&&O.build(w,W,pt),w.onBeforeCompile(pt,L),le=Q.acquireProgram(pt,Tt),Nt.set(Tt,le),B.uniforms=pt.uniforms;const Pt=B.uniforms;return(!w.isShaderMaterial&&!w.isRawShaderMaterial||w.clipping===!0)&&(Pt.clippingPlanes=J.uniform),Oc(w,pt),B.needsLights=Jd(w),B.lightsStateVersion=Ct,B.needsLights&&(Pt.ambientLightColor.value=G.state.ambient,Pt.lightProbe.value=G.state.probe,Pt.sunLights.value=G.state.sun,Pt.sunLightShadows.value=G.state.sunShadow,Pt.directionalLights.value=G.state.directional,Pt.directionalLightShadows.value=G.state.directionalShadow,Pt.spotLights.value=G.state.spot,Pt.spotLightShadows.value=G.state.spotShadow,Pt.rectAreaLights.value=G.state.rectArea,Pt.ltc_1.value=G.state.rectAreaLTC1,Pt.ltc_2.value=G.state.rectAreaLTC2,Pt.pointLights.value=G.state.point,Pt.pointLightShadows.value=G.state.pointShadow,Pt.hemisphereLights.value=G.state.hemi,Pt.sunShadowMatrix.value=G.state.sunShadowMatrix,Pt.sunShadowCascade.value=G.state.sunShadowCascade,Pt.directionalShadowMatrix.value=G.state.directionalShadowMatrix,Pt.spotLightMatrix.value=G.state.spotLightMatrix,Pt.spotLightMap.value=G.state.spotLightMap,Pt.pointShadowMatrix.value=G.state.pointShadowMatrix),B.numLightProbeGrids=Uc(A.state.lightProbeGridArray),B.currentProgram=le,B.uniformsList=null,le}function Yd(w,U,W,B,G){const xt=zt.get(w),Ct=xt.currentProgram.id+","+B+","+G;let pt=xt.programVariants.get(Ct);return pt===void 0?(pt=ks(w,U,W),xt.programVariants.set(Ct,pt)):(xt.currentProgram=pt,xt.uniformsList=null,xt.outputColorSpace=B,xt.toneMapping=G),pt}function Fc(w){if(w.uniformsList===null){const U=w.currentProgram.getUniforms();w.uniformsList=ya.seqWithValue(U.seq,w.uniforms)}return w.uniformsList}function Oc(w,U){const W=zt.get(w);W.outputColorSpace=U.outputColorSpace,W.batching=U.batching,W.batchingColor=U.batchingColor,W.instancing=U.instancing,W.instancingColor=U.instancingColor,W.instancingMorph=U.instancingMorph,W.skinning=U.skinning,W.morphTargets=U.morphTargets,W.morphNormals=U.morphNormals,W.morphColors=U.morphColors,W.morphTargetsCount=U.morphTargetsCount,W.numClippingPlanes=U.numClippingPlanes,W.numIntersection=U.numClipIntersection,W.vertexAlphas=U.vertexAlphas,W.vertexTangents=U.vertexTangents,W.toneMapping=U.toneMapping}function Kd(w,U,W,B,G){U.isScene!==!0&&(U=re),Wt.resetTextureUnits();const xt=U.fog,Ct=B.isMeshStandardMaterial||B.isMeshLambertMaterial||B.isMeshPhongMaterial?U.environment:null,pt=nt===null?L.outputColorSpace:nt.isXRRenderTarget===!0?nt.texture.colorSpace:ae.workingColorSpace,Tt=B.isMeshStandardMaterial||B.isMeshLambertMaterial&&!B.envMap||B.isMeshPhongMaterial&&!B.envMap,Nt=R.get(B.envMap||Ct,Tt),Yt=B.vertexColors===!0&&!!W.attributes.color&&W.attributes.color.itemSize===4,le=!!W.attributes.tangent&&(!!B.normalMap||B.anisotropy>0),Pt=!!W.morphAttributes.position,ce=!!W.morphAttributes.normal,Ge=!!W.morphAttributes.color;let Re=pi;B.toneMapped&&(nt===null||nt.isXRRenderTarget===!0)&&(Re=L.toneMapping);const Ae=W.morphAttributes.position||W.morphAttributes.normal||W.morphAttributes.color,nn=Ae!==void 0?Ae.length:0,It=zt.get(B),on=A.state.lights;if(lt===!0&&(Et===!0||w!==j)){const De=w===j&&B.id===X;J.setState(B,w,De)}let _e=!1,Oi=!1;B.version===It.__version?It.needsLights&&It.lightsStateVersion!==on.state.version||G.isBatchedMesh&&It.batching===!1||!G.isBatchedMesh&&It.batching===!0||G.isBatchedMesh&&It.batchingColor===!0&&G._colorsTexture===null||G.isBatchedMesh&&It.batchingColor===!1&&G._colorsTexture!==null||G.isInstancedMesh&&It.instancing===!1||!G.isInstancedMesh&&It.instancing===!0||G.isSkinnedMesh&&It.skinning===!1||!G.isSkinnedMesh&&It.skinning===!0||G.isInstancedMesh&&It.instancingColor===!0&&G.instanceColor===null||G.isInstancedMesh&&It.instancingColor===!1&&G.instanceColor!==null||G.isInstancedMesh&&It.instancingMorph===!0&&G.morphTexture===null||G.isInstancedMesh&&It.instancingMorph===!1&&G.morphTexture!==null||It.envMap!==Nt||B.fog===!0&&It.fog!==xt||It.numClippingPlanes!==void 0&&(It.numClippingPlanes!==J.numPlanes||It.numIntersection!==J.numIntersection)||It.vertexAlphas!==Yt||It.vertexTangents!==le||It.morphTargets!==Pt||It.morphNormals!==ce||It.morphColors!==Ge||It.morphTargetsCount!==nn||It.numLightProbeGrids!==Uc(A.state.lightProbeGridArray)?_e=!0:(It.outputColorSpace!==pt||It.toneMapping!==Re)&&(Oi=!0):(_e=!0,It.__version=B.version);let sn=It.currentProgram;(_e===!0||Oi===!0)&&(sn=Oi===!0?Yd(B,U,G,pt,Re):ks(B,U,G),O&&B.isNodeMaterial&&O.onUpdateProgram(B,sn,It));let Ir=!1,_i=!1,ki=!1;const pe=sn.getUniforms(),Qe=It.uniforms;if(gt.useProgram(sn.program)&&(Ir=!0,_i=!0,ki=!0),B.id!==X&&(X=B.id,_i=!0),Ir||j!==w){gt.buffers.depth.getReversed()&&w.reversedDepth!==!0&&(w._reversedDepth=!0,w.updateProjectionMatrix()),pe.setValue(F,"projectionMatrix",w.projectionMatrix),pe.setValue(F,"viewMatrix",w.matrixWorldInverse);const Je=pe.map.cameraPosition;Je!==void 0&&Je.setValue(F,$t.setFromMatrixPosition(w.matrixWorld)),Ee.logarithmicDepthBuffer&&pe.setValue(F,"logDepthBufFC",2/(Math.log(w.far+1)/Math.LN2)),(B.isMeshPhongMaterial||B.isMeshToonMaterial||B.isMeshLambertMaterial||B.isMeshBasicMaterial||B.isMeshStandardMaterial||B.isShaderMaterial)&&pe.setValue(F,"isOrthographic",w.isOrthographicCamera===!0),j!==w&&(j=w,_i=!0,ki=!0)}if(It.needsLights&&(on.state.sunShadowMap.length>0&&pe.setValue(F,"sunShadowMap",on.state.sunShadowMap,Wt),on.state.directionalShadowMap.length>0&&pe.setValue(F,"directionalShadowMap",on.state.directionalShadowMap,Wt),on.state.spotShadowMap.length>0&&pe.setValue(F,"spotShadowMap",on.state.spotShadowMap,Wt),on.state.pointShadowMap.length>0&&pe.setValue(F,"pointShadowMap",on.state.pointShadowMap,Wt)),G.isSkinnedMesh){pe.setOptional(F,G,"bindMatrix"),pe.setOptional(F,G,"bindMatrixInverse");const De=G.skeleton;De&&(De.boneTexture===null&&De.computeBoneTexture(),pe.setValue(F,"boneTexture",De.boneTexture,Wt))}G.isBatchedMesh&&(pe.setOptional(F,G,"batchingTexture"),pe.setValue(F,"batchingTexture",G._matricesTexture,Wt),pe.setOptional(F,G,"batchingIdTexture"),pe.setValue(F,"batchingIdTexture",G._indirectTexture,Wt),pe.setOptional(F,G,"batchingColorTexture"),G._colorsTexture!==null&&pe.setValue(F,"batchingColorTexture",G._colorsTexture,Wt));const Cn=W.morphAttributes;if((Cn.position!==void 0||Cn.normal!==void 0||Cn.color!==void 0)&&Z.update(G,W,sn),(_i||It.receiveShadow!==G.receiveShadow)&&(It.receiveShadow=G.receiveShadow,pe.setValue(F,"receiveShadow",G.receiveShadow)),(B.isMeshStandardMaterial||B.isMeshLambertMaterial||B.isMeshPhongMaterial)&&B.envMap===null&&U.environment!==null&&(Qe.envMapIntensity.value=U.environmentIntensity),Qe.dfgLUT!==void 0&&(Qe.dfgLUT.value=Bv()),_i){if(pe.setValue(F,"toneMappingExposure",L.toneMappingExposure),It.needsLights&&$d(Qe,ki),xt&&B.fog===!0&&ct.refreshFogUniforms(Qe,xt),ct.refreshMaterialUniforms(Qe,B,yt,kt,A.state.transmissionRenderTarget[w.id]),It.needsLights&&It.numLightProbeGrids>0){const De=y;let Je=0;for(const ii of A.state.lightProbeGridArray)ii.texture!==null&&(De.textures[Je]=ii.texture,De.min[Je]=ii.boundingBox.min,De.max[Je]=ii.boundingBox.max,De.resolution[Je]=ii.resolution,Je++);for(const ii in De)De[ii].length=Je;Qe.probesSH.value=De.textures,Qe.probesMin.value=De.min,Qe.probesMax.value=De.max,Qe.probesResolution.value=De.resolution}ya.upload(F,Fc(It),Qe,Wt)}if(B.isShaderMaterial&&B.uniformsNeedUpdate===!0&&(ya.upload(F,Fc(It),Qe,Wt),B.uniformsNeedUpdate=!1),B.isSpriteMaterial&&pe.setValue(F,"center",G.center),pe.setValue(F,"modelViewMatrix",G.modelViewMatrix),pe.setValue(F,"normalMatrix",G.normalMatrix),pe.setValue(F,"modelMatrix",G.matrixWorld),B.uniformsGroups!==void 0){const De=B.uniformsGroups;for(let Je=0,ii=De.length;Je<ii;Je++){const Bc=De[Je];Ft.update(Bc,sn),Ft.bind(Bc,sn)}}return sn}function $d(w,U){w.ambientLightColor.needsUpdate=U,w.lightProbe.needsUpdate=U,w.sunLights.needsUpdate=U,w.sunLightShadows.needsUpdate=U,w.directionalLights.needsUpdate=U,w.directionalLightShadows.needsUpdate=U,w.pointLights.needsUpdate=U,w.pointLightShadows.needsUpdate=U,w.spotLights.needsUpdate=U,w.spotLightShadows.needsUpdate=U,w.rectAreaLights.needsUpdate=U,w.hemisphereLights.needsUpdate=U}function Jd(w){return w.isMeshLambertMaterial||w.isMeshToonMaterial||w.isMeshPhongMaterial||w.isMeshStandardMaterial||w.isShadowMaterial||w.isShaderMaterial&&w.lights===!0}this.getActiveCubeFace=function(){return Y},this.getActiveMipmapLevel=function(){return k},this.getRenderTarget=function(){return nt},this.setRenderTargetTextures=function(w,U,W){const B=zt.get(w);B.__autoAllocateDepthBuffer=w.resolveDepthBuffer===!1,B.__autoAllocateDepthBuffer===!1&&(B.__useRenderToTexture=!1),zt.get(w.texture).__webglTexture=U,zt.get(w.depthTexture).__webglTexture=B.__autoAllocateDepthBuffer?void 0:W,B.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(w,U){const W=zt.get(w);W.__webglFramebuffer=U,W.__useDefaultFramebuffer=U===void 0},this.setRenderTarget=function(w,U=0,W=0){nt=w,Y=U,k=W;let B=null,G=!1,xt=!1;if(w){const pt=zt.get(w);if(pt.__useDefaultFramebuffer!==void 0){gt.bindFramebuffer(F.FRAMEBUFFER,pt.__webglFramebuffer),et.copy(w.viewport),At.copy(w.scissor),Ht=w.scissorTest,gt.viewport(et),gt.scissor(At),gt.setScissorTest(Ht),X=-1;return}else if(pt.__webglFramebuffer===void 0)Wt.setupRenderTarget(w);else if(pt.__hasExternalTextures)Wt.rebindTextures(w,zt.get(w.texture).__webglTexture,zt.get(w.depthTexture).__webglTexture);else if(w.depthBuffer){const Yt=w.depthTexture;if(pt.__boundDepthTexture!==Yt){if(Yt!==null&&zt.has(Yt)&&(w.width!==Yt.image.width||w.height!==Yt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Wt.setupDepthRenderbuffer(w)}}const Tt=w.texture;(Tt.isData3DTexture||Tt.isDataArrayTexture||Tt.isCompressedArrayTexture)&&(xt=!0);const Nt=zt.get(w).__webglFramebuffer;w.isWebGLCubeRenderTarget?(Array.isArray(Nt[U])?B=Nt[U][W]:B=Nt[U],G=!0):w.samples>0&&Wt.useMultisampledRTT(w)===!1?B=zt.get(w).__webglMultisampledFramebuffer:Array.isArray(Nt)?B=Nt[W]:B=Nt,et.copy(w.viewport),At.copy(w.scissor),Ht=w.scissorTest}else et.copy(Gt).multiplyScalar(yt).floor(),At.copy(ee).multiplyScalar(yt).floor(),Ht=se;if(W!==0&&(B=V),gt.bindFramebuffer(F.FRAMEBUFFER,B)&&gt.drawBuffers(w,B),gt.viewport(et),gt.scissor(At),gt.setScissorTest(Ht),G){const pt=zt.get(w.texture);F.framebufferTexture2D(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_CUBE_MAP_POSITIVE_X+U,pt.__webglTexture,W)}else if(xt){const pt=U;for(let Tt=0;Tt<w.textures.length;Tt++){const Nt=zt.get(w.textures[Tt]);F.framebufferTextureLayer(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0+Tt,Nt.__webglTexture,W,pt)}}else if(w!==null&&W!==0){const pt=zt.get(w.texture);F.framebufferTexture2D(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,pt.__webglTexture,W)}X=-1};function kc(w){const U=zt.get(w);return(U.__readFormat!==w.format||U.__readType!==w.type)&&(U.__readFormat=w.format,U.__readType=w.type,U.__formatReadable=Ee.textureFormatReadable(w.format),U.__typeReadable=Ee.textureTypeReadable(w.type)),U}this.readRenderTargetPixels=function(w,U,W,B,G,xt,Ct,pt=0){if(!(w&&w.isWebGLRenderTarget)){Vt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Tt=zt.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&Ct!==void 0&&(Tt=Tt[Ct],Array.isArray(Tt)&&(Tt=Tt[0])),Tt){gt.bindFramebuffer(F.FRAMEBUFFER,Tt);try{const Nt=w.textures[pt],Yt=Nt.format,le=Nt.type;w.textures.length>1&&F.readBuffer(F.COLOR_ATTACHMENT0+pt);const Pt=kc(Nt);if(Pt.__formatReadable===!1){Vt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Pt.__typeReadable===!1){Vt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}U>=0&&U<=w.width-B&&W>=0&&W<=w.height-G&&F.readPixels(U,W,B,G,ot.convert(Yt),ot.convert(le),xt)}finally{const Nt=nt!==null?zt.get(nt).__webglFramebuffer:null;gt.bindFramebuffer(F.FRAMEBUFFER,Nt)}}},this.readRenderTargetPixelsAsync=async function(w,U,W,B,G,xt,Ct,pt=0){if(!(w&&w.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Tt=zt.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&Ct!==void 0&&(Tt=Tt[Ct],Array.isArray(Tt)&&(Tt=Tt[0])),Tt)if(U>=0&&U<=w.width-B&&W>=0&&W<=w.height-G){gt.bindFramebuffer(F.FRAMEBUFFER,Tt);const Nt=w.textures[pt],Yt=Nt.format,le=Nt.type;w.textures.length>1&&F.readBuffer(F.COLOR_ATTACHMENT0+pt);const Pt=kc(Nt);if(Pt.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Pt.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const ce=F.createBuffer();F.bindBuffer(F.PIXEL_PACK_BUFFER,ce),F.bufferData(F.PIXEL_PACK_BUFFER,xt.byteLength,F.STREAM_READ),F.readPixels(U,W,B,G,ot.convert(Yt),ot.convert(le),0),F.bindBuffer(F.PIXEL_PACK_BUFFER,null);const Ge=nt!==null?zt.get(nt).__webglFramebuffer:null;gt.bindFramebuffer(F.FRAMEBUFFER,Ge);const Re=F.fenceSync(F.SYNC_GPU_COMMANDS_COMPLETE,0);return F.flush(),await Df(F,Re,4),F.bindBuffer(F.PIXEL_PACK_BUFFER,ce),F.getBufferSubData(F.PIXEL_PACK_BUFFER,0,xt),F.bindBuffer(F.PIXEL_PACK_BUFFER,null),F.deleteBuffer(ce),F.deleteSync(Re),xt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(w,U=null,W=0){const B=Math.pow(2,-W),G=Math.floor(w.image.width*B),xt=Math.floor(w.image.height*B),Ct=U!==null?U.x:0,pt=U!==null?U.y:0;Wt.setTexture2D(w,0),F.copyTexSubImage2D(F.TEXTURE_2D,W,0,0,Ct,pt,G,xt),gt.unbindTexture()},this.copyTextureToTexture=function(w,U,W=null,B=null,G=0,xt=0){let Ct,pt,Tt,Nt,Yt,le,Pt,ce,Ge;const Re=w.isCompressedTexture?w.mipmaps[xt]:w.image;if(W!==null)Ct=W.max.x-W.min.x,pt=W.max.y-W.min.y,Tt=W.isBox3?W.max.z-W.min.z:1,Nt=W.min.x,Yt=W.min.y,le=W.isBox3?W.min.z:0;else{const pe=Math.pow(2,-G);Ct=Math.floor(Re.width*pe),pt=Math.floor(Re.height*pe),w.isDataArrayTexture?Tt=Re.depth:w.isData3DTexture?Tt=Math.floor(Re.depth*pe):Tt=1,Nt=0,Yt=0,le=0}B!==null?(Pt=B.x,ce=B.y,Ge=B.z):(Pt=0,ce=0,Ge=0);const Ae=ot.convert(U.format),nn=ot.convert(U.type);let It;U.isData3DTexture?(Wt.setTexture3D(U,0),It=F.TEXTURE_3D):U.isDataArrayTexture||U.isCompressedArrayTexture?(Wt.setTexture2DArray(U,0),It=F.TEXTURE_2D_ARRAY):(Wt.setTexture2D(U,0),It=F.TEXTURE_2D),gt.activeTexture(F.TEXTURE0),gt.pixelStorei(F.UNPACK_FLIP_Y_WEBGL,U.flipY),gt.pixelStorei(F.UNPACK_PREMULTIPLY_ALPHA_WEBGL,U.premultiplyAlpha),gt.pixelStorei(F.UNPACK_ALIGNMENT,U.unpackAlignment);const on=gt.getParameter(F.UNPACK_ROW_LENGTH),_e=gt.getParameter(F.UNPACK_IMAGE_HEIGHT),Oi=gt.getParameter(F.UNPACK_SKIP_PIXELS),sn=gt.getParameter(F.UNPACK_SKIP_ROWS),Ir=gt.getParameter(F.UNPACK_SKIP_IMAGES);gt.pixelStorei(F.UNPACK_ROW_LENGTH,Re.width),gt.pixelStorei(F.UNPACK_IMAGE_HEIGHT,Re.height),gt.pixelStorei(F.UNPACK_SKIP_PIXELS,Nt),gt.pixelStorei(F.UNPACK_SKIP_ROWS,Yt),gt.pixelStorei(F.UNPACK_SKIP_IMAGES,le);const _i=w.isDataArrayTexture||w.isData3DTexture,ki=U.isDataArrayTexture||U.isData3DTexture;if(w.isDepthTexture){const pe=zt.get(w),Qe=zt.get(U),Cn=zt.get(pe.__renderTarget),De=zt.get(Qe.__renderTarget);gt.bindFramebuffer(F.READ_FRAMEBUFFER,Cn.__webglFramebuffer),gt.bindFramebuffer(F.DRAW_FRAMEBUFFER,De.__webglFramebuffer);for(let Je=0;Je<Tt;Je++)_i&&(F.framebufferTextureLayer(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,zt.get(w).__webglTexture,G,le+Je),F.framebufferTextureLayer(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,zt.get(U).__webglTexture,xt,Ge+Je)),F.blitFramebuffer(Nt,Yt,Nt+Ct,Yt+pt,Pt,ce,Pt+Ct,ce+pt,F.DEPTH_BUFFER_BIT,F.NEAREST);gt.bindFramebuffer(F.READ_FRAMEBUFFER,null),gt.bindFramebuffer(F.DRAW_FRAMEBUFFER,null)}else if(G!==0||w.isRenderTargetTexture||zt.has(w)){const pe=zt.get(w),Qe=zt.get(U);gt.bindFramebuffer(F.READ_FRAMEBUFFER,N),gt.bindFramebuffer(F.DRAW_FRAMEBUFFER,H);for(let Cn=0;Cn<Tt;Cn++)_i?F.framebufferTextureLayer(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,pe.__webglTexture,G,le+Cn):F.framebufferTexture2D(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,pe.__webglTexture,G),ki?F.framebufferTextureLayer(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,Qe.__webglTexture,xt,Ge+Cn):F.framebufferTexture2D(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,Qe.__webglTexture,xt),G!==0?F.blitFramebuffer(Nt,Yt,Nt+Ct,Yt+pt,Pt,ce,Pt+Ct,ce+pt,F.COLOR_BUFFER_BIT,F.NEAREST):ki?F.copyTexSubImage3D(It,xt,Pt,ce,Ge+Cn,Nt,Yt,Ct,pt):F.copyTexSubImage2D(It,xt,Pt,ce,Nt,Yt,Ct,pt);gt.bindFramebuffer(F.READ_FRAMEBUFFER,null),gt.bindFramebuffer(F.DRAW_FRAMEBUFFER,null)}else ki?w.isDataTexture||w.isData3DTexture?F.texSubImage3D(It,xt,Pt,ce,Ge,Ct,pt,Tt,Ae,nn,Re.data):U.isCompressedArrayTexture?F.compressedTexSubImage3D(It,xt,Pt,ce,Ge,Ct,pt,Tt,Ae,Re.data):F.texSubImage3D(It,xt,Pt,ce,Ge,Ct,pt,Tt,Ae,nn,Re):w.isDataTexture?F.texSubImage2D(F.TEXTURE_2D,xt,Pt,ce,Ct,pt,Ae,nn,Re.data):w.isCompressedTexture?F.compressedTexSubImage2D(F.TEXTURE_2D,xt,Pt,ce,Re.width,Re.height,Ae,Re.data):F.texSubImage2D(F.TEXTURE_2D,xt,Pt,ce,Ct,pt,Ae,nn,Re);gt.pixelStorei(F.UNPACK_ROW_LENGTH,on),gt.pixelStorei(F.UNPACK_IMAGE_HEIGHT,_e),gt.pixelStorei(F.UNPACK_SKIP_PIXELS,Oi),gt.pixelStorei(F.UNPACK_SKIP_ROWS,sn),gt.pixelStorei(F.UNPACK_SKIP_IMAGES,Ir),xt===0&&U.generateMipmaps===!0&&U.mipmapsAutoUpdate===!0&&F.generateMipmap(It),gt.unbindTexture()},this.initRenderTarget=function(w){zt.get(w).__webglFramebuffer===void 0&&Wt.setupRenderTarget(w)},this.initTexture=function(w){w.isCubeTexture?Wt.setTextureCube(w,0):w.isData3DTexture?Wt.setTexture3D(w,0):w.isDataArrayTexture||w.isCompressedArrayTexture?Wt.setTexture2DArray(w,0):Wt.setTexture2D(w,0),gt.unbindTexture()},this.resetState=function(){Y=0,k=0,nt=null,gt.reset(),ht.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Fn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const e=this.getContext();e.drawingBufferColorSpace=ae._getDrawingBufferColorSpace(t),e.unpackColorSpace=ae._getUnpackColorSpace()}}const Zs=new C;function bn(r,t,e,n,i,s){const a=2*Math.PI*i/4,o=Math.max(s-2*i,0),l=Math.PI/4;Zs.copy(t),Zs[n]=0,Zs.normalize();const c=.5*a/(a+o),h=1-Zs.angleTo(r)/l;return Math.sign(Zs[e])===1?h*c:o/(a+o)+c+c*(1-h)}class Mc extends ue{constructor(t=1,e=1,n=1,i=2,s=.1){const a=i*2+1;if(s=Math.min(t/2,e/2,n/2,s),super(1,1,1,a,a,a),this.type="RoundedBoxGeometry",this.parameters={width:t,height:e,depth:n,segments:i,radius:s},a===1)return;const o=this.toNonIndexed();this.index=null,this.attributes.position=o.attributes.position,this.attributes.normal=o.attributes.normal,this.attributes.uv=o.attributes.uv;const l=new C,c=new C,h=new C(t,e,n).divideScalar(2).subScalar(s),u=this.attributes.position.array,d=this.attributes.normal.array,f=this.attributes.uv.array,p=u.length/6,_=new C,g=.5/a;for(let m=0,M=0;m<u.length;m+=3,M+=2)switch(l.fromArray(u,m),c.copy(l),c.x-=Math.sign(c.x)*g,c.y-=Math.sign(c.y)*g,c.z-=Math.sign(c.z)*g,c.normalize(),u[m+0]=h.x*Math.sign(l.x)+c.x*s,u[m+1]=h.y*Math.sign(l.y)+c.y*s,u[m+2]=h.z*Math.sign(l.z)+c.z*s,d[m+0]=c.x,d[m+1]=c.y,d[m+2]=c.z,Math.floor(m/p)){case 0:_.set(1,0,0),f[M+0]=bn(_,c,"z","y",s,n),f[M+1]=1-bn(_,c,"y","z",s,e);break;case 1:_.set(-1,0,0),f[M+0]=1-bn(_,c,"z","y",s,n),f[M+1]=1-bn(_,c,"y","z",s,e);break;case 2:_.set(0,1,0),f[M+0]=1-bn(_,c,"x","z",s,t),f[M+1]=bn(_,c,"z","x",s,n);break;case 3:_.set(0,-1,0),f[M+0]=1-bn(_,c,"x","z",s,t),f[M+1]=1-bn(_,c,"z","x",s,n);break;case 4:_.set(0,0,1),f[M+0]=1-bn(_,c,"x","y",s,t),f[M+1]=1-bn(_,c,"y","x",s,e);break;case 5:_.set(0,0,-1),f[M+0]=bn(_,c,"x","y",s,t),f[M+1]=1-bn(_,c,"y","x",s,e);break}}static fromJSON(t){return new Mc(t.width,t.height,t.depth,t.segments,t.radius)}}function cu(r,t){if(t===bf)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),r;if(t===Cl||t===Hu){let e=r.getIndex();if(e===null){const s=[],a=r.getAttribute("position");if(a!==void 0){for(let o=0;o<a.count;o++)s.push(o);r.setIndex(s),e=r.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),r}const n=e.count-2,i=[];if(t===Cl)for(let s=1;s<=n;s++)i.push(e.getX(0)),i.push(e.getX(s)),i.push(e.getX(s+1));else for(let s=0;s<n;s++)s%2===0?(i.push(e.getX(s)),i.push(e.getX(s+1)),i.push(e.getX(s+2))):(i.push(e.getX(s+2)),i.push(e.getX(s+1)),i.push(e.getX(s)));return i.length/3!==n&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles."),r.setIndex(i),r.clearGroups(),r}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",t),r}function kd(r){const t=new Map,e=new Map,n=r.clone();return Bd(r,n,function(i,s){t.set(s,i),e.set(i,s)}),n.traverse(function(i){if(!i.isSkinnedMesh)return;const s=i,a=t.get(i),o=a.skeleton.bones;s.skeleton=a.skeleton.clone(),s.bindMatrix.copy(a.bindMatrix),s.skeleton.bones=o.map(function(l){return e.get(l)}),s.bind(s.skeleton,s.bindMatrix)}),n}function Bd(r,t,e){e(r,t);for(let n=0;n<r.children.length;n++)Bd(r.children[n],t.children[n],e)}class Hv extends Fs{constructor(t){super(t),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(e){return new qv(e)}),this.register(function(e){return new Yv(e)}),this.register(function(e){return new Kv(e)}),this.register(function(e){return new iM(e)}),this.register(function(e){return new sM(e)}),this.register(function(e){return new rM(e)}),this.register(function(e){return new Jv(e)}),this.register(function(e){return new Zv(e)}),this.register(function(e){return new Qv(e)}),this.register(function(e){return new jv(e)}),this.register(function(e){return new Xv(e)}),this.register(function(e){return new tM(e)}),this.register(function(e){return new $v(e)}),this.register(function(e){return new nM(e)}),this.register(function(e){return new eM(e)}),this.register(function(e){return new Vv(e)}),this.register(function(e){return new hu(e,ne.EXT_MESHOPT_COMPRESSION)}),this.register(function(e){return new hu(e,ne.KHR_MESHOPT_COMPRESSION)}),this.register(function(e){return new aM(e)})}load(t,e,n,i){const s=this;let a;if(this.resourcePath!=="")a=this.resourcePath;else if(this.path!==""){const c=dr.extractUrlBase(t);a=dr.resolveURL(c,this.path)}else a=dr.extractUrlBase(t);this.manager.itemStart(t);const o=function(c){i?i(c):console.error(c),s.manager.itemError(t),s.manager.itemEnd(t)},l=new Td(this.manager);l.setPriority(this.priority),l.setCache(this.cache),l.setPath(this.path),l.setResponseType("arraybuffer"),l.setRequestHeader(this.requestHeader),l.setWithCredentials(this.withCredentials),l.load(t,function(c){try{s.parse(c,a,function(h){e(h),s.manager.itemEnd(t)},o)}catch(h){o(h)}},n,o)}setDRACOLoader(t){return this.dracoLoader=t,this}setKTX2Loader(t){return this.ktx2Loader=t,this}setMeshoptDecoder(t){return this.meshoptDecoder=t,this}register(t){return this.pluginCallbacks.indexOf(t)===-1&&this.pluginCallbacks.push(t),this}unregister(t){return this.pluginCallbacks.indexOf(t)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(t),1),this}parse(t,e,n,i){let s;const a={},o={},l=new TextDecoder;if(typeof t=="string")s=JSON.parse(t);else if(t instanceof ArrayBuffer)if(l.decode(new Uint8Array(t,0,4))===zd){try{a[ne.KHR_BINARY_GLTF]=new oM(t)}catch(u){i&&i(u);return}s=JSON.parse(a[ne.KHR_BINARY_GLTF].content)}else s=JSON.parse(l.decode(t));else s=t;if(s.asset===void 0||s.asset.version[0]<2){i&&i(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}const c=new MM(s,{path:e||this.resourcePath||"",crossOrigin:this.crossOrigin,priority:this.priority,cache:this.cache,withCredentials:this.withCredentials,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});c.fileLoader.setRequestHeader(this.requestHeader);for(let h=0;h<this.pluginCallbacks.length;h++){const u=this.pluginCallbacks[h](c);u.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),o[u.name]=u,a[u.name]=!0}if(s.extensionsUsed)for(let h=0;h<s.extensionsUsed.length;++h){const u=s.extensionsUsed[h],d=s.extensionsRequired||[];switch(u){case ne.KHR_MATERIALS_UNLIT:a[u]=new Wv;break;case ne.KHR_DRACO_MESH_COMPRESSION:a[u]=new lM(s,this.dracoLoader);break;case ne.KHR_TEXTURE_TRANSFORM:a[u]=new cM;break;case ne.KHR_MESH_QUANTIZATION:a[u]=new hM;break;default:d.indexOf(u)>=0&&o[u]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+u+'".')}}c.setExtensions(a),c.setPlugins(o),c.parse(n,i)}parseAsync(t,e){const n=this;return new Promise(function(i,s){n.parse(t,e,i,s)})}}function Gv(){let r={};return{get:function(t){return r[t]},add:function(t,e){r[t]=e},remove:function(t){delete r[t]},removeAll:function(){r={}}}}function Fe(r,t,e){const n=r.json.materials[t];return n.extensions&&n.extensions[e]?n.extensions[e]:null}const ne={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DIFFUSE_ROUGHNESS:"KHR_materials_diffuse_roughness",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",KHR_MESHOPT_COMPRESSION:"KHR_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"};class Vv{constructor(t){this.parser=t,this.name=ne.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){const t=this.parser,e=this.parser.json.nodes||[];for(let n=0,i=e.length;n<i;n++){const s=e[n];s.extensions&&s.extensions[this.name]&&s.extensions[this.name].light!==void 0&&t._addNodeRef(this.cache,s.extensions[this.name].light)}}_loadLight(t){const e=this.parser,n="light:"+t;let i=e.cache.get(n);if(i)return i;const s=e.json,l=((s.extensions&&s.extensions[this.name]||{}).lights||[])[t];let c;const h=new Lt(16777215);l.color!==void 0&&h.setRGB(l.color[0],l.color[1],l.color[2],yn);const u=l.range!==void 0?l.range:0;switch(l.type){case"directional":c=new Dl(h),c.target.position.set(0,0,-1),c.add(c.target);break;case"point":c=new Ts(h),c.distance=u;break;case"spot":c=new A0(h),c.distance=u,l.spot=l.spot||{},l.spot.innerConeAngle=l.spot.innerConeAngle!==void 0?l.spot.innerConeAngle:0,l.spot.outerConeAngle=l.spot.outerConeAngle!==void 0?l.spot.outerConeAngle:Math.PI/4,c.angle=l.spot.outerConeAngle,c.penumbra=1-l.spot.innerConeAngle/l.spot.outerConeAngle,c.target.position.set(0,0,-1),c.add(c.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+l.type)}return c.position.set(0,0,0),Wn(c,l),l.intensity!==void 0&&(c.intensity=l.intensity),c.name=e.createUniqueName(l.name||"light_"+t),i=Promise.resolve(c),e.cache.add(n,i),i}getDependency(t,e){if(t==="light")return this._loadLight(e)}createNodeAttachment(t){const e=this,n=this.parser,s=n.json.nodes[t],o=(s.extensions&&s.extensions[this.name]||{}).light;return o===void 0?null:this._loadLight(o).then(function(l){return n._getNodeRef(e.cache,o,l)})}}class Wv{constructor(){this.name=ne.KHR_MATERIALS_UNLIT}getMaterialType(){return Me}extendParams(t,e,n){const i=[];t.color=new Lt(1,1,1),t.opacity=1;const s=e.pbrMetallicRoughness;if(s){if(Array.isArray(s.baseColorFactor)){const a=s.baseColorFactor;t.color.setRGB(a[0],a[1],a[2],yn),t.opacity=a[3]}s.baseColorTexture!==void 0&&i.push(n.assignTexture(t,"map",s.baseColorTexture,ge))}return Promise.all(i)}}class Xv{constructor(t){this.parser=t,this.name=ne.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(t,e){const n=Fe(this.parser,t,this.name);return n===null||n.emissiveStrength!==void 0&&(e.emissiveIntensity=n.emissiveStrength),Promise.resolve()}}class qv{constructor(t){this.parser=t,this.name=ne.KHR_MATERIALS_CLEARCOAT}getMaterialType(t){return Fe(this.parser,t,this.name)!==null?Bn:null}extendMaterialParams(t,e){const n=Fe(this.parser,t,this.name);if(n===null)return Promise.resolve();const i=[];if(n.clearcoatFactor!==void 0&&(e.clearcoat=n.clearcoatFactor),n.clearcoatTexture!==void 0&&i.push(this.parser.assignTexture(e,"clearcoatMap",n.clearcoatTexture)),n.clearcoatRoughnessFactor!==void 0&&(e.clearcoatRoughness=n.clearcoatRoughnessFactor),n.clearcoatRoughnessTexture!==void 0&&i.push(this.parser.assignTexture(e,"clearcoatRoughnessMap",n.clearcoatRoughnessTexture)),n.clearcoatNormalTexture!==void 0&&(i.push(this.parser.assignTexture(e,"clearcoatNormalMap",n.clearcoatNormalTexture)),n.clearcoatNormalTexture.scale!==void 0)){const s=n.clearcoatNormalTexture.scale;e.clearcoatNormalScale=new st(s,s)}return Promise.all(i)}}class Yv{constructor(t){this.parser=t,this.name=ne.KHR_MATERIALS_DIFFUSE_ROUGHNESS}getMaterialType(t){return Fe(this.parser,t,this.name)!==null?Bn:null}extendMaterialParams(t,e){const n=Fe(this.parser,t,this.name);if(n===null)return Promise.resolve();const i=[];return e.diffuseRoughness=n.diffuseRoughnessFactor!==void 0?n.diffuseRoughnessFactor:0,n.diffuseRoughnessTexture!==void 0&&i.push(this.parser.assignTexture(e,"diffuseRoughnessMap",n.diffuseRoughnessTexture)),Promise.all(i)}}class Kv{constructor(t){this.parser=t,this.name=ne.KHR_MATERIALS_DISPERSION}getMaterialType(t){return Fe(this.parser,t,this.name)!==null?Bn:null}extendMaterialParams(t,e){const n=Fe(this.parser,t,this.name);return n===null||(e.dispersion=n.dispersion!==void 0?n.dispersion:0),Promise.resolve()}}class $v{constructor(t){this.parser=t,this.name=ne.KHR_MATERIALS_IRIDESCENCE}getMaterialType(t){return Fe(this.parser,t,this.name)!==null?Bn:null}extendMaterialParams(t,e){const n=Fe(this.parser,t,this.name);if(n===null)return Promise.resolve();const i=[];return n.iridescenceFactor!==void 0&&(e.iridescence=n.iridescenceFactor),n.iridescenceTexture!==void 0&&i.push(this.parser.assignTexture(e,"iridescenceMap",n.iridescenceTexture)),n.iridescenceIor!==void 0&&(e.iridescenceIOR=n.iridescenceIor),n.iridescenceThicknessMinimum!==void 0&&(e.iridescenceThicknessMinimum=n.iridescenceThicknessMinimum),n.iridescenceThicknessMaximum!==void 0&&(e.iridescenceThicknessMaximum=n.iridescenceThicknessMaximum),n.iridescenceThicknessTexture!==void 0&&i.push(this.parser.assignTexture(e,"iridescenceThicknessMap",n.iridescenceThicknessTexture)),Promise.all(i)}}class Jv{constructor(t){this.parser=t,this.name=ne.KHR_MATERIALS_SHEEN}getMaterialType(t){return Fe(this.parser,t,this.name)!==null?Bn:null}extendMaterialParams(t,e){const n=Fe(this.parser,t,this.name);if(n===null)return Promise.resolve();const i=[];if(e.sheenColor=new Lt(0,0,0),e.sheenRoughness=0,e.sheen=1,n.sheenColorFactor!==void 0){const s=n.sheenColorFactor;e.sheenColor.setRGB(s[0],s[1],s[2],yn)}return n.sheenRoughnessFactor!==void 0&&(e.sheenRoughness=n.sheenRoughnessFactor),n.sheenColorTexture!==void 0&&i.push(this.parser.assignTexture(e,"sheenColorMap",n.sheenColorTexture,ge)),n.sheenRoughnessTexture!==void 0&&i.push(this.parser.assignTexture(e,"sheenRoughnessMap",n.sheenRoughnessTexture)),Promise.all(i)}}class Zv{constructor(t){this.parser=t,this.name=ne.KHR_MATERIALS_TRANSMISSION}getMaterialType(t){return Fe(this.parser,t,this.name)!==null?Bn:null}extendMaterialParams(t,e){const n=Fe(this.parser,t,this.name);if(n===null)return Promise.resolve();const i=[];return n.transmissionFactor!==void 0&&(e.transmission=n.transmissionFactor),n.transmissionTexture!==void 0&&i.push(this.parser.assignTexture(e,"transmissionMap",n.transmissionTexture)),Promise.all(i)}}class Qv{constructor(t){this.parser=t,this.name=ne.KHR_MATERIALS_VOLUME}getMaterialType(t){return Fe(this.parser,t,this.name)!==null?Bn:null}extendMaterialParams(t,e){const n=Fe(this.parser,t,this.name);if(n===null)return Promise.resolve();const i=[];e.thickness=n.thicknessFactor!==void 0?n.thicknessFactor:0,n.thicknessTexture!==void 0&&i.push(this.parser.assignTexture(e,"thicknessMap",n.thicknessTexture)),e.attenuationDistance=n.attenuationDistance||1/0;const s=n.attenuationColor||[1,1,1];return e.attenuationColor=new Lt().setRGB(s[0],s[1],s[2],yn),Promise.all(i)}}class jv{constructor(t){this.parser=t,this.name=ne.KHR_MATERIALS_IOR}getMaterialType(t){return Fe(this.parser,t,this.name)!==null?Bn:null}extendMaterialParams(t,e){const n=Fe(this.parser,t,this.name);return n===null||(e.ior=n.ior!==void 0?n.ior:1.5,e.ior===0&&(e.ior=1e3)),Promise.resolve()}}class tM{constructor(t){this.parser=t,this.name=ne.KHR_MATERIALS_SPECULAR}getMaterialType(t){return Fe(this.parser,t,this.name)!==null?Bn:null}extendMaterialParams(t,e){const n=Fe(this.parser,t,this.name);if(n===null)return Promise.resolve();const i=[];e.specularIntensity=n.specularFactor!==void 0?n.specularFactor:1,n.specularTexture!==void 0&&i.push(this.parser.assignTexture(e,"specularIntensityMap",n.specularTexture));const s=n.specularColorFactor||[1,1,1];return e.specularColor=new Lt().setRGB(s[0],s[1],s[2],yn),n.specularColorTexture!==void 0&&i.push(this.parser.assignTexture(e,"specularColorMap",n.specularColorTexture,ge)),Promise.all(i)}}class eM{constructor(t){this.parser=t,this.name=ne.EXT_MATERIALS_BUMP}getMaterialType(t){return Fe(this.parser,t,this.name)!==null?Bn:null}extendMaterialParams(t,e){const n=Fe(this.parser,t,this.name);if(n===null)return Promise.resolve();const i=[];return e.bumpScale=n.bumpFactor!==void 0?n.bumpFactor:1,n.bumpTexture!==void 0&&i.push(this.parser.assignTexture(e,"bumpMap",n.bumpTexture)),Promise.all(i)}}class nM{constructor(t){this.parser=t,this.name=ne.KHR_MATERIALS_ANISOTROPY}getMaterialType(t){return Fe(this.parser,t,this.name)!==null?Bn:null}extendMaterialParams(t,e){const n=Fe(this.parser,t,this.name);if(n===null)return Promise.resolve();const i=[];return n.anisotropyStrength!==void 0&&(e.anisotropy=n.anisotropyStrength),n.anisotropyRotation!==void 0&&(e.anisotropyRotation=n.anisotropyRotation),n.anisotropyTexture!==void 0&&i.push(this.parser.assignTexture(e,"anisotropyMap",n.anisotropyTexture)),Promise.all(i)}}class iM{constructor(t){this.parser=t,this.name=ne.KHR_TEXTURE_BASISU}loadTexture(t){const e=this.parser,n=e.json,i=n.textures[t];if(!i.extensions||!i.extensions[this.name])return null;const s=i.extensions[this.name],a=e.options.ktx2Loader;if(!a){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return e.loadTextureImage(t,s.source,a)}}class sM{constructor(t){this.parser=t,this.name=ne.EXT_TEXTURE_WEBP}loadTexture(t){const e=this.name,n=this.parser,i=n.json,s=i.textures[t];if(!s.extensions||!s.extensions[e])return null;const a=s.extensions[e],o=i.images[a.source];let l=n.textureLoader;if(o.uri){const c=n.options.manager.getHandler(o.uri);c!==null&&(l=c)}return n.loadTextureImage(t,a.source,l)}}class rM{constructor(t){this.parser=t,this.name=ne.EXT_TEXTURE_AVIF}loadTexture(t){const e=this.name,n=this.parser,i=n.json,s=i.textures[t];if(!s.extensions||!s.extensions[e])return null;const a=s.extensions[e],o=i.images[a.source];let l=n.textureLoader;if(o.uri){const c=n.options.manager.getHandler(o.uri);c!==null&&(l=c)}return n.loadTextureImage(t,a.source,l)}}class hu{constructor(t,e){this.name=e,this.parser=t}loadBufferView(t){const e=this.parser.json,n=e.bufferViews[t];if(n.extensions&&n.extensions[this.name]){const i=n.extensions[this.name],s=this.parser.getDependency("buffer",i.buffer),a=this.parser.options.meshoptDecoder;if(!a||!a.supported){if(e.extensionsRequired&&e.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return s.then(function(o){const l=i.byteOffset||0,c=i.byteLength||0,h=i.count,u=i.byteStride,d=new Uint8Array(o,l,c);return a.decodeGltfBufferAsync?a.decodeGltfBufferAsync(h,u,d,i.mode,i.filter).then(function(f){return f.buffer}):a.ready.then(function(){const f=new ArrayBuffer(h*u);return a.decodeGltfBuffer(new Uint8Array(f),h,u,d,i.mode,i.filter),f})})}else return null}}class aM{constructor(t){this.name=ne.EXT_MESH_GPU_INSTANCING,this.parser=t}createNodeMesh(t){const e=this.parser.json,n=e.nodes[t];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;const i=e.meshes[n.mesh];for(const c of i.primitives)if(c.mode!==wn.TRIANGLES&&c.mode!==wn.TRIANGLE_STRIP&&c.mode!==wn.TRIANGLE_FAN&&c.mode!==void 0)return null;const a=n.extensions[this.name].attributes,o=[],l={};for(const c in a)o.push(this.parser.getDependency("accessor",a[c]).then(h=>(l[c]=h,l[c])));return o.length<1?null:(o.push(this.parser.createNodeMesh(t)),Promise.all(o).then(c=>{const h=c.pop(),u=h.isGroup?h.children:[h],d=c[0].count,f=[];for(const p of u){const _=new Kt,g=new C,m=new en,M=new C(1,1,1),S=new id(p.geometry,p.material,d);for(let E=0;E<d;E++)l.TRANSLATION&&g.fromBufferAttribute(l.TRANSLATION,E),l.ROTATION&&m.fromBufferAttribute(l.ROTATION,E),l.SCALE&&M.fromBufferAttribute(l.SCALE,E),S.setMatrixAt(E,_.compose(g,m,M));let y=null;for(const E in l)if(E==="_COLOR_0"){const A=l[E];S.instanceColor=new Ra(A.array,A.itemSize,A.normalized)}else if(E!=="TRANSLATION"&&E!=="ROTATION"&&E!=="SCALE"){if(y===null){const v=S.geometry;y=new Oe,y.name=v.name;for(const T in v.attributes)y.setAttribute(T,v.attributes[T]);for(const T in v.morphAttributes)y.morphAttributes[T]=v.morphAttributes[T];v.index!==null&&y.setIndex(v.index),y.morphTargetsRelative=v.morphTargetsRelative;for(const T of v.groups)y.addGroup(T.start,T.count,T.materialIndex);v.boundingBox!==null&&(y.boundingBox=v.boundingBox.clone()),v.boundingSphere!==null&&(y.boundingSphere=v.boundingSphere.clone()),y.drawRange.start=v.drawRange.start,y.drawRange.count=v.drawRange.count,y.userData=Object.assign({},v.userData),S.geometry=y}const A=l[E];y.setAttribute(E,new Ra(A.array,A.itemSize,A.normalized))}Ie.prototype.copy.call(S,p),this.parser.assignFinalMaterial(S),f.push(S)}return h.isGroup?(h.clear(),h.add(...f),h):f[0]}))}}const zd="glTF",Qs=12,uu={JSON:1313821514,BIN:5130562};class oM{constructor(t){this.name=ne.KHR_BINARY_GLTF,this.content=null,this.body=null;const e=new DataView(t,0,Qs),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(t.slice(0,4))),version:e.getUint32(4,!0),length:e.getUint32(8,!0)},this.header.magic!==zd)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");const i=this.header.length-Qs,s=new DataView(t,Qs);let a=0;for(;a<i;){const o=s.getUint32(a,!0);a+=4;const l=s.getUint32(a,!0);if(a+=4,l===uu.JSON){const c=new Uint8Array(t,Qs+a,o);this.content=n.decode(c)}else if(l===uu.BIN){const c=Qs+a;this.body=t.slice(c,c+o)}a+=o}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}}class lM{constructor(t,e){if(!e)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=ne.KHR_DRACO_MESH_COMPRESSION,this.json=t,this.dracoLoader=e,this.dracoLoader.preload()}decodePrimitive(t,e){const n=this.json,i=this.dracoLoader,s=t.extensions[this.name].bufferView,a=t.extensions[this.name].attributes,o={},l={},c={};for(const h in a){const u=Ol[h]||h.toLowerCase();o[u]=a[h]}for(const h in t.attributes){const u=Ol[h]||h.toLowerCase();if(a[h]!==void 0){const d=n.accessors[t.attributes[h]],f=Es[d.componentType];c[u]=f.name,l[u]=d.normalized===!0}}return e.getDependency("bufferView",s).then(function(h){return new Promise(function(u,d){i.decodeDracoFile(h,function(f){for(const p in f.attributes){const _=f.attributes[p],g=l[p];g!==void 0&&(_.normalized=g)}u(f)},o,c,yn,d)})})}}class cM{constructor(){this.name=ne.KHR_TEXTURE_TRANSFORM}extendTexture(t,e){if((e.texCoord===void 0||e.texCoord===t.channel)&&e.offset===void 0&&e.rotation===void 0&&e.scale===void 0)return t;if(t=t.clone(),e.texCoord!==void 0&&(t.channel=e.texCoord),e.offset!==void 0&&t.offset.fromArray(e.offset),e.rotation!==void 0&&(t.rotation=e.rotation),e.scale!==void 0&&t.repeat.fromArray(e.scale),e.rotation!==void 0){const n=Math.cos(t.rotation),i=Math.sin(t.rotation);t.matrix.set(t.repeat.x*n,t.repeat.y*i,t.offset.x,-t.repeat.x*i,t.repeat.y*n,t.offset.y,0,0,1),t.matrixAutoUpdate=!1}return t.needsUpdate=!0,t}}class hM{constructor(){this.name=ne.KHR_MESH_QUANTIZATION}}class Hd extends Ns{constructor(t,e,n,i){super(t,e,n,i)}copySampleValue_(t){const e=this.resultBuffer,n=this.sampleValues,i=this.valueSize,s=t*i*3+i;for(let a=0;a!==i;a++)e[a]=n[s+a];return e}interpolate_(t,e,n,i){const s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=o*2,c=o*3,h=i-e,u=(n-e)/h,d=u*u,f=d*u,p=t*c,_=p-c,g=-2*f+3*d,m=f-d,M=1-g,S=m-d+u;for(let y=0;y!==o;y++){const E=a[_+y+o],A=a[_+y+l]*h,v=a[p+y+o],T=a[p+y]*h;s[y]=M*E+S*A+g*v+m*T}return s}}const uM=new en;class dM extends Hd{interpolate_(t,e,n,i){const s=super.interpolate_(t,e,n,i);return uM.fromArray(s).normalize().toArray(s),s}}const wn={POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6},Es={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},du={9728:Xe,9729:tn,9984:Iu,9985:ga,9986:rr,9987:Kn},fu={33071:Yn,33648:Sa,10497:Ii},Uo={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},Ol={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},bi={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},fM={CUBICSPLINE:void 0,LINEAR:_r,STEP:gr},Fo={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function pM(r){return r.DefaultMaterial===void 0&&(r.DefaultMaterial=new pc({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:Pi})),r.DefaultMaterial}function Vi(r,t,e){for(const n in e.extensions)r[n]===void 0&&(t.userData.gltfExtensions=t.userData.gltfExtensions||{},t.userData.gltfExtensions[n]=e.extensions[n])}function Wn(r,t){t.extras!==void 0&&(typeof t.extras=="object"?Object.assign(r.userData,t.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+t.extras))}function mM(r,t,e){let n=!1,i=!1,s=!1;for(let c=0,h=t.length;c<h;c++){const u=t[c];if(u.POSITION!==void 0&&(n=!0),u.NORMAL!==void 0&&(i=!0),u.COLOR_0!==void 0&&(s=!0),n&&i&&s)break}if(!n&&!i&&!s)return Promise.resolve(r);const a=[],o=[],l=[];for(let c=0,h=t.length;c<h;c++){const u=t[c];if(n){const d=u.POSITION!==void 0?e.getDependency("accessor",u.POSITION):r.attributes.position;a.push(d)}if(i){const d=u.NORMAL!==void 0?e.getDependency("accessor",u.NORMAL):r.attributes.normal;o.push(d)}if(s){const d=u.COLOR_0!==void 0?e.getDependency("accessor",u.COLOR_0):r.attributes.color;l.push(d)}}return Promise.all([Promise.all(a),Promise.all(o),Promise.all(l)]).then(function(c){const h=c[0],u=c[1],d=c[2];return n&&(r.morphAttributes.position=h),i&&(r.morphAttributes.normal=u),s&&(r.morphAttributes.color=d),r.morphTargetsRelative=!0,r})}function gM(r,t){if(r.updateMorphTargets(),t.weights!==void 0)for(let e=0,n=t.weights.length;e<n;e++)r.morphTargetInfluences[e]=t.weights[e];if(t.extras&&Array.isArray(t.extras.targetNames)){const e=t.extras.targetNames;if(r.morphTargetInfluences.length===e.length){r.morphTargetDictionary={};for(let n=0,i=e.length;n<i;n++)r.morphTargetDictionary[e[n]]=n}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function _M(r){let t;const e=r.extensions&&r.extensions[ne.KHR_DRACO_MESH_COMPRESSION];if(e?t="draco:"+e.bufferView+":"+e.indices+":"+Oo(e.attributes):t=r.indices+":"+Oo(r.attributes)+":"+r.mode,r.targets!==void 0)for(let n=0,i=r.targets.length;n<i;n++)t+=":"+Oo(r.targets[n]);return t}function Oo(r){let t="";const e=Object.keys(r).sort();for(let n=0,i=e.length;n<i;n++)t+=e[n]+":"+r[e[n]]+";";return t}function kl(r){switch(r){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function xM(r){return r.search(/\.jpe?g($|\?)/i)>0||r.search(/^data\:image\/jpeg/)===0?"image/jpeg":r.search(/\.webp($|\?)/i)>0||r.search(/^data\:image\/webp/)===0?"image/webp":r.search(/\.ktx2($|\?)/i)>0||r.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}const vM=new Kt;class MM{constructor(t={},e={}){this.json=t,this.extensions={},this.plugins={},this.options=e,this.cache=new Gv,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let n=!1,i=-1,s=!1,a=-1;if(typeof navigator<"u"&&typeof navigator.userAgent<"u"){const o=navigator.userAgent;n=/^((?!chrome|android).)*safari/i.test(o)===!0;const l=o.match(/Version\/(\d+)/);i=n&&l?parseInt(l[1],10):-1,s=o.indexOf("Firefox")>-1,a=s?o.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||n&&i<17||s&&a<98?(this.textureLoader=new w0(this.options.manager),this.textureLoader.setPriority(this.options.priority),this.textureLoader.setCache(this.options.cache)):(this.textureLoader=new P0(this.options.manager),this.textureLoader.setPriority(this.options.priority),this.textureLoader.setCache(this.options.cache)),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setWithCredentials(this.options.withCredentials),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new Td(this.options.manager),this.fileLoader.setPriority(this.options.priority),this.fileLoader.setCache(this.options.cache),this.fileLoader.setResponseType("arraybuffer"),(this.options.withCredentials||this.options.crossOrigin==="use-credentials")&&this.fileLoader.setWithCredentials(!0)}setExtensions(t){this.extensions=t}setPlugins(t){this.plugins=t}parse(t,e){const n=this,i=this.json,s=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(a){return a._markDefs&&a._markDefs()}),Promise.all(this._invokeAll(function(a){return a.beforeRoot&&a.beforeRoot()})).then(function(){return Promise.all([n.getDependencies("scene"),n.getDependencies("animation"),n.getDependencies("camera")])}).then(function(a){const o={scene:a[0][i.scene||0],scenes:a[0],animations:a[1],cameras:a[2],asset:i.asset,parser:n,userData:{}};return Vi(s,o,i),Wn(o,i),Promise.all(n._invokeAll(function(l){return l.afterRoot&&l.afterRoot(o)})).then(function(){for(const l of o.scenes)l.updateMatrixWorld();t(o)})}).catch(e)}_markDefs(){const t=this.json.nodes||[],e=this.json.skins||[],n=this.json.meshes||[];for(let i=0,s=e.length;i<s;i++){const a=e[i].joints;for(let o=0,l=a.length;o<l;o++)t[a[o]].isBone=!0}for(let i=0,s=t.length;i<s;i++){const a=t[i];a.mesh!==void 0&&(this._addNodeRef(this.meshCache,a.mesh),a.skin!==void 0&&(n[a.mesh].isSkinnedMesh=!0)),a.camera!==void 0&&this._addNodeRef(this.cameraCache,a.camera)}}_addNodeRef(t,e){e!==void 0&&(t.refs[e]===void 0&&(t.refs[e]=t.uses[e]=0),t.refs[e]++)}_getNodeRef(t,e,n){if(t.refs[e]<=1)return n;const i=n.clone(),s=(a,o)=>{const l=this.associations.get(a);l!=null&&this.associations.set(o,l);for(const[c,h]of a.children.entries())s(h,o.children[c])};return s(n,i),i.name+="_instance_"+t.uses[e]++,i}_invokeOne(t){const e=Object.values(this.plugins);e.push(this);for(let n=0;n<e.length;n++){const i=t(e[n]);if(i)return i}return null}_invokeAll(t){const e=Object.values(this.plugins);e.unshift(this);const n=[];for(let i=0;i<e.length;i++){const s=t(e[i]);s&&n.push(s)}return n}getDependency(t,e){const n=t+":"+e;let i=this.cache.get(n);if(!i){switch(t){case"scene":i=this.loadScene(e);break;case"node":i=this._invokeOne(function(s){return s.loadNode&&s.loadNode(e)});break;case"mesh":i=this._invokeOne(function(s){return s.loadMesh&&s.loadMesh(e)});break;case"accessor":i=this.loadAccessor(e);break;case"bufferView":i=this._invokeOne(function(s){return s.loadBufferView&&s.loadBufferView(e)});break;case"buffer":i=this.loadBuffer(e);break;case"material":i=this._invokeOne(function(s){return s.loadMaterial&&s.loadMaterial(e)});break;case"texture":i=this._invokeOne(function(s){return s.loadTexture&&s.loadTexture(e)});break;case"skin":i=this.loadSkin(e);break;case"animation":i=this._invokeOne(function(s){return s.loadAnimation&&s.loadAnimation(e)});break;case"camera":i=this.loadCamera(e);break;default:if(i=this._invokeOne(function(s){return s!=this&&s.getDependency&&s.getDependency(t,e)}),!i)throw new Error("Unknown type: "+t);break}this.cache.add(n,i)}return i}getDependencies(t){let e=this.cache.get(t);if(!e){const n=this,i=this.json[t+(t==="mesh"?"es":"s")]||[];e=Promise.all(i.map(function(s,a){return n.getDependency(t,a)})),this.cache.add(t,e)}return e}loadBuffer(t){const e=this.json.buffers[t],n=this.fileLoader;if(e.type&&e.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+e.type+" buffer type is not supported.");if(e.uri===void 0&&t===0)return Promise.resolve(this.extensions[ne.KHR_BINARY_GLTF].body);const i=this.options;return new Promise(function(s,a){n.load(dr.resolveURL(e.uri,i.path),s,void 0,function(){a(new Error('THREE.GLTFLoader: Failed to load buffer "'+e.uri+'".'))})})}loadBufferView(t){const e=this.json.bufferViews[t];return this.getDependency("buffer",e.buffer).then(function(n){const i=e.byteLength||0,s=e.byteOffset||0;return n.slice(s,s+i)})}loadAccessor(t){const e=this,n=this.json,i=this.json.accessors[t];if(i.bufferView===void 0&&i.sparse===void 0){const a=Uo[i.type],o=Es[i.componentType],l=i.normalized===!0,c=new o(i.count*a);return Promise.resolve(new fn(c,a,l))}const s=[];return i.bufferView!==void 0?s.push(this.getDependency("bufferView",i.bufferView)):s.push(null),i.sparse!==void 0&&(s.push(this.getDependency("bufferView",i.sparse.indices.bufferView)),s.push(this.getDependency("bufferView",i.sparse.values.bufferView))),Promise.all(s).then(function(a){const o=a[0],l=Uo[i.type],c=Es[i.componentType],h=c.BYTES_PER_ELEMENT,u=h*l,d=i.byteOffset||0,f=i.bufferView!==void 0?n.bufferViews[i.bufferView].byteStride:void 0,p=i.normalized===!0;let _,g;if(f&&f!==u){const m=Math.floor(d/f),M="InterleavedBuffer:"+i.bufferView+":"+i.componentType+":"+m+":"+i.count;let S=e.cache.get(M);S||(_=new c(o,m*f,i.count*f/h),S=new td(_,f/h),e.cache.add(M,S)),g=new yr(S,l,d%f/h,p)}else o===null?_=new c(i.count*l):_=new c(o,d,i.count*l),g=new fn(_,l,p);if(i.sparse!==void 0){const m=Uo.SCALAR,M=Es[i.sparse.indices.componentType],S=i.sparse.indices.byteOffset||0,y=i.sparse.values.byteOffset||0,E=new M(a[1],S,i.sparse.count*m),A=new c(a[2],y,i.sparse.count*l);o!==null&&(g=new fn(g.array.slice(),g.itemSize,g.normalized)),g.normalized=!1;for(let v=0,T=E.length;v<T;v++){const D=E[v];if(g.setX(D,A[v*l]),l>=2&&g.setY(D,A[v*l+1]),l>=3&&g.setZ(D,A[v*l+2]),l>=4&&g.setW(D,A[v*l+3]),l>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}g.normalized=p}return g})}loadTexture(t){const e=this.json,n=this.options,s=e.textures[t].source,a=e.images[s];let o=this.textureLoader;if(a.uri){const l=n.manager.getHandler(a.uri);l!==null&&(o=l)}return this.loadTextureImage(t,s,o)}loadTextureImage(t,e,n){const i=this,s=this.json,a=s.textures[t],o=s.images[e],l=(o.uri||o.bufferView)+":"+a.sampler;if(this.textureCache[l])return this.textureCache[l];const c=this.loadImageSource(e,n).then(function(h){h.flipY=!1,h.name=a.name||o.name||"",h.name===""&&typeof o.uri=="string"&&o.uri.startsWith("data:image/")===!1&&(h.name=o.uri);const d=(s.samplers||{})[a.sampler]||{};return h.magFilter=du[d.magFilter]||tn,h.minFilter=du[d.minFilter]||Kn,h.wrapS=fu[d.wrapS]||Ii,h.wrapT=fu[d.wrapT]||Ii,h.generateMipmaps=!h.isCompressedTexture&&h.minFilter!==Xe&&h.minFilter!==tn,i.associations.set(h,{textures:t}),h}).catch(function(){return null});return this.textureCache[l]=c,c}loadImageSource(t,e){const n=this,i=this.json,s=this.options;if(this.sourceCache[t]!==void 0)return this.sourceCache[t].then(d=>d.clone());const a=i.images[t],o=self.URL||self.webkitURL;let l=a.uri||"",c=!1,h;if(e.isKTX2Loader===!0&&a.bufferView!==void 0)h=n.getDependency("bufferView",a.bufferView).then(function(d){return new Promise(function(f,p){e.parse(d,f,p)})});else{if(a.bufferView!==void 0)l=n.getDependency("bufferView",a.bufferView).then(function(d){c=!0;const f=new Blob([d],{type:a.mimeType});return l=o.createObjectURL(f),l});else if(a.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+t+" is missing URI and bufferView");h=Promise.resolve(l).then(function(d){return new Promise(function(f,p){let _=f;e.isImageBitmapLoader===!0&&(_=function(g){const m=new qe(g);m.needsUpdate=!0,f(m)}),e.load(dr.resolveURL(d,s.path),_,void 0,p)})})}const u=h.then(function(d){return c===!0&&o.revokeObjectURL(l),Wn(d,a),d.userData.mimeType=a.mimeType||xM(a.uri),d}).catch(function(d){throw console.error("THREE.GLTFLoader: Couldn't load texture",l),d});return this.sourceCache[t]=u,u}assignTexture(t,e,n,i){const s=this;return this.getDependency("texture",n.index).then(function(a){if(!a)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(a=a.clone(),a.channel=n.texCoord),s.extensions[ne.KHR_TEXTURE_TRANSFORM]){const o=n.extensions!==void 0?n.extensions[ne.KHR_TEXTURE_TRANSFORM]:void 0;if(o){const l=s.associations.get(a);a=s.extensions[ne.KHR_TEXTURE_TRANSFORM].extendTexture(a,o),s.associations.set(a,l)}}return i!==void 0&&(a.colorSpace=i),t[e]=a,a})}assignFinalMaterial(t){const e=t.geometry;let n=t.material;const i=e.attributes.tangent===void 0,s=e.attributes.color!==void 0,a=e.attributes.normal===void 0;if(t.isPoints){const o="PointsMaterial:"+n.uuid;let l=this.cache.get(o);l||(l=new Wa,Mn.prototype.copy.call(l,n),l.color.copy(n.color),l.map=n.map,l.sizeAttenuation=!1,this.cache.add(o,l)),n=l}else if(t.isLine){const o="LineBasicMaterial:"+n.uuid;let l=this.cache.get(o);l||(l=new sd,Mn.prototype.copy.call(l,n),l.color.copy(n.color),l.map=n.map,this.cache.add(o,l)),n=l}if(i||s||a){let o="ClonedMaterial:"+n.uuid+":";i&&(o+="derivative-tangents:"),s&&(o+="vertex-colors:"),a&&(o+="flat-shading:");let l=this.cache.get(o);l||(l=n.clone(),s&&(l.vertexColors=!0),a&&(l.flatShading=!0),i&&(l.normalScale&&(l.normalScale.y*=-1),l.clearcoatNormalScale&&(l.clearcoatNormalScale.y*=-1)),this.cache.add(o,l),this.associations.set(l,this.associations.get(n))),n=l}t.material=n}getMaterialType(){return pc}loadMaterial(t){const e=this,n=this.json,i=this.extensions,s=n.materials[t];let a;const o={},l=s.extensions||{},c=[];if(l[ne.KHR_MATERIALS_UNLIT]){const u=i[ne.KHR_MATERIALS_UNLIT];a=u.getMaterialType(),c.push(u.extendParams(o,s,e))}else{const u=s.pbrMetallicRoughness||{};if(o.color=new Lt(1,1,1),o.opacity=1,Array.isArray(u.baseColorFactor)){const d=u.baseColorFactor;o.color.setRGB(d[0],d[1],d[2],yn),o.opacity=d[3]}u.baseColorTexture!==void 0&&c.push(e.assignTexture(o,"map",u.baseColorTexture,ge)),o.metalness=u.metallicFactor!==void 0?u.metallicFactor:1,o.roughness=u.roughnessFactor!==void 0?u.roughnessFactor:1,u.metallicRoughnessTexture!==void 0&&(c.push(e.assignTexture(o,"metalnessMap",u.metallicRoughnessTexture)),c.push(e.assignTexture(o,"roughnessMap",u.metallicRoughnessTexture))),a=this._invokeOne(function(d){return d.getMaterialType&&d.getMaterialType(t)}),c.push(Promise.all(this._invokeAll(function(d){return d.extendMaterialParams&&d.extendMaterialParams(t,o)})))}s.doubleSided===!0&&(o.side=dn);const h=s.alphaMode||Fo.OPAQUE;if(h===Fo.BLEND?(o.transparent=!0,o.depthWrite=!1):(o.transparent=!1,h===Fo.MASK&&(o.alphaTest=s.alphaCutoff!==void 0?s.alphaCutoff:.5)),s.normalTexture!==void 0&&a!==Me&&(c.push(e.assignTexture(o,"normalMap",s.normalTexture)),o.normalScale=new st(1,1),s.normalTexture.scale!==void 0)){const u=s.normalTexture.scale;o.normalScale.set(u,u)}if(s.occlusionTexture!==void 0&&a!==Me&&(c.push(e.assignTexture(o,"aoMap",s.occlusionTexture)),s.occlusionTexture.strength!==void 0&&(o.aoMapIntensity=s.occlusionTexture.strength)),s.emissiveFactor!==void 0&&a!==Me){const u=s.emissiveFactor;o.emissive=new Lt().setRGB(u[0],u[1],u[2],yn)}return s.emissiveTexture!==void 0&&a!==Me&&c.push(e.assignTexture(o,"emissiveMap",s.emissiveTexture,ge)),Promise.all(c).then(function(){const u=new a(o);return s.name&&(u.name=s.name),Wn(u,s),e.associations.set(u,{materials:t}),s.extensions&&Vi(i,u,s),u})}createUniqueName(t){const e=ye.sanitizeNodeName(t||"");return e in this.nodeNamesUsed?e+"_"+ ++this.nodeNamesUsed[e]:(this.nodeNamesUsed[e]=0,e)}loadGeometries(t){const e=this,n=this.extensions,i=this.primitiveCache;function s(o){return n[ne.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(o,e).then(function(l){return pu(l,o,e)})}const a=[];for(let o=0,l=t.length;o<l;o++){const c=t[o],h=_M(c),u=i[h];if(u)a.push(u.promise);else{let d;c.extensions&&c.extensions[ne.KHR_DRACO_MESH_COMPRESSION]?d=s(c):d=pu(new Oe,c,e),c.mode===wn.TRIANGLE_STRIP?d=d.then(f=>cu(f,Hu)):c.mode===wn.TRIANGLE_FAN&&(d=d.then(f=>cu(f,Cl))),i[h]={primitive:c,promise:d},a.push(d)}}return Promise.all(a)}loadMesh(t){const e=this,n=this.json,i=this.extensions,s=n.meshes[t],a=s.primitives,o=[];for(let l=0,c=a.length;l<c;l++){const h=a[l].material===void 0?pM(this.cache):this.getDependency("material",a[l].material);o.push(h)}return o.push(e.loadGeometries(a)),Promise.all(o).then(async function(l){const c=l.slice(0,l.length-1),h=l[l.length-1],u=[];for(let f=0,p=h.length;f<p;f++){const _=h[f],g=a[f];let m;const M=c[f];if(g.mode===wn.TRIANGLES||g.mode===wn.TRIANGLE_STRIP||g.mode===wn.TRIANGLE_FAN||g.mode===void 0){const S=s.isSkinnedMesh===!0,y=_.hasAttribute("skinIndex")&&_.hasAttribute("skinWeight");S&&y===!1&&console.warn("THREE.GLTFLoader: Missing skinIndex or skinWeight attributes. Skinning disabled."),m=S&&y?new Mp(_,M):new St(_,M),m.isSkinnedMesh===!0&&m.normalizeSkinWeights()}else if(g.mode===wn.LINES)m=new wp(_,M);else if(g.mode===wn.LINE_STRIP)m=new rc(_,M);else if(g.mode===wn.LINE_LOOP)m=new Tp(_,M);else if(g.mode===wn.POINTS)m=new ac(_,M);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+g.mode);Object.keys(m.geometry.morphAttributes).length>0&&gM(m,s),m.name=e.createUniqueName(s.name||"mesh_"+t),Wn(m,s),g.extensions&&Vi(i,m,g),e.assignFinalMaterial(m),u.push(m)}for(let f=0,p=u.length;f<p;f++)e.associations.set(u[f],{meshes:t,primitives:f});if(u.length===1)return s.extensions&&Vi(i,u[0],s),u[0];const d=new fe;s.extensions&&Vi(i,d,s),e.associations.set(d,{meshes:t});for(let f=0,p=u.length;f<p;f++)d.add(u[f]);return d})}loadCamera(t){let e;const n=this.json.cameras[t],i=n[n.type];if(!i){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return n.type==="perspective"?e=new mn(Zf.radToDeg(i.yfov),i.aspectRatio||1,i.znear||1,i.zfar||2e6):n.type==="orthographic"&&(e=new gc(-i.xmag,i.xmag,i.ymag,-i.ymag,i.znear,i.zfar)),n.name&&(e.name=this.createUniqueName(n.name)),Wn(e,n),Promise.resolve(e)}loadSkin(t){const e=this.json.skins[t],n=[];for(let i=0,s=e.joints.length;i<s;i++)n.push(this._loadNodeShallow(e.joints[i]));return e.inverseBindMatrices!==void 0?n.push(this.getDependency("accessor",e.inverseBindMatrices)):n.push(null),Promise.all(n).then(function(i){const s=i.pop(),a=i,o=[],l=[];for(let c=0,h=a.length;c<h;c++){const u=a[c];if(u){o.push(u);const d=new Kt;s!==null&&d.fromArray(s.array,c*16),l.push(d)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',e.joints[c])}return new ic(o,l)})}loadAnimation(t){const e=this.json,n=this,i=e.animations[t],s=i.name?i.name:"animation_"+t,a=[],o=[],l=[],c=[],h=[];for(let u=0,d=i.channels.length;u<d;u++){const f=i.channels[u],p=i.samplers[f.sampler],_=f.target,g=_.node,m=i.parameters!==void 0?i.parameters[p.input]:p.input,M=i.parameters!==void 0?i.parameters[p.output]:p.output;_.node!==void 0&&(a.push(this.getDependency("node",g)),o.push(this.getDependency("accessor",m)),l.push(this.getDependency("accessor",M)),c.push(p),h.push(_))}return Promise.all([Promise.all(a),Promise.all(o),Promise.all(l),Promise.all(c),Promise.all(h)]).then(function(u){const d=u[0],f=u[1],p=u[2],_=u[3],g=u[4],m=[];for(let S=0,y=d.length;S<y;S++){const E=d[S],A=f[S],v=p[S],T=_[S],D=g[S];if(E===void 0)continue;E.updateMatrix&&E.updateMatrix();const L=n._createAnimationTracks(E,A,v,T,D);if(L)for(let I=0;I<L.length;I++)m.push(L[I])}const M=new Da(s,void 0,m);return Wn(M,i),M})}createNodeMesh(t){const e=this.json,n=this,i=e.nodes[t];return i.mesh===void 0?null:n.getDependency("mesh",i.mesh).then(function(s){const a=n._getNodeRef(n.meshCache,i.mesh,s);return i.weights!==void 0&&a.traverse(function(o){if(o.isMesh)for(let l=0,c=i.weights.length;l<c;l++)o.morphTargetInfluences[l]=i.weights[l]}),a})}loadNode(t){const e=this.json,n=this,i=e.nodes[t],s=n._loadNodeShallow(t),a=[],o=i.children||[];for(let c=0,h=o.length;c<h;c++)a.push(n.getDependency("node",o[c]));const l=i.skin===void 0?Promise.resolve(null):n.getDependency("skin",i.skin);return Promise.all([s,Promise.all(a),l]).then(function(c){const h=c[0],u=c[1],d=c[2];d!==null&&h.traverse(function(f){f.isSkinnedMesh&&f.bind(d,vM)});for(let f=0,p=u.length;f<p;f++)h.add(u[f]);if(h.userData.pivot!==void 0&&u.length>0){const f=h.userData.pivot,p=u[0];h.pivot=new C().fromArray(f),h.position.x-=f[0],h.position.y-=f[1],h.position.z-=f[2],p.position.set(0,0,0),delete h.userData.pivot}return h})}_loadNodeShallow(t){const e=this.json,n=this.extensions,i=this;if(this.nodeCache[t]!==void 0)return this.nodeCache[t];const s=e.nodes[t],a=s.name?i.createUniqueName(s.name):"",o=[],l=i._invokeOne(function(c){return c.createNodeMesh&&c.createNodeMesh(t)});return l&&o.push(l),s.camera!==void 0&&o.push(i.getDependency("camera",s.camera).then(function(c){return i._getNodeRef(i.cameraCache,s.camera,c)})),i._invokeAll(function(c){return c.createNodeAttachment&&c.createNodeAttachment(t)}).forEach(function(c){o.push(c)}),this.nodeCache[t]=Promise.all(o).then(function(c){let h;if(s.isBone===!0?h=new nd:c.length>1?h=new fe:c.length===1?h=c[0]:h=new Ie,h!==c[0])for(let u=0,d=c.length;u<d;u++)h.add(c[u]);if(s.name&&(h.userData.name=s.name,h.name=a),Wn(h,s),s.extensions&&Vi(n,h,s),s.matrix!==void 0){const u=new Kt;u.fromArray(s.matrix),h.applyMatrix4(u)}else s.translation!==void 0&&h.position.fromArray(s.translation),s.rotation!==void 0&&h.quaternion.fromArray(s.rotation),s.scale!==void 0&&h.scale.fromArray(s.scale);if(!i.associations.has(h))i.associations.set(h,{});else if(s.mesh!==void 0&&i.meshCache.refs[s.mesh]>1){const u=i.associations.get(h);i.associations.set(h,{...u})}return i.associations.get(h).nodes=t,h}),this.nodeCache[t]}loadScene(t){const e=this.extensions,n=this.json.scenes[t],i=this,s=new fe;n.name&&(s.name=i.createUniqueName(n.name)),Wn(s,n),n.extensions&&Vi(e,s,n);const a=n.nodes||[],o=[];for(let l=0,c=a.length;l<c;l++)o.push(i.getDependency("node",a[l]));return Promise.all(o).then(function(l){for(let h=0,u=l.length;h<u;h++){const d=l[h];d.parent!==null?s.add(kd(d)):s.add(d)}const c=h=>{const u=new Map;for(const[d,f]of i.associations)(d instanceof Mn||d instanceof qe)&&u.set(d,f);return h.traverse(d=>{const f=i.associations.get(d);f!=null&&u.set(d,f)}),u};return i.associations=c(s),s})}_createAnimationTracks(t,e,n,i,s){const a=[],o=t.name?t.name:t.uuid,l=[];function c(f){f.morphTargetInfluences&&l.push(f.name?f.name:f.uuid)}bi[s.path]===bi.weights?(c(t),t.isGroup&&t.children.forEach(c)):l.push(o);let h;switch(bi[s.path]){case bi.weights:h=Er;break;case bi.rotation:h=Ar;break;case bi.translation:case bi.scale:h=Na;break;default:n.itemSize===1?h=Er:h=Na;break}const u=i.interpolation!==void 0?fM[i.interpolation]:_r,d=this._getArrayFromAccessor(n);for(let f=0,p=l.length;f<p;f++){const _=new h(l[f]+"."+bi[s.path],e.array,d,u);i.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(_),a.push(_)}return a}_getArrayFromAccessor(t){let e=t.array;if(t.normalized){const n=kl(e.constructor),i=new Float32Array(e.length);for(let s=0,a=e.length;s<a;s++)i[s]=e[s]*n;e=i}return e}_createCubicSplineTrackInterpolant(t){t.createInterpolant=function(n){const i=this instanceof Ar?dM:Hd;return new i(this.times,this.values,this.getValueSize()/3,n)},t.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}}function yM(r,t,e){const n=t.attributes,i=new jn;if(n.POSITION!==void 0){const o=e.json.accessors[n.POSITION],l=o.min,c=o.max;if(l!==void 0&&c!==void 0){if(i.set(new C(l[0],l[1],l[2]),new C(c[0],c[1],c[2])),o.normalized){const h=kl(Es[o.componentType]);i.min.multiplyScalar(h),i.max.multiplyScalar(h)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;const s=t.targets;if(s!==void 0){const o=new C,l=new C;for(let c=0,h=s.length;c<h;c++){const u=s[c];if(u.POSITION!==void 0){const d=e.json.accessors[u.POSITION],f=d.min,p=d.max;if(f!==void 0&&p!==void 0){if(l.setX(Math.max(Math.abs(f[0]),Math.abs(p[0]))),l.setY(Math.max(Math.abs(f[1]),Math.abs(p[1]))),l.setZ(Math.max(Math.abs(f[2]),Math.abs(p[2]))),d.normalized){const _=kl(Es[d.componentType]);l.multiplyScalar(_)}o.max(l)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}i.expandByVector(o)}r.boundingBox=i;const a=new ti;i.getCenter(a.center),a.radius=i.min.distanceTo(i.max)/2,r.boundingSphere=a}function pu(r,t,e){const n=t.attributes,i=[];function s(a,o){return e.getDependency("accessor",a).then(function(l){r.setAttribute(o,l)})}for(const a in n){const o=Ol[a]||a.toLowerCase();o in r.attributes||i.push(s(n[a],o))}if(t.indices!==void 0&&!r.index){const a=e.getDependency("accessor",t.indices).then(function(o){r.setIndex(o)});i.push(a)}return ae.workingColorSpace!==yn&&"COLOR_0"in n&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${ae.workingColorSpace}" not supported.`),Wn(r,t),yM(r,t,e),Promise.all(i).then(function(){return t.targets!==void 0?mM(r,t.targets,e):r})}const Ce=new C(1,0,0),mu=new C(0,1,0),js=new C(0,0,1),gu=new en,ds=new jn,_u=new C,ko=new C,ua=new C,wi=(r,t,e)=>Math.min(e,Math.max(t,r)),Wi=(r,t,e,n)=>r+(t-r)*(1-Math.exp(-e*n));function da(r){return r.replace(/^mixamorig:?/i,"").replace(/_\d+(_\d+)*$/,"").replace(/[\s:_-]+/g,"").toLowerCase()}const Bl={lin:{file:"lin_fighter.glb",height:1.72,attackRange:[1.95,3.15],maxMetalness:.18,materials:{Bodymat:{roughness:.62,metalness:.02},Hairmat:{color:2365458,roughness:.6,metalness:0},Hatmat:{color:1710367,roughness:.72,metalness:.04},Maskmat:{color:2236714,roughness:.66,metalness:.04},Glovemat:{color:14275268,roughness:.58,metalness:.02},Shoesmat:{color:789519,roughness:.55,metalness:.08},Bottommat:{color:1447194,roughness:.62,metalness:.08},Topmat:{color:2367528,roughness:.55,metalness:.12}}},boyka:{file:"boyka_fighter.glb",height:1.86,rig:"clip",clipBank:"thug",maxMetalness:.12,materials:{Mat_Body:{roughness:.8,metalness:0},Mat_Accessories:{roughness:.64,metalness:.04}}},thug:{file:"thug_trim.glb",height:1.82,rig:"clip",maxMetalness:.04,materials:{body_upper:{roughness:.9,metalness:0},head:{roughness:.85,metalness:0},legs:{roughness:.9,metalness:0},shoes:{roughness:.72,metalness:.06}},materialTints:{machete:{body_upper:6122370,legs:3883600,shoes:2763310},bruiser:{body_upper:12089422,legs:7162416,shoes:3090980}}},enforcer:{file:"enforcer_trim.glb",height:1.88,rig:"generic",weapon:"machete",maxMetalness:.22,materials:{}}},SM=new Hv,Bo=new Map;function Gd(r,t){if(!r)return;r.isMeshStandardMaterial&&(r.metalness=Math.min(r.metalness??0,t.maxMetalness??.25),r.roughness!==void 0&&(r.roughness=Math.max(r.roughness,.45)),r.envMapIntensity=.7);const e=t.materials[r.name];e&&(e.color!==void 0&&r.color&&r.color.setHex(e.color),e.roughness!==void 0&&(r.roughness=e.roughness),e.metalness!==void 0&&(r.metalness=e.metalness))}function bM(r,t){r.traverse(e=>{if(!e.isMesh)return;e.castShadow=!1,e.receiveShadow=!1,e.frustumCulled=!1;const n=Array.isArray(e.material)?e.material:[e.material];for(const i of n)Gd(i,t)})}function Ka(r){const t=Bl[r];if(!t)return Promise.resolve(null);if(Bo.has(r))return Bo.get(r);const e=new URL(`models/${t.file}`,document.baseURI).href,n=SM.loadAsync(e).then(i=>(bM(i.scene,t),i)).catch(i=>(console.warn(`Character model “${r}” could not be loaded; using the procedural rig.`,i),null));return Bo.set(r,n),n}function wM(){return Promise.all(["lin","boyka","thug"].map(Ka))}function TM(r){return Ka(r)}function EM(r,t){Bl[t]&&Ka(t).then(e=>{if(!(!e||r.disposed))try{r.glbVisual=new AM(r,e,Bl[t])}catch(n){console.warn(`Character model “${t}” could not be mounted; keeping the procedural rig.`,n)}})}class AM{constructor(t,e,n){this.fighter=t,this.config=n,this.flash=0,this.time=Math.random()*4,this.stepPhase=0,this.specialTime=0,this.materials=[],this.bones={},this.model=kd(e.scene),this.model.rotation.y=n.yaw||0,this.model.traverse(s=>{s.isMesh&&(s.castShadow=!1,s.receiveShadow=!1,s.frustumCulled=!1,Array.isArray(s.material)?s.material=s.material.map(a=>this.cloneMaterial(a)):s.material=this.cloneMaterial(s.material))}),this.collectBones(),this.supportBones=[this.bones.leftFoot,this.bones.rightFoot,this.bones.leftToe,this.bones.rightToe].filter(Boolean),this.restRotations=new Map,this.model.traverse(s=>{if(!s.isBone)return;const a=da(s.name);this.restRotations.has(a)||this.restRotations.set(a,s.quaternion.clone())}),this.model.updateMatrixWorld(!0),ds.setFromObject(this.model).getSize(_u);const i=n.height/Math.max(.1,_u.y);this.model.scale.setScalar(i),this.model.updateMatrixWorld(!0),ds.setFromObject(this.model).getCenter(ko),this.model.position.x-=ko.x,this.model.position.z-=ko.z,this.model.position.y-=ds.min.y,this.group=new fe,this.group.add(this.model),t.root.add(this.group),t.body.visible=!1,this.setupAnimation(e.animations),this.snapToFloor(),this.baseY=this.model.position.y,this.restFootY=this.measureFootY(),(n.weapon==="machete"||this.fighter.opts?.weapon==="machete")&&this.attachWeapon()}measureFootY(){if(!this.supportBones?.length)return null;const t=this.fighter.root;t.updateMatrixWorld(!0);let e=1/0;for(const n of this.supportBones)ua.copy(n.getWorldPosition(ua)),t.worldToLocal(ua),e=Math.min(e,ua.y);return e}cloneMaterial(t){if(!t)return t;const e=t.clone();Gd(e,this.config);const n=this.fighter.characterKey,i=this.config.materialTints?.[n]?.[e.name];return i!==void 0&&i!==16777215&&e.color&&e.color.multiply(new Lt(i)),e.emissive&&(e.userData.baseEmissive=e.emissive.clone()),this.materials.push(e),e}collectBones(){this.config.rig==="generic"?this.collectGenericBones():this.collectMixamoBones()}collectMixamoBones(){this.model.traverse(t=>{if(!t.isBone)return;const e=t.name;e.includes("Hips")?this.bones.hips=t:e.includes("Spine1")?this.bones.spine1=t:e.includes("Spine2")?this.bones.spine2=t:e.includes("Spine_")?this.bones.spine=t:e.includes("Neck")?this.bones.neck=t:e.includes("Head_")?this.bones.head=t:e.includes("LeftUpLeg")?this.bones.leftUpLeg=t:e.includes("RightUpLeg")?this.bones.rightUpLeg=t:e.includes("LeftLeg")?this.bones.leftLeg=t:e.includes("RightLeg")?this.bones.rightLeg=t:e.includes("LeftFoot")?this.bones.leftFoot=t:e.includes("RightFoot")?this.bones.rightFoot=t:e.includes("LeftToeBase")?this.bones.leftToe=t:e.includes("RightToeBase")?this.bones.rightToe=t:e.includes("LeftForeArm")?this.bones.leftForeArm=t:e.includes("RightForeArm")?this.bones.rightForeArm=t:e.includes("LeftHand_")?this.bones.leftHand=t:e.includes("RightHand_")?this.bones.rightHand=t:e.includes("LeftArm")?this.bones.leftArm=t:e.includes("RightArm")&&(this.bones.rightArm=t)})}collectGenericBones(){this.model.traverse(t=>{if(!t.isBone)return;const e=t.name;e.startsWith("Hips")?this.bones.hips=t:e.startsWith("Spine 1")?this.bones.spine1=t:e.startsWith("Chest")?this.bones.spine2=t:e.startsWith("Spine_")?this.bones.spine=t:e.startsWith("Neck")?this.bones.neck=t:e.startsWith("Head")?this.bones.head=t:e.startsWith("Upper_Arm_L")?this.bones.leftArm=t:e.startsWith("Lower_Arm_L")?this.bones.leftForeArm=t:e.startsWith("Hand_L")?this.bones.leftHand=t:e.startsWith("Upper_Arm_R")?this.bones.rightArm=t:e.startsWith("Lower_Arm_R")?this.bones.rightForeArm=t:e.startsWith("Hand_R")?this.bones.rightHand=t:e.startsWith("Upper_Leg_L")?this.bones.leftUpLeg=t:e.startsWith("Lower_Leg_L")?this.bones.leftLeg=t:e.startsWith("Foot_L")?this.bones.leftFoot=t:e.startsWith("Upper_Leg_R")?this.bones.rightUpLeg=t:e.startsWith("Lower_Leg_R")?this.bones.rightLeg=t:e.startsWith("Foot_R")&&(this.bones.rightFoot=t)})}setupAnimation(t){if(this.mixer=new X0(this.model),this.config.rig==="generic"){const n=i=>t.find(s=>i.test(s.name));this.idleAction=this.makeLoopAction(n(/idle/i)),this.walkAction=this.makeLoopAction(n(/walk/i)),this.runAction=this.makeLoopAction(n(/run/i)),this.idleAction&&this.idleAction.setEffectiveWeight(1),this.mixer.update(0);return}if(this.config.rig==="clip"){const n=i=>t.find(s=>i.test(s.name));this.idleAction=this.makeLoopAction(n(/^Idle$/i)),this.walkAction=this.makeLoopAction(n(/^Walking$/i)),this.runAction=this.makeLoopAction(n(/^Running$/i)),this.punchAction=this.makeOneShot(n(/^Boxing_1$/i)),this.punch2Action=this.makeOneShot(n(/^Boxing_2$/i)||n(/^Boxing_1$/i)),this.hitAction=this.makeOneShot(n(/^Hit$/i)),this.idleAction&&this.idleAction.setEffectiveWeight(1),this.mixer.update(0),this.config.clipBank&&this.mountClipBank(this.config.clipBank);return}const e=t[0]||null;e&&(this.clip=e,this.baseAction=this.makeAction(e,"guard",null,null),this.baseAction.play(),this.baseAction.paused=!0,this.baseAction.time=0,this.baseAction.setEffectiveWeight(1),this.attackAction=this.makeAction(e,"attack",this.config.attackRange[0],this.config.attackRange[1]),this.attackAction.play(),this.attackAction.paused=!0,this.attackAction.time=0,this.attackAction.setEffectiveWeight(0),this.mixer.update(0))}mountClipBank(t){Ka(t).then(e=>{if(!e||!this.model||this.clipBankMounted)return;this.clipBankMounted=!0;const n=e.animations||[],i=m=>n.find(M=>m.test(M.name)),s=i(/^Walking$/i),a=i(/^Running$/i),o=i(/^Boxing_1$/i),l=i(/^Boxing_2$/i),c=i(/^Kick_1$/i)||i(/^Kick_2$/i),h=i(/^Hit$/i),u=new Map;e.scene?.traverse(m=>{if(!m.isBone)return;const M=da(m.name);u.has(M)||u.set(M,m.quaternion.clone())});const d=(m,M,S,y)=>{if(!m)return null;const E=30,A=Nh.subclip(m,M,Math.max(0,Math.round(S*E)),Math.min(Math.round(m.duration*E),Math.round(y*E)),E);return A.name=M,A};s&&!this.walkAction&&(this.walkAction=this.makeLoopAction(this.retargetClip(s,"Walk",u))),a&&!this.runAction&&(this.runAction=this.makeLoopAction(this.retargetClip(a,"Run",u)));const f=this.retargetClip(o,"Punch",u),p=this.retargetClip(o,"Cross",u),_=this.retargetClip(l,"Hook",u),g=this.retargetClip(c,"Kick",u);if(f&&!this.punchAction&&(this.punchAction=this.makeOneShot(d(f,"Punch",.2,.68))),p&&!this.punch2Action&&(this.punch2Action=this.makeOneShot(d(p,"Cross",.37,.87))),_&&(this.hookAction=this.makeOneShot(d(_,"Hook",.45,.95))),g&&(this.kickAction=this.makeOneShot(d(g,"Kick",.29,1.19))),h&&!this.hitAction){const m=this.retargetClip(h,"Hit",u);this.hitAction=this.makeOneShot(d(m,"Hit",.05,.65))}})}buildBoneNameMap(){if(this.boneNameMap)return this.boneNameMap;const t=new Map;return this.model.traverse(e=>{e.isBone&&t.set(da(e.name),e.name)}),this.boneNameMap=t,t}retargetClip(t,e,n){if(!t)return null;const i=this.buildBoneNameMap(),s=[];for(const a of t.tracks){const o=a.name.lastIndexOf(".");if(o<0||a.name.slice(o+1)!=="quaternion")continue;const l=da(a.name.slice(0,o)),c=i.get(l);if(!c)continue;const h=a.clone(),u=n?.get(l),d=this.restRotations?.get(l);if(u&&d){const f=u.clone().invert(),p=new en,_=h.values;for(let g=0;g<_.length;g+=4)p.set(_[g],_[g+1],_[g+2],_[g+3]),p.premultiply(f).premultiply(d),_[g]=p.x,_[g+1]=p.y,_[g+2]=p.z,_[g+3]=p.w}h.name=`${c}.quaternion`,s.push(h)}return s.length<8?null:new Da(e,t.duration,s)}makeLoopAction(t){if(!t)return null;const e=this.mixer.clipAction(t);return e.setLoop(Bu,1/0),e.play(),e.setEffectiveWeight(0),e}makeOneShot(t){if(!t)return null;const e=this.mixer.clipAction(t);return e.setLoop(Rl,1),e.clampWhenFinished=!0,e.play(),e.paused=!0,e.setEffectiveWeight(0),e}attachWeapon(){const t=this.bones.rightHand;if(!t)return;this.model.updateMatrixWorld(!0);const e=new C;t.getWorldScale(e);const n=1/Math.max(1e-4,e.x),i=this.fighter.buildMachete(t);i.scale.setScalar(n),i.position.set(0,.02,.01),i.rotation.set(0,0,Math.PI),this.weapon=i}makeAction(t,e,n,i){let s=t;n!==null&&i!==null&&(s=Nh.subclip(t,`${e}-${t.name}`,Math.max(0,Math.round(n*30)),Math.max(1,Math.round(i*30)),30));const a=this.mixer.clipAction(s);return a.setLoop(Rl,1),a.clampWhenFinished=!0,a}snapToFloor(){this.model&&(this.model.updateMatrixWorld(!0),ds.setFromObject(this.model),Number.isFinite(ds.min.y)&&(this.model.position.y-=ds.min.y))}rotateBone(t,e,n){!t||Math.abs(n)<1e-5||(gu.setFromAxisAngle(e,n),t.quaternion.premultiply(gu))}updateGenericClips(t,e,n,i){const s=i||n==="hit"?"idle":e>.7?"run":e>.04?"walk":"idle",a={idle:this.idleAction,walk:this.walkAction,run:this.runAction};for(const[o,l]of Object.entries(a))l&&l.setEffectiveWeight(Wi(l.getEffectiveWeight(),o===s?1:0,7,t));this.walkAction&&(this.walkAction.timeScale=.75+e*.55),this.runAction&&(this.runAction.timeScale=.8+Math.max(0,e-.55)*1.4),this.mixer.update(t)}updateClipRig(t,e,n,i,s){const a=this.fighter.characterKey==="bruiser";let o=null;if(s){const h=e.attackPose||"";this.kickAction&&/mawashi|kick|heavy|ger[iy]/i.test(h)?o=this.kickAction:a&&this.punch2Action?o=this.punch2Action:h==="gyaku"?o=this.punch2Action||this.punchAction:h==="shuto"?o=this.hookAction||this.punch2Action||this.punchAction:o=this.punchAction||this.punch2Action}else n==="hit"&&this.hitAction&&(o=this.hitAction);const l=o?null:i>.6?"run":i>.04?"walk":"idle",c={idle:this.idleAction,walk:this.walkAction,run:this.runAction};for(const[h,u]of Object.entries(c))u&&u.setEffectiveWeight(Wi(u.getEffectiveWeight(),h===l?1:0,7,t));if(this.walkAction&&(this.walkAction.timeScale=.85+i*.5),this.runAction&&(this.runAction.timeScale=.9+Math.max(0,i-.6)*1.2),this.walkAction&&this.runAction){const h=this.walkAction.getEffectiveWeight(),u=this.runAction.getEffectiveWeight();if(h>.02&&u>.02){const d=this.walkAction.getClip().duration||1,f=this.runAction.getClip().duration||1;this.runAction.time=this.walkAction.time%d/d*f}}for(const h of[this.punchAction,this.punch2Action,this.hookAction,this.kickAction,this.hitAction])!h||h===o||(h.setEffectiveWeight(0),h.paused=!0);if(o){const h=o.getClip().duration,u=n==="hit"?1-wi(e.hit||0,0,1):wi(e.attackT||0,0,1);o.paused=!0,o.time=wi(u,0,.999)*h,o.setEffectiveWeight(1)}this.mixer.update(t)}update(t,e={}){if(!this.model)return;this.time+=t;const n=e.state||"idle",i=wi(e.speed||0,0,1),s=n==="attack"||n==="special",a=this.attackAction?.getClip().duration||1,o=this.config.rig==="generic",l=this.config.rig==="clip";o?this.updateGenericClips(t,i,n,s):l?this.updateClipRig(t,e,n,i,s):this.attackAction&&this.baseAction&&(s?(n==="special"?(this.specialTime+=t*2.1,this.attackAction.time=this.specialTime%a):this.attackAction.time=wi(e.attackT||0,0,1)*(a-.001),this.attackAction.setEffectiveWeight(1),this.baseAction.setEffectiveWeight(0)):(this.attackAction.setEffectiveWeight(0),this.baseAction.setEffectiveWeight(1)),this.mixer.update(t));const c=i>.04&&!s;if(c&&(this.stepPhase+=t*(8.5+i*6.5)),!o&&!l){const f=c?Math.sin(this.stepPhase)*.44*i:0,p=c?Math.max(0,-Math.sin(this.stepPhase))*.62*i:0,_=c?Math.max(0,Math.sin(this.stepPhase))*.62*i:0;this.rotateBone(this.bones.leftUpLeg,Ce,-f),this.rotateBone(this.bones.rightUpLeg,Ce,f),this.rotateBone(this.bones.leftLeg,Ce,p),this.rotateBone(this.bones.rightLeg,Ce,_),this.rotateBone(this.bones.leftFoot,Ce,-p*.35),this.rotateBone(this.bones.rightFoot,Ce,-_*.35),this.rotateBone(this.bones.leftArm,Ce,-f*.18),this.rotateBone(this.bones.rightArm,Ce,f*.18)}else if(s){const f=wi(e.attackT||0,0,1),p=Math.sin(Math.PI*Math.min(1,f/.45)),_=Math.sin(Math.PI*wi((f-.3)/.7,0,1));this.rotateBone(this.bones.rightArm,Ce,1.35*p-.85*_),this.rotateBone(this.bones.rightForeArm,Ce,.5*p-.35*_),this.rotateBone(this.bones.leftArm,Ce,.5*p-.2*_),this.rotateBone(this.bones.spine2,mu,.35*p-.45*_),this.rotateBone(this.bones.spine1,mu,.18*p-.22*_)}if(l){if(n==="block")this.rotateBone(this.bones.leftForeArm,Ce,-.85),this.rotateBone(this.bones.rightForeArm,Ce,-.85),this.rotateBone(this.bones.leftArm,Ce,.35),this.rotateBone(this.bones.rightArm,Ce,.35);else if(n==="victory"){const p=1.55+(.5+.5*Math.sin(this.time*2.8))*.22;this.rotateBone(this.bones.leftArm,js,p),this.rotateBone(this.bones.rightArm,js,-p),this.rotateBone(this.bones.leftForeArm,Ce,-.5),this.rotateBone(this.bones.rightForeArm,Ce,-.5),this.rotateBone(this.bones.spine2,Ce,-.07),this.rotateBone(this.bones.head,Ce,.05)}}else{const f=Math.sin(this.time*1.55)*(c?.004:.009);if(this.rotateBone(this.bones.spine,Ce,f),this.rotateBone(this.bones.spine2,js,Math.sin(this.time*.85)*.006),e.hit>0){const p=Math.sin(wi(e.hit,0,1)*Math.PI);this.rotateBone(this.bones.spine,Ce,-.18*p),this.rotateBone(this.bones.spine1,Ce,-.12*p),this.rotateBone(this.bones.head,Ce,-.2*p)}if(n==="block")this.rotateBone(this.bones.spine,Ce,.06),this.rotateBone(this.bones.leftArm,Ce,.12),this.rotateBone(this.bones.rightArm,Ce,.12);else if(n==="victory"){const p=Math.max(0,Math.sin(this.time*3.1));this.rotateBone(this.bones.leftArm,js,.38*p),this.rotateBone(this.bones.rightArm,js,-.38*p)}}const h=n==="dodge"?-.22:0;this.group.rotation.z=Wi(this.group.rotation.z,h+(e.lean||0)*.55,10,t),this.group.rotation.x=Wi(this.group.rotation.x,(e.leanX||0)*.4,10,t);const u=c?Math.abs(Math.sin(this.stepPhase*2))*.018*i:0;if(this.group.position.y=Wi(this.group.position.y,u,14,t),c&&this.restFootY!==null){const f=this.measureFootY();if(f!==null){const p=this.model.position.y+(this.restFootY-f);this.model.position.y=Wi(this.model.position.y,p,32,t)}}else this.model.position.y=Wi(this.model.position.y,this.baseY,12,t);this.flash=Math.max(0,this.flash-t*5.2);const d=this.flash;for(const f of this.materials){if(!f.emissive)continue;const p=f.userData.baseEmissive;p&&f.emissive.setRGB(p.r+d*.9,p.g+d*.12,p.b+d*.08)}}setFlash(t=1){this.flash=Math.max(this.flash,t)}dispose(){this.fighter.root.remove(this.group),this.mixer?.stopAllAction();for(const t of this.materials)t.dispose?.();this.materials=[],this.model=null,this.group=null}}const Fa=Math.PI*2,ui=(r,t,e)=>Math.min(e,Math.max(t,r)),cn=(r,t,e,n)=>r+(t-r)*(1-Math.exp(-e*n)),xu=new Map;function ni(r,t){let e=xu.get(r);return e||(e=t(),xu.set(r,e)),e}const Nn=(r,t)=>ni(`cap${r}-${t}`,()=>new Xa(r,t,4,10)),ve=()=>ni("sphere",()=>new Di(1,14,10)),yc=.081,Oa=.112,Sc=.09,ka=.02;function bc(r){const t=Math.max(0,-r),e=Math.max(0,r);return{w:1-.12*t-.5*Math.pow(t,3.2)-.055*Math.pow(e,2.2),d:1-.16*Math.pow(t,1.6)-.05*Math.pow(e,2.2)}}const RM=()=>ni("headDeformed",()=>{const r=new Di(1,48,32),t=r.attributes.position;for(let e=0;e<t.count;e++){const n=t.getY(e),{w:i,d:s}=bc(n);t.setX(e,t.getX(e)*i),t.setZ(e,t.getZ(e)*s)}return r.computeVertexNormals(),r}),CM=r=>ni(`hairShell-${r?1:0}`,()=>{const n=[],i=[],s=[],o=r?c=>Math.PI*(.31+.012*Math.sin(c-.5)+.44*Math.pow((1-Math.cos(c))*.5,1.4)+.004*Math.sin(7*c+.4)):c=>Math.PI*(.34+.012*Math.sin(c-.5)+.44*Math.pow((1-Math.cos(c))*.5,1.4)+.004*Math.sin(7*c+.4));n.push(0,ka+Oa*1.095,0),i.push(.5,1);for(let c=1;c<=20;c++){const h=c/20;for(let u=0;u<56;u++){const d=u/56*Fa,f=o(d)*h,p=Math.cos(f),{w:_,d:g}=bc(p),m=Math.sin(f),M=1.035+.055*Math.pow(1-h,1.6),S=1+.012*Math.sin(3*d+1.1)*Math.sin(f*2.4),y=1-.035*Math.exp(-Math.pow((d- -.38)/.055,2));n.push(m*Math.sin(d)*_*yc*M*S*y,ka+p*Oa*(1.03+.05*Math.pow(1-h,1.6)),m*Math.cos(d)*g*Sc*M*S*y),r?i.push(1-h,u/56):i.push(u/56,1-h)}}for(let c=0;c<56;c++)s.push(0,1+c,1+(c+1)%56);for(let c=1;c<20;c++){const h=1+(c-1)*56,u=1+c*56;for(let d=0;d<56;d++){const f=(d+1)%56,p=h+d,_=h+f,g=u+d,m=u+f;s.push(p,g,_,_,g,m)}}const l=new Oe;return l.setAttribute("position",new he(n,3)),l.setAttribute("uv",new he(i,2)),l.setIndex(s),l.computeVertexNormals(),l}),LM=()=>ni("nose",()=>{const r=new Xa(1,1.4,8,18),t=r.attributes.position;for(let e=0;e<t.count;e++){const n=ui(t.getY(e)/1.7,-1,1),i=ui((1-n)*.5,0,1),s=.45+.9*i*i,a=.2+.8*i*i;t.setX(e,t.getX(e)*s),t.setZ(e,t.getZ(e)*a)}return r.computeVertexNormals(),r}),Pe=()=>ni("box",()=>new ue(1,1,1)),fs=(r,t,e,n)=>ni(`rb${r}-${t}-${e}-${n}`,()=>new Mc(r,t,e,2,n)),Xn=(r,t,e,n=10)=>ni(`cyl${r}-${t}-${e}-${n}`,()=>new Li(r,t,e,n)),vu=ni("torso",()=>{const r=[[.112,-.3],[.128,-.27],[.132,-.22],[.137,-.15],[.148,-.07],[.162,.01],[.174,.09],[.174,.14],[.163,.19],[.14,.235],[.104,.262],[.06,.272]].map(([e,n])=>new st(e,n)),t=new dc(r,14);return t.scale(1,1,.72),t}),PM=ni("pelvis",()=>{const r=new Di(1,12,8);return r.scale(.155,.112,.114),r});new Me({color:14209734});new Me({color:1709330});new Me({color:4860454});function at(r,t,e,n=0,i=0,s=0,a=1,o=1,l=1,c=0,h=0,u=0){const d=new St(t,e);return d.position.set(n,i,s),d.scale.set(a,o,l),d.rotation.set(c,h,u),d.castShadow=!1,d.receiveShadow=!1,r.add(d),d}const x=r=>r*Math.PI/180,de={hips:[0,0,0],spine:[.04,-.1,0],chest:[.02,-.06,0],neck:[0,.04,0],head:[0,.06,0],shoulderL:[x(-24),x(-10),x(10)],elbowL:[x(-114),0,x(4)],wristL:[x(4),0,x(-6)],shoulderR:[x(-28),x(10),x(-12)],elbowR:[x(-112),0,x(-4)],wristR:[x(2),0,x(6)],hipL:[x(-8),0,x(5)],kneeL:[x(14),0,0],ankleL:[x(-6),0,0],hipR:[x(7),0,x(-5)],kneeR:[x(11),0,0],ankleR:[x(-4),0,0]},IM={...de,spine:[.02,-.04,0],chest:[.01,-.02,0],shoulderL:[x(-20),x(-8),x(12)],elbowL:[x(-52),0,x(2)],shoulderR:[x(-12),x(8),x(-14)],elbowR:[x(-32),0,x(-2)]},Zt=r=>({...de,...r}),ps={chainR:[{t:0,p:de},{t:.2,p:Zt({spine:[.02,-.22,0],chest:[.01,-.16,0],shoulderR:[x(-46),x(10),x(-30)],elbowR:[x(-112),0,0]})},{t:.42,p:Zt({spine:[.06,x(24),0],chest:[.03,x(18),0],shoulderR:[x(-86),x(2),x(-6)],elbowR:[x(-4),0,0],wristR:[0,0,0],shoulderL:[x(-58),x(-10),x(26)],elbowL:[x(-108),0,0],hipL:[x(-14),0,x(5)],kneeL:[x(20),0,0]})},{t:.64,p:Zt({spine:[.06,x(20),0],chest:[.03,x(16),0],shoulderR:[x(-86),x(2),x(-6)],elbowR:[x(-10),0,0],shoulderL:[x(-56),x(-10),x(26)],elbowL:[x(-104),0,0]})},{t:1,p:de}],chainL:[{t:0,p:de},{t:.2,p:Zt({spine:[.02,x(20),0],chest:[.01,x(14),0],shoulderL:[x(-46),x(-10),x(30)],elbowL:[x(-112),0,0]})},{t:.42,p:Zt({spine:[.06,x(-24),0],chest:[.03,x(-18),0],shoulderL:[x(-86),x(-2),x(6)],elbowL:[x(-4),0,0],wristL:[0,0,0],shoulderR:[x(-58),x(10),x(-26)],elbowR:[x(-108),0,0],hipR:[x(-14),0,x(-5)],kneeR:[x(20),0,0]})},{t:.64,p:Zt({spine:[.06,x(-20),0],chest:[.03,x(-16),0],shoulderL:[x(-86),x(-2),x(6)],elbowL:[x(-10),0,0],shoulderR:[x(-56),x(10),x(-26)],elbowR:[x(-104),0,0]})},{t:1,p:de}],palm:[{t:0,p:de},{t:.24,p:Zt({spine:[-.08,0,0],shoulderL:[x(-30),x(-4),x(18)],elbowL:[x(-126),0,0],shoulderR:[x(-30),x(4),x(-18)],elbowR:[x(-126),0,0]})},{t:.45,p:Zt({spine:[x(16),0,0],chest:[x(10),0,0],shoulderL:[x(-88),x(-8),x(4)],elbowL:[x(-14),0,0],wristL:[x(-20),0,0],shoulderR:[x(-88),x(8),x(-4)],elbowR:[x(-14),0,0],wristR:[x(-20),0,0],hipL:[x(-20),0,x(5)],kneeL:[x(24),0,0],hipR:[x(14),0,x(-5)],kneeR:[x(8),0,0]})},{t:.68,p:Zt({spine:[x(14),0,0],chest:[x(8),0,0],shoulderL:[x(-86),x(-8),x(4)],elbowL:[x(-20),0,0],shoulderR:[x(-86),x(8),x(-4)],elbowR:[x(-20),0,0]})},{t:1,p:de}],lowKick:[{t:0,p:de},{t:.22,p:Zt({spine:[x(-6),x(-8),0],hipR:[x(-30),0,x(-8)],kneeR:[x(62),0,0]})},{t:.44,p:Zt({spine:[x(-16),x(-16),0],chest:[x(-6),x(-10),0],hipR:[x(-62),0,x(-14)],kneeR:[x(4),0,0],ankleR:[x(-16),0,0],hipL:[x(-6),0,x(5)],kneeL:[x(24),0,0],shoulderL:[x(-40),x(-12),x(30)],elbowL:[x(-80),0,0],shoulderR:[x(-38),x(12),x(-30)],elbowR:[x(-76),0,0]})},{t:.66,p:Zt({spine:[x(-12),x(-12),0],hipR:[x(-58),0,x(-12)],kneeR:[x(16),0,0]})},{t:1,p:de}],gyaku:[{t:0,p:de},{t:.24,p:Zt({spine:[0,x(-24),0],chest:[0,x(-16),0],shoulderR:[x(-34),x(12),x(-34)],elbowR:[x(-120),0,0],shoulderL:[x(-40),x(-10),x(26)],elbowL:[x(-100),0,0]})},{t:.47,p:Zt({spine:[x(8),x(38),0],chest:[x(4),x(26),0],shoulderR:[x(-88),0,x(-4)],elbowR:[0,0,0],wristR:[0,0,0],shoulderL:[x(36),x(18),x(42)],elbowL:[x(-126),0,0],hipL:[x(-22),0,x(5)],kneeL:[x(30),0,0],hipR:[x(16),0,x(-5)],kneeR:[x(8),0,0]})},{t:.7,p:Zt({spine:[x(6),x(34),0],chest:[x(3),x(22),0],shoulderR:[x(-86),0,x(-4)],elbowR:[x(-6),0,0],shoulderL:[x(34),x(18),x(42)],elbowL:[x(-122),0,0]})},{t:1,p:de}],kizami:[{t:0,p:de},{t:.18,p:Zt({spine:[0,x(16),0],shoulderL:[x(-40),x(-8),x(24)],elbowL:[x(-100),0,0]})},{t:.4,p:Zt({spine:[x(4),x(-20),0],chest:[x(2),x(-14),0],shoulderL:[x(-84),x(-4),x(8)],elbowL:[x(-6),0,0],shoulderR:[x(-58),x(10),x(-26)],elbowR:[x(-106),0,0],hipR:[x(-10),0,x(-5)],kneeR:[x(18),0,0]})},{t:.62,p:Zt({spine:[x(4),x(-16),0],shoulderL:[x(-82),x(-4),x(8)],elbowL:[x(-12),0,0]})},{t:1,p:de}],shuto:[{t:0,p:de},{t:.22,p:Zt({spine:[0,x(-18),0],shoulderR:[x(-118),x(20),x(-46)],elbowR:[x(-84),0,0],wristR:[x(20),0,x(-30)]})},{t:.44,p:Zt({spine:[x(6),x(34),0],chest:[x(2),x(22),0],shoulderR:[x(-76),x(2),x(18)],elbowR:[x(-18),0,0],wristR:[0,x(30),x(40)],shoulderL:[x(-46),x(-10),x(28)],elbowL:[x(-100),0,0],hipL:[x(-18),0,x(5)],kneeL:[x(26),0,0]})},{t:.68,p:Zt({spine:[x(4),x(30),0],shoulderR:[x(-74),x(2),x(16)],elbowR:[x(-26),0,0],wristR:[0,x(30),x(40)]})},{t:1,p:de}],mawashi:[{t:0,p:de},{t:.24,p:Zt({spine:[x(-8),x(-24),0],chest:[x(-4),x(-16),0],hipR:[x(-46),0,x(-42)],kneeR:[x(78),0,0],hipL:[0,0,x(8)],kneeL:[x(16),0,0]})},{t:.46,p:Zt({spine:[x(-24),x(-38),0],chest:[x(-10),x(-24),0],hipR:[x(-86),0,x(-58)],kneeR:[x(6),0,0],ankleR:[x(-10),0,x(-20)],hipL:[x(6),0,x(10)],kneeL:[x(30),0,0],shoulderL:[x(-26),x(-18),x(50)],elbowL:[x(-58),0,0],shoulderR:[x(-20),x(20),x(-54)],elbowR:[x(-52),0,0]})},{t:.68,p:Zt({spine:[x(-20),x(-32),0],hipR:[x(-82),0,x(-52)],kneeR:[x(16),0,0]})},{t:1,p:de}],enemyPunchR:[{t:0,p:de},{t:.3,p:Zt({spine:[0,-.22,0],shoulderR:[x(-36),x(10),x(-32)],elbowR:[x(-110),0,0]})},{t:.52,p:Zt({spine:[x(8),x(22),0],chest:[x(4),x(16),0],shoulderR:[x(-84),0,x(-8)],elbowR:[x(-8),0,0],shoulderL:[x(-54),x(-8),x(24)],elbowL:[x(-100),0,0],hipL:[x(-12),0,x(5)],kneeL:[x(20),0,0]})},{t:.72,p:Zt({spine:[x(6),x(18),0],shoulderR:[x(-80),0,x(-8)],elbowR:[x(-16),0,0]})},{t:1,p:de}],enemySlash:[{t:0,p:de},{t:.34,p:Zt({spine:[x(-4),x(-40),0],chest:[x(-2),x(-24),0],shoulderR:[x(-132),x(24),x(-30)],elbowR:[x(-60),0,0],wristR:[x(-20),0,x(-10)],shoulderL:[x(-30),x(-10),x(34)],elbowL:[x(-70),0,0],hipL:[x(-10),0,x(5)],kneeL:[x(24),0,0]})},{t:.52,p:Zt({spine:[x(14),x(46),0],chest:[x(6),x(30),0],shoulderR:[x(-64),x(-6),x(30)],elbowR:[x(-20),0,0],wristR:[x(16),0,x(24)],shoulderL:[x(-48),x(-10),x(28)],elbowL:[x(-96),0,0],hipL:[x(-22),0,x(5)],kneeL:[x(30),0,0],hipR:[x(18),0,x(-5)],kneeR:[x(8),0,0]})},{t:.72,p:Zt({spine:[x(10),x(40),0],chest:[x(4),x(26),0],shoulderR:[x(-58),x(-6),x(34)],elbowR:[x(-28),0,0],wristR:[x(16),0,x(24)]})},{t:1,p:de}],enemyHeavy:[{t:0,p:de},{t:.38,p:Zt({spine:[x(-10),x(-30),0],shoulderR:[x(-146),x(30),x(-44)],elbowR:[x(-72),0,0],shoulderL:[x(-40),x(-16),x(40)],elbowL:[x(-90),0,0]})},{t:.58,p:Zt({spine:[x(22),x(38),0],chest:[x(8),x(24),0],shoulderR:[x(-58),x(-10),x(36)],elbowR:[x(-12),0,0],wristR:[x(20),0,x(26)],hipL:[x(-26),0,x(5)],kneeL:[x(34),0,0],hipR:[x(20),0,x(-5)],kneeR:[x(6),0,0]})},{t:.76,p:Zt({spine:[x(18),x(34),0],shoulderR:[x(-54),x(-10),x(38)],elbowR:[x(-22),0,0]})},{t:1,p:de}],block:[{t:0,p:de},{t:.18,p:Zt({spine:[x(-6),0,0],chest:[x(-4),0,0],shoulderL:[x(-72),x(-16),x(40)],elbowL:[x(-118),0,0],wristL:[x(-14),0,x(-18)],shoulderR:[x(-74),x(16),x(-40)],elbowR:[x(-116),0,0],wristR:[x(-14),0,x(18)],hipL:[x(-10),0,x(5)],kneeL:[x(24),0,0],hipR:[x(10),0,x(-5)],kneeR:[x(20),0,0]})},{t:1,p:Zt({spine:[x(-6),0,0],chest:[x(-4),0,0],shoulderL:[x(-72),x(-16),x(40)],elbowL:[x(-118),0,0],wristL:[x(-14),0,x(-18)],shoulderR:[x(-74),x(16),x(-40)],elbowR:[x(-116),0,0],wristR:[x(-14),0,x(18)],hipL:[x(-10),0,x(5)],kneeL:[x(24),0,0],hipR:[x(10),0,x(-5)],kneeR:[x(20),0,0]})}],dodge:[{t:0,p:de},{t:.25,p:Zt({spine:[x(26),0,x(-8)],chest:[x(12),0,0],hips:[0,0,x(6)],shoulderL:[x(-52),x(-14),x(34)],elbowL:[x(-92),0,0],shoulderR:[x(-56),x(14),x(-34)],elbowR:[x(-90),0,0],hipL:[x(-38),0,x(5)],kneeL:[x(52),0,0],hipR:[x(28),0,x(-5)],kneeR:[x(44),0,0]})},{t:.6,p:Zt({spine:[x(20),0,x(-4)],shoulderL:[x(-50),x(-14),x(34)],elbowL:[x(-88),0,0],shoulderR:[x(-54),x(14),x(-34)],elbowR:[x(-86),0,0],hipL:[x(-28),0,x(5)],kneeL:[x(40),0,0],hipR:[x(22),0,x(-5)],kneeR:[x(34),0,0]})},{t:1,p:de}],hit:[{t:0,p:de},{t:.2,p:Zt({spine:[x(-18),x(-10),x(4)],chest:[x(-8),0,0],head:[x(-22),0,x(-8)],shoulderL:[x(-30),x(-18),x(40)],elbowL:[x(-58),0,0],shoulderR:[x(-26),x(18),x(-44)],elbowR:[x(-52),0,0],hipL:[x(6),0,x(5)],kneeL:[x(22),0,0],hipR:[x(-8),0,x(-5)],kneeR:[x(26),0,0]})},{t:.5,p:Zt({spine:[x(-8),x(-4),0],head:[x(-10),0,x(-4)],shoulderL:[x(-40),x(-14),x(34)],elbowL:[x(-72),0,0],shoulderR:[x(-36),x(14),x(-38)],elbowR:[x(-68),0,0]})},{t:1,p:de}],victory:[{t:0,p:de},{t:.35,p:Zt({spine:[x(-8),0,0],shoulderL:[x(-168),x(-10),x(10)],elbowL:[x(-24),0,0],shoulderR:[x(-168),x(10),x(-10)],elbowR:[x(-24),0,0],head:[x(-8),0,0]})},{t:1,p:Zt({spine:[x(-8),0,0],shoulderL:[x(-168),x(-10),x(10)],elbowL:[x(-24),0,0],shoulderR:[x(-168),x(10),x(-10)],elbowR:[x(-24),0,0],head:[x(-8),0,0]})}]},Vd=Object.keys(de);function NM(r,t,e){const n={};for(const i of Vd){const s=r[i]||[0,0,0],a=t[i]||[0,0,0];n[i]=[s[0]+(a[0]-s[0])*e,s[1]+(a[1]-s[1])*e,s[2]+(a[2]-s[2])*e]}return n}function tr(r,t){t=ui(t,0,1);for(let e=0;e<r.length-1;e++){const n=r[e],i=r[e+1];if(t<=i.t){const s=Math.max(1e-4,i.t-n.t),a=(t-n.t)/s,o=a*a*(3-2*a);return NM(n.p,i.p,o)}}return r[r.length-1].p}const Mu={lin:{skin:13011816,hair:1183245,top:1776671,top2:1052947,pants:1645085,shoes:789517,accent:11740202,wrap:14076338,sole:657930},kenta:{skin:12618340,hair:920587,top:14275266,top2:13222319,pants:2303014,shoes:1184274,accent:11740202,wrap:14208438,sole:723723},thug:{skin:10119241,hair:854794,top:3948870,top2:2764081,pants:2830138,shoes:1513240,accent:9380648,wrap:11904398,sole:723723},machete:{skin:11565654,hair:723465,top:2500907,top2:1776927,pants:2435632,shoes:1250067,accent:10561580,wrap:12036241,sole:657930},bruiser:{skin:9264448,hair:657672,top:4867136,top2:3485998,pants:2895668,shoes:1315860,accent:10231847,wrap:11114626,sole:657930},enforcer:{skin:11039568,hair:723465,top:1908513,top2:1316118,pants:2040358,shoes:921103,accent:12724782,wrap:12627603,sole:592137}},zo=new Map;function DM(r){if(zo.has(r))return zo.get(r);const t=192,e=document.createElement("canvas");e.width=e.height=t;const n=e.getContext("2d"),i="#"+r.toString(16).padStart(6,"0");n.fillStyle=i,n.fillRect(0,0,t,t);for(let a=0;a<28;a++){const o=Math.random()*t,l=Math.random()*t,c=18+Math.random()*58,h=Math.random()<.45,u=n.createRadialGradient(o,l,0,o,l,c);u.addColorStop(0,h?"rgba(120,92,70,.09)":"rgba(0,0,0,.10)"),u.addColorStop(1,"rgba(0,0,0,0)"),n.fillStyle=u;for(const d of[-t,0,t])n.save(),n.translate(d,0),n.fillRect(o-c,l-c,c*2,c*2),n.restore()}for(let a=0;a<520;a++){const o=Math.random()*t,l=(Math.random()-.5)*24,c=Math.random()<.4;n.strokeStyle=c?"rgba(180,145,112,.028)":"rgba(0,0,0,.055)",n.lineWidth=.4+Math.random()*1.1;for(const h of[-t,0,t])n.beginPath(),n.moveTo(o+h,-6),n.quadraticCurveTo(o+h+l,t*.45,o+h+l*1.6,t+6),n.stroke()}for(let a=0;a<40;a++){const o=Math.random()*t;n.strokeStyle="rgba(255,232,200,.04)",n.lineWidth=.6+Math.random()*1.4;for(const l of[-t,0,t])n.beginPath(),n.moveTo(o+l,Math.random()*t*.3),n.quadraticCurveTo(o+l+10,t*.5,o+l+3,t),n.stroke()}const s=new pn(e);return s.colorSpace=ge,s.wrapS=s.wrapT=Ii,s.repeat.set(3,2),zo.set(r,s),s}function UM(r){const t=(a,o={})=>new Be({color:a,...o}),e=new ze({color:r.skin,shininess:10,specular:2759184,emissive:656901}),n=new ze({color:new Lt(r.skin).multiplyScalar(.9),shininess:2,specular:1708040,emissive:525315}),i=new ze({color:new Lt(r.skin).multiplyScalar(.7),shininess:18,specular:2759184,emissive:393986}),s=new ze({color:new Lt(r.skin).multiplyScalar(.58).lerp(new Lt(9059388),.32),shininess:34,specular:5909034,emissive:328194});return{skin:e,skinDark:i,lip:s,nose:n,hair:new ze({color:r.hair,shininess:8,specular:1183242,emissive:197122}),hairShell:new ze({map:DM(r.hair),shininess:5,specular:788743,emissive:131586}),top:t(r.top,{emissive:328965}),top2:t(r.top2,{emissive:263172}),pants:t(r.pants,{emissive:263172}),shoes:new ze({color:r.shoes,shininess:30,specular:2763306,emissive:197379}),accent:t(r.accent,{emissive:459266}),wrap:t(r.wrap),sole:t(r.sole),metal:new ze({color:12172994,shininess:110,specular:16777215,emissive:0}),metalDark:new ze({color:5527900,shininess:80,specular:10132122}),blade:new ze({color:12831180,shininess:140,specular:16777215,emissive:0}),shadow:new Me({color:1444614,transparent:!0,opacity:.4,depthWrite:!1})}}const Ho=new Map;function FM(r,t){const e=`${r.skin}-${t.beard?1:0}-${t.mask?1:0}-${t.hair}`;if(Ho.has(e))return Ho.get(e);const n=256,i=document.createElement("canvas");i.width=i.height=n;const s=i.getContext("2d"),a=n,o=n,l=(g,m,M,S)=>{const y=s.createRadialGradient(g,m,0,g,m,M);y.addColorStop(0,S),y.addColorStop(1,"rgba(0,0,0,0)"),s.fillStyle=y,s.fillRect(g-M,m-M,M*2,M*2)};l(a*.5,o*.37,a*.12,"rgba(255,240,220,.07)"),l(a*.22,o*.64,a*.18,"rgba(84,42,26,.06)"),l(a*.78,o*.64,a*.18,"rgba(84,42,26,.06)"),l(a*.29,o*.52,a*.12,"rgba(48,24,14,.08)"),l(a*.71,o*.52,a*.12,"rgba(48,24,14,.08)"),l(a*.24,o*.67,a*.085,"rgba(150,70,50,.07)"),l(a*.76,o*.67,a*.085,"rgba(150,70,50,.07)"),l(a*.15,o*.78,a*.07,"rgba(60,28,16,.07)"),l(a*.85,o*.78,a*.07,"rgba(60,28,16,.07)");const c=(g,m,M,S,y)=>{s.save(),s.translate(g,m),s.rotate(y),s.beginPath(),s.ellipse(0,0,M,S,0,0,Math.PI*2),s.fillStyle="rgba(236,230,218,.97)",s.fill();const E=M*.46,A=s.createRadialGradient(0,0,E*.12,0,0,E);A.addColorStop(0,"#7a5638"),A.addColorStop(.65,"#3a2418"),A.addColorStop(1,"#1a100a"),s.beginPath(),s.arc(0,0,E,0,Math.PI*2),s.fillStyle=A,s.fill(),s.beginPath(),s.arc(0,0,E*.4,0,Math.PI*2),s.fillStyle="#080504",s.fill(),s.beginPath(),s.arc(-E*.3,-E*.3,E*.16,0,Math.PI*2),s.fillStyle="rgba(255,255,255,.92)",s.fill(),s.beginPath(),s.ellipse(0,-S*.12,M*1.01,S*.72,0,Math.PI,Math.PI*2),s.strokeStyle="rgba(38,20,13,.72)",s.lineWidth=2.8,s.stroke(),s.beginPath(),s.ellipse(0,S*.16,M*.98,S*.66,0,0,Math.PI),s.strokeStyle="rgba(38,20,13,.3)",s.lineWidth=1.4,s.stroke(),s.beginPath(),s.ellipse(0,-S*.95,M*.92,S*.75,0,Math.PI*1.05,Math.PI*1.95),s.strokeStyle="rgba(56,28,18,.22)",s.lineWidth=1.6,s.stroke(),s.restore()};c(a*.29,o*.5,a*.062,o*.023,-.07),c(a*.71,o*.5,a*.062,o*.023,.07);const h=(g,m,M)=>{s.save(),s.translate(g,m),s.scale(M,1),s.beginPath(),s.moveTo(-a*.062,0),s.quadraticCurveTo(0,-o*.026,a*.07,o*.018),s.quadraticCurveTo(0,-o*.006,-a*.062,0),s.fillStyle="rgba(20,13,10,.9)",s.fill(),s.restore()};h(a*.29,o*.425,1),h(a*.71,o*.425,-1);const u=s.createLinearGradient(0,o*.42,0,o*.7);u.addColorStop(0,"rgba(255,240,220,0)"),u.addColorStop(.5,"rgba(255,236,214,.13)"),u.addColorStop(1,"rgba(255,236,214,0)"),s.fillStyle=u,s.fillRect(a*.465,o*.42,a*.07,o*.28),l(a*.57,o*.6,a*.075,"rgba(66,32,18,.12)"),l(a*.5,o*.645,a*.06,"rgba(255,226,200,.10)"),l(a*.5,o*.69,a*.055,"rgba(44,21,13,.16)"),s.save(),s.beginPath(),s.moveTo(a*.365,o*.754),s.quadraticCurveTo(a*.44,o*.736,a*.5,o*.75),s.quadraticCurveTo(a*.56,o*.736,a*.635,o*.754),s.quadraticCurveTo(a*.56,o*.78,a*.5,o*.772),s.quadraticCurveTo(a*.44,o*.78,a*.365,o*.754),s.fillStyle="rgba(118,56,52,.84)",s.fill(),s.beginPath(),s.moveTo(a*.373,o*.757),s.quadraticCurveTo(a*.5,o*.826,a*.627,o*.757),s.quadraticCurveTo(a*.5,o*.797,a*.373,o*.757),s.fillStyle="rgba(150,80,70,.58)",s.fill(),s.beginPath(),s.moveTo(a*.373,o*.757),s.quadraticCurveTo(a*.5,o*.776,a*.627,o*.757),s.strokeStyle="rgba(38,17,13,.82)",s.lineWidth=2,s.stroke(),s.restore(),l(a*.5,o*.712,a*.018,"rgba(70,34,20,.06)"),l(a*.5,o*.805,a*.03,"rgba(70,34,20,.06)"),l(a*.5,o*.885,a*.1,"rgba(78,38,24,.08)"),t.beard&&(s.save(),s.globalAlpha=.16,s.fillStyle="#24160f",s.beginPath(),s.ellipse(a*.5,o*.83,a*.2,o*.13,0,0,Math.PI*2),s.fill(),s.restore()),t.scar&&(s.save(),s.strokeStyle="rgba(110,42,36,.55)",s.lineWidth=2.4,s.beginPath(),s.moveTo(a*.71,o*.42),s.lineTo(a*.77,o*.55),s.stroke(),s.restore()),s.save(),s.beginPath(),s.ellipse(a*.5,o*.56,a*.4,o*.42,0,0,Fa),s.clip();for(let g=0;g<1600;g++){const m=.012+Math.random()*.03;s.fillStyle=Math.random()<.5?`rgba(96,52,34,${m})`:`rgba(255,238,218,${m})`,s.fillRect(Math.random()*a,Math.random()*o,1,1)}s.restore(),s.globalCompositeOperation="destination-out";const d=s.createLinearGradient(0,0,a*.06,0);d.addColorStop(0,"rgba(0,0,0,1)"),d.addColorStop(1,"rgba(0,0,0,0)"),s.fillStyle=d,s.fillRect(0,0,a*.06,o);const f=s.createLinearGradient(a,0,a*.94,0);f.addColorStop(0,"rgba(0,0,0,1)"),f.addColorStop(1,"rgba(0,0,0,0)"),s.fillStyle=f,s.fillRect(a*.94,0,a*.06,o);const p=s.createLinearGradient(0,o,0,o*.94);p.addColorStop(0,"rgba(0,0,0,1)"),p.addColorStop(1,"rgba(0,0,0,0)"),s.fillStyle=p,s.fillRect(0,o*.94,a,o*.06),s.globalCompositeOperation="source-over";const _=new pn(i);return _.colorSpace=ge,_.anisotropy=4,Ho.set(e,_),_}function OM(r,t){const e=new we(1,1,18,18),n=e.attributes.position;for(let a=0;a<n.count;a++){const o=n.getX(a)*2,l=n.getY(a)*.185+.0175,c=(l-ka)/Oa,{w:h,d:u}=bc(c),d=Math.sqrt(Math.max(.03,1-c*c)),f=o*.94;n.setXYZ(a,o*yc*h*d*.94,l,Sc*u*d*Math.sqrt(Math.max(.004,1-f*f))+.0028)}e.computeVertexNormals();const i=new ze({map:FM(r,t),transparent:!0,depthWrite:!1,shininess:8,specular:1708040,emissive:656901,polygonOffset:!0,polygonOffsetFactor:-2}),s=new St(e,i);return s.renderOrder=1,s}function kM(r,t,e,n){const i=new fe;r.add(i),at(i,RM(),t.skin,0,ka,0,yc,Oa,Sc),at(i,ve(),t.skin,.079,.006,-.012,.004,.014,.009,0,-.2,.06),at(i,ve(),t.skin,-.079,.006,-.012,.004,.014,.009,0,.2,-.06),i.add(OM(n,e)),at(i,LM(),t.nose,0,.008,.0875,.0085,.0065,.008),at(i,ve(),t.skinDark,.081,.005,-.009,.0022,.0075,.005,0,-.2,.06),at(i,ve(),t.skinDark,-.081,.005,-.009,.0022,.0075,.005,0,.2,-.06),e.beard&&at(i,ve(),t.hair,0,-.081,.02,.05,.022,.04);const s=t.hairShell,a=e.hair==="ponytail"||e.hair==="bun";if((e.hair==="ponytail"||e.hair==="bun"||e.hair==="short"||e.hair==="bandana"||e.hair==="hood")&&(at(i,CM(a),s,0,0,0),at(i,ve(),s,0,a?.012:-.012,a?-.062:-.052,a?.06:.075,a?.055:.072,a?.032:.042)),!a&&e.hair!=="bald"&&e.hair!=="hood"&&(at(i,ve(),s,.073,.035,.016,.009,.016,.012),at(i,ve(),s,-.073,.035,.016,.009,.016,.012)),e.hair==="ponytail"){const o=new fe;o.position.set(0,0,-.09),i.add(o),at(o,Xn(.026,.026,.016,8),t.accent,0,-.004,-.018,1,1,1,.35,0,0),at(o,Nn(.019,.065),t.hair,0,-.03,-.02,1,1,1,.35,0,0);const l=new fe;l.position.set(0,-.08,-.035),o.add(l),at(l,Nn(.014,.09),t.hair,0,-.055,-.008,1,1,1,.18,0,0),e._ponytail=l}return e.hair==="bun"&&at(i,ve(),t.hair,0,.09,-.075,.045,.045,.045),e.hair==="bandana"&&(at(i,Xn(.088,.088,.034,16),t.accent,0,.048,-.004,1,1,1,.08,0,0),at(i,Pe(),t.accent,0,.02,-.095,.028,.085,.011,.3,0,.15)),e.mask&&at(i,Pe(),t.top2,0,-.045,.077,.115,.065,.03,0,0,0),e.headband&&(at(i,Xn(.087,.087,.03,16),t.accent,0,.048,0,1,1,1,.1,0,0),at(i,Pe(),t.accent,.008,.02,-.097,.026,.09,.009,.4,0,.2)),e.hood&&at(i,new Di(1,22,16,Math.PI*.18,Math.PI*1.64,0,Math.PI*.78),t.top2,0,.025,-.012,.108,.128,.112),i}class yu{constructor(t={}){this.opts=t;const e=Mu[t.palette]||Mu.thug;this.mats=UM(e),this.flashMats=Object.values(this.mats),this.flash=0,this.disposed=!1,this.glbVisual=null,this.time=Math.random()*10,this.stepPhase=0,this.lookYaw=0,this.lookPitch=0;const n=new fe;this.root=n;const i=new fe;this.body=i,n.add(i);const s=new fe;s.position.y=.85,i.add(s),this.hips=s,at(s,PM,this.mats.pants,0,0,0);const a=new fe;a.position.y=.03,s.add(a),this.spine=a;const o=new fe;o.position.y=.3,a.add(o),this.chest=o,at(o,vu,this.mats.skin,0,0,0),at(o,vu,this.mats.top,0,0,0).scale.set(1.035,1.004,1.045),at(o,ve(),this.mats.top,.075,.19,.075,.08,.035,.03),at(o,ve(),this.mats.top,-.075,.19,.075,.08,.035,.03),t.outfit==="gi"?(at(o,Pe(),this.mats.top2,.05,.13,.132,.042,.27,.012,0,0,-.42),at(o,Pe(),this.mats.top2,-.05,.13,.132,.042,.27,.012,0,0,.42),at(o,Pe(),this.mats.top,0,.02,.14,.17,.05,.014),at(s,Xn(.153,.16,.07,12),this.mats.hair,0,.03,0,1,1,.74),at(s,Pe(),this.mats.hair,0,0,.115,.1,.032,.028,0,0,.1),at(s,Pe(),this.mats.hair,.02,-.09,.11,.03,.14,.018,.1,0,.15),at(s,Pe(),this.mats.hair,-.025,-.08,.105,.026,.12,.016,.05,0,-.2),at(s,Pe(),this.mats.accent,.015,-.01,.13,.03,.05,.01,0,0,.2)):t.outfit==="wingchun"?(at(o,Xn(.044,.054,.062,20),this.mats.top2,0,.252,-.004,1,1,.9),at(o,Pe(),this.mats.accent,.03,.232,.126,.012,.075,.01,0,0,-.5),at(o,Pe(),this.mats.accent,-.03,.232,.126,.012,.075,.01,0,0,.5),at(o,Pe(),this.mats.accent,.064,.14,.134,.012,.24,.012,0,0,-.38),at(o,Pe(),this.mats.accent,-.064,.14,.134,.012,.24,.012,0,0,.38),at(s,Xn(.15,.157,.058,12),this.mats.accent,0,.02,0,1,1,.74),at(s,fs(.02,.18,.012,.006),this.mats.accent,.1,-.1,.083,1,1,1,.1,.3,.18),at(s,fs(.017,.09,.01,.005),this.mats.accent,.11,-.21,.072,1,1,1,.15,.3,.25)):t.outfit==="hoodie"?(at(o,Pe(),this.mats.top2,0,-.15,.118,.22,.12,.02),at(o,Pe(),this.mats.wrap,.03,.12,.136,.007,.14,.007,.1,0,.1),at(o,Pe(),this.mats.wrap,-.03,.12,.136,.007,.14,.007,.1,0,-.1)):t.outfit==="tank"&&(at(o,Pe(),this.mats.skin,0,.15,.122,.075,.16,.02),at(o,ve(),this.mats.skin,.078,.2,.062,.062,.032,.038),at(o,ve(),this.mats.skin,-.078,.2,.062,.062,.032,.038));const c=t.outfit==="tank",h=c?this.mats.skin:this.mats.top;if(at(o,ve(),h,.066,.246,-.012,.078,.038,.052),at(o,ve(),h,-.066,.246,-.012,.078,.038,.052),c){at(o,Nn(.0085,.085),this.mats.skinDark,.052,.204,.106,1,1,1,0,0,Math.PI/2),at(o,Nn(.0085,.085),this.mats.skinDark,-.052,.204,.106,1,1,1,0,0,Math.PI/2);for(let m=0;m<3;m++){const M=-.055-m*.048;at(o,ve(),this.mats.skin,.032,M,.113,.034,.021,.018),at(o,ve(),this.mats.skin,-.032,M,.113,.034,.021,.018)}at(o,ve(),this.mats.skinDark,0,-.02,.118,.012,.09,.012)}const u=new fe;u.position.y=.278,o.add(u),this.neck=u,at(u,Xn(.036,.045,.085,10),this.mats.skin,0,.02,0);const d=kM(u,this.mats,t,e);d.position.y=.105,this.head=d,this.ponytail=t._ponytail||null,ve();const f=this.buildArm(1),p=this.buildArm(-1);this.shoulderL=f.shoulder,this.elbowL=f.elbow,this.wristL=f.wrist,this.shoulderR=p.shoulder,this.elbowR=p.elbow,this.wristR=p.wrist,this.handL=f.hand,this.handR=p.hand,this.hipL=this.buildLeg(1),this.hipR=this.buildLeg(-1),this.kneeL=this.hipL.userData.knee,this.ankleL=this.hipL.userData.ankle,this.kneeR=this.hipR.userData.knee,this.ankleR=this.hipR.userData.ankle,t.weapon==="machete"&&this.buildMachete(p.hand);const _=BM(),g=new Me({map:_,transparent:!0,opacity:.4,depthWrite:!1,color:0});this.shadow=new St(new we(1.3,1.3),g),this.shadow.rotation.x=-Math.PI/2,this.shadow.position.y=.012,this.shadow.renderOrder=1,n.add(this.shadow),this.joints={hips:s,spine:a,chest:o,neck:u,head:d,shoulderL:f.shoulder,elbowL:f.elbow,wristL:f.wrist,shoulderR:p.shoulder,elbowR:p.elbow,wristR:p.wrist,hipL:this.hipL,kneeL:this.kneeL,ankleL:this.ankleL,hipR:this.hipR,kneeR:this.kneeR,ankleR:this.ankleR};for(const[m,M]of Object.entries(this.joints)){const S=de[m]||[0,0,0];M.rotation.set(S[0],S[1],S[2])}this.curPose={...de},this.baseY=.84,t.scale&&n.scale.setScalar(t.scale),t.visual&&EM(this,t.visual)}buildArm(t){const e=new fe;e.position.set(.178*t,.228,0),this.chest.add(e),at(e,ve(),this.mats.top,0,-.004,0,.048,.045,.047),at(e,Nn(.05,.17),this.mats.skin,0,-.145,0),at(e,ve(),this.mats.skin,0,-.155,.022,.043,.065,.039),this.opts.outfit==="gi"&&(at(e,Nn(.056,.18),this.mats.top,0,-.145,0),at(e,Xn(.056,.052,.035,8),this.mats.top2,0,-.272,0));const n=new fe;n.position.y=-.285,e.add(n),at(n,ve(),this.mats.skin,0,0,0,.048,.052,.048),at(n,ve(),this.mats.skin,0,-.004,-.032,.02,.032,.016),at(n,Nn(.043,.17),this.mats.skin,0,-.125,0),at(n,ve(),this.mats.skin,0,-.055,.018,.042,.055,.037),(this.opts.outfit==="wingchun"||this.opts.outfit==="gi")&&(at(n,Xn(.048,.045,.115,8),this.mats.wrap,0,-.2,0),at(n,Pe(),this.mats.top2,0,-.085,.028,.088,.01,.028,.25,0,0));const i=new fe;i.position.y=-.26,n.add(i),at(i,ve(),this.mats.skin,0,0,0,.034,.03,.034);const s=new fe;i.add(s),at(s,fs(.066,.072,.056,.02),this.mats.skin,0,-.045,.002),at(s,fs(.065,.036,.052,.014),this.mats.skin,0,-.08,.006),at(s,ve(),this.mats.skin,0,-.073,.028,.062,.02,.025);for(let a=-1;a<=1;a++)at(s,Pe(),this.mats.skinDark,a*.017,-.088,.03,.0035,.03,.008);return at(s,Nn(.015,.026),this.mats.skin,0,-.056,.032,1,1,1,0,0,.9),{shoulder:e,elbow:n,wrist:i,hand:s}}buildLeg(t){const e=new fe;e.position.set(.098*t,-.025,0),this.hips.add(e),at(e,Nn(.08,.21),this.mats.pants,0,-.19,0),at(e,ve(),this.mats.pants,0,-.19,.018,.068,.11,.058),at(e,Pe(),this.mats.pants,0,-.04,.055,.125,.012,.04,.1,0,0);const n=new fe;n.position.y=-.39,e.add(n),at(n,ve(),this.mats.pants,0,0,0,.067,.064,.067),at(n,Pe(),this.mats.pants,0,-.018,.052,.1,.012,.032,.18,0,0),at(n,Nn(.055,.21),this.mats.pants,0,-.16,0),at(n,ve(),this.mats.pants,0,-.09,-.024,.05,.085,.042);const i=new fe;return i.position.y=-.35,n.add(i),at(i,fs(.1,.072,.24,.03),this.mats.shoes,0,-.043,.045),at(i,fs(.106,.02,.25,.01),this.mats.sole,0,-.082,.045),at(i,ve(),this.mats.shoes,0,-.058,.158,.05,.026,.048),at(i,ve(),this.mats.shoes,0,-.034,-.058,.044,.044,.038),at(i,Pe(),this.mats.wrap,0,-.02,.062,.086,.012,.11,.08,0,0),at(i,Nn(.048,.06),this.mats.shoes,0,.005,-.005),e.userData.knee=n,e.userData.ankle=i,e}buildMachete(t){const e=new fe;e.position.set(0,-.07,.015),e.rotation.set(.1,0,0),t.add(e),at(e,Xn(.016,.018,.13,6),this.mats.metalDark,0,.02,0),at(e,Pe(),this.mats.metalDark,0,-.045,.01,.062,.014,.026);const n=new pd;n.moveTo(-.026,0),n.lineTo(.03,0),n.lineTo(.036,-.35),n.lineTo(.014,-.46),n.lineTo(-.03,-.44),n.lineTo(-.032,-.08),n.lineTo(-.026,0);const i=new uc(n,{depth:.007,bevelEnabled:!0,bevelSize:.003,bevelThickness:.002,bevelSegments:1,steps:1});i.translate(0,0,-.0035);const s=new St(i,this.mats.blade);return s.position.y=-.052,e.add(s),at(e,Pe(),this.mats.metal,.031,-.1,0,.006,.36,.008),this.weapon=e,this.blade=s,e}setFlash(t=1){this.flash=Math.max(this.flash,t),this.glbVisual?.setFlash(t)}animate(t,e={}){this.time+=t;const n=this.time,i=e.state||"idle",s=ui(e.speed||0,0,1),a=e.rate||12;let o=de;i==="idle"?o=IM:i==="guard"?o=de:i==="block"?o=tr(ps.block,1):i==="dodge"?o=tr(ps.dodge,.35):i==="hit"?o=tr(ps.hit,.22):i==="victory"&&(o=tr(ps.victory,1));const l=s>.04&&i!=="attack"&&i!=="block";if(l){const p=8.5+s*6.5;this.stepPhase+=t*p;const _=Math.sin(this.stepPhase),g=Math.cos(this.stepPhase),m=.36*s,M=Math.max(0,-_),S=Math.max(0,_),y=Math.max(0,_),E=Math.max(0,-_);o={...o,hips:[o.hips[0]+.025*s,o.hips[1]+_*.085*s,o.hips[2]+g*.028*s],spine:[o.spine[0]+.06*s,o.spine[1]-_*.05*s,o.spine[2]-g*.015*s],chest:[o.chest[0],o.chest[1]-_*.075*s,o.chest[2]],hipL:[o.hipL[0]-_*m-.045,0,o.hipL[2]],hipR:[o.hipR[0]+_*m-.045,0,o.hipR[2]],kneeL:[o.kneeL[0]+M*.58*s,0,0],kneeR:[o.kneeR[0]+S*.58*s,0,0],ankleL:[o.ankleL[0]+M*.2-y*.16,0,0],ankleR:[o.ankleR[0]+S*.2-E*.16,0,0],shoulderL:[o.shoulderL[0]-_*.09*s,o.shoulderL[1],o.shoulderL[2]+_*.025*s],shoulderR:[o.shoulderR[0]+_*.09*s,o.shoulderR[1],o.shoulderR[2]-_*.025*s],elbowL:[o.elbowL[0]+y*.06*s,0,0],elbowR:[o.elbowR[0]+E*.06*s,0,0]}}else i!=="attack"&&(this.stepPhase*=Math.pow(.02,t));if(!l&&i!=="attack"){const p=Math.sin(n*.58)*.012;o={...o,hips:[o.hips[0],o.hips[1]+Math.sin(n*.29)*.018,o.hips[2]+p],spine:[o.spine[0],o.spine[1]-Math.sin(n*.29)*.01,o.spine[2]-p*.35]}}if(e.attackPose&&ps[e.attackPose]&&(o=tr(ps[e.attackPose],e.attackT||0)),e.turn){const p=ui(e.turn,-.8,.8);o={...o,chest:[o.chest[0],o.chest[1]+p*.16,o.chest[2]],spine:[o.spine[0],o.spine[1]+p*.07,o.spine[2]]}}if(e.hit>0){const p=Math.sin(ui(e.hit,0,1)*Math.PI);o={...o,spine:[o.spine[0]-.28*p,o.spine[1]-.12*p,o.spine[2]],chest:[o.chest[0]-.12*p,o.chest[1],o.chest[2]],head:[o.head[0]-.3*p,o.head[1],o.head[2]],shoulderL:[o.shoulderL[0]+.3*p,o.shoulderL[1],o.shoulderL[2]+.15*p],shoulderR:[o.shoulderR[0]+.3*p,o.shoulderR[1],o.shoulderR[2]-.15*p]}}const c=Math.sin(n*1.55)*.012,h=Math.sin(n*.85)*.012;if(o={...o,spine:[o.spine[0]+c,o.spine[1]+h,o.spine[2]],chest:[o.chest[0]+c*.6,o.chest[1]-h*.5,o.chest[2]],shoulderL:[o.shoulderL[0]-c*.8,o.shoulderL[1],o.shoulderL[2]],shoulderR:[o.shoulderR[0]-c*.8,o.shoulderR[1],o.shoulderR[2]]},e.lookAt){const p=e.lookAt.x-this.root.position.x,_=e.lookAt.z-this.root.position.z;let m=Math.atan2(p,_)-this.root.rotation.y;for(;m>Math.PI;)m-=Fa;for(;m<-Math.PI;)m+=Fa;const M=e.lookAt.y-(this.root.position.y+1.45);this.lookYaw=cn(this.lookYaw,ui(m,-.8,.8)*.62,8,t),this.lookPitch=cn(this.lookPitch,ui(-Math.atan2(M,Math.max(1,Math.hypot(p,_)))*.6,-.35,.35),8,t)}else{const p=i==="idle"?Math.sin(n*.37)*.16:0;this.lookYaw=cn(this.lookYaw,p,i==="idle"?1.6:5,t),this.lookPitch=cn(this.lookPitch,0,5,t)}o={...o,head:[o.head[0]+this.lookPitch,o.head[1]+this.lookYaw,o.head[2]],neck:[o.neck[0],o.neck[1]+this.lookYaw*.35,o.neck[2]]};const u=e.attackPose?30:a;for(const p of Vd){const _=this.joints[p];if(!_)continue;const g=o[p]||[0,0,0];_.rotation.x=cn(_.rotation.x,g[0],u,t),_.rotation.y=cn(_.rotation.y,g[1],u,t),_.rotation.z=cn(_.rotation.z,g[2],u,t)}const d=(l?Math.abs(Math.sin(this.stepPhase*2))*.028*s:0)+Math.sin(n*1.5)*.004+(i==="dodge"?-.07:0);this.body.position.y=cn(this.body.position.y,d,14,t);const f=l?Math.sin(this.stepPhase)*.014*s:Math.sin(n*.58)*.005;if(this.body.position.x=cn(this.body.position.x,f,8,t),this.hips.position.y=cn(this.hips.position.y,this.baseY-(e.crouch||0),10,t),this.ponytail&&(this.tailLag=cn(this.tailLag||0,ui(-(e.turn||0)*.55,-.45,.45),4.5,t),this.ponytail.rotation.x=Math.sin(n*2.2)*.07+s*.24+Math.sin(this.stepPhase*2)*.035*s,this.ponytail.rotation.z=Math.sin(n*1.6+1)*.1+this.tailLag),this.flash>0){this.flash=Math.max(0,this.flash-t*7);const p=this.flash*this.flash;for(const _ of this.flashMats)_.emissive&&_.emissive.setRGB(p*.85,p*.28,p*.16)}this.weaponGlow>0&&(this.weaponGlow=Math.max(0,this.weaponGlow-t*2.2),this.mats.blade&&this.mats.blade.emissive.setRGB(this.weaponGlow*.9,this.weaponGlow*.12,this.weaponGlow*.08)),e.lean?(this.body.rotation.z=cn(this.body.rotation.z,e.lean,10,t),this.body.rotation.x=cn(this.body.rotation.x,e.leanX||0,10,t)):(this.body.rotation.z=cn(this.body.rotation.z,0,8,t),this.body.rotation.x=cn(this.body.rotation.x,0,8,t)),this.glbVisual?.update(t,e)}setWeaponGlow(t){this.weaponGlow=Math.max(this.weaponGlow||0,t)}getHandPosition(t="R",e=new C){return(t==="R"?this.handR:this.handL).getWorldPosition(e)}dispose(){this.disposed=!0,this.glbVisual?.dispose(),this.glbVisual=null;for(const t of Object.values(this.mats))t.dispose?.()}}let fa;function BM(){if(fa)return fa;const r=document.createElement("canvas");r.width=r.height=128;const t=r.getContext("2d"),e=t.createRadialGradient(64,64,8,64,64,62);return e.addColorStop(0,"rgba(0,0,0,0.95)"),e.addColorStop(.55,"rgba(0,0,0,0.5)"),e.addColorStop(1,"rgba(0,0,0,0)"),t.fillStyle=e,t.fillRect(0,0,128,128),fa=new pn(r),fa}const Go={lin:{palette:"lin",outfit:"wingchun",hair:"ponytail",headband:!1,weapon:null,name:"LIN",style:"WING CHUN",maxHp:120,speed:3.55,visual:"lin"},kenta:{palette:"kenta",outfit:"gi",hair:"short",headband:!1,weapon:null,name:"YURI BOYKA",style:"UNDISPUTED · MMA",maxHp:132,speed:3.25,visual:"boyka"},thug:{palette:"thug",outfit:"tank",hair:"short",weapon:null,visual:"thug",name:"THUG",style:"STREET",maxHp:34,speed:2.75},machete:{palette:"machete",outfit:"hoodie",hair:"hood",mask:!0,weapon:"machete",visual:"thug",name:"MACHETE",style:"BUTCHER",maxHp:38,speed:2.85},bruiser:{palette:"bruiser",outfit:"tank",hair:"bald",beard:!0,weapon:null,visual:"thug",name:"BRUISER",style:"BRAWLER",maxHp:58,speed:2.45,scale:1.12},enforcer:{palette:"enforcer",outfit:"hoodie",hair:"bandana",mask:!0,weapon:"machete",visual:"enforcer",name:"THE BUTCHER",style:"ENFORCER",maxHp:90,speed:2.95,scale:1.08}},An=Math.PI*2,mt=(r=0,t=1)=>r+Math.random()*(t-r);function Lr(r,t,e,n=[1,1],i=!0){const s=document.createElement("canvas");s.width=r,s.height=t;const a=s.getContext("2d");e(a,r,t);const o=new pn(s);return o.wrapS=o.wrapT=Ii,o.repeat.set(n[0],n[1]),i&&(o.colorSpace=ge),o.anisotropy=4,o}function $a(r,t,e,n,i,s=1){for(let a=0;a<n;a++){const o=Math.random()*255|0;r.fillStyle=`rgba(${o},${o},${o},${i*Math.random()})`,r.fillRect(Math.random()*t,Math.random()*e,s*(.5+Math.random()),s*(.5+Math.random()))}}function zM(){return Lr(512,512,(r,t,e)=>{r.fillStyle="#242523",r.fillRect(0,0,t,e);const n=128;for(let i=0;i<e;i+=n)for(let s=0;s<t;s+=n){const a=30+Math.random()*18;r.fillStyle=`rgb(${a|0},${a+1|0},${a-1|0})`,r.fillRect(s+2,i+2,n-4,n-4);for(let o=0;o<22;o++)r.fillStyle=`rgba(${Math.random()*30+20|0},${Math.random()*28+20|0},${Math.random()*24+18|0},${.1+Math.random()*.2})`,r.beginPath(),r.ellipse(s+Math.random()*n,i+Math.random()*n,2+Math.random()*20,1+Math.random()*12,Math.random()*3,0,An),r.fill();if(Math.random()<.14){r.strokeStyle="rgba(8,8,8,.65)",r.lineWidth=1,r.beginPath();let o=s+Math.random()*n,l=i+2;r.moveTo(o,l);for(let c=0;c<5;c++)o+=mt(-18,18),l+=mt(12,30),r.lineTo(o,l);r.stroke()}}r.strokeStyle="rgba(7,8,7,.85)",r.lineWidth=4;for(let i=0;i<=t;i+=n)r.beginPath(),r.moveTo(i,0),r.lineTo(i,e),r.stroke(),r.beginPath(),r.moveTo(0,i),r.lineTo(t,i),r.stroke();for(let i=0;i<12;i++){const s=Math.random()*t,a=Math.random()*e,o=mt(10,70),l=r.createRadialGradient(s,a,1,s,a,o);l.addColorStop(0,`rgba(9,8,6,${mt(.2,.5)})`),l.addColorStop(1,"rgba(9,8,6,0)"),r.fillStyle=l,r.beginPath(),r.arc(s,a,o,0,An),r.fill()}$a(r,t,e,9e3,.1,1.5)},[3,26])}function HM(){return Lr(512,512,(r,t,e)=>{r.fillStyle="#343630",r.fillRect(0,0,t,e);for(let i=0;i<70;i++){const s=Math.random()*t,a=Math.random()*e;r.fillStyle=`rgba(${mt(45,72)|0},${mt(46,70)|0},${mt(38,58)|0},${mt(.08,.3)})`,r.beginPath(),r.ellipse(s,a,mt(10,70),mt(6,40),Math.random()*3,0,An),r.fill()}for(let i=0;i<9;i++){const s=Math.random()*t,a=Math.random()*e*.8,o=mt(25,90),l=mt(18,60);r.fillStyle="rgba(24,20,17,.8)",r.beginPath(),r.moveTo(s,a);for(let c=0;c<7;c++)r.lineTo(s+Math.cos(c/7*An)*o*mt(.5,1),a+Math.sin(c/7*An)*l*mt(.5,1));r.closePath(),r.fill(),r.strokeStyle="rgba(16,14,12,.5)",r.lineWidth=1;for(let c=0;c<5;c++)r.beginPath(),r.moveTo(s-o*.5,a+c*l/5),r.lineTo(s+o*.5,a+c*l/5),r.stroke()}for(let i=0;i<26;i++){const s=Math.random()*t,a=r.createLinearGradient(0,0,0,e);a.addColorStop(0,`rgba(12,14,12,${mt(.1,.32)})`),a.addColorStop(.7,`rgba(12,14,12,${mt(.04,.15)})`),a.addColorStop(1,"rgba(12,14,12,0)"),r.fillStyle=a,r.fillRect(s,0,mt(1,8),e)}const n=r.createLinearGradient(0,e*.62,0,e);n.addColorStop(0,"rgba(9,9,8,0)"),n.addColorStop(1,"rgba(9,9,8,.72)"),r.fillStyle=n,r.fillRect(0,e*.62,t,e*.38),$a(r,t,e,7e3,.12,1.4)},[10,2])}function GM(){return Lr(256,256,(r,t,e)=>{r.fillStyle="#252622",r.fillRect(0,0,t,e),$a(r,t,e,3500,.14,2);for(let n=0;n<10;n++){const i=Math.random()*t,s=Math.random()*e,a=r.createRadialGradient(i,s,1,i,s,mt(15,60));a.addColorStop(0,"rgba(8,8,7,.5)"),a.addColorStop(1,"rgba(8,8,7,0)"),r.fillStyle=a,r.beginPath(),r.arc(i,s,60,0,An),r.fill()}},[4,20])}function Vo(){return Lr(256,256,(r,t,e)=>{r.fillStyle="#2c3032",r.fillRect(0,0,t,e);for(let n=0;n<120;n++)r.fillStyle=`rgba(${mt(30,80)|0},${mt(30,70)|0},${mt(30,60)|0},${mt(.05,.25)})`,r.fillRect(0,Math.random()*e,t,mt(.5,2));for(let n=0;n<16;n++){const i=Math.random()*t,s=Math.random()*e,a=mt(3,20),o=r.createRadialGradient(i,s,1,i,s,a);o.addColorStop(0,"rgba(70,40,20,.5)"),o.addColorStop(1,"rgba(70,40,20,0)"),r.fillStyle=o,r.beginPath(),r.arc(i,s,a,0,An),r.fill()}$a(r,t,e,2500,.12,1)},[1,1])}function ms(r="rgba(255,255,255,1)",t="rgba(255,255,255,0)",e=128){const n=document.createElement("canvas");n.width=n.height=e;const i=n.getContext("2d"),s=i.createRadialGradient(e/2,e/2,1,e/2,e/2,e/2);s.addColorStop(0,r),s.addColorStop(.45,"rgba(255,255,255,.35)"),s.addColorStop(1,t),i.fillStyle=s,i.fillRect(0,0,e,e);const a=new pn(n);return a.colorSpace=ge,a}function VM(){return Lr(128,256,(r,t,e)=>{const n=r.createLinearGradient(0,0,0,e);n.addColorStop(0,"rgba(255,255,255,.7)"),n.addColorStop(.35,"rgba(255,255,255,.18)"),n.addColorStop(1,"rgba(255,255,255,0)"),r.fillStyle=n,r.fillRect(0,0,t,e);const i=r.createLinearGradient(0,0,t,0);i.addColorStop(0,"rgba(0,0,0,1)"),i.addColorStop(.25,"rgba(0,0,0,0)"),i.addColorStop(.75,"rgba(0,0,0,0)"),i.addColorStop(1,"rgba(0,0,0,1)"),r.globalCompositeOperation="destination-out",r.fillStyle=i,r.fillRect(0,0,t,e)})}function WM(){const r=document.createElement("canvas");r.width=r.height=256;const t=r.getContext("2d");t.clearRect(0,0,256,256);for(let n=0;n<26;n++){const i=128+mt(-40,40),s=128+mt(-34,34),a=mt(6,34);t.fillStyle=`rgba(${mt(70,120)|0},${mt(4,16)|0},${mt(6,16)|0},${mt(.4,.9)})`,t.beginPath(),t.ellipse(i,s,a,a*mt(.5,1),Math.random()*3,0,An),t.fill()}for(let n=0;n<16;n++)t.strokeStyle=`rgba(${mt(70,110)|0},8,8,${mt(.3,.7)})`,t.lineWidth=mt(1,4),t.beginPath(),t.moveTo(128+mt(-30,30),128+mt(-20,20)),t.lineTo(128+mt(-90,90),128+mt(-90,90)),t.stroke();const e=new pn(r);return e.colorSpace=ge,e}function XM(r,t,e=78){const n=document.createElement("canvas");n.width=512,n.height=256;const i=n.getContext("2d");i.clearRect(0,0,512,256),i.translate(256,140),i.rotate(mt(-.06,.06)),i.font=`900 ${e}px Impact, "Arial Black", sans-serif`,i.textAlign="center",i.textBaseline="middle";for(let a=0;a<9;a++)i.fillStyle=t,i.globalAlpha=mt(.05,.14),i.fillText(r,mt(-4,4),mt(-4,4));i.globalAlpha=.82,i.fillStyle=t,i.fillText(r,0,0),i.globalAlpha=.55;for(let a=0;a<10;a++){const o=mt(-200,200);i.fillRect(o,40,mt(1,3),mt(10,60))}const s=new pn(n);return s.colorSpace=ge,s}function qM(r,t="#ff2b22",e="#0b0a09"){const n=document.createElement("canvas");n.width=256,n.height=128;const i=n.getContext("2d");i.fillStyle=e,i.fillRect(0,0,256,128),i.strokeStyle="rgba(255,255,255,.12)",i.lineWidth=3,i.strokeRect(6,6,244,116),i.font='900 62px "Arial Narrow", Impact, sans-serif',i.textAlign="center",i.textBaseline="middle",i.fillStyle=t,i.shadowColor=t,i.shadowBlur=18,i.fillText(r,128,68);const s=new pn(n);return s.colorSpace=ge,s}function YM(r){const t=document.createElement("canvas");t.width=128,t.height=96;const e=t.getContext("2d");e.clearRect(0,0,128,96),e.font='700 52px "Arial Narrow", Arial, sans-serif',e.textAlign="center",e.textBaseline="middle",e.fillStyle="rgba(210,200,170,.62)",e.fillText(r,64,50);const n=new pn(t);return n.colorSpace=ge,n}function KM(r){const t=document.createElement("canvas");t.width=256,t.height=360;const e=t.getContext("2d");r===0?(e.fillStyle="#b9b2a0",e.fillRect(0,0,256,360),e.fillStyle="#242220",e.font='900 40px "Arial Narrow", sans-serif',e.textAlign="center",e.fillText("MISSING",128,56),e.fillStyle="#3c3a35",e.fillRect(48,80,160,180),e.fillStyle="#5a564c",e.beginPath(),e.arc(128,150,42,0,An),e.fill(),e.fillRect(86,190,84,70),e.fillStyle="#2a2825",e.font="600 14px Arial",e.fillText("HAVE YOU SEEN HIM?",128,290),e.font="11px Arial",e.fillText("LAST SEEN · 4TH FLOOR · 03:00",128,312)):(e.fillStyle="#8f1a18",e.fillRect(0,0,256,360),e.fillStyle="#0e0d0c",e.fillRect(12,12,232,336),e.fillStyle="#d8cbb2",e.font='900 46px "Arial Narrow", sans-serif',e.textAlign="center",e.fillText("NO",128,90),e.fillText("ENTRY",128,140),e.strokeStyle="#c22a26",e.lineWidth=5,e.beginPath(),e.arc(128,236,58,0,An),e.stroke(),e.beginPath(),e.moveTo(88,196),e.lineTo(168,276),e.stroke(),e.fillStyle="rgba(216,203,178,.5)",e.font="11px Arial",e.fillText("AUTHORIZED PERSONNEL",128,330));const n=new pn(t);return n.colorSpace=ge,n}class $M{constructor(t,e={}){this.scene=t,this.time=0,this.fixtures=[],this.anims=[],this.mobile=!!e.mobile,this.bounds={x:2.42,zMin:-24,zMax:24},this.spawnZ=-14,this.build()}build(){const t=this.scene,e=60,n=3.2,i=3.45;t.fog=new ec(526859,11,46),t.background=new Lt(395272);const s=new T0(6125700,1380364,.95);t.add(s),this.hemi=s;const a=new L0(2964032,.55);t.add(a);const o=new Dl(10467010,.85);o.position.set(-6,8,6),t.add(o);const l=new Dl(16764832,.35);l.position.set(5,5,-8),t.add(l);const c=zM(),h=HM(),u=GM(),d=Vo(),f=new ze({map:c,color:10132118,shininess:48,specular:2895920}),p=new St(new we(n*2,e),f);p.rotation.x=-Math.PI/2,p.position.set(0,0,0),t.add(p);const _=new Be({map:h,color:9145476}),g=new we(e,i),m=new St(g,_);m.rotation.y=Math.PI/2,m.position.set(-n,i/2,0),t.add(m);const M=new St(g,_);M.rotation.y=-Math.PI/2,M.position.set(n,i/2,0),t.add(M);const S=new Be({map:u,color:6974308}),y=new St(new we(n*2,e),S);y.rotation.x=Math.PI/2,y.position.y=i,t.add(y);const E=new Be({map:h.clone(),color:7171688});E.map.repeat.set(1,1);for(const I of[-e/2,e/2]){const O=new St(new we(n*2,i),E);O.position.set(0,i/2,I),O.rotation.y=I<0?0:Math.PI,t.add(O)}const A=new ze({map:d,color:6250844,shininess:18,specular:1645081});for(const I of[-1,1]){const O=new St(new we(e,1.05),A);O.rotation.y=I*Math.PI/2,O.position.set(I*(n-.012),.53,0),t.add(O);const V=new St(new ue(.06,.07,e),new ze({color:2895145,shininess:30}));V.position.set(I*(n-.03),1.07,0),t.add(V)}const v=new Be({color:5000519}),T=new Be({color:2763560}),D=new ue(.34,i,.46),L=new ue(n*2,.28,.34);for(let I=-27;I<=27;I+=6){for(const V of[-1,1]){const N=new St(D,v);N.position.set(V*(n-.12),i/2,I),t.add(N);const H=new St(new ue(.42,.08,.54),T);H.position.set(V*(n-.14),1.12,I),t.add(H)}const O=new St(L,T);O.position.set(0,i-.14,I),t.add(O)}this.buildPipes(t,n,i),this.buildDoors(t,n,i),this.buildWindows(t,n,i),this.buildLights(t,i),this.buildProps(t,n,i),this.buildDecals(t,n,i),this.buildEnd(t,n,i,e),this.buildDust(t,n,i,e),this.buildDebris(t,n)}buildPipes(t,e,n){const i=new ze({color:3882298,shininess:50,specular:5592405}),s=new Be({color:4862758});for(const u of[-1,1]){for(let d=0;d<3;d++){const f=2.25+d*.28,p=new St(new Li(.035+d*.012,.035+d*.012,58,6),d===1?s:i);p.rotation.x=Math.PI/2,p.position.set(u*(e-.18-d*.05),f,0),t.add(p)}for(let d=-27;d<28;d+=9){const f=new St(new ue(.16,.9,.05),i);f.position.set(u*(e-.2),2.4,d),t.add(f)}}const a=new Me({color:789516});for(let u=0;u<5;u++){const d=-22+u*10+mt(-2,2),f=new ld([new C(-e+.3,3.2,d),new C(-1.4+mt(-.4,.4),2.5+mt(-.3,.2),d+mt(-1,1)),new C(.2+mt(-.5,.5),2.72+mt(-.2,.3),d+mt(-1.2,1.2)),new C(e-.3,3.15,d+mt(-1,1))]),p=new St(new fc(f,16,.012,3,!1),a);t.add(p)}const o=new fe;o.position.set(.9,3.32,5.4);const l=new St(new Li(.008,.008,.9,3),a);l.position.y=-.45,o.add(l);const c=new Me({color:8028284}),h=new St(new Li(.024,.024,1.1,6),c);h.position.set(0,-1,0),h.rotation.z=.7,o.add(h),t.add(o)}buildDoors(t,e,n){const i=new ze({map:Vo(),color:7303531,shininess:22,specular:2236962}),s=new Be({color:2566181}),a=new Me({color:197379}),o=[{z:-19,side:-1,num:"07",open:!1},{z:-11,side:1,num:"09",open:!1},{z:-3,side:-1,num:"11",open:!0},{z:8,side:1,num:"12",open:!1},{z:16,side:-1,num:"14",open:!1},{z:23,side:1,num:"16",open:!0}];for(const c of o){const h=new fe;if(h.position.set(c.side*(e-.02),0,c.z),h.rotation.y=c.side>0?Math.PI:0,c.open){const g=new St(new we(1.2,2.25),a);g.position.set(-c.side*.03,1.12,0),g.rotation.y=c.side>0?Math.PI:0,h.add(g);const m=new Ts(7998733,this.mobile?1.1:1.5,3.2,2);m.position.set(-c.side*.6,1.7,0),h.add(m),this.anims.push({kind:"light",light:m,seed:mt(0,10)})}const u=new St(new ue(.1,2.42,1.32),s);u.position.set(-c.side*.01,1.21,0),h.add(u);const d=new St(new ue(.06,2.18,1.08),i);d.position.set(-c.side*.06,1.09,0),c.open&&(d.rotation.y=c.side*.95,d.position.x=-c.side*.05),h.add(d);for(const g of[.55,1.62]){const m=new St(new ue(.012,.55,.62),s);m.position.set(-c.side*.1,g,0),c.open||h.add(m)}const f=new St(new Di(.038,6,5),new ze({color:10261122,shininess:80}));f.position.set(-c.side*.14,1.03,.38),h.add(f);const p=YM(c.num),_=new St(new we(.2,.15),new Me({map:p,transparent:!0}));_.position.set(-c.side*.13,2.06,0),_.rotation.y=c.side>0?-Math.PI/2:Math.PI/2,h.add(_),t.add(h)}const l=new Me({color:14267178,side:dn});for(let c=0;c<2;c++){const h=new St(new we(3,.1),l);h.position.set(-e+.3,1.45+c*.28,-3.05+c*.05),h.rotation.set(.1,Math.PI/2,.06),t.add(h)}}buildWindows(t,e,n){const i=new Me({color:2573658}),s=new Me({map:ms("rgba(120,180,215,.9)","rgba(30,60,90,0)"),transparent:!0,blending:un,depthWrite:!1}),a=new Be({color:4008990}),o=new Be({color:2763560}),l=new Me({map:VM(),color:10471391,transparent:!0,opacity:.18,blending:un,depthWrite:!1,side:dn}),c=[-16,1,18];for(const h of c){const u=new fe;u.position.set(e-.02,0,h);const d=new St(new we(1.9,1.35),i);d.position.set(-.02,2,0),d.rotation.y=-Math.PI/2,u.add(d);const f=new St(new we(2.6,2),s);f.position.set(-.15,2,0),f.rotation.y=-Math.PI/2,u.add(f);const p=new St(new ue(.12,1.55,2.1),o);p.position.set(.02,2,0),u.add(p);for(let m=0;m<4;m++){const M=new St(new ue(.05,.15,2),a);M.position.set(-.09,1.45+m*.4,mt(-.1,.1)),M.rotation.x=mt(-.1,.1),u.add(M)}const _=new St(new we(3,2.4),new Me({map:ms("rgba(90,150,190,.5)","rgba(20,40,60,0)"),transparent:!0,blending:un,depthWrite:!1}));_.rotation.x=-Math.PI/2,_.position.set(-1.7,.018,h),t.add(_);const g=new St(new we(2.1,4.6),l);g.position.set(1.7,2.15,h),g.rotation.set(0,-Math.PI/2,-.62),t.add(g),t.add(u)}}buildLights(t,e){const n=new Be({color:2829610}),i=new ue(.07,.045,1.28),s=new ue(.28,.1,1.5),a=new $n({map:ms("rgba(255,235,190,.85)","rgba(255,200,120,0)"),transparent:!0,blending:un,depthWrite:!1,opacity:.5}),o=[{z:23,color:16767392,mode:"steady"},{z:16,color:16764818,mode:"flicker"},{z:9,color:16767392,mode:"dying"},{z:2,color:16764818,mode:"flicker"},{z:-5,color:16767392,mode:"steady"},{z:-12,color:16762762,mode:"flicker"},{z:-19,color:16767392,mode:"dying"},{z:-26,color:16764818,mode:"steady"}],l=new Set(this.mobile?[0,3,5,7]:[0,1,2,3,4,5,6,7]);o.forEach((u,d)=>{const f=u.z,p=new fe;p.position.set(0,e-.18,f);const _=new St(s,n);p.add(_);const g=new St(new Li(.008,.008,.16,3),n);g.position.y=.13,p.add(g);const m=new Me({color:new Lt(u.color)}),M=new St(i,m);M.position.y=-.065,p.add(M);const S=new di(a.clone());S.scale.set(2.2,2.2,1),S.position.y=-.2,p.add(S);let y=null;l.has(d)&&(y=new Ts(u.color,26,15,2),y.position.set(0,-.35,0),p.add(y)),t.add(p),this.fixtures.push({group:p,tube:M,tubeMat:m,glow:S,light:y,base:1,color:new Lt(u.color),mode:u.mode,seed:d*3.7+mt(0,2),z:f,intensity:1})});const c=new Me({map:ms("rgba(255,210,150,.55)","rgba(120,80,40,0)"),transparent:!0,blending:un,depthWrite:!1,opacity:.3});for(const u of this.fixtures){const d=new St(new we(3.4,5.2),c);d.rotation.x=-Math.PI/2,d.position.set(0,.016,u.z),t.add(d),u.pool=d}const h=new Ts(16718352,9,8,2);h.position.set(0,2.6,-28.5),t.add(h),this.exitLight=h}buildProps(t,e,n){const i=new ze({color:5133138,shininess:40,specular:3815994}),s=new Be({color:4863272}),a=new Be({color:1842203}),o=new Be({color:1513754});for(let M=0;M<4;M++){const S=new St(new ue(.45,1.85,.46),i);S.position.set(-e+.36,.93,20.2+M*.48),t.add(S);const y=new St(new ue(.02,.2,.3),a);y.position.set(-e+.58,1.55,20.2+M*.48),t.add(y)}const l=(M,S,y=1,E=0)=>{const A=new St(new ue(.55*y,.45*y,.55*y),s);A.position.set(M,.225*y,S),A.rotation.y=E,t.add(A);const v=new St(new ue(.58*y,.04,.58*y),a);v.position.set(M,.45*y,S),v.rotation.y=E,t.add(v)};l(-2.65,13.2,1.1,.2),l(-2.55,12.6,.8,-.3),l(2.6,-8.4,1.2,.5),l(2.5,-7.8,.7,.1),l(-2.6,-16.5,.9,.4);const c=new fe;c.position.set(1.95,.12,6.4),c.rotation.set(1.35,.4,.2);const h=new St(new ue(.5,.06,.5),a);c.add(h);for(const[M,S]of[[-.2,-.2],[.2,-.2],[-.2,.2],[.2,.2]]){const y=new St(new ue(.04,.5,.04),i);y.position.set(M,-.25,S),c.add(y)}const u=new St(new ue(.5,.55,.05),a);u.position.set(0,.3,-.23),c.add(u),t.add(c);for(const[M,S,y]of[[-2.4,-5.5,.45],[-2.2,-5.9,.32],[2.45,17.4,.4],[2.1,18,.3]]){const E=new St(new Di(1,8,6),o);E.scale.set(y,y*1.25,y),E.position.set(M,y*1.15,S),t.add(E);const A=new St(new lc(y*.3,y*.4,5),o);A.position.set(M,y*2.2,S),t.add(A)}const d=new St(new ue(.7,.12,1.8),i);d.position.set(2.35,.06,-3),d.rotation.set(0,.3,.06),t.add(d);const f=new ze({color:659732,shininess:70,specular:5662318,transparent:!0,opacity:.55}),p=[[-1.4,-2.2,1.7,.9],[1.9,-13,1,.5],[-.6,20,.9,.5],[.2,-20,1.3,.6],[1.6,16.8,1,.55]];for(const[M,S,y,E]of p){const A=new St(new oc(1,18),f);A.rotation.x=-Math.PI/2,A.scale.set(y,E,1),A.position.set(M,.012,S),t.add(A);const v=new St(new we(1.4,2.4),new Me({map:ms("rgba(150,190,210,.25)","rgba(30,50,60,0)"),transparent:!0,blending:un,depthWrite:!1}));v.rotation.x=-Math.PI/2,v.position.set(M,.014,S),v.scale.set(y,E,1),t.add(v)}const _=new Be({color:12104354,side:dn});for(let M=0;M<16;M++){const S=new St(new we(mt(.14,.28),mt(.18,.3)),_);S.rotation.set(-Math.PI/2+mt(-.15,.15),0,mt(0,An)),S.position.set(mt(-2.5,2.5),.015+M*4e-4,mt(-22,22)),t.add(S)}const g=new fe;g.position.set(-1.7,0,-9.5);const m=new St(new ue(2.2,.16,.06),new Be({color:12886314}));m.position.y=.95,g.add(m);for(const M of[-1.05,1.05]){const S=new St(new ue(.05,1,.5),i);S.position.set(M,.5,0),g.add(S)}t.add(g)}buildDecals(t,e,n){const i=new Me({map:WM(),transparent:!0,opacity:.8,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2}),s=[[1.2,.02,-6.5,1.7,-Math.PI/2,0],[-1.8,.02,11,1.1,-Math.PI/2,1],[.4,.02,-18,2.1,-Math.PI/2,2],[2.6,.02,3,.9,-Math.PI/2,3]];for(const[l,c,h,u,d,f]of s){const p=new St(new we(u,u),i);p.rotation.set(d,0,f*1.3),p.position.set(l,c,h),t.add(p)}for(const[l,c,h,u]of[[-1,-7.2,1.25,1.2],[1,9.8,1.5,.9],[1,-14.5,.95,1.4]]){const d=new St(new we(u,u*1.3),i);d.position.set(l*(e-.02),h,c),d.rotation.y=l>0?-Math.PI/2:Math.PI/2,t.add(d)}const a=[{side:-1,z:5.2,y:1.9,text:"NO WAY OUT",color:"#8e1d1a",scale:2.6},{side:1,z:-7.5,y:1.6,text:"THEY HEAR YOU",color:"#b8b09c",scale:2.4},{side:-1,z:-14.5,y:1.2,text:"RUN",color:"#a32420",scale:1.7},{side:1,z:13.8,y:1.85,text:"13",color:"#c3b99f",scale:1.3}];for(const l of a){const c=XM(l.text,l.color),h=new St(new we(l.scale,l.scale*.5),new Me({map:c,transparent:!0,opacity:.88,depthWrite:!1}));h.position.set(l.side*(e-.025),l.y,l.z),h.rotation.y=l.side>0?-Math.PI/2:Math.PI/2,t.add(h)}for(const[l,c,h,u]of[[-1,1.2,0,1.55],[1,-1.5,1,1.65],[1,21,0,1.4]]){const d=KM(h),f=new St(new we(.52,.73),new Be({map:d,color:10131082}));f.position.set(l*(e-.025),u,c),f.rotation.y=l>0?-Math.PI/2:Math.PI/2,f.rotation.z=mt(-.06,.06),t.add(f)}const o=new Me({color:7212816,transparent:!0,opacity:.55,depthWrite:!1});for(let l=0;l<5;l++){const c=1.8+mt(-.2,.3),h=-11.5+l*.35,u=new St(new we(.16,.24),o);u.position.set(c,1.25+mt(-.15,.3),h),u.rotation.y=-Math.PI/2,t.add(u)}}buildEnd(t,e,n,i){const s=new Be({color:2237216}),a=new ze({map:Vo(),color:5921879,shininess:30}),o=new fe;o.position.set(0,0,-i/2+.03);const l=new St(new ue(2.4,2.6,.12),s);l.position.y=1.3,o.add(l);for(const f of[-1,1]){const p=new St(new ue(1.04,2.35,.08),a);p.position.set(f*.53,1.18,.06),o.add(p);const _=new St(new ue(.7,.06,.08),new ze({color:9341565,shininess:80}));_.position.set(f*.53,1.05,.12),o.add(_)}const c=new St(new we(1.1,.55),new Me({map:qM("EXIT"),transparent:!0}));c.position.set(0,2.82,.1),o.add(c);const h=new di(new $n({map:ms("rgba(255,40,25,.55)","rgba(120,0,0,0)"),transparent:!0,blending:un,depthWrite:!1}));h.scale.set(3.4,3.4,1),h.position.set(0,2.8,.2),o.add(h),t.add(o);const u=new fe;u.position.set(0,0,i/2-.03),u.rotation.y=Math.PI;const d=new St(new ue(2.2,2.4,.1),new Be({color:2894373}));d.position.y=1.2,u.add(d);for(let f=0;f<6;f++){const p=new St(new ue(2.4,.16,.08),new Be({color:4864040}));p.position.set(0,.4+f*.38,.08),p.rotation.z=mt(-.06,.06),u.add(p)}t.add(u)}buildDust(t,e,n,i){const s=this.mobile?180:320,a=new Float32Array(s*3),o=new Float32Array(s);for(let h=0;h<s;h++)a[h*3]=mt(-e+.2,e-.2),a[h*3+1]=mt(.2,n-.2),a[h*3+2]=mt(-i/2,i/2),o[h]=Math.random();const l=new Oe;l.setAttribute("position",new fn(a,3));const c=new Wa({color:13615780,size:.017,transparent:!0,opacity:.4,blending:un,depthWrite:!1,sizeAttenuation:!0});this.dust=new ac(l,c),this.dust.frustumCulled=!1,this.dustSeeds=o,t.add(this.dust)}buildDebris(t,e){const n=this.mobile?46:80,i=new ue(1,1,1),s=new Be({color:3815475}),a=new id(i,s,n),o=new Kt,l=new en,c=new On,h=new C,u=new C;for(let d=0;d<n;d++){const p=Math.random()<.7?(Math.random()<.5?-1:1)*mt(1.7,2.85):mt(-1.6,1.6);u.set(p,mt(.01,.06),mt(-24,24)),c.set(mt(-.15,.15),mt(0,An),mt(-.15,.15)),l.setFromEuler(c);const _=mt(.04,.22);h.set(_*mt(.5,1.4),mt(.015,.055),_*mt(.6,1.8)),o.compose(u,l,h),a.setMatrixAt(d,o)}a.instanceMatrix.needsUpdate=!0,t.add(a)}update(t,e,n){this.time=e;const i=e;for(const s of this.fixtures){let a=1;if(s.mode==="steady")a=.94+Math.sin(i*1.7+s.seed)*.035+Math.sin(i*7.1+s.seed*2)*.012;else if(s.mode==="flicker"){const o=Math.sin(i*9.3+s.seed)*Math.sin(i*3.7+s.seed*3.1),l=Math.sin(i*23.7+s.seed*7.7);a=o>.42?1:l>.5?.55:.12,Math.sin(i*.31+s.seed)>.86&&(a=.08)}else s.mode==="dying"&&(a=Math.sin(i*.7+s.seed)>.15?Math.sin(i*31+s.seed)>.2?.85:.18:.05);a=Math.max(.02,a),s.intensity=a,s.light&&(s.light.intensity=26*a),s.tubeMat.color.copy(s.color).multiplyScalar(.25+a*.95),s.glow.material.opacity=.16+a*.42,s.pool&&(s.pool.material.opacity=.08+a*.22)}if(this.exitLight){const s=.72+Math.sin(i*2.2)*.08+(Math.sin(i*13.1)>.92?-.5:0);this.exitLight.intensity=9*s}for(const s of this.anims)s.kind==="light"&&(s.light.intensity=1.5*(.4+Math.abs(Math.sin(i*2.1+s.seed))*.6));if(this.dust){const s=this.dust.geometry.attributes.position.array,a=this.dustSeeds.length;for(let o=0;o<a;o++){const l=this.dustSeeds[o];s[o*3]+=Math.sin(i*.25+l*9)*.0016,s[o*3+1]+=(.0022+l*.003)*(.4+Math.sin(i*.6+l*5)*.6)*t*30,s[o*3+2]+=Math.cos(i*.2+l*7)*.0014,s[o*3+1]>3.4&&(s[o*3+1]=.2)}this.dust.geometry.attributes.position.needsUpdate=!0}}averageLight(){if(!this.fixtures.length)return 1;let t=0;for(const e of this.fixtures)t+=e.intensity;return t/this.fixtures.length}}function Wo(r,t,e=128){const n=document.createElement("canvas");n.width=n.height=e;const i=n.getContext("2d"),s=i.createRadialGradient(e/2,e/2,1,e/2,e/2,e/2);s.addColorStop(0,r),s.addColorStop(.4,r),s.addColorStop(1,t),i.fillStyle=s,i.fillRect(0,0,e,e);const a=new pn(n);return a.colorSpace=ge,a}function JM(){const r=document.createElement("canvas");r.width=r.height=128;const t=r.getContext("2d");t.clearRect(0,0,128,128);const e=t.createRadialGradient(64,64,20,64,64,62);e.addColorStop(0,"rgba(255,255,255,0)"),e.addColorStop(.62,"rgba(255,255,255,.05)"),e.addColorStop(.8,"rgba(255,255,255,.95)"),e.addColorStop(.9,"rgba(255,180,110,.5)"),e.addColorStop(1,"rgba(255,120,40,0)"),t.fillStyle=e,t.beginPath(),t.arc(64,64,64,0,Math.PI*2),t.fill();const n=new pn(r);return n.colorSpace=ge,n}function ZM(){const r=document.createElement("canvas");r.width=r.height=256;const t=r.getContext("2d");t.clearRect(0,0,256,256),t.translate(128,128);for(let n=0;n<3;n++)t.beginPath(),t.arc(0,0,100-n*12,-1.35,1.25),t.strokeStyle=n===0?"rgba(255,220,180,.15)":n===1?"rgba(255,255,255,.55)":"rgba(255,255,255,1)",t.lineWidth=n===2?5:16,t.stroke();for(let n=0;n<14;n++){const i=-1.3+Math.random()*2.5,s=82+Math.random()*12;t.strokeStyle=`rgba(255,240,220,${.15+Math.random()*.5})`,t.lineWidth=1+Math.random()*2,t.beginPath(),t.moveTo(Math.cos(i)*s,Math.sin(i)*s),t.lineTo(Math.cos(i)*(s+10+Math.random()*30),Math.sin(i)*(s+10+Math.random()*30)),t.stroke()}const e=new pn(r);return e.colorSpace=ge,e}function QM(){const r=document.createElement("canvas");r.width=r.height=256;const t=r.getContext("2d");for(let n=0;n<24;n++){const i=128+(Math.random()-.5)*90,s=128+(Math.random()-.5)*80,a=5+Math.random()*34;t.fillStyle=`rgba(${60+Math.random()*55|0},${3+Math.random()*10|0},${5+Math.random()*10|0},${.35+Math.random()*.55})`,t.beginPath(),t.ellipse(i,s,a,a*(.4+Math.random()*.7),Math.random()*3,0,Math.PI*2),t.fill()}for(let n=0;n<10;n++)t.strokeStyle=`rgba(${70+Math.random()*40|0},6,7,${.3+Math.random()*.4})`,t.lineWidth=1+Math.random()*3,t.beginPath(),t.moveTo(128+(Math.random()-.5)*50,128+(Math.random()-.5)*40),t.lineTo(128+(Math.random()-.5)*180,128+(Math.random()-.5)*180),t.stroke();const e=new pn(r);return e.colorSpace=ge,e}class jM{constructor(t){this.scene=t,this.sparkTex=Wo("rgba(255,255,255,1)","rgba(255,140,40,0)"),this.smokeTex=Wo("rgba(190,180,165,.65)","rgba(90,85,75,0)"),this.ringTex=JM(),this.arcTex=ZM(),this.bloodTex=QM(),this.sparks=this.makeParticles(460,this.sparkTex,un,.07),this.blood=this.makeParticles(260,Wo("rgba(255,255,255,1)","rgba(120,20,20,0)",64),Ss,.05),this.rings=[],this.slashes=[],this.dust=[],this.decals=[],this.trails=[],this.decalIndex=0;for(let n=0;n<10;n++){const i=new $n({map:this.ringTex,transparent:!0,opacity:0,blending:un,depthWrite:!1,depthTest:!0}),s=new di(i);s.visible=!1,s.userData={life:0,max:1,scale:1},t.add(s),this.rings.push(s)}for(let n=0;n<12;n++){const i=new $n({map:this.arcTex,transparent:!0,opacity:0,blending:un,depthWrite:!1,depthTest:!0}),s=new di(i);s.visible=!1,s.userData={life:0,max:1,spin:0},t.add(s),this.slashes.push(s)}for(let n=0;n<18;n++){const i=new $n({map:this.smokeTex,transparent:!0,opacity:0,depthWrite:!1,color:10196104}),s=new di(i);s.visible=!1,s.userData={life:0,max:1,vy:0,vx:0,vz:0},t.add(s),this.dust.push(s)}const e=new we(1,1);for(let n=0;n<16;n++){const i=new Me({map:this.bloodTex,transparent:!0,opacity:0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-3}),s=new St(e,i);s.rotation.x=-Math.PI/2,s.visible=!1,s.renderOrder=2,t.add(s),this.decals.push({mesh:s,life:0,max:1})}for(let n=0;n<14;n++){const i=new $n({map:this.arcTex,transparent:!0,opacity:0,blending:un,depthWrite:!1}),s=new di(i);s.visible=!1,s.userData={life:0,max:.12},t.add(s),this.trails.push(s)}}makeParticles(t,e,n,i){const s=new Oe,a=new Float32Array(t*3),o=new Float32Array(t*3);for(let h=0;h<t;h++)a[h*3+1]=-100;s.setAttribute("position",new fn(a,3)),s.setAttribute("color",new fn(o,3));const l=new Wa({size:i,map:e,transparent:!0,opacity:1,vertexColors:!0,depthWrite:!1,blending:n,sizeAttenuation:!0,alphaTest:.01}),c=new ac(s,l);return c.frustumCulled=!1,this.scene.add(c),{points:c,pos:a,col:o,vel:new Float32Array(t*3),life:new Float32Array(t),max:new Float32Array(t),base:new Float32Array(t*3),cursor:0,count:t}}emit(t,e,n,i,s,a,o,l,c,h=9.8){const u=t.cursor;t.cursor=(t.cursor+1)%t.count,t.pos[u*3]=e,t.pos[u*3+1]=n,t.pos[u*3+2]=i,t.vel[u*3]=s,t.vel[u*3+1]=a,t.vel[u*3+2]=o,t.life[u]=l,t.max[u]=l,t.base[u*3]=c.r,t.base[u*3+1]=c.g,t.base[u*3+2]=c.b,t.col[u*3]=c.r,t.col[u*3+1]=c.g,t.col[u*3+2]=c.b,t.points.geometry.attributes.position.needsUpdate=!0,t.points.geometry.attributes.color.needsUpdate=!0}impact(t,e=1,n={}){const i=t,s=this.rings.find(c=>!c.visible)||this.rings[0];s.visible=!0,s.position.copy(i),s.scale.setScalar(.25),s.material.opacity=.9,s.material.color.setHex(n.color||16767392),s.userData.life=.24,s.userData.max=.24,s.userData.scale=.9+e*.7;const a=Math.round(7+e*9),o=new Lt(n.color||16765600),l=new Lt(16774368);for(let c=0;c<a;c++){const h=Math.random()*Math.PI*2,u=.3+Math.random()*1.4,d=1.6+Math.random()*3.4*e;this.emit(this.sparks,i.x,i.y,i.z,Math.cos(h)*d,u*2.6,Math.sin(h)*d,.16+Math.random()*.3,Math.random()<.4?l:o)}if(n.blood){const c=new Lt(7998734);for(let h=0;h<Math.round(6+e*8);h++){const u=Math.random()*Math.PI*2,d=.5+Math.random()*2.2;this.emit(this.blood,i.x,i.y-.1,i.z,Math.cos(u)*d,.4+Math.random()*1.8,Math.sin(u)*d,.35+Math.random()*.5,c)}}}slash(t,e={}){const n=this.slashes.find(i=>!i.visible)||this.slashes[0];n.visible=!0,n.position.copy(t),n.position.y+=e.yOffset||.2,n.material.opacity=.95,n.material.color.setHex(e.color||16769464),n.material.rotation=e.rotation??Math.random()*Math.PI*2,n.scale.setScalar(e.scale||2.1),n.userData.life=.19,n.userData.max=.19,n.userData.spin=(Math.random()-.5)*4}trail(t,e={}){const n=this.trails.find(i=>!i.visible)||this.trails[0];n.visible=!0,n.position.copy(t),n.material.opacity=.5,n.material.color.setHex(e.color||16764826),n.material.rotation=e.rotation??Math.random()*Math.PI,n.scale.set(e.scaleX||1.2,e.scaleY||.5,1),n.userData.life=.1,n.userData.max=.1}dustBurst(t,e=5,n=9209208){for(let i=0;i<e;i++){const s=this.dust.find(a=>!a.visible)||this.dust[0];s.visible=!0,s.position.set(t.x+(Math.random()-.5)*.5,.12+Math.random()*.2,t.z+(Math.random()-.5)*.5),s.material.opacity=.16,s.material.color.setHex(n),s.scale.setScalar(.35+Math.random()*.4),s.userData.life=.5+Math.random()*.4,s.userData.max=s.userData.life,s.userData.vy=.25+Math.random()*.4,s.userData.vx=(Math.random()-.5)*.6,s.userData.vz=(Math.random()-.5)*.6}}bloodPool(t,e=1){const n=this.decals[this.decalIndex];this.decalIndex=(this.decalIndex+1)%this.decals.length,n.mesh.visible=!0,n.mesh.position.set(t.x+(Math.random()-.5)*.4,.014+this.decalIndex*2e-4,t.z+(Math.random()-.5)*.4),n.mesh.rotation.z=Math.random()*Math.PI*2,n.mesh.scale.setScalar((.8+Math.random()*.8)*e),n.mesh.material.opacity=.82,n.life=30,n.max=30}reset(){for(const t of[this.sparks,this.blood]){t.life.fill(0);for(let e=0;e<t.count;e++)t.pos[e*3+1]=-100,t.col[e*3]=t.col[e*3+1]=t.col[e*3+2]=0;t.points.geometry.attributes.position.needsUpdate=!0,t.points.geometry.attributes.color.needsUpdate=!0}for(const t of[...this.rings,...this.slashes,...this.trails,...this.dust])t.visible=!1,t.material.opacity=0;for(const t of this.decals)t.mesh.visible=!1,t.life=0}update(t){if(!(t<=0)){for(const e of[this.sparks,this.blood]){const{pos:n,col:i,vel:s,life:a,max:o,base:l,count:c}=e;for(let h=0;h<c;h++)if(!(a[h]<=0)){if(a[h]-=t,a[h]<=0){n[h*3+1]=-100,i[h*3]=i[h*3+1]=i[h*3+2]=0;continue}if(s[h*3+1]-=9.8*t,n[h*3]+=s[h*3]*t,n[h*3+1]+=s[h*3+1]*t,n[h*3+2]+=s[h*3+2]*t,n[h*3+1]<.02&&(n[h*3+1]=.02,s[h*3+1]*=-.28,s[h*3]*=.55,s[h*3+2]*=.55),e===this.sparks){const u=Math.max(0,a[h]/o[h]);i[h*3]=l[h*3]*u,i[h*3+1]=l[h*3+1]*u,i[h*3+2]=l[h*3+2]*u}}e.points.geometry.attributes.position.needsUpdate=!0,e.points.geometry.attributes.color.needsUpdate=!0}for(const e of this.rings){if(!e.visible)continue;e.userData.life-=t;const n=Math.max(0,e.userData.life/e.userData.max);if(n<=0){e.visible=!1;continue}const i=e.userData.scale*(1.1-n*.7);e.scale.setScalar(i),e.material.opacity=n*.9}for(const e of this.slashes){if(!e.visible)continue;e.userData.life-=t;const n=Math.max(0,e.userData.life/e.userData.max);if(n<=0){e.visible=!1;continue}e.material.opacity=n*.95,e.material.rotation+=e.userData.spin*t,e.scale.setScalar(e.scale.x*(1+t*1.6))}for(const e of this.trails){if(!e.visible)continue;e.userData.life-=t;const n=Math.max(0,e.userData.life/e.userData.max);if(n<=0){e.visible=!1;continue}e.material.opacity=n*.5}for(const e of this.dust){if(!e.visible)continue;e.userData.life-=t;const n=Math.max(0,e.userData.life/e.userData.max);if(n<=0){e.visible=!1;continue}e.position.x+=e.userData.vx*t,e.position.y+=e.userData.vy*t,e.position.z+=e.userData.vz*t,e.userData.vy*=.97,e.scale.setScalar(e.scale.x*(1+t*1.1)),e.material.opacity=n*.18}for(const e of this.decals)if(e.mesh.visible){if(e.life-=t,e.life<=0){e.mesh.visible=!1;continue}e.life<4&&(e.mesh.material.opacity=.82*(e.life/4))}}}}const er=(r,t,e)=>Math.min(e,Math.max(t,r)),Vn=(r,t,e,n)=>r+(t-r)*(1-Math.exp(-e*n));function ty(r,t,e,n){let i=t-r;for(;i>Math.PI;)i-=Math.PI*2;for(;i<-Math.PI;)i+=Math.PI*2;return r+i*(1-Math.exp(-e*n))}class ey{constructor(t,e,n={}){this.camera=t,this.world=e,this.mobile=!!n.mobile,this.baseFov=n.mobile?68:58,this.yaw=Math.PI,this.yawOffset=0,this.pitch=.1,this.trauma=0,this.fovKick=0,this.roll=0,this.time=0,this.titleT=0,this.mode="title",this.pos=new C(0,1.6,17.4),this.look=new C(0,1.2,11.4),this.lookSmooth=new C(0,1.2,11.4),this.special=!1,this.celebration=!1,this.dragTimer=0,this.lastOrbit=0,this.shakeSeed=Math.random()*100,this.snapRequested=!0,this.setFov()}setFov(){const t=window.innerWidth/Math.max(1,window.innerHeight);this.baseFov=(this.mobile?70:58)+(t<.85?6:0),this.camera.fov=this.baseFov,this.camera.updateProjectionMatrix()}orbit(t,e){this.yawOffset-=t*.0055,this.pitch=er(this.pitch+e*.0035,-.32,.55),this.yawOffset=er(this.yawOffset,-1.2,1.2),this.lastOrbit=this.time}addShake(t){this.trauma=Math.min(1.2,this.trauma+t)}addFov(t){this.fovKick=Math.min(16,this.fovKick+t)}addRoll(t){this.roll+=t}setTitle(){this.mode="title",this.titleT=0,this.snapRequested=!0}snap(){this.snapRequested=!0}updateTitle(t){this.time+=t,this.titleT+=t;const e=this.titleT,n=17.5+Math.sin(e*.07)*.5;this.camera.position.set(Math.sin(e*.11)*.16,1.62+Math.sin(e*.4)*.015,n),this.lookSmooth.set(Math.sin(e*.09)*.05,1.17,11.4),this.camera.lookAt(this.lookSmooth),this.camera.rotation.z+=Math.sin(e*.23)*.004,this.camera.fov=Vn(this.camera.fov,50+Math.sin(e*.1)*1.2,2,t),this.camera.updateProjectionMatrix(),this.yaw=Math.PI,this.pos.copy(this.camera.position)}update(t,e){if(this.time+=t,this.mode==="title"){this.updateTitle(t);return}const{playerPos:n,playerVel:i,facingYaw:s,targetPos:a,special:o,celebration:l}=e;this.special=!!o,this.celebration=!!l;let c=s;if(a){const nt=a.x-n.x,X=a.z-n.z;nt*nt+X*X>.04&&(c=Math.atan2(nt,X))}o&&(c=this.yaw+.15*Math.sin(this.time*.7)),l&&(c=this.yaw+t*.22),this.time-this.lastOrbit>2.4&&!o&&(this.yawOffset=Vn(this.yawOffset,0,.9,t));const h=c+this.yawOffset;this.yaw=ty(this.yaw,h,o?3:4.6,t);const u=Math.sin(this.yaw),d=Math.cos(this.yaw),f=window.innerHeight>window.innerWidth*1.15,p=o?3.1:(l?3.7:this.mobile?f?4:4.2:3.95)-this.pitch*.35,_=o?1.55:(this.mobile?f?1.85:2:1.82)+this.pitch*2.1;let g=n.x,m=n.z;const M=n.y+(this.mobile?1.05:1);i&&(g+=i.x*.07,m+=i.z*.07);let S=g-u*p,y=m-d*p,E=M+_-.95;S=er(S,-2.45,2.45),y=er(y,-28.2,28.2),E=er(E,.9,3.15);const A=new C(S,E,y),v=this.snapRequested?1e3:7.5;this.pos.x=Vn(this.pos.x,A.x,v,t),this.pos.y=Vn(this.pos.y,A.y,v,t),this.pos.z=Vn(this.pos.z,A.z,v,t),this.snapRequested=!1;const T=g+u*(o?.3:1.15),D=m+d*(o?.3:1.15),L=M+.18;this.lookSmooth.x=Vn(this.lookSmooth.x,T,10,t),this.lookSmooth.y=Vn(this.lookSmooth.y,L,10,t),this.lookSmooth.z=Vn(this.lookSmooth.z,D,10,t),this.trauma=Math.max(0,this.trauma-t*1.9);const I=this.trauma*this.trauma,O=this.time*42+this.shakeSeed,V=Math.sin(O*1.1)*I*.22+Math.sin(O*2.3)*I*.09,N=Math.sin(O*1.7+1.4)*I*.16+Math.cos(O*3.1)*I*.06,H=Math.sin(O*1.3+2.2)*I*.1;this.camera.position.set(this.pos.x+V,this.pos.y+N,this.pos.z+H),this.lookSmooth.x+=V*.25,this.lookSmooth.y+=N*.25,this.camera.lookAt(this.lookSmooth);const Y=this.roll+Math.sin(O*.9)*I*.05;this.camera.rotation.z+=Y,this.roll=Vn(this.roll,0,6,t),this.fovKick=Math.max(0,this.fovKick-t*22);const k=this.baseFov+this.fovKick+(o?-4:0);this.camera.fov=Vn(this.camera.fov,k,14,t),this.camera.updateProjectionMatrix()}}const je=(r,t,e)=>Math.min(e,Math.max(t,r)),Ne=(r,t,e,n)=>r+(t-r)*(1-Math.exp(-e*n)),hi=(r,t)=>r+Math.random()*(t-r);function zl(r,t){let e=t-r;for(;e>Math.PI;)e-=Math.PI*2;for(;e<-Math.PI;)e+=Math.PI*2;return e}function pa(r,t,e,n){return r+zl(r,t)*(1-Math.exp(-e*n))}const Ti=(r,t={x:0,z:0})=>(t.x=Math.sin(r),t.z=Math.cos(r),t),ny={wingchun:{light:[{name:"CHAIN PUNCH",pose:"chainR",dur:.3,active:.1,dmg:9,range:2.05,arc:1.05,knock:1.1,fx:.55,lunge:2},{name:"CHAIN PUNCH",pose:"chainL",dur:.28,active:.09,dmg:9,range:2.05,arc:1.05,knock:1.1,fx:.55,lunge:2},{name:"DOUBLE PALM",pose:"palm",dur:.44,active:.17,dmg:15,range:2.15,arc:1.2,knock:2.6,fx:1.15,lunge:2.8,finisher:!0}],heavy:{name:"LOW SWEEP",pose:"lowKick",dur:.64,active:.24,dmg:20,range:2.35,arc:1.3,knock:3.2,fx:1.5,lunge:2.4,heavy:!0},label:"WING CHUN"},karate:{light:[{name:"LEAD JAB",pose:"kizami",dur:.33,active:.11,dmg:11,range:2.1,arc:1,knock:1.4,fx:.7,lunge:2.2},{name:"CROSS",pose:"gyaku",dur:.37,active:.14,dmg:13,range:2.15,arc:1,knock:1.8,fx:.85,lunge:2.4},{name:"HOOK",pose:"shuto",dur:.42,active:.16,dmg:15,range:2.15,arc:1.15,knock:2.2,fx:1,lunge:2.3,finisher:!0}],heavy:{name:"HEAD KICK",pose:"mawashi",dur:.74,active:.27,dmg:26,range:2.5,arc:1.4,knock:3.8,fx:1.8,lunge:2.2,heavy:!0},label:"MMA"}},Su={thug:{name:"HOOK",pose:"enemyPunchR",dur:.82,active:.45,dmg:8,range:1.85,arc:.95,knock:1.4,fx:.5,lunge:1.2},machete:{name:"SLASH",pose:"enemySlash",dur:1.06,active:.58,dmg:13,range:2.3,arc:1.15,knock:2,fx:1,lunge:1.7,weapon:!0},bruiser:{name:"HAMMER",pose:"enemyPunchR",dur:1.02,active:.6,dmg:15,range:2,arc:1,knock:2.6,fx:1.2,lunge:1.3},enforcer:{name:"CLEAVER",pose:"enemyHeavy",dur:.98,active:.54,dmg:18,range:2.4,arc:1.2,knock:2.8,fx:1.5,lunge:1.6,weapon:!0}},Ei=[{types:["thug","thug","machete"],cap:3,heal:26},{types:["thug","machete","thug","machete","bruiser","thug"],cap:4,heal:22},{types:["machete","thug","bruiser","machete","thug","machete","bruiser","thug","machete","enforcer"],cap:5,heal:0}],iy=[[30,"LEGEND"],[20,"UNTOUCHABLE"],[12,"RELENTLESS"],[7,"BRUTAL"],[3,"CLEAN"]];let nr;function sy(){if(nr)return nr;const r=document.createElement("canvas");r.width=r.height=64;const t=r.getContext("2d");return t.clearRect(0,0,64,64),t.font='900 58px "Arial Narrow", Impact, sans-serif',t.textAlign="center",t.textBaseline="middle",t.fillStyle="#ff2e22",t.shadowColor="#ff2e22",t.shadowBlur=10,t.fillText("!",32,34),nr=new pn(r),nr.colorSpace=ge,nr}class ry{constructor(t,e,n,i){this.canvas=t,this.ui=e,this.audio=n,this.input=i,this.mobile=i.isTouch||window.innerWidth<820,this.state="title",this.selected="wingchun",this.time=0,this.clock=new q0,this.entities=[],this.enemies=[],this.titleModels=[],this.target=null,this.hitstop=0,this.slowmo=0,this.slowmoScale=1,this.slowmoOn=!1,this.combo=0,this.comboTimer=0,this.chainTimer=0,this.bestCombo=0,this.score=0,this.wave=0,this.wavePhase="idle",this.waveQueue=[],this.spawnTimer=0,this.breakTimer=0,this.maxAttackers=2,this.furyAnnounced=!1,this.hudTimer=0,this.targetTimer=0,this.stepTimer=0,this.fpsAccum=0,this.fpsFrames=0,this.fpsTimer=0,this.endShown=!1,this.debug=new URLSearchParams(location.search).has("debug"),this.quality=1,this.lowFpsTime=0,this.highFpsTime=0,this.initRenderer(),this.world=new $M(this.scene,{mobile:this.mobile}),this.effects=new jM(this.scene),this.cameraRig=new ey(this.camera,this.world,{mobile:this.mobile}),this.fillLight=new Ts(16767412,20,16,2),this.scene.add(this.fillLight),this.rimLight=new Ts(16757370,2.4,7,2),this.scene.add(this.rimLight),this.makeTargetRing(),this.buildTitle(),i.onPause=()=>this.togglePause(),i.onMute=()=>this.toggleMute(),window.addEventListener("resize",()=>this.resize()),this.resize(),this.ui.showFps(this.debug),this.loop=this.loop.bind(this),requestAnimationFrame(this.loop)}initRenderer(){const t=new zv({canvas:this.canvas,antialias:!this.mobile,powerPreference:"high-performance",alpha:!1,stencil:!1});t.setPixelRatio(Math.min(window.devicePixelRatio||1,this.mobile?1.5:1.75)),t.outputColorSpace=ge,t.toneMapping=Gl,t.toneMappingExposure=1.35,t.setSize(window.innerWidth,window.innerHeight,!1),this.renderer=t,this.scene=new up,this.camera=new mn(58,window.innerWidth/window.innerHeight,.08,80),this.camera.position.set(0,1.6,17.4)}resize(){const t=window.innerWidth,e=window.innerHeight;this.mobile=this.input.isTouch||t<820,this.camera.aspect=t/Math.max(1,e),this.camera.updateProjectionMatrix(),this.renderer.setSize(t,e,!1),this.renderer.setPixelRatio(Math.min(window.devicePixelRatio||1,this.mobile?1.5:1.75)*this.quality),this.cameraRig?.setFov()}buildTitle(){const t={wingchun:-.82,karate:.82};for(const e of["wingchun","karate"]){const n=Go[e==="wingchun"?"lin":"kenta"],i=new yu(n);i.characterKey=e==="wingchun"?"lin":"kenta",i.root.position.set(t[e],0,11.6),i.root.rotation.y=0,this.scene.add(i.root);const s=new Me({color:13837867,transparent:!0,opacity:.1,side:dn}),a=new St(new Ia(.52,.014,4,40),s);a.rotation.x=-Math.PI/2,a.position.set(t[e],.018,11.6),this.scene.add(a),this.titleModels.push({key:e,model:i,ring:a,baseX:t[e]})}this.cameraRig.setTitle(),this.ui.showTitle(),this.ui.selectCard(this.selected),this.updateTitleHighlight()}updateTitleHighlight(){for(const t of this.titleModels){const e=t.key===this.selected;t.ring.material.opacity=e?.75:.08,t.ring.scale.setScalar(e?1.12:.9),t.ring.material.color.setHex(e?13837867:5592405)}}selectFighter(t){["wingchun","karate"].includes(t)&&(this.selected=t,this.ui.selectCard(t),this.updateTitleHighlight(),this.audio.ui())}removeTitle(){for(const t of this.titleModels)this.scene.remove(t.model.root),this.scene.remove(t.ring),t.model.dispose(),t.ring.geometry.dispose(),t.ring.material.dispose();this.titleModels=[]}updateTitle(t){this.time+=t,this.world.update(t,this.time,this.camera);for(const e of this.titleModels){const n=e.key===this.selected,i=e.baseX+0;e.model.root.position.x=Ne(e.model.root.position.x,i,3,t),e.model.root.position.z=Ne(e.model.root.position.z,n?11.25:11.75,3,t),e.model.animate(t,{state:n?"guard":"idle",speed:0,lookAt:{x:this.camera.position.x,y:1.55,z:this.camera.position.z},rate:7}),e.ring.position.x=e.model.root.position.x,e.ring.position.z=e.model.root.position.z;const s=1+Math.sin(this.time*2.4+(n?0:1.3))*(n?.05:.01);e.ring.scale.setScalar((n?1.12:.9)*s)}this.cameraRig.update(t,{})}startRun(t=this.selected){this.audio.ensure(),this.selected=t,this.removeTitle(),this.clearRun(),this.input.reset(),this.state="playing",this.time=0,this.score=0,this.combo=0,this.comboTimer=0,this.chainTimer=0,this.bestCombo=0,this.furyAnnounced=!1,this.endShown=!1,this.hitstop=0,this.slowmo=0,this.slowmoOn=!1,this.wave=0,this.wavePhase="idle",this.waveQueue=[],this.breakTimer=0;const e=t==="wingchun"?"lin":"kenta",n=Go[e];this.player=this.createEntity(e,"player",0,9.5,Math.PI),this.player.focus=0,this.player.comboIndex=0,this.player.comboTimer=0,this.player.dodgeCooldown=0,this.player.buffered=null,this.player.deathTimer=0,this.player.furyAnnounced=!1,this.scene.add(this.player.model.root),this.cameraRig.mode="game",this.cameraRig.yaw=Math.PI,this.cameraRig.yawOffset=0,this.cameraRig.pitch=.1,this.cameraRig.snap(),this.ui.setFighter(n,t),this.ui.startHUD(this.input.isTouch||this.mobile),this.ui.updateHUD({hp:this.player.hp,maxHp:this.player.maxHp,focus:0,wave:1,enemiesLeft:3,score:0,rank:"—"}),this.ui.showHint(this.input.isTouch?"TAP <b>拳</b> TO STRIKE · HOLD TO CHAIN · <b>踢</b> HEAVY · HOLD <b>格</b> TO GUARD · <b>闪</b> DODGE":"<kbd>J</kbd> STRIKE · HOLD TO CHAIN · <kbd>K</kbd> HEAVY · <kbd>SPACE</kbd> HOLD TO GUARD · <kbd>SHIFT</kbd> DODGE · <kbd>F</kbd> FURY",11e3),this.audio.setPlaying(!0),this.audio.setTension(.3),this.beginWave(1)}clearRun(){for(const t of this.entities)!t||!t.model||(this.disposeEnemyUI(t),this.scene.remove(t.model.root),t.model.dispose());this.entities=[],this.enemies=[],this.player=null,this.target=null,this.chainTimer=0,this.targetRing&&(this.targetRing.visible=!1),this.ui.target(null),this.ui.chain(0,0,""),this.ui.setSlow(!1),this.effects.reset?.()}quitToTitle(){this.input.reset(),this.clearRun(),this.ui.hideModals(),this.state="title",this.buildTitle(),this.audio.setPlaying(!1),this.audio.setTension(.2),this.ui.setSlow(!1)}retry(){this.ui.hideModals(),this.startRun(this.selected)}togglePause(){this.state==="playing"?(this.state="paused",this.ui.showPause({wave:this.wave,waves:Ei.length,score:this.score,bestCombo:this.bestCombo}),this.audio.setPlaying(!1),this.audio.ui(),this.input.reset()):this.state==="paused"&&(this.state="playing",this.ui.hidePause(),this.audio.setPlaying(!0),this.audio.ui(),this.input.reset())}toggleMute(){this.audio.ensure(),this.audio.setMuted(!this.audio.muted),this.ui.setMuted(this.audio.muted)}createEntity(t,e,n,i,s){const a=Go[t],o=new yu(a);o.characterKey=t,o.root.position.set(n,0,i),o.root.rotation.y=s;const l=e==="enemy"?1+Math.max(0,this.wave-1)*.09:1,c={key:t,preset:a,team:e,model:o,pos:o.root.position,vel:new C,yaw:s,prevYaw:s,hp:a.maxHp*l,maxHp:a.maxHp*l,speed:a.speed*(e==="enemy"?1+Math.max(0,this.wave-1)*.035:1),radius:a.scale?.4*a.scale:t==="bruiser"?.44:.37,state:"idle",hitstun:0,invuln:0,blocking:!1,blockTimer:0,blockChance:t==="bruiser"?.28:t==="enforcer"?.32:t==="machete"?.2:.12,attack:null,cooldown:hi(.7,1.5),aiTimer:hi(.1,.4),strafeDir:Math.random()<.5?1:-1,dead:!1,deathTimer:0,fallSign:1,removed:!1,warning:null,hpBar:null,damageScale:e==="enemy"?1+Math.max(0,this.wave-1)*.05:1};return e==="enemy"&&(this.makeEnemyUI(c),this.enemies.push(c)),this.entities.push(c),c}makeEnemyUI(t){const e=new $n({map:sy(),transparent:!0,depthWrite:!1,blending:un}),n=new di(e);n.scale.set(.24,.36,1),n.position.y=2.18,n.visible=!1,t.model.root.add(n),t.warning=n;const i=new fe;i.position.y=2.02;const s=new $n({color:525830,transparent:!0,opacity:.8,depthWrite:!1}),a=new $n({color:13050922,transparent:!0,opacity:.95,depthWrite:!1}),o=new di(s);o.scale.set(.6,.065,1);const l=new di(a);l.scale.set(.56,.032,1),l.position.z=.001,i.add(o),i.add(l),i.visible=!1,t.model.root.add(i),t.hpBar={group:i,bg:o,fill:l}}disposeEnemyUI(t){if(t.warning&&(t.warning.parent?.remove(t.warning),t.warning.material?.dispose(),t.warning=null),t.hpBar){const{group:e,bg:n,fill:i}=t.hpBar;e.parent?.remove(e),n?.material?.dispose(),i?.material?.dispose(),t.hpBar=null}}makeTargetRing(){const t=new Me({color:16726571,transparent:!0,opacity:.7,depthWrite:!1,side:dn}),e=new St(new Ia(.58,.018,4,40),t);e.rotation.x=-Math.PI/2,e.position.y=.02,e.visible=!1,this.scene.add(e),this.targetRing=e}beginWave(t){this.wave=t;const e=Ei[t-1];this.waveQueue=[...e.types],this.wavePhase="fighting",this.spawnTimer=.35,this.maxAttackers=t===1?2:3;const n=`${e.types.length} HOSTILE${e.types.length>1?"S":""}`,i=t===1?"THEY'RE COMING":t===2?"NO BACKUP":"THE BUTCHER";this.ui.banner(`WAVE ${t} / ${Ei.length}`,i,n),this.audio.gong(),this.audio.setTension(.35+t*.18),this.furyAnnounced=!1}spawnEnemy(t){const e=this.player;let n=e.pos.z-hi(9,15);n<-24&&(n=e.pos.z+hi(9,14)),n=je(n,-24,24);let i=hi(-1.9,1.9);Math.abs(i-e.pos.x)<.7&&(i+=i>0?.8:-.8),i=je(i,-2.2,2.2);const s=this.createEntity(t,"enemy",i,n,Math.atan2(e.pos.x-i,e.pos.z-n));s.state="idle",s.cooldown=hi(.8,1.8),s.model.root.position.y=0,this.scene.add(s.model.root),this.effects.dustBurst(s.pos,4,7828586)}updateWaves(t){if(this.wavePhase==="fighting"){const e=this.enemies.filter(n=>!n.dead).length;if(this.waveQueue.length&&e<Ei[this.wave-1].cap&&(this.spawnTimer-=t,this.spawnTimer<=0)){const n=this.waveQueue.shift();this.spawnEnemy(n),this.spawnTimer=hi(.5,.9)}!this.waveQueue.length&&e===0&&this.waveCleared()}else this.wavePhase==="break"&&(this.breakTimer-=t,this.breakTimer<=0&&(this.wave>=Ei.length?this.finishGame():this.beginWave(this.wave+1)))}waveCleared(){this.wavePhase="break";const t=Ei[this.wave-1],e=800*this.wave;this.score+=e;const n=t.heal;n&&(this.player.hp=Math.min(this.player.maxHp,this.player.hp+n)),this.combo=0,this.comboTimer=0,this.ui.updateCombo(0,0),this.ui.banner(`WAVE ${this.wave}`,"CLEARED",n?`+${n} VITALITY · +${e} SCORE`:`+${e} SCORE`),this.audio.gong(),this.audio.setTension(.25),this.effects.dustBurst(this.player.pos,8,9075290),this.wave>=Ei.length?this.breakTimer=3.2:(this.breakTimer=4.4,this.ui.showHint("CATCH YOUR BREATH · NEXT WAVE INCOMING",3800))}finishGame(){this.state="victory",this.wavePhase="done",this.player.state="victory",this.player.attack=null,this.score+=5e3,this.cameraRig.celebration=!0,this.audio.victory(),this.audio.setPlaying(!1),this.audio.setTension(.15),this.ui.banner("SURVIVOR","THE CORRIDOR IS QUIET","NO ONE LEFT STANDING"),this.ui.setSlow(!1),this.endShown=!1,this.endTimer=2.4}loop(){requestAnimationFrame(this.loop);const t=this.clock.getDelta(),e=Math.min(t,.05),n=Math.min(t,.25);if(this.fpsAccum+=n,this.fpsFrames++,this.fpsTimer+=n,this.fpsTimer>.5){const i=this.fpsFrames/this.fpsAccum;this.fps=i,this.debug&&this.ui.fps(i.toFixed(0)),this.adaptQuality(i),this.fpsTimer=0,this.fpsAccum=0,this.fpsFrames=0}if(this.state==="title")this.updateTitle(e),this.audio.update(e,.1);else if(this.state==="paused")this.audio.update(e,.1);else{let i=e;this.hitstop>0?(this.hitstop-=e,i=0):this.slowmo>0&&(this.slowmo-=e,i=e*this.slowmoScale,this.slowmo<=0&&(this.slowmo=0,this.slowmoOn=!1,this.ui.setSlow(!1))),this.time+=e,this.world.update(e,this.time,this.camera),i>0?this.update(i,e):this.updateCamera(e),this.effects.update(i),this.audio.update(e,this.audioIntensity())}if(this.fillLight.position.copy(this.camera.position),this.fillLight.position.y+=.55,this.player){const i=Ti(this.player.yaw);this.rimLight.position.set(this.player.pos.x+i.x*1.25,1.8,this.player.pos.z+i.z*1.25)}else this.rimLight.position.set(0,1.95,11.9);this.renderer.render(this.scene,this.camera)}adaptQuality(t){!this.mobile||this.state==="title"||document.hidden||(t<35?(this.lowFpsTime+=.5,this.highFpsTime=0):t>56?(this.highFpsTime+=.5,this.lowFpsTime=0):(this.lowFpsTime=0,this.highFpsTime=0),this.lowFpsTime>=3&&this.quality>.75?(this.quality=Math.max(.75,this.quality-.125),this.lowFpsTime=0,this.resize()):this.highFpsTime>=6&&this.quality<1&&(this.quality=Math.min(1,this.quality+.125),this.highFpsTime=0,this.resize()))}updateCamera(t){if(!this.player)return;const e=this.player,n=this.input.takeOrbit();(n.dx||n.dy)&&this.cameraRig.orbit(n.dx,n.dy),this.cameraRig.update(t,{playerPos:e.pos,playerVel:e.vel,facingYaw:e.yaw,targetPos:this.target&&!this.target.dead?this.target.pos:null,special:e.state==="special",celebration:this.state==="victory"})}audioIntensity(){if(!this.player)return .2;const t=this.player.hp/this.player.maxHp,e=this.enemies.filter(n=>!n.dead).length;return je(.25+e*.08+(1-t)*.3+this.wave*.08,.1,1)}update(t,e){const n=this.player;if(!n)return;this.comboTimer>0&&(this.comboTimer-=t,this.comboTimer<=0&&(this.combo=0,this.ui.updateCombo(0,0))),this.slowmoOn&&this.slowmo<=0&&(this.slowmoOn=!1,this.ui.setSlow(!1)),this.chainTimer>0&&(this.chainTimer-=t,this.chainTimer<=0&&this.ui.chain(0,0,"")),this.audio.setTension(je(1-n.hp/n.maxHp,.15,.95)),this.state==="playing"?this.updatePlayer(t):this.state==="gameover"?this.updateDeathCamera(t):this.state==="victory"&&this.updateVictory(t),this.updateEnemies(t),this.separate(),this.state==="playing"&&this.updateWaves(t),this.updateTarget(t),this.updateCamera(e);const i=this.rank();if(this.hudTimer-=e,this.hudTimer<=0){this.hudTimer=.08;const s=this.enemies.filter(a=>!a.dead).length;this.ui.updateHUD({hp:n.hp,maxHp:n.maxHp,focus:n.focus||0,wave:Math.max(1,this.wave),enemiesLeft:s+this.waveQueue.length,score:this.score,rank:i})}this.ui.updateCombo(this.combo,this.comboTimer,2.4),this.combo>=2&&(this.ui.el.comboNum.textContent=this.combo),this.state==="victory"&&this.endTimer>0&&(this.endTimer-=e,this.endTimer<=0&&!this.endShown&&(this.endShown=!0,this.ui.showVictory({score:this.score,bestCombo:this.bestCombo,rank:this.rank(!0)}))),this.state==="gameover"&&!this.endShown&&(this.endTimer-=e,this.endTimer<=0&&(this.endShown=!0,this.ui.showGameOver({wave:this.wave,waves:Ei.length,score:this.score,bestCombo:this.bestCombo})))}rank(t=!1){const e=t?this.bestCombo:this.combo;for(const[n,i]of iy)if(e>=n)return i;return"—"}updatePlayer(t){const e=this.player,n=this.input;if(e.dead){this.updatePlayerDeath(t);return}e.hitstun=Math.max(0,e.hitstun-t),e.invuln=Math.max(0,e.invuln-t),e.dodgeCooldown=Math.max(0,e.dodgeCooldown-t),e.comboTimer=Math.max(0,e.comboTimer-t);const i=n.consume("light"),s=n.consume("heavy"),a=n.consume("dodge"),o=n.consume("focus"),l=n.getMove(),c=this.cameraRig.yaw,h=Math.sin(c),u=Math.cos(c);let d=h*l.y+-u*l.x,f=u*l.y+h*l.x;const p=Math.hypot(d,f);p>1&&(d/=p,f/=p);const _=p>.08;if(e.moving=_,e.state==="attack"){if(e.attack&&!e.attack.buffered&&(s&&e.attack.t>e.attack.def.dur*.5?e.attack.buffered="heavy":(i||n.isHeld("light"))&&(e.attack.buffered="light")),a&&e.attack&&e.attack.t>e.attack.def.dur*.65){e.attack=null,e.state="idle",this.startDodge(d,f,_),this.animatePlayer(t,0);return}this.updatePlayerAttack(t),this.animatePlayer(t,0);return}if(e.state==="special"){this.updateSpecial(t),this.animateSpecial(t);return}if(e.hitstun>0){e.state="hit",e.vel.x=Ne(e.vel.x,0,6,t),e.vel.z=Ne(e.vel.z,0,6,t),e.pos.x+=e.vel.x*t,e.pos.z+=e.vel.z*t,this.clampPos(e),this.animatePlayer(t,0);return}if(e.state==="dodge"){e.dodgeTimer-=t,e.pos.x+=e.vel.x*t,e.pos.z+=e.vel.z*t,e.vel.x=Ne(e.vel.x,0,4.5,t),e.vel.z=Ne(e.vel.z,0,4.5,t),this.clampPos(e),e.dodgeTimer<=0&&(e.state="idle"),this.animatePlayer(t,0);return}if(o&&e.focus>=100){this.startSpecial(),this.animatePlayer(t,0);return}if(a&&e.dodgeCooldown<=0){this.startDodge(d,f,_),this.animatePlayer(t,0);return}if(s){this.startPlayerAttack("heavy"),this.animatePlayer(t,0);return}if(i){this.startPlayerAttack("light"),this.animatePlayer(t,0);return}e.blocking=n.blocking,e.blocking?(e.blockTimer+=t,e.state="block"):(e.blockTimer=0,e.state="idle");const g=e.speed*(e.blocking?.42:1);let m=_?d*g:0,M=_?f*g:0;if(e.vel.x=Ne(e.vel.x,m,12,t),e.vel.z=Ne(e.vel.z,M,12,t),e.pos.x+=e.vel.x*t,e.pos.z+=e.vel.z*t,this.clampPos(e),_&&!e.blocking){const y=Math.atan2(d,f);e.yaw=pa(e.yaw,y,12,t)}else if(this.target&&!this.target.dead){const y=Math.atan2(this.target.pos.x-e.pos.x,this.target.pos.z-e.pos.z);e.yaw=pa(e.yaw,y,e.blocking?10:5,t)}e.model.root.rotation.y=e.yaw;const S=Math.hypot(e.vel.x,e.vel.z);S>.6&&(this.stepTimer-=t,this.stepTimer<=0&&(this.stepTimer=.31,this.audio.step())),e.focus>=100&&!this.furyAnnounced&&(this.furyAnnounced=!0,this.ui.toast("FURY READY",this.input.isTouch?"TAP 怒":"PRESS F"),this.audio.parry()),e.focus<100&&(this.furyAnnounced=!1),this.animatePlayer(t,S/Math.max(.1,e.speed))}animatePlayer(t,e){const n=this.player;let i="guard";n.state==="block"?i="block":n.state==="dodge"?i="dodge":n.hitstun>0?i="hit":n.state==="victory"&&(i="victory");const s=n.attack,a=Ti(n.yaw),o=n.vel.x*a.x+n.vel.z*a.z,l=n.vel.x*a.z-n.vel.z*a.x,c=zl(n.prevYaw??n.yaw,n.yaw);n.prevYaw=n.yaw;const h=je(c/Math.max(t,.016)*.09,-.7,.7);this.player.model.animate(t,{state:s?"attack":i,speed:e,attackPose:s?s.def.pose:null,attackT:s?je(s.t/s.def.dur,0,1):0,hit:n.hitstun>0?je(n.hitstun/.35,0,1):0,lookAt:this.target&&!this.target.dead?{x:this.target.pos.x,y:this.target.pos.y+1.45,z:this.target.pos.z}:null,rate:12,turn:h,lean:je(-l*.045,-.16,.16),leanX:je(o*.028,-.1,.14)}),n.model.root.rotation.y=n.yaw,n.model.root.position.copy(n.pos)}startDodge(t,e,n){const i=this.player;if(i.dodgeCooldown>0)return;let s,a;n?(s=t,a=e):(s=-Math.sin(i.yaw),a=-Math.cos(i.yaw));const o=Math.hypot(s,a)||1;s/=o,a/=o,i.state="dodge",i.dodgeTimer=.34,i.dodgeCooldown=.62,i.invuln=Math.max(i.invuln,.3),i.vel.set(s*7.6,0,a*7.6),i.attack=null,this.effects.dustBurst(i.pos,5,9208950),this.audio.whoosh(!1),this.cameraRig.addShake(.12),this.cameraRig.addFov(2.2),this.ui.speedlines(!1)}startPlayerAttack(t){const e=this.player;if(e.state==="attack"||e.state==="special"||e.dead)return;const n=ny[this.selected];let i;if(t==="heavy"?(i=n.heavy,e.comboIndex=0):(e.comboTimer>0?e.comboIndex=(e.comboIndex+1)%n.light.length:e.comboIndex=0,i=n.light[e.comboIndex]),e.comboTimer=0,e.state="attack",e.blocking=!1,e.attack={def:i,t:0,resolved:!1,buffered:null,trailT:0},e.hitstun=0,t==="light"){const o=n.light.length;this.chainTimer=i.dur+.9,this.ui.chain(e.comboIndex+1,o,i.finisher?"FINISHER":i.name)}else this.chainTimer=0,this.ui.chain(0,0,"");const s=this.findTarget(4.8);s&&(e.yaw=Math.atan2(s.pos.x-e.pos.x,s.pos.z-e.pos.z),e.model.root.rotation.y=e.yaw);const a=Ti(e.yaw);e.vel.x+=a.x*i.lunge,e.vel.z+=a.z*i.lunge,this.audio.whoosh(!!i.heavy),this.cameraRig.addFov(i.heavy?3.4:1.2),this.cameraRig.addShake(i.heavy?.14:.05),i.heavy&&this.ui.speedlines(!1);for(const o of this.enemies){if(o.dead||o.state==="attack"||o.hitstun>0)continue;Math.hypot(o.pos.x-e.pos.x,o.pos.z-e.pos.z)<3.2&&Math.random()<o.blockChance&&(o.state="block",o.blocking=!0,o.blockTimer=.7)}}updatePlayerAttack(t){const e=this.player,n=e.attack;if(!n){e.state="idle";return}const i=n.def;if(n.t+=t,e.pos.x+=e.vel.x*t,e.pos.z+=e.vel.z*t,e.vel.x=Ne(e.vel.x,0,7,t),e.vel.z=Ne(e.vel.z,0,7,t),this.clampPos(e),!n.resolved&&n.t>=i.active&&(n.resolved=!0,this.resolvePlayerAttack(i)),n.t>i.active-.08&&n.t<i.active+.14&&(n.trailT-=t,n.trailT<=0)){n.trailT=.035;const a=(i.pose==="lowKick"||i.pose==="mawashi"?e.model.ankleR:e.model.handR).getWorldPosition(new C);this.effects.trail(a,{scaleX:i.heavy?1.8:1.1,scaleY:i.heavy?.8:.42,rotation:Math.random()*Math.PI,color:this.selected==="karate"?16765600:16769208})}if(n.t>=i.dur){const s=n.buffered;e.attack=null,e.state="idle",e.comboTimer=.9,s&&this.startPlayerAttack(s)}}resolvePlayerAttack(t){const e=this.player,n=Ti(e.yaw);for(const i of this.enemies){if(i.dead||i.removed||i.invuln>0)continue;const s=i.pos.x-e.pos.x,a=i.pos.z-e.pos.z,o=Math.hypot(s,a);if(o>t.range+i.radius)continue;const l=(s*n.x+a*n.z)/Math.max(.001,o);l<Math.cos(t.arc)||this.hitEnemy(i,t,l)}}hitEnemy(t,e,n){const i=this.player,s=t.pos.x-i.pos.x,a=t.pos.z-i.pos.z,o=Math.max(.001,Math.hypot(s,a)),l=s/o,c=a/o,h=t.model.chest.getWorldPosition(new C);h.y+=.08,h.x+=l*.1,h.z+=c*.1;const u=Math.cos(t.yaw-Math.atan2(-s,-a))>.25;if(t.state==="block"&&u){const _=e.dmg*.22;t.hp-=_,this.effects.impact(h,.5,{color:11196671}),this.audio.block(),this.cameraRig.addShake(.12),this.cameraRig.addFov(.8),this.ui.flash(.45),this.score+=20,t.vel.x+=l*.8,t.vel.z+=c*.8,t.hp<=0&&this.killEnemy(t,l,c);return}const d=!!e.heavy,f=!!e.finisher,p=e.dmg*(this.selected==="karate"?1.08:1)*(f?1.3:1);t.hp-=p,t.hitstun=d?.6:f?.4:.28,t.state="idle",t.attack=null,t.blocking=!1,t.cooldown=Math.max(t.cooldown,.45),t.vel.x+=l*e.knock*(f?1.4:1),t.vel.z+=c*e.knock*(f?1.4:1),t.model.setFlash(1),this.effects.impact(h,e.fx*(f?1.35:1),{blood:!0,color:d?16756848:16766888}),(d||f||e.pose==="palm"||e.pose==="shuto")&&this.effects.slash(h,{scale:(f?2.1:1.7)+e.fx*.4,color:16765088}),this.audio.flesh(),this.audio.punch(e.fx),this.hitstop=Math.max(this.hitstop,d?.085:f?.07:.045),this.cameraRig.addShake(d?.42:f?.3:.16),this.cameraRig.addFov(d?4.5:f?3.2:1.6),this.ui.flash(d?1.3:f?1.1:.7),d&&(this.ui.speedlines(!1),this.ui.slash()),f&&(this.score+=80,this.ui.speedlines(!1)),this.cameraRig.addRoll(d?.01:f?.008:.004),this.registerHit(p,d),t.hp<=0&&this.killEnemy(t,l,c)}registerHit(t,e){this.combo++,this.comboTimer=2.4,this.bestCombo=Math.max(this.bestCombo,this.combo),this.score+=Math.round((45+t*7)*(1+Math.min(this.combo,20)*.08));const n=this.player;n.focus=Math.min(100,n.focus+(e?11:7)),this.ui.popCombo(),this.ui.updateCombo(this.combo,this.comboTimer),this.combo===5&&this.ui.toast("BRUTAL","KEEP THE PRESSURE"),this.combo===12&&this.ui.toast("RELENTLESS","DO NOT STOP"),this.combo===20&&this.ui.toast("UNTOUCHABLE","THEY CANNOT TOUCH YOU"),this.combo===30&&this.ui.toast("LEGEND","ONE-MAN WAVE")}startSpecial(){const t=this.player;t.state==="special"||t.focus<100||(t.state="special",t.focus=0,t.specialTimer=0,t.specialHits=0,t.attack=null,t.invuln=2.2,t.blocking=!1,this.furyAnnounced=!1,this.slowmo=1.7,this.slowmoScale=.42,this.slowmoOn=!0,this.ui.setSlow(!0),this.ui.toast("FURY","NO MERCY"),this.ui.speedlines(!0),this.ui.flash(1.6),this.cameraRig.addShake(.35),this.cameraRig.addFov(5),this.audio.parry(),this.audio.gong())}updateSpecial(t){const e=this.player;e.specialTimer+=t;const n=e.specialTimer,i=this.findTarget(9);if(i){const a=i.pos.x-e.pos.x,o=i.pos.z-e.pos.z,l=Math.hypot(a,o);e.yaw=pa(e.yaw,Math.atan2(a,o),14,t),l>1.25&&(e.pos.x+=a/l*9*t,e.pos.z+=o/l*9*t)}this.clampPos(e);const s=[.22,.42,.62,.82,1.02,1.22,1.42];for(;e.specialHits<s.length&&n>=s[e.specialHits];)this.specialHit(e.specialHits),e.specialHits++;n>1.9&&(e.state="idle",e.invuln=.4,e.comboTimer=.6,this.slowmo=Math.min(this.slowmo,.25),this.ui.setSlow(!1))}specialHit(t){const e=this.player,n=["chainR","chainL","chainR","palm","chainL","chainR","palm"];e.specialPose=n[t%n.length],e.specialPoseT=0;const i=this.enemies.filter(s=>!s.dead&&Math.hypot(s.pos.x-e.pos.x,s.pos.z-e.pos.z)<2.8);if(!i.length){const s=this.findTarget(6);s&&i.push(s)}for(const s of i){const a=s.model.chest.getWorldPosition(new C);s.hp-=9,s.hitstun=.35,s.state="idle",s.attack=null,s.model.setFlash(1.2),s.vel.x+=(s.pos.x-e.pos.x)*1.5,s.vel.z+=(s.pos.z-e.pos.z)*1.5,this.effects.impact(a,.9,{blood:!0,color:16769200}),this.audio.flesh(),this.audio.punch(1.2),this.hitstop=Math.max(this.hitstop,.055),this.cameraRig.addShake(.3),this.cameraRig.addFov(2.5),this.ui.flash(.9),this.registerHit(9,!1),s.hp<=0&&this.killEnemy(s,0,0)}}animateSpecial(t){const e=this.player,n=e.specialTimer,i=[.22,.42,.62,.82,1.02,1.22,1.42];let s=e.specialPose||"chainR",a=0;for(let o=0;o<i.length;o++)if(n>=i[o]&&n<i[o]+.19){s=["chainR","chainL","chainR","palm","chainL","chainR","palm"][o],a=(n-i[o])/.19;break}e.model.animate(t,{state:"attack",speed:0,attackPose:s,attackT:a,lookAt:this.target?{x:this.target.pos.x,y:1.45,z:this.target.pos.z}:null,rate:20}),e.model.root.rotation.y=e.yaw,e.model.root.position.copy(e.pos)}updatePlayerDeath(t){const e=this.player;e.deathTimer+=t;const n=e.deathTimer;n<1.4?(e.model.root.rotation.x=Ne(e.model.root.rotation.x,-1.35*e.fallSign,4.5,t),e.model.root.position.y=Ne(e.model.root.position.y,.08,4,t)):e.model.root.position.y=Ne(e.model.root.position.y,0,2,t),e.model.animate(t,{state:"hit",hit:1,speed:0,rate:5}),n>.5&&!e.pooled&&(e.pooled=!0,this.effects.bloodPool(e.pos,1.3)),n>1.8&&this.state==="playing"&&(this.state="gameover",this.endTimer=1.5,this.endShown=!1,this.audio.setPlaying(!1),this.audio.defeat(),this.ui.setSlow(!1),this.ui.toast("YOU FELL","THE CORRIDOR KEEPS ITS DEAD"))}updateDeathCamera(t){const e=this.player;e.deathTimer+=t,e.model.root.rotation.x=Ne(e.model.root.rotation.x,-1.4*e.fallSign,3,t),e.model.root.position.y=Ne(e.model.root.position.y,.02,2,t),e.model.animate(t,{state:"hit",hit:1,speed:0,rate:4})}updateVictory(t){const e=this.player;e.model.animate(t,{state:"victory",speed:0,rate:4}),e.model.root.position.copy(e.pos)}diePlayer(){const t=this.player;t.dead||(t.dead=!0,t.state="dead",t.attack=null,t.hitstun=0,t.deathTimer=0,t.pooled=!1,t.fallSign=Math.random()<.5?1:-1,t.yaw=t.yaw+Math.PI*.15,t.model.root.rotation.y=t.yaw,this.combo=0,this.comboTimer=0,this.ui.updateCombo(0,0),this.slowmo=1.1,this.slowmoScale=.35,this.slowmoOn=!0,this.ui.setSlow(!0),this.ui.damage(),this.cameraRig.addShake(.7),this.cameraRig.addFov(5),this.audio.death(),this.effects.bloodPool(t.pos,1.5))}updateEnemies(t){const e=this.player;if(e){for(const n of this.enemies)if(!n.removed){if(n.dead){this.updateEnemyDeath(n,t);continue}if(n.hitstun=Math.max(0,n.hitstun-t),n.invuln=Math.max(0,n.invuln-t),n.cooldown=Math.max(0,n.cooldown-t),n.state==="block"&&(n.blockTimer-=t,n.blockTimer<=0&&(n.state="idle",n.blocking=!1)),n.state==="attack"?this.updateEnemyAttack(n,t):n.hitstun>0?(n.vel.x=Ne(n.vel.x,0,5,t),n.vel.z=Ne(n.vel.z,0,5,t),n.pos.x+=n.vel.x*t,n.pos.z+=n.vel.z*t,this.clampPos(n)):this.enemyThink(n,t),!n.dead&&this.state==="playing"&&n.state!=="attack"){const i=Math.atan2(e.pos.x-n.pos.x,e.pos.z-n.pos.z);n.yaw=pa(n.yaw,i,6,t)}n.model.root.rotation.y=n.yaw,this.animateEnemy(n,t),this.updateEnemyUI(n)}this.enemies=this.enemies.filter(n=>!n.removed)}}enemyThink(t,e){const n=this.player,i=n.pos.x-t.pos.x,s=n.pos.z-t.pos.z,a=Math.hypot(i,s),o=i/Math.max(.001,a),l=s/Math.max(.001,a),c=Su[t.key]||Su.thug;if(t.aiTimer-=e,t.aiTimer<=0){t.aiTimer=hi(.22,.5);const p=this.enemies.filter(_=>!_.dead&&_.state==="attack").length;if(a<c.range*.92&&t.cooldown<=0&&p<this.maxAttackers&&Math.random()<.82){this.startEnemyAttack(t,c);return}if(Math.random()<.12&&(t.strafeDir*=-1),this.state!=="playing")return}if(t.state==="block"){t.vel.x=Ne(t.vel.x,0,8,e),t.vel.z=Ne(t.vel.z,0,8,e),t.pos.x+=t.vel.x*e,t.pos.z+=t.vel.z*e,this.clampPos(t);return}let h=0,u=0;if(a>2.15)h=o,u=l;else if(a<1.05)h=-o*.8,u=-l*.8;else{const p=t.strafeDir;h=-l*p*.5+o*.08,u=o*p*.5+l*.08}this.state!=="playing"&&(h*=.2,u*=.2);const d=t.speed*(a>6?1.25:a>3?1.05:.72),f=Math.hypot(h,u)||1;t.vel.x=Ne(t.vel.x,h/f*d,6,e),t.vel.z=Ne(t.vel.z,u/f*d,6,e),t.pos.x+=t.vel.x*e,t.pos.z+=t.vel.z*e,this.clampPos(t)}startEnemyAttack(t,e){t.state="attack",t.attack={def:e,t:0,resolved:!1},t.cooldown=e.dur+hi(.9,1.8),t.blocking=!1;const n=this.player;t.yaw=Math.atan2(n.pos.x-t.pos.x,n.pos.z-t.pos.z);const i=Ti(t.yaw);t.vel.x+=i.x*e.lunge,t.vel.z+=i.z*e.lunge,this.audio.whoosh(!!e.weapon),e.weapon&&t.model.setWeaponGlow(1.3)}updateEnemyAttack(t,e){const n=t.attack,i=n.def;n.t+=e,t.pos.x+=t.vel.x*e,t.pos.z+=t.vel.z*e,t.vel.x=Ne(t.vel.x,0,6,e),t.vel.z=Ne(t.vel.z,0,6,e),this.clampPos(t),i.weapon&&n.t<i.active&&t.model.setWeaponGlow(.7),!n.resolved&&n.t>=i.active&&(n.resolved=!0,this.resolveEnemyAttack(t,i)),n.t>=i.dur&&(t.state="idle",t.attack=null,t.cooldown=Math.max(t.cooldown,.4))}resolveEnemyAttack(t,e){const n=this.player;if(n.dead)return;const i=n.pos.x-t.pos.x,s=n.pos.z-t.pos.z,a=Math.hypot(i,s);if(a>e.range+.3)return;const o=Ti(t.yaw);if(!((i*o.x+s*o.z)/Math.max(.001,a)<Math.cos(e.arc))){if(n.invuln>0){this.ui.toast("MISS","");return}if(e.weapon){const c=n.model.chest.getWorldPosition(new C);this.effects.slash(c,{scale:2.2,color:16756880}),this.ui.slash(),this.audio.slash()}this.damagePlayer(e.dmg*t.damageScale,t,e)}}damagePlayer(t,e,n){const i=this.player;if(i.dead||i.invuln>0)return;const s=e.pos.x-i.pos.x,a=e.pos.z-i.pos.z,o=Math.max(.001,Math.hypot(s,a)),l=Math.sin(i.yaw)*(s/o)+Math.cos(i.yaw)*(a/o),c=i.blocking&&l>.15;if(c&&i.blockTimer<.27){i.blockTimer=.27,e.hitstun=1.2,e.state="idle",e.attack=null,e.vel.x-=s/o*1.6,e.vel.z-=a/o*1.6,e.model.setFlash(.9),i.focus=Math.min(100,i.focus+22),this.score+=220,this.combo++,this.comboTimer=2.4,this.bestCombo=Math.max(this.bestCombo,this.combo);const u=i.model.chest.getWorldPosition(new C);this.effects.impact(u,1.1,{color:16770992}),this.effects.slash(u,{scale:2,color:16773312}),this.audio.parry(),this.hitstop=.08,this.slowmo=.55,this.slowmoScale=.28,this.slowmoOn=!0,this.ui.setSlow(!0),this.ui.flash(1.6),this.ui.speedlines(!0),this.ui.toast("PARRY","COUNTER"),this.cameraRig.addShake(.35),this.cameraRig.addFov(4.5);return}if(c){const u=t*.16;i.hp-=u,i.blockTimer=0;const d=i.model.chest.getWorldPosition(new C);this.effects.impact(d,.5,{color:10275040}),this.audio.block(),this.cameraRig.addShake(.18),this.ui.flash(.35),this.ui.damage(),i.hp<=0&&this.diePlayer();return}i.hp-=t,i.hitstun=.38,i.state="hit",i.attack=null,i.blocking=!1,i.vel.x+=s/o*2.4,i.vel.z+=a/o*2.4;const h=i.model.chest.getWorldPosition(new C);this.effects.impact(h,1,{blood:!0,color:16747120}),this.audio.hurt(),this.audio.punch(1.1),this.hitstop=.055,this.cameraRig.addShake(.55),this.cameraRig.addFov(4),this.ui.damage(),this.ui.flash(.7),this.ui.speedlines(!0),this.combo=0,this.comboTimer=0,this.ui.updateCombo(0,0),i.hp<=0&&this.diePlayer()}animateEnemy(t,e){let n="idle";t.state==="block"?n="block":t.hitstun>0?n="hit":t.state==="attack"&&(n="attack");const i=Ti(t.yaw),s=t.vel.x*i.x+t.vel.z*i.z,a=t.vel.x*i.z-t.vel.z*i.x,o=zl(t.prevYaw??t.yaw,t.yaw);t.prevYaw=t.yaw;const l=je(o/Math.max(e,.016)*.08,-.6,.6);t.model.animate(e,{state:n,speed:t.state==="attack"?0:Math.min(1,Math.hypot(t.vel.x,t.vel.z)/Math.max(1,t.speed)),attackPose:t.attack?t.attack.def.pose:null,attackT:t.attack?je(t.attack.t/t.attack.def.dur,0,1):0,hit:t.hitstun>0?je(t.hitstun/.4,0,1):0,lookAt:this.player&&!this.player.dead?{x:this.player.pos.x,y:this.player.pos.y+1.4,z:this.player.pos.z}:null,rate:t.state==="attack"?18:9,turn:l,lean:je(-a*.04,-.14,.14),leanX:je(s*.025,-.08,.12)}),t.model.root.rotation.y=t.yaw,t.model.root.position.copy(t.pos)}updateEnemyUI(t){if(t.hpBar){const e=je(t.hp/t.maxHp,0,1);t.hpBar.group.visible=e<.999&&!t.dead,t.hpBar.fill.scale.x=Math.max(.001,.56*e),t.hpBar.fill.position.x=-.28+.28*e,t.hpBar.group.position.y=2.02}if(t.warning){const e=t.state==="attack"&&t.attack&&t.attack.t<t.attack.def.active&&!t.dead;if(t.warning.visible=e,e){const n=1+Math.sin(this.time*18)*.16;t.warning.scale.set(.24*n,.36*n,1),t.warning.material.opacity=.6+Math.sin(this.time*18)*.35}}}updateEnemyDeath(t,e){t.deathTimer+=e;const n=t.deathTimer;n<1.1&&(t.model.root.rotation.x=Ne(t.model.root.rotation.x,-1.42*t.fallSign,5,e)),n>1.8&&(t.model.root.position.y-=e*.35,n>3.4&&(t.removed=!0,this.disposeEnemyUI(t),this.scene.remove(t.model.root),t.model.dispose())),n<.3&&t.model.animate(e,{state:"hit",hit:1,speed:0,rate:5})}killEnemy(t,e,n){if(t.dead)return;t.dead=!0,t.hp=0,t.state="dead",t.attack=null,t.deathTimer=0,t.fallSign=Math.random()<.5?1:-1,t.vel.x=e*1.6,t.vel.z=n*1.6,t.warning&&(t.warning.visible=!1),t.hpBar&&(t.hpBar.group.visible=!1);const i=t.model.chest.getWorldPosition(new C);this.effects.impact(i,1.4,{blood:!0,color:16756864}),this.effects.bloodPool(t.pos,.9+Math.random()*.6),this.audio.death(),this.score+=700;const s=this.player;s.focus=Math.min(100,s.focus+10),this.cameraRig.addShake(.25),this.ui.flash(.5),Math.abs(e)+Math.abs(n)>.01&&(t.fallSign=e*Math.sin(t.yaw)+n*Math.cos(t.yaw)>0?-1:1)}findTarget(t=10){const e=this.player;if(!e)return null;let n=null,i=1e9;const s=Ti(e.yaw);for(const a of this.enemies){if(a.dead||a.removed)continue;const o=a.pos.x-e.pos.x,l=a.pos.z-e.pos.z,c=Math.hypot(o,l);if(c>t)continue;const h=(o*s.x+l*s.z)/Math.max(.001,c);if(h<-.35&&c>2.2)continue;const u=c-h*2.2;u<i&&(i=u,n=a)}return n}updateTarget(t){this.target=this.findTarget(11);const e=this.targetRing;if(this.target&&!this.target.dead&&this.state!=="title"){e.visible=!0,e.position.x=this.target.pos.x,e.position.z=this.target.pos.z,e.position.y=.02;const n=1+Math.sin(this.time*5)*.07;e.scale.setScalar(n),e.material.opacity=.55+Math.sin(this.time*5)*.18}else e.visible=!1;this.targetTimer-=t,this.targetTimer<=0&&(this.targetTimer=.25,this.ui.target(this.target&&!this.target.dead&&Math.hypot(this.target.pos.x-this.player.pos.x,this.target.pos.z-this.player.pos.z)<7?this.target.preset.name:null))}separate(){const t=this.player;if(!t)return;const e=[t,...this.enemies.filter(n=>!n.dead&&!n.removed)];for(let n=0;n<e.length;n++)for(let i=n+1;i<e.length;i++){const s=e[n],a=e[i];let o=a.pos.x-s.pos.x,l=a.pos.z-s.pos.z,c=Math.hypot(o,l);const h=s.radius+a.radius;if(c<h&&c>1e-4){const u=h-c;o/=c,l/=c,s===t?(s.pos.x-=o*u*.25,s.pos.z-=l*u*.25,a.pos.x+=o*u*.75,a.pos.z+=l*u*.75):(s.pos.x-=o*u*.5,s.pos.z-=l*u*.5,a.pos.x+=o*u*.5,a.pos.z+=l*u*.5)}}for(const n of e)this.clampPos(n)}clampPos(t){t.pos.x=je(t.pos.x,-2.5,2.5),t.pos.z=je(t.pos.z,-23.7,23.7)}}const Xt=r=>document.getElementById(r);class ay{constructor(){this.el={title:Xt("title"),hud:Xt("hud"),touch:Xt("touch"),pause:Xt("pause"),gameover:Xt("gameover"),victory:Xt("victory"),loading:Xt("loading"),hudName:Xt("hudName"),hudStyle:Xt("hudStyle"),hudInitial:Xt("hudInitial"),hpFill:Xt("hpFill"),hpGhost:Xt("hpGhost"),hpText:Xt("hpText"),hpBar:document.querySelector(".bar.hp"),focusFill:Xt("focusFill"),focusBar:document.querySelector(".bar.focus"),waveNow:Xt("waveNow"),enemyLeft:Xt("enemyLeft"),score:Xt("score"),styleRank:Xt("styleRank"),comboWrap:Xt("comboWrap"),comboNum:Xt("comboNum"),comboFill:Xt("comboFill"),chainWrap:Xt("chainWrap"),chainLabel:Xt("chainLabel"),chainPips:[...document.querySelectorAll("#chainWrap .chain-track i")],waveBanner:Xt("waveBanner"),wbSmall:Xt("wbSmall"),wbBig:Xt("wbBig"),wbSub:Xt("wbSub"),hint:Xt("hint"),targetTag:Xt("targetTag"),pauseBtn:Xt("pauseBtn"),muteBtn:Xt("muteBtn"),flash:Xt("flash"),speedlines:Xt("speedlines"),slashfx:Xt("slashfx"),dmgvig:Xt("dmgvig"),pauseWave:Xt("pauseWave"),pauseScore:Xt("pauseScore"),pauseCombo:Xt("pauseCombo"),deadWave:Xt("deadWave"),deadScore:Xt("deadScore"),deadCombo:Xt("deadCombo"),winScore:Xt("winScore"),winCombo:Xt("winCombo"),winRank:Xt("winRank"),furyBtn:document.querySelector(".act-fury"),fps:Xt("fps")},this.cards=[...document.querySelectorAll(".char-card")],this.hintTimer=0,this.comboPopTimer=0;const t=document.createElement("div");t.id="toast",t.className="toast",document.body.appendChild(t),this.toastEl=t;const e=document.createElement("div");e.className="slowmo",document.body.appendChild(e),this.slowEl=e}selectCard(t){for(const e of this.cards)e.classList.toggle("selected",e.dataset.char===t)}setFighter(t,e){this.el.hudName.textContent=t.name,this.el.hudStyle.textContent=t.style,this.el.hudInitial.textContent=t.name[0]}showTitle(){this.el.title.classList.remove("hidden"),this.el.hud.classList.add("hidden"),this.el.touch.classList.add("hidden"),this.el.pause.classList.add("hidden"),this.el.gameover.classList.add("hidden"),this.el.victory.classList.add("hidden"),this.el.waveBanner.classList.remove("show"),this.setSlow(!1)}startHUD(t){this.el.title.classList.add("hidden"),this.el.hud.classList.remove("hidden"),t?this.el.touch.classList.remove("hidden"):this.el.touch.classList.add("hidden"),this.el.pause.classList.add("hidden"),this.el.gameover.classList.add("hidden"),this.el.victory.classList.add("hidden"),this.el.comboWrap.classList.remove("show"),this.hideChain(),this.el.targetTag.classList.remove("show"),this.el.hint.style.opacity="1"}updateHUD(t){const e=Math.max(0,Math.min(1,t.hp/t.maxHp));this.el.hpFill.style.width=`${e*100}%`,this.el.hpGhost.style.width=`${e*100}%`,this.el.hpText.textContent=Math.max(0,Math.ceil(t.hp)),this.el.hpBar.classList.toggle("low",e<.3);const n=Math.max(0,Math.min(1,t.focus/100));this.el.focusFill.style.width=`${n*100}%`;const i=n>=1;this.el.focusBar.classList.toggle("full",i),this.el.furyBtn.classList.toggle("ready",i),this.el.waveNow.textContent=t.wave,this.el.enemyLeft.textContent=t.enemiesLeft,this.el.score.textContent=t.score.toLocaleString("en-US"),this.el.styleRank.textContent=t.rank||"—"}updateCombo(t,e,n=2.4){t>=2?(this.el.comboWrap.classList.add("show"),this.el.comboNum.textContent=t,this.el.comboFill.style.width=`${Math.max(0,Math.min(1,e/n))*100}%`,this.comboPopTimer-=1):this.el.comboWrap.classList.remove("show")}popCombo(){const t=this.el.comboNum;t.style.animation="none",t.offsetWidth,t.style.animation="comboPop .22s ease-out"}chain(t,e,n){const i=this.el.chainWrap;if(i){if(!t){i.classList.remove("show","finisher");return}i.classList.add("show"),i.classList.toggle("finisher",n==="FINISHER"),this.el.chainPips.forEach((s,a)=>{s.classList.toggle("on",a<t),s.style.display=a<e?"":"none"}),this.el.chainLabel.textContent=n||"CHAIN"}}hideChain(){this.el.chainWrap?.classList.remove("show","finisher")}banner(t,e,n){this.el.wbSmall.textContent=t,this.el.wbBig.textContent=e,this.el.wbSub.textContent=n;const i=this.el.waveBanner;i.classList.remove("show"),i.offsetWidth,i.classList.add("show")}showHint(t,e=1e4){this.el.hint.innerHTML=t,this.el.hint.style.opacity="1",clearTimeout(this._hintT),e>0&&(this._hintT=setTimeout(()=>{this.el.hint.style.opacity="0"},e))}hideHint(){this.el.hint.style.opacity="0"}target(t){t?(this.el.targetTag.querySelector("span").textContent=`TARGET · ${t}`,this.el.targetTag.classList.add("show")):this.el.targetTag.classList.remove("show")}flash(t=1){const e=this.el.flash;e.style.background=t>1.4?"radial-gradient(circle at 50% 45%, rgba(255,240,220,.95), rgba(255,70,40,.35) 45%, transparent 75%)":"radial-gradient(circle at 50% 45%, rgba(255,255,255,.9), rgba(255,220,180,.18) 45%, transparent 75%)",e.classList.remove("go"),e.offsetWidth,e.classList.add("go")}speedlines(t=!1){const e=this.el.speedlines;e.classList.toggle("red",t),e.classList.remove("go"),e.offsetWidth,e.classList.add("go")}slash(){const t=this.el.slashfx;t.classList.remove("go"),t.offsetWidth,t.classList.add("go")}damage(){const t=this.el.dmgvig;t.classList.add("hit"),clearTimeout(this._dmgT),this._dmgT=setTimeout(()=>t.classList.remove("hit"),130)}setSlow(t){this.slowEl.classList.toggle("on",t)}toast(t,e=""){const n=this.toastEl;n.innerHTML=`<b>${t}</b>${e?`<span>${e}</span>`:""}`,n.classList.remove("go"),n.offsetWidth,n.classList.add("go")}showPause(t){this.el.pauseWave.textContent=`${t.wave} / ${t.waves}`,this.el.pauseScore.textContent=t.score.toLocaleString("en-US"),this.el.pauseCombo.textContent=t.bestCombo,this.el.pause.classList.remove("hidden"),this.el.targetTag.classList.remove("show"),this.setSlow(!1)}hidePause(){this.el.pause.classList.add("hidden")}showGameOver(t){this.el.deadWave.textContent=`${t.wave} / ${t.waves}`,this.el.deadScore.textContent=t.score.toLocaleString("en-US"),this.el.deadCombo.textContent=t.bestCombo,this.el.gameover.classList.remove("hidden"),this.el.comboWrap.classList.remove("show"),this.el.waveBanner.classList.remove("show"),this.el.targetTag.classList.remove("show"),this.el.hint.style.opacity="0"}showVictory(t){this.el.winScore.textContent=t.score.toLocaleString("en-US"),this.el.winCombo.textContent=t.bestCombo,this.el.winRank.textContent=t.rank,this.el.victory.classList.remove("hidden"),this.el.comboWrap.classList.remove("show"),this.el.waveBanner.classList.remove("show"),this.el.targetTag.classList.remove("show"),this.el.hint.style.opacity="0"}hideModals(){this.el.pause.classList.add("hidden"),this.el.gameover.classList.add("hidden"),this.el.victory.classList.add("hidden")}setMuted(t){this.el.muteBtn.classList.toggle("muted",t),this.el.muteBtn.textContent=t?"✕":"♪"}loadingDone(){this.el.loading.classList.add("done"),setTimeout(()=>this.el.loading.classList.add("hidden"),700)}fps(t){this.el.fps.textContent=t}showFps(t){this.el.fps.classList.toggle("hidden",!t)}}const ir=(r,t,e)=>Math.max(t,Math.min(e,r)),xe=(r,t)=>r+Math.random()*(t-r);class oy{constructor(){this.ctx=null,this.master=null,this.reverb=null,this.reverbSend=null,this.ready=!1,this.muted=!1,this.playing=!1,this.tension=0,this.intensity=0,this.beat=.3,this.musicStep=0,this.heartbeatTimer=0,this.ambientTimer=4,this.creakTimer=7,this.noiseWhite=null,this.noisePink=null,this.noiseBrown=null}ensure(){if(this.ctx){this.ctx.state==="suspended"&&this.ctx.resume().catch(()=>{});return}const t=window.AudioContext||window.webkitAudioContext;if(t)try{const e=new t;this.ctx=e,this.noiseWhite=this.makeNoise("white",2.4),this.noisePink=this.makeNoise("pink",3),this.noiseBrown=this.makeNoise("brown",3);const n=e.createGain();n.gain.value=this.muted?0:.62;const i=e.createBiquadFilter();i.type="highpass",i.frequency.value=26;const s=e.createDynamicsCompressor();s.threshold.value=-20,s.knee.value=16,s.ratio.value=4,s.attack.value=.003,s.release.value=.28;const a=e.createDynamicsCompressor();a.threshold.value=-3,a.knee.value=0,a.ratio.value=20,a.attack.value=.001,a.release.value=.07,n.connect(i),i.connect(s),s.connect(a),a.connect(e.destination),this.master=n;const o=e.createGain();o.gain.value=.6;const l=e.createBiquadFilter();l.type="highpass",l.frequency.value=150;const c=e.createBiquadFilter();c.type="lowpass",c.frequency.value=6200;const h=e.createConvolver(),u=matchMedia("(pointer: coarse)").matches||window.innerWidth<820;h.buffer=this.makeImpulse(u?1.3:1.75,u?3:2.7);const d=e.createGain();d.gain.value=.48,o.connect(l),l.connect(c),c.connect(h),h.connect(d),d.connect(n),this.reverb=h,this.reverbSend=o,this.ready=!0;try{this.startAmbience()}catch(f){console.warn("Ambience unavailable",f)}}catch(e){console.warn("Audio unavailable",e)}}makeNoise(t,e){const n=this.ctx,i=Math.floor(n.sampleRate*e),s=n.createBuffer(2,i,n.sampleRate);for(let a=0;a<2;a++){const o=s.getChannelData(a);let l=0,c=0,h=0,u=0,d=0,f=0,p=0,_=0;for(let g=0;g<i;g++){const m=Math.random()*2-1;t==="pink"?(l=.99886*l+m*.0555179,c=.99332*c+m*.0750759,h=.969*h+m*.153852,u=.8665*u+m*.3104856,d=.55*d+m*.5329522,f=-.7616*f-m*.016898,o[g]=(l+c+h+u+d+f+p+m*.5362)*.11,p=m*.115926):t==="brown"?(_=(_+.02*m)/1.02,o[g]=_*3.2):o[g]=m*.72}}return s}makeImpulse(t,e){const n=this.ctx,i=n.sampleRate,s=Math.floor(i*t),a=n.createBuffer(2,s,i),o=[[.009,.5],[.017,-.38],[.026,.3],[.041,-.22],[.063,.14]];for(let l=0;l<2;l++){const c=a.getChannelData(l);let h=0;for(let u=0;u<s;u++){const d=u/s,f=Math.random()*2-1;h=h*.34+f*.66;const p=h*Math.pow(1-d,e);c[u]=p*.42}for(const[u,d]of o){const f=Math.floor((u+l*.002)*i);f<s&&(c[f]+=d*(.7+Math.random()*.5))}}return a}now(){return this.ctx.currentTime}gain(t=0){const e=this.ctx.createGain();return e.gain.value=t,e}filter(t,e,n=1){const i=this.ctx.createBiquadFilter();return i.type=t,i.frequency.value=e,i.Q.value=n,i}source(t,e=!1){const n=this.ctx.createBufferSource();return n.buffer=t,n.loop=e,n}panner(t=0){const e=this.ctx.createStereoPanner();return e.pan.value=ir(t,-1,1),e}env(t,e,n,i,s){t.setValueAtTime(1e-4,e),t.exponentialRampToValueAtTime(Math.max(2e-4,n),e+i),t.exponentialRampToValueAtTime(1e-4,e+i+s)}out(t,e=0,n=0){let i=t;if(n){const s=this.panner(n);i.connect(s),i=s}if(i.connect(this.master),e>0&&this.reverbSend){const s=this.gain(e);i.connect(s),s.connect(this.reverbSend)}}tone(t,e={}){if(!this.ready)return;const n=this.ctx,{t:i=this.now(),dur:s=.2,gain:a=.1,type:o="sine",end:l=t,attack:c=.004,wet:h=.15,pan:u=0,detune:d=0}=e,f=n.createOscillator();f.type=o,f.frequency.setValueAtTime(Math.max(20,t),i),l!==t&&f.frequency.exponentialRampToValueAtTime(Math.max(20,l),i+s),d&&(f.detune.value=d);const p=this.gain(0);this.env(p.gain,i,a,c,s),f.connect(p),this.out(p,h,u),f.start(i),f.stop(i+c+s+.08)}noise(t,e={}){if(!this.ready)return;this.ctx;const{t:n=this.now(),filter:i="bandpass",freq:s=800,freqEnd:a=0,q:o=1,gain:l=.1,attack:c=.002,wet:h=.12,pan:u=0,colour:d="white"}=e,f=this.source(d==="pink"?this.noisePink:d==="brown"?this.noiseBrown:this.noiseWhite),p=this.filter(i,s,o);a&&p.frequency.exponentialRampToValueAtTime(Math.max(30,a),n+t);const _=this.gain(0);this.env(_.gain,n,l,c,t),f.connect(p),p.connect(_),this.out(_,h,u),f.start(n),f.stop(n+c+t+.08)}metal(t,e=.7,n=.08,i=.4,s=this.now()){if(!this.ready)return;const a=[1,2.71,5.18,8.79,13.1,18.7];for(let o=0;o<a.length;o++){const l=t*a[o]*xe(.986,1.014);this.tone(l,{t:s,dur:e*(1-o*.1)*xe(.7,1.05),gain:n/(1+o*1.25),type:"sine",end:l*xe(1.001,1.012),attack:.001,wet:i+o*.02,pan:xe(-.3,.3)})}this.noise(.1,{t:s,filter:"highpass",freq:3200,q:.7,gain:n*.55,attack:.001,wet:i,pan:xe(-.4,.4)})}braam(t=2.1,e=.055,n=this.now()){if(!this.ready)return;const i=this.ctx,s=this.filter("lowpass",170,1.5);s.frequency.setValueAtTime(170,n),s.frequency.exponentialRampToValueAtTime(760,n+.2),s.frequency.exponentialRampToValueAtTime(210,n+t*.8);const a=this.gain(0);this.env(a.gain,n,e,.16,t);for(const[o,l]of[[41.2,0],[55,7],[82.4,-6],[110,11],[164.8,-9]]){const c=i.createOscillator();c.type="sawtooth",c.frequency.value=o,c.detune.value=l,c.connect(s),c.start(n),c.stop(n+t+.25)}s.connect(a),this.out(a,.55,0),this.tone(58,{t:n,dur:t*.55,gain:.1,end:30,type:"sine",wet:.35})}voice(t=1,e=.22,n=.075,i=this.now()){if(!this.ready)return;const s=this.ctx,a=112*t,o=this.gain(0);this.env(o.gain,i,1,.03,e);for(const[h,u]of[[-9,.6],[7,.4]]){const d=s.createOscillator();d.type="sawtooth",d.frequency.setValueAtTime(a,i),d.frequency.exponentialRampToValueAtTime(a*.62,i+e*1.1),d.detune.value=h;const f=this.gain(u);d.connect(f),f.connect(o),d.start(i),d.stop(i+e+.16)}const l=this.gain(2.5),c=[[520,4.5,.12],[1080,6,.055],[2380,8,.024]];for(const[h,u,d]of c){const f=this.filter("bandpass",h*t,u),p=this.gain(d);o.connect(f),f.connect(p),p.connect(l)}this.out(l,.22,xe(-.12,.12)),this.noise(e*.8,{t:i+.01,filter:"bandpass",freq:900*t,q:1.4,gain:n*.32,attack:.02,wet:.16})}startAmbience(){const t=this.ctx,e=this.source(this.noiseBrown,!0),n=this.filter("lowpass",320,.7),i=this.gain(.034);e.connect(n),n.connect(i),i.connect(this.master),e.start(),this.airGain=i;const s=this.source(this.noisePink,!0),a=this.filter("bandpass",430,.55),o=this.gain(.012);s.connect(a),a.connect(o),o.connect(this.master),s.start();const l=this.source(this.noisePink,!0),c=this.filter("bandpass",1400,.9),h=this.gain(.0055),u=t.createOscillator();u.type="sine",u.frequency.value=.073;const d=this.gain(.0035);u.connect(d),d.connect(h.gain),l.connect(c),c.connect(h),h.connect(this.master),l.start(),u.start();const f=this.gain(.038),p=this.filter("lowpass",180,1.3),_=t.createOscillator();_.type="sine",_.frequency.value=.041;const g=this.gain(.018);_.connect(g),g.connect(f.gain),_.start();for(const[A,v]of[[41.2,.55],[55,.3],[82.4,.14],[123,.05]]){const T=t.createOscillator();T.type="sine",T.frequency.value=A;const D=this.gain(v);T.connect(D),D.connect(p),T.start()}p.connect(f),f.connect(this.master),this.droneGain=f,this.droneFilter=p;for(const[A,v]of[[59.5,.0032],[119,.0011]]){const T=t.createOscillator();T.type="sine",T.frequency.value=A;const D=this.gain(v);T.connect(D),D.connect(this.master),T.start()}const m=t.createOscillator();m.type="sawtooth",m.frequency.value=119.5;const M=this.filter("lowpass",520,.8),S=this.gain(.0024),y=t.createOscillator();y.type="sine",y.frequency.value=6.1;const E=this.gain(.0016);y.connect(E),E.connect(S.gain),m.connect(M),M.connect(S),S.connect(this.master),m.start(),y.start()}drip(){if(!this.ready)return;const t=this.now(),e=xe(-.8,.8),n=xe(900,1600);this.tone(n,{t,dur:.09,gain:.022,end:n*.58,type:"sine",wet:.75,pan:e}),this.tone(n*1.9,{t:t+.006,dur:.04,gain:.007,end:n*1.15,wet:.6,pan:e})}creak(){if(!this.ready)return;const t=this.now(),e=xe(-.85,.85),n=this.ctx.createOscillator();n.type="sawtooth",n.frequency.setValueAtTime(xe(70,120),t),n.frequency.linearRampToValueAtTime(xe(90,160),t+xe(.5,1.1));const i=this.filter("bandpass",xe(700,1400),7),s=this.gain(0);this.env(s.gain,t,.008,.16,xe(.5,1)),n.connect(i),i.connect(s),this.out(s,.65,e),n.start(t),n.stop(t+1.4)}punch(t=1){if(!this.ready)return;const e=this.now(),n=ir(t,.7,1.8),i=Math.random(),s=(i-.5)*.22;this.tone(120-n*12+i*16,{t:e,dur:.11+n*.055,gain:.22*n,end:46,type:"sine",attack:.001,wet:.12,pan:s}),this.noise(.06,{t:e,filter:"bandpass",freq:680+i*420,q:.9,gain:.17*n,attack:.001,wet:.14,pan:s}),this.tone(54,{t:e,dur:.24+n*.08,gain:.13*n,end:32,type:"sine",attack:.002,wet:.2}),n>1.3&&this.noise(.1,{t:e,filter:"lowpass",freq:280,q:.7,gain:.12*n,colour:"brown",wet:.08})}flesh(){if(!this.ready)return;const t=this.now(),e=xe(-.16,.16);this.noise(.085,{t,filter:"bandpass",freq:xe(480,820),q:.65,gain:.21,attack:.001,wet:.2,pan:e}),this.tone(xe(140,190),{t,dur:.09,gain:.1,end:70,type:"sine",wet:.18,pan:e}),this.noise(.05,{t:t+.012,filter:"highpass",freq:1800,q:.7,gain:.035,attack:.001,wet:.1,pan:e})}whoosh(t=!1){if(!this.ready)return;const e=this.now(),n=t?.34:.22,i=Math.random()<.5?-1:1,s=this.source(this.noiseWhite),a=this.filter("bandpass",t?190:420,t?1.1:1.6);a.frequency.setValueAtTime(t?190:420,e),a.frequency.exponentialRampToValueAtTime(t?900:2100,e+n*.38),a.frequency.exponentialRampToValueAtTime(t?240:540,e+n);const o=this.gain(0);o.gain.setValueAtTime(1e-4,e),o.gain.exponentialRampToValueAtTime(t?.58:.42,e+.045),o.gain.exponentialRampToValueAtTime(1e-4,e+n);const l=this.panner(-.38*i);l.pan.setValueAtTime(-.38*i,e),l.pan.linearRampToValueAtTime(.38*i,e+n),s.connect(a),a.connect(o),o.connect(l),this.out(l,.09,0),s.start(e),s.stop(e+n+.06),t&&this.tone(72,{t:e,dur:.22,gain:.06,end:38,type:"sine",wet:.12})}block(){if(!this.ready)return;const t=this.now();this.noise(.06,{t,filter:"lowpass",freq:540,q:.75,gain:.17,attack:.001,wet:.1,pan:xe(-.1,.1)}),this.tone(178,{t,dur:.08,gain:.1,end:92,type:"triangle",wet:.1}),this.tone(74,{t,dur:.13,gain:.08,end:48,type:"sine",wet:.14}),this.noise(.12,{t:t+.015,filter:"bandpass",freq:1200,q:1.4,gain:.025,wet:.08})}slash(){if(!this.ready)return;const t=this.now(),e=xe(-.28,.28);this.noise(.16,{t,filter:"bandpass",freq:2700,freqEnd:850,q:1.7,gain:.13,attack:.001,wet:.3,pan:e}),this.noise(.1,{t:t+.035,filter:"lowpass",freq:520,q:.7,gain:.075,attack:.002,wet:.18,colour:"brown",pan:e}),this.tone(3400,{t,dur:.17,gain:.018,end:2300,type:"sine",wet:.42,pan:e}),this.tone(92,{t:t+.04,dur:.1,gain:.075,end:48,type:"sine",wet:.16})}clang(){if(!this.ready)return;const t=this.now();this.metal(1150+Math.random()*180,.55,.085,.34,t),this.noise(.09,{t,filter:"highpass",freq:3e3,q:.7,gain:.07,attack:.001,wet:.3,pan:xe(-.35,.35)}),this.tone(4350,{t,dur:.22,gain:.018,end:4520,type:"sine",wet:.4})}parry(){if(!this.ready)return;const t=this.now();this.metal(1380,.95,.075,.5,t),this.metal(1970,.7,.045,.48,t+.008),this.noise(.22,{t,filter:"highpass",freq:3600,q:.7,gain:.06,attack:.001,wet:.5,pan:xe(-.3,.3)}),this.tone(5120,{t,dur:.38,gain:.022,end:5650,type:"sine",wet:.55}),this.tone(62,{t,dur:.22,gain:.12,end:38,type:"sine",wet:.2})}step(){if(!this.ready)return;const t=this.now(),e=xe(.8,1.15),n=xe(-.34,.34);this.noise(.045,{t,filter:"lowpass",freq:xe(220,310),q:.8,gain:.19*e,attack:.001,wet:.06,pan:n,colour:"brown"}),this.noise(.02,{t:t+.006,filter:"bandpass",freq:xe(900,1500),q:1.2,gain:.062*e,attack:.001,wet:.05,pan:n}),this.tone(xe(78,96),{t,dur:.04,gain:.09*e,end:55,type:"sine",wet:.04,pan:n})}grunt(t=1){this.ready&&this.voice(t,xe(.18,.24),.07)}hurt(){if(!this.ready)return;const t=this.now();this.voice(xe(.86,.96),.28,.085,t),this.tone(76,{t,dur:.17,gain:.1,end:46,type:"sine",wet:.18}),this.noise(.14,{t,filter:"lowpass",freq:300,q:.6,gain:.05,attack:.001,wet:.14,colour:"brown"})}death(){if(!this.ready)return;const t=this.now();this.voice(.7,.42,.085,t),this.tone(62,{t,dur:.65,gain:.1,end:27,type:"sine",wet:.4}),this.noise(.2,{t:t+.28,filter:"lowpass",freq:240,q:.65,gain:.08,attack:.01,wet:.2,colour:"brown"}),this.tone(56,{t:t+.4,dur:.42,gain:.17,end:28,type:"sine",wet:.3}),this.noise(.26,{t:t+.4,filter:"lowpass",freq:210,q:.7,gain:.1,attack:.002,wet:.28,colour:"brown"}),this.noise(.32,{t:t+.46,filter:"bandpass",freq:900,q:.8,gain:.018,attack:.01,wet:.2,colour:"pink"})}gong(){if(!this.ready)return;const t=this.now();this.braam(2.35,.052,t),this.tone(58,{t,dur:.85,gain:.19,end:28,type:"sine",wet:.5}),this.noise(.55,{t,filter:"lowpass",freq:520,q:.6,gain:.045,attack:.004,wet:.5,colour:"brown"}),this.metal(246,1.9,.022,.6,t),this.tone(1840+xe(-80,80),{t,dur:1.1,gain:.012,end:1760,type:"sine",wet:.65})}victory(){if(!this.ready)return;const t=this.now(),e=[[146.83,0,-.32],[220,.14,.28],[293.66,.28,-.12],[369.99,.42,.34],[440,.56,.02]];for(const[n,i,s]of e){const a=t+i,o=this.filter("lowpass",1650,1.1),l=this.gain(0);this.env(l.gain,a,.042,.42,2.6);for(const c of[-7,0,7]){const h=this.ctx.createOscillator();h.type="sawtooth",h.frequency.value=n,h.detune.value=c,h.connect(o),h.start(a),h.stop(a+3.2)}o.connect(l),this.out(l,.62,s)}this.tone(73.42,{t,dur:3.6,gain:.09,type:"sine",attack:.3,wet:.55}),this.noise(2.6,{t:t+.1,filter:"highpass",freq:5200,q:.6,gain:.012,attack:.6,wet:.7,colour:"pink"}),this.metal(320,2.6,.012,.7,t+.3)}defeat(){if(!this.ready)return;const t=this.now(),e=[[110,0,-.28],[130.81,.18,.22],[164.81,.36,-.08]];for(const[n,i,s]of e){const a=t+i,o=this.filter("lowpass",900,1.2),l=this.gain(0);this.env(l.gain,a,.032,.5,3);for(const c of[-8,0,8]){const h=this.ctx.createOscillator();h.type="sawtooth",h.frequency.value=n,h.detune.value=c,h.connect(o),h.start(a),h.stop(a+3.8)}o.connect(l),this.out(l,.68,s)}this.tone(43.65,{t,dur:3.6,gain:.13,end:34,type:"sine",attack:.28,wet:.55}),this.noise(2.8,{t,filter:"lowpass",freq:380,q:.6,gain:.035,attack:.4,wet:.7,colour:"brown"}),this.metal(150,2.8,.01,.72,t+.35)}ui(){if(!this.ready)return;const t=this.now();this.tone(980,{t,dur:.06,gain:.06,end:760,type:"sine",wet:.05}),this.noise(.018,{t,filter:"highpass",freq:2600,q:.7,gain:.028,attack:.001,wet:.04})}heartbeat(){if(!this.ready)return;const t=this.now();this.tone(52,{t,dur:.14,gain:.15,end:36,type:"sine",wet:.06}),this.noise(.06,{t,filter:"lowpass",freq:120,q:.6,gain:.025,attack:.003,wet:.04,colour:"brown"}),this.tone(44,{t:t+.18,dur:.12,gain:.09,end:32,type:"sine",wet:.05})}kick(t=1){const e=this.now();this.tone(64,{t:e,dur:.2,gain:.16*t,end:34,type:"sine",attack:.001,wet:.06}),this.noise(.03,{t:e,filter:"lowpass",freq:230,q:.8,gain:.045*t,attack:.001,wet:.03,colour:"brown"})}tom(t=1){const e=this.now();this.tone(104,{t:e,dur:.16,gain:.08*t,end:68,type:"triangle",attack:.002,wet:.14}),this.noise(.05,{t:e,filter:"bandpass",freq:340,q:1.1,gain:.025*t,attack:.001,wet:.12})}tick(t=1){const e=this.now(),n=Math.random()<.5?-.35:.35;this.noise(.026,{t:e,filter:"highpass",freq:5200,q:.7,gain:.015*t,attack:.001,wet:.1,pan:n}),Math.random()<.3&&this.tone(2200+Math.random()*800,{t:e,dur:.18,gain:.007*t,end:2050,type:"sine",wet:.18,pan:n})}musicTick(t,e){const n=ir(e,0,1);if(t===0?this.kick(1.05):t===3?this.kick(.72):t===6&&this.kick(.85),(t===2||t===5)&&this.tom(.55+n*.3),t%2===1&&this.tick(.55+n*.35),t===0){const i=this.now(),s=this.filter("lowpass",210,1.1),a=this.gain(0);this.env(a.gain,i,.028+n*.014,.01,.36);const o=this.ctx.createOscillator();o.type="sawtooth",o.frequency.value=55,o.connect(s),s.connect(a),this.out(a,.1,0),o.start(i),o.stop(i+.5)}t===7&&Math.random()<.4&&this.metal(680+Math.random()*420,.5,.012+n*.006,.4,this.now())}setMuted(t){this.muted=t,this.master&&this.master.gain.setTargetAtTime(t?0:.62,this.ctx.currentTime,.05)}setTension(t){if(this.tension=ir(t,0,1),!this.ready)return;const e=this.ctx.currentTime;this.droneFilter&&this.droneFilter.frequency.setTargetAtTime(130+this.tension*330,e,.5),this.droneGain&&this.droneGain.gain.setTargetAtTime(.03+this.tension*.05,e,.6),this.airGain&&this.airGain.gain.setTargetAtTime(.028+this.tension*.018,e,.7)}setPlaying(t){this.playing=t,t&&(this.beat=.12)}update(t,e=0){this.ready&&(this.intensity=e,this.ambientTimer-=t,this.ambientTimer<=0&&(this.ambientTimer=xe(6,11),this.drip()),this.creakTimer-=t,this.creakTimer<=0&&(this.creakTimer=xe(9,17),this.creak()),this.playing&&(this.beat-=t,this.beat<=0&&(this.beat=.285-ir(e,0,1)*.025,this.musicStep=(this.musicStep+1)%8,this.musicTick(this.musicStep,e)),this.tension>.55&&(this.heartbeatTimer-=t,this.heartbeatTimer<=0&&(this.heartbeatTimer=.95-this.tension*.25,this.heartbeat()))))}}class ly{constructor(){this.keys=new Set,this.pressed={light:0,heavy:0,dodge:0,focus:0},this.holds={light:!1,heavy:!1,dodge:!1,focus:!1},this.blockKey=!1,this.blockTouch=!1,this.stickX=0,this.stickY=0,this.orbitDX=0,this.orbitDY=0,this.isTouch=matchMedia("(pointer: coarse)").matches||"ontouchstart"in window,this.onPause=null,this.onMute=null,this.anyGesture=null,this.dragging=!1,this.lastPointer={x:0,y:0},this.stickPointer=null,this.bind()}bind(){window.addEventListener("keydown",n=>{if(n.repeat)return;const i=n.key.toLowerCase();["arrowup","arrowdown","arrowleft","arrowright"," "].includes(i)&&n.preventDefault(),this.keys.add(i),this.anyGesture?.(),i==="j"||i==="z"?(this.queue("light"),this.holds.light=!0):i==="k"||i==="x"?(this.queue("heavy"),this.holds.heavy=!0):i==="shift"||i==="l"?this.queue("dodge"):i==="f"||i==="c"?this.queue("focus"):i==="escape"||i==="p"?this.onPause?.():i==="m"&&this.onMute?.(),i===" "&&(this.blockKey=!0)}),window.addEventListener("keyup",n=>{const i=n.key.toLowerCase();this.keys.delete(i),i==="j"||i==="z"?this.holds.light=!1:(i==="k"||i==="x")&&(this.holds.heavy=!1),i===" "&&(this.blockKey=!1)}),window.addEventListener("blur",()=>{this.keys.clear(),this.blockKey=!1,this.blockTouch=!1,this.stickX=this.stickY=0;for(const n of Object.keys(this.holds))this.holds[n]=!1}),document.getElementById("scene").addEventListener("pointerdown",n=>{n.pointerType==="mouse"&&n.button!==0||(this.dragging=!0,this.lastPointer.x=n.clientX,this.lastPointer.y=n.clientY,this.anyGesture?.())}),window.addEventListener("pointermove",n=>{if(!this.dragging)return;const i=n.clientX-this.lastPointer.x,s=n.clientY-this.lastPointer.y;this.lastPointer.x=n.clientX,this.lastPointer.y=n.clientY,this.orbitDX+=i,this.orbitDY+=s});const e=()=>{this.dragging=!1};window.addEventListener("pointerup",e),window.addEventListener("pointercancel",e),this.bindStick(),this.bindActions()}bindStick(){const t=document.getElementById("stickZone"),e=document.getElementById("stickKnob");if(!t||!e)return;const n=40,i=a=>{const o=t.getBoundingClientRect(),l=o.left+o.width/2,c=o.top+o.height/2;let h=a.clientX-l,u=a.clientY-c;const d=Math.hypot(h,u);d>n&&(h=h/d*n,u=u/d*n),e.style.transform=`translate(${h}px, ${u}px)`,this.stickX=h/n,this.stickY=-u/n};t.addEventListener("pointerdown",a=>{a.preventDefault(),a.stopPropagation(),this.stickPointer=a.pointerId,this.capturePointer(t,a.pointerId),i(a),this.anyGesture?.()}),t.addEventListener("pointermove",a=>{this.stickPointer===a.pointerId&&(a.preventDefault(),i(a))});const s=a=>{this.stickPointer===a.pointerId&&(this.stickPointer=null,this.stickX=this.stickY=0,e.style.transform="")};t.addEventListener("pointerup",s),t.addEventListener("pointercancel",s)}bindActions(){document.querySelectorAll(".act").forEach(t=>{const e=t.dataset.action;t.addEventListener("pointerdown",i=>{i.preventDefault(),i.stopPropagation(),this.anyGesture?.(),t.classList.add("press"),e==="block"?this.blockTouch=!0:this.queue(e),e in this.holds&&(this.holds[e]=!0),this.capturePointer(t,i.pointerId)});const n=i=>{i.preventDefault(),t.classList.remove("press"),e==="block"&&(this.blockTouch=!1),e in this.holds&&(this.holds[e]=!1)};t.addEventListener("pointerup",n),t.addEventListener("pointercancel",n),t.addEventListener("pointerleave",i=>{i.buttons===0&&n(i)})})}capturePointer(t,e){try{t.setPointerCapture?.(e)}catch{}}reset(){this.keys.clear(),this.blockKey=!1,this.blockTouch=!1,this.stickX=0,this.stickY=0,this.stickPointer=null,this.orbitDX=0,this.orbitDY=0,this.dragging=!1;for(const e of Object.keys(this.pressed))this.pressed[e]=0;for(const e of Object.keys(this.holds))this.holds[e]=!1;const t=document.getElementById("stickKnob");t&&(t.style.transform=""),document.querySelectorAll(".act.press").forEach(e=>e.classList.remove("press"))}queue(t){this.pressed[t]=Math.min(2,(this.pressed[t]||0)+1)}consume(t){return this.pressed[t]>0?(this.pressed[t]--,!0):!1}isHeld(t){return!!this.holds[t]}get blocking(){return this.blockKey||this.blockTouch}getMove(t={x:0,y:0}){let e=(this.keys.has("d")||this.keys.has("arrowright")?1:0)-(this.keys.has("a")||this.keys.has("arrowleft")?1:0),n=(this.keys.has("w")||this.keys.has("arrowup")?1:0)-(this.keys.has("s")||this.keys.has("arrowdown")?1:0);e+=this.stickX,n+=this.stickY;const i=Math.hypot(e,n);return i>1&&(e/=i,n/=i),t.x=e,t.y=n,t}takeOrbit(){const t={dx:this.orbitDX,dy:this.orbitDY};return this.orbitDX=0,this.orbitDY=0,t}}const Ja=new ay,Rn=new oy,Wd=new ly,We=new ry(document.getElementById("scene"),Ja,Rn,Wd);window.__game=We;wM();Wd.anyGesture=()=>Rn.ensure();const cy=document.getElementById("startBtn"),hy=document.getElementById("resumeBtn"),uy=document.getElementById("retryBtn"),dy=document.getElementById("againBtn"),fy=document.getElementById("quitBtn"),py=document.getElementById("deadQuitBtn"),my=document.getElementById("winQuitBtn"),gy=document.getElementById("pauseBtn"),_y=document.getElementById("muteBtn");function wc(){Rn.ensure(),Rn.ui(),We.startRun(We.selected),setTimeout(()=>TM("enforcer"),2500)}cy?.addEventListener("click",wc);hy?.addEventListener("click",()=>We.togglePause());uy?.addEventListener("click",()=>{Rn.ensure(),Rn.ui(),We.retry()});dy?.addEventListener("click",()=>{Rn.ensure(),Rn.ui(),We.retry()});fy?.addEventListener("click",()=>{Rn.ui(),We.quitToTitle()});py?.addEventListener("click",()=>{Rn.ui(),We.quitToTitle()});my?.addEventListener("click",()=>{Rn.ui(),We.quitToTitle()});gy?.addEventListener("click",()=>We.togglePause());_y?.addEventListener("click",()=>We.toggleMute());for(const r of document.querySelectorAll(".char-card")){const t=r.dataset.char,e=()=>{We.state==="title"&&We.selectFighter(t)};r.addEventListener("click",e),r.addEventListener("keydown",n=>{(n.key==="Enter"||n.key===" ")&&(n.preventDefault(),e())})}window.addEventListener("keydown",r=>{We.state==="title"&&(r.key==="Enter"?wc():r.key==="1"?We.selectFighter("wingchun"):r.key==="2"&&We.selectFighter("karate"))});document.addEventListener("visibilitychange",()=>{document.hidden&&We.state==="playing"&&We.togglePause()});Ja.loadingDone();Ja.setMuted(Rn.muted);Ja.showFps(new URLSearchParams(location.search).has("debug"));const Xd=new URLSearchParams(location.search),Ba=Xd.get("char");(Ba==="karate"||Ba==="kenta")&&We.selectFighter("karate");(Ba==="wingchun"||Ba==="lin")&&We.selectFighter("wingchun");Xd.has("autostart")&&setTimeout(wc,600);
