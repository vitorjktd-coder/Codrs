(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const i of document.querySelectorAll('link[rel="modulepreload"]'))n(i);new MutationObserver(i=>{for(const r of i)if(r.type==="childList")for(const a of r.addedNodes)a.tagName==="LINK"&&a.rel==="modulepreload"&&n(a)}).observe(document,{childList:!0,subtree:!0});function e(i){const r={};return i.integrity&&(r.integrity=i.integrity),i.referrerPolicy&&(r.referrerPolicy=i.referrerPolicy),i.crossOrigin==="use-credentials"?r.credentials="include":i.crossOrigin==="anonymous"?r.credentials="omit":r.credentials="same-origin",r}function n(i){if(i.ep)return;i.ep=!0;const r=e(i);fetch(i.href,r)}})();const Po="187",Xh=0,xl=1,qh=2,Sr=1,Yh=2,ws=3,bi=0,cn=1,on=2,Qi=0,ji=1,rn=2,_l=3,vl=4,$h=5,Ki=100,Zh=101,Kh=102,Jh=103,Qh=104,jh=200,tu=201,eu=202,nu=203,Lc=204,Ic=205,iu=206,su=207,ru=208,au=209,ou=210,lu=211,cu=212,hu=213,uu=214,Ba=0,ka=1,za=2,Ps=3,Ga=4,Ha=5,Va=6,Wa=7,Wr=0,du=1,fu=2,Kn=0,Dc=1,Nc=2,Uc=3,Lo=4,Fc=5,Oc=6,Bc=7,kc=300,es=301,Ls=302,ta=303,ea=304,Is=1e3,$n=1001,Xa=1002,$e=1003,pu=1004,Vs=1005,ln=1006,na=1007,ci=1008,dn=1009,zc=1010,Gc=1011,Ds=1012,Io=1013,Un=1014,En=1015,Fn=1016,Do=1017,No=1018,ns=1020,Hc=35902,Vc=35899,Wc=1021,Xc=1022,In=1023,di=1026,hi=1027,Uo=1028,Fo=1029,wi=1030,Oo=1031,Bo=1033,yr=33776,br=33777,wr=33778,Er=33779,qa=35840,Ya=35841,$a=35842,Za=35843,Ka=36196,Ja=37492,Qa=37496,ja=37488,to=37489,Rr=37490,eo=37491,no=37808,io=37809,so=37810,ro=37811,ao=37812,oo=37813,lo=37814,co=37815,ho=37816,uo=37817,fo=37818,po=37819,mo=37820,go=37821,xo=36492,_o=36494,vo=36495,Mo=36283,So=36284,Cr=36285,yo=36286,mu=3200,Pr=0,gu=1,li="",be="srgb",Lr="srgb-linear",Ir="linear",ve="srgb",ia=7680,xu=519,_u=512,vu=513,Mu=514,qc=515,Su=516,yu=517,Yc=518,$c=519,Zc=35044,Ml="300 es",Tn=2e3,Ns=2001;function bu(s){for(let t=s.length-1;t>=0;--t)if(s[t]>=65535)return!0;return!1}function Dr(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}function wu(){const s=Dr("canvas");return s.style.display="block",s}const Sl={};function Nr(...s){const t="THREE."+s.shift();console.log(t,...s)}function Kc(s){const t=s[0];if(typeof t=="string"&&t.startsWith("TSL:")){const e=s[1];e&&e.isStackTrace?s[0]+=" "+e.getLocation():s[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return s}function Ht(...s){s=Kc(s);const t="THREE."+s.shift();{const e=s[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...s)}}function ue(...s){s=Kc(s);const t="THREE."+s.shift();{const e=s[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...s)}}function Tr(...s){const t=s.join(" ");t in Sl||(Sl[t]=!0,Ht(...s))}function Eu(s,t,e){return new Promise(function(n,i){function r(){switch(s.clientWaitSync(t,s.SYNC_FLUSH_COMMANDS_BIT,0)){case s.WAIT_FAILED:i();break;case s.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}const Tu={[Ba]:Ba,[za]:Va,[Ga]:Ga,[Ps]:Ha,[ka]:ka,[Va]:za,[Wa]:Wa,[Ha]:Ps};class Ai{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){const n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){const n=this._listeners;if(n===void 0)return;const i=n[t];if(i!==void 0){const r=i.indexOf(e);r!==-1&&i.splice(r,1)}}dispatchEvent(t){const e=this._listeners;if(e===void 0)return;const n=e[t.type];if(n!==void 0){t.target=this;const i=n.slice(0);for(let r=0,a=i.length;r<a;r++)i[r].call(this,t);t.target=null}}}const Je=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],sa=Math.PI/180,bo=180/Math.PI;function pi(){const s=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Je[s&255]+Je[s>>8&255]+Je[s>>16&255]+Je[s>>24&255]+"-"+Je[t&255]+Je[t>>8&255]+"-"+Je[t>>16&15|64]+Je[t>>24&255]+"-"+Je[e&63|128]+Je[e>>8&255]+"-"+Je[e>>16&255]+Je[e>>24&255]+Je[n&255]+Je[n>>8&255]+Je[n>>16&255]+Je[n>>24&255]).toLowerCase()}function te(s,t,e){return Math.max(t,Math.min(e,s))}function Au(s,t){return(s%t+t)%t}function ra(s,t,e){return(1-e)*s+e*t}function Ru(s){return Math.pow(2,Math.floor(Math.log(s)/Math.LN2))}function Xr(s){switch(s.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Jc(s,t){if(t.constructor===Float32Array)return s;const e=Xr(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(s/e,-1)}function Qc(s,t){if(t.constructor===Float32Array)return s;const e=Xr(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(s*e)}const nl=class nl{constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const e=this.x,n=this.y,i=t.elements;return this.x=i[0]*e+i[3]*n+i[6],this.y=i[1]*e+i[4]*n+i[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=te(this.x,t.x,e.x),this.y=te(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=te(this.x,t,e),this.y=te(this.y,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(te(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(te(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){const n=Math.cos(e),i=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*n-a*i+t.x,this.y=r*i+a*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};nl.prototype.isVector2=!0;let rt=nl;class Ri{constructor(t=0,e=0,n=0,i=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=i}static slerpFlat(t,e,n,i,r,a,o){let l=n[i+0],c=n[i+1],h=n[i+2],u=n[i+3],d=r[a+0],f=r[a+1],m=r[a+2],v=r[a+3];if(u!==v||l!==d||c!==f||h!==m){let g=l*d+c*f+h*m+u*v;g<0&&(d=-d,f=-f,m=-m,v=-v,g=-g);let p=1-o;if(g<.9995){const M=Math.acos(g),w=Math.sin(M);p=Math.sin(p*M)/w,o=Math.sin(o*M)/w,l=l*p+d*o,c=c*p+f*o,h=h*p+m*o,u=u*p+v*o}else{l=l*p+d*o,c=c*p+f*o,h=h*p+m*o,u=u*p+v*o;const M=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=M,c*=M,h*=M,u*=M}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,n,i,r,a){const o=n[i],l=n[i+1],c=n[i+2],h=n[i+3],u=r[a],d=r[a+1],f=r[a+2],m=r[a+3];return t[e]=o*m+h*u+l*f-c*d,t[e+1]=l*m+h*d+c*u-o*f,t[e+2]=c*m+h*f+o*d-l*u,t[e+3]=h*m-o*u-l*d-c*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,i){return this._x=t,this._y=e,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){const n=t._x,i=t._y,r=t._z,a=t._order,o=Math.cos,l=Math.sin,c=o(n/2),h=o(i/2),u=o(r/2),d=l(n/2),f=l(i/2),m=l(r/2);switch(a){case"XYZ":this._x=d*h*u+c*f*m,this._y=c*f*u-d*h*m,this._z=c*h*m+d*f*u,this._w=c*h*u-d*f*m;break;case"YXZ":this._x=d*h*u+c*f*m,this._y=c*f*u-d*h*m,this._z=c*h*m-d*f*u,this._w=c*h*u+d*f*m;break;case"ZXY":this._x=d*h*u-c*f*m,this._y=c*f*u+d*h*m,this._z=c*h*m+d*f*u,this._w=c*h*u-d*f*m;break;case"ZYX":this._x=d*h*u-c*f*m,this._y=c*f*u+d*h*m,this._z=c*h*m-d*f*u,this._w=c*h*u+d*f*m;break;case"YZX":this._x=d*h*u+c*f*m,this._y=c*f*u+d*h*m,this._z=c*h*m-d*f*u,this._w=c*h*u-d*f*m;break;case"XZY":this._x=d*h*u-c*f*m,this._y=c*f*u-d*h*m,this._z=c*h*m+d*f*u,this._w=c*h*u+d*f*m;break;default:Ht("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){const n=e/2,i=Math.sin(n);return this._x=t.x*i,this._y=t.y*i,this._z=t.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){const e=t.elements,n=e[0],i=e[4],r=e[8],a=e[1],o=e[5],l=e[9],c=e[2],h=e[6],u=e[10],d=n+o+u;if(d>0){const f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(h-l)*f,this._y=(r-c)*f,this._z=(a-i)*f}else if(n>o&&n>u){const f=2*Math.sqrt(1+n-o-u);this._w=(h-l)/f,this._x=.25*f,this._y=(i+a)/f,this._z=(r+c)/f}else if(o>u){const f=2*Math.sqrt(1+o-n-u);this._w=(r-c)/f,this._x=(i+a)/f,this._y=.25*f,this._z=(l+h)/f}else{const f=2*Math.sqrt(1+u-n-o);this._w=(a-i)/f,this._x=(r+c)/f,this._y=(l+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(te(this.dot(t),-1,1)))}rotateTowards(t,e){const n=this.angleTo(t);if(n===0)return this;const i=Math.min(1,e/n);return this.slerp(t,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){const n=t._x,i=t._y,r=t._z,a=t._w,o=e._x,l=e._y,c=e._z,h=e._w;return this._x=n*h+a*o+i*c-r*l,this._y=i*h+a*l+r*o-n*c,this._z=r*h+a*c+n*l-i*o,this._w=a*h-n*o-i*l-r*c,this._onChangeCallback(),this}slerp(t,e){let n=t._x,i=t._y,r=t._z,a=t._w,o=this.dot(t);o<0&&(n=-n,i=-i,r=-r,a=-a,o=-o);let l=1-e;if(o<.9995){const c=Math.acos(o),h=Math.sin(c);l=Math.sin(l*c)/h,e=Math.sin(e*c)/h,this._x=this._x*l+n*e,this._y=this._y*l+i*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this._onChangeCallback()}else this._x=this._x*l+n*e,this._y=this._y*l+i*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){const t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(i*Math.sin(t),i*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}const il=class il{constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(yl.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(yl.setFromAxisAngle(t,e))}applyMatrix3(t){const e=this.x,n=this.y,i=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*i,this.y=r[1]*e+r[4]*n+r[7]*i,this.z=r[2]*e+r[5]*n+r[8]*i,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const e=this.x,n=this.y,i=this.z,r=t.elements,a=1/(r[3]*e+r[7]*n+r[11]*i+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*i+r[12])*a,this.y=(r[1]*e+r[5]*n+r[9]*i+r[13])*a,this.z=(r[2]*e+r[6]*n+r[10]*i+r[14])*a,this}applyQuaternion(t){const e=this.x,n=this.y,i=this.z,r=t.x,a=t.y,o=t.z,l=t.w,c=2*(a*i-o*n),h=2*(o*e-r*i),u=2*(r*n-a*e);return this.x=e+l*c+a*u-o*h,this.y=n+l*h+o*c-r*u,this.z=i+l*u+r*h-a*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const e=this.x,n=this.y,i=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*i,this.y=r[1]*e+r[5]*n+r[9]*i,this.z=r[2]*e+r[6]*n+r[10]*i,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=te(this.x,t.x,e.x),this.y=te(this.y,t.y,e.y),this.z=te(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=te(this.x,t,e),this.y=te(this.y,t,e),this.z=te(this.z,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(te(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){const n=t.x,i=t.y,r=t.z,a=e.x,o=e.y,l=e.z;return this.x=i*l-r*o,this.y=r*a-n*l,this.z=n*o-i*a,this}projectOnVector(t){const e=t.lengthSq();if(e===0)return this.set(0,0,0);const n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return aa.copy(this).projectOnVector(t),this.sub(aa)}reflect(t){return this.sub(aa.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(te(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y,i=this.z-t.z;return e*e+n*n+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){const i=Math.sin(e)*t;return this.x=i*Math.sin(n),this.y=Math.cos(e)*t,this.z=i*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){const e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),i=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=i,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};il.prototype.isVector3=!0;let L=il;const aa=new L,yl=new Ri,sl=class sl{constructor(t,e,n,i,r,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,i,r,a,o,l,c)}set(t,e,n,i,r,a,o,l,c){const h=this.elements;return h[0]=t,h[1]=i,h[2]=o,h[3]=e,h[4]=r,h[5]=l,h[6]=n,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,i=e.elements,r=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],h=n[4],u=n[7],d=n[2],f=n[5],m=n[8],v=i[0],g=i[3],p=i[6],M=i[1],w=i[4],S=i[7],A=i[2],T=i[5],_=i[8];return r[0]=a*v+o*M+l*A,r[3]=a*g+o*w+l*T,r[6]=a*p+o*S+l*_,r[1]=c*v+h*M+u*A,r[4]=c*g+h*w+u*T,r[7]=c*p+h*S+u*_,r[2]=d*v+f*M+m*A,r[5]=d*g+f*w+m*T,r[8]=d*p+f*S+m*_,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8];return e*a*h-e*o*c-n*r*h+n*o*l+i*r*c-i*a*l}invert(){const t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],u=h*a-o*c,d=o*l-h*r,f=c*r-a*l,m=e*u+n*d+i*f;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);const v=1/m;return t[0]=u*v,t[1]=(i*c-h*n)*v,t[2]=(o*n-i*a)*v,t[3]=d*v,t[4]=(h*e-i*l)*v,t[5]=(i*r-o*e)*v,t[6]=f*v,t[7]=(n*l-c*e)*v,t[8]=(a*e-n*r)*v,this}transpose(){let t;const e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,i,r,a,o){const l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*a+c*o)+a+t,-i*c,i*l,-i*(-c*a+l*o)+o+e,0,0,1),this}scale(t,e){return Tr("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(oa.makeScale(t,e)),this}rotate(t){return Tr("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(oa.makeRotation(-t)),this}translate(t,e){return Tr("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(oa.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){const e=this.elements,n=t.elements;for(let i=0;i<9;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}};sl.prototype.isMatrix3=!0;let Wt=sl;const oa=new Wt,bl=new Wt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),wl=new Wt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Cu(){const s={enabled:!0,workingColorSpace:Lr,spaces:{},convert:function(i,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===ve&&(i.r=Jn(i.r),i.g=Jn(i.g),i.b=Jn(i.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(i.applyMatrix3(this.spaces[r].toXYZ),i.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===ve&&(i.r=ts(i.r),i.g=ts(i.g),i.b=ts(i.b))),i},workingToColorSpace:function(i,r){return this.convert(i,this.workingColorSpace,r)},colorSpaceToWorking:function(i,r){return this.convert(i,r,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===li?Ir:this.spaces[i].transfer},getToneMappingMode:function(i){return this.spaces[i].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(i,r=this.workingColorSpace){return i.fromArray(this.spaces[r].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,r,a){return i.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return s.define({[Lr]:{primaries:t,whitePoint:n,transfer:Ir,toXYZ:bl,fromXYZ:wl,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:be},outputColorSpaceConfig:{drawingBufferColorSpace:be}},[be]:{primaries:t,whitePoint:n,transfer:ve,toXYZ:bl,fromXYZ:wl,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:be}}}),s}const le=Cu();function Jn(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function ts(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}let Pi;class Pu{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{Pi===void 0&&(Pi=Dr("canvas")),Pi.width=t.width,Pi.height=t.height;const i=Pi.getContext("2d");t instanceof ImageData?i.putImageData(t,0,0):i.drawImage(t,0,0,t.width,t.height),n=Pi}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const e=Dr("canvas");e.width=t.width,e.height=t.height;const n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);const i=n.getImageData(0,0,t.width,t.height),r=i.data;for(let a=0;a<r.length;a++)r[a]=Jn(r[a]/255)*255;return n.putImageData(i,0,0),e}else if(t.data){const e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Jn(e[n]/255)*255):e[n]=Jn(e[n]);return{data:e,width:t.width,height:t.height}}else return Ht("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let Lu=0;class ko{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Lu++}),this.uuid=pi(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){const e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let r;if(Array.isArray(i)){r=[];for(let a=0,o=i.length;a<o;a++)i[a].isDataTexture?r.push(la(i[a].image)):r.push(la(i[a]))}else r=la(i);n.url=r}return e||(t.images[this.uuid]=n),n}}function la(s){return typeof HTMLImageElement<"u"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&s instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&s instanceof ImageBitmap?Pu.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(Ht("Texture: Unable to serialize Texture."),{})}let Iu=0;const ca=new L;class je extends Ai{constructor(t=je.DEFAULT_IMAGE,e=je.DEFAULT_MAPPING,n=$n,i=$n,r=ln,a=ci,o=In,l=dn,c=je.DEFAULT_ANISOTROPY,h=li){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Iu++}),this.uuid=pi(),this.name="",this.source=new ko(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new rt(0,0),this.repeat=new rt(1,1),this.center=new rt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Wt,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(ca).x}get height(){return this.source.getSize(ca).y}get depth(){return this.source.getSize(ca).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(const e in t){const n=t[e];if(n===void 0){Ht(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}const i=this[e];if(i===void 0){Ht(`Texture.setValues(): property '${e}' does not exist.`);continue}i&&n&&i.isVector2&&n.isVector2||i&&n&&i.isVector3&&n.isVector3||i&&n&&i.isMatrix3&&n.isMatrix3?i.copy(n):this[e]=n}}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==kc)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Is:t.x=t.x-Math.floor(t.x);break;case $n:t.x=t.x<0?0:1;break;case Xa:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Is:t.y=t.y-Math.floor(t.y);break;case $n:t.y=t.y<0?0:1;break;case Xa:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}}je.DEFAULT_IMAGE=null;je.DEFAULT_MAPPING=kc;je.DEFAULT_ANISOTROPY=1;const rl=class rl{constructor(t=0,e=0,n=0,i=1){this.x=t,this.y=e,this.z=n,this.w=i}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,i){return this.x=t,this.y=e,this.z=n,this.w=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const e=this.x,n=this.y,i=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*i+a[12]*r,this.y=a[1]*e+a[5]*n+a[9]*i+a[13]*r,this.z=a[2]*e+a[6]*n+a[10]*i+a[14]*r,this.w=a[3]*e+a[7]*n+a[11]*i+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);const e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,i,r;const l=t.elements,c=l[0],h=l[4],u=l[8],d=l[1],f=l[5],m=l[9],v=l[2],g=l[6],p=l[10];if(Math.abs(h-d)<.01&&Math.abs(u-v)<.01&&Math.abs(m-g)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+v)<.1&&Math.abs(m+g)<.1&&Math.abs(c+f+p-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;const w=(c+1)/2,S=(f+1)/2,A=(p+1)/2,T=(h+d)/4,_=(u+v)/4,E=(m+g)/4;return w>S&&w>A?w<.01?(n=0,i=.707106781,r=.707106781):(n=Math.sqrt(w),i=T/n,r=_/n):S>A?S<.01?(n=.707106781,i=0,r=.707106781):(i=Math.sqrt(S),n=T/i,r=E/i):A<.01?(n=.707106781,i=.707106781,r=0):(r=Math.sqrt(A),n=_/r,i=E/r),this.set(n,i,r,e),this}let M=Math.sqrt((g-m)*(g-m)+(u-v)*(u-v)+(d-h)*(d-h));return Math.abs(M)<.001&&(M=1),this.x=(g-m)/M,this.y=(u-v)/M,this.z=(d-h)/M,this.w=Math.acos((c+f+p-1)/2),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=te(this.x,t.x,e.x),this.y=te(this.y,t.y,e.y),this.z=te(this.z,t.z,e.z),this.w=te(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=te(this.x,t,e),this.y=te(this.y,t,e),this.z=te(this.z,t,e),this.w=te(this.w,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(te(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};rl.prototype.isVector4=!0;let Pe=rl;class Du extends Ai{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:ln,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new Pe(0,0,t,e),this.scissorTest=!1,this.viewport=new Pe(0,0,t,e),this.textures=[];const i=n.count;for(let r=0;r<i;r++)this.textures[r]=new je({width:t,height:e,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){const e={minFilter:ln,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let i=0,r=this.textures.length;i<r;i++)this.textures[i].image.width=t,this.textures[i].image.height=e,this.textures[i].image.depth=n,this.textures[i].isData3DTexture!==!0&&(this.textures[i].isArrayTexture=this.textures[i].image.depth>1);this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;const i=Object.assign({},t.textures[e].image);this.textures[e].source=new ko(i)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){const e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Nn extends Du{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}}class jc extends je{constructor(t=null,e=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=$e,this.minFilter=$e,this.wrapR=$n,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class Nu extends je{constructor(t=null,e=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=$e,this.minFilter=$e,this.wrapR=$n,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}}const Vr=class Vr{constructor(t,e,n,i,r,a,o,l,c,h,u,d,f,m,v,g){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,i,r,a,o,l,c,h,u,d,f,m,v,g)}set(t,e,n,i,r,a,o,l,c,h,u,d,f,m,v,g){const p=this.elements;return p[0]=t,p[4]=e,p[8]=n,p[12]=i,p[1]=r,p[5]=a,p[9]=o,p[13]=l,p[2]=c,p[6]=h,p[10]=u,p[14]=d,p[3]=f,p[7]=m,p[11]=v,p[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Vr().fromArray(this.elements)}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){const e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){const e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();const e=this.elements,n=t.elements,i=1/Li.setFromMatrixColumn(t,0).length(),r=1/Li.setFromMatrixColumn(t,1).length(),a=1/Li.setFromMatrixColumn(t,2).length();return e[0]=n[0]*i,e[1]=n[1]*i,e[2]=n[2]*i,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*a,e[9]=n[9]*a,e[10]=n[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){const e=this.elements,n=t.x,i=t.y,r=t.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(i),c=Math.sin(i),h=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){const d=a*h,f=a*u,m=o*h,v=o*u;e[0]=l*h,e[4]=-l*u,e[8]=c,e[1]=f+m*c,e[5]=d-v*c,e[9]=-o*l,e[2]=v-d*c,e[6]=m+f*c,e[10]=a*l}else if(t.order==="YXZ"){const d=l*h,f=l*u,m=c*h,v=c*u;e[0]=d+v*o,e[4]=m*o-f,e[8]=a*c,e[1]=a*u,e[5]=a*h,e[9]=-o,e[2]=f*o-m,e[6]=v+d*o,e[10]=a*l}else if(t.order==="ZXY"){const d=l*h,f=l*u,m=c*h,v=c*u;e[0]=d-v*o,e[4]=-a*u,e[8]=m+f*o,e[1]=f+m*o,e[5]=a*h,e[9]=v-d*o,e[2]=-a*c,e[6]=o,e[10]=a*l}else if(t.order==="ZYX"){const d=a*h,f=a*u,m=o*h,v=o*u;e[0]=l*h,e[4]=m*c-f,e[8]=d*c+v,e[1]=l*u,e[5]=v*c+d,e[9]=f*c-m,e[2]=-c,e[6]=o*l,e[10]=a*l}else if(t.order==="YZX"){const d=a*l,f=a*c,m=o*l,v=o*c;e[0]=l*h,e[4]=v-d*u,e[8]=m*u+f,e[1]=u,e[5]=a*h,e[9]=-o*h,e[2]=-c*h,e[6]=f*u+m,e[10]=d-v*u}else if(t.order==="XZY"){const d=a*l,f=a*c,m=o*l,v=o*c;e[0]=l*h,e[4]=-u,e[8]=c*h,e[1]=d*u+v,e[5]=a*h,e[9]=f*u-m,e[2]=m*u-f,e[6]=o*h,e[10]=v*u+d}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Uu,t,Fu)}lookAt(t,e,n){const i=this.elements;return hn.subVectors(t,e),hn.lengthSq()===0&&(hn.z=1),hn.normalize(),ti.crossVectors(n,hn),ti.lengthSq()===0&&(Math.abs(n.z)===1?hn.x+=1e-4:hn.z+=1e-4,hn.normalize(),ti.crossVectors(n,hn)),ti.normalize(),Ws.crossVectors(hn,ti),i[0]=ti.x,i[4]=Ws.x,i[8]=hn.x,i[1]=ti.y,i[5]=Ws.y,i[9]=hn.y,i[2]=ti.z,i[6]=Ws.z,i[10]=hn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,i=e.elements,r=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],h=n[1],u=n[5],d=n[9],f=n[13],m=n[2],v=n[6],g=n[10],p=n[14],M=n[3],w=n[7],S=n[11],A=n[15],T=i[0],_=i[4],E=i[8],U=i[12],C=i[1],I=i[5],O=i[9],V=i[13],D=i[2],G=i[6],Y=i[10],B=i[14],nt=i[3],X=i[7],j=i[11],et=i[15];return r[0]=a*T+o*C+l*D+c*nt,r[4]=a*_+o*I+l*G+c*X,r[8]=a*E+o*O+l*Y+c*j,r[12]=a*U+o*V+l*B+c*et,r[1]=h*T+u*C+d*D+f*nt,r[5]=h*_+u*I+d*G+f*X,r[9]=h*E+u*O+d*Y+f*j,r[13]=h*U+u*V+d*B+f*et,r[2]=m*T+v*C+g*D+p*nt,r[6]=m*_+v*I+g*G+p*X,r[10]=m*E+v*O+g*Y+p*j,r[14]=m*U+v*V+g*B+p*et,r[3]=M*T+w*C+S*D+A*nt,r[7]=M*_+w*I+S*G+A*X,r[11]=M*E+w*O+S*Y+A*j,r[15]=M*U+w*V+S*B+A*et,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[4],i=t[8],r=t[12],a=t[1],o=t[5],l=t[9],c=t[13],h=t[2],u=t[6],d=t[10],f=t[14],m=t[3],v=t[7],g=t[11],p=t[15],M=l*f-c*d,w=o*f-c*u,S=o*d-l*u,A=a*f-c*h,T=a*d-l*h,_=a*u-o*h;return e*(v*M-g*w+p*S)-n*(m*M-g*A+p*T)+i*(m*w-v*A+p*_)-r*(m*S-v*T+g*_)}determinantAffine(){const t=this.elements,e=t[0],n=t[4],i=t[8],r=t[1],a=t[5],o=t[9],l=t[2],c=t[6],h=t[10];return e*(a*h-o*c)-n*(r*h-o*l)+i*(r*c-a*l)}transpose(){const t=this.elements;let e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){const i=this.elements;return t.isVector3?(i[12]=t.x,i[13]=t.y,i[14]=t.z):(i[12]=t,i[13]=e,i[14]=n),this}invert(){const t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],u=t[9],d=t[10],f=t[11],m=t[12],v=t[13],g=t[14],p=t[15],M=e*o-n*a,w=e*l-i*a,S=e*c-r*a,A=n*l-i*o,T=n*c-r*o,_=i*c-r*l,E=h*v-u*m,U=h*g-d*m,C=h*p-f*m,I=u*g-d*v,O=u*p-f*v,V=d*p-f*g,D=M*V-w*O+S*I+A*C-T*U+_*E;if(D===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const G=1/D;return t[0]=(o*V-l*O+c*I)*G,t[1]=(i*O-n*V-r*I)*G,t[2]=(v*_-g*T+p*A)*G,t[3]=(d*T-u*_-f*A)*G,t[4]=(l*C-a*V-c*U)*G,t[5]=(e*V-i*C+r*U)*G,t[6]=(g*S-m*_-p*w)*G,t[7]=(h*_-d*S+f*w)*G,t[8]=(a*O-o*C+c*E)*G,t[9]=(n*C-e*O-r*E)*G,t[10]=(m*T-v*S+p*M)*G,t[11]=(u*S-h*T-f*M)*G,t[12]=(o*U-a*I-l*E)*G,t[13]=(e*I-n*U+i*E)*G,t[14]=(v*w-m*A-g*M)*G,t[15]=(h*A-u*w+d*M)*G,this}scale(t){const e=this.elements,n=t.x,i=t.y,r=t.z;return e[0]*=n,e[4]*=i,e[8]*=r,e[1]*=n,e[5]*=i,e[9]*=r,e[2]*=n,e[6]*=i,e[10]*=r,e[3]*=n,e[7]*=i,e[11]*=r,this}getMaxScaleOnAxis(){const t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],i=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,i))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){const e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){const n=Math.cos(e),i=Math.sin(e),r=1-n,a=t.x,o=t.y,l=t.z,c=r*a,h=r*o;return this.set(c*a+n,c*o-i*l,c*l+i*o,0,c*o+i*l,h*o+n,h*l-i*a,0,c*l-i*o,h*l+i*a,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,i,r,a){return this.set(1,n,r,0,t,1,a,0,e,i,1,0,0,0,0,1),this}compose(t,e,n){const i=this.elements,r=e._x,a=e._y,o=e._z,l=e._w,c=r+r,h=a+a,u=o+o,d=r*c,f=r*h,m=r*u,v=a*h,g=a*u,p=o*u,M=l*c,w=l*h,S=l*u,A=n.x,T=n.y,_=n.z;return i[0]=(1-(v+p))*A,i[1]=(f+S)*A,i[2]=(m-w)*A,i[3]=0,i[4]=(f-S)*T,i[5]=(1-(d+p))*T,i[6]=(g+M)*T,i[7]=0,i[8]=(m+w)*_,i[9]=(g-M)*_,i[10]=(1-(d+v))*_,i[11]=0,i[12]=t.x,i[13]=t.y,i[14]=t.z,i[15]=1,this}decompose(t,e,n){const i=this.elements;t.x=i[12],t.y=i[13],t.z=i[14];const r=this.determinantAffine();if(r===0)return n.set(1,1,1),e.identity(),this;let a=Li.set(i[0],i[1],i[2]).length();const o=Li.set(i[4],i[5],i[6]).length(),l=Li.set(i[8],i[9],i[10]).length();r<0&&(a=-a),Sn.copy(this);const c=1/a,h=1/o,u=1/l;return Sn.elements[0]*=c,Sn.elements[1]*=c,Sn.elements[2]*=c,Sn.elements[4]*=h,Sn.elements[5]*=h,Sn.elements[6]*=h,Sn.elements[8]*=u,Sn.elements[9]*=u,Sn.elements[10]*=u,e.setFromRotationMatrix(Sn),n.x=a,n.y=o,n.z=l,this}makePerspective(t,e,n,i,r,a,o=Tn,l=!1){const c=this.elements,h=2*r/(e-t),u=2*r/(n-i),d=(e+t)/(e-t),f=(n+i)/(n-i);let m,v;if(l)m=r/(a-r),v=a*r/(a-r);else if(o===Tn)m=-(a+r)/(a-r),v=-2*a*r/(a-r);else if(o===Ns)m=-a/(a-r),v=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=u,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=m,c[14]=v,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,i,r,a,o=Tn,l=!1){const c=this.elements,h=2/(e-t),u=2/(n-i),d=-(e+t)/(e-t),f=-(n+i)/(n-i);let m,v;if(l)m=1/(a-r),v=a/(a-r);else if(o===Tn)m=-2/(a-r),v=-(a+r)/(a-r);else if(o===Ns)m=-1/(a-r),v=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=u,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=m,c[14]=v,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){const e=this.elements,n=t.elements;for(let i=0;i<16;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}};Vr.prototype.isMatrix4=!0;let xe=Vr;const Li=new L,Sn=new xe,Uu=new L(0,0,0),Fu=new L(1,1,1),ti=new L,Ws=new L,hn=new L,El=new xe,Tl=new Ri;class On{constructor(t=0,e=0,n=0,i=On.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=i}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,i=this._order){return this._x=t,this._y=e,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){const i=t.elements,r=i[0],a=i[4],o=i[8],l=i[1],c=i[5],h=i[9],u=i[2],d=i[6],f=i[10];switch(e){case"XYZ":this._y=Math.asin(te(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-te(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(te(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-te(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(te(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(o,f));break;case"XZY":this._z=Math.asin(-te(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,f),this._y=0);break;default:Ht("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return El.makeRotationFromQuaternion(t),this.setFromRotationMatrix(El,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Tl.setFromEuler(this),this.setFromQuaternion(Tl,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}On.DEFAULT_ORDER="XYZ";class th{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let Ou=0;const Al=new L,Ii=new Ri,Gn=new xe,Xs=new L,cs=new L,Bu=new L,ku=new Ri,Rl=new L(1,0,0),Cl=new L(0,1,0),Pl=new L(0,0,1),Ll={type:"added"},zu={type:"removed"},Di={type:"childadded",child:null},ha={type:"childremoved",child:null};class ze extends Ai{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Ou++}),this.uuid=pi(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=ze.DEFAULT_UP.clone();const t=new L,e=new On,n=new Ri,i=new L(1,1,1);function r(){n.setFromEuler(e,!1)}function a(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new xe},normalMatrix:{value:new Wt}}),this.matrix=new xe,this.matrixWorld=new xe,this.matrixAutoUpdate=ze.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=ze.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new th,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Ii.setFromAxisAngle(t,e),this.quaternion.multiply(Ii),this}rotateOnWorldAxis(t,e){return Ii.setFromAxisAngle(t,e),this.quaternion.premultiply(Ii),this}rotateX(t){return this.rotateOnAxis(Rl,t)}rotateY(t){return this.rotateOnAxis(Cl,t)}rotateZ(t){return this.rotateOnAxis(Pl,t)}translateOnAxis(t,e){return Al.copy(t).applyQuaternion(this.quaternion),this.position.add(Al.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Rl,t)}translateY(t){return this.translateOnAxis(Cl,t)}translateZ(t){return this.translateOnAxis(Pl,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Gn.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Xs.copy(t):Xs.set(t,e,n);const i=this.parent;this.updateWorldMatrix(!0,!1),cs.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Gn.lookAt(cs,Xs,this.up):Gn.lookAt(Xs,cs,this.up),this.quaternion.setFromRotationMatrix(Gn),i&&(Gn.extractRotation(i.matrixWorld),Ii.setFromRotationMatrix(Gn),this.quaternion.premultiply(Ii.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(ue("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Ll),Di.child=t,this.dispatchEvent(Di),Di.child=null):ue("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(zu),ha.child=t,this.dispatchEvent(ha),ha.child=null),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Gn.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Gn.multiply(t.parent.matrixWorld)),t.applyMatrix4(Gn),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Ll),Di.child=t,this.dispatchEvent(Di),Di.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,i=this.children.length;n<i;n++){const a=this.children[n].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);const i=this.children;for(let r=0,a=i.length;r<a;r++)i[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(cs,t,Bu),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(cs,ku,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);const e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverseVisible(t)}traverseAncestors(t){const e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);const t=this.pivot;if(t!==null){const e=t.x,n=t.y,i=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*n-r[8]*i,r[13]+=n-r[1]*e-r[5]*n-r[9]*i,r[14]+=i-r[2]*e-r[6]*n-r[10]*i}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);const e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){const i=this.parent;if(t===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){const r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,n)}}toJSON(t){const e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const i={};i.uuid=this.uuid,i.type=this.type,i.name=this.name,i.castShadow=this.castShadow,i.receiveShadow=this.receiveShadow,i.visible=this.visible,i.frustumCulled=this.frustumCulled,i.renderOrder=this.renderOrder,i.static=this.static,i.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.pivot!==null&&(i.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(i.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(i.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),i.instanceInfo=this._instanceInfo.map(o=>({...o})),i.availableInstanceIds=this._availableInstanceIds.slice(),i.availableGeometryIds=this._availableGeometryIds.slice(),i.nextIndexStart=this._nextIndexStart,i.nextVertexStart=this._nextVertexStart,i.geometryCount=this._geometryCount,i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.matricesTexture=this._matricesTexture.toJSON(t),i.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(i.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(i.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=r(t.geometries,this.geometry);const o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){const l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){const u=l[c];r(t.shapes,u)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(t.materials,this.material[l]));i.material=o}else i.material=r(t.materials,this.material);if(this.children.length>0){i.children=[];for(let o=0;o<this.children.length;o++)i.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){i.animations=[];for(let o=0;o<this.animations.length;o++){const l=this.animations[o];i.animations.push(r(t.animations,l))}}if(e){const o=a(t.geometries),l=a(t.materials),c=a(t.textures),h=a(t.images),u=a(t.shapes),d=a(t.skeletons),f=a(t.animations),m=a(t.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),d.length>0&&(n.skeletons=d),f.length>0&&(n.animations=f),m.length>0&&(n.nodes=m)}return n.object=i,n;function a(o){const l=[];for(const c in o){const h=o[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){const i=t.children[n];this.add(i.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}}ze.DEFAULT_UP=new L(0,1,0);ze.DEFAULT_MATRIX_AUTO_UPDATE=!0;ze.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;class ge extends ze{constructor(){super(),this.isGroup=!0,this.type="Group"}}const Gu={type:"move"};class ua{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new ge,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new ge,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new L,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new L),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new ge,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new L,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new L,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const e=this._hand;if(e)for(const n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let i=null,r=null,a=null;const o=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){a=!0;for(const v of t.hand.values()){const g=e.getJointPose(v,n),p=this._getHandJoint(c,v);g!==null&&(p.matrix.fromArray(g.transform.matrix),p.matrix.decompose(p.position,p.quaternion,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=g.radius),p.visible=g!==null}const h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],d=h.position.distanceTo(u.position),f=.02,m=.005;c.inputState.pinching&&d>f+m?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&d<=f-m&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));o!==null&&(i=e.getPose(t.targetRaySpace,n),i===null&&r!==null&&(i=r),i!==null&&(o.matrix.fromArray(i.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,i.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(i.linearVelocity)):o.hasLinearVelocity=!1,i.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(i.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Gu)))}return o!==null&&(o.visible=i!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){const n=new ge;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}}const eh={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ei={h:0,s:0,l:0},qs={h:0,s:0,l:0};function da(s,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?s+(t-s)*6*e:e<1/2?t:e<2/3?s+(t-s)*6*(2/3-e):s}class Gt{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){const i=t;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=be){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,le.colorSpaceToWorking(this,e),this}setRGB(t,e,n,i=le.workingColorSpace){return this.r=t,this.g=e,this.b=n,le.colorSpaceToWorking(this,i),this}setHSL(t,e,n,i=le.workingColorSpace){if(t=Au(t,1),e=te(e,0,1),n=te(n,0,1),e===0)this.r=this.g=this.b=n;else{const r=n<=.5?n*(1+e):n+e-n*e,a=2*n-r;this.r=da(a,r,t+1/3),this.g=da(a,r,t),this.b=da(a,r,t-1/3)}return le.colorSpaceToWorking(this,i),this}setStyle(t,e=be){function n(r){r!==void 0&&parseFloat(r)<1&&Ht("Color: Alpha component of "+t+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(t)){let r;const a=i[1],o=i[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:Ht("Color: Unknown color model "+t)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(t)){const r=i[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);Ht("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=be){const n=eh[t.toLowerCase()];return n!==void 0?this.setHex(n,e):Ht("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Jn(t.r),this.g=Jn(t.g),this.b=Jn(t.b),this}copyLinearToSRGB(t){return this.r=ts(t.r),this.g=ts(t.g),this.b=ts(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=be){return le.workingToColorSpace(Qe.copy(this),t),Math.round(te(Qe.r*255,0,255))*65536+Math.round(te(Qe.g*255,0,255))*256+Math.round(te(Qe.b*255,0,255))}getHexString(t=be){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=le.workingColorSpace){le.workingToColorSpace(Qe.copy(this),e);const n=Qe.r,i=Qe.g,r=Qe.b,a=Math.max(n,i,r),o=Math.min(n,i,r);let l,c;const h=(o+a)/2;if(o===a)l=0,c=0;else{const u=a-o;switch(c=h<=.5?u/(a+o):u/(2-a-o),a){case n:l=(i-r)/u+(i<r?6:0);break;case i:l=(r-n)/u+2;break;case r:l=(n-i)/u+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=le.workingColorSpace){return le.workingToColorSpace(Qe.copy(this),e),t.r=Qe.r,t.g=Qe.g,t.b=Qe.b,t}getStyle(t=be){le.workingToColorSpace(Qe.copy(this),t);const e=Qe.r,n=Qe.g,i=Qe.b;return t!==be?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(t,e,n){return this.getHSL(ei),this.setHSL(ei.h+t,ei.s+e,ei.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(ei),t.getHSL(qs);const n=ra(ei.h,qs.h,e),i=ra(ei.s,qs.s,e),r=ra(ei.l,qs.l,e);return this.setHSL(n,i,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const e=this.r,n=this.g,i=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*i,this.g=r[1]*e+r[4]*n+r[7]*i,this.b=r[2]*e+r[5]*n+r[8]*i,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Qe=new Gt;Gt.NAMES=eh;class zo{constructor(t,e=1,n=1e3){this.isFog=!0,this.name="",this.color=new Gt(t),this.near=e,this.far=n}clone(){return new zo(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}}class Hu extends ze{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new On,this.environmentIntensity=1,this.environmentRotation=new On,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}}const yn=new L,Hn=new L,fa=new L,Vn=new L,Ni=new L,Ui=new L,Il=new L,pa=new L,ma=new L,ga=new L,xa=new Pe,_a=new Pe,va=new Pe;class gn{constructor(t=new L,e=new L,n=new L){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,i){i.subVectors(n,e),yn.subVectors(t,e),i.cross(yn);const r=i.lengthSq();return r>0?i.multiplyScalar(1/Math.sqrt(r)):i.set(0,0,0)}static getBarycoord(t,e,n,i,r){yn.subVectors(i,e),Hn.subVectors(n,e),fa.subVectors(t,e);const a=yn.dot(yn),o=yn.dot(Hn),l=yn.dot(fa),c=Hn.dot(Hn),h=Hn.dot(fa),u=a*c-o*o;if(u===0)return r.set(0,0,0),null;const d=1/u,f=(c*l-o*h)*d,m=(a*h-o*l)*d;return r.set(1-f-m,m,f)}static containsPoint(t,e,n,i){return this.getBarycoord(t,e,n,i,Vn)===null?!1:Vn.x>=0&&Vn.y>=0&&Vn.x+Vn.y<=1}static getInterpolation(t,e,n,i,r,a,o,l){return this.getBarycoord(t,e,n,i,Vn)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Vn.x),l.addScaledVector(a,Vn.y),l.addScaledVector(o,Vn.z),l)}static getInterpolatedAttribute(t,e,n,i,r,a){return xa.setScalar(0),_a.setScalar(0),va.setScalar(0),xa.fromBufferAttribute(t,e),_a.fromBufferAttribute(t,n),va.fromBufferAttribute(t,i),a.setScalar(0),a.addScaledVector(xa,r.x),a.addScaledVector(_a,r.y),a.addScaledVector(va,r.z),a}static isFrontFacing(t,e,n,i){return yn.subVectors(n,e),Hn.subVectors(t,e),yn.cross(Hn).dot(i)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,i){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[i]),this}setFromAttributeAndIndices(t,e,n,i){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,i),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return yn.subVectors(this.c,this.b),Hn.subVectors(this.a,this.b),yn.cross(Hn).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return gn.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return gn.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,i,r){return gn.getInterpolation(t,this.a,this.b,this.c,e,n,i,r)}containsPoint(t){return gn.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return gn.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){const n=this.a,i=this.b,r=this.c;let a,o;Ni.subVectors(i,n),Ui.subVectors(r,n),pa.subVectors(t,n);const l=Ni.dot(pa),c=Ui.dot(pa);if(l<=0&&c<=0)return e.copy(n);ma.subVectors(t,i);const h=Ni.dot(ma),u=Ui.dot(ma);if(h>=0&&u<=h)return e.copy(i);const d=l*u-h*c;if(d<=0&&l>=0&&h<=0&&l-h>0)return a=l/(l-h),e.copy(n).addScaledVector(Ni,a);ga.subVectors(t,r);const f=Ni.dot(ga),m=Ui.dot(ga);if(m>=0&&f<=m)return e.copy(r);const v=f*c-l*m;if(v<=0&&c>=0&&m<=0)return o=c/(c-m),e.copy(n).addScaledVector(Ui,o);const g=h*m-f*u;if(g<=0&&u-h>=0&&f-m>=0)return Il.subVectors(r,i),o=(u-h)/(u-h+(f-m)),e.copy(i).addScaledVector(Il,o);const p=1/(g+v+d);return a=v*p,o=d*p,e.copy(n).addScaledVector(Ni,a).addScaledVector(Ui,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}class Ci{constructor(t=new L(1/0,1/0,1/0),e=new L(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(bn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(bn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){const n=bn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);const n=t.geometry;if(n!==void 0){const r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,bn):bn.fromBufferAttribute(r,a),bn.applyMatrix4(t.matrixWorld),this.expandByPoint(bn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Ys.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Ys.copy(n.boundingBox)),Ys.applyMatrix4(t.matrixWorld),this.union(Ys)}const i=t.children;for(let r=0,a=i.length;r<a;r++)this.expandByObject(i[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,bn),bn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(hs),$s.subVectors(this.max,hs),Fi.subVectors(t.a,hs),Oi.subVectors(t.b,hs),Bi.subVectors(t.c,hs),ni.subVectors(Oi,Fi),ii.subVectors(Bi,Oi),vi.subVectors(Fi,Bi);let e=[0,-ni.z,ni.y,0,-ii.z,ii.y,0,-vi.z,vi.y,ni.z,0,-ni.x,ii.z,0,-ii.x,vi.z,0,-vi.x,-ni.y,ni.x,0,-ii.y,ii.x,0,-vi.y,vi.x,0];return!Ma(e,Fi,Oi,Bi,$s)||(e=[1,0,0,0,1,0,0,0,1],!Ma(e,Fi,Oi,Bi,$s))?!1:(Zs.crossVectors(ni,ii),e=[Zs.x,Zs.y,Zs.z],Ma(e,Fi,Oi,Bi,$s))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,bn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(bn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Wn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Wn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Wn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Wn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Wn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Wn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Wn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Wn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Wn),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}}const Wn=[new L,new L,new L,new L,new L,new L,new L,new L],bn=new L,Ys=new Ci,Fi=new L,Oi=new L,Bi=new L,ni=new L,ii=new L,vi=new L,hs=new L,$s=new L,Zs=new L,Mi=new L;function Ma(s,t,e,n,i){for(let r=0,a=s.length-3;r<=a;r+=3){Mi.fromArray(s,r);const o=i.x*Math.abs(Mi.x)+i.y*Math.abs(Mi.y)+i.z*Math.abs(Mi.z),l=t.dot(Mi),c=e.dot(Mi),h=n.dot(Mi);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}const Oe=new L,Ks=new rt;let Vu=0;class xn extends Ai{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Vu++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Zc,this.updateRanges=[],this.gpuType=En,this.version=0,this._normalizationScale=t!==void 0?Xr(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let i=0,r=this.itemSize;i<r;i++)this.array[t+i]=e.array[n+i];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Ks.fromBufferAttribute(this,e),Ks.applyMatrix3(t),this.setXY(e,Ks.x,Ks.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Oe.fromBufferAttribute(this,e),Oe.applyMatrix3(t),this.setXYZ(e,Oe.x,Oe.y,Oe.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Oe.fromBufferAttribute(this,e),Oe.applyMatrix4(t),this.setXYZ(e,Oe.x,Oe.y,Oe.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Oe.fromBufferAttribute(this,e),Oe.applyNormalMatrix(t),this.setXYZ(e,Oe.x,Oe.y,Oe.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Oe.fromBufferAttribute(this,e),Oe.transformDirection(t),this.setXYZ(e,Oe.x,Oe.y,Oe.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,i){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),i=this._normalize(i)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this}setXYZW(t,e,n,i,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),i=this._normalize(i),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){const e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):Jc(t,this.array)}_normalize(t){const e=this._normalizationScale;return e!==void 0?Math.round(t*e):Qc(t,this.array)}}class nh extends xn{constructor(t,e,n){super(new Uint16Array(t),e,n)}}class ih extends xn{constructor(t,e,n){super(new Uint32Array(t),e,n)}}class ce extends xn{constructor(t,e,n){super(new Float32Array(t),e,n)}}const Wu=new Ci,us=new L,Sa=new L;class as{constructor(t=new L,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){const n=this.center;e!==void 0?n.copy(e):Wu.setFromPoints(t).getCenter(n);let i=0;for(let r=0,a=t.length;r<a;r++)i=Math.max(i,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(i),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){const e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){const n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;us.subVectors(t,this.center);const e=us.lengthSq();if(e>this.radius*this.radius){const n=Math.sqrt(e),i=(n-this.radius)*.5;this.center.addScaledVector(us,i/n),this.radius+=i}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Sa.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(us.copy(t.center).add(Sa)),this.expandByPoint(us.copy(t.center).sub(Sa))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}}let Xu=0;const fn=new xe,ya=new ze,ki=new L,un=new Ci,ds=new Ci,Xe=new L;class ke extends Ai{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Xu++}),this.uuid=pi(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(bu(t)?ih:nh)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){const e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const r=new Wt().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}const i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(t),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return fn.makeRotationFromQuaternion(t),this.applyMatrix4(fn),this}rotateX(t){return fn.makeRotationX(t),this.applyMatrix4(fn),this}rotateY(t){return fn.makeRotationY(t),this.applyMatrix4(fn),this}rotateZ(t){return fn.makeRotationZ(t),this.applyMatrix4(fn),this}translate(t,e,n){return fn.makeTranslation(t,e,n),this.applyMatrix4(fn),this}scale(t,e,n){return fn.makeScale(t,e,n),this.applyMatrix4(fn),this}lookAt(t){return ya.lookAt(t),ya.updateMatrix(),this.applyMatrix4(ya.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(ki).negate(),this.translate(ki.x,ki.y,ki.z),this}setFromPoints(t){const e=this.getAttribute("position");if(e===void 0){const n=[];for(let i=0,r=t.length;i<r;i++){const a=t[i];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new ce(n,3))}else{const n=Math.min(t.length,e.count);for(let i=0;i<n;i++){const r=t[i];e.setXYZ(i,r.x,r.y,r.z||0)}t.length>e.count&&Ht("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Ci);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){ue("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new L(-1/0,-1/0,-1/0),new L(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,i=e.length;n<i;n++){const r=e[n];un.setFromBufferAttribute(r),this.morphTargetsRelative?(Xe.addVectors(this.boundingBox.min,un.min),this.boundingBox.expandByPoint(Xe),Xe.addVectors(this.boundingBox.max,un.max),this.boundingBox.expandByPoint(Xe)):(this.boundingBox.expandByPoint(un.min),this.boundingBox.expandByPoint(un.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&ue('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new as);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){ue("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new L,1/0);return}if(t){const n=this.boundingSphere.center;if(un.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){const o=e[r];ds.setFromBufferAttribute(o),this.morphTargetsRelative?(Xe.addVectors(un.min,ds.min),un.expandByPoint(Xe),Xe.addVectors(un.max,ds.max),un.expandByPoint(Xe)):(un.expandByPoint(ds.min),un.expandByPoint(ds.max))}un.getCenter(n);let i=0;for(let r=0,a=t.count;r<a;r++)Xe.fromBufferAttribute(t,r),i=Math.max(i,n.distanceToSquared(Xe));if(e)for(let r=0,a=e.length;r<a;r++){const o=e[r],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)Xe.fromBufferAttribute(o,c),l&&(ki.fromBufferAttribute(t,c),Xe.add(ki)),i=Math.max(i,n.distanceToSquared(Xe))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&ue('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){ue("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=e.position,i=e.normal,r=e.uv;let a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new xn(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));const o=[],l=[],c=new Uint8Array(n.count);for(let U=0;U<n.count;U++)o[U]=new L,l[U]=new L;const h=new L,u=new L,d=new L,f=new rt,m=new rt,v=new rt,g=new L,p=new L;function M(U,C,I){c[U]=c[C]=c[I]=1,h.fromBufferAttribute(n,U),u.fromBufferAttribute(n,C),d.fromBufferAttribute(n,I),f.fromBufferAttribute(r,U),m.fromBufferAttribute(r,C),v.fromBufferAttribute(r,I),u.sub(h),d.sub(h),m.sub(f),v.sub(f);const O=1/(m.x*v.y-v.x*m.y);isFinite(O)&&(g.copy(u).multiplyScalar(v.y).addScaledVector(d,-m.y).multiplyScalar(O),p.copy(d).multiplyScalar(m.x).addScaledVector(u,-v.x).multiplyScalar(O),o[U].add(g),o[C].add(g),o[I].add(g),l[U].add(p),l[C].add(p),l[I].add(p))}let w=this.groups;w.length===0&&(w=[{start:0,count:t.count}]);for(let U=0,C=w.length;U<C;++U){const I=w[U],O=I.start,V=I.count;for(let D=O,G=O+V;D<G;D+=3)M(t.getX(D+0),t.getX(D+1),t.getX(D+2))}const S=new L,A=new L,T=new L,_=new L;function E(U){T.fromBufferAttribute(i,U),_.copy(T);const C=o[U];S.copy(C),S.sub(T.multiplyScalar(T.dot(C))).normalize(),A.crossVectors(_,C);const O=A.dot(l[U])<0?-1:1;a.setXYZW(U,S.x,S.y,S.z,O)}for(let U=0,C=n.count;U<C;++U)c[U]&&E(U);this._transformed=!0}computeVertexNormals(){const t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new xn(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let d=0,f=n.count;d<f;d++)n.setXYZ(d,0,0,0);const i=new L,r=new L,a=new L,o=new L,l=new L,c=new L,h=new L,u=new L;if(t)for(let d=0,f=t.count;d<f;d+=3){const m=t.getX(d+0),v=t.getX(d+1),g=t.getX(d+2);i.fromBufferAttribute(e,m),r.fromBufferAttribute(e,v),a.fromBufferAttribute(e,g),h.subVectors(a,r),u.subVectors(i,r),h.cross(u),o.fromBufferAttribute(n,m),l.fromBufferAttribute(n,v),c.fromBufferAttribute(n,g),o.add(h),l.add(h),c.add(h),n.setXYZ(m,o.x,o.y,o.z),n.setXYZ(v,l.x,l.y,l.z),n.setXYZ(g,c.x,c.y,c.z)}else for(let d=0,f=e.count;d<f;d+=3)i.fromBufferAttribute(e,d+0),r.fromBufferAttribute(e,d+1),a.fromBufferAttribute(e,d+2),h.subVectors(a,r),u.subVectors(i,r),h.cross(u),n.setXYZ(d+0,h.x,h.y,h.z),n.setXYZ(d+1,h.x,h.y,h.z),n.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Xe.fromBufferAttribute(t,e),Xe.normalize(),t.setXYZ(e,Xe.x,Xe.y,Xe.z)}toNonIndexed(){function t(o,l){const c=o.array,h=o.itemSize,u=o.normalized,d=new c.constructor(l.length*h);let f=0,m=0;for(let v=0,g=l.length;v<g;v++){o.isInterleavedBufferAttribute?f=l[v]*o.data.stride+o.offset:f=l[v]*h;for(let p=0;p<h;p++)d[m++]=c[f++]}return new xn(d,h,u)}if(this.index===null)return Ht("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const e=new ke,n=this.index.array,i=this.attributes;for(const o in i){const l=i[o],c=t(l,n);e.setAttribute(o,c)}const r=this.morphAttributes;for(const o in r){const l=[],c=r[o];for(let h=0,u=c.length;h<u;h++){const d=c[h],f=t(d,n);l.push(f)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;const a=this.groups;for(let o=0,l=a.length;o<l;o++){const c=a[o];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){const t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};const e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});const n=this.attributes;for(const l in n){const c=n[l];t.data.attributes[l]=c.toJSON(t.data)}const i={};let r=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],h=[];for(let u=0,d=c.length;u<d;u++){const f=c[u];h.push(f.toJSON(t.data))}h.length>0&&(i[l]=h,r=!0)}r&&(t.data.morphAttributes=i,t.data.morphTargetsRelative=this.morphTargetsRelative);const a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));const o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const e={};this.name=t.name;const n=t.index;n!==null&&this.setIndex(n.clone());const i=t.attributes;for(const c in i){const h=i[c];this.setAttribute(c,h.clone(e))}const r=t.morphAttributes;for(const c in r){const h=[],u=r[c];for(let d=0,f=u.length;d<f;d++)h.push(u[d].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;const a=t.groups;for(let c=0,h=a.length;c<h;c++){const u=a[c];this.addGroup(u.start,u.count,u.materialIndex)}const o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());const l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}}class qu{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=Zc,this.updateRanges=[],this.version=0,this.uuid=pi()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let i=0,r=this.stride;i<r;i++)this.array[t+i]=e.array[n+i];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});const e=Dl(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=this.array.slice(0).buffer);const n=new this.array.constructor(t.arrayBuffers[e]),i=new this.constructor(n,this.stride);return i.setUsage(this.usage),i}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});const e=Dl(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=Array.from(new Uint32Array(this.array.slice(0).buffer)));const n={uuid:this.uuid,buffer:e,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}}function Dl(s){return s.buffer._uuid===void 0&&(s.buffer._uuid=pi()),s.byteOffset===0&&s.byteLength===s.buffer.byteLength?s.buffer._uuid:s.buffer._uuid+":"+s.byteOffset+":"+s.byteLength}const en=new L;class Ur{constructor(t,e,n,i=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=i,this._normalizationScale=t!==void 0?Xr(t.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)en.fromBufferAttribute(this,e),en.applyMatrix4(t),this.setXYZ(e,en.x,en.y,en.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)en.fromBufferAttribute(this,e),en.applyNormalMatrix(t),this.setXYZ(e,en.x,en.y,en.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)en.fromBufferAttribute(this,e),en.transformDirection(t),this.setXYZ(e,en.x,en.y,en.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=this._denormalize(e)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=this._denormalize(e)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=this._denormalize(e)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=this._denormalize(e)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,i){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n),i=this._normalize(i)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=i,this}setXYZW(t,e,n,i,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n),i=this._normalize(i),r=this._normalize(r)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=i,this.data.array[t+3]=r,this}clone(t){if(t===void 0){Nr("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let n=0;n<this.count;n++){const i=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[i+r])}return new xn(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new Ur(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){Nr("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let n=0;n<this.count;n++){const i=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[i+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(t){const e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):Jc(t,this.data.array)}_normalize(t){const e=this._normalizationScale;return e!==void 0?Math.round(t*e):Qc(t,this.data.array)}}const ba=new L,Yu=new L,$u=new Wt;class oi{constructor(t=new L(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,i){return this.normal.set(t,e,n),this.constant=i,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){const i=ba.subVectors(n,e).cross(Yu.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(i,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){const i=t.delta(ba),r=this.normal.dot(i);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;const a=-(t.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:e.copy(t.start).addScaledVector(i,a)}intersectsLine(t){const e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){const n=e||$u.getNormalMatrix(t),i=this.coplanarPoint(ba).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}}let Zu=0;class mi extends Ai{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Zu++}),this.uuid=pi(),this.name="",this.type="Material",this.blending=ji,this.side=bi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Lc,this.blendDst=Ic,this.blendEquation=Ki,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Gt(0,0,0),this.blendAlpha=0,this.depthFunc=Ps,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=xu,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=ia,this.stencilZFail=ia,this.stencilZPass=ia,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const e in t){const n=t[e];if(n===void 0){Ht(`Material: parameter '${e}' has value of undefined.`);continue}const i=this[e];if(i===void 0){Ht(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(n):i&&i.isVector2&&n&&n.isVector2||i&&i.isEuler&&n&&n.isEuler||i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[e]=n}}toJSON(t){const e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});const n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(r){const a=[];for(const o in r){const l=r[o];delete l.metadata,a.push(l)}return a}if(e){const r=i(t.textures),a=i(t.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new Gt().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n=>new oi().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new rt().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new rt().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const e=t.clippingPlanes;let n=null;if(e!==null){const i=e.length;n=new Array(i);for(let r=0;r!==i;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}}class Dn extends mi{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Gt(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}let zi;const fs=new L,Gi=new L,Hi=new L,Vi=new rt,ps=new rt,sh=new xe,Js=new L,ms=new L,Qs=new L,Nl=new rt,wa=new rt,Ul=new rt;class Zn extends ze{constructor(t=new Dn){if(super(),this.isSprite=!0,this.type="Sprite",zi===void 0){zi=new ke;const e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new qu(e,5);zi.setIndex([0,1,2,0,2,3]),zi.setAttribute("position",new Ur(n,3,0,!1)),zi.setAttribute("uv",new Ur(n,2,3,!1))}this.geometry=zi,this.material=t,this.center=new rt(.5,.5),this.count=1}intersectsFrustum(t){return t.intersectsSprite(this)}raycast(t,e){t.camera===null&&ue('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Gi.setFromMatrixScale(this.matrixWorld),sh.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),Hi.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Gi.multiplyScalar(-Hi.z);const n=this.material.rotation;let i,r;n!==0&&(r=Math.cos(n),i=Math.sin(n));const a=this.center;js(Js.set(-.5,-.5,0),Hi,a,Gi,i,r),js(ms.set(.5,-.5,0),Hi,a,Gi,i,r),js(Qs.set(.5,.5,0),Hi,a,Gi,i,r),Nl.set(0,0),wa.set(1,0),Ul.set(1,1);let o=t.ray.intersectTriangle(Js,ms,Qs,!1,fs);if(o===null&&(js(ms.set(-.5,.5,0),Hi,a,Gi,i,r),wa.set(0,1),o=t.ray.intersectTriangle(Js,Qs,ms,!1,fs),o===null))return;const l=t.ray.origin.distanceTo(fs);l<t.near||l>t.far||e.push({distance:l,point:fs.clone(),uv:gn.getInterpolation(fs,Js,ms,Qs,Nl,wa,Ul,new rt),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}toJSON(t){const e=super.toJSON(t);return e.object.center=this.center.toArray(),e}}function js(s,t,e,n,i,r){Vi.subVectors(s,e).addScalar(.5).multiply(n),i!==void 0?(ps.x=r*Vi.x-i*Vi.y,ps.y=i*Vi.x+r*Vi.y):ps.copy(Vi),s.copy(t),s.x+=ps.x,s.y+=ps.y,s.applyMatrix4(sh)}const Xn=new L,Ea=new L,tr=new L,er=new L;class rh{constructor(t=new L,e=new L(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Xn)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);const n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const e=Xn.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Xn.copy(this.origin).addScaledVector(this.direction,e),Xn.distanceToSquared(t))}distanceSqToSegment(t,e,n,i){Ea.copy(t).add(e).multiplyScalar(.5),tr.copy(e).sub(t).normalize(),er.copy(this.origin).sub(Ea);const r=t.distanceTo(e)*.5,a=-this.direction.dot(tr),o=er.dot(this.direction),l=-er.dot(tr),c=er.lengthSq(),h=Math.abs(1-a*a);let u,d,f,m;if(h>0)if(u=a*l-o,d=a*o-l,m=r*h,u>=0)if(d>=-m)if(d<=m){const v=1/h;u*=v,d*=v,f=u*(u+a*d+2*o)+d*(a*u+d+2*l)+c}else d=r,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*l)+c;else d=-r,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*l)+c;else d<=-m?(u=Math.max(0,-(-a*r+o)),d=u>0?-r:Math.min(Math.max(-r,-l),r),f=-u*u+d*(d+2*l)+c):d<=m?(u=0,d=Math.min(Math.max(-r,-l),r),f=d*(d+2*l)+c):(u=Math.max(0,-(a*r+o)),d=u>0?r:Math.min(Math.max(-r,-l),r),f=-u*u+d*(d+2*l)+c);else d=a>0?-r:r,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),i&&i.copy(Ea).addScaledVector(tr,d),f}intersectSphere(t,e){if(t.radius<0)return null;Xn.subVectors(t.center,this.origin);const n=Xn.dot(this.direction),i=Xn.dot(Xn)-n*n,r=t.radius*t.radius;if(i>r)return null;const a=Math.sqrt(r-i),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){const n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){const e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,i,r,a,o,l;const c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(n=(t.min.x-d.x)*c,i=(t.max.x-d.x)*c):(n=(t.max.x-d.x)*c,i=(t.min.x-d.x)*c),h>=0?(r=(t.min.y-d.y)*h,a=(t.max.y-d.y)*h):(r=(t.max.y-d.y)*h,a=(t.min.y-d.y)*h),n>a||r>i||((r>n||isNaN(n))&&(n=r),(a<i||isNaN(i))&&(i=a),u>=0?(o=(t.min.z-d.z)*u,l=(t.max.z-d.z)*u):(o=(t.max.z-d.z)*u,l=(t.min.z-d.z)*u),n>l||o>i)||((o>n||n!==n)&&(n=o),(l<i||i!==i)&&(i=l),i<0)?null:this.at(n>=0?n:i,e)}intersectsBox(t){return this.intersectBox(t,Xn)!==null}intersectTriangle(t,e,n,i,r){const a=this.origin,o=this.direction,l=o.x,c=o.y,h=o.z,u=t.x-a.x,d=t.y-a.y,f=t.z-a.z,m=e.x-a.x,v=e.y-a.y,g=e.z-a.z,p=n.x-a.x,M=n.y-a.y,w=n.z-a.z,S=Math.abs(l),A=Math.abs(c),T=Math.abs(h);let _,E,U,C,I,O,V,D,G,Y,B,nt;if(S>=A&&S>=T?(U=l,O=u,G=m,nt=p,l>=0?(_=c,E=h,C=d,I=f,V=v,D=g,Y=M,B=w):(_=h,E=c,C=f,I=d,V=g,D=v,Y=w,B=M)):A>=T?(U=c,O=d,G=v,nt=M,c>=0?(_=h,E=l,C=f,I=u,V=g,D=m,Y=w,B=p):(_=l,E=h,C=u,I=f,V=m,D=g,Y=p,B=w)):(U=h,O=f,G=g,nt=w,h>=0?(_=l,E=c,C=u,I=d,V=m,D=v,Y=p,B=M):(_=c,E=l,C=d,I=u,V=v,D=m,Y=M,B=p)),U===0)return null;const X=_/U,j=E/U,et=1/U,At=C-X*O,kt=I-j*O,$=V-X*G,Mt=D-j*G,Rt=Y-X*nt,Ft=B-j*nt,St=Rt*Mt-Ft*$,Ot=At*Ft-kt*Rt,Ee=$*kt-Mt*At;if(i){if(St<0||Ot<0||Ee<0)return null}else if((St<0||Ot<0||Ee<0)&&(St>0||Ot>0||Ee>0))return null;const zt=St+Ot+Ee;if(zt===0)return null;const Qt=et*(St*O+Ot*G+Ee*nt);return(zt>0?Qt<0:Qt>0)?null:this.at(Qt/zt,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class Ae extends mi{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Gt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new On,this.combine=Wr,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const Fl=new xe,Si=new rh,nr=new as,Ol=new L,ir=new L,sr=new L,rr=new L,Ta=new L,ar=new L,Bl=new L,or=new L;class wt extends ze{constructor(t=new ke,e=new Ae){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=i.length;r<a;r++){const o=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){const n=this.geometry,i=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;e.fromBufferAttribute(i,t);const o=this.morphTargetInfluences;if(r&&o){ar.set(0,0,0);for(let l=0,c=r.length;l<c;l++){const h=o[l],u=r[l];h!==0&&(Ta.fromBufferAttribute(u,t),a?ar.addScaledVector(Ta,h):ar.addScaledVector(Ta.sub(e),h))}e.add(ar)}return e}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){const n=this.geometry,i=this.material,r=this.matrixWorld;i!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),nr.copy(n.boundingSphere),nr.applyMatrix4(r),Si.copy(t.ray).recast(t.near),!(nr.containsPoint(Si.origin)===!1&&(Si.intersectSphere(nr,Ol)===null||Si.origin.distanceToSquared(Ol)>(t.far-t.near)**2))&&(Fl.copy(r).invert(),Si.copy(t.ray).applyMatrix4(Fl),!(n.boundingBox!==null&&Si.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,Si)))}_computeIntersections(t,e,n){let i;const r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,d=r.groups,f=r.drawRange;if(o!==null)if(Array.isArray(a))for(let m=0,v=d.length;m<v;m++){const g=d[m],p=a[g.materialIndex],M=Math.max(g.start,f.start),w=Math.min(o.count,Math.min(g.start+g.count,f.start+f.count));for(let S=M,A=w;S<A;S+=3){const T=o.getX(S),_=o.getX(S+1),E=o.getX(S+2);i=lr(this,p,t,n,c,h,u,T,_,E),i&&(i.faceIndex=Math.floor(S/3),i.face.materialIndex=g.materialIndex,e.push(i))}}else{const m=Math.max(0,f.start),v=Math.min(o.count,f.start+f.count);for(let g=m,p=v;g<p;g+=3){const M=o.getX(g),w=o.getX(g+1),S=o.getX(g+2);i=lr(this,a,t,n,c,h,u,M,w,S),i&&(i.faceIndex=Math.floor(g/3),e.push(i))}}else if(l!==void 0)if(Array.isArray(a))for(let m=0,v=d.length;m<v;m++){const g=d[m],p=a[g.materialIndex],M=Math.max(g.start,f.start),w=Math.min(l.count,Math.min(g.start+g.count,f.start+f.count));for(let S=M,A=w;S<A;S+=3){const T=S,_=S+1,E=S+2;i=lr(this,p,t,n,c,h,u,T,_,E),i&&(i.faceIndex=Math.floor(S/3),i.face.materialIndex=g.materialIndex,e.push(i))}}else{const m=Math.max(0,f.start),v=Math.min(l.count,f.start+f.count);for(let g=m,p=v;g<p;g+=3){const M=g,w=g+1,S=g+2;i=lr(this,a,t,n,c,h,u,M,w,S),i&&(i.faceIndex=Math.floor(g/3),e.push(i))}}}}function Ku(s,t,e,n,i,r,a,o){let l;if(t.side===cn?l=n.intersectTriangle(a,r,i,!0,o):l=n.intersectTriangle(i,r,a,t.side===bi,o),l===null)return null;or.copy(o),or.applyMatrix4(s.matrixWorld);const c=e.ray.origin.distanceTo(or);return c<e.near||c>e.far?null:{distance:c,point:or.clone(),object:s}}function lr(s,t,e,n,i,r,a,o,l,c){s.getVertexPosition(o,ir),s.getVertexPosition(l,sr),s.getVertexPosition(c,rr);const h=Ku(s,t,e,n,ir,sr,rr,Bl);if(h){const u=new L;gn.getBarycoord(Bl,ir,sr,rr,u),i&&(h.uv=gn.getInterpolatedAttribute(i,o,l,c,u,new rt)),r&&(h.uv1=gn.getInterpolatedAttribute(r,o,l,c,u,new rt)),a&&(h.normal=gn.getInterpolatedAttribute(a,o,l,c,u,new L),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));const d={a:o,b:l,c,normal:new L,materialIndex:0};gn.getNormal(ir,sr,rr,d.normal),h.face=d,h.barycoord=u}return h}class ah extends je{constructor(t=null,e=1,n=1,i,r,a,o,l,c=$e,h=$e,u,d){super(null,a,o,l,c,h,i,r,u,d),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class kl extends xn{constructor(t,e,n,i=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){const t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}}const Wi=new xe,zl=new xe,cr=[],Gl=new Ci,Ju=new xe,gs=new wt,xs=new as;class Qu extends wt{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new kl(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let i=0;i<n;i++)this.setMatrixAt(i,Ju)}computeBoundingBox(){const t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Ci),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Wi),Gl.copy(t.boundingBox).applyMatrix4(Wi),this.boundingBox.union(Gl)}computeBoundingSphere(){const t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new as),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Wi),xs.copy(t.boundingSphere).applyMatrix4(Wi),this.boundingSphere.union(xs)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){const n=e.morphTargetInfluences,i=this.morphTexture.source.data.data,r=n.length+1,a=t*r+1;for(let o=0;o<n.length;o++)n[o]=i[a+o]}raycast(t,e){const n=this.matrixWorld,i=this.count;if(gs.geometry=this.geometry,gs.material=this.material,gs.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),xs.copy(this.boundingSphere),xs.applyMatrix4(n),t.ray.intersectsSphere(xs)!==!1))for(let r=0;r<i;r++){this.getMatrixAt(r,Wi),zl.multiplyMatrices(n,Wi),gs.matrixWorld=zl,gs.raycast(t,cr);for(let a=0,o=cr.length;a<o;a++){const l=cr[a];l.instanceId=r,l.object=this,e.push(l)}cr.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new kl(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){const n=e.morphTargetInfluences,i=n.length+1;this.morphTexture===null&&(this.morphTexture=new ah(new Float32Array(i*this.count),i,this.count,Uo,En));const r=this.morphTexture.source.data.data;let a=0;for(let c=0;c<n.length;c++)a+=n[c];const o=this.geometry.morphTargetsRelative?1:1-a,l=i*t;return r[l]=o,r.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}}const yi=new as,ju=new rt(.5,.5),hr=new L;class Us{constructor(t=new oi,e=new oi,n=new oi,i=new oi,r=new oi,a=new oi){this.planes=[t,e,n,i,r,a]}set(t,e,n,i,r,a){const o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(n),o[3].copy(i),o[4].copy(r),o[5].copy(a),this}copy(t){const e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Tn,n=!1){const i=this.planes,r=t.elements,a=r[0],o=r[1],l=r[2],c=r[3],h=r[4],u=r[5],d=r[6],f=r[7],m=r[8],v=r[9],g=r[10],p=r[11],M=r[12],w=r[13],S=r[14],A=r[15];if(i[0].setComponents(c-a,f-h,p-m,A-M).normalize(),i[1].setComponents(c+a,f+h,p+m,A+M).normalize(),i[2].setComponents(c+o,f+u,p+v,A+w).normalize(),i[3].setComponents(c-o,f-u,p-v,A-w).normalize(),n)i[4].setComponents(l,d,g,S).normalize(),i[5].setComponents(c-l,f-d,p-g,A-S).normalize();else if(i[4].setComponents(c-l,f-d,p-g,A-S).normalize(),e===Tn)i[5].setComponents(c+l,f+d,p+g,A+S).normalize();else if(e===Ns)i[5].setComponents(l,d,g,S).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),yi.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),yi.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(yi)}intersectsSprite(t){yi.center.set(0,0,0);const e=ju.distanceTo(t.center);return yi.radius=.7071067811865476+e,yi.applyMatrix4(t.matrixWorld),this.intersectsSphere(yi)}intersectsSphere(t){const e=this.planes,n=t.center,i=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<i)return!1;return!0}intersectsBox(t){const e=this.planes;for(let n=0;n<6;n++){const i=e[n];if(hr.x=i.normal.x>0?t.max.x:t.min.x,hr.y=i.normal.y>0?t.max.y:t.min.y,hr.z=i.normal.z>0?t.max.z:t.min.z,i.distanceToPoint(hr)<0)return!1}return!0}containsPoint(t){const e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}const Hl=new xe;class Go{constructor(){this.coordinateSystem=Tn,this._frustums=[],this._count=0}setFromArrayCamera(t){const e=t.cameras,n=this._frustums;for(let i=0;i<e.length;i++){const r=e[i];Hl.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[i]===void 0&&(n[i]=new Us),n[i].setFromProjectionMatrix(Hl,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){const e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsObject(t))return!0;return!1}intersectsSprite(t){const e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSprite(t))return!0;return!1}intersectsSphere(t){const e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSphere(t))return!0;return!1}intersectsBox(t){const e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsBox(t))return!0;return!1}containsPoint(t){const e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;const e=this._frustums,n=t._frustums;for(let i=0;i<t._count;i++)e[i]===void 0&&(e[i]=new Us),e[i].copy(n[i]);return this._count=t._count,this}clone(){return new Go().copy(this)}}class Ho extends mi{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Gt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}const Vl=new xe,wo=new rh,ur=new as,dr=new L;class oh extends ze{constructor(t=new ke,e=new Ho){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){const n=this.geometry,i=this.matrixWorld,r=t.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),ur.copy(n.boundingSphere),ur.applyMatrix4(i),ur.radius+=r,t.ray.intersectsSphere(ur)===!1)return;Vl.copy(i).invert(),wo.copy(t.ray).applyMatrix4(Vl);const o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=n.index,u=n.attributes.position;if(c!==null){const d=Math.max(0,a.start),f=Math.min(c.count,a.start+a.count);for(let m=d,v=f;m<v;m++){const g=c.getX(m);dr.fromBufferAttribute(u,g),Wl(dr,g,l,i,t,e,this)}}else{const d=Math.max(0,a.start),f=Math.min(u.count,a.start+a.count);for(let m=d,v=f;m<v;m++)dr.fromBufferAttribute(u,m),Wl(dr,m,l,i,t,e,this)}}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=i.length;r<a;r++){const o=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}}function Wl(s,t,e,n,i,r,a){const o=wo.distanceSqToPoint(s);if(o<e){const l=new L;wo.closestPointToPoint(s,l),l.applyMatrix4(n);const c=i.ray.origin.distanceTo(l);if(c<i.near||c>i.far)return;r.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:a})}}class lh extends je{constructor(t=[],e=es,n,i,r,a,o,l,c,h){super(t,e,n,i,r,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class an extends je{constructor(t,e,n,i,r,a,o,l,c){super(t,e,n,i,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}}class is extends je{constructor(t,e,n=Un,i,r,a,o=$e,l=$e,c,h=di,u=1){if(h!==di&&h!==hi)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const d={width:t,height:e,depth:u};super(d,i,r,a,o,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new ko(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){const e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}}class ch extends is{constructor(t,e=Un,n=es,i,r,a=$e,o=$e,l,c=di){const h={width:t,height:t,depth:1},u=[h,h,h,h,h,h];super(t,t,e,n,i,r,a,o,l,c),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}}class hh extends je{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}}class ae extends ke{constructor(t=1,e=1,n=1,i=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:i,heightSegments:r,depthSegments:a};const o=this;i=Math.floor(i),r=Math.floor(r),a=Math.floor(a);const l=[],c=[],h=[],u=[];let d=0,f=0;m("z","y","x",-1,-1,n,e,t,a,r,0),m("z","y","x",1,-1,n,e,-t,a,r,1),m("x","z","y",1,1,t,n,e,i,a,2),m("x","z","y",1,-1,t,n,-e,i,a,3),m("x","y","z",1,-1,t,e,n,i,r,4),m("x","y","z",-1,-1,t,e,-n,i,r,5),this.setIndex(l),this.setAttribute("position",new ce(c,3)),this.setAttribute("normal",new ce(h,3)),this.setAttribute("uv",new ce(u,2));function m(v,g,p,M,w,S,A,T,_,E,U){const C=S/_,I=A/E,O=S/2,V=A/2,D=T/2,G=_+1,Y=E+1;let B=0,nt=0;const X=new L;for(let j=0;j<Y;j++){const et=j*I-V;for(let At=0;At<G;At++){const kt=At*C-O;X[v]=kt*M,X[g]=et*w,X[p]=D,c.push(X.x,X.y,X.z),X[v]=0,X[g]=0,X[p]=T>0?1:-1,h.push(X.x,X.y,X.z),u.push(At/_),u.push(1-j/E),B+=1}}for(let j=0;j<E;j++)for(let et=0;et<_;et++){const At=d+et+G*j,kt=d+et+G*(j+1),$=d+(et+1)+G*(j+1),Mt=d+(et+1)+G*j;l.push(At,kt,Mt),l.push(kt,$,Mt),nt+=6}o.addGroup(f,nt,U),f+=nt,d+=B}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new ae(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}class qr extends ke{constructor(t=1,e=1,n=4,i=8,r=1){super(),this.type="CapsuleGeometry",this.parameters={radius:t,height:e,capSegments:n,radialSegments:i,heightSegments:r},e=Math.max(0,e),n=Math.max(1,Math.floor(n)),i=Math.max(3,Math.floor(i)),r=Math.max(1,Math.floor(r));const a=[],o=[],l=[],c=[],h=e/2,u=Math.PI/2*t,d=e,f=2*u+d,m=n*2+r,v=i+1,g=new L,p=new L;for(let M=0;M<=m;M++){let w=0,S=0,A=0,T=0;if(M<=n){const U=M/n,C=U*Math.PI/2;S=-h-t*Math.cos(C),A=t*Math.sin(C),T=-t*Math.cos(C),w=U*u}else if(M<=n+r){const U=(M-n)/r;S=-h+U*e,A=t,T=0,w=u+U*d}else{const U=(M-n-r)/n,C=U*Math.PI/2;S=h+t*Math.sin(C),A=t*Math.cos(C),T=t*Math.sin(C),w=u+d+U*u}const _=Math.max(0,Math.min(1,w/f));let E=0;M===0?E=.5/i:M===m&&(E=-.5/i);for(let U=0;U<=i;U++){const C=U/i,I=C*Math.PI*2,O=Math.sin(I),V=Math.cos(I);p.x=-A*V,p.y=S,p.z=A*O,o.push(p.x,p.y,p.z),g.set(-A*V,T,A*O),g.normalize(),l.push(g.x,g.y,g.z),c.push(C+E,_)}if(M>0){const U=(M-1)*v;for(let C=0;C<i;C++){const I=U+C,O=U+C+1,V=M*v+C,D=M*v+C+1;a.push(I,O,V),a.push(O,D,V)}}}this.setIndex(a),this.setAttribute("position",new ce(o,3)),this.setAttribute("normal",new ce(l,3)),this.setAttribute("uv",new ce(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new qr(t.radius,t.height,t.capSegments,t.radialSegments,t.heightSegments)}}class Vo extends ke{constructor(t=1,e=32,n=0,i=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:i},e=Math.max(3,e);const r=[],a=[],o=[],l=[],c=new L,h=new rt;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let u=0,d=3;u<=e;u++,d+=3){const f=n+u/e*i;c.x=t*Math.cos(f),c.y=t*Math.sin(f),a.push(c.x,c.y,c.z),o.push(0,0,1),h.x=(a[d]/t+1)/2,h.y=(a[d+1]/t+1)/2,l.push(h.x,h.y)}for(let u=1;u<=e;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new ce(a,3)),this.setAttribute("normal",new ce(o,3)),this.setAttribute("uv",new ce(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Vo(t.radius,t.segments,t.thetaStart,t.thetaLength)}}class ui extends ke{constructor(t=1,e=1,n=1,i=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:i,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};const c=this;i=Math.floor(i),r=Math.floor(r);const h=[],u=[],d=[],f=[];let m=0;const v=[],g=n/2;let p=0;M(),a===!1&&(t>0&&w(!0),e>0&&w(!1)),this.setIndex(h),this.setAttribute("position",new ce(u,3)),this.setAttribute("normal",new ce(d,3)),this.setAttribute("uv",new ce(f,2));function M(){const S=new L,A=new L;let T=0;const _=(e-t)/n;for(let E=0;E<=r;E++){const U=[],C=E/r,I=C*(e-t)+t;for(let O=0;O<=i;O++){const V=O/i,D=V*l+o,G=Math.sin(D),Y=Math.cos(D);A.x=I*G,A.y=-C*n+g,A.z=I*Y,u.push(A.x,A.y,A.z),S.set(G,_,Y).normalize(),d.push(S.x,S.y,S.z),f.push(V,1-C),U.push(m++)}v.push(U)}for(let E=0;E<i;E++)for(let U=0;U<r;U++){const C=v[U][E],I=v[U+1][E],O=v[U+1][E+1],V=v[U][E+1];(t>0||U!==0)&&(h.push(C,I,V),T+=3),(e>0||U!==r-1)&&(h.push(I,O,V),T+=3)}c.addGroup(p,T,0),p+=T}function w(S){const A=m,T=new rt,_=new L;let E=0;const U=S===!0?t:e,C=S===!0?1:-1;for(let O=1;O<=i;O++)u.push(0,g*C,0),d.push(0,C,0),f.push(.5,.5),m++;const I=m;for(let O=0;O<=i;O++){const D=O/i*l+o,G=Math.cos(D),Y=Math.sin(D);_.x=U*Y,_.y=g*C,_.z=U*G,u.push(_.x,_.y,_.z),d.push(0,C,0),T.x=G*.5+.5,T.y=Y*.5*C+.5,f.push(T.x,T.y),m++}for(let O=0;O<i;O++){const V=A+O,D=I+O;S===!0?h.push(D,D+1,V):h.push(D+1,D,V),E+=3}c.addGroup(p,E,S===!0?1:2),p+=E}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new ui(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class Wo extends ui{constructor(t=1,e=1,n=32,i=1,r=!1,a=0,o=Math.PI*2){super(0,t,e,n,i,r,a,o),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:i,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(t){return new Wo(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class Bn{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Ht("Curve: .getPoint() not implemented.")}getPointAt(t,e){const n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){const t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const e=[];let n,i=this.getPoint(0),r=0;e.push(0);for(let a=1;a<=t;a++)n=this.getPoint(a/t),r+=n.distanceTo(i),e.push(r),i=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){const n=this.getLengths();let i=0;const r=n.length;let a;e?a=e:a=t*n[r-1];let o=0,l=r-1,c;for(;o<=l;)if(i=Math.floor(o+(l-o)/2),c=n[i]-a,c<0)o=i+1;else if(c>0)l=i-1;else{l=i;break}if(i=l,n[i]===a)return i/(r-1);const h=n[i],d=n[i+1]-h,f=(a-h)/d;return(i+f)/(r-1)}getTangent(t,e){let i=t-1e-4,r=t+1e-4;i<0&&(i=0),r>1&&(r=1);const a=this.getPoint(i),o=this.getPoint(r),l=e||(a.isVector2?new rt:new L);return l.copy(o).sub(a).normalize(),l}getTangentAt(t,e){const n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){const n=new L,i=[],r=[],a=[],o=new L,l=new xe;for(let f=0;f<=t;f++){const m=f/t;i[f]=this.getTangentAt(m,new L)}r[0]=new L,a[0]=new L;let c=Number.MAX_VALUE;const h=Math.abs(i[0].x),u=Math.abs(i[0].y),d=Math.abs(i[0].z);h<=c&&(c=h,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),d<=c&&n.set(0,0,1),o.crossVectors(i[0],n).normalize(),r[0].crossVectors(i[0],o),a[0].crossVectors(i[0],r[0]);for(let f=1;f<=t;f++){if(r[f]=r[f-1].clone(),a[f]=a[f-1].clone(),o.crossVectors(i[f-1],i[f]),o.length()>Number.EPSILON){o.normalize();const m=Math.acos(te(i[f-1].dot(i[f]),-1,1));r[f].applyMatrix4(l.makeRotationAxis(o,m))}a[f].crossVectors(i[f],r[f])}if(e===!0){let f=Math.acos(te(r[0].dot(r[t]),-1,1));f/=t,i[0].dot(o.crossVectors(r[0],r[t]))>0&&(f=-f);for(let m=1;m<=t;m++)r[m].applyMatrix4(l.makeRotationAxis(i[m],f*m)),a[m].crossVectors(i[m],r[m])}return{tangents:i,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){const t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}}class Xo extends Bn{constructor(t=0,e=0,n=1,i=1,r=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=i,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(t,e=new rt){const n=e,i=Math.PI*2;let r=this.aEndAngle-this.aStartAngle;const a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=i;for(;r>i;)r-=i;r<Number.EPSILON&&(a?r=0:r=i),this.aClockwise===!0&&!a&&(r===i?r=-i:r=r-i);const o=this.aStartAngle+t*r;let l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){const h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),d=l-this.aX,f=c-this.aY;l=d*h-f*u+this.aX,c=d*u+f*h+this.aY}return n.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){const t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}}class td extends Xo{constructor(t,e,n,i,r,a){super(t,e,n,n,i,r,a),this.isArcCurve=!0,this.type="ArcCurve"}}function qo(){let s=0,t=0,e=0,n=0;function i(r,a,o,l){s=r,t=o,e=-3*r+3*a-2*o-l,n=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,c){i(a,o,c*(o-r),c*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,c,h,u){let d=(a-r)/c-(o-r)/(c+h)+(o-a)/h,f=(o-a)/h-(l-a)/(h+u)+(l-o)/u;d*=h,f*=h,i(a,o,d,f)},calc:function(r){const a=r*r,o=a*r;return s+t*r+e*a+n*o}}}const Xl=new L,ql=new L,Aa=new qo,Ra=new qo,Ca=new qo;class uh extends Bn{constructor(t=[],e=!1,n="centripetal",i=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=i}getPoint(t,e=new L){const n=e,i=this.points,r=i.length,a=(r-(this.closed?0:1))*t;let o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let c,h;this.closed||o>0?c=i[(o-1)%r]:(ql.subVectors(i[0],i[1]).add(i[0]),c=ql);const u=i[o%r],d=i[(o+1)%r];if(this.closed||o+2<r?h=i[(o+2)%r]:(Xl.subVectors(i[r-1],i[r-2]).add(i[r-1]),h=Xl),this.curveType==="centripetal"||this.curveType==="chordal"){const f=this.curveType==="chordal"?.5:.25;let m=Math.pow(c.distanceToSquared(u),f),v=Math.pow(u.distanceToSquared(d),f),g=Math.pow(d.distanceToSquared(h),f);v<1e-4&&(v=1),m<1e-4&&(m=v),g<1e-4&&(g=v),Aa.initNonuniformCatmullRom(c.x,u.x,d.x,h.x,m,v,g),Ra.initNonuniformCatmullRom(c.y,u.y,d.y,h.y,m,v,g),Ca.initNonuniformCatmullRom(c.z,u.z,d.z,h.z,m,v,g)}else this.curveType==="catmullrom"&&(Aa.initCatmullRom(c.x,u.x,d.x,h.x,this.tension),Ra.initCatmullRom(c.y,u.y,d.y,h.y,this.tension),Ca.initCatmullRom(c.z,u.z,d.z,h.z,this.tension));return n.set(Aa.calc(l),Ra.calc(l),Ca.calc(l)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const i=t.points[e];this.points.push(i.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const i=this.points[e];t.points.push(i.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const i=t.points[e];this.points.push(new L().fromArray(i))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}}function Yl(s,t,e,n,i){const r=(n-t)*.5,a=(i-e)*.5,o=s*s,l=s*o;return(2*e-2*n+r+a)*l+(-3*e+3*n-2*r-a)*o+r*s+e}function ed(s,t){const e=1-s;return e*e*t}function nd(s,t){return 2*(1-s)*s*t}function id(s,t){return s*s*t}function As(s,t,e,n){return ed(s,t)+nd(s,e)+id(s,n)}function sd(s,t){const e=1-s;return e*e*e*t}function rd(s,t){const e=1-s;return 3*e*e*s*t}function ad(s,t){return 3*(1-s)*s*s*t}function od(s,t){return s*s*s*t}function Rs(s,t,e,n,i){return sd(s,t)+rd(s,e)+ad(s,n)+od(s,i)}class dh extends Bn{constructor(t=new rt,e=new rt,n=new rt,i=new rt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=i}getPoint(t,e=new rt){const n=e,i=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(Rs(t,i.x,r.x,a.x,o.x),Rs(t,i.y,r.y,a.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class ld extends Bn{constructor(t=new L,e=new L,n=new L,i=new L){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=i}getPoint(t,e=new L){const n=e,i=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(Rs(t,i.x,r.x,a.x,o.x),Rs(t,i.y,r.y,a.y,o.y),Rs(t,i.z,r.z,a.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class fh extends Bn{constructor(t=new rt,e=new rt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new rt){const n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new rt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class cd extends Bn{constructor(t=new L,e=new L){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new L){const n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new L){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class ph extends Bn{constructor(t=new rt,e=new rt,n=new rt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new rt){const n=e,i=this.v0,r=this.v1,a=this.v2;return n.set(As(t,i.x,r.x,a.x),As(t,i.y,r.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class mh extends Bn{constructor(t=new L,e=new L,n=new L){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new L){const n=e,i=this.v0,r=this.v1,a=this.v2;return n.set(As(t,i.x,r.x,a.x),As(t,i.y,r.y,a.y),As(t,i.z,r.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class gh extends Bn{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new rt){const n=e,i=this.points,r=(i.length-1)*t,a=Math.floor(r),o=r-a,l=i[a===0?a:a-1],c=i[a],h=i[a>i.length-2?i.length-1:a+1],u=i[a>i.length-3?i.length-1:a+2];return n.set(Yl(o,l.x,c.x,h.x,u.x),Yl(o,l.y,c.y,h.y,u.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const i=t.points[e];this.points.push(i.clone())}return this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const i=this.points[e];t.points.push(i.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const i=t.points[e];this.points.push(new rt().fromArray(i))}return this}}var Fr=Object.freeze({__proto__:null,ArcCurve:td,CatmullRomCurve3:uh,CubicBezierCurve:dh,CubicBezierCurve3:ld,EllipseCurve:Xo,LineCurve:fh,LineCurve3:cd,QuadraticBezierCurve:ph,QuadraticBezierCurve3:mh,SplineCurve:gh});class hd extends Bn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(t){this.curves.push(t)}closePath(){const t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){const n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Fr[n](e,t))}return this}getPoint(t,e){const n=t*this.getLength(),i=this.getCurveLengths();let r=0;for(;r<i.length;){if(i[r]>=n){const a=i[r]-n,o=this.curves[r],l=o.getLength(),c=l===0?0:1-a/l;return o.getPointAt(c,e)}r++}return null}getLength(){const t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const t=[];let e=0;for(let n=0,i=this.curves.length;n<i;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){const e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){const e=[];let n;for(let i=0,r=this.curves;i<r.length;i++){const a=r[i],o=a.isEllipseCurve?t*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?t*a.points.length:t,l=a.getPoints(o);for(let c=0;c<l.length;c++){const h=l[c];n&&n.equals(h)||(e.push(h),n=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){const i=t.curves[e];this.curves.push(i.clone())}return this.autoClose=t.autoClose,this.cacheLengths=null,this}toJSON(){const t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){const i=this.curves[e];t.curves.push(i.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){const i=t.curves[e];this.curves.push(new Fr[i.type]().fromJSON(i))}return this.cacheLengths=null,this}}class $l extends hd{constructor(t){super(),this.type="Path",this.currentPoint=new rt,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){const n=new fh(this.currentPoint.clone(),new rt(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,i){const r=new ph(this.currentPoint.clone(),new rt(t,e),new rt(n,i));return this.curves.push(r),this.currentPoint.set(n,i),this}bezierCurveTo(t,e,n,i,r,a){const o=new dh(this.currentPoint.clone(),new rt(t,e),new rt(n,i),new rt(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(t){const e=[this.currentPoint.clone()].concat(t),n=new gh(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,i,r,a){const o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+o,e+l,n,i,r,a),this}absarc(t,e,n,i,r,a){return this.absellipse(t,e,n,n,i,r,a),this}ellipse(t,e,n,i,r,a,o,l){const c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+c,e+h,n,i,r,a,o,l),this}absellipse(t,e,n,i,r,a,o,l){const c=new Xo(t,e,n,i,r,a,o,l);if(this.curves.length>0){const u=c.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(c);const h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){const t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}}class xh extends $l{constructor(t){super(t),this.uuid=pi(),this.type="Shape",this.holes=[]}getPointsHoles(t){const e=[];for(let n=0,i=this.holes.length;n<i;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){const i=t.holes[e];this.holes.push(i.clone())}return this}toJSON(){const t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){const i=this.holes[e];t.holes.push(i.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){const i=t.holes[e];this.holes.push(new $l().fromJSON(i))}return this}}function ud(s,t,e=2){const n=t&&t.length,i=n?t[0]*e:s.length;let r=_h(s,0,i,e,!0);const a=[];if(!r||r.next===r.prev)return a;let o,l,c;if(n&&(r=gd(s,t,r,e)),s.length>80*e){o=s[0],l=s[1];let h=o,u=l;for(let d=e;d<i;d+=e){const f=s[d],m=s[d+1];f<o&&(o=f),m<l&&(l=m),f>h&&(h=f),m>u&&(u=m)}c=Math.max(h-o,u-l),c=c!==0?32767/c:0}return Fs(r,a,e,o,l,c,0),a}function _h(s,t,e,n,i){let r;if(i===Ad(s,t,e,n)>0)for(let a=t;a<e;a+=n)r=Zl(a/n|0,s[a],s[a+1],r);else for(let a=e-n;a>=t;a-=n)r=Zl(a/n|0,s[a],s[a+1],r);return r&&ss(r,r.next)&&(Bs(r),r=r.next),r}function Ei(s,t){if(!s)return s;t||(t=s);let e=s,n;do if(n=!1,!e.steiner&&(ss(e,e.next)||Le(e.prev,e,e.next)===0)){if(Bs(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function Fs(s,t,e,n,i,r,a){if(!s)return;!a&&r&&Sd(s,n,i,r);let o=s;for(;s.prev!==s.next;){const l=s.prev,c=s.next;if(r?fd(s,n,i,r):dd(s)){t.push(l.i,s.i,c.i),Bs(s),s=c.next,o=c.next;continue}if(s=c,s===o){a?a===1?(s=pd(Ei(s),t),Fs(s,t,e,n,i,r,2)):a===2&&md(s,t,e,n,i,r):Fs(Ei(s),t,e,n,i,r,1);break}}}function dd(s){const t=s.prev,e=s,n=s.next;if(Le(t,e,n)>=0)return!1;const i=t.x,r=e.x,a=n.x,o=t.y,l=e.y,c=n.y,h=Math.min(i,r,a),u=Math.min(o,l,c),d=Math.max(i,r,a),f=Math.max(o,l,c);let m=n.next;for(;m!==t;){if(m.x>=h&&m.x<=d&&m.y>=u&&m.y<=f&&Es(i,o,r,l,a,c,m.x,m.y)&&Le(m.prev,m,m.next)>=0)return!1;m=m.next}return!0}function fd(s,t,e,n){const i=s.prev,r=s,a=s.next;if(Le(i,r,a)>=0)return!1;const o=i.x,l=r.x,c=a.x,h=i.y,u=r.y,d=a.y,f=Math.min(o,l,c),m=Math.min(h,u,d),v=Math.max(o,l,c),g=Math.max(h,u,d),p=Eo(f,m,t,e,n),M=Eo(v,g,t,e,n);let w=s.prevZ,S=s.nextZ;for(;w&&w.z>=p&&S&&S.z<=M;){if(w.x>=f&&w.x<=v&&w.y>=m&&w.y<=g&&w!==i&&w!==a&&Es(o,h,l,u,c,d,w.x,w.y)&&Le(w.prev,w,w.next)>=0||(w=w.prevZ,S.x>=f&&S.x<=v&&S.y>=m&&S.y<=g&&S!==i&&S!==a&&Es(o,h,l,u,c,d,S.x,S.y)&&Le(S.prev,S,S.next)>=0))return!1;S=S.nextZ}for(;w&&w.z>=p;){if(w.x>=f&&w.x<=v&&w.y>=m&&w.y<=g&&w!==i&&w!==a&&Es(o,h,l,u,c,d,w.x,w.y)&&Le(w.prev,w,w.next)>=0)return!1;w=w.prevZ}for(;S&&S.z<=M;){if(S.x>=f&&S.x<=v&&S.y>=m&&S.y<=g&&S!==i&&S!==a&&Es(o,h,l,u,c,d,S.x,S.y)&&Le(S.prev,S,S.next)>=0)return!1;S=S.nextZ}return!0}function pd(s,t){let e=s;do{const n=e.prev,i=e.next.next;!ss(n,i)&&Mh(n,e,e.next,i)&&Os(n,i)&&Os(i,n)&&(t.push(n.i,e.i,i.i),Bs(e),Bs(e.next),e=s=i),e=e.next}while(e!==s);return Ei(e)}function md(s,t,e,n,i,r){let a=s;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&wd(a,o)){let l=Sh(a,o);a=Ei(a,a.next),l=Ei(l,l.next),Fs(a,t,e,n,i,r,0),Fs(l,t,e,n,i,r,0);return}o=o.next}a=a.next}while(a!==s)}function gd(s,t,e,n){const i=[];for(let r=0,a=t.length;r<a;r++){const o=t[r]*n,l=r<a-1?t[r+1]*n:s.length,c=_h(s,o,l,n,!1);c===c.next&&(c.steiner=!0),i.push(bd(c))}i.sort(xd);for(let r=0;r<i.length;r++)e=_d(i[r],e);return e}function xd(s,t){let e=s.x-t.x;if(e===0&&(e=s.y-t.y,e===0)){const n=(s.next.y-s.y)/(s.next.x-s.x),i=(t.next.y-t.y)/(t.next.x-t.x);e=n-i}return e}function _d(s,t){const e=vd(s,t);if(!e)return t;const n=Sh(e,s);return Ei(n,n.next),Ei(e,e.next)}function vd(s,t){let e=t;const n=s.x,i=s.y;let r=-1/0,a;if(ss(s,e))return e;do{if(ss(s,e.next))return e.next;if(i<=e.y&&i>=e.next.y&&e.next.y!==e.y){const u=e.x+(i-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(u<=n&&u>r&&(r=u,a=e.x<e.next.x?e:e.next,u===n))return a}e=e.next}while(e!==t);if(!a)return null;const o=a,l=a.x,c=a.y;let h=1/0;e=a;do{if(n>=e.x&&e.x>=l&&n!==e.x&&vh(i<c?n:r,i,l,c,i<c?r:n,i,e.x,e.y)){const u=Math.abs(i-e.y)/(n-e.x);Os(e,s)&&(u<h||u===h&&(e.x>a.x||e.x===a.x&&Md(a,e)))&&(a=e,h=u)}e=e.next}while(e!==o);return a}function Md(s,t){return Le(s.prev,s,t.prev)<0&&Le(t.next,s,s.next)<0}function Sd(s,t,e,n){let i=s;do i.z===0&&(i.z=Eo(i.x,i.y,t,e,n)),i.prevZ=i.prev,i.nextZ=i.next,i=i.next;while(i!==s);i.prevZ.nextZ=null,i.prevZ=null,yd(i)}function yd(s){let t,e=1;do{let n=s,i;s=null;let r=null;for(t=0;n;){t++;let a=n,o=0;for(let c=0;c<e&&(o++,a=a.nextZ,!!a);c++);let l=e;for(;o>0||l>0&&a;)o!==0&&(l===0||!a||n.z<=a.z)?(i=n,n=n.nextZ,o--):(i=a,a=a.nextZ,l--),r?r.nextZ=i:s=i,i.prevZ=r,r=i;n=a}r.nextZ=null,e*=2}while(t>1);return s}function Eo(s,t,e,n,i){return s=(s-e)*i|0,t=(t-n)*i|0,s=(s|s<<8)&16711935,s=(s|s<<4)&252645135,s=(s|s<<2)&858993459,s=(s|s<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,s|t<<1}function bd(s){let t=s,e=s;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==s);return e}function vh(s,t,e,n,i,r,a,o){return(i-a)*(t-o)>=(s-a)*(r-o)&&(s-a)*(n-o)>=(e-a)*(t-o)&&(e-a)*(r-o)>=(i-a)*(n-o)}function Es(s,t,e,n,i,r,a,o){return!(s===a&&t===o)&&vh(s,t,e,n,i,r,a,o)}function wd(s,t){return s.next.i!==t.i&&s.prev.i!==t.i&&!Ed(s,t)&&(Os(s,t)&&Os(t,s)&&Td(s,t)&&(Le(s.prev,s,t.prev)||Le(s,t.prev,t))||ss(s,t)&&Le(s.prev,s,s.next)>0&&Le(t.prev,t,t.next)>0)}function Le(s,t,e){return(t.y-s.y)*(e.x-t.x)-(t.x-s.x)*(e.y-t.y)}function ss(s,t){return s.x===t.x&&s.y===t.y}function Mh(s,t,e,n){const i=pr(Le(s,t,e)),r=pr(Le(s,t,n)),a=pr(Le(e,n,s)),o=pr(Le(e,n,t));return!!(i!==r&&a!==o||i===0&&fr(s,e,t)||r===0&&fr(s,n,t)||a===0&&fr(e,s,n)||o===0&&fr(e,t,n))}function fr(s,t,e){return t.x<=Math.max(s.x,e.x)&&t.x>=Math.min(s.x,e.x)&&t.y<=Math.max(s.y,e.y)&&t.y>=Math.min(s.y,e.y)}function pr(s){return s>0?1:s<0?-1:0}function Ed(s,t){let e=s;do{if(e.i!==s.i&&e.next.i!==s.i&&e.i!==t.i&&e.next.i!==t.i&&Mh(e,e.next,s,t))return!0;e=e.next}while(e!==s);return!1}function Os(s,t){return Le(s.prev,s,s.next)<0?Le(s,t,s.next)>=0&&Le(s,s.prev,t)>=0:Le(s,t,s.prev)<0||Le(s,s.next,t)<0}function Td(s,t){let e=s,n=!1;const i=(s.x+t.x)/2,r=(s.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&i<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==s);return n}function Sh(s,t){const e=To(s.i,s.x,s.y),n=To(t.i,t.x,t.y),i=s.next,r=t.prev;return s.next=t,t.prev=s,e.next=i,i.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function Zl(s,t,e,n){const i=To(s,t,e);return n?(i.next=n.next,i.prev=n,n.next.prev=i,n.next=i):(i.prev=i,i.next=i),i}function Bs(s){s.next.prev=s.prev,s.prev.next=s.next,s.prevZ&&(s.prevZ.nextZ=s.nextZ),s.nextZ&&(s.nextZ.prevZ=s.prevZ)}function To(s,t,e){return{i:s,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function Ad(s,t,e,n){let i=0;for(let r=t,a=e-n;r<e;r+=n)i+=(s[a]-s[r])*(s[r+1]+s[a+1]),a=r;return i}class Rd{static triangulate(t,e,n=2){return ud(t,e,n)}}class Ji{static area(t){const e=t.length;let n=0;for(let i=e-1,r=0;r<e;i=r++)n+=t[i].x*t[r].y-t[r].x*t[i].y;return n*.5}static isClockWise(t){return Ji.area(t)<0}static triangulateShape(t,e){const n=[],i=[],r=[];Kl(t),Jl(n,t);let a=t.length;e.forEach(Kl);for(let l=0;l<e.length;l++)i.push(a),a+=e[l].length,Jl(n,e[l]);const o=Rd.triangulate(n,i);for(let l=0;l<o.length;l+=3)r.push(o.slice(l,l+3));return r}}function Kl(s){const t=s.length;t>2&&s[t-1].equals(s[0])&&s.pop()}function Jl(s,t){for(let e=0;e<t.length;e++)s.push(t[e].x),s.push(t[e].y)}class Yo extends ke{constructor(t=new xh([new rt(.5,.5),new rt(-.5,.5),new rt(-.5,-.5),new rt(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];const n=this,i=[],r=[];for(let o=0,l=t.length;o<l;o++){const c=t[o];a(c)}this.setAttribute("position",new ce(i,3)),this.setAttribute("uv",new ce(r,2)),this.computeVertexNormals();function a(o){const l=[],c=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,u=e.depth!==void 0?e.depth:1;let d=e.bevelEnabled!==void 0?e.bevelEnabled:!0,f=e.bevelThickness!==void 0?e.bevelThickness:.2,m=e.bevelSize!==void 0?e.bevelSize:f-.1,v=e.bevelOffset!==void 0?e.bevelOffset:0,g=e.bevelSegments!==void 0?e.bevelSegments:3;const p=e.extrudePath,M=e.UVGenerator!==void 0?e.UVGenerator:Cd;let w,S=!1,A,T,_,E;if(p){w=p.getSpacedPoints(h),S=!0,d=!1;const tt=p.isCatmullRomCurve3?p.closed:!1;A=p.computeFrenetFrames(h,tt),T=new L,_=new L,E=new L}d||(g=0,f=0,m=0,v=0);const U=o.extractPoints(c);let C=U.shape;const I=U.holes;if(!Ji.isClockWise(C)){C=C.reverse();for(let tt=0,ut=I.length;tt<ut;tt++){const lt=I[tt];Ji.isClockWise(lt)&&(I[tt]=lt.reverse())}}function V(tt){const lt=10000000000000001e-36;let Tt=tt[0];for(let vt=1;vt<=tt.length;vt++){const qt=vt%tt.length,Dt=tt[qt],ne=Dt.x-Tt.x,ie=Dt.y-Tt.y,de=ne*ne+ie*ie,F=Math.max(Math.abs(Dt.x),Math.abs(Dt.y),Math.abs(Tt.x),Math.abs(Tt.y)),Ue=lt*F*F;if(de<=Ue){tt.splice(qt,1),vt--;continue}Tt=Dt}}V(C),I.forEach(V);const D=I.length,G=C;for(let tt=0;tt<D;tt++){const ut=I[tt];C=C.concat(ut)}function Y(tt,ut,lt){return ut||ue("ExtrudeGeometry: vec does not exist"),tt.clone().addScaledVector(ut,lt)}const B=C.length;function nt(tt,ut,lt){let Tt,vt,qt;const Dt=tt.x-ut.x,ne=tt.y-ut.y,ie=lt.x-tt.x,de=lt.y-tt.y,F=Dt*Dt+ne*ne,Ue=Dt*de-ne*ie;if(Math.abs(Ue)>Number.EPSILON){const jt=Math.sqrt(F),Se=Math.sqrt(ie*ie+de*de),gt=ut.x-ne/jt,Ie=ut.y+Dt/jt,Bt=lt.x-de/Se,Vt=lt.y+ie/Se,R=((Bt-gt)*de-(Vt-Ie)*ie)/(Dt*de-ne*ie);Tt=gt+Dt*R-tt.x,vt=Ie+ne*R-tt.y;const y=Tt*Tt+vt*vt;if(y<=2)return new rt(Tt,vt);qt=Math.sqrt(y/2)}else{let jt=!1;Dt>Number.EPSILON?ie>Number.EPSILON&&(jt=!0):Dt<-Number.EPSILON?ie<-Number.EPSILON&&(jt=!0):Math.sign(ne)===Math.sign(de)&&(jt=!0),jt?(Tt=-ne,vt=Dt,qt=Math.sqrt(F)):(Tt=Dt,vt=ne,qt=Math.sqrt(F/2))}return new rt(Tt/qt,vt/qt)}const X=[];for(let tt=0,ut=G.length,lt=ut-1,Tt=tt+1;tt<ut;tt++,lt++,Tt++)lt===ut&&(lt=0),Tt===ut&&(Tt=0),X[tt]=nt(G[tt],G[lt],G[Tt]);const j=[];let et,At=X.concat();for(let tt=0,ut=D;tt<ut;tt++){const lt=I[tt];et=[];for(let Tt=0,vt=lt.length,qt=vt-1,Dt=Tt+1;Tt<vt;Tt++,qt++,Dt++)qt===vt&&(qt=0),Dt===vt&&(Dt=0),et[Tt]=nt(lt[Tt],lt[qt],lt[Dt]);j.push(et),At=At.concat(et)}let kt;if(g===0)kt=Ji.triangulateShape(G,I);else{const tt=[],ut=[];for(let lt=0;lt<g;lt++){const Tt=lt/g,vt=f*Math.cos(Tt*Math.PI/2),qt=m*Math.sin(Tt*Math.PI/2)+v;for(let Dt=0,ne=G.length;Dt<ne;Dt++){const ie=Y(G[Dt],X[Dt],qt);Ot(ie.x,ie.y,-vt),Tt===0&&tt.push(ie)}for(let Dt=0,ne=D;Dt<ne;Dt++){const ie=I[Dt];et=j[Dt];const de=[];for(let F=0,Ue=ie.length;F<Ue;F++){const jt=Y(ie[F],et[F],qt);Ot(jt.x,jt.y,-vt),Tt===0&&de.push(jt)}Tt===0&&ut.push(de)}}kt=Ji.triangulateShape(tt,ut)}const $=kt.length,Mt=m+v;for(let tt=0;tt<B;tt++){const ut=d?Y(C[tt],At[tt],Mt):C[tt];S?(_.copy(A.normals[0]).multiplyScalar(ut.x),T.copy(A.binormals[0]).multiplyScalar(ut.y),E.copy(w[0]).add(_).add(T),Ot(E.x,E.y,E.z)):Ot(ut.x,ut.y,0)}for(let tt=1;tt<=h;tt++)for(let ut=0;ut<B;ut++){const lt=d?Y(C[ut],At[ut],Mt):C[ut];S?(_.copy(A.normals[tt]).multiplyScalar(lt.x),T.copy(A.binormals[tt]).multiplyScalar(lt.y),E.copy(w[tt]).add(_).add(T),Ot(E.x,E.y,E.z)):Ot(lt.x,lt.y,u/h*tt)}for(let tt=g-1;tt>=0;tt--){const ut=tt/g,lt=f*Math.cos(ut*Math.PI/2),Tt=m*Math.sin(ut*Math.PI/2)+v;for(let vt=0,qt=G.length;vt<qt;vt++){const Dt=Y(G[vt],X[vt],Tt);Ot(Dt.x,Dt.y,u+lt)}for(let vt=0,qt=I.length;vt<qt;vt++){const Dt=I[vt];et=j[vt];for(let ne=0,ie=Dt.length;ne<ie;ne++){const de=Y(Dt[ne],et[ne],Tt);S?Ot(de.x,de.y+w[h-1].y,w[h-1].x+lt):Ot(de.x,de.y,u+lt)}}}Rt(),Ft();function Rt(){const tt=i.length/3;if(d){let ut=0,lt=B*ut;for(let Tt=0;Tt<$;Tt++){const vt=kt[Tt];Ee(vt[2]+lt,vt[1]+lt,vt[0]+lt)}ut=h+g*2,lt=B*ut;for(let Tt=0;Tt<$;Tt++){const vt=kt[Tt];Ee(vt[0]+lt,vt[1]+lt,vt[2]+lt)}}else{for(let ut=0;ut<$;ut++){const lt=kt[ut];Ee(lt[2],lt[1],lt[0])}for(let ut=0;ut<$;ut++){const lt=kt[ut];Ee(lt[0]+B*h,lt[1]+B*h,lt[2]+B*h)}}n.addGroup(tt,i.length/3-tt,0)}function Ft(){const tt=i.length/3;let ut=0;St(G,ut),ut+=G.length;for(let lt=0,Tt=I.length;lt<Tt;lt++){const vt=I[lt];St(vt,ut),ut+=vt.length}n.addGroup(tt,i.length/3-tt,1)}function St(tt,ut){let lt=tt.length;for(;--lt>=0;){const Tt=lt;let vt=lt-1;vt<0&&(vt=tt.length-1);for(let qt=0,Dt=h+g*2;qt<Dt;qt++){const ne=B*qt,ie=B*(qt+1),de=ut+Tt+ne,F=ut+vt+ne,Ue=ut+vt+ie,jt=ut+Tt+ie;zt(de,F,Ue,jt)}}}function Ot(tt,ut,lt){l.push(tt),l.push(ut),l.push(lt)}function Ee(tt,ut,lt){Qt(tt),Qt(ut),Qt(lt);const Tt=i.length/3,vt=M.generateTopUV(n,i,Tt-3,Tt-2,Tt-1);ee(vt[0]),ee(vt[1]),ee(vt[2])}function zt(tt,ut,lt,Tt){Qt(tt),Qt(ut),Qt(Tt),Qt(ut),Qt(lt),Qt(Tt);const vt=i.length/3,qt=M.generateSideWallUV(n,i,vt-6,vt-3,vt-2,vt-1);ee(qt[0]),ee(qt[1]),ee(qt[3]),ee(qt[1]),ee(qt[2]),ee(qt[3])}function Qt(tt){i.push(l[tt*3+0]),i.push(l[tt*3+1]),i.push(l[tt*3+2])}function ee(tt){r.push(tt.x),r.push(tt.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return Pd(e,n,t)}static fromJSON(t,e){const n=[];for(let r=0,a=t.shapes.length;r<a;r++){const o=e[t.shapes[r]];n.push(o)}const i=t.options.extrudePath;return i!==void 0&&(t.options.extrudePath=new Fr[i.type]().fromJSON(i)),new Yo(n,t.options)}}const Cd={generateTopUV:function(s,t,e,n,i){const r=t[e*3],a=t[e*3+1],o=t[n*3],l=t[n*3+1],c=t[i*3],h=t[i*3+1];return[new rt(r,a),new rt(o,l),new rt(c,h)]},generateSideWallUV:function(s,t,e,n,i,r){const a=t[e*3],o=t[e*3+1],l=t[e*3+2],c=t[n*3],h=t[n*3+1],u=t[n*3+2],d=t[i*3],f=t[i*3+1],m=t[i*3+2],v=t[r*3],g=t[r*3+1],p=t[r*3+2];return Math.abs(o-h)<Math.abs(a-c)?[new rt(a,1-l),new rt(c,1-u),new rt(d,1-m),new rt(v,1-p)]:[new rt(o,1-l),new rt(h,1-u),new rt(f,1-m),new rt(g,1-p)]}};function Pd(s,t,e){if(e.shapes=[],Array.isArray(s))for(let n=0,i=s.length;n<i;n++){const r=s[n];e.shapes.push(r.uuid)}else e.shapes.push(s.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}class $o extends ke{constructor(t=[new rt(0,-.5),new rt(.5,0),new rt(0,.5)],e=12,n=0,i=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:n,phiLength:i},e=Math.floor(e),i=te(i,0,Math.PI*2);const r=[],a=[],o=[],l=[],c=[],h=1/e,u=new L,d=new rt,f=new L,m=new L,v=new L;let g=0,p=0;for(let M=0;M<=t.length-1;M++)switch(M){case 0:g=t[M+1].x-t[M].x,p=t[M+1].y-t[M].y,f.x=p*1,f.y=-g,f.z=p*0,v.copy(f),f.normalize(),l.push(f.x,f.y,f.z);break;case t.length-1:v.normalize(),l.push(v.x,v.y,v.z);break;default:g=t[M+1].x-t[M].x,p=t[M+1].y-t[M].y,f.x=p*1,f.y=-g,f.z=p*0,m.copy(f),f.x+=v.x,f.y+=v.y,f.z+=v.z,f.normalize(),l.push(f.x,f.y,f.z),v.copy(m)}for(let M=0;M<=e;M++){const w=n+M*h*i,S=Math.sin(w),A=Math.cos(w);for(let T=0;T<=t.length-1;T++){u.x=t[T].x*S,u.y=t[T].y,u.z=t[T].x*A,a.push(u.x,u.y,u.z),d.x=M/e,d.y=T/(t.length-1),o.push(d.x,d.y);const _=l[3*T+0]*S,E=l[3*T+1],U=l[3*T+0]*A;c.push(_,E,U)}}for(let M=0;M<e;M++)for(let w=0;w<t.length-1;w++){const S=w+M*t.length,A=S,T=S+t.length,_=S+t.length+1,E=S+1;r.push(A,T,E),r.push(_,E,T)}this.setIndex(r),this.setAttribute("position",new ce(a,3)),this.setAttribute("uv",new ce(o,2)),this.setAttribute("normal",new ce(c,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new $o(t.points,t.segments,t.phiStart,t.phiLength)}}class Me extends ke{constructor(t=1,e=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:i};const r=t/2,a=e/2,o=Math.floor(n),l=Math.floor(i),c=o+1,h=l+1,u=t/o,d=e/l,f=[],m=[],v=[],g=[];for(let p=0;p<h;p++){const M=p*d-a;for(let w=0;w<c;w++){const S=w*u-r;m.push(S,-M,0),v.push(0,0,1),g.push(w/o),g.push(1-p/l)}}for(let p=0;p<l;p++)for(let M=0;M<o;M++){const w=M+c*p,S=M+c*(p+1),A=M+1+c*(p+1),T=M+1+c*p;f.push(w,S,T),f.push(S,A,T)}this.setIndex(f),this.setAttribute("position",new ce(m,3)),this.setAttribute("normal",new ce(v,3)),this.setAttribute("uv",new ce(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Me(t.width,t.height,t.widthSegments,t.heightSegments)}}class fi extends ke{constructor(t=1,e=32,n=16,i=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:i,phiLength:r,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));const l=Math.min(a+o,Math.PI);let c=0;const h=[],u=new L,d=new L,f=[],m=[],v=[],g=[];for(let p=0;p<=n;p++){const M=[],w=p/n,S=a+w*o,A=t*Math.cos(S),T=Math.sqrt(t*t-A*A);let _=0;p===0&&a===0?_=.5/e:p===n&&l===Math.PI&&(_=-.5/e);for(let E=0;E<=e;E++){const U=E/e,C=i+U*r;u.x=-T*Math.cos(C),u.y=A,u.z=T*Math.sin(C),m.push(u.x,u.y,u.z),d.copy(u).normalize(),v.push(d.x,d.y,d.z),g.push(U+_,1-w),M.push(c++)}h.push(M)}for(let p=0;p<n;p++)for(let M=0;M<e;M++){const w=h[p][M+1],S=h[p][M],A=h[p+1][M],T=h[p+1][M+1];(p!==0||a>0)&&f.push(w,S,T),(p!==n-1||l<Math.PI)&&f.push(S,A,T)}this.setIndex(f),this.setAttribute("position",new ce(m,3)),this.setAttribute("normal",new ce(v,3)),this.setAttribute("uv",new ce(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new fi(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}}class Or extends ke{constructor(t=1,e=.4,n=12,i=48,r=Math.PI*2,a=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:i,arc:r,thetaStart:a,thetaLength:o},n=Math.floor(n),i=Math.floor(i);const l=[],c=[],h=[],u=[],d=new L,f=new L,m=new L;for(let v=0;v<=n;v++){const g=a+v/n*o;for(let p=0;p<=i;p++){const M=p/i*r;f.x=(t+e*Math.cos(g))*Math.cos(M),f.y=(t+e*Math.cos(g))*Math.sin(M),f.z=e*Math.sin(g),c.push(f.x,f.y,f.z),d.x=t*Math.cos(M),d.y=t*Math.sin(M),m.subVectors(f,d).normalize(),h.push(m.x,m.y,m.z),u.push(p/i),u.push(v/n)}}for(let v=1;v<=n;v++)for(let g=1;g<=i;g++){const p=(i+1)*v+g-1,M=(i+1)*(v-1)+g-1,w=(i+1)*(v-1)+g,S=(i+1)*v+g;l.push(p,M,S),l.push(M,w,S)}this.setIndex(l),this.setAttribute("position",new ce(c,3)),this.setAttribute("normal",new ce(h,3)),this.setAttribute("uv",new ce(u,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Or(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}}class Zo extends ke{constructor(t=new mh(new L(-1,-1,0),new L(-1,1,0),new L(1,1,0)),e=64,n=1,i=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:n,radialSegments:i,closed:r};const a=t.computeFrenetFrames(e,r);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;const o=new L,l=new L,c=new rt;let h=new L;const u=[],d=[],f=[],m=[];v(),this.setIndex(m),this.setAttribute("position",new ce(u,3)),this.setAttribute("normal",new ce(d,3)),this.setAttribute("uv",new ce(f,2));function v(){for(let w=0;w<e;w++)g(w);g(r===!1?e:0),M(),p()}function g(w){h=t.getPointAt(w/e,h);const S=a.normals[w],A=a.binormals[w];for(let T=0;T<=i;T++){const _=T/i*Math.PI*2,E=Math.sin(_),U=-Math.cos(_);l.x=U*S.x+E*A.x,l.y=U*S.y+E*A.y,l.z=U*S.z+E*A.z,l.normalize(),d.push(l.x,l.y,l.z),o.x=h.x+n*l.x,o.y=h.y+n*l.y,o.z=h.z+n*l.z,u.push(o.x,o.y,o.z)}}function p(){for(let w=1;w<=e;w++)for(let S=1;S<=i;S++){const A=(i+1)*(w-1)+(S-1),T=(i+1)*w+(S-1),_=(i+1)*w+S,E=(i+1)*(w-1)+S;m.push(A,T,E),m.push(T,_,E)}}function M(){for(let w=0;w<=e;w++)for(let S=0;S<=i;S++)c.x=w/e,c.y=S/i,f.push(c.x,c.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new Zo(new Fr[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}}function rs(s){const t={};for(const e in s){t[e]={};for(const n in s[e]){const i=s[e][n];if(Ql(i))i.isRenderTargetTexture?(Ht("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=i.clone();else if(Array.isArray(i))if(Ql(i[0])){const r=[];for(let a=0,o=i.length;a<o;a++)r[a]=i[a].clone();t[e][n]=r}else t[e][n]=i.slice();else t[e][n]=i}}return t}function sn(s){const t={};for(let e=0;e<s.length;e++){const n=rs(s[e]);for(const i in n)t[i]=n[i]}return t}function Ql(s){return s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)}function Ld(s){const t=[];for(let e=0;e<s.length;e++)t.push(s[e].clone());return t}function yh(s){const t=s.getRenderTarget();return t===null?s.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:le.workingColorSpace}const Id={clone:rs,merge:sn};var Dd=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Nd=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Ti extends mi{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Dd,this.fragmentShader=Nd,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=rs(t.uniforms),this.uniformsGroups=Ld(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){const e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(const i in this.uniforms){const a=this.uniforms[i].value;a&&a.isTexture?e.uniforms[i]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[i]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[i]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[i]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[i]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[i]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[i]={type:"m4",value:a.toArray()}:e.uniforms[i]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;const n={};for(const i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(const n in t.uniforms){const i=t.uniforms[n];switch(this.uniforms[n]={},i.type){case"t":this.uniforms[n].value=e[i.value]||null;break;case"c":this.uniforms[n].value=new Gt().setHex(i.value);break;case"v2":this.uniforms[n].value=new rt().fromArray(i.value);break;case"v3":this.uniforms[n].value=new L().fromArray(i.value);break;case"v4":this.uniforms[n].value=new Pe().fromArray(i.value);break;case"m3":this.uniforms[n].value=new Wt().fromArray(i.value);break;case"m4":this.uniforms[n].value=new xe().fromArray(i.value);break;default:this.uniforms[n].value=i.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(const n in t.extensions)this.extensions[n]=t.extensions[n];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}}class Ud extends Ti{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class Ne extends mi{constructor(t){super(),this.isMeshPhongMaterial=!0,this.type="MeshPhongMaterial",this.color=new Gt(16777215),this.specular=new Gt(1118481),this.shininess=30,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Gt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Pr,this.normalScale=new rt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new On,this.combine=Wr,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.specular.copy(t.specular),this.shininess=t.shininess,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.envMapIntensity=t.envMapIntensity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class De extends mi{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Gt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Gt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Pr,this.normalScale=new rt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new On,this.combine=Wr,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.envMapIntensity=t.envMapIntensity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class Fd extends mi{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=mu,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class Od extends mi{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}class Yr extends ze{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Gt(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){const e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}}class Bd extends Yr{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(ze.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Gt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){const e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}}const Pa=new xe,jl=new L,tc=new L;class bh{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new rt(512,512),this.mapType=dn,this.map=null,this.mapPass=null,this.matrix=new xe,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Us,this._frameExtents=new rt(1,1),this._viewportCount=1,this._viewports=[new Pe(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){const e=this.camera;jl.setFromMatrixPosition(t.matrixWorld),e.position.copy(jl),tc.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(tc),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,n,i){Pa.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),n.setFromProjectionMatrix(Pa,t.coordinateSystem,t.reversedDepth);const r=this._frameExtents,a=i?i.z/r.x:1,o=i?i.w/r.y:1,l=i?i.x/r.x:0,c=i?i.y/r.y:0;t.coordinateSystem===Ns||t.reversedDepth?e.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):e.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),e.multiply(Pa)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){const t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}}const mr=new L,gr=new Ri,An=new L;class wh extends ze{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new xe,this.projectionMatrix=new xe,this.projectionMatrixInverse=new xe,this.coordinateSystem=Tn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(mr,gr,An),An.x===1&&An.y===1&&An.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(mr,gr,An.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){super.updateWorldMatrix(t,e,n),this.matrixWorld.decompose(mr,gr,An),An.x===1&&An.y===1&&An.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(mr,gr,An.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}}const si=new L,ec=new rt,nc=new rt;class mn extends wh{constructor(t=50,e=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const e=.5*this.getFilmHeight()/t;this.fov=bo*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(sa*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return bo*2*Math.atan(Math.tan(sa*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){si.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(si.x,si.y).multiplyScalar(-t/si.z),si.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(si.x,si.y).multiplyScalar(-t/si.z)}getViewSize(t,e){return this.getViewBounds(t,ec,nc),e.subVectors(nc,ec)}setViewOffset(t,e,n,i,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let e=t*Math.tan(sa*.5*this.fov)/this.zoom,n=2*e,i=this.aspect*n,r=-.5*i;const a=this.view;if(this.view!==null&&this.view.enabled){const l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*i/l,e-=a.offsetY*n/c,i*=a.width/l,n*=a.height/c}const o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+i,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}}class kd extends bh{constructor(){super(new mn(90,1,.5,500)),this.isPointLightShadow=!0}}class Cs extends Yr{constructor(t,e,n=0,i=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=i,this.shadow=new kd}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}toJSON(t){const e=super.toJSON(t);return e.object.distance=this.distance,e.object.decay=this.decay,e.object.shadow=this.shadow.toJSON(),e}}class Eh extends wh{constructor(t=-1,e=1,n=1,i=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=i,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,i,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2;let r=n-t,a=n+t,o=i+e,l=i-e;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}}class zd extends bh{constructor(){super(new Eh(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class ic extends Yr{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(ze.DEFAULT_UP),this.updateMatrix(),this.target=new ze,this.shadow=new zd}dispose(){super.dispose(),this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){const e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}}class Gd extends Yr{constructor(t,e){super(t,e),this.isAmbientLight=!0,this.type="AmbientLight"}}const Xi=-90,qi=1;class Ao extends ze{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const i=new mn(Xi,qi,t,e);i.layers=this.layers,this.add(i);const r=new mn(Xi,qi,t,e);r.layers=this.layers,this.add(r);const a=new mn(Xi,qi,t,e);a.layers=this.layers,this.add(a);const o=new mn(Xi,qi,t,e);o.layers=this.layers,this.add(o);const l=new mn(Xi,qi,t,e);l.layers=this.layers,this.add(l);const c=new mn(Xi,qi,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const t=this.coordinateSystem,e=this.children.concat(),[n,i,r,a,o,l]=e;for(const c of e)this.remove(c);if(t===Tn)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Ns)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[r,a,o,l,c,h]=this.children,u=t.getRenderTarget(),d=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),m=t.xr.enabled;t.xr.enabled=!1;const v=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let g=!1;t.isWebGLRenderer===!0?g=t.state.buffers.depth.getReversed():g=t.reversedDepthBuffer,t.setRenderTarget(n,0,i),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(n,1,i),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(n,2,i),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(n,3,i),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(n,4,i),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),n.texture.mipmapsAutoUpdate=v,t.setRenderTarget(n,5,i),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),t.setRenderTarget(u,d,f),t.xr.enabled=m,n.texture.needsPMREMUpdate=!0}}class Hd extends mn{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}}class Vd{constructor(t=!0){this.autoStart=t,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1,Ht("Clock: This module has been deprecated. Please use THREE.Timer instead.")}start(){this.startTime=performance.now(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let t=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){const e=performance.now();t=(e-this.oldTime)/1e3,this.oldTime=e,this.elapsedTime+=t}return t}}function sc(s,t,e,n){const i=Wd(n);switch(e){case Wc:return s*t;case Uo:return s*t/i.components*i.byteLength;case Fo:return s*t/i.components*i.byteLength;case wi:return s*t*2/i.components*i.byteLength;case Oo:return s*t*2/i.components*i.byteLength;case Xc:return s*t*3/i.components*i.byteLength;case In:return s*t*4/i.components*i.byteLength;case Bo:return s*t*4/i.components*i.byteLength;case yr:case br:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*8;case wr:case Er:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case Ya:case Za:return Math.max(s,16)*Math.max(t,8)/4;case qa:case $a:return Math.max(s,8)*Math.max(t,8)/2;case Ka:case Ja:case ja:case to:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*8;case Qa:case Rr:case eo:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case no:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case io:return Math.floor((s+4)/5)*Math.floor((t+3)/4)*16;case so:return Math.floor((s+4)/5)*Math.floor((t+4)/5)*16;case ro:return Math.floor((s+5)/6)*Math.floor((t+4)/5)*16;case ao:return Math.floor((s+5)/6)*Math.floor((t+5)/6)*16;case oo:return Math.floor((s+7)/8)*Math.floor((t+4)/5)*16;case lo:return Math.floor((s+7)/8)*Math.floor((t+5)/6)*16;case co:return Math.floor((s+7)/8)*Math.floor((t+7)/8)*16;case ho:return Math.floor((s+9)/10)*Math.floor((t+4)/5)*16;case uo:return Math.floor((s+9)/10)*Math.floor((t+5)/6)*16;case fo:return Math.floor((s+9)/10)*Math.floor((t+7)/8)*16;case po:return Math.floor((s+9)/10)*Math.floor((t+9)/10)*16;case mo:return Math.floor((s+11)/12)*Math.floor((t+9)/10)*16;case go:return Math.floor((s+11)/12)*Math.floor((t+11)/12)*16;case xo:case _o:case vo:return Math.ceil(s/4)*Math.ceil(t/4)*16;case Mo:case So:return Math.ceil(s/4)*Math.ceil(t/4)*8;case Cr:case yo:return Math.ceil(s/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Wd(s){switch(s){case dn:case zc:return{byteLength:1,components:1};case Ds:case Gc:case Fn:return{byteLength:2,components:1};case Do:case No:return{byteLength:2,components:4};case Un:case Io:case En:return{byteLength:4,components:1};case Hc:case Vc:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${s}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Po}}));typeof window<"u"&&(window.__THREE__?Ht("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Po);function Th(){let s=null,t=!1,e=null,n=null;function i(r,a){n=s.requestAnimationFrame(i),e(r,a)}return{start:function(){t!==!0&&e!==null&&s!==null&&(n=s.requestAnimationFrame(i),t=!0)},stop:function(){s!==null&&s.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){s=r}}}function Xd(s){const t=new WeakMap;function e(o,l){const c=o.array,h=o.usage,u=c.byteLength,d=s.createBuffer();s.bindBuffer(l,d),s.bufferData(l,c,h),o.onUploadCallback();let f;if(c instanceof Float32Array)f=s.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)f=s.HALF_FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?f=s.HALF_FLOAT:f=s.UNSIGNED_SHORT;else if(c instanceof Int16Array)f=s.SHORT;else if(c instanceof Uint32Array)f=s.UNSIGNED_INT;else if(c instanceof Int32Array)f=s.INT;else if(c instanceof Int8Array)f=s.BYTE;else if(c instanceof Uint8Array)f=s.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)f=s.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:d,type:f,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:u}}function n(o,l,c){const h=l.array,u=l.updateRanges;if(s.bindBuffer(c,o),u.length===0)s.bufferSubData(c,0,h);else{u.sort((f,m)=>f.start-m.start);let d=0;for(let f=1;f<u.length;f++){const m=u[d],v=u[f];v.start<=m.start+m.count+1?m.count=Math.max(m.count,v.start+v.count-m.start):(++d,u[d]=v)}u.length=d+1;for(let f=0,m=u.length;f<m;f++){const v=u[f];s.bufferSubData(c,v.start*h.BYTES_PER_ELEMENT,h,v.start,v.count)}l.clearUpdateRanges()}l.onUploadCallback()}function i(o){return o.isInterleavedBufferAttribute&&(o=o.data),t.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);const l=t.get(o);l&&(s.deleteBuffer(l.buffer),t.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){const h=t.get(o);(!h||h.version<o.version)&&t.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}const c=t.get(o);if(c===void 0)t.set(o,e(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,o,l),c.version=o.version}}return{get:i,remove:r,update:a}}var qd=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Yd=`#ifdef USE_ALPHAHASH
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
#endif`,$d=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Zd=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Kd=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Jd=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Qd=`#ifdef USE_AOMAP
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
#endif`,jd=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,tf=`#ifdef USE_BATCHING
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
#endif`,ef=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,nf=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,sf=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,rf=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,af=`#ifdef USE_IRIDESCENCE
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
#endif`,of=`#ifdef USE_BUMPMAP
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
#endif`,lf=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,cf=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,hf=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,uf=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,df=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,ff=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,pf=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,mf=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,gf=`#define PI 3.141592653589793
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
} // validated`,xf=`vec3 transformedNormal = objectNormal;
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
#endif`,_f=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,vf=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Mf=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Sf=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,yf="gl_FragColor = linearToOutputTexel( gl_FragColor );",bf=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,wf=`#ifdef USE_ENVMAP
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
#endif`,Ef=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Tf=`#ifdef USE_ENVMAP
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
#endif`,Af=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Rf=`#ifdef USE_ENVMAP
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
#endif`,Cf=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Pf=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Lf=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,If=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Df=`#ifdef USE_GRADIENTMAP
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
}`,Nf=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Uf=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Ff=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Of=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,Bf=`#ifdef USE_ENVMAP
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
#endif`,kf=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,zf=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Gf=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Hf=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Vf=`PhysicalMaterial material;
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
#endif`,Wf=`uniform sampler2D dfgLUT;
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
}`,Xf=`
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
#endif`,qf=`#if defined( RE_IndirectDiffuse )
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
#endif`,Yf=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,$f=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,Zf=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Kf=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Jf=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Qf=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,jf=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,tp=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,ep=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,np=`#if defined( USE_POINTS_UV )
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
#endif`,ip=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,sp=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,rp=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,ap=`#if defined( USE_MORPHCOLORS )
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
#endif`,op=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,lp=`#ifdef USE_MORPHTARGETS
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
#endif`,cp=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,hp=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,up=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,dp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,fp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,pp=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,mp=`#ifdef USE_NORMALMAP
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
#endif`,gp=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,xp=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,_p=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,vp=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Mp=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Sp=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,yp=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,bp=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,wp=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Ep=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Tp=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Ap=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Rp=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Cp=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Pp=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Lp=`float getShadowMask() {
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
}`,Ip=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Dp=`#ifdef USE_SKINNING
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
#endif`,Np=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Up=`#ifdef USE_SKINNING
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
#endif`,Fp=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Op=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Bp=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,kp=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,zp=`#ifdef USE_TRANSMISSION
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
#endif`,Gp=`#ifdef USE_TRANSMISSION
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
#endif`,Hp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Vp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Wp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Xp=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const qp=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Yp=`uniform sampler2D t2D;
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
}`,$p=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Zp=`uniform float backgroundBlurriness;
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
}`,Kp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Jp=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Qp=`#include <common>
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
}`,jp=`#if DEPTH_PACKING == 3200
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
}`,t0=`#define DISTANCE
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
}`,e0=`#define DISTANCE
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
}`,n0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,i0=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,s0=`uniform float scale;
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
}`,r0=`uniform vec3 diffuse;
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
}`,a0=`#include <common>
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
}`,o0=`uniform vec3 diffuse;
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
}`,l0=`#define LAMBERT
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
}`,c0=`#define LAMBERT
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
}`,h0=`#define MATCAP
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
}`,u0=`#define MATCAP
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
}`,d0=`#define NORMAL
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
}`,f0=`#define NORMAL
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
}`,p0=`#define PHONG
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
}`,m0=`#define PHONG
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
}`,g0=`#define STANDARD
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
}`,x0=`#define STANDARD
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
}`,_0=`#define TOON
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
}`,v0=`#define TOON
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
}`,M0=`uniform float size;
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
}`,S0=`uniform vec3 diffuse;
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
}`,y0=`#include <common>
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
}`,b0=`uniform vec3 color;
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
}`,w0=`uniform float rotation;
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
}`,E0=`uniform vec3 diffuse;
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
}`,Jt={alphahash_fragment:qd,alphahash_pars_fragment:Yd,alphamap_fragment:$d,alphamap_pars_fragment:Zd,alphatest_fragment:Kd,alphatest_pars_fragment:Jd,aomap_fragment:Qd,aomap_pars_fragment:jd,batching_pars_vertex:tf,batching_vertex:ef,begin_vertex:nf,beginnormal_vertex:sf,bsdfs:rf,iridescence_fragment:af,bumpmap_pars_fragment:of,clipping_planes_fragment:lf,clipping_planes_pars_fragment:cf,clipping_planes_pars_vertex:hf,clipping_planes_vertex:uf,color_fragment:df,color_pars_fragment:ff,color_pars_vertex:pf,color_vertex:mf,common:gf,defaultnormal_vertex:xf,displacementmap_pars_vertex:_f,displacementmap_vertex:vf,emissivemap_fragment:Mf,emissivemap_pars_fragment:Sf,colorspace_fragment:yf,colorspace_pars_fragment:bf,envmap_fragment:wf,envmap_common_pars_fragment:Ef,envmap_pars_fragment:Tf,envmap_pars_vertex:Af,envmap_physical_pars_fragment:Bf,envmap_vertex:Rf,fog_vertex:Cf,fog_pars_vertex:Pf,fog_fragment:Lf,fog_pars_fragment:If,gradientmap_pars_fragment:Df,lightmap_pars_fragment:Nf,lights_lambert_fragment:Uf,lights_lambert_pars_fragment:Ff,lights_pars_begin:Of,lights_toon_fragment:kf,lights_toon_pars_fragment:zf,lights_phong_fragment:Gf,lights_phong_pars_fragment:Hf,lights_physical_fragment:Vf,lights_physical_pars_fragment:Wf,lights_fragment_begin:Xf,lights_fragment_maps:qf,lights_fragment_end:Yf,lightprobes_pars_fragment:$f,logdepthbuf_fragment:Zf,logdepthbuf_pars_fragment:Kf,logdepthbuf_pars_vertex:Jf,logdepthbuf_vertex:Qf,map_fragment:jf,map_pars_fragment:tp,map_particle_fragment:ep,map_particle_pars_fragment:np,metalnessmap_fragment:ip,metalnessmap_pars_fragment:sp,morphinstance_vertex:rp,morphcolor_vertex:ap,morphnormal_vertex:op,morphtarget_pars_vertex:lp,morphtarget_vertex:cp,normal_fragment_begin:hp,normal_fragment_maps:up,normal_pars_fragment:dp,normal_pars_vertex:fp,normal_vertex:pp,normalmap_pars_fragment:mp,clearcoat_normal_fragment_begin:gp,clearcoat_normal_fragment_maps:xp,clearcoat_pars_fragment:_p,iridescence_pars_fragment:vp,opaque_fragment:Mp,packing:Sp,premultiplied_alpha_fragment:yp,project_vertex:bp,dithering_fragment:wp,dithering_pars_fragment:Ep,roughnessmap_fragment:Tp,roughnessmap_pars_fragment:Ap,shadowmap_pars_fragment:Rp,shadowmap_pars_vertex:Cp,shadowmap_vertex:Pp,shadowmask_pars_fragment:Lp,skinbase_vertex:Ip,skinning_pars_vertex:Dp,skinning_vertex:Np,skinnormal_vertex:Up,specularmap_fragment:Fp,specularmap_pars_fragment:Op,tonemapping_fragment:Bp,tonemapping_pars_fragment:kp,transmission_fragment:zp,transmission_pars_fragment:Gp,uv_pars_fragment:Hp,uv_pars_vertex:Vp,uv_vertex:Wp,worldpos_vertex:Xp,background_vert:qp,background_frag:Yp,backgroundCube_vert:$p,backgroundCube_frag:Zp,cube_vert:Kp,cube_frag:Jp,depth_vert:Qp,depth_frag:jp,distance_vert:t0,distance_frag:e0,equirect_vert:n0,equirect_frag:i0,linedashed_vert:s0,linedashed_frag:r0,meshbasic_vert:a0,meshbasic_frag:o0,meshlambert_vert:l0,meshlambert_frag:c0,meshmatcap_vert:h0,meshmatcap_frag:u0,meshnormal_vert:d0,meshnormal_frag:f0,meshphong_vert:p0,meshphong_frag:m0,meshphysical_vert:g0,meshphysical_frag:x0,meshtoon_vert:_0,meshtoon_frag:v0,points_vert:M0,points_frag:S0,shadow_vert:y0,shadow_frag:b0,sprite_vert:w0,sprite_frag:E0},bt={common:{diffuse:{value:new Gt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Wt},alphaMap:{value:null},alphaMapTransform:{value:new Wt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Wt}},envmap:{envMap:{value:null},envMapRotation:{value:new Wt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Wt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Wt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Wt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Wt},normalScale:{value:new rt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Wt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Wt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Wt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Wt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Gt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new Gt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Wt},alphaTest:{value:0},uvTransform:{value:new Wt}},sprite:{diffuse:{value:new Gt(16777215)},opacity:{value:1},center:{value:new rt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Wt},alphaMap:{value:null},alphaMapTransform:{value:new Wt},alphaTest:{value:0}}},Ln={basic:{uniforms:sn([bt.common,bt.specularmap,bt.envmap,bt.aomap,bt.lightmap,bt.fog]),vertexShader:Jt.meshbasic_vert,fragmentShader:Jt.meshbasic_frag},lambert:{uniforms:sn([bt.common,bt.specularmap,bt.envmap,bt.aomap,bt.lightmap,bt.emissivemap,bt.bumpmap,bt.normalmap,bt.displacementmap,bt.fog,bt.lights,{emissive:{value:new Gt(0)},envMapIntensity:{value:1}}]),vertexShader:Jt.meshlambert_vert,fragmentShader:Jt.meshlambert_frag},phong:{uniforms:sn([bt.common,bt.specularmap,bt.envmap,bt.aomap,bt.lightmap,bt.emissivemap,bt.bumpmap,bt.normalmap,bt.displacementmap,bt.fog,bt.lights,{emissive:{value:new Gt(0)},specular:{value:new Gt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Jt.meshphong_vert,fragmentShader:Jt.meshphong_frag},standard:{uniforms:sn([bt.common,bt.envmap,bt.aomap,bt.lightmap,bt.emissivemap,bt.bumpmap,bt.normalmap,bt.displacementmap,bt.roughnessmap,bt.metalnessmap,bt.fog,bt.lights,{emissive:{value:new Gt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Jt.meshphysical_vert,fragmentShader:Jt.meshphysical_frag},toon:{uniforms:sn([bt.common,bt.aomap,bt.lightmap,bt.emissivemap,bt.bumpmap,bt.normalmap,bt.displacementmap,bt.gradientmap,bt.fog,bt.lights,{emissive:{value:new Gt(0)}}]),vertexShader:Jt.meshtoon_vert,fragmentShader:Jt.meshtoon_frag},matcap:{uniforms:sn([bt.common,bt.bumpmap,bt.normalmap,bt.displacementmap,bt.fog,{matcap:{value:null}}]),vertexShader:Jt.meshmatcap_vert,fragmentShader:Jt.meshmatcap_frag},points:{uniforms:sn([bt.points,bt.fog]),vertexShader:Jt.points_vert,fragmentShader:Jt.points_frag},dashed:{uniforms:sn([bt.common,bt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Jt.linedashed_vert,fragmentShader:Jt.linedashed_frag},depth:{uniforms:sn([bt.common,bt.displacementmap]),vertexShader:Jt.depth_vert,fragmentShader:Jt.depth_frag},normal:{uniforms:sn([bt.common,bt.bumpmap,bt.normalmap,bt.displacementmap,{opacity:{value:1}}]),vertexShader:Jt.meshnormal_vert,fragmentShader:Jt.meshnormal_frag},sprite:{uniforms:sn([bt.sprite,bt.fog]),vertexShader:Jt.sprite_vert,fragmentShader:Jt.sprite_frag},background:{uniforms:{uvTransform:{value:new Wt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Jt.background_vert,fragmentShader:Jt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Wt}},vertexShader:Jt.backgroundCube_vert,fragmentShader:Jt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Jt.cube_vert,fragmentShader:Jt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Jt.equirect_vert,fragmentShader:Jt.equirect_frag},distance:{uniforms:sn([bt.common,bt.displacementmap,{referencePosition:{value:new L},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Jt.distance_vert,fragmentShader:Jt.distance_frag},shadow:{uniforms:sn([bt.lights,bt.fog,{color:{value:new Gt(0)},opacity:{value:1}}]),vertexShader:Jt.shadow_vert,fragmentShader:Jt.shadow_frag}};Ln.physical={uniforms:sn([Ln.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Wt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Wt},clearcoatNormalScale:{value:new rt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Wt},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Wt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Wt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Wt},sheen:{value:0},sheenColor:{value:new Gt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Wt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Wt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Wt},transmissionSamplerSize:{value:new rt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Wt},attenuationDistance:{value:0},attenuationColor:{value:new Gt(0)},specularColor:{value:new Gt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Wt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Wt},anisotropyVector:{value:new rt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Wt}}]),vertexShader:Jt.meshphysical_vert,fragmentShader:Jt.meshphysical_frag};const xr={r:0,b:0,g:0},T0=new xe,Ah=new Wt;Ah.set(-1,0,0,0,1,0,0,0,1);function A0(s,t,e,n,i,r){const a=new Gt(0);let o=i===!0?0:1,l,c,h=null,u=0,d=null;function f(M){let w=M.isScene===!0?M.background:null;if(w&&w.isTexture){const S=M.backgroundBlurriness>0;w=t.get(w,S)}return w}function m(M){let w=!1;const S=f(M);S===null?g(a,o):S&&S.isColor&&(g(S,1),w=!0);const A=s.xr.getEnvironmentBlendMode();A==="additive"?e.buffers.color.setClear(0,0,0,1,r):A==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(s.autoClear||w)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil))}function v(M,w){const S=f(w);S&&S.isCubeTexture?(c===void 0&&(c=new wt(new ae(1,1,1),new Ti({name:"BackgroundCubeMaterial",uniforms:rs(Ln.backgroundCube.uniforms),vertexShader:Ln.backgroundCube.vertexShader,fragmentShader:Ln.backgroundCube.fragmentShader,side:cn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(A,T,_){this.matrixWorld.copyPosition(_.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=S,c.material.uniforms.backgroundBlurriness.value=w.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=w.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(T0.makeRotationFromEuler(w.backgroundRotation)).transpose(),S.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(Ah),c.material.toneMapped=le.getTransfer(S.colorSpace)!==ve,(h!==S||u!==S.version||d!==s.toneMapping)&&(c.material.needsUpdate=!0,h=S,u=S.version,d=s.toneMapping),c.layers.enableAll(),M.unshift(c,c.geometry,c.material,0,0,null)):S&&S.isTexture&&(l===void 0&&(l=new wt(new Me(2,2),new Ti({name:"BackgroundMaterial",uniforms:rs(Ln.background.uniforms),vertexShader:Ln.background.vertexShader,fragmentShader:Ln.background.fragmentShader,side:bi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=S,l.material.uniforms.backgroundIntensity.value=w.backgroundIntensity,l.material.toneMapped=le.getTransfer(S.colorSpace)!==ve,S.matrixAutoUpdate===!0&&S.updateMatrix(),l.material.uniforms.uvTransform.value.copy(S.matrix),(h!==S||u!==S.version||d!==s.toneMapping)&&(l.material.needsUpdate=!0,h=S,u=S.version,d=s.toneMapping),l.layers.enableAll(),M.unshift(l,l.geometry,l.material,0,0,null))}function g(M,w){M.getRGB(xr,yh(s)),e.buffers.color.setClear(xr.r,xr.g,xr.b,w,r)}function p(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a},setClearColor:function(M,w=1){a.set(M),o=w,g(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(M){o=M,g(a,o)},render:m,addToRenderList:v,dispose:p}}function R0(s,t){const e=s.getParameter(s.MAX_VERTEX_ATTRIBS),n={},i=d(null);let r=i,a=!1;function o(I,O,V,D,G){let Y=!1;const B=u(I,D,V,O);r!==B&&(r=B,c(r.object)),Y=f(I,D,V,G),Y&&m(I,D,V,G),G!==null&&t.update(G,s.ELEMENT_ARRAY_BUFFER),(Y||a)&&(a=!1,S(I,O,V,D),G!==null&&s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,t.get(G).buffer))}function l(){return s.createVertexArray()}function c(I){return s.bindVertexArray(I)}function h(I){return s.deleteVertexArray(I)}function u(I,O,V,D){const G=D.wireframe===!0;let Y=n[O.id];Y===void 0&&(Y={},n[O.id]=Y);const B=I.isInstancedMesh===!0?I.id:0;let nt=Y[B];nt===void 0&&(nt={},Y[B]=nt);let X=nt[V.id];X===void 0&&(X={},nt[V.id]=X);let j=X[G];return j===void 0&&(j=d(l()),X[G]=j),j}function d(I){const O=[],V=[],D=[];for(let G=0;G<e;G++)O[G]=0,V[G]=0,D[G]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:O,enabledAttributes:V,attributeDivisors:D,object:I,attributes:{},index:null}}function f(I,O,V,D){const G=r.attributes,Y=O.attributes;let B=0;const nt=V.getAttributes();for(const X in nt)if(nt[X].location>=0){const et=G[X];let At=Y[X];if(At===void 0&&(X==="instanceMatrix"&&I.instanceMatrix&&(At=I.instanceMatrix),X==="instanceColor"&&I.instanceColor&&(At=I.instanceColor)),et===void 0||et.attribute!==At||At&&et.data!==At.data)return!0;B++}return r.attributesNum!==B||r.index!==D}function m(I,O,V,D){const G={},Y=O.attributes;let B=0;const nt=V.getAttributes();for(const X in nt)if(nt[X].location>=0){let et=Y[X];et===void 0&&(X==="instanceMatrix"&&I.instanceMatrix&&(et=I.instanceMatrix),X==="instanceColor"&&I.instanceColor&&(et=I.instanceColor));const At={};At.attribute=et,et&&et.data&&(At.data=et.data),G[X]=At,B++}r.attributes=G,r.attributesNum=B,r.index=D}function v(){const I=r.newAttributes;for(let O=0,V=I.length;O<V;O++)I[O]=0}function g(I){p(I,0)}function p(I,O){const V=r.newAttributes,D=r.enabledAttributes,G=r.attributeDivisors;V[I]=1,D[I]===0&&(s.enableVertexAttribArray(I),D[I]=1),G[I]!==O&&(s.vertexAttribDivisor(I,O),G[I]=O)}function M(){const I=r.newAttributes,O=r.enabledAttributes;for(let V=0,D=O.length;V<D;V++)O[V]!==I[V]&&(s.disableVertexAttribArray(V),O[V]=0)}function w(I,O,V,D,G,Y,B){B===!0?s.vertexAttribIPointer(I,O,V,G,Y):s.vertexAttribPointer(I,O,V,D,G,Y)}function S(I,O,V,D){v();const G=D.attributes,Y=V.getAttributes(),B=O.defaultAttributeValues;for(const nt in Y){const X=Y[nt];if(X.location>=0){let j=G[nt];if(j===void 0&&(nt==="instanceMatrix"&&I.instanceMatrix&&(j=I.instanceMatrix),nt==="instanceColor"&&I.instanceColor&&(j=I.instanceColor)),j!==void 0){const et=j.normalized,At=j.itemSize,kt=t.get(j);if(kt===void 0)continue;const $=kt.buffer,Mt=kt.type,Rt=kt.bytesPerElement,Ft=Mt===s.INT||Mt===s.UNSIGNED_INT||j.gpuType===Io;if(j.isInterleavedBufferAttribute){const St=j.data,Ot=St.isInterleavedBuffer===!0?St.stride:St.itemSize,Ee=j.offset;if(St.isInstancedInterleavedBuffer||St.isInstancedBufferAttribute){for(let zt=0;zt<X.locationSize;zt++)p(X.location+zt,St.meshPerAttribute);I.isInstancedMesh!==!0&&D._maxInstanceCount===void 0&&(D._maxInstanceCount=St.meshPerAttribute*St.count)}else for(let zt=0;zt<X.locationSize;zt++)g(X.location+zt);s.bindBuffer(s.ARRAY_BUFFER,$);for(let zt=0;zt<X.locationSize;zt++)w(X.location+zt,At/X.locationSize,Mt,et,Ot*Rt,(Ee+At/X.locationSize*zt)*Rt,Ft)}else{if(j.isInstancedBufferAttribute){for(let St=0;St<X.locationSize;St++)p(X.location+St,j.meshPerAttribute);I.isInstancedMesh!==!0&&D._maxInstanceCount===void 0&&(D._maxInstanceCount=j.meshPerAttribute*j.count)}else for(let St=0;St<X.locationSize;St++)g(X.location+St);s.bindBuffer(s.ARRAY_BUFFER,$);for(let St=0;St<X.locationSize;St++)w(X.location+St,At/X.locationSize,Mt,et,At*Rt,At/X.locationSize*St*Rt,Ft)}}else if(B!==void 0){const et=B[nt];if(et!==void 0)switch(et.length){case 2:s.vertexAttrib2fv(X.location,et);break;case 3:s.vertexAttrib3fv(X.location,et);break;case 4:s.vertexAttrib4fv(X.location,et);break;default:s.vertexAttrib1fv(X.location,et)}}}}M()}function A(){U();for(const I in n){const O=n[I];for(const V in O){const D=O[V];for(const G in D){const Y=D[G];for(const B in Y)h(Y[B].object),delete Y[B];delete D[G]}}delete n[I]}}function T(I){if(n[I.id]===void 0)return;const O=n[I.id];for(const V in O){const D=O[V];for(const G in D){const Y=D[G];for(const B in Y)h(Y[B].object),delete Y[B];delete D[G]}}delete n[I.id]}function _(I){for(const O in n){const V=n[O];for(const D in V){const G=V[D];if(G[I.id]===void 0)continue;const Y=G[I.id];for(const B in Y)h(Y[B].object),delete Y[B];delete G[I.id]}}}function E(I){for(const O in n){const V=n[O],D=I.isInstancedMesh===!0?I.id:0,G=V[D];if(G!==void 0){for(const Y in G){const B=G[Y];for(const nt in B)h(B[nt].object),delete B[nt];delete G[Y]}delete V[D],Object.keys(V).length===0&&delete n[O]}}}function U(){C(),a=!0,r!==i&&(r=i,c(r.object))}function C(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:o,reset:U,resetDefaultState:C,dispose:A,releaseStatesOfGeometry:T,releaseStatesOfObject:E,releaseStatesOfProgram:_,initAttributes:v,enableAttribute:g,disableUnusedAttributes:M}}function C0(s,t,e){let n;function i(l){n=l}function r(l,c){s.drawArrays(n,l,c),e.update(c,n,1)}function a(l,c,h){h!==0&&(s.drawArraysInstanced(n,l,c,h),e.update(c,n,h))}function o(l,c,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,h);let d=0;for(let f=0;f<h;f++)d+=c[f];e.update(d,n,1)}this.setMode=i,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function P0(s,t,e,n){let i;function r(){if(i!==void 0)return i;if(t.has("EXT_texture_filter_anisotropic")===!0){const _=t.get("EXT_texture_filter_anisotropic");i=s.getParameter(_.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function a(_){return!(_!==In&&n.convert(_)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(_){const E=_===Fn&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(_!==dn&&_!==En&&!E&&n.convert(_)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_TYPE))}function l(_){if(_==="highp"){if(s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.HIGH_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.HIGH_FLOAT).precision>0)return"highp";_="mediump"}return _==="mediump"&&s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.MEDIUM_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp";const h=l(c);h!==c&&(Ht("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);const u=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),d=e.logarithmicDepthBuffer===!0&&u===!1;e.reversedDepthBuffer===!0&&u===!1&&Ht("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&u===!0&&Ht("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");const f=s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS),m=s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=s.getParameter(s.MAX_TEXTURE_SIZE),g=s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE),p=s.getParameter(s.MAX_VERTEX_ATTRIBS),M=s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS),w=s.getParameter(s.MAX_VARYING_VECTORS),S=s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS),A=s.getParameter(s.MAX_SAMPLES),T=s.getParameter(s.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:d,reversedDepthBuffer:u,maxTextures:f,maxVertexTextures:m,maxTextureSize:v,maxCubemapSize:g,maxAttributes:p,maxVertexUniforms:M,maxVaryings:w,maxFragmentUniforms:S,maxSamples:A,samples:T}}function L0(s){const t=this;let e=null,n=0,i=!1,r=!1;const a=new oi,o=new Wt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){const f=u.length!==0||d||n!==0||i;return i=d,n=u.length,f},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,d){e=h(u,d,0)},this.setState=function(u,d,f){const m=u.clippingPlanes,v=u.clipIntersection,g=u.clipShadows,p=s.get(u);if(!i||m===null||m.length===0||r&&!g)r?h(null):c();else{const M=r?0:n,w=M*4;let S=p.clippingState||null;l.value=S,S=h(m,d,w,f);for(let A=0;A!==w;++A)S[A]=e[A];p.clippingState=S,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=M}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(u,d,f,m){const v=u!==null?u.length:0;let g=null;if(v!==0){if(g=l.value,m!==!0||g===null){const p=f+v*4,M=d.matrixWorldInverse;o.getNormalMatrix(M),(g===null||g.length<p)&&(g=new Float32Array(p));for(let w=0,S=f;w!==v;++w,S+=4)a.copy(u[w]).applyMatrix4(M,o),a.normal.toArray(g,S),g[S+3]=a.constant}l.value=g,l.needsUpdate=!0}return t.numPlanes=v,t.numIntersection=0,g}}class Ko extends Nn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;const n={width:t,height:t,depth:1},i=[n,n,n,n,n,n];this.texture=new lh(i),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new ae(5,5,5),r=new Ti({name:"CubemapFromEquirect",uniforms:rs(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:cn,blending:Qi});r.uniforms.tEquirect.value=e;const a=new wt(i,r),o=e.minFilter;return e.minFilter===ci&&(e.minFilter=ln),new Ao(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,n=!0,i=!0){const r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,n,i);t.setRenderTarget(r)}}const rc=256,I0=3,D0=20,Rh=256,Ch=16,N0=3,U0=new L,F0=new Gt;class Br{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new Ao(1,10,null),this._boxMesh=new wt(new ae(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,n=.1,i=100,r={}){const{size:a=256,position:o=U0}=r,l=this._renderer;this._setSize(a);const c=this._allocateTarget(),h=this._getSourceTarget(!0);e>0&&(h.texture.mipmapsAutoUpdate=!1);const u=l.autoClear,d=l.autoClearColor,f=l.autoClearDepth,m=l.autoClearStencil,v=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,v===null&&(t.background=l.getClearColor(F0));const g=new Ao(n,i,h);return g.position.copy(o),g.update(l,t),l.autoClear=u,l.autoClearColor=d,l.autoClearDepth=f,l.autoClearStencil=m,t.background=v,e>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,e)),this._applyPMREM(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=lc(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=oc(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(rc,Ru(t))}_fromTexture(t,e){t.mapping===es||t.mapping===Ls?this._setSize(t.image.length===0?rc:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);const n=e||this._allocateTarget();return this._textureToCubemap(t),this._applyPMREM(n),n}_allocateTarget(){const t=this._cubeSize,e=ac(t,!1,!1),n=Math.log2(t)-I0;for(let i=0;i<=n;i++)e.texture.mipmaps.push({width:t>>i,height:t>>i});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){const e=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==e||t&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=ac(e,!0,t)),this._sourceTarget}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(t,e,n){const i=this._boxMesh,r=this._cubeCamera;i.material=n,r.renderTarget=t,r.activeMipmapLevel=e;const a=t.width>>e;t.viewport.set(0,0,a,a),r.update(this._renderer,i),t.viewport.set(0,0,t.width,t.height)}_textureToCubemap(t){let e;t.mapping===es||t.mapping===Ls?(this._cubemapMaterial===null&&(this._cubemapMaterial=lc()),e=this._cubemapMaterial,e.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=oc()),e=this._equirectMaterial),e.uniforms.envMap.value=t,this._renderCube(this._getSourceTarget(),0,e)}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=O0(),this._integrationMaterial=B0());const e=this._cubeSize,n=t.texture.mipmaps.length-1,i=this._ggxMaterial.uniforms;i.envMap.value=this._sourceTarget.texture;const r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/Ch);for(let a=0;a<=n;a++){const o=Br.lodToRoughness(a,n);if(a>n-N0)r.roughness.value=o,this._renderCube(t,a,this._integrationMaterial);else{const l=o>0?Math.log2(e)+.5*Math.log2(6/(Rh*Math.pow(o,4)))+.5:0;i.roughness.value=o,i.lodBias.value=l,this._renderCube(t,a,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=k0());const n=this._blurMaterial,i=n.uniforms,r=this._sourceTarget;i.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,i.envMap.value=r.texture,this._renderCube(t,0,n),i.envMap.value=t.texture,this._renderCube(r,0,n)}}function ac(s,t,e){return new Ko(s,{minFilter:ci,generateMipmaps:t,type:Fn,colorSpace:Lr,depthBuffer:e})}function ks(s,t,e){return new Ti({name:s,uniforms:t,vertexShader:Jt.cube_vert,fragmentShader:e,side:cn,blending:Qi,depthTest:!1,depthWrite:!1})}function O0(){return ks("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Rh}u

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
	`)}function B0(){return ks("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Ch}},`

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
	`)}function k0(){return ks("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${D0}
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
	`)}function oc(){return ks("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function lc(){return ks("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function z0(s){let t=new WeakMap,e=new WeakMap,n=null;function i(d,f=!1){return d==null?null:f?a(d):r(d)}function r(d){if(d&&d.isTexture){const f=d.mapping;if(f===ta||f===ea)if(t.has(d)){const m=t.get(d).texture;return o(m,d.mapping)}else{const m=d.image;if(m&&m.height>0){const v=new Ko(m.height);return v.fromEquirectangularTexture(s,d),t.set(d,v),d.addEventListener("dispose",c),o(v.texture,d.mapping)}else return null}}return d}function a(d){if(d&&d.isTexture&&d.isPMREMTexture!==!0){const f=d.mapping,m=f===ta||f===ea,v=f===es||f===Ls;if(m||v){let g=e.get(d);const p=g!==void 0?g.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==p)return n===null&&(n=new Br(s)),g=m?n.fromEquirectangular(d,g):n.fromCubemap(d,g),g.texture.pmremVersion=d.pmremVersion,e.set(d,g),g.texture;if(g!==void 0)return g.texture;{const M=d.image;return m&&M&&M.height>0||v&&M&&l(M)?(n===null&&(n=new Br(s)),g=m?n.fromEquirectangular(d):n.fromCubemap(d),g.texture.pmremVersion=d.pmremVersion,e.set(d,g),d.addEventListener("dispose",h),g.texture):null}}}return d}function o(d,f){return f===ta?d.mapping=es:f===ea&&(d.mapping=Ls),d}function l(d){let f=0;const m=6;for(let v=0;v<m;v++)d[v]!==void 0&&f++;return f===m}function c(d){const f=d.target;f.removeEventListener("dispose",c);const m=t.get(f);m!==void 0&&(t.delete(f),m.dispose())}function h(d){const f=d.target;f.removeEventListener("dispose",h);const m=e.get(f);m!==void 0&&(e.delete(f),m.dispose())}function u(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:i,dispose:u}}function G0(s){const t={};function e(n){if(t[n]!==void 0)return t[n];const i=s.getExtension(n);return t[n]=i,i}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){const i=e(n);return i===null&&Tr("WebGLRenderer: "+n+" extension not supported."),i}}}function H0(s,t,e,n){const i={},r=new WeakMap,a=new FinalizationRegistry(m=>delete i[m]);function o(m){l(m.target)}function l(m){m.index!==null&&t.remove(m.index);for(const g in m.attributes)t.remove(m.attributes[g]);m.removeEventListener("dispose",o),delete i[m.id],a.unregister(m);const v=r.get(m);v&&(t.remove(v),r.delete(m)),n.releaseStatesOfGeometry(m),m.isInstancedBufferGeometry===!0&&delete m._maxInstanceCount,e.memory.geometries--}function c(m,v){return i[v.id]!==void 0||(v.addEventListener("dispose",o),i[v.id]=new WeakRef(v),a.register(v,v.id,v),e.memory.geometries++),v}function h(m){const v=m.attributes;for(const g in v)t.update(v[g],s.ARRAY_BUFFER)}function u(m){const v=m.index,g=m.attributes.position;let p=0;if(g===void 0)return;const M=v!==null?v.array.length:g.array.length/3-1,w=g.count>=65535?ih:nh,S=new w(Math.ceil(M/3)*6,1),A=S.array;if(v!==null){const _=v.array;p=v.version;for(let E=0,U=0;E<M;E+=3){const C=_[E+0],I=_[E+1],O=_[E+2];A[U++]=C,A[U++]=I,A[U++]=I,A[U++]=O,A[U++]=O,A[U++]=C}}else{p=g.version;for(let _=0,E=0;_<M;_+=3){const U=_+0,C=_+1,I=_+2;A[E++]=U,A[E++]=C,A[E++]=C,A[E++]=I,A[E++]=I,A[E++]=U}}S.version=p;const T=r.get(m);T&&t.remove(T),r.set(m,S)}function d(m){const v=r.get(m);if(v){const g=m.index;g!==null&&v.version<g.version&&u(m)}else u(m);return r.get(m)}function f(){for(const m in i){const v=i[m].deref();v!==void 0&&l(v)}}return{get:c,update:h,getWireframeAttribute:d,dispose:f}}function V0(s,t,e){let n;function i(u){n=u}let r,a;function o(u){r=u.type,a=u.bytesPerElement}function l(u,d){s.drawElements(n,d,r,u*a),e.update(d,n,1)}function c(u,d,f){f!==0&&(s.drawElementsInstanced(n,d,r,u*a,f),e.update(d,n,f))}function h(u,d,f){if(f===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,r,u,0,f);let v=0;for(let g=0;g<f;g++)v+=d[g];e.update(v,n,1)}this.setMode=i,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function W0(s){const t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(e.calls++,a){case s.TRIANGLES:e.triangles+=o*(r/3);break;case s.LINES:e.lines+=o*(r/2);break;case s.LINE_STRIP:e.lines+=o*(r-1);break;case s.LINE_LOOP:e.lines+=o*r;break;case s.POINTS:e.points+=o*r;break;default:ue("WebGLInfo: Unknown draw mode:",a);break}}function i(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:i,update:n}}function X0(s,t,e){const n=new WeakMap,i=new Pe;function r(a,o,l){const c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=h!==void 0?h.length:0;let d=n.get(o);if(d===void 0||d.count!==u){let C=function(){E.dispose(),n.delete(o),o.removeEventListener("dispose",C)};var f=C;d!==void 0&&d.texture.dispose();const m=o.morphAttributes.position!==void 0,v=o.morphAttributes.normal!==void 0,g=o.morphAttributes.color!==void 0,p=o.morphAttributes.position||[],M=o.morphAttributes.normal||[],w=o.morphAttributes.color||[];let S=0;m===!0&&(S=1),v===!0&&(S=2),g===!0&&(S=3);let A=o.attributes.position.count*S,T=1;A>t.maxTextureSize&&(T=Math.ceil(A/t.maxTextureSize),A=t.maxTextureSize);const _=new Float32Array(A*T*4*u),E=new jc(_,A,T,u);E.type=En,E.needsUpdate=!0;const U=S*4;for(let I=0;I<u;I++){const O=p[I],V=M[I],D=w[I],G=A*T*4*I;for(let Y=0;Y<O.count;Y++){const B=Y*U;m===!0&&(i.fromBufferAttribute(O,Y),_[G+B+0]=i.x,_[G+B+1]=i.y,_[G+B+2]=i.z,_[G+B+3]=0),v===!0&&(i.fromBufferAttribute(V,Y),_[G+B+4]=i.x,_[G+B+5]=i.y,_[G+B+6]=i.z,_[G+B+7]=0),g===!0&&(i.fromBufferAttribute(D,Y),_[G+B+8]=i.x,_[G+B+9]=i.y,_[G+B+10]=i.z,_[G+B+11]=D.itemSize===4?i.w:1)}}d={count:u,texture:E,size:new rt(A,T)},n.set(o,d),o.addEventListener("dispose",C)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(s,"morphTexture",a.morphTexture,e);else{let m=0;for(let g=0;g<c.length;g++)m+=c[g];const v=o.morphTargetsRelative?1:1-m;l.getUniforms().setValue(s,"morphTargetBaseInfluence",v),l.getUniforms().setValue(s,"morphTargetInfluences",c)}l.getUniforms().setValue(s,"morphTargetsTexture",d.texture,e),l.getUniforms().setValue(s,"morphTargetsTextureSize",d.size)}return{update:r}}function q0(s,t,e,n,i){let r=new WeakMap;function a(c){const h=i.render.frame,u=c.geometry,d=t.get(c,u);if(r.get(d)!==h&&(t.update(d),r.set(d,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(e.update(c.instanceMatrix,s.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,s.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){const f=c.skeleton;r.get(f)!==h&&(f.update(),r.set(f,h))}return d}function o(){r=new WeakMap}function l(c){const h=c.target;h.removeEventListener("dispose",l),n.releaseStatesOfObject(h),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:a,dispose:o}}const Y0={[Dc]:"LINEAR_TONE_MAPPING",[Nc]:"REINHARD_TONE_MAPPING",[Uc]:"CINEON_TONE_MAPPING",[Lo]:"ACES_FILMIC_TONE_MAPPING",[Oc]:"AGX_TONE_MAPPING",[Bc]:"NEUTRAL_TONE_MAPPING",[Fc]:"CUSTOM_TONE_MAPPING"};function $0(s,t,e,n,i,r){const a=new Nn(t,e,{type:s,depthBuffer:i,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1});let o=null,l=null,c=null;const h=new ke;h.setAttribute("position",new ce([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new ce([0,2,0,0,2,0],2));const u=new Ud({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),d=new wt(h,u),f=new Eh(-1,1,1,-1,0,1);let m=null,v=null,g=!1,p,M=null,w=[],S=!1;this.setSize=function(A,T){a.setSize(A,T),o!==null&&o.setSize(A,T),l!==null&&l.setSize(A,T);for(let _=0;_<w.length;_++){const E=w[_];E.setSize&&E.setSize(A,T)}},this.setEffects=function(A){w=A,S=w.length>0&&w[0].isRenderPass===!0;const T=a.width,_=a.height;w.length>0&&o===null&&(o=new Nn(T,_,{type:Fn,depthBuffer:!1,stencilBuffer:!1}),l=new Nn(T,_,{type:Fn,depthBuffer:!1,stencilBuffer:!1}));const E=i===!0&&w.some(U=>U.needsDepthTexture===!0);E!==(a.depthTexture!==null)&&(E===!0&&c===null&&(c=new is(T,_),r===!0&&(c.format=hi,c.type=ns)),a.dispose(),a.depthTexture=E?c:null,a.resolveDepthBuffer=E,a.storeMultisampledDepthBuffer=E);for(let U=0;U<w.length;U++){const C=w[U];C.setSize&&C.setSize(T,_),E&&C.needsDepthTexture===!0&&C.setDepthTexture&&C.setDepthTexture(c)}},this.begin=function(A,T){if(g||A.toneMapping===Kn&&w.length===0)return!1;if(M=T,T!==null){const _=T.width,E=T.height;(a.width!==_||a.height!==E)&&this.setSize(_,E)}return S===!1&&A.setRenderTarget(a),p=A.toneMapping,A.toneMapping=Kn,!0},this.hasRenderPass=function(){return S},this.end=function(A,T){A.toneMapping=p,g=!0;let _=a,E=o;for(let U=0;U<w.length;U++){const C=w[U];C.enabled!==!1&&(C.render(A,E,_,T),C.needsSwap!==!1&&(_=E,E=E===o?l:o))}if(m!==A.outputColorSpace||v!==A.toneMapping){m=A.outputColorSpace,v=A.toneMapping,u.defines={},le.getTransfer(m)===ve&&(u.defines.SRGB_TRANSFER="");const U=Y0[v];U&&(u.defines[U]=""),u.needsUpdate=!0}u.uniforms.tDiffuse.value=_.texture,A.setRenderTarget(M),A.render(d,f),M=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),h.dispose(),u.dispose()}}const Ph=new je,Lh=new is(1,1),Ih=new ch(1),Dh=new jc,Nh=new Nu,Uh=new lh,cc=[],hc=[],uc=new Float32Array(16),dc=new Float32Array(9),fc=new Float32Array(4);function os(s,t,e){const n=s[0];if(n<=0||n>0)return s;const i=t*e;let r=cc[i];if(r===void 0&&(r=new Float32Array(i),cc[i]=r),t!==0){n.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,s[a].toArray(r,o)}return r}function Ge(s,t){if(s.length!==t.length)return!1;for(let e=0,n=s.length;e<n;e++)if(s[e]!==t[e])return!1;return!0}function He(s,t){for(let e=0,n=t.length;e<n;e++)s[e]=t[e]}function $r(s,t){let e=hc[t];e===void 0&&(e=new Int32Array(t),hc[t]=e);for(let n=0;n!==t;++n)e[n]=s.allocateTextureUnit();return e}function Z0(s,t){const e=this.cache;e[0]!==t&&(s.uniform1f(this.addr,t),e[0]=t)}function K0(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ge(e,t))return;s.uniform2fv(this.addr,t),He(e,t)}}function J0(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(s.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Ge(e,t))return;s.uniform3fv(this.addr,t),He(e,t)}}function Q0(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ge(e,t))return;s.uniform4fv(this.addr,t),He(e,t)}}function j0(s,t){const e=this.cache,n=t.elements;if(n===void 0){if(Ge(e,t))return;s.uniformMatrix2fv(this.addr,!1,t),He(e,t)}else{if(Ge(e,n))return;fc.set(n),s.uniformMatrix2fv(this.addr,!1,fc),He(e,n)}}function tm(s,t){const e=this.cache,n=t.elements;if(n===void 0){if(Ge(e,t))return;s.uniformMatrix3fv(this.addr,!1,t),He(e,t)}else{if(Ge(e,n))return;dc.set(n),s.uniformMatrix3fv(this.addr,!1,dc),He(e,n)}}function em(s,t){const e=this.cache,n=t.elements;if(n===void 0){if(Ge(e,t))return;s.uniformMatrix4fv(this.addr,!1,t),He(e,t)}else{if(Ge(e,n))return;uc.set(n),s.uniformMatrix4fv(this.addr,!1,uc),He(e,n)}}function nm(s,t){const e=this.cache;e[0]!==t&&(s.uniform1i(this.addr,t),e[0]=t)}function im(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ge(e,t))return;s.uniform2iv(this.addr,t),He(e,t)}}function sm(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ge(e,t))return;s.uniform3iv(this.addr,t),He(e,t)}}function rm(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ge(e,t))return;s.uniform4iv(this.addr,t),He(e,t)}}function am(s,t){const e=this.cache;e[0]!==t&&(s.uniform1ui(this.addr,t),e[0]=t)}function om(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ge(e,t))return;s.uniform2uiv(this.addr,t),He(e,t)}}function lm(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ge(e,t))return;s.uniform3uiv(this.addr,t),He(e,t)}}function cm(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ge(e,t))return;s.uniform4uiv(this.addr,t),He(e,t)}}function Zr(s){return s.version===0&&(s.compareFunction=$c,s.needsUpdate=!0),s}function hm(s,t,e){const n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i);let r;this.type===s.SAMPLER_2D_SHADOW?r=Zr(Lh):r=Ph,e.setTexture2D(t||r,i)}function um(s,t,e){const n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),e.setTexture3D(t||Nh,i)}function dm(s,t,e){const n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i);let r;this.type===s.SAMPLER_CUBE_SHADOW?r=Zr(Ih):r=Uh,e.setTextureCube(t||r,i)}function fm(s,t,e){const n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),e.setTexture2DArray(t||Dh,i)}function pm(s){switch(s){case 5126:return Z0;case 35664:return K0;case 35665:return J0;case 35666:return Q0;case 35674:return j0;case 35675:return tm;case 35676:return em;case 5124:case 35670:return nm;case 35667:case 35671:return im;case 35668:case 35672:return sm;case 35669:case 35673:return rm;case 5125:return am;case 36294:return om;case 36295:return lm;case 36296:return cm;case 35678:case 36198:case 36298:case 36306:case 35682:return hm;case 35679:case 36299:case 36307:return um;case 35680:case 36300:case 36308:case 36293:return dm;case 36289:case 36303:case 36311:case 36292:return fm}}function mm(s,t){s.uniform1fv(this.addr,t)}function gm(s,t){const e=os(t,this.size,2);s.uniform2fv(this.addr,e)}function xm(s,t){const e=os(t,this.size,3);s.uniform3fv(this.addr,e)}function _m(s,t){const e=os(t,this.size,4);s.uniform4fv(this.addr,e)}function vm(s,t){const e=os(t,this.size,4);s.uniformMatrix2fv(this.addr,!1,e)}function Mm(s,t){const e=os(t,this.size,9);s.uniformMatrix3fv(this.addr,!1,e)}function Sm(s,t){const e=os(t,this.size,16);s.uniformMatrix4fv(this.addr,!1,e)}function ym(s,t){s.uniform1iv(this.addr,t)}function bm(s,t){s.uniform2iv(this.addr,t)}function wm(s,t){s.uniform3iv(this.addr,t)}function Em(s,t){s.uniform4iv(this.addr,t)}function Tm(s,t){s.uniform1uiv(this.addr,t)}function Am(s,t){s.uniform2uiv(this.addr,t)}function Rm(s,t){s.uniform3uiv(this.addr,t)}function Cm(s,t){s.uniform4uiv(this.addr,t)}function Pm(s,t,e){const n=this.cache,i=t.length,r=$r(e,i);Ge(n,r)||(s.uniform1iv(this.addr,r),He(n,r));let a;this.type===s.SAMPLER_2D_SHADOW?a=Zr(Lh):a=Ph;for(let o=0;o!==i;++o)e.setTexture2D(t[o]||a,r[o])}function Lm(s,t,e){const n=this.cache,i=t.length,r=$r(e,i);Ge(n,r)||(s.uniform1iv(this.addr,r),He(n,r));for(let a=0;a!==i;++a)e.setTexture3D(t[a]||Nh,r[a])}function Im(s,t,e){const n=this.cache,i=t.length,r=$r(e,i);Ge(n,r)||(s.uniform1iv(this.addr,r),He(n,r));let a;this.type===s.SAMPLER_CUBE_SHADOW?a=Zr(Ih):a=Uh;for(let o=0;o!==i;++o)e.setTextureCube(t[o]||a,r[o])}function Dm(s,t,e){const n=this.cache,i=t.length,r=$r(e,i);Ge(n,r)||(s.uniform1iv(this.addr,r),He(n,r));for(let a=0;a!==i;++a)e.setTexture2DArray(t[a]||Dh,r[a])}function Nm(s){switch(s){case 5126:return mm;case 35664:return gm;case 35665:return xm;case 35666:return _m;case 35674:return vm;case 35675:return Mm;case 35676:return Sm;case 5124:case 35670:return ym;case 35667:case 35671:return bm;case 35668:case 35672:return wm;case 35669:case 35673:return Em;case 5125:return Tm;case 36294:return Am;case 36295:return Rm;case 36296:return Cm;case 35678:case 36198:case 36298:case 36306:case 35682:return Pm;case 35679:case 36299:case 36307:return Lm;case 35680:case 36300:case 36308:case 36293:return Im;case 36289:case 36303:case 36311:case 36292:return Dm}}class Um{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=pm(e.type)}}class Fm{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Nm(e.type)}}class Om{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){const i=this.seq;for(let r=0,a=i.length;r!==a;++r){const o=i[r];o.setValue(t,e[o.id],n)}}}const La=/(\w+)(\])?(\[|\.)?/g;function pc(s,t){s.seq.push(t),s.map[t.id]=t}function Bm(s,t,e){const n=s.name,i=n.length;for(La.lastIndex=0;;){const r=La.exec(n),a=La.lastIndex;let o=r[1];const l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===i){pc(e,c===void 0?new Um(o,s,t):new Fm(o,s,t));break}else{let u=e.map[o];u===void 0&&(u=new Om(o),pc(e,u)),e=u}}}class Ar{constructor(t,e){this.seq=[],this.map={};const n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){const o=t.getActiveUniform(e,a),l=t.getUniformLocation(e,o.name);Bm(o,l,this)}const i=[],r=[];for(const a of this.seq)a.type===t.SAMPLER_2D_SHADOW||a.type===t.SAMPLER_CUBE_SHADOW||a.type===t.SAMPLER_2D_ARRAY_SHADOW?i.push(a):r.push(a);i.length>0&&(this.seq=i.concat(r))}setValue(t,e,n,i){const r=this.map[e];r!==void 0&&r.setValue(t,n,i)}setOptional(t,e,n){const i=e[n];i!==void 0&&this.setValue(t,n,i)}static upload(t,e,n,i){for(let r=0,a=e.length;r!==a;++r){const o=e[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,i)}}static seqWithValue(t,e){const n=[];for(let i=0,r=t.length;i!==r;++i){const a=t[i];a.id in e&&n.push(a)}return n}}function mc(s,t,e){const n=s.createShader(t);return s.shaderSource(n,e),s.compileShader(n),n}const km=37297;let zm=0;function Gm(s,t){const e=s.split(`
`),n=[],i=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=i;a<r;a++){const o=a+1;n.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return n.join(`
`)}const gc=new Wt;function Hm(s){le._getMatrix(gc,le.workingColorSpace,s);const t=`mat3( ${gc.elements.map(e=>e.toFixed(4))} )`;switch(le.getTransfer(s)){case Ir:return[t,"LinearTransferOETF"];case ve:return[t,"sRGBTransferOETF"];default:return Ht("WebGLProgram: Unsupported color space: ",s),[t,"LinearTransferOETF"]}}function xc(s,t,e){const n=s.getShaderParameter(t,s.COMPILE_STATUS),r=(s.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";const a=/ERROR: 0:(\d+)/.exec(r);if(a){const o=parseInt(a[1]);return e.toUpperCase()+`

`+r+`

`+Gm(s.getShaderSource(t),o)}else return r}function Vm(s,t){const e=Hm(t);return[`vec4 ${s}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}const Wm={[Dc]:"Linear",[Nc]:"Reinhard",[Uc]:"Cineon",[Lo]:"ACESFilmic",[Oc]:"AgX",[Bc]:"Neutral",[Fc]:"Custom"};function Xm(s,t){const e=Wm[t];return e===void 0?(Ht("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+s+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+s+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}const _r=new L;function qm(){le.getLuminanceCoefficients(_r);const s=_r.x.toFixed(4),t=_r.y.toFixed(4),e=_r.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${s}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Ym(s){return[s.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",s.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Ts).join(`
`)}function $m(s){const t=[];for(const e in s){const n=s[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function Zm(s,t){const e={},n=s.getProgramParameter(t,s.ACTIVE_ATTRIBUTES);for(let i=0;i<n;i++){const r=s.getActiveAttrib(t,i),a=r.name;let o=1;r.type===s.FLOAT_MAT2&&(o=2),r.type===s.FLOAT_MAT3&&(o=3),r.type===s.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:s.getAttribLocation(t,a),locationSize:o}}return e}function Ts(s){return s!==""}function _c(s,t){const e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return s.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function vc(s,t){return s.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const Km=/^[ \t]*#include +<([\w\d./]+)>/gm;function Ro(s){return s.replace(Km,Jm)}function Jm(s,t){const e=Jt[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return Ro(e)}const Qm=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Mc(s){return s.replace(Qm,jm)}function jm(s,t,e,n){let i="";for(let r=parseInt(t);r<parseInt(e);r++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return i}function Sc(s){let t=`precision ${s.precision} float;
	precision ${s.precision} int;
	precision ${s.precision} sampler2D;
	precision ${s.precision} samplerCube;
	precision ${s.precision} sampler3D;
	precision ${s.precision} sampler2DArray;
	precision ${s.precision} sampler2DShadow;
	precision ${s.precision} samplerCubeShadow;
	precision ${s.precision} sampler2DArrayShadow;
	precision ${s.precision} isampler2D;
	precision ${s.precision} isampler3D;
	precision ${s.precision} isamplerCube;
	precision ${s.precision} isampler2DArray;
	precision ${s.precision} usampler2D;
	precision ${s.precision} usampler3D;
	precision ${s.precision} usamplerCube;
	precision ${s.precision} usampler2DArray;
	`;return s.precision==="highp"?t+=`
#define HIGH_PRECISION`:s.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:s.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}const tg={[Sr]:"SHADOWMAP_TYPE_PCF",[ws]:"SHADOWMAP_TYPE_VSM"};function eg(s){return tg[s.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}const ng={[Ls]:"ENVMAP_MODE_REFRACTION"};function ig(s){return s.envMap===!1?"ENVMAP_MODE_REFLECTION":ng[s.envMapMode]||"ENVMAP_MODE_REFLECTION"}const sg={[Wr]:"ENVMAP_BLENDING_MULTIPLY",[du]:"ENVMAP_BLENDING_MIX",[fu]:"ENVMAP_BLENDING_ADD"};function rg(s){return s.envMap===!1?"ENVMAP_BLENDING_NONE":sg[s.combine]||"ENVMAP_BLENDING_NONE"}function ag(s,t,e,n){const i=s.getContext(),r=e.defines;let a=e.vertexShader,o=e.fragmentShader;const l=eg(e),c=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=ig(e),u=rg(e),d=Ym(e),f=$m(r),m=i.createProgram();let v,g,p=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(v=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f].filter(Ts).join(`
`),v.length>0&&(v+=`
`),g=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f].filter(Ts).join(`
`),g.length>0&&(g+=`
`)):(v=[Sc(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Ts).join(`
`),g=[Sc(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Kn?"#define TONE_MAPPING":"",e.toneMapping!==Kn?Jt.tonemapping_pars_fragment:"",e.toneMapping!==Kn?Xm("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Jt.colorspace_pars_fragment,Vm("linearToOutputTexel",e.outputColorSpace),qm(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Ts).join(`
`)),a=Ro(a),a=_c(a,e),a=vc(a,e),o=Ro(o),o=_c(o,e),o=vc(o,e),a=Mc(a),o=Mc(o),e.isRawShaderMaterial!==!0&&(p=`#version 300 es
`,v=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+v,g=["#define varying in",e.glslVersion===Ml?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Ml?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+g);const M=p+v+a,w=p+g+o,S=mc(i,i.VERTEX_SHADER,M),A=mc(i,i.FRAGMENT_SHADER,w);i.attachShader(m,S),i.attachShader(m,A),e.index0AttributeName!==void 0?i.bindAttribLocation(m,0,e.index0AttributeName):e.hasPositionAttribute===!0&&i.bindAttribLocation(m,0,"position"),i.linkProgram(m);function T(C){if(s.debug.checkShaderErrors){const I=i.getProgramInfoLog(m)||"",O=i.getShaderInfoLog(S)||"",V=i.getShaderInfoLog(A)||"",D=I.trim(),G=O.trim(),Y=V.trim();let B=!0,nt=!0;if(i.getProgramParameter(m,i.LINK_STATUS)===!1)if(B=!1,typeof s.debug.onShaderError=="function")s.debug.onShaderError(i,m,S,A);else{const X=xc(i,S,"vertex"),j=xc(i,A,"fragment");ue("WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(m,i.VALIDATE_STATUS)+`

Material Name: `+C.name+`
Material Type: `+C.type+`

Program Info Log: `+D+`
`+X+`
`+j)}else D!==""?Ht("WebGLProgram: Program Info Log:",D):(G===""||Y==="")&&(nt=!1);nt&&(C.diagnostics={runnable:B,programLog:D,vertexShader:{log:G,prefix:v},fragmentShader:{log:Y,prefix:g}})}i.deleteShader(S),i.deleteShader(A),_=new Ar(i,m),E=Zm(i,m)}let _;this.getUniforms=function(){return _===void 0&&T(this),_};let E;this.getAttributes=function(){return E===void 0&&T(this),E};let U=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return U===!1&&(U=i.getProgramParameter(m,km)),U},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(m),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=zm++,this.cacheKey=t,this.usedTimes=1,this.program=m,this.vertexShader=S,this.fragmentShader=A,this}let og=0;class lg{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){const i=this._getShaderCacheForMaterial(t);return i.has(e)===!1&&(i.add(e),e.usedTimes++),i.has(n)===!1&&(i.add(n),n.usedTimes++),this}remove(t){const e=this.materialCache.get(t);for(const n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const e=this.materialCache;let n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){const e=this.shaderCache;let n=e.get(t);return n===void 0&&(n=new cg(t),e.set(t,n)),n}}class cg{constructor(t){this.id=og++,this.code=t,this.usedTimes=0}}function hg(s){return s===wi||s===Rr||s===Cr}function ug(s,t,e,n,i,r){const a=new th,o=new lg,l=new Set,c=[],h=new Map,u=n.logarithmicDepthBuffer,d={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function f(_){return l.add(_),_===0?"uv":`uv${_}`}function m(_,E,U,C,I,O){const V=C.fog,D=I.geometry,G=_.isMeshStandardMaterial||_.isMeshLambertMaterial||_.isMeshPhongMaterial?C.environment:null,Y=_.isMeshStandardMaterial||_.isMeshLambertMaterial&&!_.envMap||_.isMeshPhongMaterial&&!_.envMap,B=t.get(_.envMap||G,Y),nt=d[_.type];let X=n.precision;_.precision!==null&&(X=n.getMaxPrecision(_.precision),X!==_.precision&&Ht("WebGLProgram.getParameters:",_.precision,"not supported, using",X,"instead."));const j=D.morphAttributes.position||D.morphAttributes.normal||D.morphAttributes.color,et=j!==void 0?j.length:0;let At=0;D.morphAttributes.position!==void 0&&(At=1),D.morphAttributes.normal!==void 0&&(At=2),D.morphAttributes.color!==void 0&&(At=3);let kt,$,Mt,Rt;if(nt){const yt=Ln[nt];kt=yt.vertexShader,$=yt.fragmentShader}else{kt=_.vertexShader,$=_.fragmentShader;const yt=o.getVertexShaderStage(_),_e=o.getFragmentShaderStage(_);o.update(_,yt,_e),Mt=yt.id,Rt=_e.id}const Ft=s.getRenderTarget(),St=s.state.buffers.depth.getReversed(),Ot=I.isInstancedMesh===!0,Ee=I.isBatchedMesh===!0,zt=!!_.map,Qt=!!_.matcap,ee=!!B,tt=ee&&B.isPMREMTexture===!0,ut=!!_.aoMap,lt=!!_.lightMap,Tt=!!_.bumpMap&&_.wireframe===!1,vt=!!_.normalMap,qt=!!_.displacementMap,Dt=!!_.emissiveMap,ne=!!_.metalnessMap,ie=!!_.roughnessMap,de=_.anisotropy>0,F=_.clearcoat>0,Ue=_.diffuseRoughness>0,jt=_.dispersion>0,Se=_.retroreflectivity>0,gt=_.iridescence>0,Ie=_.sheen>0,Bt=_.transmission>0,Vt=de&&!!_.anisotropyMap,R=F&&!!_.clearcoatMap,y=F&&!!_.clearcoatNormalMap,z=F&&!!_.clearcoatRoughnessMap,it=Ue&&!!_.diffuseRoughnessMap,Q=gt&&!!_.iridescenceMap,ct=gt&&!!_.iridescenceThicknessMap,xt=Ie&&!!_.sheenColorMap,Z=Ie&&!!_.sheenRoughnessMap,K=!!_.specularMap,dt=!!_.specularColorMap,P=!!_.specularIntensityMap,J=Bt&&!!_.transmissionMap,q=Bt&&!!_.thicknessMap,ft=!!_.gradientMap,ot=!!_.alphaMap,ht=_.alphaTest>0,Nt=!!_.alphaHash,Kt=!!_.extensions;let st=Kn;_.toneMapped&&(Ft===null||Ft.isXRRenderTarget===!0)&&(st=s.toneMapping);const Ut=tt?B.isCompressedCubeTexture?B.image[0].mipmaps:B.mipmaps:null,$t={shaderID:nt,shaderType:_.type,shaderName:_.name,vertexShader:kt,fragmentShader:$,defines:_.defines,customVertexShaderID:Mt,customFragmentShaderID:Rt,isRawShaderMaterial:_.isRawShaderMaterial===!0,glslVersion:_.glslVersion,precision:X,batching:Ee,batchingColor:Ee&&I._colorsTexture!==null,instancing:Ot,instancingColor:Ot&&I.instanceColor!==null,instancingMorph:Ot&&I.morphTexture!==null,outputColorSpace:Ft===null?s.outputColorSpace:Ft.isXRRenderTarget===!0?Ft.texture.colorSpace:le.workingColorSpace,alphaToCoverage:!!_.alphaToCoverage,map:zt,matcap:Qt,envMap:ee,envMapMode:ee&&B.mapping,envMapPMREM:tt,envMapMaxLod:tt?Ut.length-1:null,envMapSize:tt?Ut[0].width:null,aoMap:ut,lightMap:lt,bumpMap:Tt,normalMap:vt,displacementMap:qt,emissiveMap:Dt,normalMapObjectSpace:vt&&_.normalMapType===gu,normalMapTangentSpace:vt&&_.normalMapType===Pr,packedNormalMap:vt&&_.normalMapType===Pr&&hg(_.normalMap.format),metalnessMap:ne,roughnessMap:ie,anisotropy:de,anisotropyMap:Vt,clearcoat:F,clearcoatMap:R,clearcoatNormalMap:y,clearcoatRoughnessMap:z,diffuseRoughness:Ue,diffuseRoughnessMap:it,dispersion:jt,retroreflection:Se,iridescence:gt,iridescenceMap:Q,iridescenceThicknessMap:ct,sheen:Ie,sheenColorMap:xt,sheenRoughnessMap:Z,specularMap:K,specularColorMap:dt,specularIntensityMap:P,transmission:Bt,transmissionMap:J,thicknessMap:q,gradientMap:ft,opaque:_.transparent===!1&&_.blending===ji&&_.alphaToCoverage===!1,alphaMap:ot,alphaTest:ht,alphaHash:Nt,combine:_.combine,mapUv:zt&&f(_.map.channel),aoMapUv:ut&&f(_.aoMap.channel),lightMapUv:lt&&f(_.lightMap.channel),bumpMapUv:Tt&&f(_.bumpMap.channel),normalMapUv:vt&&f(_.normalMap.channel),displacementMapUv:qt&&f(_.displacementMap.channel),emissiveMapUv:Dt&&f(_.emissiveMap.channel),metalnessMapUv:ne&&f(_.metalnessMap.channel),roughnessMapUv:ie&&f(_.roughnessMap.channel),anisotropyMapUv:Vt&&f(_.anisotropyMap.channel),clearcoatMapUv:R&&f(_.clearcoatMap.channel),clearcoatNormalMapUv:y&&f(_.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:z&&f(_.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:it&&f(_.diffuseRoughnessMap.channel),iridescenceMapUv:Q&&f(_.iridescenceMap.channel),iridescenceThicknessMapUv:ct&&f(_.iridescenceThicknessMap.channel),sheenColorMapUv:xt&&f(_.sheenColorMap.channel),sheenRoughnessMapUv:Z&&f(_.sheenRoughnessMap.channel),specularMapUv:K&&f(_.specularMap.channel),specularColorMapUv:dt&&f(_.specularColorMap.channel),specularIntensityMapUv:P&&f(_.specularIntensityMap.channel),transmissionMapUv:J&&f(_.transmissionMap.channel),thicknessMapUv:q&&f(_.thicknessMap.channel),alphaMapUv:ot&&f(_.alphaMap.channel),vertexTangents:!!D.attributes.tangent&&(vt||de),vertexNormals:!!D.attributes.normal,vertexColors:_.vertexColors,vertexAlphas:_.vertexColors===!0&&!!D.attributes.color&&D.attributes.color.itemSize===4,pointsUvs:I.isPoints===!0&&!!D.attributes.uv&&(zt||ot),fog:!!V,useFog:_.fog===!0,fogExp2:!!V&&V.isFogExp2,flatShading:_.wireframe===!1&&(_.flatShading===!0||D.attributes.normal===void 0&&vt===!1&&(_.isMeshLambertMaterial||_.isMeshPhongMaterial||_.isMeshStandardMaterial||_.isMeshPhysicalMaterial)),sizeAttenuation:_.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:St,skinning:I.isSkinnedMesh===!0,hasPositionAttribute:D.attributes.position!==void 0,morphTargets:D.morphAttributes.position!==void 0,morphNormals:D.morphAttributes.normal!==void 0,morphColors:D.morphAttributes.color!==void 0,morphTargetsCount:et,morphTextureStride:At,numSunLights:E.sun.length,numDirLights:E.directional.length,numPointLights:E.point.length,numSpotLights:E.spot.length,numSpotLightMaps:E.spotLightMap.length,numRectAreaLights:E.rectArea.length,numHemiLights:E.hemi.length,numSunLightShadows:E.sunShadowMap.length,numDirLightShadows:E.directionalShadowMap.length,numPointLightShadows:E.pointShadowMap.length,numSpotLightShadows:E.spotShadowMap.length,numSpotLightShadowsWithMaps:E.numSpotLightShadowsWithMaps,numLightProbes:E.numLightProbes,numLightProbeGrids:O.filter(yt=>yt.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:_.dithering,shadowMapEnabled:s.shadowMap.enabled&&U.length>0,shadowMapType:s.shadowMap.type,toneMapping:st,decodeVideoTexture:zt&&_.map.isVideoTexture===!0&&le.getTransfer(_.map.colorSpace)===ve,decodeVideoTextureEmissive:Dt&&_.emissiveMap.isVideoTexture===!0&&le.getTransfer(_.emissiveMap.colorSpace)===ve,premultipliedAlpha:_.premultipliedAlpha,doubleSided:_.side===on,flipSided:_.side===cn,useDepthPacking:_.depthPacking>=0,depthPacking:_.depthPacking||0,index0AttributeName:_.index0AttributeName,extensionClipCullDistance:Kt&&_.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Kt&&_.extensions.multiDraw===!0||Ee)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:_.customProgramCacheKey()};return $t.vertexUv1s=l.has(1),$t.vertexUv2s=l.has(2),$t.vertexUv3s=l.has(3),l.clear(),$t}function v(_){const E=[];if(_.shaderID?E.push(_.shaderID):(E.push(_.customVertexShaderID),E.push(_.customFragmentShaderID)),_.defines!==void 0)for(const U in _.defines)E.push(U),E.push(_.defines[U]);return _.isRawShaderMaterial===!1&&(g(E,_),p(E,_),E.push(s.outputColorSpace)),E.push(_.customProgramCacheKey),E.join()}function g(_,E){_.push(E.precision),_.push(E.outputColorSpace),_.push(E.envMapMode),_.push(E.envMapPMREM),_.push(E.envMapMaxLod),_.push(E.envMapSize),_.push(E.mapUv),_.push(E.alphaMapUv),_.push(E.lightMapUv),_.push(E.aoMapUv),_.push(E.bumpMapUv),_.push(E.normalMapUv),_.push(E.displacementMapUv),_.push(E.emissiveMapUv),_.push(E.metalnessMapUv),_.push(E.roughnessMapUv),_.push(E.anisotropyMapUv),_.push(E.clearcoatMapUv),_.push(E.clearcoatNormalMapUv),_.push(E.clearcoatRoughnessMapUv),_.push(E.diffuseRoughnessMapUv),_.push(E.iridescenceMapUv),_.push(E.iridescenceThicknessMapUv),_.push(E.sheenColorMapUv),_.push(E.sheenRoughnessMapUv),_.push(E.specularMapUv),_.push(E.specularColorMapUv),_.push(E.specularIntensityMapUv),_.push(E.transmissionMapUv),_.push(E.thicknessMapUv),_.push(E.combine),_.push(E.fogExp2),_.push(E.sizeAttenuation),_.push(E.morphTargetsCount),_.push(E.numSunLights),_.push(E.numDirLights),_.push(E.numPointLights),_.push(E.numSpotLights),_.push(E.numSpotLightMaps),_.push(E.numHemiLights),_.push(E.numRectAreaLights),_.push(E.numSunLightShadows),_.push(E.numDirLightShadows),_.push(E.numPointLightShadows),_.push(E.numSpotLightShadows),_.push(E.numSpotLightShadowsWithMaps),_.push(E.numLightProbes),_.push(E.numLightProbeGrids),_.push(E.shadowMapType),_.push(E.toneMapping),_.push(E.numClippingPlanes),_.push(E.numClipIntersection),_.push(E.depthPacking)}function p(_,E){a.disableAll(),E.instancing&&a.enable(0),E.instancingColor&&a.enable(1),E.instancingMorph&&a.enable(2),E.matcap&&a.enable(3),E.envMap&&a.enable(4),E.normalMapObjectSpace&&a.enable(5),E.normalMapTangentSpace&&a.enable(6),E.clearcoat&&a.enable(7),E.iridescence&&a.enable(8),E.alphaTest&&a.enable(9),E.vertexColors&&a.enable(10),E.vertexAlphas&&a.enable(11),E.vertexUv1s&&a.enable(12),E.vertexUv2s&&a.enable(13),E.vertexUv3s&&a.enable(14),E.vertexTangents&&a.enable(15),E.anisotropy&&a.enable(16),E.alphaHash&&a.enable(17),E.batching&&a.enable(18),E.dispersion&&a.enable(19),E.retroreflection&&a.enable(24),E.diffuseRoughness&&a.enable(25),E.batchingColor&&a.enable(20),E.gradientMap&&a.enable(21),E.packedNormalMap&&a.enable(22),E.vertexNormals&&a.enable(23),_.push(a.mask),a.disableAll(),E.fog&&a.enable(0),E.useFog&&a.enable(1),E.flatShading&&a.enable(2),E.logarithmicDepthBuffer&&a.enable(3),E.reversedDepthBuffer&&a.enable(4),E.skinning&&a.enable(5),E.morphTargets&&a.enable(6),E.morphNormals&&a.enable(7),E.morphColors&&a.enable(8),E.premultipliedAlpha&&a.enable(9),E.shadowMapEnabled&&a.enable(10),E.doubleSided&&a.enable(11),E.flipSided&&a.enable(12),E.useDepthPacking&&a.enable(13),E.dithering&&a.enable(14),E.transmission&&a.enable(15),E.sheen&&a.enable(16),E.opaque&&a.enable(17),E.pointsUvs&&a.enable(18),E.decodeVideoTexture&&a.enable(19),E.decodeVideoTextureEmissive&&a.enable(20),E.alphaToCoverage&&a.enable(21),E.numLightProbeGrids>0&&a.enable(22),E.hasPositionAttribute&&a.enable(23),_.push(a.mask)}function M(_){const E=d[_.type];let U;if(E){const C=Ln[E];U=Id.clone(C.uniforms)}else U=_.uniforms;return U}function w(_,E){let U=h.get(E);return U!==void 0?++U.usedTimes:(U=new ag(s,E,_,i),c.push(U),h.set(E,U)),U}function S(_){if(--_.usedTimes===0){const E=c.indexOf(_);c[E]=c[c.length-1],c.pop(),h.delete(_.cacheKey),_.destroy()}}function A(_){o.remove(_)}function T(){o.dispose()}return{getParameters:m,getProgramCacheKey:v,getUniforms:M,acquireProgram:w,releaseProgram:S,releaseShaderCache:A,programs:c,dispose:T}}function dg(){let s=new WeakMap;function t(a){return s.has(a)}function e(a){let o=s.get(a);return o===void 0&&(o={},s.set(a,o)),o}function n(a){s.delete(a)}function i(a,o,l){s.get(a)[o]=l}function r(){s=new WeakMap}return{has:t,get:e,remove:n,update:i,dispose:r}}function fg(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.material.id!==t.material.id?s.material.id-t.material.id:s.materialVariant!==t.materialVariant?s.materialVariant-t.materialVariant:s.z!==t.z?s.z-t.z:s.id-t.id}function yc(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.z!==t.z?t.z-s.z:s.id-t.id}function bc(){const s=[];let t=0;const e=[],n=[],i=[];function r(){t=0,e.length=0,n.length=0,i.length=0}function a(d){let f=0;return d.isInstancedMesh&&(f+=2),d.isSkinnedMesh&&(f+=1),f}function o(d,f,m,v,g,p){let M=s[t];return M===void 0?(M={id:d.id,object:d,geometry:f,material:m,materialVariant:a(d),groupOrder:v,renderOrder:d.renderOrder,z:g,group:p},s[t]=M):(M.id=d.id,M.object=d,M.geometry=f,M.material=m,M.materialVariant=a(d),M.groupOrder=v,M.renderOrder=d.renderOrder,M.z=g,M.group=p),t++,M}function l(d,f,m,v,g,p,M){M.reversedDepth===!0&&(g=-g);const w=o(d,f,m,v,g,p);m.transmission>0?n.push(w):m.transparent===!0?i.push(w):e.push(w)}function c(d,f,m,v,g,p){const M=o(d,f,m,v,g,p);m.transmission>0?n.unshift(M):m.transparent===!0?i.unshift(M):e.unshift(M)}function h(d,f){e.length>1&&e.sort(d||fg),n.length>1&&n.sort(f||yc),i.length>1&&i.sort(f||yc)}function u(){for(let d=t,f=s.length;d<f;d++){const m=s[d];if(m.id===null)break;m.id=null,m.object=null,m.geometry=null,m.material=null,m.group=null}}return{opaque:e,transmissive:n,transparent:i,init:r,push:l,unshift:c,finish:u,sort:h}}function pg(){let s=new WeakMap;function t(n,i){const r=s.get(n);let a;return r===void 0?(a=new bc,s.set(n,[a])):i>=r.length?(a=new bc,r.push(a)):a=r[i],a}function e(){s=new WeakMap}return{get:t,dispose:e}}function mg(){const s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new L,color:new Gt};break;case"SpotLight":e={position:new L,direction:new L,color:new Gt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new L,color:new Gt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new L,skyColor:new Gt,groundColor:new Gt};break;case"RectAreaLight":e={color:new Gt,position:new L,halfWidth:new L,halfHeight:new L};break}return s[t.id]=e,e}}}function gg(){const s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new rt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new rt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new rt,shadowCameraNear:1,shadowCameraFar:1e3};break}return s[t.id]=e,e}}}let xg=0;function _g(s,t){return(t.castShadow?2:0)-(s.castShadow?2:0)+(t.map?1:0)-(s.map?1:0)}function vg(s){const t=new mg,e=gg(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new L);const i=new L,r=new xe,a=new xe;function o(c){let h=0,u=0,d=0;for(let O=0;O<9;O++)n.probe[O].set(0,0,0);let f=0,m=0,v=0,g=0,p=0,M=0,w=0,S=0,A=0,T=0,_=0,E=0,U=0,C=0;c.sort(_g);for(let O=0,V=c.length;O<V;O++){const D=c[O],G=D.color,Y=D.intensity,B=D.distance;let nt=null;if(D.shadow&&D.shadow.map&&(D.shadow.map.texture.format===wi?nt=D.shadow.map.texture:nt=D.shadow.map.depthTexture||D.shadow.map.texture),D.isAmbientLight)h+=G.r*Y,u+=G.g*Y,d+=G.b*Y;else if(D.isLightProbe){for(let X=0;X<9;X++)n.probe[X].addScaledVector(D.sh.coefficients[X],Y);C++}else if(D.isSunLight){const X=t.get(D);if(X.color.copy(D.color).multiplyScalar(D.intensity),D.castShadow){const j=D.shadow,et=e.get(D);et.shadowIntensity=j.intensity,et.shadowBias=j.bias,et.shadowNormalBias=j.normalBias,et.shadowRadius=j.radius,et.shadowMapSize.copy(j.mapSize).multiply(j.getFrameExtents()),n.sunShadow[m]=et,n.sunShadowMap[m]=nt;const At=j.getViewportCount();for(let kt=0;kt<At;kt++)n.sunShadowMatrix[v+kt]=j.getMatrix(kt),n.sunShadowCascade[v+kt]=j._cascadeData[kt];v+=At,m++}n.sun[f]=X,f++}else if(D.isDirectionalLight){const X=t.get(D);if(X.color.copy(D.color).multiplyScalar(D.intensity),D.castShadow){const j=D.shadow,et=e.get(D);et.shadowIntensity=j.intensity,et.shadowBias=j.bias,et.shadowNormalBias=j.normalBias,et.shadowRadius=j.radius,et.shadowMapSize=j.mapSize,n.directionalShadow[g]=et,n.directionalShadowMap[g]=nt,n.directionalShadowMatrix[g]=D.shadow.matrix,A++}n.directional[g]=X,g++}else if(D.isSpotLight){const X=t.get(D);X.position.setFromMatrixPosition(D.matrixWorld),X.color.copy(G).multiplyScalar(Y),X.distance=B,X.coneCos=Math.cos(D.angle),X.penumbraCos=Math.cos(D.angle*(1-D.penumbra)),X.decay=D.decay,n.spot[M]=X;const j=D.shadow;if(D.map&&(n.spotLightMap[E]=D.map,E++,j.updateMatrices(D),D.castShadow&&U++),n.spotLightMatrix[M]=j.matrix,D.castShadow){const et=e.get(D);et.shadowIntensity=j.intensity,et.shadowBias=j.bias,et.shadowNormalBias=j.normalBias,et.shadowRadius=j.radius,et.shadowMapSize=j.mapSize,n.spotShadow[M]=et,n.spotShadowMap[M]=nt,_++}M++}else if(D.isRectAreaLight){const X=t.get(D);X.color.copy(G).multiplyScalar(Y),X.halfWidth.set(D.width*.5,0,0),X.halfHeight.set(0,D.height*.5,0),n.rectArea[w]=X,w++}else if(D.isPointLight){const X=t.get(D);if(X.color.copy(D.color).multiplyScalar(D.intensity),X.distance=D.distance,X.decay=D.decay,D.castShadow){const j=D.shadow,et=e.get(D);et.shadowIntensity=j.intensity,et.shadowBias=j.bias,et.shadowNormalBias=j.normalBias,et.shadowRadius=j.radius,et.shadowMapSize=j.mapSize,et.shadowCameraNear=j.camera.near,et.shadowCameraFar=j.camera.far,n.pointShadow[p]=et,n.pointShadowMap[p]=nt,n.pointShadowMatrix[p]=D.shadow.matrix,T++}n.point[p]=X,p++}else if(D.isHemisphereLight){const X=t.get(D);X.skyColor.copy(D.color).multiplyScalar(Y),X.groundColor.copy(D.groundColor).multiplyScalar(Y),n.hemi[S]=X,S++}}w>0&&(s.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=bt.LTC_FLOAT_1,n.rectAreaLTC2=bt.LTC_FLOAT_2):(n.rectAreaLTC1=bt.LTC_HALF_1,n.rectAreaLTC2=bt.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=d;const I=n.hash;(I.sunLength!==f||I.directionalLength!==g||I.pointLength!==p||I.spotLength!==M||I.rectAreaLength!==w||I.hemiLength!==S||I.numSunShadows!==m||I.numDirectionalShadows!==A||I.numPointShadows!==T||I.numSpotShadows!==_||I.numSpotMaps!==E||I.numLightProbes!==C)&&(n.sun.length=f,n.directional.length=g,n.spot.length=M,n.rectArea.length=w,n.point.length=p,n.hemi.length=S,n.sunShadow.length=m,n.sunShadowMap.length=m,n.sunShadowMatrix.length=v,n.sunShadowCascade.length=v,n.directionalShadow.length=A,n.directionalShadowMap.length=A,n.directionalShadowMatrix.length=A,n.pointShadow.length=T,n.pointShadowMap.length=T,n.pointShadowMatrix.length=T,n.spotShadow.length=_,n.spotShadowMap.length=_,n.spotLightMatrix.length=_+E-U,n.spotLightMap.length=E,n.numSpotLightShadowsWithMaps=U,n.numLightProbes=C,I.sunLength=f,I.directionalLength=g,I.pointLength=p,I.spotLength=M,I.rectAreaLength=w,I.hemiLength=S,I.numSunShadows=m,I.numDirectionalShadows=A,I.numPointShadows=T,I.numSpotShadows=_,I.numSpotMaps=E,I.numLightProbes=C,n.version=xg++)}function l(c,h){let u=0,d=0,f=0,m=0,v=0,g=0;const p=h.matrixWorldInverse;for(let M=0,w=c.length;M<w;M++){const S=c[M];if(S.isSunLight){const A=n.sun[u];A.direction.setFromMatrixPosition(S.matrixWorld),A.direction.transformDirection(p),u++}else if(S.isDirectionalLight){const A=n.directional[d];A.direction.setFromMatrixPosition(S.matrixWorld),i.setFromMatrixPosition(S.target.matrixWorld),A.direction.sub(i),A.direction.transformDirection(p),d++}else if(S.isSpotLight){const A=n.spot[m];A.position.setFromMatrixPosition(S.matrixWorld),A.position.applyMatrix4(p),A.direction.setFromMatrixPosition(S.matrixWorld),i.setFromMatrixPosition(S.target.matrixWorld),A.direction.sub(i),A.direction.transformDirection(p),m++}else if(S.isRectAreaLight){const A=n.rectArea[v];A.position.setFromMatrixPosition(S.matrixWorld),A.position.applyMatrix4(p),a.identity(),r.copy(S.matrixWorld),r.premultiply(p),a.extractRotation(r),A.halfWidth.set(S.width*.5,0,0),A.halfHeight.set(0,S.height*.5,0),A.halfWidth.applyMatrix4(a),A.halfHeight.applyMatrix4(a),v++}else if(S.isPointLight){const A=n.point[f];A.position.setFromMatrixPosition(S.matrixWorld),A.position.applyMatrix4(p),f++}else if(S.isHemisphereLight){const A=n.hemi[g];A.direction.setFromMatrixPosition(S.matrixWorld),A.direction.transformDirection(p),g++}}}return{setup:o,setupView:l,state:n}}function wc(s){const t=new vg(s),e=[],n=[],i=[];function r(u){h.camera=u,e.length=0,n.length=0,i.length=0}function a(u){u.isLightProbeGrid?i.push(u):e.push(u)}function o(u){n.push(u)}function l(){t.setup(e),i.sort((u,d)=>u.priority-d.priority||u.id-d.id)}function c(u){t.setupView(e,u)}const h={lightsArray:e,shadowsArray:n,lightProbeGridArray:i,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function Mg(s){let t=new WeakMap;function e(i,r=0){const a=t.get(i);let o;return a===void 0?(o=new wc(s),t.set(i,[o])):r>=a.length?(o=new wc(s),a.push(o)):o=a[r],o}function n(){t=new WeakMap}return{get:e,dispose:n}}const Sg=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,yg=`uniform sampler2D shadow_pass;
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
}`,bg=[new L(1,0,0),new L(-1,0,0),new L(0,1,0),new L(0,-1,0),new L(0,0,1),new L(0,0,-1)],wg=[new L(0,-1,0),new L(0,-1,0),new L(0,0,1),new L(0,0,-1),new L(0,-1,0),new L(0,-1,0)],Ec=new xe,_s=new L,Ia=new L;function Eg(s,t,e){let n=new Us;const i=new rt,r=new rt,a=new Pe,o=new Fd,l=new Od,c={},h=e.maxTextureSize,u={[bi]:cn,[cn]:bi,[on]:on},d=new Ti({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new rt},radius:{value:4}},vertexShader:Sg,fragmentShader:yg}),f=d.clone();f.defines.HORIZONTAL_PASS=1;const m=new ke;m.setAttribute("position",new xn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const v=new wt(m,d),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Sr;let p=this.type;this.render=function(T,_,E){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||T.length===0)return;this.type===Yh&&(Ht("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Sr);const U=s.getRenderTarget(),C=s.getActiveCubeFace(),I=s.getActiveMipmapLevel(),O=s.state;O.setBlending(Qi),O.buffers.depth.getReversed()===!0?O.buffers.color.setClear(0,0,0,0):O.buffers.color.setClear(1,1,1,1),O.buffers.depth.setTest(!0),O.setScissorTest(!1);const V=p!==this.type;V&&_.traverse(function(D){D.material&&(Array.isArray(D.material)?D.material.forEach(G=>G.needsUpdate=!0):D.material.needsUpdate=!0)});for(let D=0,G=T.length;D<G;D++){const Y=T[D],B=Y.shadow;if(B===void 0){Ht("WebGLShadowMap:",Y,"has no shadow.");continue}if(B.autoUpdate===!1&&B.needsUpdate===!1)continue;i.copy(B.mapSize);const nt=B.getFrameExtents();i.multiply(nt),r.copy(B.mapSize),(i.x>h||i.y>h)&&(i.x>h&&(r.x=Math.floor(h/nt.x),i.x=r.x*nt.x,B.mapSize.x=r.x),i.y>h&&(r.y=Math.floor(h/nt.y),i.y=r.y*nt.y,B.mapSize.y=r.y));const X=s.state.buffers.depth.getReversed();if(B.camera._reversedDepth=X,B.map===null||V===!0){if(B.map!==null&&(B.map.depthTexture!==null&&(B.map.depthTexture.dispose(),B.map.depthTexture=null),B.map.dispose()),this.type===ws){if(Y.isPointLight){Ht("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}B.map=new Nn(i.x,i.y,{format:wi,type:Fn,minFilter:ln,magFilter:ln,generateMipmaps:!1}),B.map.texture.name=Y.name+".shadowMap",B.map.depthTexture=new is(i.x,i.y,En),B.map.depthTexture.name=Y.name+".shadowMapDepth",B.map.depthTexture.format=di,B.map.depthTexture.compareFunction=null,B.map.depthTexture.minFilter=$e,B.map.depthTexture.magFilter=$e}else Y.isPointLight?(B.map=new Ko(i.x),B.map.depthTexture=new ch(i.x,Un)):(B.map=new Nn(i.x,i.y),B.map.depthTexture=new is(i.x,i.y,Un)),B.map.depthTexture.name=Y.name+".shadowMap",B.map.depthTexture.format=di,this.type===Sr?(B.map.depthTexture.compareFunction=X?Yc:qc,B.map.depthTexture.minFilter=ln,B.map.depthTexture.magFilter=ln):(B.map.depthTexture.compareFunction=null,B.map.depthTexture.minFilter=$e,B.map.depthTexture.magFilter=$e);B.camera.updateProjectionMatrix()}B.map.isWebGLCubeRenderTarget!==!0&&(B.map.width!==i.x||B.map.height!==i.y)&&B.map.setSize(i.x,i.y);const j=B.map.isWebGLCubeRenderTarget?6:B.getViewportCount();Y.isPointLight!==!0&&B.updateMatrices(Y,E);const et=(B.camera.layers.mask&4294967294)!==0?B.camera.layers:E.layers;for(let At=0;At<j;At++){const kt=B.getCamera(At);if(Y.isPointLight){const $=B.camera,Mt=B.matrix,Rt=Y.distance||$.far;Rt!==$.far&&($.far=Rt,$.updateProjectionMatrix()),_s.setFromMatrixPosition(Y.matrixWorld),$.position.copy(_s),Ia.copy($.position),Ia.add(bg[At]),$.up.copy(wg[At]),$.lookAt(Ia),$.updateMatrixWorld(),Mt.makeTranslation(-_s.x,-_s.y,-_s.z),Ec.multiplyMatrices($.projectionMatrix,$.matrixWorldInverse),B._frustum.setFromProjectionMatrix(Ec,$.coordinateSystem,$.reversedDepth)}if(B.map.isWebGLCubeRenderTarget)s.setRenderTarget(B.map,At),s.clear();else{At===0&&(s.setRenderTarget(B.map),s.clear());const $=B.getViewport(At);a.set(r.x*$.x,r.y*$.y,r.x*$.z,r.y*$.w),O.viewport(a)}n=B.getFrustum(At),S(_,E,kt,Y,et,this.type)}B.isPointLightShadow!==!0&&this.type===ws&&M(B,E),B.needsUpdate=!1}p=this.type,g.needsUpdate=!1,s.setRenderTarget(U,C,I)};function M(T,_){const E=t.update(v);d.defines.VSM_SAMPLES!==T.blurSamples&&(d.defines.VSM_SAMPLES=T.blurSamples,f.defines.VSM_SAMPLES=T.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),T.mapPass===null?T.mapPass=new Nn(i.x,i.y,{format:wi,type:Fn}):(T.mapPass.width!==T.map.width||T.mapPass.height!==T.map.height)&&T.mapPass.setSize(T.map.width,T.map.height),d.uniforms.shadow_pass.value=T.map.depthTexture,d.uniforms.resolution.value.set(T.map.width,T.map.height),d.uniforms.radius.value=T.radius,s.setRenderTarget(T.mapPass),s.clear(),s.renderBufferDirect(_,null,E,d,v,null),f.uniforms.shadow_pass.value=T.mapPass.texture,f.uniforms.resolution.value.set(T.map.width,T.map.height),f.uniforms.radius.value=T.radius,s.setRenderTarget(T.map),s.clear(),s.renderBufferDirect(_,null,E,f,v,null)}function w(T,_,E,U){let C=null;const I=E.isPointLight===!0?T.customDistanceMaterial:T.customDepthMaterial;if(I!==void 0)C=I;else if(C=E.isPointLight===!0?l:o,s.localClippingEnabled&&_.clipShadows===!0&&Array.isArray(_.clippingPlanes)&&_.clippingPlanes.length!==0||_.displacementMap&&_.displacementScale!==0||_.alphaMap&&_.alphaTest>0||_.map&&_.alphaTest>0||_.alphaToCoverage===!0){const O=C.uuid,V=_.uuid;let D=c[O];D===void 0&&(D={},c[O]=D);let G=D[V];G===void 0&&(G=C.clone(),D[V]=G,_.addEventListener("dispose",A)),C=G}if(C.visible=_.visible,C.wireframe=_.wireframe,U===ws?C.side=_.shadowSide!==null?_.shadowSide:_.side:C.side=_.shadowSide!==null?_.shadowSide:u[_.side],C.alphaMap=_.alphaMap,C.alphaTest=_.alphaToCoverage===!0?.5:_.alphaTest,C.map=_.map,C.clipShadows=_.clipShadows,C.clippingPlanes=_.clippingPlanes,C.clipIntersection=_.clipIntersection,C.displacementMap=_.displacementMap,C.displacementScale=_.displacementScale,C.displacementBias=_.displacementBias,C.wireframeLinewidth=_.wireframeLinewidth,C.linewidth=_.linewidth,E.isPointLight===!0&&C.isMeshDistanceMaterial===!0){const O=s.properties.get(C);O.light=E}return C}function S(T,_,E,U,C,I){if(T.visible===!1)return;if(T.layers.test(C)&&(T.isMesh||T.isLine||T.isPoints)&&(T.castShadow||T.receiveShadow&&I===ws)&&(!T.frustumCulled||T.intersectsFrustum(n))){T.modelViewMatrix.multiplyMatrices(E.matrixWorldInverse,T.matrixWorld);const D=t.update(T),G=T.material;if(Array.isArray(G)){const Y=D.groups;for(let B=0,nt=Y.length;B<nt;B++){const X=Y[B],j=G[X.materialIndex];if(j&&j.visible){const et=w(T,j,U,I);T.onBeforeShadow(s,T,_,E,D,et,X),s.renderBufferDirect(E,null,D,et,T,X),T.onAfterShadow(s,T,_,E,D,et,X)}}}else if(G.visible){const Y=w(T,G,U,I);T.onBeforeShadow(s,T,_,E,D,Y,null),s.renderBufferDirect(E,null,D,Y,T,null),T.onAfterShadow(s,T,_,E,D,Y,null)}}const V=T.children;for(let D=0,G=V.length;D<G;D++)S(V[D],_,E,U,C,I)}function A(T){T.target.removeEventListener("dispose",A);for(const E in c){const U=c[E],C=T.target.uuid;C in U&&(U[C].dispose(),delete U[C])}}}function Tg(s,t){function e(){let P=!1;const J=new Pe;let q=null;const ft=new Pe(0,0,0,0);return{setMask:function(ot){q!==ot&&!P&&(s.colorMask(ot,ot,ot,ot),q=ot)},setLocked:function(ot){P=ot},setClear:function(ot,ht,Nt,Kt,st){st===!0&&(ot*=Kt,ht*=Kt,Nt*=Kt),J.set(ot,ht,Nt,Kt),ft.equals(J)===!1&&(s.clearColor(ot,ht,Nt,Kt),ft.copy(J))},reset:function(){P=!1,q=null,ft.set(-1,0,0,0)}}}function n(){let P=!1,J=!1,q=null,ft=null,ot=null;return{setReversed:function(ht){if(J!==ht){const Nt=t.get("EXT_clip_control");ht?Nt.clipControlEXT(Nt.LOWER_LEFT_EXT,Nt.ZERO_TO_ONE_EXT):Nt.clipControlEXT(Nt.LOWER_LEFT_EXT,Nt.NEGATIVE_ONE_TO_ONE_EXT),J=ht;const Kt=ot;ot=null,this.setClear(Kt)}},getReversed:function(){return J},setTest:function(ht){ht?St(s.DEPTH_TEST):Ot(s.DEPTH_TEST)},setMask:function(ht){q!==ht&&!P&&(s.depthMask(ht),q=ht)},setFunc:function(ht){if(J&&(ht=Tu[ht]),ft!==ht){switch(ht){case Ba:s.depthFunc(s.NEVER);break;case ka:s.depthFunc(s.ALWAYS);break;case za:s.depthFunc(s.LESS);break;case Ps:s.depthFunc(s.LEQUAL);break;case Ga:s.depthFunc(s.EQUAL);break;case Ha:s.depthFunc(s.GEQUAL);break;case Va:s.depthFunc(s.GREATER);break;case Wa:s.depthFunc(s.NOTEQUAL);break;default:s.depthFunc(s.LEQUAL)}ft=ht}},setLocked:function(ht){P=ht},setClear:function(ht){ot!==ht&&(ot=ht,J&&(ht=1-ht),s.clearDepth(ht))},reset:function(){P=!1,q=null,ft=null,ot=null,J=!1}}}function i(){let P=!1,J=null,q=null,ft=null,ot=null,ht=null,Nt=null,Kt=null,st=null;return{setTest:function(Ut){P||(Ut?St(s.STENCIL_TEST):Ot(s.STENCIL_TEST))},setMask:function(Ut){J!==Ut&&!P&&(s.stencilMask(Ut),J=Ut)},setFunc:function(Ut,$t,yt){(q!==Ut||ft!==$t||ot!==yt)&&(s.stencilFunc(Ut,$t,yt),q=Ut,ft=$t,ot=yt)},setOp:function(Ut,$t,yt){(ht!==Ut||Nt!==$t||Kt!==yt)&&(s.stencilOp(Ut,$t,yt),ht=Ut,Nt=$t,Kt=yt)},setLocked:function(Ut){P=Ut},setClear:function(Ut){st!==Ut&&(s.clearStencil(Ut),st=Ut)},reset:function(){P=!1,J=null,q=null,ft=null,ot=null,ht=null,Nt=null,Kt=null,st=null}}}const r=new e,a=new n,o=new i;let l={};const c=new WeakMap;let h={},u={},d={},f=new WeakMap,m=[],v=null,g=!1,p=null,M=null,w=null,S=null,A=null,T=null,_=null,E=new Gt(0,0,0),U=0,C=!1,I=null,O=null,V=null,D=null,G=null;const Y=s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let B=!1,nt=0;const X=s.getParameter(s.VERSION);X.indexOf("WebGL")!==-1?(nt=parseFloat(/^WebGL (\d)/.exec(X)[1]),B=nt>=1):X.indexOf("OpenGL ES")!==-1&&(nt=parseFloat(/^OpenGL ES (\d)/.exec(X)[1]),B=nt>=2);let j=null,et={};const At=s.getParameter(s.SCISSOR_BOX),kt=s.getParameter(s.VIEWPORT),$=new Pe().fromArray(At),Mt=new Pe().fromArray(kt);function Rt(P,J,q,ft){const ot=new Uint8Array(4),ht=s.createTexture();s.bindTexture(P,ht),s.texParameteri(P,s.TEXTURE_MIN_FILTER,s.NEAREST),s.texParameteri(P,s.TEXTURE_MAG_FILTER,s.NEAREST);for(let Nt=0;Nt<q;Nt++)P===s.TEXTURE_3D||P===s.TEXTURE_2D_ARRAY?s.texImage3D(J,0,s.RGBA,1,1,ft,0,s.RGBA,s.UNSIGNED_BYTE,ot):s.texImage2D(J+Nt,0,s.RGBA,1,1,0,s.RGBA,s.UNSIGNED_BYTE,ot);return ht}const Ft={};Ft[s.TEXTURE_2D]=Rt(s.TEXTURE_2D,s.TEXTURE_2D,1),Ft[s.TEXTURE_CUBE_MAP]=Rt(s.TEXTURE_CUBE_MAP,s.TEXTURE_CUBE_MAP_POSITIVE_X,6),Ft[s.TEXTURE_2D_ARRAY]=Rt(s.TEXTURE_2D_ARRAY,s.TEXTURE_2D_ARRAY,1,1),Ft[s.TEXTURE_3D]=Rt(s.TEXTURE_3D,s.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),St(s.DEPTH_TEST),a.setFunc(Ps),Tt(!1),vt(xl),St(s.CULL_FACE),ut(Qi);function St(P){h[P]!==!0&&(s.enable(P),h[P]=!0)}function Ot(P){h[P]!==!1&&(s.disable(P),h[P]=!1)}function Ee(P,J){return d[P]!==J?(s.bindFramebuffer(P,J),d[P]=J,P===s.DRAW_FRAMEBUFFER&&(d[s.FRAMEBUFFER]=J),P===s.FRAMEBUFFER&&(d[s.DRAW_FRAMEBUFFER]=J),!0):!1}function zt(P,J){let q=m,ft=!1;if(P){q=f.get(J),q===void 0&&(q=[],f.set(J,q));const ot=P.textures;if(q.length!==ot.length||q[0]!==s.COLOR_ATTACHMENT0){for(let ht=0,Nt=ot.length;ht<Nt;ht++)q[ht]=s.COLOR_ATTACHMENT0+ht;q.length=ot.length,ft=!0}}else q[0]!==s.BACK&&(q[0]=s.BACK,ft=!0);ft&&s.drawBuffers(q)}function Qt(P){return v!==P?(s.useProgram(P),v=P,!0):!1}const ee={[Ki]:s.FUNC_ADD,[Zh]:s.FUNC_SUBTRACT,[Kh]:s.FUNC_REVERSE_SUBTRACT};ee[Jh]=s.MIN,ee[Qh]=s.MAX;const tt={[jh]:s.ZERO,[tu]:s.ONE,[eu]:s.SRC_COLOR,[Lc]:s.SRC_ALPHA,[ou]:s.SRC_ALPHA_SATURATE,[ru]:s.DST_COLOR,[iu]:s.DST_ALPHA,[nu]:s.ONE_MINUS_SRC_COLOR,[Ic]:s.ONE_MINUS_SRC_ALPHA,[au]:s.ONE_MINUS_DST_COLOR,[su]:s.ONE_MINUS_DST_ALPHA,[lu]:s.CONSTANT_COLOR,[cu]:s.ONE_MINUS_CONSTANT_COLOR,[hu]:s.CONSTANT_ALPHA,[uu]:s.ONE_MINUS_CONSTANT_ALPHA};function ut(P,J,q,ft,ot,ht,Nt,Kt,st,Ut){if(P===Qi){g===!0&&(Ot(s.BLEND),g=!1);return}if(g===!1&&(St(s.BLEND),g=!0),P!==$h){if(P!==p||Ut!==C){if((M!==Ki||A!==Ki)&&(s.blendEquation(s.FUNC_ADD),M=Ki,A=Ki),Ut)switch(P){case ji:s.blendFuncSeparate(s.ONE,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case rn:s.blendFunc(s.ONE,s.ONE);break;case _l:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case vl:s.blendFuncSeparate(s.DST_COLOR,s.ONE_MINUS_SRC_ALPHA,s.ZERO,s.ONE);break;default:ue("WebGLState: Invalid blending: ",P);break}else switch(P){case ji:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case rn:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE,s.ONE,s.ONE);break;case _l:ue("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case vl:ue("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:ue("WebGLState: Invalid blending: ",P);break}w=null,S=null,T=null,_=null,E.set(0,0,0),U=0,p=P,C=Ut}return}ot=ot||J,ht=ht||q,Nt=Nt||ft,(J!==M||ot!==A)&&(s.blendEquationSeparate(ee[J],ee[ot]),M=J,A=ot),(q!==w||ft!==S||ht!==T||Nt!==_)&&(s.blendFuncSeparate(tt[q],tt[ft],tt[ht],tt[Nt]),w=q,S=ft,T=ht,_=Nt),(Kt.equals(E)===!1||st!==U)&&(s.blendColor(Kt.r,Kt.g,Kt.b,st),E.copy(Kt),U=st),p=P,C=!1}function lt(P,J){P.side===on?Ot(s.CULL_FACE):St(s.CULL_FACE);let q=P.side===cn;J&&(q=!q),Tt(q),P.blending===ji&&P.transparent===!1?ut(Qi):ut(P.blending,P.blendEquation,P.blendSrc,P.blendDst,P.blendEquationAlpha,P.blendSrcAlpha,P.blendDstAlpha,P.blendColor,P.blendAlpha,P.premultipliedAlpha),a.setFunc(P.depthFunc),a.setTest(P.depthTest),a.setMask(P.depthWrite),r.setMask(P.colorWrite);const ft=P.stencilWrite;o.setTest(ft),ft&&(o.setMask(P.stencilWriteMask),o.setFunc(P.stencilFunc,P.stencilRef,P.stencilFuncMask),o.setOp(P.stencilFail,P.stencilZFail,P.stencilZPass)),Dt(P.polygonOffset,P.polygonOffsetFactor,P.polygonOffsetUnits),P.alphaToCoverage===!0?St(s.SAMPLE_ALPHA_TO_COVERAGE):Ot(s.SAMPLE_ALPHA_TO_COVERAGE)}function Tt(P){I!==P&&(P?s.frontFace(s.CW):s.frontFace(s.CCW),I=P)}function vt(P){P!==Xh?(St(s.CULL_FACE),P!==O&&(P===xl?s.cullFace(s.BACK):P===qh?s.cullFace(s.FRONT):s.cullFace(s.FRONT_AND_BACK))):Ot(s.CULL_FACE),O=P}function qt(P){P!==V&&(B&&s.lineWidth(P),V=P)}function Dt(P,J,q){P?(St(s.POLYGON_OFFSET_FILL),(D!==J||G!==q)&&(D=J,G=q,a.getReversed()&&(J=-J,q=-q),s.polygonOffset(J,q))):Ot(s.POLYGON_OFFSET_FILL)}function ne(P){P?St(s.SCISSOR_TEST):Ot(s.SCISSOR_TEST)}function ie(P){P===void 0&&(P=s.TEXTURE0+Y-1),j!==P&&(s.activeTexture(P),j=P)}function de(P,J,q){q===void 0&&(j===null?q=s.TEXTURE0+Y-1:q=j);let ft=et[q];ft===void 0&&(ft={type:void 0,texture:void 0},et[q]=ft),(ft.type!==P||ft.texture!==J)&&(j!==q&&(s.activeTexture(q),j=q),s.bindTexture(P,J||Ft[P]),ft.type=P,ft.texture=J)}function F(){const P=et[j];P!==void 0&&P.type!==void 0&&(s.bindTexture(P.type,null),P.type=void 0,P.texture=void 0)}function Ue(){try{s.compressedTexImage2D(...arguments)}catch(P){ue("WebGLState:",P)}}function jt(){try{s.compressedTexImage3D(...arguments)}catch(P){ue("WebGLState:",P)}}function Se(){try{s.texSubImage2D(...arguments)}catch(P){ue("WebGLState:",P)}}function gt(){try{s.texSubImage3D(...arguments)}catch(P){ue("WebGLState:",P)}}function Ie(){try{s.compressedTexSubImage2D(...arguments)}catch(P){ue("WebGLState:",P)}}function Bt(){try{s.compressedTexSubImage3D(...arguments)}catch(P){ue("WebGLState:",P)}}function Vt(){try{s.texStorage2D(...arguments)}catch(P){ue("WebGLState:",P)}}function R(){try{s.texStorage3D(...arguments)}catch(P){ue("WebGLState:",P)}}function y(){try{s.texImage2D(...arguments)}catch(P){ue("WebGLState:",P)}}function z(){try{s.texImage3D(...arguments)}catch(P){ue("WebGLState:",P)}}function it(P){return u[P]!==void 0?u[P]:s.getParameter(P)}function Q(P,J){u[P]!==J&&(s.pixelStorei(P,J),u[P]=J)}function ct(P){$.equals(P)===!1&&(s.scissor(P.x,P.y,P.z,P.w),$.copy(P))}function xt(P){Mt.equals(P)===!1&&(s.viewport(P.x,P.y,P.z,P.w),Mt.copy(P))}function Z(P,J){let q=c.get(J);q===void 0&&(q=new WeakMap,c.set(J,q));let ft=q.get(P);ft===void 0&&(ft=s.getUniformBlockIndex(J,P.name),s.uniformBlockBinding(J,ft,ft),q.set(P,ft))}function K(P,J,q){const ot=c.get(J).get(P);l[ot]!==q&&(s.bindBufferBase(s.UNIFORM_BUFFER,ot,q),l[ot]=q)}function dt(){s.disable(s.BLEND),s.disable(s.CULL_FACE),s.disable(s.DEPTH_TEST),s.disable(s.POLYGON_OFFSET_FILL),s.disable(s.SCISSOR_TEST),s.disable(s.STENCIL_TEST),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.blendEquation(s.FUNC_ADD),s.blendFunc(s.ONE,s.ZERO),s.blendFuncSeparate(s.ONE,s.ZERO,s.ONE,s.ZERO),s.blendColor(0,0,0,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(s.LESS),a.setReversed(!1),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(s.ALWAYS,0,4294967295),s.stencilOp(s.KEEP,s.KEEP,s.KEEP),s.clearStencil(0),s.cullFace(s.BACK),s.frontFace(s.CCW),s.polygonOffset(0,0),s.activeTexture(s.TEXTURE0),s.bindFramebuffer(s.FRAMEBUFFER,null),s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),s.bindFramebuffer(s.READ_FRAMEBUFFER,null),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),s.pixelStorei(s.PACK_ALIGNMENT,4),s.pixelStorei(s.UNPACK_ALIGNMENT,4),s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,!1),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,s.BROWSER_DEFAULT_WEBGL),s.pixelStorei(s.PACK_ROW_LENGTH,0),s.pixelStorei(s.PACK_SKIP_PIXELS,0),s.pixelStorei(s.PACK_SKIP_ROWS,0),s.pixelStorei(s.UNPACK_ROW_LENGTH,0),s.pixelStorei(s.UNPACK_IMAGE_HEIGHT,0),s.pixelStorei(s.UNPACK_SKIP_PIXELS,0),s.pixelStorei(s.UNPACK_SKIP_ROWS,0),s.pixelStorei(s.UNPACK_SKIP_IMAGES,0),h={},u={},j=null,et={},d={},l={},f=new WeakMap,m=[],v=null,g=!1,p=null,M=null,w=null,S=null,A=null,T=null,_=null,E=new Gt(0,0,0),U=0,C=!1,I=null,O=null,V=null,D=null,G=null,$.set(0,0,s.canvas.width,s.canvas.height),Mt.set(0,0,s.canvas.width,s.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:St,disable:Ot,bindFramebuffer:Ee,drawBuffers:zt,useProgram:Qt,setBlending:ut,setMaterial:lt,setFlipSided:Tt,setCullFace:vt,setLineWidth:qt,setPolygonOffset:Dt,setScissorTest:ne,activeTexture:ie,bindTexture:de,unbindTexture:F,compressedTexImage2D:Ue,compressedTexImage3D:jt,texImage2D:y,texImage3D:z,pixelStorei:Q,getParameter:it,updateUBOMapping:Z,uniformBlockBinding:K,texStorage2D:Vt,texStorage3D:R,texSubImage2D:Se,texSubImage3D:gt,compressedTexSubImage2D:Ie,compressedTexSubImage3D:Bt,scissor:ct,viewport:xt,reset:dt}}function Ag(s,t,e,n,i,r,a){const o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new rt,h=new WeakMap,u=new Set;let d;const f=new WeakMap,m=new Set,v=new FinalizationRegistry(R=>m.delete(R));let g=!1;try{g=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function p(R,y){return g?new OffscreenCanvas(R,y):Dr("canvas")}function M(R,y,z){let it=1;const Q=Vt(R);if((Q.width>z||Q.height>z)&&(it=z/Math.max(Q.width,Q.height)),it<1)if(typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&R instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&R instanceof ImageBitmap||typeof VideoFrame<"u"&&R instanceof VideoFrame){const ct=Math.floor(it*Q.width),xt=Math.floor(it*Q.height);d===void 0&&(d=p(ct,xt));const Z=y?p(ct,xt):d;return Z.width=ct,Z.height=xt,Z.getContext("2d").drawImage(R,0,0,ct,xt),Ht("WebGLRenderer: Texture has been resized from ("+Q.width+"x"+Q.height+") to ("+ct+"x"+xt+")."),Z}else return"data"in R&&Ht("WebGLRenderer: Image in DataTexture is too big ("+Q.width+"x"+Q.height+")."),R;return R}function w(R){return R.generateMipmaps}function S(R){s.generateMipmap(R)}function A(R){return R.isWebGLCubeRenderTarget?s.TEXTURE_CUBE_MAP:R.isWebGL3DRenderTarget?s.TEXTURE_3D:R.isWebGLArrayRenderTarget||R.isCompressedArrayTexture?s.TEXTURE_2D_ARRAY:s.TEXTURE_2D}function T(R,y,z,it,Q,ct=!1){if(R!==null){if(s[R]!==void 0)return s[R];Ht("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+R+"'")}let xt;it&&(xt=t.get("EXT_texture_norm16"),xt||Ht("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let Z=y;if(y===s.RED&&(z===s.FLOAT&&(Z=s.R32F),z===s.HALF_FLOAT&&(Z=s.R16F),z===s.UNSIGNED_BYTE&&(Z=s.R8),z===s.UNSIGNED_SHORT&&xt&&(Z=xt.R16_EXT),z===s.SHORT&&xt&&(Z=xt.R16_SNORM_EXT)),y===s.RED_INTEGER&&(z===s.UNSIGNED_BYTE&&(Z=s.R8UI),z===s.UNSIGNED_SHORT&&(Z=s.R16UI),z===s.UNSIGNED_INT&&(Z=s.R32UI),z===s.BYTE&&(Z=s.R8I),z===s.SHORT&&(Z=s.R16I),z===s.INT&&(Z=s.R32I)),y===s.RG&&(z===s.FLOAT&&(Z=s.RG32F),z===s.HALF_FLOAT&&(Z=s.RG16F),z===s.UNSIGNED_BYTE&&(Z=s.RG8),z===s.UNSIGNED_SHORT&&xt&&(Z=xt.RG16_EXT),z===s.SHORT&&xt&&(Z=xt.RG16_SNORM_EXT)),y===s.RG_INTEGER&&(z===s.UNSIGNED_BYTE&&(Z=s.RG8UI),z===s.UNSIGNED_SHORT&&(Z=s.RG16UI),z===s.UNSIGNED_INT&&(Z=s.RG32UI),z===s.BYTE&&(Z=s.RG8I),z===s.SHORT&&(Z=s.RG16I),z===s.INT&&(Z=s.RG32I)),y===s.RGB_INTEGER&&(z===s.UNSIGNED_BYTE&&(Z=s.RGB8UI),z===s.UNSIGNED_SHORT&&(Z=s.RGB16UI),z===s.UNSIGNED_INT&&(Z=s.RGB32UI),z===s.BYTE&&(Z=s.RGB8I),z===s.SHORT&&(Z=s.RGB16I),z===s.INT&&(Z=s.RGB32I)),y===s.RGBA_INTEGER&&(z===s.UNSIGNED_BYTE&&(Z=s.RGBA8UI),z===s.UNSIGNED_SHORT&&(Z=s.RGBA16UI),z===s.UNSIGNED_INT&&(Z=s.RGBA32UI),z===s.BYTE&&(Z=s.RGBA8I),z===s.SHORT&&(Z=s.RGBA16I),z===s.INT&&(Z=s.RGBA32I)),y===s.RGB&&(z===s.UNSIGNED_SHORT&&xt&&(Z=xt.RGB16_EXT),z===s.SHORT&&xt&&(Z=xt.RGB16_SNORM_EXT),z===s.UNSIGNED_INT_5_9_9_9_REV&&(Z=s.RGB9_E5),z===s.UNSIGNED_INT_10F_11F_11F_REV&&(Z=s.R11F_G11F_B10F)),y===s.RGBA){const K=ct?Ir:le.getTransfer(Q);z===s.FLOAT&&(Z=s.RGBA32F),z===s.HALF_FLOAT&&(Z=s.RGBA16F),z===s.UNSIGNED_BYTE&&(Z=K===ve?s.SRGB8_ALPHA8:s.RGBA8),z===s.UNSIGNED_SHORT&&xt&&(Z=xt.RGBA16_EXT),z===s.SHORT&&xt&&(Z=xt.RGBA16_SNORM_EXT),z===s.UNSIGNED_SHORT_4_4_4_4&&(Z=s.RGBA4),z===s.UNSIGNED_SHORT_5_5_5_1&&(Z=s.RGB5_A1)}return(Z===s.R16F||Z===s.R32F||Z===s.RG16F||Z===s.RG32F||Z===s.RGBA16F||Z===s.RGBA32F)&&t.get("EXT_color_buffer_float"),Z}function _(R,y){let z;return R?y===null||y===Un||y===ns?z=s.DEPTH24_STENCIL8:y===En?z=s.DEPTH32F_STENCIL8:y===Ds&&(z=s.DEPTH24_STENCIL8,Ht("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):y===null||y===Un||y===ns?z=s.DEPTH_COMPONENT24:y===En?z=s.DEPTH_COMPONENT32F:y===Ds&&(z=s.DEPTH_COMPONENT16),z}function E(R,y){return w(R)===!0||R.isFramebufferTexture&&R.minFilter!==$e&&R.minFilter!==ln?Math.log2(Math.max(y.width,y.height))+1:R.mipmaps.length>0?R.mipmaps.length:R.isCompressedTexture&&Array.isArray(R.image)?y.mipmaps.length:1}function U(R){const y=new WeakRef(R);n.get(R).__ref=y,m.add(y),v.register(R,y,y)}function C(R){const y=n.get(R).__ref;y!==void 0&&(m.delete(y),v.unregister(y))}function I(R){V(R.target)}function O(R){D(R.target)}function V(R){R.removeEventListener("dispose",I),C(R),Y(R),R.isVideoTexture&&h.delete(R),R.isHTMLTexture&&u.delete(R)}function D(R){R.removeEventListener("dispose",O),C(R),nt(R)}function G(){for(const R of m){const y=R.deref();y!==void 0&&(y.isRenderTarget===!0?D(y):V(y))}m.clear(),u.clear()}function Y(R){const y=n.get(R);if(y.__webglInit===void 0)return;const z=R.source,it=f.get(z);if(it){const Q=it[y.__cacheKey];Q.usedTimes--,Q.usedTimes===0&&B(R),Object.keys(it).length===0&&f.delete(z)}n.remove(R)}function B(R){const y=n.get(R);s.deleteTexture(y.__webglTexture);const z=R.source,it=f.get(z);delete it[y.__cacheKey],a.memory.textures--}function nt(R){const y=n.get(R);y.__depthDisposeCallback&&y.__depthDisposeCallback();const z=R.depthTexture;if(z&&z.renderTarget===R&&V(z),R.isWebGLCubeRenderTarget)for(let Q=0;Q<6;Q++){if(Array.isArray(y.__webglFramebuffer[Q]))for(let ct=0;ct<y.__webglFramebuffer[Q].length;ct++)s.deleteFramebuffer(y.__webglFramebuffer[Q][ct]);else s.deleteFramebuffer(y.__webglFramebuffer[Q]);y.__webglDepthbuffer&&s.deleteRenderbuffer(y.__webglDepthbuffer[Q])}else{if(Array.isArray(y.__webglFramebuffer))for(let Q=0;Q<y.__webglFramebuffer.length;Q++)s.deleteFramebuffer(y.__webglFramebuffer[Q]);else s.deleteFramebuffer(y.__webglFramebuffer);if(y.__webglDepthbuffer&&s.deleteRenderbuffer(y.__webglDepthbuffer),y.__webglMultisampledFramebuffer&&s.deleteFramebuffer(y.__webglMultisampledFramebuffer),y.__webglColorRenderbuffer)for(let Q=0;Q<y.__webglColorRenderbuffer.length;Q++)y.__webglColorRenderbuffer[Q]&&s.deleteRenderbuffer(y.__webglColorRenderbuffer[Q]);y.__webglDepthRenderbuffer&&s.deleteRenderbuffer(y.__webglDepthRenderbuffer)}const it=R.textures;for(let Q=0,ct=it.length;Q<ct;Q++){const xt=n.get(it[Q]);xt.__webglTexture&&(s.deleteTexture(xt.__webglTexture),a.memory.textures--),n.remove(it[Q])}n.remove(R)}let X=0;function j(){X=0}function et(){return X}function At(R){X=R}function kt(){const R=X;return R>=i.maxTextures&&Ht("WebGLTextures: Trying to use "+(R+1)+" texture units while this GPU supports only "+i.maxTextures),X+=1,R}function $(R){const y=[];return y.push(R.wrapS),y.push(R.wrapT),y.push(R.wrapR||0),y.push(R.magFilter),y.push(R.minFilter),y.push(R.anisotropy),y.push(R.internalFormat),y.push(R.format),y.push(R.type),y.push(R.generateMipmaps),y.push(R.mipmapsAutoUpdate),y.push(R.premultiplyAlpha),y.push(R.flipY),y.push(R.unpackAlignment),y.push(R.colorSpace),y.join()}function Mt(R,y){const z=n.get(R);if(R.isVideoTexture&&Ie(R),R.isRenderTargetTexture===!1&&R.isExternalTexture!==!0&&R.version>0&&z.__version!==R.version){const it=R.image;if(it===null)Ht("WebGLRenderer: Texture marked for update but no image data found.");else if(it.complete===!1)Ht("WebGLRenderer: Texture marked for update but image is incomplete");else{lt(z,R,y);return}}else R.isExternalTexture&&(z.__webglTexture=R.sourceTexture?R.sourceTexture:null);e.bindTexture(s.TEXTURE_2D,z.__webglTexture,s.TEXTURE0+y)}function Rt(R,y){const z=n.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&z.__version!==R.version){lt(z,R,y);return}else R.isExternalTexture&&(z.__webglTexture=R.sourceTexture?R.sourceTexture:null);e.bindTexture(s.TEXTURE_2D_ARRAY,z.__webglTexture,s.TEXTURE0+y)}function Ft(R,y){const z=n.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&z.__version!==R.version){lt(z,R,y);return}e.bindTexture(s.TEXTURE_3D,z.__webglTexture,s.TEXTURE0+y)}function St(R,y){const z=n.get(R);if(R.version>0&&z.__version!==R.version){Tt(z,R,y);return}e.bindTexture(s.TEXTURE_CUBE_MAP,z.__webglTexture,s.TEXTURE0+y)}const Ot={[Is]:s.REPEAT,[$n]:s.CLAMP_TO_EDGE,[Xa]:s.MIRRORED_REPEAT},Ee={[$e]:s.NEAREST,[pu]:s.NEAREST_MIPMAP_NEAREST,[Vs]:s.NEAREST_MIPMAP_LINEAR,[ln]:s.LINEAR,[na]:s.LINEAR_MIPMAP_NEAREST,[ci]:s.LINEAR_MIPMAP_LINEAR},zt={[_u]:s.NEVER,[$c]:s.ALWAYS,[vu]:s.LESS,[qc]:s.LEQUAL,[Mu]:s.EQUAL,[Yc]:s.GEQUAL,[Su]:s.GREATER,[yu]:s.NOTEQUAL};function Qt(R,y){if(y.type===En&&t.has("OES_texture_float_linear")===!1&&(y.magFilter===ln||y.magFilter===na||y.magFilter===Vs||y.magFilter===ci||y.minFilter===ln||y.minFilter===na||y.minFilter===Vs||y.minFilter===ci)&&Ht("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),s.texParameteri(R,s.TEXTURE_WRAP_S,Ot[y.wrapS]),s.texParameteri(R,s.TEXTURE_WRAP_T,Ot[y.wrapT]),(R===s.TEXTURE_3D||R===s.TEXTURE_2D_ARRAY)&&s.texParameteri(R,s.TEXTURE_WRAP_R,Ot[y.wrapR]),s.texParameteri(R,s.TEXTURE_MAG_FILTER,Ee[y.magFilter]),s.texParameteri(R,s.TEXTURE_MIN_FILTER,Ee[y.minFilter]),y.compareFunction&&(s.texParameteri(R,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(R,s.TEXTURE_COMPARE_FUNC,zt[y.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(y.magFilter===$e||y.minFilter!==Vs&&y.minFilter!==ci||y.type===En&&t.has("OES_texture_float_linear")===!1)return;if(y.anisotropy>1||n.get(y).__currentAnisotropy){const z=t.get("EXT_texture_filter_anisotropic");s.texParameterf(R,z.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(y.anisotropy,i.getMaxAnisotropy())),n.get(y).__currentAnisotropy=y.anisotropy}}}function ee(R,y){let z=!1;R.__webglInit===void 0&&(R.__webglInit=!0,y.addEventListener("dispose",I),U(y));const it=y.source;let Q=f.get(it);Q===void 0&&(Q={},f.set(it,Q));const ct=$(y);if(ct!==R.__cacheKey){Q[ct]===void 0&&(Q[ct]={texture:s.createTexture(),usedTimes:0},a.memory.textures++,z=!0),Q[ct].usedTimes++;const xt=Q[R.__cacheKey];xt!==void 0&&(Q[R.__cacheKey].usedTimes--,xt.usedTimes===0&&B(y)),R.__cacheKey=ct,R.__webglTexture=Q[ct].texture}return z}function tt(R,y,z){return Math.floor(Math.floor(R/z)/y)}function ut(R,y,z,it){const ct=R.updateRanges;if(ct.length===0)e.texSubImage2D(s.TEXTURE_2D,0,0,0,y.width,y.height,z,it,y.data);else{ct.sort((P,J)=>P.start-J.start);let xt=0;for(let P=1;P<ct.length;P++){const J=ct[xt],q=ct[P],ft=J.start+J.count,ot=tt(q.start,y.width,4),ht=tt(J.start,y.width,4);q.start<=ft+1&&ot===ht&&tt(q.start+q.count-1,y.width,4)===ot?J.count=Math.max(J.count,q.start+q.count-J.start):(++xt,ct[xt]=q)}ct.length=xt+1;const Z=e.getParameter(s.UNPACK_ROW_LENGTH),K=e.getParameter(s.UNPACK_SKIP_PIXELS),dt=e.getParameter(s.UNPACK_SKIP_ROWS);e.pixelStorei(s.UNPACK_ROW_LENGTH,y.width);for(let P=0,J=ct.length;P<J;P++){const q=ct[P],ft=Math.floor(q.start/4),ot=Math.ceil(q.count/4),ht=ft%y.width,Nt=Math.floor(ft/y.width),Kt=ot,st=1;e.pixelStorei(s.UNPACK_SKIP_PIXELS,ht),e.pixelStorei(s.UNPACK_SKIP_ROWS,Nt),e.texSubImage2D(s.TEXTURE_2D,0,ht,Nt,Kt,st,z,it,y.data)}R.clearUpdateRanges(),e.pixelStorei(s.UNPACK_ROW_LENGTH,Z),e.pixelStorei(s.UNPACK_SKIP_PIXELS,K),e.pixelStorei(s.UNPACK_SKIP_ROWS,dt)}}function lt(R,y,z){let it=s.TEXTURE_2D;(y.isDataArrayTexture||y.isCompressedArrayTexture)&&(it=s.TEXTURE_2D_ARRAY),y.isData3DTexture&&(it=s.TEXTURE_3D);const Q=ee(R,y),ct=y.source;e.bindTexture(it,R.__webglTexture,s.TEXTURE0+z);const xt=n.get(ct);if(ct.version!==xt.__version||Q===!0){if(e.activeTexture(s.TEXTURE0+z),(typeof ImageBitmap<"u"&&y.image instanceof ImageBitmap)===!1){const st=le.getPrimaries(le.workingColorSpace),Ut=y.colorSpace===li?null:le.getPrimaries(y.colorSpace),$t=y.colorSpace===li||st===Ut?s.NONE:s.BROWSER_DEFAULT_WEBGL;e.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,y.flipY),e.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,y.premultiplyAlpha),e.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,$t)}e.pixelStorei(s.UNPACK_ALIGNMENT,y.unpackAlignment);let K=M(y.image,!1,i.maxTextureSize);K=Bt(y,K);const dt=r.convert(y.format,y.colorSpace),P=r.convert(y.type);let J=T(y.internalFormat,dt,P,y.normalized,y.colorSpace,y.isVideoTexture);Qt(it,y);let q;const ft=y.mipmaps,ot=y.isVideoTexture!==!0,ht=xt.__version===void 0||Q===!0,Nt=ct.dataReady,Kt=E(y,K);if(y.isDepthTexture)J=_(y.format===hi,y.type),ht&&(ot?e.texStorage2D(s.TEXTURE_2D,1,J,K.width,K.height):e.texImage2D(s.TEXTURE_2D,0,J,K.width,K.height,0,dt,P,null));else if(y.isDataTexture)if(ft.length>0){ot&&ht&&e.texStorage2D(s.TEXTURE_2D,Kt,J,ft[0].width,ft[0].height);for(let st=0,Ut=ft.length;st<Ut;st++)q=ft[st],ot?Nt&&e.texSubImage2D(s.TEXTURE_2D,st,0,0,q.width,q.height,dt,P,q.data):e.texImage2D(s.TEXTURE_2D,st,J,q.width,q.height,0,dt,P,q.data);y.generateMipmaps=!1}else ot?(ht&&e.texStorage2D(s.TEXTURE_2D,Kt,J,K.width,K.height),Nt&&ut(y,K,dt,P)):e.texImage2D(s.TEXTURE_2D,0,J,K.width,K.height,0,dt,P,K.data);else if(y.isCompressedTexture)if(y.isCompressedArrayTexture){ot&&ht&&e.texStorage3D(s.TEXTURE_2D_ARRAY,Kt,J,ft[0].width,ft[0].height,K.depth);for(let st=0,Ut=ft.length;st<Ut;st++)if(q=ft[st],y.format!==In)if(dt!==null)if(ot){if(Nt)if(y.layerUpdates.size>0){const $t=sc(q.width,q.height,y.format,y.type);for(const yt of y.layerUpdates){const _e=q.data.subarray(yt*$t/q.data.BYTES_PER_ELEMENT,(yt+1)*$t/q.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,st,0,0,yt,q.width,q.height,1,dt,_e)}}else e.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,st,0,0,0,q.width,q.height,K.depth,dt,q.data)}else e.compressedTexImage3D(s.TEXTURE_2D_ARRAY,st,J,q.width,q.height,K.depth,0,q.data,0,0);else Ht("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ot?Nt&&e.texSubImage3D(s.TEXTURE_2D_ARRAY,st,0,0,0,q.width,q.height,K.depth,dt,P,q.data):e.texImage3D(s.TEXTURE_2D_ARRAY,st,J,q.width,q.height,K.depth,0,dt,P,q.data);y.layerUpdates.size>0&&y.clearLayerUpdates()}else{ot&&ht&&e.texStorage2D(s.TEXTURE_2D,Kt,J,ft[0].width,ft[0].height);for(let st=0,Ut=ft.length;st<Ut;st++)q=ft[st],y.format!==In?dt!==null?ot?Nt&&e.compressedTexSubImage2D(s.TEXTURE_2D,st,0,0,q.width,q.height,dt,q.data):e.compressedTexImage2D(s.TEXTURE_2D,st,J,q.width,q.height,0,q.data):Ht("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ot?Nt&&e.texSubImage2D(s.TEXTURE_2D,st,0,0,q.width,q.height,dt,P,q.data):e.texImage2D(s.TEXTURE_2D,st,J,q.width,q.height,0,dt,P,q.data)}else if(y.isDataArrayTexture)if(ot){if(ht&&e.texStorage3D(s.TEXTURE_2D_ARRAY,Kt,J,K.width,K.height,K.depth),Nt)if(y.layerUpdates.size>0){const st=sc(K.width,K.height,y.format,y.type);for(const Ut of y.layerUpdates){const $t=K.data.subarray(Ut*st/K.data.BYTES_PER_ELEMENT,(Ut+1)*st/K.data.BYTES_PER_ELEMENT);e.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,Ut,K.width,K.height,1,dt,P,$t)}y.clearLayerUpdates()}else e.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,0,K.width,K.height,K.depth,dt,P,K.data)}else e.texImage3D(s.TEXTURE_2D_ARRAY,0,J,K.width,K.height,K.depth,0,dt,P,K.data);else if(y.isData3DTexture)ot?(ht&&e.texStorage3D(s.TEXTURE_3D,Kt,J,K.width,K.height,K.depth),Nt&&e.texSubImage3D(s.TEXTURE_3D,0,0,0,0,K.width,K.height,K.depth,dt,P,K.data)):e.texImage3D(s.TEXTURE_3D,0,J,K.width,K.height,K.depth,0,dt,P,K.data);else if(y.isFramebufferTexture){if(ht)if(ot)e.texStorage2D(s.TEXTURE_2D,Kt,J,K.width,K.height);else{let st=K.width,Ut=K.height;for(let $t=0;$t<Kt;$t++)e.texImage2D(s.TEXTURE_2D,$t,J,st,Ut,0,dt,P,null),st>>=1,Ut>>=1}}else if(y.isHTMLTexture){if("texElementImage2D"in s){const st=s.canvas;if(st.hasAttribute("layoutsubtree")||st.setAttribute("layoutsubtree","true"),K.parentNode!==st){st.appendChild(K),u.add(y),st.onpaint=Ut=>{const $t=Ut.changedElements;for(const yt of u)$t.includes(yt.image)&&(yt.needsUpdate=!0)},st.requestPaint();return}if(s.texElementImage2D.length===3)s.texElementImage2D(s.TEXTURE_2D,s.RGBA8,K);else{const $t=s.RGBA,yt=s.RGBA,_e=s.UNSIGNED_BYTE;s.texElementImage2D(s.TEXTURE_2D,0,$t,yt,_e,K)}s.texParameteri(s.TEXTURE_2D,s.TEXTURE_MIN_FILTER,s.LINEAR),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_S,s.CLAMP_TO_EDGE),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_T,s.CLAMP_TO_EDGE)}}else if(ft.length>0){if(ot&&ht){const st=Vt(ft[0]);e.texStorage2D(s.TEXTURE_2D,Kt,J,st.width,st.height)}for(let st=0,Ut=ft.length;st<Ut;st++)q=ft[st],ot?Nt&&e.texSubImage2D(s.TEXTURE_2D,st,0,0,dt,P,q):e.texImage2D(s.TEXTURE_2D,st,J,dt,P,q);y.generateMipmaps=!1}else if(ot){if(ht){const st=Vt(K);e.texStorage2D(s.TEXTURE_2D,Kt,J,st.width,st.height)}Nt&&e.texSubImage2D(s.TEXTURE_2D,0,0,0,dt,P,K)}else e.texImage2D(s.TEXTURE_2D,0,J,dt,P,K);w(y)&&y.mipmapsAutoUpdate===!0&&S(it),xt.__version=ct.version,y.onUpdate&&y.onUpdate(y)}R.__version=y.version}function Tt(R,y,z){if(y.image.length!==6)return;const it=ee(R,y),Q=y.source;e.bindTexture(s.TEXTURE_CUBE_MAP,R.__webglTexture,s.TEXTURE0+z);const ct=n.get(Q);if(Q.version!==ct.__version||it===!0){e.activeTexture(s.TEXTURE0+z);const xt=le.getPrimaries(le.workingColorSpace),Z=y.colorSpace===li?null:le.getPrimaries(y.colorSpace),K=y.colorSpace===li||xt===Z?s.NONE:s.BROWSER_DEFAULT_WEBGL;e.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,y.flipY),e.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,y.premultiplyAlpha),e.pixelStorei(s.UNPACK_ALIGNMENT,y.unpackAlignment),e.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,K);const dt=y.isCompressedTexture||y.image[0].isCompressedTexture,P=y.image[0]&&y.image[0].isDataTexture,J=[];for(let yt=0;yt<6;yt++)!dt&&!P?J[yt]=M(y.image[yt],!0,i.maxCubemapSize):J[yt]=P?y.image[yt].image:y.image[yt],J[yt]=Bt(y,J[yt]);const q=J[0],ft=r.convert(y.format,y.colorSpace),ot=r.convert(y.type);let ht=T(y.internalFormat,ft,ot,y.normalized,y.colorSpace);const Nt=y.isVideoTexture!==!0,Kt=ct.__version===void 0||it===!0,st=Q.dataReady;let Ut=E(y,q);Qt(s.TEXTURE_CUBE_MAP,y);let $t;if(y.isDepthTexture){if(ht=_(y.format===hi,y.type),Kt)if(Nt)e.texStorage2D(s.TEXTURE_CUBE_MAP,1,ht,q.width,q.height);else for(let yt=0;yt<6;yt++)e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+yt,0,ht,q.width,q.height,0,ft,ot,null)}else if(dt){Nt&&Kt&&e.texStorage2D(s.TEXTURE_CUBE_MAP,Ut,ht,q.width,q.height);for(let yt=0;yt<6;yt++){$t=J[yt].mipmaps;for(let _e=0;_e<$t.length;_e++){const Ve=$t[_e];y.format!==In?ft!==null?Nt?st&&e.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+yt,_e,0,0,Ve.width,Ve.height,ft,Ve.data):e.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+yt,_e,ht,Ve.width,Ve.height,0,Ve.data):Ht("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Nt?st&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+yt,_e,0,0,Ve.width,Ve.height,ft,ot,Ve.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+yt,_e,ht,Ve.width,Ve.height,0,ft,ot,Ve.data)}}}else{if($t=y.mipmaps,Nt&&Kt){$t.length>0&&Ut++;const yt=Vt(J[0]);e.texStorage2D(s.TEXTURE_CUBE_MAP,Ut,ht,yt.width,yt.height)}for(let yt=0;yt<6;yt++)if(P){Nt?st&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+yt,0,0,0,J[yt].width,J[yt].height,ft,ot,J[yt].data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+yt,0,ht,J[yt].width,J[yt].height,0,ft,ot,J[yt].data);for(let _e=0;_e<$t.length;_e++){const Qn=$t[_e].image[yt].image;Nt?st&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+yt,_e+1,0,0,Qn.width,Qn.height,ft,ot,Qn.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+yt,_e+1,ht,Qn.width,Qn.height,0,ft,ot,Qn.data)}}else{Nt?st&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+yt,0,0,0,ft,ot,J[yt]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+yt,0,ht,ft,ot,J[yt]);for(let _e=0;_e<$t.length;_e++){const Ve=$t[_e];Nt?st&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+yt,_e+1,0,0,ft,ot,Ve.image[yt]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+yt,_e+1,ht,ft,ot,Ve.image[yt])}}}w(y)&&y.mipmapsAutoUpdate===!0&&S(s.TEXTURE_CUBE_MAP),ct.__version=Q.version,y.onUpdate&&y.onUpdate(y)}R.__version=y.version}function vt(R,y,z,it,Q,ct){const xt=r.convert(z.format,z.colorSpace),Z=r.convert(z.type),K=T(z.internalFormat,xt,Z,z.normalized,z.colorSpace),dt=n.get(y),P=n.get(z);if(P.__renderTarget=y,!dt.__hasExternalTextures){const J=Math.max(1,y.width>>ct),q=Math.max(1,y.height>>ct);Q===s.TEXTURE_3D||Q===s.TEXTURE_2D_ARRAY?e.texImage3D(Q,ct,K,J,q,y.depth,0,xt,Z,null):e.texImage2D(Q,ct,K,J,q,0,xt,Z,null)}e.bindFramebuffer(s.FRAMEBUFFER,R),gt(y)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,it,Q,P.__webglTexture,0,Se(y)):(Q===s.TEXTURE_2D||Q>=s.TEXTURE_CUBE_MAP_POSITIVE_X&&Q<=s.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&s.framebufferTexture2D(s.FRAMEBUFFER,it,Q,P.__webglTexture,ct),e.bindFramebuffer(s.FRAMEBUFFER,null)}function qt(R,y,z){if(s.bindRenderbuffer(s.RENDERBUFFER,R),y.depthBuffer){const it=y.depthTexture,Q=it&&it.isDepthTexture?it.type:null,ct=_(y.stencilBuffer,Q),xt=y.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;gt(y)?o.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,Se(y),ct,y.width,y.height):z?s.renderbufferStorageMultisample(s.RENDERBUFFER,Se(y),ct,y.width,y.height):s.renderbufferStorage(s.RENDERBUFFER,ct,y.width,y.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,xt,s.RENDERBUFFER,R)}else{const it=y.textures;for(let Q=0;Q<it.length;Q++){const ct=it[Q],xt=r.convert(ct.format,ct.colorSpace),Z=r.convert(ct.type),K=T(ct.internalFormat,xt,Z,ct.normalized,ct.colorSpace);gt(y)?o.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,Se(y),K,y.width,y.height):z?s.renderbufferStorageMultisample(s.RENDERBUFFER,Se(y),K,y.width,y.height):s.renderbufferStorage(s.RENDERBUFFER,K,y.width,y.height)}}s.bindRenderbuffer(s.RENDERBUFFER,null)}function Dt(R,y,z){const it=y.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(s.FRAMEBUFFER,R),!(y.depthTexture&&y.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");const Q=n.get(y.depthTexture);Q.__renderTarget=y;const ct=it?y.depthTexture.image[0]:y.depthTexture.image;(!Q.__webglTexture||ct.width!==y.width||ct.height!==y.height)&&(ct.width=y.width,ct.height=y.height,y.depthTexture.needsUpdate=!0),it?St(y.depthTexture,0):Mt(y.depthTexture,0);const xt=Q.__webglTexture,Z=Se(y),K=it?s.TEXTURE_CUBE_MAP_POSITIVE_X+z:s.TEXTURE_2D,dt=y.depthTexture.format===hi?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;if(y.depthTexture.format===di)gt(y)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,dt,K,xt,0,Z):s.framebufferTexture2D(s.FRAMEBUFFER,dt,K,xt,0);else if(y.depthTexture.format===hi)gt(y)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,dt,K,xt,0,Z):s.framebufferTexture2D(s.FRAMEBUFFER,dt,K,xt,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function ne(R){const y=n.get(R),z=R.isWebGLCubeRenderTarget===!0;if(y.__boundDepthTexture!==R.depthTexture){const it=R.depthTexture;if(y.__depthDisposeCallback&&y.__depthDisposeCallback(),it){const Q=()=>{delete y.__boundDepthTexture,delete y.__depthDisposeCallback,it.removeEventListener("dispose",Q)};it.addEventListener("dispose",Q),y.__depthDisposeCallback=Q}y.__boundDepthTexture=it}if(R.depthTexture&&!y.__autoAllocateDepthBuffer)if(z)for(let it=0;it<6;it++)Dt(y.__webglFramebuffer[it],R,it);else R.texture.mipmaps.length>0?Dt(y.__webglFramebuffer[0],R,0):Dt(y.__webglFramebuffer,R,0);else if(z){y.__webglDepthbuffer=[];for(let it=0;it<6;it++)if(e.bindFramebuffer(s.FRAMEBUFFER,y.__webglFramebuffer[it]),y.__webglDepthbuffer[it]===void 0)y.__webglDepthbuffer[it]=s.createRenderbuffer(),qt(y.__webglDepthbuffer[it],R,!1);else{const Q=R.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,ct=y.__webglDepthbuffer[it];s.bindRenderbuffer(s.RENDERBUFFER,ct),s.framebufferRenderbuffer(s.FRAMEBUFFER,Q,s.RENDERBUFFER,ct)}}else if(R.texture.mipmaps.length>0?e.bindFramebuffer(s.FRAMEBUFFER,y.__webglFramebuffer[0]):e.bindFramebuffer(s.FRAMEBUFFER,y.__webglFramebuffer),y.__webglDepthbuffer===void 0)y.__webglDepthbuffer=s.createRenderbuffer(),qt(y.__webglDepthbuffer,R,!1);else{const Q=R.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,ct=y.__webglDepthbuffer;s.bindRenderbuffer(s.RENDERBUFFER,ct),s.framebufferRenderbuffer(s.FRAMEBUFFER,Q,s.RENDERBUFFER,ct)}e.bindFramebuffer(s.FRAMEBUFFER,null)}function ie(R,y,z){const it=n.get(R);y!==void 0&&vt(it.__webglFramebuffer,R,R.texture,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,0),z!==void 0&&ne(R)}function de(R){const y=R.texture,z=n.get(R),it=n.get(y);R.addEventListener("dispose",O),U(R);const Q=R.textures,ct=R.isWebGLCubeRenderTarget===!0,xt=Q.length>1;if(xt||(it.__webglTexture===void 0&&(it.__webglTexture=s.createTexture()),it.__version=y.version,a.memory.textures++),ct){z.__webglFramebuffer=[];for(let Z=0;Z<6;Z++)if(y.mipmaps.length>0){z.__webglFramebuffer[Z]=[];for(let K=0;K<y.mipmaps.length;K++)z.__webglFramebuffer[Z][K]=s.createFramebuffer()}else z.__webglFramebuffer[Z]=s.createFramebuffer()}else{if(y.mipmaps.length>0){z.__webglFramebuffer=[];for(let Z=0;Z<y.mipmaps.length;Z++)z.__webglFramebuffer[Z]=s.createFramebuffer()}else z.__webglFramebuffer=s.createFramebuffer();if(xt)for(let Z=0,K=Q.length;Z<K;Z++){const dt=n.get(Q[Z]);dt.__webglTexture===void 0&&(dt.__webglTexture=s.createTexture(),a.memory.textures++)}if(R.samples>0&&gt(R)===!1){z.__webglMultisampledFramebuffer=s.createFramebuffer(),z.__webglColorRenderbuffer=[],e.bindFramebuffer(s.FRAMEBUFFER,z.__webglMultisampledFramebuffer);for(let Z=0;Z<Q.length;Z++){const K=Q[Z];z.__webglColorRenderbuffer[Z]=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,z.__webglColorRenderbuffer[Z]);const dt=r.convert(K.format,K.colorSpace),P=r.convert(K.type),J=T(K.internalFormat,dt,P,K.normalized,K.colorSpace,R.isXRRenderTarget===!0),q=Se(R);s.renderbufferStorageMultisample(s.RENDERBUFFER,q,J,R.width,R.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+Z,s.RENDERBUFFER,z.__webglColorRenderbuffer[Z])}s.bindRenderbuffer(s.RENDERBUFFER,null),R.depthBuffer&&(z.__webglDepthRenderbuffer=s.createRenderbuffer(),qt(z.__webglDepthRenderbuffer,R,!0)),e.bindFramebuffer(s.FRAMEBUFFER,null)}}if(ct){e.bindTexture(s.TEXTURE_CUBE_MAP,it.__webglTexture),Qt(s.TEXTURE_CUBE_MAP,y);for(let Z=0;Z<6;Z++)if(y.mipmaps.length>0)for(let K=0;K<y.mipmaps.length;K++)vt(z.__webglFramebuffer[Z][K],R,y,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+Z,K);else vt(z.__webglFramebuffer[Z],R,y,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+Z,0);w(y)?S(s.TEXTURE_CUBE_MAP):y.mipmaps.length>0&&s.texParameteri(s.TEXTURE_CUBE_MAP,s.TEXTURE_MAX_LEVEL,y.mipmaps.length-1),e.unbindTexture()}else if(xt){for(let Z=0,K=Q.length;Z<K;Z++){const dt=Q[Z],P=n.get(dt);let J=s.TEXTURE_2D;(R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(J=R.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),e.bindTexture(J,P.__webglTexture),Qt(J,dt),vt(z.__webglFramebuffer,R,dt,s.COLOR_ATTACHMENT0+Z,J,0),w(dt)&&S(J)}e.unbindTexture()}else{let Z=s.TEXTURE_2D;if((R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(Z=R.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),e.bindTexture(Z,it.__webglTexture),Qt(Z,y),y.mipmaps.length>0)for(let K=0;K<y.mipmaps.length;K++)vt(z.__webglFramebuffer[K],R,y,s.COLOR_ATTACHMENT0,Z,K);else vt(z.__webglFramebuffer,R,y,s.COLOR_ATTACHMENT0,Z,0);w(y)?S(Z):y.mipmaps.length>0&&s.texParameteri(Z,s.TEXTURE_MAX_LEVEL,y.mipmaps.length-1),e.unbindTexture()}R.depthBuffer&&ne(R)}function F(R){const y=R.textures;for(let z=0,it=y.length;z<it;z++){const Q=y[z];if(w(Q)&&Q.mipmapsAutoUpdate===!0){const ct=A(R),xt=n.get(Q).__webglTexture;e.bindTexture(ct,xt),S(ct),e.unbindTexture()}}}const Ue=[];function jt(R){if(R.samples>0){if(gt(R)===!1){const y=R.textures,z=R.width,it=R.height;let Q=s.COLOR_BUFFER_BIT;const ct=R.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,xt=n.get(R),Z=y.length>1;if(Z)for(let dt=0;dt<y.length;dt++)e.bindFramebuffer(s.FRAMEBUFFER,xt.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+dt,s.RENDERBUFFER,null),e.bindFramebuffer(s.FRAMEBUFFER,xt.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+dt,s.TEXTURE_2D,null,0);e.bindFramebuffer(s.READ_FRAMEBUFFER,xt.__webglMultisampledFramebuffer),R.texture.mipmaps.length>0?e.bindFramebuffer(s.DRAW_FRAMEBUFFER,xt.__webglFramebuffer[0]):e.bindFramebuffer(s.DRAW_FRAMEBUFFER,xt.__webglFramebuffer);for(let dt=0;dt<y.length;dt++){if(R.resolveDepthBuffer&&(R.depthBuffer&&(Q|=s.DEPTH_BUFFER_BIT),R.stencilBuffer&&R.resolveStencilBuffer&&(Q|=s.STENCIL_BUFFER_BIT)),Z){s.framebufferRenderbuffer(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,xt.__webglColorRenderbuffer[dt]);const P=n.get(y[dt]).__webglTexture;s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,P,0)}s.blitFramebuffer(0,0,z,it,0,0,z,it,Q,s.NEAREST),l===!0&&(Ue.length=0,Ue.push(s.COLOR_ATTACHMENT0+dt),R.depthBuffer&&R.storeMultisampledDepthBuffer===!1&&Ue.push(ct),s.invalidateFramebuffer(s.READ_FRAMEBUFFER,Ue))}if(e.bindFramebuffer(s.READ_FRAMEBUFFER,null),e.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),Z)for(let dt=0;dt<y.length;dt++){e.bindFramebuffer(s.FRAMEBUFFER,xt.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+dt,s.RENDERBUFFER,xt.__webglColorRenderbuffer[dt]);const P=n.get(y[dt]).__webglTexture;e.bindFramebuffer(s.FRAMEBUFFER,xt.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+dt,s.TEXTURE_2D,P,0)}e.bindFramebuffer(s.DRAW_FRAMEBUFFER,xt.__webglMultisampledFramebuffer)}else if(R.depthBuffer&&R.storeMultisampledDepthBuffer===!1&&l){const y=R.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,[y])}}}function Se(R){return Math.min(i.maxSamples,R.samples)}function gt(R){const y=n.get(R);return R.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&y.__useRenderToTexture!==!1}function Ie(R){const y=a.render.frame;h.get(R)!==y&&(h.set(R,y),R.update())}function Bt(R,y){const z=R.colorSpace,it=R.format,Q=R.type;return R.isCompressedTexture===!0||R.isVideoTexture===!0||z!==Lr&&z!==li&&(le.getTransfer(z)===ve?(it!==In||Q!==dn)&&Ht("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):ue("WebGLTextures: Unsupported texture color space:",z)),y}function Vt(R){return typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement?(c.width=R.naturalWidth||R.width,c.height=R.naturalHeight||R.height):typeof VideoFrame<"u"&&R instanceof VideoFrame?(c.width=R.displayWidth,c.height=R.displayHeight):(c.width=R.width,c.height=R.height),c}this.allocateTextureUnit=kt,this.resetTextureUnits=j,this.getTextureUnits=et,this.setTextureUnits=At,this.setTexture2D=Mt,this.setTexture2DArray=Rt,this.setTexture3D=Ft,this.setTextureCube=St,this.rebindTextures=ie,this.setupRenderTarget=de,this.updateRenderTargetMipmap=F,this.updateMultisampleRenderTarget=jt,this.setupDepthRenderbuffer=ne,this.setupFrameBufferTexture=vt,this.useMultisampledRTT=gt,this.dispose=G}function Rg(s,t){function e(n,i=li){let r;const a=le.getTransfer(i);if(n===dn)return s.UNSIGNED_BYTE;if(n===Do)return s.UNSIGNED_SHORT_4_4_4_4;if(n===No)return s.UNSIGNED_SHORT_5_5_5_1;if(n===Hc)return s.UNSIGNED_INT_5_9_9_9_REV;if(n===Vc)return s.UNSIGNED_INT_10F_11F_11F_REV;if(n===zc)return s.BYTE;if(n===Gc)return s.SHORT;if(n===Ds)return s.UNSIGNED_SHORT;if(n===Io)return s.INT;if(n===Un)return s.UNSIGNED_INT;if(n===En)return s.FLOAT;if(n===Fn)return s.HALF_FLOAT;if(n===Wc)return s.ALPHA;if(n===Xc)return s.RGB;if(n===In)return s.RGBA;if(n===di)return s.DEPTH_COMPONENT;if(n===hi)return s.DEPTH_STENCIL;if(n===Uo)return s.RED;if(n===Fo)return s.RED_INTEGER;if(n===wi)return s.RG;if(n===Oo)return s.RG_INTEGER;if(n===Bo)return s.RGBA_INTEGER;if(n===yr||n===br||n===wr||n===Er)if(a===ve)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===yr)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===br)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===wr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Er)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===yr)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===br)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===wr)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Er)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===qa||n===Ya||n===$a||n===Za)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===qa)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Ya)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===$a)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Za)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Ka||n===Ja||n===Qa||n===ja||n===to||n===Rr||n===eo)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Ka||n===Ja)return a===ve?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Qa)return a===ve?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===ja)return r.COMPRESSED_R11_EAC;if(n===to)return r.COMPRESSED_SIGNED_R11_EAC;if(n===Rr)return r.COMPRESSED_RG11_EAC;if(n===eo)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===no||n===io||n===so||n===ro||n===ao||n===oo||n===lo||n===co||n===ho||n===uo||n===fo||n===po||n===mo||n===go)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===no)return a===ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===io)return a===ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===so)return a===ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===ro)return a===ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===ao)return a===ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===oo)return a===ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===lo)return a===ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===co)return a===ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===ho)return a===ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===uo)return a===ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===fo)return a===ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===po)return a===ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===mo)return a===ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===go)return a===ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===xo||n===_o||n===vo)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===xo)return a===ve?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===_o)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===vo)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Mo||n===So||n===Cr||n===yo)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===Mo)return r.COMPRESSED_RED_RGTC1_EXT;if(n===So)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Cr)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===yo)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===ns?s.UNSIGNED_INT_24_8:s[n]!==void 0?s[n]:null}return{convert:e}}const Cg=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Pg=`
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

}`;class Lg{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){const n=new hh(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){const e=t.cameras[0].viewport,n=new Ti({vertexShader:Cg,fragmentShader:Pg,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new wt(new Me(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class Ig extends Ai{constructor(t,e){super();const n=this;let i=null,r=1,a=null,o="local-floor",l=1,c=null,h=null,u=null,d=null,f=null,m=null;const v=typeof XRWebGLBinding<"u",g=new Lg,p={},M=e.getContextAttributes();let w=null,S=null;const A=[],T=[],_=new rt;let E=null,U=null;const C=new mn;C.viewport=new Pe;const I=new mn;I.viewport=new Pe;const O=[C,I],V=new Hd;let D=null,G=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function($){let Mt=A[$];return Mt===void 0&&(Mt=new ua,A[$]=Mt),Mt.getTargetRaySpace()},this.getControllerGrip=function($){let Mt=A[$];return Mt===void 0&&(Mt=new ua,A[$]=Mt),Mt.getGripSpace()},this.getHand=function($){let Mt=A[$];return Mt===void 0&&(Mt=new ua,A[$]=Mt),Mt.getHandSpace()};function Y($){const Mt=T.indexOf($.inputSource);if(Mt===-1)return;const Rt=A[Mt];Rt!==void 0&&(Rt.update($.inputSource,$.frame,c||a),Rt.dispatchEvent({type:$.type,data:$.inputSource}))}function B(){i.removeEventListener("select",Y),i.removeEventListener("selectstart",Y),i.removeEventListener("selectend",Y),i.removeEventListener("squeeze",Y),i.removeEventListener("squeezestart",Y),i.removeEventListener("squeezeend",Y),i.removeEventListener("end",B),i.removeEventListener("inputsourceschange",nt);for(let $=0;$<A.length;$++){const Mt=T[$];Mt!==null&&(T[$]=null,A[$].disconnect(Mt))}D=null,G=null,g.reset();for(const $ in p)delete p[$];if(t.setRenderTarget(w),f=null,d=null,u=null,i=null,S=null,kt.stop(),n.isPresenting=!1,t.setPixelRatio(E),t.setSize(_.width,_.height,!1),U!==null){const $=U.camera;$.fov=U.fov,$.zoom=U.zoom,$.updateProjectionMatrix(),U=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function($){r=$,n.isPresenting===!0&&Ht("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function($){o=$,n.isPresenting===!0&&Ht("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function($){c=$},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return u===null&&v&&(u=new XRWebGLBinding(i,e)),u},this.getFrame=function(){return m},this.getSession=function(){return i},this.setSession=async function($){if(i=$,i!==null){if(w=t.getRenderTarget(),i.addEventListener("select",Y),i.addEventListener("selectstart",Y),i.addEventListener("selectend",Y),i.addEventListener("squeeze",Y),i.addEventListener("squeezestart",Y),i.addEventListener("squeezeend",Y),i.addEventListener("end",B),i.addEventListener("inputsourceschange",nt),M.xrCompatible!==!0&&await e.makeXRCompatible(),E=t.getPixelRatio(),t.getSize(_),v&&"createProjectionLayer"in XRWebGLBinding.prototype){let Rt=null,Ft=null,St=null;M.depth&&(St=M.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,Rt=M.stencil?hi:di,Ft=M.stencil?ns:Un);const Ot={colorFormat:e.RGBA8,depthFormat:St,scaleFactor:r};u=this.getBinding(),d=u.createProjectionLayer(Ot),i.updateRenderState({layers:[d]}),t.setPixelRatio(1),t.setSize(d.textureWidth,d.textureHeight,!1),S=new Nn(d.textureWidth,d.textureHeight,{format:In,type:dn,depthTexture:new is(d.textureWidth,d.textureHeight,Ft,void 0,void 0,void 0,void 0,void 0,void 0,Rt),stencilBuffer:M.stencil,colorSpace:t.outputColorSpace,samples:M.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{const Rt={antialias:M.antialias,alpha:!0,depth:M.depth,stencil:M.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(i,e,Rt),i.updateRenderState({baseLayer:f}),t.setPixelRatio(1),t.setSize(f.framebufferWidth,f.framebufferHeight,!1),S=new Nn(f.framebufferWidth,f.framebufferHeight,{format:In,type:dn,colorSpace:t.outputColorSpace,stencilBuffer:M.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}S.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await i.requestReferenceSpace(o),kt.setContext(i),kt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function nt($){for(let Mt=0;Mt<$.removed.length;Mt++){const Rt=$.removed[Mt],Ft=T.indexOf(Rt);Ft>=0&&(T[Ft]=null,A[Ft].disconnect(Rt))}for(let Mt=0;Mt<$.added.length;Mt++){const Rt=$.added[Mt];let Ft=T.indexOf(Rt);if(Ft===-1){for(let Ot=0;Ot<A.length;Ot++)if(Ot>=T.length){T.push(Rt),Ft=Ot;break}else if(T[Ot]===null){T[Ot]=Rt,Ft=Ot;break}if(Ft===-1)break}const St=A[Ft];St&&St.connect(Rt)}}function X($,Mt){Mt===null?$.matrixWorld.copy($.matrix):$.matrixWorld.multiplyMatrices(Mt.matrixWorld,$.matrix),$.matrixWorldInverse.copy($.matrixWorld).invert()}this.updateCamera=function($){if(i===null)return;let Mt=$.near,Rt=$.far;g.texture!==null&&(g.depthNear>0&&(Mt=g.depthNear),g.depthFar>0&&(Rt=g.depthFar)),V.near=I.near=C.near=Mt,V.far=I.far=C.far=Rt,(D!==V.near||G!==V.far)&&(i.updateRenderState({depthNear:V.near,depthFar:V.far}),D=V.near,G=V.far),V.layers.mask=$.layers.mask|6,C.layers.mask=V.layers.mask&-5,I.layers.mask=V.layers.mask&-3;const Ft=$.parent,St=V.cameras;X(V,Ft);for(let Ot=0;Ot<St.length;Ot++)X(St[Ot],Ft);V.projectionMatrix.copy(C.projectionMatrix),V.projectionMatrixInverse.copy(C.projectionMatrixInverse),U===null&&$.isPerspectiveCamera&&(U={camera:$,fov:$.fov,zoom:$.zoom}),j($,V,Ft)};function j($,Mt,Rt){Rt===null?$.matrix.copy(Mt.matrixWorld):($.matrix.copy(Rt.matrixWorld),$.matrix.invert(),$.matrix.multiply(Mt.matrixWorld)),$.matrix.decompose($.position,$.quaternion,$.scale),$.updateMatrixWorld(!0),$.projectionMatrix.copy(Mt.projectionMatrix),$.projectionMatrixInverse.copy(Mt.projectionMatrixInverse),$.isPerspectiveCamera&&($.fov=bo*2*Math.atan(1/$.projectionMatrix.elements[5]),$.zoom=1)}this.getCamera=function(){return V},this.getFoveation=function(){if(!(d===null&&f===null))return l},this.setFoveation=function($){l=$,d!==null&&(d.fixedFoveation=$),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=$)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(V)},this.getCameraTexture=function($){return p[$]};let et=null;function At($,Mt){if(h=Mt.getViewerPose(c||a),m=Mt,h!==null){const Rt=h.views;f!==null&&(t.setRenderTargetFramebuffer(S,f.framebuffer),t.setRenderTarget(S));let Ft=!1;Rt.length!==V.cameras.length&&(V.cameras.length=0,Ft=!0);for(let zt=0;zt<Rt.length;zt++){const Qt=Rt[zt];let ee=null;if(f!==null)ee=f.getViewport(Qt);else{const ut=u.getViewSubImage(d,Qt);ee=ut.viewport,zt===0&&(t.setRenderTargetTextures(S,ut.colorTexture,ut.depthStencilTexture),t.setRenderTarget(S))}let tt=O[zt];tt===void 0&&(tt=new mn,tt.layers.enable(zt),tt.viewport=new Pe,O[zt]=tt),tt.matrix.fromArray(Qt.transform.matrix),tt.matrix.decompose(tt.position,tt.quaternion,tt.scale),tt.projectionMatrix.fromArray(Qt.projectionMatrix),tt.projectionMatrixInverse.copy(tt.projectionMatrix).invert(),tt.viewport.set(ee.x,ee.y,ee.width,ee.height),zt===0&&(V.matrix.copy(tt.matrix),V.matrix.decompose(V.position,V.quaternion,V.scale)),Ft===!0&&V.cameras.push(tt)}const St=i.enabledFeatures;if(St&&St.includes("depth-sensing")&&i.depthUsage=="gpu-optimized"&&v){u=n.getBinding();const zt=u.getDepthInformation(Rt[0]);zt&&zt.isValid&&zt.texture&&g.init(zt,i.renderState)}if(St&&St.includes("camera-access")&&v){t.state.unbindTexture(),u=n.getBinding();for(let zt=0;zt<Rt.length;zt++){const Qt=Rt[zt].camera;if(Qt){let ee=p[Qt];ee||(ee=new hh,p[Qt]=ee);const tt=u.getCameraImage(Qt);ee.sourceTexture=tt}}}}for(let Rt=0;Rt<A.length;Rt++){const Ft=T[Rt],St=A[Rt];Ft!==null&&St!==void 0&&St.update(Ft,Mt,c||a)}et&&et($,Mt),Mt.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:Mt}),m=null}const kt=new Th;kt.setAnimationLoop(At),this.setAnimationLoop=function($){et=$},this.dispose=function(){}}}const Dg=new xe,Fh=new Wt;Fh.set(-1,0,0,0,1,0,0,0,1);function Ng(s,t){function e(g,p){g.matrixAutoUpdate===!0&&g.updateMatrix(),p.value.copy(g.matrix)}function n(g,p){p.color.getRGB(g.fogColor.value,yh(s)),p.isFog?(g.fogNear.value=p.near,g.fogFar.value=p.far):p.isFogExp2&&(g.fogDensity.value=p.density)}function i(g,p,M,w,S){p.isNodeMaterial?p.uniformsNeedUpdate=!1:p.isMeshBasicMaterial?r(g,p):p.isMeshLambertMaterial?(r(g,p),p.envMap&&(g.envMapIntensity.value=p.envMapIntensity)):p.isMeshToonMaterial?(r(g,p),u(g,p)):p.isMeshPhongMaterial?(r(g,p),h(g,p),p.envMap&&(g.envMapIntensity.value=p.envMapIntensity)):p.isMeshStandardMaterial?(r(g,p),d(g,p),p.isMeshPhysicalMaterial&&f(g,p,S)):p.isMeshMatcapMaterial?(r(g,p),m(g,p)):p.isMeshDepthMaterial?r(g,p):p.isMeshDistanceMaterial?(r(g,p),v(g,p)):p.isMeshNormalMaterial?r(g,p):p.isLineBasicMaterial?(a(g,p),p.isLineDashedMaterial&&o(g,p)):p.isPointsMaterial?l(g,p,M,w):p.isSpriteMaterial?c(g,p):p.isShadowMaterial?(g.color.value.copy(p.color),g.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(g,p){g.opacity.value=p.opacity,p.color&&g.diffuse.value.copy(p.color),p.emissive&&g.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(g.map.value=p.map,e(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,e(p.alphaMap,g.alphaMapTransform)),p.bumpMap&&(g.bumpMap.value=p.bumpMap,e(p.bumpMap,g.bumpMapTransform),g.bumpScale.value=p.bumpScale,p.side===cn&&(g.bumpScale.value*=-1)),p.normalMap&&(g.normalMap.value=p.normalMap,e(p.normalMap,g.normalMapTransform),g.normalScale.value.copy(p.normalScale),p.side===cn&&g.normalScale.value.negate()),p.displacementMap&&(g.displacementMap.value=p.displacementMap,e(p.displacementMap,g.displacementMapTransform),g.displacementScale.value=p.displacementScale,g.displacementBias.value=p.displacementBias),p.emissiveMap&&(g.emissiveMap.value=p.emissiveMap,e(p.emissiveMap,g.emissiveMapTransform)),p.specularMap&&(g.specularMap.value=p.specularMap,e(p.specularMap,g.specularMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest);const M=t.get(p),w=M.envMap,S=M.envMapRotation;w&&(g.envMap.value=w,g.envMapRotation.value.setFromMatrix4(Dg.makeRotationFromEuler(S)).transpose(),w.isCubeTexture&&w.isRenderTargetTexture===!1&&g.envMapRotation.value.premultiply(Fh),g.reflectivity.value=p.reflectivity,g.ior.value=p.ior,g.refractionRatio.value=p.refractionRatio),p.lightMap&&(g.lightMap.value=p.lightMap,g.lightMapIntensity.value=p.lightMapIntensity,e(p.lightMap,g.lightMapTransform)),p.aoMap&&(g.aoMap.value=p.aoMap,g.aoMapIntensity.value=p.aoMapIntensity,e(p.aoMap,g.aoMapTransform))}function a(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,p.map&&(g.map.value=p.map,e(p.map,g.mapTransform))}function o(g,p){g.dashSize.value=p.dashSize,g.totalSize.value=p.dashSize+p.gapSize,g.scale.value=p.scale}function l(g,p,M,w){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.size.value=p.size*M,g.scale.value=w*.5,p.map&&(g.map.value=p.map,e(p.map,g.uvTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,e(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function c(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.rotation.value=p.rotation,p.map&&(g.map.value=p.map,e(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,e(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function h(g,p){g.specular.value.copy(p.specular),g.shininess.value=Math.max(p.shininess,1e-4)}function u(g,p){p.gradientMap&&(g.gradientMap.value=p.gradientMap)}function d(g,p){g.metalness.value=p.metalness,p.metalnessMap&&(g.metalnessMap.value=p.metalnessMap,e(p.metalnessMap,g.metalnessMapTransform)),g.roughness.value=p.roughness,p.roughnessMap&&(g.roughnessMap.value=p.roughnessMap,e(p.roughnessMap,g.roughnessMapTransform)),p.envMap&&(g.envMapIntensity.value=p.envMapIntensity)}function f(g,p,M){g.ior.value=p.ior,p.diffuseRoughness>0&&(g.diffuseRoughness.value=p.diffuseRoughness,p.diffuseRoughnessMap&&(g.diffuseRoughnessMap.value=p.diffuseRoughnessMap,e(p.diffuseRoughnessMap,g.diffuseRoughnessMapTransform))),p.sheen>0&&(g.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),g.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(g.sheenColorMap.value=p.sheenColorMap,e(p.sheenColorMap,g.sheenColorMapTransform)),p.sheenRoughnessMap&&(g.sheenRoughnessMap.value=p.sheenRoughnessMap,e(p.sheenRoughnessMap,g.sheenRoughnessMapTransform))),p.clearcoat>0&&(g.clearcoat.value=p.clearcoat,g.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(g.clearcoatMap.value=p.clearcoatMap,e(p.clearcoatMap,g.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,e(p.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(g.clearcoatNormalMap.value=p.clearcoatNormalMap,e(p.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===cn&&g.clearcoatNormalScale.value.negate())),p.dispersion>0&&(g.dispersion.value=p.dispersion),p.retroreflectivity>0&&(g.retroreflectivity.value=p.retroreflectivity),p.iridescence>0&&(g.iridescence.value=p.iridescence,g.iridescenceIOR.value=p.iridescenceIOR,g.iridescenceThicknessMinimum.value=p.iridescenceThicknessMinimum,g.iridescenceThicknessMaximum.value=p.iridescenceThicknessMaximum,p.iridescenceMap&&(g.iridescenceMap.value=p.iridescenceMap,e(p.iridescenceMap,g.iridescenceMapTransform)),p.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=p.iridescenceThicknessMap,e(p.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),p.transmission>0&&(g.transmission.value=p.transmission,g.transmissionSamplerMap.value=M.texture,g.transmissionSamplerSize.value.set(M.width,M.height),p.transmissionMap&&(g.transmissionMap.value=p.transmissionMap,e(p.transmissionMap,g.transmissionMapTransform)),g.thickness.value=p.thickness,p.thicknessMap&&(g.thicknessMap.value=p.thicknessMap,e(p.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=p.attenuationDistance,g.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(g.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(g.anisotropyMap.value=p.anisotropyMap,e(p.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=p.specularIntensity,g.specularColor.value.copy(p.specularColor),p.specularColorMap&&(g.specularColorMap.value=p.specularColorMap,e(p.specularColorMap,g.specularColorMapTransform)),p.specularIntensityMap&&(g.specularIntensityMap.value=p.specularIntensityMap,e(p.specularIntensityMap,g.specularIntensityMapTransform))}function m(g,p){p.matcap&&(g.matcap.value=p.matcap)}function v(g,p){const M=t.get(p).light;g.referencePosition.value.setFromMatrixPosition(M.matrixWorld),g.nearDistance.value=M.shadow.camera.near,g.farDistance.value=M.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:i}}function Ug(s,t,e,n){let i={},r={};function a(M,w){const S=w.program;n.uniformBlockBinding(M,S,i[M.id])}function o(M,w){let S=i[M.id];S===void 0&&(m(M),S=l(M),i[M.id]=S,M.addEventListener("dispose",g));const A=w.program;n.updateUBOMapping(M,A);const T=t.render.frame;r[M.id]!==T&&(c(M),r[M.id]=T)}function l(M){const w=s.createBuffer(),S=M.__size,A=M.usage;return s.bindBuffer(s.UNIFORM_BUFFER,w),s.bufferData(s.UNIFORM_BUFFER,S,A),s.bindBuffer(s.UNIFORM_BUFFER,null),w}function c(M){const w=i[M.id],S=M.uniforms,A=M.__cache;s.bindBuffer(s.UNIFORM_BUFFER,w);for(let T=0,_=S.length;T<_;T++){const E=S[T];if(Array.isArray(E))for(let U=0,C=E.length;U<C;U++)h(E[U],T,U,A);else h(E,T,0,A)}s.bindBuffer(s.UNIFORM_BUFFER,null)}function h(M,w,S,A){if(d(M,w,S,A)===!0){const T=M.__offset,_=M.value;if(Array.isArray(_)){let E=0;for(let U=0;U<_.length;U++){const C=_[U],I=v(C,!0);u(C,M.__data,E),E+=I.storage/Float32Array.BYTES_PER_ELEMENT}}else u(_,M.__data,0);s.bufferSubData(s.UNIFORM_BUFFER,T,M.__data)}}function u(M,w,S){typeof M=="number"||typeof M=="boolean"?w[S]=M:M.isMatrix3?(w[S]=M.elements[0],w[S+1]=M.elements[1],w[S+2]=M.elements[2],w[S+3]=0,w[S+4]=M.elements[3],w[S+5]=M.elements[4],w[S+6]=M.elements[5],w[S+7]=0,w[S+8]=M.elements[6],w[S+9]=M.elements[7],w[S+10]=M.elements[8],w[S+11]=0):ArrayBuffer.isView(M)?w.set(M.subarray(0,w.length-S),S):M.toArray(w,S)}function d(M,w,S,A){const T=M.value,_=w+"_"+S;if(Array.isArray(T)){A[_]===void 0&&(A[_]=[]);const E=A[_];let U=!1;for(let C=0;C<T.length;C++)f(T[C],E,C)===!0&&(U=!0);return U}return f(T,A,_)}function f(M,w,S){if(w[S]===void 0)return typeof M=="number"||typeof M=="boolean"?w[S]=M:ArrayBuffer.isView(M)?w[S]=M.slice():w[S]=M.clone(),!0;{const A=w[S];if(typeof M=="number"||typeof M=="boolean"){if(A!==M)return w[S]=M,!0}else{if(ArrayBuffer.isView(M))return!0;if(A.equals(M)===!1)return A.copy(M),!0}}return!1}function m(M){const w=M.uniforms;let S=0;const A=16;for(let _=0,E=w.length;_<E;_++){const U=Array.isArray(w[_])?w[_]:[w[_]];for(let C=0,I=U.length;C<I;C++){const O=U[C],V=Array.isArray(O.value)?O.value:[O.value],D=Array.isArray(w[_])||Array.isArray(O.value);let G=S;for(let B=0,nt=V.length;B<nt;B++){const X=V[B],j=v(X,D),et=S%A,At=et%j.boundary,kt=et+At;S+=At,kt!==0&&A-kt<j.storage&&(S+=A-kt),B===0&&(G=S),S+=j.storage}const Y=O.type==="int"?Int32Array:O.type==="uint"?Uint32Array:Float32Array;O.__data=new Y((S-G)/Float32Array.BYTES_PER_ELEMENT),O.__offset=G}}const T=S%A;return T>0&&(S+=A-T),M.__size=S,M.__cache={},this}function v(M,w){const S={boundary:0,storage:0};return typeof M=="number"||typeof M=="boolean"?(S.boundary=4,S.storage=4):M.isVector2?(S.boundary=8,S.storage=8):M.isVector3||M.isColor?(S.boundary=16,S.storage=12):M.isVector4?(S.boundary=16,S.storage=16):M.isMatrix3?(S.boundary=16,S.storage=48):M.isMatrix4?(S.boundary=16,S.storage=64):M.isTexture?Ht("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(M)?(S.boundary=16,S.storage=M.byteLength):Ht("WebGLRenderer: Unsupported uniform value type.",M),w===!0&&(S.boundary=16,S.storage=Math.ceil(S.storage/16)*16),S}function g(M){const w=M.target;w.removeEventListener("dispose",g),s.deleteBuffer(i[w.id]),delete i[w.id],delete r[w.id]}function p(){for(const M in i)s.deleteBuffer(i[M]);i={},r={}}return{bind:a,update:o,dispose:p}}const Fg=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]);let Rn=null;function Og(){return Rn===null&&(Rn=new ah(Fg,16,16,wi,Fn),Rn.name="DFG_LUT",Rn.minFilter=ln,Rn.magFilter=ln,Rn.wrapS=$n,Rn.wrapT=$n,Rn.generateMipmaps=!1,Rn.needsUpdate=!0),Rn}class Bg{constructor(t={}){const{canvas:e=wu(),context:n=null,depth:i=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:d=!1,outputBufferType:f=dn}=t;this.isWebGLRenderer=!0;let m;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");m=n.getContextAttributes().alpha}else m=a;const v=f,g=new Set([Bo,Oo,Fo]),p=new Set([dn,Un,Ds,ns,Do,No]),M=new Uint32Array(4),w=new Int32Array(4),S={textures:[],min:[],max:[],resolution:[]};let A=null,T=null;const _=[],E=[];let U=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Kn,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const C=this;let I=!1,O=null,V=null,D=null,G=null;this._outputColorSpace=be;let Y=0,B=0,nt=null,X=-1,j=null;const et=new Pe,At=new Pe;let kt=null;const $=new Gt(0);let Mt=0,Rt=e.width,Ft=e.height,St=1,Ot=null,Ee=null;const zt=new Pe(0,0,Rt,Ft),Qt=new Pe(0,0,Rt,Ft);let ee=!1;const tt=new Us,ut=new Go;let lt=!1,Tt=!1;const vt=new xe,qt=new L,Dt=new Pe,ne={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let ie=!1;function de(){return nt===null?St:1}let F=n;function Ue(b,N){return e.getContext(b,N)}let jt,Se,gt,Ie,Bt,Vt,R,y,z,it,Q,ct,xt,Z,K,dt,P,J,q,ft,ot,ht,Nt;try{const b={alpha:!0,depth:i,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${Po}`),e.addEventListener("webglcontextlost",Ut,!1),e.addEventListener("webglcontextrestored",$t,!1),e.addEventListener("webglcontextcreationerror",yt,!1),F===null){const N="webgl2";if(F=Ue(N,b),F===null)throw Ue(N)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Kt()}catch(b){throw e.removeEventListener("webglcontextlost",Ut,!1),e.removeEventListener("webglcontextrestored",$t,!1),e.removeEventListener("webglcontextcreationerror",yt,!1),ue("WebGLRenderer: "+b.message),b}function Kt(){jt=new G0(F),jt.init(),ot=new Rg(F,jt),Se=new P0(F,jt,t,ot),gt=new Tg(F,jt),Se.reversedDepthBuffer&&d&&gt.buffers.depth.setReversed(!0),V=F.createFramebuffer(),D=F.createFramebuffer(),G=F.createFramebuffer(),Ie=new W0(F),Bt=new dg,Vt=new Ag(F,jt,gt,Bt,Se,ot,Ie),R=new z0(C),y=new Xd(F),ht=new R0(F,y),z=new H0(F,y,Ie,ht),it=new q0(F,z,y,ht,Ie),J=new X0(F,Se,Vt),K=new L0(Bt),Q=new ug(C,R,jt,Se,ht,K),ct=new Ng(C,Bt),xt=new pg,Z=new Mg(jt),P=new A0(C,R,gt,it,m,l),dt=new Eg(C,it,Se),Nt=new Ug(F,Ie,Se,gt),q=new C0(F,jt,Ie),ft=new V0(F,jt,Ie),Ie.programs=Q.programs,C.capabilities=Se,C.extensions=jt,C.properties=Bt,C.renderLists=xt,C.shadowMap=dt,C.state=gt,C.info=Ie}v!==dn&&(U=new $0(v,e.width,e.height,o,i,r));const st=new Ig(C,F);this.xr=st,this.getContext=function(){return F},this.getContextAttributes=function(){return F.getContextAttributes()},this.forceContextLoss=function(){const b=jt.get("WEBGL_lose_context");b&&b.loseContext()},this.forceContextRestore=function(){const b=jt.get("WEBGL_lose_context");b&&b.restoreContext()},this.getPixelRatio=function(){return St},this.setPixelRatio=function(b){b!==void 0&&(St=b,this.setSize(Rt,Ft,!1))},this.getSize=function(b){return b.set(Rt,Ft)},this.setSize=function(b,N,W=!0){if(st.isPresenting){Ht("WebGLRenderer: Can't change size while VR device is presenting.");return}Rt=b,Ft=N,e.width=Math.floor(b*St),e.height=Math.floor(N*St),W===!0&&(e.style.width=b+"px",e.style.height=N+"px"),U!==null&&U.setSize(e.width,e.height),this.setViewport(0,0,b,N)},this.getDrawingBufferSize=function(b){return b.set(Rt*St,Ft*St).floor()},this.setDrawingBufferSize=function(b,N,W){Rt=b,Ft=N,St=W,e.width=Math.floor(b*W),e.height=Math.floor(N*W),this.setViewport(0,0,b,N)},this.setEffects=function(b){if(v===dn){ue("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(b){for(let N=0;N<b.length;N++)if(b[N].isOutputPass===!0){Ht("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}U.setEffects(b||[])},this.getCurrentViewport=function(b){return b.copy(et)},this.getViewport=function(b){return b.copy(zt)},this.setViewport=function(b,N,W,k){b.isVector4?zt.set(b.x,b.y,b.z,b.w):zt.set(b,N,W,k),gt.viewport(et.copy(zt).multiplyScalar(de()).round())},this.getScissor=function(b){return b.copy(Qt)},this.setScissor=function(b,N,W,k){b.isVector4?Qt.set(b.x,b.y,b.z,b.w):Qt.set(b,N,W,k),gt.scissor(At.copy(Qt).multiplyScalar(de()).round())},this.getScissorTest=function(){return ee},this.setScissorTest=function(b){gt.setScissorTest(ee=b)},this.setOpaqueSort=function(b){Ot=b},this.setTransparentSort=function(b){Ee=b},this.getClearColor=function(b){return b.copy(P.getClearColor())},this.setClearColor=function(){P.setClearColor(...arguments)},this.getClearAlpha=function(){return P.getClearAlpha()},this.setClearAlpha=function(){P.setClearAlpha(...arguments)},this.clear=function(b=!0,N=!0,W=!0){let k=0;if(b){let H=!1;if(nt!==null){const _t=nt.texture.format;H=g.has(_t)}if(H){const _t=nt.texture.type,Ct=p.has(_t),pt=P.getClearColor(),Et=P.getClearAlpha(),It=pt.r,Xt=pt.g,se=pt.b;Ct?(M[0]=It,M[1]=Xt,M[2]=se,M[3]=Et,F.clearBufferuiv(F.COLOR,0,M)):(w[0]=It,w[1]=Xt,w[2]=se,w[3]=Et,F.clearBufferiv(F.COLOR,0,w))}else k|=F.COLOR_BUFFER_BIT}N&&(k|=F.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),W&&(k|=F.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),k!==0&&F.clear(k)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(b){b.setRenderer(this),O=b},this.dispose=function(){e.removeEventListener("webglcontextlost",Ut,!1),e.removeEventListener("webglcontextrestored",$t,!1),e.removeEventListener("webglcontextcreationerror",yt,!1),P.dispose(),xt.dispose(),Z.dispose(),Vt.dispose(),Bt.dispose(),R.dispose(),it.dispose(),z.dispose(),ht.dispose(),Nt.dispose(),Q.dispose(),st.dispose(),st.removeEventListener("sessionstart",ol),st.removeEventListener("sessionend",ll),gi.stop()};function Ut(b){b.preventDefault(),Nr("WebGLRenderer: Context Lost."),I=!0}function $t(){Nr("WebGLRenderer: Context Restored."),I=!1;const b=Ie.autoReset,N=dt.enabled,W=dt.autoUpdate,k=dt.needsUpdate,H=dt.type;Kt(),Ie.autoReset=b,dt.enabled=N,dt.autoUpdate=W,dt.needsUpdate=k,dt.type=H}function yt(b){ue("WebGLRenderer: A WebGL context could not be created. Reason: ",b.statusMessage)}function _e(b){const N=b.target;N.removeEventListener("dispose",_e),Ve(N)}function Ve(b){Qn(b),Bt.remove(b)}function Qn(b){const N=Bt.get(b).programs;N!==void 0&&(N.forEach(function(W){Q.releaseProgram(W)}),b.isShaderMaterial&&Q.releaseShaderCache(b))}this.renderBufferDirect=function(b,N,W,k,H,_t){N===null&&(N=ne);const Ct=H.isMesh&&H.matrixWorld.determinantAffine()<0,pt=Hh(b,N,W,k,H);gt.setMaterial(k,Ct);let Et=W.index,It=1;if(k.wireframe===!0){if(Et=z.getWireframeAttribute(W),Et===void 0)return;It=2}const Xt=W.drawRange,se=W.attributes.position;let Pt=Xt.start*It,re=(Xt.start+Xt.count)*It;_t!==null&&(Pt=Math.max(Pt,_t.start*It),re=Math.min(re,(_t.start+_t.count)*It)),Et!==null?(Pt=Math.max(Pt,0),re=Math.min(re,Et.count)):se!=null&&(Pt=Math.max(Pt,0),re=Math.min(re,se.count));const Fe=re-Pt;if(Fe<0||Fe===1/0)return;ht.setup(H,k,pt,W,Et);let we,ye=q;if(Et!==null&&(we=y.get(Et),ye=ft,ye.setIndex(we)),H.isMesh)k.wireframe===!0?(gt.setLineWidth(k.wireframeLinewidth*de()),ye.setMode(F.LINES)):ye.setMode(F.TRIANGLES);else if(H.isLine){let Ze=k.linewidth;Ze===void 0&&(Ze=1),gt.setLineWidth(Ze*de()),H.isLineSegments?ye.setMode(F.LINES):H.isLineLoop?ye.setMode(F.LINE_LOOP):ye.setMode(F.LINE_STRIP)}else H.isPoints?ye.setMode(F.POINTS):H.isSprite&&ye.setMode(F.TRIANGLES);if(H.isBatchedMesh)if(jt.get("WEBGL_multi_draw"))ye.renderMultiDraw(H._multiDrawStarts,H._multiDrawCounts,H._multiDrawCount);else{const Ze=H._multiDrawStarts,Lt=H._multiDrawCounts,tn=H._multiDrawCount,fe=Et?y.get(Et).bytesPerElement:1,xi=Bt.get(k).currentProgram.getUniforms();for(let Ke=0;Ke<tn;Ke++)xi.setValue(F,"_gl_DrawID",Ke),ye.render(Ze[Ke]/fe,Lt[Ke])}else if(H.isInstancedMesh)ye.renderInstances(Pt,Fe,H.count);else if(W.isInstancedBufferGeometry){const Ze=W._maxInstanceCount!==void 0?W._maxInstanceCount:1/0,Lt=Math.min(W.instanceCount,Ze);ye.renderInstances(Pt,Fe,Lt)}else ye.render(Pt,Fe)};function al(b,N,W,k){O!==null&&b.isNodeMaterial&&O.setObject(k,b),lt===!0&&K.setState(b,W,!1),b.transparent===!0&&b.side===on&&b.forceSinglePass===!1?(b.side=cn,b.needsUpdate=!0,ls(b,N,k),b.side=bi,b.needsUpdate=!0,ls(b,N,k),b.side=on):ls(b,N,k)}this.compile=function(b,N,W=null){W===null&&(W=b),O!==null&&O.renderStart(b,N,W),T=Z.get(W),T.init(N),E.push(T),W.traverseVisible(function(H){H.isLight&&H.layers.test(N.layers)&&(T.pushLight(H),H.castShadow&&T.pushShadow(H))}),b!==W&&b.traverseVisible(function(H){H.isLight&&H.layers.test(N.layers)&&(T.pushLight(H),H.castShadow&&T.pushShadow(H))}),T.setupLights(),O!==null&&O.updateLights(T.state.lightsArray),Tt=this.localClippingEnabled,lt=K.init(this.clippingPlanes,Tt),lt===!0&&K.setGlobalState(this.clippingPlanes,N),O!==null&&dt.render(T.state.shadowsArray,W,N);const k=new Set;return b.traverse(function(H){if(!(H.isMesh||H.isPoints||H.isLine||H.isSprite))return;const _t=H.material;if(_t)if(Array.isArray(_t))for(let Ct=0;Ct<_t.length;Ct++){const pt=_t[Ct];al(pt,W,N,H),k.add(pt)}else al(_t,W,N,H),k.add(_t)}),T=E.pop(),O!==null&&O.renderEnd(),k},this.compileAsync=function(b,N,W=null){const k=this.compile(b,N,W);return new Promise(H=>{function _t(){if(k.forEach(function(Ct){const Et=Bt.get(Ct).currentProgram;(Et===void 0||Et.isReady())&&k.delete(Ct)}),k.size===0){H(b);return}setTimeout(_t,10)}jt.get("KHR_parallel_shader_compile")!==null?_t():setTimeout(_t,10)})};let Qr=null;function zh(b){Qr&&Qr(b)}function ol(){gi.stop()}function ll(){gi.start()}const gi=new Th;gi.setAnimationLoop(zh),typeof self<"u"&&gi.setContext(self),this.setAnimationLoop=function(b){Qr=b,st.setAnimationLoop(b),b===null?gi.stop():gi.start()},st.addEventListener("sessionstart",ol),st.addEventListener("sessionend",ll),this.render=function(b,N){if(N!==void 0&&N.isCamera!==!0){ue("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(I===!0)return;O!==null&&O.renderStart(b,N);const W=st.enabled===!0&&st.isPresenting===!0,k=U!==null&&(nt===null||W)&&U.begin(C,nt);if(b.matrixWorldAutoUpdate===!0&&b.updateMatrixWorld(),N.parent===null&&N.matrixWorldAutoUpdate===!0&&N.updateMatrixWorld(),st.enabled===!0&&st.isPresenting===!0&&(U===null||U.isCompositing()===!1)&&(st.cameraAutoUpdate===!0&&st.updateCamera(N),N=st.getCamera()),b.isScene===!0&&b.onBeforeRender(C,b,N,nt),T=Z.get(b,E.length),T.init(N),T.state.textureUnits=Vt.getTextureUnits(),E.push(T),vt.multiplyMatrices(N.projectionMatrix,N.matrixWorldInverse),N.isArrayCamera?ut.setFromArrayCamera(N):tt.setFromProjectionMatrix(vt,Tn,N.reversedDepth),Tt=this.localClippingEnabled,lt=K.init(this.clippingPlanes,Tt),A=xt.get(b,_.length),A.init(),_.push(A),this.info.render.frame++,st.enabled===!0&&st.isPresenting===!0){const Ct=C.xr.getDepthSensingMesh();Ct!==null&&jr(Ct,N,-1/0,C.sortObjects)}jr(b,N,0,C.sortObjects),A.finish(),O!==null&&O.updateLights(T.state.lightsArray),C.sortObjects===!0&&A.sort(Ot,Ee),ie=st.enabled===!1||st.isPresenting===!1||st.hasDepthSensing()===!1,ie&&P.addToRenderList(A,b),this.info.autoReset===!0&&this.info.reset(),lt===!0&&K.beginShadows();const H=T.state.shadowsArray;if(dt.render(H,b,N),lt===!0&&K.endShadows(),(k&&U.hasRenderPass())===!1){const Ct=A.opaque,pt=A.transmissive;if(T.setupLights(),N.isArrayCamera){const Et=N.cameras;if(pt.length>0)for(let It=0,Xt=Et.length;It<Xt;It++){const se=Et[It];hl(Ct,pt,b,se)}ie&&P.render(b);for(let It=0,Xt=Et.length;It<Xt;It++){const se=Et[It];cl(A,b,se,se.viewport)}}else pt.length>0&&hl(Ct,pt,b,N),ie&&P.render(b),cl(A,b,N)}nt!==null&&B===0&&(Vt.updateMultisampleRenderTarget(nt),Vt.updateRenderTargetMipmap(nt)),k&&U.end(C),b.isScene===!0&&b.onAfterRender(C,b,N),ht.resetDefaultState(),X=-1,j=null,E.pop(),E.length>0?(T=E[E.length-1],Vt.setTextureUnits(T.state.textureUnits),lt===!0&&K.setGlobalState(C.clippingPlanes,T.state.camera)):T=null,_.pop(),_.length>0?A=_[_.length-1]:A=null,O!==null&&O.renderEnd()};function jr(b,N,W,k){if(b.visible===!1)return;if(b.layers.test(N.layers)){if(b.isGroup)W=b.renderOrder;else if(b.isLOD)b.autoUpdate===!0&&b.update(N);else if(b.isLight)T.pushLight(b),b.castShadow&&T.pushShadow(b);else if(b.isSprite){const Ct=N.isArrayCamera?ut:tt;if(!b.frustumCulled||b.intersectsFrustum(Ct)){k&&Dt.setFromMatrixPosition(b.matrixWorld).applyMatrix4(vt);const pt=it.update(b),Et=b.material;Et.visible&&A.push(b,pt,Et,W,Dt.z,null,N)}}else if(b.isMesh||b.isLine||b.isPoints){const Ct=N.isArrayCamera?ut:tt;if(!b.frustumCulled||b.intersectsFrustum(Ct)){const pt=it.update(b),Et=b.material;if(k&&(b.boundingSphere!==void 0?(b.boundingSphere===null&&b.computeBoundingSphere(),Dt.copy(b.boundingSphere.center)):(pt.boundingSphere===null&&pt.computeBoundingSphere(),Dt.copy(pt.boundingSphere.center)),Dt.applyMatrix4(b.matrixWorld).applyMatrix4(vt)),Array.isArray(Et)){const It=pt.groups;for(let Xt=0,se=It.length;Xt<se;Xt++){const Pt=It[Xt],re=Et[Pt.materialIndex];re&&re.visible&&A.push(b,pt,re,W,Dt.z,Pt,N)}}else Et.visible&&A.push(b,pt,Et,W,Dt.z,null,N)}}}const _t=b.children;for(let Ct=0,pt=_t.length;Ct<pt;Ct++)jr(_t[Ct],N,W,k)}function cl(b,N,W,k){const{opaque:H,transmissive:_t,transparent:Ct}=b;T.setupLightsView(W),lt===!0&&K.setGlobalState(C.clippingPlanes,W),k&&gt.viewport(et.copy(k)),H.length>0&&Gs(H,N,W),_t.length>0&&Gs(_t,N,W),Ct.length>0&&Gs(Ct,N,W),gt.buffers.depth.setTest(!0),gt.buffers.depth.setMask(!0),gt.buffers.color.setMask(!0),gt.setPolygonOffset(!1)}function hl(b,N,W,k){if((W.isScene===!0?W.overrideMaterial:null)!==null)return;if(T.state.transmissionRenderTarget[k.id]===void 0){const Pt=jt.has("EXT_color_buffer_half_float")||jt.has("EXT_color_buffer_float");T.state.transmissionRenderTarget[k.id]=new Nn(1,1,{generateMipmaps:!0,type:Pt?Fn:dn,minFilter:ci,samples:Math.max(4,Se.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:le.workingColorSpace})}const _t=T.state.transmissionRenderTarget[k.id],Ct=k.viewport||et;_t.setSize(Ct.z*C.transmissionResolutionScale,Ct.w*C.transmissionResolutionScale);const pt=C.getRenderTarget(),Et=C.getActiveCubeFace(),It=C.getActiveMipmapLevel();C.setRenderTarget(_t),C.getClearColor($),Mt=C.getClearAlpha(),Mt<1&&C.setClearColor(16777215,.5),C.clear(),ie&&P.render(W);const Xt=C.toneMapping;C.toneMapping=Kn;const se=k.viewport;if(k.viewport!==void 0&&(k.viewport=void 0),T.setupLightsView(k),lt===!0&&K.setGlobalState(C.clippingPlanes,k),Gs(b,W,k),Vt.updateMultisampleRenderTarget(_t),Vt.updateRenderTargetMipmap(_t),jt.has("WEBGL_multisampled_render_to_texture")===!1){let Pt=!1;for(let re=0,Fe=N.length;re<Fe;re++){const we=N[re],{object:ye,geometry:Ze,material:Lt,group:tn}=we;if(Lt.side===on&&ye.layers.test(k.layers)){const fe=Lt.side;Lt.side=cn,Lt.needsUpdate=!0,ul(ye,W,k,Ze,Lt,tn),Lt.side=fe,Lt.needsUpdate=!0,Pt=!0}}Pt===!0&&(Vt.updateMultisampleRenderTarget(_t),Vt.updateRenderTargetMipmap(_t))}C.setRenderTarget(pt,Et,It),C.setClearColor($,Mt),se!==void 0&&(k.viewport=se),C.toneMapping=Xt}function Gs(b,N,W){const k=N.isScene===!0?N.overrideMaterial:null;for(let H=0,_t=b.length;H<_t;H++){const Ct=b[H],{object:pt,geometry:Et,group:It}=Ct;let Xt=Ct.material;Xt.allowOverride===!0&&k!==null&&(Xt=k),pt.layers.test(W.layers)&&ul(pt,N,W,Et,Xt,It)}}function ul(b,N,W,k,H,_t){O!==null&&H.isNodeMaterial&&O.setObject(b,H),b.onBeforeRender(C,N,W,k,H,_t),b.modelViewMatrix.multiplyMatrices(W.matrixWorldInverse,b.matrixWorld),b.normalMatrix.getNormalMatrix(b.modelViewMatrix),H.onBeforeRender(C,N,W,k,b,_t),H.transparent===!0&&H.side===on&&H.forceSinglePass===!1?(H.side=cn,H.needsUpdate=!0,C.renderBufferDirect(W,N,k,H,b,_t),H.side=bi,H.needsUpdate=!0,C.renderBufferDirect(W,N,k,H,b,_t),H.side=on):C.renderBufferDirect(W,N,k,H,b,_t),b.onAfterRender(C,N,W,k,H,_t)}function dl(b){let N=0;for(const W of b)W.texture!==null&&N++;return N}function ls(b,N,W){N.isScene!==!0&&(N=ne);const k=Bt.get(b),H=T.state.lights,_t=T.state.shadowsArray,Ct=H.state.version,pt=Q.getParameters(b,H.state,_t,N,W,T.state.lightProbeGridArray),Et=Q.getProgramCacheKey(pt);let It=k.programs;k.environment=b.isMeshStandardMaterial||b.isMeshLambertMaterial||b.isMeshPhongMaterial?N.environment:null,k.fog=N.fog;const Xt=b.isMeshStandardMaterial||b.isMeshLambertMaterial&&!b.envMap||b.isMeshPhongMaterial&&!b.envMap;k.envMap=R.get(b.envMap||k.environment,Xt),k.envMapRotation=k.environment!==null&&b.envMap===null?N.environmentRotation:b.envMapRotation,It===void 0&&(b.addEventListener("dispose",_e),It=new Map,k.programs=It,k.programVariants=new Map);let se=It.get(Et);if(se!==void 0){if(k.currentProgram===se&&k.lightsStateVersion===Ct)return pl(b,pt),se}else pt.uniforms=Q.getUniforms(b),O!==null&&b.isNodeMaterial&&O.build(b,W,pt),b.onBeforeCompile(pt,C),se=Q.acquireProgram(pt,Et),It.set(Et,se),k.uniforms=pt.uniforms;const Pt=k.uniforms;return(!b.isShaderMaterial&&!b.isRawShaderMaterial||b.clipping===!0)&&(Pt.clippingPlanes=K.uniform),pl(b,pt),k.needsLights=Wh(b),k.lightsStateVersion=Ct,k.needsLights&&(Pt.ambientLightColor.value=H.state.ambient,Pt.lightProbe.value=H.state.probe,Pt.sunLights.value=H.state.sun,Pt.sunLightShadows.value=H.state.sunShadow,Pt.directionalLights.value=H.state.directional,Pt.directionalLightShadows.value=H.state.directionalShadow,Pt.spotLights.value=H.state.spot,Pt.spotLightShadows.value=H.state.spotShadow,Pt.rectAreaLights.value=H.state.rectArea,Pt.ltc_1.value=H.state.rectAreaLTC1,Pt.ltc_2.value=H.state.rectAreaLTC2,Pt.pointLights.value=H.state.point,Pt.pointLightShadows.value=H.state.pointShadow,Pt.hemisphereLights.value=H.state.hemi,Pt.sunShadowMatrix.value=H.state.sunShadowMatrix,Pt.sunShadowCascade.value=H.state.sunShadowCascade,Pt.directionalShadowMatrix.value=H.state.directionalShadowMatrix,Pt.spotLightMatrix.value=H.state.spotLightMatrix,Pt.spotLightMap.value=H.state.spotLightMap,Pt.pointShadowMatrix.value=H.state.pointShadowMatrix),k.numLightProbeGrids=dl(T.state.lightProbeGridArray),k.currentProgram=se,k.uniformsList=null,se}function Gh(b,N,W,k,H){const _t=Bt.get(b),Ct=_t.currentProgram.id+","+k+","+H;let pt=_t.programVariants.get(Ct);return pt===void 0?(pt=ls(b,N,W),_t.programVariants.set(Ct,pt)):(_t.currentProgram=pt,_t.uniformsList=null,_t.outputColorSpace=k,_t.toneMapping=H),pt}function fl(b){if(b.uniformsList===null){const N=b.currentProgram.getUniforms();b.uniformsList=Ar.seqWithValue(N.seq,b.uniforms)}return b.uniformsList}function pl(b,N){const W=Bt.get(b);W.outputColorSpace=N.outputColorSpace,W.batching=N.batching,W.batchingColor=N.batchingColor,W.instancing=N.instancing,W.instancingColor=N.instancingColor,W.instancingMorph=N.instancingMorph,W.skinning=N.skinning,W.morphTargets=N.morphTargets,W.morphNormals=N.morphNormals,W.morphColors=N.morphColors,W.morphTargetsCount=N.morphTargetsCount,W.numClippingPlanes=N.numClippingPlanes,W.numIntersection=N.numClipIntersection,W.vertexAlphas=N.vertexAlphas,W.vertexTangents=N.vertexTangents,W.toneMapping=N.toneMapping}function Hh(b,N,W,k,H){N.isScene!==!0&&(N=ne),Vt.resetTextureUnits();const _t=N.fog,Ct=k.isMeshStandardMaterial||k.isMeshLambertMaterial||k.isMeshPhongMaterial?N.environment:null,pt=nt===null?C.outputColorSpace:nt.isXRRenderTarget===!0?nt.texture.colorSpace:le.workingColorSpace,Et=k.isMeshStandardMaterial||k.isMeshLambertMaterial&&!k.envMap||k.isMeshPhongMaterial&&!k.envMap,It=R.get(k.envMap||Ct,Et),Xt=k.vertexColors===!0&&!!W.attributes.color&&W.attributes.color.itemSize===4,se=!!W.attributes.tangent&&(!!k.normalMap||k.anisotropy>0),Pt=!!W.morphAttributes.position,re=!!W.morphAttributes.normal,Fe=!!W.morphAttributes.color;let we=Kn;k.toneMapped&&(nt===null||nt.isXRRenderTarget===!0)&&(we=C.toneMapping);const ye=W.morphAttributes.position||W.morphAttributes.normal||W.morphAttributes.color,Ze=ye!==void 0?ye.length:0,Lt=Bt.get(k),tn=T.state.lights;if(lt===!0&&(Tt===!0||b!==j)){const Ce=b===j&&k.id===X;K.setState(k,b,Ce)}let fe=!1,xi=!1;k.version===Lt.__version?Lt.needsLights&&Lt.lightsStateVersion!==tn.state.version||H.isBatchedMesh&&Lt.batching===!1||!H.isBatchedMesh&&Lt.batching===!0||H.isBatchedMesh&&Lt.batchingColor===!0&&H._colorsTexture===null||H.isBatchedMesh&&Lt.batchingColor===!1&&H._colorsTexture!==null||H.isInstancedMesh&&Lt.instancing===!1||!H.isInstancedMesh&&Lt.instancing===!0||H.isSkinnedMesh&&Lt.skinning===!1||!H.isSkinnedMesh&&Lt.skinning===!0||H.isInstancedMesh&&Lt.instancingColor===!0&&H.instanceColor===null||H.isInstancedMesh&&Lt.instancingColor===!1&&H.instanceColor!==null||H.isInstancedMesh&&Lt.instancingMorph===!0&&H.morphTexture===null||H.isInstancedMesh&&Lt.instancingMorph===!1&&H.morphTexture!==null||Lt.envMap!==It||k.fog===!0&&Lt.fog!==_t||Lt.numClippingPlanes!==void 0&&(Lt.numClippingPlanes!==K.numPlanes||Lt.numIntersection!==K.numIntersection)||Lt.vertexAlphas!==Xt||Lt.vertexTangents!==se||Lt.morphTargets!==Pt||Lt.morphNormals!==re||Lt.morphColors!==Fe||Lt.morphTargetsCount!==Ze||Lt.numLightProbeGrids!==dl(T.state.lightProbeGridArray)?fe=!0:(Lt.outputColorSpace!==pt||Lt.toneMapping!==we)&&(xi=!0):(fe=!0,Lt.__version=k.version);let Ke=Lt.currentProgram;(fe===!0||xi===!0)&&(Ke=xi===!0?Gh(k,N,H,pt,we):ls(k,N,H),O&&k.isNodeMaterial&&O.onUpdateProgram(k,Ke,Lt));let Hs=!1,jn=!1,_i=!1;const he=Ke.getUniforms(),qe=Lt.uniforms;if(gt.useProgram(Ke.program)&&(Hs=!0,jn=!0,_i=!0),k.id!==X&&(X=k.id,jn=!0),Hs||j!==b){gt.buffers.depth.getReversed()&&b.reversedDepth!==!0&&(b._reversedDepth=!0,b.updateProjectionMatrix()),he.setValue(F,"projectionMatrix",b.projectionMatrix),he.setValue(F,"viewMatrix",b.matrixWorldInverse);const We=he.map.cameraPosition;We!==void 0&&We.setValue(F,qt.setFromMatrixPosition(b.matrixWorld)),Se.logarithmicDepthBuffer&&he.setValue(F,"logDepthBufFC",2/(Math.log(b.far+1)/Math.LN2)),(k.isMeshPhongMaterial||k.isMeshToonMaterial||k.isMeshLambertMaterial||k.isMeshBasicMaterial||k.isMeshStandardMaterial||k.isShaderMaterial)&&he.setValue(F,"isOrthographic",b.isOrthographicCamera===!0),j!==b&&(j=b,jn=!0,_i=!0)}if(Lt.needsLights&&(tn.state.sunShadowMap.length>0&&he.setValue(F,"sunShadowMap",tn.state.sunShadowMap,Vt),tn.state.directionalShadowMap.length>0&&he.setValue(F,"directionalShadowMap",tn.state.directionalShadowMap,Vt),tn.state.spotShadowMap.length>0&&he.setValue(F,"spotShadowMap",tn.state.spotShadowMap,Vt),tn.state.pointShadowMap.length>0&&he.setValue(F,"pointShadowMap",tn.state.pointShadowMap,Vt)),H.isSkinnedMesh){he.setOptional(F,H,"bindMatrix"),he.setOptional(F,H,"bindMatrixInverse");const Ce=H.skeleton;Ce&&(Ce.boneTexture===null&&Ce.computeBoneTexture(),he.setValue(F,"boneTexture",Ce.boneTexture,Vt))}H.isBatchedMesh&&(he.setOptional(F,H,"batchingTexture"),he.setValue(F,"batchingTexture",H._matricesTexture,Vt),he.setOptional(F,H,"batchingIdTexture"),he.setValue(F,"batchingIdTexture",H._indirectTexture,Vt),he.setOptional(F,H,"batchingColorTexture"),H._colorsTexture!==null&&he.setValue(F,"batchingColorTexture",H._colorsTexture,Vt));const Mn=W.morphAttributes;if((Mn.position!==void 0||Mn.normal!==void 0||Mn.color!==void 0)&&J.update(H,W,Ke),(jn||Lt.receiveShadow!==H.receiveShadow)&&(Lt.receiveShadow=H.receiveShadow,he.setValue(F,"receiveShadow",H.receiveShadow)),(k.isMeshStandardMaterial||k.isMeshLambertMaterial||k.isMeshPhongMaterial)&&k.envMap===null&&N.environment!==null&&(qe.envMapIntensity.value=N.environmentIntensity),qe.dfgLUT!==void 0&&(qe.dfgLUT.value=Og()),jn){if(he.setValue(F,"toneMappingExposure",C.toneMappingExposure),Lt.needsLights&&Vh(qe,_i),_t&&k.fog===!0&&ct.refreshFogUniforms(qe,_t),ct.refreshMaterialUniforms(qe,k,St,Ft,T.state.transmissionRenderTarget[b.id]),Lt.needsLights&&Lt.numLightProbeGrids>0){const Ce=S;let We=0;for(const zn of T.state.lightProbeGridArray)zn.texture!==null&&(Ce.textures[We]=zn.texture,Ce.min[We]=zn.boundingBox.min,Ce.max[We]=zn.boundingBox.max,Ce.resolution[We]=zn.resolution,We++);for(const zn in Ce)Ce[zn].length=We;qe.probesSH.value=Ce.textures,qe.probesMin.value=Ce.min,qe.probesMax.value=Ce.max,qe.probesResolution.value=Ce.resolution}Ar.upload(F,fl(Lt),qe,Vt)}if(k.isShaderMaterial&&k.uniformsNeedUpdate===!0&&(Ar.upload(F,fl(Lt),qe,Vt),k.uniformsNeedUpdate=!1),k.isSpriteMaterial&&he.setValue(F,"center",H.center),he.setValue(F,"modelViewMatrix",H.modelViewMatrix),he.setValue(F,"normalMatrix",H.normalMatrix),he.setValue(F,"modelMatrix",H.matrixWorld),k.uniformsGroups!==void 0){const Ce=k.uniformsGroups;for(let We=0,zn=Ce.length;We<zn;We++){const gl=Ce[We];Nt.update(gl,Ke),Nt.bind(gl,Ke)}}return Ke}function Vh(b,N){b.ambientLightColor.needsUpdate=N,b.lightProbe.needsUpdate=N,b.sunLights.needsUpdate=N,b.sunLightShadows.needsUpdate=N,b.directionalLights.needsUpdate=N,b.directionalLightShadows.needsUpdate=N,b.pointLights.needsUpdate=N,b.pointLightShadows.needsUpdate=N,b.spotLights.needsUpdate=N,b.spotLightShadows.needsUpdate=N,b.rectAreaLights.needsUpdate=N,b.hemisphereLights.needsUpdate=N}function Wh(b){return b.isMeshLambertMaterial||b.isMeshToonMaterial||b.isMeshPhongMaterial||b.isMeshStandardMaterial||b.isShadowMaterial||b.isShaderMaterial&&b.lights===!0}this.getActiveCubeFace=function(){return Y},this.getActiveMipmapLevel=function(){return B},this.getRenderTarget=function(){return nt},this.setRenderTargetTextures=function(b,N,W){const k=Bt.get(b);k.__autoAllocateDepthBuffer=b.resolveDepthBuffer===!1,k.__autoAllocateDepthBuffer===!1&&(k.__useRenderToTexture=!1),Bt.get(b.texture).__webglTexture=N,Bt.get(b.depthTexture).__webglTexture=k.__autoAllocateDepthBuffer?void 0:W,k.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(b,N){const W=Bt.get(b);W.__webglFramebuffer=N,W.__useDefaultFramebuffer=N===void 0},this.setRenderTarget=function(b,N=0,W=0){nt=b,Y=N,B=W;let k=null,H=!1,_t=!1;if(b){const pt=Bt.get(b);if(pt.__useDefaultFramebuffer!==void 0){gt.bindFramebuffer(F.FRAMEBUFFER,pt.__webglFramebuffer),et.copy(b.viewport),At.copy(b.scissor),kt=b.scissorTest,gt.viewport(et),gt.scissor(At),gt.setScissorTest(kt),X=-1;return}else if(pt.__webglFramebuffer===void 0)Vt.setupRenderTarget(b);else if(pt.__hasExternalTextures)Vt.rebindTextures(b,Bt.get(b.texture).__webglTexture,Bt.get(b.depthTexture).__webglTexture);else if(b.depthBuffer){const Xt=b.depthTexture;if(pt.__boundDepthTexture!==Xt){if(Xt!==null&&Bt.has(Xt)&&(b.width!==Xt.image.width||b.height!==Xt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Vt.setupDepthRenderbuffer(b)}}const Et=b.texture;(Et.isData3DTexture||Et.isDataArrayTexture||Et.isCompressedArrayTexture)&&(_t=!0);const It=Bt.get(b).__webglFramebuffer;b.isWebGLCubeRenderTarget?(Array.isArray(It[N])?k=It[N][W]:k=It[N],H=!0):b.samples>0&&Vt.useMultisampledRTT(b)===!1?k=Bt.get(b).__webglMultisampledFramebuffer:Array.isArray(It)?k=It[W]:k=It,et.copy(b.viewport),At.copy(b.scissor),kt=b.scissorTest}else et.copy(zt).multiplyScalar(St).floor(),At.copy(Qt).multiplyScalar(St).floor(),kt=ee;if(W!==0&&(k=V),gt.bindFramebuffer(F.FRAMEBUFFER,k)&&gt.drawBuffers(b,k),gt.viewport(et),gt.scissor(At),gt.setScissorTest(kt),H){const pt=Bt.get(b.texture);F.framebufferTexture2D(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_CUBE_MAP_POSITIVE_X+N,pt.__webglTexture,W)}else if(_t){const pt=N;for(let Et=0;Et<b.textures.length;Et++){const It=Bt.get(b.textures[Et]);F.framebufferTextureLayer(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0+Et,It.__webglTexture,W,pt)}}else if(b!==null&&W!==0){const pt=Bt.get(b.texture);F.framebufferTexture2D(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,pt.__webglTexture,W)}X=-1};function ml(b){const N=Bt.get(b);return(N.__readFormat!==b.format||N.__readType!==b.type)&&(N.__readFormat=b.format,N.__readType=b.type,N.__formatReadable=Se.textureFormatReadable(b.format),N.__typeReadable=Se.textureTypeReadable(b.type)),N}this.readRenderTargetPixels=function(b,N,W,k,H,_t,Ct,pt=0){if(!(b&&b.isWebGLRenderTarget)){ue("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Et=Bt.get(b).__webglFramebuffer;if(b.isWebGLCubeRenderTarget&&Ct!==void 0&&(Et=Et[Ct],Array.isArray(Et)&&(Et=Et[0])),Et){gt.bindFramebuffer(F.FRAMEBUFFER,Et);try{const It=b.textures[pt],Xt=It.format,se=It.type;b.textures.length>1&&F.readBuffer(F.COLOR_ATTACHMENT0+pt);const Pt=ml(It);if(Pt.__formatReadable===!1){ue("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Pt.__typeReadable===!1){ue("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}N>=0&&N<=b.width-k&&W>=0&&W<=b.height-H&&F.readPixels(N,W,k,H,ot.convert(Xt),ot.convert(se),_t)}finally{const It=nt!==null?Bt.get(nt).__webglFramebuffer:null;gt.bindFramebuffer(F.FRAMEBUFFER,It)}}},this.readRenderTargetPixelsAsync=async function(b,N,W,k,H,_t,Ct,pt=0){if(!(b&&b.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Et=Bt.get(b).__webglFramebuffer;if(b.isWebGLCubeRenderTarget&&Ct!==void 0&&(Et=Et[Ct],Array.isArray(Et)&&(Et=Et[0])),Et)if(N>=0&&N<=b.width-k&&W>=0&&W<=b.height-H){gt.bindFramebuffer(F.FRAMEBUFFER,Et);const It=b.textures[pt],Xt=It.format,se=It.type;b.textures.length>1&&F.readBuffer(F.COLOR_ATTACHMENT0+pt);const Pt=ml(It);if(Pt.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Pt.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const re=F.createBuffer();F.bindBuffer(F.PIXEL_PACK_BUFFER,re),F.bufferData(F.PIXEL_PACK_BUFFER,_t.byteLength,F.STREAM_READ),F.readPixels(N,W,k,H,ot.convert(Xt),ot.convert(se),0),F.bindBuffer(F.PIXEL_PACK_BUFFER,null);const Fe=nt!==null?Bt.get(nt).__webglFramebuffer:null;gt.bindFramebuffer(F.FRAMEBUFFER,Fe);const we=F.fenceSync(F.SYNC_GPU_COMMANDS_COMPLETE,0);return F.flush(),await Eu(F,we,4),F.bindBuffer(F.PIXEL_PACK_BUFFER,re),F.getBufferSubData(F.PIXEL_PACK_BUFFER,0,_t),F.bindBuffer(F.PIXEL_PACK_BUFFER,null),F.deleteBuffer(re),F.deleteSync(we),_t}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(b,N=null,W=0){const k=Math.pow(2,-W),H=Math.floor(b.image.width*k),_t=Math.floor(b.image.height*k),Ct=N!==null?N.x:0,pt=N!==null?N.y:0;Vt.setTexture2D(b,0),F.copyTexSubImage2D(F.TEXTURE_2D,W,0,0,Ct,pt,H,_t),gt.unbindTexture()},this.copyTextureToTexture=function(b,N,W=null,k=null,H=0,_t=0){let Ct,pt,Et,It,Xt,se,Pt,re,Fe;const we=b.isCompressedTexture?b.mipmaps[_t]:b.image;if(W!==null)Ct=W.max.x-W.min.x,pt=W.max.y-W.min.y,Et=W.isBox3?W.max.z-W.min.z:1,It=W.min.x,Xt=W.min.y,se=W.isBox3?W.min.z:0;else{const he=Math.pow(2,-H);Ct=Math.floor(we.width*he),pt=Math.floor(we.height*he),b.isDataArrayTexture?Et=we.depth:b.isData3DTexture?Et=Math.floor(we.depth*he):Et=1,It=0,Xt=0,se=0}k!==null?(Pt=k.x,re=k.y,Fe=k.z):(Pt=0,re=0,Fe=0);const ye=ot.convert(N.format),Ze=ot.convert(N.type);let Lt;N.isData3DTexture?(Vt.setTexture3D(N,0),Lt=F.TEXTURE_3D):N.isDataArrayTexture||N.isCompressedArrayTexture?(Vt.setTexture2DArray(N,0),Lt=F.TEXTURE_2D_ARRAY):(Vt.setTexture2D(N,0),Lt=F.TEXTURE_2D),gt.activeTexture(F.TEXTURE0),gt.pixelStorei(F.UNPACK_FLIP_Y_WEBGL,N.flipY),gt.pixelStorei(F.UNPACK_PREMULTIPLY_ALPHA_WEBGL,N.premultiplyAlpha),gt.pixelStorei(F.UNPACK_ALIGNMENT,N.unpackAlignment);const tn=gt.getParameter(F.UNPACK_ROW_LENGTH),fe=gt.getParameter(F.UNPACK_IMAGE_HEIGHT),xi=gt.getParameter(F.UNPACK_SKIP_PIXELS),Ke=gt.getParameter(F.UNPACK_SKIP_ROWS),Hs=gt.getParameter(F.UNPACK_SKIP_IMAGES);gt.pixelStorei(F.UNPACK_ROW_LENGTH,we.width),gt.pixelStorei(F.UNPACK_IMAGE_HEIGHT,we.height),gt.pixelStorei(F.UNPACK_SKIP_PIXELS,It),gt.pixelStorei(F.UNPACK_SKIP_ROWS,Xt),gt.pixelStorei(F.UNPACK_SKIP_IMAGES,se);const jn=b.isDataArrayTexture||b.isData3DTexture,_i=N.isDataArrayTexture||N.isData3DTexture;if(b.isDepthTexture){const he=Bt.get(b),qe=Bt.get(N),Mn=Bt.get(he.__renderTarget),Ce=Bt.get(qe.__renderTarget);gt.bindFramebuffer(F.READ_FRAMEBUFFER,Mn.__webglFramebuffer),gt.bindFramebuffer(F.DRAW_FRAMEBUFFER,Ce.__webglFramebuffer);for(let We=0;We<Et;We++)jn&&(F.framebufferTextureLayer(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,Bt.get(b).__webglTexture,H,se+We),F.framebufferTextureLayer(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,Bt.get(N).__webglTexture,_t,Fe+We)),F.blitFramebuffer(It,Xt,It+Ct,Xt+pt,Pt,re,Pt+Ct,re+pt,F.DEPTH_BUFFER_BIT,F.NEAREST);gt.bindFramebuffer(F.READ_FRAMEBUFFER,null),gt.bindFramebuffer(F.DRAW_FRAMEBUFFER,null)}else if(H!==0||b.isRenderTargetTexture||Bt.has(b)){const he=Bt.get(b),qe=Bt.get(N);gt.bindFramebuffer(F.READ_FRAMEBUFFER,D),gt.bindFramebuffer(F.DRAW_FRAMEBUFFER,G);for(let Mn=0;Mn<Et;Mn++)jn?F.framebufferTextureLayer(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,he.__webglTexture,H,se+Mn):F.framebufferTexture2D(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,he.__webglTexture,H),_i?F.framebufferTextureLayer(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,qe.__webglTexture,_t,Fe+Mn):F.framebufferTexture2D(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,qe.__webglTexture,_t),H!==0?F.blitFramebuffer(It,Xt,It+Ct,Xt+pt,Pt,re,Pt+Ct,re+pt,F.COLOR_BUFFER_BIT,F.NEAREST):_i?F.copyTexSubImage3D(Lt,_t,Pt,re,Fe+Mn,It,Xt,Ct,pt):F.copyTexSubImage2D(Lt,_t,Pt,re,It,Xt,Ct,pt);gt.bindFramebuffer(F.READ_FRAMEBUFFER,null),gt.bindFramebuffer(F.DRAW_FRAMEBUFFER,null)}else _i?b.isDataTexture||b.isData3DTexture?F.texSubImage3D(Lt,_t,Pt,re,Fe,Ct,pt,Et,ye,Ze,we.data):N.isCompressedArrayTexture?F.compressedTexSubImage3D(Lt,_t,Pt,re,Fe,Ct,pt,Et,ye,we.data):F.texSubImage3D(Lt,_t,Pt,re,Fe,Ct,pt,Et,ye,Ze,we):b.isDataTexture?F.texSubImage2D(F.TEXTURE_2D,_t,Pt,re,Ct,pt,ye,Ze,we.data):b.isCompressedTexture?F.compressedTexSubImage2D(F.TEXTURE_2D,_t,Pt,re,we.width,we.height,ye,we.data):F.texSubImage2D(F.TEXTURE_2D,_t,Pt,re,Ct,pt,ye,Ze,we);gt.pixelStorei(F.UNPACK_ROW_LENGTH,tn),gt.pixelStorei(F.UNPACK_IMAGE_HEIGHT,fe),gt.pixelStorei(F.UNPACK_SKIP_PIXELS,xi),gt.pixelStorei(F.UNPACK_SKIP_ROWS,Ke),gt.pixelStorei(F.UNPACK_SKIP_IMAGES,Hs),_t===0&&N.generateMipmaps===!0&&N.mipmapsAutoUpdate===!0&&F.generateMipmap(Lt),gt.unbindTexture()},this.initRenderTarget=function(b){Bt.get(b).__webglFramebuffer===void 0&&Vt.setupRenderTarget(b)},this.initTexture=function(b){b.isCubeTexture?Vt.setTextureCube(b,0):b.isData3DTexture?Vt.setTexture3D(b,0):b.isDataArrayTexture||b.isCompressedArrayTexture?Vt.setTexture2DArray(b,0):Vt.setTexture2D(b,0),gt.unbindTexture()},this.resetState=function(){Y=0,B=0,nt=null,gt.reset(),ht.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Tn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const e=this.getContext();e.drawingBufferColorSpace=le._getDrawingBufferColorSpace(t),e.unpackColorSpace=le._getUnpackColorSpace()}}const vs=new L;function pn(s,t,e,n,i,r){const a=2*Math.PI*i/4,o=Math.max(r-2*i,0),l=Math.PI/4;vs.copy(t),vs[n]=0,vs.normalize();const c=.5*a/(a+o),h=1-vs.angleTo(s)/l;return Math.sign(vs[e])===1?h*c:o/(a+o)+c+c*(1-h)}class Jo extends ae{constructor(t=1,e=1,n=1,i=2,r=.1){const a=i*2+1;if(r=Math.min(t/2,e/2,n/2,r),super(1,1,1,a,a,a),this.type="RoundedBoxGeometry",this.parameters={width:t,height:e,depth:n,segments:i,radius:r},a===1)return;const o=this.toNonIndexed();this.index=null,this.attributes.position=o.attributes.position,this.attributes.normal=o.attributes.normal,this.attributes.uv=o.attributes.uv;const l=new L,c=new L,h=new L(t,e,n).divideScalar(2).subScalar(r),u=this.attributes.position.array,d=this.attributes.normal.array,f=this.attributes.uv.array,m=u.length/6,v=new L,g=.5/a;for(let p=0,M=0;p<u.length;p+=3,M+=2)switch(l.fromArray(u,p),c.copy(l),c.x-=Math.sign(c.x)*g,c.y-=Math.sign(c.y)*g,c.z-=Math.sign(c.z)*g,c.normalize(),u[p+0]=h.x*Math.sign(l.x)+c.x*r,u[p+1]=h.y*Math.sign(l.y)+c.y*r,u[p+2]=h.z*Math.sign(l.z)+c.z*r,d[p+0]=c.x,d[p+1]=c.y,d[p+2]=c.z,Math.floor(p/m)){case 0:v.set(1,0,0),f[M+0]=pn(v,c,"z","y",r,n),f[M+1]=1-pn(v,c,"y","z",r,e);break;case 1:v.set(-1,0,0),f[M+0]=1-pn(v,c,"z","y",r,n),f[M+1]=1-pn(v,c,"y","z",r,e);break;case 2:v.set(0,1,0),f[M+0]=1-pn(v,c,"x","z",r,t),f[M+1]=pn(v,c,"z","x",r,n);break;case 3:v.set(0,-1,0),f[M+0]=1-pn(v,c,"x","z",r,t),f[M+1]=1-pn(v,c,"z","x",r,n);break;case 4:v.set(0,0,1),f[M+0]=1-pn(v,c,"x","y",r,t),f[M+1]=1-pn(v,c,"y","x",r,e);break;case 5:v.set(0,0,-1),f[M+0]=pn(v,c,"x","y",r,t),f[M+1]=1-pn(v,c,"y","x",r,e);break}}static fromJSON(t){return new Jo(t.width,t.height,t.depth,t.segments,t.radius)}}const kr=Math.PI*2,Yn=(s,t,e)=>Math.min(e,Math.max(t,s)),nn=(s,t,e,n)=>s+(t-s)*(1-Math.exp(-e*n)),Tc=new Map;function kn(s,t){let e=Tc.get(s);return e||(e=t(),Tc.set(s,e)),e}const wn=(s,t)=>kn(`cap${s}-${t}`,()=>new qr(s,t,4,10)),me=()=>kn("sphere",()=>new fi(1,14,10)),Qo=.081,zr=.112,jo=.09,Gr=.02;function tl(s){const t=Math.max(0,-s),e=Math.max(0,s);return{w:1-.12*t-.5*Math.pow(t,3.2)-.055*Math.pow(e,2.2),d:1-.16*Math.pow(t,1.6)-.05*Math.pow(e,2.2)}}const kg=()=>kn("headDeformed",()=>{const s=new fi(1,48,32),t=s.attributes.position;for(let e=0;e<t.count;e++){const n=t.getY(e),{w:i,d:r}=tl(n);t.setX(e,t.getX(e)*i),t.setZ(e,t.getZ(e)*r)}return s.computeVertexNormals(),s}),zg=s=>kn(`hairShell-${s?1:0}`,()=>{const n=[],i=[],r=[],o=s?c=>Math.PI*(.31+.012*Math.sin(c-.5)+.44*Math.pow((1-Math.cos(c))*.5,1.4)+.004*Math.sin(7*c+.4)):c=>Math.PI*(.34+.012*Math.sin(c-.5)+.44*Math.pow((1-Math.cos(c))*.5,1.4)+.004*Math.sin(7*c+.4));n.push(0,Gr+zr*1.095,0),i.push(.5,1);for(let c=1;c<=20;c++){const h=c/20;for(let u=0;u<56;u++){const d=u/56*kr,f=o(d)*h,m=Math.cos(f),{w:v,d:g}=tl(m),p=Math.sin(f),M=1.035+.055*Math.pow(1-h,1.6),w=1+.012*Math.sin(3*d+1.1)*Math.sin(f*2.4),S=1-.035*Math.exp(-Math.pow((d- -.38)/.055,2));n.push(p*Math.sin(d)*v*Qo*M*w*S,Gr+m*zr*(1.03+.05*Math.pow(1-h,1.6)),p*Math.cos(d)*g*jo*M*w*S),s?i.push(1-h,u/56):i.push(u/56,1-h)}}for(let c=0;c<56;c++)r.push(0,1+c,1+(c+1)%56);for(let c=1;c<20;c++){const h=1+(c-1)*56,u=1+c*56;for(let d=0;d<56;d++){const f=(d+1)%56,m=h+d,v=h+f,g=u+d,p=u+f;r.push(m,g,v,v,g,p)}}const l=new ke;return l.setAttribute("position",new ce(n,3)),l.setAttribute("uv",new ce(i,2)),l.setIndex(r),l.computeVertexNormals(),l}),Gg=()=>kn("nose",()=>{const s=new qr(1,1.4,8,18),t=s.attributes.position;for(let e=0;e<t.count;e++){const n=Yn(t.getY(e)/1.7,-1,1),i=Yn((1-n)*.5,0,1),r=.45+.9*i*i,a=.2+.8*i*i;t.setX(e,t.getX(e)*r),t.setZ(e,t.getZ(e)*a)}return s.computeVertexNormals(),s}),Te=()=>kn("box",()=>new ae(1,1,1)),Yi=(s,t,e,n)=>kn(`rb${s}-${t}-${e}-${n}`,()=>new Jo(s,t,e,2,n)),Pn=(s,t,e,n=10)=>kn(`cyl${s}-${t}-${e}-${n}`,()=>new ui(s,t,e,n)),Ac=kn("torso",()=>{const s=[[.112,-.3],[.128,-.27],[.132,-.22],[.137,-.15],[.148,-.07],[.162,.01],[.174,.09],[.174,.14],[.163,.19],[.14,.235],[.104,.262],[.06,.272]].map(([e,n])=>new rt(e,n)),t=new $o(s,14);return t.scale(1,1,.72),t}),Hg=kn("pelvis",()=>{const s=new fi(1,12,8);return s.scale(.155,.112,.114),s});new Ae({color:14209734});new Ae({color:1709330});new Ae({color:4860454});function at(s,t,e,n=0,i=0,r=0,a=1,o=1,l=1,c=0,h=0,u=0){const d=new wt(t,e);return d.position.set(n,i,r),d.scale.set(a,o,l),d.rotation.set(c,h,u),d.castShadow=!1,d.receiveShadow=!1,s.add(d),d}const x=s=>s*Math.PI/180,oe={hips:[0,0,0],spine:[.04,-.1,0],chest:[.02,-.06,0],neck:[0,.04,0],head:[0,.06,0],shoulderL:[x(-24),x(-10),x(10)],elbowL:[x(-114),0,x(4)],wristL:[x(4),0,x(-6)],shoulderR:[x(-28),x(10),x(-12)],elbowR:[x(-112),0,x(-4)],wristR:[x(2),0,x(6)],hipL:[x(-8),0,x(5)],kneeL:[x(14),0,0],ankleL:[x(-6),0,0],hipR:[x(7),0,x(-5)],kneeR:[x(11),0,0],ankleR:[x(-4),0,0]},Vg={...oe,spine:[.02,-.04,0],chest:[.01,-.02,0],shoulderL:[x(-20),x(-8),x(12)],elbowL:[x(-52),0,x(2)],shoulderR:[x(-12),x(8),x(-14)],elbowR:[x(-32),0,x(-2)]},Zt=s=>({...oe,...s}),$i={chainR:[{t:0,p:oe},{t:.2,p:Zt({spine:[.02,-.22,0],chest:[.01,-.16,0],shoulderR:[x(-46),x(10),x(-30)],elbowR:[x(-112),0,0]})},{t:.42,p:Zt({spine:[.06,x(24),0],chest:[.03,x(18),0],shoulderR:[x(-86),x(2),x(-6)],elbowR:[x(-4),0,0],wristR:[0,0,0],shoulderL:[x(-58),x(-10),x(26)],elbowL:[x(-108),0,0],hipL:[x(-14),0,x(5)],kneeL:[x(20),0,0]})},{t:.64,p:Zt({spine:[.06,x(20),0],chest:[.03,x(16),0],shoulderR:[x(-86),x(2),x(-6)],elbowR:[x(-10),0,0],shoulderL:[x(-56),x(-10),x(26)],elbowL:[x(-104),0,0]})},{t:1,p:oe}],chainL:[{t:0,p:oe},{t:.2,p:Zt({spine:[.02,x(20),0],chest:[.01,x(14),0],shoulderL:[x(-46),x(-10),x(30)],elbowL:[x(-112),0,0]})},{t:.42,p:Zt({spine:[.06,x(-24),0],chest:[.03,x(-18),0],shoulderL:[x(-86),x(-2),x(6)],elbowL:[x(-4),0,0],wristL:[0,0,0],shoulderR:[x(-58),x(10),x(-26)],elbowR:[x(-108),0,0],hipR:[x(-14),0,x(-5)],kneeR:[x(20),0,0]})},{t:.64,p:Zt({spine:[.06,x(-20),0],chest:[.03,x(-16),0],shoulderL:[x(-86),x(-2),x(6)],elbowL:[x(-10),0,0],shoulderR:[x(-56),x(10),x(-26)],elbowR:[x(-104),0,0]})},{t:1,p:oe}],palm:[{t:0,p:oe},{t:.24,p:Zt({spine:[-.08,0,0],shoulderL:[x(-30),x(-4),x(18)],elbowL:[x(-126),0,0],shoulderR:[x(-30),x(4),x(-18)],elbowR:[x(-126),0,0]})},{t:.45,p:Zt({spine:[x(16),0,0],chest:[x(10),0,0],shoulderL:[x(-88),x(-8),x(4)],elbowL:[x(-14),0,0],wristL:[x(-20),0,0],shoulderR:[x(-88),x(8),x(-4)],elbowR:[x(-14),0,0],wristR:[x(-20),0,0],hipL:[x(-20),0,x(5)],kneeL:[x(24),0,0],hipR:[x(14),0,x(-5)],kneeR:[x(8),0,0]})},{t:.68,p:Zt({spine:[x(14),0,0],chest:[x(8),0,0],shoulderL:[x(-86),x(-8),x(4)],elbowL:[x(-20),0,0],shoulderR:[x(-86),x(8),x(-4)],elbowR:[x(-20),0,0]})},{t:1,p:oe}],lowKick:[{t:0,p:oe},{t:.22,p:Zt({spine:[x(-6),x(-8),0],hipR:[x(-30),0,x(-8)],kneeR:[x(62),0,0]})},{t:.44,p:Zt({spine:[x(-16),x(-16),0],chest:[x(-6),x(-10),0],hipR:[x(-62),0,x(-14)],kneeR:[x(4),0,0],ankleR:[x(-16),0,0],hipL:[x(-6),0,x(5)],kneeL:[x(24),0,0],shoulderL:[x(-40),x(-12),x(30)],elbowL:[x(-80),0,0],shoulderR:[x(-38),x(12),x(-30)],elbowR:[x(-76),0,0]})},{t:.66,p:Zt({spine:[x(-12),x(-12),0],hipR:[x(-58),0,x(-12)],kneeR:[x(16),0,0]})},{t:1,p:oe}],gyaku:[{t:0,p:oe},{t:.24,p:Zt({spine:[0,x(-24),0],chest:[0,x(-16),0],shoulderR:[x(-34),x(12),x(-34)],elbowR:[x(-120),0,0],shoulderL:[x(-40),x(-10),x(26)],elbowL:[x(-100),0,0]})},{t:.47,p:Zt({spine:[x(8),x(38),0],chest:[x(4),x(26),0],shoulderR:[x(-88),0,x(-4)],elbowR:[0,0,0],wristR:[0,0,0],shoulderL:[x(36),x(18),x(42)],elbowL:[x(-126),0,0],hipL:[x(-22),0,x(5)],kneeL:[x(30),0,0],hipR:[x(16),0,x(-5)],kneeR:[x(8),0,0]})},{t:.7,p:Zt({spine:[x(6),x(34),0],chest:[x(3),x(22),0],shoulderR:[x(-86),0,x(-4)],elbowR:[x(-6),0,0],shoulderL:[x(34),x(18),x(42)],elbowL:[x(-122),0,0]})},{t:1,p:oe}],kizami:[{t:0,p:oe},{t:.18,p:Zt({spine:[0,x(16),0],shoulderL:[x(-40),x(-8),x(24)],elbowL:[x(-100),0,0]})},{t:.4,p:Zt({spine:[x(4),x(-20),0],chest:[x(2),x(-14),0],shoulderL:[x(-84),x(-4),x(8)],elbowL:[x(-6),0,0],shoulderR:[x(-58),x(10),x(-26)],elbowR:[x(-106),0,0],hipR:[x(-10),0,x(-5)],kneeR:[x(18),0,0]})},{t:.62,p:Zt({spine:[x(4),x(-16),0],shoulderL:[x(-82),x(-4),x(8)],elbowL:[x(-12),0,0]})},{t:1,p:oe}],shuto:[{t:0,p:oe},{t:.22,p:Zt({spine:[0,x(-18),0],shoulderR:[x(-118),x(20),x(-46)],elbowR:[x(-84),0,0],wristR:[x(20),0,x(-30)]})},{t:.44,p:Zt({spine:[x(6),x(34),0],chest:[x(2),x(22),0],shoulderR:[x(-76),x(2),x(18)],elbowR:[x(-18),0,0],wristR:[0,x(30),x(40)],shoulderL:[x(-46),x(-10),x(28)],elbowL:[x(-100),0,0],hipL:[x(-18),0,x(5)],kneeL:[x(26),0,0]})},{t:.68,p:Zt({spine:[x(4),x(30),0],shoulderR:[x(-74),x(2),x(16)],elbowR:[x(-26),0,0],wristR:[0,x(30),x(40)]})},{t:1,p:oe}],mawashi:[{t:0,p:oe},{t:.24,p:Zt({spine:[x(-8),x(-24),0],chest:[x(-4),x(-16),0],hipR:[x(-46),0,x(-42)],kneeR:[x(78),0,0],hipL:[0,0,x(8)],kneeL:[x(16),0,0]})},{t:.46,p:Zt({spine:[x(-24),x(-38),0],chest:[x(-10),x(-24),0],hipR:[x(-86),0,x(-58)],kneeR:[x(6),0,0],ankleR:[x(-10),0,x(-20)],hipL:[x(6),0,x(10)],kneeL:[x(30),0,0],shoulderL:[x(-26),x(-18),x(50)],elbowL:[x(-58),0,0],shoulderR:[x(-20),x(20),x(-54)],elbowR:[x(-52),0,0]})},{t:.68,p:Zt({spine:[x(-20),x(-32),0],hipR:[x(-82),0,x(-52)],kneeR:[x(16),0,0]})},{t:1,p:oe}],enemyPunchR:[{t:0,p:oe},{t:.3,p:Zt({spine:[0,-.22,0],shoulderR:[x(-36),x(10),x(-32)],elbowR:[x(-110),0,0]})},{t:.52,p:Zt({spine:[x(8),x(22),0],chest:[x(4),x(16),0],shoulderR:[x(-84),0,x(-8)],elbowR:[x(-8),0,0],shoulderL:[x(-54),x(-8),x(24)],elbowL:[x(-100),0,0],hipL:[x(-12),0,x(5)],kneeL:[x(20),0,0]})},{t:.72,p:Zt({spine:[x(6),x(18),0],shoulderR:[x(-80),0,x(-8)],elbowR:[x(-16),0,0]})},{t:1,p:oe}],enemySlash:[{t:0,p:oe},{t:.34,p:Zt({spine:[x(-4),x(-40),0],chest:[x(-2),x(-24),0],shoulderR:[x(-132),x(24),x(-30)],elbowR:[x(-60),0,0],wristR:[x(-20),0,x(-10)],shoulderL:[x(-30),x(-10),x(34)],elbowL:[x(-70),0,0],hipL:[x(-10),0,x(5)],kneeL:[x(24),0,0]})},{t:.52,p:Zt({spine:[x(14),x(46),0],chest:[x(6),x(30),0],shoulderR:[x(-64),x(-6),x(30)],elbowR:[x(-20),0,0],wristR:[x(16),0,x(24)],shoulderL:[x(-48),x(-10),x(28)],elbowL:[x(-96),0,0],hipL:[x(-22),0,x(5)],kneeL:[x(30),0,0],hipR:[x(18),0,x(-5)],kneeR:[x(8),0,0]})},{t:.72,p:Zt({spine:[x(10),x(40),0],chest:[x(4),x(26),0],shoulderR:[x(-58),x(-6),x(34)],elbowR:[x(-28),0,0],wristR:[x(16),0,x(24)]})},{t:1,p:oe}],enemyHeavy:[{t:0,p:oe},{t:.38,p:Zt({spine:[x(-10),x(-30),0],shoulderR:[x(-146),x(30),x(-44)],elbowR:[x(-72),0,0],shoulderL:[x(-40),x(-16),x(40)],elbowL:[x(-90),0,0]})},{t:.58,p:Zt({spine:[x(22),x(38),0],chest:[x(8),x(24),0],shoulderR:[x(-58),x(-10),x(36)],elbowR:[x(-12),0,0],wristR:[x(20),0,x(26)],hipL:[x(-26),0,x(5)],kneeL:[x(34),0,0],hipR:[x(20),0,x(-5)],kneeR:[x(6),0,0]})},{t:.76,p:Zt({spine:[x(18),x(34),0],shoulderR:[x(-54),x(-10),x(38)],elbowR:[x(-22),0,0]})},{t:1,p:oe}],block:[{t:0,p:oe},{t:.18,p:Zt({spine:[x(-6),0,0],chest:[x(-4),0,0],shoulderL:[x(-72),x(-16),x(40)],elbowL:[x(-118),0,0],wristL:[x(-14),0,x(-18)],shoulderR:[x(-74),x(16),x(-40)],elbowR:[x(-116),0,0],wristR:[x(-14),0,x(18)],hipL:[x(-10),0,x(5)],kneeL:[x(24),0,0],hipR:[x(10),0,x(-5)],kneeR:[x(20),0,0]})},{t:1,p:Zt({spine:[x(-6),0,0],chest:[x(-4),0,0],shoulderL:[x(-72),x(-16),x(40)],elbowL:[x(-118),0,0],wristL:[x(-14),0,x(-18)],shoulderR:[x(-74),x(16),x(-40)],elbowR:[x(-116),0,0],wristR:[x(-14),0,x(18)],hipL:[x(-10),0,x(5)],kneeL:[x(24),0,0],hipR:[x(10),0,x(-5)],kneeR:[x(20),0,0]})}],dodge:[{t:0,p:oe},{t:.25,p:Zt({spine:[x(26),0,x(-8)],chest:[x(12),0,0],hips:[0,0,x(6)],shoulderL:[x(-52),x(-14),x(34)],elbowL:[x(-92),0,0],shoulderR:[x(-56),x(14),x(-34)],elbowR:[x(-90),0,0],hipL:[x(-38),0,x(5)],kneeL:[x(52),0,0],hipR:[x(28),0,x(-5)],kneeR:[x(44),0,0]})},{t:.6,p:Zt({spine:[x(20),0,x(-4)],shoulderL:[x(-50),x(-14),x(34)],elbowL:[x(-88),0,0],shoulderR:[x(-54),x(14),x(-34)],elbowR:[x(-86),0,0],hipL:[x(-28),0,x(5)],kneeL:[x(40),0,0],hipR:[x(22),0,x(-5)],kneeR:[x(34),0,0]})},{t:1,p:oe}],hit:[{t:0,p:oe},{t:.2,p:Zt({spine:[x(-18),x(-10),x(4)],chest:[x(-8),0,0],head:[x(-22),0,x(-8)],shoulderL:[x(-30),x(-18),x(40)],elbowL:[x(-58),0,0],shoulderR:[x(-26),x(18),x(-44)],elbowR:[x(-52),0,0],hipL:[x(6),0,x(5)],kneeL:[x(22),0,0],hipR:[x(-8),0,x(-5)],kneeR:[x(26),0,0]})},{t:.5,p:Zt({spine:[x(-8),x(-4),0],head:[x(-10),0,x(-4)],shoulderL:[x(-40),x(-14),x(34)],elbowL:[x(-72),0,0],shoulderR:[x(-36),x(14),x(-38)],elbowR:[x(-68),0,0]})},{t:1,p:oe}],victory:[{t:0,p:oe},{t:.35,p:Zt({spine:[x(-8),0,0],shoulderL:[x(-168),x(-10),x(10)],elbowL:[x(-24),0,0],shoulderR:[x(-168),x(10),x(-10)],elbowR:[x(-24),0,0],head:[x(-8),0,0]})},{t:1,p:Zt({spine:[x(-8),0,0],shoulderL:[x(-168),x(-10),x(10)],elbowL:[x(-24),0,0],shoulderR:[x(-168),x(10),x(-10)],elbowR:[x(-24),0,0],head:[x(-8),0,0]})}]},Oh=Object.keys(oe);function Wg(s,t,e){const n={};for(const i of Oh){const r=s[i]||[0,0,0],a=t[i]||[0,0,0];n[i]=[r[0]+(a[0]-r[0])*e,r[1]+(a[1]-r[1])*e,r[2]+(a[2]-r[2])*e]}return n}function Ms(s,t){t=Yn(t,0,1);for(let e=0;e<s.length-1;e++){const n=s[e],i=s[e+1];if(t<=i.t){const r=Math.max(1e-4,i.t-n.t),a=(t-n.t)/r,o=a*a*(3-2*a);return Wg(n.p,i.p,o)}}return s[s.length-1].p}const Rc={lin:{skin:13011816,hair:1183245,top:1776671,top2:1052947,pants:1645085,shoes:789517,accent:11740202,wrap:14076338,sole:657930},kenta:{skin:12618340,hair:920587,top:14275266,top2:13222319,pants:2303014,shoes:1184274,accent:11740202,wrap:14208438,sole:723723},thug:{skin:10119241,hair:854794,top:3948870,top2:2764081,pants:2830138,shoes:1513240,accent:9380648,wrap:11904398,sole:723723},machete:{skin:11565654,hair:723465,top:2500907,top2:1776927,pants:2435632,shoes:1250067,accent:10561580,wrap:12036241,sole:657930},bruiser:{skin:9264448,hair:657672,top:4867136,top2:3485998,pants:2895668,shoes:1315860,accent:10231847,wrap:11114626,sole:657930},enforcer:{skin:11039568,hair:723465,top:1908513,top2:1316118,pants:2040358,shoes:921103,accent:12724782,wrap:12627603,sole:592137}},Da=new Map;function Xg(s){if(Da.has(s))return Da.get(s);const t=192,e=document.createElement("canvas");e.width=e.height=t;const n=e.getContext("2d"),i="#"+s.toString(16).padStart(6,"0");n.fillStyle=i,n.fillRect(0,0,t,t);for(let a=0;a<28;a++){const o=Math.random()*t,l=Math.random()*t,c=18+Math.random()*58,h=Math.random()<.45,u=n.createRadialGradient(o,l,0,o,l,c);u.addColorStop(0,h?"rgba(120,92,70,.09)":"rgba(0,0,0,.10)"),u.addColorStop(1,"rgba(0,0,0,0)"),n.fillStyle=u;for(const d of[-t,0,t])n.save(),n.translate(d,0),n.fillRect(o-c,l-c,c*2,c*2),n.restore()}for(let a=0;a<520;a++){const o=Math.random()*t,l=(Math.random()-.5)*24,c=Math.random()<.4;n.strokeStyle=c?"rgba(180,145,112,.028)":"rgba(0,0,0,.055)",n.lineWidth=.4+Math.random()*1.1;for(const h of[-t,0,t])n.beginPath(),n.moveTo(o+h,-6),n.quadraticCurveTo(o+h+l,t*.45,o+h+l*1.6,t+6),n.stroke()}for(let a=0;a<40;a++){const o=Math.random()*t;n.strokeStyle="rgba(255,232,200,.04)",n.lineWidth=.6+Math.random()*1.4;for(const l of[-t,0,t])n.beginPath(),n.moveTo(o+l,Math.random()*t*.3),n.quadraticCurveTo(o+l+10,t*.5,o+l+3,t),n.stroke()}const r=new an(e);return r.colorSpace=be,r.wrapS=r.wrapT=Is,r.repeat.set(3,2),Da.set(s,r),r}function qg(s){const t=(a,o={})=>new De({color:a,...o}),e=new Ne({color:s.skin,shininess:10,specular:2759184,emissive:656901}),n=new Ne({color:new Gt(s.skin).multiplyScalar(.9),shininess:2,specular:1708040,emissive:525315}),i=new Ne({color:new Gt(s.skin).multiplyScalar(.7),shininess:18,specular:2759184,emissive:393986}),r=new Ne({color:new Gt(s.skin).multiplyScalar(.58).lerp(new Gt(9059388),.32),shininess:34,specular:5909034,emissive:328194});return{skin:e,skinDark:i,lip:r,nose:n,hair:new Ne({color:s.hair,shininess:8,specular:1183242,emissive:197122}),hairShell:new Ne({map:Xg(s.hair),shininess:5,specular:788743,emissive:131586}),top:t(s.top,{emissive:328965}),top2:t(s.top2,{emissive:263172}),pants:t(s.pants,{emissive:263172}),shoes:new Ne({color:s.shoes,shininess:30,specular:2763306,emissive:197379}),accent:t(s.accent,{emissive:459266}),wrap:t(s.wrap),sole:t(s.sole),metal:new Ne({color:12172994,shininess:110,specular:16777215,emissive:0}),metalDark:new Ne({color:5527900,shininess:80,specular:10132122}),blade:new Ne({color:12831180,shininess:140,specular:16777215,emissive:0}),shadow:new Ae({color:1444614,transparent:!0,opacity:.4,depthWrite:!1})}}const Na=new Map;function Yg(s,t){const e=`${s.skin}-${t.beard?1:0}-${t.mask?1:0}-${t.hair}`;if(Na.has(e))return Na.get(e);const n=256,i=document.createElement("canvas");i.width=i.height=n;const r=i.getContext("2d"),a=n,o=n,l=(g,p,M,w)=>{const S=r.createRadialGradient(g,p,0,g,p,M);S.addColorStop(0,w),S.addColorStop(1,"rgba(0,0,0,0)"),r.fillStyle=S,r.fillRect(g-M,p-M,M*2,M*2)};l(a*.5,o*.37,a*.12,"rgba(255,240,220,.07)"),l(a*.22,o*.64,a*.18,"rgba(84,42,26,.06)"),l(a*.78,o*.64,a*.18,"rgba(84,42,26,.06)"),l(a*.29,o*.52,a*.12,"rgba(48,24,14,.08)"),l(a*.71,o*.52,a*.12,"rgba(48,24,14,.08)"),l(a*.24,o*.67,a*.085,"rgba(150,70,50,.07)"),l(a*.76,o*.67,a*.085,"rgba(150,70,50,.07)"),l(a*.15,o*.78,a*.07,"rgba(60,28,16,.07)"),l(a*.85,o*.78,a*.07,"rgba(60,28,16,.07)");const c=(g,p,M,w,S)=>{r.save(),r.translate(g,p),r.rotate(S),r.beginPath(),r.ellipse(0,0,M,w,0,0,Math.PI*2),r.fillStyle="rgba(236,230,218,.97)",r.fill();const A=M*.46,T=r.createRadialGradient(0,0,A*.12,0,0,A);T.addColorStop(0,"#7a5638"),T.addColorStop(.65,"#3a2418"),T.addColorStop(1,"#1a100a"),r.beginPath(),r.arc(0,0,A,0,Math.PI*2),r.fillStyle=T,r.fill(),r.beginPath(),r.arc(0,0,A*.4,0,Math.PI*2),r.fillStyle="#080504",r.fill(),r.beginPath(),r.arc(-A*.3,-A*.3,A*.16,0,Math.PI*2),r.fillStyle="rgba(255,255,255,.92)",r.fill(),r.beginPath(),r.ellipse(0,-w*.12,M*1.01,w*.72,0,Math.PI,Math.PI*2),r.strokeStyle="rgba(38,20,13,.72)",r.lineWidth=2.8,r.stroke(),r.beginPath(),r.ellipse(0,w*.16,M*.98,w*.66,0,0,Math.PI),r.strokeStyle="rgba(38,20,13,.3)",r.lineWidth=1.4,r.stroke(),r.beginPath(),r.ellipse(0,-w*.95,M*.92,w*.75,0,Math.PI*1.05,Math.PI*1.95),r.strokeStyle="rgba(56,28,18,.22)",r.lineWidth=1.6,r.stroke(),r.restore()};c(a*.29,o*.5,a*.062,o*.023,-.07),c(a*.71,o*.5,a*.062,o*.023,.07);const h=(g,p,M)=>{r.save(),r.translate(g,p),r.scale(M,1),r.beginPath(),r.moveTo(-a*.062,0),r.quadraticCurveTo(0,-o*.026,a*.07,o*.018),r.quadraticCurveTo(0,-o*.006,-a*.062,0),r.fillStyle="rgba(20,13,10,.9)",r.fill(),r.restore()};h(a*.29,o*.425,1),h(a*.71,o*.425,-1);const u=r.createLinearGradient(0,o*.42,0,o*.7);u.addColorStop(0,"rgba(255,240,220,0)"),u.addColorStop(.5,"rgba(255,236,214,.13)"),u.addColorStop(1,"rgba(255,236,214,0)"),r.fillStyle=u,r.fillRect(a*.465,o*.42,a*.07,o*.28),l(a*.57,o*.6,a*.075,"rgba(66,32,18,.12)"),l(a*.5,o*.645,a*.06,"rgba(255,226,200,.10)"),l(a*.5,o*.69,a*.055,"rgba(44,21,13,.16)"),r.save(),r.beginPath(),r.moveTo(a*.365,o*.754),r.quadraticCurveTo(a*.44,o*.736,a*.5,o*.75),r.quadraticCurveTo(a*.56,o*.736,a*.635,o*.754),r.quadraticCurveTo(a*.56,o*.78,a*.5,o*.772),r.quadraticCurveTo(a*.44,o*.78,a*.365,o*.754),r.fillStyle="rgba(118,56,52,.84)",r.fill(),r.beginPath(),r.moveTo(a*.373,o*.757),r.quadraticCurveTo(a*.5,o*.826,a*.627,o*.757),r.quadraticCurveTo(a*.5,o*.797,a*.373,o*.757),r.fillStyle="rgba(150,80,70,.58)",r.fill(),r.beginPath(),r.moveTo(a*.373,o*.757),r.quadraticCurveTo(a*.5,o*.776,a*.627,o*.757),r.strokeStyle="rgba(38,17,13,.82)",r.lineWidth=2,r.stroke(),r.restore(),l(a*.5,o*.712,a*.018,"rgba(70,34,20,.06)"),l(a*.5,o*.805,a*.03,"rgba(70,34,20,.06)"),l(a*.5,o*.885,a*.1,"rgba(78,38,24,.08)"),t.beard&&(r.save(),r.globalAlpha=.16,r.fillStyle="#24160f",r.beginPath(),r.ellipse(a*.5,o*.83,a*.2,o*.13,0,0,Math.PI*2),r.fill(),r.restore()),t.scar&&(r.save(),r.strokeStyle="rgba(110,42,36,.55)",r.lineWidth=2.4,r.beginPath(),r.moveTo(a*.71,o*.42),r.lineTo(a*.77,o*.55),r.stroke(),r.restore()),r.save(),r.beginPath(),r.ellipse(a*.5,o*.56,a*.4,o*.42,0,0,kr),r.clip();for(let g=0;g<1600;g++){const p=.012+Math.random()*.03;r.fillStyle=Math.random()<.5?`rgba(96,52,34,${p})`:`rgba(255,238,218,${p})`,r.fillRect(Math.random()*a,Math.random()*o,1,1)}r.restore(),r.globalCompositeOperation="destination-out";const d=r.createLinearGradient(0,0,a*.06,0);d.addColorStop(0,"rgba(0,0,0,1)"),d.addColorStop(1,"rgba(0,0,0,0)"),r.fillStyle=d,r.fillRect(0,0,a*.06,o);const f=r.createLinearGradient(a,0,a*.94,0);f.addColorStop(0,"rgba(0,0,0,1)"),f.addColorStop(1,"rgba(0,0,0,0)"),r.fillStyle=f,r.fillRect(a*.94,0,a*.06,o);const m=r.createLinearGradient(0,o,0,o*.94);m.addColorStop(0,"rgba(0,0,0,1)"),m.addColorStop(1,"rgba(0,0,0,0)"),r.fillStyle=m,r.fillRect(0,o*.94,a,o*.06),r.globalCompositeOperation="source-over";const v=new an(i);return v.colorSpace=be,v.anisotropy=4,Na.set(e,v),v}function $g(s,t){const e=new Me(1,1,18,18),n=e.attributes.position;for(let a=0;a<n.count;a++){const o=n.getX(a)*2,l=n.getY(a)*.185+.0175,c=(l-Gr)/zr,{w:h,d:u}=tl(c),d=Math.sqrt(Math.max(.03,1-c*c)),f=o*.94;n.setXYZ(a,o*Qo*h*d*.94,l,jo*u*d*Math.sqrt(Math.max(.004,1-f*f))+.0028)}e.computeVertexNormals();const i=new Ne({map:Yg(s,t),transparent:!0,depthWrite:!1,shininess:8,specular:1708040,emissive:656901,polygonOffset:!0,polygonOffsetFactor:-2}),r=new wt(e,i);return r.renderOrder=1,r}function Zg(s,t,e,n){const i=new ge;s.add(i),at(i,kg(),t.skin,0,Gr,0,Qo,zr,jo),at(i,me(),t.skin,.079,.006,-.012,.004,.014,.009,0,-.2,.06),at(i,me(),t.skin,-.079,.006,-.012,.004,.014,.009,0,.2,-.06),i.add($g(n,e)),at(i,Gg(),t.nose,0,.008,.0875,.0085,.0065,.008),at(i,me(),t.skinDark,.081,.005,-.009,.0022,.0075,.005,0,-.2,.06),at(i,me(),t.skinDark,-.081,.005,-.009,.0022,.0075,.005,0,.2,-.06),e.beard&&at(i,me(),t.hair,0,-.081,.02,.05,.022,.04);const r=t.hairShell,a=e.hair==="ponytail"||e.hair==="bun";if((e.hair==="ponytail"||e.hair==="bun"||e.hair==="short"||e.hair==="bandana"||e.hair==="hood")&&(at(i,zg(a),r,0,0,0),at(i,me(),r,0,a?.012:-.012,a?-.062:-.052,a?.06:.075,a?.055:.072,a?.032:.042)),!a&&e.hair!=="bald"&&e.hair!=="hood"&&(at(i,me(),r,.073,.035,.016,.009,.016,.012),at(i,me(),r,-.073,.035,.016,.009,.016,.012)),e.hair==="ponytail"){const o=new ge;o.position.set(0,0,-.09),i.add(o),at(o,Pn(.026,.026,.016,8),t.accent,0,-.004,-.018,1,1,1,.35,0,0),at(o,wn(.019,.065),t.hair,0,-.03,-.02,1,1,1,.35,0,0);const l=new ge;l.position.set(0,-.08,-.035),o.add(l),at(l,wn(.014,.09),t.hair,0,-.055,-.008,1,1,1,.18,0,0),e._ponytail=l}return e.hair==="bun"&&at(i,me(),t.hair,0,.09,-.075,.045,.045,.045),e.hair==="bandana"&&(at(i,Pn(.088,.088,.034,16),t.accent,0,.048,-.004,1,1,1,.08,0,0),at(i,Te(),t.accent,0,.02,-.095,.028,.085,.011,.3,0,.15)),e.mask&&at(i,Te(),t.top2,0,-.045,.077,.115,.065,.03,0,0,0),e.headband&&(at(i,Pn(.087,.087,.03,16),t.accent,0,.048,0,1,1,1,.1,0,0),at(i,Te(),t.accent,.008,.02,-.097,.026,.09,.009,.4,0,.2)),e.hood&&at(i,new fi(1,22,16,Math.PI*.18,Math.PI*1.64,0,Math.PI*.78),t.top2,0,.025,-.012,.108,.128,.112),i}class Cc{constructor(t={}){this.opts=t;const e=Rc[t.palette]||Rc.thug;this.mats=qg(e),this.flashMats=Object.values(this.mats),this.flash=0,this.time=Math.random()*10,this.stepPhase=0,this.lookYaw=0,this.lookPitch=0;const n=new ge;this.root=n;const i=new ge;this.body=i,n.add(i);const r=new ge;r.position.y=.85,i.add(r),this.hips=r,at(r,Hg,this.mats.pants,0,0,0);const a=new ge;a.position.y=.03,r.add(a),this.spine=a;const o=new ge;o.position.y=.3,a.add(o),this.chest=o,at(o,Ac,this.mats.skin,0,0,0),at(o,Ac,this.mats.top,0,0,0).scale.set(1.035,1.004,1.045),at(o,me(),this.mats.top,.075,.19,.075,.08,.035,.03),at(o,me(),this.mats.top,-.075,.19,.075,.08,.035,.03),t.outfit==="gi"?(at(o,Te(),this.mats.top2,.05,.13,.132,.042,.27,.012,0,0,-.42),at(o,Te(),this.mats.top2,-.05,.13,.132,.042,.27,.012,0,0,.42),at(o,Te(),this.mats.top,0,.02,.14,.17,.05,.014),at(r,Pn(.153,.16,.07,12),this.mats.hair,0,.03,0,1,1,.74),at(r,Te(),this.mats.hair,0,0,.115,.1,.032,.028,0,0,.1),at(r,Te(),this.mats.hair,.02,-.09,.11,.03,.14,.018,.1,0,.15),at(r,Te(),this.mats.hair,-.025,-.08,.105,.026,.12,.016,.05,0,-.2),at(r,Te(),this.mats.accent,.015,-.01,.13,.03,.05,.01,0,0,.2)):t.outfit==="wingchun"?(at(o,Pn(.044,.054,.062,20),this.mats.top2,0,.252,-.004,1,1,.9),at(o,Te(),this.mats.accent,.03,.232,.126,.012,.075,.01,0,0,-.5),at(o,Te(),this.mats.accent,-.03,.232,.126,.012,.075,.01,0,0,.5),at(o,Te(),this.mats.accent,.064,.14,.134,.012,.24,.012,0,0,-.38),at(o,Te(),this.mats.accent,-.064,.14,.134,.012,.24,.012,0,0,.38),at(r,Pn(.15,.157,.058,12),this.mats.accent,0,.02,0,1,1,.74),at(r,Yi(.02,.18,.012,.006),this.mats.accent,.1,-.1,.083,1,1,1,.1,.3,.18),at(r,Yi(.017,.09,.01,.005),this.mats.accent,.11,-.21,.072,1,1,1,.15,.3,.25)):t.outfit==="hoodie"?(at(o,Te(),this.mats.top2,0,-.15,.118,.22,.12,.02),at(o,Te(),this.mats.wrap,.03,.12,.136,.007,.14,.007,.1,0,.1),at(o,Te(),this.mats.wrap,-.03,.12,.136,.007,.14,.007,.1,0,-.1)):t.outfit==="tank"&&(at(o,Te(),this.mats.skin,0,.15,.122,.075,.16,.02),at(o,me(),this.mats.skin,.078,.2,.062,.062,.032,.038),at(o,me(),this.mats.skin,-.078,.2,.062,.062,.032,.038));const c=t.outfit==="tank",h=c?this.mats.skin:this.mats.top;if(at(o,me(),h,.066,.246,-.012,.078,.038,.052),at(o,me(),h,-.066,.246,-.012,.078,.038,.052),c){at(o,wn(.0085,.085),this.mats.skinDark,.052,.204,.106,1,1,1,0,0,Math.PI/2),at(o,wn(.0085,.085),this.mats.skinDark,-.052,.204,.106,1,1,1,0,0,Math.PI/2);for(let p=0;p<3;p++){const M=-.055-p*.048;at(o,me(),this.mats.skin,.032,M,.113,.034,.021,.018),at(o,me(),this.mats.skin,-.032,M,.113,.034,.021,.018)}at(o,me(),this.mats.skinDark,0,-.02,.118,.012,.09,.012)}const u=new ge;u.position.y=.278,o.add(u),this.neck=u,at(u,Pn(.036,.045,.085,10),this.mats.skin,0,.02,0);const d=Zg(u,this.mats,t,e);d.position.y=.105,this.head=d,this.ponytail=t._ponytail||null,me();const f=this.buildArm(1),m=this.buildArm(-1);this.shoulderL=f.shoulder,this.elbowL=f.elbow,this.wristL=f.wrist,this.shoulderR=m.shoulder,this.elbowR=m.elbow,this.wristR=m.wrist,this.handL=f.hand,this.handR=m.hand,this.hipL=this.buildLeg(1),this.hipR=this.buildLeg(-1),this.kneeL=this.hipL.userData.knee,this.ankleL=this.hipL.userData.ankle,this.kneeR=this.hipR.userData.knee,this.ankleR=this.hipR.userData.ankle,t.weapon==="machete"&&this.buildMachete(m.hand);const v=Kg(),g=new Ae({map:v,transparent:!0,opacity:.4,depthWrite:!1,color:0});this.shadow=new wt(new Me(1.3,1.3),g),this.shadow.rotation.x=-Math.PI/2,this.shadow.position.y=.012,this.shadow.renderOrder=1,n.add(this.shadow),this.joints={hips:r,spine:a,chest:o,neck:u,head:d,shoulderL:f.shoulder,elbowL:f.elbow,wristL:f.wrist,shoulderR:m.shoulder,elbowR:m.elbow,wristR:m.wrist,hipL:this.hipL,kneeL:this.kneeL,ankleL:this.ankleL,hipR:this.hipR,kneeR:this.kneeR,ankleR:this.ankleR};for(const[p,M]of Object.entries(this.joints)){const w=oe[p]||[0,0,0];M.rotation.set(w[0],w[1],w[2])}this.curPose={...oe},this.baseY=.84,t.scale&&n.scale.setScalar(t.scale)}buildArm(t){const e=new ge;e.position.set(.178*t,.228,0),this.chest.add(e),at(e,me(),this.mats.top,0,-.004,0,.048,.045,.047),at(e,wn(.05,.17),this.mats.skin,0,-.145,0),at(e,me(),this.mats.skin,0,-.155,.022,.043,.065,.039),this.opts.outfit==="gi"&&(at(e,wn(.056,.18),this.mats.top,0,-.145,0),at(e,Pn(.056,.052,.035,8),this.mats.top2,0,-.272,0));const n=new ge;n.position.y=-.285,e.add(n),at(n,me(),this.mats.skin,0,0,0,.048,.052,.048),at(n,me(),this.mats.skin,0,-.004,-.032,.02,.032,.016),at(n,wn(.043,.17),this.mats.skin,0,-.125,0),at(n,me(),this.mats.skin,0,-.055,.018,.042,.055,.037),(this.opts.outfit==="wingchun"||this.opts.outfit==="gi")&&(at(n,Pn(.048,.045,.115,8),this.mats.wrap,0,-.2,0),at(n,Te(),this.mats.top2,0,-.085,.028,.088,.01,.028,.25,0,0));const i=new ge;i.position.y=-.26,n.add(i),at(i,me(),this.mats.skin,0,0,0,.034,.03,.034);const r=new ge;i.add(r),at(r,Yi(.066,.072,.056,.02),this.mats.skin,0,-.045,.002),at(r,Yi(.065,.036,.052,.014),this.mats.skin,0,-.08,.006),at(r,me(),this.mats.skin,0,-.073,.028,.062,.02,.025);for(let a=-1;a<=1;a++)at(r,Te(),this.mats.skinDark,a*.017,-.088,.03,.0035,.03,.008);return at(r,wn(.015,.026),this.mats.skin,0,-.056,.032,1,1,1,0,0,.9),{shoulder:e,elbow:n,wrist:i,hand:r}}buildLeg(t){const e=new ge;e.position.set(.098*t,-.025,0),this.hips.add(e),at(e,wn(.08,.21),this.mats.pants,0,-.19,0),at(e,me(),this.mats.pants,0,-.19,.018,.068,.11,.058),at(e,Te(),this.mats.pants,0,-.04,.055,.125,.012,.04,.1,0,0);const n=new ge;n.position.y=-.39,e.add(n),at(n,me(),this.mats.pants,0,0,0,.067,.064,.067),at(n,Te(),this.mats.pants,0,-.018,.052,.1,.012,.032,.18,0,0),at(n,wn(.055,.21),this.mats.pants,0,-.16,0),at(n,me(),this.mats.pants,0,-.09,-.024,.05,.085,.042);const i=new ge;return i.position.y=-.35,n.add(i),at(i,Yi(.1,.072,.24,.03),this.mats.shoes,0,-.043,.045),at(i,Yi(.106,.02,.25,.01),this.mats.sole,0,-.082,.045),at(i,me(),this.mats.shoes,0,-.058,.158,.05,.026,.048),at(i,me(),this.mats.shoes,0,-.034,-.058,.044,.044,.038),at(i,Te(),this.mats.wrap,0,-.02,.062,.086,.012,.11,.08,0,0),at(i,wn(.048,.06),this.mats.shoes,0,.005,-.005),e.userData.knee=n,e.userData.ankle=i,e}buildMachete(t){const e=new ge;e.position.set(0,-.07,.015),e.rotation.set(.1,0,0),t.add(e),at(e,Pn(.016,.018,.13,6),this.mats.metalDark,0,.02,0),at(e,Te(),this.mats.metalDark,0,-.045,.01,.062,.014,.026);const n=new xh;n.moveTo(-.026,0),n.lineTo(.03,0),n.lineTo(.036,-.35),n.lineTo(.014,-.46),n.lineTo(-.03,-.44),n.lineTo(-.032,-.08),n.lineTo(-.026,0);const i=new Yo(n,{depth:.007,bevelEnabled:!0,bevelSize:.003,bevelThickness:.002,bevelSegments:1,steps:1});i.translate(0,0,-.0035);const r=new wt(i,this.mats.blade);r.position.y=-.052,e.add(r),at(e,Te(),this.mats.metal,.031,-.1,0,.006,.36,.008),this.weapon=e,this.blade=r}setFlash(t=1){this.flash=Math.max(this.flash,t)}animate(t,e={}){this.time+=t;const n=this.time,i=e.state||"idle",r=Yn(e.speed||0,0,1),a=e.rate||12;let o=oe;i==="idle"?o=Vg:i==="guard"?o=oe:i==="block"?o=Ms($i.block,1):i==="dodge"?o=Ms($i.dodge,.35):i==="hit"?o=Ms($i.hit,.22):i==="victory"&&(o=Ms($i.victory,1));const l=r>.04&&i!=="attack"&&i!=="block";if(l){const m=8.5+r*6.5;this.stepPhase+=t*m;const v=Math.sin(this.stepPhase),g=Math.cos(this.stepPhase),p=.36*r,M=Math.max(0,-v),w=Math.max(0,v),S=Math.max(0,v),A=Math.max(0,-v);o={...o,hips:[o.hips[0]+.025*r,o.hips[1]+v*.085*r,o.hips[2]+g*.028*r],spine:[o.spine[0]+.06*r,o.spine[1]-v*.05*r,o.spine[2]-g*.015*r],chest:[o.chest[0],o.chest[1]-v*.075*r,o.chest[2]],hipL:[o.hipL[0]-v*p-.045,0,o.hipL[2]],hipR:[o.hipR[0]+v*p-.045,0,o.hipR[2]],kneeL:[o.kneeL[0]+M*.58*r,0,0],kneeR:[o.kneeR[0]+w*.58*r,0,0],ankleL:[o.ankleL[0]+M*.2-S*.16,0,0],ankleR:[o.ankleR[0]+w*.2-A*.16,0,0],shoulderL:[o.shoulderL[0]-v*.09*r,o.shoulderL[1],o.shoulderL[2]+v*.025*r],shoulderR:[o.shoulderR[0]+v*.09*r,o.shoulderR[1],o.shoulderR[2]-v*.025*r],elbowL:[o.elbowL[0]+S*.06*r,0,0],elbowR:[o.elbowR[0]+A*.06*r,0,0]}}else i!=="attack"&&(this.stepPhase*=Math.pow(.02,t));if(!l&&i!=="attack"){const m=Math.sin(n*.58)*.012;o={...o,hips:[o.hips[0],o.hips[1]+Math.sin(n*.29)*.018,o.hips[2]+m],spine:[o.spine[0],o.spine[1]-Math.sin(n*.29)*.01,o.spine[2]-m*.35]}}if(e.attackPose&&$i[e.attackPose]&&(o=Ms($i[e.attackPose],e.attackT||0)),e.turn){const m=Yn(e.turn,-.8,.8);o={...o,chest:[o.chest[0],o.chest[1]+m*.16,o.chest[2]],spine:[o.spine[0],o.spine[1]+m*.07,o.spine[2]]}}if(e.hit>0){const m=Math.sin(Yn(e.hit,0,1)*Math.PI);o={...o,spine:[o.spine[0]-.28*m,o.spine[1]-.12*m,o.spine[2]],chest:[o.chest[0]-.12*m,o.chest[1],o.chest[2]],head:[o.head[0]-.3*m,o.head[1],o.head[2]],shoulderL:[o.shoulderL[0]+.3*m,o.shoulderL[1],o.shoulderL[2]+.15*m],shoulderR:[o.shoulderR[0]+.3*m,o.shoulderR[1],o.shoulderR[2]-.15*m]}}const c=Math.sin(n*1.55)*.012,h=Math.sin(n*.85)*.012;if(o={...o,spine:[o.spine[0]+c,o.spine[1]+h,o.spine[2]],chest:[o.chest[0]+c*.6,o.chest[1]-h*.5,o.chest[2]],shoulderL:[o.shoulderL[0]-c*.8,o.shoulderL[1],o.shoulderL[2]],shoulderR:[o.shoulderR[0]-c*.8,o.shoulderR[1],o.shoulderR[2]]},e.lookAt){const m=e.lookAt.x-this.root.position.x,v=e.lookAt.z-this.root.position.z;let p=Math.atan2(m,v)-this.root.rotation.y;for(;p>Math.PI;)p-=kr;for(;p<-Math.PI;)p+=kr;const M=e.lookAt.y-(this.root.position.y+1.45);this.lookYaw=nn(this.lookYaw,Yn(p,-.8,.8)*.62,8,t),this.lookPitch=nn(this.lookPitch,Yn(-Math.atan2(M,Math.max(1,Math.hypot(m,v)))*.6,-.35,.35),8,t)}else{const m=i==="idle"?Math.sin(n*.37)*.16:0;this.lookYaw=nn(this.lookYaw,m,i==="idle"?1.6:5,t),this.lookPitch=nn(this.lookPitch,0,5,t)}o={...o,head:[o.head[0]+this.lookPitch,o.head[1]+this.lookYaw,o.head[2]],neck:[o.neck[0],o.neck[1]+this.lookYaw*.35,o.neck[2]]};const u=e.attackPose?30:a;for(const m of Oh){const v=this.joints[m];if(!v)continue;const g=o[m]||[0,0,0];v.rotation.x=nn(v.rotation.x,g[0],u,t),v.rotation.y=nn(v.rotation.y,g[1],u,t),v.rotation.z=nn(v.rotation.z,g[2],u,t)}const d=(l?Math.abs(Math.sin(this.stepPhase*2))*.028*r:0)+Math.sin(n*1.5)*.004+(i==="dodge"?-.07:0);this.body.position.y=nn(this.body.position.y,d,14,t);const f=l?Math.sin(this.stepPhase)*.014*r:Math.sin(n*.58)*.005;if(this.body.position.x=nn(this.body.position.x,f,8,t),this.hips.position.y=nn(this.hips.position.y,this.baseY-(e.crouch||0),10,t),this.ponytail&&(this.tailLag=nn(this.tailLag||0,Yn(-(e.turn||0)*.55,-.45,.45),4.5,t),this.ponytail.rotation.x=Math.sin(n*2.2)*.07+r*.24+Math.sin(this.stepPhase*2)*.035*r,this.ponytail.rotation.z=Math.sin(n*1.6+1)*.1+this.tailLag),this.flash>0){this.flash=Math.max(0,this.flash-t*7);const m=this.flash*this.flash;for(const v of this.flashMats)v.emissive&&v.emissive.setRGB(m*.85,m*.28,m*.16)}this.weaponGlow>0&&(this.weaponGlow=Math.max(0,this.weaponGlow-t*2.2),this.mats.blade&&this.mats.blade.emissive.setRGB(this.weaponGlow*.9,this.weaponGlow*.12,this.weaponGlow*.08)),e.lean?(this.body.rotation.z=nn(this.body.rotation.z,e.lean,10,t),this.body.rotation.x=nn(this.body.rotation.x,e.leanX||0,10,t)):(this.body.rotation.z=nn(this.body.rotation.z,0,8,t),this.body.rotation.x=nn(this.body.rotation.x,0,8,t))}setWeaponGlow(t){this.weaponGlow=Math.max(this.weaponGlow||0,t)}getHandPosition(t="R",e=new L){return(t==="R"?this.handR:this.handL).getWorldPosition(e)}dispose(){for(const t of Object.values(this.mats))t.dispose?.()}}let vr;function Kg(){if(vr)return vr;const s=document.createElement("canvas");s.width=s.height=128;const t=s.getContext("2d"),e=t.createRadialGradient(64,64,8,64,64,62);return e.addColorStop(0,"rgba(0,0,0,0.95)"),e.addColorStop(.55,"rgba(0,0,0,0.5)"),e.addColorStop(1,"rgba(0,0,0,0)"),t.fillStyle=e,t.fillRect(0,0,128,128),vr=new an(s),vr}const Ua={lin:{palette:"lin",outfit:"wingchun",hair:"ponytail",headband:!1,weapon:null,name:"LIN",style:"WING CHUN",maxHp:120,speed:3.55},kenta:{palette:"kenta",outfit:"gi",hair:"short",headband:!0,weapon:null,name:"KENTA",style:"KYOKUSHIN KARATE",maxHp:132,speed:3.2},thug:{palette:"thug",outfit:"tank",hair:"short",weapon:null,name:"THUG",style:"STREET",maxHp:34,speed:2.75},machete:{palette:"machete",outfit:"hoodie",hair:"hood",mask:!0,weapon:"machete",name:"MACHETE",style:"BUTCHER",maxHp:38,speed:2.85},bruiser:{palette:"bruiser",outfit:"tank",hair:"bald",beard:!0,weapon:null,name:"BRUISER",style:"BRAWLER",maxHp:58,speed:2.45,scale:1.12},enforcer:{palette:"enforcer",outfit:"hoodie",hair:"bandana",mask:!0,weapon:"machete",name:"THE BUTCHER",style:"ENFORCER",maxHp:90,speed:2.95,scale:1.08}},_n=Math.PI*2,mt=(s=0,t=1)=>s+Math.random()*(t-s);function zs(s,t,e,n=[1,1],i=!0){const r=document.createElement("canvas");r.width=s,r.height=t;const a=r.getContext("2d");e(a,s,t);const o=new an(r);return o.wrapS=o.wrapT=Is,o.repeat.set(n[0],n[1]),i&&(o.colorSpace=be),o.anisotropy=4,o}function Kr(s,t,e,n,i,r=1){for(let a=0;a<n;a++){const o=Math.random()*255|0;s.fillStyle=`rgba(${o},${o},${o},${i*Math.random()})`,s.fillRect(Math.random()*t,Math.random()*e,r*(.5+Math.random()),r*(.5+Math.random()))}}function Jg(){return zs(512,512,(s,t,e)=>{s.fillStyle="#242523",s.fillRect(0,0,t,e);const n=128;for(let i=0;i<e;i+=n)for(let r=0;r<t;r+=n){const a=30+Math.random()*18;s.fillStyle=`rgb(${a|0},${a+1|0},${a-1|0})`,s.fillRect(r+2,i+2,n-4,n-4);for(let o=0;o<22;o++)s.fillStyle=`rgba(${Math.random()*30+20|0},${Math.random()*28+20|0},${Math.random()*24+18|0},${.1+Math.random()*.2})`,s.beginPath(),s.ellipse(r+Math.random()*n,i+Math.random()*n,2+Math.random()*20,1+Math.random()*12,Math.random()*3,0,_n),s.fill();if(Math.random()<.14){s.strokeStyle="rgba(8,8,8,.65)",s.lineWidth=1,s.beginPath();let o=r+Math.random()*n,l=i+2;s.moveTo(o,l);for(let c=0;c<5;c++)o+=mt(-18,18),l+=mt(12,30),s.lineTo(o,l);s.stroke()}}s.strokeStyle="rgba(7,8,7,.85)",s.lineWidth=4;for(let i=0;i<=t;i+=n)s.beginPath(),s.moveTo(i,0),s.lineTo(i,e),s.stroke(),s.beginPath(),s.moveTo(0,i),s.lineTo(t,i),s.stroke();for(let i=0;i<12;i++){const r=Math.random()*t,a=Math.random()*e,o=mt(10,70),l=s.createRadialGradient(r,a,1,r,a,o);l.addColorStop(0,`rgba(9,8,6,${mt(.2,.5)})`),l.addColorStop(1,"rgba(9,8,6,0)"),s.fillStyle=l,s.beginPath(),s.arc(r,a,o,0,_n),s.fill()}Kr(s,t,e,9e3,.1,1.5)},[3,26])}function Qg(){return zs(512,512,(s,t,e)=>{s.fillStyle="#343630",s.fillRect(0,0,t,e);for(let i=0;i<70;i++){const r=Math.random()*t,a=Math.random()*e;s.fillStyle=`rgba(${mt(45,72)|0},${mt(46,70)|0},${mt(38,58)|0},${mt(.08,.3)})`,s.beginPath(),s.ellipse(r,a,mt(10,70),mt(6,40),Math.random()*3,0,_n),s.fill()}for(let i=0;i<9;i++){const r=Math.random()*t,a=Math.random()*e*.8,o=mt(25,90),l=mt(18,60);s.fillStyle="rgba(24,20,17,.8)",s.beginPath(),s.moveTo(r,a);for(let c=0;c<7;c++)s.lineTo(r+Math.cos(c/7*_n)*o*mt(.5,1),a+Math.sin(c/7*_n)*l*mt(.5,1));s.closePath(),s.fill(),s.strokeStyle="rgba(16,14,12,.5)",s.lineWidth=1;for(let c=0;c<5;c++)s.beginPath(),s.moveTo(r-o*.5,a+c*l/5),s.lineTo(r+o*.5,a+c*l/5),s.stroke()}for(let i=0;i<26;i++){const r=Math.random()*t,a=s.createLinearGradient(0,0,0,e);a.addColorStop(0,`rgba(12,14,12,${mt(.1,.32)})`),a.addColorStop(.7,`rgba(12,14,12,${mt(.04,.15)})`),a.addColorStop(1,"rgba(12,14,12,0)"),s.fillStyle=a,s.fillRect(r,0,mt(1,8),e)}const n=s.createLinearGradient(0,e*.62,0,e);n.addColorStop(0,"rgba(9,9,8,0)"),n.addColorStop(1,"rgba(9,9,8,.72)"),s.fillStyle=n,s.fillRect(0,e*.62,t,e*.38),Kr(s,t,e,7e3,.12,1.4)},[10,2])}function jg(){return zs(256,256,(s,t,e)=>{s.fillStyle="#252622",s.fillRect(0,0,t,e),Kr(s,t,e,3500,.14,2);for(let n=0;n<10;n++){const i=Math.random()*t,r=Math.random()*e,a=s.createRadialGradient(i,r,1,i,r,mt(15,60));a.addColorStop(0,"rgba(8,8,7,.5)"),a.addColorStop(1,"rgba(8,8,7,0)"),s.fillStyle=a,s.beginPath(),s.arc(i,r,60,0,_n),s.fill()}},[4,20])}function Fa(){return zs(256,256,(s,t,e)=>{s.fillStyle="#2c3032",s.fillRect(0,0,t,e);for(let n=0;n<120;n++)s.fillStyle=`rgba(${mt(30,80)|0},${mt(30,70)|0},${mt(30,60)|0},${mt(.05,.25)})`,s.fillRect(0,Math.random()*e,t,mt(.5,2));for(let n=0;n<16;n++){const i=Math.random()*t,r=Math.random()*e,a=mt(3,20),o=s.createRadialGradient(i,r,1,i,r,a);o.addColorStop(0,"rgba(70,40,20,.5)"),o.addColorStop(1,"rgba(70,40,20,0)"),s.fillStyle=o,s.beginPath(),s.arc(i,r,a,0,_n),s.fill()}Kr(s,t,e,2500,.12,1)},[1,1])}function Zi(s="rgba(255,255,255,1)",t="rgba(255,255,255,0)",e=128){const n=document.createElement("canvas");n.width=n.height=e;const i=n.getContext("2d"),r=i.createRadialGradient(e/2,e/2,1,e/2,e/2,e/2);r.addColorStop(0,s),r.addColorStop(.45,"rgba(255,255,255,.35)"),r.addColorStop(1,t),i.fillStyle=r,i.fillRect(0,0,e,e);const a=new an(n);return a.colorSpace=be,a}function tx(){return zs(128,256,(s,t,e)=>{const n=s.createLinearGradient(0,0,0,e);n.addColorStop(0,"rgba(255,255,255,.7)"),n.addColorStop(.35,"rgba(255,255,255,.18)"),n.addColorStop(1,"rgba(255,255,255,0)"),s.fillStyle=n,s.fillRect(0,0,t,e);const i=s.createLinearGradient(0,0,t,0);i.addColorStop(0,"rgba(0,0,0,1)"),i.addColorStop(.25,"rgba(0,0,0,0)"),i.addColorStop(.75,"rgba(0,0,0,0)"),i.addColorStop(1,"rgba(0,0,0,1)"),s.globalCompositeOperation="destination-out",s.fillStyle=i,s.fillRect(0,0,t,e)})}function ex(){const s=document.createElement("canvas");s.width=s.height=256;const t=s.getContext("2d");t.clearRect(0,0,256,256);for(let n=0;n<26;n++){const i=128+mt(-40,40),r=128+mt(-34,34),a=mt(6,34);t.fillStyle=`rgba(${mt(70,120)|0},${mt(4,16)|0},${mt(6,16)|0},${mt(.4,.9)})`,t.beginPath(),t.ellipse(i,r,a,a*mt(.5,1),Math.random()*3,0,_n),t.fill()}for(let n=0;n<16;n++)t.strokeStyle=`rgba(${mt(70,110)|0},8,8,${mt(.3,.7)})`,t.lineWidth=mt(1,4),t.beginPath(),t.moveTo(128+mt(-30,30),128+mt(-20,20)),t.lineTo(128+mt(-90,90),128+mt(-90,90)),t.stroke();const e=new an(s);return e.colorSpace=be,e}function nx(s,t,e=78){const n=document.createElement("canvas");n.width=512,n.height=256;const i=n.getContext("2d");i.clearRect(0,0,512,256),i.translate(256,140),i.rotate(mt(-.06,.06)),i.font=`900 ${e}px Impact, "Arial Black", sans-serif`,i.textAlign="center",i.textBaseline="middle";for(let a=0;a<9;a++)i.fillStyle=t,i.globalAlpha=mt(.05,.14),i.fillText(s,mt(-4,4),mt(-4,4));i.globalAlpha=.82,i.fillStyle=t,i.fillText(s,0,0),i.globalAlpha=.55;for(let a=0;a<10;a++){const o=mt(-200,200);i.fillRect(o,40,mt(1,3),mt(10,60))}const r=new an(n);return r.colorSpace=be,r}function ix(s,t="#ff2b22",e="#0b0a09"){const n=document.createElement("canvas");n.width=256,n.height=128;const i=n.getContext("2d");i.fillStyle=e,i.fillRect(0,0,256,128),i.strokeStyle="rgba(255,255,255,.12)",i.lineWidth=3,i.strokeRect(6,6,244,116),i.font='900 62px "Arial Narrow", Impact, sans-serif',i.textAlign="center",i.textBaseline="middle",i.fillStyle=t,i.shadowColor=t,i.shadowBlur=18,i.fillText(s,128,68);const r=new an(n);return r.colorSpace=be,r}function sx(s){const t=document.createElement("canvas");t.width=128,t.height=96;const e=t.getContext("2d");e.clearRect(0,0,128,96),e.font='700 52px "Arial Narrow", Arial, sans-serif',e.textAlign="center",e.textBaseline="middle",e.fillStyle="rgba(210,200,170,.62)",e.fillText(s,64,50);const n=new an(t);return n.colorSpace=be,n}function rx(s){const t=document.createElement("canvas");t.width=256,t.height=360;const e=t.getContext("2d");s===0?(e.fillStyle="#b9b2a0",e.fillRect(0,0,256,360),e.fillStyle="#242220",e.font='900 40px "Arial Narrow", sans-serif',e.textAlign="center",e.fillText("MISSING",128,56),e.fillStyle="#3c3a35",e.fillRect(48,80,160,180),e.fillStyle="#5a564c",e.beginPath(),e.arc(128,150,42,0,_n),e.fill(),e.fillRect(86,190,84,70),e.fillStyle="#2a2825",e.font="600 14px Arial",e.fillText("HAVE YOU SEEN HIM?",128,290),e.font="11px Arial",e.fillText("LAST SEEN · 4TH FLOOR · 03:00",128,312)):(e.fillStyle="#8f1a18",e.fillRect(0,0,256,360),e.fillStyle="#0e0d0c",e.fillRect(12,12,232,336),e.fillStyle="#d8cbb2",e.font='900 46px "Arial Narrow", sans-serif',e.textAlign="center",e.fillText("NO",128,90),e.fillText("ENTRY",128,140),e.strokeStyle="#c22a26",e.lineWidth=5,e.beginPath(),e.arc(128,236,58,0,_n),e.stroke(),e.beginPath(),e.moveTo(88,196),e.lineTo(168,276),e.stroke(),e.fillStyle="rgba(216,203,178,.5)",e.font="11px Arial",e.fillText("AUTHORIZED PERSONNEL",128,330));const n=new an(t);return n.colorSpace=be,n}class ax{constructor(t,e={}){this.scene=t,this.time=0,this.fixtures=[],this.anims=[],this.mobile=!!e.mobile,this.bounds={x:2.42,zMin:-24,zMax:24},this.spawnZ=-14,this.build()}build(){const t=this.scene,e=60,n=3.2,i=3.45;t.fog=new zo(526859,11,46),t.background=new Gt(395272);const r=new Bd(6125700,1380364,.95);t.add(r),this.hemi=r;const a=new Gd(2964032,.55);t.add(a);const o=new ic(10467010,.85);o.position.set(-6,8,6),t.add(o);const l=new ic(16764832,.35);l.position.set(5,5,-8),t.add(l);const c=Jg(),h=Qg(),u=jg(),d=Fa(),f=new Ne({map:c,color:10132118,shininess:48,specular:2895920}),m=new wt(new Me(n*2,e),f);m.rotation.x=-Math.PI/2,m.position.set(0,0,0),t.add(m);const v=new De({map:h,color:9145476}),g=new Me(e,i),p=new wt(g,v);p.rotation.y=Math.PI/2,p.position.set(-n,i/2,0),t.add(p);const M=new wt(g,v);M.rotation.y=-Math.PI/2,M.position.set(n,i/2,0),t.add(M);const w=new De({map:u,color:6974308}),S=new wt(new Me(n*2,e),w);S.rotation.x=Math.PI/2,S.position.y=i,t.add(S);const A=new De({map:h.clone(),color:7171688});A.map.repeat.set(1,1);for(const I of[-e/2,e/2]){const O=new wt(new Me(n*2,i),A);O.position.set(0,i/2,I),O.rotation.y=I<0?0:Math.PI,t.add(O)}const T=new Ne({map:d,color:6250844,shininess:18,specular:1645081});for(const I of[-1,1]){const O=new wt(new Me(e,1.05),T);O.rotation.y=I*Math.PI/2,O.position.set(I*(n-.012),.53,0),t.add(O);const V=new wt(new ae(.06,.07,e),new Ne({color:2895145,shininess:30}));V.position.set(I*(n-.03),1.07,0),t.add(V)}const _=new De({color:5000519}),E=new De({color:2763560}),U=new ae(.34,i,.46),C=new ae(n*2,.28,.34);for(let I=-27;I<=27;I+=6){for(const V of[-1,1]){const D=new wt(U,_);D.position.set(V*(n-.12),i/2,I),t.add(D);const G=new wt(new ae(.42,.08,.54),E);G.position.set(V*(n-.14),1.12,I),t.add(G)}const O=new wt(C,E);O.position.set(0,i-.14,I),t.add(O)}this.buildPipes(t,n,i),this.buildDoors(t,n,i),this.buildWindows(t,n,i),this.buildLights(t,i),this.buildProps(t,n,i),this.buildDecals(t,n,i),this.buildEnd(t,n,i,e),this.buildDust(t,n,i,e),this.buildDebris(t,n)}buildPipes(t,e,n){const i=new Ne({color:3882298,shininess:50,specular:5592405}),r=new De({color:4862758});for(const u of[-1,1]){for(let d=0;d<3;d++){const f=2.25+d*.28,m=new wt(new ui(.035+d*.012,.035+d*.012,58,6),d===1?r:i);m.rotation.x=Math.PI/2,m.position.set(u*(e-.18-d*.05),f,0),t.add(m)}for(let d=-27;d<28;d+=9){const f=new wt(new ae(.16,.9,.05),i);f.position.set(u*(e-.2),2.4,d),t.add(f)}}const a=new Ae({color:789516});for(let u=0;u<5;u++){const d=-22+u*10+mt(-2,2),f=new uh([new L(-e+.3,3.2,d),new L(-1.4+mt(-.4,.4),2.5+mt(-.3,.2),d+mt(-1,1)),new L(.2+mt(-.5,.5),2.72+mt(-.2,.3),d+mt(-1.2,1.2)),new L(e-.3,3.15,d+mt(-1,1))]),m=new wt(new Zo(f,16,.012,3,!1),a);t.add(m)}const o=new ge;o.position.set(.9,3.32,5.4);const l=new wt(new ui(.008,.008,.9,3),a);l.position.y=-.45,o.add(l);const c=new Ae({color:8028284}),h=new wt(new ui(.024,.024,1.1,6),c);h.position.set(0,-1,0),h.rotation.z=.7,o.add(h),t.add(o)}buildDoors(t,e,n){const i=new Ne({map:Fa(),color:7303531,shininess:22,specular:2236962}),r=new De({color:2566181}),a=new Ae({color:197379}),o=[{z:-19,side:-1,num:"07",open:!1},{z:-11,side:1,num:"09",open:!1},{z:-3,side:-1,num:"11",open:!0},{z:8,side:1,num:"12",open:!1},{z:16,side:-1,num:"14",open:!1},{z:23,side:1,num:"16",open:!0}];for(const c of o){const h=new ge;if(h.position.set(c.side*(e-.02),0,c.z),h.rotation.y=c.side>0?Math.PI:0,c.open){const g=new wt(new Me(1.2,2.25),a);g.position.set(-c.side*.03,1.12,0),g.rotation.y=c.side>0?Math.PI:0,h.add(g);const p=new Cs(7998733,this.mobile?1.1:1.5,3.2,2);p.position.set(-c.side*.6,1.7,0),h.add(p),this.anims.push({kind:"light",light:p,seed:mt(0,10)})}const u=new wt(new ae(.1,2.42,1.32),r);u.position.set(-c.side*.01,1.21,0),h.add(u);const d=new wt(new ae(.06,2.18,1.08),i);d.position.set(-c.side*.06,1.09,0),c.open&&(d.rotation.y=c.side*.95,d.position.x=-c.side*.05),h.add(d);for(const g of[.55,1.62]){const p=new wt(new ae(.012,.55,.62),r);p.position.set(-c.side*.1,g,0),c.open||h.add(p)}const f=new wt(new fi(.038,6,5),new Ne({color:10261122,shininess:80}));f.position.set(-c.side*.14,1.03,.38),h.add(f);const m=sx(c.num),v=new wt(new Me(.2,.15),new Ae({map:m,transparent:!0}));v.position.set(-c.side*.13,2.06,0),v.rotation.y=c.side>0?-Math.PI/2:Math.PI/2,h.add(v),t.add(h)}const l=new Ae({color:14267178,side:on});for(let c=0;c<2;c++){const h=new wt(new Me(3,.1),l);h.position.set(-e+.3,1.45+c*.28,-3.05+c*.05),h.rotation.set(.1,Math.PI/2,.06),t.add(h)}}buildWindows(t,e,n){const i=new Ae({color:2573658}),r=new Ae({map:Zi("rgba(120,180,215,.9)","rgba(30,60,90,0)"),transparent:!0,blending:rn,depthWrite:!1}),a=new De({color:4008990}),o=new De({color:2763560}),l=new Ae({map:tx(),color:10471391,transparent:!0,opacity:.18,blending:rn,depthWrite:!1,side:on}),c=[-16,1,18];for(const h of c){const u=new ge;u.position.set(e-.02,0,h);const d=new wt(new Me(1.9,1.35),i);d.position.set(-.02,2,0),d.rotation.y=-Math.PI/2,u.add(d);const f=new wt(new Me(2.6,2),r);f.position.set(-.15,2,0),f.rotation.y=-Math.PI/2,u.add(f);const m=new wt(new ae(.12,1.55,2.1),o);m.position.set(.02,2,0),u.add(m);for(let p=0;p<4;p++){const M=new wt(new ae(.05,.15,2),a);M.position.set(-.09,1.45+p*.4,mt(-.1,.1)),M.rotation.x=mt(-.1,.1),u.add(M)}const v=new wt(new Me(3,2.4),new Ae({map:Zi("rgba(90,150,190,.5)","rgba(20,40,60,0)"),transparent:!0,blending:rn,depthWrite:!1}));v.rotation.x=-Math.PI/2,v.position.set(-1.7,.018,h),t.add(v);const g=new wt(new Me(2.1,4.6),l);g.position.set(1.7,2.15,h),g.rotation.set(0,-Math.PI/2,-.62),t.add(g),t.add(u)}}buildLights(t,e){const n=new De({color:2829610}),i=new ae(.07,.045,1.28),r=new ae(.28,.1,1.5),a=new Dn({map:Zi("rgba(255,235,190,.85)","rgba(255,200,120,0)"),transparent:!0,blending:rn,depthWrite:!1,opacity:.5}),o=[{z:23,color:16767392,mode:"steady"},{z:16,color:16764818,mode:"flicker"},{z:9,color:16767392,mode:"dying"},{z:2,color:16764818,mode:"flicker"},{z:-5,color:16767392,mode:"steady"},{z:-12,color:16762762,mode:"flicker"},{z:-19,color:16767392,mode:"dying"},{z:-26,color:16764818,mode:"steady"}],l=new Set(this.mobile?[0,3,5,7]:[0,1,2,3,4,5,6,7]);o.forEach((u,d)=>{const f=u.z,m=new ge;m.position.set(0,e-.18,f);const v=new wt(r,n);m.add(v);const g=new wt(new ui(.008,.008,.16,3),n);g.position.y=.13,m.add(g);const p=new Ae({color:new Gt(u.color)}),M=new wt(i,p);M.position.y=-.065,m.add(M);const w=new Zn(a.clone());w.scale.set(2.2,2.2,1),w.position.y=-.2,m.add(w);let S=null;l.has(d)&&(S=new Cs(u.color,26,15,2),S.position.set(0,-.35,0),m.add(S)),t.add(m),this.fixtures.push({group:m,tube:M,tubeMat:p,glow:w,light:S,base:1,color:new Gt(u.color),mode:u.mode,seed:d*3.7+mt(0,2),z:f,intensity:1})});const c=new Ae({map:Zi("rgba(255,210,150,.55)","rgba(120,80,40,0)"),transparent:!0,blending:rn,depthWrite:!1,opacity:.3});for(const u of this.fixtures){const d=new wt(new Me(3.4,5.2),c);d.rotation.x=-Math.PI/2,d.position.set(0,.016,u.z),t.add(d),u.pool=d}const h=new Cs(16718352,9,8,2);h.position.set(0,2.6,-28.5),t.add(h),this.exitLight=h}buildProps(t,e,n){const i=new Ne({color:5133138,shininess:40,specular:3815994}),r=new De({color:4863272}),a=new De({color:1842203}),o=new De({color:1513754});for(let M=0;M<4;M++){const w=new wt(new ae(.45,1.85,.46),i);w.position.set(-e+.36,.93,20.2+M*.48),t.add(w);const S=new wt(new ae(.02,.2,.3),a);S.position.set(-e+.58,1.55,20.2+M*.48),t.add(S)}const l=(M,w,S=1,A=0)=>{const T=new wt(new ae(.55*S,.45*S,.55*S),r);T.position.set(M,.225*S,w),T.rotation.y=A,t.add(T);const _=new wt(new ae(.58*S,.04,.58*S),a);_.position.set(M,.45*S,w),_.rotation.y=A,t.add(_)};l(-2.65,13.2,1.1,.2),l(-2.55,12.6,.8,-.3),l(2.6,-8.4,1.2,.5),l(2.5,-7.8,.7,.1),l(-2.6,-16.5,.9,.4);const c=new ge;c.position.set(1.95,.12,6.4),c.rotation.set(1.35,.4,.2);const h=new wt(new ae(.5,.06,.5),a);c.add(h);for(const[M,w]of[[-.2,-.2],[.2,-.2],[-.2,.2],[.2,.2]]){const S=new wt(new ae(.04,.5,.04),i);S.position.set(M,-.25,w),c.add(S)}const u=new wt(new ae(.5,.55,.05),a);u.position.set(0,.3,-.23),c.add(u),t.add(c);for(const[M,w,S]of[[-2.4,-5.5,.45],[-2.2,-5.9,.32],[2.45,17.4,.4],[2.1,18,.3]]){const A=new wt(new fi(1,8,6),o);A.scale.set(S,S*1.25,S),A.position.set(M,S*1.15,w),t.add(A);const T=new wt(new Wo(S*.3,S*.4,5),o);T.position.set(M,S*2.2,w),t.add(T)}const d=new wt(new ae(.7,.12,1.8),i);d.position.set(2.35,.06,-3),d.rotation.set(0,.3,.06),t.add(d);const f=new Ne({color:659732,shininess:70,specular:5662318,transparent:!0,opacity:.55}),m=[[-1.4,-2.2,1.7,.9],[1.9,-13,1,.5],[-.6,20,.9,.5],[.2,-20,1.3,.6],[1.6,16.8,1,.55]];for(const[M,w,S,A]of m){const T=new wt(new Vo(1,18),f);T.rotation.x=-Math.PI/2,T.scale.set(S,A,1),T.position.set(M,.012,w),t.add(T);const _=new wt(new Me(1.4,2.4),new Ae({map:Zi("rgba(150,190,210,.25)","rgba(30,50,60,0)"),transparent:!0,blending:rn,depthWrite:!1}));_.rotation.x=-Math.PI/2,_.position.set(M,.014,w),_.scale.set(S,A,1),t.add(_)}const v=new De({color:12104354,side:on});for(let M=0;M<16;M++){const w=new wt(new Me(mt(.14,.28),mt(.18,.3)),v);w.rotation.set(-Math.PI/2+mt(-.15,.15),0,mt(0,_n)),w.position.set(mt(-2.5,2.5),.015+M*4e-4,mt(-22,22)),t.add(w)}const g=new ge;g.position.set(-1.7,0,-9.5);const p=new wt(new ae(2.2,.16,.06),new De({color:12886314}));p.position.y=.95,g.add(p);for(const M of[-1.05,1.05]){const w=new wt(new ae(.05,1,.5),i);w.position.set(M,.5,0),g.add(w)}t.add(g)}buildDecals(t,e,n){const i=new Ae({map:ex(),transparent:!0,opacity:.8,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2}),r=[[1.2,.02,-6.5,1.7,-Math.PI/2,0],[-1.8,.02,11,1.1,-Math.PI/2,1],[.4,.02,-18,2.1,-Math.PI/2,2],[2.6,.02,3,.9,-Math.PI/2,3]];for(const[l,c,h,u,d,f]of r){const m=new wt(new Me(u,u),i);m.rotation.set(d,0,f*1.3),m.position.set(l,c,h),t.add(m)}for(const[l,c,h,u]of[[-1,-7.2,1.25,1.2],[1,9.8,1.5,.9],[1,-14.5,.95,1.4]]){const d=new wt(new Me(u,u*1.3),i);d.position.set(l*(e-.02),h,c),d.rotation.y=l>0?-Math.PI/2:Math.PI/2,t.add(d)}const a=[{side:-1,z:5.2,y:1.9,text:"NO WAY OUT",color:"#8e1d1a",scale:2.6},{side:1,z:-7.5,y:1.6,text:"THEY HEAR YOU",color:"#b8b09c",scale:2.4},{side:-1,z:-14.5,y:1.2,text:"RUN",color:"#a32420",scale:1.7},{side:1,z:13.8,y:1.85,text:"13",color:"#c3b99f",scale:1.3}];for(const l of a){const c=nx(l.text,l.color),h=new wt(new Me(l.scale,l.scale*.5),new Ae({map:c,transparent:!0,opacity:.88,depthWrite:!1}));h.position.set(l.side*(e-.025),l.y,l.z),h.rotation.y=l.side>0?-Math.PI/2:Math.PI/2,t.add(h)}for(const[l,c,h,u]of[[-1,1.2,0,1.55],[1,-1.5,1,1.65],[1,21,0,1.4]]){const d=rx(h),f=new wt(new Me(.52,.73),new De({map:d,color:10131082}));f.position.set(l*(e-.025),u,c),f.rotation.y=l>0?-Math.PI/2:Math.PI/2,f.rotation.z=mt(-.06,.06),t.add(f)}const o=new Ae({color:7212816,transparent:!0,opacity:.55,depthWrite:!1});for(let l=0;l<5;l++){const c=1.8+mt(-.2,.3),h=-11.5+l*.35,u=new wt(new Me(.16,.24),o);u.position.set(c,1.25+mt(-.15,.3),h),u.rotation.y=-Math.PI/2,t.add(u)}}buildEnd(t,e,n,i){const r=new De({color:2237216}),a=new Ne({map:Fa(),color:5921879,shininess:30}),o=new ge;o.position.set(0,0,-i/2+.03);const l=new wt(new ae(2.4,2.6,.12),r);l.position.y=1.3,o.add(l);for(const f of[-1,1]){const m=new wt(new ae(1.04,2.35,.08),a);m.position.set(f*.53,1.18,.06),o.add(m);const v=new wt(new ae(.7,.06,.08),new Ne({color:9341565,shininess:80}));v.position.set(f*.53,1.05,.12),o.add(v)}const c=new wt(new Me(1.1,.55),new Ae({map:ix("EXIT"),transparent:!0}));c.position.set(0,2.82,.1),o.add(c);const h=new Zn(new Dn({map:Zi("rgba(255,40,25,.55)","rgba(120,0,0,0)"),transparent:!0,blending:rn,depthWrite:!1}));h.scale.set(3.4,3.4,1),h.position.set(0,2.8,.2),o.add(h),t.add(o);const u=new ge;u.position.set(0,0,i/2-.03),u.rotation.y=Math.PI;const d=new wt(new ae(2.2,2.4,.1),new De({color:2894373}));d.position.y=1.2,u.add(d);for(let f=0;f<6;f++){const m=new wt(new ae(2.4,.16,.08),new De({color:4864040}));m.position.set(0,.4+f*.38,.08),m.rotation.z=mt(-.06,.06),u.add(m)}t.add(u)}buildDust(t,e,n,i){const r=this.mobile?180:320,a=new Float32Array(r*3),o=new Float32Array(r);for(let h=0;h<r;h++)a[h*3]=mt(-e+.2,e-.2),a[h*3+1]=mt(.2,n-.2),a[h*3+2]=mt(-i/2,i/2),o[h]=Math.random();const l=new ke;l.setAttribute("position",new xn(a,3));const c=new Ho({color:13615780,size:.017,transparent:!0,opacity:.4,blending:rn,depthWrite:!1,sizeAttenuation:!0});this.dust=new oh(l,c),this.dust.frustumCulled=!1,this.dustSeeds=o,t.add(this.dust)}buildDebris(t,e){const n=this.mobile?46:80,i=new ae(1,1,1),r=new De({color:3815475}),a=new Qu(i,r,n),o=new xe,l=new Ri,c=new On,h=new L,u=new L;for(let d=0;d<n;d++){const m=Math.random()<.7?(Math.random()<.5?-1:1)*mt(1.7,2.85):mt(-1.6,1.6);u.set(m,mt(.01,.06),mt(-24,24)),c.set(mt(-.15,.15),mt(0,_n),mt(-.15,.15)),l.setFromEuler(c);const v=mt(.04,.22);h.set(v*mt(.5,1.4),mt(.015,.055),v*mt(.6,1.8)),o.compose(u,l,h),a.setMatrixAt(d,o)}a.instanceMatrix.needsUpdate=!0,t.add(a)}update(t,e,n){this.time=e;const i=e;for(const r of this.fixtures){let a=1;if(r.mode==="steady")a=.94+Math.sin(i*1.7+r.seed)*.035+Math.sin(i*7.1+r.seed*2)*.012;else if(r.mode==="flicker"){const o=Math.sin(i*9.3+r.seed)*Math.sin(i*3.7+r.seed*3.1),l=Math.sin(i*23.7+r.seed*7.7);a=o>.42?1:l>.5?.55:.12,Math.sin(i*.31+r.seed)>.86&&(a=.08)}else r.mode==="dying"&&(a=Math.sin(i*.7+r.seed)>.15?Math.sin(i*31+r.seed)>.2?.85:.18:.05);a=Math.max(.02,a),r.intensity=a,r.light&&(r.light.intensity=26*a),r.tubeMat.color.copy(r.color).multiplyScalar(.25+a*.95),r.glow.material.opacity=.16+a*.42,r.pool&&(r.pool.material.opacity=.08+a*.22)}if(this.exitLight){const r=.72+Math.sin(i*2.2)*.08+(Math.sin(i*13.1)>.92?-.5:0);this.exitLight.intensity=9*r}for(const r of this.anims)r.kind==="light"&&(r.light.intensity=1.5*(.4+Math.abs(Math.sin(i*2.1+r.seed))*.6));if(this.dust){const r=this.dust.geometry.attributes.position.array,a=this.dustSeeds.length;for(let o=0;o<a;o++){const l=this.dustSeeds[o];r[o*3]+=Math.sin(i*.25+l*9)*.0016,r[o*3+1]+=(.0022+l*.003)*(.4+Math.sin(i*.6+l*5)*.6)*t*30,r[o*3+2]+=Math.cos(i*.2+l*7)*.0014,r[o*3+1]>3.4&&(r[o*3+1]=.2)}this.dust.geometry.attributes.position.needsUpdate=!0}}averageLight(){if(!this.fixtures.length)return 1;let t=0;for(const e of this.fixtures)t+=e.intensity;return t/this.fixtures.length}}function Oa(s,t,e=128){const n=document.createElement("canvas");n.width=n.height=e;const i=n.getContext("2d"),r=i.createRadialGradient(e/2,e/2,1,e/2,e/2,e/2);r.addColorStop(0,s),r.addColorStop(.4,s),r.addColorStop(1,t),i.fillStyle=r,i.fillRect(0,0,e,e);const a=new an(n);return a.colorSpace=be,a}function ox(){const s=document.createElement("canvas");s.width=s.height=128;const t=s.getContext("2d");t.clearRect(0,0,128,128);const e=t.createRadialGradient(64,64,20,64,64,62);e.addColorStop(0,"rgba(255,255,255,0)"),e.addColorStop(.62,"rgba(255,255,255,.05)"),e.addColorStop(.8,"rgba(255,255,255,.95)"),e.addColorStop(.9,"rgba(255,180,110,.5)"),e.addColorStop(1,"rgba(255,120,40,0)"),t.fillStyle=e,t.beginPath(),t.arc(64,64,64,0,Math.PI*2),t.fill();const n=new an(s);return n.colorSpace=be,n}function lx(){const s=document.createElement("canvas");s.width=s.height=256;const t=s.getContext("2d");t.clearRect(0,0,256,256),t.translate(128,128);for(let n=0;n<3;n++)t.beginPath(),t.arc(0,0,100-n*12,-1.35,1.25),t.strokeStyle=n===0?"rgba(255,220,180,.15)":n===1?"rgba(255,255,255,.55)":"rgba(255,255,255,1)",t.lineWidth=n===2?5:16,t.stroke();for(let n=0;n<14;n++){const i=-1.3+Math.random()*2.5,r=82+Math.random()*12;t.strokeStyle=`rgba(255,240,220,${.15+Math.random()*.5})`,t.lineWidth=1+Math.random()*2,t.beginPath(),t.moveTo(Math.cos(i)*r,Math.sin(i)*r),t.lineTo(Math.cos(i)*(r+10+Math.random()*30),Math.sin(i)*(r+10+Math.random()*30)),t.stroke()}const e=new an(s);return e.colorSpace=be,e}function cx(){const s=document.createElement("canvas");s.width=s.height=256;const t=s.getContext("2d");for(let n=0;n<24;n++){const i=128+(Math.random()-.5)*90,r=128+(Math.random()-.5)*80,a=5+Math.random()*34;t.fillStyle=`rgba(${60+Math.random()*55|0},${3+Math.random()*10|0},${5+Math.random()*10|0},${.35+Math.random()*.55})`,t.beginPath(),t.ellipse(i,r,a,a*(.4+Math.random()*.7),Math.random()*3,0,Math.PI*2),t.fill()}for(let n=0;n<10;n++)t.strokeStyle=`rgba(${70+Math.random()*40|0},6,7,${.3+Math.random()*.4})`,t.lineWidth=1+Math.random()*3,t.beginPath(),t.moveTo(128+(Math.random()-.5)*50,128+(Math.random()-.5)*40),t.lineTo(128+(Math.random()-.5)*180,128+(Math.random()-.5)*180),t.stroke();const e=new an(s);return e.colorSpace=be,e}class hx{constructor(t){this.scene=t,this.sparkTex=Oa("rgba(255,255,255,1)","rgba(255,140,40,0)"),this.smokeTex=Oa("rgba(190,180,165,.65)","rgba(90,85,75,0)"),this.ringTex=ox(),this.arcTex=lx(),this.bloodTex=cx(),this.sparks=this.makeParticles(460,this.sparkTex,rn,.07),this.blood=this.makeParticles(260,Oa("rgba(255,255,255,1)","rgba(120,20,20,0)",64),ji,.05),this.rings=[],this.slashes=[],this.dust=[],this.decals=[],this.trails=[],this.decalIndex=0;for(let n=0;n<10;n++){const i=new Dn({map:this.ringTex,transparent:!0,opacity:0,blending:rn,depthWrite:!1,depthTest:!0}),r=new Zn(i);r.visible=!1,r.userData={life:0,max:1,scale:1},t.add(r),this.rings.push(r)}for(let n=0;n<12;n++){const i=new Dn({map:this.arcTex,transparent:!0,opacity:0,blending:rn,depthWrite:!1,depthTest:!0}),r=new Zn(i);r.visible=!1,r.userData={life:0,max:1,spin:0},t.add(r),this.slashes.push(r)}for(let n=0;n<18;n++){const i=new Dn({map:this.smokeTex,transparent:!0,opacity:0,depthWrite:!1,color:10196104}),r=new Zn(i);r.visible=!1,r.userData={life:0,max:1,vy:0,vx:0,vz:0},t.add(r),this.dust.push(r)}const e=new Me(1,1);for(let n=0;n<16;n++){const i=new Ae({map:this.bloodTex,transparent:!0,opacity:0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-3}),r=new wt(e,i);r.rotation.x=-Math.PI/2,r.visible=!1,r.renderOrder=2,t.add(r),this.decals.push({mesh:r,life:0,max:1})}for(let n=0;n<14;n++){const i=new Dn({map:this.arcTex,transparent:!0,opacity:0,blending:rn,depthWrite:!1}),r=new Zn(i);r.visible=!1,r.userData={life:0,max:.12},t.add(r),this.trails.push(r)}}makeParticles(t,e,n,i){const r=new ke,a=new Float32Array(t*3),o=new Float32Array(t*3);for(let h=0;h<t;h++)a[h*3+1]=-100;r.setAttribute("position",new xn(a,3)),r.setAttribute("color",new xn(o,3));const l=new Ho({size:i,map:e,transparent:!0,opacity:1,vertexColors:!0,depthWrite:!1,blending:n,sizeAttenuation:!0,alphaTest:.01}),c=new oh(r,l);return c.frustumCulled=!1,this.scene.add(c),{points:c,pos:a,col:o,vel:new Float32Array(t*3),life:new Float32Array(t),max:new Float32Array(t),base:new Float32Array(t*3),cursor:0,count:t}}emit(t,e,n,i,r,a,o,l,c,h=9.8){const u=t.cursor;t.cursor=(t.cursor+1)%t.count,t.pos[u*3]=e,t.pos[u*3+1]=n,t.pos[u*3+2]=i,t.vel[u*3]=r,t.vel[u*3+1]=a,t.vel[u*3+2]=o,t.life[u]=l,t.max[u]=l,t.base[u*3]=c.r,t.base[u*3+1]=c.g,t.base[u*3+2]=c.b,t.col[u*3]=c.r,t.col[u*3+1]=c.g,t.col[u*3+2]=c.b,t.points.geometry.attributes.position.needsUpdate=!0,t.points.geometry.attributes.color.needsUpdate=!0}impact(t,e=1,n={}){const i=t,r=this.rings.find(c=>!c.visible)||this.rings[0];r.visible=!0,r.position.copy(i),r.scale.setScalar(.25),r.material.opacity=.9,r.material.color.setHex(n.color||16767392),r.userData.life=.24,r.userData.max=.24,r.userData.scale=.9+e*.7;const a=Math.round(7+e*9),o=new Gt(n.color||16765600),l=new Gt(16774368);for(let c=0;c<a;c++){const h=Math.random()*Math.PI*2,u=.3+Math.random()*1.4,d=1.6+Math.random()*3.4*e;this.emit(this.sparks,i.x,i.y,i.z,Math.cos(h)*d,u*2.6,Math.sin(h)*d,.16+Math.random()*.3,Math.random()<.4?l:o)}if(n.blood){const c=new Gt(7998734);for(let h=0;h<Math.round(6+e*8);h++){const u=Math.random()*Math.PI*2,d=.5+Math.random()*2.2;this.emit(this.blood,i.x,i.y-.1,i.z,Math.cos(u)*d,.4+Math.random()*1.8,Math.sin(u)*d,.35+Math.random()*.5,c)}}}slash(t,e={}){const n=this.slashes.find(i=>!i.visible)||this.slashes[0];n.visible=!0,n.position.copy(t),n.position.y+=e.yOffset||.2,n.material.opacity=.95,n.material.color.setHex(e.color||16769464),n.material.rotation=e.rotation??Math.random()*Math.PI*2,n.scale.setScalar(e.scale||2.1),n.userData.life=.19,n.userData.max=.19,n.userData.spin=(Math.random()-.5)*4}trail(t,e={}){const n=this.trails.find(i=>!i.visible)||this.trails[0];n.visible=!0,n.position.copy(t),n.material.opacity=.5,n.material.color.setHex(e.color||16764826),n.material.rotation=e.rotation??Math.random()*Math.PI,n.scale.set(e.scaleX||1.2,e.scaleY||.5,1),n.userData.life=.1,n.userData.max=.1}dustBurst(t,e=5,n=9209208){for(let i=0;i<e;i++){const r=this.dust.find(a=>!a.visible)||this.dust[0];r.visible=!0,r.position.set(t.x+(Math.random()-.5)*.5,.12+Math.random()*.2,t.z+(Math.random()-.5)*.5),r.material.opacity=.16,r.material.color.setHex(n),r.scale.setScalar(.35+Math.random()*.4),r.userData.life=.5+Math.random()*.4,r.userData.max=r.userData.life,r.userData.vy=.25+Math.random()*.4,r.userData.vx=(Math.random()-.5)*.6,r.userData.vz=(Math.random()-.5)*.6}}bloodPool(t,e=1){const n=this.decals[this.decalIndex];this.decalIndex=(this.decalIndex+1)%this.decals.length,n.mesh.visible=!0,n.mesh.position.set(t.x+(Math.random()-.5)*.4,.014+this.decalIndex*2e-4,t.z+(Math.random()-.5)*.4),n.mesh.rotation.z=Math.random()*Math.PI*2,n.mesh.scale.setScalar((.8+Math.random()*.8)*e),n.mesh.material.opacity=.82,n.life=30,n.max=30}reset(){for(const t of[this.sparks,this.blood]){t.life.fill(0);for(let e=0;e<t.count;e++)t.pos[e*3+1]=-100,t.col[e*3]=t.col[e*3+1]=t.col[e*3+2]=0;t.points.geometry.attributes.position.needsUpdate=!0,t.points.geometry.attributes.color.needsUpdate=!0}for(const t of[...this.rings,...this.slashes,...this.trails,...this.dust])t.visible=!1,t.material.opacity=0;for(const t of this.decals)t.mesh.visible=!1,t.life=0}update(t){if(!(t<=0)){for(const e of[this.sparks,this.blood]){const{pos:n,col:i,vel:r,life:a,max:o,base:l,count:c}=e;for(let h=0;h<c;h++)if(!(a[h]<=0)){if(a[h]-=t,a[h]<=0){n[h*3+1]=-100,i[h*3]=i[h*3+1]=i[h*3+2]=0;continue}if(r[h*3+1]-=9.8*t,n[h*3]+=r[h*3]*t,n[h*3+1]+=r[h*3+1]*t,n[h*3+2]+=r[h*3+2]*t,n[h*3+1]<.02&&(n[h*3+1]=.02,r[h*3+1]*=-.28,r[h*3]*=.55,r[h*3+2]*=.55),e===this.sparks){const u=Math.max(0,a[h]/o[h]);i[h*3]=l[h*3]*u,i[h*3+1]=l[h*3+1]*u,i[h*3+2]=l[h*3+2]*u}}e.points.geometry.attributes.position.needsUpdate=!0,e.points.geometry.attributes.color.needsUpdate=!0}for(const e of this.rings){if(!e.visible)continue;e.userData.life-=t;const n=Math.max(0,e.userData.life/e.userData.max);if(n<=0){e.visible=!1;continue}const i=e.userData.scale*(1.1-n*.7);e.scale.setScalar(i),e.material.opacity=n*.9}for(const e of this.slashes){if(!e.visible)continue;e.userData.life-=t;const n=Math.max(0,e.userData.life/e.userData.max);if(n<=0){e.visible=!1;continue}e.material.opacity=n*.95,e.material.rotation+=e.userData.spin*t,e.scale.setScalar(e.scale.x*(1+t*1.6))}for(const e of this.trails){if(!e.visible)continue;e.userData.life-=t;const n=Math.max(0,e.userData.life/e.userData.max);if(n<=0){e.visible=!1;continue}e.material.opacity=n*.5}for(const e of this.dust){if(!e.visible)continue;e.userData.life-=t;const n=Math.max(0,e.userData.life/e.userData.max);if(n<=0){e.visible=!1;continue}e.position.x+=e.userData.vx*t,e.position.y+=e.userData.vy*t,e.position.z+=e.userData.vz*t,e.userData.vy*=.97,e.scale.setScalar(e.scale.x*(1+t*1.1)),e.material.opacity=n*.18}for(const e of this.decals)if(e.mesh.visible){if(e.life-=t,e.life<=0){e.mesh.visible=!1;continue}e.life<4&&(e.mesh.material.opacity=.82*(e.life/4))}}}}const Ss=(s,t,e)=>Math.min(e,Math.max(t,s)),Cn=(s,t,e,n)=>s+(t-s)*(1-Math.exp(-e*n));function ux(s,t,e,n){let i=t-s;for(;i>Math.PI;)i-=Math.PI*2;for(;i<-Math.PI;)i+=Math.PI*2;return s+i*(1-Math.exp(-e*n))}class dx{constructor(t,e,n={}){this.camera=t,this.world=e,this.mobile=!!n.mobile,this.baseFov=n.mobile?68:58,this.yaw=Math.PI,this.yawOffset=0,this.pitch=.1,this.trauma=0,this.fovKick=0,this.roll=0,this.time=0,this.titleT=0,this.mode="title",this.pos=new L(0,1.6,17.4),this.look=new L(0,1.2,11.4),this.lookSmooth=new L(0,1.2,11.4),this.special=!1,this.celebration=!1,this.dragTimer=0,this.lastOrbit=0,this.shakeSeed=Math.random()*100,this.snapRequested=!0,this.setFov()}setFov(){const t=window.innerWidth/Math.max(1,window.innerHeight);this.baseFov=(this.mobile?70:58)+(t<.85?6:0),this.camera.fov=this.baseFov,this.camera.updateProjectionMatrix()}orbit(t,e){this.yawOffset-=t*.0055,this.pitch=Ss(this.pitch+e*.0035,-.32,.55),this.yawOffset=Ss(this.yawOffset,-1.2,1.2),this.lastOrbit=this.time}addShake(t){this.trauma=Math.min(1.2,this.trauma+t)}addFov(t){this.fovKick=Math.min(16,this.fovKick+t)}addRoll(t){this.roll+=t}setTitle(){this.mode="title",this.titleT=0,this.snapRequested=!0}snap(){this.snapRequested=!0}updateTitle(t){this.time+=t,this.titleT+=t;const e=this.titleT,n=17.5+Math.sin(e*.07)*.5;this.camera.position.set(Math.sin(e*.11)*.16,1.62+Math.sin(e*.4)*.015,n),this.lookSmooth.set(Math.sin(e*.09)*.05,1.17,11.4),this.camera.lookAt(this.lookSmooth),this.camera.rotation.z+=Math.sin(e*.23)*.004,this.camera.fov=Cn(this.camera.fov,50+Math.sin(e*.1)*1.2,2,t),this.camera.updateProjectionMatrix(),this.yaw=Math.PI,this.pos.copy(this.camera.position)}update(t,e){if(this.time+=t,this.mode==="title"){this.updateTitle(t);return}const{playerPos:n,playerVel:i,facingYaw:r,targetPos:a,special:o,celebration:l}=e;this.special=!!o,this.celebration=!!l;let c=r;if(a){const nt=a.x-n.x,X=a.z-n.z;nt*nt+X*X>.04&&(c=Math.atan2(nt,X))}o&&(c=this.yaw+.15*Math.sin(this.time*.7)),l&&(c=this.yaw+t*.22),this.time-this.lastOrbit>2.4&&!o&&(this.yawOffset=Cn(this.yawOffset,0,.9,t));const h=c+this.yawOffset;this.yaw=ux(this.yaw,h,o?3:4.6,t);const u=Math.sin(this.yaw),d=Math.cos(this.yaw),f=window.innerHeight>window.innerWidth*1.15,m=o?3.1:(l?3.7:this.mobile?f?4:4.2:3.95)-this.pitch*.35,v=o?1.55:(this.mobile?f?1.85:2:1.82)+this.pitch*2.1;let g=n.x,p=n.z;const M=n.y+(this.mobile?1.05:1);i&&(g+=i.x*.07,p+=i.z*.07);let w=g-u*m,S=p-d*m,A=M+v-.95;w=Ss(w,-2.45,2.45),S=Ss(S,-28.2,28.2),A=Ss(A,.9,3.15);const T=new L(w,A,S),_=this.snapRequested?1e3:7.5;this.pos.x=Cn(this.pos.x,T.x,_,t),this.pos.y=Cn(this.pos.y,T.y,_,t),this.pos.z=Cn(this.pos.z,T.z,_,t),this.snapRequested=!1;const E=g+u*(o?.3:1.15),U=p+d*(o?.3:1.15),C=M+.18;this.lookSmooth.x=Cn(this.lookSmooth.x,E,10,t),this.lookSmooth.y=Cn(this.lookSmooth.y,C,10,t),this.lookSmooth.z=Cn(this.lookSmooth.z,U,10,t),this.trauma=Math.max(0,this.trauma-t*1.9);const I=this.trauma*this.trauma,O=this.time*42+this.shakeSeed,V=Math.sin(O*1.1)*I*.22+Math.sin(O*2.3)*I*.09,D=Math.sin(O*1.7+1.4)*I*.16+Math.cos(O*3.1)*I*.06,G=Math.sin(O*1.3+2.2)*I*.1;this.camera.position.set(this.pos.x+V,this.pos.y+D,this.pos.z+G),this.lookSmooth.x+=V*.25,this.lookSmooth.y+=D*.25,this.camera.lookAt(this.lookSmooth);const Y=this.roll+Math.sin(O*.9)*I*.05;this.camera.rotation.z+=Y,this.roll=Cn(this.roll,0,6,t),this.fovKick=Math.max(0,this.fovKick-t*22);const B=this.baseFov+this.fovKick+(o?-4:0);this.camera.fov=Cn(this.camera.fov,B,14,t),this.camera.updateProjectionMatrix()}}const Ye=(s,t,e)=>Math.min(e,Math.max(t,s)),Re=(s,t,e,n)=>s+(t-s)*(1-Math.exp(-e*n)),qn=(s,t)=>s+Math.random()*(t-s);function Co(s,t){let e=t-s;for(;e>Math.PI;)e-=Math.PI*2;for(;e<-Math.PI;)e+=Math.PI*2;return e}function Mr(s,t,e,n){return s+Co(s,t)*(1-Math.exp(-e*n))}const ri=(s,t={x:0,z:0})=>(t.x=Math.sin(s),t.z=Math.cos(s),t),fx={wingchun:{light:[{name:"CHAIN PUNCH",pose:"chainR",dur:.3,active:.1,dmg:9,range:2.05,arc:1.05,knock:1.1,fx:.55,lunge:2},{name:"CHAIN PUNCH",pose:"chainL",dur:.28,active:.09,dmg:9,range:2.05,arc:1.05,knock:1.1,fx:.55,lunge:2},{name:"DOUBLE PALM",pose:"palm",dur:.44,active:.17,dmg:15,range:2.15,arc:1.2,knock:2.6,fx:1.15,lunge:2.8}],heavy:{name:"LOW SWEEP",pose:"lowKick",dur:.64,active:.24,dmg:20,range:2.35,arc:1.3,knock:3.2,fx:1.5,lunge:2.4,heavy:!0},label:"WING CHUN"},karate:{light:[{name:"KIZAMI ZUKI",pose:"kizami",dur:.33,active:.11,dmg:11,range:2.1,arc:1,knock:1.4,fx:.7,lunge:2.2},{name:"GYAKU ZUKI",pose:"gyaku",dur:.37,active:.14,dmg:13,range:2.15,arc:1,knock:1.8,fx:.85,lunge:2.4},{name:"SHUTO UCHI",pose:"shuto",dur:.42,active:.16,dmg:15,range:2.15,arc:1.15,knock:2.2,fx:1,lunge:2.3}],heavy:{name:"MAWASHI GERI",pose:"mawashi",dur:.74,active:.27,dmg:26,range:2.5,arc:1.4,knock:3.8,fx:1.8,lunge:2.2,heavy:!0},label:"KARATE"}},Pc={thug:{name:"HOOK",pose:"enemyPunchR",dur:.82,active:.45,dmg:8,range:1.85,arc:.95,knock:1.4,fx:.5,lunge:1.2},machete:{name:"SLASH",pose:"enemySlash",dur:1.06,active:.58,dmg:13,range:2.3,arc:1.15,knock:2,fx:1,lunge:1.7,weapon:!0},bruiser:{name:"HAMMER",pose:"enemyPunchR",dur:1.02,active:.6,dmg:15,range:2,arc:1,knock:2.6,fx:1.2,lunge:1.3},enforcer:{name:"CLEAVER",pose:"enemyHeavy",dur:.98,active:.54,dmg:18,range:2.4,arc:1.2,knock:2.8,fx:1.5,lunge:1.6,weapon:!0}},ai=[{types:["thug","thug","machete"],cap:3,heal:26},{types:["thug","machete","thug","machete","bruiser","thug"],cap:4,heal:22},{types:["machete","thug","bruiser","machete","thug","machete","bruiser","thug","machete","enforcer"],cap:5,heal:0}],px=[[30,"LEGEND"],[20,"UNTOUCHABLE"],[12,"RELENTLESS"],[7,"BRUTAL"],[3,"CLEAN"]];let ys;function mx(){if(ys)return ys;const s=document.createElement("canvas");s.width=s.height=64;const t=s.getContext("2d");return t.clearRect(0,0,64,64),t.font='900 58px "Arial Narrow", Impact, sans-serif',t.textAlign="center",t.textBaseline="middle",t.fillStyle="#ff2e22",t.shadowColor="#ff2e22",t.shadowBlur=10,t.fillText("!",32,34),ys=new an(s),ys.colorSpace=be,ys}class gx{constructor(t,e,n,i){this.canvas=t,this.ui=e,this.audio=n,this.input=i,this.mobile=i.isTouch||window.innerWidth<820,this.state="title",this.selected="wingchun",this.time=0,this.clock=new Vd,this.entities=[],this.enemies=[],this.titleModels=[],this.target=null,this.hitstop=0,this.slowmo=0,this.slowmoScale=1,this.slowmoOn=!1,this.combo=0,this.comboTimer=0,this.bestCombo=0,this.score=0,this.wave=0,this.wavePhase="idle",this.waveQueue=[],this.spawnTimer=0,this.breakTimer=0,this.maxAttackers=2,this.furyAnnounced=!1,this.hudTimer=0,this.targetTimer=0,this.stepTimer=0,this.fpsAccum=0,this.fpsFrames=0,this.fpsTimer=0,this.endShown=!1,this.debug=new URLSearchParams(location.search).has("debug"),this.quality=1,this.lowFpsTime=0,this.highFpsTime=0,this.initRenderer(),this.world=new ax(this.scene,{mobile:this.mobile}),this.effects=new hx(this.scene),this.cameraRig=new dx(this.camera,this.world,{mobile:this.mobile}),this.fillLight=new Cs(16767412,20,16,2),this.scene.add(this.fillLight),this.rimLight=new Cs(16757370,2.4,7,2),this.scene.add(this.rimLight),this.makeTargetRing(),this.buildTitle(),i.onPause=()=>this.togglePause(),i.onMute=()=>this.toggleMute(),window.addEventListener("resize",()=>this.resize()),this.resize(),this.ui.showFps(this.debug),this.loop=this.loop.bind(this),requestAnimationFrame(this.loop)}initRenderer(){const t=new Bg({canvas:this.canvas,antialias:!this.mobile,powerPreference:"high-performance",alpha:!1,stencil:!1});t.setPixelRatio(Math.min(window.devicePixelRatio||1,this.mobile?1.5:1.75)),t.outputColorSpace=be,t.toneMapping=Lo,t.toneMappingExposure=1.35,t.setSize(window.innerWidth,window.innerHeight,!1),this.renderer=t,this.scene=new Hu,this.camera=new mn(58,window.innerWidth/window.innerHeight,.08,80),this.camera.position.set(0,1.6,17.4)}resize(){const t=window.innerWidth,e=window.innerHeight;this.mobile=this.input.isTouch||t<820,this.camera.aspect=t/Math.max(1,e),this.camera.updateProjectionMatrix(),this.renderer.setSize(t,e,!1),this.renderer.setPixelRatio(Math.min(window.devicePixelRatio||1,this.mobile?1.5:1.75)*this.quality),this.cameraRig?.setFov()}buildTitle(){const t={wingchun:-.82,karate:.82};for(const e of["wingchun","karate"]){const n=Ua[e==="wingchun"?"lin":"kenta"],i=new Cc(n);i.root.position.set(t[e],0,11.6),i.root.rotation.y=0,this.scene.add(i.root);const r=new Ae({color:13837867,transparent:!0,opacity:.1,side:on}),a=new wt(new Or(.52,.014,4,40),r);a.rotation.x=-Math.PI/2,a.position.set(t[e],.018,11.6),this.scene.add(a),this.titleModels.push({key:e,model:i,ring:a,baseX:t[e]})}this.cameraRig.setTitle(),this.ui.showTitle(),this.ui.selectCard(this.selected),this.updateTitleHighlight()}updateTitleHighlight(){for(const t of this.titleModels){const e=t.key===this.selected;t.ring.material.opacity=e?.75:.08,t.ring.scale.setScalar(e?1.12:.9),t.ring.material.color.setHex(e?13837867:5592405)}}selectFighter(t){["wingchun","karate"].includes(t)&&(this.selected=t,this.ui.selectCard(t),this.updateTitleHighlight(),this.audio.ui())}removeTitle(){for(const t of this.titleModels)this.scene.remove(t.model.root),this.scene.remove(t.ring),t.model.dispose(),t.ring.geometry.dispose(),t.ring.material.dispose();this.titleModels=[]}updateTitle(t){this.time+=t,this.world.update(t,this.time,this.camera);for(const e of this.titleModels){const n=e.key===this.selected,i=e.baseX+0;e.model.root.position.x=Re(e.model.root.position.x,i,3,t),e.model.root.position.z=Re(e.model.root.position.z,n?11.25:11.75,3,t),e.model.animate(t,{state:n?"guard":"idle",speed:0,lookAt:{x:this.camera.position.x,y:1.55,z:this.camera.position.z},rate:7}),e.ring.position.x=e.model.root.position.x,e.ring.position.z=e.model.root.position.z;const r=1+Math.sin(this.time*2.4+(n?0:1.3))*(n?.05:.01);e.ring.scale.setScalar((n?1.12:.9)*r)}this.cameraRig.update(t,{})}startRun(t=this.selected){this.audio.ensure(),this.selected=t,this.removeTitle(),this.clearRun(),this.state="playing",this.time=0,this.score=0,this.combo=0,this.comboTimer=0,this.bestCombo=0,this.furyAnnounced=!1,this.endShown=!1,this.hitstop=0,this.slowmo=0,this.slowmoOn=!1,this.wave=0,this.wavePhase="idle",this.waveQueue=[],this.breakTimer=0;const e=t==="wingchun"?"lin":"kenta",n=Ua[e];this.player=this.createEntity(e,"player",0,9.5,Math.PI),this.player.focus=0,this.player.comboIndex=0,this.player.comboTimer=0,this.player.dodgeCooldown=0,this.player.buffered=null,this.player.deathTimer=0,this.player.furyAnnounced=!1,this.scene.add(this.player.model.root),this.cameraRig.mode="game",this.cameraRig.yaw=Math.PI,this.cameraRig.yawOffset=0,this.cameraRig.pitch=.1,this.cameraRig.snap(),this.ui.setFighter(n,t),this.ui.startHUD(this.input.isTouch||this.mobile),this.ui.updateHUD({hp:this.player.hp,maxHp:this.player.maxHp,focus:0,wave:1,enemiesLeft:3,score:0,rank:"—"}),this.ui.showHint(this.input.isTouch?"TAP <b>拳</b> TO STRIKE · <b>踢</b> HEAVY · HOLD <b>格</b> TO GUARD · <b>闪</b> DODGE":"<kbd>J</kbd> STRIKE · <kbd>K</kbd> HEAVY · <kbd>SPACE</kbd> HOLD TO GUARD · <kbd>SHIFT</kbd> DODGE · <kbd>F</kbd> FURY",11e3),this.audio.setPlaying(!0),this.audio.setTension(.3),this.beginWave(1)}clearRun(){for(const t of this.entities)!t||!t.model||(this.scene.remove(t.model.root),t.warning&&this.scene.remove(t.warning),t.hpBar&&this.scene.remove(t.hpBar.group),t.model.dispose());this.entities=[],this.enemies=[],this.player=null,this.target=null,this.targetRing&&(this.targetRing.visible=!1),this.ui.target(null),this.ui.setSlow(!1),this.effects.reset?.()}quitToTitle(){this.clearRun(),this.ui.hideModals(),this.state="title",this.buildTitle(),this.audio.setPlaying(!1),this.audio.setTension(.2),this.ui.setSlow(!1)}retry(){this.ui.hideModals(),this.startRun(this.selected)}togglePause(){this.state==="playing"?(this.state="paused",this.ui.showPause({wave:this.wave,waves:ai.length,score:this.score,bestCombo:this.bestCombo}),this.audio.setPlaying(!1),this.audio.ui(),this.input.keys.clear(),this.input.blockKey=!1,this.input.blockTouch=!1):this.state==="paused"&&(this.state="playing",this.ui.hidePause(),this.audio.setPlaying(!0),this.audio.ui())}toggleMute(){this.audio.ensure(),this.audio.setMuted(!this.audio.muted),this.ui.setMuted(this.audio.muted)}createEntity(t,e,n,i,r){const a=Ua[t],o=new Cc(a);o.root.position.set(n,0,i),o.root.rotation.y=r;const l=e==="enemy"?1+Math.max(0,this.wave-1)*.09:1,c={key:t,preset:a,team:e,model:o,pos:o.root.position,vel:new L,yaw:r,prevYaw:r,hp:a.maxHp*l,maxHp:a.maxHp*l,speed:a.speed*(e==="enemy"?1+Math.max(0,this.wave-1)*.035:1),radius:a.scale?.4*a.scale:t==="bruiser"?.44:.37,state:"idle",hitstun:0,invuln:0,blocking:!1,blockTimer:0,blockChance:t==="bruiser"?.28:t==="enforcer"?.32:t==="machete"?.2:.12,attack:null,cooldown:qn(.7,1.5),aiTimer:qn(.1,.4),strafeDir:Math.random()<.5?1:-1,dead:!1,deathTimer:0,fallSign:1,removed:!1,warning:null,hpBar:null,damageScale:e==="enemy"?1+Math.max(0,this.wave-1)*.05:1};return e==="enemy"&&(this.makeEnemyUI(c),this.enemies.push(c)),this.entities.push(c),c}makeEnemyUI(t){const e=new Dn({map:mx(),transparent:!0,depthWrite:!1,blending:rn}),n=new Zn(e);n.scale.set(.24,.36,1),n.position.y=2.18,n.visible=!1,t.model.root.add(n),t.warning=n;const i=new ge;i.position.y=2.02;const r=new Dn({color:525830,transparent:!0,opacity:.8,depthWrite:!1}),a=new Dn({color:13050922,transparent:!0,opacity:.95,depthWrite:!1}),o=new Zn(r);o.scale.set(.6,.065,1);const l=new Zn(a);l.scale.set(.56,.032,1),l.position.z=.001,i.add(o),i.add(l),i.visible=!1,t.model.root.add(i),t.hpBar={group:i,bg:o,fill:l}}makeTargetRing(){const t=new Ae({color:16726571,transparent:!0,opacity:.7,depthWrite:!1,side:on}),e=new wt(new Or(.58,.018,4,40),t);e.rotation.x=-Math.PI/2,e.position.y=.02,e.visible=!1,this.scene.add(e),this.targetRing=e}beginWave(t){this.wave=t;const e=ai[t-1];this.waveQueue=[...e.types],this.wavePhase="fighting",this.spawnTimer=.35,this.maxAttackers=t===1?2:3;const n=`${e.types.length} HOSTILE${e.types.length>1?"S":""}`,i=t===1?"THEY'RE COMING":t===2?"NO BACKUP":"THE BUTCHER";this.ui.banner(`WAVE ${t} / ${ai.length}`,i,n),this.audio.gong(),this.audio.setTension(.35+t*.18),this.furyAnnounced=!1}spawnEnemy(t){const e=this.player;let n=e.pos.z-qn(9,15);n<-24&&(n=e.pos.z+qn(9,14)),n=Ye(n,-24,24);let i=qn(-1.9,1.9);Math.abs(i-e.pos.x)<.7&&(i+=i>0?.8:-.8),i=Ye(i,-2.2,2.2);const r=this.createEntity(t,"enemy",i,n,Math.atan2(e.pos.x-i,e.pos.z-n));r.state="idle",r.cooldown=qn(.8,1.8),r.model.root.position.y=0,this.scene.add(r.model.root),this.effects.dustBurst(r.pos,4,7828586)}updateWaves(t){if(this.wavePhase==="fighting"){const e=this.enemies.filter(n=>!n.dead).length;if(this.waveQueue.length&&e<ai[this.wave-1].cap&&(this.spawnTimer-=t,this.spawnTimer<=0)){const n=this.waveQueue.shift();this.spawnEnemy(n),this.spawnTimer=qn(.5,.9)}!this.waveQueue.length&&e===0&&this.waveCleared()}else this.wavePhase==="break"&&(this.breakTimer-=t,this.breakTimer<=0&&(this.wave>=ai.length?this.finishGame():this.beginWave(this.wave+1)))}waveCleared(){this.wavePhase="break";const t=ai[this.wave-1],e=800*this.wave;this.score+=e;const n=t.heal;n&&(this.player.hp=Math.min(this.player.maxHp,this.player.hp+n)),this.combo=0,this.comboTimer=0,this.ui.updateCombo(0,0),this.ui.banner(`WAVE ${this.wave}`,"CLEARED",n?`+${n} VITALITY · +${e} SCORE`:`+${e} SCORE`),this.audio.gong(),this.audio.setTension(.25),this.effects.dustBurst(this.player.pos,8,9075290),this.wave>=ai.length?this.breakTimer=3.2:(this.breakTimer=4.4,this.ui.showHint("CATCH YOUR BREATH · NEXT WAVE INCOMING",3800))}finishGame(){this.state="victory",this.wavePhase="done",this.player.state="victory",this.player.attack=null,this.score+=5e3,this.cameraRig.celebration=!0,this.audio.victory(),this.audio.setPlaying(!1),this.audio.setTension(.15),this.ui.banner("SURVIVOR","THE CORRIDOR IS QUIET","NO ONE LEFT STANDING"),this.ui.setSlow(!1),this.endShown=!1,this.endTimer=2.4}loop(){requestAnimationFrame(this.loop);const t=this.clock.getDelta(),e=Math.min(t,.05),n=Math.min(t,.25);if(this.fpsAccum+=n,this.fpsFrames++,this.fpsTimer+=n,this.fpsTimer>.5){const i=this.fpsFrames/this.fpsAccum;this.fps=i,this.debug&&this.ui.fps(i.toFixed(0)),this.adaptQuality(i),this.fpsTimer=0,this.fpsAccum=0,this.fpsFrames=0}if(this.state==="title")this.updateTitle(e),this.audio.update(e,.1);else if(this.state==="paused")this.audio.update(e,.1);else{let i=e;this.hitstop>0?(this.hitstop-=e,i=0):this.slowmo>0&&(this.slowmo-=e,i=e*this.slowmoScale,this.slowmo<=0&&(this.slowmo=0,this.slowmoOn=!1,this.ui.setSlow(!1))),this.time+=e,this.world.update(e,this.time,this.camera),i>0?this.update(i,e):this.updateCamera(e),this.effects.update(i),this.audio.update(e,this.audioIntensity())}if(this.fillLight.position.copy(this.camera.position),this.fillLight.position.y+=.55,this.player){const i=ri(this.player.yaw);this.rimLight.position.set(this.player.pos.x+i.x*1.25,1.8,this.player.pos.z+i.z*1.25)}else this.rimLight.position.set(0,1.95,11.9);this.renderer.render(this.scene,this.camera)}adaptQuality(t){!this.mobile||this.state==="title"||document.hidden||(t<35?(this.lowFpsTime+=.5,this.highFpsTime=0):t>56?(this.highFpsTime+=.5,this.lowFpsTime=0):(this.lowFpsTime=0,this.highFpsTime=0),this.lowFpsTime>=3&&this.quality>.75?(this.quality=Math.max(.75,this.quality-.125),this.lowFpsTime=0,this.resize()):this.highFpsTime>=6&&this.quality<1&&(this.quality=Math.min(1,this.quality+.125),this.highFpsTime=0,this.resize()))}updateCamera(t){if(!this.player)return;const e=this.player,n=this.input.takeOrbit();(n.dx||n.dy)&&this.cameraRig.orbit(n.dx,n.dy),this.cameraRig.update(t,{playerPos:e.pos,playerVel:e.vel,facingYaw:e.yaw,targetPos:this.target&&!this.target.dead?this.target.pos:null,special:e.state==="special",celebration:this.state==="victory"})}audioIntensity(){if(!this.player)return .2;const t=this.player.hp/this.player.maxHp,e=this.enemies.filter(n=>!n.dead).length;return Ye(.25+e*.08+(1-t)*.3+this.wave*.08,.1,1)}update(t,e){const n=this.player;if(!n)return;this.comboTimer>0&&(this.comboTimer-=t,this.comboTimer<=0&&(this.combo=0,this.ui.updateCombo(0,0))),this.slowmoOn&&this.slowmo<=0&&(this.slowmoOn=!1,this.ui.setSlow(!1)),this.audio.setTension(Ye(1-n.hp/n.maxHp,.15,.95)),this.state==="playing"?this.updatePlayer(t):this.state==="gameover"?this.updateDeathCamera(t):this.state==="victory"&&this.updateVictory(t),this.updateEnemies(t),this.separate(),this.state==="playing"&&this.updateWaves(t),this.updateTarget(t),this.updateCamera(e);const i=this.rank();if(this.hudTimer-=e,this.hudTimer<=0){this.hudTimer=.08;const r=this.enemies.filter(a=>!a.dead).length;this.ui.updateHUD({hp:n.hp,maxHp:n.maxHp,focus:n.focus||0,wave:Math.max(1,this.wave),enemiesLeft:r+this.waveQueue.length,score:this.score,rank:i})}this.ui.updateCombo(this.combo,this.comboTimer,2.4),this.combo>=2&&(this.ui.el.comboNum.textContent=this.combo),this.state==="victory"&&this.endTimer>0&&(this.endTimer-=e,this.endTimer<=0&&!this.endShown&&(this.endShown=!0,this.ui.showVictory({score:this.score,bestCombo:this.bestCombo,rank:this.rank(!0)}))),this.state==="gameover"&&!this.endShown&&(this.endTimer-=e,this.endTimer<=0&&(this.endShown=!0,this.ui.showGameOver({wave:this.wave,waves:ai.length,score:this.score,bestCombo:this.bestCombo})))}rank(t=!1){const e=t?this.bestCombo:this.combo;for(const[n,i]of px)if(e>=n)return i;return"—"}updatePlayer(t){const e=this.player,n=this.input;if(e.dead){this.updatePlayerDeath(t);return}e.hitstun=Math.max(0,e.hitstun-t),e.invuln=Math.max(0,e.invuln-t),e.dodgeCooldown=Math.max(0,e.dodgeCooldown-t),e.comboTimer=Math.max(0,e.comboTimer-t);const i=n.consume("light"),r=n.consume("heavy"),a=n.consume("dodge"),o=n.consume("focus"),l=n.getMove(),c=this.cameraRig.yaw,h=Math.sin(c),u=Math.cos(c);let d=h*l.y+-u*l.x,f=u*l.y+h*l.x;const m=Math.hypot(d,f);m>1&&(d/=m,f/=m);const v=m>.08;if(e.moving=v,e.state==="attack"){if((i||r)&&e.attack&&e.attack.t>e.attack.def.dur*.32&&(e.attack.buffered=r?"heavy":"light"),a&&e.attack&&e.attack.t>e.attack.def.dur*.65){e.attack=null,e.state="idle",this.startDodge(d,f,v),this.animatePlayer(t,0);return}this.updatePlayerAttack(t),this.animatePlayer(t,0);return}if(e.state==="special"){this.updateSpecial(t),this.animateSpecial(t);return}if(e.hitstun>0){e.state="hit",e.vel.x=Re(e.vel.x,0,6,t),e.vel.z=Re(e.vel.z,0,6,t),e.pos.x+=e.vel.x*t,e.pos.z+=e.vel.z*t,this.clampPos(e),this.animatePlayer(t,0);return}if(e.state==="dodge"){e.dodgeTimer-=t,e.pos.x+=e.vel.x*t,e.pos.z+=e.vel.z*t,e.vel.x=Re(e.vel.x,0,4.5,t),e.vel.z=Re(e.vel.z,0,4.5,t),this.clampPos(e),e.dodgeTimer<=0&&(e.state="idle"),this.animatePlayer(t,0);return}if(o&&e.focus>=100){this.startSpecial(),this.animatePlayer(t,0);return}if(a&&e.dodgeCooldown<=0){this.startDodge(d,f,v),this.animatePlayer(t,0);return}if(r){this.startPlayerAttack("heavy"),this.animatePlayer(t,0);return}if(i){this.startPlayerAttack("light"),this.animatePlayer(t,0);return}e.blocking=n.blocking,e.blocking?(e.blockTimer+=t,e.state="block"):(e.blockTimer=0,e.state="idle");const g=e.speed*(e.blocking?.42:1);let p=v?d*g:0,M=v?f*g:0;if(e.vel.x=Re(e.vel.x,p,12,t),e.vel.z=Re(e.vel.z,M,12,t),e.pos.x+=e.vel.x*t,e.pos.z+=e.vel.z*t,this.clampPos(e),v&&!e.blocking){const S=Math.atan2(d,f);e.yaw=Mr(e.yaw,S,12,t)}else if(this.target&&!this.target.dead){const S=Math.atan2(this.target.pos.x-e.pos.x,this.target.pos.z-e.pos.z);e.yaw=Mr(e.yaw,S,e.blocking?10:5,t)}e.model.root.rotation.y=e.yaw;const w=Math.hypot(e.vel.x,e.vel.z);w>.6&&(this.stepTimer-=t,this.stepTimer<=0&&(this.stepTimer=.31,this.audio.step())),e.focus>=100&&!this.furyAnnounced&&(this.furyAnnounced=!0,this.ui.toast("FURY READY",this.input.isTouch?"TAP 怒":"PRESS F"),this.audio.parry()),e.focus<100&&(this.furyAnnounced=!1),this.animatePlayer(t,w/Math.max(.1,e.speed))}animatePlayer(t,e){const n=this.player;let i="guard";n.state==="block"?i="block":n.state==="dodge"?i="dodge":n.hitstun>0?i="hit":n.state==="victory"&&(i="victory");const r=n.attack,a=ri(n.yaw),o=n.vel.x*a.x+n.vel.z*a.z,l=n.vel.x*a.z-n.vel.z*a.x,c=Co(n.prevYaw??n.yaw,n.yaw);n.prevYaw=n.yaw;const h=Ye(c/Math.max(t,.016)*.09,-.7,.7);this.player.model.animate(t,{state:r?"attack":i,speed:e,attackPose:r?r.def.pose:null,attackT:r?Ye(r.t/r.def.dur,0,1):0,hit:n.hitstun>0?Ye(n.hitstun/.35,0,1):0,lookAt:this.target&&!this.target.dead?{x:this.target.pos.x,y:this.target.pos.y+1.45,z:this.target.pos.z}:null,rate:12,turn:h,lean:Ye(-l*.045,-.16,.16),leanX:Ye(o*.028,-.1,.14)}),n.model.root.rotation.y=n.yaw,n.model.root.position.copy(n.pos)}startDodge(t,e,n){const i=this.player;if(i.dodgeCooldown>0)return;let r,a;n?(r=t,a=e):(r=-Math.sin(i.yaw),a=-Math.cos(i.yaw));const o=Math.hypot(r,a)||1;r/=o,a/=o,i.state="dodge",i.dodgeTimer=.34,i.dodgeCooldown=.62,i.invuln=Math.max(i.invuln,.3),i.vel.set(r*7.6,0,a*7.6),i.attack=null,this.effects.dustBurst(i.pos,5,9208950),this.audio.whoosh(!1),this.cameraRig.addShake(.12),this.cameraRig.addFov(2.2),this.ui.speedlines(!1)}startPlayerAttack(t){const e=this.player;if(e.state==="attack"||e.state==="special"||e.dead)return;const n=fx[this.selected];let i;t==="heavy"?(i=n.heavy,e.comboIndex=0):(e.comboTimer>0?e.comboIndex=(e.comboIndex+1)%n.light.length:e.comboIndex=0,i=n.light[e.comboIndex]),e.comboTimer=0,e.state="attack",e.blocking=!1,e.attack={def:i,t:0,resolved:!1,buffered:null,trailT:0},e.hitstun=0;const r=this.findTarget(4.8);r&&(e.yaw=Math.atan2(r.pos.x-e.pos.x,r.pos.z-e.pos.z),e.model.root.rotation.y=e.yaw);const a=ri(e.yaw);e.vel.x+=a.x*i.lunge,e.vel.z+=a.z*i.lunge,this.audio.whoosh(!!i.heavy),this.cameraRig.addFov(i.heavy?3.4:1.2),this.cameraRig.addShake(i.heavy?.14:.05),i.heavy&&this.ui.speedlines(!1);for(const o of this.enemies){if(o.dead||o.state==="attack"||o.hitstun>0)continue;Math.hypot(o.pos.x-e.pos.x,o.pos.z-e.pos.z)<3.2&&Math.random()<o.blockChance&&(o.state="block",o.blocking=!0,o.blockTimer=.7)}}updatePlayerAttack(t){const e=this.player,n=e.attack;if(!n){e.state="idle";return}const i=n.def;if(n.t+=t,e.pos.x+=e.vel.x*t,e.pos.z+=e.vel.z*t,e.vel.x=Re(e.vel.x,0,7,t),e.vel.z=Re(e.vel.z,0,7,t),this.clampPos(e),!n.resolved&&n.t>=i.active&&(n.resolved=!0,this.resolvePlayerAttack(i)),n.t>i.active-.08&&n.t<i.active+.14&&(n.trailT-=t,n.trailT<=0)){n.trailT=.035;const a=(i.pose==="lowKick"||i.pose==="mawashi"?e.model.ankleR:e.model.handR).getWorldPosition(new L);this.effects.trail(a,{scaleX:i.heavy?1.8:1.1,scaleY:i.heavy?.8:.42,rotation:Math.random()*Math.PI,color:this.selected==="karate"?16765600:16769208})}if(n.t>=i.dur){const r=n.buffered;e.attack=null,e.state="idle",e.comboTimer=.72,r&&this.startPlayerAttack(r)}}resolvePlayerAttack(t){const e=this.player,n=ri(e.yaw);for(const i of this.enemies){if(i.dead||i.removed||i.invuln>0)continue;const r=i.pos.x-e.pos.x,a=i.pos.z-e.pos.z,o=Math.hypot(r,a);if(o>t.range+i.radius)continue;const l=(r*n.x+a*n.z)/Math.max(.001,o);l<Math.cos(t.arc)||this.hitEnemy(i,t,l)}}hitEnemy(t,e,n){const i=this.player,r=t.pos.x-i.pos.x,a=t.pos.z-i.pos.z,o=Math.max(.001,Math.hypot(r,a)),l=r/o,c=a/o,h=t.model.chest.getWorldPosition(new L);h.y+=.08,h.x+=l*.1,h.z+=c*.1;const u=Math.cos(t.yaw-Math.atan2(-r,-a))>.25;if(t.state==="block"&&u){const m=e.dmg*.22;t.hp-=m,this.effects.impact(h,.5,{color:11196671}),this.audio.block(),this.cameraRig.addShake(.12),this.cameraRig.addFov(.8),this.ui.flash(.45),this.score+=20,t.vel.x+=l*.8,t.vel.z+=c*.8,t.hp<=0&&this.killEnemy(t,l,c);return}const d=!!e.heavy,f=e.dmg*(this.selected==="karate"?1.08:1);t.hp-=f,t.hitstun=d?.6:.28,t.state="idle",t.attack=null,t.blocking=!1,t.cooldown=Math.max(t.cooldown,.45),t.vel.x+=l*e.knock,t.vel.z+=c*e.knock,t.model.setFlash(1),this.effects.impact(h,e.fx,{blood:!0,color:d?16756848:16766888}),(d||e.pose==="palm"||e.pose==="shuto")&&this.effects.slash(h,{scale:1.7+e.fx*.4,color:16765088}),this.audio.flesh(),this.audio.punch(e.fx),this.hitstop=Math.max(this.hitstop,d?.085:.045),this.cameraRig.addShake(d?.42:.16),this.cameraRig.addFov(d?4.5:1.6),this.ui.flash(d?1.3:.7),d&&(this.ui.speedlines(!1),this.ui.slash()),this.cameraRig.addRoll(d?.01:.004),this.registerHit(f,d),t.hp<=0&&this.killEnemy(t,l,c)}registerHit(t,e){this.combo++,this.comboTimer=2.4,this.bestCombo=Math.max(this.bestCombo,this.combo),this.score+=Math.round((45+t*7)*(1+Math.min(this.combo,20)*.08));const n=this.player;n.focus=Math.min(100,n.focus+(e?11:7)),this.ui.popCombo(),this.ui.updateCombo(this.combo,this.comboTimer),this.combo===5&&this.ui.toast("BRUTAL","KEEP THE PRESSURE"),this.combo===12&&this.ui.toast("RELENTLESS","DO NOT STOP"),this.combo===20&&this.ui.toast("UNTOUCHABLE","THEY CANNOT TOUCH YOU"),this.combo===30&&this.ui.toast("LEGEND","ONE-MAN WAVE")}startSpecial(){const t=this.player;t.state==="special"||t.focus<100||(t.state="special",t.focus=0,t.specialTimer=0,t.specialHits=0,t.attack=null,t.invuln=2.2,t.blocking=!1,this.furyAnnounced=!1,this.slowmo=1.7,this.slowmoScale=.42,this.slowmoOn=!0,this.ui.setSlow(!0),this.ui.toast("FURY","NO MERCY"),this.ui.speedlines(!0),this.ui.flash(1.6),this.cameraRig.addShake(.35),this.cameraRig.addFov(5),this.audio.parry(),this.audio.gong())}updateSpecial(t){const e=this.player;e.specialTimer+=t;const n=e.specialTimer,i=this.findTarget(9);if(i){const a=i.pos.x-e.pos.x,o=i.pos.z-e.pos.z,l=Math.hypot(a,o);e.yaw=Mr(e.yaw,Math.atan2(a,o),14,t),l>1.25&&(e.pos.x+=a/l*9*t,e.pos.z+=o/l*9*t)}this.clampPos(e);const r=[.22,.42,.62,.82,1.02,1.22,1.42];for(;e.specialHits<r.length&&n>=r[e.specialHits];)this.specialHit(e.specialHits),e.specialHits++;n>1.9&&(e.state="idle",e.invuln=.4,e.comboTimer=.6,this.slowmo=Math.min(this.slowmo,.25),this.ui.setSlow(!1))}specialHit(t){const e=this.player,n=["chainR","chainL","chainR","palm","chainL","chainR","palm"];e.specialPose=n[t%n.length],e.specialPoseT=0;const i=this.enemies.filter(r=>!r.dead&&Math.hypot(r.pos.x-e.pos.x,r.pos.z-e.pos.z)<2.8);if(!i.length){const r=this.findTarget(6);r&&i.push(r)}for(const r of i){const a=r.model.chest.getWorldPosition(new L);r.hp-=9,r.hitstun=.35,r.state="idle",r.attack=null,r.model.setFlash(1.2),r.vel.x+=(r.pos.x-e.pos.x)*1.5,r.vel.z+=(r.pos.z-e.pos.z)*1.5,this.effects.impact(a,.9,{blood:!0,color:16769200}),this.audio.flesh(),this.audio.punch(1.2),this.hitstop=Math.max(this.hitstop,.055),this.cameraRig.addShake(.3),this.cameraRig.addFov(2.5),this.ui.flash(.9),this.registerHit(9,!1),r.hp<=0&&this.killEnemy(r,0,0)}}animateSpecial(t){const e=this.player,n=e.specialTimer,i=[.22,.42,.62,.82,1.02,1.22,1.42];let r=e.specialPose||"chainR",a=0;for(let o=0;o<i.length;o++)if(n>=i[o]&&n<i[o]+.19){r=["chainR","chainL","chainR","palm","chainL","chainR","palm"][o],a=(n-i[o])/.19;break}e.model.animate(t,{state:"attack",speed:0,attackPose:r,attackT:a,lookAt:this.target?{x:this.target.pos.x,y:1.45,z:this.target.pos.z}:null,rate:20}),e.model.root.rotation.y=e.yaw,e.model.root.position.copy(e.pos)}updatePlayerDeath(t){const e=this.player;e.deathTimer+=t;const n=e.deathTimer;n<1.4?(e.model.root.rotation.x=Re(e.model.root.rotation.x,-1.35*e.fallSign,4.5,t),e.model.root.position.y=Re(e.model.root.position.y,.08,4,t)):e.model.root.position.y=Re(e.model.root.position.y,0,2,t),e.model.animate(t,{state:"hit",hit:1,speed:0,rate:5}),n>.5&&!e.pooled&&(e.pooled=!0,this.effects.bloodPool(e.pos,1.3)),n>1.8&&this.state==="playing"&&(this.state="gameover",this.endTimer=1.5,this.endShown=!1,this.audio.setPlaying(!1),this.audio.defeat(),this.ui.setSlow(!1),this.ui.toast("YOU FELL","THE CORRIDOR KEEPS ITS DEAD"))}updateDeathCamera(t){const e=this.player;e.deathTimer+=t,e.model.root.rotation.x=Re(e.model.root.rotation.x,-1.4*e.fallSign,3,t),e.model.root.position.y=Re(e.model.root.position.y,.02,2,t),e.model.animate(t,{state:"hit",hit:1,speed:0,rate:4})}updateVictory(t){const e=this.player;e.model.animate(t,{state:"victory",speed:0,rate:4}),e.model.root.position.copy(e.pos)}diePlayer(){const t=this.player;t.dead||(t.dead=!0,t.state="dead",t.attack=null,t.hitstun=0,t.deathTimer=0,t.pooled=!1,t.fallSign=Math.random()<.5?1:-1,t.yaw=t.yaw+Math.PI*.15,t.model.root.rotation.y=t.yaw,this.combo=0,this.comboTimer=0,this.ui.updateCombo(0,0),this.slowmo=1.1,this.slowmoScale=.35,this.slowmoOn=!0,this.ui.setSlow(!0),this.ui.damage(),this.cameraRig.addShake(.7),this.cameraRig.addFov(5),this.audio.death(),this.effects.bloodPool(t.pos,1.5))}updateEnemies(t){const e=this.player;if(e){for(const n of this.enemies)if(!n.removed){if(n.dead){this.updateEnemyDeath(n,t);continue}if(n.hitstun=Math.max(0,n.hitstun-t),n.invuln=Math.max(0,n.invuln-t),n.cooldown=Math.max(0,n.cooldown-t),n.state==="block"&&(n.blockTimer-=t,n.blockTimer<=0&&(n.state="idle",n.blocking=!1)),n.state==="attack"?this.updateEnemyAttack(n,t):n.hitstun>0?(n.vel.x=Re(n.vel.x,0,5,t),n.vel.z=Re(n.vel.z,0,5,t),n.pos.x+=n.vel.x*t,n.pos.z+=n.vel.z*t,this.clampPos(n)):this.enemyThink(n,t),!n.dead&&this.state==="playing"&&n.state!=="attack"){const i=Math.atan2(e.pos.x-n.pos.x,e.pos.z-n.pos.z);n.yaw=Mr(n.yaw,i,6,t)}n.model.root.rotation.y=n.yaw,this.animateEnemy(n,t),this.updateEnemyUI(n)}this.enemies=this.enemies.filter(n=>!n.removed)}}enemyThink(t,e){const n=this.player,i=n.pos.x-t.pos.x,r=n.pos.z-t.pos.z,a=Math.hypot(i,r),o=i/Math.max(.001,a),l=r/Math.max(.001,a),c=Pc[t.key]||Pc.thug;if(t.aiTimer-=e,t.aiTimer<=0){t.aiTimer=qn(.22,.5);const m=this.enemies.filter(v=>!v.dead&&v.state==="attack").length;if(a<c.range*.92&&t.cooldown<=0&&m<this.maxAttackers&&Math.random()<.82){this.startEnemyAttack(t,c);return}if(Math.random()<.12&&(t.strafeDir*=-1),this.state!=="playing")return}if(t.state==="block"){t.vel.x=Re(t.vel.x,0,8,e),t.vel.z=Re(t.vel.z,0,8,e),t.pos.x+=t.vel.x*e,t.pos.z+=t.vel.z*e,this.clampPos(t);return}let h=0,u=0;if(a>2.15)h=o,u=l;else if(a<1.05)h=-o*.8,u=-l*.8;else{const m=t.strafeDir;h=-l*m*.5+o*.08,u=o*m*.5+l*.08}this.state!=="playing"&&(h*=.2,u*=.2);const d=t.speed*(a>6?1.25:a>3?1.05:.72),f=Math.hypot(h,u)||1;t.vel.x=Re(t.vel.x,h/f*d,6,e),t.vel.z=Re(t.vel.z,u/f*d,6,e),t.pos.x+=t.vel.x*e,t.pos.z+=t.vel.z*e,this.clampPos(t)}startEnemyAttack(t,e){t.state="attack",t.attack={def:e,t:0,resolved:!1},t.cooldown=e.dur+qn(.9,1.8),t.blocking=!1;const n=this.player;t.yaw=Math.atan2(n.pos.x-t.pos.x,n.pos.z-t.pos.z);const i=ri(t.yaw);t.vel.x+=i.x*e.lunge,t.vel.z+=i.z*e.lunge,this.audio.whoosh(!!e.weapon),e.weapon&&t.model.setWeaponGlow(1.3)}updateEnemyAttack(t,e){const n=t.attack,i=n.def;n.t+=e,t.pos.x+=t.vel.x*e,t.pos.z+=t.vel.z*e,t.vel.x=Re(t.vel.x,0,6,e),t.vel.z=Re(t.vel.z,0,6,e),this.clampPos(t),i.weapon&&n.t<i.active&&t.model.setWeaponGlow(.7),!n.resolved&&n.t>=i.active&&(n.resolved=!0,this.resolveEnemyAttack(t,i)),n.t>=i.dur&&(t.state="idle",t.attack=null,t.cooldown=Math.max(t.cooldown,.4))}resolveEnemyAttack(t,e){const n=this.player;if(n.dead)return;const i=n.pos.x-t.pos.x,r=n.pos.z-t.pos.z,a=Math.hypot(i,r);if(a>e.range+.3)return;const o=ri(t.yaw);if(!((i*o.x+r*o.z)/Math.max(.001,a)<Math.cos(e.arc))){if(n.invuln>0){this.ui.toast("MISS","");return}if(e.weapon){const c=n.model.chest.getWorldPosition(new L);this.effects.slash(c,{scale:2.2,color:16756880}),this.ui.slash(),this.audio.slash()}this.damagePlayer(e.dmg*t.damageScale,t,e)}}damagePlayer(t,e,n){const i=this.player;if(i.dead||i.invuln>0)return;const r=e.pos.x-i.pos.x,a=e.pos.z-i.pos.z,o=Math.max(.001,Math.hypot(r,a)),l=Math.sin(i.yaw)*(r/o)+Math.cos(i.yaw)*(a/o),c=i.blocking&&l>.15;if(c&&i.blockTimer<.27){i.blockTimer=.27,e.hitstun=1.2,e.state="idle",e.attack=null,e.vel.x-=r/o*1.6,e.vel.z-=a/o*1.6,e.model.setFlash(.9),i.focus=Math.min(100,i.focus+22),this.score+=220,this.combo++,this.comboTimer=2.4,this.bestCombo=Math.max(this.bestCombo,this.combo);const u=i.model.chest.getWorldPosition(new L);this.effects.impact(u,1.1,{color:16770992}),this.effects.slash(u,{scale:2,color:16773312}),this.audio.parry(),this.hitstop=.08,this.slowmo=.55,this.slowmoScale=.28,this.slowmoOn=!0,this.ui.setSlow(!0),this.ui.flash(1.6),this.ui.speedlines(!0),this.ui.toast("PARRY","COUNTER"),this.cameraRig.addShake(.35),this.cameraRig.addFov(4.5);return}if(c){const u=t*.16;i.hp-=u,i.blockTimer=0;const d=i.model.chest.getWorldPosition(new L);this.effects.impact(d,.5,{color:10275040}),this.audio.block(),this.cameraRig.addShake(.18),this.ui.flash(.35),this.ui.damage(),i.hp<=0&&this.diePlayer();return}i.hp-=t,i.hitstun=.38,i.state="hit",i.attack=null,i.blocking=!1,i.vel.x+=r/o*2.4,i.vel.z+=a/o*2.4;const h=i.model.chest.getWorldPosition(new L);this.effects.impact(h,1,{blood:!0,color:16747120}),this.audio.hurt(),this.audio.punch(1.1),this.hitstop=.055,this.cameraRig.addShake(.55),this.cameraRig.addFov(4),this.ui.damage(),this.ui.flash(.7),this.ui.speedlines(!0),this.combo=0,this.comboTimer=0,this.ui.updateCombo(0,0),i.hp<=0&&this.diePlayer()}animateEnemy(t,e){let n="idle";t.state==="block"?n="block":t.hitstun>0?n="hit":t.state==="attack"&&(n="attack");const i=ri(t.yaw),r=t.vel.x*i.x+t.vel.z*i.z,a=t.vel.x*i.z-t.vel.z*i.x,o=Co(t.prevYaw??t.yaw,t.yaw);t.prevYaw=t.yaw;const l=Ye(o/Math.max(e,.016)*.08,-.6,.6);t.model.animate(e,{state:n,speed:t.state==="attack"?0:Math.min(1,Math.hypot(t.vel.x,t.vel.z)/Math.max(1,t.speed)),attackPose:t.attack?t.attack.def.pose:null,attackT:t.attack?Ye(t.attack.t/t.attack.def.dur,0,1):0,hit:t.hitstun>0?Ye(t.hitstun/.4,0,1):0,lookAt:this.player&&!this.player.dead?{x:this.player.pos.x,y:this.player.pos.y+1.4,z:this.player.pos.z}:null,rate:t.state==="attack"?18:9,turn:l,lean:Ye(-a*.04,-.14,.14),leanX:Ye(r*.025,-.08,.12)}),t.model.root.rotation.y=t.yaw,t.model.root.position.copy(t.pos)}updateEnemyUI(t){if(t.hpBar){const e=Ye(t.hp/t.maxHp,0,1);t.hpBar.group.visible=e<.999&&!t.dead,t.hpBar.fill.scale.x=Math.max(.001,.56*e),t.hpBar.fill.position.x=-.28+.28*e,t.hpBar.group.position.y=2.02}if(t.warning){const e=t.state==="attack"&&t.attack&&t.attack.t<t.attack.def.active&&!t.dead;if(t.warning.visible=e,e){const n=1+Math.sin(this.time*18)*.16;t.warning.scale.set(.24*n,.36*n,1),t.warning.material.opacity=.6+Math.sin(this.time*18)*.35}}}updateEnemyDeath(t,e){t.deathTimer+=e;const n=t.deathTimer;n<1.1&&(t.model.root.rotation.x=Re(t.model.root.rotation.x,-1.42*t.fallSign,5,e)),n>1.8&&(t.model.root.position.y-=e*.35,n>3.4&&(t.removed=!0,this.scene.remove(t.model.root),t.hpBar&&this.scene.remove(t.hpBar.group),t.model.dispose())),n<.3&&t.model.animate(e,{state:"hit",hit:1,speed:0,rate:5})}killEnemy(t,e,n){if(t.dead)return;t.dead=!0,t.hp=0,t.state="dead",t.attack=null,t.deathTimer=0,t.fallSign=Math.random()<.5?1:-1,t.vel.x=e*1.6,t.vel.z=n*1.6,t.warning&&(t.warning.visible=!1),t.hpBar&&(t.hpBar.group.visible=!1);const i=t.model.chest.getWorldPosition(new L);this.effects.impact(i,1.4,{blood:!0,color:16756864}),this.effects.bloodPool(t.pos,.9+Math.random()*.6),this.audio.death(),this.score+=700;const r=this.player;r.focus=Math.min(100,r.focus+10),this.cameraRig.addShake(.25),this.ui.flash(.5),Math.abs(e)+Math.abs(n)>.01&&(t.fallSign=e*Math.sin(t.yaw)+n*Math.cos(t.yaw)>0?-1:1)}findTarget(t=10){const e=this.player;if(!e)return null;let n=null,i=1e9;const r=ri(e.yaw);for(const a of this.enemies){if(a.dead||a.removed)continue;const o=a.pos.x-e.pos.x,l=a.pos.z-e.pos.z,c=Math.hypot(o,l);if(c>t)continue;const h=(o*r.x+l*r.z)/Math.max(.001,c);if(h<-.35&&c>2.2)continue;const u=c-h*2.2;u<i&&(i=u,n=a)}return n}updateTarget(t){this.target=this.findTarget(11);const e=this.targetRing;if(this.target&&!this.target.dead&&this.state!=="title"){e.visible=!0,e.position.x=this.target.pos.x,e.position.z=this.target.pos.z,e.position.y=.02;const n=1+Math.sin(this.time*5)*.07;e.scale.setScalar(n),e.material.opacity=.55+Math.sin(this.time*5)*.18}else e.visible=!1;this.targetTimer-=t,this.targetTimer<=0&&(this.targetTimer=.25,this.ui.target(this.target&&!this.target.dead&&Math.hypot(this.target.pos.x-this.player.pos.x,this.target.pos.z-this.player.pos.z)<7?this.target.preset.name:null))}separate(){const t=this.player;if(!t)return;const e=[t,...this.enemies.filter(n=>!n.dead&&!n.removed)];for(let n=0;n<e.length;n++)for(let i=n+1;i<e.length;i++){const r=e[n],a=e[i];let o=a.pos.x-r.pos.x,l=a.pos.z-r.pos.z,c=Math.hypot(o,l);const h=r.radius+a.radius;if(c<h&&c>1e-4){const u=h-c;o/=c,l/=c,r===t?(r.pos.x-=o*u*.25,r.pos.z-=l*u*.25,a.pos.x+=o*u*.75,a.pos.z+=l*u*.75):(r.pos.x-=o*u*.5,r.pos.z-=l*u*.5,a.pos.x+=o*u*.5,a.pos.z+=l*u*.5)}}for(const n of e)this.clampPos(n)}clampPos(t){t.pos.x=Ye(t.pos.x,-2.5,2.5),t.pos.z=Ye(t.pos.z,-23.7,23.7)}}const Yt=s=>document.getElementById(s);class xx{constructor(){this.el={title:Yt("title"),hud:Yt("hud"),touch:Yt("touch"),pause:Yt("pause"),gameover:Yt("gameover"),victory:Yt("victory"),loading:Yt("loading"),hudName:Yt("hudName"),hudStyle:Yt("hudStyle"),hudInitial:Yt("hudInitial"),hpFill:Yt("hpFill"),hpGhost:Yt("hpGhost"),hpText:Yt("hpText"),hpBar:document.querySelector(".bar.hp"),focusFill:Yt("focusFill"),focusBar:document.querySelector(".bar.focus"),waveNow:Yt("waveNow"),enemyLeft:Yt("enemyLeft"),score:Yt("score"),styleRank:Yt("styleRank"),comboWrap:Yt("comboWrap"),comboNum:Yt("comboNum"),comboFill:Yt("comboFill"),waveBanner:Yt("waveBanner"),wbSmall:Yt("wbSmall"),wbBig:Yt("wbBig"),wbSub:Yt("wbSub"),hint:Yt("hint"),targetTag:Yt("targetTag"),pauseBtn:Yt("pauseBtn"),muteBtn:Yt("muteBtn"),flash:Yt("flash"),speedlines:Yt("speedlines"),slashfx:Yt("slashfx"),dmgvig:Yt("dmgvig"),pauseWave:Yt("pauseWave"),pauseScore:Yt("pauseScore"),pauseCombo:Yt("pauseCombo"),deadWave:Yt("deadWave"),deadScore:Yt("deadScore"),deadCombo:Yt("deadCombo"),winScore:Yt("winScore"),winCombo:Yt("winCombo"),winRank:Yt("winRank"),furyBtn:document.querySelector(".act-fury"),fps:Yt("fps")},this.cards=[...document.querySelectorAll(".char-card")],this.hintTimer=0,this.comboPopTimer=0;const t=document.createElement("div");t.id="toast",t.className="toast",document.body.appendChild(t),this.toastEl=t;const e=document.createElement("div");e.className="slowmo",document.body.appendChild(e),this.slowEl=e}selectCard(t){for(const e of this.cards)e.classList.toggle("selected",e.dataset.char===t)}setFighter(t,e){this.el.hudName.textContent=t.name,this.el.hudStyle.textContent=t.style,this.el.hudInitial.textContent=t.name[0]}showTitle(){this.el.title.classList.remove("hidden"),this.el.hud.classList.add("hidden"),this.el.touch.classList.add("hidden"),this.el.pause.classList.add("hidden"),this.el.gameover.classList.add("hidden"),this.el.victory.classList.add("hidden"),this.el.waveBanner.classList.remove("show"),this.setSlow(!1)}startHUD(t){this.el.title.classList.add("hidden"),this.el.hud.classList.remove("hidden"),t?this.el.touch.classList.remove("hidden"):this.el.touch.classList.add("hidden"),this.el.pause.classList.add("hidden"),this.el.gameover.classList.add("hidden"),this.el.victory.classList.add("hidden"),this.el.comboWrap.classList.remove("show"),this.el.targetTag.classList.remove("show"),this.el.hint.style.opacity="1"}updateHUD(t){const e=Math.max(0,Math.min(1,t.hp/t.maxHp));this.el.hpFill.style.width=`${e*100}%`,this.el.hpGhost.style.width=`${e*100}%`,this.el.hpText.textContent=Math.max(0,Math.ceil(t.hp)),this.el.hpBar.classList.toggle("low",e<.3);const n=Math.max(0,Math.min(1,t.focus/100));this.el.focusFill.style.width=`${n*100}%`;const i=n>=1;this.el.focusBar.classList.toggle("full",i),this.el.furyBtn.classList.toggle("ready",i),this.el.waveNow.textContent=t.wave,this.el.enemyLeft.textContent=t.enemiesLeft,this.el.score.textContent=t.score.toLocaleString("en-US"),this.el.styleRank.textContent=t.rank||"—"}updateCombo(t,e,n=2.4){t>=2?(this.el.comboWrap.classList.add("show"),this.el.comboNum.textContent=t,this.el.comboFill.style.width=`${Math.max(0,Math.min(1,e/n))*100}%`,this.comboPopTimer-=1):this.el.comboWrap.classList.remove("show")}popCombo(){const t=this.el.comboNum;t.style.animation="none",t.offsetWidth,t.style.animation="comboPop .22s ease-out"}banner(t,e,n){this.el.wbSmall.textContent=t,this.el.wbBig.textContent=e,this.el.wbSub.textContent=n;const i=this.el.waveBanner;i.classList.remove("show"),i.offsetWidth,i.classList.add("show")}showHint(t,e=1e4){this.el.hint.innerHTML=t,this.el.hint.style.opacity="1",clearTimeout(this._hintT),e>0&&(this._hintT=setTimeout(()=>{this.el.hint.style.opacity="0"},e))}hideHint(){this.el.hint.style.opacity="0"}target(t){t?(this.el.targetTag.querySelector("span").textContent=`TARGET · ${t}`,this.el.targetTag.classList.add("show")):this.el.targetTag.classList.remove("show")}flash(t=1){const e=this.el.flash;e.style.background=t>1.4?"radial-gradient(circle at 50% 45%, rgba(255,240,220,.95), rgba(255,70,40,.35) 45%, transparent 75%)":"radial-gradient(circle at 50% 45%, rgba(255,255,255,.9), rgba(255,220,180,.18) 45%, transparent 75%)",e.classList.remove("go"),e.offsetWidth,e.classList.add("go")}speedlines(t=!1){const e=this.el.speedlines;e.classList.toggle("red",t),e.classList.remove("go"),e.offsetWidth,e.classList.add("go")}slash(){const t=this.el.slashfx;t.classList.remove("go"),t.offsetWidth,t.classList.add("go")}damage(){const t=this.el.dmgvig;t.classList.add("hit"),clearTimeout(this._dmgT),this._dmgT=setTimeout(()=>t.classList.remove("hit"),130)}setSlow(t){this.slowEl.classList.toggle("on",t)}toast(t,e=""){const n=this.toastEl;n.innerHTML=`<b>${t}</b>${e?`<span>${e}</span>`:""}`,n.classList.remove("go"),n.offsetWidth,n.classList.add("go")}showPause(t){this.el.pauseWave.textContent=`${t.wave} / ${t.waves}`,this.el.pauseScore.textContent=t.score.toLocaleString("en-US"),this.el.pauseCombo.textContent=t.bestCombo,this.el.pause.classList.remove("hidden"),this.el.targetTag.classList.remove("show"),this.setSlow(!1)}hidePause(){this.el.pause.classList.add("hidden")}showGameOver(t){this.el.deadWave.textContent=`${t.wave} / ${t.waves}`,this.el.deadScore.textContent=t.score.toLocaleString("en-US"),this.el.deadCombo.textContent=t.bestCombo,this.el.gameover.classList.remove("hidden"),this.el.comboWrap.classList.remove("show"),this.el.waveBanner.classList.remove("show"),this.el.targetTag.classList.remove("show"),this.el.hint.style.opacity="0"}showVictory(t){this.el.winScore.textContent=t.score.toLocaleString("en-US"),this.el.winCombo.textContent=t.bestCombo,this.el.winRank.textContent=t.rank,this.el.victory.classList.remove("hidden"),this.el.comboWrap.classList.remove("show"),this.el.waveBanner.classList.remove("show"),this.el.targetTag.classList.remove("show"),this.el.hint.style.opacity="0"}hideModals(){this.el.pause.classList.add("hidden"),this.el.gameover.classList.add("hidden"),this.el.victory.classList.add("hidden")}setMuted(t){this.el.muteBtn.classList.toggle("muted",t),this.el.muteBtn.textContent=t?"✕":"♪"}loadingDone(){this.el.loading.classList.add("done"),setTimeout(()=>this.el.loading.classList.add("hidden"),700)}fps(t){this.el.fps.textContent=t}showFps(t){this.el.fps.classList.toggle("hidden",!t)}}const bs=(s,t,e)=>Math.max(t,Math.min(e,s)),pe=(s,t)=>s+Math.random()*(t-s);class _x{constructor(){this.ctx=null,this.master=null,this.reverb=null,this.reverbSend=null,this.ready=!1,this.muted=!1,this.playing=!1,this.tension=0,this.intensity=0,this.beat=.3,this.musicStep=0,this.heartbeatTimer=0,this.ambientTimer=4,this.creakTimer=7,this.noiseWhite=null,this.noisePink=null,this.noiseBrown=null}ensure(){if(this.ctx){this.ctx.state==="suspended"&&this.ctx.resume().catch(()=>{});return}const t=window.AudioContext||window.webkitAudioContext;if(t)try{const e=new t;this.ctx=e,this.noiseWhite=this.makeNoise("white",2.4),this.noisePink=this.makeNoise("pink",3),this.noiseBrown=this.makeNoise("brown",3);const n=e.createGain();n.gain.value=this.muted?0:.62;const i=e.createBiquadFilter();i.type="highpass",i.frequency.value=26;const r=e.createDynamicsCompressor();r.threshold.value=-20,r.knee.value=16,r.ratio.value=4,r.attack.value=.003,r.release.value=.28;const a=e.createDynamicsCompressor();a.threshold.value=-3,a.knee.value=0,a.ratio.value=20,a.attack.value=.001,a.release.value=.07,n.connect(i),i.connect(r),r.connect(a),a.connect(e.destination),this.master=n;const o=e.createGain();o.gain.value=.6;const l=e.createBiquadFilter();l.type="highpass",l.frequency.value=150;const c=e.createBiquadFilter();c.type="lowpass",c.frequency.value=6200;const h=e.createConvolver(),u=matchMedia("(pointer: coarse)").matches||window.innerWidth<820;h.buffer=this.makeImpulse(u?1.3:1.75,u?3:2.7);const d=e.createGain();d.gain.value=.48,o.connect(l),l.connect(c),c.connect(h),h.connect(d),d.connect(n),this.reverb=h,this.reverbSend=o,this.ready=!0;try{this.startAmbience()}catch(f){console.warn("Ambience unavailable",f)}}catch(e){console.warn("Audio unavailable",e)}}makeNoise(t,e){const n=this.ctx,i=Math.floor(n.sampleRate*e),r=n.createBuffer(2,i,n.sampleRate);for(let a=0;a<2;a++){const o=r.getChannelData(a);let l=0,c=0,h=0,u=0,d=0,f=0,m=0,v=0;for(let g=0;g<i;g++){const p=Math.random()*2-1;t==="pink"?(l=.99886*l+p*.0555179,c=.99332*c+p*.0750759,h=.969*h+p*.153852,u=.8665*u+p*.3104856,d=.55*d+p*.5329522,f=-.7616*f-p*.016898,o[g]=(l+c+h+u+d+f+m+p*.5362)*.11,m=p*.115926):t==="brown"?(v=(v+.02*p)/1.02,o[g]=v*3.2):o[g]=p*.72}}return r}makeImpulse(t,e){const n=this.ctx,i=n.sampleRate,r=Math.floor(i*t),a=n.createBuffer(2,r,i),o=[[.009,.5],[.017,-.38],[.026,.3],[.041,-.22],[.063,.14]];for(let l=0;l<2;l++){const c=a.getChannelData(l);let h=0;for(let u=0;u<r;u++){const d=u/r,f=Math.random()*2-1;h=h*.34+f*.66;const m=h*Math.pow(1-d,e);c[u]=m*.42}for(const[u,d]of o){const f=Math.floor((u+l*.002)*i);f<r&&(c[f]+=d*(.7+Math.random()*.5))}}return a}now(){return this.ctx.currentTime}gain(t=0){const e=this.ctx.createGain();return e.gain.value=t,e}filter(t,e,n=1){const i=this.ctx.createBiquadFilter();return i.type=t,i.frequency.value=e,i.Q.value=n,i}source(t,e=!1){const n=this.ctx.createBufferSource();return n.buffer=t,n.loop=e,n}panner(t=0){const e=this.ctx.createStereoPanner();return e.pan.value=bs(t,-1,1),e}env(t,e,n,i,r){t.setValueAtTime(1e-4,e),t.exponentialRampToValueAtTime(Math.max(2e-4,n),e+i),t.exponentialRampToValueAtTime(1e-4,e+i+r)}out(t,e=0,n=0){let i=t;if(n){const r=this.panner(n);i.connect(r),i=r}if(i.connect(this.master),e>0&&this.reverbSend){const r=this.gain(e);i.connect(r),r.connect(this.reverbSend)}}tone(t,e={}){if(!this.ready)return;const n=this.ctx,{t:i=this.now(),dur:r=.2,gain:a=.1,type:o="sine",end:l=t,attack:c=.004,wet:h=.15,pan:u=0,detune:d=0}=e,f=n.createOscillator();f.type=o,f.frequency.setValueAtTime(Math.max(20,t),i),l!==t&&f.frequency.exponentialRampToValueAtTime(Math.max(20,l),i+r),d&&(f.detune.value=d);const m=this.gain(0);this.env(m.gain,i,a,c,r),f.connect(m),this.out(m,h,u),f.start(i),f.stop(i+c+r+.08)}noise(t,e={}){if(!this.ready)return;this.ctx;const{t:n=this.now(),filter:i="bandpass",freq:r=800,freqEnd:a=0,q:o=1,gain:l=.1,attack:c=.002,wet:h=.12,pan:u=0,colour:d="white"}=e,f=this.source(d==="pink"?this.noisePink:d==="brown"?this.noiseBrown:this.noiseWhite),m=this.filter(i,r,o);a&&m.frequency.exponentialRampToValueAtTime(Math.max(30,a),n+t);const v=this.gain(0);this.env(v.gain,n,l,c,t),f.connect(m),m.connect(v),this.out(v,h,u),f.start(n),f.stop(n+c+t+.08)}metal(t,e=.7,n=.08,i=.4,r=this.now()){if(!this.ready)return;const a=[1,2.71,5.18,8.79,13.1,18.7];for(let o=0;o<a.length;o++){const l=t*a[o]*pe(.986,1.014);this.tone(l,{t:r,dur:e*(1-o*.1)*pe(.7,1.05),gain:n/(1+o*1.25),type:"sine",end:l*pe(1.001,1.012),attack:.001,wet:i+o*.02,pan:pe(-.3,.3)})}this.noise(.1,{t:r,filter:"highpass",freq:3200,q:.7,gain:n*.55,attack:.001,wet:i,pan:pe(-.4,.4)})}braam(t=2.1,e=.055,n=this.now()){if(!this.ready)return;const i=this.ctx,r=this.filter("lowpass",170,1.5);r.frequency.setValueAtTime(170,n),r.frequency.exponentialRampToValueAtTime(760,n+.2),r.frequency.exponentialRampToValueAtTime(210,n+t*.8);const a=this.gain(0);this.env(a.gain,n,e,.16,t);for(const[o,l]of[[41.2,0],[55,7],[82.4,-6],[110,11],[164.8,-9]]){const c=i.createOscillator();c.type="sawtooth",c.frequency.value=o,c.detune.value=l,c.connect(r),c.start(n),c.stop(n+t+.25)}r.connect(a),this.out(a,.55,0),this.tone(58,{t:n,dur:t*.55,gain:.1,end:30,type:"sine",wet:.35})}voice(t=1,e=.22,n=.075,i=this.now()){if(!this.ready)return;const r=this.ctx,a=112*t,o=this.gain(0);this.env(o.gain,i,1,.03,e);for(const[h,u]of[[-9,.6],[7,.4]]){const d=r.createOscillator();d.type="sawtooth",d.frequency.setValueAtTime(a,i),d.frequency.exponentialRampToValueAtTime(a*.62,i+e*1.1),d.detune.value=h;const f=this.gain(u);d.connect(f),f.connect(o),d.start(i),d.stop(i+e+.16)}const l=this.gain(2.5),c=[[520,4.5,.12],[1080,6,.055],[2380,8,.024]];for(const[h,u,d]of c){const f=this.filter("bandpass",h*t,u),m=this.gain(d);o.connect(f),f.connect(m),m.connect(l)}this.out(l,.22,pe(-.12,.12)),this.noise(e*.8,{t:i+.01,filter:"bandpass",freq:900*t,q:1.4,gain:n*.32,attack:.02,wet:.16})}startAmbience(){const t=this.ctx,e=this.source(this.noiseBrown,!0),n=this.filter("lowpass",320,.7),i=this.gain(.034);e.connect(n),n.connect(i),i.connect(this.master),e.start(),this.airGain=i;const r=this.source(this.noisePink,!0),a=this.filter("bandpass",430,.55),o=this.gain(.012);r.connect(a),a.connect(o),o.connect(this.master),r.start();const l=this.source(this.noisePink,!0),c=this.filter("bandpass",1400,.9),h=this.gain(.0055),u=t.createOscillator();u.type="sine",u.frequency.value=.073;const d=this.gain(.0035);u.connect(d),d.connect(h.gain),l.connect(c),c.connect(h),h.connect(this.master),l.start(),u.start();const f=this.gain(.038),m=this.filter("lowpass",180,1.3),v=t.createOscillator();v.type="sine",v.frequency.value=.041;const g=this.gain(.018);v.connect(g),g.connect(f.gain),v.start();for(const[T,_]of[[41.2,.55],[55,.3],[82.4,.14],[123,.05]]){const E=t.createOscillator();E.type="sine",E.frequency.value=T;const U=this.gain(_);E.connect(U),U.connect(m),E.start()}m.connect(f),f.connect(this.master),this.droneGain=f,this.droneFilter=m;for(const[T,_]of[[59.5,.0032],[119,.0011]]){const E=t.createOscillator();E.type="sine",E.frequency.value=T;const U=this.gain(_);E.connect(U),U.connect(this.master),E.start()}const p=t.createOscillator();p.type="sawtooth",p.frequency.value=119.5;const M=this.filter("lowpass",520,.8),w=this.gain(.0024),S=t.createOscillator();S.type="sine",S.frequency.value=6.1;const A=this.gain(.0016);S.connect(A),A.connect(w.gain),p.connect(M),M.connect(w),w.connect(this.master),p.start(),S.start()}drip(){if(!this.ready)return;const t=this.now(),e=pe(-.8,.8),n=pe(900,1600);this.tone(n,{t,dur:.09,gain:.022,end:n*.58,type:"sine",wet:.75,pan:e}),this.tone(n*1.9,{t:t+.006,dur:.04,gain:.007,end:n*1.15,wet:.6,pan:e})}creak(){if(!this.ready)return;const t=this.now(),e=pe(-.85,.85),n=this.ctx.createOscillator();n.type="sawtooth",n.frequency.setValueAtTime(pe(70,120),t),n.frequency.linearRampToValueAtTime(pe(90,160),t+pe(.5,1.1));const i=this.filter("bandpass",pe(700,1400),7),r=this.gain(0);this.env(r.gain,t,.008,.16,pe(.5,1)),n.connect(i),i.connect(r),this.out(r,.65,e),n.start(t),n.stop(t+1.4)}punch(t=1){if(!this.ready)return;const e=this.now(),n=bs(t,.7,1.8),i=Math.random(),r=(i-.5)*.22;this.tone(120-n*12+i*16,{t:e,dur:.11+n*.055,gain:.22*n,end:46,type:"sine",attack:.001,wet:.12,pan:r}),this.noise(.06,{t:e,filter:"bandpass",freq:680+i*420,q:.9,gain:.17*n,attack:.001,wet:.14,pan:r}),this.tone(54,{t:e,dur:.24+n*.08,gain:.13*n,end:32,type:"sine",attack:.002,wet:.2}),n>1.3&&this.noise(.1,{t:e,filter:"lowpass",freq:280,q:.7,gain:.12*n,colour:"brown",wet:.08})}flesh(){if(!this.ready)return;const t=this.now(),e=pe(-.16,.16);this.noise(.085,{t,filter:"bandpass",freq:pe(480,820),q:.65,gain:.21,attack:.001,wet:.2,pan:e}),this.tone(pe(140,190),{t,dur:.09,gain:.1,end:70,type:"sine",wet:.18,pan:e}),this.noise(.05,{t:t+.012,filter:"highpass",freq:1800,q:.7,gain:.035,attack:.001,wet:.1,pan:e})}whoosh(t=!1){if(!this.ready)return;const e=this.now(),n=t?.34:.22,i=Math.random()<.5?-1:1,r=this.source(this.noiseWhite),a=this.filter("bandpass",t?190:420,t?1.1:1.6);a.frequency.setValueAtTime(t?190:420,e),a.frequency.exponentialRampToValueAtTime(t?900:2100,e+n*.38),a.frequency.exponentialRampToValueAtTime(t?240:540,e+n);const o=this.gain(0);o.gain.setValueAtTime(1e-4,e),o.gain.exponentialRampToValueAtTime(t?.58:.42,e+.045),o.gain.exponentialRampToValueAtTime(1e-4,e+n);const l=this.panner(-.38*i);l.pan.setValueAtTime(-.38*i,e),l.pan.linearRampToValueAtTime(.38*i,e+n),r.connect(a),a.connect(o),o.connect(l),this.out(l,.09,0),r.start(e),r.stop(e+n+.06),t&&this.tone(72,{t:e,dur:.22,gain:.06,end:38,type:"sine",wet:.12})}block(){if(!this.ready)return;const t=this.now();this.noise(.06,{t,filter:"lowpass",freq:540,q:.75,gain:.17,attack:.001,wet:.1,pan:pe(-.1,.1)}),this.tone(178,{t,dur:.08,gain:.1,end:92,type:"triangle",wet:.1}),this.tone(74,{t,dur:.13,gain:.08,end:48,type:"sine",wet:.14}),this.noise(.12,{t:t+.015,filter:"bandpass",freq:1200,q:1.4,gain:.025,wet:.08})}slash(){if(!this.ready)return;const t=this.now(),e=pe(-.28,.28);this.noise(.16,{t,filter:"bandpass",freq:2700,freqEnd:850,q:1.7,gain:.13,attack:.001,wet:.3,pan:e}),this.noise(.1,{t:t+.035,filter:"lowpass",freq:520,q:.7,gain:.075,attack:.002,wet:.18,colour:"brown",pan:e}),this.tone(3400,{t,dur:.17,gain:.018,end:2300,type:"sine",wet:.42,pan:e}),this.tone(92,{t:t+.04,dur:.1,gain:.075,end:48,type:"sine",wet:.16})}clang(){if(!this.ready)return;const t=this.now();this.metal(1150+Math.random()*180,.55,.085,.34,t),this.noise(.09,{t,filter:"highpass",freq:3e3,q:.7,gain:.07,attack:.001,wet:.3,pan:pe(-.35,.35)}),this.tone(4350,{t,dur:.22,gain:.018,end:4520,type:"sine",wet:.4})}parry(){if(!this.ready)return;const t=this.now();this.metal(1380,.95,.075,.5,t),this.metal(1970,.7,.045,.48,t+.008),this.noise(.22,{t,filter:"highpass",freq:3600,q:.7,gain:.06,attack:.001,wet:.5,pan:pe(-.3,.3)}),this.tone(5120,{t,dur:.38,gain:.022,end:5650,type:"sine",wet:.55}),this.tone(62,{t,dur:.22,gain:.12,end:38,type:"sine",wet:.2})}step(){if(!this.ready)return;const t=this.now(),e=pe(.8,1.15),n=pe(-.34,.34);this.noise(.045,{t,filter:"lowpass",freq:pe(220,310),q:.8,gain:.19*e,attack:.001,wet:.06,pan:n,colour:"brown"}),this.noise(.02,{t:t+.006,filter:"bandpass",freq:pe(900,1500),q:1.2,gain:.062*e,attack:.001,wet:.05,pan:n}),this.tone(pe(78,96),{t,dur:.04,gain:.09*e,end:55,type:"sine",wet:.04,pan:n})}grunt(t=1){this.ready&&this.voice(t,pe(.18,.24),.07)}hurt(){if(!this.ready)return;const t=this.now();this.voice(pe(.86,.96),.28,.085,t),this.tone(76,{t,dur:.17,gain:.1,end:46,type:"sine",wet:.18}),this.noise(.14,{t,filter:"lowpass",freq:300,q:.6,gain:.05,attack:.001,wet:.14,colour:"brown"})}death(){if(!this.ready)return;const t=this.now();this.voice(.7,.42,.085,t),this.tone(62,{t,dur:.65,gain:.1,end:27,type:"sine",wet:.4}),this.noise(.2,{t:t+.28,filter:"lowpass",freq:240,q:.65,gain:.08,attack:.01,wet:.2,colour:"brown"}),this.tone(56,{t:t+.4,dur:.42,gain:.17,end:28,type:"sine",wet:.3}),this.noise(.26,{t:t+.4,filter:"lowpass",freq:210,q:.7,gain:.1,attack:.002,wet:.28,colour:"brown"}),this.noise(.32,{t:t+.46,filter:"bandpass",freq:900,q:.8,gain:.018,attack:.01,wet:.2,colour:"pink"})}gong(){if(!this.ready)return;const t=this.now();this.braam(2.35,.052,t),this.tone(58,{t,dur:.85,gain:.19,end:28,type:"sine",wet:.5}),this.noise(.55,{t,filter:"lowpass",freq:520,q:.6,gain:.045,attack:.004,wet:.5,colour:"brown"}),this.metal(246,1.9,.022,.6,t),this.tone(1840+pe(-80,80),{t,dur:1.1,gain:.012,end:1760,type:"sine",wet:.65})}victory(){if(!this.ready)return;const t=this.now(),e=[[146.83,0,-.32],[220,.14,.28],[293.66,.28,-.12],[369.99,.42,.34],[440,.56,.02]];for(const[n,i,r]of e){const a=t+i,o=this.filter("lowpass",1650,1.1),l=this.gain(0);this.env(l.gain,a,.042,.42,2.6);for(const c of[-7,0,7]){const h=this.ctx.createOscillator();h.type="sawtooth",h.frequency.value=n,h.detune.value=c,h.connect(o),h.start(a),h.stop(a+3.2)}o.connect(l),this.out(l,.62,r)}this.tone(73.42,{t,dur:3.6,gain:.09,type:"sine",attack:.3,wet:.55}),this.noise(2.6,{t:t+.1,filter:"highpass",freq:5200,q:.6,gain:.012,attack:.6,wet:.7,colour:"pink"}),this.metal(320,2.6,.012,.7,t+.3)}defeat(){if(!this.ready)return;const t=this.now(),e=[[110,0,-.28],[130.81,.18,.22],[164.81,.36,-.08]];for(const[n,i,r]of e){const a=t+i,o=this.filter("lowpass",900,1.2),l=this.gain(0);this.env(l.gain,a,.032,.5,3);for(const c of[-8,0,8]){const h=this.ctx.createOscillator();h.type="sawtooth",h.frequency.value=n,h.detune.value=c,h.connect(o),h.start(a),h.stop(a+3.8)}o.connect(l),this.out(l,.68,r)}this.tone(43.65,{t,dur:3.6,gain:.13,end:34,type:"sine",attack:.28,wet:.55}),this.noise(2.8,{t,filter:"lowpass",freq:380,q:.6,gain:.035,attack:.4,wet:.7,colour:"brown"}),this.metal(150,2.8,.01,.72,t+.35)}ui(){if(!this.ready)return;const t=this.now();this.tone(980,{t,dur:.06,gain:.06,end:760,type:"sine",wet:.05}),this.noise(.018,{t,filter:"highpass",freq:2600,q:.7,gain:.028,attack:.001,wet:.04})}heartbeat(){if(!this.ready)return;const t=this.now();this.tone(52,{t,dur:.14,gain:.15,end:36,type:"sine",wet:.06}),this.noise(.06,{t,filter:"lowpass",freq:120,q:.6,gain:.025,attack:.003,wet:.04,colour:"brown"}),this.tone(44,{t:t+.18,dur:.12,gain:.09,end:32,type:"sine",wet:.05})}kick(t=1){const e=this.now();this.tone(64,{t:e,dur:.2,gain:.16*t,end:34,type:"sine",attack:.001,wet:.06}),this.noise(.03,{t:e,filter:"lowpass",freq:230,q:.8,gain:.045*t,attack:.001,wet:.03,colour:"brown"})}tom(t=1){const e=this.now();this.tone(104,{t:e,dur:.16,gain:.08*t,end:68,type:"triangle",attack:.002,wet:.14}),this.noise(.05,{t:e,filter:"bandpass",freq:340,q:1.1,gain:.025*t,attack:.001,wet:.12})}tick(t=1){const e=this.now(),n=Math.random()<.5?-.35:.35;this.noise(.026,{t:e,filter:"highpass",freq:5200,q:.7,gain:.015*t,attack:.001,wet:.1,pan:n}),Math.random()<.3&&this.tone(2200+Math.random()*800,{t:e,dur:.18,gain:.007*t,end:2050,type:"sine",wet:.18,pan:n})}musicTick(t,e){const n=bs(e,0,1);if(t===0?this.kick(1.05):t===3?this.kick(.72):t===6&&this.kick(.85),(t===2||t===5)&&this.tom(.55+n*.3),t%2===1&&this.tick(.55+n*.35),t===0){const i=this.now(),r=this.filter("lowpass",210,1.1),a=this.gain(0);this.env(a.gain,i,.028+n*.014,.01,.36);const o=this.ctx.createOscillator();o.type="sawtooth",o.frequency.value=55,o.connect(r),r.connect(a),this.out(a,.1,0),o.start(i),o.stop(i+.5)}t===7&&Math.random()<.4&&this.metal(680+Math.random()*420,.5,.012+n*.006,.4,this.now())}setMuted(t){this.muted=t,this.master&&this.master.gain.setTargetAtTime(t?0:.62,this.ctx.currentTime,.05)}setTension(t){if(this.tension=bs(t,0,1),!this.ready)return;const e=this.ctx.currentTime;this.droneFilter&&this.droneFilter.frequency.setTargetAtTime(130+this.tension*330,e,.5),this.droneGain&&this.droneGain.gain.setTargetAtTime(.03+this.tension*.05,e,.6),this.airGain&&this.airGain.gain.setTargetAtTime(.028+this.tension*.018,e,.7)}setPlaying(t){this.playing=t,t&&(this.beat=.12)}update(t,e=0){this.ready&&(this.intensity=e,this.ambientTimer-=t,this.ambientTimer<=0&&(this.ambientTimer=pe(6,11),this.drip()),this.creakTimer-=t,this.creakTimer<=0&&(this.creakTimer=pe(9,17),this.creak()),this.playing&&(this.beat-=t,this.beat<=0&&(this.beat=.285-bs(e,0,1)*.025,this.musicStep=(this.musicStep+1)%8,this.musicTick(this.musicStep,e)),this.tension>.55&&(this.heartbeatTimer-=t,this.heartbeatTimer<=0&&(this.heartbeatTimer=.95-this.tension*.25,this.heartbeat()))))}}class vx{constructor(){this.keys=new Set,this.pressed={light:0,heavy:0,dodge:0,focus:0},this.blockKey=!1,this.blockTouch=!1,this.stickX=0,this.stickY=0,this.orbitDX=0,this.orbitDY=0,this.isTouch=matchMedia("(pointer: coarse)").matches||"ontouchstart"in window,this.onPause=null,this.onMute=null,this.anyGesture=null,this.dragging=!1,this.lastPointer={x:0,y:0},this.stickPointer=null,this.bind()}bind(){window.addEventListener("keydown",n=>{if(n.repeat)return;const i=n.key.toLowerCase();["arrowup","arrowdown","arrowleft","arrowright"," "].includes(i)&&n.preventDefault(),this.keys.add(i),this.anyGesture?.(),i==="j"||i==="z"?this.queue("light"):i==="k"||i==="x"?this.queue("heavy"):i==="shift"||i==="l"?this.queue("dodge"):i==="f"||i==="c"?this.queue("focus"):i==="escape"||i==="p"?this.onPause?.():i==="m"&&this.onMute?.(),i===" "&&(this.blockKey=!0)}),window.addEventListener("keyup",n=>{const i=n.key.toLowerCase();this.keys.delete(i),i===" "&&(this.blockKey=!1)}),window.addEventListener("blur",()=>{this.keys.clear(),this.blockKey=!1,this.blockTouch=!1,this.stickX=this.stickY=0}),document.getElementById("scene").addEventListener("pointerdown",n=>{n.pointerType==="mouse"&&n.button!==0||(this.dragging=!0,this.lastPointer.x=n.clientX,this.lastPointer.y=n.clientY,this.anyGesture?.())}),window.addEventListener("pointermove",n=>{if(!this.dragging)return;const i=n.clientX-this.lastPointer.x,r=n.clientY-this.lastPointer.y;this.lastPointer.x=n.clientX,this.lastPointer.y=n.clientY,this.orbitDX+=i,this.orbitDY+=r});const e=()=>{this.dragging=!1};window.addEventListener("pointerup",e),window.addEventListener("pointercancel",e),this.bindStick(),this.bindActions()}bindStick(){const t=document.getElementById("stickZone"),e=document.getElementById("stickKnob");if(!t||!e)return;const n=40,i=a=>{const o=t.getBoundingClientRect(),l=o.left+o.width/2,c=o.top+o.height/2;let h=a.clientX-l,u=a.clientY-c;const d=Math.hypot(h,u);d>n&&(h=h/d*n,u=u/d*n),e.style.transform=`translate(${h}px, ${u}px)`,this.stickX=h/n,this.stickY=-u/n};t.addEventListener("pointerdown",a=>{a.preventDefault(),a.stopPropagation(),this.stickPointer=a.pointerId,t.setPointerCapture?.(a.pointerId),i(a),this.anyGesture?.()}),t.addEventListener("pointermove",a=>{this.stickPointer===a.pointerId&&(a.preventDefault(),i(a))});const r=a=>{this.stickPointer===a.pointerId&&(this.stickPointer=null,this.stickX=this.stickY=0,e.style.transform="")};t.addEventListener("pointerup",r),t.addEventListener("pointercancel",r)}bindActions(){document.querySelectorAll(".act").forEach(t=>{const e=t.dataset.action;t.addEventListener("pointerdown",i=>{i.preventDefault(),i.stopPropagation(),this.anyGesture?.(),t.classList.add("press"),e==="block"?this.blockTouch=!0:this.queue(e),t.setPointerCapture?.(i.pointerId)});const n=i=>{i.preventDefault(),t.classList.remove("press"),e==="block"&&(this.blockTouch=!1)};t.addEventListener("pointerup",n),t.addEventListener("pointercancel",n),t.addEventListener("pointerleave",i=>{i.buttons===0&&n(i)})})}queue(t){this.pressed[t]=Math.min(2,(this.pressed[t]||0)+1)}consume(t){return this.pressed[t]>0?(this.pressed[t]--,!0):!1}get blocking(){return this.blockKey||this.blockTouch}getMove(t={x:0,y:0}){let e=(this.keys.has("d")||this.keys.has("arrowright")?1:0)-(this.keys.has("a")||this.keys.has("arrowleft")?1:0),n=(this.keys.has("w")||this.keys.has("arrowup")?1:0)-(this.keys.has("s")||this.keys.has("arrowdown")?1:0);e+=this.stickX,n+=this.stickY;const i=Math.hypot(e,n);return i>1&&(e/=i,n/=i),t.x=e,t.y=n,t}takeOrbit(){const t={dx:this.orbitDX,dy:this.orbitDY};return this.orbitDX=0,this.orbitDY=0,t}}const Jr=new xx,vn=new _x,Bh=new vx,Be=new gx(document.getElementById("scene"),Jr,vn,Bh);window.__game=Be;Bh.anyGesture=()=>vn.ensure();const Mx=document.getElementById("startBtn"),Sx=document.getElementById("resumeBtn"),yx=document.getElementById("retryBtn"),bx=document.getElementById("againBtn"),wx=document.getElementById("quitBtn"),Ex=document.getElementById("deadQuitBtn"),Tx=document.getElementById("winQuitBtn"),Ax=document.getElementById("pauseBtn"),Rx=document.getElementById("muteBtn");function el(){vn.ensure(),vn.ui(),Be.startRun(Be.selected)}Mx?.addEventListener("click",el);Sx?.addEventListener("click",()=>Be.togglePause());yx?.addEventListener("click",()=>{vn.ensure(),vn.ui(),Be.retry()});bx?.addEventListener("click",()=>{vn.ensure(),vn.ui(),Be.retry()});wx?.addEventListener("click",()=>{vn.ui(),Be.quitToTitle()});Ex?.addEventListener("click",()=>{vn.ui(),Be.quitToTitle()});Tx?.addEventListener("click",()=>{vn.ui(),Be.quitToTitle()});Ax?.addEventListener("click",()=>Be.togglePause());Rx?.addEventListener("click",()=>Be.toggleMute());for(const s of document.querySelectorAll(".char-card")){const t=s.dataset.char,e=()=>{Be.state==="title"&&Be.selectFighter(t)};s.addEventListener("click",e),s.addEventListener("keydown",n=>{(n.key==="Enter"||n.key===" ")&&(n.preventDefault(),e())})}window.addEventListener("keydown",s=>{Be.state==="title"&&(s.key==="Enter"?el():s.key==="1"?Be.selectFighter("wingchun"):s.key==="2"&&Be.selectFighter("karate"))});document.addEventListener("visibilitychange",()=>{document.hidden&&Be.state==="playing"&&Be.togglePause()});Jr.loadingDone();Jr.setMuted(vn.muted);Jr.showFps(new URLSearchParams(location.search).has("debug"));const kh=new URLSearchParams(location.search),Hr=kh.get("char");(Hr==="karate"||Hr==="kenta")&&Be.selectFighter("karate");(Hr==="wingchun"||Hr==="lin")&&Be.selectFighter("wingchun");kh.has("autostart")&&setTimeout(el,600);
