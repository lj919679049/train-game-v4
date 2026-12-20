(()=>{/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */var uf=0,$h=1,df=2;var Hs=1,ff=2,Or=3,vs=0,Ln=1,mn=2,Ws=0,ys=1,Bn=2,Zh=3,Jh=4,pf=5;var Xs=100,mf=101,gf=102,xf=103,_f=104,vf=200,yf=201,Mf=202,Sf=203,Kh=204,jh=205,bf=206,wf=207,Tf=208,Af=209,Ef=210,Cf=211,Rf=212,Pf=213,If=214,al=0,ol=1,ll=2,br=3,cl=4,hl=5,ul=6,dl=7,ql=0,Lf=1,Df=2,Pi=0,Qh=1,eu=2,tu=3,nu=4,iu=5,su=6,ru=7;var au=300,qs=301,Br=302,zr=303,Yl=304,$i=1e3,Ai=1001,wr=1002,fn=1003,Nf=1004;var Za=1005;var an=1006,$l=1007;var yi=1008;var gn=1009,ou=1010,lu=1011,kr=1012,Zl=1013,$n=1014,ri=1015,Dn=1016,Jl=1017,Kl=1018,Ys=1020,cu=35902,hu=35899,uu=1021,du=1022,Mi=1023,Zi=1026,es=1027,jl=1028,Ql=1029,Ms=1030,ec=1031;var tc=1033,Ja=33776,Ka=33777,ja=33778,Qa=33779,nc=35840,ic=35841,sc=35842,rc=35843,ac=36196,oc=37492,lc=37496,cc=37488,hc=37489,eo=37490,uc=37491,dc=37808,fc=37809,pc=37810,mc=37811,gc=37812,xc=37813,_c=37814,vc=37815,yc=37816,Mc=37817,Sc=37818,bc=37819,wc=37820,Tc=37821,Ac=36492,Ec=36494,Cc=36495,Rc=36283,Pc=36284,to=36285,Ic=36286;var ya=2300,fl=2301,il=2302,zh=2303,kh=2400,Vh=2401,Gh=2402;var Uf=3200;var no=0,Ff=1,ts="",vn="srgb",Ma="srgb-linear",Sa="linear",wt="srgb";var sl=7680;var Of=519,Bf=512,zf=513,kf=514,fu=515,Vf=516,Gf=517,pu=518,mu=519,gu=35044,Lc=35048;var xu="300 es",jn=2e3,Tr=2001;function Gm(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function Hm(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function Ar(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Hf(){let i=Ar("canvas");return i.style.display="block",i}var Td={},Er=null;function ba(...i){let e="THREE."+i.shift();Er?Er("log",e,...i):console.log(e,...i)}function Wf(i){let e=i[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=i[1];t&&t.isStackTrace?i[0]+=" "+t.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function Be(...i){i=Wf(i);let e="THREE."+i.shift();if(Er)Er("warn",e,...i);else{let t=i[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...i)}}function We(...i){i=Wf(i);let e="THREE."+i.shift();if(Er)Er("error",e,...i);else{let t=i[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...i)}}function ma(...i){let e=i.join(" ");e in Td||(Td[e]=!0,Be(...i))}function Xf(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}var qf={[al]:al,[ll]:ul,[cl]:cl,[br]:hl,[ol]:ol,[ul]:ll,[dl]:dl,[hl]:br},Ei=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let s=n[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,e);e.target=null}}},bn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Ad=1234567,ga=Math.PI/180,Vs=180/Math.PI;function Ss(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(bn[i&255]+bn[i>>8&255]+bn[i>>16&255]+bn[i>>24&255]+"-"+bn[e&255]+bn[e>>8&255]+"-"+bn[e>>16&15|64]+bn[e>>24&255]+"-"+bn[t&63|128]+bn[t>>8&255]+"-"+bn[t>>16&255]+bn[t>>24&255]+bn[n&255]+bn[n>>8&255]+bn[n>>16&255]+bn[n>>24&255]).toLowerCase()}function rt(i,e,t){return Math.max(e,Math.min(t,i))}function _u(i,e){return(i%e+e)%e}function Wm(i,e,t,n,s){return n+(i-e)*(s-n)/(t-e)}function Xm(i,e,t){return i!==e?(t-i)/(e-i):0}function xa(i,e,t){return(1-t)*i+t*e}function qm(i,e,t,n){return xa(i,e,1-Math.exp(-t*n))}function Ym(i,e=1){return e-Math.abs(_u(i,e*2)-e)}function $m(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*(3-2*i))}function Zm(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*i*(i*(i*6-15)+10))}function Jm(i,e){return i+Math.floor(Math.random()*(e-i+1))}function Km(i,e){return i+Math.random()*(e-i)}function jm(i){return i*(.5-Math.random())}function Qm(i){i!==void 0&&(Ad=i);let e=Ad+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function e0(i){return i*ga}function t0(i){return i*Vs}function n0(i){return i>0&&Number.isInteger(i)&&2**Math.round(Math.log2(i))===i}function i0(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function vu(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function s0(i,e,t,n,s){let r=Math.cos,a=Math.sin,o=r(t/2),c=a(t/2),l=r((e+n)/2),h=a((e+n)/2),d=r((e-n)/2),u=a((e-n)/2),f=r((n-e)/2),g=a((n-e)/2);switch(s){case"XYX":i.set(o*h,c*d,c*u,o*l);break;case"YZY":i.set(c*u,o*h,c*d,o*l);break;case"ZXZ":i.set(c*d,c*u,o*h,o*l);break;case"XZX":i.set(o*h,c*g,c*f,o*l);break;case"YXY":i.set(c*f,o*h,c*g,o*l);break;case"ZYZ":i.set(c*g,c*f,o*h,o*l);break;default:Be("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Dc(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function yu(i,e){if(e.constructor===Float32Array)return i;let t=Dc(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/t,-1)}function Mu(i,e){if(e.constructor===Float32Array)return i;let t=Dc(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*t)}var Su={DEG2RAD:ga,RAD2DEG:Vs,generateUUID:Ss,clamp:rt,euclideanModulo:_u,mapLinear:Wm,inverseLerp:Xm,lerp:xa,damp:qm,pingpong:Ym,smoothstep:$m,smootherstep:Zm,randInt:Jm,randFloat:Km,randFloatSpread:jm,seededRandom:Qm,degToRad:e0,radToDeg:t0,isPowerOfTwo:n0,ceilPowerOfTwo:i0,floorPowerOfTwo:vu,setQuaternionFromProperEuler:s0,normalize:Mu,denormalize:yu},Cu=class Cu{constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=rt(this.x,e.x,t.x),this.y=rt(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=rt(this.x,e,t),this.y=rt(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(rt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(rt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*n-a*s+e.x,this.y=r*s+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};Cu.prototype.isVector2=!0;var Re=Cu,Qn=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,a,o){let c=n[s+0],l=n[s+1],h=n[s+2],d=n[s+3],u=r[a+0],f=r[a+1],g=r[a+2],_=r[a+3];if(d!==_||c!==u||l!==f||h!==g){let m=c*u+l*f+h*g+d*_;m<0&&(u=-u,f=-f,g=-g,_=-_,m=-m);let p=1-o;if(m<.9995){let v=Math.acos(m),S=Math.sin(v);p=Math.sin(p*v)/S,o=Math.sin(o*v)/S,c=c*p+u*o,l=l*p+f*o,h=h*p+g*o,d=d*p+_*o}else{c=c*p+u*o,l=l*p+f*o,h=h*p+g*o,d=d*p+_*o;let v=1/Math.sqrt(c*c+l*l+h*h+d*d);c*=v,l*=v,h*=v,d*=v}}e[t]=c,e[t+1]=l,e[t+2]=h,e[t+3]=d}static multiplyQuaternionsFlat(e,t,n,s,r,a){let o=n[s],c=n[s+1],l=n[s+2],h=n[s+3],d=r[a],u=r[a+1],f=r[a+2],g=r[a+3];return e[t]=o*g+h*d+c*f-l*u,e[t+1]=c*g+h*u+l*d-o*f,e[t+2]=l*g+h*f+o*u-c*d,e[t+3]=h*g-o*d-c*u-l*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,r=e._z,a=e._order,o=Math.cos,c=Math.sin,l=o(n/2),h=o(s/2),d=o(r/2),u=c(n/2),f=c(s/2),g=c(r/2);switch(a){case"XYZ":this._x=u*h*d+l*f*g,this._y=l*f*d-u*h*g,this._z=l*h*g+u*f*d,this._w=l*h*d-u*f*g;break;case"YXZ":this._x=u*h*d+l*f*g,this._y=l*f*d-u*h*g,this._z=l*h*g-u*f*d,this._w=l*h*d+u*f*g;break;case"ZXY":this._x=u*h*d-l*f*g,this._y=l*f*d+u*h*g,this._z=l*h*g+u*f*d,this._w=l*h*d-u*f*g;break;case"ZYX":this._x=u*h*d-l*f*g,this._y=l*f*d+u*h*g,this._z=l*h*g-u*f*d,this._w=l*h*d+u*f*g;break;case"YZX":this._x=u*h*d+l*f*g,this._y=l*f*d+u*h*g,this._z=l*h*g-u*f*d,this._w=l*h*d-u*f*g;break;case"XZY":this._x=u*h*d-l*f*g,this._y=l*f*d-u*h*g,this._z=l*h*g+u*f*d,this._w=l*h*d+u*f*g;break;default:Be("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],r=t[8],a=t[1],o=t[5],c=t[9],l=t[2],h=t[6],d=t[10],u=n+o+d;if(u>0){let f=.5/Math.sqrt(u+1);this._w=.25/f,this._x=(h-c)*f,this._y=(r-l)*f,this._z=(a-s)*f}else if(n>o&&n>d){let f=2*Math.sqrt(1+n-o-d);this._w=(h-c)/f,this._x=.25*f,this._y=(s+a)/f,this._z=(r+l)/f}else if(o>d){let f=2*Math.sqrt(1+o-n-d);this._w=(r-l)/f,this._x=(s+a)/f,this._y=.25*f,this._z=(c+h)/f}else{let f=2*Math.sqrt(1+d-n-o);this._w=(a-s)/f,this._x=(r+l)/f,this._y=(c+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(rt(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,r=e._z,a=e._w,o=t._x,c=t._y,l=t._z,h=t._w;return this._x=n*h+a*o+s*l-r*c,this._y=s*h+a*c+r*o-n*l,this._z=r*h+a*l+n*c-s*o,this._w=a*h-n*o-s*c-r*l,this._onChangeCallback(),this}slerp(e,t){let n=e._x,s=e._y,r=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,s=-s,r=-r,a=-a,o=-o);let c=1-t;if(o<.9995){let l=Math.acos(o),h=Math.sin(l);c=Math.sin(c*l)/h,t=Math.sin(t*l)/h,this._x=this._x*c+n*t,this._y=this._y*c+s*t,this._z=this._z*c+r*t,this._w=this._w*c+a*t,this._onChangeCallback()}else this._x=this._x*c+n*t,this._y=this._y*c+s*t,this._z=this._z*c+r*t,this._w=this._w*c+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},Ru=class Ru{constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Ed.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Ed.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=e.elements,a=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,r=e.x,a=e.y,o=e.z,c=e.w,l=2*(a*s-o*n),h=2*(o*t-r*s),d=2*(r*n-a*t);return this.x=t+c*l+a*d-o*h,this.y=n+c*h+o*l-r*d,this.z=s+c*d+r*h-a*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=rt(this.x,e.x,t.x),this.y=rt(this.y,e.y,t.y),this.z=rt(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=rt(this.x,e,t),this.y=rt(this.y,e,t),this.z=rt(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(rt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,r=e.z,a=t.x,o=t.y,c=t.z;return this.x=s*c-r*o,this.y=r*a-n*c,this.z=n*o-s*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return ph.copy(this).projectOnVector(e),this.sub(ph)}reflect(e){return this.sub(ph.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(rt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};Ru.prototype.isVector3=!0;var B=Ru,ph=new B,Ed=new Qn,Pu=class Pu{constructor(e,t,n,s,r,a,o,c,l){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,c,l)}set(e,t,n,s,r,a,o,c,l){let h=this.elements;return h[0]=e,h[1]=s,h[2]=o,h[3]=t,h[4]=r,h[5]=c,h[6]=n,h[7]=a,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[3],c=n[6],l=n[1],h=n[4],d=n[7],u=n[2],f=n[5],g=n[8],_=s[0],m=s[3],p=s[6],v=s[1],S=s[4],M=s[7],w=s[2],b=s[5],x=s[8];return r[0]=a*_+o*v+c*w,r[3]=a*m+o*S+c*b,r[6]=a*p+o*M+c*x,r[1]=l*_+h*v+d*w,r[4]=l*m+h*S+d*b,r[7]=l*p+h*M+d*x,r[2]=u*_+f*v+g*w,r[5]=u*m+f*S+g*b,r[8]=u*p+f*M+g*x,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],c=e[6],l=e[7],h=e[8];return t*a*h-t*o*l-n*r*h+n*o*c+s*r*l-s*a*c}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],c=e[6],l=e[7],h=e[8],d=h*a-o*l,u=o*c-h*r,f=l*r-a*c,g=t*d+n*u+s*f;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let _=1/g;return e[0]=d*_,e[1]=(s*l-h*n)*_,e[2]=(o*n-s*a)*_,e[3]=u*_,e[4]=(h*t-s*c)*_,e[5]=(s*r-o*t)*_,e[6]=f*_,e[7]=(n*c-l*t)*_,e[8]=(a*t-n*r)*_,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,a,o){let c=Math.cos(r),l=Math.sin(r);return this.set(n*c,n*l,-n*(c*a+l*o)+a+e,-s*l,s*c,-s*(-l*a+c*o)+o+t,0,0,1),this}scale(e,t){return ma("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(mh.makeScale(e,t)),this}rotate(e){return ma("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(mh.makeRotation(-e)),this}translate(e,t){return ma("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(mh.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}};Pu.prototype.isMatrix3=!0;var Xe=Pu,mh=new Xe,Cd=new Xe().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Rd=new Xe().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function r0(){let i={enabled:!0,workingColorSpace:Ma,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===wt&&(s.r=Yi(s.r),s.g=Yi(s.g),s.b=Yi(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===wt&&(s.r=Sr(s.r),s.g=Sr(s.g),s.b=Sr(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===ts?Sa:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Ma]:{primaries:e,whitePoint:n,transfer:Sa,toXYZ:Cd,fromXYZ:Rd,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:vn},outputColorSpaceConfig:{drawingBufferColorSpace:vn}},[vn]:{primaries:e,whitePoint:n,transfer:wt,toXYZ:Cd,fromXYZ:Rd,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:vn}}}),i}var pt=r0();function Yi(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Sr(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var ir,pl=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{ir===void 0&&(ir=Ar("canvas")),ir.width=e.width,ir.height=e.height;let s=ir.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),n=ir}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Ar("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=Yi(r[a]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(Yi(t[n]/255)*255):t[n]=Yi(t[n]);return{data:t,width:e.width,height:e.height}}else return Be("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},a0=0,Cr=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:a0++}),this.uuid=Ss(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(gh(s[a].image)):r.push(gh(s[a]))}else r=gh(s);n.url=r}return t||(e.images[this.uuid]=n),n}};function gh(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?pl.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(Be("Texture: Unable to serialize Texture."),{})}var o0=0,xh=new B,Tn=class i extends Ei{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=Ai,s=Ai,r=an,a=yi,o=Mi,c=gn,l=i.DEFAULT_ANISOTROPY,h=ts){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:o0++}),this.uuid=Ss(),this.name="",this.source=new Cr(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=l,this.format=o,this.internalFormat=null,this.type=c,this.offset=new Re(0,0),this.repeat=new Re(1,1),this.center=new Re(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Xe,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(xh).x}get height(){return this.source.getSize(xh).y}get depth(){return this.source.getSize(xh).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){Be(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){Be(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==au)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case $i:e.x=e.x-Math.floor(e.x);break;case Ai:e.x=e.x<0?0:1;break;case wr:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case $i:e.y=e.y-Math.floor(e.y);break;case Ai:e.y=e.y<0?0:1;break;case wr:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Tn.DEFAULT_IMAGE=null;Tn.DEFAULT_MAPPING=au;Tn.DEFAULT_ANISOTROPY=1;var Iu=class Iu{constructor(e=0,t=0,n=0,s=1){this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*t+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*t+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*t+a[7]*n+a[11]*s+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r,c=e.elements,l=c[0],h=c[4],d=c[8],u=c[1],f=c[5],g=c[9],_=c[2],m=c[6],p=c[10];if(Math.abs(h-u)<.01&&Math.abs(d-_)<.01&&Math.abs(g-m)<.01){if(Math.abs(h+u)<.1&&Math.abs(d+_)<.1&&Math.abs(g+m)<.1&&Math.abs(l+f+p-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let S=(l+1)/2,M=(f+1)/2,w=(p+1)/2,b=(h+u)/4,x=(d+_)/4,y=(g+m)/4;return S>M&&S>w?S<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(S),s=b/n,r=x/n):M>w?M<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(M),n=b/s,r=y/s):w<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(w),n=x/r,s=y/r),this.set(n,s,r,t),this}let v=Math.sqrt((m-g)*(m-g)+(d-_)*(d-_)+(u-h)*(u-h));return Math.abs(v)<.001&&(v=1),this.x=(m-g)/v,this.y=(d-_)/v,this.z=(u-h)/v,this.w=Math.acos((l+f+p-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=rt(this.x,e.x,t.x),this.y=rt(this.y,e.y,t.y),this.z=rt(this.z,e.z,t.z),this.w=rt(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=rt(this.x,e,t),this.y=rt(this.y,e,t),this.z=rt(this.z,e,t),this.w=rt(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(rt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};Iu.prototype.isVector4=!0;var xt=Iu,ml=class extends Ei{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:an,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new xt(0,0,e,t),this.scissorTest=!1,this.viewport=new xt(0,0,e,t),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new Tn({width:e,height:t,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:an,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=n,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new Cr(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},pn=class extends ml{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},wa=class extends Tn{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=fn,this.minFilter=fn,this.wrapR=Ai,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var gl=class extends Tn{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=fn,this.minFilter=fn,this.wrapR=Ai,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var Xl=class Xl{constructor(e,t,n,s,r,a,o,c,l,h,d,u,f,g,_,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,c,l,h,d,u,f,g,_,m)}set(e,t,n,s,r,a,o,c,l,h,d,u,f,g,_,m){let p=this.elements;return p[0]=e,p[4]=t,p[8]=n,p[12]=s,p[1]=r,p[5]=a,p[9]=o,p[13]=c,p[2]=l,p[6]=h,p[10]=d,p[14]=u,p[3]=f,p[7]=g,p[11]=_,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Xl().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,s=1/sr.setFromMatrixColumn(e,0).length(),r=1/sr.setFromMatrixColumn(e,1).length(),a=1/sr.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,r=e.z,a=Math.cos(n),o=Math.sin(n),c=Math.cos(s),l=Math.sin(s),h=Math.cos(r),d=Math.sin(r);if(e.order==="XYZ"){let u=a*h,f=a*d,g=o*h,_=o*d;t[0]=c*h,t[4]=-c*d,t[8]=l,t[1]=f+g*l,t[5]=u-_*l,t[9]=-o*c,t[2]=_-u*l,t[6]=g+f*l,t[10]=a*c}else if(e.order==="YXZ"){let u=c*h,f=c*d,g=l*h,_=l*d;t[0]=u+_*o,t[4]=g*o-f,t[8]=a*l,t[1]=a*d,t[5]=a*h,t[9]=-o,t[2]=f*o-g,t[6]=_+u*o,t[10]=a*c}else if(e.order==="ZXY"){let u=c*h,f=c*d,g=l*h,_=l*d;t[0]=u-_*o,t[4]=-a*d,t[8]=g+f*o,t[1]=f+g*o,t[5]=a*h,t[9]=_-u*o,t[2]=-a*l,t[6]=o,t[10]=a*c}else if(e.order==="ZYX"){let u=a*h,f=a*d,g=o*h,_=o*d;t[0]=c*h,t[4]=g*l-f,t[8]=u*l+_,t[1]=c*d,t[5]=_*l+u,t[9]=f*l-g,t[2]=-l,t[6]=o*c,t[10]=a*c}else if(e.order==="YZX"){let u=a*c,f=a*l,g=o*c,_=o*l;t[0]=c*h,t[4]=_-u*d,t[8]=g*d+f,t[1]=d,t[5]=a*h,t[9]=-o*h,t[2]=-l*h,t[6]=f*d+g,t[10]=u-_*d}else if(e.order==="XZY"){let u=a*c,f=a*l,g=o*c,_=o*l;t[0]=c*h,t[4]=-d,t[8]=l*h,t[1]=u*d+_,t[5]=a*h,t[9]=f*d-g,t[2]=g*d-f,t[6]=o*h,t[10]=_*d+u}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(l0,e,c0)}lookAt(e,t,n){let s=this.elements;return Gn.subVectors(e,t),Gn.lengthSq()===0&&(Gn.z=1),Gn.normalize(),os.crossVectors(n,Gn),os.lengthSq()===0&&(Math.abs(n.z)===1?Gn.x+=1e-4:Gn.z+=1e-4,Gn.normalize(),os.crossVectors(n,Gn)),os.normalize(),Ro.crossVectors(Gn,os),s[0]=os.x,s[4]=Ro.x,s[8]=Gn.x,s[1]=os.y,s[5]=Ro.y,s[9]=Gn.y,s[2]=os.z,s[6]=Ro.z,s[10]=Gn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[4],c=n[8],l=n[12],h=n[1],d=n[5],u=n[9],f=n[13],g=n[2],_=n[6],m=n[10],p=n[14],v=n[3],S=n[7],M=n[11],w=n[15],b=s[0],x=s[4],y=s[8],E=s[12],T=s[1],A=s[5],I=s[9],N=s[13],P=s[2],O=s[6],G=s[10],U=s[14],ne=s[3],q=s[7],W=s[11],L=s[15];return r[0]=a*b+o*T+c*P+l*ne,r[4]=a*x+o*A+c*O+l*q,r[8]=a*y+o*I+c*G+l*W,r[12]=a*E+o*N+c*U+l*L,r[1]=h*b+d*T+u*P+f*ne,r[5]=h*x+d*A+u*O+f*q,r[9]=h*y+d*I+u*G+f*W,r[13]=h*E+d*N+u*U+f*L,r[2]=g*b+_*T+m*P+p*ne,r[6]=g*x+_*A+m*O+p*q,r[10]=g*y+_*I+m*G+p*W,r[14]=g*E+_*N+m*U+p*L,r[3]=v*b+S*T+M*P+w*ne,r[7]=v*x+S*A+M*O+w*q,r[11]=v*y+S*I+M*G+w*W,r[15]=v*E+S*N+M*U+w*L,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],a=e[1],o=e[5],c=e[9],l=e[13],h=e[2],d=e[6],u=e[10],f=e[14],g=e[3],_=e[7],m=e[11],p=e[15],v=c*f-l*u,S=o*f-l*d,M=o*u-c*d,w=a*f-l*h,b=a*u-c*h,x=a*d-o*h;return t*(_*v-m*S+p*M)-n*(g*v-m*w+p*b)+s*(g*S-_*w+p*x)-r*(g*M-_*b+m*x)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[1],a=e[5],o=e[9],c=e[2],l=e[6],h=e[10];return t*(a*h-o*l)-n*(r*h-o*c)+s*(r*l-a*c)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],c=e[6],l=e[7],h=e[8],d=e[9],u=e[10],f=e[11],g=e[12],_=e[13],m=e[14],p=e[15],v=t*o-n*a,S=t*c-s*a,M=t*l-r*a,w=n*c-s*o,b=n*l-r*o,x=s*l-r*c,y=h*_-d*g,E=h*m-u*g,T=h*p-f*g,A=d*m-u*_,I=d*p-f*_,N=u*p-f*m,P=v*N-S*I+M*A+w*T-b*E+x*y;if(P===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let O=1/P;return e[0]=(o*N-c*I+l*A)*O,e[1]=(s*I-n*N-r*A)*O,e[2]=(_*x-m*b+p*w)*O,e[3]=(u*b-d*x-f*w)*O,e[4]=(c*T-a*N-l*E)*O,e[5]=(t*N-s*T+r*E)*O,e[6]=(m*M-g*x-p*S)*O,e[7]=(h*x-u*M+f*S)*O,e[8]=(a*I-o*T+l*y)*O,e[9]=(n*T-t*I-r*y)*O,e[10]=(g*b-_*M+p*v)*O,e[11]=(d*M-h*b-f*v)*O,e[12]=(o*E-a*A-c*y)*O,e[13]=(t*A-n*E+s*y)*O,e[14]=(_*S-g*w-m*v)*O,e[15]=(h*w-d*S+u*v)*O,this}scale(e){let t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),r=1-n,a=e.x,o=e.y,c=e.z,l=r*a,h=r*o;return this.set(l*a+n,l*o-s*c,l*c+s*o,0,l*o+s*c,h*o+n,h*c-s*a,0,l*c-s*o,h*c+s*a,r*c*c+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,a){return this.set(1,n,r,0,e,1,a,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,r=t._x,a=t._y,o=t._z,c=t._w,l=r+r,h=a+a,d=o+o,u=r*l,f=r*h,g=r*d,_=a*h,m=a*d,p=o*d,v=c*l,S=c*h,M=c*d,w=n.x,b=n.y,x=n.z;return s[0]=(1-(_+p))*w,s[1]=(f+M)*w,s[2]=(g-S)*w,s[3]=0,s[4]=(f-M)*b,s[5]=(1-(u+p))*b,s[6]=(m+v)*b,s[7]=0,s[8]=(g+S)*x,s[9]=(m-v)*x,s[10]=(1-(u+_))*x,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),t.identity(),this;let a=sr.set(s[0],s[1],s[2]).length(),o=sr.set(s[4],s[5],s[6]).length(),c=sr.set(s[8],s[9],s[10]).length();r<0&&(a=-a),pi.copy(this);let l=1/a,h=1/o,d=1/c;return pi.elements[0]*=l,pi.elements[1]*=l,pi.elements[2]*=l,pi.elements[4]*=h,pi.elements[5]*=h,pi.elements[6]*=h,pi.elements[8]*=d,pi.elements[9]*=d,pi.elements[10]*=d,t.setFromRotationMatrix(pi),n.x=a,n.y=o,n.z=c,this}makePerspective(e,t,n,s,r,a,o=jn,c=!1){let l=this.elements,h=2*r/(t-e),d=2*r/(n-s),u=(t+e)/(t-e),f=(n+s)/(n-s),g,_;if(c)g=r/(a-r),_=a*r/(a-r);else if(o===jn)g=-(a+r)/(a-r),_=-2*a*r/(a-r);else if(o===Tr)g=-a/(a-r),_=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=h,l[4]=0,l[8]=u,l[12]=0,l[1]=0,l[5]=d,l[9]=f,l[13]=0,l[2]=0,l[6]=0,l[10]=g,l[14]=_,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,n,s,r,a,o=jn,c=!1){let l=this.elements,h=2/(t-e),d=2/(n-s),u=-(t+e)/(t-e),f=-(n+s)/(n-s),g,_;if(c)g=1/(a-r),_=a/(a-r);else if(o===jn)g=-2/(a-r),_=-(a+r)/(a-r);else if(o===Tr)g=-1/(a-r),_=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=h,l[4]=0,l[8]=0,l[12]=u,l[1]=0,l[5]=d,l[9]=0,l[13]=f,l[2]=0,l[6]=0,l[10]=g,l[14]=_,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}};Xl.prototype.isMatrix4=!0;var lt=Xl,sr=new B,pi=new lt,l0=new B(0,0,0),c0=new B(1,1,1),os=new B,Ro=new B,Gn=new B,Pd=new lt,Id=new Qn,ei=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,r=s[0],a=s[4],o=s[8],c=s[1],l=s[5],h=s[9],d=s[2],u=s[6],f=s[10];switch(t){case"XYZ":this._y=Math.asin(rt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(u,l),this._z=0);break;case"YXZ":this._x=Math.asin(-rt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-d,r),this._z=0);break;case"ZXY":this._x=Math.asin(rt(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-d,f),this._z=Math.atan2(-a,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-rt(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(u,f),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-a,l));break;case"YZX":this._z=Math.asin(rt(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-d,r)):(this._x=0,this._y=Math.atan2(o,f));break;case"XZY":this._z=Math.asin(-rt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(u,l),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,f),this._y=0);break;default:Be("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Pd.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Pd,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Id.setFromEuler(this),this.setFromQuaternion(Id,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};ei.DEFAULT_ORDER="XYZ";var Ta=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},h0=0,Ld=new B,rr=new Qn,Vi=new lt,Po=new B,ra=new B,u0=new B,d0=new Qn,Dd=new B(1,0,0),Nd=new B(0,1,0),Ud=new B(0,0,1),Fd={type:"added"},f0={type:"removed"},ar={type:"childadded",child:null},_h={type:"childremoved",child:null},Xt=class i extends Ei{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:h0++}),this.uuid=Ss(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new B,t=new ei,n=new Qn,s=new B(1,1,1);function r(){n.setFromEuler(t,!1)}function a(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new lt},normalMatrix:{value:new Xe}}),this.matrix=new lt,this.matrixWorld=new lt,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Ta,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return rr.setFromAxisAngle(e,t),this.quaternion.multiply(rr),this}rotateOnWorldAxis(e,t){return rr.setFromAxisAngle(e,t),this.quaternion.premultiply(rr),this}rotateX(e){return this.rotateOnAxis(Dd,e)}rotateY(e){return this.rotateOnAxis(Nd,e)}rotateZ(e){return this.rotateOnAxis(Ud,e)}translateOnAxis(e,t){return Ld.copy(e).applyQuaternion(this.quaternion),this.position.add(Ld.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Dd,e)}translateY(e){return this.translateOnAxis(Nd,e)}translateZ(e){return this.translateOnAxis(Ud,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Vi.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Po.copy(e):Po.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),ra.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Vi.lookAt(ra,Po,this.up):Vi.lookAt(Po,ra,this.up),this.quaternion.setFromRotationMatrix(Vi),s&&(Vi.extractRotation(s.matrixWorld),rr.setFromRotationMatrix(Vi),this.quaternion.premultiply(rr.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(We("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Fd),ar.child=e,this.dispatchEvent(ar),ar.child=null):We("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(f0),_h.child=e,this.dispatchEvent(_h),_h.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Vi.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Vi.multiply(e.parent.matrixWorld)),e.applyMatrix4(Vi),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Fd),ar.child=e,this.dispatchEvent(ar),ar.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ra,e,u0),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ra,d0,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,s=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*n-r[8]*s,r[13]+=n-r[1]*t-r[5]*n-r[9]*s,r[14]+=s-r[2]*t-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,n)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,c){return o[c.uuid]===void 0&&(o[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let c=o.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){let d=c[l];r(e.shapes,d)}else r(e.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let c=0,l=this.material.length;c<l;c++)o.push(r(e.materials,this.material[c]));s.material=o}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let c=this.animations[o];s.animations.push(r(e.animations,c))}}if(t){let o=a(e.geometries),c=a(e.materials),l=a(e.textures),h=a(e.images),d=a(e.shapes),u=a(e.skeletons),f=a(e.animations),g=a(e.nodes);o.length>0&&(n.geometries=o),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),h.length>0&&(n.images=h),d.length>0&&(n.shapes=d),u.length>0&&(n.skeletons=u),f.length>0&&(n.animations=f),g.length>0&&(n.nodes=g)}return n.object=s,n;function a(o){let c=[];for(let l in o){let h=o[l];delete h.metadata,c.push(h)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};Xt.DEFAULT_UP=new B(0,1,0);Xt.DEFAULT_MATRIX_AUTO_UPDATE=!0;Xt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var qi=class extends Xt{constructor(){super(),this.isGroup=!0,this.type="Group"}},p0={type:"move"},Rr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new qi,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new qi,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new B,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new B),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new qi,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new B,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new B,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,a=null,o=this._targetRay,c=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){a=!0;for(let _ of e.hand.values()){let m=t.getJointPose(_,n),p=this._getHandJoint(l,_);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.quaternion,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}let h=l.joints["index-finger-tip"],d=l.joints["thumb-tip"],u=h.position.distanceTo(d.position),f=.02,g=.005;l.inputState.pinching&&u>f+g?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&u<=f-g&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.quaternion,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1,c.eventsEnabled&&c.dispatchEvent({type:"gripUpdated",data:e,target:this})));o!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(p0)))}return o!==null&&(o.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new qi;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},Yf={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ls={h:0,s:0,l:0},Io={h:0,s:0,l:0};function vh(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var $e=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=vn){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,pt.colorSpaceToWorking(this,t),this}setRGB(e,t,n,s=pt.workingColorSpace){return this.r=e,this.g=t,this.b=n,pt.colorSpaceToWorking(this,s),this}setHSL(e,t,n,s=pt.workingColorSpace){if(e=_u(e,1),t=rt(t,0,1),n=rt(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,a=2*n-r;this.r=vh(a,r,e+1/3),this.g=vh(a,r,e),this.b=vh(a,r,e-1/3)}return pt.colorSpaceToWorking(this,s),this}setStyle(e,t=vn){function n(r){r!==void 0&&parseFloat(r)<1&&Be("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,t);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:Be("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);Be("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=vn){let n=Yf[e.toLowerCase()];return n!==void 0?this.setHex(n,t):Be("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Yi(e.r),this.g=Yi(e.g),this.b=Yi(e.b),this}copyLinearToSRGB(e){return this.r=Sr(e.r),this.g=Sr(e.g),this.b=Sr(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=vn){return pt.workingToColorSpace(wn.copy(this),e),Math.round(rt(wn.r*255,0,255))*65536+Math.round(rt(wn.g*255,0,255))*256+Math.round(rt(wn.b*255,0,255))}getHexString(e=vn){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=pt.workingColorSpace){pt.workingToColorSpace(wn.copy(this),t);let n=wn.r,s=wn.g,r=wn.b,a=Math.max(n,s,r),o=Math.min(n,s,r),c,l,h=(o+a)/2;if(o===a)c=0,l=0;else{let d=a-o;switch(l=h<=.5?d/(a+o):d/(2-a-o),a){case n:c=(s-r)/d+(s<r?6:0);break;case s:c=(r-n)/d+2;break;case r:c=(n-s)/d+4;break}c/=6}return e.h=c,e.s=l,e.l=h,e}getRGB(e,t=pt.workingColorSpace){return pt.workingToColorSpace(wn.copy(this),t),e.r=wn.r,e.g=wn.g,e.b=wn.b,e}getStyle(e=vn){pt.workingToColorSpace(wn.copy(this),e);let t=wn.r,n=wn.g,s=wn.b;return e!==vn?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(ls),this.setHSL(ls.h+e,ls.s+t,ls.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(ls),e.getHSL(Io);let n=xa(ls.h,Io.h,t),s=xa(ls.s,Io.s,t),r=xa(ls.l,Io.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},wn=new $e;$e.NAMES=Yf;var Aa=class i{constructor(e,t=1,n=1e3){this.isFog=!0,this.name="",this.color=new $e(e),this.near=t,this.far=n}clone(){return new i(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},ds=class extends Xt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new ei,this.environmentIntensity=1,this.environmentRotation=new ei,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},mi=new B,Gi=new B,yh=new B,Hi=new B,or=new B,lr=new B,Od=new B,Mh=new B,Sh=new B,bh=new B,wh=new xt,Th=new xt,Ah=new xt,xi=class i{constructor(e=new B,t=new B,n=new B){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),mi.subVectors(e,t),s.cross(mi);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){mi.subVectors(s,t),Gi.subVectors(n,t),yh.subVectors(e,t);let a=mi.dot(mi),o=mi.dot(Gi),c=mi.dot(yh),l=Gi.dot(Gi),h=Gi.dot(yh),d=a*l-o*o;if(d===0)return r.set(0,0,0),null;let u=1/d,f=(l*c-o*h)*u,g=(a*h-o*c)*u;return r.set(1-f-g,g,f)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,Hi)===null?!1:Hi.x>=0&&Hi.y>=0&&Hi.x+Hi.y<=1}static getInterpolation(e,t,n,s,r,a,o,c){return this.getBarycoord(e,t,n,s,Hi)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,Hi.x),c.addScaledVector(a,Hi.y),c.addScaledVector(o,Hi.z),c)}static getInterpolatedAttribute(e,t,n,s,r,a){return wh.setScalar(0),Th.setScalar(0),Ah.setScalar(0),wh.fromBufferAttribute(e,t),Th.fromBufferAttribute(e,n),Ah.fromBufferAttribute(e,s),a.setScalar(0),a.addScaledVector(wh,r.x),a.addScaledVector(Th,r.y),a.addScaledVector(Ah,r.z),a}static isFrontFacing(e,t,n,s){return mi.subVectors(n,t),Gi.subVectors(e,t),mi.cross(Gi).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return mi.subVectors(this.c,this.b),Gi.subVectors(this.a,this.b),mi.cross(Gi).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,r=this.c,a,o;or.subVectors(s,n),lr.subVectors(r,n),Mh.subVectors(e,n);let c=or.dot(Mh),l=lr.dot(Mh);if(c<=0&&l<=0)return t.copy(n);Sh.subVectors(e,s);let h=or.dot(Sh),d=lr.dot(Sh);if(h>=0&&d<=h)return t.copy(s);let u=c*d-h*l;if(u<=0&&c>=0&&h<=0&&c-h>0)return a=c/(c-h),t.copy(n).addScaledVector(or,a);bh.subVectors(e,r);let f=or.dot(bh),g=lr.dot(bh);if(g>=0&&f<=g)return t.copy(r);let _=f*l-c*g;if(_<=0&&l>=0&&g<=0)return o=l/(l-g),t.copy(n).addScaledVector(lr,o);let m=h*g-f*d;if(m<=0&&d-h>=0&&f-g>=0)return Od.subVectors(r,s),o=(d-h)/(d-h+(f-g)),t.copy(s).addScaledVector(Od,o);let p=1/(m+_+u);return a=_*p,o=u*p,t.copy(n).addScaledVector(or,a).addScaledVector(lr,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Xn=class{constructor(e=new B(1/0,1/0,1/0),t=new B(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(gi.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(gi.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=gi.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,gi):gi.fromBufferAttribute(r,a),gi.applyMatrix4(e.matrixWorld),this.expandByPoint(gi);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Lo.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Lo.copy(n.boundingBox)),Lo.applyMatrix4(e.matrixWorld),this.union(Lo)}let s=e.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,gi),gi.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(aa),Do.subVectors(this.max,aa),cr.subVectors(e.a,aa),hr.subVectors(e.b,aa),ur.subVectors(e.c,aa),cs.subVectors(hr,cr),hs.subVectors(ur,hr),Os.subVectors(cr,ur);let t=[0,-cs.z,cs.y,0,-hs.z,hs.y,0,-Os.z,Os.y,cs.z,0,-cs.x,hs.z,0,-hs.x,Os.z,0,-Os.x,-cs.y,cs.x,0,-hs.y,hs.x,0,-Os.y,Os.x,0];return!Eh(t,cr,hr,ur,Do)||(t=[1,0,0,0,1,0,0,0,1],!Eh(t,cr,hr,ur,Do))?!1:(No.crossVectors(cs,hs),t=[No.x,No.y,No.z],Eh(t,cr,hr,ur,Do))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,gi).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(gi).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Wi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Wi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Wi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Wi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Wi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Wi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Wi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Wi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Wi),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},Wi=[new B,new B,new B,new B,new B,new B,new B,new B],gi=new B,Lo=new Xn,cr=new B,hr=new B,ur=new B,cs=new B,hs=new B,Os=new B,aa=new B,Do=new B,No=new B,Bs=new B;function Eh(i,e,t,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){Bs.fromArray(i,r);let o=s.x*Math.abs(Bs.x)+s.y*Math.abs(Bs.y)+s.z*Math.abs(Bs.z),c=e.dot(Bs),l=t.dot(Bs),h=n.dot(Bs);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>o)return!1}return!0}var nn=new B,Uo=new Re,m0=0,Jt=class extends Ei{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:m0++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=gu,this.updateRanges=[],this.gpuType=ri,this.version=0,this._normalizationScale=e!==void 0?Dc(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Uo.fromBufferAttribute(this,t),Uo.applyMatrix3(e),this.setXY(t,Uo.x,Uo.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)nn.fromBufferAttribute(this,t),nn.applyMatrix3(e),this.setXYZ(t,nn.x,nn.y,nn.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)nn.fromBufferAttribute(this,t),nn.applyMatrix4(e),this.setXYZ(t,nn.x,nn.y,nn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)nn.fromBufferAttribute(this,t),nn.applyNormalMatrix(e),this.setXYZ(t,nn.x,nn.y,nn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)nn.fromBufferAttribute(this,t),nn.transformDirection(e),this.setXYZ(t,nn.x,nn.y,nn.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):yu(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):Mu(e,this.array)}};var Ea=class extends Jt{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var Ca=class extends Jt{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var Ke=class extends Jt{constructor(e,t,n){super(new Float32Array(e),t,n)}},g0=new Xn,oa=new B,Ch=new B,qn=class{constructor(e=new B,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):g0.setFromPoints(e).getCenter(n);let s=0;for(let r=0,a=e.length;r<a;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;oa.subVectors(e,this.center);let t=oa.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(oa,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Ch.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(oa.copy(e.center).add(Ch)),this.expandByPoint(oa.copy(e.center).sub(Ch))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},x0=0,Kn=new lt,Rh=new Xt,dr=new B,Hn=new Xn,la=new Xn,un=new B,Tt=class i extends Ei{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:x0++}),this.uuid=Ss(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Gm(e)?Ca:Ea)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Xe().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return Kn.makeRotationFromQuaternion(e),this.applyMatrix4(Kn),this}rotateX(e){return Kn.makeRotationX(e),this.applyMatrix4(Kn),this}rotateY(e){return Kn.makeRotationY(e),this.applyMatrix4(Kn),this}rotateZ(e){return Kn.makeRotationZ(e),this.applyMatrix4(Kn),this}translate(e,t,n){return Kn.makeTranslation(e,t,n),this.applyMatrix4(Kn),this}scale(e,t,n){return Kn.makeScale(e,t,n),this.applyMatrix4(Kn),this}lookAt(e){return Rh.lookAt(e),Rh.updateMatrix(),this.applyMatrix4(Rh.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(dr).negate(),this.translate(dr.x,dr.y,dr.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let s=0,r=e.length;s<r;s++){let a=e[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Ke(n,3))}else{let n=Math.min(e.length,t.count);for(let s=0;s<n;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&Be("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Xn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){We("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new B(-1/0,-1/0,-1/0),new B(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let r=t[n];Hn.setFromBufferAttribute(r),this.morphTargetsRelative?(un.addVectors(this.boundingBox.min,Hn.min),this.boundingBox.expandByPoint(un),un.addVectors(this.boundingBox.max,Hn.max),this.boundingBox.expandByPoint(un)):(this.boundingBox.expandByPoint(Hn.min),this.boundingBox.expandByPoint(Hn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&We('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new qn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){We("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new B,1/0);return}if(e){let n=this.boundingSphere.center;if(Hn.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){let o=t[r];la.setFromBufferAttribute(o),this.morphTargetsRelative?(un.addVectors(Hn.min,la.min),Hn.expandByPoint(un),un.addVectors(Hn.max,la.max),Hn.expandByPoint(un)):(Hn.expandByPoint(la.min),Hn.expandByPoint(la.max))}Hn.getCenter(n);let s=0;for(let r=0,a=e.count;r<a;r++)un.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(un));if(t)for(let r=0,a=t.length;r<a;r++){let o=t[r],c=this.morphTargetsRelative;for(let l=0,h=o.count;l<h;l++)un.fromBufferAttribute(o,l),c&&(dr.fromBufferAttribute(e,l),un.add(dr)),s=Math.max(s,n.distanceToSquared(un))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&We('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){We("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,s=t.normal,r=t.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new Jt(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));let o=[],c=[],l=new Uint8Array(n.count);for(let E=0;E<n.count;E++)o[E]=new B,c[E]=new B;let h=new B,d=new B,u=new B,f=new Re,g=new Re,_=new Re,m=new B,p=new B;function v(E,T,A){l[E]=l[T]=l[A]=1,h.fromBufferAttribute(n,E),d.fromBufferAttribute(n,T),u.fromBufferAttribute(n,A),f.fromBufferAttribute(r,E),g.fromBufferAttribute(r,T),_.fromBufferAttribute(r,A),d.sub(h),u.sub(h),g.sub(f),_.sub(f);let I=1/(g.x*_.y-_.x*g.y);isFinite(I)&&(m.copy(d).multiplyScalar(_.y).addScaledVector(u,-g.y).multiplyScalar(I),p.copy(u).multiplyScalar(g.x).addScaledVector(d,-_.x).multiplyScalar(I),o[E].add(m),o[T].add(m),o[A].add(m),c[E].add(p),c[T].add(p),c[A].add(p))}let S=this.groups;S.length===0&&(S=[{start:0,count:e.count}]);for(let E=0,T=S.length;E<T;++E){let A=S[E],I=A.start,N=A.count;for(let P=I,O=I+N;P<O;P+=3)v(e.getX(P+0),e.getX(P+1),e.getX(P+2))}let M=new B,w=new B,b=new B,x=new B;function y(E){b.fromBufferAttribute(s,E),x.copy(b);let T=o[E];M.copy(T),M.sub(b.multiplyScalar(b.dot(T))).normalize(),w.crossVectors(x,T);let I=w.dot(c[E])<0?-1:1;a.setXYZW(E,M.x,M.y,M.z,I)}for(let E=0,T=n.count;E<T;++E)l[E]&&y(E);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new Jt(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let u=0,f=n.count;u<f;u++)n.setXYZ(u,0,0,0);let s=new B,r=new B,a=new B,o=new B,c=new B,l=new B,h=new B,d=new B;if(e)for(let u=0,f=e.count;u<f;u+=3){let g=e.getX(u+0),_=e.getX(u+1),m=e.getX(u+2);s.fromBufferAttribute(t,g),r.fromBufferAttribute(t,_),a.fromBufferAttribute(t,m),h.subVectors(a,r),d.subVectors(s,r),h.cross(d),o.fromBufferAttribute(n,g),c.fromBufferAttribute(n,_),l.fromBufferAttribute(n,m),o.add(h),c.add(h),l.add(h),n.setXYZ(g,o.x,o.y,o.z),n.setXYZ(_,c.x,c.y,c.z),n.setXYZ(m,l.x,l.y,l.z)}else for(let u=0,f=t.count;u<f;u+=3)s.fromBufferAttribute(t,u+0),r.fromBufferAttribute(t,u+1),a.fromBufferAttribute(t,u+2),h.subVectors(a,r),d.subVectors(s,r),h.cross(d),n.setXYZ(u+0,h.x,h.y,h.z),n.setXYZ(u+1,h.x,h.y,h.z),n.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)un.fromBufferAttribute(e,t),un.normalize(),e.setXYZ(t,un.x,un.y,un.z)}toNonIndexed(){function e(o,c){let l=o.array,h=o.itemSize,d=o.normalized,u=new l.constructor(c.length*h),f=0,g=0;for(let _=0,m=c.length;_<m;_++){o.isInterleavedBufferAttribute?f=c[_]*o.data.stride+o.offset:f=c[_]*h;for(let p=0;p<h;p++)u[g++]=l[f++]}return new Jt(u,h,d)}if(this.index===null)return Be("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let o in s){let c=s[o],l=e(c,n);t.setAttribute(o,l)}let r=this.morphAttributes;for(let o in r){let c=[],l=r[o];for(let h=0,d=l.length;h<d;h++){let u=l[h],f=e(u,n);c.push(f)}t.morphAttributes[o]=c}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,c=a.length;o<c;o++){let l=a[o];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(e[l]=c[l]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let c in n){let l=n[c];e.data.attributes[c]=l.toJSON(e.data)}let s={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],h=[];for(let d=0,u=l.length;d<u;d++){let f=l[d];h.push(f.toJSON(e.data))}h.length>0&&(s[c]=h,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let s=e.attributes;for(let l in s){let h=s[l];this.setAttribute(l,h.clone(t))}let r=e.morphAttributes;for(let l in r){let h=[],d=r[l];for(let u=0,f=d.length;u<f;u++)h.push(d[u].clone(t));this.morphAttributes[l]=h}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let l=0,h=a.length;l<h;l++){let d=a[l];this.addGroup(d.start,d.count,d.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},xl=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=gu,this.updateRanges=[],this.version=0,this.uuid=Ss()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let s=0,r=this.stride;s<r;s++)this.array[e+s]=t.array[n+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=Bd(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=this.array.slice(0).buffer);let n=new this.array.constructor(e.arrayBuffers[t]),s=new this.constructor(n,this.stride);return s.setUsage(this.usage),s}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=Bd(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:t,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};function Bd(i){return i.buffer._uuid===void 0&&(i.buffer._uuid=Ss()),i.byteOffset===0&&i.byteLength===i.buffer.byteLength?i.buffer._uuid:i.buffer._uuid+":"+i.byteOffset+":"+i.byteLength}var Pn=new B,Ra=class i{constructor(e,t,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=s,this._normalizationScale=e!==void 0?Dc(e.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)Pn.fromBufferAttribute(this,t),Pn.applyMatrix4(e),this.setXYZ(t,Pn.x,Pn.y,Pn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Pn.fromBufferAttribute(this,t),Pn.applyNormalMatrix(e),this.setXYZ(t,Pn.x,Pn.y,Pn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Pn.fromBufferAttribute(this,t),Pn.transformDirection(e),this.setXYZ(t,Pn.x,Pn.y,Pn.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=this._denormalize(t)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=this._denormalize(t)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=this._denormalize(t)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=this._denormalize(t)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this.data.array[e+3]=r,this}clone(e){if(e===void 0){ba("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return new Jt(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new i(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){ba("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):yu(e,this.data.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):Mu(e,this.data.array)}},Ph=new B,_0=new B,v0=new Xe,Wn=class{constructor(e=new B(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=Ph.subVectors(n,t).cross(_0.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let s=e.delta(Ph),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(s,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||v0.getNormalMatrix(e),s=this.coplanarPoint(Ph).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},y0=0,ti=class extends Ei{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:y0++}),this.uuid=Ss(),this.name="",this.type="Material",this.blending=ys,this.side=vs,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Kh,this.blendDst=jh,this.blendEquation=Xs,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new $e(0,0,0),this.blendAlpha=0,this.depthFunc=br,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Of,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=sl,this.stencilZFail=sl,this.stencilZPass=sl,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){Be(`Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){Be(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let c=r[o];delete c.metadata,a.push(c)}return a}if(t){let r=s(e.textures),a=s(e.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new $e().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(n=>new Wn().fromJSON(n))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let n=e.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new Re().fromArray(n)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Re().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},Ci=class extends ti{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new $e(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},fr,ca=new B,pr=new B,mr=new B,gr=new Re,ha=new Re,$f=new lt,Fo=new B,ua=new B,Oo=new B,zd=new Re,Ih=new Re,kd=new Re,Ji=class extends Xt{constructor(e=new Ci){if(super(),this.isSprite=!0,this.type="Sprite",fr===void 0){fr=new Tt;let t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new xl(t,5);fr.setIndex([0,1,2,0,2,3]),fr.setAttribute("position",new Ra(n,3,0,!1)),fr.setAttribute("uv",new Ra(n,2,3,!1))}this.geometry=fr,this.material=e,this.center=new Re(.5,.5),this.count=1}intersectsFrustum(e){return e.intersectsSprite(this)}raycast(e,t){e.camera===null&&We('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),pr.setFromMatrixScale(this.matrixWorld),$f.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),mr.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&pr.multiplyScalar(-mr.z);let n=this.material.rotation,s,r;n!==0&&(r=Math.cos(n),s=Math.sin(n));let a=this.center;Bo(Fo.set(-.5,-.5,0),mr,a,pr,s,r),Bo(ua.set(.5,-.5,0),mr,a,pr,s,r),Bo(Oo.set(.5,.5,0),mr,a,pr,s,r),zd.set(0,0),Ih.set(1,0),kd.set(1,1);let o=e.ray.intersectTriangle(Fo,ua,Oo,!1,ca);if(o===null&&(Bo(ua.set(-.5,.5,0),mr,a,pr,s,r),Ih.set(0,1),o=e.ray.intersectTriangle(Fo,Oo,ua,!1,ca),o===null))return;let c=e.ray.origin.distanceTo(ca);c<e.near||c>e.far||t.push({distance:c,point:ca.clone(),uv:xi.getInterpolation(ca,Fo,ua,Oo,zd,Ih,kd,new Re),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}toJSON(e){let t=super.toJSON(e);return t.object.center=this.center.toArray(),t}};function Bo(i,e,t,n,s,r){gr.subVectors(i,t).addScalar(.5).multiply(n),s!==void 0?(ha.x=r*gr.x-s*gr.y,ha.y=s*gr.x+r*gr.y):ha.copy(gr),i.copy(e),i.x+=ha.x,i.y+=ha.y,i.applyMatrix4($f)}var Xi=new B,Lh=new B,zo=new B,ko=new B,fs=class{constructor(e=new B,t=new B(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Xi)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Xi.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Xi.copy(this.origin).addScaledVector(this.direction,t),Xi.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){Lh.copy(e).add(t).multiplyScalar(.5),zo.copy(t).sub(e).normalize(),ko.copy(this.origin).sub(Lh);let r=e.distanceTo(t)*.5,a=-this.direction.dot(zo),o=ko.dot(this.direction),c=-ko.dot(zo),l=ko.lengthSq(),h=Math.abs(1-a*a),d,u,f,g;if(h>0)if(d=a*c-o,u=a*o-c,g=r*h,d>=0)if(u>=-g)if(u<=g){let _=1/h;d*=_,u*=_,f=d*(d+a*u+2*o)+u*(a*d+u+2*c)+l}else u=r,d=Math.max(0,-(a*u+o)),f=-d*d+u*(u+2*c)+l;else u=-r,d=Math.max(0,-(a*u+o)),f=-d*d+u*(u+2*c)+l;else u<=-g?(d=Math.max(0,-(-a*r+o)),u=d>0?-r:Math.min(Math.max(-r,-c),r),f=-d*d+u*(u+2*c)+l):u<=g?(d=0,u=Math.min(Math.max(-r,-c),r),f=u*(u+2*c)+l):(d=Math.max(0,-(a*r+o)),u=d>0?r:Math.min(Math.max(-r,-c),r),f=-d*d+u*(u+2*c)+l);else u=a>0?-r:r,d=Math.max(0,-(a*u+o)),f=-d*d+u*(u+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,d),s&&s.copy(Lh).addScaledVector(zo,u),f}intersectSphere(e,t){if(e.radius<0)return null;Xi.subVectors(e.center,this.origin);let n=Xi.dot(this.direction),s=Xi.dot(Xi)-n*n,r=e.radius*e.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,c=n+a;return c<0?null:o<0?this.at(c,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,a,o,c,l=1/this.direction.x,h=1/this.direction.y,d=1/this.direction.z,u=this.origin;return l>=0?(n=(e.min.x-u.x)*l,s=(e.max.x-u.x)*l):(n=(e.max.x-u.x)*l,s=(e.min.x-u.x)*l),h>=0?(r=(e.min.y-u.y)*h,a=(e.max.y-u.y)*h):(r=(e.max.y-u.y)*h,a=(e.min.y-u.y)*h),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),d>=0?(o=(e.min.z-u.z)*d,c=(e.max.z-u.z)*d):(o=(e.max.z-u.z)*d,c=(e.min.z-u.z)*d),n>c||o>s)||((o>n||n!==n)&&(n=o),(c<s||s!==s)&&(s=c),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,Xi)!==null}intersectTriangle(e,t,n,s,r){let a=this.origin,o=this.direction,c=o.x,l=o.y,h=o.z,d=e.x-a.x,u=e.y-a.y,f=e.z-a.z,g=t.x-a.x,_=t.y-a.y,m=t.z-a.z,p=n.x-a.x,v=n.y-a.y,S=n.z-a.z,M=Math.abs(c),w=Math.abs(l),b=Math.abs(h),x,y,E,T,A,I,N,P,O,G,U,ne;if(M>=w&&M>=b?(E=c,I=d,O=g,ne=p,c>=0?(x=l,y=h,T=u,A=f,N=_,P=m,G=v,U=S):(x=h,y=l,T=f,A=u,N=m,P=_,G=S,U=v)):w>=b?(E=l,I=u,O=_,ne=v,l>=0?(x=h,y=c,T=f,A=d,N=m,P=g,G=S,U=p):(x=c,y=h,T=d,A=f,N=g,P=m,G=p,U=S)):(E=h,I=f,O=m,ne=S,h>=0?(x=c,y=l,T=d,A=u,N=g,P=_,G=p,U=v):(x=l,y=c,T=u,A=d,N=_,P=g,G=v,U=p)),E===0)return null;let q=x/E,W=y/E,L=1/E,k=T-q*I,ie=A-W*I,V=N-q*O,ee=P-W*O,Y=G-q*ne,Z=U-W*ne,X=Y*ee-Z*V,Q=k*Z-ie*Y,de=V*ie-ee*k;if(s){if(X<0||Q<0||de<0)return null}else if((X<0||Q<0||de<0)&&(X>0||Q>0||de>0))return null;let he=X+Q+de;if(he===0)return null;let ue=L*(X*I+Q*O+de*ne);return(he>0?ue<0:ue>0)?null:this.at(ue/he,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},_l=class extends ti{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new $e(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ei,this.combine=ql,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},Vd=new lt,zs=new fs,Vo=new qn,Gd=new B,Go=new B,Ho=new B,Wo=new B,Dh=new B,Xo=new B,Hd=new B,qo=new B,At=class extends Xt{constructor(e=new Tt,t=new _l){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;t.fromBufferAttribute(s,e);let o=this.morphTargetInfluences;if(r&&o){Xo.set(0,0,0);for(let c=0,l=r.length;c<l;c++){let h=o[c],d=r[c];h!==0&&(Dh.fromBufferAttribute(d,e),a?Xo.addScaledVector(Dh,h):Xo.addScaledVector(Dh.sub(t),h))}t.add(Xo)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Vo.copy(n.boundingSphere),Vo.applyMatrix4(r),zs.copy(e.ray).recast(e.near),!(Vo.containsPoint(zs.origin)===!1&&(zs.intersectSphere(Vo,Gd)===null||zs.origin.distanceToSquared(Gd)>(e.far-e.near)**2))&&(Vd.copy(r).invert(),zs.copy(e.ray).applyMatrix4(Vd),!(n.boundingBox!==null&&zs.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,zs)))}_computeIntersections(e,t,n){let s,r=this.geometry,a=this.material,o=r.index,c=r.attributes.position,l=r.attributes.uv,h=r.attributes.uv1,d=r.attributes.normal,u=r.groups,f=r.drawRange;if(o!==null)if(Array.isArray(a))for(let g=0,_=u.length;g<_;g++){let m=u[g],p=a[m.materialIndex],v=Math.max(m.start,f.start),S=Math.min(o.count,Math.min(m.start+m.count,f.start+f.count));for(let M=v,w=S;M<w;M+=3){let b=o.getX(M),x=o.getX(M+1),y=o.getX(M+2);s=Yo(this,p,e,n,l,h,d,b,x,y),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let g=Math.max(0,f.start),_=Math.min(o.count,f.start+f.count);for(let m=g,p=_;m<p;m+=3){let v=o.getX(m),S=o.getX(m+1),M=o.getX(m+2);s=Yo(this,a,e,n,l,h,d,v,S,M),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}else if(c!==void 0)if(Array.isArray(a))for(let g=0,_=u.length;g<_;g++){let m=u[g],p=a[m.materialIndex],v=Math.max(m.start,f.start),S=Math.min(c.count,Math.min(m.start+m.count,f.start+f.count));for(let M=v,w=S;M<w;M+=3){let b=M,x=M+1,y=M+2;s=Yo(this,p,e,n,l,h,d,b,x,y),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let g=Math.max(0,f.start),_=Math.min(c.count,f.start+f.count);for(let m=g,p=_;m<p;m+=3){let v=m,S=m+1,M=m+2;s=Yo(this,a,e,n,l,h,d,v,S,M),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}}};function M0(i,e,t,n,s,r,a,o){let c;if(e.side===Ln?c=n.intersectTriangle(a,r,s,!0,o):c=n.intersectTriangle(s,r,a,e.side===vs,o),c===null)return null;qo.copy(o),qo.applyMatrix4(i.matrixWorld);let l=t.ray.origin.distanceTo(qo);return l<t.near||l>t.far?null:{distance:l,point:qo.clone(),object:i}}function Yo(i,e,t,n,s,r,a,o,c,l){i.getVertexPosition(o,Go),i.getVertexPosition(c,Ho),i.getVertexPosition(l,Wo);let h=M0(i,e,t,n,Go,Ho,Wo,Hd);if(h){let d=new B;xi.getBarycoord(Hd,Go,Ho,Wo,d),s&&(h.uv=xi.getInterpolatedAttribute(s,o,c,l,d,new Re)),r&&(h.uv1=xi.getInterpolatedAttribute(r,o,c,l,d,new Re)),a&&(h.normal=xi.getInterpolatedAttribute(a,o,c,l,d,new B),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let u={a:o,b:c,c:l,normal:new B,materialIndex:0};xi.getNormal(Go,Ho,Wo,u.normal),h.face=u,h.barycoord=d}return h}var Ki=class extends Tn{constructor(e=null,t=1,n=1,s,r,a,o,c,l=fn,h=fn,d,u){super(null,a,o,c,l,h,s,r,d,u),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var ni=class extends Jt{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},xr=new lt,Wd=new lt,$o=[],Xd=new Xn,S0=new lt,da=new At,fa=new qn,Pa=class extends At{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new ni(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,S0)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Xn),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,xr),Xd.copy(e.boundingBox).applyMatrix4(xr),this.boundingBox.union(Xd)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new qn),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,xr),fa.copy(e.boundingSphere).applyMatrix4(xr),this.boundingSphere.union(fa)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,a=e*r+1;for(let o=0;o<n.length;o++)n[o]=s[a+o]}raycast(e,t){let n=this.matrixWorld,s=this.count;if(da.geometry=this.geometry,da.material=this.material,da.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),fa.copy(this.boundingSphere),fa.applyMatrix4(n),e.ray.intersectsSphere(fa)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,xr),Wd.multiplyMatrices(n,xr),da.matrixWorld=Wd,da.raycast(e,$o);for(let a=0,o=$o.length;a<o;a++){let c=$o[a];c.instanceId=r,c.object=this,t.push(c)}$o.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new ni(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new Ki(new Float32Array(s*this.count),s,this.count,jl,ri));let r=this.morphTexture.source.data.data,a=0;for(let l=0;l<n.length;l++)a+=n[l];let o=this.geometry.morphTargetsRelative?1:1-a,c=s*e;return r[c]=o,r.set(n,c+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},ks=new qn,b0=new Re(.5,.5),Zo=new B,ps=class{constructor(e=new Wn,t=new Wn,n=new Wn,s=new Wn,r=new Wn,a=new Wn){this.planes=[e,t,n,s,r,a]}set(e,t,n,s,r,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=jn,n=!1){let s=this.planes,r=e.elements,a=r[0],o=r[1],c=r[2],l=r[3],h=r[4],d=r[5],u=r[6],f=r[7],g=r[8],_=r[9],m=r[10],p=r[11],v=r[12],S=r[13],M=r[14],w=r[15];if(s[0].setComponents(l-a,f-h,p-g,w-v).normalize(),s[1].setComponents(l+a,f+h,p+g,w+v).normalize(),s[2].setComponents(l+o,f+d,p+_,w+S).normalize(),s[3].setComponents(l-o,f-d,p-_,w-S).normalize(),n)s[4].setComponents(c,u,m,M).normalize(),s[5].setComponents(l-c,f-u,p-m,w-M).normalize();else if(s[4].setComponents(l-c,f-u,p-m,w-M).normalize(),t===jn)s[5].setComponents(l+c,f+u,p+m,w+M).normalize();else if(t===Tr)s[5].setComponents(c,u,m,M).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),ks.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),ks.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(ks)}intersectsSprite(e){ks.center.set(0,0,0);let t=b0.distanceTo(e.center);return ks.radius=.7071067811865476+t,ks.applyMatrix4(e.matrixWorld),this.intersectsSphere(ks)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if(Zo.x=s.normal.x>0?e.max.x:e.min.x,Zo.y=s.normal.y>0?e.max.y:e.min.y,Zo.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(Zo)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},qd=new lt,vl=class i{constructor(){this.coordinateSystem=jn,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let s=0;s<t.length;s++){let r=t[s];qd.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new ps),n[s].setFromProjectionMatrix(qd,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let s=0;s<e._count;s++)t[s]===void 0&&(t[s]=new ps),t[s].copy(n[s]);return this._count=e._count,this}clone(){return new i().copy(this)}};var Pr=class extends ti{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new $e(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},yl=new B,Ml=new B,Yd=new lt,pa=new fs,Jo=new qn,Nh=new B,$d=new B,Sl=class extends Xt{constructor(e=new Tt,t=new Pr){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let s=1,r=t.count;s<r;s++)yl.fromBufferAttribute(t,s-1),Ml.fromBufferAttribute(t,s),n[s]=n[s-1],n[s]+=yl.distanceTo(Ml);e.setAttribute("lineDistance",new Ke(n,1))}else Be("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Jo.copy(n.boundingSphere),Jo.applyMatrix4(s),Jo.radius+=r,e.ray.intersectsSphere(Jo)===!1)return;Yd.copy(s).invert(),pa.copy(e.ray).applyMatrix4(Yd);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=o*o,l=this.isLineSegments?2:1,h=n.index,u=n.attributes.position;if(h!==null){let f=Math.max(0,a.start),g=Math.min(h.count,a.start+a.count);for(let _=f,m=g-1;_<m;_+=l){let p=h.getX(_),v=h.getX(_+1),S=Ko(this,e,pa,c,p,v,_);S&&t.push(S)}if(this.isLineLoop){let _=h.getX(g-1),m=h.getX(f),p=Ko(this,e,pa,c,_,m,g-1);p&&t.push(p)}}else{let f=Math.max(0,a.start),g=Math.min(u.count,a.start+a.count);for(let _=f,m=g-1;_<m;_+=l){let p=Ko(this,e,pa,c,_,_+1,_);p&&t.push(p)}if(this.isLineLoop){let _=Ko(this,e,pa,c,g-1,f,g-1);_&&t.push(_)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function Ko(i,e,t,n,s,r,a){let o=i.geometry.attributes.position;if(yl.fromBufferAttribute(o,s),Ml.fromBufferAttribute(o,r),t.distanceSqToSegment(yl,Ml,Nh,$d)>n)return;Nh.applyMatrix4(i.matrixWorld);let l=e.ray.origin.distanceTo(Nh);if(!(l<e.near||l>e.far))return{distance:l,point:$d.clone().applyMatrix4(i.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:i}}var Zd=new B,Jd=new B,Ia=class extends Sl{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let s=0,r=t.count;s<r;s+=2)Zd.fromBufferAttribute(t,s),Jd.fromBufferAttribute(t,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+Zd.distanceTo(Jd);e.setAttribute("lineDistance",new Ke(n,1))}else Be("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var Ri=class extends ti{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new $e(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Kd=new lt,Hh=new fs,jo=new qn,Qo=new B,ji=class extends Xt{constructor(e=new Tt,t=new Ri){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),jo.copy(n.boundingSphere),jo.applyMatrix4(s),jo.radius+=r,e.ray.intersectsSphere(jo)===!1)return;Kd.copy(s).invert(),Hh.copy(e.ray).applyMatrix4(Kd);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=o*o,l=n.index,d=n.attributes.position;if(l!==null){let u=Math.max(0,a.start),f=Math.min(l.count,a.start+a.count);for(let g=u,_=f;g<_;g++){let m=l.getX(g);Qo.fromBufferAttribute(d,m),jd(Qo,m,c,s,e,t,this)}}else{let u=Math.max(0,a.start),f=Math.min(d.count,a.start+a.count);for(let g=u,_=f;g<_;g++)Qo.fromBufferAttribute(d,g),jd(Qo,g,c,s,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function jd(i,e,t,n,s,r,a){let o=Hh.distanceSqToPoint(i);if(o<t){let c=new B;Hh.closestPointToPoint(i,c),c.applyMatrix4(n);let l=s.ray.origin.distanceTo(c);if(l<s.near||l>s.far)return;r.push({distance:l,distanceToRay:Math.sqrt(o),point:c,index:e,face:null,faceIndex:null,barycoord:null,object:a})}}var La=class extends Tn{constructor(e=[],t=qs,n,s,r,a,o,c,l,h){super(e,t,n,s,r,a,o,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Da=class extends Tn{constructor(e,t,n,s,r,a,o,c,l){super(e,t,n,s,r,a,o,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}};var _i=class extends Tn{constructor(e,t,n=$n,s,r,a,o=fn,c=fn,l,h=Zi,d=1){if(h!==Zi&&h!==es)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let u={width:e,height:t,depth:d};super(u,s,r,a,o,c,h,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Cr(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},Na=class extends _i{constructor(e,t=$n,n=qs,s,r,a=fn,o=fn,c,l=Zi){let h={width:e,height:e,depth:1},d=[h,h,h,h,h,h];super(e,e,t,n,s,r,a,o,c,l),this.image=d,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},Ua=class extends Tn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},vi=class i extends Tt{constructor(e=1,t=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let c=[],l=[],h=[],d=[],u=0,f=0;g("z","y","x",-1,-1,n,t,e,a,r,0),g("z","y","x",1,-1,n,t,-e,a,r,1),g("x","z","y",1,1,e,n,t,s,a,2),g("x","z","y",1,-1,e,n,-t,s,a,3),g("x","y","z",1,-1,e,t,n,s,r,4),g("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(c),this.setAttribute("position",new Ke(l,3)),this.setAttribute("normal",new Ke(h,3)),this.setAttribute("uv",new Ke(d,2));function g(_,m,p,v,S,M,w,b,x,y,E){let T=M/x,A=w/y,I=M/2,N=w/2,P=b/2,O=x+1,G=y+1,U=0,ne=0,q=new B;for(let W=0;W<G;W++){let L=W*A-N;for(let k=0;k<O;k++){let ie=k*T-I;q[_]=ie*v,q[m]=L*S,q[p]=P,l.push(q.x,q.y,q.z),q[_]=0,q[m]=0,q[p]=b>0?1:-1,h.push(q.x,q.y,q.z),d.push(k/x),d.push(1-W/y),U+=1}}for(let W=0;W<y;W++)for(let L=0;L<x;L++){let k=u+L+O*W,ie=u+L+O*(W+1),V=u+(L+1)+O*(W+1),ee=u+(L+1)+O*W;c.push(k,ie,ee),c.push(ie,V,ee),ne+=6}o.addGroup(f,ne,E),f+=ne,u+=U}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};var Ir=class i extends Tt{constructor(e=1,t=1,n=1,s=32,r=1,a=!1,o=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:c};let l=this;s=Math.floor(s),r=Math.floor(r);let h=[],d=[],u=[],f=[],g=0,_=[],m=n/2,p=0;v(),a===!1&&(e>0&&S(!0),t>0&&S(!1)),this.setIndex(h),this.setAttribute("position",new Ke(d,3)),this.setAttribute("normal",new Ke(u,3)),this.setAttribute("uv",new Ke(f,2));function v(){let M=new B,w=new B,b=0,x=(t-e)/n;for(let y=0;y<=r;y++){let E=[],T=y/r,A=T*(t-e)+e;for(let I=0;I<=s;I++){let N=I/s,P=N*c+o,O=Math.sin(P),G=Math.cos(P);w.x=A*O,w.y=-T*n+m,w.z=A*G,d.push(w.x,w.y,w.z),M.set(O,x,G).normalize(),u.push(M.x,M.y,M.z),f.push(N,1-T),E.push(g++)}_.push(E)}for(let y=0;y<s;y++)for(let E=0;E<r;E++){let T=_[E][y],A=_[E+1][y],I=_[E+1][y+1],N=_[E][y+1];(e>0||E!==0)&&(h.push(T,A,N),b+=3),(t>0||E!==r-1)&&(h.push(A,I,N),b+=3)}l.addGroup(p,b,0),p+=b}function S(M){let w=g,b=new Re,x=new B,y=0,E=M===!0?e:t,T=M===!0?1:-1;for(let I=1;I<=s;I++)d.push(0,m*T,0),u.push(0,T,0),f.push(.5,.5),g++;let A=g;for(let I=0;I<=s;I++){let P=I/s*c+o,O=Math.cos(P),G=Math.sin(P);x.x=E*G,x.y=m*T,x.z=E*O,d.push(x.x,x.y,x.z),u.push(0,T,0),b.x=O*.5+.5,b.y=G*.5*T+.5,f.push(b.x,b.y),g++}for(let I=0;I<s;I++){let N=w+I,P=A+I;M===!0?h.push(P,P+1,N):h.push(P+1,P,N),y+=3}l.addGroup(p,y,M===!0?1:2),p+=y}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var bl=class i extends Tt{constructor(e=[],t=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:s};let r=[],a=[];o(s),l(n),h(),this.setAttribute("position",new Ke(r,3)),this.setAttribute("normal",new Ke(r.slice(),3)),this.setAttribute("uv",new Ke(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function o(v){let S=new B,M=new B,w=new B;for(let b=0;b<t.length;b+=3)f(t[b+0],S),f(t[b+1],M),f(t[b+2],w),c(S,M,w,v)}function c(v,S,M,w){let b=w+1,x=[];for(let y=0;y<=b;y++){x[y]=[];let E=v.clone().lerp(M,y/b),T=S.clone().lerp(M,y/b),A=b-y;for(let I=0;I<=A;I++)I===0&&y===b?x[y][I]=E:x[y][I]=E.clone().lerp(T,I/A)}for(let y=0;y<b;y++)for(let E=0;E<2*(b-y)-1;E++){let T=Math.floor(E/2);E%2===0?(u(x[y][T+1]),u(x[y+1][T]),u(x[y][T])):(u(x[y][T+1]),u(x[y+1][T+1]),u(x[y+1][T]))}}function l(v){let S=new B;for(let M=0;M<r.length;M+=3)S.x=r[M+0],S.y=r[M+1],S.z=r[M+2],S.normalize().multiplyScalar(v),r[M+0]=S.x,r[M+1]=S.y,r[M+2]=S.z}function h(){let v=new B;for(let S=0;S<r.length;S+=3){v.x=r[S+0],v.y=r[S+1],v.z=r[S+2];let M=m(v)/2/Math.PI+.5,w=p(v)/Math.PI+.5;a.push(M,1-w)}g(),d()}function d(){for(let v=0;v<a.length;v+=6){let S=a[v+0],M=a[v+2],w=a[v+4],b=Math.max(S,M,w),x=Math.min(S,M,w);b>.9&&x<.1&&(S<.2&&(a[v+0]+=1),M<.2&&(a[v+2]+=1),w<.2&&(a[v+4]+=1))}}function u(v){r.push(v.x,v.y,v.z)}function f(v,S){let M=v*3;S.x=e[M+0],S.y=e[M+1],S.z=e[M+2]}function g(){let v=new B,S=new B,M=new B,w=new B,b=new Re,x=new Re,y=new Re;for(let E=0,T=0;E<r.length;E+=9,T+=6){v.set(r[E+0],r[E+1],r[E+2]),S.set(r[E+3],r[E+4],r[E+5]),M.set(r[E+6],r[E+7],r[E+8]),b.set(a[T+0],a[T+1]),x.set(a[T+2],a[T+3]),y.set(a[T+4],a[T+5]),w.copy(v).add(S).add(M).divideScalar(3);let A=m(w);_(b,T+0,v,A),_(x,T+2,S,A),_(y,T+4,M,A)}}function _(v,S,M,w){w<0&&v.x===1&&(a[S]=v.x-1),M.x===0&&M.z===0&&(a[S]=w/2/Math.PI+.5)}function m(v){return Math.atan2(v.z,-v.x)}function p(v){return Math.atan2(-v.y,Math.sqrt(v.x*v.x+v.z*v.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.vertices,e.indices,e.radius,e.detail)}};var ii=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Be("Curve: .getPoint() not implemented.")}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,s=this.getPoint(0),r=0;t.push(0);for(let a=1;a<=e;a++)n=this.getPoint(a/e),r+=n.distanceTo(s),t.push(r),s=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),s=0,r=n.length,a;t?a=t:a=e*n[r-1];let o=0,c=r-1,l;for(;o<=c;)if(s=Math.floor(o+(c-o)/2),l=n[s]-a,l<0)o=s+1;else if(l>0)c=s-1;else{c=s;break}if(s=c,n[s]===a)return s/(r-1);let h=n[s],u=n[s+1]-h,f=(a-h)/u;return(s+f)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),o=this.getPoint(r),c=t||(a.isVector2?new Re:new B);return c.copy(o).sub(a).normalize(),c}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new B,s=[],r=[],a=[],o=new B,c=new lt;for(let f=0;f<=e;f++){let g=f/e;s[f]=this.getTangentAt(g,new B)}r[0]=new B,a[0]=new B;let l=Number.MAX_VALUE,h=Math.abs(s[0].x),d=Math.abs(s[0].y),u=Math.abs(s[0].z);h<=l&&(l=h,n.set(1,0,0)),d<=l&&(l=d,n.set(0,1,0)),u<=l&&n.set(0,0,1),o.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let f=1;f<=e;f++){if(r[f]=r[f-1].clone(),a[f]=a[f-1].clone(),o.crossVectors(s[f-1],s[f]),o.length()>Number.EPSILON){o.normalize();let g=Math.acos(rt(s[f-1].dot(s[f]),-1,1));r[f].applyMatrix4(c.makeRotationAxis(o,g))}a[f].crossVectors(s[f],r[f])}if(t===!0){let f=Math.acos(rt(r[0].dot(r[e]),-1,1));f/=e,s[0].dot(o.crossVectors(r[0],r[e]))>0&&(f=-f);for(let g=1;g<=e;g++)r[g].applyMatrix4(c.makeRotationAxis(s[g],f*g)),a[g].crossVectors(s[g],r[g])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}},Fa=class extends ii{constructor(e=0,t=0,n=1,s=1,r=0,a=Math.PI*2,o=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=c}getPoint(e,t=new Re){let n=t,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);let o=this.aStartAngle+e*r,c=this.aX+this.xRadius*Math.cos(o),l=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let h=Math.cos(this.aRotation),d=Math.sin(this.aRotation),u=c-this.aX,f=l-this.aY;c=u*h-f*d+this.aX,l=u*d+f*h+this.aY}return n.set(c,l)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},wl=class extends Fa{constructor(e,t,n,s,r,a){super(e,t,n,n,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function bu(){let i=0,e=0,t=0,n=0;function s(r,a,o,c){i=r,e=o,t=-3*r+3*a-2*o-c,n=2*r-2*a+o+c}return{initCatmullRom:function(r,a,o,c,l){s(a,o,l*(o-r),l*(c-a))},initNonuniformCatmullRom:function(r,a,o,c,l,h,d){let u=(a-r)/l-(o-r)/(l+h)+(o-a)/h,f=(o-a)/h-(c-a)/(h+d)+(c-o)/d;u*=h,f*=h,s(a,o,u,f)},calc:function(r){let a=r*r,o=a*r;return i+e*r+t*a+n*o}}}var Qd=new B,ef=new B,Uh=new bu,Fh=new bu,Oh=new bu,Lr=class extends ii{constructor(e=[],t=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=s}getPoint(e,t=new B){let n=t,s=this.points,r=s.length,a=(r-(this.closed?0:1))*e,o=Math.floor(a),c=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:c===0&&o===r-1&&(o=r-2,c=1);let l,h;this.closed||o>0?l=s[(o-1)%r]:(ef.subVectors(s[0],s[1]).add(s[0]),l=ef);let d=s[o%r],u=s[(o+1)%r];if(this.closed||o+2<r?h=s[(o+2)%r]:(Qd.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=Qd),this.curveType==="centripetal"||this.curveType==="chordal"){let f=this.curveType==="chordal"?.5:.25,g=Math.pow(l.distanceToSquared(d),f),_=Math.pow(d.distanceToSquared(u),f),m=Math.pow(u.distanceToSquared(h),f);_<1e-4&&(_=1),g<1e-4&&(g=_),m<1e-4&&(m=_),Uh.initNonuniformCatmullRom(l.x,d.x,u.x,h.x,g,_,m),Fh.initNonuniformCatmullRom(l.y,d.y,u.y,h.y,g,_,m),Oh.initNonuniformCatmullRom(l.z,d.z,u.z,h.z,g,_,m)}else this.curveType==="catmullrom"&&(Uh.initCatmullRom(l.x,d.x,u.x,h.x,this.tension),Fh.initCatmullRom(l.y,d.y,u.y,h.y,this.tension),Oh.initCatmullRom(l.z,d.z,u.z,h.z,this.tension));return n.set(Uh.calc(c),Fh.calc(c),Oh.calc(c)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new B().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function tf(i,e,t,n,s){let r=(n-e)*.5,a=(s-t)*.5,o=i*i,c=i*o;return(2*t-2*n+r+a)*c+(-3*t+3*n-2*r-a)*o+r*i+t}function w0(i,e){let t=1-i;return t*t*e}function T0(i,e){return 2*(1-i)*i*e}function A0(i,e){return i*i*e}function _a(i,e,t,n){return w0(i,e)+T0(i,t)+A0(i,n)}function E0(i,e){let t=1-i;return t*t*t*e}function C0(i,e){let t=1-i;return 3*t*t*i*e}function R0(i,e){return 3*(1-i)*i*i*e}function P0(i,e){return i*i*i*e}function va(i,e,t,n,s){return E0(i,e)+C0(i,t)+R0(i,n)+P0(i,s)}var Tl=class extends ii{constructor(e=new Re,t=new Re,n=new Re,s=new Re){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new Re){let n=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(va(e,s.x,r.x,a.x,o.x),va(e,s.y,r.y,a.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Al=class extends ii{constructor(e=new B,t=new B,n=new B,s=new B){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new B){let n=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(va(e,s.x,r.x,a.x,o.x),va(e,s.y,r.y,a.y,o.y),va(e,s.z,r.z,a.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},El=class extends ii{constructor(e=new Re,t=new Re){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new Re){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new Re){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Cl=class extends ii{constructor(e=new B,t=new B){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new B){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new B){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Rl=class extends ii{constructor(e=new Re,t=new Re,n=new Re){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new Re){let n=t,s=this.v0,r=this.v1,a=this.v2;return n.set(_a(e,s.x,r.x,a.x),_a(e,s.y,r.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Oa=class extends ii{constructor(e=new B,t=new B,n=new B){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new B){let n=t,s=this.v0,r=this.v1,a=this.v2;return n.set(_a(e,s.x,r.x,a.x),_a(e,s.y,r.y,a.y),_a(e,s.z,r.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Pl=class extends ii{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new Re){let n=t,s=this.points,r=(s.length-1)*e,a=Math.floor(r),o=r-a,c=s[a===0?a:a-1],l=s[a],h=s[a>s.length-2?s.length-1:a+1],d=s[a>s.length-3?s.length-1:a+2];return n.set(tf(o,c.x,l.x,h.x,d.x),tf(o,c.y,l.y,h.y,d.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new Re().fromArray(s))}return this}},I0=Object.freeze({__proto__:null,ArcCurve:wl,CatmullRomCurve3:Lr,CubicBezierCurve:Tl,CubicBezierCurve3:Al,EllipseCurve:Fa,LineCurve:El,LineCurve3:Cl,QuadraticBezierCurve:Rl,QuadraticBezierCurve3:Oa,SplineCurve:Pl});var Ba=class i extends bl{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}},za=class i extends Tt{constructor(e=[new Re(0,-.5),new Re(.5,0),new Re(0,.5)],t=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:n,phiLength:s},t=Math.floor(t),s=rt(s,0,Math.PI*2);let r=[],a=[],o=[],c=[],l=[],h=1/t,d=new B,u=new Re,f=new B,g=new B,_=new B,m=0,p=0;for(let v=0;v<=e.length-1;v++)switch(v){case 0:m=e[v+1].x-e[v].x,p=e[v+1].y-e[v].y,f.x=p*1,f.y=-m,f.z=p*0,_.copy(f),f.normalize(),c.push(f.x,f.y,f.z);break;case e.length-1:_.normalize(),c.push(_.x,_.y,_.z);break;default:m=e[v+1].x-e[v].x,p=e[v+1].y-e[v].y,f.x=p*1,f.y=-m,f.z=p*0,g.copy(f),f.x+=_.x,f.y+=_.y,f.z+=_.z,f.normalize(),c.push(f.x,f.y,f.z),_.copy(g)}for(let v=0;v<=t;v++){let S=n+v*h*s,M=Math.sin(S),w=Math.cos(S);for(let b=0;b<=e.length-1;b++){d.x=e[b].x*M,d.y=e[b].y,d.z=e[b].x*w,a.push(d.x,d.y,d.z),u.x=v/t,u.y=b/(e.length-1),o.push(u.x,u.y);let x=c[3*b+0]*M,y=c[3*b+1],E=c[3*b+0]*w;l.push(x,y,E)}}for(let v=0;v<t;v++)for(let S=0;S<e.length-1;S++){let M=S+v*e.length,w=M,b=M+e.length,x=M+e.length+1,y=M+1;r.push(w,b,y),r.push(x,y,b)}this.setIndex(r),this.setAttribute("position",new Ke(a,3)),this.setAttribute("uv",new Ke(o,2)),this.setAttribute("normal",new Ke(l,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.points,e.segments,e.phiStart,e.phiLength)}};var In=class i extends Tt{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let r=e/2,a=t/2,o=Math.floor(n),c=Math.floor(s),l=o+1,h=c+1,d=e/o,u=t/c,f=[],g=[],_=[],m=[];for(let p=0;p<h;p++){let v=p*u-a;for(let S=0;S<l;S++){let M=S*d-r;g.push(M,-v,0),_.push(0,0,1),m.push(S/o),m.push(1-p/c)}}for(let p=0;p<c;p++)for(let v=0;v<o;v++){let S=v+l*p,M=v+l*(p+1),w=v+1+l*(p+1),b=v+1+l*p;f.push(S,M,b),f.push(M,w,b)}this.setIndex(f),this.setAttribute("position",new Ke(g,3)),this.setAttribute("normal",new Ke(_,3)),this.setAttribute("uv",new Ke(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}};var ka=class i extends Tt{constructor(e=1,t=32,n=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let c=Math.min(a+o,Math.PI),l=0,h=[],d=new B,u=new B,f=[],g=[],_=[],m=[];for(let p=0;p<=n;p++){let v=[],S=p/n,M=a+S*o,w=e*Math.cos(M),b=Math.sqrt(e*e-w*w),x=0;p===0&&a===0?x=.5/t:p===n&&c===Math.PI&&(x=-.5/t);for(let y=0;y<=t;y++){let E=y/t,T=s+E*r;d.x=-b*Math.cos(T),d.y=w,d.z=b*Math.sin(T),g.push(d.x,d.y,d.z),u.copy(d).normalize(),_.push(u.x,u.y,u.z),m.push(E+x,1-S),v.push(l++)}h.push(v)}for(let p=0;p<n;p++)for(let v=0;v<t;v++){let S=h[p][v+1],M=h[p][v],w=h[p+1][v],b=h[p+1][v+1];(p!==0||a>0)&&f.push(S,M,b),(p!==n-1||c<Math.PI)&&f.push(M,w,b)}this.setIndex(f),this.setAttribute("position",new Ke(g,3)),this.setAttribute("normal",new Ke(_,3)),this.setAttribute("uv",new Ke(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var Va=class i extends Tt{constructor(e=1,t=.4,n=12,s=48,r=Math.PI*2,a=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:s,arc:r,thetaStart:a,thetaLength:o},n=Math.floor(n),s=Math.floor(s);let c=[],l=[],h=[],d=[],u=new B,f=new B,g=new B;for(let _=0;_<=n;_++){let m=a+_/n*o;for(let p=0;p<=s;p++){let v=p/s*r;f.x=(e+t*Math.cos(m))*Math.cos(v),f.y=(e+t*Math.cos(m))*Math.sin(v),f.z=t*Math.sin(m),l.push(f.x,f.y,f.z),u.x=e*Math.cos(v),u.y=e*Math.sin(v),g.subVectors(f,u).normalize(),h.push(g.x,g.y,g.z),d.push(p/s),d.push(_/n)}}for(let _=1;_<=n;_++)for(let m=1;m<=s;m++){let p=(s+1)*_+m-1,v=(s+1)*(_-1)+m-1,S=(s+1)*(_-1)+m,M=(s+1)*_+m;c.push(p,v,M),c.push(v,S,M)}this.setIndex(c),this.setAttribute("position",new Ke(l,3)),this.setAttribute("normal",new Ke(h,3)),this.setAttribute("uv",new Ke(d,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc,e.thetaStart,e.thetaLength)}};var Ga=class i extends Tt{constructor(e=new Oa(new B(-1,-1,0),new B(-1,1,0),new B(1,1,0)),t=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:s,closed:r};let a=e.computeFrenetFrames(t,r);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;let o=new B,c=new B,l=new Re,h=new B,d=[],u=[],f=[],g=[];_(),this.setIndex(g),this.setAttribute("position",new Ke(d,3)),this.setAttribute("normal",new Ke(u,3)),this.setAttribute("uv",new Ke(f,2));function _(){for(let S=0;S<t;S++)m(S);m(r===!1?t:0),v(),p()}function m(S){h=e.getPointAt(S/t,h);let M=a.normals[S],w=a.binormals[S];for(let b=0;b<=s;b++){let x=b/s*Math.PI*2,y=Math.sin(x),E=-Math.cos(x);c.x=E*M.x+y*w.x,c.y=E*M.y+y*w.y,c.z=E*M.z+y*w.z,c.normalize(),u.push(c.x,c.y,c.z),o.x=h.x+n*c.x,o.y=h.y+n*c.y,o.z=h.z+n*c.z,d.push(o.x,o.y,o.z)}}function p(){for(let S=1;S<=t;S++)for(let M=1;M<=s;M++){let w=(s+1)*(S-1)+(M-1),b=(s+1)*S+(M-1),x=(s+1)*S+M,y=(s+1)*(S-1)+M;g.push(w,b,y),g.push(b,x,y)}}function v(){for(let S=0;S<=t;S++)for(let M=0;M<=s;M++)l.x=S/t,l.y=M/s,f.push(l.x,l.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new i(new I0[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}};function $s(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];if(nf(s))s.isRenderTargetTexture?(Be("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone();else if(Array.isArray(s))if(nf(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();e[t][n]=r}else e[t][n]=s.slice();else e[t][n]=s}}return e}function An(i){let e={};for(let t=0;t<i.length;t++){let n=$s(i[t]);for(let s in n)e[s]=n[s]}return e}function nf(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function L0(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function wu(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:pt.workingColorSpace}var Vr={clone:$s,merge:An},D0=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,N0=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Kt=class extends ti{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=D0,this.fragmentShader=N0,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=$s(e.uniforms),this.uniformsGroups=L0(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?t.uniforms[s]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[s]={type:"m4",value:a.toArray()}:t.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let s=e.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=t[s.value]||null;break;case"c":this.uniforms[n].value=new $e().setHex(s.value);break;case"v2":this.uniforms[n].value=new Re().fromArray(s.value);break;case"v3":this.uniforms[n].value=new B().fromArray(s.value);break;case"v4":this.uniforms[n].value=new xt().fromArray(s.value);break;case"m3":this.uniforms[n].value=new Xe().fromArray(s.value);break;case"m4":this.uniforms[n].value=new lt().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let n in e.extensions)this.extensions[n]=e.extensions[n];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},Il=class extends Kt{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},si=class extends ti{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new $e(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new $e(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=no,this.normalScale=new Re(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ei,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}};var Qi=class extends ti{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new $e(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new $e(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=no,this.normalScale=new Re(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ei,this.combine=ql,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Ll=class extends ti{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Uf,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Dl=class extends ti{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function _r(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function el(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var ms=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],r=t[n-1];n:{e:{let a;t:{i:if(!(e<s)){for(let o=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=t[++n],e<s)break e}a=t.length;break t}if(!(e>=r)){let o=t[1];e<o&&(n=2,r=o);for(let c=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(s=r,r=t[--n-1],e>=r)break e}a=n,n=0;break t}break n}for(;n<a;){let o=n+a>>>1;e<t[o]?a=o:n=o+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let a=0;a!==s;++a)t[a]=n[r+a];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Nl=class extends ms{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:kh,endingEnd:kh}}intervalChanged_(e,t,n){let s=this.parameterPositions,r=e-2,a=e+1,o=s[r],c=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case Vh:r=e,o=2*t-n;break;case Gh:r=s.length-2,o=t+s[r]-s[r+1];break;default:r=e,o=n}if(c===void 0)switch(this.getSettings_().endingEnd){case Vh:a=e,c=2*n-t;break;case Gh:a=1,c=n+s[1]-s[0];break;default:a=e-1,c=t}let l=(n-t)*.5,h=this.valueSize;this._weightPrev=l/(t-o),this._weightNext=l/(c-n),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=e*o,l=c-o,h=this._offsetPrev,d=this._offsetNext,u=this._weightPrev,f=this._weightNext,g=(n-t)/(s-t),_=g*g,m=_*g,p=-u*m+2*u*_-u*g,v=(1+u)*m+(-1.5-2*u)*_+(-.5+u)*g+1,S=(-1-f)*m+(1.5+f)*_+.5*g,M=f*m-f*_;for(let w=0;w!==o;++w)r[w]=p*a[h+w]+v*a[l+w]+S*a[c+w]+M*a[d+w];return r}},Ul=class extends ms{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=e*o,l=c-o,h=(n-t)/(s-t),d=1-h;for(let u=0;u!==o;++u)r[u]=a[l+u]*d+a[c+u]*h;return r}},Fl=class extends ms{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},Ol=class extends ms{interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=e*o,l=c-o,h=this.inTangents,d=this.outTangents;if(!h||!d){let g=(n-t)/(s-t),_=1-g;for(let m=0;m!==o;++m)r[m]=a[l+m]*_+a[c+m]*g;return r}let u=o*2,f=e-1;for(let g=0;g!==o;++g){let _=a[l+g],m=a[c+g],p=f*u+g*2,v=d[p],S=d[p+1],M=e*u+g*2,w=h[M],b=h[M+1],x=F0(n,t,v,w,s);r[g]=Zf(x,_,S,b,m)}return r}};function Zf(i,e,t,n,s){let r=1-i;return r*r*r*e+3*r*r*i*t+3*r*i*i*n+i*i*i*s}function U0(i,e,t,n,s){let r=1-i;return 3*r*r*(t-e)+6*r*i*(n-t)+3*i*i*(s-n)}function F0(i,e,t,n,s){let r=(i-e)/(s-e);for(let a=0;a<8;a++){let o=Zf(r,e,t,n,s)-i;if(Math.abs(o)<1e-10)break;let c=U0(r,e,t,n,s);if(Math.abs(c)<1e-10)break;r=Math.max(0,Math.min(1,r-o/c))}return r}var Yn=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=_r(t,this.TimeBufferType),this.values=_r(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:_r(e.times,Array),values:_r(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s),el(e.settings)&&(n.settings={inTangents:_r(e.settings.inTangents,Array),outTangents:_r(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Fl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Ul(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Nl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new Ol(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case ya:t=this.InterpolantFactoryMethodDiscrete;break;case fl:t=this.InterpolantFactoryMethodLinear;break;case il:t=this.InterpolantFactoryMethodSmooth;break;case zh:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return Be("KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return ya;case this.InterpolantFactoryMethodLinear:return fl;case this.InterpolantFactoryMethodSmooth:return il;case this.InterpolantFactoryMethodBezier:return zh}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e;el(this.settings)&&(sf(this.settings.inTangents,e),sf(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e;el(this.settings)&&(rf(this.settings.inTangents,e),rf(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<e;)++r;for(;a!==-1&&n[a]>t;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(We("KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,r=n.length;r===0&&(We("KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==r;o++){let c=n[o];if(typeof c=="number"&&isNaN(c)){We("KeyframeTrack: Time is not a valid number.",this,o,c),e=!1;break}if(a!==null&&a>c){We("KeyframeTrack: Out of order keys.",this,o,c,a),e=!1;break}a=c}if(s!==void 0&&Hm(s))for(let o=0,c=s.length;o!==c;++o){let l=s[o];if(isNaN(l)){We("KeyframeTrack: Value is not a valid number.",this,o,l),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===il,r=e.length-1,a=1;for(let o=1;o<r;++o){let c=!1,l=e[o],h=e[o+1];if(l!==h&&(o!==1||l!==e[0]))if(s)c=!0;else{let d=o*n,u=d-n,f=d+n;for(let g=0;g!==n;++g){let _=t[d+g];if(_!==t[u+g]||_!==t[f+g]){c=!0;break}}}if(c){if(o!==a){e[a]=e[o];let d=o*n,u=a*n;for(let f=0;f!==n;++f)t[u+f]=t[d+f]}++a}}if(r>0){e[a]=e[r];for(let o=r*n,c=a*n,l=0;l!==n;++l)t[c+l]=t[o+l];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,el(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function sf(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]+=e}function rf(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]*=e}Yn.prototype.ValueTypeName="";Yn.prototype.TimeBufferType=Float32Array;Yn.prototype.ValueBufferType=Float32Array;Yn.prototype.DefaultInterpolation=fl;var gs=class extends Yn{constructor(e,t,n){super(e,t,n)}};gs.prototype.ValueTypeName="bool";gs.prototype.ValueBufferType=Array;gs.prototype.DefaultInterpolation=ya;gs.prototype.InterpolantFactoryMethodLinear=void 0;gs.prototype.InterpolantFactoryMethodSmooth=void 0;var Bl=class extends Yn{constructor(e,t,n,s){super(e,t,n,s)}};Bl.prototype.ValueTypeName="color";var zl=class extends Yn{constructor(e,t,n,s){super(e,t,n,s)}};zl.prototype.ValueTypeName="number";var kl=class extends ms{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=(n-t)/(s-t),l=e*o;for(let h=l+o;l!==h;l+=4)Qn.slerpFlat(r,0,a,l-o,a,l,c);return r}},Ha=class extends Yn{constructor(e,t,n,s){super(e,t,n,s)}InterpolantFactoryMethodLinear(e){return new kl(this.times,this.values,this.getValueSize(),e)}};Ha.prototype.ValueTypeName="quaternion";Ha.prototype.InterpolantFactoryMethodSmooth=void 0;var xs=class extends Yn{constructor(e,t,n){super(e,t,n)}};xs.prototype.ValueTypeName="string";xs.prototype.ValueBufferType=Array;xs.prototype.DefaultInterpolation=ya;xs.prototype.InterpolantFactoryMethodLinear=void 0;xs.prototype.InterpolantFactoryMethodSmooth=void 0;var Vl=class extends Yn{constructor(e,t,n,s){super(e,t,n,s)}};Vl.prototype.ValueTypeName="vector";var rl={enabled:!1,files:{},add:function(i,e){this.enabled!==!1&&(af(i)||(this.files[i]=e))},get:function(i){if(this.enabled!==!1&&!af(i))return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}};function af(i){try{let e=i.slice(i.indexOf(":")+1);return new URL(e).protocol==="blob:"}catch{return!1}}var Gl=class{constructor(e,t,n){let s=this,r=!1,a=0,o=0,c,l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(h){o++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),c?c(h):h},this.setURLModifier=function(h){return c=h,this},this.addHandler=function(h,d){return l.push(h,d),this},this.removeHandler=function(h){let d=l.indexOf(h);return d!==-1&&l.splice(d,2),this},this.getHandler=function(h){for(let d=0,u=l.length;d<u;d+=2){let f=l[d],g=l[d+1];if(f.global&&(f.lastIndex=0),f.test(h))return g}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},io=new Gl,Dr=class{constructor(e){this.manager=e!==void 0?e:io,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};Dr.DEFAULT_MATERIAL_NAME="__DEFAULT";var vr=new WeakMap,Hl=class extends Dr{constructor(e){super(e)}load(e,t,n,s){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,a=rl.get(`image:${e}`);if(a!==void 0){if(a.complete===!0)r.manager.itemStart(e),setTimeout(function(){t&&t(a),r.manager.itemEnd(e)},0);else{let d=vr.get(a);d===void 0&&(d=[],vr.set(a,d)),d.push({onLoad:t,onError:s})}return a}let o=Ar("img");function c(){h(),t&&t(this);let d=vr.get(this)||[];for(let u=0;u<d.length;u++){let f=d[u];f.onLoad&&f.onLoad(this)}vr.delete(this),r.manager.itemEnd(e)}function l(d){h(),s&&s(d),rl.remove(`image:${e}`);let u=vr.get(this)||[];for(let f=0;f<u.length;f++){let g=u[f];g.onError&&g.onError(d)}vr.delete(this),r.manager.itemError(e),r.manager.itemEnd(e)}function h(){o.removeEventListener("load",c,!1),o.removeEventListener("error",l,!1)}return o.addEventListener("load",c,!1),o.addEventListener("error",l,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),rl.add(`image:${e}`,o),r.manager.itemStart(e),o.fetchPriority=this.priority,o.src=e,o}};var Wa=class extends Dr{constructor(e){super(e)}load(e,t,n,s){let r=new Tn,a=new Hl(this.manager);return a.setPriority(this.priority),a.setCache(this.cache),a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(e,function(o){r.image=o,r.needsUpdate=!0,t!==void 0&&t(r)},n,s),r}},Nr=class extends Xt{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new $e(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},Xa=class extends Nr{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Xt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new $e(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},Bh=new lt,of=new B,lf=new B,qa=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Re(512,512),this.mapType=gn,this.map=null,this.mapPass=null,this.matrix=new lt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new ps,this._frameExtents=new Re(1,1),this._viewportCount=1,this._viewports=[new xt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;of.setFromMatrixPosition(e.matrixWorld),t.position.copy(of),lf.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(lf),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,s){Bh.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(Bh,e.coordinateSystem,e.reversedDepth);let r=this._frameExtents,a=s?s.z/r.x:1,o=s?s.w/r.y:1,c=s?s.x/r.x:0,l=s?s.y/r.y:0;e.coordinateSystem===Tr||e.reversedDepth?t.set(.5*a,0,0,.5*a+c,0,.5*o,0,.5*o+l,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+c,0,.5*o,0,.5*o+l,0,0,.5,.5,0,0,0,1),t.multiply(Bh)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},tl=new B,nl=new Qn,Ti=new B,Gs=class extends Xt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new lt,this.projectionMatrix=new lt,this.projectionMatrixInverse=new lt,this.coordinateSystem=jn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(tl,nl,Ti),Ti.x===1&&Ti.y===1&&Ti.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(tl,nl,Ti.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){super.updateWorldMatrix(e,t,n),this.matrixWorld.decompose(tl,nl,Ti),Ti.x===1&&Ti.y===1&&Ti.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(tl,nl,Ti.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},us=new B,cf=new Re,hf=new Re,dn=class extends Gs{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Vs*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(ga*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Vs*2*Math.atan(Math.tan(ga*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){us.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(us.x,us.y).multiplyScalar(-e/us.z),us.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(us.x,us.y).multiplyScalar(-e/us.z)}getViewSize(e,t){return this.getViewBounds(e,cf,hf),t.subVectors(hf,cf)}setViewOffset(e,t,n,s,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(ga*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let c=a.fullWidth,l=a.fullHeight;r+=a.offsetX*s/c,t-=a.offsetY*n/l,s*=a.width/c,n*=a.height/l}let o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},Wh=class extends qa{constructor(){super(new dn(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){let t=this.camera,n=Vs*2*e.angle*this.focus,s=this.mapSize.width/this.mapSize.height*this.aspect,r=e.distance||t.far;(n!==t.fov||s!==t.aspect||r!==t.far)&&(t.fov=n,t.aspect=s,t.far=r,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this.aspect=e.aspect,this}toJSON(){let e=super.toJSON();return e.focus=this.focus,e.aspect=this.aspect,e}},Ya=class extends Nr{constructor(e,t,n=0,s=Math.PI/3,r=0,a=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(Xt.DEFAULT_UP),this.updateMatrix(),this.target=new Xt,this.distance=n,this.angle=s,this.penumbra=r,this.decay=a,this.map=null,this.shadow=new Wh}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.map=e.map,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.angle=this.angle,t.object.decay=this.decay,t.object.penumbra=this.penumbra,t.object.target=this.target.uuid,this.map&&this.map.isTexture&&(t.object.map=this.map.toJSON(e).uuid),t.object.shadow=this.shadow.toJSON(),t}};var $a=class extends Gs{constructor(e=-1,t=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-e,a=n+e,o=s+t,c=s-t;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,a=r+l*this.view.width,o-=h*this.view.offsetY,c=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Xh=class extends qa{constructor(){super(new $a(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Ur=class extends Nr{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Xt.DEFAULT_UP),this.updateMatrix(),this.target=new Xt,this.shadow=new Xh}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}};var _s=class extends Tt{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){let e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}};var yr=-90,Mr=1,Fr=class extends Xt{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new dn(yr,Mr,e,t);s.layers=this.layers,this.add(s);let r=new dn(yr,Mr,e,t);r.layers=this.layers,this.add(r);let a=new dn(yr,Mr,e,t);a.layers=this.layers,this.add(a);let o=new dn(yr,Mr,e,t);o.layers=this.layers,this.add(o);let c=new dn(yr,Mr,e,t);c.layers=this.layers,this.add(c);let l=new dn(yr,Mr,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,r,a,o,c]=t;for(let l of t)this.remove(l);if(e===jn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===Tr)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,c,l,h]=this.children,d=e.getRenderTarget(),u=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;let _=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let m=!1;e.isWebGLRenderer===!0?m=e.state.buffers.depth.getReversed():m=e.reversedDepthBuffer,e.setRenderTarget(n,0,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(n,1,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),e.setRenderTarget(n,4,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),n.texture.mipmapsAutoUpdate=_,e.setRenderTarget(n,5,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,h),e.setRenderTarget(d,u,f),e.xr.enabled=g,n.texture.needsPMREMUpdate=!0}},Wl=class extends dn{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}};var Tu="\\[\\]\\.:\\/",O0=new RegExp("["+Tu+"]","g"),Au="[^"+Tu+"]",B0="[^"+Tu.replace("\\.","")+"]",z0=/((?:WC+[\/:])*)/.source.replace("WC",Au),k0=/(WCOD+)?/.source.replace("WCOD",B0),V0=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Au),G0=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Au),H0=new RegExp("^"+z0+k0+V0+G0+"$"),W0=["material","materials","bones","map"],qh=class{constructor(e,t,n){let s=n||Vt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},Vt=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(O0,"")}static parseTrackName(e){let t=H0.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);W0.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===t||o.uuid===t)return o;let c=n(o.children);if(c)return c}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){Be("PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let l=t.objectIndex;switch(n){case"materials":if(!e.material){We("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){We("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){We("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===l){l=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){We("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){We("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){We("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(l!==void 0){if(e[l]===void 0){We("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[l]}}let a=e[s];if(a===void 0){let l=t.nodeName;We("PropertyBinding: Trying to update property for track: "+l+"."+s+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){We("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){We("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(c=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Vt.Composite=qh;Vt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Vt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Vt.prototype.GetterByBindingType=[Vt.prototype._getValue_direct,Vt.prototype._getValue_array,Vt.prototype._getValue_arrayElement,Vt.prototype._getValue_toArray];Vt.prototype.SetterByBindingTypeAndVersioning=[[Vt.prototype._setValue_direct,Vt.prototype._setValue_direct_setNeedsUpdate,Vt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Vt.prototype._setValue_array,Vt.prototype._setValue_array_setNeedsUpdate,Vt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Vt.prototype._setValue_arrayElement,Vt.prototype._setValue_arrayElement_setNeedsUpdate,Vt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Vt.prototype._setValue_fromArray,Vt.prototype._setValue_fromArray_setNeedsUpdate,Vt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Jy=new Float32Array(1);var Lu=class Lu{constructor(e,t,n,s){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,s){let r=this.elements;return r[0]=e,r[2]=t,r[1]=n,r[3]=s,this}};Lu.prototype.isMatrix2=!0;var Yh=Lu;function Eu(i,e,t,n){let s=X0(n);switch(t){case uu:return i*e;case jl:return i*e/s.components*s.byteLength;case Ql:return i*e/s.components*s.byteLength;case Ms:return i*e*2/s.components*s.byteLength;case ec:return i*e*2/s.components*s.byteLength;case du:return i*e*3/s.components*s.byteLength;case Mi:return i*e*4/s.components*s.byteLength;case tc:return i*e*4/s.components*s.byteLength;case Ja:case Ka:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case ja:case Qa:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case ic:case rc:return Math.max(i,16)*Math.max(e,8)/4;case nc:case sc:return Math.max(i,8)*Math.max(e,8)/2;case ac:case oc:case cc:case hc:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case lc:case eo:case uc:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case dc:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case fc:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case pc:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case mc:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case gc:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case xc:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case _c:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case vc:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case yc:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case Mc:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case Sc:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case bc:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case wc:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case Tc:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case Ac:case Ec:case Cc:return Math.ceil(i/4)*Math.ceil(e/4)*16;case Rc:case Pc:return Math.ceil(i/4)*Math.ceil(e/4)*8;case to:case Ic:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function X0(i){switch(i){case gn:case ou:return{byteLength:1,components:1};case kr:case lu:case Dn:return{byteLength:2,components:1};case Jl:case Kl:return{byteLength:2,components:4};case $n:case Zl:case ri:return{byteLength:4,components:1};case cu:case hu:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}}));typeof window<"u"&&(window.__THREE__?Be("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="187");/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function xp(){let i=null,e=!1,t=null,n=null;function s(r,a){n=i.requestAnimationFrame(s),t(r,a)}return{start:function(){e!==!0&&t!==null&&i!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function Y0(i){let e=new WeakMap;function t(o,c){let l=o.array,h=o.usage,d=l.byteLength,u=i.createBuffer();i.bindBuffer(c,u),i.bufferData(c,l,h),o.onUploadCallback();let f;if(l instanceof Float32Array)f=i.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)f=i.HALF_FLOAT;else if(l instanceof Uint16Array)o.isFloat16BufferAttribute?f=i.HALF_FLOAT:f=i.UNSIGNED_SHORT;else if(l instanceof Int16Array)f=i.SHORT;else if(l instanceof Uint32Array)f=i.UNSIGNED_INT;else if(l instanceof Int32Array)f=i.INT;else if(l instanceof Int8Array)f=i.BYTE;else if(l instanceof Uint8Array)f=i.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)f=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:u,type:f,bytesPerElement:l.BYTES_PER_ELEMENT,version:o.version,size:d}}function n(o,c,l){let h=c.array,d=c.updateRanges;if(i.bindBuffer(l,o),d.length===0)i.bufferSubData(l,0,h);else{d.sort((f,g)=>f.start-g.start);let u=0;for(let f=1;f<d.length;f++){let g=d[u],_=d[f];_.start<=g.start+g.count+1?g.count=Math.max(g.count,_.start+_.count-g.start):(++u,d[u]=_)}d.length=u+1;for(let f=0,g=d.length;f<g;f++){let _=d[f];i.bufferSubData(l,_.start*h.BYTES_PER_ELEMENT,h,_.start,_.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);let c=e.get(o);c&&(i.deleteBuffer(c.buffer),e.delete(o))}function a(o,c){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let h=e.get(o);(!h||h.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let l=e.get(o);if(l===void 0)e.set(o,t(o,c));else if(l.version<o.version){if(l.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,o,c),l.version=o.version}}return{get:s,remove:r,update:a}}var $0=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Z0=`#ifdef USE_ALPHAHASH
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
#endif`,J0=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,K0=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,j0=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Q0=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,eg=`#ifdef USE_AOMAP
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
#endif`,tg=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,ng=`#ifdef USE_BATCHING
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
#endif`,ig=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,sg=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,rg=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,ag=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,og=`#ifdef USE_IRIDESCENCE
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
#endif`,lg=`#ifdef USE_BUMPMAP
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
#endif`,cg=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,hg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,ug=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,dg=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,fg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,pg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,mg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,gg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,xg=`#define PI 3.141592653589793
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
} // validated`,_g=`vec3 transformedNormal = objectNormal;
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
#endif`,vg=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,yg=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Mg=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Sg=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,bg="gl_FragColor = linearToOutputTexel( gl_FragColor );",wg=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Tg=`#ifdef USE_ENVMAP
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
#endif`,Ag=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Eg=`#ifdef USE_ENVMAP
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
#endif`,Cg=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Rg=`#ifdef USE_ENVMAP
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
#endif`,Pg=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Ig=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Lg=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Dg=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Ng=`#ifdef USE_GRADIENTMAP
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
}`,Ug=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Fg=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Og=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Bg=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,zg=`#ifdef USE_ENVMAP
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
#endif`,kg=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Vg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Gg=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Hg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Wg=`PhysicalMaterial material;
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
#endif`,Xg=`uniform sampler2D dfgLUT;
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
}`,qg=`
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
#endif`,Yg=`#if defined( RE_IndirectDiffuse )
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
#endif`,$g=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Zg=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,Jg=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Kg=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,jg=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Qg=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,e1=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,t1=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,n1=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,i1=`#if defined( USE_POINTS_UV )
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
#endif`,s1=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,r1=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,a1=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,o1=`#if defined( USE_MORPHCOLORS )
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
#endif`,l1=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,c1=`#ifdef USE_MORPHTARGETS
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
#endif`,h1=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,u1=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,d1=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,f1=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,p1=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,m1=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,g1=`#ifdef USE_NORMALMAP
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
#endif`,x1=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,_1=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,v1=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,y1=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,M1=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,S1=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,b1=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,w1=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,T1=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,A1=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,E1=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,C1=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,R1=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,P1=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,I1=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,L1=`float getShadowMask() {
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
}`,D1=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,N1=`#ifdef USE_SKINNING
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
#endif`,U1=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,F1=`#ifdef USE_SKINNING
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
#endif`,O1=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,B1=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,z1=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,k1=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,V1=`#ifdef USE_TRANSMISSION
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
#endif`,G1=`#ifdef USE_TRANSMISSION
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
#endif`,H1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,W1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,X1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,q1=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Y1=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,$1=`uniform sampler2D t2D;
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
}`,Z1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,J1=`uniform float backgroundBlurriness;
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
}`,K1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,j1=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Q1=`#include <common>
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
}`,ex=`#if DEPTH_PACKING == 3200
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
}`,tx=`#define DISTANCE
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
}`,nx=`#define DISTANCE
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
}`,ix=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,sx=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,rx=`uniform float scale;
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
}`,ax=`uniform vec3 diffuse;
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
}`,ox=`#include <common>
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
}`,lx=`uniform vec3 diffuse;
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
}`,cx=`#define LAMBERT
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
}`,hx=`#define LAMBERT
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
}`,ux=`#define MATCAP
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
}`,dx=`#define MATCAP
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
}`,fx=`#define NORMAL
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
}`,px=`#define NORMAL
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
}`,mx=`#define PHONG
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
}`,gx=`#define PHONG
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
}`,xx=`#define STANDARD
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
}`,_x=`#define STANDARD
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
}`,vx=`#define TOON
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
}`,yx=`#define TOON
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
}`,Mx=`uniform float size;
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
}`,Sx=`uniform vec3 diffuse;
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
}`,bx=`#include <common>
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
}`,wx=`uniform vec3 color;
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
}`,Tx=`uniform float rotation;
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
}`,Ax=`uniform vec3 diffuse;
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
}`,it={alphahash_fragment:$0,alphahash_pars_fragment:Z0,alphamap_fragment:J0,alphamap_pars_fragment:K0,alphatest_fragment:j0,alphatest_pars_fragment:Q0,aomap_fragment:eg,aomap_pars_fragment:tg,batching_pars_vertex:ng,batching_vertex:ig,begin_vertex:sg,beginnormal_vertex:rg,bsdfs:ag,iridescence_fragment:og,bumpmap_pars_fragment:lg,clipping_planes_fragment:cg,clipping_planes_pars_fragment:hg,clipping_planes_pars_vertex:ug,clipping_planes_vertex:dg,color_fragment:fg,color_pars_fragment:pg,color_pars_vertex:mg,color_vertex:gg,common:xg,defaultnormal_vertex:_g,displacementmap_pars_vertex:vg,displacementmap_vertex:yg,emissivemap_fragment:Mg,emissivemap_pars_fragment:Sg,colorspace_fragment:bg,colorspace_pars_fragment:wg,envmap_fragment:Tg,envmap_common_pars_fragment:Ag,envmap_pars_fragment:Eg,envmap_pars_vertex:Cg,envmap_physical_pars_fragment:zg,envmap_vertex:Rg,fog_vertex:Pg,fog_pars_vertex:Ig,fog_fragment:Lg,fog_pars_fragment:Dg,gradientmap_pars_fragment:Ng,lightmap_pars_fragment:Ug,lights_lambert_fragment:Fg,lights_lambert_pars_fragment:Og,lights_pars_begin:Bg,lights_toon_fragment:kg,lights_toon_pars_fragment:Vg,lights_phong_fragment:Gg,lights_phong_pars_fragment:Hg,lights_physical_fragment:Wg,lights_physical_pars_fragment:Xg,lights_fragment_begin:qg,lights_fragment_maps:Yg,lights_fragment_end:$g,lightprobes_pars_fragment:Zg,logdepthbuf_fragment:Jg,logdepthbuf_pars_fragment:Kg,logdepthbuf_pars_vertex:jg,logdepthbuf_vertex:Qg,map_fragment:e1,map_pars_fragment:t1,map_particle_fragment:n1,map_particle_pars_fragment:i1,metalnessmap_fragment:s1,metalnessmap_pars_fragment:r1,morphinstance_vertex:a1,morphcolor_vertex:o1,morphnormal_vertex:l1,morphtarget_pars_vertex:c1,morphtarget_vertex:h1,normal_fragment_begin:u1,normal_fragment_maps:d1,normal_pars_fragment:f1,normal_pars_vertex:p1,normal_vertex:m1,normalmap_pars_fragment:g1,clearcoat_normal_fragment_begin:x1,clearcoat_normal_fragment_maps:_1,clearcoat_pars_fragment:v1,iridescence_pars_fragment:y1,opaque_fragment:M1,packing:S1,premultiplied_alpha_fragment:b1,project_vertex:w1,dithering_fragment:T1,dithering_pars_fragment:A1,roughnessmap_fragment:E1,roughnessmap_pars_fragment:C1,shadowmap_pars_fragment:R1,shadowmap_pars_vertex:P1,shadowmap_vertex:I1,shadowmask_pars_fragment:L1,skinbase_vertex:D1,skinning_pars_vertex:N1,skinning_vertex:U1,skinnormal_vertex:F1,specularmap_fragment:O1,specularmap_pars_fragment:B1,tonemapping_fragment:z1,tonemapping_pars_fragment:k1,transmission_fragment:V1,transmission_pars_fragment:G1,uv_pars_fragment:H1,uv_pars_vertex:W1,uv_vertex:X1,worldpos_vertex:q1,background_vert:Y1,background_frag:$1,backgroundCube_vert:Z1,backgroundCube_frag:J1,cube_vert:K1,cube_frag:j1,depth_vert:Q1,depth_frag:ex,distance_vert:tx,distance_frag:nx,equirect_vert:ix,equirect_frag:sx,linedashed_vert:rx,linedashed_frag:ax,meshbasic_vert:ox,meshbasic_frag:lx,meshlambert_vert:cx,meshlambert_frag:hx,meshmatcap_vert:ux,meshmatcap_frag:dx,meshnormal_vert:fx,meshnormal_frag:px,meshphong_vert:mx,meshphong_frag:gx,meshphysical_vert:xx,meshphysical_frag:_x,meshtoon_vert:vx,meshtoon_frag:yx,points_vert:Mx,points_frag:Sx,shadow_vert:bx,shadow_frag:wx,sprite_vert:Tx,sprite_frag:Ax},Ee={common:{diffuse:{value:new $e(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Xe},alphaMap:{value:null},alphaMapTransform:{value:new Xe},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Xe}},envmap:{envMap:{value:null},envMapRotation:{value:new Xe},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Xe}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Xe}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Xe},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Xe},normalScale:{value:new Re(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Xe},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Xe}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Xe}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Xe}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new $e(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new $e(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Xe},alphaTest:{value:0},uvTransform:{value:new Xe}},sprite:{diffuse:{value:new $e(16777215)},opacity:{value:1},center:{value:new Re(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Xe},alphaMap:{value:null},alphaMapTransform:{value:new Xe},alphaTest:{value:0}}},Li={basic:{uniforms:An([Ee.common,Ee.specularmap,Ee.envmap,Ee.aomap,Ee.lightmap,Ee.fog]),vertexShader:it.meshbasic_vert,fragmentShader:it.meshbasic_frag},lambert:{uniforms:An([Ee.common,Ee.specularmap,Ee.envmap,Ee.aomap,Ee.lightmap,Ee.emissivemap,Ee.bumpmap,Ee.normalmap,Ee.displacementmap,Ee.fog,Ee.lights,{emissive:{value:new $e(0)},envMapIntensity:{value:1}}]),vertexShader:it.meshlambert_vert,fragmentShader:it.meshlambert_frag},phong:{uniforms:An([Ee.common,Ee.specularmap,Ee.envmap,Ee.aomap,Ee.lightmap,Ee.emissivemap,Ee.bumpmap,Ee.normalmap,Ee.displacementmap,Ee.fog,Ee.lights,{emissive:{value:new $e(0)},specular:{value:new $e(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:it.meshphong_vert,fragmentShader:it.meshphong_frag},standard:{uniforms:An([Ee.common,Ee.envmap,Ee.aomap,Ee.lightmap,Ee.emissivemap,Ee.bumpmap,Ee.normalmap,Ee.displacementmap,Ee.roughnessmap,Ee.metalnessmap,Ee.fog,Ee.lights,{emissive:{value:new $e(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:it.meshphysical_vert,fragmentShader:it.meshphysical_frag},toon:{uniforms:An([Ee.common,Ee.aomap,Ee.lightmap,Ee.emissivemap,Ee.bumpmap,Ee.normalmap,Ee.displacementmap,Ee.gradientmap,Ee.fog,Ee.lights,{emissive:{value:new $e(0)}}]),vertexShader:it.meshtoon_vert,fragmentShader:it.meshtoon_frag},matcap:{uniforms:An([Ee.common,Ee.bumpmap,Ee.normalmap,Ee.displacementmap,Ee.fog,{matcap:{value:null}}]),vertexShader:it.meshmatcap_vert,fragmentShader:it.meshmatcap_frag},points:{uniforms:An([Ee.points,Ee.fog]),vertexShader:it.points_vert,fragmentShader:it.points_frag},dashed:{uniforms:An([Ee.common,Ee.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:it.linedashed_vert,fragmentShader:it.linedashed_frag},depth:{uniforms:An([Ee.common,Ee.displacementmap]),vertexShader:it.depth_vert,fragmentShader:it.depth_frag},normal:{uniforms:An([Ee.common,Ee.bumpmap,Ee.normalmap,Ee.displacementmap,{opacity:{value:1}}]),vertexShader:it.meshnormal_vert,fragmentShader:it.meshnormal_frag},sprite:{uniforms:An([Ee.sprite,Ee.fog]),vertexShader:it.sprite_vert,fragmentShader:it.sprite_frag},background:{uniforms:{uvTransform:{value:new Xe},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:it.background_vert,fragmentShader:it.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Xe}},vertexShader:it.backgroundCube_vert,fragmentShader:it.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:it.cube_vert,fragmentShader:it.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:it.equirect_vert,fragmentShader:it.equirect_frag},distance:{uniforms:An([Ee.common,Ee.displacementmap,{referencePosition:{value:new B},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:it.distance_vert,fragmentShader:it.distance_frag},shadow:{uniforms:An([Ee.lights,Ee.fog,{color:{value:new $e(0)},opacity:{value:1}}]),vertexShader:it.shadow_vert,fragmentShader:it.shadow_frag}};Li.physical={uniforms:An([Li.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Xe},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Xe},clearcoatNormalScale:{value:new Re(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Xe},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Xe},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Xe},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Xe},sheen:{value:0},sheenColor:{value:new $e(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Xe},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Xe},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Xe},transmissionSamplerSize:{value:new Re},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Xe},attenuationDistance:{value:0},attenuationColor:{value:new $e(0)},specularColor:{value:new $e(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Xe},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Xe},anisotropyVector:{value:new Re},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Xe}}]),vertexShader:it.meshphysical_vert,fragmentShader:it.meshphysical_frag};var Nc={r:0,b:0,g:0},Ex=new lt,_p=new Xe;_p.set(-1,0,0,0,1,0,0,0,1);function Cx(i,e,t,n,s,r){let a=new $e(0),o=s===!0?0:1,c,l,h=null,d=0,u=null;function f(v){let S=v.isScene===!0?v.background:null;if(S&&S.isTexture){let M=v.backgroundBlurriness>0;S=e.get(S,M)}return S}function g(v){let S=!1,M=f(v);M===null?m(a,o):M&&M.isColor&&(m(M,1),S=!0);let w=i.xr.getEnvironmentBlendMode();w==="additive"?t.buffers.color.setClear(0,0,0,1,r):w==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(i.autoClear||S)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function _(v,S){let M=f(S);M&&M.isCubeTexture?(l===void 0&&(l=new At(new vi(1,1,1),new Kt({name:"BackgroundCubeMaterial",uniforms:$s(Li.backgroundCube.uniforms),vertexShader:Li.backgroundCube.vertexShader,fragmentShader:Li.backgroundCube.fragmentShader,side:Ln,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),l.geometry.deleteAttribute("uv"),l.onBeforeRender=function(w,b,x){this.matrixWorld.copyPosition(x.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(l)),l.material.uniforms.envMap.value=M,l.material.uniforms.backgroundBlurriness.value=S.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(Ex.makeRotationFromEuler(S.backgroundRotation)).transpose(),M.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(_p),l.material.toneMapped=pt.getTransfer(M.colorSpace)!==wt,(h!==M||d!==M.version||u!==i.toneMapping)&&(l.material.needsUpdate=!0,h=M,d=M.version,u=i.toneMapping),l.layers.enableAll(),v.unshift(l,l.geometry,l.material,0,0,null)):M&&M.isTexture&&(c===void 0&&(c=new At(new In(2,2),new Kt({name:"BackgroundMaterial",uniforms:$s(Li.background.uniforms),vertexShader:Li.background.vertexShader,fragmentShader:Li.background.fragmentShader,side:vs,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(c)),c.material.uniforms.t2D.value=M,c.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,c.material.toneMapped=pt.getTransfer(M.colorSpace)!==wt,M.matrixAutoUpdate===!0&&M.updateMatrix(),c.material.uniforms.uvTransform.value.copy(M.matrix),(h!==M||d!==M.version||u!==i.toneMapping)&&(c.material.needsUpdate=!0,h=M,d=M.version,u=i.toneMapping),c.layers.enableAll(),v.unshift(c,c.geometry,c.material,0,0,null))}function m(v,S){v.getRGB(Nc,wu(i)),t.buffers.color.setClear(Nc.r,Nc.g,Nc.b,S,r)}function p(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return a},setClearColor:function(v,S=1){a.set(v),o=S,m(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(v){o=v,m(a,o)},render:g,addToRenderList:_,dispose:p}}function Rx(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=u(null),r=s,a=!1;function o(A,I,N,P,O){let G=!1,U=d(A,P,N,I);r!==U&&(r=U,l(r.object)),G=f(A,P,N,O),G&&g(A,P,N,O),O!==null&&e.update(O,i.ELEMENT_ARRAY_BUFFER),(G||a)&&(a=!1,M(A,I,N,P),O!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(O).buffer))}function c(){return i.createVertexArray()}function l(A){return i.bindVertexArray(A)}function h(A){return i.deleteVertexArray(A)}function d(A,I,N,P){let O=P.wireframe===!0,G=n[I.id];G===void 0&&(G={},n[I.id]=G);let U=A.isInstancedMesh===!0?A.id:0,ne=G[U];ne===void 0&&(ne={},G[U]=ne);let q=ne[N.id];q===void 0&&(q={},ne[N.id]=q);let W=q[O];return W===void 0&&(W=u(c()),q[O]=W),W}function u(A){let I=[],N=[],P=[];for(let O=0;O<t;O++)I[O]=0,N[O]=0,P[O]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:I,enabledAttributes:N,attributeDivisors:P,object:A,attributes:{},index:null}}function f(A,I,N,P){let O=r.attributes,G=I.attributes,U=0,ne=N.getAttributes();for(let q in ne)if(ne[q].location>=0){let L=O[q],k=G[q];if(k===void 0&&(q==="instanceMatrix"&&A.instanceMatrix&&(k=A.instanceMatrix),q==="instanceColor"&&A.instanceColor&&(k=A.instanceColor)),L===void 0||L.attribute!==k||k&&L.data!==k.data)return!0;U++}return r.attributesNum!==U||r.index!==P}function g(A,I,N,P){let O={},G=I.attributes,U=0,ne=N.getAttributes();for(let q in ne)if(ne[q].location>=0){let L=G[q];L===void 0&&(q==="instanceMatrix"&&A.instanceMatrix&&(L=A.instanceMatrix),q==="instanceColor"&&A.instanceColor&&(L=A.instanceColor));let k={};k.attribute=L,L&&L.data&&(k.data=L.data),O[q]=k,U++}r.attributes=O,r.attributesNum=U,r.index=P}function _(){let A=r.newAttributes;for(let I=0,N=A.length;I<N;I++)A[I]=0}function m(A){p(A,0)}function p(A,I){let N=r.newAttributes,P=r.enabledAttributes,O=r.attributeDivisors;N[A]=1,P[A]===0&&(i.enableVertexAttribArray(A),P[A]=1),O[A]!==I&&(i.vertexAttribDivisor(A,I),O[A]=I)}function v(){let A=r.newAttributes,I=r.enabledAttributes;for(let N=0,P=I.length;N<P;N++)I[N]!==A[N]&&(i.disableVertexAttribArray(N),I[N]=0)}function S(A,I,N,P,O,G,U){U===!0?i.vertexAttribIPointer(A,I,N,O,G):i.vertexAttribPointer(A,I,N,P,O,G)}function M(A,I,N,P){_();let O=P.attributes,G=N.getAttributes(),U=I.defaultAttributeValues;for(let ne in G){let q=G[ne];if(q.location>=0){let W=O[ne];if(W===void 0&&(ne==="instanceMatrix"&&A.instanceMatrix&&(W=A.instanceMatrix),ne==="instanceColor"&&A.instanceColor&&(W=A.instanceColor)),W!==void 0){let L=W.normalized,k=W.itemSize,ie=e.get(W);if(ie===void 0)continue;let V=ie.buffer,ee=ie.type,Y=ie.bytesPerElement,Z=ee===i.INT||ee===i.UNSIGNED_INT||W.gpuType===Zl;if(W.isInterleavedBufferAttribute){let X=W.data,Q=X.isInterleavedBuffer===!0?X.stride:X.itemSize,de=W.offset;if(X.isInstancedInterleavedBuffer||X.isInstancedBufferAttribute){for(let he=0;he<q.locationSize;he++)p(q.location+he,X.meshPerAttribute);A.isInstancedMesh!==!0&&P._maxInstanceCount===void 0&&(P._maxInstanceCount=X.meshPerAttribute*X.count)}else for(let he=0;he<q.locationSize;he++)m(q.location+he);i.bindBuffer(i.ARRAY_BUFFER,V);for(let he=0;he<q.locationSize;he++)S(q.location+he,k/q.locationSize,ee,L,Q*Y,(de+k/q.locationSize*he)*Y,Z)}else{if(W.isInstancedBufferAttribute){for(let X=0;X<q.locationSize;X++)p(q.location+X,W.meshPerAttribute);A.isInstancedMesh!==!0&&P._maxInstanceCount===void 0&&(P._maxInstanceCount=W.meshPerAttribute*W.count)}else for(let X=0;X<q.locationSize;X++)m(q.location+X);i.bindBuffer(i.ARRAY_BUFFER,V);for(let X=0;X<q.locationSize;X++)S(q.location+X,k/q.locationSize,ee,L,k*Y,k/q.locationSize*X*Y,Z)}}else if(U!==void 0){let L=U[ne];if(L!==void 0)switch(L.length){case 2:i.vertexAttrib2fv(q.location,L);break;case 3:i.vertexAttrib3fv(q.location,L);break;case 4:i.vertexAttrib4fv(q.location,L);break;default:i.vertexAttrib1fv(q.location,L)}}}}v()}function w(){E();for(let A in n){let I=n[A];for(let N in I){let P=I[N];for(let O in P){let G=P[O];for(let U in G)h(G[U].object),delete G[U];delete P[O]}}delete n[A]}}function b(A){if(n[A.id]===void 0)return;let I=n[A.id];for(let N in I){let P=I[N];for(let O in P){let G=P[O];for(let U in G)h(G[U].object),delete G[U];delete P[O]}}delete n[A.id]}function x(A){for(let I in n){let N=n[I];for(let P in N){let O=N[P];if(O[A.id]===void 0)continue;let G=O[A.id];for(let U in G)h(G[U].object),delete G[U];delete O[A.id]}}}function y(A){for(let I in n){let N=n[I],P=A.isInstancedMesh===!0?A.id:0,O=N[P];if(O!==void 0){for(let G in O){let U=O[G];for(let ne in U)h(U[ne].object),delete U[ne];delete O[G]}delete N[P],Object.keys(N).length===0&&delete n[I]}}}function E(){T(),a=!0,r!==s&&(r=s,l(r.object))}function T(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:E,resetDefaultState:T,dispose:w,releaseStatesOfGeometry:b,releaseStatesOfObject:y,releaseStatesOfProgram:x,initAttributes:_,enableAttribute:m,disableUnusedAttributes:v}}function Px(i,e,t){let n;function s(c){n=c}function r(c,l){i.drawArrays(n,c,l),t.update(l,n,1)}function a(c,l,h){h!==0&&(i.drawArraysInstanced(n,c,l,h),t.update(l,n,h))}function o(c,l,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,l,0,h);let u=0;for(let f=0;f<h;f++)u+=l[f];t.update(u,n,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function Ix(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let x=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(x.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(x){return!(x!==Mi&&n.convert(x)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(x){let y=x===Dn&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(x!==gn&&x!==ri&&!y&&n.convert(x)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function c(x){if(x==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";x="mediump"}return x==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=t.precision!==void 0?t.precision:"highp",h=c(l);h!==l&&(Be("WebGLRenderer:",l,"not supported, using",h,"instead."),l=h);let d=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),u=t.logarithmicDepthBuffer===!0&&d===!1;t.reversedDepthBuffer===!0&&d===!1&&Be("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&d===!0&&Be("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let f=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),p=i.getParameter(i.MAX_VERTEX_ATTRIBS),v=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),S=i.getParameter(i.MAX_VARYING_VECTORS),M=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),w=i.getParameter(i.MAX_SAMPLES),b=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:a,textureTypeReadable:o,precision:l,logarithmicDepthBuffer:u,reversedDepthBuffer:d,maxTextures:f,maxVertexTextures:g,maxTextureSize:_,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:v,maxVaryings:S,maxFragmentUniforms:M,maxSamples:w,samples:b}}function Lx(i){let e=this,t=null,n=0,s=!1,r=!1,a=new Wn,o=new Xe,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(d,u){let f=d.length!==0||u||n!==0||s;return s=u,n=d.length,f},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(d,u){t=h(d,u,0)},this.setState=function(d,u,f){let g=d.clippingPlanes,_=d.clipIntersection,m=d.clipShadows,p=i.get(d);if(!s||g===null||g.length===0||r&&!m)r?h(null):l();else{let v=r?0:n,S=v*4,M=p.clippingState||null;c.value=M,M=h(g,u,S,f);for(let w=0;w!==S;++w)M[w]=t[w];p.clippingState=M,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=v}};function l(){c.value!==t&&(c.value=t,c.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function h(d,u,f,g){let _=d!==null?d.length:0,m=null;if(_!==0){if(m=c.value,g!==!0||m===null){let p=f+_*4,v=u.matrixWorldInverse;o.getNormalMatrix(v),(m===null||m.length<p)&&(m=new Float32Array(p));for(let S=0,M=f;S!==_;++S,M+=4)a.copy(d[S]).applyMatrix4(v,o),a.normal.toArray(m,M),m[M+3]=a.constant}c.value=m,c.needsUpdate=!0}return e.numPlanes=_,e.numIntersection=0,m}}var ao=class extends pn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new La(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new vi(5,5,5),r=new Kt({name:"CubemapFromEquirect",uniforms:$s(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Ln,blending:Ws});r.uniforms.tEquirect.value=t;let a=new At(s,r),o=t.minFilter;return t.minFilter===yi&&(t.minFilter=an),new Fr(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,s=!0){let r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,n,s);e.setRenderTarget(r)}},Jf=256,Dx=3,Nx=20,vp=256,yp=16,Ux=3,Fx=new B,Ox=new $e,Fc=class i{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new Fr(1,10,null),this._boxMesh=new At(new vi(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,s=100,r={}){let{size:a=256,position:o=Fx}=r,c=this._renderer;this._setSize(a);let l=this._allocateTarget(),h=this._getSourceTarget(!0);t>0&&(h.texture.mipmapsAutoUpdate=!1);let d=c.autoClear,u=c.autoClearColor,f=c.autoClearDepth,g=c.autoClearStencil,_=e.background;c.autoClear=!0,c.autoClearColor=!0,c.autoClearDepth=!0,c.autoClearStencil=!0,_===null&&(e.background=c.getClearColor(Ox));let m=new Fr(n,s,h);return m.position.copy(o),m.update(c,e),c.autoClear=d,c.autoClearColor=u,c.autoClearDepth=f,c.autoClearStencil=g,e.background=_,t>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(l,t)),this._applyPMREM(l),l}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Qf(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=jf(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(Jf,vu(e))}_fromTexture(e,t){e.mapping===qs||e.mapping===Br?this._setSize(e.image.length===0?Jf:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._textureToCubemap(e),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=Kf(e,!1,!1),n=Math.log2(e)-Dx;for(let s=0;s<=n;s++)t.texture.mipmaps.push({width:e>>s,height:e>>s});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=Kf(t,!0,e)),this._sourceTarget}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(e,t,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=e,r.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),r.update(this._renderer,s),e.viewport.set(0,0,e.width,e.height)}_textureToCubemap(e){let t;e.mapping===qs||e.mapping===Br?(this._cubemapMaterial===null&&(this._cubemapMaterial=Qf()),t=this._cubemapMaterial,t.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=jf()),t=this._equirectMaterial),t.uniforms.envMap.value=e,this._renderCube(this._getSourceTarget(),0,t)}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=Bx(),this._integrationMaterial=zx());let t=this._cubeSize,n=e.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(t/yp);for(let a=0;a<=n;a++){let o=i.lodToRoughness(a,n);if(a>n-Ux)r.roughness.value=o,this._renderCube(e,a,this._integrationMaterial);else{let c=o>0?Math.log2(t)+.5*Math.log2(6/(vp*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=c,this._renderCube(e,a,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=kx());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._renderCube(e,0,n),s.envMap.value=e.texture,this._renderCube(r,0,n)}};function Kf(i,e,t){return new ao(i,{minFilter:yi,generateMipmaps:e,type:Dn,colorSpace:Ma,depthBuffer:t})}function oo(i,e,t){return new Kt({name:i,uniforms:e,vertexShader:it.cube_vert,fragmentShader:t,side:Ln,blending:Ws,depthTest:!1,depthWrite:!1})}function Bx(){return oo("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${vp}u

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
	`)}function zx(){return oo("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:yp}},`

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
	`)}function kx(){return oo("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${Nx}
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
	`)}function jf(){return oo("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Qf(){return oo("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function Vx(i){let e=new WeakMap,t=new WeakMap,n=null;function s(u,f=!1){return u==null?null:f?a(u):r(u)}function r(u){if(u&&u.isTexture){let f=u.mapping;if(f===zr||f===Yl)if(e.has(u)){let g=e.get(u).texture;return o(g,u.mapping)}else{let g=u.image;if(g&&g.height>0){let _=new ao(g.height);return _.fromEquirectangularTexture(i,u),e.set(u,_),u.addEventListener("dispose",l),o(_.texture,u.mapping)}else return null}}return u}function a(u){if(u&&u.isTexture&&u.isPMREMTexture!==!0){let f=u.mapping,g=f===zr||f===Yl,_=f===qs||f===Br;if(g||_){let m=t.get(u),p=m!==void 0?m.texture.pmremVersion:0;if(u.isRenderTargetTexture&&u.pmremVersion!==p)return n===null&&(n=new Fc(i)),m=g?n.fromEquirectangular(u,m):n.fromCubemap(u,m),m.texture.pmremVersion=u.pmremVersion,t.set(u,m),m.texture;if(m!==void 0)return m.texture;{let v=u.image;return g&&v&&v.height>0||_&&v&&c(v)?(n===null&&(n=new Fc(i)),m=g?n.fromEquirectangular(u):n.fromCubemap(u),m.texture.pmremVersion=u.pmremVersion,t.set(u,m),u.addEventListener("dispose",h),m.texture):null}}}return u}function o(u,f){return f===zr?u.mapping=qs:f===Yl&&(u.mapping=Br),u}function c(u){let f=0,g=6;for(let _=0;_<g;_++)u[_]!==void 0&&f++;return f===g}function l(u){let f=u.target;f.removeEventListener("dispose",l);let g=e.get(f);g!==void 0&&(e.delete(f),g.dispose())}function h(u){let f=u.target;f.removeEventListener("dispose",h);let g=t.get(f);g!==void 0&&(t.delete(f),g.dispose())}function d(){e=new WeakMap,t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:d}}function Gx(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s=i.getExtension(n);return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let s=t(n);return s===null&&ma("WebGLRenderer: "+n+" extension not supported."),s}}}function Hx(i,e,t,n){let s={},r=new WeakMap,a=new FinalizationRegistry(g=>delete s[g]);function o(g){c(g.target)}function c(g){g.index!==null&&e.remove(g.index);for(let m in g.attributes)e.remove(g.attributes[m]);g.removeEventListener("dispose",o),delete s[g.id],a.unregister(g);let _=r.get(g);_&&(e.remove(_),r.delete(g)),n.releaseStatesOfGeometry(g),g.isInstancedBufferGeometry===!0&&delete g._maxInstanceCount,t.memory.geometries--}function l(g,_){return s[_.id]!==void 0||(_.addEventListener("dispose",o),s[_.id]=new WeakRef(_),a.register(_,_.id,_),t.memory.geometries++),_}function h(g){let _=g.attributes;for(let m in _)e.update(_[m],i.ARRAY_BUFFER)}function d(g){let _=g.index,m=g.attributes.position,p=0;if(m===void 0)return;let v=_!==null?_.array.length:m.array.length/3-1,S=m.count>=65535?Ca:Ea,M=new S(Math.ceil(v/3)*6,1),w=M.array;if(_!==null){let x=_.array;p=_.version;for(let y=0,E=0;y<v;y+=3){let T=x[y+0],A=x[y+1],I=x[y+2];w[E++]=T,w[E++]=A,w[E++]=A,w[E++]=I,w[E++]=I,w[E++]=T}}else{p=m.version;for(let x=0,y=0;x<v;x+=3){let E=x+0,T=x+1,A=x+2;w[y++]=E,w[y++]=T,w[y++]=T,w[y++]=A,w[y++]=A,w[y++]=E}}M.version=p;let b=r.get(g);b&&e.remove(b),r.set(g,M)}function u(g){let _=r.get(g);if(_){let m=g.index;m!==null&&_.version<m.version&&d(g)}else d(g);return r.get(g)}function f(){for(let g in s){let _=s[g].deref();_!==void 0&&c(_)}}return{get:l,update:h,getWireframeAttribute:u,dispose:f}}function Wx(i,e,t){let n;function s(d){n=d}let r,a;function o(d){r=d.type,a=d.bytesPerElement}function c(d,u){i.drawElements(n,u,r,d*a),t.update(u,n,1)}function l(d,u,f){f!==0&&(i.drawElementsInstanced(n,u,r,d*a,f),t.update(u,n,f))}function h(d,u,f){if(f===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,u,0,r,d,0,f);let _=0;for(let m=0;m<f;m++)_+=u[m];t.update(_,n,1)}this.setMode=s,this.setIndex=o,this.render=c,this.renderInstances=l,this.renderMultiDraw=h}function Xx(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(t.calls++,a){case i.TRIANGLES:t.triangles+=o*(r/3);break;case i.LINES:t.lines+=o*(r/2);break;case i.LINE_STRIP:t.lines+=o*(r-1);break;case i.LINE_LOOP:t.lines+=o*r;break;case i.POINTS:t.points+=o*r;break;default:We("WebGLInfo: Unknown draw mode:",a);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function qx(i,e,t){let n=new WeakMap,s=new xt;function r(a,o,c){let l=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,d=h!==void 0?h.length:0,u=n.get(o);if(u===void 0||u.count!==d){let E=function(){x.dispose(),n.delete(o),o.removeEventListener("dispose",E)};u!==void 0&&u.texture.dispose();let f=o.morphAttributes.position!==void 0,g=o.morphAttributes.normal!==void 0,_=o.morphAttributes.color!==void 0,m=o.morphAttributes.position||[],p=o.morphAttributes.normal||[],v=o.morphAttributes.color||[],S=0;f===!0&&(S=1),g===!0&&(S=2),_===!0&&(S=3);let M=o.attributes.position.count*S,w=1;M>e.maxTextureSize&&(w=Math.ceil(M/e.maxTextureSize),M=e.maxTextureSize);let b=new Float32Array(M*w*4*d),x=new wa(b,M,w,d);x.type=ri,x.needsUpdate=!0;let y=S*4;for(let T=0;T<d;T++){let A=m[T],I=p[T],N=v[T],P=M*w*4*T;for(let O=0;O<A.count;O++){let G=O*y;f===!0&&(s.fromBufferAttribute(A,O),b[P+G+0]=s.x,b[P+G+1]=s.y,b[P+G+2]=s.z,b[P+G+3]=0),g===!0&&(s.fromBufferAttribute(I,O),b[P+G+4]=s.x,b[P+G+5]=s.y,b[P+G+6]=s.z,b[P+G+7]=0),_===!0&&(s.fromBufferAttribute(N,O),b[P+G+8]=s.x,b[P+G+9]=s.y,b[P+G+10]=s.z,b[P+G+11]=N.itemSize===4?s.w:1)}}u={count:d,texture:x,size:new Re(M,w)},n.set(o,u),o.addEventListener("dispose",E)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",a.morphTexture,t);else{let f=0;for(let _=0;_<l.length;_++)f+=l[_];let g=o.morphTargetsRelative?1:1-f;c.getUniforms().setValue(i,"morphTargetBaseInfluence",g),c.getUniforms().setValue(i,"morphTargetInfluences",l)}c.getUniforms().setValue(i,"morphTargetsTexture",u.texture,t),c.getUniforms().setValue(i,"morphTargetsTextureSize",u.size)}return{update:r}}function Yx(i,e,t,n,s){let r=new WeakMap;function a(l){let h=s.render.frame,d=l.geometry,u=e.get(l,d);if(r.get(u)!==h&&(e.update(u),r.set(u,h)),l.isInstancedMesh&&(l.hasEventListener("dispose",c)===!1&&l.addEventListener("dispose",c),r.get(l)!==h&&(t.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,i.ARRAY_BUFFER),r.set(l,h))),l.isSkinnedMesh){let f=l.skeleton;r.get(f)!==h&&(f.update(),r.set(f,h))}return u}function o(){r=new WeakMap}function c(l){let h=l.target;h.removeEventListener("dispose",c),n.releaseStatesOfObject(h),t.remove(h.instanceMatrix),h.instanceColor!==null&&t.remove(h.instanceColor)}return{update:a,dispose:o}}var $x={[Qh]:"LINEAR_TONE_MAPPING",[eu]:"REINHARD_TONE_MAPPING",[tu]:"CINEON_TONE_MAPPING",[nu]:"ACES_FILMIC_TONE_MAPPING",[su]:"AGX_TONE_MAPPING",[ru]:"NEUTRAL_TONE_MAPPING",[iu]:"CUSTOM_TONE_MAPPING"};function Zx(i,e,t,n,s,r){let a=new pn(e,t,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,c=null,l=null,h=new Tt;h.setAttribute("position",new Ke([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new Ke([0,2,0,0,2,0],2));let d=new Il({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),u=new At(h,d),f=new $a(-1,1,1,-1,0,1),g=null,_=null,m=!1,p,v=null,S=[],M=!1;this.setSize=function(w,b){a.setSize(w,b),o!==null&&o.setSize(w,b),c!==null&&c.setSize(w,b);for(let x=0;x<S.length;x++){let y=S[x];y.setSize&&y.setSize(w,b)}},this.setEffects=function(w){S=w,M=S.length>0&&S[0].isRenderPass===!0;let b=a.width,x=a.height;S.length>0&&o===null&&(o=new pn(b,x,{type:Dn,depthBuffer:!1,stencilBuffer:!1}),c=new pn(b,x,{type:Dn,depthBuffer:!1,stencilBuffer:!1}));let y=s===!0&&S.some(E=>E.needsDepthTexture===!0);y!==(a.depthTexture!==null)&&(y===!0&&l===null&&(l=new _i(b,x),r===!0&&(l.format=es,l.type=Ys)),a.dispose(),a.depthTexture=y?l:null,a.resolveDepthBuffer=y,a.storeMultisampledDepthBuffer=y);for(let E=0;E<S.length;E++){let T=S[E];T.setSize&&T.setSize(b,x),y&&T.needsDepthTexture===!0&&T.setDepthTexture&&T.setDepthTexture(l)}},this.begin=function(w,b){if(m||w.toneMapping===Pi&&S.length===0)return!1;if(v=b,b!==null){let x=b.width,y=b.height;(a.width!==x||a.height!==y)&&this.setSize(x,y)}return M===!1&&w.setRenderTarget(a),p=w.toneMapping,w.toneMapping=Pi,!0},this.hasRenderPass=function(){return M},this.end=function(w,b){w.toneMapping=p,m=!0;let x=a,y=o;for(let E=0;E<S.length;E++){let T=S[E];T.enabled!==!1&&(T.render(w,y,x,b),T.needsSwap!==!1&&(x=y,y=y===o?c:o))}if(g!==w.outputColorSpace||_!==w.toneMapping){g=w.outputColorSpace,_=w.toneMapping,d.defines={},pt.getTransfer(g)===wt&&(d.defines.SRGB_TRANSFER="");let E=$x[_];E&&(d.defines[E]=""),d.needsUpdate=!0}d.uniforms.tDiffuse.value=x.texture,w.setRenderTarget(v),w.render(u,f),v=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),c!==null&&c.dispose(),h.dispose(),d.dispose()}}var Mp=new Tn,Sp=new _i(1,1),bp=new Na(1),wp=new wa,Tp=new gl,Ap=new La,ep=[],tp=[],np=new Float32Array(16),ip=new Float32Array(9),sp=new Float32Array(4);function Hr(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,r=ep[s];if(r===void 0&&(r=new Float32Array(s),ep[s]=r),e!==0){n.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,i[a].toArray(r,o)}return r}function on(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function ln(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function Bc(i,e){let t=tp[e];t===void 0&&(t=new Int32Array(e),tp[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function Jx(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function Kx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(on(t,e))return;i.uniform2fv(this.addr,e),ln(t,e)}}function jx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(on(t,e))return;i.uniform3fv(this.addr,e),ln(t,e)}}function Qx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(on(t,e))return;i.uniform4fv(this.addr,e),ln(t,e)}}function e_(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(on(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),ln(t,e)}else{if(on(t,n))return;sp.set(n),i.uniformMatrix2fv(this.addr,!1,sp),ln(t,n)}}function t_(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(on(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),ln(t,e)}else{if(on(t,n))return;ip.set(n),i.uniformMatrix3fv(this.addr,!1,ip),ln(t,n)}}function n_(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(on(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),ln(t,e)}else{if(on(t,n))return;np.set(n),i.uniformMatrix4fv(this.addr,!1,np),ln(t,n)}}function i_(i,e){let t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function s_(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(on(t,e))return;i.uniform2iv(this.addr,e),ln(t,e)}}function r_(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(on(t,e))return;i.uniform3iv(this.addr,e),ln(t,e)}}function a_(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(on(t,e))return;i.uniform4iv(this.addr,e),ln(t,e)}}function o_(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function l_(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(on(t,e))return;i.uniform2uiv(this.addr,e),ln(t,e)}}function c_(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(on(t,e))return;i.uniform3uiv(this.addr,e),ln(t,e)}}function h_(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(on(t,e))return;i.uniform4uiv(this.addr,e),ln(t,e)}}function zc(i){return i.version===0&&(i.compareFunction=mu,i.needsUpdate=!0),i}function u_(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=zc(Sp):r=Mp,t.setTexture2D(e||r,s)}function d_(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||Tp,s)}function f_(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=zc(bp):r=Ap,t.setTextureCube(e||r,s)}function p_(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||wp,s)}function m_(i){switch(i){case 5126:return Jx;case 35664:return Kx;case 35665:return jx;case 35666:return Qx;case 35674:return e_;case 35675:return t_;case 35676:return n_;case 5124:case 35670:return i_;case 35667:case 35671:return s_;case 35668:case 35672:return r_;case 35669:case 35673:return a_;case 5125:return o_;case 36294:return l_;case 36295:return c_;case 36296:return h_;case 35678:case 36198:case 36298:case 36306:case 35682:return u_;case 35679:case 36299:case 36307:return d_;case 35680:case 36300:case 36308:case 36293:return f_;case 36289:case 36303:case 36311:case 36292:return p_}}function g_(i,e){i.uniform1fv(this.addr,e)}function x_(i,e){let t=Hr(e,this.size,2);i.uniform2fv(this.addr,t)}function __(i,e){let t=Hr(e,this.size,3);i.uniform3fv(this.addr,t)}function v_(i,e){let t=Hr(e,this.size,4);i.uniform4fv(this.addr,t)}function y_(i,e){let t=Hr(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function M_(i,e){let t=Hr(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function S_(i,e){let t=Hr(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function b_(i,e){i.uniform1iv(this.addr,e)}function w_(i,e){i.uniform2iv(this.addr,e)}function T_(i,e){i.uniform3iv(this.addr,e)}function A_(i,e){i.uniform4iv(this.addr,e)}function E_(i,e){i.uniform1uiv(this.addr,e)}function C_(i,e){i.uniform2uiv(this.addr,e)}function R_(i,e){i.uniform3uiv(this.addr,e)}function P_(i,e){i.uniform4uiv(this.addr,e)}function I_(i,e,t){let n=this.cache,s=e.length,r=Bc(t,s);on(n,r)||(i.uniform1iv(this.addr,r),ln(n,r));let a;this.type===i.SAMPLER_2D_SHADOW?a=zc(Sp):a=Mp;for(let o=0;o!==s;++o)t.setTexture2D(e[o]||a,r[o])}function L_(i,e,t){let n=this.cache,s=e.length,r=Bc(t,s);on(n,r)||(i.uniform1iv(this.addr,r),ln(n,r));for(let a=0;a!==s;++a)t.setTexture3D(e[a]||Tp,r[a])}function D_(i,e,t){let n=this.cache,s=e.length,r=Bc(t,s);on(n,r)||(i.uniform1iv(this.addr,r),ln(n,r));let a;this.type===i.SAMPLER_CUBE_SHADOW?a=zc(bp):a=Ap;for(let o=0;o!==s;++o)t.setTextureCube(e[o]||a,r[o])}function N_(i,e,t){let n=this.cache,s=e.length,r=Bc(t,s);on(n,r)||(i.uniform1iv(this.addr,r),ln(n,r));for(let a=0;a!==s;++a)t.setTexture2DArray(e[a]||wp,r[a])}function U_(i){switch(i){case 5126:return g_;case 35664:return x_;case 35665:return __;case 35666:return v_;case 35674:return y_;case 35675:return M_;case 35676:return S_;case 5124:case 35670:return b_;case 35667:case 35671:return w_;case 35668:case 35672:return T_;case 35669:case 35673:return A_;case 5125:return E_;case 36294:return C_;case 36295:return R_;case 36296:return P_;case 35678:case 36198:case 36298:case 36306:case 35682:return I_;case 35679:case 36299:case 36307:return L_;case 35680:case 36300:case 36308:case 36293:return D_;case 36289:case 36303:case 36311:case 36292:return N_}}var Uu=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=m_(t.type)}},Fu=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=U_(t.type)}},Ou=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(e,t[o.id],n)}}},Du=/(\w+)(\])?(\[|\.)?/g;function rp(i,e){i.seq.push(e),i.map[e.id]=e}function F_(i,e,t){let n=i.name,s=n.length;for(Du.lastIndex=0;;){let r=Du.exec(n),a=Du.lastIndex,o=r[1],c=r[2]==="]",l=r[3];if(c&&(o=o|0),l===void 0||l==="["&&a+2===s){rp(t,l===void 0?new Uu(o,i,e):new Fu(o,i,e));break}else{let d=t.map[o];d===void 0&&(d=new Ou(o),rp(t,d)),t=d}}}var Gr=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let o=e.getActiveUniform(t,a),c=e.getUniformLocation(t,o.name);F_(o,c,this)}let s=[],r=[];for(let a of this.seq)a.type===e.SAMPLER_2D_SHADOW||a.type===e.SAMPLER_CUBE_SHADOW||a.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(e,t,n,s){let r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,a=t.length;r!==a;++r){let o=t[r],c=n[o.id];c.needsUpdate!==!1&&o.setValue(e,c.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,r=e.length;s!==r;++s){let a=e[s];a.id in t&&n.push(a)}return n}};function ap(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var O_=37297,B_=0;function z_(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return n.join(`
`)}var op=new Xe;function k_(i){pt._getMatrix(op,pt.workingColorSpace,i);let e=`mat3( ${op.elements.map(t=>t.toFixed(4))} )`;switch(pt.getTransfer(i)){case Sa:return[e,"LinearTransferOETF"];case wt:return[e,"sRGBTransferOETF"];default:return Be("WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function lp(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),r=(i.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return t.toUpperCase()+`

`+r+`

`+z_(i.getShaderSource(e),o)}else return r}function V_(i,e){let t=k_(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var G_={[Qh]:"Linear",[eu]:"Reinhard",[tu]:"Cineon",[nu]:"ACESFilmic",[su]:"AgX",[ru]:"Neutral",[iu]:"Custom"};function H_(i,e){let t=G_[e];return t===void 0?(Be("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var Uc=new B;function W_(){pt.getLuminanceCoefficients(Uc);let i=Uc.x.toFixed(4),e=Uc.y.toFixed(4),t=Uc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function X_(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(ro).join(`
`)}function q_(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function Y_(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(e,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),t[a]={type:r.type,location:i.getAttribLocation(e,a),locationSize:o}}return t}function ro(i){return i!==""}function cp(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function hp(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var $_=/^[ \t]*#include +<([\w\d./]+)>/gm;function Bu(i){return i.replace($_,Z_)}function Z_(i,e){let t=it[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return Bu(t)}var J_=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function up(i){return i.replace(J_,K_)}function K_(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function dp(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}var j_={[Hs]:"SHADOWMAP_TYPE_PCF",[Or]:"SHADOWMAP_TYPE_VSM"};function Q_(i){return j_[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var ev={[Br]:"ENVMAP_MODE_REFRACTION"};function tv(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":ev[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var nv={[ql]:"ENVMAP_BLENDING_MULTIPLY",[Lf]:"ENVMAP_BLENDING_MIX",[Df]:"ENVMAP_BLENDING_ADD"};function iv(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":nv[i.combine]||"ENVMAP_BLENDING_NONE"}function sv(i,e,t,n){let s=i.getContext(),r=t.defines,a=t.vertexShader,o=t.fragmentShader,c=Q_(t),l=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=tv(t),d=iv(t),u=X_(t),f=q_(r),g=s.createProgram(),_,m,p=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(_=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f].filter(ro).join(`
`),_.length>0&&(_+=`
`),m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f].filter(ro).join(`
`),m.length>0&&(m+=`
`)):(_=[dp(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(ro).join(`
`),m=[dp(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+h:"",t.envMap?"#define "+d:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Pi?"#define TONE_MAPPING":"",t.toneMapping!==Pi?it.tonemapping_pars_fragment:"",t.toneMapping!==Pi?H_("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",it.colorspace_pars_fragment,V_("linearToOutputTexel",t.outputColorSpace),W_(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(ro).join(`
`)),a=Bu(a),a=cp(a,t),a=hp(a,t),o=Bu(o),o=cp(o,t),o=hp(o,t),a=up(a),o=up(o),t.isRawShaderMaterial!==!0&&(p=`#version 300 es
`,_=[u,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+_,m=["#define varying in",t.glslVersion===xu?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===xu?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let v=p+_+a,S=p+m+o,M=ap(s,s.VERTEX_SHADER,v),w=ap(s,s.FRAGMENT_SHADER,S);s.attachShader(g,M),s.attachShader(g,w),t.index0AttributeName!==void 0?s.bindAttribLocation(g,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(g,0,"position"),s.linkProgram(g);function b(T){if(i.debug.checkShaderErrors){let A=s.getProgramInfoLog(g)||"",I=s.getShaderInfoLog(M)||"",N=s.getShaderInfoLog(w)||"",P=A.trim(),O=I.trim(),G=N.trim(),U=!0,ne=!0;if(s.getProgramParameter(g,s.LINK_STATUS)===!1)if(U=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,g,M,w);else{let q=lp(s,M,"vertex"),W=lp(s,w,"fragment");We("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(g,s.VALIDATE_STATUS)+`

Material Name: `+T.name+`
Material Type: `+T.type+`

Program Info Log: `+P+`
`+q+`
`+W)}else P!==""?Be("WebGLProgram: Program Info Log:",P):(O===""||G==="")&&(ne=!1);ne&&(T.diagnostics={runnable:U,programLog:P,vertexShader:{log:O,prefix:_},fragmentShader:{log:G,prefix:m}})}s.deleteShader(M),s.deleteShader(w),x=new Gr(s,g),y=Y_(s,g)}let x;this.getUniforms=function(){return x===void 0&&b(this),x};let y;this.getAttributes=function(){return y===void 0&&b(this),y};let E=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return E===!1&&(E=s.getProgramParameter(g,O_)),E},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(g),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=B_++,this.cacheKey=e,this.usedTimes=1,this.program=g,this.vertexShader=M,this.fragmentShader=w,this}var rv=0,zu=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new ku(e),t.set(e,n)),n}},ku=class{constructor(e){this.id=rv++,this.code=e,this.usedTimes=0}};function av(i){return i===Ms||i===eo||i===to}function ov(i,e,t,n,s,r){let a=new Ta,o=new zu,c=new Set,l=[],h=new Map,d=n.logarithmicDepthBuffer,u={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function f(x){return c.add(x),x===0?"uv":`uv${x}`}function g(x,y,E,T,A,I){let N=T.fog,P=A.geometry,O=x.isMeshStandardMaterial||x.isMeshLambertMaterial||x.isMeshPhongMaterial?T.environment:null,G=x.isMeshStandardMaterial||x.isMeshLambertMaterial&&!x.envMap||x.isMeshPhongMaterial&&!x.envMap,U=e.get(x.envMap||O,G),ne=u[x.type],q=n.precision;x.precision!==null&&(q=n.getMaxPrecision(x.precision),q!==x.precision&&Be("WebGLProgram.getParameters:",x.precision,"not supported, using",q,"instead."));let W=P.morphAttributes.position||P.morphAttributes.normal||P.morphAttributes.color,L=W!==void 0?W.length:0,k=0;P.morphAttributes.position!==void 0&&(k=1),P.morphAttributes.normal!==void 0&&(k=2),P.morphAttributes.color!==void 0&&(k=3);let ie,V,ee,Y;if(ne){let Pe=Li[ne];ie=Pe.vertexShader,V=Pe.fragmentShader}else{ie=x.vertexShader,V=x.fragmentShader;let Pe=o.getVertexShaderStage(x),Rt=o.getFragmentShaderStage(x);o.update(x,Pe,Rt),ee=Pe.id,Y=Rt.id}let Z=i.getRenderTarget(),X=i.state.buffers.depth.getReversed(),Q=A.isInstancedMesh===!0,de=A.isBatchedMesh===!0,he=!!x.map,ue=!!x.matcap,le=!!U,ge=le&&U.isPMREMTexture===!0,ze=!!x.aoMap,Qe=!!x.lightMap,bt=!!x.bumpMap&&x.wireframe===!1,He=!!x.normalMap,qt=!!x.displacementMap,It=!!x.emissiveMap,sn=!!x.metalnessMap,rn=!!x.roughnessMap,en=x.anisotropy>0,H=x.clearcoat>0,On=x.diffuseRoughness>0,Bt=x.dispersion>0,Nt=x.retroreflectivity>0,Se=x.iridescence>0,Zt=x.sheen>0,ke=x.transmission>0,Ye=en&&!!x.anisotropyMap,D=H&&!!x.clearcoatMap,C=H&&!!x.clearcoatNormalMap,K=H&&!!x.clearcoatRoughnessMap,fe=On&&!!x.diffuseRoughnessMap,ce=Se&&!!x.iridescenceMap,_e=Se&&!!x.iridescenceThicknessMap,we=Zt&&!!x.sheenColorMap,re=Zt&&!!x.sheenRoughnessMap,ae=!!x.specularMap,ye=!!x.specularColorMap,F=!!x.specularIntensityMap,oe=ke&&!!x.transmissionMap,se=ke&&!!x.thicknessMap,Me=!!x.gradientMap,xe=!!x.alphaMap,ve=x.alphaTest>0,Fe=!!x.alphaHash,nt=!!x.extensions,me=Pi;x.toneMapped&&(Z===null||Z.isXRRenderTarget===!0)&&(me=i.toneMapping);let Oe=ge?U.isCompressedCubeTexture?U.image[0].mipmaps:U.mipmaps:null,et={shaderID:ne,shaderType:x.type,shaderName:x.name,vertexShader:ie,fragmentShader:V,defines:x.defines,customVertexShaderID:ee,customFragmentShaderID:Y,isRawShaderMaterial:x.isRawShaderMaterial===!0,glslVersion:x.glslVersion,precision:q,batching:de,batchingColor:de&&A._colorsTexture!==null,instancing:Q,instancingColor:Q&&A.instanceColor!==null,instancingMorph:Q&&A.morphTexture!==null,outputColorSpace:Z===null?i.outputColorSpace:Z.isXRRenderTarget===!0?Z.texture.colorSpace:pt.workingColorSpace,alphaToCoverage:!!x.alphaToCoverage,map:he,matcap:ue,envMap:le,envMapMode:le&&U.mapping,envMapPMREM:ge,envMapMaxLod:ge?Oe.length-1:null,envMapSize:ge?Oe[0].width:null,aoMap:ze,lightMap:Qe,bumpMap:bt,normalMap:He,displacementMap:qt,emissiveMap:It,normalMapObjectSpace:He&&x.normalMapType===Ff,normalMapTangentSpace:He&&x.normalMapType===no,packedNormalMap:He&&x.normalMapType===no&&av(x.normalMap.format),metalnessMap:sn,roughnessMap:rn,anisotropy:en,anisotropyMap:Ye,clearcoat:H,clearcoatMap:D,clearcoatNormalMap:C,clearcoatRoughnessMap:K,diffuseRoughness:On,diffuseRoughnessMap:fe,dispersion:Bt,retroreflection:Nt,iridescence:Se,iridescenceMap:ce,iridescenceThicknessMap:_e,sheen:Zt,sheenColorMap:we,sheenRoughnessMap:re,specularMap:ae,specularColorMap:ye,specularIntensityMap:F,transmission:ke,transmissionMap:oe,thicknessMap:se,gradientMap:Me,opaque:x.transparent===!1&&x.blending===ys&&x.alphaToCoverage===!1,alphaMap:xe,alphaTest:ve,alphaHash:Fe,combine:x.combine,mapUv:he&&f(x.map.channel),aoMapUv:ze&&f(x.aoMap.channel),lightMapUv:Qe&&f(x.lightMap.channel),bumpMapUv:bt&&f(x.bumpMap.channel),normalMapUv:He&&f(x.normalMap.channel),displacementMapUv:qt&&f(x.displacementMap.channel),emissiveMapUv:It&&f(x.emissiveMap.channel),metalnessMapUv:sn&&f(x.metalnessMap.channel),roughnessMapUv:rn&&f(x.roughnessMap.channel),anisotropyMapUv:Ye&&f(x.anisotropyMap.channel),clearcoatMapUv:D&&f(x.clearcoatMap.channel),clearcoatNormalMapUv:C&&f(x.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:K&&f(x.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:fe&&f(x.diffuseRoughnessMap.channel),iridescenceMapUv:ce&&f(x.iridescenceMap.channel),iridescenceThicknessMapUv:_e&&f(x.iridescenceThicknessMap.channel),sheenColorMapUv:we&&f(x.sheenColorMap.channel),sheenRoughnessMapUv:re&&f(x.sheenRoughnessMap.channel),specularMapUv:ae&&f(x.specularMap.channel),specularColorMapUv:ye&&f(x.specularColorMap.channel),specularIntensityMapUv:F&&f(x.specularIntensityMap.channel),transmissionMapUv:oe&&f(x.transmissionMap.channel),thicknessMapUv:se&&f(x.thicknessMap.channel),alphaMapUv:xe&&f(x.alphaMap.channel),vertexTangents:!!P.attributes.tangent&&(He||en),vertexNormals:!!P.attributes.normal,vertexColors:x.vertexColors,vertexAlphas:x.vertexColors===!0&&!!P.attributes.color&&P.attributes.color.itemSize===4,pointsUvs:A.isPoints===!0&&!!P.attributes.uv&&(he||xe),fog:!!N,useFog:x.fog===!0,fogExp2:!!N&&N.isFogExp2,flatShading:x.wireframe===!1&&(x.flatShading===!0||P.attributes.normal===void 0&&He===!1&&(x.isMeshLambertMaterial||x.isMeshPhongMaterial||x.isMeshStandardMaterial||x.isMeshPhysicalMaterial)),sizeAttenuation:x.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:X,skinning:A.isSkinnedMesh===!0,hasPositionAttribute:P.attributes.position!==void 0,morphTargets:P.morphAttributes.position!==void 0,morphNormals:P.morphAttributes.normal!==void 0,morphColors:P.morphAttributes.color!==void 0,morphTargetsCount:L,morphTextureStride:k,numSunLights:y.sun.length,numDirLights:y.directional.length,numPointLights:y.point.length,numSpotLights:y.spot.length,numSpotLightMaps:y.spotLightMap.length,numRectAreaLights:y.rectArea.length,numHemiLights:y.hemi.length,numSunLightShadows:y.sunShadowMap.length,numDirLightShadows:y.directionalShadowMap.length,numPointLightShadows:y.pointShadowMap.length,numSpotLightShadows:y.spotShadowMap.length,numSpotLightShadowsWithMaps:y.numSpotLightShadowsWithMaps,numLightProbes:y.numLightProbes,numLightProbeGrids:I.filter(Pe=>Pe.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:x.dithering,shadowMapEnabled:i.shadowMap.enabled&&E.length>0,shadowMapType:i.shadowMap.type,toneMapping:me,decodeVideoTexture:he&&x.map.isVideoTexture===!0&&pt.getTransfer(x.map.colorSpace)===wt,decodeVideoTextureEmissive:It&&x.emissiveMap.isVideoTexture===!0&&pt.getTransfer(x.emissiveMap.colorSpace)===wt,premultipliedAlpha:x.premultipliedAlpha,doubleSided:x.side===mn,flipSided:x.side===Ln,useDepthPacking:x.depthPacking>=0,depthPacking:x.depthPacking||0,index0AttributeName:x.index0AttributeName,extensionClipCullDistance:nt&&x.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(nt&&x.extensions.multiDraw===!0||de)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:x.customProgramCacheKey()};return et.vertexUv1s=c.has(1),et.vertexUv2s=c.has(2),et.vertexUv3s=c.has(3),c.clear(),et}function _(x){let y=[];if(x.shaderID?y.push(x.shaderID):(y.push(x.customVertexShaderID),y.push(x.customFragmentShaderID)),x.defines!==void 0)for(let E in x.defines)y.push(E),y.push(x.defines[E]);return x.isRawShaderMaterial===!1&&(m(y,x),p(y,x),y.push(i.outputColorSpace)),y.push(x.customProgramCacheKey),y.join()}function m(x,y){x.push(y.precision),x.push(y.outputColorSpace),x.push(y.envMapMode),x.push(y.envMapPMREM),x.push(y.envMapMaxLod),x.push(y.envMapSize),x.push(y.mapUv),x.push(y.alphaMapUv),x.push(y.lightMapUv),x.push(y.aoMapUv),x.push(y.bumpMapUv),x.push(y.normalMapUv),x.push(y.displacementMapUv),x.push(y.emissiveMapUv),x.push(y.metalnessMapUv),x.push(y.roughnessMapUv),x.push(y.anisotropyMapUv),x.push(y.clearcoatMapUv),x.push(y.clearcoatNormalMapUv),x.push(y.clearcoatRoughnessMapUv),x.push(y.diffuseRoughnessMapUv),x.push(y.iridescenceMapUv),x.push(y.iridescenceThicknessMapUv),x.push(y.sheenColorMapUv),x.push(y.sheenRoughnessMapUv),x.push(y.specularMapUv),x.push(y.specularColorMapUv),x.push(y.specularIntensityMapUv),x.push(y.transmissionMapUv),x.push(y.thicknessMapUv),x.push(y.combine),x.push(y.fogExp2),x.push(y.sizeAttenuation),x.push(y.morphTargetsCount),x.push(y.numSunLights),x.push(y.numDirLights),x.push(y.numPointLights),x.push(y.numSpotLights),x.push(y.numSpotLightMaps),x.push(y.numHemiLights),x.push(y.numRectAreaLights),x.push(y.numSunLightShadows),x.push(y.numDirLightShadows),x.push(y.numPointLightShadows),x.push(y.numSpotLightShadows),x.push(y.numSpotLightShadowsWithMaps),x.push(y.numLightProbes),x.push(y.numLightProbeGrids),x.push(y.shadowMapType),x.push(y.toneMapping),x.push(y.numClippingPlanes),x.push(y.numClipIntersection),x.push(y.depthPacking)}function p(x,y){a.disableAll(),y.instancing&&a.enable(0),y.instancingColor&&a.enable(1),y.instancingMorph&&a.enable(2),y.matcap&&a.enable(3),y.envMap&&a.enable(4),y.normalMapObjectSpace&&a.enable(5),y.normalMapTangentSpace&&a.enable(6),y.clearcoat&&a.enable(7),y.iridescence&&a.enable(8),y.alphaTest&&a.enable(9),y.vertexColors&&a.enable(10),y.vertexAlphas&&a.enable(11),y.vertexUv1s&&a.enable(12),y.vertexUv2s&&a.enable(13),y.vertexUv3s&&a.enable(14),y.vertexTangents&&a.enable(15),y.anisotropy&&a.enable(16),y.alphaHash&&a.enable(17),y.batching&&a.enable(18),y.dispersion&&a.enable(19),y.retroreflection&&a.enable(24),y.diffuseRoughness&&a.enable(25),y.batchingColor&&a.enable(20),y.gradientMap&&a.enable(21),y.packedNormalMap&&a.enable(22),y.vertexNormals&&a.enable(23),x.push(a.mask),a.disableAll(),y.fog&&a.enable(0),y.useFog&&a.enable(1),y.flatShading&&a.enable(2),y.logarithmicDepthBuffer&&a.enable(3),y.reversedDepthBuffer&&a.enable(4),y.skinning&&a.enable(5),y.morphTargets&&a.enable(6),y.morphNormals&&a.enable(7),y.morphColors&&a.enable(8),y.premultipliedAlpha&&a.enable(9),y.shadowMapEnabled&&a.enable(10),y.doubleSided&&a.enable(11),y.flipSided&&a.enable(12),y.useDepthPacking&&a.enable(13),y.dithering&&a.enable(14),y.transmission&&a.enable(15),y.sheen&&a.enable(16),y.opaque&&a.enable(17),y.pointsUvs&&a.enable(18),y.decodeVideoTexture&&a.enable(19),y.decodeVideoTextureEmissive&&a.enable(20),y.alphaToCoverage&&a.enable(21),y.numLightProbeGrids>0&&a.enable(22),y.hasPositionAttribute&&a.enable(23),x.push(a.mask)}function v(x){let y=u[x.type],E;if(y){let T=Li[y];E=Vr.clone(T.uniforms)}else E=x.uniforms;return E}function S(x,y){let E=h.get(y);return E!==void 0?++E.usedTimes:(E=new sv(i,y,x,s),l.push(E),h.set(y,E)),E}function M(x){if(--x.usedTimes===0){let y=l.indexOf(x);l[y]=l[l.length-1],l.pop(),h.delete(x.cacheKey),x.destroy()}}function w(x){o.remove(x)}function b(){o.dispose()}return{getParameters:g,getProgramCacheKey:_,getUniforms:v,acquireProgram:S,releaseProgram:M,releaseShaderCache:w,programs:l,dispose:b}}function lv(){let i=new WeakMap;function e(a){return i.has(a)}function t(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,c){i.get(a)[o]=c}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function cv(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.materialVariant!==e.materialVariant?i.materialVariant-e.materialVariant:i.z!==e.z?i.z-e.z:i.id-e.id}function fp(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function pp(){let i=[],e=0,t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function a(u){let f=0;return u.isInstancedMesh&&(f+=2),u.isSkinnedMesh&&(f+=1),f}function o(u,f,g,_,m,p){let v=i[e];return v===void 0?(v={id:u.id,object:u,geometry:f,material:g,materialVariant:a(u),groupOrder:_,renderOrder:u.renderOrder,z:m,group:p},i[e]=v):(v.id=u.id,v.object=u,v.geometry=f,v.material=g,v.materialVariant=a(u),v.groupOrder=_,v.renderOrder=u.renderOrder,v.z=m,v.group=p),e++,v}function c(u,f,g,_,m,p,v){v.reversedDepth===!0&&(m=-m);let S=o(u,f,g,_,m,p);g.transmission>0?n.push(S):g.transparent===!0?s.push(S):t.push(S)}function l(u,f,g,_,m,p){let v=o(u,f,g,_,m,p);g.transmission>0?n.unshift(v):g.transparent===!0?s.unshift(v):t.unshift(v)}function h(u,f){t.length>1&&t.sort(u||cv),n.length>1&&n.sort(f||fp),s.length>1&&s.sort(f||fp)}function d(){for(let u=e,f=i.length;u<f;u++){let g=i[u];if(g.id===null)break;g.id=null,g.object=null,g.geometry=null,g.material=null,g.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:c,unshift:l,finish:d,sort:h}}function hv(){let i=new WeakMap;function e(n,s){let r=i.get(n),a;return r===void 0?(a=new pp,i.set(n,[a])):s>=r.length?(a=new pp,r.push(a)):a=r[s],a}function t(){i=new WeakMap}return{get:e,dispose:t}}function uv(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new B,color:new $e};break;case"SpotLight":t={position:new B,direction:new B,color:new $e,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new B,color:new $e,distance:0,decay:0};break;case"HemisphereLight":t={direction:new B,skyColor:new $e,groundColor:new $e};break;case"RectAreaLight":t={color:new $e,position:new B,halfWidth:new B,halfHeight:new B};break}return i[e.id]=t,t}}}function dv(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Re};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Re};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Re,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var fv=0;function pv(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function mv(i){let e=new uv,t=dv(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new B);let s=new B,r=new lt,a=new lt;function o(l){let h=0,d=0,u=0;for(let I=0;I<9;I++)n.probe[I].set(0,0,0);let f=0,g=0,_=0,m=0,p=0,v=0,S=0,M=0,w=0,b=0,x=0,y=0,E=0,T=0;l.sort(pv);for(let I=0,N=l.length;I<N;I++){let P=l[I],O=P.color,G=P.intensity,U=P.distance,ne=null;if(P.shadow&&P.shadow.map&&(P.shadow.map.texture.format===Ms?ne=P.shadow.map.texture:ne=P.shadow.map.depthTexture||P.shadow.map.texture),P.isAmbientLight)h+=O.r*G,d+=O.g*G,u+=O.b*G;else if(P.isLightProbe){for(let q=0;q<9;q++)n.probe[q].addScaledVector(P.sh.coefficients[q],G);T++}else if(P.isSunLight){let q=e.get(P);if(q.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){let W=P.shadow,L=t.get(P);L.shadowIntensity=W.intensity,L.shadowBias=W.bias,L.shadowNormalBias=W.normalBias,L.shadowRadius=W.radius,L.shadowMapSize.copy(W.mapSize).multiply(W.getFrameExtents()),n.sunShadow[g]=L,n.sunShadowMap[g]=ne;let k=W.getViewportCount();for(let ie=0;ie<k;ie++)n.sunShadowMatrix[_+ie]=W.getMatrix(ie),n.sunShadowCascade[_+ie]=W._cascadeData[ie];_+=k,g++}n.sun[f]=q,f++}else if(P.isDirectionalLight){let q=e.get(P);if(q.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){let W=P.shadow,L=t.get(P);L.shadowIntensity=W.intensity,L.shadowBias=W.bias,L.shadowNormalBias=W.normalBias,L.shadowRadius=W.radius,L.shadowMapSize=W.mapSize,n.directionalShadow[m]=L,n.directionalShadowMap[m]=ne,n.directionalShadowMatrix[m]=P.shadow.matrix,w++}n.directional[m]=q,m++}else if(P.isSpotLight){let q=e.get(P);q.position.setFromMatrixPosition(P.matrixWorld),q.color.copy(O).multiplyScalar(G),q.distance=U,q.coneCos=Math.cos(P.angle),q.penumbraCos=Math.cos(P.angle*(1-P.penumbra)),q.decay=P.decay,n.spot[v]=q;let W=P.shadow;if(P.map&&(n.spotLightMap[y]=P.map,y++,W.updateMatrices(P),P.castShadow&&E++),n.spotLightMatrix[v]=W.matrix,P.castShadow){let L=t.get(P);L.shadowIntensity=W.intensity,L.shadowBias=W.bias,L.shadowNormalBias=W.normalBias,L.shadowRadius=W.radius,L.shadowMapSize=W.mapSize,n.spotShadow[v]=L,n.spotShadowMap[v]=ne,x++}v++}else if(P.isRectAreaLight){let q=e.get(P);q.color.copy(O).multiplyScalar(G),q.halfWidth.set(P.width*.5,0,0),q.halfHeight.set(0,P.height*.5,0),n.rectArea[S]=q,S++}else if(P.isPointLight){let q=e.get(P);if(q.color.copy(P.color).multiplyScalar(P.intensity),q.distance=P.distance,q.decay=P.decay,P.castShadow){let W=P.shadow,L=t.get(P);L.shadowIntensity=W.intensity,L.shadowBias=W.bias,L.shadowNormalBias=W.normalBias,L.shadowRadius=W.radius,L.shadowMapSize=W.mapSize,L.shadowCameraNear=W.camera.near,L.shadowCameraFar=W.camera.far,n.pointShadow[p]=L,n.pointShadowMap[p]=ne,n.pointShadowMatrix[p]=P.shadow.matrix,b++}n.point[p]=q,p++}else if(P.isHemisphereLight){let q=e.get(P);q.skyColor.copy(P.color).multiplyScalar(G),q.groundColor.copy(P.groundColor).multiplyScalar(G),n.hemi[M]=q,M++}}S>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Ee.LTC_FLOAT_1,n.rectAreaLTC2=Ee.LTC_FLOAT_2):(n.rectAreaLTC1=Ee.LTC_HALF_1,n.rectAreaLTC2=Ee.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=d,n.ambient[2]=u;let A=n.hash;(A.sunLength!==f||A.directionalLength!==m||A.pointLength!==p||A.spotLength!==v||A.rectAreaLength!==S||A.hemiLength!==M||A.numSunShadows!==g||A.numDirectionalShadows!==w||A.numPointShadows!==b||A.numSpotShadows!==x||A.numSpotMaps!==y||A.numLightProbes!==T)&&(n.sun.length=f,n.directional.length=m,n.spot.length=v,n.rectArea.length=S,n.point.length=p,n.hemi.length=M,n.sunShadow.length=g,n.sunShadowMap.length=g,n.sunShadowMatrix.length=_,n.sunShadowCascade.length=_,n.directionalShadow.length=w,n.directionalShadowMap.length=w,n.directionalShadowMatrix.length=w,n.pointShadow.length=b,n.pointShadowMap.length=b,n.pointShadowMatrix.length=b,n.spotShadow.length=x,n.spotShadowMap.length=x,n.spotLightMatrix.length=x+y-E,n.spotLightMap.length=y,n.numSpotLightShadowsWithMaps=E,n.numLightProbes=T,A.sunLength=f,A.directionalLength=m,A.pointLength=p,A.spotLength=v,A.rectAreaLength=S,A.hemiLength=M,A.numSunShadows=g,A.numDirectionalShadows=w,A.numPointShadows=b,A.numSpotShadows=x,A.numSpotMaps=y,A.numLightProbes=T,n.version=fv++)}function c(l,h){let d=0,u=0,f=0,g=0,_=0,m=0,p=h.matrixWorldInverse;for(let v=0,S=l.length;v<S;v++){let M=l[v];if(M.isSunLight){let w=n.sun[d];w.direction.setFromMatrixPosition(M.matrixWorld),w.direction.transformDirection(p),d++}else if(M.isDirectionalLight){let w=n.directional[u];w.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),w.direction.sub(s),w.direction.transformDirection(p),u++}else if(M.isSpotLight){let w=n.spot[g];w.position.setFromMatrixPosition(M.matrixWorld),w.position.applyMatrix4(p),w.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),w.direction.sub(s),w.direction.transformDirection(p),g++}else if(M.isRectAreaLight){let w=n.rectArea[_];w.position.setFromMatrixPosition(M.matrixWorld),w.position.applyMatrix4(p),a.identity(),r.copy(M.matrixWorld),r.premultiply(p),a.extractRotation(r),w.halfWidth.set(M.width*.5,0,0),w.halfHeight.set(0,M.height*.5,0),w.halfWidth.applyMatrix4(a),w.halfHeight.applyMatrix4(a),_++}else if(M.isPointLight){let w=n.point[f];w.position.setFromMatrixPosition(M.matrixWorld),w.position.applyMatrix4(p),f++}else if(M.isHemisphereLight){let w=n.hemi[m];w.direction.setFromMatrixPosition(M.matrixWorld),w.direction.transformDirection(p),m++}}}return{setup:o,setupView:c,state:n}}function mp(i){let e=new mv(i),t=[],n=[],s=[];function r(d){h.camera=d,t.length=0,n.length=0,s.length=0}function a(d){d.isLightProbeGrid?s.push(d):t.push(d)}function o(d){n.push(d)}function c(){e.setup(t),s.sort((d,u)=>d.priority-u.priority||d.id-u.id)}function l(d){e.setupView(t,d)}let h={lightsArray:t,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:c,setupLightsView:l,pushLight:a,pushShadow:o}}function gv(i){let e=new WeakMap;function t(s,r=0){let a=e.get(s),o;return a===void 0?(o=new mp(i),e.set(s,[o])):r>=a.length?(o=new mp(i),a.push(o)):o=a[r],o}function n(){e=new WeakMap}return{get:t,dispose:n}}var xv=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,_v=`uniform sampler2D shadow_pass;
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
}`,vv=[new B(1,0,0),new B(-1,0,0),new B(0,1,0),new B(0,-1,0),new B(0,0,1),new B(0,0,-1)],yv=[new B(0,-1,0),new B(0,-1,0),new B(0,0,1),new B(0,0,-1),new B(0,-1,0),new B(0,-1,0)],gp=new lt,so=new B,Nu=new B;function Mv(i,e,t){let n=new ps,s=new Re,r=new Re,a=new xt,o=new Ll,c=new Dl,l={},h=t.maxTextureSize,d={[vs]:Ln,[Ln]:vs,[mn]:mn},u=new Kt({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Re},radius:{value:4}},vertexShader:xv,fragmentShader:_v}),f=u.clone();f.defines.HORIZONTAL_PASS=1;let g=new Tt;g.setAttribute("position",new Jt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let _=new At(g,u),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Hs;let p=this.type;this.render=function(b,x,y){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||b.length===0)return;this.type===ff&&(Be("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Hs);let E=i.getRenderTarget(),T=i.getActiveCubeFace(),A=i.getActiveMipmapLevel(),I=i.state;I.setBlending(Ws),I.buffers.depth.getReversed()===!0?I.buffers.color.setClear(0,0,0,0):I.buffers.color.setClear(1,1,1,1),I.buffers.depth.setTest(!0),I.setScissorTest(!1);let N=p!==this.type;N&&x.traverse(function(P){P.material&&(Array.isArray(P.material)?P.material.forEach(O=>O.needsUpdate=!0):P.material.needsUpdate=!0)});for(let P=0,O=b.length;P<O;P++){let G=b[P],U=G.shadow;if(U===void 0){Be("WebGLShadowMap:",G,"has no shadow.");continue}if(U.autoUpdate===!1&&U.needsUpdate===!1)continue;s.copy(U.mapSize);let ne=U.getFrameExtents();s.multiply(ne),r.copy(U.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/ne.x),s.x=r.x*ne.x,U.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/ne.y),s.y=r.y*ne.y,U.mapSize.y=r.y));let q=i.state.buffers.depth.getReversed();if(U.camera._reversedDepth=q,U.map===null||N===!0){if(U.map!==null&&(U.map.depthTexture!==null&&(U.map.depthTexture.dispose(),U.map.depthTexture=null),U.map.dispose()),this.type===Or){if(G.isPointLight){Be("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}U.map=new pn(s.x,s.y,{format:Ms,type:Dn,minFilter:an,magFilter:an,generateMipmaps:!1}),U.map.texture.name=G.name+".shadowMap",U.map.depthTexture=new _i(s.x,s.y,ri),U.map.depthTexture.name=G.name+".shadowMapDepth",U.map.depthTexture.format=Zi,U.map.depthTexture.compareFunction=null,U.map.depthTexture.minFilter=fn,U.map.depthTexture.magFilter=fn}else G.isPointLight?(U.map=new ao(s.x),U.map.depthTexture=new Na(s.x,$n)):(U.map=new pn(s.x,s.y),U.map.depthTexture=new _i(s.x,s.y,$n)),U.map.depthTexture.name=G.name+".shadowMap",U.map.depthTexture.format=Zi,this.type===Hs?(U.map.depthTexture.compareFunction=q?pu:fu,U.map.depthTexture.minFilter=an,U.map.depthTexture.magFilter=an):(U.map.depthTexture.compareFunction=null,U.map.depthTexture.minFilter=fn,U.map.depthTexture.magFilter=fn);U.camera.updateProjectionMatrix()}U.map.isWebGLCubeRenderTarget!==!0&&(U.map.width!==s.x||U.map.height!==s.y)&&U.map.setSize(s.x,s.y);let W=U.map.isWebGLCubeRenderTarget?6:U.getViewportCount();G.isPointLight!==!0&&U.updateMatrices(G,y);let L=(U.camera.layers.mask&4294967294)!==0?U.camera.layers:y.layers;for(let k=0;k<W;k++){let ie=U.getCamera(k);if(G.isPointLight){let V=U.camera,ee=U.matrix,Y=G.distance||V.far;Y!==V.far&&(V.far=Y,V.updateProjectionMatrix()),so.setFromMatrixPosition(G.matrixWorld),V.position.copy(so),Nu.copy(V.position),Nu.add(vv[k]),V.up.copy(yv[k]),V.lookAt(Nu),V.updateMatrixWorld(),ee.makeTranslation(-so.x,-so.y,-so.z),gp.multiplyMatrices(V.projectionMatrix,V.matrixWorldInverse),U._frustum.setFromProjectionMatrix(gp,V.coordinateSystem,V.reversedDepth)}if(U.map.isWebGLCubeRenderTarget)i.setRenderTarget(U.map,k),i.clear();else{k===0&&(i.setRenderTarget(U.map),i.clear());let V=U.getViewport(k);a.set(r.x*V.x,r.y*V.y,r.x*V.z,r.y*V.w),I.viewport(a)}n=U.getFrustum(k),M(x,y,ie,G,L,this.type)}U.isPointLightShadow!==!0&&this.type===Or&&v(U,y),U.needsUpdate=!1}p=this.type,m.needsUpdate=!1,i.setRenderTarget(E,T,A)};function v(b,x){let y=e.update(_);u.defines.VSM_SAMPLES!==b.blurSamples&&(u.defines.VSM_SAMPLES=b.blurSamples,f.defines.VSM_SAMPLES=b.blurSamples,u.needsUpdate=!0,f.needsUpdate=!0),b.mapPass===null?b.mapPass=new pn(s.x,s.y,{format:Ms,type:Dn}):(b.mapPass.width!==b.map.width||b.mapPass.height!==b.map.height)&&b.mapPass.setSize(b.map.width,b.map.height),u.uniforms.shadow_pass.value=b.map.depthTexture,u.uniforms.resolution.value.set(b.map.width,b.map.height),u.uniforms.radius.value=b.radius,i.setRenderTarget(b.mapPass),i.clear(),i.renderBufferDirect(x,null,y,u,_,null),f.uniforms.shadow_pass.value=b.mapPass.texture,f.uniforms.resolution.value.set(b.map.width,b.map.height),f.uniforms.radius.value=b.radius,i.setRenderTarget(b.map),i.clear(),i.renderBufferDirect(x,null,y,f,_,null)}function S(b,x,y,E){let T=null,A=y.isPointLight===!0?b.customDistanceMaterial:b.customDepthMaterial;if(A!==void 0)T=A;else if(T=y.isPointLight===!0?c:o,i.localClippingEnabled&&x.clipShadows===!0&&Array.isArray(x.clippingPlanes)&&x.clippingPlanes.length!==0||x.displacementMap&&x.displacementScale!==0||x.alphaMap&&x.alphaTest>0||x.map&&x.alphaTest>0||x.alphaToCoverage===!0){let I=T.uuid,N=x.uuid,P=l[I];P===void 0&&(P={},l[I]=P);let O=P[N];O===void 0&&(O=T.clone(),P[N]=O,x.addEventListener("dispose",w)),T=O}if(T.visible=x.visible,T.wireframe=x.wireframe,E===Or?T.side=x.shadowSide!==null?x.shadowSide:x.side:T.side=x.shadowSide!==null?x.shadowSide:d[x.side],T.alphaMap=x.alphaMap,T.alphaTest=x.alphaToCoverage===!0?.5:x.alphaTest,T.map=x.map,T.clipShadows=x.clipShadows,T.clippingPlanes=x.clippingPlanes,T.clipIntersection=x.clipIntersection,T.displacementMap=x.displacementMap,T.displacementScale=x.displacementScale,T.displacementBias=x.displacementBias,T.wireframeLinewidth=x.wireframeLinewidth,T.linewidth=x.linewidth,y.isPointLight===!0&&T.isMeshDistanceMaterial===!0){let I=i.properties.get(T);I.light=y}return T}function M(b,x,y,E,T,A){if(b.visible===!1)return;if(b.layers.test(T)&&(b.isMesh||b.isLine||b.isPoints)&&(b.castShadow||b.receiveShadow&&A===Or)&&(!b.frustumCulled||b.intersectsFrustum(n))){b.modelViewMatrix.multiplyMatrices(y.matrixWorldInverse,b.matrixWorld);let P=e.update(b),O=b.material;if(Array.isArray(O)){let G=P.groups;for(let U=0,ne=G.length;U<ne;U++){let q=G[U],W=O[q.materialIndex];if(W&&W.visible){let L=S(b,W,E,A);b.onBeforeShadow(i,b,x,y,P,L,q),i.renderBufferDirect(y,null,P,L,b,q),b.onAfterShadow(i,b,x,y,P,L,q)}}}else if(O.visible){let G=S(b,O,E,A);b.onBeforeShadow(i,b,x,y,P,G,null),i.renderBufferDirect(y,null,P,G,b,null),b.onAfterShadow(i,b,x,y,P,G,null)}}let N=b.children;for(let P=0,O=N.length;P<O;P++)M(N[P],x,y,E,T,A)}function w(b){b.target.removeEventListener("dispose",w);for(let y in l){let E=l[y],T=b.target.uuid;T in E&&(E[T].dispose(),delete E[T])}}}function Sv(i,e){function t(){let F=!1,oe=new xt,se=null,Me=new xt(0,0,0,0);return{setMask:function(xe){se!==xe&&!F&&(i.colorMask(xe,xe,xe,xe),se=xe)},setLocked:function(xe){F=xe},setClear:function(xe,ve,Fe,nt,me){me===!0&&(xe*=nt,ve*=nt,Fe*=nt),oe.set(xe,ve,Fe,nt),Me.equals(oe)===!1&&(i.clearColor(xe,ve,Fe,nt),Me.copy(oe))},reset:function(){F=!1,se=null,Me.set(-1,0,0,0)}}}function n(){let F=!1,oe=!1,se=null,Me=null,xe=null;return{setReversed:function(ve){if(oe!==ve){let Fe=e.get("EXT_clip_control");ve?Fe.clipControlEXT(Fe.LOWER_LEFT_EXT,Fe.ZERO_TO_ONE_EXT):Fe.clipControlEXT(Fe.LOWER_LEFT_EXT,Fe.NEGATIVE_ONE_TO_ONE_EXT),oe=ve;let nt=xe;xe=null,this.setClear(nt)}},getReversed:function(){return oe},setTest:function(ve){ve?X(i.DEPTH_TEST):Q(i.DEPTH_TEST)},setMask:function(ve){se!==ve&&!F&&(i.depthMask(ve),se=ve)},setFunc:function(ve){if(oe&&(ve=qf[ve]),Me!==ve){switch(ve){case al:i.depthFunc(i.NEVER);break;case ol:i.depthFunc(i.ALWAYS);break;case ll:i.depthFunc(i.LESS);break;case br:i.depthFunc(i.LEQUAL);break;case cl:i.depthFunc(i.EQUAL);break;case hl:i.depthFunc(i.GEQUAL);break;case ul:i.depthFunc(i.GREATER);break;case dl:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}Me=ve}},setLocked:function(ve){F=ve},setClear:function(ve){xe!==ve&&(xe=ve,oe&&(ve=1-ve),i.clearDepth(ve))},reset:function(){F=!1,se=null,Me=null,xe=null,oe=!1}}}function s(){let F=!1,oe=null,se=null,Me=null,xe=null,ve=null,Fe=null,nt=null,me=null;return{setTest:function(Oe){F||(Oe?X(i.STENCIL_TEST):Q(i.STENCIL_TEST))},setMask:function(Oe){oe!==Oe&&!F&&(i.stencilMask(Oe),oe=Oe)},setFunc:function(Oe,et,Pe){(se!==Oe||Me!==et||xe!==Pe)&&(i.stencilFunc(Oe,et,Pe),se=Oe,Me=et,xe=Pe)},setOp:function(Oe,et,Pe){(ve!==Oe||Fe!==et||nt!==Pe)&&(i.stencilOp(Oe,et,Pe),ve=Oe,Fe=et,nt=Pe)},setLocked:function(Oe){F=Oe},setClear:function(Oe){me!==Oe&&(i.clearStencil(Oe),me=Oe)},reset:function(){F=!1,oe=null,se=null,Me=null,xe=null,ve=null,Fe=null,nt=null,me=null}}}let r=new t,a=new n,o=new s,c={},l=new WeakMap,h={},d={},u={},f=new WeakMap,g=[],_=null,m=!1,p=null,v=null,S=null,M=null,w=null,b=null,x=null,y=new $e(0,0,0),E=0,T=!1,A=null,I=null,N=null,P=null,O=null,G=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),U=!1,ne=0,q=i.getParameter(i.VERSION);q.indexOf("WebGL")!==-1?(ne=parseFloat(/^WebGL (\d)/.exec(q)[1]),U=ne>=1):q.indexOf("OpenGL ES")!==-1&&(ne=parseFloat(/^OpenGL ES (\d)/.exec(q)[1]),U=ne>=2);let W=null,L={},k=i.getParameter(i.SCISSOR_BOX),ie=i.getParameter(i.VIEWPORT),V=new xt().fromArray(k),ee=new xt().fromArray(ie);function Y(F,oe,se,Me){let xe=new Uint8Array(4),ve=i.createTexture();i.bindTexture(F,ve),i.texParameteri(F,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(F,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Fe=0;Fe<se;Fe++)F===i.TEXTURE_3D||F===i.TEXTURE_2D_ARRAY?i.texImage3D(oe,0,i.RGBA,1,1,Me,0,i.RGBA,i.UNSIGNED_BYTE,xe):i.texImage2D(oe+Fe,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,xe);return ve}let Z={};Z[i.TEXTURE_2D]=Y(i.TEXTURE_2D,i.TEXTURE_2D,1),Z[i.TEXTURE_CUBE_MAP]=Y(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Z[i.TEXTURE_2D_ARRAY]=Y(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Z[i.TEXTURE_3D]=Y(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),X(i.DEPTH_TEST),a.setFunc(br),bt(!1),He($h),X(i.CULL_FACE),ze(Ws);function X(F){h[F]!==!0&&(i.enable(F),h[F]=!0)}function Q(F){h[F]!==!1&&(i.disable(F),h[F]=!1)}function de(F,oe){return u[F]!==oe?(i.bindFramebuffer(F,oe),u[F]=oe,F===i.DRAW_FRAMEBUFFER&&(u[i.FRAMEBUFFER]=oe),F===i.FRAMEBUFFER&&(u[i.DRAW_FRAMEBUFFER]=oe),!0):!1}function he(F,oe){let se=g,Me=!1;if(F){se=f.get(oe),se===void 0&&(se=[],f.set(oe,se));let xe=F.textures;if(se.length!==xe.length||se[0]!==i.COLOR_ATTACHMENT0){for(let ve=0,Fe=xe.length;ve<Fe;ve++)se[ve]=i.COLOR_ATTACHMENT0+ve;se.length=xe.length,Me=!0}}else se[0]!==i.BACK&&(se[0]=i.BACK,Me=!0);Me&&i.drawBuffers(se)}function ue(F){return _!==F?(i.useProgram(F),_=F,!0):!1}let le={[Xs]:i.FUNC_ADD,[mf]:i.FUNC_SUBTRACT,[gf]:i.FUNC_REVERSE_SUBTRACT};le[xf]=i.MIN,le[_f]=i.MAX;let ge={[vf]:i.ZERO,[yf]:i.ONE,[Mf]:i.SRC_COLOR,[Kh]:i.SRC_ALPHA,[Ef]:i.SRC_ALPHA_SATURATE,[Tf]:i.DST_COLOR,[bf]:i.DST_ALPHA,[Sf]:i.ONE_MINUS_SRC_COLOR,[jh]:i.ONE_MINUS_SRC_ALPHA,[Af]:i.ONE_MINUS_DST_COLOR,[wf]:i.ONE_MINUS_DST_ALPHA,[Cf]:i.CONSTANT_COLOR,[Rf]:i.ONE_MINUS_CONSTANT_COLOR,[Pf]:i.CONSTANT_ALPHA,[If]:i.ONE_MINUS_CONSTANT_ALPHA};function ze(F,oe,se,Me,xe,ve,Fe,nt,me,Oe){if(F===Ws){m===!0&&(Q(i.BLEND),m=!1);return}if(m===!1&&(X(i.BLEND),m=!0),F!==pf){if(F!==p||Oe!==T){if((v!==Xs||w!==Xs)&&(i.blendEquation(i.FUNC_ADD),v=Xs,w=Xs),Oe)switch(F){case ys:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Bn:i.blendFunc(i.ONE,i.ONE);break;case Zh:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Jh:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:We("WebGLState: Invalid blending: ",F);break}else switch(F){case ys:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Bn:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Zh:We("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Jh:We("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:We("WebGLState: Invalid blending: ",F);break}S=null,M=null,b=null,x=null,y.set(0,0,0),E=0,p=F,T=Oe}return}xe=xe||oe,ve=ve||se,Fe=Fe||Me,(oe!==v||xe!==w)&&(i.blendEquationSeparate(le[oe],le[xe]),v=oe,w=xe),(se!==S||Me!==M||ve!==b||Fe!==x)&&(i.blendFuncSeparate(ge[se],ge[Me],ge[ve],ge[Fe]),S=se,M=Me,b=ve,x=Fe),(nt.equals(y)===!1||me!==E)&&(i.blendColor(nt.r,nt.g,nt.b,me),y.copy(nt),E=me),p=F,T=!1}function Qe(F,oe){F.side===mn?Q(i.CULL_FACE):X(i.CULL_FACE);let se=F.side===Ln;oe&&(se=!se),bt(se),F.blending===ys&&F.transparent===!1?ze(Ws):ze(F.blending,F.blendEquation,F.blendSrc,F.blendDst,F.blendEquationAlpha,F.blendSrcAlpha,F.blendDstAlpha,F.blendColor,F.blendAlpha,F.premultipliedAlpha),a.setFunc(F.depthFunc),a.setTest(F.depthTest),a.setMask(F.depthWrite),r.setMask(F.colorWrite);let Me=F.stencilWrite;o.setTest(Me),Me&&(o.setMask(F.stencilWriteMask),o.setFunc(F.stencilFunc,F.stencilRef,F.stencilFuncMask),o.setOp(F.stencilFail,F.stencilZFail,F.stencilZPass)),It(F.polygonOffset,F.polygonOffsetFactor,F.polygonOffsetUnits),F.alphaToCoverage===!0?X(i.SAMPLE_ALPHA_TO_COVERAGE):Q(i.SAMPLE_ALPHA_TO_COVERAGE)}function bt(F){A!==F&&(F?i.frontFace(i.CW):i.frontFace(i.CCW),A=F)}function He(F){F!==uf?(X(i.CULL_FACE),F!==I&&(F===$h?i.cullFace(i.BACK):F===df?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Q(i.CULL_FACE),I=F}function qt(F){F!==N&&(U&&i.lineWidth(F),N=F)}function It(F,oe,se){F?(X(i.POLYGON_OFFSET_FILL),(P!==oe||O!==se)&&(P=oe,O=se,a.getReversed()&&(oe=-oe,se=-se),i.polygonOffset(oe,se))):Q(i.POLYGON_OFFSET_FILL)}function sn(F){F?X(i.SCISSOR_TEST):Q(i.SCISSOR_TEST)}function rn(F){F===void 0&&(F=i.TEXTURE0+G-1),W!==F&&(i.activeTexture(F),W=F)}function en(F,oe,se){se===void 0&&(W===null?se=i.TEXTURE0+G-1:se=W);let Me=L[se];Me===void 0&&(Me={type:void 0,texture:void 0},L[se]=Me),(Me.type!==F||Me.texture!==oe)&&(W!==se&&(i.activeTexture(se),W=se),i.bindTexture(F,oe||Z[F]),Me.type=F,Me.texture=oe)}function H(){let F=L[W];F!==void 0&&F.type!==void 0&&(i.bindTexture(F.type,null),F.type=void 0,F.texture=void 0)}function On(){try{i.compressedTexImage2D(...arguments)}catch(F){We("WebGLState:",F)}}function Bt(){try{i.compressedTexImage3D(...arguments)}catch(F){We("WebGLState:",F)}}function Nt(){try{i.texSubImage2D(...arguments)}catch(F){We("WebGLState:",F)}}function Se(){try{i.texSubImage3D(...arguments)}catch(F){We("WebGLState:",F)}}function Zt(){try{i.compressedTexSubImage2D(...arguments)}catch(F){We("WebGLState:",F)}}function ke(){try{i.compressedTexSubImage3D(...arguments)}catch(F){We("WebGLState:",F)}}function Ye(){try{i.texStorage2D(...arguments)}catch(F){We("WebGLState:",F)}}function D(){try{i.texStorage3D(...arguments)}catch(F){We("WebGLState:",F)}}function C(){try{i.texImage2D(...arguments)}catch(F){We("WebGLState:",F)}}function K(){try{i.texImage3D(...arguments)}catch(F){We("WebGLState:",F)}}function fe(F){return d[F]!==void 0?d[F]:i.getParameter(F)}function ce(F,oe){d[F]!==oe&&(i.pixelStorei(F,oe),d[F]=oe)}function _e(F){V.equals(F)===!1&&(i.scissor(F.x,F.y,F.z,F.w),V.copy(F))}function we(F){ee.equals(F)===!1&&(i.viewport(F.x,F.y,F.z,F.w),ee.copy(F))}function re(F,oe){let se=l.get(oe);se===void 0&&(se=new WeakMap,l.set(oe,se));let Me=se.get(F);Me===void 0&&(Me=i.getUniformBlockIndex(oe,F.name),i.uniformBlockBinding(oe,Me,Me),se.set(F,Me))}function ae(F,oe,se){let xe=l.get(oe).get(F);c[xe]!==se&&(i.bindBufferBase(i.UNIFORM_BUFFER,xe,se),c[xe]=se)}function ye(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),h={},d={},W=null,L={},u={},c={},f=new WeakMap,g=[],_=null,m=!1,p=null,v=null,S=null,M=null,w=null,b=null,x=null,y=new $e(0,0,0),E=0,T=!1,A=null,I=null,N=null,P=null,O=null,V.set(0,0,i.canvas.width,i.canvas.height),ee.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:X,disable:Q,bindFramebuffer:de,drawBuffers:he,useProgram:ue,setBlending:ze,setMaterial:Qe,setFlipSided:bt,setCullFace:He,setLineWidth:qt,setPolygonOffset:It,setScissorTest:sn,activeTexture:rn,bindTexture:en,unbindTexture:H,compressedTexImage2D:On,compressedTexImage3D:Bt,texImage2D:C,texImage3D:K,pixelStorei:ce,getParameter:fe,updateUBOMapping:re,uniformBlockBinding:ae,texStorage2D:Ye,texStorage3D:D,texSubImage2D:Nt,texSubImage3D:Se,compressedTexSubImage2D:Zt,compressedTexSubImage3D:ke,scissor:_e,viewport:we,reset:ye}}function bv(i,e,t,n,s,r,a){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new Re,h=new WeakMap,d=new Set,u,f=new WeakMap,g=new Set,_=new FinalizationRegistry(D=>g.delete(D)),m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function p(D,C){return m?new OffscreenCanvas(D,C):Ar("canvas")}function v(D,C,K){let fe=1,ce=Ye(D);if((ce.width>K||ce.height>K)&&(fe=K/Math.max(ce.width,ce.height)),fe<1)if(typeof HTMLImageElement<"u"&&D instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&D instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&D instanceof ImageBitmap||typeof VideoFrame<"u"&&D instanceof VideoFrame){let _e=Math.floor(fe*ce.width),we=Math.floor(fe*ce.height);u===void 0&&(u=p(_e,we));let re=C?p(_e,we):u;return re.width=_e,re.height=we,re.getContext("2d").drawImage(D,0,0,_e,we),Be("WebGLRenderer: Texture has been resized from ("+ce.width+"x"+ce.height+") to ("+_e+"x"+we+")."),re}else return"data"in D&&Be("WebGLRenderer: Image in DataTexture is too big ("+ce.width+"x"+ce.height+")."),D;return D}function S(D){return D.generateMipmaps}function M(D){i.generateMipmap(D)}function w(D){return D.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:D.isWebGL3DRenderTarget?i.TEXTURE_3D:D.isWebGLArrayRenderTarget||D.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function b(D,C,K,fe,ce,_e=!1){if(D!==null){if(i[D]!==void 0)return i[D];Be("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+D+"'")}let we;fe&&(we=e.get("EXT_texture_norm16"),we||Be("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let re=C;if(C===i.RED&&(K===i.FLOAT&&(re=i.R32F),K===i.HALF_FLOAT&&(re=i.R16F),K===i.UNSIGNED_BYTE&&(re=i.R8),K===i.UNSIGNED_SHORT&&we&&(re=we.R16_EXT),K===i.SHORT&&we&&(re=we.R16_SNORM_EXT)),C===i.RED_INTEGER&&(K===i.UNSIGNED_BYTE&&(re=i.R8UI),K===i.UNSIGNED_SHORT&&(re=i.R16UI),K===i.UNSIGNED_INT&&(re=i.R32UI),K===i.BYTE&&(re=i.R8I),K===i.SHORT&&(re=i.R16I),K===i.INT&&(re=i.R32I)),C===i.RG&&(K===i.FLOAT&&(re=i.RG32F),K===i.HALF_FLOAT&&(re=i.RG16F),K===i.UNSIGNED_BYTE&&(re=i.RG8),K===i.UNSIGNED_SHORT&&we&&(re=we.RG16_EXT),K===i.SHORT&&we&&(re=we.RG16_SNORM_EXT)),C===i.RG_INTEGER&&(K===i.UNSIGNED_BYTE&&(re=i.RG8UI),K===i.UNSIGNED_SHORT&&(re=i.RG16UI),K===i.UNSIGNED_INT&&(re=i.RG32UI),K===i.BYTE&&(re=i.RG8I),K===i.SHORT&&(re=i.RG16I),K===i.INT&&(re=i.RG32I)),C===i.RGB_INTEGER&&(K===i.UNSIGNED_BYTE&&(re=i.RGB8UI),K===i.UNSIGNED_SHORT&&(re=i.RGB16UI),K===i.UNSIGNED_INT&&(re=i.RGB32UI),K===i.BYTE&&(re=i.RGB8I),K===i.SHORT&&(re=i.RGB16I),K===i.INT&&(re=i.RGB32I)),C===i.RGBA_INTEGER&&(K===i.UNSIGNED_BYTE&&(re=i.RGBA8UI),K===i.UNSIGNED_SHORT&&(re=i.RGBA16UI),K===i.UNSIGNED_INT&&(re=i.RGBA32UI),K===i.BYTE&&(re=i.RGBA8I),K===i.SHORT&&(re=i.RGBA16I),K===i.INT&&(re=i.RGBA32I)),C===i.RGB&&(K===i.UNSIGNED_SHORT&&we&&(re=we.RGB16_EXT),K===i.SHORT&&we&&(re=we.RGB16_SNORM_EXT),K===i.UNSIGNED_INT_5_9_9_9_REV&&(re=i.RGB9_E5),K===i.UNSIGNED_INT_10F_11F_11F_REV&&(re=i.R11F_G11F_B10F)),C===i.RGBA){let ae=_e?Sa:pt.getTransfer(ce);K===i.FLOAT&&(re=i.RGBA32F),K===i.HALF_FLOAT&&(re=i.RGBA16F),K===i.UNSIGNED_BYTE&&(re=ae===wt?i.SRGB8_ALPHA8:i.RGBA8),K===i.UNSIGNED_SHORT&&we&&(re=we.RGBA16_EXT),K===i.SHORT&&we&&(re=we.RGBA16_SNORM_EXT),K===i.UNSIGNED_SHORT_4_4_4_4&&(re=i.RGBA4),K===i.UNSIGNED_SHORT_5_5_5_1&&(re=i.RGB5_A1)}return(re===i.R16F||re===i.R32F||re===i.RG16F||re===i.RG32F||re===i.RGBA16F||re===i.RGBA32F)&&e.get("EXT_color_buffer_float"),re}function x(D,C){let K;return D?C===null||C===$n||C===Ys?K=i.DEPTH24_STENCIL8:C===ri?K=i.DEPTH32F_STENCIL8:C===kr&&(K=i.DEPTH24_STENCIL8,Be("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):C===null||C===$n||C===Ys?K=i.DEPTH_COMPONENT24:C===ri?K=i.DEPTH_COMPONENT32F:C===kr&&(K=i.DEPTH_COMPONENT16),K}function y(D,C){return S(D)===!0||D.isFramebufferTexture&&D.minFilter!==fn&&D.minFilter!==an?Math.log2(Math.max(C.width,C.height))+1:D.mipmaps.length>0?D.mipmaps.length:D.isCompressedTexture&&Array.isArray(D.image)?C.mipmaps.length:1}function E(D){let C=new WeakRef(D);n.get(D).__ref=C,g.add(C),_.register(D,C,C)}function T(D){let C=n.get(D).__ref;C!==void 0&&(g.delete(C),_.unregister(C))}function A(D){N(D.target)}function I(D){P(D.target)}function N(D){D.removeEventListener("dispose",A),T(D),G(D),D.isVideoTexture&&h.delete(D),D.isHTMLTexture&&d.delete(D)}function P(D){D.removeEventListener("dispose",I),T(D),ne(D)}function O(){for(let D of g){let C=D.deref();C!==void 0&&(C.isRenderTarget===!0?P(C):N(C))}g.clear(),d.clear()}function G(D){let C=n.get(D);if(C.__webglInit===void 0)return;let K=D.source,fe=f.get(K);if(fe){let ce=fe[C.__cacheKey];ce.usedTimes--,ce.usedTimes===0&&U(D),Object.keys(fe).length===0&&f.delete(K)}n.remove(D)}function U(D){let C=n.get(D);i.deleteTexture(C.__webglTexture);let K=D.source,fe=f.get(K);delete fe[C.__cacheKey],a.memory.textures--}function ne(D){let C=n.get(D);C.__depthDisposeCallback&&C.__depthDisposeCallback();let K=D.depthTexture;if(K&&K.renderTarget===D&&N(K),D.isWebGLCubeRenderTarget)for(let ce=0;ce<6;ce++){if(Array.isArray(C.__webglFramebuffer[ce]))for(let _e=0;_e<C.__webglFramebuffer[ce].length;_e++)i.deleteFramebuffer(C.__webglFramebuffer[ce][_e]);else i.deleteFramebuffer(C.__webglFramebuffer[ce]);C.__webglDepthbuffer&&i.deleteRenderbuffer(C.__webglDepthbuffer[ce])}else{if(Array.isArray(C.__webglFramebuffer))for(let ce=0;ce<C.__webglFramebuffer.length;ce++)i.deleteFramebuffer(C.__webglFramebuffer[ce]);else i.deleteFramebuffer(C.__webglFramebuffer);if(C.__webglDepthbuffer&&i.deleteRenderbuffer(C.__webglDepthbuffer),C.__webglMultisampledFramebuffer&&i.deleteFramebuffer(C.__webglMultisampledFramebuffer),C.__webglColorRenderbuffer)for(let ce=0;ce<C.__webglColorRenderbuffer.length;ce++)C.__webglColorRenderbuffer[ce]&&i.deleteRenderbuffer(C.__webglColorRenderbuffer[ce]);C.__webglDepthRenderbuffer&&i.deleteRenderbuffer(C.__webglDepthRenderbuffer)}let fe=D.textures;for(let ce=0,_e=fe.length;ce<_e;ce++){let we=n.get(fe[ce]);we.__webglTexture&&(i.deleteTexture(we.__webglTexture),a.memory.textures--),n.remove(fe[ce])}n.remove(D)}let q=0;function W(){q=0}function L(){return q}function k(D){q=D}function ie(){let D=q;return D>=s.maxTextures&&Be("WebGLTextures: Trying to use "+(D+1)+" texture units while this GPU supports only "+s.maxTextures),q+=1,D}function V(D){let C=[];return C.push(D.wrapS),C.push(D.wrapT),C.push(D.wrapR||0),C.push(D.magFilter),C.push(D.minFilter),C.push(D.anisotropy),C.push(D.internalFormat),C.push(D.format),C.push(D.type),C.push(D.generateMipmaps),C.push(D.mipmapsAutoUpdate),C.push(D.premultiplyAlpha),C.push(D.flipY),C.push(D.unpackAlignment),C.push(D.colorSpace),C.join()}function ee(D,C){let K=n.get(D);if(D.isVideoTexture&&Zt(D),D.isRenderTargetTexture===!1&&D.isExternalTexture!==!0&&D.version>0&&K.__version!==D.version){let fe=D.image;if(fe===null)Be("WebGLRenderer: Texture marked for update but no image data found.");else if(fe.complete===!1)Be("WebGLRenderer: Texture marked for update but image is incomplete");else{Qe(K,D,C);return}}else D.isExternalTexture&&(K.__webglTexture=D.sourceTexture?D.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,K.__webglTexture,i.TEXTURE0+C)}function Y(D,C){let K=n.get(D);if(D.isRenderTargetTexture===!1&&D.version>0&&K.__version!==D.version){Qe(K,D,C);return}else D.isExternalTexture&&(K.__webglTexture=D.sourceTexture?D.sourceTexture:null);t.bindTexture(i.TEXTURE_2D_ARRAY,K.__webglTexture,i.TEXTURE0+C)}function Z(D,C){let K=n.get(D);if(D.isRenderTargetTexture===!1&&D.version>0&&K.__version!==D.version){Qe(K,D,C);return}t.bindTexture(i.TEXTURE_3D,K.__webglTexture,i.TEXTURE0+C)}function X(D,C){let K=n.get(D);if(D.version>0&&K.__version!==D.version){bt(K,D,C);return}t.bindTexture(i.TEXTURE_CUBE_MAP,K.__webglTexture,i.TEXTURE0+C)}let Q={[$i]:i.REPEAT,[Ai]:i.CLAMP_TO_EDGE,[wr]:i.MIRRORED_REPEAT},de={[fn]:i.NEAREST,[Nf]:i.NEAREST_MIPMAP_NEAREST,[Za]:i.NEAREST_MIPMAP_LINEAR,[an]:i.LINEAR,[$l]:i.LINEAR_MIPMAP_NEAREST,[yi]:i.LINEAR_MIPMAP_LINEAR},he={[Bf]:i.NEVER,[mu]:i.ALWAYS,[zf]:i.LESS,[fu]:i.LEQUAL,[kf]:i.EQUAL,[pu]:i.GEQUAL,[Vf]:i.GREATER,[Gf]:i.NOTEQUAL};function ue(D,C){if(C.type===ri&&e.has("OES_texture_float_linear")===!1&&(C.magFilter===an||C.magFilter===$l||C.magFilter===Za||C.magFilter===yi||C.minFilter===an||C.minFilter===$l||C.minFilter===Za||C.minFilter===yi)&&Be("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(D,i.TEXTURE_WRAP_S,Q[C.wrapS]),i.texParameteri(D,i.TEXTURE_WRAP_T,Q[C.wrapT]),(D===i.TEXTURE_3D||D===i.TEXTURE_2D_ARRAY)&&i.texParameteri(D,i.TEXTURE_WRAP_R,Q[C.wrapR]),i.texParameteri(D,i.TEXTURE_MAG_FILTER,de[C.magFilter]),i.texParameteri(D,i.TEXTURE_MIN_FILTER,de[C.minFilter]),C.compareFunction&&(i.texParameteri(D,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(D,i.TEXTURE_COMPARE_FUNC,he[C.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(C.magFilter===fn||C.minFilter!==Za&&C.minFilter!==yi||C.type===ri&&e.has("OES_texture_float_linear")===!1)return;if(C.anisotropy>1||n.get(C).__currentAnisotropy){let K=e.get("EXT_texture_filter_anisotropic");i.texParameterf(D,K.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(C.anisotropy,s.getMaxAnisotropy())),n.get(C).__currentAnisotropy=C.anisotropy}}}function le(D,C){let K=!1;D.__webglInit===void 0&&(D.__webglInit=!0,C.addEventListener("dispose",A),E(C));let fe=C.source,ce=f.get(fe);ce===void 0&&(ce={},f.set(fe,ce));let _e=V(C);if(_e!==D.__cacheKey){ce[_e]===void 0&&(ce[_e]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,K=!0),ce[_e].usedTimes++;let we=ce[D.__cacheKey];we!==void 0&&(ce[D.__cacheKey].usedTimes--,we.usedTimes===0&&U(C)),D.__cacheKey=_e,D.__webglTexture=ce[_e].texture}return K}function ge(D,C,K){return Math.floor(Math.floor(D/K)/C)}function ze(D,C,K,fe){let _e=D.updateRanges;if(_e.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,C.width,C.height,K,fe,C.data);else{_e.sort((F,oe)=>F.start-oe.start);let we=0;for(let F=1;F<_e.length;F++){let oe=_e[we],se=_e[F],Me=oe.start+oe.count,xe=ge(se.start,C.width,4),ve=ge(oe.start,C.width,4);se.start<=Me+1&&xe===ve&&ge(se.start+se.count-1,C.width,4)===xe?oe.count=Math.max(oe.count,se.start+se.count-oe.start):(++we,_e[we]=se)}_e.length=we+1;let re=t.getParameter(i.UNPACK_ROW_LENGTH),ae=t.getParameter(i.UNPACK_SKIP_PIXELS),ye=t.getParameter(i.UNPACK_SKIP_ROWS);t.pixelStorei(i.UNPACK_ROW_LENGTH,C.width);for(let F=0,oe=_e.length;F<oe;F++){let se=_e[F],Me=Math.floor(se.start/4),xe=Math.ceil(se.count/4),ve=Me%C.width,Fe=Math.floor(Me/C.width),nt=xe,me=1;t.pixelStorei(i.UNPACK_SKIP_PIXELS,ve),t.pixelStorei(i.UNPACK_SKIP_ROWS,Fe),t.texSubImage2D(i.TEXTURE_2D,0,ve,Fe,nt,me,K,fe,C.data)}D.clearUpdateRanges(),t.pixelStorei(i.UNPACK_ROW_LENGTH,re),t.pixelStorei(i.UNPACK_SKIP_PIXELS,ae),t.pixelStorei(i.UNPACK_SKIP_ROWS,ye)}}function Qe(D,C,K){let fe=i.TEXTURE_2D;(C.isDataArrayTexture||C.isCompressedArrayTexture)&&(fe=i.TEXTURE_2D_ARRAY),C.isData3DTexture&&(fe=i.TEXTURE_3D);let ce=le(D,C),_e=C.source;t.bindTexture(fe,D.__webglTexture,i.TEXTURE0+K);let we=n.get(_e);if(_e.version!==we.__version||ce===!0){if(t.activeTexture(i.TEXTURE0+K),(typeof ImageBitmap<"u"&&C.image instanceof ImageBitmap)===!1){let me=pt.getPrimaries(pt.workingColorSpace),Oe=C.colorSpace===ts?null:pt.getPrimaries(C.colorSpace),et=C.colorSpace===ts||me===Oe?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,C.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,C.premultiplyAlpha),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,et)}t.pixelStorei(i.UNPACK_ALIGNMENT,C.unpackAlignment);let ae=v(C.image,!1,s.maxTextureSize);ae=ke(C,ae);let ye=r.convert(C.format,C.colorSpace),F=r.convert(C.type),oe=b(C.internalFormat,ye,F,C.normalized,C.colorSpace,C.isVideoTexture);ue(fe,C);let se,Me=C.mipmaps,xe=C.isVideoTexture!==!0,ve=we.__version===void 0||ce===!0,Fe=_e.dataReady,nt=y(C,ae);if(C.isDepthTexture)oe=x(C.format===es,C.type),ve&&(xe?t.texStorage2D(i.TEXTURE_2D,1,oe,ae.width,ae.height):t.texImage2D(i.TEXTURE_2D,0,oe,ae.width,ae.height,0,ye,F,null));else if(C.isDataTexture)if(Me.length>0){xe&&ve&&t.texStorage2D(i.TEXTURE_2D,nt,oe,Me[0].width,Me[0].height);for(let me=0,Oe=Me.length;me<Oe;me++)se=Me[me],xe?Fe&&t.texSubImage2D(i.TEXTURE_2D,me,0,0,se.width,se.height,ye,F,se.data):t.texImage2D(i.TEXTURE_2D,me,oe,se.width,se.height,0,ye,F,se.data);C.generateMipmaps=!1}else xe?(ve&&t.texStorage2D(i.TEXTURE_2D,nt,oe,ae.width,ae.height),Fe&&ze(C,ae,ye,F)):t.texImage2D(i.TEXTURE_2D,0,oe,ae.width,ae.height,0,ye,F,ae.data);else if(C.isCompressedTexture)if(C.isCompressedArrayTexture){xe&&ve&&t.texStorage3D(i.TEXTURE_2D_ARRAY,nt,oe,Me[0].width,Me[0].height,ae.depth);for(let me=0,Oe=Me.length;me<Oe;me++)if(se=Me[me],C.format!==Mi)if(ye!==null)if(xe){if(Fe)if(C.layerUpdates.size>0){let et=Eu(se.width,se.height,C.format,C.type);for(let Pe of C.layerUpdates){let Rt=se.data.subarray(Pe*et/se.data.BYTES_PER_ELEMENT,(Pe+1)*et/se.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,me,0,0,Pe,se.width,se.height,1,ye,Rt)}}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,me,0,0,0,se.width,se.height,ae.depth,ye,se.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,me,oe,se.width,se.height,ae.depth,0,se.data,0,0);else Be("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else xe?Fe&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,me,0,0,0,se.width,se.height,ae.depth,ye,F,se.data):t.texImage3D(i.TEXTURE_2D_ARRAY,me,oe,se.width,se.height,ae.depth,0,ye,F,se.data);C.layerUpdates.size>0&&C.clearLayerUpdates()}else{xe&&ve&&t.texStorage2D(i.TEXTURE_2D,nt,oe,Me[0].width,Me[0].height);for(let me=0,Oe=Me.length;me<Oe;me++)se=Me[me],C.format!==Mi?ye!==null?xe?Fe&&t.compressedTexSubImage2D(i.TEXTURE_2D,me,0,0,se.width,se.height,ye,se.data):t.compressedTexImage2D(i.TEXTURE_2D,me,oe,se.width,se.height,0,se.data):Be("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):xe?Fe&&t.texSubImage2D(i.TEXTURE_2D,me,0,0,se.width,se.height,ye,F,se.data):t.texImage2D(i.TEXTURE_2D,me,oe,se.width,se.height,0,ye,F,se.data)}else if(C.isDataArrayTexture)if(xe){if(ve&&t.texStorage3D(i.TEXTURE_2D_ARRAY,nt,oe,ae.width,ae.height,ae.depth),Fe)if(C.layerUpdates.size>0){let me=Eu(ae.width,ae.height,C.format,C.type);for(let Oe of C.layerUpdates){let et=ae.data.subarray(Oe*me/ae.data.BYTES_PER_ELEMENT,(Oe+1)*me/ae.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,Oe,ae.width,ae.height,1,ye,F,et)}C.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,ae.width,ae.height,ae.depth,ye,F,ae.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,oe,ae.width,ae.height,ae.depth,0,ye,F,ae.data);else if(C.isData3DTexture)xe?(ve&&t.texStorage3D(i.TEXTURE_3D,nt,oe,ae.width,ae.height,ae.depth),Fe&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,ae.width,ae.height,ae.depth,ye,F,ae.data)):t.texImage3D(i.TEXTURE_3D,0,oe,ae.width,ae.height,ae.depth,0,ye,F,ae.data);else if(C.isFramebufferTexture){if(ve)if(xe)t.texStorage2D(i.TEXTURE_2D,nt,oe,ae.width,ae.height);else{let me=ae.width,Oe=ae.height;for(let et=0;et<nt;et++)t.texImage2D(i.TEXTURE_2D,et,oe,me,Oe,0,ye,F,null),me>>=1,Oe>>=1}}else if(C.isHTMLTexture){if("texElementImage2D"in i){let me=i.canvas;if(me.hasAttribute("layoutsubtree")||me.setAttribute("layoutsubtree","true"),ae.parentNode!==me){me.appendChild(ae),d.add(C),me.onpaint=Oe=>{let et=Oe.changedElements;for(let Pe of d)et.includes(Pe.image)&&(Pe.needsUpdate=!0)},me.requestPaint();return}if(i.texElementImage2D.length===3)i.texElementImage2D(i.TEXTURE_2D,i.RGBA8,ae);else{let et=i.RGBA,Pe=i.RGBA,Rt=i.UNSIGNED_BYTE;i.texElementImage2D(i.TEXTURE_2D,0,et,Pe,Rt,ae)}i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(Me.length>0){if(xe&&ve){let me=Ye(Me[0]);t.texStorage2D(i.TEXTURE_2D,nt,oe,me.width,me.height)}for(let me=0,Oe=Me.length;me<Oe;me++)se=Me[me],xe?Fe&&t.texSubImage2D(i.TEXTURE_2D,me,0,0,ye,F,se):t.texImage2D(i.TEXTURE_2D,me,oe,ye,F,se);C.generateMipmaps=!1}else if(xe){if(ve){let me=Ye(ae);t.texStorage2D(i.TEXTURE_2D,nt,oe,me.width,me.height)}Fe&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,ye,F,ae)}else t.texImage2D(i.TEXTURE_2D,0,oe,ye,F,ae);S(C)&&C.mipmapsAutoUpdate===!0&&M(fe),we.__version=_e.version,C.onUpdate&&C.onUpdate(C)}D.__version=C.version}function bt(D,C,K){if(C.image.length!==6)return;let fe=le(D,C),ce=C.source;t.bindTexture(i.TEXTURE_CUBE_MAP,D.__webglTexture,i.TEXTURE0+K);let _e=n.get(ce);if(ce.version!==_e.__version||fe===!0){t.activeTexture(i.TEXTURE0+K);let we=pt.getPrimaries(pt.workingColorSpace),re=C.colorSpace===ts?null:pt.getPrimaries(C.colorSpace),ae=C.colorSpace===ts||we===re?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,C.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,C.premultiplyAlpha),t.pixelStorei(i.UNPACK_ALIGNMENT,C.unpackAlignment),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,ae);let ye=C.isCompressedTexture||C.image[0].isCompressedTexture,F=C.image[0]&&C.image[0].isDataTexture,oe=[];for(let Pe=0;Pe<6;Pe++)!ye&&!F?oe[Pe]=v(C.image[Pe],!0,s.maxCubemapSize):oe[Pe]=F?C.image[Pe].image:C.image[Pe],oe[Pe]=ke(C,oe[Pe]);let se=oe[0],Me=r.convert(C.format,C.colorSpace),xe=r.convert(C.type),ve=b(C.internalFormat,Me,xe,C.normalized,C.colorSpace),Fe=C.isVideoTexture!==!0,nt=_e.__version===void 0||fe===!0,me=ce.dataReady,Oe=y(C,se);ue(i.TEXTURE_CUBE_MAP,C);let et;if(C.isDepthTexture){if(ve=x(C.format===es,C.type),nt)if(Fe)t.texStorage2D(i.TEXTURE_CUBE_MAP,1,ve,se.width,se.height);else for(let Pe=0;Pe<6;Pe++)t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Pe,0,ve,se.width,se.height,0,Me,xe,null)}else if(ye){Fe&&nt&&t.texStorage2D(i.TEXTURE_CUBE_MAP,Oe,ve,se.width,se.height);for(let Pe=0;Pe<6;Pe++){et=oe[Pe].mipmaps;for(let Rt=0;Rt<et.length;Rt++){let cn=et[Rt];C.format!==Mi?Me!==null?Fe?me&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Pe,Rt,0,0,cn.width,cn.height,Me,cn.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Pe,Rt,ve,cn.width,cn.height,0,cn.data):Be("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Fe?me&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Pe,Rt,0,0,cn.width,cn.height,Me,xe,cn.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Pe,Rt,ve,cn.width,cn.height,0,Me,xe,cn.data)}}}else{if(et=C.mipmaps,Fe&&nt){et.length>0&&Oe++;let Pe=Ye(oe[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,Oe,ve,Pe.width,Pe.height)}for(let Pe=0;Pe<6;Pe++)if(F){Fe?me&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Pe,0,0,0,oe[Pe].width,oe[Pe].height,Me,xe,oe[Pe].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Pe,0,ve,oe[Pe].width,oe[Pe].height,0,Me,xe,oe[Pe].data);for(let Rt=0;Rt<et.length;Rt++){let rs=et[Rt].image[Pe].image;Fe?me&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Pe,Rt+1,0,0,rs.width,rs.height,Me,xe,rs.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Pe,Rt+1,ve,rs.width,rs.height,0,Me,xe,rs.data)}}else{Fe?me&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Pe,0,0,0,Me,xe,oe[Pe]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Pe,0,ve,Me,xe,oe[Pe]);for(let Rt=0;Rt<et.length;Rt++){let cn=et[Rt];Fe?me&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Pe,Rt+1,0,0,Me,xe,cn.image[Pe]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Pe,Rt+1,ve,Me,xe,cn.image[Pe])}}}S(C)&&C.mipmapsAutoUpdate===!0&&M(i.TEXTURE_CUBE_MAP),_e.__version=ce.version,C.onUpdate&&C.onUpdate(C)}D.__version=C.version}function He(D,C,K,fe,ce,_e){let we=r.convert(K.format,K.colorSpace),re=r.convert(K.type),ae=b(K.internalFormat,we,re,K.normalized,K.colorSpace),ye=n.get(C),F=n.get(K);if(F.__renderTarget=C,!ye.__hasExternalTextures){let oe=Math.max(1,C.width>>_e),se=Math.max(1,C.height>>_e);ce===i.TEXTURE_3D||ce===i.TEXTURE_2D_ARRAY?t.texImage3D(ce,_e,ae,oe,se,C.depth,0,we,re,null):t.texImage2D(ce,_e,ae,oe,se,0,we,re,null)}t.bindFramebuffer(i.FRAMEBUFFER,D),Se(C)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,fe,ce,F.__webglTexture,0,Nt(C)):(ce===i.TEXTURE_2D||ce>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&ce<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,fe,ce,F.__webglTexture,_e),t.bindFramebuffer(i.FRAMEBUFFER,null)}function qt(D,C,K){if(i.bindRenderbuffer(i.RENDERBUFFER,D),C.depthBuffer){let fe=C.depthTexture,ce=fe&&fe.isDepthTexture?fe.type:null,_e=x(C.stencilBuffer,ce),we=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;Se(C)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Nt(C),_e,C.width,C.height):K?i.renderbufferStorageMultisample(i.RENDERBUFFER,Nt(C),_e,C.width,C.height):i.renderbufferStorage(i.RENDERBUFFER,_e,C.width,C.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,we,i.RENDERBUFFER,D)}else{let fe=C.textures;for(let ce=0;ce<fe.length;ce++){let _e=fe[ce],we=r.convert(_e.format,_e.colorSpace),re=r.convert(_e.type),ae=b(_e.internalFormat,we,re,_e.normalized,_e.colorSpace);Se(C)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Nt(C),ae,C.width,C.height):K?i.renderbufferStorageMultisample(i.RENDERBUFFER,Nt(C),ae,C.width,C.height):i.renderbufferStorage(i.RENDERBUFFER,ae,C.width,C.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function It(D,C,K){let fe=C.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(i.FRAMEBUFFER,D),!(C.depthTexture&&C.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let ce=n.get(C.depthTexture);ce.__renderTarget=C;let _e=fe?C.depthTexture.image[0]:C.depthTexture.image;(!ce.__webglTexture||_e.width!==C.width||_e.height!==C.height)&&(_e.width=C.width,_e.height=C.height,C.depthTexture.needsUpdate=!0),fe?X(C.depthTexture,0):ee(C.depthTexture,0);let we=ce.__webglTexture,re=Nt(C),ae=fe?i.TEXTURE_CUBE_MAP_POSITIVE_X+K:i.TEXTURE_2D,ye=C.depthTexture.format===es?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(C.depthTexture.format===Zi)Se(C)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ye,ae,we,0,re):i.framebufferTexture2D(i.FRAMEBUFFER,ye,ae,we,0);else if(C.depthTexture.format===es)Se(C)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ye,ae,we,0,re):i.framebufferTexture2D(i.FRAMEBUFFER,ye,ae,we,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function sn(D){let C=n.get(D),K=D.isWebGLCubeRenderTarget===!0;if(C.__boundDepthTexture!==D.depthTexture){let fe=D.depthTexture;if(C.__depthDisposeCallback&&C.__depthDisposeCallback(),fe){let ce=()=>{delete C.__boundDepthTexture,delete C.__depthDisposeCallback,fe.removeEventListener("dispose",ce)};fe.addEventListener("dispose",ce),C.__depthDisposeCallback=ce}C.__boundDepthTexture=fe}if(D.depthTexture&&!C.__autoAllocateDepthBuffer)if(K)for(let fe=0;fe<6;fe++)It(C.__webglFramebuffer[fe],D,fe);else D.texture.mipmaps.length>0?It(C.__webglFramebuffer[0],D,0):It(C.__webglFramebuffer,D,0);else if(K){C.__webglDepthbuffer=[];for(let fe=0;fe<6;fe++)if(t.bindFramebuffer(i.FRAMEBUFFER,C.__webglFramebuffer[fe]),C.__webglDepthbuffer[fe]===void 0)C.__webglDepthbuffer[fe]=i.createRenderbuffer(),qt(C.__webglDepthbuffer[fe],D,!1);else{let ce=D.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,_e=C.__webglDepthbuffer[fe];i.bindRenderbuffer(i.RENDERBUFFER,_e),i.framebufferRenderbuffer(i.FRAMEBUFFER,ce,i.RENDERBUFFER,_e)}}else if(D.texture.mipmaps.length>0?t.bindFramebuffer(i.FRAMEBUFFER,C.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,C.__webglFramebuffer),C.__webglDepthbuffer===void 0)C.__webglDepthbuffer=i.createRenderbuffer(),qt(C.__webglDepthbuffer,D,!1);else{let ce=D.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,_e=C.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,_e),i.framebufferRenderbuffer(i.FRAMEBUFFER,ce,i.RENDERBUFFER,_e)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function rn(D,C,K){let fe=n.get(D);C!==void 0&&He(fe.__webglFramebuffer,D,D.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),K!==void 0&&sn(D)}function en(D){let C=D.texture,K=n.get(D),fe=n.get(C);D.addEventListener("dispose",I),E(D);let ce=D.textures,_e=D.isWebGLCubeRenderTarget===!0,we=ce.length>1;if(we||(fe.__webglTexture===void 0&&(fe.__webglTexture=i.createTexture()),fe.__version=C.version,a.memory.textures++),_e){K.__webglFramebuffer=[];for(let re=0;re<6;re++)if(C.mipmaps.length>0){K.__webglFramebuffer[re]=[];for(let ae=0;ae<C.mipmaps.length;ae++)K.__webglFramebuffer[re][ae]=i.createFramebuffer()}else K.__webglFramebuffer[re]=i.createFramebuffer()}else{if(C.mipmaps.length>0){K.__webglFramebuffer=[];for(let re=0;re<C.mipmaps.length;re++)K.__webglFramebuffer[re]=i.createFramebuffer()}else K.__webglFramebuffer=i.createFramebuffer();if(we)for(let re=0,ae=ce.length;re<ae;re++){let ye=n.get(ce[re]);ye.__webglTexture===void 0&&(ye.__webglTexture=i.createTexture(),a.memory.textures++)}if(D.samples>0&&Se(D)===!1){K.__webglMultisampledFramebuffer=i.createFramebuffer(),K.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,K.__webglMultisampledFramebuffer);for(let re=0;re<ce.length;re++){let ae=ce[re];K.__webglColorRenderbuffer[re]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,K.__webglColorRenderbuffer[re]);let ye=r.convert(ae.format,ae.colorSpace),F=r.convert(ae.type),oe=b(ae.internalFormat,ye,F,ae.normalized,ae.colorSpace,D.isXRRenderTarget===!0),se=Nt(D);i.renderbufferStorageMultisample(i.RENDERBUFFER,se,oe,D.width,D.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+re,i.RENDERBUFFER,K.__webglColorRenderbuffer[re])}i.bindRenderbuffer(i.RENDERBUFFER,null),D.depthBuffer&&(K.__webglDepthRenderbuffer=i.createRenderbuffer(),qt(K.__webglDepthRenderbuffer,D,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(_e){t.bindTexture(i.TEXTURE_CUBE_MAP,fe.__webglTexture),ue(i.TEXTURE_CUBE_MAP,C);for(let re=0;re<6;re++)if(C.mipmaps.length>0)for(let ae=0;ae<C.mipmaps.length;ae++)He(K.__webglFramebuffer[re][ae],D,C,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+re,ae);else He(K.__webglFramebuffer[re],D,C,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+re,0);S(C)?M(i.TEXTURE_CUBE_MAP):C.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,C.mipmaps.length-1),t.unbindTexture()}else if(we){for(let re=0,ae=ce.length;re<ae;re++){let ye=ce[re],F=n.get(ye),oe=i.TEXTURE_2D;(D.isWebGL3DRenderTarget||D.isWebGLArrayRenderTarget)&&(oe=D.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(oe,F.__webglTexture),ue(oe,ye),He(K.__webglFramebuffer,D,ye,i.COLOR_ATTACHMENT0+re,oe,0),S(ye)&&M(oe)}t.unbindTexture()}else{let re=i.TEXTURE_2D;if((D.isWebGL3DRenderTarget||D.isWebGLArrayRenderTarget)&&(re=D.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(re,fe.__webglTexture),ue(re,C),C.mipmaps.length>0)for(let ae=0;ae<C.mipmaps.length;ae++)He(K.__webglFramebuffer[ae],D,C,i.COLOR_ATTACHMENT0,re,ae);else He(K.__webglFramebuffer,D,C,i.COLOR_ATTACHMENT0,re,0);S(C)?M(re):C.mipmaps.length>0&&i.texParameteri(re,i.TEXTURE_MAX_LEVEL,C.mipmaps.length-1),t.unbindTexture()}D.depthBuffer&&sn(D)}function H(D){let C=D.textures;for(let K=0,fe=C.length;K<fe;K++){let ce=C[K];if(S(ce)&&ce.mipmapsAutoUpdate===!0){let _e=w(D),we=n.get(ce).__webglTexture;t.bindTexture(_e,we),M(_e),t.unbindTexture()}}}let On=[];function Bt(D){if(D.samples>0){if(Se(D)===!1){let C=D.textures,K=D.width,fe=D.height,ce=i.COLOR_BUFFER_BIT,_e=D.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,we=n.get(D),re=C.length>1;if(re)for(let ye=0;ye<C.length;ye++)t.bindFramebuffer(i.FRAMEBUFFER,we.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ye,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,we.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+ye,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,we.__webglMultisampledFramebuffer),D.texture.mipmaps.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,we.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,we.__webglFramebuffer);for(let ye=0;ye<C.length;ye++){if(D.resolveDepthBuffer&&(D.depthBuffer&&(ce|=i.DEPTH_BUFFER_BIT),D.stencilBuffer&&D.resolveStencilBuffer&&(ce|=i.STENCIL_BUFFER_BIT)),re){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,we.__webglColorRenderbuffer[ye]);let F=n.get(C[ye]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,F,0)}i.blitFramebuffer(0,0,K,fe,0,0,K,fe,ce,i.NEAREST),c===!0&&(On.length=0,On.push(i.COLOR_ATTACHMENT0+ye),D.depthBuffer&&D.storeMultisampledDepthBuffer===!1&&On.push(_e),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,On))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),re)for(let ye=0;ye<C.length;ye++){t.bindFramebuffer(i.FRAMEBUFFER,we.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ye,i.RENDERBUFFER,we.__webglColorRenderbuffer[ye]);let F=n.get(C[ye]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,we.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+ye,i.TEXTURE_2D,F,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,we.__webglMultisampledFramebuffer)}else if(D.depthBuffer&&D.storeMultisampledDepthBuffer===!1&&c){let C=D.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[C])}}}function Nt(D){return Math.min(s.maxSamples,D.samples)}function Se(D){let C=n.get(D);return D.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&C.__useRenderToTexture!==!1}function Zt(D){let C=a.render.frame;h.get(D)!==C&&(h.set(D,C),D.update())}function ke(D,C){let K=D.colorSpace,fe=D.format,ce=D.type;return D.isCompressedTexture===!0||D.isVideoTexture===!0||K!==Ma&&K!==ts&&(pt.getTransfer(K)===wt?(fe!==Mi||ce!==gn)&&Be("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):We("WebGLTextures: Unsupported texture color space:",K)),C}function Ye(D){return typeof HTMLImageElement<"u"&&D instanceof HTMLImageElement?(l.width=D.naturalWidth||D.width,l.height=D.naturalHeight||D.height):typeof VideoFrame<"u"&&D instanceof VideoFrame?(l.width=D.displayWidth,l.height=D.displayHeight):(l.width=D.width,l.height=D.height),l}this.allocateTextureUnit=ie,this.resetTextureUnits=W,this.getTextureUnits=L,this.setTextureUnits=k,this.setTexture2D=ee,this.setTexture2DArray=Y,this.setTexture3D=Z,this.setTextureCube=X,this.rebindTextures=rn,this.setupRenderTarget=en,this.updateRenderTargetMipmap=H,this.updateMultisampleRenderTarget=Bt,this.setupDepthRenderbuffer=sn,this.setupFrameBufferTexture=He,this.useMultisampledRTT=Se,this.dispose=O}function wv(i,e){function t(n,s=ts){let r,a=pt.getTransfer(s);if(n===gn)return i.UNSIGNED_BYTE;if(n===Jl)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Kl)return i.UNSIGNED_SHORT_5_5_5_1;if(n===cu)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===hu)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===ou)return i.BYTE;if(n===lu)return i.SHORT;if(n===kr)return i.UNSIGNED_SHORT;if(n===Zl)return i.INT;if(n===$n)return i.UNSIGNED_INT;if(n===ri)return i.FLOAT;if(n===Dn)return i.HALF_FLOAT;if(n===uu)return i.ALPHA;if(n===du)return i.RGB;if(n===Mi)return i.RGBA;if(n===Zi)return i.DEPTH_COMPONENT;if(n===es)return i.DEPTH_STENCIL;if(n===jl)return i.RED;if(n===Ql)return i.RED_INTEGER;if(n===Ms)return i.RG;if(n===ec)return i.RG_INTEGER;if(n===tc)return i.RGBA_INTEGER;if(n===Ja||n===Ka||n===ja||n===Qa)if(a===wt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Ja)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Ka)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===ja)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Qa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Ja)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Ka)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===ja)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Qa)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===nc||n===ic||n===sc||n===rc)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===nc)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===ic)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===sc)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===rc)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===ac||n===oc||n===lc||n===cc||n===hc||n===eo||n===uc)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===ac||n===oc)return a===wt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===lc)return a===wt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===cc)return r.COMPRESSED_R11_EAC;if(n===hc)return r.COMPRESSED_SIGNED_R11_EAC;if(n===eo)return r.COMPRESSED_RG11_EAC;if(n===uc)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===dc||n===fc||n===pc||n===mc||n===gc||n===xc||n===_c||n===vc||n===yc||n===Mc||n===Sc||n===bc||n===wc||n===Tc)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===dc)return a===wt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===fc)return a===wt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===pc)return a===wt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===mc)return a===wt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===gc)return a===wt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===xc)return a===wt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===_c)return a===wt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===vc)return a===wt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===yc)return a===wt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Mc)return a===wt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Sc)return a===wt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===bc)return a===wt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===wc)return a===wt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Tc)return a===wt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Ac||n===Ec||n===Cc)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===Ac)return a===wt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Ec)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Cc)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Rc||n===Pc||n===to||n===Ic)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===Rc)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Pc)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===to)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Ic)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Ys?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var Tv=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Av=`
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

}`,Vu=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new Ua(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new Kt({vertexShader:Tv,fragmentShader:Av,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new At(new In(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Gu=class extends Ei{constructor(e,t){super();let n=this,s=null,r=1,a=null,o="local-floor",c=1,l=null,h=null,d=null,u=null,f=null,g=null,_=typeof XRWebGLBinding<"u",m=new Vu,p={},v=t.getContextAttributes(),S=null,M=null,w=[],b=[],x=new Re,y=null,E=null,T=new dn;T.viewport=new xt;let A=new dn;A.viewport=new xt;let I=[T,A],N=new Wl,P=null,O=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(V){let ee=w[V];return ee===void 0&&(ee=new Rr,w[V]=ee),ee.getTargetRaySpace()},this.getControllerGrip=function(V){let ee=w[V];return ee===void 0&&(ee=new Rr,w[V]=ee),ee.getGripSpace()},this.getHand=function(V){let ee=w[V];return ee===void 0&&(ee=new Rr,w[V]=ee),ee.getHandSpace()};function G(V){let ee=b.indexOf(V.inputSource);if(ee===-1)return;let Y=w[ee];Y!==void 0&&(Y.update(V.inputSource,V.frame,l||a),Y.dispatchEvent({type:V.type,data:V.inputSource}))}function U(){s.removeEventListener("select",G),s.removeEventListener("selectstart",G),s.removeEventListener("selectend",G),s.removeEventListener("squeeze",G),s.removeEventListener("squeezestart",G),s.removeEventListener("squeezeend",G),s.removeEventListener("end",U),s.removeEventListener("inputsourceschange",ne);for(let V=0;V<w.length;V++){let ee=b[V];ee!==null&&(b[V]=null,w[V].disconnect(ee))}P=null,O=null,m.reset();for(let V in p)delete p[V];if(e.setRenderTarget(S),f=null,u=null,d=null,s=null,M=null,ie.stop(),n.isPresenting=!1,e.setPixelRatio(y),e.setSize(x.width,x.height,!1),E!==null){let V=E.camera;V.fov=E.fov,V.zoom=E.zoom,V.updateProjectionMatrix(),E=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(V){r=V,n.isPresenting===!0&&Be("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(V){o=V,n.isPresenting===!0&&Be("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||a},this.setReferenceSpace=function(V){l=V},this.getBaseLayer=function(){return u!==null?u:f},this.getBinding=function(){return d===null&&_&&(d=new XRWebGLBinding(s,t)),d},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(V){if(s=V,s!==null){if(S=e.getRenderTarget(),s.addEventListener("select",G),s.addEventListener("selectstart",G),s.addEventListener("selectend",G),s.addEventListener("squeeze",G),s.addEventListener("squeezestart",G),s.addEventListener("squeezeend",G),s.addEventListener("end",U),s.addEventListener("inputsourceschange",ne),v.xrCompatible!==!0&&await t.makeXRCompatible(),y=e.getPixelRatio(),e.getSize(x),_&&"createProjectionLayer"in XRWebGLBinding.prototype){let Y=null,Z=null,X=null;v.depth&&(X=v.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,Y=v.stencil?es:Zi,Z=v.stencil?Ys:$n);let Q={colorFormat:t.RGBA8,depthFormat:X,scaleFactor:r};d=this.getBinding(),u=d.createProjectionLayer(Q),s.updateRenderState({layers:[u]}),e.setPixelRatio(1),e.setSize(u.textureWidth,u.textureHeight,!1),M=new pn(u.textureWidth,u.textureHeight,{format:Mi,type:gn,depthTexture:new _i(u.textureWidth,u.textureHeight,Z,void 0,void 0,void 0,void 0,void 0,void 0,Y),stencilBuffer:v.stencil,colorSpace:e.outputColorSpace,samples:v.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}else{let Y={antialias:v.antialias,alpha:!0,depth:v.depth,stencil:v.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,t,Y),s.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),M=new pn(f.framebufferWidth,f.framebufferHeight,{format:Mi,type:gn,colorSpace:e.outputColorSpace,stencilBuffer:v.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}M.isXRRenderTarget=!0,this.setFoveation(c),l=null,a=await s.requestReferenceSpace(o),ie.setContext(s),ie.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function ne(V){for(let ee=0;ee<V.removed.length;ee++){let Y=V.removed[ee],Z=b.indexOf(Y);Z>=0&&(b[Z]=null,w[Z].disconnect(Y))}for(let ee=0;ee<V.added.length;ee++){let Y=V.added[ee],Z=b.indexOf(Y);if(Z===-1){for(let Q=0;Q<w.length;Q++)if(Q>=b.length){b.push(Y),Z=Q;break}else if(b[Q]===null){b[Q]=Y,Z=Q;break}if(Z===-1)break}let X=w[Z];X&&X.connect(Y)}}function q(V,ee){ee===null?V.matrixWorld.copy(V.matrix):V.matrixWorld.multiplyMatrices(ee.matrixWorld,V.matrix),V.matrixWorldInverse.copy(V.matrixWorld).invert()}this.updateCamera=function(V){if(s===null)return;let ee=V.near,Y=V.far;m.texture!==null&&(m.depthNear>0&&(ee=m.depthNear),m.depthFar>0&&(Y=m.depthFar)),N.near=A.near=T.near=ee,N.far=A.far=T.far=Y,(P!==N.near||O!==N.far)&&(s.updateRenderState({depthNear:N.near,depthFar:N.far}),P=N.near,O=N.far),N.layers.mask=V.layers.mask|6,T.layers.mask=N.layers.mask&-5,A.layers.mask=N.layers.mask&-3;let Z=V.parent,X=N.cameras;q(N,Z);for(let Q=0;Q<X.length;Q++)q(X[Q],Z);N.projectionMatrix.copy(T.projectionMatrix),N.projectionMatrixInverse.copy(T.projectionMatrixInverse),E===null&&V.isPerspectiveCamera&&(E={camera:V,fov:V.fov,zoom:V.zoom}),W(V,N,Z)};function W(V,ee,Y){Y===null?V.matrix.copy(ee.matrixWorld):(V.matrix.copy(Y.matrixWorld),V.matrix.invert(),V.matrix.multiply(ee.matrixWorld)),V.matrix.decompose(V.position,V.quaternion,V.scale),V.updateMatrixWorld(!0),V.projectionMatrix.copy(ee.projectionMatrix),V.projectionMatrixInverse.copy(ee.projectionMatrixInverse),V.isPerspectiveCamera&&(V.fov=Vs*2*Math.atan(1/V.projectionMatrix.elements[5]),V.zoom=1)}this.getCamera=function(){return N},this.getFoveation=function(){if(!(u===null&&f===null))return c},this.setFoveation=function(V){c=V,u!==null&&(u.fixedFoveation=V),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=V)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(N)},this.getCameraTexture=function(V){return p[V]};let L=null;function k(V,ee){if(h=ee.getViewerPose(l||a),g=ee,h!==null){let Y=h.views;f!==null&&(e.setRenderTargetFramebuffer(M,f.framebuffer),e.setRenderTarget(M));let Z=!1;Y.length!==N.cameras.length&&(N.cameras.length=0,Z=!0);for(let he=0;he<Y.length;he++){let ue=Y[he],le=null;if(f!==null)le=f.getViewport(ue);else{let ze=d.getViewSubImage(u,ue);le=ze.viewport,he===0&&(e.setRenderTargetTextures(M,ze.colorTexture,ze.depthStencilTexture),e.setRenderTarget(M))}let ge=I[he];ge===void 0&&(ge=new dn,ge.layers.enable(he),ge.viewport=new xt,I[he]=ge),ge.matrix.fromArray(ue.transform.matrix),ge.matrix.decompose(ge.position,ge.quaternion,ge.scale),ge.projectionMatrix.fromArray(ue.projectionMatrix),ge.projectionMatrixInverse.copy(ge.projectionMatrix).invert(),ge.viewport.set(le.x,le.y,le.width,le.height),he===0&&(N.matrix.copy(ge.matrix),N.matrix.decompose(N.position,N.quaternion,N.scale)),Z===!0&&N.cameras.push(ge)}let X=s.enabledFeatures;if(X&&X.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&_){d=n.getBinding();let he=d.getDepthInformation(Y[0]);he&&he.isValid&&he.texture&&m.init(he,s.renderState)}if(X&&X.includes("camera-access")&&_){e.state.unbindTexture(),d=n.getBinding();for(let he=0;he<Y.length;he++){let ue=Y[he].camera;if(ue){let le=p[ue];le||(le=new Ua,p[ue]=le);let ge=d.getCameraImage(ue);le.sourceTexture=ge}}}}for(let Y=0;Y<w.length;Y++){let Z=b[Y],X=w[Y];Z!==null&&X!==void 0&&X.update(Z,ee,l||a)}L&&L(V,ee),ee.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:ee}),g=null}let ie=new xp;ie.setAnimationLoop(k),this.setAnimationLoop=function(V){L=V},this.dispose=function(){}}},Ev=new lt,Ep=new Xe;Ep.set(-1,0,0,0,1,0,0,0,1);function Cv(i,e){function t(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function n(m,p){p.color.getRGB(m.fogColor.value,wu(i)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function s(m,p,v,S,M){p.isNodeMaterial?p.uniformsNeedUpdate=!1:p.isMeshBasicMaterial?r(m,p):p.isMeshLambertMaterial?(r(m,p),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)):p.isMeshToonMaterial?(r(m,p),d(m,p)):p.isMeshPhongMaterial?(r(m,p),h(m,p),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)):p.isMeshStandardMaterial?(r(m,p),u(m,p),p.isMeshPhysicalMaterial&&f(m,p,M)):p.isMeshMatcapMaterial?(r(m,p),g(m,p)):p.isMeshDepthMaterial?r(m,p):p.isMeshDistanceMaterial?(r(m,p),_(m,p)):p.isMeshNormalMaterial?r(m,p):p.isLineBasicMaterial?(a(m,p),p.isLineDashedMaterial&&o(m,p)):p.isPointsMaterial?c(m,p,v,S):p.isSpriteMaterial?l(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,t(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===Ln&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,t(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===Ln&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,t(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,t(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,t(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);let v=e.get(p),S=v.envMap,M=v.envMapRotation;S&&(m.envMap.value=S,m.envMapRotation.value.setFromMatrix4(Ev.makeRotationFromEuler(M)).transpose(),S.isCubeTexture&&S.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(Ep),m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,t(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,t(p.aoMap,m.aoMapTransform))}function a(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform))}function o(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function c(m,p,v,S){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*v,m.scale.value=S*.5,p.map&&(m.map.value=p.map,t(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function l(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function h(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function d(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function u(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,t(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,t(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function f(m,p,v){m.ior.value=p.ior,p.diffuseRoughness>0&&(m.diffuseRoughness.value=p.diffuseRoughness,p.diffuseRoughnessMap&&(m.diffuseRoughnessMap.value=p.diffuseRoughnessMap,t(p.diffuseRoughnessMap,m.diffuseRoughnessMapTransform))),p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,t(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,t(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,t(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,t(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,t(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===Ln&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.retroreflectivity>0&&(m.retroreflectivity.value=p.retroreflectivity),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessMinimum,m.iridescenceThicknessMaximum.value=p.iridescenceThicknessMaximum,p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,t(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,t(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=v.texture,m.transmissionSamplerSize.value.set(v.width,v.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,t(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,t(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,t(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,t(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,t(p.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,p){p.matcap&&(m.matcap.value=p.matcap)}function _(m,p){let v=e.get(p).light;m.referencePosition.value.setFromMatrixPosition(v.matrixWorld),m.nearDistance.value=v.shadow.camera.near,m.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function Rv(i,e,t,n){let s={},r={};function a(v,S){let M=S.program;n.uniformBlockBinding(v,M,s[v.id])}function o(v,S){let M=s[v.id];M===void 0&&(g(v),M=c(v),s[v.id]=M,v.addEventListener("dispose",m));let w=S.program;n.updateUBOMapping(v,w);let b=e.render.frame;r[v.id]!==b&&(l(v),r[v.id]=b)}function c(v){let S=i.createBuffer(),M=v.__size,w=v.usage;return i.bindBuffer(i.UNIFORM_BUFFER,S),i.bufferData(i.UNIFORM_BUFFER,M,w),i.bindBuffer(i.UNIFORM_BUFFER,null),S}function l(v){let S=s[v.id],M=v.uniforms,w=v.__cache;i.bindBuffer(i.UNIFORM_BUFFER,S);for(let b=0,x=M.length;b<x;b++){let y=M[b];if(Array.isArray(y))for(let E=0,T=y.length;E<T;E++)h(y[E],b,E,w);else h(y,b,0,w)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function h(v,S,M,w){if(u(v,S,M,w)===!0){let b=v.__offset,x=v.value;if(Array.isArray(x)){let y=0;for(let E=0;E<x.length;E++){let T=x[E],A=_(T,!0);d(T,v.__data,y),y+=A.storage/Float32Array.BYTES_PER_ELEMENT}}else d(x,v.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,b,v.__data)}}function d(v,S,M){typeof v=="number"||typeof v=="boolean"?S[M]=v:v.isMatrix3?(S[M]=v.elements[0],S[M+1]=v.elements[1],S[M+2]=v.elements[2],S[M+3]=0,S[M+4]=v.elements[3],S[M+5]=v.elements[4],S[M+6]=v.elements[5],S[M+7]=0,S[M+8]=v.elements[6],S[M+9]=v.elements[7],S[M+10]=v.elements[8],S[M+11]=0):ArrayBuffer.isView(v)?S.set(v.subarray(0,S.length-M),M):v.toArray(S,M)}function u(v,S,M,w){let b=v.value,x=S+"_"+M;if(Array.isArray(b)){w[x]===void 0&&(w[x]=[]);let y=w[x],E=!1;for(let T=0;T<b.length;T++)f(b[T],y,T)===!0&&(E=!0);return E}return f(b,w,x)}function f(v,S,M){if(S[M]===void 0)return typeof v=="number"||typeof v=="boolean"?S[M]=v:ArrayBuffer.isView(v)?S[M]=v.slice():S[M]=v.clone(),!0;{let w=S[M];if(typeof v=="number"||typeof v=="boolean"){if(w!==v)return S[M]=v,!0}else{if(ArrayBuffer.isView(v))return!0;if(w.equals(v)===!1)return w.copy(v),!0}}return!1}function g(v){let S=v.uniforms,M=0,w=16;for(let x=0,y=S.length;x<y;x++){let E=Array.isArray(S[x])?S[x]:[S[x]];for(let T=0,A=E.length;T<A;T++){let I=E[T],N=Array.isArray(I.value)?I.value:[I.value],P=Array.isArray(S[x])||Array.isArray(I.value),O=M;for(let U=0,ne=N.length;U<ne;U++){let q=N[U],W=_(q,P),L=M%w,k=L%W.boundary,ie=L+k;M+=k,ie!==0&&w-ie<W.storage&&(M+=w-ie),U===0&&(O=M),M+=W.storage}let G=I.type==="int"?Int32Array:I.type==="uint"?Uint32Array:Float32Array;I.__data=new G((M-O)/Float32Array.BYTES_PER_ELEMENT),I.__offset=O}}let b=M%w;return b>0&&(M+=w-b),v.__size=M,v.__cache={},this}function _(v,S){let M={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(M.boundary=4,M.storage=4):v.isVector2?(M.boundary=8,M.storage=8):v.isVector3||v.isColor?(M.boundary=16,M.storage=12):v.isVector4?(M.boundary=16,M.storage=16):v.isMatrix3?(M.boundary=16,M.storage=48):v.isMatrix4?(M.boundary=16,M.storage=64):v.isTexture?Be("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(v)?(M.boundary=16,M.storage=v.byteLength):Be("WebGLRenderer: Unsupported uniform value type.",v),S===!0&&(M.boundary=16,M.storage=Math.ceil(M.storage/16)*16),M}function m(v){let S=v.target;S.removeEventListener("dispose",m),i.deleteBuffer(s[S.id]),delete s[S.id],delete r[S.id]}function p(){for(let v in s)i.deleteBuffer(s[v]);s={},r={}}return{bind:a,update:o,dispose:p}}var Pv=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Ii=null;function Iv(){return Ii===null&&(Ii=new Ki(Pv,16,16,Ms,Dn),Ii.name="DFG_LUT",Ii.minFilter=an,Ii.magFilter=an,Ii.wrapS=Ai,Ii.wrapT=Ai,Ii.generateMipmaps=!1,Ii.needsUpdate=!0),Ii}var Oc=class{constructor(e={}){let{canvas:t=Hf(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:d=!1,reversedDepthBuffer:u=!1,outputBufferType:f=gn}=e;this.isWebGLRenderer=!0;let g;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");g=n.getContextAttributes().alpha}else g=a;let _=f,m=new Set([tc,ec,Ql]),p=new Set([gn,$n,kr,Ys,Jl,Kl]),v=new Uint32Array(4),S=new Int32Array(4),M={textures:[],min:[],max:[],resolution:[]},w=null,b=null,x=[],y=[],E=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Pi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let T=this,A=!1,I=null,N=null,P=null,O=null;this._outputColorSpace=vn;let G=0,U=0,ne=null,q=-1,W=null,L=new xt,k=new xt,ie=null,V=new $e(0),ee=0,Y=t.width,Z=t.height,X=1,Q=null,de=null,he=new xt(0,0,Y,Z),ue=new xt(0,0,Y,Z),le=!1,ge=new ps,ze=new vl,Qe=!1,bt=!1,He=new lt,qt=new B,It=new xt,sn={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},rn=!1;function en(){return ne===null?X:1}let H=n;function On(R,z){return t.getContext(R,z)}let Bt,Nt,Se,Zt,ke,Ye,D,C,K,fe,ce,_e,we,re,ae,ye,F,oe,se,Me,xe,ve,Fe;try{let R={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:d};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"187"}`),t.addEventListener("webglcontextlost",Oe,!1),t.addEventListener("webglcontextrestored",et,!1),t.addEventListener("webglcontextcreationerror",Pe,!1),H===null){let z="webgl2";if(H=On(z,R),H===null)throw On(z)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}nt()}catch(R){throw t.removeEventListener("webglcontextlost",Oe,!1),t.removeEventListener("webglcontextrestored",et,!1),t.removeEventListener("webglcontextcreationerror",Pe,!1),We("WebGLRenderer: "+R.message),R}function nt(){Bt=new Gx(H),Bt.init(),xe=new wv(H,Bt),Nt=new Ix(H,Bt,e,xe),Se=new Sv(H,Bt),Nt.reversedDepthBuffer&&u&&Se.buffers.depth.setReversed(!0),N=H.createFramebuffer(),P=H.createFramebuffer(),O=H.createFramebuffer(),Zt=new Xx(H),ke=new lv,Ye=new bv(H,Bt,Se,ke,Nt,xe,Zt),D=new Vx(T),C=new Y0(H),ve=new Rx(H,C),K=new Hx(H,C,Zt,ve),fe=new Yx(H,K,C,ve,Zt),oe=new qx(H,Nt,Ye),ae=new Lx(ke),ce=new ov(T,D,Bt,Nt,ve,ae),_e=new Cv(T,ke),we=new hv,re=new gv(Bt),F=new Cx(T,D,Se,fe,g,c),ye=new Mv(T,fe,Nt),Fe=new Rv(H,Zt,Nt,Se),se=new Px(H,Bt,Zt),Me=new Wx(H,Bt,Zt),Zt.programs=ce.programs,T.capabilities=Nt,T.extensions=Bt,T.properties=ke,T.renderLists=we,T.shadowMap=ye,T.state=Se,T.info=Zt}_!==gn&&(E=new Zx(_,t.width,t.height,o,s,r));let me=new Gu(T,H);this.xr=me,this.getContext=function(){return H},this.getContextAttributes=function(){return H.getContextAttributes()},this.forceContextLoss=function(){let R=Bt.get("WEBGL_lose_context");R&&R.loseContext()},this.forceContextRestore=function(){let R=Bt.get("WEBGL_lose_context");R&&R.restoreContext()},this.getPixelRatio=function(){return X},this.setPixelRatio=function(R){R!==void 0&&(X=R,this.setSize(Y,Z,!1))},this.getSize=function(R){return R.set(Y,Z)},this.setSize=function(R,z,te=!0){if(me.isPresenting){Be("WebGLRenderer: Can't change size while VR device is presenting.");return}Y=R,Z=z,t.width=Math.floor(R*X),t.height=Math.floor(z*X),te===!0&&(t.style.width=R+"px",t.style.height=z+"px"),E!==null&&E.setSize(t.width,t.height),this.setViewport(0,0,R,z)},this.getDrawingBufferSize=function(R){return R.set(Y*X,Z*X).floor()},this.setDrawingBufferSize=function(R,z,te){Y=R,Z=z,X=te,t.width=Math.floor(R*te),t.height=Math.floor(z*te),this.setViewport(0,0,R,z)},this.setEffects=function(R){if(_===gn){We("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(R){for(let z=0;z<R.length;z++)if(R[z].isOutputPass===!0){Be("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}E.setEffects(R||[])},this.getCurrentViewport=function(R){return R.copy(L)},this.getViewport=function(R){return R.copy(he)},this.setViewport=function(R,z,te,J){R.isVector4?he.set(R.x,R.y,R.z,R.w):he.set(R,z,te,J),Se.viewport(L.copy(he).multiplyScalar(en()).round())},this.getScissor=function(R){return R.copy(ue)},this.setScissor=function(R,z,te,J){R.isVector4?ue.set(R.x,R.y,R.z,R.w):ue.set(R,z,te,J),Se.scissor(k.copy(ue).multiplyScalar(en()).round())},this.getScissorTest=function(){return le},this.setScissorTest=function(R){Se.setScissorTest(le=R)},this.setOpaqueSort=function(R){Q=R},this.setTransparentSort=function(R){de=R},this.getClearColor=function(R){return R.copy(F.getClearColor())},this.setClearColor=function(){F.setClearColor(...arguments)},this.getClearAlpha=function(){return F.getClearAlpha()},this.setClearAlpha=function(){F.setClearAlpha(...arguments)},this.clear=function(R=!0,z=!0,te=!0){let J=0;if(R){let j=!1;if(ne!==null){let Te=ne.texture.format;j=m.has(Te)}if(j){let Te=ne.texture.type,Le=p.has(Te),be=F.getClearColor(),Ie=F.getClearAlpha(),Ue=be.r,Je=be.g,dt=be.b;Le?(v[0]=Ue,v[1]=Je,v[2]=dt,v[3]=Ie,H.clearBufferuiv(H.COLOR,0,v)):(S[0]=Ue,S[1]=Je,S[2]=dt,S[3]=Ie,H.clearBufferiv(H.COLOR,0,S))}else J|=H.COLOR_BUFFER_BIT}z&&(J|=H.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),te&&(J|=H.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),J!==0&&H.clear(J)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(R){R.setRenderer(this),I=R},this.dispose=function(){t.removeEventListener("webglcontextlost",Oe,!1),t.removeEventListener("webglcontextrestored",et,!1),t.removeEventListener("webglcontextcreationerror",Pe,!1),F.dispose(),we.dispose(),re.dispose(),Ye.dispose(),ke.dispose(),D.dispose(),fe.dispose(),K.dispose(),ve.dispose(),Fe.dispose(),ce.dispose(),me.dispose(),me.removeEventListener("sessionstart",md),me.removeEventListener("sessionend",gd),Ns.stop()};function Oe(R){R.preventDefault(),ba("WebGLRenderer: Context Lost."),A=!0}function et(){ba("WebGLRenderer: Context Restored."),A=!1;let R=Zt.autoReset,z=ye.enabled,te=ye.autoUpdate,J=ye.needsUpdate,j=ye.type;nt(),Zt.autoReset=R,ye.enabled=z,ye.autoUpdate=te,ye.needsUpdate=J,ye.type=j}function Pe(R){We("WebGLRenderer: A WebGL context could not be created. Reason: ",R.statusMessage)}function Rt(R){let z=R.target;z.removeEventListener("dispose",Rt),cn(z)}function cn(R){rs(R),ke.remove(R)}function rs(R){let z=ke.get(R).programs;z!==void 0&&(z.forEach(function(te){ce.releaseProgram(te)}),R.isShaderMaterial&&ce.releaseShaderCache(R))}this.renderBufferDirect=function(R,z,te,J,j,Te){z===null&&(z=sn);let Le=j.isMesh&&j.matrixWorld.determinantAffine()<0,be=zm(R,z,te,J,j);Se.setMaterial(J,Le);let Ie=te.index,Ue=1;if(J.wireframe===!0){if(Ie=K.getWireframeAttribute(te),Ie===void 0)return;Ue=2}let Je=te.drawRange,dt=te.attributes.position,De=Je.start*Ue,ft=(Je.start+Je.count)*Ue;Te!==null&&(De=Math.max(De,Te.start*Ue),ft=Math.min(ft,(Te.start+Te.count)*Ue)),Ie!==null?(De=Math.max(De,0),ft=Math.min(ft,Ie.count)):dt!=null&&(De=Math.max(De,0),ft=Math.min(ft,dt.count));let tn=ft-De;if(tn<0||tn===1/0)return;ve.setup(j,J,be,te,Ie);let zt,Ut=se;if(Ie!==null&&(zt=C.get(Ie),Ut=Me,Ut.setIndex(zt)),j.isMesh)J.wireframe===!0?(Se.setLineWidth(J.wireframeLinewidth*en()),Ut.setMode(H.LINES)):Ut.setMode(H.TRIANGLES);else if(j.isLine){let Mn=J.linewidth;Mn===void 0&&(Mn=1),Se.setLineWidth(Mn*en()),j.isLineSegments?Ut.setMode(H.LINES):j.isLineLoop?Ut.setMode(H.LINE_LOOP):Ut.setMode(H.LINE_STRIP)}else j.isPoints?Ut.setMode(H.POINTS):j.isSprite&&Ut.setMode(H.TRIANGLES);if(j.isBatchedMesh)if(Bt.get("WEBGL_multi_draw"))Ut.renderMultiDraw(j._multiDrawStarts,j._multiDrawCounts,j._multiDrawCount);else{let Mn=j._multiDrawStarts,Ne=j._multiDrawCounts,Rn=j._multiDrawCount,St=Ie?C.get(Ie).bytesPerElement:1,Us=ke.get(J).currentProgram.getUniforms();for(let Sn=0;Sn<Rn;Sn++)Us.setValue(H,"_gl_DrawID",Sn),Ut.render(Mn[Sn]/St,Ne[Sn])}else if(j.isInstancedMesh)Ut.renderInstances(De,tn,j.count);else if(te.isInstancedBufferGeometry){let Mn=te._maxInstanceCount!==void 0?te._maxInstanceCount:1/0,Ne=Math.min(te.instanceCount,Mn);Ut.renderInstances(De,tn,Ne)}else Ut.render(De,tn)};function pd(R,z,te,J){I!==null&&R.isNodeMaterial&&I.setObject(J,R),Qe===!0&&ae.setState(R,te,!1),R.transparent===!0&&R.side===mn&&R.forceSinglePass===!1?(R.side=Ln,R.needsUpdate=!0,sa(R,z,J),R.side=vs,R.needsUpdate=!0,sa(R,z,J),R.side=mn):sa(R,z,J)}this.compile=function(R,z,te=null){te===null&&(te=R),I!==null&&I.renderStart(R,z,te),b=re.get(te),b.init(z),y.push(b),te.traverseVisible(function(j){j.isLight&&j.layers.test(z.layers)&&(b.pushLight(j),j.castShadow&&b.pushShadow(j))}),R!==te&&R.traverseVisible(function(j){j.isLight&&j.layers.test(z.layers)&&(b.pushLight(j),j.castShadow&&b.pushShadow(j))}),b.setupLights(),I!==null&&I.updateLights(b.state.lightsArray),bt=this.localClippingEnabled,Qe=ae.init(this.clippingPlanes,bt),Qe===!0&&ae.setGlobalState(this.clippingPlanes,z),I!==null&&ye.render(b.state.shadowsArray,te,z);let J=new Set;return R.traverse(function(j){if(!(j.isMesh||j.isPoints||j.isLine||j.isSprite))return;let Te=j.material;if(Te)if(Array.isArray(Te))for(let Le=0;Le<Te.length;Le++){let be=Te[Le];pd(be,te,z,j),J.add(be)}else pd(Te,te,z,j),J.add(Te)}),b=y.pop(),I!==null&&I.renderEnd(),J},this.compileAsync=function(R,z,te=null){let J=this.compile(R,z,te);return new Promise(j=>{function Te(){if(J.forEach(function(Le){let Ie=ke.get(Le).currentProgram;(Ie===void 0||Ie.isReady())&&J.delete(Le)}),J.size===0){j(R);return}setTimeout(Te,10)}Bt.get("KHR_parallel_shader_compile")!==null?Te():setTimeout(Te,10)})};let dh=null;function Om(R){dh&&dh(R)}function md(){Ns.stop()}function gd(){Ns.start()}let Ns=new xp;Ns.setAnimationLoop(Om),typeof self<"u"&&Ns.setContext(self),this.setAnimationLoop=function(R){dh=R,me.setAnimationLoop(R),R===null?Ns.stop():Ns.start()},me.addEventListener("sessionstart",md),me.addEventListener("sessionend",gd),this.render=function(R,z){if(z!==void 0&&z.isCamera!==!0){We("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(A===!0)return;I!==null&&I.renderStart(R,z);let te=me.enabled===!0&&me.isPresenting===!0,J=E!==null&&(ne===null||te)&&E.begin(T,ne);if(R.matrixWorldAutoUpdate===!0&&R.updateMatrixWorld(),z.parent===null&&z.matrixWorldAutoUpdate===!0&&z.updateMatrixWorld(),me.enabled===!0&&me.isPresenting===!0&&(E===null||E.isCompositing()===!1)&&(me.cameraAutoUpdate===!0&&me.updateCamera(z),z=me.getCamera()),R.isScene===!0&&R.onBeforeRender(T,R,z,ne),b=re.get(R,y.length),b.init(z),b.state.textureUnits=Ye.getTextureUnits(),y.push(b),He.multiplyMatrices(z.projectionMatrix,z.matrixWorldInverse),z.isArrayCamera?ze.setFromArrayCamera(z):ge.setFromProjectionMatrix(He,jn,z.reversedDepth),bt=this.localClippingEnabled,Qe=ae.init(this.clippingPlanes,bt),w=we.get(R,x.length),w.init(),x.push(w),this.info.render.frame++,me.enabled===!0&&me.isPresenting===!0){let Le=T.xr.getDepthSensingMesh();Le!==null&&fh(Le,z,-1/0,T.sortObjects)}fh(R,z,0,T.sortObjects),w.finish(),I!==null&&I.updateLights(b.state.lightsArray),T.sortObjects===!0&&w.sort(Q,de),rn=me.enabled===!1||me.isPresenting===!1||me.hasDepthSensing()===!1,rn&&F.addToRenderList(w,R),this.info.autoReset===!0&&this.info.reset(),Qe===!0&&ae.beginShadows();let j=b.state.shadowsArray;if(ye.render(j,R,z),Qe===!0&&ae.endShadows(),(J&&E.hasRenderPass())===!1){let Le=w.opaque,be=w.transmissive;if(b.setupLights(),z.isArrayCamera){let Ie=z.cameras;if(be.length>0)for(let Ue=0,Je=Ie.length;Ue<Je;Ue++){let dt=Ie[Ue];_d(Le,be,R,dt)}rn&&F.render(R);for(let Ue=0,Je=Ie.length;Ue<Je;Ue++){let dt=Ie[Ue];xd(w,R,dt,dt.viewport)}}else be.length>0&&_d(Le,be,R,z),rn&&F.render(R),xd(w,R,z)}ne!==null&&U===0&&(Ye.updateMultisampleRenderTarget(ne),Ye.updateRenderTargetMipmap(ne)),J&&E.end(T),R.isScene===!0&&R.onAfterRender(T,R,z),ve.resetDefaultState(),q=-1,W=null,y.pop(),y.length>0?(b=y[y.length-1],Ye.setTextureUnits(b.state.textureUnits),Qe===!0&&ae.setGlobalState(T.clippingPlanes,b.state.camera)):b=null,x.pop(),x.length>0?w=x[x.length-1]:w=null,I!==null&&I.renderEnd()};function fh(R,z,te,J){if(R.visible===!1)return;if(R.layers.test(z.layers)){if(R.isGroup)te=R.renderOrder;else if(R.isLOD)R.autoUpdate===!0&&R.update(z);else if(R.isLight)b.pushLight(R),R.castShadow&&b.pushShadow(R);else if(R.isSprite){let Le=z.isArrayCamera?ze:ge;if(!R.frustumCulled||R.intersectsFrustum(Le)){J&&It.setFromMatrixPosition(R.matrixWorld).applyMatrix4(He);let be=fe.update(R),Ie=R.material;Ie.visible&&w.push(R,be,Ie,te,It.z,null,z)}}else if(R.isMesh||R.isLine||R.isPoints){let Le=z.isArrayCamera?ze:ge;if(!R.frustumCulled||R.intersectsFrustum(Le)){let be=fe.update(R),Ie=R.material;if(J&&(R.boundingSphere!==void 0?(R.boundingSphere===null&&R.computeBoundingSphere(),It.copy(R.boundingSphere.center)):(be.boundingSphere===null&&be.computeBoundingSphere(),It.copy(be.boundingSphere.center)),It.applyMatrix4(R.matrixWorld).applyMatrix4(He)),Array.isArray(Ie)){let Ue=be.groups;for(let Je=0,dt=Ue.length;Je<dt;Je++){let De=Ue[Je],ft=Ie[De.materialIndex];ft&&ft.visible&&w.push(R,be,ft,te,It.z,De,z)}}else Ie.visible&&w.push(R,be,Ie,te,It.z,null,z)}}}let Te=R.children;for(let Le=0,be=Te.length;Le<be;Le++)fh(Te[Le],z,te,J)}function xd(R,z,te,J){let{opaque:j,transmissive:Te,transparent:Le}=R;b.setupLightsView(te),Qe===!0&&ae.setGlobalState(T.clippingPlanes,te),J&&Se.viewport(L.copy(J)),j.length>0&&Eo(j,z,te),Te.length>0&&Eo(Te,z,te),Le.length>0&&Eo(Le,z,te),Se.buffers.depth.setTest(!0),Se.buffers.depth.setMask(!0),Se.buffers.color.setMask(!0),Se.setPolygonOffset(!1)}function _d(R,z,te,J){if((te.isScene===!0?te.overrideMaterial:null)!==null)return;if(b.state.transmissionRenderTarget[J.id]===void 0){let De=Bt.has("EXT_color_buffer_half_float")||Bt.has("EXT_color_buffer_float");b.state.transmissionRenderTarget[J.id]=new pn(1,1,{generateMipmaps:!0,type:De?Dn:gn,minFilter:yi,samples:Math.max(4,Nt.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:pt.workingColorSpace})}let Te=b.state.transmissionRenderTarget[J.id],Le=J.viewport||L;Te.setSize(Le.z*T.transmissionResolutionScale,Le.w*T.transmissionResolutionScale);let be=T.getRenderTarget(),Ie=T.getActiveCubeFace(),Ue=T.getActiveMipmapLevel();T.setRenderTarget(Te),T.getClearColor(V),ee=T.getClearAlpha(),ee<1&&T.setClearColor(16777215,.5),T.clear(),rn&&F.render(te);let Je=T.toneMapping;T.toneMapping=Pi;let dt=J.viewport;if(J.viewport!==void 0&&(J.viewport=void 0),b.setupLightsView(J),Qe===!0&&ae.setGlobalState(T.clippingPlanes,J),Eo(R,te,J),Ye.updateMultisampleRenderTarget(Te),Ye.updateRenderTargetMipmap(Te),Bt.has("WEBGL_multisampled_render_to_texture")===!1){let De=!1;for(let ft=0,tn=z.length;ft<tn;ft++){let zt=z[ft],{object:Ut,geometry:Mn,material:Ne,group:Rn}=zt;if(Ne.side===mn&&Ut.layers.test(J.layers)){let St=Ne.side;Ne.side=Ln,Ne.needsUpdate=!0,vd(Ut,te,J,Mn,Ne,Rn),Ne.side=St,Ne.needsUpdate=!0,De=!0}}De===!0&&(Ye.updateMultisampleRenderTarget(Te),Ye.updateRenderTargetMipmap(Te))}T.setRenderTarget(be,Ie,Ue),T.setClearColor(V,ee),dt!==void 0&&(J.viewport=dt),T.toneMapping=Je}function Eo(R,z,te){let J=z.isScene===!0?z.overrideMaterial:null;for(let j=0,Te=R.length;j<Te;j++){let Le=R[j],{object:be,geometry:Ie,group:Ue}=Le,Je=Le.material;Je.allowOverride===!0&&J!==null&&(Je=J),be.layers.test(te.layers)&&vd(be,z,te,Ie,Je,Ue)}}function vd(R,z,te,J,j,Te){I!==null&&j.isNodeMaterial&&I.setObject(R,j),R.onBeforeRender(T,z,te,J,j,Te),R.modelViewMatrix.multiplyMatrices(te.matrixWorldInverse,R.matrixWorld),R.normalMatrix.getNormalMatrix(R.modelViewMatrix),j.onBeforeRender(T,z,te,J,R,Te),j.transparent===!0&&j.side===mn&&j.forceSinglePass===!1?(j.side=Ln,j.needsUpdate=!0,T.renderBufferDirect(te,z,J,j,R,Te),j.side=vs,j.needsUpdate=!0,T.renderBufferDirect(te,z,J,j,R,Te),j.side=mn):T.renderBufferDirect(te,z,J,j,R,Te),R.onAfterRender(T,z,te,J,j,Te)}function yd(R){let z=0;for(let te of R)te.texture!==null&&z++;return z}function sa(R,z,te){z.isScene!==!0&&(z=sn);let J=ke.get(R),j=b.state.lights,Te=b.state.shadowsArray,Le=j.state.version,be=ce.getParameters(R,j.state,Te,z,te,b.state.lightProbeGridArray),Ie=ce.getProgramCacheKey(be),Ue=J.programs;J.environment=R.isMeshStandardMaterial||R.isMeshLambertMaterial||R.isMeshPhongMaterial?z.environment:null,J.fog=z.fog;let Je=R.isMeshStandardMaterial||R.isMeshLambertMaterial&&!R.envMap||R.isMeshPhongMaterial&&!R.envMap;J.envMap=D.get(R.envMap||J.environment,Je),J.envMapRotation=J.environment!==null&&R.envMap===null?z.environmentRotation:R.envMapRotation,Ue===void 0&&(R.addEventListener("dispose",Rt),Ue=new Map,J.programs=Ue,J.programVariants=new Map);let dt=Ue.get(Ie);if(dt!==void 0){if(J.currentProgram===dt&&J.lightsStateVersion===Le)return Sd(R,be),dt}else be.uniforms=ce.getUniforms(R),I!==null&&R.isNodeMaterial&&I.build(R,te,be),R.onBeforeCompile(be,T),dt=ce.acquireProgram(be,Ie),Ue.set(Ie,dt),J.uniforms=be.uniforms;let De=J.uniforms;return(!R.isShaderMaterial&&!R.isRawShaderMaterial||R.clipping===!0)&&(De.clippingPlanes=ae.uniform),Sd(R,be),J.needsLights=Vm(R),J.lightsStateVersion=Le,J.needsLights&&(De.ambientLightColor.value=j.state.ambient,De.lightProbe.value=j.state.probe,De.sunLights.value=j.state.sun,De.sunLightShadows.value=j.state.sunShadow,De.directionalLights.value=j.state.directional,De.directionalLightShadows.value=j.state.directionalShadow,De.spotLights.value=j.state.spot,De.spotLightShadows.value=j.state.spotShadow,De.rectAreaLights.value=j.state.rectArea,De.ltc_1.value=j.state.rectAreaLTC1,De.ltc_2.value=j.state.rectAreaLTC2,De.pointLights.value=j.state.point,De.pointLightShadows.value=j.state.pointShadow,De.hemisphereLights.value=j.state.hemi,De.sunShadowMatrix.value=j.state.sunShadowMatrix,De.sunShadowCascade.value=j.state.sunShadowCascade,De.directionalShadowMatrix.value=j.state.directionalShadowMatrix,De.spotLightMatrix.value=j.state.spotLightMatrix,De.spotLightMap.value=j.state.spotLightMap,De.pointShadowMatrix.value=j.state.pointShadowMatrix),J.numLightProbeGrids=yd(b.state.lightProbeGridArray),J.currentProgram=dt,J.uniformsList=null,dt}function Bm(R,z,te,J,j){let Te=ke.get(R),Le=Te.currentProgram.id+","+J+","+j,be=Te.programVariants.get(Le);return be===void 0?(be=sa(R,z,te),Te.programVariants.set(Le,be)):(Te.currentProgram=be,Te.uniformsList=null,Te.outputColorSpace=J,Te.toneMapping=j),be}function Md(R){if(R.uniformsList===null){let z=R.currentProgram.getUniforms();R.uniformsList=Gr.seqWithValue(z.seq,R.uniforms)}return R.uniformsList}function Sd(R,z){let te=ke.get(R);te.outputColorSpace=z.outputColorSpace,te.batching=z.batching,te.batchingColor=z.batchingColor,te.instancing=z.instancing,te.instancingColor=z.instancingColor,te.instancingMorph=z.instancingMorph,te.skinning=z.skinning,te.morphTargets=z.morphTargets,te.morphNormals=z.morphNormals,te.morphColors=z.morphColors,te.morphTargetsCount=z.morphTargetsCount,te.numClippingPlanes=z.numClippingPlanes,te.numIntersection=z.numClipIntersection,te.vertexAlphas=z.vertexAlphas,te.vertexTangents=z.vertexTangents,te.toneMapping=z.toneMapping}function zm(R,z,te,J,j){z.isScene!==!0&&(z=sn),Ye.resetTextureUnits();let Te=z.fog,Le=J.isMeshStandardMaterial||J.isMeshLambertMaterial||J.isMeshPhongMaterial?z.environment:null,be=ne===null?T.outputColorSpace:ne.isXRRenderTarget===!0?ne.texture.colorSpace:pt.workingColorSpace,Ie=J.isMeshStandardMaterial||J.isMeshLambertMaterial&&!J.envMap||J.isMeshPhongMaterial&&!J.envMap,Ue=D.get(J.envMap||Le,Ie),Je=J.vertexColors===!0&&!!te.attributes.color&&te.attributes.color.itemSize===4,dt=!!te.attributes.tangent&&(!!J.normalMap||J.anisotropy>0),De=!!te.morphAttributes.position,ft=!!te.morphAttributes.normal,tn=!!te.morphAttributes.color,zt=Pi;J.toneMapped&&(ne===null||ne.isXRRenderTarget===!0)&&(zt=T.toneMapping);let Ut=te.morphAttributes.position||te.morphAttributes.normal||te.morphAttributes.color,Mn=Ut!==void 0?Ut.length:0,Ne=ke.get(J),Rn=b.state.lights;if(Qe===!0&&(bt===!0||R!==W)){let Wt=R===W&&J.id===q;ae.setState(J,R,Wt)}let St=!1,Us=!1;J.version===Ne.__version?Ne.needsLights&&Ne.lightsStateVersion!==Rn.state.version||j.isBatchedMesh&&Ne.batching===!1||!j.isBatchedMesh&&Ne.batching===!0||j.isBatchedMesh&&Ne.batchingColor===!0&&j._colorsTexture===null||j.isBatchedMesh&&Ne.batchingColor===!1&&j._colorsTexture!==null||j.isInstancedMesh&&Ne.instancing===!1||!j.isInstancedMesh&&Ne.instancing===!0||j.isSkinnedMesh&&Ne.skinning===!1||!j.isSkinnedMesh&&Ne.skinning===!0||j.isInstancedMesh&&Ne.instancingColor===!0&&j.instanceColor===null||j.isInstancedMesh&&Ne.instancingColor===!1&&j.instanceColor!==null||j.isInstancedMesh&&Ne.instancingMorph===!0&&j.morphTexture===null||j.isInstancedMesh&&Ne.instancingMorph===!1&&j.morphTexture!==null||Ne.envMap!==Ue||J.fog===!0&&Ne.fog!==Te||Ne.numClippingPlanes!==void 0&&(Ne.numClippingPlanes!==ae.numPlanes||Ne.numIntersection!==ae.numIntersection)||Ne.vertexAlphas!==Je||Ne.vertexTangents!==dt||Ne.morphTargets!==De||Ne.morphNormals!==ft||Ne.morphColors!==tn||Ne.morphTargetsCount!==Mn||Ne.numLightProbeGrids!==yd(b.state.lightProbeGridArray)?St=!0:(Ne.outputColorSpace!==be||Ne.toneMapping!==zt)&&(Us=!0):(St=!0,Ne.__version=J.version);let Sn=Ne.currentProgram;(St===!0||Us===!0)&&(Sn=Us===!0?Bm(J,z,j,be,zt):sa(J,z,j),I&&J.isNodeMaterial&&I.onUpdateProgram(J,Sn,Ne));let Co=!1,as=!1,Fs=!1,gt=Sn.getUniforms(),_n=Ne.uniforms;if(Se.useProgram(Sn.program)&&(Co=!0,as=!0,Fs=!0),J.id!==q&&(q=J.id,as=!0),Co||W!==R){Se.buffers.depth.getReversed()&&R.reversedDepth!==!0&&(R._reversedDepth=!0,R.updateProjectionMatrix()),gt.setValue(H,"projectionMatrix",R.projectionMatrix),gt.setValue(H,"viewMatrix",R.matrixWorldInverse);let hn=gt.map.cameraPosition;hn!==void 0&&hn.setValue(H,qt.setFromMatrixPosition(R.matrixWorld)),Nt.logarithmicDepthBuffer&&gt.setValue(H,"logDepthBufFC",2/(Math.log(R.far+1)/Math.LN2)),(J.isMeshPhongMaterial||J.isMeshToonMaterial||J.isMeshLambertMaterial||J.isMeshBasicMaterial||J.isMeshStandardMaterial||J.isShaderMaterial)&&gt.setValue(H,"isOrthographic",R.isOrthographicCamera===!0),W!==R&&(W=R,as=!0,Fs=!0)}if(Ne.needsLights&&(Rn.state.sunShadowMap.length>0&&gt.setValue(H,"sunShadowMap",Rn.state.sunShadowMap,Ye),Rn.state.directionalShadowMap.length>0&&gt.setValue(H,"directionalShadowMap",Rn.state.directionalShadowMap,Ye),Rn.state.spotShadowMap.length>0&&gt.setValue(H,"spotShadowMap",Rn.state.spotShadowMap,Ye),Rn.state.pointShadowMap.length>0&&gt.setValue(H,"pointShadowMap",Rn.state.pointShadowMap,Ye)),j.isSkinnedMesh){gt.setOptional(H,j,"bindMatrix"),gt.setOptional(H,j,"bindMatrixInverse");let Wt=j.skeleton;Wt&&(Wt.boneTexture===null&&Wt.computeBoneTexture(),gt.setValue(H,"boneTexture",Wt.boneTexture,Ye))}j.isBatchedMesh&&(gt.setOptional(H,j,"batchingTexture"),gt.setValue(H,"batchingTexture",j._matricesTexture,Ye),gt.setOptional(H,j,"batchingIdTexture"),gt.setValue(H,"batchingIdTexture",j._indirectTexture,Ye),gt.setOptional(H,j,"batchingColorTexture"),j._colorsTexture!==null&&gt.setValue(H,"batchingColorTexture",j._colorsTexture,Ye));let fi=te.morphAttributes;if((fi.position!==void 0||fi.normal!==void 0||fi.color!==void 0)&&oe.update(j,te,Sn),(as||Ne.receiveShadow!==j.receiveShadow)&&(Ne.receiveShadow=j.receiveShadow,gt.setValue(H,"receiveShadow",j.receiveShadow)),(J.isMeshStandardMaterial||J.isMeshLambertMaterial||J.isMeshPhongMaterial)&&J.envMap===null&&z.environment!==null&&(_n.envMapIntensity.value=z.environmentIntensity),_n.dfgLUT!==void 0&&(_n.dfgLUT.value=Iv()),as){if(gt.setValue(H,"toneMappingExposure",T.toneMappingExposure),Ne.needsLights&&km(_n,Fs),Te&&J.fog===!0&&_e.refreshFogUniforms(_n,Te),_e.refreshMaterialUniforms(_n,J,X,Z,b.state.transmissionRenderTarget[R.id]),Ne.needsLights&&Ne.numLightProbeGrids>0){let Wt=M,hn=0;for(let ki of b.state.lightProbeGridArray)ki.texture!==null&&(Wt.textures[hn]=ki.texture,Wt.min[hn]=ki.boundingBox.min,Wt.max[hn]=ki.boundingBox.max,Wt.resolution[hn]=ki.resolution,hn++);for(let ki in Wt)Wt[ki].length=hn;_n.probesSH.value=Wt.textures,_n.probesMin.value=Wt.min,_n.probesMax.value=Wt.max,_n.probesResolution.value=Wt.resolution}Gr.upload(H,Md(Ne),_n,Ye)}if(J.isShaderMaterial&&J.uniformsNeedUpdate===!0&&(Gr.upload(H,Md(Ne),_n,Ye),J.uniformsNeedUpdate=!1),J.isSpriteMaterial&&gt.setValue(H,"center",j.center),gt.setValue(H,"modelViewMatrix",j.modelViewMatrix),gt.setValue(H,"normalMatrix",j.normalMatrix),gt.setValue(H,"modelMatrix",j.matrixWorld),J.uniformsGroups!==void 0){let Wt=J.uniformsGroups;for(let hn=0,ki=Wt.length;hn<ki;hn++){let wd=Wt[hn];Fe.update(wd,Sn),Fe.bind(wd,Sn)}}return Sn}function km(R,z){R.ambientLightColor.needsUpdate=z,R.lightProbe.needsUpdate=z,R.sunLights.needsUpdate=z,R.sunLightShadows.needsUpdate=z,R.directionalLights.needsUpdate=z,R.directionalLightShadows.needsUpdate=z,R.pointLights.needsUpdate=z,R.pointLightShadows.needsUpdate=z,R.spotLights.needsUpdate=z,R.spotLightShadows.needsUpdate=z,R.rectAreaLights.needsUpdate=z,R.hemisphereLights.needsUpdate=z}function Vm(R){return R.isMeshLambertMaterial||R.isMeshToonMaterial||R.isMeshPhongMaterial||R.isMeshStandardMaterial||R.isShadowMaterial||R.isShaderMaterial&&R.lights===!0}this.getActiveCubeFace=function(){return G},this.getActiveMipmapLevel=function(){return U},this.getRenderTarget=function(){return ne},this.setRenderTargetTextures=function(R,z,te){let J=ke.get(R);J.__autoAllocateDepthBuffer=R.resolveDepthBuffer===!1,J.__autoAllocateDepthBuffer===!1&&(J.__useRenderToTexture=!1),ke.get(R.texture).__webglTexture=z,ke.get(R.depthTexture).__webglTexture=J.__autoAllocateDepthBuffer?void 0:te,J.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(R,z){let te=ke.get(R);te.__webglFramebuffer=z,te.__useDefaultFramebuffer=z===void 0},this.setRenderTarget=function(R,z=0,te=0){ne=R,G=z,U=te;let J=null,j=!1,Te=!1;if(R){let be=ke.get(R);if(be.__useDefaultFramebuffer!==void 0){Se.bindFramebuffer(H.FRAMEBUFFER,be.__webglFramebuffer),L.copy(R.viewport),k.copy(R.scissor),ie=R.scissorTest,Se.viewport(L),Se.scissor(k),Se.setScissorTest(ie),q=-1;return}else if(be.__webglFramebuffer===void 0)Ye.setupRenderTarget(R);else if(be.__hasExternalTextures)Ye.rebindTextures(R,ke.get(R.texture).__webglTexture,ke.get(R.depthTexture).__webglTexture);else if(R.depthBuffer){let Je=R.depthTexture;if(be.__boundDepthTexture!==Je){if(Je!==null&&ke.has(Je)&&(R.width!==Je.image.width||R.height!==Je.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Ye.setupDepthRenderbuffer(R)}}let Ie=R.texture;(Ie.isData3DTexture||Ie.isDataArrayTexture||Ie.isCompressedArrayTexture)&&(Te=!0);let Ue=ke.get(R).__webglFramebuffer;R.isWebGLCubeRenderTarget?(Array.isArray(Ue[z])?J=Ue[z][te]:J=Ue[z],j=!0):R.samples>0&&Ye.useMultisampledRTT(R)===!1?J=ke.get(R).__webglMultisampledFramebuffer:Array.isArray(Ue)?J=Ue[te]:J=Ue,L.copy(R.viewport),k.copy(R.scissor),ie=R.scissorTest}else L.copy(he).multiplyScalar(X).floor(),k.copy(ue).multiplyScalar(X).floor(),ie=le;if(te!==0&&(J=N),Se.bindFramebuffer(H.FRAMEBUFFER,J)&&Se.drawBuffers(R,J),Se.viewport(L),Se.scissor(k),Se.setScissorTest(ie),j){let be=ke.get(R.texture);H.framebufferTexture2D(H.FRAMEBUFFER,H.COLOR_ATTACHMENT0,H.TEXTURE_CUBE_MAP_POSITIVE_X+z,be.__webglTexture,te)}else if(Te){let be=z;for(let Ie=0;Ie<R.textures.length;Ie++){let Ue=ke.get(R.textures[Ie]);H.framebufferTextureLayer(H.FRAMEBUFFER,H.COLOR_ATTACHMENT0+Ie,Ue.__webglTexture,te,be)}}else if(R!==null&&te!==0){let be=ke.get(R.texture);H.framebufferTexture2D(H.FRAMEBUFFER,H.COLOR_ATTACHMENT0,H.TEXTURE_2D,be.__webglTexture,te)}q=-1};function bd(R){let z=ke.get(R);return(z.__readFormat!==R.format||z.__readType!==R.type)&&(z.__readFormat=R.format,z.__readType=R.type,z.__formatReadable=Nt.textureFormatReadable(R.format),z.__typeReadable=Nt.textureTypeReadable(R.type)),z}this.readRenderTargetPixels=function(R,z,te,J,j,Te,Le,be=0){if(!(R&&R.isWebGLRenderTarget)){We("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ie=ke.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&Le!==void 0&&(Ie=Ie[Le],Array.isArray(Ie)&&(Ie=Ie[0])),Ie){Se.bindFramebuffer(H.FRAMEBUFFER,Ie);try{let Ue=R.textures[be],Je=Ue.format,dt=Ue.type;R.textures.length>1&&H.readBuffer(H.COLOR_ATTACHMENT0+be);let De=bd(Ue);if(De.__formatReadable===!1){We("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(De.__typeReadable===!1){We("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}z>=0&&z<=R.width-J&&te>=0&&te<=R.height-j&&H.readPixels(z,te,J,j,xe.convert(Je),xe.convert(dt),Te)}finally{let Ue=ne!==null?ke.get(ne).__webglFramebuffer:null;Se.bindFramebuffer(H.FRAMEBUFFER,Ue)}}},this.readRenderTargetPixelsAsync=async function(R,z,te,J,j,Te,Le,be=0){if(!(R&&R.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ie=ke.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&Le!==void 0&&(Ie=Ie[Le],Array.isArray(Ie)&&(Ie=Ie[0])),Ie)if(z>=0&&z<=R.width-J&&te>=0&&te<=R.height-j){Se.bindFramebuffer(H.FRAMEBUFFER,Ie);let Ue=R.textures[be],Je=Ue.format,dt=Ue.type;R.textures.length>1&&H.readBuffer(H.COLOR_ATTACHMENT0+be);let De=bd(Ue);if(De.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(De.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let ft=H.createBuffer();H.bindBuffer(H.PIXEL_PACK_BUFFER,ft),H.bufferData(H.PIXEL_PACK_BUFFER,Te.byteLength,H.STREAM_READ),H.readPixels(z,te,J,j,xe.convert(Je),xe.convert(dt),0),H.bindBuffer(H.PIXEL_PACK_BUFFER,null);let tn=ne!==null?ke.get(ne).__webglFramebuffer:null;Se.bindFramebuffer(H.FRAMEBUFFER,tn);let zt=H.fenceSync(H.SYNC_GPU_COMMANDS_COMPLETE,0);return H.flush(),await Xf(H,zt,4),H.bindBuffer(H.PIXEL_PACK_BUFFER,ft),H.getBufferSubData(H.PIXEL_PACK_BUFFER,0,Te),H.bindBuffer(H.PIXEL_PACK_BUFFER,null),H.deleteBuffer(ft),H.deleteSync(zt),Te}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(R,z=null,te=0){let J=Math.pow(2,-te),j=Math.floor(R.image.width*J),Te=Math.floor(R.image.height*J),Le=z!==null?z.x:0,be=z!==null?z.y:0;Ye.setTexture2D(R,0),H.copyTexSubImage2D(H.TEXTURE_2D,te,0,0,Le,be,j,Te),Se.unbindTexture()},this.copyTextureToTexture=function(R,z,te=null,J=null,j=0,Te=0){let Le,be,Ie,Ue,Je,dt,De,ft,tn,zt=R.isCompressedTexture?R.mipmaps[Te]:R.image;if(te!==null)Le=te.max.x-te.min.x,be=te.max.y-te.min.y,Ie=te.isBox3?te.max.z-te.min.z:1,Ue=te.min.x,Je=te.min.y,dt=te.isBox3?te.min.z:0;else{let gt=Math.pow(2,-j);Le=Math.floor(zt.width*gt),be=Math.floor(zt.height*gt),R.isDataArrayTexture?Ie=zt.depth:R.isData3DTexture?Ie=Math.floor(zt.depth*gt):Ie=1,Ue=0,Je=0,dt=0}J!==null?(De=J.x,ft=J.y,tn=J.z):(De=0,ft=0,tn=0);let Ut=xe.convert(z.format),Mn=xe.convert(z.type),Ne;z.isData3DTexture?(Ye.setTexture3D(z,0),Ne=H.TEXTURE_3D):z.isDataArrayTexture||z.isCompressedArrayTexture?(Ye.setTexture2DArray(z,0),Ne=H.TEXTURE_2D_ARRAY):(Ye.setTexture2D(z,0),Ne=H.TEXTURE_2D),Se.activeTexture(H.TEXTURE0),Se.pixelStorei(H.UNPACK_FLIP_Y_WEBGL,z.flipY),Se.pixelStorei(H.UNPACK_PREMULTIPLY_ALPHA_WEBGL,z.premultiplyAlpha),Se.pixelStorei(H.UNPACK_ALIGNMENT,z.unpackAlignment);let Rn=Se.getParameter(H.UNPACK_ROW_LENGTH),St=Se.getParameter(H.UNPACK_IMAGE_HEIGHT),Us=Se.getParameter(H.UNPACK_SKIP_PIXELS),Sn=Se.getParameter(H.UNPACK_SKIP_ROWS),Co=Se.getParameter(H.UNPACK_SKIP_IMAGES);Se.pixelStorei(H.UNPACK_ROW_LENGTH,zt.width),Se.pixelStorei(H.UNPACK_IMAGE_HEIGHT,zt.height),Se.pixelStorei(H.UNPACK_SKIP_PIXELS,Ue),Se.pixelStorei(H.UNPACK_SKIP_ROWS,Je),Se.pixelStorei(H.UNPACK_SKIP_IMAGES,dt);let as=R.isDataArrayTexture||R.isData3DTexture,Fs=z.isDataArrayTexture||z.isData3DTexture;if(R.isDepthTexture){let gt=ke.get(R),_n=ke.get(z),fi=ke.get(gt.__renderTarget),Wt=ke.get(_n.__renderTarget);Se.bindFramebuffer(H.READ_FRAMEBUFFER,fi.__webglFramebuffer),Se.bindFramebuffer(H.DRAW_FRAMEBUFFER,Wt.__webglFramebuffer);for(let hn=0;hn<Ie;hn++)as&&(H.framebufferTextureLayer(H.READ_FRAMEBUFFER,H.COLOR_ATTACHMENT0,ke.get(R).__webglTexture,j,dt+hn),H.framebufferTextureLayer(H.DRAW_FRAMEBUFFER,H.COLOR_ATTACHMENT0,ke.get(z).__webglTexture,Te,tn+hn)),H.blitFramebuffer(Ue,Je,Ue+Le,Je+be,De,ft,De+Le,ft+be,H.DEPTH_BUFFER_BIT,H.NEAREST);Se.bindFramebuffer(H.READ_FRAMEBUFFER,null),Se.bindFramebuffer(H.DRAW_FRAMEBUFFER,null)}else if(j!==0||R.isRenderTargetTexture||ke.has(R)){let gt=ke.get(R),_n=ke.get(z);Se.bindFramebuffer(H.READ_FRAMEBUFFER,P),Se.bindFramebuffer(H.DRAW_FRAMEBUFFER,O);for(let fi=0;fi<Ie;fi++)as?H.framebufferTextureLayer(H.READ_FRAMEBUFFER,H.COLOR_ATTACHMENT0,gt.__webglTexture,j,dt+fi):H.framebufferTexture2D(H.READ_FRAMEBUFFER,H.COLOR_ATTACHMENT0,H.TEXTURE_2D,gt.__webglTexture,j),Fs?H.framebufferTextureLayer(H.DRAW_FRAMEBUFFER,H.COLOR_ATTACHMENT0,_n.__webglTexture,Te,tn+fi):H.framebufferTexture2D(H.DRAW_FRAMEBUFFER,H.COLOR_ATTACHMENT0,H.TEXTURE_2D,_n.__webglTexture,Te),j!==0?H.blitFramebuffer(Ue,Je,Ue+Le,Je+be,De,ft,De+Le,ft+be,H.COLOR_BUFFER_BIT,H.NEAREST):Fs?H.copyTexSubImage3D(Ne,Te,De,ft,tn+fi,Ue,Je,Le,be):H.copyTexSubImage2D(Ne,Te,De,ft,Ue,Je,Le,be);Se.bindFramebuffer(H.READ_FRAMEBUFFER,null),Se.bindFramebuffer(H.DRAW_FRAMEBUFFER,null)}else Fs?R.isDataTexture||R.isData3DTexture?H.texSubImage3D(Ne,Te,De,ft,tn,Le,be,Ie,Ut,Mn,zt.data):z.isCompressedArrayTexture?H.compressedTexSubImage3D(Ne,Te,De,ft,tn,Le,be,Ie,Ut,zt.data):H.texSubImage3D(Ne,Te,De,ft,tn,Le,be,Ie,Ut,Mn,zt):R.isDataTexture?H.texSubImage2D(H.TEXTURE_2D,Te,De,ft,Le,be,Ut,Mn,zt.data):R.isCompressedTexture?H.compressedTexSubImage2D(H.TEXTURE_2D,Te,De,ft,zt.width,zt.height,Ut,zt.data):H.texSubImage2D(H.TEXTURE_2D,Te,De,ft,Le,be,Ut,Mn,zt);Se.pixelStorei(H.UNPACK_ROW_LENGTH,Rn),Se.pixelStorei(H.UNPACK_IMAGE_HEIGHT,St),Se.pixelStorei(H.UNPACK_SKIP_PIXELS,Us),Se.pixelStorei(H.UNPACK_SKIP_ROWS,Sn),Se.pixelStorei(H.UNPACK_SKIP_IMAGES,Co),Te===0&&z.generateMipmaps===!0&&z.mipmapsAutoUpdate===!0&&H.generateMipmap(Ne),Se.unbindTexture()},this.initRenderTarget=function(R){ke.get(R).__webglFramebuffer===void 0&&Ye.setupRenderTarget(R)},this.initTexture=function(R){R.isCubeTexture?Ye.setTextureCube(R,0):R.isData3DTexture?Ye.setTexture3D(R,0):R.isDataArrayTexture||R.isCompressedArrayTexture?Ye.setTexture2DArray(R,0):Ye.setTexture2D(R,0),Se.unbindTexture()},this.resetState=function(){G=0,U=0,ne=null,Se.reset(),ve.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return jn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=pt._getDrawingBufferColorSpace(e),t.unpackColorSpace=pt._getUnpackColorSpace()}};var _t=B,bs=$e,Ft=Math.PI*2,jt=Math.PI/2,{sin:$,cos:Ae,abs:qe,sqrt:JS,pow:KS,min:Lt,max:at,PI:tt,atan2:En}=Math,{lerp:Pt,clamp:Ve,smoothstep:pe}=Su,vt=[-1,1];var Pp=(i,e)=>(i%e+e)%e,Vc=(i,e,t,n)=>i+(e-i)*(1-Math.exp(-n*t));function Dt(i){let e=i|0;return()=>{e=e+1831565813|0;let t=Math.imul(e^e>>>15,1|e);return t=t+Math.imul(t^t>>>7,61|t)^t,((t^t>>>14)>>>0)/4294967296}}function je(i,e=0,t=0,n=0){let s=new qi;return i?.add(s),s.position.set(e,t,n),s}function Zs(i,e,t,n=!0){let s=document.createElement("canvas");s.width=i,s.height=e,t(s.getContext("2d",{willReadFrequently:!1}),i,e);let r=new Da(s);return n&&(r.colorSpace=vn),r.wrapT=r.wrapS=$i,r}function kc(i,e,t=0){let n=Math.imul(i,394451219)^Math.imul(e,551379929)^t;return n=Math.imul(n^n>>>16,569420461),n=Math.imul(n^n>>>15,1935289751),((n^n>>>15)>>>0)/4294967296}function Gt(i,e,t=0,n=0){let s=Math.floor(i),r=Math.floor(e),a=i-s,o=e-r,c=a*a*(3-2*a),l=o*o*(3-2*o),h=t?s&t-1:s,d=t?r&t-1:r,u=t?s+1&t-1:s+1,f=t?r+1&t-1:r+1;return Pt(Pt(kc(h,d,n),kc(u,d,n),c),Pt(kc(h,f,n),kc(u,f,n),c),l)}var Di;function Nn(){if(Di)return Di;let i=512,e=new Uint8Array(i*i*4),t=Dt(496);for(let n=0;n<i;n++)for(let s=0;s<i;s++){let r=(s+n*i)*4,a=s/i,o=n/i,c=0;for(let l=0;l<7;l++){let h=4<<l;c+=Gt(a*h,o*h,h)*Math.pow(.68,l)}e[r]=Ve(127+(c-1.46)*198,0,255),e[r+1]=Ve(25+Gt(a*62+$(o*Ft*5)*.28,o*4,64)*92+t()*112,0,255),e[r+2]=t()*255,e[r+3]=255}return Di=new Ki(e,i,i),Di.wrapS=Di.wrapT=$i,Di.generateMipmaps=!0,Di.minFilter=yi,Di.magFilter=an,Di.needsUpdate=!0,Di}var Zn={value:0},xn={value:0},oi={value:0},zn={value:0};function Ce(i,e=.05,t=.7,n=0,s=0){return{pigment:i,metal:e,rough:t,lamp:n,style:s}}function Un(i,e){let t=new bs(i.pigment??i).multiplyScalar(e);return i.pigment===void 0?t:{...i,pigment:t}}var Hu;function Yu(){if(Hu)return Hu;let i=Hu=new si({color:16777215,metalness:1,roughness:1,vertexColors:!0});return i.onBeforeCompile=e=>{Object.assign(e.uniforms,{patina:{value:Nn()},afterDark:xn,wetness:zn,winter:oi}),e.vertexShader=`attribute vec4 alloy;
   varying vec4 vAlloy;
   varying vec3 vLocal;
   varying vec3 vN;
   ${e.vertexShader}`.replace("#include <color_vertex>",`#include <color_vertex>
   vAlloy=alloy;vLocal=position;vN=normal;`),e.fragmentShader=`uniform sampler2D patina;
   uniform float afterDark, wetness, winter;
   varying vec4 vAlloy;
   varying vec3 vLocal;
   varying vec3 vN;
   ${e.fragmentShader}`.replace("#include <color_fragment>",`
   #include <color_fragment>
   vec2 pUv=vec2(vLocal.x*.79+vLocal.z*.52+vLocal.y*.076, vLocal.y*.88+vLocal.z*.61-vLocal.x*.048);
   vec3 chips=texture2D(patina,pUv*.62).rgb;
   vec3 flecks=texture2D(patina,pUv*1.94).rgb;
   float streaks=texture2D(patina,pUv.yx*vec2(1.86,.28)).g;
   float tint=1.+.22*(chips.r-.5)+.24*(flecks.r-.5)+.12*(chips.b-.5);
   if(vAlloy.w>0.5&&vAlloy.w<1.5){
     tint*=.77+streaks*.53;
   }
   float spots=smoothstep(.71,.97,chips.r*.54+flecks.r*.26+chips.g*.36);
   vec3 cold=vec3(.024,.092,.081);
   diffuseColor.rgb*=tint;
   if(vAlloy.x>.46)diffuseColor.rgb=mix(diffuseColor.rgb,cold,spots*.51);
   if(vAlloy.w>1.5&&vAlloy.w<2.5)diffuseColor.rgb*=.76+chips.r*.4+.33*(flecks.g-.5);
   float frost=winter*smoothstep(.5,.89,vN.y+(chips.r-.5)*.35)*(1.-step(.05,vAlloy.z));
   diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.84,.91,.98)*tint,frost*.94);
   `).replace("#include <metalnessmap_fragment>",`
   float metalnessFactor=vAlloy.x*(1.-frost*.91);`).replace("#include <roughnessmap_fragment>",`
   float roughnessFactor=clamp(vAlloy.y+(flecks.r-.47)*.17+(chips.b-.5)*.05+spots*.13-wetness*.13,.15,.98);`).replace("#include <emissivemap_fragment>",`
   #include <emissivemap_fragment>
   float lum=vAlloy.z<0.?abs(vAlloy.z):vAlloy.z*(.035+afterDark*1.7);
   totalEmissiveRadiance+=lum*vec3(1.,.434,.125)*(.97+.14*chips.r);`)},i}var Cp=new Map;function Wr(i,e){let t=Cp.get(i);return t||(t=e(),Cp.set(i,t)),t}var Lv=new lt,jS=new _t(1,0,0),Dv=new _t(0,1,0),Wu=new Map;function Xu(i){return i.isColor?i:(Wu.has(i)||Wu.set(i,new bs(i)),Wu.get(i))}var Ni=new _t,lo=new _t,qu=new Qn,ho=new lt,Rp=new Xe,Ip=new ei,Lp=new _t,co=(i,e,t)=>qu.setFromEuler(Ip.set(i,e,t,"YXZ")),Yt=class{constructor(){this.verts=[],this.normals=[],this.tints=[],this.alloys=[],this.tri=[],this.basis=Lv}at(e,t,n,s,r=0,a=0,o=0){let c=this.basis;this.basis=new lt().makeRotationFromEuler(Ip.set(r,a,o,"YXZ")).setPosition(e,t,n).premultiply(c),s(this),this.basis=c}append(e,t,n,s,r,a=1,o=1,c=1,l,h=0){let d=this.verts.length/3,u=e.attributes.position,f=e.attributes.normal,g=Xu(t.pigment??t);ho.compose(Ni.set(n,s,r),l||qu.identity(),Lp.set(a,o,c)).premultiply(this.basis),Rp.getNormalMatrix(ho);let _=t.metal??.02,m=t.rough??.78,p=t.lamp??0,v=t.style??0;for(let S=0;S<u.count;S++){Ni.fromBufferAttribute(u,S).applyMatrix4(ho),lo.fromBufferAttribute(f,S).applyNormalMatrix(Rp);let M=Ve(1+u.getY(S)*h,.61,1.45)*(.904+.096*lo.y);this.verts.push(Ni.x,Ni.y,Ni.z),this.normals.push(lo.x,lo.y,lo.z),this.tints.push(g.r*M,g.g*M,g.b*(.8*M+.2)),this.alloys.push(_,m,p*(1+u.getY(S)*h),v)}if(e.index){let S=e.index.array;for(let M=0;M<S.length;M++)this.tri.push(S[M]+d)}else for(let S=0;S<u.count;S++)this.tri.push(d+S)}box(e,t,n,s,r,a,o,c=0,l=0,h=0){this.append(Wr("box",()=>new vi),e,t,n,s,r,a,o,co(c,l,h),.115)}cone(e,t,n,s,r,a,o,c="y",l=20){let h=Math.round(r/a*1e3)*.001;this.append(Wr("cone"+l+"_"+h,()=>new Ir(h,1,1,l)),e,t,n,s,a,o,a,co(c==="z"?jt:0,0,c==="x"?-jt:0),.13)}cyl(e,t,n,s,r,a,o="y",c=20){this.cone(e,t,n,s,r,r,a,o,c)}ball(e,t,n,s,r,a=r,o=r,c=12){this.append(Wr("ball"+c,()=>new ka(1,c,Math.max(4,Math.ceil(c*.63)))),e,t,n,s,r,a,o,void 0,.09)}ring(e,t,n,s,r,a,o="z",c=32,l=7){let h=Math.round(1e3*a/r)*.001,d=Wr("tor"+h+"_"+c+"_"+l,()=>new Va(1,h,l,c));this.append(d,e,t,n,s,r,r,r,co(o==="y"?jt:0,o==="x"?jt:0,0))}line(e,t,n,s=.03,r=7,a=0){let o=new _t(n[0]-t[0],n[1]-t[1],n[2]-t[2]),c=o.length();if(c<1e-6)return;let l=a?Wr("box",()=>new vi):Wr("line"+r,()=>new Ir(1,1,1,r));this.append(l,e,(t[0]+n[0])*.5,(t[1]+n[1])*.5,(t[2]+n[2])*.5,s,c,a||s,qu.setFromUnitVectors(Dv,o.normalize()))}path(e,t,n=.025,s=24,r=7){let a=new Lr(t.map(o=>new _t(...o)));this.append(new Ga(a,s,n,r,!1),e,0,0,0)}panel(e,t,n=!1){let s=this.verts.length/3,r=new xi(...t.slice(0,3).map(o=>new _t(...o))).getNormal(new _t).transformDirection(this.basis),a=Xu(e.pigment??e);for(let o of t)Ni.set(...o).applyMatrix4(this.basis),this.verts.push(Ni.x,Ni.y,Ni.z),this.normals.push(r.x,r.y,r.z),this.tints.push(a.r,a.g,a.b),this.alloys.push(e.metal??.01,e.rough??.75,e.lamp??0,e.style??0);for(let o=1;o<t.length-1;o++)this.tri.push(s,s+o,s+o+1);n&&this.panel(e,t.slice().reverse())}lathe(e,t,n,s,r,a="y",o=32){let c=new za(r.map(l=>new Re(...l)),o);this.append(c,e,t,n,s,1,1,1,co(a==="z"?jt:0,0,a==="x"?-jt:0))}geo(){let e=new Tt;for(let[t,n,s]of[["position",this.verts,3],["normal",this.normals,3],["color",this.tints,3],["alloy",this.alloys,4]])e.setAttribute(t,new Ke(n,s));return e.setIndex(this.tri),e.computeBoundingSphere(),e}done(e,t="",n=!0,s=Yu()){let r=new At(this.geo(),s);return r.name=t,r.castShadow=n,r.receiveShadow=!0,e?.add(r),r}};function Js(i,e,t,n,s=!0){if(!t.length)return;let r=new Pa(i,e,t.length);return t.forEach(([a,o,c,l,h=l,d=l,u=0,f=0,g=0,_],m)=>{ho.compose(Ni.set(a,o,c),co(f,u,g),Lp.set(l,h,d)),r.setMatrixAt(m,ho),_!==void 0&&r.setColorAt(m,Xu(_))}),r.castShadow=s,r.receiveShadow=!0,n.add(r),r}var Nv=new Wa;function Xr(i,e=!0){let t=Nv.load(i);return e&&(t.colorSpace=vn),t}function Uv(){let i=Zs(512,256,(e,t,n)=>{let s=e.createLinearGradient(0,0,0,n);for(let[r,a]of[[0,"#88b6dd"],[.32,"#c0d4ef"],[.469,"#fffef2"],[.498,"#efdfcc"],[.51,"#424536"],[.6,"#795c30"],[.78,"#626054"],[1,"#443a32"]])s.addColorStop(r,a);e.fillStyle=s,e.fillRect(0,0,t,n),e.fillStyle="#ffffff",e.fillRect(152,81,42,35),e.fillRect(345,94,16,31),e.fillStyle="#44526f",e.fillRect(129,99,8,31),e.fillRect(211,70,19,62),e.fillStyle="#ffce87",e.fillRect(333,152,53,12),e.fillStyle="#131522",e.fillRect(260,128,37,50)});return i.mapping=zr,i}var Np="varying vec2 v;void main(){v=uv;gl_Position=vec4(position.xy,1.,1.);}";function $u(i){let e=new At(new In(2,2),i);return e.frustumCulled=!1,e.renderOrder=-1e3,e}function Up(i){let e=Xr("assets/horizon.webp");e.wrapS=e.wrapT=wr;let t={map:{value:e},fogMap:{value:Nn()},age:Zn,night:xn,wet:zn,scroll:{value:new xt},dusk:{value:0},aurora:{value:0},dawn:{value:0},squall:{value:0}},n=$u(new Kt({uniforms:t,vertexShader:Np,depthWrite:!1,depthTest:!1,fragmentShader:`
   varying vec2 v;
   uniform sampler2D map,fogMap;
   uniform vec4 scroll;
   uniform float age,night,dusk,dawn,wet,aurora,squall;
   float hash(vec2 p){return fract(sin(dot(p,vec2(42.74,167.834)))*42657.71);}
   void main(){
      vec2 uv=scroll.xy+(v-.5)*scroll.zw;
      float h=uv.y;
      vec3 base=texture2D(map,uv).rgb;
      float l=dot(base,vec3(.21,.69,.1));
      float valley=1.-smoothstep(.2,.95,l);
      vec3 day=mix(base,vec3(.47,.595,.8),.05+.035*valley);
      day=day*vec3(1.05,.999,.99);
      float mist=texture2D(fogMap,uv*vec2(1.32,5.1)+vec2(age*-.0025,0.)).r;
      float layer=(1.-smoothstep(.015,.137,abs(h-.348+.023*sin(uv.x*17.))))*smoothstep(.31,1.,mist);
      day=mix(day,vec3(.825,.852,.89),layer*.77);
      vec3 haze=mix(vec3(.27,.202,.28),vec3(1.38,.76,.46),l);
      vec3 evening=mix(haze,base*vec3(.59,.411,.50)+vec3(.125,.061,.164),smoothstep(.44,.997,h));
      vec2 sunScreen=(uv-vec2(.223,.744))*vec2(2.50,1.);
      float r=length(sunScreen);
      evening+=vec3(1.34,.55,.176)*exp(-5.07*r)+vec3(1.81,1.07,.71)*(1.-smoothstep(.021,.0225,r));
      vec3 sky=mix(day,evening,dusk);
      vec3 moon=mix(vec3(.003,.011,.037),vec3(.116,.179,.337),pow(l,1.57));
      moon+=vec3(.009,.013,.052)*smoothstep(.23,.54,h);
      vec2 s=uv*vec2(292.,116.);
      float a=hash(floor(s)),ds=length(fract(s)-.5);
      float cutoff=smoothstep(.48,.88,h);
      float twinkle=.67+.33*sin(a*178.2+age*1.77);
      moon+=step(.897,a)*twinkle*cutoff*(1.-smoothstep(.0,.12,ds))*vec3(.82,.94,1.15);
      float curvy=.725+.109*sin(uv.x*19.+age*.23)+.048*sin(uv.x*35.+age*.16);
      float f=texture2D(fogMap,vec2(uv.x*1.77+age*.013+.13*h,.455+h*.069)).r;
      float g=exp(-abs(h-curvy)*8.)*cutoff*f*aurora;
      moon+=g*mix(vec3(.026,.62,.39),vec3(.28,.084,.44),smoothstep(.0,.18,h-curvy));
      sky=mix(sky,moon,night);
      sky=mix(sky,vec3(.73,.516,.437),dawn*(.54-.48*h)*mist);
      float storm=max(squall,wet);
      sky=mix(sky,sky*vec3(.3,.422,.62)+vec3(.105,.129,.169)*mist,storm*.93);
      gl_FragColor=vec4(sky,1.);
   }`}));i.add(n);let s=i.fog=new Aa(13162214,46,265),r=new Ur(16772817,3.15);r.castShadow=!0;let a=r.shadow.camera;Object.assign(a,{near:2,far:173,left:-42,right:42,top:41,bottom:-41}),a.updateProjectionMatrix(),r.shadow.mapSize.set(2048,2048),r.shadow.bias=-13e-5,r.shadow.normalBias=.026,r.shadow.radius=2;let o=new Xa(14543103,11900530,1.033),c=new Ur(16772567,.72);i.add(o,r,r.target,c),i.environment=Uv();let l=new bs,h=(d,u,f,g)=>d.setHex(u).lerp(l.setHex(f),t.dusk.value).lerp(l.setHex(g),xn.value);return{sun:r,screen:n,update(d,u,f,g=39){let{time:_,distance:m,night:p,dusk:v,rain:S,snow:M,dawn:w=0,aurora:b=0,storm:x=0}=d,y=Ve(.888*u.fov/26,.74,.968),E=Ve(y*.417*u.aspect,.165,1),T=.485+.227*$(m*.00433-.422)-.049*d.cameraTurn,A=.501+Ve((f.y-4)*-8e-4,-.024,.007)+.006*Ae(_*.02);t.scroll.value.set(T,A,E,y),Zn.value=_,xn.value=p,zn.value=S,oi.value=M,t.dusk.value=v,t.dawn.value=w,t.aurora.value=b,t.squall.value=x,r.target.position.copy(f),r.target.position.y-=3.55,r.position.set(f.x-55,f.y+54-v*24,f.z+24-28*v),c.position.set(.42,.42,-1),h(r.color,16770747,16751441,9549567),r.intensity=(3.11-.68*v-2.19*p)*(1-S*.745-x*.18),c.intensity=.646+.4*v-.363*p,h(c.color,16772818,16756591,7837951),h(o.color,14806271,16770279,9612519),h(o.groundColor,11048567,10057337,5067393),o.intensity=1.23+.101*S-.782*p,i.environmentIntensity=.73-.211*v-.527*p,h(s.color,10335946,15250072,3689847),s.color.lerp(l.set(10729930),S*(.42-.3*p)),s.near=g-2.32-10*S,s.far=g+239-S*58-w*34-M*24}}}var Dp=Np.replace("vec4(position.xy,1.,1.)","vec4(position.xy,0.,1.)"),Fv=`
 varying vec2 v;
 uniform sampler2D sceneMap,depthMap,soft;
 uniform vec2 pixel;
 uniform float nearP,farP,subject,aspect,lights,grain,filmTime;
 float depth(vec2 point){
    float z=texture2D(depthMap,point).x;
    return nearP*farP/(farP-z*(farP-nearP));
 }
 float hash(vec2 p){return fract(52.9829189*fract(dot(p,vec2(.06711056,.00583715))));}
 float occ(vec2 offset,float d,float size){
    float a=d-depth(v+offset);
    float b=d-depth(v-offset);
    return (smoothstep(.031,.13,a)*max(0.,1.-abs(a)/size)+smoothstep(.031,.13,b)*max(0.,1.-abs(b)/size))*smoothstep(-.064,.184,(a+b));
 }
 vec3 curve(vec3 x){
   vec3 l=clamp(x,vec3(.0),vec3(.639));
   vec3 y=max(vec3(0.),x-.639);
   return l+(.4*y)/(y+.4);
 }
 void main(){
   float d=depth(v);
   float random=hash(gl_FragCoord.xy);
   vec3 c=texture2D(sceneMap,v).rgb;
   float delta=abs(d-subject);
   float coc=smoothstep(subject*.265,subject*.61,delta)*step(d,subject);
   float distant=smoothstep(subject*1.75,subject*5.5,d)*.119;
   vec3 halo=texture2D(soft,v).rgb;
   #ifndef SIMPLE
    if(coc>.005){
      float angle=random*6.283;
      vec3 dof=c;
      vec2 inv=vec2(1./aspect,1.);
      for(int k=1;k<=10;k++){
        angle+=2.39996;
        vec2 t=vec2(sin(angle),cos(angle))*inv*sqrt(float(k)/10.);
        dof+=texture2D(sceneMap,v+(.0125*coc)*t).rgb;
      }
      c=mix(c,dof/11.,smoothstep(.0,.224,coc));
    }
    if(d<subject*1.48&&coc<.95){
      vec2 scale=vec2(1./aspect,1.)*min(.023,.0097*subject/d);
      float angle=random*1.165;
      float ao=0.;
      for(int j=0;j<6;j++){
        float f=(float(j)+.7)*.168;
        float a=angle+float(j)*2.3999;
        ao+=occ(vec2(cos(a),sin(a))*f*scale,d,.65+f*1.52);
      }
      c*=1.-min(.49,ao*.076)*(1.-coc);
    }
   #endif
   c=mix(c,halo,distant+coc*.44);
   vec3 bloom=max(halo-.44,vec3(0.));
   c+=bloom*.23+max(halo-.072,vec3(.0))*lights*.16;
   vec2 center=v-.5;
   c*=1.-.244*dot(center,center);
   c=curve(max((c-.012)*1.045,vec3(0.)));
   c=pow(c,vec3(.976,.99,.992));
   c+=vec3(.005,.007,.011);
   gl_FragColor=vec4(c,1.);
   #include <colorspace_fragment>
   gl_FragColor.rgb+=grain*(random-.5);
 }
`;function Fp(i){let t=!!i.extensions.has("EXT_color_buffer_float")?Dn:gn,n=new pn(4,4,{type:t,depthTexture:new _i(4,4,$n),samples:0}),s=new pn(1,1,{type:t,depthBuffer:!1}),r={sceneMap:{value:n.texture},depthMap:{value:n.depthTexture},soft:{value:s.texture},subject:{value:45},aspect:{value:1},pixel:{value:new Re(1,1)},nearP:{value:1},farP:{value:680},lights:xn,grain:{value:.013},filmTime:Zn},a=new Gs,o=new ds,c=new ds,l=new Kt({uniforms:r,vertexShader:Dp,depthTest:!1,depthWrite:!1,fragmentShader:`varying vec2 v;uniform sampler2D sceneMap;uniform vec2 pixel;
 void main(){
   vec3 color=vec3(0.);
   for(int x=-1;x<=1;x++)for(int y=-1;y<=1;y++){
     color+=min(vec3(5.),texture2D(sceneMap,v+vec2(float(x),float(y))*pixel*3.09).rgb);
   }
   gl_FragColor=vec4(color/9.,1.);
 }`}),h=new Kt({uniforms:r,vertexShader:Dp,fragmentShader:Fv,depthTest:!1,depthWrite:!1});o.add($u(l)),c.add($u(h));let d=-1;function u(g,_,m=2){m!==d&&(d=m,n.samples=m===2?Lt(4,i.capabilities.maxSamples):0,n.dispose(),h.defines=m===0?{SIMPLE:1}:{},h.needsUpdate=!0),n.setSize(g,_),s.setSize(at(1,g>>3),at(1,_>>3)),r.pixel.value.set(1/g,1/_),r.aspect.value=g/_}function f(g,_,m){r.subject.value=m,r.nearP.value=_.near,r.farP.value=_.far,i.setRenderTarget(n),i.render(g,_),i.setRenderTarget(s),i.render(o,a),i.setRenderTarget(null),i.render(c,a)}return{resize:u,render:f}}var ht=Ce(3553590,.73,.4),Jn=Ce(1775640,.53,.49),Ui=Ce(6510926,.72,.36),ct=Ce(15316329,.84,.3),mo=Ce(16767617,.77,.23),yt=Ce(12020273,.78,.41),ut=Ce(13603136,.71,.31),Fi=Ce(11819314,.68,.38),Op=Ce(3503733,.45,.45),Yr=Ce(1191992,.44,.36),u3=Ce(2257016,.49,.3),Ts=Ce(9544104,.84,.32),Vp=Ce(2642515,.55,.39),fo=Ce(1663079,.42,.38),ci=Ce(9710625,.47,.38),d3=Ce(13650731,.35,.42),li=Ce(7550238,.01,.72,0,1),As=Ce(4925722,.03,.68,0,1),Hc=Ce(10509366,.01,.63,0,1),Ov=Ce(11221285,.08,.64,0,2),Bp=Ce(14862486,.04,.68,0,1),Wc=Ce(16755523,.1,.24,-3.1),Gp=Ce(16357431,.13,.2,-1.08),qr=Ce(7222813,.42,.16,1.13),Gc=Ce(5402740,.53,.17,.42),Bv=Ce(4354856,.02,.87),f3=Ce(1251619,.19,.67),ws=48;function Fn(i,e,t,n=!0){let s=new Yt;return t(s),s.done(e,i,n)}function Hp(i,e,t,n,s,r,a="x",o=.039,c=ut,l=0){for(let h=0;h<r;h++){let d=Ft*h/r+l,u=Ae(d)*s,f=$(d)*s;a==="x"?i.cyl(c,e,t+u,n+f,o,.041,"x",6):a==="z"?i.cyl(c,e+u,t+f,n,o,.044,"z",6):i.cyl(c,e+u,t,n+f,o,.048,"y",6)}}function zp(i,e,t,n,s=1){for(let[r,a,o,c]of[[ht,.147,0,.074],[ct,.157,.049,.041],[Wc,.113,.204,.284],[ut,.173,.36,.068]])i.cyl(r,e,t+o*s,n,a*s,c*s,"y",10);i.cone(yt,e,t+.449*s,n,.04*s,.183*s,.135*s,"y",10);for(let r=0;r<4;r++){let a=r*jt+.7;i.cyl(ht,e+.123*s*Ae(a),t+.214*s,n+.123*s*$(a),.014*s,.289*s,"y",5)}}function po(i,e,t,n,s,r,a=yt,o=.71){for(let c=0;c<=r;c++){let l=Pt(e,t,c/r);i.cyl(ht,l,n+o*.5,s,.019,o,"y",6),c%2||(i.cyl(ut,l,n+.11,s,.042,.22,"y",8),i.ball(ct,l,n+o,s,.038,.042,.038,6))}i.cyl(a,(e+t)/2,n+o,s,.04,t-e+.055,"x",8),i.cyl(ht,(e+t)/2,n+o*.48,s,.015,t-e,"x",5)}function zv(i,e,t,n,s,r){i.box(As,e,t,n,s,.185,.264),i.box(Hc,e,t+.069,n,s+.065,.063,.3);for(let a=0;a<s*13;a++){let o=e+(r()-.5)*s,c=t+.138+r()*.084,l=n+(r()-.5)*.235;i.ball(Un(Bv,.52+r()*.83),o,c,l,.11,.115,.1,5),a%2&&i.ball([16769946,12198962,16355432,16276788][a%4],o+.041,c+.09,l+.026,.06,.048,.053,5)}}function kv(i){let e=[[-6.18,2.84,.18,.035],[-5.74,2.57,.56,.9],[-4.9,2.27,.81,1.5],[-3.9,2.17,.73,1.86],[-1.9,2.13,.76,1.925],[1.35,2.13,.78,1.98],[3.93,2.15,.8,1.93],[5.1,2.25,.75,1.73],[5.92,2.58,.57,1.34],[6.32,2.98,.27,.98]];for(let n of vt){for(let s=0;s<e.length-1;s++){let r=(o,c)=>{let[l,h,d,u]=e[o];return[l,h+d*c,u*n*(.66+.34*Math.pow(c,.53))]},a=[0,.17,.46,.83,.88,.93,1];for(let o=0;o<a.length-1;o++){let c=a[o],l=a[o+1];i.panel([ht,Yr,fo,ut,ci,yt][o],[r(s,c),r(s+1,c),r(s+1,l),r(s,l)],!0)}i.line(ut,r(s,.21),r(s+1,.21),.047),i.line(ct,r(s,1),r(s+1,1),.065),s%2===1&&i.line(yt,r(s,0),r(s,1),.049)}for(let s=0;s<36;s++)i.cyl(ut,-3.84+s*.219,2.62,n*(1.83+.032*$(s*.1)),.029,.062,"z",6)}i.box(ht,.16,2.392,0,9.94,.38,3.15),i.box(li,.41,2.846,0,9.85,.116,3.72),i.box(Jn,.09,2.107,0,9.54,.21,2.42),i.box(ci,-5.01,2.54,0,.37,.413,3.11);for(let n=-6;n<=6;n++)i.line(n%3?ht:ct,[-5.47,2.43,n*.23],[-6.12-.28*(1-qe(n)/6),1.18,n*.196],.046,7);for(let n of vt)i.line(Jn,[-6.42,1.18,0],[-6.1,1.18,n*1.2],.08,9),i.line(yt,[-6.1,1.18,n*1.2],[-5.34,2.58,n*1.47],.079,8);i.cyl(Yr,-2.35,4.04,0,1.385,4.87,"x",ws);for(let n=0;n<5;n++){let s=-4.68+n*.98;i.cyl([ht,fo,fo,fo,Vp][n],s+.42,4.04,0,1.414,.908,"x",ws),i.cyl(yt,s-.05,4.04,0,1.447,.114,"x",ws),i.ring(ct,s-.066,4.04,0,1.45,.027,"x",ws);for(let r=0;r<=14;r++){let a=r*tt/14;i.ball(ct,s-.043,4.04+1.45*$(a),1.45*Ae(a),.034,.035,.033,5)}}i.cyl(Jn,-4.78,4.04,0,1.487,.25,"x",ws),i.cyl(yt,-4.952,4.04,0,1.488,.103,"x",ws),i.cyl(ht,-5.008,4.04,0,1.356,.151,"x",ws),i.ring(ct,-5.088,4.04,0,1.242,.068,"x",ws),i.ball(ht,-5.037,4.04,0,.313,1.183,1.183,32),Hp(i,-5.094,4.04,0,1.34,30,"x",.046);for(let n=0;n<12;n++){let s=Ft*n/12;i.line(yt,[-5.34,4.04+.47*Ae(s),.47*$(s)],[-5.185,4.04+Ae(s)*1.084,$(s)*1.084],.032,7)}i.cyl(yt,-5.36,4.04,0,.67,.22,"x",36),i.ring(mo,-5.51,4.04,0,.599,.049,"x",32),i.cyl(Jn,-5.494,4.04,0,.526,.06,"x",32),i.ring(Gp,-5.539,4.04,0,.432,.04,"x",32),i.ball(Wc,-5.546,4.04,0,.126,.338,.338,18),i.ring(ut,-5.57,4.04,0,.357,.045,"x",36);for(let n of vt){i.cyl(ht,-5.12,2.93,n*1.24,.263,.441,"x",18),i.ring(ct,-5.358,2.93,n*1.24,.246,.046,"x",16),i.ball(Wc,-5.356,2.93,n*1.24,.079,.211,.211),i.cyl(ut,-2.63,4.74,n*1.344,.045,4.54,"x",8);for(let s=0;s<5;s++)i.cyl(Jn,-4.61+s*.92,4.717,n*1.239,.04,.271,"z",7),i.ball(ut,-4.61+s*.92,4.74,n*1.345,.061,.058,.061,7);for(let s=0;s<3;s++){let r=3.16+s*.215;i.path(s===1?yt:Fi,[[-4.91,r+.22,n*1.03],[-4.75,r,n*1.31],[-4.3,r,n*1.522],[-2.21,r,n*1.558],[-1.76,r+.52,n*1.571],[-1.34,r+.79,n*1.56],[.56,r+.71,n*1.53]],.081-s*.008,29,9);for(let a=0;a<3;a++)i.cyl(a===1?ht:ct,-4.07+a*.75,r,n*1.551,.097,.1,"x",10)}i.cyl(ci,-3.4,4.174,1.46*n,.386,.115,"z",23),i.ring(ct,-3.4,4.174,1.53*n,.366,.041,"z",23);for(let s=0;s<8;s++){let r=s*tt/4,a=s%2?.157:.279;i.line(mo,[-3.4,4.174,1.56*n],[-3.4+Ae(r)*a,4.174+$(r)*a,1.56*n],.034,6)}i.box(ht,-1.745,2.93,n*1.804,4.989,.121,.399),i.box(ct,-1.745,2.971,n*1.994,4.99,.033,.033),po(i,-4.3,-.14,3,n*1.941,9,ut,.489)}let t=[[.61,0],[.63,.178],[.524,.318],[.361,.59],[.326,1.412],[.421,1.63],[.598,1.87],[.677,2.201],[.628,2.39],[.463,2.42],[.374,2.226],[.323,1.86]];i.lathe(ht,-3.976,5.23,0,t,"y",32);for(let[n,s,r,a]of[[yt,.167,.634,.084],[ut,.38,.494,.074],[ct,.61,.371,.038],[yt,1.436,.361,.125],[ut,1.667,.485,.068],[ci,2.183,.684,.153],[ct,2.29,.695,.069],[Fi,2.413,.614,.067]])i.cyl(n,-3.976,5.23+s,0,r,a,"y",32);i.cyl(Jn,-3.976,7.68,0,.499,.045,"y",32);for(let n=0;n<14;n++){let s=n*Ft/14;i.line(Ui,[-3.976+.453*Ae(s),6.91,.453*$(s)],[-3.976+.683*Ae(s),7.4,.683*$(s)],.016,5)}for(let[n,s,r]of[[-2.55,.503,.714],[-1.118,.639,1.088]]){i.cyl(yt,n,5.424,0,s+.088,.171),i.cyl(Fi,n,5.47+r*.39,0,s,r*.78),i.ball(yt,n,5.43+r*.789,0,s,.366,s,18);for(let a=0;a<3;a++)i.ring(a===0?Ui:ct,n,5.506+a*r*.349,0,s,.035,"y",24);i.cyl(ut,n,5.671+r*.789,0,.145,.265,"y",10)}for(let n of[-.393,0,.393])i.cyl(ct,-.894,6.781,n,.082,.63),i.cone(yt,-1.125,7.04,n,.08,.188,.742,"x")}function uo(i,e,t,n,s,r,a=qr){i.box(As,e,t,n,s+.146,r+.136,.159),i.box(Hc,e,t,n+.082,s+.059,r+.068,.081);for(let o=0;o<4;o++){let c=o%2===0?-1:1,l=o<2?-1:1;i.box(l===1?a:Un(a,.69),e+c*s*.255,t+l*r*.247,n+.141,s*.426,r*.441,.018)}i.box(ut,e,t+r*.54,n+.113,s+.177,.068,.191),i.box(As,e,t-r*.55,n+.138,s+.21,.081,.264)}function Vv(i,e,t,n,s,r,a,o){let c=t+r*.5*$(a)/Ae(a),l=(c-t)/$(a);for(let h of vt)i.at(e,(c+t)*.5,n+h*r*.25,()=>{i.box(As,0,0,0,s,.146,l+.11);let d=Math.round(s/.345),u=Math.round(l/.333),f=s/d,g=l/u;for(let _=0;_<d;_++)for(let m=0;m<u;m++){let p=-s*.5+(_+.5)*f,v=l*.5-(m+.5)*g;i.box(Un(Ov,.54+o()*.77),p,.124+.024*o(),v,f*.99,.083,g*1.25,.132)}for(let _ of vt)i.box(yt,_*s*.5,.14,0,.075,.135,l+.11);i.cyl(Fi,0,.092,l*.5+.024,.067,s+.23,"x",9)},a,h===1?0:tt),i.panel(li,[[e+s*.46,t,n-r*.5],[e+s*.46,c,n],[e+s*.46,t,n+r*.5]],!0);i.cyl(ci,e,c+.182,n,.148,s+.25,"x",10);for(let h of vt)i.ball(ct,e+h*(s*.5+.126),c+.182,n,.129,.149,.152,9)}function Gv(i){let e=Dt(2981);i.box(Yr,2.288,3.983,0,5.44,2.278,3.543);for(let r of vt)i.at(2.288,2.909,1.742*r,()=>{for(let a=0;a<17;a++)i.box(Un(Vp,.67+.38*e()),(a-8)*.31,.796,.04,.301,1.531,.108);for(let a=0;a<4;a++)uo(i,-1.85+a*1.244,.998,.118,.935,.923,a%2?qr:Gc);for(let a=0;a<5;a++){let o=-2.482+a*1.242;i.box(yt,o,.991,.25,.096,1.962,.125),i.line(ct,[o,1.556,.238],[o,1.919,.567],.036)}i.box(ci,0,.311,.14,5.45,.28,.15),i.box(ct,0,.488,.2,5.47,.045,.09),i.box(Jn,0,1.876,.226,5.664,.282,.685),i.box(ut,0,1.947,.58,5.653,.052,.06),i.box(Hc,0,2.085,.275,5.837,.174,.769),i.box(fo,0,1.744,.237,5.58,.193,.559,-.37),i.box(li,0,.104,.41,5.843,.174,.61),po(i,-2.83,2.88,.18,.671,12,ut,.623);for(let a of[-1.844,.631,1.84])zv(i,a,.57,.582,1.018,e);zp(i,-2.84,.74,.683,.87)},0,r===1?0:tt);i.box(Hc,2.191,5.619,0,5.249,1.283,3.377);for(let r of vt)i.at(2.191,5.661,r*1.687,()=>{for(let a=0;a<6;a++){let o=-2.157+a*.86;uo(i,o,-.016,0,.604,.724,a===1||a===4?Gc:qr),i.box(t(a),o,-.537,.098,.798,.161,.14)}for(let a=0;a<5;a++){let o=(a-2)*.86;i.box(As,o,.002,.087,.084,1.2,.161)}i.box(As,0,.581,.204,5.56,.139,.573)},0,r>0?0:tt);function t(r){return r%2===1?li:Op}for(let r of vt)i.at(r>0?4.847:-.437,4.193,0,()=>{i.box(As,0,0,0,3.36,2.355,.195);for(let a=0;a<3;a++)uo(i,(a-1)*1.079,1.413,0,.892,.844,qr);if(r>0)for(let a=0;a<3;a++)uo(i,(a-1)*1.079,-.127,.165,.88,1.155,qr);i.box(li,0,.69,.095,3.804,.27,.78),i.box(ct,0,.639,.496,3.848,.042,.047),po(i,-1.844,1.844,.821,.441,10,ut,.593)},0,jt*r);i.box(li,5.421,3.128,0,1.24,.169,3.01),i.at(5.973,3.141,0,()=>po(i,-1.495,1.495,.032,0,9,ct,.86),0,jt);for(let r of vt)po(i,4.9,5.989,3.158,r*1.52,5,ut,.851),zp(i,5.967,3.98,r*1.51);Vv(i,2.187,6.148,0,5.974,4.446,.571,e);for(let r of vt)for(let a=0;a<3;a++){let o=2.1+a*.958;i.at(o,6.69,1.622*r,()=>{i.box(li,0,.069,-.145,.718,.783,.803),uo(i,0,.098,.209,.472,.473),i.box(t(a),0,.534,.025,.944,.155,1.066,-.117),i.cyl(ut,0,.593,.552,.042,.973,"x",7)},0,r===1?0:tt)}let n=.617;i.cyl(ht,n,6.693,0,1.42,1.04,"y",32),i.cone(yt,n,7.126,0,1.532,1.402,.237,"y",32),i.cyl(As,n,7.827,0,1.242,1.264,"y",16),i.ring(ct,n,7.193,0,1.49,.049,"y",32);for(let r=0;r<16;r++){let a=r*Ft/16;i.at(n,7.824,0,()=>{i.box(r%5===1?qr:Gc,0,.008,1.232,.412,.868,.079),i.box(yt,-.225,.017,1.278,.064,1.075,.126),i.box(ut,0,.155,1.279,.462,.031,.029),i.box(ut,0,-.376,1.279,.462,.044,.038)},0,a+tt/16)}i.cyl(ut,n,8.348,0,1.413,.124,"y",32),i.ring(ht,n,8.386,0,1.472,.084,"y");let s=[[1.545,0],[1.47,.137],[1.283,.384],[1.148,.66],[.889,.946],[.574,1.12],[.231,1.224],[.013,1.262]];i.lathe(Op,n,8.458,0,s,"y",48);for(let r=0;r<16;r++){let a=r*Ft/16;i.path(r%2?yt:ct,s.slice(0,7).map(([o,c])=>[n+Ae(a)*o,8.466+c,$(a)*o]),.025,9,5)}i.ring(ut,n,8.586,0,1.483,.041,"y"),i.cyl(ct,n,9.69,0,.271,.185,"y",16),i.cyl(ht,n,10.316,0,.042,1.27),i.ball(mo,n,11.019,0,.105),i.ring(ct,n,10.355,0,.365,.034,"z",23),i.line(ct,[n-.647,10.345,0],[n+.664,10.345,0],.026),i.panel(ct,[[n-.74,10.345,0],[n-.463,10.5,0],[n-.463,10.217,0]],!0),i.ball(Gp,n,10.357,0,.154),i.at(n-1.234,7.978,.387,()=>{i.cyl(ht,-.33,0,0,.235,.69,"x"),i.cyl(ut,-.817,0,0,.308,.491,"x"),i.cyl(yt,-1.197,0,0,.383,.422,"x"),i.ring(mo,-1.409,0,0,.355,.051,"x"),i.cyl(Yr,-1.416,0,0,.32,.041,"x"),i.ball(Gc,-1.443,0,0,.083,.288,.288)},0,.27,-.234);for(let r of vt)i.at(4.391,5.42,r*.812,()=>{let a=r>0?3.442:4.163;i.cone(ht,0,a*.5,0,.241,.356,a,"y",18);for(let o of[0,.37,.66,.942,1])i.cyl(o===1?ct:yt,0,o*a,0,.395-.11*o,.106,"y",18),i.ring(Jn,0,o*a-.072,0,.293-.065*o,.043,"y",18);i.cyl(Jn,0,a+.06,0,.226,.04)},0,0,-.292),i.line(ht,[3.137,9.156,0],[5.812,4.022,1.481*r],.023,5),i.line(ht,[3.137,9.156,0],[1.667,6.227,1.964*r],.019,5),i.path(Fi,[[4.431,3.446,r*1.89],[4.91,3.725,r*1.953],[5.1,5.248,r*1.746],[4.912,6.326,r*1.546],[4.671,6.48,r*.86]],.107,12);i.cyl(li,3.176,8.475,0,.065,3.614),i.cyl(ct,3.176,10.299,0,.111,.134),i.cyl(li,3.176,9.136,0,.044,2.286,"z")}function kp(i,e){i.lathe(Ts,0,0,0,[[e*.941,.13],[e*.921,-.16],[e*1.03,-.16],[e*1.03,-.106],[e,-.097],[e,.118],[e*.941,.13]],"z",36),i.lathe(ht,0,0,.01,[[e*.779,.157],[e*.779,-.13],[e*.957,-.13],[e*.957,.157],[e*.779,.157]],"z",36),i.ring(ci,0,0,.128,e*.812,e*.062,"z",36,5),i.ring(ci,0,0,-.047,e*.802,e*.071,"z",32,5),i.ring(yt,0,0,.133,e*.928,.022,"z",36,5);for(let t=0;t<6;t++){let n=t*Ft/6;i.line(ht,[0,0,.042],[e*.827*Ae(n),e*.827*$(n),.046],e*.084,6,.152),i.cyl(Ts,.869*e*Ae(n),.869*e*$(n),.194,.032,.066,"z",6)}i.at(-.52*e,0,-.025,()=>i.ball(ht,0,0,.061,.31*e,e*.525,.101,8)),i.ring(ct,0,0,.18,e*.864,e*.029,"z",36,6);for(let t=0;t<12;t++){let n=t*Ft/12;i.line(Fi,[.08*Ae(n),.08*$(n),.18],[e*.834*Ae(n),e*.834*$(n),.18],e*.055,6)}i.cyl(Ui,0,0,.16,.315*e,.226,"z",16),i.cyl(ut,0,0,.285,e*.245,.047,"z",16),i.cyl(ht,0,0,.328,.152*e,.064,"z",8),i.cyl(Ts,0,0,.37,.08*e,.046,"z",6)}function Hv(){let i=je(),e=[],t=[],n=Fn("\u9A71\u52A8\u8F6E",null,a=>kp(a,1.166)),s=Fn("\u5BFC\u8F6E",null,a=>kp(a,.682)),r=Fn("\u8FDE\u6746",null,a=>{a.box(yt,1.276,0,0,2.551,.181,.1),a.box(Ts,1.276,.016,.059,2.321,.058,.032);for(let o of[0,2.552])a.cyl(Ui,o,0,0,.207,.171,"z",12),a.cyl(Ts,o,0,.087,.135,.146,"z",10),a.cyl(ut,o,0,.173,.086,.066,"z",6)});for(let a of vt){let o=je(i,0,0,a*1.286);o.scale.z=a;for(let h of[-4.271,-2.807,-.624,1.928,4.267]){let d=h===-.624||h===1.928,u=(d?n:s).clone();u.position.set(h,d?1.166:.682,0),o.add(u),e.push(u)}let c=r.clone();o.add(c);let l=Fn("\u6D3B\u585E",o,h=>{h.box(Ts,-1.156,0,0,2.318,.106,.082),h.box(yt,-2.253,0,0,.613,.182,.145)});t.push({lever:c,crank:l,s:a}),Fn("\u8F6E\u67B6",o,h=>{h.cyl(ci,-3.109,1.621,.206,.312,2.474,"x");for(let d of[-1,0,1])h.cyl(ut,-3.116+d*1.04,1.621,.206,.332,.095,"x");for(let d of[-4.27,-2.807,4.267]){h.box(Jn,d,1.159,-.162,.326,1.36,.472);for(let u=0;u<5;u++)h.cyl(u%2?Ts:Ui,d,1.361+.104*u,.036,.234,.068,"y",9);h.box(ht,d,1.883,.046,1.088,.154,.36);for(let u of vt)h.line(Ui,[d+u*.52,1.85,.012],[d+u*.15,.67,-.021],.084,6),h.cyl(ct,d+.432*u,1.89,.267,.069,.179,"z",6);h.box(yt,d,1.54,0,.34,.693,.26)}})}return Fn("\u5E95\u76D8",i,a=>{for(let o of vt){a.box(Jn,.242,.908,1.031*o,8.281,.284,.201),a.box(yt,.257,.87,1.133*o,8.28,.054,.041);for(let c=0;c<5;c++){let l=-4+c*2;a.box(ht,l,1.28,.954*o,.221,1.179,.33),a.cyl(Fi,l,1.089,1.11*o,.148,.101,"z",8)}}a.box(ht,.22,1.885,0,9.5,.537,2.412),a.box(Jn,-.124,1.418,0,8.844,.419,1.872);for(let o of[-4.27,-2.807,-.624,1.928,4.267])a.cyl(Ui,o,o===-.624||o===1.928?1.167:.679,0,.136,2.326,"z",9)}),{group:i,update(a,o,c){for(let l of e){let h=qe(l.position.x)<2.5?1.166:.682,d=c?Ve(c(l.position.x,h),-.35,.41)*(1-o):0;l.position.y=h+d}for(let l of e)l.rotation.z=a/(qe(l.position.x)<2.5?1.166:.682);for(let{lever:l,crank:h,s:d}of t){let u=a/1.166+d*jt,f=-.624+.488*Ae(u),g=1.166+.488*$(u),_=(e[2].position.y+e[3].position.y)*.5-1.166;l.position.set(f,g+_,.417),h.position.set(f,g+_,.53),h.rotation.z=En(g-1.62,f+2.918),h.scale.x=Math.hypot(f+2.918,g-1.62)/2.31}i.position.y=o*1.71,i.scale.set(1-.18*o,1-.277*o,1-.31*o)}}}function Wv(i){let e=[];for(let t of vt){let n=je(i,.673,2.662,1.816*t);n.scale.z=t;let s=je(n);Fn("\u7BF7\u7FFC\u5E95\u5EA7",n,l=>{l.cyl(yt,0,0,.115,.427,.253,"z",16),l.ring(ct,0,0,.281,.382,.042,"z",20),Hp(l,0,0,.281,.327,12,"z",.047),l.cyl(ht,0,0,.34,.228,.173,"z",9)});let r=je(s,0,0,.39);Fn("\u6708\u7259\u7FFC",r,l=>{let h=[[-.2,.1,.25,.47],[-1.16,.496,1.31,1.95],[-1.7,.769,2.56,2.33],[-1.75,.92,3.91,2.62],[-1.493,1.204,5.42,2.97],[-1.021,1.37,6.89,3.6],[-.044,1.523,8.12,3.356],[1.425,1.882,9.043,3.1],[3.391,2.3,9.741,3.781]];function d(u,f){let[g,_,m,p]=h[u];return[Pt(g,p,f),_+$(f*tt)*.362-.62*f,m-f*.246]}for(let u=0;u<h.length-1;u++){for(let f=0;f<5;f++){let g=f/5,_=(f+1)/5,m=f===0?ci:f===1?ut:u%2?Bp:Un(Bp,.84);l.panel(m,[d(u,g),d(u,_),d(u+1,_),d(u+1,g)],!0)}if(l.line(ct,d(u,0),d(u+1,0),.072,7),l.line(li,d(u,1),d(u+1,1),.047,6),l.path(yt,[d(u,0),d(u,.53),d(u,1)],.042,7,6),u!==0&&l.cyl(ct,...d(u,.14),.105,.081,"y",8),u>1&&u<7){let f=d(u,.93),g=d(u+1,.93),_=[(f[0]+g[0])*.5+1.212,(f[1]+g[1])*.5-.482,(f[2]+g[2])*.5+.38];l.panel(u%2?ci:Yr,[f,g,_],!0),l.line(ut,f,_,.04),l.line(ut,g,_,.04)}}l.line(ct,[-.6,-.06,0],d(4,0),.09,8),l.line(ht,[.8,0,0],d(5,.87),.094,8),l.line(Ts,[0,-.78,0],d(3,0),.051),l.line(Fi,[0,-.78,0],d(5,0),.023),l.ball(Wc,...d(8,.08),.143)});let a=je(n,4,1.336,-.24),o=je(n,3.746,1.336,-.46);Fn("\u87BA\u65CB\u6868\u4F38\u7F29\u540A\u81C2",o,l=>{l.cyl(ht,0,0,.69,.108,1.455,"z",8),l.cyl(Fi,0,0,.34,.144,.582,"z",8),l.cyl(ut,0,0,.701,.133,.155,"z",8),l.cyl(ut,0,0,1.413,.157,.084,"z",8),l.line(Jn,[.851,-.816,0],[0,0,1.39],.088),l.line(yt,[-.107,.424,0],[0,0,1.41],.064)});let c=je(a,.63,.195,.731);Fn("\u7275\u5F15\u87BA\u65CB\u6868",c,l=>{l.cyl(ht,0,0,0,.299,.795,"x",17),l.ball(ct,-.432,0,0,.339,.278,.278);for(let h=0;h<4;h++){let d=h*jt;l.at(0,0,0,()=>{l.line(ct,[0,.25,0],[0,1.66,0],.061),l.at(0,1.053,0,()=>{l.ball(li,0,0,0,.065,.869,.183,9),l.ball(ut,0,.689,0,.066,.146,.121,8)},.066,.523)},d)}}),Fn("\u6868\u67B6",a,l=>{l.line(ht,[0,0,0],[.75,.181,.776],.165,8),l.line(ut,[.75,.181,.776],[.634,-.802,0],.061),l.cyl(Fi,.882,.181,.746,.191,.379,"x"),l.ball(ut,0,0,0,.207,.207,.207,10)}),e.push({s:t,shoulder:s,arm:r,spar:a,props:c,slider:o})}return(t,n,s)=>{let r=pe(t,0,.95);for(let{shoulder:a,arm:o,spar:c,props:l,slider:h}of e){a.rotation.set(-.035-r*.08,0,0),o.scale.set(.299+r*.701,.27+.73*r,.28+.72*r),o.rotation.set(Pt(0,-.067,r)+r*($(n*2.27)*.162+s*.32),1.415*(1-r),.168*(1-r),"YXZ"),c.rotation.y=-.37*r,l.scale.setScalar(.49+.505*r),l.rotation.x=n*8.61+t*3.8,c.position.z=-.24+t*1.667,c.position.x=3.96+.836*t;let d=c.position.x-h.position.x,u=c.position.z-h.position.z;h.rotation.y=En(d,u),h.scale.z=Math.hypot(d,u)/1.413}}}function Xv(i){let e=[];for(let t of vt){let n=je(i,0,1.676,1.561*t);n.scale.z=t;let s=je(n,2.086,.199,.471);Fn("\u6C34\u8F6E",s,r=>{for(let a of[0,.448]){r.ring(ut,0,0,a,1.194,.062,"z",32),r.ring(ht,0,0,a,.883,.063,"z",32);for(let o=0;o<12;o++){let c=Ft*o/12;r.line(o%2?ht:ct,[0,0,a],[Ae(c)*1.19,$(c)*1.19,a],.05,5),a===0&&r.box(o%2?ci:li,Ae(c)*1.041,$(c)*1.041,.208,.457,.089,.632,.17,0,c)}}r.cyl(yt,0,0,.21,.33,.725,"z",16),r.cyl(ut,0,0,.59,.216,.153,"z",12)}),Fn("\u6D6E\u8237",n,r=>{r.cyl(Yr,-1.68,-.234,0,.497,5.992,"x",14);for(let a=-4;a<2;a++)r.cyl(yt,a,-.234,0,.541,.173,"x",16);r.cone(yt,-5.513,-.234,0,.49,.028,1.741,"x",16),r.cone(ht,1.72,-.234,0,.164,.47,1,"x",10),r.line(mo,[-4.519,-.03,.456],[.971,-.03,.456],.052),r.line(Ui,[-3.952,-.322,-.2],[-2.895,.45,-1.21],.131),r.line(Ui,[.619,-.252,0],[.438,.57,-1.25],.154),r.line(Ui,[2.131,.179,.27],[1.956,.681,-1.019],.224)}),e.push({s:t,outrigger:n,paddle:s})}return(t,n)=>{let s=pe(t,.025,.96);for(let{s:r,outrigger:a,paddle:o}of e)a.visible=t>.026,a.scale.set(.692+.308*s,.16+.84*s,(.152+.848*s)*r),a.position.z=(.923+1.333*s)*r,a.position.y=2.285+.084*s,o.rotation.z=n/1.151}}function qv(i){let e=[14042663,15122550,1665401,13857322],t=new In(1,1,14,2),n=new At(t,new si({color:13251105,roughness:.81,side:mn}));n.position.set(3.176,9.814,0),n.frustumCulled=!1,i.add(n);let s=Fn("\u4E09\u89D2\u65D7",i,r=>{for(let a=0;a<7;a++){let l=function(d){return[1.377+1.799*d,8.776+.381*d-.39*$(d*tt),1.097]},o=a/7,c=(a+.7)/7,h=l((o+c)/2);h[1]-=.354,r.line(ht,l(o),l((a+1)/7),.014,4),r.panel(e[a%4],[l(o),h,l(c)],!0)}});return r=>{let a=t.attributes.position,o=t.attributes.uv;for(let c=0;c<a.count;c++){let l=o.getX(c),h=o.getY(c)-.5;a.setXYZ(c,l*(2.53+.33*qe(h)),h*(.711-.483*l)+.22*$(l*5-r*5)*l-.061*l,$(l*9-r*7)*.28*l)}a.needsUpdate=!0,t.computeVertexNormals(),s.rotation.x=.007*$(r*3)}}function $r(){return Zs(128,128,i=>{let e=i.createRadialGradient(64,64,0,64,64,64);for(let[t,n]of[[0,1],[.071,.85],[.19,.36],[.35,.133],[.71,.028],[1,0]])e.addColorStop(t,"rgba(255,255,255,"+n+")");i.fillStyle=e,i.fillRect(0,0,128,128)})}function Wp(){let i=je(),e=je(i),t=Hv();i.add(t.group);let n=Fn("\u6D41\u661F\u7EA7 \xB7 \u9010\u98CE\u53F7",e,u=>{kv(u),Gv(u)}),s=Xv(e),r=Wv(e),a=qv(e),o=[],c=$r();for(let[u,f,g,_,m]of[[-5.74,4.04,0,3.44,1],[-5.51,2.93,1.24,1.72,.75],[-5.51,2.93,-1.24,1.72,.75],[.617,10.359,0,1.561,.64],[5.968,4.281,1.51,1.88,.56],[-.595,3.97,2.449,1.48,.55]]){let p=new Ji(new Ci({map:c,color:16757852,blending:Bn,depthWrite:!1}));p.position.set(u,f,g),p.scale.setScalar(_),e.add(p),o.push({lamp:p,k:m})}let l=[[-3.976,7.724,0],[5.38,8.852,.812],[5.613,9.509,-.812]].map(u=>je(e,...u)),h=new Ya(16759399,0,24,.488,.67,1.42);h.position.set(-5.84,4.02,0),h.target.position.set(-17,-1.5,0),e.add(h,h.target);function d(u,f,g,_,m,p=1,v,S=0,M=0){let w=at(pe(g,.712,.994),_);t.update(f,w,v),e.position.y=.021*p*$(7.3*u)+.013*$(11*u),e.rotation.x=$(3.13*u)*.006*p,s(at(g,S),f),r(at(_,M),u,m),a(u);for(let{lamp:b,k:x}of o)b.material.opacity=x*(.28+.7*xn.value);h.intensity=276*xn.value}return{root:i,body:e,smokeSpots:l,animate:d}}var Et=-4.45,Es=54,Cs=[{name:"\u94C3\u8349\u7267\u539F",spirit:"\u98CE\u9E7F",sign:"\u6625",icon:"leaf",hue:"#9ed8a8",season:0,theme:"\u6625\u98CE\u4F1A\u628A\u79CD\u5B50\u5E26\u5230\u5F88\u8FDC\u7684\u5730\u65B9\u3002",motto:"\u5524\u9192\u5C71\u8C37\u91CC\u7684\u7B2C\u4E00\u9635\u98CE",phrase:[0,1,2],lengths:[53,110,65,99,73]},{name:"\u6C89\u661F\u4E4B\u6D77",spirit:"\u6F6E\u9CB8",sign:"\u590F",icon:"wave",hue:"#9edce4",season:1,theme:"\u9CB8\u4F1A\u7528\u58F0\u97F3\u548C\u8FDC\u65B9\u7684\u4F19\u4F34\u6253\u62DB\u547C\u3002",motto:"\u7A7F\u8FC7\u6C34\u96FE\uFF0C\u5BFB\u627E\u5931\u843D\u7684\u9CB8\u6B4C",phrase:[2,0,1,2],lengths:[54,99,48,101,69,108,58]},{name:"\u7EEF\u7FBD\u5CE1\u6E7E",spirit:"\u7130\u7FBD\u9E1F",sign:"\u79CB",icon:"wing",hue:"#efb477",season:2,theme:"\u5927\u5730\u6652\u6696\u540E\uFF0C\u6696\u7A7A\u6C14\u4E0A\u5347\uFF0C\u9E1F\u513F\u5C31\u80FD\u4E58\u98CE\u6ED1\u7FD4\u3002",motto:"\u4E58\u7740\u4E0A\u5347\u6C14\u6D41\uFF0C\u8FFD\u4E0A\u8FC1\u5F99\u7684\u9E1F\u7FA4",phrase:[0,2,2,1],lengths:[49,106,55,114,53,118,68]},{name:"\u6781\u5149\u96EA\u5883",spirit:"\u6708\u72FC",sign:"\u51AC",icon:"moon",hue:"#b6bbff",season:3,theme:"\u96EA\u50CF\u4E00\u5E8A\u88AB\u5B50\uFF0C\u80FD\u8BA9\u79EF\u96EA\u4E0B\u7684\u79CD\u5B50\u514D\u53D7\u4E25\u5BD2\u3002",motto:"\u5728\u591C\u7A7A\u70B9\u4EAE\u51AC\u5929\u7684\u661F\u5EA7",phrase:[2,1,0,1,2],lengths:[54,116,62,128,47,118,66]}],Xc=["\u94C1\u8F6E","\u6D6E\u821F","\u98CE\u7FFC"];function Xp(i=0,e=0,t=!1){let n=Cs[i],s=i*579+e*56661+(t?712:0),r=Dt(s+315),a=[],o=[],c=[],l=0,h=t?[50,111,52,110,62,120,61,121,66]:n.lengths,d=i===2||i===3&&e%2===0||(t||e>0)&&r()<.5,u=h.length;for(let A=0;A<u;A++){let I=Math.round(h[A]+(A>0&&A<u-1?(r()-.5)*13:0)),N=A%2===0?0:A%4===1!==d?1:2,P={index:A,kind:N,start:l,end:l+I,len:I};a.push(P),A&&o.push({s:l,part:P,kind:N,index:A-1}),l+=I}let f=l,g=a.filter(A=>A.kind!==0),_=new Int8Array(Math.ceil(f)+1);for(let A of a)_.fill(A.index,A.start,A.end);function m(A){return A<=0?a[0]:A>=f?a.at(-1):a[_[Math.floor(A)]]}let p=A=>2.04*$(.059*A+.3*i)+1.98*Ae(.028*A-.47)+.94*$(.083*A+2.43),v=A=>1.158*$(.081*A+.6*i-.3)+.99*Ae(.048*A+.47*i)+.134*$(.142*A+s),S=(A,I,N,P=0)=>pe(Lt(I-A.start,A.end-I),P,N+P);function M(A){let I=m(A);return I.kind===1?Pt(v(A),Et-2.394,S(I,A,27,0)):I.kind===2?v(A)+.62*S(I,A,12):v(A)}function w(A){let I=m(A);return I.kind===2?S(I,A,5.4,3):0}function b(A){for(let I of g)if(I.kind===2&&A>=I.start-9&&A<=I.end+9)return Lt(A-I.start,I.end-A);return-100}function x(A,I){let N=qe(I),P=A+s*.016,O=m(A),U=M(A)-.31,ne=(Gt(P*.36,I*.34)-.5)*.42+(Gt(P*.77,I*.8)-.5)*.18,q=(Gt(P*.053,I*.053)-.48)*4.7+(Gt(.016*P,I*.028)-.5)*6.7,W=pe(N,1.66,8),L=pe(N,4,26);if(I>0)U+=W*(.135+ne)+L*(q*.266-.561)+pe(I,10,27)*(-1.33+.57*Ae(A*.061)),U-=(.5+.5*Ae((P-66)*.064))*pe(I,6,19)*3.61,U+=pe(I,23,32)*(2.67+1.49*$(.116*P));else{let k=$(.076*P+.2*$(.126*I))+.46*Ae(.11*P+I*.064);U+=W*(ne+q*.33)+L*(.78+q*.59+1.28*k),U-=pe(N,12,33)*(5.96+4*$(.066*P-.98));let ie=pe(N,29,74),V=(Gt(.024*P,I*.028)-.48)*15+(Gt(.009*P,I*.018)-.54)*18;U=Pt(U,-5.28+V*.76+k*1.06+ne,ie),U+=pe(N,98,149)*(4.8+2.76*$(A*.037+3))}if(O.kind===1){let k=S(O,A,23,4);U-=k*(3.1+1.08*Ae(I*.216+A*.171))*(1-pe(N,9,41)),I>0&&(U-=k*3.17)}for(let k of g){if(k.kind!==2)continue;let ie=Lt(A-k.start,k.end-A);if(ie<-20)continue;let V=(Gt(A*.23,I*.23)-.5)*7+$(I*.29)*2.6,ee=pe(ie+V*W,3.43,8.78+1.64*W)*(1-pe(N,25,87));U-=ee*(28+8*Gt(.086*A,I*.097))}return U}let y=[];for(let A=0;A<u;A++){let I=a[A],N=I.start+I.len*(A===u-1?.38:.52),P=I.kind===2?"wind":I.kind===1?"buoy":"song";y.push({type:P,s:N,tile:I});let O=A===0?3:I.kind===0?2:4;for(let G=0;G<O;G++){let U=I.kind===0?14:29;c.push({s:N+U*(G/(O-1)-.5),kind:I.kind,k:G,part:A,id:c.length,tone:(A+G+(r()>.7?1:0))%3})}}let E=g[Math.floor(r()*g.length)],T={at:(E.start+E.end)/2,kind:E.kind,style:Math.floor(r()*3)};return{act:n,index:i,lap:e,wild:t,key:s,end:f,tiles:a,changes:o,z:p,roll:v,segment:m,path:M,depth:w,contour:x,gapEdge:b,beats:c,events:y,gift:T,slides:g,push:S}}var qc=Xr("assets/pasture.webp");qc.wrapS=qc.wrapT=$i;qc.anisotropy=6;var qp={value:0},Zu;function Yv(){if(Zu)return Zu;let i=Zu=new Qi({color:16777215});return i.onBeforeCompile=e=>{Object.assign(e.uniforms,{grassTex:{value:qc},grit:{value:Nn()},autumn:qp,ice:oi,wet:zn,moment:Zn}),e.vertexShader=`attribute vec4 biome; varying vec4 vPlants; varying vec3 gPos; varying vec3 gNorm;
  ${e.vertexShader}`.replace("#include <begin_vertex>",`
     #include <begin_vertex>
     vPlants=biome;gPos=position;gNorm=normal;`),e.fragmentShader=`varying vec4 vPlants;varying vec3 gPos,gNorm;uniform float autumn,ice,wet,moment;
   uniform sampler2D grassTex,grit;
   ${e.fragmentShader}`,e.fragmentShader=e.fragmentShader.replace("#include <color_fragment>",`
    vec2 pp=gPos.xz;
    vec3 turf=texture2D(grassTex,pp*.129).rgb;
    vec3 n=texture2D(grit,pp*.088).rgb;
    vec3 detail=texture2D(grit,(pp+.4*gPos.y)*.425).rgb;
    float shade=clamp(vPlants.x+.23*(n.r-.5),.0,1.);
    float canopy=texture2D(grit,pp*.008+vec2(moment*.0023,0.)).r;
    float albedo=clamp((.75*turf.g+.22*turf.r+.04)*3.42,.11,1.72);
    vec3 plain=mix(vec3(.047,.112,.024),vec3(.311,.441,.086),shade);
    plain=mix(plain,mix(vec3(.171,.099,.046),vec3(.657,.391,.097),shade),autumn);
    plain=plain*(albedo*.614+.272+.221*detail.r)*(.74+.46*n.r);
    float steep=1.-smoothstep(.4,.845,gNorm.y+(n.r-.5)*.143);
    vec3 rocky=mix(vec3(.036,.031,.026),vec3(.284,.246,.211),n.r)*(.51+.48*detail.r+.275*detail.g);
    rocky*=.77+.27*texture2D(grit,pp*.332+gPos.y*.05).r;
    vec3 tint=mix(plain,rocky,max(vPlants.z*.73,steep));
    tint=mix(tint,vec3(.397,.277,.153)*(.62+.64*detail.r),vPlants.y);
    tint=mix(tint,vec3(.218,.186,.133)*(.23+1.36*detail.r),vPlants.w);
    float snowOnGround=ice*smoothstep(.25,.77,gNorm.y+n.r*.26-.03-detail.b*.11);
    vec3 snowy=mix(vec3(.48,.612,.787), vec3(.95,.973,1.), .36*shade+.33*n.r+.25*detail.g);
    tint=mix(tint,snowy,snowOnGround*(1.-vPlants.w*.71));
    float bank=1.-smoothstep(-4.42,-4.01,gPos.y+detail.r*.315);
    tint=mix(tint,vec3(.16,.128,.091)*(.74+.31*detail.g),bank);
    diffuseColor.rgb=tint*(.79+.32*canopy)*(1.-wet*.24);
  `)},i}var Ju=[];for(let i=-168;i<83;i+=i>38||i<-88?3:i<-30?1.5:qe(i)>21?1:.5)Ju.push(i);function $v(i,e,t,n){let s=new Tt,r=Ju.length,a=(t-e)*2+1,o=new Float32Array(a*r*3),c=new Float32Array(a*r*4),l=[];for(let d=0;d<a;d++){let u=e+d/2,f=i.z(u),g=i.gapEdge(u);for(let _=0;_<r;_++){let m=d*r+_,p=Ju[_],v=i.contour(u,p),S=p+f,M=qe(p);o[m*3]=-u,o[m*3+1]=v,o[m*3+2]=S;let w=Gt(u*.522,S*.544)-.51,b=Gt(.128*u,.133*S)*.36+.7*Gt(.046*u,.065*S)+.298*w,x=qe(p+8.7+$(u*.133)*2.3+Ae(u*.297))+.38*w;c[m*4]=at(0,Lt(1,b*(1-.2*pe(M,13,104)))),c[m*4+1]=(1-pe(x,.451,1.246))*.66*(1-pe(g,-12,0)),c[m*4+2]=at(pe(qe(b-.62),.39,.49)*.54,pe(g+w*2,.64,6)),c[m*4+3]=1-pe(M+w*.5,1.719,2.52),d&&_&&l.push(m-1,m-r,m-r-1,m-1,m,m-r)}}s.setAttribute("position",new Jt(o,3)),s.setAttribute("biome",new Jt(c,4)),s.setIndex(l),s.computeVertexNormals();let h=new At(s,Yv());h.receiveShadow=!0,n.add(h)}var Zv=new Qi,Jv=new vi(1,1,1),Kv=new si({color:8811878,metalness:.59,roughness:.39,side:mn}),jv=new si({color:12567232,metalness:.7,roughness:.32,side:mn}),Yp=new Qi({color:7824473,side:mn});Yp.onBeforeCompile=i=>{i.uniforms.gravel={value:Nn()},i.fragmentShader=`uniform sampler2D gravel; varying vec2 rocks;
`+i.fragmentShader.replace("#include <color_fragment>",`
   vec3 v=texture2D(gravel,rocks*.28).rgb;
   diffuseColor.rgb*=.37+.41*v.g+.45*v.r+.27*v.b;
 `),i.vertexShader=`varying vec2 rocks;
`+i.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
rocks=position.xz+position.y*.77;`)};function Qv(i,e,t,n){let s=[[],[],[]],r=[[],[],[]],a=[],o=Dt(e+21);function c(d,u,f,g,_,m,p){let v=s[d],S=v.length/3,M=i.z(u),w=i.path(u),b=i.z(u+.5)-i.z(u-.5);for(let[x,y]of[[-_,-m],[-_,0],[_,0],[_,-m]]){let E=f+x;v.push(-u+E*b,w+g+y,M+E);let T=v.length/3-1;p&&T!==S&&r[d].push(T-5,T-4,T,T-5,T,T-1)}}function l(d){return i.gapEdge(d)<2.93&&i.path(d)>Et-.88}let h=!1;for(let d=0;d<=(t-e)*3;d++){let u=e+d/3;if(!l(u)){h=!1;continue}c(0,u,0,-.208,1.911,.32,h),h=!0}for(let d of[-1,1]){h=!1;for(let u=0;u<=(t-e)*3;u++){let f=e+u/3;if(!l(f)){h=!1;continue}c(1,f,1.286*d,-.042,.064,.109,h),c(2,f,1.286*d,0,.089,.06,h),h=!0}}for(let d=0;d<(t-e)/.75;d++){let u=e+d*.75;if(!l(u))continue;let f=En(i.z(u+.5)-i.z(u-.5),1),g=-En(i.path(u+.5)-i.path(u-.5),1);a.push([-u,i.path(u)-.198,i.z(u),.301,.115,3.314,f,0,g,[6439987,5585454,5453353,9530190][o()*4|0]]);for(let _ of[-1,1]){let m=1.433*_;a.push([-u+m*f,i.path(u)-.112,i.z(u)+m,.162,.079,.14,f,0,g,3811618])}}Js(Jv,Zv,a,n,!0);for(let d=0;d<3;d++){if(!s[d].length)continue;let u=new Tt;u.setAttribute("position",new Ke(s[d],3)),u.setIndex(r[d]),u.computeVertexNormals();let f=new At(u,[Yp,Kv,jv][d]);f.receiveShadow=!0,f.castShadow=!0,n.add(f)}}function $p(i,e){let t=[];for(let n=-3*Es;n<i.end+Es*3;n+=Es){let s=je(e);t.push({root:s,center:n+Es*.5,a:n,b:n+Es}),$v(i,n,n+Es,s),Qv(i,n,n+Es,s)}return{plots:t,update(n,s){qp.value=s;for(let r of t)r.root.visible=qe(r.center-n)<184}}}var go=new In(1,1);function Zp(i,e,t){let n=new _s,s=new ni(new Float32Array(e*4),4),r=new ni(new Float32Array(e*4),4);s.setUsage(Lc),r.setUsage(Lc),n.setIndex(go.index),n.setAttribute("uv",go.attributes.uv),n.setAttribute("position",go.attributes.position),n.setAttribute("origin",s),n.setAttribute("data",r),n.instanceCount=e;let a={value:0},o=new Kt({uniforms:{grit:{value:Nn()},night:xn,dusk:a,t:Zn,cloud:zn},defines:t?{MIST:1}:{},depthWrite:!1,transparent:!0,vertexShader:`
   attribute vec4 origin,data;
   varying vec2 v;
   varying float az,alpha,seed,kind;
   void main(){
     alpha=data.x;kind=data.y;az=data.z;seed=data.w;v=position.xy*2.;
     vec2 d=position.xy*origin.w;
     #ifdef MIST
       d.y*=az;
     #endif
     vec4 p=viewMatrix*vec4(origin.xyz,1.);
     p.xy+=d;
     gl_Position=projectionMatrix*p;
   }`,fragmentShader:`
   varying vec2 v;
   varying float az,alpha,seed,kind;
   uniform sampler2D grit;
   uniform float t,night,dusk,cloud;
   void main(){
      float r=dot(v,v);
      if(r>1.||alpha<.0003)discard;
      #ifdef MIST
       vec2 p=.32*v+vec2(seed-t*.0021,seed*.31);
       float n=.6*texture2D(grit,p).r+.387*texture2D(grit,p*1.75+.003*t).r;
       float m=smoothstep(.06,.97,(1.-r)*(.41+.77*n)+.18*n);
       vec3 tint=mix(vec3(.804,.878,.958),vec3(.991,.656,.587),dusk);
       tint=mix(tint,vec3(.138,.167,.306),night);
       tint*=.906+.154*n-.077*v.y;
       gl_FragColor=vec4(tint*(1.-cloud*.29),alpha*m*(1.-smoothstep(.58,1.,r)));
      #else
       vec2 uv=vec2(v.x*cos(az)-v.y*sin(az),v.x*sin(az)+v.y*cos(az));
       vec2 p=uv*.297+vec2(seed,seed*.35-t*.021);
       vec3 n=texture2D(grit,p).rgb;
       vec3 k=texture2D(grit,vec2(.763,.188)*seed+uv*.51+vec2(t*.031,.32*t*.121)).rgb;
       float fbm=n.r*.482+k.r*.317+texture2D(grit,p*3.253+.141*k.r).r*.201;
       float mask=clamp((1.-r)*1.06+fbm*.911-.672,0.,1.);
       float strength=smoothstep(.0,.72,mask)*(1.-smoothstep(.54,1.,r));
       float tone=clamp((fbm-.365)*1.21+.63*v.y-.22*v.x+.299*r,0.,1.);
       vec3 color=mix(vec3(.019,.016,.023),vec3(.157,.132,.128),tone);
       color=mix(color,mix(vec3(.373,.446,.513),vec3(1.03,.956,.912),tone),kind);
       color*=mix(vec3(1.),vec3(1.196,.719,.592),dusk);
       color*=mix(vec3(1.),vec3(.227,.318,.533),night);
       color*=1.-cloud*.25;
       gl_FragColor=vec4(color,strength*alpha*(.647+.654*fbm));
      #endif
   }`}),c=new At(n,o);return c.frustumCulled=!1,c.renderOrder=t?2:4,i.add(c),{center:s,prop:r,mesh:c,glow:a,flush(l=e){s.needsUpdate=!0,r.needsUpdate=!0,n.instanceCount=l}}}function ey(i,e){let t=[],n=Dt(23415),s=[...e.smokeSpots,je(e.root,-3.63,1.179,1.742),je(e.root,-3.63,1.179,-1.742),je(e.body,-1.64,7.04,.04)],r=s.map(l=>new _t),a=-20,o=0;for(let l=0;l<6;l++){let h=[50,49,44,20,12,29][l];for(let d=0;d<h;d++){let u=[2.76,3.33,3.64,1.03,1.12,1.61][l];t.push({k:l,life:u,phase:(d+n()*.93)/h*u,origin:new _t,seed:n()*7.5,born:-999,spr:n()-.48,var:n(),rpm:n()-.5})}}let c=Zp(i,t.length,!1);return function(h,d,u){let f=h.time,g=h.distance,_=f<a||f-a>.244||qe(o-g)>2.8;for(let v=0;v<r.length;v++)s[v].getWorldPosition(r[v]);let m=0;c.glow.value=h.dusk;let p=Ve(h.speed??4,0,10);for(let v of t){let{life:S,seed:M,phase:w,k:b,origin:x,rpm:y,spr:E,var:T}=v,A=Pp(f+w,S),I=A/S,N=f-A;if((_||Math.abs(N-v.born)>.1)&&(v.born=N,x.copy(r[b]),x.x+=A*p,v.amplitude=b===5?h.kick||0:b===3||b===4?1-at(d,u):1),v.amplitude<.01)continue;let P=1.23+u*.82,O=x.x,G=x.y,U=x.z,ne=$(M+A*2.7)*E*A,q,W,L,k,ie,V;if(b<3){let ee=b===0?1:.79;q=A*(P+E*.22)+.372*ne,W=ee*(1-Math.exp(-.58*A))*6.62+A*(.47+.62*E)+.361*ne,L=E*A*.695-.287*A+.16*$(A*2.65+M)*A,k=(b===0?1.38:.858)+(.992+.961*T)*Math.pow(A,.953),ie=(1-pe(I,.08,.99))*(b===0?.301:.36)*(.72+.48*T)*(.761+.226*Ae(N*10.15)),V=b===0?.647+.296*T:.005+.035*T}else b<5?(q=A*1.107+ne*.493,W=A*.722+.1*$(M)+E*.47,L=(b===4?-1:1)*A*(.856+.601*T),k=.37+A*(1.51+T*1.53),ie=(1-I)*(.267+.143*$(N*7.57))*pe(p,0,1.95),V=.923):(q=-.114+ne*.392,W=A*4.616+E*A,L=A*E,k=.27+A*2.215,ie=(1-I)*.53,V=1);c.center.setXYZW(m,O+q,G+W,U+L,k),c.prop.setXYZW(m,ie*v.amplitude,V,M+y*A*1.76,M),m++}c.flush(m),o=g,a=f}}function ty(i){let e=Zp(i,100,!0),t,n=[];return function(r,a){if(t!==a){t=a,n=[];let l=Dt(a.index+421);for(let h=-118;h<a.end+178;h+=13.61)for(let d=0;d<2;d++){let u=d?-90-l()*65:-140-l()*24;n.push({x:-h+l()*6,y:d?-.58+4.53*l():4.8+6.6*l(),z:u,s:d?32+34*l():58+l()*38,h:.159+l()*.14,a:d?.21+l()*.19:.3+l()*.32,k:l()*9})}for(let h of a.slides)if(h.kind===2)for(let d=0;d<63;d++){let u=34-l()*129,f=-h.start-4-l()*(h.len-8);n.push({x:f,y:u>0?-2.1+l()*8.88:-6.36+l()*12.1,z:u,s:17+l()*35,a:.57+l()*.33,k:l()*5,h:.269+.267*l(),rift:!0})}}e.glow.value=r.dusk;let o=a.gapEdge(r.distance),c=0;for(let l of n){let h=l.rift?69:159,d=qe(r.distance+l.x);if(d>h||c>=100)continue;let u=Math.sin(r.time*.081+l.k)*2.79,f=l.a*(1-pe(d,h-24,h));l.rift&&l.z>-5&&(f*=pe(o,2,24)),!(f<.005)&&(e.center.setXYZW(c,l.x+u,l.y+.418*$(r.time*.34+l.k),l.z,l.s),e.prop.setXYZW(c,f,.779,l.h,l.k),c++)}e.flush(c)}}function ny(i){let e=new _s,t=Dt(3231),n=[];for(let a=0;a<2880;a++)n.push(t(),t(),t(),t());e.setAttribute("spectrum",new ni(new Float32Array(n),4)),e.setIndex(go.index),e.setAttribute("position",go.attributes.position),e.instanceCount=2880;let s=new Kt({depthWrite:!1,transparent:!0,uniforms:{t:Zn,night:xn,ice:oi,water:zn,travel:{value:0},range:{value:1}},vertexShader:`
   uniform float t,ice,water,travel,range;
   attribute vec4 spectrum;
   varying vec2 v;varying float alpha,flurry,lit;
   void main(){
     float phase=spectrum.w;
     float a=spectrum.z;
     v=position.xy*2.;
     float d=8.+a*(range*1.53-8.);
     float width=2.2*d/projectionMatrix[0][0];
     float height=2.25*d/projectionMatrix[1][1];
     float snow=step(water,ice);
     flurry=snow;
     float u=t*(.881+.392*phase);
     float x=travel*.86+u*mix(4.76,1.367,snow)+snow*1.57*sin(u*1.26+phase*121.);
     float y=-u*mix(31.,2.217,snow)+snow*.37*sin(phase*415.+u*3.1);
     vec2 loc=(fract(spectrum.xy+vec2(x/width,y/height))-.5)*vec2(width,height);
     float size=(.041+.079*pow(phase,4.))*(.34+.51*min(1.,d/range));
     vec2 q=vec2(position.x*mix(.027,size,snow),position.y*mix(.525+phase*.323,size,snow));
     q.x-=q.y*.151;
     alpha=mix(.224,.851,snow)*max(water,ice)*(.37+.63*phase)*smoothstep(.03,.311,a);
     lit=phase;
     gl_Position=projectionMatrix*vec4(loc+q,-d,1.);
   }`,fragmentShader:`
   uniform float night;
   varying vec2 v;varying float alpha,flurry,lit;
   void main(){
      float a=(1.-smoothstep(.21,1.,dot(v,v)))*alpha;
      gl_FragColor=vec4(vec3(.873,.967,1.)*(.93-.33*night+.14*lit),a);
   }`}),r=new At(e,s);return r.frustumCulled=!1,r.renderOrder=8,i.add(r),(a,o)=>{r.visible=a.rain>.035||a.snow>.035,s.uniforms.range.value=o,s.uniforms.travel.value=a.distance}}function Jp(i,e){let t=ey(i,e),n=ty(i),s=ny(i);return function(a,o,c,l,h){e.root.updateMatrixWorld(!0),t(a,c,l),n(a,o),s(a,h)}}var $t=Ce(7421986,.04,.68,0,1),ns=Ce(4925980,.01,.79,0,1),Qu=Ce(9720631,.02,.7,0,1),_o=Ce(14798506,.04,.88,0,2),Zr=Ce(9077112,.05,.81,0,2),iy=Ce(5593448,.06,.73,0,2),sy=Ce(10694946,.11,.68,0,2),ry=Ce(11954492,.06,.71,0,2),Jr=Ce(3237986,.3,.52,0,2),Qp=Ce(14930081,.03,.88),hi=Ce(14260545,.71,.286),is=Ce(10510899,.55,.36),ed=Ce(3684676,.54,.4),vo=Ce(16760929,.06,.29,-2.71),xo=Ce(11489826,.31,.175,1.941),em=Ce(3360597,.27,.22,.536),Rs=Ce(11413537,.18,.62),tm=Ce(1920352,.19,.56),Ku=new Map;function Oi(i,e){if(!Ku.has(i)){let t=new Yt;e(t);let n=t.geo();n.userData.keep=!0,Ku.set(i,n)}return Ku.get(i)}function Yc(i,e,t,n,s,r,a){i.box(ns,e,t,n,s+.161,r+.117,.11),i.box(a,e,t,n+.047,s,r,.046),i.box($t,e,t,n+.088,.046,r,.043),i.box($t,e,t+.121*r,n+.088,s,.043,.051),i.box(Qu,e,t-r*.49,n+.114,s+.214,.088,.269)}function ju(i){return Oi("croft"+i,e=>{let t=i===2?$t:_o,n=[sy,ry,Jr][i],s=Dt(i+38);e.box(Zr,0,-.457,0,4.864,1.336,3.619),e.box(t,0,1.252,0,4.691,2.271,3.481);for(let r of vt)e.at(0,0,0,()=>{e.box($t,0,.262,1.739,4.741,.183,.131),e.box($t,0,2.153,1.739,4.778,.168,.211);for(let a of[-2.292,-.582,.568,2.292])e.box(ns,a,1.221,1.768,.132,2.256,.134);for(let a of vt){Yc(e,1.39*a,1.274,1.812,.699,1.023,r*a<0?xo:em);for(let o of vt)e.box(i===0?Jr:Rs,1.39*a+.531*o,1.276,1.795,.187,1.14,.127)}e.box($t,0,1.141,1.793,1.073,1.991,.121),e.box(ns,0,1.013,1.871,.74,1.818,.07),e.box(xo,0,1.523,1.922,.331,.408,.028),e.box(hi,.237,1.08,1.926,.067,.061,.078),e.box($t,0,2.037,1.952,1.29,.125,.632,.121);for(let a=0;a<3;a++)e.box(Zr,0,.091-a*.158,2.041+a*.294,1.181,.22,.33);e.at(2.337,0,0,()=>{e.panel(t,[[-1.74,2.305,0],[1.74,2.305,0],[0,3.978,0]],!0);for(let a of vt)e.box(ns,a*.921,3.09,.091,2.71,.18,.177,0,0,-a*.743),Yc(e,a*.795,1.218,.093,.628,.96,xo);e.box($t,0,2.285,.035,3.513,.188,.119),Yc(e,0,2.892,.071,.516,.657,xo)},0,jt),e.at(0,3.082,1.034,()=>{e.box($t,0,0,0,5.534,.114,2.951);for(let a=0;a<8;a++){let o=a%2?12:13;for(let c=0;c<o;c++){let l=5.501/o;e.box(Un(n,.532+.821*s()),-2.75+(c+.5)*l,.076,(a-3.51)*.352,l-.008,.087,.414,.081)}}e.box(ns,0,.002,1.488,5.623,.165,.116)},.736)},0,r===1?0:tt);e.cyl(n,0,4.139,0,.134,5.669,"x",8),e.box($t,1.431,3.678,.74,.539,1.562,.603),e.box(iy,1.431,4.48,.74,.754,.148,.691),e.cyl(ns,1.431,4.674,.74,.176,.372,"y",8),e.cyl(ed,1.431,4.899,.74,.234,.095,"y",8),e.box(ns,-1.967,2.271,2.115,.065,.694,.072),e.box(vo,-1.967,1.929,2.115,.161,.248,.161)})}function Kp(){return Oi("mill",i=>{i.cone(Zr,0,-.194,0,2.23,2.428,2.123,"y",12),i.cone(_o,0,3.236,0,1.458,2.355,5.787,"y",12);for(let e=0;e<12;e++)i.at(0,0,0,()=>{i.line($t,[.569,.421,2.249],[.399,6.18,1.363],.102,6),Yc(i,0,e%2?4.971:2.71,e%2?1.689:2.011,.46,.91,e%3?xo:em),i.line(ns,[-.671,4.279,2.508],[.672,4.279,2.508],.046),i.cyl($t,.671,3.911,2.508,.065,.787,"y",6),i.line($t,[0,3.641,2.524],[0,2.78,1.884],.088,5)},0,e*Ft/12);for(let[e,t]of[[.68,2.356],[3.625,2.613],[5.89,1.719],[6.179,1.981]])i.cyl($t,0,e,0,t,.18,"y",12);i.cone(Jr,0,7.433,0,.079,2.019,2.741,"y",16);for(let e=0;e<8;e++){let t=Ft*e/8;i.line(is,[.086*Ae(t),8.792,.086*$(t)],[2.021*Ae(t),6.092,2.021*$(t)],.04,6)}i.cyl(hi,0,9.16,0,.066,.853,"y",8),i.ball(is,0,9.555,0,.155),i.panel(Rs,[[0,9.508,0],[1.965,9.172,0],[0,8.948,0]],!0),i.cyl($t,0,5.66,2.42,.26,2.1,"z",10),i.cyl(is,0,5.66,3.343,.433,.264,"z",12)})}function jp(){return Oi("sails",i=>{for(let e=0;e<4;e++)i.at(0,0,0,()=>{i.cyl($t,0,2.57,0,.084,5.147,"y",7),i.cyl(Qu,-.957,3.287,.158,.044,3.621,"y",5);for(let t=0;t<8;t++){let n=1.313+.489*t;i.line(ns,[.126,n,0],[-1.156,n,.184],.041,5),i.box(t===7?Rs:Qp,-.54,n+.212,.099,.923,.427,.043,.008,.188)}},0,0,jt*e);i.cyl(is,0,0,.147,.36,.266,"z",12),i.ball(hi,0,0,.276,.185)})}function ay(){return Oi("bell",i=>{i.cyl(tm,0,.03,0,.97,.53,"y",12),i.cone(Rs,0,.399,0,.46,.901,.384,"y",12),i.cyl(hi,0,.557,0,.573,.151,"y",12);for(let e=0;e<4;e++){let t=e*jt;i.line(is,[Ae(t)*.494,.539,$(t)*.494],[Ae(t)*.304,1.957,$(t)*.304],.064)}i.cyl(ed,0,1.927,0,.699,.146,"y",10),i.cone(Jr,0,2.236,0,.164,.704,.501,"y",10),i.cyl(hi,0,2.249,0,.054,1.144,"y",6),i.ball(vo,0,1.438,0,.201,.319,.201),i.ball(hi,0,2.833,0,.106),i.panel(Rs,[[0,2.743,0],[1.014,2.612,0],[0,2.381,0]],!0)})}function oy(){return Oi("lamb",i=>{let e=Ce(4205864),t=Ce(15721414);i.ball(t,0,.703,0,.726,.41,.37,11);for(let n=0;n<5;n++)i.ball(Un(t,1+n*.024),-.491+.247*n,.76-.024*qe(2-n),0,.294,.387,.389,7);i.ball(t,.687,.704,0,.149,.195,.142,6),i.ball(e,-.721,.653,0,.212,.253,.189,9),i.ball(t,-.619,.896,0,.227,.159,.226,7);for(let n of vt){i.ball(e,-.657,.829,n*.226,.117,.063,.126,6),i.ball(_o,-.817,.717,n*.167,.039,.034,.023,5);for(let s of vt)i.cyl(e,n*.348,.216,.171*s,.06,.512,"y",5)}})}function ly(){return Oi("lighthouse",i=>{i.cone(Zr,0,-1.65,0,2.367,3.19,5.166,"y",10);for(let e=0;e<5;e++)i.cone(e%2?Rs:_o,0,1.81+e*1.645,0,1.925-.214*e,2.139-.214*e,1.645,"y",12);i.cyl(ed,0,9.272,0,1.697,.243,"y",16);for(let e=0;e<8;e++){let t=e*Ft/8;i.cyl($t,1.03*Ae(t),10.071,1.03*$(t),.059,1.641,"y",6),i.cyl(is,1.55*Ae(t),9.772,1.55*$(t),.042,.973,"y",6)}i.ring(is,0,10.235,0,1.572,.04,"y",16,5),i.cyl(vo,0,10.041,0,.944,1.164,"y",16),i.cone(Jr,0,11.552,0,.091,1.632,1.659,"y",12),i.cyl(is,0,12.64,0,.065,1.126,"y",8),i.ball(hi,0,13.258,0,.211)})}function cy(){return Oi("gondola",i=>{i.ball(_o,0,4.719,0,2.414,3.114,2.414,21);for(let e=0;e<16;e++){let t=e*Ft/16,n=(s,r)=>{let a=Pt(.028,2.942,s),o=$(a)*2.648;return[o*Ae(r),4.719+3.304*Ae(a),o*$(r)]};for(let s=0;s<13;s++){let r=s/13,a=(s+1)/13,o=t+Ft/16,c=s<2||s>10?tm:s===3||s===10?hi:e%2?Rs:Qp;i.panel(c,[n(r,t),n(r,o),n(a,o),n(a,t)],!0)}e%2===0&&i.line($t,n(.721,t),[.6*Ae(t),.037,.6*$(t)],.028,5)}i.cone($t,0,-.121,0,.739,.554,.702,"y",8),i.cyl(hi,0,.253,0,.764,.137,"y",8),i.cyl(hi,0,8.252,0,.047,.858,"y",6),i.panel(Rs,[[0,8.725,0],[2.021,8.427,0],[0,8.12,0]],!0),i.ball(vo,0,1.453,0,.226,.439,.226)})}function hy(){return Oi("islet",i=>{let e=Dt(1017);i.cone(Zr,0,-3.584,0,4.73,.88,6.576,"y",12),i.cyl(6258734,0,-.39,0,4.76,.489,"y",13);for(let t=0;t<25;t++){let n=Ft*t/25+.084*e(),s=4.16+e()*.671,r=e()*6+1.75,a=Ae(n)*s,o=$(n)*s;i.cone(Un(Zr,.59+e()*.48),a*.849,-r*.51,o*.849,.818,.127,r,"y",5),i.ball(7442502,a,-.231,o,.814,.44,.656,6),t%3===0&&(i.line(hi,[a*.849,-r,o*.849],[a*.849,-r-1.663,o*.849],.043,5),i.ball(vo,a*.849,-r-1.682,o*.849,.158))}for(let t=0;t<13;t++){let n=Ft*t/13,s=3.741+e()*.536,r=1.221+e()*2.81;i.cyl($t,Ae(n)*s,r*.249,$(n)*s,.111,r*.52,"y",6);for(let a=0;a<4;a++){let o=(.454+r*.052)*(.955-a*.111);i.cone(Un(t%3===0?Jr:3559737,.8+a*.071),Ae(n)*s,r*(.367+a*.162),$(n)*s,.026,o,r*(.493-a*.012),"y",7)}}for(let t=0;t<2;t++)i.ring(t===0?is:hi,0,-2.1-t*.59,0,5.444+t*.431,.121,"y",32,6)})}var uy=new Xt;function kn(i,e,t,n=!0){return Js(e,Yu(),t,i,n)}function dy(i,e){let t=Oi("fence",s=>{s.cyl($t,0,.553,0,.091,1.746,"y",6),s.cone(Qu,0,1.497,0,.035,.092,.133,"y",6)}),n=Oi("fence-rails",s=>{for(let r of[.61,1.05])s.box($t,-.5,r,0,1.044,.093,.081)});for(let s of e){let{p:r,posts:a,bars:o}=s;a.length&&(kn(r.root,t,a),kn(r.root,n,o))}}function nm(i,e){let t=e.map(g=>({p:g,places:[[],[],[]],wheels:[],mills:[],birds:[],herd:[],posts:[],bars:[],floaty:[],swimmers:[],light:[]})),n=g=>t.find(({p:_})=>_.a<=g&&_.b>g)||t[0],s=[],r=Dt(i.key+7554);function a(g,_,m,p){let v=i.contour(g,_);if(v<Et-.48||i.gapEdge(g)>2.6)return;let S=Math.max(v,i.contour(g+m,_+.83*m)-.217*m,i.contour(g-m,_-.9*m)-.247*m);return[-g,S,i.z(g)+_,m,m,m,p]}function o(g,_,m,p){let v=a(g,_,p,(r()-.5)*1.131);v&&(n(g).places[m].push(v),s.push({s:g,d:_,r:p*3.94}))}function c(g,_,m){let p=a(g,_,m,-.48+.287*r());if(!p)return;let v=n(g);v.mills.push(p);let[S,M,w,,,,b]=p;v.wheels.push([S+3.451*m*$(b),M+5.66*m,w+3.451*m*Ae(b),m,m,m,b]),s.push({s:g,d:_,r:m*5.361})}function l(g,_,m){let p=null;for(let v=0;v<_;v++){let S=g+v*2.274,M=a(S,m+.37*$(S*.213),.758,0);if(!M){p=null;continue}M[1]=i.contour(S,M[2]-i.z(S));let w=n(S);if(p){let[b,x,y]=p,E=b-M[0],T=M[2]-y,A=x-M[1];qe(A)<1.086&&w.bars.push([b,x,y,Math.hypot(E,A,T),.741,1,En(T,E),0,En(A,Math.hypot(E,T))])}w.posts.push(M),p=M}}function h(g,_,m){for(let p=0;p<m;p++){let v=g+.26*r()+Math.floor(p*.5)*2.128,S=_+1.53*(p%2)+r()*.73,M=.472+.164*r(),w=a(v,S,M,Ft*r());w&&(w[1]=i.contour(v,S),n(v).herd.push(w),s.push({s:v,d:S,r:.612}))}}for(let g of i.tiles){let _=g.start,m=g.end;if(g.kind===0)if(g.index===0)o(_+8,-13.616,0,.816),o(_+13.96,-15.767,1,.63),o(_+2,-18.986,0,.698),c(_+21,-14.8,.912),l(_+3.7,13,-6.71),l(_+4.3,9,11.506),h(_+7,8.056,10),o(_+38.67,-13.03,2,.685),o(_+34.55,-10.491,0,.719);else{let p=.67+.25*r(),v=_+14,S=-12.44-r()*6;c(v-3.7,S-1,p);for(let M=0;M<4;M++)o(v+4.839+M*5.03,S-4.87*r(),r()*2|0,.563+.218*r());l(_+11,11,-6.1),l(_+7+10*r(),14,7.48+5*r()),h(_+12,5.27,9),o(m-11.511,-10.27,0,.829)}if(g.kind===1){for(let M of[_+19.3,m-16.1]){let w=-M,b=i.z(M);n(M).swimmers.push([w,Et,b-5.147,1.13],[w,Et,b+5.549,.794])}for(let M=0;M<3;M++){let w=_+33.065+M*16.64;n(w).swimmers.push([-w,Et,i.z(w)-(11.61+4.249*r()),.758+.26*r()])}let p=_+.45*g.len+2.164,v=-32;for(let M=0;M<23&&!(i.contour(p,v)>Et-.8);M++)v-=1.59;let S=a(p,v,.883,0)||[-p,Et-.153,i.z(p)+v,.927];S[1]>Et+1.2&&(S[1]-=1),n(p).light.push(S),s.push({s:p,d:v,r:6.315});for(let M=0;M<3;M++)o(p+5.836+M*4.3,v-1.51*r(),M%2,.54+.09*r())}if(g.kind===2){for(let p=0;p<3;p++){let v=_+21.7+p*.341*g.len,S=15.533+3.12*$(v*.061)+r()*4.28,M=p===1?.913:.589,w=-(p===1?32.563:23.14)-r()*15.1;n(v).floaty.push({x:-v,y:S,z:i.z(v)+w,k:M,type:p===1?"mill":p%2===0?"hut":"spire"})}for(let p=0;p<1;p++){let v=_+13+p*.361*g.len;n(v).birds.push([-v,21.65+r()*9.42,i.z(v)-18-r()*20,.437+.452*r()])}}}dy(i,t);for(let g of t){let{p:_,places:m,mills:p,wheels:v,herd:S,birds:M,swimmers:w,floaty:b}=g,x=_.root;for(let y=0;y<m.length;y++)kn(x,ju(y),m[y]);kn(x,Kp(),p),g.wind=kn(x,jp(),v),kn(x,ly(),g.light),g.flock=kn(x,oy(),S),g.buoy=kn(x,ay(),w),g.sky=kn(x,cy(),M,!1);for(let y of b){let{x:E,y:T,z:A,k:I,type:N}=y,P=y.root=je(x,E,T,A);P.scale.setScalar(I),kn(P,hy(),[[0,0,0,1]],!1),N==="mill"?(kn(P,Kp(),[[0,-.027,0,.842]],!1),y.rotor=kn(P,jp(),[[0,4.766,2.948,.842]],!1)):(kn(P,ju(0),[[.81,-.052,.583,1,1,1,-.307]],!1),kn(P,ju(2),[[-1.339,-.071,-1.291,.64,.64,.64,.218]],!1))}}let d=uy;function u(g,_,m,p,v,S,M=0,w=0,b=0){d.position.set(m,p,v),d.scale.setScalar(S),d.rotation.set(w,M,b,"YXZ"),d.updateMatrix(),g.setMatrixAt(_,d.matrix)}function f(g,_){for(let m of t){if(qe(m.p.center-g)>106)continue;let{wheels:p,wind:v,flock:S,herd:M,swimmers:w,buoy:b,birds:x,sky:y,floaty:E}=m;v&&(p.forEach(([T,A,I,N,,,P],O)=>u(v,O,T,A,I,N,P,0,_*.47+T)),v.instanceMatrix.needsUpdate=!0),S&&(M.forEach(([T,A,I,N,,,P],O)=>{let G=1.351*T+_*(.841+.217*(O%3));u(S,O,T+.134*$(G),A,I,N,P+.25*$(G),0,.17+.159*Ae(G))}),S.instanceMatrix.needsUpdate=!0),b&&(w.forEach(([T,A,I,N],P)=>u(b,P,T,A+.113*$(1.923*_+I),I,N,.457*$(I+_),.104*Ae(_*2.84+T),.118*$(_*2.112+T))),b.instanceMatrix.needsUpdate=!0),y&&(x.forEach(([T,A,I,N],P)=>u(y,P,T+2.334*$(_*.09+T),A+1.562*$(_*.37+T),I,N,.1*$(_*.329+I),0,.043*$(_*.61+P))),y.instanceMatrix.needsUpdate=!0);for(let T of E)T.root.position.y=T.y+.613*$(_*.295+T.x),T.root.rotation.z=.019*$(_*.196+T.z),T.rotor&&(u(T.rotor,0,0,4.766,2.948,.842,0,0,.619*_),T.rotor.instanceMatrix.needsUpdate=!0)}}return{occupied:s,tick:f}}var td=Ce(16760159,.71,.267),fy=Ce(1532010,.32,.371),$c=Ce(16766843,.49,.24,-1.236),im=Ce(7355165,.46,.43),py=Ce(16763745,.13,.23,-3.26),my=Ce(10957344,.17,.385);function gy(i){let e=je(i),t=new Yt,n=[[.402,-.179],[.42,-.087],[.329,.026],[.278,.314],[.238,.397],[.097,.469],[0,.485]];t.lathe(td,0,0,0,n,"y",24),t.ring($c,0,-.072,0,.407,.046,"y",24,7),t.ring(im,0,.146,0,.312,.04,"y",23),t.ring($c,0,.228,0,.299,.021,"y",23),t.cyl(fy,0,-.156,0,.395,.063,"y",20),t.ring(td,0,.58,0,.123,.039,"z",16,5),t.cyl(im,0,-.317,0,.037,.352,"y",6),t.ball(py,0,-.466,0,.163,.192,.163,12),t.panel(my,[[-.114,-.57,0],[.086,-.57,0],[.084,-.983,0],[0,-.923,0],[-.14,-1.029,0]],!0);for(let s of vt){for(let r=0;r<3;r++){let a=(.97-r*.117)*s,o=.576-r*.226;t.panel(r===1?$c:td,[[.19*s,.227-r*.076,0],[a-.11*s,o-.168,0],[a,o+.065,0],[.367*s,.392-r*.108,0]],!0)}t.cyl($c,0,.194,s*.292,.128,.061,"z",6)}return t.done(e,"\u9010\u98CE\u94C3",!1),e}function Zc(i,e,t,n,s=.99,r=!0){let a=new Ji(new Ci({map:e,color:n,opacity:s,transparent:!0,depthWrite:!1,blending:r?Bn:ys}));return i.add(a),a.scale.setScalar(t),a.renderOrder=11,a}function xy(i,e){let t=Zs(320,320,(r,a,o)=>{r.translate(a/2,o/2),r.lineCap="round";function c(l,h,d,u,f){r.beginPath(),r.arc(0,0,l,h,d),r.lineWidth=f,r.strokeStyle=u,r.stroke()}c(103,0,Ft,"#77412ad6",13),c(103,0,Ft,"#fbe7a5",5);for(let l=0;l<4;l++)c(119,.113,jt-.113,"#53331ebd",10),c(119,.113,jt-.113,"#ffd277",4),r.beginPath(),r.moveTo(96,0),r.lineTo(124,10),r.lineTo(148,0),r.lineTo(124,-10),r.closePath(),r.lineWidth=3,r.strokeStyle="#7e522b",r.stroke(),r.fillStyle="#fff9b9",r.fill(),r.rotate(jt)}),n=Zc(i,t,3.671,16777215,.89,!1),s=Zc(i,e,6.731,16759607,.59);return{s:n,aura:s}}function _y(){return Zs(128,128,(i,e,t)=>{i.translate(64,64);for(let n=0;n<4;n++)i.beginPath(),i.moveTo(0,0),i.lineTo(-2,-62),i.quadraticCurveTo(-6,-7,-51,0),i.fillStyle="white",i.fill(),i.rotate(jt)})}var sm=[[[-1.6,1.35,-2.15,.99,-1.91,.612,-1.512,.725,-1.306,.212,-1.21,-.433,-1.43,-1.49,-1.211,-1.598,-.872,-.665,-.516,-.422,.423,-.53,.972,-.349,1.167,-.919,1.535,-1.417,1.708,-1.451,1.344,-.803,1.235,.108,1.735,.446,1.22,.441,.842,.637,-.409,.426,-.917,.644,-1.239,1.363,-1.6,1.35],[-1.54,1.34,-1.84,1.68,-1.752,2.078],[-1.367,1.327,-1.09,1.851,-1.107,2.21],[-1.17,1.694,-.753,1.87,-.523,2.121],[-1.844,1.705,-2.092,1.801],[-.853,-.514,-.796,-1.203,-.977,-1.61],[.721,-.466,.486,-1.108,.58,-1.631],[-1.651,1.04,-1.584,.981]],[[-2.813,.32,-2.52,.708,-1.706,1.081,-.874,1.17,-.003,1.072,.434,1.277,.511,.932,1.393,.328,1.91,.342,2.226,.612,2.066,1.182,1.736,1.42,2.267,1.362,2.567,1.118,2.957,1.319,3.461,1.262,3.046,.835,2.64,.668,2.324,.03,1.39,-.644,.533,-.945,-.36,-1.026,-1.433,-.88,-2.119,-.563,-2.813,.32],[-2.79,.32,-2.111,.134,-1.405,.089],[-1.774,-.005,-1.657,.024],[-.932,-.356,-.557,-1.015,.233,-1.71,.082,-1.119,-.338,-.391],[-2.046,.967,-2.17,1.603,-2.686,1.939],[-2.14,1.586,-1.64,1.963]],[[-2.94,.657,-2.384,.911,-1.949,.751,-1.447,.274,-.428,.646,.381,1.377,1.55,2.04,2.862,2.308,2.125,1.613,2.865,1.754,2.011,1.068,2.681,1.117,1.855,.576,2.027,.433,1.276,.056,.246,-.17,-.483,-.351,.438,-1.038,1.963,-1.437,2.889,-2.088,1.273,-1.832,.482,-1.729,-.814,-1.135,-1.552,-.555,-1.941,.167,-2.066,.388,-2.94,.657],[-1.755,.414,-2.523,1.292,-2.668,1.881,-1.843,1.381,-1.161,.779,-.851,.523],[-1.151,-.741,-1.048,-1.147,-.626,-1.224]],[[-2.389,2.099,-2.142,2.235,-1.553,1.79,-1.052,1.763,-1.166,1.274,-.516,.791,.403,.71,1.141,.376,1.612,-.272,2.248,-.674,2.804,-1.251,2.02,-1.117,1.416,-.748,1.358,-1.507,1.587,-1.816,1.039,-1.869,.92,-1.474,.419,-.693,.165,-.608,-.879,-.626,-1.155,-1.278,-1.214,-1.798,-1.743,-1.805,-1.537,-1.495,-1.517,-.54,-2.025,.205,-1.943,1.151,-2.477,1.872,-2.184,1.797,-2.389,2.099],[-1.979,1.52,-1.827,1.539],[-.812,-.621,-.797,-1.368,-1.003,-1.714],[.949,-.642,.643,-1.513,.362,-1.801,.736,-1.81]]];function vy(i,e,t){let n=je(i),s=new Pr({color:16768921,transparent:!0,depthWrite:!1,blending:Bn}),r=new Ia(new Tt,s),a=new Tt,o=new Ri({map:e,transparent:!0,depthWrite:!1,color:16770724,size:2.15,blending:Bn}),c=new ji(a,o),l=new ji(a,new Ri({map:t,transparent:!0,depthWrite:!1,color:16760154,size:4.71,opacity:.81,blending:Bn}));n.add(r,c,l),r.renderOrder=3,c.renderOrder=5,l.renderOrder=4;let h=-1,d=0;function u(g){let _=[],m=[],p=sm[g];for(let v of p)for(let S=0;S<v.length;S+=2)_.push(v[S],v[S+1],0),S>0&&m.push(v[S],v[S+1],0,v[S-2],v[S-1],0);a.setAttribute("position",new Ke(_,3)),a.computeBoundingSphere(),r.geometry.setAttribute("position",new Ke(m,3)),r.geometry.computeBoundingSphere(),d=_.length/3,h=g}function f(g,_,m,p,v,S,M){if(n.visible=p>.01,!n.visible)return;h!==g&&u(g);let w=.86+.14*$(S*3.223);n.position.copy(_),n.quaternion.copy(m),n.scale.setScalar(v*(1+.018*Ae(S*.937)));let b=Math.ceil(d*p);a.setDrawRange(0,b),r.geometry.setDrawRange(0,Math.ceil((d-sm[g].length)*p)*2),s.opacity=(M?.92:.515)*w,o.size=(M?2.454:1.775)*w,l.material.size=M?6.16:4.42}return{show:f,root:n}}function rm(i){let e=je(i),t=$r(),n=_y(),s=[];for(let E=0;E<3;E++){let T=gy(e),A=Zc(T,t,5.21,16762673,.871),I=Zc(T,n,1.47,16771990);I.position.set(.04,.13,.38),s.push({b:T,aura:A,diamond:I})}let r=je(e),a=xy(r,t),o=vy(e,n,t),c=Dt(992),l=[],h=156,d=new Jt(new Float32Array(h*3),3),u=new Jt(new Float32Array(h*3),3),f=new Tt;f.setAttribute("position",d),f.setAttribute("color",u);let g=new ji(f,new Ri({map:n,vertexColors:!0,size:1.161,depthWrite:!1,transparent:!0,blending:Bn}));g.frustumCulled=!1,g.renderOrder=12,e.add(g);let _=new _t,m=new _t,p=new _t,v=new _t,S=new _t,M=0,w=0;function b(E=30,T=_){for(let A=0;A<E;A++){l.length>=h&&l.shift();let I=c()*Ft,N=2.32+5.87*c();l.push({pos:T.clone(),v:new _t(N*Ae(I),N*$(I),3*c()),age:0,max:.421+c()*.832})}}function x(E){E==="caught"?b():E==="shift"?b(60,S):(E==="answer"||E==="end")&&b(54,o.root.position)}function y(E,T,A,I){let N=E.trip,P=E.time,O=E.distance,G=T.aspect,U=1-pe(G,.652,1.119),ne=Ve(P-M,0,.076);M=P;let q=I*Math.tan(T.fov*tt/360),W=q*G;p.setFromMatrixColumn(T.matrixWorld,0),v.setFromMatrixColumn(T.matrixWorld,1),T.getWorldDirection(m);let L=(ue,le,ge,ze)=>ze.copy(T.position).addScaledVector(m,I*ge).addScaledVector(p,ue*W*ge).addScaledVector(v,le*q*ge);S.set(-5.29,4.162,0),A.body.localToWorld(S);let k=N?.phase==="travel",ie=N&&["reply","listen","awaken","result"].includes(N.phase);if(e.visible=!!N,!N){l.length=0;return}let V=S.clone().project(T),ee=Pt(Ve(V.x-1.943/W,-.642,-.163),-.355,U),Y=Pt(Ve(V.y,-.251,.158),.347,U);L(ee,Y,.871,_);let Z=k&&N.canPlay&&N.beat&&N.near<18;r.visible=!!Z;let X=Ve(q/11.1,.793,1.639)*.862;if(Z){let ue=qe(N.near)<=N.margin;r.scale.setScalar(X*(ue?1.193:1.013)),r.position.copy(_),a.s.material.rotation=P*.42,a.aura.material.opacity=(ue?.72:.316)*(.791+.19*$(P*5.544)),a.s.material.opacity=(ue?1:.787)*pe(18-N.near,0,4)}let Q=0;if(Z)for(let ue=N.chime;ue<Lt(N.chime+3,N.route.beats.length);ue++){let le=N.route.beats[ue],ge=s[Q],ze=le.s-O;if(ze>18||le.part!==N.beat.part)break;let Qe=Ve(ze/15,-.33,1.3),bt=ee-(1-U)*ze/W+Lt(0,ze)*U*.0019-U*.08*$(ze*.468),He=Y+(1-U)*(.416+.048*$(P*2.7+le.id))*$(Qe*tt)*pe(qe(Qe),0,.26)+U*(Qe*.62)*pe(qe(Qe),0,.21);L(bt,He,.864,ge.b.position),ge.b.rotation.set(0,$(P*3.521+ue)*.43,.191*$(P*2+le.id),"YXZ"),ge.b.quaternion.premultiply(T.quaternion),ge.b.scale.setScalar(X*(.995+.094*$(P*3.44+le.id))*pe(18-ze,0,3)),ge.aura.material.opacity=(ze<2.5?.938:.714)+.13*$(P*6+le.id),ge.diamond.material.rotation=P*1.91+le.id,Q++}s.forEach((ue,le)=>ue.b.visible=le<Q);let de=0;if(ie){let ue=N.phase;de=ue==="listen"?.142+.37*(N.spell+1)/N.notes.length:ue==="reply"?.51+.49*N.songIndex/N.notes.length:1;let le=U?.466:.302,ge=Lt(W*.215,q*.201)*(N.route.index===0?1.16:1),ze=L(U?-.048:-.396,le,1.382,m.clone());o.show(N.route.index,ze,T.quaternion,de,ge,P,ue==="awaken"||ue==="result")}else o.root.visible=!1;let he=0;for(let ue=l.length-1;ue>=0;ue--){let le=l[ue];if(le.age+=ne,le.age>le.max){l.splice(ue,1);continue}le.pos.addScaledVector(le.v,ne),le.pos.x-=(O-w)*.65,le.v.y-=7.78*ne;let ge=1-le.age/le.max;d.setXYZ(he,le.pos.x,le.pos.y,le.pos.z),u.setXYZ(he,ge*4.37,ge*2.649,ge*.82),he++}f.setDrawRange(0,he),d.needsUpdate=u.needsUpdate=!0,w=O}return{startFX:x,update:y}}var Jc=Ce(14865325,.14,.44),yo=Ce(16762465,.42,.35,-1.263),nd=Ce(2382693,.286,.36),yy=Ce(9691130,.37,.26,-1.44),Kc=Ce(12551237,.616,.364),Ks=Ce(1577760,.25,.39);function jc(i,e,t,n,s,r=()=>1){for(let a=0;a<t;a++)for(let o=0;o<n;o++){let c=s(a,o),l=s(a+1,o),h=s(a+1,o+1),d=s(a,o+1),u=Un(e,r(a,o));i.panel(u,[c,l,h],!0),i.panel(u,[c,h,d],!0)}}function My(i){let e=je(i),t=new Yt,n=Dt(18642),s=[[-7.341,.284,.041,.103],[-7.2,.243,.621,.81],[-6.92,.207,.952,1.15],[-6.37,.17,1.269,1.464],[-5.36,.118,1.572,1.825],[-4.13,.071,1.746,1.997],[-2.77,0,1.942,2.075],[-1.428,-.042,1.864,1.951],[-.109,-.072,1.691,1.723],[1.11,-.086,1.438,1.382],[2.432,-.114,1.169,1.079],[3.271,-.123,.884,.811],[4.503,-.113,.599,.514],[5.746,-.07,.433,.366],[6.743,.026,.328,.317],[7.551,.118,.219,.218],[7.894,.156,.074,.071]],r=s.length-1,a=44,o=new Tt,c=[],l=[],h=[];function d(x,y,E=0){let[T,A,I,N]=s[x];return[T,A+Ae(y)*(I+E),$(y)*(N+E)]}for(let x=0;x<=r;x++)for(let y=0;y<a;y++){let E=y*Ft/a,T=Ae(E),A=x*a+y,I=d(x,E),N=new bs(2116188).lerp(new bs(1322573),.59+.383*T),P=pe(-T+.092*$(x*.754+E*3),.213,.362),O=N.lerp(new bs(14345419),P);if(O.multiplyScalar(.97+.211*Gt(I[0],I[2])+(P&&y%2===0?.112:0)),c.push(...I),l.push(O.r,O.g,O.b),x>0){let G=A-a,U=x*a+(y+1)%a;h.push(G,U,A,G,U-a,U)}}o.setAttribute("position",new Ke(c,3)),o.setAttribute("color",new Ke(l,3)),o.setIndex(h),o.computeVertexNormals();let u=new si({color:16777215,vertexColors:!0,roughness:.334,metalness:.187});u.onBeforeCompile=x=>{Object.assign(x.uniforms,{foam:{value:Nn()},twilight:xn}),x.vertexShader=`varying vec3 loc;
    ${x.vertexShader}`.replace("#include <begin_vertex>",`#include <begin_vertex>
       loc=position;`),x.fragmentShader=`varying vec3 loc;uniform sampler2D foam;uniform float twilight;
    ${x.fragmentShader}`.replace("#include <color_fragment>",`#include <color_fragment>
       vec3 g=texture2D(foam,loc.xy*vec2(.11,.59)+loc.z*.13).rgb;
       vec3 dotmap=texture2D(foam,loc.zy*.34+loc.xx*.177).rgb;
       float marks=smoothstep(.69,.931,g.r*.371+dotmap.r*.551+dotmap.b*.277);
       diffuseColor.rgb*=.648+.46*g.r+.34*dotmap.r;
       diffuseColor.rgb+=vec3(.221,.419,.463)*marks*.72;
       totalEmissiveRadiance+=vec3(.026,.202,.314)*marks*(.54+twilight);
   `)};let f=new At(o,u);e.add(f),f.frustumCulled=!1,f.castShadow=!0;let g=Ce(2907249,.16,.377),_=Ce(13097423,.094,.464),m=$r(),p=[];for(let x of vt){let y=[[0,1.66],[1,1.645],[2,1.65],[3,1.683],[4,1.66],[5,1.614],[6,1.499]];t.path(Ks,y.map(([P,O])=>d(P,O*x,.026)),.041,22,6),t.path(Jc,y.slice(0,5).map(([P,O])=>d(P,O*x+.06*x,.027)),.036,15,5);for(let P=0;P<8;P++){let O=1.92+.152*P;t.path(Un(Jc,.619),[1,2,3,4,5,6,7,8,9,10].map(G=>d(G,(O+.012*G)*x,.014)),.037,21,5)}let E=d(5,1.432*x,.022);t.ball(Ks,...E,.141,.121,.083),t.ball(yo,E[0]-.04,E[1]+.02,E[2]+.058*x,.052,.052,.041);for(let P=0;P<27;P++){let O=1+Math.floor(n()*4);t.ball(Un(nd,.752+n()*.6),...d(O,x*(.168+n()*1.051),.011),.067,.075,.087,6)}let T;for(let[P,O]of[[5,1.06],[6,.792],[7,1.037],[8,.874],[9,1.18],[10,1.05],[11,1.034],[12,.921]]){let G=d(P,O*x,.066);T&&t.line(Kc,T,G,.014),t.ball(yo,...G,.058,.058,.058,7);let U=new Ji(new Ci({map:m,color:16761702,depthWrite:!1,blending:Bn}));U.position.set(...G),U.scale.setScalar(.92),e.add(U),p.push({glow:U,p:G}),T=G}for(let P=0;P<160;P++){let O=5+Math.floor(n()*8),G=(.5+.998*n())*x,U=d(O,G,.017);U[0]+=(n()-.5)*1.016;let ne=.011+.047*n();t.ball(P%4?Jc:yy,...U,ne*1.36,ne,ne,5)}let A=[[-3.142,-.66,1.47,-1.443],[-3.013,-.791,2.261,-1.498],[-2.482,-.988,3.035,-1.004],[-1.942,-1.012,3.588,-.636],[-1.182,-1.105,4.329,.082],[-.313,-1.27,4.88,.551],[.679,-1.452,5.416,1.213],[1.474,-1.456,5.725,1.564]],I=(P,O)=>{let[G,U,ne,q]=A[P],W=O/6;return[Pt(G,q,W),U+.166*$(W*tt)-.297*W*(1-P/7),x*(ne-.213*W)]};jc(t,g,7,6,I,(P,O)=>.66+.42*$(O*tt/6)+.169*P);for(let P=0;P<7;P++)t.line(_,I(P,0),I(P+1,0),.096,6),t.line(nd,I(P,6),I(P+1,6),.049,5),t.ball(Jc,...I(P,0),.119,.086,.097,6);let N=[[5.783,.14,.134,7.718],[6.182,.199,1.08,8.138],[6.661,.411,2.138,8.44],[7.501,.625,3.124,8.603],[8.607,.926,3.685,8.873],[9.012,1.114,3.991,9.032]];jc(t,g,5,7,(P,O)=>{let[G,U,ne,q]=N[P],W=O/7;return[Pt(G,q,W),U+.26*$(tt*W)-.117*W,x*(ne-.114*W)]},(P,O)=>.62+.41*Ae(P*.831-O*.541));for(let P=0;P<5;P++){let O=N[P],G=N[P+1];t.line(_,[O[0],O[1],x*O[2]],[G[0],G[1],x*G[2]],.06,6)}}t.panel(nd,[[.586,1.402,0],[1.861,1.912,0],[1.719,1.426,0],[2.01,1.132,0]],!0);let v=t.done(e,"\u6F6E\u9CB8 \xB7 \u661F\u7EB9\u4E0E\u957F\u9CCD",!0);v.frustumCulled=!1;function S(x){let y=x.attributes.position.array.slice(),E=[];for(let T=0;T<y.length;T+=3){let A=y[T],I=qe(y[T+2]);E.push(pe(A,-1,8.442),pe(I,1.861,5.8)*(1-pe(A,2.04,4.256)))}return(T,A)=>{let I=x.attributes.position;for(let N=0;N<I.count;N++){let P=y[N*3],O=y[N*3+1],G=y[N*3+2],U=E[N*2+1],ne=E[N*2];I.setXYZ(N,P-U*A*.357-ne*T*.211,O+ne*T*1.525+A*U*1.615,G+ne*A*.551)}I.needsUpdate=!0}}let M=S(o),w=S(v.geometry);function b(x){let y=$(x*2.63),E=$(x*1.687+.21);M(y,E),w(y,E),o.computeVertexNormals();for(let{glow:T,p:A}of p)T.position.y=A[1]+pe(A[0],-1,8.442)*y*1.525,T.material.opacity=.6+.21*$(x*2.14+A[0])}return{root:e,drift:b}}function Sy(i){let e=je(i),t=[],n=[],s=new Yt,r=Ce(11482906,.17,.51,-.071),a=Ce(16094250,.392,.457,-.173),o=Ce(14832162,.15,.39,-.204),c=Ce(8133664,.147,.557),l=Ce(16762450,.396,.361,-.647),h=Ce(12927516,.28,.49,-.167),d=[r,o,c,o,h,a];s.ball(r,.331,-.14,0,1.13,.453,.414,16),s.ball(a,-.153,-.213,0,.72,.351,.394,12),s.at(-.544,.08,0,()=>s.ball(o,0,0,0,.339,.611,.317,12),0,0,.763),s.ball(a,-.912,.441,0,.394,.328,.303,13),s.cone(Ks,-1.362,.402,0,.23,.044,.471,"x",8),s.ball(a,-1.506,.415,0,.139,.091,.083,8);for(let f of vt){let M=function(w,b,x,y,E,T=.177,A=0){let[I,N,P]=x,[O,G,U]=y;function ne(q,W){let L=q/5,k=W-1;return[Pt(I,O,L)+k*E*(.16+.84*$(L*tt))+.11*$(L*tt),Pt(N,G,L)+(T-.045*qe(k))*$(tt*L)-k*.063*(1-L),Pt(P,U,L)-k*E*.339+A*$(L*tt)]}jc(w,b,5,2,ne,(q,W)=>.728+.298*q/5+W*.283);for(let q=1;q<5;q++)w.line(q===4?l:a,ne(q,1),ne(q+1,1),.014,5);w.ball(l,O,G,U,.034,.03,.067,6)};s.ball(Ks,-1.021,.511,f*.252,.076,.079,.041,7),s.ball(yo,-1.043,.527,f*.281,.034,.032,.018,6),s.line(Kc,[.438,-.389,f*.203],[.867,-.65,f*.233],.058);for(let w=0;w<3;w++)s.line(Kc,[.863,-.65,f*.233],[1.14,-.661,f*(.243+(w-1)*.076)],.026,5),s.path([l,a,o][w],[[-.945,.691,f*.112],[-.45,.823,f*.264],[.16+.18*w,.951-.167*w,f*.416]],.051,8,5);let g=je(e,-.249,.096,.21*f);g.scale.z=f;let _=je(g),m=je(_,.075,.461,2.115),p=new Yt,v=new Yt,S=[[-.326,0,.174],[-.563,.146,.671],[-.571,.369,1.36],[-.517,.582,1.91],[.013,.366,2.368],[.372,.187,2.561]];for(let w=0;w<10;w++){let b=Math.floor(w*.48),x=w*.48-b,y=S[b].map((E,T)=>Pt(E,S[b+1][T],x));M(p,d[w%6],y,[1.673+.389*$(w*.391),-.278+.061*w,.37+.26*w],.244,.131)}for(let w=0;w<6;w++)w<5&&p.line(a,S[w],S[w+1],.076,6),M(p,w%2?a:o,S[w],[.842+w*.104,.302+w*.053,.213+w*.459],.271,.36);p.done(_,"\u8986\u7FBD",!1);for(let w=0;w<10;w++){let b=w/9,x=[-.541+.144*w,.092-.069*w,-.336+.092*w];M(v,d[(w+2)%6],x,[.426+1.996*b,.991-1.327*b,3.179-.316*b-1.94*b*b],.297,.153,-.317)}for(let w=0;w<6;w++)M(v,w%2?l:a,[-.551+w*.141,.124-.032*w,-.379],[1.06+w*.104,.149-w*.041,1.632-w*.147],.174,.186,-.316);v.done(m,"\u98DE\u7FBD",!1),t.push({wing:_,outer:m})}s.done(e,"\u7130\u7FBD\u9E1F",!1);for(let f=-3;f<=3;f++){let g=je(e,.836,-.207,f*.061),_=new Yt,m=5.721-qe(f)*.819,p=(v,S)=>{let M=v/15;return[M*m,-1.25*M*M+.187*$(M*Ft+.361*f),.125*f*M+.266*f*M*M+(S-1)*(.096+.079*$(M*tt)+.158*Math.pow(M,4))*(1-pe(M,.816,1.119))]};jc(_,f===0?a:d[qe(f)],15,2,p,(v,S)=>.69+.64*v/15);for(let v=0;v<15;v++)_.line(yo,p(v,1),p(v+1,1),.019,4);_.done(g,"\u6D41\u706B\u5C3E\u7FBD",!1),n.push({joint:g,k:f})}function u(f){let g=f*3.23,_=$(g)*(.397+.286*Ae(f*1.617));for(let{wing:m,outer:p}of t)m.rotation.x=-.314-_,m.rotation.y=.046+.07*Ae(g),p.rotation.x=.292-.437*$(g-.841),p.rotation.y=.072+.143*Ae(g-.641);for(let{joint:m,k:p}of n)m.rotation.z=.173*$(f*2+p*.546),m.rotation.y=.151*$(f*1.433+p*.193)}return{root:e,glide:u}}function by(i){let e=je(i),t=new Yt,n=Ce(13949393,.02,.599),s=Ce(2830391,.082,.352);t.ball(n,.027,0,0,.348,.105,.106,7),t.line(s,[-.14,.023,0],[-.59,.196,0],.061,6),t.ball(s,-.59,.196,0,.107,.083,.082,6),t.cone(Kc,-.724,.174,0,.047,.019,.154,"x",6),t.panel(s,[[.197,0,0],[.588,0,.141],[.588,0,-.141]],!0);let r=t.done(null,"\u5F52\u96C1",!1),a=new Yt;a.panel(s,[[-.126,.019,.052],[.32,.01,.062],[.321,.319,.654],[-.127,.458,.617]],!0),a.panel(s,[[-.127,.458,.617],[.321,.319,.654],[.289,.265,1.338]],!0),a.panel(n,[[.276,.039,.116],[.432,.093,.157],[.603,.216,1.213],[.289,.265,1.338]],!0);let o=a.done(null,"\u96C1\u7FC5",!1),c=[];for(let l=0;l<7;l++){let h=je(e),d=o.clone(),u=o.clone();u.scale.z=-1,h.add(r.clone(),d,u),c.push({m:h,left:d,right:u,j:l})}return(l,h)=>{let d=l.time,u=l.distance;for(let{m:f,left:g,right:_,j:m}of c){let p=Math.floor((m+1)/2),v=$(d*.118)*57.47+9.321,S=(m%2===0?-1:1)*p*2.421;f.position.set(-u-v+3.116*p,14.735+h.position.y*.99+$(d*.493+m*.113)*1.388+.422*p+.351*Ae(d*3.28+m),S-52),f.rotation.y=-.48,f.scale.setScalar(1.096),g.rotation.x=-.172+.46*$(d*4.167+m*1.642),_.rotation.x=-g.rotation.x}}}function wy(i){let e=new Tt,t=Dt(3481),n=781,s=new Jt(new Float32Array(n*3),3),r=new Jt(new Float32Array(n*3),3),a=Array.from({length:n},()=>[t(),t(),t(),t()]);e.setAttribute("position",s),e.setAttribute("color",r);let o=new Ri({vertexColors:!0,size:.244,color:13496319,map:$r(),transparent:!0,opacity:.91,depthWrite:!1,blending:Bn}),c=new ji(e,o);return c.frustumCulled=!1,i.add(c),(l,h,d,u)=>{if(c.visible=u>.012,!!c.visible){for(let f=0;f<n;f++){let[g,_,m,p]=a[f],v=(g+.968*l.time)%1,S=.757+1.621*v,M=v*(1-v)*(3.127+m*11)*u;s.setXYZ(f,h+(_-.5)*11.344+v*2.848,Et+.046+M,d+$(Ft*p)*(1.919+S*m));let w=u*(1-v*v)*(.518+m*.637);r.setXYZ(f,w,w,w)}s.needsUpdate=r.needsUpdate=!0}}}function om(i){let e=je(i),t=My(e),n=Sy(e),s=wy(e),r=by(e),a=[am(e,!1),am(e,!0)],o=new _t,c=new _t,l=new _t,h=new fs,d=new Xn,u=new Xn;function f(p,v,S=0){let M=p===1?[-4.68,-1.97,0,1.75,4.45]:p===2?[-.72,.1,.68]:[-.83,-.34,0,.42,.67],w=0,b=0,x=0;for(let y of M){o.set(y,S/v.scale.y,0).applyMatrix4(v.matrixWorld);let E=o.distanceToSquared(_.position);c.subVectors(o,_.position).normalize(),h.set(_.position,c),!(h.intersectBox(d,l)&&_.position.distanceToSquared(l)<E||h.intersectBox(u,l)&&_.position.distanceToSquared(l)<E)&&(o.project(_),qe(o.x)<.9&&qe(o.y)<.839&&o.z<1&&(b+=o.x*.5+.5,x+=.5-.5*o.y,w++))}w>=Math.ceil(M.length*.48)&&(m={id:p,u:b/w,v:x/w})}let g=new xt,_,m=null;return(p,v,S,M,w)=>{let b=p.distance,x=p.time,y=S.index;_=M,m=null;let E=v.position;d.min.set(E.x-.21,E.y+.13,E.z-1.75),d.max.set(E.x+5.853,E.y+7.131,E.z+1.89),u.min.set(E.x-5.488,E.y+.55,E.z-1.422),u.max.set(E.x,E.y+5.511,E.z+1.422);let T=S.segment(b),A=(b-T.start)/T.len,I=M.aspect<.8,N=T.kind===1&&A>=.225&&A<.772,P=T.kind===2&&A>=.073&&A<.94;if(t.root.visible=N,n.root.visible=P,g.w=0,s(p,0,0,0),N){let W=(A-.225)/.547,L=$(W*tt),k=$(Ve((W-.06)/.87,0,1)*tt),ie=1.721+7.312*L+1.716*k,V=b+Pt(I?-2.51:5.9,I?3.27:16.471,W),ee=S.z(V)-14.758+$(tt*W)*1.2,Y=-6.97+L*ie+(I?5.92*k:0),Z=I?.822:.94;t.root.scale.setScalar(Z),t.root.position.set(-V,Et+Y,ee),t.root.rotation.set(.276*$(W*tt*1.88),-.053+.277*Ae(tt*W),-.851*Ae(tt*W),"YZX"),t.drift(x),t.root.updateMatrixWorld(!0),Y>-.68&&f(1,t.root);let X=(1-pe(qe(Y),1.436,4.35))*.972;g.set(-V,ee,W,X),s(p,-V,ee,X)}if(P){let W=(A-.073)/.867,L=$(tt*W),k=n.root,ie=(1-L)*11.7+(I?15.9:8.911)+2.038*$(W*tt*3),V=b+(I?1.412:12.611)+4.926*$(tt*2*W)-1.932*Ae(x*.536);k.position.set(-V,v.position.y+ie,S.z(b)-7.911+5.584*$(tt*W*2.21)),k.rotation.set(.461*$(x*.741),-.463+.283*$(x*.824),.123*$(x*1.531),"YXZ"),k.scale.setScalar(1.132*pe(A,.073,.23)*(1-pe(A,.828,.94))),n.glide(x),k.updateMatrixWorld(!0),W>.14&&W<.89&&f(2,k)}let O=T.kind===0,G=O&&(p.snow>.61||y===3&&p.view==="play"),U=a[G?1:0],ne=O&&T.index===S.tiles.length-1,q=O&&b-T.start>(T.index===0?-1:3)&&(T.index===0&&b<44||ne||T.index===2||T.index===4);for(let W of a)W.root.visible=W===U&&q;if(q){let W=U.root,L=T.index===0?b/44:(b-T.start-3)/(T.len-3),k=Math.min(1,p.speed/3.181),ie=ne?1-pe(L,.52,.734):1,V=ne?Pt(-14,10.352,pe(L,.027,.605)):Pt(-19,39.782,L),ee=I?ne?V*.592+1.646:V*.732-3:V,Y=b+ee,Z=ne?I?6.47:4.47:T.index===0?4.231:-4.389,X=S.contour(Y,Z),Q=-En(S.contour(Y+.91,Z)-S.contour(Y-.91,Z),1.82),de=G?1.539:1.225,he=.327*(1-pe(qe(ee-7),.61,2.78))*ie;W.scale.setScalar(de),W.position.set(-Y,X+he,S.z(Y)+Z),W.rotation.set(0,En(S.z(Y+1)-S.z(Y-1),2),Q,"YZX");let ue=Lt(b-T.start,T.end-b);W.visible=X>=Et&&S.gapEdge(Y)<1.672&&(ue>.34||T.index===0),U.move(Y*1.419/de,k*ie,1-ie,x,Q),W.updateMatrixWorld(!0),W.visible&&f(G?3:0,W,de*(G?.993:1.347))}return r(p,v),{ripple:g,portrait:m}}}function am(i,e){let t=je(i),n=je(t),s=je(n),r=je(n),a=Ce(e?11714252:11561271,.031,.71,0,1),o=Ce(e?5657958:7685675,.048,.613,0,1),c=Ce(e?15656917:15846560,.053,.693,0,1),l=Ce(e?16049351:16372869,.036,.62,-.179,1),h=Ce(e?12311551:16765044,.376,.327,-.793),d=new Yt,u=new Yt,f=new Yt,g=e?.834:1.201,_=e?.489:.641,m=e?.543:.669,p=e?.41:.816,v=e?-.917:-1.089;d.ball(a,-.137,0,0,_+.291,e?.287:.399,e?.219:.263,17),d.ball(a,.296,.011,0,m+.061,e?.237:.334,e?.204:.258,14),d.ball(a,m-.121,.056,0,.378,e?.271:.395,e?.237:.306,14),d.ball(c,-.154,e?-.133:-.18,0,.581,e?.182:.228,e?.193:.228,13),d.at(-_-.076,p*.4,0,()=>{d.cone(a,0,0,0,e?.153:.181,e?.328:.316,p*1.44,"y",15),d.ball(e?c:o,-.156,-.061,0,e?.193:.146,p*.797,e?.241:.164,12)},0,0,e?.819:.547),d.ball(a,-_+.065,.057,0,e?.366:.377,e?.346:.482,e?.262:.294,13);for(let y of vt){if(e)for(let E=0;E<8;E++){let T=.41-E*.068,A=-.726+.036*E;d.at(A,T,y*(.16+.041*$(E*.471)),()=>{d.cone(E%2?c:a,0,0,0,.009,.1,.307,"x",6)},0,-y*.198,-.456)}else for(let E=0;E<16;E++){let T=.7-E%8*.136,A=.103+$(E*.739)*.081+(E>7?.083:0),I=y*(.251+.055*at(0,T-.03)*2.11);d.ball(l,T,A,I,.027,.018,.015,5)}d.path(l,[[-_,.186,.214*y],[-.143,.235,.223*y],[.127,.161,.238*y],[.333,.281,.222*y],[.539,.157,.301*y]],.012,14,5);for(let[E,T,A]of[[-_,.186,.214],[-.143,.235,.223],[.127,.161,.238],[.333,.281,.222],[.539,.157,.301]])d.ball(h,E,T,A*y,.031,.033,.03,7)}d.done(n,e?"\u6708\u72FC \xB7 \u62AB\u98CE":"\u98CE\u9E7F \xB7 \u661F\u6591",!0),s.position.set(v,p,0),u.at(0,0,0,()=>{u.ball(a,.023,.032,0,.277,.223,.189,13),u.cone(a,-.271,-.038,0,.173,.095,.367,"x",10),u.ball(Ks,-.482,-.033,0,.067,.076,.081,8),u.ball(c,-.237,-.136,0,.243,.075,.109,10);for(let y of vt)if(u.ball(Ks,-.104,.085,y*.163,.047,.046,.028,8),u.ball(yo,-.119,.091,y*.187,.014,.014,.016,6),u.at(.11,.246,.143*y,()=>{u.cone(e?o:a,0,0,0,.011,.113,.294,"y",8),u.cone(c,-.044,-.028,0,.003,.061,.198,"y",8)},y*(e?.224:.931),0,e?-.126:-.866),!e){let E=[[.037,.174,.072],[.118,.426,.171],[.359,.648,.318],[.701,.842,.46],[.867,1.112,.473]];for(let T=0;T<4;T++){let A=N=>[E[N][0],E[N][1],y*E[N][2]];u.line(h,A(T),A(T+1),.047-T*.008,7);let I=A(T+1);if(T<3){let N=[I[0]-.133,I[1]+.235,I[2]+.018*y];u.line(h,I,N,.028,7),u.line(h,N,[N[0]+.022,N[1]+.14,N[2]+.102*y],.019,6)}}}},0,0,e?.073:.243),u.done(s,e?"\u72FC\u9996":"\u9E7F\u89D2",!0),r.position.set(m+.085,.114,0),e?f.at(.32,-.135,0,()=>{f.ball(o,0,0,0,.453,.133,.118,11),f.cone(a,.411,0,0,.024,.139,.549,"x",9),f.cone(l,.613,0,0,.007,.066,.248,"x",8)},0,0,-.254):f.at(.088,.026,0,()=>f.ball(c,0,0,0,.19,.092,.092,9),0,0,.513),f.done(r,"\u5C3E\u5DF4",!0);let S=[];for(let y of[!1,!0]){let E=new Yt,T=new Yt,A=new Yt;E.cone(a,0,-.5,0,.152,.068,1,"y",9),E.ball(a,0,-.317,0,y?.145:.186,.536,.132,9),T.cone(y?a:o,0,-.5,0,.061,.042,1,"y",8),T.ball(a,0,0,0,.081,.188,.076,7),A.cyl(o,.027,.112,0,.039,.213,"y",7),A.ball(e?c:Ks,-.021,.056,0,.095,.067,.053,8);let I=E.done(null,"\u817F",!0),N=T.done(null,"\u80EB",!0),P=A.done(null,"\u8E44",!0);for(let O of vt){let G=I.clone(),U=N.clone(),ne=P.clone();t.add(G,U,ne),S.push({s:O,front:y,a:G,b:U,c:ne})}}let M=g*.514,w=g*.537;function b(y,E,T,A,I,N){y.position.set(E,T,N),y.rotation.z=En(A-E,-(I-T)),y.scale.y=Math.hypot(A-E,I-T),y.scale.x=y.scale.z=e?.827:1}function x(y,E,T,A,I){let N=y,P=$(2*N-.86)*g*.051*E+.154*E*at(0,Ae(N+1.53)),O=g+P+.019*$(A*2.239);n.position.y=O,n.rotation.z=.044*E*Ae(N-.5),r.rotation.z=.165*$(N+.263)*E+.159*$(A*1.942),s.rotation.z=(e?-.88:-.377)*T+.121*Ae(N+.962)*E+.042*$(A*3),s.rotation.y=.123*$(A*.794);let G=0;for(let{a:U,b:ne,c:q,front:W,s:L}of S){let k=N+(W?0:2.714)+L*.377,ie=W?-_:m,V=O+n.rotation.z*ie,ee=g*.581*$(k)*E,Y=ie+ee+(W?-.054:.059),Z=at(0,-Ae(k))*.373*E,X=.127+Z*g,Q=Math.hypot(Y-ie,X-V),de=Ve((M*M+Q*Q-w*w)/(2*Q),.001,M),he=(W?1:-1)*Math.sqrt(at(0,M*M-de*de)),ue=(Y-ie)/Q,le=(X-V)/Q,ge=ie+ue*de-le*he,ze=V+le*de+ue*he,Qe=(W?.136:.157)*L;b(U,ie,V,ge,ze,Qe),b(ne,ge,ze,Y+.028,X,Qe),q.position.set(Y,X-.138,Qe),q.rotation.z=.332*Z,G++}}return{root:t,move:x}}function Ty(i){let t=Math.ceil((i.end+432)/.72)+1,n=363,s=new Uint8Array(t*n*4);for(let a=0;a<t;a++){let o=.72*a-216,c=i.z(o),l=i.gapEdge(o);for(let h=0;h<n;h++){let d=.72*h-169,u=d-c,f=i.contour(o,u),g=(a+h*t)*4;s[g]=Ve((Et-f+1.7)*32,0,255),s[g+1]=l>.04&&u>-90?255:0,s[g+2]=Math.round(255*Ve((f+33)/17,0,1)),s[g+3]=255}}let r=new Ki(s,t,n);return r.minFilter=r.magFilter=an,r.needsUpdate=!0,{depth:r,span:new Re(.72*t,.72*n)}}function lm(i,e){let t=new pn(640,360,{type:e.extensions.has("EXT_color_buffer_float")?Dn:gn}),n=new lt,s=new dn,r=new Wn,a=new _t(0,1,0),o=new xt,c=new xt,l=new _t,h={...Vr.clone(Ee.fog),time:Zn,night:xn,rain:zn,snow:oi,layer:{value:t.texture},dusk:{value:0},grit:{value:Nn()},scan:{value:n},shine:{value:0},visitor:{value:new xt},keel:{value:new xt},span:{value:new Re},bank:{value:null}},d=new Kt({uniforms:h,fog:!0,vertexShader:`
    #include <common>
    #include <fog_pars_vertex>
    varying vec3 w;
    uniform mat4 scan;
    varying vec4 mirrorUV;
    void main(){
      w=(modelMatrix*vec4(position,1.)).xyz;
      mirrorUV=scan*vec4(w,1.);
      vec4 mvPosition=viewMatrix*vec4(w,1.);
      gl_Position=projectionMatrix*mvPosition;
      #include <fog_vertex>
    }`,fragmentShader:`
    #include <common>
    #include <fog_pars_fragment>
    uniform sampler2D layer,grit,bank;
    uniform vec2 span;
    uniform vec4 keel,visitor;
    uniform float time,night,shine,dusk,rain,snow;
    varying vec3 w;
    varying vec4 mirrorUV;
    void main(){
      vec2 p=w.xz;
      vec3 chart=texture2D(bank,(vec2(-p.x,p.y)+vec2(216.36,169.36))/span).rgb;
      if(w.y>-6. && chart.g>.47)discard;
      if(w.y< -6. && chart.g<.47)discard;
      float t=time*.49;
      vec3 n=texture2D(grit,p*.024+vec2(t*.026,t*.03)).rgb;
      vec3 surf=texture2D(grit,p*vec2(.049,.173)+vec2(-t*.051,t*.04)+.07*n.r).rgb;
      vec3 choppy=texture2D(grit,p*vec2(.241,.418)-vec2(t*.101,t*.087)).rgb;
      float depth=chart.r*7.97-1.7;
      float cloud=(n.r-.54)*.21;
      float swell=.2*sin(1.513*p.y+1.123*p.x+t*2.62+choppy.r*2.)+
              .39*sin(3.292*p.y-.462*p.x+t*1.67+surf.r*6.2)+(choppy.r-.5)*1.35;
      float waves=.7*surf.r+.319*choppy.r+.088*swell;
      float shallow=1.-smoothstep(-.246,2.108,depth+cloud+.081*swell);
      float sand=(1.-smoothstep(-.076,.55,depth+.105*swell));
      float bankFoam=(1.-smoothstep(.0,.158,abs(depth+.105*swell-.084*surf.r)))*smoothstep(.481,.882,choppy.r);
      vec2 h=p-keel.xy;
      h=mat2(cos(keel.z),sin(keel.z),-sin(keel.z),cos(keel.z))*h;
      float aft=(h.x+5.)*.107;
      float gap=abs(h.y)-1.89-1.9*aft;
      float wake=exp(-abs(gap)*1.54)*smoothstep(-.14,.046,aft)*(1.-smoothstep(.55,3.2,aft));
      float front=exp(-abs(length((h+vec2(4.5,0.))*vec2(.994,.741))-1.82)*3.4)*(1.-smoothstep(-5.33,-3.87,h.x));
      float wheel=exp(-length(vec2(h.x-2.57,abs(h.y)-2.96)*vec2(.45,.921)));
      float foam=keel.w*(wake+wheel*1.557+front);
      float inner=exp(-max(0.,abs(h.y)-2.05)*1.3)*smoothstep(-7.,-4.73,h.x)*(1.-smoothstep(4.4,7.,h.x));
      float train=inner*keel.w;
      vec3 deep=mix(vec3(.018,.137,.183),vec3(.014,.182,.236),.44+.51*n.r);
      vec3 body=mix(deep,vec3(.049,.447,.442),shallow);
      body=mix(body,vec3(.257,.589,.502),sand*.71);
      float k=waves+foam*(choppy.r-.465);
      vec3 norm=normalize(vec3(.187*(choppy.r-.5)+.051*swell,1.,.403*(k-.479)+.083*swell));
      vec3 sight=normalize(cameraPosition-w);
      float fres=pow(1.-clamp(dot(norm,sight),.0,1.),3.);
      vec3 sun=normalize(vec3(-.404,.12,-1.02));
      float beam=max(.0,dot(reflect(-sight,norm),sun));
      float sparks=pow(beam,362.)*.327+pow(beam,1070.)*1.69;
      sparks+=smoothstep(.75,.934,waves)*(.23+.387*n.b);
      vec2 shift=vec2((surf.r-.48)*.019,.01*swell+(k-.46)*.053);
      vec2 uv=mirrorUV.xy/max(mirrorUV.w,.03)*.5+.5;
      vec3 reflectance=texture2D(layer,clamp(uv+shift,.001,.999)).rgb;
      vec3 palette=mix(vec3(1.,.979,.97),vec3(.87,.549,.407),dusk);
      palette=mix(palette,vec3(.174,.251,.411),night)*(1.-rain*.377);
      vec3 sky=mix(vec3(.167,.348,.392)*palette,reflectance,shine*step(-6.,w.y));
      vec3 color=body*(.802+waves*.39+.157*cloud)*palette;
      color=mix(color,sky,.28+fres*.255+.253*train);
      color*=1.-.55*train;
      float glints=(1.-smoothstep(69.,151.,vFogDepth))*(.91+.09*choppy.b);
      color+=mix(vec3(.957,.89,.675),vec3(1.,.533,.213),dusk)*(sparks*glints*(1.-night*.95)*(1.-rain*.77));
      float bubbles=smoothstep(.237,.882,choppy.r*.57+surf.g*.522+choppy.b*.172);
      float crest=length((p-visitor.xy)*vec2(.54,1.))+.46*(surf.r-.454);
      float surge=exp(-abs(crest-2.85)*1.117)*visitor.w;
      float surface=visitor.w*pow(max(.0,cos(crest*3.-time*5.9)),8.)*.527*(1.-smoothstep(3.,9.,crest));
      float edge=foam*(.031+smoothstep(.2,.85,bubbles)*1.29)+bankFoam+(surge+surface)*(.14+1.317*bubbles);
      color=mix(color,vec3(.78,.93,.952)*palette,min(.99,edge));
      color=mix(color,vec3(.597,.801,.896)*palette,snow*shallow*.48);
      gl_FragColor=vec4(color,1.);
      #include <fog_fragment>
    }`}),u=new At(new In(630,372),d);u.position.set(0,Et,-88),u.rotation.x=-Math.PI*.5;let f=u.clone();f.position.y=-27.25,i.add(u,f);let g=0,_=new _t,m=0;return{load(p){h.bank.value?.dispose();let{span:v,depth:S}=Ty(p);h.span.value.copy(v),h.bank.value=S,g=0},resize(p,v,S){let M=Lt(1,(S===2?864:S===1?550:380)/at(p,v));t.setSize(Math.floor(p*M),Math.floor(v*M))},update(p,v,S,M,w,b){h.visitor.value.copy(b);let x=v.distance,y=v.time;u.position.x=f.position.x=-x,h.keel.value.set(-x,S.position.z,S.rotation.y,M),h.dusk.value=v.dusk;let E=pe(p.position.y-Et,3.5,12),T=w===0?pe(M,.056,.923)*.7:1-pe(p.position.y-Et,14,22);if(h.shine.value=T,T<.002||g++%(w<2?3:2)!==0&&_.distanceToSquared(p.position)<.175&&Math.abs(v.cameraTurn-m)<.006)return;_.copy(p.position),m=v.cameraTurn,s.position.copy(p.position),s.position.y=2*Et-p.position.y,p.getWorldDirection(l),l.y*=-1,s.up.set(0,-1,0),s.lookAt(l.add(s.position)),s.updateMatrixWorld(!0),s.projectionMatrix.copy(p.projectionMatrix),n.multiplyMatrices(s.projectionMatrix,s.matrixWorldInverse),r.set(a,-Et).applyMatrix4(s.matrixWorldInverse),o.set(r.normal.x,r.normal.y,r.normal.z,r.constant);let A=s.projectionMatrix.elements;c.set((Math.sign(o.x)+A[8])/A[0],(Math.sign(o.y)+A[9])/A[5],-1,(1+A[10])/A[14]),o.multiplyScalar(2/o.dot(c)),A[2]=o.x,A[6]=o.y,A[10]=o.z+1,A[14]=o.w,u.visible=f.visible=!1,e.setRenderTarget(t),e.shadowMap.autoUpdate=!1,e.render(i,s),e.shadowMap.autoUpdate=!0,e.setRenderTarget(null),u.visible=f.visible=!0}}}var hm=Xr("assets/bloom.webp");hm.anisotropy=4;var um=Xr("assets/fir.webp");um.anisotropy=4;var dm={value:0},fm={value:0},eh=new In(1,1);eh.translate(0,.5,0);function pm(i,e){let t=e==="fir";return new Kt({uniforms:{...Vr.clone(Ee.fog),map:{value:i},grit:{value:Nn()},ochre:dm,evening:fm,frost:oi,rain:zn,time:Zn,night:xn},defines:{[t?"PINE":"GRASS"]:1},vertexShader:`
    #include <common>
    #include <fog_pars_vertex>
    uniform float time,frost;
    attribute vec4 root,shape;
    varying vec2 vMap;
    varying vec3 tint;
    varying float level;
    void main(){
       float f=shape.z;
       float tree=shape.y;
       vec3 p=root.xyz;float h=root.w;
       float w=position.x*shape.x;
       level=uv.y;
       #ifdef PINE
        vMap=vec2((uv.x*.968+.016+tree)*.25,uv.y*.997+.002);
        p.x+=w*.925;p.z+=w*.38;
        p.x+=sin(time*.85+p.x*.53+p.z*.64)*.011*h*uv.y*uv.y;
        tint=mix(vec3(.82,.94,1.04),vec3(1.28,1.17,.95),f)*(.42+.65*uv.y+.24*shape.w);
       #else
        vMap=vec2((uv.x*.961+.017+tree)*.25,uv.y);
        p.x+=w;p.z+=w*(shape.w-.5)*1.42;
        p.x+=(.13+.15*sin(time*1.74+p.z*.71+p.x*.61)+.072*sin(time*2.13+p.x*1.36))*h*uv.y*uv.y;
        tint=mix(vec3(.665,.8,.54),vec3(1.61,1.51,1.),f)*(.31+.815*uv.y);
        h*=1.-frost*.81;
       #endif
       p.y+=h*uv.y;
       vec4 mvPosition=viewMatrix*vec4(p,1.);
       gl_Position=projectionMatrix*mvPosition;
       #include <fog_vertex>
    }`,fragmentShader:`
    #include <common>
    #include <fog_pars_fragment>
    uniform sampler2D map,grit;
    uniform float night,ochre,frost,rain,evening;
    varying vec2 vMap;
    varying vec3 tint;
    varying float level;
    void main(){
      vec4 tex=texture2D(map,vMap);
      if(tex.a<.34)discard;
      vec3 m=tex.rgb;
      #ifdef PINE
         vec3 spruce=m*vec3(1.24,1.23,1.19)+vec3(.001,.016,.02);
         m=mix(spruce,vec3(.79*m.g+.31*m.r,.46*m.g+.24*m.r,.137*m.g+.67*m.b),ochre*.82);
         float snow=clamp(frost*smoothstep(.016,.24,m.g+.091*level),0.,1.);
         m=mix(m,vec3(.61,.758,.887)*(.46+.49*level+.52*spruce.r),snow*.91);
      #else
         m*=vec3(.607,.757,.575)+vec3(.257,.302,.156)*smoothstep(.35,.83,m.r);
         m=mix(m,m*vec3(1.87,.72,.434)+vec3(m.g*.51,0.,0.),ochre);
         m=mix(m,vec3(.52,.67,.78),frost*.86);
      #endif
      m=m*tint;
      m*=mix(vec3(1.02,1.02,.946),vec3(1.18,.662,.428),evening);
      m*=mix(vec3(1.),vec3(.47,.568,.72),rain);
      m*=mix(vec3(1.),vec3(.103,.17,.31),night);
      gl_FragColor=vec4(m,1.);
      #include <fog_fragment>
    }`,side:mn,fog:!0})}var Ay=pm(um,"fir"),Ey=pm(hm,"bloom");function cm(i,e,t,n,s){if(!t.length)return;let r=new _s;r.setIndex(eh.index),r.setAttribute("position",eh.attributes.position),r.setAttribute("uv",eh.attributes.uv),r.setAttribute("root",new ni(new Float32Array(t),4)),r.setAttribute("shape",new ni(new Float32Array(n),4)),r.instanceCount=t.length/4,r.boundingSphere=s;let a=new At(r,e);return a.renderOrder=6,i.add(a),a}var id=new Qi({vertexColors:!0});id.onBeforeCompile=i=>{i.uniforms.cold=oi,i.uniforms.rugged={value:Nn()},i.uniforms.wet=zn,i.vertexShader=`varying vec3 P;
  varying float upper;
  ${i.vertexShader}`.replace("#include <begin_vertex>",`
    #include <begin_vertex>
    P=(instanceMatrix*vec4(position,1.)).xyz;upper=normal.y;
  `),i.fragmentShader=`varying vec3 P;
  varying float upper; uniform float cold,wet; uniform sampler2D rugged;
  ${i.fragmentShader}`.replace("#include <color_fragment>",`
   #include <color_fragment>
   vec3 n=texture2D(rugged,P.xy*.321+P.z*.182).rgb;
   vec3 q=texture2D(rugged,P.xz*1.21+P.y*.344).rgb;
   float moss=smoothstep(.32,.915,upper*.262+.596*n.r-.32*q.r);
   diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.126,.198,.053),moss);
   diffuseColor.rgb*=.367+.53*n.r+.68*q.r+.19*q.b;
   diffuseColor.rgb=mix(diffuseColor.rgb*(1.-wet*.247),vec3(.822,.891,.973),cold*smoothstep(.395,.73,upper-.16+q.r*.49));
  `)};function mm(i,e){let t=new Ba(1,i),n=t.attributes.position,s=[];for(let r=0;r<n.count;r++){let a=n.getX(r),o=n.getY(r),c=n.getZ(r),l=Gt(a*2.89+e+c*2.09,o*2.516),h=.79+.386*l;n.setXYZ(r,a*h+.193*o,Math.min(.853,o*h),c*h+.064*a);let d=Ve(.68+.49*o+.263*l,.32,1.45);s.push(d,d,d*1.034)}return t.setAttribute("color",new Ke(s,3)),t.computeVertexNormals(),t}var Cy=mm(1,401),Ry=mm(0,616),Qc=[6642260,5788754,4934214,7627599,6444880,5327943,7630694,8812641];function Py(i,e,t){let{root:n,a:s,b:r,center:a}=e,o=Dt(9451+i.key+s),c=[],l=[],h=[],d=[],u=(b,x)=>i.contour(b,x),f=(b,x)=>t?.some(y=>Math.hypot(y.s-b,y.d-x)<y.r);function g(b,x,y,E=y,T=y,A=!1){let I=u(b,x);if(I<Et-E&&i.gapEdge(b)<=0)return;let N=i.z(b)+x,P=Qc[o()*Qc.length|0];(A?c:l).push([-b,I-.084*E,N,y,E,T,o()*6.28,(o()-.5)*.51,(o()-.5)*.67,P])}let _=(b,x,y,E=0)=>{let T=u(b,x);if(T<Et-.02&&!(i.gapEdge(b)>12&&T>-22)||i.gapEdge(b)>2&&qe(x)<25||f(b,x))return;let A=(.248+.146*o())*(E?.931:1),I=o()>.72?3:o()*3|0;h.push(-b,T-.072*y,i.z(b)+x,y),d.push(A*y*(o()>.49?1:-1),I,.21+.6*o(),o())};for(let b=0;b<1340;b++){let x=s+o()*(r-s),y=-14-o()*150;if(Gt(x*.037+i.key,y*.083)*.69+Gt(x*.186,y*.21)*.31<.423+.219*(1-pe(-y,18,83)))continue;let T=(1.83+Math.pow(o(),.74)*6.03)*(1-pe(-y,81,163)*.33)*(.66+.5*Gt(x*.061,y*.042));_(x,y,T,1)}for(let b=0;b<13;b++){let x=s+o()*(r-s),y=-9-o()*23;if(o()>.29){let E=1.6+o()*3.48;Gt(.105*x,.051*y)>.61&&_(x,y,E);for(let T=0;T<4;T++)_(x+o()*6.3,y-2-o()*6,(.37+o()*.63)*E)}for(let E=0;E<9;E++)g(x+o()*4,y+o()*3,.258+o()*.89,.122+o()*.811,.247+o()*.651)}for(let b=0;b<12;b++){let x=s+o()*(r-s),y=(o()>.42?1:-1)*(3.17+o()*14),E=.131+Math.pow(o(),2)*.764;if(!f(x,y))for(let T=0;T<10;T++){let A=E*(.236+o()*.921);g(x+o()*4,y+(y>0?1:-1)*o()*2.65,A,A*(.49+.392*o()),A*(.59+.72*o()),A<.31)}}for(let b=0;b<516;b++){let x=s+o()*(r-s),y=(1.64+Math.pow(o(),1.832)*3.4)*(o()>.37?1:-1);if(i.gapEdge(x)>4.14||i.path(x)<Et-.61)continue;let E=.048+.126*Math.pow(o(),3.5);g(x,y,E,E*(.41+.59*o()),E,!0)}for(let b of i.slides)if(b.kind===2)for(let x of[b.start,b.end]){if(x<s||x>=r)continue;let y=x===b.start?1:-1;for(let E=0;E<316;E++){let T=o()*81-51,A=x+y*(5.76+(o()-.3)*4.29),I=u(A,T),N=u(x-4.2*y,T);if(I>N-1.19||I<-32)continue;let P=.711+o()*2.521,O=1.04+o()*2.164,G=Lt(I,N-2.62);l.push([-A,G,i.z(A)+T,P,Lt(N-G-.11,O*1.81),O,o()*3.143,.26*o(),.21*o(),Qc[o()*Qc.length|0]])}}let m=new qn(new _t(-a,1,-88),93.5);cm(n,Ay,h,d,m);let p=Js(Cy,id,l,n,!1);p&&(p.castShadow=!0);let v=Js(Ry,id,c,n,!1);v&&(v.castShadow=!1);let S=[],M=[];for(let b=0;b<1470;b++){let x=s+o()*(r-s),y=(o()<.22?-1:1)*(1.95+Math.pow(o(),1.5)*21.504),E=Gt(x*.466+i.index,y*.298),T=E>.763&&o()<.29?3:E>.492&&o()<.247?2:E>.342&&o()<.361?1:0,A=(T===0?.319:T===2?.714:.53)*(.538+.672*o())*(1+pe(qe(y),2.4,12)*.66)*(.541+.831*Gt(x*.084,y*.164));if(u(x,y)<Et-.1||i.gapEdge(x)>6||qe(y+8.7+$(x*.133)*2.3+Ae(x*.297))<.63)continue;let N=T===0?5:3;for(let P=0;P<N;P++){let O=x+(o()-.5)*1.64,G=y+(o()-.5)*1.334;if(qe(G)<1.917)continue;let U=A*(.643+o()*.704);S.push(-O,u(O,G)-U*.148-.012,i.z(O)+G,U),M.push(U*(.716+.441*o())*(o()>.48?-1:1),P===1||o()<.49?T:0,.192+o()*.586,o())}}let w=cm(n,Ey,S,M,new qn(new _t(-a,0,0),39));return{blocks:p,bits:v,flowers:w}}function gm(i,e,t=[]){let n=e.map(s=>({...Py(i,s,t),p:s}));return(s,r)=>{dm.value=r.autumn,fm.value=r.dusk;for(let{blocks:a,bits:o,flowers:c,p:l}of n){let h=qe(s-l.center);o&&(o.visible=h<69),c&&(c.visible=h<78&&r.snow<.91),a&&(a.visible=h<94,a.castShadow=h<46)}}}function Ps(i,e){let t=i.segment(e);if(t.kind!==2)return i.path(e);let n=(e-t.start)/t.len,s=i.roll(e);return Pt(s,.6+$(e*.057+.28)*1.6,i.push(t,e,28))+(14.77+2.55*$(n*tt)+1.72*$(e*.14))*i.push(t,e,31)}function Iy(i,e,t){let n=i.segment(e),s=i.push(n,e,11,0),a=1-(n.kind===1?pe(i.path(e),Et-1.6,Et+2.6):1),o=n.kind===2?s:0,c=Ps(i,e)+a*(.112*$(t*2.439)+.041*$(t*3.86))+o*.266*$(t*1.86),l=En(i.z(e+3)-i.z(e-3),6),h=-En(Ps(i,e+3.86)-Ps(i,e-3.86),7.72),d=Ve(h,-.41,.43)+a*.033*$(t*2.56)+o*(.042*$(t*1.86)+.043);return{boat:a,flight:o,y:c,yaw:l,pitch:d}}function xm(i){let e=new Oc({canvas:i,preserveDrawingBuffer:!1,alpha:!1,powerPreference:"high-performance"});e.shadowMap.enabled=!0,e.shadowMap.type=Hs,e.info.autoReset=!1;let t=new ds,n=new dn(25,innerWidth/innerHeight,.67,610),s=new _t,r=Up(t),a=Fp(e),o=Wp();t.add(o.root);let c,l,h,d,u,f=-1,g=0,_=0,m=lm(t,e),p=Jp(t,o),v=rm(t),S=om(t);function M(x,y,E=2){g=x,_=y,e.setSize(x,y,!1),n.aspect=x/y,a.resize(x,y,E),f=E,m.resize(x,y,E)}function w(x){if(c){t.remove(c);let y=new Set;c.traverse(E=>{E.isInstancedMesh&&E.dispose(),E.geometry&&!E.geometry.userData.keep&&y.add(E.geometry)});for(let E of y)E.dispose()}h=x,c=je(t),m.load(h),l=$p(h,c),u=nm(h,l.plots),d=gm(h,l.plots,u.occupied)}function b(x){let{time:y,distance:E,night:T,dusk:A,autumn:I=0,view:N="play",yaw:P,elev:O,zoom:G=1,aim:U=0,kick:ne=0}=x,{boat:q,flight:W,y:L,yaw:k,pitch:ie}=Iy(h,E,y),V=h.z(E),ee=n.aspect,Y=x.trip?.gear===2?1:0,Z=x.trip?.gear===1?1:0,X=Y*pe(h.gapEdge(E),-14,1)*.613,Q=Z?pe(E-h.gates[x.trip.gateIndex-1].mark,-15.1,-2)*.734:0,de=new _t(-E,L,V);o.root.position.copy(de),o.root.rotation.set(q*.029*$(y*2.1)+W*.069*$(y*.964),k,ie,"YZX"),o.animate(y,E,q,W,ie,x.speed/4,(Nt,Se)=>{let Zt=-Nt*Ae(ie)-Se*$(ie);return(h.path(E+Zt*Ae(k))-L-Nt*$(ie)+Se)/Ae(ie)-Se},Q,X);let he=N==="menu",ue=N==="film",le=ee<1,ge=P??-.385-.151*$(E*.039+y*.012)-.136*W-.077*q,ze=1-pe(ee,.4,1.19),Qe=(O??.034+.012*$(E*.047)+W*.062-q*.028)+.081*ze,bt=1-.093*ze,He=Ve((48.75+(3.5+6.11*ze)*W-1.23*q-(he?4:0)+2.1*$(E*.06))*bt/G,27,125),qt=2*Math.atan(Math.tan((x.fov??25.8)*tt/360)*Ve(.818/ee,1,2.16)/bt)*180/tt,It=Ve((ee-.72)*.192,0,.187),sn=x.lead??(he?le?0:.35:ue?It*.78:It),rn=He*Math.tan(qt*tt/360),en=sn*rn*ee,H=Ps(h,E)*.48+.16*(Ps(h,E-4.82)+Ps(h,E+4.82))+.1*(Ps(h,E-9)+Ps(h,E+9));s.set(-E-en*Ae(ge),H+5.38+q*.93+U+W*.51,V+en*$(ge)),n.fov=qt,n.updateProjectionMatrix(),n.position.set($(ge)*Ae(Qe),$(Qe),Ae(ge)*Ae(Qe)).multiplyScalar(He).add(s),n.lookAt(s),n.updateMatrixWorld(),x.cameraTurn=ge,r.update(x,n,s,He),l.update(E,I),d(E,x),u.tick(E,y),e.info.reset(),p(x,h,q,W,He),v.update(x,n,o,He);let{ripple:On,portrait:Bt}=S(x,o.root,h,n);return m.update(n,x,o.root,q,f,On),a.render(t,n,He),{boat:q,flight:W,pitch:ie,radius:He,yaw:k,y:L,sighting:Bt,calls:e.info.render.calls,tris:e.info.render.triangles}}return{r:e,scene:t,cam:n,train:o,resize:M,reset:w,render:b,fx:v.startFX}}var nh=[{key:"pollen",name:"\u8FFD\u98CE\u7684\u79CD\u5B50",badge:"seed",task:"order",title:"\u4ECE\u5C0F\u5230\u5927\u70B9\u79CD\u5B50\uFF0C\u8BA9\u5B83\u4EEC\u4E58\u98CE\u51FA\u53D1",fact:"\u84B2\u516C\u82F1\u7684\u51A0\u6BDB\u50CF\u5C0F\u964D\u843D\u4F1E\uFF0C\u80FD\u8BA9\u79CD\u5B50\u5728\u98CE\u91CC\u98D8\u5F97\u66F4\u4E45\u3002"},{key:"pod",name:"\u4E91\u4E0A\u7684\u8C46\u835A",badge:"leaf",task:"order",title:"\u4ECE\u5927\u5230\u5C0F\u70B9\u79CD\u5B50\uFF0C\u9001\u5B83\u4EEC\u56DE\u5230\u8349\u5730",fact:"\u6709\u4E9B\u79CD\u835A\u6210\u719F\u540E\u4F1A\u7A81\u7136\u88C2\u5F00\uFF0C\u628A\u79CD\u5B50\u5F39\u5411\u8FDC\u5904\u3002"},{key:"pool",name:"\u73CD\u73E0\u6C34\u6E7E",badge:"pearl",task:"add",title:"\u6311\u4E24\u9897\u73CD\u73E0\uFF0C\u8BA9\u6570\u5B57\u52A0\u8D77\u6765\u521A\u597D\u7B49\u4E8E",fact:"\u6709\u4E9B\u8D1D\u7C7B\u4F1A\u5206\u6CCC\u73CD\u73E0\u8D28\uFF0C\u4E00\u5C42\u5C42\u5305\u88F9\u8D77\u6765\u5C31\u6210\u4E86\u73CD\u73E0\u3002"},{key:"spray",name:"\u6D77\u8C5A\u7684\u6C14\u6CE1",badge:"wave",task:"add",title:"\u5E2E\u6D77\u8C5A\u627E\u4E24\u4E2A\u6C14\u6CE1\uFF0C\u8BA9\u6570\u5B57\u76F8\u52A0\u7B49\u4E8E",fact:"\u6D77\u8C5A\u7528\u80BA\u547C\u5438\uFF0C\u8981\u6E38\u5230\u6C34\u9762\u4E0A\uFF0C\u7528\u5934\u9876\u7684\u547C\u5438\u5B54\u6362\u6C14\u3002"},{key:"vane",name:"\u5019\u9E1F\u9886\u822A\u5458",badge:"wing",task:"wind",title:"\u627E\u51FA\u548C\u9886\u5934\u96C1\u98DE\u5F80\u540C\u4E00\u65B9\u5411\u7684\u5C0F\u96C1",fact:"\u6392\u6210\u4EBA\u5B57\u5F62\u98DE\u884C\u65F6\uFF0C\u540E\u9762\u7684\u96C1\u53EF\u4EE5\u501F\u52A9\u524D\u9762\u540C\u4F34\u6247\u7FFC\u4EA7\u751F\u7684\u4E0A\u5347\u6C14\u6D41\u3002"},{key:"glider",name:"\u5C71\u8C37\u98CE\u5411\u6807",badge:"kite",task:"wind",title:"\u770B\u6E05\u98CE\u7B5D\u7684\u5C16\u5934\uFF0C\u627E\u5230\u540C\u65B9\u5411\u7684\u98CE\u7B5D",fact:"\u98CE\u7B5D\u7EBF\u62C9\u4F4F\u98CE\u7B5D\uFF0C\u8BA9\u5B83\u8FCE\u7740\u98CE\u503E\u659C\uFF0C\u7A7A\u6C14\u4FBF\u80FD\u628A\u5B83\u6258\u8D77\u6765\u3002"},{key:"spark",name:"\u8424\u706B\u821E\u4F1A",badge:"spark",task:"pair",title:"\u7FFB\u5F00\u5149\u70B9\uFF0C\u628A\u76F8\u540C\u56FE\u6848\u7684\u8424\u706B\u866B\u914D\u6210\u5BF9",fact:"\u6709\u7684\u8424\u706B\u866B\u4F1A\u7528\u95EA\u5149\u548C\u4F19\u4F34\u4EA4\u6D41\uFF0C\u4E0D\u540C\u79CD\u7C7B\u7684\u95EA\u5149\u8282\u594F\u4E5F\u4E0D\u540C\u3002"},{key:"snow",name:"\u516D\u89D2\u96EA\u82B1",badge:"snow",task:"pair",title:"\u8BB0\u4F4F\u56FE\u6848\uFF0C\u5E2E\u76F8\u540C\u7684\u96EA\u82B1\u627E\u5230\u5F7C\u6B64",fact:"\u51B0\u6676\u5E38\u6709\u516D\u91CD\u5BF9\u79F0\u7684\u7ED3\u6784\uFF0C\u6240\u4EE5\u96EA\u82B1\u5E38\u80FD\u770B\u5230\u516D\u4E2A\u89D2\u3002"}];function js(i,e){let t=i.slice();for(let n=t.length-1;n>0;n--){let s=e()*(n+1)|0,r=t[n];t[n]=t[s],t[s]=r}return t}var Ly=[[2,0],[3,6],[1,4],[5,7]];function Dy(i,e,t,n){if(!i.lap&&!i.wild)return Ly[i.index][t];let s=Dt(i.key+e*456+t*98871),a=(e===1?i.index===3||i.wild?[2,3,6,7]:[2,3,6]:[0,1,4,5]).filter(o=>!n.has(o));return a[Math.floor(s()*a.length)]}function sd(i,e=0,t=!1){let n=Xp(i,e,t),{changes:s,beats:r,slides:a}=n,o=s.map(({s:g,part:_,kind:m,index:p})=>{let v=n.tiles[_.index-1].kind,S=g+(m===1?6:m===2?0:v===1?-19:-15),M=r.filter(b=>b.part===_.index-1).at(-1),w=Math.max(M.s+3.5,S-(m===0?13.8:16.3));return{i:p,kind:m,old:v,mark:S,cue:w,title:m===1?"\u524D\u65B9\u662F\u6E56\u6CCA":m===2?"\u94C1\u8F68\u5C3D\u5934\u662F\u5CE1\u8C37":v===1?"\u5CB8\u4E0A\u63A5\u56DE\u94C1\u8F68":"\u524D\u65B9\u662F\u964D\u843D\u8F68\u9053",landmark:m===1?"wave":m===2?"peak":"tracks",tip:m===1?"\u5C55\u5F00\u6D6E\u7B52\uFF0C\u9760\u6C34\u8F6E\u5212\u884C":m===2?"\u5C55\u5F00\u53CC\u7FFC\uFF0C\u6ED1\u7FD4\u8FC7\u5CE1\u8C37":"\u653E\u4E0B\u8F66\u8F6E\uFF0C\u6CBF\u7740\u94C1\u8F68\u524D\u8FDB"}}),c=Dt(n.key+4489),l=new Set,u=(!e&&!t?[a[0],a[i===3?1:a.length-1]]:js(a,c).slice(0,t?3:2).sort((g,_)=>g.start-_.start)).map((g,_)=>{let m=Dy(n,g.kind,_,l);return l.add(m),{at:g.start+g.len*.52+(g.kind===1&&g.len>110&&i===0?18.3:0),kind:g.kind,id:m,seed:c()*1e9|0,find:nh[m]}}),f=e===0&&!t?n.act.phrase.slice():Array.from({length:t?6:n.act.phrase.length},()=>Math.floor(c()*3));return new Set(f).size===1&&(f[1]=(f[0]+1)%3),{...n,gates:o,encounters:u,phrase:f}}function Ny(i,e){let t=Dt(i.seed),n={...i,age:0,timer:0,status:"active",wrong:0,done:[],selected:[],round:0,answer:-1,goal:0,flip:0},s=i.find.task,r=a=>Math.floor(t()*a);if(s==="order"){let a=e?6:5;n.values=js(Array.from({length:a},(o,c)=>c+1),t),n.reverse=i.id===1}else if(s==="add"){let a=js([1,2,3,4,5,6,7,8,9],t);n.goal=a[0]+a[1],n.values=js(a.slice(0,e?6:5),t)}else s==="wind"?(n.dirs=e?8:4,n.cycles=Array.from({length:e?4:3},()=>{let a=r(n.dirs),o=js(Array.from({length:n.dirs},(c,l)=>l).filter(c=>c!==a),t);return{target:a,values:js([a,...o.slice(0,e?4:2)],t)}}),Object.assign(n,n.cycles[0])):(n.values=js([0,1,2,0,1,2],t),n.reveal=e?1.55:2.57);return n}function _m(i){return i.find.task==="wind"?i.round+"/"+i.cycles.length:i.find.task==="pair"?i.done.length/2+"/3":i.find.task==="add"?i.selected.length?i.values[i.selected[0]]+" + ?":"? + ?":i.done.length+"/"+i.values.length}function rd(i,e,t=!1){let n=Ve(e/i.end,0,1),s=i.index,{kind:r}=i.segment(e),a=t?3*n:s,o=i.slides,c=i.lap>0?.38*$(i.key):0,l=t?n:Ve(n+c*.23,0,1),h=o.filter(S=>S.kind===1).reduce((S,M)=>at(S,i.push(M,e,18,5)),0),d=0,u=0,f=0,g=0,_=0,m=0,p=0,v=0;return t?(g=1-pe(n,0,.16),p=h*(.375+.23*$(e*.123)),d=pe(n,.393,.644)*(1-pe(n,.808,.938)),m=pe(n,.329,.674)*(1-pe(n,.786,.939)),f=pe(n,.725,.87),u=pe(n,.72,.914),_=pe(n,.818,.955)):s===0?(g=(1-pe(l,0,.16))*.75,p=h*(.274+.24*$(e*.125)),d=.55*pe(l,.52,.741)*(1-pe(l,.842,1)),u=.293*pe(l,.811,.98)):s===1?(g=.415*(1-pe(l,0,.21)),d=.83*pe(l,.413,.695)*(1-pe(l,.764,.983)),p=h*(.462+.356*Ae(e*.122))*pe(n,.27,.56),u=.78*pe(n,.68,.948),v=.25*h):s===2?(d=.539+.447*$(l*3.147),m=.877+.109*Ae(e*.0127),u=.362*pe(n,.77,.977),p=h*.211):(u=.514+.481*pe(n,.06,.38),f=.966,_=.434+.563*pe(n,.238,.741),d=.55*(1-pe(l,0,.38))),i.wild&&!t&&(d=.863*pe(n,.101,.33)*(1-pe(n,.46,.612)),m=pe(n,.16,.44)*(1-pe(n,.5,.653)),f=pe(n,.43,.687)*(1-pe(n,.74,.938)),u=pe(n,.4,.629)*(1-pe(n,.788,.983)),_=u,g=pe(n,.831,.969),p=h*(1-f)*.436),{night:u,snow:f,dawn:g,dusk:d,rain:p,aurora:_,storm:v,autumn:m}}var th=class{constructor(e,{master:t=!1,post:n=()=>{}}={}){this.route=e,this.post=n,this.master=t,this.target=t?5.94:4.28,this.s=0,this.speed=0,this.phase="travel",this.age=0,this.timer=0,this.chime=0,this.streak=0,this.top=0,this.perfect=0,this.collect=0,this.gateIndex=0,this.gear=0,this.called=-1,this.clear=0,this.slips=0,this.eventIndex=0,this.discovered=[],this.mini=null,this.kick=0,this.held=!1,this.played=-100,this.beatAge=-10,this.retry=0,this.songIndex=0,this.spell=-1,this.mistakes=0,this.stars=0,this.buffer=0,this.intro=0,this.fanfare=!1,this.pulse=0}get gate(){return this.route.gates[this.gateIndex]}get warning(){return this.phase==="travel"&&this.gate&&this.s>=this.gate.cue?this.gate:null}get beat(){return this.route.beats[this.chime]}get near(){return this.beat?this.beat.s-this.s:1/0}get margin(){return this.master?1.32:2.12}get early(){return this.s<39&&this.route.index===0&&this.route.lap===0&&!this.route.wild&&!this.master}get notes(){return this.route.phrase}get points(){return this.collect*10+this.perfect*10+this.clear*25+this.discovered.length*60+this.top*3+at(0,100-this.mistakes*10)}get answer(){return this.notes[this.songIndex]}get canPlay(){return this.phase==="travel"&&!this.warning}emit(e,t={}){this.post({type:e,...t})}state(e){this.phase=e,this.timer=0,this.held=!1,this.emit("state",{phase:e})}choose(e){if(e<0||e>2)return;if(this.phase==="reply"){this.reply(e);return}if(this.phase!=="travel")return;let t=this.warning;if(!t){this.emit("track",{gear:this.gear});return}if(t.kind!==e){if(this.age-this.beatAge<.226)return;this.beatAge=this.age,this.slips++,this.streak=0,this.emit("oops",{gear:e,answer:t.kind,tip:t.tip});return}let n=t.mark-this.s;this.gear=e,this.gateIndex++,this.clear++,this.pulse=1,this.kick=1,this.buffer=0,this.emit("shift",{gear:e,early:n>1.34})}whistle(e=!1){if(this.phase==="travel"&&(this.held=e,!(this.age-this.played<.102))){if(this.played=this.age,this.kick=1,this.canPlay&&qe(this.near)<=this.margin){this.claim(!1);return}this.emit("toot"),this.buffer=this.master?.095:.183}}release(){this.held=!1}claim(e){let t=this.beat,n=!e&&qe(this.near)<(this.master?.562:1.03);this.chime++,this.streak++,this.top=at(this.streak,this.top),this.kick=1,this.buffer=0,this.collect++,n&&this.perfect++,this.emit("caught",{beat:t,perfect:n,auto:e})}encounter(){let e=this.route.encounters[this.eventIndex++];this.s=e.at,this.speed=0,this.mini=Ny(e,this.master),this.state("encounter"),this.emit("notice",{find:e.find})}take(e){if(this.phase!=="encounter")return;let t=this.mini;if(t.status!=="active"||t.timer>0||t.age<(t.reveal||0)||t.done.includes(e)||e<0||e>=t.values.length)return;let n=t.values[e],s=t.find.task,r=()=>{this.emit("mini",{i:e,kind:"success"}),t.status="won",t.timer=3.5,this.discovered.push(t.id),this.kick=1},a=()=>{t.wrong++,t.timer=.69,t.answer=e,this.emit("mini",{i:e,kind:"miss"})};if(s==="order"){if(n!==(t.reverse?t.values.length-t.done.length:t.done.length+1))return a();if(t.done.push(e),t.done.length===t.values.length)return r()}else if(s==="wind"){if(n!==t.target)return a();if(t.round++,t.round===t.cycles.length)return r();Object.assign(t,t.cycles[t.round]),t.timer=.21}else{if(t.selected.includes(e)){s==="add"&&(t.selected=[]);return}if(t.selected.push(e),t.selected.length===2){let o=t.values[t.selected[0]];if(s==="pair"?o!==n:o+n!==t.goal)return a();if(t.done.push(...t.selected),t.selected=[],s==="add"||t.done.length===t.values.length)return r()}}this.emit("mini",{i:e,kind:"yes"})}dismiss(){this.phase==="encounter"&&(this.mini=null,this.state("travel"))}listen(){this.songIndex=0,this.spell=-1,this.state("listen")}reply(e){if(this.phase!=="reply"||this.age-this.beatAge<.129)return;this.beatAge=this.age;let t=this.answer===e;if(t?this.songIndex++:this.mistakes++,this.emit("answer",{v:e,ok:t}),this.songIndex>=this.notes.length){this.state("awaken");let n=this.collect>=Math.ceil(this.route.beats.length*.68),s=this.discovered.length>=this.route.encounters.length&&this.mistakes===0&&this.slips<=1;this.rating=[!0,n,s],this.stars=1+(n?1:0)+(s?1:0),this.emit("end")}}advance(e){if(this.timer+=e,this.age+=e,this.kick=at(0,this.kick-e*1.632),this.pulse=at(0,this.pulse-e*.681),this.buffer=at(0,this.buffer-e),this.phase==="travel"){let t=this.gate,n=this.target;!this.master&&this.early&&this.chime===0&&(n*=.92),t&&this.s>=t.cue&&(this.called!==t.i&&(this.called=t.i,this.held=!1,this.emit("warn",{gate:t})),this.gear!==t.kind&&(n*=Ve((t.mark-this.s)*.269,0,1))),this.early&&this.chime===0&&this.near<3.56&&!this.held&&(n*=.526);let s=this.route.end-7-this.s;if(s<5&&(n*=at(.14,s*.2)),this.speed=Vc(this.speed,n,4.9,e),this.s+=this.speed*e,t&&this.s>=t.mark-.018&&(this.s=t.mark,this.speed=0),this.s>=this.route.end-7){this.speed=0,this.listen();return}if(this.beat)if(this.near<-this.margin){let r=this.beat;this.streak=0,this.chime++,this.emit("lost",{beat:r})}else this.near<=0&&this.held&&!this.master?this.claim(!0):this.buffer>0&&qe(this.near)<this.margin&&this.claim(!1);this.route.encounters[this.eventIndex]?.at<=this.s&&this.encounter()}else if(this.phase==="encounter"){let t=this.mini;t.age+=e,t.timer>0&&(t.timer=at(0,t.timer-e),t.timer||(t.status==="won"?this.dismiss():(t.answer=-1,t.selected=[])))}else if(this.phase==="listen"){let t=Math.floor((this.timer-.77)/(this.master?.721:.937));t>=this.notes.length?(this.state("reply"),this.spell=-1):t>=0&&t!==this.spell&&(this.spell=t,this.emit("sing",{v:this.notes[t],i:t}))}else this.phase==="awaken"&&this.timer>=3.85&&this.state("result")}};var vm={play:'<path d="M11 6 26 16 11 26Z" fill="currentColor"/>',pause:'<path d="M10 7h3v18h-3zM19 7h3v18h-3z" fill="currentColor"/>',arrow:'<path d="M3 16h25M20 8l8 8-8 8"/>',left:'<path d="m14 7-9 9 9 9M5 16h22"/>',close:'<path d="m8 8 16 16M8 24 24 8"/>',again:'<path d="M6 14a10 10 0 1 1 1 8M6 6v8h8"/>',volume:'<path d="M4 12h5l7-6v20l-7-6H4zM21 10q6 6 0 12M24 6q10 10 0 20"/>',mute:'<path d="M4 12h5l7-6v20l-7-6H4zM21 12l8 8m0-8-8 8"/>',sun:'<circle cx="16" cy="16" r="6"/><path d="M16 2v4m0 20v4M2 16h4m20 0h4M6 6l3 3m14 14 3 3M6 26l3-3M23 9l3-3"/>',snow:'<path d="M16 2v28M4 9l24 14M4 23 28 9M12 5l4 4 4-4m-8 22 4-4 4 4M5 14l5-1-1-6M5 18l5 1-1 6m14 0-1-6 5-1M23 7l-1 6 5 1"/>',moon:'<path d="M26 21A12 12 0 0 1 12 5c-14 4-9 24 4 24q7 0 10-8Z"/><path d="m23 3 1.8 5.2L30 10l-5.2 1.8L23 17l-1.8-5.2L16 10l5.2-1.8Z"/>',leaf:'<path d="M8 24C-2 6 20 10 26 3c3 16-3 26-18 21ZM4 29 23 9M13 20l7-1M15 17v-5"/>',wave:'<path d="M3 20c9 1 9-13 18-13q7 0 7 7-6-4-9 2-1 6 9 5M3 25q4 3 7 0t7 0 7 0l4-1M6 11h1m2-4h1"/>',wing:'<path d="M4 27q-1-13 8-16L29 4q-1 7-10 10l5 .1q-4 6-10 6l2 1q-2 5-12 6ZM10 20q3-5 8-7"/>',peak:'<path d="M2 24 14 5l7 12 3-5 6 12H2ZM9 13l5 2 3-4M17 24l5-9"/>',train:'<rect x="7" y="4" width="18" height="19" rx="4"/><path d="M7 13h18M16 5v7m-5 11-5 6m15-6 5 6M9 26h14"/><circle cx="12" cy="18" r="1"/><circle cx="20" cy="18" r="1"/>',tracks:'<path d="m6 28 6-24m14 24L20 4M4 24h24M6 17h20M8 11h16M10 6h12"/>',gear0:'<circle cx="16" cy="16" r="12"/><circle cx="16" cy="16" r="3.5"/><path d="M16 5v7m0 8v7M5 16h7m8 0h7M8 8l5 5m6 6 5 5M8 24l5-5m6-6 5-5M8 28h16"/>',gear1:'<path d="M3 19h26l-5 6H9Zm13-3V3L6 16h10Zm4-10 6 10h-6ZM3 28q4-2 7 0t7 0 7 0l4-.5"/>',gear2:'<path d="M16 12 7 7 1 6l3 6 9 5-8-1 4 4 5 2-2 6 4-2 4 2-2-6 5-2 4-4-8 1 9-5 3-6-6 1ZM16 12v10"/>',bell:'<path d="M6 23h20l-3-6v-3a7 7 0 0 0-14 0v3ZM13 26q3 4 6 0M14 7V5q2-4 4 0v2M5 14q0-5 3-7M27 14q0-5-3-7M9 19h14"/>',whistle:'<path d="M6 22h20v4H6zM9 19v-6h14v6zM11 13l-1-4h12l-1 4M12 29h8M6 10 3 8m23 2 3-2M12 5q0-2 2-3m4 3q0-2 2-3"/>',album:'<path d="M16 9Q9 4 3 6v19q5-2 13 2 8-4 13-2V6q-6-2-13 3v18M7 11l5 1.5M7 16l4 1M20 12l5-1m-5 6 5-1"/>',film:'<path d="M4 9 16 5l12 4v14l-12 4-12-4zM4 14l6 2 5-4 7 7 6-4M16 5v3"/><circle cx="21" cy="11" r="1.4"/>',config:'<circle cx="16" cy="16" r="4.4"/><path d="m14 3 4 0 1 3 3 1 3-1 2 3-2 3 1 2 3 1v3l-3 1-1 3 1 3-3 2-3-2-2 1-1 3h-3l-1-3-3-1-3 1-2-3 2-3-1-2-3-1v-3l3-1 1-3-1-3 3-2 3 2 2-1z"/>',camera:'<path d="M3 10h7l2-4h8l2 4h7v16H3z"/><circle cx="16" cy="17" r="5.3"/><circle cx="25" cy="13" r=".5"/>',hide:'<path d="M2 16q5-8 14-8t14 8q-5 8-14 8T2 16Z"/><circle cx="16" cy="16" r="4"/><path d="m5 4 22 24"/>',expand:'<path d="M5 13V5h8m6 0h8v8m0 6v8h-8m-6 0H5v-8"/>',home:'<path d="M4 15 16 4l12 11m-3-2v14h-7v-9h-4v9H7V13"/>',bulb:'<path d="M12 23h8c0-4 5-5 5-11a9 9 0 1 0-18 0c0 6 5 7 5 11ZM13 27h6M16 22v-7m-3-2 3 3 3-3"/>',gem:'<path d="m5 6 22 0 3 8-14 15L2 14zm-3 8h28m-20-8 2 8 4 15 4-15 2-8"/>',seed:'<path d="M8 29q12-10 9-17M17 12q-6-2-9 1m9-1-8-5m8 5-4-9m4 9 3-9m-3 9 9-7m-9 7 10-1m-10 1 8 5"/><ellipse cx="9" cy="26" rx="1.8" ry="3.3" transform="rotate(43 9 26)"/>',pearl:'<circle cx="15" cy="18" r="10"/><path d="M9 17q1-4 5-5M24 2v6m-3-3h6"/>',kite:'<path d="M14 4 25 1l3 11-12 9ZM25 1l-9 20m-2-17 14 8M16 21q-2 7-7 3t-6 4"/>',spark:'<path d="M16 2q1 12 12 14-11 2-12 14Q14 18 4 16 14 14 16 2Z" fill="currentColor"/><path d="M5 4v5m-2-2h5m18 16v5m-2-2h5"/>',star:'<path d="m16 3 4 8 9 1-6.5 7 1.5 9-8-4-8 4 1.5-9L3 12l9-1Z"/>',check:'<path d="m5 16 7 7L27 8"/>',heart:'<path d="M16 28C13 24 2 19 3 11c1-7 9-9 13-3 4-6 12-4 13 3 1 8-10 13-13 17Z"/>',download:'<path d="M16 3v17m-6-6 6 6 6-6M4 21v6h24v-6"/>',shuffle:'<path d="M3 8h4q5 0 9 8t8 8h4m-4-4 4 4-4 4M3 24h5q3 0 5-4m6-8q2-4 5-4h4m-4-4 4 4-4 4"/>',petal:'<path d="M16 11C9-3 3 8 9 12-4 15 4 25 10 21c-2 13 12 13 11 0 7 6 15-6 2-9 6-8-5-12-7-1Z"/><circle cx="16" cy="16" r="3"/>',compass:'<circle cx="16" cy="16" r="12"/><path d="M21 8 18 18 9 23l4-10zM16 1v4m0 22v4M1 16h4m22 0h4"/>'},ym=(i,e="1em",t="")=>`<svg class="ico ${t}" aria-hidden="true" viewBox="0 0 32 32" width="${e}" height="${e}" stroke="currentColor" fill="none" stroke-width="1.97" stroke-linecap="round" stroke-linejoin="round">${vm[i]||vm.spark}</svg>`,Mm='<svg aria-hidden="true" viewBox="0 0 280 86" class="crest" fill="none" stroke="currentColor" stroke-linecap="round"><defs><g id="port-wing"><path d="M116 42C90 22 43 39 7 25c10 15 25 19 56 18 20-1 37 1 47 6M104 53C79 43 59 53 24 42c11 10 24 13 43 12 17-.9 22-.7 29 2m-4 3C78 55 62 62 45 57Q59 65 81 62l14-1" stroke-width="1.8"/><path d="M110 52 94 63 64 69q27 3 49-11M7 25q10 6 42 7"/><path d="M115 39Q94 28 56 34T7 25q10 14 56 12t52 2Z" fill="currentColor" stroke="none"/></g></defs><use href="#port-wing"/><use href="#port-wing" transform="translate(280 0) scale(-1 1)"/><circle cx="140" cy="44" r="25" stroke-width="1.9"/><circle cx="140" cy="44" r="20"/><circle cx="140" cy="44" r="31" stroke-dasharray=".4,4.468" stroke-width="2.5"/><path d="m140 7 5 31 23 6-23 5-5 31-5-31-23-5 23-6Z" fill="currentColor"/><path d="m123 27 34 34m-34 0 34-34M103 28l-2-7-7-2 7-2 2-7 2 7 7 2-7 2ZM177 28l-2-7-7-2 7-2 2-7 2 7 7 2-7 2Z"/><circle cx="140" cy="44" fill="#775435" r="4"/></svg>';var ui=i=>document.getElementById(i),Ge=ui,Ze=ym,Ot=(i,e,t="",n="")=>`<button data-do="${i}" class="${t}" ${n}>${e}</button>`,Sm=i=>`<div class="postcard plate-${i}" role="img" aria-label="${Cs[i].spirit}"></div>`,Uy=Ot("close",Ze("close"),"circle dismiss",'aria-label="\u5173\u95ED"'),ih=(i,e="")=>`<div class="heading">${e?`<div class="kicker">${e}</div>`:""}<h2>${i}</h2></div>`,Fy=["leaf","wave","wing"],Oy=["\u4F4E\u97F3","\u4E2D\u97F3","\u9AD8\u97F3"],bm=i=>`<span class="timbre s${i}">${Ze(Fy[i])}</span>`;function wm(i,e){return i.find.task==="pair"?i.id===7?Ze(["snow","spark","sun"][e]):Ze(["moon","leaf","petal"][e]):i.find.task==="wind"?`<span class="wind-dir" style="rotate:${e*(360/i.dirs)+(i.id===4?0:45)}deg">${Ze(i.id===4?"gear2":"kite")}</span>`:`<span class="number">${e}</span>`}function By(i){return i.status==="won"?"\u53D1\u73B0\u4E86"+i.find.name:i.age<i.reveal?"\u8BB0\u4F4F\u6BCF\u4E00\u5BF9\u56FE\u6848\u7684\u4F4D\u7F6E":i.find.task==="add"?i.find.title+" "+i.goal:i.find.title}function zy(i){return i.reduce((e,t)=>e+(t?.stars||0),0)}function Tm(){document.querySelectorAll("[data-i]").forEach(L=>L.outerHTML=Ze(L.dataset.i)),Ge("crest").innerHTML=Mm,Ge("gears").innerHTML=Xc.map((L,k)=>Ot("gear-"+k,Ze("gear"+k)+`<span>${L}</span><small>${k+1}</small>`,"key",'aria-label="'+L+'"')).join("");let i=Array.from(Ge("gears").children),e=Ge("modal"),t=document.body,n="",s,r=-1,a=-1,o="",c="",l="",h="",d="",u=0,f=-1,g=0;function _(L,k=!0){let ie=Ge(L);k===ie.hidden&&(ie.hidden=!k)}let m=L=>{Ge("sound").innerHTML=Ze(L?"volume":"mute"),Ge("sound").setAttribute("aria-label",L?"\u9759\u97F3":"\u5F00\u542F\u58F0\u97F3"),Ge("sound").title=L?"\u9759\u97F3":"\u5F00\u542F\u58F0\u97F3"};function p(L,k=2e3){if(h===L&&Ge("message").classList.contains("show"))return;let ie=Ge("message");h=L,ie.innerHTML=L,ie.classList.add("show"),clearTimeout(s),s=setTimeout(()=>{ie.classList.remove("show"),h=""},k)}function v(){clearTimeout(s),clearTimeout(u),Ge("message").classList.remove("show"),Ge("gain").innerHTML="",Ge("gain").classList.remove("gain-show"),c="",o="",r=-1,a=-1,l="",f=-1,d="",h="",Ge("instruction").hidden=!0,Ge("guide").hidden=!0,Ge("travel").dataset.state="",t.dataset.stage=""}function S(L,k,ie){if(v(),n=L,t.dataset.view=L,_("welcome",L==="menu"),_("travel",L==="play"),_("scenic",L==="film"),_("pause",L==="play"),_("leave",L==="film"),_("preferences",L==="menu"),_("corner"),_("modal",!1),e.innerHTML="",t.classList.remove("clean"),m(k.settings.sound),L==="menu"){let V=k.chapters.some(ee=>ee?.stars);Ge("depart").querySelector("span").textContent=V?"\u7EE7\u7EED\u65C5\u884C":"\u5F00\u59CB\u65C5\u884C"}if(L==="play"){let V=ie.route;Ge("actIcon").innerHTML=Ze(V.wild?"shuffle":V.act.icon),Ge("line-name").textContent=V.wild?"\u65E0\u5C3D\u56DB\u5B63":V.act.name,Ge("distance").innerHTML="<span></span>"+V.encounters.map(ee=>`<i style="left:${(100*ee.at/V.end).toFixed(2)}%"></i>`).join(""),Ge("score").querySelector("small").textContent="/ "+V.beats.length,Ge("epilogue").innerHTML=`<span>${Ze("spark")}\u3000${V.act.sign}\u4E4B\u6B4C\u3000${Ze("spark")}</span><h2>${V.act.spirit}\u9192\u6765\u4E86</h2>`,E(ie)}}function M(L,k="shake"){let ie=typeof L=="string"?Ge(L):L;ie&&(ie.classList.remove(k),ie.offsetWidth,ie.classList.add(k))}function w(L,k){let ie=Ge("gain");ie.innerHTML=L.type==="lost"?"":`<span>${L.perfect?"\u5B8C\u7F8E\u5408\u62CD":"\u6536\u96C6\u98CE\u94C3"}</span><small>${k.streak>1?k.streak+" \u8FDE\u54CD\u3000":""}+${L.perfect?20:10}</small>`,L.type!=="lost"?(M("gain","gain-show"),M("score","pop")):k.chime<4&&!k.collect&&p(k.master?"\u7B49\u98CE\u94C3\u9760\u8FD1\u5149\u5708\uFF0C\u518D\u6309\u4E00\u4E0B\u9E23\u7B1B":"\u53EF\u4EE5\u4E00\u76F4\u6309\u4F4F\u9E23\u7B1B\uFF0C\u8BD5\u7740\u63A5\u4F4F\u4E0B\u4E00\u53EA\u98CE\u94C3")}function b(L,k){(L.type==="caught"||L.type==="lost")&&w(L,k),L.type==="warn"&&M("gears","glance"),L.type==="oops"&&(M(i[L.gear]),p(L.tip,1700)),L.type==="shift"&&(p(["\u8F66\u8F6E\u5C31\u4F4D\uFF0C\u7EE7\u7EED\u6CBF\u8F68\u9053\u524D\u8FDB","\u6D6E\u7B52\u5C55\u5F00\uFF0C\u6C34\u8F6E\u51C6\u5907\u5212\u6C34","\u98CE\u7FFC\u5C55\u5F00\uFF0C\u51C6\u5907\u817E\u7A7A"][L.gear],1620),M(i[L.gear],"pop")),L.type==="track"&&p("\u73B0\u5728\u7528"+Xc[L.gear]+"\u884C\u9A76\uFF0C\u5730\u5F62\u53D8\u5316\u65F6\u518D\u5207\u6362",1620),L.type==="answer"&&M(Ge("sing").querySelector('[data-do="key-'+L.v+'"]'),L.ok?"pop":"shake"),L.type==="mini"&&L.kind==="miss"&&M(Ge("minigame").querySelector('[data-do="tile-'+L.i+'"]')),L.type==="state"&&(Ge("message").classList.remove("show"),L.phase==="encounter"?c="":L.phase==="listen"&&(l=""))}function x(L){let k=L.mini,ie=k.find.task,V=k.age<k.reveal,ee=k.status==="won",Y=[L.eventIndex,k.round,k.status,V,k.wrong,k.answer,k.selected.join(""),k.done.join("")].join("|");if(c===Y)return;let Z=Ge("minigame");c||(Z.innerHTML=`<div class="puzzle ${ie}"><div class="event-line"><div class="kicker">${Ze(k.find.badge)}\u3000\u65C5\u9014\u5947\u9047\u3000\xB7\u3000${k.find.name}</div><span class="stamp-count"></span></div><h3></h3><div class="pbox"><div class="puzzle-target"></div><div class="pieces"></div></div><div class="fact"></div><div class="puzzle-foot"></div></div>`,Z.querySelector(".pieces").innerHTML=k.values.map((le,ge)=>Ot("tile-"+ge,"","piece",'style="--i:'+ge+'"')).join("")),c=Y;let X=le=>Z.querySelector(le),Q=X(".pieces");X(".puzzle").classList.toggle("prize",ee),X(".stamp-count").textContent=ee?"\u5DF2\u6536\u5F55":_m(k),X("h3").textContent=By(k);let de=X(".puzzle-target");de.hidden=ie!=="wind",de.hidden||(de.innerHTML=`<span class="leader">${wm(k,k.target)}</span>`);for(let le=0;le<k.values.length;le++){let ge=Q.children[le],ze=k.done.includes(le),Qe=k.selected.includes(le),bt=ie==="pair"&&!V&&!Qe&&!ze,He=k.answer===le||k.answer>=0&&Qe;ge.innerHTML=bt?Ze(k.find.badge):wm(k,k.values[le]),ge.className="piece"+(ze?" done":"")+(Qe?" chosen":"")+(bt?" back":"")+(He?" miss":""),ge.setAttribute("aria-label",bt?"\u7FFB\u5F00\u7B2C"+(le+1)+"\u4E2A\u56FE\u6848":ie==="wind"?"\u65B9\u5411 "+(le+1):ie==="pair"?"\u56FE\u6848 "+(k.values[le]+1):String(k.values[le])),ge.disabled=ze||V}let he=X(".fact");he.hidden=!ee,ee&&(he.innerHTML=Ze(k.find.badge)+"<p>"+k.find.fact+"</p>");let ue=X(".puzzle-foot");ue.innerHTML=ee?Ot("skip","\u7EE7\u7EED\u65C5\u884C "+Ze("arrow"),"gold"):Ot("skip","\u8FD9\u6B21\u5148\u8D70 "+Ze("arrow"),"text-btn"),k.answer>=0&&ue.insertAdjacentHTML("afterbegin","<span>\u518D\u8BD5\u8BD5</span>")}function y(L){let k=L.phase==="listen",ie=k?L.spell:L.songIndex,V=L.phase+ie+"-"+L.mistakes;if(l===V)return;let ee=Ge("sing"),Y=L.route.act.spirit;l||(ee.innerHTML=`<div class="melody"><div class="song-prompt"></div><div class="sheet"></div><div class="instruments">${Oy.map((Q,de)=>Ot("key-"+de,bm(de)+Q,"music-key")).join("")}</div><div class="again">${Ot("listen",Ze("again")+"\u518D\u542C\u4E00\u904D","text-btn")}</div></div>`),l=V;let Z=ee.querySelector(".song-prompt");Z.textContent=k?"\u542C\u542C"+Y+"\u7684\u65CB\u5F8B":L.mistakes?"\u8DDF\u7740\u4EAE\u8D77\u7684\u56FE\u6848\uFF0C\u518D\u8BD5\u4E00\u6B21":"\u8F6E\u5230\u4F60\u4E86\uFF0C\u6309\u987A\u5E8F\u594F\u54CD\u65CB\u5F8B";let X=ee.querySelector(".sheet");X.innerHTML=L.notes.map((Q,de)=>{let he=k?de<=ie:de<L.songIndex,ue=k?de<=ie:!L.master||he||L.mistakes>0;return`<span class="note-slot${de===ie?" current":he?" played":""}">${ue?bm(Q):"\xB7"}</span>`}).join(""),ee.querySelectorAll(".music-key").forEach((Q,de)=>{Q.disabled=k,Q.classList.toggle("ringing",k&&L.notes[ie]===de),Q.classList.toggle("help",!k&&(!L.master&&L.route.index===0||L.mistakes>0)&&L.answer===de),k&&L.notes[ie]===de&&M(Q,"pop")}),ee.querySelector(".again").style.visibility=k?"hidden":"visible"}function E(L){let k=L.phase==="travel",ie=L.phase==="reply"||L.phase==="listen";if(o!==L.phase&&(o=L.phase,t.dataset.stage=o,_("gain",k),_("touch-panel",k),_("minigame",o==="encounter"),_("sing",ie),_("epilogue",o==="awaken"),_("guide",!1),_("score",o!=="awaken"),_("track-status",o!=="awaken"),_("corner",o!=="awaken"&&o!=="result")),o==="encounter"&&x(L),ie&&y(L),!k)return;f!==L.collect&&(f=L.collect,Ge("score").querySelector("b").textContent=L.collect);let V=(L.s/(L.route.end-7)).toFixed(4);a!==V&&(Ge("distance").firstChild.style.transform="scaleX("+V+")",a=V);let ee=L.warning,Y=!L.master&&L.route.index===0&&L.route.lap===0,Z=L.canPlay&&T(L);if(Ge("blow").classList.toggle("ready",!!Z),Ge("blow").classList.toggle("down",L.held),r!==ee?.i&&(r=ee?.i,_("guide",!!ee),ee&&(Ge("guide").innerHTML=`${Ze(ee.landmark)}<div><strong>${ee.title}</strong><small>${Y?"\u8BF7\u5207\u6362\u5230"+Xc[ee.kind]:"\u9009\u62E9\u5408\u9002\u7684\u884C\u9A76\u65B9\u5F0F"}</small></div><div class="limit"><b></b></div>`)),ee){let Q=ee.mark-L.s;Ge("guide").querySelector(".limit").style.setProperty("--n",Ve(Q/(ee.mark-ee.cue),0,1)*360+"deg"),Ge("guide").querySelector("b").textContent=Q<.22?"\uFF1F":Math.ceil(Q)+"m"}for(let Q=0;Q<3;Q++)i[Q].classList.toggle("active",L.gear===Q),i[Q].classList.toggle("calling",!!ee&&ee.kind===Q&&(Y||!L.master&&ee.mark-L.s<3.64||L.speed<.19)),i[Q].getAttribute("aria-pressed")!==String(L.gear===Q)&&i[Q].setAttribute("aria-pressed",L.gear===Q);let X="";ee?X=L.s>=ee.mark-.11?"\u5217\u8F66\u505C\u7A33\u4E86\uFF0C\u9009\u597D\u5F62\u6001\u5C31\u80FD\u7EE7\u7EED":ee.i===0?"\u70B9\u5DE6\u4E0B\u89D2\u7684\u6309\u94AE\u5207\u6362\u5F62\u6001":"":L.s<12&&L.chime===0?X="\u6536\u96C6\u98CE\u94C3\uFF0C\u5524\u9192<ins>"+L.route.act.spirit+"</ins>":L.chime===0&&L.s>=12?X=Z?"<ins>\u73B0\u5728\u9E23\u7B1B\uFF01</ins>":"\u98CE\u94C3\u8FDB\u5165\u5149\u5708\u65F6\uFF0C\u70B9<ins>\u9E23\u7B1B</ins>":L.chime<3&&Y?X="\u8E29\u51C6\u8282\u62CD\u5F97\u53CC\u500D\u5206\uFF0C\u4E5F\u80FD<ins>\u957F\u6309\u9E23\u7B1B</ins>":L.s>L.route.end-18&&(X="\u51C6\u5907\u56DE\u5E94"+L.route.act.spirit+"\u7684\u547C\u5524"),d!==X&&(d=X,Ge("instruction").innerHTML=X,_("instruction",!!X))}function T(L){return Math.abs(L.near)<=L.margin}function A(L,k,ie){t.classList.toggle("clean",L),Ge("freeze").innerHTML=Ze(k?"play":"pause"),Ge("freeze").setAttribute("aria-label",k?"\u7EE7\u7EED\u884C\u9A76":"\u6682\u505C\u884C\u9A76"),Ge("sunlight").textContent=["\u968F\u884C\u5149\u5F71","\u6674\u65E5","\u665A\u971E","\u6781\u5149","\u98CE\u96EA"][ie]}function I(L,k,ie,V){Ge("seek").matches(":active")||(Ge("seek").value=String(k/L.end));let ee=k/L.end<.15?"\u94C3\u8349\u7267\u539F":k/L.end<.438?"\u6C89\u661F\u4E4B\u6D77":k/L.end<.786?"\u7EEF\u7FBD\u5CE1\u6E7E":"\u6781\u5149\u96EA\u5883";Ge("place").textContent!==ee&&(Ge("place").textContent=ee);let Y=Ge("photo-clue"),X=(ie?.id??-1)+"-"+V.filter(Boolean).length;Y.dataset.mark!==X&&(Y.dataset.mark=X,Y.classList.toggle("nearby",!!ie),Y.innerHTML=Ze("camera")+" "+(ie?Cs[ie.id].spirit+"\u5165\u955C\u4E86\uFF0C\u6309\u4E0B\u5FEB\u95E8":"\u661F\u7075\u7559\u5F71\u3000"+V.filter(Boolean).length+" / 4"))}function N(L,k,ie=!0){e.dataset.kind=L,e.hidden=!1,e.innerHTML=`<div class="window ${L}">${ie?Uy:""}${k}</div>`,e.scrollTop=0,Ge("corner").hidden=!0;for(let V of["travel","welcome","scenic"])Ge(V).inert=!0}function P(){e.hidden=!0,e.innerHTML="",Ge("corner").hidden=t.dataset.stage==="awaken";for(let L of["travel","welcome","scenic"])Ge(L).inert=!1}function O(L){N("pause-window",ih("\u7A0D\u4F5C\u505C\u7559",L.route.act.name+"\u3000\xB7\u3000"+(L.master?"\u8282\u594F\u6311\u6218":"\u8F7B\u677E\u65C5\u884C"))+`<div class="pause-text">${Ze("bell")} ${L.collect} / ${L.route.beats.length}<span></span>${Ze("spark")} ${L.discovered.length} / ${L.route.encounters.length}</div>
       <div class="button-column">${Ot("close",Ze("play")+"\u7EE7\u7EED\u65C5\u884C","gold")}${Ot("settings",Ze("config")+"\u8BBE\u7F6E\u4E0E\u73A9\u6CD5","outline")}${Ot("restart",Ze("again")+"\u4ECE\u5934\u518D\u6765","outline")}${Ot("home",Ze("home")+"\u8FD4\u56DE\u9996\u9875","text-btn")}</div>`)}function G(L,k){function ie(Y,Z,X,Q){return`<div class="choice"><span>${Z}</span><div>${X.map((de,he)=>Ot("opt-"+Y+"-"+he,de,"option"+(L[Y]===Q[he]?" on":""),'aria-pressed="'+(L[Y]===Q[he])+'"')).join("")}</div></div>`}let V=ih("\u65C5\u884C\u8BBE\u7F6E")+`<div class="settings-block">
      ${ie("sound","\u603B\u58F0\u97F3",["\u5F00","\u5173"],[!0,!1])}
      ${ie("music","\u80CC\u666F\u97F3\u4E50",["\u5F00","\u5173"],[!0,!1])}
      ${ie("effects","\u65C5\u9014\u97F3\u6548",["\u5F00","\u5173"],[!0,!1])}
      ${ie("quality","\u753B\u8D28",["\u81EA\u52A8","\u6D41\u7545","\u7CBE\u7EC6"],["auto","lite","high"])}
      ${ie("master","\u73A9\u6CD5",["\u8F7B\u677E\u65C5\u884C","\u8282\u594F\u6311\u6218"],[!1,!0])}</div>
      <p class="discrete">${k?"\u5207\u6362\u73A9\u6CD5\u4F1A\u4ECE\u4E0B\u4E00\u8D9F\u65C5\u884C\u751F\u6548\u3002":""}\u6311\u6218\u6A21\u5F0F\u8F66\u901F\u66F4\u5FEB\uFF0C\u98CE\u94C3\u9700\u9010\u4E2A\u70B9\u6309\uFF0C\u7AE0\u672B\u9760\u8BB0\u5FC6\u91CD\u594F\u3002</p>
      <div class="tips">
        <p>${Ze("whistle")}<span>\u98CE\u94C3\u8FDB\u5149\u5708\u65F6\u9E23\u7B1B\u3002\u8F7B\u677E\u6A21\u5F0F\u53EF\u957F\u6309\uFF0C\u7CBE\u51C6\u70B9\u6309\u5F97\u53CC\u500D\u5206\u3002</span></p>
        <p>${Ze("gear2")}<span>\u9047\u5230\u94C1\u8F68\u3001\u6E56\u9762\u6216\u5CE1\u8C37\uFF0C\u5206\u522B\u5207\u6362\u94C1\u8F6E\u3001\u6D6E\u821F\u6216\u98CE\u7FFC\u3002\u9009\u9519\u53EF\u4EE5\u518D\u8BD5\u3002</span></p>
        <p>${Ze("spark")}<span>\u5B8C\u6210\u5947\u9047\uFF0C\u8DDF\u968F\u661F\u7075\u7684\u97F3\u7B26\u6F14\u594F\u3002\u952E\u76D8\u7528 1\u30012\u30013 \u5207\u6362\u6216\u5F39\u594F\uFF0C\u7A7A\u683C\u9E23\u7B1B\uFF0CEsc \u6682\u505C\u3002</span></p>
      </div><div class="actions">${Ot("full",Ze("expand")+"\u5168\u5C4F","outline")}${Ot("close","\u5B8C\u6210","gold")}</div>`,ee=e.querySelector(".window")?.scrollTop||0;N("options",V),e.querySelector(".window").scrollTop=ee}function U(L,k=0){let ie=L.chapters.filter(he=>he?.stars).length,V=L.known.length,ee=L.photos.filter(Boolean).length,Y=ih("\u56DB\u5B63\u56FE\u9274")+`<div class="tabs">${Ot("atlas-0","\u661F\u7075\u3000"+ie+"/4",k===0?"selected":"")}${Ot("atlas-1","\u5947\u9047\u3000"+V+"/"+nh.length,k===1?"selected":"")}${Ot("atlas-2","\u7559\u5F71\u3000"+ee+"/4",k===2?"selected":"")}</div>`,Z=Cs.map((he,ue)=>{let le=L.chapters[ue];return Ot("play-"+ue,`${Sm(ue)}<div class="postcard-info"><div><small>${he.sign} \xB7 ${he.spirit}</small><strong>${he.name}</strong></div>${le?.stars?ne(le.stars):Ze("play")}</div>${le?.best?'<div class="record">\u6700\u9AD8 '+le.best+" \u5206</div>":""}`,"destination")}).join(""),X=nh.map((he,ue)=>{let le=L.known.includes(ue),ge=ue<2||ue===4||ue===5?"\u4E91\u7AEF":"\u6E56\u4E0A";return`<article class="memory ${le?"":"unknown"}"><div>${Ze(le?he.badge:"compass")}</div><section><h3>${le?he.name:"\u5F85\u53D1\u73B0 \xB7 "+ge}</h3><p>${le?he.fact:"\u5728"+ge+"\u65C5\u884C\u65F6\uFF0C\u7559\u610F\u6CBF\u9014\u7684\u5947\u9047\u3002"}</p></section></article>`}).join(""),Q=["\u5728\u6700\u521D\u7684\u7267\u573A\u8FFD\u7740\u5217\u8F66\u8DD1","\u5728\u706F\u5854\u524D\u9762\u7684\u6E56\u6C34\u4E2D\u8DC3\u8D77","\u5728\u665A\u971E\u4E0B\u8DDF\u7740\u98CE\u7FFC\u98DE\u7FD4","\u8D70\u8FC7\u96EA\u539F\uFF0C\u5411\u7740\u6781\u5149\u957F\u5578"],de=Cs.map((he,ue)=>{let le=L.photos[ue],ge=le?`<img src="${le}" class="snap-tn" alt="${he.spirit}\u7684\u65C5\u9014\u7167\u7247">`:`<div class="not-found">${Ze(he.icon)}</div>`;return Ot((le?"inspect-":"locate-")+ue,ge+`<div class="postcard-info"><div><strong>${he.spirit}</strong></div>${Ze(le?"expand":"camera")}</div><p>${Q[ue]}</p>`,"destination find-card")}).join("");N("atlas",Y+(k===0?`<div class="cards">${Z}</div><div class="album-foot"><span>${Ze("star")}\u3000${zy(L.chapters)} / 12\u3000\xB7\u3000\u70B9\u9009\u753B\u9762\u51FA\u53D1</span>${Ot("wild",Ze("shuffle")+"\u65E0\u5C3D\u56DB\u5B63","outline")}</div>`:k===1?`<div class="finds">${X}</div>`:`<div class="cards">${de}</div><div class="album-foot"><span>\u81EA\u7531\u89C2\u666F\u65F6\uFF0C\u62CD\u5230\u661F\u7075\u5C31\u80FD\u6536\u5F55\u3002</span>${Ot("film",Ze("camera")+"\u51FA\u53D1\u7559\u5F71","outline")}</div>`))}function ne(L){return`<span class="stars">${[0,1,2].map(k=>Ze("star","1em",k<L?"bright":"")).join("")}</span>`}function q(L,k,ie){let V=L.route,ee=V.act,Y=`<div class="results-list">${["\u594F\u54CD"+ee.spirit+"\u7684\u65CB\u5F8B","\u6536\u96C6\u81F3\u5C11 "+Math.ceil(V.beats.length*.68)+" \u4E2A\u98CE\u94C3","\u5B8C\u6210\u5168\u90E8\u5947\u9047\u3001\u6362\u5F62\u5931\u8BEF\u4E0D\u8D85\u8FC7\u4E00\u6B21\uFF0C\u65CB\u5F8B\u5168\u5BF9"].map((Z,X)=>`<div>${Ze("star","1em",L.rating[X]?"bright":"")}<span>${Z}</span></div>`).join("")}</div>`;N("result",`<div class="award">${Sm(V.index)}<div class="art-title">${ee.sign}\u4E4B\u6B4C\u3000\xB7\u3000${ee.spirit}</div></div><div class="scorecard">
    ${ih(ee.spirit+"\u9192\u6765\u4E86",ee.name+"\u3000\xB7\u3000"+(L.master?"\u8282\u594F\u6311\u6218":"\u8F7B\u677E\u65C5\u884C"))}
    <div class="summary-score">${ne(L.stars)} <b>${L.points} \u5206</b>${ie?"<em>\u65B0\u7EAA\u5F55</em>":""}</div>
    <p class="statistics">\u98CE\u94C3 ${L.collect}/${V.beats.length}\u3000\xB7\u3000\u6700\u9AD8\u8FDE\u54CD ${L.top}\u3000\xB7\u3000\u5947\u9047 ${L.discovered.length}/${V.encounters.length}</p>
    <p class="learning">${ee.theme}</p>${Y}
    <div class="actions">${Ot("album",Ze("album")+"\u56FE\u9274","outline")}${Ot("continue",k+" "+Ze("arrow"),"gold")}</div>
    <div class="replay">${Ot("restart",Ze("again")+"\u518D\u73A9\u4E00\u8D9F","text-btn")}${Ot("home",Ze("home")+"\u9996\u9875","text-btn")}</div>
   </div>`,!1)}function W(L,k=-1,ie="none"){let V=ie==="album",ee=k<0?"\u65C5\u9014\u7559\u5F71":Cs[k].spirit,Y=k<0?"":`<div class="shot-info">${Ze(Cs[k].icon)} ${ee}\u3000${V?"\u661F\u7075\u7559\u5F71":ie==="update"?"\u518D\u6B21\u5165\u955C":"\u5DF2\u6536\u5165\u56FE\u9274"}${ie==="update"?Ot("keep","\u6362\u6210\u8FD9\u5F20","text-btn"):""}</div>`,Z=V?"jpg":"png";N("snapshot",`${Y}<img src="${L}" alt="\u9010\u98CE\u53F7 \xB7 ${ee}" draggable="false"><div class="actions">${Ot("close",V?"\u8FD4\u56DE\u56FE\u9274":"\u8FD4\u56DE\u89C2\u666F","outline")}<a class="download" data-do="download" download="\u9010\u98CE\u53F7-${ee}.${Z}" href="${L}">${Ze("download")}\u4FDD\u5B58\u7167\u7247</a></div>`)}return{switchView:S,update:E,event:b,message:p,projector:A,film:I,pause:O,options:G,atlas:U,result:q,photo:W,close:P,sound:m}}var Si=i=>440*2**((i-69)/12),Am=[[[50,57,62,66],[69,74,76,78,0,76]],[[49,57,61,64],[73,0,69,64,0,67]],[[47,54,62,66],[66,0,69,71,73,74]],[[43,55,59,62],[71,0,0,69,67,66]],[[42,54,57,62],[64,0,66,69,0,74]],[[40,52,55,59],[76,74,71,67,0,71]],[[45,52,57,64],[69,0,64,61,0,64]],[[50,57,62,66],[62,0,0,-1,66,69]],[[43,50,59,62],[71,0,74,79,0,78]],[[45,52,57,61],[76,0,73,69,71,73]],[[42,49,57,61],[69,0,66,64,0,66]],[[47,54,59,62],[71,0,0,74,0,73]],[[40,52,55,59],[71,69,67,66,0,64]],[[43,50,59,62],[59,0,62,67,69,71]],[[45,52,57,61],[69,0,64,61,0,64]],[[50,57,62,66],[62,0,0,0,-1,-1]],[[47,54,59,62],[66,0,0,62,0,66]],[[46,54,58,61],[65,0,66,67,0,70]],[[45,54,57,62],[69,0,0,66,0,62]],[[44,52,59,62],[64,0,0,59,0,64]],[[43,50,55,59],[67,0,0,71,0,69]],[[42,49,54,57],[66,0,0,69,0,66]],[[40,47,55,59],[64,0,62,59,0,55]],[[45,52,57,61],[57,0,61,64,0,69]],[[43,50,55,59],[67,71,74,79,0,78]],[[38,50,54,57],[74,0,69,66,0,62]],[[40,52,55,59],[64,0,67,71,0,69]],[[45,52,57,61],[64,0,61,57,0,0]],[[47,54,59,62],[59,62,66,71,73,74]],[[43,50,55,59],[71,69,67,62,0,67]],[[45,52,57,61],[69,0,73,76,0,73]],[[50,57,62,66],[74,0,0,-1,-1,-1]]];function Em(i){let e=Dt(2137),t,n,s,r,a,o,c,l,h,d,u=0,f=0,g=0,_=!1,m=!1,p=-2,v=0,S=0,M=0,w=i,b=!0,x=!1,y=-20,E={};function T(Y,Z=1){let X=t.createGain();return X.gain.value=Z,X.connect(Y),X}function A(Y,Z){let X=T(Y),Q=T(h,Z);return X.connect(Q),X}function I(){let Y=window.AudioContext||window.webkitAudioContext;if(!Y)return!1;t=new Y({latencyHint:"interactive"});let Z=t.createDynamicsCompressor();Z.threshold.value=-19,Z.knee.value=11,Z.attack.value=.004,Z.release.value=.19,Z.ratio.value=3.2,Z.connect(t.destination),n=T(Z,.001);let X=t.sampleRate,Q=t.createBuffer(2,Math.ceil(X*1.86),X);for(let he=0;he<2;he++){let ue=Q.getChannelData(he);for(let le=0;le<ue.length;le++)ue[le]=(e()*2-1)*Math.pow(1-le/ue.length,3.382)}h=t.createConvolver(),h.buffer=Q,h.connect(n),s=A(n,.347),r=A(n,.196),d=t.createBuffer(1,Math.floor(3.897*X),X);let de=d.getChannelData(0);for(let he=0;he<de.length;he++)de[he]=e()*2-1;for(let[he,ue]of Object.entries({harp:[1,.418,.133,.075,.051,.021,.005,.009],flute:[1,.143,.212,.019,.047,.008],bow:[1,.486,.341,.203,.11,.069,.052,.02,.01],pipe:[1,.41,.325,.193,.082,.024,.061,.041,.015,.023],celesta:[1,.082,.021,.074,.019,.024,.011]})){let le=new Float32Array([0,...ue]);E[he]=t.createPeriodicWave(new Float32Array(le.length),le)}return a=N(438,1.46),o=N(1130,.57),l=N(4521,.521),c=N(125,1.296),u=t.currentTime+.13,O(),!0}function N(Y,Z){let X=t.createBufferSource();X.buffer=d,X.loop=!0,X.playbackRate.value=.72+.447*e();let Q=t.createBiquadFilter();Q.type="bandpass",Q.frequency.value=Y,Q.Q.value=Z;let de=T(r,0);return X.connect(Q),Q.connect(de),X.start(0,e()*3),de}function P(Y,Z,X=.077){Y.setTargetAtTime(Z,t.currentTime,X)}function O(Y=w){w=Y,t&&(P(n.gain,w.sound&&!m?.77:0),P(s.gain,w.music?x?.171:_?.573:.39:0,.173),P(r.gain,w.effects?.828:0))}function G(){if(b)try{if(!t&&!I())return;t.state!=="running"&&t.resume().catch(()=>{})}catch{b=!1}}function U(Y,Z,X,Q,de,he=.009,ue=.192,le=0,ge=r,ze=1,Qe=0){if(!t)return;let bt=t.createGain(),He=t.createOscillator();E[X]?He.setPeriodicWave(E[X]):He.type=X;let qt=Z+de+ue,It=ge;if(le&&t.createStereoPanner&&(It=t.createStereoPanner(),It.pan.value=Ve(le,-1,1),It.connect(ge)),He.frequency.setValueAtTime(Y*ze,Z),ze!==1&&He.frequency.exponentialRampToValueAtTime(Y,Z+Math.min(.091,de*.52)),Qe){let rn=t.createOscillator(),en=t.createGain();rn.frequency.value=4.71+.871*e(),en.gain.setValueAtTime(0,Z),en.gain.linearRampToValueAtTime(Qe,Z+de*.65),rn.connect(en),en.connect(He.detune),rn.start(Z),rn.stop(qt+.021)}let sn=bt.gain;sn.setValueAtTime(1e-5,Z),sn.linearRampToValueAtTime(Q,Z+Math.min(he,de*.813)),sn.exponentialRampToValueAtTime(at(9e-5,Q*(X==="harp"||X==="celesta"?.083:.686)),Z+de),sn.exponentialRampToValueAtTime(1e-5,qt),He.connect(bt),bt.connect(It),He.start(Z),He.stop(qt+.017)}function ne(Y,Z,X,Q,de=.021,he=.78,ue=1){let le=t.createBufferSource();le.buffer=d,le.playbackRate.value=.87+e()*.27;let ge=t.createBiquadFilter();ge.type="bandpass",ge.Q.value=he,ge.frequency.setValueAtTime(Y*ue,Z),ge.frequency.exponentialRampToValueAtTime(Y,Z+Q*.689);let ze=T(r,1e-4);le.connect(ge),ge.connect(ze),ze.gain.setValueAtTime(1e-4,Z),ze.gain.linearRampToValueAtTime(X,Z+de),ze.gain.exponentialRampToValueAtTime(1e-4,Z+Q),le.start(Z,e()),le.stop(Z+Q+.02)}function q(Y,Z,X=.106,Q=0,de=.631,he=r){U(Y,Z,"celesta",X,de,.005,.54,Q,he),U(Y*2.019,Z+.006,"sine",X*.274,de*.374,.002,.313,Q,he),U(Y*3.987,Z,"sine",X*.088,de*.51,.004,.148,Q,he)}function W(){let Y=t.currentTime;u<Y-.159&&(u=Y+.021);let Z=[.238,.262,.219,.298][g]||.235;for(;u<Y+.162;){let X=at(u,Y+.001),Q=Math.floor(f/6)%Am.length,de=f%6,[he,ue]=Am[Q],le=[0,1,2,3,2,1][de],ge=[0,-2,3,-5][g],ze=he[le]+ge;if(w.music&&!m){de||(U(Si(ze),X,"bow",.081,Z*4.76,.171,.52,-.24,s),U(Si(he[1]+ge),X+.011,"bow",.042,Z*5.23,.313,.56,.4,s,.998,4),(Q%4===3||g===3)&&q(Si(he[2]+ge+12),X+.043,.047,-.39,.621,s));let Qe=de%3===0;U(Si(ze),X+.025,"harp",Qe?.097:.069,.596,.039,.362,.11+.21*$(X*.36),s),g===2&&de===3&&U(Si(ze+12),X,"harp",.034,.49,.024,.33,-.62,s);let bt=ue[de];if(bt>0){let He=(ue[de+1]===0?ue[de+2]===0?2.91:1.951:.923)*Z,qt=Si(bt+ge);if(g===3||Q>15&&Q<24)q(qt,X+.008,.091,.213,He*1.371,s),U(qt*.5,X,"bow",.064,He,.092,.29,-.14,s,.996,6);else{let It=g===2?"bow":"flute";U(qt,X+.008,It,.079,He,.089,.274,-.183,s,.992,10),(Qe||g===1)&&U(qt*(g===1?1:2),X+.013,"harp",.032,.431,.016,.361,.226,s)}}}f++,u+=Z}}function L(Y=.31){if(!t||t.currentTime-y<.163)return;let Z=y=t.currentTime;ne(2071,Z,.091,.62,.061,1.22,.61);for(let[X,Q]of[[293.66,.135],[369.994,.061],[439.772,.049]])U(X,Z+.021,"pipe",Q,Y,.053,.253,.18,r,.846,14)}function k(Y,Z,X,Q){let de=X*(1-Q),he=(1-X)*(1-Q);if(he>.035){let ue=Ve(.65+Z*.041,.41,1)*he;for(let le of[0,.075])ne(1314,Y+le,.057*ue,.132,.007,1.84,1.47),U(le?119:93,Y+le,"triangle",.114*ue,.057,.007,.123,.183,r,1.321),U(693,Y+le,"sine",.021*ue,.062,.001,.049,.176);ne(666,Y+.026,.126*ue,.474,.062,.821,1.66)}de>.036&&ne(1276,Y,.137*de,.458,.062,.47,1.54),Q>.037&&ne(428,Y,.142*Q,.317,.054,.963,.764)}function ie(Y,Z,X){if(!t||t.state!=="running"||m)return;let Q=t.currentTime;g=Y.act??0;let de=!!Y.trip&&Y.trip.phase!=="travel";(_!==X||x!==de)&&(_=X,x=de,O()),W();let he=Ve(Y.speed/4.56,0,1.41);if(Q-p>.062&&(p=Q,P(a.gain,.037+Z.flight*.137+he*.013,.257),P(o.gain,Z.boat*(.074+.032*$(Q*2)),.177),P(l.gain,Y.rain*.151,.42),P(c.gain,(.111+.057*he)*(1-Z.flight*.683),.228)),!!w.effects){if(Y.speed>.27&&Q>=S-.026){let ue=at(S,Q+.001);k(ue,Y.speed,Z.boat,Z.flight),S=ue+Lt(.783,(Z.flight?.942:1.716)/at(1.68,Y.speed))}if(Q>M&&Y.night<.45&&!de&&Z.flight<.28){let ue=1472+e()*342;for(let le=0;le<4;le++)U(ue*(le%2===0?1:1.13),Q+le*.126,"sine",.02,.078,.015,.045,-.721,r,le%2===0?1.37:.78);M=Q+8+11*e()}}}function V(Y){if(!t||!w.effects)return;let Z=t.currentTime,X=(Q,de=Z,he=.139)=>q(Si(Q),de,he);switch(Y.type){case"start":X(62),X(69,Z+.124),X(74,Z+.29);break;case"click":X(74,Z,.059);break;case"warn":X(64),X(69,Z+.186);break;case"toot":L();break;case"caught":{let Q=[74,78,81][Y.beat.tone];X(Q,Z,Y.perfect?.169:.121),Y.perfect&&(X(Q+12,Z+.113,.064),X(69,Z+.009,.059)),Y.auto||U(Si(Q-12),Z,"pipe",.076,.126,.023,.14,.11,r,.796);break}case"oops":case"lost":U(220,Z,"harp",.092,.158,.012,.22,0,r,1.32);break;case"shift":{ne(686,Z,.184,.697,.042,.787,2.114);for(let Q=0;Q<3;Q++){let de=Z+Q*.126;U(97+Q*13,de,"triangle",.117,.091,.008,.16),X([55,62,69][Q]+Y.gear*2,de,.137)}break}case"notice":[69,76,81].forEach((Q,de)=>X(Q,Z+.105*de));break;case"mini":Y.kind==="miss"?U(179,Z,"harp",.119,.134,.009,.19):Y.kind==="success"?[66,69,74,78].forEach((Q,de)=>X(Q,Z+.111*de)):X(67+2*Y.i);break;case"answer":case"sing":{let Q=[62,66,69][Y.v];Y.ok===!1?U(Si(Q-12),Z,"harp",.083,.236,.038,.211):(X(Q+12,Z,.112),U(Si(Q),Z,"flute",.137,.497,.056,.213,.123,r,.996,7));break}case"end":[62,66,69,74,78,81,86].forEach((Q,de)=>{X(Q,Z+.151*de),U(Si(Q-12),Z+.156*de,"bow",.064,.779,.143,1.05,de*.11-.33,r,.999,7)});break}}function ee(Y){m=Y,O(),t&&Y&&t.suspend().catch(()=>{}),!Y&&t&&G()}return{wake:G,tick:ie,refresh:O,cue:V,suspend:ee,get ready(){return t&&t.state==="running"}}}var Cm="happy-rail-v4-windchaser-1",Rm={settings:{sound:!0,music:!0,effects:!0,quality:"auto",master:!1},runs:[0,0,0,0],chapters:[null,null,null,null],known:[],photos:[null,null,null,null],next:0,wild:0},Ct=structuredClone(Rm),ch=!0;try{let i=JSON.parse(localStorage.getItem(Cm)||"null");i&&Array.isArray(i.chapters)&&i.chapters.length===4&&Array.isArray(i.runs)&&Array.isArray(i.known)&&(Ct={...Ct,...i,settings:{...Rm.settings,...i.settings}})}catch{ch=!1}function Qr(){try{localStorage.setItem(Cm,JSON.stringify(Ct))}catch{ch=!1}}var Vn=Ct.settings,yn=Em(Vn),kt=Tm(),Cn=ui("game"),sh=ui("dip"),ld=ui("loading"),na,Ht,st,nr=!1,dd=!1,er=!!document.hidden,Mt="menu",ot="",di="",Mo=0,Is=0,rh=1,Qs=null,Qt=[],cd=0,zi=!1,ea="",hh=0,bi=!1,jr=1,oh=0,So=0,Kr=0,bo=0;var tr=0;var mt={s:9.6,pace:1.15,paused:!1,sky:0,hud:!0,delay:4.76,yaw:0,h:0,zoom:1},To=0,ss=0,hd="",ud=!1,ah=-1,Pm="menu",ad=0,od=0,ky=0,Im,Ao,Vy={quality:["auto","lite","high"],sound:[!0,!1],music:[!0,!1],effects:[!0,!1],master:[!1,!0]},Gy=()=>({w:Math.max(1,document.documentElement.clientWidth),h:Math.max(1,Cn.clientHeight)});function ia(){if(!na)return;let{w:i,h:e}=Gy(),t=matchMedia("(pointer:fine)").matches;rh=Vn.quality==="high"?2:Vn.quality==="lite"?0:jr;let s=Ve(Lt(Math.sqrt((rh===2?t?2621440:18e5:rh===1?1382400:716800)/(i*e)),devicePixelRatio||1),.36,2.333);na.resize(Math.floor(i*s),Math.floor(e*s),rh),bo=0,So=Kr=0,oh=1.36}function Hy(i){if(oh>0){oh-=i;return}if(Vn.quality!=="auto"||i>.21||ot||document.hidden||(bo+=i,So=So+1,bo<3.1))return;let e=So/bo;e<26&&jr>0?(jr--,ia(),Kr=0):e>=53&&jr<2?(Kr++,Kr>3&&matchMedia("(pointer:fine)").matches&&(jr++,ia(),Kr=0)):Kr=0,bo=0,So=0}function Ls(){!Vn.sound||er||ot==="pause"||di==="pause"||yn.wake()}function Lm(i){Ht&&Ht.key===i.key&&Ht.index===i.index&&Ht.wild===i.wild||(na.reset(i),Ht=i,oh=1.31)}function Wy(i){if(yn.cue(i),na.fx(i.type),!!st){if(kt.event(i,st),i.type==="end"){let e=st.route,t=e.index,n=Ct.chapters[t],s=at(n?.best||0,st.points);ud=!!n&&s>n.best,Ct.chapters[t]={stars:at(n?.stars||0,st.stars),best:s};for(let r of st.discovered)Ct.known.includes(r)||Ct.known.push(r);e.wild?(Ct.wild++,Ct.next=(t+1)%4):(Ct.runs[t]++,Ct.next=(t+1)%4),hd=e.wild?"\u7EE7\u7EED\u8FDC\u884C":t===3?"\u65E0\u5C3D\u56DB\u5B63":"\u4E0B\u4E00\u7AE0",Qr()}i.type==="state"&&i.phase==="result"&&(ot="result",kt.result(st,hd,ud),ch||kt.message("\u6D4F\u89C8\u5668\u6CA1\u6709\u5F00\u653E\u5B58\u6863\u6743\u9650\uFF0C\u672C\u6B21\u8FDB\u5EA6\u4F1A\u4FDD\u7559\u5230\u5173\u95ED\u9875\u9762",4100))}}function Dm(){ea&&(URL.revokeObjectURL(ea),ea=""),kt.close(),ot="",di="",Is=0,er||yn.suspend(!1)}function Bi(i,e=0,t=!1,n){bi||!nr||(bi=!0,sh.hidden=!1,sh.classList.remove("gone"),st&&st.release(),setTimeout(()=>{Dm(),Mt=i,ss=0,tr=0,mt={s:i==="menu"?8.7:0,pace:i==="menu"?1.02:4.71,paused:!1,sky:0,hud:!0,delay:4.655,yaw:0,h:0,zoom:1},To=e;let s=n??(i!=="play"?0:t?1+Ct.wild+Ct.runs.reduce((a,o)=>a+o,0):Ct.runs[e]),r=sd(e,s,t);Lm(r),st=i==="play"?new th(Ht,{master:Vn.master,post:Wy}):null,kt.switchView(Mt,Ct,st),Mt==="play"&&(Ct.next=e,Qr(),yn.cue({type:"start"})),Mt==="film"&&(ah>=0&&(mt.s=ah,ah=-1),wi(!0)),Is=0,bi=!1,Ds(0),requestAnimationFrame(()=>{sh.classList.add("gone"),setTimeout(()=>{bi||(sh.hidden=!0)},460)})},226))}function ta(i){!nr||bi||(ui("message").classList.remove("show"),st&&st.release(),i==="pause"&&st&&st.phase!=="result"?(di="",kt.pause(st),ot="pause",yn.suspend(!0)):i==="settings"?(ot!=="settings"&&(di=ot),kt.options(Vn,Mt==="play"),ot="settings"):i==="album"&&(ot!=="album"&&(di=ot),ot="album",kt.atlas(Ct)))}function Nm(){if(!ot){Mt==="play"?ta("pause"):Mt==="film"&&Bi("menu");return}if(ot==="result"){Bi("menu");return}if(ot==="inspect"){ot="album",di=Pm,kt.atlas(Ct,2);return}if(di==="result"&&st){ot="result",di="",kt.result(st,hd,ud);return}if(di==="pause"){ta("pause");return}Dm(),Mt==="film"&&wi(!0)}function wi(i=!0){mt.hud=i,mt.delay=4.65,kt.projector(!i,mt.paused,mt.sky)}function Xy(i,e){e&&Object.assign(i,{rain:0,dawn:0,dusk:e===2?.993:0,night:e>=3?.992:0,aurora:e>=3?1:0,storm:0,snow:e===4?1:0,autumn:e===2?.87:0})}function qy(i){if(Mt==="play"){let l=st;l.advance(i),kt.update(l);let h=rd(Ht,l.s),d=["reply","listen","awaken","result"].includes(l.phase);return ss=Vc(ss,d?1:0,1.74,i),h.night=Pt(h.night,.975,ss),h.dusk*=1-ss,h.rain*=1-ss,d&&(h.aurora=at(h.aurora,ss*.46)),{...h,trip:l,view:Mt,time:Mo,act:To,distance:l.s,speed:l.speed,kick:l.kick,zoom:1+.027*$(l.pulse*tt)-ss*.054,aim:ss*2.3}}let e=mt,t=Mt==="film";e.paused||(e.s+=i*e.pace,e.s>Ht.end&&(e.s=0)),t&&i&&e.hud&&!e.paused&&!Qt.length&&!ui("seek").matches(":active")&&(e.delay-=i,e.delay<=0&&wi(!1));let n=rd(Ht,e.s,!0);t&&Xy(n,e.sky);let s=Ht.segment(e.s),r=s.kind===2?Ht.push(s,e.s,15):0,a=-.432-.133*$(e.s*.044+Mo*.067)-.17*r,o=t?Ve(a+e.yaw,-1.143,.526):a-.04,c=.037+.019*Ae(e.s*.069)+.06*r-.027*(s.kind===1?Ht.push(s,e.s,21):0);if(e.s>Ht.end-7||e.s<7){let l=pe(Lt(e.s,Ht.end-e.s),0,6.6);(!t||!e.sky)&&(n.night*=l,n.snow*=l,n.aurora*=l)}if(!bi&&(!t||!e.paused)&&!ot){let l=t?Lt(e.s,Ht.end-e.s):Lt(e.s,Ht.end-e.s),h=1-pe(l,.22,3.65);e.s<1&&Mo<3?tr=0:(e.s>Ht.end-4||tr>0)&&(tr=h)}return{...n,view:Mt,time:Mo,act:t?Lt(3,Math.floor(4*e.s/Ht.end)):0,distance:e.s,speed:e.paused?0:e.pace,yaw:o,elev:Ve(c+e.h,.011,.39),zoom:e.zoom}}function Ds(i){Mo+=i;let e=qy(i);Im=e,Ao=na.render(e),Mt==="film"&&mt.hud&&kt.film(Ht,mt.s,Ao?.sighting,Ct.photos),yn.tick(e,Ao,Mt!=="menu"),Cn.style.opacity=Mt==="play"||!tr?"1":String(1-tr)}function fd(i){if(dd)return;if(hh=requestAnimationFrame(fd),er||!nr||bi||ot){Is=0;return}let e=Is?(i-Is)/1e3:0;Is=i;let t=Lt(.071,at(.001,e));if(mt.paused&&Mt==="film"&&!zi){yn.tick(Im,Ao,!1);return}zi=!1,Mt==="film"&&mt.paused?Ds(0):Ds(t),e>0&&Hy(e),ad++,i-od>1300&&(ky=Math.round(ad*1e3/(i-od)),od=i,ad=0)}function Yy(){if(Mt!=="film")return;let i=mt.paused;mt.paused=!0,Ds(0);let e=Ao.sighting?.id??-1;if(Qs=null,e>=0){let t=document.createElement("canvas"),n=Math.min(1,800/Math.max(Cn.width,Cn.height));t.width=Math.round(Cn.width*n),t.height=Math.round(Cn.height*n),t.getContext("2d").drawImage(Cn,0,0,t.width,t.height),Qs={id:e,small:t.toDataURL("image/jpeg",.872)}}ot="processing",Cn.toBlob(t=>{if(mt.paused=i,ot!=="processing")return;if(!t||Mt!=="film"){ot="",kt.message("\u6CA1\u80FD\u4FDD\u5B58\u753B\u9762\uFF0C\u8BF7\u518D\u8BD5\u4E00\u6B21");return}ot="photo",ea=URL.createObjectURL(t);let n=e>=0&&!Ct.photos[e];n&&(Ct.photos[e]=Qs.small,Qr(),yn.cue({type:"notice"})),kt.photo(ea,e,e<0?"none":n?"saved":"update"),n&&!ch&&kt.message("\u6D4F\u89C8\u5668\u7684\u5B58\u50A8\u7A7A\u95F4\u4E0D\u53EF\u7528\uFF0C\u8BF7\u7528\u4E0B\u65B9\u6309\u94AE\u4FDD\u5B58\u539F\u56FE",2800)},"image/png")}function wo(i){if(bi||!nr||!i)return;let[e,t,n]=i.split("-");if(!(ot&&e==="download"))switch(Ls(),["key","tile","gear","toot","start","sound","opt"].includes(e)||yn.cue({type:"click"}),e){case"home":Bi("menu");break;case"start":Bi("play",Ct.next);break;case"play":Bi("play",Number(t));break;case"film":Bi("film");break;case"settings":ta("settings");break;case"album":ta("album");break;case"atlas":kt.atlas(Ct,Number(t));break;case"close":Nm();break;case"pause":ta("pause");break;case"restart":Bi("play",To,Ht.wild,ot==="result"?void 0:Ht.lap);break;case"continue":Bi("play",(To+1)%4,Ht.wild||To===3);break;case"wild":Bi("play",(Ct.next+Ct.wild)%4,!0);break;case"sound":Vn.sound=!Vn.sound,Qr(),Ls(),yn.refresh(),kt.sound(Vn.sound),Vn.sound&&yn.cue({type:"click"}),Mt==="film"&&wi(!0);break;case"opt":Vn[t]=Vy[t][Number(n)],Qr(),Ls(),yn.refresh(),kt.sound(Vn.sound),kt.options(Vn,Mt==="play"),t==="quality"&&(ia(),(!st||st.phase!=="result")&&Ds(0)),(!ot||di!=="pause")&&yn.cue({type:"click"});break;case"full":{let s=document.documentElement,r=document.fullscreenElement||document.webkitFullscreenElement,a=r?(document.exitFullscreen||document.webkitExitFullscreen)?.call(document):(s.requestFullscreen||s.webkitRequestFullscreen)?.call(s);!a&&!r&&!s.requestFullscreen&&!s.webkitRequestFullscreen&&kt.message("\u6B64\u6D4F\u89C8\u5668\u6682\u4E0D\u652F\u6301\u5168\u5C4F\uFF0C\u53EF\u6A2A\u5C4F\u89C2\u666F"),a?.catch(()=>kt.message("\u6D4F\u89C8\u5668\u6CA1\u6709\u8FDB\u5165\u5168\u5C4F\uFF0C\u53EF\u6A2A\u5C4F\u89C2\u666F"));break}case"key":case"gear":st&&(st.choose(Number(t)),kt.update(st));break;case"tile":st?.take(Number(t));break;case"listen":st?.phase==="reply"&&st.listen();break;case"skip":st?.dismiss();break;case"toot":st?.whistle();break;case"freeze":mt.paused=!mt.paused,zi=!0,wi(!0);break;case"sunlight":mt.sky=(mt.sky+1)%5,zi=!0,wi(!0);break;case"hide":wi(!1);break;case"photo":ot||Yy();break;case"keep":ot==="photo"&&Qs&&(Ct.photos[Qs.id]=Qs.small,Qr(),kt.photo(ea,Qs.id,"saved"),yn.cue({type:"notice"}));break;case"inspect":ot==="album"&&Ct.photos[Number(t)]&&(Pm=di,ot="inspect",kt.photo(Ct.photos[Number(t)],Number(t),"album"));break;case"locate":ah=[5,89,263,370][Number(t)],Bi("film");break}}document.addEventListener("click",i=>{let e=i.target.closest("[data-do]");e&&e.dataset.do==="toot"&&i.detail!==0||e&&!e.disabled&&wo(e.dataset.do)});var lh=ui("seek");lh.addEventListener("input",()=>{Mt==="film"&&(mt.s=Number(lh.value)*Ht.end,zi=!0,tr=0,wi(!0))});lh.addEventListener("pointerdown",Ls);var $y=ui("blow");function uh(){st?.release()}function Um(i){ot||bi||!st||st.phase!=="travel"||i.button!==0||(Ls(),i.preventDefault(),i.currentTarget.setPointerCapture?.(i.pointerId),st.whistle(!0))}$y.addEventListener("pointerdown",Um);Cn.addEventListener("pointerdown",i=>{if(!(ot||bi)){if(Mt==="play"){Um(i);return}Mt==="film"&&(Ls(),i.preventDefault(),Cn.setPointerCapture?.(i.pointerId),Qt.push({x:i.clientX,y:i.clientY,start:performance.now(),id:i.pointerId,moved:0}),Qt.length>1&&(cd=Math.hypot(Qt[0].x-Qt[1].x,Qt[0].y-Qt[1].y),Qt[0].moved=99,Qt[1].moved=99))}});Cn.addEventListener("pointermove",i=>{if(Mt!=="film"||!Qt.length||ot)return;let e=Qt.find(s=>s.id===i.pointerId);if(!e)return;let t=i.clientX-e.x,n=i.clientY-e.y;if(e.x=i.clientX,e.y=i.clientY,e.moved+=qe(t)+qe(n),Qt.length>=2){let s=Math.hypot(Qt[0].x-Qt[1].x,Qt[0].y-Qt[1].y);mt.zoom=Ve(mt.zoom*s/at(1,cd),.802,1.47),cd=s}else mt.yaw=Ve(mt.yaw-t/innerWidth*2.17,-.72,1.01),mt.h=Ve(mt.h+n/innerHeight*.634,-.063,.348);zi=!0,mt.delay=3.5});function Fm(i){uh();let e=Qt.find(t=>t.id===i.pointerId);Qt=Qt.filter(t=>t.id!==i.pointerId),i.type==="pointerup"&&e&&Mt==="film"&&e.moved<11&&!Qt.length&&performance.now()-e.start<450&&wi(!mt.hud)}window.addEventListener("pointerup",Fm);window.addEventListener("pointercancel",Fm);Cn.addEventListener("wheel",i=>{Mt!=="film"||ot||(i.preventDefault(),mt.zoom=Ve(mt.zoom*Math.exp(-.0015*i.deltaY),.802,1.47),zi=!0)},{passive:!1});Cn.addEventListener("dblclick",()=>{Mt==="film"&&(mt.zoom=1,mt.yaw=0,mt.h=0,zi=!0)});window.addEventListener("keydown",i=>{if(i.altKey||i.ctrlKey||i.metaKey||bi||!nr)return;let e=i.key;if(e==="Escape"||e==="p"||e==="P"){i.repeat||Nm(),i.preventDefault();return}if(!ot){if(e==="m"||e==="M"){i.repeat||wo("sound");return}if(Mt==="play"){if(i.code==="Space"){if(i.preventDefault(),i.repeat)return;Ls(),st.whistle(!0)}!i.repeat&&/^[1-6]$/.test(e)&&(i.preventDefault(),Ls(),st.phase==="encounter"?st.take(Number(e)-1):st.choose(Number(e)-1))}else Mt==="film"&&!i.repeat&&i.target!==lh?i.code==="Space"?(i.preventDefault(),wo("freeze")):e==="ArrowLeft"||e==="ArrowRight"?(mt.s=Ve(mt.s+(e==="ArrowLeft"?-13:13),0,Ht.end),zi=!0,wi(!0)):e==="h"||e==="H"?wi(!mt.hud):(e==="c"||e==="C")&&wo("photo"):Mt==="menu"&&e==="Enter"&&!i.target.closest("button")&&wo("start")}});window.addEventListener("keyup",i=>{i.code==="Space"&&uh()});window.addEventListener("blur",uh);window.addEventListener("resize",()=>{ia(),zi=!0,nr&&ot&&Ds(0)});document.addEventListener("visibilitychange",()=>{er=!!document.hidden,uh(),Qt=[],er&&Mt==="play"&&!ot&&st&&st.phase!=="result"&&st.phase!=="awaken"&&ta("pause"),yn.suspend(er||ot==="pause"||di==="pause"),Is=0});Cn.addEventListener("webglcontextlost",i=>{i.preventDefault(),dd=!0,cancelAnimationFrame(hh),yn.suspend(!0),window.fallback("\u6D4F\u89C8\u5668\u6682\u505C\u4E86 3D \u753B\u9762\uFF0C\u6B63\u5728\u5C1D\u8BD5\u6062\u590D\u3002")});Cn.addEventListener("webglcontextrestored",()=>{dd=!1,ia(),ld.hidden=!0,yn.suspend(er||ot==="pause"),Is=0,hh=requestAnimationFrame(fd)});async function Zy(){let i=ui("meter"),e=!1;io.onProgress=(t,n,s)=>{i.style.width=14+n/s*61+"%"},io.onLoad=()=>{e=!0};try{na=xm(Cn),jr=matchMedia("(pointer:fine)").matches?2:1,ia(),ui("caption").textContent="\u5C71\u8C37\u548C\u98CE\u8F66\u6B63\u5728\u9192\u6765\u2026",Lm(sd(0)),kt.switchView("menu",Ct),document.body.dataset.view="loading",i.style.width="39%";let t=performance.now();for(;!e&&performance.now()-t<3e4;)await new Promise(n=>setTimeout(n,32));Ds(0),i.style.width="94%",ui("caption").textContent="\u70B9\u4EAE\u661F\u706F\u2026",await new Promise(requestAnimationFrame),Ds(0),await Promise.race([document.fonts.load("800 54px Valley"),new Promise(n=>setTimeout(n,600))]),nr=!0,document.body.dataset.view="menu",clearTimeout(window.loadingTimer),i.style.width="100%",ld.classList.add("gone"),setTimeout(()=>ld.hidden=!0,626),hh=requestAnimationFrame(fd)}catch(t){console.error(t),window.fallback("\u8BF7\u5728\u5F00\u542F\u786C\u4EF6\u52A0\u901F\u7684\u65B0\u7248 Safari \u6216 Chrome \u4E2D\u6253\u5F00\uFF0C\u6E38\u620F\u9700\u8981 WebGL 2\u3002")}}Zy();})();
