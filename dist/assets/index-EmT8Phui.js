var fu=Object.defineProperty;var pu=(i,e,t)=>e in i?fu(i,e,{enumerable:!0,configurable:!0,writable:!0,value:t}):i[e]=t;var ml=(i,e,t)=>pu(i,typeof e!="symbol"?e+"":e,t);(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))n(s);new MutationObserver(s=>{for(const r of s)if(r.type==="childList")for(const a of r.addedNodes)a.tagName==="LINK"&&a.rel==="modulepreload"&&n(a)}).observe(document,{childList:!0,subtree:!0});function t(s){const r={};return s.integrity&&(r.integrity=s.integrity),s.referrerPolicy&&(r.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?r.credentials="include":s.crossOrigin==="anonymous"?r.credentials="omit":r.credentials="same-origin",r}function n(s){if(s.ep)return;s.ep=!0;const r=t(s);fetch(s.href,r)}})();const wo="187",mu=0,gl=1,gu=2,Sr=1,_u=2,Ss=3,Ai=0,hn=1,pn=2,ji=0,Ti=1,Nn=2,_l=3,xl=4,xu=5,Ji=100,vu=101,Mu=102,Su=103,yu=104,bu=200,Eu=201,Tu=202,wu=203,Bc=204,kc=205,Au=206,Ru=207,Cu=208,Lu=209,Pu=210,Iu=211,Du=212,Nu=213,Uu=214,Pa=0,Ia=1,Da=2,Rs=3,Na=4,Ua=5,Fa=6,Oa=7,zc=0,Fu=1,Ou=2,jn=0,Gc=1,Hc=2,Vc=3,Ao=4,Wc=5,Xc=6,Yc=7,qc=300,ts=301,Cs=302,$r=303,Qr=304,Cr=1e3,$n=1001,Ba=1002,$t=1003,Bu=1004,Hs=1005,cn=1006,jr=1007,ui=1008,mn=1009,Zc=1010,Kc=1011,Ls=1012,Ro=1013,Fn=1014,In=1015,On=1016,Co=1017,Lo=1018,ns=1020,Jc=35902,$c=35899,Qc=1021,jc=1022,Dn=1023,fi=1026,di=1027,eh=1028,Po=1029,Ri=1030,Io=1031,Do=1033,yr=33776,br=33777,Er=33778,Tr=33779,ka=35840,za=35841,Ga=35842,Ha=35843,Va=36196,Wa=37492,Xa=37496,Ya=37488,qa=37489,Lr=37490,Za=37491,Ka=37808,Ja=37809,$a=37810,Qa=37811,ja=37812,eo=37813,to=37814,no=37815,io=37816,so=37817,ro=37818,ao=37819,oo=37820,lo=37821,co=36492,ho=36494,uo=36495,fo=36283,po=36284,Pr=36285,mo=36286,ku=3200,go=0,zu=1,hi="",ln="srgb",Ir="srgb-linear",Dr="linear",Mt="srgb",ea=7680,Gu=519,Hu=512,Vu=513,Wu=514,th=515,Xu=516,Yu=517,nh=518,ih=519,sh=35044,vl="300 es",An=2e3,Ps=2001;function qu(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function Nr(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Zu(){const i=Nr("canvas");return i.style.display="block",i}const Ml={};function Ur(...i){const e="THREE."+i.shift();console.log(e,...i)}function rh(i){const e=i[0];if(typeof e=="string"&&e.startsWith("TSL:")){const t=i[1];t&&t.isStackTrace?i[0]+=" "+t.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function We(...i){i=rh(i);const e="THREE."+i.shift();{const t=i[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...i)}}function mt(...i){i=rh(i);const e="THREE."+i.shift();{const t=i[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...i)}}function wr(...i){const e=i.join(" ");e in Ml||(Ml[e]=!0,We(...i))}function Ku(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}const Ju={[Pa]:Pa,[Da]:Fa,[Na]:Na,[Rs]:Ua,[Ia]:Ia,[Fa]:Da,[Oa]:Oa,[Ua]:Rs};class Pi{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){const n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){const n=this._listeners;if(n===void 0)return;const s=n[e];if(s!==void 0){const r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){const t=this._listeners;if(t===void 0)return;const n=t[e.type];if(n!==void 0){e.target=this;const s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,e);e.target=null}}}const en=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],ta=Math.PI/180,_o=180/Math.PI;function gi(){const i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(en[i&255]+en[i>>8&255]+en[i>>16&255]+en[i>>24&255]+"-"+en[e&255]+en[e>>8&255]+"-"+en[e>>16&15|64]+en[e>>24&255]+"-"+en[t&63|128]+en[t>>8&255]+"-"+en[t>>16&255]+en[t>>24&255]+en[n&255]+en[n>>8&255]+en[n>>16&255]+en[n>>24&255]).toLowerCase()}function lt(i,e,t){return Math.max(e,Math.min(t,i))}function $u(i,e){return(i%e+e)%e}function na(i,e,t){return(1-t)*i+t*e}function Qu(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function Wr(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function ah(i,e){if(e.constructor===Float32Array)return i;const t=Wr(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/t,-1)}function oh(i,e){if(e.constructor===Float32Array)return i;const t=Wr(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*t)}const el=class el{constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=lt(this.x,e.x,t.x),this.y=lt(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=lt(this.x,e,t),this.y=lt(this.y,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(lt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const n=this.dot(e)/t;return Math.acos(lt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){const n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*n-a*s+e.x,this.y=r*s+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};el.prototype.isVector2=!0;let he=el;class ti{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,a,o){let c=n[s+0],l=n[s+1],h=n[s+2],f=n[s+3],u=r[a+0],d=r[a+1],p=r[a+2],x=r[a+3];if(f!==x||c!==u||l!==d||h!==p){let m=c*u+l*d+h*p+f*x;m<0&&(u=-u,d=-d,p=-p,x=-x,m=-m);let g=1-o;if(m<.9995){const v=Math.acos(m),E=Math.sin(v);g=Math.sin(g*v)/E,o=Math.sin(o*v)/E,c=c*g+u*o,l=l*g+d*o,h=h*g+p*o,f=f*g+x*o}else{c=c*g+u*o,l=l*g+d*o,h=h*g+p*o,f=f*g+x*o;const v=1/Math.sqrt(c*c+l*l+h*h+f*f);c*=v,l*=v,h*=v,f*=v}}e[t]=c,e[t+1]=l,e[t+2]=h,e[t+3]=f}static multiplyQuaternionsFlat(e,t,n,s,r,a){const o=n[s],c=n[s+1],l=n[s+2],h=n[s+3],f=r[a],u=r[a+1],d=r[a+2],p=r[a+3];return e[t]=o*p+h*f+c*d-l*u,e[t+1]=c*p+h*u+l*f-o*d,e[t+2]=l*p+h*d+o*u-c*f,e[t+3]=h*p-o*f-c*u-l*d,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){const n=e._x,s=e._y,r=e._z,a=e._order,o=Math.cos,c=Math.sin,l=o(n/2),h=o(s/2),f=o(r/2),u=c(n/2),d=c(s/2),p=c(r/2);switch(a){case"XYZ":this._x=u*h*f+l*d*p,this._y=l*d*f-u*h*p,this._z=l*h*p+u*d*f,this._w=l*h*f-u*d*p;break;case"YXZ":this._x=u*h*f+l*d*p,this._y=l*d*f-u*h*p,this._z=l*h*p-u*d*f,this._w=l*h*f+u*d*p;break;case"ZXY":this._x=u*h*f-l*d*p,this._y=l*d*f+u*h*p,this._z=l*h*p+u*d*f,this._w=l*h*f-u*d*p;break;case"ZYX":this._x=u*h*f-l*d*p,this._y=l*d*f+u*h*p,this._z=l*h*p-u*d*f,this._w=l*h*f+u*d*p;break;case"YZX":this._x=u*h*f+l*d*p,this._y=l*d*f+u*h*p,this._z=l*h*p-u*d*f,this._w=l*h*f-u*d*p;break;case"XZY":this._x=u*h*f-l*d*p,this._y=l*d*f-u*h*p,this._z=l*h*p+u*d*f,this._w=l*h*f+u*d*p;break;default:We("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){const n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){const t=e.elements,n=t[0],s=t[4],r=t[8],a=t[1],o=t[5],c=t[9],l=t[2],h=t[6],f=t[10],u=n+o+f;if(u>0){const d=.5/Math.sqrt(u+1);this._w=.25/d,this._x=(h-c)*d,this._y=(r-l)*d,this._z=(a-s)*d}else if(n>o&&n>f){const d=2*Math.sqrt(1+n-o-f);this._w=(h-c)/d,this._x=.25*d,this._y=(s+a)/d,this._z=(r+l)/d}else if(o>f){const d=2*Math.sqrt(1+o-n-f);this._w=(r-l)/d,this._x=(s+a)/d,this._y=.25*d,this._z=(c+h)/d}else{const d=2*Math.sqrt(1+f-n-o);this._w=(a-s)/d,this._x=(r+l)/d,this._y=(c+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(lt(this.dot(e),-1,1)))}rotateTowards(e,t){const n=this.angleTo(e);if(n===0)return this;const s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){const n=e._x,s=e._y,r=e._z,a=e._w,o=t._x,c=t._y,l=t._z,h=t._w;return this._x=n*h+a*o+s*l-r*c,this._y=s*h+a*c+r*o-n*l,this._z=r*h+a*l+n*c-s*o,this._w=a*h-n*o-s*c-r*l,this._onChangeCallback(),this}slerp(e,t){let n=e._x,s=e._y,r=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,s=-s,r=-r,a=-a,o=-o);let c=1-t;if(o<.9995){const l=Math.acos(o),h=Math.sin(l);c=Math.sin(c*l)/h,t=Math.sin(t*l)/h,this._x=this._x*c+n*t,this._y=this._y*c+s*t,this._z=this._z*c+r*t,this._w=this._w*c+a*t,this._onChangeCallback()}else this._x=this._x*c+n*t,this._y=this._y*c+s*t,this._z=this._z*c+r*t,this._w=this._w*c+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){const e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}const tl=class tl{constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Sl.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Sl.setFromAxisAngle(e,t))}applyMatrix3(e){const t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const t=this.x,n=this.y,s=this.z,r=e.elements,a=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(e){const t=this.x,n=this.y,s=this.z,r=e.x,a=e.y,o=e.z,c=e.w,l=2*(a*s-o*n),h=2*(o*t-r*s),f=2*(r*n-a*t);return this.x=t+c*l+a*f-o*h,this.y=n+c*h+o*l-r*f,this.z=s+c*f+r*h-a*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=lt(this.x,e.x,t.x),this.y=lt(this.y,e.y,t.y),this.z=lt(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=lt(this.x,e,t),this.y=lt(this.y,e,t),this.z=lt(this.z,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(lt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){const n=e.x,s=e.y,r=e.z,a=t.x,o=t.y,c=t.z;return this.x=s*c-r*o,this.y=r*a-n*c,this.z=n*o-s*a,this}projectOnVector(e){const t=e.lengthSq();if(t===0)return this.set(0,0,0);const n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return ia.copy(this).projectOnVector(e),this.sub(ia)}reflect(e){return this.sub(ia.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const n=this.dot(e)/t;return Math.acos(lt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){const s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){const t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};tl.prototype.isVector3=!0;let I=tl;const ia=new I,Sl=new ti,nl=class nl{constructor(e,t,n,s,r,a,o,c,l){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,c,l)}set(e,t,n,s,r,a,o,c,l){const h=this.elements;return h[0]=e,h[1]=s,h[2]=o,h[3]=t,h[4]=r,h[5]=c,h[6]=n,h[7]=a,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[3],c=n[6],l=n[1],h=n[4],f=n[7],u=n[2],d=n[5],p=n[8],x=s[0],m=s[3],g=s[6],v=s[1],E=s[4],y=s[7],R=s[2],w=s[5],_=s[8];return r[0]=a*x+o*v+c*R,r[3]=a*m+o*E+c*w,r[6]=a*g+o*y+c*_,r[1]=l*x+h*v+f*R,r[4]=l*m+h*E+f*w,r[7]=l*g+h*y+f*_,r[2]=u*x+d*v+p*R,r[5]=u*m+d*E+p*w,r[8]=u*g+d*y+p*_,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],c=e[6],l=e[7],h=e[8];return t*a*h-t*o*l-n*r*h+n*o*c+s*r*l-s*a*c}invert(){const e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],c=e[6],l=e[7],h=e[8],f=h*a-o*l,u=o*c-h*r,d=l*r-a*c,p=t*f+n*u+s*d;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);const x=1/p;return e[0]=f*x,e[1]=(s*l-h*n)*x,e[2]=(o*n-s*a)*x,e[3]=u*x,e[4]=(h*t-s*c)*x,e[5]=(s*r-o*t)*x,e[6]=d*x,e[7]=(n*c-l*t)*x,e[8]=(a*t-n*r)*x,this}transpose(){let e;const t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,a,o){const c=Math.cos(r),l=Math.sin(r);return this.set(n*c,n*l,-n*(c*a+l*o)+a+e,-s*l,s*c,-s*(-l*a+c*o)+o+t,0,0,1),this}scale(e,t){return wr("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(sa.makeScale(e,t)),this}rotate(e){return wr("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(sa.makeRotation(-e)),this}translate(e,t){return wr("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(sa.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){const t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}};nl.prototype.isMatrix3=!0;let qe=nl;const sa=new qe,yl=new qe().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),bl=new qe().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function ju(){const i={enabled:!0,workingColorSpace:Ir,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===Mt&&(s.r=ei(s.r),s.g=ei(s.g),s.b=ei(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===Mt&&(s.r=es(s.r),s.g=es(s.g),s.b=es(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===hi?Dr:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Ir]:{primaries:e,whitePoint:n,transfer:Dr,toXYZ:yl,fromXYZ:bl,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:ln},outputColorSpaceConfig:{drawingBufferColorSpace:ln}},[ln]:{primaries:e,whitePoint:n,transfer:Mt,toXYZ:yl,fromXYZ:bl,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:ln}}}),i}const dt=ju();function ei(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function es(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}let Ni;class ed{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{Ni===void 0&&(Ni=Nr("canvas")),Ni.width=e.width,Ni.height=e.height;const s=Ni.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),n=Ni}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const t=Nr("canvas");t.width=e.width,t.height=e.height;const n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);const s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=ei(r[a]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){const t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(ei(t[n]/255)*255):t[n]=ei(t[n]);return{data:t,width:e.width,height:e.height}}else return We("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let td=0;class No{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:td++}),this.uuid=gi(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){const t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(ra(s[a].image)):r.push(ra(s[a]))}else r=ra(s);n.url=r}return t||(e.images[this.uuid]=n),n}}function ra(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?ed.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(We("Texture: Unable to serialize Texture."),{})}let nd=0;const aa=new I;class nn extends Pi{constructor(e=nn.DEFAULT_IMAGE,t=nn.DEFAULT_MAPPING,n=$n,s=$n,r=cn,a=ui,o=Dn,c=mn,l=nn.DEFAULT_ANISOTROPY,h=hi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:nd++}),this.uuid=gi(),this.name="",this.source=new No(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=l,this.format=o,this.internalFormat=null,this.type=c,this.offset=new he(0,0),this.repeat=new he(1,1),this.center=new he(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new qe,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(aa).x}get height(){return this.source.getSize(aa).y}get depth(){return this.source.getSize(aa).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(const t in e){const n=e[t];if(n===void 0){We(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}const s=this[t];if(s===void 0){We(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[t]=n}}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==qc)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Cr:e.x=e.x-Math.floor(e.x);break;case $n:e.x=e.x<0?0:1;break;case Ba:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Cr:e.y=e.y-Math.floor(e.y);break;case $n:e.y=e.y<0?0:1;break;case Ba:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}nn.DEFAULT_IMAGE=null;nn.DEFAULT_MAPPING=qc;nn.DEFAULT_ANISOTROPY=1;const il=class il{constructor(e=0,t=0,n=0,s=1){this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const t=this.x,n=this.y,s=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*t+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*t+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*t+a[7]*n+a[11]*s+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r;const c=e.elements,l=c[0],h=c[4],f=c[8],u=c[1],d=c[5],p=c[9],x=c[2],m=c[6],g=c[10];if(Math.abs(h-u)<.01&&Math.abs(f-x)<.01&&Math.abs(p-m)<.01){if(Math.abs(h+u)<.1&&Math.abs(f+x)<.1&&Math.abs(p+m)<.1&&Math.abs(l+d+g-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;const E=(l+1)/2,y=(d+1)/2,R=(g+1)/2,w=(h+u)/4,_=(f+x)/4,b=(p+m)/4;return E>y&&E>R?E<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(E),s=w/n,r=_/n):y>R?y<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(y),n=w/s,r=b/s):R<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(R),n=_/r,s=b/r),this.set(n,s,r,t),this}let v=Math.sqrt((m-p)*(m-p)+(f-x)*(f-x)+(u-h)*(u-h));return Math.abs(v)<.001&&(v=1),this.x=(m-p)/v,this.y=(f-x)/v,this.z=(u-h)/v,this.w=Math.acos((l+d+g-1)/2),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=lt(this.x,e.x,t.x),this.y=lt(this.y,e.y,t.y),this.z=lt(this.z,e.z,t.z),this.w=lt(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=lt(this.x,e,t),this.y=lt(this.y,e,t),this.z=lt(this.z,e,t),this.w=lt(this.w,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(lt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};il.prototype.isVector4=!0;let Ct=il;class id extends Pi{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:cn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new Ct(0,0,e,t),this.scissorTest=!1,this.viewport=new Ct(0,0,e,t),this.textures=[];const s=n.count;for(let r=0;r<s;r++)this.textures[r]=new nn({width:e,height:t,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){const t={minFilter:cn,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=n,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;const s=Object.assign({},e.textures[t].image);this.textures[t].source=new No(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){const t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Un extends id{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}}class lh extends nn{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=$t,this.minFilter=$t,this.wrapR=$n,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class sd extends nn{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=$t,this.minFilter=$t,this.wrapR=$n,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}}const Vr=class Vr{constructor(e,t,n,s,r,a,o,c,l,h,f,u,d,p,x,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,c,l,h,f,u,d,p,x,m)}set(e,t,n,s,r,a,o,c,l,h,f,u,d,p,x,m){const g=this.elements;return g[0]=e,g[4]=t,g[8]=n,g[12]=s,g[1]=r,g[5]=a,g[9]=o,g[13]=c,g[2]=l,g[6]=h,g[10]=f,g[14]=u,g[3]=d,g[7]=p,g[11]=x,g[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Vr().fromArray(this.elements)}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){const t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){const t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();const t=this.elements,n=e.elements,s=1/Ui.setFromMatrixColumn(e,0).length(),r=1/Ui.setFromMatrixColumn(e,1).length(),a=1/Ui.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){const t=this.elements,n=e.x,s=e.y,r=e.z,a=Math.cos(n),o=Math.sin(n),c=Math.cos(s),l=Math.sin(s),h=Math.cos(r),f=Math.sin(r);if(e.order==="XYZ"){const u=a*h,d=a*f,p=o*h,x=o*f;t[0]=c*h,t[4]=-c*f,t[8]=l,t[1]=d+p*l,t[5]=u-x*l,t[9]=-o*c,t[2]=x-u*l,t[6]=p+d*l,t[10]=a*c}else if(e.order==="YXZ"){const u=c*h,d=c*f,p=l*h,x=l*f;t[0]=u+x*o,t[4]=p*o-d,t[8]=a*l,t[1]=a*f,t[5]=a*h,t[9]=-o,t[2]=d*o-p,t[6]=x+u*o,t[10]=a*c}else if(e.order==="ZXY"){const u=c*h,d=c*f,p=l*h,x=l*f;t[0]=u-x*o,t[4]=-a*f,t[8]=p+d*o,t[1]=d+p*o,t[5]=a*h,t[9]=x-u*o,t[2]=-a*l,t[6]=o,t[10]=a*c}else if(e.order==="ZYX"){const u=a*h,d=a*f,p=o*h,x=o*f;t[0]=c*h,t[4]=p*l-d,t[8]=u*l+x,t[1]=c*f,t[5]=x*l+u,t[9]=d*l-p,t[2]=-l,t[6]=o*c,t[10]=a*c}else if(e.order==="YZX"){const u=a*c,d=a*l,p=o*c,x=o*l;t[0]=c*h,t[4]=x-u*f,t[8]=p*f+d,t[1]=f,t[5]=a*h,t[9]=-o*h,t[2]=-l*h,t[6]=d*f+p,t[10]=u-x*f}else if(e.order==="XZY"){const u=a*c,d=a*l,p=o*c,x=o*l;t[0]=c*h,t[4]=-f,t[8]=l*h,t[1]=u*f+x,t[5]=a*h,t[9]=d*f-p,t[2]=p*f-d,t[6]=o*h,t[10]=x*f+u}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(rd,e,ad)}lookAt(e,t,n){const s=this.elements;return un.subVectors(e,t),un.lengthSq()===0&&(un.z=1),un.normalize(),si.crossVectors(n,un),si.lengthSq()===0&&(Math.abs(n.z)===1?un.x+=1e-4:un.z+=1e-4,un.normalize(),si.crossVectors(n,un)),si.normalize(),Vs.crossVectors(un,si),s[0]=si.x,s[4]=Vs.x,s[8]=un.x,s[1]=si.y,s[5]=Vs.y,s[9]=un.y,s[2]=si.z,s[6]=Vs.z,s[10]=un.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[4],c=n[8],l=n[12],h=n[1],f=n[5],u=n[9],d=n[13],p=n[2],x=n[6],m=n[10],g=n[14],v=n[3],E=n[7],y=n[11],R=n[15],w=s[0],_=s[4],b=s[8],O=s[12],C=s[1],N=s[5],B=s[9],X=s[13],D=s[2],G=s[6],q=s[10],k=s[14],se=s[3],Z=s[7],ee=s[11],ie=s[15];return r[0]=a*w+o*C+c*D+l*se,r[4]=a*_+o*N+c*G+l*Z,r[8]=a*b+o*B+c*q+l*ee,r[12]=a*O+o*X+c*k+l*ie,r[1]=h*w+f*C+u*D+d*se,r[5]=h*_+f*N+u*G+d*Z,r[9]=h*b+f*B+u*q+d*ee,r[13]=h*O+f*X+u*k+d*ie,r[2]=p*w+x*C+m*D+g*se,r[6]=p*_+x*N+m*G+g*Z,r[10]=p*b+x*B+m*q+g*ee,r[14]=p*O+x*X+m*k+g*ie,r[3]=v*w+E*C+y*D+R*se,r[7]=v*_+E*N+y*G+R*Z,r[11]=v*b+E*B+y*q+R*ee,r[15]=v*O+E*X+y*k+R*ie,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],a=e[1],o=e[5],c=e[9],l=e[13],h=e[2],f=e[6],u=e[10],d=e[14],p=e[3],x=e[7],m=e[11],g=e[15],v=c*d-l*u,E=o*d-l*f,y=o*u-c*f,R=a*d-l*h,w=a*u-c*h,_=a*f-o*h;return t*(x*v-m*E+g*y)-n*(p*v-m*R+g*w)+s*(p*E-x*R+g*_)-r*(p*y-x*w+m*_)}determinantAffine(){const e=this.elements,t=e[0],n=e[4],s=e[8],r=e[1],a=e[5],o=e[9],c=e[2],l=e[6],h=e[10];return t*(a*h-o*l)-n*(r*h-o*c)+s*(r*l-a*c)}transpose(){const e=this.elements;let t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){const s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){const e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],c=e[6],l=e[7],h=e[8],f=e[9],u=e[10],d=e[11],p=e[12],x=e[13],m=e[14],g=e[15],v=t*o-n*a,E=t*c-s*a,y=t*l-r*a,R=n*c-s*o,w=n*l-r*o,_=s*l-r*c,b=h*x-f*p,O=h*m-u*p,C=h*g-d*p,N=f*m-u*x,B=f*g-d*x,X=u*g-d*m,D=v*X-E*B+y*N+R*C-w*O+_*b;if(D===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const G=1/D;return e[0]=(o*X-c*B+l*N)*G,e[1]=(s*B-n*X-r*N)*G,e[2]=(x*_-m*w+g*R)*G,e[3]=(u*w-f*_-d*R)*G,e[4]=(c*C-a*X-l*O)*G,e[5]=(t*X-s*C+r*O)*G,e[6]=(m*y-p*_-g*E)*G,e[7]=(h*_-u*y+d*E)*G,e[8]=(a*B-o*C+l*b)*G,e[9]=(n*C-t*B-r*b)*G,e[10]=(p*w-x*y+g*v)*G,e[11]=(f*y-h*w-d*v)*G,e[12]=(o*O-a*N-c*b)*G,e[13]=(t*N-n*O+s*b)*G,e[14]=(x*E-p*R-m*v)*G,e[15]=(h*R-f*E+u*v)*G,this}scale(e){const t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){const e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){const t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){const n=Math.cos(t),s=Math.sin(t),r=1-n,a=e.x,o=e.y,c=e.z,l=r*a,h=r*o;return this.set(l*a+n,l*o-s*c,l*c+s*o,0,l*o+s*c,h*o+n,h*c-s*a,0,l*c-s*o,h*c+s*a,r*c*c+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,a){return this.set(1,n,r,0,e,1,a,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){const s=this.elements,r=t._x,a=t._y,o=t._z,c=t._w,l=r+r,h=a+a,f=o+o,u=r*l,d=r*h,p=r*f,x=a*h,m=a*f,g=o*f,v=c*l,E=c*h,y=c*f,R=n.x,w=n.y,_=n.z;return s[0]=(1-(x+g))*R,s[1]=(d+y)*R,s[2]=(p-E)*R,s[3]=0,s[4]=(d-y)*w,s[5]=(1-(u+g))*w,s[6]=(m+v)*w,s[7]=0,s[8]=(p+E)*_,s[9]=(m-v)*_,s[10]=(1-(u+x))*_,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){const s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];const r=this.determinantAffine();if(r===0)return n.set(1,1,1),t.identity(),this;let a=Ui.set(s[0],s[1],s[2]).length();const o=Ui.set(s[4],s[5],s[6]).length(),c=Ui.set(s[8],s[9],s[10]).length();r<0&&(a=-a),bn.copy(this);const l=1/a,h=1/o,f=1/c;return bn.elements[0]*=l,bn.elements[1]*=l,bn.elements[2]*=l,bn.elements[4]*=h,bn.elements[5]*=h,bn.elements[6]*=h,bn.elements[8]*=f,bn.elements[9]*=f,bn.elements[10]*=f,t.setFromRotationMatrix(bn),n.x=a,n.y=o,n.z=c,this}makePerspective(e,t,n,s,r,a,o=An,c=!1){const l=this.elements,h=2*r/(t-e),f=2*r/(n-s),u=(t+e)/(t-e),d=(n+s)/(n-s);let p,x;if(c)p=r/(a-r),x=a*r/(a-r);else if(o===An)p=-(a+r)/(a-r),x=-2*a*r/(a-r);else if(o===Ps)p=-a/(a-r),x=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=h,l[4]=0,l[8]=u,l[12]=0,l[1]=0,l[5]=f,l[9]=d,l[13]=0,l[2]=0,l[6]=0,l[10]=p,l[14]=x,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,n,s,r,a,o=An,c=!1){const l=this.elements,h=2/(t-e),f=2/(n-s),u=-(t+e)/(t-e),d=-(n+s)/(n-s);let p,x;if(c)p=1/(a-r),x=a/(a-r);else if(o===An)p=-2/(a-r),x=-(a+r)/(a-r);else if(o===Ps)p=-1/(a-r),x=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=h,l[4]=0,l[8]=0,l[12]=u,l[1]=0,l[5]=f,l[9]=0,l[13]=d,l[2]=0,l[6]=0,l[10]=p,l[14]=x,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){const t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}};Vr.prototype.isMatrix4=!0;let bt=Vr;const Ui=new I,bn=new bt,rd=new I(0,0,0),ad=new I(1,1,1),si=new I,Vs=new I,un=new I,El=new bt,Tl=new ti;class Bn{constructor(e=0,t=0,n=0,s=Bn.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){const s=e.elements,r=s[0],a=s[4],o=s[8],c=s[1],l=s[5],h=s[9],f=s[2],u=s[6],d=s[10];switch(t){case"XYZ":this._y=Math.asin(lt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(u,l),this._z=0);break;case"YXZ":this._x=Math.asin(-lt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,d),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-f,r),this._z=0);break;case"ZXY":this._x=Math.asin(lt(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-f,d),this._z=Math.atan2(-a,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-lt(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(u,d),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-a,l));break;case"YZX":this._z=Math.asin(lt(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-f,r)):(this._x=0,this._y=Math.atan2(o,d));break;case"XZY":this._z=Math.asin(-lt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(u,l),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,d),this._y=0);break;default:We("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return El.makeRotationFromQuaternion(e),this.setFromRotationMatrix(El,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Tl.setFromEuler(this),this.setFromQuaternion(Tl,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Bn.DEFAULT_ORDER="XYZ";class ch{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let od=0;const wl=new I,Fi=new ti,Xn=new bt,Ws=new I,ds=new I,ld=new I,cd=new ti,Al=new I(1,0,0),Rl=new I(0,1,0),Cl=new I(0,0,1),Ll={type:"added"},hd={type:"removed"},Oi={type:"childadded",child:null},oa={type:"childremoved",child:null};class Ht extends Pi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:od++}),this.uuid=gi(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Ht.DEFAULT_UP.clone();const e=new I,t=new Bn,n=new ti,s=new I(1,1,1);function r(){n.setFromEuler(t,!1)}function a(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new bt},normalMatrix:{value:new qe}}),this.matrix=new bt,this.matrixWorld=new bt,this.matrixAutoUpdate=Ht.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Ht.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new ch,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Fi.setFromAxisAngle(e,t),this.quaternion.multiply(Fi),this}rotateOnWorldAxis(e,t){return Fi.setFromAxisAngle(e,t),this.quaternion.premultiply(Fi),this}rotateX(e){return this.rotateOnAxis(Al,e)}rotateY(e){return this.rotateOnAxis(Rl,e)}rotateZ(e){return this.rotateOnAxis(Cl,e)}translateOnAxis(e,t){return wl.copy(e).applyQuaternion(this.quaternion),this.position.add(wl.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Al,e)}translateY(e){return this.translateOnAxis(Rl,e)}translateZ(e){return this.translateOnAxis(Cl,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Xn.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Ws.copy(e):Ws.set(e,t,n);const s=this.parent;this.updateWorldMatrix(!0,!1),ds.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Xn.lookAt(ds,Ws,this.up):Xn.lookAt(Ws,ds,this.up),this.quaternion.setFromRotationMatrix(Xn),s&&(Xn.extractRotation(s.matrixWorld),Fi.setFromRotationMatrix(Xn),this.quaternion.premultiply(Fi.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(mt("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Ll),Oi.child=e,this.dispatchEvent(Oi),Oi.child=null):mt("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(hd),oa.child=e,this.dispatchEvent(oa),oa.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Xn.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Xn.multiply(e.parent.matrixWorld)),e.applyMatrix4(Xn),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Ll),Oi.child=e,this.dispatchEvent(Oi),Oi.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){const a=this.children[n].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);const s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ds,e,ld),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ds,cd,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);const t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){const t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);const e=this.pivot;if(e!==null){const t=e.x,n=e.y,s=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*n-r[8]*s,r[13]+=n-r[1]*t-r[5]*n-r[9]*s,r[14]+=s-r[2]*t-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){const s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){const r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,n)}}toJSON(e){const t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,c){return o[c.uuid]===void 0&&(o[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);const o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){const c=o.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){const f=c[l];r(e.shapes,f)}else r(e.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const o=[];for(let c=0,l=this.material.length;c<l;c++)o.push(r(e.materials,this.material[c]));s.material=o}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){const c=this.animations[o];s.animations.push(r(e.animations,c))}}if(t){const o=a(e.geometries),c=a(e.materials),l=a(e.textures),h=a(e.images),f=a(e.shapes),u=a(e.skeletons),d=a(e.animations),p=a(e.nodes);o.length>0&&(n.geometries=o),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),h.length>0&&(n.images=h),f.length>0&&(n.shapes=f),u.length>0&&(n.skeletons=u),d.length>0&&(n.animations=d),p.length>0&&(n.nodes=p)}return n.object=s,n;function a(o){const c=[];for(const l in o){const h=o[l];delete h.metadata,c.push(h)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){const s=e.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}}Ht.DEFAULT_UP=new I(0,1,0);Ht.DEFAULT_MATRIX_AUTO_UPDATE=!0;Ht.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;class Gt extends Ht{constructor(){super(),this.isGroup=!0,this.type="Group"}}const ud={type:"move"};class la{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Gt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Gt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new I,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new I),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Gt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new I,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new I,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const t=this._hand;if(t)for(const n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,a=null;const o=this._targetRay,c=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){a=!0;for(const x of e.hand.values()){const m=t.getJointPose(x,n),g=this._getHandJoint(l,x);m!==null&&(g.matrix.fromArray(m.transform.matrix),g.matrix.decompose(g.position,g.quaternion,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=m.radius),g.visible=m!==null}const h=l.joints["index-finger-tip"],f=l.joints["thumb-tip"],u=h.position.distanceTo(f.position),d=.02,p=.005;l.inputState.pinching&&u>d+p?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&u<=d-p&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.quaternion,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1,c.eventsEnabled&&c.dispatchEvent({type:"gripUpdated",data:e,target:this})));o!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(ud)))}return o!==null&&(o.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){const n=new Gt;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}}const hh={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ri={h:0,s:0,l:0},Xs={h:0,s:0,l:0};function ca(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}class Ye{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){const s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=ln){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,dt.colorSpaceToWorking(this,t),this}setRGB(e,t,n,s=dt.workingColorSpace){return this.r=e,this.g=t,this.b=n,dt.colorSpaceToWorking(this,s),this}setHSL(e,t,n,s=dt.workingColorSpace){if(e=$u(e,1),t=lt(t,0,1),n=lt(n,0,1),t===0)this.r=this.g=this.b=n;else{const r=n<=.5?n*(1+t):n+t-n*t,a=2*n-r;this.r=ca(a,r,e+1/3),this.g=ca(a,r,e),this.b=ca(a,r,e-1/3)}return dt.colorSpaceToWorking(this,s),this}setStyle(e,t=ln){function n(r){r!==void 0&&parseFloat(r)<1&&We("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r;const a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,t);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:We("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){const r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);We("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=ln){const n=hh[e.toLowerCase()];return n!==void 0?this.setHex(n,t):We("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=ei(e.r),this.g=ei(e.g),this.b=ei(e.b),this}copyLinearToSRGB(e){return this.r=es(e.r),this.g=es(e.g),this.b=es(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=ln){return dt.workingToColorSpace(tn.copy(this),e),Math.round(lt(tn.r*255,0,255))*65536+Math.round(lt(tn.g*255,0,255))*256+Math.round(lt(tn.b*255,0,255))}getHexString(e=ln){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=dt.workingColorSpace){dt.workingToColorSpace(tn.copy(this),t);const n=tn.r,s=tn.g,r=tn.b,a=Math.max(n,s,r),o=Math.min(n,s,r);let c,l;const h=(o+a)/2;if(o===a)c=0,l=0;else{const f=a-o;switch(l=h<=.5?f/(a+o):f/(2-a-o),a){case n:c=(s-r)/f+(s<r?6:0);break;case s:c=(r-n)/f+2;break;case r:c=(n-s)/f+4;break}c/=6}return e.h=c,e.s=l,e.l=h,e}getRGB(e,t=dt.workingColorSpace){return dt.workingToColorSpace(tn.copy(this),t),e.r=tn.r,e.g=tn.g,e.b=tn.b,e}getStyle(e=ln){dt.workingToColorSpace(tn.copy(this),e);const t=tn.r,n=tn.g,s=tn.b;return e!==ln?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(ri),this.setHSL(ri.h+e,ri.s+t,ri.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(ri),e.getHSL(Xs);const n=na(ri.h,Xs.h,t),s=na(ri.s,Xs.s,t),r=na(ri.l,Xs.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const tn=new Ye;Ye.NAMES=hh;class Uo{constructor(e,t=25e-5){this.isFogExp2=!0,this.name="",this.color=new Ye(e),this.density=t}clone(){return new Uo(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}}class dd extends Ht{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Bn,this.environmentIntensity=1,this.environmentRotation=new Bn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}}const En=new I,Yn=new I,ha=new I,qn=new I,Bi=new I,ki=new I,Pl=new I,ua=new I,da=new I,fa=new I,pa=new Ct,ma=new Ct,ga=new Ct;class Mn{constructor(e=new I,t=new I,n=new I){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),En.subVectors(e,t),s.cross(En);const r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){En.subVectors(s,t),Yn.subVectors(n,t),ha.subVectors(e,t);const a=En.dot(En),o=En.dot(Yn),c=En.dot(ha),l=Yn.dot(Yn),h=Yn.dot(ha),f=a*l-o*o;if(f===0)return r.set(0,0,0),null;const u=1/f,d=(l*c-o*h)*u,p=(a*h-o*c)*u;return r.set(1-d-p,p,d)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,qn)===null?!1:qn.x>=0&&qn.y>=0&&qn.x+qn.y<=1}static getInterpolation(e,t,n,s,r,a,o,c){return this.getBarycoord(e,t,n,s,qn)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,qn.x),c.addScaledVector(a,qn.y),c.addScaledVector(o,qn.z),c)}static getInterpolatedAttribute(e,t,n,s,r,a){return pa.setScalar(0),ma.setScalar(0),ga.setScalar(0),pa.fromBufferAttribute(e,t),ma.fromBufferAttribute(e,n),ga.fromBufferAttribute(e,s),a.setScalar(0),a.addScaledVector(pa,r.x),a.addScaledVector(ma,r.y),a.addScaledVector(ga,r.z),a}static isFrontFacing(e,t,n,s){return En.subVectors(n,t),Yn.subVectors(e,t),En.cross(Yn).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return En.subVectors(this.c,this.b),Yn.subVectors(this.a,this.b),En.cross(Yn).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return Mn.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return Mn.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return Mn.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return Mn.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return Mn.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){const n=this.a,s=this.b,r=this.c;let a,o;Bi.subVectors(s,n),ki.subVectors(r,n),ua.subVectors(e,n);const c=Bi.dot(ua),l=ki.dot(ua);if(c<=0&&l<=0)return t.copy(n);da.subVectors(e,s);const h=Bi.dot(da),f=ki.dot(da);if(h>=0&&f<=h)return t.copy(s);const u=c*f-h*l;if(u<=0&&c>=0&&h<=0&&c-h>0)return a=c/(c-h),t.copy(n).addScaledVector(Bi,a);fa.subVectors(e,r);const d=Bi.dot(fa),p=ki.dot(fa);if(p>=0&&d<=p)return t.copy(r);const x=d*l-c*p;if(x<=0&&l>=0&&p<=0)return o=l/(l-p),t.copy(n).addScaledVector(ki,o);const m=h*p-d*f;if(m<=0&&f-h>=0&&d-p>=0)return Pl.subVectors(r,s),o=(f-h)/(f-h+(d-p)),t.copy(s).addScaledVector(Pl,o);const g=1/(m+x+u);return a=x*g,o=u*g,t.copy(n).addScaledVector(Bi,a).addScaledVector(ki,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}class Bs{constructor(e=new I(1/0,1/0,1/0),t=new I(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Tn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Tn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){const n=Tn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);const n=e.geometry;if(n!==void 0){const r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,Tn):Tn.fromBufferAttribute(r,a),Tn.applyMatrix4(e.matrixWorld),this.expandByPoint(Tn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Ys.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Ys.copy(n.boundingBox)),Ys.applyMatrix4(e.matrixWorld),this.union(Ys)}const s=e.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Tn),Tn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(fs),qs.subVectors(this.max,fs),zi.subVectors(e.a,fs),Gi.subVectors(e.b,fs),Hi.subVectors(e.c,fs),ai.subVectors(Gi,zi),oi.subVectors(Hi,Gi),Mi.subVectors(zi,Hi);let t=[0,-ai.z,ai.y,0,-oi.z,oi.y,0,-Mi.z,Mi.y,ai.z,0,-ai.x,oi.z,0,-oi.x,Mi.z,0,-Mi.x,-ai.y,ai.x,0,-oi.y,oi.x,0,-Mi.y,Mi.x,0];return!_a(t,zi,Gi,Hi,qs)||(t=[1,0,0,0,1,0,0,0,1],!_a(t,zi,Gi,Hi,qs))?!1:(Zs.crossVectors(ai,oi),t=[Zs.x,Zs.y,Zs.z],_a(t,zi,Gi,Hi,qs))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Tn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Tn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Zn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Zn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Zn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Zn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Zn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Zn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Zn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Zn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Zn),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}}const Zn=[new I,new I,new I,new I,new I,new I,new I,new I],Tn=new I,Ys=new Bs,zi=new I,Gi=new I,Hi=new I,ai=new I,oi=new I,Mi=new I,fs=new I,qs=new I,Zs=new I,Si=new I;function _a(i,e,t,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){Si.fromArray(i,r);const o=s.x*Math.abs(Si.x)+s.y*Math.abs(Si.y)+s.z*Math.abs(Si.z),c=e.dot(Si),l=t.dot(Si),h=n.dot(Si);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>o)return!1}return!0}const Bt=new I,Ks=new he;let fd=0;class gn extends Pi{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:fd++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=sh,this.updateRanges=[],this.gpuType=In,this.version=0,this._normalizationScale=e!==void 0?Wr(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Ks.fromBufferAttribute(this,t),Ks.applyMatrix3(e),this.setXY(t,Ks.x,Ks.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Bt.fromBufferAttribute(this,t),Bt.applyMatrix3(e),this.setXYZ(t,Bt.x,Bt.y,Bt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Bt.fromBufferAttribute(this,t),Bt.applyMatrix4(e),this.setXYZ(t,Bt.x,Bt.y,Bt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Bt.fromBufferAttribute(this,t),Bt.applyNormalMatrix(e),this.setXYZ(t,Bt.x,Bt.y,Bt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Bt.fromBufferAttribute(this,t),Bt.transformDirection(e),this.setXYZ(t,Bt.x,Bt.y,Bt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){const t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):ah(e,this.array)}_normalize(e){const t=this._normalizationScale;return t!==void 0?Math.round(e*t):oh(e,this.array)}}class uh extends gn{constructor(e,t,n){super(new Uint16Array(e),t,n)}}class dh extends gn{constructor(e,t,n){super(new Uint32Array(e),t,n)}}class ft extends gn{constructor(e,t,n){super(new Float32Array(e),t,n)}}const pd=new Bs,ps=new I,xa=new I;class Xr{constructor(e=new I,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){const n=this.center;t!==void 0?n.copy(t):pd.setFromPoints(e).getCenter(n);let s=0;for(let r=0,a=e.length;r<a;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){const n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;ps.subVectors(e,this.center);const t=ps.lengthSq();if(t>this.radius*this.radius){const n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(ps,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(xa.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(ps.copy(e.center).add(xa)),this.expandByPoint(ps.copy(e.center).sub(xa))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}}let md=0;const xn=new bt,va=new Ht,Vi=new I,dn=new Bs,ms=new Bs,qt=new I;class Ut extends Pi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:md++}),this.uuid=gi(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(qu(e)?dh:uh)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){const t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const r=new qe().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}const s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return xn.makeRotationFromQuaternion(e),this.applyMatrix4(xn),this}rotateX(e){return xn.makeRotationX(e),this.applyMatrix4(xn),this}rotateY(e){return xn.makeRotationY(e),this.applyMatrix4(xn),this}rotateZ(e){return xn.makeRotationZ(e),this.applyMatrix4(xn),this}translate(e,t,n){return xn.makeTranslation(e,t,n),this.applyMatrix4(xn),this}scale(e,t,n){return xn.makeScale(e,t,n),this.applyMatrix4(xn),this}lookAt(e){return va.lookAt(e),va.updateMatrix(),this.applyMatrix4(va.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Vi).negate(),this.translate(Vi.x,Vi.y,Vi.z),this}setFromPoints(e){const t=this.getAttribute("position");if(t===void 0){const n=[];for(let s=0,r=e.length;s<r;s++){const a=e[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new ft(n,3))}else{const n=Math.min(e.length,t.count);for(let s=0;s<n;s++){const r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&We("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Bs);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){mt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new I(-1/0,-1/0,-1/0),new I(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){const r=t[n];dn.setFromBufferAttribute(r),this.morphTargetsRelative?(qt.addVectors(this.boundingBox.min,dn.min),this.boundingBox.expandByPoint(qt),qt.addVectors(this.boundingBox.max,dn.max),this.boundingBox.expandByPoint(qt)):(this.boundingBox.expandByPoint(dn.min),this.boundingBox.expandByPoint(dn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&mt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Xr);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){mt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new I,1/0);return}if(e){const n=this.boundingSphere.center;if(dn.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){const o=t[r];ms.setFromBufferAttribute(o),this.morphTargetsRelative?(qt.addVectors(dn.min,ms.min),dn.expandByPoint(qt),qt.addVectors(dn.max,ms.max),dn.expandByPoint(qt)):(dn.expandByPoint(ms.min),dn.expandByPoint(ms.max))}dn.getCenter(n);let s=0;for(let r=0,a=e.count;r<a;r++)qt.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(qt));if(t)for(let r=0,a=t.length;r<a;r++){const o=t[r],c=this.morphTargetsRelative;for(let l=0,h=o.count;l<h;l++)qt.fromBufferAttribute(o,l),c&&(Vi.fromBufferAttribute(e,l),qt.add(Vi)),s=Math.max(s,n.distanceToSquared(qt))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&mt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){mt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=t.position,s=t.normal,r=t.uv;let a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new gn(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));const o=[],c=[],l=new Uint8Array(n.count);for(let O=0;O<n.count;O++)o[O]=new I,c[O]=new I;const h=new I,f=new I,u=new I,d=new he,p=new he,x=new he,m=new I,g=new I;function v(O,C,N){l[O]=l[C]=l[N]=1,h.fromBufferAttribute(n,O),f.fromBufferAttribute(n,C),u.fromBufferAttribute(n,N),d.fromBufferAttribute(r,O),p.fromBufferAttribute(r,C),x.fromBufferAttribute(r,N),f.sub(h),u.sub(h),p.sub(d),x.sub(d);const B=1/(p.x*x.y-x.x*p.y);isFinite(B)&&(m.copy(f).multiplyScalar(x.y).addScaledVector(u,-p.y).multiplyScalar(B),g.copy(u).multiplyScalar(p.x).addScaledVector(f,-x.x).multiplyScalar(B),o[O].add(m),o[C].add(m),o[N].add(m),c[O].add(g),c[C].add(g),c[N].add(g))}let E=this.groups;E.length===0&&(E=[{start:0,count:e.count}]);for(let O=0,C=E.length;O<C;++O){const N=E[O],B=N.start,X=N.count;for(let D=B,G=B+X;D<G;D+=3)v(e.getX(D+0),e.getX(D+1),e.getX(D+2))}const y=new I,R=new I,w=new I,_=new I;function b(O){w.fromBufferAttribute(s,O),_.copy(w);const C=o[O];y.copy(C),y.sub(w.multiplyScalar(w.dot(C))).normalize(),R.crossVectors(_,C);const B=R.dot(c[O])<0?-1:1;a.setXYZW(O,y.x,y.y,y.z,B)}for(let O=0,C=n.count;O<C;++O)l[O]&&b(O);this._transformed=!0}computeVertexNormals(){const e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new gn(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let u=0,d=n.count;u<d;u++)n.setXYZ(u,0,0,0);const s=new I,r=new I,a=new I,o=new I,c=new I,l=new I,h=new I,f=new I;if(e)for(let u=0,d=e.count;u<d;u+=3){const p=e.getX(u+0),x=e.getX(u+1),m=e.getX(u+2);s.fromBufferAttribute(t,p),r.fromBufferAttribute(t,x),a.fromBufferAttribute(t,m),h.subVectors(a,r),f.subVectors(s,r),h.cross(f),o.fromBufferAttribute(n,p),c.fromBufferAttribute(n,x),l.fromBufferAttribute(n,m),o.add(h),c.add(h),l.add(h),n.setXYZ(p,o.x,o.y,o.z),n.setXYZ(x,c.x,c.y,c.z),n.setXYZ(m,l.x,l.y,l.z)}else for(let u=0,d=t.count;u<d;u+=3)s.fromBufferAttribute(t,u+0),r.fromBufferAttribute(t,u+1),a.fromBufferAttribute(t,u+2),h.subVectors(a,r),f.subVectors(s,r),h.cross(f),n.setXYZ(u+0,h.x,h.y,h.z),n.setXYZ(u+1,h.x,h.y,h.z),n.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)qt.fromBufferAttribute(e,t),qt.normalize(),e.setXYZ(t,qt.x,qt.y,qt.z)}toNonIndexed(){function e(o,c){const l=o.array,h=o.itemSize,f=o.normalized,u=new l.constructor(c.length*h);let d=0,p=0;for(let x=0,m=c.length;x<m;x++){o.isInterleavedBufferAttribute?d=c[x]*o.data.stride+o.offset:d=c[x]*h;for(let g=0;g<h;g++)u[p++]=l[d++]}return new gn(u,h,f)}if(this.index===null)return We("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const t=new Ut,n=this.index.array,s=this.attributes;for(const o in s){const c=s[o],l=e(c,n);t.setAttribute(o,l)}const r=this.morphAttributes;for(const o in r){const c=[],l=r[o];for(let h=0,f=l.length;h<f;h++){const u=l[h],d=e(u,n);c.push(d)}t.morphAttributes[o]=c}t.morphTargetsRelative=this.morphTargetsRelative;const a=this.groups;for(let o=0,c=a.length;o<c;o++){const l=a[o];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){const e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){const c=this.parameters;for(const l in c)c[l]!==void 0&&(e[l]=c[l]);return e}e.data={attributes:{}};const t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});const n=this.attributes;for(const c in n){const l=n[c];e.data.attributes[c]=l.toJSON(e.data)}const s={};let r=!1;for(const c in this.morphAttributes){const l=this.morphAttributes[c],h=[];for(let f=0,u=l.length;f<u;f++){const d=l[f];h.push(d.toJSON(e.data))}h.length>0&&(s[c]=h,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);const a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));const o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const t={};this.name=e.name;const n=e.index;n!==null&&this.setIndex(n.clone());const s=e.attributes;for(const l in s){const h=s[l];this.setAttribute(l,h.clone(t))}const r=e.morphAttributes;for(const l in r){const h=[],f=r[l];for(let u=0,d=f.length;u<d;u++)h.push(f[u].clone(t));this.morphAttributes[l]=h}this.morphTargetsRelative=e.morphTargetsRelative;const a=e.groups;for(let l=0,h=a.length;l<h;l++){const f=a[l];this.addGroup(f.start,f.count,f.materialIndex)}const o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());const c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}}class gd{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=sh,this.updateRanges=[],this.version=0,this.uuid=gi()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let s=0,r=this.stride;s<r;s++)this.array[e+s]=t.array[n+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});const t=Il(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=this.array.slice(0).buffer);const n=new this.array.constructor(e.arrayBuffers[t]),s=new this.constructor(n,this.stride);return s.setUsage(this.usage),s}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});const t=Il(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=Array.from(new Uint32Array(this.array.slice(0).buffer)));const n={uuid:this.uuid,buffer:t,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}}function Il(i){return i.buffer._uuid===void 0&&(i.buffer._uuid=gi()),i.byteOffset===0&&i.byteLength===i.buffer.byteLength?i.buffer._uuid:i.buffer._uuid+":"+i.byteOffset+":"+i.byteLength}const rn=new I;class Fr{constructor(e,t,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=s,this._normalizationScale=e!==void 0?Wr(e.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)rn.fromBufferAttribute(this,t),rn.applyMatrix4(e),this.setXYZ(t,rn.x,rn.y,rn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)rn.fromBufferAttribute(this,t),rn.applyNormalMatrix(e),this.setXYZ(t,rn.x,rn.y,rn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)rn.fromBufferAttribute(this,t),rn.transformDirection(e),this.setXYZ(t,rn.x,rn.y,rn.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=this._denormalize(t)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=this._denormalize(t)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=this._denormalize(t)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=this._denormalize(t)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this.data.array[e+3]=r,this}clone(e){if(e===void 0){Ur("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let n=0;n<this.count;n++){const s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return new gn(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new Fr(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){Ur("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let n=0;n<this.count;n++){const s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(e){const t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):ah(e,this.data.array)}_normalize(e){const t=this._normalizationScale;return t!==void 0?Math.round(e*t):oh(e,this.data.array)}}const Ma=new I,_d=new I,xd=new qe;class ci{constructor(e=new I(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){const s=Ma.subVectors(n,t).cross(_d.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){const s=e.delta(Ma),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;const a=-(e.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(s,a)}intersectsLine(e){const t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){const n=t||xd.getNormalMatrix(e),s=this.coplanarPoint(Ma).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}}let vd=0;class Ii extends Pi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:vd++}),this.uuid=gi(),this.name="",this.type="Material",this.blending=Ti,this.side=Ai,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Bc,this.blendDst=kc,this.blendEquation=Ji,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ye(0,0,0),this.blendAlpha=0,this.depthFunc=Rs,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Gu,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=ea,this.stencilZFail=ea,this.stencilZPass=ea,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const t in e){const n=e[t];if(n===void 0){We(`Material: parameter '${t}' has value of undefined.`);continue}const s=this[t];if(s===void 0){We(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){const t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});const n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){const a=[];for(const o in r){const c=r[o];delete c.metadata,a.push(c)}return a}if(t){const r=s(e.textures),a=s(e.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new Ye().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(n=>new ci().fromJSON(n))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let n=e.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new he().fromArray(n)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new he().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const t=e.clippingPlanes;let n=null;if(t!==null){const s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}}class Fo extends Ii{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Ye(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}let Wi;const gs=new I,Xi=new I,Yi=new I,qi=new he,_s=new he,fh=new bt,Js=new I,xs=new I,$s=new I,Dl=new he,Sa=new he,Nl=new he;class ph extends Ht{constructor(e=new Fo){if(super(),this.isSprite=!0,this.type="Sprite",Wi===void 0){Wi=new Ut;const t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new gd(t,5);Wi.setIndex([0,1,2,0,2,3]),Wi.setAttribute("position",new Fr(n,3,0,!1)),Wi.setAttribute("uv",new Fr(n,2,3,!1))}this.geometry=Wi,this.material=e,this.center=new he(.5,.5),this.count=1}intersectsFrustum(e){return e.intersectsSprite(this)}raycast(e,t){e.camera===null&&mt('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Xi.setFromMatrixScale(this.matrixWorld),fh.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),Yi.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Xi.multiplyScalar(-Yi.z);const n=this.material.rotation;let s,r;n!==0&&(r=Math.cos(n),s=Math.sin(n));const a=this.center;Qs(Js.set(-.5,-.5,0),Yi,a,Xi,s,r),Qs(xs.set(.5,-.5,0),Yi,a,Xi,s,r),Qs($s.set(.5,.5,0),Yi,a,Xi,s,r),Dl.set(0,0),Sa.set(1,0),Nl.set(1,1);let o=e.ray.intersectTriangle(Js,xs,$s,!1,gs);if(o===null&&(Qs(xs.set(-.5,.5,0),Yi,a,Xi,s,r),Sa.set(0,1),o=e.ray.intersectTriangle(Js,$s,xs,!1,gs),o===null))return;const c=e.ray.origin.distanceTo(gs);c<e.near||c>e.far||t.push({distance:c,point:gs.clone(),uv:Mn.getInterpolation(gs,Js,xs,$s,Dl,Sa,Nl,new he),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}toJSON(e){const t=super.toJSON(e);return t.object.center=this.center.toArray(),t}}function Qs(i,e,t,n,s,r){qi.subVectors(i,t).addScalar(.5).multiply(n),s!==void 0?(_s.x=r*qi.x-s*qi.y,_s.y=s*qi.x+r*qi.y):_s.copy(qi),i.copy(e),i.x+=_s.x,i.y+=_s.y,i.applyMatrix4(fh)}const Kn=new I,ya=new I,js=new I,er=new I;class mh{constructor(e=new I,t=new I(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Kn)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);const n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const t=Kn.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Kn.copy(this.origin).addScaledVector(this.direction,t),Kn.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){ya.copy(e).add(t).multiplyScalar(.5),js.copy(t).sub(e).normalize(),er.copy(this.origin).sub(ya);const r=e.distanceTo(t)*.5,a=-this.direction.dot(js),o=er.dot(this.direction),c=-er.dot(js),l=er.lengthSq(),h=Math.abs(1-a*a);let f,u,d,p;if(h>0)if(f=a*c-o,u=a*o-c,p=r*h,f>=0)if(u>=-p)if(u<=p){const x=1/h;f*=x,u*=x,d=f*(f+a*u+2*o)+u*(a*f+u+2*c)+l}else u=r,f=Math.max(0,-(a*u+o)),d=-f*f+u*(u+2*c)+l;else u=-r,f=Math.max(0,-(a*u+o)),d=-f*f+u*(u+2*c)+l;else u<=-p?(f=Math.max(0,-(-a*r+o)),u=f>0?-r:Math.min(Math.max(-r,-c),r),d=-f*f+u*(u+2*c)+l):u<=p?(f=0,u=Math.min(Math.max(-r,-c),r),d=u*(u+2*c)+l):(f=Math.max(0,-(a*r+o)),u=f>0?r:Math.min(Math.max(-r,-c),r),d=-f*f+u*(u+2*c)+l);else u=a>0?-r:r,f=Math.max(0,-(a*u+o)),d=-f*f+u*(u+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,f),s&&s.copy(ya).addScaledVector(js,u),d}intersectSphere(e,t){if(e.radius<0)return null;Kn.subVectors(e.center,this.origin);const n=Kn.dot(this.direction),s=Kn.dot(Kn)-n*n,r=e.radius*e.radius;if(s>r)return null;const a=Math.sqrt(r-s),o=n-a,c=n+a;return c<0?null:o<0?this.at(c,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){const n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){const t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,a,o,c;const l=1/this.direction.x,h=1/this.direction.y,f=1/this.direction.z,u=this.origin;return l>=0?(n=(e.min.x-u.x)*l,s=(e.max.x-u.x)*l):(n=(e.max.x-u.x)*l,s=(e.min.x-u.x)*l),h>=0?(r=(e.min.y-u.y)*h,a=(e.max.y-u.y)*h):(r=(e.max.y-u.y)*h,a=(e.min.y-u.y)*h),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),f>=0?(o=(e.min.z-u.z)*f,c=(e.max.z-u.z)*f):(o=(e.max.z-u.z)*f,c=(e.min.z-u.z)*f),n>c||o>s)||((o>n||n!==n)&&(n=o),(c<s||s!==s)&&(s=c),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,Kn)!==null}intersectTriangle(e,t,n,s,r){const a=this.origin,o=this.direction,c=o.x,l=o.y,h=o.z,f=e.x-a.x,u=e.y-a.y,d=e.z-a.z,p=t.x-a.x,x=t.y-a.y,m=t.z-a.z,g=n.x-a.x,v=n.y-a.y,E=n.z-a.z,y=Math.abs(c),R=Math.abs(l),w=Math.abs(h);let _,b,O,C,N,B,X,D,G,q,k,se;if(y>=R&&y>=w?(O=c,B=f,G=p,se=g,c>=0?(_=l,b=h,C=u,N=d,X=x,D=m,q=v,k=E):(_=h,b=l,C=d,N=u,X=m,D=x,q=E,k=v)):R>=w?(O=l,B=u,G=x,se=v,l>=0?(_=h,b=c,C=d,N=f,X=m,D=p,q=E,k=g):(_=c,b=h,C=f,N=d,X=p,D=m,q=g,k=E)):(O=h,B=d,G=m,se=E,h>=0?(_=c,b=l,C=f,N=u,X=p,D=x,q=g,k=v):(_=l,b=c,C=u,N=f,X=x,D=p,q=v,k=g)),O===0)return null;const Z=_/O,ee=b/O,ie=1/O,ce=C-Z*B,He=N-ee*B,J=X-Z*G,ye=D-ee*G,Le=q-Z*se,Be=k-ee*se,be=Le*ye-Be*J,ke=ce*Be-He*Le,wt=J*He-ye*ce;if(s){if(be<0||ke<0||wt<0)return null}else if((be<0||ke<0||wt<0)&&(be>0||ke>0||wt>0))return null;const Ve=be+ke+wt;if(Ve===0)return null;const nt=ie*(be*B+ke*G+wt*se);return(Ve>0?nt<0:nt>0)?null:this.at(nt/Ve,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class pi extends Ii{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ye(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Bn,this.combine=zc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const Ul=new bt,yi=new mh,tr=new Xr,Fl=new I,nr=new I,ir=new I,sr=new I,ba=new I,rr=new I,Ol=new I,ar=new I;class xt extends Ht{constructor(e=new Ut,t=new pi){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){const o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){const n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;t.fromBufferAttribute(s,e);const o=this.morphTargetInfluences;if(r&&o){rr.set(0,0,0);for(let c=0,l=r.length;c<l;c++){const h=o[c],f=r[c];h!==0&&(ba.fromBufferAttribute(f,e),a?rr.addScaledVector(ba,h):rr.addScaledVector(ba.sub(t),h))}t.add(rr)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){const n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),tr.copy(n.boundingSphere),tr.applyMatrix4(r),yi.copy(e.ray).recast(e.near),!(tr.containsPoint(yi.origin)===!1&&(yi.intersectSphere(tr,Fl)===null||yi.origin.distanceToSquared(Fl)>(e.far-e.near)**2))&&(Ul.copy(r).invert(),yi.copy(e.ray).applyMatrix4(Ul),!(n.boundingBox!==null&&yi.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,yi)))}_computeIntersections(e,t,n){let s;const r=this.geometry,a=this.material,o=r.index,c=r.attributes.position,l=r.attributes.uv,h=r.attributes.uv1,f=r.attributes.normal,u=r.groups,d=r.drawRange;if(o!==null)if(Array.isArray(a))for(let p=0,x=u.length;p<x;p++){const m=u[p],g=a[m.materialIndex],v=Math.max(m.start,d.start),E=Math.min(o.count,Math.min(m.start+m.count,d.start+d.count));for(let y=v,R=E;y<R;y+=3){const w=o.getX(y),_=o.getX(y+1),b=o.getX(y+2);s=or(this,g,e,n,l,h,f,w,_,b),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{const p=Math.max(0,d.start),x=Math.min(o.count,d.start+d.count);for(let m=p,g=x;m<g;m+=3){const v=o.getX(m),E=o.getX(m+1),y=o.getX(m+2);s=or(this,a,e,n,l,h,f,v,E,y),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}else if(c!==void 0)if(Array.isArray(a))for(let p=0,x=u.length;p<x;p++){const m=u[p],g=a[m.materialIndex],v=Math.max(m.start,d.start),E=Math.min(c.count,Math.min(m.start+m.count,d.start+d.count));for(let y=v,R=E;y<R;y+=3){const w=y,_=y+1,b=y+2;s=or(this,g,e,n,l,h,f,w,_,b),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{const p=Math.max(0,d.start),x=Math.min(c.count,d.start+d.count);for(let m=p,g=x;m<g;m+=3){const v=m,E=m+1,y=m+2;s=or(this,a,e,n,l,h,f,v,E,y),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}}}function Md(i,e,t,n,s,r,a,o){let c;if(e.side===hn?c=n.intersectTriangle(a,r,s,!0,o):c=n.intersectTriangle(s,r,a,e.side===Ai,o),c===null)return null;ar.copy(o),ar.applyMatrix4(i.matrixWorld);const l=t.ray.origin.distanceTo(ar);return l<t.near||l>t.far?null:{distance:l,point:ar.clone(),object:i}}function or(i,e,t,n,s,r,a,o,c,l){i.getVertexPosition(o,nr),i.getVertexPosition(c,ir),i.getVertexPosition(l,sr);const h=Md(i,e,t,n,nr,ir,sr,Ol);if(h){const f=new I;Mn.getBarycoord(Ol,nr,ir,sr,f),s&&(h.uv=Mn.getInterpolatedAttribute(s,o,c,l,f,new he)),r&&(h.uv1=Mn.getInterpolatedAttribute(r,o,c,l,f,new he)),a&&(h.normal=Mn.getInterpolatedAttribute(a,o,c,l,f,new I),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));const u={a:o,b:c,c:l,normal:new I,materialIndex:0};Mn.getNormal(nr,ir,sr,u.normal),h.face=u,h.barycoord=f}return h}class Sd extends nn{constructor(e=null,t=1,n=1,s,r,a,o,c,l=$t,h=$t,f,u){super(null,a,o,c,l,h,s,r,f,u),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}const bi=new Xr,yd=new he(.5,.5),lr=new I;class Is{constructor(e=new ci,t=new ci,n=new ci,s=new ci,r=new ci,a=new ci){this.planes=[e,t,n,s,r,a]}set(e,t,n,s,r,a){const o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(e){const t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=An,n=!1){const s=this.planes,r=e.elements,a=r[0],o=r[1],c=r[2],l=r[3],h=r[4],f=r[5],u=r[6],d=r[7],p=r[8],x=r[9],m=r[10],g=r[11],v=r[12],E=r[13],y=r[14],R=r[15];if(s[0].setComponents(l-a,d-h,g-p,R-v).normalize(),s[1].setComponents(l+a,d+h,g+p,R+v).normalize(),s[2].setComponents(l+o,d+f,g+x,R+E).normalize(),s[3].setComponents(l-o,d-f,g-x,R-E).normalize(),n)s[4].setComponents(c,u,m,y).normalize(),s[5].setComponents(l-c,d-u,g-m,R-y).normalize();else if(s[4].setComponents(l-c,d-u,g-m,R-y).normalize(),t===An)s[5].setComponents(l+c,d+u,g+m,R+y).normalize();else if(t===Ps)s[5].setComponents(c,u,m,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),bi.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),bi.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(bi)}intersectsSprite(e){bi.center.set(0,0,0);const t=yd.distanceTo(e.center);return bi.radius=.7071067811865476+t,bi.applyMatrix4(e.matrixWorld),this.intersectsSphere(bi)}intersectsSphere(e){const t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){const t=this.planes;for(let n=0;n<6;n++){const s=t[n];if(lr.x=s.normal.x>0?e.max.x:e.min.x,lr.y=s.normal.y>0?e.max.y:e.min.y,lr.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(lr)<0)return!1}return!0}containsPoint(e){const t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}const Bl=new bt;class Oo{constructor(){this.coordinateSystem=An,this._frustums=[],this._count=0}setFromArrayCamera(e){const t=e.cameras,n=this._frustums;for(let s=0;s<t.length;s++){const r=t[s];Bl.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new Is),n[s].setFromProjectionMatrix(Bl,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){const t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){const t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){const t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){const t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){const t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;const t=this._frustums,n=e._frustums;for(let s=0;s<e._count;s++)t[s]===void 0&&(t[s]=new Is),t[s].copy(n[s]);return this._count=e._count,this}clone(){return new Oo().copy(this)}}class Bo extends Ii{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Ye(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}const kl=new bt,xo=new mh,cr=new Xr,hr=new I;class gh extends Ht{constructor(e=new Ut,t=new Bo){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){const n=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),cr.copy(n.boundingSphere),cr.applyMatrix4(s),cr.radius+=r,e.ray.intersectsSphere(cr)===!1)return;kl.copy(s).invert(),xo.copy(e.ray).applyMatrix4(kl);const o=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=o*o,l=n.index,f=n.attributes.position;if(l!==null){const u=Math.max(0,a.start),d=Math.min(l.count,a.start+a.count);for(let p=u,x=d;p<x;p++){const m=l.getX(p);hr.fromBufferAttribute(f,m),zl(hr,m,c,s,e,t,this)}}else{const u=Math.max(0,a.start),d=Math.min(f.count,a.start+a.count);for(let p=u,x=d;p<x;p++)hr.fromBufferAttribute(f,p),zl(hr,p,c,s,e,t,this)}}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){const o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}}function zl(i,e,t,n,s,r,a){const o=xo.distanceSqToPoint(i);if(o<t){const c=new I;xo.closestPointToPoint(i,c),c.applyMatrix4(n);const l=s.ray.origin.distanceTo(c);if(l<s.near||l>s.far)return;r.push({distance:l,distanceToRay:Math.sqrt(o),point:c,index:e,face:null,faceIndex:null,barycoord:null,object:a})}}class _h extends nn{constructor(e=[],t=ts,n,s,r,a,o,c,l,h){super(e,t,n,s,r,a,o,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class bd extends nn{constructor(e,t,n,s,r,a,o,c,l){super(e,t,n,s,r,a,o,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}}class is extends nn{constructor(e,t,n=Fn,s,r,a,o=$t,c=$t,l,h=fi,f=1){if(h!==fi&&h!==di)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const u={width:e,height:t,depth:f};super(u,s,r,a,o,c,h,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new No(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){const t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}}class xh extends is{constructor(e,t=Fn,n=ts,s,r,a=$t,o=$t,c,l=fi){const h={width:e,height:e,depth:1},f=[h,h,h,h,h,h];super(e,e,t,n,s,r,a,o,c,l),this.image=f,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}}class vh extends nn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}}class Di extends Ut{constructor(e=1,t=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};const o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);const c=[],l=[],h=[],f=[];let u=0,d=0;p("z","y","x",-1,-1,n,t,e,a,r,0),p("z","y","x",1,-1,n,t,-e,a,r,1),p("x","z","y",1,1,e,n,t,s,a,2),p("x","z","y",1,-1,e,n,-t,s,a,3),p("x","y","z",1,-1,e,t,n,s,r,4),p("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(c),this.setAttribute("position",new ft(l,3)),this.setAttribute("normal",new ft(h,3)),this.setAttribute("uv",new ft(f,2));function p(x,m,g,v,E,y,R,w,_,b,O){const C=y/_,N=R/b,B=y/2,X=R/2,D=w/2,G=_+1,q=b+1;let k=0,se=0;const Z=new I;for(let ee=0;ee<q;ee++){const ie=ee*N-X;for(let ce=0;ce<G;ce++){const He=ce*C-B;Z[x]=He*v,Z[m]=ie*E,Z[g]=D,l.push(Z.x,Z.y,Z.z),Z[x]=0,Z[m]=0,Z[g]=w>0?1:-1,h.push(Z.x,Z.y,Z.z),f.push(ce/_),f.push(1-ee/b),k+=1}}for(let ee=0;ee<b;ee++)for(let ie=0;ie<_;ie++){const ce=u+ie+G*ee,He=u+ie+G*(ee+1),J=u+(ie+1)+G*(ee+1),ye=u+(ie+1)+G*ee;c.push(ce,He,ye),c.push(He,J,ye),se+=6}o.addGroup(d,se,O),d+=se,u+=k}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Di(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}class ko extends Ut{constructor(e=1,t=1,n=4,s=8,r=1){super(),this.type="CapsuleGeometry",this.parameters={radius:e,height:t,capSegments:n,radialSegments:s,heightSegments:r},t=Math.max(0,t),n=Math.max(1,Math.floor(n)),s=Math.max(3,Math.floor(s)),r=Math.max(1,Math.floor(r));const a=[],o=[],c=[],l=[],h=t/2,f=Math.PI/2*e,u=t,d=2*f+u,p=n*2+r,x=s+1,m=new I,g=new I;for(let v=0;v<=p;v++){let E=0,y=0,R=0,w=0;if(v<=n){const O=v/n,C=O*Math.PI/2;y=-h-e*Math.cos(C),R=e*Math.sin(C),w=-e*Math.cos(C),E=O*f}else if(v<=n+r){const O=(v-n)/r;y=-h+O*t,R=e,w=0,E=f+O*u}else{const O=(v-n-r)/n,C=O*Math.PI/2;y=h+e*Math.sin(C),R=e*Math.cos(C),w=e*Math.sin(C),E=f+u+O*f}const _=Math.max(0,Math.min(1,E/d));let b=0;v===0?b=.5/s:v===p&&(b=-.5/s);for(let O=0;O<=s;O++){const C=O/s,N=C*Math.PI*2,B=Math.sin(N),X=Math.cos(N);g.x=-R*X,g.y=y,g.z=R*B,o.push(g.x,g.y,g.z),m.set(-R*X,w,R*B),m.normalize(),c.push(m.x,m.y,m.z),l.push(C+b,_)}if(v>0){const O=(v-1)*x;for(let C=0;C<s;C++){const N=O+C,B=O+C+1,X=v*x+C,D=v*x+C+1;a.push(N,B,X),a.push(B,D,X)}}}this.setIndex(a),this.setAttribute("position",new ft(o,3)),this.setAttribute("normal",new ft(c,3)),this.setAttribute("uv",new ft(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new ko(e.radius,e.height,e.capSegments,e.radialSegments,e.heightSegments)}}class zo extends Ut{constructor(e=1,t=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:s},t=Math.max(3,t);const r=[],a=[],o=[],c=[],l=new I,h=new he;a.push(0,0,0),o.push(0,0,1),c.push(.5,.5);for(let f=0,u=3;f<=t;f++,u+=3){const d=n+f/t*s;l.x=e*Math.cos(d),l.y=e*Math.sin(d),a.push(l.x,l.y,l.z),o.push(0,0,1),h.x=(a[u]/e+1)/2,h.y=(a[u+1]/e+1)/2,c.push(h.x,h.y)}for(let f=1;f<=t;f++)r.push(f,f+1,0);this.setIndex(r),this.setAttribute("position",new ft(a,3)),this.setAttribute("normal",new ft(o,3)),this.setAttribute("uv",new ft(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new zo(e.radius,e.segments,e.thetaStart,e.thetaLength)}}class on extends Ut{constructor(e=1,t=1,n=1,s=32,r=1,a=!1,o=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:c};const l=this;s=Math.floor(s),r=Math.floor(r);const h=[],f=[],u=[],d=[];let p=0;const x=[],m=n/2;let g=0;v(),a===!1&&(e>0&&E(!0),t>0&&E(!1)),this.setIndex(h),this.setAttribute("position",new ft(f,3)),this.setAttribute("normal",new ft(u,3)),this.setAttribute("uv",new ft(d,2));function v(){const y=new I,R=new I;let w=0;const _=(t-e)/n;for(let b=0;b<=r;b++){const O=[],C=b/r,N=C*(t-e)+e;for(let B=0;B<=s;B++){const X=B/s,D=X*c+o,G=Math.sin(D),q=Math.cos(D);R.x=N*G,R.y=-C*n+m,R.z=N*q,f.push(R.x,R.y,R.z),y.set(G,_,q).normalize(),u.push(y.x,y.y,y.z),d.push(X,1-C),O.push(p++)}x.push(O)}for(let b=0;b<s;b++)for(let O=0;O<r;O++){const C=x[O][b],N=x[O+1][b],B=x[O+1][b+1],X=x[O][b+1];(e>0||O!==0)&&(h.push(C,N,X),w+=3),(t>0||O!==r-1)&&(h.push(N,B,X),w+=3)}l.addGroup(g,w,0),g+=w}function E(y){const R=p,w=new he,_=new I;let b=0;const O=y===!0?e:t,C=y===!0?1:-1;for(let B=1;B<=s;B++)f.push(0,m*C,0),u.push(0,C,0),d.push(.5,.5),p++;const N=p;for(let B=0;B<=s;B++){const D=B/s*c+o,G=Math.cos(D),q=Math.sin(D);_.x=O*q,_.y=m*C,_.z=O*G,f.push(_.x,_.y,_.z),u.push(0,C,0),w.x=G*.5+.5,w.y=q*.5*C+.5,d.push(w.x,w.y),p++}for(let B=0;B<s;B++){const X=R+B,D=N+B;y===!0?h.push(D,D+1,X):h.push(D+1,D,X),b+=3}l.addGroup(g,b,y===!0?1:2),g+=b}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new on(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class Gn{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){We("Curve: .getPoint() not implemented.")}getPointAt(e,t){const n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){const t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){const t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){const e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const t=[];let n,s=this.getPoint(0),r=0;t.push(0);for(let a=1;a<=e;a++)n=this.getPoint(a/e),r+=n.distanceTo(s),t.push(r),s=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){const n=this.getLengths();let s=0;const r=n.length;let a;t?a=t:a=e*n[r-1];let o=0,c=r-1,l;for(;o<=c;)if(s=Math.floor(o+(c-o)/2),l=n[s]-a,l<0)o=s+1;else if(l>0)c=s-1;else{c=s;break}if(s=c,n[s]===a)return s/(r-1);const h=n[s],u=n[s+1]-h,d=(a-h)/u;return(s+d)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);const a=this.getPoint(s),o=this.getPoint(r),c=t||(a.isVector2?new he:new I);return c.copy(o).sub(a).normalize(),c}getTangentAt(e,t){const n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){const n=new I,s=[],r=[],a=[],o=new I,c=new bt;for(let d=0;d<=e;d++){const p=d/e;s[d]=this.getTangentAt(p,new I)}r[0]=new I,a[0]=new I;let l=Number.MAX_VALUE;const h=Math.abs(s[0].x),f=Math.abs(s[0].y),u=Math.abs(s[0].z);h<=l&&(l=h,n.set(1,0,0)),f<=l&&(l=f,n.set(0,1,0)),u<=l&&n.set(0,0,1),o.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let d=1;d<=e;d++){if(r[d]=r[d-1].clone(),a[d]=a[d-1].clone(),o.crossVectors(s[d-1],s[d]),o.length()>Number.EPSILON){o.normalize();const p=Math.acos(lt(s[d-1].dot(s[d]),-1,1));r[d].applyMatrix4(c.makeRotationAxis(o,p))}a[d].crossVectors(s[d],r[d])}if(t===!0){let d=Math.acos(lt(r[0].dot(r[e]),-1,1));d/=e,s[0].dot(o.crossVectors(r[0],r[e]))>0&&(d=-d);for(let p=1;p<=e;p++)r[p].applyMatrix4(c.makeRotationAxis(s[p],d*p)),a[p].crossVectors(s[p],r[p])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){const e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}}class Go extends Gn{constructor(e=0,t=0,n=1,s=1,r=0,a=Math.PI*2,o=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=c}getPoint(e,t=new he){const n=t,s=Math.PI*2;let r=this.aEndAngle-this.aStartAngle;const a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);const o=this.aStartAngle+e*r;let c=this.aX+this.xRadius*Math.cos(o),l=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){const h=Math.cos(this.aRotation),f=Math.sin(this.aRotation),u=c-this.aX,d=l-this.aY;c=u*h-d*f+this.aX,l=u*f+d*h+this.aY}return n.set(c,l)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){const e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}}class Ed extends Go{constructor(e,t,n,s,r,a){super(e,t,n,n,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}}function Ho(){let i=0,e=0,t=0,n=0;function s(r,a,o,c){i=r,e=o,t=-3*r+3*a-2*o-c,n=2*r-2*a+o+c}return{initCatmullRom:function(r,a,o,c,l){s(a,o,l*(o-r),l*(c-a))},initNonuniformCatmullRom:function(r,a,o,c,l,h,f){let u=(a-r)/l-(o-r)/(l+h)+(o-a)/h,d=(o-a)/h-(c-a)/(h+f)+(c-o)/f;u*=h,d*=h,s(a,o,u,d)},calc:function(r){const a=r*r,o=a*r;return i+e*r+t*a+n*o}}}const Gl=new I,Hl=new I,Ea=new Ho,Ta=new Ho,wa=new Ho;class Mh extends Gn{constructor(e=[],t=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=s}getPoint(e,t=new I){const n=t,s=this.points,r=s.length,a=(r-(this.closed?0:1))*e;let o=Math.floor(a),c=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:c===0&&o===r-1&&(o=r-2,c=1);let l,h;this.closed||o>0?l=s[(o-1)%r]:(Hl.subVectors(s[0],s[1]).add(s[0]),l=Hl);const f=s[o%r],u=s[(o+1)%r];if(this.closed||o+2<r?h=s[(o+2)%r]:(Gl.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=Gl),this.curveType==="centripetal"||this.curveType==="chordal"){const d=this.curveType==="chordal"?.5:.25;let p=Math.pow(l.distanceToSquared(f),d),x=Math.pow(f.distanceToSquared(u),d),m=Math.pow(u.distanceToSquared(h),d);x<1e-4&&(x=1),p<1e-4&&(p=x),m<1e-4&&(m=x),Ea.initNonuniformCatmullRom(l.x,f.x,u.x,h.x,p,x,m),Ta.initNonuniformCatmullRom(l.y,f.y,u.y,h.y,p,x,m),wa.initNonuniformCatmullRom(l.z,f.z,u.z,h.z,p,x,m)}else this.curveType==="catmullrom"&&(Ea.initCatmullRom(l.x,f.x,u.x,h.x,this.tension),Ta.initCatmullRom(l.y,f.y,u.y,h.y,this.tension),wa.initCatmullRom(l.z,f.z,u.z,h.z,this.tension));return n.set(Ea.calc(c),Ta.calc(c),wa.calc(c)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){const s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const s=e.points[t];this.points.push(new I().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}}function Vl(i,e,t,n,s){const r=(n-e)*.5,a=(s-t)*.5,o=i*i,c=i*o;return(2*t-2*n+r+a)*c+(-3*t+3*n-2*r-a)*o+r*i+t}function Td(i,e){const t=1-i;return t*t*e}function wd(i,e){return 2*(1-i)*i*e}function Ad(i,e){return i*i*e}function Es(i,e,t,n){return Td(i,e)+wd(i,t)+Ad(i,n)}function Rd(i,e){const t=1-i;return t*t*t*e}function Cd(i,e){const t=1-i;return 3*t*t*i*e}function Ld(i,e){return 3*(1-i)*i*i*e}function Pd(i,e){return i*i*i*e}function Ts(i,e,t,n,s){return Rd(i,e)+Cd(i,t)+Ld(i,n)+Pd(i,s)}class Sh extends Gn{constructor(e=new he,t=new he,n=new he,s=new he){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new he){const n=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(Ts(e,s.x,r.x,a.x,o.x),Ts(e,s.y,r.y,a.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class Id extends Gn{constructor(e=new I,t=new I,n=new I,s=new I){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new I){const n=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(Ts(e,s.x,r.x,a.x,o.x),Ts(e,s.y,r.y,a.y,o.y),Ts(e,s.z,r.z,a.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class yh extends Gn{constructor(e=new he,t=new he){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new he){const n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new he){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class Dd extends Gn{constructor(e=new I,t=new I){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new I){const n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new I){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class bh extends Gn{constructor(e=new he,t=new he,n=new he){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new he){const n=t,s=this.v0,r=this.v1,a=this.v2;return n.set(Es(e,s.x,r.x,a.x),Es(e,s.y,r.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class Eh extends Gn{constructor(e=new I,t=new I,n=new I){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new I){const n=t,s=this.v0,r=this.v1,a=this.v2;return n.set(Es(e,s.x,r.x,a.x),Es(e,s.y,r.y,a.y),Es(e,s.z,r.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class Th extends Gn{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new he){const n=t,s=this.points,r=(s.length-1)*e,a=Math.floor(r),o=r-a,c=s[a===0?a:a-1],l=s[a],h=s[a>s.length-2?s.length-1:a+1],f=s[a>s.length-3?s.length-1:a+2];return n.set(Vl(o,c.x,l.x,h.x,f.x),Vl(o,c.y,l.y,h.y,f.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const s=e.points[t];this.points.push(s.clone())}return this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){const s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const s=e.points[t];this.points.push(new he().fromArray(s))}return this}}var Or=Object.freeze({__proto__:null,ArcCurve:Ed,CatmullRomCurve3:Mh,CubicBezierCurve:Sh,CubicBezierCurve3:Id,EllipseCurve:Go,LineCurve:yh,LineCurve3:Dd,QuadraticBezierCurve:bh,QuadraticBezierCurve3:Eh,SplineCurve:Th});class Nd extends Gn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(e){this.curves.push(e)}closePath(){const e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){const n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Or[n](t,e))}return this}getPoint(e,t){const n=e*this.getLength(),s=this.getCurveLengths();let r=0;for(;r<s.length;){if(s[r]>=n){const a=s[r]-n,o=this.curves[r],c=o.getLength(),l=c===0?0:1-a/c;return o.getPointAt(l,t)}r++}return null}getLength(){const e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const e=[];let t=0;for(let n=0,s=this.curves.length;n<s;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){const t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){const t=[];let n;for(let s=0,r=this.curves;s<r.length;s++){const a=r[s],o=a.isEllipseCurve?e*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,c=a.getPoints(o);for(let l=0;l<c.length;l++){const h=c[l];n&&n.equals(h)||(t.push(h),n=h)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){const s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this.cacheLengths=null,this}toJSON(){const e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){const s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){const s=e.curves[t];this.curves.push(new Or[s.type]().fromJSON(s))}return this.cacheLengths=null,this}}class Wl extends Nd{constructor(e){super(),this.type="Path",this.currentPoint=new he,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){const n=new yh(this.currentPoint.clone(),new he(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,s){const r=new bh(this.currentPoint.clone(),new he(e,t),new he(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(e,t,n,s,r,a){const o=new Sh(this.currentPoint.clone(),new he(e,t),new he(n,s),new he(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(e){const t=[this.currentPoint.clone()].concat(e),n=new Th(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,s,r,a){const o=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(e+o,t+c,n,s,r,a),this}absarc(e,t,n,s,r,a){return this.absellipse(e,t,n,n,s,r,a),this}ellipse(e,t,n,s,r,a,o,c){const l=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(e+l,t+h,n,s,r,a,o,c),this}absellipse(e,t,n,s,r,a,o,c){const l=new Go(e,t,n,s,r,a,o,c);if(this.curves.length>0){const f=l.getPoint(0);f.equals(this.currentPoint)||this.lineTo(f.x,f.y)}this.curves.push(l);const h=l.getPoint(1);return this.currentPoint.copy(h),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){const e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}}class wh extends Wl{constructor(e){super(e),this.uuid=gi(),this.type="Shape",this.holes=[]}getPointsHoles(e){const t=[];for(let n=0,s=this.holes.length;n<s;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){const s=e.holes[t];this.holes.push(s.clone())}return this}toJSON(){const e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){const s=this.holes[t];e.holes.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){const s=e.holes[t];this.holes.push(new Wl().fromJSON(s))}return this}}function Ud(i,e,t=2){const n=e&&e.length,s=n?e[0]*t:i.length;let r=Ah(i,0,s,t,!0);const a=[];if(!r||r.next===r.prev)return a;let o,c,l;if(n&&(r=zd(i,e,r,t)),i.length>80*t){o=i[0],c=i[1];let h=o,f=c;for(let u=t;u<s;u+=t){const d=i[u],p=i[u+1];d<o&&(o=d),p<c&&(c=p),d>h&&(h=d),p>f&&(f=p)}l=Math.max(h-o,f-c),l=l!==0?32767/l:0}return Ds(r,a,t,o,c,l,0),a}function Ah(i,e,t,n,s){let r;if(s===$d(i,e,t,n)>0)for(let a=e;a<t;a+=n)r=Xl(a/n|0,i[a],i[a+1],r);else for(let a=t-n;a>=e;a-=n)r=Xl(a/n|0,i[a],i[a+1],r);return r&&ss(r,r.next)&&(Us(r),r=r.next),r}function Ci(i,e){if(!i)return i;e||(e=i);let t=i,n;do if(n=!1,!t.steiner&&(ss(t,t.next)||Lt(t.prev,t,t.next)===0)){if(Us(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function Ds(i,e,t,n,s,r,a){if(!i)return;!a&&r&&Xd(i,n,s,r);let o=i;for(;i.prev!==i.next;){const c=i.prev,l=i.next;if(r?Od(i,n,s,r):Fd(i)){e.push(c.i,i.i,l.i),Us(i),i=l.next,o=l.next;continue}if(i=l,i===o){a?a===1?(i=Bd(Ci(i),e),Ds(i,e,t,n,s,r,2)):a===2&&kd(i,e,t,n,s,r):Ds(Ci(i),e,t,n,s,r,1);break}}}function Fd(i){const e=i.prev,t=i,n=i.next;if(Lt(e,t,n)>=0)return!1;const s=e.x,r=t.x,a=n.x,o=e.y,c=t.y,l=n.y,h=Math.min(s,r,a),f=Math.min(o,c,l),u=Math.max(s,r,a),d=Math.max(o,c,l);let p=n.next;for(;p!==e;){if(p.x>=h&&p.x<=u&&p.y>=f&&p.y<=d&&ys(s,o,r,c,a,l,p.x,p.y)&&Lt(p.prev,p,p.next)>=0)return!1;p=p.next}return!0}function Od(i,e,t,n){const s=i.prev,r=i,a=i.next;if(Lt(s,r,a)>=0)return!1;const o=s.x,c=r.x,l=a.x,h=s.y,f=r.y,u=a.y,d=Math.min(o,c,l),p=Math.min(h,f,u),x=Math.max(o,c,l),m=Math.max(h,f,u),g=vo(d,p,e,t,n),v=vo(x,m,e,t,n);let E=i.prevZ,y=i.nextZ;for(;E&&E.z>=g&&y&&y.z<=v;){if(E.x>=d&&E.x<=x&&E.y>=p&&E.y<=m&&E!==s&&E!==a&&ys(o,h,c,f,l,u,E.x,E.y)&&Lt(E.prev,E,E.next)>=0||(E=E.prevZ,y.x>=d&&y.x<=x&&y.y>=p&&y.y<=m&&y!==s&&y!==a&&ys(o,h,c,f,l,u,y.x,y.y)&&Lt(y.prev,y,y.next)>=0))return!1;y=y.nextZ}for(;E&&E.z>=g;){if(E.x>=d&&E.x<=x&&E.y>=p&&E.y<=m&&E!==s&&E!==a&&ys(o,h,c,f,l,u,E.x,E.y)&&Lt(E.prev,E,E.next)>=0)return!1;E=E.prevZ}for(;y&&y.z<=v;){if(y.x>=d&&y.x<=x&&y.y>=p&&y.y<=m&&y!==s&&y!==a&&ys(o,h,c,f,l,u,y.x,y.y)&&Lt(y.prev,y,y.next)>=0)return!1;y=y.nextZ}return!0}function Bd(i,e){let t=i;do{const n=t.prev,s=t.next.next;!ss(n,s)&&Ch(n,t,t.next,s)&&Ns(n,s)&&Ns(s,n)&&(e.push(n.i,t.i,s.i),Us(t),Us(t.next),t=i=s),t=t.next}while(t!==i);return Ci(t)}function kd(i,e,t,n,s,r){let a=i;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&Zd(a,o)){let c=Lh(a,o);a=Ci(a,a.next),c=Ci(c,c.next),Ds(a,e,t,n,s,r,0),Ds(c,e,t,n,s,r,0);return}o=o.next}a=a.next}while(a!==i)}function zd(i,e,t,n){const s=[];for(let r=0,a=e.length;r<a;r++){const o=e[r]*n,c=r<a-1?e[r+1]*n:i.length,l=Ah(i,o,c,n,!1);l===l.next&&(l.steiner=!0),s.push(qd(l))}s.sort(Gd);for(let r=0;r<s.length;r++)t=Hd(s[r],t);return t}function Gd(i,e){let t=i.x-e.x;if(t===0&&(t=i.y-e.y,t===0)){const n=(i.next.y-i.y)/(i.next.x-i.x),s=(e.next.y-e.y)/(e.next.x-e.x);t=n-s}return t}function Hd(i,e){const t=Vd(i,e);if(!t)return e;const n=Lh(t,i);return Ci(n,n.next),Ci(t,t.next)}function Vd(i,e){let t=e;const n=i.x,s=i.y;let r=-1/0,a;if(ss(i,t))return t;do{if(ss(i,t.next))return t.next;if(s<=t.y&&s>=t.next.y&&t.next.y!==t.y){const f=t.x+(s-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(f<=n&&f>r&&(r=f,a=t.x<t.next.x?t:t.next,f===n))return a}t=t.next}while(t!==e);if(!a)return null;const o=a,c=a.x,l=a.y;let h=1/0;t=a;do{if(n>=t.x&&t.x>=c&&n!==t.x&&Rh(s<l?n:r,s,c,l,s<l?r:n,s,t.x,t.y)){const f=Math.abs(s-t.y)/(n-t.x);Ns(t,i)&&(f<h||f===h&&(t.x>a.x||t.x===a.x&&Wd(a,t)))&&(a=t,h=f)}t=t.next}while(t!==o);return a}function Wd(i,e){return Lt(i.prev,i,e.prev)<0&&Lt(e.next,i,i.next)<0}function Xd(i,e,t,n){let s=i;do s.z===0&&(s.z=vo(s.x,s.y,e,t,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,Yd(s)}function Yd(i){let e,t=1;do{let n=i,s;i=null;let r=null;for(e=0;n;){e++;let a=n,o=0;for(let l=0;l<t&&(o++,a=a.nextZ,!!a);l++);let c=t;for(;o>0||c>0&&a;)o!==0&&(c===0||!a||n.z<=a.z)?(s=n,n=n.nextZ,o--):(s=a,a=a.nextZ,c--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=a}r.nextZ=null,t*=2}while(e>1);return i}function vo(i,e,t,n,s){return i=(i-t)*s|0,e=(e-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,i|e<<1}function qd(i){let e=i,t=i;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==i);return t}function Rh(i,e,t,n,s,r,a,o){return(s-a)*(e-o)>=(i-a)*(r-o)&&(i-a)*(n-o)>=(t-a)*(e-o)&&(t-a)*(r-o)>=(s-a)*(n-o)}function ys(i,e,t,n,s,r,a,o){return!(i===a&&e===o)&&Rh(i,e,t,n,s,r,a,o)}function Zd(i,e){return i.next.i!==e.i&&i.prev.i!==e.i&&!Kd(i,e)&&(Ns(i,e)&&Ns(e,i)&&Jd(i,e)&&(Lt(i.prev,i,e.prev)||Lt(i,e.prev,e))||ss(i,e)&&Lt(i.prev,i,i.next)>0&&Lt(e.prev,e,e.next)>0)}function Lt(i,e,t){return(e.y-i.y)*(t.x-e.x)-(e.x-i.x)*(t.y-e.y)}function ss(i,e){return i.x===e.x&&i.y===e.y}function Ch(i,e,t,n){const s=dr(Lt(i,e,t)),r=dr(Lt(i,e,n)),a=dr(Lt(t,n,i)),o=dr(Lt(t,n,e));return!!(s!==r&&a!==o||s===0&&ur(i,t,e)||r===0&&ur(i,n,e)||a===0&&ur(t,i,n)||o===0&&ur(t,e,n))}function ur(i,e,t){return e.x<=Math.max(i.x,t.x)&&e.x>=Math.min(i.x,t.x)&&e.y<=Math.max(i.y,t.y)&&e.y>=Math.min(i.y,t.y)}function dr(i){return i>0?1:i<0?-1:0}function Kd(i,e){let t=i;do{if(t.i!==i.i&&t.next.i!==i.i&&t.i!==e.i&&t.next.i!==e.i&&Ch(t,t.next,i,e))return!0;t=t.next}while(t!==i);return!1}function Ns(i,e){return Lt(i.prev,i,i.next)<0?Lt(i,e,i.next)>=0&&Lt(i,i.prev,e)>=0:Lt(i,e,i.prev)<0||Lt(i,i.next,e)<0}function Jd(i,e){let t=i,n=!1;const s=(i.x+e.x)/2,r=(i.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&s<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==i);return n}function Lh(i,e){const t=Mo(i.i,i.x,i.y),n=Mo(e.i,e.x,e.y),s=i.next,r=e.prev;return i.next=e,e.prev=i,t.next=s,s.prev=t,n.next=t,t.prev=n,r.next=n,n.prev=r,n}function Xl(i,e,t,n){const s=Mo(i,e,t);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function Us(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function Mo(i,e,t){return{i,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function $d(i,e,t,n){let s=0;for(let r=e,a=t-n;r<t;r+=n)s+=(i[a]-i[r])*(i[r+1]+i[a+1]),a=r;return s}class Qd{static triangulate(e,t,n=2){return Ud(e,t,n)}}class Qi{static area(e){const t=e.length;let n=0;for(let s=t-1,r=0;r<t;s=r++)n+=e[s].x*e[r].y-e[r].x*e[s].y;return n*.5}static isClockWise(e){return Qi.area(e)<0}static triangulateShape(e,t){const n=[],s=[],r=[];Yl(e),ql(n,e);let a=e.length;t.forEach(Yl);for(let c=0;c<t.length;c++)s.push(a),a+=t[c].length,ql(n,t[c]);const o=Qd.triangulate(n,s);for(let c=0;c<o.length;c+=3)r.push(o.slice(c,c+3));return r}}function Yl(i){const e=i.length;e>2&&i[e-1].equals(i[0])&&i.pop()}function ql(i,e){for(let t=0;t<e.length;t++)i.push(e[t].x),i.push(e[t].y)}class Vo extends Ut{constructor(e=new wh([new he(.5,.5),new he(-.5,.5),new he(-.5,-.5),new he(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];const n=this,s=[],r=[];for(let o=0,c=e.length;o<c;o++){const l=e[o];a(l)}this.setAttribute("position",new ft(s,3)),this.setAttribute("uv",new ft(r,2)),this.computeVertexNormals();function a(o){const c=[],l=t.curveSegments!==void 0?t.curveSegments:12,h=t.steps!==void 0?t.steps:1,f=t.depth!==void 0?t.depth:1;let u=t.bevelEnabled!==void 0?t.bevelEnabled:!0,d=t.bevelThickness!==void 0?t.bevelThickness:.2,p=t.bevelSize!==void 0?t.bevelSize:d-.1,x=t.bevelOffset!==void 0?t.bevelOffset:0,m=t.bevelSegments!==void 0?t.bevelSegments:3;const g=t.extrudePath,v=t.UVGenerator!==void 0?t.UVGenerator:jd;let E,y=!1,R,w,_,b;if(g){E=g.getSpacedPoints(h),y=!0,u=!1;const ne=g.isCatmullRomCurve3?g.closed:!1;R=g.computeFrenetFrames(h,ne),w=new I,_=new I,b=new I}u||(m=0,d=0,p=0,x=0);const O=o.extractPoints(l);let C=O.shape;const N=O.holes;if(!Qi.isClockWise(C)){C=C.reverse();for(let ne=0,pe=N.length;ne<pe;ne++){const ue=N[ne];Qi.isClockWise(ue)&&(N[ne]=ue.reverse())}}function X(ne){const ue=10000000000000001e-36;let Ce=ne[0];for(let Se=1;Se<=ne.length;Se++){const Ke=Se%ne.length,Ue=ne[Ke],ot=Ue.x-Ce.x,ct=Ue.y-Ce.y,gt=ot*ot+ct*ct,F=Math.max(Math.abs(Ue.x),Math.abs(Ue.y),Math.abs(Ce.x),Math.abs(Ce.y)),Ft=ue*F*F;if(gt<=Ft){ne.splice(Ke,1),Se--;continue}Ce=Ue}}X(C),N.forEach(X);const D=N.length,G=C;for(let ne=0;ne<D;ne++){const pe=N[ne];C=C.concat(pe)}function q(ne,pe,ue){return pe||mt("ExtrudeGeometry: vec does not exist"),ne.clone().addScaledVector(pe,ue)}const k=C.length;function se(ne,pe,ue){let Ce,Se,Ke;const Ue=ne.x-pe.x,ot=ne.y-pe.y,ct=ue.x-ne.x,gt=ue.y-ne.y,F=Ue*Ue+ot*ot,Ft=Ue*gt-ot*ct;if(Math.abs(Ft)>Number.EPSILON){const st=Math.sqrt(F),St=Math.sqrt(ct*ct+gt*gt),xe=pe.x-ot/st,Pt=pe.y+Ue/st,ze=ue.x-gt/St,Xe=ue.y+ct/St,T=((ze-xe)*gt-(Xe-Pt)*ct)/(Ue*gt-ot*ct);Ce=xe+Ue*T-ne.x,Se=Pt+ot*T-ne.y;const M=Ce*Ce+Se*Se;if(M<=2)return new he(Ce,Se);Ke=Math.sqrt(M/2)}else{let st=!1;Ue>Number.EPSILON?ct>Number.EPSILON&&(st=!0):Ue<-Number.EPSILON?ct<-Number.EPSILON&&(st=!0):Math.sign(ot)===Math.sign(gt)&&(st=!0),st?(Ce=-ot,Se=Ue,Ke=Math.sqrt(F)):(Ce=Ue,Se=ot,Ke=Math.sqrt(F/2))}return new he(Ce/Ke,Se/Ke)}const Z=[];for(let ne=0,pe=G.length,ue=pe-1,Ce=ne+1;ne<pe;ne++,ue++,Ce++)ue===pe&&(ue=0),Ce===pe&&(Ce=0),Z[ne]=se(G[ne],G[ue],G[Ce]);const ee=[];let ie,ce=Z.concat();for(let ne=0,pe=D;ne<pe;ne++){const ue=N[ne];ie=[];for(let Ce=0,Se=ue.length,Ke=Se-1,Ue=Ce+1;Ce<Se;Ce++,Ke++,Ue++)Ke===Se&&(Ke=0),Ue===Se&&(Ue=0),ie[Ce]=se(ue[Ce],ue[Ke],ue[Ue]);ee.push(ie),ce=ce.concat(ie)}let He;if(m===0)He=Qi.triangulateShape(G,N);else{const ne=[],pe=[];for(let ue=0;ue<m;ue++){const Ce=ue/m,Se=d*Math.cos(Ce*Math.PI/2),Ke=p*Math.sin(Ce*Math.PI/2)+x;for(let Ue=0,ot=G.length;Ue<ot;Ue++){const ct=q(G[Ue],Z[Ue],Ke);ke(ct.x,ct.y,-Se),Ce===0&&ne.push(ct)}for(let Ue=0,ot=D;Ue<ot;Ue++){const ct=N[Ue];ie=ee[Ue];const gt=[];for(let F=0,Ft=ct.length;F<Ft;F++){const st=q(ct[F],ie[F],Ke);ke(st.x,st.y,-Se),Ce===0&&gt.push(st)}Ce===0&&pe.push(gt)}}He=Qi.triangulateShape(ne,pe)}const J=He.length,ye=p+x;for(let ne=0;ne<k;ne++){const pe=u?q(C[ne],ce[ne],ye):C[ne];y?(_.copy(R.normals[0]).multiplyScalar(pe.x),w.copy(R.binormals[0]).multiplyScalar(pe.y),b.copy(E[0]).add(_).add(w),ke(b.x,b.y,b.z)):ke(pe.x,pe.y,0)}for(let ne=1;ne<=h;ne++)for(let pe=0;pe<k;pe++){const ue=u?q(C[pe],ce[pe],ye):C[pe];y?(_.copy(R.normals[ne]).multiplyScalar(ue.x),w.copy(R.binormals[ne]).multiplyScalar(ue.y),b.copy(E[ne]).add(_).add(w),ke(b.x,b.y,b.z)):ke(ue.x,ue.y,f/h*ne)}for(let ne=m-1;ne>=0;ne--){const pe=ne/m,ue=d*Math.cos(pe*Math.PI/2),Ce=p*Math.sin(pe*Math.PI/2)+x;for(let Se=0,Ke=G.length;Se<Ke;Se++){const Ue=q(G[Se],Z[Se],Ce);ke(Ue.x,Ue.y,f+ue)}for(let Se=0,Ke=N.length;Se<Ke;Se++){const Ue=N[Se];ie=ee[Se];for(let ot=0,ct=Ue.length;ot<ct;ot++){const gt=q(Ue[ot],ie[ot],Ce);y?ke(gt.x,gt.y+E[h-1].y,E[h-1].x+ue):ke(gt.x,gt.y,f+ue)}}}Le(),Be();function Le(){const ne=s.length/3;if(u){let pe=0,ue=k*pe;for(let Ce=0;Ce<J;Ce++){const Se=He[Ce];wt(Se[2]+ue,Se[1]+ue,Se[0]+ue)}pe=h+m*2,ue=k*pe;for(let Ce=0;Ce<J;Ce++){const Se=He[Ce];wt(Se[0]+ue,Se[1]+ue,Se[2]+ue)}}else{for(let pe=0;pe<J;pe++){const ue=He[pe];wt(ue[2],ue[1],ue[0])}for(let pe=0;pe<J;pe++){const ue=He[pe];wt(ue[0]+k*h,ue[1]+k*h,ue[2]+k*h)}}n.addGroup(ne,s.length/3-ne,0)}function Be(){const ne=s.length/3;let pe=0;be(G,pe),pe+=G.length;for(let ue=0,Ce=N.length;ue<Ce;ue++){const Se=N[ue];be(Se,pe),pe+=Se.length}n.addGroup(ne,s.length/3-ne,1)}function be(ne,pe){let ue=ne.length;for(;--ue>=0;){const Ce=ue;let Se=ue-1;Se<0&&(Se=ne.length-1);for(let Ke=0,Ue=h+m*2;Ke<Ue;Ke++){const ot=k*Ke,ct=k*(Ke+1),gt=pe+Ce+ot,F=pe+Se+ot,Ft=pe+Se+ct,st=pe+Ce+ct;Ve(gt,F,Ft,st)}}}function ke(ne,pe,ue){c.push(ne),c.push(pe),c.push(ue)}function wt(ne,pe,ue){nt(ne),nt(pe),nt(ue);const Ce=s.length/3,Se=v.generateTopUV(n,s,Ce-3,Ce-2,Ce-1);at(Se[0]),at(Se[1]),at(Se[2])}function Ve(ne,pe,ue,Ce){nt(ne),nt(pe),nt(Ce),nt(pe),nt(ue),nt(Ce);const Se=s.length/3,Ke=v.generateSideWallUV(n,s,Se-6,Se-3,Se-2,Se-1);at(Ke[0]),at(Ke[1]),at(Ke[3]),at(Ke[1]),at(Ke[2]),at(Ke[3])}function nt(ne){s.push(c[ne*3+0]),s.push(c[ne*3+1]),s.push(c[ne*3+2])}function at(ne){r.push(ne.x),r.push(ne.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){const e=super.toJSON(),t=this.parameters.shapes,n=this.parameters.options;return ef(t,n,e)}static fromJSON(e,t){const n=[];for(let r=0,a=e.shapes.length;r<a;r++){const o=t[e.shapes[r]];n.push(o)}const s=e.options.extrudePath;return s!==void 0&&(e.options.extrudePath=new Or[s.type]().fromJSON(s)),new Vo(n,e.options)}}const jd={generateTopUV:function(i,e,t,n,s){const r=e[t*3],a=e[t*3+1],o=e[n*3],c=e[n*3+1],l=e[s*3],h=e[s*3+1];return[new he(r,a),new he(o,c),new he(l,h)]},generateSideWallUV:function(i,e,t,n,s,r){const a=e[t*3],o=e[t*3+1],c=e[t*3+2],l=e[n*3],h=e[n*3+1],f=e[n*3+2],u=e[s*3],d=e[s*3+1],p=e[s*3+2],x=e[r*3],m=e[r*3+1],g=e[r*3+2];return Math.abs(o-h)<Math.abs(a-l)?[new he(a,1-c),new he(l,1-f),new he(u,1-p),new he(x,1-g)]:[new he(o,1-c),new he(h,1-f),new he(d,1-p),new he(m,1-g)]}};function ef(i,e,t){if(t.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){const r=i[n];t.shapes.push(r.uuid)}else t.shapes.push(i.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}class Jt extends Ut{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};const r=e/2,a=t/2,o=Math.floor(n),c=Math.floor(s),l=o+1,h=c+1,f=e/o,u=t/c,d=[],p=[],x=[],m=[];for(let g=0;g<h;g++){const v=g*u-a;for(let E=0;E<l;E++){const y=E*f-r;p.push(y,-v,0),x.push(0,0,1),m.push(E/o),m.push(1-g/c)}}for(let g=0;g<c;g++)for(let v=0;v<o;v++){const E=v+l*g,y=v+l*(g+1),R=v+1+l*(g+1),w=v+1+l*g;d.push(E,y,w),d.push(y,R,w)}this.setIndex(d),this.setAttribute("position",new ft(p,3)),this.setAttribute("normal",new ft(x,3)),this.setAttribute("uv",new ft(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Jt(e.width,e.height,e.widthSegments,e.heightSegments)}}class Br extends Ut{constructor(e=.5,t=1,n=32,s=1,r=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:a},n=Math.max(3,n),s=Math.max(1,s);const o=[],c=[],l=[],h=[];let f=e;const u=(t-e)/s,d=new I,p=new he;for(let x=0;x<=s;x++){for(let m=0;m<=n;m++){const g=r+m/n*a;d.x=f*Math.cos(g),d.y=f*Math.sin(g),c.push(d.x,d.y,d.z),l.push(0,0,1),p.x=(d.x/t+1)/2,p.y=(d.y/t+1)/2,h.push(p.x,p.y)}f+=u}for(let x=0;x<s;x++){const m=x*(n+1);for(let g=0;g<n;g++){const v=g+m,E=v,y=v+n+1,R=v+n+2,w=v+1;o.push(E,y,w),o.push(y,R,w)}}this.setIndex(o),this.setAttribute("position",new ft(c,3)),this.setAttribute("normal",new ft(l,3)),this.setAttribute("uv",new ft(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Br(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}}class Qn extends Ut{constructor(e=1,t=32,n=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));const c=Math.min(a+o,Math.PI);let l=0;const h=[],f=new I,u=new I,d=[],p=[],x=[],m=[];for(let g=0;g<=n;g++){const v=[],E=g/n,y=a+E*o,R=e*Math.cos(y),w=Math.sqrt(e*e-R*R);let _=0;g===0&&a===0?_=.5/t:g===n&&c===Math.PI&&(_=-.5/t);for(let b=0;b<=t;b++){const O=b/t,C=s+O*r;f.x=-w*Math.cos(C),f.y=R,f.z=w*Math.sin(C),p.push(f.x,f.y,f.z),u.copy(f).normalize(),x.push(u.x,u.y,u.z),m.push(O+_,1-E),v.push(l++)}h.push(v)}for(let g=0;g<n;g++)for(let v=0;v<t;v++){const E=h[g][v+1],y=h[g][v],R=h[g+1][v],w=h[g+1][v+1];(g!==0||a>0)&&d.push(E,y,w),(g!==n-1||c<Math.PI)&&d.push(y,R,w)}this.setIndex(d),this.setAttribute("position",new ft(p,3)),this.setAttribute("normal",new ft(x,3)),this.setAttribute("uv",new ft(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Qn(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}}class Wo extends Ut{constructor(e=1,t=.4,n=12,s=48,r=Math.PI*2,a=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:s,arc:r,thetaStart:a,thetaLength:o},n=Math.floor(n),s=Math.floor(s);const c=[],l=[],h=[],f=[],u=new I,d=new I,p=new I;for(let x=0;x<=n;x++){const m=a+x/n*o;for(let g=0;g<=s;g++){const v=g/s*r;d.x=(e+t*Math.cos(m))*Math.cos(v),d.y=(e+t*Math.cos(m))*Math.sin(v),d.z=t*Math.sin(m),l.push(d.x,d.y,d.z),u.x=e*Math.cos(v),u.y=e*Math.sin(v),p.subVectors(d,u).normalize(),h.push(p.x,p.y,p.z),f.push(g/s),f.push(x/n)}}for(let x=1;x<=n;x++)for(let m=1;m<=s;m++){const g=(s+1)*x+m-1,v=(s+1)*(x-1)+m-1,E=(s+1)*(x-1)+m,y=(s+1)*x+m;c.push(g,v,y),c.push(v,E,y)}this.setIndex(c),this.setAttribute("position",new ft(l,3)),this.setAttribute("normal",new ft(h,3)),this.setAttribute("uv",new ft(f,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Wo(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc,e.thetaStart,e.thetaLength)}}class Xo extends Ut{constructor(e=new Eh(new I(-1,-1,0),new I(-1,1,0),new I(1,1,0)),t=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:s,closed:r};const a=e.computeFrenetFrames(t,r);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;const o=new I,c=new I,l=new he;let h=new I;const f=[],u=[],d=[],p=[];x(),this.setIndex(p),this.setAttribute("position",new ft(f,3)),this.setAttribute("normal",new ft(u,3)),this.setAttribute("uv",new ft(d,2));function x(){for(let E=0;E<t;E++)m(E);m(r===!1?t:0),v(),g()}function m(E){h=e.getPointAt(E/t,h);const y=a.normals[E],R=a.binormals[E];for(let w=0;w<=s;w++){const _=w/s*Math.PI*2,b=Math.sin(_),O=-Math.cos(_);c.x=O*y.x+b*R.x,c.y=O*y.y+b*R.y,c.z=O*y.z+b*R.z,c.normalize(),u.push(c.x,c.y,c.z),o.x=h.x+n*c.x,o.y=h.y+n*c.y,o.z=h.z+n*c.z,f.push(o.x,o.y,o.z)}}function g(){for(let E=1;E<=t;E++)for(let y=1;y<=s;y++){const R=(s+1)*(E-1)+(y-1),w=(s+1)*E+(y-1),_=(s+1)*E+y,b=(s+1)*(E-1)+y;p.push(R,w,b),p.push(w,_,b)}}function v(){for(let E=0;E<=t;E++)for(let y=0;y<=s;y++)l.x=E/t,l.y=y/s,d.push(l.x,l.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){const e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new Xo(new Or[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}}function rs(i){const e={};for(const t in i){e[t]={};for(const n in i[t]){const s=i[t][n];if(Zl(s))s.isRenderTargetTexture?(We("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone();else if(Array.isArray(s))if(Zl(s[0])){const r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();e[t][n]=r}else e[t][n]=s.slice();else e[t][n]=s}}return e}function an(i){const e={};for(let t=0;t<i.length;t++){const n=rs(i[t]);for(const s in n)e[s]=n[s]}return e}function Zl(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function tf(i){const e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function Ph(i){const e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:dt.workingColorSpace}const nf={clone:rs,merge:an};var sf=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,rf=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class mi extends Ii{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=sf,this.fragmentShader=rf,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=rs(e.uniforms),this.uniformsGroups=tf(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){const t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(const s in this.uniforms){const a=this.uniforms[s].value;a&&a.isTexture?t.uniforms[s]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[s]={type:"m4",value:a.toArray()}:t.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;const n={};for(const s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(const n in e.uniforms){const s=e.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=t[s.value]||null;break;case"c":this.uniforms[n].value=new Ye().setHex(s.value);break;case"v2":this.uniforms[n].value=new he().fromArray(s.value);break;case"v3":this.uniforms[n].value=new I().fromArray(s.value);break;case"v4":this.uniforms[n].value=new Ct().fromArray(s.value);break;case"m3":this.uniforms[n].value=new qe().fromArray(s.value);break;case"m4":this.uniforms[n].value=new bt().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(const n in e.extensions)this.extensions[n]=e.extensions[n];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}}class af extends mi{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class It extends Ii{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Ye(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ye(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=go,this.normalScale=new he(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Bn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class of extends Ii{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=ku,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class lf extends Ii{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}class Yo extends Ht{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Ye(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}}class cf extends Yo{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Ht.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Ye(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){const t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}}const Aa=new bt,Kl=new I,Jl=new I;class Ih{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new he(512,512),this.mapType=mn,this.map=null,this.mapPass=null,this.matrix=new bt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Is,this._frameExtents=new he(1,1),this._viewportCount=1,this._viewports=[new Ct(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){const t=this.camera;Kl.setFromMatrixPosition(e.matrixWorld),t.position.copy(Kl),Jl.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Jl),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,s){Aa.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(Aa,e.coordinateSystem,e.reversedDepth);const r=this._frameExtents,a=s?s.z/r.x:1,o=s?s.w/r.y:1,c=s?s.x/r.x:0,l=s?s.y/r.y:0;e.coordinateSystem===Ps||e.reversedDepth?t.set(.5*a,0,0,.5*a+c,0,.5*o,0,.5*o+l,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+c,0,.5*o,0,.5*o+l,0,0,.5,.5,0,0,0,1),t.multiply(Aa)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}const fr=new I,pr=new ti,Rn=new I;class Dh extends Ht{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new bt,this.projectionMatrix=new bt,this.projectionMatrixInverse=new bt,this.coordinateSystem=An,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(fr,pr,Rn),Rn.x===1&&Rn.y===1&&Rn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(fr,pr,Rn.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){super.updateWorldMatrix(e,t,n),this.matrixWorld.decompose(fr,pr,Rn),Rn.x===1&&Rn.y===1&&Rn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(fr,pr,Rn.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}}const li=new I,$l=new he,Ql=new he;class vn extends Dh{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const t=.5*this.getFilmHeight()/e;this.fov=_o*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(ta*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return _o*2*Math.atan(Math.tan(ta*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){li.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(li.x,li.y).multiplyScalar(-e/li.z),li.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(li.x,li.y).multiplyScalar(-e/li.z)}getViewSize(e,t){return this.getViewBounds(e,$l,Ql),t.subVectors(Ql,$l)}setViewOffset(e,t,n,s,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let t=e*Math.tan(ta*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s;const a=this.view;if(this.view!==null&&this.view.enabled){const c=a.fullWidth,l=a.fullHeight;r+=a.offsetX*s/c,t-=a.offsetY*n/l,s*=a.width/c,n*=a.height/l}const o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}class hf extends Ih{constructor(){super(new vn(90,1,.5,500)),this.isPointLightShadow=!0}}class $i extends Yo{constructor(e,t,n=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new hf}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){const t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}}class Nh extends Dh{constructor(e=-1,t=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2;let r=n-e,a=n+e,o=s+t,c=s-t;if(this.view!==null&&this.view.enabled){const l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,a=r+l*this.view.width,o-=h*this.view.offsetY,c=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}}class uf extends Ih{constructor(){super(new Nh(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class jl extends Yo{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Ht.DEFAULT_UP),this.updateMatrix(),this.target=new Ht,this.shadow=new uf}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){const t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}}const Zi=-90,Ki=1;class So extends Ht{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const s=new vn(Zi,Ki,e,t);s.layers=this.layers,this.add(s);const r=new vn(Zi,Ki,e,t);r.layers=this.layers,this.add(r);const a=new vn(Zi,Ki,e,t);a.layers=this.layers,this.add(a);const o=new vn(Zi,Ki,e,t);o.layers=this.layers,this.add(o);const c=new vn(Zi,Ki,e,t);c.layers=this.layers,this.add(c);const l=new vn(Zi,Ki,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){const e=this.coordinateSystem,t=this.children.concat(),[n,s,r,a,o,c]=t;for(const l of t)this.remove(l);if(e===An)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===Ps)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[r,a,o,c,l,h]=this.children,f=e.getRenderTarget(),u=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;const x=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let m=!1;e.isWebGLRenderer===!0?m=e.state.buffers.depth.getReversed():m=e.reversedDepthBuffer,e.setRenderTarget(n,0,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(n,1,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),e.setRenderTarget(n,4,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),n.texture.mipmapsAutoUpdate=x,e.setRenderTarget(n,5,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,h),e.setRenderTarget(f,u,d),e.xr.enabled=p,n.texture.needsPMREMUpdate=!0}}class df extends vn{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}}class ff{constructor(e=!0){this.autoStart=e,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1,We("Clock: This module has been deprecated. Please use THREE.Timer instead.")}start(){this.startTime=performance.now(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let e=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){const t=performance.now();e=(t-this.oldTime)/1e3,this.oldTime=t,this.elapsedTime+=e}return e}}function ec(i,e,t,n){const s=pf(n);switch(t){case Qc:return i*e;case eh:return i*e/s.components*s.byteLength;case Po:return i*e/s.components*s.byteLength;case Ri:return i*e*2/s.components*s.byteLength;case Io:return i*e*2/s.components*s.byteLength;case jc:return i*e*3/s.components*s.byteLength;case Dn:return i*e*4/s.components*s.byteLength;case Do:return i*e*4/s.components*s.byteLength;case yr:case br:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Er:case Tr:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case za:case Ha:return Math.max(i,16)*Math.max(e,8)/4;case ka:case Ga:return Math.max(i,8)*Math.max(e,8)/2;case Va:case Wa:case Ya:case qa:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Xa:case Lr:case Za:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Ka:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Ja:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case $a:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case Qa:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case ja:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case eo:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case to:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case no:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case io:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case so:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case ro:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case ao:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case oo:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case lo:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case co:case ho:case uo:return Math.ceil(i/4)*Math.ceil(e/4)*16;case fo:case po:return Math.ceil(i/4)*Math.ceil(e/4)*8;case Pr:case mo:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function pf(i){switch(i){case mn:case Zc:return{byteLength:1,components:1};case Ls:case Kc:case On:return{byteLength:2,components:1};case Co:case Lo:return{byteLength:2,components:4};case Fn:case Ro:case In:return{byteLength:4,components:1};case Jc:case $c:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:wo}}));typeof window<"u"&&(window.__THREE__?We("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=wo);function Uh(){let i=null,e=!1,t=null,n=null;function s(r,a){n=i.requestAnimationFrame(s),t(r,a)}return{start:function(){e!==!0&&t!==null&&i!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function mf(i){const e=new WeakMap;function t(o,c){const l=o.array,h=o.usage,f=l.byteLength,u=i.createBuffer();i.bindBuffer(c,u),i.bufferData(c,l,h),o.onUploadCallback();let d;if(l instanceof Float32Array)d=i.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)d=i.HALF_FLOAT;else if(l instanceof Uint16Array)o.isFloat16BufferAttribute?d=i.HALF_FLOAT:d=i.UNSIGNED_SHORT;else if(l instanceof Int16Array)d=i.SHORT;else if(l instanceof Uint32Array)d=i.UNSIGNED_INT;else if(l instanceof Int32Array)d=i.INT;else if(l instanceof Int8Array)d=i.BYTE;else if(l instanceof Uint8Array)d=i.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)d=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:u,type:d,bytesPerElement:l.BYTES_PER_ELEMENT,version:o.version,size:f}}function n(o,c,l){const h=c.array,f=c.updateRanges;if(i.bindBuffer(l,o),f.length===0)i.bufferSubData(l,0,h);else{f.sort((d,p)=>d.start-p.start);let u=0;for(let d=1;d<f.length;d++){const p=f[u],x=f[d];x.start<=p.start+p.count+1?p.count=Math.max(p.count,x.start+x.count-p.start):(++u,f[u]=x)}f.length=u+1;for(let d=0,p=f.length;d<p;d++){const x=f[d];i.bufferSubData(l,x.start*h.BYTES_PER_ELEMENT,h,x.start,x.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);const c=e.get(o);c&&(i.deleteBuffer(c.buffer),e.delete(o))}function a(o,c){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){const h=e.get(o);(!h||h.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}const l=e.get(o);if(l===void 0)e.set(o,t(o,c));else if(l.version<o.version){if(l.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,o,c),l.version=o.version}}return{get:s,remove:r,update:a}}var gf=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,_f=`#ifdef USE_ALPHAHASH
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
#endif`,xf=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,vf=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Mf=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Sf=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,yf=`#ifdef USE_AOMAP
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
#endif`,bf=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Ef=`#ifdef USE_BATCHING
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
#endif`,Tf=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,wf=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Af=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Rf=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Cf=`#ifdef USE_IRIDESCENCE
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
#endif`,Lf=`#ifdef USE_BUMPMAP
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
#endif`,Pf=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,If=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Df=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Nf=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Uf=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Ff=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Of=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Bf=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,kf=`#define PI 3.141592653589793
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
} // validated`,zf=`vec3 transformedNormal = objectNormal;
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
#endif`,Gf=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Hf=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Vf=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Wf=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Xf="gl_FragColor = linearToOutputTexel( gl_FragColor );",Yf=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,qf=`#ifdef USE_ENVMAP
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
#endif`,Zf=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Kf=`#ifdef USE_ENVMAP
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
#endif`,Jf=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,$f=`#ifdef USE_ENVMAP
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
#endif`,Qf=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,jf=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,e0=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,t0=`#ifdef USE_FOG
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
		return vec3( texture2D( gradientMap, coord ).r );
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
#include <lightprobes_pars_fragment>`,o0=`#ifdef USE_ENVMAP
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,h0=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,u0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,d0=`PhysicalMaterial material;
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
#endif`,f0=`uniform sampler2D dfgLUT;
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
#endif`,m0=`#if defined( RE_IndirectDiffuse )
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
#endif`,g0=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,_0=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,x0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,v0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,M0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,S0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,y0=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,b0=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,E0=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,T0=`#if defined( USE_POINTS_UV )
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
#endif`,w0=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,A0=`#ifdef USE_METALNESSMAP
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
#endif`,L0=`#ifdef USE_MORPHNORMALS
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
#endif`,I0=`#ifdef USE_MORPHTARGETS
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
#endif`,U0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,F0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,O0=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,B0=`#ifdef USE_NORMALMAP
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
#endif`,k0=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,z0=`#ifdef USE_CLEARCOAT_NORMALMAP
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
#endif`,H0=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,V0=`#ifdef OPAQUE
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
#endif`,Y0=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,q0=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Z0=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,K0=`float roughnessFactor = roughness;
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
#endif`,Q0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,j0=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,ep=`float getShadowMask() {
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
}`,tp=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,np=`#ifdef USE_SKINNING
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
#endif`,ip=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,sp=`#ifdef USE_SKINNING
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
#endif`,rp=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,ap=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,op=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,lp=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,cp=`#ifdef USE_TRANSMISSION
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
#endif`,hp=`#ifdef USE_TRANSMISSION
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
#endif`,up=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,dp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,fp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,pp=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const mp=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,gp=`uniform sampler2D t2D;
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
}`,_p=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,xp=`uniform float backgroundBlurriness;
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
}`,vp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Mp=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Sp=`#include <common>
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
}`,yp=`#if DEPTH_PACKING == 3200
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
}`,bp=`#define DISTANCE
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
}`,Ep=`#define DISTANCE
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
}`,Tp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,wp=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Ap=`uniform float scale;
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
}`,Rp=`uniform vec3 diffuse;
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
}`,Cp=`#include <common>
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
}`,Lp=`uniform vec3 diffuse;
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
}`,Pp=`#define LAMBERT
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
}`,Ip=`#define LAMBERT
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
}`,Dp=`#define MATCAP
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
}`,Np=`#define MATCAP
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
}`,Up=`#define NORMAL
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
}`,Fp=`#define NORMAL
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
}`,Op=`#define PHONG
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
}`,Bp=`#define PHONG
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
}`,kp=`#define STANDARD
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
}`,zp=`#define STANDARD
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
}`,Gp=`#define TOON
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
}`,Hp=`#define TOON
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
}`,Vp=`uniform float size;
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
}`,Wp=`uniform vec3 diffuse;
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
}`,Xp=`#include <common>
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
}`,Yp=`uniform vec3 color;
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
}`,qp=`uniform float rotation;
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
}`,Zp=`uniform vec3 diffuse;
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
}`,et={alphahash_fragment:gf,alphahash_pars_fragment:_f,alphamap_fragment:xf,alphamap_pars_fragment:vf,alphatest_fragment:Mf,alphatest_pars_fragment:Sf,aomap_fragment:yf,aomap_pars_fragment:bf,batching_pars_vertex:Ef,batching_vertex:Tf,begin_vertex:wf,beginnormal_vertex:Af,bsdfs:Rf,iridescence_fragment:Cf,bumpmap_pars_fragment:Lf,clipping_planes_fragment:Pf,clipping_planes_pars_fragment:If,clipping_planes_pars_vertex:Df,clipping_planes_vertex:Nf,color_fragment:Uf,color_pars_fragment:Ff,color_pars_vertex:Of,color_vertex:Bf,common:kf,defaultnormal_vertex:zf,displacementmap_pars_vertex:Gf,displacementmap_vertex:Hf,emissivemap_fragment:Vf,emissivemap_pars_fragment:Wf,colorspace_fragment:Xf,colorspace_pars_fragment:Yf,envmap_fragment:qf,envmap_common_pars_fragment:Zf,envmap_pars_fragment:Kf,envmap_pars_vertex:Jf,envmap_physical_pars_fragment:o0,envmap_vertex:$f,fog_vertex:Qf,fog_pars_vertex:jf,fog_fragment:e0,fog_pars_fragment:t0,gradientmap_pars_fragment:n0,lightmap_pars_fragment:i0,lights_lambert_fragment:s0,lights_lambert_pars_fragment:r0,lights_pars_begin:a0,lights_toon_fragment:l0,lights_toon_pars_fragment:c0,lights_phong_fragment:h0,lights_phong_pars_fragment:u0,lights_physical_fragment:d0,lights_physical_pars_fragment:f0,lights_fragment_begin:p0,lights_fragment_maps:m0,lights_fragment_end:g0,lightprobes_pars_fragment:_0,logdepthbuf_fragment:x0,logdepthbuf_pars_fragment:v0,logdepthbuf_pars_vertex:M0,logdepthbuf_vertex:S0,map_fragment:y0,map_pars_fragment:b0,map_particle_fragment:E0,map_particle_pars_fragment:T0,metalnessmap_fragment:w0,metalnessmap_pars_fragment:A0,morphinstance_vertex:R0,morphcolor_vertex:C0,morphnormal_vertex:L0,morphtarget_pars_vertex:P0,morphtarget_vertex:I0,normal_fragment_begin:D0,normal_fragment_maps:N0,normal_pars_fragment:U0,normal_pars_vertex:F0,normal_vertex:O0,normalmap_pars_fragment:B0,clearcoat_normal_fragment_begin:k0,clearcoat_normal_fragment_maps:z0,clearcoat_pars_fragment:G0,iridescence_pars_fragment:H0,opaque_fragment:V0,packing:W0,premultiplied_alpha_fragment:X0,project_vertex:Y0,dithering_fragment:q0,dithering_pars_fragment:Z0,roughnessmap_fragment:K0,roughnessmap_pars_fragment:J0,shadowmap_pars_fragment:$0,shadowmap_pars_vertex:Q0,shadowmap_vertex:j0,shadowmask_pars_fragment:ep,skinbase_vertex:tp,skinning_pars_vertex:np,skinning_vertex:ip,skinnormal_vertex:sp,specularmap_fragment:rp,specularmap_pars_fragment:ap,tonemapping_fragment:op,tonemapping_pars_fragment:lp,transmission_fragment:cp,transmission_pars_fragment:hp,uv_pars_fragment:up,uv_pars_vertex:dp,uv_vertex:fp,worldpos_vertex:pp,background_vert:mp,background_frag:gp,backgroundCube_vert:_p,backgroundCube_frag:xp,cube_vert:vp,cube_frag:Mp,depth_vert:Sp,depth_frag:yp,distance_vert:bp,distance_frag:Ep,equirect_vert:Tp,equirect_frag:wp,linedashed_vert:Ap,linedashed_frag:Rp,meshbasic_vert:Cp,meshbasic_frag:Lp,meshlambert_vert:Pp,meshlambert_frag:Ip,meshmatcap_vert:Dp,meshmatcap_frag:Np,meshnormal_vert:Up,meshnormal_frag:Fp,meshphong_vert:Op,meshphong_frag:Bp,meshphysical_vert:kp,meshphysical_frag:zp,meshtoon_vert:Gp,meshtoon_frag:Hp,points_vert:Vp,points_frag:Wp,shadow_vert:Xp,shadow_frag:Yp,sprite_vert:qp,sprite_frag:Zp},Te={common:{diffuse:{value:new Ye(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new qe},alphaMap:{value:null},alphaMapTransform:{value:new qe},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new qe}},envmap:{envMap:{value:null},envMapRotation:{value:new qe},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new qe}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new qe}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new qe},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new qe},normalScale:{value:new he(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new qe},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new qe}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new qe}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new qe}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ye(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new Ye(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new qe},alphaTest:{value:0},uvTransform:{value:new qe}},sprite:{diffuse:{value:new Ye(16777215)},opacity:{value:1},center:{value:new he(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new qe},alphaMap:{value:null},alphaMapTransform:{value:new qe},alphaTest:{value:0}}},Pn={basic:{uniforms:an([Te.common,Te.specularmap,Te.envmap,Te.aomap,Te.lightmap,Te.fog]),vertexShader:et.meshbasic_vert,fragmentShader:et.meshbasic_frag},lambert:{uniforms:an([Te.common,Te.specularmap,Te.envmap,Te.aomap,Te.lightmap,Te.emissivemap,Te.bumpmap,Te.normalmap,Te.displacementmap,Te.fog,Te.lights,{emissive:{value:new Ye(0)},envMapIntensity:{value:1}}]),vertexShader:et.meshlambert_vert,fragmentShader:et.meshlambert_frag},phong:{uniforms:an([Te.common,Te.specularmap,Te.envmap,Te.aomap,Te.lightmap,Te.emissivemap,Te.bumpmap,Te.normalmap,Te.displacementmap,Te.fog,Te.lights,{emissive:{value:new Ye(0)},specular:{value:new Ye(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:et.meshphong_vert,fragmentShader:et.meshphong_frag},standard:{uniforms:an([Te.common,Te.envmap,Te.aomap,Te.lightmap,Te.emissivemap,Te.bumpmap,Te.normalmap,Te.displacementmap,Te.roughnessmap,Te.metalnessmap,Te.fog,Te.lights,{emissive:{value:new Ye(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:et.meshphysical_vert,fragmentShader:et.meshphysical_frag},toon:{uniforms:an([Te.common,Te.aomap,Te.lightmap,Te.emissivemap,Te.bumpmap,Te.normalmap,Te.displacementmap,Te.gradientmap,Te.fog,Te.lights,{emissive:{value:new Ye(0)}}]),vertexShader:et.meshtoon_vert,fragmentShader:et.meshtoon_frag},matcap:{uniforms:an([Te.common,Te.bumpmap,Te.normalmap,Te.displacementmap,Te.fog,{matcap:{value:null}}]),vertexShader:et.meshmatcap_vert,fragmentShader:et.meshmatcap_frag},points:{uniforms:an([Te.points,Te.fog]),vertexShader:et.points_vert,fragmentShader:et.points_frag},dashed:{uniforms:an([Te.common,Te.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:et.linedashed_vert,fragmentShader:et.linedashed_frag},depth:{uniforms:an([Te.common,Te.displacementmap]),vertexShader:et.depth_vert,fragmentShader:et.depth_frag},normal:{uniforms:an([Te.common,Te.bumpmap,Te.normalmap,Te.displacementmap,{opacity:{value:1}}]),vertexShader:et.meshnormal_vert,fragmentShader:et.meshnormal_frag},sprite:{uniforms:an([Te.sprite,Te.fog]),vertexShader:et.sprite_vert,fragmentShader:et.sprite_frag},background:{uniforms:{uvTransform:{value:new qe},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:et.background_vert,fragmentShader:et.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new qe}},vertexShader:et.backgroundCube_vert,fragmentShader:et.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:et.cube_vert,fragmentShader:et.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:et.equirect_vert,fragmentShader:et.equirect_frag},distance:{uniforms:an([Te.common,Te.displacementmap,{referencePosition:{value:new I},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:et.distance_vert,fragmentShader:et.distance_frag},shadow:{uniforms:an([Te.lights,Te.fog,{color:{value:new Ye(0)},opacity:{value:1}}]),vertexShader:et.shadow_vert,fragmentShader:et.shadow_frag}};Pn.physical={uniforms:an([Pn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new qe},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new qe},clearcoatNormalScale:{value:new he(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new qe},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new qe},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new qe},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new qe},sheen:{value:0},sheenColor:{value:new Ye(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new qe},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new qe},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new qe},transmissionSamplerSize:{value:new he},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new qe},attenuationDistance:{value:0},attenuationColor:{value:new Ye(0)},specularColor:{value:new Ye(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new qe},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new qe},anisotropyVector:{value:new he},anisotropyMap:{value:null},anisotropyMapTransform:{value:new qe}}]),vertexShader:et.meshphysical_vert,fragmentShader:et.meshphysical_frag};const mr={r:0,b:0,g:0},Kp=new bt,Fh=new qe;Fh.set(-1,0,0,0,1,0,0,0,1);function Jp(i,e,t,n,s,r){const a=new Ye(0);let o=s===!0?0:1,c,l,h=null,f=0,u=null;function d(v){let E=v.isScene===!0?v.background:null;if(E&&E.isTexture){const y=v.backgroundBlurriness>0;E=e.get(E,y)}return E}function p(v){let E=!1;const y=d(v);y===null?m(a,o):y&&y.isColor&&(m(y,1),E=!0);const R=i.xr.getEnvironmentBlendMode();R==="additive"?t.buffers.color.setClear(0,0,0,1,r):R==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(i.autoClear||E)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function x(v,E){const y=d(E);y&&y.isCubeTexture?(l===void 0&&(l=new xt(new Di(1,1,1),new mi({name:"BackgroundCubeMaterial",uniforms:rs(Pn.backgroundCube.uniforms),vertexShader:Pn.backgroundCube.vertexShader,fragmentShader:Pn.backgroundCube.fragmentShader,side:hn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),l.geometry.deleteAttribute("uv"),l.onBeforeRender=function(R,w,_){this.matrixWorld.copyPosition(_.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(l)),l.material.uniforms.envMap.value=y,l.material.uniforms.backgroundBlurriness.value=E.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=E.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(Kp.makeRotationFromEuler(E.backgroundRotation)).transpose(),y.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(Fh),l.material.toneMapped=dt.getTransfer(y.colorSpace)!==Mt,(h!==y||f!==y.version||u!==i.toneMapping)&&(l.material.needsUpdate=!0,h=y,f=y.version,u=i.toneMapping),l.layers.enableAll(),v.unshift(l,l.geometry,l.material,0,0,null)):y&&y.isTexture&&(c===void 0&&(c=new xt(new Jt(2,2),new mi({name:"BackgroundMaterial",uniforms:rs(Pn.background.uniforms),vertexShader:Pn.background.vertexShader,fragmentShader:Pn.background.fragmentShader,side:Ai,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(c)),c.material.uniforms.t2D.value=y,c.material.uniforms.backgroundIntensity.value=E.backgroundIntensity,c.material.toneMapped=dt.getTransfer(y.colorSpace)!==Mt,y.matrixAutoUpdate===!0&&y.updateMatrix(),c.material.uniforms.uvTransform.value.copy(y.matrix),(h!==y||f!==y.version||u!==i.toneMapping)&&(c.material.needsUpdate=!0,h=y,f=y.version,u=i.toneMapping),c.layers.enableAll(),v.unshift(c,c.geometry,c.material,0,0,null))}function m(v,E){v.getRGB(mr,Ph(i)),t.buffers.color.setClear(mr.r,mr.g,mr.b,E,r)}function g(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return a},setClearColor:function(v,E=1){a.set(v),o=E,m(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(v){o=v,m(a,o)},render:p,addToRenderList:x,dispose:g}}function $p(i,e){const t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=u(null);let r=s,a=!1;function o(N,B,X,D,G){let q=!1;const k=f(N,D,X,B);r!==k&&(r=k,l(r.object)),q=d(N,D,X,G),q&&p(N,D,X,G),G!==null&&e.update(G,i.ELEMENT_ARRAY_BUFFER),(q||a)&&(a=!1,y(N,B,X,D),G!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(G).buffer))}function c(){return i.createVertexArray()}function l(N){return i.bindVertexArray(N)}function h(N){return i.deleteVertexArray(N)}function f(N,B,X,D){const G=D.wireframe===!0;let q=n[B.id];q===void 0&&(q={},n[B.id]=q);const k=N.isInstancedMesh===!0?N.id:0;let se=q[k];se===void 0&&(se={},q[k]=se);let Z=se[X.id];Z===void 0&&(Z={},se[X.id]=Z);let ee=Z[G];return ee===void 0&&(ee=u(c()),Z[G]=ee),ee}function u(N){const B=[],X=[],D=[];for(let G=0;G<t;G++)B[G]=0,X[G]=0,D[G]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:B,enabledAttributes:X,attributeDivisors:D,object:N,attributes:{},index:null}}function d(N,B,X,D){const G=r.attributes,q=B.attributes;let k=0;const se=X.getAttributes();for(const Z in se)if(se[Z].location>=0){const ie=G[Z];let ce=q[Z];if(ce===void 0&&(Z==="instanceMatrix"&&N.instanceMatrix&&(ce=N.instanceMatrix),Z==="instanceColor"&&N.instanceColor&&(ce=N.instanceColor)),ie===void 0||ie.attribute!==ce||ce&&ie.data!==ce.data)return!0;k++}return r.attributesNum!==k||r.index!==D}function p(N,B,X,D){const G={},q=B.attributes;let k=0;const se=X.getAttributes();for(const Z in se)if(se[Z].location>=0){let ie=q[Z];ie===void 0&&(Z==="instanceMatrix"&&N.instanceMatrix&&(ie=N.instanceMatrix),Z==="instanceColor"&&N.instanceColor&&(ie=N.instanceColor));const ce={};ce.attribute=ie,ie&&ie.data&&(ce.data=ie.data),G[Z]=ce,k++}r.attributes=G,r.attributesNum=k,r.index=D}function x(){const N=r.newAttributes;for(let B=0,X=N.length;B<X;B++)N[B]=0}function m(N){g(N,0)}function g(N,B){const X=r.newAttributes,D=r.enabledAttributes,G=r.attributeDivisors;X[N]=1,D[N]===0&&(i.enableVertexAttribArray(N),D[N]=1),G[N]!==B&&(i.vertexAttribDivisor(N,B),G[N]=B)}function v(){const N=r.newAttributes,B=r.enabledAttributes;for(let X=0,D=B.length;X<D;X++)B[X]!==N[X]&&(i.disableVertexAttribArray(X),B[X]=0)}function E(N,B,X,D,G,q,k){k===!0?i.vertexAttribIPointer(N,B,X,G,q):i.vertexAttribPointer(N,B,X,D,G,q)}function y(N,B,X,D){x();const G=D.attributes,q=X.getAttributes(),k=B.defaultAttributeValues;for(const se in q){const Z=q[se];if(Z.location>=0){let ee=G[se];if(ee===void 0&&(se==="instanceMatrix"&&N.instanceMatrix&&(ee=N.instanceMatrix),se==="instanceColor"&&N.instanceColor&&(ee=N.instanceColor)),ee!==void 0){const ie=ee.normalized,ce=ee.itemSize,He=e.get(ee);if(He===void 0)continue;const J=He.buffer,ye=He.type,Le=He.bytesPerElement,Be=ye===i.INT||ye===i.UNSIGNED_INT||ee.gpuType===Ro;if(ee.isInterleavedBufferAttribute){const be=ee.data,ke=be.isInterleavedBuffer===!0?be.stride:be.itemSize,wt=ee.offset;if(be.isInstancedInterleavedBuffer||be.isInstancedBufferAttribute){for(let Ve=0;Ve<Z.locationSize;Ve++)g(Z.location+Ve,be.meshPerAttribute);N.isInstancedMesh!==!0&&D._maxInstanceCount===void 0&&(D._maxInstanceCount=be.meshPerAttribute*be.count)}else for(let Ve=0;Ve<Z.locationSize;Ve++)m(Z.location+Ve);i.bindBuffer(i.ARRAY_BUFFER,J);for(let Ve=0;Ve<Z.locationSize;Ve++)E(Z.location+Ve,ce/Z.locationSize,ye,ie,ke*Le,(wt+ce/Z.locationSize*Ve)*Le,Be)}else{if(ee.isInstancedBufferAttribute){for(let be=0;be<Z.locationSize;be++)g(Z.location+be,ee.meshPerAttribute);N.isInstancedMesh!==!0&&D._maxInstanceCount===void 0&&(D._maxInstanceCount=ee.meshPerAttribute*ee.count)}else for(let be=0;be<Z.locationSize;be++)m(Z.location+be);i.bindBuffer(i.ARRAY_BUFFER,J);for(let be=0;be<Z.locationSize;be++)E(Z.location+be,ce/Z.locationSize,ye,ie,ce*Le,ce/Z.locationSize*be*Le,Be)}}else if(k!==void 0){const ie=k[se];if(ie!==void 0)switch(ie.length){case 2:i.vertexAttrib2fv(Z.location,ie);break;case 3:i.vertexAttrib3fv(Z.location,ie);break;case 4:i.vertexAttrib4fv(Z.location,ie);break;default:i.vertexAttrib1fv(Z.location,ie)}}}}v()}function R(){O();for(const N in n){const B=n[N];for(const X in B){const D=B[X];for(const G in D){const q=D[G];for(const k in q)h(q[k].object),delete q[k];delete D[G]}}delete n[N]}}function w(N){if(n[N.id]===void 0)return;const B=n[N.id];for(const X in B){const D=B[X];for(const G in D){const q=D[G];for(const k in q)h(q[k].object),delete q[k];delete D[G]}}delete n[N.id]}function _(N){for(const B in n){const X=n[B];for(const D in X){const G=X[D];if(G[N.id]===void 0)continue;const q=G[N.id];for(const k in q)h(q[k].object),delete q[k];delete G[N.id]}}}function b(N){for(const B in n){const X=n[B],D=N.isInstancedMesh===!0?N.id:0,G=X[D];if(G!==void 0){for(const q in G){const k=G[q];for(const se in k)h(k[se].object),delete k[se];delete G[q]}delete X[D],Object.keys(X).length===0&&delete n[B]}}}function O(){C(),a=!0,r!==s&&(r=s,l(r.object))}function C(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:O,resetDefaultState:C,dispose:R,releaseStatesOfGeometry:w,releaseStatesOfObject:b,releaseStatesOfProgram:_,initAttributes:x,enableAttribute:m,disableUnusedAttributes:v}}function Qp(i,e,t){let n;function s(c){n=c}function r(c,l){i.drawArrays(n,c,l),t.update(l,n,1)}function a(c,l,h){h!==0&&(i.drawArraysInstanced(n,c,l,h),t.update(l,n,h))}function o(c,l,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,l,0,h);let u=0;for(let d=0;d<h;d++)u+=l[d];t.update(u,n,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function jp(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){const _=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(_.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(_){return!(_!==Dn&&n.convert(_)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(_){const b=_===On&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(_!==mn&&_!==In&&!b&&n.convert(_)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function c(_){if(_==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";_="mediump"}return _==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=t.precision!==void 0?t.precision:"highp";const h=c(l);h!==l&&(We("WebGLRenderer:",l,"not supported, using",h,"instead."),l=h);const f=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),u=t.logarithmicDepthBuffer===!0&&f===!1;t.reversedDepthBuffer===!0&&f===!1&&We("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&f===!0&&We("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");const d=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),p=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),g=i.getParameter(i.MAX_VERTEX_ATTRIBS),v=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),E=i.getParameter(i.MAX_VARYING_VECTORS),y=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),R=i.getParameter(i.MAX_SAMPLES),w=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:a,textureTypeReadable:o,precision:l,logarithmicDepthBuffer:u,reversedDepthBuffer:f,maxTextures:d,maxVertexTextures:p,maxTextureSize:x,maxCubemapSize:m,maxAttributes:g,maxVertexUniforms:v,maxVaryings:E,maxFragmentUniforms:y,maxSamples:R,samples:w}}function em(i){const e=this;let t=null,n=0,s=!1,r=!1;const a=new ci,o=new qe,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(f,u){const d=f.length!==0||u||n!==0||s;return s=u,n=f.length,d},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(f,u){t=h(f,u,0)},this.setState=function(f,u,d){const p=f.clippingPlanes,x=f.clipIntersection,m=f.clipShadows,g=i.get(f);if(!s||p===null||p.length===0||r&&!m)r?h(null):l();else{const v=r?0:n,E=v*4;let y=g.clippingState||null;c.value=y,y=h(p,u,E,d);for(let R=0;R!==E;++R)y[R]=t[R];g.clippingState=y,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=v}};function l(){c.value!==t&&(c.value=t,c.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function h(f,u,d,p){const x=f!==null?f.length:0;let m=null;if(x!==0){if(m=c.value,p!==!0||m===null){const g=d+x*4,v=u.matrixWorldInverse;o.getNormalMatrix(v),(m===null||m.length<g)&&(m=new Float32Array(g));for(let E=0,y=d;E!==x;++E,y+=4)a.copy(f[E]).applyMatrix4(v,o),a.normal.toArray(m,y),m[y+3]=a.constant}c.value=m,c.needsUpdate=!0}return e.numPlanes=x,e.numIntersection=0,m}}class qo extends Un{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;const n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new _h(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Di(5,5,5),r=new mi({name:"CubemapFromEquirect",uniforms:rs(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:hn,blending:ji});r.uniforms.tEquirect.value=t;const a=new xt(s,r),o=t.minFilter;return t.minFilter===ui&&(t.minFilter=cn),new So(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,s=!0){const r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,n,s);e.setRenderTarget(r)}}const tc=256,tm=3,nm=20,Oh=256,Bh=16,im=3,sm=new I,rm=new Ye;class kr{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new So(1,10,null),this._boxMesh=new xt(new Di(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,s=100,r={}){const{size:a=256,position:o=sm}=r,c=this._renderer;this._setSize(a);const l=this._allocateTarget(),h=this._getSourceTarget(!0);t>0&&(h.texture.mipmapsAutoUpdate=!1);const f=c.autoClear,u=c.autoClearColor,d=c.autoClearDepth,p=c.autoClearStencil,x=e.background;c.autoClear=!0,c.autoClearColor=!0,c.autoClearDepth=!0,c.autoClearStencil=!0,x===null&&(e.background=c.getClearColor(rm));const m=new So(n,s,h);return m.position.copy(o),m.update(c,e),c.autoClear=f,c.autoClearColor=u,c.autoClearDepth=d,c.autoClearStencil=p,e.background=x,t>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(l,t)),this._applyPMREM(l),l}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=sc(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=ic(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(tc,Qu(e))}_fromTexture(e,t){e.mapping===ts||e.mapping===Cs?this._setSize(e.image.length===0?tc:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);const n=t||this._allocateTarget();return this._textureToCubemap(e),this._applyPMREM(n),n}_allocateTarget(){const e=this._cubeSize,t=nc(e,!1,!1),n=Math.log2(e)-tm;for(let s=0;s<=n;s++)t.texture.mipmaps.push({width:e>>s,height:e>>s});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){const t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=nc(t,!0,e)),this._sourceTarget}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(e,t,n){const s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=e,r.activeMipmapLevel=t;const a=e.width>>t;e.viewport.set(0,0,a,a),r.update(this._renderer,s),e.viewport.set(0,0,e.width,e.height)}_textureToCubemap(e){let t;e.mapping===ts||e.mapping===Cs?(this._cubemapMaterial===null&&(this._cubemapMaterial=sc()),t=this._cubemapMaterial,t.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=ic()),t=this._equirectMaterial),t.uniforms.envMap.value=e,this._renderCube(this._getSourceTarget(),0,t)}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=am(),this._integrationMaterial=om());const t=this._cubeSize,n=e.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;const r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(t/Bh);for(let a=0;a<=n;a++){const o=kr.lodToRoughness(a,n);if(a>n-im)r.roughness.value=o,this._renderCube(e,a,this._integrationMaterial);else{const c=o>0?Math.log2(t)+.5*Math.log2(6/(Oh*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=c,this._renderCube(e,a,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=lm());const n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._renderCube(e,0,n),s.envMap.value=e.texture,this._renderCube(r,0,n)}}function nc(i,e,t){return new qo(i,{minFilter:ui,generateMipmaps:e,type:On,colorSpace:Ir,depthBuffer:t})}function ks(i,e,t){return new mi({name:i,uniforms:e,vertexShader:et.cube_vert,fragmentShader:t,side:hn,blending:ji,depthTest:!1,depthWrite:!1})}function am(){return ks("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Oh}u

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
	`)}function om(){return ks("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Bh}},`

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
	`)}function lm(){return ks("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${nm}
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
	`)}function ic(){return ks("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function sc(){return ks("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function cm(i){let e=new WeakMap,t=new WeakMap,n=null;function s(u,d=!1){return u==null?null:d?a(u):r(u)}function r(u){if(u&&u.isTexture){const d=u.mapping;if(d===$r||d===Qr)if(e.has(u)){const p=e.get(u).texture;return o(p,u.mapping)}else{const p=u.image;if(p&&p.height>0){const x=new qo(p.height);return x.fromEquirectangularTexture(i,u),e.set(u,x),u.addEventListener("dispose",l),o(x.texture,u.mapping)}else return null}}return u}function a(u){if(u&&u.isTexture&&u.isPMREMTexture!==!0){const d=u.mapping,p=d===$r||d===Qr,x=d===ts||d===Cs;if(p||x){let m=t.get(u);const g=m!==void 0?m.texture.pmremVersion:0;if(u.isRenderTargetTexture&&u.pmremVersion!==g)return n===null&&(n=new kr(i)),m=p?n.fromEquirectangular(u,m):n.fromCubemap(u,m),m.texture.pmremVersion=u.pmremVersion,t.set(u,m),m.texture;if(m!==void 0)return m.texture;{const v=u.image;return p&&v&&v.height>0||x&&v&&c(v)?(n===null&&(n=new kr(i)),m=p?n.fromEquirectangular(u):n.fromCubemap(u),m.texture.pmremVersion=u.pmremVersion,t.set(u,m),u.addEventListener("dispose",h),m.texture):null}}}return u}function o(u,d){return d===$r?u.mapping=ts:d===Qr&&(u.mapping=Cs),u}function c(u){let d=0;const p=6;for(let x=0;x<p;x++)u[x]!==void 0&&d++;return d===p}function l(u){const d=u.target;d.removeEventListener("dispose",l);const p=e.get(d);p!==void 0&&(e.delete(d),p.dispose())}function h(u){const d=u.target;d.removeEventListener("dispose",h);const p=t.get(d);p!==void 0&&(t.delete(d),p.dispose())}function f(){e=new WeakMap,t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:f}}function hm(i){const e={};function t(n){if(e[n]!==void 0)return e[n];const s=i.getExtension(n);return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){const s=t(n);return s===null&&wr("WebGLRenderer: "+n+" extension not supported."),s}}}function um(i,e,t,n){const s={},r=new WeakMap,a=new FinalizationRegistry(p=>delete s[p]);function o(p){c(p.target)}function c(p){p.index!==null&&e.remove(p.index);for(const m in p.attributes)e.remove(p.attributes[m]);p.removeEventListener("dispose",o),delete s[p.id],a.unregister(p);const x=r.get(p);x&&(e.remove(x),r.delete(p)),n.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,t.memory.geometries--}function l(p,x){return s[x.id]!==void 0||(x.addEventListener("dispose",o),s[x.id]=new WeakRef(x),a.register(x,x.id,x),t.memory.geometries++),x}function h(p){const x=p.attributes;for(const m in x)e.update(x[m],i.ARRAY_BUFFER)}function f(p){const x=p.index,m=p.attributes.position;let g=0;if(m===void 0)return;const v=x!==null?x.array.length:m.array.length/3-1,E=m.count>=65535?dh:uh,y=new E(Math.ceil(v/3)*6,1),R=y.array;if(x!==null){const _=x.array;g=x.version;for(let b=0,O=0;b<v;b+=3){const C=_[b+0],N=_[b+1],B=_[b+2];R[O++]=C,R[O++]=N,R[O++]=N,R[O++]=B,R[O++]=B,R[O++]=C}}else{g=m.version;for(let _=0,b=0;_<v;_+=3){const O=_+0,C=_+1,N=_+2;R[b++]=O,R[b++]=C,R[b++]=C,R[b++]=N,R[b++]=N,R[b++]=O}}y.version=g;const w=r.get(p);w&&e.remove(w),r.set(p,y)}function u(p){const x=r.get(p);if(x){const m=p.index;m!==null&&x.version<m.version&&f(p)}else f(p);return r.get(p)}function d(){for(const p in s){const x=s[p].deref();x!==void 0&&c(x)}}return{get:l,update:h,getWireframeAttribute:u,dispose:d}}function dm(i,e,t){let n;function s(f){n=f}let r,a;function o(f){r=f.type,a=f.bytesPerElement}function c(f,u){i.drawElements(n,u,r,f*a),t.update(u,n,1)}function l(f,u,d){d!==0&&(i.drawElementsInstanced(n,u,r,f*a,d),t.update(u,n,d))}function h(f,u,d){if(d===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,u,0,r,f,0,d);let x=0;for(let m=0;m<d;m++)x+=u[m];t.update(x,n,1)}this.setMode=s,this.setIndex=o,this.render=c,this.renderInstances=l,this.renderMultiDraw=h}function fm(i){const e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(t.calls++,a){case i.TRIANGLES:t.triangles+=o*(r/3);break;case i.LINES:t.lines+=o*(r/2);break;case i.LINE_STRIP:t.lines+=o*(r-1);break;case i.LINE_LOOP:t.lines+=o*r;break;case i.POINTS:t.points+=o*r;break;default:mt("WebGLInfo: Unknown draw mode:",a);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function pm(i,e,t){const n=new WeakMap,s=new Ct;function r(a,o,c){const l=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,f=h!==void 0?h.length:0;let u=n.get(o);if(u===void 0||u.count!==f){let C=function(){b.dispose(),n.delete(o),o.removeEventListener("dispose",C)};var d=C;u!==void 0&&u.texture.dispose();const p=o.morphAttributes.position!==void 0,x=o.morphAttributes.normal!==void 0,m=o.morphAttributes.color!==void 0,g=o.morphAttributes.position||[],v=o.morphAttributes.normal||[],E=o.morphAttributes.color||[];let y=0;p===!0&&(y=1),x===!0&&(y=2),m===!0&&(y=3);let R=o.attributes.position.count*y,w=1;R>e.maxTextureSize&&(w=Math.ceil(R/e.maxTextureSize),R=e.maxTextureSize);const _=new Float32Array(R*w*4*f),b=new lh(_,R,w,f);b.type=In,b.needsUpdate=!0;const O=y*4;for(let N=0;N<f;N++){const B=g[N],X=v[N],D=E[N],G=R*w*4*N;for(let q=0;q<B.count;q++){const k=q*O;p===!0&&(s.fromBufferAttribute(B,q),_[G+k+0]=s.x,_[G+k+1]=s.y,_[G+k+2]=s.z,_[G+k+3]=0),x===!0&&(s.fromBufferAttribute(X,q),_[G+k+4]=s.x,_[G+k+5]=s.y,_[G+k+6]=s.z,_[G+k+7]=0),m===!0&&(s.fromBufferAttribute(D,q),_[G+k+8]=s.x,_[G+k+9]=s.y,_[G+k+10]=s.z,_[G+k+11]=D.itemSize===4?s.w:1)}}u={count:f,texture:b,size:new he(R,w)},n.set(o,u),o.addEventListener("dispose",C)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",a.morphTexture,t);else{let p=0;for(let m=0;m<l.length;m++)p+=l[m];const x=o.morphTargetsRelative?1:1-p;c.getUniforms().setValue(i,"morphTargetBaseInfluence",x),c.getUniforms().setValue(i,"morphTargetInfluences",l)}c.getUniforms().setValue(i,"morphTargetsTexture",u.texture,t),c.getUniforms().setValue(i,"morphTargetsTextureSize",u.size)}return{update:r}}function mm(i,e,t,n,s){let r=new WeakMap;function a(l){const h=s.render.frame,f=l.geometry,u=e.get(l,f);if(r.get(u)!==h&&(e.update(u),r.set(u,h)),l.isInstancedMesh&&(l.hasEventListener("dispose",c)===!1&&l.addEventListener("dispose",c),r.get(l)!==h&&(t.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,i.ARRAY_BUFFER),r.set(l,h))),l.isSkinnedMesh){const d=l.skeleton;r.get(d)!==h&&(d.update(),r.set(d,h))}return u}function o(){r=new WeakMap}function c(l){const h=l.target;h.removeEventListener("dispose",c),n.releaseStatesOfObject(h),t.remove(h.instanceMatrix),h.instanceColor!==null&&t.remove(h.instanceColor)}return{update:a,dispose:o}}const gm={[Gc]:"LINEAR_TONE_MAPPING",[Hc]:"REINHARD_TONE_MAPPING",[Vc]:"CINEON_TONE_MAPPING",[Ao]:"ACES_FILMIC_TONE_MAPPING",[Xc]:"AGX_TONE_MAPPING",[Yc]:"NEUTRAL_TONE_MAPPING",[Wc]:"CUSTOM_TONE_MAPPING"};function _m(i,e,t,n,s,r){const a=new Un(e,t,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1});let o=null,c=null,l=null;const h=new Ut;h.setAttribute("position",new ft([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new ft([0,2,0,0,2,0],2));const f=new af({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),u=new xt(h,f),d=new Nh(-1,1,1,-1,0,1);let p=null,x=null,m=!1,g,v=null,E=[],y=!1;this.setSize=function(R,w){a.setSize(R,w),o!==null&&o.setSize(R,w),c!==null&&c.setSize(R,w);for(let _=0;_<E.length;_++){const b=E[_];b.setSize&&b.setSize(R,w)}},this.setEffects=function(R){E=R,y=E.length>0&&E[0].isRenderPass===!0;const w=a.width,_=a.height;E.length>0&&o===null&&(o=new Un(w,_,{type:On,depthBuffer:!1,stencilBuffer:!1}),c=new Un(w,_,{type:On,depthBuffer:!1,stencilBuffer:!1}));const b=s===!0&&E.some(O=>O.needsDepthTexture===!0);b!==(a.depthTexture!==null)&&(b===!0&&l===null&&(l=new is(w,_),r===!0&&(l.format=di,l.type=ns)),a.dispose(),a.depthTexture=b?l:null,a.resolveDepthBuffer=b,a.storeMultisampledDepthBuffer=b);for(let O=0;O<E.length;O++){const C=E[O];C.setSize&&C.setSize(w,_),b&&C.needsDepthTexture===!0&&C.setDepthTexture&&C.setDepthTexture(l)}},this.begin=function(R,w){if(m||R.toneMapping===jn&&E.length===0)return!1;if(v=w,w!==null){const _=w.width,b=w.height;(a.width!==_||a.height!==b)&&this.setSize(_,b)}return y===!1&&R.setRenderTarget(a),g=R.toneMapping,R.toneMapping=jn,!0},this.hasRenderPass=function(){return y},this.end=function(R,w){R.toneMapping=g,m=!0;let _=a,b=o;for(let O=0;O<E.length;O++){const C=E[O];C.enabled!==!1&&(C.render(R,b,_,w),C.needsSwap!==!1&&(_=b,b=b===o?c:o))}if(p!==R.outputColorSpace||x!==R.toneMapping){p=R.outputColorSpace,x=R.toneMapping,f.defines={},dt.getTransfer(p)===Mt&&(f.defines.SRGB_TRANSFER="");const O=gm[x];O&&(f.defines[O]=""),f.needsUpdate=!0}f.uniforms.tDiffuse.value=_.texture,R.setRenderTarget(v),R.render(u,d),v=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),c!==null&&c.dispose(),h.dispose(),f.dispose()}}const kh=new nn,zh=new is(1,1),Gh=new xh(1),Hh=new lh,Vh=new sd,Wh=new _h,rc=[],ac=[],oc=new Float32Array(16),lc=new Float32Array(9),cc=new Float32Array(4);function cs(i,e,t){const n=i[0];if(n<=0||n>0)return i;const s=e*t;let r=rc[s];if(r===void 0&&(r=new Float32Array(s),rc[s]=r),e!==0){n.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,i[a].toArray(r,o)}return r}function Vt(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function Wt(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function Yr(i,e){let t=ac[e];t===void 0&&(t=new Int32Array(e),ac[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function xm(i,e){const t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function vm(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Vt(t,e))return;i.uniform2fv(this.addr,e),Wt(t,e)}}function Mm(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Vt(t,e))return;i.uniform3fv(this.addr,e),Wt(t,e)}}function Sm(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Vt(t,e))return;i.uniform4fv(this.addr,e),Wt(t,e)}}function ym(i,e){const t=this.cache,n=e.elements;if(n===void 0){if(Vt(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),Wt(t,e)}else{if(Vt(t,n))return;cc.set(n),i.uniformMatrix2fv(this.addr,!1,cc),Wt(t,n)}}function bm(i,e){const t=this.cache,n=e.elements;if(n===void 0){if(Vt(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),Wt(t,e)}else{if(Vt(t,n))return;lc.set(n),i.uniformMatrix3fv(this.addr,!1,lc),Wt(t,n)}}function Em(i,e){const t=this.cache,n=e.elements;if(n===void 0){if(Vt(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),Wt(t,e)}else{if(Vt(t,n))return;oc.set(n),i.uniformMatrix4fv(this.addr,!1,oc),Wt(t,n)}}function Tm(i,e){const t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function wm(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Vt(t,e))return;i.uniform2iv(this.addr,e),Wt(t,e)}}function Am(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Vt(t,e))return;i.uniform3iv(this.addr,e),Wt(t,e)}}function Rm(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Vt(t,e))return;i.uniform4iv(this.addr,e),Wt(t,e)}}function Cm(i,e){const t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function Lm(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Vt(t,e))return;i.uniform2uiv(this.addr,e),Wt(t,e)}}function Pm(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Vt(t,e))return;i.uniform3uiv(this.addr,e),Wt(t,e)}}function Im(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Vt(t,e))return;i.uniform4uiv(this.addr,e),Wt(t,e)}}function qr(i){return i.version===0&&(i.compareFunction=ih,i.needsUpdate=!0),i}function Dm(i,e,t){const n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=qr(zh):r=kh,t.setTexture2D(e||r,s)}function Nm(i,e,t){const n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||Vh,s)}function Um(i,e,t){const n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=qr(Gh):r=Wh,t.setTextureCube(e||r,s)}function Fm(i,e,t){const n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||Hh,s)}function Om(i){switch(i){case 5126:return xm;case 35664:return vm;case 35665:return Mm;case 35666:return Sm;case 35674:return ym;case 35675:return bm;case 35676:return Em;case 5124:case 35670:return Tm;case 35667:case 35671:return wm;case 35668:case 35672:return Am;case 35669:case 35673:return Rm;case 5125:return Cm;case 36294:return Lm;case 36295:return Pm;case 36296:return Im;case 35678:case 36198:case 36298:case 36306:case 35682:return Dm;case 35679:case 36299:case 36307:return Nm;case 35680:case 36300:case 36308:case 36293:return Um;case 36289:case 36303:case 36311:case 36292:return Fm}}function Bm(i,e){i.uniform1fv(this.addr,e)}function km(i,e){const t=cs(e,this.size,2);i.uniform2fv(this.addr,t)}function zm(i,e){const t=cs(e,this.size,3);i.uniform3fv(this.addr,t)}function Gm(i,e){const t=cs(e,this.size,4);i.uniform4fv(this.addr,t)}function Hm(i,e){const t=cs(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function Vm(i,e){const t=cs(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function Wm(i,e){const t=cs(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function Xm(i,e){i.uniform1iv(this.addr,e)}function Ym(i,e){i.uniform2iv(this.addr,e)}function qm(i,e){i.uniform3iv(this.addr,e)}function Zm(i,e){i.uniform4iv(this.addr,e)}function Km(i,e){i.uniform1uiv(this.addr,e)}function Jm(i,e){i.uniform2uiv(this.addr,e)}function $m(i,e){i.uniform3uiv(this.addr,e)}function Qm(i,e){i.uniform4uiv(this.addr,e)}function jm(i,e,t){const n=this.cache,s=e.length,r=Yr(t,s);Vt(n,r)||(i.uniform1iv(this.addr,r),Wt(n,r));let a;this.type===i.SAMPLER_2D_SHADOW?a=qr(zh):a=kh;for(let o=0;o!==s;++o)t.setTexture2D(e[o]||a,r[o])}function eg(i,e,t){const n=this.cache,s=e.length,r=Yr(t,s);Vt(n,r)||(i.uniform1iv(this.addr,r),Wt(n,r));for(let a=0;a!==s;++a)t.setTexture3D(e[a]||Vh,r[a])}function tg(i,e,t){const n=this.cache,s=e.length,r=Yr(t,s);Vt(n,r)||(i.uniform1iv(this.addr,r),Wt(n,r));let a;this.type===i.SAMPLER_CUBE_SHADOW?a=qr(Gh):a=Wh;for(let o=0;o!==s;++o)t.setTextureCube(e[o]||a,r[o])}function ng(i,e,t){const n=this.cache,s=e.length,r=Yr(t,s);Vt(n,r)||(i.uniform1iv(this.addr,r),Wt(n,r));for(let a=0;a!==s;++a)t.setTexture2DArray(e[a]||Hh,r[a])}function ig(i){switch(i){case 5126:return Bm;case 35664:return km;case 35665:return zm;case 35666:return Gm;case 35674:return Hm;case 35675:return Vm;case 35676:return Wm;case 5124:case 35670:return Xm;case 35667:case 35671:return Ym;case 35668:case 35672:return qm;case 35669:case 35673:return Zm;case 5125:return Km;case 36294:return Jm;case 36295:return $m;case 36296:return Qm;case 35678:case 36198:case 36298:case 36306:case 35682:return jm;case 35679:case 36299:case 36307:return eg;case 35680:case 36300:case 36308:case 36293:return tg;case 36289:case 36303:case 36311:case 36292:return ng}}class sg{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=Om(t.type)}}class rg{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=ig(t.type)}}class ag{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){const s=this.seq;for(let r=0,a=s.length;r!==a;++r){const o=s[r];o.setValue(e,t[o.id],n)}}}const Ra=/(\w+)(\])?(\[|\.)?/g;function hc(i,e){i.seq.push(e),i.map[e.id]=e}function og(i,e,t){const n=i.name,s=n.length;for(Ra.lastIndex=0;;){const r=Ra.exec(n),a=Ra.lastIndex;let o=r[1];const c=r[2]==="]",l=r[3];if(c&&(o=o|0),l===void 0||l==="["&&a+2===s){hc(t,l===void 0?new sg(o,i,e):new rg(o,i,e));break}else{let f=t.map[o];f===void 0&&(f=new ag(o),hc(t,f)),t=f}}}class Ar{constructor(e,t){this.seq=[],this.map={};const n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){const o=e.getActiveUniform(t,a),c=e.getUniformLocation(t,o.name);og(o,c,this)}const s=[],r=[];for(const a of this.seq)a.type===e.SAMPLER_2D_SHADOW||a.type===e.SAMPLER_CUBE_SHADOW||a.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(e,t,n,s){const r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){const s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,a=t.length;r!==a;++r){const o=t[r],c=n[o.id];c.needsUpdate!==!1&&o.setValue(e,c.value,s)}}static seqWithValue(e,t){const n=[];for(let s=0,r=e.length;s!==r;++s){const a=e[s];a.id in t&&n.push(a)}return n}}function uc(i,e,t){const n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}const lg=37297;let cg=0;function hg(i,e){const t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=s;a<r;a++){const o=a+1;n.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return n.join(`
`)}const dc=new qe;function ug(i){dt._getMatrix(dc,dt.workingColorSpace,i);const e=`mat3( ${dc.elements.map(t=>t.toFixed(4))} )`;switch(dt.getTransfer(i)){case Dr:return[e,"LinearTransferOETF"];case Mt:return[e,"sRGBTransferOETF"];default:return We("WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function fc(i,e,t){const n=i.getShaderParameter(e,i.COMPILE_STATUS),r=(i.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";const a=/ERROR: 0:(\d+)/.exec(r);if(a){const o=parseInt(a[1]);return t.toUpperCase()+`

`+r+`

`+hg(i.getShaderSource(e),o)}else return r}function dg(i,e){const t=ug(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}const fg={[Gc]:"Linear",[Hc]:"Reinhard",[Vc]:"Cineon",[Ao]:"ACESFilmic",[Xc]:"AgX",[Yc]:"Neutral",[Wc]:"Custom"};function pg(i,e){const t=fg[e];return t===void 0?(We("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const gr=new I;function mg(){dt.getLuminanceCoefficients(gr);const i=gr.x.toFixed(4),e=gr.y.toFixed(4),t=gr.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function gg(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(bs).join(`
`)}function _g(i){const e=[];for(const t in i){const n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function xg(i,e){const t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){const r=i.getActiveAttrib(e,s),a=r.name;let o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),t[a]={type:r.type,location:i.getAttribLocation(e,a),locationSize:o}}return t}function bs(i){return i!==""}function pc(i,e){const t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function mc(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const vg=/^[ \t]*#include +<([\w\d./]+)>/gm;function yo(i){return i.replace(vg,Mg)}function Mg(i,e){const t=et[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return yo(t)}const Sg=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function gc(i){return i.replace(Sg,yg)}function yg(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function _c(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}const bg={[Sr]:"SHADOWMAP_TYPE_PCF",[Ss]:"SHADOWMAP_TYPE_VSM"};function Eg(i){return bg[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}const Tg={[Cs]:"ENVMAP_MODE_REFRACTION"};function wg(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":Tg[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}const Ag={[zc]:"ENVMAP_BLENDING_MULTIPLY",[Fu]:"ENVMAP_BLENDING_MIX",[Ou]:"ENVMAP_BLENDING_ADD"};function Rg(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":Ag[i.combine]||"ENVMAP_BLENDING_NONE"}function Cg(i,e,t,n){const s=i.getContext(),r=t.defines;let a=t.vertexShader,o=t.fragmentShader;const c=Eg(t),l=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=wg(t),f=Rg(t),u=gg(t),d=_g(r),p=s.createProgram();let x,m,g=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(x=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d].filter(bs).join(`
`),x.length>0&&(x+=`
`),m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d].filter(bs).join(`
`),m.length>0&&(m+=`
`)):(x=[_c(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(bs).join(`
`),m=[_c(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+h:"",t.envMap?"#define "+f:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==jn?"#define TONE_MAPPING":"",t.toneMapping!==jn?et.tonemapping_pars_fragment:"",t.toneMapping!==jn?pg("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",et.colorspace_pars_fragment,dg("linearToOutputTexel",t.outputColorSpace),mg(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(bs).join(`
`)),a=yo(a),a=pc(a,t),a=mc(a,t),o=yo(o),o=pc(o,t),o=mc(o,t),a=gc(a),o=gc(o),t.isRawShaderMaterial!==!0&&(g=`#version 300 es
`,x=[u,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+x,m=["#define varying in",t.glslVersion===vl?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===vl?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);const v=g+x+a,E=g+m+o,y=uc(s,s.VERTEX_SHADER,v),R=uc(s,s.FRAGMENT_SHADER,E);s.attachShader(p,y),s.attachShader(p,R),t.index0AttributeName!==void 0?s.bindAttribLocation(p,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(p,0,"position"),s.linkProgram(p);function w(C){if(i.debug.checkShaderErrors){const N=s.getProgramInfoLog(p)||"",B=s.getShaderInfoLog(y)||"",X=s.getShaderInfoLog(R)||"",D=N.trim(),G=B.trim(),q=X.trim();let k=!0,se=!0;if(s.getProgramParameter(p,s.LINK_STATUS)===!1)if(k=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,p,y,R);else{const Z=fc(s,y,"vertex"),ee=fc(s,R,"fragment");mt("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(p,s.VALIDATE_STATUS)+`

Material Name: `+C.name+`
Material Type: `+C.type+`

Program Info Log: `+D+`
`+Z+`
`+ee)}else D!==""?We("WebGLProgram: Program Info Log:",D):(G===""||q==="")&&(se=!1);se&&(C.diagnostics={runnable:k,programLog:D,vertexShader:{log:G,prefix:x},fragmentShader:{log:q,prefix:m}})}s.deleteShader(y),s.deleteShader(R),_=new Ar(s,p),b=xg(s,p)}let _;this.getUniforms=function(){return _===void 0&&w(this),_};let b;this.getAttributes=function(){return b===void 0&&w(this),b};let O=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return O===!1&&(O=s.getProgramParameter(p,lg)),O},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(p),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=cg++,this.cacheKey=e,this.usedTimes=1,this.program=p,this.vertexShader=y,this.fragmentShader=R,this}let Lg=0;class Pg{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){const s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(e){const t=this.materialCache.get(e);for(const n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const t=this.materialCache;let n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){const t=this.shaderCache;let n=t.get(e);return n===void 0&&(n=new Ig(e),t.set(e,n)),n}}class Ig{constructor(e){this.id=Lg++,this.code=e,this.usedTimes=0}}function Dg(i){return i===Ri||i===Lr||i===Pr}function Ng(i,e,t,n,s,r){const a=new ch,o=new Pg,c=new Set,l=[],h=new Map,f=n.logarithmicDepthBuffer,u={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function d(_){return c.add(_),_===0?"uv":`uv${_}`}function p(_,b,O,C,N,B){const X=C.fog,D=N.geometry,G=_.isMeshStandardMaterial||_.isMeshLambertMaterial||_.isMeshPhongMaterial?C.environment:null,q=_.isMeshStandardMaterial||_.isMeshLambertMaterial&&!_.envMap||_.isMeshPhongMaterial&&!_.envMap,k=e.get(_.envMap||G,q),se=u[_.type];let Z=n.precision;_.precision!==null&&(Z=n.getMaxPrecision(_.precision),Z!==_.precision&&We("WebGLProgram.getParameters:",_.precision,"not supported, using",Z,"instead."));const ee=D.morphAttributes.position||D.morphAttributes.normal||D.morphAttributes.color,ie=ee!==void 0?ee.length:0;let ce=0;D.morphAttributes.position!==void 0&&(ce=1),D.morphAttributes.normal!==void 0&&(ce=2),D.morphAttributes.color!==void 0&&(ce=3);let He,J,ye,Le;if(se){const Ee=Pn[se];He=Ee.vertexShader,J=Ee.fragmentShader}else{He=_.vertexShader,J=_.fragmentShader;const Ee=o.getVertexShaderStage(_),vt=o.getFragmentShaderStage(_);o.update(_,Ee,vt),ye=Ee.id,Le=vt.id}const Be=i.getRenderTarget(),be=i.state.buffers.depth.getReversed(),ke=N.isInstancedMesh===!0,wt=N.isBatchedMesh===!0,Ve=!!_.map,nt=!!_.matcap,at=!!k,ne=at&&k.isPMREMTexture===!0,pe=!!_.aoMap,ue=!!_.lightMap,Ce=!!_.bumpMap&&_.wireframe===!1,Se=!!_.normalMap,Ke=!!_.displacementMap,Ue=!!_.emissiveMap,ot=!!_.metalnessMap,ct=!!_.roughnessMap,gt=_.anisotropy>0,F=_.clearcoat>0,Ft=_.diffuseRoughness>0,st=_.dispersion>0,St=_.retroreflectivity>0,xe=_.iridescence>0,Pt=_.sheen>0,ze=_.transmission>0,Xe=gt&&!!_.anisotropyMap,T=F&&!!_.clearcoatMap,M=F&&!!_.clearcoatNormalMap,H=F&&!!_.clearcoatRoughnessMap,re=Ft&&!!_.diffuseRoughnessMap,te=xe&&!!_.iridescenceMap,de=xe&&!!_.iridescenceThicknessMap,ve=Pt&&!!_.sheenColorMap,$=Pt&&!!_.sheenRoughnessMap,Q=!!_.specularMap,me=!!_.specularColorMap,P=!!_.specularIntensityMap,j=ze&&!!_.transmissionMap,K=ze&&!!_.thicknessMap,ge=!!_.gradientMap,le=!!_.alphaMap,fe=_.alphaTest>0,Fe=!!_.alphaHash,je=!!_.extensions;let oe=jn;_.toneMapped&&(Be===null||Be.isXRRenderTarget===!0)&&(oe=i.toneMapping);const Oe=ne?k.isCompressedCubeTexture?k.image[0].mipmaps:k.mipmaps:null,Qe={shaderID:se,shaderType:_.type,shaderName:_.name,vertexShader:He,fragmentShader:J,defines:_.defines,customVertexShaderID:ye,customFragmentShaderID:Le,isRawShaderMaterial:_.isRawShaderMaterial===!0,glslVersion:_.glslVersion,precision:Z,batching:wt,batchingColor:wt&&N._colorsTexture!==null,instancing:ke,instancingColor:ke&&N.instanceColor!==null,instancingMorph:ke&&N.morphTexture!==null,outputColorSpace:Be===null?i.outputColorSpace:Be.isXRRenderTarget===!0?Be.texture.colorSpace:dt.workingColorSpace,alphaToCoverage:!!_.alphaToCoverage,map:Ve,matcap:nt,envMap:at,envMapMode:at&&k.mapping,envMapPMREM:ne,envMapMaxLod:ne?Oe.length-1:null,envMapSize:ne?Oe[0].width:null,aoMap:pe,lightMap:ue,bumpMap:Ce,normalMap:Se,displacementMap:Ke,emissiveMap:Ue,normalMapObjectSpace:Se&&_.normalMapType===zu,normalMapTangentSpace:Se&&_.normalMapType===go,packedNormalMap:Se&&_.normalMapType===go&&Dg(_.normalMap.format),metalnessMap:ot,roughnessMap:ct,anisotropy:gt,anisotropyMap:Xe,clearcoat:F,clearcoatMap:T,clearcoatNormalMap:M,clearcoatRoughnessMap:H,diffuseRoughness:Ft,diffuseRoughnessMap:re,dispersion:st,retroreflection:St,iridescence:xe,iridescenceMap:te,iridescenceThicknessMap:de,sheen:Pt,sheenColorMap:ve,sheenRoughnessMap:$,specularMap:Q,specularColorMap:me,specularIntensityMap:P,transmission:ze,transmissionMap:j,thicknessMap:K,gradientMap:ge,opaque:_.transparent===!1&&_.blending===Ti&&_.alphaToCoverage===!1,alphaMap:le,alphaTest:fe,alphaHash:Fe,combine:_.combine,mapUv:Ve&&d(_.map.channel),aoMapUv:pe&&d(_.aoMap.channel),lightMapUv:ue&&d(_.lightMap.channel),bumpMapUv:Ce&&d(_.bumpMap.channel),normalMapUv:Se&&d(_.normalMap.channel),displacementMapUv:Ke&&d(_.displacementMap.channel),emissiveMapUv:Ue&&d(_.emissiveMap.channel),metalnessMapUv:ot&&d(_.metalnessMap.channel),roughnessMapUv:ct&&d(_.roughnessMap.channel),anisotropyMapUv:Xe&&d(_.anisotropyMap.channel),clearcoatMapUv:T&&d(_.clearcoatMap.channel),clearcoatNormalMapUv:M&&d(_.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:H&&d(_.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:re&&d(_.diffuseRoughnessMap.channel),iridescenceMapUv:te&&d(_.iridescenceMap.channel),iridescenceThicknessMapUv:de&&d(_.iridescenceThicknessMap.channel),sheenColorMapUv:ve&&d(_.sheenColorMap.channel),sheenRoughnessMapUv:$&&d(_.sheenRoughnessMap.channel),specularMapUv:Q&&d(_.specularMap.channel),specularColorMapUv:me&&d(_.specularColorMap.channel),specularIntensityMapUv:P&&d(_.specularIntensityMap.channel),transmissionMapUv:j&&d(_.transmissionMap.channel),thicknessMapUv:K&&d(_.thicknessMap.channel),alphaMapUv:le&&d(_.alphaMap.channel),vertexTangents:!!D.attributes.tangent&&(Se||gt),vertexNormals:!!D.attributes.normal,vertexColors:_.vertexColors,vertexAlphas:_.vertexColors===!0&&!!D.attributes.color&&D.attributes.color.itemSize===4,pointsUvs:N.isPoints===!0&&!!D.attributes.uv&&(Ve||le),fog:!!X,useFog:_.fog===!0,fogExp2:!!X&&X.isFogExp2,flatShading:_.wireframe===!1&&(_.flatShading===!0||D.attributes.normal===void 0&&Se===!1&&(_.isMeshLambertMaterial||_.isMeshPhongMaterial||_.isMeshStandardMaterial||_.isMeshPhysicalMaterial)),sizeAttenuation:_.sizeAttenuation===!0,logarithmicDepthBuffer:f,reversedDepthBuffer:be,skinning:N.isSkinnedMesh===!0,hasPositionAttribute:D.attributes.position!==void 0,morphTargets:D.morphAttributes.position!==void 0,morphNormals:D.morphAttributes.normal!==void 0,morphColors:D.morphAttributes.color!==void 0,morphTargetsCount:ie,morphTextureStride:ce,numSunLights:b.sun.length,numDirLights:b.directional.length,numPointLights:b.point.length,numSpotLights:b.spot.length,numSpotLightMaps:b.spotLightMap.length,numRectAreaLights:b.rectArea.length,numHemiLights:b.hemi.length,numSunLightShadows:b.sunShadowMap.length,numDirLightShadows:b.directionalShadowMap.length,numPointLightShadows:b.pointShadowMap.length,numSpotLightShadows:b.spotShadowMap.length,numSpotLightShadowsWithMaps:b.numSpotLightShadowsWithMaps,numLightProbes:b.numLightProbes,numLightProbeGrids:B.filter(Ee=>Ee.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:_.dithering,shadowMapEnabled:i.shadowMap.enabled&&O.length>0,shadowMapType:i.shadowMap.type,toneMapping:oe,decodeVideoTexture:Ve&&_.map.isVideoTexture===!0&&dt.getTransfer(_.map.colorSpace)===Mt,decodeVideoTextureEmissive:Ue&&_.emissiveMap.isVideoTexture===!0&&dt.getTransfer(_.emissiveMap.colorSpace)===Mt,premultipliedAlpha:_.premultipliedAlpha,doubleSided:_.side===pn,flipSided:_.side===hn,useDepthPacking:_.depthPacking>=0,depthPacking:_.depthPacking||0,index0AttributeName:_.index0AttributeName,extensionClipCullDistance:je&&_.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(je&&_.extensions.multiDraw===!0||wt)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:_.customProgramCacheKey()};return Qe.vertexUv1s=c.has(1),Qe.vertexUv2s=c.has(2),Qe.vertexUv3s=c.has(3),c.clear(),Qe}function x(_){const b=[];if(_.shaderID?b.push(_.shaderID):(b.push(_.customVertexShaderID),b.push(_.customFragmentShaderID)),_.defines!==void 0)for(const O in _.defines)b.push(O),b.push(_.defines[O]);return _.isRawShaderMaterial===!1&&(m(b,_),g(b,_),b.push(i.outputColorSpace)),b.push(_.customProgramCacheKey),b.join()}function m(_,b){_.push(b.precision),_.push(b.outputColorSpace),_.push(b.envMapMode),_.push(b.envMapPMREM),_.push(b.envMapMaxLod),_.push(b.envMapSize),_.push(b.mapUv),_.push(b.alphaMapUv),_.push(b.lightMapUv),_.push(b.aoMapUv),_.push(b.bumpMapUv),_.push(b.normalMapUv),_.push(b.displacementMapUv),_.push(b.emissiveMapUv),_.push(b.metalnessMapUv),_.push(b.roughnessMapUv),_.push(b.anisotropyMapUv),_.push(b.clearcoatMapUv),_.push(b.clearcoatNormalMapUv),_.push(b.clearcoatRoughnessMapUv),_.push(b.diffuseRoughnessMapUv),_.push(b.iridescenceMapUv),_.push(b.iridescenceThicknessMapUv),_.push(b.sheenColorMapUv),_.push(b.sheenRoughnessMapUv),_.push(b.specularMapUv),_.push(b.specularColorMapUv),_.push(b.specularIntensityMapUv),_.push(b.transmissionMapUv),_.push(b.thicknessMapUv),_.push(b.combine),_.push(b.fogExp2),_.push(b.sizeAttenuation),_.push(b.morphTargetsCount),_.push(b.numSunLights),_.push(b.numDirLights),_.push(b.numPointLights),_.push(b.numSpotLights),_.push(b.numSpotLightMaps),_.push(b.numHemiLights),_.push(b.numRectAreaLights),_.push(b.numSunLightShadows),_.push(b.numDirLightShadows),_.push(b.numPointLightShadows),_.push(b.numSpotLightShadows),_.push(b.numSpotLightShadowsWithMaps),_.push(b.numLightProbes),_.push(b.numLightProbeGrids),_.push(b.shadowMapType),_.push(b.toneMapping),_.push(b.numClippingPlanes),_.push(b.numClipIntersection),_.push(b.depthPacking)}function g(_,b){a.disableAll(),b.instancing&&a.enable(0),b.instancingColor&&a.enable(1),b.instancingMorph&&a.enable(2),b.matcap&&a.enable(3),b.envMap&&a.enable(4),b.normalMapObjectSpace&&a.enable(5),b.normalMapTangentSpace&&a.enable(6),b.clearcoat&&a.enable(7),b.iridescence&&a.enable(8),b.alphaTest&&a.enable(9),b.vertexColors&&a.enable(10),b.vertexAlphas&&a.enable(11),b.vertexUv1s&&a.enable(12),b.vertexUv2s&&a.enable(13),b.vertexUv3s&&a.enable(14),b.vertexTangents&&a.enable(15),b.anisotropy&&a.enable(16),b.alphaHash&&a.enable(17),b.batching&&a.enable(18),b.dispersion&&a.enable(19),b.retroreflection&&a.enable(24),b.diffuseRoughness&&a.enable(25),b.batchingColor&&a.enable(20),b.gradientMap&&a.enable(21),b.packedNormalMap&&a.enable(22),b.vertexNormals&&a.enable(23),_.push(a.mask),a.disableAll(),b.fog&&a.enable(0),b.useFog&&a.enable(1),b.flatShading&&a.enable(2),b.logarithmicDepthBuffer&&a.enable(3),b.reversedDepthBuffer&&a.enable(4),b.skinning&&a.enable(5),b.morphTargets&&a.enable(6),b.morphNormals&&a.enable(7),b.morphColors&&a.enable(8),b.premultipliedAlpha&&a.enable(9),b.shadowMapEnabled&&a.enable(10),b.doubleSided&&a.enable(11),b.flipSided&&a.enable(12),b.useDepthPacking&&a.enable(13),b.dithering&&a.enable(14),b.transmission&&a.enable(15),b.sheen&&a.enable(16),b.opaque&&a.enable(17),b.pointsUvs&&a.enable(18),b.decodeVideoTexture&&a.enable(19),b.decodeVideoTextureEmissive&&a.enable(20),b.alphaToCoverage&&a.enable(21),b.numLightProbeGrids>0&&a.enable(22),b.hasPositionAttribute&&a.enable(23),_.push(a.mask)}function v(_){const b=u[_.type];let O;if(b){const C=Pn[b];O=nf.clone(C.uniforms)}else O=_.uniforms;return O}function E(_,b){let O=h.get(b);return O!==void 0?++O.usedTimes:(O=new Cg(i,b,_,s),l.push(O),h.set(b,O)),O}function y(_){if(--_.usedTimes===0){const b=l.indexOf(_);l[b]=l[l.length-1],l.pop(),h.delete(_.cacheKey),_.destroy()}}function R(_){o.remove(_)}function w(){o.dispose()}return{getParameters:p,getProgramCacheKey:x,getUniforms:v,acquireProgram:E,releaseProgram:y,releaseShaderCache:R,programs:l,dispose:w}}function Ug(){let i=new WeakMap;function e(a){return i.has(a)}function t(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,c){i.get(a)[o]=c}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function Fg(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.materialVariant!==e.materialVariant?i.materialVariant-e.materialVariant:i.z!==e.z?i.z-e.z:i.id-e.id}function xc(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function vc(){const i=[];let e=0;const t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function a(u){let d=0;return u.isInstancedMesh&&(d+=2),u.isSkinnedMesh&&(d+=1),d}function o(u,d,p,x,m,g){let v=i[e];return v===void 0?(v={id:u.id,object:u,geometry:d,material:p,materialVariant:a(u),groupOrder:x,renderOrder:u.renderOrder,z:m,group:g},i[e]=v):(v.id=u.id,v.object=u,v.geometry=d,v.material=p,v.materialVariant=a(u),v.groupOrder=x,v.renderOrder=u.renderOrder,v.z=m,v.group=g),e++,v}function c(u,d,p,x,m,g,v){v.reversedDepth===!0&&(m=-m);const E=o(u,d,p,x,m,g);p.transmission>0?n.push(E):p.transparent===!0?s.push(E):t.push(E)}function l(u,d,p,x,m,g){const v=o(u,d,p,x,m,g);p.transmission>0?n.unshift(v):p.transparent===!0?s.unshift(v):t.unshift(v)}function h(u,d){t.length>1&&t.sort(u||Fg),n.length>1&&n.sort(d||xc),s.length>1&&s.sort(d||xc)}function f(){for(let u=e,d=i.length;u<d;u++){const p=i[u];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:c,unshift:l,finish:f,sort:h}}function Og(){let i=new WeakMap;function e(n,s){const r=i.get(n);let a;return r===void 0?(a=new vc,i.set(n,[a])):s>=r.length?(a=new vc,r.push(a)):a=r[s],a}function t(){i=new WeakMap}return{get:e,dispose:t}}function Bg(){const i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new I,color:new Ye};break;case"SpotLight":t={position:new I,direction:new I,color:new Ye,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new I,color:new Ye,distance:0,decay:0};break;case"HemisphereLight":t={direction:new I,skyColor:new Ye,groundColor:new Ye};break;case"RectAreaLight":t={color:new Ye,position:new I,halfWidth:new I,halfHeight:new I};break}return i[e.id]=t,t}}}function kg(){const i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new he};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new he};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new he,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}let zg=0;function Gg(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function Hg(i){const e=new Bg,t=kg(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new I);const s=new I,r=new bt,a=new bt;function o(l){let h=0,f=0,u=0;for(let B=0;B<9;B++)n.probe[B].set(0,0,0);let d=0,p=0,x=0,m=0,g=0,v=0,E=0,y=0,R=0,w=0,_=0,b=0,O=0,C=0;l.sort(Gg);for(let B=0,X=l.length;B<X;B++){const D=l[B],G=D.color,q=D.intensity,k=D.distance;let se=null;if(D.shadow&&D.shadow.map&&(D.shadow.map.texture.format===Ri?se=D.shadow.map.texture:se=D.shadow.map.depthTexture||D.shadow.map.texture),D.isAmbientLight)h+=G.r*q,f+=G.g*q,u+=G.b*q;else if(D.isLightProbe){for(let Z=0;Z<9;Z++)n.probe[Z].addScaledVector(D.sh.coefficients[Z],q);C++}else if(D.isSunLight){const Z=e.get(D);if(Z.color.copy(D.color).multiplyScalar(D.intensity),D.castShadow){const ee=D.shadow,ie=t.get(D);ie.shadowIntensity=ee.intensity,ie.shadowBias=ee.bias,ie.shadowNormalBias=ee.normalBias,ie.shadowRadius=ee.radius,ie.shadowMapSize.copy(ee.mapSize).multiply(ee.getFrameExtents()),n.sunShadow[p]=ie,n.sunShadowMap[p]=se;const ce=ee.getViewportCount();for(let He=0;He<ce;He++)n.sunShadowMatrix[x+He]=ee.getMatrix(He),n.sunShadowCascade[x+He]=ee._cascadeData[He];x+=ce,p++}n.sun[d]=Z,d++}else if(D.isDirectionalLight){const Z=e.get(D);if(Z.color.copy(D.color).multiplyScalar(D.intensity),D.castShadow){const ee=D.shadow,ie=t.get(D);ie.shadowIntensity=ee.intensity,ie.shadowBias=ee.bias,ie.shadowNormalBias=ee.normalBias,ie.shadowRadius=ee.radius,ie.shadowMapSize=ee.mapSize,n.directionalShadow[m]=ie,n.directionalShadowMap[m]=se,n.directionalShadowMatrix[m]=D.shadow.matrix,R++}n.directional[m]=Z,m++}else if(D.isSpotLight){const Z=e.get(D);Z.position.setFromMatrixPosition(D.matrixWorld),Z.color.copy(G).multiplyScalar(q),Z.distance=k,Z.coneCos=Math.cos(D.angle),Z.penumbraCos=Math.cos(D.angle*(1-D.penumbra)),Z.decay=D.decay,n.spot[v]=Z;const ee=D.shadow;if(D.map&&(n.spotLightMap[b]=D.map,b++,ee.updateMatrices(D),D.castShadow&&O++),n.spotLightMatrix[v]=ee.matrix,D.castShadow){const ie=t.get(D);ie.shadowIntensity=ee.intensity,ie.shadowBias=ee.bias,ie.shadowNormalBias=ee.normalBias,ie.shadowRadius=ee.radius,ie.shadowMapSize=ee.mapSize,n.spotShadow[v]=ie,n.spotShadowMap[v]=se,_++}v++}else if(D.isRectAreaLight){const Z=e.get(D);Z.color.copy(G).multiplyScalar(q),Z.halfWidth.set(D.width*.5,0,0),Z.halfHeight.set(0,D.height*.5,0),n.rectArea[E]=Z,E++}else if(D.isPointLight){const Z=e.get(D);if(Z.color.copy(D.color).multiplyScalar(D.intensity),Z.distance=D.distance,Z.decay=D.decay,D.castShadow){const ee=D.shadow,ie=t.get(D);ie.shadowIntensity=ee.intensity,ie.shadowBias=ee.bias,ie.shadowNormalBias=ee.normalBias,ie.shadowRadius=ee.radius,ie.shadowMapSize=ee.mapSize,ie.shadowCameraNear=ee.camera.near,ie.shadowCameraFar=ee.camera.far,n.pointShadow[g]=ie,n.pointShadowMap[g]=se,n.pointShadowMatrix[g]=D.shadow.matrix,w++}n.point[g]=Z,g++}else if(D.isHemisphereLight){const Z=e.get(D);Z.skyColor.copy(D.color).multiplyScalar(q),Z.groundColor.copy(D.groundColor).multiplyScalar(q),n.hemi[y]=Z,y++}}E>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Te.LTC_FLOAT_1,n.rectAreaLTC2=Te.LTC_FLOAT_2):(n.rectAreaLTC1=Te.LTC_HALF_1,n.rectAreaLTC2=Te.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=f,n.ambient[2]=u;const N=n.hash;(N.sunLength!==d||N.directionalLength!==m||N.pointLength!==g||N.spotLength!==v||N.rectAreaLength!==E||N.hemiLength!==y||N.numSunShadows!==p||N.numDirectionalShadows!==R||N.numPointShadows!==w||N.numSpotShadows!==_||N.numSpotMaps!==b||N.numLightProbes!==C)&&(n.sun.length=d,n.directional.length=m,n.spot.length=v,n.rectArea.length=E,n.point.length=g,n.hemi.length=y,n.sunShadow.length=p,n.sunShadowMap.length=p,n.sunShadowMatrix.length=x,n.sunShadowCascade.length=x,n.directionalShadow.length=R,n.directionalShadowMap.length=R,n.directionalShadowMatrix.length=R,n.pointShadow.length=w,n.pointShadowMap.length=w,n.pointShadowMatrix.length=w,n.spotShadow.length=_,n.spotShadowMap.length=_,n.spotLightMatrix.length=_+b-O,n.spotLightMap.length=b,n.numSpotLightShadowsWithMaps=O,n.numLightProbes=C,N.sunLength=d,N.directionalLength=m,N.pointLength=g,N.spotLength=v,N.rectAreaLength=E,N.hemiLength=y,N.numSunShadows=p,N.numDirectionalShadows=R,N.numPointShadows=w,N.numSpotShadows=_,N.numSpotMaps=b,N.numLightProbes=C,n.version=zg++)}function c(l,h){let f=0,u=0,d=0,p=0,x=0,m=0;const g=h.matrixWorldInverse;for(let v=0,E=l.length;v<E;v++){const y=l[v];if(y.isSunLight){const R=n.sun[f];R.direction.setFromMatrixPosition(y.matrixWorld),R.direction.transformDirection(g),f++}else if(y.isDirectionalLight){const R=n.directional[u];R.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),R.direction.sub(s),R.direction.transformDirection(g),u++}else if(y.isSpotLight){const R=n.spot[p];R.position.setFromMatrixPosition(y.matrixWorld),R.position.applyMatrix4(g),R.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),R.direction.sub(s),R.direction.transformDirection(g),p++}else if(y.isRectAreaLight){const R=n.rectArea[x];R.position.setFromMatrixPosition(y.matrixWorld),R.position.applyMatrix4(g),a.identity(),r.copy(y.matrixWorld),r.premultiply(g),a.extractRotation(r),R.halfWidth.set(y.width*.5,0,0),R.halfHeight.set(0,y.height*.5,0),R.halfWidth.applyMatrix4(a),R.halfHeight.applyMatrix4(a),x++}else if(y.isPointLight){const R=n.point[d];R.position.setFromMatrixPosition(y.matrixWorld),R.position.applyMatrix4(g),d++}else if(y.isHemisphereLight){const R=n.hemi[m];R.direction.setFromMatrixPosition(y.matrixWorld),R.direction.transformDirection(g),m++}}}return{setup:o,setupView:c,state:n}}function Mc(i){const e=new Hg(i),t=[],n=[],s=[];function r(f){h.camera=f,t.length=0,n.length=0,s.length=0}function a(f){f.isLightProbeGrid?s.push(f):t.push(f)}function o(f){n.push(f)}function c(){e.setup(t),s.sort((f,u)=>f.priority-u.priority||f.id-u.id)}function l(f){e.setupView(t,f)}const h={lightsArray:t,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:c,setupLightsView:l,pushLight:a,pushShadow:o}}function Vg(i){let e=new WeakMap;function t(s,r=0){const a=e.get(s);let o;return a===void 0?(o=new Mc(i),e.set(s,[o])):r>=a.length?(o=new Mc(i),a.push(o)):o=a[r],o}function n(){e=new WeakMap}return{get:t,dispose:n}}const Wg=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Xg=`uniform sampler2D shadow_pass;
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
}`,Yg=[new I(1,0,0),new I(-1,0,0),new I(0,1,0),new I(0,-1,0),new I(0,0,1),new I(0,0,-1)],qg=[new I(0,-1,0),new I(0,-1,0),new I(0,0,1),new I(0,0,-1),new I(0,-1,0),new I(0,-1,0)],Sc=new bt,vs=new I,Ca=new I;function Zg(i,e,t){let n=new Is;const s=new he,r=new he,a=new Ct,o=new of,c=new lf,l={},h=t.maxTextureSize,f={[Ai]:hn,[hn]:Ai,[pn]:pn},u=new mi({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new he},radius:{value:4}},vertexShader:Wg,fragmentShader:Xg}),d=u.clone();d.defines.HORIZONTAL_PASS=1;const p=new Ut;p.setAttribute("position",new gn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const x=new xt(p,u),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Sr;let g=this.type;this.render=function(w,_,b){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||w.length===0)return;this.type===_u&&(We("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Sr);const O=i.getRenderTarget(),C=i.getActiveCubeFace(),N=i.getActiveMipmapLevel(),B=i.state;B.setBlending(ji),B.buffers.depth.getReversed()===!0?B.buffers.color.setClear(0,0,0,0):B.buffers.color.setClear(1,1,1,1),B.buffers.depth.setTest(!0),B.setScissorTest(!1);const X=g!==this.type;X&&_.traverse(function(D){D.material&&(Array.isArray(D.material)?D.material.forEach(G=>G.needsUpdate=!0):D.material.needsUpdate=!0)});for(let D=0,G=w.length;D<G;D++){const q=w[D],k=q.shadow;if(k===void 0){We("WebGLShadowMap:",q,"has no shadow.");continue}if(k.autoUpdate===!1&&k.needsUpdate===!1)continue;s.copy(k.mapSize);const se=k.getFrameExtents();s.multiply(se),r.copy(k.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/se.x),s.x=r.x*se.x,k.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/se.y),s.y=r.y*se.y,k.mapSize.y=r.y));const Z=i.state.buffers.depth.getReversed();if(k.camera._reversedDepth=Z,k.map===null||X===!0){if(k.map!==null&&(k.map.depthTexture!==null&&(k.map.depthTexture.dispose(),k.map.depthTexture=null),k.map.dispose()),this.type===Ss){if(q.isPointLight){We("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}k.map=new Un(s.x,s.y,{format:Ri,type:On,minFilter:cn,magFilter:cn,generateMipmaps:!1}),k.map.texture.name=q.name+".shadowMap",k.map.depthTexture=new is(s.x,s.y,In),k.map.depthTexture.name=q.name+".shadowMapDepth",k.map.depthTexture.format=fi,k.map.depthTexture.compareFunction=null,k.map.depthTexture.minFilter=$t,k.map.depthTexture.magFilter=$t}else q.isPointLight?(k.map=new qo(s.x),k.map.depthTexture=new xh(s.x,Fn)):(k.map=new Un(s.x,s.y),k.map.depthTexture=new is(s.x,s.y,Fn)),k.map.depthTexture.name=q.name+".shadowMap",k.map.depthTexture.format=fi,this.type===Sr?(k.map.depthTexture.compareFunction=Z?nh:th,k.map.depthTexture.minFilter=cn,k.map.depthTexture.magFilter=cn):(k.map.depthTexture.compareFunction=null,k.map.depthTexture.minFilter=$t,k.map.depthTexture.magFilter=$t);k.camera.updateProjectionMatrix()}k.map.isWebGLCubeRenderTarget!==!0&&(k.map.width!==s.x||k.map.height!==s.y)&&k.map.setSize(s.x,s.y);const ee=k.map.isWebGLCubeRenderTarget?6:k.getViewportCount();q.isPointLight!==!0&&k.updateMatrices(q,b);const ie=(k.camera.layers.mask&4294967294)!==0?k.camera.layers:b.layers;for(let ce=0;ce<ee;ce++){const He=k.getCamera(ce);if(q.isPointLight){const J=k.camera,ye=k.matrix,Le=q.distance||J.far;Le!==J.far&&(J.far=Le,J.updateProjectionMatrix()),vs.setFromMatrixPosition(q.matrixWorld),J.position.copy(vs),Ca.copy(J.position),Ca.add(Yg[ce]),J.up.copy(qg[ce]),J.lookAt(Ca),J.updateMatrixWorld(),ye.makeTranslation(-vs.x,-vs.y,-vs.z),Sc.multiplyMatrices(J.projectionMatrix,J.matrixWorldInverse),k._frustum.setFromProjectionMatrix(Sc,J.coordinateSystem,J.reversedDepth)}if(k.map.isWebGLCubeRenderTarget)i.setRenderTarget(k.map,ce),i.clear();else{ce===0&&(i.setRenderTarget(k.map),i.clear());const J=k.getViewport(ce);a.set(r.x*J.x,r.y*J.y,r.x*J.z,r.y*J.w),B.viewport(a)}n=k.getFrustum(ce),y(_,b,He,q,ie,this.type)}k.isPointLightShadow!==!0&&this.type===Ss&&v(k,b),k.needsUpdate=!1}g=this.type,m.needsUpdate=!1,i.setRenderTarget(O,C,N)};function v(w,_){const b=e.update(x);u.defines.VSM_SAMPLES!==w.blurSamples&&(u.defines.VSM_SAMPLES=w.blurSamples,d.defines.VSM_SAMPLES=w.blurSamples,u.needsUpdate=!0,d.needsUpdate=!0),w.mapPass===null?w.mapPass=new Un(s.x,s.y,{format:Ri,type:On}):(w.mapPass.width!==w.map.width||w.mapPass.height!==w.map.height)&&w.mapPass.setSize(w.map.width,w.map.height),u.uniforms.shadow_pass.value=w.map.depthTexture,u.uniforms.resolution.value.set(w.map.width,w.map.height),u.uniforms.radius.value=w.radius,i.setRenderTarget(w.mapPass),i.clear(),i.renderBufferDirect(_,null,b,u,x,null),d.uniforms.shadow_pass.value=w.mapPass.texture,d.uniforms.resolution.value.set(w.map.width,w.map.height),d.uniforms.radius.value=w.radius,i.setRenderTarget(w.map),i.clear(),i.renderBufferDirect(_,null,b,d,x,null)}function E(w,_,b,O){let C=null;const N=b.isPointLight===!0?w.customDistanceMaterial:w.customDepthMaterial;if(N!==void 0)C=N;else if(C=b.isPointLight===!0?c:o,i.localClippingEnabled&&_.clipShadows===!0&&Array.isArray(_.clippingPlanes)&&_.clippingPlanes.length!==0||_.displacementMap&&_.displacementScale!==0||_.alphaMap&&_.alphaTest>0||_.map&&_.alphaTest>0||_.alphaToCoverage===!0){const B=C.uuid,X=_.uuid;let D=l[B];D===void 0&&(D={},l[B]=D);let G=D[X];G===void 0&&(G=C.clone(),D[X]=G,_.addEventListener("dispose",R)),C=G}if(C.visible=_.visible,C.wireframe=_.wireframe,O===Ss?C.side=_.shadowSide!==null?_.shadowSide:_.side:C.side=_.shadowSide!==null?_.shadowSide:f[_.side],C.alphaMap=_.alphaMap,C.alphaTest=_.alphaToCoverage===!0?.5:_.alphaTest,C.map=_.map,C.clipShadows=_.clipShadows,C.clippingPlanes=_.clippingPlanes,C.clipIntersection=_.clipIntersection,C.displacementMap=_.displacementMap,C.displacementScale=_.displacementScale,C.displacementBias=_.displacementBias,C.wireframeLinewidth=_.wireframeLinewidth,C.linewidth=_.linewidth,b.isPointLight===!0&&C.isMeshDistanceMaterial===!0){const B=i.properties.get(C);B.light=b}return C}function y(w,_,b,O,C,N){if(w.visible===!1)return;if(w.layers.test(C)&&(w.isMesh||w.isLine||w.isPoints)&&(w.castShadow||w.receiveShadow&&N===Ss)&&(!w.frustumCulled||w.intersectsFrustum(n))){w.modelViewMatrix.multiplyMatrices(b.matrixWorldInverse,w.matrixWorld);const D=e.update(w),G=w.material;if(Array.isArray(G)){const q=D.groups;for(let k=0,se=q.length;k<se;k++){const Z=q[k],ee=G[Z.materialIndex];if(ee&&ee.visible){const ie=E(w,ee,O,N);w.onBeforeShadow(i,w,_,b,D,ie,Z),i.renderBufferDirect(b,null,D,ie,w,Z),w.onAfterShadow(i,w,_,b,D,ie,Z)}}}else if(G.visible){const q=E(w,G,O,N);w.onBeforeShadow(i,w,_,b,D,q,null),i.renderBufferDirect(b,null,D,q,w,null),w.onAfterShadow(i,w,_,b,D,q,null)}}const X=w.children;for(let D=0,G=X.length;D<G;D++)y(X[D],_,b,O,C,N)}function R(w){w.target.removeEventListener("dispose",R);for(const b in l){const O=l[b],C=w.target.uuid;C in O&&(O[C].dispose(),delete O[C])}}}function Kg(i,e){function t(){let P=!1;const j=new Ct;let K=null;const ge=new Ct(0,0,0,0);return{setMask:function(le){K!==le&&!P&&(i.colorMask(le,le,le,le),K=le)},setLocked:function(le){P=le},setClear:function(le,fe,Fe,je,oe){oe===!0&&(le*=je,fe*=je,Fe*=je),j.set(le,fe,Fe,je),ge.equals(j)===!1&&(i.clearColor(le,fe,Fe,je),ge.copy(j))},reset:function(){P=!1,K=null,ge.set(-1,0,0,0)}}}function n(){let P=!1,j=!1,K=null,ge=null,le=null;return{setReversed:function(fe){if(j!==fe){const Fe=e.get("EXT_clip_control");fe?Fe.clipControlEXT(Fe.LOWER_LEFT_EXT,Fe.ZERO_TO_ONE_EXT):Fe.clipControlEXT(Fe.LOWER_LEFT_EXT,Fe.NEGATIVE_ONE_TO_ONE_EXT),j=fe;const je=le;le=null,this.setClear(je)}},getReversed:function(){return j},setTest:function(fe){fe?be(i.DEPTH_TEST):ke(i.DEPTH_TEST)},setMask:function(fe){K!==fe&&!P&&(i.depthMask(fe),K=fe)},setFunc:function(fe){if(j&&(fe=Ju[fe]),ge!==fe){switch(fe){case Pa:i.depthFunc(i.NEVER);break;case Ia:i.depthFunc(i.ALWAYS);break;case Da:i.depthFunc(i.LESS);break;case Rs:i.depthFunc(i.LEQUAL);break;case Na:i.depthFunc(i.EQUAL);break;case Ua:i.depthFunc(i.GEQUAL);break;case Fa:i.depthFunc(i.GREATER);break;case Oa:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}ge=fe}},setLocked:function(fe){P=fe},setClear:function(fe){le!==fe&&(le=fe,j&&(fe=1-fe),i.clearDepth(fe))},reset:function(){P=!1,K=null,ge=null,le=null,j=!1}}}function s(){let P=!1,j=null,K=null,ge=null,le=null,fe=null,Fe=null,je=null,oe=null;return{setTest:function(Oe){P||(Oe?be(i.STENCIL_TEST):ke(i.STENCIL_TEST))},setMask:function(Oe){j!==Oe&&!P&&(i.stencilMask(Oe),j=Oe)},setFunc:function(Oe,Qe,Ee){(K!==Oe||ge!==Qe||le!==Ee)&&(i.stencilFunc(Oe,Qe,Ee),K=Oe,ge=Qe,le=Ee)},setOp:function(Oe,Qe,Ee){(fe!==Oe||Fe!==Qe||je!==Ee)&&(i.stencilOp(Oe,Qe,Ee),fe=Oe,Fe=Qe,je=Ee)},setLocked:function(Oe){P=Oe},setClear:function(Oe){oe!==Oe&&(i.clearStencil(Oe),oe=Oe)},reset:function(){P=!1,j=null,K=null,ge=null,le=null,fe=null,Fe=null,je=null,oe=null}}}const r=new t,a=new n,o=new s;let c={};const l=new WeakMap;let h={},f={},u={},d=new WeakMap,p=[],x=null,m=!1,g=null,v=null,E=null,y=null,R=null,w=null,_=null,b=new Ye(0,0,0),O=0,C=!1,N=null,B=null,X=null,D=null,G=null;const q=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let k=!1,se=0;const Z=i.getParameter(i.VERSION);Z.indexOf("WebGL")!==-1?(se=parseFloat(/^WebGL (\d)/.exec(Z)[1]),k=se>=1):Z.indexOf("OpenGL ES")!==-1&&(se=parseFloat(/^OpenGL ES (\d)/.exec(Z)[1]),k=se>=2);let ee=null,ie={};const ce=i.getParameter(i.SCISSOR_BOX),He=i.getParameter(i.VIEWPORT),J=new Ct().fromArray(ce),ye=new Ct().fromArray(He);function Le(P,j,K,ge){const le=new Uint8Array(4),fe=i.createTexture();i.bindTexture(P,fe),i.texParameteri(P,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(P,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Fe=0;Fe<K;Fe++)P===i.TEXTURE_3D||P===i.TEXTURE_2D_ARRAY?i.texImage3D(j,0,i.RGBA,1,1,ge,0,i.RGBA,i.UNSIGNED_BYTE,le):i.texImage2D(j+Fe,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,le);return fe}const Be={};Be[i.TEXTURE_2D]=Le(i.TEXTURE_2D,i.TEXTURE_2D,1),Be[i.TEXTURE_CUBE_MAP]=Le(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Be[i.TEXTURE_2D_ARRAY]=Le(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Be[i.TEXTURE_3D]=Le(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),be(i.DEPTH_TEST),a.setFunc(Rs),Ce(!1),Se(gl),be(i.CULL_FACE),pe(ji);function be(P){h[P]!==!0&&(i.enable(P),h[P]=!0)}function ke(P){h[P]!==!1&&(i.disable(P),h[P]=!1)}function wt(P,j){return u[P]!==j?(i.bindFramebuffer(P,j),u[P]=j,P===i.DRAW_FRAMEBUFFER&&(u[i.FRAMEBUFFER]=j),P===i.FRAMEBUFFER&&(u[i.DRAW_FRAMEBUFFER]=j),!0):!1}function Ve(P,j){let K=p,ge=!1;if(P){K=d.get(j),K===void 0&&(K=[],d.set(j,K));const le=P.textures;if(K.length!==le.length||K[0]!==i.COLOR_ATTACHMENT0){for(let fe=0,Fe=le.length;fe<Fe;fe++)K[fe]=i.COLOR_ATTACHMENT0+fe;K.length=le.length,ge=!0}}else K[0]!==i.BACK&&(K[0]=i.BACK,ge=!0);ge&&i.drawBuffers(K)}function nt(P){return x!==P?(i.useProgram(P),x=P,!0):!1}const at={[Ji]:i.FUNC_ADD,[vu]:i.FUNC_SUBTRACT,[Mu]:i.FUNC_REVERSE_SUBTRACT};at[Su]=i.MIN,at[yu]=i.MAX;const ne={[bu]:i.ZERO,[Eu]:i.ONE,[Tu]:i.SRC_COLOR,[Bc]:i.SRC_ALPHA,[Pu]:i.SRC_ALPHA_SATURATE,[Cu]:i.DST_COLOR,[Au]:i.DST_ALPHA,[wu]:i.ONE_MINUS_SRC_COLOR,[kc]:i.ONE_MINUS_SRC_ALPHA,[Lu]:i.ONE_MINUS_DST_COLOR,[Ru]:i.ONE_MINUS_DST_ALPHA,[Iu]:i.CONSTANT_COLOR,[Du]:i.ONE_MINUS_CONSTANT_COLOR,[Nu]:i.CONSTANT_ALPHA,[Uu]:i.ONE_MINUS_CONSTANT_ALPHA};function pe(P,j,K,ge,le,fe,Fe,je,oe,Oe){if(P===ji){m===!0&&(ke(i.BLEND),m=!1);return}if(m===!1&&(be(i.BLEND),m=!0),P!==xu){if(P!==g||Oe!==C){if((v!==Ji||R!==Ji)&&(i.blendEquation(i.FUNC_ADD),v=Ji,R=Ji),Oe)switch(P){case Ti:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Nn:i.blendFunc(i.ONE,i.ONE);break;case _l:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case xl:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:mt("WebGLState: Invalid blending: ",P);break}else switch(P){case Ti:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Nn:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case _l:mt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case xl:mt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:mt("WebGLState: Invalid blending: ",P);break}E=null,y=null,w=null,_=null,b.set(0,0,0),O=0,g=P,C=Oe}return}le=le||j,fe=fe||K,Fe=Fe||ge,(j!==v||le!==R)&&(i.blendEquationSeparate(at[j],at[le]),v=j,R=le),(K!==E||ge!==y||fe!==w||Fe!==_)&&(i.blendFuncSeparate(ne[K],ne[ge],ne[fe],ne[Fe]),E=K,y=ge,w=fe,_=Fe),(je.equals(b)===!1||oe!==O)&&(i.blendColor(je.r,je.g,je.b,oe),b.copy(je),O=oe),g=P,C=!1}function ue(P,j){P.side===pn?ke(i.CULL_FACE):be(i.CULL_FACE);let K=P.side===hn;j&&(K=!K),Ce(K),P.blending===Ti&&P.transparent===!1?pe(ji):pe(P.blending,P.blendEquation,P.blendSrc,P.blendDst,P.blendEquationAlpha,P.blendSrcAlpha,P.blendDstAlpha,P.blendColor,P.blendAlpha,P.premultipliedAlpha),a.setFunc(P.depthFunc),a.setTest(P.depthTest),a.setMask(P.depthWrite),r.setMask(P.colorWrite);const ge=P.stencilWrite;o.setTest(ge),ge&&(o.setMask(P.stencilWriteMask),o.setFunc(P.stencilFunc,P.stencilRef,P.stencilFuncMask),o.setOp(P.stencilFail,P.stencilZFail,P.stencilZPass)),Ue(P.polygonOffset,P.polygonOffsetFactor,P.polygonOffsetUnits),P.alphaToCoverage===!0?be(i.SAMPLE_ALPHA_TO_COVERAGE):ke(i.SAMPLE_ALPHA_TO_COVERAGE)}function Ce(P){N!==P&&(P?i.frontFace(i.CW):i.frontFace(i.CCW),N=P)}function Se(P){P!==mu?(be(i.CULL_FACE),P!==B&&(P===gl?i.cullFace(i.BACK):P===gu?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):ke(i.CULL_FACE),B=P}function Ke(P){P!==X&&(k&&i.lineWidth(P),X=P)}function Ue(P,j,K){P?(be(i.POLYGON_OFFSET_FILL),(D!==j||G!==K)&&(D=j,G=K,a.getReversed()&&(j=-j,K=-K),i.polygonOffset(j,K))):ke(i.POLYGON_OFFSET_FILL)}function ot(P){P?be(i.SCISSOR_TEST):ke(i.SCISSOR_TEST)}function ct(P){P===void 0&&(P=i.TEXTURE0+q-1),ee!==P&&(i.activeTexture(P),ee=P)}function gt(P,j,K){K===void 0&&(ee===null?K=i.TEXTURE0+q-1:K=ee);let ge=ie[K];ge===void 0&&(ge={type:void 0,texture:void 0},ie[K]=ge),(ge.type!==P||ge.texture!==j)&&(ee!==K&&(i.activeTexture(K),ee=K),i.bindTexture(P,j||Be[P]),ge.type=P,ge.texture=j)}function F(){const P=ie[ee];P!==void 0&&P.type!==void 0&&(i.bindTexture(P.type,null),P.type=void 0,P.texture=void 0)}function Ft(){try{i.compressedTexImage2D(...arguments)}catch(P){mt("WebGLState:",P)}}function st(){try{i.compressedTexImage3D(...arguments)}catch(P){mt("WebGLState:",P)}}function St(){try{i.texSubImage2D(...arguments)}catch(P){mt("WebGLState:",P)}}function xe(){try{i.texSubImage3D(...arguments)}catch(P){mt("WebGLState:",P)}}function Pt(){try{i.compressedTexSubImage2D(...arguments)}catch(P){mt("WebGLState:",P)}}function ze(){try{i.compressedTexSubImage3D(...arguments)}catch(P){mt("WebGLState:",P)}}function Xe(){try{i.texStorage2D(...arguments)}catch(P){mt("WebGLState:",P)}}function T(){try{i.texStorage3D(...arguments)}catch(P){mt("WebGLState:",P)}}function M(){try{i.texImage2D(...arguments)}catch(P){mt("WebGLState:",P)}}function H(){try{i.texImage3D(...arguments)}catch(P){mt("WebGLState:",P)}}function re(P){return f[P]!==void 0?f[P]:i.getParameter(P)}function te(P,j){f[P]!==j&&(i.pixelStorei(P,j),f[P]=j)}function de(P){J.equals(P)===!1&&(i.scissor(P.x,P.y,P.z,P.w),J.copy(P))}function ve(P){ye.equals(P)===!1&&(i.viewport(P.x,P.y,P.z,P.w),ye.copy(P))}function $(P,j){let K=l.get(j);K===void 0&&(K=new WeakMap,l.set(j,K));let ge=K.get(P);ge===void 0&&(ge=i.getUniformBlockIndex(j,P.name),i.uniformBlockBinding(j,ge,ge),K.set(P,ge))}function Q(P,j,K){const le=l.get(j).get(P);c[le]!==K&&(i.bindBufferBase(i.UNIFORM_BUFFER,le,K),c[le]=K)}function me(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),h={},f={},ee=null,ie={},u={},c={},d=new WeakMap,p=[],x=null,m=!1,g=null,v=null,E=null,y=null,R=null,w=null,_=null,b=new Ye(0,0,0),O=0,C=!1,N=null,B=null,X=null,D=null,G=null,J.set(0,0,i.canvas.width,i.canvas.height),ye.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:be,disable:ke,bindFramebuffer:wt,drawBuffers:Ve,useProgram:nt,setBlending:pe,setMaterial:ue,setFlipSided:Ce,setCullFace:Se,setLineWidth:Ke,setPolygonOffset:Ue,setScissorTest:ot,activeTexture:ct,bindTexture:gt,unbindTexture:F,compressedTexImage2D:Ft,compressedTexImage3D:st,texImage2D:M,texImage3D:H,pixelStorei:te,getParameter:re,updateUBOMapping:$,uniformBlockBinding:Q,texStorage2D:Xe,texStorage3D:T,texSubImage2D:St,texSubImage3D:xe,compressedTexSubImage2D:Pt,compressedTexSubImage3D:ze,scissor:de,viewport:ve,reset:me}}function Jg(i,e,t,n,s,r,a){const o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new he,h=new WeakMap,f=new Set;let u;const d=new WeakMap,p=new Set,x=new FinalizationRegistry(T=>p.delete(T));let m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(T,M){return m?new OffscreenCanvas(T,M):Nr("canvas")}function v(T,M,H){let re=1;const te=Xe(T);if((te.width>H||te.height>H)&&(re=H/Math.max(te.width,te.height)),re<1)if(typeof HTMLImageElement<"u"&&T instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&T instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&T instanceof ImageBitmap||typeof VideoFrame<"u"&&T instanceof VideoFrame){const de=Math.floor(re*te.width),ve=Math.floor(re*te.height);u===void 0&&(u=g(de,ve));const $=M?g(de,ve):u;return $.width=de,$.height=ve,$.getContext("2d").drawImage(T,0,0,de,ve),We("WebGLRenderer: Texture has been resized from ("+te.width+"x"+te.height+") to ("+de+"x"+ve+")."),$}else return"data"in T&&We("WebGLRenderer: Image in DataTexture is too big ("+te.width+"x"+te.height+")."),T;return T}function E(T){return T.generateMipmaps}function y(T){i.generateMipmap(T)}function R(T){return T.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:T.isWebGL3DRenderTarget?i.TEXTURE_3D:T.isWebGLArrayRenderTarget||T.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function w(T,M,H,re,te,de=!1){if(T!==null){if(i[T]!==void 0)return i[T];We("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+T+"'")}let ve;re&&(ve=e.get("EXT_texture_norm16"),ve||We("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let $=M;if(M===i.RED&&(H===i.FLOAT&&($=i.R32F),H===i.HALF_FLOAT&&($=i.R16F),H===i.UNSIGNED_BYTE&&($=i.R8),H===i.UNSIGNED_SHORT&&ve&&($=ve.R16_EXT),H===i.SHORT&&ve&&($=ve.R16_SNORM_EXT)),M===i.RED_INTEGER&&(H===i.UNSIGNED_BYTE&&($=i.R8UI),H===i.UNSIGNED_SHORT&&($=i.R16UI),H===i.UNSIGNED_INT&&($=i.R32UI),H===i.BYTE&&($=i.R8I),H===i.SHORT&&($=i.R16I),H===i.INT&&($=i.R32I)),M===i.RG&&(H===i.FLOAT&&($=i.RG32F),H===i.HALF_FLOAT&&($=i.RG16F),H===i.UNSIGNED_BYTE&&($=i.RG8),H===i.UNSIGNED_SHORT&&ve&&($=ve.RG16_EXT),H===i.SHORT&&ve&&($=ve.RG16_SNORM_EXT)),M===i.RG_INTEGER&&(H===i.UNSIGNED_BYTE&&($=i.RG8UI),H===i.UNSIGNED_SHORT&&($=i.RG16UI),H===i.UNSIGNED_INT&&($=i.RG32UI),H===i.BYTE&&($=i.RG8I),H===i.SHORT&&($=i.RG16I),H===i.INT&&($=i.RG32I)),M===i.RGB_INTEGER&&(H===i.UNSIGNED_BYTE&&($=i.RGB8UI),H===i.UNSIGNED_SHORT&&($=i.RGB16UI),H===i.UNSIGNED_INT&&($=i.RGB32UI),H===i.BYTE&&($=i.RGB8I),H===i.SHORT&&($=i.RGB16I),H===i.INT&&($=i.RGB32I)),M===i.RGBA_INTEGER&&(H===i.UNSIGNED_BYTE&&($=i.RGBA8UI),H===i.UNSIGNED_SHORT&&($=i.RGBA16UI),H===i.UNSIGNED_INT&&($=i.RGBA32UI),H===i.BYTE&&($=i.RGBA8I),H===i.SHORT&&($=i.RGBA16I),H===i.INT&&($=i.RGBA32I)),M===i.RGB&&(H===i.UNSIGNED_SHORT&&ve&&($=ve.RGB16_EXT),H===i.SHORT&&ve&&($=ve.RGB16_SNORM_EXT),H===i.UNSIGNED_INT_5_9_9_9_REV&&($=i.RGB9_E5),H===i.UNSIGNED_INT_10F_11F_11F_REV&&($=i.R11F_G11F_B10F)),M===i.RGBA){const Q=de?Dr:dt.getTransfer(te);H===i.FLOAT&&($=i.RGBA32F),H===i.HALF_FLOAT&&($=i.RGBA16F),H===i.UNSIGNED_BYTE&&($=Q===Mt?i.SRGB8_ALPHA8:i.RGBA8),H===i.UNSIGNED_SHORT&&ve&&($=ve.RGBA16_EXT),H===i.SHORT&&ve&&($=ve.RGBA16_SNORM_EXT),H===i.UNSIGNED_SHORT_4_4_4_4&&($=i.RGBA4),H===i.UNSIGNED_SHORT_5_5_5_1&&($=i.RGB5_A1)}return($===i.R16F||$===i.R32F||$===i.RG16F||$===i.RG32F||$===i.RGBA16F||$===i.RGBA32F)&&e.get("EXT_color_buffer_float"),$}function _(T,M){let H;return T?M===null||M===Fn||M===ns?H=i.DEPTH24_STENCIL8:M===In?H=i.DEPTH32F_STENCIL8:M===Ls&&(H=i.DEPTH24_STENCIL8,We("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):M===null||M===Fn||M===ns?H=i.DEPTH_COMPONENT24:M===In?H=i.DEPTH_COMPONENT32F:M===Ls&&(H=i.DEPTH_COMPONENT16),H}function b(T,M){return E(T)===!0||T.isFramebufferTexture&&T.minFilter!==$t&&T.minFilter!==cn?Math.log2(Math.max(M.width,M.height))+1:T.mipmaps.length>0?T.mipmaps.length:T.isCompressedTexture&&Array.isArray(T.image)?M.mipmaps.length:1}function O(T){const M=new WeakRef(T);n.get(T).__ref=M,p.add(M),x.register(T,M,M)}function C(T){const M=n.get(T).__ref;M!==void 0&&(p.delete(M),x.unregister(M))}function N(T){X(T.target)}function B(T){D(T.target)}function X(T){T.removeEventListener("dispose",N),C(T),q(T),T.isVideoTexture&&h.delete(T),T.isHTMLTexture&&f.delete(T)}function D(T){T.removeEventListener("dispose",B),C(T),se(T)}function G(){for(const T of p){const M=T.deref();M!==void 0&&(M.isRenderTarget===!0?D(M):X(M))}p.clear(),f.clear()}function q(T){const M=n.get(T);if(M.__webglInit===void 0)return;const H=T.source,re=d.get(H);if(re){const te=re[M.__cacheKey];te.usedTimes--,te.usedTimes===0&&k(T),Object.keys(re).length===0&&d.delete(H)}n.remove(T)}function k(T){const M=n.get(T);i.deleteTexture(M.__webglTexture);const H=T.source,re=d.get(H);delete re[M.__cacheKey],a.memory.textures--}function se(T){const M=n.get(T);M.__depthDisposeCallback&&M.__depthDisposeCallback();const H=T.depthTexture;if(H&&H.renderTarget===T&&X(H),T.isWebGLCubeRenderTarget)for(let te=0;te<6;te++){if(Array.isArray(M.__webglFramebuffer[te]))for(let de=0;de<M.__webglFramebuffer[te].length;de++)i.deleteFramebuffer(M.__webglFramebuffer[te][de]);else i.deleteFramebuffer(M.__webglFramebuffer[te]);M.__webglDepthbuffer&&i.deleteRenderbuffer(M.__webglDepthbuffer[te])}else{if(Array.isArray(M.__webglFramebuffer))for(let te=0;te<M.__webglFramebuffer.length;te++)i.deleteFramebuffer(M.__webglFramebuffer[te]);else i.deleteFramebuffer(M.__webglFramebuffer);if(M.__webglDepthbuffer&&i.deleteRenderbuffer(M.__webglDepthbuffer),M.__webglMultisampledFramebuffer&&i.deleteFramebuffer(M.__webglMultisampledFramebuffer),M.__webglColorRenderbuffer)for(let te=0;te<M.__webglColorRenderbuffer.length;te++)M.__webglColorRenderbuffer[te]&&i.deleteRenderbuffer(M.__webglColorRenderbuffer[te]);M.__webglDepthRenderbuffer&&i.deleteRenderbuffer(M.__webglDepthRenderbuffer)}const re=T.textures;for(let te=0,de=re.length;te<de;te++){const ve=n.get(re[te]);ve.__webglTexture&&(i.deleteTexture(ve.__webglTexture),a.memory.textures--),n.remove(re[te])}n.remove(T)}let Z=0;function ee(){Z=0}function ie(){return Z}function ce(T){Z=T}function He(){const T=Z;return T>=s.maxTextures&&We("WebGLTextures: Trying to use "+(T+1)+" texture units while this GPU supports only "+s.maxTextures),Z+=1,T}function J(T){const M=[];return M.push(T.wrapS),M.push(T.wrapT),M.push(T.wrapR||0),M.push(T.magFilter),M.push(T.minFilter),M.push(T.anisotropy),M.push(T.internalFormat),M.push(T.format),M.push(T.type),M.push(T.generateMipmaps),M.push(T.mipmapsAutoUpdate),M.push(T.premultiplyAlpha),M.push(T.flipY),M.push(T.unpackAlignment),M.push(T.colorSpace),M.join()}function ye(T,M){const H=n.get(T);if(T.isVideoTexture&&Pt(T),T.isRenderTargetTexture===!1&&T.isExternalTexture!==!0&&T.version>0&&H.__version!==T.version){const re=T.image;if(re===null)We("WebGLRenderer: Texture marked for update but no image data found.");else if(re.complete===!1)We("WebGLRenderer: Texture marked for update but image is incomplete");else{ue(H,T,M);return}}else T.isExternalTexture&&(H.__webglTexture=T.sourceTexture?T.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,H.__webglTexture,i.TEXTURE0+M)}function Le(T,M){const H=n.get(T);if(T.isRenderTargetTexture===!1&&T.version>0&&H.__version!==T.version){ue(H,T,M);return}else T.isExternalTexture&&(H.__webglTexture=T.sourceTexture?T.sourceTexture:null);t.bindTexture(i.TEXTURE_2D_ARRAY,H.__webglTexture,i.TEXTURE0+M)}function Be(T,M){const H=n.get(T);if(T.isRenderTargetTexture===!1&&T.version>0&&H.__version!==T.version){ue(H,T,M);return}t.bindTexture(i.TEXTURE_3D,H.__webglTexture,i.TEXTURE0+M)}function be(T,M){const H=n.get(T);if(T.version>0&&H.__version!==T.version){Ce(H,T,M);return}t.bindTexture(i.TEXTURE_CUBE_MAP,H.__webglTexture,i.TEXTURE0+M)}const ke={[Cr]:i.REPEAT,[$n]:i.CLAMP_TO_EDGE,[Ba]:i.MIRRORED_REPEAT},wt={[$t]:i.NEAREST,[Bu]:i.NEAREST_MIPMAP_NEAREST,[Hs]:i.NEAREST_MIPMAP_LINEAR,[cn]:i.LINEAR,[jr]:i.LINEAR_MIPMAP_NEAREST,[ui]:i.LINEAR_MIPMAP_LINEAR},Ve={[Hu]:i.NEVER,[ih]:i.ALWAYS,[Vu]:i.LESS,[th]:i.LEQUAL,[Wu]:i.EQUAL,[nh]:i.GEQUAL,[Xu]:i.GREATER,[Yu]:i.NOTEQUAL};function nt(T,M){if(M.type===In&&e.has("OES_texture_float_linear")===!1&&(M.magFilter===cn||M.magFilter===jr||M.magFilter===Hs||M.magFilter===ui||M.minFilter===cn||M.minFilter===jr||M.minFilter===Hs||M.minFilter===ui)&&We("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(T,i.TEXTURE_WRAP_S,ke[M.wrapS]),i.texParameteri(T,i.TEXTURE_WRAP_T,ke[M.wrapT]),(T===i.TEXTURE_3D||T===i.TEXTURE_2D_ARRAY)&&i.texParameteri(T,i.TEXTURE_WRAP_R,ke[M.wrapR]),i.texParameteri(T,i.TEXTURE_MAG_FILTER,wt[M.magFilter]),i.texParameteri(T,i.TEXTURE_MIN_FILTER,wt[M.minFilter]),M.compareFunction&&(i.texParameteri(T,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(T,i.TEXTURE_COMPARE_FUNC,Ve[M.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(M.magFilter===$t||M.minFilter!==Hs&&M.minFilter!==ui||M.type===In&&e.has("OES_texture_float_linear")===!1)return;if(M.anisotropy>1||n.get(M).__currentAnisotropy){const H=e.get("EXT_texture_filter_anisotropic");i.texParameterf(T,H.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(M.anisotropy,s.getMaxAnisotropy())),n.get(M).__currentAnisotropy=M.anisotropy}}}function at(T,M){let H=!1;T.__webglInit===void 0&&(T.__webglInit=!0,M.addEventListener("dispose",N),O(M));const re=M.source;let te=d.get(re);te===void 0&&(te={},d.set(re,te));const de=J(M);if(de!==T.__cacheKey){te[de]===void 0&&(te[de]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,H=!0),te[de].usedTimes++;const ve=te[T.__cacheKey];ve!==void 0&&(te[T.__cacheKey].usedTimes--,ve.usedTimes===0&&k(M)),T.__cacheKey=de,T.__webglTexture=te[de].texture}return H}function ne(T,M,H){return Math.floor(Math.floor(T/H)/M)}function pe(T,M,H,re){const de=T.updateRanges;if(de.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,M.width,M.height,H,re,M.data);else{de.sort((P,j)=>P.start-j.start);let ve=0;for(let P=1;P<de.length;P++){const j=de[ve],K=de[P],ge=j.start+j.count,le=ne(K.start,M.width,4),fe=ne(j.start,M.width,4);K.start<=ge+1&&le===fe&&ne(K.start+K.count-1,M.width,4)===le?j.count=Math.max(j.count,K.start+K.count-j.start):(++ve,de[ve]=K)}de.length=ve+1;const $=t.getParameter(i.UNPACK_ROW_LENGTH),Q=t.getParameter(i.UNPACK_SKIP_PIXELS),me=t.getParameter(i.UNPACK_SKIP_ROWS);t.pixelStorei(i.UNPACK_ROW_LENGTH,M.width);for(let P=0,j=de.length;P<j;P++){const K=de[P],ge=Math.floor(K.start/4),le=Math.ceil(K.count/4),fe=ge%M.width,Fe=Math.floor(ge/M.width),je=le,oe=1;t.pixelStorei(i.UNPACK_SKIP_PIXELS,fe),t.pixelStorei(i.UNPACK_SKIP_ROWS,Fe),t.texSubImage2D(i.TEXTURE_2D,0,fe,Fe,je,oe,H,re,M.data)}T.clearUpdateRanges(),t.pixelStorei(i.UNPACK_ROW_LENGTH,$),t.pixelStorei(i.UNPACK_SKIP_PIXELS,Q),t.pixelStorei(i.UNPACK_SKIP_ROWS,me)}}function ue(T,M,H){let re=i.TEXTURE_2D;(M.isDataArrayTexture||M.isCompressedArrayTexture)&&(re=i.TEXTURE_2D_ARRAY),M.isData3DTexture&&(re=i.TEXTURE_3D);const te=at(T,M),de=M.source;t.bindTexture(re,T.__webglTexture,i.TEXTURE0+H);const ve=n.get(de);if(de.version!==ve.__version||te===!0){if(t.activeTexture(i.TEXTURE0+H),(typeof ImageBitmap<"u"&&M.image instanceof ImageBitmap)===!1){const oe=dt.getPrimaries(dt.workingColorSpace),Oe=M.colorSpace===hi?null:dt.getPrimaries(M.colorSpace),Qe=M.colorSpace===hi||oe===Oe?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,M.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Qe)}t.pixelStorei(i.UNPACK_ALIGNMENT,M.unpackAlignment);let Q=v(M.image,!1,s.maxTextureSize);Q=ze(M,Q);const me=r.convert(M.format,M.colorSpace),P=r.convert(M.type);let j=w(M.internalFormat,me,P,M.normalized,M.colorSpace,M.isVideoTexture);nt(re,M);let K;const ge=M.mipmaps,le=M.isVideoTexture!==!0,fe=ve.__version===void 0||te===!0,Fe=de.dataReady,je=b(M,Q);if(M.isDepthTexture)j=_(M.format===di,M.type),fe&&(le?t.texStorage2D(i.TEXTURE_2D,1,j,Q.width,Q.height):t.texImage2D(i.TEXTURE_2D,0,j,Q.width,Q.height,0,me,P,null));else if(M.isDataTexture)if(ge.length>0){le&&fe&&t.texStorage2D(i.TEXTURE_2D,je,j,ge[0].width,ge[0].height);for(let oe=0,Oe=ge.length;oe<Oe;oe++)K=ge[oe],le?Fe&&t.texSubImage2D(i.TEXTURE_2D,oe,0,0,K.width,K.height,me,P,K.data):t.texImage2D(i.TEXTURE_2D,oe,j,K.width,K.height,0,me,P,K.data);M.generateMipmaps=!1}else le?(fe&&t.texStorage2D(i.TEXTURE_2D,je,j,Q.width,Q.height),Fe&&pe(M,Q,me,P)):t.texImage2D(i.TEXTURE_2D,0,j,Q.width,Q.height,0,me,P,Q.data);else if(M.isCompressedTexture)if(M.isCompressedArrayTexture){le&&fe&&t.texStorage3D(i.TEXTURE_2D_ARRAY,je,j,ge[0].width,ge[0].height,Q.depth);for(let oe=0,Oe=ge.length;oe<Oe;oe++)if(K=ge[oe],M.format!==Dn)if(me!==null)if(le){if(Fe)if(M.layerUpdates.size>0){const Qe=ec(K.width,K.height,M.format,M.type);for(const Ee of M.layerUpdates){const vt=K.data.subarray(Ee*Qe/K.data.BYTES_PER_ELEMENT,(Ee+1)*Qe/K.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,oe,0,0,Ee,K.width,K.height,1,me,vt)}}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,oe,0,0,0,K.width,K.height,Q.depth,me,K.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,oe,j,K.width,K.height,Q.depth,0,K.data,0,0);else We("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else le?Fe&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,oe,0,0,0,K.width,K.height,Q.depth,me,P,K.data):t.texImage3D(i.TEXTURE_2D_ARRAY,oe,j,K.width,K.height,Q.depth,0,me,P,K.data);M.layerUpdates.size>0&&M.clearLayerUpdates()}else{le&&fe&&t.texStorage2D(i.TEXTURE_2D,je,j,ge[0].width,ge[0].height);for(let oe=0,Oe=ge.length;oe<Oe;oe++)K=ge[oe],M.format!==Dn?me!==null?le?Fe&&t.compressedTexSubImage2D(i.TEXTURE_2D,oe,0,0,K.width,K.height,me,K.data):t.compressedTexImage2D(i.TEXTURE_2D,oe,j,K.width,K.height,0,K.data):We("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):le?Fe&&t.texSubImage2D(i.TEXTURE_2D,oe,0,0,K.width,K.height,me,P,K.data):t.texImage2D(i.TEXTURE_2D,oe,j,K.width,K.height,0,me,P,K.data)}else if(M.isDataArrayTexture)if(le){if(fe&&t.texStorage3D(i.TEXTURE_2D_ARRAY,je,j,Q.width,Q.height,Q.depth),Fe)if(M.layerUpdates.size>0){const oe=ec(Q.width,Q.height,M.format,M.type);for(const Oe of M.layerUpdates){const Qe=Q.data.subarray(Oe*oe/Q.data.BYTES_PER_ELEMENT,(Oe+1)*oe/Q.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,Oe,Q.width,Q.height,1,me,P,Qe)}M.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,Q.width,Q.height,Q.depth,me,P,Q.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,j,Q.width,Q.height,Q.depth,0,me,P,Q.data);else if(M.isData3DTexture)le?(fe&&t.texStorage3D(i.TEXTURE_3D,je,j,Q.width,Q.height,Q.depth),Fe&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,Q.width,Q.height,Q.depth,me,P,Q.data)):t.texImage3D(i.TEXTURE_3D,0,j,Q.width,Q.height,Q.depth,0,me,P,Q.data);else if(M.isFramebufferTexture){if(fe)if(le)t.texStorage2D(i.TEXTURE_2D,je,j,Q.width,Q.height);else{let oe=Q.width,Oe=Q.height;for(let Qe=0;Qe<je;Qe++)t.texImage2D(i.TEXTURE_2D,Qe,j,oe,Oe,0,me,P,null),oe>>=1,Oe>>=1}}else if(M.isHTMLTexture){if("texElementImage2D"in i){const oe=i.canvas;if(oe.hasAttribute("layoutsubtree")||oe.setAttribute("layoutsubtree","true"),Q.parentNode!==oe){oe.appendChild(Q),f.add(M),oe.onpaint=Oe=>{const Qe=Oe.changedElements;for(const Ee of f)Qe.includes(Ee.image)&&(Ee.needsUpdate=!0)},oe.requestPaint();return}if(i.texElementImage2D.length===3)i.texElementImage2D(i.TEXTURE_2D,i.RGBA8,Q);else{const Qe=i.RGBA,Ee=i.RGBA,vt=i.UNSIGNED_BYTE;i.texElementImage2D(i.TEXTURE_2D,0,Qe,Ee,vt,Q)}i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(ge.length>0){if(le&&fe){const oe=Xe(ge[0]);t.texStorage2D(i.TEXTURE_2D,je,j,oe.width,oe.height)}for(let oe=0,Oe=ge.length;oe<Oe;oe++)K=ge[oe],le?Fe&&t.texSubImage2D(i.TEXTURE_2D,oe,0,0,me,P,K):t.texImage2D(i.TEXTURE_2D,oe,j,me,P,K);M.generateMipmaps=!1}else if(le){if(fe){const oe=Xe(Q);t.texStorage2D(i.TEXTURE_2D,je,j,oe.width,oe.height)}Fe&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,me,P,Q)}else t.texImage2D(i.TEXTURE_2D,0,j,me,P,Q);E(M)&&M.mipmapsAutoUpdate===!0&&y(re),ve.__version=de.version,M.onUpdate&&M.onUpdate(M)}T.__version=M.version}function Ce(T,M,H){if(M.image.length!==6)return;const re=at(T,M),te=M.source;t.bindTexture(i.TEXTURE_CUBE_MAP,T.__webglTexture,i.TEXTURE0+H);const de=n.get(te);if(te.version!==de.__version||re===!0){t.activeTexture(i.TEXTURE0+H);const ve=dt.getPrimaries(dt.workingColorSpace),$=M.colorSpace===hi?null:dt.getPrimaries(M.colorSpace),Q=M.colorSpace===hi||ve===$?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,M.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),t.pixelStorei(i.UNPACK_ALIGNMENT,M.unpackAlignment),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Q);const me=M.isCompressedTexture||M.image[0].isCompressedTexture,P=M.image[0]&&M.image[0].isDataTexture,j=[];for(let Ee=0;Ee<6;Ee++)!me&&!P?j[Ee]=v(M.image[Ee],!0,s.maxCubemapSize):j[Ee]=P?M.image[Ee].image:M.image[Ee],j[Ee]=ze(M,j[Ee]);const K=j[0],ge=r.convert(M.format,M.colorSpace),le=r.convert(M.type);let fe=w(M.internalFormat,ge,le,M.normalized,M.colorSpace);const Fe=M.isVideoTexture!==!0,je=de.__version===void 0||re===!0,oe=te.dataReady;let Oe=b(M,K);nt(i.TEXTURE_CUBE_MAP,M);let Qe;if(M.isDepthTexture){if(fe=_(M.format===di,M.type),je)if(Fe)t.texStorage2D(i.TEXTURE_CUBE_MAP,1,fe,K.width,K.height);else for(let Ee=0;Ee<6;Ee++)t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,0,fe,K.width,K.height,0,ge,le,null)}else if(me){Fe&&je&&t.texStorage2D(i.TEXTURE_CUBE_MAP,Oe,fe,K.width,K.height);for(let Ee=0;Ee<6;Ee++){Qe=j[Ee].mipmaps;for(let vt=0;vt<Qe.length;vt++){const Xt=Qe[vt];M.format!==Dn?ge!==null?Fe?oe&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,vt,0,0,Xt.width,Xt.height,ge,Xt.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,vt,fe,Xt.width,Xt.height,0,Xt.data):We("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Fe?oe&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,vt,0,0,Xt.width,Xt.height,ge,le,Xt.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,vt,fe,Xt.width,Xt.height,0,ge,le,Xt.data)}}}else{if(Qe=M.mipmaps,Fe&&je){Qe.length>0&&Oe++;const Ee=Xe(j[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,Oe,fe,Ee.width,Ee.height)}for(let Ee=0;Ee<6;Ee++)if(P){Fe?oe&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,0,0,0,j[Ee].width,j[Ee].height,ge,le,j[Ee].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,0,fe,j[Ee].width,j[Ee].height,0,ge,le,j[Ee].data);for(let vt=0;vt<Qe.length;vt++){const ni=Qe[vt].image[Ee].image;Fe?oe&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,vt+1,0,0,ni.width,ni.height,ge,le,ni.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,vt+1,fe,ni.width,ni.height,0,ge,le,ni.data)}}else{Fe?oe&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,0,0,0,ge,le,j[Ee]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,0,fe,ge,le,j[Ee]);for(let vt=0;vt<Qe.length;vt++){const Xt=Qe[vt];Fe?oe&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,vt+1,0,0,ge,le,Xt.image[Ee]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,vt+1,fe,ge,le,Xt.image[Ee])}}}E(M)&&M.mipmapsAutoUpdate===!0&&y(i.TEXTURE_CUBE_MAP),de.__version=te.version,M.onUpdate&&M.onUpdate(M)}T.__version=M.version}function Se(T,M,H,re,te,de){const ve=r.convert(H.format,H.colorSpace),$=r.convert(H.type),Q=w(H.internalFormat,ve,$,H.normalized,H.colorSpace),me=n.get(M),P=n.get(H);if(P.__renderTarget=M,!me.__hasExternalTextures){const j=Math.max(1,M.width>>de),K=Math.max(1,M.height>>de);te===i.TEXTURE_3D||te===i.TEXTURE_2D_ARRAY?t.texImage3D(te,de,Q,j,K,M.depth,0,ve,$,null):t.texImage2D(te,de,Q,j,K,0,ve,$,null)}t.bindFramebuffer(i.FRAMEBUFFER,T),xe(M)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,re,te,P.__webglTexture,0,St(M)):(te===i.TEXTURE_2D||te>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&te<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,re,te,P.__webglTexture,de),t.bindFramebuffer(i.FRAMEBUFFER,null)}function Ke(T,M,H){if(i.bindRenderbuffer(i.RENDERBUFFER,T),M.depthBuffer){const re=M.depthTexture,te=re&&re.isDepthTexture?re.type:null,de=_(M.stencilBuffer,te),ve=M.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;xe(M)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,St(M),de,M.width,M.height):H?i.renderbufferStorageMultisample(i.RENDERBUFFER,St(M),de,M.width,M.height):i.renderbufferStorage(i.RENDERBUFFER,de,M.width,M.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,ve,i.RENDERBUFFER,T)}else{const re=M.textures;for(let te=0;te<re.length;te++){const de=re[te],ve=r.convert(de.format,de.colorSpace),$=r.convert(de.type),Q=w(de.internalFormat,ve,$,de.normalized,de.colorSpace);xe(M)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,St(M),Q,M.width,M.height):H?i.renderbufferStorageMultisample(i.RENDERBUFFER,St(M),Q,M.width,M.height):i.renderbufferStorage(i.RENDERBUFFER,Q,M.width,M.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Ue(T,M,H){const re=M.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(i.FRAMEBUFFER,T),!(M.depthTexture&&M.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");const te=n.get(M.depthTexture);te.__renderTarget=M;const de=re?M.depthTexture.image[0]:M.depthTexture.image;(!te.__webglTexture||de.width!==M.width||de.height!==M.height)&&(de.width=M.width,de.height=M.height,M.depthTexture.needsUpdate=!0),re?be(M.depthTexture,0):ye(M.depthTexture,0);const ve=te.__webglTexture,$=St(M),Q=re?i.TEXTURE_CUBE_MAP_POSITIVE_X+H:i.TEXTURE_2D,me=M.depthTexture.format===di?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(M.depthTexture.format===fi)xe(M)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,me,Q,ve,0,$):i.framebufferTexture2D(i.FRAMEBUFFER,me,Q,ve,0);else if(M.depthTexture.format===di)xe(M)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,me,Q,ve,0,$):i.framebufferTexture2D(i.FRAMEBUFFER,me,Q,ve,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function ot(T){const M=n.get(T),H=T.isWebGLCubeRenderTarget===!0;if(M.__boundDepthTexture!==T.depthTexture){const re=T.depthTexture;if(M.__depthDisposeCallback&&M.__depthDisposeCallback(),re){const te=()=>{delete M.__boundDepthTexture,delete M.__depthDisposeCallback,re.removeEventListener("dispose",te)};re.addEventListener("dispose",te),M.__depthDisposeCallback=te}M.__boundDepthTexture=re}if(T.depthTexture&&!M.__autoAllocateDepthBuffer)if(H)for(let re=0;re<6;re++)Ue(M.__webglFramebuffer[re],T,re);else T.texture.mipmaps.length>0?Ue(M.__webglFramebuffer[0],T,0):Ue(M.__webglFramebuffer,T,0);else if(H){M.__webglDepthbuffer=[];for(let re=0;re<6;re++)if(t.bindFramebuffer(i.FRAMEBUFFER,M.__webglFramebuffer[re]),M.__webglDepthbuffer[re]===void 0)M.__webglDepthbuffer[re]=i.createRenderbuffer(),Ke(M.__webglDepthbuffer[re],T,!1);else{const te=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,de=M.__webglDepthbuffer[re];i.bindRenderbuffer(i.RENDERBUFFER,de),i.framebufferRenderbuffer(i.FRAMEBUFFER,te,i.RENDERBUFFER,de)}}else if(T.texture.mipmaps.length>0?t.bindFramebuffer(i.FRAMEBUFFER,M.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,M.__webglFramebuffer),M.__webglDepthbuffer===void 0)M.__webglDepthbuffer=i.createRenderbuffer(),Ke(M.__webglDepthbuffer,T,!1);else{const te=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,de=M.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,de),i.framebufferRenderbuffer(i.FRAMEBUFFER,te,i.RENDERBUFFER,de)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function ct(T,M,H){const re=n.get(T);M!==void 0&&Se(re.__webglFramebuffer,T,T.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),H!==void 0&&ot(T)}function gt(T){const M=T.texture,H=n.get(T),re=n.get(M);T.addEventListener("dispose",B),O(T);const te=T.textures,de=T.isWebGLCubeRenderTarget===!0,ve=te.length>1;if(ve||(re.__webglTexture===void 0&&(re.__webglTexture=i.createTexture()),re.__version=M.version,a.memory.textures++),de){H.__webglFramebuffer=[];for(let $=0;$<6;$++)if(M.mipmaps.length>0){H.__webglFramebuffer[$]=[];for(let Q=0;Q<M.mipmaps.length;Q++)H.__webglFramebuffer[$][Q]=i.createFramebuffer()}else H.__webglFramebuffer[$]=i.createFramebuffer()}else{if(M.mipmaps.length>0){H.__webglFramebuffer=[];for(let $=0;$<M.mipmaps.length;$++)H.__webglFramebuffer[$]=i.createFramebuffer()}else H.__webglFramebuffer=i.createFramebuffer();if(ve)for(let $=0,Q=te.length;$<Q;$++){const me=n.get(te[$]);me.__webglTexture===void 0&&(me.__webglTexture=i.createTexture(),a.memory.textures++)}if(T.samples>0&&xe(T)===!1){H.__webglMultisampledFramebuffer=i.createFramebuffer(),H.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,H.__webglMultisampledFramebuffer);for(let $=0;$<te.length;$++){const Q=te[$];H.__webglColorRenderbuffer[$]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,H.__webglColorRenderbuffer[$]);const me=r.convert(Q.format,Q.colorSpace),P=r.convert(Q.type),j=w(Q.internalFormat,me,P,Q.normalized,Q.colorSpace,T.isXRRenderTarget===!0),K=St(T);i.renderbufferStorageMultisample(i.RENDERBUFFER,K,j,T.width,T.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+$,i.RENDERBUFFER,H.__webglColorRenderbuffer[$])}i.bindRenderbuffer(i.RENDERBUFFER,null),T.depthBuffer&&(H.__webglDepthRenderbuffer=i.createRenderbuffer(),Ke(H.__webglDepthRenderbuffer,T,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(de){t.bindTexture(i.TEXTURE_CUBE_MAP,re.__webglTexture),nt(i.TEXTURE_CUBE_MAP,M);for(let $=0;$<6;$++)if(M.mipmaps.length>0)for(let Q=0;Q<M.mipmaps.length;Q++)Se(H.__webglFramebuffer[$][Q],T,M,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+$,Q);else Se(H.__webglFramebuffer[$],T,M,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+$,0);E(M)?y(i.TEXTURE_CUBE_MAP):M.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,M.mipmaps.length-1),t.unbindTexture()}else if(ve){for(let $=0,Q=te.length;$<Q;$++){const me=te[$],P=n.get(me);let j=i.TEXTURE_2D;(T.isWebGL3DRenderTarget||T.isWebGLArrayRenderTarget)&&(j=T.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(j,P.__webglTexture),nt(j,me),Se(H.__webglFramebuffer,T,me,i.COLOR_ATTACHMENT0+$,j,0),E(me)&&y(j)}t.unbindTexture()}else{let $=i.TEXTURE_2D;if((T.isWebGL3DRenderTarget||T.isWebGLArrayRenderTarget)&&($=T.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture($,re.__webglTexture),nt($,M),M.mipmaps.length>0)for(let Q=0;Q<M.mipmaps.length;Q++)Se(H.__webglFramebuffer[Q],T,M,i.COLOR_ATTACHMENT0,$,Q);else Se(H.__webglFramebuffer,T,M,i.COLOR_ATTACHMENT0,$,0);E(M)?y($):M.mipmaps.length>0&&i.texParameteri($,i.TEXTURE_MAX_LEVEL,M.mipmaps.length-1),t.unbindTexture()}T.depthBuffer&&ot(T)}function F(T){const M=T.textures;for(let H=0,re=M.length;H<re;H++){const te=M[H];if(E(te)&&te.mipmapsAutoUpdate===!0){const de=R(T),ve=n.get(te).__webglTexture;t.bindTexture(de,ve),y(de),t.unbindTexture()}}}const Ft=[];function st(T){if(T.samples>0){if(xe(T)===!1){const M=T.textures,H=T.width,re=T.height;let te=i.COLOR_BUFFER_BIT;const de=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ve=n.get(T),$=M.length>1;if($)for(let me=0;me<M.length;me++)t.bindFramebuffer(i.FRAMEBUFFER,ve.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+me,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,ve.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+me,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,ve.__webglMultisampledFramebuffer),T.texture.mipmaps.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,ve.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,ve.__webglFramebuffer);for(let me=0;me<M.length;me++){if(T.resolveDepthBuffer&&(T.depthBuffer&&(te|=i.DEPTH_BUFFER_BIT),T.stencilBuffer&&T.resolveStencilBuffer&&(te|=i.STENCIL_BUFFER_BIT)),$){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,ve.__webglColorRenderbuffer[me]);const P=n.get(M[me]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,P,0)}i.blitFramebuffer(0,0,H,re,0,0,H,re,te,i.NEAREST),c===!0&&(Ft.length=0,Ft.push(i.COLOR_ATTACHMENT0+me),T.depthBuffer&&T.storeMultisampledDepthBuffer===!1&&Ft.push(de),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Ft))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),$)for(let me=0;me<M.length;me++){t.bindFramebuffer(i.FRAMEBUFFER,ve.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+me,i.RENDERBUFFER,ve.__webglColorRenderbuffer[me]);const P=n.get(M[me]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,ve.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+me,i.TEXTURE_2D,P,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,ve.__webglMultisampledFramebuffer)}else if(T.depthBuffer&&T.storeMultisampledDepthBuffer===!1&&c){const M=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[M])}}}function St(T){return Math.min(s.maxSamples,T.samples)}function xe(T){const M=n.get(T);return T.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&M.__useRenderToTexture!==!1}function Pt(T){const M=a.render.frame;h.get(T)!==M&&(h.set(T,M),T.update())}function ze(T,M){const H=T.colorSpace,re=T.format,te=T.type;return T.isCompressedTexture===!0||T.isVideoTexture===!0||H!==Ir&&H!==hi&&(dt.getTransfer(H)===Mt?(re!==Dn||te!==mn)&&We("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):mt("WebGLTextures: Unsupported texture color space:",H)),M}function Xe(T){return typeof HTMLImageElement<"u"&&T instanceof HTMLImageElement?(l.width=T.naturalWidth||T.width,l.height=T.naturalHeight||T.height):typeof VideoFrame<"u"&&T instanceof VideoFrame?(l.width=T.displayWidth,l.height=T.displayHeight):(l.width=T.width,l.height=T.height),l}this.allocateTextureUnit=He,this.resetTextureUnits=ee,this.getTextureUnits=ie,this.setTextureUnits=ce,this.setTexture2D=ye,this.setTexture2DArray=Le,this.setTexture3D=Be,this.setTextureCube=be,this.rebindTextures=ct,this.setupRenderTarget=gt,this.updateRenderTargetMipmap=F,this.updateMultisampleRenderTarget=st,this.setupDepthRenderbuffer=ot,this.setupFrameBufferTexture=Se,this.useMultisampledRTT=xe,this.dispose=G}function $g(i,e){function t(n,s=hi){let r;const a=dt.getTransfer(s);if(n===mn)return i.UNSIGNED_BYTE;if(n===Co)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Lo)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Jc)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===$c)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Zc)return i.BYTE;if(n===Kc)return i.SHORT;if(n===Ls)return i.UNSIGNED_SHORT;if(n===Ro)return i.INT;if(n===Fn)return i.UNSIGNED_INT;if(n===In)return i.FLOAT;if(n===On)return i.HALF_FLOAT;if(n===Qc)return i.ALPHA;if(n===jc)return i.RGB;if(n===Dn)return i.RGBA;if(n===fi)return i.DEPTH_COMPONENT;if(n===di)return i.DEPTH_STENCIL;if(n===eh)return i.RED;if(n===Po)return i.RED_INTEGER;if(n===Ri)return i.RG;if(n===Io)return i.RG_INTEGER;if(n===Do)return i.RGBA_INTEGER;if(n===yr||n===br||n===Er||n===Tr)if(a===Mt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===yr)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===br)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Er)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Tr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===yr)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===br)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Er)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Tr)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===ka||n===za||n===Ga||n===Ha)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===ka)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===za)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Ga)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Ha)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Va||n===Wa||n===Xa||n===Ya||n===qa||n===Lr||n===Za)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Va||n===Wa)return a===Mt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Xa)return a===Mt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===Ya)return r.COMPRESSED_R11_EAC;if(n===qa)return r.COMPRESSED_SIGNED_R11_EAC;if(n===Lr)return r.COMPRESSED_RG11_EAC;if(n===Za)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===Ka||n===Ja||n===$a||n===Qa||n===ja||n===eo||n===to||n===no||n===io||n===so||n===ro||n===ao||n===oo||n===lo)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Ka)return a===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Ja)return a===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===$a)return a===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Qa)return a===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===ja)return a===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===eo)return a===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===to)return a===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===no)return a===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===io)return a===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===so)return a===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===ro)return a===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===ao)return a===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===oo)return a===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===lo)return a===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===co||n===ho||n===uo)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===co)return a===Mt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===ho)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===uo)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===fo||n===po||n===Pr||n===mo)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===fo)return r.COMPRESSED_RED_RGTC1_EXT;if(n===po)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Pr)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===mo)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===ns?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}const Qg=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,jg=`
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

}`;class e_{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){const n=new vh(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){const t=e.cameras[0].viewport,n=new mi({vertexShader:Qg,fragmentShader:jg,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new xt(new Jt(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class t_ extends Pi{constructor(e,t){super();const n=this;let s=null,r=1,a=null,o="local-floor",c=1,l=null,h=null,f=null,u=null,d=null,p=null;const x=typeof XRWebGLBinding<"u",m=new e_,g={},v=t.getContextAttributes();let E=null,y=null;const R=[],w=[],_=new he;let b=null,O=null;const C=new vn;C.viewport=new Ct;const N=new vn;N.viewport=new Ct;const B=[C,N],X=new df;let D=null,G=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(J){let ye=R[J];return ye===void 0&&(ye=new la,R[J]=ye),ye.getTargetRaySpace()},this.getControllerGrip=function(J){let ye=R[J];return ye===void 0&&(ye=new la,R[J]=ye),ye.getGripSpace()},this.getHand=function(J){let ye=R[J];return ye===void 0&&(ye=new la,R[J]=ye),ye.getHandSpace()};function q(J){const ye=w.indexOf(J.inputSource);if(ye===-1)return;const Le=R[ye];Le!==void 0&&(Le.update(J.inputSource,J.frame,l||a),Le.dispatchEvent({type:J.type,data:J.inputSource}))}function k(){s.removeEventListener("select",q),s.removeEventListener("selectstart",q),s.removeEventListener("selectend",q),s.removeEventListener("squeeze",q),s.removeEventListener("squeezestart",q),s.removeEventListener("squeezeend",q),s.removeEventListener("end",k),s.removeEventListener("inputsourceschange",se);for(let J=0;J<R.length;J++){const ye=w[J];ye!==null&&(w[J]=null,R[J].disconnect(ye))}D=null,G=null,m.reset();for(const J in g)delete g[J];if(e.setRenderTarget(E),d=null,u=null,f=null,s=null,y=null,He.stop(),n.isPresenting=!1,e.setPixelRatio(b),e.setSize(_.width,_.height,!1),O!==null){const J=O.camera;J.fov=O.fov,J.zoom=O.zoom,J.updateProjectionMatrix(),O=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(J){r=J,n.isPresenting===!0&&We("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(J){o=J,n.isPresenting===!0&&We("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||a},this.setReferenceSpace=function(J){l=J},this.getBaseLayer=function(){return u!==null?u:d},this.getBinding=function(){return f===null&&x&&(f=new XRWebGLBinding(s,t)),f},this.getFrame=function(){return p},this.getSession=function(){return s},this.setSession=async function(J){if(s=J,s!==null){if(E=e.getRenderTarget(),s.addEventListener("select",q),s.addEventListener("selectstart",q),s.addEventListener("selectend",q),s.addEventListener("squeeze",q),s.addEventListener("squeezestart",q),s.addEventListener("squeezeend",q),s.addEventListener("end",k),s.addEventListener("inputsourceschange",se),v.xrCompatible!==!0&&await t.makeXRCompatible(),b=e.getPixelRatio(),e.getSize(_),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let Le=null,Be=null,be=null;v.depth&&(be=v.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,Le=v.stencil?di:fi,Be=v.stencil?ns:Fn);const ke={colorFormat:t.RGBA8,depthFormat:be,scaleFactor:r};f=this.getBinding(),u=f.createProjectionLayer(ke),s.updateRenderState({layers:[u]}),e.setPixelRatio(1),e.setSize(u.textureWidth,u.textureHeight,!1),y=new Un(u.textureWidth,u.textureHeight,{format:Dn,type:mn,depthTexture:new is(u.textureWidth,u.textureHeight,Be,void 0,void 0,void 0,void 0,void 0,void 0,Le),stencilBuffer:v.stencil,colorSpace:e.outputColorSpace,samples:v.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}else{const Le={antialias:v.antialias,alpha:!0,depth:v.depth,stencil:v.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,t,Le),s.updateRenderState({baseLayer:d}),e.setPixelRatio(1),e.setSize(d.framebufferWidth,d.framebufferHeight,!1),y=new Un(d.framebufferWidth,d.framebufferHeight,{format:Dn,type:mn,colorSpace:e.outputColorSpace,stencilBuffer:v.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(c),l=null,a=await s.requestReferenceSpace(o),He.setContext(s),He.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function se(J){for(let ye=0;ye<J.removed.length;ye++){const Le=J.removed[ye],Be=w.indexOf(Le);Be>=0&&(w[Be]=null,R[Be].disconnect(Le))}for(let ye=0;ye<J.added.length;ye++){const Le=J.added[ye];let Be=w.indexOf(Le);if(Be===-1){for(let ke=0;ke<R.length;ke++)if(ke>=w.length){w.push(Le),Be=ke;break}else if(w[ke]===null){w[ke]=Le,Be=ke;break}if(Be===-1)break}const be=R[Be];be&&be.connect(Le)}}function Z(J,ye){ye===null?J.matrixWorld.copy(J.matrix):J.matrixWorld.multiplyMatrices(ye.matrixWorld,J.matrix),J.matrixWorldInverse.copy(J.matrixWorld).invert()}this.updateCamera=function(J){if(s===null)return;let ye=J.near,Le=J.far;m.texture!==null&&(m.depthNear>0&&(ye=m.depthNear),m.depthFar>0&&(Le=m.depthFar)),X.near=N.near=C.near=ye,X.far=N.far=C.far=Le,(D!==X.near||G!==X.far)&&(s.updateRenderState({depthNear:X.near,depthFar:X.far}),D=X.near,G=X.far),X.layers.mask=J.layers.mask|6,C.layers.mask=X.layers.mask&-5,N.layers.mask=X.layers.mask&-3;const Be=J.parent,be=X.cameras;Z(X,Be);for(let ke=0;ke<be.length;ke++)Z(be[ke],Be);X.projectionMatrix.copy(C.projectionMatrix),X.projectionMatrixInverse.copy(C.projectionMatrixInverse),O===null&&J.isPerspectiveCamera&&(O={camera:J,fov:J.fov,zoom:J.zoom}),ee(J,X,Be)};function ee(J,ye,Le){Le===null?J.matrix.copy(ye.matrixWorld):(J.matrix.copy(Le.matrixWorld),J.matrix.invert(),J.matrix.multiply(ye.matrixWorld)),J.matrix.decompose(J.position,J.quaternion,J.scale),J.updateMatrixWorld(!0),J.projectionMatrix.copy(ye.projectionMatrix),J.projectionMatrixInverse.copy(ye.projectionMatrixInverse),J.isPerspectiveCamera&&(J.fov=_o*2*Math.atan(1/J.projectionMatrix.elements[5]),J.zoom=1)}this.getCamera=function(){return X},this.getFoveation=function(){if(!(u===null&&d===null))return c},this.setFoveation=function(J){c=J,u!==null&&(u.fixedFoveation=J),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=J)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(X)},this.getCameraTexture=function(J){return g[J]};let ie=null;function ce(J,ye){if(h=ye.getViewerPose(l||a),p=ye,h!==null){const Le=h.views;d!==null&&(e.setRenderTargetFramebuffer(y,d.framebuffer),e.setRenderTarget(y));let Be=!1;Le.length!==X.cameras.length&&(X.cameras.length=0,Be=!0);for(let Ve=0;Ve<Le.length;Ve++){const nt=Le[Ve];let at=null;if(d!==null)at=d.getViewport(nt);else{const pe=f.getViewSubImage(u,nt);at=pe.viewport,Ve===0&&(e.setRenderTargetTextures(y,pe.colorTexture,pe.depthStencilTexture),e.setRenderTarget(y))}let ne=B[Ve];ne===void 0&&(ne=new vn,ne.layers.enable(Ve),ne.viewport=new Ct,B[Ve]=ne),ne.matrix.fromArray(nt.transform.matrix),ne.matrix.decompose(ne.position,ne.quaternion,ne.scale),ne.projectionMatrix.fromArray(nt.projectionMatrix),ne.projectionMatrixInverse.copy(ne.projectionMatrix).invert(),ne.viewport.set(at.x,at.y,at.width,at.height),Ve===0&&(X.matrix.copy(ne.matrix),X.matrix.decompose(X.position,X.quaternion,X.scale)),Be===!0&&X.cameras.push(ne)}const be=s.enabledFeatures;if(be&&be.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&x){f=n.getBinding();const Ve=f.getDepthInformation(Le[0]);Ve&&Ve.isValid&&Ve.texture&&m.init(Ve,s.renderState)}if(be&&be.includes("camera-access")&&x){e.state.unbindTexture(),f=n.getBinding();for(let Ve=0;Ve<Le.length;Ve++){const nt=Le[Ve].camera;if(nt){let at=g[nt];at||(at=new vh,g[nt]=at);const ne=f.getCameraImage(nt);at.sourceTexture=ne}}}}for(let Le=0;Le<R.length;Le++){const Be=w[Le],be=R[Le];Be!==null&&be!==void 0&&be.update(Be,ye,l||a)}ie&&ie(J,ye),ye.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:ye}),p=null}const He=new Uh;He.setAnimationLoop(ce),this.setAnimationLoop=function(J){ie=J},this.dispose=function(){}}}const n_=new bt,Xh=new qe;Xh.set(-1,0,0,0,1,0,0,0,1);function i_(i,e){function t(m,g){m.matrixAutoUpdate===!0&&m.updateMatrix(),g.value.copy(m.matrix)}function n(m,g){g.color.getRGB(m.fogColor.value,Ph(i)),g.isFog?(m.fogNear.value=g.near,m.fogFar.value=g.far):g.isFogExp2&&(m.fogDensity.value=g.density)}function s(m,g,v,E,y){g.isNodeMaterial?g.uniformsNeedUpdate=!1:g.isMeshBasicMaterial?r(m,g):g.isMeshLambertMaterial?(r(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshToonMaterial?(r(m,g),f(m,g)):g.isMeshPhongMaterial?(r(m,g),h(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshStandardMaterial?(r(m,g),u(m,g),g.isMeshPhysicalMaterial&&d(m,g,y)):g.isMeshMatcapMaterial?(r(m,g),p(m,g)):g.isMeshDepthMaterial?r(m,g):g.isMeshDistanceMaterial?(r(m,g),x(m,g)):g.isMeshNormalMaterial?r(m,g):g.isLineBasicMaterial?(a(m,g),g.isLineDashedMaterial&&o(m,g)):g.isPointsMaterial?c(m,g,v,E):g.isSpriteMaterial?l(m,g):g.isShadowMaterial?(m.color.value.copy(g.color),m.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function r(m,g){m.opacity.value=g.opacity,g.color&&m.diffuse.value.copy(g.color),g.emissive&&m.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(m.map.value=g.map,t(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,t(g.alphaMap,m.alphaMapTransform)),g.bumpMap&&(m.bumpMap.value=g.bumpMap,t(g.bumpMap,m.bumpMapTransform),m.bumpScale.value=g.bumpScale,g.side===hn&&(m.bumpScale.value*=-1)),g.normalMap&&(m.normalMap.value=g.normalMap,t(g.normalMap,m.normalMapTransform),m.normalScale.value.copy(g.normalScale),g.side===hn&&m.normalScale.value.negate()),g.displacementMap&&(m.displacementMap.value=g.displacementMap,t(g.displacementMap,m.displacementMapTransform),m.displacementScale.value=g.displacementScale,m.displacementBias.value=g.displacementBias),g.emissiveMap&&(m.emissiveMap.value=g.emissiveMap,t(g.emissiveMap,m.emissiveMapTransform)),g.specularMap&&(m.specularMap.value=g.specularMap,t(g.specularMap,m.specularMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest);const v=e.get(g),E=v.envMap,y=v.envMapRotation;E&&(m.envMap.value=E,m.envMapRotation.value.setFromMatrix4(n_.makeRotationFromEuler(y)).transpose(),E.isCubeTexture&&E.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(Xh),m.reflectivity.value=g.reflectivity,m.ior.value=g.ior,m.refractionRatio.value=g.refractionRatio),g.lightMap&&(m.lightMap.value=g.lightMap,m.lightMapIntensity.value=g.lightMapIntensity,t(g.lightMap,m.lightMapTransform)),g.aoMap&&(m.aoMap.value=g.aoMap,m.aoMapIntensity.value=g.aoMapIntensity,t(g.aoMap,m.aoMapTransform))}function a(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,g.map&&(m.map.value=g.map,t(g.map,m.mapTransform))}function o(m,g){m.dashSize.value=g.dashSize,m.totalSize.value=g.dashSize+g.gapSize,m.scale.value=g.scale}function c(m,g,v,E){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.size.value=g.size*v,m.scale.value=E*.5,g.map&&(m.map.value=g.map,t(g.map,m.uvTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,t(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function l(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.rotation.value=g.rotation,g.map&&(m.map.value=g.map,t(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,t(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function h(m,g){m.specular.value.copy(g.specular),m.shininess.value=Math.max(g.shininess,1e-4)}function f(m,g){g.gradientMap&&(m.gradientMap.value=g.gradientMap)}function u(m,g){m.metalness.value=g.metalness,g.metalnessMap&&(m.metalnessMap.value=g.metalnessMap,t(g.metalnessMap,m.metalnessMapTransform)),m.roughness.value=g.roughness,g.roughnessMap&&(m.roughnessMap.value=g.roughnessMap,t(g.roughnessMap,m.roughnessMapTransform)),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)}function d(m,g,v){m.ior.value=g.ior,g.diffuseRoughness>0&&(m.diffuseRoughness.value=g.diffuseRoughness,g.diffuseRoughnessMap&&(m.diffuseRoughnessMap.value=g.diffuseRoughnessMap,t(g.diffuseRoughnessMap,m.diffuseRoughnessMapTransform))),g.sheen>0&&(m.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),m.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(m.sheenColorMap.value=g.sheenColorMap,t(g.sheenColorMap,m.sheenColorMapTransform)),g.sheenRoughnessMap&&(m.sheenRoughnessMap.value=g.sheenRoughnessMap,t(g.sheenRoughnessMap,m.sheenRoughnessMapTransform))),g.clearcoat>0&&(m.clearcoat.value=g.clearcoat,m.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(m.clearcoatMap.value=g.clearcoatMap,t(g.clearcoatMap,m.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,t(g.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(m.clearcoatNormalMap.value=g.clearcoatNormalMap,t(g.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===hn&&m.clearcoatNormalScale.value.negate())),g.dispersion>0&&(m.dispersion.value=g.dispersion),g.retroreflectivity>0&&(m.retroreflectivity.value=g.retroreflectivity),g.iridescence>0&&(m.iridescence.value=g.iridescence,m.iridescenceIOR.value=g.iridescenceIOR,m.iridescenceThicknessMinimum.value=g.iridescenceThicknessMinimum,m.iridescenceThicknessMaximum.value=g.iridescenceThicknessMaximum,g.iridescenceMap&&(m.iridescenceMap.value=g.iridescenceMap,t(g.iridescenceMap,m.iridescenceMapTransform)),g.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=g.iridescenceThicknessMap,t(g.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),g.transmission>0&&(m.transmission.value=g.transmission,m.transmissionSamplerMap.value=v.texture,m.transmissionSamplerSize.value.set(v.width,v.height),g.transmissionMap&&(m.transmissionMap.value=g.transmissionMap,t(g.transmissionMap,m.transmissionMapTransform)),m.thickness.value=g.thickness,g.thicknessMap&&(m.thicknessMap.value=g.thicknessMap,t(g.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=g.attenuationDistance,m.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(m.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(m.anisotropyMap.value=g.anisotropyMap,t(g.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=g.specularIntensity,m.specularColor.value.copy(g.specularColor),g.specularColorMap&&(m.specularColorMap.value=g.specularColorMap,t(g.specularColorMap,m.specularColorMapTransform)),g.specularIntensityMap&&(m.specularIntensityMap.value=g.specularIntensityMap,t(g.specularIntensityMap,m.specularIntensityMapTransform))}function p(m,g){g.matcap&&(m.matcap.value=g.matcap)}function x(m,g){const v=e.get(g).light;m.referencePosition.value.setFromMatrixPosition(v.matrixWorld),m.nearDistance.value=v.shadow.camera.near,m.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function s_(i,e,t,n){let s={},r={};function a(v,E){const y=E.program;n.uniformBlockBinding(v,y,s[v.id])}function o(v,E){let y=s[v.id];y===void 0&&(p(v),y=c(v),s[v.id]=y,v.addEventListener("dispose",m));const R=E.program;n.updateUBOMapping(v,R);const w=e.render.frame;r[v.id]!==w&&(l(v),r[v.id]=w)}function c(v){const E=i.createBuffer(),y=v.__size,R=v.usage;return i.bindBuffer(i.UNIFORM_BUFFER,E),i.bufferData(i.UNIFORM_BUFFER,y,R),i.bindBuffer(i.UNIFORM_BUFFER,null),E}function l(v){const E=s[v.id],y=v.uniforms,R=v.__cache;i.bindBuffer(i.UNIFORM_BUFFER,E);for(let w=0,_=y.length;w<_;w++){const b=y[w];if(Array.isArray(b))for(let O=0,C=b.length;O<C;O++)h(b[O],w,O,R);else h(b,w,0,R)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function h(v,E,y,R){if(u(v,E,y,R)===!0){const w=v.__offset,_=v.value;if(Array.isArray(_)){let b=0;for(let O=0;O<_.length;O++){const C=_[O],N=x(C,!0);f(C,v.__data,b),b+=N.storage/Float32Array.BYTES_PER_ELEMENT}}else f(_,v.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,w,v.__data)}}function f(v,E,y){typeof v=="number"||typeof v=="boolean"?E[y]=v:v.isMatrix3?(E[y]=v.elements[0],E[y+1]=v.elements[1],E[y+2]=v.elements[2],E[y+3]=0,E[y+4]=v.elements[3],E[y+5]=v.elements[4],E[y+6]=v.elements[5],E[y+7]=0,E[y+8]=v.elements[6],E[y+9]=v.elements[7],E[y+10]=v.elements[8],E[y+11]=0):ArrayBuffer.isView(v)?E.set(v.subarray(0,E.length-y),y):v.toArray(E,y)}function u(v,E,y,R){const w=v.value,_=E+"_"+y;if(Array.isArray(w)){R[_]===void 0&&(R[_]=[]);const b=R[_];let O=!1;for(let C=0;C<w.length;C++)d(w[C],b,C)===!0&&(O=!0);return O}return d(w,R,_)}function d(v,E,y){if(E[y]===void 0)return typeof v=="number"||typeof v=="boolean"?E[y]=v:ArrayBuffer.isView(v)?E[y]=v.slice():E[y]=v.clone(),!0;{const R=E[y];if(typeof v=="number"||typeof v=="boolean"){if(R!==v)return E[y]=v,!0}else{if(ArrayBuffer.isView(v))return!0;if(R.equals(v)===!1)return R.copy(v),!0}}return!1}function p(v){const E=v.uniforms;let y=0;const R=16;for(let _=0,b=E.length;_<b;_++){const O=Array.isArray(E[_])?E[_]:[E[_]];for(let C=0,N=O.length;C<N;C++){const B=O[C],X=Array.isArray(B.value)?B.value:[B.value],D=Array.isArray(E[_])||Array.isArray(B.value);let G=y;for(let k=0,se=X.length;k<se;k++){const Z=X[k],ee=x(Z,D),ie=y%R,ce=ie%ee.boundary,He=ie+ce;y+=ce,He!==0&&R-He<ee.storage&&(y+=R-He),k===0&&(G=y),y+=ee.storage}const q=B.type==="int"?Int32Array:B.type==="uint"?Uint32Array:Float32Array;B.__data=new q((y-G)/Float32Array.BYTES_PER_ELEMENT),B.__offset=G}}const w=y%R;return w>0&&(y+=R-w),v.__size=y,v.__cache={},this}function x(v,E){const y={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(y.boundary=4,y.storage=4):v.isVector2?(y.boundary=8,y.storage=8):v.isVector3||v.isColor?(y.boundary=16,y.storage=12):v.isVector4?(y.boundary=16,y.storage=16):v.isMatrix3?(y.boundary=16,y.storage=48):v.isMatrix4?(y.boundary=16,y.storage=64):v.isTexture?We("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(v)?(y.boundary=16,y.storage=v.byteLength):We("WebGLRenderer: Unsupported uniform value type.",v),E===!0&&(y.boundary=16,y.storage=Math.ceil(y.storage/16)*16),y}function m(v){const E=v.target;E.removeEventListener("dispose",m),i.deleteBuffer(s[E.id]),delete s[E.id],delete r[E.id]}function g(){for(const v in s)i.deleteBuffer(s[v]);s={},r={}}return{bind:a,update:o,dispose:g}}const r_=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]);let Cn=null;function a_(){return Cn===null&&(Cn=new Sd(r_,16,16,Ri,On),Cn.name="DFG_LUT",Cn.minFilter=cn,Cn.magFilter=cn,Cn.wrapS=$n,Cn.wrapT=$n,Cn.generateMipmaps=!1,Cn.needsUpdate=!0),Cn}class o_{constructor(e={}){const{canvas:t=Zu(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:f=!1,reversedDepthBuffer:u=!1,outputBufferType:d=mn}=e;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=n.getContextAttributes().alpha}else p=a;const x=d,m=new Set([Do,Io,Po]),g=new Set([mn,Fn,Ls,ns,Co,Lo]),v=new Uint32Array(4),E=new Int32Array(4),y={textures:[],min:[],max:[],resolution:[]};let R=null,w=null;const _=[],b=[];let O=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=jn,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const C=this;let N=!1,B=null,X=null,D=null,G=null;this._outputColorSpace=ln;let q=0,k=0,se=null,Z=-1,ee=null;const ie=new Ct,ce=new Ct;let He=null;const J=new Ye(0);let ye=0,Le=t.width,Be=t.height,be=1,ke=null,wt=null;const Ve=new Ct(0,0,Le,Be),nt=new Ct(0,0,Le,Be);let at=!1;const ne=new Is,pe=new Oo;let ue=!1,Ce=!1;const Se=new bt,Ke=new I,Ue=new Ct,ot={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let ct=!1;function gt(){return se===null?be:1}let F=n;function Ft(S,U){return t.getContext(S,U)}let st,St,xe,Pt,ze,Xe,T,M,H,re,te,de,ve,$,Q,me,P,j,K,ge,le,fe,Fe;try{const S={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:f};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${wo}`),t.addEventListener("webglcontextlost",Oe,!1),t.addEventListener("webglcontextrestored",Qe,!1),t.addEventListener("webglcontextcreationerror",Ee,!1),F===null){const U="webgl2";if(F=Ft(U,S),F===null)throw Ft(U)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}je()}catch(S){throw t.removeEventListener("webglcontextlost",Oe,!1),t.removeEventListener("webglcontextrestored",Qe,!1),t.removeEventListener("webglcontextcreationerror",Ee,!1),mt("WebGLRenderer: "+S.message),S}function je(){st=new hm(F),st.init(),le=new $g(F,st),St=new jp(F,st,e,le),xe=new Kg(F,st),St.reversedDepthBuffer&&u&&xe.buffers.depth.setReversed(!0),X=F.createFramebuffer(),D=F.createFramebuffer(),G=F.createFramebuffer(),Pt=new fm(F),ze=new Ug,Xe=new Jg(F,st,xe,ze,St,le,Pt),T=new cm(C),M=new mf(F),fe=new $p(F,M),H=new um(F,M,Pt,fe),re=new mm(F,H,M,fe,Pt),j=new pm(F,St,Xe),Q=new em(ze),te=new Ng(C,T,st,St,fe,Q),de=new i_(C,ze),ve=new Og,$=new Vg(st),P=new Jp(C,T,xe,re,p,c),me=new Zg(C,re,St),Fe=new s_(F,Pt,St,xe),K=new Qp(F,st,Pt),ge=new dm(F,st,Pt),Pt.programs=te.programs,C.capabilities=St,C.extensions=st,C.properties=ze,C.renderLists=ve,C.shadowMap=me,C.state=xe,C.info=Pt}x!==mn&&(O=new _m(x,t.width,t.height,o,s,r));const oe=new t_(C,F);this.xr=oe,this.getContext=function(){return F},this.getContextAttributes=function(){return F.getContextAttributes()},this.forceContextLoss=function(){const S=st.get("WEBGL_lose_context");S&&S.loseContext()},this.forceContextRestore=function(){const S=st.get("WEBGL_lose_context");S&&S.restoreContext()},this.getPixelRatio=function(){return be},this.setPixelRatio=function(S){S!==void 0&&(be=S,this.setSize(Le,Be,!1))},this.getSize=function(S){return S.set(Le,Be)},this.setSize=function(S,U,Y=!0){if(oe.isPresenting){We("WebGLRenderer: Can't change size while VR device is presenting.");return}Le=S,Be=U,t.width=Math.floor(S*be),t.height=Math.floor(U*be),Y===!0&&(t.style.width=S+"px",t.style.height=U+"px"),O!==null&&O.setSize(t.width,t.height),this.setViewport(0,0,S,U)},this.getDrawingBufferSize=function(S){return S.set(Le*be,Be*be).floor()},this.setDrawingBufferSize=function(S,U,Y){Le=S,Be=U,be=Y,t.width=Math.floor(S*Y),t.height=Math.floor(U*Y),this.setViewport(0,0,S,U)},this.setEffects=function(S){if(x===mn){mt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(S){for(let U=0;U<S.length;U++)if(S[U].isOutputPass===!0){We("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}O.setEffects(S||[])},this.getCurrentViewport=function(S){return S.copy(ie)},this.getViewport=function(S){return S.copy(Ve)},this.setViewport=function(S,U,Y,z){S.isVector4?Ve.set(S.x,S.y,S.z,S.w):Ve.set(S,U,Y,z),xe.viewport(ie.copy(Ve).multiplyScalar(gt()).round())},this.getScissor=function(S){return S.copy(nt)},this.setScissor=function(S,U,Y,z){S.isVector4?nt.set(S.x,S.y,S.z,S.w):nt.set(S,U,Y,z),xe.scissor(ce.copy(nt).multiplyScalar(gt()).round())},this.getScissorTest=function(){return at},this.setScissorTest=function(S){xe.setScissorTest(at=S)},this.setOpaqueSort=function(S){ke=S},this.setTransparentSort=function(S){wt=S},this.getClearColor=function(S){return S.copy(P.getClearColor())},this.setClearColor=function(){P.setClearColor(...arguments)},this.getClearAlpha=function(){return P.getClearAlpha()},this.setClearAlpha=function(){P.setClearAlpha(...arguments)},this.clear=function(S=!0,U=!0,Y=!0){let z=0;if(S){let V=!1;if(se!==null){const Me=se.texture.format;V=m.has(Me)}if(V){const Me=se.texture.type,Pe=g.has(Me),_e=P.getClearColor(),Ae=P.getClearAlpha(),Ne=_e.r,Ze=_e.g,ht=_e.b;Pe?(v[0]=Ne,v[1]=Ze,v[2]=ht,v[3]=Ae,F.clearBufferuiv(F.COLOR,0,v)):(E[0]=Ne,E[1]=Ze,E[2]=ht,E[3]=Ae,F.clearBufferiv(F.COLOR,0,E))}else z|=F.COLOR_BUFFER_BIT}U&&(z|=F.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),Y&&(z|=F.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),z!==0&&F.clear(z)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(S){S.setRenderer(this),B=S},this.dispose=function(){t.removeEventListener("webglcontextlost",Oe,!1),t.removeEventListener("webglcontextrestored",Qe,!1),t.removeEventListener("webglcontextcreationerror",Ee,!1),P.dispose(),ve.dispose(),$.dispose(),Xe.dispose(),ze.dispose(),T.dispose(),re.dispose(),H.dispose(),fe.dispose(),Fe.dispose(),te.dispose(),oe.dispose(),oe.removeEventListener("sessionstart",rl),oe.removeEventListener("sessionend",al),_i.stop()};function Oe(S){S.preventDefault(),Ur("WebGLRenderer: Context Lost."),N=!0}function Qe(){Ur("WebGLRenderer: Context Restored."),N=!1;const S=Pt.autoReset,U=me.enabled,Y=me.autoUpdate,z=me.needsUpdate,V=me.type;je(),Pt.autoReset=S,me.enabled=U,me.autoUpdate=Y,me.needsUpdate=z,me.type=V}function Ee(S){mt("WebGLRenderer: A WebGL context could not be created. Reason: ",S.statusMessage)}function vt(S){const U=S.target;U.removeEventListener("dispose",vt),Xt(U)}function Xt(S){ni(S),ze.remove(S)}function ni(S){const U=ze.get(S).programs;U!==void 0&&(U.forEach(function(Y){te.releaseProgram(Y)}),S.isShaderMaterial&&te.releaseShaderCache(S))}this.renderBufferDirect=function(S,U,Y,z,V,Me){U===null&&(U=ot);const Pe=V.isMesh&&V.matrixWorld.determinantAffine()<0,_e=hu(S,U,Y,z,V);xe.setMaterial(z,Pe);let Ae=Y.index,Ne=1;if(z.wireframe===!0){if(Ae=H.getWireframeAttribute(Y),Ae===void 0)return;Ne=2}const Ze=Y.drawRange,ht=Y.attributes.position;let Ie=Ze.start*Ne,ut=(Ze.start+Ze.count)*Ne;Me!==null&&(Ie=Math.max(Ie,Me.start*Ne),ut=Math.min(ut,(Me.start+Me.count)*Ne)),Ae!==null?(Ie=Math.max(Ie,0),ut=Math.min(ut,Ae.count)):ht!=null&&(Ie=Math.max(Ie,0),ut=Math.min(ut,ht.count));const Ot=ut-Ie;if(Ot<0||Ot===1/0)return;fe.setup(V,z,_e,Y,Ae);let Et,yt=K;if(Ae!==null&&(Et=M.get(Ae),yt=ge,yt.setIndex(Et)),V.isMesh)z.wireframe===!0?(xe.setLineWidth(z.wireframeLinewidth*gt()),yt.setMode(F.LINES)):yt.setMode(F.TRIANGLES);else if(V.isLine){let Qt=z.linewidth;Qt===void 0&&(Qt=1),xe.setLineWidth(Qt*gt()),V.isLineSegments?yt.setMode(F.LINES):V.isLineLoop?yt.setMode(F.LINE_LOOP):yt.setMode(F.LINE_STRIP)}else V.isPoints?yt.setMode(F.POINTS):V.isSprite&&yt.setMode(F.TRIANGLES);if(V.isBatchedMesh)if(st.get("WEBGL_multi_draw"))yt.renderMultiDraw(V._multiDrawStarts,V._multiDrawCounts,V._multiDrawCount);else{const Qt=V._multiDrawStarts,De=V._multiDrawCounts,sn=V._multiDrawCount,_t=Ae?M.get(Ae).bytesPerElement:1,xi=ze.get(z).currentProgram.getUniforms();for(let jt=0;jt<sn;jt++)xi.setValue(F,"_gl_DrawID",jt),yt.render(Qt[jt]/_t,De[jt])}else if(V.isInstancedMesh)yt.renderInstances(Ie,Ot,V.count);else if(Y.isInstancedBufferGeometry){const Qt=Y._maxInstanceCount!==void 0?Y._maxInstanceCount:1/0,De=Math.min(Y.instanceCount,Qt);yt.renderInstances(Ie,Ot,De)}else yt.render(Ie,Ot)};function sl(S,U,Y,z){B!==null&&S.isNodeMaterial&&B.setObject(z,S),ue===!0&&Q.setState(S,Y,!1),S.transparent===!0&&S.side===pn&&S.forceSinglePass===!1?(S.side=hn,S.needsUpdate=!0,us(S,U,z),S.side=Ai,S.needsUpdate=!0,us(S,U,z),S.side=pn):us(S,U,z)}this.compile=function(S,U,Y=null){Y===null&&(Y=S),B!==null&&B.renderStart(S,U,Y),w=$.get(Y),w.init(U),b.push(w),Y.traverseVisible(function(V){V.isLight&&V.layers.test(U.layers)&&(w.pushLight(V),V.castShadow&&w.pushShadow(V))}),S!==Y&&S.traverseVisible(function(V){V.isLight&&V.layers.test(U.layers)&&(w.pushLight(V),V.castShadow&&w.pushShadow(V))}),w.setupLights(),B!==null&&B.updateLights(w.state.lightsArray),Ce=this.localClippingEnabled,ue=Q.init(this.clippingPlanes,Ce),ue===!0&&Q.setGlobalState(this.clippingPlanes,U),B!==null&&me.render(w.state.shadowsArray,Y,U);const z=new Set;return S.traverse(function(V){if(!(V.isMesh||V.isPoints||V.isLine||V.isSprite))return;const Me=V.material;if(Me)if(Array.isArray(Me))for(let Pe=0;Pe<Me.length;Pe++){const _e=Me[Pe];sl(_e,Y,U,V),z.add(_e)}else sl(Me,Y,U,V),z.add(Me)}),w=b.pop(),B!==null&&B.renderEnd(),z},this.compileAsync=function(S,U,Y=null){const z=this.compile(S,U,Y);return new Promise(V=>{function Me(){if(z.forEach(function(Pe){const Ae=ze.get(Pe).currentProgram;(Ae===void 0||Ae.isReady())&&z.delete(Pe)}),z.size===0){V(S);return}setTimeout(Me,10)}st.get("KHR_parallel_shader_compile")!==null?Me():setTimeout(Me,10)})};let Kr=null;function lu(S){Kr&&Kr(S)}function rl(){_i.stop()}function al(){_i.start()}const _i=new Uh;_i.setAnimationLoop(lu),typeof self<"u"&&_i.setContext(self),this.setAnimationLoop=function(S){Kr=S,oe.setAnimationLoop(S),S===null?_i.stop():_i.start()},oe.addEventListener("sessionstart",rl),oe.addEventListener("sessionend",al),this.render=function(S,U){if(U!==void 0&&U.isCamera!==!0){mt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(N===!0)return;B!==null&&B.renderStart(S,U);const Y=oe.enabled===!0&&oe.isPresenting===!0,z=O!==null&&(se===null||Y)&&O.begin(C,se);if(S.matrixWorldAutoUpdate===!0&&S.updateMatrixWorld(),U.parent===null&&U.matrixWorldAutoUpdate===!0&&U.updateMatrixWorld(),oe.enabled===!0&&oe.isPresenting===!0&&(O===null||O.isCompositing()===!1)&&(oe.cameraAutoUpdate===!0&&oe.updateCamera(U),U=oe.getCamera()),S.isScene===!0&&S.onBeforeRender(C,S,U,se),w=$.get(S,b.length),w.init(U),w.state.textureUnits=Xe.getTextureUnits(),b.push(w),Se.multiplyMatrices(U.projectionMatrix,U.matrixWorldInverse),U.isArrayCamera?pe.setFromArrayCamera(U):ne.setFromProjectionMatrix(Se,An,U.reversedDepth),Ce=this.localClippingEnabled,ue=Q.init(this.clippingPlanes,Ce),R=ve.get(S,_.length),R.init(),_.push(R),this.info.render.frame++,oe.enabled===!0&&oe.isPresenting===!0){const Pe=C.xr.getDepthSensingMesh();Pe!==null&&Jr(Pe,U,-1/0,C.sortObjects)}Jr(S,U,0,C.sortObjects),R.finish(),B!==null&&B.updateLights(w.state.lightsArray),C.sortObjects===!0&&R.sort(ke,wt),ct=oe.enabled===!1||oe.isPresenting===!1||oe.hasDepthSensing()===!1,ct&&P.addToRenderList(R,S),this.info.autoReset===!0&&this.info.reset(),ue===!0&&Q.beginShadows();const V=w.state.shadowsArray;if(me.render(V,S,U),ue===!0&&Q.endShadows(),(z&&O.hasRenderPass())===!1){const Pe=R.opaque,_e=R.transmissive;if(w.setupLights(),U.isArrayCamera){const Ae=U.cameras;if(_e.length>0)for(let Ne=0,Ze=Ae.length;Ne<Ze;Ne++){const ht=Ae[Ne];ll(Pe,_e,S,ht)}ct&&P.render(S);for(let Ne=0,Ze=Ae.length;Ne<Ze;Ne++){const ht=Ae[Ne];ol(R,S,ht,ht.viewport)}}else _e.length>0&&ll(Pe,_e,S,U),ct&&P.render(S),ol(R,S,U)}se!==null&&k===0&&(Xe.updateMultisampleRenderTarget(se),Xe.updateRenderTargetMipmap(se)),z&&O.end(C),S.isScene===!0&&S.onAfterRender(C,S,U),fe.resetDefaultState(),Z=-1,ee=null,b.pop(),b.length>0?(w=b[b.length-1],Xe.setTextureUnits(w.state.textureUnits),ue===!0&&Q.setGlobalState(C.clippingPlanes,w.state.camera)):w=null,_.pop(),_.length>0?R=_[_.length-1]:R=null,B!==null&&B.renderEnd()};function Jr(S,U,Y,z){if(S.visible===!1)return;if(S.layers.test(U.layers)){if(S.isGroup)Y=S.renderOrder;else if(S.isLOD)S.autoUpdate===!0&&S.update(U);else if(S.isLight)w.pushLight(S),S.castShadow&&w.pushShadow(S);else if(S.isSprite){const Pe=U.isArrayCamera?pe:ne;if(!S.frustumCulled||S.intersectsFrustum(Pe)){z&&Ue.setFromMatrixPosition(S.matrixWorld).applyMatrix4(Se);const _e=re.update(S),Ae=S.material;Ae.visible&&R.push(S,_e,Ae,Y,Ue.z,null,U)}}else if(S.isMesh||S.isLine||S.isPoints){const Pe=U.isArrayCamera?pe:ne;if(!S.frustumCulled||S.intersectsFrustum(Pe)){const _e=re.update(S),Ae=S.material;if(z&&(S.boundingSphere!==void 0?(S.boundingSphere===null&&S.computeBoundingSphere(),Ue.copy(S.boundingSphere.center)):(_e.boundingSphere===null&&_e.computeBoundingSphere(),Ue.copy(_e.boundingSphere.center)),Ue.applyMatrix4(S.matrixWorld).applyMatrix4(Se)),Array.isArray(Ae)){const Ne=_e.groups;for(let Ze=0,ht=Ne.length;Ze<ht;Ze++){const Ie=Ne[Ze],ut=Ae[Ie.materialIndex];ut&&ut.visible&&R.push(S,_e,ut,Y,Ue.z,Ie,U)}}else Ae.visible&&R.push(S,_e,Ae,Y,Ue.z,null,U)}}}const Me=S.children;for(let Pe=0,_e=Me.length;Pe<_e;Pe++)Jr(Me[Pe],U,Y,z)}function ol(S,U,Y,z){const{opaque:V,transmissive:Me,transparent:Pe}=S;w.setupLightsView(Y),ue===!0&&Q.setGlobalState(C.clippingPlanes,Y),z&&xe.viewport(ie.copy(z)),V.length>0&&zs(V,U,Y),Me.length>0&&zs(Me,U,Y),Pe.length>0&&zs(Pe,U,Y),xe.buffers.depth.setTest(!0),xe.buffers.depth.setMask(!0),xe.buffers.color.setMask(!0),xe.setPolygonOffset(!1)}function ll(S,U,Y,z){if((Y.isScene===!0?Y.overrideMaterial:null)!==null)return;if(w.state.transmissionRenderTarget[z.id]===void 0){const Ie=st.has("EXT_color_buffer_half_float")||st.has("EXT_color_buffer_float");w.state.transmissionRenderTarget[z.id]=new Un(1,1,{generateMipmaps:!0,type:Ie?On:mn,minFilter:ui,samples:Math.max(4,St.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:dt.workingColorSpace})}const Me=w.state.transmissionRenderTarget[z.id],Pe=z.viewport||ie;Me.setSize(Pe.z*C.transmissionResolutionScale,Pe.w*C.transmissionResolutionScale);const _e=C.getRenderTarget(),Ae=C.getActiveCubeFace(),Ne=C.getActiveMipmapLevel();C.setRenderTarget(Me),C.getClearColor(J),ye=C.getClearAlpha(),ye<1&&C.setClearColor(16777215,.5),C.clear(),ct&&P.render(Y);const Ze=C.toneMapping;C.toneMapping=jn;const ht=z.viewport;if(z.viewport!==void 0&&(z.viewport=void 0),w.setupLightsView(z),ue===!0&&Q.setGlobalState(C.clippingPlanes,z),zs(S,Y,z),Xe.updateMultisampleRenderTarget(Me),Xe.updateRenderTargetMipmap(Me),st.has("WEBGL_multisampled_render_to_texture")===!1){let Ie=!1;for(let ut=0,Ot=U.length;ut<Ot;ut++){const Et=U[ut],{object:yt,geometry:Qt,material:De,group:sn}=Et;if(De.side===pn&&yt.layers.test(z.layers)){const _t=De.side;De.side=hn,De.needsUpdate=!0,cl(yt,Y,z,Qt,De,sn),De.side=_t,De.needsUpdate=!0,Ie=!0}}Ie===!0&&(Xe.updateMultisampleRenderTarget(Me),Xe.updateRenderTargetMipmap(Me))}C.setRenderTarget(_e,Ae,Ne),C.setClearColor(J,ye),ht!==void 0&&(z.viewport=ht),C.toneMapping=Ze}function zs(S,U,Y){const z=U.isScene===!0?U.overrideMaterial:null;for(let V=0,Me=S.length;V<Me;V++){const Pe=S[V],{object:_e,geometry:Ae,group:Ne}=Pe;let Ze=Pe.material;Ze.allowOverride===!0&&z!==null&&(Ze=z),_e.layers.test(Y.layers)&&cl(_e,U,Y,Ae,Ze,Ne)}}function cl(S,U,Y,z,V,Me){B!==null&&V.isNodeMaterial&&B.setObject(S,V),S.onBeforeRender(C,U,Y,z,V,Me),S.modelViewMatrix.multiplyMatrices(Y.matrixWorldInverse,S.matrixWorld),S.normalMatrix.getNormalMatrix(S.modelViewMatrix),V.onBeforeRender(C,U,Y,z,S,Me),V.transparent===!0&&V.side===pn&&V.forceSinglePass===!1?(V.side=hn,V.needsUpdate=!0,C.renderBufferDirect(Y,U,z,V,S,Me),V.side=Ai,V.needsUpdate=!0,C.renderBufferDirect(Y,U,z,V,S,Me),V.side=pn):C.renderBufferDirect(Y,U,z,V,S,Me),S.onAfterRender(C,U,Y,z,V,Me)}function hl(S){let U=0;for(const Y of S)Y.texture!==null&&U++;return U}function us(S,U,Y){U.isScene!==!0&&(U=ot);const z=ze.get(S),V=w.state.lights,Me=w.state.shadowsArray,Pe=V.state.version,_e=te.getParameters(S,V.state,Me,U,Y,w.state.lightProbeGridArray),Ae=te.getProgramCacheKey(_e);let Ne=z.programs;z.environment=S.isMeshStandardMaterial||S.isMeshLambertMaterial||S.isMeshPhongMaterial?U.environment:null,z.fog=U.fog;const Ze=S.isMeshStandardMaterial||S.isMeshLambertMaterial&&!S.envMap||S.isMeshPhongMaterial&&!S.envMap;z.envMap=T.get(S.envMap||z.environment,Ze),z.envMapRotation=z.environment!==null&&S.envMap===null?U.environmentRotation:S.envMapRotation,Ne===void 0&&(S.addEventListener("dispose",vt),Ne=new Map,z.programs=Ne,z.programVariants=new Map);let ht=Ne.get(Ae);if(ht!==void 0){if(z.currentProgram===ht&&z.lightsStateVersion===Pe)return dl(S,_e),ht}else _e.uniforms=te.getUniforms(S),B!==null&&S.isNodeMaterial&&B.build(S,Y,_e),S.onBeforeCompile(_e,C),ht=te.acquireProgram(_e,Ae),Ne.set(Ae,ht),z.uniforms=_e.uniforms;const Ie=z.uniforms;return(!S.isShaderMaterial&&!S.isRawShaderMaterial||S.clipping===!0)&&(Ie.clippingPlanes=Q.uniform),dl(S,_e),z.needsLights=du(S),z.lightsStateVersion=Pe,z.needsLights&&(Ie.ambientLightColor.value=V.state.ambient,Ie.lightProbe.value=V.state.probe,Ie.sunLights.value=V.state.sun,Ie.sunLightShadows.value=V.state.sunShadow,Ie.directionalLights.value=V.state.directional,Ie.directionalLightShadows.value=V.state.directionalShadow,Ie.spotLights.value=V.state.spot,Ie.spotLightShadows.value=V.state.spotShadow,Ie.rectAreaLights.value=V.state.rectArea,Ie.ltc_1.value=V.state.rectAreaLTC1,Ie.ltc_2.value=V.state.rectAreaLTC2,Ie.pointLights.value=V.state.point,Ie.pointLightShadows.value=V.state.pointShadow,Ie.hemisphereLights.value=V.state.hemi,Ie.sunShadowMatrix.value=V.state.sunShadowMatrix,Ie.sunShadowCascade.value=V.state.sunShadowCascade,Ie.directionalShadowMatrix.value=V.state.directionalShadowMatrix,Ie.spotLightMatrix.value=V.state.spotLightMatrix,Ie.spotLightMap.value=V.state.spotLightMap,Ie.pointShadowMatrix.value=V.state.pointShadowMatrix),z.numLightProbeGrids=hl(w.state.lightProbeGridArray),z.currentProgram=ht,z.uniformsList=null,ht}function cu(S,U,Y,z,V){const Me=ze.get(S),Pe=Me.currentProgram.id+","+z+","+V;let _e=Me.programVariants.get(Pe);return _e===void 0?(_e=us(S,U,Y),Me.programVariants.set(Pe,_e)):(Me.currentProgram=_e,Me.uniformsList=null,Me.outputColorSpace=z,Me.toneMapping=V),_e}function ul(S){if(S.uniformsList===null){const U=S.currentProgram.getUniforms();S.uniformsList=Ar.seqWithValue(U.seq,S.uniforms)}return S.uniformsList}function dl(S,U){const Y=ze.get(S);Y.outputColorSpace=U.outputColorSpace,Y.batching=U.batching,Y.batchingColor=U.batchingColor,Y.instancing=U.instancing,Y.instancingColor=U.instancingColor,Y.instancingMorph=U.instancingMorph,Y.skinning=U.skinning,Y.morphTargets=U.morphTargets,Y.morphNormals=U.morphNormals,Y.morphColors=U.morphColors,Y.morphTargetsCount=U.morphTargetsCount,Y.numClippingPlanes=U.numClippingPlanes,Y.numIntersection=U.numClipIntersection,Y.vertexAlphas=U.vertexAlphas,Y.vertexTangents=U.vertexTangents,Y.toneMapping=U.toneMapping}function hu(S,U,Y,z,V){U.isScene!==!0&&(U=ot),Xe.resetTextureUnits();const Me=U.fog,Pe=z.isMeshStandardMaterial||z.isMeshLambertMaterial||z.isMeshPhongMaterial?U.environment:null,_e=se===null?C.outputColorSpace:se.isXRRenderTarget===!0?se.texture.colorSpace:dt.workingColorSpace,Ae=z.isMeshStandardMaterial||z.isMeshLambertMaterial&&!z.envMap||z.isMeshPhongMaterial&&!z.envMap,Ne=T.get(z.envMap||Pe,Ae),Ze=z.vertexColors===!0&&!!Y.attributes.color&&Y.attributes.color.itemSize===4,ht=!!Y.attributes.tangent&&(!!z.normalMap||z.anisotropy>0),Ie=!!Y.morphAttributes.position,ut=!!Y.morphAttributes.normal,Ot=!!Y.morphAttributes.color;let Et=jn;z.toneMapped&&(se===null||se.isXRRenderTarget===!0)&&(Et=C.toneMapping);const yt=Y.morphAttributes.position||Y.morphAttributes.normal||Y.morphAttributes.color,Qt=yt!==void 0?yt.length:0,De=ze.get(z),sn=w.state.lights;if(ue===!0&&(Ce===!0||S!==ee)){const Rt=S===ee&&z.id===Z;Q.setState(z,S,Rt)}let _t=!1,xi=!1;z.version===De.__version?De.needsLights&&De.lightsStateVersion!==sn.state.version||V.isBatchedMesh&&De.batching===!1||!V.isBatchedMesh&&De.batching===!0||V.isBatchedMesh&&De.batchingColor===!0&&V._colorsTexture===null||V.isBatchedMesh&&De.batchingColor===!1&&V._colorsTexture!==null||V.isInstancedMesh&&De.instancing===!1||!V.isInstancedMesh&&De.instancing===!0||V.isSkinnedMesh&&De.skinning===!1||!V.isSkinnedMesh&&De.skinning===!0||V.isInstancedMesh&&De.instancingColor===!0&&V.instanceColor===null||V.isInstancedMesh&&De.instancingColor===!1&&V.instanceColor!==null||V.isInstancedMesh&&De.instancingMorph===!0&&V.morphTexture===null||V.isInstancedMesh&&De.instancingMorph===!1&&V.morphTexture!==null||De.envMap!==Ne||z.fog===!0&&De.fog!==Me||De.numClippingPlanes!==void 0&&(De.numClippingPlanes!==Q.numPlanes||De.numIntersection!==Q.numIntersection)||De.vertexAlphas!==Ze||De.vertexTangents!==ht||De.morphTargets!==Ie||De.morphNormals!==ut||De.morphColors!==Ot||De.morphTargetsCount!==Qt||De.numLightProbeGrids!==hl(w.state.lightProbeGridArray)?_t=!0:(De.outputColorSpace!==_e||De.toneMapping!==Et)&&(xi=!0):(_t=!0,De.__version=z.version);let jt=De.currentProgram;(_t===!0||xi===!0)&&(jt=xi===!0?cu(z,U,V,_e,Et):us(z,U,V),B&&z.isNodeMaterial&&B.onUpdateProgram(z,jt,De));let Gs=!1,ii=!1,vi=!1;const pt=jt.getUniforms(),Zt=De.uniforms;if(xe.useProgram(jt.program)&&(Gs=!0,ii=!0,vi=!0),z.id!==Z&&(Z=z.id,ii=!0),Gs||ee!==S){xe.buffers.depth.getReversed()&&S.reversedDepth!==!0&&(S._reversedDepth=!0,S.updateProjectionMatrix()),pt.setValue(F,"projectionMatrix",S.projectionMatrix),pt.setValue(F,"viewMatrix",S.matrixWorldInverse);const Yt=pt.map.cameraPosition;Yt!==void 0&&Yt.setValue(F,Ke.setFromMatrixPosition(S.matrixWorld)),St.logarithmicDepthBuffer&&pt.setValue(F,"logDepthBufFC",2/(Math.log(S.far+1)/Math.LN2)),(z.isMeshPhongMaterial||z.isMeshToonMaterial||z.isMeshLambertMaterial||z.isMeshBasicMaterial||z.isMeshStandardMaterial||z.isShaderMaterial)&&pt.setValue(F,"isOrthographic",S.isOrthographicCamera===!0),ee!==S&&(ee=S,ii=!0,vi=!0)}if(De.needsLights&&(sn.state.sunShadowMap.length>0&&pt.setValue(F,"sunShadowMap",sn.state.sunShadowMap,Xe),sn.state.directionalShadowMap.length>0&&pt.setValue(F,"directionalShadowMap",sn.state.directionalShadowMap,Xe),sn.state.spotShadowMap.length>0&&pt.setValue(F,"spotShadowMap",sn.state.spotShadowMap,Xe),sn.state.pointShadowMap.length>0&&pt.setValue(F,"pointShadowMap",sn.state.pointShadowMap,Xe)),V.isSkinnedMesh){pt.setOptional(F,V,"bindMatrix"),pt.setOptional(F,V,"bindMatrixInverse");const Rt=V.skeleton;Rt&&(Rt.boneTexture===null&&Rt.computeBoneTexture(),pt.setValue(F,"boneTexture",Rt.boneTexture,Xe))}V.isBatchedMesh&&(pt.setOptional(F,V,"batchingTexture"),pt.setValue(F,"batchingTexture",V._matricesTexture,Xe),pt.setOptional(F,V,"batchingIdTexture"),pt.setValue(F,"batchingIdTexture",V._indirectTexture,Xe),pt.setOptional(F,V,"batchingColorTexture"),V._colorsTexture!==null&&pt.setValue(F,"batchingColorTexture",V._colorsTexture,Xe));const yn=Y.morphAttributes;if((yn.position!==void 0||yn.normal!==void 0||yn.color!==void 0)&&j.update(V,Y,jt),(ii||De.receiveShadow!==V.receiveShadow)&&(De.receiveShadow=V.receiveShadow,pt.setValue(F,"receiveShadow",V.receiveShadow)),(z.isMeshStandardMaterial||z.isMeshLambertMaterial||z.isMeshPhongMaterial)&&z.envMap===null&&U.environment!==null&&(Zt.envMapIntensity.value=U.environmentIntensity),Zt.dfgLUT!==void 0&&(Zt.dfgLUT.value=a_()),ii){if(pt.setValue(F,"toneMappingExposure",C.toneMappingExposure),De.needsLights&&uu(Zt,vi),Me&&z.fog===!0&&de.refreshFogUniforms(Zt,Me),de.refreshMaterialUniforms(Zt,z,be,Be,w.state.transmissionRenderTarget[S.id]),De.needsLights&&De.numLightProbeGrids>0){const Rt=y;let Yt=0;for(const Wn of w.state.lightProbeGridArray)Wn.texture!==null&&(Rt.textures[Yt]=Wn.texture,Rt.min[Yt]=Wn.boundingBox.min,Rt.max[Yt]=Wn.boundingBox.max,Rt.resolution[Yt]=Wn.resolution,Yt++);for(const Wn in Rt)Rt[Wn].length=Yt;Zt.probesSH.value=Rt.textures,Zt.probesMin.value=Rt.min,Zt.probesMax.value=Rt.max,Zt.probesResolution.value=Rt.resolution}Ar.upload(F,ul(De),Zt,Xe)}if(z.isShaderMaterial&&z.uniformsNeedUpdate===!0&&(Ar.upload(F,ul(De),Zt,Xe),z.uniformsNeedUpdate=!1),z.isSpriteMaterial&&pt.setValue(F,"center",V.center),pt.setValue(F,"modelViewMatrix",V.modelViewMatrix),pt.setValue(F,"normalMatrix",V.normalMatrix),pt.setValue(F,"modelMatrix",V.matrixWorld),z.uniformsGroups!==void 0){const Rt=z.uniformsGroups;for(let Yt=0,Wn=Rt.length;Yt<Wn;Yt++){const pl=Rt[Yt];Fe.update(pl,jt),Fe.bind(pl,jt)}}return jt}function uu(S,U){S.ambientLightColor.needsUpdate=U,S.lightProbe.needsUpdate=U,S.sunLights.needsUpdate=U,S.sunLightShadows.needsUpdate=U,S.directionalLights.needsUpdate=U,S.directionalLightShadows.needsUpdate=U,S.pointLights.needsUpdate=U,S.pointLightShadows.needsUpdate=U,S.spotLights.needsUpdate=U,S.spotLightShadows.needsUpdate=U,S.rectAreaLights.needsUpdate=U,S.hemisphereLights.needsUpdate=U}function du(S){return S.isMeshLambertMaterial||S.isMeshToonMaterial||S.isMeshPhongMaterial||S.isMeshStandardMaterial||S.isShadowMaterial||S.isShaderMaterial&&S.lights===!0}this.getActiveCubeFace=function(){return q},this.getActiveMipmapLevel=function(){return k},this.getRenderTarget=function(){return se},this.setRenderTargetTextures=function(S,U,Y){const z=ze.get(S);z.__autoAllocateDepthBuffer=S.resolveDepthBuffer===!1,z.__autoAllocateDepthBuffer===!1&&(z.__useRenderToTexture=!1),ze.get(S.texture).__webglTexture=U,ze.get(S.depthTexture).__webglTexture=z.__autoAllocateDepthBuffer?void 0:Y,z.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(S,U){const Y=ze.get(S);Y.__webglFramebuffer=U,Y.__useDefaultFramebuffer=U===void 0},this.setRenderTarget=function(S,U=0,Y=0){se=S,q=U,k=Y;let z=null,V=!1,Me=!1;if(S){const _e=ze.get(S);if(_e.__useDefaultFramebuffer!==void 0){xe.bindFramebuffer(F.FRAMEBUFFER,_e.__webglFramebuffer),ie.copy(S.viewport),ce.copy(S.scissor),He=S.scissorTest,xe.viewport(ie),xe.scissor(ce),xe.setScissorTest(He),Z=-1;return}else if(_e.__webglFramebuffer===void 0)Xe.setupRenderTarget(S);else if(_e.__hasExternalTextures)Xe.rebindTextures(S,ze.get(S.texture).__webglTexture,ze.get(S.depthTexture).__webglTexture);else if(S.depthBuffer){const Ze=S.depthTexture;if(_e.__boundDepthTexture!==Ze){if(Ze!==null&&ze.has(Ze)&&(S.width!==Ze.image.width||S.height!==Ze.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Xe.setupDepthRenderbuffer(S)}}const Ae=S.texture;(Ae.isData3DTexture||Ae.isDataArrayTexture||Ae.isCompressedArrayTexture)&&(Me=!0);const Ne=ze.get(S).__webglFramebuffer;S.isWebGLCubeRenderTarget?(Array.isArray(Ne[U])?z=Ne[U][Y]:z=Ne[U],V=!0):S.samples>0&&Xe.useMultisampledRTT(S)===!1?z=ze.get(S).__webglMultisampledFramebuffer:Array.isArray(Ne)?z=Ne[Y]:z=Ne,ie.copy(S.viewport),ce.copy(S.scissor),He=S.scissorTest}else ie.copy(Ve).multiplyScalar(be).floor(),ce.copy(nt).multiplyScalar(be).floor(),He=at;if(Y!==0&&(z=X),xe.bindFramebuffer(F.FRAMEBUFFER,z)&&xe.drawBuffers(S,z),xe.viewport(ie),xe.scissor(ce),xe.setScissorTest(He),V){const _e=ze.get(S.texture);F.framebufferTexture2D(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_CUBE_MAP_POSITIVE_X+U,_e.__webglTexture,Y)}else if(Me){const _e=U;for(let Ae=0;Ae<S.textures.length;Ae++){const Ne=ze.get(S.textures[Ae]);F.framebufferTextureLayer(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0+Ae,Ne.__webglTexture,Y,_e)}}else if(S!==null&&Y!==0){const _e=ze.get(S.texture);F.framebufferTexture2D(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,_e.__webglTexture,Y)}Z=-1};function fl(S){const U=ze.get(S);return(U.__readFormat!==S.format||U.__readType!==S.type)&&(U.__readFormat=S.format,U.__readType=S.type,U.__formatReadable=St.textureFormatReadable(S.format),U.__typeReadable=St.textureTypeReadable(S.type)),U}this.readRenderTargetPixels=function(S,U,Y,z,V,Me,Pe,_e=0){if(!(S&&S.isWebGLRenderTarget)){mt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ae=ze.get(S).__webglFramebuffer;if(S.isWebGLCubeRenderTarget&&Pe!==void 0&&(Ae=Ae[Pe],Array.isArray(Ae)&&(Ae=Ae[0])),Ae){xe.bindFramebuffer(F.FRAMEBUFFER,Ae);try{const Ne=S.textures[_e],Ze=Ne.format,ht=Ne.type;S.textures.length>1&&F.readBuffer(F.COLOR_ATTACHMENT0+_e);const Ie=fl(Ne);if(Ie.__formatReadable===!1){mt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Ie.__typeReadable===!1){mt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}U>=0&&U<=S.width-z&&Y>=0&&Y<=S.height-V&&F.readPixels(U,Y,z,V,le.convert(Ze),le.convert(ht),Me)}finally{const Ne=se!==null?ze.get(se).__webglFramebuffer:null;xe.bindFramebuffer(F.FRAMEBUFFER,Ne)}}},this.readRenderTargetPixelsAsync=async function(S,U,Y,z,V,Me,Pe,_e=0){if(!(S&&S.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ae=ze.get(S).__webglFramebuffer;if(S.isWebGLCubeRenderTarget&&Pe!==void 0&&(Ae=Ae[Pe],Array.isArray(Ae)&&(Ae=Ae[0])),Ae)if(U>=0&&U<=S.width-z&&Y>=0&&Y<=S.height-V){xe.bindFramebuffer(F.FRAMEBUFFER,Ae);const Ne=S.textures[_e],Ze=Ne.format,ht=Ne.type;S.textures.length>1&&F.readBuffer(F.COLOR_ATTACHMENT0+_e);const Ie=fl(Ne);if(Ie.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Ie.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const ut=F.createBuffer();F.bindBuffer(F.PIXEL_PACK_BUFFER,ut),F.bufferData(F.PIXEL_PACK_BUFFER,Me.byteLength,F.STREAM_READ),F.readPixels(U,Y,z,V,le.convert(Ze),le.convert(ht),0),F.bindBuffer(F.PIXEL_PACK_BUFFER,null);const Ot=se!==null?ze.get(se).__webglFramebuffer:null;xe.bindFramebuffer(F.FRAMEBUFFER,Ot);const Et=F.fenceSync(F.SYNC_GPU_COMMANDS_COMPLETE,0);return F.flush(),await Ku(F,Et,4),F.bindBuffer(F.PIXEL_PACK_BUFFER,ut),F.getBufferSubData(F.PIXEL_PACK_BUFFER,0,Me),F.bindBuffer(F.PIXEL_PACK_BUFFER,null),F.deleteBuffer(ut),F.deleteSync(Et),Me}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(S,U=null,Y=0){const z=Math.pow(2,-Y),V=Math.floor(S.image.width*z),Me=Math.floor(S.image.height*z),Pe=U!==null?U.x:0,_e=U!==null?U.y:0;Xe.setTexture2D(S,0),F.copyTexSubImage2D(F.TEXTURE_2D,Y,0,0,Pe,_e,V,Me),xe.unbindTexture()},this.copyTextureToTexture=function(S,U,Y=null,z=null,V=0,Me=0){let Pe,_e,Ae,Ne,Ze,ht,Ie,ut,Ot;const Et=S.isCompressedTexture?S.mipmaps[Me]:S.image;if(Y!==null)Pe=Y.max.x-Y.min.x,_e=Y.max.y-Y.min.y,Ae=Y.isBox3?Y.max.z-Y.min.z:1,Ne=Y.min.x,Ze=Y.min.y,ht=Y.isBox3?Y.min.z:0;else{const pt=Math.pow(2,-V);Pe=Math.floor(Et.width*pt),_e=Math.floor(Et.height*pt),S.isDataArrayTexture?Ae=Et.depth:S.isData3DTexture?Ae=Math.floor(Et.depth*pt):Ae=1,Ne=0,Ze=0,ht=0}z!==null?(Ie=z.x,ut=z.y,Ot=z.z):(Ie=0,ut=0,Ot=0);const yt=le.convert(U.format),Qt=le.convert(U.type);let De;U.isData3DTexture?(Xe.setTexture3D(U,0),De=F.TEXTURE_3D):U.isDataArrayTexture||U.isCompressedArrayTexture?(Xe.setTexture2DArray(U,0),De=F.TEXTURE_2D_ARRAY):(Xe.setTexture2D(U,0),De=F.TEXTURE_2D),xe.activeTexture(F.TEXTURE0),xe.pixelStorei(F.UNPACK_FLIP_Y_WEBGL,U.flipY),xe.pixelStorei(F.UNPACK_PREMULTIPLY_ALPHA_WEBGL,U.premultiplyAlpha),xe.pixelStorei(F.UNPACK_ALIGNMENT,U.unpackAlignment);const sn=xe.getParameter(F.UNPACK_ROW_LENGTH),_t=xe.getParameter(F.UNPACK_IMAGE_HEIGHT),xi=xe.getParameter(F.UNPACK_SKIP_PIXELS),jt=xe.getParameter(F.UNPACK_SKIP_ROWS),Gs=xe.getParameter(F.UNPACK_SKIP_IMAGES);xe.pixelStorei(F.UNPACK_ROW_LENGTH,Et.width),xe.pixelStorei(F.UNPACK_IMAGE_HEIGHT,Et.height),xe.pixelStorei(F.UNPACK_SKIP_PIXELS,Ne),xe.pixelStorei(F.UNPACK_SKIP_ROWS,Ze),xe.pixelStorei(F.UNPACK_SKIP_IMAGES,ht);const ii=S.isDataArrayTexture||S.isData3DTexture,vi=U.isDataArrayTexture||U.isData3DTexture;if(S.isDepthTexture){const pt=ze.get(S),Zt=ze.get(U),yn=ze.get(pt.__renderTarget),Rt=ze.get(Zt.__renderTarget);xe.bindFramebuffer(F.READ_FRAMEBUFFER,yn.__webglFramebuffer),xe.bindFramebuffer(F.DRAW_FRAMEBUFFER,Rt.__webglFramebuffer);for(let Yt=0;Yt<Ae;Yt++)ii&&(F.framebufferTextureLayer(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,ze.get(S).__webglTexture,V,ht+Yt),F.framebufferTextureLayer(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,ze.get(U).__webglTexture,Me,Ot+Yt)),F.blitFramebuffer(Ne,Ze,Ne+Pe,Ze+_e,Ie,ut,Ie+Pe,ut+_e,F.DEPTH_BUFFER_BIT,F.NEAREST);xe.bindFramebuffer(F.READ_FRAMEBUFFER,null),xe.bindFramebuffer(F.DRAW_FRAMEBUFFER,null)}else if(V!==0||S.isRenderTargetTexture||ze.has(S)){const pt=ze.get(S),Zt=ze.get(U);xe.bindFramebuffer(F.READ_FRAMEBUFFER,D),xe.bindFramebuffer(F.DRAW_FRAMEBUFFER,G);for(let yn=0;yn<Ae;yn++)ii?F.framebufferTextureLayer(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,pt.__webglTexture,V,ht+yn):F.framebufferTexture2D(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,pt.__webglTexture,V),vi?F.framebufferTextureLayer(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,Zt.__webglTexture,Me,Ot+yn):F.framebufferTexture2D(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,Zt.__webglTexture,Me),V!==0?F.blitFramebuffer(Ne,Ze,Ne+Pe,Ze+_e,Ie,ut,Ie+Pe,ut+_e,F.COLOR_BUFFER_BIT,F.NEAREST):vi?F.copyTexSubImage3D(De,Me,Ie,ut,Ot+yn,Ne,Ze,Pe,_e):F.copyTexSubImage2D(De,Me,Ie,ut,Ne,Ze,Pe,_e);xe.bindFramebuffer(F.READ_FRAMEBUFFER,null),xe.bindFramebuffer(F.DRAW_FRAMEBUFFER,null)}else vi?S.isDataTexture||S.isData3DTexture?F.texSubImage3D(De,Me,Ie,ut,Ot,Pe,_e,Ae,yt,Qt,Et.data):U.isCompressedArrayTexture?F.compressedTexSubImage3D(De,Me,Ie,ut,Ot,Pe,_e,Ae,yt,Et.data):F.texSubImage3D(De,Me,Ie,ut,Ot,Pe,_e,Ae,yt,Qt,Et):S.isDataTexture?F.texSubImage2D(F.TEXTURE_2D,Me,Ie,ut,Pe,_e,yt,Qt,Et.data):S.isCompressedTexture?F.compressedTexSubImage2D(F.TEXTURE_2D,Me,Ie,ut,Et.width,Et.height,yt,Et.data):F.texSubImage2D(F.TEXTURE_2D,Me,Ie,ut,Pe,_e,yt,Qt,Et);xe.pixelStorei(F.UNPACK_ROW_LENGTH,sn),xe.pixelStorei(F.UNPACK_IMAGE_HEIGHT,_t),xe.pixelStorei(F.UNPACK_SKIP_PIXELS,xi),xe.pixelStorei(F.UNPACK_SKIP_ROWS,jt),xe.pixelStorei(F.UNPACK_SKIP_IMAGES,Gs),Me===0&&U.generateMipmaps===!0&&U.mipmapsAutoUpdate===!0&&F.generateMipmap(De),xe.unbindTexture()},this.initRenderTarget=function(S){ze.get(S).__webglFramebuffer===void 0&&Xe.setupRenderTarget(S)},this.initTexture=function(S){S.isCubeTexture?Xe.setTextureCube(S,0):S.isData3DTexture?Xe.setTexture3D(S,0):S.isDataArrayTexture||S.isCompressedArrayTexture?Xe.setTexture2DArray(S,0):Xe.setTexture2D(S,0),xe.unbindTexture()},this.resetState=function(){q=0,k=0,se=null,xe.reset(),fe.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return An}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const t=this.getContext();t.drawingBufferColorSpace=dt._getDrawingBufferColorSpace(e),t.unpackColorSpace=dt._getUnpackColorSpace()}}function l_(i,e=!1){const t=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},a={},o=i[0].morphTargetsRelative,c=new Ut;c.morphTargetsRelative=o;let l=0;for(let h=0;h<i.length;++h){const f=i[h];let u=0,d=0;if(t!==(f.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(const p in f.attributes){if(!n.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+p+'" attribute exists among all geometries, or in none of them.'),null;r[p]===void 0&&(r[p]=[]),r[p].push(f.attributes[p]),u++}if(u!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(o!==f.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(const p in f.morphAttributes){if(!s.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;if(f.morphAttributes[p].length!==i[0].morphAttributes[p].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have the same number of morph targets for the "'+p+'" morph attribute.'),null;a[p]===void 0&&(a[p]=[]),a[p].push(f.morphAttributes[p]),d++}if(d!==s.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of morph attributes."),null;if(e){let p;if(t)p=f.index.count;else if(f.attributes.position!==void 0)p=f.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;c.addGroup(l,p,h),l+=p}}if(t){let h=0;const f=[];for(let u=0;u<i.length;++u){const d=i[u].index;for(let p=0;p<d.count;++p)f.push(d.getX(p)+h);h+=i[u].attributes.position.count}c.setIndex(f)}for(const h in r){const f=yc(r[h]);if(!f)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;c.setAttribute(h,f)}for(const h in a){const f=a[h][0].length;if(f!==0){c.morphAttributes=c.morphAttributes||{},c.morphAttributes[h]=[];for(let u=0;u<f;++u){const d=[];for(let x=0;x<a[h].length;++x)d.push(a[h][x][u]);const p=yc(d);if(!p)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;c.morphAttributes[h].push(p)}}}return c}function yc(i){let e,t,n,s=-1,r=0;for(let l=0;l<i.length;++l){const h=i[l];if(e===void 0&&(e=h.array.constructor),e!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=h.itemSize),t!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=h.gpuType),s!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*t}const a=new e(r),o=new gn(a,t,n);let c=0;for(let l=0;l<i.length;++l){const h=i[l];if(h.isInterleavedBufferAttribute){const f=c/t;for(let u=0,d=h.count;u<d;u++)for(let p=0;p<t;p++){const x=h.getComponent(u,p);o.setComponent(u+f,p,x)}}else a.set(h.array,c);c+=h.count*t}return s!==void 0&&(o.gpuType=s),o}const it=(i,e,t)=>Math.min(t,Math.max(e,i)),zt=(i,e,t)=>i+(e-i)*t,bc=i=>(i=it(i,0,1),i*i*(3-2*i)),wn=(i,e,t,n)=>zt(i,e,1-Math.exp(-t*n)),At=Math.PI*2,Re=(i=0,e=1)=>i+Math.random()*(e-i),Fs=i=>Math.random()<i;function kn(i){let e=i>>>0;return()=>(e=e*1664525+1013904223>>>0,e/4294967296)}function c_(i,e){let t=(e-i)%At;return t>Math.PI&&(t-=At),t<-Math.PI&&(t+=At),t}function Ei(i,e,t,n){return i+c_(i,e)*(1-Math.exp(-t*n))}function bo(i){return Math.max(0,Math.round(i)).toString().padStart(6,"0")}function Hn(i,e){const t=document.createElement("canvas");return t.width=i,t.height=e,[t,t.getContext("2d")]}function Vn(i,{repeat:e=[1,1],srgb:t=!0}={}){const n=new bd(i);return n.wrapS=n.wrapT=Cr,n.repeat.set(e[0],e[1]),n.anisotropy=4,t&&(n.colorSpace=ln),n.needsUpdate=!0,n}function Zr(i,e,t,n=.06,s=Math.random){const r=i.getImageData(0,0,e,t),a=r.data;for(let o=0;o<a.length;o+=4){const c=(s()-.5)*255*n;a[o]+=c,a[o+1]+=c,a[o+2]+=c}i.putImageData(r,0,0)}function wi(i,e,t,n,s,r=1,a=Math.random){i.save(),i.globalAlpha=r,i.fillStyle=s,i.beginPath();const o=12;for(let c=0;c<=o;c++){const l=c/o*At,h=n*(.62+a()*.55),f=e+Math.cos(l)*h,u=t+Math.sin(l)*h*.75;c===0?i.moveTo(f,u):i.lineTo(f,u)}i.closePath(),i.fill(),i.restore()}function h_(){const i=kn(7712),[e,t]=Hn(1024,1024);t.fillStyle="#232726",t.fillRect(0,0,1024,1024);const n=256;for(let s=0;s<4;s++)for(let r=0;r<4;r++){const a=.8+i()*.35,o=Math.round(38*a),c=Math.round(43*a),l=Math.round(41*a);t.fillStyle=`rgb(${o},${c},${l})`,t.fillRect(r*n,s*n,n,n);for(let h=0;h<40;h++)wi(t,r*n+i()*n,s*n+i()*n,8+i()*45,i()>.5?"rgba(12,16,15,.18)":"rgba(120,124,108,.06)",.7,i);t.strokeStyle="rgba(8,10,10,.25)",t.lineWidth=1+i()*2;for(let h=0;h<3;h++){t.beginPath();const f=r*n+i()*n,u=s*n+i()*n;t.moveTo(f,u),t.lineTo(f+(i()-.5)*80,u+(i()-.5)*30),t.stroke()}}t.strokeStyle="rgba(5,7,7,.9)";for(let s=0;s<=4;s++)t.lineWidth=3,t.beginPath(),t.moveTo(s*n,0),t.lineTo(s*n,1024),t.stroke(),t.beginPath(),t.moveTo(0,s*n),t.lineTo(1024,s*n),t.stroke();t.strokeStyle="rgba(80,82,72,.12)";for(let s=0;s<=8;s++)t.lineWidth=1,t.beginPath(),t.moveTo(s*128,0),t.lineTo(s*128,1024),t.stroke(),t.beginPath(),t.moveTo(0,s*128),t.lineTo(1024,s*128),t.stroke();t.strokeStyle="rgba(4,5,5,.6)";for(let s=0;s<7;s++){let r=i()*1024,a=i()*1024;t.lineWidth=1+i(),t.beginPath(),t.moveTo(r,a);for(let o=0;o<8;o++)r+=(i()-.5)*60,a+=(i()-.5)*60,t.lineTo(r,a);t.stroke()}for(let s=0;s<26;s++)wi(t,i()*1024,i()*1024,20+i()*130,"rgba(6,10,9,.2)",.7,i);for(let s=0;s<8;s++)wi(t,i()*1024,i()*1024,40+i()*100,"rgba(70,64,42,.07)",.6,i);t.globalAlpha=.1;for(let s=0;s<18;s++){const r=i()*1024,a=i()*1024,o=t.createLinearGradient(r,a,r+(i()-.5)*200,a+200);o.addColorStop(0,"rgba(0,0,0,.5)"),o.addColorStop(1,"rgba(0,0,0,0)"),t.fillStyle=o,t.fillRect(r-20,a,40+i()*30,200)}return t.globalAlpha=1,Zr(t,1024,1024,.08,i),Vn(e,{repeat:[2,14]})}function u_(){const i=kn(9931),[e,t]=Hn(1024,512),n=t.createLinearGradient(0,0,0,512);n.addColorStop(0,"#4a4b41"),n.addColorStop(.55,"#3c3f38"),n.addColorStop(1,"#232621"),t.fillStyle=n,t.fillRect(0,0,1024,512),t.globalAlpha=.14;for(let r=0;r<10;r++)t.fillStyle=r%2?"#000":"#fff",t.fillRect(r*102,0,2,512);t.globalAlpha=1;for(let r=0;r<22;r++){const a=i()*1024,o=i()*420,c=20+i()*130,l=15+i()*90;t.save(),t.beginPath();const h=9;for(let f=0;f<h;f++){const u=f/h*At,d=a+Math.cos(u)*c*.5*(.6+i()*.6),p=o+Math.sin(u)*l*.5*(.6+i()*.6);f===0?t.moveTo(d,p):t.lineTo(d,p)}t.closePath(),t.fillStyle=i()>.45?"rgba(26,28,24,.55)":"rgba(92,92,78,.35)",t.fill(),t.restore()}for(let r=0;r<30;r++){const a=i()*1024,o=2+i()*16,c=60+i()*330,l=t.createLinearGradient(0,0,0,c);l.addColorStop(0,"rgba(10,14,11,.4)"),l.addColorStop(1,"rgba(10,14,11,0)"),t.fillStyle=l,t.fillRect(a,0,o,c)}const s=t.createLinearGradient(0,300,0,512);s.addColorStop(0,"rgba(4,6,4,0)"),s.addColorStop(1,"rgba(4,6,4,.85)"),t.fillStyle=s,t.fillRect(0,300,1024,212),t.strokeStyle="rgba(8,9,7,.5)";for(let r=0;r<5;r++){let a=i()*1024,o=i()*300;t.lineWidth=1+i()*1.5,t.beginPath(),t.moveTo(a,o);for(let c=0;c<7;c++)a+=(i()-.5)*50,o+=10+i()*50,t.lineTo(a,o);t.stroke()}t.globalAlpha=.1;for(let r=0;r<40;r++)t.fillStyle=i()>.5?"#000":"#9a937c",t.fillRect(i()*1024,i()*512,3+i()*60,1+i()*4);return t.globalAlpha=1,Zr(t,1024,512,.09,i),Vn(e,{repeat:[6,1]})}function d_(){const i=kn(313),[e,t]=Hn(512,512);t.fillStyle="#242725",t.fillRect(0,0,512,512);for(let n=0;n<4;n++)for(let s=0;s<4;s++){const r=.85+i()*.3;t.fillStyle=`rgb(${Math.round(36*r)},${Math.round(39*r)},${Math.round(36*r)})`,t.fillRect(s*128+2,n*128+2,124,124);for(let a=0;a<90;a++)t.fillStyle=i()>.5?"rgba(0,0,0,.18)":"rgba(120,120,105,.07)",t.fillRect(s*128+4+i()*120,n*128+4+i()*120,1.5,1.5)}t.strokeStyle="rgba(0,0,0,.7)",t.lineWidth=3;for(let n=0;n<=4;n++)t.beginPath(),t.moveTo(n*128,0),t.lineTo(n*128,512),t.stroke(),t.beginPath(),t.moveTo(0,n*128),t.lineTo(512,n*128),t.stroke();for(let n=0;n<9;n++)wi(t,i()*512,i()*512,15+i()*60,"rgba(40,34,18,.25)",.7,i);return Zr(t,512,512,.06,i),Vn(e,{repeat:[2,12]})}function Yh(){const[i,e]=Hn(128,128),t=e.createRadialGradient(64,64,0,64,64,64);return t.addColorStop(0,"rgba(255,255,255,1)"),t.addColorStop(.22,"rgba(255,255,255,.55)"),t.addColorStop(.5,"rgba(255,255,255,.16)"),t.addColorStop(1,"rgba(255,255,255,0)"),e.fillStyle=t,e.fillRect(0,0,128,128),Vn(i)}function f_(){const[i,e]=Hn(128,128),t=e.createRadialGradient(64,64,0,64,64,64);return t.addColorStop(0,"rgba(0,0,0,.85)"),t.addColorStop(.45,"rgba(0,0,0,.45)"),t.addColorStop(1,"rgba(0,0,0,0)"),e.fillStyle=t,e.fillRect(0,0,128,128),Vn(i,{srgb:!1})}function p_(i=1){const e=kn(i),[t,n]=Hn(256,256);for(let s=0;s<22;s++){const r=128+(e()-.5)*130,a=128+(e()-.5)*130;wi(n,r,a,4+e()*26,`rgba(${60+e()*40|0},${2+e()*8|0},${2+e()*5|0},${.5+e()*.5})`,.9,e)}for(let s=0;s<8;s++){const r=60+e()*136,a=90+e()*60;n.strokeStyle=`rgba(62,3,3,${.4+e()*.4})`,n.lineWidth=1+e()*4,n.beginPath(),n.moveTo(r,a),n.lineTo(r+(e()-.5)*8,a+20+e()*60),n.stroke()}return Vn(t)}function m_(i,e="#b7c9b0",t=!1){const n=t?256:512,s=t?512:256,[r,a]=Hn(n,s);a.save(),a.translate(n/2,s/2),a.rotate((Math.random()-.5)*.08),a.textAlign="center",a.textBaseline="middle";const o=t?Math.min(n*.72,s*.8/Math.max(1,i.length)):Math.min(s*.62,n*.82/Math.max(1,i.length));a.font=`900 ${o}px 'WenQuanYi Zen Hei', 'Noto Sans CJK SC', 'Arial Black', sans-serif`,a.fillStyle=e,a.globalAlpha=.55,a.fillText(i,0,0),a.globalAlpha=.18,a.strokeStyle="#000",a.lineWidth=3,a.strokeText(i,2,2),a.restore();const c=kn(i.length*77);a.globalAlpha=.12;for(let l=0;l<300;l++)a.fillStyle=e,a.fillRect(c()*n,c()*s,1+c()*3,1+c()*3);return a.globalAlpha=1,Vn(r)}function g_(i="EXIT",e="#ff3b2f"){const[t,n]=Hn(256,96);return n.fillStyle="#0b0808",n.fillRect(0,0,256,96),n.strokeStyle="rgba(255,59,47,.4)",n.lineWidth=3,n.strokeRect(4,4,248,88),n.font="700 54px 'Barlow Condensed', 'Arial Narrow', sans-serif",n.textAlign="center",n.textBaseline="middle",n.fillStyle=e,n.shadowColor=e,n.shadowBlur=18,n.fillText(i,128,50),n.shadowBlur=0,n.globalAlpha=.18,n.fillStyle="#fff",n.fillRect(0,6,256,2),Vn(t)}function __(){const i=kn(551),[e,t]=Hn(256,384);t.fillStyle="#c8c1a9",t.fillRect(0,0,256,384),t.fillStyle="#2a2c27",t.fillRect(0,0,256,42),t.fillStyle="#a3231d",t.fillRect(18,66,220,3),t.font="700 34px 'Barlow Condensed', 'Arial Narrow', sans-serif",t.fillStyle="#23251f",t.textAlign="center",t.fillText("MISSING",128,118),t.font="600 16px 'Barlow Condensed', 'Arial Narrow', sans-serif",t.fillText("LAST SEEN · 3RD FLOOR",128,146),t.fillStyle="#5c5a4c",t.fillRect(48,170,160,150),t.fillStyle="#8e8a76",t.beginPath(),t.arc(128,222,34,0,At),t.fill(),t.fillRect(94,256,68,62),t.fillStyle="#3a3a31";for(let n=0;n<5;n++)t.fillRect(30,336+n*7,190-i()*60,2);return t.fillStyle="rgba(40,30,15,.25)",wi(t,200,340,40,"rgba(50,35,15,.3)",.8,i),Zr(t,256,384,.06,i),Vn(e)}function Rr(i=3){const e=kn(i),[t,n]=Hn(256,256);for(let s=0;s<12;s++)wi(n,128+(e()-.5)*150,128+(e()-.5)*150,10+e()*40,`rgba(${52+e()*35|0},2,2,${.5+e()*.4})`,.9,e);for(let s=0;s<26;s++){const r=128+(e()-.5)*210,a=128+(e()-.5)*210;n.fillStyle=`rgba(55,3,3,${.35+e()*.5})`,n.beginPath(),n.arc(r,a,1+e()*5,0,At),n.fill()}return Vn(t)}const Ec=new bt,Tc=new ti,wc=new Bn,x_=new I,_r=new Ye;function v_(i,e,{shade:t=1,noise:n=.045,aoY:s=0}={}){const r=i.index?i.toNonIndexed():i;r!==i&&i.dispose();const a=r.attributes.position,o=r.attributes.normal,c=a.count,l=new Float32Array(c*3);_r.set(e);let h=1/0,f=-1/0;if(s>0)for(let u=0;u<c;u++){const d=a.getY(u);d<h&&(h=d),d>f&&(f=d)}for(let u=0;u<c;u++){let d=t;if(o&&(d*=.78+.22*(o.getY(u)*.5+.5)),s>0&&f>h){const E=(a.getY(u)-h)/(f-h);d*=1-s*(1-E)}const p=a.getX(u),x=a.getY(u),m=a.getZ(u),g=Math.sin(p*71.3+x*37.1+m*53.7)*43758.5453,v=(g-Math.floor(g)-.5)*n;l[u*3]=_r.r*(d+v),l[u*3+1]=_r.g*(d+v),l[u*3+2]=_r.b*(d+v)}return r.setAttribute("color",new gn(l,3)),r}function W(i,e,t,n={}){const{pos:s=[0,0,0],rot:r=[0,0,0],scale:a=[1,1,1],shade:o=1,noise:c=.045,aoY:l=0}=n,h=e.clone();return wc.set(r[0],r[1],r[2]),Tc.setFromEuler(wc),Ec.compose(x_.set(s[0],s[1],s[2]),Tc,new I(a[0],a[1],a[2])),h.applyMatrix4(Ec),i.push(v_(h,t,{shade:o,noise:c,aoY:l})),h}function Kt(i,e){const t=l_(i,!1);i.forEach(s=>s.dispose()),t.computeBoundingSphere();const n=new xt(t,e);return n.frustumCulled=!0,n}function Ln(i,e,t=10,n=4){return new ko(i,Math.max(.001,e),n,t)}function Je(i,e=14,t=10){return new Qn(i,e,t)}function we(i,e,t){return new Di(i,e,t,1,1,1)}function fn(i,e,t,n=10){return new on(i,e,t,n,1,!1)}function Ac(i,e=16,t=!0){const n=[],s=[],r=[],a=i.length;for(let l=0;l<a;l++){const h=i[l];for(let f=0;f<=e;f++){const u=f/e*At,d=(h.x||0)+Math.cos(u)*h.rx,p=(h.z||0)+Math.sin(u)*h.rz;n.push(d,h.y,p),s.push(f/e,l/(a-1))}}const o=e+1;for(let l=0;l<a-1;l++)for(let h=0;h<e;h++){const f=l*o+h,u=f+1,d=f+o,p=d+1;r.push(f,d,u,u,d,p)}if(t){const l=i[0],h=i[a-1],f=n.length/3;n.push(l.x||0,l.y,l.z||0),s.push(.5,0);const u=n.length/3;n.push(h.x||0,h.y,h.z||0),s.push(.5,1);for(let d=0;d<e;d++){r.push(f,d+1,d);const p=(a-1)*o;r.push(u,p+d,p+d+1)}}const c=new Ut;return c.setAttribute("position",new ft(n,3)),c.setAttribute("uv",new ft(s,2)),c.setIndex(r),c.computeVertexNormals(),c}function Rc(i,e=.012,t=5){const n=new Mh(i);return new Xo(n,12,e,t,!1)}function xr(i,e,t,n=1){const s=new Fo({map:i,color:e,transparent:!0,opacity:n,blending:Nn,depthWrite:!1,depthTest:!0}),r=new ph(s);return r.scale.setScalar(t),r}const ae=(i,e)=>({t:i,pose:e}),vr={wingchun:{hips:[0,.16,0],spine:[.03,.02,0],chest:[.05,-.14,0],head:[0,.1,0],shoulderL:[-.68,-.1,-.2],elbowL:[-1.68,0,-.12],handL:[-.2,0,.2],shoulderR:[-.34,.12,.32],elbowR:[-2.02,0,.1],handR:[-.15,0,-.15],hipL:[-.17,.02,.11],kneeL:[.24,0,0],footL:[-.09,0,0],hipR:[.13,0,-.13],kneeR:[.3,0,0],footR:[-.17,0,0],hipY:-.03},karate:{hips:[0,.3,0],spine:[.05,0,0],chest:[.06,-.2,0],head:[0,.16,0],shoulderL:[-.6,-.08,-.06],elbowL:[-1.25,0,0],handL:[.12,0,0],shoulderR:[.18,.18,.2],elbowR:[-2.1,0,0],handR:[.05,0,0],hipL:[-.34,.02,.18],kneeL:[.36,0,0],footL:[-.1,0,0],hipR:[.3,0,-.2],kneeR:[.42,0,0],footR:[-.22,0,0],hipY:-.07},thug:{hips:[0,.08,0],spine:[.1,0,0],chest:[.08,.04,0],head:[.06,0,0],shoulderL:[-.32,0,.14],elbowL:[-.72,0,0],handL:[-.1,0,0],shoulderR:[-.28,0,.16],elbowR:[-.82,0,0],handR:[-.05,0,0],hipL:[-.06,.02,.09],kneeL:[.18,0,0],footL:[-.1,0,0],hipR:[.06,0,-.09],kneeR:[.2,0,0],footR:[-.1,0,0],hipY:-.02},blade:{hips:[0,.14,0],spine:[.12,0,0],chest:[.1,.02,0],head:[.04,0,0],shoulderL:[-.36,0,.16],elbowL:[-.9,0,0],handL:[-.1,0,0],shoulderR:[-.12,0,.28],elbowR:[-.42,0,0],handR:[0,0,0],hipL:[-.1,.02,.1],kneeL:[.22,0,0],footL:[-.1,0,0],hipR:[.1,0,-.1],kneeR:[.24,0,0],footR:[-.12,0,0],hipY:-.03},brute:{hips:[0,.06,0],spine:[.13,0,0],chest:[.1,0,0],head:[.05,0,0],shoulderL:[-.24,0,.34],elbowL:[-.55,0,0],handL:[-.1,0,0],shoulderR:[-.22,0,.36],elbowR:[-.6,0,0],handR:[-.1,0,0],hipL:[-.05,.02,.2],kneeL:[.2,0,0],footL:[-.08,0,0],hipR:[.05,0,-.2],kneeR:[.22,0,0],footR:[-.08,0,0],hipY:-.03}},La={shoulderL:[-1,-.15,-.45],elbowL:[-2.15,0,-.2],handL:[-.2,0,.2],shoulderR:[-.95,.15,.45],elbowR:[-2.2,0,.2],handR:[-.2,0,-.2],chest:[.12,0,0],spine:[.06,0,0],head:[.08,0,0],hipY:-.09,hipL:[-.28,0,.16],kneeL:[.42,0,0],hipR:[.24,0,-.16],kneeR:[.44,0,0]},Cc={spine:[.16,0,.2],chest:[.1,.1,.18],head:[0,0,-.1],shoulderL:[-.5,0,-.1],elbowL:[-1.9,0,0],shoulderR:[-.4,0,.2],elbowR:[-2,0,0],hipL:[-.3,0,.12],kneeL:[.55,0,0],hipR:[.25,0,-.1],kneeR:[.5,0,0],hipY:-.14},Lc={shoulderL:[-.5,0,.9],elbowL:[-.4,0,0],shoulderR:[-.3,0,-.9],elbowR:[-.5,0,0],hipL:[-.2,0,.25],kneeL:[.4,0,0],hipR:[.15,0,-.25],kneeR:[.3,0,0],chest:[0,0,.1],head:[.2,0,.2],hipY:-.1},qh={lin:{light1:{duration:.3,hands:"fist",lunge:.35,next:"light2",frames:[ae(0,{}),ae(.055,{shoulderL:[-.36,-.18,-.26],elbowL:[-1.98,0,-.1],chest:[.04,.05,0],hips:[0,-.05,0]}),ae(.105,{shoulderL:[-1.54,.02,-.32],elbowL:[-.14,0,0],handL:[0,0,0],chest:[.07,-.34,.05],hips:[0,-.24,0],hipY:-.05,shoulderR:[-.46,.1,.32],elbowR:[-2.06,0,0],hipL:[-.28,.02,.11],kneeL:[.3,0,0]}),ae(.18,{shoulderL:[-1.4,.02,-.3],elbowL:[-.4,0,0],chest:[.06,-.26,.04],hips:[0,-.18,0],hipY:-.045,shoulderR:[-.46,.1,.32],elbowR:[-2.06,0,0],hipL:[-.24,.02,.11],kneeL:[.28,0,0]}),ae(.3,{})]},light2:{duration:.29,hands:"fist",lunge:.4,next:"light3",frames:[ae(0,{}),ae(.05,{shoulderR:[-.28,.16,.38],elbowR:[-2.2,0,.1],chest:[.04,.12,0],hips:[0,.08,0]}),ae(.1,{shoulderR:[-1.55,-.02,.3],elbowR:[-.12,0,0],handR:[0,0,0],chest:[.08,.35,-.05],hips:[0,.24,0],hipY:-.055,shoulderL:[-.7,-.1,-.24],elbowL:[-1.9,0,-.1],hipR:[.02,0,-.13],kneeR:[.3,0,0]}),ae(.17,{shoulderR:[-1.42,-.02,.28],elbowR:[-.36,0,0],chest:[.07,.27,-.04],hips:[0,.18,0],hipY:-.05,shoulderL:[-.7,-.1,-.24],elbowL:[-1.9,0,-.1],hipR:[.02,0,-.13],kneeR:[.3,0,0]}),ae(.29,{})]},light3:{duration:.34,hands:"palm",lunge:.55,next:null,frames:[ae(0,{}),ae(.06,{shoulderL:[-.3,-.1,-.2],elbowL:[-2.1,0,0],shoulderR:[-.3,.1,.2],elbowR:[-2.1,0,0],chest:[.02,.1,0]}),ae(.13,{shoulderL:[-1.42,-.08,-.12],elbowL:[-.25,0,0],handL:[-.4,0,0],shoulderR:[-1.42,.08,.12],elbowR:[-.25,0,0],handR:[-.4,0,0],chest:[.16,0,0],spine:[.08,0,0],hips:[0,0,0],hipY:-.08,hipL:[-.34,0,.14],kneeL:[.34,0,0],hipR:[.3,0,-.16],kneeR:[.36,0,0]}),ae(.22,{shoulderL:[-1.34,-.08,-.12],elbowL:[-.42,0,0],handL:[-.4,0,0],shoulderR:[-1.34,.08,.12],elbowR:[-.42,0,0],handR:[-.4,0,0],chest:[.14,0,0],spine:[.07,0,0],hipY:-.07,hipL:[-.3,0,.14],kneeL:[.32,0,0],hipR:[.26,0,-.16],kneeR:[.34,0,0]}),ae(.34,{})]},heavy:{duration:.62,hands:"palm",lunge:1.1,frames:[ae(0,{}),ae(.12,{chest:[.02,.32,0],hips:[0,.24,0],shoulderR:[.15,.2,.3],elbowR:[-2.2,0,0],hipY:-.04}),ae(.24,{shoulderR:[-1.6,-.05,.26],elbowR:[-.08,0,0],handR:[-.35,0,0],chest:[.2,-.38,-.06],spine:[.1,0,0],hips:[0,-.3,0],hipY:-.1,shoulderL:[-.5,-.1,-.26],elbowL:[-2,0,0],hipL:[-.5,0,.14],kneeL:[.42,0,0],hipR:[.36,0,-.16],kneeR:[.4,0,0]}),ae(.36,{shoulderR:[-1.48,-.05,.24],elbowR:[-.3,0,0],handR:[-.35,0,0],chest:[.17,-.3,-.05],hips:[0,-.24,0],hipY:-.09,shoulderL:[-.5,-.1,-.26],elbowL:[-2,0,0],hipL:[-.44,0,.14],kneeL:[.4,0,0],hipR:[.3,0,-.16],kneeR:[.38,0,0]}),ae(.62,{})]},sweep:{duration:.58,hands:"fist",lunge:.5,frames:[ae(0,{}),ae(.1,{hips:[0,-.3,0],chest:[.1,.3,0],hipR:[.2,0,-.2],kneeR:[.6,0,0],hipY:-.1}),ae(.22,{hips:[0,-.55,0],chest:[.16,.5,.1],hipR:[-1.15,.2,-.45],kneeR:[.18,0,0],footR:[.2,0,0],hipY:-.18,hipL:[-.3,0,.18],kneeL:[.7,0,0],shoulderL:[-.8,0,-.5],elbowL:[-1.6,0,0],shoulderR:[-.7,0,.5],elbowR:[-1.5,0,0]}),ae(.34,{hips:[0,-.65,0],chest:[.15,.6,.12],hipR:[-1.2,.35,-.55],kneeR:[.12,0,0],hipY:-.2,hipL:[-.34,0,.18],kneeL:[.75,0,0],shoulderL:[-.8,0,-.5],elbowL:[-1.6,0,0],shoulderR:[-.7,0,.5],elbowR:[-1.5,0,0]}),ae(.58,{})]},special:{duration:1.15,hands:"palm",lunge:.6,special:!0,frames:[ae(0,{}),ae(.18,{shoulderL:[-.35,0,-.8],elbowL:[-1.2,0,0],shoulderR:[-.35,0,.8],elbowR:[-1.2,0,0],chest:[.08,0,0],hipY:-.14,hipL:[-.4,0,.24],kneeL:[.55,0,0],hipR:[.36,0,-.24],kneeR:[.55,0,0]}),ae(.38,{shoulderL:[-1.5,-.2,-.18],elbowL:[-.2,0,0],handL:[-.5,0,0],shoulderR:[-1.5,.2,.18],elbowR:[-.2,0,0],handR:[-.5,0,0],chest:[.22,0,0],spine:[.12,0,0],hips:[0,0,0],hipY:-.12,hipL:[-.55,0,.2],kneeL:[.5,0,0],hipR:[.5,0,-.2],kneeR:[.5,0,0]}),ae(.62,{shoulderL:[-1.55,-.2,-.15],elbowL:[-.1,0,0],handL:[-.5,0,0],shoulderR:[-1.55,.2,.15],elbowR:[-.1,0,0],handR:[-.5,0,0],chest:[.24,0,0],spine:[.12,0,0],hipY:-.1,hipL:[-.5,0,.2],kneeL:[.46,0,0],hipR:[.46,0,-.2],kneeR:[.46,0,0]}),ae(1.15,{})]},finisher:{duration:1.05,hands:"palm",lunge:.5,special:!0,frames:[ae(0,{}),ae(.14,{shoulderR:[-1.2,0,.25],elbowR:[-.3,0,0],handR:[0,0,0],chest:[.12,.2,0]}),ae(.36,{shoulderL:[-.5,0,-.3],elbowL:[-2.2,0,0],chest:[.2,.4,0],hips:[0,.2,0],hipY:-.08}),ae(.5,{shoulderL:[-1.55,-.05,-.2],elbowL:[-.05,0,0],handL:[-.6,0,0],chest:[.22,-.35,0],hips:[0,-.3,0],hipY:-.1,shoulderR:[-.8,0,.3],elbowR:[-1.4,0,0]}),ae(.78,{shoulderL:[-1.45,-.05,-.2],elbowL:[-.2,0,0],handL:[-.6,0,0],chest:[.2,-.3,0],hips:[0,-.25,0],hipY:-.09}),ae(1.05,{})]}},kenji:{light1:{duration:.3,hands:"fist",lunge:.4,next:"light2",frames:[ae(0,{}),ae(.055,{shoulderL:[-.4,-.1,-.1],elbowL:[-1.6,0,0],chest:[.04,.05,0],hips:[0,.1,0]}),ae(.11,{shoulderL:[-1.52,.02,-.15],elbowL:[-.12,0,0],handL:[0,0,0],chest:[.08,-.36,0],hips:[0,-.25,0],hipY:-.08,shoulderR:[-.2,.2,.22],elbowR:[-2.2,0,0],hipL:[-.42,0,.18],kneeL:[.42,0,0],hipR:[.36,0,-.2],kneeR:[.45,0,0]}),ae(.19,{shoulderL:[-1.4,.02,-.14],elbowL:[-.38,0,0],chest:[.07,-.28,0],hips:[0,-.2,0],hipY:-.075,shoulderR:[-.2,.2,.22],elbowR:[-2.2,0,0],hipL:[-.38,0,.18],kneeL:[.4,0,0],hipR:[.32,0,-.2],kneeR:[.43,0,0]}),ae(.3,{})]},light2:{duration:.42,hands:"fist",lunge:.75,next:"light3",frames:[ae(0,{}),ae(.08,{shoulderR:[.2,.2,.24],elbowR:[-2.2,0,0],chest:[.02,.4,0],hips:[0,.32,0],hipY:-.1}),ae(.19,{shoulderR:[-1.55,-.02,.16],elbowR:[-.08,0,0],handR:[0,0,0],chest:[.12,-.45,.04],spine:[.07,0,0],hips:[0,-.35,0],hipY:-.14,shoulderL:[-.4,-.1,-.1],elbowL:[-2.1,0,0],hipL:[-.5,0,.18],kneeL:[.5,0,0],hipR:[.44,0,-.24],kneeR:[.5,0,0],footR:[-.35,0,0]}),ae(.3,{shoulderR:[-1.4,-.02,.15],elbowR:[-.35,0,0],chest:[.1,-.36,.03],hips:[0,-.28,0],hipY:-.12,shoulderL:[-.4,-.1,-.1],elbowL:[-2.1,0,0],hipL:[-.46,0,.18],kneeL:[.47,0,0],hipR:[.4,0,-.24],kneeR:[.47,0,0],footR:[-.3,0,0]}),ae(.42,{})]},light3:{duration:.5,hands:"fist",lunge:.5,next:"light4",frames:[ae(0,{}),ae(.08,{hipR:[-.5,0,-.1],kneeR:[1.1,0,0],chest:[.02,.1,0],hipY:-.06}),ae(.18,{hipR:[-1.42,.1,-.08],kneeR:[.12,0,0],footR:[-.3,0,0],chest:[-.08,.18,0],spine:[.02,0,0],hipY:-.04,shoulderL:[-.75,0,-.2],elbowL:[-1.5,0,0],shoulderR:[-.4,0,.3],elbowR:[-1.8,0,0],hipL:[-.24,0,.16],kneeL:[.4,0,0]}),ae(.3,{hipR:[-1.36,.1,-.08],kneeR:[.22,0,0],footR:[-.3,0,0],chest:[-.06,.15,0],hipY:-.04,shoulderL:[-.75,0,-.2],elbowL:[-1.5,0,0],shoulderR:[-.4,0,.3],elbowR:[-1.8,0,0],hipL:[-.24,0,.16],kneeL:[.4,0,0]}),ae(.5,{})]},light4:{duration:.42,hands:"fist",lunge:.45,next:null,frames:[ae(0,{}),ae(.07,{shoulderR:[-.5,0,.7],elbowR:[-1.5,0,0],chest:[.02,.35,0],hips:[0,.25,0]}),ae(.16,{shoulderR:[-1.45,-.3,.1],elbowR:[-.35,0,0],handR:[0,0,0],chest:[.08,-.45,0],hips:[0,-.3,0],hipY:-.1,shoulderL:[-.4,0,-.2],elbowL:[-2,0,0]}),ae(.26,{shoulderR:[-1.3,-.2,.15],elbowR:[-.55,0,0],chest:[.07,-.36,0],hips:[0,-.24,0],hipY:-.08,shoulderL:[-.4,0,-.2],elbowL:[-2,0,0]}),ae(.42,{})]},heavy:{duration:.78,hands:"fist",lunge:.7,frames:[ae(0,{}),ae(.12,{hips:[0,.45,0],chest:[.04,-.4,.12],hipR:[-.7,.2,-.2],kneeR:[1.3,0,0],hipY:-.12,shoulderL:[-.6,0,-.4],elbowL:[-1.5,0,0],shoulderR:[-.5,0,.6],elbowR:[-1.4,0,0],hipL:[-.3,0,.2],kneeL:[.55,0,0]}),ae(.26,{hips:[0,-.55,0],chest:[.02,.55,-.15],hipR:[-1.5,.6,-.55],kneeR:[.1,0,0],footR:[.15,0,0],hipY:-.1,shoulderL:[-.8,0,-.5],elbowL:[-1.2,0,0],shoulderR:[-.7,0,.55],elbowR:[-1.3,0,0],hipL:[-.3,0,.22],kneeL:[.45,0,0]}),ae(.4,{hips:[0,-.7,0],chest:[0,.65,-.2],hipR:[-1.5,.8,-.6],kneeR:[.05,0,0],hipY:-.08,shoulderL:[-.8,0,-.5],elbowL:[-1.2,0,0],shoulderR:[-.7,0,.55],elbowR:[-1.3,0,0],hipL:[-.3,0,.22],kneeL:[.45,0,0]}),ae(.78,{})]},axe:{duration:.8,hands:"fist",lunge:.4,frames:[ae(0,{}),ae(.16,{hipR:[-1.75,.15,-.1],kneeR:[.3,0,0],footR:[-.6,0,0],chest:[-.15,.1,0],hipY:.02,shoulderL:[-.8,0,-.3],elbowL:[-1.4,0,0],shoulderR:[-.5,0,.3],elbowR:[-1.6,0,0],hipL:[-.1,0,.14],kneeL:[.2,0,0]}),ae(.3,{hipR:[-1.9,.15,-.05],kneeR:[.05,0,0],footR:[-.9,0,0],chest:[-.22,.08,0],hipY:.04}),ae(.44,{hipR:[-.5,.1,-.1],kneeR:[.5,0,0],footR:[-.3,0,0],chest:[.3,.1,0],spine:[.15,0,0],hipY:-.16,shoulderL:[-.6,0,-.2],elbowL:[-1.8,0,0],shoulderR:[-.5,0,.2],elbowR:[-1.8,0,0],hipL:[-.45,0,.16],kneeL:[.6,0,0]}),ae(.8,{})]},special:{duration:1.3,hands:"fist",lunge:.9,special:!0,frames:[ae(0,{}),ae(.16,{hips:[0,.7,0],chest:[.05,-.7,.1],hipR:[-.6,.3,-.25],kneeR:[1.2,0,0],hipY:-.15,shoulderL:[-.7,0,-.5],elbowL:[-1.3,0,0],shoulderR:[-.4,0,.7],elbowR:[-1.2,0,0]}),ae(.34,{hips:[0,1.1,0],chest:[.02,-.9,.1],hipR:[-1.55,1,-.6],kneeR:[.12,0,0],footR:[.2,0,0],hipY:-.05,shoulderL:[-.9,0,-.7],elbowL:[-1.2,0,0],shoulderR:[-.7,0,.9],elbowR:[-1.1,0,0],hipL:[-.2,0,.24],kneeL:[.4,0,0]}),ae(.52,{hips:[0,2,0],chest:[.02,-.6,-.1],hipR:[-1.55,2.2,-.7],kneeR:[.1,0,0],hipY:-.04,shoulderL:[-.9,0,-.7],elbowL:[-1.2,0,0],shoulderR:[-.7,0,.9],elbowR:[-1.1,0,0],hipL:[-.2,0,.24],kneeL:[.4,0,0]}),ae(.72,{hips:[0,3.1,0],chest:[.06,.2,.1],hipR:[-1.1,3,-.4],kneeR:[.3,0,0],hipY:-.14,hipL:[-.35,0,.24],kneeL:[.5,0,0]}),ae(1.3,{})]},finisher:{duration:1.05,hands:"fist",lunge:.6,special:!0,frames:[ae(0,{}),ae(.16,{shoulderR:[-1.2,0,.3],elbowR:[-.3,0,0],chest:[.08,.3,0],hips:[0,.25,0]}),ae(.38,{shoulderL:[-1.1,0,-.5],elbowL:[-2.1,0,0],chest:[.16,-.5,.1],hips:[0,-.3,0],hipY:-.1}),ae(.52,{shoulderR:[-1.65,-.1,.25],elbowR:[-.1,0,0],chest:[.22,.4,-.05],hips:[0,.35,0],hipY:-.12,shoulderL:[-.5,0,-.3],elbowL:[-2.2,0,0]}),ae(.8,{shoulderR:[-1.5,-.1,.25],elbowR:[-.3,0,0],chest:[.2,.32,-.04],hips:[0,.28,0],hipY:-.1}),ae(1.05,{})]}},enemy:{swing:{duration:.78,hands:"fist",frames:[ae(0,{}),ae(.18,{shoulderR:[.5,0,.5],elbowR:[-1.2,0,0],chest:[.02,.35,.12],hips:[0,.25,0],hipY:-.02,shoulderL:[-.4,0,.2],elbowL:[-.9,0,0]}),ae(.3,{shoulderR:[.85,0,.6],elbowR:[-1,0,0],chest:[.02,.45,.18],hips:[0,.3,0],hipY:0}),ae(.45,{shoulderR:[-1.4,-.1,.2],elbowR:[-.25,0,0],chest:[.3,-.35,-.08],spine:[.16,0,0],hips:[0,-.3,0],hipY:-.12,shoulderL:[-.3,0,.2],elbowL:[-1.1,0,0],hipL:[-.4,0,.16],kneeL:[.45,0,0]}),ae(.58,{shoulderR:[-1.3,-.1,.2],elbowR:[-.4,0,0],chest:[.26,-.28,-.06],spine:[.14,0,0],hips:[0,-.24,0],hipY:-.1,shoulderL:[-.3,0,.2],elbowL:[-1.1,0,0],hipL:[-.36,0,.16],kneeL:[.42,0,0]}),ae(.78,{})]},punch:{duration:.6,hands:"fist",frames:[ae(0,{}),ae(.14,{shoulderR:[.1,.2,.5],elbowR:[-1.8,0,0],chest:[.02,.35,0],hips:[0,.25,0]}),ae(.28,{shoulderR:[-1.5,-.05,.3],elbowR:[-.15,0,0],chest:[.16,-.4,.05],spine:[.08,0,0],hips:[0,-.35,0],hipY:-.1,shoulderL:[-.4,0,.2],elbowL:[-1.1,0,0],hipL:[-.4,0,.16],kneeL:[.4,0,0]}),ae(.4,{shoulderR:[-1.35,-.05,.28],elbowR:[-.4,0,0],chest:[.13,-.3,.04],hips:[0,-.28,0],hipY:-.08,shoulderL:[-.4,0,.2],elbowL:[-1.1,0,0],hipL:[-.36,0,.16],kneeL:[.38,0,0]}),ae(.6,{})]},smash:{duration:.95,hands:"fist",frames:[ae(0,{}),ae(.25,{shoulderL:[.9,0,.5],elbowL:[-.8,0,0],shoulderR:[.9,0,-.5],elbowR:[-.8,0,0],chest:[-.15,0,0],spine:[-.1,0,0],hipY:.02}),ae(.4,{shoulderL:[1.1,0,.55],elbowL:[-.6,0,0],shoulderR:[1.1,0,-.55],elbowR:[-.6,0,0],chest:[-.2,0,0],spine:[-.12,0,0],hipY:.04}),ae(.58,{shoulderL:[-1.35,0,.1],elbowL:[-.15,0,0],shoulderR:[-1.35,0,-.1],elbowR:[-.15,0,0],chest:[.42,0,0],spine:[.2,0,0],hipY:-.2,hipL:[-.5,0,.2],kneeL:[.55,0,0],hipR:[.4,0,-.2],kneeR:[.55,0,0]}),ae(.7,{shoulderL:[-1.3,0,.1],elbowL:[-.3,0,0],shoulderR:[-1.3,0,-.1],elbowR:[-.3,0,0],chest:[.38,0,0],spine:[.18,0,0],hipY:-.18,hipL:[-.46,0,.2],kneeL:[.52,0,0],hipR:[.36,0,-.2],kneeR:[.52,0,0]}),ae(.95,{})]}}},Zo={lin:{light1:{damage:7,range:1.55,arc:1.1,knock:.55,hitAt:.11,hitWindow:.1,stun:.22,fx:"jab"},light2:{damage:8,range:1.55,arc:1.1,knock:.6,hitAt:.1,hitWindow:.1,stun:.22,fx:"jab"},light3:{damage:13,range:1.75,arc:1.3,knock:2,hitAt:.13,hitWindow:.12,stun:.42,fx:"palm"},heavy:{damage:24,range:2.15,arc:1.15,knock:3.6,hitAt:.24,hitWindow:.16,stun:.6,fx:"heavy",slowmo:.09},sweep:{damage:15,range:1.9,arc:2.2,knock:1.2,hitAt:.24,hitWindow:.16,stun:.7,fx:"sweep",knockdown:!0},special:{damage:42,range:3.6,arc:3.2,knock:6.5,hitAt:.42,hitWindow:.28,stun:1.2,fx:"special",special:!0},finisher:{damage:999,range:2,arc:2.6,hitAt:.5,hitWindow:.1,stun:2,fx:"execute",finisher:!0}},kenji:{light1:{damage:8,range:1.65,arc:1.1,knock:.6,hitAt:.11,hitWindow:.1,stun:.22,fx:"jab"},light2:{damage:15,range:1.75,arc:1.2,knock:1.6,hitAt:.19,hitWindow:.12,stun:.4,fx:"punch"},light3:{damage:13,range:2,arc:1,knock:1.5,hitAt:.18,hitWindow:.13,stun:.4,fx:"kick"},light4:{damage:16,range:1.8,arc:1.6,knock:1.8,hitAt:.16,hitWindow:.12,stun:.45,fx:"punch"},heavy:{damage:27,range:2.35,arc:1.9,knock:4.2,hitAt:.26,hitWindow:.18,stun:.7,fx:"heavy",slowmo:.12},axe:{damage:22,range:1.9,arc:1,knock:2.6,hitAt:.44,hitWindow:.12,stun:.65,fx:"slam",knockdown:!0},special:{damage:52,range:3.8,arc:3.4,knock:7,hitAt:.4,hitWindow:.3,stun:1.4,fx:"special",special:!0},finisher:{damage:999,range:2,arc:2.6,hitAt:.52,hitWindow:.1,stun:2,fx:"execute",finisher:!0}},enemy:{swing:{damage:15,range:2.2,arc:1,knock:1.4,hitAt:.45,hitWindow:.12,stun:.5},punch:{damage:10,range:1.7,arc:1,knock:.9,hitAt:.28,hitWindow:.12,stun:.4},smash:{damage:20,range:1.9,arc:1.2,knock:2.4,hitAt:.58,hitWindow:.14,stun:.7}}},Jn=["hips","spine","chest","head","shoulderL","shoulderR","elbowL","elbowR","handL","handR","hipL","hipR","kneeL","kneeR","footL","footR"],M_={lin:{skin:"#c98e66",skin2:"#b97a55",hair:"#171210",top:"#d9d2c0",top2:"#b9b2a0",pants:"#222629",accent:"#2d9b98",shoe:"#161819",sole:"#8e8b80",wrap:"#cec6b2",eye:"#181310",stance:"wingchun",height:.985,female:!0,build:"slim",outfit:"tank",hairStyle:"bun",handsOpen:!0},kenji:{skin:"#b67c55",skin2:"#a36a47",hair:"#131110",top:"#26282b",top2:"#1a1c1e",pants:"#1c1e21",accent:"#a3241d",shoe:"#141516",sole:"#5e5b52",wrap:"#d3cbb6",eye:"#17120f",stance:"karate",height:1.045,female:!1,build:"athletic",outfit:"gi",hairStyle:"short",handsOpen:!0}},Pc=["#2b312b","#3a2d29","#252a30","#41382b","#1f2524","#4a3b31","#31363a","#2f2a24"],Ic=["#1d2022","#242322","#1a1d20","#2a2b28","#202226"],Dc=["#c68b63","#a96f4c","#8a5a3c","#d29b74","#7c4e34","#b9825b","#9c6242"],Nc=["#141516","#1b1c1c","#222222","#2b2a26"];function S_(i,e=1){const t=kn(e*1049+7);if(i==="lin"||i==="kenji")return{...M_[i]};const n=Dc[Math.floor(t()*Dc.length)],s=Pc[Math.floor(t()*Pc.length)],r=Ic[Math.floor(t()*Ic.length)],a=Nc[Math.floor(t()*Nc.length)];return i==="blade"?{skin:n,skin2:Ms(n,.85),hair:"#121110",top:"#1b1c1e",top2:"#101112",pants:"#191b1d",accent:"#7b1b16",shoe:"#101112",sole:"#3a3833",wrap:"#26272a",eye:"#12100e",stance:"blade",height:1,female:!1,build:t()>.75?"athletic":"slim",outfit:"hoodie",hairStyle:"hood",mask:!0,handsOpen:!1,hasWeapon:!0,bandana:!1}:i==="brute"?{skin:n,skin2:Ms(n,.82),hair:"#14110f",top:"#2e2a24",top2:"#23201c",pants:"#1b1c1e",accent:"#8f1c15",shoe:"#121313",sole:"#4a463e",wrap:"#a89c82",eye:"#14100d",stance:"brute",height:1.11,female:!1,build:"heavy",outfit:"tank",hairStyle:t()>.5?"buzz":"bald",mask:!1,handsOpen:!1,hasWeapon:!1,bandana:!1,beard:!0,tattoos:!0}:{skin:n,skin2:Ms(n,.85),hair:"#151210",top:s,top2:Ms(s,.8),pants:r,accent:"#7c211b",shoe:a,sole:"#57544b",wrap:t()>.6?"#b3a88e":Ms(r,1.3),eye:"#14100d",stance:"thug",height:.97+t()*.08,female:!1,build:t()>.55?"athletic":"slim",outfit:t()>.35?"tee":"tank",hairStyle:t()>.7?"buzz":"short",mask:!1,handsOpen:!1,hasWeapon:!1,bandana:t()>.55,tattoos:t()>.7}}function Ms(i,e){const t=new Ye(i);return t.multiplyScalar(e),"#"+t.getHexString()}function y_(){const i=new Gt,e=new It({color:10133664,roughness:.3,metalness:.9,envMapIntensity:1.2}),t=new It({color:1512466,roughness:.85,metalness:.05}),n=new wh;n.moveTo(-.018,-.06),n.lineTo(.03,-.06),n.quadraticCurveTo(.055,-.3,.062,-.46),n.quadraticCurveTo(.06,-.55,.012,-.59),n.quadraticCurveTo(-.02,-.52,-.018,-.36),n.quadraticCurveTo(-.022,-.18,-.018,-.06);const s=new Vo(n,{depth:.012,bevelEnabled:!0,bevelSize:.002,bevelThickness:.002,bevelSegments:1,steps:1});s.translate(0,0,-.006);const r=new xt(s,e),a=new xt(new on(.017,.019,.14,8),t);a.position.y=.01;const o=new xt(new Qn(.024,8,6),e);o.position.y=.085;const c=new xt(new Di(.075,.014,.03),e);return c.position.y=-.058,i.add(r,a,o,c),i.userData.metalMat=e,i.userData.handleMat=t,i}const As=class As{constructor(e,t={}){this.kind=e,this.preset=t.preset||S_(e,t.seed||1),this.p=this.preset,this.scale=t.scale??this.p.height,this.female=!!this.p.female,this.build=this.p.build||"athletic",this.group=new Gt,this.group.scale.setScalar(this.scale),this.body=new Gt,this.group.add(this.body),this.bodyMat=new It({vertexColors:!0,roughness:.68,metalness:.03,envMapIntensity:.55}),this.bodyMat.emissive=new Ye(0),this.flashAmt=0,this.flashColor=new Ye(16777215),this.joints={},this.baseHipY=.93,this.walkPhase=Math.random()*At,this.stanceName=this.p.stance||"thug",this.stance=vr[this.stanceName],this.action=null,this.blockWeight=0,this.hitLeanX=0,this.hitLeanZ=0,this.hitLeanV=0,this.dead=!1,this.deathT=0,this.deathSide=1,this.currentQ={};for(const n of Jn)this.currentQ[n]=new ti;this.targetE=new Bn,this.targetQ=new ti,this._pose={},this._clipPose={},this._tmpColor=new Ye,this._tmpV=new I,this.chestRef=null,this.headRef=null,this._build(),this.setOpenHands(!!this.p.handsOpen),this.applyPoseImmediate()}_build(){const e=this.p,t=this.build,n=this.female,s=(n?.185:t==="heavy"?.225:.198)*(t==="slim"?.96:1),r=(n?.93:1)*(t==="heavy"?1.12:t==="slim"?.96:1),a=t==="heavy"?1.18:n?.92:1,o=(n?1.03:1)*(t==="heavy"?1.08:1),c=new Gt;c.position.y=this.baseHipY,this.body.add(c),this.joints.hips=c;const l=new Gt;l.position.y=.06,c.add(l),this.joints.spine=l;const h=new Gt;h.position.y=.22,l.add(h),this.joints.chest=h,this.chestRef=h;const f=new Gt;f.position.y=.34,h.add(f),this.joints.head=f,this.headRef=f;const u=[],d=(e.outfit==="gi",e.top),p=[{y:-.315,rx:.143*r,rz:.098},{y:-.24,rx:.148*r,rz:.101},{y:-.1,rx:.158*r,rz:.108},{y:.04,rx:.178*r,rz:.118},{y:.16,rx:.198*r,rz:.124},{y:.235,rx:.196*r,rz:.118},{y:.285,rx:.13*r,rz:.09},{y:.315,rx:.062,rz:.062}];W(u,Ac(p,16,!0),d,{shade:.98,noise:.035,aoY:.18}),W(u,fn(.055,.048,.1,10),e.skin,{pos:[0,.34,0],shade:.95,noise:.02}),W(u,Je(.058,10,8),e.skin,{pos:[0,.3,0],scale:[1,.7,1],shade:.95}),e.outfit==="tank"?(W(u,Je(.075,10,8),e.skin,{pos:[0,.235,.108],scale:[1.25,.7,.22],shade:1,noise:.01}),W(u,we(.035,.11,.02),e.top,{pos:[-.085,.255,.108],rot:[0,0,-.16],shade:1}),W(u,we(.035,.11,.02),e.top,{pos:[.085,.255,.108],rot:[0,0,.16],shade:1}),W(u,we(.04,.03,.18),e.top2,{pos:[-.14,.265,0],rot:[0,0,-.25],shade:.9}),W(u,we(.04,.03,.18),e.top2,{pos:[.14,.265,0],rot:[0,0,.25],shade:.9})):e.outfit==="gi"?(W(u,Je(.07,10,8),e.skin,{pos:[0,.17,.113],scale:[1.15,1.55,.2],shade:1.02,noise:.012}),W(u,we(.072,.44,.022),e.top2,{pos:[-.085,.095,.115],rot:[.04,0,-.18],shade:.92}),W(u,we(.072,.44,.022),e.top2,{pos:[.085,.095,.115],rot:[.04,0,.18],shade:.92}),W(u,new on(1,1,.06,16,1,!0),e.accent,{pos:[0,-.265,0],scale:[.15*r,1,.105],shade:.95}),W(u,we(.06,.05,.03),e.accent,{pos:[0,-.265,.11],shade:.9}),W(u,we(.035,.18,.012),e.accent,{pos:[-.05,-.36,.105],rot:[.1,0,.1],shade:.85}),W(u,we(.03,.14,.012),e.accent,{pos:[-.075,-.33,.105],rot:[.08,0,.24],shade:.8})):W(u,new on(1,1,.035,14,1,!0),e.top2,{pos:[0,.295,0],scale:[.09,1,.075],shade:.9}),e.outfit==="hoodie"&&(W(u,Je(.135,12,8),e.top2,{pos:[0,.265,-.075],scale:[1.05,.5,.8],shade:.9}),W(u,we(.3,.03,.02),e.top2,{pos:[0,.24,.11],shade:.8})),e.tattoos&&W(u,Je(.055,8,6),"#3b2a22",{pos:[-.1,.16,.115],scale:[1.4,1,.15],shade:.9});const x=Kt(u,this.bodyMat);h.add(x),this.torsoMesh=x;const m=[];W(m,Ac([{y:-.14,rx:.148*o,rz:.102},{y:-.08,rx:.162*o,rz:.112},{y:0,rx:.165*o,rz:.114},{y:.1,rx:.152*o,rz:.105},{y:.14,rx:.135*o,rz:.098}],14,!0),e.pants,{shade:.95,aoY:.1}),e.outfit!=="gi"?W(m,new on(1,1,.05,16,1,!0),e.accent,{pos:[0,.07,0],scale:[.163*o,1,.115],shade:.95}):W(m,new on(1,1,.05,16,1,!0),e.top,{pos:[0,.07,0],scale:[.163*o,1,.115],shade:.9});const g=Kt(m,this.bodyMat);c.add(g);const v=[];W(v,Je(.102,16,12),e.skin,{pos:[0,.075,0],scale:[.95,1.06,.99],shade:1,noise:.015,aoY:.12}),W(v,Je(.078,14,10),e.skin,{pos:[0,.028,.035],scale:[1,.98,.9],shade:1,noise:.012}),W(v,Je(.058,12,9),e.skin,{pos:[0,-.012,.038],scale:[1.05,.78,.92],shade:.96,noise:.01}),W(v,Je(.026,10,8),e.skin,{pos:[0,-.045,.078],scale:[1.35,.8,1],shade:.98}),W(v,Je(.03,8,6),e.skin,{pos:[-.052,.005,.072],scale:[.9,1,.7],shade:1}),W(v,Je(.03,8,6),e.skin,{pos:[.052,.005,.072],scale:[.9,1,.7],shade:1}),W(v,we(.105,.017,.03),e.skin2,{pos:[0,.093,.089],rot:[.12,0,0],shade:.92}),W(v,we(.021,.052,.032),e.skin2,{pos:[0,.058,.098],rot:[.2,0,0],shade:.98}),W(v,Je(.017,8,6),e.skin,{pos:[0,.034,.111],scale:[1.15,.85,1],shade:1.02}),W(v,Je(.021,8,6),"#5b3a2c",{pos:[-.039,.074,.092],scale:[1.15,.72,.5],shade:.9}),W(v,Je(.021,8,6),"#5b3a2c",{pos:[.039,.074,.092],scale:[1.15,.72,.5],shade:.9}),W(v,Je(.0135,8,6),"#d8d0c1",{pos:[-.039,.073,.101],scale:[1,.72,.45],shade:.95}),W(v,Je(.0135,8,6),"#d8d0c1",{pos:[.039,.073,.101],scale:[1,.72,.45],shade:.95}),W(v,Je(.0068,8,6),e.eye,{pos:[-.039,.072,.112],scale:[1,1,.6],shade:1}),W(v,Je(.0068,8,6),e.eye,{pos:[.039,.072,.112],scale:[1,1,.6],shade:1}),W(v,we(.038,.007,.012),e.hair,{pos:[-.039,.089,.106],rot:[0,0,-.12],shade:1}),W(v,we(.038,.007,.012),e.hair,{pos:[.039,.089,.106],rot:[0,0,.12],shade:1}),W(v,we(.043,.006,.008),"#5b2c27",{pos:[0,.001,.105],shade:1}),W(v,Je(.017,8,6),e.skin2,{pos:[0,-.012,.104],scale:[1.4,.45,.4],shade:.95}),W(v,Je(.014,8,6),e.skin,{pos:[-.098,.062,.006],scale:[.55,1.5,1],shade:.95}),W(v,Je(.014,8,6),e.skin,{pos:[.098,.062,.006],scale:[.55,1.5,1],shade:.95}),e.beard&&(W(v,Je(.062,10,8),e.hair,{pos:[0,-.035,.055],scale:[1,.7,.85],shade:.8}),W(v,we(.09,.012,.02),e.hair,{pos:[0,-.018,.103],shade:.8}));const E=e.hair;e.hairStyle==="bun"?(W(v,new Qn(.108,14,8,0,At,0,Math.PI*.47),E,{pos:[0,.088,-.006],scale:[1,1.08,1.03],shade:1}),W(v,Je(.093,12,9),E,{pos:[0,.052,-.048],scale:[.96,.95,.82],shade:.95}),W(v,Je(.047,10,8),E,{pos:[0,.09,-.118],scale:[1,1.1,1],shade:.95}),W(v,Ln(.023,.1,8,3),E,{pos:[.01,-.02,-.128],rot:[.22,0,-.12],shade:.9}),W(v,we(.024,.012,.02),e.accent,{pos:[0,.055,-.128],shade:.9}),W(v,we(.07,.026,.018),E,{pos:[-.02,.108,.09],rot:[.1,0,-.16],shade:.95}),W(v,we(.05,.018,.016),E,{pos:[.05,.11,.075],rot:[.1,0,.22],shade:.9})):e.hairStyle==="hood"?(W(v,new Qn(.122,14,9,0,At,0,Math.PI*.56),e.top2,{pos:[0,.09,-.018],scale:[1.05,1.12,1.08],shade:.9}),W(v,Je(.105,12,9),e.top2,{pos:[0,.045,-.07],scale:[1.02,.95,.8],shade:.82}),W(v,Je(.073,10,8),"#121315",{pos:[0,-.012,.06],scale:[1.02,.7,.62],shade:.9}),W(v,we(.12,.022,.02),"#121315",{pos:[0,.032,.1],shade:.8})):e.hairStyle==="buzz"?(W(v,new Qn(.105,14,8,0,At,0,Math.PI*.42),E,{pos:[0,.083,-.004],scale:[.99,1.02,1],shade:.95}),W(v,Je(.09,12,8),E,{pos:[0,.05,-.04],scale:[.9,.8,.65],shade:.9})):e.hairStyle!=="bald"&&(W(v,new Qn(.108,14,8,0,At,0,Math.PI*.49),E,{pos:[0,.085,-.005],scale:[1.01,1.05,1.02],shade:1}),W(v,Je(.092,12,9),E,{pos:[0,.05,-.045],scale:[.94,.92,.75],shade:.92}),W(v,we(.075,.02,.02),E,{pos:[-.025,.105,.09],rot:[.12,0,-.1],shade:.95}),W(v,we(.035,.026,.016),E,{pos:[.045,.102,.088],rot:[.1,0,.2],shade:.9}),W(v,we(.018,.035,.012),E,{pos:[-.089,.06,.055],rot:[0,0,.1],shade:.85}),W(v,we(.018,.035,.012),E,{pos:[.089,.06,.055],rot:[0,0,-.1],shade:.85})),e.bandana&&W(v,new Wo(.101,.013,4,18),e.accent,{pos:[0,.095,-.005],rot:[Math.PI/2,0,0],scale:[1,1,.8],shade:.9});const y=Kt(v,this.bodyMat);f.add(y),this.headMesh=y;for(const _ of[-1,1]){const b=_===-1?"L":"R",O=_*s,C=new Gt;C.position.set(O,.16,0),h.add(C),this.joints["shoulder"+b]=C;const N=[];if(W(N,Je(.066*a,10,8),e.outfit==="hoodie"||e.outfit==="tee"?e.top:e.skin,{pos:[0,0,0],scale:[1.05,1,1],shade:.98,aoY:.08}),e.outfit==="hoodie"||e.outfit==="tee"||e.outfit==="gi"){const ce=e.outfit==="hoodie"?.15:.09;W(N,Ln(.049*a,ce,9,3),e.top,{pos:[0,-.075,0],shade:.97,aoY:.06}),W(N,Ln(.043*a,.09,9,3),e.skin,{pos:[0,-.205,0],shade:.98})}else W(N,Ln(.048*a,.19,9,3),e.skin,{pos:[0,-.115,0],shade:.98,aoY:.06});W(N,Je(.044*a,9,7),e.skin,{pos:[0,-.225,0],shade:.96}),W(N,Je(.041*a,9,7),e.skin,{pos:[0,-.29,0],shade:.94}),e.tattoos&&W(N,new on(1,1,.035,10,1,!0),"#2e241f",{pos:[0,-.16,0],scale:[.046*a,1,.046*a],shade:.9});const B=Kt(N,this.bodyMat);C.add(B);const X=new Gt;X.position.y=-.29,C.add(X),this.joints["elbow"+b]=X;const D=[];if(W(D,Ln(.039*a,.15,9,3),e.skin,{pos:[0,-.1,0],shade:.98,aoY:.05}),W(D,Je(.041*a,9,7),e.skin,{pos:[0,-.05,.005],scale:[1.05,1.2,1],shade:.99}),W(D,Je(.028*a,8,6),e.skin,{pos:[0,-.235,0],shade:.96}),e.outfit==="tank"||e.outfit==="gi")for(let ce=0;ce<3;ce++)W(D,new on(1,1,.026,10,1,!0),e.wrap,{pos:[0,-.12-ce*.035,0],scale:[.041*a,1,.041*a],shade:.98});else e.outfit==="hoodie"&&W(D,new on(1,1,.1,10,1,!0),e.wrap,{pos:[0,-.19,0],scale:[.042*a,1,.042*a],shade:.9});e.tattoos&&W(D,new on(1,1,.02,10,1,!0),"#2e241f",{pos:[0,-.08,0],scale:[.042*a,1,.042*a],shade:.9});const G=Kt(D,this.bodyMat);X.add(G);const q=new Gt;q.position.y=-.255,X.add(q),this.joints["hand"+b]=q;const k=e.outfit==="hoodie"?"#1b1c1e":e.skin,se=[];W(se,Je(.036,9,7),k,{pos:[0,-.038,.005],scale:[1,1.1,.95],shade:1}),W(se,we(.068,.055,.07),k,{pos:[0,-.058,.005],shade:.96});for(let ce=0;ce<4;ce++)W(se,Je(.0145,7,5),e.skin2,{pos:[-.025+ce*.0167,-.083,.025],scale:[1,1,1],shade:.92});W(se,Ln(.015,.03,7,2),k,{pos:[-.033,-.05,.018],rot:[.2,0,.6],shade:.96});const Z=Kt(se,this.bodyMat);q.add(Z);const ee=[];W(ee,we(.066,.078,.024),k,{pos:[0,-.045,.008],shade:.98}),W(ee,Je(.033,8,6),k,{pos:[0,-.015,.006],scale:[1,.8,.8],shade:1});for(let ce=0;ce<4;ce++)W(ee,Ln(.0105,.052,6,2),e.skin2,{pos:[-.024+ce*.016,-.112,.006],rot:[.1,0,(ce-1.5)*.06],shade:.96});W(ee,Ln(.0125,.042,6,2),e.skin2,{pos:[-.038,-.062,.012],rot:[.15,0,.9],shade:.94});const ie=Kt(ee,this.bodyMat);if(q.add(ie),b==="L"?(this.fistL=Z,this.palmL=ie):(this.fistR=Z,this.palmR=ie),_===1&&e.hasWeapon){const ce=y_();ce.position.set(0,-.045,.02),ce.rotation.z=.1,q.add(ce),this.weapon=ce,this.weaponMat=ce.userData.metalMat}}for(const _ of[-1,1]){const b=_===-1?"L":"R",O=new Gt;O.position.set(_*.102,-.035,0),c.add(O),this.joints["hip"+b]=O;const C=[];W(C,Je(.083*a*(n?1.02:1),10,8),e.pants,{pos:[0,-.01,0],shade:.96}),W(C,Ln(.071*a,.27,10,3),e.pants,{pos:[0,-.22,0],shade:.98,aoY:.06}),W(C,Je(.059*a,9,7),e.pants,{pos:[0,-.425,0],shade:.94}),e.outfit==="gi"&&W(C,we(.13,.11,.012),e.top,{pos:[0,-.36,.062],shade:.9});const N=Kt(C,this.bodyMat);O.add(N);const B=new Gt;B.position.y=-.43,O.add(B),this.joints["knee"+b]=B;const X=[];if(W(X,Ln(.055*a,.24,9,3),e.pants,{pos:[0,-.185,0],shade:.98,aoY:.05}),W(X,Je(.047*a,9,7),e.pants,{pos:[0,-.11,-.012],scale:[1,1.3,1],shade:.99}),W(X,Je(.034,8,6),e.skin,{pos:[0,-.385,0],shade:.94}),e.outfit==="blade"||e.outfit,e.bandana||e.outfit==="hoodie")for(let se=0;se<2;se++)W(X,new on(1,1,.024,10,1,!0),e.wrap,{pos:[0,-.15-se*.05,0],scale:[.057*a,1,.057*a],shade:.9});const D=Kt(X,this.bodyMat);B.add(D);const G=new Gt;G.position.y=-.405,B.add(G),this.joints["foot"+b]=G;const q=[];W(q,we(.096,.048,.235),e.shoe,{pos:[0,-.022,.055],shade:.95,aoY:.12}),W(q,Je(.048,10,7),e.shoe,{pos:[0,-.018,.15],scale:[1,.72,1.05],shade:1}),W(q,we(.1,.016,.245),e.sole,{pos:[0,-.048,.055],shade:.9}),W(q,we(.06,.012,.07),e.sole,{pos:[0,.008,.04],shade:1});const k=Kt(q,this.bodyMat);G.add(k)}const R=new pi({map:As.shadowTex,transparent:!0,opacity:.62,depthWrite:!1,color:0,blending:Ti}),w=new xt(new Jt(.85,.95),R);w.rotation.x=-Math.PI/2,w.position.y=.015,w.renderOrder=2,this.group.add(w),this.shadow=w,this.height=1.72*this.scale,this._setStancePose()}static init(e){As.shadowTex=e}_setStancePose(){this.stance=vr[this.stanceName]||vr.thug;for(const e of Jn)this._pose[e]||(this._pose[e]=[0,0,0]),this._pose[e]=[...this.stance[e]];this._pose.hipY=this.stance.hipY}setStance(e){vr[e]&&(this.stanceName=e,this._setStancePose())}setOpenHands(e){this.fistL&&(this.fistL.visible=!e,this.palmL.visible=e,this.fistR.visible=!e,this.palmR.visible=e),this.handsOpen=e}setWeaponVisible(e){this.weapon&&(this.weapon.visible=e)}play(e,{speed:t=1,onDone:n=null}={}){e&&(this.action={clip:e,t:0,speed:t,onDone:n,hands:e.hands},e.hands==="palm"?this.setOpenHands(!0):e.hands==="fist"&&this.setOpenHands(!1))}stopAction(){this.action=null,this.p.handsOpen?this.setOpenHands(!0):this.setOpenHands(!1)}get actionTime(){return this.action?this.action.t:0}get actionDuration(){return this.action?this.action.clip.duration:0}_sampleClip(e,t){const n=e.frames;let s=n[0],r=n[n.length-1];for(let c=0;c<n.length-1;c++)if(t>=n[c].t&&t<=n[c+1].t){s=n[c],r=n[c+1];break}const a=Math.max(1e-4,r.t-s.t),o=bc(it((t-s.t)/a,0,1));for(const c of Jn){const l=s.pose[c]||this.stance[c],h=r.pose[c]||this.stance[c],f=this._clipPose[c]||(this._clipPose[c]=[0,0,0]);f[0]=zt(l[0],h[0],o),f[1]=zt(l[1],h[1],o),f[2]=zt(l[2],h[2],o)}return this._clipPose.hipY=zt(s.pose.hipY??this.stance.hipY,r.pose.hipY??this.stance.hipY,o),this._clipPose}_applyPoseImmediate(){for(const e of Jn){const t=this._pose[e];this.targetE.set(t[0],t[1],t[2]),this.targetQ.setFromEuler(this.targetE),this.currentQ[e].copy(this.targetQ),this.joints[e].quaternion.copy(this.targetQ)}this.joints.hips.position.y=this.baseHipY+(this._pose.hipY||0)}hitReaction(e=0,t=0,n=1){this.hitLeanX=it(this.hitLeanX+e*n,-.5,.5),this.hitLeanZ=it(this.hitLeanZ+t*n,-.4,.4),this.hitLeanV=Math.max(this.hitLeanV,n)}flash(e=16777215,t=1){this.flashColor.set(e),this.flashAmt=Math.max(this.flashAmt,t)}setDead(e=1){this.dead=!0,this.deathT=0,this.deathSide=e,this.action=null,this.setWeaponVisible(!1)}update(e,t={}){const n=t.time||0,s=t.speed||0,r=s>.05,a=!!t.blocking,o=this.stance;for(const d of Jn){const p=o[d],x=this._pose[d];x[0]=p[0],x[1]=p[1],x[2]=p[2]}let c=o.hipY;const l=Math.sin(n*1.7+this.walkPhase)*.012;if(this._pose.chest[0]+=l,this._pose.head[1]+=Math.sin(n*.7+this.walkPhase)*.03,this._pose.shoulderL[2]+=Math.sin(n*1.1)*.012,this._pose.shoulderR[2]-=Math.sin(n*1.1)*.012,r){const d=it(s/2.6,0,1);this.walkPhase+=e*(4.2+s*1.2);const p=Math.sin(this.walkPhase);Math.cos(this.walkPhase),this._pose.hipL[0]+=p*.52*d,this._pose.hipR[0]+=-p*.52*d,this._pose.kneeL[0]+=(.18+Math.max(0,p)*.52)*d,this._pose.kneeR[0]+=(.18+Math.max(0,-p)*.52)*d,this._pose.footL[0]+=-p*.2*d,this._pose.footR[0]+=p*.2*d,this._pose.shoulderL[0]+=-p*.14*d,this._pose.shoulderR[0]+=p*.14*d,this._pose.spine[0]+=.05*d,this._pose.chest[1]+=p*.035*d,c+=Math.abs(Math.sin(this.walkPhase*2))*.022*d}const h=a?1:0;if(this.blockWeight=wn(this.blockWeight,h,18,e),this.blockWeight>.002){const d=this.blockWeight;for(const p of Jn)if(La[p]){const x=La[p];this._pose[p][0]=zt(this._pose[p][0],x[0],d),this._pose[p][1]=zt(this._pose[p][1],x[1],d),this._pose[p][2]=zt(this._pose[p][2],x[2],d)}c=zt(c,La.hipY,d)}if(this.action){const d=this.action;d.t+=e*d.speed;const p=d.clip,x=this._sampleClip(p,Math.min(d.t,p.duration));let m=1;d.t<.04&&(m=bc(d.t/.04));const g=p.duration-d.t;g<.08&&(m=it(g/.08,0,1)*m),m=it(m,0,1);for(const v of Jn){const E=x[v];this._pose[v][0]=zt(this._pose[v][0],E[0],m),this._pose[v][1]=zt(this._pose[v][1],E[1],m),this._pose[v][2]=zt(this._pose[v][2],E[2],m)}if(c=zt(c,x.hipY,m),d.t>=p.duration){const v=d.onDone;this.action=null,v&&v(),this.p.handsOpen?this.setOpenHands(!0):this.setOpenHands(!1)}}if(this.hitLeanV>.001){this.hitLeanV=wn(this.hitLeanV,0,10,e);const d=this.hitLeanX*this.hitLeanV,p=this.hitLeanZ*this.hitLeanV;this._pose.chest[0]-=d,this._pose.spine[0]-=d*.5,this._pose.head[0]-=d*.8,this._pose.chest[2]+=p,this._pose.head[2]+=p*.6,this.hitLeanX=wn(this.hitLeanX,0,8,e),this.hitLeanZ=wn(this.hitLeanZ,0,8,e)}if(this.dead){this.deathT+=e;const d=it(this.deathT/.72,0,1),p=1-Math.pow(1-d,3);this.body.rotation.x=-1.48*p*this.deathSide,this.body.rotation.z=.16*p*this.deathSide,this.body.position.y=-.03*p,this.body.position.z=.06*p*this.deathSide;for(const x of Jn)if(Lc[x]){const m=Lc[x];this._pose[x][0]=zt(this._pose[x][0],m[0],.2),this._pose[x][1]=zt(this._pose[x][1],m[1],.2),this._pose[x][2]=zt(this._pose[x][2],m[2],.2)}}const f=this.action?36:26,u=1-Math.exp(-f*e);for(const d of Jn){const p=this._pose[d];this.targetE.set(p[0],p[1],p[2]),this.targetQ.setFromEuler(this.targetE),this.currentQ[d].slerp(this.targetQ,u),this.joints[d].quaternion.copy(this.currentQ[d])}if(this.joints.hips.position.y=wn(this.joints.hips.position.y,this.baseHipY+c,18,e),this.flashAmt>.001?(this.flashAmt=Math.max(0,this.flashAmt-e*5.2),this.bodyMat.emissive.copy(this.flashColor).multiplyScalar(this.flashAmt*.9),this.weaponMat&&this.weaponMat.emissive.copy(this.flashColor).multiplyScalar(this.flashAmt*.7)):this.flashAmt!==0&&(this.flashAmt=0,this.bodyMat.emissive.setRGB(0,0,0),this.weaponMat&&this.weaponMat.emissive.setRGB(0,0,0)),this.shadow){const d=this.dead?1.15:1;this.shadow.scale.setScalar(d),this.shadow.material.opacity=this.dead?.45:.62}}chestWorld(e=new I){return this.chestRef.getWorldPosition(e)}headWorld(e=new I){return this.headRef.getWorldPosition(e)}handWorld(e,t=new I){return this.joints["hand"+e].getWorldPosition(t)}spawnGhost(e,t=9234943,n=.22){const s=this.body.clone(!0),r=new pi({color:t,transparent:!0,opacity:n,depthWrite:!1,blending:Nn});return s.traverse(a=>{a.isMesh&&(a.material=r,a.castShadow=!1)}),s.position.copy(this.group.position),s.rotation.copy(this.group.rotation),s.scale.copy(this.group.scale),s.position.y+=.001,e.add(s),{obj:s,mat:r,life:0,max:.28}}dispose(){this.group.traverse(e=>{e.isMesh&&(e.geometry?.dispose?.(),Array.isArray(e.material)?e.material.forEach(t=>t.dispose?.()):e.material?.dispose?.())})}};ml(As,"shadowTex",null);let as=As;class b_{constructor(e,t){this.scene=e,this.renderer=t,this.length=44,this.width=6,this.height=3.25,this.halfW=this.width/2,this.shutterZ=18.7,this.playerZ=0,this.time=0,this.onFlicker=null,this.flickerCooldown=0,this.shuttersClosed=!1,this.shutterTarget=3.16,this.menuMode=!0,this.fixtures=[],this.dust=null,this.cones=[],this.menuLights=[],this.tex={floor:h_(),wall:u_(),ceiling:d_(),glow:Yh(),shadow:f_(),blood:Rr(3),splat:p_(7)},this.tex.floor.anisotropy=8,this.tex.wall.anisotropy=8,this.tex.ceiling.anisotropy=4,this._buildShell(),this._buildDetails(),this._buildCeiling(),this._buildDoorsAndDecals(),this._buildProps(),this._buildShutters(),this._buildLights(),this._buildDust(),this.setMenuMode(!0)}_buildShell(){const e=this.length,t=this.width,n=this.height,s=new It({map:this.tex.floor,bumpMap:this.tex.floor,bumpScale:.018,color:10133142,roughness:.58,metalness:.18,envMapIntensity:.55}),r=new xt(new Jt(t,e),s);r.rotation.x=-Math.PI/2,r.receiveShadow=!0,this.scene.add(r),this.floor=r;const a=new It({map:this.tex.wall,bumpMap:this.tex.wall,bumpScale:.02,color:10921884,roughness:.86,metalness:.04,envMapIntensity:.25});for(const u of[-1,1]){const d=new xt(new Jt(e,n),a);d.rotation.y=u*-Math.PI/2,d.position.set(u*(t/2+.015),n/2,0),this.scene.add(d)}const o=new It({map:this.tex.ceiling,color:9409421,roughness:.95,metalness:.02,envMapIntensity:.15}),c=new xt(new Jt(t,e),o);c.rotation.x=Math.PI/2,c.position.y=n,this.scene.add(c);const l=new It({color:329480,roughness:1});for(const u of[-e/2,e/2]){const d=new xt(new Jt(t+2,n+1),l);d.position.set(0,n/2,u),u>0&&(d.rotation.y=Math.PI),this.scene.add(d)}const h=new It({color:659475,roughness:.05,metalness:.95,transparent:!0,opacity:.9,envMapIntensity:1.8,depthWrite:!1}),f=[[-1.1,-2.6,1.5,.7],[1.8,4.2,1.1,.55],[-2,9.4,.9,.5],[.6,-10.8,1.7,.8],[1.3,13.2,.8,.4],[-.4,1.2,.7,.35]];for(const[u,d,p,x]of f){const m=new zo(1,18),g=new xt(m,h);g.rotation.x=-Math.PI/2,g.rotation.z=Re(0,At),g.position.set(u,.008,d),g.scale.set(p,x,1),this.scene.add(g)}}_buildDetails(){const e=[],t=this.width,n=this.height,s=this.length,r="#262a26",a="#3a3d35";for(const l of[-1,1])W(e,we(.07,.19,s),r,{pos:[l*2.965,.095,0],shade:.9}),W(e,we(.045,.055,s),a,{pos:[l*2.972,.95,0],shade:.85}),W(e,we(.05,.06,s),a,{pos:[l*2.972,2.62,0],shade:.8});for(const l of[-1,1]){W(e,fn(.045,.045,s,8),"#3a3a32",{pos:[l*2.9,2.86,0],rot:[Math.PI/2,0,0],shade:.8,noise:.08}),W(e,fn(.022,.022,s,6),"#4a4238",{pos:[l*2.92,2.78,0],rot:[Math.PI/2,0,0],shade:.8});for(let h=-20;h<=20;h+=4)W(e,we(.08,.05,.09),"#1d1f1c",{pos:[l*2.94,2.86,h],shade:.8})}for(const[l,h]of[[-2.9,-8.4],[2.9,7.6],[2.9,-14.2]])W(e,fn(.05,.05,3.1,8),"#37362e",{pos:[l,1.55,h],shade:.8}),W(e,fn(.06,.06,.05,8),"#25251f",{pos:[l,1.1,h],shade:.8});for(let l=-21;l<=21;l+=2.2)W(e,we(t+.1,.14,.16),"#232521",{pos:[0,n-.09,l],shade:.85});W(e,fn(.03,.03,s,6),"#2c2e28",{pos:[0,n-.28,0],rot:[Math.PI/2,0,0],shade:.8});for(const[l,h,f]of[[-1.2,3,2.95],[.8,-6,2.92],[-2.2,-13,2.9],[1.9,11,2.94]]){const u=[new I(l,f,h),new I(l+Re(-.4,.4),f-Re(.1,.3),h+.7),new I(l+Re(-.5,.5),f-Re(.25,.5),h+1.5)];W(e,Rc(u,.008,4),"#0c0d0c",{shade:.9})}for(const[l,h]of[[-1,2.2],[1,-5.4],[-1,12.6]]){W(e,we(.02,.34,.5),"#22251f",{pos:[l*2.99,2.2,h],shade:.8});for(let f=0;f<4;f++)W(e,we(.03,.02,.46),"#151713",{pos:[l*2.98,2.08+f*.075,h],shade:.8})}const o=new It({vertexColors:!0,roughness:.72,metalness:.32,envMapIntensity:.5}),c=Kt(e,o);this.scene.add(c),this.detailMesh=c}_buildCeiling(){const e=this.height;this.tubeMeshes=[];const t=[-18,-13.5,-9,-4.5,0,4.5,9,13.5,18],n=[];for(let p=0;p<t.length;p++){const x=t[p];W(n,we(1.35,.09,.28),"#24262a",{pos:[0,e-.055,x],shade:.85}),W(n,we(1.4,.035,.32),"#15171a",{pos:[0,e-.02,x],shade:.8}),W(n,we(.06,.11,.3),"#1b1d20",{pos:[-.69,e-.07,x],shade:.8}),W(n,we(.06,.11,.3),"#1b1d20",{pos:[.69,e-.07,x],shade:.8});const m=p===2||p===6,g=p===5||p===8,v=g?16766883:14085375,E=new It({color:v,emissive:v,emissiveIntensity:m?.03:2.6,roughness:.35,metalness:0}),y=[];W(y,we(.62,.045,.055),"#ffffff",{pos:[-.34,e-.13,x],shade:1}),W(y,we(.62,.045,.055),"#ffffff",{pos:[.34,e-.13,x],shade:1});const R=Kt(y,E);this.scene.add(R);const w=xr(this.tex.glow,v,2.8,m?0:.32);w.position.set(0,e-.18,x),this.scene.add(w);const _=new mi({uniforms:{uColor:{value:new Ye(v)},uOpacity:{value:m?0:.075}},vertexShader:`
          varying vec2 vUv;
          varying vec3 vN;
          varying vec3 vV;
          void main() {
            vUv = uv;
            vN = normalize(normalMatrix * normal);
            vec4 mv = modelViewMatrix * vec4(position, 1.0);
            vV = normalize(-mv.xyz);
            gl_Position = projectionMatrix * mv;
          }
        `,fragmentShader:`
          uniform vec3 uColor;
          uniform float uOpacity;
          varying vec2 vUv;
          varying vec3 vN;
          varying vec3 vV;
          void main() {
            float edge = 1.0 - abs(dot(normalize(vN), normalize(vV)));
            float fall = pow(clamp(vUv.y, 0.0, 1.0), 1.6);
            float a = uOpacity * fall * (0.35 + 0.65 * edge);
            gl_FragColor = vec4(uColor, a);
          }
        `,transparent:!0,depthWrite:!1,side:pn,blending:Nn}),b=new xt(new on(.12,1.65,e-.2,16,1,!0),_);b.position.set(0,(e-.2)/2+.02,x),this.scene.add(b),this.cones.push(b),this.fixtures.push({z:x,dead:m,warm:g,tubeMat:E,glow:w,cone:b,baseIntensity:g?10:12,phase:p*2.37+.7,light:null,seed:p}),this.tubeMeshes.push(R)}const s=new It({vertexColors:!0,roughness:.55,metalness:.55,envMapIntensity:.6}),r=Kt(n,s);this.scene.add(r);const a=[];for(const[p,x]of[[-1,-15.5],[1,-6],[-1,5],[1,15.5]])W(a,we(.07,.18,.34),"#2a2620",{pos:[p*2.95,2.22,x],shade:.8}),W(a,we(.03,.1,.22),"#ff9d57",{pos:[p*2.9,2.22,x],shade:1});const o=new It({vertexColors:!0,emissive:16742963,emissiveIntensity:1.1,roughness:.5}),c=Kt(a,o);this.scene.add(c),this.sconceMat=o;for(const[p,x]of[[-1,-15.5],[1,-6],[-1,5],[1,15.5]]){const m=xr(this.tex.glow,16747069,.85,.3);m.position.set(p*2.88,2.22,x),this.scene.add(m)}const l=8.2,h=new xt(new on(.006,.006,.55,4),new pi({color:657930}));h.position.set(-1.7,e-.35,l),this.scene.add(h);const f=new It({color:16764820,emissive:16751949,emissiveIntensity:3.4}),u=new xt(new Qn(.055,8,6),f);u.position.set(-1.7,e-.65,l),this.scene.add(u);const d=xr(this.tex.glow,16754012,1.5,.4);d.position.copy(u.position),this.scene.add(d),this.bulb={mesh:u,mat:f,glow:d,z:l}}_buildDoorsAndDecals(){const e=[],t=kn(4471),n=[];for(let u=-16.2;u<=16.3;u+=3.6)n.push(u);for(let u of[-1,1])for(let d=0;d<n.length;d++){const p=n[d],x=u*2.94,m=.95,g=2.08,v=u===1&&d===4||u===-1&&d===7,E=d%3===0?"#3b3a2e":d%3===1?"#33372f":"#3a3028";W(e,we(.09,g+.16,.11),"#25261f",{pos:[x-u*.02,g/2+.04,p-m/2-.07],shade:.8}),W(e,we(.09,g+.16,.11),"#25261f",{pos:[x-u*.02,g/2+.04,p+m/2+.07],shade:.8}),W(e,we(.09,.11,m+.24),"#25261f",{pos:[x-u*.02,g+.1,p],shade:.8}),v&&(W(e,we(.02,g,m),"#050606",{pos:[x-u*.06,g/2,p],shade:1}),W(e,we(.06,g,m),"#15161a",{pos:[x-u*.05,g/2,p],shade:.7}));const y=[x-u*(v?.12:.045),g/2,p];W(e,we(.05,g,m),E,{pos:y,rot:[0,v?u*.5:0,0],shade:.95,noise:.06}),W(e,we(.06,.55,m-.22),Uc(E,.82),{pos:[x-u*.075,g*.72,p],rot:[0,v?u*.5:0,0],shade:.9}),W(e,we(.06,.6,m-.22),Uc(E,.82),{pos:[x-u*.075,g*.3,p],rot:[0,v?u*.5:0,0],shade:.9}),W(e,Je(.032,8,6),"#9a8a5e",{pos:[x-u*.1,1.02,p+m*.32],scale:[1,1,.8],shade:1}),W(e,fn(.014,.014,.08,6),"#6d6042",{pos:[x-u*.07,1.02,p+m*.32],rot:[0,0,Math.PI/2],shade:.9}),W(e,we(.012,.085,.13),"#8f8a76",{pos:[x-u*.08,1.6,p-m*.32],shade:1}),t()>.6&&W(e,we(.065,.04,.3),"#15150f",{pos:[x-u*.08,.55,p+(t()-.5)*.4],shade:.7})}for(const u of[-this.shutterZ,this.shutterZ])W(e,we(6.1,.34,.4),"#20221f",{pos:[0,3.14,u],shade:.8}),W(e,we(6.1,.12,.46),"#141614",{pos:[0,2.95,u],shade:.8});const s=new It({vertexColors:!0,roughness:.74,metalness:.18,envMapIntensity:.4}),r=Kt(e,s);this.scene.add(r);const a=new It({map:g_("EXIT","#ff3b2f"),emissive:16722458,emissiveIntensity:1.6,roughness:.5,transparent:!0});for(const u of[-18.4,18.4]){const d=new xt(new Jt(1,.38),a);d.position.set(0,2.82,u-Math.sign(u)*.12),d.rotation.y=u>0?Math.PI:0,this.scene.add(d);const p=xr(this.tex.glow,16722458,1.8,.25);p.position.set(0,2.82,u-Math.sign(u)*.16),this.scene.add(p)}const o=[{text:"NO WAY OUT",color:"#aebba6",x:-1,z:-3.2,y:1.5,w:3.2,h:1.1,rot:-.03},{text:"出口",color:"#b13a2c",x:1,z:6.4,y:1.7,w:.9,h:1.7,vertical:!0,rot:.02},{text:"RUN",color:"#c3b98d",x:1,z:-11.6,y:1.3,w:2,h:.9,rot:.05},{text:"死",color:"#8c2a22",x:-1,z:13.2,y:1.8,w:1.1,h:1.3,rot:-.04}];for(const u of o){const d=m_(u.text,u.color,u.vertical),p=new It({map:d,transparent:!0,roughness:1,metalness:0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2}),x=new xt(new Jt(u.w,u.h),p);x.position.set(u.x*2.975,u.y,u.z),x.rotation.y=u.x>0?-Math.PI/2:Math.PI/2,x.rotation.z=u.rot,this.scene.add(x)}const c=__(),l=new It({map:c,roughness:.95,metalness:0,side:pn});for(const[u,d,p]of[[-1,-8.6,1.55],[1,2,1.62],[-1,16,1.4]]){const x=new xt(new Jt(.62,.92),l);x.position.set(u*2.965,p,d),x.rotation.y=u>0?-Math.PI/2:Math.PI/2,x.rotation.z=Re(-.05,.05),this.scene.add(x)}const h=new It({map:this.tex.splat,transparent:!0,depthWrite:!1,roughness:.85,color:9049616,polygonOffset:!0,polygonOffsetFactor:-2});for(const[u,d,p,x]of[[1,5.2,1.35,1.4],[-1,-9.4,1.1,1.1],[1,12.2,1.6,.9]]){const m=new xt(new Jt(x,x),h);m.position.set(u*2.958,p,d),m.rotation.y=u>0?-Math.PI/2:Math.PI/2,m.rotation.z=Re(0,At),this.scene.add(m)}const f=new It({map:this.tex.blood,transparent:!0,depthWrite:!1,roughness:.55,color:9245968,polygonOffset:!0,polygonOffsetFactor:-2});for(const[u,d,p]of[[.4,7.5,1.5],[-1.2,-5.6,1.1],[1.7,-13.8,.9],[.1,14.6,1.2]]){const x=new xt(new Jt(p,p),f);x.rotation.x=-Math.PI/2,x.rotation.z=Re(0,At),x.position.set(u,.012,d),this.scene.add(x)}}_buildProps(){const e=[],t=kn(8823),n=2.15,s=6.4;W(e,we(.62,.05,1),"#5b5a50",{pos:[n,.78,s],rot:[0,.3,.35],shade:.8}),W(e,we(.6,.04,.9),"#4b4b43",{pos:[n,.5,s],rot:[0,.3,.35],shade:.75});for(const o of[-.42,.42])W(e,fn(.018,.018,.7,6),"#35352f",{pos:[n+.2,.5,s+o],rot:[.6,0,.3],shade:.7});for(const[o,c]of[[-.22,-.34],[-.22,.34],[.22,-.34],[.22,.34]])W(e,fn(.06,.06,.03,8),"#191919",{pos:[n+o,.32,s+c],rot:[0,0,Math.PI/2],shade:.8});W(e,we(.35,.015,.5),"#6b6a5f",{pos:[1.2,.02,5.7],rot:[0,.7,.05],shade:.9}),W(e,we(.3,.015,.44),"#55544c",{pos:[1.55,.03,7],rot:[0,-.4,.02],shade:.9});for(const[o,c,l,h]of[[-2.15,-11.6,.62,.2],[-2.35,-10.9,.5,-.3],[-1.7,-11.2,.44,.6]])W(e,we(l,l,l),"#4a3a28",{pos:[o,l/2,c],rot:[0,h,0],shade:.9,noise:.09}),W(e,we(l+.02,.035,l+.02),"#2b2218",{pos:[o,l*.85,c],rot:[0,h,0],shade:.8}),W(e,we(l+.02,.035,l+.02),"#2b2218",{pos:[o,l*.2,c],rot:[0,h,0],shade:.8});W(e,we(.44,.04,.44),"#3a3126",{pos:[2.2,.46,12],rot:[.1,.4,.05],shade:.85}),W(e,we(.44,.5,.04),"#3a3126",{pos:[2.25,.7,12.2],rot:[-.15,.4,.05],shade:.8});for(const[o,c]of[[-.18,-.18],[.18,-.18],[-.18,.18],[.18,.18]])W(e,we(.035,.46,.035),"#2a2319",{pos:[2.2+o,.23,12+c],rot:[.05,0,.04],shade:.8});W(e,fn(.075,.075,.42,10),"#8f1f17",{pos:[2.82,.22,-3.4],shade:.95}),W(e,fn(.05,.05,.1,8),"#1c1c1c",{pos:[2.82,.47,-3.4],shade:.8}),W(e,Rc([new I(2.8,.45,-3.4),new I(2.72,.3,-3.36),new I(2.7,.15,-3.3)],.012,4),"#121212",{shade:.8});for(let o=0;o<9;o++){const c=o%2===0?-1:1,l=-17+t()*33,h=c*(2.35+t()*.35);W(e,Je(.22+t()*.12,9,7),"#141614",{pos:[h,.17+t()*.06,l],scale:[1.15,.85,1.1],rot:[0,t()*At,0],shade:.8,noise:.1})}for(let o=0;o<14;o++){const c=Re(-2.3,2.3),l=Re(-16,16);t()>.5?W(e,fn(.032,.032,.18,7),"#243026",{pos:[c,.09,l],rot:[0,0,Math.PI/2],shade:.8}):W(e,fn(.028,.028,.12,7),"#5a5a52",{pos:[c,.06,l],rot:[.2,0,Math.PI/2],shade:.8})}for(let o=0;o<30;o++)W(e,we(.21,.002,.29),t()>.6?"#a9a493":"#8c887a",{pos:[Re(-2.6,2.6),.006,Re(-18,18)],rot:[0,Re(0,At),0],shade:.9,noise:.06});for(let o=0;o<18;o++)W(e,we(Re(.03,.12),Re(.02,.05),Re(.03,.12)),"#5b584c",{pos:[Re(-2.7,2.7),.02,Re(-18,18)],rot:[Re(0,1),Re(0,At),Re(0,1)],shade:.8});W(e,we(.02,.02,.6),"#6d7272",{pos:[1.9,.03,-15],rot:[0,.7,0],shade:1}),W(e,we(.05,.04,.14),"#171412",{pos:[1.98,.03,-15.28],rot:[0,.7,0],shade:.9});const r=new It({vertexColors:!0,roughness:.78,metalness:.2,envMapIntensity:.45}),a=Kt(e,r);this.scene.add(a),this.propsMesh=a}_buildShutters(){this.shutters=[];for(const e of[-this.shutterZ,this.shutterZ]){const t=new Gt;t.position.set(0,3.16,e);const n=[];for(let a=0;a<22;a++){const o=-.07-a*.145;W(n,we(5.9,.145,.07),a%2?"#333632":"#2c2f2b",{pos:[0,o,0],shade:.85}),W(n,we(5.9,.018,.085),"#191b19",{pos:[0,o+.068,0],shade:.8})}W(n,we(5.9,.2,.1),"#1e201d",{pos:[0,-3.22,0],shade:.8});const s=new It({vertexColors:!0,roughness:.52,metalness:.62,envMapIntensity:.8}),r=Kt(n,s);t.add(r),this.scene.add(t),this.shutters.push({group:t,z:e,closed:!1})}}_buildLights(){const e=this.scene;e.fog=new Uo(461324,.041),e.background=new Ye(329480),this.hemi=new cf(8229797,1511694,.42),e.add(this.hemi),this.key=new jl(11125464,.62),this.key.position.set(2.5,8,5),e.add(this.key),this.rim=new jl(16739130,.34),this.rim.position.set(-3,3.5,-9),e.add(this.rim);const t=[-13.5,-4.5,4.5,13.5];for(let r=0;r<t.length;r++){const a=t[r],o=this.fixtures.find(h=>Math.abs(h.z-a)<.01),c=o&&o.warm?16762250:13625087,l=new $i(c,o&&o.dead?0:11,12,2);l.position.set(0,2.92,a),e.add(l),o?o.light=l:this.fixtures.push({z:a,dead:!1,light:l,baseIntensity:11,phase:r,tubeMat:null,glow:null,cone:null,warm:!1})}this.bulbLight=new $i(16751182,7,6.5,2),this.bulbLight.position.set(-1.7,2.55,8.2),e.add(this.bulbLight),this.endLight=new $i(16722458,5,8,2),this.endLight.position.set(0,2.7,18.1),e.add(this.endLight);const n=new $i(16766632,24,8,2);n.position.set(-.4,2.5,3.4),e.add(n);const s=new $i(8378623,18,9,2);s.position.set(2.2,2.2,-1.6),e.add(s),this.menuLights=[n,s],this.menuLights.forEach(r=>r.visible=!0)}_buildDust(){const t=new Ut,n=new Float32Array(520*3);this.dustSeed=new Float32Array(520*2);for(let a=0;a<520;a++)n[a*3]=Re(-2.9,2.9),n[a*3+1]=Re(.05,3.15),n[a*3+2]=Re(-20,20),this.dustSeed[a*2]=Re(0,At),this.dustSeed[a*2+1]=Re(.2,1);t.setAttribute("position",new gn(n,3));const s=new Bo({size:.028,map:this.tex.glow,transparent:!0,opacity:.34,color:13227215,depthWrite:!1,blending:Nn,sizeAttenuation:!0}),r=new gh(t,s);r.frustumCulled=!1,this.scene.add(r),this.dust=r}setMenuMode(e){this.menuMode=e;for(const t of this.menuLights)t.visible=e;this.hemi.intensity=e?.5:.42,this.key.intensity=e?.9:.62,this.rim.intensity=e?.6:.34,this.scene.fog.density=e?.05:.041}setShutters(e,t=!1){if(this.shuttersClosed=e,this.shutterTarget=e?0:3.16,t)for(const n of this.shutters)n.group.position.y=this.shutterTarget,n.closed=e}update(e,t,n=0){this.time=t,this.playerZ=n;const s=t;for(const r of this.shutters){const a=this.shuttersClosed?0:3.16,o=r.group.position.y;r.group.position.y=wn(r.group.position.y,a,7,e),this.shuttersClosed&&!r.closed&&r.group.position.y<.03&&(r.closed=!0,this.onShutterSlam&&this.onShutterSlam(r.z)),!this.shuttersClosed&&r.closed&&r.group.position.y>2.6&&(r.closed=!1),Math.abs(o-r.group.position.y)>.001&&this.onShutterMove&&this.onShutterMove(r.z)}this.flickerCooldown=Math.max(0,this.flickerCooldown-e);for(const r of this.fixtures){if(r.dead){r.tubeMat&&(r.tubeMat.emissiveIntensity=.02+Math.max(0,Math.sin(s*.7+r.phase))*.04);continue}const a=Math.sin(s*2.3+r.phase*3.1)*.5+.5,o=Math.sin(s*11.7+r.phase*8.3)*.5+.5;let c=.86+a*.1+o*.04;const l=Math.sin(s*.63+r.phase*5.1);let h=0;if(l>.975){const f=Math.sin(s*34+r.phase)>.2?.06:.9;c*=f,h=1}Math.sin(s*7.3+r.phase*2.2)>.992&&(c*=.25),r.tubeMat&&(r.tubeMat.emissiveIntensity=.9+c*4.6),r.glow&&(r.glow.material.opacity=c*.42),r.cone&&(r.cone.material.uniforms.uOpacity.value=c*.085),r.light&&(r.light.intensity=r.baseIntensity*c),h&&Math.abs(r.z-n)<11&&this.flickerCooldown<=0&&(this.flickerCooldown=1.4+Math.random()*2.5,this.onFlicker&&this.onFlicker(r.z))}if(this.bulb){const r=.7+Math.sin(s*3.7)*.12+Math.sin(s*17)*.05+(Math.sin(s*.9)>.96?-.5:0);this.bulb.mat.emissiveIntensity=1.5+r*2.4,this.bulb.glow.material.opacity=r*.5,this.bulbLight.intensity=7*it(r,.2,1.2)}if(this.endLight.intensity=4.5+Math.sin(s*2.1)*.8,this.sconceMat&&(this.sconceMat.emissiveIntensity=1+Math.sin(s*1.3)*.12),this.dust){const r=this.dust.geometry.attributes.position,a=r.array;for(let o=0;o<a.length/3;o++){const c=this.dustSeed[o*2];a[o*3]+=Math.sin(s*.2+c)*.0015,a[o*3+1]+=Math.sin(s*.33+c*2.1)*.0012+6e-4,a[o*3+2]+=.0018*this.dustSeed[o*2+1],a[o*3+1]>3.18&&(a[o*3+1]=.06),a[o*3]>2.9&&(a[o*3]=-2.9),a[o*3]<-2.9&&(a[o*3]=2.9),a[o*3+2]>n+16&&(a[o*3+2]=n-16),a[o*3+2]<n-16&&(a[o*3+2]=n+16)}r.needsUpdate=!0}}}function Uc(i,e){const t=new Ye(i);return t.multiplyScalar(e),"#"+t.getHexString()}class Mr{constructor(e,t,{color:n=16777215,size:s=.05,additive:r=!0,gravity:a=0,drag:o=0,glow:c=!0}={}){this.count=t,this.gravity=a,this.drag=o;const l=new Ut;this.pos=new Float32Array(t*3),this.col=new Float32Array(t*3),this.vel=new Float32Array(t*3),this.life=new Float32Array(t),this.maxLife=new Float32Array(t),this.baseColor=new Float32Array(t*3);for(let f=0;f<t;f++)this.pos[f*3+1]=-999;l.setAttribute("position",new gn(this.pos,3)),l.setAttribute("color",new gn(this.col,3));const h=new Bo({size:s,map:c?Yh():null,transparent:!0,opacity:.95,vertexColors:!0,depthWrite:!1,blending:r?Nn:Ti,sizeAttenuation:!0,alphaTest:r?0:.01});this.points=new gh(l,h),this.points.frustumCulled=!1,this.geo=l,this.cursor=0,e.add(this.points)}spawn(e,t,n,s,r,a,o,c){const l=this.cursor;this.cursor=(this.cursor+1)%this.count,this.pos[l*3]=e,this.pos[l*3+1]=t,this.pos[l*3+2]=n,this.vel[l*3]=s,this.vel[l*3+1]=r,this.vel[l*3+2]=a,this.life[l]=c,this.maxLife[l]=c;const h=new Ye(o);this.baseColor[l*3]=h.r,this.baseColor[l*3+1]=h.g,this.baseColor[l*3+2]=h.b,this.col[l*3]=h.r,this.col[l*3+1]=h.g,this.col[l*3+2]=h.b}update(e){const{pos:t,vel:n,life:s,maxLife:r,col:a,baseColor:o}=this;let c=!1;for(let l=0;l<this.count;l++){if(s[l]<=0){t[l*3+1]>-900&&(t[l*3+1]=-999,a[l*3]=a[l*3+1]=a[l*3+2]=0);continue}c=!0,s[l]-=e;const h=Math.max(0,s[l]/r[l]);n[l*3+1]+=this.gravity*e;const f=Math.exp(-this.drag*e);n[l*3]*=f,n[l*3+1]*=f,n[l*3+2]*=f,t[l*3]+=n[l*3]*e,t[l*3+1]+=n[l*3+1]*e,t[l*3+2]+=n[l*3+2]*e,t[l*3+1]<.02&&this.gravity<0&&(t[l*3+1]=.02,n[l*3+1]*=-.22,n[l*3]*=.5,n[l*3+2]*=.5);const u=h*h;a[l*3]=o[l*3]*u,a[l*3+1]=o[l*3+1]*u,a[l*3+2]=o[l*3+2]*u,s[l]<=0&&(t[l*3+1]=-999,a[l*3]=a[l*3+1]=a[l*3+2]=0)}c&&(this.geo.attributes.position.needsUpdate=!0,this.geo.attributes.color.needsUpdate=!0)}}class E_{constructor(e,t){this.scene=e,this.world=t,this.glowTex=t.tex.glow,this.bloodTex=[Rr(3),Rr(11),Rr(29)],this.sparks=new Mr(e,320,{size:.055,additive:!0,gravity:-9,drag:1.8}),this.blood=new Mr(e,240,{size:.07,additive:!1,gravity:-13,drag:.6}),this.dust=new Mr(e,140,{size:.13,additive:!1,gravity:-.6,drag:1.5}),this.embers=new Mr(e,80,{size:.035,additive:!0,gravity:-1.2,drag:.8}),this.rings=[];for(let n=0;n<18;n++){const s=new pi({color:16777215,transparent:!0,opacity:0,side:pn,blending:Nn,depthWrite:!1}),r=new xt(new Br(.86,1,26),s);r.visible=!1,e.add(r),this.rings.push({mesh:r,mat:s,life:0,max:0,scale:1,billboard:!0,flat:!1,rot:0})}this.waves=[];for(let n=0;n<6;n++){const s=new pi({color:16777215,transparent:!0,opacity:0,side:pn,blending:Nn,depthWrite:!1}),r=new xt(new Br(.8,1,40),s);r.rotation.x=-Math.PI/2,r.visible=!1,e.add(r),this.waves.push({mesh:r,mat:s,life:0,max:0,scale:1})}this.flashes=[];for(let n=0;n<12;n++){const s=new Fo({map:this.glowTex,color:16777215,transparent:!0,opacity:0,blending:Nn,depthWrite:!1}),r=new ph(s);r.visible=!1,e.add(r),this.flashes.push({sprite:r,mat:s,life:0,max:0,scale:1})}this.decals=[];for(let n=0;n<26;n++){const s=new It({map:this.bloodTex[n%this.bloodTex.length],transparent:!0,depthWrite:!1,roughness:.5,color:9377554,polygonOffset:!0,polygonOffsetFactor:-2,opacity:.9}),r=new xt(new Jt(1,1),s);r.rotation.x=-Math.PI/2,r.visible=!1,r.renderOrder=1,e.add(r),this.decals.push({mesh:r,mat:s,life:0,max:0,baseOpacity:.9})}this.decalCursor=0,this.hitLight=new $i(16769200,0,5.5,2),this.hitLight.position.set(0,1.2,0),e.add(this.hitLight),this.hitLightLife=0,this.ghosts=[]}sparkBurst(e,t,{count:n=14,color:s=16765578,power:r=1,blood:a=!1}={}){const o=Math.round(n*r);for(let c=0;c<o;c++){const h=t.x*Re(1.5,5)*r+Re(-.65,.65)*2.2,f=t.y*Re(1.5,4.5)*r+Re(-.4,1.4)*2.2,u=t.z*Re(1.5,5)*r+Re(-.65,.65)*2.2;this.sparks.spawn(e.x,e.y,e.z,h,f,u,s,Re(.18,.42))}if(a){const c=Math.round(10*r);for(let l=0;l<c;l++){const h=t.x*Re(.5,3.5)+Re(-1.2,1.2),f=Re(.4,2.8),u=t.z*Re(.5,3.5)+Re(-1.2,1.2),d=l%3===0?6163721:9377554;this.blood.spawn(e.x,e.y,e.z,h,f,u,d,Re(.45,.95))}}}dustPuff(e,t=8,n=1){for(let s=0;s<t;s++){const r=Re(0,At),a=Re(.2,1.6)*n;this.dust.spawn(e.x+Re(-.15,.15),Math.max(.03,e.y),e.z+Re(-.15,.15),Math.cos(r)*a,Re(.2,.9)*n,Math.sin(r)*a,9145474,Re(.35,.8))}}ring(e,{color:t=16767392,scale:n=.5,life:s=.32,billboard:r=!0}={}){const a=this.rings.find(o=>o.life<=0)||this.rings[0];return a.mesh.visible=!0,a.mesh.position.copy(e),a.mesh.scale.setScalar(n),a.mesh.rotation.set(0,0,Re(0,At)),a.mat.color.set(t),a.mat.opacity=.9,a.life=s,a.max=s,a.scale=n,a.billboard=r,a}shockwave(e,{color:t=10479871,scale:n=3,life:s=.6}={}){const r=this.waves.find(a=>a.life<=0)||this.waves[0];return r.mesh.visible=!0,r.mesh.position.set(e.x,.03,e.z),r.mesh.scale.setScalar(.6),r.mat.color.set(t),r.mat.opacity=.85,r.life=s,r.max=s,r.scale=n,r}flash(e,{color:t=16773320,scale:n=1.4,life:s=.18}={}){const r=this.flashes.find(a=>a.life<=0)||this.flashes[0];return r.sprite.visible=!0,r.sprite.position.copy(e),r.sprite.scale.setScalar(n),r.mat.color.set(t),r.mat.opacity=.95,r.life=s,r.max=s,r.scale=n,r}hit(e,t,{power:n=1,color:s=16767392,blood:r=!0,flashScale:a=1.2,shake:o=.2}={}){this.sparkBurst(e,t,{count:16,color:s,power:n,blood:r}),this.ring(e,{color:s,scale:.35+n*.25,life:.28}),this.flash(e,{color:s,scale:a*(.8+n*.3),life:.16}),this.hitLight.position.copy(e),this.hitLight.color.set(s),this.hitLight.intensity=14*n,this.hitLightLife=.12,r&&Math.random()>.45&&this.spawnDecal(e,n)}spawnDecal(e,t=1){const n=this.decals[this.decalCursor];this.decalCursor=(this.decalCursor+1)%this.decals.length;const s=Re(.5,1.15)*(.8+t*.3);n.mesh.visible=!0,n.mesh.position.set(it(e.x+Re(-.5,.5),-2.6,2.6),.014,e.z+Re(-.6,.6)),n.mesh.rotation.z=Re(0,At),n.mesh.scale.set(s,s*Re(.8,1.25),1),n.mat.opacity=.85,n.life=26,n.max=26,n.baseOpacity=.85}specialBurst(e,t,{scale:n=4.5,power:s=1}={}){this.shockwave(e,{color:t,scale:n,life:.7}),this.shockwave(e,{color:16777215,scale:n*.6,life:.45}),this.ring(e,{color:t,scale:1.8,life:.4}),this.flash(e,{color:t,scale:4,life:.4});for(let r=0;r<40;r++){const a=Re(0,At),o=Re(2,8)*s;this.sparks.spawn(e.x,e.y+Re(-.3,.7),e.z,Math.cos(a)*o,Re(.5,4),Math.sin(a)*o,t,Re(.3,.7))}this.dustPuff(e,26,2.6),this.hitLight.position.copy(e),this.hitLight.color.set(t),this.hitLight.intensity=40,this.hitLightLife=.35}update(e,t){this.sparks.update(e),this.blood.update(e),this.dust.update(e),this.embers.update(e);for(const n of this.rings){if(n.life<=0){n.mesh.visible&&(n.mesh.visible=!1);continue}n.life-=e;const s=1-Math.max(0,n.life/n.max);n.mesh.scale.setScalar(n.scale+s*n.scale*2.8),n.mat.opacity=(1-s)*.9,n.billboard&&n.mesh.quaternion.copy(t.quaternion),n.life<=0&&(n.mesh.visible=!1)}for(const n of this.waves){if(n.life<=0){n.mesh.visible&&(n.mesh.visible=!1);continue}n.life-=e;const s=1-Math.max(0,n.life/n.max);n.mesh.scale.setScalar(.5+s*n.scale),n.mat.opacity=(1-s)*.75,n.life<=0&&(n.mesh.visible=!1)}for(const n of this.flashes){if(n.life<=0){n.sprite.visible&&(n.sprite.visible=!1);continue}n.life-=e;const s=1-Math.max(0,n.life/n.max);n.sprite.scale.setScalar(n.scale*(1+s*.9)),n.mat.opacity=(1-s)*.95,n.life<=0&&(n.sprite.visible=!1)}for(const n of this.decals)n.life<=0||(n.life-=e,n.life<4&&(n.mat.opacity=n.baseOpacity*(n.life/4)),n.life<=0&&(n.mesh.visible=!1));this.hitLightLife>0&&(this.hitLightLife-=e,this.hitLight.intensity=Math.max(0,this.hitLight.intensity-e*120));for(let n=this.ghosts.length-1;n>=0;n--){const s=this.ghosts[n];s.life+=e;const r=s.life/s.max;s.mat.opacity=(1-r)*.26,s.life>=s.max&&(this.scene.remove(s.obj),s.mat.dispose(),this.ghosts.splice(n,1))}}addGhost(e){this.ghosts.push(e)}}class T_{constructor(e,t){this.camera=e,this.world=t,this.pos=new I(0,1.7,9),this.target=new I(0,1.35,0),this.yaw=Math.PI,this.baseFov=58,this.fov=58,this.fovKick=0,this.trauma=0,this.impulse=new I,this.roll=0,this.time=0,this.lockTarget=null,this.zoom=0,this.zoomTarget=0,this.height=1.72,this._desired=new I,this._look=new I,this._fwd=new I,this._right=new I,this._tmp=new I,this.sensitivity=1,this.strafe=0}addTrauma(e){this.trauma=it(this.trauma+e,0,1.2)}kickFov(e){this.fovKick=it(this.fovKick+e,-12,14)}punchIn(e){this.zoomTarget=it(this.zoomTarget+e,-1.5,1.2)}snapTo(e){this.yaw=e.yaw,this._computeDesired(e,0),this.pos.copy(this._desired),this.target.copy(this._look),this.camera.position.copy(this.pos),this.camera.lookAt(this.target)}_computeDesired(e,t){const n=this.yaw;this._fwd.set(Math.sin(n),0,Math.cos(n)),this._right.set(Math.cos(n),0,-Math.sin(n));const s=4.15+this.zoom;if(this._desired.set(e.position.x-this._fwd.x*s+this._right.x*.55,1.72+e.position.y,e.position.z-this._fwd.z*s+this._right.z*.55),this._desired.x=it(this._desired.x,-2.55,2.55),this._desired.z=it(this._desired.z,-21.2,21.2),this._desired.y=it(this._desired.y,.95,2.95),this._look.set(e.position.x+this._fwd.x*1.35,1.34+e.position.y,e.position.z+this._fwd.z*1.35),this.lockTarget&&this.lockTarget.alive){const r=this.lockTarget.model.group.position;this._look.x=zt(this._look.x,r.x,.22),this._look.z=zt(this._look.z,r.z,.22),this._look.y=zt(this._look.y,1.25,.22)}}update(e,t,n={}){this.time+=e,this.lockTarget=n.lockTarget||null;const s=n.yaw??t.yaw;this.yaw=Ei(this.yaw,s,n.turnRate??7.5,e),this.zoom=wn(this.zoom,this.zoomTarget,8,e),this.zoomTarget=wn(this.zoomTarget,0,2.2,e),this._computeDesired(t,e);const r=1-Math.exp(-(n.followRate??9)*e);this.pos.lerp(this._desired,r),this.target.lerp(this._look,1-Math.exp(-12*e)),this.trauma=Math.max(0,this.trauma-e*1.7);const a=this.trauma*this.trauma,o=this.time,c=(Math.sin(o*57.3)+Math.sin(o*31.7)*.5)*.16*a,l=(Math.sin(o*43.1)+Math.sin(o*67.9)*.5)*.13*a,h=Math.sin(o*39.7)*.05*a;this.impulse.multiplyScalar(Math.exp(-8*e));const f=this._tmp.copy(this.pos);f.x+=c+this.impulse.x,f.y+=l+this.impulse.y,f.z+=h+this.impulse.z;const u=this.target;this.roll=wn(this.roll,Math.sin(o*37.1)*.035*a+(n.roll||0),12,e),this.camera.position.copy(f),this.camera.lookAt(u),this.camera.rotateZ(this.roll),this.fovKick=wn(this.fovKick,0,6.5,e),this.fov=wn(this.fov,this.baseFov+this.fovKick,14,e),Math.abs(this.camera.fov-this.fov)>.01&&(this.camera.fov=this.fov,this.camera.updateProjectionMatrix())}}class w_{constructor(){this.flashEl=document.getElementById("fx-flash"),this.speedEl=document.getElementById("fx-speed"),this.damageEl=document.getElementById("fx-damage"),this.letterbox=document.getElementById("fx-letterbox"),this.flash=0,this.speed=0,this.damage=0,this.flashColor="255,255,255",this.time=0,this.shakeEl=document.getElementById("app")}hit(e="255,220,170",t=.18){this.flashColor=e,this.flash=Math.max(this.flash,t)}speedLines(e=.5){this.speed=Math.max(this.speed,e)}setDamage(e){this.damage=it(e,0,1)}setLetterbox(e){this.letterbox.classList.toggle("on",e)}update(e){this.time+=e,this.flash=Math.max(0,this.flash-e*3.4),this.speed=Math.max(0,this.speed-e*2.6);const t=this.flash;this.flashEl.style.background=`rgba(${this.flashColor},${t})`,this.speedEl.style.opacity=(this.speed*.5).toFixed(3),this.speedEl.style.transform=`rotate(${Math.sin(this.time*20)*1.5}deg) scale(${1+this.speed*.05})`,this.damageEl.style.opacity=(this.damage*.85).toFixed(3)}}class A_{constructor(){this.ctx=null,this.ready=!1,this.muted=!1,this.master=null,this.musicGain=null,this.ambientGain=null,this.intensity=0,this.step=0,this.nextNote=0,this.timer=null,this.reverb=null,this.wet=null,this.noiseBuf=null,this._musicOn=!1,this.lastStepTime=0}async init(){if(this.ready)return;const e=window.AudioContext||window.webkitAudioContext;if(!e)return;try{this.ctx=new e,await this.ctx.resume()}catch{return}const t=this.ctx;this.master=t.createGain(),this.master.gain.value=this.muted?0:.82;const n=t.createDynamicsCompressor();n.threshold.value=-14,n.knee.value=18,n.ratio.value=5,n.attack.value=.004,n.release.value=.22,this.master.connect(n),n.connect(t.destination),this.reverb=t.createConvolver(),this.reverb.buffer=this._impulse(1.6,2.4),this.wet=t.createGain(),this.wet.gain.value=.28,this.reverb.connect(this.wet),this.wet.connect(this.master),this.noiseBuf=this._noiseBuffer(2),this.ambientGain=t.createGain(),this.ambientGain.gain.value=.5,this.ambientGain.connect(this.master),this.musicGain=t.createGain(),this.musicGain.gain.value=0,this.musicGain.connect(this.master);const s=t.createGain();s.gain.value=.35,this.musicGain.connect(s),s.connect(this.reverb),this._buildAmbient(),this.ready=!0,this._startScheduler()}_noiseBuffer(e){const t=this.ctx,n=Math.floor(t.sampleRate*e),s=t.createBuffer(1,n,t.sampleRate),r=s.getChannelData(0);let a=0;for(let o=0;o<n;o++){const c=Math.random()*2-1;a=a*.94+c*.06,r[o]=c*.55+a*2.2}return s}_impulse(e,t){const n=this.ctx,s=n.sampleRate,r=Math.floor(s*e),a=n.createBuffer(2,r,s);for(let o=0;o<2;o++){const c=a.getChannelData(o);for(let l=0;l<r;l++)c[l]=(Math.random()*2-1)*Math.pow(1-l/r,t)*.7}return a}_buildAmbient(){const e=this.ctx,t=e.createBufferSource();t.buffer=this.noiseBuf,t.loop=!0;const n=e.createBiquadFilter();n.type="lowpass",n.frequency.value=150,n.Q.value=.6;const s=e.createGain();s.gain.value=.12,t.connect(n),n.connect(s),s.connect(this.ambientGain),t.start();const r=e.createOscillator();r.type="sawtooth",r.frequency.value=120;const a=e.createBiquadFilter();a.type="lowpass",a.frequency.value=420;const o=e.createGain();o.gain.value=.012;const c=e.createOscillator();c.frequency.value=.37;const l=e.createGain();l.gain.value=.006,c.connect(l),l.connect(o.gain),r.connect(a),a.connect(o),o.connect(this.ambientGain),r.start(),c.start();const h=e.createOscillator();h.type="sine",h.frequency.value=42;const f=e.createGain();f.gain.value=.035,h.connect(f),f.connect(this.ambientGain),h.start(),this._ambientDrips()}_ambientDrips(){if(!this.ready)return;const e=4500+Math.random()*9e3;setTimeout(()=>{this.ready&&(this._drip(),this._ambientDrips())},e)}_drip(){if(!this.ctx)return;this.ctx.currentTime;const e=Math.random()*1.6-.8,t=900+Math.random()*900;this._osc("sine",t,t*.6,.09,.035,e,{reverb:.6}),this._noise(.05,"bandpass",2200,8,.02,e,{reverb:.4})}_panner(e=0){const t=this.ctx.createStereoPanner?this.ctx.createStereoPanner():null;return t&&(t.pan.value=Math.max(-1,Math.min(1,e)),t.connect(this.master)),t}_osc(e,t,n,s,r,a=0,{reverb:o=.2,filter:c=null,filterFreq:l=800}={}){if(!this.ready)return;const h=this.ctx,f=h.currentTime,u=h.createOscillator();u.type=e,u.frequency.setValueAtTime(Math.max(20,t),f),u.frequency.exponentialRampToValueAtTime(Math.max(20,n),f+s);const d=h.createGain();d.gain.setValueAtTime(1e-4,f),d.gain.exponentialRampToValueAtTime(Math.max(1e-4,r),f+.006),d.gain.exponentialRampToValueAtTime(1e-4,f+s);let p=u;if(c){const m=h.createBiquadFilter();m.type=c,m.frequency.value=l,p.connect(m),p=m}p.connect(d);const x=this._panner(a);if(x?d.connect(x):d.connect(this.master),o>0){const m=h.createGain();m.gain.value=o,d.connect(m),m.connect(this.reverb)}u.start(f),u.stop(f+s+.02)}_noise(e,t,n,s,r,a=0,{reverb:o=.15,sweepTo:c=null,attack:l=.004}={}){if(!this.ready)return;const h=this.ctx,f=h.currentTime,u=h.createBufferSource();u.buffer=this.noiseBuf,u.playbackRate.value=1;const d=h.createBiquadFilter();d.type=t,d.frequency.setValueAtTime(n,f),c&&d.frequency.exponentialRampToValueAtTime(Math.max(30,c),f+e),d.Q.value=s;const p=h.createGain();p.gain.setValueAtTime(1e-4,f),p.gain.exponentialRampToValueAtTime(Math.max(1e-4,r),f+l),p.gain.exponentialRampToValueAtTime(1e-4,f+e),u.connect(d),d.connect(p);const x=this._panner(a);if(x?p.connect(x):p.connect(this.master),o>0){const m=h.createGain();m.gain.value=o,p.connect(m),m.connect(this.reverb)}u.start(f,Math.random()*1.5),u.stop(f+e+.02)}sfx(e,t={}){if(!this.ready||this.muted)return;const n=t.pan||0,s=t.power||1;switch(e){case"punch":this._osc("sine",135,48,.11,.34*s,n,{reverb:.1}),this._noise(.07,"bandpass",780,1.2,.28*s,n,{reverb:.05}),this._noise(.03,"highpass",2600,.7,.1*s,n,{reverb:.05});break;case"heavy":this._osc("sine",110,34,.2,.5*s,n,{reverb:.22}),this._noise(.14,"lowpass",900,.8,.35*s,n,{reverb:.2}),this._noise(.05,"highpass",3200,.8,.12*s,n,{reverb:.15}),this._osc("triangle",320,180,.18,.08,n,{reverb:.4});break;case"whoosh":this._noise(.22,"bandpass",260,1.8,.18,n,{reverb:.1,sweepTo:1600});break;case"blade":this._noise(.24,"highpass",1500,1.2,.18,n,{reverb:.2,sweepTo:4200}),this._osc("triangle",1400,2600,.12,.035,n,{reverb:.3});break;case"parry":this._osc("triangle",2100,2050,.28,.13,n,{reverb:.6}),this._osc("sine",3150,3e3,.22,.06,n,{reverb:.5}),this._noise(.08,"highpass",5e3,.8,.12,n,{reverb:.4});break;case"block":this._osc("square",240,160,.08,.07,n,{reverb:.1}),this._noise(.06,"bandpass",1200,2,.1,n,{reverb:.1});break;case"step":this._noise(.055,"lowpass",320,.8,.055,n,{reverb:.02}),this._osc("sine",90,55,.05,.05,n,{reverb:.02});break;case"hurt":this._osc("sine",180,70,.22,.3,n,{reverb:.2}),this._noise(.16,"lowpass",700,1,.24,n,{reverb:.2});break;case"death":this._osc("sine",90,38,.5,.3,n,{reverb:.35}),this._noise(.4,"lowpass",500,.7,.22,n,{reverb:.4}),this._noise(.2,"highpass",2e3,.5,.05,n,{reverb:.3});break;case"slam":this._osc("sine",64,28,.55,.5,n,{reverb:.5}),this._noise(.35,"lowpass",420,.9,.4,n,{reverb:.5}),this._noise(.12,"highpass",2800,.8,.1,n,{reverb:.4});break;case"flicker":this._noise(.05,"bandpass",3400,4,.05,n,{reverb:.1}),this._osc("square",120,118,.06,.012,n,{reverb:.05});break;case"special":this._noise(.55,"bandpass",200,1.6,.16,n,{reverb:.4,sweepTo:4200,attack:.3}),this._osc("sine",55,130,.4,.2,n,{reverb:.4}),setTimeout(()=>{this.ready&&(this._osc("sine",120,30,.8,.5,n,{reverb:.6}),this._noise(.5,"lowpass",1400,.7,.3,n,{reverb:.6,sweepTo:120}),this._osc("triangle",520,90,.7,.1,n,{reverb:.7}))},380);break;case"execute":this._osc("sine",80,26,.8,.5,n,{reverb:.6}),this._noise(.3,"lowpass",800,.8,.3,n,{reverb:.4}),this._noise(.5,"highpass",1800,.6,.05,n,{reverb:.6,sweepTo:500});break;case"ui":this._osc("triangle",880,660,.06,.05,n,{reverb:.1});break;case"uiBig":this._osc("triangle",440,220,.2,.08,n,{reverb:.3}),this._noise(.2,"bandpass",900,1,.04,n,{reverb:.3});break;case"wave":this._osc("sine",48,36,1.1,.32,n,{reverb:.5}),this._noise(.9,"lowpass",260,.8,.18,n,{reverb:.5});break;case"win":this._osc("triangle",330,660,1.2,.1,n,{reverb:.7}),this._osc("sine",220,440,1.4,.08,n,{reverb:.7});break;case"lose":this._osc("sine",110,40,1.8,.25,n,{reverb:.6}),this._noise(1.2,"lowpass",300,.7,.12,n,{reverb:.5});break}}_startScheduler(){this.timer||(this.nextNote=this.ctx.currentTime+.2,this.timer=setInterval(()=>{if(!this.ready)return;const e=this.ctx.currentTime+.18;for(;this.nextNote<e;)this._scheduleStep(this.nextNote),this.nextNote+=.1875},60))}_scheduleStep(e){if(!this._musicOn||this.muted){this.step++;return}const t=this.step%16,n=this.intensity,s=this.ctx,r=Math.floor(this.step/16),a=l=>{const h=s.createOscillator();h.type="sine",h.frequency.setValueAtTime(58,e),h.frequency.exponentialRampToValueAtTime(28,e+.16);const f=s.createGain();f.gain.setValueAtTime(1e-4,e),f.gain.exponentialRampToValueAtTime(l,e+.005),f.gain.exponentialRampToValueAtTime(1e-4,e+.22),h.connect(f),f.connect(this.musicGain),h.start(e),h.stop(e+.25)},o=(l,h=3200)=>{const f=s.createBufferSource();f.buffer=this.noiseBuf;const u=s.createBiquadFilter();u.type="bandpass",u.frequency.value=h,u.Q.value=5;const d=s.createGain();d.gain.setValueAtTime(l,e),d.gain.exponentialRampToValueAtTime(1e-4,e+.06),f.connect(u),u.connect(d),d.connect(this.musicGain);const p=s.createGain();p.gain.value=.3,d.connect(p),p.connect(this.reverb),f.start(e,Math.random()),f.stop(e+.08)},c=l=>{const h=s.createOscillator();h.type="sine",h.frequency.setValueAtTime(95,e),h.frequency.exponentialRampToValueAtTime(42,e+.3);const f=s.createGain();f.gain.setValueAtTime(1e-4,e),f.gain.exponentialRampToValueAtTime(l,e+.01),f.gain.exponentialRampToValueAtTime(1e-4,e+.45),h.connect(f),f.connect(this.musicGain);const u=s.createGain();u.gain.value=.5,f.connect(u),u.connect(this.reverb),h.start(e),h.stop(e+.5)};if(t===0&&(a(.26+n*.08),c(.16+n*.1)),t===3&&a(.14),t===6&&a(.18),t===8&&c(.1+n*.06),t===10&&a(.12),t===13&&a(.16),(t===4||t===12)&&o(.035+n*.02,2600),n>.35&&(t===2||t===7||t===11||t===15)&&o(.025+n*.02,4200),n>.6&&t%2===1&&o(.012+n*.012,6200),t===0){const h=[41.2,43.65,38.89,36.71][r%4],f=s.createOscillator();f.type="sawtooth",f.frequency.value=h;const u=s.createBiquadFilter();u.type="lowpass",u.frequency.value=180,u.Q.value=3;const d=s.createGain();d.gain.setValueAtTime(1e-4,e),d.gain.exponentialRampToValueAtTime(.045+n*.03,e+.08),d.gain.exponentialRampToValueAtTime(1e-4,e+1.6),f.connect(u),u.connect(d),d.connect(this.musicGain),f.start(e),f.stop(e+1.7)}this.step++}startMusic(){this.ready&&(this._musicOn=!0,this.musicGain.gain.cancelScheduledValues(this.ctx.currentTime),this.musicGain.gain.setTargetAtTime(.55,this.ctx.currentTime,1.5))}stopMusic(){this.ready&&(this._musicOn=!1,this.musicGain.gain.setTargetAtTime(0,this.ctx.currentTime,.8))}setIntensity(e){this.intensity=Math.max(0,Math.min(1,e)),this.ready&&this._musicOn&&this.musicGain.gain.setTargetAtTime(.4+this.intensity*.35,this.ctx.currentTime,2)}setMuted(e){this.muted=e,this.ready&&this.master.gain.setTargetAtTime(e?0:.82,this.ctx.currentTime,.1)}toggleMuted(){return this.setMuted(!this.muted),this.muted}}const R_={KeyJ:"light",KeyZ:"light",KeyK:"heavy",KeyX:"heavy",KeyL:"block",KeyC:"block",Space:"dodge",ShiftLeft:"dodge",KeyQ:"special",KeyF:"execute",KeyE:"execute",Escape:"pause",KeyP:"pause"};class C_{constructor(){this.keys=new Set,this.pressed=new Set,this.blockHeld=!1,this.move={x:0,y:0},this.touchMove={x:0,y:0},this.isTouch=("ontouchstart"in window||navigator.maxTouchPoints>0)&&window.innerWidth<1200,new URLSearchParams(location.search).get("touch")==="1"&&(this.isTouch=!0),this.enabled=!1,this.stickId=null,this.stickOrigin={x:0,y:0},this.stickRadius=48,this._bindKeyboard(),this._bindTouch(),this.isTouch&&document.body.classList.add("touch")}_bindKeyboard(){window.addEventListener("keydown",e=>{if((e.code==="Space"||e.code.startsWith("Arrow"))&&e.preventDefault(),e.repeat)return;this.keys.add(e.code);const t=R_[e.code];t&&this.pressed.add(t),e.code==="Enter"&&!this.enabled&&this.pressed.add("confirm")},{passive:!1}),window.addEventListener("keyup",e=>{this.keys.delete(e.code)}),window.addEventListener("blur",()=>{this.keys.clear(),this.blockHeld=!1})}_bindTouch(){const e=document.getElementById("stick-zone"),t=document.getElementById("stick-knob");if(e&&t){const n=(r,a)=>{t.style.transform=`translate(${r}px, ${a}px)`};e.addEventListener("pointerdown",r=>{if(this.stickId!==null)return;this.stickId=r.pointerId,e.setPointerCapture?.(r.pointerId);const a=e.getBoundingClientRect();this.stickOrigin.x=a.left+a.width/2,this.stickOrigin.y=a.top+a.height/2,this._updateStick(r.clientX,r.clientY,n)}),e.addEventListener("pointermove",r=>{r.pointerId===this.stickId&&this._updateStick(r.clientX,r.clientY,n)});const s=r=>{r.pointerId===this.stickId&&(this.stickId=null,this.touchMove.x=0,this.touchMove.y=0,n(0,0))};e.addEventListener("pointerup",s),e.addEventListener("pointercancel",s),e.addEventListener("lostpointercapture",s),this._setKnob=n}document.querySelectorAll(".tbtn").forEach(n=>{const s=n.dataset.act;n.addEventListener("pointerdown",a=>{a.preventDefault(),n.setPointerCapture?.(a.pointerId),n.classList.add("pressed"),s==="block"?(this.blockHeld=!0,this._touchBlock=!0):this.pressed.add(s)});const r=a=>{n.classList.remove("pressed"),s==="block"&&(this.blockHeld=!1,this._touchBlock=!1)};n.addEventListener("pointerup",r),n.addEventListener("pointercancel",r),n.addEventListener("lostpointercapture",r)})}_updateStick(e,t,n){let s=e-this.stickOrigin.x,r=t-this.stickOrigin.y;const a=Math.hypot(s,r);a>this.stickRadius&&(s=s/a*this.stickRadius,r=r/a*this.stickRadius),n(s,r),this.touchMove.x=s/this.stickRadius,this.touchMove.y=-r/this.stickRadius}update(){let e=0,t=0;(this.keys.has("KeyW")||this.keys.has("ArrowUp"))&&(t+=1),(this.keys.has("KeyS")||this.keys.has("ArrowDown"))&&(t-=1),(this.keys.has("KeyD")||this.keys.has("ArrowRight"))&&(e+=1),(this.keys.has("KeyA")||this.keys.has("ArrowLeft"))&&(e-=1);const n=Math.hypot(e,t);n>1&&(e/=n,t/=n),Math.hypot(this.touchMove.x,this.touchMove.y)>.12?(this.move.x=this.touchMove.x,this.move.y=this.touchMove.y):(this.move.x=e,this.move.y=t);const r=this.keys.has("KeyL")||this.keys.has("KeyC");return this.blockHeld=r||!!this._touchBlock,this.move}get block(){return this.blockHeld}consume(e){return this.pressed.has(e)?(this.pressed.delete(e),!0):!1}endFrame(){this.pressed.clear()}clear(){this.pressed.clear(),this.keys.clear(),this.blockHeld=!1,this.touchMove.x=0,this.touchMove.y=0,this._setKnob?.(0,0)}}class L_{constructor(e={}){this.cb=e,this.selected="lin",this.menuOpen=!0,this.bannerTimer=null,this.toastTimer=null,this.hintTimer=null,this.lastCombo=0,this.lastHp=100,this.el={menu:document.getElementById("menu"),hud:document.getElementById("hud"),pause:document.getElementById("pause"),gameover:document.getElementById("gameover"),victory:document.getElementById("victory"),loading:document.getElementById("loading"),style:document.getElementById("hud-style"),name:document.getElementById("hud-name"),hpFill:document.getElementById("hp-fill"),hpChip:document.getElementById("hp-chip"),flowFill:document.getElementById("flow-fill"),flowReady:document.getElementById("flow-ready"),waveNum:document.getElementById("wave-num"),hostiles:document.getElementById("hostile-num"),score:document.getElementById("score"),rank:document.getElementById("rank-badge").querySelector("b"),combo:document.getElementById("combo"),comboNum:document.getElementById("combo-num"),comboMeter:document.getElementById("combo-meter"),comboTag:document.getElementById("combo-tag"),prompt:document.getElementById("execute-prompt"),banner:document.getElementById("wave-banner"),bannerKicker:document.getElementById("banner-kicker"),bannerTitle:document.getElementById("banner-title"),bannerSub:document.getElementById("banner-sub"),toast:document.getElementById("toast"),hints:document.getElementById("desktop-hints"),touchExec:document.querySelector(".tbtn-exec"),muteBtn:document.getElementById("mute-btn"),qualityBtn:document.getElementById("quality-btn"),deathStats:document.getElementById("death-stats"),victoryStats:document.getElementById("victory-stats"),finalRank:document.getElementById("final-rank")},this._bind()}_bind(){document.querySelectorAll(".fighter-card").forEach(e=>{e.addEventListener("click",()=>{this.select(e.dataset.char),this.cb.onSelect?.(e.dataset.char)})}),document.getElementById("start-btn").addEventListener("click",()=>{this.menuOpen&&this.cb.onStart?.(this.selected)}),document.getElementById("resume-btn").addEventListener("click",()=>this.cb.onResume?.()),document.getElementById("restart-btn").addEventListener("click",()=>this.cb.onRestart?.()),document.getElementById("quit-btn").addEventListener("click",()=>this.cb.onQuit?.()),document.getElementById("retry-btn").addEventListener("click",()=>this.cb.onRestart?.()),document.getElementById("again-btn").addEventListener("click",()=>this.cb.onRestart?.()),document.getElementById("death-title-btn").addEventListener("click",()=>this.cb.onQuit?.()),document.getElementById("victory-title-btn").addEventListener("click",()=>this.cb.onQuit?.()),this.el.muteBtn.addEventListener("click",()=>{const e=this.cb.onMute?.();this.el.muteBtn.textContent=`SOUND: ${e?"OFF":"ON"}`}),this.el.qualityBtn.addEventListener("click",()=>{const e=this.cb.onQuality?.();e&&(this.el.qualityBtn.textContent=`QUALITY: ${e.toUpperCase()}`)})}setLoadingDone(){this.el.loading.classList.add("done"),setTimeout(()=>this.el.loading.classList.add("hidden"),900)}select(e){this.selected=e,document.querySelectorAll(".fighter-card").forEach(t=>{const n=t.dataset.char===e;t.classList.toggle("selected",n),t.setAttribute("aria-pressed",n?"true":"false")}),document.documentElement.style.setProperty("--accent",e==="kenji"?"var(--red)":"var(--cyan)")}beginGame(){this.menuOpen=!1,this.el.menu.classList.add("leaving"),setTimeout(()=>{this.el.menu.classList.add("hidden"),this.el.menu.classList.remove("leaving")},720),this.el.hud.classList.remove("hidden"),this.hintTimer&&clearTimeout(this.hintTimer),this.el.hints.classList.remove("fade"),this.hintTimer=setTimeout(()=>this.el.hints.classList.add("fade"),9e3)}showMenu(){this.menuOpen=!0,this.el.menu.classList.remove("hidden","leaving"),this.el.hud.classList.add("hidden"),this.hideModals(),this.el.hints.classList.remove("fade"),this.showExecute(!1)}showHUD(e){this.el.hud.classList.toggle("hidden",!e)}hideModals(){this.el.pause.classList.add("hidden"),this.el.gameover.classList.add("hidden"),this.el.victory.classList.add("hidden")}showPause(e){this.el.pause.classList.toggle("hidden",!e)}setFighter(e){const t=e==="lin";this.el.style.textContent=t?"WING CHUN":"KARATE",this.el.name.textContent=t?"LIN WEI":"KENJI SATO",document.documentElement.style.setProperty("--accent",t?"var(--cyan)":"var(--red)")}setHealth(e,t){const n=Math.max(0,Math.min(100,e/t*100));this.el.hpFill.style.width=`${n}%`,this.el.hpChip.style.width=`${n}%`,n<30?this.el.hpFill.style.background="linear-gradient(90deg,#ff4d3d,#ff8a7a)":this.el.hpFill.style.background="linear-gradient(90deg,#e7e2d4,#fff)"}setFlow(e){const t=Math.max(0,Math.min(100,e));this.el.flowFill.style.width=`${t}%`;const n=t>=100;this.el.flowReady.classList.toggle("on",n),this.el.touchExec?.classList.toggle("ready",n),document.querySelector(".tbtn-flow")?.classList.toggle("ready",n)}setWave(e,t,n){this.el.waveNum.textContent=String(e).padStart(2,"0"),this.el.hostiles.textContent=String(n).padStart(2,"0"),this.el.hostiles.classList.toggle("hot",n>0);const s=document.querySelector(".wave-total");s&&(s.textContent=`/ ${String(t).padStart(2,"0")}`)}setScore(e){this.el.score.textContent=bo(e)}setRank(e){this.el.rank.textContent=e}setCombo(e,t=0,n="FLOW"){if(e<=1){this.el.combo.classList.add("hidden"),this.lastCombo=0;return}this.el.combo.classList.remove("hidden"),e!==this.lastCombo&&(this.el.comboNum.textContent=String(e),this.el.combo.classList.remove("pop"),this.el.combo.offsetWidth,this.el.combo.classList.add("pop"),this.lastCombo=e),this.el.comboMeter.style.transform=`scaleX(${Math.max(.05,t)})`,this.el.comboTag.textContent=n}showExecute(e){this.el.prompt.classList.toggle("hidden",!e),this.el.touchExec?.classList.toggle("show",e)}banner(e,t,n,s=2400){this.bannerTimer&&clearTimeout(this.bannerTimer),this.el.bannerKicker.textContent=e,this.el.bannerTitle.textContent=t,this.el.bannerSub.textContent=n,this.el.banner.classList.remove("hidden","out"),this.el.banner.offsetWidth,this.el.banner.style.animation="none",this.el.banner.offsetWidth,this.el.banner.style.animation="",this.bannerTimer=setTimeout(()=>{this.el.banner.classList.add("out"),this.bannerTimer=setTimeout(()=>{this.el.banner.classList.add("hidden"),this.el.banner.classList.remove("out")},450)},s)}hideBanner(){this.bannerTimer&&clearTimeout(this.bannerTimer),this.el.banner.classList.add("hidden")}toast(e,t=1600){this.toastTimer&&clearTimeout(this.toastTimer),this.el.toast.textContent=e,this.el.toast.classList.remove("hidden","out"),this.el.toast.offsetWidth,this.toastTimer=setTimeout(()=>{this.el.toast.classList.add("out"),this.toastTimer=setTimeout(()=>{this.el.toast.classList.add("hidden"),this.el.toast.classList.remove("out")},420)},t)}showGameOver(e){this.el.deathStats.innerHTML=this._statsHTML(e),this.el.gameover.classList.remove("hidden")}showVictory(e,t){this.el.victoryStats.innerHTML=this._statsHTML(e),this.el.finalRank.textContent=t,this.el.victory.classList.remove("hidden")}_statsHTML(e){return`
      <div><span>WAVES CLEARED</span><b>${e.waves}</b></div>
      <div><span>HOSTILES DOWN</span><b>${e.kills}</b></div>
      <div><span>BEST COMBO</span><b>${e.maxCombo}</b></div>
      <div><span>EXECUTIONS</span><b>${e.executions}</b></div>
      <div><span>SCORE</span><b>${bo(e.score)}</b></div>
      <div><span>TIME</span><b>${e.time}</b></div>
    `}setQuality(e){this.el.qualityBtn.textContent=`QUALITY: ${e.toUpperCase()}`}setMuted(e){this.el.muteBtn.textContent=`SOUND: ${e?"OFF":"ON"}`}}const os=6,Zh=2.7,zr=2.26,Gr=17.1,P_=[{name:"THE CORRIDOR",sub:"FOUR HOSTILES INBOUND",thug:4,blade:0,brute:0},{name:"BAD SIGNAL",sub:"FIVE HOSTILES · BLADES IN THE FOG",thug:3,blade:2,brute:0},{name:"NO VACANCY",sub:"SIX HOSTILES · ONE HEAVY",thug:3,blade:2,brute:1},{name:"THE LONG HALL",sub:"SEVEN HOSTILES · STEEL AND BONE",thug:3,blade:3,brute:1},{name:"RED SHIFT",sub:"NINE HOSTILES · NO MERCY",thug:4,blade:4,brute:1},{name:"THE RED HOUR",sub:"TEN HOSTILES · SURVIVE THE HOUR",thug:4,blade:4,brute:2}],Ko={lin:{speed:3.12,hp:100},kenji:{speed:2.94,hp:100}},Os={thug:{hp:34,speed:1.56,damage:8,range:1.46,attack:"punch",cooldown:[1.15,2.1],radius:.37,score:120,mass:1},blade:{hp:30,speed:1.78,damage:13,range:1.86,attack:"swing",cooldown:[1.35,2.55],radius:.39,score:170,mass:.9},brute:{hp:82,speed:1.12,damage:17,range:1.68,attack:"smash",cooldown:[2,3.3],radius:.5,score:320,mass:1.5}},I_={duration:.36,hands:"fist",frames:[{t:0,pose:{}},{t:.07,pose:Cc},{t:.22,pose:Cc},{t:.36,pose:{}}]},D_=document.getElementById("game"),zn=new o_({canvas:D_,antialias:!0,powerPreference:"high-performance",alpha:!1});zn.outputColorSpace=ln;zn.toneMapping=Ao;zn.toneMappingExposure=1.08;zn.setClearColor(329480,1);const _n=new dd,Nt=new vn(58,1,.1,100),kt=new b_(_n,zn);as.init(kt.tex.shadow);const Dt=new E_(_n,kt),$e=new T_(Nt,kt),tt=new w_,rt=new A_,Tt=new C_,L={mode:"menu",prevMode:"playing",char:"lin",wave:0,waveActive:!1,startTimer:0,nextWaveTimer:0,victoryTimer:0,spawnQueue:[],spawnTimer:0,activeAttacks:0,score:0,kills:0,executions:0,combo:0,maxCombo:0,comboTimer:0,elapsed:0,realElapsed:0,menuTime:0,slowTimer:0,slowScale:1,letterboxTimer:0,deathTimer:0,quality:"high",hudTimer:0,lastHud:{}},A={model:null,position:new I(0,0,0),yaw:0,hp:100,maxHp:100,flow:0,blocking:!1,blockStart:0,action:null,queuedLight:!1,invuln:0,dodgeCd:0,hurtPulse:0,dash:new I,knock:new I,speed:0,dead:!1},Sn=[],Li={};let N_=0;const Hr=new I,Jo=new I,Eo=new I,Ge=new L_({onSelect:i=>{L.char=i,$o();const e=Li[i];e&&e.flash(16777215,.35),rt.sfx("ui")},onStart:i=>To(i),onResume:()=>Jh(),onRestart:()=>To(L.char||Ge.selected),onQuit:()=>O_(),onMute:()=>rt.toggleMuted(),onQuality:()=>k_()});kt.onFlicker=i=>{if(L.mode!=="playing"&&L.mode!=="dying")return;const e=it((i-A.position.z)/12,-.7,.7);rt.sfx("flicker",{pan:e}),$e.addTrauma(.025)};kt.onShutterSlam=()=>{L.mode!=="playing"&&L.mode!=="dying"||(rt.sfx("slam"),$e.addTrauma(.32),tt.hit("255,170,120",.08))};function U_(){for(const i of["lin","kenji"]){const e=new as(i,{seed:i==="lin"?17:29});e.group.visible=!1,_n.add(e.group),Li[i]=e}$o()}function $o(){const i=Li.lin,e=Li.kenji;i&&(i.group.position.set(-.08,0,1.35),i.group.rotation.y=.04,i.group.visible=L.mode==="menu"&&L.char==="lin"),e&&(e.group.position.set(.24,0,1.35),e.group.rotation.y=.1,e.group.visible=L.mode==="menu"&&L.char==="kenji")}function To(i){const e=i==="lin"||i==="kenji"?i:L.char||"lin";L.char=e,L.mode="playing",L.prevMode="playing",L.wave=0,L.waveActive=!1,L.startTimer=1.15,L.nextWaveTimer=0,L.victoryTimer=0,L.spawnQueue=[],L.spawnTimer=0,L.activeAttacks=0,L.score=0,L.kills=0,L.executions=0,L.combo=0,L.maxCombo=0,L.comboTimer=0,L.elapsed=0,L.realElapsed=0,L.slowTimer=0,L.slowScale=1,L.letterboxTimer=0,L.deathTimer=0,L.lastHud={},Kh(),F_();for(const n of["lin","kenji"])Li[n].group.visible=!1;Ge.hideModals(),Ge.beginGame(),Ge.setFighter(e),Ge.setHealth(A.hp,A.maxHp),Ge.setFlow(0),Ge.setWave(1,os,0),Ge.setScore(0),Ge.setCombo(0),Ge.setRank("C"),Ge.setQuality(L.quality),Ge.setMuted(rt.muted),Ge.showExecute(!1),Ge.hideBanner(),document.getElementById("touch-ui").classList.toggle("hidden",!Tt.isTouch),kt.setMenuMode(!1),kt.setShutters(!1,!0),tt.setLetterbox(!1),tt.setDamage(0),tt.flash=0,tt.speed=0,Nt.fov=58,Nt.updateProjectionMatrix(),$e.yaw=0,$e.zoom=0,$e.zoomTarget=0,$e.trauma=0,$e.fovKick=0,$e.fov=58,$e.lockTarget=null,$e.snapTo(A),Tt.enabled=!0,Tt.clear(),rt.init().then(()=>{L.mode!=="menu"&&(rt.startMusic(),rt.setIntensity(.22))}).catch(()=>{})}function Kh(){A.model&&(_n.remove(A.model.group),A.model.dispose(),A.model=null);for(const i of Sn)Qh(i);Sn.length=0,A.action=null,A.dead=!1,A.position.set(0,0,0),A.dash.set(0,0,0),A.knock.set(0,0,0),A.flow=0,A.invuln=0,A.dodgeCd=0,A.hurtPulse=0,A.blocking=!1,A.queuedLight=!1,A.yaw=0,A.hp=Ko[L.char]?.hp||100,A.maxHp=A.hp}function F_(){const i=new as(L.char,{seed:L.char==="lin"?13:31});i.group.position.set(0,0,0),i.group.rotation.y=0,_n.add(i.group),A.model=i,A.position.set(0,0,0),A.yaw=0,A.hp=Ko[L.char]?.hp||100,A.maxHp=A.hp,A.flow=0,A.blocking=!1,A.blockStart=0,A.action=null,A.queuedLight=!1,A.invuln=0,A.dodgeCd=0,A.hurtPulse=0,A.dash.set(0,0,0),A.knock.set(0,0,0),A.speed=0,A.dead=!1,i.setStance(L.char==="lin"?"wingchun":"karate")}function O_(){L.mode="menu",L.prevMode="menu",Kh(),L.char=Ge.selected,L.combo=0,L.comboTimer=0,L.score=0,L.wave=0,L.waveActive=!1,L.nextWaveTimer=0,L.victoryTimer=0,L.letterboxTimer=0;for(const i of["lin","kenji"]){const e=Li[i];e.group.visible=i===L.char,e.dead=!1,e.deathT=0,e.body.rotation.set(0,0,0),e.body.position.set(0,0,0),e.stopAction()}$o(),Ge.showMenu(),Ge.hideBanner(),Ge.showExecute(!1),Ge.showPause(!1),document.getElementById("touch-ui").classList.add("hidden"),kt.setMenuMode(!0),kt.setShutters(!1,!0),tt.setLetterbox(!1),tt.setDamage(0),tt.flash=0,tt.speed=0,Nt.fov=50,Nt.updateProjectionMatrix(),$e.lockTarget=null,rt.stopMusic(),Tt.enabled=!1,Tt.clear()}function B_(){L.mode!=="playing"&&L.mode!=="dying"||(L.prevMode=L.mode,L.mode="paused",Ge.showPause(!0),document.getElementById("touch-ui").classList.add("hidden"),Tt.clear())}function Jh(){L.mode==="paused"&&(L.mode=L.prevMode==="dying"?"dying":"playing",Ge.showPause(!1),document.getElementById("touch-ui").classList.toggle("hidden",!Tt.isTouch),Tt.clear())}function k_(){return L.quality=L.quality==="high"?"low":"high",$h(),Ge.setQuality(L.quality),L.quality}function $h(){const i=L.quality==="high"?Tt.isTouch?1.8:2:1;if(zn.setPixelRatio(Math.min(window.devicePixelRatio||1,i)),zn.setSize(window.innerWidth,window.innerHeight),kt.dust&&(kt.dust.visible=L.quality==="high"),kt.cones)for(const e of kt.cones)e.visible=L.quality==="high";Dt.embers&&(Dt.embers.points.visible=L.quality==="high")}function Fc(i){const e=P_[i-1];e&&(L.wave=i,L.waveActive=!0,L.nextWaveTimer=0,L.victoryTimer=0,L.spawnQueue=z_(e),L.spawnTimer=.42,L.activeAttacks=0,Ge.setWave(i,os,L.spawnQueue.length),Ge.banner(`WAVE ${String(i).padStart(2,"0")}`,e.name,e.sub,2600),rt.sfx("wave"),rt.setIntensity(.22+i*.1),kt.setShutters(!1),$e.addTrauma(.16),tt.speedLines(.25))}function z_(i){const e=[];for(let t=0;t<i.thug;t++)e.push("thug");for(let t=0;t<i.blade;t++)e.push("blade");for(let t=0;t<i.brute;t++)e.push("brute");for(let t=e.length-1;t>0;t--){const n=Math.floor(Math.random()*(t+1));[e[t],e[n]]=[e[n],e[t]]}return e}function G_(i){const e=Os[i],t=1+(L.wave-1)*.13,n=.72+(L.wave-1)*.085,s=new as(i,{seed:Math.floor(Re(1,99999))});let r=Fs(.5)?1:-1,a=r*Re(17.9,19.3);Math.abs(a-A.position.z)<7.5&&(r*=-1,a=r*Re(17.9,19.3));const o=Re(-1.65,1.65),c=Math.atan2(A.position.x-o,A.position.z-a);s.group.position.set(o,0,a),s.group.rotation.y=c,_n.add(s.group);const l={id:++N_,kind:i,model:s,position:new I(o,0,a),yaw:c,hp:e.hp*t,maxHp:e.hp*t,speed:e.speed*(1+(L.wave-1)*.018),damage:e.damage*n,attackRange:e.range,attackName:e.attack,attackCd:Re(.5,1.6),state:"approach",stateTimer:0,spawnGrace:.7,strafeDir:Fs(.5)?1:-1,strafePhase:Re(0,At),knock:new I,attacking:!1,hasToken:!1,attackHitDone:!1,deathTimer:0,alive:!0,executable:!1,seed:Re(0,100),bar:H_(i),barShow:0};Sn.push(l),Dt.dustPuff(Hr.set(o,.1,a),12,1.4),Dt.ring(Hr.set(o,.9,a),{color:16734778,scale:.5,life:.3}),rt.sfx("step",{pan:it((o-A.position.x)/3,-1,1)})}function H_(i){const e=new Gt,t=.9,n=new pi({color:329222,transparent:!0,opacity:.62,depthWrite:!1,depthTest:!1,fog:!1}),s=new xt(new Jt(t+.035,.075),n),r=new Jt(t,.045);r.translate(t/2,0,0);const a=new pi({color:i==="brute"?16747069:16726831,transparent:!0,opacity:.96,depthWrite:!1,depthTest:!1,fog:!1}),o=new xt(r,a);return o.position.set(-t/2,0,.002),s.renderOrder=18,o.renderOrder=19,e.add(s,o),e.visible=!1,_n.add(e),{group:e,fill:o,width:t,back:s,backMat:n,fillMat:a}}function Qh(i){i&&(i.bar?.group&&(_n.remove(i.bar.group),i.bar.group.traverse(e=>{e.isMesh&&(e.geometry?.dispose?.(),e.material?.dispose?.())})),i.model&&(_n.remove(i.model.group),i.model.dispose()),i.hasToken&&hs(i))}function Qo(){let i=0;for(const e of Sn)e.alive&&i++;return i}function V_(){return Qo()+L.spawnQueue.length}function W_(){return Math.min(10,4+L.wave)}function X_(i){if(!L.waveActive||L.spawnQueue.length===0)return;if(L.spawnTimer>0){L.spawnTimer-=i;return}if(Qo()>=W_()){L.spawnTimer=.2;return}const e=L.spawnQueue.shift();G_(e),L.spawnTimer=Re(.24,.5)}function Y_(i){if(!A.model)return;if(A.invuln=Math.max(0,A.invuln-i),A.dodgeCd=Math.max(0,A.dodgeCd-i),A.hurtPulse=Math.max(0,A.hurtPulse-i*2.4),A.dead){A.model.update(i,{time:L.elapsed,speed:0}),A.model.group.position.set(A.position.x,0,A.position.z),A.model.group.rotation.y=A.yaw;return}const e=Tt.move;let t=e.x,n=e.y,s=Math.hypot(t,n);s>1&&(t/=s,n/=s,s=1);const r=$e.yaw,a=Math.sin(r),o=Math.cos(r),c=Math.cos(r),l=-Math.sin(r);let h=c*t+a*n,f=l*t+o*n;const u=Math.hypot(h,f),d=u>.08,p=Tt.block&&!A.action;p&&!A.blocking&&(A.blockStart=L.elapsed),A.blocking=p,Tt.consume("dodge")&&A.dodgeCd<=0&&!A.action&&q_(h,f,u);const x=eu();if(Tt.consume("execute")&&x&&!A.action&&ix(x),A.action)A.action.kind==="attack"&&A.action.name.startsWith("light")?Tt.consume("light")&&(A.queuedLight=!0):(Tt.consume("light"),Tt.consume("heavy"),Tt.consume("special"));else{if(Tt.consume("special")&&(A.flow>=100?ws("special"):(Ge.toast("FLOW NOT READY",900),rt.sfx("ui"))),Tt.consume("heavy")&&!A.action){const v=L.combo>=2?L.char==="lin"?"sweep":"axe":"heavy";ws(v)}Tt.consume("light")&&!A.action&&ws("light1")}let m=A.yaw;if(A.action&&A.action.kind==="attack"){const v=A.action.target||jh(A.action.meta);v&&v.alive&&(m=Math.atan2(v.position.x-A.position.x,v.position.z-A.position.z))}else if(d&&!A.blocking)m=Math.atan2(h,f);else if(!A.action){const v=jo(4.4,!0,1.05);v&&(m=Math.atan2(v.position.x-A.position.x,v.position.z-A.position.z))}A.yaw=Ei(A.yaw,m,A.action?16:11,i);let g=Ko[L.char]?.speed||3;if(A.blocking&&(g*=.48),A.action&&(g*=A.action.kind==="dodge"?0:.12),d&&!A.action?(A.position.x+=h/u*g*i,A.position.z+=f/u*g*i,A.speed=g):A.speed=0,A.position.x+=(A.dash.x+A.knock.x)*i,A.position.z+=(A.dash.z+A.knock.z)*i,A.dash.multiplyScalar(Math.exp(-8.5*i)),A.knock.multiplyScalar(Math.exp(-6.5*i)),A.position.x=it(A.position.x,-zr,zr),A.position.z=it(A.position.z,-Gr,Gr),A.action&&A.action.meta&&!A.action.hitDone){const v=A.action.meta;A.model.actionTime>=v.hitAt&&(A.action.hitDone=!0,K_(A.action))}A.model.group.position.set(A.position.x,0,A.position.z),A.model.group.rotation.y=A.yaw,A.model.update(i,{time:L.elapsed,speed:A.speed,blocking:A.blocking})}function q_(i,e,t){let n=i,s=e;t<.1?(n=-Math.sin(A.yaw),s=-Math.cos(A.yaw)):(n/=t,s/=t),A.yaw=Math.atan2(n,s),A.dash.x=n*9.2,A.dash.z=s*9.2,A.invuln=Math.max(A.invuln,.34),A.dodgeCd=.72,A.flow=Math.max(0,A.flow-8),A.blocking=!1;const r={kind:"dodge",name:"dodge",meta:null,hitDone:!0,target:null,finisher:!1};A.action=r,A.model.play(I_,{speed:1,onDone:()=>{A.action===r&&(A.action=null)}});const a=A.model.spawnGhost(_n,9234943,.2);Dt.addGhost(a),Dt.dustPuff(Hr.set(A.position.x,.06,A.position.z),9,1.1),tt.speedLines(.55),$e.kickFov(2.5),$e.addTrauma(.08),rt.sfx("whoosh",{pan:0})}function ws(i,e={}){if(A.dead||!A.model)return;const t=qh[L.char],n=Zo[L.char],s=t?.[i],r=n?.[i];if(!s||!r)return;let o=e.finisherTarget||null;o?A.yaw=Math.atan2(o.position.x-A.position.x,o.position.z-A.position.z):(o=jh(r),o&&(A.yaw=Math.atan2(o.position.x-A.position.x,o.position.z-A.position.z))),A.blocking=!1,A.queuedLight=!1;const c={kind:r.finisher?"finisher":"attack",name:i,clip:s,meta:r,hitDone:!1,target:o,finisher:!!r.finisher,started:L.elapsed};A.action=c;const l=r.lunge||0;if(A.dash.x+=Math.sin(A.yaw)*l*2.35,A.dash.z+=Math.cos(A.yaw)*l*2.35,i==="special"){A.flow=0,tt.setLetterbox(!0),tt.speedLines(1),$e.kickFov(8),$e.punchIn(.55),$e.addTrauma(.12),ls(.55,.32),rt.sfx("special");const h=A.model.spawnGhost(_n,9234943,.2);Dt.addGhost(h),Ge.toast("FLOW BREAK",900)}else if(i==="finisher"){tt.setLetterbox(!0),tt.speedLines(.8),$e.punchIn(.95),$e.kickFov(7),ls(.45,.85),rt.sfx("execute");const h=A.model.spawnGhost(_n,16734778,.18);Dt.addGhost(h)}else i==="heavy"||i==="sweep"||i==="axe"?(tt.speedLines(.32),$e.kickFov(2.5),rt.sfx("whoosh",{pan:0,power:1.4})):rt.sfx("whoosh",{pan:0,power:.7});A.model.play(s,{speed:1,onDone:()=>{A.action===c&&Z_(c)}})}function Z_(i){if(A.action=null,i.finisher?(tt.setLetterbox(!1),A.invuln=Math.max(A.invuln,.35),L.mode==="playing"&&Ge.toast("CLEAN",700)):i.name==="special"&&L.letterboxTimer<=0&&tt.setLetterbox(!1),i.kind==="attack"&&i.name.startsWith("light")&&A.queuedLight){const e=i.meta?.next;if(A.queuedLight=!1,e){ws(e);return}}A.queuedLight=!1}function jo(i=5,e=!1,t=Math.PI){let n=null,s=1/0;const r=Math.sin(A.yaw),a=Math.cos(A.yaw);for(const o of Sn){if(!o.alive)continue;const c=o.position.x-A.position.x,l=o.position.z-A.position.z,h=Math.hypot(c,l);h>i||h<.001||e&&(c*r+l*a)/h<Math.cos(t)||h<s&&(n=o,s=h)}return n}function jh(i){return i?jo(i.range+1.65,!0,Math.min(Math.PI,i.arc*.5+.7)):null}function eu(){if(A.dead||A.action)return null;let i=null,e=1/0;for(const t of Sn){if(!t.alive||t.state==="execute")continue;const n=Math.hypot(t.position.x-A.position.x,t.position.z-A.position.z);n>2.45||!(t.hp<=t.maxHp*.24||t.state==="stagger")||n<e&&(i=t,e=n)}return i}function K_(i){const e=i.meta;if(!e)return;const t=Math.sin(A.yaw),n=Math.cos(A.yaw),s=Math.cos(Math.min(Math.PI,e.arc*.5));let r=0;if(i.finisher&&i.target&&i.target.alive){const a=i.target,o=a.position.x-A.position.x,c=a.position.z-A.position.z,l=Math.hypot(o,c)||1;Oc(a,e,Eo.set(o/l,0,c/l),!0),r++}else for(const a of Sn){if(!a.alive)continue;const o=a.position.x-A.position.x,c=a.position.z-A.position.z,l=Math.hypot(o,c);if(l>e.range+a.radius||(l>.001?(o*t+c*n)/l:1)<s)continue;const f=Eo.set(o/(l||1),0,c/(l||1));Oc(a,e,f,!1),r++}r>0&&(e.special||i.finisher?($e.addTrauma(.55),$e.kickFov(9),$e.punchIn(.7),tt.speedLines(1),tt.hit("255,240,210",.22),Dt.specialBurst(Hr.set(A.position.x,1,A.position.z),10479871,{scale:4.4,power:1.3}),ls(.4,.36)):e.damage>=20?($e.addTrauma(.26),$e.kickFov(5),tt.hit("255,230,190",.1),ls(.5,.12)):($e.addTrauma(.12),$e.kickFov(2),tt.hit("255,235,200",.05)),rt.sfx(e.damage>=20?"heavy":"punch",{pan:0,power:it(e.damage/20,.7,1.5)}))}function Oc(i,e,t,n){if(!i.alive)return;const s=n?9999:e.damage*Re(.9,1.1);i.hp-=s,i.model.flash(n?16726831:16769200,n?1.5:1),i.model.hitReaction(1,Re(-.35,.35),.7+Math.min(1.6,e.damage/30));const r=(e.knock||1)*.85;i.knock.x+=t.x*r,i.knock.z+=t.z*r,i.hp>0&&(i.hasToken&&hs(i),i.state="stagger",i.stateTimer=Math.max(i.stateTimer,(e.stun||.25)+(e.knockdown?.55:0)),i.attackCd=Math.max(i.attackCd,i.stateTimer+.35),i.executable=i.hp<=i.maxHp*.24,i.barShow=2.4,i.model.stopAction());const a=i.model.chestWorld(Jo),o=it(e.damage/20,.55,2.6);Dt.hit(a,t,{power:o,color:n?16726831:16767392,blood:!0,flashScale:n?2.6:1.2,shake:o*.2}),(e.special||n)&&Dt.specialBurst(a,n?16726831:10479871,{scale:n?4.2:3.2,power:1.4}),n&&Dt.spawnDecal(i.position,2),J_(1),A.flow=it(A.flow+2.5+Math.min(8,e.damage*.18),0,100),L.score+=Math.round(e.damage*1.4*(1+L.combo*.06)),i.hp<=0?$_(i,n):rt.sfx(e.damage>=20?"heavy":"punch",{pan:it((i.position.x-A.position.x)/2.6,-1,1)})}function J_(i=1){L.combo+=i,L.comboTimer=Zh,L.maxCombo=Math.max(L.maxCombo,L.combo),L.combo>=3&&(L.score+=Math.round(12*L.combo))}function $_(i,e){if(!i.alive)return;i.alive=!1,i.state="dead",i.deathTimer=0,i.executable=!1,i.bar.group.visible=!1,i.hasToken&&hs(i),i.model.stopAction(),i.model.setDead(Fs(.5)?1:-1),i.model.flash(e?16726831:16739146,1.3);const t=Os[i.kind];L.kills++;const n=1+L.combo*.04;L.score+=Math.round(t.score*n*(e?3.2:1));const s=it((i.position.x-A.position.x)/2.8,-1,1);e?(L.executions++,L.score+=500,Ge.toast(`EXECUTION +${Math.round(t.score*n*3.2+500)}`,1200),rt.sfx("execute",{pan:s}),$e.addTrauma(.55),$e.punchIn(.9),tt.speedLines(1),tt.hit("255,90,60",.24),Dt.spawnDecal(i.position,2.2)):(rt.sfx("death",{pan:s}),$e.addTrauma(.14)),sx()}function Q_(i,e,t,n){i.alive&&(i.hasToken&&hs(i),i.model.stopAction(),i.state="stagger",i.stateTimer=Math.max(i.stateTimer,e),i.attackCd=Math.max(i.attackCd,e+.3),i.knock.x+=t.x*n,i.knock.z+=t.z*n,i.model.hitReaction(1,Re(-.3,.3),n),i.model.flash(16769200,.9))}function j_(i){const e=L.wave>=4?3:2;for(let t=Sn.length-1;t>=0;t--){const n=Sn[t];if(!n.alive){n.deathTimer+=i,n.model.update(i,{time:L.elapsed,speed:0}),n.deathTimer>9&&(Qh(n),Sn.splice(t,1));continue}n.attackCd=Math.max(0,n.attackCd-i),n.stateTimer=Math.max(0,n.stateTimer-i),n.spawnGrace=Math.max(0,n.spawnGrace-i),n.barShow=Math.max(0,n.barShow-i),n.position.x+=n.knock.x*i,n.position.z+=n.knock.z*i,n.knock.multiplyScalar(Math.exp(-7.5*i));const s=A.position.x-n.position.x,r=A.position.z-n.position.z,a=Math.hypot(s,r)||.001,o=Math.atan2(s,r);let c=0;if(n.state==="stagger")n.yaw=Ei(n.yaw,o,5,i),n.stateTimer<=0&&(n.state="approach");else if(n.state==="execute")n.yaw=Ei(n.yaw,o,4,i);else if(n.state==="attack")n.yaw=Ei(n.yaw,o,12,i),n.model.action&&!n.attackHitDone&&n.model.actionTime>=(n.attackMeta?.hitAt??.3)&&(n.attackHitDone=!0,tx(n)),n.model.action||(n.state="recover",n.stateTimer=Re(.35,.85),n.hasToken&&hs(n));else if(n.state==="recover")n.yaw=Ei(n.yaw,o,5,i),n.stateTimer<=0&&(n.state="circle");else{const l=n.attackRange+.12;if(a>l){const h=n.speed*(n.kind==="brute"?.86:1);n.position.x+=s/a*h*i,n.position.z+=r/a*h*i,c=h,n.state="approach"}else{const h=-r/a,f=s/a,u=n.speed*.52;n.position.x+=h*n.strafeDir*u*i,n.position.z+=f*n.strafeDir*u*i,c=u,n.state="circle",n.strafePhase+=i,n.strafePhase>Re(1.8,3.4)&&(n.strafePhase=0,Fs(.4)&&(n.strafeDir*=-1)),!A.dead&&n.spawnGrace<=0&&n.attackCd<=0&&L.activeAttacks<e&&a<n.attackRange+.45&&ex(n)}n.yaw=Ei(n.yaw,o,n.state==="attack"?12:6.5,i)}for(const l of Sn){if(l===n||!l.alive)continue;const h=n.position.x-l.position.x,f=n.position.z-l.position.z,u=Math.hypot(h,f),d=(Os[n.kind].radius+Os[l.kind].radius)*.92;if(u>1e-4&&u<d){const p=(d-u)*.52;n.position.x+=h/u*p,n.position.z+=f/u*p}}if(a<.78){const l=(.78-a)*.6;n.position.x-=s/a*l,n.position.z-=r/a*l}n.position.x=it(n.position.x,-2.5,2.5),n.position.z=it(n.position.z,-19.4,19.4),n.model.group.position.set(n.position.x,0,n.position.z),n.model.group.rotation.y=n.yaw,n.model.update(i,{time:L.elapsed+n.seed,speed:c})}}function ex(i){if(!i.alive||i.hasToken)return;i.hasToken=!0,i.attacking=!0,L.activeAttacks++,i.state="attack",i.attackHitDone=!1,i.attackMeta=Zo.enemy[i.attackName];const e=Os[i.kind];i.attackCd=Re(e.cooldown[0],e.cooldown[1])*(1-Math.min(.32,L.wave*.035)),i.model.flash(16757084,.3),i.model.play(qh.enemy[i.attackName],{speed:i.kind==="brute"?.9:1});const t=it((i.position.x-A.position.x)/2.8,-1,1);rt.sfx(i.kind==="blade"?"blade":"whoosh",{pan:t,power:i.kind==="brute"?1.2:.9})}function hs(i){i.hasToken&&(i.hasToken=!1,i.attacking=!1,L.activeAttacks=Math.max(0,L.activeAttacks-1))}function tx(i){if(!i.alive||A.dead)return;const e=A.position.x-i.position.x,t=A.position.z-i.position.z,n=Math.hypot(e,t)||.001,s=i.attackMeta||Zo.enemy[i.attackName];if(n>(s?.range||i.attackRange)+.25)return;const r=e/n,a=t/n;if(r*Math.sin(i.yaw)+a*Math.cos(i.yaw)<.18)return;if(A.invuln>0){Fs(.5)&&Ge.toast("EVADE",550),A.flow=it(A.flow+2,0,100);return}const c=Math.sin(A.yaw),l=Math.cos(A.yaw),h=-r,f=-a,u=h*c+f*l,d=A.blocking&&u>.12&&!A.action,p=A.model.chestWorld(Jo),x=Eo.set(r,0,a);if(d){if(L.elapsed-A.blockStart<.22){A.flow=it(A.flow+12,0,100),Q_(i,.95,x,.7),Dt.ring(p,{color:12578815,scale:.55,life:.22}),Dt.sparkBurst(p,x,{count:12,color:12578815,power:1.1,blood:!1}),rt.sfx("parry",{pan:it((i.position.x-A.position.x)/2.8,-1,1)}),$e.kickFov(4),$e.addTrauma(.16),tt.hit("200,240,255",.1),ls(.35,.12),Ge.toast("PARRY",700);return}const g=i.damage*.12;A.hp=Math.max(0,A.hp-g),A.flow=it(A.flow+3.5,0,100),A.knock.x+=r*.55,A.knock.z+=a*.55,A.model.hitReaction(.25,Re(-.2,.2),.5),Dt.sparkBurst(p,x,{count:7,color:16765578,power:.65,blood:!1}),Dt.ring(p,{color:16765578,scale:.35,life:.16}),rt.sfx("block",{pan:it((i.position.x-A.position.x)/2.8,-1,1)}),$e.addTrauma(.08),tt.hit("255,210,150",.06),A.hp<=0&&tu();return}nx(i.damage,i,x)}function nx(i,e,t){if(A.dead)return;A.hp=Math.max(0,A.hp-i),A.hurtPulse=1,L.combo=0,L.comboTimer=0,A.flow=Math.max(0,A.flow-6),A.knock.x+=t.x*(.8+i*.06),A.knock.z+=t.z*(.8+i*.06),A.model.hitReaction(1,Re(-.45,.45),1+i/18),A.model.flash(16726831,1);const n=A.model.chestWorld(Jo);Dt.sparkBurst(n,t,{count:12,color:16734778,power:1.1,blood:!1}),Dt.spawnDecal(A.position,.9),rt.sfx("hurt",{pan:it((e.position.x-A.position.x)/2.8,-1,1)}),$e.addTrauma(.3+i*.01),$e.kickFov(-3.5),tt.hit("255,70,45",.22),tt.setDamage(1),A.hp<=0&&tu()}function tu(){A.dead||(A.dead=!0,A.hp=0,A.action=null,A.blocking=!1,A.model.stopAction(),A.model.setDead(1),A.model.flash(16726831,1.2),L.combo=0,L.comboTimer=0,L.mode="dying",L.deathTimer=2.15,L.letterboxTimer=0,Ge.showExecute(!1),tt.setLetterbox(!0),tt.setDamage(1),tt.hit("160,10,4",.4),$e.punchIn(1.1),$e.addTrauma(.6),ls(.32,1.3),rt.sfx("lose"),rt.stopMusic())}function ix(i){if(!i||!i.alive||A.dead)return;const e=i.position.x-A.position.x,t=i.position.z-A.position.z,n=Math.hypot(e,t)||1;A.yaw=Math.atan2(e,t),n>1.65&&(A.position.x=i.position.x-e/n*1.25,A.position.z=i.position.z-t/n*1.25,A.position.x=it(A.position.x,-zr,zr),A.position.z=it(A.position.z,-Gr,Gr)),i.state="execute",i.stateTimer=2.2,i.model.stopAction(),i.hasToken&&hs(i),i.executable=!1,A.invuln=Math.max(A.invuln,2),Ge.showExecute(!1),ws("finisher",{finisherTarget:i})}function sx(){L.waveActive&&(L.spawnQueue.length>0||Qo()>0||rx())}function rx(){if(!L.waveActive)return;L.waveActive=!1,L.activeAttacks=0;const i=1e3*L.wave;L.score+=i,L.letterboxTimer=1.6,tt.setLetterbox(!0),kt.setShutters(!0),rt.sfx("slam"),$e.addTrauma(.35),rt.sfx("wave"),Ge.banner(`WAVE ${String(L.wave).padStart(2,"0")} CLEARED`,L.wave>=os?"THE HALLWAY IS QUIET":"THE FLOOR IS QUIET",`+${bo(i)} SCORE`,2200),Ge.toast(`WAVE BONUS +${i}`,1400),L.wave>=os?L.victoryTimer=2.8:(L.nextWaveTimer=3.5,rt.setIntensity(.15))}function ax(){L.mode="gameover";const i={waves:Math.max(0,L.wave-1),kills:L.kills,maxCombo:L.maxCombo,executions:L.executions,score:L.score,time:nu(L.realElapsed)};Ge.showGameOver(i),Ge.showExecute(!1),Ge.hideBanner(),document.getElementById("touch-ui").classList.add("hidden"),rt.stopMusic(),tt.setLetterbox(!1)}function ox(){L.mode="victory",L.score+=Math.round(A.hp*28);const i=lx(),e={waves:os,kills:L.kills,maxCombo:L.maxCombo,executions:L.executions,score:L.score,time:nu(L.realElapsed)};Ge.showVictory(e,i),Ge.showExecute(!1),Ge.hideBanner(),document.getElementById("touch-ui").classList.add("hidden"),rt.stopMusic(),rt.sfx("win"),tt.setLetterbox(!1)}function lx(){const i=L.score+L.maxCombo*180+A.hp*30+L.executions*250;return i>=15e3?"S":i>=1e4?"A":i>=6500?"B":"C"}function cx(){return L.score>=9e3||L.combo>=14?"S":L.score>=5500||L.combo>=9?"A":L.score>=2500||L.combo>=5?"B":"C"}function nu(i){const e=Math.max(0,Math.floor(i)),t=Math.floor(e/60),n=e%60;return`${t}:${String(n).padStart(2,"0")}`}function ls(i,e){L.slowScale=Math.min(L.slowScale,i),L.slowTimer=Math.max(L.slowTimer,e)}function hx(){L.hudTimer+=1;const i=L.comboTimer>0?L.comboTimer/Zh:0,e=L.combo>=12?"SAVAGE":L.combo>=7?"RELENTLESS":(L.combo>=3,"FLOW");Ge.setHealth(A.hp,A.maxHp),Ge.setFlow(A.flow),Ge.setWave(Math.max(1,L.wave),os,V_()),Ge.setScore(L.score),Ge.setCombo(L.combo,i,e),Ge.setRank(cx()),Ge.showExecute(!!eu()&&!A.action&&L.mode==="playing")}function ux(i){const e=window.innerWidth/window.innerHeight<.95;$e.baseFov=e?69:58;const t=jo(6.2,!0,1.45);$e.lockTarget=t,$e.update(i,A,{yaw:A.yaw,lockTarget:t,turnRate:A.action?12:8,followRate:A.action?.name==="dodge"?13:8.5,roll:A.action?.name==="special"?-.035:0})}function iu(){for(const i of Sn){if(!i.bar)continue;const e=it(i.hp/i.maxHp,0,1),t=i.alive&&(e<.999||i.barShow>0);i.bar.group.visible=t,t&&(i.bar.group.position.set(i.position.x,2.06,i.position.z),i.bar.group.quaternion.copy(Nt.quaternion),i.bar.fill.scale.x=Math.max(.001,e),i.bar.fillMat.color.setHex(e<.28?16761415:i.kind==="brute"?16747069:16726831))}}function dx(i){let e=i;if(L.slowTimer>0&&(L.slowTimer-=i,e*=L.slowScale,L.slowTimer<=0&&(L.slowScale=1)),L.elapsed+=e,L.realElapsed+=i,L.menuTime=0,L.mode==="playing"){if(L.wave===0)L.startTimer-=i,L.startTimer<=0&&Fc(1);else if(L.nextWaveTimer>0)L.nextWaveTimer-=i,L.nextWaveTimer<=0&&Fc(L.wave+1);else if(L.victoryTimer>0&&(L.victoryTimer-=i,L.victoryTimer<=0)){ox();return}X_(e),L.comboTimer>0&&(L.comboTimer-=e,L.comboTimer<=0&&(L.combo=0,L.comboTimer=0))}L.letterboxTimer>0&&(L.letterboxTimer-=i,L.letterboxTimer<=0&&!A.action&&tt.setLetterbox(!1)),Y_(e),j_(e),iu(),ux(e),kt.update(i,L.elapsed,A.position.z),Dt.update(e,Nt),tt.update(i);const t=1-A.hp/A.maxHp;tt.setDamage(it(t*.45+A.hurtPulse*.55,0,1)),hx(),L.mode==="dying"&&(L.deathTimer-=i,L.deathTimer<=0&&ax())}function fx(i){L.menuTime+=i;const e=L.menuTime,t=Li[L.char];if(t){const n=L.char==="lin"?.04:.1;t.group.rotation.y=n+Math.sin(e*.27)*.045,t.group.position.y=Math.sin(e*.9)*.004,t.update(i,{time:e,speed:0})}Nt.fov=50,Nt.updateProjectionMatrix(),Nt.position.set(1.9+Math.sin(e*.12)*.34,1.6+Math.sin(e*.19)*.055,6.15+Math.sin(e*.09)*.22),Nt.lookAt(-.02+Math.sin(e*.1)*.12,1.16,1.18),Nt.rotateZ(Math.sin(e*.15)*.008),kt.update(i,e,1.3),Dt.update(i,Nt),tt.update(i),Tt.consume("confirm")&&To(Ge.selected)}function px(i){tt.update(i*.35),Tt.consume("pause")&&Jh()}function mx(i){kt.update(i,L.elapsed,A.position.z),Dt.update(i,Nt),tt.update(i),A.model&&A.model.update(i,{time:L.elapsed,speed:0}),iu()}const gx=new ff;function su(){const i=window.innerWidth,e=window.innerHeight;Nt.aspect=i/Math.max(1,e),Nt.updateProjectionMatrix(),zn.setPixelRatio(Math.min(window.devicePixelRatio||1,L.quality==="high"?Tt.isTouch?1.8:2:1)),zn.setSize(i,e)}window.addEventListener("resize",su);function ru(){requestAnimationFrame(ru);const i=Math.min(.05,gx.getDelta());Tt.update(),L.mode==="menu"?fx(i):L.mode==="playing"||L.mode==="dying"?Tt.consume("pause")?B_():dx(i):L.mode==="paused"?px(i):(L.mode==="gameover"||L.mode==="victory")&&mx(i),Tt.endFrame(),zn.render(_n,Nt)}function au(i){const e=document.getElementById("fatal");e&&(e.classList.remove("hidden"),e.textContent=`THE HALLWAY WENT DARK

${i}`,e.style.whiteSpace="pre-wrap")}window.addEventListener("error",i=>{console.error(i.error||i.message),au(i.error?.stack||i.message||"Unknown renderer error")});window.addEventListener("unhandledrejection",i=>{console.error(i.reason),au(i.reason?.stack||String(i.reason))});const ou=()=>{rt.init().then(()=>{L.mode!=="menu"&&(rt.startMusic(),rt.setIntensity(.22+L.wave*.1))}).catch(()=>{})};window.addEventListener("pointerdown",ou,{once:!0});window.addEventListener("keydown",ou,{once:!0});function _x(){L.char=Ge.selected,Ge.select(L.char),Ge.setQuality(L.quality),Ge.setMuted(rt.muted),U_(),su(),$h(),Nt.position.set(1.9,1.6,6.15),Nt.lookAt(0,1.16,1.18),Nt.fov=50,Nt.updateProjectionMatrix(),kt.setMenuMode(!0),kt.setShutters(!1,!0),requestAnimationFrame(ru),setTimeout(()=>Ge.setLoadingDone(),750)}_x();
